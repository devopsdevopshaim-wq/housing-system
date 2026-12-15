/* DiraFinder · תיק שכונה — planning, urban renewal, TAMA 38 and what is being built, per neighbourhood.
   Data: plans-data branch (tools/fetch-plans.mjs, weekly) with a bundled fallback in assets/data/plans/. */
(function () {
  "use strict";
  var REPO = "devopsdevopshaim-wq/housing-system";
  var RAW = "https://raw.githubusercontent.com/" + REPO + "/plans-data/";
  var LOCAL = "assets/data/plans/";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var fmt = function (n) { return Math.round(n || 0).toLocaleString("he-IL"); };
  var yr = function (d) { return d ? d.slice(0, 4) : ""; };
  var NOW = new Date().getFullYear();

  function load(path) {
    var ctl = window.AbortController ? new AbortController() : null;
    if (ctl) setTimeout(function () { ctl.abort(); }, 9000);
    return fetch(RAW + path, ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .catch(function () { return fetch(LOCAL + path).then(function (r) { if (!r.ok) throw new Error("no data"); return r.json(); }); });
  }

  /* ---------- phases & outlook ---------- */
  var PH = {
    built:    { he: "בביצוע / נבנה עכשיו", c: "var(--a-built)" },
    approved: { he: "מאושרת", c: "var(--a-appr)" },
    deposit:  { he: "בהפקדה", c: "var(--a-dep)" },
    planning: { he: "בתכנון", c: "var(--a-plan)" }
  };
  // typical years from today until people live there — Israeli averages, stated as ranges
  var HORIZON = { built: [1, 3], approved: [4, 8], deposit: [6, 11], planning: [9, 15] };
  function renewalPhase(r) {
    if (/^כן/.test(r.underway || "")) return "built";
    var s = r.status || "";
    if (/מאושרת|אחרי רישוי|בתוקף/.test(s)) return "approved";
    if (/הפקדה/.test(s)) return "deposit";
    return "planning";
  }
  // an approved plan from more than ~8 years ago has usually been built already (or is stuck): keep it out of the outlook
  function stale(p) { return p.ph === "approved" && +(p.appr || p.upd || "0").slice(0, 4) < NOW - 8; }
  function outlook(h) {
    var u = { built: 0, approved: 0, deposit: 0, planning: 0 }, renewU = 0;
    (h.plans || []).forEach(function (p) { if (p.du > 0 && u[p.ph] != null && !stale(p)) u[p.ph] += p.du; });
    (h.renewal || []).forEach(function (r) { var ph = renewalPhase(r); renewU += r.add || 0; if (!(h.plans || []).some(function (p) { return p.c && r.c && Math.abs(p.c[0] - r.c[0]) < 1e-4 && Math.abs(p.c[1] - r.c[1]) < 1e-4; })) u[ph] += r.add || 0; });
    var tlvBuild = (h.permits || []).filter(function (p) { return /בבניה/.test(p.stage); }).reduce(function (s, p) { return s + (p.du || 0); }, 0);
    u.built += tlvBuild;
    var total = u.built + u.approved + u.deposit + u.planning;
    var sites = (h.sites || []).length + (h.osm || []).length;
    var level = total < 150 ? 0 : total < 900 ? 1 : total < 2500 ? 2 : 3;
    return { u: u, total: total, renewU: renewU, sites: sites, level: level };
  }
  var LEVEL = [
    ["שקטה תכנונית", "מעט תכניות מגורים חדשות. מה שקיים כנראה יישאר כך בשנים הקרובות — פחות רעש בנייה, ופחות הזדמנויות התחדשות לבניינים ישנים."],
    ["התחדשות מתונה", "כמה תכניות ופרויקטים נקודתיים. צפו לאתרי בנייה ספורים ולתוספת דיור הדרגתית."],
    ["שכונה בתנופה", "היקף משמעותי של יחידות דיור בתכנון ובביצוע. צפו לשנים של בנייה סביב, ובמקביל לשדרוג מבנים, תשתיות ושירותים."],
    ["שינוי פני השכונה", "אלפי יחידות דיור בצנרת. בעוד עשור השכונה תיראה אחרת: יותר מגדלים, יותר תושבים, עומס תחבורה ובנייה ממושך — ולצידו עליית ערך אפשרית לבניינים שבתוך מתחמים."]
  ];

  /* ---------- map (blue lines) ---------- */
  function project(c0) {
    var kx = 111320 * Math.cos(c0[1] * Math.PI / 180), ky = 110540;
    return function (p) { return [(p[0] - c0[0]) * kx, -(p[1] - c0[1]) * ky]; };
  }
  function pathOf(rings, P, s) {
    return rings.map(function (r) { return "M" + r.map(function (p) { var q = P(p); return (q[0] * s).toFixed(1) + "," + (q[1] * s).toFixed(1); }).join("L") + "Z"; }).join("");
  }
  function drawMap(h, geo) {
    var R = h.p === "hood" ? 760 : 1150, W = 600, s = (W / 2) / R, P = project(h.c);
    var g = ['<svg viewBox="' + (-W / 2) + " " + (-W / 2) + " " + W + " " + W + '" role="img" aria-label="מפת תכניות סביב ' + esc(h.hood) + '">',
      '<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--a-renew-bg)"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--a-renew)" stroke-width="2.2"/></pattern>',
      '<clipPath id="disk"><circle r="' + (W / 2 - 2) + '"/></clipPath></defs>',
      '<circle class="m-disk" r="' + (W / 2 - 2) + '"/>', '<g clip-path="url(#disk)">'];
    for (var i = -3; i <= 3; i++) g.push('<line class="m-grid" x1="' + (i * W / 6) + '" y1="-300" x2="' + (i * W / 6) + '" y2="300"/><line class="m-grid" y1="' + (i * W / 6) + '" x1="-300" y2="' + (i * W / 6) + '" x2="300"/>');
    var order = { planning: 0, deposit: 1, approved: 2 };
    (geo.plans || []).slice().sort(function (a, b) { return (order[a.ph] || 0) - (order[b.ph] || 0); }).forEach(function (p) {
      g.push('<path class="m-plan ph-' + p.ph + '" data-num="' + esc(p.num) + '" d="' + pathOf(p.g, P, s) + '"><title>' + esc(p.name) + " · " + PH[p.ph].he + (p.du ? " · +" + fmt(p.du) + ' יח״ד' : "") + "</title></path>");
    });
    (geo.renewal || []).forEach(function (r) { g.push('<path class="m-renew" d="' + pathOf(r.g, P, s) + '"><title>' + esc(r.name) + " · התחדשות עירונית · +" + fmt(r.add) + ' יח״ד</title></path>'); });
    (geo.permits || []).forEach(function (p) { g.push('<path class="m-site' + (p.t38 ? " t38" : "") + '" d="' + pathOf(p.g, P, s) + '"><title>' + esc(p.addr) + " · " + esc(p.stage) + (p.t38 ? " · תמ״א 38" : "") + "</title></path>"); });
    (geo.sites || []).forEach(function (p) { g.push('<path class="m-site" d="' + pathOf(p.g, P, s) + '"><title>' + esc(p.addr || "אתר בנייה") + " · " + esc(p.stage) + "</title></path>"); });
    g.push("</g>");
    // scale bar and centre mark (the neighbourhood point)
    var bar = 200 * s;
    g.push('<g class="m-scale" transform="translate(' + (W / 2 - 60 - bar) + "," + (W / 2 - 34) + ')"><line x1="0" x2="' + bar.toFixed(1) + '" y1="0" y2="0"/><line x1="0" x2="0" y1="-5" y2="5"/><line x1="' + bar.toFixed(1) + '" x2="' + bar.toFixed(1) + '" y1="-5" y2="5"/><text x="' + (bar / 2).toFixed(1) + '" y="-8">200 מ׳</text></g>');
    g.push('<g class="m-me"><circle r="7"/><circle r="17" class="ring"/></g><text class="m-n" x="0" y="' + (-W / 2 + 26) + '">צפון ↑</text></svg>');
    return g.join("");
  }

  /* real base map with the same layers (Leaflet + OpenStreetMap tiles) */
  var lmap = null;
  function cssv(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function leafletMap(h, geo) {
    if (lmap) { lmap.remove(); lmap = null; }
    var R = h.p === "hood" ? 760 : 1150;
    $("#aMap").innerHTML = '<div id="aLeaf" class="a-leaf"></div><figcaption>קווים כחולים: גבולות התכניות כפי שהן רשומות במנהל התכנון. לחיצה על תכנית מציגה אותה ברשימה.</figcaption>';
    lmap = L.map("aLeaf", { scrollWheelZoom: false, attributionControl: true }).setView([h.c[1], h.c[0]], h.p === "hood" ? 15 : 14);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · תכניות: מנהל התכנון' }).addTo(lmap);
    var ll = function (rings) { return rings.map(function (r) { return r.map(function (p) { return [p[1], p[0]]; }); }); };
    var col = { approved: cssv("--a-appr"), deposit: cssv("--a-dep"), planning: cssv("--a-plan") };
    var order = { planning: 0, deposit: 1, approved: 2 };
    (geo.plans || []).slice().sort(function (a, b) { return (order[a.ph] || 0) - (order[b.ph] || 0); }).forEach(function (p) {
      L.polygon(ll(p.g), { color: col[p.ph], weight: 2, fillOpacity: 0.08, dashArray: p.ph === "planning" ? "3 4" : p.ph === "deposit" ? "8 4" : null })
        .bindTooltip(esc(p.name) + "<br>" + PH[p.ph].he + (p.du ? " · +" + fmt(p.du) + ' יח״ד' : ""), { sticky: true, direction: "top" })
        .on("click", function () { focusPlan(p.num); }).addTo(lmap);
    });
    (geo.renewal || []).forEach(function (r) { L.polygon(ll(r.g), { color: cssv("--a-renew"), weight: 2.5, fillOpacity: 0.22 }).bindTooltip(esc(r.name) + "<br>התחדשות עירונית · +" + fmt(r.add) + ' יח״ד', { sticky: true }).addTo(lmap); });
    (geo.permits || []).concat(geo.sites || []).forEach(function (p) { L.polygon(ll(p.g), { color: p.t38 ? cssv("--brass") : cssv("--a-built"), weight: 1, fillOpacity: 0.65 }).bindTooltip(esc(p.addr || "אתר בנייה") + "<br>" + esc(p.stage) + (p.t38 ? " · תמ״א 38" : ""), { sticky: true }).addTo(lmap); });
    L.circle([h.c[1], h.c[0]], { radius: R, color: cssv("--ink"), weight: 1, dashArray: "2 6", fill: false, interactive: false }).addTo(lmap);
    L.circleMarker([h.c[1], h.c[0]], { radius: 6, color: "#fff", weight: 2, fillColor: cssv("--ink"), fillOpacity: 1 }).bindTooltip("מרכז השכונה").addTo(lmap);
  }
  function focusPlan(num) {
    var li = document.querySelector('#aPlans .pl[data-num="' + (window.CSS && CSS.escape ? CSS.escape(num) : num) + '"]'); if (!li) return;
    li.hidden = false; li.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    li.classList.add("flash"); setTimeout(function () { li.classList.remove("flash"); }, 1600);
  }

  /* ---------- sections ---------- */
  function chip(n, label, tone) { return '<div class="a-sig' + (tone ? " " + tone : "") + '"><b>' + n + "</b><span>" + label + "</span></div>"; }
  function timeline(o) {
    var max = 16, rows = ["built", "approved", "deposit", "planning"].map(function (k) {
      var hz = HORIZON[k], u = o.u[k];
      return '<div class="tl-row' + (u ? "" : " empty") + '"><span class="tl-k"><i style="background:' + PH[k].c + '"></i>' + PH[k].he + '</span><span class="tl-track">' +
        '<span class="tl-bar" style="inset-inline-start:' + (hz[0] / max * 100) + "%;width:" + ((hz[1] - hz[0]) / max * 100) + "%;background:" + PH[k].c + '"></span>' +
        '</span><span class="tl-u">' + (u ? "+" + fmt(u) : "—") + "</span></div>";
    }).join("");
    var axis = [0, 5, 10, 15].map(function (y) { return '<span style="inset-inline-start:' + (y / max * 100) + '%">' + (NOW + y) + "</span>"; }).join("");
    return '<div class="tl">' + rows + '<div class="tl-axis"><span class="tl-k"></span><span class="tl-track">' + axis + '</span><span class="tl-u"></span></div></div>';
  }
  function planRow(p) {
    var dates = [p.recv && "הוגשה " + yr(p.recv), p.dep && "הופקדה " + yr(p.dep), p.appr && "אושרה " + yr(p.appr)].filter(Boolean).join(" · ");
    return '<li class="pl ph-' + p.ph + (stale(p) ? " stale" : "") + '" data-num="' + esc(p.num) + '"><div class="pl-h"><span class="pl-ph">' + PH[p.ph].he + (stale(p) ? " · ייתכן שכבר מומשה" : "") + "</span><b>" + esc(p.name || p.num) + '</b></div>' +
      '<div class="pl-m"><span class="mono">' + esc(p.num) + "</span>" + (p.du ? '<span class="pl-du">' + (p.du > 0 ? "+" : "") + fmt(p.du) + ' יח״ד</span>' : "") +
      (p.dunam ? "<span>" + p.dunam + " דונם</span>" : "") + (dates ? "<span>" + dates + "</span>" : "") + "</div>" +
      (p.goal ? '<p class="pl-g">' + esc(p.goal) + (p.goal.length >= 318 ? "…" : "") + "</p>" : "") +
      '<div class="pl-a"><span class="pl-st">סטטוס במנהל התכנון: ' + esc(p.st || p.stage) + "</span>" + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">התכנית באתר מנהל התכנון ↗</a>' : "") + "</div></li>";
  }
  function renewRow(r) {
    var ph = renewalPhase(r);
    return '<li class="rn ph-' + ph + '"><div class="pl-h"><span class="pl-ph">' + esc(r.track || "התחדשות") + "</span><b>" + esc(r.name) + "</b></div>" +
      '<div class="rn-u"><span><small>קיים</small>' + fmt(r.exist) + '</span><em>→</em><span><small>אחרי</small>' + fmt(r.total) + '</span><span class="pl-du">+' + fmt(r.add) + ' יח״ד</span></div>' +
      '<div class="pl-m"><span>' + esc(r.status) + "</span>" + (r.year ? "<span>תוקף " + esc(r.year) + "</span>" : "") + (r.declared ? "<span>הוכרז " + esc(String(r.declared).slice(-4)) + "</span>" : "") + (/^כן/.test(r.underway || "") ? '<span class="pl-du">בביצוע</span>' : "") + "</div>" +
      '<div class="pl-a">' + (r.plan ? '<span class="mono">' + esc(r.plan) + "</span>" : "") + (r.mavat ? '<a href="' + esc(r.mavat) + '" target="_blank" rel="noopener noreferrer">התכנית ↗</a>' : "") + (r.map ? '<a href="' + esc(r.map) + '" target="_blank" rel="noopener noreferrer">במפה הממשלתית ↗</a>' : "") + "</div></li>";
  }
  function tidy(t) { t = String(t || "").replace(/(\s*[,;]\s*)+/g, ", ").replace(/^[,;\s.]+|[,;\s]+$/g, ""); return (t.match(/[\u0590-\u05FFa-zA-Z]/g) || []).length < 12 ? "" : t; }
  function buildingNow(h) {
    var L = [];
    (h.sites || []).forEach(function (s) { L.push({ t: s.addr || "אתר בנייה", m: [s.stage, tidy(s.use) || "", s.start && "החלה " + yr(s.start), s.dev].filter(Boolean), d: tidy(s.what), src: "עיריית תל אביב-יפו · אתרי בנייה" }); });
    (h.permits || []).filter(function (p) { return /בבניה|קיים היתר/.test(p.stage); }).forEach(function (p) {
      L.push({ t: p.addr || "בקשה " + p.req, m: [p.stage, p.du && p.du + ' יח״ד', p.t38 && "תמ״א 38", p.permit && "היתר " + yr(p.permit)].filter(Boolean), d: tidy(p.what), src: "עיריית תל אביב-יפו · היתרי בנייה", sim: p.sim, t38: p.t38 });
    });
    if (!(h.sites || []).length) (h.osm || []).forEach(function (s) { L.push({ t: s.name || "אתר בנייה", m: ["מסומן במפה כאתר בנייה", s.lv && s.lv + " קומות", fmt(s.area) + " מ״ר שטח אתר"].filter(Boolean), src: "OpenStreetMap" }); });
    return L;
  }
  function tamaBlock(h) {
    var tl = /תל אביב/.test(h.city), S = h.permitStats;
    var local;
    if (tl && S) {
      var by = S.t38ByStage || {};
      local = S.t38
        ? '<div class="t38-n"><b>' + fmt(S.t38) + "</b> בקשות והיתרים במסלול תמ״א 38 ברדיוס השכונה" + (S.t38new ? " · מתוכם " + fmt(S.t38new) + " הריסה ובנייה מחדש (38/2)" : "") + '</div><div class="t38-by">' +
          Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }).map(function (k) { return "<span>" + esc(k) + " <b>" + by[k] + "</b></span>"; }).join("") + "</div>" +
          '<p class="a-fine">מתוך ' + fmt(S.total) + " בקשות והיתרי בנייה פעילים ברדיוס (עיריית תל אביב-יפו). השלב הוא פעילות הרישוי האחרונה בבניין.</p>"
        : "<p>לא נמצאו בקשות תמ״א 38 ברדיוס השכונה בשכבת ההיתרים של העירייה.</p>";
    } else local = "<p>אין מאגר ארצי פתוח של בקשות תמ״א 38. לתל אביב-יפו יש שכבת היתרים פתוחה והיא מוצגת בשכונות העיר; כאן הבדיקה נעשית בוועדה המקומית או באתר הרישוי של העירייה, לפי כתובת.</p>";
    return '<div class="t38"><div class="t38-law"><b>המצב החוקי (דצמבר 2026):</b> תמ״א 38 פקעה ב־18 במאי 2026. היתרים שניתנו, ובקשות שהוגשו לפני הפקיעה, ממשיכים לפי הוראות המעבר. בקשות חדשות מוגשות במסלול <b>חלופת שקד</b> (תיקון 139 לחוק התכנון והבנייה) או לפי תכנית התחדשות עירונית של העיר — והתנאים משתנים מעיר לעיר.</div>' + local + "</div>";
  }
  function checklist(h, o) {
    var L = [
      "הורידו את התכנית התקפה של המגרש (תב״ע) ובדקו ייעוד, זכויות בנייה ומה כבר נוצל.",
      o.u.deposit + o.u.planning > 0 ? "יש תכניות בהפקדה או בתכנון סביב: בדקו אם המגרש שלכם בתוך הקו הכחול, ומה התאריך האחרון להגשת התנגדויות." : "",
      (h.renewal || []).length ? "הבניין בתוך מתחם התחדשות? בקשו מהמוכר את ההסכם עם היזם, שלב החתימות ולוח הזמנים. דירה במתחם שווה יותר — אבל גם נתקעת שנים." : "",
      o.sites ? "יש אתרי בנייה פעילים בסביבה: בקרו בשעות העבודה, ובדקו כמה זמן נותר עד הגמר." : "",
      "בקשו מהעירייה מידע תכנוני (טופס 'מידע להיתר') ובדקו חריגות בנייה בתיק הבניין.",
      "תמ״א 38 / חלופת שקד: אם יש בקשה פתוחה בבניין, מי היזם ובאיזה שלב — זה משפיע על המחיר ועל השנים הקרובות."
    ];
    return '<ul class="chk">' + L.filter(Boolean).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }
  function href3d(h) {
    return "projects3d.html#l=area&lat=" + h.c[1] + "&lon=" + h.c[0] + "&g=0&k=" + encodeURIComponent("שכונה") + "&r=0&s=0&f=0&p=0&d=" + encodeURIComponent(h.hood) + "&c=" + encodeURIComponent(h.city) + "&area=1&pl=" + h.i;
  }

  function render(h, D) {
    var o = outlook(h), lv = LEVEL[o.level];
    var plans = (h.plans || []).slice().sort(function (a, b) { var k = { approved: 0, deposit: 1, planning: 2 }; return (k[a.ph] - k[b.ph]) || ((b.du || 0) - (a.du || 0)); });
    var now = buildingNow(h);
    document.title = "תיק שכונה · " + h.hood + ", " + h.city + " · DiraFinder";
    $("#aBody").innerHTML =
      '<header class="a-head"><p class="kicker">תיק שכונה · תכנון, התחדשות ובנייה</p><h1>' + esc(h.hood) + " <span>" + esc(h.city) + "</span></h1>" +
      '<p class="a-lede">' + esc(lv[0]) + " — " + esc(lv[1]) + "</p>" +
      '<div class="a-sigs">' + chip(fmt(o.total), 'יח״ד בדרך — בכל השלבים', "") + chip((h.renewal || []).length, "מתחמי התחדשות עירונית", "") + chip(plans.length, "תכניות מגורים פעילות", "") + chip(now.length, "פרויקטים בבנייה / בהיתר", o.sites ? "hot" : "") + "</div>" +
      '<div class="a-cta"><a class="a-3d" href="' + href3d(h) + '"><b>השכונה בתלת־ממד</b><small>עם קווי התכניות, מתחמי ההתחדשות ואתרי הבנייה</small></a><a class="a-back" href="landing.html#search">← חזרה לחיפוש דירות</a></div></header>' +
      '<section class="a-grid"><figure class="a-map" id="aMap"><div class="a-map-wait">טוען קווי תכניות…</div></figure>' +
      '<div class="a-side"><h2>הצפי</h2><p class="a-note">כמה יחידות דיור חדשות צפויות, ומתי בערך יאוכלסו — לפי השלב שבו כל תכנית נמצאת היום.</p>' + timeline(o) +
      '<p class="a-fine">הטווחים הם ממוצעים בישראל (אישור → היתר → אכלוס), לא הבטחה. תכניות נתקעות, משתנות ולפעמים נדחות.</p>' +
      '<div class="a-legend"><span><i class="lg-appr"></i>מאושרת</span><span><i class="lg-dep"></i>בהפקדה</span><span><i class="lg-plan"></i>בתכנון</span><span><i class="lg-renew"></i>מתחם התחדשות</span><span><i class="lg-site"></i>בבנייה</span><span><i class="lg-me"></i>מרכז השכונה</span></div></div></section>' +
      '<section class="a-sec"><h2>התחדשות עירונית <small>פינוי־בינוי · מסלול רשויות · מסלול מיסוי</small></h2>' +
      ((h.renewal || []).length ? '<ul class="pls">' + h.renewal.map(renewRow).join("") + "</ul>" : '<p class="a-empty">אין מתחם התחדשות עירונית מוכרז ברדיוס השכונה' + (h.renewalCity ? " (בעיר כולה: " + h.renewalCity + " מתחמים)" : "") + ".</p>") + "</section>" +
      '<section class="a-sec"><h2>תמ״א 38 וחלופת שקד</h2>' + tamaBlock(h) + "</section>" +
      '<section class="a-sec"><h2>נבנה עכשיו <small>פרויקטים חדשים בשטח</small></h2>' +
      (now.length ? '<ul class="pls now">' + now.slice(0, 30).map(function (x) { return '<li class="nw' + (x.t38 ? " t38" : "") + '"><div class="pl-h"><b>' + esc(x.t) + '</b></div><div class="pl-m">' + x.m.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" + (x.d ? '<p class="pl-g">' + esc(x.d) + "</p>" : "") + '<div class="pl-a"><span class="pl-st">' + esc(x.src) + "</span>" + (x.sim ? '<a href="' + esc(x.sim) + '" target="_blank" rel="noopener noreferrer">הדמיה ↗</a>' : "") + "</div></li>"; }).join("") + "</ul>"
        : '<p class="a-empty">לא נמצאו אתרי בנייה ממופים ברדיוס השכונה. מחוץ לתל אביב המקור הוא OpenStreetMap, שבו לא כל אתר מסומן.</p>') + "</section>" +
      '<section class="a-sec"><h2>תכניות בנייה עתידיות <small>תב״ע שגבולן נוגע בשכונה</small></h2>' +
      (plans.length ? '<div class="pl-f" role="group" aria-label="סינון לפי שלב"><button aria-pressed="true" data-f="">הכל · ' + plans.length + "</button>" + ["approved", "deposit", "planning"].map(function (k) { var n = plans.filter(function (p) { return p.ph === k; }).length; return n ? '<button aria-pressed="false" data-f="' + k + '">' + PH[k].he + " · " + n + "</button>" : ""; }).join("") + '</div><ul class="pls" id="aPlans">' + plans.map(planRow).join("") + "</ul>"
        : '<p class="a-empty">לא נמצאו תכניות מגורים פעילות שנוגעות בשכונה.</p>') + "</section>" +
      '<section class="a-sec two"><div><h2>לפני שקונים כאן</h2>' + checklist(h, o) + '</div><div><h2>מקורות ומגבלות</h2><ul class="src">' +
      '<li><b>תכניות:</b> מנהל התכנון, מערכת XPLAN (שכבת הקווים הכחולים). נכללות תכניות מגורים שגבולן נוגע ברדיוס ' + (h.p === "hood" ? "~700" : "~1,100") + ' מ׳ מנקודת השכונה; תכניות ארציות ומחוזיות והודעות סעיף 77/78 לא נכללות.</li>' +
      "<li><b>התחדשות עירונית:</b> משרד הבינוי והשיכון, data.gov.il. המיקום נלקח מגבול התכנית ב־XPLAN" + (D.renewalLocated ? " (אותרו " + fmt(D.renewalLocated) + " מתוך " + fmt(D.renewalTotal) + " מתחמים)" : "") + ".</li>" +
      (/תל אביב/.test(h.city) ? "<li><b>היתרים ואתרי בנייה:</b> עיריית תל אביב-יפו, שכבות GIS פתוחות.</li>" : "") +
      "<li><b>אתרי בנייה:</b> OpenStreetMap (© התורמים, ODbL) — כיסוי חלקי.</li>" +
      "<li><b>נקודת השכונה</b> אותרה אוטומטית" + (h.p === "hood" ? "" : " — <b>לפי מרכז העיר</b>, כי השכונה לא אותרה; התוצאות הן סביב מרכז העיר") + ".</li>" +
      '<li>עודכן: ' + new Date(D.updated).toLocaleDateString("he-IL") + ". זה מידע לסינון ראשוני, לא חוות דעת תכנונית או משפטית — לפני חתימה בודקים מול הוועדה המקומית ושמאי.</li></ul></div></section>";
    var f = $(".pl-f");
    if (f) f.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      f.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      document.querySelectorAll("#aPlans .pl").forEach(function (li) { li.hidden = !!b.dataset.f && !li.classList.contains("ph-" + b.dataset.f); });
    });
    load("geo/" + h.i + ".json").then(function (geo) {
      if (window.L && L.map) { leafletMap(h, geo); return; }
      $("#aMap").innerHTML = drawMap(h, geo) + '<figcaption>קווים כחולים: גבולות התכניות כפי שהן רשומות במנהל התכנון. רדיוס ' + (h.p === "hood" ? "760" : "1,150") + " מ׳.</figcaption>";
      $("#aMap svg").addEventListener("click", function (e) {
        var p = e.target.closest(".m-plan"); if (!p) return;
        var li = document.querySelector('#aPlans .pl[data-num="' + (window.CSS && CSS.escape ? CSS.escape(p.dataset.num) : p.dataset.num) + '"]');
        if (li) { li.hidden = false; li.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); li.classList.add("flash"); setTimeout(function () { li.classList.remove("flash"); }, 1600); }
      });
    }).catch(function () { $("#aMap").innerHTML = '<div class="a-map-wait">המפה לא נטענה. הרשימות למטה מלאות.</div>'; });
  }

  /* ---------- picker ---------- */
  function picker(D, cur) {
    var cities = {}; D.hoods.forEach(function (h) { (cities[h.city] = cities[h.city] || []).push(h); });
    var cs = $("#aCity"), hs = $("#aHood");
    cs.innerHTML = Object.keys(cities).sort(function (a, b) { return a.localeCompare(b, "he"); }).map(function (c) { return "<option" + (cur && c === cur.city ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("");
    function fill() { hs.innerHTML = cities[cs.value].map(function (h) { return '<option value="' + esc(h.key) + '"' + (cur && h.key === cur.key ? " selected" : "") + ">" + esc(h.hood) + "</option>"; }).join(""); }
    fill();
    cs.addEventListener("change", function () { fill(); go(hs.value); });
    hs.addEventListener("change", function () { go(hs.value); });
    function go(k) { history.replaceState(null, "", "?k=" + encodeURIComponent(k)); var h = D.hoods.find(function (x) { return x.key === k; }); if (h) { open(h, D); window.scrollTo(0, 0); } }
  }

  var seq = 0;
  function open(h, D) {
    var my = ++seq; $("#aBody").setAttribute("aria-busy", "true");
    load("h/" + h.i + ".json").then(function (rec) { if (my !== seq) return; render(rec, D); $("#aBody").removeAttribute("aria-busy"); })
      .catch(function () { $("#aBody").innerHTML = '<p class="a-empty">תיק השכונה לא נטען. נסו לרענן בעוד רגע.</p>'; });
  }
  load("plans.json").then(function (D) {
    var k = new URLSearchParams(location.search).get("k");
    var h = (k && D.hoods.find(function (x) { return x.key === k; })) || (k && D.hoods.find(function (x) { return x.key.split("|")[0] === k.split("|")[0]; })) || D.hoods[0];
    picker(D, h); open(h, D);
    window.DF_AREA = { D: D, outlook: outlook };
  }).catch(function () { $("#aBody").innerHTML = '<p class="a-empty">נתוני התכנון לא נטענו. נסו לרענן בעוד רגע.</p>'; });
})();
