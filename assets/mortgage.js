/* DiraFinder — Mortgage Center
 * Eligibility (Bank of Israel limits), mix comparison, bank-offer comparison,
 * amortization schedule and purchase roadmap. Runs fully in the browser.
 * All figures are indicative. Market data below is updated by hand — see DATA.asOf.
 */
(function () {
  "use strict";

  /* ================= MARKET DATA ================= */
  // Update these when Bank of Israel publishes new figures.
  var DATA = {
    asOf: "דצמבר 2026",
    boiRate: 3.25,            // ריבית בנק ישראל — החלטה 23.11.2026
    prime: 4.75,              // פריים = ריבית בנק ישראל + 1.5%
    decision: "23.11.2026",
    nextDecision: "4.1.2027",
    tracks: {
      prime:  { name: "פריים",                   short: "פריים",   idx: false, kind: "prime", rate: 4.18, src: "ממוצע בנק ישראל, אוק׳ 2026 (פריים −0.57%)", color: "#2f5bea" },
      kalatz: { name: "קבועה לא צמודה",          short: "קל״צ",    idx: false, kind: "fixed", rate: 4.61, src: "ממוצע בנק ישראל, אוק׳ 2026", color: "#0f2a6b" },
      katz:   { name: "קבועה צמודה למדד",        short: "ק״צ",     idx: true,  kind: "fixed", rate: 3.53, src: "ממוצע בנק ישראל, אוק׳ 2026", color: "#c08a1e" },
      v5tz:   { name: "משתנה כל 5 · צמודה",      short: "מ״צ 5",   idx: true,  kind: "var5",  rate: 3.19, src: "ממוצע בנק ישראל, אוג׳ 2026", color: "#139a6b" },
      v5ltz:  { name: "משתנה כל 5 · לא צמודה",   short: "מל״צ 5",  idx: false, kind: "var5",  rate: 4.45, src: "הערכה: עדכנו לפי הצעת הבנק", color: "#8a4fd1" }
    },
    // מדרגות מס רכישה (קפואות עד ינואר 2028)
    taxSingle: [[1978745, 0], [2347040, 0.035], [6055070, 0.05], [20183565, 0.08], [Infinity, 0.10]],
    taxAdditional: [[6055070, 0.08], [Infinity, 0.10]],
    VAT: 0.18
  };
  var KEYS = ["prime", "kalatz", "katz", "v5tz", "v5ltz"];
  var LTV = { residence: 0.75, upgrade: 0.70, investment: 0.50 };
  var PURPOSE_NAME = { residence: "דירה יחידה", upgrade: "משפר דיור", investment: "דירה נוספת / השקעה" };
  var MAX_AGE_END = 80, TERM_MAX = 30, PTI_HARD = 0.50;

  // Mix presets. The three "סל" baskets are Bank of Israel's uniform baskets,
  // which every bank must quote, so they compare offers like for like.
  var PRESETS = [
    { id: "s1", name: "סל אחיד 1", tag: "בנק ישראל", desc: "100% קבועה לא צמודה. יציבות מלאה, החזר התחלתי גבוה.", mix: { kalatz: 1 } },
    { id: "s2", name: "סל אחיד 2", tag: "בנק ישראל", desc: "⅓ קל״צ · ⅓ פריים · ⅓ משתנה כל 5 צמודה.", mix: { kalatz: 1 / 3, prime: 1 / 3, v5tz: 1 / 3 } },
    { id: "s3", name: "סל אחיד 3", tag: "בנק ישראל", desc: "½ קל״צ · ½ פריים. פשוט ונזיל, בלי הצמדה למדד.", mix: { kalatz: 0.5, prime: 0.5 } },
    { id: "safe", name: "שמרני", tag: "החזר יציב", desc: "רוב ההלוואה בקבועה לא צמודה, פריים לגמישות.", mix: { kalatz: 0.6, prime: 0.25, katz: 0.15 } },
    { id: "flex", name: "גמיש", tag: "החזר התחלתי נמוך", desc: "פריים מקסימלי (⅔) לפירעון מוקדם בלי עמלות, שליש קבועה.", mix: { prime: 0.6667, kalatz: 0.3333 } },
    { id: "custom", name: "מותאם אישית", tag: "שלך", desc: "בנו את התמהיל בעצמכם.", mix: { prime: 0.4, kalatz: 0.35, v5tz: 0.25 } }
  ];

  var BANKS = ["מזרחי טפחות", "לאומי", "הפועלים", "דיסקונט", "הבינלאומי", "ירושלים", "מרכנתיל", "אחר"];

  /* ================= HELPERS ================= */
  function $(x) { return document.getElementById(x); }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nf0 = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });
  function fmt(n) { return nf0.format(Math.round(isFinite(n) ? n : 0)); }
  function ils(n) { return "₪" + fmt(n); }
  function kils(n) { return Math.abs(n) >= 1e6 ? "₪" + (n / 1e6).toFixed(2) + "M" : "₪" + fmt(n / 1000) + "K"; }
  function pct(n, d) { return (isFinite(n) ? (n * 100).toFixed(d == null ? 1 : d) : "0") + "%"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("df-mtg-" + k)); localStorage.setItem("df-mtg-" + k, JSON.stringify(v)); } catch (e) { return null; } }
  function tween(el, to, f) {
    to = isFinite(to) ? to : 0;
    var from = parseFloat(el.dataset.v || "0");
    el.dataset.v = to; el.textContent = f(to);
    if (reduceMotion || from === to) return;
    var t0 = performance.now();
    function step(now) {
      var p = Math.min(1, (now - t0) / 420), e = 1 - Math.pow(1 - p, 3);
      el.textContent = f(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step); else el.textContent = f(to);
    }
    requestAnimationFrame(step);
  }

  function purchaseTax(price, purpose) {
    var br = purpose === "investment" ? DATA.taxAdditional : DATA.taxSingle, tax = 0, lo = 0;
    for (var i = 0; i < br.length; i++) {
      var hi = br[i][0];
      if (price > lo) tax += (Math.min(price, hi) - lo) * br[i][1];
      lo = hi;
    }
    return tax;
  }
  function closingCosts(price, o) {
    var lawyer = price * 0.005 * (1 + DATA.VAT);
    var broker = o.broker ? price * 0.02 * (1 + DATA.VAT) : 0;
    var fixed = 2500 /* שמאי */ + 2500 /* פתיחת תיק ועמלות */ + (o.advisor ? 8000 : 0);
    return { lawyer: lawyer, broker: broker, fixed: fixed, total: lawyer + broker + fixed };
  }

  /* ================= AMORTIZATION ENGINE =================
   * Spitzer (equal-payment) schedule per track, simulated monthly.
   * - Indexed tracks: balance is linked to CPI each month, payment recomputed.
   * - Prime: margin fixed, the prime rate moves by `shock` (ramped over months 12–36).
   * - Variable every 5: rate resets at month 60, 120… to base + shock.
   */
  function simulate(loan, mix, rates, years, opt) {
    var n = Math.round(years * 12), cpiM = Math.pow(1 + opt.cpi / 100, 1 / 12) - 1;
    var monthly = new Float64Array(n), yearly = [];
    for (var y = 0; y < Math.ceil(n / 12); y++) yearly.push({ pay: 0, prin: 0, int: 0, idx: 0, bal: 0 });
    var tot = { paid: 0, int: 0, idx: 0 }, perTrack = {};
    KEYS.forEach(function (k) {
      var share = mix[k] || 0; if (share <= 0) return;
      var t = DATA.tracks[k], bal = loan * share, r0 = (rates[k] != null ? rates[k] : t.rate) / 100;
      var first = 0, paid = 0;
      for (var m = 0; m < n; m++) {
        var rate = r0;
        if (t.kind === "prime") rate = r0 + (opt.shock / 100) * (m < 12 ? 0 : Math.min(1, (m - 12) / 24));
        else if (t.kind === "var5" && m >= 60) rate = r0 + opt.shock / 100;
        rate = Math.max(0.001, rate);
        var Y = yearly[Math.floor(m / 12)];
        if (t.idx) { var ix = bal * cpiM; bal += ix; Y.idx += ix; tot.idx += ix; }
        var rm = rate / 12, rem = n - m;
        var pay = bal * rm / (1 - Math.pow(1 + rm, -rem));
        var int = bal * rm, prin = pay - int;
        bal -= prin;
        monthly[m] += pay; Y.pay += pay; Y.prin += prin; Y.int += int; tot.int += int; tot.paid += pay; paid += pay;
        if (m === 0) first = pay;
        if (m % 12 === 11 || m === n - 1) Y.bal += Math.max(0, bal);
      }
      perTrack[k] = { amount: loan * share, first: first, paid: paid, rate: r0 };
    });
    var max = 0, maxM = 0;
    for (var i = 0; i < n; i++) if (monthly[i] > max) { max = monthly[i]; maxM = i; }
    var wr = 0; KEYS.forEach(function (k) { wr += (mix[k] || 0) * (rates[k] != null ? rates[k] : DATA.tracks[k].rate); });
    return { first: monthly[0] || 0, max: max, maxYear: Math.floor(maxM / 12) + 1, paid: tot.paid, int: tot.int, idx: tot.idx,
      cost: tot.paid - loan, ratio: loan > 0 ? tot.paid / loan : 0, yearly: yearly, monthly: monthly, perTrack: perTrack, wRate: wr };
  }
  function fixedShare(mix) { return (mix.kalatz || 0) + (mix.katz || 0); }
  function compliant(mix) { return fixedShare(mix) >= 1 / 3 - 0.005; }
  function mixSum(mix) { return KEYS.reduce(function (s, k) { return s + (mix[k] || 0); }, 0); }

  /* ================= STATE ================= */
  var S = store("state") || {};
  S = Object.assign({
    incA: 14000, incB: 11000, other: 0, oblig: 1200, equity: 800000, age: 37, price: 2400000,
    purpose: "residence", term: 30, ptiCap: 0.40, broker: true, advisor: false,
    cpi: 2.0, shock: 1.5, preset: "s2", custom: { prime: 0.4, kalatz: 0.35, v5tz: 0.25 },
    loanOverride: null, offers: null, basket: "s2", checks: {},
    q: { stable: "yes", early: "maybe", sens: "mid" }
  }, S);
  if (!S.offers) S.offers = [
    { bank: "מזרחי טפחות", r: {} }, { bank: "לאומי", r: {} }, { bank: "הפועלים", r: {} }, { bank: "דיסקונט", r: {} }
  ];
  var saveT; function save() { clearTimeout(saveT); saveT = setTimeout(function () { store("state", S); }, 250); }

  function presetMix(id) { if (id === "custom") return S.custom; var p = PRESETS.filter(function (x) { return x.id === id; })[0]; return p ? p.mix : PRESETS[1].mix; }
  function baseRates() { var r = {}; KEYS.forEach(function (k) { r[k] = DATA.tracks[k].rate; }); return r; }
  function termYears() { return clamp(Math.min(S.term, MAX_AGE_END - S.age), 4, TERM_MAX); }
  function scen(shock) { return { cpi: S.cpi, shock: shock == null ? S.shock : shock }; }

  /* ================= ELIGIBILITY ================= */
  var E = {};
  function computeEligibility() {
    var net = S.incA + S.incB + S.other, term = termYears(), ltv = LTV[S.purpose];
    var mix = presetMix(S.preset), rates = baseRates();
    var per1 = simulate(1e6, mix, rates, term, scen(0)), perStress = simulate(1e6, mix, rates, term, { cpi: 0, shock: Math.max(S.shock, 2) }); // real terms: income is assumed to keep pace with CPI
    var payPer1 = per1.first / 1e6;
    var payCap = Math.max(0, net * S.ptiCap - S.oblig);
    var byPti = payPer1 > 0 ? payCap / payPer1 : 0;
    var opts = { broker: S.broker, advisor: S.advisor };
    function need(p) { return Math.max(0, p + purchaseTax(p, S.purpose) + closingCosts(p, opts).total - S.equity); }
    function feasible(p) { var L = need(p); return L <= ltv * p + 1 && L <= byPti + 1; }
    var lo = 0, hi = 40e6;
    for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (feasible(mid)) lo = mid; else hi = mid; }
    var maxPrice = lo;
    var price = S.price, tax = purchaseTax(price, S.purpose), costs = closingCosts(price, opts);
    var loanNeed = need(price);
    var maxLoanHere = Math.min(ltv * price, byPti);
    var reqEquity = price * (1 - ltv) + tax + costs.total;
    var ltvReal = price > 0 ? loanNeed / price : 0;
    var payNow = loanNeed * payPer1, payStress = loanNeed * perStress.max / 1e6;
    var pti = net > 0 ? (payNow + S.oblig) / net : 0, ptiS = net > 0 ? (payStress + S.oblig) / net : 0;
    var limits = [["יחס מימון (LTV " + pct(ltv, 0) + ")", ltv * price], ["יחס החזר (" + pct(S.ptiCap, 0) + " מההכנסה)", byPti]].sort(function (a, b) { return a[1] - b[1]; });
    var status, text;
    if (net <= 0) { status = "bad"; text = "הזינו הכנסה חודשית כדי לחשב."; }
    else if (S.equity < reqEquity - 1) { status = "warn"; text = "חסר הון עצמי: לנכס הזה נדרשים " + ils(reqEquity) + " כולל מס ועלויות נלוות."; }
    else if (loanNeed > byPti + 1) { status = "bad"; text = "ההחזר החודשי חורג מרף ההחזר שבחרתם. הקטינו את המחיר או הגדילו הון/תקופה."; }
    else if (ptiS > PTI_HARD) { status = "warn"; text = "עובר כיום, אבל בתרחיש עליית ריבית ההחזר יעבור 50% מההכנסה."; }
    else { status = "ok"; text = "הנכס בהישג יד: עומד במגבלות בנק ישראל ובמבחן הלחץ."; }
    E = { net: net, term: term, ltv: ltv, maxPrice: maxPrice, byPti: byPti, price: price, tax: tax, costs: costs, loanNeed: loanNeed,
      maxLoanHere: maxLoanHere, reqEquity: reqEquity, ltvReal: ltvReal, payNow: payNow, payStress: payStress, pti: pti, ptiS: ptiS,
      binding: limits[0][0], status: status, text: text, payPer1: payPer1 };
    return E;
  }

  function loanAmount() { return S.loanOverride != null ? S.loanOverride : (E.loanNeed > 0 ? E.loanNeed : 1000000); }

  /* ================= RENDER: ELIGIBILITY ================= */
  var SLIDERS = [
    ["incA", "הכנסה נטו · לווה א׳", 0, 50000, 250, ils],
    ["incB", "הכנסה נטו · לווה ב׳", 0, 50000, 250, ils],
    ["other", "הכנסות קבועות נוספות", 0, 20000, 250, ils],
    ["oblig", "התחייבויות חודשיות (הלוואות, ליסינג)", 0, 20000, 100, ils],
    ["equity", "הון עצמי נזיל", 0, 6000000, 10000, ils],
    ["price", "מחיר הנכס", 300000, 12000000, 10000, ils],
    ["age", "גיל הלווה המבוגר", 20, 70, 1, function (v) { return v + " שנים"; }],
    ["term", "תקופת המשכנתא המבוקשת", 5, 30, 1, function (v) { return v + " שנים"; }]
  ];
  function buildEligibilityInputs() {
    var h = SLIDERS.map(function (s) {
      return '<div class="m-field"><div class="m-row"><label for="m_' + s[0] + '">' + s[1] + '</label>' +
        '<input class="m-num" type="text" inputmode="numeric" id="m_' + s[0] + '_n" aria-label="' + s[1] + '"></div>' +
        '<input type="range" id="m_' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '"></div>';
    }).join("");
    $("mElInputs").innerHTML = h;
    SLIDERS.forEach(function (s) {
      var r = $("m_" + s[0]), n = $("m_" + s[0] + "_n");
      r.value = S[s[0]]; n.value = s[5](S[s[0]]);
      r.addEventListener("input", function () { S[s[0]] = +r.value; n.value = s[5](S[s[0]]); if (s[0] === "price") S.loanOverride = null; update(); });
      n.addEventListener("focus", function () { n.value = S[s[0]]; n.select(); });
      function commit() { var v = parseFloat(String(n.value).replace(/[^\d.]/g, "")); if (isFinite(v)) { S[s[0]] = clamp(v, s[2], s[3] * 3); r.value = S[s[0]]; if (s[0] === "price") S.loanOverride = null; } n.value = s[5](S[s[0]]); update(); }
      n.addEventListener("blur", commit);
      n.addEventListener("keydown", function (e) { if (e.key === "Enter") { n.blur(); } });
    });
    segBind("mPurpose", S.purpose, function (v) { S.purpose = v; S.loanOverride = null; update(); });
    segBind("mPti", String(S.ptiCap), function (v) { S.ptiCap = +v; update(); });
    chkBind("mBroker", "broker"); chkBind("mAdvisor", "advisor");
  }
  function segBind(gid, cur, cb) {
    var g = $(gid); if (!g) return;
    g.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.v === cur));
      b.addEventListener("click", function () {
        g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); cb(b.dataset.v);
      });
    });
  }
  function chkBind(id, key) { var c = $(id); c.checked = !!S[key]; c.addEventListener("change", function () { S[key] = c.checked; update(); }); }

  function renderEligibility() {
    var e = E;
    var vd = $("mVerdict"); vd.className = "m-verdict " + e.status; $("mVerdictText").textContent = e.text;
    tween($("mkMaxPrice"), e.maxPrice, ils);
    tween($("mkLoan"), e.loanNeed, ils);
    $("mkLoanSub").textContent = "מקסימום לנכס הזה: " + ils(e.maxLoanHere);
    tween($("mkEquity"), e.reqEquity, ils);
    $("mkEquitySub").textContent = S.equity >= e.reqEquity ? "יש לכם " + ils(S.equity) + " ✓" : "חסרים " + ils(e.reqEquity - S.equity);
    $("mkEquitySub").className = "sub " + (S.equity >= e.reqEquity ? "good" : "bad");
    tween($("mkPay"), e.payNow, ils);
    $("mkPaySub").textContent = "בלחץ (ריבית +" + Math.max(S.shock, 2).toFixed(1) + "%): עד " + ils(e.payStress);
    gauge("mgLtv", e.ltvReal, e.ltv, pct(e.ltvReal) + " / מותר " + pct(e.ltv, 0), e.ltvReal > e.ltv + 1e-6);
    gauge("mgPti", e.pti, PTI_HARD, pct(e.pti) + " · בלחץ " + pct(e.ptiS), e.pti > S.ptiCap + 1e-6, e.pti > 0.33);
    // cost breakdown
    var c = e.costs, total = e.price + e.tax + c.total;
    var rows = [["מחיר הנכס", e.price], ["מס רכישה (" + PURPOSE_NAME[S.purpose] + ")", e.tax], ["עו״ד (0.5% + מע״מ)", c.lawyer]];
    if (S.broker) rows.push(["תיווך (2% + מע״מ)", c.broker]);
    rows.push(["שמאי, פתיחת תיק ועמלות", c.fixed - (S.advisor ? 8000 : 0)]);
    if (S.advisor) rows.push(["יועץ משכנתאות (הערכה)", 8000]);
    $("mCosts").innerHTML = rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + ils(r[1]) + '</b></div>'; }).join("") +
      '<div class="tot"><span>עלות עסקה כוללת</span><b>' + ils(total) + '</b></div>' +
      '<div><span>מתוכה מימון בנקאי</span><b>' + ils(e.loanNeed) + '</b></div>' +
      '<div><span>מתוכה מהון עצמי</span><b>' + ils(total - e.loanNeed) + '</b></div>';
    $("mBinding").textContent = e.net > 0 ? e.binding : "—";
    $("mTermNote").textContent = e.term + " שנים" + (e.term < S.term ? " (קוצר לפי גיל סיום " + MAX_AGE_END + ")" : "");
    $("mMixNote").textContent = presetName(S.preset);
  }
  function gauge(id, v, lim, txt, bad, warn) {
    var el = $(id); el.querySelector(".fill").style.width = clamp(v * 100, 0, 100) + "%";
    el.querySelector(".fill").style.background = bad ? "var(--bad)" : (warn ? "var(--warn)" : "var(--live)");
    el.querySelector(".lim").style.insetInlineStart = lim * 100 + "%";
    el.querySelector(".txt").textContent = txt;
  }
  function presetName(id) { var p = PRESETS.filter(function (x) { return x.id === id; })[0]; return p ? p.name : ""; }

  /* ================= RENDER: MIX & COMPARE ================= */
  function buildMixUI() {
    $("mPresets").innerHTML = PRESETS.map(function (p) {
      return '<button type="button" class="m-preset" data-id="' + p.id + '"><span class="pt">' + p.tag + '</span><b>' + p.name + '</b><span class="pd">' + p.desc + '</span></button>';
    }).join("");
    $("mPresets").querySelectorAll(".m-preset").forEach(function (b) {
      b.addEventListener("click", function () { S.preset = b.dataset.id; update(); });
    });
    $("mCustom").innerHTML = KEYS.map(function (k) {
      var t = DATA.tracks[k];
      return '<div class="m-cus"><i style="background:' + t.color + '"></i><label for="mc_' + k + '">' + t.name + '</label>' +
        '<input type="range" id="mc_' + k + '" min="0" max="100" step="1"><output id="mc_' + k + '_o"></output></div>';
    }).join("") + '<div class="m-cus-sum" id="mCusSum"></div>';
    KEYS.forEach(function (k) {
      var r = $("mc_" + k); r.value = Math.round((S.custom[k] || 0) * 100);
      r.addEventListener("input", function () { S.custom[k] = +r.value / 100; S.preset = "custom"; update(); });
    });
    var L = $("mLoan"), Ln = $("mLoan_n");
    L.addEventListener("input", function () { S.loanOverride = +L.value; update(); });
    Ln.addEventListener("focus", function () { Ln.value = Math.round(loanAmount()); Ln.select(); });
    Ln.addEventListener("blur", function () { var v = parseFloat(String(Ln.value).replace(/[^\d.]/g, "")); if (isFinite(v) && v > 0) S.loanOverride = clamp(v, 50000, 30e6); update(); });
    Ln.addEventListener("keydown", function (e) { if (e.key === "Enter") Ln.blur(); });
    $("mLoanReset").addEventListener("click", function () { S.loanOverride = null; update(); });
    ["mCpi", "mShock"].forEach(function (id) {
      var r = $(id); r.value = id === "mCpi" ? S.cpi : S.shock;
      r.addEventListener("input", function () { if (id === "mCpi") S.cpi = +r.value; else S.shock = +r.value; update(); });
    });
    // recommendation questionnaire
    ["qStable", "qEarly", "qSens"].forEach(function (gid) {
      var key = { qStable: "stable", qEarly: "early", qSens: "sens" }[gid];
      segBind(gid, S.q[key], function (v) { S.q[key] = v; update(); });
    });
    $("mApplyRec").addEventListener("click", function () { var r = recommend(); S.preset = r.id; if (r.id === "custom") S.custom = r.mix; update(); });
  }

  function recommend() {
    var q = S.q, pti = E.pti || 0, why = [], id, mix;
    var fragile = q.sens === "high" || q.stable === "no" || pti > 0.35;
    if (fragile) {
      id = "safe"; mix = presetMix("safe");
      if (q.sens === "high") why.push("ביקשתם החזר צפוי: רוב ההלוואה בקבועה לא צמודה לא מושפעת מריבית או ממדד.");
      if (q.stable === "no") why.push("הכנסה לא יציבה מחייבת החזר שלא יקפוץ: מקטינים פריים ומשתנה.");
      if (pti > 0.35) why.push("יחס ההחזר שלכם (" + pct(pti) + ") גבוה, כך שאין מרווח לעליית ריבית.");
    } else if (q.early === "yes") {
      id = "flex"; mix = presetMix("flex");
      why.push("אם אתם מתכננים לפרוע או למכור בתוך שנים ספורות, פריים מאפשר פירעון מוקדם כמעט בלי עמלות.");
      why.push("השליש הקבוע הוא מינימום החובה של בנק ישראל ושומר על עוגן יציבות.");
    } else {
      id = "s2"; mix = presetMix("s2");
      why.push("פרופיל מאוזן: סל 2 מפזר סיכון בין ריבית קבועה, פריים ומשתנה צמודה.");
      why.push("זה גם סל אחיד, כך שכל בנק חייב לתמחר אותו ואפשר להשוות הצעות אחד לאחד.");
      if (q.sens === "low") why.push("אם אתם סובלניים לתנודות, אפשר להעלות את חלק הפריים עד ⅔ ולחסוך בהחזר ההתחלתי.");
    }
    if (S.cpi >= 3) why.push("בהנחת אינפלציה גבוהה (" + S.cpi + "%) מומלץ להימנע מהגדלת חלק המסלולים הצמודים.");
    return { id: id, mix: mix, why: why };
  }

  var lastSims = {};
  function renderMix() {
    var loan = loanAmount(), term = termYears(), rates = baseRates();
    var L = $("mLoan"); L.max = Math.max(5e6, Math.ceil(loan / 1e6) * 1e6); L.value = loan;
    $("mLoan_n").value = ils(loan);
    $("mLoanReset").hidden = S.loanOverride == null;
    $("mCpi_o").textContent = S.cpi.toFixed(1) + "%"; $("mShock_o").textContent = "+" + S.shock.toFixed(2) + "%";
    $("mPresets").querySelectorAll(".m-preset").forEach(function (b) {
      var on = b.dataset.id === S.preset; b.setAttribute("aria-pressed", String(on));
    });
    $("mCustomWrap").hidden = S.preset !== "custom";
    KEYS.forEach(function (k) { $("mc_" + k).value = Math.round((S.custom[k] || 0) * 100); $("mc_" + k + "_o").textContent = Math.round((S.custom[k] || 0) * 100) + "%"; });
    var cs = mixSum(S.custom), csEl = $("mCusSum");
    csEl.textContent = "סה״כ " + Math.round(cs * 100) + "%" + (Math.abs(cs - 1) > 0.005 ? " · נדרש 100% (החישוב מנרמל)" : " ✓") + " · קבועה " + pct(fixedShare(S.custom) / (cs || 1), 0) + (compliant(norm(S.custom)) ? "" : " · מתחת לשליש שקבע בנק ישראל");
    csEl.className = "m-cus-sum" + (Math.abs(cs - 1) > 0.005 || !compliant(norm(S.custom)) ? " bad" : "");

    // compare all presets
    var rows = PRESETS.map(function (p) {
      var mix = norm(p.id === "custom" ? S.custom : p.mix);
      var base = simulate(loan, mix, rates, term, scen(0));
      var stress = simulate(loan, mix, rates, term, scen());
      return { p: p, mix: mix, base: base, stress: stress };
    });
    lastSims = {}; rows.forEach(function (r) { lastSims[r.p.id] = r; });
    var minFirst = Math.min.apply(null, rows.map(function (r) { return r.base.first; }));
    var minPaid = Math.min.apply(null, rows.map(function (r) { return r.stress.paid; }));
    var minMax = Math.min.apply(null, rows.map(function (r) { return r.stress.max; }));
    $("mCompare").innerHTML =
      '<thead><tr><th>תמהיל</th><th>הרכב</th><th>ריבית משוקללת</th><th>החזר ראשון</th><th>החזר מרבי בתרחיש</th><th>סה״כ תשלומים בתרחיש</th><th>עלות האשראי</th><th>בנק ישראל</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var on = r.p.id === S.preset;
        return '<tr class="' + (on ? "on" : "") + '" data-id="' + r.p.id + '"><th scope="row">' + r.p.name + '</th>' +
          '<td>' + mixBar(r.mix, true) + '</td>' +
          '<td class="n">' + r.base.wRate.toFixed(2) + '%</td>' +
          '<td class="n' + (r.base.first <= minFirst + 1 ? " best" : "") + '">' + ils(r.base.first) + '</td>' +
          '<td class="n' + (r.stress.max <= minMax + 1 ? " best" : "") + '">' + ils(r.stress.max) + '<small>שנה ' + r.stress.maxYear + '</small></td>' +
          '<td class="n' + (r.stress.paid <= minPaid + 1 ? " best" : "") + '">' + ils(r.stress.paid) + '</td>' +
          '<td class="n">' + ils(r.stress.cost) + '<small>' + r.stress.ratio.toFixed(2) + ' ₪ לכל ₪</small></td>' +
          '<td>' + (compliant(r.mix) ? '<span class="ok-pill">תקין</span>' : '<span class="bad-pill">קבועה &lt; ⅓</span>') + '</td></tr>';
      }).join("") + "</tbody>";
    $("mCompare").querySelectorAll("tbody tr").forEach(function (tr) { tr.addEventListener("click", function () { S.preset = tr.dataset.id; update(); }); });

    // selected mix detail
    var sel = lastSims[S.preset] || rows[1];
    $("mSelName").textContent = sel.p.name;
    $("mSelBar").innerHTML = mixBar(sel.mix, false);
    $("mSelTracks").innerHTML = KEYS.filter(function (k) { return sel.mix[k] > 0; }).map(function (k) {
      var t = DATA.tracks[k], pt = sel.base.perTrack[k];
      return '<div><i style="background:' + t.color + '"></i><span class="tn">' + t.name + '</span><span class="n">' + ils(pt.amount) + '</span><span class="n">' + t.rate.toFixed(2) + '%' + (t.idx ? " + מדד" : "") + '</span><span class="n">' + ils(pt.first) + ' / חודש</span></div>';
    }).join("");
    tween($("msFirst"), sel.base.first, ils); tween($("msMax"), sel.stress.max, ils);
    tween($("msPaid"), sel.stress.paid, kils); tween($("msCost"), sel.stress.int + sel.stress.idx, kils);
    $("msCostSub").textContent = "ריבית " + kils(sel.stress.int) + " · הצמדה " + kils(sel.stress.idx);
    $("msFirstSub").textContent = "תקופה " + term + " שנים";
    $("msMaxSub").textContent = "פריים/משתנה +" + S.shock.toFixed(2) + "% · מדד " + S.cpi.toFixed(1) + "%";
    drawPaymentChart(rows);

    var rec = recommend();
    $("mRecName").textContent = presetName(rec.id);
    $("mRecWhy").innerHTML = rec.why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("");
    $("mApplyRec").disabled = S.preset === rec.id;
    $("mApplyRec").textContent = S.preset === rec.id ? "זה התמהיל הנבחר ✓" : "החל את ההמלצה";
  }
  function norm(mix) { var s = mixSum(mix) || 1, o = {}; KEYS.forEach(function (k) { o[k] = (mix[k] || 0) / s; }); return o; }
  function mixBar(mix, mini) {
    return '<div class="m-mixbar' + (mini ? " mini" : "") + '">' + KEYS.filter(function (k) { return mix[k] > 0.001; }).map(function (k) {
      var t = DATA.tracks[k], p = Math.round(mix[k] * 100);
      return '<span style="flex-basis:' + (mix[k] * 100) + '%;background:' + t.color + '" title="' + t.name + " " + p + '%">' + (mini ? "" : (p >= 9 ? t.short + " " + p + "%" : "")) + "</span>";
    }).join("") + "</div>";
  }

  /* SVG line chart: monthly payment by year, per preset (stress scenario). */
  function drawPaymentChart(rows) {
    var W = 720, H = 260, pl = 64, pr = 16, pt = 16, pb = 30;
    var years = rows[0].stress.yearly.length;
    var series = rows.map(function (r) { return { id: r.p.id, name: r.p.name, v: r.stress.yearly.map(function (y, i) { var mths = Math.min(12, r.stress.monthly.length - i * 12); return y.pay / mths; }) }; });
    var all = []; series.forEach(function (s) { all = all.concat(s.v); });
    var ymax = Math.max.apply(null, all) * 1.06, ymin = Math.min.apply(null, all) * 0.9;
    ymin = Math.max(0, Math.floor(ymin / 1000) * 1000);
    function X(i) { return W - pr - (i / Math.max(1, years - 1)) * (W - pl - pr); } // RTL: year 1 on the right
    function Yp(v) { return pt + (1 - (v - ymin) / (ymax - ymin || 1)) * (H - pt - pb); }
    var g = "";
    for (var k = 0; k <= 4; k++) {
      var val = ymin + (ymax - ymin) * k / 4, yy = Yp(val);
      g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy + '" y2="' + yy + '" class="grid"/><text x="' + (pl - 8) + '" y="' + (yy + 4) + '" class="ax" text-anchor="end">' + kils(val) + "</text>";
    }
    for (var yv = 0; yv < years; yv += 5) g += '<text x="' + X(yv) + '" y="' + (H - 8) + '" class="ax" text-anchor="middle">שנה ' + (yv + 1) + "</text>";
    var colors = { s1: "#0f2a6b", s2: "#2f5bea", s3: "#139a6b", safe: "#c08a1e", flex: "#d0463b", custom: "#8a4fd1" };
    var lines = series.map(function (s) {
      var d = s.v.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Yp(v).toFixed(1); }).join(" ");
      var on = s.id === S.preset;
      return '<path d="' + d + '" fill="none" stroke="' + colors[s.id] + '" stroke-width="' + (on ? 3 : 1.4) + '" opacity="' + (on ? 1 : 0.5) + '" stroke-linejoin="round"><title>' + s.name + "</title></path>";
    }).join("");
    $("mChart").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="החזר חודשי ממוצע לפי שנה, לכל תמהיל">' + g + lines + "</svg>";
    $("mChartLegend").innerHTML = series.map(function (s) {
      return '<span class="' + (s.id === S.preset ? "on" : "") + '"><i style="background:' + colors[s.id] + '"></i>' + s.name + "</span>";
    }).join("");
  }

  /* ================= RENDER: BANK OFFERS ================= */
  function buildOffersUI() {
    var basketSel = $("mBasket");
    basketSel.innerHTML = PRESETS.map(function (p) { return '<option value="' + p.id + '">' + p.name + (p.tag === "בנק ישראל" ? " (סל אחיד)" : "") + "</option>"; }).join("");
    basketSel.value = S.basket;
    basketSel.addEventListener("change", function () { S.basket = basketSel.value; update(); });
    renderOfferInputs();
    $("mAddOffer").addEventListener("click", function () { if (S.offers.length < 6) { S.offers.push({ bank: "אחר", r: {} }); renderOfferInputs(); update(); } });
    $("mFillAvg").addEventListener("click", function () { S.offers.forEach(function (o) { KEYS.forEach(function (k) { if (o.r[k] == null || o.r[k] === "") o.r[k] = DATA.tracks[k].rate; }); }); renderOfferInputs(); update(); });
  }
  function renderOfferInputs() {
    var head = '<div class="of-row of-head"><span>בנק</span>' + KEYS.map(function (k) { return '<span title="' + DATA.tracks[k].name + '"><i style="background:' + DATA.tracks[k].color + '"></i>' + DATA.tracks[k].short + "</span>"; }).join("") + "<span></span></div>";
    var avg = '<div class="of-row of-avg"><span>ממוצע בנק ישראל</span>' + KEYS.map(function (k) { return '<span class="n">' + DATA.tracks[k].rate.toFixed(2) + "%</span>"; }).join("") + "<span></span></div>";
    var body = S.offers.map(function (o, i) {
      return '<div class="of-row" data-i="' + i + '"><select aria-label="בנק">' + BANKS.map(function (b) { return "<option" + (b === o.bank ? " selected" : "") + ">" + b + "</option>"; }).join("") + "</select>" +
        KEYS.map(function (k) { return '<input type="number" step="0.01" min="0" max="15" inputmode="decimal" data-k="' + k + '" placeholder="' + DATA.tracks[k].rate.toFixed(2) + '" value="' + (o.r[k] != null && o.r[k] !== "" ? o.r[k] : "") + '" aria-label="' + DATA.tracks[k].name + '">'; }).join("") +
        '<button type="button" class="of-del" aria-label="הסר הצעה" title="הסר">✕</button></div>';
    }).join("");
    $("mOffers").innerHTML = head + avg + body;
    $("mOffers").querySelectorAll(".of-row[data-i]").forEach(function (row) {
      var i = +row.dataset.i;
      row.querySelector("select").addEventListener("change", function (e) { S.offers[i].bank = e.target.value; update(); });
      row.querySelectorAll("input").forEach(function (inp) {
        inp.addEventListener("input", function () { var v = inp.value === "" ? null : parseFloat(inp.value); S.offers[i].r[inp.dataset.k] = isFinite(v) ? v : null; update(); });
      });
      row.querySelector(".of-del").addEventListener("click", function () { S.offers.splice(i, 1); renderOfferInputs(); update(); });
    });
  }
  function renderOffers() {
    var loan = loanAmount(), term = termYears(), mix = norm(presetMix(S.basket));
    var used = KEYS.filter(function (k) { return mix[k] > 0; });
    var avgSim = simulate(loan, mix, baseRates(), term, scen());
    var res = S.offers.map(function (o, i) {
      var missing = used.filter(function (k) { return o.r[k] == null || o.r[k] === ""; });
      if (missing.length) return { i: i, o: o, missing: missing };
      var r = {}; KEYS.forEach(function (k) { r[k] = o.r[k] != null ? +o.r[k] : DATA.tracks[k].rate; });
      return { i: i, o: o, sim: simulate(loan, mix, r, term, scen()) };
    });
    var ok = res.filter(function (x) { return x.sim; }).sort(function (a, b) { return a.sim.paid - b.sim.paid; });
    var worst = ok.length ? ok[ok.length - 1].sim.paid : 0;
    var html = '<div class="of-res of-res-avg"><span class="rk">—</span><span class="bn">ממוצע שוק (בנק ישראל)</span><span class="n">' + avgSim.wRate.toFixed(2) + '%</span><span class="n">' + ils(avgSim.first) + '</span><span class="n">' + ils(avgSim.paid) + '</span><span class="n">—</span></div>';
    html += ok.map(function (x, idx) {
      var d = x.sim.paid - avgSim.paid;
      return '<div class="of-res' + (idx === 0 && ok.length > 1 ? " win" : "") + '"><span class="rk">' + (idx + 1) + '</span><span class="bn">' + esc(x.o.bank) + (idx === 0 && ok.length > 1 ? ' <em>ההצעה הזולה</em>' : "") + '</span>' +
        '<span class="n">' + x.sim.wRate.toFixed(2) + '%</span><span class="n">' + ils(x.sim.first) + '</span><span class="n">' + ils(x.sim.paid) + '</span>' +
        '<span class="n ' + (d <= 0 ? "good" : "bad") + '">' + (d <= 0 ? "חיסכון " : "יקר ב־") + ils(Math.abs(d)) + "</span></div>";
    }).join("");
    var pend = res.filter(function (x) { return x.missing; });
    if (pend.length) html += pend.map(function (x) { return '<div class="of-res pend"><span class="rk">·</span><span class="bn">' + esc(x.o.bank) + '</span><span class="span">חסרה ריבית במסלול: ' + x.missing.map(function (k) { return DATA.tracks[k].short; }).join(", ") + "</span></div>"; }).join("");
    $("mOfferRes").innerHTML = '<div class="of-res of-res-head"><span class="rk">#</span><span class="bn">בנק</span><span>ריבית משוקללת</span><span>החזר ראשון</span><span>סה״כ תשלומים</span><span>מול ממוצע השוק</span></div>' + html;
    var tip = "";
    if (ok.length >= 2) {
      var spread = worst - ok[0].sim.paid;
      var bestPer = used.map(function (k) {
        var best = null; S.offers.forEach(function (o) { if (o.r[k] != null && o.r[k] !== "" && (best == null || +o.r[k] < best.v)) best = { v: +o.r[k], b: o.bank }; });
        return best ? DATA.tracks[k].short + ": " + best.v.toFixed(2) + "% (" + best.b + ")" : "";
      }).filter(Boolean).join(" · ");
      tip = "<b>פער של " + ils(spread) + "</b> בין ההצעה הזולה ליקרה, על אותו תמהיל בדיוק. למו״מ: הציגו לכל בנק את הריבית הטובה ביותר בכל מסלול: " + esc(bestPer) + ".";
    } else tip = "הזינו לפחות שתי הצעות (מאישור עקרוני) כדי לראות דירוג ופער בשקלים. שדה ריק מציג את ממוצע השוק כמציין מקום.";
    $("mOfferTip").innerHTML = tip;
    $("mBasketDesc").textContent = (PRESETS.filter(function (p) { return p.id === S.basket; })[0] || {}).desc + " · הלוואה " + ils(loan) + " ל־" + term + " שנים";
  }

  /* ================= RENDER: SCHEDULE ================= */
  function renderSchedule() {
    var sel = lastSims[S.preset]; if (!sel) return;
    var sim = sel.stress, Y = sim.yearly, loan = loanAmount();
    $("mSchedTitle").textContent = sel.p.name + " · " + ils(loan) + " · " + termYears() + " שנים";
    // stacked bars: principal vs interest vs indexation
    var W = 720, H = 220, pl = 56, pr = 10, pt = 10, pb = 26, n = Y.length, bw = (W - pl - pr) / n;
    var mx = Math.max.apply(null, Y.map(function (y) { return y.prin + y.int; })) * 1.05;
    var s = "";
    for (var k = 0; k <= 4; k++) { var v = mx * k / 4, yy = pt + (1 - k / 4) * (H - pt - pb); s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy + '" y2="' + yy + '" class="grid"/><text x="' + (pl - 6) + '" y="' + (yy + 4) + '" class="ax" text-anchor="end">' + kils(v) + "</text>"; }
    Y.forEach(function (y, i) {
      var x = W - pr - (i + 1) * bw + 1, h1 = (y.prin / mx) * (H - pt - pb), h2 = (y.int / mx) * (H - pt - pb), base = H - pb;
      s += '<rect x="' + x.toFixed(1) + '" y="' + (base - h1).toFixed(1) + '" width="' + (bw - 2).toFixed(1) + '" height="' + h1.toFixed(1) + '" fill="var(--live)"><title>שנה ' + (i + 1) + " · קרן " + ils(y.prin) + "</title></rect>";
      s += '<rect x="' + x.toFixed(1) + '" y="' + (base - h1 - h2).toFixed(1) + '" width="' + (bw - 2).toFixed(1) + '" height="' + h2.toFixed(1) + '" fill="var(--brass)" opacity=".85"><title>שנה ' + (i + 1) + " · ריבית " + ils(y.int) + "</title></rect>";
      if (i % 5 === 0) s += '<text x="' + (x + bw / 2) + '" y="' + (H - 8) + '" class="ax" text-anchor="middle">' + (i + 1) + "</text>";
    });
    $("mSchedChart").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="פירוק תשלומים שנתי לקרן ולריבית">' + s + "</svg>";
    var cum = 0;
    $("mSched").innerHTML = '<thead><tr><th>שנה</th><th>החזר חודשי ממוצע</th><th>תשלומים בשנה</th><th>קרן</th><th>ריבית</th><th>הצמדה</th><th>יתרה בסוף שנה</th><th>שולם מצטבר</th></tr></thead><tbody>' +
      Y.map(function (y, i) { cum += y.pay; var mths = Math.min(12, sim.monthly.length - i * 12); return "<tr><th>" + (i + 1) + '</th><td class="n">' + ils(y.pay / mths) + '</td><td class="n">' + ils(y.pay) + '</td><td class="n">' + ils(y.prin) + '</td><td class="n">' + ils(y.int) + '</td><td class="n">' + ils(y.idx) + '</td><td class="n">' + ils(y.bal) + '</td><td class="n">' + ils(cum) + "</td></tr>"; }).join("") +
      '</tbody><tfoot><tr><th>סה״כ</th><td></td><td class="n">' + ils(sim.paid) + '</td><td class="n">' + ils(sim.paid - sim.int) + '</td><td class="n">' + ils(sim.int) + '</td><td class="n">' + ils(sim.idx) + "</td><td></td><td></td></tr></tfoot>";
  }
  function csvSchedule() {
    var sel = lastSims[S.preset]; if (!sel) return;
    var sim = sel.stress, lines = ["שנה,החזר חודשי ממוצע,תשלומים בשנה,קרן,ריבית,הצמדה,יתרה"];
    sim.yearly.forEach(function (y, i) { var m = Math.min(12, sim.monthly.length - i * 12); lines.push([i + 1, Math.round(y.pay / m), Math.round(y.pay), Math.round(y.prin), Math.round(y.int), Math.round(y.idx), Math.round(y.bal)].join(",")); });
    var blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "לוח-סילוקין-" + sel.p.name + ".csv"; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ================= ROADMAP CHECKLIST ================= */
  function buildRoadmap() {
    document.querySelectorAll("#mRoad input[type=checkbox]").forEach(function (c) {
      c.checked = !!S.checks[c.id];
      c.addEventListener("change", function () { S.checks[c.id] = c.checked; roadProgress(); save(); });
    });
    roadProgress();
  }
  function roadProgress() {
    var all = document.querySelectorAll("#mRoad input[type=checkbox]"), done = 0;
    all.forEach(function (c) { if (c.checked) done++; });
    $("mRoadBar").style.width = (all.length ? done / all.length * 100 : 0) + "%";
    $("mRoadTxt").textContent = done + " / " + all.length + " שלבים הושלמו";
  }

  /* ================= TABS ================= */
  function buildTabs() {
    var tabs = document.querySelectorAll("#mTabs [role=tab]");
    function show(id, focus, user) {
      tabs.forEach(function (t) { var on = t.dataset.p === id; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
      document.querySelectorAll(".m-pane").forEach(function (p) { p.hidden = p.id !== id; });
      if (user) { try { history.replaceState(null, "", "#" + id); } catch (e) {} }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(t.dataset.p, false, true); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0; // RTL
        if (d) { e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; show(n.dataset.p, true, true); }
      });
    });
    document.querySelectorAll("[data-goto]").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); show(a.dataset.goto, false, true); $("calc").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); });
    });
    var h = location.hash.replace("#", "");
    show(document.getElementById(h) && h.indexOf("pane-") === 0 ? h : "pane-elig");
    if (h.indexOf("pane-") === 0) setTimeout(function () { $("calc").scrollIntoView(); }, 50);
  }

  /* ================= MARKET STRIP ================= */
  function renderMarket() {
    var html = [
      ["ריבית בנק ישראל", DATA.boiRate.toFixed(2) + "%", "החלטה " + DATA.decision],
      ["פריים", DATA.prime.toFixed(2) + "%", "ריבית בנק ישראל + 1.5%"],
      ["קבועה לא צמודה", DATA.tracks.kalatz.rate.toFixed(2) + "%", "ממוצע משכנתאות חדשות"],
      ["קבועה צמודה", DATA.tracks.katz.rate.toFixed(2) + "%", "+ מדד המחירים לצרכן"],
      ["מסלול פריים", DATA.tracks.prime.rate.toFixed(2) + "%", "פריים " + (DATA.tracks.prime.rate - DATA.prime).toFixed(2) + "%"],
      ["ההחלטה הבאה", DATA.nextDecision, "הוועדה המוניטרית"]
    ].map(function (r) { return '<div class="mk"><span class="l">' + r[0] + '</span><b class="v">' + r[1] + '</b><span class="s">' + r[2] + "</span></div>"; }).join("");
    document.querySelectorAll("[data-market]").forEach(function (el) { el.innerHTML = html; });
    document.querySelectorAll("[data-asof]").forEach(function (el) { el.textContent = DATA.asOf; });
    $("mRatesSrc").innerHTML = KEYS.map(function (k) { var t = DATA.tracks[k]; return '<li><i style="background:' + t.color + '"></i><b>' + t.name + "</b> " + t.rate.toFixed(2) + "% · <span>" + t.src + "</span></li>"; }).join("");
  }

  /* ================= MAIN ================= */
  function update() {
    computeEligibility();
    renderEligibility();
    renderMix();
    renderOffers();
    renderSchedule();
    save();
  }

  function init() {
    if (!$("calc") || !$("mTabs")) return;
    renderMarket();
    buildEligibilityInputs();
    buildMixUI();
    buildOffersUI();
    buildRoadmap();
    buildTabs();
    $("mCsv").addEventListener("click", csvSchedule);
    $("mPrint").addEventListener("click", function () { window.print(); });
    $("mResetAll").addEventListener("click", function () { if (confirm("לאפס את כל הנתונים במחשבון?")) { try { localStorage.removeItem("df-mtg-state"); } catch (e) {} location.reload(); } });
    update();
  }

  // Public hooks for the listings drawer.
  window.MTG = {
    setPrice: function (p) {
      S.price = Math.round(p / 10000) * 10000; S.loanOverride = null;
      var r = $("m_price"); if (r) { r.value = S.price; $("m_price_n").value = ils(S.price); }
      update();
      var t = document.querySelector('#mTabs [data-p="pane-elig"]'); if (t) t.click();
    },
    blendedRate: function () { var mix = norm(presetMix("s2")), w = 0; KEYS.forEach(function (k) { w += (mix[k] || 0) * DATA.tracks[k].rate; }); return w / 100; },
    data: DATA, simulate: simulate, purchaseTax: purchaseTax,
    // Live official data (assets/live.js): Bank of Israel policy rate + average rates on new mortgages.
    applyLive: function (L) {
      if (!L) return;
      var HE = ["ינו׳", "פבר׳", "מרץ", "אפר׳", "מאי", "יוני", "יולי", "אוג׳", "ספט׳", "אוק׳", "נוב׳", "דצמ׳"];
      function mo(ym) { return HE[+ym.slice(5, 7) - 1] + " " + ym.slice(0, 4); }
      function dmy(d) { return +d.slice(8, 10) + "." + +d.slice(5, 7) + "." + d.slice(0, 4); }
      var b = L.boi, m = L.mortgage, margin = DATA.tracks.prime.rate - DATA.prime;
      if (b && b.rate != null) { if (b.rate !== DATA.boiRate && b.since) DATA.decision = dmy(b.since) + " (תחילת תוקף)"; DATA.boiRate = b.rate; DATA.prime = b.prime; }
      if (m && m.month) {
        [["katz", m.katz], ["kalatz", m.kalatz], ["v5tz", m.v5tz]].forEach(function (x) {
          if (x[1] != null) { DATA.tracks[x[0]].rate = x[1]; DATA.tracks[x[0]].src = "בנק ישראל · ממוצע משכנתאות חדשות · " + mo(m.month) + " · עדכון אוטומטי"; }
        });
      }
      DATA.tracks.prime.rate = +(DATA.prime + margin).toFixed(2);
      DATA.tracks.prime.src = "פריים " + DATA.prime.toFixed(2) + "% (חי) " + (margin < 0 ? "−" : "+") + Math.abs(margin).toFixed(2) + "% מרווח ממוצע";
      DATA.asOf = "עדכון אוטומטי · " + new Date(L.updated).toLocaleDateString("he-IL");
      DATA.live = true;
      if ($("calc") && $("mTabs")) { renderMarket(); update(); }
    },
    // Quick estimate for the hero widget: 40% payment-to-income, 30 years, uniform basket 2.
    quickMax: function (equity, net, purpose) {
      var ltv = LTV[purpose] || 0.75, per1 = simulate(1e6, norm(presetMix("s2")), baseRates(), 30, { cpi: S.cpi, shock: 0 }).first / 1e6;
      var byPti = per1 > 0 ? Math.max(0, net * 0.4) / per1 : 0, opts = { broker: false, advisor: false };
      function feasible(p) { var L = Math.max(0, p + purchaseTax(p, purpose) + closingCosts(p, opts).total - equity); return L <= ltv * p + 1 && L <= byPti + 1; }
      var lo = 0, hi = 40e6; for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (feasible(mid)) lo = mid; else hi = mid; }
      var loan = Math.max(0, lo + purchaseTax(lo, purpose) + closingCosts(lo, opts).total - equity);
      return { price: lo, loan: loan, pay: loan * per1, binding: loan >= ltv * lo - 1000 ? "ltv" : "pti" };
    },
    applyProfile: function (o) {
      Object.keys(o).forEach(function (k) { S[k] = o[k]; var r = $("m_" + k), n = $("m_" + k + "_n"); if (r) r.value = o[k]; if (n) n.value = ils(o[k]); });
      S.loanOverride = null;
      document.querySelectorAll("#mPurpose button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === S.purpose)); });
      document.querySelectorAll("#mPti button").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.v === S.ptiCap)); });
      if ($("mBroker")) $("mBroker").checked = !!S.broker; if ($("mAdvisor")) $("mAdvisor").checked = !!S.advisor;
      update();
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
