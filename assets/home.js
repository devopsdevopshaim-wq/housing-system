/* DiraFinder — homepage widgets: hero search, quick affordability check, guide tabs, photo credits. */
(function () {
  "use strict";
  function $(x) { return document.getElementById(x); }
  var nf = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });
  function ils(n) { return "₪" + nf.format(Math.round(n)); }
  function num(v) { var n = parseFloat(String(v).replace(/[^\d.]/g, "")); return isFinite(n) ? n : 0; }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(id) { var el = $(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }

  function segGroup(g, cb) {
    g.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); cb(b.dataset.mode || b.dataset.v);
      });
    });
  }

  /* ---------- hero search → drives the main search panel ---------- */
  function initHeroSearch() {
    var form = $("heroSearch"), sel = $("hsCity"), main = $("sCity"); if (!form || !main) return;
    var mode = "sale";
    function fillCities() { sel.innerHTML = '<option value="">כל הערים</option>' + main.innerHTML; sel.value = ""; }
    fillCities();
    segGroup(form.querySelector(".hs-tabs"), function (m) { mode = m; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var tab = document.querySelector('#tabs [data-mode="' + mode + '"]'); if (tab) tab.click();
      if (sel.value) {
        // the main city list depends on mode; pick the value if it exists
        var has = Array.prototype.some.call(main.options, function (o) { return o.value === sel.value; });
        if (has) { main.value = sel.value; main.dispatchEvent(new Event("change")); }
      }
      var max = $("hsMax").value, pmax = $("sPmax");
      if (max && pmax) {
        var best = null;
        Array.prototype.forEach.call(pmax.options, function (o) { var v = +o.value; if (v >= +max && (best == null || v < +best.value)) best = o; });
        if (best) { pmax.value = best.value; pmax.dispatchEvent(new Event("change")); }
      }
      go("search");
    });
  }

  /* ---------- quick affordability check ---------- */
  function initQuickCalc() {
    var eq = $("qcEq"), inc = $("qcInc"), purpose = "residence"; if (!eq || !window.MTG) return;
    function calc() {
      var r = window.MTG.quickMax(num(eq.value), num(inc.value), purpose);
      var txt = r.price > 0 ? ils(Math.floor(r.price / 10000) * 10000) : "—", el = $("qcMax");
      if (el.textContent !== txt) { el.textContent = txt; var o = el.parentNode; o.classList.remove("pop"); void o.offsetWidth; o.classList.add("pop"); }
      $("qcSub").textContent = r.price > 0
        ? "בלי תיווך · משכנתא כ־" + ils(r.loan) + " · החזר ראשון כ־" + ils(r.pay) + " לחודש · " + (r.binding === "ltv" ? "ההון העצמי הוא המגבלה" : "ההכנסה היא המגבלה")
        : "הזינו הון עצמי והכנסה";
      try { localStorage.setItem("df-budget", JSON.stringify({ max: r.price > 0 ? Math.floor(r.price / 10000) * 10000 : 0, equity: num(eq.value), income: num(inc.value), purpose: purpose })); } catch (e) {}
      window.dispatchEvent(new Event("df-budget"));
      return r;
    }
    [eq, inc].forEach(function (el) {
      el.addEventListener("focus", function () { el.value = num(el.value) || ""; });
      el.addEventListener("blur", function () { el.value = ils(num(el.value)); calc(); });
      el.addEventListener("input", calc);
    });
    segGroup($("qcPurpose"), function (v) { purpose = v; calc(); });
    $("qcMore").addEventListener("click", function () {
      var r = calc();
      window.MTG.applyProfile({ incA: num(inc.value), incB: 0, other: 0, oblig: 0, term: 30, ptiCap: 0.4, broker: false, advisor: false, equity: num(eq.value), purpose: purpose, price: Math.max(300000, Math.floor(r.price / 10000) * 10000) });
    });
    calc();
  }

  /* ---------- guide tabs ---------- */
  function initGuide() {
    var tabs = document.querySelectorAll("#gTabs [role=tab]"); if (!tabs.length) return;
    function show(id) {
      tabs.forEach(function (t) { var on = t.dataset.g === id; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      document.querySelectorAll(".g-pane").forEach(function (p) { p.hidden = p.id !== id; });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(t.dataset.g); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0;
        if (d) { e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; show(n.dataset.g); n.focus(); }
      });
    });
    show("g-second");
  }

  /* ---------- photo credits (licence attribution) ---------- */
  function initCredits() {
    var c = window.PHOTO_CREDITS, el = $("photoCredit"); if (!c || !el || !c.length) return;
    el.innerHTML = "צילומים: " + c.map(function (x) {
      var a = document.createElement("a"); a.href = x.page; a.target = "_blank"; a.rel = "noopener";
      a.textContent = x.label + " · " + (x.artist || "Wikimedia Commons") + " · " + x.license;
      return a.outerHTML;
    }).join(" · ");
  }

  /* ---------- header shadow on scroll ---------- */
  function initHeader() {
    var h = document.querySelector("header.top"); if (!h) return;
    function on() { h.classList.toggle("scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", on, { passive: true }); on();
  }

  function init() { initHeroSearch(); initQuickCalc(); initGuide(); initCredits(); initHeader(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
