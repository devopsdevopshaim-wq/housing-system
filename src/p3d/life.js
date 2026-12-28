// What makes the 3D street feel inhabited: parked cars, people on the pavements, head- and tail-lights,
// street lamps, drifting cloud shadows, swaying trees, gulls, sail boats, rain, and tower cranes on
// registered construction sites. Decoration only: nothing here claims to be a count of real people or cars.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "./real.js";

export const U = { time: { value: 0 }, wind: { value: 1 }, cloud: { value: 0.3 }, day: { value: 1 } };

/* ---- shader patches ---- */
const NOISE = `
float lfH(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float lfN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(lfH(i),lfH(i+vec2(1,0)),f.x), mix(lfH(i+vec2(0,1)),lfH(i+vec2(1,1)),f.x), f.y); }
float lfC(vec2 p){ return lfN(p)*.55 + lfN(p*2.1+7.)*.3 + lfN(p*4.3+3.)*.15; }`;
// soft shadows of passing clouds, in world space, so they glide over streets and roofs alike
export function cloudShadow(mat) {
  if (!mat || mat.userData.cloud) return; mat.userData.cloud = true;
  mat.onBeforeCompile = s => {
    s.uniforms.lfT = U.time; s.uniforms.lfK = U.cloud; s.uniforms.lfD = U.day;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 lfW;").replace("#include <project_vertex>", `#include <project_vertex>
      { vec4 lw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        lw = instanceMatrix * lw;
      #endif
      lfW = (modelMatrix * lw).xz; }`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 lfW; uniform float lfT, lfK, lfD;" + NOISE)
      .replace("#include <color_fragment>", `#include <color_fragment>
      { float c = lfC(lfW / 260. + vec2(lfT * .021, lfT * .008)); float e = .68 - lfK * .34; diffuseColor.rgb *= 1. - .34 * lfD * smoothstep(e - .09, e + .11, c); }`);
  };
  mat.customProgramCacheKey = () => "lf-cloud"; mat.needsUpdate = true;
}
export function sway(mat, k) {
  mat.onBeforeCompile = s => {
    s.uniforms.lfT = U.time; s.uniforms.lfWd = U.wind;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float lfT, lfWd;").replace("#include <begin_vertex>", `#include <begin_vertex>
      #ifdef USE_INSTANCING
      { float ph = instanceMatrix[3].x * .13 + instanceMatrix[3].z * .11; float a = max(0., position.y - 2.) * ${k.toFixed(3)} * lfWd;
        transformed.x += (sin(lfT * 1.3 + ph) + .4 * sin(lfT * 3.1 + ph * 2. + position.y)) * a;
        transformed.z += (cos(lfT * 1.1 + ph) + .3 * sin(lfT * 2.7 + ph + position.x)) * a * .7; }
      #endif`);
  };
  mat.customProgramCacheKey = () => "lf-sway" + k; mat.needsUpdate = true;
}

const paint = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
const box = (w, h, d, x, y, z, c) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return c == null ? g : paint(g, c); };
const UP = new THREE.Vector3(0, 1, 0);
function glowTex(stops) { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); stops.forEach(([o, a]) => r.addColorStop(o, `rgba(255,255,255,${a})`)); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }

/* a car with glass and wheels; +x is forward. The body takes the instance colour, the rest is dark paint */
export function carGeometry() {
  // side profiles, extruded across the car: a sloped body and a tapered cabin
  const prof = (pts, w, c, z = 0) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))), { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2 + z); g.deleteAttribute("uv"); return paint(g, c); };
  const parts = [prof([[-2.12, 0.32], [2.05, 0.32], [2.15, 0.52], [2.08, 0.74], [1.15, 0.9], [-1.7, 0.94], [-2.12, 0.86], [-2.18, 0.55]], 1.78, 0xffffff),
    prof([[-1.75, 0.92], [1.2, 0.88], [0.42, 1.38], [-1.15, 1.4]], 1.56, 0x18202a), prof([[-1.18, 1.39], [0.44, 1.37], [0.3, 1.45], [-1.02, 1.47]], 1.44, 0xffffff),
    prof([[-0.42, 0.93], [-0.32, 0.93], [-0.36, 1.4], [-0.46, 1.4]], 1.6, 0xffffff), prof([[2.1, 0.58], [2.17, 0.58], [2.1, 0.72], [2.03, 0.72]], 1.5, 0xf2efe4), prof([[-2.2, 0.62], [-2.14, 0.62], [-2.12, 0.8], [-2.18, 0.8]], 1.6, 0x7d1512)];
  for (const x of [-1.35, 1.35]) for (const z of [-0.82, 0.82]) { const w = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 8); w.rotateX(Math.PI / 2); w.translate(x, 0.32, z); parts.push(paint(w, 0x15171a)); }
  return mergeGeometries(parts.map(g => { g.deleteAttribute("uv"); return g.index ? g.toNonIndexed() : g; }));
}
export const CAR_COLORS = [0xf4f4f4, 0xf4f4f4, 0x23262d, 0x9ea4ad, 0x9ea4ad, 0x7a1f24, 0x2d4f8a, 0xd6d1c6, 0x4b4f55, 0x35506a, 0xb9bec6];

