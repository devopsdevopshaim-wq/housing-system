/* DiraFinder 3D · interactive new-build project viewer.
   One WebGL scene per project: the building(s) built floor by floor from data,
   every apartment a pickable volume, a procedural neighbourhood around it, a
   physically-based sky with the real sun path for Israel (32°N), and an
   HTML control layer: floor stack, filters, unit card, view-from-the-unit.
   Build: npm run build:p3d  →  assets/p3d/p3d.js */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Sky } from "three/addons/objects/Sky.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { PROJECTS } from "./projects.js";
import * as REAL from "./real.js";
import * as OSM from "./osmcore.js";
import * as PLANS from "./plans3d.js";
import * as LIFE from "./life.js";
import * as SOUND from "./sound.js";

const FH = 3.25, BAL = 1.5, LAT = 32 * Math.PI / 180;
const ST = { free: ["פנויה", "#14b47a"], hold: ["בשריון", "#f2a516"], sold: ["נמכרה", "#9aa1b8"] };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ils = n => "₪" + Math.round(n).toLocaleString("he-IL");
const MOBILE = matchMedia("(max-width: 820px)").matches;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ============================================================ data model */
function splits(n) { return n === 4 ? null : n === 3 ? [0.36, 0.3, 0.34] : n === 2 ? [0.5, 0.5] : [1]; }
function floorLayout(b, f) {
  let scale = 1, n = b.units;
  (b.setbacks || []).forEach(s => { if (f >= s.from) { scale = s.scale; n = s.units; } });
  const W = b.w * scale, D = b.d * scale, rects = [];
  if (n === 4) {
    const x1 = -W / 2 + 0.46 * W, z1 = 0;
    [[-W / 2, x1, -D / 2, z1], [x1, W / 2, -D / 2, z1], [x1, W / 2, z1, D / 2], [-W / 2, x1, z1, D / 2]].forEach(r => rects.push(r));
  } else {
    let x = -W / 2; splits(n).forEach(p => { rects.push([x, x + p * W, -D / 2, D / 2]); x += p * W; });
  }
  return { W, D, scale, n, rects: rects.map(([x0, x1, z0, z1]) => {
    const faces = [];
    if (Math.abs(z0 + D / 2) < 0.01) faces.push("N");
    if (Math.abs(z1 - D / 2) < 0.01) faces.push("S");
    if (Math.abs(x1 - W / 2) < 0.01) faces.push("E");
    if (Math.abs(x0 + W / 2) < 0.01) faces.push("W");
    return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, faces };
  }) };
}
const FN = { N: "צפון", S: "דרום", E: "מזרח", W: "מערב" }, FV = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
function dirLabel(f) {
  const o = ["N", "S"].filter(x => f.includes(x)).concat(["E", "W"].filter(x => f.includes(x)));
  if (o.length === 2 && ((o[0] === "N" || o[0] === "S") && (o[1] === "E" || o[1] === "W"))) return FN[o[0]] + "־" + FN[o[1]];
  if (o.length === 4) return "ארבעה כיווני אוויר";
  return o.map(x => FN[x]).join(" ו");
}
function buildUnits(P) {
  const R = rng(P.id), units = [];
  P.buildings.forEach((b, bi) => {
    b.layouts = [];
    let num = 0;
    for (let f = 1; f <= b.floors; f++) {
      const L = floorLayout(b, f); b.layouts[f] = L;
      const top = (b.setbacks || []).some(s => f >= s.from) && L.scale < 1;
      L.rects.forEach((r, q) => {
        num++;
        const sqm = Math.round(r.w * r.d * (L.n === 1 ? 0.8 : 0.72));
        const isTop = top && f === b.floors, mini = top && !isTop;
        const garden = !!b.garden && f === 1;
        const sea = P.sea === "west" && r.faces.includes("W");
        let rooms = sqm < 75 ? 3 : sqm < 105 ? 4 : sqm < 140 ? 5 : 6;
        if (isTop) rooms = Math.max(rooms, 5);
        const bal = garden ? 0 : Math.round(isTop || mini ? 30 + R() * 50 : 11 + R() * 5);
        const yard = garden ? Math.round(60 + R() * 50) : 0;
        let price = (sqm + bal * 0.35 + yard * 0.25) * P.ppm * (1 + 0.008 * (f - 1)) * (sea ? 1.09 : 1) * (isTop ? 1.12 : mini ? 1.06 : 1) * (0.97 + R() * 0.06);
        price = Math.round(price / 5000) * 5000;
        const p = R(), status = p < 0.33 ? "sold" : p < 0.45 ? "hold" : "free";
        let out = r.faces.reduce((a, k) => [a[0] + FV[k][0], a[1] + FV[k][1]], [0, 0]);
        if (!out[0] && !out[1]) out = r.faces.includes("W") && P.sea === "west" ? [-1, 0] : r.faces.includes("S") ? [0, 1] : FV[r.faces[0] || "S"];
        const ol = Math.hypot(out[0], out[1]); out = [out[0] / ol, out[1] / ol];
        units.push({
          id: P.id + "-" + (bi + 1) + "-" + num, num, b: bi, floor: f, q, rect: r, sqm, bal, yard, rooms, price, status, sea,
          type: isTop ? "פנטהאוז" : mini ? "מיני פנטהאוז" : garden ? "דירת גן" : "דירה",
          dir: dirLabel(r.faces), out
        });
      });
    }
  });
  return units;
}

/* ============================================================ textures */
function canvas(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; }
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.repeat.set(rep[0], rep[1]); return t; }
function facadeTex() {
  return tex(canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#eceef1"; g.fillRect(0, 0, w, h);                       // mullions + slab edge
    const gr = g.createLinearGradient(0, 18, 0, 200);
    gr.addColorStop(0, "#9cc3dc"); gr.addColorStop(0.55, "#5d88a8"); gr.addColorStop(1, "#3f6683");
    g.fillStyle = gr; g.fillRect(14, 18, w - 28, 184);                       // glass
    g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(14, 18, w - 28, 6);
    g.fillStyle = "#d9dde3"; g.fillRect(14, 202, w - 28, 40);                // spandrel
    g.fillStyle = "#c8ced6"; g.fillRect(w / 2 - 2, 18, 4, 184);
  }));
}
function litTex(cols, rows, seed, cell, glass) {
  const R = rng(seed);
  return tex(canvas(cols * cell, rows * cell, (g) => {
    g.fillStyle = "#000"; g.fillRect(0, 0, cols * cell, rows * cell);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const p = R(); if (p > 0.55) continue;
      const warm = p < 0.42; g.fillStyle = warm ? `hsl(${34 + R() * 12},90%,${58 + R() * 18}%)` : `hsl(205,40%,${45 + R() * 20}%)`;
      g.globalAlpha = 0.55 + R() * 0.45;
      g.fillRect(i * cell + glass[0] * cell, j * cell + glass[1] * cell, glass[2] * cell, glass[3] * cell);
    }
    g.globalAlpha = 1;
  }), [1 / cols, 1 / rows]);
}
function cityTex() {
  return tex(canvas(64, 64, (g) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#6f7f8e"; g.fillRect(17, 14, 30, 30);
    g.fillStyle = "#a9b3bc"; g.fillRect(17, 14, 30, 8);                      // rolling shutter box
    g.fillStyle = "#e9e6df"; g.fillRect(14, 44, 36, 3);
  }));
}
function roadTex() {
  return tex(canvas(128, 64, (g) => {
    g.fillStyle = "#4a4e57"; g.fillRect(0, 0, 128, 64);
    g.fillStyle = "#c9c7c0"; g.fillRect(0, 0, 128, 3); g.fillRect(0, 61, 128, 3);
    g.fillStyle = "#e9e7df"; g.fillRect(8, 31, 56, 2);
  }));
}
/* Box whose UVs tile one texture cell per `bay` metres and per `flo` metres; top/bottom map to the texture corner. */
function bayBox(w, h, d, bay, flo) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  for (let f = 0; f < 6; f++) {
    const su = f < 2 ? d / bay : f < 4 ? 0.02 : w / bay, sv = f < 2 || f > 3 ? h / flo : 0.02;
    for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); }
  }
  return g;
}

/* ============================================================ sun */
function sunDir(hour, season) {
  const N = season === "now" ? LIFE.nowIL() : null, dec = (N ? N.dec : { winter: -23.4, spring: 0, summer: 23.4 }[season]) * Math.PI / 180;
  // solar noon on the clock in Israel (34.8°E, equation of time; summer is on daylight-saving time)
  const H = (hour - (N ? N.noon : { winter: 11.65, spring: 11.82, summer: 12.7 }[season])) * 15 * Math.PI / 180;
  const el = Math.asin(Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(H));
  const A = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(LAT) - Math.tan(dec) * Math.cos(LAT));
  return { v: new THREE.Vector3(-Math.sin(A) * Math.cos(el), Math.sin(el), Math.cos(A) * Math.cos(el)).normalize(), el };
}

/* ============================================================ app */
const S = { P: null, units: [], sel: null, hover: null, floor: null, bld: 0, mode: "aerial", avail: true, pois: true, rot: !REDUCED, hour: 16.5, season: "spring", filt: null, rates: null, live: false, wx: null, play: false, snd: false };
let renderer, scene, camera, controls, sky, envSky, pmrem, envRT, sun, hemi, clock;
let composer, gtao, bloom, hdrEnv = null, facMats = null, waves = null, realD = null;
const DATA = {};
let life = null, rainFx = null, grade = null, dome = null;
let world, unitMeshes = [], overlays = [], labels = [], cars = null, carData = [], glassMat, cityMat, waterMat;
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
const OV = {};

function init() {
  const host = $("#p3Stage");
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.6 : 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, host.clientWidth / host.clientHeight, 0.5, 9000);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI / 2 - 0.03; controls.minDistance = 25; controls.maxDistance = 1100;
  controls.autoRotateSpeed = 0.45;
  controls.addEventListener("start", () => { idleAt = performance.now(); fly = null; if (S.street === 1) { S.street = 0; Object.assign(controls, AERIAL()); } controls.autoRotate = false; });
  pmrem = new THREE.PMREMGenerator(renderer);
  composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(host.clientWidth, host.clientHeight, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, camera));
  if (!MOBILE) { gtao = new GTAOPass(scene, camera, host.clientWidth, host.clientHeight); gtao.updateGtaoMaterial({ radius: 2.2, distanceExponent: 1.4, thickness: 2, scale: 1.1, samples: 12 }); gtao.blendIntensity = 0.85; composer.addPass(gtao);
    // see-through overlays (plan curtains, light pools) must not cast ambient occlusion
    const run = gtao.render.bind(gtao); gtao.render = (...a) => { const off = []; world && world.traverse(o => { if (o.visible && (o.userData.noAO || (o.material && o.material.transparent && !o.material.depthWrite))) { o.visible = false; off.push(o); } }); run(...a); off.forEach(o => { o.visible = true; }); };  }
  bloom = new UnrealBloomPass(new THREE.Vector2(host.clientWidth, host.clientHeight), 0, 0.5, 0.82); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, sat: { value: 1.2 }, con: { value: 1.1 }, tint: { value: new THREE.Vector3(1, 1, 1) } },
    vertexShader: "varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform sampler2D tDiffuse; uniform float sat, con; uniform vec3 tint; varying vec2 u; void main(){ vec3 c=texture2D(tDiffuse,u).rgb*tint; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=clamp(c,0.,1.); vec3 k=c*c*(3.-2.*c); c=mix(c,k,con-1.); vec2 d=u-.5; c*=1.-dot(d,d)*.32; gl_FragColor=vec4(c,1.); }" });
  composer.addPass(grade);
  new HDRLoader().load("assets/p3d/hdri/sky_1k.hdr", t => { t.mapping = THREE.EquirectangularReflectionMapping; hdrEnv = pmrem.fromEquirectangular(t).texture; t.dispose(); setTime(); }, undefined, () => {});
  facMats = REAL.facadeMaterials();

  sky = new Sky(); sky.scale.setScalar(8000); scene.add(sky);
  envSky = new Sky(); envSky.scale.setScalar(8000);
  [sky, envSky].forEach(s => { const u = s.material.uniforms; u.turbidity.value = 3.2; u.rayleigh.value = 1.25; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82; });
  if (sky.material.uniforms.cloudCoverage) { sky.material.uniforms.cloudCoverage.value = 0.32; sky.material.uniforms.cloudDensity.value = 0.35; envSky.material.uniforms.cloudCoverage.value = 0; }
  // dusk and night dome: fades in over the analytic sky, which goes black below the horizon
  dome = new THREE.Mesh(new THREE.SphereGeometry(3900, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, fog: false, uniforms: { hz: { value: new THREE.Color() }, sd: { value: new THREE.Vector3() }, a: { value: 0 }, gl: { value: 0 }, st: { value: 1 } },
    vertexShader: "varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 d; uniform vec3 hz, sd; uniform float a, gl, st; float h(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); } void main(){ vec3 n=normalize(d); float y=max(n.y,0.); vec3 c=mix(hz,vec3(.012,.024,.07),smoothstep(0.,.5,y)); float s=pow(max(dot(normalize(n.xz+1e-4),normalize(sd.xz+1e-4)),0.),2.5); c+=gl*(vec3(1.1,.42,.14)*exp(-y*7.)*(.25+s)+vec3(.35,.14,.3)*exp(-y*3.)*.35); vec3 g=floor(n*230.); float r=h(g); c+=st*step(.9985,r)*smoothstep(.06,.3,y)*(1.-smoothstep(.1,.5,length(fract(n*230.)-.5)))*.9; float m=.92*exp(-y*16.)*(1.-a); gl_FragColor=vec4(mix(c,hz,m/(m+a+1e-4)*step(a,.999)),a+m); }" })); dome.renderOrder = -1; scene.add(dome);
  hemi = new THREE.HemisphereLight(0xd8e6ff, 0xbca98a, 0.7); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff1dc, 2.6); sun.castShadow = true;
  sun.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -240, right: 240, top: 240, bottom: -240, near: 10, far: 2000 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.5;
  scene.add(sun, sun.target);
  scene.fog = new THREE.Fog(0xcdd8e6, 1100, 4200);

  glassMat = new THREE.MeshStandardMaterial({ map: facadeTex(), emissiveMap: litTex(12, 6, "glass", 64, [0.06, 0.07, 0.88, 0.72]), emissive: 0xffe2b0, emissiveIntensity: 0, metalness: 0.35, roughness: 0.16, envMapIntensity: 1.15 });
  cityMat = new THREE.MeshStandardMaterial({ map: cityTex(), emissiveMap: litTex(16, 16, "city", 32, [0.27, 0.22, 0.47, 0.47]), emissive: 0xffd49a, emissiveIntensity: 0, vertexColors: true, roughness: 0.85, envMapIntensity: 0.6 });
  waterMat = new THREE.MeshStandardMaterial({ color: 0x1f6d96, roughness: 0.06, metalness: 0.25, envMapIntensity: 1.3 });
  Object.entries(ST).forEach(([k, v]) => OV[k] = new THREE.MeshBasicMaterial({ color: v[1], transparent: true, opacity: 0.42, depthWrite: false }));
  OV.sel = new THREE.MeshBasicMaterial({ color: 0x6a5cf5, transparent: true, opacity: 0.78, depthWrite: false });
  OV.hover = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42, depthWrite: false });
  OV.match = new THREE.MeshBasicMaterial({ color: 0x4f74ff, transparent: true, opacity: 0.62, depthWrite: false });
  OV.floor = new THREE.MeshBasicMaterial({ color: 0x6a5cf5, transparent: true, opacity: 0.35, depthWrite: false });

  clock = new THREE.Clock();
  addEventListener("resize", resize);
  const el = renderer.domElement; let down = null;
  el.addEventListener("pointermove", e => { setPtr(e); hoverPick(e); });
  el.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
  el.addEventListener("pointerup", e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) { setPtr(e); const u = pick(); if (u) selectUnit(u, true); } down = null; });
  el.addEventListener("pointerleave", () => { setHover(null); });
  renderer.setAnimationLoop(loop);
}
function resize() { const h = $("#p3Stage"); camera.aspect = h.clientWidth / h.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(h.clientWidth, h.clientHeight); composer.setSize(h.clientWidth, h.clientHeight); }
function setPtr(e) { const r = renderer.domElement.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); }
function pick() { if (S.mode !== "aerial") return null; ray.setFromCamera(ptr, camera); const h = ray.intersectObjects(unitMeshes, false)[0]; return h ? h.object.userData.u : null; }

