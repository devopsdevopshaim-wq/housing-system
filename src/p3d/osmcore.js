/* Live surroundings for any address, built in the visitor's browser (the listing viewer):
   OpenStreetMap through Overpass, terrain from AWS Terrain Tiles (Terrarium PNG).
   Produces the same data shape that tools/fetch-p3d.mjs writes for the demo projects,
   plus `subject`: the building the listing is in (or, for a listing known only by its
   neighbourhood, a representative residential building there).
   Pure module: no DOM at import time, so tools/fetch-fixture.mjs can import the queries.
   Data © OpenStreetMap contributors (ODbL). */

export const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
export const TERRAIN_URL = (z, x, y) => "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" + z + "/" + x + "/" + y + ".png";
export const RADIUS = 560;                    // metres of surroundings kept around the building

export function worldQuery(lat, lon) {
  const a = r => `(around:${r},${lat},${lon})`;
  return `[out:json][timeout:60];
(
 way["building"]${a(RADIUS + 260)};
 relation["building"]["type"="multipolygon"]${a(RADIUS + 260)};
 way["highway"]${a(RADIUS + 320)};
 way["landuse"]${a(RADIUS + 320)};
 way["leisure"]${a(RADIUS + 320)};
 relation["leisure"="park"]${a(RADIUS + 320)};
 way["natural"]${a(RADIUS + 700)};
 relation["natural"="water"]${a(RADIUS + 320)};
 way["amenity"~"parking|school|university|hospital"]${a(RADIUS + 320)};
 way["railway"~"^(rail|light_rail|tram)$"]${a(RADIUS + 320)};
 node["natural"="tree"]${a(RADIUS + 260)};
);
out geom tags qt;`;
}
export function poiQuery(lat, lon) {
  return `[out:json][timeout:40];
(
 nwr["natural"="beach"](around:2500,${lat},${lon});
 nwr["railway"~"^(station|halt|tram_stop)$"](around:3500,${lat},${lon});
 nwr["amenity"~"^(school|kindergarten|clinic|doctors|hospital|pharmacy)$"](around:2000,${lat},${lon});
 nwr["amenity"="place_of_worship"]["religion"="jewish"](around:1500,${lat},${lon});
 nwr["leisure"="park"](around:2000,${lat},${lon});
 nwr["shop"~"^(supermarket|mall)$"](around:2500,${lat},${lon});
);
out center tags qt;`;
}

const r1 = v => Math.round(v * 10) / 10;
export function projector(lat0, lon0) {
  const kx = Math.cos(lat0 * Math.PI / 180) * 111320, kz = 110540;
  return { to: (lat, lon) => [(lon - lon0) * kx, -(lat - lat0) * kz], back: (x, z) => [lat0 - z / kz, lon0 + x / kx] };
}
function ringsOf(el) {
  if (el.type === "way" && el.geometry) return [el.geometry.map(g => [g.lat, g.lon])];
  if (el.type === "relation" && el.members) return el.members.filter(m => m.role !== "inner" && m.geometry).map(m => m.geometry.map(g => [g.lat, g.lon]));
  return [];
}
export function polyArea(p) { let a = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) a += (p[j] * p[i + 1] - p[i] * p[j + 1]); return a / 2; }
export function centroid(p) { let x = 0, z = 0, n = p.length / 2; for (let i = 0; i < p.length; i += 2) { x += p[i]; z += p[i + 1]; } return [x / n, z / n]; }
export function pip(x, z, p) { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const zi = p[i + 1], zj = p[j + 1]; if ((zi > z) !== (zj > z) && x < (p[j] - p[i]) * (z - zi) / (zj - zi) + p[i]) c = !c; } return c; }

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
const RESI = /^(yes|apartments|residential|house|detached|semidetached_house|terrace|dormitory)$/;

