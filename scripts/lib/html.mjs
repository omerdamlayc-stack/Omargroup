// Sayfa iskeleti, üst menü, alt bilgi ve ortak bileşenler.
import { esc, t } from './util.mjs';
import { ROUTES, r, companyPath } from './routes.mjs';
import { monogram, icon } from './art.mjs';

/* ---------- Marka ---------- */

export function brand(lang, homeHref) {
  return `<a class="brand" href="${homeHref}" aria-label="OMAR GROUP — ${lang === 'tr' ? 'Ana sayfa' : 'Home'}">
    ${monogram(38)}
    <span class="brand-word">OMAR<em>GROUP</em></span>
  </a>`;
}

/* ---------- Üst menü ---------- */

export function header(ctx, lang, activeNav, altPath) {
  const { i18n } = ctx;
  const N = i18n.nav;
  const link = (key, label, extra = '') =>
    `<li class="nav__item${activeNav === key ? ' is-active' : ''}${extra}"><a class="nav__link" href="${r(key, lang)}"${activeNav === key ? ' aria-current="page"' : ''}>${esc(t(label, lang))}</a></li>`;

  const corpActive = ['about', 'history', 'governance', 'vmv'].includes(activeNav);
  const corpDrop = `
    <li class="nav__item nav__item--drop${corpActive ? ' is-active' : ''}" data-drop>
      <button type="button" class="nav__link nav__drop-btn" aria-expanded="false" aria-haspopup="true">
        ${esc(t(N.corporate, lang))}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <ul class="nav__drop">
        <li><a href="${r('about', lang)}">${esc(t(N.about, lang))}</a></li>
        <li><a href="${r('history', lang)}">${esc(t(N.history, lang))}</a></li>
        <li><a href="${r('governance', lang)}">${esc(t(N.governance, lang))}</a></li>
        <li><a href="${r('vmv', lang)}">${esc(t(N.vmv, lang))}</a></li>
      </ul>
    </li>`;

  const other = lang === 'tr' ? 'en' : 'tr';
  return `<header class="site-header" data-header>
  <div class="container header-inner">
    ${brand(lang, r('home', lang))}
    <nav class="nav" id="site-nav" aria-label="${lang === 'tr' ? 'Ana menü' : 'Main menu'}" data-nav>
      <ul class="nav__list">
        ${corpDrop}
        ${link('companies', N.companies)}
        ${link('sectors', N.sectors)}
        ${link('projects', N.projects)}
        ${link('sustainability', N.sustainability)}
        ${link('news', N.news)}
        ${link('contact', N.contact)}
        <li class="nav__item nav__item--lang-mobile"><a class="nav__link" href="${altPath}" lang="${other}" hreflang="${other}" rel="alternate">${other.toUpperCase()} — ${esc(t(N.langSwitch, lang))}</a></li>
      </ul>
    </nav>
    <div class="header-tools">
      <a class="lang-switch" href="${altPath}" lang="${other}" hreflang="${other}" rel="alternate" aria-label="${esc(t(N.langSwitch, lang))}"><span class="lang-cur">${lang.toUpperCase()}</span><span class="lang-sep">/</span><span class="lang-alt">${other.toUpperCase()}</span></a>
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(t(N.openMenu, lang))}" data-nav-toggle><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

/* ---------- Alt bilgi ---------- */

export function footer(ctx, lang) {
  const { i18n, site, companies, locations } = ctx;
  const F = i18n.footer, N = i18n.nav;
  const year = new Date().getFullYear();

  const coLinks = companies
    .map((co) => `<li><a href="${companyPath(co, lang)}">${esc(t(co.name, lang))}</a></li>`)
    .join('');

  const quick = [
    ['about', N.about], ['sectors', N.sectors], ['projects', N.projects],
    ['sustainability', N.sustainability], ['news', N.news], ['careers', N.careers],
    ['suppliers', N.suppliers], ['partnership', N.partnership],
  ].map(([k, l]) => `<li><a href="${r(k, lang)}">${esc(t(l, lang))}</a></li>`).join('');

  const offices = locations.items.filter((l) => l.active).map((l) => `
    <li class="footer-office">
      <span class="footer-office__city">${esc(t(l.city, lang))}<span class="footer-office__country"> · ${esc(t(l.country, lang))}</span></span>
      <span class="footer-office__role">${esc(t(l.role, lang))}</span>
      ${l.address ? `<span class="footer-office__addr">${esc(l.address)}</span>` : ''}
    </li>`).join('');

  const contactBits = [];
  if (site.contact.email) contactBits.push(`<a class="footer-contact" href="mailto:${esc(site.contact.email)}">${icon('mail', 16)}${esc(site.contact.email)}</a>`);
  if (site.contact.phone) contactBits.push(`<a class="footer-contact" href="tel:${esc(site.contact.phone.replace(/\s/g, ''))}">${icon('phone', 16)}${esc(site.contact.phone)}</a>`);
  const contactHtml = contactBits.length
    ? contactBits.join('')
    : `<p class="footer-note">${esc(t(site.contact.note, lang))}</p>`;

  const socialKeys = Object.entries(site.social).filter(([, v]) => v);
  const social = socialKeys.length
    ? `<div class="footer-social">${socialKeys.map(([k, v]) => `<a href="${esc(v)}" rel="noopener" target="_blank">${k}</a>`).join('')}</div>`
    : `<p class="footer-note footer-note--social">${esc(t(F.socialPending, lang))}</p>`;

  const other = lang === 'tr' ? 'en' : 'tr';

  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brandcol">
        ${brand(lang, r('home', lang))}
        <p class="footer-blurb">${esc(t(F.blurb, lang))}</p>
        ${contactHtml}
        ${social}
      </div>
      <nav class="footer-col" aria-label="${esc(t(F.companiesTitle, lang))}">
        <h2 class="footer-title">${esc(t(F.companiesTitle, lang))}</h2>
        <ul>${coLinks}</ul>
      </nav>
      <nav class="footer-col" aria-label="${esc(t(F.quickLinks, lang))}">
        <h2 class="footer-title">${esc(t(F.quickLinks, lang))}</h2>
        <ul>${quick}</ul>
      </nav>
      <div class="footer-col">
        <h2 class="footer-title">${esc(t(F.officesTitle, lang))}</h2>
        <ul class="footer-offices">${offices}</ul>
      </div>
    </div>
    <div class="footer-base">
      <p class="footer-copy">© ${year} ${esc(site.name)}. ${esc(t(F.rights, lang))}</p>
      <ul class="footer-legal">
        <li><a href="${r('kvkk', lang)}">${esc(t(F.kvkk, lang))}</a></li>
        <li><a href="${r('privacy', lang)}">${esc(t(F.privacy, lang))}</a></li>
        <li><a href="${r('cookies', lang)}">${esc(t(F.cookies, lang))}</a></li>
        <li><a href="${r('disclosure', lang)}">${esc(t(F.disclosure, lang))}</a></li>
        <li><button type="button" class="footer-cookiebtn" data-cookie-settings>${esc(t(ctx.i18n.cookies.settingsLink, lang))}</button></li>
      </ul>
      <a class="footer-lang" href="#" data-noop hidden></a>
      <a class="lang-switch lang-switch--footer" href="${'{ALT}'}" lang="${other}" hreflang="${other}" rel="alternate"><span class="lang-cur">${lang.toUpperCase()}</span><span class="lang-sep">/</span><span class="lang-alt">${other.toUpperCase()}</span></a>
    </div>
  </div>
</footer>`;
}

