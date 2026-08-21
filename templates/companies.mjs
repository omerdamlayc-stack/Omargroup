// OMAR GROUP — grup şirketleri: liste + iştirak detay şablonu
import { esc, t, upper } from '../lib/util.mjs';
import { ROUTES, companyUrl, projectUrl } from '../lib/routes.mjs';
import { page, pageHero, ctaBand, sectionHead, breadcrumbSchema, breadcrumbNav, arrow } from './layout.mjs';
import { companyPanels, projectCards } from './home.mjs';

/* ── Liste ──────────────────────────────────────────────────────── */
export function companiesIndex(ctx) {
  const { lang, i18n, data } = ctx;
  const label = t(i18n.nav.companies, lang);
  const crumbs = [
    { name: t(i18n.nav.home, lang), url: ROUTES.home[lang] },
    { name: label }
  ];

  const introTR =
    'Grup şirketlerimiz birer hizmet birimi değil; kendi pazarında rekabet eden, kendi markasını taşıyan bağımsız uzmanlık kuruluşlarıdır. Onları bir grup yapan şey, ortak değerler ve birbirini tamamlayan kabiliyetlerdir.';
  const introEN =
    'Our group companies are not service units — they are independent, specialist organisations competing in their own markets under their own brands. What makes them a group is shared values and complementary capabilities.';

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead: lang === 'tr' ? introTR : introEN,
    crumbs
  })}
<section class="section section--flush" style="padding-bottom:var(--section-y)">
  ${companyPanels(ctx, data.subsidiaries)}
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP grup şirketleri: OMAR AHŞAP, ODAK GLOBAL, OMAR ELEKTRİK, OMAR AJANS, ART KİMYA, OMAR TRADECO ve OMART DESIGN.'
        : 'OMAR GROUP companies: OMAR WOOD, ODAK GLOBAL, OMAR ELEKTRİK, OMAR AJANS, ART KİMYA, OMAR TRADECO and OMART DESIGN.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── İştirak detay ──────────────────────────────────────────────── */
