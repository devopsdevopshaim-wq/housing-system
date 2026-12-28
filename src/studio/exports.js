/* Files other tools open: IFC4 (Revit, OpenConstructionERP, any BIM viewer), Pascal scene JSON,
   bill of quantities CSV, DXF drawing. */
import { TYPES, KIND } from "./model.js";
const f = v => { const s = (Math.round(v * 1e4) / 1e4).toString(); return s.includes(".") ? s : s + "."; };
const str = s => { let o = "", u = ""; for (const c of String(s)) { const k = c.codePointAt(0); if (k >= 32 && k < 127) { if (u) { o += "\\X2\\" + u + "\\X0\\"; u = ""; } o += c === "'" ? "''" : c === "\\" ? "\\\\" : c; } else for (let i = 0; i < c.length; i++) u += c.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0"); } if (u) o += "\\X2\\" + u + "\\X0\\"; return "'" + o + "'"; };
const B64 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
// stable ids: exporting the same plan twice updates elements instead of duplicating them
function guid(seed) { const h = [0x811c9dc5, 0x01000193, 0xdeadbeef, 0x9e3779b9].map((s, i) => { let x = s ^ i; for (const c of seed) { x ^= c.charCodeAt(0) + i * 31; x = Math.imul(x, 16777619); x ^= x >>> 13; } return x >>> 0; }); let n = h.reduce((a, v) => (a << 32n) | BigInt(v), 0n), o = ""; for (let i = 0; i < 22; i++) { o = B64[Number(n & 63n)] + o; n >>= 6n; } return o; }

export function ifc(p, A, date = new Date()) {
  const L = []; let id = 0; const e = s => { L.push("#" + (++id) + "=" + s + ";"); return "#" + id; }, G = k => "'" + guid(p.name + "|" + k) + "'";
  const P = p.params, iso = date.toISOString().slice(0, 19), P3 = (x, y, z) => e(`IFCCARTESIANPOINT((${f(x)},${f(y)},${f(z)}))`), P2 = (x, y) => e(`IFCCARTESIANPOINT((${f(x)},${f(y)}))`);
  const org = e("IFCORGANIZATION($,'DiraFinder',$,$,$)"), per = e("IFCPERSON($,'DiraFinder user',$,$,$,$,$,$)"), po = e(`IFCPERSONANDORGANIZATION(${per},${org},$)`), app = e(`IFCAPPLICATION(${org},'1.0','DiraFinder Studio','DiraFinderStudio')`), own = e(`IFCOWNERHISTORY(${po},${app},$,$,$,$,$,${Math.floor(date / 1000)})`);
  const o3 = P3(0, 0, 0), dz = e("IFCDIRECTION((0.,0.,1.))"), dx = e("IFCDIRECTION((1.,0.,0.))"), dy = e("IFCDIRECTION((0.,1.,0.))"), ax = e(`IFCAXIS2PLACEMENT3D(${o3},$,$)`), a = -p.north * Math.PI / 180, north = e(`IFCDIRECTION((${f(-Math.sin(a))},${f(Math.cos(a))}))`);
  const ctx = e(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${ax},${north})`), body = e(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ctx},$,.MODEL_VIEW.,$)`);
  const un = e(`IFCUNITASSIGNMENT((${e("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)")},${e("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)")},${e("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)")},${e("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)")}))`);
  const pl = (rel, x = 0, y = 0, z = 0, vert) => e(`IFCLOCALPLACEMENT(${rel || "$"},${x || y || z || vert ? e(`IFCAXIS2PLACEMENT3D(${P3(x, y, z)},${vert ? `${dz},${dy}` : "$,$"})`) : ax})`);
  const box = (cx, cy, w, d, h, z = 0) => e(`IFCEXTRUDEDAREASOLID(${e(`IFCRECTANGLEPROFILEDEF(.AREA.,$,${e(`IFCAXIS2PLACEMENT2D(${P2(cx, cy)},$)`)},${f(w)},${f(d)})`)},${z ? e(`IFCAXIS2PLACEMENT3D(${P3(0, 0, z)},$,$)`) : ax},${dz},${f(h)})`);
  const poly = pts => e(`IFCPOLYLINE((${[...pts, pts[0]].map(q => P2(q[0], -q[1])).join()}))`);
  const shape = s => e(`IFCPRODUCTDEFINITIONSHAPE($,$,(${e(`IFCSHAPEREPRESENTATION(${body},'Body','SweptSolid',(${s}))`)}))`);
  const color = (s, r, g, b, t = 0) => e(`IFCSTYLEDITEM(${s},(${e(`IFCSURFACESTYLE($,.BOTH.,(${e(`IFCSURFACESTYLERENDERING(${e(`IFCCOLOURRGB($,${f(r)},${f(g)},${f(b)})`)},${f(t)},$,$,$,$,$,$,.NOTDEFINED.)`)}))`)}),$)`);
  const prj = e(`IFCPROJECT(${G("project")},${own},${str(p.name)},${str("סקיצת קונספט. אינה תכנית להיתר.")},$,$,$,(${ctx}),${un})`), pS = pl(), site = e(`IFCSITE(${G("site")},${own},'Site',$,$,${pS},$,$,.ELEMENT.,$,$,$,$,$)`), pB = pl(pS), bld = e(`IFCBUILDING(${G("building")},${own},${str(p.name)},$,$,${pB},$,$,.ELEMENT.,$,$,$)`), pL = pl(pB), st = e(`IFCBUILDINGSTOREY(${G("storey")},${own},'Level 0',$,$,${pL},$,$,.ELEMENT.,0.)`);
  const agg = (k, w, parts) => e(`IFCRELAGGREGATES(${G(k)},${own},$,$,${w},(${parts.join()}))`); agg("a1", prj, [site]); agg("a2", site, [bld]); agg("a3", bld, [st]);
  const pset = (k, el, name, props) => e(`IFCRELDEFINESBYPROPERTIES(${G(k + "r")},${own},$,$,(${el}),${e(`IFCPROPERTYSET(${G(k)},${own},'${name}',$,(${props.map(([n, v]) => e(`IFCPROPERTYSINGLEVALUE('${n}',$,${v},$)`)).join()}))`)})`);
  const qto = (k, el, name, qs) => e(`IFCRELDEFINESBYPROPERTIES(${G(k + "r")},${own},$,$,(${el}),${e(`IFCELEMENTQUANTITY(${G(k)},${own},'${name}',$,$,(${qs.map(([t, n, v]) => e(`IFCQUANTITY${t}('${n}',$,$,${f(v)},$)`)).join()}))`)})`);
  const els = [], mats = {};
  A.ws.forEach(w => {
    if (w.len < 0.02) return; const n = [w.a, w.b].filter(Boolean).map(r => r.name).join(" / "), key = w.kind + [w.a && w.a.id, w.b && w.b.id, w.o, w.c, w.s0].join("_"), pw = w.o === "h" ? pl(pL, w.e0, -w.c, 0) : pl(pL, w.c, -w.e1, 0, true), s = box(w.len / 2, 0, w.len, w.t, w.h);
    if (w.kind === "rail") { els.push(e(`IFCRAILING(${G(key)},${own},${str(KIND.rail.he)},$,$,${pw},${shape(s)},$,.GUARDRAIL.)`)); color(s, 0.75, 0.85, 0.9, 0.6); return; }
    const el = e(`IFCWALL(${G(key)},${own},${str(KIND[w.kind].he + " · " + n)},$,${str(KIND[w.kind].en)},${pw},${shape(s)},$,.${w.kind === "part" ? "PARTITIONING" : "SOLIDWALL"}.)`); els.push(el); (mats[w.kind] = mats[w.kind] || []).push(el);
    if (w.kind === "mamad") color(s, 0.6, 0.62, 0.68); else color(s, 0.93, 0.9, 0.85);
    const ext = !w.a || !w.b || TYPES[w.a.type].out || TYPES[w.b.type].out, oa = w.op.reduce((z, o) => z + o.q.w * o.q.h, 0);
    pset(key + "ps", el, "Pset_WallCommon", [["IsExternal", `IFCBOOLEAN(${ext ? ".T." : ".F."})`], ["Reference", `IFCIDENTIFIER('${KIND[w.kind].en}')`]]);
    qto(key + "q", el, "Qto_WallBaseQuantities", [["LENGTH", "Length", w.len], ["LENGTH", "Width", w.t], ["LENGTH", "Height", w.h], ["AREA", "GrossSideArea", w.len * w.h], ["AREA", "NetSideArea", w.len * w.h - oa], ["VOLUME", "NetVolume", (w.len * w.h - oa) * w.t]]);
    w.op.forEach(o => { const x = w.o === "h" ? o.pos - w.e0 : w.e1 - o.pos, po2 = pl(pw, x, 0, o.q.sill), k = key + "o" + o.i, op = e(`IFCOPENINGELEMENT(${G(k)},${own},'Opening',$,$,${po2},${shape(box(0, 0, o.q.w, w.t + 0.1, o.q.h))},$,.OPENING.)`); e(`IFCRELVOIDSELEMENT(${G(k + "v")},${own},$,$,${el},${op})`);
      const s2 = box(0, 0, o.q.w, 0.05, o.q.h), glass = o.q.k === "window" || o.q.w > 1.6, d = o.q.k === "door" ? e(`IFCDOOR(${G(k + "d")},${own},${str(glass ? "ויטרינה" : "דלת")},$,$,${pl(po2)},${shape(s2)},$,${f(o.q.h)},${f(o.q.w)},.DOOR.,.${glass ? "SLIDING_TO_LEFT" : "SINGLE_SWING_LEFT"}.,$)`) : e(`IFCWINDOW(${G(k + "d")},${own},${str("חלון")},$,$,${pl(po2)},${shape(s2)},$,${f(o.q.h)},${f(o.q.w)},.WINDOW.,.SINGLE_PANEL.,$)`);
      if (glass) color(s2, 0.55, 0.75, 0.85, 0.6); else color(s2, 0.55, 0.38, 0.25); e(`IFCRELFILLSELEMENT(${G(k + "f")},${own},$,$,${op},${d})`); els.push(d); });
  });
  const lp = A.foot.loops; lp.filter(l => l.area > 0).forEach((l, i) => { const holes = lp.filter(q => q.area < 0 && inPoly(q.pts[0], l.pts)), pr = holes.length ? e(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,$,${poly(l.pts)},(${holes.map(h => poly(h.pts)).join()}))`) : e(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${poly(l.pts)})`), ar = l.area + holes.reduce((s, h) => s + h.area, 0);
    const el = e(`IFCSLAB(${G("slab" + i)},${own},${str("רצפה")},$,$,${pl(pL, 0, 0, -P.slab)},${shape(e(`IFCEXTRUDEDAREASOLID(${pr},${ax},${dz},${f(P.slab)})`))},$,.FLOOR.)`); els.push(el); (mats.slab = mats.slab || []).push(el); qto("slabq" + i, el, "Qto_SlabBaseQuantities", [["LENGTH", "Width", P.slab], ["AREA", "NetArea", ar], ["VOLUME", "NetVolume", ar * P.slab]]); });
  e(`IFCRELCONTAINEDINSPATIALSTRUCTURE(${G("cont")},${own},$,$,(${els.join()}),${st})`);
  const sp = A.rooms.map(({ r, n, out }) => { const s = box(n.w / 2, -n.d / 2, n.w, n.d, P.h), el = e(`IFCSPACE(${G("sp" + r.id)},${own},${str(r.name)},$,$,${pl(pL, n.x, -n.y, 0)},${shape(s)},${str(r.name)},.ELEMENT.,.${out ? "EXTERNAL" : "INTERNAL"}.,0.)`); qto("spq" + r.id, el, "Qto_SpaceBaseQuantities", [["LENGTH", "Height", P.h], ["AREA", "NetFloorArea", n.area], ["VOLUME", "NetVolume", n.area * P.h]]); return el; }); agg("a4", st, sp);
  Object.entries({ mamad: "Concrete", ext: "Masonry", part: "Masonry", slab: "Concrete" }).forEach(([k, m]) => { if (mats[k]) e(`IFCRELASSOCIATESMATERIAL(${G("m" + k)},${own},$,$,(${mats[k].join()}),${e(`IFCMATERIAL('${m}',$,$)`)})`); });
  return `ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ViewDefinition [DesignTransferView_V1.0]'),'2;1');\nFILE_NAME(${str(p.name + ".ifc")},'${iso}',(''),(''),'DiraFinder Studio','DiraFinder Studio','');\nFILE_SCHEMA(('IFC4'));\nENDSEC;\nDATA;\n${L.join("\n")}\nENDSEC;\nEND-ISO-10303-21;\n`;
}
function inPoly(q, p) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > q[1]) !== (p[j][1] > q[1]) && q[0] < (p[j][0] - p[i][0]) * (q[1] - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }

