// Grup şirketleri: liste + iştirak detay şablonu
import { esc, t, published } from '../lib/util.mjs';
import { r, companyPath } from '../lib/routes.mjs';
import { pageHero, ctaBand, sectionHead, emptyState, icon, pendingChip } from '../lib/html.mjs';
import { sectorArt, monogram } from '../lib/art.mjs';
import { photoPicture } from '../lib/photos.mjs';
import { breadcrumbSchema } from '../lib/schema.mjs';

export function companiesIndex(ctx, lang) {
  const M = ctx.companiesMeta, A = ctx.i18n.actions;
  const panels = ctx.companies.map((co, i) => {
    const idx = String(i + 1).padStart(2, '0');
    const photo = photoPicture(ctx.photos, co.id);
    return `<a class="co-panel co-panel--index" href="${companyPath(co, lang)}" style="--accent:${co.accent}" data-reveal>
      <div class="co-panel__art${photo ? ' co-panel__art--photo' : ''}" aria-hidden="true">${photo || sectorArt(co.artStyle, co.accent, `ci${i}`, { scene: true })}</div>
      <div class="co-panel__body">
        <span class="co-panel__index">${idx}</span>
        <div class="co-panel__main">
          <span class="co-panel__sector">${esc(t(co.sector, lang))}</span>
          <h2 class="co-panel__name">${esc(t(co.name, lang))}</h2>
          <p class="co-panel__promise">${esc(t(co.promise, lang))}</p>
          <p class="co-panel__summary">${esc(t(co.summary, lang))}</p>
        </div>
        <span class="co-panel__cta">${esc(t(A.exploreCompany, lang))} ${icon('arrow', 18)}</span>
      </div>
    </a>`;
  }).join('');

  const body = `
${pageHero(ctx, lang, { kicker: lang === 'tr' ? 'İştiraklerimiz' : 'Our Subsidiaries', title: esc(t(M.heading, lang)), lead: t(M.intro, lang), crumbs: [{ name: t(M.heading, lang), path: r('companies', lang) }] })}
<section class="section section--flush">
  <div class="co-panels">${panels}</div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: t(M.heading, lang),
    desc: t(M.intro, lang),
    body, activeNav: 'companies',
    schema: [breadcrumbSchema(ctx, [{ name: t(M.heading, lang), path: r('companies', lang) }])],
  };
}

export function companyDetail(ctx, lang, co) {
  const { i18n } = ctx;
  const S = i18n.sections, A = i18n.actions;
  const path = companyPath(co, lang);
  const crumbs = [
    { name: t(ctx.companiesMeta.heading, lang), path: r('companies', lang) },
    { name: t(co.name, lang), path },
  ];

  const caps = co.capabilities.map((c) => `<li data-reveal><span class="cap-tick">${icon('check', 14)}</span>${esc(t(c, lang))}</li>`).join('');

  const relatedSector = ctx.sectors.items.find((s2) => s2.id === co.sectorId);
  const siblings = ctx.companies.filter((c) => c.id !== co.id).slice(0, 3);

  const contactBits = [];
  if (co.website) contactBits.push(`<a class="btn btn--gold" href="${esc(co.website)}" target="_blank" rel="noopener">${esc(t(A.visitWebsite, lang))} ${icon('external', 16)}</a>`);
  if (co.email) contactBits.push(`<a class="co-contact__line" href="mailto:${esc(co.email)}">${icon('mail', 16)}${esc(co.email)}</a>`);
  if (co.phone) contactBits.push(`<a class="co-contact__line" href="tel:${esc(co.phone.replace(/\s/g, ''))}">${icon('phone', 16)}${esc(co.phone)}</a>`);
  const contactHtml = contactBits.length ? contactBits.join('') : `<p class="co-contact__pending">${esc(t(ctx.site.contact.note, lang))}</p>`;

  const projects = published(ctx.projects.items).filter((p) => p.company === co.id);
  const projectsHtml = projects.length
    ? `<div class="project-grid">${projects.map((p) => `<a class="project-card" href="${lang === 'tr' ? `/projeler/${p.slug.tr}/` : `/en/projects/${p.slug.en}/`}" data-reveal>
        <div class="project-card__body"><span class="project-card__meta">${esc(t(p.location, lang))}${p.year ? ` · ${esc(p.year)}` : ''}</span><h3 class="project-card__title">${esc(t(p.title, lang))}</h3></div></a>`).join('')}</div>`
    : emptyState(ctx, lang, t(ctx.projects.empty, lang), 'architecture');

  const heroPhoto = photoPicture(ctx.photos, co.id, { eager: true });
  const body = `
<section class="co-hero" style="--accent:${co.accent}">
  <div class="co-hero__art${heroPhoto ? ' co-hero__art--photo' : ''}" aria-hidden="true">${heroPhoto || sectorArt(co.artStyle, co.accent, 'cohero', { scene: true })}</div>
  <div class="co-hero__shade" aria-hidden="true"></div>
  <div class="container co-hero__content">
    ${ctx.breadcrumbsHtml(ctx, lang, crumbs)}
    <span class="co-hero__sector" data-reveal>${esc(t(co.sector, lang))}</span>
    <h1 class="co-hero__name" data-reveal>${esc(t(co.name, lang))}</h1>
    <p class="co-hero__promise" data-reveal>${esc(t(co.promise, lang))}</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="co-detail-grid">
      <div class="co-detail-main prose">
        <p class="kicker" data-reveal>${esc(t(S.aboutCompany, lang))}</p>
        <p class="co-about" data-reveal>${esc(t(co.about, lang))}</p>
        <h2 class="co-sub" data-reveal>${esc(t(S.capabilities, lang))}</h2>
        <ul class="cap-list">${caps}</ul>
        <h2 class="co-sub" data-reveal>${esc(t(S.qualityApproach, lang))}</h2>
        <p data-reveal>${esc(t(S.qualityText, lang))}</p>
        <div class="co-pending-row" data-reveal>
          <div class="co-pending"><h3>${esc(t(S.certificates, lang))}</h3><p>${esc(t(S.certificatesPending, lang))}</p></div>
          <div class="co-pending"><h3>${esc(t(S.markets, lang))}</h3><p>${esc(t(S.marketsPending, lang))}</p></div>
          <div class="co-pending"><h3>${esc(t(S.gallery, lang))}</h3><p>${esc(t(S.galleryPending, lang))}</p></div>
        </div>
      </div>
      <aside class="co-side" data-reveal>
        <div class="co-contact" style="--accent:${co.accent}">
          <h2>${esc(t(S.companyContact, lang))}</h2>
          ${contactHtml}
          <a class="link-arrow" href="${r('contact', lang)}">${esc(t(A.contactUs, lang))} ${icon('arrow', 16)}</a>
        </div>
        ${relatedSector ? `<div class="co-sectorbox"><h2>${esc(t(i18n.nav.sectors, lang))}</h2><p>${esc(t(relatedSector.title, lang))}</p><a class="link-arrow" href="${r('sectors', lang)}">${esc(t(i18n.nav.sectors, lang))} ${icon('arrow', 16)}</a></div>` : ''}
      </aside>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="container">
    ${sectionHead(lang === 'tr' ? 'Portföy' : 'Portfolio', esc(lang === 'tr' ? 'Projeler' : 'Projects'), '')}
    ${projectsHtml}
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead(lang === 'tr' ? 'Grup' : 'Group', esc(lang === 'tr' ? 'Diğer Grup Şirketleri' : 'Other Group Companies'), '')}
    <div class="mini-co-grid">${siblings.map((s2) => `
      <a class="mini-co" href="${companyPath(s2, lang)}" style="--accent:${s2.accent}" data-reveal>
        <span class="mini-co__name">${esc(t(s2.name, lang))}</span>
        <span class="mini-co__sector">${esc(t(s2.sector, lang))}</span>
        ${icon('arrow', 16, 'mini-co__arrow icon')}
      </a>`).join('')}</div>
  </div>
</section>
${ctaBand(ctx, lang)}`;

  return {
    title: `${t(co.name, lang)} — ${t(co.sector, lang)}`,
    desc: t(co.summary, lang),
    body, activeNav: 'companies',
    bodyClass: 'page-company has-hero',
    schema: [
      breadcrumbSchema(ctx, crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: t(co.name, lang),
        description: t(co.summary, lang),
        parentOrganization: { '@type': 'Organization', name: ctx.site.name },
        url: ctx.site.domain + path,
      },
    ],
  };
}