/* ---------------------------------------------------------- world */
function bbox(P) {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  P.buildings.forEach(b => { x0 = Math.min(x0, b.x - b.w / 2); x1 = Math.max(x1, b.x + b.w / 2); z0 = Math.min(z0, b.z - b.d / 2); z1 = Math.max(z1, b.z + b.d / 2); });
  const m = 26; return { x0: x0 - m, x1: x1 + m, z0: z0 - m, z1: z1 + m };
}
function buildWorld(P) {
  if (world) { scene.remove(world); world.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  world = new THREE.Group(); scene.add(world);
  unitMeshes = []; overlays = []; carData = []; occluders = [];
  const R = rng(P.id + "city"), bb = bbox(P), seaX = P.sea === "west" ? P.seaX : -1e9;
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, envMapIntensity: 0.4 });
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  waves = null; hAt = () => 0; life = null; cars = null;
  if (realD && realD.id === P.id) buildReal(P, realD, bb, R, col); else {
  const gx0 = P.sea === "west" ? seaX + 52 : -3000;                            // no ground under the sea: avoids z-fighting at distance
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000 - gx0, 6000), mat(0xcdc7b8)); ground.rotation.x = -Math.PI / 2; ground.position.x = (3000 + gx0) / 2; ground.receiveShadow = true; world.add(ground);
  if (P.sea === "west") {
    const water = new THREE.Mesh(new THREE.PlaneGeometry(4000, 6000), waterMat); water.rotation.x = -Math.PI / 2; water.position.set(seaX - 2000, 0, 0); world.add(water);
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(52, 6000), mat(0xe8d6ad)); sand.rotation.x = -Math.PI / 2; sand.position.set(seaX + 26, 0, 0); sand.receiveShadow = true; world.add(sand);
  }
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(bb.x1 - bb.x0, bb.z1 - bb.z0), mat(0xefebe2)); plaza.rotation.x = -Math.PI / 2; plaza.position.set((bb.x0 + bb.x1) / 2, 0.06, (bb.z0 + bb.z1) / 2); plaza.receiveShadow = true; world.add(plaza);

  /* blocks, roads, trees */
  const PITCH = 86, BLK = 72, N = 7, boxes = [], roads = [], parks = [], trees = [];
  const hit = (x0, x1, z0, z1, m = 0) => !(x1 < bb.x0 - m || x0 > bb.x1 + m || z1 < bb.z0 - m || z0 > bb.z1 + m);
  const pal = [[0.93, 0.92, 0.9], [0.92, 0.88, 0.8], [0.86, 0.84, 0.8], [0.82, 0.84, 0.87], [0.9, 0.83, 0.74], [0.8, 0.78, 0.74], [0.95, 0.94, 0.92]];
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
    const cx = i * PITCH, cz = j * PITCH, x0 = cx - BLK / 2, x1 = cx + BLK / 2, z0 = cz - BLK / 2, z1 = cz + BLK / 2;
    // roads: east and south edge of each block
    const rx = cx + PITCH / 2, rz = cz + PITCH / 2;
    if (rx > seaX + 60 && !hit(rx - 7, rx + 7, cz - PITCH / 2, cz + PITCH / 2, -2)) roads.push([rx, cz, 14, PITCH, 1]);
    if (cx - PITCH / 2 > seaX + 60 && !hit(cx - PITCH / 2, cx + PITCH / 2, rz - 7, rz + 7, -2)) roads.push([cx, rz, PITCH, 14, 0]);
    if (x0 < seaX + 64 || hit(x0, x1, z0, z1)) continue;
    const dist = Math.hypot(cx, cz);
    if (R() < 0.08 || P.pois.some(p => p.i === "♣" && Math.hypot(p.x - cx, p.z - cz) < 60)) { parks.push([cx, cz]); for (let k = 0; k < 26; k++) trees.push([x0 + 4 + R() * (BLK - 8), z0 + 4 + R() * (BLK - 8), 0.9 + R() * 0.7]); continue; }
    const lots = [[x0 + 2, cx - 1, z0 + 2, cz - 1], [cx + 1, x1 - 2, z0 + 2, cz - 1], [x0 + 2, cx - 1, cz + 1, z1 - 2], [cx + 1, x1 - 2, cz + 1, z1 - 2]];
    lots.forEach(([a, b2, c, d]) => {
      if (R() < 0.12) { trees.push([(a + b2) / 2, (c + d) / 2, 1.2]); return; }
      const w = 14 + R() * ((b2 - a) - 18), dd = 12 + R() * ((d - c) - 16);
      const tower = dist > 220 && R() < 0.07;
      const fl = tower ? 14 + Math.floor(R() * 14) : 3 + Math.floor(R() * (dist < 200 ? 6 : 8));
      const h = fl * 3 + (R() < 0.3 ? 2.5 : 0);
      boxes.push([(a + b2) / 2 + (R() - 0.5) * 3, (c + d) / 2 + (R() - 0.5) * 3, w, h, dd, pal[Math.floor(R() * pal.length)]]);
    });
  }
  // merged city
  const geos = boxes.map(([x, z, w, h, d, c]) => {
    const g = bayBox(w, h, d, 3.4, 3); g.translate(x, h / 2, z);
    const col = new Float32Array(g.attributes.position.count * 3); for (let k = 0; k < col.length; k += 3) { col[k] = c[0]; col[k + 1] = c[1]; col[k + 2] = c[2]; }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); return g;
  });
  if (geos.length) { const city = new THREE.Mesh(mergeGeometries(geos), cityMat); city.castShadow = city.receiveShadow = true; world.add(city); }
  // roof boilers (Israeli rooftops)
  const boil = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, 1.2, 1), mat(0x8d949c), boxes.length * 3); let bi = 0;
  boxes.forEach(([x, z, w, h, d]) => { for (let k = 0; k < 3; k++) if (R() < 0.7) { m4.makeTranslation(x + (R() - 0.5) * w * 0.7, h + 0.6, z + (R() - 0.5) * d * 0.7); boil.setMatrixAt(bi++, m4); } });
  boil.count = bi; boil.castShadow = true; world.add(boil);
  // roads
  const rt = roadTex(), rgeos = roads.map(([x, z, w, d, vert]) => { const g = new THREE.PlaneGeometry(vert ? d : w, vert ? w : d); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * (vert ? d : w) / 26); g.rotateX(-Math.PI / 2); if (vert) g.rotateY(Math.PI / 2); g.translate(x, 0.08, z); return g; });
  if (rgeos.length) { const rm = new THREE.Mesh(mergeGeometries(rgeos), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.9, envMapIntensity: 0.3 })); rm.receiveShadow = true; world.add(rm); }
  if (P.sea === "west") { const pr = new THREE.Mesh(new THREE.PlaneGeometry(16, 6000), mat(0xcfc6b5)); pr.rotation.x = -Math.PI / 2; pr.position.set(seaX + 58, 0.07, 0); world.add(pr); }
  parks.forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(BLK, BLK), mat(0x9dbb76)); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.07, z); p.receiveShadow = true; world.add(p); });
  // street trees
  roads.forEach(([x, z, w, d, vert]) => { const L = vert ? d : w; for (let s = -L / 2 + 6; s < L / 2 - 6; s += 15) for (const side of [-1, 1]) if (R() < 0.5 && Math.hypot(x, z) < 560) trees.push(vert ? [x + side * 8.5, z + s, 0.8 + R() * 0.4] : [x + s, z + side * 8.5, 0.8 + R() * 0.4]); });
  // project landscaping
  for (let k = 0; k < 30; k++) { const t = R(), side = Math.floor(R() * 4), x = side < 2 ? bb.x0 + 5 + t * (bb.x1 - bb.x0 - 10) : side === 2 ? bb.x0 + 5 : bb.x1 - 5, z = side < 2 ? (side ? bb.z1 - 5 : bb.z0 + 5) : bb.z0 + 5 + t * (bb.z1 - bb.z0 - 10); trees.push([x, z, 1 + R() * 0.3]); }
  const canopy = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), trees.length);
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.25, 1, 5), mat(0x6e5a44), trees.length);
  trees.forEach(([x, z, s], k) => {
    const r = 2.4 * s; m4.compose(new THREE.Vector3(x, 2.6 * s + r * 0.7, z), new THREE.Quaternion(), new THREE.Vector3(r, r * 1.05, r)); canopy.setMatrixAt(k, m4);
    canopy.setColorAt(k, col.setHSL(0.24 + R() * 0.08, 0.38 + R() * 0.2, 0.3 + R() * 0.1));
    m4.compose(new THREE.Vector3(x, 1.4 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, 2.8 * s, s)); trunk.setMatrixAt(k, m4);
  });
  canopy.castShadow = trunk.castShadow = true; world.add(canopy, trunk);
  // cars on the long roads that don't cross the plot
  const lanes = [];
  for (let j = -N; j <= N; j++) { const z = j * PITCH + PITCH / 2; if (z < bb.z0 - 8 || z > bb.z1 + 8) lanes.push(["x", z]); const x = j * PITCH + PITCH / 2; if ((x < bb.x0 - 8 || x > bb.x1 + 8) && x > seaX + 60) lanes.push(["z", x]); }
  const NC = MOBILE ? 50 : 90;
  cars = new THREE.InstancedMesh(new THREE.BoxGeometry(4.3, 1.45, 1.9), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.4 }), NC);
  const cc = [0xf4f4f4, 0x23262d, 0x9ea4ad, 0x7a1f24, 0x2d4f8a, 0xd6d1c6, 0x4b4f55];
  for (let k = 0; k < NC; k++) { const L = lanes[Math.floor(R() * lanes.length)], dir = R() < 0.5 ? 1 : -1; const lo = L[0] === "x" ? Math.max(-600, seaX + 70) : -600; carData.push({ ax: L[0], c: L[1] + dir * 3, lo, s: lo + R() * (600 - lo), v: dir * (9 + R() * 7) }); cars.setColorAt(k, col.set(cc[Math.floor(R() * cc.length)])); }
  cars.castShadow = true; world.add(cars);
  }
  /* the project */
  if (P.pool && !(realD && realD.id === P.id)) {
    const deck = new THREE.Mesh(new THREE.PlaneGeometry(P.pool.w + 10, P.pool.d + 8), mat(0xdccaa8)); deck.rotation.x = -Math.PI / 2; deck.position.set(P.pool.x, 0.1, P.pool.z); deck.receiveShadow = true; world.add(deck);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(P.pool.w, P.pool.d), new THREE.MeshStandardMaterial({ color: 0x3fb8dc, roughness: 0.05, metalness: 0.1, emissive: 0x0b4f66, emissiveIntensity: 0.4 })); pool.rotation.x = -Math.PI / 2; pool.position.set(P.pool.x, 0.14, P.pool.z); world.add(pool);
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(56, 16), mat(0x8fb86a)); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0.09, 30); lawn.receiveShadow = true; world.add(lawn);
  } else if (P.pool) {
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(P.pool.w, P.pool.d), new THREE.MeshStandardMaterial({ color: 0x3fb8dc, roughness: 0.05, metalness: 0.1, emissive: 0x0b4f66, emissiveIntensity: 0.4 })); pool.rotation.x = -Math.PI / 2; pool.position.set(P.pool.x, 0.08, P.pool.z); world.add(pool);
  }
  P.buildings.forEach((b, bi) => buildTower(P, b, bi));
  occluders = unitMeshes.concat(occluders);
  // labels
  $("#p3Labels").innerHTML = "";
  labels = [];
  P.pois.forEach(p => addLabel('<span class="i">' + esc(p.i) + "</span><b>" + esc(p.n) + "</b><small>" + esc(p.d) + "</small>", new THREE.Vector3(p.x, hAt(p.x, p.z) + 6, p.z), "poi"));
  P.buildings.forEach(b => { if (P.buildings.length > 1) addLabel("<b>" + esc(b.label) + "</b>", new THREE.Vector3(b.x, b.lobby + b.floors * FH + 8, b.z), "bld"); });
}
let hAt = () => 0, occluders = [], roads = [];
function buildReal(P, D, bb, R, col) {
  const T = REAL.terrain(D, bb); hAt = T.hAt;
  const gtex = REAL.groundMap(D, P, bb, T.E, MOBILE ? 2048 : 4096);
  const ground = new THREE.Mesh(T.geo, new THREE.MeshStandardMaterial({ map: gtex, roughness: 0.93, envMapIntensity: 0.45, emissiveMap: gtex, emissive: 0xffc27a, emissiveIntensity: 0 }));
  ground.userData.street = true;
  // planar UVs: the terrain's x/z map straight onto the painted ground
  const pos = T.geo.attributes.position, uv = T.geo.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / T.E + 0.5, 1 - (pos.getZ(i) / T.E + 0.5));
  ground.receiveShadow = true; world.add(ground);
  let lo = 1e9; for (const h of D.terrain.h) lo = Math.min(lo, h);
  const w = REAL.water(D);
  if (w) { world.add(w); waves = w.userData.waves; }
  // beyond the 1.8 km data square: a neutral apron that fades into the haze
  const apron = new THREE.Mesh(new THREE.RingGeometry(T.E * 0.5, 9000, 4, 1, Math.PI / 4), new THREE.MeshStandardMaterial({ color: 0xbfb7a3, roughness: 1 })); apron.rotation.x = -Math.PI / 2; apron.scale.set(Math.SQRT2, Math.SQRT2, 1); apron.position.y = w ? Math.max(lo, D.sea) - 1 : lo - 1; world.add(apron);
  const bm = REAL.buildings(D, hAt, facMats, bb); bm.forEach(m => world.add(m));
  occluders = bm.filter(m => !m.isInstancedMesh).concat([ground]);
  const veg = REAL.vegetation(D, P, hAt, bb, MOBILE); veg.forEach(m => world.add(m)); LIFE.sway(veg[0].material, 0.02); LIFE.sway(veg[2].material, 0.022);
  LIFE.cloudShadow(ground.material); Object.values(facMats).forEach(LIFE.cloudShadow); bm.forEach(m => { if (!m.isInstancedMesh) LIFE.cloudShadow(m.material); });
  // traffic on the real street network
  const L = roads = REAL.lanes(D, bb), NC = L.length ? (MOBILE ? 60 : 120) : 0;
  if (NC) {
    cars = new THREE.InstancedMesh(LIFE.carGeometry(), new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.3, metalness: 0.4 }), NC); cars.frustumCulled = false;
    const cc = LIFE.CAR_COLORS;
    const tot = L.reduce((a, l) => a + l.len * (l.main ? 2 : 1), 0);
    for (let k = 0; k < NC; k++) { let r = R() * tot, lane = L[0]; for (const l of L) { r -= l.len * (l.main ? 2 : 1); if (r <= 0) { lane = l; break; } } const side = R() < 0.5 ? 1 : -1; carData.push({ lane, side, s: R() * lane.len, v: side * (lane.main ? 11 + R() * 6 : 6 + R() * 5) }); cars.setColorAt(k, col.set(cc[Math.floor(R() * cc.length)])); }
    cars.castShadow = true; world.add(cars);
  }
  const top = P.listing ? 34 : Math.max(...P.buildings.map(b => b.lobby + b.floors * FH));
  life = LIFE.build({ D, P, hAt, plot: bb, lanes: L, along: REAL.along, cars, mobile: MOBILE, reduced: REDUCED, top }); world.add(life.group);
}
function buildTower(P, b, bi) {
  const slabMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.6, envMapIntensity: 0.6 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xc7e6f2, transparent: true, opacity: 0.26, roughness: 0.04, metalness: 0.2, depthWrite: false });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd2, roughness: 0.75 });
  const lobbyMat = new THREE.MeshStandardMaterial({ color: 0x1f2f3f, roughness: 0.12, metalness: 0.6, emissive: 0xffd8a0, emissiveIntensity: 0 });
  const G = new THREE.Group(); G.position.set(b.x, 0, b.z); world.add(G);
  const lobby = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.9, b.lobby - 0.3, b.d * 0.9), lobbyMat); lobby.position.y = (b.lobby - 0.3) / 2; lobby.castShadow = lobby.receiveShadow = true; G.add(lobby); lobby.userData.night = true;
  const corners = []; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(1.4, b.lobby, 1.4), stoneMat); c.position.set(sx * (b.w / 2 - 0.7), b.lobby / 2, sz * (b.d / 2 - 0.7)); c.castShadow = true; corners.push(c); });
  G.add(...corners);
  if (b.garden) { const gd = new THREE.Mesh(new THREE.PlaneGeometry(b.w + 18, b.d + 16), new THREE.MeshStandardMaterial({ color: 0x92ba6c, roughness: 0.95 })); gd.rotation.x = -Math.PI / 2; gd.position.y = 0.1; gd.receiveShadow = true; G.add(gd); }
  const slabs = [], rails = [];
  let prev = null;
  for (let f = 1; f <= b.floors; f++) {
    const L = b.layouts[f], base = b.lobby + (f - 1) * FH;
    const sw = Math.max(L.W, prev ? prev.W : 0), sd = Math.max(L.D, prev ? prev.D : 0);
    const sg = new THREE.BoxGeometry(sw + 2 * BAL, 0.32, sd + 2 * BAL); sg.translate(0, base + 0.16, 0); slabs.push(sg);
    const rh = f === 1 && b.garden ? 0 : 1.05;
    if (rh) { [[sw + 2 * BAL, rh, 0.06, 0, -(sd / 2 + BAL)], [sw + 2 * BAL, rh, 0.06, 0, sd / 2 + BAL], [0.06, rh, sd + 2 * BAL, -(sw / 2 + BAL), 0], [0.06, rh, sd + 2 * BAL, sw / 2 + BAL, 0]].forEach(([w, h, d, x, z]) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, base + 0.32 + h / 2, z); rails.push(g); }); }
    L.rects.forEach((r, q) => {
      const u = S.units.find(x => x.b === bi && x.floor === f && x.q === q);
      const h = FH - 0.36, g = bayBox(r.w - 0.16, h, r.d - 0.16, 1.7, h);
      const m = new THREE.Mesh(g, glassMat); m.position.set(r.x, base + 0.32 + h / 2, r.z); m.castShadow = m.receiveShadow = true;
      m.userData.u = u; u.mesh = m; u.world = new THREE.Vector3(b.x + r.x, base + 0.32 + h / 2, b.z + r.z); u.base = base;
      const o = new THREE.Mesh(g, OV[u.status]); o.position.copy(m.position); o.scale.setScalar(1.015); o.renderOrder = 3; o.visible = false; u.ov = o;
      G.add(m, o); unitMeshes.push(m); overlays.push(o);
    });
    prev = L;
  }
  const top = b.layouts[b.floors], tb = b.lobby + b.floors * FH;
  const roof = new THREE.BoxGeometry(top.W + 2 * BAL, 0.4, top.D + 2 * BAL); roof.translate(0, tb + 0.2, 0); slabs.push(roof);
  const sm = new THREE.Mesh(mergeGeometries(slabs), slabMat); sm.castShadow = sm.receiveShadow = true; G.add(sm);
  if (rails.length) { const rm = new THREE.Mesh(mergeGeometries(rails), railMat); rm.renderOrder = 1; G.add(rm); }
  const core = new THREE.Mesh(new THREE.BoxGeometry(top.W * 0.34, 4.2, top.D * 0.34), stoneMat); core.position.y = tb + 2.5; core.castShadow = true; G.add(core);
  const crown = new THREE.Mesh(new THREE.BoxGeometry(top.W * 0.5, 0.5, top.D * 0.5), slabMat); crown.position.y = tb + 4.85; G.add(crown);
  b.top = tb;
}
function addLabel(html, pos, cls) { const d = document.createElement("div"); d.className = "p3-lbl " + cls; d.innerHTML = html; $("#p3Labels").appendChild(d); labels.push({ d, pos, cls }); }

