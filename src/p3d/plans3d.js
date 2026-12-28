// Planning overlay for the real-world 3D view: plan blue lines (XPlan), urban-renewal complexes
// with an indicative volume, and construction sites — draped on the terrain.
import * as THREE from "three";

export const PH = {
  approved: { he: "מאושרת", c: 0x1c9a6e },
  deposit: { he: "בהפקדה", c: 0xe39a1a },
  planning: { he: "בתכנון", c: 0x3d63f0 },
  renew: { he: "התחדשות עירונית", c: 0xa04fd6 },
  site: { he: "בבנייה", c: 0xe0483a }
};
const LIM = 590;
const clampP = (x, z) => { const d = Math.hypot(x, z); return d > LIM ? [x * LIM / d, z * LIM / d] : [x, z]; };
function ringXZ(ring, pr) { return ring.map(([lon, lat]) => clampP(...pr.to(lat, lon))); }
function area(r) { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return Math.abs(s / 2); }

// a translucent "curtain" standing on the outline, brighter at the base, plus a crisp top edge
function curtain(pts, hAt, H, color, dashed) {
  const pos = [], col = [], c = new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.35), edge = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, z1] = pts[i], [x2, z2] = pts[i + 1], len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.ceil(len / 8));
    for (let k = 0; k < n; k++) {
      if (dashed && k % 2) continue;
      const a = k / n, b = (k + 1) / n, xa = x1 + (x2 - x1) * a, za = z1 + (z2 - z1) * a, xb = x1 + (x2 - x1) * b, zb = z1 + (z2 - z1) * b;
      const ya = hAt(xa, za) + 0.3, yb = hAt(xb, zb) + 0.3;
      pos.push(xa, ya, za, xb, yb, zb, xb, yb + H, zb, xa, ya, za, xb, yb + H, zb, xa, ya + H, za);
      for (const t of [1, 1, 0, 1, 0, 0]) col.push(c.r, c.g, c.b, t);
      edge.push(xa, ya + 0.5, za, xb, yb + 0.5, zb);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, fog: true, toneMapped: false }));
  m.renderOrder = 3;
  return [m, ribbon(pts, hAt, color, dashed)];
}
// a flat strip along the outline, drawn over everything so the boundary reads through the buildings
function ribbon(pts, hAt, color, dashed, w = 2.4) {
  const pos = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, z1] = pts[i], [x2, z2] = pts[i + 1], len = Math.hypot(x2 - x1, z2 - z1); if (len < 0.1) continue;
    const nx = -(z2 - z1) / len * w / 2, nz = (x2 - x1) / len * w / 2, n = Math.max(1, Math.ceil(len / 6));
    for (let k = 0; k < n; k++) {
      if (dashed && k % 2) continue;
      const a = k / n, b = (k + 1) / n, xa = x1 + (x2 - x1) * a, za = z1 + (z2 - z1) * a, xb = x1 + (x2 - x1) * b, zb = z1 + (z2 - z1) * b;
      const ya = hAt(xa, za) + 0.6, yb = hAt(xb, zb) + 0.6;
      pos.push(xa + nx, ya, za + nz, xb + nx, yb, zb + nz, xb - nx, yb, zb - nz, xa + nx, ya, za + nz, xb - nx, yb, zb - nz, xa - nx, ya, za - nz);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthTest: false, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  m.renderOrder = 6; m.userData.ribbon = true; return m;
}
// indicative massing: total units × ~115 m² gross, spread over ~35% of the complex at 3.1 m a floor
function ghost(pts, hAt, units, color) {
  const A = area(pts); if (A < 300 || !units) return [];
  const floors = Math.max(4, Math.min(48, Math.round((units * 115) / (A * 0.35) / 1)));
  const h = floors * 3.1;
  const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
  let y0 = 1e9; pts.forEach(([x, z]) => (y0 = Math.min(y0, hAt(x, z)))); g.translate(0, y0, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }));
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 }));
  m.renderOrder = e.renderOrder = 4; m.userData.floors = floors;
  return [m, e];
}
const centre = (pts) => { let x = 0, z = 0; pts.forEach((p) => { x += p[0]; z += p[1]; }); return [x / pts.length, z / pts.length]; };

// where a tower crane is plausible: registered sites with work under way (not finished, not paperwork), largest and nearest first
export function craneSpots(geo, pr) {
  const out = [];
  (geo.sites || []).concat(geo.permits || []).forEach((s) => {
    if (!/תחילת עבודות|עפר|יסודות|שלד|בבניה|OSM/.test(s.stage || "") || /גמר שלד|גמר בניה/.test(s.stage || "")) return;
    const pts = s.g[0].map(([lon, lat]) => pr.to(lat, lon)), A = area(pts), [x, z] = centre(pts), d = Math.hypot(x, z);
    if (A < 350 || A > 60000 || d > 520 || out.some((o) => Math.hypot(o.x - x, o.z - z) < 70)) return;
    out.push({ x, z, A, d, h: Math.min(62, 34 + Math.sqrt(A) * 0.35) });
  });
  return out.sort((a, b) => a.d - b.d).slice(0, 9);
}

// geo = assets/data/plans/geo/<i>.json · returns groups by layer plus label anchors
export function buildPlanLayers(geo, pr, hAt) {
  const L = { plans: new THREE.Group(), renew: new THREE.Group(), sites: new THREE.Group() }, tags = [];
  (geo.plans || []).forEach((p) => {
    const ph = PH[p.ph] || PH.planning;
    p.g.forEach((ring, k) => {
      const pts = ringXZ(ring, pr); if (pts.length < 4) return;
      if (area(pts) > 350000) return; // district-wide master plans: listed in the panel, not drawn
      curtain(pts, hAt, p.ph === "approved" ? 24 : p.ph === "deposit" ? 20 : 16, ph.c, p.ph === "planning").forEach((o) => L.plans.add(o));
      if (!k && p.du > 0) { const [x, z] = centre(pts); tags.push({ layer: "plans", x, z, y: hAt(x, z) + 30, cls: "pln ph-" + p.ph, html: "<b>" + p.du.toLocaleString("he-IL") + ' יח״ד</b><small>' + ph.he + "</small>", w: p.du }); }
    });
  });
  (geo.renewal || []).forEach((r) => {
    r.g.forEach((ring, k) => {
      const pts = ringXZ(ring, pr); if (pts.length < 4) return;
      curtain(pts, hAt, 26, PH.renew.c).forEach((o) => L.renew.add(o));
      if (!k) {
        const gm = ghost(pts, hAt, r.total || r.add || 0, PH.renew.c);
        gm.forEach((o) => L.renew.add(o));
        const [x, z] = centre(pts), fl = gm[0] ? gm[0].userData.floors : 0;
        tags.push({ layer: "renew", x, z, y: hAt(x, z) + (fl ? fl * 3.1 + 6 : 16), cls: "rnw", html: "<b>" + esc(r.name) + "</b><small>+" + (r.add || 0).toLocaleString("he-IL") + ' יח״ד' + (fl ? " · נפח משוער ~" + fl + " קומות" : "") + "</small>", w: 1e6 + (r.add || 0) });
      }
    });
  });
  (geo.sites || []).concat(geo.permits || []).forEach((s) => {
    s.g.forEach((ring) => {
      const pts = ringXZ(ring, pr); if (pts.length < 4) return;
      curtain(pts, hAt, 9, s.t38 ? 0xc98a1a : PH.site.c, true).forEach((o) => L.sites.add(o));
    });
  });
  tags.sort((a, b) => b.w - a.w);
  return { L, tags: tags.slice(0, 10) };
}
function esc(s) { return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
