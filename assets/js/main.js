/* ============================================================
   OMAR GROUP — Site Motoru
   ------------------------------------------------------------
   data.js (içerik) + i18n.js (dil sözlüğü) üzerinden tüm
   dinamik bileşenleri üretir. Sayfalar yalnızca
   data-mount="..." kancaları taşır.
   ============================================================ */
(function () {
  "use strict";

  var D = window.OMAR || {};
  var DICT = window.OMAR_I18N || {};
  var CFG = D.config || {};

  /* ---------- Yardımcılar ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Dil ---------- */
  var LANG = (function () {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "en" || q === "tr") { localStorage.setItem("omar-lang", q); return q; }
      return localStorage.getItem("omar-lang") === "en" ? "en" : "tr";
    } catch (e) { return "tr"; }
  })();

  function t(key) {
    var e = DICT[key];
    if (!e) return "";
    return e[LANG] || e.tr || "";
  }
  function pick(field) { // {tr,en} alanları için
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[LANG] || field.tr || "";
  }
  function setLang(l) {
    if (l === LANG) return;
    try { localStorage.setItem("omar-lang", l); } catch (e) {}
    location.reload();
  }
  document.documentElement.setAttribute("lang", LANG);

  function applyI18n(root) {
    $$("[data-i18n]", root).forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    $$("[data-i18n-attr]", root).forEach(function (el) {
      // biçim: "placeholder:anahtar;aria-label:anahtar"
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var i = pair.indexOf(":");
        if (i < 1) return;
        var attr = pair.slice(0, i).trim(), key = pair.slice(i + 1).trim();
        var v = t(key);
        if (v) el.setAttribute(attr, v);
      });
    });
  }

  /* ---------- Logo ---------- */
  function markSvg(size, cls) {
    var ticks = "";
    for (var k = 0; k < 7; k++) {
      var a = (-90 + k * (360 / 7)) * Math.PI / 180;
      var x1 = 24 + 14.5 * Math.cos(a), y1 = 24 + 14.5 * Math.sin(a);
      var x2 = 24 + 19 * Math.cos(a), y2 = 24 + 19 * Math.sin(a);
      ticks += '<line x1="' + x1.toFixed(2) + '" y1="' + y1.toFixed(2) + '" x2="' + x2.toFixed(2) + '" y2="' + y2.toFixed(2) + '"/>';
    }
    return '<svg class="' + (cls || "") + '" width="' + size + '" height="' + size + '" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="22.6" stroke="#EDE8DD" stroke-opacity=".55" stroke-width="1"/>' +
      '<g stroke="#C9A96A" stroke-width="1.4" stroke-linecap="round">' + ticks + "</g>" +
      '<circle cx="24" cy="24" r="8.4" stroke="#C9A96A" stroke-width="1.4"/>' +
      "</svg>";
  }
  function brandHtml() {
    return '<a class="brand" href="/" aria-label="OMAR GROUP — ' + t("nav.home") + '">' +
      markSvg(40) +
      '<span class="brand-word"><b>OMAR</b><span>GROUP</span></span>' +
      "</a>";
  }

  /* ---------- Header + mobil menü ---------- */
  var NAV = [
    { key: "nav.corporate", href: "/hakkimizda", id: "corporate", children: [
      { key: "nav.about", href: "/hakkimizda" },
      { key: "nav.history", href: "/tarihce" },
      { key: "nav.management", href: "/yonetim-yaklasimi" },
      { key: "nav.vision", href: "/vizyon-misyon-degerler" },
      { key: "nav.career", href: "/kariyer" },
    ]},
    { key: "nav.companies", href: "/grup-sirketleri", id: "companies" },
    { key: "nav.sectors", href: "/faaliyet-alanlari", id: "sectors" },
    { key: "nav.projects", href: "/projeler", id: "projects" },
    { key: "nav.sustainability", href: "/surdurulebilirlik", id: "sustainability" },
    { key: "nav.news", href: "/haberler", id: "news" },
    { key: "nav.contact", href: "/iletisim", id: "contact" },
  ];

  function renderHeader() {
    var page = document.body.getAttribute("data-page") || "";
    var host = document.createElement("div");

    var nav = NAV.map(function (item) {
      var current = page === item.id ? ' aria-current="page"' : "";
      var cls = page === item.id ? " is-active" : "";
      if (item.children) {
        var drop = item.children.map(function (c) {
          return '<li><a href="' + c.href + '">' + esc(t(c.key)) + "</a></li>";
        }).join("");
        return '<li class="' + cls + '"><a class="nav-link" href="' + item.href + '"' + current + ">" + esc(t(item.key)) +
          '<svg class="nav-caret" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="M1 1l4 4 4-4" stroke="currentColor"/></svg></a>' +
          '<ul class="nav-drop">' + drop + "</ul></li>";
      }
      return '<li><a class="nav-link" href="' + item.href + '"' + current + ">" + esc(t(item.key)) + "</a></li>";
    }).join("");

    var mobilePrimary = NAV.map(function (item) {
      return '<li><a href="' + item.href + '">' + esc(t(item.key)) + "</a></li>";
    }).join("");
    var mobileSub = [
      { key: "nav.about", href: "/hakkimizda" },
      { key: "nav.vision", href: "/vizyon-misyon-degerler" },
      { key: "nav.career", href: "/kariyer" },
      { key: "nav.partnership", href: "/is-birligi" },
      { key: "nav.supplier", href: "/tedarikci-basvurusu" },
    ].map(function (c) { return '<a href="' + c.href + '">' + esc(t(c.key)) + "</a>"; }).join("");

    host.innerHTML =
      '<a class="skip-link" href="#icerik">' + esc(t("common.skip")) + "</a>" +
      '<header class="site-header" id="site-header"><div class="container">' +
        brandHtml() +
        '<nav aria-label="Ana menü"><ul class="main-nav">' + nav + "</ul></nav>" +
        '<div class="header-tools">' +
          '<div class="lang-switch" role="group" aria-label="Dil seçimi">' +
            '<button type="button" data-lang="tr" aria-pressed="' + (LANG === "tr") + '">TR</button>' +
            '<button type="button" data-lang="en" aria-pressed="' + (LANG === "en") + '">EN</button>' +
          "</div>" +
          '<button class="burger" type="button" aria-expanded="false" aria-controls="mobil-menu" aria-label="' + esc(t("nav.menuOpen")) + '">' +
            "<span></span><span></span><span></span></button>" +
        "</div>" +
      "</div></header>" +
      '<div class="mobile-menu" id="mobil-menu"><nav aria-label="Mobil menü"><ul>' + mobilePrimary + "</ul></nav>" +
      '<div class="mm-sub">' + mobileSub + "</div></div>";

    while (host.firstChild) document.body.insertBefore(host.firstChild, document.body.firstChild);

    // Dil düğmeleri
    $$(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });

    // Burger
    var burger = $(".burger");
    burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", t(open ? "nav.menuClose" : "nav.menuOpen"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) burger.click();
    });
    $$(".mobile-menu a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });

    // Kaydırma durumu
    var header = $("#site-header");
    function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 24); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var f = document.createElement("footer");
    f.className = "site-footer";

    var cos = (D.companies || []).map(function (c) {
      return '<li><a href="/sirketler/' + c.slug + '">' + esc(LANG === "en" ? c.nameEn : c.name) + "</a></li>";
    }).join("");

    var quick = [
      { key: "nav.about", href: "/hakkimizda" },
      { key: "nav.sectors", href: "/faaliyet-alanlari" },
      { key: "nav.projects", href: "/projeler" },
      { key: "nav.sustainability", href: "/surdurulebilirlik" },
      { key: "nav.news", href: "/haberler" },
      { key: "nav.career", href: "/kariyer" },
      { key: "nav.supplier", href: "/tedarikci-basvurusu" },
      { key: "nav.partnership", href: "/is-birligi" },
    ].map(function (c) { return '<li><a href="' + c.href + '">' + esc(t(c.key)) + "</a></li>"; }).join("");

    var offices = (D.offices || []).map(function (o) {
      return '<div class="footer-office"><b>' + esc(pick(o.city)) + "</b><span>" +
        esc(pick(o.role)) + " · " + esc(pick(o.country)) + "</span></div>";
    }).join("");

    var contact = "";
    if (CFG.contact && (CFG.contact.email || CFG.contact.phone)) {
      contact = '<div class="footer-contact">' +
        (CFG.contact.phone ? '<a href="tel:' + esc(CFG.contact.phone.replace(/\s/g, "")) + '">' + esc(CFG.contact.phone) + "</a>" : "") +
        (CFG.contact.email ? '<a href="mailto:' + esc(CFG.contact.email) + '">' + esc(CFG.contact.email) + "</a>" : "") +
        "</div>";
    } else {
      contact = '<div class="footer-contact"><span class="chip chip--pending">' + esc(t("footer.contactPending")) + "</span></div>";
    }

    var socialIcons = {
      linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.1h4.56V23H.22zM8.34 8.1h4.37v2.03h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.98-2.42-3.98-2.43 0-2.8 1.9-2.8 3.86V23H8.34z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.9L17.5 3zm-1.1 16.1h1.7L7.1 4.8H5.3l11.1 14.3z"/></svg>',
      youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.5 12 4.5 12 4.5s-7.5 0-9.4.6A3 3 0 0 0 .5 7.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-4.8zM9.6 15.6V8.4L15.8 12z"/></svg>',
    };
    var social = "";
    if (CFG.social) {
      social = Object.keys(socialIcons).map(function (k) {
        var url = CFG.social[k];
        if (!url) return "";
        return '<a href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + socialIcons[k] + "</a>";
      }).join("");
    }

    var year = new Date().getFullYear();
    f.innerHTML =
      '<div class="container"><div class="footer-main">' +
        '<div class="footer-brand">' + markSvg(44) +
          "<p>" + esc(t("footer.about")) + "</p>" +
          (social ? '<div class="social-row">' + social + "</div>" : "") +
        "</div>" +
        '<div class="footer-col"><h4>' + esc(t("footer.companies")) + "</h4><ul>" + cos + "</ul></div>" +
        '<div class="footer-col"><h4>' + esc(t("footer.quick")) + "</h4><ul>" + quick + "</ul></div>" +
        '<div class="footer-col"><h4>' + esc(t("footer.offices")) + "</h4>" + offices + contact + "</div>" +
      "</div></div>" +
      '<div class="container"><div class="footer-bottom">' +
        '<div class="footer-legal">' +
          '<a href="/kvkk">' + esc(t("footer.kvkk")) + "</a>" +
          '<a href="/gizlilik-politikasi">' + esc(t("footer.privacy")) + "</a>" +
          '<a href="/cerez-politikasi">' + esc(t("footer.cookies")) + "</a>" +
          '<a href="/aydinlatma-metni">' + esc(t("footer.disclosure")) + "</a>" +
          '<a href="#" id="cookie-settings-link">' + esc(t("cookie.settingsLink")) + "</a>" +
        "</div>" +
        '<div class="footer-copy">© ' + year + " OMAR GROUP. " + esc(t("footer.rights")) + "</div>" +
      "</div></div>";
    document.body.appendChild(f);

    var csl = $("#cookie-settings-link");
    if (csl) csl.addEventListener("click", function (e) { e.preventDefault(); openCookieBar(true); });
  }

  /* ---------- Açılış perdesi ---------- */
  function introVeil() {
    var skip = REDUCED;
    try { if (sessionStorage.getItem("omar-intro")) skip = true; } catch (e) {}
    if (skip) return;
    try { sessionStorage.setItem("omar-intro", "1"); } catch (e) {}
    var v = document.createElement("div");
    v.className = "intro-veil";
    v.setAttribute("aria-hidden", "true");
    v.innerHTML = markSvg(96, "iv-mark") + '<span class="iv-line"></span>';
    document.body.appendChild(v);
    setTimeout(function () { v.classList.add("is-done"); }, 1500);
    setTimeout(function () { v.remove(); }, 2500);
  }

  /* ---------- Reveal ---------- */
  function initReveal() {
    var els = $$(".rv");
    if (!els.length) return;
    if (REDUCED || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("rv-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("rv-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Sayaçlar ---------- */
  function animateCount(el, target, suffix) {
    if (REDUCED) { el.textContent = target.toLocaleString(LANG === "tr" ? "tr-TR" : "en-GB"); return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.childNodes[0].nodeValue = Math.round(target * eased).toLocaleString(LANG === "tr" ? "tr-TR" : "en-GB");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function mountStats(host) {
    var rows = (D.stats || []).map(function (s) {
      if (s.value == null) {
        return '<div class="stat-row is-pending"><span class="stat-num" aria-label="' + esc(t("common.pending")) + '">—</span>' +
          '<span class="stat-label">' + esc(pick(s.label)) + ' · <span class="faint">' + esc(t("common.pending")) + "</span></span></div>";
      }
      return '<div class="stat-row"><span class="stat-num" data-count="' + s.value + '">0' +
        (s.suffix ? "<sub>" + esc(s.suffix) + "</sub>" : "") + "</span>" +
        '<span class="stat-label">' + esc(pick(s.label)) + "</span></div>";
    }).join("");
    host.innerHTML = '<div class="stats-block">' + rows + "</div>" +
      '<p class="faint" style="font-size:12px;margin-top:16px;font-weight:300">' + esc(t("stats.pendingNote")) + "</p>";

    if ("IntersectionObserver" in window && !REDUCED) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          animateCount(en.target, parseInt(en.target.getAttribute("data-count"), 10));
        });
      }, { threshold: 0.6 });
      $$("[data-count]", host).forEach(function (el) { io.observe(el); });
    } else {
      $$("[data-count]", host).forEach(function (el) {
        el.childNodes[0].nodeValue = parseInt(el.getAttribute("data-count"), 10).toLocaleString();
      });
    }
  }

  /* ---------- Grup şirketleri — editoryal satırlar ---------- */
  function coName(c) { return LANG === "en" ? c.nameEn : c.name; }

  function mountCoRows(host) {
    var html = (D.companies || []).map(function (c, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<article class="co-row" style="--co-accent:' + c.accent + '">' +
        '<span class="co-index" aria-hidden="true">' + n + "</span>" +
        '<div class="co-name-wrap">' +
          '<div class="co-sector">' + esc(pick(c.sector)) + "</div>" +
          '<h3 class="co-name">' + esc(coName(c)) + "</h3>" +
        "</div>" +
        '<p class="co-tag">' + esc(pick(c.tagline)) + "</p>" +
        '<span class="co-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#EDE8DD" stroke-width="1.5"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></span>' +
        '<a class="co-link-cover" href="/sirketler/' + c.slug + '" aria-label="' + esc(coName(c)) + " — " + esc(t("home.cos.visit")) + '"></a>' +
        "</article>";
    }).join("");
    host.innerHTML = '<div class="co-list">' + html + "</div>";

    // Hover atmosferi
    $$(".co-row", host).forEach(function (row, i) {
      var c = D.companies[i];
      var bg = document.createElement("span");
      bg.style.cssText = "position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .7s";
      bg.className = c.atm;
      row.insertBefore(bg, row.firstChild);
      row.addEventListener("mouseenter", function () { bg.style.opacity = ".35"; });
      row.addEventListener("mouseleave", function () { bg.style.opacity = "0"; });
    });
  }

  /* ---------- Grup şirketleri — sinematik paneller (genel sayfa) ---------- */
  function mountCoPanels(host) {
    host.innerHTML = (D.companies || []).map(function (c, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      var fields = (c.fields || []).slice(0, 3).map(function (f) {
        return "<span>" + esc(pick(f)) + "</span>";
      }).join("");
      return '<article class="co-panel rv" style="--co-accent:' + c.accent + '">' +
        '<div class="co-panel-body">' +
          '<div class="co-sector">' + esc(pick(c.sector)) + " · " + n + "</div>" +
          '<h2 class="co-name">' + esc(coName(c)) + "</h2>" +
          '<p class="co-tag" style="display:block;max-width:none">' + esc(pick(c.tagline)) + "</p>" +
          '<p class="co-panel-about">' + esc(pick(c.about)) + "</p>" +
          '<div class="co-panel-fields">' + fields + "</div>" +
          '<div class="co-panel-cta">' +
            '<a class="btn btn--solid" href="/sirketler/' + c.slug + '">' + esc(t("home.cos.visit")) + ' <span class="arr">→</span></a>' +
            (c.website
              ? '<a class="btn btn--bare" href="' + esc(c.website) + '" target="_blank" rel="noopener">' + esc(t("common.website")) + " ↗</a>"
              : '<span class="chip chip--pending">' + esc(t("co.website.pending")) + "</span>") +
          "</div>" +
        "</div>" +
        '<div class="co-panel-media"><span class="atm ' + c.atm + '"></span>' +
          '<span class="co-mark" aria-hidden="true">' + esc((LANG === "en" ? c.nameEn : c.name).split(" ")[0]) + "</span></div>" +
        "</article>";
    }).join("");
  }

  /* ---------- Faaliyet alanları ---------- */
  function mountSectors(host) {
    var html = (D.sectors || []).map(function (s) {
      var cos = (s.companies || []).map(function (slug) {
        var c = (D.companies || []).find(function (x) { return x.slug === slug; });
        if (!c) return "";
        return '<a href="/sirketler/' + c.slug + '">' + esc(coName(c)) + "</a>";
      }).join("");
      return '<article class="sector-card rv">' +
        '<span class="atm ' + s.atm + '" style="position:absolute;inset:0;z-index:-1;opacity:.5" aria-hidden="true"></span>' +
        '<span class="sector-num">' + s.num + "</span>" +
        '<h3 class="sector-title">' + esc(pick(s.title)) + "</h3>" +
        '<p class="sector-desc">' + esc(pick(s.desc)) + "</p>" +
        (cos ? '<div class="sector-cos">' + cos + "</div>" : "") +
        "</article>";
    }).join("");
    host.innerHTML = '<div class="sector-grid">' + html + "</div>";
  }

  /* ---------- Sinerji diyagramı ---------- */
  var CO_SHORT = {
    "omar-ahsap": "AHŞAP", "odak-global": "ODAK", "omar-elektrik": "ELEKTRİK",
    "omar-ajans": "AJANS", "art-kimya": "ART KİMYA", "omar-tradeco": "TRADECO",
    "omart-design": "OMART",
  };

  function mountSynergy(host) {
    var W = 620, C = W / 2, R = 225, NR = 52;
    var cos = D.companies || [];
    var spokes = "", nodes = "";
    cos.forEach(function (c, i) {
      var a = (-90 + i * (360 / cos.length)) * Math.PI / 180;
      var x = C + R * Math.cos(a), y = C + R * Math.sin(a);
      spokes += '<line class="sy-spoke" data-slug="' + c.slug + '" x1="' + C + '" y1="' + C + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>';
      nodes += '<g class="sy-node" data-slug="' + c.slug + '" style="--node-accent:' + c.accent + '" tabindex="0" role="button" ' +
        'aria-label="' + esc(coName(c)) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + NR + '"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="middle">' + esc(CO_SHORT[c.slug] || c.name) + "</text></g>";
    });
    host.innerHTML =
      '<svg class="synergy-svg" viewBox="0 0 ' + W + " " + W + '" role="img" aria-label="OMAR GROUP ekosistem diyagramı">' +
        '<circle class="sy-ring" cx="' + C + '" cy="' + C + '" r="' + R + '"/>' +
        spokes + nodes +
        '<g class="sy-core"><circle cx="' + C + '" cy="' + C + '" r="72"/>' +
        '<text x="' + C + '" y="' + (C - 4) + '" text-anchor="middle">OMAR</text>' +
        '<text x="' + C + '" y="' + (C + 14) + '" text-anchor="middle">GROUP</text></g>' +
      "</svg>";

    var note = $("[data-synergy-note]");
    function show(slug) {
      $$(".sy-node", host).forEach(function (n) { n.classList.toggle("is-on", n.getAttribute("data-slug") === slug); });
      $$(".sy-spoke", host).forEach(function (s) { s.classList.toggle("is-on", s.getAttribute("data-slug") === slug); });
      if (!note) return;
      if (!slug) {
        note.innerHTML = "<b>OMAR GROUP</b><p>" + esc(t("home.syn.coreNote")) + "</p>";
        return;
      }
      var c = cos.find(function (x) { return x.slug === slug; });
      note.innerHTML = "<b>" + esc(coName(c)) + " · " + esc(pick(c.sector)) + "</b>" +
        "<p>" + esc(pick(c.tagline)) + "</p>" +
        '<a class="btn btn--bare" href="/sirketler/' + c.slug + '">' + esc(t("home.cos.visit")) + ' <span class="arr">→</span></a>';
    }
    $$(".sy-node", host).forEach(function (n) {
      var slug = n.getAttribute("data-slug");
      n.addEventListener("mouseenter", function () { show(slug); });
      n.addEventListener("focus", function () { show(slug); });
      n.addEventListener("click", function () { location.href = "/sirketler/" + slug; });
      n.addEventListener("keydown", function (e) { if (e.key === "Enter") location.href = "/sirketler/" + slug; });
    });
    show(null);
  }

  /* ---------- Boş durum ---------- */
  function emptyState(titleKey, bodyKey) {
    return '<div class="empty-state rv">' +
      markSvg(52, "es-mark") +
      "<h3>" + esc(t(titleKey)) + "</h3><p>" + esc(t(bodyKey)) + "</p>" +
      '<span class="chip chip--pending">' + esc(t("common.soon")) + "</span></div>";
  }

  /* ---------- Projeler ---------- */
  function projectCard(p) {
    var c = (D.companies || []).find(function (x) { return x.slug === p.company; });
    var sct = (D.sectors || []).find(function (x) { return x.key === p.sectorKey; });
    return '<a class="project-card rv" href="/proje?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="project-media"><span class="atm ' + (c ? c.atm : "atm--group") + '"></span></div>' +
      '<div class="project-body">' +
        '<div class="project-meta"><span>' + esc(pick(p.location)) + "</span><span>" + esc(p.year || "") + "</span>" +
        (p.draft ? '<span class="chip chip--draft">' + esc(t("common.draft")) + "</span>" : "") + "</div>" +
        '<h3 class="project-title">' + esc(pick(p.title)) + "</h3>" +
        (sct ? '<p class="sector-desc">' + esc(pick(sct.title)) + "</p>" : "") +
        (c ? '<span class="project-co">' + esc(coName(c)) + "</span>" : "") +
      "</div></a>";
  }

  function mountProjects(host) {
    var limit = parseInt(host.getAttribute("data-limit") || "0", 10);
    var withFilters = host.hasAttribute("data-filters");
    var all = D.projects || [];

    if (!all.length) { host.innerHTML = emptyState("empty.projects.title", "empty.projects.body"); return; }

    var state = { sector: "", company: "", country: "" };
    function uniq(fn) {
      var seen = {}; var out = [];
      all.forEach(function (p) { var v = fn(p); if (v && !seen[v]) { seen[v] = 1; out.push(v); } });
      return out;
    }
    function bar(label, values, prop, labelFn) {
      if (values.length < 2) return "";
      var btns = ['<button type="button" data-f="' + prop + '" data-v="" aria-pressed="true">' + esc(t("common.all")) + "</button>"]
        .concat(values.map(function (v) {
          return '<button type="button" data-f="' + prop + '" data-v="' + esc(v) + '" aria-pressed="false">' + esc(labelFn(v)) + "</button>";
        }));
      return '<div class="filter-bar" role="group" aria-label="' + esc(label) + '">' + btns.join("") + "</div>";
    }
    function render() {
      var list = all.filter(function (p) {
        return (!state.sector || p.sectorKey === state.sector) &&
               (!state.company || p.company === state.company) &&
               (!state.country || p.country === state.country);
      });
      if (limit) list = list.slice(0, limit);
      $("[data-project-grid]", host).innerHTML = list.map(projectCard).join("") ||
        '<p class="muted">' + esc(t("common.soon")) + "</p>";
      initReveal();
    }

    var filters = "";
    if (withFilters) {
      filters =
        bar(t("projects.filter.sector"), uniq(function (p) { return p.sectorKey; }), "sector", function (k) {
          var s = D.sectors.find(function (x) { return x.key === k; }); return s ? pick(s.title) : k;
        }) +
        bar(t("projects.filter.company"), uniq(function (p) { return p.company; }), "company", function (k) {
          var c = D.companies.find(function (x) { return x.slug === k; }); return c ? coName(c) : k;
        }) +
        bar(t("projects.filter.country"), uniq(function (p) { return p.country; }), "country", function (k) { return k; });
    }
    host.innerHTML = filters + '<div class="project-grid" data-project-grid></div>';
    $$(".filter-bar button", host).forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f");
        state[f] = b.getAttribute("data-v");
        $$('[data-f="' + f + '"]', host).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        render();
      });
    });
    render();
  }

  function mountProjectDetail(host) {
    var id = new URLSearchParams(location.search).get("id");
    var p = (D.projects || []).find(function (x) { return x.id === id; });
    if (!p) { host.innerHTML = emptyState("empty.projects.title", "empty.projects.body"); return; }
    var c = (D.companies || []).find(function (x) { return x.slug === p.company; });
    var sct = (D.sectors || []).find(function (x) { return x.key === p.sectorKey; });
    document.title = pick(p.title) + " — OMAR GROUP";
    host.innerHTML =
      '<div class="breadcrumbs"><a href="/">' + esc(t("nav.home")) + '</a><span class="sep">/</span>' +
      '<a href="/projeler">' + esc(t("nav.projects")) + '</a><span class="sep">/</span>' +
      "<span aria-current=\"page\">" + esc(pick(p.title)) + "</span></div>" +
      (p.draft ? '<p><span class="chip chip--draft">' + esc(t("common.draft")) + "</span></p>" : "") +
      '<h1 class="display-lg" style="margin:18px 0 26px">' + esc(pick(p.title)) + "</h1>" +
      '<div class="project-meta" style="margin-bottom:34px"><span>' + esc(pick(p.location)) + "</span><span>" + esc(p.year || "") + "</span>" +
      (sct ? "<span>" + esc(pick(sct.title)) + "</span>" : "") +
      (c ? '<span class="gold">' + esc(coName(c)) + "</span>" : "") + "</div>" +
      '<div class="prose"><p class="lead">' + esc(pick(p.summary)) + "</p>" +
      String(pick(p.body) || "").split(/\n\n+/).map(function (par) { return "<p>" + esc(par) + "</p>"; }).join("") +
      "</div>";
  }

  /* ---------- Haberler ---------- */
  function fmtDate(iso) {
    try {
      return new Intl.DateTimeFormat(LANG === "tr" ? "tr-TR" : "en-GB",
        { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T00:00:00"));
    } catch (e) { return iso; }
  }

  function mountNews(host) {
    var limit = parseInt(host.getAttribute("data-limit") || "0", 10);
    var all = (D.news || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    if (!all.length) { host.innerHTML = emptyState("empty.news.title", "empty.news.body"); return; }
    if (limit) all = all.slice(0, limit);
    host.innerHTML = '<div class="news-grid">' + all.map(function (n) {
      return '<a class="news-card rv" href="/haber?id=' + encodeURIComponent(n.id) + '">' +
        '<span class="news-date">' + esc(fmtDate(n.date)) + (n.category ? " · " + esc(pick(n.category)) : "") + "</span>" +
        (n.draft ? '<span class="chip chip--draft">' + esc(t("common.draft")) + "</span>" : "") +
        '<h3 class="news-title">' + esc(pick(n.title)) + "</h3>" +
        '<p class="news-exc">' + esc(pick(n.excerpt)) + "</p>" +
        '<span class="btn btn--bare" style="margin-top:auto">' + esc(t("common.detail")) + ' <span class="arr">→</span></span>' +
        "</a>";
    }).join("") + "</div>";
  }

  function mountNewsDetail(host) {
    var id = new URLSearchParams(location.search).get("id");
    var n = (D.news || []).find(function (x) { return x.id === id; });
    if (!n) { host.innerHTML = emptyState("empty.news.title", "empty.news.body"); return; }
    document.title = pick(n.title) + " — OMAR GROUP";
    host.innerHTML =
      '<div class="breadcrumbs"><a href="/">' + esc(t("nav.home")) + '</a><span class="sep">/</span>' +
      '<a href="/haberler">' + esc(t("nav.news")) + '</a><span class="sep">/</span>' +
      '<span aria-current="page">' + esc(pick(n.title)) + "</span></div>" +
      '<p class="news-date" style="margin:18px 0 10px">' + esc(fmtDate(n.date)) + "</p>" +
      (n.draft ? '<p><span class="chip chip--draft">' + esc(t("common.draft")) + "</span></p>" : "") +
      '<h1 class="display-lg" style="margin:8px 0 34px">' + esc(pick(n.title)) + "</h1>" +
      '<div class="prose">' +
      String(pick(n.body) || pick(n.excerpt) || "").split(/\n\n+/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "</div>";
    // Article schema
    var ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "NewsArticle",
      headline: pick(n.title), datePublished: n.date,
      publisher: { "@type": "Organization", name: "OMAR GROUP" },
    });
    document.head.appendChild(ld);
  }

  /* ---------- Küresel ağ ---------- */
  function mountGlobe(host) {
    var W = 800, H = 480;
    var offices = D.offices || [];
    function px(o) { return { x: o.x / 100 * W, y: o.y / 100 * H }; }

    // Graticule: yatay paraleller + kavisli meridyenler
    var grat = "";
    for (var i = 1; i < 8; i++) {
      var y = H * i / 8;
      grat += '<path class="gl-grat' + (i === 4 ? " gl-grat--bold" : "") + '" d="M40 ' + y.toFixed(0) + " Q " + (W / 2) + " " + (y - 14).toFixed(0) + " " + (W - 40) + " " + y.toFixed(0) + '"/>';
    }
    for (var j = 1; j < 12; j++) {
      var x = 40 + (W - 80) * j / 12;
      var bend = 26 * Math.sin(Math.PI * j / 12);
      grat += '<path class="gl-grat" d="M' + x.toFixed(0) + " 24 Q " + (x + bend).toFixed(0) + " " + (H / 2) + " " + x.toFixed(0) + " " + (H - 24) + '"/>';
    }

    var arcs = "";
    for (var a = 0; a < offices.length; a++) {
      for (var b = a + 1; b < offices.length; b++) {
        var p1 = px(offices[a]), p2 = px(offices[b]);
        var mx = (p1.x + p2.x) / 2, my = Math.min(p1.y, p2.y) - 46;
        arcs += '<path class="gl-arc" d="M' + p1.x.toFixed(0) + " " + p1.y.toFixed(0) + " Q " + mx.toFixed(0) + " " + my.toFixed(0) + " " + p2.x.toFixed(0) + " " + p2.y.toFixed(0) + '"/>';
      }
    }

    var nodes = offices.map(function (o, i) {
      var p = px(o);
      var labelAbove = i % 2 === 0;
      return '<circle class="gl-halo" cx="' + p.x.toFixed(0) + '" cy="' + p.y.toFixed(0) + '" r="10" style="animation-delay:' + (i * 0.9) + 's;transform-origin:' + p.x.toFixed(0) + "px " + p.y.toFixed(0) + 'px"/>' +
        '<circle class="gl-node" cx="' + p.x.toFixed(0) + '" cy="' + p.y.toFixed(0) + '" r="4"/>' +
        '<text class="gl-label" x="' + (p.x + 12).toFixed(0) + '" y="' + (labelAbove ? p.y - 12 : p.y + 22).toFixed(0) + '">' + esc(pick(o.city)) + "</text>";
    }).join("");

    host.innerHTML = '<svg class="globe-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(t("home.global.title")) + '">' +
      grat + arcs + nodes + "</svg>" +
      '<p class="faint" style="font-size:12px;font-weight:300;margin-top:10px">' + esc(t("global.mapNote")) + "</p>";
  }

  function mountOffices(host) {
    host.innerHTML = '<div class="office-list">' + (D.offices || []).map(function (o) {
      var contactNote = (o.address || o.phone || o.email)
        ? esc([o.address, o.phone, o.email].filter(Boolean).join(" · "))
        : '<span class="chip chip--pending" style="margin-top:6px">' + esc(t("footer.contactPending")) + "</span>";
      return '<div class="office-item rv"><div><div class="office-city">' + esc(pick(o.city)) + "</div>" +
        '<div class="faint" style="font-size:13px">' + esc(pick(o.country)) + "</div></div>" +
        '<div class="office-role">' + esc(pick(o.role)) + "</div>" +
        '<div class="office-note">' + contactNote + "</div></div>";
    }).join("") + "</div>";
  }

  /* ---------- Değerler ---------- */
  function mountValues(host) {
    host.innerHTML = '<div class="values-grid">' + (D.values || []).map(function (v, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      var metric = v.metric
        ? '<span class="value-metric gold">' + esc(pick(v.metric)) + "</span>"
        : '<span class="value-metric">' + esc(t("common.pending")) + "</span>";
      return '<div class="value-cell rv"><span class="value-num">' + n + "</span>" +
        '<h3 class="value-name">' + esc(pick(v.name)) + "</h3>" +
        '<p class="value-desc">' + esc(pick(v.desc)) + "</p>" + metric + "</div>";
    }).join("") + "</div>";
  }

  /* ---------- Zaman çizelgesi ---------- */
  function mountTimeline(host) {
    var items = D.timeline || [];
    if (!items.length) { host.innerHTML = emptyState("empty.timeline.title", "empty.timeline.body"); return; }
    host.innerHTML = '<div class="timeline">' + items.map(function (m) {
      return '<div class="tl-item rv"><div class="tl-year">' + esc(m.year) +
        (m.draft ? ' <span class="chip chip--draft">' + esc(t("common.draft")) + "</span>" : "") + "</div>" +
        '<div class="tl-title">' + esc(pick(m.title)) + "</div>" +
        '<p class="tl-body">' + esc(pick(m.body)) + "</p></div>";
    }).join("") + "</div>";
  }

  /* ---------- Yönetim kadrosu ---------- */
  function mountLeaders(host) {
    var leaders = D.leaders || [];
    if (!leaders.length) { host.innerHTML = emptyState("empty.leaders.title", "empty.leaders.body"); return; }
    host.innerHTML = '<div class="grid-3">' + leaders.map(function (l) {
      var c = (D.companies || []).find(function (x) { return x.slug === l.company; });
      return '<div class="value-cell rv" style="border:1px solid var(--line);border-radius:4px">' +
        '<span class="value-num">' + (c ? esc(coName(c)) : "OMAR GROUP") + "</span>" +
        '<h3 class="value-name">' + esc(l.name) + "</h3>" +
        '<p class="gold" style="font:600 11px/1.6 var(--font-body);letter-spacing:.18em;text-transform:uppercase">' + esc(pick(l.role)) + "</p>" +
        (l.bio ? '<p class="value-desc">' + esc(pick(l.bio)) + "</p>" : "") +
        "</div>";
    }).join("") + "</div>";
  }

  /* ---------- Kariyer ---------- */
  function mountJobs(host) {
    var jobs = D.jobs || [];
    if (!jobs.length) { host.innerHTML = emptyState("empty.jobs.title", "empty.jobs.body"); return; }
    host.innerHTML = '<div class="co-list">' + jobs.map(function (j) {
      var c = (D.companies || []).find(function (x) { return x.slug === j.company; });
      return '<article class="co-row"><div class="co-name-wrap">' +
        '<div class="co-sector">' + (c ? esc(coName(c)) : "OMAR GROUP") + "</div>" +
        '<h3 class="co-name" style="font-size:clamp(22px,2.4vw,32px)">' + esc(pick(j.title)) + "</h3></div>" +
        '<p class="co-tag">' + esc(pick(j.location)) + " · " + esc(pick(j.type)) + "</p>" +
        '<span class="co-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#EDE8DD" stroke-width="1.5"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></span>' +
        '<a class="co-link-cover" href="/kariyer#basvuru" aria-label="' + esc(pick(j.title)) + '"></a></article>';
    }).join("") + "</div>";
  }

  /* ---------- Hero rotasyonu ---------- */
  function mountHeroRotator(host) {
    var layers = [
      { atm: "atm--group", label: null },
      { atm: "atm--wood", label: "mobilya-uretim" },
      { atm: "atm--design", label: "mimari-tasarim" },
      { atm: "atm--electric", label: "elektrik-enerji" },
      { atm: "atm--chem-ind", label: "kimya" },
      { atm: "atm--trade", label: "ticaret" },
      { atm: "atm--agency", label: "iletisim" },
    ];
    host.innerHTML = layers.map(function (l, i) {
      return '<div class="hero-layer atm ' + l.atm + (i === 0 ? " is-active" : "") + '" aria-hidden="true"></div>';
    }).join("");

    var lineB = $("[data-hero-sector]");
    if (REDUCED) return;
    var idx = 0;
    setInterval(function () {
      idx = (idx + 1) % layers.length;
      $$(".hero-layer", host).forEach(function (el, i) { el.classList.toggle("is-active", i === idx); });
      if (lineB) {
        var key = layers[idx].label;
        if (!key) { lineB.textContent = "OMAR GROUP"; return; }
        var s = (D.sectors || []).find(function (x) { return x.key === key; });
        lineB.textContent = s ? pick(s.title) : "";
      }
    }, 6000);
  }

  /* ---------- İştirak detay sayfası ---------- */
  function renderCompanyPage(slug) {
    var c = (D.companies || []).find(function (x) { return x.slug === slug; });
    var root = $("[data-mount='company']");
    if (!c || !root) return;
    document.documentElement.style.setProperty("--co-accent", c.accent);

    var others = (D.companies || []).filter(function (x) { return x.slug !== slug; });
    var coProjects = (D.projects || []).filter(function (p) { return p.company === slug; });

    var fields = c.fields.map(function (f, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<div class="spec-item rv"><i>' + n + "</i><div><b>" + esc(pick(f)) + "</b></div></div>";
    }).join("");

    var gallery = "";
    for (var g = 0; g < 3; g++) {
      gallery += '<div class="gallery-ph rv"><span class="atm ' + c.atm + '" style="position:absolute;inset:0;opacity:.6" aria-hidden="true"></span>' +
        "<span>" + esc(t("co.gallery.pending")) + "</span></div>";
    }

    var websiteBtn = c.website
      ? '<a class="btn btn--solid" href="' + esc(c.website) + '" target="_blank" rel="noopener">' + esc(t("common.website")) + ' <span class="arr">↗</span></a>'
      : '<span class="chip chip--pending">' + esc(t("co.website.pending")) + "</span>";

    root.innerHTML =
      /* HERO */
      '<section class="co-hero">' +
        '<div class="co-hero-bg atm ' + c.atm + '" aria-hidden="true"></div>' +
        '<div class="hero-vignette" aria-hidden="true"></div>' +
        '<div class="container">' +
          '<div class="breadcrumbs"><a href="/">' + esc(t("nav.home")) + '</a><span class="sep">/</span>' +
          '<a href="/grup-sirketleri">' + esc(t("nav.companies")) + '</a><span class="sep">/</span>' +
          '<span aria-current="page">' + esc(coName(c)) + "</span></div>" +
          '<div class="co-hero-kicker">' + esc(pick(c.sector)) + "</div>" +
          '<h1 class="display-xl">' + esc(coName(c)) + "</h1>" +
          '<p class="lead">' + esc(pick(c.tagline)) + "</p>" +
        "</div>" +
      "</section>" +
      /* HIZLI GEZİNME */
      '<nav class="co-quicknav" aria-label="' + esc(coName(c)) + '"><div class="container"><ul>' +
        '<li><a href="#marka">' + esc(t("co.nav.about")) + "</a></li>" +
        '<li><a href="#faaliyet">' + esc(t("co.nav.fields")) + "</a></li>" +
        '<li><a href="#kabiliyet">' + esc(t("co.nav.capabilities")) + "</a></li>" +
        '<li><a href="#projeler">' + esc(t("co.nav.projects")) + "</a></li>" +
        '<li><a href="#kalite">' + esc(t("co.nav.quality")) + "</a></li>" +
        '<li><a href="#galeri">' + esc(t("co.nav.gallery")) + "</a></li>" +
        '<li><a href="#iletisim">' + esc(t("co.nav.contact")) + "</a></li>" +
      "</ul></div></nav>" +
      /* MARKA */
      '<section class="section" id="marka"><div class="container"><div class="grid-2">' +
        '<div class="rv"><span class="eyebrow">' + esc(t("co.about.title")) + "</span>" +
        '<h2 class="display-md">' + esc(pick(c.tagline)) + "</h2></div>" +
        '<div class="rv rv-d2"><p class="lead">' + esc(pick(c.about)) + "</p>" +
        '<div style="margin-top:34px">' + websiteBtn + "</div></div>" +
      "</div></div></section>" +
      '<div class="container"><hr class="hairline"></div>' +
      /* FAALİYET ALANLARI */
      '<section class="section" id="faaliyet"><div class="container"><div class="grid-2">' +
        '<div class="rv"><span class="eyebrow">' + esc(t("co.fields.title")) + "</span>" +
        '<h2 class="display-md">' + esc(t("co.fields.title")) + "</h2></div>" +
        '<div class="spec-list rv rv-d1">' + fields + "</div>" +
      "</div></div></section>" +
      /* KABİLİYETLER */
      '<section class="section section--tight" id="kabiliyet"><div class="container">' +
        '<div class="form-shell rv" style="display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:start">' +
          markSvg(44) +
          "<div><h3 class=\"display-sm\" style=\"margin-bottom:14px\">" + esc(t("co.cap.title")) + "</h3>" +
          '<p class="lead" style="font-size:16px">' + esc(pick(c.capabilities)) + "</p>" +
          '<p class="faint" style="margin-top:18px;font-size:13px">' + esc(t("co.markets.pending")) + "</p></div>" +
        "</div>" +
      "</div></section>" +
      /* PROJELER */
      '<section class="section" id="projeler"><div class="container">' +
        '<span class="eyebrow rv">' + esc(t("co.projects.title")) + "</span>" +
        '<h2 class="display-md rv" style="margin-bottom:44px">' + esc(t("co.projects.title")) + "</h2>" +
        (coProjects.length
          ? '<div class="project-grid">' + coProjects.map(projectCard).join("") + "</div>"
          : emptyState("empty.projects.title", "empty.projects.body")) +
      "</div></section>" +
      /* KALİTE */
      '<section class="section section--tight" id="kalite"><div class="container"><div class="grid-2">' +
        '<div class="rv"><span class="eyebrow">' + esc(t("co.quality.title")) + "</span>" +
        '<h2 class="display-md">' + esc(t("co.quality.title")) + "</h2></div>" +
        '<div class="rv rv-d2"><p class="lead" style="font-size:16px">' + esc(t("co.quality.body")) + "</p>" +
        '<p style="margin-top:16px"><span class="chip chip--pending">' + esc(t("common.pending")) + "</span></p></div>" +
      "</div></div></section>" +
      /* GALERİ */
      '<section class="section" id="galeri"><div class="container">' +
        '<span class="eyebrow rv">' + esc(t("co.gallery.title")) + "</span>" +
        '<div class="gallery-grid" style="margin-top:30px">' + gallery + "</div>" +
      "</div></section>" +
      /* İLETİŞİM + DİĞER ŞİRKETLER */
      '<section class="section section--tight" id="iletisim"><div class="container">' +
        '<div class="cta-band" style="border-radius:4px"><div class="container--slim">' +
          '<h2 class="display-md" style="margin-bottom:18px">' + esc(t("co.contact.title")) + "</h2>" +
          "<p>" + esc(t("co.contact.body")) + "</p>" +
          '<div class="btn-row"><a class="btn btn--solid" href="/iletisim">' + esc(t("home.cta.b2")) + "</a>" +
          '<a class="btn btn--ghost" href="/is-birligi">' + esc(t("home.cta.b1")) + "</a></div>" +
        "</div></div>" +
        '<div style="margin-top:64px"><span class="eyebrow">' + esc(t("co.otherCompanies")) + "</span>" +
        '<div class="sector-cos" style="margin-top:18px">' + others.map(function (o) {
          return '<a href="/sirketler/' + o.slug + '" style="--gold:' + o.accent + '">' + esc(coName(o)) + "</a>";
        }).join("") + "</div></div>" +
      "</div></section>";

    // Hızlı gezinme aktif takibi
    var qlinks = $$(".co-quicknav a");
    if ("IntersectionObserver" in window) {
      var secs = qlinks.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            qlinks.forEach(function (a) {
              a.classList.toggle("is-on", a.getAttribute("href") === "#" + en.target.id);
            });
          }
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      secs.forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- Formlar ---------- */
  function initForms() {
    $$("form[data-form]").forEach(function (form) {
      var status = $(".form-status", form);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        // Bal küpü — botlar doldurur
        var hp = form.querySelector('input[name="web_site"]');
        if (hp && hp.value) return;

        var consent = form.querySelector('input[name="consent"]');
        if (consent && !consent.checked) {
          status.className = "form-status is-err";
          status.textContent = t("form.consentRequired");
          return;
        }
        if (!CFG.formEndpoint) {
          status.className = "form-status is-ok";
          status.textContent = t("form.noEndpoint");
          return;
        }
        var btn = form.querySelector('button[type="submit"]');
        var orig = btn.textContent;
        btn.disabled = true; btn.textContent = t("form.sending");
        var data = {};
        new FormData(form).forEach(function (v, k) { if (k !== "web_site") data[k] = v; });
        data._page = location.pathname;
        fetch(CFG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        }).then(function (r) {
          status.className = r.ok ? "form-status is-ok" : "form-status is-err";
          status.textContent = t(r.ok ? "form.ok" : "form.err");
          if (r.ok) form.reset();
        }).catch(function () {
          status.className = "form-status is-err";
          status.textContent = t("form.err");
        }).finally(function () {
          btn.disabled = false; btn.textContent = orig;
        });
      });
    });
  }

  /* ---------- Çerez yönetimi ---------- */
  var COOKIE_KEY = "omar-consent-v1";
  function getConsent() {
    try { return JSON.parse(localStorage.getItem(COOKIE_KEY)); } catch (e) { return null; }
  }
  function saveConsent(analytics) {
    try {
      localStorage.setItem(COOKIE_KEY, JSON.stringify({ necessary: true, analytics: !!analytics, ts: Date.now() }));
    } catch (e) {}
    closeCookieBar();
    if (analytics) loadAnalytics();
  }
  function loadAnalytics() {
    if (!CFG.analyticsId || window.__omarGa) return;
    window.__omarGa = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CFG.analyticsId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", CFG.analyticsId, { anonymize_ip: true });
  }
  var cookieBarEl = null;
  function buildCookieBar() {
    if (cookieBarEl) return cookieBarEl;
    var el = document.createElement("div");
    el.className = "cookie-bar";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", t("cookie.title"));
    el.innerHTML =
      "<h3>" + esc(t("cookie.title")) + "</h3>" +
      "<p>" + esc(t("cookie.body")) + ' <a href="/cerez-politikasi">' + esc(t("footer.cookies")) + "</a></p>" +
      '<div class="cookie-prefs-row" hidden>' +
        '<div class="cookie-pref"><div><b>' + esc(t("cookie.necessary")) + "</b><span>" + esc(t("cookie.necessaryDesc")) + "</span></div>" +
        '<input type="checkbox" checked disabled aria-label="' + esc(t("cookie.necessary")) + '"></div>' +
        '<div class="cookie-pref"><div><b>' + esc(t("cookie.analytics")) + "</b><span>" + esc(t("cookie.analyticsDesc")) + "</span></div>" +
        '<input type="checkbox" id="ck-analytics" aria-label="' + esc(t("cookie.analytics")) + '"></div>' +
      "</div>" +
      '<div class="cookie-actions">' +
        '<button class="btn btn--solid" type="button" data-ck="all">' + esc(t("cookie.acceptAll")) + "</button>" +
        '<button class="btn btn--ghost" type="button" data-ck="necessary">' + esc(t("cookie.rejectAll")) + "</button>" +
        '<button class="btn btn--ghost" type="button" data-ck="prefs">' + esc(t("cookie.prefs")) + "</button>" +
        '<button class="btn btn--solid" type="button" data-ck="save" hidden>' + esc(t("cookie.save")) + "</button>" +
      "</div>";
    document.body.appendChild(el);
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ck]");
      if (!b) return;
      var a = b.getAttribute("data-ck");
      if (a === "all") saveConsent(true);
      else if (a === "necessary") saveConsent(false);
      else if (a === "save") saveConsent($("#ck-analytics", el).checked);
      else if (a === "prefs") {
        $(".cookie-prefs-row", el).hidden = false;
        $('[data-ck="save"]', el).hidden = false;
        $('[data-ck="prefs"]', el).hidden = true;
      }
    });
    cookieBarEl = el;
    return el;
  }
  function openCookieBar(withPrefs) {
    var el = buildCookieBar();
    var existing = getConsent();
    if (withPrefs) {
      $(".cookie-prefs-row", el).hidden = false;
      $('[data-ck="save"]', el).hidden = false;
      $('[data-ck="prefs"]', el).hidden = true;
      if (existing) $("#ck-analytics", el).checked = !!existing.analytics;
    }
    requestAnimationFrame(function () { el.classList.add("is-open"); });
  }
  function closeCookieBar() { if (cookieBarEl) cookieBarEl.classList.remove("is-open"); }
  function initCookies() {
    var c = getConsent();
    if (!c) { setTimeout(function () { openCookieBar(false); }, 1400); }
    else if (c.analytics) loadAnalytics();
  }

  /* ---------- İçerik durumu paneli ---------- */
  function mountContentStatus(host) {
    function row(area, field, state, note) {
      var chip = state
        ? '<span class="chip" style="border-color:rgba(127,184,154,.4);color:var(--ok)">✓</span>'
        : '<span class="chip chip--pending">' + esc(t("common.pending")) + "</span>";
      return "<tr><td>" + esc(area) + "</td><td><code>" + esc(field) + "</code></td><td>" + chip + "</td><td>" + esc(note) + "</td></tr>";
    }
    var rows = "";
    (D.stats || []).forEach(function (s) {
      rows += row("Göstergeler", "stats → " + s.id, s.value != null, pick(s.label));
    });
    rows += row("İletişim", "config.contact.email", !!(CFG.contact && CFG.contact.email), "Footer ve iletişim sayfası");
    rows += row("İletişim", "config.contact.phone", !!(CFG.contact && CFG.contact.phone), "Footer ve iletişim sayfası");
    rows += row("Form", "config.formEndpoint", !!CFG.formEndpoint, "Tüm form gönderimleri");
    rows += row("Analitik", "config.analyticsId", !!CFG.analyticsId, "Çerez onayı sonrası yüklenir");
    rows += row("Alan adı", "config.siteUrl", !!(CFG.siteUrl && CFG.siteUrl.indexOf("vercel.app") === -1), "sitemap.xml + robots.txt ile birlikte");
    (D.offices || []).forEach(function (o) {
      rows += row("Ofisler", "offices → " + pick(o.city), !!(o.address || o.phone || o.email), "Adres / telefon / e-posta");
    });
    rows += row("İçerik", "timeline[]", (D.timeline || []).length > 0, "Tarihçe sayfası kilometre taşları");
    rows += row("İçerik", "projects[]", (D.projects || []).length > 0, "Proje portföyü");
    rows += row("İçerik", "news[]", (D.news || []).length > 0, "Haber akışı");
    rows += row("İçerik", "jobs[]", (D.jobs || []).length > 0, "Açık pozisyonlar");
    (D.companies || []).forEach(function (c) {
      rows += row("İştirakler", "companies → " + c.slug + ".website", !!c.website, "Bağımsız web sitesi bağlantısı");
    });
    (D.values || []).forEach(function (v) {
      rows += row("Değerler", "values → " + pick(v.name) + ".metric", !!v.metric, "Ölçülebilir hedef / veri");
    });
    var social = CFG.social || {};
    ["linkedin", "instagram", "x", "youtube"].forEach(function (k) {
      rows += row("Sosyal medya", "config.social." + k, !!social[k], "Footer sosyal bağlantısı");
    });
    host.innerHTML = '<table class="panel-table"><thead><tr><th>Alan</th><th>data.js anahtarı</th><th>Durum</th><th>Not</th></tr></thead><tbody>' + rows + "</tbody></table>";
  }

  /* ---------- Mount haritası ---------- */
  var MOUNTS = {
    "hero-rotator": mountHeroRotator,
    "stats": mountStats,
    "co-rows": mountCoRows,
    "co-panels": mountCoPanels,
    "sectors": mountSectors,
    "synergy": mountSynergy,
    "projects": mountProjects,
    "project-detail": mountProjectDetail,
    "news": mountNews,
    "news-detail": mountNewsDetail,
    "globe": mountGlobe,
    "offices": mountOffices,
    "values": mountValues,
    "timeline": mountTimeline,
    "leaders": mountLeaders,
    "jobs": mountJobs,
    "content-status": mountContentStatus,
  };

  /* ---------- Başlat ---------- */
  function init() {
    renderHeader();
    renderFooter();
    applyI18n(document);

    var coSlug = document.body.getAttribute("data-company");
    if (coSlug) renderCompanyPage(coSlug);

    $$("[data-mount]").forEach(function (el) {
      var fn = MOUNTS[el.getAttribute("data-mount")];
      if (fn) fn(el);
    });

    initForms();
    initReveal();
    initCookies();
    introVeil();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
