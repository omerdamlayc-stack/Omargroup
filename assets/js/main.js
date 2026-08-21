/* OMAR GROUP — istemci etkileşimleri (bağımlılıksız) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.remove('no-js');

  var CFG = window.OG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Giriş (logo) animasyonu: oturum başına bir kez ─────────── */
  try {
    if (reduceMotion || sessionStorage.getItem('og_intro_seen')) {
      doc.classList.add('no-intro');
    } else {
      sessionStorage.setItem('og_intro_seen', '1');
      setTimeout(function () { doc.classList.add('intro-done'); }, 2600);
    }
  } catch (e) {
    doc.classList.add('no-intro');
  }

  /* ── Header kaydırma durumu ─────────────────────────────────── */
  var header = document.querySelector('.site-header');
  var lastScrolled = false;
  function onScroll() {
    var s = window.scrollY > 24;
    if (s !== lastScrolled && header) {
      header.classList.toggle('is-scrolled', s);
      lastScrolled = s;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobil menü ─────────────────────────────────────────────── */
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? (CFG.i18n && CFG.i18n.closeMenu) || 'Kapat' : (CFG.i18n && CFG.i18n.openMenu) || 'Menü');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mobileNav.classList.remove('is-open');
        header.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) toggle.click();
    });
  }

  /* ── Kaydırma ile belirme ───────────────────────────────────── */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in-view');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ── Sayaç animasyonu ───────────────────────────────────────── */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var animate = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (!isFinite(target) || reduceMotion) { el.textContent = el.getAttribute('data-count-text'); return; }
      var suffix = el.getAttribute('data-suffix') || '';
      var t0 = null;
      var dur = 1600;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString(CFG.lang === 'tr' ? 'tr-TR' : 'en-US') + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animate(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(animate);
    }
  }

  /* ── Hafif paralaks (hero atmosferi) ────────────────────────── */
  var pxEls = document.querySelectorAll('[data-parallax]');
  if (pxEls.length && !reduceMotion && window.innerWidth > 720) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        pxEls.forEach(function (el) {
          var f = parseFloat(el.getAttribute('data-parallax')) || 0.15;
          el.style.transform = 'translate3d(0,' + Math.round(y * f) + 'px,0)';
        });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ── Sinerji diyagramı ──────────────────────────────────────── */
  var syn = document.querySelector('.synergy');
  if (syn) {
    var live = document.querySelector('.synergy-live');
    var notes = CFG.synergy || {};
    function setHot(id, on) {
      syn.querySelectorAll('.syn-edge').forEach(function (e) {
        if (e.getAttribute('data-a') === id || e.getAttribute('data-b') === id) e.classList.toggle('is-hot', on);
      });
      syn.querySelectorAll('.syn-spoke').forEach(function (s) {
        if (s.getAttribute('data-for') === id) s.classList.toggle('is-hot', on);
      });
      syn.querySelectorAll('.syn-node').forEach(function (n) {
        var nid = n.getAttribute('data-company');
        var related = nid === id;
        if (!related && on) {
          related = !!syn.querySelector('.syn-edge.is-hot[data-a="' + nid + '"], .syn-edge.is-hot[data-b="' + nid + '"]');
        }
        n.classList.toggle('is-hot', on && related);
      });
      if (live) live.textContent = on && notes[id] ? notes[id] : '';
    }
    syn.querySelectorAll('.syn-node').forEach(function (n) {
      var id = n.getAttribute('data-company');
      n.addEventListener('mouseenter', function () { setHot(id, true); });
      n.addEventListener('mouseleave', function () { setHot(id, false); });
      n.addEventListener('focus', function () { setHot(id, true); });
      n.addEventListener('blur', function () { setHot(id, false); });
      n.addEventListener('click', function () {
        if (CFG.companyUrls && CFG.companyUrls[id]) window.location.href = CFG.companyUrls[id];
      });
      n.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && CFG.companyUrls && CFG.companyUrls[id]) {
          e.preventDefault();
          window.location.href = CFG.companyUrls[id];
        }
      });
    });
  }

  /* ── Proje filtreleri ───────────────────────────────────────── */
  var filterBar = document.querySelector('[data-filters]');
  if (filterBar) {
    var cards = document.querySelectorAll('.project-grid [data-sector]');
    var state = { sector: '*', company: '*', country: '*' };
    var noRes = document.querySelector('[data-no-results]');
    function apply() {
      var visible = 0;
      cards.forEach(function (c) {
        var ok =
          (state.sector === '*' || c.getAttribute('data-sector') === state.sector) &&
          (state.company === '*' || c.getAttribute('data-company') === state.company) &&
          (state.country === '*' || c.getAttribute('data-country') === state.country);
        c.style.display = ok ? '' : 'none';
        if (ok) visible++;
      });
      if (noRes) noRes.style.display = visible === 0 ? '' : 'none';
    }
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      var group = btn.getAttribute('data-group');
      state[group] = btn.getAttribute('data-value');
      filterBar.querySelectorAll('.filter-btn[data-group="' + group + '"]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      apply();
    });
  }

  /* ── Formlar ────────────────────────────────────────────────── */
  document.querySelectorAll('form[data-og-form]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var i18n = CFG.i18n || {};
    function say(msg, state) {
      if (!status) return;
      status.textContent = msg;
      status.setAttribute('data-state', state);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // bal küpü (honeypot) — botlar doldurur, insanlar görmez
      var hp = form.querySelector('.hp-field input');
      if (hp && hp.value) return;
      // zaman tabanlı spam koruması: 3 sn'den hızlı gönderim reddedilir
      var t0 = parseInt(form.getAttribute('data-t0') || '0', 10);
      if (t0 && Date.now() - t0 < 3000) return;

      var email = form.querySelector('input[type="email"]');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        say(i18n.invalidEmail || 'Geçerli bir e-posta girin.', 'err');
        email.focus();
        return;
      }
      var consent = form.querySelector('input[name="kvkk_consent"]');
      if (consent && !consent.checked) {
        say(i18n.consentRequired || 'Açık rıza onayı gereklidir.', 'err');
        consent.focus();
        return;
      }
      var endpoint = CFG.formEndpoint;
      if (!endpoint) {
        say(i18n.endpointMissing || 'Form gönderimi yakında aktif olacak.', 'info');
        return;
      }
      say(i18n.sending || 'Gönderiliyor…', 'info');
      var data = new FormData(form);
      data.delete((CFG.honeypot || 'hp'));
      fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (r.ok) { say(i18n.success || 'Mesajınız alındı.', 'ok'); form.reset(); }
          else throw new Error('http ' + r.status);
        })
        .catch(function () { say(i18n.error || 'Bir sorun oluştu.', 'err'); });
    });
    form.setAttribute('data-t0', String(Date.now()));
  });

  /* ── KVKK uyumlu çerez yönetimi ─────────────────────────────── */
  var COOKIE_KEY = 'og_consent_v1';
  var bar = document.getElementById('cookie-bar');
  function readConsent() {
    try { return JSON.parse(localStorage.getItem(COOKIE_KEY)); } catch (e) { return null; }
  }
  function writeConsent(c) {
    try { localStorage.setItem(COOKIE_KEY, JSON.stringify(c)); } catch (e) {}
  }
  function loadAnalytics() {
    var id = CFG.gaId;
    if (!id || window.__ogGaLoaded) return;
    window.__ogGaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
  }
  function applyConsent(c) {
    if (c && c.analytics) loadAnalytics();
  }
  if (bar) {
    var stored = readConsent();
    if (stored) applyConsent(stored);
    else bar.classList.add('is-visible');

    var prefs = bar.querySelector('.cookie-prefs');
    var analyticsSwitch = bar.querySelector('input[name="consent-analytics"]');
    bar.addEventListener('click', function (e) {
      var act = e.target.closest('[data-cookie]');
      if (!act) return;
      var kind = act.getAttribute('data-cookie');
      if (kind === 'settings') { prefs.classList.toggle('is-open'); return; }
      var c = { necessary: true, analytics: false, ts: Date.now() };
      if (kind === 'accept') c.analytics = true;
      if (kind === 'save') c.analytics = !!(analyticsSwitch && analyticsSwitch.checked);
      writeConsent(c);
      applyConsent(c);
      bar.classList.remove('is-visible');
    });
    document.querySelectorAll('[data-cookie-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cur = readConsent();
        if (analyticsSwitch && cur) analyticsSwitch.checked = !!cur.analytics;
        bar.classList.add('is-visible');
        if (prefs) prefs.classList.add('is-open');
      });
    });
  }

  /* ── Dil tercihi hatırlama ──────────────────────────────────── */
  document.querySelectorAll('.lang-switch a').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('og_lang', a.getAttribute('data-lang')); } catch (e) {}
    });
  });
})();