/* ---------------------------------------------------------- light & time */
const fogDay = new THREE.Color(0.58, 0.68, 0.8), fogDusk = new THREE.Color(0.5, 0.33, 0.29);
let envTimer = 0, envAt = 0, liveTimer = 0;
/* the real moment: Israel clock, today's sun, and the weather at the point */
function goLive(on) {
  S.live = on; clearInterval(liveTimer); $("#p3Now").setAttribute("aria-pressed", on);
  if (!on) { paintNow(); return; }
  S.play = false; $("#p3Play").setAttribute("aria-pressed", false);
  const tick = () => { S.season = "now"; S.hour = LIFE.nowIL().hour; $("#p3Time").value = S.hour; setTime(); paintNow(); };
  $$("#p3Season button").forEach(x => x.setAttribute("aria-pressed", false)); tick(); liveTimer = setInterval(tick, 30000);
}
function stopLive() { if (S.live) { goLive(false); if (S.season === "now") { const d = LIFE.nowIL().dec; S.season = d > 12 ? "summer" : d < -12 ? "winter" : "spring"; $$("#p3Season button").forEach(x => x.setAttribute("aria-pressed", x.dataset.s === S.season)); } } }
function paintNow() { $("#p3Now span").textContent = "עכשיו" + (S.wx ? " " + S.wx.t + "°" : ""); $("#p3Now").title = S.wx ? "השעה, השמש ומזג האוויר כרגע: " + S.wx.txt + ", " + S.wx.t + "° · Open-Meteo" : "השעה והשמש כרגע בישראל"; $("#p3Wx").textContent = S.live && S.wx ? S.wx.txt : ""; }
function loadWx(lat, lon) { S.wx = null; paintNow(); LIFE.weather(lat, lon).then(w => { S.wx = w; paintNow(); if (S.live) setTime(); }).catch(() => {}); }
function startMoment(lat, lon) { const n = LIFE.nowIL(); if (!S.booted) { S.booted = true; if (sunDir(n.hour, "now").el > 0.03) goLive(true); } loadWx(lat, lon); }
function setTime() {
  const { v, el } = sunDir(S.hour, S.season), day = THREE.MathUtils.smoothstep(el, -0.08, 0.12), dusk = 1 - THREE.MathUtils.smoothstep(Math.abs(el - 0.06), 0, 0.22);
  [sky, envSky].forEach(s => s.material.uniforms.sunPosition.value.copy(v));
  sun.position.copy(v).multiplyScalar(900); sun.target.position.set(0, 0, 0);
  const cc = S.wx && S.live ? S.wx.cloud : 0.3, wet = !!(S.wx && S.live && S.wx.rain); sun.intensity = 3.1 * day * (1 - 0.6 * dusk) * (1 - 0.72 * Math.max(0, cc - 0.35) / 0.65); sun.color.setHSL(0.075, 0.8 * dusk + 0.2, 0.62 + 0.28 * (1 - dusk));
  hemi.intensity = 1.5 - 0.75 * day; hemi.color.setHSL(0.61, 0.32, 0.42 + 0.43 * day); hemi.groundColor.setHSL(0.09, 0.3, 0.14 + 0.45 * day);
  renderer.toneMappingExposure = 0.62 - 0.19 * day - 0.07 * Math.max(0, Math.sin(el) - 0.4) * day;
  grade.uniforms.con.value = 1 + 0.28 * day; grade.uniforms.sat.value = 1.12 + 0.22 * day * (1 - dusk);
  const night = 1 - day;
  LIFE.U.day.value = day * (cc > 0.85 ? 0.25 : 1); LIFE.U.cloud.value = Math.min(cc, 0.8); LIFE.U.wind.value = S.wx && S.live ? 0.5 + Math.min(2.2, S.wx.wind / 14) : 1;
  if (sky.material.uniforms.cloudCoverage) sky.material.uniforms.cloudCoverage.value = 0.12 + 0.68 * cc;
  if (life) life.setNight(night);
  if (wet && !rainFx) { rainFx = LIFE.rain(); scene.add(rainFx); } if (rainFx) rainFx.visible = wet && S.mode !== "tour";
  SOUND.set({ night, rain: wet, sea: !!waves, wind: S.wx && S.live ? S.wx.wind : 9 });
  glassMat.emissiveIntensity = night * 1.6; cityMat.emissiveIntensity = night * 1.3;
  if (facMats) Object.values(facMats).forEach(m => m.emissiveIntensity = night * m.userData.night);
  if (bloom) { bloom.strength = 0.06 + 0.5 * night * night; bloom.threshold = 0.95 - 0.42 * night * night; }
  world && world.traverse(o => { if (o.userData.night) o.material.emissiveIntensity = night * 0.9; if (o.userData.street) o.material.emissiveIntensity = night * 0.14; });
  scene.fog.color.setRGB(0.05, 0.062, 0.105).lerp(fogDay, day).lerp(fogDusk, dusk * 0.75 * day);
  { const u = dome.material.uniforms; u.a.value = 1 - THREE.MathUtils.smoothstep(el, -0.05, 0.1); u.gl.value = (1 - THREE.MathUtils.smoothstep(-el, 0.02, 0.24)) * 0.75; u.st.value = THREE.MathUtils.smoothstep(-el, 0.06, 0.2); u.hz.value.copy(scene.fog.color); u.sd.value.copy(v); dome.visible = true; }
  $("#p3Clock").textContent = String(Math.floor(S.hour)).padStart(2, "0") + ":" + String(Math.round((S.hour % 1) * 60) % 60).padStart(2, "0");
  const sunTxt = el < -0.02 ? "לילה" : el < 0.12 ? (S.hour < 12 ? "זריחה" : "שקיעה") : "גובה השמש " + Math.round(el * 180 / Math.PI) + "°";
  $("#p3SunTxt").textContent = sunTxt;
  // daylight: a real captured sky (Poly Haven HDRI) for reflections and ambient; dusk/night: the analytic sky
  if (hdrEnv && el > 0.2) { clearTimeout(envTimer); scene.environment = hdrEnv; scene.environmentIntensity = 0.5 + 0.12 * Math.min(1, el / 0.8); return; }
  scene.environmentIntensity = 1 - 0.68 * day;
  clearTimeout(envTimer); if (S.play && performance.now() - envAt < 450) return; envTimer = setTimeout(() => { envAt = performance.now(); if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envSky, 0, 0.1, 9000); scene.environment = envRT.texture; }, 60);
}

