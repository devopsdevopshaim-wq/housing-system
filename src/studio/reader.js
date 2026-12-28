/* Reads a real IFC model (Revit, ArchiCAD, Pascal, our own export…) inside the browser.
   web-ifc (MPL-2.0, That Open Company). The file never leaves the device. */
import * as W from "web-ifc";
const val = v => v == null ? null : typeof v === "object" && "value" in v ? v.value : v, name = o => val(o.LongName) || val(o.Name) || "";
export async function read(bytes, wasmPath) {
  const api = new W.IfcAPI(); api.SetWasmPath(wasmPath, true); await api.Init(undefined, true); try { api.SetLogLevel(W.LogLevel.LOG_LEVEL_OFF); } catch (e) { /* older builds */ }
  const id = api.OpenModel(bytes, { COORDINATE_TO_ORIGIN: true }); if (id < 0) throw new Error("open");
  try {
    const ids = t => { const v = api.GetLineIDsWithType(id, t), o = []; for (let i = 0; i < v.size(); i++) o.push(v.get(i)); return o; }, line = i => { try { return api.GetLine(id, i); } catch (e) { return null; } };
    const app = ids(W.IFCAPPLICATION).map(line).filter(Boolean).map(a => [val(a.ApplicationFullName), val(a.Version)].filter(Boolean).join(" "))[0] || "", prj = line(ids(W.IFCPROJECT)[0]), schema = api.GetModelSchema(id);
    // unit scale for values stored in the file (geometry already arrives in metres)
    let area = 1; ids(W.IFCSIUNIT).map(line).filter(Boolean).forEach(u => { if (val(u.UnitType) === "AREAUNIT") area = ({ MILLI: 1e-6, CENTI: 1e-4 })[val(u.Prefix)] || 1; }); ids(W.IFCCONVERSIONBASEDUNIT).map(line).filter(Boolean).forEach(u => { if (val(u.UnitType) === "AREAUNIT" && /foot/i.test(val(u.Name) || "")) area = 0.09290304; });
    const meshes = [], sp = new Map(ids(W.IFCSPACE).map(i => [i, { id: i, area: 0, src: "", fp: 0 }]));
    const T = [["קירות", ["IFCWALL", "IFCWALLSTANDARDCASE"]], ["תקרות ורצפות", ["IFCSLAB"]], ["עמודים", ["IFCCOLUMN"]], ["קורות", ["IFCBEAM"]], ["דלתות", ["IFCDOOR"]], ["חלונות", ["IFCWINDOW"]], ["מדרגות", ["IFCSTAIR", "IFCSTAIRFLIGHT"]], ["ריהוט", ["IFCFURNISHINGELEMENT", "IFCFURNITURE"]], ["קומות", ["IFCBUILDINGSTOREY"]]];
    const counts = T.map(([he, k]) => [he, k.reduce((s, x) => s + (W[x] ? ids(W[x]).length : 0), 0)]).filter(x => x[1]);
    let tris = 0; const MAX = 4e6;
    const take = (m, space) => { const g = m.geometries; for (let i = 0; i < g.size(); i++) { const q = g.get(i), G = api.GetGeometry(id, q.geometryExpressID), v = api.GetVertexArray(G.GetVertexData(), G.GetVertexDataSize()), ix = api.GetIndexArray(G.GetIndexData(), G.GetIndexDataSize()), M = q.flatTransformation;
      if (space) { const P = k => { const x = v[k * 6], y = v[k * 6 + 1], z = v[k * 6 + 2]; return [M[0] * x + M[4] * y + M[8] * z + M[12], M[2] * x + M[6] * y + M[10] * z + M[14]]; }; let a = 0; for (let k = 0; k < ix.length; k += 3) { const p = P(ix[k]), r = P(ix[k + 1]), s = P(ix[k + 2]); a += Math.abs((r[0] - p[0]) * (s[1] - p[1]) - (s[0] - p[0]) * (r[1] - p[1])) / 2; } space.fp += a / 2; }
      else if (tris < MAX) { tris += ix.length / 3; const pos = new Float32Array(v.length / 2), nor = new Float32Array(v.length / 2); for (let k = 0, j = 0; k < v.length; k += 6, j += 3) { pos.set(v.subarray(k, k + 3), j); nor.set(v.subarray(k + 3, k + 6), j); } meshes.push({ pos, nor, ix: new Uint32Array(ix), m: [...M], c: [q.color.x, q.color.y, q.color.z, q.color.w] }); } G.delete(); } };
    api.StreamAllMeshes(id, m => take(m, null)); if (sp.size) api.StreamAllMeshesWithTypes(id, [W.IFCSPACE], m => { const s = sp.get(m.expressID); if (s) take(m, s); });
    ids(W.IFCRELDEFINESBYPROPERTIES).forEach(i => { const r = line(i); if (!r) return; const tg = (r.RelatedObjects || []).map(o => sp.get(val(o))).filter(Boolean); if (!tg.length) return; const d = line(val(r.RelatingPropertyDefinition)); if (!d) return;
      (d.Quantities || []).map(q => line(val(q))).filter(Boolean).forEach(q => { const a = val(q.AreaValue), n = val(q.Name) || ""; if (a > 0 && /floor.?area|^area$|gsa.*area|^net/i.test(n)) tg.forEach(s => { if (!s.src || /net/i.test(n)) { s.area = a * area; s.src = "רשום במודל"; } }); });
      (d.HasProperties || []).map(q => line(val(q))).filter(Boolean).forEach(q => { const a = +val(q.NominalValue); if (a > 0 && /^(area|net.*area|שטח)$/i.test(val(q.Name) || "")) tg.forEach(s => { if (!s.src) { s.area = a * area; s.src = "רשום במודל"; } }); }); });
    const spaces = [...sp.values()].map(s => { const l = line(s.id) || {}; if (!s.src) { s.area = s.fp; s.src = "חושב מהגיאומטריה"; } return { name: name(l) || "חלל", area: s.area, src: s.src, geo: s.fp, ext: val(l.PredefinedType) === "EXTERNAL" }; }).filter(s => s.area > 0.05);
    return { schema, app, project: prj ? name(prj) : "", counts, spaces, meshes, tris: Math.round(tris), cut: tris >= MAX };
  } finally { api.CloseModel(id); }
}
