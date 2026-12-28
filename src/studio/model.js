/* DiraFinder studio · plan model.
   Rooms are rectangles on the wall centre-lines (metres, y grows downwards on the sheet).
   Walls, net areas, quantities and checks are all derived from them, so every number shown
   and every exported file comes from the same geometry. */
export const TYPES = {
  living:  { he: "סלון", en: "Living room", color: "#f3d9a4", min: true, open: true },
  kitchen: { he: "מטבח", en: "Kitchen", color: "#f2c3a0", open: true },
  hall:    { he: "מבואה ומסדרון", en: "Hall", color: "#e6e0d4", open: true },
  bedroom: { he: "חדר שינה", en: "Bedroom", color: "#bcd7e6", min: true },
  mamad:   { he: "ממ״ד", en: "Protected room (Mamad)", color: "#c4c9d6", min: true },
  study:   { he: "חדר עבודה", en: "Study", color: "#cfe0cc", min: true },
  bath:    { he: "חדר רחצה", en: "Bathroom", color: "#a9dcd8", wet: true },
  wc:      { he: "שירותים", en: "WC", color: "#b9e3e0", wet: true },
  laundry: { he: "חדר שירות", en: "Laundry", color: "#d9d3e6" },
  store:   { he: "מחסן", en: "Storage", color: "#ddd6cb" },
  balcony: { he: "מרפסת", en: "Balcony", color: "#cfe3b8", out: true }
};
export const PARAMS = { h: 2.7, tExt: 0.25, tPart: 0.1, tMamad: 0.3, slab: 0.2, tile: 2.1 };
export const KIND = { ext: { he: "קיר חוץ", en: "External wall" }, part: { he: "מחיצה", en: "Partition" }, mamad: { he: "קיר ממ״ד", en: "Mamad concrete wall" }, rail: { he: "מעקה", en: "Balcony railing" } };
export const RULES = { roomArea: 8, roomWidth: 2.6, height: 2.5, mamadArea: 9 };
const r2 = v => Math.round(v * 100) / 100, cm = v => Math.round(v * 100);
const isOut = r => !!TYPES[r.type].out;

