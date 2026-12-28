/* DiraFinder — topic views (one tab per topic) + nested tab panels, deep-linkable by #id. */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (x) { return document.getElementById(x); };

  var VIEWS = [
    { id: "home", sections: ["top", "how", "hub"], title: "בית" },
    { id: "search", sections: ["search"], title: "חיפוש דירות" },
    { id: "areas", sections: ["areas"], title: "אזורים ושכונות" },
    { id: "kns", sections: ["kns"], title: "כונס נכסים" },
    { id: "calc", sections: ["calc"], title: "משכנתא" },
    { id: "live", sections: ["live"], title: "נתונים חיים" },
    { id: "decide", sections: ["decide"], title: "עזרה בהחלטה" },
    { id: "post", sections: ["post"], title: "פרסום נכס" },
    { id: "guide", sections: ["guide"], title: "מדריך קנייה" },
    { id: "faq", sections: ["faq"], title: "שאלות נפוצות" },
    { id: "sources", sections: ["sources"], title: "מקורות" }
  ];
  var booting = true;
  var BASE_TITLE = document.title, current = null;
  var nav = $("topNav");
  var navLinks = nav ? nav.querySelectorAll('a[href^="#"]') : [];
  var linkView = { top: "home" };

  VIEWS.forEach(function (v) {
    v.sections.forEach(function (sid) { var el = $(sid); if (el) el.setAttribute("data-view", v.id); });
  });

  function centerIn(box, item) {
    if (box.scrollWidth <= box.clientWidth + 1) return;
    var b = box.getBoundingClientRect(), r = item.getBoundingClientRect();
    box.scrollBy({ left: (r.left + r.width / 2) - (b.left + b.width / 2), behavior: "auto" });
  }
  function viewOf(el) { var s = el && el.closest ? el.closest("[data-view]") : null; return s ? s.getAttribute("data-view") : null; }

  function show(vid) {
    if (vid === current) return false;
    current = vid;
    document.querySelectorAll("main [data-view]").forEach(function (s) { s.hidden = s.getAttribute("data-view") !== vid; s.classList.toggle("enter", !booting && !s.hidden); });
    navLinks.forEach(function (a) {
      var h = a.getAttribute("href").slice(1), v = linkView[h] || h;
      if (v === vid) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var v = VIEWS.filter(function (x) { return x.id === vid; })[0];
    document.title = vid === "home" ? BASE_TITLE : v.title + " · DiraFinder";
    document.querySelectorAll('[data-view="' + vid + '"] .reveal').forEach(function (r) { r.classList.add("in"); });
    var cur = nav && nav.querySelector('[aria-current="page"]');
    if (cur) centerIn(nav, cur);
    return true;
  }

  /* make sure the element is visible: its view and every tab panel around it */
  function reveal(el) {
    var vid = viewOf(el); if (vid) show(vid);
    var p = el;
    while (p && p !== document.body) {
      if (p.classList && p.classList.contains("dt-panel")) selectPanel(p, false);
      p = p.parentElement;
    }
  }

  /* any existing code that scrolls to an element in a hidden view keeps working */
  var nativeSIV = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (o) {
    if (this.closest && this.closest("main")) {
      var before = current; reveal(this);
      if (current !== before) { var v = VIEWS.filter(function (x) { return x.id === current; })[0]; try { history.pushState(null, "", "#" + v.sections[0]); } catch (e) {} }
    }
    return nativeSIV.call(this, o);
  };

  function scrollToEl(el, isRoot) {
    if (isRoot) { window.scrollTo(0, 0); return; }
    nativeSIV.call(el, { behavior: reduceMotion || booting ? "auto" : "smooth", block: "start" });
  }

  /* tables become labelled cards on phones */
  document.querySelectorAll(".dt-table").forEach(function (t) {
    var heads = Array.prototype.map.call(t.querySelectorAll("thead th"), function (h) { return h.textContent; });
    t.querySelectorAll("tbody tr").forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (c, i) { if (i) c.setAttribute("data-label", heads[i] || ""); });
    });
  });

  function route(initial) {
    var h = decodeURIComponent(location.hash.slice(1));
    var el = h ? $(h) : null;
    if (!h) { show("home"); if (!initial) window.scrollTo(0, 0); return; }
    if (!el || (!viewOf(el) && h !== "main")) { show(current || "home"); if (!initial && h) window.scrollTo(0, 0); return; }
    if (h === "main") { $("main").focus(); return; }
    var vid = viewOf(el), changed = show(vid);
    reveal(el);
    var root = el.getAttribute("data-view") || (el.parentElement && el.parentElement.closest("[data-view]") === null);
    var isPanel = el.classList.contains("dt-panel");
    if (root) scrollToEl(el, true);
    else if (isPanel) scrollToEl(el.closest(".dtabs") || el, false);
    else scrollToEl(el, false);
    if (changed && root) { var hd = el.querySelector("h1, h2"); if (hd) { hd.setAttribute("tabindex", "-1"); hd.focus({ preventScroll: true }); } }
  }

  /* ---------- nested tabs ---------- */
  function selectPanel(panel, user) {
    var box = panel.parentElement.closest("[data-tabs]"); if (!box) return;
    var list = box.querySelector(":scope > .dt-list");
    list.querySelectorAll('[role="tab"]').forEach(function (t) {
      var on = t.getAttribute("aria-controls") === panel.id;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      if (on) centerIn(list, t);
    });
    box.querySelectorAll(":scope > .dt-panel").forEach(function (p) { p.hidden = p !== panel; });
    if (user) { try { history.replaceState(null, "", "#" + panel.id); } catch (e) {} }
  }
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll(":scope > .dt-list [role=tab]"));
    tabs.forEach(function (t, i) {
      var pid = t.getAttribute("aria-controls"); t.id = t.id || "tab-" + pid; t.type = "button";
      var p = $(pid); if (p) p.setAttribute("aria-labelledby", t.id);
      t.addEventListener("click", function () { selectPanel($(pid), true); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0, n = null;
        if (d) n = tabs[(i + d + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0]; if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); selectPanel($(n.getAttribute("aria-controls")), true); n.focus(); }
      });
    });
    var first = tabs[0] && $(tabs[0].getAttribute("aria-controls")); if (first) selectPanel(first, false);
  });

  /* ---------- area region chips ---------- */
  (function () {
    var box = $("aRegions"), grid = $("agrid"); if (!box || !grid) return;
    var cards = grid.querySelectorAll(".acard"), regs = [];
    cards.forEach(function (c) { var r = c.dataset.region; if (r && regs.indexOf(r) < 0) regs.push(r); });
    box.innerHTML = ['<button type="button" aria-pressed="true" data-r="">כל האזורים</button>'].concat(regs.map(function (r) {
      var n = grid.querySelectorAll('.acard[data-region="' + r + '"]').length;
      return '<button type="button" aria-pressed="false" data-r="' + r + '">' + r + ' <span class="cnt">' + n + "</span></button>";
    })).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      box.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cards.forEach(function (c) { c.hidden = !!b.dataset.r && c.dataset.region !== b.dataset.r; });
    });
  })();

  /* ---------- "next topic" at the end of each view ---------- */
  VIEWS.forEach(function (v, i) {
    if (v.id === "home") return;
    var last = $(v.sections[v.sections.length - 1]); if (!last) return;
    var prev = VIEWS[i - 1], next = VIEWS[i + 1];
    var w = document.createElement("nav"); w.className = "view-pager"; w.setAttribute("aria-label", "מעבר בין נושאים");
    w.innerHTML = (prev ? '<a class="vp prev" href="#' + prev.sections[0] + '"><small>הקודם</small><b>→ ' + prev.title + "</b></a>" : "<span></span>") +
      (next ? '<a class="vp next" href="#' + next.sections[0] + '"><small>הנושא הבא</small><b>' + next.title + " ←</b></a>" : "<span></span>");
    (last.querySelector(":scope > .wrap") || last).appendChild(w);
  });

  window.addEventListener("hashchange", function () { route(false); });
  /* clicking the tab you're already on still scrolls to its top */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || a.hasAttribute("data-goto")) return;
    if (a.getAttribute("href") === location.hash) { e.preventDefault(); route(false); }
  });
  window.DF_VIEWS = { show: show, reveal: reveal };
  route(true);
  /* layout settles after fonts and images load: land on the deep link again */
  window.addEventListener("load", function () { if (location.hash.length > 1) route(true); booting = false; });
  setTimeout(function () { booting = false; }, 4000);
})();
