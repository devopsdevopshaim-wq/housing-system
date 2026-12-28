/* Real surroundings for the 3D viewer, from tools/fetch-p3d.mjs output:
   terrain, a painted ground map (roads, parks, beach, parking, plot paving), extruded
   OpenStreetMap buildings with Israeli facade materials, roof boilers, trees and palms,
   water, and road lanes for traffic. Data © OpenStreetMap contributors. */
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
function texOf(c, srgb = true) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function noise(g, w, h, a, R) { const im = g.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * a; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0); }
/* normal map from a height canvas (Sobel) */
function normalFrom(hc, strength = 2.2) {
  const w = hc.width, h = hc.height, src = hc.getContext("2d").getImageData(0, 0, w, h).data, out = cv(w, h), og = out.getContext("2d"), im = og.createImageData(w, h), d = im.data;
  const H = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x + 1, y - 1) + 2 * H(x + 1, y) + H(x + 1, y + 1)) - (H(x - 1, y - 1) + 2 * H(x - 1, y) + H(x - 1, y + 1));
    const dy = (H(x - 1, y + 1) + 2 * H(x, y + 1) + H(x + 1, y + 1)) - (H(x - 1, y - 1) + 2 * H(x, y - 1) + H(x + 1, y - 1));
    let nx = -dx * strength, ny = dy * strength, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const i = (y * w + x) * 4; d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  og.putImageData(im, 0, 0); return texOf(out, false);
}

/* ---------------------------------------------------------- facade styles
   One texture cell = 3 bays (3.2 m each) × 2 floors (3 m each) = 9.6 × 6 m, 64 px per bay/floor. */
export const CELL_U = 9.6, CELL_V = 6;
const STYLES = {
  stone: { wall: "#e2d4bb", joint: "rgba(120,100,70,.18)", glass: ["#53687a", "#27323d"], frame: "#e9ecee", shutter: "#d6d3cd", win: [0.26, 0.3, 0.48, 0.47], ac: true },
  plaster: { wall: "#efece5", joint: null, glass: ["#5f7a8e", "#2a3946"], frame: "#f6f6f4", shutter: "#dedcd6", win: [0.12, 0.12, 0.76, 0.68], rail: true },
  old: { wall: "#d9d6cf", joint: null, glass: ["#4c5a66", "#20282f"], frame: "#c9c7c1", shutter: "#c8c3b8", win: [0.3, 0.32, 0.4, 0.4], ac: true, streak: true },
  glass: { wall: "#c9d3da", joint: null, glass: ["#8fb2c9", "#33536b"], frame: "#b5c0c8", shutter: null, win: [0.04, 0.1, 0.92, 0.72] }
};
function facade(style, seed) {
  const S = STYLES[style], R = rng(seed), W = 192, H = 128, c = cv(W, H), g = c.getContext("2d"), hc = cv(W, H), hg = hc.getContext("2d");
  g.fillStyle = S.wall; g.fillRect(0, 0, W, H); hg.fillStyle = "#808080"; hg.fillRect(0, 0, W, H);
  if (S.joint) { g.strokeStyle = S.joint; hg.strokeStyle = "#5a5a5a"; g.lineWidth = hg.lineWidth = 1; for (let y = 0; y < H; y += 10.67) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); hg.beginPath(); hg.moveTo(0, y); hg.lineTo(W, y); hg.stroke(); const off = (Math.round(y / 10.67) % 2) * 12; for (let x = off; x < W; x += 24) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 10.67); g.stroke(); } } }
  noise(g, W, H, S.joint ? 22 : 12, R);
  const wins = [];
  for (let f = 0; f < 2; f++) for (let b = 0; b < 3; b++) {
    const x = b * 64 + S.win[0] * 64, y = f * 64 + S.win[1] * 64, w = S.win[2] * 64, h = S.win[3] * 64;
    wins.push([x, y, w, h]);
    if (style === "glass") {
      const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, S.glass[0]); gr.addColorStop(1, S.glass[1]); g.fillStyle = gr; g.fillRect(x, y, w, h);
      g.fillStyle = S.frame; g.fillRect(x + w / 2 - 1, y, 2, h); hg.fillStyle = "#202020"; hg.fillRect(x, y, w, h); hg.fillStyle = "#c0c0c0"; hg.fillRect(x + w / 2 - 1, y, 2, h);
      continue;
    }
    hg.fillStyle = "#1a1a1a"; hg.fillRect(x - 2, y - 2, w + 4, h + 4);
    g.fillStyle = S.frame; g.fillRect(x - 2, y - 2, w + 4, h + 4);
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, S.glass[0]); gr.addColorStop(1, S.glass[1]); g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(x, y, w * 0.45, h * 0.12);
    g.fillStyle = S.frame; g.fillRect(x + w / 2 - 1, y, 2, h);
    hg.fillStyle = "#e0e0e0"; hg.fillRect(x - 2, y - 2, w + 4, 2); hg.fillRect(x - 2, y + h, w + 4, 2); hg.fillRect(x + w / 2 - 1, y, 2, h);
    if (S.shutter) { const sh = h * (R() < 0.45 ? R() * 0.85 : 0.06); g.fillStyle = S.shutter; g.fillRect(x, y, w, sh); g.fillStyle = "rgba(0,0,0,.08)"; for (let k = y + 2; k < y + sh; k += 3) g.fillRect(x, k, w, 1); g.fillStyle = "#cfcac0"; g.fillRect(x - 3, y - 7, w + 6, 5); hg.fillStyle = "#c8c8c8"; hg.fillRect(x - 3, y - 7, w + 6, 5); }
    if (S.rail) { const ry = f * 64 + 64 * 0.78; g.fillStyle = "rgba(220,226,230,.88)"; g.fillRect(b * 64 + 3, ry, 58, 12); g.fillStyle = "#b9c1c7"; g.fillRect(b * 64 + 3, ry, 58, 2); hg.fillStyle = "#f0f0f0"; hg.fillRect(b * 64 + 3, ry, 58, 12); }
    if (S.ac && R() < 0.32) { const ax = x + w + 4, ay = y + h - 10; if (ax + 12 < (b + 1) * 64) { g.fillStyle = "#f2f2f0"; g.fillRect(ax, ay, 12, 9); g.fillStyle = "#9a9a9a"; g.fillRect(ax + 2, ay + 2, 6, 5); hg.fillStyle = "#ffffff"; hg.fillRect(ax, ay, 12, 9); } }
  }
  if (style === "glass") { g.fillStyle = "#aeb9c1"; for (let f = 0; f < 2; f++) g.fillRect(0, f * 64 + 0.82 * 64, W, 0.18 * 64); }
  if (S.streak) { g.fillStyle = "rgba(70,60,50,.06)"; for (let k = 0; k < 6; k++) { const x = R() * W; g.fillRect(x, 0, 2 + R() * 3, H); } }
  // night: 4×4 cells of randomly lit windows
  const lc = cv(W * 4, H * 4), lg = lc.getContext("2d"); lg.fillStyle = "#000"; lg.fillRect(0, 0, W * 4, H * 4);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) wins.forEach(([x, y, w, h]) => { const p = R(); if (p < 0.38) { lg.fillStyle = p < 0.3 ? `hsl(${32 + R() * 14},85%,${55 + R() * 20}%)` : `hsl(210,35%,${50 + R() * 15}%)`; lg.globalAlpha = 0.5 + R() * 0.5; lg.fillRect(i * W + x, j * H + y, w, h); lg.globalAlpha = 1; } });
  const map = texOf(c), lit = texOf(lc); lit.repeat.set(0.25, 0.25);
  return { map, normalMap: normalFrom(hc), lit };
}
export function facadeMaterials() {
  const out = {};
  for (const k of Object.keys(STYLES)) {
    const f = facade(k, "fac-" + k);
    out[k] = new THREE.MeshStandardMaterial({ map: f.map, normalMap: f.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), emissiveMap: f.lit, emissive: 0xffd9a0, emissiveIntensity: 0, roughness: k === "glass" ? 0.25 : 0.82, metalness: k === "glass" ? 0.4 : 0, envMapIntensity: k === "glass" ? 1.1 : 0.55, vertexColors: true });
    out[k].userData.night = 1.25;
  }
  return out;
}

