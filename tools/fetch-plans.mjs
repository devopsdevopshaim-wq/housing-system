// DiraFinder — planning & urban-renewal collector (runs in GitHub Actions, weekly).
// For every neighbourhood centre in assets/data/hoods-geo.js it gathers, from official open sources:
//   • XPlan, Israel Planning Administration (ags.iplan.gov.il, ArcGIS REST): plans whose blue line
//     touches the neighbourhood, with status, dates and the change in housing units.
//   • data.gov.il: urban-renewal complexes (pinui-binui / renewal tracks); each is located by the
//     XPlan geometry of its plan (mavat id = XPlan mp_id), falling back to plan number.
//   • Tel Aviv-Yafo GIS (gisn.tel-aviv.gov.il): building permits incl. the TAMA 38 flag, and active
//     construction sites — for Tel Aviv neighbourhoods only (no national TAMA 38 dataset exists).
//   • OpenStreetMap (Overpass): mapped construction sites, as a nationwide "being built now" signal.
// Output: <out>/plans.json (per-neighbourhood summaries) and <out>/geo/<i>.json (outlines for 3D).
// Usage: node tools/fetch-plans.mjs out/plans.json [prev.json]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT = process.argv[2] || "out/plans.json", DIR = dirname(OUT);
const PREVDIR = process.argv[3] || ""; // a checkout of the previous plans-data branch, for per-source fallback
const PREV = PREVDIR && existsSync(join(PREVDIR, "plans.json")) ? JSON.parse(readFileSync(join(PREVDIR, "plans.json"), "utf8")) : {};
const UA = { "User-Agent": "DiraFinder/1.0" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const q = encodeURIComponent;
const T0 = Date.now(), DEADLINE = T0 + 40 * 60000; // publish what we have well inside the job limit
const log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + "s", ...a);
async function get(url, opt = {}) {
  let err;
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(40000), ...opt });
      if (!r.ok) throw new Error(r.status + " " + url.slice(0, 140));
      const t = await r.text();
      if (t[0] !== "{" && t[0] !== "[") throw new Error("not json " + url.slice(0, 100));
      const j = JSON.parse(t);
      if (j.error) throw new Error("arcgis " + JSON.stringify(j.error).slice(0, 160));
      return j;
    } catch (e) { err = e; await sleep(2000 * (a + 1)); }
  }
  throw err;
}

// ---------- geometry ----------
const R = 6371000, rad = Math.PI / 180;
const dist = (a, b) => { const x = (b[0] - a[0]) * rad * Math.cos(((a[1] + b[1]) / 2) * rad), y = (b[1] - a[1]) * rad; return R * Math.hypot(x, y); };
function ringArea(r) { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return s / 2; }
function centroid(rings) {
  const r = rings.reduce((m, x) => (Math.abs(ringArea(x)) > Math.abs(ringArea(m)) ? x : m), rings[0]);
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f; }
  if (!a) return r[0];
  return [cx / (3 * a), cy / (3 * a)];
}
function simplify(ring, max = 48) { // keep outlines light: decimate evenly
  if (ring.length <= max) return ring;
  const step = ring.length / max, o = [];
  for (let i = 0; i < max; i++) o.push(ring[Math.floor(i * step)]);
  o.push(ring[0]); return o;
}
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const outline = (rings) => {
  const big = rings.filter((r) => r.length > 3).sort((a, b) => Math.abs(ringArea(b)) - Math.abs(ringArea(a))).slice(0, 2);
  return big.map((r) => simplify(r).map(r5));
};
function bbox(c, m) { const dy = m / 111320, dx = m / (111320 * Math.cos(c[1] * rad)); return [c[0] - dx, c[1] - dy, c[0] + dx, c[1] + dy]; }