/* ---------------------------------------------------------- camera */
let fly = null, idleAt = performance.now(), frame = 0;
const occRay = new THREE.Raycaster(), tmp = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
// a spot on a real road from which the building can actually be seen; dense blocks hide it from most angles
function streetView(sb) {
  const fs = sb.faces.length ? sb.faces : [{ mx: 0, mz: 0, nx: 0, nz: 1 }], look0 = Math.max(4, sb.aBot + 1);
  let best = null; const rc = new THREE.Raycaster(), d = new THREE.Vector3();
  const seen = (x, z, f) => { const eye = new THREE.Vector3(x, hAt(x, z) + 1.8, z), look = new THREE.Vector3(f.mx, look0, f.mz); d.subVectors(look, eye); const len = d.length(); rc.set(eye, d.normalize()); rc.far = len - 1.5; return { eye, look: new THREE.Vector3(f.mx, eye.y + (look0 - eye.y) * 0.55, f.mz), open: !rc.intersectObjects(occluders, false).length, len }; };
  const cand = []; roads.forEach(l => l.seg.forEach(g => { const n = Math.max(1, Math.round(g[5] / 9)); for (let i = 0; i <= n; i++) { const x = g[0] + (g[2] - g[0]) * i / n, z = g[1] + (g[3] - g[1]) * i / n; fs.forEach(f => { const dx = x - f.mx, dz = z - f.mz, r = Math.hypot(dx, dz); if (r < 12 || r > 110) return; const c = (dx * f.nx + dz * f.nz) / r; if (c > 0.3) cand.push({ x, z, f, s: Math.abs(r - 52) + (1 - c) * 26 }); }); } }));
  cand.sort((p, q) => p.s - q.s);
  for (const c of cand.slice(0, 60)) { const v = seen(c.x, c.z, c.f); if (v.open) return v; best = best || v; }
  if (best) return best;
  const f = fs[0], v = seen(f.mx + f.nx * 30, f.mz + f.nz * 30, f); return v;
}
const AERIAL = () => ({ enableZoom: true, enablePan: true, rotateSpeed: 1, minDistance: LM ? 12 : 25, maxDistance: LM ? 520 : realD ? 720 : 1100, maxPolarAngle: Math.PI / 2 - 0.03, minPolarAngle: 0 });
// street level: the orbit limits forbid looking up, so standing on the pavement uses look-around controls instead
function standAt(eye, look) {
  const near = eye.clone().add(new THREE.Vector3().subVectors(look, eye).normalize().multiplyScalar(0.6));
  flyTo(eye, near, 1.8, () => { S.street = 2; Object.assign(controls, { enableZoom: false, enablePan: false, rotateSpeed: -0.35, minDistance: 0.3, maxDistance: 0.8, minPolarAngle: 0.2 }); });
  S.street = 1; controls.maxPolarAngle = Math.PI * 0.86; controls.minDistance = 0.3;
}
function flyTo(pos, tgt, dur = 1.6, done) { if (S.street) { S.street = 0; Object.assign(controls, AERIAL()); } if (REDUCED) dur = 0.01; fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: tgt, s: performance.now(), d: dur * 1000, done }; controls.autoRotate = false; }
function home(dur) {
  if (LM) return listingHome(dur);
  let P = S.P, h = Math.max(...P.buildings.map(b => b.lobby + b.floors * FH)), span = Math.max(...P.buildings.map(b => Math.hypot(b.x, b.z) + b.w)), r = Math.max(170, h * 2.3, span * 3.2);
  const az = P.sea === "west" ? 0.55 : 0.9; if (camera.aspect < 1) r *= 1.15 / Math.max(0.45, camera.aspect) * 0.75;                                // from the south-east: sea and sunset behind the building
  if (realD) { r = Math.max(250, h * 2.6, span * 3.4); let az2 = az; if (P.sea === "west") { az2 = Math.PI - 0.5; r = Math.max(r, h * 4); } if (camera.aspect < 1) r *= 1.25; r = Math.min(r, 640); flyTo(new THREE.Vector3(Math.cos(az2) * r, Math.max(150, h * 1.25 + 60), Math.sin(az2) * r), new THREE.Vector3(0, h * 0.35, 0), dur); return; }
  flyTo(new THREE.Vector3(Math.cos(az) * r, h * 0.55 + 34, Math.sin(az) * r), new THREE.Vector3(0, h * 0.4, 0), dur);
}
let playAt = 0, qT = 0, qN = 0, qL = 0;
// keep it moving on weak GPUs: drop resolution, then ambient occlusion
function quality(now) {
  if (document.hidden || fly || S.hq) { qT = now; qN = 0; return; }
  if (++qN < 45) return; const ms = (now - qT) / qN; qT = now; qN = 0;
  if (ms < 42 || ms > 900 || qL >= 3) return; qL++;
  if (qL === 2 && gtao) { gtao.enabled = false; return; }
  const pr = Math.max(0.8, renderer.getPixelRatio() * 0.75); renderer.setPixelRatio(pr); composer.setPixelRatio(pr);
}
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), now = performance.now();
  if (fly) {
    const k = Math.min(1, (now - fly.s) / fly.d), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    camera.position.lerpVectors(fly.p0, fly.p1, e); controls.target.lerpVectors(fly.t0, fly.t1, e);
    if (k >= 1) { const d = fly.done; fly = null; d && d(); }
  }
  if (S.mode === "aerial" && S.rot && !S.street && !fly && !S.sel && now - idleAt > 9000) controls.autoRotate = true;
  controls.update(); dome.position.copy(camera.position);
  if (cars) { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), qz = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2), sc = new THREE.Vector3(1, 1, 1);
    carData.forEach((c, k) => { if (c.lane) { c.s += c.v * dt; const [x, z, a] = REAL.along(c.lane, c.s, c.side); m4.compose(tmp.set(x, hAt(x, z), z), q.setFromAxisAngle(UP, a), sc); cars.setMatrixAt(k, m4); return; } c.s += c.v * dt; if (c.s > 600) c.s = c.lo; if (c.s < c.lo) c.s = 600; const p = c.ax === "x" ? new THREE.Vector3(c.s, 0.9, c.c) : new THREE.Vector3(c.c, 0.9, c.s); m4.compose(p, c.ax === "x" ? q : qz, sc); cars.setMatrixAt(k, m4); }); cars.instanceMatrix.needsUpdate = true; }
  if (sky.material.uniforms.time) sky.material.uniforms.time.value += dt;
  if (life) life.update(dt, now);
  if (LM && LM.planG && (frame & 15) === 0) { const hi = camera.position.y > 45; if (hi !== LM.ribOn) { LM.ribOn = hi; Object.values(LM.planG).forEach(g => g.traverse(o => { if (o.userData.ribbon) o.visible = hi; })); } }
  if (rainFx && rainFx.visible) rainFx.material.uniforms.c.value.copy(camera.position);
  if (S.play) { S.hour = (S.hour + dt * 0.9) % 24; if (now - playAt > 70) { playAt = now; $("#p3Time").value = S.hour; setTime(); } }
  quality(now);
  if (LM && LM.sb && LM.sb.aptMesh) LM.sb.aptMesh.userData.pulse.emissiveIntensity = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(now / 520));
  if (waves) { waves.offset.x += dt * 0.004; waves.offset.y += dt * 0.0025; }
  composer.render(dt);
  const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight, v = new THREE.Vector3();
  const occ = (frame++ % 12) === 0;
  labels.forEach(L => {
    v.copy(L.pos).project(camera); const on = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 && (L.cls !== "poi" || S.pois) && S.mode === "aerial";
    L.d.style.display = on ? "" : "none"; if (!on) return;
    L.d.style.transform = `translate(${(v.x + 1) / 2 * w}px,${(1 - v.y) / 2 * h}px)`;
    if (occ && L.cls === "poi") { const d = L.pos.distanceTo(camera.position); occRay.set(camera.position, tmp.copy(L.pos).sub(camera.position).normalize()); occRay.far = d; L.d.classList.toggle("hid", occRay.intersectObjects(occluders, false).length > 0); }
  });
  const dir = new THREE.Vector3().subVectors(controls.target, camera.position); $("#p3Needle").style.transform = `rotate(${-Math.atan2(dir.x, -dir.z) * 180 / Math.PI}deg)`;
}

/* ---------------------------------------------------------- overlays & selection */
function paintOverlays() {
  S.units.forEach(u => {
    let m = null;
    if (S.sel === u) m = OV.sel;
    else if (S.hover === u) m = OV.hover;
    else if (S.filt) m = S.filt(u) ? OV.match : null;
    else if (S.floor && S.floor[0] === u.b && S.floor[1] === u.floor) m = OV[u.status];
    else if (S.avail) m = OV[u.status];
    u.ov.visible = !!m && S.mode === "aerial"; if (m) u.ov.material = m;
  });
}
function setHover(u) { if (S.hover === u) return; S.hover = u; paintOverlays(); const t = $("#p3Tip"); if (!u) { t.hidden = true; renderer.domElement.style.cursor = ""; return; } renderer.domElement.style.cursor = "pointer"; t.hidden = false; t.innerHTML = tipHtml(u); }
function hoverPick(e) { if (MOBILE) return; const u = pick(); setHover(u); if (u) { const t = $("#p3Tip"); t.style.left = e.clientX + "px"; t.style.top = e.clientY + "px"; } }
function tipHtml(u) { return '<b>' + u.type + " " + u.rooms + " חד׳ · קומה " + u.floor + "</b><span>" + u.sqm + " מ״ר · " + u.dir + "</span><span class='st' style='--c:" + ST[u.status][1] + "'>" + ST[u.status][0] + (u.status !== "sold" ? " · " + ils(u.price) : "") + "</span>"; }

function selectUnit(u, fromScene) {
  if (S.mode !== "aerial") exitView(true);
  S.sel = u; S.floor = [u.b, u.floor]; S.bld = u.b; paintOverlays(); paintStack(); paintCard(); setHash();
  const o = new THREE.Vector3(u.out[0], 0, u.out[1]), d = 70 + u.rect.w;
  flyTo(u.world.clone().add(o.multiplyScalar(d)).add(new THREE.Vector3(0, 22, 0)), u.world.clone(), fromScene ? 1.2 : 1.6);
}
function selectFloor(bi, f) {
  S.floor = [bi, f]; S.sel = null; S.bld = bi; paintOverlays(); paintStack(); paintCard(); showTab("floor");
  const b = S.P.buildings[bi], y = b.lobby + (f - 0.5) * FH, cur = new THREE.Vector3().subVectors(camera.position, controls.target).setY(0).normalize();
  const r = Math.max(b.w, b.d) * 3.2 + 40; flyTo(new THREE.Vector3(b.x + cur.x * r, y + 26, b.z + cur.z * r), new THREE.Vector3(b.x, y, b.z), 1.2);
}
function clearSel() { S.sel = null; paintOverlays(); paintCard(); paintStack(); setHash(); }

/* ---------------------------------------------------------- view from the unit */
let saved = null;
function enterView(u) {
  const b = S.P.buildings[u.b], o = new THREE.Vector3(u.out[0], 0, u.out[1]);
  const half = Math.abs(u.out[0]) * u.rect.w / 2 + Math.abs(u.out[1]) * u.rect.d / 2;
  const eye = u.world.clone().add(o.clone().multiplyScalar(half + BAL * 0.7)); eye.y = u.base + 0.32 + 1.6;
  saved = { p: camera.position.clone(), t: controls.target.clone() };
  S.mode = "view"; paintOverlays(); document.body.classList.add("p3-viewing");
  $("#p3ViewTxt").innerHTML = "<b>הנוף מקומה " + u.floor + "</b> · כיוון " + u.dir + " · גובה " + Math.round(eye.y) + " מ׳ · גררו כדי להסתכל סביב";
  flyTo(eye, eye.clone().add(o.clone().multiplyScalar(0.6)).add(new THREE.Vector3(0, -0.05, 0)), 1.8, () => {
    Object.assign(controls, { enableZoom: false, enablePan: false, rotateSpeed: -0.35, minDistance: 0.3, maxDistance: 0.8, maxPolarAngle: Math.PI * 0.86, minPolarAngle: 0.2 });
  });
}
function exitView(instant) {
  if (S.mode !== "view") return;
  S.mode = "aerial"; document.body.classList.remove("p3-viewing");
  Object.assign(controls, AERIAL());
  paintOverlays();
  if (saved && !instant) flyTo(saved.p, saved.t, 1.4);
}

