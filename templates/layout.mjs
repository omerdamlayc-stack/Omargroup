// OMAR GROUP — sayfa kabuğu: head/SEO, header, footer, çerez yönetimi
import { esc, t } from '../lib/util.mjs';
import { mark } from '../lib/art.mjs';
import { ROUTES, companyUrl } from '../lib/routes.mjs';

export const arrow = (size = 18) =>
  `<svg class="icon-arrow" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>`;

const caret = `<svg class="caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>`;

const GA_LOCALE = { tr: 'tr_TR', en: 'en_US' };

function fontHead() {
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,340..620&family=Inter:wght@400;500;600;700&display=swap">`;
}

function headerNav(ctx) {
  const { lang, i18n, route } = ctx;
  const N = (k) => esc(t(i18n.nav[k], lang));
  const R = (k) => ROUTES[k][lang];
  const cur = (k) => (route === k ? ' aria-current="page"' : '');
  const corpActive = ['about', 'history', 'management', 'vision'].includes(route);
  const item = (k, labelKey) =>
    `<li class="nav-item"><a class="nav-link" href="${R(k)}"${cur(k)}>${N(labelKey || k)}</a></li>`;

  return `<nav class="nav-desktop" aria-label="${lang === 'tr' ? 'Ana menü' : 'Main menu'}">
  <ul>
    <li class="nav-item nav-item--dd${corpActive ? ' is-active' : ''}">
      <a class="nav-link" href="${R('about')}" aria-haspopup="true">${N('corporate')} ${caret}</a>
      <ul class="dropdown">
        <li><a href="${R('about')}">${N('about')}</a></li>
        <li><a href="${R('history')}">${N('history')}</a></li>
        <li><a href="${R('management')}">${N('management')}</a></li>
        <li><a href="${R('vision')}">${N('vision')}</a></li>
      </ul>
    </li>
    ${item('companies')}
    ${item('sectors')}
    ${item('projects')}
    ${item('sustainability')}
    ${item('news')}
    ${item('contact')}
  </ul>
  ${langSwitch(ctx)}
</nav>`;
}

function langSwitch(ctx) {
  const { lang, altUrl, i18n } = ctx;
  const label = esc(t(i18n.misc.langLabel, lang));
  const trPart =
    lang === 'tr'
      ? `<span class="is-current" aria-current="true">TR</span>`
      : `<a href="${altUrl}" data-lang="tr" hreflang="tr" lang="tr">TR</a>`;
  const enPart =
    lang === 'en'
      ? `<span class="is-current" aria-current="true">EN</span>`
      : `<a href="${altUrl}" data-lang="en" hreflang="en" lang="en">EN</a>`;
  return `<div class="lang-switch" role="group" aria-label="${label}">${trPart}${enPart}</div>`;
}

function mobileNav(ctx) {
  const { lang, i18n } = ctx;
  const N = (k) => esc(t(i18n.nav[k], lang));
  const R = (k) => ROUTES[k][lang];
  const li = (k, labelKey) => `<li><a class="nm-link" href="${R(k)}">${N(labelKey || k)}</a></li>`;
  return `<nav id="nav-mobile" class="nav-mobile" aria-label="${lang === 'tr' ? 'Mobil menü' : 'Mobile menu'}">
  <ul>
    ${li('home')}
    ${li('about', 'corporate')}
    ${li('companies')}
    ${li('sectors')}
    ${li('projects')}
    ${li('sustainability')}
    ${li('news')}
    ${li('career')}
    ${li('contact')}
  </ul>
  ${langSwitch(ctx)}
</nav>`;
}

function brandLogo(ctx, { small = false } = {}) {
  return `<a class="brand" href="${ROUTES.home[ctx.lang]}" aria-label="OMAR GROUP — ${ctx.lang === 'tr' ? 'Ana sayfa' : 'Home'}">
  ${mark(small ? 34 : 38)}
  <span class="brand-word">OMAR<small>GROUP</small></span>
</a>`;
}