/* ---- the living layer over a real-data scene ---- */
export function build({ D, P, hAt, plot, lanes, along, cars, mobile, reduced, top }) {
  const G = new THREE.Group(), R = rng("life" + P.id), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), col = new THREE.Color();
  const inPlot = (x, z) => !P.listing && x > plot.x0 - 4 && x < plot.x1 + 4 && z > plot.z0 - 4 && z < plot.z1 + 4;
  // centre-line grid, to keep kerbs clear at junctions
  const cell = new Map(), key = (x, z) => Math.round(x / 12) + ":" + Math.round(z / 12);
  lanes.forEach((l, li) => l.seg.forEach(s => { for (let t = 0; t <= s[5]; t += 5) { const x = s[0] + (s[2] - s[0]) * t / (s[5] || 1), z = s[1] + (s[3] - s[1]) * t / (s[5] || 1), k = key(x, z); if (!cell.has(k)) cell.set(k, []); cell.get(k).push([x, z, li, l.w]); } }));
  const nearOther = (x, z, li, pad) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of cell.get(key(x + i * 12, z + j * 12)) || []) if (p[2] !== li && Math.hypot(p[0] - x, p[1] - z) < p[3] / 2 + pad) return true; return false; };
  const near = lanes.map((l, i) => ({ l, i })).filter(({ l }) => l.seg.some(s => Math.hypot(s[0], s[1]) < 480));

  /* parked cars */
  const PR = mobile ? 200 : 330, parked = [];
  near.forEach(({ l, i }) => { if (l.main) return; for (const side of [1, -1]) for (let s = 9; s < l.len - 9; s += 5.9) { if (R() < 0.34) continue; const [cx, cz, a] = along(l, s, side), dx = Math.cos(a), dz = -Math.sin(a), off = Math.max(l.w / 2 - 1, Math.min(l.w / 4, 2.2) + 2) - Math.min(l.w / 4, 2.2), x = cx - dz * off, z = cz + dx * off; if (Math.hypot(x, z) > PR || inPlot(x, z) || nearOther(x, z, i, 5)) continue; parked.push([x, z, a]); } });
  if (parked.length) {
    const pm = new THREE.InstancedMesh(carGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.4 }), parked.length);
    parked.forEach(([x, z, a], k) => { pm.setMatrixAt(k, m4.compose(v.set(x, hAt(x, z) + 0.02, z), q.setFromAxisAngle(UP, a + (R() - 0.5) * 0.05), one)); pm.setColorAt(k, col.set(CAR_COLORS[Math.floor(R() * CAR_COLORS.length)])); });
    pm.castShadow = pm.receiveShadow = true; G.add(pm);
  }

  /* people */
  const walkers = [], walkable = near.filter(({ l }) => l.seg.some(s => Math.hypot(s[0], s[1]) < 300)), NP = walkable.length ? (mobile ? 90 : 240) : 0;
  let people = null;
  if (NP) {
    const leg = z => box(0.17, 0.82, 0.16, 0, 0.41, z, 0x2f3440), torso = new THREE.CapsuleGeometry(0.21, 0.42, 3, 8); torso.translate(0, 1.13, 0); paint(torso, 0xffffff);
    const head = new THREE.SphereGeometry(0.13, 8, 6); head.translate(0, 1.62, 0); paint(head, 0xb98a68); const hair = new THREE.SphereGeometry(0.138, 8, 4, 0, 6.3, 0, 1.5); hair.translate(-0.015, 1.64, 0); paint(hair, 0x2a201a);
    people = new THREE.InstancedMesh(mergeGeometries([leg(-0.1), leg(0.1), torso, head, hair].map(g => g.toNonIndexed())), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), NP);
    const pc = [0xd8d3c8, 0x3a5a80, 0xa8433c, 0x4d6b52, 0xe3b04b, 0x20242c, 0x8c6f9e, 0xf0f0ee, 0x5f7f95];
    for (let k = 0; k < NP; k++) { const { l } = walkable[Math.floor(R() * walkable.length)], side = R() < 0.5 ? 1 : -1; walkers.push({ l, side, dir: R() < 0.5 ? 1 : -1, s: R() * l.len, v: 1 + R() * 0.6, o: l.w / 2 + 1.2 + R() * 1.3 - Math.min(l.w / 4, 2.2), h: 0.92 + R() * 0.16, p: R() * 6 }); people.setColorAt(k, col.set(pc[Math.floor(R() * pc.length)])); }
    people.castShadow = true; people.frustumCulled = false; G.add(people);
  }

  /* lights on the moving cars: the same instance matrices as the bodies */
  const lit = [];
  if (cars) {
    const L = [box(0.08, 0.16, 0.34, 2.16, 0.68, -0.62, 0xfff0d0), box(0.08, 0.16, 0.34, 2.16, 0.68, 0.62, 0xfff0d0), box(0.08, 0.14, 0.36, -2.16, 0.74, -0.62, 0xff2a18), box(0.08, 0.14, 0.36, -2.16, 0.74, 0.62, 0xff2a18)];
    const lm = new THREE.InstancedMesh(mergeGeometries(L), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), cars.count);
    const beam = new THREE.PlaneGeometry(13, 6); beam.rotateX(-Math.PI / 2); beam.translate(8, 0.16, 0);
    const bm = new THREE.InstancedMesh(beam, new THREE.MeshBasicMaterial({ map: glowTex([[0, 0.9], [0.4, 0.35], [1, 0]]), color: 0xffe2b0, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }), cars.count);
    [lm, bm].forEach(m => { m.instanceMatrix = cars.instanceMatrix; m.frustumCulled = false; m.visible = false; G.add(m); lit.push(m); });
  }

  /* street lamps */
  const lamps = []; near.forEach(({ l, i }) => { let side = 1; for (let s = 12; s < l.len - 6; s += 27) { side = -side; const [cx, cz, a] = along(l, s, side), dx = Math.cos(a), dz = -Math.sin(a), off = l.w / 2 + 0.7 - Math.min(l.w / 4, 2.2), x = cx - dz * off, z = cz + dx * off; if (Math.hypot(x, z) > (mobile ? 260 : 460) || inPlot(x, z) || nearOther(x, z, i, 1)) continue; lamps.push([x, z, a]); } });
  if (lamps.length) {
    const pole = new THREE.CylinderGeometry(0.06, 0.1, 7.2, 6); pole.translate(0, 3.6, 0); const arm = box(0.09, 0.09, 1.7, 0, 7.15, -0.8);
    const pm = new THREE.InstancedMesh(mergeGeometries([pole, arm]), new THREE.MeshStandardMaterial({ color: 0x55595f, roughness: 0.6, metalness: 0.5 }), lamps.length), hm = new THREE.InstancedMesh(box(0.26, 0.1, 0.7, 0, 7.06, -1.5), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false }), lamps.length);
    const pool = new THREE.PlaneGeometry(17, 17); pool.rotateX(-Math.PI / 2); pool.translate(0, 0.2, -2);
    const gm = new THREE.InstancedMesh(pool, new THREE.MeshBasicMaterial({ map: glowTex([[0, 0.85], [0.35, 0.4], [1, 0]]), color: 0xffb763, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }), lamps.length);
    // local −z must point back at the road: the kerb side is at +normal of the travel direction
    lamps.forEach(([x, z, a], k) => { m4.compose(v.set(x, hAt(x, z), z), q.setFromAxisAngle(UP, a), one); pm.setMatrixAt(k, m4); hm.setMatrixAt(k, m4); gm.setMatrixAt(k, m4); });
    pm.castShadow = true; hm.visible = gm.visible = false; G.add(pm, hm, gm); lit.push(hm, gm);
  }

  /* gulls */
  let birds = null; const flock = [];
  if (!reduced) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0.5, 0, 0, -0.35, 0, 0, 0, 0, 1.15, 0.5, 0, 0, 0, 0, -1.15, -0.35, 0, 0], 3)); g.computeVertexNormals();
    const bmat = new THREE.MeshBasicMaterial({ color: 0xf2f3f4, side: THREE.DoubleSide });
    bmat.onBeforeCompile = s => { s.uniforms.lfT = U.time; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float lfT;").replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.y += abs(position.z) * sin(lfT * 7. + float(gl_InstanceID) * 1.7) * .55;"); };
    birds = new THREE.InstancedMesh(g, bmat, 16); birds.frustumCulled = false; G.add(birds);
    for (let k = 0; k < 16; k++) flock.push({ f: k < 9 ? 0 : 1, r: 60 + R() * 26, a: R() * 0.7, y: R() * 9, w: 0.1 + R() * 0.01 });
  }

  /* sail boats: in OSM the water lies to the right of the coast line */
  const boats = [];
  (D.coast || []).forEach(p => { for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], L = Math.hypot(dx, dz); if (L < 12 || boats.length > 8 || R() < 0.55) continue; const o = 180 + R() * 420, x = p[i] - dz / L * o, z = p[i + 1] + dx / L * o; if (hAt(x, z) < (D.sea || 0) + 1.2) boats.push({ x, z, a: R() * 6.28, p: R() * 6 }); } });
  let bo = null;
  if (boats.length) {
    const hull = box(6.5, 0.9, 2, 0, 0.35, 0, 0xffffff), mast = box(0.12, 9, 0.12, 0.4, 5, 0, 0xd8d8d8), sail = new THREE.BufferGeometry(); sail.setAttribute("position", new THREE.Float32BufferAttribute([0.3, 1.4, 0, 0.3, 9.2, 0, -3, 1.4, 0.5, 0.6, 9, 0, 0.6, 1.4, 0, 3.2, 1.3, 0.3], 3)); sail.setAttribute("uv", new THREE.Float32BufferAttribute(new Array(12).fill(0), 2)); sail.computeVertexNormals(); paint(sail, 0xfbfaf4);
    bo = new THREE.InstancedMesh(mergeGeometries([hull.toNonIndexed(), mast.toNonIndexed(), sail]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }), boats.length); bo.frustumCulled = false; G.add(bo);
  }

  // a pavement-level viewpoint looking down the longest street near the centre
  let spot = null, best = 0; near.forEach(({ l }) => l.seg.forEach(g => { if (g[5] < 24) return; const m = Math.hypot((g[0] + g[2]) / 2, (g[1] + g[3]) / 2), sc = Math.min(l.len, 300) / (60 + m); if (sc <= best) return; best = sc; const dx = (g[2] - g[0]) / g[5], dz = (g[3] - g[1]) / g[5], o = 0.4; const x = g[0] - dz * o, z = g[1] + dx * o, tx = g[0] + dx * 45, tz = g[1] + dz * 45; spot = { x, z, y: hAt(x, z), tx, tz, ty: hAt(tx, tz) }; }));

  let night = 0; const cranes = [];
  const api = {
    group: G, spot, stats: { parked: parked.length, people: NP, lamps: lamps.length, boats: boats.length, cranes: 0 },
    setNight(n) { night = n; const on = n > 0.35; lit.forEach(m => { m.visible = on; }); if (people) people.count = Math.round(NP * (1 - 0.65 * n)); if (birds) birds.visible = n < 0.6; cranes.forEach(c => { c.userData.lamp.visible = on; }); },
    addCranes(sites) {
      sites.forEach(({ x, z, h }) => { const c = crane(h, R); c.position.set(x, hAt(x, z), z); c.userData.jib.rotation.y = R() * 6.28; G.add(c); cranes.push(c); }); api.stats.cranes = cranes.length; api.setNight(night);
    },
    update(dt, now) {
      const t = now / 1000; if (!reduced) U.time.value += dt;
      if (people && !reduced || people && !people.userData.set) {
        people.userData.set = true;
        for (let k = 0; k < people.count; k++) { const w = walkers[k]; w.s += w.v * w.dir * dt * w.side; const [cx, cz, a] = along(w.l, w.s, w.side), dx = Math.cos(a), dz = -Math.sin(a), x = cx - dz * w.o, z = cz + dx * w.o; m4.compose(v.set(x, hAt(x, z) + Math.abs(Math.sin(t * w.v * 4.4 + w.p)) * 0.05, z), q.setFromAxisAngle(UP, w.dir > 0 ? a : a + Math.PI), one.set(w.h, w.h, w.h)); people.setMatrixAt(k, m4); }
        one.set(1, 1, 1); people.instanceMatrix.needsUpdate = true;
      }
      if (birds && birds.visible) { flock.forEach((b, k) => { const an = t * b.w + b.a + b.f * 2.4, cx = b.f ? -70 : 30, cz = b.f ? 60 : -40, r = b.r + b.f * 40; m4.compose(v.set(cx + Math.cos(an) * r, top + 24 + b.f * 14 + b.y + Math.sin(t * 0.5 + k) * 2.5, cz + Math.sin(an) * r), q.setFromAxisAngle(UP, -an - Math.PI / 2), one); birds.setMatrixAt(k, m4); }); birds.instanceMatrix.needsUpdate = true; }
      if (bo) { boats.forEach((b, k) => { if (!reduced) { b.x += Math.cos(b.a) * dt * 0.9; b.z -= Math.sin(b.a) * dt * 0.9; b.a += dt * 0.004; } q.setFromAxisAngle(UP, b.a); m4.compose(v.set(b.x, (D.sea || 0) + 0.25 + Math.sin(t * 0.9 + b.p) * 0.16, b.z), q, one); bo.setMatrixAt(k, m4); }); bo.instanceMatrix.needsUpdate = true; }
      if (!reduced) cranes.forEach((c, k) => { c.userData.jib.rotation.y += dt * 0.05 * Math.sin(t * 0.07 + k * 1.9); c.userData.hook.position.x = 14 + 9 * Math.sin(t * 0.11 + k); c.userData.hook.scale.y = 0.5 + 0.35 * Math.sin(t * 0.17 + k * 2.3); c.userData.lamp.material.opacity = 0.35 + 0.65 * (Math.sin(t * 2.4 + k) > 0 ? 1 : 0); });
    }
  };
  return api;
}