/* ---------- Çerez arayüzü ---------- */

export function cookieUi(ctx, lang) {
  const C = ctx.i18n.cookies;
  const s = (k) => esc(t(C[k], lang));
  return `<div class="cookie-bar" role="region" aria-label="${s('title')}" data-cookie-bar hidden>
  <div class="cookie-bar__inner container">
    <p class="cookie-bar__text">${s('text')}</p>
    <div class="cookie-bar__actions">
      <button type="button" class="btn btn--ghost btn--sm" data-cookie-open>${s('customize')}</button>
      <button type="button" class="btn btn--ghost btn--sm" data-cookie-reject>${s('rejectAll')}</button>
      <button type="button" class="btn btn--gold btn--sm" data-cookie-accept>${s('acceptAll')}</button>
    </div>
  </div>
</div>
<div class="cookie-modal" data-cookie-modal hidden>
  <div class="cookie-modal__backdrop" data-cookie-close></div>
  <div class="cookie-modal__panel" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title">
    <h2 class="cookie-modal__title" id="cookie-modal-title">${s('title')}</h2>
    <p class="cookie-modal__text">${s('text')}</p>
    <div class="cookie-opt">
      <div><h3>${s('essential')}</h3><p>${s('essentialText')}</p></div>
      <span class="cookie-lock">${icon('shield', 18)}</span>
    </div>
    <div class="cookie-opt">
      <div><h3>${s('analytics')}</h3><p>${s('analyticsText')}</p></div>
      <label class="switch"><input type="checkbox" data-consent-cat="analytics"><span class="switch__ui" aria-hidden="true"></span><span class="visually-hidden">${s('analytics')}</span></label>
    </div>
    <div class="cookie-opt">
      <div><h3>${s('marketing')}</h3><p>${s('marketingText')}</p></div>
      <label class="switch"><input type="checkbox" data-consent-cat="marketing"><span class="switch__ui" aria-hidden="true"></span><span class="visually-hidden">${s('marketing')}</span></label>
    </div>
    <div class="cookie-modal__actions">
      <button type="button" class="btn btn--ghost btn--sm" data-cookie-reject>${s('rejectAll')}</button>
      <button type="button" class="btn btn--gold btn--sm" data-cookie-save>${s('save')}</button>
    </div>
  </div>
</div>`;
}

