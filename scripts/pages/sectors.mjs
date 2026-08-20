// Faaliyet alanları
import { esc, t } from '../lib/util.mjs';
import { r, companyPath } from '../lib/routes.mjs';
import { pageHero, ctaBand, icon } from '../lib/html.mjs';
import { breadcrumbSchema } from '../lib/schema.mjs';

export function sectorsPage(ctx, lang) {
  const M = ctx.sectorsMeta, S = ctx.i18n.sections;
  const rows = ctx.sectors.items.map((sec, i) => {
    const rel = sec.companies
      .map((cid) => ctx.companies.find((c) => c.id === cid))
      .filter(Boolean);
    return `<div class="sector-row" data-reveal>
      <span class="sector-row__no">${String(i + 1).padStart(2, '0')}</span>
      <span class="sector-row__icon">${icon(sec.icon, 30)}</span>
      <div class="sector-row__main">
        <h2>${esc(t(sec.title, lang))}</h2>
        <p>${esc(t(sec.text, lang))}</p>
      </div>
      <div class="sector-row__cos">
        <span class="sector-row__coslabel">${esc(t(S.relatedCompanies, lang))}</span>
        ${rel.map((c) => `<a href="${companyPath(c, lang)}" style="--accent:${c.accent}">${esc(t(c.name, lang))} ${icon('arrow', 14)}</a>`).join('')}
      </div>
    </div>`;
  }).join('');

  const body = `
${pageHero(ctx, lang, { kicker: lang === 'tr' ? 'Uzmanlık' : 'Expertise', title: esc(t(M.heading, lang)), lead: t(M.intro, lang), crumbs: [{ name: t(M.heading, lang), path: r('sectors', lang) }] })}
<section class="section">
  <div class="container">
    <div class="sector-rows">${rows}</div>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(M.heading, lang),
    desc: t(M.intro, lang),
    body, activeNav: 'sectors',
    schema: [breadcrumbSchema(ctx, [{ name: t(M.heading, lang), path: r('sectors', lang) }])],
  };
}