/* ---------- templates ---------- */
const R = (id, type, x, y, w, d, name) => ({ id, type, x, y, w, d, name: name || TYPES[type].he });
const D = (room, side, t, w = 0.8) => ({ k: "door", room, side, t, w, h: 2.1, sill: 0 });
const W = (room, side, t, w = 1.4, h = 1.2, sill = 0.95) => ({ k: "window", room, side, t, w, h, sill });
export const TEMPLATES = {
  2: () => ({ rooms: [R("m", "mamad", 0, 0, 3.4, 3.4), R("b", "bath", 3.4, 0, 2, 3.4), R("h", "hall", 5.4, 0, 1.6, 3.4), R("k", "kitchen", 0, 3.4, 2.8, 4), R("l", "living", 2.8, 3.4, 4.2, 4), R("t", "balcony", 2.8, 7.4, 4.2, 1.6)],
    openings: [D("m", "s", 0.75, 0.9), D("b", "e", 0.5, 0.7), D("h", "n", 0.5, 1), W("m", "w", 0.5, 1), W("b", "n", 0.5, 0.6, 0.6, 1.5), W("k", "w", 0.5, 1.2), D("l", "s", 0.5, 2.4)] }),
  3: () => ({ rooms: [R("a", "bedroom", 0, 0, 3.8, 3.4, "חדר הורים"), R("b", "bath", 3.8, 0, 2, 3.4), R("m", "mamad", 5.8, 0, 3.4, 3.4), R("h", "hall", 0, 3.4, 9.2, 1.4), R("k", "kitchen", 0, 4.8, 3.2, 4.2), R("l", "living", 3.2, 4.8, 6, 4.2), R("t", "balcony", 3.2, 9, 6, 1.6)],
    openings: [D("a", "s", 0.75), D("b", "s", 0.5, 0.7), D("m", "s", 0.3, 0.9), D("h", "e", 0.5, 0.95), W("a", "n", 0.5, 1.6), W("b", "n", 0.5, 0.6, 0.6, 1.5), W("m", "n", 0.5, 1), W("k", "w", 0.5, 1.4), W("l", "e", 0.5, 1.4), D("l", "s", 0.5, 2.8)] }),
  4: () => ({ rooms: [R("a", "bedroom", 0, 0, 3.8, 3.4, "חדר הורים"), R("e", "bath", 3.8, 0, 1.8, 3.4, "רחצה הורים"), R("c", "bedroom", 5.6, 0, 3.2, 3.4, "חדר ילדים"), R("m", "mamad", 8.8, 0, 3.4, 3.4), R("h", "hall", 0, 3.4, 12.2, 1.4), R("k", "kitchen", 0, 4.8, 3.6, 4.4), R("l", "living", 3.6, 4.8, 5.4, 4.4), R("b", "bath", 9, 4.8, 3.2, 2.2), R("u", "laundry", 9, 7, 3.2, 2.2), R("t", "balcony", 3.6, 9.2, 5.4, 1.8)],
    openings: [D("a", "s", 0.3), D("e", "w", 0.75, 0.7), D("c", "s", 0.3), D("m", "s", 0.3, 0.9), D("b", "n", 0.3, 0.7), D("u", "w", 0.5, 0.7), D("h", "e", 0.5, 0.95), W("a", "n", 0.5, 1.6), W("e", "n", 0.5, 0.6, 0.6, 1.5), W("c", "n", 0.5, 1.4), W("m", "n", 0.5, 1), W("k", "w", 0.5, 1.6), W("b", "e", 0.5, 0.6, 0.6, 1.5), W("u", "e", 0.5, 0.8, 0.8, 1.3), D("l", "s", 0.5, 2.8)] }),
  5: () => ({ rooms: [R("a", "bedroom", 0, 0, 3.8, 3.4, "חדר הורים"), R("e", "bath", 3.8, 0, 1.8, 3.4, "רחצה הורים"), R("c", "bedroom", 5.6, 0, 3.2, 3.4, "חדר ילדים"), R("f", "bedroom", 8.8, 0, 3.2, 3.4, "חדר ילדים 2"), R("m", "mamad", 12, 0, 3.4, 3.4), R("h", "hall", 0, 3.4, 15.4, 1.4), R("k", "kitchen", 0, 4.8, 4, 4.4), R("l", "living", 4, 4.8, 6.4, 4.4), R("b", "bath", 10.4, 4.8, 2.4, 4.4), R("u", "laundry", 12.8, 4.8, 2.6, 2.2), R("s", "store", 12.8, 7, 2.6, 2.2), R("t", "balcony", 4, 9.2, 6.4, 1.8)],
    openings: [D("a", "s", 0.3), D("e", "w", 0.75, 0.7), D("c", "s", 0.3), D("f", "s", 0.3), D("m", "s", 0.3, 0.9), D("b", "n", 0.5, 0.7), D("u", "n", 0.3, 0.7), D("s", "n", 0.5, 0.7), D("h", "e", 0.5, 0.95), W("a", "n", 0.5, 1.6), W("e", "n", 0.5, 0.6, 0.6, 1.5), W("c", "n", 0.5, 1.4), W("f", "n", 0.5, 1.4), W("m", "n", 0.5, 1), W("k", "w", 0.5, 1.6), W("b", "s", 0.5, 0.6, 0.6, 1.5), W("u", "e", 0.5, 0.8, 0.8, 1.3), D("l", "s", 0.5, 2.8)] })
};
export function fromTemplate(n, sqm) {
  const k = Math.min(5, Math.max(2, Math.round(n || 4))), p = TEMPLATES[k](); p.v = 1; p.name = "דירת " + k + " חדרים"; p.params = { ...PARAMS }; p.north = 0; p.rates = {};
  if (sqm > 30) fit(p, sqm);
  return p;
}
// stretch the template to a gross area; the protected room never shrinks, so it keeps its legal minimum
function fit(p, sqm) {
  const src = p.rooms.map(r => ({ ...r }));
  const map = (f, a, l) => { const br = [...new Set(src.flatMap(r => [cm(r[a]), cm(r[a] + r[l])]))].sort((x, y) => x - y), out = {}; let v = br[0]; br.forEach((b, i) => { if (i) { const w = b - br[i - 1], keep = src.some(r => (r.type === "mamad" || r.type === "hall") && cm(r[l]) < 400 && b > cm(r[a]) && br[i - 1] < cm(r[a] + r[l])); v += Math.round((keep ? Math.max(w, w * f) : w * f) / 10) * 10; } out[b] = v; });
    src.filter(r => TYPES[r.type].min).forEach(r => { const e = cm(r[a] + r[l]), miss = 300 - (out[e] - out[cm(r[a])]); if (miss > 0) br.forEach(b => { if (b >= e) out[b] += miss; }); }); return out; };
  const apply = f => { const X = map(f, "x", "w"), Y = map(f, "y", "d"); p.rooms.forEach((r, i) => { const s = src[i]; r.x = X[cm(s.x)] / 100; r.y = Y[cm(s.y)] / 100; r.w = X[cm(s.x + s.w)] / 100 - r.x; r.d = Y[cm(s.y + s.d)] / 100 - r.y; r.w = r2(r.w); r.d = r2(r.d); }); return gross(p); };
  let lo = 0.6, hi = 1.8; for (let i = 0; i < 16; i++) { const f = (lo + hi) / 2; if (apply(f) < sqm) lo = f; else hi = f; } apply(hi);
}

