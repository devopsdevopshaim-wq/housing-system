/* Test fixtures for the live listing viewer: raw Overpass answers and Terrarium tiles
   for a few neighbourhood centres, fetched with exactly the queries the browser sends.
   Run on GitHub Actions (workflow p3d-fixture). Data © OpenStreetMap contributors (ODbL). */
import { writeFileSync, mkdirSync } from "fs";
import { worldQuery, poiQuery, OVERPASS, TERRAIN_URL } from "../src/p3d/osmcore.js";
const OUT = process.argv[2] || "out-fix";
const UA = { "User-Agent": "DiraFinder/1.0 (test fixtures)" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PTS = [["ta", 32.06755, 34.77193], ["hrz", 32.17394, 34.80818], ["ntn", 32.27849, 34.84281]];
mkdirSync(OUT + "/tiles", { recursive: true });
async function op(q) {
  for (let round = 0; round < 3; round++) for (const u of OVERPASS) {
    try { const r = await fetch(u, { method: "POST", headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(q) }); if (r.ok) return await r.text(); console.log(u, r.status); } catch (e) { console.log(u, e.message); }
    await sleep(8000);
  }
  throw new Error("overpass failed");
}
const got = new Set();
for (const [id, lat, lon] of PTS) {
  const w = await op(worldQuery(lat, lon)); writeFileSync(`${OUT}/${id}_world.json`, w); console.log(id, "world", w.length);
  await sleep(3000);
  const p = await op(poiQuery(lat, lon)); writeFileSync(`${OUT}/${id}_poi.json`, p); console.log(id, "poi", p.length);
  // every z14 tile within ±2 km
  const Z = 14, n = 2 ** Z, tx = l => Math.floor((l + 180) / 360 * n), ty = a => { const r = a * Math.PI / 180; return Math.floor((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n); };
  for (let x = tx(lon - 0.022); x <= tx(lon + 0.022); x++) for (let y = ty(lat + 0.018); y <= ty(lat - 0.018); y++) {
    const k = `${Z}_${x}_${y}`; if (got.has(k)) continue; got.add(k);
    const r = await fetch(TERRAIN_URL(Z, x, y), { headers: UA }); if (r.ok) writeFileSync(`${OUT}/tiles/${k}.png`, Buffer.from(await r.arrayBuffer()));
    console.log("tile", k, r.status);
  }
  await sleep(5000);
}
