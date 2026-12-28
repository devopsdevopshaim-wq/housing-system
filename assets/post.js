/* DiraFinder · V9 — listings by owners, brokers and developers.
   Static site + Supabase (REST, RPC, Storage). Every permission lives in the
   database (supabase/schema.sql): submissions land as "pending" until an admin
   approves them; contact details are released one listing at a time.
   Also: "my listings" (managed with a secret token), approved listings merged
   into search, and the listing drawer for real listings (photos, tour, contact). */
(function () {
  "use strict";
  var CFG = window.DF_SUPA || {}, READY = !!(CFG.url && CFG.anon);
  /* Without Supabase the site runs in "static" mode: the form builds a listing
     file (details + resized photos) that the publisher sends to the site's
     inbox; the admin page approves it and commits it to the repository. */
  var INBOX = window.DF_INBOX || {}, LIST_URL = "assets/data/listings.json";
  var D = window.DF_DATA || {}, AREAS = D.AREAS || {};
  var MAX_PHOTOS = 15, MY = "df-my-listings";
  var KINDS = ["דירה", "דירת גן", "פנטהאוז", "מיני פנטהאוז", "דופלקס", "בית פרטי", "וילה", "קוטג׳", "דו משפחתי", "מגרש", "משק/נחלה", "מסחרי"];
  var HOUSE = { "בית פרטי": 1, "וילה": 1, "קוטג׳": 1, "דו משפחתי": 1, "מגרש": 1, "משק/נחלה": 1 };
  var FEATS = ["מעלית", "חניה", "ממ״ד", "מרפסת", "מרפסת שמש", "מחסן", "מיזוג", "נגישות", "משופצת", "סורגים", "דוד שמש", "מותר בעלי חיים"];
  var ROOMS = ["חזית / בניין", "כניסה", "סלון", "פינת אוכל", "מטבח", "מרפסת", "חדר שינה הורים", "חדר שינה", "חדר ילדים", "חדר עבודה", "חדר רחצה", "שירותים", "ממ״ד", "מחסן / חניה", "נוף", "תוכנית הדירה"];
  var PUB = { owner: "בעלים", broker: "מתווך", developer: "קבלן / יזם" };
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Math.round(n).toLocaleString("he-IL"); }
  function uuid() { return crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, function (c) { return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16); }); }

  /* ---------- Supabase REST ---------- */
  function call(path, opt) {
    opt = opt || {};
    var h = { apikey: CFG.anon, Authorization: "Bearer " + CFG.anon };
    if (opt.body && !(opt.body instanceof Blob)) { h["Content-Type"] = "application/json"; opt.body = JSON.stringify(opt.body); }
    Object.assign(h, opt.headers || {});
    return fetch(CFG.url + path, { method: opt.method || (opt.body ? "POST" : "GET"), headers: h, body: opt.body }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) { var e2 = new Error((j && (j.message || j.error)) || ("HTTP " + r.status)); e2.status = r.status; throw e2; }
        return j;
      });
    });
  }
  function rpc(fn, body) { return call("/rest/v1/rpc/" + fn, { body: body || {} }); }
  function upload(path, blob) { return call("/storage/v1/object/listing-photos/" + path, { body: blob, headers: { "Content-Type": "image/jpeg", "x-upsert": "false" } }); }
  function photoUrl(path) { return READY ? CFG.url + "/storage/v1/object/public/listing-photos/" + path : path; }
  function getContact(r) { return READY ? rpc("get_contact", { p_id: r.id }) : Promise.resolve(r.phone ? { phone: r.phone, whatsapp: r.whatsapp, email: null } : null); }
  function hex(buf) { return [].map.call(new Uint8Array(buf), function (b) { return (b + 256).toString(16).slice(1); }).join(""); }
  function sha(t) { return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(hex); }
  function blobUrl(b) { return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.readAsDataURL(b); }); }
  function waNum(n) { return String(n || "").replace(/[^\d]/g, "").replace(/^0/, "972"); }
  function inboxLinks(text, subject) {
    var h = "";
    if (INBOX.whatsapp) h += '<a class="btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + waNum(INBOX.whatsapp) + "?text=" + encodeURIComponent(text) + '">פתיחת וואטסאפ</a>';
    if (INBOX.email) h += '<a class="btn ghost" href="mailto:' + esc(INBOX.email) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text) + '">פתיחת אימייל</a>';
    return h;
  }

  /* ---------- image resize (keeps EXIF orientation) ---------- */
  function resize(file, max, q) {
    var load = window.createImageBitmap ? createImageBitmap(file, { imageOrientation: "from-image" }) : new Promise(function (res, rej) {
      var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = URL.createObjectURL(file);
    });
    return load.then(function (bm) {
      var w = bm.width, h = bm.height, k = Math.min(1, max / Math.max(w, h));
      var c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
      c.getContext("2d").drawImage(bm, 0, 0, c.width, c.height);
      return new Promise(function (res) { c.toBlob(res, "image/jpeg", q); });
    });
  }

  /* ---------- form ---------- */
  var photos = []; // {file, url, room}
  function opt(list, sel) { return list.map(function (x) { var v = Array.isArray(x) ? x[0] : x, l = Array.isArray(x) ? x[1] : x; return '<option value="' + esc(v) + '"' + (v === sel ? " selected" : "") + ">" + esc(l) + "</option>"; }).join(""); }
  function buildForm(box) {
    var cities = Object.keys(AREAS);
    box.innerHTML =
      '<form class="pf" id="pf" novalidate>' +
      '<div class="pf-main">' +
      sec("מי מפרסם?", '<div class="pf-seg" role="radiogroup" aria-label="סוג מפרסם">' +
        radio("publisher_type", "owner", "בעלים", true) + radio("publisher_type", "broker", "מתווך") + radio("publisher_type", "developer", "קבלן / יזם") + "</div>" +
        '<div class="pf-row pf-broker" hidden>' + fld("broker_license", "מספר רישיון תיווך *", '<input name="broker_license" inputmode="numeric" maxlength="20" autocomplete="off">', "חובה לפי חוק המתווכים: כל מודעה של מתווך כוללת את שמו ומספר הרישיון.") +
        fld("agency", "משרד", '<input name="agency" maxlength="80">') + "</div>") +
      sec("העסקה והנכס", '<div class="pf-seg" role="radiogroup" aria-label="סוג עסקה">' + radio("deal", "sale", "למכירה", true) + radio("deal", "rent", "להשכרה") + "</div>" +
        '<div class="pf-row">' + fld("kind", "סוג נכס *", '<select name="kind" required>' + opt(KINDS) + "</select>") +
        fld("city", "עיר *", '<select name="city" required><option value="">בחרו עיר</option>' + opt(cities) + "</select>") +
        fld("hood", "שכונה *", '<select name="hood" required disabled><option value="">קודם בוחרים עיר</option></select>') +
        fld("hood_other", "שם השכונה *", '<input name="hood_other" maxlength="60">', null, true) + "</div>" +
        '<div class="pf-row">' + fld("street", "רחוב ומספר", '<input name="street" maxlength="80" autocomplete="street-address">') +
        '<label class="pf-chk"><input type="checkbox" name="show_street"> להציג את הרחוב במודעה</label></div>' +
        '<div class="pf-row pf-nums">' + fld("rooms", "חדרים *", '<input name="rooms" type="number" min="1" max="15" step="0.5" inputmode="decimal" required>') +
        fld("sqm", "מ״ר בנוי *", '<input name="sqm" type="number" min="10" max="3000" inputmode="numeric" required>') +
        fld("plot", "מ״ר מגרש", '<input name="plot" type="number" min="0" max="100000" inputmode="numeric">', null, true) +
        fld("floor", "קומה", '<input name="floor" type="number" min="-3" max="90" inputmode="numeric">') +
        fld("floors", "מתוך", '<input name="floors" type="number" min="0" max="90" inputmode="numeric">') + "</div>" +
        '<div class="pf-row">' + fld("price", "מחיר ₪ *", '<input name="price" inputmode="numeric" required autocomplete="off">', '<span id="pfPriceHint"></span>') +
        fld("entry", "כניסה", '<select name="entry">' + opt(["מיידית", "גמישה", "תוך 3 חודשים", "תוך חצי שנה", "בתיאום"]) + "</select>") +
        fld("furn", "ריהוט", '<select name="furn">' + opt([["n", "ללא"], ["p", "חלקי"], ["y", "מרוהטת"]]) + "</select>", null, true) + "</div>") +
      sec("מה יש בנכס", '<div class="pf-feats">' + FEATS.map(function (f) { return '<label><input type="checkbox" name="features" value="' + f + '"><span>' + f + "</span></label>"; }).join("") + "</div>" +
        fld("description", "תיאור", '<textarea name="description" rows="5" maxlength="2000" placeholder="מה מיוחד בנכס, מצב, כיווני אוויר, מה נשאר בדירה, ועד בית…"></textarea>', '<span id="pfDescN">0 / 2000</span>')) +
      sec("תמונות", '<div class="pf-drop" id="pfDrop" tabindex="0" role="button" aria-label="הוספת תמונות"><b>גררו תמונות או לחצו לבחירה</b><span>עד ' + MAX_PHOTOS + ' תמונות · התמונה הראשונה היא הראשית · לכל תמונה בוחרים חדר, וכך נבנה סיור בנכס</span><input type="file" accept="image/*" multiple hidden></div><ol class="pf-ph" id="pfPh"></ol>') +
      sec("פרטי קשר", '<div class="pf-row">' + fld("contact_name", "שם *", '<input name="contact_name" maxlength="60" required autocomplete="name">') +
        fld("contact_phone", "טלפון *", '<input name="contact_phone" type="tel" required autocomplete="tel" placeholder="050-0000000">', "יוצג רק למי שלוחץ ״הצגת טלפון״ במודעה.") +
        fld("contact_email", "אימייל (לא יוצג)", '<input name="contact_email" type="email" maxlength="120" autocomplete="email">') + "</div>" +
        '<label class="pf-chk"><input type="checkbox" name="whatsapp" checked> אפשר לפנות אליי גם בוואטסאפ</label>' +
        '<input class="pf-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">') +
      sec("אישור", '<label class="pf-chk pf-consent"><input type="checkbox" name="consent" required> <span>אני הבעלים של הנכס או מורשה לפרסם אותו, הפרטים נכונים, ואני מסכים/ה שהשם והטלפון יוצגו למתעניינים. קראתי את <a href="#ps-rules">כללי הפרסום</a>.</span></label>' +
        '<div class="pf-err" id="pfErr" role="alert"></div>' +
        '<button type="submit" class="btn pf-go" id="pfGo">שליחת המודעה לאישור</button>' +
        '<p class="pf-small">המודעה תיבדק ותעלה לאתר אחרי אישור, בדרך כלל תוך יום עבודה. הפרסום חינם. המודעה פעילה 60 יום, ואפשר לחדש אותה.</p>') +
      "</div>" +
      '<aside class="pf-side"><div class="pf-prev-h">כך תיראה המודעה</div><div id="pfPrev"></div></aside>' +
      "</form>";
    wire(box.querySelector("form"));
  }
  function sec(t, inner) { return '<fieldset class="pf-sec"><legend>' + t + "</legend>" + inner + "</fieldset>"; }
  function radio(n, v, l, on) { return '<label><input type="radio" name="' + n + '" value="' + v + '"' + (on ? " checked" : "") + "><span>" + l + "</span></label>"; }
  function fld(n, l, ctl, hint, hidden) { return '<label class="pf-f pf-' + n + '"' + (hidden ? " hidden" : "") + "><span>" + l + "</span>" + ctl + (hint ? '<small>' + hint + "</small>" : "") + "</label>"; }

  function val(f) {
    var g = function (n) { var e = f.elements[n]; return e ? (e.type === "checkbox" ? e.checked : (e.value || "").trim()) : ""; };
    var hood = g("hood") === "__other" ? g("hood_other") : g("hood");
    return {
      publisher_type: f.elements.publisher_type.value, deal: f.elements.deal.value, kind: g("kind"), city: g("city"), hood: hood,
      street: g("street"), show_street: g("show_street"), rooms: g("rooms"), sqm: g("sqm"), plot: HOUSE[g("kind")] ? g("plot") : "",
      floor: HOUSE[g("kind")] ? "" : g("floor"), floors: HOUSE[g("kind")] ? "" : g("floors"),
      price: String(g("price")).replace(/[^\d]/g, ""), entry: g("entry"), furn: f.elements.deal.value === "rent" ? g("furn") : "n",
      features: [].filter.call(f.querySelectorAll('[name=features]'), function (c) { return c.checked; }).map(function (c) { return c.value; }),
      description: g("description"), contact_name: g("contact_name"), contact_phone: String(g("contact_phone")).replace(/[^\d]/g, "").replace(/^972/, "0"),
      contact_email: g("contact_email"), whatsapp: g("whatsapp"), broker_license: g("broker_license"), agency: g("agency"),
      consent: g("consent"), website: g("website")
    };
  }
  function validate(v) {
    var e = [];
    if (!v.city) e.push(["city", "בחרו עיר"]);
    if (!v.hood) e.push(["hood", "בחרו שכונה"]);
    if (!(+v.rooms >= 1 && +v.rooms <= 15)) e.push(["rooms", "מספר חדרים בין 1 ל־15"]);
    if (!(+v.sqm >= 10 && +v.sqm <= 3000)) e.push(["sqm", "שטח בין 10 ל־3,000 מ״ר"]);
    var p = +v.price;
    if (v.deal === "sale" && !(p >= 100000 && p <= 300000000)) e.push(["price", "מחיר מכירה לא סביר. בדקו את מספר האפסים"]);
    if (v.deal === "rent" && !(p >= 500 && p <= 200000)) e.push(["price", "שכר דירה חודשי בין ₪500 ל־₪200,000"]);
    if (!/^0[2-9]\d{7,8}$/.test(v.contact_phone)) e.push(["contact_phone", "מספר טלפון ישראלי, למשל 050-1234567"]);
    if (v.contact_name.length < 2) e.push(["contact_name", "שם"]);
    if (v.contact_email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.contact_email)) e.push(["contact_email", "אימייל לא תקין"]);
    if (v.publisher_type === "broker" && v.broker_license.length < 4) e.push(["broker_license", "מספר רישיון תיווך"]);
    if (!v.consent) e.push(["consent", "צריך לאשר את תנאי הפרסום"]);
    return e;
  }
  function wire(f) {
    var city = f.elements.city, hood = f.elements.hood;
    city.addEventListener("change", function () {
      var a = AREAS[city.value];
      hood.disabled = !a;
      hood.innerHTML = a ? '<option value="">בחרו שכונה</option>' + opt(a[1].map(function (x) { return x[0]; })) + '<option value="__other">שכונה אחרת…</option>' : '<option value="">קודם בוחרים עיר</option>';
      f.querySelector(".pf-hood_other").hidden = true; prev();
    });
    hood.addEventListener("change", function () { f.querySelector(".pf-hood_other").hidden = hood.value !== "__other"; prev(); });
    function toggles() {
      var v = val(f);
      f.querySelector(".pf-broker").hidden = v.publisher_type !== "broker";
      f.querySelector(".pf-plot").hidden = !HOUSE[v.kind];
      f.querySelector(".pf-floor").hidden = f.querySelector(".pf-floors").hidden = !!HOUSE[v.kind];
      f.querySelector(".pf-furn").hidden = v.deal !== "rent";
      f.querySelector(".pf-price span").textContent = v.deal === "rent" ? "שכר דירה חודשי ₪ *" : "מחיר ₪ *";
      $("pfDescN").textContent = v.description.length + " / 2000";
      var meta = D.HOOD_META && D.HOOD_META[v.city + "|" + v.hood], p = +v.price, s = +v.sqm;
      $("pfPriceHint").textContent = meta && p && s ? "ממוצע השכונה: ₪" + fmt((v.deal === "rent" ? meta.ppmR : meta.ppmS) * s) + (v.deal === "rent" ? " לחודש" : "") + " לנכס בגודל הזה" : "";
    }
    f.addEventListener("input", function (e) {
      if (e.target.name === "price") { var n = e.target.value.replace(/[^\d]/g, ""); e.target.value = n ? (+n).toLocaleString("he-IL") : ""; }
      e.target.closest(".pf-f") && e.target.closest(".pf-f").classList.remove("bad");
      toggles(); prev();
    });
    f.addEventListener("change", function () { toggles(); prev(); });
    var drop = $("pfDrop"), inp = drop.querySelector("input");
    drop.onclick = function () { inp.click(); };
    drop.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inp.click(); } };
    inp.onchange = function () { addPhotos(inp.files); inp.value = ""; };
    drop.addEventListener("dragover", function (e) { e.preventDefault(); drop.classList.add("over"); });
    drop.addEventListener("dragleave", function () { drop.classList.remove("over"); });
    drop.addEventListener("drop", function (e) { e.preventDefault(); drop.classList.remove("over"); addPhotos(e.dataTransfer.files); });
    f.addEventListener("submit", function (e) { e.preventDefault(); submit(f); });
    toggles(); prev();
  }
  function addPhotos(files) {
    [].forEach.call(files, function (file) {
      if (!/^image\//.test(file.type) || photos.length >= MAX_PHOTOS) return;
      photos.push({ file: file, url: URL.createObjectURL(file), room: ["סלון", "מטבח", "חדר שינה הורים", "חדר שינה", "חדר רחצה", "מרפסת"][photos.length] || "חדר שינה" });
    });
    paintPhotos(); prev();
  }
  function paintPhotos() {
    var ol = $("pfPh"); ol.innerHTML = "";
    photos.forEach(function (p, k) {
      var li = document.createElement("li");
      li.innerHTML = '<i style="background-image:url(&quot;' + p.url + '&quot;)">' + (k === 0 ? "<b>ראשית</b>" : "") + "</i>" +
        '<select aria-label="חדר בתמונה ' + (k + 1) + '">' + opt(ROOMS, p.room) + "</select>" +
        '<span><button type="button" data-a="up" aria-label="קודם">▲</button><button type="button" data-a="dn" aria-label="הבא">▼</button><button type="button" data-a="rm" aria-label="הסרה">✕</button></span>';
      li.querySelector("select").onchange = function () { p.room = this.value; };
      li.querySelector("span").onclick = function (e) {
        var a = e.target.dataset.a; if (!a) return;
        if (a === "rm") { URL.revokeObjectURL(p.url); photos.splice(k, 1); }
        else { var j = a === "up" ? k - 1 : k + 1; if (j < 0 || j >= photos.length) return; photos[k] = photos[j]; photos[j] = p; }
        paintPhotos(); prev();
      };
      ol.appendChild(li);
    });
    $("pfDrop").querySelector("b").textContent = photos.length ? "הוספת עוד תמונות (" + photos.length + "/" + MAX_PHOTOS + ")" : "גררו תמונות או לחצו לבחירה";
  }
  function prev() {
    var f = $("pf"); if (!f) return;
    var v = val(f), p = +v.price;
    $("pfPrev").innerHTML = '<div class="card pf-card"><div class="c-img" style="' + (photos[0] ? "background-image:url(&quot;" + photos[0].url + "&quot;)" : "") + '">' + (photos.length ? "" : "<span>אין עדיין תמונה</span>") + '</div>' +
      '<div class="c-top"><span class="c-kind">' + esc(v.kind) + '</span><span class="c-real">' + PUB[v.publisher_type] + "</span></div>" +
      '<div class="c-title">' + esc(v.hood || "שכונה") + '</div><div class="c-sub">' + esc(v.city || "עיר") + "</div>" +
      '<div class="c-price">' + (p ? "₪" + fmt(p) : "₪—") + (v.deal === "rent" ? " <small>/ חודש</small>" : "") + "</div>" +
      (p && +v.sqm ? '<div class="c-ppm">₪' + fmt(p / v.sqm) + " למ״ר</div>" : "") +
      '<div class="c-meta">' + [v.rooms && v.rooms + " חד׳", v.sqm && v.sqm + " מ״ר", v.floor && "קומה " + v.floor + (v.floors ? "/" + v.floors : "")].filter(Boolean).map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" +
      (v.features.length ? '<div class="c-feats">' + v.features.slice(0, 6).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : "") + "</div>";
  }

  function submit(f) {
    var v = val(f), errs = validate(v), box = $("pfErr"), go = $("pfGo");
    f.querySelectorAll(".pf-f.bad").forEach(function (x) { x.classList.remove("bad"); });
    if (errs.length) {
      errs.forEach(function (e) { var el = f.querySelector(".pf-" + e[0]); if (el) el.classList.add("bad"); });
      box.innerHTML = "<b>כדי לשלוח, צריך לתקן:</b> " + errs.map(function (e) { return e[1]; }).join(" · ");
      var first = f.querySelector(".pf-f.bad input, .pf-f.bad select") || f.elements.consent; if (first && first.focus) first.focus();
      return;
    }
    box.textContent = ""; go.disabled = true;
    if (!READY) return submitStatic(v, box, go);
    var folder = uuid(), out = [], i = 0;
    function step(t) { go.textContent = t; }
    (function next() {
      if (i >= photos.length) return send();
      var p = photos[i], n = i + 1; step("מעלה תמונה " + n + " מתוך " + photos.length + "…");
      Promise.all([resize(p.file, 1600, 0.82), resize(p.file, 480, 0.74)]).then(function (b) {
        var base = "u/" + folder + "/" + n;
        return upload(base + ".jpg", b[0]).then(function () { return upload(base + "-t.jpg", b[1]); }).then(function () { out.push({ p: base + ".jpg", t: base + "-t.jpg", room: p.room }); });
      }).then(function () { i++; next(); }, fail);
    })();
    function send() {
      step("שולח…"); v.photos = out;
      rpc("submit_listing", { p: v }).then(function (r) {
        var my = loadMy(); my.unshift({ id: r.id, token: r.token, title: v.kind + " · " + v.hood + ", " + v.city, at: new Date().toISOString() }); saveMy(my);
        photos = [];
        var link = location.origin + location.pathname + "#manage=" + r.id + "." + r.token;
        $("postForm").innerHTML = '<div class="pf-done"><h3>המודעה התקבלה ✓</h3><p>היא ממתינה לאישור, ותעלה לאתר אחרי בדיקה (בדרך כלל תוך יום עבודה).</p>' +
          '<p><b>שמרו את קישור הניהול.</b> דרכו מסמנים "נמכר", מעדכנים מחיר, מחדשים או מורידים את המודעה. במכשיר הזה המודעה כבר שמורה תחת "המודעות שלי".</p>' +
          '<div class="pf-link"><code>' + esc(link) + '</code><button type="button" class="btn ghost" id="pfCopy">העתקה</button></div>' +
          '<p><a href="#ps-mine">למודעות שלי ←</a> · <a href="#ps-new" id="pfAgain">פרסום מודעה נוספת</a></p></div>';
        $("pfCopy").onclick = function () { var b = this; navigator.clipboard && navigator.clipboard.writeText(link).then(function () { b.textContent = "הועתק ✓"; }); };
        $("pfAgain").onclick = function () { buildForm($("postForm")); };
        paintMine();
      }, fail);
    }
    function fail(e) {
      go.disabled = false; step("שליחת המודעה לאישור");
      var m = String(e && e.message || e);
      box.innerHTML = /rate_limited/.test(m) ? "<b>הגעתם למגבלת הפרסומים היומית.</b> נסו שוב מחר." :
        /bad_photo|mime|size|Payload/i.test(m) ? "<b>אחת התמונות לא הועלתה.</b> נסו תמונה אחרת (JPG או PNG)." :
        "<b>השליחה נכשלה.</b> בדקו את החיבור לאינטרנט ונסו שוב. (" + esc(m.slice(0, 120)) + ")";
    }
  }


  /* ---------- static mode: build a listing file and send it ---------- */
  function shortId() { var d = new Date(), a = crypto.getRandomValues(new Uint8Array(3)); return "L" + String(d.getFullYear()).slice(2) + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + "-" + hex(a); }
  function summary(v, id) {
    return "מודעה חדשה ל־DiraFinder · " + id + "\n" + (v.deal === "rent" ? "להשכרה" : "למכירה") + ": " + v.kind + ", " + v.rooms + " חד׳, " + v.sqm + " מ״ר\n" +
      v.hood + ", " + v.city + "\n₪" + fmt(+v.price) + (v.deal === "rent" ? " לחודש" : "") + "\n" + PUB[v.publisher_type] + ": " + v.contact_name + ", " + v.contact_phone +
      "\n\nקובץ המודעה (" + "dirafinder-" + id + ".json) מצורף.";
  }
  function submitStatic(v, box, go) {
    var id = shortId(), token = hex(crypto.getRandomValues(new Uint8Array(16))), out = [], i = 0;
    function step(t) { go.textContent = t; }
    (function next() {
      if (i >= photos.length) return pack();
      var p = photos[i]; step("מכין תמונה " + (i + 1) + " מתוך " + photos.length + "…");
      Promise.all([resize(p.file, 1400, 0.8), resize(p.file, 480, 0.72)]).then(function (b) { return Promise.all([blobUrl(b[0]), blobUrl(b[1])]); })
        .then(function (u) { out.push({ room: p.room, full: u[0], thumb: u[1] }); i++; next(); }, fail);
    })();
    function pack() {
      step("מכין את קובץ המודעה…");
      sha(token).then(function (th) {
        var L = {}; Object.keys(v).forEach(function (k) { if (k !== "website" && k !== "consent") L[k] = v[k]; });
        var pkg = { format: "dirafinder-listing", v: 1, id: id, created_at: new Date().toISOString(), token_hash: th, consent: true, listing: L, photos: out };
        var name = "dirafinder-" + id + ".json", file = new File([JSON.stringify(pkg)], name, { type: "application/json" });
        var my = loadMy(); my.unshift({ id: id, token: token, title: v.kind + " · " + v.hood + ", " + v.city, price: +v.price, deal: v.deal, at: pkg.created_at, mode: "static" }); saveMy(my);
        photos = [];
        done(file, name, summary(v, id), id);
      }, fail);
    }
    function done(file, name, text, id) {
      var url = URL.createObjectURL(file), mb = (file.size / 1048576).toFixed(1);
      var share = navigator.canShare && navigator.canShare({ files: [file] });
      $("postForm").innerHTML = '<div class="pf-done"><h3>המודעה מוכנה ✓ נשאר צעד אחד: לשלוח אותה</h3>' +
        '<p>הכנו קובץ מודעה עם כל הפרטים והתמונות (' + mb + ' MB). שלחו אותו אלינו, והמודעה תעלה לאתר אחרי בדיקה, בדרך כלל תוך יום עבודה. מספר המודעה: <b>' + id + '</b>.</p>' +
        '<ol class="pf-steps">' +
        (share ? '<li><button type="button" class="btn" id="pfShare">שליחת הקובץ</button> <small>בוחרים וואטסאפ או מייל' + (INBOX.whatsapp ? ' ושולחים ל־DiraFinder' : '') + '.</small></li>' :
          '<li><a class="btn" id="pfDl" href="' + url + '" download="' + name + '">הורדת קובץ המודעה</a></li>' +
          (inboxLinks(text, "מודעה חדשה " + id) ? '<li>' + inboxLinks(text, "מודעה חדשה " + id) + ' <small>ומצרפים את הקובץ שהורדתם (בוואטסאפ: 📎 ← מסמך).</small></li>' : "")) +
        "</ol>" +
        (share ? '<p class="pf-small">השיתוף לא עובד? <a href="' + url + '" download="' + name + '">הורידו את הקובץ</a> ושלחו אותו ידנית' + (INBOX.whatsapp || INBOX.email ? ": " + inboxLinks(text, "מודעה חדשה " + id) : ".") + "</p>" : "") +
        (!INBOX.whatsapp && !INBOX.email ? '<p class="pf-small">כתובת השליחה של האתר עוד לא הוגדרה.</p>' : "") +
        '<p>המודעה נשמרה ב<a href="#ps-mine">"המודעות שלי"</a> במכשיר הזה. משם מבקשים לסמן "נמכר", לעדכן מחיר או להוריד אותה. · <a href="#ps-new" id="pfAgain">פרסום מודעה נוספת</a></p></div>';
      var sb = $("pfShare");
      if (sb) sb.onclick = function () { navigator.share({ files: [file], title: name, text: text }).catch(function () {}); };
      $("pfAgain").onclick = function () { buildForm($("postForm")); };
      paintMine();
    }
    function fail(e) { go.disabled = false; step("שליחת המודעה לאישור"); box.innerHTML = "<b>הכנת המודעה נכשלה.</b> נסו תמונה אחרת (JPG או PNG). (" + esc(String(e && e.message || e).slice(0, 120)) + ")"; }
  }
  var PUBLIC = null;
  function paintMineStatic(box, my) {
    var live = {}; (PUBLIC || []).forEach(function (r) { live[r.id] = r; });
    box.innerHTML = my.map(function (m) {
      var r = live[m.id], st = r ? (r.status === "approved" && new Date(r.expires_at) > Date.now() ? ST.approved : r.status === "sold" ? ST.sold : ST.removed) : ST.sent;
      var days = r ? Math.ceil((new Date(r.expires_at) - Date.now()) / 864e5) : 0;
      return '<article class="pm" data-id="' + esc(m.id) + '"><h4>' + esc(m.title) + '</h4><div class="pm-b"><p><span class="pm-st ' + st[1] + '">' + st[0] + "</span> ₪" + fmt(r ? r.price : m.price || 0) +
        " · מספר " + esc(m.id) + (r && st === ST.approved ? " · נותרו " + Math.max(0, days) + " ימים" : "") + "</p>" +
        '<div class="pm-act"><button type="button" data-a="renew">בקשת חידוש</button><button type="button" data-a="price">עדכון מחיר</button><button type="button" data-a="sold">' + (m.deal === "rent" ? "הושכר" : "נמכר") + '</button><button type="button" data-a="remove">הורדת המודעה</button></div><div class="pm-req"></div></div></article>';
    }).join("");
    box.querySelectorAll(".pm").forEach(function (el) {
      var m = my.filter(function (x) { return x.id === el.dataset.id; })[0];
      el.querySelector(".pm-act").onclick = function (e) {
        var a = e.target.dataset.a; if (!a) return;
        var price = "";
        if (a === "price") { var x = prompt("מחיר חדש בש״ח:", m.price || ""); if (!x) return; price = String(x).replace(/[^\d]/g, ""); }
        var A = { renew: "חידוש ל־60 יום", price: "עדכון מחיר ל־₪" + fmt(+price), sold: m.deal === "rent" ? "הושכר, להוריד" : "נמכר, להוריד", remove: "הורדת המודעה" };
        var text = "בקשה לגבי מודעה ב־DiraFinder\nמודעה: " + m.id + "\nפעולה: " + A[a] + "\nקוד ניהול: " + m.token + "\n[df:" + m.id + ":" + m.token + ":" + a + (price ? ":" + price : "") + "]";
        var links = inboxLinks(text, "בקשה למודעה " + m.id);
        el.querySelector(".pm-req").innerHTML = links ? '<p class="pf-small">שלחו את הבקשה, והיא תטופל תוך יום עבודה. קוד הניהול מוכיח שהמודעה שלכם, אל תשתפו אותו עם אחרים.</p><div class="pm-act">' + links + "</div>" : '<p class="pf-small">כתובת השליחה של האתר עוד לא הוגדרה.</p>';
      };
    });
  }

  /* ---------- my listings ---------- */
  function loadMy() { try { return JSON.parse(localStorage.getItem(MY)) || []; } catch (e) { return []; } }
  function saveMy(a) { try { localStorage.setItem(MY, JSON.stringify(a.slice(0, 50))); } catch (e) {} }
  var ST = { sent: ["נשלחה לבדיקה", "wait"], pending: ["ממתינה לאישור", "wait"], approved: ["באוויר", "ok"], rejected: ["לא אושרה", "bad"], sold: ["סומנה כנמכרה", "off"], removed: ["הוסרה", "off"] };
  function paintMine() {
    var box = $("postMine"); if (!box) return;
    var my = loadMy();
    if (!my.length) { box.innerHTML = '<p class="pf-empty">עוד לא פרסמתם מהמכשיר הזה. פרסמתם ממכשיר אחר? פתחו את קישור הניהול שקיבלתם, והמודעה תתווסף לכאן.</p>'; return; }
    if (!READY) return paintMineStatic(box, my);
    box.innerHTML = my.map(function (m) { return '<article class="pm" data-id="' + esc(m.id) + '"><h4>' + esc(m.title) + '</h4><div class="pm-b">טוען…</div></article>'; }).join("");
    my.forEach(function (m) {
      var el = box.querySelector('[data-id="' + m.id + '"] .pm-b');
      rpc("owner_get", { p_id: m.id, p_token: m.token }).then(function (r) { paintOne(el, m, r); }, function () { el.textContent = "לא הצלחנו לטעון את המודעה."; });
    });
  }
  function paintOne(el, m, r) {
    if (!r) { el.innerHTML = 'המודעה לא נמצאה. <button type="button" class="pm-forget">הסרה מהרשימה</button>'; el.querySelector(".pm-forget").onclick = function () { saveMy(loadMy().filter(function (x) { return x.id !== m.id; })); paintMine(); }; return; }
    var s = ST[r.status] || [r.status, ""], days = Math.ceil((new Date(r.expires_at) - Date.now()) / 864e5);
    el.innerHTML = '<p><span class="pm-st ' + s[1] + '">' + s[0] + "</span> ₪" + fmt(r.price) + (r.status === "approved" ? " · " + r.phone_views + " צפיות בטלפון · נותרו " + Math.max(0, days) + " ימים" : "") + "</p>" +
      (r.status === "rejected" && r.reject_reason ? '<p class="pm-why">סיבה: ' + esc(r.reject_reason) + "</p>" : "") +
      (r.status === "approved" || r.status === "pending" ? '<div class="pm-act">' +
        (r.status === "approved" ? '<button type="button" data-a="renew">חידוש ל־60 יום</button>' : "") +
        '<button type="button" data-a="price">עדכון מחיר</button><button type="button" data-a="sold">' + (r.deal === "rent" ? "הושכר" : "נמכר") + '</button><button type="button" data-a="remove">הורדת המודעה</button></div>' : "");
    var act = el.querySelector(".pm-act");
    if (act) act.onclick = function (e) {
      var a = e.target.dataset.a; if (!a) return;
      var price = null;
      if (a === "price") { var x = prompt("מחיר חדש בש״ח:", r.price); if (!x) return; price = +String(x).replace(/[^\d]/g, ""); }
      if ((a === "remove" || a === "sold") && !confirm("להוריד את המודעה מהאתר?")) return;
      rpc("owner_action", { p_id: m.id, p_token: m.token, p_action: a, p_price: price }).then(function (r2) { paintOne(el, m, r2); }, function (err) { alert("הפעולה נכשלה: " + err.message); });
    };
  }
  function importLink() {
    var mm = location.hash.match(/^#manage=([0-9a-f-]{36})\.([0-9a-f]{36})$/); if (!mm) return;
    var my = loadMy(); if (!my.some(function (x) { return x.id === mm[1]; })) { my.unshift({ id: mm[1], token: mm[2], title: "מודעה (נוספה מקישור ניהול)", at: new Date().toISOString() }); saveMy(my); }
    try { history.replaceState(null, "", "#ps-mine"); } catch (e) {}
    if (window.DF_VIEWS) window.DF_VIEWS.reveal($("ps-mine"));
    var t = document.querySelector('[aria-controls="ps-mine"]'); if (t) t.click();
  }

  /* ---------- approved listings → search ---------- */
  function fetchPublic() {
    if (READY) return call("/rest/v1/listings_public?select=*&order=approved_at.desc.nullslast&limit=500");
    return fetch(LIST_URL + "?t=" + Math.floor(Date.now() / 6e4), { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
      PUBLIC = j.listings || []; paintMine();
      var now = Date.now();
      return PUBLIC.filter(function (r) { return r.status === "approved" && new Date(r.expires_at) > now; });
    });
  }
  function loadPublic() {
    if (!D.DATA) return;
    fetchPublic().then(function (rows) {
      if (!rows || !rows.length) return;
      rows.forEach(function (r) {
        var meta = D.HOOD_META[r.city + "|" + r.hood] || {}, a = AREAS[r.city];
        D.DATA.push({ id: D.DATA.length, deal: r.deal, kind: r.kind, city: r.city, region: a ? a[0] : "", hood: r.hood, price: r.price, sqm: r.sqm || 0, plot: r.plot || 0,
          rooms: +r.rooms || 0, floor: r.floor || 0, furn: r.furn || "n", country: "IL", cur: "₪", saleType: "regular",
          refS: meta.ppmS || 0, refR: meta.ppmR || 0, trend: meta.trend || 0,
          daysAgo: Math.max(0, Math.floor((Date.now() - new Date(r.approved_at || r.created_at)) / 864e5)), real: r });
      });
      if (D.rerun) D.rerun();
      var c = $("postCount"); if (c) c.textContent = rows.length + " מודעות אמיתיות באוויר";
    }, function () {});
  }

  /* ---------- hooks for landing.html ---------- */
  function cardImg(d) {
    if (!d.real) return d.country === "IL" && window.DF_CITY_PHOTO ? window.DF_CITY_PHOTO(d) : "";
    var ph = d.real.photos && d.real.photos[0];
    return '<div class="c-img"' + (ph ? ' style="background-image:url(&quot;' + photoUrl(ph.t) + '&quot;)"' : "") + ">" + (ph ? "" : "<span>אין תמונה</span>") + "</div>";
  }
  function cardTag(d) { return d.real ? '<span class="c-real">' + PUB[d.real.publisher_type] + " · מודעה אמיתית</span>" : '<span class="c-demo">דוגמה</span>'; }
  function drawer(d, body) {
    if (!d.real) return;
    var r = d.real, ph = r.photos || [];
    var h = '<div class="d-block d-real">' +
      (ph.length ? '<div class="dr-ph">' + ph.slice(0, 5).map(function (p, k) { return '<button type="button" data-k="' + k + '" style="background-image:url(&quot;' + photoUrl(p.t) + '&quot;)" aria-label="' + esc(p.room) + '"></button>'; }).join("") + "</div>" +
        '<button type="button" class="d-tour dr-tour"><i style="background-image:url(&quot;' + photoUrl(ph[0].t) + '&quot;)"></i><span><b>▶ סיור בנכס · ' + ph.length + ' תמונות</b><small class="own">תמונות אמיתיות של הנכס</small></span></button>' : "") +
      '<p class="dr-pub">' + PUB[r.publisher_type] + " · " + esc(r.contact_name) + (r.publisher_type === "broker" ? " · רישיון תיווך " + esc(r.broker_license) + (r.agency ? " · " + esc(r.agency) : "") : "") + "</p>" +
      (r.street ? '<p class="dr-st">' + esc(r.street) + ", " + esc(r.hood) + ", " + esc(r.city) + "</p>" : "") +
      (r.description ? '<p class="dr-desc">' + esc(r.description).replace(/\n/g, "<br>") + "</p>" : "") +
      (r.features && r.features.length ? '<div class="c-feats">' + r.features.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : "") +
      '<p class="dr-meta">' + [r.entry ? "כניסה: " + esc(r.entry) : "", r.floors ? "קומה " + (r.floor || 0) + " מתוך " + r.floors : "", "פורסם " + new Date(r.approved_at || r.created_at).toLocaleDateString("he-IL")].filter(Boolean).join(" · ") + "</p>" +
      '<div class="dr-contact" id="drContact"><button type="button" class="btn" id="drShow">הצגת טלפון</button></div></div>';
    var first = body.querySelector(".d-block"); if (first) first.insertAdjacentHTML("afterend", h); else body.insertAdjacentHTML("afterbegin", h);
    var rooms = ph.map(function (p) { return { name: p.room, src: photoUrl(p.p), thumb: photoUrl(p.t) }; });
    function tour(k) { if (window.DF_TOUR) window.DF_TOUR.open(rooms, { demo: false, title: d.kind + " · " + d.hood + ", " + d.city, flag: "תמונות שהעלה המפרסם", start: k || 0 }); }
    var tb = body.querySelector(".dr-tour"); if (tb) tb.onclick = function () { tour(0); };
    body.querySelectorAll(".dr-ph button").forEach(function (b) { b.onclick = function () { tour(+b.dataset.k); }; });
    $("drShow").onclick = function () {
      var btn = this; btn.disabled = true; btn.textContent = "טוען…";
      getContact(r).then(function (c) {
        if (!c) { btn.textContent = "המודעה כבר לא פעילה"; return; }
        var tel = c.phone, wa = "972" + tel.replace(/^0/, "");
        var msg = "שלום, ראיתי ב־DiraFinder את המודעה: " + d.kind + " ב" + d.hood + ", " + d.city + " (₪" + fmt(d.price) + "). האם הנכס עדיין רלוונטי?";
        $("drContact").innerHTML = '<a class="btn" href="tel:' + tel + '">📞 ' + tel.replace(/^(\d{2,3})(\d{7})$/, "$1-$2") + "</a>" +
          (c.whatsapp ? '<a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + wa + "?text=" + encodeURIComponent(msg) + '">וואטסאפ</a>' : "") +
          (c.email ? '<a class="btn ghost" href="mailto:' + esc(c.email) + "?subject=" + encodeURIComponent("פנייה לגבי המודעה ב־DiraFinder") + '">אימייל</a>' : "") +
          '<p class="pf-small">לפני העברת כסף: בדקו נסח טאבו, ודאו שהמוכר הוא הבעלים הרשום, ואל תעבירו מקדמה בלי עורך דין.</p>';
      }, function () { btn.disabled = false; btn.textContent = "נסו שוב"; });
    };
  }

  window.DF_POST = { cardImg: cardImg, cardTag: cardTag, drawer: drawer, ready: READY, photoUrl: photoUrl };
  if (window.DF_DATA && window.DF_DATA.refresh) window.DF_DATA.refresh();   // the first paint ran before the tags and photos existed
  function init() {
    var f = $("postForm"); if (f) buildForm(f);
    paintMine(); importLink(); loadPublic();
    var s = $("postState"); if (s) s.innerHTML = READY || INBOX.whatsapp || INBOX.email ? '<span class="lv-dot" aria-hidden="true"></span> הפרסום פתוח' : '<span class="pf-off">כתובת השליחה של האתר עוד לא הוגדרה.</span>';
    window.addEventListener("hashchange", importLink);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
