/* Listings: two ways to run.
   1) Without a server (default): the form builds a listing file that the
      publisher sends to DF_INBOX; admin.html approves it and commits it to
      assets/data/listings.json in DF_REPO.
   2) With Supabase: fill DF_SUPA (the anon key is public by design, every
      permission is enforced in supabase/schema.sql). */
window.DF_INBOX = {
  whatsapp: "",   // the site's WhatsApp number for receiving listings, e.g. "050-0000000"
  email: ""       // optional: an email address for receiving listings
};
window.DF_REPO = { repo: "devopsdevopshaim-wq/housing-system", branch: "main" };
window.DF_SUPA = {
  url: "",   // https://<project-ref>.supabase.co
  anon: ""   // anon public key
};
