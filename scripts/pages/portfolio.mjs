// Projeler ve haberler: listeler + detay şablonları
import { esc, t, published, formatDate } from '../lib/util.mjs';
import { r, projectPath, newsPath, companyPath } from '../lib/routes.mjs';
import { pageHero, ctaBand, emptyState, icon } from '../lib/html.mjs';
import { sectorArt } from '../lib/art.mjs';
import { photoPicture } from '../lib/photos.mjs';
import { breadcrumbSchema, articleSchema } from '../lib/schema.mjs';

/* ---------- Projeler ---------- */

export function projectsPage(ctx, lang) {
  const P = ctx.projects, S = ctx.i18n.sections;
  const items = published(P.items);

  let inner;
  if (!items.length) {
    inner = emptyState(ctx, lang, t(P.empty, lang), 'architecture');
  } else {
    const sectorsUsed = [...new Set(items.map((p) => p.sector))];
    const cosUsed = [...new Set(items.map((p) => p.company))];
    const countriesUsed = [...new Set(items.map((p) => p.country))];
    const filterGroup = (name, label, opts) => `
      <div class="filter-group" role="group" aria-label="${esc(label)}">
        <span class="filter-group__label">${esc(label)}</span>
        <button type="button" class="filter-btn is-active" data-filter="${name}" data-value="">${esc(t(S.filterAll, lang))}</button>
        ${opts.map((o) => `<button type="button" class="filter-btn" data-filter="${name}" data-value="${esc(o.value)}">${esc(o.label)}</button>`).join('')}
      </div>`;

    const cards = items.map((p) => {
      const co = ctx.companies.find((c) => c.id === p.company);
      const photo = photoPicture(ctx.photos, `project-${p.id}`);
      return `<a class="project-card" href="${projectPath(p, lang)}" data-reveal data-sector="${esc(p.sector)}" data-company="${esc(p.company)}" data-country="${esc(p.country)}"${co ? ` style="--accent:${co.accent}"` : ''}>
        <div class="project-card__art${photo ? ' project-card__art--photo' : ''}">${photo || sectorArt(co?.artStyle || 'group', co?.accent, `pl-${p.id}`, { scene: true })}</div>
        <div class="project-card__body">
          <span class="project-card__meta">${esc(t(p.location, lang))}${p.year ? ` · ${esc(p.year)}` : ''}</span>
          <h2 class="project-card__title">${esc(t(p.title, lang))}</h2>
          ${co ? `<span class="project-card__co">${esc(t(co.name, lang))}</span>` : ''}
        </div>
      </a>`;
    }).join('');

    inner = `
      <div class="filters" data-filters>
        ${filterGroup('sector', t(S.filterSector, lang), sectorsUsed.map((sid) => ({ value: sid, label: t(ctx.sectors.items.find((x) => x.id === sid)?.title, lang) || sid })))}
        ${filterGroup('company', t(S.filterCompany, lang), cosUsed.map((cid) => ({ value: cid, label: t(ctx.companies.find((x) => x.id === cid)?.name, lang) || cid })))}
        ${filterGroup('country', t(S.filterCountry, lang), countriesUsed.map((cc) => ({ value: cc, label: cc })))}
      </div>
      <div class="project-grid" data-filter-list>${cards}</div>
      <p class="filters-empty" data-filters-empty hidden>${esc(t(S.noResults, lang))}</p>`;
  }

  const body = `
${pageHero(ctx, lang, { kicker: lang === 'tr' ? 'Portföy' : 'Portfolio', title: esc(t(P.heading, lang)), lead: t(P.intro, lang), crumbs: [{ name: t(P.heading, lang), path: r('projects', lang) }] })}
<section class="section"><div class="container">${inner}</div></section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(P.heading, lang),
    desc: t(P.intro, lang),
    body, activeNav: 'projects',
    schema: [breadcrumbSchema(ctx, [{ name: t(P.heading, lang), path: r('projects', lang) }])],
  };
}

export function projectDetail(ctx, lang, p) {
  const co = ctx.companies.find((c) => c.id === p.company);
  const sec = ctx.sectors.items.find((x) => x.id === p.sector);
  const path = projectPath(p, lang);
  const crumbs = [
    { name: t(ctx.projects.heading, lang), path: r('projects', lang) },
    { name: t(p.title, lang), path },
  ];
  const scope = (p.scope || []).map((s2) => `<li>${esc(t(s2, lang))}</li>`).join('');
  const body = `
${pageHero(ctx, lang, { kicker: `${t(p.location, lang)}${p.year ? ` · ${p.year}` : ''}`, title: esc(t(p.title, lang)), lead: t(p.summary, lang), crumbs, accent: co?.accent })}
${(() => { const ph = photoPicture(ctx.photos, `project-${p.id}`, { eager: true }); return ph ? `<div class="media-band" data-reveal>${ph}</div>` : ''; })()}
<section class="section">
  <div class="container">
    <div class="co-detail-grid">
      <div class="co-detail-main prose">
        <p data-reveal>${esc(t(p.body, lang))}</p>
        ${scope ? `<h2 class="co-sub">${lang === 'tr' ? 'Proje Kapsamı' : 'Project Scope'}</h2><ul class="cap-list">${scope}</ul>` : ''}
      </div>
      <aside class="co-side" data-reveal>
        <div class="co-contact">
          ${co ? `<h2>${esc(t(ctx.i18n.sections.filterCompany, lang))}</h2><a class="link-arrow" href="${companyPath(co, lang)}">${esc(t(co.name, lang))} ${icon('arrow', 16)}</a>` : ''}
          ${sec ? `<p class="co-side__meta">${esc(t(sec.title, lang))}</p>` : ''}
        </div>
      </aside>
    </div>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(p.title, lang),
    desc: t(p.summary, lang),
    body, activeNav: 'projects',
    schema: [breadcrumbSchema(ctx, crumbs)],
  };
}