export function pascal(p, A) {
  const N = {}, xs = p.rooms.flatMap(r => [r.x, r.x + r.w]), ys = p.rooms.flatMap(r => [r.y, r.y + r.d]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, r4 = v => Math.round(v * 1e4) / 1e4, X = x => r4(x - cx), Y = y => r4(y - cy), n = (type, id, parentId, o) => { N[id] = { object: "node", id, type, parentId, visible: true, metadata: {}, ...o }; return id; };
  const m = Math.max(15, ...xs.map(x => Math.abs(X(x)) + 4), ...ys.map(y => Math.abs(Y(y)) + 4)), kids = [];
  A.ws.forEach(w => { if (w.s1 - w.s0 < 0.05) return; const id = "wall_" + w.id, len = w.s1 - w.s0, ch = w.op.map(o => { const k = o.q.k, oid = k + "_o" + o.i, x = o.pos - w.s0; return n(k, oid, id, { wallId: id, position: [r4(x), r4(o.q.sill + o.q.h / 2), 0], rotation: [0, 0, 0], width: o.q.w, height: o.q.h, ...(k === "door" && o.q.w > 1.6 ? { doorType: "sliding" } : {}) }); });
    kids.push(n("wall", id, "level_0", { name: KIND[w.kind].he, children: ch, thickness: w.t, height: w.h, start: w.o === "h" ? [X(w.s0), Y(w.c)] : [X(w.c), Y(w.s0)], end: w.o === "h" ? [X(w.s1), Y(w.c)] : [X(w.c), Y(w.s1)], frontSide: "unknown", backSide: "unknown" })); });
  A.foot.loops.filter(l => l.area > 0).forEach((l, i) => kids.push(n("slab", "slab_" + i, "level_0", { polygon: l.pts.map(q => [X(q[0]), Y(q[1])]) })));
  p.rooms.forEach(r => kids.push(n("zone", "zone_" + r.id, "level_0", { name: r.name, color: TYPES[r.type].color, polygon: [[X(r.x), Y(r.y)], [X(r.x + r.w), Y(r.y)], [X(r.x + r.w), Y(r.y + r.d)], [X(r.x), Y(r.y + r.d)]] })));
  n("level", "level_0", "building_0", { level: 0, children: kids }); n("building", "building_0", "site_0", { name: p.name, position: [0, 0, 0], rotation: [0, 0, 0], children: ["level_0"] }); n("site", "site_0", null, { polygon: { type: "polygon", points: [[-m, -m], [m, -m], [m, m], [-m, m]] }, children: ["building_0"] });
  return JSON.stringify({ nodes: N, rootNodeIds: ["site_0"], collections: {} }, null, 1);
}

// column names are the ones OpenConstructionERP's spreadsheet importer recognises
export function boqCsv(p, A) {
  const c = v => { let s = String(v); if (/^[=+\-@\t]/.test(s) && !/^-?[\d.]+$/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  return "\ufeff" + [["Pos", "Description", "Unit", "Quantity", "Unit Rate"], ...A.Q.map((q, i) => ["01." + String(i + 1).padStart(2, "0"), q.en + " | " + q.he, q.unit, q.q, p.rates[q.id] || 0])].map(r => r.map(c).join(",")).join("\r\n") + "\r\n";
}

export function dxf(p, A) {
  const o = [], g = (...a) => { for (let i = 0; i < a.length; i += 2) o.push(String(a[i]), String(a[i + 1])); }, u = s => [...String(s)].map(c => c.charCodeAt(0) < 128 ? c : "\\U+" + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")).join("");
  const LY = { WALL_EXT: 7, WALL_PART: 8, WALL_MAMAD: 1, RAIL: 4, DOOR: 30, WINDOW: 5, ROOM: 3 }, line = (l, x0, y0, x1, y1) => g(0, "LINE", 8, l, 10, x0.toFixed(3), 20, (-y0).toFixed(3), 11, x1.toFixed(3), 21, (-y1).toFixed(3)), rect = (l, x0, y0, x1, y1) => { line(l, x0, y0, x1, y0); line(l, x1, y0, x1, y1); line(l, x1, y1, x0, y1); line(l, x0, y1, x0, y0); }, text = (x, y, h, s) => g(0, "TEXT", 8, "ROOM", 10, x.toFixed(3), 20, (-y).toFixed(3), 40, h, 1, u(s));
  g(0, "SECTION", 2, "HEADER", 9, "$ACADVER", 1, "AC1009", 9, "$INSUNITS", 70, 6, 0, "ENDSEC", 0, "SECTION", 2, "TABLES", 0, "TABLE", 2, "LAYER", 70, Object.keys(LY).length); Object.entries(LY).forEach(([n, c]) => g(0, "LAYER", 2, n, 70, 0, 62, c, 6, "CONTINUOUS")); g(0, "ENDTAB", 0, "ENDSEC", 0, "SECTION", 2, "ENTITIES");
  A.ws.forEach(w => { const l = { ext: "WALL_EXT", part: "WALL_PART", mamad: "WALL_MAMAD", rail: "RAIL" }[w.kind], R = (l2, a, b, t) => w.o === "h" ? rect(l2, a, w.c - t / 2, b, w.c + t / 2) : rect(l2, w.c - t / 2, a, w.c + t / 2, b); let s = w.e0; [...w.op].sort((a, b) => a.pos - b.pos).forEach(q => { R(l, s, q.pos - q.q.w / 2, w.t); R(q.q.k === "door" ? "DOOR" : "WINDOW", q.pos - q.q.w / 2, q.pos + q.q.w / 2, q.q.k === "door" ? 0.05 : w.t / 2); s = q.pos + q.q.w / 2; }); R(l, s, w.e1, w.t); });
  A.rooms.forEach(({ r, n }) => { text(n.x + 0.2, n.y + n.d / 2, 0.22, r.name); text(n.x + 0.2, n.y + n.d / 2 + 0.35, 0.18, n.area.toFixed(1) + " m2  " + n.w.toFixed(2) + "x" + n.d.toFixed(2)); });
  g(0, "ENDSEC", 0, "EOF"); return o.join("\r\n") + "\r\n";
}
