/* Collects the real surroundings for each 3D project and writes one JSON per project:
   - OpenStreetMap (Overpass): building footprints + heights/levels, roads, land use, parks,
     water and coastline, trees, and the nearest real points of interest.
   - Terrain: AWS Terrain Tiles (Terrarium encoding, open data) sampled on a 12 m grid.
   - A plot for the demo building: the emptiest spot near the requested point (for a sea-front
     project, the emptiest spot 180–320 m from the coastline).
   Also downloads a CC0 sky HDRI from Poly Haven for image-based lighting.
   Run (on GitHub Actions, which has open internet): node tools/fetch-p3d.mjs out-dir
   Data © OpenStreetMap contributors (ODbL). */
import { writeFileSync, mkdirSync } from "fs";
import { PNG } from "pngjs";
import { PROJECTS } from "../src/p3d/projects.js";

const OUT = process.argv[2] || "out-p3d";
const UA = { "User-Agent": "DiraFinder/1.0 (3D project viewer)" };
const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const r1 = v => Math.round(v * 10) / 10;
mkdirSync(OUT + "/osm", { recursive: true });
mkdirSync(OUT + "/hdri", { recursive: true });

async function overpass(q) {
  for (let round = 0; round < 3; round++) for (const u of OVERPASS) {
    try {
      const r = await fetch(u, { method: "POST", headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(q) });
      if (r.ok) return await r.json();
      console.log("overpass", u, r.status);
    } catch (e) { console.log("overpass", u, e.message); }
    await sleep(8000);
  }
  throw new Error("overpass failed");
}
function projector(lat0, lon0) {
  const kx = Math.cos(lat0 * Math.PI / 180) * 111320, kz = 110540;
  return { to: (lat, lon) => [(lon - lon0) * kx, -(lat - lat0) * kz], back: (x, z) => [lat0 - z / kz, lon0 + x / kx] };
}
function bboxOf(P) {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  P.buildings.forEach(b => { x0 = Math.min(x0, b.x - b.w / 2); x1 = Math.max(x1, b.x + b.w / 2); z0 = Math.min(z0, b.z - b.d / 2); z1 = Math.max(z1, b.z + b.d / 2); });
  if (P.pool) { z1 = Math.max(z1, P.pool.z + P.pool.d / 2 + 22); }
  const m = 26; return { x0: x0 - m, x1: x1 + m, z0: z0 - m, z1: z1 + m };
}
function ringsOf(el) {
  if (el.type === "way" && el.geometry) return [el.geometry.map(g => [g.lat, g.lon])];
  if (el.type === "relation" && el.members) return el.members.filter(m => m.role !== "inner" && m.geometry).map(m => m.geometry.map(g => [g.lat, g.lon]));
  return [];
}
function area(p) { let a = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) a += (p[j] * p[i + 1] - p[i] * p[j + 1]); return a / 2; }
function centroid(p) { let x = 0, z = 0, n = p.length / 2; for (let i = 0; i < p.length; i += 2) { x += p[i]; z += p[i + 1]; } return [x / n, z / n]; }

