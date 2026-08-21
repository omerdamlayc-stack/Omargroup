// Ana sayfa
import { esc, t, published } from '../lib/util.mjs';
import { r, companyPath } from '../lib/routes.mjs';
import { sectionHead, ctaBand, emptyState, icon } from '../lib/html.mjs';
import { sectorArt, worldPanel, synergyDiagram } from '../lib/art.mjs';
import { photoPicture } from '../lib/photos.mjs';
import { organizationSchema } from '../lib/schema.mjs';

export function homePage(ctx, lang) {
  const { site, i18n, companies, sectors, stats, locations, values } = ctx;
  const S = i18n.sections, A = i18n.actions;

  /* --- Hero --- */
  // Rotasyon yuvaları: assets/img/photos/hero-1..4 varsa fotoğraf, yoksa sinematik SVG sahnesi
  const heroArts = ['group', 'wood', 'energy', 'trade']
    .map((style, idx) => {
      const co = companies.find((c) => c.artStyle === style);
      const accent = style === 'group' ? undefined : co?.accent;
      const photo = photoPicture(ctx.photos, `hero-${idx + 1}`, { eager: idx === 0 });
      const media = photo || sectorArt(style, accent, `h${idx}`, { scene: true });
      return `<div class="hero__art${idx === 0 ? ' is-active' : ''}${photo ? ' hero__art--photo' : ''}" data-hero-art>${media}</div>`;
    })
    .join('');

  const taglineWords = t(site.tagline, lang).split('. ').map((s2) => s2.replace(/\.$/, ''));
  const heroTitle = taglineWords
    .map((line, i) => `<span class="hero__line" style="--d:${i * 120}ms">${esc(line)}${i < taglineWords.length - 1 ? '.' : '.'}</span>`)
    .join('');

  const hero = `<section class="hero" data-hero>
    <div class="hero__bg" aria-hidden="true">${heroArts}<div class="hero__shade"></div></div>
    <div class="container hero__content">
      <p class="kicker hero__kicker">${esc(lang === 'tr' ? 'Çok Sektörlü Şirketler Grubu' : 'A Multi-Sector Group of Companies')}</p>
      <h1 class="hero__title">${heroTitle}</h1>
      <p class="hero__sub">${esc(t(site.subline, lang))}</p>
      <div class="hero__actions">
        <a class="btn btn--gold" href="${r('about', lang)}">${esc(t(A.discoverGroup, lang))}</a>
        <a class="btn btn--ghost" href="${r('companies', lang)}">${esc(t(A.exploreCompanies, lang))}</a>
      </div>
    </div>
    <a class="scroll-cue" href="#tanisma" aria-label="${esc(t(A.scrollDown, lang))}"><span class="scroll-cue__label">${esc(t(A.scrollDown, lang))}</span><span class="scroll-cue__line" aria-hidden="true"></span></a>
  </section>`;

  /* --- Grup tanıtımı + göstergeler --- */
  const statItems = stats.items
    .map((st) => {
      const pending = st.value == null;
      return `<div class="stat${pending ? ' stat--pending' : ''}" data-reveal>
        <span class="stat__value">${pending
          ? '<span class="stat__dash" aria-hidden="true">—</span>'
          : `<span data-count="${st.value}">${st.value}</span>${st.suffix ? `<span class="stat__suffix">${esc(st.suffix)}</span>` : ''}`}</span>
        <span class="stat__label">${esc(t(st.label, lang))}</span>
        ${pending ? `<span class="stat__pending">${esc(t(S.dataPending, lang))}</span>` : ''}
      </div>`;
    })
    .join('');
  const hasPending = stats.items.some((s2) => s2.value == null);

  const intro = `<section class="section section--intro" id="tanisma">
    <div class="container">
      <div class="intro-grid">
        <div class="intro-copy">
          <p class="kicker" data-reveal>${esc(t(S.groupIntroKicker, lang))}</p>
          <p class="intro-statement" data-reveal>${esc(t(S.groupIntro, lang))}</p>
          <a class="link-arrow" href="${r('about', lang)}" data-reveal>${esc(t(i18n.nav.about, lang))} ${icon('arrow', 18)}</a>
        </div>
        <div class="intro-stats">
          <p class="kicker kicker--dim" data-reveal>${esc(t(S.indicatorsKicker, lang))}</p>
          <div class="stats">${statItems}</div>
          ${hasPending ? `<p class="stats__note" data-reveal>${esc(t(stats.note, lang))}</p>` : ''}
        </div>
      </div>
    </div>
  </section>`;

  /* --- Grup şirketleri panelleri --- */
  const panels = companies
    .map((co, i) => {
      const idx = String(i + 1).padStart(2, '0');
      const photo = photoPicture(ctx.photos, co.id);
      return `<a class="co-panel" href="${companyPath(co, lang)}" style="--accent:${co.accent}" data-reveal>
      <div class="co-panel__art${photo ? ' co-panel__art--photo' : ''}" aria-hidden="true">${photo || sectorArt(co.artStyle, co.accent, `p${i}`, { scene: true })}</div>
      <div class="co-panel__body">
        <span class="co-panel__index">${idx}</span>
        <div class="co-panel__main">
          <span class="co-panel__sector">${esc(t(co.sector, lang))}</span>
          <h3 class="co-panel__name">${esc(t(co.name, lang))}</h3>
          <p class="co-panel__promise">${esc(t(co.promise, lang))}</p>
          <p class="co-panel__summary">${esc(t(co.summary, lang))}</p>
        </div>
        <span class="co-panel__cta">${esc(t(A.exploreCompany, lang))} ${icon('arrow', 18)}</span>
      </div>
    </a>`;
    })
    .join('');

  const companiesSec = `<section class="section section--companies">
    <div class="container">
      ${sectionHead(t(S.groupIntroKicker, lang) && (lang === 'tr' ? 'İştiraklerimiz' : 'Our Subsidiaries'), esc(t(ctx.companiesMeta.heading, lang)), t(ctx.companiesMeta.intro, lang))}
    </div>
    <div class="co-panels">${panels}</div>
    <div class="container section-more"><a class="link-arrow" href="${r('companies', lang)}" data-reveal>${esc(t(A.allCompanies, lang))} ${icon('arrow', 18)}</a></div>
  </section>`;

  /* --- Faaliyet alanları --- */
  const sectorCards = sectors.items
    .map((sec) => {
      const rel = sec.companies
        .map((cid) => companies.find((c) => c.id === cid))
        .filter(Boolean)
        .map((c) => `<a class="sector-card__co" href="${companyPath(c, lang)}">${esc(t(c.name, lang))}</a>`)
        .join('');
      return `<div class="sector-card" data-reveal>
      <span class="sector-card__icon">${icon(sec.icon, 26)}</span>
      <h3 class="sector-card__title">${esc(t(sec.title, lang))}</h3>
      <p class="sector-card__text">${esc(t(sec.text, lang))}</p>
      <div class="sector-card__cos"><span class="sector-card__coslabel">${esc(t(S.relatedCompanies, lang))}</span>${rel}</div>
    </div>`;
    })
    .join('');

  const sectorsSec = `<section class="section section--sectors section--dark">
    <div class="container">
      ${sectionHead(lang === 'tr' ? 'Uzmanlık' : 'Expertise', esc(t(ctx.sectorsMeta.heading, lang)), t(ctx.sectorsMeta.intro, lang))}
      <div class="sector-grid">${sectorCards}</div>
    </div>
  </section>`;

  /* --- Sinerji --- */
  const chain = ['design', 'production', 'infrastructure', 'branding', 'trade']
    .map((k) => `<li>${esc(t(S.valueChain[k], lang))}</li>`)
    .join('<li class="chain-sep" aria-hidden="true"></li>');

  const synergySec = `<section class="section section--synergy">
    <div class="container">
      <div class="synergy-grid">
        <div class="synergy-copy">
          <p class="kicker" data-reveal>${esc(t(S.synergyKicker, lang))}</p>
          <h2 class="section-title" data-reveal>${esc(t(S.synergyTitle, lang))}</h2>
          <p class="section-text" data-reveal>${esc(t(S.synergyText, lang))}</p>
          <ol class="value-chain" data-reveal>${chain}</ol>
          <div class="synergy-info" data-synergy-info aria-live="polite">
            <p class="synergy-info__hint">${esc(t(S.synergyHint, lang))}</p>
          </div>
        </div>
        <div class="synergy-stage" data-reveal>${synergyDiagram(companies, lang, t)}</div>
      </div>
    </div>
    <template data-synergy-data>${esc(JSON.stringify(Object.fromEntries(companies.map((c) => [c.id, {
      name: t(c.name, lang), sector: t(c.sector, lang), promise: t(c.promise, lang), href: companyPath(c, lang), accent: c.accent,
    }]))))}</template>
  </section>`;

  /* --- Projeler --- */
  const pubProjects = published(ctx.projects.items);
  const projectsInner = pubProjects.length
    ? `<div class="project-grid">${pubProjects.slice(0, 3).map((p) => projectCard(ctx, lang, p)).join('')}</div>
       <div class="section-more"><a class="link-arrow" href="${r('projects', lang)}">${esc(t(A.allProjects, lang))} ${icon('arrow', 18)}</a></div>`
    : emptyState(ctx, lang, t(ctx.projects.empty, lang), 'architecture');

  const projectsSec = `<section class="section section--projects section--dark">
    <div class="container">
      ${sectionHead(lang === 'tr' ? 'Portföy' : 'Portfolio', esc(t(ctx.projects.heading, lang)), t(ctx.projects.intro, lang))}
      ${projectsInner}
    </div>
  </section>`;

  /* --- Küresel varlık --- */
  const worldSec = `<section class="section section--world">
    <div class="container">
      ${sectionHead(lang === 'tr' ? 'Uluslararası Yapı' : 'International Structure', esc(t(locations.heading, lang)), t(locations.message, lang))}
      <div class="world-panel" data-reveal>${worldPanel(locations.items.filter((l) => l.active), lang, t)}</div>
      <div class="office-row">
        ${locations.items.filter((l) => l.active).map((l) => `
          <div class="office" data-reveal>
            <span class="office__pin">${icon('pin', 18)}</span>
            <div>
              <h3 class="office__city">${esc(t(l.city, lang))}</h3>
              <p class="office__role">${esc(t(l.role, lang))} · ${esc(t(l.country, lang))}</p>
              ${l.address ? `<p class="office__addr">${esc(l.address)}</p>` : `<p class="office__addr office__addr--pending">${esc(t(S.addressPending, lang))}</p>`}
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>`;

  /* --- Değerler bandı --- */
  const valueChips = values.items
    .map((v) => `<li class="value-chip" data-reveal>${esc(t(v.title, lang))}</li>`)
    .join('');
  const valuesSec = `<section class="section section--values">
    <div class="container">
      ${sectionHead(lang === 'tr' ? 'Sorumluluk' : 'Responsibility', esc(t(values.heading, lang)), t(values.intro, lang))}
      <ul class="value-chips">${valueChips}</ul>
      <div class="section-more"><a class="link-arrow" href="${r('sustainability', lang)}" data-reveal>${esc(t(i18n.nav.sustainability, lang))} ${icon('arrow', 18)}</a></div>
    </div>
  </section>`;

  /* --- Haberler --- */
  const pubNews = published(ctx.news.items);
  const newsInner = pubNews.length
    ? `<div class="news-grid">${pubNews.slice(0, 3).map((n) => newsCard(ctx, lang, n)).join('')}</div>
       <div class="section-more"><a class="link-arrow" href="${r('news', lang)}">${esc(t(A.allNews, lang))} ${icon('arrow', 18)}</a></div>`
    : emptyState(ctx, lang, t(ctx.news.empty, lang), 'creative');

  const newsSec = `<section class="section section--news">
    <div class="container">
      ${sectionHead(lang === 'tr' ? 'Güncel' : 'Latest', esc(t(ctx.news.heading, lang)), t(ctx.news.intro, lang))}
      ${newsInner}
    </div>
  </section>`;

  const body = [hero, intro, companiesSec, sectorsSec, synergySec, projectsSec, worldSec, valuesSec, newsSec, ctaBand(ctx, lang)].join('\n');

  return {
    isHome: true,
    title: t(site.tagline, lang),
    desc: t(site.description, lang),
    body,
    bodyClass: 'page-home has-hero',
    activeNav: 'home',
    schema: [organizationSchema(ctx, lang)],
  };
}

export function projectCard(ctx, lang, p) {
  const { companies } = ctx;
  const co = companies.find((c) => c.id === p.company);
  const { projectPath } = ctxRoutes();
  const photo = photoPicture(ctx.photos, `project-${p.id}`);
  return `<a class="project-card" href="${projectPath(p, lang)}" data-reveal${co ? ` style="--accent:${co.accent}"` : ''}>
    <div class="project-card__art${photo ? ' project-card__art--photo' : ''}">${photo || sectorArt(co?.artStyle || 'group', co?.accent, `pr-${p.id}`, { scene: true })}</div>
    <div class="project-card__body">
      <span class="project-card__meta">${esc(t(p.location, lang))}${p.year ? ` · ${esc(p.year)}` : ''}</span>
      <h3 class="project-card__title">${esc(t(p.title, lang))}</h3>
      ${co ? `<span class="project-card__co">${esc(t(co.name, lang))}</span>` : ''}
    </div>
  </a>`;
}

export function newsCard(ctx, lang, n) {
  const { newsPath } = ctxRoutes();
  const { formatDate } = ctxUtil();
  return `<a class="news-card" href="${newsPath(n, lang)}" data-reveal>
    <span class="news-card__date">${esc(formatDate(n.date, lang))}</span>
    <h3 class="news-card__title">${esc(t(n.title, lang))}</h3>
    <p class="news-card__excerpt">${esc(t(n.excerpt, lang))}</p>
    <span class="news-card__more">${esc(t(ctx.i18n.actions.readMore, lang))} ${icon('arrow', 16)}</span>
  </a>`;
}

// Döngüsel import kaçınması için küçük yardımcılar
import * as routesMod from '../lib/routes.mjs';
import * as utilMod from '../lib/util.mjs';
const ctxRoutes = () => routesMod;
const ctxUtil = () => utilMod;