function footer(ctx) {
  const { lang, i18n, site, data } = ctx;
  const F = (k) => esc(t(i18n.footer[k], lang));
  const N = (k) => esc(t(i18n.nav[k], lang));
  const R = (k) => ROUTES[k][lang];
  const year = new Date().getFullYear();

  const coLinks = data.subsidiaries
    .map((c) => `<li><a href="${companyUrl(c, lang)}">${esc(t(c.name, lang))}</a></li>`)
    .join('');

  const offices = data.locations
    .filter((l) => l.verified)
    .map(
      (l) => `<div class="footer-office">
    <strong>${esc(t(l.city, lang))}</strong>
    <span>${esc(t(l.role, lang))} · ${esc(t(l.country, lang))}</span>
  </div>`
    )
    .join('');

  const email = site.contact?.email?.status === 'live' && site.contact.email.value;
  const phone = site.contact?.phone?.status === 'live' && site.contact.phone.value;
  const contactBits = [
    phone ? `<div class="fo-line"><a href="tel:${esc(phone.replace(/\s/g, ''))}">${esc(phone)}</a></div>` : '',
    email ? `<div class="fo-line"><a href="mailto:${esc(email)}">${esc(email)}</a></div>` : ''
  ].join('');
  const contactNote = !email && !phone ? `<p class="footer-note">${F('contactPendingNote')}</p>` : '';

  const socials = (site.social || [])
    .filter((s) => s.status === 'live' && s.url)
    .map(
      (s) =>
        `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${esc(s.label.slice(0, 2))}</a>`
    )
    .join('');

  return `<footer class="site-footer">
  <div class="container container--wide">
    <div class="footer-main">
      <div class="footer-brand">
        ${brandLogo(ctx, { small: true })}
        <p class="footer-about">${F('about')}</p>
        ${langSwitch(ctx)}
      </div>
      <div class="footer-col">
        <h4>${F('companies')}</h4>
        <ul>${coLinks}</ul>
      </div>
      <div class="footer-col">
        <h4>${F('quickLinks')}</h4>
        <ul>
          <li><a href="${R('about')}">${N('about')}</a></li>
          <li><a href="${R('sectors')}">${N('sectors')}</a></li>
          <li><a href="${R('projects')}">${N('projects')}</a></li>
          <li><a href="${R('sustainability')}">${N('sustainability')}</a></li>
          <li><a href="${R('career')}">${N('career')}</a></li>
          <li><a href="${R('supplier')}">${N('supplier')}</a></li>
          <li><a href="${R('partnership')}">${N('partnership')}</a></li>
          <li><a href="${R('contact')}">${N('contact')}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>${F('officesTitle')}</h4>
        ${offices}
        ${contactBits}
        ${contactNote}
        ${socials ? `<div class="footer-social">${socials}</div>` : ''}
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} OMAR GROUP. ${F('rights')}</span>
      <ul class="footer-legal">
        <li><a href="${R('kvkk')}">${F('kvkk')}</a></li>
        <li><a href="${R('privacy')}">${F('privacy')}</a></li>
        <li><a href="${R('cookiePolicy')}">${F('cookiePolicy')}</a></li>
        <li><a href="${R('disclosure')}">${F('disclosure')}</a></li>
        <li><button type="button" data-cookie-open>${esc(t(i18n.cookies.manage, lang))}</button></li>
      </ul>
    </div>
  </div>
</footer>`;
}

function cookieBar(ctx) {
  const { lang, i18n } = ctx;
  const C = (k) => esc(t(i18n.cookies[k], lang));
  return `<div id="cookie-bar" class="cookie-bar" role="dialog" aria-modal="false" aria-label="${C('title')}">
  <h2>${C('title')}</h2>
  <p>${C('text')} <a href="${ROUTES.cookiePolicy[lang]}">${C('policyLink')}</a></p>
  <div class="cookie-prefs">
    <div class="cookie-row">
      <div class="cookie-row-label"><strong>${C('necessary')}</strong><span>${C('necessaryText')}</span></div>
      <label class="switch"><input type="checkbox" checked disabled aria-label="${C('necessary')}"><i></i></label>
    </div>
    <div class="cookie-row">
      <div class="cookie-row-label"><strong>${C('analytics')}</strong><span>${C('analyticsText')}</span></div>
      <label class="switch"><input type="checkbox" name="consent-analytics" aria-label="${C('analytics')}"><i></i></label>
    </div>
    <div class="cookie-actions"><button class="btn btn--gold" data-cookie="save">${C('save')}</button></div>
  </div>
  <div class="cookie-actions">
    <button class="btn btn--gold" data-cookie="accept">${C('acceptAll')}</button>
    <button class="btn" data-cookie="reject">${C('rejectAll')}</button>
    <button class="btn" data-cookie="settings" aria-expanded="false">${C('settings')}</button>
  </div>
</div>`;
}

