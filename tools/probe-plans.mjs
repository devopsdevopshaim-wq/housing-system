// Reachability / schema probe for planning sources (run in GitHub Actions with mode=probe).
import { writeFileSync, mkdirSync } from "node:fs";
const UA = { "User-Agent": "DiraFinder/1.0" };
const out = {};
async function probe(k, url, n = 3000) {
  try {
    const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(60000) });
    const t = await r.text();
    out[k] = { status: r.status, len: t.length, head: t.slice(0, n) };
  } catch (e) { out[k] = { err: String(e.message) }; }
  console.log(k, out[k].status || out[k].err);
}
const q = (s) => encodeURIComponent(s);
const T = "https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2/MapServer";
await probe("tlv_772", T + "/772?f=json", 6000);
await probe("tlv_772_q", T + "/772/query?where=1%3D1&outFields=*&returnGeometry=true&outSR=4326&resultRecordCount=3&f=json", 6000);
await probe("tlv_499", T + "/499?f=json", 5000);
await probe("tlv_499_q", T + "/499/query?where=1%3D1&outFields=*&returnGeometry=true&outSR=4326&resultRecordCount=3&f=json", 6000);
await probe("tlv_772_cnt", T + "/772/query?where=1%3D1&returnCountOnly=true&f=json");
await probe("tlv_499_cnt", T + "/499/query?where=1%3D1&returnCountOnly=true&f=json");
const X = "https://ags.iplan.gov.il/arcgisiplan/rest/services/PlanningPublic/Xplan/MapServer/1/query";
await probe("xplan_in", X + "?where=" + q("pl_number IN ('גב/490','תא/4444')") + "&outFields=pl_number,pl_name,station_desc,internet_short_status,quantity_delta_120,pq_authorised_quantity_120,entity_subtype_desc,pl_url,pl_date_8,depositing_date&returnGeometry=true&outSR=4326&maxAllowableOffset=0.00005&f=json", 5000);
await probe("xplan_env2", X + "?geometry=" + q("34.775,32.06,34.785,32.07") + "&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=pl_number,pl_name,station_desc,internet_short_status,quantity_delta_120,pq_authorised_quantity_120,entity_subtype_desc,pl_area_dunam,last_update_date&returnGeometry=false&resultRecordCount=40&f=json", 9000);
mkdirSync("out", { recursive: true });
writeFileSync("out/probe.json", JSON.stringify(out, null, 1));