export function companyDetail(ctx, co) {
  const { lang, i18n, data, site } = ctx;
  const name = t(co.name, lang);
  const crumbs = [
    { name: t(i18n.nav.home, lang), url: ROUTES.home[lang] },
    { name: t(i18n.nav.companies, lang), url: ROUTES.companies[lang] },
    { name }
  ];
  const S = (k) => esc(t(i18n.sections[k], lang));

  const siteBtn =
    co.website?.status === 'live' && co.website.url
      ? `<a class="btn" href="${esc(co.website.url)}" target="_blank" rel="noopener">${esc(t(i18n.actions.visitWebsite, lang))} ${arrow()}</a>`
      : '';

  const hero = `<section class="page-hero page-hero--co" style="--accent:${co.accent}">
  ${ctx.art.atmosphere(co.theme, co.accent)}
  <div class="container">
    <div class="page-hero-inner">
      ${breadcrumbNav(ctx, crumbs)}
      <span class="kicker" data-reveal style="color:${co.accent}">${esc(upper(t(co.sector, lang), lang))}</span>
      <h1 data-reveal style="--reveal-delay:.08s">${esc(name)}</h1>
      <p class="lead" data-reveal style="--reveal-delay:.16s">${esc(t(co.tagline, lang))}</p>
      ${siteBtn ? `<div class="hero-actions" data-reveal style="--reveal-delay:.24s">${siteBtn}</div>` : ''}
    </div>
  </div>
</section>`;

  const fields = (co.fields || [])
    .map(
      (f, i) => `<li data-reveal style="--reveal-delay:${(i * 0.05).toFixed(2)}s"><span class="fl-num">${String(i + 1).padStart(2, '0')}</span><span>${esc(t(f, lang))}</span></li>`
    )
    .join('');

  const caps = (co.capabilities || [])
    .map(
      (c, i) => `<div class="info-card" data-reveal style="--reveal-delay:${(i * 0.07).toFixed(2)}s"><p style="color:var(--ink)">${esc(t(c, lang))}</p></div>`
    )
    .join('');

  const aboutSec = `<section class="section">
  <div class="container">
    <div class="two-col">
      <div class="sticky-aside">
        <span class="kicker" data-reveal style="color:${co.accent}">${lang === 'tr' ? 'Marka Tanımı' : 'Brand Definition'}</span>
        <h2 data-reveal style="--reveal-delay:.08s">${esc(t(co.summary, lang))}</h2>
      </div>
      <div>
        <div class="prose" data-reveal><p>${esc(t(co.about, lang))}</p></div>
        <h3 style="margin:2.6rem 0 1.2rem" data-reveal>${S('fieldsOfActivity')}</h3>
        <ul class="feature-list" style="--accent:${co.accent}">${fields}</ul>
      </div>
    </div>
  </div>
</section>`;

  const capsSec = caps
    ? `<section class="section" style="background:var(--bg-1);padding-block:clamp(3rem,7vw,5.5rem)">
  <div class="container">
    ${sectionHead(ctx, { kicker: t(i18n.sections.capabilities, lang), title: esc(lang === 'tr' ? 'Sahada kanıtlanmış kabiliyetler' : 'Capabilities proven in the field') })}
    <div class="grid-3">${caps}</div>
  </div>
</section>`
    : '';

  const synergySec = co.synergy
    ? `<section class="section section--flush" style="padding-block:clamp(3rem,7vw,5rem)">
  <div class="container">
    <div class="info-card" data-reveal style="padding:2.4rem;border-left:3px solid ${co.accent}">
      <span class="kicker kicker--bare" style="color:${co.accent}">${S('synergyRole')}</span>
      <p style="font-size:1.15rem;color:var(--ink);line-height:1.7">${esc(t(co.synergy, lang))}</p>
    </div>
  </div>
</section>`
    : '';

  // İlgili projeler (varsa)
  const projects = data.projects.filter((p) => p.companyId === co.id && (!p.draft || site.showDraftBadges));
  const projectsSec = projects.length
    ? `<section class="section">
  <div class="container">
    ${sectionHead(ctx, { kicker: t(i18n.sections.projectsKicker, lang), title: esc(lang === 'tr' ? 'Projelerden' : 'From the projects') })}
    ${projectCards(ctx, projects, { limit: 3 })}
  </div>
</section>`
    : '';

  // Pazarlar / sertifikalar / galeri — veri doğrulanana kadar zarif "hazırlanıyor" notu (yalnızca taslak modunda)
  const pendingBits = [];
  if (co.markets?.status === 'pending') pendingBits.push(t(i18n.sections.markets, lang));
  if (co.certificates?.status === 'pending') pendingBits.push(t(i18n.sections.certificates, lang));
  if (co.gallery?.status === 'pending') pendingBits.push(t(i18n.sections.gallery, lang));
  const pendingSec =
    site.showDraftBadges && pendingBits.length
      ? `<section class="section section--flush" style="padding-bottom:clamp(3rem,7vw,5rem)"><div class="container">
  <p class="badge-pending">${esc(pendingBits.join(' · '))} — ${esc(t(i18n.misc.pendingData, lang))}</p>
</div></section>`
      : '';

  // Kalite yaklaşımı (ortak metin, iştirak adıyla)
  const qualityTR = `${name}; süreçlerini OMAR GROUP kalite ilkeleri doğrultusunda yürütür: ölçülebilir standartlar, izlenebilir üretim ve teslimat, düzenli iç denetim ve sürekli iyileştirme. Hedef pazarların uluslararası gereklilikleri, ürün ve hizmet tasarımının en başında dikkate alınır.`;
  const qualityEN = `${name} runs its processes according to OMAR GROUP quality principles: measurable standards, traceable production and delivery, regular internal audits and continuous improvement. The international requirements of target markets are considered from the very start of product and service design.`;
  const qualitySec = `<section class="section section--paper">
  <div class="container">
    <div class="two-col">
      <div>
        <span class="kicker" data-reveal>${S('qualityApproach')}</span>
        <h2 data-reveal style="--reveal-delay:.08s;margin-top:1rem">${lang === 'tr' ? 'Ölçülebilir, izlenebilir, sürdürülebilir' : 'Measurable, traceable, sustainable'}</h2>
      </div>
      <div class="prose prose--paper" data-reveal><p>${esc(lang === 'tr' ? qualityTR : qualityEN)}</p></div>
    </div>
  </div>
</section>`;

  // Diğer grup şirketleri
  const others = data.subsidiaries.filter((c) => c.id !== co.id);
  const othersSec = `<section class="section">
  <div class="container">
    ${sectionHead(ctx, { kicker: 'OMAR GROUP', title: S('otherCompanies') })}
    <div class="sector-cos" data-reveal>
      ${others
        .map(
          (c) => `<a class="chip" style="--chip-accent:${c.accent};font-size:.86rem;padding:.55rem 1.1rem" href="${companyUrl(c, lang)}"><i></i>${esc(t(c.name, lang))}</a>`
        )
        .join('')}
    </div>
  </div>
</section>`;

  const body = [hero, aboutSec, capsSec, synergySec, projectsSec, qualitySec, pendingSec, othersSec, ctaBand(ctx)].join('\n');

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    description: t(co.summary, lang),
    parentOrganization: { '@type': 'Organization', name: 'OMAR GROUP' }
  };

  return page(ctx, {
    title: `${name} — ${t(co.sector, lang)}`,
    desc: t(co.summary, lang),
    body,
    schemas: [breadcrumbSchema(ctx, crumbs), orgSchema]
  });
}