/* ---------- Haberler ---------- */

export function newsIndex(ctx, lang) {
  const N = ctx.news;
  const items = published(N.items).sort((a, b) => (a.date < b.date ? 1 : -1));
  const inner = items.length
    ? `<div class="news-grid news-grid--index">${items.map((n) => `
        <a class="news-card" href="${newsPath(n, lang)}" data-reveal>
          <span class="news-card__date">${esc(formatDate(n.date, lang))}</span>
          <h2 class="news-card__title">${esc(t(n.title, lang))}</h2>
          <p class="news-card__excerpt">${esc(t(n.excerpt, lang))}</p>
          <span class="news-card__more">${esc(t(ctx.i18n.actions.readMore, lang))} ${icon('arrow', 16)}</span>
        </a>`).join('')}</div>`
    : emptyState(ctx, lang, t(N.empty, lang), 'creative');

  const body = `
${pageHero(ctx, lang, { kicker: lang === 'tr' ? 'Güncel' : 'Latest', title: esc(t(N.heading, lang)), lead: t(N.intro, lang), crumbs: [{ name: t(N.heading, lang), path: r('news', lang) }] })}
<section class="section"><div class="container">${inner}</div></section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(N.heading, lang),
    desc: t(N.intro, lang),
    body, activeNav: 'news',
    schema: [breadcrumbSchema(ctx, [{ name: t(N.heading, lang), path: r('news', lang) }])],
  };
}

export function newsDetail(ctx, lang, n) {
  const path = newsPath(n, lang);
  const crumbs = [
    { name: t(ctx.news.heading, lang), path: r('news', lang) },
    { name: t(n.title, lang), path },
  ];
  const paras = String(t(n.body, lang)).split('\n\n').map((p) => `<p>${esc(p)}</p>`).join('');
  const body = `
${pageHero(ctx, lang, { kicker: formatDate(n.date, lang), title: esc(t(n.title, lang)), lead: t(n.excerpt, lang), crumbs })}
<article class="section"><div class="container narrow prose" data-reveal>${paras}</div></article>
${ctaBand(ctx, lang)}`;

  return {
    title: t(n.title, lang),
    desc: t(n.excerpt, lang),
    body, activeNav: 'news', ogType: 'article',
    schema: [breadcrumbSchema(ctx, crumbs), articleSchema(ctx, lang, n, path)],
  };
}