/* tower crane, `h` metres to the jib */
function crane(h, R) {
  const c = new THREE.Group(), y = new THREE.MeshStandardMaterial({ color: R() < 0.7 ? 0xe2a51c : 0xc94a30, roughness: 0.6, metalness: 0.3 }), dark = new THREE.MeshStandardMaterial({ color: 0x5c6066, roughness: 0.8 });
  const bars = [], W = 0.8; for (const x of [-W, W]) for (const z of [-W, W]) bars.push(box(0.16, h, 0.16, x, h / 2, z));
  for (let k = 0; k < h - 2; k += 3) for (const s of [-1, 1]) { const a = box(0.09, 3.4, 0.09, 0, 0, 0); a.rotateZ(0.5 * (k / 3 % 2 ? 1 : -1)); a.translate(0, k + 1.5, s * W); bars.push(a); const b = box(0.09, 3.4, 0.09, 0, 0, 0); b.rotateX(0.5 * (k / 3 % 2 ? 1 : -1)); b.translate(s * W, k + 1.5, 0); bars.push(b); }
  const mast = new THREE.Mesh(mergeGeometries(bars), y); mast.castShadow = true;
  const jib = new THREE.Group(); jib.position.y = h; const jb = [box(34, 0.16, 0.16, 15, 0, -0.6), box(34, 0.16, 0.16, 15, 0, 0.6), box(33, 0.14, 0.14, 14.5, 1.3, 0), box(11, 0.4, 1.4, -6.5, 0, 0), box(0.4, 6, 0.4, 0, 3, 0)];
  for (let k = 0; k < 30; k += 2) { const d = box(0.09, 1.7, 0.09, 0, 0, 0); d.rotateZ(k % 4 ? 0.8 : -0.8); d.translate(k + 1, 0.65, 0.3); jb.push(d); }
  const tie = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), g = box(L, 0.08, 0.08, 0, 0, 0); g.rotateZ(Math.atan2(y1 - y0, x1 - x0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0); return g; }; jb.push(tie(0, 6, 22, 1.3), tie(0, 6, -11, 0.2));
  const jm = new THREE.Mesh(mergeGeometries(jb), y); jm.castShadow = true; const cw = new THREE.Mesh(box(2.4, 2.2, 1.5, -10.5, -0.9, 0), dark), cab = new THREE.Mesh(box(1.5, 1.7, 1.3, 1.4, -1, 1.1), dark);
  const hook = new THREE.Group(); hook.add(new THREE.Mesh(box(0.07, 20, 0.07, 0, -10, 0), dark), new THREE.Mesh(box(1.6, 0.9, 0.9, 0, -20.4, 0), y));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, toneMapped: false })); lamp.position.y = 6.4;
  jib.add(jm, cw, cab, hook, lamp); c.add(mast, jib); c.userData = { jib, hook, lamp }; return c;
}