/* ---------- Sayfa iskeleti ---------- */

export function layout(ctx, lang, page) {
  const { site, i18n } = ctx;
  const other = lang === 'tr' ? 'en' : 'tr';
  const path = page.path;
  const altPath = page.altPath;
  const canonical = site.domain + path;
  const fullTitle = page.isHome
    ? `${site.name} — ${t(site.tagline, lang)}`
    : `${page.title} | ${site.name}`;
  const schemas = (page.schema || [])
    .filter(Boolean)
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  const fonts = ['marcellus-latin', 'marcellus-latin-ext', 'manrope-latin', 'manrope-latin-ext']
    .map((f) => `<link rel="preload" href="/assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`)
    .join('\n  ');

  const verify = site.searchConsoleVerification
    ? `<meta name="google-site-verification" content="${esc(site.searchConsoleVerification)}">` : '';

  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(page.desc)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="tr" href="${site.domain}${lang === 'tr' ? path : altPath}">
  <link rel="alternate" hreflang="en" href="${site.domain}${lang === 'en' ? path : altPath}">
  <link rel="alternate" hreflang="x-default" href="${site.domain}${lang === 'tr' ? path : altPath}">
  <meta name="theme-color" content="#0D1015">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(page.desc)}">
  <meta property="og:type" content="${page.ogType || 'website'}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.domain}/assets/img/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${lang === 'tr' ? 'tr_TR' : 'en_US'}">
  <meta property="og:locale:alternate" content="${lang === 'tr' ? 'en_US' : 'tr_TR'}">
  <meta name="twitter:card" content="summary_large_image">
  ${verify}
  <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
  ${fonts}
  <link rel="stylesheet" href="/assets/css/main.css?v=${ctx.assetVer}">
  <script>document.documentElement.classList.replace('no-js','js');</script>
  ${schemas}
</head>
<body class="${page.bodyClass || ''}" data-lang="${lang}"${site.forms.endpoint ? ` data-form-endpoint="${esc(site.forms.endpoint)}"` : ''}${site.analytics.gtagId ? ` data-gtag="${esc(site.analytics.gtagId)}"` : ''}>
  ${page.isHome ? `<div class="intro-veil" data-intro aria-hidden="true" hidden><div class="intro-veil__box">${monogram(72)}<span class="intro-veil__word">OMAR GROUP</span></div></div><script>(function(){var v=document.querySelector('[data-intro]');if(!v)return;try{if(sessionStorage.getItem('og-intro')){v.remove();}else{v.hidden=false;sessionStorage.setItem('og-intro','1');}}catch(e){v.hidden=false;}})();</script>` : ''}
  <a class="skip-link" href="#main">${esc(t(i18n.nav.skipToContent, lang))}</a>
  ${header(ctx, lang, page.activeNav, altPath)}
  <main id="main">
${page.body}
  </main>
  ${footer(ctx, lang).replace('{ALT}', altPath)}
  ${cookieUi(ctx, lang)}
  <script src="/assets/js/main.js?v=${ctx.assetVer}" defer></script>
</body>
</html>`;
}

/* ---------- Ortak bileşenler ---------- */

export function sectionHead(kicker, title, text = '', opts = {}) {
  const align = opts.center ? ' section-head--center' : '';
  return `<div class="section-head${align}" data-reveal>
    ${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ''}
    <h2 class="section-title">${title}</h2>
    ${text ? `<p class="section-text">${esc(text)}</p>` : ''}
  </div>`;
}

export function pageHero(ctx, lang, { kicker, title, lead, crumbs, accent }) {
  const crumbHtml = crumbs ? breadcrumbs(ctx, lang, crumbs) : '';
  return `<section class="page-hero"${accent ? ` style="--accent:${accent}"` : ''}>
    <div class="page-hero__glow" aria-hidden="true"></div>
    <div class="container">
      ${crumbHtml}
      ${kicker ? `<p class="kicker" data-reveal>${esc(kicker)}</p>` : ''}
      <h1 class="page-hero__title" data-reveal>${title}</h1>
      ${lead ? `<p class="page-hero__lead" data-reveal>${esc(lead)}</p>` : ''}
    </div>
  </section>`;
}

export function breadcrumbs(ctx, lang, items) {
  const home = t(ctx.i18n.nav.home, lang);
  const list = [{ name: home, path: ROUTES.home[lang] }, ...items];
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list
    .map((it, i) =>
      i === list.length - 1
        ? `<li aria-current="page">${esc(it.name)}</li>`
        : `<li><a href="${it.path}">${esc(it.name)}</a></li>`
    )
    .join('')}</ol></nav>`;
}

