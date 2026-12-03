/* ============================================================================
   LILÌ — APP.JS
   Legge window.LILI (data.js) e costruisce il sito. Nessuna dipendenza.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.LILI;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  }); };

  /* ---------- Helpers contatto ---------- */
  var waNumber = (D.contatti.whatsapp || "").replace(/[^\d]/g, "");
  var telNumber = (D.contatti.telefono || "").replace(/[^\d+]/g, "");
  function waLink(text) {
    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text || D.prenota.messaggioBase);
  }
  function telLink() { return "tel:" + telNumber; }

  /* ---------- Orari: aperto/chiuso ---------- */
  function toMin(hhmm) {
    var p = String(hhmm).split(":"); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0);
  }
  function isOpenNow(now) {
    var serv = D.orari.servizio || {};
    var day = now.getDay();
    var cur = now.getHours() * 60 + now.getMinutes();
    var i, o, c;
    var today = serv[day] || [];
    for (i = 0; i < today.length; i++) {
      o = toMin(today[i][0]); c = toMin(today[i][1]);
      if (cur >= o && cur < Math.min(c, 1440)) return true;
    }
    // intervalli di ieri che superano la mezzanotte (chiusura > 24:00)
    var prev = serv[(day + 6) % 7] || [];
    for (i = 0; i < prev.length; i++) {
      c = toMin(prev[i][1]);
      if (c > 1440 && cur < (c - 1440)) return true;
    }
    return false;
  }
  function statusBadge() {
    var open = isOpenNow(new Date());
    var cls = open ? "status status--open" : "status status--closed";
    var txt = open ? "Aperto ora" : "Chiuso ora";
    var sub = open ? "" : "<small>&nbsp;· " + esc(D.orari.frontOfficeTesto.replace("Front office: ", "")) + "</small>";
    return '<span class="' + cls + '"><span class="dot"></span>' + txt + sub + "</span>";
  }

  /* ---------- NAV ---------- */
  function buildNav() {
    var links = $("#navLinks");
    var items = [];
    D.sezioni.forEach(function (s) { items.push({ href: "#" + s.id, label: s.nav || s.titolo }); });
    if (D.video && D.video.items && D.video.items.length) items.push({ href: "#video", label: D.video.nav || "Video" });
    items.push({ href: "#about", label: "Chi siamo" });
    items.push({ href: "#prenota", label: "Prenota" });
    items.push({ href: "#contatti", label: "Contatti" });
    items.forEach(function (it) {
      var a = el("a", null, esc(it.label));
      a.href = it.href;
      links.appendChild(a);
    });
    var toggle = $("#navToggle");
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    var nav = $("#nav");
    window.addEventListener("scroll", function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
    }, { passive: true });
  }

  /* ---------- HERO ---------- */
  function buildHero() {
    // sfondo video (se impostato in data.js e il file esiste)
    var hv = $("#heroVideo");
    if (hv && D.hero.video) {
      if (D.hero.videoPoster) hv.setAttribute("poster", D.hero.videoPoster);
      hv.src = D.hero.video;
      hv.addEventListener("loadeddata", function () { hv.hidden = false; });
      hv.addEventListener("error", function () { hv.hidden = true; }); // fallback = gradiente
      var pl = hv.play(); if (pl && pl.catch) pl.catch(function () {});
    }
    $("#heroOcchiello").textContent = D.hero.occhiello;
    $("#heroTitle").textContent = D.brand.nome;
    $("#heroClaim").textContent = D.hero.claim;
    $("#heroDesc").textContent = D.hero.descrizione;
    $("#heroStatus").innerHTML = statusBadge();
    $("#heroCall").href = telLink();
    $("#heroWa").href = "#prenota";
  }

  /* ---------- SEZIONI (liste) ---------- */
  function tagHtml(tags) {
    if (!tags || !tags.length) return "";
    return '<div class="tags">' + tags.map(function (t) {
      var cls = /signature/i.test(t) ? "tag tag--signature" : "tag";
      return '<span class="' + cls + '">' + esc(t) + "</span>";
    }).join("") + "</div>";
  }
  function cardHtml(it) {
    var price = it.prezzo ? '<span class="card__price">' + esc(it.prezzo) + "</span>" : "";
    return '<article class="card">' +
      '<div class="card__top"><h3 class="card__name">' + esc(it.nome) + "</h3>" + price + "</div>" +
      (it.descrizione ? '<p class="card__desc">' + esc(it.descrizione) + "</p>" : "") +
      tagHtml(it.tags) +
      "</article>";
  }
  function buildSections() {
    var wrap = $("#sections");

    // sotto-nav a pillole per le liste
    var subnav = el("nav", "subnav");
    subnav.setAttribute("aria-label", "Sezioni");
    D.sezioni.forEach(function (s, idx) {
      var a = el("a", idx === 0 ? "is-active" : null, esc(s.nav || s.titolo));
      a.href = "#" + s.id;
      subnav.appendChild(a);
    });
    wrap.appendChild(subnav);

    D.sezioni.forEach(function (s) {
      var sec = el("section", "section menu-section section--" + s.id);
      sec.id = s.id;
      var head = el("div", "menu-section__head reveal");
      head.innerHTML =
        (s.sottotitolo ? '<p class="menu-section__sub">' + esc(s.sottotitolo) + "</p>" : "") +
        '<h2 class="menu-section__title">' + esc(s.titolo) + "</h2>";
      sec.appendChild(head);
      var list = el("div", "list");
      list.innerHTML = s.items.map(cardHtml).join("");
      sec.appendChild(list);
      wrap.appendChild(sec);
    });
  }

  /* ---------- VIDEO (sezioni dedicate) ---------- */
  function buildVideos() {
    var wrap = $("#videoSections");
    if (!wrap || !D.video || !D.video.items || !D.video.items.length) return;
    var intro = el("section", "section video-intro");
    intro.id = "video";
    intro.innerHTML =
      '<div class="section__head reveal">' +
      (D.video.eyebrow ? '<p class="section__eyebrow">' + esc(D.video.eyebrow) + "</p>" : "") +
      '<h2 class="section__title">' + esc(D.video.titolo) + "</h2>" +
      (D.video.sottotitolo ? '<p class="section__subtitle">' + esc(D.video.sottotitolo) + "</p>" : "") +
      "</div>";
    wrap.appendChild(intro);
    D.video.items.forEach(function (v, i) {
      var sec = el("section", "vsection reveal" + (i % 2 ? " vsection--rev" : ""));
      sec.innerHTML =
        '<div class="vsection__head">' +
          '<h3 class="vsection__title">' + esc(v.titolo) + "</h3>" +
          (v.descrizione ? '<p class="vsection__desc">' + esc(v.descrizione) + "</p>" : "") +
        "</div>" +
        '<div class="vsection__media">' +
          '<video class="vsection__video" autoplay muted loop playsinline preload="metadata" poster="' + esc(v.poster) + '">' +
            '<source src="' + esc(v.file) + '" type="video/mp4">' +
          "</video>" +
        "</div>";
      wrap.appendChild(sec);
    });

    // autoplay muto in loop, senza controlli: parte quando il video è in vista,
    // si mette in pausa quando esce (leggerezza + nessun tasto play).
    var vids = wrap.querySelectorAll(".vsection__video");
    vids.forEach(function (vd) { vd.muted = true; vd.setAttribute("muted", ""); });
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); }
          else { e.target.pause(); }
        });
      }, { threshold: 0.35 });
      vids.forEach(function (vd) { vio.observe(vd); });
    } else {
      vids.forEach(function (vd) { var p = vd.play(); if (p && p.catch) p.catch(function () {}); });
    }
  }

  /* ---------- GALLERIA ---------- */
  function buildGallery() {
    var g = $("#gallery");
    g.innerHTML = D.galleria.map(function (it) {
      if (it.img) {
        return '<figure class="gtile"><img src="' + esc(it.img) + '" width="720" height="1280" loading="lazy" alt="' + esc(it.titolo) + ' — Lilì">' +
          '<figcaption class="gtile__label">' + esc(it.titolo) + "</figcaption></figure>";
      }
      return '<figure class="gtile gtile--ph"><figcaption class="gtile__label">' + esc(it.titolo) + "</figcaption></figure>";
    }).join("");
  }

  /* ---------- ABOUT ---------- */
  function buildAbout() {
    $("#aboutTitle").textContent = D.about.titolo;
    $("#aboutParas").innerHTML = D.about.paragrafi.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("#aboutNumbers").innerHTML = D.about.numeri.map(function (n) {
      return '<div class="statbox"><div class="statbox__v">' + esc(n.valore) + '</div><div class="statbox__l">' + esc(n.etichetta) + "</div></div>";
    }).join("");
  }

  /* ---------- PRENOTA ---------- */
  var prenotaState = { tipo: D.prenota.tipiEvento[0] };
  function composeMsg() {
    var persone = ($("#pPersone").value || "").trim();
    var data = ($("#pData").value || "").trim();
    var dataFmt = data ? data.split("-").reverse().join("/") : "da definire";
    return D.prenota.messaggioTemplate
      .replace("{tipo}", prenotaState.tipo)
      .replace("{persone}", persone || "da definire")
      .replace("{data}", dataFmt);
  }
  function buildPrenota() {
    $("#prenotaTitle").textContent = D.prenota.titolo;
    $("#prenotaSub").textContent = D.prenota.sottotitolo;
    var chips = $("#chipsTipo");
    chips.innerHTML = D.prenota.tipiEvento.map(function (t, i) {
      return '<button type="button" class="chip' + (i === 0 ? " is-on" : "") + '" data-tipo="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");
    chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      chips.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-on"); });
      b.classList.add("is-on");
      prenotaState.tipo = b.getAttribute("data-tipo");
    });
    // data minima = oggi
    var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    $("#pData").min = today.toISOString().slice(0, 10);

    var btn = $("#prenotaWa");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var url = waLink(composeMsg());
      window.open(url, "_blank", "noopener");
      var c = $("#prenotaConferma");
      c.textContent = D.prenota.confermaTesto;
      c.hidden = false;
    });
  }

  /* ---------- CONTATTI ---------- */
  function ico(path) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'; }
  var ICONS = {
    pin: "M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z",
    phone: "M6.62 10.79a15.53 15.53 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.24 1.02l-2.21 2.21z",
    clock: "M12 2a10 10 0 100 20 10 10 0 000-20zm1 10V7h-2v6l5 3 1-1.7-4-2.3z",
    mail: "M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5z",
    ig: "M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.37 1.06.42 2.23.06 1.27.07 1.65.07 4.87s0 3.6-.07 4.9c-.05 1.16-.25 1.8-.42 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.17-1.06.37-2.23.42-1.27.06-1.65.07-4.87.07s-3.6 0-4.9-.07c-1.16-.05-1.8-.25-2.22-.42a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.17-.42-.37-1.06-.42-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.16.25-1.8.42-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1.06-.37 2.23-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-.9.04-1.38.2-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.33-.28.81-.32 1.71C3.4 8.48 3.4 8.85 3.4 12s0 3.52.07 4.76c.04.9.2 1.38.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.33.12.81.28 1.71.32 1.24.06 1.61.07 4.76.07s3.52 0 4.76-.07c.9-.04 1.38-.2 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.33.28-.81.32-1.71.06-1.24.07-1.61.07-4.76s0-3.52-.07-4.76c-.04-.9-.2-1.38-.32-1.71a2.85 2.85 0 00-.69-1.06 2.85 2.85 0 00-1.06-.69c-.33-.12-.81-.28-1.71-.32-1.24-.06-1.61-.07-4.76-.07zm0 3.06A4.94 4.94 0 1012 17a4.94 4.94 0 000-9.88zm0 8.14A3.2 3.2 0 1112 8.6a3.2 3.2 0 010 6.4zm6.3-8.34a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z",
    fb: "M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z"
  };
  function buildContatti() {
    $("#contattiStatus").innerHTML = statusBadge();
    var c = D.contatti;
    var rows = [];
    rows.push('<li>' + ico(ICONS.pin) + '<span><span class="lbl">Indirizzo</span>' +
      '<a class="val" target="_blank" rel="noopener" href="https://www.google.com/maps?q=' +
      encodeURIComponent(c.mapsQuery) + '">' + esc(c.indirizzo + ", " + c.cap + " " + c.comune) + "</a></span></li>");
    rows.push('<li>' + ico(ICONS.phone) + '<span><span class="lbl">Telefono</span>' +
      '<a class="val" href="' + telLink() + '">' + esc(c.telefono) + "</a></span></li>");
    rows.push('<li>' + ico(ICONS.clock) + '<span><span class="lbl">Orari</span>' +
      '<span class="val">' + esc(D.orari.frontOfficeTesto) + "</span>" +
      '<span style="display:block;color:var(--ink-soft);font-size:.86rem">' + esc(D.orari.noteChiuso) + "</span></span></li>");
    if (c.email) rows.push('<li>' + ico(ICONS.mail) + '<span><span class="lbl">Email</span>' +
      '<a class="val" href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></span></li>");
    $("#contattiList").innerHTML = rows.join("");

    var soc = [];
    if (c.instagram) soc.push('<a target="_blank" rel="noopener" href="' + esc(c.instagram) + '">' + ico(ICONS.ig) + "Instagram</a>");
    if (c.facebook) soc.push('<a target="_blank" rel="noopener" href="' + esc(c.facebook) + '">' + ico(ICONS.fb) + "Facebook</a>");
    soc.push('<a target="_blank" rel="noopener" href="' + waLink(D.prenota.messaggioBase) + '">' + ico("M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24z") + "WhatsApp</a>");
    $("#contattiSocials").innerHTML = soc.join("");

    $("#map").src = "https://www.google.com/maps?q=" + encodeURIComponent(c.mapsQuery) + "&output=embed";
  }

  /* ---------- FOOTER ---------- */
  function buildFooter() {
    $("#footerName").textContent = D.brand.nomeEsteso || D.brand.nome;
    $("#footerAddr").textContent = D.contatti.indirizzo + ", " + D.contatti.cap + " " + D.contatti.comune;
    $("#footerCredit").innerHTML = esc(D.credit.testo).replace(
      "SCINTILLA.DIGITAL.WEB",
      '<a target="_blank" rel="noopener" href="' + esc(D.credit.instagram) + '">SCINTILLA.DIGITAL.WEB</a>'
    );
  }

  /* ---------- CTA globali ---------- */
  function wireGlobalCta() {
    $("#stickCall").href = telLink();
    $("#waFloat").href = waLink(D.prenota.messaggioBase);
  }

  /* ---------- JSON-LD (SEO) ---------- */
  function buildSchema() {
    var c = D.contatti;
    var giorni = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var ohs = [];
    Object.keys(D.orari.servizio).forEach(function (k) {
      (D.orari.servizio[k] || []).forEach(function (iv) {
        var open = iv[0];
        var cl = toMin(iv[1]);
        var close = cl > 1440 ? (("0" + Math.floor((cl - 1440) / 60)).slice(-2) + ":" + ("0" + ((cl - 1440) % 60)).slice(-2)) : iv[1];
        ohs.push({ "@type": "OpeningHoursSpecification", "dayOfWeek": giorni[k], "opens": open, "closes": close });
      });
    });
    var offers = [];
    D.sezioni.forEach(function (s) {
      s.items.forEach(function (it) {
        offers.push({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": it.nome, "description": it.descrizione } });
      });
    });
    var schema = {
      "@context": "https://schema.org",
      "@type": ["Restaurant", "NightClub"],
      "name": D.brand.nomeEsteso || D.brand.nome,
      "alternateName": D.brand.nome + " — " + D.brand.identita,
      "description": D.seo.descrizione,
      "slogan": D.brand.payoff,
      "image": D.seo.urlSito + "assets/og-image.jpg",
      "url": D.seo.urlSito,
      "telephone": c.telefono,
      "priceRange": D.brand.fasciaPrezzo,
      "servesCuisine": D.seo.cucina,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": c.indirizzo,
        "postalCode": c.cap,
        "addressLocality": "Sant'Antimo",
        "addressRegion": "NA",
        "addressCountry": "IT"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": c.geo.lat, "longitude": c.geo.lng },
      "openingHoursSpecification": ohs,
      "areaServed": D.brand.areaServita,
      "sameAs": [c.instagram, c.facebook].filter(Boolean),
      "makesOffer": offers
    };
    $("#jsonld").textContent = JSON.stringify(schema);
  }

  /* ---------- Reveal + scrollspy ---------- */
  function wireReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal,.card,.gtile,.statbox").forEach(function (n) { n.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal,.card,.gtile,.statbox").forEach(function (n) { io.observe(n); });
  }
  function wireSubnavSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".subnav a"));
    if (!links.length) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var secs = D.sezioni.map(function (s) { return document.getElementById(s.id); }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("is-active"); });
          if (map[e.target.id]) map[e.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- SEO testa pagina da data.js ---------- */
  function applyHeadSeo() {
    if (D.seo.titolo) document.title = D.seo.titolo;
    var md = document.querySelector('meta[name="description"]');
    if (md && D.seo.descrizione) md.setAttribute("content", D.seo.descrizione);
  }

  /* ---------- INIT ---------- */
  function init() {
    applyHeadSeo();
    buildNav();
    buildHero();
    buildSections();
    buildVideos();
    buildGallery();
    buildAbout();
    buildPrenota();
    buildContatti();
    buildFooter();
    wireGlobalCta();
    buildSchema();
    wireReveal();
    wireSubnavSpy();
    // aggiorna il badge aperto/chiuso ogni minuto
    setInterval(function () {
      var b = statusBadge();
      if ($("#heroStatus")) $("#heroStatus").innerHTML = b;
      if ($("#contattiStatus")) $("#contattiStatus").innerHTML = b;
    }, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