/* ============================================================ UI */
function money(u) {
  if (!S.rates) return "";
  const m = S.rates.mortgage || {}, boi = S.rates.boi || {};
  const r = ((boi.prime - 0.57) + m.kalatz + m.v5tz) / 3 / 100 / 12, n = 300, loan = u.price * 0.75;
  if (!(r > 0)) return "";
  const pmt = loan * r / (1 - Math.pow(1 + r, -n));
  return '<div class="p3-pay"><b>' + ils(pmt) + '</b><span>החזר חודשי משוער · 75% מימון, 25 שנה, ריבית ממוצעת ' + (r * 1200).toFixed(2) + '% לפי בנק ישראל (' + esc(m.month || "") + ")</span></div>";
}
function planSvg(u) {
  let W = u.rect.w, D = u.rect.d; if (D > W) [W, D] = [D, W];
  const sc = 280 / W, w = W * sc, h = D * sc, front = h * 0.46, bal = u.bal ? 22 : 0, rooms = [];
  const k = w * 0.34;
  rooms.push([0, 0, w - k, front, "סלון ופינת אוכל"], [w - k, 0, k, front, "מטבח"]);
  const beds = u.rooms - 1, bath = w * 0.17, bw = (w - bath) / (beds + 0.3);
  let x = 0; for (let i = 0; i < beds; i++) { const ww = i === 0 ? bw * 1.3 : bw; rooms.push([x, front, ww, h - front, i === 0 ? "הורים" : i === beds - 1 ? "ממ״ד" : "חדר " + (i + 1)]); x += ww; }
  rooms.push([w - bath, front, bath, (h - front) / 2, "רחצה"], [w - bath, front + (h - front) / 2, bath, (h - front) / 2, "שירותים"]);
  const f = 11;
  return '<svg class="p3-plan" viewBox="-8 -8 ' + (w + 16) + " " + (h + bal + 30) + '" role="img" aria-label="תוכנית סכמטית">' +
    rooms.map(r => '<rect x="' + r[0] + '" y="' + (bal + r[1]) + '" width="' + r[2] + '" height="' + r[3] + '"/><text x="' + (r[0] + r[2] / 2) + '" y="' + (bal + r[1] + r[3] / 2 + 4) + '" font-size="' + f + '">' + r[4] + "</text>").join("") +
    (bal ? '<rect class="bal" x="' + w * 0.08 + '" y="0" width="' + w * 0.84 + '" height="' + (bal - 3) + '"/><text x="' + w / 2 + '" y="' + (bal / 2 + 3) + '" font-size="10">מרפסת ' + u.bal + " מ״ר</text>" : "") +
    '<text class="cap" x="' + w / 2 + '" y="' + (h + bal + 18) + '" font-size="10">חזית: ' + esc(u.dir) + " · תוכנית סכמטית להמחשה</text></svg>";
}
function paintCard() {
  const c = $("#p3Card"), u = S.sel;
  if (!u) { c.hidden = true; return; }
  c.hidden = false;
  const b = S.P.buildings[u.b], ppm = Math.round(u.price / u.sqm);
  c.innerHTML = '<button class="p3-x" type="button" aria-label="סגירה" id="p3CardX">×</button>' +
    '<p class="p3-eyebrow">' + esc(S.P.name) + (S.P.buildings.length > 1 ? " · " + esc(b.label) : "") + " · דירה " + u.num + "</p>" +
    "<h2>" + u.type + " " + u.rooms + " חדרים</h2>" +
    '<p class="p3-st" style="--c:' + ST[u.status][1] + '">' + ST[u.status][0] + "</p>" +
    '<dl class="p3-facts"><div><dt>קומה</dt><dd>' + u.floor + "/" + b.floors + "</dd></div><div><dt>שטח</dt><dd>" + u.sqm + " מ״ר</dd></div><div><dt>" + (u.yard ? "חצר" : "מרפסת") + "</dt><dd>" + (u.yard || u.bal) + " מ״ר</dd></div><div><dt>כיווני אוויר</dt><dd>" + esc(u.dir) + "</dd></div></dl>" +
    (u.status === "sold" ? '<p class="p3-note">הדירה נמכרה. אפשר לבקש דירות דומות שעדיין פנויות.</p>' :
      '<div class="p3-price"><b>' + ils(u.price) + "</b><span>" + ils(ppm) + " למ״ר" + (u.sea ? " · כולל נוף לים" : "") + "</span></div>" + money(u)) +
    planSvg(u) +
    '<div class="p3-actions"><button class="p3-btn" type="button" id="p3View">◉ הנוף מהדירה</button>' +
    '<button class="p3-btn ghost" type="button" id="p3Lead">' + (u.status === "sold" ? "דירות דומות" : "אני רוצה פרטים") + "</button></div>" +
    '<div id="p3LeadBox"></div>';
  $("#p3CardX").onclick = clearSel;
  $("#p3View").onclick = () => enterView(u);
  $("#p3Lead").onclick = () => leadForm(u);
}
function inbox() { return (window.DF_INBOX && window.DF_INBOX.whatsapp) || ""; }
function leadForm(u) {
  const box = $("#p3LeadBox");
  box.innerHTML = '<form class="p3-lead" id="p3LeadF"><input name="n" required placeholder="שם" autocomplete="name"><input name="p" required type="tel" placeholder="טלפון" autocomplete="tel"><button class="p3-btn">שליחה בוואטסאפ</button></form>' +
    (inbox() ? "" : '<p class="p3-note">זה פרויקט הדגמה, ולכן ההודעה תיפתח בוואטסאפ בלי נמען. בפרויקט אמיתי היא תגיע ישר לנציג המכירות.</p>');
  $("#p3LeadF").onsubmit = e => {
    e.preventDefault(); const f = e.target;
    const msg = "שלום, אני " + f.n.value + " (" + f.p.value + "). מתעניין/ת ב" + S.P.name + ", " + S.P.city + ": " + u.type + " " + u.rooms + " חד׳, קומה " + u.floor + ", דירה " + u.num + (u.status === "sold" ? " (נמכרה, אשמח לדומות)" : ", " + ils(u.price)) + ".";
    open("https://wa.me/" + (inbox() ? inbox().replace(/\D/g, "").replace(/^0/, "972") : "") + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  };
}

/* floor stack: the building as a column of floors, coloured by availability */
function paintStack() {
  const P = S.P, b = P.buildings[S.bld], el = $("#p3Stack");
  let h = P.buildings.length > 1 ? '<div class="p3-bsel">' + P.buildings.map((x, i) => '<button type="button" data-b="' + i + '" aria-pressed="' + (i === S.bld) + '">' + esc(x.label.replace("בניין ", "")) + "</button>").join("") + "</div>" : "";
  h += '<ol class="p3-floors" aria-label="קומות">';
  for (let f = b.floors; f >= 1; f--) {
    const us = S.units.filter(u => u.b === S.bld && u.floor === f), free = us.filter(u => u.status === "free").length;
    const on = S.floor && S.floor[0] === S.bld && S.floor[1] === f;
    h += '<li><button type="button" data-f="' + f + '" aria-pressed="' + on + '" title="קומה ' + f + ": " + free + " פנויות מתוך " + us.length + '"><span class="n">' + f + '</span><span class="seg">' + us.map(u => '<i style="--c:' + ST[u.status][1] + '" class="' + (S.sel === u ? "on" : "") + '"></i>').join("") + "</span></button></li>";
  }
  el.innerHTML = h + '</ol><p class="p3-lobby">לובי</p>';
  $$("[data-f]", el).forEach(x => {
    x.onclick = () => selectFloor(S.bld, +x.dataset.f);
    x.onmouseenter = () => { if (S.sel || S.filt) return; const keep = S.floor; S.floor = [S.bld, +x.dataset.f]; paintOverlays(); S.floor = keep; };
    x.onmouseleave = () => paintOverlays();
  });
  $$("[data-b]", el).forEach(x => x.onclick = () => { S.bld = +x.dataset.b; paintStack(); const bb = P.buildings[S.bld]; flyTo(new THREE.Vector3(bb.x + 90, bb.top * 0.7 + 30, bb.z + 120), new THREE.Vector3(bb.x, bb.top * 0.45, bb.z), 1.2); });
}

/* side panel */
const TABS = [["ov", "סקירה"], ["units", "דירות"], ["floor", "קומה"], ["loc", "מיקום"], ["spec", "מפרט"]];
function showTab(t) { $$("#p3Tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.t === t)); $$(".p3-pane").forEach(p => p.hidden = p.dataset.t !== t); if (t === "floor") paintFloorPane(); if (MOBILE) document.body.classList.add("p3-sheet-open"); }
function paintPanel() {
  const P = S.P, U = S.units, free = U.filter(u => u.status === "free"), minP = Math.min(...free.map(u => u.price));
  const floors = Math.max(...P.buildings.map(b => b.floors));
  $("#p3Name").textContent = P.name; $("#p3Tag").textContent = P.tag + " · " + P.hood + ", " + P.city;
  $("#p3Tabs").innerHTML = TABS.map(([k, l]) => '<button type="button" role="tab" data-t="' + k + '">' + l + "</button>").join("");
  $$("#p3Tabs button").forEach(b => b.onclick = () => showTab(b.dataset.t));
  const rooms = [...new Set(U.map(u => u.rooms))].sort();
  $("#p3Panes").innerHTML =
    '<section class="p3-pane" data-t="ov"><p class="p3-phase">' + esc(P.stage) + "</p><p>" + esc(P.about) + "</p>" +
      '<div class="p3-kpis"><div><b>' + U.length + "</b><span>דירות</span></div><div><b>" + free.length + "</b><span>פנויות</span></div><div><b>" + floors + "</b><span>קומות</span></div><div><b>" + (free.length ? ils(minP).replace("₪", "₪‏") : "—") + "</b><span>החל מ־</span></div></div>" +
      '<div class="p3-legend">' + Object.values(ST).map(v => '<span style="--c:' + v[1] + '">' + v[0] + "</span>").join("") + "</div>" +
      '<p class="p3-hint">לחיצה על דירה בבניין פותחת את הפרטים שלה. לחיצה על קומה בעמודה מציגה את תוכנית הקומה.</p>' +
      '<div class="p3-mix">' + rooms.map(r => { const a = U.filter(u => u.rooms === r), f = a.filter(u => u.status === "free"); return '<button type="button" data-rooms="' + r + '"><b>' + r + " חד׳</b><span>" + f.length + " פנויות" + (f.length ? " · מ־" + ils(Math.min(...f.map(u => u.price))) : "") + "</span></button>"; }).join("") + "</div>" +
      '<p class="p3-disc">פרויקט הדגמה: הבניין, הדירות, המחירים והזמינות בדויים. המיקום, השכונה, מסלול השמש וריביות המשכנתא אמיתיים.</p></section>' +
    '<section class="p3-pane" data-t="units" hidden><form id="p3F" class="p3-filter">' +
      '<fieldset><legend>חדרים</legend>' + rooms.map(r => '<label><input type="checkbox" name="r" value="' + r + '"><span>' + r + "</span></label>").join("") + "</fieldset>" +
      '<label class="rng"><span>תקציב עד <output id="p3Bo"></output></span><input type="range" name="b" min="' + Math.floor(Math.min(...U.map(u => u.price)) / 1e5) + '" max="' + Math.ceil(Math.max(...U.map(u => u.price)) / 1e5) + '" step="1"></label>' +
      '<label class="rng"><span>מקומה <output id="p3Fo"></output></span><input type="range" name="f" min="1" max="' + floors + '" value="1"></label>' +
      '<label class="chk"><input type="checkbox" name="free" checked> רק דירות פנויות</label>' +
      (P.sea ? '<label class="chk"><input type="checkbox" name="sea"> נוף לים</label>' : "") +
      '</form><p class="p3-count" id="p3Count"></p><ol class="p3-list" id="p3List"></ol></section>' +
    '<section class="p3-pane" data-t="floor" hidden id="p3FloorPane"></section>' +
    '<section class="p3-pane" data-t="loc" hidden><iframe class="p3-map" title="מפה" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=' + (P.lon - 0.012) + "%2C" + (P.lat - 0.008) + "%2C" + (P.lon + 0.012) + "%2C" + (P.lat + 0.008) + "&layer=mapnik&marker=" + P.lat + "%2C" + P.lon + '"></iframe>' +
      '<ul class="p3-pois">' + P.pois.map(p => '<li><span class="i">' + esc(p.i) + "</span>" + (p.c && p.c !== p.n ? "<small>" + esc(p.c) + "</small> " : "") + esc(p.n) + "<b>" + esc(p.d) + "</b></li>").join("") + "</ul>" +
      (realD ? '<p class="p3-hint">הסביבה בסצנה בנויה מנתונים אמיתיים: כל בניין, רחוב, פארק וחוף מ־OpenStreetMap, והתבליט מנתוני גובה לוויניים. המרחקים נמדדו בקו אווירי. בניינים שלא סומן להם גובה במפה קיבלו גובה משוער לפי מספר הקומות או הסוג. הבניין של הפרויקט עצמו הוא הדמיה.</p><p class="p3-attr">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · תבליט: AWS Terrain Tiles · שמיים: <a href="https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky" target="_blank" rel="noopener">Poly Haven</a> (CC0)</p>'
        : '<p class="p3-hint">השכונה והמיקום אמיתיים. הבניינים מסביב בסצנה הם המחשה ולא מיפוי מדויק של הרחוב.</p>') +
      '<a class="p3-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + P.lat + "," + P.lon + '">פתיחה ב־Google Maps ←</a></section>' +
    '<section class="p3-pane" data-t="spec" hidden><dl class="p3-spec">' + P.spec.map(s => "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>").join("") + "</dl>" +
      '<h4>בפרויקט</h4><ul class="p3-amen">' + P.amen.map(a => "<li>" + esc(a) + "</li>").join("") + "</ul>" +
      '<p class="p3-hint">לפני חתימה בפרויקט חדש: לבדוק ליווי בנקאי וערבות חוק מכר, היתר בנייה, ומפרט טכני מצורף לחוזה.</p><a class="p3-link" href="landing.html#guide">המדריך לקניית דירה מקבלן ←</a></section>';
  $$("[data-rooms]").forEach(b => b.onclick = () => { showTab("units"); $$('#p3F [name=r]').forEach(c => c.checked = +c.value === +b.dataset.rooms); applyFilter(); });
  const F = $("#p3F"); F.b.value = F.b.max; F.addEventListener("input", applyFilter); applyFilter(true);
}
function applyFilter(quiet) {
  const F = $("#p3F"), rs = $$("[name=r]:checked", F).map(c => +c.value), max = +F.b.value * 1e5, mf = +F.f.value, fr = F.free.checked, sea = F.sea && F.sea.checked;
  $("#p3Bo").textContent = ils(max); $("#p3Fo").textContent = mf;
  const fn = u => (!rs.length || rs.includes(u.rooms)) && u.price <= max && u.floor >= mf && (!fr || u.status === "free") && (!sea || u.sea);
  const list = S.units.filter(fn).sort((a, b) => a.price - b.price);
  const active = rs.length || max < +F.b.max * 1e5 || mf > 1 || sea;
  S.filt = active && !quiet ? fn : null;
  if (!quiet) { S.sel = null; paintCard(); }
  paintOverlays();
  $("#p3Count").textContent = list.length + " דירות מתאימות" + (S.filt ? " · מסומנות בכחול בבניין" : "");
  $("#p3List").innerHTML = list.slice(0, 60).map(u => '<li><button type="button" data-u="' + u.id + '"><span class="d" style="--c:' + ST[u.status][1] + '"></span><b>' + u.rooms + " חד׳ · קומה " + u.floor + "</b><span>" + u.sqm + " מ״ר · " + esc(u.dir) + "</span><em>" + ils(u.price) + "</em></button></li>").join("");
  $$("#p3List [data-u]").forEach(b => b.onclick = () => selectUnit(S.units.find(u => u.id === b.dataset.u)));
}
function paintFloorPane() {
  const el = $("#p3FloorPane"); if (!el) return;
  if (!S.floor) { el.innerHTML = '<p class="p3-hint">בחרו קומה בעמודת הקומות, או לחצו על דירה בבניין.</p>'; return; }
  const [bi, f] = S.floor, b = S.P.buildings[bi], L = b.layouts[f], us = S.units.filter(u => u.b === bi && u.floor === f);
  const pad = 14, sc = 250 / Math.max(L.W, L.D), w = L.W * sc, h = L.D * sc;
  const svg = '<svg class="p3-plate" viewBox="' + (-w / 2 - pad) + " " + (-h / 2 - pad - 16) + " " + (w + 2 * pad) + " " + (h + 2 * pad + 22) + '">' +
    '<rect class="bal" x="' + (-w / 2 - 7) + '" y="' + (-h / 2 - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="3"/>' +
    us.map(u => { const r = u.rect; return '<g data-u="' + u.id + '" class="' + (S.sel === u ? "on" : "") + '"><rect x="' + ((r.x - r.w / 2) * sc + 1) + '" y="' + ((r.z - r.d / 2) * sc + 1) + '" width="' + (r.w * sc - 2) + '" height="' + (r.d * sc - 2) + '" style="--c:' + ST[u.status][1] + '"/><text x="' + r.x * sc + '" y="' + (r.z * sc - 3) + '">' + u.rooms + " חד׳</text><text class='s' x='" + r.x * sc + "' y='" + (r.z * sc + 12) + "'>" + u.sqm + " מ״ר</text></g>"; }).join("") +
    '<rect class="core" x="' + (-w * 0.12) + '" y="' + (-h * 0.12) + '" width="' + w * 0.24 + '" height="' + h * 0.24 + '"/>' +
    '<g class="north" transform="translate(' + (w / 2 + 2) + "," + (-h / 2 - 12) + ')"><path d="M0 -7 L4 4 L0 2 L-4 4Z"/><text y="-9">צ</text></g></svg>';
  el.innerHTML = '<div class="p3-fhead"><button type="button" data-step="1" aria-label="קומה למעלה">▲</button><h3>' + (S.P.buildings.length > 1 ? esc(b.label) + " · " : "") + "קומה " + f + '</h3><button type="button" data-step="-1" aria-label="קומה למטה">▼</button></div>' + svg +
    '<ul class="p3-funits">' + us.map(u => '<li><button type="button" data-u="' + u.id + '"><span class="d" style="--c:' + ST[u.status][1] + '"></span><b>דירה ' + u.num + " · " + u.rooms + " חד׳</b><span>" + u.sqm + " מ״ר · " + esc(u.dir) + "</span><em>" + (u.status === "sold" ? "נמכרה" : ils(u.price)) + "</em></button></li>").join("") + "</ul>";
  $$("[data-u]", el).forEach(x => x.onclick = () => selectUnit(S.units.find(u => u.id === x.dataset.u)));
  $$("[data-step]", el).forEach(x => x.onclick = () => { const nf = Math.min(b.floors, Math.max(1, f + +x.dataset.step)); selectFloor(bi, nf); });
}

/* dock */
function wireDock() {
  const t = $("#p3Time"); t.value = S.hour; t.oninput = () => { S.play = false; $("#p3Play").setAttribute("aria-pressed", false); stopLive(); S.hour = +t.value; setTime(); };
  $("#p3Now").onclick = () => S.live ? stopLive() : goLive(true);
  $("#p3Play").onclick = () => { stopLive(); S.play = !S.play; $("#p3Play").setAttribute("aria-pressed", S.play); };
  $("#p3Snd").onclick = () => { const on = !S.snd; if (SOUND.toggle(on)) { S.snd = on; $("#p3Snd").setAttribute("aria-pressed", on); } };
  $$("#p3Season button").forEach(b => b.onclick = () => { if (S.live) goLive(false); S.season = b.dataset.s; $$("#p3Season button").forEach(x => x.setAttribute("aria-pressed", x === b)); setTime(); });
  const tog = (id, key, fn) => { const b = $(id); b.setAttribute("aria-pressed", S[key]); b.onclick = () => { S[key] = !S[key]; b.setAttribute("aria-pressed", S[key]); fn && fn(); }; };
  tog("#p3Avail", "avail", paintOverlays); tog("#p3Pois", "pois"); tog("#p3Rot", "rot", () => { controls.autoRotate = S.rot && !S.sel && !S.street; idleAt = 0; });
  $("#p3Home").onclick = () => { if (LM) { exitView(true); home(1.4); return; } exitView(true); S.sel = null; S.floor = null; S.filt = null; paintOverlays(); paintCard(); paintStack(); home(1.4); };
  $("#p3Street").onclick = () => { exitView(true); if (LM && LM.L.area && life && life.spot) { const a = life.spot; standAt(new THREE.Vector3(a.x, a.y + 1.9, a.z), new THREE.Vector3(a.tx, a.ty + 4.4, a.tz)); return; } if (LM) { const v = streetView(LM.sb); standAt(v.eye, v.look); return; } const b = S.P.buildings[S.bld], dir = new THREE.Vector3().subVectors(camera.position, controls.target).setY(0).normalize(); const r = Math.max(b.w, b.d) / 2 + 34, ex = b.x + dir.x * r, ez = b.z + dir.z * r; standAt(new THREE.Vector3(ex, hAt(ex, ez) + 1.8, ez), new THREE.Vector3(b.x, b.top * 0.3, b.z)); };
  $("#p3ExitView").onclick = () => exitView();
  $("#p3Compass").onclick = () => { const d = camera.position.distanceTo(controls.target), t2 = controls.target.clone(), el = Math.asin((camera.position.y - t2.y) / d); flyTo(new THREE.Vector3(t2.x, t2.y + Math.sin(el) * d, t2.z + Math.cos(el) * d), t2, 1); };
  $("#p3Full").onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); };
  $("#p3Sheet").onclick = () => document.body.classList.toggle("p3-sheet-open");
  addEventListener("keydown", e => { if (e.key === "Escape") { if (S.mode === "view") exitView(); else if (S.sel) clearSel(); } });
}
function setHash() { const h = "#p=" + S.P.id + (S.sel ? "&u=" + S.sel.id : ""); try { history.replaceState(null, "", h); } catch (e) {} }

function getData(id) {
  if (!DATA[id]) DATA[id] = fetch("assets/p3d/osm/" + id + ".json").then(r => r.ok ? r.json() : null).catch(() => null);
  return DATA[id];
}
const KM = d => d < 1000 ? d + " מ׳" : (d / 1000).toFixed(1) + " ק״מ";
function applyData(P, D) {
  realD = D;
  if (!D) { controls.maxDistance = 1100; scene.fog.near = 1100; scene.fog.far = 4200; return; }
  if (!P.pois0) P.pois0 = P.pois;
  P.lat = D.lat; P.lon = D.lon;
  P.pois = D.pois.map(p => ({ n: p.n === p.c ? p.c : p.n, c: p.c, d: KM(p.d), dm: p.d, x: p.x, z: p.z, i: p.i, k: p.k }));
  controls.maxDistance = 720; scene.fog.near = 650; scene.fog.far = 2300;
}
let loadSeq = 0;
async function loadProject(id, unitId) {
  const seq = ++loadSeq, P0 = PROJECTS.find(p => p.id === id) || PROJECTS[0];
  document.body.classList.add("p3-busy");
  const D = await getData(P0.id); if (seq !== loadSeq) return;
  document.body.classList.remove("p3-busy");
  applyData(P0, D);
  const P = P0;
  S.P = P; S.sel = null; S.floor = null; S.filt = null; S.bld = 0; exitView(true);
  S.units = buildUnits(P);
  buildWorld(P); startMoment(P.lat, P.lon); setTime(); paintPanel(); paintStack(); paintCard(); showTab("ov"); document.body.classList.remove("p3-sheet-open");
  $$("#p3Projects button").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === P.id));
  document.title = P.name + " · DiraFinder 3D";
  const h = Math.max(...P.buildings.map(b => b.lobby + b.floors * FH));
  camera.position.set(-520, h + 380, 620); controls.target.set(0, h * 0.4, 0);
  home(REDUCED ? 0 : 3.2); idleAt = performance.now();
  const u = unitId && S.units.find(x => x.id === unitId); if (u) setTimeout(() => selectUnit(u), 1400);
  setHash();
}

