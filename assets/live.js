/* DiraFinder · V8 — live official data.
   Loads live.json (refreshed every 6h by .github/workflows/live-data.yml into the
   `live-data` branch; falls back to the copy bundled with the site), feeds the
   mortgage engine real rates, and renders the "נתונים חיים" view. */
(function () {
  "use strict";
  var RAW = "https://raw.githubusercontent.com/devopsdevopshaim-wq/housing-system/live-data/live.json";
  var LOCAL = "assets/data/live.json";
  var HE = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return n == null ? "—" : Math.round(n).toLocaleString("he-IL"); }
  function mo(ym) { return ym ? HE[+ym.slice(5, 7) - 1] + " " + ym.slice(0, 4) : "—"; }
  function dmy(d) { return d ? +d.slice(8, 10) + "." + +d.slice(5, 7) + "." + d.slice(0, 4) : "—"; }
  function pct(v, sign) { return v == null ? "—" : (sign && v > 0 ? "+" : "") + v.toFixed(1) + "%"; }
  function p2(v) { return v == null ? "—" : v.toFixed(2) + "%"; }
  function src(t, u) { return '<p class="lv-src">מקור: ' + (u ? '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + t + " ↗</a>" : t) + "</p>"; }
  function kpi(l, v, s, cls) { return '<div class="lv-k' + (cls ? " " + cls : "") + '"><span class="l">' + l + '</span><b class="v">' + v + '</b><span class="s">' + s + "</span></div>"; }

  /* ---- tiny SVG line chart ---- */
  function chart(series, opt) {
    opt = opt || {};
    var W = 640, H = 200, P = { l: 38, r: 12, t: 12, b: 26 }, all = [];
    series.forEach(function (s) { s.pts.forEach(function (p) { if (p[1] != null) all.push(p[1]); }); });
    if (!all.length) return "";
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (opt.zero) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    var pad = (hi - lo) * 0.12 || 0.5; lo -= pad; hi += pad;
    var n = Math.max.apply(null, series.map(function (s) { return s.pts.length; }));
    var x = function (i) { return P.l + (i / Math.max(1, n - 1)) * (W - P.l - P.r); };
    var y = function (v) { return P.t + (1 - (v - lo) / (hi - lo)) * (H - P.t - P.b); };
    var g = "", ticks = 4;
    for (var t = 0; t <= ticks; t++) { var v = lo + (hi - lo) * t / ticks; g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '" class="gl"/><text x="' + (P.l - 6) + '" y="' + (y(v) + 4) + '" class="ax" text-anchor="end">' + v.toFixed(opt.dec == null ? 1 : opt.dec) + (opt.unit || "") + "</text>"; }
    if (opt.zero && lo < 0 && hi > 0) g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(0) + '" y2="' + y(0) + '" class="zl"/>';
    var first = series[0].pts;
    [[0, "start"], [Math.floor((n - 1) / 2), "middle"], [n - 1, "end"]].forEach(function (a) { var i = a[0]; if (first[i]) g += '<text x="' + x(i) + '" y="' + (H - 6) + '" class="ax" text-anchor="' + a[1] + '">' + mo(first[i][0]) + "</text>"; });
    series.forEach(function (s) {
      var d = s.pts.map(function (p, i) { return p[1] == null ? null : (x(i).toFixed(1) + "," + y(p[1]).toFixed(1)); }).filter(Boolean).join(" ");
      if (s.bars) {
        var bw = (W - P.l - P.r) / n * 0.7;
        s.pts.forEach(function (p, i) { if (p[1] == null) return; var y1 = y(0); g += '<rect x="' + (x(i) - bw / 2) + '" y="' + Math.min(y(p[1]), y1) + '" width="' + bw + '" height="' + Math.abs(y(p[1]) - y1) + '" class="' + (p[1] < 0 ? "neg" : "pos") + '"><title>' + mo(p[0]) + ": " + p[1] + "%</title></rect>"; });
      } else {
        g += '<polyline points="' + d + '" class="ln" style="stroke:' + s.color + '"/>';
        var l = s.pts[s.pts.length - 1]; if (l && l[1] != null) g += '<circle cx="' + x(s.pts.length - 1) + '" cy="' + y(l[1]) + '" r="3.5" style="fill:' + s.color + '"/>';
      }
    });
    var leg = series.filter(function (s) { return s.name; }).map(function (s) { return '<span><i style="background:' + s.color + '"></i>' + s.name + "</span>"; }).join("");
    return '<figure class="lv-chart"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opt.label || "") + '" dir="ltr">' + g + "</svg>" + (leg ? '<figcaption class="lv-leg">' + leg + "</figcaption>" : "") + "</figure>";
  }

  /* ---- renderers ---- */
  function rates(L) {
    var b = L.boi, m = L.mortgage; if (!b && !m) return '<p class="lv-miss">הנתונים לא זמינים כרגע.</p>';
    var h = '<div class="lv-kpis">' +
      (b ? kpi("ריבית בנק ישראל", p2(b.rate), "בתוקף מ־" + dmy(b.since), "hl") + kpi("ריבית פריים", p2(b.prime), "בנק ישראל + 1.5%") : "") +
      (m ? kpi("קבועה צמודה (ק״צ)", p2(m.katz), "ממוצע משכנתאות חדשות · " + mo(m.month)) +
        kpi("קבועה לא צמודה (קל״צ)", p2(m.kalatz), "ממוצע · " + mo(m.month)) +
        kpi("משתנה צמודה", p2(m.v5tz), "עוגן " + p2(m.v5tzBench) + " + מרווח " + p2(m.v5tzMargin)) +
        kpi("החזר ממוצע מההכנסה", p2(m.pti), "בכל המשכנתאות החדשות") +
        kpi("תקופה ממוצעת", m.termAll ? m.termAll.toFixed(1) + " שנים" : "—", "עד הפירעון הסופי") +
        kpi("משכנתאות חדשות בחודש", fmt(m.loans), m.volume ? "בהיקף ₪" + (m.volume / 1e6).toFixed(2) + " מיליארד" : "") : "") +
      "</div>";
    if (m && m.hist) h += '<h4 class="lv-h">ריבית ממוצעת על משכנתאות חדשות, לפי חודש</h4>' + chart([
      { name: "קל״צ (לא צמודה)", color: "var(--live)", pts: m.hist.kalatz },
      { name: "ק״צ (צמודה, לפני מדד)", color: "var(--accent)", pts: m.hist.katz }], { unit: "%", dec: 1, label: "ריביות משכנתא לאורך זמן" });
    if (b && b.hist) h += '<h4 class="lv-h">ריבית בנק ישראל</h4>' + chart([{ color: "var(--ink-soft)", pts: b.hist }], { unit: "%", dec: 2, label: "ריבית בנק ישראל" });
    h += '<div class="lv-note"><b>מה זה אומר לכם:</b> אלה ממוצעים של כל המשכנתאות שניתנו בפועל בבנקים. הצעה טובה נמצאת בדרך כלל ליד הממוצע או מתחתיו. אם הבנק מציע לכם קל״צ גבוהה מ־' + p2(m && m.kalatz ? m.kalatz + 0.3 : null) + ", יש מקום למשא ומתן. מחשבון המשכנתא באתר כבר משתמש בריביות האלה. <a href=\"#calc\">למחשבון ←</a></div>";
    return h + src("בנק ישראל · ריבית בנק ישראל וריביות על הלוואות לדיור (פיקוח על הבנקים)", "https://www.boi.org.il/roles/statistics/");
  }
  function prices(L) {
    var p = L.prices; if (!p) return '<p class="lv-miss">הנתונים לא זמינים כרגע.</p>';
    var h = '<div class="lv-kpis">' +
      kpi("מדד מחירי הדירות", p.value ? p.value.toFixed(1) : "—", "בסיס " + esc(p.base) + " · " + mo(p.month), "hl") +
      kpi("שינוי בשנה", pct(p.yoy, 1), "לעומת " + mo(p.month).replace(/\d{4}$/, function (y) { return y - 1; }), p.yoy < 0 ? "dn" : "up") +
      kpi("שינוי בחודש", pct(p.mom, 1), "המדד מתפרסם באיחור של כחודשיים", p.mom < 0 ? "dn" : "up") + "</div>";
    if (p.hist) h += '<h4 class="lv-h">שינוי שנתי במחירי הדירות (%)</h4>' + chart([{ bars: true, color: "var(--live)", pts: p.hist.map(function (r) { return [r[0], r[2]]; }) }], { unit: "%", dec: 1, zero: true, label: "שינוי שנתי במחירי הדירות" });
    var D = p.districts || {}, ks = Object.keys(D);
    if (ks.length) {
      h += '<h4 class="lv-h">לפי אזור · ' + mo(D[ks[0]].month) + '</h4><div class="lv-dist">' + ks.map(function (k) {
        var d = D[k], w = Math.min(100, Math.abs(d.yoy || 0) * 15);
        return '<div class="lv-dr"><span>' + k + '</span><i class="' + ((d.yoy || 0) < 0 ? "dn" : "up") + '" style="--w:' + w + '%"></i><b>' + pct(d.yoy, 1) + "</b></div>";
      }).join("") + "</div>";
    }
    h += '<div class="lv-note"><b>איך לקרוא את זה:</b> המדד משקף עסקאות אמת שנרשמו ברשות המסים, לא מחירים מבוקשים במודעות. כשהמדד יורד, למוכרים יש פחות כוח במשא ומתן. בדקו תמיד גם עסקאות ברחוב הספציפי <a href="https://www.nadlan.gov.il/" target="_blank" rel="noopener noreferrer">ב־nadlan.gov.il ↗</a>.</div>';
    return h + src("הלמ״ס · מדד מחירי דירות (40010) · בנק ישראל · מדדים לפי מחוז", "https://www.cbs.gov.il/");
  }
  function lottery(L) {
    var o = L.lotteries; if (!o) return '<p class="lv-miss">הנתונים לא זמינים כרגע.</p>';
    var cities = o.cities.map(function (c) { return { city: c[0], n: c[1], units: c[2], subs: c[3], ppm: c[4], last: c[5], odds: c[3] ? c[2] / c[3] : 0 }; });
    var h = '<div class="lv-note warn"><b>חשוב לדעת:</b> במאגר הממשלתי, ההגרלה האחרונה שתוצאותיה פורסמו התקיימה ב־' + dmy(o.latest) + '. הגרלות חדשות ותנאי ההרשמה מתפרסמים באתר התוכנית: <a href="https://www.dira.moch.gov.il/" target="_blank" rel="noopener noreferrer">dira.moch.gov.il ↗</a>. מה שמוצג כאן הוא נתוני אמת היסטוריים, שעוזרים להבין איפה הסיכוי לזכות גבוה ואיזה מחיר למ״ר צפוי.</div>';
    h += '<div class="lv-kpis">' + kpi("הגרלות במאגר", fmt(o.total), "מאז תחילת התוכנית", "hl") +
      kpi("דירות שנותרו לרכישה", fmt(o.open.reduce(function (a, x) { return a + (x.units || 0); }, 0)), o.open.length + " פרויקטים · הרשמה במשרדי הקבלן") + "</div>";
    h += '<label class="lv-filter">חיפוש עיר <input type="search" id="lvLotQ" placeholder="למשל: באר שבע" list="lvLotCities"></label><datalist id="lvLotCities">' + cities.map(function (c) { return "<option>" + esc(c.city) + "</option>"; }).join("") + "</datalist>";
    h += '<h4 class="lv-h">איפה הסיכוי הכי גבוה לזכות <small>(דירות ÷ נרשמים, בכל ההגרלות בעיר)</small></h4><div class="lv-tbl-w"><table class="lv-tbl" id="lvLotCity"><thead><tr><th>עיר</th><th>הגרלות</th><th>דירות</th><th>נרשמים</th><th>סיכוי</th><th>₪ למ״ר ממוצע</th><th>אחרונה</th></tr></thead><tbody></tbody></table></div>';
    if (o.open.length) h += '<h4 class="lv-h">פרויקטים עם הרשמה במשרדי הקבלן</h4><div class="lv-tbl-w"><table class="lv-tbl" id="lvLotOpen"><thead><tr><th>עיר</th><th>שכונה / פרויקט</th><th>יזם</th><th>דירות</th><th>₪ למ״ר</th><th>הגרלה מקורית</th></tr></thead><tbody></tbody></table></div>';
    h += '<h4 class="lv-h">הגרלות אחרונות</h4><div class="lv-tbl-w"><table class="lv-tbl" id="lvLotRecent"><thead><tr><th>תאריך</th><th>עיר</th><th>פרויקט</th><th>דירות</th><th>נרשמים</th><th>סיכוי</th><th>₪ למ״ר</th></tr></thead><tbody></tbody></table></div>';
    h += src("משרד הבינוי והשיכון · נתונים תקופתיים, תכנית דירה בהנחה · data.gov.il", "https://data.gov.il/dataset/mechir-lamishtaken");
    setTimeout(function () {
      function odds(u, s) { return s ? (u / s * 100 < 1 ? "1 ל־" + fmt(s / u) : (u / s * 100).toFixed(1) + "%") : "—"; }
      function paint() {
        var q = ($("lvLotQ").value || "").trim();
        var cs = cities.filter(function (c) { return !q || c.city.indexOf(q) >= 0; }).sort(function (a, b) { return b.odds - a.odds; }).filter(function (c) { return c.units >= 50 || q; }).slice(0, q ? 50 : 15);
        $("lvLotCity").tBodies[0].innerHTML = cs.map(function (c) { return "<tr><td>" + esc(c.city) + "</td><td>" + c.n + "</td><td>" + fmt(c.units) + "</td><td>" + fmt(c.subs) + "</td><td><b>" + odds(c.units, c.subs) + "</b></td><td>" + (c.ppm ? "₪" + fmt(c.ppm) : "—") + "</td><td>" + dmy(c.last) + "</td></tr>"; }).join("") || '<tr><td colspan="7">אין הגרלות בעיר הזו במאגר.</td></tr>';
        if ($("lvLotOpen")) $("lvLotOpen").tBodies[0].innerHTML = o.open.filter(function (x) { return !q || x.city.indexOf(q) >= 0; }).map(function (x) { return "<tr><td>" + esc(x.city) + "</td><td>" + esc(x.hood || x.project) + "</td><td>" + esc(x.dev) + "</td><td>" + fmt(x.units) + "</td><td>" + (x.ppm ? "₪" + fmt(x.ppm) : "—") + "</td><td>" + dmy(x.exec) + "</td></tr>"; }).join("") || '<tr><td colspan="6">אין פרויקטים כאלה בעיר הזו.</td></tr>';
        $("lvLotRecent").tBodies[0].innerHTML = o.recent.filter(function (x) { return !q || x.city.indexOf(q) >= 0; }).slice(0, 25).map(function (x) { return "<tr><td>" + dmy(x.exec) + "</td><td>" + esc(x.city) + "</td><td>" + esc(x.hood || x.project) + "</td><td>" + fmt(x.units) + "</td><td>" + fmt(x.subs) + "</td><td>" + odds(x.units, x.subs) + "</td><td>" + (x.ppm ? "₪" + fmt(x.ppm) : "—") + "</td></tr>"; }).join("") || '<tr><td colspan="7">אין הגרלות אחרונות בעיר הזו (מוצגות 60 האחרונות בארץ).</td></tr>';
      }
      $("lvLotQ").addEventListener("input", paint); paint();
    });
    return h;
  }
  function renewal(L) {
    var r = L.renewal; if (!r) return '<p class="lv-miss">הנתונים לא זמינים כרגע.</p>';
    var rows = r.rows.map(function (x) { return { city: x[0], name: x[1], ex: x[2], add: x[3], tot: x[4], status: x[5], yr: x[6], track: x[7], go: x[8], mavat: x[9], map: x[10], decl: x[11], plan: x[12] }; });
    var byCity = {}; rows.forEach(function (x) { var c = byCity[x.city] = byCity[x.city] || { n: 0, add: 0 }; c.n++; c.add += x.add || 0; });
    var cities = Object.keys(byCity).sort(function (a, b) { return byCity[b].n - byCity[a].n; });
    var stat = {}; rows.forEach(function (x) { var k = (x.status || "לא ידוע").replace(/\s+/g, " ").trim(); stat[k] = (stat[k] || 0) + 1; });
    var h = '<div class="lv-kpis">' + kpi("מתחמים מוכרזים", fmt(r.total), "בכל הארץ", "hl") +
      kpi("יחידות דיור נוספות", fmt(rows.reduce(function (a, x) { return a + (x.add || 0); }, 0)), "מעבר לדירות הקיימות") +
      kpi("ערים", fmt(cities.length), "עם מתחם מוכרז אחד לפחות") + "</div>";
    h += '<div class="lv-chips">' + Object.keys(stat).sort(function (a, b) { return stat[b] - stat[a]; }).slice(0, 6).map(function (k) { return "<span>" + esc(k) + " · <b>" + stat[k] + "</b></span>"; }).join("") + "</div>";
    h += '<label class="lv-filter">עיר <select id="lvRenCity">' + cities.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("") + "</select></label>" +
      '<label class="lv-filter">חיפוש מתחם / רחוב <input type="search" id="lvRenQ" placeholder="שם המתחם"></label>' +
      '<div class="lv-ren" id="lvRenList"></div>';
    h += '<div class="lv-note"><b>למה זה חשוב לקונים:</b> דירה במתחם מוכרז עשויה להתחלף בעתיד בדירה חדשה וגדולה יותר (פינוי־בינוי), אבל זה לוקח שנים, ותלוי בסטטוס התכנית. לפני שמשלמים פרמיה על "פוטנציאל", בודקים את הסטטוס, את מספר התכנית במנהל התכנון, ואם הפרויקט כבר בביצוע.</div>';
    h += src("משרד הבינוי והשיכון · מתחמי התחדשות עירונית · data.gov.il", "https://data.gov.il/dataset/urban_renewal");
    setTimeout(function () {
      var sel = $("lvRenCity"), q = $("lvRenQ");
      var want = (window.DF_LIVE_CITY || "תל אביב - יפו"); for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value.indexOf(want.split(" ")[0]) === 0) { sel.selectedIndex = i; break; }
      function paint() {
        var c = sel.value, t = (q.value || "").trim();
        var list = rows.filter(function (x) { return x.city === c && (!t || (x.name + " " + x.plan).indexOf(t) >= 0); });
        $("lvRenList").innerHTML = '<p class="lv-cnt">' + list.length + " מתחמים ב" + esc(c) + "</p>" + list.map(function (x) {
          return '<article class="lv-rc"><h5>' + esc(x.name) + '</h5><p class="st">' + esc(x.status) + (x.go === "כן" ? ' · <b class="go">בביצוע</b>' : "") + "</p>" +
            '<div class="nums"><span>קיימות <b>' + fmt(x.ex) + "</b></span><span>תוספת <b>" + fmt(x.add) + "</b></span><span>סה״כ מתוכנן <b>" + fmt(x.tot) + "</b></span></div>" +
            '<p class="meta">' + [x.track ? "מסלול " + esc(x.track) : "", x.decl ? "הוכרז " + esc(x.decl) : "", x.yr ? "תוקף " + esc(x.yr) : "", x.plan ? "תכנית " + esc(x.plan) : ""].filter(Boolean).join(" · ") + "</p>" +
            '<p class="lk">' + (/^https?:/.test(x.mavat) ? '<a href="' + esc(x.mavat) + '" target="_blank" rel="noopener noreferrer">התכנית במנהל התכנון ↗</a>' : "") + (/^https?:/.test(x.map) ? '<a href="' + esc(x.map) + '" target="_blank" rel="noopener noreferrer">על המפה ↗</a>' : "") + "</p></article>";
        }).join("");
      }
      sel.addEventListener("change", paint); q.addEventListener("input", paint); paint();
    });
    return h;
  }
  function publicH(L) {
    var o = L.publicHousing; if (!o) return '<p class="lv-miss">הנתונים לא זמינים כרגע.</p>';
    var h = '<div class="lv-kpis">' + kpi("דירות פנויות בדיור הציבורי", fmt(o.total), "נכון ל־" + dmy(o.validity), "hl") + kpi("ערים", fmt(o.cities.length), "עם דירה פנויה אחת לפחות") + "</div>";
    h += '<div class="lv-note"><b>למי זה רלוונטי:</b> דיור ציבורי מוקצה לפי זכאות של משרד הבינוי והשיכון (למשל משפחות עם הכנסה נמוכה, נכות או עולים ותיקים בהתאם לכללים). הדירות לא נמכרות בשוק החופשי. הנתון עוזר להבין באילו ערים יש מלאי זמין. <a href="https://www.gov.il/he/departments/topics/public-housing" target="_blank" rel="noopener noreferrer">תנאי הזכאות ↗</a></div>';
    h += '<div class="lv-tbl-w"><table class="lv-tbl"><thead><tr><th>עיר</th><th>דירות פנויות</th><th>לפי חדרים</th><th>חברה מנהלת</th></tr></thead><tbody>' + o.cities.slice(0, 40).map(function (c) {
      var rm = Object.keys(c[2]).sort(function (a, b) { return a - b; }).map(function (k) { return k + " חד׳: " + c[2][k]; }).join(" · ");
      return "<tr><td>" + esc(c[0]) + "</td><td><b>" + c[1] + "</b></td><td>" + rm + "</td><td>" + esc(c[3]) + "</td></tr>";
    }).join("") + "</tbody></table></div>";
    return h + src("משרד הבינוי והשיכון · דירות פנויות בדיור הציבורי · data.gov.il", "https://data.gov.il/dataset/diurtziburi");
  }

  function render(L, from) {
    window.DF_LIVE = L;
    if (window.MTG && window.MTG.applyLive) window.MTG.applyLive(L);
    try { document.dispatchEvent(new CustomEvent("df-live", { detail: L })); } catch (e) {}
    if (!$("live")) return;
    $("lvUpdated").textContent = "עודכן: " + new Date(L.updated).toLocaleString("he-IL", { dateStyle: "short", timeStyle: "short" });
    var st = L.status || {}, bad = Object.keys(st).filter(function (k) { return !st[k].ok; });
    var NAMES = { boi: "ריבית בנק ישראל", mortgage: "ריביות משכנתא", prices: "מדד מחירים", lotteries: "דירה בהנחה", renewal: "התחדשות עירונית", publicHousing: "דיור ציבורי" };
    $("lvStatus").innerHTML = '<span class="lv-dot" aria-hidden="true"></span> ' + (from === "live" ? "נתונים חיים מהעדכון האוטומטי" : "נתונים מהעותק שנשמר באתר") +
      (bad.length ? ' · <span class="warn">לא עודכנו בסבב האחרון: ' + bad.map(function (k) { return NAMES[k] || k; }).join(", ") + " (מוצג הערך הקודם)</span>" : "");
    $("lvRates").innerHTML = rates(L); $("lvPrices").innerHTML = prices(L); $("lvLottery").innerHTML = lottery(L);
    $("lvRenewal").innerHTML = renewal(L); $("lvPublic").innerHTML = publicH(L);
  }

  function load(u, ms) {
    return new Promise(function (res, rej) {
      var done = false, t = setTimeout(function () { done = true; rej(new Error("timeout")); }, ms);
      fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) { if (!done) { clearTimeout(t); res(j); } }, function (e) { if (!done) { clearTimeout(t); rej(e); } });
    });
  }
  var bundled = load(LOCAL, 15000).catch(function () { return null; });
  load(RAW + "?h=" + Math.floor(Date.now() / 36e5), 7000).then(function (live) {
    return bundled.then(function (b) { return b && b.updated > live.updated ? [b, "bundle"] : [live, "live"]; });
  }, function () { return bundled.then(function (b) { return [b, "bundle"]; }); })
    .then(function (x) {
      if (x[0]) render(x[0], x[1]);
      else if ($("lvStatus")) $("lvStatus").textContent = "לא הצלחנו לטעון את הנתונים כרגע. נסו לרענן את הדף.";
    });
})();
