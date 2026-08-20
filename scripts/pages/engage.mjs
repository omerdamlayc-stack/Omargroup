// Sürdürülebilirlik, Kariyer, Tedarikçi, İş Birliği, İletişim, Yasal, 404
import { esc, t } from '../lib/util.mjs';
import { r } from '../lib/routes.mjs';
import { pageHero, ctaBand, sectionHead, buildForm, draftNotice, icon } from '../lib/html.mjs';
import { worldPanel } from '../lib/art.mjs';
import { breadcrumbSchema } from '../lib/schema.mjs';

export function sustainabilityPage(ctx, lang) {
  const P = ctx.pages.sustainability, V = ctx.values, S = ctx.i18n.sections;
  const pillars = P.pillars.map((pl, i) => `
    <div class="principle" data-reveal>
      <span class="principle__no">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(t(pl.title, lang))}</h3>
      <p>${esc(t(pl.text, lang))}</p>
    </div>`).join('');

  const valueCards = V.items.map((v) => `
    <div class="value-card" data-reveal>
      <h3>${esc(t(v.title, lang))}</h3>
      <p>${esc(t(v.text, lang))}</p>
      ${(v.metrics || []).length
        ? `<ul class="metric-list">${v.metrics.map((m) => `<li><strong>${esc(m.value)}</strong> ${esc(t(m.label, lang))}</li>`).join('')}</ul>`
        : `<p class="value-card__pending">${esc(lang === 'tr' ? 'Ölçülebilir hedefler hazırlanıyor.' : 'Measurable targets in preparation.')}</p>`}
    </div>`).join('');

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('sustainability', lang) }] })}
<section class="section"><div class="container"><div class="principle-grid">${pillars}</div></div></section>
<section class="section section--dark">
  <div class="container">
    ${sectionHead(lang === 'tr' ? 'Taahhütler' : 'Commitments', esc(t(V.heading, lang)), t(V.intro, lang))}
    <div class="value-grid">${valueCards}</div>
    <p class="page-note" data-reveal>${esc(t(P.reportNote, lang))}</p>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'sustainability',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('sustainability', lang) }])],
  };
}

export function careersPage(ctx, lang) {
  const P = ctx.pages.careers;
  const paras = P.body.map((p) => `<p data-reveal>${esc(t(p, lang))}</p>`).join('');
  const form = buildForm(ctx, lang, {
    id: 'careers',
    title: t(P.formTitle, lang),
    fields: [
      { name: 'name', labelKey: 'name', required: true },
      { name: 'email', type: 'email', labelKey: 'email', required: true },
      { name: 'phone', type: 'tel', labelKey: 'phone' },
      { name: 'position', labelKey: 'position', required: true },
      { name: 'cv', labelKey: 'cv' },
      { name: 'message', type: 'textarea', labelKey: 'message', required: true },
    ],
  });

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('careers', lang) }] })}
<section class="section">
  <div class="container">
    <div class="engage-grid">
      <div class="prose">
        ${paras}
        <h2 class="co-sub" data-reveal>${esc(t(P.openRolesTitle, lang))}</h2>
        <div class="open-roles" data-reveal><p>${esc(t(P.openRolesEmpty, lang))}</p></div>
      </div>
      ${form}
    </div>
  </div>
</section>`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'careers',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('careers', lang) }])],
  };
}

export function suppliersPage(ctx, lang) {
  const P = ctx.pages.suppliers, F = ctx.i18n.forms;
  const paras = P.body.map((p) => `<p data-reveal>${esc(t(p, lang))}</p>`).join('');
  const form = buildForm(ctx, lang, {
    id: 'suppliers',
    title: t(P.formTitle, lang),
    fields: [
      { name: 'name', labelKey: 'name', required: true },
      { name: 'company', labelKey: 'company', required: true },
      { name: 'email', type: 'email', labelKey: 'email', required: true },
      { name: 'phone', type: 'tel', labelKey: 'phone' },
      { name: 'category', type: 'select', labelKey: 'supplyCategory', options: [
        { value: 'raw', label: { tr: 'Hammadde', en: 'Raw materials' } },
        { value: 'semi', label: { tr: 'Yarı mamul', en: 'Semi-finished goods' } },
        { value: 'packaging', label: { tr: 'Ambalaj', en: 'Packaging' } },
        { value: 'logistics', label: { tr: 'Lojistik', en: 'Logistics' } },
        { value: 'services', label: { tr: 'Hizmet', en: 'Services' } },
      ] },
      { name: 'message', type: 'textarea', labelKey: 'message', required: true },
    ],
  });

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('suppliers', lang) }] })}
<section class="section">
  <div class="container">
    <div class="engage-grid">
      <div class="prose">${paras}</div>
      ${form}
    </div>
  </div>
</section>`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'suppliers',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('suppliers', lang) }])],
  };
}

