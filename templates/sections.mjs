// OMAR GROUP — faaliyet alanları, projeler, sürdürülebilirlik, haberler
import { esc, t, formatDate, paragraphs } from '../lib/util.mjs';
import { ROUTES, companyUrl, projectUrl, newsUrl } from '../lib/routes.mjs';
import { page, pageHero, ctaBand, sectionHead, breadcrumbSchema, arrow, draftBadge, breadcrumbNav } from './layout.mjs';
import { sectorGrid, projectCards, projectsEmpty, newsCards } from './home.mjs';

/* ── Faaliyet alanları ─────────────────────────────────────────── */
export function sectorsPage(ctx) {
  const { lang, i18n, data } = ctx;
  const label = t(i18n.nav.sectors, lang);
  const crumbs = [{ name: t(i18n.nav.home, lang), url: ROUTES.home[lang] }, { name: label }];
  const byId = Object.fromEntries(data.subsidiaries.map((c) => [c.id, c]));

  const rows = data.sectors
    .map((s, i) => {
      const cos = (s.companyIds || []).map((id) => byId[id]).filter(Boolean);
      return `<article class="co-panel" data-reveal style="--co-accent:${cos[0]?.accent || 'var(--gold)'}">
  <div class="co-panel-bg">${ctx.art.atmosphere(s.theme, cos[0]?.accent)}</div>
  <div class="co-panel-inner">
    <div class="co-id">
      <span class="co-index">${String(i + 1).padStart(2, '0')}</span>
      <h2 class="co-name" style="font-size:clamp(1.6rem,3.2vw,2.4rem)">${esc(t(s.title, lang))}</h2>
    </div>
    <div class="co-copy"><p class="co-tagline">${esc(t(s.summary, lang))}</p></div>
    <div class="co-cta" style="position:relative;z-index:3">
      <div class="sector-cos">
        ${cos
          .map(
            (c) => `<a class="chip" style="--chip-accent:${c.accent}" href="${companyUrl(c, lang)}"><i></i>${esc(t(c.name, lang))}</a>`
          )
          .join('')}
      </div>
    </div>
  </div>
</article>`;
    })
    .join('\n');

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Yedi sektörde uzmanlaşmış yapımız; her alanda ilgili grup şirketinin bağımsız gücüyle çalışır.'
        : 'Specialised across seven sectors, each field is served by the independent strength of the relevant group company.',
    crumbs
  })}
<section class="section section--flush" style="padding-bottom:var(--section-y)">
  <div class="co-panels">${rows}</div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP faaliyet alanları: mobilya ve üretim, mimari, elektrik ve enerji, kimya, uluslararası ticaret, medya ve marka, yatırım ve proje geliştirme.'
        : 'OMAR GROUP fields of activity: furniture and manufacturing, architecture, electrical and energy, chemicals, international trade, media and brand, investment and project development.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Projeler ──────────────────────────────────────────────────── */
export function projectsIndex(ctx) {
  const { lang, i18n, data, site } = ctx;
  const label = t(i18n.nav.projects, lang);
  const crumbs = [{ name: t(i18n.nav.home, lang), url: ROUTES.home[lang] }, { name: label }];
  const items = data.projects.filter((p) => !p.draft || site.showDraftBadges);
  const M = (k) => esc(t(i18n.misc[k], lang));

  let filters = '';
  if (items.length) {
    const uniq = (arr) => [...new Set(arr.filter(Boolean))];
    const sectorsUsed = uniq(items.map((p) => p.sectorId));
    const cosUsed = uniq(items.map((p) => p.companyId));
    const countries = uniq(items.map((p) => p.country));
    const byId = Object.fromEntries(data.subsidiaries.map((c) => [c.id, c]));
    const secById = Object.fromEntries(data.sectors.map((s) => [s.id, s]));
    const group = (name, label, opts) => `<div class="filter-group" role="group" aria-label="${label}">
  <span class="filter-label">${label}</span>
  <button class="filter-btn" data-group="${name}" data-value="*" aria-pressed="true">${M('filterAll')}</button>
  ${opts.map(([v, l]) => `<button class="filter-btn" data-group="${name}" data-value="${esc(v)}" aria-pressed="false">${esc(l)}</button>`).join('')}
</div>`;
    filters = `<div class="filter-bar" data-filters>
  ${sectorsUsed.length > 1 ? group('sector', M('filterBySector'), sectorsUsed.map((s) => [s, t(secById[s]?.title, lang) || s])) : ''}
  ${cosUsed.length > 1 ? group('company', M('filterByCompany'), cosUsed.map((c) => [c, t(byId[c]?.name, lang) || c])) : ''}
  ${countries.length > 1 ? group('country', M('filterByCountry'), countries.map((c) => [c, c])) : ''}
</div>
<p class="empty-text" data-no-results style="display:none">${M('noFilterResults')}</p>`;
  }

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Grup şirketlerimizin tamamladığı seçkin işler; sektöre, ülkeye ve şirkete göre tek portföyde.'
        : 'Selected work completed by our group companies — one portfolio, filterable by sector, country and company.',
    crumbs,
    theme: 'architecture'
  })}
