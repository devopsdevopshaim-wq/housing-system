/* DiraFinder — decision help: area info (live OpenStreetMap), Google Maps links, saved & compared
   listings, budget fit, neighbourhood matcher, buy-vs-rent, readiness check.
   Everything runs in the visitor's browser; personal inputs stay in localStorage. */
(function () {
  "use strict";
  var D = window.DF_DATA; if (!D) return;
  var $ = function (x) { return document.getElementById(x); };
  var fmt = D.fmt, ils = D.ils;
  var GEO = window.HOOD_GEO || {};
  var MTG = function () { return window.MTG; };

  /* ---------- storage ---------- */
  function load(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var saved = load("df-saved", []), compare = load("df-compare", []);
  function budget() { return load("df-budget", null); }
  function byId(i) { return D.DATA[i]; }
  function num(s) { return +String(s).replace(/[^\d.]/g, "") || 0; }

  /* ---------- small helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function km(m) { return m < 1000 ? Math.round(m / 10) * 10 + " מ׳" : (m / 1000).toFixed(1) + " ק״מ"; }
  function dist(a, b, c, d) {
    var R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
    var h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function rate() { return MTG() ? MTG().blendedRate() : 0.045; }
  function pmt(loan, a, years) { if (loan <= 0) return 0; var r = a / 12, n = years * 12; return loan * r / (1 - Math.pow(1 + r, -n)); }
  function ptax(p) { return MTG() ? MTG().purchaseTax(p, "residence") : 0; }
  function geoOf(d) { return GEO[d.city + "|" + d.hood] || null; }
  function hoodStats(city, hood) {
    var a = D.AREAS[city]; if (!a) return null;
    var list = a[1].map(function (h) { var m = D.HOOD_META[city + "|" + h[0]]; return m ? { name: h[0], ppm: m.ppmS, rent: m.ppmR, trend: m.trend } : null; }).filter(Boolean);
    var me = list.filter(function (x) { return x.name === hood; })[0]; if (!me) return null;
    var avg = list.reduce(function (s, x) { return s + x.ppm; }, 0) / list.length;
    var tavg = list.reduce(function (s, x) { return s + x.trend; }, 0) / list.length;
    var sorted = list.slice().sort(function (x, y) { return x.ppm - y.ppm; });
    return { me: me, avg: avg, tavg: tavg, rank: sorted.indexOf(me) + 1, n: list.length, region: a[0] };
  }

  /* ---------- counters & compare bar ---------- */
  var bar = document.createElement("div");
  bar.className = "cmp-bar"; bar.hidden = true; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "דירות להשוואה");
  document.body.appendChild(bar);
  function syncCounts() {
    document.querySelectorAll('[data-cnt="compare"]').forEach(function (e) { e.textContent = compare.length; });
    document.querySelectorAll('[data-cnt="saved"]').forEach(function (e) { e.textContent = saved.length; });
    bar.hidden = compare.length === 0; document.body.classList.toggle("has-cmp", compare.length > 0);
    bar.innerHTML = '<span><b>' + compare.length + '</b> מתוך 3 דירות להשוואה</span><a class="btn sm" href="#dc-compare">להשוואה ←</a><button type="button" class="m-link" data-clear>ניקוי</button>';
    var c = bar.querySelector("[data-clear]"); if (c) c.addEventListener("click", function () { compare = []; save("df-compare", compare); refreshAll(); });
  }
  function toggle(list, key, id, max) {
    var i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1);
    else { if (max && list.length >= max) list.shift(); list.push(id); }
    save(key, list);
  }
  function refreshAll() { syncCounts(); renderCompare(); renderSaved(); if (D.refresh) D.refresh(); }

  /* ---------- card badge (called from the listing renderer) ---------- */
  function cardBadge(d) {
    var out = "";
    var b = budget();
    if (b && b.max > 0 && d.deal === "sale" && d.country === "IL") {
      out += d.price <= b.max
        ? '<span class="fit ok">בתקציב שלכם</span>'
        : '<span class="fit over">מעל התקציב ב־' + ils(d.price - b.max) + "</span>";
    }
    if (saved.indexOf(d.id) >= 0) out += '<span class="fit saved" aria-label="שמור">♥ שמור</span>';
    if (compare.indexOf(d.id) >= 0) out += '<span class="fit cmp">בהשוואה</span>';
    return out ? '<div class="c-fit">' + out + "</div>" : "";
  }

  /* ---------- drawer: actions, budget fit, area tabs ---------- */
  function mapLinks(d, g) {
    var q = encodeURIComponent(d.hood + ", " + d.city + ", ישראל");
    var gm = "https://www.google.com/maps/search/?api=1&query=" + (g && g.p === "hood" ? q : g ? g.lat + "," + g.lon : q);
    var sv = g ? "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" + g.lat + "," + g.lon : null;
    var wz = g ? "https://waze.com/ul?ll=" + g.lat + "," + g.lon + "&navigate=yes" : "https://waze.com/ul?q=" + q;
    return '<div class="d-maps">' +
      '<a class="mapbtn g" target="_blank" rel="noopener noreferrer" href="' + gm + '"><b>גוגל מפות</b><small>האזור על המפה</small></a>' +
      (sv ? '<a class="mapbtn sv" target="_blank" rel="noopener noreferrer" href="' + sv + '"><b>Street View</b><small>להסתובב ברחוב</small></a>' : "") +
      '<a class="mapbtn wz" target="_blank" rel="noopener noreferrer" href="' + wz + '"><b>Waze</b><small>ניווט לאזור</small></a></div>';
  }

  function checklist(d, st) {
    var L = [], house = /בית|קוטג|וילה|דו משפחתי|משק/.test(d.kind);
    if (d.deal === "rent") {
      L.push(["חוזה שכירות בכתב", "משך, אופציה להארכה, מי מתקן מה, והאם מותר להכניס חיות או לשפץ."]);
      L.push(["ביטחונות סבירים", "ערבות או צ׳קים לביטחון. לפי חוק שכירות הוגנת יש תקרה לגובה הבטוחה."]);
      L.push(["מצב הדירה בכניסה", "מצלמים כל פינה ביום הכניסה, ומצרפים לחוזה."]);
      L.push(["השוואת מחיר", "שכר הדירה הממוצע לדירה כזו באזור הוא כ־" + ils(st ? st.me.rent * (d.sqm || 80) : 0) + " לחודש."]);
      return L;
    }
    L.push(["נסח טאבו עדכני", "בעלים, משכנתאות, עיקולים והערות אזהרה. עו״ד מטעמכם בודק לפני כל חתימה."]);
    L.push(["עסקאות אמת בבניין וברחוב", "המחיר המבוקש הוא לא מחיר העסקה. משווים ב־nadlan.gov.il לפני שמציעים."]);
    if (d.saleType && d.saleType !== "regular") L.push(["זה נכס בכינוס", "נמכר כמו שהוא, בלי הצהרות מוכר. בדקו מחזיקים בנכס, חובות ולוחות זמנים לתשלום."]);
    if (house) L.push(["היתרים לכל תוספת", "בבית פרטי נפוצות תוספות בלי היתר. בודקים בתיק הבניין, וגם את גבולות המגרש ואת זכויות החכירה מול רמ״י."]);
    if (d.kind === "דירת גן" || (!house && d.floor === 0)) L.push(["רטיבות וניקוז", "קומת קרקע וגינה רגישות לרטיבות. בדק בית עם מד לחות, וגם לוודא שהגינה רשומה כהצמדה."]);
    if (/פנטהאוז|דופלקס/.test(d.kind)) L.push(["גג ואיטום", "בדקו איטום, ושהגג או המרפסת רשומים כהצמדה לדירה ולא כרכוש משותף."]);
    if (!house && d.floor >= 4) L.push(["מעלית וממ״ד", "בקומה " + d.floor + " מעלית היא חובה מעשית. בדקו גם אם יש ממ״ד בדירה או מקלט בבניין."]);
    var gap = st && d.sqm ? (d.price / d.sqm - st.me.ppm) / st.me.ppm : 0;
    if (gap >= 0.1) L.push(["המחיר גבוה מהממוצע", "כ־" + Math.round(gap * 100) + "% מעל הממוצע בשכונה. יש מקום למשא ומתן, אלא אם יש סיבה ברורה (נוף, שיפוץ, חניה)."]);
    if (gap <= -0.1) L.push(["המחיר נמוך מהממוצע", "כ־" + Math.round(-gap * 100) + "% מתחת לממוצע. כדאי להבין למה: ליקוי, בעיה ברישום, או מוכר שצריך למכור מהר."]);
    if (st && st.me.trend >= 7) L.push(["שכונה בעלייה", "עלייה של " + st.me.trend + "% בשנה. בדקו מה מניע אותה (רכבת, פרויקטים) ואם זה נמשך."]);
    var b = budget();
    if (b && b.max > 0 && d.price > b.max) L.push(["מעל התקציב שבדקתם", "המחיר גבוה ב־" + ils(d.price - b.max) + " מהתקציב לפי המחשבון המהיר. בדקו שוב במחשבון המלא לפני שמגישים הצעה."]);
    L.push(["תכניות בנייה סביב", "במבא״ת ובגוב־מפ: מה מתוכנן לידכם, כולל התחדשות עירונית בבניין עצמו."]);
    return L;
  }

  function drawer(d, body) {
    if (d.country !== "IL") return;
    var g = geoOf(d), st = hoodStats(d.city, d.hood), b = budget();
    var isSaved = saved.indexOf(d.id) >= 0, inCmp = compare.indexOf(d.id) >= 0;
    var html = '<div class="d-block d-actions">' +
      '<button type="button" class="act" data-act="save" aria-pressed="' + isSaved + '">' + (isSaved ? "♥ שמור" : "♡ שמירה") + "</button>" +
      '<button type="button" class="act" data-act="cmp" aria-pressed="' + inCmp + '">' + (inCmp ? "✓ בהשוואה" : "⇄ הוספה להשוואה") + "</button>" +
      "</div>";
    if (b && b.max > 0 && d.deal === "sale") {
      var ok = d.price <= b.max, pct = Math.min(100, Math.round(d.price / b.max * 100));
      html += '<div class="d-block"><h4>מול התקציב שלכם</h4><div class="fitbar ' + (ok ? "ok" : "over") + '"><i style="width:' + pct + '%"></i></div>' +
        '<p class="fit-t">' + (ok ? "הדירה בתוך התקציב, ונשארים " + ils(b.max - d.price) + " מרווח." : "הדירה מעל התקציב ב־" + ils(d.price - b.max) + ". זה דורש הון עצמי נוסף או הכנסה גבוהה יותר.") +
        ' <span>(תקציב ' + ils(b.max) + " לפי המחשבון המהיר)</span></p></div>";
    }
    html += '<div class="d-block d-area"><h4>מידע על האזור · ' + esc(d.hood) + "</h4>" + mapLinks(d, g) +
      '<div class="mini-tabs" role="tablist" aria-label="מידע על האזור">' +
      '<button role="tab" aria-selected="true" data-mt="env">סביבה ושירותים</button>' +
      '<button role="tab" aria-selected="false" data-mt="price">מחירים באזור</button>' +
      '<button role="tab" aria-selected="false" data-mt="check">מה לבדוק בנכס</button></div>' +
      '<div class="mt-pane" data-mp="env"><div class="area-map" id="areaMap" aria-label="מפת האזור"></div>' +
      (g && g.p === "city" ? '<p class="geo-note">המיקום מוצג לפי מרכז העיר, כי השכונה לא נמצאה במפה בשמה.</p>' : "") +
      '<div class="poi" id="poiBox"><p class="poi-load">טוען נתוני סביבה מ־OpenStreetMap…</p></div></div>' +
      '<div class="mt-pane" data-mp="price" hidden>' + priceHtml(d, st) + "</div>" +
      '<div class="mt-pane" data-mp="check" hidden><ul class="chk">' + checklist(d, st).map(function (x) { return "<li><b>" + x[0] + "</b><span>" + x[1] + "</span></li>"; }).join("") + "</ul></div>" +
      "</div>";
    var first = body.querySelector(".d-block");
    first.insertAdjacentHTML("afterend", html);

    body.querySelectorAll("[data-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.act === "save") { toggle(saved, "df-saved", d.id); var s = saved.indexOf(d.id) >= 0; btn.setAttribute("aria-pressed", s); btn.textContent = s ? "♥ שמור" : "♡ שמירה"; }
        else { toggle(compare, "df-compare", d.id, 3); var c = compare.indexOf(d.id) >= 0; btn.setAttribute("aria-pressed", c); btn.textContent = c ? "✓ בהשוואה" : "⇄ הוספה להשוואה"; }
        refreshAll();
      });
    });
    var tabs = body.querySelectorAll(".mini-tabs [role=tab]");
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.setAttribute("aria-selected", String(x === t)); });
        body.querySelectorAll(".mt-pane").forEach(function (p) { p.hidden = p.dataset.mp !== t.dataset.mt; });
        if (t.dataset.mt === "env" && map) setTimeout(function () { map.invalidateSize(); }, 30);
      });
    });
    initArea(d, g);
  }

  function priceHtml(d, st) {
    if (!st) return '<p class="dc-hint">אין נתוני שכונה.</p>';
    var me = st.me, diff = (me.ppm - st.avg) / st.avg, sqm = d.sqm || 90;
    var yieldG = me.rent * 12 / me.ppm;
    return '<div class="pstats">' +
      '<div><span>מחיר ממוצע למ״ר בשכונה</span><b>' + ils(me.ppm) + "</b><small>" + (diff >= 0 ? Math.round(diff * 100) + "% מעל" : Math.round(-diff * 100) + "% מתחת ל") + "ממוצע העיר (" + ils(st.avg) + ")</small></div>" +
      "<div><span>דירוג מחיר בעיר</span><b>" + st.rank + " מתוך " + st.n + "</b><small>1 היא השכונה הזולה ביותר במאגר</small></div>" +
      "<div><span>מגמה ב־12 חודשים</span><b>+" + me.trend + "%</b><small>ממוצע העיר +" + st.tavg.toFixed(1) + "%</small></div>" +
      "<div><span>דירה של " + sqm + " מ״ר כאן</span><b>≈ " + ils(Math.round(sqm * me.ppm / 10000) * 10000) + "</b><small>לפי מחיר ממוצע</small></div>" +
      "<div><span>שכר דירה צפוי</span><b>≈ " + ils(Math.round(sqm * me.rent / 50) * 50) + "</b><small>לחודש, לדירה בגודל הזה</small></div>" +
      "<div><span>תשואה ברוטו משוערת</span><b>" + (yieldG * 100).toFixed(1) + "%</b><small>שכירות שנתית חלקי מחיר</small></div>" +
      "</div>" + '<p class="dc-hint">מחירים ממוצעים לפי נתוני עסקאות, להמחשה. לבדיקה לפי כתובת: <a target="_blank" rel="noopener" href="https://www.nadlan.gov.il/">nadlan.gov.il ↗</a></p>';
  }

  /* ---------- live area data: OpenStreetMap via Overpass ---------- */
  var CATS = [
    { k: "school", l: "בתי ספר", r: 1000, c: "#0d6577", t: function (x) { return x.amenity === "school"; } },
    { k: "kg", l: "גני ילדים", r: 1000, c: "#2f7d4f", t: function (x) { return x.amenity === "kindergarten"; } },
    { k: "park", l: "פארקים וגני שעשועים", r: 1000, c: "#5a9b3c", t: function (x) { return x.leisure === "park" || x.leisure === "playground"; } },
    { k: "shop", l: "סופרמרקטים ומכולות", r: 1000, c: "#e8683a", t: function (x) { return x.shop === "supermarket" || x.shop === "convenience"; } },
    { k: "health", l: "מרפאות ובתי מרקחת", r: 1000, c: "#b8402c", t: function (x) { return /^(pharmacy|clinic|doctors|hospital)$/.test(x.amenity || ""); } },
    { k: "syn", l: "בתי כנסת", r: 1000, c: "#9a6114", t: function (x) { return x.amenity === "place_of_worship" && x.religion === "jewish"; } },
    { k: "rail", l: "רכבת ורכבת קלה", r: 2000, c: "#3b4fb8", t: function (x) { return /^(station|halt|tram_stop)$/.test(x.railway || "") || (x.public_transport === "station" && /train|light_rail|subway/.test(x.station || x.train || "") ); } },
    { k: "bus", l: "תחנות אוטובוס", r: 500, c: "#6f7c82", t: function (x) { return x.highway === "bus_stop"; } }
  ];
  var ENDPOINTS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
  var map = null;

  function overpassQuery(g) {
    var a = function (r) { return "(around:" + r + "," + g.lat + "," + g.lon + ")"; };
    return "[out:json][timeout:25];(" +
      "nwr" + a(1000) + '[amenity~"^(school|kindergarten|pharmacy|clinic|doctors|hospital)$"];' +
      "nwr" + a(1000) + '[amenity=place_of_worship][religion=jewish];' +
      "nwr" + a(1000) + '[leisure~"^(park|playground)$"];' +
      "nwr" + a(1000) + '[shop~"^(supermarket|convenience)$"];' +
      "nwr" + a(2000) + '[railway~"^(station|halt|tram_stop)$"];' +
      "node" + a(500) + "[highway=bus_stop];" +
      ");out tags center qt;";
  }
  function fetchPOI(g) {
    var key = "df-poi-v1:" + g.lat + "," + g.lon, c = load(key, null);
    if (c && Date.now() - c.t < 7 * 864e5) return Promise.resolve(c.d);
    var body = "data=" + encodeURIComponent(overpassQuery(g));
    function attempt(i) {
      var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
      return fetch(ENDPOINTS[i], { method: "POST", body: body, headers: { "Content-Type": "application/x-www-form-urlencoded" }, signal: ctl ? ctl.signal : undefined })
        .then(function (r) { clearTimeout(to); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .catch(function (e) { clearTimeout(to); if (i + 1 < ENDPOINTS.length) return attempt(i + 1); throw e; });
    }
    return attempt(0).then(function (j) {
      var pts = [];
      (j.elements || []).forEach(function (e) {
        var lat = e.lat != null ? e.lat : e.center && e.center.lat, lon = e.lon != null ? e.lon : e.center && e.center.lon;
        if (lat == null) return;
        var t = e.tags || {}, cat = null;
        for (var i = 0; i < CATS.length; i++) if (CATS[i].t(t)) { cat = CATS[i].k; break; }
        if (!cat) return;
        pts.push({ k: cat, n: t["name:he"] || t.name || "", lat: lat, lon: lon, m: Math.round(dist(g.lat, g.lon, lat, lon)) });
      });
      save(key, { t: Date.now(), d: pts });
      return pts;
    });
  }

  function initArea(d, g) {
    var box = $("poiBox"), mapEl = $("areaMap");
    if (map) { try { map.remove(); } catch (e) {} map = null; }
    if (!g) { box.innerHTML = '<p class="poi-err">אין מיקום לשכונה הזו. אפשר לפתוח אותה בגוגל מפות בכפתור למעלה.</p>'; mapEl.hidden = true; return; }
    if (window.L) {
      map = L.map(mapEl, { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView([g.lat, g.lon], 15);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
      L.circle([g.lat, g.lon], { radius: 1000, color: "#0d6577", weight: 1.5, fillOpacity: 0.05 }).addTo(map);
      L.circleMarker([g.lat, g.lon], { radius: 7, color: "#fff", weight: 2, fillColor: "#e8683a", fillOpacity: 1 }).addTo(map).bindTooltip(d.hood);
      setTimeout(function () { if (map) map.invalidateSize(); }, 380);
    } else mapEl.hidden = true;
    fetchPOI(g).then(function (pts) { renderPOI(pts, g); }).catch(function () {
      box.innerHTML = '<p class="poi-err">לא הצלחנו לטעון כרגע את נתוני הסביבה. <button type="button" class="m-link" id="poiRetry">לנסות שוב</button><br>בינתיים אפשר לראות את האזור בגוגל מפות או ב־<a target="_blank" rel="noopener" href="https://www.govmap.gov.il/">GovMap ↗</a>.</p>';
      var r = $("poiRetry"); if (r) r.addEventListener("click", function () { box.innerHTML = '<p class="poi-load">טוען…</p>'; initArea(d, g); });
    });
  }

  function renderPOI(pts, g) {
    var box = $("poiBox"); if (!box) return;
    var rows = CATS.map(function (c) {
      var list = pts.filter(function (p) { return p.k === c.k && p.m <= c.r; }).sort(function (a, b) { return a.m - b.m; });
      var near = list[0];
      return '<div class="poi-r"><i style="background:' + c.c + '"></i><span>' + c.l + ' <small>עד ' + km(c.r) + "</small></span><b>" + list.length + "</b>" +
        '<em>' + (near ? "הקרוב: " + (near.n ? esc(near.n) + ", " : "") + km(near.m) : "לא נמצא ברדיוס") + "</em></div>";
    }).join("");
    var cnt = function (k) { return pts.filter(function (p) { return p.k === k; }).length; };
    var rail = pts.filter(function (p) { return p.k === "rail"; }).sort(function (a, b) { return a.m - b.m; })[0];
    var tags = [];
    if (cnt("kg") + cnt("school") >= 8) tags.push("מתאים למשפחות");
    if (rail && rail.m <= 800) tags.push("רכבת בהליכה");
    if (cnt("park") >= 6) tags.push("ירוק");
    if (cnt("shop") >= 8) tags.push("הכול קרוב");
    if (cnt("bus") <= 1 && !(rail && rail.m <= 1000)) tags.push("תלוי ברכב");
    box.innerHTML = (tags.length ? '<div class="poi-tags">' + tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" : "") +
      '<div class="poi-grid">' + rows + "</div>" +
      '<p class="dc-hint">ספירה לפי OpenStreetMap ברדיוס מנקודת מרכז השכונה. המפה מתעדכנת על ידי מתנדבים, ולכן ייתכנו חוסרים. מקור: © תורמי OpenStreetMap.</p>';
    if (map && window.L) {
      pts.forEach(function (p) {
        var c = CATS.filter(function (x) { return x.k === p.k; })[0];
        if (p.m > c.r) return;
        L.circleMarker([p.lat, p.lon], { radius: 4.5, color: "#fff", weight: 1, fillColor: c.c, fillOpacity: 0.95 }).addTo(map).bindTooltip((p.n ? p.n + " · " : "") + c.l);
      });
    }
  }

  /* ---------- compare ---------- */
  function metrics(d) {
    var st = hoodStats(d.city, d.hood), tax = ptax(d.price), loan = d.price * 0.75;
    return { d: d, ppm: d.sqm ? d.price / d.sqm : 0, gap: st && d.sqm ? (d.price / d.sqm - st.me.ppm) / st.me.ppm : 0, trend: st ? st.me.trend : 0,
      tax: tax, eq: d.price * 0.25 + tax + d.price * 0.015, pay: pmt(loan, rate(), 30), total: d.price + tax + d.price * 0.015 };
  }
  function renderCompare() {
    var box = $("cmpBox"); if (!box) return;
    var items = compare.map(byId).filter(Boolean);
    if (!items.length) { box.innerHTML = '<div class="dc-empty"><b>עוד לא בחרתם דירות להשוואה.</b> פתחו דירה בחיפוש ולחצו ״הוספה להשוואה״. אפשר להשוות עד 3 דירות.<br><a class="btn sm" href="#search">לחיפוש דירות ←</a></div>'; return; }
    var M = items.map(metrics), b = budget();
    var R = [
      ["מחיר", function (m) { return ils(m.d.price); }, function (m) { return m.d.price; }, "min"],
      ["מחיר למ״ר", function (m) { return m.ppm ? ils(m.ppm) : "—"; }, function (m) { return m.ppm || 1e12; }, "min"],
      ["מול ממוצע השכונה", function (m) { return m.gap ? (m.gap > 0 ? "+" : "−") + Math.abs(Math.round(m.gap * 100)) + "%" : "—"; }, function (m) { return m.gap; }, "min"],
      ["חדרים", function (m) { return m.d.rooms; }, function (m) { return m.d.rooms; }, "max"],
      ["שטח", function (m) { return m.d.sqm + " מ״ר"; }, function (m) { return m.d.sqm; }, "max"],
      ["קומה", function (m) { return m.d.floor || "קרקע"; }, null],
      ["מגמת השכונה", function (m) { return "+" + m.trend + "%"; }, function (m) { return m.trend; }, "max"],
      ["מס רכישה (דירה יחידה)", function (m) { return ils(m.tax); }, function (m) { return m.tax; }, "min"],
      ["הון עצמי נדרש", function (m) { return ils(m.eq); }, function (m) { return m.eq; }, "min"],
      ["החזר חודשי משוער", function (m) { return ils(m.pay); }, function (m) { return m.pay; }, "min"],
      ["עלות כוללת (מחיר + מס + עלויות)", function (m) { return ils(m.total); }, function (m) { return m.total; }, "min"]
    ];
    if (b && b.max) R.push(["מול התקציב", function (m) { return m.d.price <= b.max ? "בתקציב" : "מעל ב־" + ils(m.d.price - b.max); }, function (m) { return m.d.price - b.max; }, "min"]);
    var head = "<tr><th scope=\"col\">מאפיין</th>" + M.map(function (m) {
      return '<th scope="col"><b>' + esc(m.d.hood) + "</b><small>" + esc(m.d.kind) + " · " + esc(m.d.city) + '</small><span class="cmp-act"><button type="button" class="m-link" data-open="' + m.d.id + '">פרטים</button><button type="button" class="m-link" data-rm="' + m.d.id + '">הסרה</button></span></th>';
    }).join("") + "</tr>";
    var body = R.map(function (r) {
      var best = null;
      if (r[2] && M.length > 1) { var vals = M.map(r[2]); best = r[3] === "min" ? Math.min.apply(null, vals) : Math.max.apply(null, vals); }
      return '<tr><th scope="row">' + r[0] + "</th>" + M.map(function (m) { var on = best != null && r[2](m) === best; return "<td" + (on ? ' class="best"' : "") + ">" + r[1](m) + "</td>"; }).join("") + "</tr>";
    }).join("");
    box.innerHTML = '<p class="lead">התא המודגש בכל שורה הוא הטוב מבין הדירות. ההחזר מחושב למימון 75% ל־30 שנה, לפי הריבית שבחרתם במחשבון.</p>' +
      '<div class="tbl-wrap"><table class="dt-table cmp-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>";
    box.querySelectorAll("[data-open]").forEach(function (x) { x.addEventListener("click", function () { D.open(+x.dataset.open); }); });
    box.querySelectorAll("[data-rm]").forEach(function (x) { x.addEventListener("click", function () { toggle(compare, "df-compare", +x.dataset.rm); refreshAll(); }); });
  }

  /* ---------- saved ---------- */
  function renderSaved() {
    var box = $("savedBox"); if (!box) return;
    var items = saved.map(byId).filter(Boolean);
    if (!items.length) { box.innerHTML = '<div class="dc-empty"><b>אין עדיין דירות שמורות.</b> פתחו דירה בחיפוש ולחצו ״שמירה״. הרשימה נשמרת בדפדפן הזה בלבד.<br><a class="btn sm" href="#search">לחיפוש דירות ←</a></div>'; return; }
    box.innerHTML = '<div class="saved-grid">' + items.map(function (d) {
      var inC = compare.indexOf(d.id) >= 0;
      return '<div class="sv-card"><div class="sv-t"><b>' + esc(d.hood) + "</b><small>" + esc(d.kind) + " · " + esc(d.city) + "</small></div>" +
        '<div class="sv-p">' + d.cur + fmt(d.price) + (d.deal === "rent" ? " <small>/ חודש</small>" : "") + "</div>" +
        '<div class="sv-m">' + (d.rooms || "—") + " חד׳ · " + (d.sqm || "—") + " מ״ר · קומה " + (d.floor || "קרקע") + "</div>" + cardBadge(d) +
        '<div class="sv-a"><button type="button" class="btn sm" data-open="' + d.id + '">פרטים ומידע על האזור</button>' +
        '<button type="button" class="m-link" data-cmp="' + d.id + '">' + (inC ? "הוצאה מההשוואה" : "להשוואה") + '</button><button type="button" class="m-link" data-rm="' + d.id + '">הסרה</button></div></div>';
    }).join("") + "</div>";
    box.querySelectorAll("[data-open]").forEach(function (x) { x.addEventListener("click", function () { D.open(+x.dataset.open); }); });
    box.querySelectorAll("[data-cmp]").forEach(function (x) { x.addEventListener("click", function () { toggle(compare, "df-compare", +x.dataset.cmp, 3); refreshAll(); }); });
    box.querySelectorAll("[data-rm]").forEach(function (x) { x.addEventListener("click", function () { toggle(saved, "df-saved", +x.dataset.rm); refreshAll(); }); });
  }

  /* ---------- segmented controls ---------- */
  function seg(el, cb) {
    if (!el) return;
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      el.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cb(b.dataset.v);
    });
    el.querySelectorAll("button").forEach(function (x) { if (!x.hasAttribute("aria-pressed")) x.setAttribute("aria-pressed", "false"); });
  }
  function money(inp, cb) {
    inp.addEventListener("focus", function () { inp.value = num(inp.value) || ""; });
    inp.addEventListener("blur", function () { inp.value = ils(num(inp.value)); cb(); });
    inp.addEventListener("input", cb);
  }

  /* ---------- neighbourhood matcher ---------- */
  var MT = { rooms: 4, prio: "balance", regions: [] };
  function initMatcher() {
    var rb = $("mtRegions"), inp = $("mtBudget"); if (!rb) return;
    var regs = [];
    Object.keys(D.AREAS).forEach(function (c) { var r = D.AREAS[c][0]; if (regs.indexOf(r) < 0) regs.push(r); });
    rb.innerHTML = regs.map(function (r) { return '<button type="button" aria-pressed="false" data-r="' + r + '">' + r + "</button>"; }).join("");
    rb.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on));
      MT.regions = Array.prototype.map.call(rb.querySelectorAll('[aria-pressed="true"]'), function (x) { return x.dataset.r; });
      runMatch();
    });
    seg($("mtRooms"), function (v) { MT.rooms = +v; runMatch(); });
    seg($("mtPrio"), function (v) { MT.prio = v; runMatch(); });
    var b = budget(); if (b && b.max) inp.value = ils(b.max);
    money(inp, runMatch);
    runMatch();
  }
  function runMatch() {
    var max = num($("mtBudget").value), sqm = { 3: 75, 4: 100, 5: 125 }[MT.rooms] || 100;
    var all = [];
    Object.keys(D.AREAS).forEach(function (c) {
      var reg = D.AREAS[c][0]; if (MT.regions.length && MT.regions.indexOf(reg) < 0) return;
      D.AREAS[c][1].forEach(function (h) {
        var m = D.HOOD_META[c + "|" + h[0]]; if (!m) return;
        all.push({ city: c, hood: h[0], reg: reg, est: Math.round(sqm * m.ppmS / 10000) * 10000, ppm: m.ppmS, trend: m.trend });
      });
    });
    var fit = all.filter(function (x) { return x.est <= max; });
    var tMax = Math.max.apply(null, all.map(function (x) { return x.trend; }).concat([1]));
    fit.forEach(function (x) {
      var room = (max - x.est) / max, gr = x.trend / tMax;
      x.score = MT.prio === "value" ? room * 0.75 + gr * 0.25 : MT.prio === "growth" ? gr * 0.8 + room * 0.2 : room * 0.5 + gr * 0.5;
    });
    fit.sort(function (a, b) { return b.score - a.score; });
    $("mtSum").innerHTML = max > 0
      ? "<b>" + fit.length + "</b> שכונות מתוך " + all.length + " מתאימות לתקציב של " + ils(max) + " לדירת " + MT.rooms + " חדרים (כ־" + sqm + " מ״ר)."
      : "הזינו תקציב כדי לראות שכונות מתאימות.";
    var top = fit.slice(0, 10);
    $("mtList").innerHTML = top.length ? top.map(function (x, i) {
      var slug = D.CITY_IMG[x.city + "|" + x.hood] || D.CITY_IMG[x.city];
      return '<li class="mt-i">' + (slug ? '<img src="assets/img/cities/' + slug + '.jpg" alt="" loading="lazy" width="96" height="60" onerror="this.remove()">' : '<span class="mt-ph" aria-hidden="true"></span>') +
        '<div class="mt-b"><b>' + (i + 1) + ". " + esc(x.hood === "מרכז" ? "מרכז " + x.city : x.hood) + "</b><small>" + esc(x.city) + " · " + esc(x.reg) + "</small>" +
        '<div class="mt-n"><span>≈ ' + ils(x.est) + "</span><span>" + ils(x.ppm) + " למ״ר</span><span>+" + x.trend + "% בשנה</span></div></div>" +
        '<button type="button" class="m-link" data-go="' + esc(x.city) + "|" + esc(x.hood) + '">לדירות בשכונה ←</button></li>';
    }).join("") : '<li class="dc-empty"><b>אין שכונה במאגר שמתאימה לתקציב הזה.</b> נסו פחות חדרים, אזור נוסף, או תקציב גבוה יותר.</li>';
    $("mtList").querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { var p = b.dataset.go.split("|"); D.searchHood(p[0], p[1]); });
    });
  }

  /* ---------- buy vs rent ---------- */
  function initBuyRent() {
    if (!$("brForm")) return;
    var b = budget();
    if (b && b.max) {
      var pr = Math.floor(b.max * 0.97 / 10000) * 10000;
      $("brPrice").value = ils(pr); if (b.equity) $("brEq").value = ils(b.equity);
      $("brRent").value = ils(Math.round(pr * 0.03 / 12 / 50) * 50);
    }
    ["brPrice", "brEq", "brRent"].forEach(function (k) { money($(k), runBR); });
    ["brYears", "brApp", "brRg", "brInv", "brMnt"].forEach(function (k) { $(k).addEventListener("input", runBR); });
    runBR();
  }
  function runBR() {
    var P = num($("brPrice").value), E = num($("brEq").value), R0 = num($("brRent").value), N = +$("brYears").value;
    var a = +$("brApp").value / 100, g = +$("brRg").value / 100, inv = +$("brInv").value / 100, mnt = +$("brMnt").value / 100;
    $("brYearsV").textContent = N + " שנים"; $("brAppV").textContent = $("brApp").value + "%"; $("brRgV").textContent = $("brRg").value + "%";
    $("brInvV").textContent = $("brInv").value + "%"; $("brMntV").textContent = $("brMnt").value + "%";
    var tax = ptax(P), close = P * 0.015, down = E - tax - close, loan = P - down, r = rate();
    if (!P || !E || !R0) { $("brVerdict").innerHTML = "הזינו מחיר, הון עצמי ושכר דירה."; return; }
    if (down <= 0 || loan > P * 0.75) {
      $("brVerdict").className = "br-verdict warn";
      $("brVerdict").innerHTML = "<b>ההון העצמי לא מספיק לדירה הזו.</b> צריך לפחות " + ils(P * 0.25 + tax + close) + " (25% מימון עצמי + מס רכישה ועלויות).";
      $("brChart").innerHTML = ""; $("brKpis").innerHTML = ""; return;
    }
    var mr = r / 12, n = 360, pay = pmt(loan, r, 30), bal = loan, val = P, rent = R0;
    var rentPort = E, buyPort = 0, ir = Math.pow(1 + inv, 1 / 12) - 1, buyW = [], rentW = [], paidInt = 0, rentPaid = 0, ownCost = 0;
    for (var k = 1; k <= N * 12; k++) {
      var intr = bal * mr; paidInt += intr; bal = Math.max(0, bal - (pay - intr));
      var maint = val * mnt / 12, buyCost = (k <= n ? pay : 0) + maint; ownCost += maint;
      rentPort *= 1 + ir; buyPort *= 1 + ir;
      var diff = buyCost - rent; if (diff > 0) rentPort += diff; else buyPort -= diff;
      rentPaid += rent;
      if (k % 12 === 0) {
        val *= 1 + a; rent *= 1 + g;
        buyW.push(val * 0.98 - bal + buyPort); rentW.push(rentPort);
      }
    }
    var be = 0; for (var y = 0; y < buyW.length; y++) if (buyW[y] >= rentW[y]) { be = y + 1; break; }
    var dB = buyW[N - 1], dR = rentW[N - 1], buyWins = dB >= dR;
    $("brVerdict").className = "br-verdict " + (buyWins ? "buy" : "rent");
    $("brVerdict").innerHTML = "<span>בעוד " + N + " שנים, לפי ההנחות</span><b>" + (buyWins ? "קנייה משתלמת יותר ב־" : "שכירות משתלמת יותר ב־") + ils(Math.abs(dB - dR)) + "</b>" +
      "<small>" + (be ? "הקנייה עוקפת את השכירות אחרי כ־" + be + (be === 1 ? " שנה" : " שנים") + "." : "בטווח הזה הקנייה לא עוקפת את השכירות.") + "</small>";
    $("brKpis").innerHTML =
      "<div><span>החזר חודשי</span><b>" + ils(pay) + "</b></div>" +
      "<div><span>שכר דירה היום</span><b>" + ils(R0) + "</b></div>" +
      "<div><span>מס רכישה ועלויות קנייה</span><b>" + ils(tax + close) + "</b></div>" +
      "<div><span>ריבית ששולמה ב־" + N + " שנים</span><b>" + ils(paidInt) + "</b></div>" +
      "<div><span>שכר דירה ששולם ב־" + N + " שנים</span><b>" + ils(rentPaid) + "</b></div>" +
      "<div><span>ריבית משכנתא</span><b>" + (r * 100).toFixed(2) + "%</b></div>";
    chart(buyW, rentW);
  }
  function chart(A, B) {
    var W = 560, H = 230, pl = 64, pr = 14, pt = 14, pb = 28, n = A.length;
    var mx = Math.max.apply(null, A.concat(B)), mn = Math.min(0, Math.min.apply(null, A.concat(B)));
    var x = function (i) { return pl + (W - pl - pr) * (n === 1 ? 1 : i / (n - 1)); }, y = function (v) { return pt + (H - pt - pb) * (1 - (v - mn) / (mx - mn || 1)); };
    var path = function (S) { return S.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1); }).join(" "); };
    var ticks = [0, 0.5, 1].map(function (f) { var v = mn + (mx - mn) * f; return '<g><line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) + '" class="gl"/><text x="' + (pl - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + (v / 1e6).toFixed(1) + "M</text></g>"; }).join("");
    var xt = [0, Math.floor((n - 1) / 2), n - 1].filter(function (v, i, s) { return s.indexOf(v) === i; }).map(function (i) { return '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">שנה ' + (i + 1) + "</text>"; }).join("");
    $("brChart").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="שווי נטו לאורך השנים: קנייה מול שכירות">' + ticks + xt +
      '<path d="' + path(B) + '" class="ln rent"/><path d="' + path(A) + '" class="ln buy"/></svg>' +
      '<div class="lg"><span class="buy">קנייה: שווי הדירה פחות יתרת המשכנתא</span><span class="rent">שכירות: ההון העצמי והחיסכון, מושקעים</span></div>';
  }

  /* ---------- readiness ---------- */
  var ADVICE = {
    emergency: "בנו כרית ביטחון של 3–6 חודשים לפני שמתחייבים. בלי זה, כל תקלה הופכת להלוואה יקרה.",
    income: "הבנקים בודקים יציבות. אם עברתם עבודה לאחרונה, שווה לחכות כמה חודשים או להביא מסמכים שמראים רצף.",
    pti: "בדקו במחשבון כמה ההחזר. מעל 35%–40% מההכנסה, עליית ריבית קטנה כבר מכבידה.",
    costs: "עברו על טבלת העלויות במדריך. רוב האנשים שוכחים 5%–8% מהמחיר.",
    credit: "בקשו דוח אשראי חינמי ותקנו טעויות לפני שפונים לבנקים.",
    approval: "בקשו אישור עקרוני מ־3–4 בנקים. זה לא מחייב, ונותן לכם כוח מול המוכר.",
    stay: "אם ייתכן שתעברו תוך פחות מ־5 שנים, בדקו בכלי ״לקנות או לשכור״ אם הקנייה משתלמת.",
    team: "שכרו עו״ד מקרקעין מטעמכם לפני שחותמים על משהו, גם על ״זיכרון דברים״."
  };
  var LINKS = { pti: "#pane-elig", costs: "#gd-costs", approval: "#ml-process", stay: "#dc-rent", credit: "#ml-process" };
  function initReady() {
    var list = $("readyList"); if (!list) return;
    var st = load("df-ready", []);
    list.querySelectorAll("input").forEach(function (c) { c.checked = st.indexOf(c.value) >= 0; c.addEventListener("change", runReady); });
    runReady();
  }
  function runReady() {
    var cs = $("readyList").querySelectorAll("input"), on = [], off = [];
    cs.forEach(function (c) { (c.checked ? on : off).push(c.value); });
    save("df-ready", on);
    var s = on.length, pct = Math.round(s / cs.length * 100);
    var level = s >= 7 ? ["מוכנים", "ok", "אתם בעמדה טובה. הצעד הבא: אישורים עקרוניים והשוואת הצעות."] : s >= 4 ? ["כמעט", "mid", "יש בסיס טוב, אבל כדאי לסגור את הפערים לפני שמגישים הצעה."] : ["עוד לא", "low", "כדאי להתכונן עוד קצת. כל סעיף כאן חוסך כסף ועוגמת נפש."];
    $("readyOut").innerHTML = '<div class="ring ' + level[1] + '" style="--p:' + pct + '"><b>' + s + "/8</b><span>" + level[0] + "</span></div><p>" + level[2] + "</p>" +
      (off.length ? '<h4>מה כדאי לסדר</h4><ul class="ticks no">' + off.map(function (k) { return "<li><span>" + ADVICE[k] + (LINKS[k] ? ' <a href="' + LINKS[k] + '">לפרטים</a>' : "") + "</span></li>"; }).join("") + "</ul>" : "");
  }

  /* ---------- budget from the quick calculator ---------- */
  window.addEventListener("df-budget", function () {
    var b = budget(); if (b && b.max && $("mtBudget") && document.activeElement !== $("mtBudget")) { $("mtBudget").value = ils(b.max); runMatch(); }
    if (D.refresh) D.refresh();
  });

  window.DF_DECIDE = { drawer: drawer, cardBadge: cardBadge };
  initMatcher(); initBuyRent(); initReady(); syncCounts(); renderCompare(); renderSaved();
  if (D.refresh) D.refresh();
})();
