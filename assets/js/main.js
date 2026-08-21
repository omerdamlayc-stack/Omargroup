/* OMAR GROUP — istemci etkileşimleri
   Kapsam: üst menü, mobil menü, açılır menü, reveal animasyonları, sayaçlar,
   hero görsel rotasyonu, sinerji diyagramı, proje filtreleri, formlar (spam korumalı),
   KVKK uyumlu çerez onayı ve koşullu analitik yükleme. */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = doc.body.getAttribute('data-lang') || 'tr';

  /* ---------- Açılış perdesi temizliği ---------- */
  var veil = doc.querySelector('[data-intro]');
  if (veil) setTimeout(function () { veil.remove(); }, reduceMotion ? 0 : 2400);

  /* ---------- Üst menü: kaydırma durumu ---------- */
  var header = doc.querySelector('[data-header]');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-solid', y > 40);
      // Aşağı hızlı kaydırmada gizle, yukarıda göster
      if (y > 480 && y > lastY + 6) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 480) header.classList.remove('is-hidden');
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobil menü ---------- */
  var navToggle = doc.querySelector('[data-nav-toggle]');
  var nav = doc.querySelector('[data-nav]');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      doc.body.classList.toggle('nav-locked', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        doc.body.classList.remove('nav-locked');
      }
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        doc.body.classList.remove('nav-locked');
        navToggle.focus();
      }
    });
  }

  /* ---------- Açılır menü (Kurumsal) ---------- */
  doc.querySelectorAll('[data-drop]').forEach(function (item) {
    var btn = item.querySelector('.nav__drop-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    doc.addEventListener('click', function (e) {
      if (!item.contains(e.target)) {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  });

  /* ---------- Reveal animasyonları ---------- */
  var revealEls = doc.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Sayaçlar ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (!isFinite(target) || reduceMotion) { el.textContent = String(target); return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = doc.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Hero görsel rotasyonu ---------- */
  var heroArts = doc.querySelectorAll('[data-hero-art]');
  if (heroArts.length > 1 && !reduceMotion) {
    var current = 0;
    setInterval(function () {
      if (doc.hidden) return;
      heroArts[current].classList.remove('is-active');
      current = (current + 1) % heroArts.length;
      heroArts[current].classList.add('is-active');
    }, 7000);
  }

  /* ---------- Hafif paralaks (hero) ---------- */
  var heroBg = doc.querySelector('.hero__bg');
  if (heroBg && !reduceMotion) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < window.innerHeight) heroBg.style.transform = 'translateY(' + y * 0.18 + 'px)';
    }, { passive: true });
  }

  /* ---------- Sinerji diyagramı ---------- */
  var synData = doc.querySelector('[data-synergy-data]');
  var synInfo = doc.querySelector('[data-synergy-info]');
  if (synData && synInfo) {
    var data = {};
    try { data = JSON.parse(synData.content ? synData.content.textContent : synData.textContent); } catch (e) {}
    var hint = synInfo.innerHTML;
    var exploreLabel = lang === 'tr' ? 'Şirketi İncele' : 'Explore the Company';
    function showCo(id) {
      var d = data[id];
      if (!d) return;
      doc.querySelectorAll('.syn-line').forEach(function (l) {
        l.classList.toggle('is-hot', l.getAttribute('data-co') === id);
      });
      doc.querySelectorAll('.syn-node').forEach(function (nd) {
        nd.classList.toggle('is-active', nd.getAttribute('data-co') === id);
      });
      synInfo.style.borderLeftColor = d.accent;
      synInfo.innerHTML =
        '<span class="syn-sector">' + d.sector + '</span>' +
        '<h3>' + d.name + '</h3>' +
        '<p>' + d.promise + '</p>' +
        '<a class="link-arrow" href="' + d.href + '">' + exploreLabel +
        ' <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';
    }
    doc.querySelectorAll('.syn-node').forEach(function (node) {
      var id = node.getAttribute('data-co');
      node.addEventListener('mouseenter', function () { showCo(id); });
      node.addEventListener('focus', function () { showCo(id); });
      node.addEventListener('click', function () { showCo(id); });
      node.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showCo(id); }
      });
    });
  }

  /* ---------- Proje filtreleri ---------- */
  var filterWrap = doc.querySelector('[data-filters]');
  if (filterWrap) {
    var active = { sector: '', company: '', country: '' };
    var cards = doc.querySelectorAll('[data-filter-list] > *');
    var emptyMsg = doc.querySelector('[data-filters-empty]');
    filterWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      var group = btn.getAttribute('data-filter');
      active[group] = btn.getAttribute('data-value');
      filterWrap.querySelectorAll('[data-filter="' + group + '"]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      var visible = 0;
      cards.forEach(function (card) {
        var ok = (!active.sector || card.getAttribute('data-sector') === active.sector) &&
                 (!active.company || card.getAttribute('data-company') === active.company) &&
                 (!active.country || card.getAttribute('data-country') === active.country);
        card.hidden = !ok;
        if (ok) visible++;
      });
      if (emptyMsg) emptyMsg.hidden = visible > 0;
    });
  }

  /* ---------- Formlar (dürüst durum + spam koruması) ---------- */
  var FORM_MSG = {
    required: { tr: 'Bu alan zorunludur.', en: 'This field is required.' },
    email: { tr: 'Geçerli bir e-posta adresi girin.', en: 'Enter a valid email address.' },
    sending: { tr: 'Gönderiliyor…', en: 'Sending…' },
    success: { tr: 'Mesajınız alındı. En kısa sürede dönüş yapacağız.', en: 'Your message has been received. We will get back to you shortly.' },
    error: { tr: 'Gönderim sırasında bir sorun oluştu. Lütfen daha sonra tekrar deneyin.', en: 'Something went wrong while sending. Please try again later.' },
    notConfigured: {
      tr: 'Form gönderimi yakında etkinleştirilecektir. Bu sırada başvurunuzu iletişim sayfasındaki kanallar üzerinden iletebilirsiniz.',
      en: 'Form submission will be enabled shortly. In the meantime, please use the channels on the contact page.'
    }
  };
  var endpoint = doc.body.getAttribute('data-form-endpoint') || '';
  doc.querySelectorAll('form[data-form]').forEach(function (form) {
    var ts = form.querySelector('input[name="_ts"]');
    if (ts) ts.value = String(Date.now());
    var status = form.querySelector('.form__status');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Doğrulama
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var bad = input.type === 'checkbox' ? !input.checked : !input.value.trim();
        if (!bad && input.type === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
        input.setAttribute('aria-invalid', String(bad));
        if (bad && valid) { input.focus(); valid = false; }
        else if (bad) valid = false;
      });
      if (!valid) return;

      // Spam koruması: bal küpü + minimum süre (3 sn)
      var hp = form.querySelector('input[name="website"]');
      var elapsed = ts ? Date.now() - Number(ts.value) : 99999;
      if ((hp && hp.value) || elapsed < 3000) {
        setStatus('success'); form.reset(); return; // Botlara sessiz "başarı"
      }

      if (!endpoint) { setStatus('notConfigured'); return; }

      setStatus('sending');
      var payload = {};
      new FormData(form).forEach(function (v, k) { if (k !== 'website') payload[k] = v; });
      payload._page = location.pathname;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (res.ok) { setStatus('success'); form.reset(); if (ts) ts.value = String(Date.now()); }
        else setStatus('error');
      }).catch(function () { setStatus('error'); });
    });

    function setStatus(key) {
      if (!status) return;
      status.textContent = FORM_MSG[key][lang] || FORM_MSG[key].tr;
      status.classList.toggle('is-ok', key === 'success');
      status.classList.toggle('is-err', key === 'error');
    }
  });

  /* ---------- Çerez onayı (KVKK) ---------- */
  var CONSENT_KEY = 'og-consent-v1';
  var bar = doc.querySelector('[data-cookie-bar]');
  var modal = doc.querySelector('[data-cookie-modal]');

  function getConsent() {
    try { return JSON.parse(localStorage.getItem(CONSENT_KEY)); } catch (e) { return null; }
  }
  function saveConsent(c) {
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch (e) {}
    applyConsent(c);
    hideBar(); hideModal();
  }
  function applyConsent(c) {
    if (c && c.analytics) loadAnalytics();
  }
  function hideBar() { if (bar) bar.hidden = true; }
  function showBar() { if (bar) bar.hidden = false; }
  function showModal() {
    if (!modal) return;
    var c = getConsent() || {};
    modal.querySelectorAll('[data-consent-cat]').forEach(function (input) {
      input.checked = !!c[input.getAttribute('data-consent-cat')];
    });
    modal.hidden = false;
    var first = modal.querySelector('button, input');
    if (first) first.focus();
  }
  function hideModal() { if (modal) modal.hidden = true; }

  doc.querySelectorAll('[data-cookie-accept]').forEach(function (b) {
    b.addEventListener('click', function () { saveConsent({ analytics: true, marketing: true, ts: Date.now() }); });
  });
  doc.querySelectorAll('[data-cookie-reject]').forEach(function (b) {
    b.addEventListener('click', function () { saveConsent({ analytics: false, marketing: false, ts: Date.now() }); });
  });
  doc.querySelectorAll('[data-cookie-open], [data-cookie-settings]').forEach(function (b) {
    b.addEventListener('click', showModal);
  });
  doc.querySelectorAll('[data-cookie-close]').forEach(function (b) {
    b.addEventListener('click', hideModal);
  });
  doc.querySelectorAll('[data-cookie-save]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = { ts: Date.now() };
      modal.querySelectorAll('[data-consent-cat]').forEach(function (input) {
        c[input.getAttribute('data-consent-cat')] = input.checked;
      });
      saveConsent(c);
    });
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) hideModal();
  });

  var existing = getConsent();
  if (existing) applyConsent(existing);
  else showBar();

  /* ---------- Analitik (yalnızca onayla) ---------- */
  var analyticsLoaded = false;
  function loadAnalytics() {
    var id = doc.body.getAttribute('data-gtag');
    if (!id || analyticsLoaded) return;
    analyticsLoaded = true;
    var s = doc.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    doc.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
  }

  /* ---------- Sayfa geçişleri (View Transitions) ---------- */
  if (document.startViewTransition && !reduceMotion) {
    doc.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || a.target || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
      e.preventDefault();
      document.startViewTransition(function () { location.href = a.href; });
    });
  }
})();