// ---------- inputs ----------
const HOOD = JSON.parse(readFileSync("assets/data/hoods-geo.js", "utf8").replace(/^[\s\S]*?window\.HOOD_GEO\s*=\s*/, "").replace(/;\s*$/, ""));
const hoods = Object.entries(HOOD).map(([k, v], i) => ({ i, key: k, city: k.split("|")[0], hood: k.split("|")[1], c: [v.lon, v.lat], p: v.p }));

// ---------- XPlan ----------
const XP = "https://ags.iplan.gov.il/arcgisiplan/rest/services/PlanningPublic/Xplan/MapServer/1/query";
const XF = "mp_id,pl_number,pl_name,station_desc,internet_short_status,quantity_delta_120,pq_authorised_quantity_120,entity_subtype_desc,pl_area_dunam,pl_url,plan_county_name,receiving_date,depositing_date,pl_date_8,last_update_date,pl_landuse_string,pl_objectives";
const day = (ms) => (ms ? new Date(ms).toISOString().slice(0, 10) : "");
const RES = /מגורים|יח"ד|יחידות דיור|התחדשות|פינוי|בינוי|תמ"?א ?38|הריסה|חיזוק|עיבוי|139|דיור/;
function plan(f) {
  const a = f.attributes, rings = (f.geometry && f.geometry.rings) || [];
  return {
    mp: a.mp_id, num: a.pl_number, name: (a.pl_name || "").trim(), st: a.station_desc || "", stage: a.internet_short_status || "",
    du: Math.round(a.quantity_delta_120 || 0), auth: Math.round(a.pq_authorised_quantity_120 || 0), type: a.entity_subtype_desc || "",
    dunam: a.pl_area_dunam ? +a.pl_area_dunam.toFixed(1) : null, url: a.pl_url || "", city: a.plan_county_name || "",
    recv: day(a.receiving_date), dep: day(a.depositing_date), appr: day(a.pl_date_8), upd: day(a.last_update_date),
    use: (a.pl_landuse_string || "").slice(0, 160), goal: (a.pl_objectives || "").replace(/^[^^]{0,90}\^\s*/, "").replace(/\s+/g, " ").slice(0, 320),
    c: rings.length ? r5(centroid(rings)) : null, g: rings.length ? outline(rings) : null
  };
}
// phase of a plan in buyer terms
// XPlan station_desc values seen: אישור · הפקדה להתנגדויות/השגות · הכרעה בהתנגדויות / אישור · במילוי תנאים להפקדה ·
// בבדיקה תכנונית · בהליך אישור (with internet_short_status "בתהליך הפקדה" = before deposit) · הכנת תכנית · מסמך מדיניות
function phase(p) {
  const st = p.st.trim();
  if (/נדח|ביטול|בוטל|גנוז|לא אושר|נסגר/.test(st + p.stage)) return "dead";
  if (st === "אישור" || /^פרסום (ל)?מתן תוקף|^מאושרת/.test(st)) return "approved";
  if (/הפקדה להתנגדויות|הכרעה בהתנגדויות|^מופקדת/.test(st)) return "deposit";
  if (/מסמך מדיניות|תמ"א/.test(st)) return "dead";
  return "planning";
}
async function xplanBox(b) {
  const out = []; let off = 0;
  for (;;) {
    const j = await get(XP + "?geometry=" + q(b.join(",")) + "&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects"
      + "&outFields=" + XF + "&returnGeometry=true&outSR=4326&maxAllowableOffset=0.00003&resultOffset=" + off + "&resultRecordCount=200&f=json");
    out.push(...(j.features || []));
    if (!j.exceededTransferLimit || !(j.features || []).length) break;
    off += j.features.length; if (off > 1600) break;
  }
  return out;
}
async function xplanWhere(where) {
  const j = await get(XP + "?where=" + q(where) + "&outFields=" + XF + "&returnGeometry=true&outSR=4326&maxAllowableOffset=0.00003&f=json");
  return j.features || [];
}

// ---------- urban renewal (data.gov.il) ----------
async function renewalRows() {
  const out = []; let off = 0, total = Infinity;
  while (off < total) {
    const j = await get("https://data.gov.il/api/3/action/datastore_search?resource_id=f65a0daf-f737-49c5-9424-d378d52104f5&limit=1000&offset=" + off);
    total = j.result.total; out.push(...j.result.records); off += 1000; if (!j.result.records.length) break;
  }
  return out.map((r) => ({
    city: (r.Yeshuv || "").trim(), name: (r.ShemMitcham || "").trim(), exist: +r.YachadKayam || 0, add: +r.YachadTosafti || 0, total: +r.YachadMutza || 0,
    status: (r.Status || "").replace(/ /g, " ").replace(/\s+/g, " ").trim(), year: r.ShnatMatanTokef || "", track: r.Maslul || "", underway: r.Bebitzua || "",
    mavat: r.KishurLatar || "", map: r.KishurLaMapa || "", declared: r.TaarichHachraza || "", plan: (r.MisparTochnit || "").trim(),
    mp: +(((r.KishurLatar || "").match(/SV4\/1\/(\d+)/) || [])[1] || 0) || null
  }));
}

// ---------- Tel Aviv-Yafo permits & construction sites ----------
const TLV = "https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2/MapServer";
const tlvDate = (v) => (typeof v === "number" ? day(v) : String(v || "").slice(0, 10));
async function tlvPermits(b) {
  const where = "(sw_tama_38 IS NOT NULL AND sw_tama_38 <> '' AND sw_tama_38 <> 'לא') OR yechidot_diyur >= 4";
  const j = await get(TLV + "/772/query?where=" + q(where) + "&geometry=" + q(b.join(",")) + "&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects"
    + "&outFields=request_num,permission_date,sw_tama_38,sw_tama_38_chadash,sw_tama_38_tosefet,sug_bakasha,tochen_bakasha,building_stage,yechidot_diyur,addresses,tr_hathalat_bniya,occupation,maslul_rishuy,url_hadmaya"
    + "&returnGeometry=true&outSR=4326&maxAllowableOffset=0.00002&resultRecordCount=400&f=json");
  return (j.features || []).map((f) => {
    const a = f.attributes, rings = (f.geometry && f.geometry.rings) || [];
    const t38 = [a.sw_tama_38, a.sw_tama_38_chadash, a.sw_tama_38_tosefet].some((v) => v && v !== "לא" && v !== "0");
    return {
      req: a.request_num, addr: (a.addresses || "").split(/[;,]/)[0].trim(), stage: a.building_stage || "", du: a.yechidot_diyur || 0,
      t38, t38new: !!(a.sw_tama_38_chadash && a.sw_tama_38_chadash !== "לא"), kind: (a.sug_bakasha || "").slice(0, 60), what: (a.tochen_bakasha || "").replace(/\s+/g, " ").slice(0, 200),
      permit: tlvDate(a.permission_date), start: tlvDate(a.tr_hathalat_bniya), occ: tlvDate(a.occupation), sim: a.url_hadmaya || "",
      c: rings.length ? r5(centroid(rings)) : null, g: rings.length ? outline(rings) : null
    };
  });
}
async function tlvSites(b) {
  const j = await get(TLV + "/499/query?where=1%3D1&geometry=" + q(b.join(",")) + "&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects"
    + "&outFields=matzav_bniya,shimush,sug_bakasha,tochen_bakasha,ktovet,tr_tchilat_avoda,baalei_heter&returnGeometry=true&outSR=4326&maxAllowableOffset=0.00002&resultRecordCount=200&f=json");
  return (j.features || []).map((f) => {
    const a = f.attributes, rings = (f.geometry && f.geometry.rings) || [];
    return { addr: (a.ktovet || "").split(/[;,]/)[0].trim(), stage: a.matzav_bniya || "", use: (a.shimush || "").slice(0, 80), what: (a.tochen_bakasha || "").replace(/\s+/g, " ").slice(0, 200),
      dev: (a.baalei_heter || "").slice(0, 60), start: tlvDate(a.tr_tchilat_avoda), c: rings.length ? r5(centroid(rings)) : null, g: rings.length ? outline(rings) : null };
  });
}

// ---------- OSM construction sites ----------
const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
async function osmBox(b, c) {
  const bb = b.map((v) => v.toFixed(5)).join(",");
  const body = "data=" + q(`[out:json][timeout:60];(way["landuse"="construction"](${bb});way["building"="construction"](${bb}););out tags geom;`);
  let err;
  for (let a = 0; a < 2; a++) for (const u of OVERPASS) {
    try {
      const r = await fetch(u, { method: "POST", headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" }, body, signal: AbortSignal.timeout(70000) });
      const t = await r.text(); if (t[0] !== "{") throw new Error("HTTP " + r.status);
      return JSON.parse(t).elements.filter((e) => e.geometry && e.geometry.length > 3).map((e) => {
        const ring = e.geometry.map((p) => [p.lon, p.lat]), t2 = e.tags || {};
        return { id: e.id, name: t2.name || t2["name:he"] || "", kind: t2.construction || t2.building || "", lv: +t2["building:levels"] || null,
          area: Math.round(Math.abs(ringArea(ring.map((p) => [p[0] * 111320 * Math.cos(c[1] * rad), p[1] * 110540])))), c: r5(centroid([ring])), g: [simplify(ring).map(r5)] };
      }).filter((s) => s.area > 300);
    } catch (e) { err = e; await sleep(6000 * (a + 1)); }
  }
  throw err || new Error("overpass failed");
}

// ---------- run ----------
const status = {};
const job = async (k, fn, fb) => { try { const v = await fn(); status[k] = { ok: true }; return v; } catch (e) { console.warn("FAIL", k, e.message); status[k] = { ok: false, error: String(e.message).slice(0, 200) }; return fb; } };

const renewal = await job("renewal", renewalRows, []);
log("renewal rows", renewal.length);
// locate renewal complexes through XPlan
const byMp = new Map();
const mps = [...new Set(renewal.map((r) => r.mp).filter(Boolean))];
await job("renewal_geo", async () => {
  for (let i = 0; i < mps.length; i += 40) {
    const f = await xplanWhere("mp_id IN (" + mps.slice(i, i + 40).join(",") + ")");
    f.forEach((x) => { const p = plan(x); if (p.c && (!byMp.has(p.mp) || (p.g && p.g[0].length > byMp.get(p.mp).g[0].length))) byMp.set(p.mp, p); });
    await sleep(200);
  }
  log("renewal by mp", byMp.size);
  const miss = renewal.filter((r) => r.plan && !(r.mp && byMp.has(r.mp)));
  for (let i = 0; i < miss.length; i += 25) { // fallback: by plan number (old-style numbers are often absent from XPlan)
    const nums = miss.slice(i, i + 25).map((r) => "'" + r.plan.replace(/'/g, "''") + "'");
    const f = await xplanWhere("pl_number IN (" + nums.join(",") + ")");
    f.forEach((x) => { const p = plan(x); if (p.c) byMp.set("n:" + p.num, p); });
    await sleep(400);
  }
});
renewal.forEach((r) => { const p = (r.mp && byMp.get(r.mp)) || byMp.get("n:" + r.plan); if (p) { r.c = p.c; r.g = p.g; r.xst = p.st; r.xupd = p.upd; } });
log("renewal located", renewal.filter((r) => r.c).length);

const prevIdx = new Map(((PREV.hoods) || []).map((h) => [h.key, h.i]));
const prevHood = { get(key) { const i = prevIdx.get(key); if (i == null) return null; try { return JSON.parse(readFileSync(join(PREVDIR, "h", i + ".json"), "utf8")); } catch (e) { return null; } } };
const out = { updated: new Date().toISOString(), sources: {}, hoods: [] };
mkdirSync(join(DIR, "geo"), { recursive: true }); mkdirSync(join(DIR, "h"), { recursive: true });
// OSM construction sites: one query per city (bbox around its neighbourhoods), one at a time, with backoff
const osmByCity = new Map();
{
  const byCity = {}; hoods.forEach((h) => (byCity[h.city] = byCity[h.city] || []).push(h));
  let fails = 0;
  for (const [city, hs] of Object.entries(byCity)) {
    if (fails >= 6 || Date.now() > T0 + 12 * 60000) break;
    const pad = 850, bx = hs.map((h) => bbox(h.c, pad));
    const b = [Math.min(...bx.map((x) => x[1])), Math.min(...bx.map((x) => x[0])), Math.max(...bx.map((x) => x[3])), Math.max(...bx.map((x) => x[2]))];
    try { osmByCity.set(city, await osmBox(b, hs[0].c)); fails = 0; } catch (e) { fails++; console.warn("osm", city, e.message); await sleep(8000); }
    await sleep(1500);
  }
  status.osm = { ok: osmByCity.size > 0, cities: osmByCity.size };
  log("osm cities", osmByCity.size, "of", Object.keys(byCity).length);
}
async function doHood(h) {
  const b = bbox(h.c, h.p === "hood" ? 700 : 1100), rad0 = h.p === "hood" ? 900 : 1400;
  const rec = { i: h.i, key: h.key, city: h.city, hood: h.hood, c: h.c, p: h.p };
  const geo = { plans: [], renewal: [], permits: [], sites: [] };
  try {
    const seen = new Set();
    const raw = (await xplanBox(b)).map(plan).filter((p) => {
      if (!p.num || seen.has(p.num)) return false; seen.add(p.num);
      if (/הודעה לפי סעיף/.test(p.type) || (p.dunam && p.dunam > 2500)) return false;   // notices, national/district plans
      const res = p.du > 0 || p.auth > 0 || RES.test(p.name + " " + p.goal + " " + p.use);
      if (!res) return false;
      const ph = phase(p); p.ph = ph;
      if (ph === "dead") return false;
      if (ph === "approved" && (p.appr || p.upd) < "2014") return false;                 // old, already built out
      return true;
    });
    raw.sort((a, b2) => (b2.du || 0) - (a.du || 0) || (b2.upd > a.upd ? 1 : -1));
    rec.plans = raw.slice(0, 40).map(({ g, ...p }) => p);
    geo.plans = raw.slice(0, 40).filter((p) => p.g).map((p) => ({ num: p.num, ph: p.ph, du: p.du, name: p.name, g: p.g }));
    status.xplan = status.xplan || { ok: true };
  } catch (e) { console.warn("xplan", h.key, e.message); status.xplan = { ok: false, error: String(e.message).slice(0, 200) }; const pv = prevHood.get(h.key); if (pv) rec.plans = pv.plans; }

  const cityN = h.city.replace(/[-\s]/g, "").replace("יפו", "");
  const rn = renewal.filter((r) => (r.c ? dist(r.c, h.c) < rad0 : false) && r.city.replace(/[-\s]/g, "").replace("יפו", "").slice(0, 4) === cityN.slice(0, 4));
  rec.renewal = rn.map(({ g, mp, ...r }) => r);
  geo.renewal = rn.filter((r) => r.g).map((r) => ({ name: r.name, add: r.add, status: r.status, g: r.g }));
  rec.renewalCity = renewal.filter((r) => r.city.replace(/[-\s]/g, "").replace("יפו", "") === cityN).length;

  if (/תל אביב/.test(h.city)) {
    rec.permits = await job("tlv_permits", () => tlvPermits(b), (prevHood.get(h.key) || {}).permits || []);
    rec.sites = await job("tlv_sites", () => tlvSites(b), (prevHood.get(h.key) || {}).sites || []);
    geo.permits = rec.permits.filter((p) => p.g && /בבניה|קיים היתר/.test(p.stage) && (p.t38 || p.du >= 4)).map((p) => ({ addr: p.addr, stage: p.stage, du: p.du, t38: p.t38, g: p.g }));
    geo.sites = rec.sites.filter((s) => s.g).map((s) => ({ addr: s.addr, stage: s.stage, g: s.g }));
    // keep the summary lean: counts for everything, details for TAMA 38 and active construction only
    const all = rec.permits;
    rec.permitStats = { total: all.length, t38: all.filter((p) => p.t38).length, t38new: all.filter((p) => p.t38new).length, du: all.reduce((a, p) => a + (p.du || 0), 0),
      byStage: all.reduce((m, p) => ((m[p.stage || "אחר"] = (m[p.stage || "אחר"] || 0) + 1), m), {}), t38ByStage: all.filter((p) => p.t38).reduce((m, p) => ((m[p.stage || "אחר"] = (m[p.stage || "אחר"] || 0) + 1), m), {}) };
    rec.permits = all.filter((p) => /בבניה|קיים היתר/.test(p.stage) && (p.t38 || p.du >= 8)).sort((a, b) => (b.du || 0) - (a.du || 0)).slice(0, 40).map(({ g, ...p }) => p);
    rec.sites = rec.sites.slice(0, 40).map(({ g, ...s }) => s);
  }
  const osm = osmByCity.has(h.city) ? osmByCity.get(h.city).filter((x) => dist(x.c, h.c) < (h.p === "hood" ? 750 : 1150)) : null;
  if (osm) { rec.osm = osm.map(({ g, ...s }) => s); osm.forEach((s) => geo.sites.push({ addr: s.name, stage: "אתר בנייה (OSM)", lv: s.lv, osm: 1, g: s.g })); }
  else rec.osm = (prevHood.get(h.key) || {}).osm || [];
  writeFileSync(join(DIR, "geo", h.i + ".json"), JSON.stringify(geo));
  writeFileSync(join(DIR, "h", h.i + ".json"), JSON.stringify(rec));
  log(h.i, h.key, "plans", (rec.plans || []).length, "renewal", rec.renewal.length, "permits", (rec.permits || []).length, "osm", rec.osm.length);
  return rec;
}
const results = new Array(hoods.length);
let next = 0;
async function worker() {
  while (next < hoods.length) {
    const h = hoods[next++];
    if (Date.now() > DEADLINE) { const pv = prevHood.get(h.key); if (pv) results[h.i] = pv; continue; }
    try { results[h.i] = await doHood(h); } catch (e) { console.warn("hood", h.key, e.message); const pv = prevHood.get(h.key); if (pv) results[h.i] = pv; }
    await sleep(300);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
// lean index for the main site: one line per neighbourhood
const Y = new Date().getUTCFullYear();
out.hoods = results.filter(Boolean).map((r) => {
  const u = { built: 0, approved: 0, deposit: 0, planning: 0 };
  (r.plans || []).forEach((p) => { if (p.du > 0 && u[p.ph] != null && !(p.ph === "approved" && +(p.appr || p.upd || "0").slice(0, 4) < Y - 8)) u[p.ph] += p.du; });
  const rn = r.renewal || [];
  return { i: r.i, key: r.key, city: r.city, hood: r.hood, c: r.c, p: r.p,
    s: { u, plans: (r.plans || []).length, rn: rn.length, rnAdd: rn.reduce((a, x) => a + (x.add || 0), 0), rnTop: rn[0] ? [rn[0].name, rn[0].status || rn[0].track] : null,
      t38: r.permitStats ? r.permitStats.t38 : null, build: (r.sites || []).length + (r.permits || []).filter((p) => /בבניה/.test(p.stage)).length + ((r.sites || []).length ? 0 : (r.osm || []).length) } };
});

out.status = status;
out.renewalTotal = renewal.length; out.renewalLocated = renewal.filter((r) => r.c).length;
writeFileSync(OUT, JSON.stringify(out));
console.log("wrote", OUT, (JSON.stringify(out).length / 1024).toFixed(0) + " KB");
if (!out.hoods.some((h) => (h.plans || []).length)) process.exit(1);