/* ---------------------------------------------------------- terrain */
export function terrain(D, plot) {
  const T = D.terrain, n = T.n, st = T.step, E = (n - 1) * st, half = E / 2, H = T.h;
  const raw = (x, z) => {
    const fx = Math.min(n - 1.001, Math.max(0, (x + half) / st)), fz = Math.min(n - 1.001, Math.max(0, (z + half) / st));
    const i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j;
    const a = H[j * n + i], b = H[j * n + i + 1], c = H[(j + 1) * n + i], d = H[(j + 1) * n + i + 1];
    return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
  };
  const flat = (x, z) => { const dx = Math.max(plot.x0 - x, 0, x - plot.x1), dz = Math.max(plot.z0 - z, 0, z - plot.z1), d = Math.hypot(dx, dz); const t = Math.min(1, d / 45); return t * t * (3 - 2 * t); };
  const hAt = (x, z) => raw(x, z) * flat(x, z);
  const seg = n - 1, g = new THREE.PlaneGeometry(E, E, seg * 2, seg * 2); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hAt(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  return { geo: g, hAt, E };
}

/* ---------------------------------------------------------- ground map */
const AREA_C = { residential: "#cdc6b6", commercial: "#c9c2b5", industrial: "#c2beb4", campus: "#d2cab8", construction: "#c6b394", parking: "#9c9b98", pitch: "#6f9a4f", grass: "#88ad62", wood: "#6a8c4b", sand: "#e4d0a2", water: "#3a7da3" };
const ROAD_ORDER = ["footway", "path", "cycleway", "steps", "track", "service", "living_street", "pedestrian", "residential", "unclassified", "tertiary", "secondary", "primary", "trunk", "motorway"];
export function groundMap(D, P, plot, E, size) {
  const c = cv(size, size), g = c.getContext("2d"), k = size / E, X = x => (x + E / 2) * k, Z = z => (z + E / 2) * k, R = rng("ground" + P.id);
  g.fillStyle = "#cbc4b3"; g.fillRect(0, 0, size, size);
  const poly = (p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g[i ? "lineTo" : "moveTo"](X(p[i]), Z(p[i + 1])); g.closePath(); };
  const path = (p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g[i ? "lineTo" : "moveTo"](X(p[i]), Z(p[i + 1])); };
  // coast: sand band along the coastline
  g.lineCap = g.lineJoin = "round";
  D.coast.forEach(p => { path(p); g.strokeStyle = AREA_C.sand; g.lineWidth = 70 * k; g.stroke(); });
  const order = ["residential", "commercial", "industrial", "campus", "construction", "wood", "grass", "pitch", "sand", "parking", "water"];
  order.forEach(kind => D.areas.filter(a => a.k === kind).forEach(a => { poly(a.p); g.fillStyle = AREA_C[kind]; g.fill(); if (kind === "parking") { g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = Math.max(1, 0.15 * k); g.stroke(); } }));
  // building footprints (shadowed ground under eaves)
  g.fillStyle = "#a9a293"; D.buildings.forEach(b => { poly(b.p); g.fill(); });
  // roads: kerb/sidewalk, asphalt, markings
  const roads = D.roads.slice().sort((a, b) => ROAD_ORDER.indexOf(a.k) - ROAD_ORDER.indexOf(b.k));
  roads.forEach(r => { if (r.w < 4) return; path(r.p); g.strokeStyle = "#dcd7cd"; g.lineWidth = (r.w + 4.5) * k; g.stroke(); });
  roads.forEach(r => { path(r.p); const foot = r.w < 4 || r.k === "pedestrian"; g.strokeStyle = foot ? "#d8cfbf" : "#4e5158"; g.lineWidth = r.w * k; g.stroke(); });
  g.setLineDash([3 * k, 6 * k]);
  roads.forEach(r => { if (r.w < 7.5) return; path(r.p); g.strokeStyle = "rgba(240,238,230,.75)"; g.lineWidth = Math.max(1, 0.15 * k); g.stroke(); });
  g.setLineDash([]);
  D.rail.forEach(r => { path(r.p); g.strokeStyle = "#7c7469"; g.lineWidth = 6 * k; g.stroke(); g.strokeStyle = "#5b5650"; g.lineWidth = 1.6 * k; g.stroke(); });
  // plot: paving with joints, lawn and pool (projects only; a listing's yard is whatever the map shows)
  if (P.listing) { noise(g, size, size, 10, R); const t0 = texOf(c); t0.wrapS = t0.wrapT = THREE.ClampToEdgeWrapping; return t0; }
  g.fillStyle = "#e7e1d5"; g.fillRect(X(plot.x0), Z(plot.z0), (plot.x1 - plot.x0) * k, (plot.z1 - plot.z0) * k);
  g.strokeStyle = "rgba(150,140,120,.25)"; g.lineWidth = 1;
  for (let x = plot.x0; x < plot.x1; x += 1.2) { g.beginPath(); g.moveTo(X(x), Z(plot.z0)); g.lineTo(X(x), Z(plot.z1)); g.stroke(); }
  for (let z = plot.z0; z < plot.z1; z += 1.2) { g.beginPath(); g.moveTo(X(plot.x0), Z(z)); g.lineTo(X(plot.x1), Z(z)); g.stroke(); }
  const lawn = (x, z, w, d) => { g.fillStyle = "#86ad5f"; g.beginPath(); g.roundRect(X(x - w / 2), Z(z - d / 2), w * k, d * k, 3 * k); g.fill(); };
  P.buildings.forEach(b => { if (b.garden) lawn(b.x, b.z, b.w + 16, b.d + 14); });
  lawn((plot.x0 + plot.x1) / 2, plot.z1 - 9, plot.x1 - plot.x0 - 10, 10);
  if (P.pool) { g.fillStyle = "#d8c7a4"; g.fillRect(X(P.pool.x - P.pool.w / 2 - 5), Z(P.pool.z - P.pool.d / 2 - 4), (P.pool.w + 10) * k, (P.pool.d + 8) * k); g.fillStyle = "#2fa6cf"; g.fillRect(X(P.pool.x - P.pool.w / 2), Z(P.pool.z - P.pool.d / 2), P.pool.w * k, P.pool.d * k); }
  noise(g, size, size, 10, R);
  const t = texOf(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}

/* ---------------------------------------------------------- buildings */
function hash(p) { let s = 0; for (let i = 0; i < Math.min(p.length, 8); i++) s = (s * 31 + Math.round(p[i] * 10)) | 0; return (s >>> 0) / 4294967296; }
function bHeight(b, area) {
  if (b.h) return b.h;
  if (b.lv) return b.lv * 3.05 + (b.lv > 3 ? 1.2 : 0);
  const r = hash(b.p), t = b.t || "";
  if (/^(house|detached|semidetached_house|bungalow)$/.test(t)) return 6 + r * 2;
  if (/^(garage|garages|shed|roof|kiosk|hut|carport)$/.test(t)) return 3;
  if (/^(retail|commercial|supermarket)$/.test(t)) return 6 + r * 6;
  if (/^(industrial|warehouse)$/.test(t)) return 8 + r * 4;
  if (/^(school|kindergarten|public|synagogue|civic)$/.test(t)) return 7 + r * 6;
  if (area < 70) return 4 + r * 3;
  if (area < 200) return 9 + r * 6;
  return 12 + r * 12;
}
function styleOf(b, h) {
  const t = b.t || "", r = hash(b.p.slice(2));
  if (/^(office|commercial|retail)$/.test(t) || h > 45) return r < 0.6 ? "glass" : "stone";
  if (/^(industrial|warehouse|garage|garages|shed)$/.test(t)) return "old";
  return r < 0.42 ? "stone" : r < 0.78 ? "plaster" : "old";
}
const TINTS = { stone: [[1, 1, 1], [0.97, 0.94, 0.9], [1, 0.97, 0.92]], plaster: [[1, 1, 1], [0.97, 0.97, 0.95], [1, 0.96, 0.9], [0.94, 0.95, 0.97]], old: [[1, 1, 1], [0.95, 0.93, 0.9], [0.92, 0.92, 0.92]], glass: [[1, 1, 1], [0.92, 0.97, 1]] };
export function buildings(D, hAt, mats, plot) {
  const groups = { stone: [], plaster: [], old: [], glass: [] }, roofs = [], boilers = [];
  for (const b of D.buildings) {
    const p = b.p, n = p.length / 2; if (n < 3) continue;
    let A = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; A += p[i * 2] * p[j * 2 + 1] - p[j * 2] * p[i * 2 + 1]; }
    const area = Math.abs(A) / 2; if (area < 12) continue;
    let base = 1e9, cx = 0, cz = 0; for (let i = 0; i < n; i++) { base = Math.min(base, hAt(p[i * 2], p[i * 2 + 1])); cx += p[i * 2]; cz += p[i * 2 + 1]; }
    cx /= n; cz /= n;
    const h = bHeight(b, area), top = Math.max(base, hAt(cx, cz)) + h, bot = base - 1.5 + (b.mh || 0);
    let rr = 0; for (let i = 0; i < n; i++) rr = Math.max(rr, Math.hypot(p[i * 2] - cx, p[i * 2 + 1] - cz)); b._top = top; b._c = [cx, cz, rr];
    const st = styleOf(b, h), tint = TINTS[st][Math.floor(hash(p.slice(4)) * TINTS[st].length)];
    const pos = [], uv = [], col = [];
    let u = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = p[i * 2], az = p[i * 2 + 1], bx = p[j * 2], bz = p[j * 2 + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.05) continue;
      const u0 = u / CELL_U, u1 = (u + L) / CELL_U, v0 = (bot - base) / CELL_V, v1 = (top - base) / CELL_V; u += L;
      const q = [[ax, bot, az, u0, v0], [bx, bot, bz, u1, v0], [bx, top, bz, u1, v1], [ax, top, az, u0, v1]];
      const order = A > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
      order.forEach(k => { pos.push(q[k][0], q[k][1], q[k][2]); uv.push(q[k][3], q[k][4]); col.push(...tint); });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    groups[st].push(g);
    // roof
    const contour = []; for (let i = 0; i < n; i++) contour.push(new THREE.Vector2(p[i * 2], p[i * 2 + 1]));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []), rp = [];
    tris.forEach(([a, b2, c]) => { const v = [contour[a], contour[b2], contour[c]], cr = (v[1].y - v[0].y) * (v[2].x - v[0].x) - (v[1].x - v[0].x) * (v[2].y - v[0].y); (cr < 0 ? [v[0], v[2], v[1]] : v).forEach(q => rp.push(q.x, top, q.y)); });
    if (rp.length) { const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(rp, 3)); rg.computeVertexNormals(); roofs.push(rg); }
    // solar water heaters on residential roofs
    if (h < 40 && st !== "glass" && area > 60) { const R = rng(p.join(",").slice(0, 40)), k = Math.min(10, Math.floor(area / 70) + 1); for (let i = 0; i < k; i++) { const t = R(), s = R(), a2 = Math.floor(R() * n), b3 = (a2 + 1 + Math.floor(R() * (n - 1))) % n; const x = p[a2 * 2] * (1 - t) + p[b3 * 2] * t, z = p[a2 * 2 + 1] * (1 - t) + p[b3 * 2 + 1] * t; const fx = x * (0.7 + 0.3 * s) + cx * (0.3 - 0.3 * s), fz = z * (0.7 + 0.3 * s) + cz * (0.3 - 0.3 * s); boilers.push(fx, top, fz, R() * Math.PI); } }
  }
  const meshes = [];
  for (const k of Object.keys(groups)) if (groups[k].length) { const m = new THREE.Mesh(mergeGeometries(groups[k]), mats[k]); m.castShadow = m.receiveShadow = true; meshes.push(m); }
  if (roofs.length) { const m = new THREE.Mesh(mergeGeometries(roofs), new THREE.MeshStandardMaterial({ color: 0xbdb6a9, roughness: 0.95, envMapIntensity: 0.4 })); m.castShadow = m.receiveShadow = true; meshes.push(m); }
  if (boilers.length) {
    const tank = new THREE.CylinderGeometry(0.32, 0.32, 1.5, 10); tank.rotateZ(Math.PI / 2); tank.translate(0, 0.75, -0.6);
    const panel = new THREE.BoxGeometry(1.1, 0.06, 1.9); panel.rotateX(-0.55); panel.translate(0, 0.65, 0.45);
    const frame = new THREE.BoxGeometry(1.2, 0.6, 0.08); frame.translate(0, 0.3, -0.6);
    const tg = mergeGeometries([tank, frame]), pm = new THREE.InstancedMesh(panel, new THREE.MeshStandardMaterial({ color: 0x1f2c46, roughness: 0.25, metalness: 0.5 }), boilers.length / 4), tm = new THREE.InstancedMesh(tg, new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.5 }), boilers.length / 4);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < boilers.length / 4; i++) { m4.compose(new THREE.Vector3(boilers[i * 4], boilers[i * 4 + 1], boilers[i * 4 + 2]), q.setFromAxisAngle(up, boilers[i * 4 + 3]), one); pm.setMatrixAt(i, m4); tm.setMatrixAt(i, m4); }
    pm.castShadow = tm.castShadow = true; meshes.push(pm, tm);
  }
  return meshes;
}

