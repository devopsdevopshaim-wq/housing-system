/* DiraFinder · V7 — property photo tour.
   A room-by-room walk-through: floor-plan mini map, "walk" autoplay with a
   forward-moving camera, zoom & pan, swipe/keys, and a draggable 360° view
   for panoramic photos. Visitors can build a tour from their own photos —
   files stay in the browser (object URLs), nothing is uploaded. */
(function () {
  "use strict";
  var ROOMS = ["כניסה", "סלון", "פינת אוכל", "מטבח", "מרפסת", "חדר שינה הורים", "חדר שינה", "חדר ילדים", "חדר עבודה", "חדר רחצה", "שירותים", "ממ״ד", "מחסן / חניה", "נוף / חוץ"];
  var T = window.DF_TOUR_DEMO || { rooms: [] };
  var el, st = { rooms: [], i: 0, walk: false, timer: 0, z: 1, x: 0, y: 0, demo: true, title: "" }, lastFocus = null;

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function build() {
    el = h("div", "tour");
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "סיור בנכס"); el.hidden = true;
    el.innerHTML =
      '<div class="tr-top">' +
        '<div class="tr-ttl"><b id="trTitle">סיור בנכס</b><span class="tr-flag" id="trFlag">סיור לדוגמה · תמונות להמחשה</span></div>' +
        '<div class="tr-room"><span id="trRoom">—</span><small id="trCount"></small></div>' +
        '<div class="tr-act">' +
          '<button type="button" class="tr-b" id="trWalk" aria-pressed="false" title="מעבר אוטומטי בין החדרים">▶ הליכה</button>' +
          '<button type="button" class="tr-b tr-ic" id="trZin" aria-label="הגדלה">+</button>' +
          '<button type="button" class="tr-b tr-ic" id="trZout" aria-label="הקטנה">−</button>' +
          '<button type="button" class="tr-b tr-ic" id="trFs" aria-label="מסך מלא">⛶</button>' +
          '<button type="button" class="tr-b tr-ic tr-x" id="trClose" aria-label="סגירת הסיור">✕</button>' +
        "</div>" +
      "</div>" +
      '<div class="tr-stage" id="trStage">' +
        '<div class="tr-frame" id="trA"></div><div class="tr-frame" id="trB"></div>' +
        '<div class="tr-pano-hint" id="trPanoHint">גררו לצדדים כדי להסתכל מסביב · 360°</div>' +
        '<button type="button" class="tr-nav tr-prev" id="trPrev" aria-label="החדר הקודם">‹</button>' +
        '<button type="button" class="tr-nav tr-next" id="trNext" aria-label="החדר הבא">›</button>' +
        '<div class="tr-note" id="trNote"></div>' +
        '<div class="tr-plan" id="trPlan" aria-label="תוכנית הדירה — לחצו על חדר"></div>' +
        '<div class="tr-cred" id="trCred"></div>' +
      "</div>" +
      '<div class="tr-strip" id="trStrip" role="tablist" aria-label="חדרים"></div>';
    document.body.appendChild(el);
    var $ = function (i) { return el.querySelector("#" + i); };
    $("trClose").onclick = close;
    $("trPrev").onclick = function () { go(st.i - 1, true); };
    $("trNext").onclick = function () { go(st.i + 1, true); };
    $("trWalk").onclick = function () { walk(!st.walk); };
    $("trZin").onclick = function () { zoom(st.z * 1.35); };
    $("trZout").onclick = function () { zoom(st.z / 1.35); };
    $("trFs").onclick = function () {
      if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    };
    el.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Escape") { if (!document.fullscreenElement) close(); }
      else if (e.key === "ArrowLeft") go(st.i + 1, true);
      else if (e.key === "ArrowRight") go(st.i - 1, true);
      else if (e.key === " " && e.target === el) { e.preventDefault(); walk(!st.walk); }
      else if (e.key === "+" || e.key === "=") zoom(st.z * 1.35);
      else if (e.key === "-") zoom(st.z / 1.35);
      else if (e.key === "Tab") trap(e);
    });
    gestures($("trStage"));
  }
  function trap(e) {
    var f = [].filter.call(el.querySelectorAll("button"), function (b) { return b.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }

  /* ---- gestures: swipe to change room, drag to pan when zoomed / look around in 360 ---- */
  function gestures(stage) {
    var down = null, pts = {}, pinch0 = 0, z0 = 1;
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button, .tr-plan, .tr-cred a")) return;
      pts[e.pointerId] = e; stage.setPointerCapture(e.pointerId);
      var k = Object.keys(pts);
      if (k.length === 2) { pinch0 = dist(pts[k[0]], pts[k[1]]); z0 = st.z; down = null; return; }
      down = { x: e.clientX, y: e.clientY, ox: st.x, oy: st.y, t: Date.now() };
      if (st.walk) walk(false);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return; pts[e.pointerId] = e;
      var k = Object.keys(pts);
      if (k.length === 2 && pinch0) { zoom(z0 * dist(pts[k[0]], pts[k[1]]) / pinch0); return; }
      if (!down) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y, r = cur();
      if (r && r.pano) { st.x = down.ox + dx; paint(true); }
      else if (st.z > 1.01) { st.x = down.ox + dx; st.y = down.oy + dy; clamp(); paint(true); }
    });
    function up(e) {
      delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch0 = 0;
      if (!down) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y, r = cur();
      if (!(r && r.pano) && st.z <= 1.01 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - down.t < 700)
        go(st.i + (dx < 0 ? 1 : -1), true);
      down = null;
    }
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", function (e) {
      var r = cur(); if (r && r.pano) { e.preventDefault(); st.x -= e.deltaY + e.deltaX; paint(true); return; }
      e.preventDefault(); zoom(st.z * (e.deltaY < 0 ? 1.12 : 1 / 1.12));
    }, { passive: false });
    stage.addEventListener("dblclick", function () { zoom(st.z > 1.01 ? 1 : 2); });
  }
  function dist(a, b) { return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); }

  function cur() { return st.rooms[st.i]; }
  function frames() { return [el.querySelector("#trA"), el.querySelector("#trB")]; }
  var front = 0;
  function zoom(z) { var r = cur(); if (r && r.pano) return; st.z = Math.max(1, Math.min(4, z)); if (st.z === 1) { st.x = st.y = 0; } clamp(); paint(true); }
  function clamp() {
    var s = el.querySelector("#trStage"), mx = s.clientWidth * (st.z - 1) / 2, my = s.clientHeight * (st.z - 1) / 2;
    st.x = Math.max(-mx, Math.min(mx, st.x)); st.y = Math.max(-my, Math.min(my, st.y));
  }
  function paint(instant) {
    var f = frames()[front], r = cur(); if (!r) return;
    f.style.transition = instant ? "none" : "";
    if (r.pano) { f.style.backgroundPosition = st.x + "px 50%"; f.style.transform = "none"; }
    else f.style.transform = "translate(" + st.x + "px," + st.y + "px) scale(" + st.z + ")";
  }

  /* ---- render a room ---- */
  function go(n, user) {
    if (!st.rooms.length) return;
    var len = st.rooms.length; n = ((n % len) + len) % len;
    if (user && st.walk) walk(false);
    var fwd = n !== st.i;
    st.i = n; st.z = 1; st.x = st.y = 0;
    var r = cur(), fs = frames(), next = fs[1 - front], prev = fs[front];
    next.className = "tr-frame" + (r.pano ? " is-pano" : "");
    next.style.transition = "none"; next.style.transform = r.pano ? "none" : (fwd && !reduce ? "scale(1.06)" : "none");
    next.style.backgroundImage = 'url("' + r.src.replace(/"/g, "%22") + '")';
    next.style.backgroundPosition = r.pano ? "0px 50%" : (r.pos || "50% 50%");
    next.setAttribute("role", "img"); next.setAttribute("aria-label", r.name + (r.alt ? " — " + r.alt : ""));
    var img = new Image();
    img.onload = img.onerror = function () {
      if (cur() !== r) return;
      requestAnimationFrame(function () {
        next.style.transition = ""; next.classList.add("on"); if (!r.pano) next.style.transform = "none";
        prev.classList.remove("on"); prev.classList.remove("kb");
        if (!reduce && prev.style.transform.indexOf("scale") < 0 && fwd) prev.style.transform = "scale(1.12)";
        front = 1 - front;
        if (st.walk && !r.pano && !reduce) setTimeout(function () { if (cur() === r && st.walk) next.classList.add("kb"); }, 60);
      });
    };
    img.src = r.src;
    el.querySelector("#trRoom").textContent = r.name;
    el.querySelector("#trCount").textContent = (st.i + 1) + " / " + len;
    el.querySelector("#trPanoHint").classList.toggle("on", !!r.pano);
    el.querySelector("#trNote").innerHTML = r.note ? "<b>מה לבדוק כאן:</b> " + esc(r.note) : "";
    el.querySelector("#trNote").classList.toggle("on", !!r.note);
    el.querySelector("#trCred").innerHTML = r.credit ? r.credit : "";
    el.querySelector("#trZin").disabled = el.querySelector("#trZout").disabled = !!r.pano;
    [].forEach.call(el.querySelectorAll(".tr-strip button"), function (b, k) {
      b.setAttribute("aria-selected", k === st.i ? "true" : "false");
      if (k === st.i && b.scrollIntoView && b.parentNode.scrollWidth > b.parentNode.clientWidth) {
        var p = b.parentNode; p.scrollLeft = b.offsetLeft - p.clientWidth / 2 + b.offsetWidth / 2;
      }
    });
    [].forEach.call(el.querySelectorAll(".tr-plan [data-k]"), function (g) { g.classList.toggle("on", +g.dataset.k === st.i); });
    // preload neighbour
    var nb = st.rooms[(st.i + 1) % len]; if (nb) { var p2 = new Image(); p2.src = nb.src; }
  }

  function walk(on) {
    st.walk = on; clearInterval(st.timer);
    var b = el.querySelector("#trWalk"); b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = on ? "❚❚ עצירה" : "▶ הליכה";
    if (on) {
      var f = frames()[front], r = cur();
      if (r && !r.pano && !reduce) { f.style.transform = "none"; f.classList.remove("kb"); void f.offsetWidth; f.classList.add("kb"); }
      st.timer = setInterval(function () { go(st.i + 1); }, reduce ? 4000 : 5200);
    }
  }

  /* ---- floor-plan mini map: rooms laid out on a grid, clicking walks there ---- */
  function plan() {
    var box = el.querySelector("#trPlan"), rs = st.rooms;
    var cols = rs.length <= 4 ? 2 : 3, rows = Math.ceil(rs.length / cols), W = 150, H = Math.round(W * rows / cols * 0.78);
    var cw = W / cols, ch = H / rows, s = '<svg viewBox="-2 -2 ' + (W + 4) + " " + (H + 4) + '" aria-hidden="true">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" class="pl-out"/>';
    rs.forEach(function (r, k) {
      var c = k % cols, rw = Math.floor(k / cols), x = W - (c + 1) * cw, y = rw * ch; // RTL fill
      s += '<g data-k="' + k + '"><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (cw - 2) + '" height="' + (ch - 2) + '" rx="2"/>' +
        '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 3) + '">' + esc(r.name.length > 9 ? r.name.slice(0, 8) + "…" : r.name) + "</text>" +
        '<circle cx="' + (x + cw - 7) + '" cy="' + (y + 7) + '" r="3"/></g>';
    });
    box.innerHTML = s + "</svg><span>תוכנית סכמטית</span>";
    [].forEach.call(box.querySelectorAll("[data-k]"), function (g) { g.addEventListener("click", function () { go(+g.dataset.k, true); }); });
  }
  function strip() {
    var box = el.querySelector("#trStrip"); box.innerHTML = "";
    st.rooms.forEach(function (r, k) {
      var b = h("button", "tr-th"); b.type = "button"; b.setAttribute("role", "tab");
      b.innerHTML = '<i style="background-image:url(&quot;' + esc(r.thumb || r.src) + '&quot;)"></i><span>' + esc(r.name) + (r.pano ? " · 360°" : "") + "</span>";
      b.onclick = function () { go(k, true); };
      box.appendChild(b);
    });
  }

  function open(rooms, opt) {
    opt = opt || {};
    if (!rooms || !rooms.length) return;
    if (!el) build();
    st.rooms = rooms; st.i = -1; st.demo = opt.demo !== false;
    el.querySelector("#trTitle").textContent = opt.title || "סיור בנכס";
    var fl = el.querySelector("#trFlag");
    fl.textContent = opt.flag || (st.demo ? "סיור לדוגמה · תמונות להמחשה, לא של הנכס" : "התמונות שלכם · נשארות בדפדפן");
    fl.classList.toggle("own", !st.demo);
    frames().forEach(function (f) { f.className = "tr-frame"; f.style.backgroundImage = ""; });
    strip(); plan();
    lastFocus = document.activeElement;
    el.hidden = false; document.documentElement.classList.add("tour-open");
    el.tabIndex = -1; el.focus();
    go(opt.start || 0);
  }
  function close() {
    walk(false); if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    el.hidden = true; document.documentElement.classList.remove("tour-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---- build-your-own tour ---- */
  var own = [];
  function guess(name, k) {
    var n = name.toLowerCase(), map = [[/living|salon|lounge|סלון/, "סלון"], [/kitchen|מטבח/, "מטבח"], [/bed|שינה/, "חדר שינה"], [/bath|wc|toilet|shower|רחצה|מקלחת|שירותים/, "חדר רחצה"],
      [/balcon|terrace|מרפסת/, "מרפסת"], [/entr|hall|כניסה/, "כניסה"], [/dining|אוכל/, "פינת אוכל"], [/view|out|נוף/, "נוף / חוץ"], [/pano|360/, "סלון"]];
    for (var i = 0; i < map.length; i++) if (map[i][0].test(n)) return map[i][1];
    return ["כניסה", "סלון", "מטבח", "חדר שינה", "חדר רחצה", "מרפסת"][k] || "חדר " + (k + 1);
  }
  function ownList(box) {
    var list = box.querySelector(".to-list"); list.innerHTML = "";
    own.forEach(function (r, k) {
      var li = h("li", "to-item");
      li.innerHTML = '<i style="background-image:url(&quot;' + r.src + '&quot;)"></i>' +
        '<select aria-label="שם החדר בתמונה ' + (k + 1) + '">' + ROOMS.concat(ROOMS.indexOf(r.name) < 0 ? [r.name] : []).map(function (n) { return "<option" + (n === r.name ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select>" +
        '<label class="to-p"><input type="checkbox"' + (r.pano ? " checked" : "") + "> 360°</label>" +
        '<span class="to-mv"><button type="button" data-a="up" aria-label="הזזה למעלה">▲</button><button type="button" data-a="dn" aria-label="הזזה למטה">▼</button><button type="button" data-a="rm" aria-label="הסרה">✕</button></span>';
      li.querySelector("select").onchange = function () { r.name = this.value; };
      li.querySelector("input").onchange = function () { r.pano = this.checked; };
      li.querySelector(".to-mv").onclick = function (e) {
        var a = e.target.dataset.a; if (!a) return;
        if (a === "rm") { URL.revokeObjectURL(r.src); own.splice(k, 1); }
        else { var j = a === "up" ? k - 1 : k + 1; if (j < 0 || j >= own.length) return; own[k] = own[j]; own[j] = r; }
        ownList(box);
      };
      list.appendChild(li);
    });
    box.querySelector(".to-go").disabled = !own.length;
    box.querySelector(".to-cnt").textContent = own.length ? own.length + " תמונות" : "";
  }
  function addFiles(files, box) {
    [].forEach.call(files, function (f) {
      if (!/^image\//.test(f.type)) return;
      var r = { name: guess(f.name, own.length), src: URL.createObjectURL(f), pano: false };
      own.push(r);
      var im = new Image(); im.onload = function () { if (im.naturalWidth / im.naturalHeight >= 1.9) { r.pano = true; ownList(box); } }; im.src = r.src;
    });
    ownList(box);
  }
  function mountBuilder(box) {
    box.innerHTML =
      '<div class="to-drop" tabindex="0" role="button" aria-label="בחירת תמונות לסיור">' +
        "<b>גררו לכאן תמונות של הנכס</b><span>או לחצו לבחירה · JPG / PNG / HEIC שהדפדפן תומך בו · תמונה רחבה (2:1) מזוהה כ־360°</span>" +
        '<input type="file" accept="image/*" multiple hidden></div>' +
      '<ol class="to-list"></ol>' +
      '<div class="to-row"><button type="button" class="btn to-go" disabled>צאו לסיור ←</button><span class="to-cnt"></span>' +
      '<span class="to-priv">התמונות לא עולות לשום שרת — הן מוצגות מהמכשיר שלכם בלבד ונמחקות כשסוגרים את הדף.</span></div>';
    var d = box.querySelector(".to-drop"), inp = d.querySelector("input");
    d.onclick = function () { inp.click(); };
    d.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inp.click(); } };
    inp.onchange = function () { addFiles(inp.files, box); inp.value = ""; };
    d.addEventListener("dragover", function (e) { e.preventDefault(); d.classList.add("over"); });
    d.addEventListener("dragleave", function () { d.classList.remove("over"); });
    d.addEventListener("drop", function (e) { e.preventDefault(); d.classList.remove("over"); addFiles(e.dataTransfer.files, box); });
    box.querySelector(".to-go").onclick = function () { open(own.slice(), { demo: false, title: "הסיור שלכם" }); };
  }

  function demo(title) { open(T.rooms, { demo: true, title: title || T.title || "סיור לדוגמה" }); }

  window.DF_TOUR = { open: open, demo: demo, mountBuilder: mountBuilder };
  function init() {
    [].forEach.call(document.querySelectorAll("[data-tour-builder]"), mountBuilder);
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-tour-demo]");
      if (b) { e.preventDefault(); demo(b.getAttribute("data-tour-demo") || ""); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