/* ---------- walls ---------- */
const openPair = (a, b) => a && b && TYPES[a.type].open && TYPES[b.type].open;
function wallKind(a, b) {
  if (!a && !b) return null; const ra = a || b, rb = a && b ? b : null;
  if (!rb) return isOut(ra) ? "rail" : ra.type === "mamad" ? "mamad" : "ext";
  if (isOut(ra) && isOut(rb)) return null; if (openPair(ra, rb)) return null;
  if (ra.type === "mamad" || rb.type === "mamad") return "mamad";
  return isOut(ra) || isOut(rb) ? "ext" : "part";
}
export function walls(p) {
  const P = p.params, T = { ext: P.tExt, part: P.tPart, mamad: P.tMamad, rail: 0.06 }, out = [];
  for (const o of ["h", "v"]) {
    const L = o === "h" ? { at: "y", len: "d", a: "x", al: "w" } : { at: "x", len: "w", a: "y", al: "d" };
    const lines = [...new Set(p.rooms.flatMap(r => [cm(r[L.at]), cm(r[L.at] + r[L.len])]))];
    for (const c of lines) {
      const before = p.rooms.filter(r => cm(r[L.at] + r[L.len]) === c), after = p.rooms.filter(r => cm(r[L.at]) === c);
      const br = [...new Set([...before, ...after].flatMap(r => [cm(r[L.a]), cm(r[L.a] + r[L.al])]))].sort((x, y) => x - y);
      let cur = null;
      for (let i = 1; i < br.length; i++) {
        const m = (br[i] + br[i - 1]) / 2, hit = r => cm(r[L.a]) < m && cm(r[L.a] + r[L.al]) > m, a = before.find(hit), b = after.find(hit), kind = wallKind(a, b);
        if (cur && kind && cur.a === a && cur.b === b) { cur.s1 = br[i] / 100; continue; }
        cur = null; if (!kind) continue;
        cur = { o, c: c / 100, s0: br[i - 1] / 100, s1: br[i] / 100, a, b, kind, t: T[kind], h: kind === "rail" ? 1.05 : P.h, op: [] }; out.push(cur);
      }
    }
  }
  // solid lengths without overlaps: horizontal walls own the corners, vertical walls stop at their faces
  const H = out.filter(w => w.o === "h"), V = out.filter(w => w.o === "v"), eq = (x, y) => Math.abs(x - y) < 0.006;
  const touch = (set, line, at) => set.filter(w => eq(w.c, line) && at > w.s0 - 0.006 && at < w.s1 + 0.006).reduce((m, w) => Math.max(m, w.t), 0);
  const cont = (w, s) => H.some(q => q !== w && eq(q.c, w.c) && (eq(q.s0, s) || eq(q.s1, s)));
  H.forEach(w => { w.e0 = w.s0 - (cont(w, w.s0) ? 0 : touch(V, w.s0, w.c) / 2); w.e1 = w.s1 + (cont(w, w.s1) ? 0 : touch(V, w.s1, w.c) / 2); });
  V.forEach(w => { w.e0 = w.s0 + touch(H, w.s0, w.c) / 2; w.e1 = w.s1 - touch(H, w.s1, w.c) / 2; });
  out.forEach((w, i) => { w.id = "w" + i; w.len = Math.max(0, w.e1 - w.e0); });
  p.openings.forEach((q, i) => {
    q.ok = false; q.wall = null; const r = p.rooms.find(x => x.id === q.room); if (!r) return;
    const h = q.side === "n" || q.side === "s", line = q.side === "n" ? r.y : q.side === "s" ? r.y + r.d : q.side === "w" ? r.x : r.x + r.w, s = h ? r.x + r.w * q.t : r.y + r.d * q.t;
    const w = out.find(x => x.o === (h ? "h" : "v") && eq(x.c, line) && (x.a === r || x.b === r) && s > x.s0 - 0.001 && s < x.s1 + 0.001 && x.kind !== "rail"); if (!w) return;
    const lo = w.e0 + q.w / 2 + 0.05, hi = w.e1 - q.w / 2 - 0.05; if (hi < lo - 0.001) return;
    const pos = Math.min(hi, Math.max(lo, s)); if (w.op.some(z => Math.abs(z.pos - pos) < (z.q.w + q.w) / 2 + 0.02)) return;
    q.ok = true; w.op.push({ q, i, pos }); q.wall = w.id;
  });
  return out;
}