/* ---------------------------------------------------------- vegetation */
function pip(x, z, p) { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const zi = p[i + 1], zj = p[j + 1]; if ((zi > z) !== (zj > z) && x < (p[j] - p[i]) * (z - zi) / (zj - zi) + p[i]) c = !c; } return c; }
export function vegetation(D, P, hAt, plot, mobile) {
  const R = rng("trees" + P.id), trees = [], palms = [];
  const inSub = (x, z) => P.subject && (pip(x, z, P.subject.p) || P.subject.p.some((v, i) => i % 2 === 0 && Math.hypot(v - x, P.subject.p[i + 1] - z) < 3));
  for (let i = 0; i < D.trees.length; i += 2) trees.push([D.trees[i], D.trees[i + 1], 0.8 + R() * 0.5]);
  const inPlot = (x, z) => P.listing ? inSub(x, z) : x > plot.x0 - 3 && x < plot.x1 + 3 && z > plot.z0 - 3 && z < plot.z1 + 3;
  const inBld = (x, z) => D.buildings.some(b => Math.abs(b.p[0] - x) < 60 && pip(x, z, b.p));
  // street trees
  D.roads.forEach(r => { if (!/^(residential|tertiary|secondary|living_street|unclassified)$/.test(r.k)) return; const p = r.p; for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], L = Math.hypot(dx, dz); for (let s = 5; s < L - 4; s += 11) for (const side of [-1, 1]) { if (R() < 0.45) continue; const o = r.w / 2 + 2.2, x = p[i] + dx * s / L - dz / L * o * side, z = p[i + 1] + dz * s / L + dx / L * o * side; if (Math.hypot(x, z) > 650 || inPlot(x, z)) continue; (R() < 0.12 ? palms : trees).push([x, z, 0.75 + R() * 0.45]); } } });
  // parks and gardens
  D.areas.forEach(a => { if (!/^(grass|wood)$/.test(a.k)) return; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.p.length; i += 2) { x0 = Math.min(x0, a.p[i]); x1 = Math.max(x1, a.p[i]); z0 = Math.min(z0, a.p[i + 1]); z1 = Math.max(z1, a.p[i + 1]); } const dens = a.k === "wood" ? 60 : 160, cnt = Math.min(140, ((x1 - x0) * (z1 - z0)) / dens); for (let k = 0; k < cnt; k++) { const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0); if (Math.hypot(x, z) < 700 && pip(x, z, a.p) && !inPlot(x, z)) trees.push([x, z, 0.8 + R() * 0.7]); } });
  // palms along the beach promenade
  D.coast.forEach(p => { for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], L = Math.hypot(dx, dz); for (let s = 0; s < L; s += 16) { const x = p[i] + dx * s / L + 60, z = p[i + 1] + dz * s / L; if (Math.hypot(x, z) < 650) palms.push([x, z, 0.9 + R() * 0.3]); } } });
  // plot landscaping
  if (!P.listing) for (let k = 0; k < 34; k++) { const t = R(), side = k % 4, x = side < 2 ? plot.x0 + 4 + t * (plot.x1 - plot.x0 - 8) : side === 2 ? plot.x0 + 3 : plot.x1 - 3, z = side < 2 ? (side ? plot.z1 - 3 : plot.z0 + 3) : plot.z0 + 4 + t * (plot.z1 - plot.z0 - 8); (k % 5 === 0 ? palms : trees).push([x, z, 0.85 + R() * 0.25]); }
  const T = mobile ? trees.filter((_, i) => i % 2 === 0) : trees;
  // crown: leaf-cluster cards on an ellipsoid, lit with round normals so they read as one volume
  const leafT = cv(256, 256), lg = leafT.getContext("2d");
  for (let i = 0; i < 520; i++) { const a = R() * 6.283, r = Math.pow(R(), 0.6) * 112, k = r / 112; lg.save(); lg.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); lg.rotate(R() * 6.283); lg.fillStyle = `hsl(${76 + R() * 30},${20 + R() * 20}%,${32 + R() * 32 + k * 6}%)`; lg.beginPath(); lg.ellipse(0, 0, 5 + R() * 6, 2.4 + R() * 2.6, 0, 0, 6.283); lg.fill(); lg.restore(); }
  const leafTex = new THREE.CanvasTexture(leafT); leafTex.colorSpace = THREE.SRGBColorSpace; leafTex.anisotropy = 4;
  const cards = [], cq = new THREE.Quaternion(), ce = new THREE.Euler(), NQ = mobile ? 20 : 32;
  for (let k = 0; k < NQ; k++) {
    const u = k / NQ * 2 - 1 + 1 / NQ, an = k * 2.39996, rr = Math.sqrt(1 - u * u), rad = 0.62 + R() * 0.35, cx = Math.cos(an) * rr * 2.35 * rad, cy = 5.1 + u * 1.75 * rad, cz = Math.sin(an) * rr * 2.35 * rad, g = new THREE.PlaneGeometry(2.5 + R(), 2.5 + R());
    g.applyQuaternion(cq.setFromEuler(ce.set(R() * 3.14, R() * 6.28, R() * 3.14))); g.translate(cx, cy, cz);
    const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < 4; i++) { const v = new THREE.Vector3(p.getX(i), (p.getY(i) - 4.3) * 1.25, p.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
    cards.push(g);
  }
  const crown = mergeGeometries(cards);
  const trunk = new THREE.CylinderGeometry(0.16, 0.26, 4.2, 6); trunk.translate(0, 2.1, 0);
  const cm = new THREE.InstancedMesh(crown, new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.4 }), T.length);
  const tm = new THREE.InstancedMesh(trunk, new THREE.MeshStandardMaterial({ color: 0x6b5843, roughness: 0.95 }), T.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  T.forEach(([x, z, s], i) => { m4.compose(new THREE.Vector3(x, hAt(x, z), z), q.setFromAxisAngle(up, R() * 6.28), new THREE.Vector3(s, s * (0.9 + R() * 0.25), s)); cm.setMatrixAt(i, m4); tm.setMatrixAt(i, m4); cm.setColorAt(i, c.setHSL(0.2 + R() * 0.1, 0.18 + R() * 0.2, 0.62 + R() * 0.2)); });
  // palm: tall trunk + drooping fronds
  const pt = cv(64, 256), pg = pt.getContext("2d"); pg.lineCap = "round"; pg.strokeStyle = "#7d8a4a"; pg.lineWidth = 4; pg.beginPath(); pg.moveTo(32, 256); pg.lineTo(32, 6); pg.stroke();
  for (let y = 8; y < 236; y += 5) for (const sd of [-1, 1]) { const w = 28 * Math.sin(Math.PI * Math.min(0.98, (y + 14) / 262)); pg.strokeStyle = `hsl(${84 + R() * 16},${36 + R() * 14}%,${30 + R() * 16}%)`; pg.lineWidth = 3.4; pg.beginPath(); pg.moveTo(32, y + 14); pg.lineTo(32 + sd * w, y); pg.stroke(); }
  const frondTex = new THREE.CanvasTexture(pt); frondTex.colorSpace = THREE.SRGBColorSpace;
  const fr = []; for (let k = 0; k < 15; k++) { const f = new THREE.PlaneGeometry(1.25, 3.9, 1, 4), p = f.attributes.position, up0 = 0.75 - (k % 3) * 0.55; for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + 1.95) / 3.9; p.setXYZ(i, p.getX(i), up0 * t * 1.7 - t * t * 2.1, t * 3.5); } f.computeVertexNormals(); f.rotateY(k * 2.39996); f.translate(0, 9, 0); fr.push(f); }
  const frond = mergeGeometries(fr), ptr = new THREE.CylinderGeometry(0.2, 0.3, 9, 7); ptr.translate(0, 4.5, 0);
  const fm = new THREE.InstancedMesh(frond, new THREE.MeshStandardMaterial({ map: frondTex, alphaTest: 0.4, roughness: 0.85, side: THREE.DoubleSide }), palms.length);
  const pm = new THREE.InstancedMesh(ptr, new THREE.MeshStandardMaterial({ color: 0x8a7a62, roughness: 0.95 }), palms.length);
  palms.forEach(([x, z, s], i) => { m4.compose(new THREE.Vector3(x, hAt(x, z), z), q.setFromAxisAngle(up, R() * 6.28), new THREE.Vector3(s, s, s)); fm.setMatrixAt(i, m4); pm.setMatrixAt(i, m4); });
  [cm, tm, fm, pm].forEach(m => { m.castShadow = true; m.receiveShadow = true; });
  return [cm, tm, fm, pm];
}