/* ---------- terrain ---------- */
const tiles = new Map();
async function tile(z, x, y) {
  const k = z + "/" + x + "/" + y;
  if (!tiles.has(k)) {
    const r = await fetch("https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" + k + ".png", { headers: UA });
    if (!r.ok) throw new Error("terrain " + k + " " + r.status);
    tiles.set(k, PNG.sync.read(Buffer.from(await r.arrayBuffer())));
  }
  return tiles.get(k);
}
async function elevation(lat, lon, Z = 15) {
  const n = 2 ** Z, fx = (lon + 180) / 360 * n * 256, la = lat * Math.PI / 180;
  const fy = (1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * n * 256;
  const px = Math.floor(fx - 0.5), py = Math.floor(fy - 0.5), tx = fx - 0.5 - px, ty = fy - 0.5 - py;
  const v = async (X, Y) => { const t = await tile(Z, Math.floor(X / 256), Math.floor(Y / 256)), i = ((Y % 256) * 256 + (X % 256)) * 4, d = t.data; return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768; };
  const a = await v(px, py), b = await v(px + 1, py), c = await v(px, py + 1), d = await v(px + 1, py + 1);
  return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
}

/* ---------- classification ---------- */
const ROAD_W = { motorway: 16, trunk: 14, primary: 12, secondary: 10, tertiary: 8.5, unclassified: 6.5, residential: 6.5, living_street: 5, service: 4, pedestrian: 5, footway: 2.4, path: 2, cycleway: 2.2, steps: 2.2, track: 3 };
function areaKind(t) {
  if (t.natural === "water" || t.landuse === "reservoir" || t.leisure === "swimming_pool") return "water";
  if (t.natural === "beach" || t.natural === "sand") return "sand";
  if (/^(park|garden|playground|dog_park)$/.test(t.leisure || "") || /^(grass|village_green|recreation_ground|meadow|cemetery)$/.test(t.landuse || "") || t.natural === "grassland") return "grass";
  if (t.leisure === "pitch" || t.leisure === "stadium" || t.leisure === "sports_centre") return "pitch";
  if (t.natural === "wood" || t.landuse === "forest" || t.natural === "scrub" || t.landuse === "orchard") return "wood";
  if (t.amenity === "parking") return "parking";
  if (t.amenity === "school" || t.amenity === "university" || t.amenity === "hospital") return "campus";
  if (/^(commercial|retail)$/.test(t.landuse || "")) return "commercial";
  if (t.landuse === "industrial") return "industrial";
  if (t.landuse === "construction" || t.landuse === "brownfield") return "construction";
  if (t.landuse === "residential") return "residential";
  return null;
}
function heightOf(t) {
  const num = s => { const v = parseFloat(String(s || "").replace(",", ".")); return isFinite(v) ? v : null; };
  const h = num(t.height) || num(t["building:height"]), lv = num(t["building:levels"]);
  const mh = num(t.min_height) || (num(t["building:min_level"]) || 0) * 3.1;
  return { h, lv, mh };
}
const CATS = [
  ["beach", "חוף הים", t => t.natural === "beach"],
  ["rail", "תחנת רכבת", t => (t.railway === "station" || t.railway === "halt") && t.station !== "light_rail" && t.station !== "subway"],
  ["lrt", "רכבת קלה", t => t.railway === "tram_stop" || t.station === "light_rail" || t.light_rail === "yes"],
  ["school", "בית ספר", t => t.amenity === "school"],
  ["kinder", "גן ילדים", t => t.amenity === "kindergarten"],
  ["park", "פארק", t => t.leisure === "park"],
  ["super", "סופרמרקט", t => t.shop === "supermarket"],
  ["mall", "מרכז קניות", t => t.shop === "mall"],
  ["clinic", "קופת חולים / מרפאה", t => t.amenity === "clinic" || t.amenity === "doctors" || t.healthcare === "clinic"],
  ["hospital", "בית חולים", t => t.amenity === "hospital"],
  ["syn", "בית כנסת", t => t.amenity === "place_of_worship" && t.religion === "jewish"],
  ["pharm", "בית מרקחת", t => t.amenity === "pharmacy"]
];
const ICON = { beach: "≈", rail: "M", lrt: "M", school: "✎", kinder: "✎", park: "♣", super: "◆", mall: "◆", clinic: "+", hospital: "+", syn: "✡", pharm: "+" };

async function hdri() {
  for (const id of ["kloofendal_48d_partly_cloudy_puresky", "kloppenheim_06_puresky", "rooitou_park"]) {
    try {
      const f = await (await fetch("https://api.polyhaven.com/files/" + id, { headers: UA })).json();
      const url = f.hdri && f.hdri["1k"] && f.hdri["1k"].hdr && f.hdri["1k"].hdr.url;
      if (!url) continue;
      const b = Buffer.from(await (await fetch(url, { headers: UA })).arrayBuffer());
      writeFileSync(OUT + "/hdri/sky_1k.hdr", b);
      writeFileSync(OUT + "/hdri/credit.json", JSON.stringify({ id, source: "https://polyhaven.com/a/" + id, license: "CC0" }));
      console.log("hdri", id, b.length); return;
    } catch (e) { console.log("hdri", id, e.message); }
  }
}

async function one(P) {
  console.log("==", P.id, P.lat, P.lon);
  const q = `[out:json][timeout:240];
(
 way["building"](around:1000,${P.lat},${P.lon});
 relation["building"]["type"="multipolygon"](around:1000,${P.lat},${P.lon});
 way["highway"](around:1150,${P.lat},${P.lon});
 way["landuse"](around:1150,${P.lat},${P.lon});
 way["leisure"](around:1150,${P.lat},${P.lon});
 relation["leisure"="park"](around:1150,${P.lat},${P.lon});
 way["natural"](around:1600,${P.lat},${P.lon});
 relation["natural"="water"](around:1150,${P.lat},${P.lon});
 way["amenity"~"parking|school|university|hospital"](around:1150,${P.lat},${P.lon});
 way["railway"~"^(rail|light_rail|tram)$"](around:1150,${P.lat},${P.lon});
 node["natural"="tree"](around:1000,${P.lat},${P.lon});
);
out geom tags qt;`;
  const osm = await overpass(q);
  console.log("elements", osm.elements.length);
  let pr = projector(P.lat, P.lon);
  const proj = rings => rings.map(r => r.flatMap(([la, lo]) => pr.to(la, lo)));

  /* choose the plot */
  const bb = bboxOf(P), pw = bb.x1 - bb.x0, pd = bb.z1 - bb.z0, cx0 = (bb.x0 + bb.x1) / 2, cz0 = (bb.z0 + bb.z1) / 2;
  const G = 4, N = 600, occ = new Float32Array(N * N), off = N * G / 2;
  const fill = (p, w) => {      // scanline fill of a polygon into the occupancy grid
    let zmin = 1e9, zmax = -1e9; for (let i = 1; i < p.length; i += 2) { zmin = Math.min(zmin, p[i]); zmax = Math.max(zmax, p[i]); }
    for (let gz = Math.max(0, Math.floor((zmin + off) / G)); gz <= Math.min(N - 1, Math.floor((zmax + off) / G)); gz++) {
      const zc = gz * G - off + G / 2, xs = [];
      for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const zi = p[i + 1], zj = p[j + 1]; if ((zi > zc) !== (zj > zc)) xs.push(p[i] + (zc - zi) / (zj - zi) * (p[j] - p[i])); }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let gx = Math.max(0, Math.floor((xs[k] + off) / G)); gx <= Math.min(N - 1, Math.floor((xs[k + 1] + off) / G)); gx++) occ[gz * N + gx] += w;
    }
  };
  const line = (p, wd, w) => { for (let i = 0; i + 3 < p.length; i += 2) { const L = Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]); for (let s = 0; s <= L; s += G / 2) { const x = p[i] + (p[i + 2] - p[i]) * s / (L || 1), z = p[i + 1] + (p[i + 3] - p[i + 1]) * s / (L || 1); for (let a = -wd / 2; a <= wd / 2; a += G) for (let b = -wd / 2; b <= wd / 2; b += G) { const gx = Math.floor((x + a + off) / G), gz = Math.floor((z + b + off) / G); if (gx >= 0 && gz >= 0 && gx < N && gz < N) occ[gz * N + gx] = Math.max(occ[gz * N + gx], w); } } } };
  const coast = [];
  for (const el of osm.elements) {
    const t = el.tags || {};
    if (t.building || t["building:part"]) proj(ringsOf(el)).forEach(p => fill(p, 1));
    else if (t.highway && ROAD_W[t.highway] >= 5) proj(ringsOf(el)).forEach(p => line(p, ROAD_W[t.highway], 0.7));
    else if (t.natural === "coastline") coast.push(...proj(ringsOf(el)));
    else if (areaKind(t) === "water") proj(ringsOf(el)).forEach(p => fill(p, 3));
  }
  // sea: everything west of the coastline counts as occupied
  const coastX = z => { let best = null; coast.forEach(p => { for (let i = 0; i + 3 < p.length; i += 2) { const z1 = p[i + 1], z2 = p[i + 3]; if ((z1 > z) !== (z2 > z)) { const x = p[i] + (z - z1) / (z2 - z1) * (p[i + 2] - p[i]); if (best === null || Math.abs(x) < Math.abs(best)) best = x; } } }); return best; };
  // integral image
  const I = new Float64Array((N + 1) * (N + 1));
  for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) I[(z + 1) * (N + 1) + x + 1] = occ[z * N + x] + I[z * (N + 1) + x + 1] + I[(z + 1) * (N + 1) + x] - I[z * (N + 1) + x];
  const sum = (x0, z0, x1, z1) => { const a = Math.max(0, Math.floor((x0 + off) / G)), b = Math.max(0, Math.floor((z0 + off) / G)), c = Math.min(N, Math.ceil((x1 + off) / G)), d = Math.min(N, Math.ceil((z1 + off) / G)); return I[d * (N + 1) + c] - I[b * (N + 1) + c] - I[d * (N + 1) + a] + I[b * (N + 1) + a]; };
  let best = null;
  for (let dz = -360; dz <= 360; dz += 8) for (let dx = -360; dx <= 360; dx += 8) {
    let score = sum(dx + bb.x0, dz + bb.z0, dx + bb.x1, dz + bb.z1) * G * G / (pw * pd) * 1000 + Math.hypot(dx, dz) * 0.15;
    if (P.sea) { const cxs = coastX(dz + cz0); if (cxs === null) continue; const dist = dx + bb.x0 - cxs; if (cxs > dx + bb.x0 || dist < 160 || dist > 330) continue; score += Math.abs(dist - 220) * 0.3; }
    if (!best || score < best.s) best = { s: score, dx, dz };
  }
  if (!best) best = { s: -1, dx: 0, dz: 0 };
  const [lat, lon] = pr.back(best.dx, best.dz);
  console.log("plot shift", best.dx, best.dz, "score", best.s.toFixed(1), "→", lat.toFixed(6), lon.toFixed(6));
  pr = projector(lat, lon);

  /* project everything around the chosen centre */
  const R = 720, inR = p => p.some((v, i) => i % 2 === 0 && Math.hypot(v, p[i + 1]) < R);
  const inPlot = (x, z, m = 6) => x > bb.x0 - m && x < bb.x1 + m && z > bb.z0 - m && z < bb.z1 + m;
  const out = { id: P.id, lat: +lat.toFixed(6), lon: +lon.toFixed(6), shift: [best.dx, best.dz], buildings: [], roads: [], areas: [], trees: [], rail: [], coast: [], pois: [] };
  const R1 = p => p.map(r1);
  for (const el of osm.elements) {
    const t = el.tags || {}, rings = ringsOf(el).map(r => r.flatMap(([la, lo]) => pr.to(la, lo)));
    if (!rings.length) continue;
    if (t.building || t["building:part"]) {
      if (t["building:part"] && !t.building) continue;
      rings.forEach(p => {
        if (p.length < 8 || !inR(p)) return;
        const [cx, cz] = centroid(p); if (inPlot(cx, cz, 4)) return;
        if (p[0] === p[p.length - 2] && p[1] === p[p.length - 1]) p = p.slice(0, -2);
        if (area(p) > 0) { const q2 = []; for (let i = p.length - 2; i >= 0; i -= 2) q2.push(p[i], p[i + 1]); p = q2; }   // counter-clockwise in x/z
        const { h, lv, mh } = heightOf(t), o = { p: R1(p) };
        if (h) o.h = r1(h); if (lv) o.lv = lv; if (mh) o.mh = r1(mh);
        if (t.building && t.building !== "yes") o.t = t.building;
        if (t["building:colour"]) o.c = t["building:colour"];
        if (t["roof:shape"] && t["roof:shape"] !== "flat") o.rs = t["roof:shape"];
        out.buildings.push(o);
      });
    } else if (t.highway) {
      const w = (t.width && parseFloat(t.width)) || (t.lanes ? Math.max(ROAD_W[t.highway] || 6, +t.lanes * 3.2) : ROAD_W[t.highway]);
      if (!w || t.area === "yes") continue;
      rings.forEach(p => { if (!inR(p)) return; const keep = p.filter((v, i) => i % 2 || !inPlot(v, p[i + 1], -2)); if (p.length - keep.length > p.length / 2) return; out.roads.push({ p: R1(p), k: t.highway, w: r1(w), b: t.bridge === "yes" ? 1 : 0, l: t.layer ? +t.layer : 0 }); });
    } else if (t.natural === "coastline") rings.forEach(p => out.coast.push(R1(p)));
    else if (t.railway) rings.forEach(p => inR(p) && out.rail.push({ p: R1(p), k: t.railway }));
    else if (t.natural === "tree_row") rings.forEach(p => { for (let i = 0; i + 3 < p.length; i += 2) { const L = Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]); for (let s = 0; s < L; s += 8) { const x = p[i] + (p[i + 2] - p[i]) * s / L, z = p[i + 1] + (p[i + 3] - p[i + 1]) * s / L; if (Math.hypot(x, z) < R && !inPlot(x, z)) out.trees.push(r1(x), r1(z)); } } });
    else { const k = areaKind(t); if (k) rings.forEach(p => { if (p.length >= 6 && inR(p)) out.areas.push({ p: R1(p), k }); }); }
  }
  // nodes for trees come without "geometry"
  for (const el of osm.elements) if (el.type === "node" && el.tags && el.tags.natural === "tree") { const [x, z] = pr.to(el.lat, el.lon); if (Math.hypot(x, z) < R && !inPlot(x, z)) out.trees.push(r1(x), r1(z)); }

  /* terrain: 12 m grid over 1800 m, heights relative to the plot */
  const STEP = 12, NT = 151, half = (NT - 1) * STEP / 2, hs = [];
  const e0 = await elevation(lat, lon);
  for (let j = 0; j < NT; j++) for (let i = 0; i < NT; i++) { const [la, lo] = pr.back(i * STEP - half, j * STEP - half); hs.push(r1(await elevation(la, lo) - e0)); }
  out.terrain = { n: NT, step: STEP, h: hs }; out.e0 = r1(e0); out.sea = r1(-e0);
  console.log("terrain e0", e0.toFixed(1), "range", Math.min(...hs), Math.max(...hs));

  /* nearest real places */
  const pq = `[out:json][timeout:120];
(
 nwr["natural"="beach"](around:2500,${lat},${lon});
 nwr["railway"~"^(station|halt|tram_stop)$"](around:3500,${lat},${lon});
 nwr["amenity"~"^(school|kindergarten|clinic|doctors|hospital|pharmacy)$"](around:2000,${lat},${lon});
 nwr["amenity"="place_of_worship"]["religion"="jewish"](around:1500,${lat},${lon});
 nwr["leisure"="park"](around:2000,${lat},${lon});
 nwr["shop"~"^(supermarket|mall)$"](around:2500,${lat},${lon});
);
out center tags qt;`;
  await sleep(3000);
  const near = await overpass(pq);
  for (const [k, label, test] of CATS) {
    let bestP = null;
    for (const el of near.elements) {
      const t = el.tags || {}; if (!test(t)) continue;
      const c = el.center || (el.lat ? { lat: el.lat, lon: el.lon } : null); if (!c) continue;
      const [x, z] = pr.to(c.lat, c.lon), d = Math.hypot(x, z);
      if (!bestP || d < bestP.d) bestP = { k, i: ICON[k], c: label, n: t["name:he"] || t.name || label, d: Math.round(d), x: r1(x), z: r1(z) };
    }
    if (bestP) out.pois.push(bestP);
  }
  out.pois.sort((a, b) => a.d - b.d);
  console.log("buildings", out.buildings.length, "roads", out.roads.length, "areas", out.areas.length, "trees", out.trees.length / 2, "pois", out.pois.map(p => p.k + ":" + p.d).join(" "));
  out.attribution = "© OpenStreetMap contributors (ODbL) · Terrain: AWS Terrain Tiles / Mapzen (SRTM and others)";
  writeFileSync(OUT + "/osm/" + P.id + ".json", JSON.stringify(out));
}

await hdri();
for (const P of PROJECTS) { await one(P); await sleep(5000); }
writeFileSync(OUT + "/README.md", "Generated by tools/fetch-p3d.mjs (workflow p3d-assets). Data © OpenStreetMap contributors (ODbL).\n");