/* ---------- areas ---------- */
export function net(p, r, ws) {
  const side = (o, c, a0, a1) => ws.filter(w => w.o === o && Math.abs(w.c - c) < 0.006 && (w.a === r || w.b === r) && Math.min(w.s1, a1) - Math.max(w.s0, a0) > 0.01).reduce((m, w) => Math.max(m, w.t), 0) / 2;
  const n = side("h", r.y, r.x, r.x + r.w), s = side("h", r.y + r.d, r.x, r.x + r.w), w = side("v", r.x, r.y, r.y + r.d), e = side("v", r.x + r.w, r.y, r.y + r.d);
  const W = r.w - w - e, D = r.d - n - s; return { x: r.x + w, y: r.y + n, w: W, d: D, area: Math.max(0, W * D) };
}
// outline of a set of rooms grown by half an external wall: the real outer footprint
export function outline(rooms, grow) {
  if (!rooms.length) return { area: 0, loops: [] };
  const B = rooms.map(r => [cm(r.x - grow), cm(r.y - grow), cm(r.x + r.w + grow), cm(r.y + r.d + grow)]);
  const xs = [...new Set(B.flatMap(b => [b[0], b[2]]))].sort((a, b) => a - b), ys = [...new Set(B.flatMap(b => [b[1], b[3]]))].sort((a, b) => a - b);
  const F = (i, j) => { if (i < 0 || j < 0 || i >= xs.length - 1 || j >= ys.length - 1) return false; const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2; return B.some(b => x > b[0] && x < b[2] && y > b[1] && y < b[3]); };
  let area = 0; const E = new Map(), add = (a, b) => { const k = a.join(); (E.get(k) || E.set(k, []).get(k)).push(b); };
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) { if (!F(i, j)) continue; const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1]; area += (x1 - x0) * (y1 - y0);
    if (!F(i, j - 1)) add([x0, y0], [x1, y0]); if (!F(i + 1, j)) add([x1, y0], [x1, y1]); if (!F(i, j + 1)) add([x1, y1], [x0, y1]); if (!F(i - 1, j)) add([x0, y1], [x0, y0]); }
  const loops = [];
  while (E.size) {
    const k0 = E.keys().next().value; let c = k0.split(",").map(Number), prev = null; const pts = [];
    for (;;) { const k = c.join(), l = E.get(k); if (!l) break; let n = l[0]; if (l.length > 1 && prev) { const dx = c[0] - prev[0], dy = c[1] - prev[1]; n = l.find(q => dx * (q[1] - c[1]) - dy * (q[0] - c[0]) > 0) || n; } l.splice(l.indexOf(n), 1); if (!l.length) E.delete(k); pts.push(c); prev = c; c = n; }
    const s = pts.filter((q, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length]; return (q[0] - a[0]) * (b[1] - q[1]) !== (q[1] - a[1]) * (b[0] - q[0]); });
    let A = 0; s.forEach((q, i) => { const b = s[(i + 1) % s.length]; A += q[0] * b[1] - b[0] * q[1]; }); loops.push({ pts: s.map(q => [q[0] / 100, q[1] / 100]), area: A / 20000 });
  }
  return { area: area / 1e4, loops };
}
export const gross = p => outline(p.rooms.filter(r => !isOut(r)), p.params.tExt / 2).area;

