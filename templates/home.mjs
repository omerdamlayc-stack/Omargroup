// OMAR GROUP — ana sayfa
import { esc, t, formatDate, upper } from '../lib/util.mjs';
import { synergyDiagram, globe, mark } from '../lib/art.mjs';
import { ROUTES, companyUrl, projectUrl, newsUrl } from '../lib/routes.mjs';
import { page, sectionHead, ctaBand, arrow, draftBadge } from './layout.mjs';

export function companyPanels(ctx, companies) {
  const { lang, i18n } = ctx;
  return `<div class="co-panels">
${companies
  .map((c, i) => {
    const url = companyUrl(c, lang);
    const num = String(i + 1).padStart(2, '0');
    const site =
      c.website?.status === 'live' && c.website.url
        ? `<a class="link-more" href="${esc(c.website.url)}" target="_blank" rel="noopener">${esc(t(i18n.actions.visitWebsite, lang))} ${arrow(15)}</a>`
        : '';
    return `<article class="co-panel" style="--co-accent:${c.accent}" data-reveal>
  <div class="co-panel-bg">${ctx.art.atmosphere(c.theme, c.accent)}</div>
  <a class="co-link-cover" href="${url}" aria-label="${esc(t(c.name, lang))} — ${esc(t(i18n.actions.exploreCompany, lang))}"></a>
  <div class="co-panel-inner">
    <div class="co-id">
      <span class="co-index">${num} — ${esc(upper(t(c.sector, lang), lang))}</span>
      <h3 class="co-name">${esc(t(c.name, lang))}</h3>
    </div>
    <div class="co-copy">
      <p class="co-tagline">${esc(t(c.tagline, lang))}</p>
      <p class="co-summary">${esc(t(c.summary, lang))}</p>
    </div>
    <div class="co-cta">
      <span class="co-arrow">${arrow(20)}</span>
      ${site}
    </div>
  </div>
</article>`;
  })
  .join('\n')}
</div>`;
}

export function statsBlock(ctx) {
  const { lang, data, i18n } = ctx;
  const live = data.stats.filter((s) => s.verified && s.value != null);
  if (!live.length) return '';
  const cells = live
    .map(
      (s, i) => `<div class="stat" data-reveal style="--reveal-delay:${(i * 0.08).toFixed(2)}s">
  <div class="stat-value" data-count="${s.value}" data-suffix="${esc(s.suffix || '')}" data-count-text="${s.value}${esc(s.suffix || '')}">${s.value}${esc(s.suffix || '')}</div>
  <div class="stat-label">${esc(t(s.label, lang))}</div>
</div>`
    )
    .join('');
  const pendingNote = ctx.site.showDraftBadges && data.stats.some((s) => !s.verified)
    ? `<p class="stats-note">${esc(t(i18n.misc.pendingData, lang))}</p>`
    : '';
  return `<div class="stats">${cells}</div>${pendingNote}`;
}

export function sectorGrid(ctx, { compact = false } = {}) {
  const { lang, data, i18n } = ctx;
  const byId = Object.fromEntries(data.subsidiaries.map((c) => [c.id, c]));
  return `<div class="sector-grid">
${data.sectors
  .map((s, i) => {
    const cos = (s.companyIds || [])
      .map((id) => byId[id])
      .filter(Boolean)
      .map(
        (c) =>
          `<a class="chip" style="--chip-accent:${c.accent}" href="${companyUrl(c, lang)}"><i></i>${esc(t(c.name, lang))}</a>`
      )
      .join('');
    return `<div class="sector-card" data-reveal style="--reveal-delay:${((i % 3) * 0.07).toFixed(2)}s">
  <span class="sector-num">${String(i + 1).padStart(2, '0')}</span>
  <div class="sector-body">
    <h3 class="sector-title">${esc(t(s.title, lang))}</h3>
    ${compact ? '' : `<p class="sector-summary">${esc(t(s.summary, lang))}</p>`}
    <div class="sector-cos">${cos}</div>
  </div>
</div>`;
  })
  .join('\n')}
</div>`;
}