export function ctaBand(ctx, lang) {
  const S = ctx.i18n.sections, A = ctx.i18n.actions;
  return `<section class="cta-band" data-reveal>
    <div class="cta-band__art" aria-hidden="true"></div>
    <div class="container cta-band__inner">
      <h2 class="cta-band__title">${esc(t(S.ctaTitle, lang))}</h2>
      <p class="cta-band__text">${esc(t(S.ctaText, lang))}</p>
      <div class="cta-band__actions">
        <a class="btn btn--gold" href="${r('partnership', lang)}">${esc(t(A.proposal, lang))}</a>
        <a class="btn btn--ghost" href="${r('contact', lang)}">${esc(t(A.contactUs, lang))}</a>
      </div>
    </div>
  </section>`;
}

export function emptyState(ctx, lang, text, iconName = 'globe') {
  return `<div class="empty-state" data-reveal>
    <span class="empty-state__icon">${icon(iconName, 28)}</span>
    <p class="empty-state__badge">${esc(t(ctx.i18n.sections.contentPending, lang))}</p>
    <p class="empty-state__text">${esc(text)}</p>
  </div>`;
}

export function pendingChip(ctx, lang, custom) {
  return `<span class="pending-chip">${esc(custom || t(ctx.i18n.sections.dataPending, lang))}</span>`;
}

export function draftNotice(ctx, lang) {
  return `<div class="draft-notice" role="note">${icon('shield', 18)}<p>${esc(t(ctx.i18n.sections.draftNotice, lang))}</p></div>`;
}

/* ---------- Form üretici ---------- */

function field(ctx, lang, { name, type = 'text', labelKey, required = false, options, rows }) {
  const F = ctx.i18n.forms;
  const label = esc(t(F[labelKey] || { tr: labelKey, en: labelKey }, lang));
  const id = `f-${name}`;
  const req = required ? ' required' : '';
  const reqMark = required ? ' <span class="field__req" aria-hidden="true">*</span>' : '';
  if (type === 'select') {
    return `<div class="field">
      <label class="field__label" for="${id}">${label}${reqMark}</label>
      <div class="field__selectwrap"><select class="field__input" id="${id}" name="${name}"${req}>
        ${options.map((o) => `<option value="${esc(o.value)}">${esc(t(o.label, lang))}</option>`).join('')}
      </select></div>
    </div>`;
  }
  if (type === 'textarea') {
    return `<div class="field field--full">
      <label class="field__label" for="${id}">${label}${reqMark}</label>
      <textarea class="field__input" id="${id}" name="${name}" rows="${rows || 6}"${req}></textarea>
    </div>`;
  }
  return `<div class="field">
    <label class="field__label" for="${id}">${label}${reqMark}</label>
    <input class="field__input" id="${id}" name="${name}" type="${type}"${req}${type === 'email' ? ' autocomplete="email"' : ''}${name === 'name' ? ' autocomplete="name"' : ''}>
  </div>`;
}

export function buildForm(ctx, lang, { id, fields, title }) {
  const F = ctx.i18n.forms;
  const fieldsHtml = fields.map((f) => field(ctx, lang, f)).join('');
  return `<div class="form-card" data-reveal>
    ${title ? `<h2 class="form-card__title">${esc(title)}</h2>` : ''}
    <form class="form" data-form="${id}" novalidate>
      <div class="form__grid">${fieldsHtml}</div>
      <div class="field field--consent">
        <label class="check">
          <input type="checkbox" name="consent" required>
          <span class="check__box" aria-hidden="true">${icon('check', 12)}</span>
          <span class="check__label">${esc(t(F.consent, lang))} <a href="${r('disclosure', lang)}" target="_blank" rel="noopener">→</a></span>
        </label>
      </div>
      <div class="form__hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <input type="hidden" name="_ts" value="">
      <input type="hidden" name="_form" value="${id}">
      <div class="form__foot">
        <p class="form__spam">${icon('shield', 14)} ${esc(t(F.spamNote, lang))}</p>
        <button type="submit" class="btn btn--gold">${esc(t(ctx.i18n.actions.send, lang))}</button>
      </div>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form>
  </div>`;
}

export { icon };