/* ---------------------------------------------------------- water */
export function water(D) {
  if (!D.coast.length && !D.areas.some(a => a.k === "water")) return null;
  const c = cv(256, 256), g = c.getContext("2d"), hc = cv(256, 256), hg = hc.getContext("2d"), R = rng("waves");
  hg.fillStyle = "#808080"; hg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { const x = R() * 256, y = R() * 256, r = 4 + R() * 18; const gr = hg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,255,255,${0.08 + R() * 0.12})`); gr.addColorStop(1, "rgba(255,255,255,0)"); hg.fillStyle = gr; hg.fillRect(x - r, y - r, r * 2, r * 2); }
  const nm = normalFrom(hc, 3); nm.repeat.set(160, 160);
  g.fillStyle = "#fff"; g.fillRect(0, 0, 1, 1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.MeshStandardMaterial({ color: 0x1d6a8f, roughness: 0.08, metalness: 0.15, normalMap: nm, normalScale: new THREE.Vector2(0.35, 0.35), envMapIntensity: 1.3 }));
  m.rotation.x = -Math.PI / 2; m.position.y = D.sea + 0.25; m.receiveShadow = true; m.userData.waves = nm;
  return m;
}

/* ---------------------------------------------------------- traffic lanes */
export function lanes(D, plot) {
  const L = [];
  D.roads.forEach(r => {
    if (!/^(primary|secondary|tertiary|residential|unclassified|trunk)$/.test(r.k) || r.b) return;
    const p = r.p, seg = []; let len = 0;
    for (let i = 0; i + 3 < p.length; i += 2) { const l = Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]); seg.push([p[i], p[i + 1], p[i + 2], p[i + 3], len, l]); len += l; }
    if (len > 60) L.push({ seg, len, w: r.w, main: /^(primary|secondary|trunk)$/.test(r.k) });
  });
  return L;
}
export function along(lane, s, side) {
  s = ((s % lane.len) + lane.len) % lane.len;
  let a = lane.seg[0]; for (const q of lane.seg) if (s >= q[4]) a = q; else break;
  const t = (s - a[4]) / (a[5] || 1), dx = (a[2] - a[0]) / (a[5] || 1), dz = (a[3] - a[1]) / (a[5] || 1), o = Math.min(lane.w / 4, 2.2) * side;
  return [a[0] + (a[2] - a[0]) * t - dz * o, a[1] + (a[3] - a[1]) * t + dx * o, Math.atan2(-dz, dx) + (side < 0 ? Math.PI : 0)];
}


/* ---------------------------------------------------------- the listing's building
   Real footprint, floor by floor (ground floor 3.4 m, then 3.1 m), with the apartment as its own
   volume on its floor: half or a quarter of the floor plate on one side of the building. */
export const GF = 3.4, TF = 3.1;
export const floorBase = f => f <= 0 ? 0 : GF + (f - 1) * TF;
function clipHalf(p, cx, cz, nx, nz, off) {
  const out = [], n = p.length / 2, inside = (x, z) => (x - cx) * nx + (z - cz) * nz >= off;
  for (let i = 0; i < n; i++) {
    const ax = p[i * 2], az = p[i * 2 + 1], j = (i + 1) % n, bx = p[j * 2], bz = p[j * 2 + 1], ia = inside(ax, az), ib = inside(bx, bz);
    if (ia) out.push(ax, az);
    if (ia !== ib) { const da = (ax - cx) * nx + (az - cz) * nz - off, db = (bx - cx) * nx + (bz - cz) * nz - off, t = da / (da - db); out.push(ax + (bx - ax) * t, az + (bz - az) * t); }
  }
  return out;
}
function prism(p, bot, top, v0off, vs, tint) {
  let A = 0; const n = p.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; A += p[i * 2] * p[j * 2 + 1] - p[j * 2] * p[i * 2 + 1]; }
  const pos = [], uv = [], col = []; let u = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, ax = p[i * 2], az = p[i * 2 + 1], bx = p[j * 2], bz = p[j * 2 + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.05) continue;
    const u0 = u / CELL_U, u1 = (u + L) / CELL_U, v0 = (bot - v0off) / vs, v1 = (top - v0off) / vs; u += L;
    const q = [[ax, bot, az, u0, v0], [bx, bot, bz, u1, v0], [bx, top, bz, u1, v1], [ax, top, az, u0, v1]];
    (A > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]).forEach(k => { pos.push(q[k][0], q[k][1], q[k][2]); uv.push(q[k][3], q[k][4]); col.push(...tint); });
  }
  // caps
  const contour = []; for (let i = 0; i < n; i++) contour.push(new THREE.Vector2(p[i * 2], p[i * 2 + 1]));
  THREE.ShapeUtils.triangulateShape(contour, []).forEach(([a, b, c]) => {
    const v = [contour[a], contour[b], contour[c]], cr = (v[1].y - v[0].y) * (v[2].x - v[0].x) - (v[1].x - v[0].x) * (v[2].y - v[0].y), up = cr < 0 ? [v[0], v[2], v[1]] : v, dn = cr < 0 ? v : [v[0], v[2], v[1]];
    up.forEach(q => { pos.push(q.x, top, q.y); uv.push(0, 0); col.push(...tint); }); dn.forEach(q => { pos.push(q.x, bot, q.y); uv.push(0, 0); col.push(...tint); });
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
export function subjectBuilding(sb, L, mats) {
  const p = sb.p, n = p.length / 2, R = rng("apt" + L.seed);
  let cx = 0, cz = 0; for (let i = 0; i < n; i++) { cx += p[i * 2]; cz += p[i * 2 + 1]; } cx /= n; cz /= n;
  let area = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; area += p[i * 2] * p[j * 2 + 1] - p[j * 2] * p[i * 2 + 1]; } area = Math.abs(area) / 2;
  const floor = Math.max(0, Math.round(L.floor || 0));
  let nF, fromMap = true;
  if (sb.lv) nF = Math.round(sb.lv); else if (sb.h) nF = Math.max(1, Math.round((sb.h - 0.4) / TF)); else { fromMap = false; nF = L.house ? 2 : L.top ? floor + 1 : Math.max(floor + 2 + Math.floor(R() * 3), 4); }
  if (nF < floor + 1) { nF = floor + 1; fromMap = false; }
  const top = floorBase(nF - 1) + (nF === 1 ? GF : TF);
  const style = L.house ? "plaster" : R() < 0.5 ? "stone" : "plaster";
  const meshes = [];
  // the building, split around the apartment's floor so the apartment can glow on its own
  const aBot = floorBase(floor), aTop = L.house ? top : aBot + (floor === 0 ? GF : TF);
  const parts = [[0, aBot], [aTop, top]].filter(([a, b]) => b - a > 0.05).map(([a, b]) => prism(p, a, b, 0.3, 2 * TF, [1, 1, 1]));
  // the rest of the apartment's floor (the neighbours)
  // main axis from the longest edge; the apartment faces one of the four sides
  let best = 0, ang = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = p[j * 2] - p[i * 2], dz = p[j * 2 + 1] - p[i * 2 + 1], l = Math.hypot(dx, dz); if (l > best) { best = l; ang = Math.atan2(dz, dx); } }
  const dirs = [ang + Math.PI / 2, ang - Math.PI / 2, ang, ang + Math.PI].map(a => [Math.cos(a), Math.sin(a)]);
  const d1 = dirs[Math.floor(R() * 2)];                                     // a long side first: that is where most flats face
  let apt = L.house ? p.slice() : clipHalf(p, cx, cz, d1[0], d1[1], 0.6);
  const quarter = !L.house && area > 320 && (L.rooms || 3) <= 4;
  if (quarter) { const d2 = dirs[2 + Math.floor(R() * 2)], q = clipHalf(apt, cx, cz, d2[0], d2[1], 0.6); if (q.length >= 6) apt = q; }
  if (!L.house) { const rest = clipHalf(p, cx, cz, -d1[0], -d1[1], -0.6); if (rest.length >= 6) parts.push(prism(rest, aBot, aTop, 0.3, 2 * TF, [1, 1, 1])); if (quarter) { /* the other quarter on the apartment's side */ } }
  const wall = new THREE.Mesh(mergeGeometries(parts.filter(Boolean)), mats[style]); wall.castShadow = wall.receiveShadow = true; meshes.push(wall);
  // the apartment: a slightly proud, glowing volume with crisp edges
  let ax = 0, az = 0; const an = apt.length / 2; for (let i = 0; i < an; i++) { ax += apt[i * 2]; az += apt[i * 2 + 1]; } ax /= an; az /= an;
  const grow = apt.map((v, i) => i % 2 === 0 ? ax + (v - ax) * 1.02 : az + (v - az) * 1.02);
  const ag = prism(grow, aBot + 0.05, aTop - 0.05, 0.3, 2 * TF, [1, 1, 1]);
  const aptMat = new THREE.MeshStandardMaterial({ map: mats[style].map, color: 0xb8afff, emissive: 0x6a5cf5, emissiveIntensity: 0.55, roughness: 0.5, transparent: true, opacity: 0.92 });
  const aptMesh = new THREE.Mesh(ag, aptMat); aptMesh.castShadow = true; aptMesh.userData.pulse = aptMat; meshes.push(aptMesh);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(ag, 30), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })); meshes.push(edges);
  // roof parapet and a couple of solar heaters on top
  const roof = prism(p.map((v, i) => i % 2 === 0 ? cx + (v - cx) * 0.98 : cz + (v - cz) * 0.98), top, top + 0.15, 0, 1, [0.86, 0.85, 0.82]);
  const rm = new THREE.Mesh(roof, new THREE.MeshStandardMaterial({ color: 0xd8d5ce, roughness: 0.95, vertexColors: true })); rm.receiveShadow = true; meshes.push(rm);
  // exterior faces of the apartment: edges of the clipped polygon that lie on the building's outline
  const onOutline = (x, z) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n, x1 = p[i * 2], z1 = p[i * 2 + 1], x2 = p[j * 2], z2 = p[j * 2 + 1], L2 = (x2 - x1) ** 2 + (z2 - z1) ** 2; if (!L2) continue; const t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (z - z1) * (z2 - z1)) / L2)); if (Math.hypot(x - x1 - t * (x2 - x1), z - z1 - t * (z2 - z1)) < 0.12) return true; } return false; };
  const inside = (x, z) => { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const zi = p[i + 1], zj = p[j + 1]; if ((zi > z) !== (zj > z) && x < (p[j] - p[i]) * (z - zi) / (zj - zi) + p[i]) c = !c; } return c; };
  const faces = [];
  for (let i = 0; i < an; i++) {
    const j = (i + 1) % an, x1 = apt[i * 2], z1 = apt[i * 2 + 1], x2 = apt[j * 2], z2 = apt[j * 2 + 1], len = Math.hypot(x2 - x1, z2 - z1); if (len < 1.5) continue;
    const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2; if (!onOutline(mx, mz)) continue;
    let nx = -(z2 - z1) / len, nz = (x2 - x1) / len; if (inside(mx + nx * 0.6, mz + nz * 0.6)) { nx = -nx; nz = -nz; }
    faces.push({ x1, z1, x2, z2, mx, mz, nx, nz, len });
  }
  faces.sort((a, b) => b.len - a.len);
  return { meshes, aptMesh, faces, top, nF, fromMap, aBot, aTop, ax, az, area, aptArea: Math.abs(polyAreaXZ(apt)), center: [cx, cz] };
}
function polyAreaXZ(p) { let a = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) a += (p[j] * p[i + 1] - p[i] * p[j + 1]); return a / 2; }
