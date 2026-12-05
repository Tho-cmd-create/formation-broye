/* ============================================================
   BROYE 3D — Formation des équipes
   SPA sans build (vanilla JS). Progression en localStorage.
   ============================================================ */
(function () {
  "use strict";
  var A = window.APP, P = A.PROJET, M = A.MODULES;
  var T = A.T || function (x) { return x; };
  var SEUIL = 80; // % pour valider un quiz / l'examen

  /* ---------------- Store ---------------- */
  var KEY = { user: "brf_user", read: "brf_read", quiz: "brf_quiz", exam: "brf_exam", cards: "brf_cards" };
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  var S = { user: load(KEY.user, null), read: load(KEY.read, []), quiz: load(KEY.quiz, {}), exam: load(KEY.exam, []), cards: load(KEY.cards, {}) };

  /* ---------------- Helpers ---------------- */
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k]; if (v == null) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2).toLowerCase(), v);
      else e.setAttribute(k, v);
    }
    if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
      if (c == null || c === false) return;
      e.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function toast(msg) {
    var t = el("div", { class: "toast", html: msg }); document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("show"); });
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2300);
  }
  function fmtDate(iso) { var d = new Date(iso + "T12:00:00"); return d.toLocaleDateString(A.LOC, { day: "2-digit", month: "short", year: "numeric" }); }
  function today() { var d = new Date(); d.setHours(12, 0, 0, 0); return d; }

  var ICONS = {
    home: 'M3 11l9-8 9 8M5 10v10h14V10', route: 'M6 19a3 3 0 100-6 3 3 0 000 6zM18 11a3 3 0 100-6 3 3 0 000 6zM9 16h6a3 3 0 003-3',
    globe: 'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
    users: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0112 0v1 M17 11a3 3 0 100-6 M22 21v-1a5 5 0 00-4-5',
    medal: 'M12 8m-4 0a4 4 0 108 0 4 4 0 10-8 0 M9 11l-2 9 5-3 5 3-2-9', cards: 'M4 7h11v13H4zM8 4h11v13M8 11h3M8 15h5',
    book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM19 3v16', phone: 'M5 3h4l2 5-3 2a11 11 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z',
    file: 'M6 2h9l5 5v15H6zM15 2v5h5', wave: 'M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0 M22 12h0',
    calendar: 'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    chat: 'M4 4h16v12H8l-4 4z', target: 'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0 M12 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0 M12 12h.01',
    node: 'M9 3h6v4H9z M10 7v10l2 4 2-4V7', swap: 'M4 8h13l-3-3 M20 16H7l3 3', search: 'M11 11m-7 0a7 7 0 1014 0 7 7 0 10-14 0 M21 21l-5-5',
    pulse: 'M3 12h4l3-8 4 16 3-8h4', truck: 'M2 7h11v9H2z M13 10h5l3 3v3h-8z M6 19a2 2 0 100-4 2 2 0 000 4z M17 19a2 2 0 100-4 2 2 0 000 4z',
    flag: 'M5 21V4 M5 4h11l-2 4 2 4H5', gauge: 'M12 14l4-4 M3 14a9 9 0 0118 0 M12 14h.01', cone: 'M9 4h6l4 16H5z M7 12h10 M4 20h16',
    wrench: 'M14 7a4 4 0 105 5l-9 9-3-3 9-9z', db: 'M12 5m-8 0a8 3 0 1016 0 8 3 0 10-16 0 M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    key: 'M8 15m-4 0a4 4 0 108 0 4 4 0 10-8 0 M11 12l9-9 M17 6l3 3', boat: 'M3 16l2 4h14l2-4z M12 3v13 M12 4l6 9h-6', box: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10',
    check: 'M20 6L9 17l-5-5', clock: 'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0 M12 7v5l3 2', lock: 'M6 11h12v10H6z M8 11V7a4 4 0 018 0v4',
    map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z M9 4v14 M15 6v14', layers: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5', locate: 'M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0 M12 2v3 M12 19v3 M2 12h3 M19 12h3',
    print: 'M6 9V3h12v6 M6 18H4v-7h16v7h-2 M6 14h12v7H6z', play: 'M7 4l13 8-13 8z', logout: 'M15 4h4v16h-4 M10 8l-4 4 4 4 M6 12h10', menu: 'M4 6h16M4 12h16M4 18h16',
    star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5l-5.5 2.9 1-6.3L3 9.7l6.2-.9z', pin: 'M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z M12 10m-2.5 0a2.5 2.5 0 105 0 2.5 2.5 0 10-5 0'
  };
  function ic(n) {
    var p = ICONS[n] || ICONS.file, s = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
    p.split(" M").forEach(function (seg, i) { s += '<path d="' + (i ? "M" : "") + seg + '"/>'; });
    return s + "</svg>";
  }
  function icon(n, cls) { return el("span", { class: "ic " + (cls || ""), html: ic(n) }); }

  /* ---------------- Modèle de progression ---------------- */
  function posteBase(id) { return A.POSTES.filter(function (p) { return p.id === id; })[0]; }
  function mesPostes() { return S.user ? (S.user.postes || String(S.user.poste || "").split("+")).filter(posteBase) : []; }
  function estMonPoste(id) { return mesPostes().indexOf(id) >= 0; }
  function poste(id) {
    var ids = id ? String(id).split("+") : mesPostes();
    var ps = ids.map(posteBase).filter(Boolean);
    if (ps.length < 2) return ps[0];
    function uniq(f) { var o = []; ps.forEach(function (p) { if (p[f] && o.indexOf(p[f]) < 0) o.push(p[f]); }); return o.join(" / "); }
    var mods = []; ps.forEach(function (p) { p.modules.forEach(function (m) { if (mods.indexOf(m) < 0) mods.push(m); }); });
    return { id: ids.join("+"), multi: ps, g: ps[0].g, label: ps.map(function (p) { return p.label; }).join(" + "),
      shift: uniq("shift"), periode: uniq("periode"), effectif: uniq("effectif"),
      mission: ps.map(function (p) { return p.label + T(" : ") + p.mission; }).join(" "), modules: mods };
  }
  function labelFr(p) { var F = A.FR_LABELS; return p.multi ? p.multi.map(labelFr).join(" + ") : (F && F.postes[p.id]) || p.label; }
  function titreFr(mid) { var F = A.FR_LABELS; return (F && F.modules[mid]) || M[mid].title; }
  function groupe(id) { return A.GROUPES.filter(function (g) { return g.id === id; })[0]; }
  function parcours(pid) { var p = poste(pid); return A.TRONC.concat(p ? p.modules : []); }
  function isRead(lid) { return S.read.indexOf(lid) >= 0; }
  function modStat(mid) {
    var m = M[mid], n = m.lessons.length, r = m.lessons.filter(function (l) { return isRead(l.id); }).length;
    var best = S.quiz[mid] || 0, quizOk = best >= SEUIL;
    return { n: n, r: r, best: best, quizOk: quizOk, done: r === n && quizOk, pct: Math.round(((r / n) * 0.6 + (quizOk ? 0.4 : (best / 100) * 0.4)) * 100) };
  }
  function globalStat() {
    var ids = parcours(), done = 0, pct = 0;
    ids.forEach(function (id) { var s = modStat(id); if (s.done) done++; pct += s.pct; });
    return { total: ids.length, done: done, pct: Math.round(pct / ids.length) };
  }
  function bestExam() { return S.exam.reduce(function (b, e) { return e.poste === S.user.poste && e.pct > b ? e.pct : b; }, 0); }
  function nextStep() {
    var ids = parcours();
    for (var i = 0; i < ids.length; i++) {
      var m = M[ids[i]];
      for (var j = 0; j < m.lessons.length; j++) if (!isRead(m.lessons[j].id)) return { type: "lecon", mid: ids[i], l: m.lessons[j] };
      if (!modStat(ids[i]).quizOk) return { type: "quiz", mid: ids[i] };
    }
    return bestExam() >= SEUIL ? { type: "fini" } : { type: "examen" };
  }

  /* ---------------- Logo ---------------- */
  function logo(cls) { return el("img", { src: "logo.svg", alt: "GTGI", class: cls || "logo" }); }


  /* ---------------- Suivi de la formation (envoi vers le Google Sheet) ---------------- */
  var QKEY = "brf_queue", DKEY = "brf_device";
  function deviceId() {
    var d = localStorage.getItem(DKEY);
    if (!d) { d = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); localStorage.setItem(DKEY, d); }
    return d;
  }
  function suiviUrl() { return (window.SUIVI && window.SUIVI.url) || ""; }
  function track(type, ref, lib, score) {
    if (!S.user) return;
    var p = poste(), gs = globalStat();
    var ev = { ts: new Date().toISOString(), id: deviceId(), nom: S.user.name, poste: p ? labelFr(p) : S.user.poste, type: type, langue: A.LANG,
      ref: ref || "", lib: lib || "", score: score == null ? "" : score, valides: gs.done, total: gs.total, avance: gs.pct,
      lus: S.read.length, app: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "ordinateur" };
    var q = load(QKEY, []); q.push(ev); if (q.length > 500) q = q.slice(-500); save(QKEY, q);
    flush();
  }
  var flushing = false;
  function flush() {
    var url = suiviUrl(); if (!url || flushing || !navigator.onLine) return;
    var q = load(QKEY, []); if (!q.length) return;
    var batch = q.slice(0, 50); flushing = true;
    fetch(url, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(batch) })
      .then(function () {
        var cur = load(QKEY, []); save(QKEY, cur.slice(batch.length)); flushing = false;
        if (cur.length > batch.length) flush();
      })
      .catch(function () { flushing = false; });
  }
  window.addEventListener("online", flush);
  var lastPage = "";
  function trackPage(r, arg) {
    var key = r + "/" + (arg || ""); if (key === lastPage) return; lastPage = key;
    var lib = r === "module" && M[arg] ? titreFr(arg) : r === "lecon" ? (lessonTitle(arg) || "") : "";
    track("page", key.replace(/\/$/, ""), lib);
  }
  function lessonTitle(lid) {
    for (var k in M) { var ls = M[k].lessons || []; for (var i = 0; i < ls.length; i++) if (ls[i].id === lid) return M[k].title + " · " + ls[i].title; }
    return "";
  }

  /* ---------------- Écran d'accueil / choix du poste ---------------- */
  function gate(edit) {
    var old = document.getElementById("gate"); if (old) old.remove();
    var g = el("div", { id: "gate" });
    g.appendChild(el("div", { class: "gate-bg", html: seismicBg() }));
    var card = el("div", { class: "gate-card" });
    card.appendChild(el("div", { class: "lang-pick" }, ["fr", "en"].map(function (lg) {
      return el("button", { type: "button", class: "lp" + (A.LANG === lg ? " on" : ""), onClick: function () {
        if (A.LANG === lg) return;
        sessionStorage.setItem("brf_gate", JSON.stringify({ name: inp.value, postes: chosen, edit: !!edit }));
        localStorage.setItem("brf_lang", lg); location.reload();
      } }, lg === "fr" ? T("Français") : T("English"));
    })));
    card.appendChild(logo("gate-logo"));
    card.appendChild(el("div", { class: "eyebrow" }, "124030 · Payerne-Avenches"));
    card.appendChild(el("h1", null, T("Formation BROYE 3D")));
    card.appendChild(el("p", { class: "muted" }, T("Votre parcours d'intégration selon votre poste : le projet, la sécurité, votre métier, puis un quiz pour valider.")));
    var draft = null; try { draft = JSON.parse(sessionStorage.getItem("brf_gate")); } catch (e) {} sessionStorage.removeItem("brf_gate");
    var inp = el("input", { placeholder: T("Prénom et nom"), maxlength: "40", value: draft ? draft.name : S.user ? S.user.name : "" });
    card.appendChild(el("label", null, T("Qui êtes-vous ?"))); card.appendChild(inp);
    card.appendChild(el("label", null, T("Votre poste")));
    card.appendChild(el("p", { class: "gate-hint" }, T("Vous pouvez en choisir plusieurs si vous changez de poste pendant le projet.")));
    var chosen = draft ? draft.postes : mesPostes().slice();
    var grid = el("div", { class: "poste-pick" });
    A.GROUPES.forEach(function (gr) {
      grid.appendChild(el("div", { class: "pp-group", style: "--c:" + gr.color }, gr.label));
      A.POSTES.filter(function (p) { return p.g === gr.id; }).forEach(function (p) {
        var b = el("button", { class: "pp" + (chosen.indexOf(p.id) >= 0 ? " on" : ""), style: "--c:" + gr.color, type: "button", onClick: function () {
          var i = chosen.indexOf(p.id); if (i >= 0) chosen.splice(i, 1); else chosen.push(p.id);
          b.classList.toggle("on", i < 0);
        } }, [el("b", null, p.label), el("small", null, p.shift)]);
        grid.appendChild(b);
      });
    });
    card.appendChild(grid);
    card.appendChild(el("p", { class: "gate-note" }, T("Votre nom, votre poste et vos résultats aux quiz sont transmis au responsable de la formation pour suivre l'avancement des équipes. Rien d'autre n'est collecté.")));
    var err = el("div", { class: "err" });
    card.appendChild(err);
    card.appendChild(el("button", { class: T("btn primary wide"), onClick: function () {
      var n = inp.value.trim();
      if (!n) { err.textContent = T("Indiquez votre nom."); inp.focus(); return; }
      if (!chosen.length) { err.textContent = T("Choisissez au moins un poste."); return; }
      var ordre = A.POSTES.map(function (p) { return p.id; });
      chosen.sort(function (a, b) { return ordre.indexOf(a) - ordre.indexOf(b); });
      var neuf = !S.user;
      S.user = { name: n, postes: chosen.slice(), poste: chosen.join("+"), lang: A.LANG, since: S.user ? S.user.since : Date.now() }; save(KEY.user, S.user);
      track(neuf ? "inscription" : "profil", S.user.poste, labelFr(poste()));
      g.remove(); if (!document.getElementById("app")) mount(); else { renderSide(); if (location.hash === "#accueil") route(); else go("accueil"); }
    } }, edit ? T("Enregistrer") : T("Commencer mon parcours →")));
    if (edit) card.appendChild(el("button", { class: T("btn ghost wide"), onClick: function () { g.remove(); } }, T("Annuler")));
    g.appendChild(card); document.body.appendChild(g);
  }
  function seismicBg() {
    var s = '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
    for (var i = 0; i < 14; i++) {
      var y = 120 + i * 55, d = "M0 " + y;
      for (var x = 0; x <= 1440; x += 40) d += " L" + x + " " + (y + Math.sin((x + i * 70) / 90) * (8 + i) * Math.exp(-Math.pow((x - 900) / 500, 2)));
      s += '<path d="' + d + '" stroke="#70b6ba" stroke-opacity="' + (0.08 + i * 0.012) + '" stroke-width="1.5" fill="none"/>';
    }
    return s + "</svg>";
  }

  /* ---------------- Layout ---------------- */
  var ROUTES = [
    { id: "accueil", label: T("Accueil"), icon: "home" },
    { id: "essentiel", label: T("À retenir"), icon: "star" },
    { id: "parcours", label: T("Mon parcours"), icon: "route" },
    { id: "projet", label: T("Le projet"), icon: "globe" },
    { id: "planning", label: T("Planning"), icon: "calendar" },
    { id: "carte", label: T("Carte"), icon: "map" },
    { id: "postes", label: T("Tous les postes"), icon: "users" },
    { id: "examen", label: T("Examen du poste"), icon: "medal" },
    { id: "flashcards", label: T("Flashcards"), icon: "cards" },
    { id: "glossaire", label: T("Glossaire"), icon: "book" },
    { id: "contacts", label: T("Contacts & urgences"), icon: "phone" },
    { id: "attestation", label: T("Attestation"), icon: "file" }
  ];
  var main, side;
  function mount() {
    var app = el("div", { id: "app" });
    side = el("aside", { class: "sidebar" });
    main = el("main", { class: "main" });
    var top = el("div", { class: "mtop" }, [
      el("button", { class: "burger", html: ic("menu"), onClick: function () { document.body.classList.toggle("nav-open"); } }),
      logo("mlogo"), el("b", null, "BROYE 3D")
    ]);
    app.appendChild(side); app.appendChild(el("div", { class: "scrim", onClick: function () { document.body.classList.remove("nav-open"); } }));
    app.appendChild(el("div", { class: "col" }, [top, main]));
    document.body.appendChild(app);
    renderSide();
    window.addEventListener("hashchange", route);
    route();
  }
  function renderSide() {
    side.innerHTML = "";
    side.appendChild(el("div", { class: "brand" }, [logo(), el("div", null, [el("b", null, "BROYE 3D"), el("span", null, T("Formation des équipes"))])]));
    var nav = el("nav", { class: "nav" });
    ROUTES.forEach(function (r) {
      nav.appendChild(el("a", { href: "#" + r.id, "data-r": r.id, html: ic(r.icon) + "<span>" + r.label + "</span>" }));
    });
    side.appendChild(nav);
    var p = poste(), gs = globalStat();
    side.appendChild(el("div", { class: "me" }, [
      el("div", { class: "me-n" }, S.user.name),
      el("div", { class: "me-p" }, p ? p.label : ""),
      el("div", { class: "bar" }, el("i", { style: "width:" + gs.pct + "%" })),
      el("div", { class: "me-s" }, gs.done + " / " + gs.total + T(" modules validés")),
      el("button", { class: "linkbtn", onClick: function () { gate(true); } }, T("Changer de poste / langue"))
    ]));
  }
  function go(r) { location.hash = r; }
  function route() {
    var h = (location.hash || "#accueil").slice(1).split("/"), r = h[0], arg = h[1];
    trackPage(r, arg);
    document.body.classList.remove("nav-open");
    side.querySelectorAll(".nav a").forEach(function (a) {
      var rr = a.getAttribute("data-r");
      a.classList.toggle("active", rr === r || (rr === "parcours" && (r === "module" || r === "lecon" || r === "quiz")));
    });
    main.innerHTML = ""; window.scrollTo(0, 0);
    document.body.classList.toggle("page-carte", r === "carte");
    var V = { accueil: vAccueil, parcours: vParcours, module: vModule, lecon: vLecon, quiz: vQuiz, projet: vProjet, postes: vPostes, planning: vPlanning, carte: vCarte,
      examen: vExamen, flashcards: vCards, glossaire: vGlossaire, contacts: vContacts, attestation: vAttestation, essentiel: vEssentiel }[r] || vAccueil;
    V(arg);
    renderSideProgress();
  }
  function renderSideProgress() {
    var gs = globalStat(), b = side.querySelector(".me .bar i"), t = side.querySelector(".me-s");
    if (b) b.style.width = gs.pct + "%"; if (t) t.textContent = gs.done + " / " + gs.total + T(" modules validés");
  }
  function header(title, sub, extra) {
    return el("header", { class: "phead" }, [el("div", null, [el("h1", null, title), sub ? el("p", null, sub) : null]), extra || null]);
  }

  /* ---------------- Accueil ---------------- */
  function ring(pct, size, label) {
    var r = 42, c = 2 * Math.PI * r;
    return el("div", { class: "ring", style: "width:" + size + T("px;height:") + size + "px", html:
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="' + r + '" class="rbg"/><circle cx="50" cy="50" r="' + r + '" class="rfg" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - pct / 100)) + '"/></svg>' +
      '<div class="rl"><b>' + pct + '%</b><span>' + (label || "") + "</span></div>" });
  }
  function vAccueil() {
    var p = poste(), g = groupe(p.g), gs = globalStat(), ns = nextStep();
    var j = Math.ceil((new Date(P.debutProduction + "T12:00:00") - today()) / 864e5);
    main.appendChild(header(T("Bonjour ") + S.user.name.split(" ")[0] + " 👋", T("Bienvenue sur le projet ") + P.nom + " — " + P.titre + "."));

    var hero = el("section", { class: "hero card", style: "--c:" + g.color });
    hero.appendChild(ring(gs.pct, 132, T("parcours")));
    var nsBox;
    if (ns.type === "lecon") nsBox = [el("div", { class: "eyebrow" }, T("Prochaine étape")), el("h2", null, ns.l.title), el("p", { class: "muted" }, M[ns.mid].title + " · " + ns.l.min + " min"),
      el("a", { class: "btn primary", href: "#lecon/" + ns.l.id, html: ic("play") + T(" Continuer") })];
    else if (ns.type === "quiz") nsBox = [el("div", { class: "eyebrow" }, T("Prochaine étape")), el("h2", null, T("Quiz : ") + M[ns.mid].title), el("p", { class: "muted" }, T("Validez le module avec au moins ") + SEUIL + " %."),
      el("a", { class: "btn primary", href: "#quiz/" + ns.mid, html: ic("play") + T(" Faire le quiz") })];
    else if (ns.type === "examen") nsBox = [el("div", { class: "eyebrow" }, T("Dernière étape")), el("h2", null, T("Examen du poste")), el("p", { class: "muted" }, T("Tous les modules sont validés. Passez l'examen final.")),
      el("a", { class: "btn primary", href: "#examen", html: ic("medal") + T(" Passer l'examen") })];
    else nsBox = [el("div", { class: "eyebrow" }, T("Bravo !")), el("h2", null, T("Parcours terminé")), el("p", { class: "muted" }, T("Vous pouvez imprimer votre attestation et la remettre à votre chef.")),
      el("a", { class: "btn primary", href: "#attestation", html: ic("print") + T(" Mon attestation") })];
    hero.appendChild(el("div", { class: "hero-next" }, nsBox));
    hero.appendChild(el("div", { class: "hero-role" }, [el("span", { class: "chip", style: "--c:" + g.color }, g.label), el("h3", null, p.label),
      el("p", null, p.mission), el("div", { class: "kv" }, [el("span", null, T("Horaires")), el("b", null, p.shift)]), el("div", { class: "kv" }, [el("span", null, T("Période")), el("b", null, p.periode)])]));
    main.appendChild(hero);
    if (A.ESSENTIEL) {
      var qk = el("section", { class: "card pad ess-home" }, [el("div", null, [el("h2", null, [icon("star"), " " + A.ESSENTIEL.title]), el("p", { class: "muted" }, A.ESSENTIEL.sub)])]);
      var qb = el("div", { class: "ess-links" });
      A.ESSENTIEL.cards.forEach(function (c) { qb.appendChild(el("a", { class: "btn sm", href: "#essentiel/" + c.id, html: ic(c.icon) + " " + c.title.split(/ ?: /)[0] })); });
      qk.appendChild(qb); main.appendChild(qk);
    }

    var tiles = el("section", { class: "tiles" });
    tiles.appendChild(tile(j > 0 ? T("J-") + j : (j === 0 ? T("Jour J") : T("En cours")), T("avant le début de la production (18.01.2027)"), "clock"));
    tiles.appendChild(tile(gs.done + "/" + gs.total, T("modules validés"), "check"));
    tiles.appendChild(tile(S.read.length, T("leçons lues"), "book"));
    var be = bestExam(); tiles.appendChild(tile(be ? be + " %" : "—", T("meilleur score à l'examen"), "medal"));
    main.appendChild(tiles);

    main.appendChild(el("h2", { class: "sec" }, T("Mon parcours")));
    main.appendChild(modGrid());

    main.appendChild(el("h2", { class: "sec" }, T("Le projet en chiffres")));
    var ch = el("section", { class: "chiffres" });
    P.chiffres.forEach(function (c) { ch.appendChild(el("div", { class: "chiffre" }, [el("b", null, c.v), el("span", null, c.l)])); });
    main.appendChild(ch);
  }
  function tile(v, l, i) { return el("div", { class: "tile card" }, [icon(i), el("b", null, String(v)), el("span", null, l)]); }

  function modGrid() {
    var grid = el("section", { class: "mods" }), ids = parcours(), locked = false;
    ids.forEach(function (id, k) {
      var m = M[id], s = modStat(id), tronc = A.TRONC.indexOf(id) >= 0;
      var c = el("a", { class: "mod card" + (s.done ? " done" : ""), href: "#module/" + id, style: "--c:" + m.color }, [
        el("div", { class: "mod-ic", html: ic(m.icon) }),
        el("div", { class: "mod-b" }, [
          el("div", { class: "mod-t" }, [el("span", { class: "num" }, String(k + 1)), tronc ? el("span", { class: "mini" }, T("Tronc commun")) : el("span", { class: "mini metier" }, T("Métier"))]),
          el("h3", null, m.title),
          el("div", { class: "bar" }, el("i", { style: "width:" + s.pct + "%" })),
          el("small", null, s.r + "/" + s.n + T(" leçons · quiz ") + (s.best ? s.best + " %" : T("à faire")))
        ]),
        s.done ? el("span", { class: "badge-ok", html: ic("check") }) : null
      ]);
      grid.appendChild(c);
    });
    return grid;
  }

  /* ---------------- Parcours ---------------- */
  function vParcours() {
    var p = poste();
    main.appendChild(header(T("Mon parcours"), p.label + " — " + parcours().length + T(" modules. Lisez les leçons puis validez chaque quiz (≥ ") + SEUIL + " %)."));
    main.appendChild(modGrid());
    main.appendChild(el("div", { class: "note card" }, [icon("medal"), el("div", null, [el("b", null, T("Examen du poste")),
      el("p", null, T("Une fois tous les modules validés, passez l'examen final (20 questions tirées de votre parcours) pour obtenir votre attestation."))]),
      el("a", { class: "btn sm", href: "#examen" }, T("Voir l'examen"))]));
  }

  function vModule(mid) {
    var m = M[mid]; if (!m) return go("parcours");
    var s = modStat(mid);
    main.appendChild(el("a", { class: "back", href: "#parcours" }, T("← Mon parcours")));
    var h = el("section", { class: "modhead card", style: "--c:" + m.color }, [
      el("div", { class: "mod-ic big", html: ic(m.icon) }),
      el("div", null, [el("h1", null, m.title), el("p", null, m.intro),
        el("div", { class: "bar" }, el("i", { style: "width:" + s.pct + "%" })),
        el("small", null, s.r + "/" + s.n + T(" leçons lues · meilleur quiz : ") + (s.best ? s.best + " %" : "—"))])
    ]);
    main.appendChild(h);
    if (m.doc) main.appendChild(el("div", { class: "docs" }, [el("small", null, T("Documents de référence :"))].concat(m.doc.map(function (d) {
      return el("a", { class: "doc", href: d.f, target: "_blank", rel: "noopener", html: ic("file") + "<span>" + esc(d.t) + "</span>" });
    }))));
    var list = el("section", { class: "lessons" });
    m.lessons.forEach(function (l, i) {
      list.appendChild(el("a", { class: "lesson card" + (isRead(l.id) ? " read" : ""), href: "#lecon/" + l.id }, [
        el("span", { class: "lnum" }, isRead(l.id) ? el("span", { html: ic("check") }) : String(i + 1)),
        el("div", null, [el("b", null, l.title), el("small", null, l.min + T(" min de lecture"))]),
        el("span", { class: "arrow" }, "→")
      ]));
    });
    var qready = s.r === s.n;
    list.appendChild(el("a", { class: T("lesson card quizrow") + (s.quizOk ? " read" : "") + (qready ? "" : " dim"), href: "#quiz/" + mid }, [
      el("span", { class: "lnum", html: ic(s.quizOk ? "check" : "medal") }),
      el("div", null, [el("b", null, T("Quiz du module (") + m.quiz.length + " questions)"), el("small", null, qready ? (s.quizOk ? T("Validé — ") + s.best + " %" : T("Seuil de validation : ") + SEUIL + " %") : T("Conseillé après lecture des leçons"))]),
      el("span", { class: "arrow" }, "→")
    ]));
    main.appendChild(list);
  }

  function findLesson(lid) {
    for (var mid in M) for (var i = 0; i < M[mid].lessons.length; i++) if (M[mid].lessons[i].id === lid) return { mid: mid, i: i, l: M[mid].lessons[i] };
    return null;
  }
  function vLecon(lid) {
    var f = findLesson(lid); if (!f) return go("parcours");
    var m = M[f.mid], l = f.l;
    main.appendChild(el("a", { class: "back", href: "#module/" + f.mid }, "← " + m.title));
    var art = el("article", { class: "lecon card", style: "--c:" + m.color });
    art.appendChild(el("div", { class: "eyebrow" }, m.title + T(" · leçon ") + (f.i + 1) + "/" + m.lessons.length + " · " + l.min + " min"));
    art.appendChild(el("h1", null, l.title));
    var body = el("div", { class: "prose", html: l.html });
    art.appendChild(body);
    hydrate(body);
    var next = m.lessons[f.i + 1];
    var foot = el("div", { class: "lfoot" });
    var btn = el("button", { class: "btn primary", onClick: function () {
      if (!isRead(l.id)) { S.read.push(l.id); save(KEY.read, S.read); toast(T("Leçon marquée comme lue ✔")); track("lecon", l.id, lessonTitle(l.id)); }
      go(next ? "lecon/" + next.id : "quiz/" + f.mid);
    } }, next ? T("J'ai compris — leçon suivante →") : T("J'ai compris — passer au quiz →"));
    foot.appendChild(el("a", { class: "btn ghost", href: "#module/" + f.mid }, T("Sommaire du module")));
    foot.appendChild(btn);
    art.appendChild(foot);
    main.appendChild(art);
  }

  /* ---------------- Widgets intégrés aux leçons ---------------- */
  function hydrate(root) {
    root.querySelectorAll("[data-widget]").forEach(function (w) {
      var t = w.getAttribute("data-widget");
      if (t === "frise") w.appendChild(frise());
      else if (t === "gantt") { w.appendChild(gantt({ compact: true })); w.appendChild(el("a", { class: "btn sm", href: "#planning", html: ic("calendar") + T(" Ouvrir le planning complet") })); }
      else if (t === "carte") { w.classList.add("mapwrap"); setTimeout(function () { carte(w); }, 30); w.parentNode.insertBefore(el("a", { class: "btn sm", href: "#carte", html: ic("map") + T(" Ouvrir la carte complète (choix des couches)") }), w.nextSibling); }
      else if (t === "gabarit") w.innerHTML = svgGabarit();
      else if (t === "urgences") w.appendChild(urgences());
      else if (t === "epi") w.appendChild(epiTable());
      else if (t === "contacts") w.appendChild(contactsTable());
      else if (t === "hotline") w.textContent = A.CONTACTS.hotline;
      else if (t === "signalisation") w.innerHTML = svgSignalisation();
      else if (t === "dispositif") w.innerHTML = svgDispositif();
    });
  }
  function frise() {
    var PH = P.phases, now = today();
    var t0 = new Date("2026-10-30T12:00:00"), t1 = new Date("2027-04-03T12:00:00"), span = t1 - t0;
    function D(iso) { return new Date(iso + "T12:00:00"); }
    function pc(iso) { return Math.max(0, Math.min(100, (D(iso) - t0) / span * 100)); }
    function fd(iso) { return D(iso).toLocaleDateString(A.LOC, { day: "numeric", month: "short" }); }
    function statut(ph) { var f = ph.f || ph.d; if (now > D(f)) return ["done", T("Terminé")]; if (now >= D(ph.d)) return ["now", T("En cours")]; return ["next", T("À venir")]; }
    var w = el("div", { class: "etapes" });

    // 1. Bandeau des phases à l'échelle
    var band = el("div", { class: "eband" });
    var axis = el("div", { class: "eaxis" });
    ["2026-11-01", "2026-12-01", "2027-01-01", "2027-02-01", "2027-03-01", "2027-04-01"].forEach(function (m) {
      axis.appendChild(el("span", { style: "left:" + pc(m) + "%" }, D(m).toLocaleDateString(A.LOC, { month: "short" }) + (m.slice(5, 7) === "01" ? " 2027" : "")));
    });
    var track = el("div", { class: "etrack" });
    PH.forEach(function (ph, i) {
      var l = pc(ph.d), r = pc(ph.f || ph.d), st = statut(ph);
      track.appendChild(el("a", { class: "eph " + st[0] + (ph.f ? "" : " pt"), href: "javascript:void(0)", style: "left:" + l + T("%;width:") + Math.max(r - l, 1.6) + T("%;--c:") + ph.c, title: ph.t,
        onClick: function () { var c = w.querySelector("#eph-" + i); if (c) c.scrollIntoView({ behavior: "smooth", block: "center" }); } },
        el("span", null, String(i + 1))));
    });
    (P.pausesFrise || []).forEach(function (pz) {
      track.appendChild(el("div", { class: "epause", style: "left:" + pc(pz.d) + T("%;width:") + (pc(pz.f) - pc(pz.d)) + "%", title: pz.t }));
    });
    if (now >= t0 && now <= t1) track.appendChild(el("div", { class: "etoday", style: "left:" + ((now - t0) / span * 100) + "%" }, el("span", null, "aujourd'hui")));
    band.appendChild(axis); band.appendChild(track);
    var leg = el("div", { class: "eleg" });
    PH.forEach(function (ph, i) { leg.appendChild(el("span", null, [el("b", { style: "background:" + ph.c }, String(i + 1)), ph.t])); });
    band.appendChild(leg);
    w.appendChild(band);

    // 2. Une carte par phase
    var list = el("div", { class: "ecards" });
    PH.forEach(function (ph, i) {
      var st = statut(ph);
      var card = el("div", { class: "ecard " + st[0], id: "eph-" + i, style: "--c:" + ph.c }, [
        el("div", { class: "ec-head" }, [
          el("span", { class: "ec-num" }, String(i + 1)),
          el("div", null, [el("h4", null, ph.t), el("small", null, ph.f ? T("du ") + fd(ph.d) + T(" au ") + fd(ph.f) : T("le ") + fd(ph.d))]),
          el("span", { class: "ec-st " + st[0] }, st[1])
        ]),
        el("p", null, ph.desc),
        el("ul", { class: "ec-ev" }, ph.ev.map(function (e) {
          var past = now > D(e.f || e.d);
          return el("li", { class: (past ? "past" : "") + (e.star ? " star" : "") }, [el("b", null, fd(e.d) + (e.f ? " → " + fd(e.f) : "")), el("span", null, e.t)]);
        }))
      ]);
      list.appendChild(card);
    });
    w.appendChild(list);
    w.appendChild(el("p", { class: "muted small" }, T("Planning prévisionnel au ") + P.majPlanning + T(", susceptible d'évoluer (météo, avancement réel).")));
    return w;
  }
  function urgences() {
    var g = el("div", { class: "urg" });
    A.CONTACTS.urgences.forEach(function (u) { g.appendChild(el("a", { class: "urg-i", href: "tel:" + u.n }, [el("b", null, u.n), el("span", null, u.l)])); });
    return g;
  }
  function epiTable() {
    var E = A.EPI, box = el("div", { class: "epi-box" });
    if (!E) return box;
    var mine = [];
    mesPostes().forEach(function (id) { var c = E.map[id]; if (c != null && mine.indexOf(c) < 0) mine.push(c); });
    if (mine.length) {
      var need = E.rows.filter(function (r) { return mine.some(function (c) { return r[1][c]; }); }).map(function (r) {
        var only2 = mine.every(function (c) { return r[1][c] !== 1; });
        return r[0] + (only2 ? " (" + E.note2 + ")" : "");
      });
      box.appendChild(el("div", { class: "callout" }, [el("b", null, T("Pour votre poste : ")), document.createTextNode(need.join(" · ") + ".")]));
    }
    var t = el("table", { class: "tbl small epi" });
    t.appendChild(el("tr", null, [el("th", null, "")].concat(E.cols.map(function (c, i) { return el("th", { class: mine.indexOf(i) >= 0 ? "on" : "" }, c); }))));
    E.rows.forEach(function (r) {
      t.appendChild(el("tr", null, [el("td", null, el("b", null, r[0]))].concat(r[1].map(function (v, i) {
        return el("td", { class: (mine.indexOf(i) >= 0 ? "on " : "") + (v ? "y" : "n") }, v === 2 ? E.note2 : v ? "✔" : "–");
      }))));
    });
    box.appendChild(el("div", { class: "tscroll" }, t));
    return box;
  }
  function contactsTable() {
    var t = el("table", { class: "tbl small" });
    t.appendChild(el("tr", null, [el("th", null, T("Rôle")), el("th", null, T("Adresse")), el("th", null, T("Responsable")), el("th", null, T("Suppléant"))]));
    A.CONTACTS.roles.forEach(function (r) {
      t.appendChild(el("tr", null, [el("td", null, el("b", null, r.r)), el("td", null, el("a", { href: "mailto:" + r.m }, r.m)), el("td", null, r.resp), el("td", null, r.sup)]));
    });
    return el("div", { class: "tscroll" }, t);
  }
  function svgSignalisation() {
    return '<div class="schema"><svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">' +
      '<rect x="0" y="60" width="640" height="70" fill="#4b5563"/><line x1="0" y1="95" x2="640" y2="95" stroke="#fff" stroke-width="3" stroke-dasharray="22 16"/>' +
      T('<rect x="0" y="130" width="640" height="18" fill="#86b36b"/><text x="10" y="164" font-size="12" fill="#3f6212">banquette herbeuse : on s\'y déplace à pied</text>') +
      T('<path d="M40 112 h40 M70 104 l12 8 -12 8" stroke="#fff" stroke-width="3" fill="none"/><text x="40" y="54" font-size="12" fill="#333">sens de circulation</text>') +
      T('<g transform="translate(150,112)"><path d="M0 -26 L16 6 H-16 Z" fill="#fff" stroke="#d64545" stroke-width="4"/><text x="0" y="40" font-size="11" text-anchor="middle" fill="#fff">amont</text></g>') +
      '<g transform="translate(220,112)"><circle r="15" fill="#fff" stroke="#d64545" stroke-width="4"/><text y="5" font-size="12" font-weight="700" text-anchor="middle">60</text></g>' +
      T('<rect x="300" y="100" width="120" height="26" rx="4" fill="#f2c94c" opacity=".9"/><text x="360" y="118" font-size="12" text-anchor="middle" font-weight="600">zone de travail</text>') +
      T('<g transform="translate(500,112)"><path d="M0 -26 L16 6 H-16 Z" fill="#fff" stroke="#d64545" stroke-width="4"/><text x="0" y="40" font-size="11" text-anchor="middle" fill="#fff">aval</text></g>') +
      T('<text x="220" y="54" font-size="11" text-anchor="middle" fill="#333">hors localité</text></svg></div>');
  }
  function svgDispositif() {
    return '<div class="schema"><svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">' +
      '<rect x="0" y="60" width="680" height="90" fill="#374151"/><line x1="0" y1="105" x2="680" y2="105" stroke="#fff" stroke-width="3" stroke-dasharray="22 16"/>' +
      T('<g transform="translate(40,80)"><path d="M0 -18 L12 6 H-12 Z" fill="#fff" stroke="#e8862a" stroke-width="3"/></g><text x="40" y="180" font-size="11" text-anchor="middle">Triopans</text><text x="40" y="194" font-size="10" text-anchor="middle" fill="#666">150-250 m hors loc.</text>') +
      T('<g transform="translate(640,130)"><path d="M0 -18 L12 6 H-12 Z" fill="#fff" stroke="#e8862a" stroke-width="3"/></g><text x="640" y="180" font-size="11" text-anchor="middle">Triopans</text>') +
      T('<circle cx="170" cy="128" r="10" fill="#22c55e"/><circle cx="170" cy="128" r="10" fill="none" stroke="#fff" stroke-width="2"/><text x="170" y="180" font-size="12" text-anchor="middle" font-weight="700">TC (D)</text><text x="170" y="194" font-size="10" text-anchor="middle" fill="#666">palette + bâton lumineux</text>') +
      T('<circle cx="510" cy="82" r="10" fill="#ef4444" stroke="#fff" stroke-width="2"/><text x="510" y="180" font-size="12" text-anchor="middle" font-weight="700">TC (D\')</text><text x="510" y="194" font-size="10" text-anchor="middle" fill="#666">coordination radio</text>') +
      T('<rect x="280" y="72" width="54" height="26" rx="4" fill="#e8862a"/><rect x="345" y="72" width="54" height="26" rx="4" fill="#e8862a"/><text x="340" y="54" font-size="12" text-anchor="middle" font-weight="700">Vibrateurs (B)</text>') +
      T('<circle cx="300" cy="44" r="0"/><circle cx="420" cy="120" r="7" fill="#3b82c4" stroke="#fff" stroke-width="2"/><text x="420" y="140" font-size="11" fill="#fff">vibpush (A)</text>') +
      T('<path d="M190 128 Q340 175 495 88" stroke="#a5f3fc" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/><text x="340" y="166" font-size="11" text-anchor="middle" fill="#366970" font-weight="600">radio fréquence 2 (réservée aux TC)</text></svg></div>');
  }
  function svgGabarit() {
    return '<div class="schema"><svg viewBox="0 0 700 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">' +
      T('<text x="20" y="18" font-size="12" font-weight="700" fill="#5e6b70">VUE DE CÔTÉ</text><text x="520" y="18" font-size="12" font-weight="700" fill="#5e6b70">VUE DE FACE</text>') +
      '<rect x="0" y="200" width="700" height="10" fill="#d6c7a8"/>' +
      // side view truck
      '<rect x="60" y="150" width="300" height="20" rx="3" fill="#e5e7eb" stroke="#334155" stroke-width="2"/>' +
      '<rect x="60" y="105" width="80" height="45" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect x="72" y="113" width="44" height="20" fill="#cfe5ea" stroke="#334155"/>' +
      '<rect x="245" y="115" width="115" height="35" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2"/>' +
      '<rect x="196" y="88" width="10" height="94" fill="#cbd5e1" stroke="#334155"/><rect x="186" y="80" width="30" height="8" fill="#cbd5e1" stroke="#334155"/><rect x="172" y="182" width="58" height="6" fill="#64748b"/>' +
      '<circle cx="105" cy="185" r="22" fill="#1e293b"/><circle cx="105" cy="185" r="8" fill="#fff"/><circle cx="315" cy="185" r="22" fill="#1e293b"/><circle cx="315" cy="185" r="8" fill="#fff"/>' +
      T('<text x="222" y="78" font-size="11" fill="#334155">mât 3,34 m</text>') +
      '<line x1="40" y1="45" x2="440" y2="45" stroke="#d64545" stroke-width="2" stroke-dasharray="7 5"/><line x1="40" y1="45" x2="40" y2="200" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="30" y="128" font-size="13" font-weight="700" transform="rotate(-90 30 128)" text-anchor="middle">3,7 m</text>' +
      T('<line x1="60" y1="228" x2="360" y2="228" stroke="#334155" stroke-width="1.5"/><text x="210" y="244" font-size="12" font-weight="700" text-anchor="middle">8,0 m (8,7 m avec treuil)</text>') +
      // tree
      '<path d="M455 200 L462 110 Q470 80 420 60" stroke="#7c5a2e" stroke-width="7" fill="none"/>' +
      '<circle cx="420" cy="55" r="20" fill="#4c9a5a"/><circle cx="445" cy="40" r="18" fill="#3f8a4d"/><circle cx="470" cy="55" r="20" fill="#4c9a5a"/>' +
      '<circle cx="420" cy="58" r="16" fill="none" stroke="#d64545" stroke-width="3"/>' +
      // front view
      '<rect x="555" y="45" width="100" height="155" fill="none" stroke="#d64545" stroke-width="2.5" stroke-dasharray="7 5"/>' +
      '<rect x="575" y="110" width="60" height="60" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect x="585" y="118" width="40" height="18" fill="#cfe5ea" stroke="#334155"/>' +
      '<rect x="567" y="150" width="18" height="50" rx="6" fill="#1e293b"/><rect x="625" y="150" width="18" height="50" rx="6" fill="#1e293b"/><rect x="600" y="85" width="10" height="25" fill="#cbd5e1" stroke="#334155"/>' +
      '<line x1="555" y1="228" x2="655" y2="228" stroke="#334155" stroke-width="1.5"/><text x="605" y="244" font-size="12" font-weight="700" text-anchor="middle">3 m</text>' +
      '<text x="672" y="128" font-size="13" font-weight="700" transform="rotate(90 672 128)" text-anchor="middle">3,7 m</text>' +
      T('<text x="470" y="100" font-size="10.5" fill="#d64545" font-weight="600">branche dans</text><text x="470" y="113" font-size="10.5" fill="#d64545" font-weight="600">le gabarit = élagage</text>') +
      '</svg></div>';
  }

  /* ---------------- Carte (moteur commun) ---------------- */
  var FONDS = {
    plan: { t: "Plan (OpenStreetMap)", u: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", a: "© OpenStreetMap", z: 19 },
    swiss: { t: T("Carte nationale (swisstopo)"), u: "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg", a: "© swisstopo", z: 18 },
    photo: { t: T("Photo aérienne (swisstopo)"), u: "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg", a: "© swisstopo", z: 19 }
  };
  var FLOTTE_COL = { F1: "#e8862a", F2: "#7a6fbf", F3: "#2f8f83" };
  var COUCHES = [
    { id: "emprise", t: T("Emprise du dispositif"), c: "#14232b", sw: "line" },
    { id: "bases", t: T("Bases et sites"), c: "#14232b", sw: "dot" },
    { id: "communes", t: T("Communes"), c: "#64748b", sw: "line" },
    { id: "rcvpts", t: T("Points récepteurs"), c: "#3b82c4", sw: "dot", sub: T("cliquez un point pour son détail") },
    { id: "srcpts", t: T("Points sources"), c: "#d64545", sw: "dot", sub: T("cliquez un point pour son détail") },
    { id: "rcv", t: T("Lignes récepteurs"), c: "#3b82c4", sw: "line" },
    { id: "src", t: T("Lignes sources"), c: "#d64545", sw: "line" },
    { id: "bfl", t: T("Lignes basse fréquence"), c: "#c2410c", sw: "dash" },
    { id: "nogo", t: T("Zones NO GO (refus de permittage)"), c: "#991b1b", sw: "fill", sub: T("zoomer pour voir les parcelles") },
    { id: "flottes", t: T("Zones de tir par flotte"), c: "#e8862a", sw: "fill", sub: T("F1 orange · F2 violet · F3 vert") },
    { id: "bf", t: T("Nuits basse fréquence"), c: "#c2410c", sw: "fill" },
    { id: "airgun", t: T("Zones airgun (lacs)"), c: "#0e7490", sw: "fill" }
  ];
  var DEF_MAP = { fond: "plan", couleur: "code", on: { emprise: true, bases: true, rcvpts: true, srcpts: true, rcv: false, src: false, bfl: false, communes: false, nogo: false, flottes: false, bf: false, airgun: false }, semaine: "" };
  var mapCount = 0;
  function buildLayers(map) {
    var G2 = window.GEO2 || {}, L_ = {};
    var cv = L.canvas({ padding: 0.3 });
    function lineLayer(fc, color, w, dash, label) {
      return L.geoJSON(fc, { renderer: cv, style: { color: color, weight: w, opacity: 0.85, dashArray: dash || null },
        onEachFeature: function (f, l) { l.bindTooltip(label + " " + f.properties.line + " · " + f.properties.n + " points", { sticky: true }); } });
    }
    L_.emprise = L.geoJSON(GEO.emprise, { style: { color: "#14232b", weight: 2.5, dashArray: "8 5", fill: false } });
    L_.bases = L.layerGroup(P.lieux.map(function (lx) {
      return L.circleMarker(lx.ll, { radius: 8, color: "#fff", weight: 2.5, fillColor: "#14232b", fillOpacity: 1 }).bindPopup("<b>" + esc(lx.n) + "</b><br>" + esc(lx.d)).bindTooltip(esc(lx.n));
    }));
    if (G2.communes) L_.communes = L.geoJSON(G2.communes, { renderer: cv, style: { color: "#64748b", weight: 1, fillOpacity: 0.02 },
      onEachFeature: function (f, l) { l.bindTooltip(esc(f.properties.name), { sticky: true }); } });
    if (G2.rcv) L_.rcv = lineLayer(G2.rcv, "#3b82c4", 1.2, null, T("Ligne récepteurs"));
    if (G2.src) L_.src = lineLayer(G2.src, "#d64545", 1.6, null, T("Ligne sources"));
    if (G2.bf) L_.bfl = lineLayer(G2.bf, "#c2410c", 2, "4 4", T("Ligne BF"));
    if (G2.nogo) L_.nogo = L.geoJSON(G2.nogo, { renderer: cv, style: { color: "#7f1d1d", weight: 0.6, fillColor: "#991b1b", fillOpacity: 0.6 },
      onEachFeature: function (f, l) { l.bindTooltip(T("NO GO — refus de permittage") + (f.properties.municipality ? " (" + esc(f.properties.municipality) + ")" : ""), { sticky: true }); } });
    function zoneStyle(type) { return function () { return { color: type === "BF" ? "#c2410c" : "#0e7490", weight: 1.5, fillOpacity: 0.12, dashArray: type === "BF" ? "5 4" : null }; }; }
    function zonePopup(f, l) { var p = f.properties; l.bindPopup("<b>Zone " + esc(p.zone) + "</b><br>" + esc(T(p.mode)) + "<br>" + fmtDate(p.debut) + (p.fin !== p.debut ? " → " + fmtDate(p.fin) : "") + "<br>" + (p.sp ? p.sp.toLocaleString(A.LOC) + T(" tirs airgun") : p.vp.toLocaleString(A.LOC) + " VP")); }
    L_.bf = L.geoJSON(GEO.zones, { filter: function (f) { return f.properties.type === "BF"; }, style: zoneStyle("BF"), onEachFeature: zonePopup });
    L_.airgun = L.geoJSON(GEO.zones, { filter: function (f) { return f.properties.type === "AIRGUN"; }, style: zoneStyle("AIRGUN"), onEachFeature: zonePopup });
    L_.flottes = L.layerGroup();
    return L_;
  }
  function fillFlottes(group, semaine) {
    group.clearLayers();
    var G2 = window.GEO2; if (!G2 || !G2.flottes) return null;
    var wk = semaine ? GEO.zones.features.filter(function (f) { return f.properties.zone === semaine; })[0] : null;
    var lay = L.geoJSON(G2.flottes, {
      filter: function (f) { if (!wk) return true; var p = f.properties, w = wk.properties; return p.debut <= w.fin && p.fin >= w.debut; },
      style: function (f) { var c = FLOTTE_COL[f.properties.flotte] || "#e8862a"; return { color: c, weight: 1.3, fillColor: c, fillOpacity: 0.22 }; },
      onEachFeature: function (f, l) { var p = f.properties; l.bindPopup("<b>" + esc(p.zone) + "</b><br>" + T("Flotte ") + esc(p.flotte) + "<br>" + fmtDate(p.debut) + " → " + fmtDate(p.fin) + "<br>" + (p.nb_vp_mark4 || 0).toLocaleString(A.LOC) + " VP"); }
    });
    group.addLayer(lay);
    return lay;
  }
  /* ---- Points (récepteurs / sources) ---- */
  function lv95(e, n) { // formules approchées swisstopo LV95 -> WGS84 (≈ 1 m)
    var y = (e - 2600000) / 1e6, x = (n - 1200000) / 1e6;
    var lo = 2.6779094 + 4.728982 * y + 0.791484 * y * x + 0.1306 * y * x * x - 0.0436 * y * y * y;
    var la = 16.9023892 + 3.238272 * x - 0.270978 * y * y - 0.002528 * x * x - 0.0447 * y * y * x - 0.0140 * x * x * x;
    return [la * 100 / 36, lo * 100 / 36];
  }
  var PTSD = null;
  function ptsData() {
    if (PTSD || !window.PTS) return PTSD;
    PTSD = {};
    ["rcv", "src"].forEach(function (k) {
      var out = [];
      PTS[k].forEach(function (ln) {
        var a = ln[1], s = 0, e = 0, n = 0;
        for (var i = 0; i < a.length; i += 4) {
          s += a[i]; e += a[i + 1]; n += a[i + 2];
          var f = a[i + 3], ll = lv95(e, n);
          out.push({ la: ll[0], lo: ll[1], l: ln[0], s: s, c: PTS.codes[f >> 3], st: PTS.status[(f >> 1) & 3], fo: f & 1 });
        }
      });
      PTSD[k] = out;
    });
    return PTSD;
  }
  var CODE_COL = { G1: "#3b82c4", H1: "#06b6d4", V1: "#dc2626", V2: "#f97316", V3: "#f59e0b", V4: "#eab308", V5: "#7c3aed", V6: "#a855f7", V7: "#c084fc", V8: "#d8b4fe", V9: "#92400e", A1: "#0e7490", K1: "#9ca3af", K2: "#9ca3af", K3: "#9ca3af" };
  var ST_COL = { SURVEYED: "#16a34a", PERMITTED: "#f59e0b", PLANNED: "#3b82c4", SKIPPED: "#9ca3af" };
  var ST_LAB = { SURVEYED: T("implanté / mesuré"), PERMITTED: T("autorisé, pas encore implanté"), PLANNED: T("prévu"), SKIPPED: T("annulé (skip)") };
  var CODE_LAB = { G1: T("géophone (node)"), H1: "hydrophone", A1: "airgun (lac)", K1: "skip preplot", K2: "skip permittage", K3: "skip topo", V9: T("basse fréquence (3 vibros, 15 s)"),
    V1: "2 vibros, 80 %, 1 stack", V2: "2 vibros, 50 %, 1 stack", V3: "1 vibro, 80 %, 1 stack", V4: "1 vibro, 50 %, 1 stack",
    V5: "2 vibros, 80 %, 2 stacks", V6: "2 vibros, 50 %, 2 stacks", V7: "1 vibro, 80 %, 2 stacks", V8: "1 vibro, 50 %, 2 stacks" };
  var LEGENDES = {
    code: [["#3b82c4", T("Récepteur G1")], ["#06b6d4", T("Hydrophone H1")], ["#dc2626", "V1"], ["#f97316", "V2"], ["#f59e0b", "V3"], ["#eab308", "V4"], ["#7c3aed", T("V5 à V8 (2 stacks)")], ["#92400e", "V9 (BF)"], ["#0e7490", "A1 airgun"], ["#9ca3af", T("K (annulé)")]],
    statut: [["#16a34a", T("Implanté / mesuré")], ["#f59e0b", T("Autorisé, à implanter")], ["#3b82c4", T("Prévu")], ["#9ca3af", T("Annulé (skip)")]],
    foret: [["#166534", T("En forêt")], ["#a3a3a3", T("Hors forêt")]]
  };
  var MAXPTS = 6000;
  function pointsEngine(map, st) {
    // Rendu canvas direct : tous les points visibles à tous les zooms, clic = point le plus proche
    var pane = map.createPane("dots"); pane.style.zIndex = 450; pane.style.pointerEvents = "none";
    var cnv = L.DomUtil.create("canvas", "dotlayer", pane), ctx = cnv.getContext("2d");
    var drawn = [];
    function col(p, src) {
      if (st.couleur === "statut") return ST_COL[p.st];
      if (st.couleur === "foret") return p.fo ? "#166534" : "#a3a3a3";
      return CODE_COL[p.c] || (src ? "#d64545" : "#3b82c4");
    }
    function radius(z) { return z <= 10 ? 1 : z <= 11 ? 1.3 : z <= 12 ? 1.8 : z <= 13 ? 2.6 : z <= 14 ? 3.6 : z <= 15 ? 4.6 : 6; }
    function refresh() {
      var sz = map.getSize(), dpr = window.devicePixelRatio || 1;
      if (cnv.width !== sz.x * dpr || cnv.height !== sz.y * dpr) { cnv.width = sz.x * dpr; cnv.height = sz.y * dpr; cnv.style.width = sz.x + "px"; cnv.style.height = sz.y + "px"; }
      L.DomUtil.setPosition(cnv, map.containerPointToLayerPoint([0, 0]));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, sz.x, sz.y); drawn = [];
      var want = []; if (st.on.rcvpts) want.push("rcv"); if (st.on.srcpts) want.push("src");
      var D = want.length ? ptsData() : null; if (!D) return;
      var b = map.getBounds().pad(0.02), S = b.getSouth(), N = b.getNorth(), W = b.getWest(), E = b.getEast();
      var z = map.getZoom(), r = radius(z), ring = r >= 3;
      want.forEach(function (k) {
        var src = k === "src";
        D[k].forEach(function (p) {
          if (p.la < S || p.la > N || p.lo < W || p.lo > E) return;
          var pt = map.latLngToContainerPoint([p.la, p.lo]), c = col(p, src);
          ctx.beginPath();
          if (src || !ring) {
            ctx.arc(pt.x, pt.y, src ? r : r * 0.9, 0, 6.2832); ctx.fillStyle = c; ctx.fill();
            if (ring) { ctx.lineWidth = 1; ctx.strokeStyle = "#fff"; ctx.stroke(); }
          } else {
            ctx.arc(pt.x, pt.y, r * 0.85, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = c; ctx.stroke();
          }
          drawn.push([pt.x, pt.y, p, src]);
        });
      });
    }
    var raf = null;
    function schedule() { if (raf) return; raf = requestAnimationFrame(function () { raf = null; refresh(); }); }
    map.on(T("move zoom resize viewreset"), schedule);
    map.on("zoomanim", function () { ctx.clearRect(0, 0, cnv.width, cnv.height); });
    map.on("click", function (e) {
      if (!drawn.length) return;
      var x = e.containerPoint.x, y = e.containerPoint.y, best = null, bd = Math.max(8, radius(map.getZoom()) + 4);
      bd *= bd;
      drawn.forEach(function (d) { var dx = d[0] - x, dy = d[1] - y, dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = d; } });
      if (!best) return;
      var p = best[2], src = best[3], uid = String(p.l) + String(p.s).padStart(4, "0");
      L.popup().setLatLng([p.la, p.lo]).setContent("<b>" + (src ? T("Source") : (p.c === "H1" ? T("Hydrophone") : T("Récepteur"))) + " · UID " + uid + "</b><br>" + T("Ligne ") + p.l + " · station " + p.s +
        "<br>Code <b>" + p.c + "</b> : " + esc(CODE_LAB[p.c] || p.c) + "<br>" + (p.fo ? T("En forêt") : T("Hors forêt")) + " · " + esc(ST_LAB[p.st] || p.st)).openOn(map);
    });
    return { refresh: refresh };
  }

  function makeMap(container, opts) {
    if (!window.L || !window.GEO) { container.textContent = T("Carte indisponible (connexion internet requise pour le fond de carte)."); return null; }
    var st = opts.state;
    var id = "map" + (++mapCount), d = el("div", { id: id, class: "map" + (opts.full ? " full" : "") }); container.appendChild(d);
    var map = L.map(id, { scrollWheelZoom: !!opts.full, preferCanvas: true });
    var fond = null;
    function setFond(k) { if (fond) map.removeLayer(fond); var f = FONDS[k] || FONDS.plan; fond = L.tileLayer(f.u, { maxZoom: f.z, attribution: f.a }).addTo(map); fond.bringToBack(); }
    setFond(st.fond);
    var lays = buildLayers(map);
    var order = ["communes", "flottes", "bf", "airgun", "nogo", "rcv", "src", "bfl", "emprise", "bases"];
    function apply() {
      order.forEach(function (k) { var l = lays[k]; if (!l) return; if (st.on[k]) { if (!map.hasLayer(l)) l.addTo(map); } else if (map.hasLayer(l)) map.removeLayer(l); });
    }
    var fl = fillFlottes(lays.flottes, st.semaine);
    apply();
    var PE = opts.full ? pointsEngine(map, st) : null;
    map.fitBounds(lays.emprise.getBounds(), { padding: [8, 8] });
    setTimeout(function () { map.invalidateSize(); }, 150);
    window.addEventListener("resize", function () { map.invalidateSize(); });
    if (PE) setTimeout(PE.refresh, 200);
    return { map: map, lays: lays, pts: PE, apply: function () { apply(); if (PE) PE.refresh(); }, setFond: setFond, semaine: function (s) { var l = fillFlottes(lays.flottes, s); if (s && l && l.getLayers().length) map.fitBounds(l.getBounds(), { padding: [20, 20] }); } };
  }
  function carte(w) {
    makeMap(w, { state: { fond: "plan", on: { emprise: true, bases: true, flottes: true, airgun: true }, semaine: "" } });
  }

  /* ---------------- Page Carte ---------------- */
  function vCarte() {
    var st = load("brf_map", null) || JSON.parse(JSON.stringify(DEF_MAP));
    st.on = Object.assign({}, DEF_MAP.on, st.on || {});
    function keep() { save("brf_map", st); }
    main.appendChild(header(T("Carte du projet"), T("Choisissez le fond de carte et les couches à afficher. Cliquez sur un élément pour le détail.")));
    var wrap = el("section", { class: "mapgrid" }), panel = el("aside", { class: "mappanel card" }), mw = el("div", { class: "mapbox card" });
    wrap.appendChild(mw); wrap.appendChild(panel); main.appendChild(wrap);
    var M_ = makeMap(mw, { full: true, state: st });
    if (!M_) return;
    panel.appendChild(el("h3", null, T("Fond de carte")));
    Object.keys(FONDS).forEach(function (k) {
      var r = el("input", { type: "radio", name: "fond", value: k });
      if (st.fond === k) r.checked = true;
      r.addEventListener("change", function () { st.fond = k; M_.setFond(k); keep(); });
      panel.appendChild(el("label", { class: "opt" }, [r, el("span", null, FONDS[k].t)]));
    });
    panel.appendChild(el("h3", null, T("Couches")));
    COUCHES.forEach(function (c) {
      if (!M_.lays[c.id] && c.id.slice(-3) !== "pts") return;
      var cb = el("input", { type: "checkbox" }); cb.checked = !!st.on[c.id];
      cb.addEventListener("change", function () { st.on[c.id] = cb.checked; M_.apply(); keep(); });
      panel.appendChild(el("label", { class: "opt" }, [cb, el("i", { class: "sw " + c.sw, style: "--c:" + c.c }), el("span", null, [c.t, c.sub ? el("small", null, c.sub) : null])]));
    });
    panel.appendChild(el("h3", null, T("Couleur des points")));
    var cs = el("select", { class: "sel" }, [el("option", { value: "code" }, T("Par code (G1, V1… V9, A1)")), el("option", { value: "statut" }, T("Par statut topo (implanté ou non)")), el("option", { value: "foret" }, T("Forêt / hors forêt"))]);
    cs.value = st.couleur || "code";
    var lg = el("div", { class: "ptlegend" });
    function drawLg() { lg.innerHTML = ""; LEGENDES[cs.value].forEach(function (x) { lg.appendChild(el("span", null, [el("i", { style: "background:" + x[0] }), x[1]])); }); }
    cs.addEventListener("change", function () { st.couleur = cs.value; drawLg(); M_.pts.refresh(); keep(); });
    panel.appendChild(cs); drawLg(); panel.appendChild(lg);
    panel.appendChild(el("small", { class: "muted" }, T("Récepteurs = cercles, sources = points pleins. Cliquez sur un point pour voir son UID, son code et son statut (état au 01/12/2026).")));
    panel.appendChild(el("h3", null, T("Semaine de production")));
    var sel = el("select", { class: "sel" });
    sel.appendChild(el("option", { value: "" }, T("Toutes les zones de tir")));
    GEO.zones.features.filter(function (f) { return f.properties.type === "VIBRO"; }).forEach(function (f) {
      var p = f.properties; sel.appendChild(el("option", { value: p.zone }, T("Semaine ") + p.zone.replace("V0", "") + " · " + fmtDate(p.debut).replace(/ 20\d\d/, "") + " → " + fmtDate(p.fin).replace(/ 20\d\d/, "")));
    });
    sel.value = st.semaine || "";
    sel.addEventListener("change", function () { st.semaine = sel.value; if (sel.value && !st.on.flottes) { st.on.flottes = true; panel.querySelectorAll("input[type=checkbox]")[COUCHES.findIndex(function (c) { return c.id === "flottes"; })].checked = true; M_.apply(); } M_.semaine(sel.value); keep(); });
    panel.appendChild(sel);
    panel.appendChild(el("small", { class: "muted" }, T("Affiche les zones de chaque flotte actives cette semaine (planning prévisionnel au ") + P.majPlanning + ")."));
    var gl = null;
    panel.appendChild(el("div", { class: "row" }, [
      el("button", { class: "btn sm ghost", html: ic("locate") + T(" Me localiser"), onClick: function () {
        M_.map.locate({ setView: true, maxZoom: 15 });
        M_.map.once("locationfound", function (e) { if (gl) M_.map.removeLayer(gl); gl = L.circleMarker(e.latlng, { radius: 8, color: "#fff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }).addTo(M_.map).bindTooltip(T("Vous êtes ici")).openTooltip(); });
        M_.map.once("locationerror", function () { toast(T("Position indisponible")); });
      } }),
      el("button", { class: "btn sm ghost", onClick: function () { M_.map.fitBounds(M_.lays.emprise.getBounds()); } }, T("Vue d'ensemble"))
    ]));
  }

  /* ---------------- Planning par poste (Gantt) ---------------- */
  function isoWeek(d) { var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); var day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); var y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y0) / 864e5 + 1) / 7); }
  function gantt(opts) {
    opts = opts || {};
    var PL = A.PLANNING, LW = window.innerWidth <= 820 ? 150 : (opts.compact ? 200 : 260);
    var t0 = new Date(PL.debut + "T12:00:00"), t1 = new Date(PL.fin + "T12:00:00"), days = Math.round((t1 - t0) / 864e5) + 1;
    var avail = (opts.width || (main.clientWidth - 90)) - LW - 4;
    var DW = Math.max(4, Math.min(9, Math.floor(avail / days * 10) / 10)), W = Math.ceil(days * DW);
    function x(iso) { return Math.round(Math.round((new Date(iso + "T12:00:00") - t0) / 864e5) * DW); }
    function fd(iso) { return new Date(iso + "T12:00:00").toLocaleDateString(A.LOC, { day: "2-digit", month: "2-digit" }); }
    var only = !!opts.only;
    function isMine(r) { return r.postes.some(estMonPoste); }
    var box = el("div", { class: "gantt" + (opts.compact ? " compact" : "") });
    var scroller = el("div", { class: "gscroll" }), inner = el("div", { class: "ginner", style: "width:" + (W + LW) + "px" });
    // en-tête : mois + semaines
    var hm = el("div", { class: "grow ghead" }, [el("div", { class: "glab" }, ""), el("div", { class: "gtrack", style: "width:" + W + "px" })]);
    var hw = el("div", { class: "grow gweeks" }, [el("div", { class: "glab" }, T("Semaine")), el("div", { class: "gtrack", style: "width:" + W + "px" })]);
    for (var i = 0; i < days; i++) {
      var d = new Date(t0.getTime() + i * 864e5);
      if (d.getDate() === 1 || (i === 0 && d.getDate() < 20)) hm.lastChild.appendChild(el("span", { class: "gm", style: "left:" + Math.round(i * DW) + "px" }, d.toLocaleDateString(A.LOC, { month: "long", year: d.getMonth() === 0 || i === 0 ? "numeric" : undefined })));
      if (d.getDay() === 1) hw.lastChild.appendChild(el("span", { class: "gw", style: "left:" + Math.round(i * DW) + T("px;width:") + Math.round(7 * DW) + "px" }, String(isoWeek(d))));
    }
    inner.appendChild(hm); inner.appendChild(hw);
    // jalons
    var jr = el("div", { class: "grow gjal" }, [el("div", { class: "glab" }, T("Jalons")), el("div", { class: "gtrack", style: "width:" + W + "px" })]);
    PL.jalons.forEach(function (j) { jr.lastChild.appendChild(el("span", { class: "gj", style: "left:" + x(j.d) + "px", title: fd(j.d) + " · " + j.t }, [el("i"), el("b", null, j.t)])); });
    inner.appendChild(jr);
    var detail = el("div", { class: "gdetail muted" }, opts.compact ? "" : T("Cliquez sur une barre pour voir le détail."));
    PL.groupes.forEach(function (g) {
      var rows = g.rows.filter(function (r) { return !only || isMine(r); });
      if (!rows.length) return;
      inner.appendChild(el("div", { class: "grow ggrp", style: "--c:" + g.c }, [el("div", { class: "glab" }, g.t), el("div", { class: "gtrack", style: "width:" + W + "px" })]));
      rows.forEach(function (r) {
        var me = isMine(r);
        var bar = el("span", { class: "gbar" + (r.s === "N" ? " night" : ""), style: "left:" + x(r.d) + T("px;width:") + Math.max(DW, x(r.f) - x(r.d) + DW) + T("px;--c:") + g.c, title: r.l + " · " + fd(r.d) + " → " + fd(r.f) },
          opts.compact || (x(r.f) - x(r.d)) < 70 ? "" : fd(r.d) + " → " + fd(r.f));
        bar.addEventListener("click", function () {
          detail.className = "gdetail"; detail.innerHTML = "";
          detail.appendChild(el("b", null, r.l));
          detail.appendChild(el("span", null, T(" · du ") + fmtDate(r.d) + T(" au ") + fmtDate(r.f) + " · " + (r.n === "S3" ? T("sous-traité S3") : r.n + T(" pers.")) + " · " + (r.s === "N" ? T("nuit") : T("jour")) + (r.note ? " · " + r.note : "")));
        });
        inner.appendChild(el("div", { class: "grow" + (me ? " mine" : "") }, [
          el("div", { class: "glab" }, [el("span", { class: "gname" }, r.l), el("span", { class: "gn" }, [r.n === "S3" ? "S3" : r.n, el("em", { class: r.s === "N" ? "n" : "j" }, r.s === "N" ? T("nuit") : T("jour"))])]),
          el("div", { class: "gtrack", style: "width:" + W + "px" }, bar)
        ]));
      });
    });
    // pauses + aujourd'hui (superposés)
    var ov = el("div", { class: "gover", style: "left:" + LW + T("px;width:") + W + "px" });
    PL.pauses.forEach(function (p) { ov.appendChild(el("div", { class: "gpause", style: "left:" + x(p.d) + T("px;width:") + (x(p.f) - x(p.d) + DW) + "px", title: p.t }, el("span", null, p.t))); });
    var now = today(); if (now >= t0 && now <= t1) ov.appendChild(el("div", { class: "gtoday", style: "left:" + Math.round(Math.round((now - t0) / 864e5) * DW) + "px" }, el("span", null, "aujourd'hui")));
    inner.appendChild(ov);
    scroller.appendChild(inner); box.appendChild(scroller);
    if (!opts.compact) box.appendChild(detail);
    setTimeout(function () { // centrer sur aujourd'hui
      var pos = Math.round((now - t0) / 864e5) * DW; scroller.scrollLeft = Math.max(0, pos - 200);
    }, 30);
    return box;
  }
  function vPlanning() {
    var p = poste();
    main.appendChild(header(T("Planning par poste"), T("Planning prévisionnel au ") + P.majPlanning + T(" (susceptible d'évoluer). Les barres hachurées sont des postes de nuit ; votre poste est surligné.")));
    var only = false, holder = el("div");
    var tb = el("div", { class: "row gtools" }, [
      el("button", { class: "btn sm ghost on", onClick: function (e) { only = false; setOn(e.target); draw(); } }, T("Tous les postes")),
      el("button", { class: "btn sm ghost", onClick: function (e) { only = true; setOn(e.target); draw(); } }, (mesPostes().length > 1 ? T("Seulement mes postes") : T("Seulement mon poste")) + " (" + p.label + ")")
    ]);
    function setOn(b) { tb.querySelectorAll(".btn").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); }
    function draw() { holder.innerHTML = ""; var g = gantt({ only: only, width: holder.clientWidth + 90 }); holder.appendChild(g); if (only && !g.querySelector(".gbar")) holder.appendChild(el("p", { class: "muted" }, T("Votre poste n'a pas de ligne dédiée dans le planning estimatif (activité sur toute la durée du projet)."))); }
    main.appendChild(tb);
    var card = el("section", { class: "card pad" }, holder); main.appendChild(card); draw();
    main.appendChild(el("h2", { class: "sec" }, T("Zones de production hebdomadaires")));
    var t = el("table", { class: "tbl small" }, [el("tr", null, [el("th", null, T("Zone")), el("th", null, T("Type")), el("th", null, T("Dates")), el("th", null, T("Points"))])]);
    GEO.zones.features.slice().sort(function (a, b) { return a.properties.debut < b.properties.debut ? -1 : 1; }).forEach(function (f) {
      var z = f.properties;
      t.appendChild(el("tr", null, [el("td", null, el("b", null, z.zone)), el("td", null, z.type === "VIBRO" ? "Vibro (3 flottes)" : z.type === "BF" ? T("Basse fréquence") : T("Airgun")),
        el("td", null, fmtDate(z.debut) + (z.fin !== z.debut ? " → " + fmtDate(z.fin) : "")), el("td", null, z.sp ? z.sp.toLocaleString(A.LOC) + " SP" : z.vp.toLocaleString(A.LOC) + " VP")]));
    });
    main.appendChild(el("section", { class: "card pad" }, [el("div", { class: "tscroll" }, t), el("a", { class: "btn sm", href: "#carte", html: ic("map") + T(" Voir les zones sur la carte") })]));
  }

  /* ---------------- Images ---------------- */
  function quizImg(src) {
    var f = el("figure", { class: "qimg" });
    if (src.indexOf("svg:") === 0) {
      var k = src.slice(4);
      f.innerHTML = k === "gabarit" ? svgGabarit() : '<div class="figsvg">' + (A.SVG[k] || "") + "</div>";
      f.classList.add("svgq");
    } else f.appendChild(el("img", { src: src, alt: "", onClick: function () { lightbox(src); } }));
    return f;
  }
  function lightbox(src, cap) {
    var lb = el("div", { class: "lightbox", onClick: function () { lb.remove(); } }, [
      el("img", { src: src, alt: "" }), cap ? el("p", null, cap) : null, el("button", { class: "lbx", "aria-label": T("Fermer") }, T("×"))
    ]);
    document.body.appendChild(lb);
    function esc_(e) { if (e.key === "Escape") { lb.remove(); document.removeEventListener("keydown", esc_); } }
    document.addEventListener("keydown", esc_);
  }
  document.addEventListener("click", function (e) {
    var im = e.target.closest && e.target.closest(".fig img");
    if (!im) return;
    var cap = im.parentNode.querySelector("figcaption");
    lightbox(im.getAttribute("src"), cap ? cap.textContent : "");
  });

  /* ---------------- Quiz ---------------- */
  function runQuiz(container, questions, onEnd) {
    var qs = questions.map(function (q) {
      var opts = q.a.map(function (t, i) { return { t: t, ok: i === q.c }; });
      return { q: q.q, why: q.why, opts: shuffle(opts), mod: q.mod, img: q.img };
    });
    var i = 0, score = 0, answers = [];
    function show() {
      container.innerHTML = "";
      if (i >= qs.length) return onEnd(score, qs.length, answers);
      var q = qs[i];
      container.appendChild(el("div", { class: "qprog" }, [el("span", null, T("Question ") + (i + 1) + " / " + qs.length), el("div", { class: "bar" }, el("i", { style: "width:" + (i / qs.length * 100) + "%" }))]));
      if (q.img) container.appendChild(quizImg(q.img));
      container.appendChild(el("h2", { class: "qq" }, q.q));
      var box = el("div", { class: "qopts" }), locked = false;
      q.opts.forEach(function (o, k) {
        var b = el("button", { class: "qopt", onClick: function () {
          if (locked) return; locked = true;
          if (o.ok) score++;
          answers.push({ q: q.q, ok: o.ok, mod: q.mod });
          box.querySelectorAll(".qopt").forEach(function (bb, kk) { if (q.opts[kk].ok) bb.classList.add("good"); });
          if (!o.ok) b.classList.add("bad");
          container.appendChild(el("div", { class: "qwhy " + (o.ok ? "ok" : "ko") }, [el("b", null, o.ok ? T("Bonne réponse. ") : T("Pas tout à fait. ")), q.why || ""]));
          container.appendChild(el("button", { class: "btn primary", onClick: function () { i++; show(); } }, i + 1 < qs.length ? T("Question suivante →") : T("Voir le résultat")));
        } }, [el("span", { class: "ql" }, "ABCD"[k]), o.t]);
        box.appendChild(b);
      });
      container.appendChild(box);
    }
    show();
  }
  function vQuiz(mid) {
    var m = M[mid]; if (!m) return go("parcours");
    main.appendChild(el("a", { class: "back", href: "#module/" + mid }, "← " + m.title));
    main.appendChild(header(T("Quiz : ") + m.title, T("Validation à ") + SEUIL + T(" %. Vous pouvez recommencer autant que nécessaire.")));
    var c = el("section", { class: "quiz card", style: "--c:" + m.color });
    main.appendChild(c);
    runQuiz(c, shuffle(m.quiz), function (sc, n) {
      var pct = Math.round(sc / n * 100), ok = pct >= SEUIL;
      if (pct > (S.quiz[mid] || 0)) { S.quiz[mid] = pct; save(KEY.quiz, S.quiz); }
      track("quiz", mid, titreFr(mid), pct);
      renderSideProgress();
      c.appendChild(el("div", { class: "qres" }, [ring(pct, 120, sc + "/" + n),
        el("h2", null, ok ? T("Module validé ✔") : T("Encore un effort")),
        el("p", { class: "muted" }, ok ? T("Vous avez atteint le seuil de ") + SEUIL + " %." : T("Il faut ") + SEUIL + T(" % pour valider. Relisez les leçons et retentez.")),
        el("div", { class: "row" }, [el("a", { class: "btn ghost", href: "#module/" + mid }, T("Revoir le module")),
          el("button", { class: "btn ghost", onClick: function () { route(); } }, T("Recommencer")),
          el("a", { class: "btn primary", href: "#" + (ok ? "parcours" : "module/" + mid) }, ok ? T("Module suivant →") : T("Relire"))])
      ]));
    });
  }

  /* ---------------- Examen ---------------- */
  function vExamen() {
    var p = poste(), gs = globalStat();
    main.appendChild(header(T("Examen du poste"), p.label + T(" · 20 questions tirées de vos ") + gs.total + T(" modules · validation à ") + SEUIL + " %"));
    var c = el("section", { class: "quiz card" }); main.appendChild(c);
    var hist = S.exam.filter(function (e) { return e.poste === S.user.poste; });
    function intro() {
      c.innerHTML = "";
      c.appendChild(el("div", { class: "exintro" }, [icon("medal", "big"),
        el("div", null, [el("h2", null, gs.done === gs.total ? T("Prêt pour l'examen") : T("Modules restants : ") + (gs.total - gs.done)),
          el("p", { class: "muted" }, gs.done === gs.total ? T("Toutes vos questions viennent du tronc commun et de vos modules métier.") :
            T("Vous pouvez tenter l'examen dès maintenant, mais il est conseillé de valider d'abord tous vos modules.")),
          hist.length ? el("p", null, T("Meilleur score : ") + bestExam() + " % (" + hist.length + " tentative" + (hist.length > 1 ? "s" : "") + ")") : null,
          el("button", { class: "btn primary", onClick: start }, T("Commencer l'examen"))])]));
    }
    function start() {
      var pool = [];
      parcours().forEach(function (id) { M[id].quiz.forEach(function (q) { pool.push(Object.assign({ mod: id }, q)); }); });
      // au moins 1 question par module, puis complète au hasard
      var picked = [], byMod = {};
      shuffle(pool).forEach(function (q) { if (!byMod[q.mod]) { byMod[q.mod] = 1; picked.push(q); } });
      var rest = shuffle(pool.filter(function (q) { return picked.indexOf(q) < 0; }));
      picked = shuffle(picked).slice(0, 20); while (picked.length < 20 && rest.length) picked.push(rest.shift());
      runQuiz(c, shuffle(picked), function (sc, n, ans) {
        var pct = Math.round(sc / n * 100), ok = pct >= SEUIL;
        S.exam.push({ poste: S.user.poste, date: Date.now(), score: sc, max: n, pct: pct }); save(KEY.exam, S.exam);
        track("examen", S.user.poste, labelFr(p), pct);
        var wrong = {}; ans.forEach(function (a) { if (!a.ok) wrong[a.mod] = (wrong[a.mod] || 0) + 1; });
        var rev = Object.keys(wrong).map(function (k) { return el("a", { class: "chip", href: "#module/" + k, style: "--c:" + M[k].color }, M[k].title + " (" + wrong[k] + ")"); });
        c.appendChild(el("div", { class: "qres" }, [ring(pct, 130, sc + "/" + n),
          el("h2", null, ok ? T("Examen réussi 🎉") : T("Examen non validé")),
          el("p", { class: "muted" }, ok ? T("Votre attestation est disponible.") : "Seuil : " + SEUIL + T(" %. Révisez les modules ci-dessous puis réessayez.")),
          rev.length ? el("div", { class: "chips" }, [el("small", null, T("À revoir :"))].concat(rev)) : null,
          el("div", { class: "row" }, [el("button", { class: "btn ghost", onClick: intro }, T("Recommencer")),
            ok ? el("a", { class: "btn primary", href: "#attestation" }, T("Mon attestation →")) : null])]));
      });
    }
    intro();
  }

  /* ---------------- Projet ---------------- */
  function vProjet() {
    main.appendChild(header(T("Le projet ") + P.nom, P.titre + T(" · réf. ") + P.ref + " · client : " + P.client));
    var ch = el("section", { class: "chiffres" });
    P.chiffres.forEach(function (c) { ch.appendChild(el("div", { class: "chiffre" }, [el("b", null, c.v), el("span", null, c.l)])); });
    main.appendChild(ch);
    main.appendChild(el("div", { class: "golinks" }, [
      el("a", { class: "golink card", href: "#carte" }, [icon("map"), el("div", null, [el("b", null, T("Carte du projet")), el("span", null, T("Emprise, lignes, zones NO GO, zones de tir par flotte et par semaine, bases. Vous choisissez ce qui s'affiche."))])]),
      el("a", { class: "golink card", href: "#planning" }, [icon("calendar"), el("div", null, [el("b", null, T("Planning par poste")), el("span", null, T("Qui travaille quand, de jour ou de nuit, avec les jalons du projet."))])])
    ]));
    main.appendChild(el("h2", { class: "sec" }, T("Grandes étapes")));
    var fc = el("section", { class: "card pad" }); fc.appendChild(frise()); main.appendChild(fc);
    main.appendChild(el("h2", { class: "sec" }, T("Paramètres d'acquisition")));
    var pa = el("section", { class: T("card pad prose"), html: M.vibro.lessons[1].html }); main.appendChild(pa);
  }

  /* ---------------- Postes ---------------- */
  function vPostes(sel) {
    main.appendChild(header(T("Tous les postes"), T("Découvrez le rôle de chacun : qui fait quoi sur le projet, et quand.")));
    var wrap = el("section", { class: "postes" });
    A.GROUPES.forEach(function (g) {
      wrap.appendChild(el("h2", { class: "sec", style: "color:" + g.color }, g.label));
      var grid = el("div", { class: "pgrid" });
      A.POSTES.filter(function (p) { return p.g === g.id; }).forEach(function (p) {
        var mine = estMonPoste(p.id);
        var card = el("details", { class: "pcard card" + (mine ? " mine" : ""), style: "--c:" + g.color }, [
          el("summary", null, [el("div", null, [el("b", null, p.label), el("small", null, p.shift + " · " + p.effectif)]), mine ? el("span", { class: "chip", style: "--c:" + g.color }, T("Mon poste")) : null]),
          el("p", null, p.mission),
          el("div", { class: "kv" }, [el("span", null, T("Période")), el("b", null, p.periode)]),
          el("div", { class: "chips" }, [el("small", null, T("Modules métier :"))].concat(p.modules.slice(0, 8).map(function (id) { return el("a", { class: "chip", href: "#module/" + id, style: "--c:" + M[id].color }, M[id].title); })).concat(p.modules.length > 8 ? [el("small", null, "+ " + (p.modules.length - 8))] : []))
        ]);
        if (sel === p.id) card.setAttribute("open", "");
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
    });
    main.appendChild(wrap);
    main.appendChild(el("h2", { class: "sec" }, T("Une flotte vibro, la nuit")));
    main.appendChild(el("div", { class: "card pad" }, el("div", { html: svgDispositif() })));
  }

  /* ---------------- Flashcards (Leitner) ---------------- */
  function vCards() {
    main.appendChild(header(T("Flashcards"), T("Le vocabulaire du projet. Retournez la carte, puis dites si vous saviez.")));
    var now = Date.now(), deck = A.GLOSSAIRE.map(function (g, i) { return { i: i, t: g[0], d: g[1], s: S.cards[g[0]] || { box: 1, due: 0 } }; });
    var due = shuffle(deck.filter(function (c) { return c.s.due <= now; }));
    var mastered = deck.filter(function (c) { return c.s.box >= 4; }).length;
    main.appendChild(el("div", { class: "tiles" }, [tile(due.length, T("cartes à revoir"), "cards"), tile(mastered + "/" + deck.length, T("termes maîtrisés"), "check")]));
    var zone = el("section", { class: "fczone" }); main.appendChild(zone);
    var k = 0;
    function show() {
      zone.innerHTML = "";
      if (k >= due.length) { zone.appendChild(el("div", { class: T("card pad center") }, [el("h2", null, T("Session terminée ✔")), el("p", { class: "muted" }, T("Revenez plus tard : les cartes reviennent selon votre maîtrise.")),
        el("button", { class: "btn ghost", onClick: function () { S.cards = {}; save(KEY.cards, S.cards); route(); } }, T("Tout réinitialiser"))])); return; }
      var c = due[k];
      var fc = el("div", { class: "fc", onClick: function () { fc.classList.toggle("flip"); } }, el("div", { class: "fc-in" }, [
        el("div", { class: "fc-f" }, [el("small", null, T("Carte ") + (k + 1) + "/" + due.length + T(" · boîte ") + c.s.box), el("b", null, c.t), el("span", { class: "muted" }, T("toucher pour retourner"))]),
        el("div", { class: "fc-b" }, [el("b", null, c.t), el("p", null, c.d)])
      ]));
      zone.appendChild(fc);
      function grade(ok) {
        var box = ok ? Math.min(5, c.s.box + 1) : 1, delay = [0, 0, 1, 3, 7, 21][box] * 864e5;
        S.cards[c.t] = { box: box, due: ok ? Date.now() + delay : 0 }; save(KEY.cards, S.cards); k++; show();
      }
      zone.appendChild(el("div", { class: "row center" }, [el("button", { class: "btn ghost", onClick: function () { grade(false); } }, T("À revoir")), el("button", { class: "btn primary", onClick: function () { grade(true); } }, T("Je savais ✔"))]));
    }
    show();
  }

  /* ---------------- Glossaire ---------------- */
  function vGlossaire() {
    main.appendChild(header(T("Glossaire"), A.GLOSSAIRE.length + T(" termes du métier et du projet.")));
    var inp = el("input", { class: "search", placeholder: T("Rechercher un terme…") });
    var list = el("dl", { class: "gloss card" });
    function draw() {
      var q = inp.value.trim().toLowerCase(); list.innerHTML = "";
      A.GLOSSAIRE.slice().sort(function (a, b) { return a[0].localeCompare(b[0], "fr"); }).forEach(function (g) {
        if (q && (g[0] + " " + g[1]).toLowerCase().indexOf(q) < 0) return;
        list.appendChild(el("dt", null, g[0])); list.appendChild(el("dd", null, g[1]));
      });
    }
    inp.addEventListener("input", draw); main.appendChild(inp); main.appendChild(list); draw();
  }

  /* ---------------- Contacts ---------------- */
  function vContacts() {
    main.appendChild(header(T("Contacts & urgences"), T("Gardez ces informations à portée de main.")));
    main.appendChild(el("section", { class: T("card pad danger") }, [el("h2", null, "Urgences (Suisse)"), urgences(),
      el("p", { class: "small" }, T("Sécuriser · alerter · secourir, puis prévenir son chef et le HSE. Les consignes MEDEVAC du projet sont données à l'induction."))]));
    main.appendChild(el("section", { class: "card pad" }, [el("h2", null, T("Adresses par rôle")), contactsTable(),
      el("p", { class: "small muted" }, T("Toute communication (hors contractuelle) passe par ces adresses."))]));
    main.appendChild(el("section", { class: "card pad" }, [el("h2", null, T("Hotline publique")), el("p", { class: "big" }, A.CONTACTS.hotline),
      el("p", { class: "muted" }, T("À donner aux riverains et au public : elle est gérée par les permitteurs."))]));
    main.appendChild(el("section", { class: "card pad" }, [el("h2", null, T("Bases")), el("ul", null, P.lieux.map(function (l) { return el("li", null, [el("b", null, l.n), " — " + l.d]); }))]));
  }

  /* ---------------- À retenir ---------------- */
  function vEssentiel(arg) {
    var E = A.ESSENTIEL; if (!E) return vAccueil();
    main.appendChild(header(E.title, E.sub));
    var nav = el("div", { class: "ess-links noprint" });
    E.cards.forEach(function (c) { nav.appendChild(el("button", { class: "btn sm", onClick: function () { document.getElementById(c.id).scrollIntoView({ behavior: "smooth", block: "start" }); }, html: ic(c.icon) + " " + c.title.split(/ ?: /)[0] })); });
    main.appendChild(nav);
    E.cards.forEach(function (c) {
      var body = el("div", { class: "prose ess-body" }); body.innerHTML = c.html;
      var sec = el("section", { class: "card pad ess-card", id: c.id, style: "--c:" + c.color }, [el("h2", null, [icon(c.icon), " " + c.title]), body]);
      main.appendChild(sec); hydrate(body);
    });
    if (arg) setTimeout(function () { var t = document.getElementById(arg); if (t) t.scrollIntoView({ block: "start" }); }, 60);
  }

  /* ---------------- Attestation ---------------- */
  function vAttestation() {
    var p = poste(), gs = globalStat(), be = bestExam(), ok = gs.done === gs.total && be >= SEUIL;
    main.appendChild(header(T("Attestation de formation"), ok ? T("Imprimez-la ou enregistrez-la en PDF et remettez-la à votre responsable.") : T("Disponible une fois tous les modules validés et l'examen réussi."),
      el("button", { class: T("btn primary noprint"), onClick: function () { window.print(); }, html: ic("print") + T(" Imprimer / PDF") })));
    var last = S.exam.filter(function (e) { return e.poste === S.user.poste && e.pct >= SEUIL; }).pop();
    var doc = el("section", { class: "attest card" + (ok ? "" : " draft") }, [
      el("div", { class: "at-head" }, [logo("at-logo"), el("div", null, [el("b", null, "Projet 124030 — BROYE 3D"), el("span", null, P.titre)])]),
      el("h1", null, T("Attestation de formation")),
      el("p", null, [T("Nous attestons que "), el("b", null, S.user.name), T(" a suivi le parcours de formation du poste "), el("b", null, p.label), "."]),
      el("table", { class: "tbl small" }, [el("tr", null, [el("th", null, T("Module")), el("th", null, T("Leçons")), el("th", null, T("Quiz"))])].concat(parcours().map(function (id) {
        var s = modStat(id); return el("tr", null, [el("td", null, M[id].title), el("td", null, s.r + "/" + s.n), el("td", null, s.best ? s.best + " %" : "—")]);
      }))),
      el("p", null, [T("Examen du poste : "), el("b", null, be ? be + " %" : T("non passé")), last ? " (le " + new Date(last.date).toLocaleDateString(A.LOC) + ")" : ""]),
      el("div", { class: "signs" }, [el("div", null, [el("span", null, T("Signature du collaborateur")), el("i")]), el("div", null, [el("span", null, T("Visa du responsable / HSE")), el("i")])]),
      !ok ? el("div", { class: "stamp" }, T("Parcours incomplet")) : null
    ]);
    main.appendChild(doc);
  }

  /* ---------------- Démarrage ---------------- */
  var gd = sessionStorage.getItem("brf_gate");
  if (S.user && poste() && !(gd && JSON.parse(gd).edit === false)) { if (!sessionStorage.getItem("brf_s")) { sessionStorage.setItem("brf_s", "1"); track("connexion"); } mount(); if (gd) gate(true); }
  else gate(false);
  flush();
})();
