-- DiraFinder · listings backend (Supabase / Postgres)
-- Run once in the project's SQL editor (or via the Management API). Idempotent.
--
-- Security model
--   • Visitors (anon) never touch the table directly. They:
--       - submit through submit_listing() → always lands as 'pending'
--       - read only approved, unexpired listings through the listings_public view
--         (no phone, e-mail, token or IP)
--       - get a phone number through get_contact() → one approved listing at a time, counted
--       - manage their own listing through owner_* functions with the secret token they got
--   • Admins (signed-in e-mail listed in public.admins) can read, approve, reject and delete.
--   • Photos: public bucket, uploads only under u/<uuid>/, images only, 5 MB max.

create extension if not exists pgcrypto;

create table if not exists public.listings (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  approved_at      timestamptz,
  expires_at       timestamptz not null default now() + interval '60 days',
  status           text not null default 'pending' check (status in ('pending','approved','rejected','sold','removed')),
  reject_reason    text check (char_length(reject_reason) <= 300),
  publisher_type   text not null check (publisher_type in ('owner','broker','developer')),
  deal             text not null check (deal in ('sale','rent')),
  kind             text not null check (char_length(kind) between 2 and 30),
  city             text not null check (char_length(city) between 2 and 40),
  hood             text not null check (char_length(hood) between 1 and 60),
  street           text check (char_length(street) <= 80),
  show_street      boolean not null default false,
  rooms            numeric(3,1) check (rooms between 1 and 15),
  sqm              int check (sqm between 10 and 3000),
  plot             int check (plot between 0 and 100000),
  floor            int check (floor between -3 and 90),
  floors           int check (floors between 0 and 90),
  price            int not null check (price between 500 and 300000000),
  entry            text check (char_length(entry) <= 30),
  furn             text not null default 'n' check (furn in ('y','p','n')),
  features         text[] not null default '{}' check (coalesce(array_length(features,1),0) <= 20),
  description      text check (char_length(description) <= 2000),
  photos           jsonb not null default '[]' check (jsonb_typeof(photos) = 'array' and jsonb_array_length(photos) <= 20),
  contact_name     text not null check (char_length(contact_name) between 2 and 60),
  contact_phone    text not null check (contact_phone ~ '^0[2-9][0-9]{7,8}$'),
  contact_email    text check (contact_email is null or (char_length(contact_email) <= 120 and contact_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  whatsapp         boolean not null default true,
  broker_license   text check (char_length(broker_license) <= 20),
  agency           text check (char_length(agency) <= 80),
  edit_token_hash  text not null,
  ip_hash          text,
  phone_views      int not null default 0,
  constraint broker_needs_license check (publisher_type <> 'broker' or char_length(coalesce(broker_license,'')) >= 4)
);
create index if not exists listings_status_idx on public.listings (status, expires_at);
create index if not exists listings_ip_idx on public.listings (ip_hash, created_at);

create table if not exists public.admins (email text primary key);

alter table public.listings enable row level security;
alter table public.admins   enable row level security;
revoke all on public.listings from anon, authenticated;
revoke all on public.admins   from anon, authenticated;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));
$$;

drop policy if exists admin_all on public.listings;
create policy admin_all on public.listings for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, update, delete on public.listings to authenticated;
drop policy if exists admin_self on public.admins;
create policy admin_self on public.admins for select to authenticated using (public.is_admin());
grant select on public.admins to authenticated;

-- Public read model: approved, unexpired; no contact details, token or IP.
create or replace view public.listings_public as
  select id, created_at, approved_at, expires_at, publisher_type, deal, kind, city, hood,
         case when show_street then street end as street,
         rooms, sqm, plot, floor, floors, price, entry, furn, features, description, photos,
         contact_name, broker_license, agency, whatsapp
  from public.listings
  where status = 'approved' and expires_at > now();
grant select on public.listings_public to anon, authenticated;

-- Caller IP (PostgREST exposes request headers), hashed — used only for rate limiting.
create or replace function public._ip_hash() returns text
language sql stable as $$
  select encode(digest(coalesce(split_part(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ',', 1), 'none') || 'df-salt', 'sha256'), 'hex');
$$;

