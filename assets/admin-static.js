/* DiraFinder · listing moderation without a server.
   Publishers send a listing file (dirafinder-<id>.json, built by post.js).
   Here the admin opens it, checks it, and approves it: the photos and the
   updated assets/data/listings.json are committed to the repository through
   the GitHub API in one commit. GitHub Pages republishes within a minute or two.
   The GitHub token stays in this browser only. */
(function () {
  "use strict";
  var R = window.DF_REPO || { repo: "devopsdevopshaim-wq/housing-system", branch: "main" };
  var app = document.getElementById("app"), who = document.getElementById("who");
  var TK = "df-gh-token", LIST = "assets/data/listings.json", DAY = 864e5;
  var token = localStorage.getItem(TK) || sessionStorage.getItem(TK) || "", me = null, live = [], pending = [];
  var PUB = { owner: "בעלים", broker: "מתווך", developer: "קבלן / יזם" };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Math.round(n || 0).toLocaleString("he-IL"); }
  function hex(buf) { return [].map.call(new Uint8Array(buf), function (b) { return (b + 256).toString(16).slice(1); }).join(""); }
  function sha(t) { return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(hex); }
  function b64(text) { var u = new TextEncoder().encode(text), s = ""; for (var i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
  function unb64(b) { var s = atob(b.replace(/\s/g, "")), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new TextDecoder().decode(u); }
  function wa(n) { return String(n || "").replace(/[^\d]/g, "").replace(/^0/, "972"); }

  /* ---------- GitHub API ---------- */
  function gh(path, opt) {
    opt = opt || {};
    return fetch("https://api.github.com" + path, {
      method: opt.method || "GET", cache: "no-store",
      headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" },
      body: opt.body ? JSON.stringify(opt.body) : undefined
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) { var e2 = new Error((j && j.message) || "HTTP " + r.status); e2.status = r.status; throw e2; }
        return j;
      });
    });
  }
  function readList(ref) {
    return gh("/repos/" + R.repo + "/contents/" + LIST + "?ref=" + ref).then(function (f) { return JSON.parse(unb64(f.content)); }, function (e) {
      if (e.status === 404) return { updated: null, listings: [] }; throw e;
    });
  }
  /* One commit: mutate(listings) returns {message, add:[{path, b64}], del:[path]} or null. Retries once if main moved. */
  function commit(mutate, tries) {
    tries = tries || 0;
    var head, base;
    return gh("/repos/" + R.repo + "/git/ref/heads/" + R.branch).then(function (ref) {
      head = ref.object.sha; return gh("/repos/" + R.repo + "/git/commits/" + head);
    }).then(function (c) { base = c.tree.sha; return readList(head); }).then(function (doc) {
      var ch = mutate(doc.listings || []); if (!ch) return null;
      doc.updated = new Date().toISOString(); doc.listings = ch.listings;
      var add = (ch.add || []).concat([{ path: LIST, b64: b64(JSON.stringify(doc, null, 1) + "\n") }]);
      return Promise.all(add.map(function (f) {
        return gh("/repos/" + R.repo + "/git/blobs", { method: "POST", body: { content: f.b64, encoding: "base64" } }).then(function (b) { return { path: f.path, mode: "100644", type: "blob", sha: b.sha }; });
      })).then(function (tree) {
        (ch.del || []).forEach(function (p) { tree.push({ path: p, mode: "100644", type: "blob", sha: null }); });
        return gh("/repos/" + R.repo + "/git/trees", { method: "POST", body: { base_tree: base, tree: tree } });
      }).then(function (t) {
        return gh("/repos/" + R.repo + "/git/commits", { method: "POST", body: { message: ch.message, tree: t.sha, parents: [head] } });
      }).then(function (c) {
        return gh("/repos/" + R.repo + "/git/refs/heads/" + R.branch, { method: "PATCH", body: { sha: c.sha } });
      }).then(function () { live = doc.listings; return doc; });
    }).catch(function (e) {
      if (e.status === 422 && tries < 2) return commit(mutate, tries + 1);
      throw e;
    });
  }

  /* ---------- listing file → public record ---------- */
  function check(pkg) {
    if (!pkg || pkg.format !== "dirafinder-listing" || !/^L\d{6}-[0-9a-f]{6}$/.test(pkg.id || "")) throw new Error("זה לא קובץ מודעה של DiraFinder");
    var L = pkg.listing || {}, ph = (pkg.photos || []).slice(0, 15);
    ph.forEach(function (p) { if (!/^data:image\/jpeg;base64,/.test(p.full) || !/^data:image\/jpeg;base64,/.test(p.thumb)) throw new Error("תמונה בפורמט לא צפוי"); });
    if (!/^[0-9a-f]{64}$/.test(pkg.token_hash || "")) throw new Error("חסר קוד ניהול");
    if (!L.city || !L.hood || !(+L.price > 0) || !/^0[2-9]\d{7,8}$/.test(L.contact_phone || "")) throw new Error("פרטים חסרים בקובץ");
    return pkg;
  }
  function record(pkg) {
    var L = pkg.listing, now = new Date(), dir = "assets/listings/" + pkg.id + "/";
    var str = function (x, n) { return String(x == null ? "" : x).slice(0, n); }, num = function (x) { return +x || 0; };
    return {
      id: pkg.id, status: "approved", created_at: pkg.created_at, approved_at: now.toISOString(), expires_at: new Date(+now + 60 * DAY).toISOString(),
      token_hash: pkg.token_hash, deal: L.deal === "rent" ? "rent" : "sale", kind: str(L.kind, 30), city: str(L.city, 40), hood: str(L.hood, 60),
      street: L.show_street ? str(L.street, 80) : "", rooms: num(L.rooms), sqm: num(L.sqm), plot: num(L.plot), floor: num(L.floor), floors: num(L.floors),
      price: num(L.price), entry: str(L.entry, 30), furn: str(L.furn, 1) || "n", features: (L.features || []).slice(0, 20).map(function (f) { return str(f, 30); }),
      description: str(L.description, 2000), publisher_type: PUB[L.publisher_type] ? L.publisher_type : "owner",
      broker_license: str(L.broker_license, 20), agency: str(L.agency, 80), contact_name: str(L.contact_name, 60), phone: L.contact_phone, whatsapp: !!L.whatsapp,
      photos: pkg.photos.slice(0, 15).map(function (p, k) { return { p: dir + (k + 1) + ".jpg", t: dir + (k + 1) + "-t.jpg", room: str(p.room, 30) }; })
    };
  }
  function flags(r, n) {
    var f = [], ppm = r.sqm ? r.price / r.sqm : 0;
    if (r.deal === "sale" && ppm && (ppm < 4000 || ppm > 120000)) f.push("מחיר למ״ר חריג (₪" + fmt(ppm) + ")");
    if (r.deal === "rent" && ppm && (ppm < 20 || ppm > 400)) f.push("שכ״ד למ״ר חריג (₪" + fmt(ppm) + ")");
    if (!n) f.push("אין תמונות");
    if (r.description && /https?:\/\/|www\./i.test(r.description)) f.push("קישור בתיאור");
    if (r.description && /\b0\d{1,2}-?\d{7}\b/.test(r.description)) f.push("טלפון בתוך התיאור");
    if (r.publisher_type === "broker" && String(r.broker_license).length < 4) f.push("חסר רישיון תיווך");
    if (live.some(function (x) { return x.id === r.id; })) f.push("כבר קיימת באתר");
    if (live.some(function (x) { return x.phone === r.contact_phone && x.city === r.city && x.hood === r.hood && x.status === "approved"; })) f.push("לאותו טלפון כבר יש מודעה באותה שכונה");
    return f;
  }

  /* ---------- screens ---------- */
  function tokenUrl() {
    var o = R.repo.split("/")[0];
    return "https://github.com/settings/personal-access-tokens/new?name=" + encodeURIComponent("DiraFinder admin") +
      "&description=" + encodeURIComponent("Approve listings on the DiraFinder site") + "&target_name=" + encodeURIComponent(o) + "&expires_in=366&contents=write";
  }
  function connect(note) {
    who.textContent = "";
    app.innerHTML = '<div class="box"><h3>חיבור חד־פעמי ל־GitHub</h3>' +
      '<p class="meta">האתר שומר את המודעות המאושרות בתוך המאגר שלו ב־GitHub. כדי שהדף הזה יוכל לפרסם מודעה, צריך פעם אחת מפתח גישה (טוקן) שמאפשר לעדכן רק את המאגר הזה.</p>' +
      '<ol class="steps"><li><a href="' + tokenUrl() + '" target="_blank" rel="noopener">לחצו כאן ליצירת הטוקן ב־GitHub</a> (נכנסים עם החשבון של האתר).</li>' +
      "<li>ב־<b>Repository access</b> בוחרים <b>Only select repositories</b> ואז <b>" + esc(R.repo.split("/")[1]) + "</b>.</li>" +
      "<li>ב־<b>Permissions</b> ← <b>Repository permissions</b> ← <b>Contents</b> בוחרים <b>Read and write</b> (אם זה לא נבחר כבר).</li>" +
      "<li>לוחצים <b>Generate token</b>, מעתיקים את המחרוזת שמתחילה ב־<code>github_pat_</code> ומדביקים כאן למטה.</li></ol>" +
      (note ? '<div class="msg">' + esc(note) + "</div>" : "") +
      '<form id="tf"><input type="password" id="tk" required placeholder="github_pat_…" autocomplete="off" dir="ltr"> <button class="btn">חיבור</button>' +
      '<label class="meta" style="display:block;margin-top:.5rem"><input type="checkbox" id="rem" checked> לזכור במכשיר הזה (המכשיר שלכם בלבד)</label></form>' +
      '<p class="meta">הטוקן נשמר רק בדפדפן הזה ונשלח רק ל־GitHub. אל תשלחו אותו לאף אחד. אפשר לבטל אותו בכל רגע בהגדרות GitHub.</p></div>';
    document.getElementById("tf").onsubmit = function (e) {
      e.preventDefault();
      token = document.getElementById("tk").value.trim();
      (document.getElementById("rem").checked ? localStorage : sessionStorage).setItem(TK, token);
      start();
    };
  }
  function logout() { localStorage.removeItem(TK); sessionStorage.removeItem(TK); token = ""; connect(); }
  function start() {
    if (!token) return connect();
    app.innerHTML = '<div class="box">מתחבר…</div>';
    gh("/repos/" + R.repo).then(function (rep) {
      if (!rep.permissions || !rep.permissions.push) throw new Error("לטוקן אין הרשאת כתיבה למאגר (Contents: Read and write).");
      return gh("/user").catch(function () { return {}; }).then(function (u) { me = u.login || "מנהל"; return gh("/repos/" + R.repo + "/git/ref/heads/" + R.branch); });
    }).then(function (ref) { return readList(ref.object.sha); }).then(function (doc) {
      live = doc.listings || [];
      who.innerHTML = "מחובר: " + esc(me) + ' · <a href="#" id="lo">ניתוק</a>';
      document.getElementById("lo").onclick = function (e) { e.preventDefault(); logout(); };
      paint();
    }).catch(function (e) {
      if (e.status === 401 || e.status === 403 || e.status === 404 || /הרשאת/.test(e.message)) { localStorage.removeItem(TK); sessionStorage.removeItem(TK); token = ""; return connect("החיבור נכשל: " + (e.status === 401 ? "הטוקן לא תקין או שפג תוקפו." : e.status === 404 ? "לטוקן אין גישה למאגר " + R.repo + "." : e.message)); }
      app.innerHTML = '<div class="msg">שגיאה: ' + esc(e.message) + ' <button class="btn ghost" id="rt">נסו שוב</button></div>';
      document.getElementById("rt").onclick = start;
    });
  }
  var tab = "new";
  function paint() {
    var now = Date.now(), on = live.filter(function (r) { return r.status === "approved" && new Date(r.expires_at) > now; });
    var T = { "new": "מודעות שהתקבלו (" + pending.length + ")", req: "בקשות ממפרסמים", live: "באוויר (" + on.length + ")", old: "לא פעילות (" + (live.length - on.length) + ")" };
    app.innerHTML = '<div class="tabs">' + Object.keys(T).map(function (k) { return '<button data-t="' + k + '" aria-pressed="' + (k === tab) + '">' + T[k] + "</button>"; }).join("") + "</div><div id=pane></div>";
    app.querySelectorAll("[data-t]").forEach(function (b) { b.onclick = function () { tab = b.dataset.t; paint(); }; });
    var pane = document.getElementById("pane");
    if (tab === "new") paneNew(pane);
    if (tab === "req") paneReq(pane);
    if (tab === "live") paneLive(pane, on, true);
    if (tab === "old") paneLive(pane, live.filter(function (r) { return on.indexOf(r) < 0; }), false);
  }
  function paneNew(pane) {
    pane.innerHTML = '<label class="drop" id="dz"><b>פתחו קובצי מודעה</b><span>הקבצים שמגיעים בוואטסאפ או במייל: dirafinder-L….json · אפשר כמה ביחד, או לגרור לכאן</span><input type="file" id="fi" accept=".json,application/json" multiple hidden></label><div id="msgs"></div>' +
      (pending.length ? pending.map(function (p, k) { return itemNew(p, k); }).join("") : '<p class="empty">אין מודעות שממתינות. קובץ שתפתחו יופיע כאן לבדיקה.</p>');
    var fi = document.getElementById("fi"), dz = document.getElementById("dz");
    fi.onchange = function () { readFiles(fi.files); };
    dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("over"); });
    dz.addEventListener("dragleave", function () { dz.classList.remove("over"); });
    dz.addEventListener("drop", function (e) { e.preventDefault(); dz.classList.remove("over"); readFiles(e.dataTransfer.files); });
    pane.querySelectorAll("[data-ok]").forEach(function (b) { b.onclick = function () { approve(+b.dataset.ok, b); }; });
    pane.querySelectorAll("[data-no]").forEach(function (b) { b.onclick = function () { reject(+b.dataset.no); }; });
  }
  function readFiles(files) {
    var errs = [];
    Promise.all([].map.call(files, function (f) {
      return f.text().then(function (t) {
        var pkg = check(JSON.parse(t));
        if (!pending.some(function (x) { return x.id === pkg.id; })) pending.push(pkg);
      }).catch(function (e) { errs.push(f.name + ": " + (e instanceof SyntaxError ? "הקובץ פגום או לא הורד עד הסוף" : e.message)); });
    })).then(function () { paint(); if (errs.length) document.getElementById("msgs").innerHTML = '<div class="msg">' + errs.map(esc).join("<br>") + "</div>"; });
  }
  function itemNew(p, k) {
    var L = p.listing, fl = flags({ id: p.id, deal: L.deal, price: +L.price, sqm: +L.sqm, description: L.description, publisher_type: L.publisher_type, broker_license: L.broker_license || "", contact_phone: L.contact_phone, city: L.city, hood: L.hood }, p.photos.length);
    return '<article class="item"><div class="ph">' + (p.photos.length ? p.photos.map(function (ph) { return '<a href="' + ph.full + '" target="_blank" style="background-image:url(&quot;' + ph.thumb + '&quot;)" title="' + esc(ph.room) + '"></a>'; }).join("") : '<span class="empty">אין תמונות</span>') + "</div>" +
      "<div><h3>" + esc(L.kind) + " · " + esc(L.hood) + ", " + esc(L.city) + " · ₪" + fmt(+L.price) + (L.deal === "rent" ? " לחודש" : "") + "</h3>" +
      '<p class="meta">' + [L.deal === "rent" ? "להשכרה" : "למכירה", L.rooms && L.rooms + " חד׳", L.sqm && L.sqm + " מ״ר", L.plot && "מגרש " + L.plot + " מ״ר", L.floor !== "" && L.floor != null && "קומה " + L.floor + (L.floors ? "/" + L.floors : ""), L.street && esc(L.street) + (L.show_street ? "" : " (לא יוצג)"), L.entry && "כניסה " + esc(L.entry)].filter(Boolean).join(" · ") + "</p>" +
      '<p class="meta">' + PUB[L.publisher_type] + " · " + esc(L.contact_name) + ' · <a href="tel:' + esc(L.contact_phone) + '">' + esc(L.contact_phone) + "</a>" + (L.contact_email ? " · " + esc(L.contact_email) + " (לא יפורסם)" : "") +
        (L.broker_license ? " · רישיון <b>" + esc(L.broker_license) + "</b>" + (L.agency ? " · " + esc(L.agency) : "") : "") + "</p>" +
      '<p class="meta">מספר ' + esc(p.id) + " · נשלחה " + new Date(p.created_at).toLocaleString("he-IL") + "</p>" +
      (L.features && L.features.length ? '<p class="meta">' + L.features.map(esc).join(" · ") + "</p>" : "") +
      (L.description ? '<div class="desc">' + esc(L.description) + "</div>" : "") +
      (fl.length ? '<p class="flag">לבדיקה: ' + fl.join(" · ") + "</p>" : "") +
      '<div class="act"><button class="btn ok" data-ok="' + k + '">אישור ופרסום</button><button class="btn bad" data-no="' + k + '">דחייה</button></div></div></article>';
  }
  function approve(k, b) {
    var p = pending[k], rec = record(p);
    b.disabled = true; b.textContent = "מפרסם…";
    commit(function (list) {
      if (list.some(function (x) { return x.id === p.id; })) return null;
      return {
        message: "Listing " + p.id + ": approve (" + rec.kind + ", " + rec.city + ")",
        listings: [rec].concat(list),
        add: p.photos.slice(0, 15).reduce(function (a, ph, i) { return a.concat([{ path: rec.photos[i].p, b64: ph.full.split(",")[1] }, { path: rec.photos[i].t, b64: ph.thumb.split(",")[1] }]); }, [])
      };
    }).then(function () {
      pending.splice(k, 1); tab = "live"; paint();
      note("המודעה " + p.id + " פורסמה. היא תופיע באתר בעוד דקה־שתיים.", replyLink(p.listing.contact_phone, "שלום " + p.listing.contact_name + ", המודעה שלך ב־DiraFinder (" + p.id + ") אושרה ועלתה לאתר. היא פעילה 60 יום. בהצלחה!"));
    }, function (e) { b.disabled = false; b.textContent = "אישור ופרסום"; alert("הפרסום נכשל: " + e.message); });
  }
  function reject(k) {
    var p = pending[k], why = prompt("סיבת הדחייה (תישלח למפרסם):", "המודעה לא עומדת בכללי הפרסום");
    if (why === null) return;
    pending.splice(k, 1); paint();
    note("המודעה " + p.id + " הוסרה מהרשימה.", replyLink(p.listing.contact_phone, "שלום " + p.listing.contact_name + ", המודעה שלך ב־DiraFinder (" + p.id + ") לא אושרה. הסיבה: " + why + ". אפשר לתקן ולשלוח שוב."));
  }
  function replyLink(phone, text) { return '<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/' + wa(phone) + "?text=" + encodeURIComponent(text) + '">עדכון המפרסם בוואטסאפ</a>'; }
  function note(t, extra) { var m = document.getElementById("msgs") || document.getElementById("pane"); m.insertAdjacentHTML("afterbegin", '<div class="msg">' + esc(t) + " " + (extra || "") + "</div>"); }

  function paneLive(pane, rows, active) {
    pane.innerHTML = '<div id="msgs"></div>' + (rows.length ? rows.map(function (r) {
      var days = Math.ceil((new Date(r.expires_at) - Date.now()) / DAY);
      return '<article class="item"><div class="ph">' + (r.photos || []).map(function (ph) { return '<a href="' + esc(ph.p) + '" target="_blank" style="background-image:url(&quot;' + esc(ph.t) + '&quot;)" title="' + esc(ph.room) + '"></a>'; }).join("") + "</div>" +
        "<div><h3>" + esc(r.kind) + " · " + esc(r.hood) + ", " + esc(r.city) + " · ₪" + fmt(r.price) + (r.deal === "rent" ? " לחודש" : "") + "</h3>" +
        '<p class="meta">מספר ' + esc(r.id) + " · " + PUB[r.publisher_type] + " · " + esc(r.contact_name) + (r.phone ? ' · <a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a>" : "") + "</p>" +
        '<p class="meta">' + (r.status === "approved" ? (days > 0 ? "באוויר · נותרו " + days + " ימים" : "פג תוקף") : r.status === "sold" ? "סומנה כנמכרה" : esc(r.status)) + " · אושרה " + new Date(r.approved_at).toLocaleDateString("he-IL") + "</p>" +
        '<div class="act">' + (r.status === "approved" ? '<button class="btn ghost" data-a="renew" data-id="' + r.id + '">הארכה ל־60 יום</button><button class="btn ghost" data-a="price" data-id="' + r.id + '">עדכון מחיר</button><button class="btn ghost" data-a="sold" data-id="' + r.id + '">' + (r.deal === "rent" ? "הושכר" : "נמכר") + "</button>" : "") +
        '<button class="btn bad" data-a="remove" data-id="' + r.id + '">מחיקה</button></div></div></article>';
    }).join("") : '<p class="empty">' + (active ? "אין מודעות באוויר." : "אין כאן מודעות.") + "</p>");
    pane.querySelectorAll("[data-a]").forEach(function (b) { b.onclick = function () { var x = null; if (b.dataset.a === "price") { x = prompt("מחיר חדש בש״ח:"); if (!x) return; } doAction(b.dataset.id, b.dataset.a, x, b); }; });
  }
  function doAction(id, a, price, b) {
    if ((a === "remove" || a === "sold") && !confirm(a === "remove" ? "למחוק את המודעה ואת התמונות שלה?" : "לסמן כנמכרה ולהוריד מהאתר?")) return Promise.resolve(false);
    if (b) b.disabled = true;
    var P = +String(price || "").replace(/[^\d]/g, "");
    if (a === "price" && !(P > 0)) { alert("מחיר לא תקין"); if (b) b.disabled = false; return Promise.resolve(false); }
    return commit(function (list) {
      var r = list.filter(function (x) { return x.id === id; })[0]; if (!r) return null;
      var del = [], rest = list.filter(function (x) { return x !== r; });
      if (a === "remove" || a === "sold") (r.photos || []).forEach(function (ph) { del.push(ph.p, ph.t); });
      if (a === "remove") return { message: "Listing " + id + ": remove", listings: rest, del: del };
      var n = Object.assign({}, r);
      if (a === "renew") { n.status = "approved"; n.expires_at = new Date(Date.now() + 60 * DAY).toISOString(); }
      if (a === "price") n.price = P;
      if (a === "sold") { n.status = "sold"; n.photos = []; delete n.phone; n.description = ""; }
      return { message: "Listing " + id + ": " + a, listings: list.map(function (x) { return x === r ? n : x; }), del: del };
    }).then(function (doc) { paint(); if (doc) note("עודכן. השינוי יופיע באתר בעוד דקה־שתיים."); return true; }, function (e) { if (b) b.disabled = false; alert("הפעולה נכשלה: " + e.message); return false; });
  }

  function paneReq(pane) {
    pane.innerHTML = '<div class="box"><h3>בקשה ממפרסם</h3><p class="meta">מפרסמים שולחים מ"המודעות שלי" בקשה לסמן נמכר, לעדכן מחיר, לחדש או להוריד. הדביקו כאן את ההודעה שקיבלתם. קוד הניהול שבה נבדק מול המודעה, כך שרק מי שפרסם יכול לשנות אותה.</p>' +
      '<textarea id="rq" rows="6" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:.6rem" placeholder="הדביקו את ההודעה כאן"></textarea><div id="msgs"></div><div id="rqOut"></div></div>';
    var rq = document.getElementById("rq");
    rq.oninput = function () {
      var out = document.getElementById("rqOut"), m = rq.value.match(/\[df:(L\d{6}-[0-9a-f]{6}):([0-9a-f]{32}):(renew|price|sold|remove)(?::(\d+))?\]/);
      if (!m) { out.innerHTML = rq.value.trim() ? '<p class="flag">לא נמצא בהודעה קוד בקשה תקין.</p>' : ""; return; }
      var r = live.filter(function (x) { return x.id === m[1]; })[0];
      if (!r) { out.innerHTML = '<p class="flag">המודעה ' + esc(m[1]) + " לא נמצאת באתר (אולי עוד לא אושרה, או שכבר נמחקה).</p>"; return; }
      sha(m[2]).then(function (h) {
        if (h !== r.token_hash) { out.innerHTML = '<p class="flag">קוד הניהול לא תואם למודעה. אל תבצעו את הבקשה.</p>'; return; }
        var A = { renew: "הארכה ל־60 יום", price: "עדכון מחיר ל־₪" + fmt(+m[4]), sold: "סימון כנמכרה והורדה", remove: "מחיקת המודעה" };
        out.innerHTML = '<p class="meta" style="color:var(--ok);font-weight:600">✓ הקוד תואם. מודעה ' + esc(r.id) + ": " + esc(r.kind) + ", " + esc(r.hood) + ", " + esc(r.city) + "</p>" +
          '<button class="btn ok" id="rqGo">ביצוע: ' + A[m[3]] + "</button>";
        document.getElementById("rqGo").onclick = function () {
          var btn = this;
          doAction(r.id, m[3], m[4] || null, btn).then(function (ok) {
            if (ok) note("הבקשה בוצעה.", replyLink(r.phone, "שלום " + r.contact_name + ", הבקשה שלך לגבי המודעה " + r.id + " ב־DiraFinder בוצעה (" + A[m[3]] + ")."));
          });
        };
      });
    };
  }

  window.DF_ADMIN_STATIC = start;
})();