function intro(ctx) {
  return `<div class="intro" aria-hidden="true">
  <div>
    ${mark(84, { draw: true })}
    <div class="intro-word">OMAR GROUP</div>
  </div>
</div>`;
}

function orgSchema(ctx) {
  const { site, data } = ctx;
  const base = site.siteUrl?.status === 'live' ? site.siteUrl.value.replace(/\/$/, '') : '';
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'OMAR GROUP',
    slogan: t(site.brand.tagline, ctx.lang),
    ...(base ? { url: base, logo: base + '/assets/img/favicon.svg' } : {}),
    subOrganization: data.subsidiaries.map((c) => ({
      '@type': 'Organization',
      name: t(c.name, ctx.lang),
      description: t(c.summary, ctx.lang),
      ...(base ? { url: base + companyUrl(c, ctx.lang) } : {})
    })),
    location: data.locations
      .filter((l) => l.verified)
      .map((l) => ({
        '@type': 'Place',
        name: `OMAR GROUP — ${t(l.city, ctx.lang)}`,
        address: { '@type': 'PostalAddress', addressLocality: t(l.city, ctx.lang), addressCountry: t(l.country, ctx.lang) }
      }))
  };
  return org;
}

export function breadcrumbSchema(ctx, crumbs) {
  const base = ctx.site.siteUrl?.status === 'live' ? ctx.site.siteUrl.value.replace(/\/$/, '') : '';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(c.url ? { item: base ? base + c.url : c.url } : {})
    }))
  };
}

export function breadcrumbNav(ctx, crumbs) {
  const label = esc(t(ctx.i18n.misc.breadcrumbLabel, ctx.lang));
  const items = crumbs
    .map((c, i) =>
      i === crumbs.length - 1
        ? `<li><span aria-current="page">${esc(c.name)}</span></li>`
        : `<li><a href="${c.url}">${esc(c.name)}</a></li>`
    )
    .join('');
  return `<nav class="breadcrumb" aria-label="${label}"><ol>${items}</ol></nav>`;
}