create or replace function public.submit_listing(p jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare
  v_token text := encode(gen_random_bytes(18), 'hex');
  v_ip text := public._ip_hash();
  v_phone text := regexp_replace(coalesce(p->>'contact_phone',''), '[^0-9]', '', 'g');
  v_id uuid;
  v_photo jsonb;
begin
  if coalesce(p->>'website','') <> '' then raise exception 'rejected'; end if;               -- honeypot
  if (select count(*) from listings where ip_hash = v_ip and created_at > now() - interval '24 hours') >= 8
     then raise exception 'rate_limited'; end if;
  if (select count(*) from listings where contact_phone = v_phone and created_at > now() - interval '24 hours') >= 5
     then raise exception 'rate_limited'; end if;
  for v_photo in select * from jsonb_array_elements(coalesce(p->'photos','[]'::jsonb)) loop
    if coalesce(v_photo->>'p','') !~ '^u/[0-9a-f-]{36}/[0-9]{1,2}\.jpg$'
       or coalesce(v_photo->>'t','') !~ '^u/[0-9a-f-]{36}/[0-9]{1,2}-t\.jpg$' then raise exception 'bad_photo'; end if;
  end loop;
  if coalesce((p->>'consent')::boolean, false) is not true then raise exception 'consent_required'; end if;

  insert into listings (publisher_type, deal, kind, city, hood, street, show_street, rooms, sqm, plot, floor, floors,
                        price, entry, furn, features, description, photos, contact_name, contact_phone, contact_email,
                        whatsapp, broker_license, agency, edit_token_hash, ip_hash)
  values (p->>'publisher_type', p->>'deal', p->>'kind', trim(p->>'city'), trim(p->>'hood'), nullif(trim(p->>'street'),''),
          coalesce((p->>'show_street')::boolean,false), nullif(p->>'rooms','')::numeric, nullif(p->>'sqm','')::int,
          nullif(p->>'plot','')::int, nullif(p->>'floor','')::int, nullif(p->>'floors','')::int, (p->>'price')::int,
          nullif(trim(p->>'entry'),''), coalesce(p->>'furn','n'),
          coalesce(array(select jsonb_array_elements_text(p->'features')), '{}'), nullif(trim(p->>'description'),''),
          coalesce(p->'photos','[]'::jsonb), trim(p->>'contact_name'), v_phone, nullif(trim(p->>'contact_email'),''),
          coalesce((p->>'whatsapp')::boolean,true), nullif(trim(p->>'broker_license'),''), nullif(trim(p->>'agency'),''),
          encode(digest(v_token,'sha256'),'hex'), v_ip)
  returning id into v_id;
  return jsonb_build_object('id', v_id, 'token', v_token);
end $$;

create or replace function public.get_contact(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r listings;
begin
  update listings set phone_views = phone_views + 1
   where id = p_id and status = 'approved' and expires_at > now() returning * into r;
  if r.id is null then return null; end if;
  return jsonb_build_object('name', r.contact_name, 'phone', r.contact_phone, 'email', r.contact_email, 'whatsapp', r.whatsapp);
end $$;

create or replace function public._owner(p_id uuid, p_token text) returns listings
language sql stable security definer set search_path = public, extensions as $$
  select * from listings where id = p_id and edit_token_hash = encode(digest(coalesce(p_token,''),'sha256'),'hex');
$$;

create or replace function public.owner_get(p_id uuid, p_token text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r listings := public._owner(p_id, p_token);
begin
  if r.id is null then return null; end if;
  return jsonb_build_object('id', r.id, 'status', r.status, 'reject_reason', r.reject_reason, 'created_at', r.created_at,
    'expires_at', r.expires_at, 'city', r.city, 'hood', r.hood, 'kind', r.kind, 'deal', r.deal, 'price', r.price,
    'rooms', r.rooms, 'sqm', r.sqm, 'phone_views', r.phone_views, 'photos', r.photos);
end $$;

-- actions: sold | remove | renew | price
create or replace function public.owner_action(p_id uuid, p_token text, p_action text, p_price int default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r listings := public._owner(p_id, p_token);
begin
  if r.id is null then raise exception 'not_found'; end if;
  if p_action = 'sold' then update listings set status = 'sold', updated_at = now() where id = r.id;
  elsif p_action = 'remove' then update listings set status = 'removed', updated_at = now() where id = r.id;
  elsif p_action = 'renew' then
    if r.status <> 'approved' then raise exception 'not_approved'; end if;
    update listings set expires_at = now() + interval '60 days', updated_at = now() where id = r.id;
  elsif p_action = 'price' then
    if p_price is null or p_price < 500 then raise exception 'bad_price'; end if;
    -- a price change on an approved listing stays live; anything bigger needs a new listing
    update listings set price = p_price, updated_at = now() where id = r.id;
  else raise exception 'bad_action'; end if;
  return public.owner_get(p_id, p_token);
end $$;

revoke all on function public.submit_listing(jsonb), public.get_contact(uuid), public.owner_get(uuid,text),
  public.owner_action(uuid,text,text,int), public._owner(uuid,text), public._ip_hash() from public;
grant execute on function public.submit_listing(jsonb), public.get_contact(uuid), public.owner_get(uuid,text),
  public.owner_action(uuid,text,text,int) to anon, authenticated;
grant execute on function public.is_admin() to authenticated;

-- Photos bucket
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-photos', 'listing-photos', true, 5242880, array['image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg'];

drop policy if exists "df upload" on storage.objects;
create policy "df upload" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'listing-photos' and name ~ '^u/[0-9a-f-]{36}/[0-9]{1,2}(-t)?\.jpg$');
drop policy if exists "df admin delete" on storage.objects;
create policy "df admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'listing-photos' and public.is_admin());