/* rain: streaks in a box that follows the camera */
export function rain() {
  const N = 2600, p = new Float32Array(N * 6), e = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); p.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("e", new THREE.BufferAttribute(e, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.time, c: { value: new THREE.Vector3() }, a: { value: 0.3 } },
    vertexShader: "attribute float e; uniform float t; uniform vec3 c; varying float o; void main(){ vec3 B=vec3(120.,70.,120.); vec3 q=position*B; q.y-=t*62.; q=mod(q-c,B)-B*.5+c; q.y+=e*1.7; q.x+=e*.2; o=e; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }",
    fragmentShader: "uniform float a; varying float o; void main(){ gl_FragColor=vec4(.78,.84,.9,a*(1.-o*.7)); }" });
  const L = new THREE.LineSegments(g, m); L.frustumCulled = false; L.renderOrder = 9; return L;
}

/* ---- the real moment: clock and sun in Israel, weather at the point ---- */
export function nowIL() {
  const d = new Date(), o = {}; new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jerusalem", hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(d).forEach(p => { o[p.type] = +p.value; });
  const h = o.hour % 24 + o.minute / 60, tz = Math.round((Date.UTC(o.year, o.month - 1, o.day, o.hour % 24, o.minute) - Math.floor(d / 6e4) * 6e4) / 36e5), n = Math.floor((Date.UTC(o.year, o.month - 1, o.day) - Date.UTC(o.year, 0, 0)) / 864e5), B = 2 * Math.PI * (n - 81) / 364;
  const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  return { hour: h, dec: 23.45 * Math.sin(2 * Math.PI * (284 + n) / 365), noon: 12 - 34.85 / 15 + tz - eot / 60 };
}
const WMO = c => c === 0 ? "בהיר" : c <= 2 ? "מעונן חלקית" : c === 3 ? "מעונן" : c <= 48 ? "ערפל" : c <= 57 ? "טפטוף" : c <= 67 ? "גשם" : c <= 77 ? "שלג" : c <= 82 ? "ממטרים" : c <= 86 ? "שלג" : "סופת רעמים";
export async function weather(lat, lon) {
  const ctl = new AbortController(); setTimeout(() => ctl.abort(), 7000);
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${(+lat).toFixed(2)}&longitude=${(+lon).toFixed(2)}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation`, { signal: ctl.signal });
  if (!r.ok) throw new Error("wx"); const c = (await r.json()).current; if (!c || typeof c.temperature_2m !== "number") throw new Error("wx");
  return { t: Math.round(c.temperature_2m), txt: WMO(c.weather_code), cloud: (c.cloud_cover || 0) / 100, wind: c.wind_speed_10m || 0, rain: c.precipitation > 0 || (c.weather_code >= 51 && c.weather_code <= 67) || (c.weather_code >= 80 && c.weather_code <= 82) || c.weather_code >= 95, fog: c.weather_code === 45 || c.weather_code === 48 };
}