export function page(ctx, opts) {
  const { lang, i18n, site } = ctx;
  const { title, desc, body, schemas = [], bodyClass = '', ogType = 'website' } = opts;
  const base = site.siteUrl?.status === 'live' ? site.siteUrl.value.replace(/\/$/, '') : '';
  const fullTitle = opts.rawTitle ? title : `${title} | ${t(site.seo.titleSuffix, lang)}`;
  const urlTR = ctx.url && lang === 'tr' ? ctx.url : ctx.altUrl;
  const urlEN = ctx.url && lang === 'en' ? ctx.url : ctx.altUrl;

  const canonical = base ? `<link rel="canonical" href="${base + ctx.url}">` : '';
  const hreflangs = `<link rel="alternate" hreflang="tr" href="${base + urlTR}">
<link rel="alternate" hreflang="en" href="${base + urlEN}">
<link rel="alternate" hreflang="x-default" href="${base + urlTR}">`;

  const allSchemas = [orgSchema(ctx), ...schemas]
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n');

  const ogCfg = {
    lang,
    formEndpoint: site.forms?.status === 'live' ? site.forms.endpoint : '',
    honeypot: site.forms?.honeypotField || 'hp',
    gaId: site.analytics?.status === 'live' ? site.analytics.gaMeasurementId : '',
    i18n: {
      openMenu: t(i18n.nav.openMenu, lang),
      closeMenu: t(i18n.nav.closeMenu, lang),
      invalidEmail: t(i18n.form.invalidEmail, lang),
      consentRequired: t(i18n.form.consentRequired, lang),
      endpointMissing: t(i18n.form.endpointMissing, lang),
      sending: t(i18n.form.sending, lang),
      success: t(i18n.form.success, lang),
      error: t(i18n.form.error, lang)
    },
    ...(opts.jsExtra || {})
  };

  const sc = site.analytics?.searchConsoleToken
    ? `<meta name="google-site-verification" content="${esc(site.analytics.searchConsoleToken)}">`
    : '';

  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0B0D10">
<meta name="color-scheme" content="dark">
${sc}
${canonical}
${hreflangs}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="OMAR GROUP">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${GA_LOCALE[lang]}">
<meta property="og:locale:alternate" content="${GA_LOCALE[lang === 'tr' ? 'en' : 'tr']}">
${base ? `<meta property="og:url" content="${base + ctx.url}">\n<meta property="og:image" content="${base}/assets/img/og-default.png">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
<link rel="apple-touch-icon" href="/assets/img/favicon.svg">
${fontHead()}
<link rel="stylesheet" href="/assets/css/main.css">
<script>window.OG=${JSON.stringify(ogCfg)}</script>
${allSchemas}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<a class="skip-link" href="#main">${esc(t(i18n.nav.skipToContent, lang))}</a>
${intro(ctx)}
<header class="site-header">
  <div class="header-inner">
    ${brandLogo(ctx)}
    ${headerNav(ctx)}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-mobile" aria-label="${esc(t(i18n.nav.openMenu, lang))}"><span></span></button>
  </div>
</header>
${mobileNav(ctx)}
<main id="main">
${body}
</main>
${footer(ctx)}
${cookieBar(ctx)}
<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
}

// ── Ortak parçalar ──────────────────────────────────────────────
export function sectionHead(ctx, { kicker, title, lead = '', row = false, action = '' }) {
  const inner = `<span class="kicker" data-reveal>${esc(kicker)}</span>
    <h2 class="section-title" data-reveal style="--reveal-delay:.08s">${title}</h2>
    ${lead ? `<p class="lead" data-reveal style="--reveal-delay:.16s">${esc(lead)}</p>` : ''}`;
  if (row) {
    return `<div class="section-head section-head--row">
  <div class="section-head-main">${inner}</div>
  ${action ? `<div data-reveal style="--reveal-delay:.2s">${action}</div>` : ''}
</div>`;
  }
  return `<div class="section-head">${inner}</div>`;
}

export function pageHero(ctx, { kicker, title, lead = '', theme = 'group', accent, crumbs = null, extra = '', heroClass = '' }) {
  const { atmosphere } = ctx.art;
  return `<section class="page-hero${heroClass ? ' ' + heroClass : ''}">
  ${atmosphere(theme, accent)}
  <div class="container">
    <div class="page-hero-inner">
      ${crumbs ? breadcrumbNav(ctx, crumbs) : ''}
      <span class="kicker" data-reveal>${esc(kicker)}</span>
      <h1 data-reveal style="--reveal-delay:.08s">${title}</h1>
      ${lead ? `<p class="lead" data-reveal style="--reveal-delay:.16s">${esc(lead)}</p>` : ''}
      ${extra}
    </div>
  </div>
</section>`;
}

export function ctaBand(ctx) {
  const { lang, i18n } = ctx;
  const S = (k) => t(i18n.sections[k], lang);
  return `<section class="cta-band">
  ${ctx.art.atmosphere('investment')}
  <div class="container">
    <div class="cta-inner">
      <h2 class="cta-title" data-reveal>${esc(S('ctaTitle'))}</h2>
      <p class="cta-text" data-reveal style="--reveal-delay:.1s">${esc(S('ctaText'))}</p>
      <div class="cta-actions" data-reveal style="--reveal-delay:.2s">
        <a class="btn btn--gold" href="${ROUTES.partnership[lang]}">${esc(t(i18n.actions.proposal, lang))} ${arrow()}</a>
        <a class="btn" href="${ROUTES.contact[lang]}">${esc(t(i18n.actions.getInTouch, lang))}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function draftBadge(ctx) {
  if (!ctx.site.showDraftBadges) return '';
  return `<span class="badge-draft">${esc(t(ctx.i18n.misc.draftBadge, ctx.lang))}</span>`;
}