/* ============================================================ listing mode
   projects3d.html#l=<id>&lat=..&lon=..&k=<kind>&r=<rooms>&s=<sqm>&f=<floor>&p=<price>&d=<deal>&c=<city>&h=<hood>[&st=<street>][&g=hood|city]
   Opened from a listing on the main site: the real neighbourhood around it, live from OpenStreetMap,
   the building the flat is in, the flat itself on its floor, sunlight hours and the view. */
let LM = null;
const HOUSE_K = /וילה|קוטג|בית פרטי|דו.?משפחתי|נחלה|משק/;
function parseListing() {
  const q = new URLSearchParams(location.hash.slice(1)); if (!q.has("l") || !q.has("lat")) return null;
  const num = k => { const v = parseFloat(q.get(k)); return isFinite(v) ? v : 0; };
  const kind = q.get("k") || "דירה";
  return { id: q.get("l"), lid: q.get("lid") || "", lat: num("lat"), lon: num("lon"), kind, rooms: num("r"), sqm: num("s"), floor: Math.max(0, Math.round(num("f"))), price: num("p"), deal: q.get("d") || "sale",
    city: q.get("c") || "", hood: q.get("h") || "", street: q.get("st") || "", g: q.get("g") || "hood", cur: q.get("cur") || "₪", real: q.get("real") === "1", area: q.get("area") === "1", pl: q.get("pl") || "", pk: q.get("pk") || "", top: /פנטהאוז/.test(kind), house: HOUSE_K.test(kind) && !/דירת גן/.test(kind) };
}
async function overpassJson(q) {
  let err;
  for (const u of OSM.OVERPASS) {
    try {
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 45000);
      const r = await fetch(u, { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "Content-Type": "application/x-www-form-urlencoded" }, signal: ctl.signal });
      clearTimeout(to); if (r.ok) return await r.json(); err = new Error("HTTP " + r.status);
    } catch (e) { err = e; }
  }
  throw err || new Error("overpass");
}
async function terrariumTile(z, x, y) {
  const r = await fetch(OSM.TERRAIN_URL(z, x, y)); if (!r.ok) throw new Error("tile " + r.status);
  const bmp = await createImageBitmap(await r.blob()), c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(bmp, 0, 0); return g.getImageData(0, 0, 256, 256).data;
}
async function geocode(L) {
  const u = "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=il&accept-language=he&q=" + encodeURIComponent(L.street + ", " + L.city);
  try { const j = await (await fetch(u)).json(); if (j && j[0]) return [+j[0].lat, +j[0].lon]; } catch (e) {}
  return null;
}
function step(t) { const e = $("#p3Load p"); if (e) e.textContent = t; }
async function bootListing(L) {
  document.body.classList.add("p3-listing");
  $("#p3Load").classList.remove("done");
  step("מאתרים את הנכס במפה…");
  let precise = false;
  if (L.street) { const g = await geocode(L); if (g) { L.lat = g[0]; L.lon = g[1]; precise = true; } }
  step("טוענים את הבניינים והרחובות מ־OpenStreetMap…");
  let osm, near;
  try { [osm, near] = await Promise.all([overpassJson(OSM.worldQuery(L.lat, L.lon)), overpassJson(OSM.poiQuery(L.lat, L.lon)).catch(() => ({ elements: [] }))]); }
  catch (e) { $("#p3Load").innerHTML = '<p>לא הצלחנו לטעון את נתוני המפה כרגע (שרת OpenStreetMap עמוס). נסו שוב בעוד דקה.</p><a href="' + backHref(L) + '">חזרה למודעה</a>'; return; }
  const D = OSM.buildData(osm, { lat: L.lat, lon: L.lon, precise, seed: L.lid || L.id, floor: L.floor, house: L.house, rooms: L.rooms, top: L.top });
  OSM.addPois(D, near);
  step("בונים את התבליט…");
  try { await OSM.addTerrain(D, terrariumTile); } catch (e) { OSM.flatTerrain(D); D.flat = true; }
  if (!D.subject) { D.subject = { p: [-11, -8, 11, -8, 11, 8, -11, 8].map((v, i) => i % 2 ? v : v), synthetic: true }; }
  // footprint counter-clockwise like the rest
  LM = { L, D, precise, sb: null, sun: null };
  step("מרכיבים את הסצנה…");
  buildListingWorld(L, D); startMoment(L.lat, L.lon);
  setTime(); paintListingPanel();
  const h = LM.sb.top; camera.position.set(-420, h + 300, 520); controls.target.set(0, h * 0.4, 0);
  if (L.area) { controls.maxDistance = 900; flyTo(new THREE.Vector3(-330, 380, 420), new THREE.Vector3(0, 0, 0), REDUCED ? 0 : 3); } else home(REDUCED ? 0 : 3);
  idleAt = performance.now();
  requestAnimationFrame(() => setTimeout(() => $("#p3Load").classList.add("done"), 300));
  if (!L.area) setTimeout(() => { LM.sun = sunHours(); paintSun(); }, 900);
  loadPlans(L, D);
}
/* planning layer: blue lines, renewal complexes with indicative volume, construction sites (tools/fetch-plans.mjs) */
const PLANS_RAW = "https://raw.githubusercontent.com/devopsdevopshaim-wq/housing-system/plans-data/";
async function planJSON(path) {
  try { const r = await fetch(PLANS_RAW + path); if (r.ok) return await r.json(); } catch (e) {}
  const r = await fetch("assets/data/plans/" + path); if (!r.ok) throw new Error("plans"); return r.json();
}
async function loadPlans(L, D) {
  if (L.pl === "") { paintPlanPane(null); return; }
  let geo; try { geo = await planJSON("geo/" + L.pl + ".json"); } catch (e) { paintPlanPane(null); return; }
  try { const idx = await planJSON("plans.json"); const e = idx.hoods.find(h => String(h.i) === String(L.pl)); if (e) geo.sum = e.s; } catch (e) {}
  if (!LM || LM.D !== D) return;
  const { L: G, tags } = PLANS.buildPlanLayers(geo, D.pr, hAt);
  LM.planG = G; LM.geo = geo;
  if (life) life.addCranes(PLANS.craneSpots(geo, D.pr));
  Object.values(G).forEach(g => world.add(g));
  tags.forEach(t => { addLabel(t.html, new THREE.Vector3(t.x, t.y, t.z), "pl " + t.cls); labels[labels.length - 1].layer = t.layer; });
  paintPlanPane(geo);
}
function planLayer(k, on) { if (!LM.planG) return; LM.planG[k].visible = on; labels.forEach(l => { if (l.layer === k) l.d.classList.toggle("off", !on); }); }
function paintPlanPane(geo) {
  const box = $("#p3PlanBox"); if (!box) return;
  const L = LM.L, link = "area.html?k=" + encodeURIComponent(L.pk || (L.city + "|" + L.hood));
  if (!geo) { box.innerHTML = '<p class="p3-hint">נתוני התכנון לשכונה הזו לא זמינים כאן. אפשר לפתוח את תיק השכונה המלא.</p><a class="p3-btn" href="' + link + '">תיק השכונה ←</a>'; return; }
  const n = { plans: geo.plans.length, renew: geo.renewal.length, sites: geo.sites.length + geo.permits.length };
  const du = (ph) => geo.sum && geo.sum.u ? geo.sum.u[ph] || 0 : geo.plans.filter(p => p.ph === ph).reduce((s, p) => s + Math.max(0, p.du || 0), 0);
  const row = (key, c, t, cnt) => '<label class="p3-plrow"><input type="checkbox" data-pl="' + key + '" checked' + (cnt ? "" : " disabled") + '><i style="background:#' + c.toString(16).padStart(6, "0") + '"></i><span>' + t + "</span><b>" + cnt + "</b></label>";
  box.innerHTML = '<div class="p3-pls">' + row("plans", PLANS.PH.planning.c, "קווי תכניות (תב״ע)", n.plans) + row("renew", PLANS.PH.renew.c, "מתחמי התחדשות עירונית", n.renew) + row("sites", PLANS.PH.site.c, "אתרי בנייה והיתרים", n.sites) + "</div>" +
    '<dl class="p3-facts">' + [["מאושרות", du("approved")], ["בהפקדה", du("deposit")], ["בתכנון", du("planning")]].map(r => "<div><dt>יח״ד · " + r[0] + "</dt><dd>" + (r[1] ? "+" + r[1].toLocaleString("he-IL") : "—") + "</dd></div>").join("") + "</dl>" +
    '<p class="p3-hint">קווים ירוקים: תכניות מאושרות · כתומים: בהפקדה · כחולים מקווקווים: בתכנון. הנפח הסגול מעל מתחם התחדשות הוא <b>המחשה של היקף</b> לפי מספר הדירות בתכנית (כ־115 מ״ר ברוטו לדירה על כשליש מהשטח), לא התכנון האדריכלי. מקורות: מנהל התכנון (XPLAN), משרד הבינוי והשיכון, עיריית תל אביב-יפו, OpenStreetMap.</p>' +
    '<a class="p3-btn" href="' + link + '">תיק השכונה המלא: צפי, תמ״א 38 וכל התכניות ←</a>';
  $$("#p3PlanBox [data-pl]").forEach(c => c.onchange = () => planLayer(c.dataset.pl, c.checked));
}
function backHref(L) { if (L.area) return "area.html?k=" + encodeURIComponent(L.pk || (L.city + "|" + L.hood)); return "landing.html?l=" + encodeURIComponent(L.id) + (L.lid ? "&lid=" + encodeURIComponent(L.lid) : "") + "#search"; }
function buildListingWorld(L, D) {
  if (world) { scene.remove(world); world.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  world = new THREE.Group(); scene.add(world);
  unitMeshes = []; overlays = []; carData = []; waves = null; realD = D; life = null; cars = null;
  const sp = D.subject.p; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < sp.length; i += 2) { x0 = Math.min(x0, sp[i]); x1 = Math.max(x1, sp[i]); z0 = Math.min(z0, sp[i + 1]); z1 = Math.max(z1, sp[i + 1]); }
  const bb = { x0: x0 - 4, x1: x1 + 4, z0: z0 - 4, z1: z1 + 4 };
  const P = { id: D.id, listing: true, buildings: [], pois: [], subject: D.subject };
  S.P = P; S.units = []; S.sel = null;
  buildReal(P, D, bb, rng(D.id), new THREE.Color());
  if (L.area) { LM.sb = { top: 40, faces: [], aBot: 0, aTop: 0, ax: 0, az: 0, area: 400, nF: 0, meshes: [] }; }
  else {
    const sb = REAL.subjectBuilding(D.subject, { seed: L.lid || L.id, floor: L.floor, house: L.house, rooms: L.rooms, top: L.top }, facMats);
    sb.meshes.forEach(m => world.add(m)); LM.sb = sb; rankFaces(sb);
    occluders = occluders.concat([sb.meshes[0]]);
  }
  const sb = LM.sb;
  controls.maxDistance = 520; controls.minDistance = 12; scene.fog.near = 520; scene.fog.far = 1700;
  $("#p3Labels").innerHTML = ""; labels = [];
  const fl = L.floor === 0 ? (L.house ? "הבית" : "קומת קרקע") : "קומה " + L.floor;
  if (!L.area) addLabel('<span class="i">★</span><b>' + esc(L.house ? "הבית" : "הדירה") + "</b><small>" + esc(L.house ? (sb.nF + " קומות") : fl) + "</small>", new THREE.Vector3(sb.ax, sb.aTop + 3, sb.az), "apt");
  D.pois.slice(0, 9).forEach(p => addLabel('<span class="i">' + esc(p.i) + "</span><b>" + esc(p.n) + "</b><small>" + esc(KM(p.d)) + "</small>", new THREE.Vector3(p.x, hAt(p.x, p.z) + 6, p.z), "poi"));
  document.title = (L.area ? "תכנון ובנייה ב" + L.hood : L.kind + " ב" + L.hood) + " · הדמיה בתלת־ממד · DiraFinder";
}
function listingHome(dur) {
  const sb = LM.sb, f = sb.faces[0] || { nx: 0.6, nz: 0.8, mx: 0, mz: 0 }, r = Math.min(420, Math.max(110, sb.top * 3, Math.sqrt(sb.area) * 4.5)) * (camera.aspect < 1 ? 1.3 : 1);
  let y = Math.max(60, sb.top * 1.35 + 35), a0 = Math.atan2(f.nz, f.nx), a = a0 + 0.45;
  // the first angle, nearest the flat's main side, with a clear line of sight to the flat
  const o = new THREE.Vector3(f.mx + f.nx * 1.5, sb.aBot + 1.5, f.mz + f.nz * 1.5), v = new THREE.Vector3();
  search: for (const yy of [y, y * 1.5]) for (const da of [0.45, -0.45, 0.9, -0.9, 0, 1.4, -1.4, 2, -2, 2.6, -2.6, Math.PI]) {
    v.set(Math.cos(a0 + da) * r - o.x, yy - o.y, Math.sin(a0 + da) * r - o.z).normalize();
    if (!blocked(o.x, o.y, o.z, v)) { a = a0 + da; y = yy; break search; }
  }
  flyTo(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), new THREE.Vector3(sb.ax * 0.5, sb.aBot * 0.7 + 2, sb.az * 0.5), dur);
}
function aptView() {
  const sb = LM.sb, f = sb.faces[0]; if (!f) return;
  const n = new THREE.Vector3(f.nx, 0, f.nz), eye = new THREE.Vector3(f.x1 + (f.x2 - f.x1) * f.eyeT, sb.aBot + 1.6, f.z1 + (f.z2 - f.z1) * f.eyeT).add(n.clone().multiplyScalar(0.9));
  saved = { p: camera.position.clone(), t: controls.target.clone() };
  S.mode = "view"; document.body.classList.add("p3-viewing");
  $("#p3ViewTxt").innerHTML = "<b>הנוף מ" + (LM.L.floor ? "קומה " + LM.L.floor : "קומת הקרקע") + "</b> · כיוון " + compassHe(f.nx, f.nz) + " · גובה עיניים " + Math.round(eye.y) + " מ׳ · גררו כדי להסתכל סביב";
  flyTo(eye, eye.clone().add(n.multiplyScalar(0.6)).add(new THREE.Vector3(0, -0.04, 0)), 1.8, () => {
    Object.assign(controls, { enableZoom: false, enablePan: false, rotateSpeed: -0.35, minDistance: 0.3, maxDistance: 0.8, maxPolarAngle: Math.PI * 0.86, minPolarAngle: 0.2 });
  });
}
function compassHe(nx, nz) { const a = (Math.atan2(nx, -nz) * 180 / Math.PI + 360) % 360, N = ["צפון", "צפון־מזרח", "מזרח", "דרום־מזרח", "דרום", "דרום־מערב", "מערב", "צפון־מערב"]; return N[Math.round(a / 45) % 8]; }
/* direct sunlight on the flat's outside walls, every 15 minutes, with shading by the real neighbours */
/* how far one can see from a point, horizontally, before a building or the ground blocks it */
function clearDist(ox, oy, oz, dx, dz) {
  let best = 600;
  for (const b of LM.D.buildings) {
    const c = b._c; if (!c || b._top <= oy) continue;
    const rx = c[0] - ox, rz = c[1] - oz, along = rx * dx + rz * dz; if (along < -c[2] || along - c[2] > best) continue;
    if (Math.abs(rx * dz - rz * dx) > c[2]) continue;
    const p = b.p, n = p.length / 2;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = p[i * 2] - ox, az = p[i * 2 + 1] - oz, ex = p[j * 2] - p[i * 2], ez = p[j * 2 + 1] - p[i * 2 + 1];
      const den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue;
      const t = (ax * ez - az * ex) / den, u = (ax * dz - az * dx) / den;
      if (t > 0.05 && u >= 0 && u <= 1 && t < best) best = t;
    }
  }
  return best;
}
function rankFaces(sb) {
  const y = sb.aBot + 1.6 - 4;                // a roof just below the window still fills the view
  sb.faces.forEach(f => {
    // the window goes where along this wall the straight-ahead view is longest; the side views count a little
    const a0 = Math.atan2(f.nz, f.nx), ts = f.len > 6 ? [0.2, 0.4, 0.6, 0.8] : [0.5];
    f.open = -1; f.eyeT = 0.5;
    for (const t of ts) {
      const x = f.x1 + (f.x2 - f.x1) * t + f.nx * 0.5, z = f.z1 + (f.z2 - f.z1) * t + f.nz * 0.5;
      const d = Math.min(250, clearDist(x, y, z, f.nx, f.nz)), side = (Math.min(250, clearDist(x, y, z, Math.cos(a0 + 0.45), Math.sin(a0 + 0.45))) + Math.min(250, clearDist(x, y, z, Math.cos(a0 - 0.45), Math.sin(a0 - 0.45)))) / 2;
      if (d * 0.8 + side * 0.2 > f.open * 0.8 + (f.side || 0) * 0.2) { f.open = d; f.side = side; f.eyeT = t; }
    }
    f.score = f.open * 0.8 + f.side * 0.2 + Math.min(f.len, 12) * 2;
    // a wall that touches the next building (common in dense blocks) has no windows
    const tx = f.x1 + (f.x2 - f.x1) * f.eyeT + f.nx * 1.5, tz = f.z1 + (f.z2 - f.z1) * f.eyeT + f.nz * 1.5;
    if (LM.D.buildings.some(b => b._c && Math.hypot(b._c[0] - tx, b._c[1] - tz) < b._c[2] + 1 && OSM.pip(tx, tz, b.p))) { f.score -= 1000; f.party = true; }
  });
  sb.faces.sort((a, b) => b.score - a.score);
}
function blocked(ox, oy, oz, v) {
  const hz = Math.hypot(v.x, v.z), dx = v.x / hz, dz = v.z / hz, rise = v.y / hz;
  for (let t = 15; t < 900; t += 15) { const x = ox + dx * t, z = oz + dz * t; if (Math.hypot(x, z) > 600) break; if (hAt(x, z) > oy + rise * t) return true; }
  for (const b of LM.D.buildings) {
    const c = b._c; if (!c || b._top <= oy) continue;
    const rx = c[0] - ox, rz = c[1] - oz, along = rx * dx + rz * dz; if (along < -c[2]) continue;
    if (Math.abs(rx * dz - rz * dx) > c[2]) continue;
    if (oy + rise * Math.max(0, along - c[2]) > b._top) continue;           // passes over it
    const p = b.p, n = p.length / 2; let tmin = Infinity;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = p[i * 2] - ox, az = p[i * 2 + 1] - oz, ex = p[j * 2] - p[i * 2], ez = p[j * 2 + 1] - p[i * 2 + 1];
      const den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue;
      const t = (ax * ez - az * ex) / den, u = (ax * dz - az * dx) / den;
      if (t > 0.05 && u >= 0 && u <= 1 && t < tmin) tmin = t;
    }
    if (tmin < Infinity && oy + rise * tmin < b._top) return true;
  }
  return false;
}
function sunHours() {
  const sb = LM.sb, out = {}, o = new THREE.Vector3();
  for (const season of ["winter", "spring", "summer"]) {
    let n = 0, first = null, last = null;
    for (let h = 5; h <= 20; h += 0.25) {
      const { v, el } = sunDir(h, season); if (el < 0.04) continue;
      const hz = Math.hypot(v.x, v.z) || 1; let lit = false;
      for (const f of sb.faces.slice(0, 4)) {
        if ((f.nx * v.x + f.nz * v.z) / hz < 0.1) continue;
        for (const t of [0.25, 0.5, 0.75]) {
          o.set(f.x1 + (f.x2 - f.x1) * t + f.nx * 0.4, sb.aBot + 1.5, f.z1 + (f.z2 - f.z1) * t + f.nz * 0.4);
          if (!blocked(o.x, o.y, o.z, v)) { lit = true; break; }
        }
        if (lit) break;
      }
      if (lit) { n++; if (first === null) first = h; last = h + 0.25; }
    }
    out[season] = { h: n / 4, first, last };
  }
  return out;
}
const HM = h => String(Math.floor(h)).padStart(2, "0") + ":" + String(Math.round((h % 1) * 60)).padStart(2, "0");
function paintSun() {
  const box = $("#p3SunBox"); if (!box || !LM.sun) return;
  const names = { winter: "חורף", spring: "אביב / סתיו", summer: "קיץ" };
  box.innerHTML = Object.entries(LM.sun).map(([k, v]) => '<div class="p3-sunrow"><span>' + names[k] + '</span><i><b style="width:' + Math.min(100, v.h / 12 * 100) + '%"></b></i><strong>' + (v.h ? v.h.toFixed(v.h % 1 ? 1 : 0) + " ש׳" : "אין") + "</strong>" + (v.first !== null ? "<small>" + HM(v.first) + "–" + HM(v.last) + "</small>" : "<small>&nbsp;</small>") + "</div>").join("");
  const w = LM.sun.winter.h, t = w >= 4 ? "הרבה שמש בחורף: חם ומואר בעונה הקרה." : w >= 2 ? "שמש חלקית בחורף." : w > 0 ? "מעט שמש ישירה בחורף." : "בלי שמש ישירה בחורף, לפי הצד והבניינים מסביב.";
  $("#p3SunSum").textContent = t;
}
function paintListingPanel() {
  const L = LM.L, D = LM.D, sb = LM.sb;
  $("#p3Projects").innerHTML = '<a class="p3-backchip" href="' + backHref(L) + '"><b>→ חזרה למודעה</b><span>' + esc(L.hood) + "</span></a>";
  $("#p3Stack").hidden = true;
  $(".p3-demo").textContent = L.real ? "מודעה מהאתר" : "נכס להדגמה";
  $("#p3Name").textContent = L.kind + (L.rooms ? " · " + L.rooms + " חד׳" : "");
  $("#p3Tag").textContent = (L.street ? L.street + ", " : "") + L.hood + ", " + L.city;
  const price = L.price ? L.cur + Math.round(L.price).toLocaleString("he-IL") + (L.deal === "rent" ? " לחודש" : "") : "—";
  const fl = L.house ? "—" : (L.floor === 0 ? "קרקע" : L.floor) + " מתוך " + (sb.nF - 1 || 0);
  const tabs = L.area ? [["pl", "תכנון ובנייה"], ["loc", "מיקום"]] : [["ov", "סקירה"], ["sun", "שמש ונוף"], ["pl", "תכנון"], ["loc", "מיקום"]];
  $("#p3Tabs").innerHTML = tabs.map(([k, t], i) => '<button role="tab" type="button" data-t="' + k + '" aria-selected="' + !i + '">' + t + "</button>").join("");
  const where = precise => precise
    ? "הבניין אותר במפה לפי הכתובת שבמודעה. המיקום של הדירה בתוך הקומה משוער."
    : (L.house ? "המודעה מציינת שכונה בלבד, ולכן מוצג בית צמוד קרקע אמיתי ומייצג בשכונה, לא הבית עצמו." : "המודעה מציינת שכונה בלבד, ולכן מוצג בניין מגורים אמיתי ומייצג בשכונה, בגובה שמתאים לקומה, ולא הבניין עצמו.");
  const facts = [["מחיר", price], ["חדרים", L.rooms || "—"], ["שטח", L.sqm ? L.sqm + " מ״ר" : "—"], ["קומה", fl], ["גובה הבניין", "כ־" + Math.round(sb.top) + " מ׳ · " + sb.nF + " קומות"], ["כיוון עיקרי", sb.faces[0] ? compassHe(sb.faces[0].nx, sb.faces[0].nz) : "—"]];
  if (L.area) { $(".p3-demo").textContent = "תיק שכונה"; $("#p3Name").textContent = "תכנון ובנייה · " + L.hood; $("#p3Tag").textContent = L.city + " · סביב מרכז השכונה"; }
  const planPane = '<section class="p3-pane" data-t="pl"' + (L.area ? "" : " hidden") + '><h3 class="p3-h">מה מתוכנן ונבנה סביב</h3><div id="p3PlanBox"><p class="p3-hint">טוענים תכניות…</p></div></section>';
  $("#p3Panes").innerHTML = (L.area ? planPane : "") +
    (L.area ? "" : '<section class="p3-pane" data-t="ov"><dl class="p3-facts">' + facts.map(f => "<div><dt>" + f[0] + "</dt><dd>" + esc(String(f[1])) + "</dd></div>").join("") + "</dl>" +
      '<div id="p3Money">' + (L.deal === "sale" && L.price && L.cur === "₪" ? money({ price: L.price }) : "") + "</div>" +
      '<div class="p3-cta"><button type="button" id="p3AptView" class="p3-btn">הנוף מהחלון</button><a class="p3-btn ghost" href="' + backHref(L) + '">חזרה למודעה</a></div>' +
      '<p class="p3-hint">' + esc(where(LM.precise)) + " " + (sb.fromMap ? "מספר הקומות נלקח מהמפה." : "מספר הקומות לא מסומן במפה, ולכן הוא משוער.") + " הסביבה (בניינים, רחובות, פארקים ותבליט) אמיתית ומגיעה מ־OpenStreetMap ומנתוני גובה" + (D.flat ? " (נתוני הגובה לא נטענו, ולכן הקרקע מוצגת שטוחה)" : "") + ".</p></section>" +
    '<section class="p3-pane" data-t="sun" hidden><h3 class="p3-h">שעות שמש ישירה על חלונות הדירה</h3><div id="p3SunBox" class="p3-sunbox"><p class="p3-hint">מחשבים…</p></div><p id="p3SunSum" class="p3-sunsum"></p>' + (sb.faces[0] ? '<p class="p3-viewsum"><b>הנוף:</b> ' + (sb.faces[0].open >= 240 ? "פתוח למרחק של יותר מ־250 מ׳" : sb.faces[0].open < 25 ? "קרוב לבניין שממול (כ־" + Math.round(sb.faces[0].open) + " מ׳)" : "פתוח לכ־" + Math.round(sb.faces[0].open) + " מ׳ עד הבניין הקרוב") + " לכיוון " + compassHe(sb.faces[0].nx, sb.faces[0].nz) + ", בגובה הקומה.</p>" : "") +
      '<p class="p3-hint">החישוב: מסלול השמש האמיתי לקו רוחב 32° כל רבע שעה, והצללה מהבניינים שמסביב לפי גובהם במפה. זה אומדן: עצים, מרפסות ומיקום החלונות המדויק לא נכללים. אפשר לראות את הצל בכל שעה עם הסרגל למטה.</p>' +
      '<div class="p3-cta"><button type="button" class="p3-btn" data-view>הנוף מהחלון</button></div></section>' + planPane) +
    '<section class="p3-pane" data-t="loc" hidden><iframe class="p3-map" title="מפה" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=' + (D.lon - 0.01) + "%2C" + (D.lat - 0.007) + "%2C" + (D.lon + 0.01) + "%2C" + (D.lat + 0.007) + "&layer=mapnik&marker=" + D.lat + "%2C" + D.lon + '"></iframe>' +
      '<ul class="p3-pois">' + D.pois.map(p => '<li><span class="i">' + esc(p.i) + "</span>" + (p.c !== p.n ? "<small>" + esc(p.c) + "</small> " : "") + esc(p.n) + "<b>" + esc(KM(p.d)) + "</b></li>").join("") + "</ul>" +
      '<p class="p3-hint">מרחקים בקו אווירי.</p><p class="p3-attr">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · תבליט: AWS Terrain Tiles · שמיים: <a href="https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky" target="_blank" rel="noopener">Poly Haven</a> (CC0)</p>' +
      '<a class="p3-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + D.lat + "," + D.lon + '">פתיחה ב־Google Maps ←</a></section>';
  $$("#p3Tabs button").forEach(b => b.onclick = () => showTab(b.dataset.t));
  $$("#p3AptView, [data-view]").forEach(b => b.onclick = () => { document.body.classList.remove("p3-sheet-open"); aptView(); });
  paintSun();
}