function seeded(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* Choose the listing's building.
   precise: the point is the real address → the building that contains it, or the nearest one.
   otherwise: the point is a neighbourhood centre → a residential building of a size that fits the
   listing (a house for a house, an apartment block tall enough for the floor), varied per listing. */
function pickSubject(cands, L) {
  if (!cands.length) return null;
  if (L.precise) {
    const inside = cands.find(c => pip(0, 0, c.p)); if (inside) return inside;
    let best = null; cands.forEach(c => { if (c.d < 70 && (!best || c.d < best.d)) best = c; }); if (best) return best;
  }
  const R = seeded("subj" + L.seed), house = !!L.house, need = (L.floor || 0) + 1;
  let best = null;
  cands.forEach(c => {
    if (c.d > 320 || !RESI.test(c.t || "yes")) return;
    const okArea = house ? c.a > 70 && c.a < 450 : c.a > 160 && c.a < 1800; if (!okArea) return;
    if (!house && c.t && /^(house|detached|semidetached_house|terrace)$/.test(c.t)) return;
    let s = c.d + R() * 140;
    if (c.lv) s += c.lv < need ? 400 : L.top ? Math.abs(c.lv - need) * 40 : Math.abs(c.lv - Math.max(need + 2, 5)) * 6;
    if (!best || s < best.s) best = { ...c, s };
  });
  return best || cands.reduce((a, c) => (c.a > 60 && c.d < a.d ? c : a), { d: 1e9 });
}

export function buildData(osm, L) {
  // pass 1: around the given point, to pick the building
  let pr = projector(L.lat, L.lon);
  const cands = [];
  for (const el of osm.elements) {
    const t = el.tags || {}; if (!t.building) continue;
    ringsOf(el).forEach(r => {
      let p = r.flatMap(([la, lo]) => pr.to(la, lo)); if (p.length < 8) return;
      if (p[0] === p[p.length - 2] && p[1] === p[p.length - 1]) p = p.slice(0, -2);
      const [cx, cz] = centroid(p), a = Math.abs(polyArea(p)), { lv, h } = heightOf(t);
      cands.push({ el, p, cx, cz, a, d: Math.hypot(cx, cz), t: t.building, lv, h });
    });
  }
  const sub = pickSubject(cands, L);
  // pass 2: everything around the chosen building's centre
  const [lat, lon] = sub && sub.p ? pr.back(sub.cx, sub.cz) : [L.lat, L.lon];
  pr = projector(lat, lon);
  const out = { id: "L" + L.seed, lat: +lat.toFixed(6), lon: +lon.toFixed(6), buildings: [], roads: [], areas: [], trees: [], rail: [], coast: [], pois: [], subject: null };
  const R1 = p => p.map(r1), inR = p => p.some((v, i) => i % 2 === 0 && Math.hypot(v, p[i + 1]) < RADIUS);
  for (const el of osm.elements) {
    const t = el.tags || {}, rings = ringsOf(el).map(r => r.flatMap(([la, lo]) => pr.to(la, lo)));
    if (!rings.length) continue;
    if (t.building || t["building:part"]) {
      if (t["building:part"] && !t.building) continue;
      rings.forEach(p => {
        if (p.length < 8 || !inR(p)) return;
        if (p[0] === p[p.length - 2] && p[1] === p[p.length - 1]) p = p.slice(0, -2);
        if (polyArea(p) > 0) { const q2 = []; for (let i = p.length - 2; i >= 0; i -= 2) q2.push(p[i], p[i + 1]); p = q2; }   // counter-clockwise in x/z
        const { h, lv, mh } = heightOf(t), o = { p: R1(p) };
        if (h) o.h = r1(h); if (lv) o.lv = lv; if (mh) o.mh = r1(mh);
        if (t.building && t.building !== "yes") o.t = t.building;
        if (sub && el === sub.el && !out.subject) { o.name = t.name || ""; o.addr = [t["addr:street"], t["addr:housenumber"]].filter(Boolean).join(" "); out.subject = o; return; }
        out.buildings.push(o);
      });
    } else if (t.highway) {
      const w = (t.width && parseFloat(t.width)) || (t.lanes ? Math.max(ROAD_W[t.highway] || 6, +t.lanes * 3.2) : ROAD_W[t.highway]);
      if (!w || t.area === "yes") continue;
      rings.forEach(p => { if (inR(p)) out.roads.push({ p: R1(p), k: t.highway, w: r1(w), b: t.bridge === "yes" ? 1 : 0, l: t.layer ? +t.layer : 0 }); });
    } else if (t.natural === "coastline") rings.forEach(p => out.coast.push(R1(p)));
    else if (t.railway) rings.forEach(p => inR(p) && out.rail.push({ p: R1(p), k: t.railway }));
    else if (t.natural === "tree_row") rings.forEach(p => { for (let i = 0; i + 3 < p.length; i += 2) { const Lg = Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]); for (let s = 0; s < Lg; s += 8) { const x = p[i] + (p[i + 2] - p[i]) * s / Lg, z = p[i + 1] + (p[i + 3] - p[i + 1]) * s / Lg; if (Math.hypot(x, z) < RADIUS) out.trees.push(r1(x), r1(z)); } } });
    else { const k = areaKind(t); if (k) rings.forEach(p => { if (p.length >= 6 && inR(p)) out.areas.push({ p: R1(p), k }); }); }
  }
  for (const el of osm.elements) if (el.type === "node" && el.tags && el.tags.natural === "tree") { const [x, z] = pr.to(el.lat, el.lon); if (Math.hypot(x, z) < RADIUS) out.trees.push(r1(x), r1(z)); }
  out.pr = pr;
  return out;
}