/* ---------- everything derived ---------- */
export function analyse(p) {
  const ws = walls(p), P = p.params, rooms = p.rooms.map(r => { const n = net(p, r, ws); return { r, n, out: isOut(r), tp: TYPES[r.type] }; });
  const inside = rooms.filter(x => !x.out), sum = (a, f) => a.reduce((s, x) => s + f(x), 0), g = outline(inside.map(x => x.r), P.tExt / 2), all = outline(p.rooms, P.tExt / 2);
  const opA = w => sum(w.op, o => o.q.w * o.q.h), by = k => ws.filter(w => w.kind === k), area = k => sum(by(k), w => w.len * w.h - opA(w));
  // finishes: the faces each room actually sees
  let paint = 0, tile = 0, skirt = 0;
  inside.forEach(({ r, n, tp }) => ws.forEach(w => {
    if (w.a !== r && w.b !== r || w.kind === "rail") return; const lo = w.o === "h" ? n.x : n.y, hi = lo + (w.o === "h" ? n.w : n.d), len = Math.max(0, Math.min(hi, w.s1) - Math.max(lo, w.s0)); if (!len) return;
    const full = len * P.h - opA(w); if (tp.wet) { const t = Math.min(P.tile, P.h), low = sum(w.op, o => o.q.w * Math.max(0, Math.min(t, o.q.sill + o.q.h) - o.q.sill)); tile += len * t - low; paint += full - (len * t - low); } else { paint += full; skirt += len - sum(w.op.filter(o => o.q.k === "door"), o => o.q.w); }
  }));
  const ops = ws.flatMap(w => w.op.map(o => ({ ...o, w }))), grp = k => { const m = new Map(); ops.filter(o => o.q.k === k).forEach(o => { const t = k + "|" + (k === "door" ? (o.w.kind === "mamad" ? "mamad" : o.w.kind === "ext" ? (o.w.a && isOut(o.w.a) || o.w.b && isOut(o.w.b) ? "slide" : "entry") : "in") : o.w.kind === "mamad" ? "mamad" : "std") + "|" + o.q.w.toFixed(2) + "×" + o.q.h.toFixed(2); m.set(t, (m.get(t) || 0) + 1); }); return [...m]; };
  const netIn = sum(inside, x => x.n.area), netOut = sum(rooms.filter(x => x.out), x => x.n.area), dry = sum(inside.filter(x => !x.tp.wet), x => x.n.area), wet = netIn - dry;
  const Q = [], q = (id, he, en, unit, v) => { if (v > 0.004) Q.push({ id, he, en, unit, q: r2(v) }); };
  q("slab", "רצפת בטון, עובי " + cm(P.slab) + " ס״מ", "Concrete slab " + cm(P.slab) + " cm", "m3", all.area * P.slab);
  q("mamad", "קירות בטון ממ״ד, עובי " + cm(P.tMamad) + " ס״מ", "Mamad concrete walls " + cm(P.tMamad) + " cm", "m3", area("mamad") * P.tMamad);
  q("ext", "קירות חוץ, עובי " + cm(P.tExt) + " ס״מ", "External walls " + cm(P.tExt) + " cm", "m2", area("ext"));
  q("part", "מחיצות פנים, עובי " + cm(P.tPart) + " ס״מ", "Internal partitions " + cm(P.tPart) + " cm", "m2", area("part"));
  q("fdry", "ריצוף חדרים", "Floor tiling, dry rooms", "m2", dry); q("fwet", "ריצוף חדרים רטובים", "Floor tiling, wet rooms", "m2", wet); q("fout", "ריצוף מרפסות", "Balcony tiling", "m2", netOut);
  q("tile", "חיפוי קירות בחדרים רטובים, עד גובה " + P.tile + " מ׳", "Wall tiling in wet rooms, to " + P.tile + " m", "m2", tile); q("skirt", "פנלים", "Skirting", "m", skirt);
  q("paint", "טיח וצבע לקירות פנים", "Plaster and paint, internal walls", "m2", paint); q("ceil", "טיח וצבע לתקרה", "Plaster and paint, ceiling", "m2", netIn); q("rail", "מעקה מרפסת", "Balcony railing", "m", sum(by("rail"), w => w.len));
  const NM = { entry: ["דלת כניסה", "Entrance door"], in: ["דלת פנים", "Internal door"], mamad: ["דלת ממ״ד", "Mamad door"], slide: ["ויטרינה למרפסת", "Balcony sliding door"] }, WN = { std: ["חלון", "Window"], mamad: ["חלון ממ״ד", "Mamad window"] };
  [...grp("door"), ...grp("window")].forEach(([k, n]) => { const [a, b, s] = k.split("|"), z = (a === "door" ? NM : WN)[b]; q(k, z[0] + " " + s + " מ׳", z[1] + " " + s.replace("×", "x") + " m", "pcs", n); });
  return { ws, rooms, ops, Q, gross: g.area, net: netIn, out: netOut, foot: all, checks: checks(p, rooms, ws, ops), outer: g };
}