<section class="section">
  <div class="container">
    ${filters}
    ${items.length ? projectCards(ctx, items) : projectsEmpty(ctx)}
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP proje portföyü: grup şirketlerinin mobilya, mimari, elektrik, kimya ve ticaret alanlarında tamamladığı seçkin projeler.'
        : 'OMAR GROUP project portfolio: selected projects completed by group companies in furniture, architecture, electrical, chemicals and trade.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

export function projectDetail(ctx, p) {
  const { lang, i18n, data } = ctx;
  const title = t(p.title, lang);
  const byId = Object.fromEntries(data.subsidiaries.map((c) => [c.id, c]));
  const co = byId[p.companyId];
  const sec = data.sectors.find((s) => s.id === p.sectorId);
  const crumbs = [
    { name: t(i18n.nav.home, lang), url: ROUTES.home[lang] },
    { name: t(i18n.nav.projects, lang), url: ROUTES.projects[lang] },
    { name: title }
  ];
  const M = (k) => esc(t(i18n.misc[k], lang));

  const facts = [
    p.location ? [M('location'), esc(t(p.location, lang))] : null,
    p.year ? [M('year'), String(p.year)] : null,
    co ? [M('company'), `<a href="${companyUrl(co, lang)}" style="color:var(--gold)">${esc(t(co.name, lang))}</a>`] : null,
    sec ? [M('sector'), esc(t(sec.title, lang))] : null
  ].filter(Boolean);

  const gallery = (p.images || [])
    .map(
      (src, i) => `<figure class="project-media" style="border-radius:14px;overflow:clip;aspect-ratio:16/9" data-reveal>
  <img src="${esc(src)}" alt="${esc(title)} — ${i + 1}" loading="lazy" decoding="async">
</figure>`
    )
    .join('');

  const body = `
${pageHero(ctx, {
    kicker: `${t(i18n.sections.projectsKicker, lang)}${p.draft ? ' ' : ''}`,
    title: esc(title),
    lead: t(p.summary, lang),
    crumbs,
    theme: co?.theme || 'architecture',
    accent: co?.accent,
    extra: p.draft ? `<div data-reveal>${draftBadge(ctx)}</div>` : ''
  })}
<section class="section">
  <div class="container">
    <div class="two-col">
      <div class="sticky-aside">
        <div class="info-card">
          ${facts
            .map(
              ([k, v]) => `<div style="display:grid;gap:.15rem;padding:.5rem 0;border-bottom:1px solid var(--line)">
            <span style="font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-faint)">${k}</span>
            <span>${v}</span>
          </div>`
            )
            .join('')}
        </div>
      </div>
      <div style="display:grid;gap:1.6rem">
        <div class="prose" data-reveal>${paragraphs(t(p.body, lang))}</div>
        ${gallery}
      </div>
    </div>
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title,
    desc: t(p.summary, lang),
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Sürdürülebilirlik ─────────────────────────────────────────── */
export function sustainability(ctx) {
  const { lang, i18n, data, site } = ctx;
  const label = t(i18n.nav.sustainability, lang);
  const crumbs = [{ name: t(i18n.nav.home, lang), url: ROUTES.home[lang] }, { name: label }];

  const introTR =
    'Sürdürülebilirliği bir iletişim başlığı olarak değil, bir yönetim disiplini olarak ele alıyoruz. Her değerimiz için hedefimiz aynı: söylemek değil, ölçmek; ölçmek ve yayınlamak.';
  const introEN =
    'We treat sustainability as a management discipline, not a communications theme. For each of our values the goal is the same: not to declare, but to measure — and to publish what we measure.';

  const noteTR = 'Bu sayfadaki her değer başlığının altında, ilgili ölçülebilir proje ve veriler doğrulandıkça yayınlanacaktır (ör. enerji tüketimi, atık azaltımı, eğitim saatleri, denetim sonuçları).';
  const noteEN = 'Under each value on this page, measurable projects and data will be published as they are verified (e.g. energy consumption, waste reduction, training hours, audit results).';

  const cards = data.values
    .map((v, i) => {
      const ev = (v.evidence || [])
        .map((e) => `<div class="value-evidence">${esc(t(e.text ?? e, lang))}</div>`)
        .join('');
      const pend =
        !v.evidence?.length && site.showDraftBadges
          ? `<div class="value-evidence">${esc(t(i18n.misc.pendingData, lang))}</div>`
          : '';
      return `<div class="value-card" data-reveal style="--reveal-delay:${((i % 4) * 0.06).toFixed(2)}s">
  <span class="value-num">${String(i + 1).padStart(2, '0')}</span>
  <h3 class="value-title">${esc(t(v.title, lang))}</h3>
  <p class="value-text">${esc(t(v.text, lang))}</p>
  ${ev}${pend}
</div>`;
    })
    .join('');

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead: lang === 'tr' ? introTR : introEN,
    crumbs,
    theme: 'homecare',
    accent: '#63ADA2'
  })}
<section class="section section--paper">
  <div class="container">
    <div class="values-grid">${cards}</div>
    <p class="muted" style="margin-top:2rem;font-size:.88rem" data-reveal>${esc(lang === 'tr' ? noteTR : noteEN)}</p>
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP sürdürülebilirlik ve değerler: güven, kalite, yenilikçilik, sürdürülebilirlik, etik yönetim ve uluslararası standartlar — ölçülebilir hedeflerle.'
        : 'OMAR GROUP sustainability and values: trust, quality, innovation, sustainability, ethical governance and international standards — with measurable goals.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Haberler ──────────────────────────────────────────────────── */
export function newsIndex(ctx) {
  const { lang, i18n, data, site } = ctx;
  const label = t(i18n.nav.news, lang);
  const crumbs = [{ name: t(i18n.nav.home, lang), url: ROUTES.home[lang] }, { name: label }];
  const items = data.news
    .filter((n) => !n.draft || site.showDraftBadges)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const listing = items.length
    ? newsCards(ctx, items, { limit: items.length })
    : `<div class="empty-state" data-reveal>
  <h3 class="empty-title">${esc(t(i18n.misc.newsEmptyTitle, lang))}</h3>
  <p class="empty-text">${esc(t(i18n.misc.newsEmptyText, lang))}</p>
</div>`;

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Yatırımlar, iş birlikleri, projeler, fuarlar ve grup şirketlerinden gelişmeler.'
        : 'Investments, partnerships, projects, trade fairs and updates from our group companies.',
    crumbs,
    theme: 'creative',
    accent: '#CE7059'
  })}
<section class="section"><div class="container">${listing}</div></section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP haber merkezi: yeni yatırımlar, iş birlikleri, projeler, fuarlar, ihracat faaliyetleri ve grup şirketlerinden gelişmeler.'
        : 'OMAR GROUP newsroom: new investments, partnerships, projects, trade fairs, export activities and updates from group companies.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

export function newsDetail(ctx, n) {
  const { lang, i18n, site } = ctx;
  const title = t(n.title, lang);
  const crumbs = [
    { name: t(i18n.nav.home, lang), url: ROUTES.home[lang] },
    { name: t(i18n.nav.news, lang), url: ROUTES.news[lang] },
    { name: title }
  ];
  const base = site.siteUrl?.status === 'live' ? site.siteUrl.value.replace(/\/$/, '') : '';

  const article = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: title,
    datePublished: n.date,
    inLanguage: lang,
    description: t(n.summary, lang),
    author: { '@type': 'Organization', name: 'OMAR GROUP' },
    publisher: { '@type': 'Organization', name: 'OMAR GROUP' },
    ...(base ? { mainEntityOfPage: base + newsUrl(n, lang) } : {})
  };

  const body = `
${pageHero(ctx, {
    kicker: `${t(n.categoryLabel, lang)} · ${formatDate(n.date, lang)}`,
    title: esc(title),
    lead: t(n.summary, lang),
    crumbs,
    theme: 'creative',
    accent: '#CE7059',
    extra: n.draft ? `<div data-reveal>${draftBadge(ctx)}</div>` : ''
  })}
<section class="section">
  <div class="container">
    <article class="prose" data-reveal>${paragraphs(t(n.body, lang))}</article>
    <div style="margin-top:3rem" data-reveal>
      <a class="link-more" href="${ROUTES.news[lang]}">${esc(t(i18n.actions.allNews, lang))} ${arrow(15)}</a>
    </div>
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title,
    desc: t(n.summary, lang),
    body,
    ogType: 'article',
    schemas: [breadcrumbSchema(ctx, crumbs), article]
  });
}