export function globalSection(ctx) {
  const { lang, i18n, data } = ctx;
  const S = (k) => t(i18n.sections[k], lang);
  const offices = data.locations
    .filter((l) => l.verified)
    .map((l) => {
      const addr = l.address?.status === 'live' && l.address.value ? `<span class="office-line">${esc(l.address.value)}</span>` : '';
      return `<div class="office" data-reveal>
  <span class="office-country">${esc(t(l.country, lang))}</span>
  <span class="office-city">${esc(t(l.city, lang))}</span>
  <span class="office-role">${esc(t(l.role, lang))}</span>
  ${addr}
</div>`;
    })
    .join('');
  return `<section class="section">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: S('globalKicker'),
      title: esc(S('globalTitle')),
      lead:
        lang === 'tr'
          ? 'Yerel üretim gücümüzü uluslararası bağlantılarımızla birleştiriyoruz.'
          : 'We combine our local production strength with our international connections.'
    })}
    <div class="global-grid">
      <div data-reveal>${globe()}</div>
      <div class="office-list">${offices}</div>
    </div>
  </div>
</section>`;
}

export function newsCards(ctx, items, { limit = 3 } = {}) {
  const { lang, i18n } = ctx;
  const list = items.slice(0, limit);
  return `<div class="news-grid">
${list
  .map(
    (n, i) => `<article class="news-card" data-reveal style="--reveal-delay:${(i * 0.08).toFixed(2)}s">
  <div class="news-meta">
    <span class="news-cat">${esc(t(n.categoryLabel, lang))}</span>
    <time datetime="${esc(n.date)}">${esc(formatDate(n.date, lang))}</time>
    ${n.draft ? draftBadge(ctx) : ''}
  </div>
  <h3 class="news-title"><a href="${newsUrl(n, lang)}">${esc(t(n.title, lang))}</a></h3>
  <p class="news-summary">${esc(t(n.summary, lang))}</p>
</article>`
  )
  .join('\n')}
</div>`;
}

export function projectsEmpty(ctx) {
  const { lang, i18n } = ctx;
  return `<div class="empty-state" data-reveal>
  ${mark(56)}
  <h3 class="empty-title">${esc(t(i18n.misc.projectsEmptyTitle, lang))}</h3>
  <p class="empty-text">${esc(t(i18n.misc.projectsEmptyText, lang))}</p>
  <a class="link-more" href="${ROUTES.contact[lang]}">${esc(t(i18n.actions.getInTouch, lang))} ${arrow(15)}</a>
</div>`;
}

export function projectCards(ctx, items, { limit = 0 } = {}) {
  const { lang, i18n, data } = ctx;
  const byId = Object.fromEntries(data.subsidiaries.map((c) => [c.id, c]));
  const list = limit ? items.slice(0, limit) : items;
  return `<div class="project-grid">
${list
  .map((p, i) => {
    const co = byId[p.companyId];
    const media = p.images && p.images.length
      ? `<img src="${esc(p.images[0])}" alt="${esc(t(p.title, lang))}" loading="lazy" decoding="async">`
      : ctx.art.atmosphere(co?.theme || 'group', co?.accent);
    return `<article class="project-card" data-sector="${esc(p.sectorId || '')}" data-company="${esc(p.companyId || '')}" data-country="${esc(p.country || '')}" data-reveal style="--reveal-delay:${((i % 3) * 0.08).toFixed(2)}s">
  <div class="project-media">${media}</div>
  <div class="project-body">
    <div class="project-meta">
      ${p.year ? `<span>${p.year}</span>` : ''}
      ${p.location ? `<span>${esc(t(p.location, lang))}</span>` : ''}
      ${co ? `<span>${esc(t(co.name, lang))}</span>` : ''}
      ${p.draft ? draftBadge(ctx) : ''}
    </div>
    <h3 class="project-title"><a class="co-link-cover" href="${projectUrl(p, lang)}"></a>${esc(t(p.title, lang))}</h3>
    <p class="news-summary">${esc(t(p.summary, lang))}</p>
  </div>
</article>`;
  })
  .join('\n')}
</div>`;
}