function checks(p, rooms, ws, ops) {
  const C = [], add = (lv, t, d, id) => C.push({ lv, t, d, id }), S1 = "תקנות התכנון והבנייה, תש״ל–1970", S2 = "הנחיות פיקוד העורף";
  rooms.forEach(({ r, n, tp }) => {
    if (r.type === "mamad") { if (n.area < RULES.mamadArea - 0.005) add("bad", r.name + ": " + n.area.toFixed(2) + " מ״ר נטו", "נדרשים לפחות 9 מ״ר נטו (" + S2 + ")", r.id); }
    else if (tp.min) { const w = Math.min(n.w, n.d); if (n.area < RULES.roomArea - 0.005 || w < RULES.roomWidth - 0.005) add("bad", r.name + ": " + n.area.toFixed(1) + " מ״ר, רוחב " + w.toFixed(2) + " מ׳", "חדר מגורים: לפחות 8 מ״ר ורוחב 2.60 מ׳ (" + S1 + ")", r.id); }
    if (tp.min && !ops.some(o => o.w.a === r && !o.w.b || o.w.b === r && !o.w.a || (o.w.a === r && o.w.b && isOut(o.w.b)) || (o.w.b === r && o.w.a && isOut(o.w.a)))) add("bad", r.name + ": אין פתח החוצה", "חדר מגורים צריך אור ואוורור טבעי", r.id);
  });
  if (p.params.h < RULES.height) add("bad", "גובה " + p.params.h.toFixed(2) + " מ׳", "חדר מגורים: לפחות 2.50 מ׳ (" + S1 + ")");
  for (let i = 0; i < p.rooms.length; i++) for (let j = i + 1; j < p.rooms.length; j++) { const a = p.rooms[i], b = p.rooms[j]; if (Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.011 && Math.min(a.y + a.d, b.y + b.d) - Math.max(a.y, b.y) > 0.011) add("bad", a.name + " ו" + b.name + " חופפים", "הזיזו או הקטינו אחד מהם; הכמויות לא נכונות עד אז", b.id); }
  p.openings.forEach((q, i) => { if (!q.ok) { const r = p.rooms.find(x => x.id === q.room); add("warn", (q.k === "door" ? "דלת" : "חלון") + (r ? " ב" + r.name : "") + " בלי קיר מתאים", "לא נכלל בכמויות ובקבצים", r && r.id); } });
  // can you walk everywhere from the entrance?
  const adj = new Map(p.rooms.map(r => [r, new Set()])), link = (a, b) => { adj.get(a).add(b); adj.get(b).add(a); };
  ops.filter(o => o.q.k === "door" && o.w.a && o.w.b).forEach(o => link(o.w.a, o.w.b));
  p.rooms.forEach(a => p.rooms.forEach(b => { if (a !== b && openPair(a, b) && ((Math.abs(a.x + a.w - b.x) < 0.011 && Math.min(a.y + a.d, b.y + b.d) - Math.max(a.y, b.y) > 0.6) || (Math.abs(a.y + a.d - b.y) < 0.011 && Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.6))) link(a, b); }));
  const ent = ops.find(o => o.q.k === "door" && (!o.w.a || !o.w.b)), start = ent && (ent.w.a || ent.w.b);
  if (!start) add("warn", "אין דלת כניסה", "הוסיפו דלת בקיר חוץ");
  else { const seen = new Set([start]), st = [start]; while (st.length) adj.get(st.pop()).forEach(b => { if (!seen.has(b)) { seen.add(b); st.push(b); } }); p.rooms.forEach(r => { if (!seen.has(r)) add("bad", "אין דרך להגיע אל " + r.name, "הוסיפו דלת", r.id); }); }
  if (!p.rooms.some(r => r.type === "mamad")) add("info", "אין ממ״ד בתכנית", "בבנייה חדשה נדרש מרחב מוגן");
  return C;
}
export const uid = p => { let i = 1; while (p.rooms.some(r => r.id === "r" + i)) i++; return "r" + i; };
export const clean = p => ({ v: 1, name: p.name, params: p.params, north: p.north, rates: p.rates, rooms: p.rooms.map(r => ({ id: r.id, type: r.type, name: r.name, x: r2(r.x), y: r2(r.y), w: r2(r.w), d: r2(r.d) })), openings: p.openings.map(q => ({ k: q.k, room: q.room, side: q.side, t: Math.round(q.t * 1000) / 1000, w: q.w, h: q.h, sill: q.sill })) });
// anything loaded from a link or from storage is untrusted
export function sane(o) {
  const n = (v, a, b, d) => { v = +v; return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; }, s = (v, d) => String(v == null ? d : v).slice(0, 60);
  if (!o || !Array.isArray(o.rooms) || !o.rooms.length || o.rooms.length > 60) return null; const ids = new Set(), rooms = [];
  o.rooms.forEach(r => { if (!r || !Object.hasOwn(TYPES, r.type) || !/^[a-z0-9]{1,8}$/i.test(r.id) || ids.has(r.id)) return; ids.add(r.id); rooms.push({ id: r.id, type: r.type, name: s(r.name, TYPES[r.type].he), x: n(r.x, -200, 200, 0), y: n(r.y, -200, 200, 0), w: n(r.w, 0.6, 60, 3), d: n(r.d, 0.6, 60, 3) }); }); if (!rooms.length) return null;
  const pr = {}; for (const k in PARAMS) pr[k] = n(o.params && o.params[k], ...({ h: [2, 6], slab: [0.05, 1], tile: [0, 4] }[k] || [0.05, 0.6]), PARAMS[k]);
  const rates = {}; if (o.rates && typeof o.rates === "object") Object.entries(o.rates).slice(0, 80).forEach(([k, v]) => { if (+v > 0 && k.length < 60) rates[k] = n(v, 0, 1e7, 0); });
  return { v: 1, name: s(o.name, "תכנית"), params: pr, north: n(o.north, 0, 359, 0), rates, rooms, openings: (Array.isArray(o.openings) ? o.openings : []).slice(0, 200).filter(q => q && ids.has(q.room) && /^[nsew]$/.test(q.side) && (q.k === "door" || q.k === "window")).map(q => ({ k: q.k, room: q.room, side: q.side, t: n(q.t, 0, 1, 0.5), w: n(q.w, 0.3, 8, 0.8), h: n(q.h, 0.3, 4, 2.1), sill: n(q.sill, 0, 3, 0) })) };
}