export function partnershipPage(ctx, lang) {
  const P = ctx.pages.partnership, F = ctx.i18n.forms;
  const paras = P.body.map((p) => `<p data-reveal>${esc(t(p, lang))}</p>`).join('');
  const models = P.models.map((m, i) => `
    <div class="principle" data-reveal>
      <span class="principle__no">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(t(m.title, lang))}</h3>
      <p>${esc(t(m.text, lang))}</p>
    </div>`).join('');

  const form = buildForm(ctx, lang, {
    id: 'partnership',
    title: t(P.formTitle, lang),
    fields: [
      { name: 'name', labelKey: 'name', required: true },
      { name: 'company', labelKey: 'company', required: true },
      { name: 'email', type: 'email', labelKey: 'email', required: true },
      { name: 'phone', type: 'tel', labelKey: 'phone' },
      { name: 'topic', type: 'select', labelKey: 'topic', options: [
        { value: 'investment', label: F.topicInvestment },
        { value: 'supply', label: F.topicSupply },
        { value: 'project', label: F.topicProject },
        { value: 'export', label: F.topicExport },
        { value: 'general', label: F.topicGeneral },
      ] },
      { name: 'message', type: 'textarea', labelKey: 'message', required: true },
    ],
  });

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('partnership', lang) }] })}
<section class="section"><div class="container"><div class="prose narrow">${paras}</div></div></section>
<section class="section section--dark"><div class="container"><div class="principle-grid">${models}</div></div></section>
<section class="section"><div class="container narrow">${form}</div></section>`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'partnership',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('partnership', lang) }])],
  };
}

export function contactPage(ctx, lang) {
  const P = ctx.pages.contact, S = ctx.i18n.sections;
  const offices = ctx.locations.items.filter((l) => l.active).map((l) => `
    <div class="office office--card" data-reveal>
      <span class="office__pin">${icon('pin', 18)}</span>
      <div>
        <h2 class="office__city">${esc(t(l.city, lang))}</h2>
        <p class="office__role">${esc(t(l.role, lang))} · ${esc(t(l.country, lang))}</p>
        ${l.address ? `<p class="office__addr">${esc(l.address)}</p>` : `<p class="office__addr office__addr--pending">${esc(t(S.addressPending, lang))}</p>`}
        ${l.phone ? `<a class="office__line" href="tel:${esc(l.phone.replace(/\s/g, ''))}">${icon('phone', 15)}${esc(l.phone)}</a>` : ''}
        ${l.email ? `<a class="office__line" href="mailto:${esc(l.email)}">${icon('mail', 15)}${esc(l.email)}</a>` : ''}
      </div>
    </div>`).join('');

  const form = buildForm(ctx, lang, {
    id: 'contact',
    title: t(P.formTitle, lang),
    fields: [
      { name: 'name', labelKey: 'name', required: true },
      { name: 'email', type: 'email', labelKey: 'email', required: true },
      { name: 'phone', type: 'tel', labelKey: 'phone' },
      { name: 'subject', labelKey: 'subject', required: true },
      { name: 'message', type: 'textarea', labelKey: 'message', required: true },
    ],
  });

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('contact', lang) }] })}
<section class="section">
  <div class="container">
    <div class="engage-grid engage-grid--contact">
      <div>
        <div class="office-col">${offices}</div>
        <div class="world-panel world-panel--contact" data-reveal>${worldPanel(ctx.locations.items.filter((l) => l.active), lang, t)}</div>
      </div>
      ${form}
    </div>
  </div>
</section>`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'contact',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('contact', lang) }])],
  };
}

export function legalPage(ctx, lang, doc) {
  const path = lang === 'tr' ? `/${doc.slug.tr}/` : `/en/${doc.slug.en.replace(/^legal\//, 'legal/')}/`;
  const sections = doc.sections.map((s2) => `
    <h2>${esc(t(s2.h, lang))}</h2>
    ${s2.p.map((p) => `<p>${esc(t(p, lang))}</p>`).join('')}`).join('');

  const body = `
${pageHero(ctx, lang, { kicker: lang === 'tr' ? 'Yasal' : 'Legal', title: esc(t(doc.title, lang)), crumbs: [{ name: t(doc.title, lang), path }] })}
<section class="section">
  <div class="container narrow prose prose--legal">
    ${doc.draft ? draftNotice(ctx, lang) : ''}
    ${sections}
  </div>
</section>`;

  return {
    title: t(doc.title, lang),
    desc: t(doc.title, lang) + ' — OMAR GROUP',
    body, activeNav: '',
    schema: [breadcrumbSchema(ctx, [{ name: t(doc.title, lang), path }])],
  };
}

export function notFoundPage(ctx, lang) {
  const M = ctx.i18n.meta;
  const body = `
<section class="section section--notfound">
  <div class="container narrow" style="text-align:center">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1 class="page-hero__title">${esc(t(M.notFoundTitle, lang))}</h1>
    <p class="page-hero__lead">${esc(t(M.notFoundText, lang))}</p>
    <div class="hero__actions" style="justify-content:center">
      <a class="btn btn--gold" href="${r('home', lang)}">${esc(t(ctx.i18n.nav.home, lang))}</a>
      <a class="btn btn--ghost" href="${r('contact', lang)}">${esc(t(ctx.i18n.nav.contact, lang))}</a>
    </div>
  </div>
</section>`;
  return {
    title: t(M.notFoundTitle, lang),
    desc: t(M.notFoundText, lang),
    body, activeNav: '',
    schema: [],
  };
}
