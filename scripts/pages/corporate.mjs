// Kurumsal sayfalar: Hakkımızda, Tarihçe, Yönetim Yaklaşımı, Vizyon-Misyon-Değerler
import { esc, t, published } from '../lib/util.mjs';
import { r, companyPath } from '../lib/routes.mjs';
import { pageHero, ctaBand, sectionHead, emptyState, icon } from '../lib/html.mjs';
import { sectorArt } from '../lib/art.mjs';
import { photoPicture } from '../lib/photos.mjs';
import { breadcrumbSchema } from '../lib/schema.mjs';

export function aboutPage(ctx, lang) {
  const P = ctx.pages.about, S = ctx.i18n.sections;
  const paras = P.body.map((p) => `<p data-reveal>${esc(t(p, lang))}</p>`).join('');
  const cos = ctx.companies.map((co) => `
    <a class="mini-co" href="${companyPath(co, lang)}" style="--accent:${co.accent}" data-reveal>
      <span class="mini-co__name">${esc(t(co.name, lang))}</span>
      <span class="mini-co__sector">${esc(t(co.sector, lang))}</span>
      ${icon('arrow', 16, 'mini-co__arrow icon')}
    </a>`).join('');

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('about', lang) }] })}
${(() => { const ph = photoPicture(ctx.photos, 'group', { eager: true }); return ph ? `<div class="media-band" data-reveal>${ph}</div>` : ''; })()}
<section class="section">
  <div class="container narrow prose">${paras}</div>
</section>
<section class="section section--dark">
  <div class="container">
    ${sectionHead(lang === 'tr' ? 'Yapı' : 'Structure', lang === 'tr' ? 'Grup Yapısı' : 'Group Structure', '')}
    <div class="mini-co-grid">${cos}</div>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'about',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('about', lang) }])],
  };
}

export function historyPage(ctx, lang) {
  const M = ctx.milestones;
  const items = published(M.items).filter((m) => m.year);
  const timeline = items.length
    ? `<ol class="timeline">${items.map((m) => `
        <li class="timeline__item" data-reveal>
          <span class="timeline__year">${esc(m.year)}</span>
          <div><h3>${esc(t(m.title, lang))}</h3><p>${esc(t(m.text, lang))}</p></div>
        </li>`).join('')}</ol>`
    : emptyState(ctx, lang, t(M.note, lang), 'investment');

  const body = `
${pageHero(ctx, lang, { kicker: lang === 'tr' ? 'Kurumsal' : 'Corporate', title: esc(t(M.heading, lang)), lead: t(M.intro, lang), crumbs: [{ name: t(ctx.i18n.nav.history, lang), path: r('history', lang) }] })}
<section class="section"><div class="container narrow">${timeline}</div></section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(M.heading, lang),
    desc: t(M.intro, lang),
    body, activeNav: 'history',
    schema: [breadcrumbSchema(ctx, [{ name: t(M.heading, lang), path: r('history', lang) }])],
  };
}

export function governancePage(ctx, lang) {
  const P = ctx.pages.governance;
  const cards = P.principles.map((pr, i) => `
    <div class="principle" data-reveal>
      <span class="principle__no">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(t(pr.title, lang))}</h3>
      <p>${esc(t(pr.text, lang))}</p>
    </div>`).join('');

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), lead: t(P.lead, lang), crumbs: [{ name: t(P.title, lang), path: r('governance', lang) }] })}
<section class="section">
  <div class="container">
    <div class="principle-grid">${cards}</div>
    <p class="page-note" data-reveal>${esc(t(P.note, lang))}</p>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(P.title, lang),
    desc: t(P.lead, lang),
    body, activeNav: 'governance',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('governance', lang) }])],
  };
}

export function vmvPage(ctx, lang) {
  const P = ctx.pages.vmv;
  const V = ctx.values;
  const valueCards = V.items.map((v) => `
    <div class="value-card" data-reveal>
      <h3>${esc(t(v.title, lang))}</h3>
      <p>${esc(t(v.text, lang))}</p>
    </div>`).join('');

  const body = `
${pageHero(ctx, lang, { kicker: t(P.kicker, lang), title: esc(t(P.title, lang)), crumbs: [{ name: t(P.title, lang), path: r('vmv', lang) }] })}
<section class="section">
  <div class="container">
    <div class="vm-grid">
      <div class="vm-card vm-card--vision" data-reveal>
        <div class="vm-card__art" aria-hidden="true">${sectorArt('group', undefined, 'vmv1')}</div>
        <p class="kicker">${esc(t(P.vision.title, lang))}</p>
        <p class="vm-card__text">${esc(t(P.vision.text, lang))}</p>
      </div>
      <div class="vm-card" data-reveal>
        <p class="kicker">${esc(t(P.mission.title, lang))}</p>
        <p class="vm-card__text">${esc(t(P.mission.text, lang))}</p>
      </div>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="container">
    ${sectionHead(lang === 'tr' ? 'İlkeler' : 'Principles', lang === 'tr' ? 'Değerlerimiz' : 'Our Values', '')}
    <div class="value-grid">${valueCards}</div>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(P.title, lang),
    desc: t(P.vision.text, lang),
    body, activeNav: 'vmv',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.title, lang), path: r('vmv', lang) }])],
  };
}
