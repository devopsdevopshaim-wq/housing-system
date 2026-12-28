/* DiraFinder V15 — what moves on the page and why:
   the hero follows the sun over Tel Aviv right now (clock + astronomy, weather from Open-Meteo),
   the figures come from live.json, and nothing here invents activity, viewers or listings. */
(function () {
  "use strict";
  var $ = function (x) { return document.getElementById(x); };
  var REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ss = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

  /* ---------- sun over Tel Aviv ---------- */
  var LAT = 32.08 * Math.PI / 180, LON = 34.78;
  function nowIL() {
    var d = new Date(), o = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jerusalem", hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(d).forEach(function (p) { o[p.type] = +p.value; });
    var tz = Math.round((Date.UTC(o.year, o.month - 1, o.day, o.hour % 24, o.minute) - Math.floor(d / 6e4) * 6e4) / 36e5);
    var n = Math.floor((Date.UTC(o.year, o.month - 1, o.day) - Date.UTC(o.year, 0, 0)) / 864e5), B = 2 * Math.PI * (n - 81) / 364;
    var eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), dec = 23.45 * Math.sin(2 * Math.PI * (284 + n) / 365) * Math.PI / 180, noon = 12 - LON / 15 + tz - eot / 60;
    var H = Math.acos(clamp((Math.sin(-0.833 * Math.PI / 180) - Math.sin(LAT) * Math.sin(dec)) / (Math.cos(LAT) * Math.cos(dec)), -1, 1)) * 12 / Math.PI;
    return { h: o.hour % 24 + o.minute / 60, dec: dec, noon: noon, rise: noon - H, set: noon + H };
  }
  function elev(h, N) { var a = (h - N.noon) * Math.PI / 12; return Math.asin(Math.sin(LAT) * Math.sin(N.dec) + Math.cos(LAT) * Math.cos(N.dec) * Math.cos(a)) * 180 / Math.PI; }
  function hm(h) { var m = Math.round(h * 60); return String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }

  /* ---------- hero ---------- */
  var WIN = [[0.8006,0.3922],[0.7917,0.4055],[0.3155,0.41],[0.3304,0.4234],[0.7202,0.4234],[0.9435,0.4234],[0.3304,0.4278],[0.7887,0.4278],[0.8661,0.4323],[0.9524,0.4323],[0.7798,0.4367],[0.4554,0.4412],[0.2619,0.4456],[0.8095,0.4456],[0.8839,0.4456],[0.4286,0.4545],[0.8095,0.4545],[0.8839,0.4545],[0.4405,0.459],[0.4583,0.459],[0.6458,0.459],[0.7173,0.459],[0.744,0.4679],[0.256,0.4724],[0.5417,0.4724],[0.872,0.4724],[0.2173,0.4768],[0.2321,0.4768],[0.8185,0.4768],[0.4762,0.4813],[0.7589,0.4813],[0.8155,0.4813],[0.8244,0.4813],[0.8839,0.4813],[0.1726,0.4857],[0.7857,0.4857],[0.8393,0.4857],[0.4792,0.4902],[0.5952,0.4902],[0.8006,0.4902],[0.5327,0.4947],[0.8333,0.4947],[0.3333,0.4991],[0.378,0.5036],[0.5536,0.5036],[0.4851,0.508],[0.122,0.5125],[0.25,0.5125],[0.5089,0.5125],[0.5327,0.5125],[0.2887,0.5169],[0.3869,0.5169],[0.4851,0.5169],[0.5774,0.5169],[0.8274,0.5169],[0.872,0.5169],[0.1905,0.5258],[0.5179,0.5258],[0.1756,0.5303],[0.7917,0.5303],[0.9702,0.5303],[0.3155,0.5348],[0.494,0.5348],[0.506,0.5348],[0.8631,0.5348],[0.8125,0.5392],[0.3363,0.5437],[0.3512,0.5437],[0.8601,0.5437],[0.0476,0.5481],[0.6845,0.5481],[0.8452,0.5481],[0.8601,0.5481],[0.125,0.5526],[0.125,0.5704],[0.1964,0.5704],[0.8542,0.5704],[0.881,0.5704]];
  // the motorway in the photograph: [x, y] on the 1680×1122 original, by lane direction
  var LANES = [
    { p: [[0, 866], [250, 842], [480, 818], [690, 783], [900, 742], [1000, 706], [1044, 668]], n: 26, v: 0.018, to: 1 },
    { p: [[0, 850], [250, 826], [480, 803], [690, 770], [900, 732], [1000, 698], [1040, 664]], n: 24, v: -0.016, to: -1 },
    { p: [[110, 1118], [330, 1050], [520, 990], [640, 955]], n: 7, v: 0.05, to: 1 },
    { p: [[1056, 652], [1190, 668], [1320, 690], [1450, 716]], n: 16, v: 0.022, to: -1 },
    { p: [[1056, 658], [1190, 676], [1320, 700], [1440, 728]], n: 14, v: -0.02, to: 1 }
  ];
  function initHero() {
    var hero = $("top"), bg = hero && hero.querySelector(".hero2-bg"); if (!bg) return;
    var sc = document.createElement("div"); sc.className = "sc";
    var day = bg.querySelector("img"); if (!day) return; day.className = "sc-day";
    bg.appendChild(sc); sc.appendChild(day);
    var night = new Image(); night.className = "sc-night"; night.alt = "";
    var sky = document.createElement("div"); sky.className = "sc-sky"; sky.innerHTML = "<i></i><i></i>";
    var gold = document.createElement("div"); gold.className = "sc-gold"; var cv = document.createElement("canvas"); cv.className = "sc-fx";
    [night, sky, gold, cv].forEach(function (e) { sc.appendChild(e); });
    var bar = document.createElement("div"); bar.className = "nowbar";
    bar.innerHTML = '<span class="nb-t"><i class="nb-dot" aria-hidden="true"></i><span id="nbL">תל אביב עכשיו</span> <b id="nbC"></b></span><span class="nb-w" id="nbW"></span>' +
      '<span class="nb-r"><input id="nbR" type="range" min="0" max="23.9" step="0.1" aria-label="השעה בתצוגת הרקע"><button type="button" id="nbB" hidden>חזרה לעכשיו</button><small id="nbH">גררו ותראו את העיר בכל שעה</small></span>';
    hero.querySelector(".hero2-copy").appendChild(bar);
    var R = $("nbR"), st = { h: 0, live: true, wx: null, night: 0, N: nowIL() };
    function paint() {
      var e = elev(st.h, st.N), n = 1 - ss(-7, 2.5, e), g = ss(-5, 1.5, e) * (1 - ss(4, 17, e)), cc = st.live && st.wx ? st.wx.cloud : 0.45;
      st.night = n; if (n > 0 && !night.src) night.src = "assets/img/hero-night.jpg";
      var s = sc.style; s.setProperty("--night", n.toFixed(3)); s.setProperty("--gold", (g * 0.95).toFixed(3)); s.setProperty("--clouds", ((0.25 + 0.75 * cc) * (1 - 0.86 * n)).toFixed(3)); s.setProperty("--cb", (1 - 0.35 * Math.max(0, cc - 0.6) / 0.4).toFixed(2));
      s.setProperty("--bri", (0.8 + 0.2 * ss(0, 20, e) - (cc > 0.85 ? 0.12 : 0)).toFixed(3)); s.setProperty("--sat", (cc > 0.85 ? 0.7 : 1).toFixed(2));
      $("nbC").textContent = hm(st.h); $("nbL").textContent = st.live ? "תל אביב עכשיו" : "תצוגה לשעה"; bar.classList.toggle("pv", !st.live);
      var N = st.N, w = st.wx, sun = st.h < N.rise ? "זריחה ב־" + hm(N.rise) : st.h < N.set ? "שקיעה ב־" + hm(N.set) : "זרחה ב־" + hm(N.rise) + " · שקעה ב־" + hm(N.set);
      $("nbW").textContent = (st.live && w ? w.t + "° · " + w.txt + " · " : "") + sun; $("nbB").hidden = st.live; $("nbH").hidden = !st.live;
      R.setAttribute("aria-valuetext", hm(st.h));
    }
    function track() { var N = st.N, p = function (h) { return (h / 23.9 * 100).toFixed(1) + "%"; }; R.style.setProperty("--trk", "linear-gradient(90deg,#16233f 0," + "#1d2c50 " + p(N.rise - 1) + ",#ff9d5c " + p(N.rise) + ",#7cc4f0 " + p(N.rise + 1.6) + ",#58aee6 " + p(N.noon) + ",#7cc4f0 " + p(N.set - 1.6) + ",#ff8a4a " + p(N.set) + ",#3a2c5c " + p(N.set + 0.8) + ",#16233f " + p(N.set + 2) + ")"); }
    function tick() { if (!st.live) return; st.N = nowIL(); st.h = st.N.h; R.value = st.h; track(); paint(); }
    R.addEventListener("input", function () { st.live = false; hero.classList.add("drag"); st.h = +R.value; paint(); if (REDUCED) draw(0); });
    R.addEventListener("change", function () { hero.classList.remove("drag"); });
    $("nbB").addEventListener("click", function () { st.live = true; tick(); R.focus(); });
    tick(); setInterval(tick, 20000);
    weather().then(function (w) { st.wx = w; paint(); }, function () {});

    /* a light canvas: traffic lights and flickering windows at night, gulls by day */
    var ctx = cv.getContext("2d"), W = 0, H = 0, on = true, last = 0;
    function size() { var b = sc.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5, 2200 / b.width); W = cv.width = Math.round(b.width * k); H = cv.height = Math.round(b.height * k); }
    size(); addEventListener("resize", size);
    LANES.forEach(function (l) { l.d = [0]; for (var i = 1; i < l.p.length; i++) l.d.push(l.d[i - 1] + Math.hypot(l.p[i][0] - l.p[i - 1][0], l.p[i][1] - l.p[i - 1][1])); l.c = []; for (i = 0; i < l.n; i++) l.c.push({ s: Math.random(), k: 0.8 + Math.random() * 0.5 }); });
    function at(l, s) { var q = s * l.d[l.d.length - 1], i = 1; while (i < l.d.length - 1 && l.d[i] < q) i++; var t = (q - l.d[i - 1]) / (l.d[i] - l.d[i - 1]), a = l.p[i - 1], b = l.p[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
    var dots = {}; function dot(c) { if (dots[c]) return dots[c]; var d = document.createElement("canvas"); d.width = d.height = 32; var g = d.getContext("2d"), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.16, "rgba(" + c + ",.95)"); r.addColorStop(0.4, "rgba(" + c + ",.28)"); r.addColorStop(1, "rgba(" + c + ",0)"); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return dots[c] = d; }
    var gulls = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return { x: 0.3 + i * 0.022 + Math.random() * 0.015, y: 0.2 + (i % 3) * 0.02, p: i * 1.7, z: 0.8 + Math.random() * 0.5 }; });
    function draw(t) {
      var n = st.night, k = W / 1680; ctx.clearRect(0, 0, W, H);
      if (n > 0.05) {
        ctx.globalCompositeOperation = "lighter";
        LANES.forEach(function (l) { l.c.forEach(function (c) { var s = ((c.s + t * l.v * c.k) % 1 + 1) % 1, p = at(l, s), f = clamp((p[1] - 640) / 480, 0.03, 1), r = (3.4 + f * 30) * k; ctx.globalAlpha = n * Math.min(1, s * 14, (1 - s) * 14); ctx.drawImage(dot(l.to > 0 ? "255,226,170" : "255,64,40"), p[0] * k - r, p[1] * k - r, r * 2, r * 2); }); });
        WIN.forEach(function (w, i) { var v = Math.sin(t * 0.13 + i * 2.4); if (v < 0.2) return; ctx.globalAlpha = n * Math.min(1, (v - 0.2) * 8) * 0.8; var r = 5 * k; ctx.drawImage(dot("255,196,110"), w[0] * W - r, w[1] * H - r, r * 2, r * 2); });
        [[1567, 314, 0], [541, 412, 1.4], [789, 408, 2.6]].forEach(function (a) { ctx.globalAlpha = n * Math.pow(0.5 + 0.5 * Math.sin(t * 2 + a[2]), 3); var r = 11 * k; ctx.drawImage(dot("255,40,30"), a[0] * k - r, a[1] * k - r, r * 2, r * 2); });
      }
      if (n < 0.6 && !(st.live && st.wx && st.wx.rain)) {
        ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = "#fff"; ctx.lineCap = "round"; ctx.globalAlpha = 0.85 * (1 - n / 0.6);
        gulls.forEach(function (g) { var x = ((g.x + t * 0.006) % 1.1) * W, y = (g.y + Math.sin(t * 0.25 + g.p) * 0.012) * H, s = 7 * k * g.z, f = Math.sin(t * 5 + g.p) * (Math.sin(t * 0.4 + g.p) > 0 ? 1 : 0.15) * s * 0.55; ctx.lineWidth = 1.7 * k; ctx.beginPath(); ctx.moveTo(x - s, y - f); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.28, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.28, x + s, y - f); ctx.stroke(); });
      }
      if (st.live && st.wx && st.wx.rain) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.3; ctx.strokeStyle = "#dbe8f2"; ctx.lineWidth = 1.1 * k; ctx.beginPath(); for (var i = 0; i < 170; i++) { var x = (i * 97.3 % 1680) * k, y = ((i * 53.7 + t * 1150 * (0.8 + (i % 5) * 0.1)) % 1160) * k; ctx.moveTo(x, y); ctx.lineTo(x - 4 * k, y + 22 * k); } ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    if (REDUCED) { draw(0); return; }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; size(); requestAnimationFrame(frame); } else if (!v) on = false; }).observe(hero);
    function frame(ts) { if (!on) return; requestAnimationFrame(frame); if (ts - last < 32) return; last = ts; draw(ts / 1000); }
    requestAnimationFrame(frame);
    if (matchMedia("(hover: hover)").matches) hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); sc.style.setProperty("--px", ((0.5 - (e.clientX - r.left) / r.width) * 18).toFixed(1) + "px"); sc.style.setProperty("--py", ((0.5 - (e.clientY - r.top) / r.height) * 10).toFixed(1) + "px"); }, { passive: true });
  }

  /* ---------- weather (Open-Meteo, no key; 30 min cache) ---------- */
  function weather() {
    try { var c = JSON.parse(sessionStorage.getItem("df-wx") || "null"); if (c && Date.now() - c.at < 18e5) return Promise.resolve(c); } catch (e) {}
    return fetch("https://api.open-meteo.com/v1/forecast?latitude=32.08&longitude=34.78&current=temperature_2m,weather_code,cloud_cover,precipitation").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      var x = j.current, c = x.weather_code; if (typeof x.temperature_2m !== "number") throw 0;
      var w = { at: Date.now(), t: Math.round(x.temperature_2m), cloud: (x.cloud_cover || 0) / 100, rain: x.precipitation > 0 || (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95,
        txt: c === 0 ? "בהיר" : c <= 2 ? "מעונן חלקית" : c === 3 ? "מעונן" : c <= 48 ? "ערפל" : c <= 57 ? "טפטוף" : c <= 67 ? "גשם" : c <= 77 ? "שלג" : c <= 82 ? "ממטרים" : c <= 86 ? "שלג" : "סופת רעמים" };
      try { sessionStorage.setItem("df-wx", JSON.stringify(w)); } catch (e) {} return w;
    });
  }

  /* ---------- live figures ---------- */
  var MON = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  function mon(m) { var p = String(m).split("-"); return MON[+p[1] - 1] + " " + p[0]; }
  function dmy(d) { return String(d).slice(0, 10).split("-").reverse().map(Number).join("."); }
  function spark(v, h, pad) {
    var lo = Math.min.apply(0, v), hi = Math.max.apply(0, v), r = hi - lo || 1, W = 300;
    var P = v.map(function (y, i) { return (i / (v.length - 1) * W).toFixed(1) + "," + (h - pad - (y - lo) / r * (h - pad * 2)).toFixed(1); }).join("L");
    return '<svg viewBox="0 0 ' + W + " " + h + '" preserveAspectRatio="none" aria-hidden="true"><path class="sp-a" d="M0,' + h + "L" + P + "L" + W + "," + h + 'Z"/><path class="sp-l" d="M' + P + '"/></svg>';
  }
  var seen = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); e.target.querySelectorAll("[data-n]").forEach(count); seen.unobserve(e.target); } }); }, { threshold: 0.25 }) : null;
  function count(el) {
    var to = +el.dataset.n, d = +el.dataset.d || 0, pre = el.dataset.p || "", suf = el.dataset.s || "", t0 = 0, f = function (x) { return pre + x.toLocaleString("he-IL", { minimumFractionDigits: d, maximumFractionDigits: d }) + suf; };
    if (REDUCED) { el.textContent = f(to); return; }
    requestAnimationFrame(function go(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1100); el.textContent = f(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(go); });
  }
  function initPulse(L) {
    var box = $("pulse"); if (!box || !L) return;
    var b = L.boi, m = L.mortgage, p = L.prices, r = L.renewal, vals = function (h) { return (h || []).map(function (x) { return x[1]; }); }, I = [];
    var cell = function (href, lab, n, d, suf, sub, hist, cls, pre) { I.push('<a href="' + href + '"><span>' + lab + '</span><b dir="ltr" class="' + (cls || "") + '" data-n="' + n + '" data-d="' + d + '" data-s="' + (suf || "") + '" data-p="' + (pre || "") + '">' + (pre || "") + Number(n).toLocaleString("he-IL", { minimumFractionDigits: d, maximumFractionDigits: d }) + (suf || "") + "</b><small>" + sub + "</small>" + (hist && hist.length > 2 ? spark(hist, 44, 5) : "") + "</a>"); };
    if (b && b.rate) { cell("#lv-rates", "ריבית בנק ישראל", b.rate, 2, "%", "בתוקף מ־" + dmy(b.since || b.date), vals(b.hist)); cell("#lv-rates", "ריבית הפריים", b.prime, 2, "%", "בנק ישראל + 1.5%", vals(b.hist)); }
    if (m && m.kalatz) cell("#lv-rates", "משכנתא קבועה לא צמודה", m.kalatz, 2, "%", "ממוצע בפועל · " + mon(m.month), vals(m.hist && m.hist.kalatz));
    if (p && typeof p.yoy === "number") cell("#lv-prices", "מחירי הדירות בשנה", Math.abs(p.yoy), 1, "%", "מדד הלמ״ס · " + mon(p.month), vals(p.hist), p.yoy < 0 ? "dn" : "up", p.yoy < 0 ? "−" : "+");
    if (m && m.loans) cell("#lv-rates", "משכנתאות חדשות בחודש", m.loans, 0, "", mon(m.month) + " · בנק ישראל");
    if (!I.length) return;
    box.innerHTML = I.join(""); $("pulseH").hidden = false; if (L.updated) $("pulseU").textContent = "נבדק מול המקורות הרשמיים ב־" + new Date(L.updated).toLocaleString("he-IL", { dateStyle: "short", timeStyle: "short" });
    if (seen) seen.observe(box); else box.classList.add("in");
    var c1 = $("hbPrices"), c2 = $("hbRates");
    if (c1 && p && p.hist) { c1.innerHTML = "<p><span>מדד מחירי הדירות · " + mon(p.hist[0][0]) + "</span><b>" + p.value + " · " + mon(p.month) + "</b></p>" + spark(vals(p.hist), 120, 8); seen && seen.observe(c1); }
    if (c2 && m && m.hist) { c2.innerHTML = "<p><span>ריבית קבועה לא צמודה · " + mon(m.hist.kalatz[0][0]) + "</span><b>" + m.kalatz + "% · " + mon(m.month) + "</b></p>" + spark(vals(m.hist.kalatz), 120, 8); seen && seen.observe(c2); }
  }

  /* ---------- navigation menu ---------- */
  function initMore() {
    var b = $("navMore"); if (!b) return; var set = function (v) { b.setAttribute("aria-expanded", v); };
    b.addEventListener("click", function () { set(b.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("click", function (e) { if (!b.parentNode.contains(e.target) || e.target.closest(".nav-more-p a")) set(false); });
    b.parentNode.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); b.focus(); } });
  }

  /* ---------- hub media ---------- */
  function initHub() {
    var v = $("hub3d"); if (v) {
      if (REDUCED) v.removeAttribute("autoplay");
      else if (window.IntersectionObserver) new IntersectionObserver(function (e) { if (e[0].isIntersecting) { if (v.preload !== "auto") { v.preload = "auto"; } var p = v.play(); p && p.catch(function () {}); } else v.pause(); }, { threshold: 0.15 }).observe(v);
    }
    var s = $("hubCities"); if (!s) return; var C = [["telaviv_b", "תל אביב, החוף"], ["haifa", "חיפה"], ["jerusalem", "ירושלים"], ["ramatgan", "רמת גן"], ["ashkelon", "אשקלון"], ["beersheva", "באר שבע"]], i = 0, cap = s.querySelector(".hb-cap");
    function show() { var im = new Image(); im.alt = ""; im.className = "cr"; im.src = "assets/img/cities/" + C[i][0] + ".jpg"; im.onload = function () { var old = s.querySelectorAll(".cr"); s.insertBefore(im, cap); void im.offsetWidth; im.classList.add("on"); cap.textContent = C[i][1]; old.forEach(function (o) { setTimeout(function () { o.remove(); }, 1500); }); }; }
    show(); if (REDUCED) return; var vis = false; if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(s); setInterval(function () { if (!vis || document.hidden) return; i = (i + 1) % C.length; show(); }, 5200);
  }

  /* ---------- photos on example cards: the city, labelled as such ---------- */
  var HAVE = { ashkelon: 1, beersheva: 1, givatayim: 1, haifa: 1, jerusalem: 2, kiryatgat: 1, modiin: 1, raanana: 1, ramatgan: 1, rishon: 1, telaviv: 2 };
  window.DF_CITY_PHOTO = function (d) {
    var M = (window.DF_DATA && window.DF_DATA.CITY_IMG) || {}, s = M[d.city]; if (!s || !HAVE[s]) {
      var h = 0; for (var i = 0, k = d.city + d.hood; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; var x = 0, o = ""; while (x < 300) { h = (h * 1103515245 + 12345) >>> 0; var w = 18 + (h >>> 8) % 26, t = 28 + (h >>> 14) % 78; o += '<rect x="' + x + '" y="' + (130 - t) + '" width="' + (w - 3) + '" height="' + t + '" opacity="' + (0.35 + (h >>> 20) % 5 / 10) + '"/>'; x += w; }
      return '<div class="c-img none" aria-hidden="true"><svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMax slice" fill="var(--live)">' + o + "</svg><em>איור</em></div>";
    }
    if (HAVE[s] === 2 && d.id % 2) s += "_b";
    return '<div class="c-img"><img loading="lazy" decoding="async" src="assets/img/cities/' + s + '.jpg" alt="" style="object-position:' + (d.id * 37 % 100) + '% 50%"><em>צילום של העיר, לא של הנכס</em></div>';
  };

  function init() { initMore(); initHero(); initHub(); if (window.DF_LIVE) initPulse(window.DF_LIVE); document.addEventListener("df-live", function (e) { initPulse(e.detail); }); }
  init();
})();