function boot() {
  if (!window.WebGLRenderingContext || !document.createElement("canvas").getContext("webgl2")) { $("#p3Load").innerHTML = '<p>הדפדפן הזה לא תומך בתלת־ממד (WebGL2). נסו Chrome, Safari או Edge מעודכנים.</p><a href="landing.html">חזרה לאתר</a>'; return; }
  $("#p3Projects").innerHTML = PROJECTS.map(p => '<button type="button" data-p="' + p.id + '"><b>' + esc(p.name) + "</b><span>" + esc(p.city) + "</span></button>").join("");
  $$("#p3Projects button").forEach(b => b.onclick = () => loadProject(b.dataset.p));
  init(); wireDock();
  const LP = parseListing();
  if (LP) { bootListing(LP); loadRates(); window.DF_P3D = { streetView: () => LM && streetView(LM.sb), S, camera, controls, setTime, get life() { return life; }, get L() { return LM; }, get renderer() { return renderer; }, aptView, exitView }; return; }
  const hp = new URLSearchParams(location.hash.slice(1));
  loadProject(hp.get("p") || PROJECTS[0].id, hp.get("u")).then(() => requestAnimationFrame(() => setTimeout(() => $("#p3Load").classList.add("done"), 350)));
  loadRates();
  window.DF_P3D = { S, selectUnit, enterView, exitView, loadProject, camera, controls, setTime, get life() { return life; }, get real() { return realD; }, get renderer() { return renderer; } };
}
function loadRates() {
  const RAW = "https://raw.githubusercontent.com/devopsdevopshaim-wq/housing-system/live-data/live.json";
  fetch(RAW, { cache: "no-store" }).then(r => r.ok ? r.json() : Promise.reject()).catch(() => fetch("assets/data/live.json").then(r => r.json())).then(j => { S.rates = j; if (S.sel) paintCard(); if (LM && LM.sb && LM.L.deal === "sale" && LM.L.cur === "₪" && $("#p3Money")) $("#p3Money").innerHTML = money({ price: LM.L.price }); }).catch(() => {});
}
boot();
