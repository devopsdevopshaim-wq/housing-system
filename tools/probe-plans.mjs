// One-off reachability probe for planning / renewal sources (run in GitHub Actions).
import { writeFileSync, mkdirSync } from "node:fs";
const UA = { "User-Agent": "DiraFinder/1.0" };
const out = {};
async function probe(k, url, n = 1500) {
  try {
    const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(45000) });
    const t = await r.text();
    out[k] = { status: r.status, len: t.length, head: t.slice(0, n) };
  } catch (e) { out[k] = { err: String(e.message) }; }
  console.log(k, out[k].status || out[k].err);
}
const X = "https://ags.iplan.gov.il/arcgisiplan/rest/services";
const q = (s) => encodeURIComponent(s);
await probe("ags_root", X + "?f=json", 4000);
await probe("xplan", X + "/PlanningPublic/Xplan/MapServer?f=json", 6000);
await probe("xplan_l1", X + "/PlanningPublic/Xplan/MapServer/1?f=json", 8000);
await probe("xplan_q", X + "/PlanningPublic/Xplan/MapServer/1/query?where=" + q("pl_number='גב/490'") + "&outFields=*&returnGeometry=false&f=json", 4000);
await probe("xplan_env", X + "/PlanningPublic/Xplan/MapServer/1/query?geometry=" + q("34.77,32.06,34.78,32.07") + "&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&resultRecordCount=5&f=json", 6000);
for (const s of ["דירה בהנחה", "התחדשות עירונית", "תמא 38", "היתרי בניה", "התחלות בנייה", "תכניות"]) await probe("ckan_" + s, "https://data.gov.il/api/3/action/package_search?rows=8&q=" + q(s), 6000);
await probe("nominatim", "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=il&q=" + q("ערבי נחל, גבעתיים"));
await probe("photon", "https://photon.komoot.io/api/?limit=1&q=" + q("ערבי נחל גבעתיים"));
await probe("tlv_gis", "https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2/MapServer?f=json", 12000);
await probe("govmap", "https://www.govmap.gov.il/", 300);
await probe("mavat", "https://mavat.iplan.gov.il/rest/api/SV4/1?mid=5073314", 1500);
await probe("overpass", "https://overpass-api.de/api/interpreter?data=" + q('[out:json][timeout:25];way["landuse"="construction"](32.05,34.76,32.08,34.80);out center tags 5;'), 2000);
mkdirSync("out", { recursive: true });
writeFileSync("out/probe.json", JSON.stringify(out, null, 1));
