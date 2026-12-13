// DiraFinder — official live data collector.
// Pulls public, official open data and writes one compact JSON for the site:
//   • Bank of Israel (edge.boi.gov.il, SDMX): policy rate, average rates on new mortgages,
//     regional dwelling price indices.
//   • Central Bureau of Statistics (api.cbs.gov.il): dwelling price index (code 40010).
//   • data.gov.il (CKAN): "דירה בהנחה" lotteries, urban renewal compounds, vacant public housing.
// Each source is independent: if one fails, the previous values for it are kept.
// Usage: node tools/fetch-live.mjs <out.json> [previous.json]
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const OUT = process.argv[2] || "live.json";
import { mkdirSync } from "node:fs"; import { dirname } from "node:path";
const PREV = process.argv[3] || OUT;
const prev = existsSync(PREV) ? JSON.parse(readFileSync(PREV, "utf8")) : {};
const UA = { "User-Agent": "DiraFinder/1.0" }; // note: some gov WAFs reject a URL inside the UA
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, kind = "json") {
  let err;
  for (let a = 0; a < 4; a++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(90000) });
      if (!r.ok) throw new Error(r.status + " " + url);
      return kind === "json" ? await r.json() : await r.text();
    } catch (e) { err = e; await sleep(3000 * (a + 1)); }
  }
  throw err;
}
function csv(text) {
  const lines = text.replace(/^﻿/, "").trim().split(/\r?\n/), head = splitCsv(lines.shift());
  return lines.map((l) => { const c = splitCsv(l), o = {}; head.forEach((h, i) => (o[h] = c[i])); return o; });
}
function splitCsv(line) { // RFC 4180: quoted fields may hold commas and doubled quotes
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur); return out;
}
const num = (v) => (v === undefined || v === null || v === "" || v === "-" ? null : +String(v).replace(/,/g, ""));
const ymAgo = (n) => { const d = new Date(); d.setUTCMonth(d.getUTCMonth() - n); return d.toISOString().slice(0, 7); };
const BOI = "https://edge.boi.gov.il/FusionEdgeServer/sdmx/v2/data/dataflow/BOI.STATISTICS/";

// ---------- Bank of Israel: policy rate ----------
async function boiRate() {
  const rows = csv(await get(BOI + "BR/1.0/MNT_RIB_BOI_D?startperiod=" + ymAgo(36) + "-01&format=csv", "text")).filter((r) => r.OBS_VALUE);
  const last = rows[rows.length - 1];
  const monthly = {}; rows.forEach((r) => (monthly[r.TIME_PERIOD.slice(0, 7)] = +r.OBS_VALUE));
  // date of the last change = start of the current level
  let since = last.TIME_PERIOD;
  for (let i = rows.length - 1; i >= 0 && +rows[i].OBS_VALUE === +last.OBS_VALUE; i--) since = rows[i].TIME_PERIOD;
  return { rate: +last.OBS_VALUE, prime: +(+last.OBS_VALUE + 1.5).toFixed(2), date: last.TIME_PERIOD, since, hist: Object.entries(monthly) };
}

// ---------- Bank of Israel: average rates on new housing loans (banking supervision) ----------
const MRTG = { katz: 1492, kalatz: 467, v5tzBench: 1489, v5tzMargin: 1488, cpiAll: 1485, fxAll: 689, termKatz: 1491, termAll: 461, pti: 155, loans: 31, volume: 32 };
async function mortgage() {
  const ids = Object.values(MRTG).map((n) => "BNK_99034_LR_BIR_MRTG_" + n).join("+");
  const rows = csv(await get(BOI + "BIR_MRTG_99/1.0/" + ids + "?startperiod=" + ymAgo(30) + "&format=csv", "text")).filter((r) => r.OBS_VALUE);
  const by = {}; rows.forEach((r) => { const n = +r.SERIES_CODE.split("_").pop(); (by[n] = by[n] || []).push([r.TIME_PERIOD, +r.OBS_VALUE]); });
  Object.values(by).forEach((a) => a.sort((x, y) => (x[0] < y[0] ? -1 : 1)));
  const lastOf = (n) => (by[n] && by[n].length ? by[n][by[n].length - 1] : [null, null]);
  const month = lastOf(MRTG.katz)[0];
  const at = (n) => { const a = by[n] || [], hit = a.find((x) => x[0] === month); return hit ? hit[1] : null; };
  const o = { month };
  for (const k of Object.keys(MRTG)) o[k] = at(MRTG[k]);
  o.v5tz = o.v5tzBench != null && o.v5tzMargin != null ? +(o.v5tzBench + o.v5tzMargin).toFixed(2) : null;
  o.hist = { katz: by[MRTG.katz] || [], kalatz: by[MRTG.kalatz] || [] };
  return o;
}