export function home(ctx) {
  const { lang, i18n, site, data } = ctx;
  const S = (k) => t(i18n.sections[k], lang);
  const A = (k) => esc(t(i18n.actions[k], lang));

  // ── Hero ──
  const heroVideo =
    site.hero?.video?.status === 'live' && site.hero.video.src
      ? `<video class="hero-video" autoplay muted loop playsinline ${site.hero.video.poster ? `poster="${esc(site.hero.video.poster)}"` : ''}><source src="${esc(site.hero.video.src)}" type="video/mp4"></video>`
      : '';
  const tagline = t(site.brand.tagline, lang);
  const heroTitle = tagline
    .split('. ')
    .map((s, i, a) => {
      const seg = s.endsWith('.') || i === a.length - 1 ? s : s + '.';
      return i === 1 ? `<span class="gold-line">${esc(seg)}</span>` : esc(seg);
    })
    .join('<br>');

  const hero = `<section class="hero">
  <div class="hero-bg" data-parallax="0.18">${ctx.art.atmosphere('group')}${heroVideo}</div>
  <div class="container container--wide">
    <div class="hero-inner">
      <span class="kicker kicker--bare" data-reveal>OMAR GROUP</span>
      <h1 class="hero-title" data-reveal style="--reveal-delay:.1s">${heroTitle}</h1>
      <p class="hero-sub" data-reveal style="--reveal-delay:.2s">${esc(t(site.brand.subline, lang))}</p>
      <div class="hero-actions" data-reveal style="--reveal-delay:.3s">
        <a class="btn btn--gold" href="${ROUTES.about[lang]}">${A('discoverGroup')} ${arrow()}</a>
        <a class="btn" href="${ROUTES.companies[lang]}">${A('exploreCompanies')}</a>
      </div>
    </div>
  </div>
  <div class="scroll-hint" aria-hidden="true">${esc(t(i18n.actions.scrollDown, lang))}</div>
</section>`;

  // ── Giriş + göstergeler ──
  const introText =
    lang === 'tr'
      ? 'OMAR GROUP; farklı sektörlerde faaliyet gösteren uzman şirketleri, ortak değerler ve uzun vadeli bir büyüme vizyonu altında bir araya getirir. <strong>Üretim gücümüzü, uluslararası deneyimimizi ve girişimci yaklaşımımızı</strong> sürdürülebilir değer üretmek için kullanıyoruz.'
      : 'OMAR GROUP brings together specialist companies operating in different sectors under shared values and a long-term growth vision. <strong>We put our manufacturing strength, international experience and entrepreneurial approach</strong> to work creating sustainable value.';
  const introSec = `<section class="section">
  <div class="container">
    <div class="section-head" style="max-width:56rem">
      <span class="kicker" data-reveal>${esc(S('introKicker'))}</span>
      <h2 data-reveal style="--reveal-delay:.08s;font-weight:380">${introText}</h2>
    </div>
    ${statsBlock(ctx)}
  </div>
</section>`;

  // ── Grup şirketleri ──
  const companiesSec = `<section class="section section--flush" id="grup-sirketleri">
  <div class="container container--wide" style="padding-block:var(--section-y) 3rem">
    ${sectionHead(ctx, {
      kicker: S('companiesKicker'),
      title: esc(S('companiesTitle')),
      row: true,
      action: `<a class="link-more" href="${ROUTES.companies[lang]}">${A('allCompanies')} ${arrow(15)}</a>`
    })}
  </div>
  ${companyPanels(ctx, data.subsidiaries)}
</section>`;

  // ── Faaliyet alanları ──
  const sectorsSec = `<section class="section">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: S('sectorsKicker'),
      title: esc(S('sectorsTitle')),
      row: true,
      action: `<a class="link-more" href="${ROUTES.sectors[lang]}">${A('learnMore')} ${arrow(15)}</a>`
    })}
    ${sectorGrid(ctx)}
  </div>
</section>`;

  // ── Sinerji ──
  const synText =
    lang === 'tr'
      ? 'Bir projenin tasarımından üretimine, elektrik altyapısından ürün tedariğine, markalaşmasından uluslararası pazarlara taşınmasına kadar farklı uzmanlıkları tek çatı altında buluşturuyoruz.'
      : 'From a project’s design to its production, its electrical infrastructure to its sourcing, its branding to its journey into international markets — we bring different kinds of expertise together under one roof.';
  const synergySec = `<section class="section" style="background:var(--bg-1)">
  <div class="container">
    ${sectionHead(ctx, { kicker: S('synergyKicker'), title: esc(S('synergyTitle')), lead: synText })}
    <div class="synergy-wrap">
      <div data-reveal>${synergyDiagram(data.subsidiaries, lang, t)}</div>
      <p class="synergy-live" aria-live="polite"></p>
    </div>
  </div>
</section>`;

  // ── Seçkin projeler ──
  const published = data.projects.filter((p) => !p.draft || site.showDraftBadges);
  const projectsSec = `<section class="section">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: S('projectsKicker'),
      title: esc(S('projectsTitle')),
      row: true,
      action: `<a class="link-more" href="${ROUTES.projects[lang]}">${A('allProjects')} ${arrow(15)}</a>`
    })}
    ${published.length ? projectCards(ctx, published, { limit: 3 }) : projectsEmpty(ctx)}
  </div>
</section>`;

  // ── Değerler (açık bölüm) ──
  const valuesSec = `<section class="section section--paper">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: S('valuesKicker'),
      title: esc(S('valuesTitle')),
      row: true,
      action: `<a class="link-more" href="${ROUTES.sustainability[lang]}" style="color:#8A6D33">${A('learnMore')} ${arrow(15)}</a>`
    })}
    <div class="values-grid">
      ${data.values
        .slice(0, 4)
        .map(
          (v, i) => `<div class="value-card" data-reveal style="--reveal-delay:${(i * 0.07).toFixed(2)}s">
        <span class="value-num">${String(i + 1).padStart(2, '0')}</span>
        <h3 class="value-title">${esc(t(v.title, lang))}</h3>
        <p class="value-text">${esc(t(v.text, lang))}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>`;

  // ── Haberler ──
  const newsItems = data.news.filter((n) => !n.draft || site.showDraftBadges);
  const newsSec = newsItems.length
    ? `<section class="section">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: S('newsKicker'),
      title: esc(S('newsTitle')),
      row: true,
      action: `<a class="link-more" href="${ROUTES.news[lang]}">${A('allNews')} ${arrow(15)}</a>`
    })}
    ${newsCards(ctx, newsItems)}
  </div>
</section>`
    : '';

  const body = [hero, introSec, companiesSec, sectorsSec, synergySec, projectsSec, globalSection(ctx), valuesSec, newsSec, ctaBand(ctx)].join('\n');

  const companyUrls = Object.fromEntries(data.subsidiaries.map((c) => [c.id, companyUrl(c, lang)]));
  const synergyNotes = Object.fromEntries(data.subsidiaries.map((c) => [c.id, t(c.synergy, lang)]));

  return page(ctx, {
    title:
      lang === 'tr'
        ? 'OMAR GROUP — Farklı Sektörler. Tek Vizyon. Güçlü Gelecek.'
        : 'OMAR GROUP — Different Sectors. One Vision. A Strong Future.',
    rawTitle: true,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP; üretim, mobilya, mimari tasarım, elektrik ve enerji, kimya, uluslararası ticaret ve marka yönetimi alanlarında faaliyet gösteren çok sektörlü bir şirketler grubudur.'
        : 'OMAR GROUP is a multi-sector group of companies operating in manufacturing, furniture, architectural design, electrical and energy, chemicals, international trade and brand management.',
    body,
    jsExtra: { companyUrls, synergy: synergyNotes }
  });
}