export function addPois(out, near) {
  const pr = out.pr;
  for (const [k, label, test] of CATS) {
    let bestP = null;
    for (const el of near.elements || []) {
      const t = el.tags || {}; if (!test(t)) continue;
      const c = el.center || (el.lat ? { lat: el.lat, lon: el.lon } : null); if (!c) continue;
      const [x, z] = pr.to(c.lat, c.lon), d = Math.hypot(x, z);
      if (!bestP || d < bestP.d) bestP = { k, i: ICON[k], c: label, n: t["name:he"] || t.name || label, d: Math.round(d), x: r1(x), z: r1(z) };
    }
    if (bestP) out.pois.push(bestP);
  }
  out.pois.sort((a, b) => a.d - b.d);
}

/* terrain: decode Terrarium tiles (zoom 14, ~8 m/px here) into a 12 m grid around the building */
export async function addTerrain(out, fetchTile, N = 101, STEP = 12) {
  const Z = 14, n = 2 ** Z, cache = new Map();
  const tile = (x, y) => { const k = x + "/" + y; if (!cache.has(k)) cache.set(k, fetchTile(Z, x, y)); return cache.get(k); };
  const px = (lat, lon) => { const la = lat * Math.PI / 180; return [(lon + 180) / 360 * n * 256, (1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * n * 256]; };
  const sample = async (lat, lon) => {
    const [fx, fy] = px(lat, lon), x0 = Math.floor(fx - 0.5), y0 = Math.floor(fy - 0.5), tx = fx - 0.5 - x0, ty = fy - 0.5 - y0;
    const v = async (X, Y) => { const d = await tile(Math.floor(X / 256), Math.floor(Y / 256)), i = ((Y % 256) * 256 + (X % 256)) * 4; return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768; };
    const a = await v(x0, y0), b = await v(x0 + 1, y0), c = await v(x0, y0 + 1), d = await v(x0 + 1, y0 + 1);
    return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
  };
  const half = (N - 1) * STEP / 2, e0 = await sample(out.lat, out.lon), h = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [la, lo] = out.pr.back(i * STEP - half, j * STEP - half); h.push(r1(await sample(la, lo) - e0)); }
  out.terrain = { n: N, step: STEP, h }; out.e0 = r1(e0); out.sea = r1(-e0);
}
export function flatTerrain(out) { out.terrain = { n: 2, step: 1200, h: [0, 0, 0, 0] }; out.e0 = 0; out.sea = -4; }