// ---------- Dwelling price indices (CBS national + BoI regional) ----------
async function prices() {
  const j = await get("https://api.cbs.gov.il/index/data/price?id=40010&format=json&download=false&last=36");
  const pts = (j.month && j.month[0] && j.month[0].date) || [];
  const hist = pts.map((d) => [d.year + "-" + String(d.month).padStart(2, "0"), d.currBase.value, d.percentYear, d.percent]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const last = hist[hist.length - 1];
  const out = { month: last[0], value: last[1], yoy: last[2], mom: last[3], base: pts[0] ? pts[0].currBase.baseDesc : "", hist, districts: {} };
  try {
    const names = { JERUSALEM: "ירושלים", TELAVIV: "תל אביב", CENTER: "מרכז", HAIFA: "חיפה", NORTH: "צפון", SOUTH: "דרום", NEW: "דירות חדשות" };
    const ids = Object.keys(names).map((k) => "IND_FLT_" + k + "_M").join("+");
    const rows = csv(await get(BOI + "REAL_ES_DF/1.0/" + ids + "?startperiod=" + ymAgo(26) + "&format=csv", "text")).filter((r) => r.OBS_VALUE);
    const by = {}; rows.forEach((r) => (by[r.SERIES_CODE] = by[r.SERIES_CODE] || []).push([r.TIME_PERIOD, +r.OBS_VALUE]));
    for (const [k, he] of Object.entries(names)) {
      const a = (by["IND_FLT_" + k + "_M"] || []).sort((x, y) => (x[0] < y[0] ? -1 : 1)); if (!a.length) continue;
      const l = a[a.length - 1], y = a.find((x) => x[0] === (+l[0].slice(0, 4) - 1) + l[0].slice(4));
      out.districts[he] = { month: l[0], value: l[1], yoy: y ? +((l[1] / y[1] - 1) * 100).toFixed(1) : null };
    }
  } catch (e) { console.warn("districts:", e.message); out.districts = (prev.prices && prev.prices.districts) || {}; }
  return out;
}

// ---------- data.gov.il ----------
const CKAN = "https://data.gov.il/api/3/action/datastore_search";
async function ckanAll(resource, fields, extra = "") {
  const out = []; let offset = 0, total = Infinity;
  while (offset < total) {
    const j = await get(CKAN + "?resource_id=" + resource + "&limit=1000&offset=" + offset + (fields ? "&fields=" + encodeURIComponent(fields) : "") + extra);
    total = j.result.total; out.push(...j.result.records); offset += 1000;
    if (!j.result.records.length) break;
    await sleep(500);
  }
  return out;
}
function parseDate(s) { // "21/01/2025" or "1/27/2025 10:38:07 AM"
  if (!s || s === "-") return null;
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s/); if (m) return `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
  return s.slice(0, 10);
}
async function lotteries() {
  const f = "LotteryId,LamasName,Neighborhood,ProjectName,ProviderName,PriceForMeter,LotteryHousingUnits,Subscribers,Winners,SubscribersBenyMakom,LotteryNativeHousingUnits,LotteryEndSignupDate,LotteryExecutionDate,LotteryStatusValue,ProjectStatus,MarketingMethodDesc,LotteryType";
  const rows = await ckanAll("7c8255d0-49ef-49db-8904-4cf917586031", f);
  const L = rows.map((r) => ({
    id: r.LotteryId, city: (r.LamasName || "").trim(), hood: r.Neighborhood && r.Neighborhood !== "-" ? r.Neighborhood : "", project: r.ProjectName, dev: r.ProviderName,
    ppm: num(r.PriceForMeter), units: num(r.LotteryHousingUnits), subs: num(r.Subscribers), win: num(r.Winners), local: num(r.LotteryNativeHousingUnits),
    end: parseDate(r.LotteryEndSignupDate), exec: parseDate(r.LotteryExecutionDate), status: r.LotteryStatusValue, pstatus: r.ProjectStatus, method: r.MarketingMethodDesc
  })).sort((a, b) => b.id - a.id);
  const open = L.filter((x) => x.status !== "פורסמו תוצאות");
  const done = L.filter((x) => x.status === "פורסמו תוצאות" && x.subs > 0 && x.units > 0);
  const byCity = {};
  done.forEach((x) => {
    const c = (byCity[x.city] = byCity[x.city] || { n: 0, units: 0, subs: 0, ppm: [], last: "" });
    c.n++; c.units += x.units; c.subs += x.subs; if (x.ppm) c.ppm.push(x.ppm); if ((x.exec || "") > c.last) c.last = x.exec || "";
  });
  const cities = Object.entries(byCity).map(([city, c]) => [city, c.n, c.units, c.subs, c.ppm.length ? Math.round(c.ppm.reduce((a, b) => a + b) / c.ppm.length) : null, c.last])
    .sort((a, b) => b[2] - a[2]);
  const latest = done.reduce((m, x) => ((x.exec || "") > m ? x.exec : m), "");
  return { total: L.length, latest, open, recent: done.slice(0, 60), cities };
}
async function renewal() {
  const rows = await ckanAll("f65a0daf-f737-49c5-9424-d378d52104f5", "");
  const R = rows.map((r) => [ (r.Yeshuv || "").trim(), r.ShemMitcham || "", num(r.YachadKayam), num(r.YachadTosafti), num(r.YachadMutza), r.Status || "", r.ShnatMatanTokef || "", r.Maslul || "", r.Bebitzua || "", r.KishurLatar || "", r.KishurLaMapa || "", r.TaarichHachraza || "", r.MisparTochnit || "" ]);
  return { total: R.length, cols: ["city", "name", "existing", "added", "total", "status", "approvedYear", "track", "underway", "mavat", "map", "declared", "plan"], rows: R };
}
async function publicHousing() {
  const rows = await ckanAll("c3a68837-9b7a-4ee7-bd92-130678dc8ae3", "CityLmsName,NumOfRooms,Floor,TotalArea,ValidityDate,CompanyName,StatusName,PropertyTypeName");
  const by = {}; let validity = "";
  rows.forEach((r) => {
    const c = (r.CityLmsName || "").trim(), o = (by[c] = by[c] || { n: 0, rooms: {}, co: {} });
    o.n++; const k = String(r.NumOfRooms); o.rooms[k] = (o.rooms[k] || 0) + 1; o.co[r.CompanyName] = 1;
    if ((r.ValidityDate || "") > validity) validity = r.ValidityDate;
  });
  return { total: rows.length, validity, cities: Object.entries(by).map(([c, o]) => [c, o.n, o.rooms, Object.keys(o.co).join(", ")]).sort((a, b) => b[1] - a[1]) };
}

const JOBS = { boi: boiRate, mortgage, prices, lotteries, renewal, publicHousing };
const out = { updated: new Date().toISOString(), status: {} };
for (const [k, fn] of Object.entries(JOBS)) {
  try { out[k] = await fn(); out.status[k] = { ok: true, at: out.updated }; console.log("ok", k); }
  catch (e) {
    console.warn("FAIL", k, e.message);
    out[k] = prev[k] || null;
    out.status[k] = { ok: false, error: String(e.message).slice(0, 200), at: (prev.status && prev.status[k] && prev.status[k].at) || null };
  }
}
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(out));
console.log("wrote", OUT, (JSON.stringify(out).length / 1024).toFixed(0) + " KB");
if (!Object.values(out.status).some((s) => s.ok)) process.exit(1);
