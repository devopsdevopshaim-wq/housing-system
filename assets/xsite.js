/* DiraFinder · V7 — "same property, several sites".
   The same flat is often listed on Yad2, Madlan, Homeless, Facebook and by more
   than one broker — at different prices, sizes and dates. This tool finds it on
   every site from its details, records each listing (price, size, floor, date,
   advertiser, phone) and shows the differences, the cheapest route, days on
   market and how it stands against real deals. Saved in localStorage only. */
(function () {
  "use strict";
  var KEY = "df-xsite-v1";
  var SITES = ["יד2", "מדלן", "הומלס", "קומו", "WinWin", "OnMap", "פייסבוק", "אתר מתווך", "שלט / פה לאוזן", "אחר"];
  var box = document.getElementById("xsBox"); if (!box) return;
  var D = window.DF_DATA || {};
  function fmt(n) { return Math.round(n).toLocaleString("he-IL"); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function blank() { return { site: "יד2", price: "", sqm: "", rooms: "", floor: "", date: "", who: "פרטי", name: "", phone: "", url: "" }; }
  var st = load() || { addr: "", city: "", hood: "", rooms: "", sqm: "", rows: [blank(), Object.assign(blank(), { site: "מדלן" })] };

  function g(q, dom) { return "https://www.google.com/search?q=" + encodeURIComponent(q + (dom ? " site:" + dom : "")); }
  function finder() {
    var q = [st.addr, st.hood, st.city, st.rooms ? st.rooms + " חדרים" : ""].filter(Boolean).join(" ");
    if (!q.trim()) return '<p class="xs-empty">מלאו כתובת או שכונה ועיר, ויופיעו כאן חיפושים מוכנים של הנכס הזה בכל אתר.</p>';
    var L = [["יד2", g(q, "yad2.co.il")], ["מדלן", g(q, "madlan.co.il")], ["הומלס", g(q, "homeless.co.il")], ["קומו", g(q, "komo.co.il")],
      ["WinWin", g(q, "winwin.co.il")], ["OnMap", g(q, "onmap.co.il")], ["פייסבוק", g(q, "facebook.com")], ["כל הרשת", g('"' + (st.addr || st.hood) + '" ' + st.city + " דירה")],
      ["עסקאות אמת ברחוב", "https://www.nadlan.gov.il/?search=" + encodeURIComponent([st.addr, st.city].filter(Boolean).join(" "))]];
    return '<div class="xs-find">' + L.map(function (l) { return '<a target="_blank" rel="noopener noreferrer" href="' + l[1] + '">' + l[0] + " ↗</a>"; }).join("") + "</div>";
  }

  function render() {
    box.innerHTML =
      '<div class="xs-id">' +
        '<label>כתובת (רחוב ומספר)<input data-k="addr" value="' + esc(st.addr) + '" placeholder="למשל: הרצל 12"></label>' +
        '<label>שכונה<input data-k="hood" value="' + esc(st.hood) + '"></label>' +
        '<label>עיר<input data-k="city" value="' + esc(st.city) + '"></label>' +
        '<label>חדרים<input data-k="rooms" inputmode="decimal" value="' + esc(st.rooms) + '"></label>' +
        '<label>מ״ר<input data-k="sqm" inputmode="numeric" value="' + esc(st.sqm) + '"></label>' +
      "</div>" +
      '<h4 class="xs-h">1 · מצאו את הנכס בכל האתרים</h4><div id="xsFind">' + finder() + "</div>" +
      '<h4 class="xs-h">2 · רשמו כל מודעה שמצאתם</h4>' +
      '<div class="xs-rows">' + st.rows.map(row).join("") + "</div>" +
      '<div class="xs-btns"><button type="button" class="btn ghost" data-a="add">+ הוספת מודעה מאתר נוסף</button><button type="button" class="btn ghost" data-a="reset">ניקוי</button></div>' +
      '<h4 class="xs-h">3 · ההשוואה</h4><div id="xsOut" aria-live="polite"></div>';
    analyse();
  }
  function row(r, i) {
    var opt = SITES.map(function (s) { return "<option" + (s === r.site ? " selected" : "") + ">" + s + "</option>"; }).join("");
    var tel = (r.phone || "").replace(/[^\d+]/g, ""), wa = tel.replace(/^0/, "972").replace(/^\+/, "");
    return '<fieldset class="xs-row" data-i="' + i + '"><legend>מודעה ' + (i + 1) + "</legend>" +
      '<label>אתר<select data-f="site">' + opt + "</select></label>" +
      '<label>מחיר ₪<input data-f="price" inputmode="numeric" value="' + esc(r.price) + '"></label>' +
      '<label>מ״ר<input data-f="sqm" inputmode="numeric" value="' + esc(r.sqm) + '"></label>' +
      '<label>חדרים<input data-f="rooms" inputmode="decimal" value="' + esc(r.rooms) + '"></label>' +
      '<label>קומה<input data-f="floor" value="' + esc(r.floor) + '"></label>' +
      '<label>פורסם / עודכן<input type="date" data-f="date" value="' + esc(r.date) + '"></label>' +
      '<label>מפרסם<select data-f="who"><option' + (r.who === "פרטי" ? " selected" : "") + ">פרטי</option><option" + (r.who === "מתווך" ? " selected" : "") + ">מתווך</option><option" + (r.who === "קבלן" ? " selected" : "") + ">קבלן</option></select></label>" +
      '<label>שם<input data-f="name" value="' + esc(r.name) + '"></label>' +
      '<label>טלפון<input type="tel" data-f="phone" value="' + esc(r.phone) + '"></label>' +
      '<label class="xs-url">קישור למודעה<input type="url" data-f="url" value="' + esc(r.url) + '" placeholder="https://"></label>' +
      '<div class="xs-contact">' +
        (tel.length >= 9 ? '<a href="tel:' + esc(tel) + '">📞 חיוג</a><a target="_blank" rel="noopener noreferrer" href="https://wa.me/' + esc(wa) + "?text=" + encodeURIComponent(msg(r)) + '">וואטסאפ עם שאלות מוכנות</a>' : "") +
        (/^https?:\/\//.test(r.url) ? '<a target="_blank" rel="noopener noreferrer" href="' + esc(r.url) + '">פתיחת המודעה ↗</a>' : "") +
        '<button type="button" data-a="copy" data-i="' + i + '">העתקת הודעת פנייה</button>' +
        (st.rows.length > 1 ? '<button type="button" data-a="del" data-i="' + i + '" aria-label="הסרת מודעה ' + (i + 1) + '">הסרה</button>' : "") +
      "</div></fieldset>";
  }
  function msg(r) {
    return "שלום" + (r.name ? " " + r.name : "") + ", ראיתי את המודעה" + (r.site ? " ב" + r.site : "") + " על הדירה" + (st.addr ? " ב" + st.addr : "") + (st.city ? ", " + st.city : "") + ".\n" +
      "כמה שאלות לפני ביקור:\n1. האם הדירה עדיין רלוונטית, והמחיר" + (r.price ? " (₪" + fmt(+r.price) + ")" : "") + " עדכני?\n" +
      "2. מה השטח לפי נסח הטאבו או ההיתר, והאם יש חריגות בנייה?\n3. האם יש משכנתא, עיקול או הערת אזהרה על הנכס?\n" +
      "4. מתי אפשר להיכנס, ומה נשאר בדירה?\n5. " + (r.who === "מתווך" ? "מה דמי התיווך, והאם יש לכם בלעדיות?" : "האם הנכס מפורסם גם אצל מתווכים?") + "\nתודה!";
  }

  function analyse() {
    var out = document.getElementById("xsOut"); if (!out) return;
    var rs = st.rows.map(function (r, i) { return Object.assign({ i: i }, r, { p: +String(r.price).replace(/[^\d]/g, "") || 0, s: +r.sqm || +st.sqm || 0 }); }).filter(function (r) { return r.p > 0; });
    if (!rs.length) { out.innerHTML = '<p class="xs-empty">הזינו מחיר בלפחות מודעה אחת, ותופיע כאן ההשוואה.</p>'; return; }
    var min = Math.min.apply(null, rs.map(function (r) { return r.p; })), max = Math.max.apply(null, rs.map(function (r) { return r.p; }));
    var now = Date.now(), flags = [];
    var t = '<div class="xs-tbl-w"><table class="xs-tbl"><thead><tr><th>מקור</th><th>מחיר</th><th>₪ למ״ר</th><th>הפרש מהזול</th><th>מפרסם</th><th>ימים באוויר</th></tr></thead><tbody>' +
      rs.map(function (r) {
        var days = r.date ? Math.max(0, Math.round((now - new Date(r.date).getTime()) / 864e5)) : null, gap = r.p - min;
        var fee = r.who === "מתווך" ? r.p * 0.02 * 1.18 : 0;
        return '<tr class="' + (r.p === min ? "best" : "") + '"><td>' + esc(r.site) + "</td><td>₪" + fmt(r.p) + "</td><td>" + (r.s ? "₪" + fmt(r.p / r.s) : "—") + "</td><td>" + (gap ? "+₪" + fmt(gap) : "הזול ביותר") + "</td><td>" + esc(r.who) + (fee ? " <small>(+₪" + fmt(fee) + " תיווך)</small>" : "") + "</td><td>" + (days == null ? "—" : days) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    if (max > min) flags.push(["warn", "<b>פער של ₪" + fmt(max - min) + " (" + ((max - min) / min * 100).toFixed(1) + "%)</b> בין המקורות על אותה דירה. המחיר הנמוך הוא נקודת הפתיחה שלכם במשא ומתן, גם מול מי שפרסם יקר יותר."]);
    var sq = rs.map(function (r) { return r.s; }).filter(Boolean);
    if (sq.length > 1 && Math.max.apply(null, sq) / Math.min.apply(null, sq) > 1.05) flags.push(["warn", "<b>השטח שונה בין המודעות</b> (" + Math.min.apply(null, sq) + "–" + Math.max.apply(null, sq) + " מ״ר). מתווכים מוסיפים לפעמים מרפסות או קירות. השטח שקובע הוא מה שכתוב בנסח הטאבו או בהיתר."]);
    var fl = rs.map(function (r) { return String(r.floor).trim(); }).filter(Boolean);
    if (fl.length > 1 && fl.some(function (f) { return f !== fl[0]; })) flags.push(["warn", "<b>הקומה שונה בין המודעות.</b> ייתכן שמדובר בשתי דירות שונות באותו בניין, או בטעות במודעה. בדקו את זה לפני ביקור."]);
    var rm = rs.map(function (r) { return +r.rooms; }).filter(Boolean);
    if (rm.length > 1 && rm.some(function (x) { return x !== rm[0]; })) flags.push(["warn", "<b>מספר החדרים שונה.</b> לפעמים סופרים מרפסת סגורה או ממ״ד כחדר. בדקו מה מופיע בהיתר."]);
    var old = rs.filter(function (r) { return r.date && (now - new Date(r.date).getTime()) / 864e5 > 60; });
    if (old.length) flags.push(["ok", "<b>הנכס באוויר יותר מחודשיים</b> (" + old.map(function (r) { return r.site; }).join(", ") + "). מוכר שמחכה זמן רב נוטה יותר לרדת במחיר: התחילו 5%–8% מתחת למחיר הנמוך."]);
    var priv = rs.filter(function (r) { return r.who === "פרטי"; }), brk = rs.filter(function (r) { return r.who === "מתווך"; });
    if (priv.length && brk.length) flags.push(["ok", "<b>הדירה מפורסמת גם על ידי בעלים פרטיים וגם על ידי מתווך.</b> פנייה ישירה לבעלים חוסכת כ־2% + מע״מ, אבל רק אם לא חתמתם עם המתווך על הזמנת שירותי תיווך לנכס הזה, ולא קיבלתם ממנו את הכתובת. אחרת הוא עשוי להיות זכאי לעמלה."]);
    var hm = D.HOOD_META && st.city && st.hood ? D.HOOD_META[st.city + "|" + st.hood] : null, s0 = +st.sqm || sq[0];
    if (hm && s0) {
      var ref = hm.ppmS * s0, d = (min - ref) / ref;
      flags.push([d > 0.08 ? "warn" : "ok", "<b>מול ממוצע השכונה</b> (₪" + fmt(hm.ppmS) + " למ״ר): הצפי לדירה כזו הוא כ־₪" + fmt(ref) + ", והמחיר הנמוך במודעות " + (d >= 0 ? "גבוה ממנו ב־" : "נמוך ממנו ב־") + Math.abs(d * 100).toFixed(1) + "%. כדי לדעת בוודאות, השוו לעסקאות אמת ברחוב באתר nadlan.gov.il."]);
    }
    out.innerHTML = t + '<ul class="xs-flags">' + flags.map(function (f) { return '<li class="' + f[0] + '">' + f[1] + "</li>"; }).join("") + "</ul>";
  }

  box.addEventListener("input", function (e) {
    var k = e.target.dataset.k, f = e.target.dataset.f;
    if (k) { st[k] = e.target.value; document.getElementById("xsFind").innerHTML = finder(); }
    if (f) { var i = +e.target.closest(".xs-row").dataset.i; st.rows[i][f] = e.target.value; }
    save(); analyse();
  });
  box.addEventListener("change", function (e) { if (e.target.dataset.f === "phone" || e.target.dataset.f === "url" || e.target.dataset.f === "who") render(); });
  box.addEventListener("click", function (e) {
    var a = e.target.dataset.a; if (!a) return;
    if (a === "add") { var used = st.rows.map(function (r) { return r.site; }); st.rows.push(Object.assign(blank(), { site: SITES.filter(function (s) { return used.indexOf(s) < 0; })[0] || "אחר" })); }
    if (a === "del") st.rows.splice(+e.target.dataset.i, 1);
    if (a === "reset") { if (!confirm("לנקות את כל הנתונים בהשוואה?")) return; st = { addr: "", city: "", hood: "", rooms: "", sqm: "", rows: [blank()] }; }
    if (a === "copy") {
      var t = msg(st.rows[+e.target.dataset.i]), b = e.target;
      var ok = function () { b.textContent = "הועתק ✓"; setTimeout(function () { b.textContent = "העתקת הודעת פנייה"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, ok); else ok();
      return;
    }
    save(); render();
  });

  /* prefill from a listing drawer */
  window.DF_XSITE = {
    prefill: function (d) {
      st = { addr: "", city: d.city || "", hood: d.hood || "", rooms: d.rooms ? String(d.rooms) : "", sqm: d.sqm ? String(d.sqm) : "", rows: [Object.assign(blank(), { site: "יד2" }), Object.assign(blank(), { site: "מדלן" })] };
      save(); render();
    }
  };
  render();
})();
