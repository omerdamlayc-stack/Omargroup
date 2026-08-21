// OMAR GROUP — kurumsal sayfalar
import { esc, t } from '../lib/util.mjs';
import { mark } from '../lib/art.mjs';
import { ROUTES } from '../lib/routes.mjs';
import { page, pageHero, ctaBand, sectionHead, breadcrumbSchema, arrow, draftBadge } from './layout.mjs';
import { statsBlock, sectorGrid } from './home.mjs';

const crumbsFor = (ctx, routeKey, label) => [
  { name: t(ctx.i18n.nav.home, ctx.lang), url: ROUTES.home[ctx.lang] },
  { name: t(ctx.i18n.nav.corporate, ctx.lang), url: ROUTES.about[ctx.lang] },
  { name: label }
];

/* ── Hakkımızda ─────────────────────────────────────────────────── */
export function about(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.nav.about, lang);
  const crumbs = crumbsFor(ctx, 'about', label);

  const bodyTR = `
<p>OMAR GROUP; üretim, mobilya, mimari tasarım, elektrik ve enerji uygulamaları, kimya, ev kimyasalları, uluslararası ticaret, iletişim ve marka yönetimi alanlarında faaliyet gösteren çok sektörlü bir şirketler grubudur.</p>
<p>Grubun temel gücü; farklı sektörlerdeki uzmanlığını, üretim kabiliyetini, uluslararası iş ağını ve proje geliştirme deneyimini <strong>tek bir kurumsal vizyon altında</strong> birleştirmesidir. Her grup şirketi kendi alanında bağımsız bir uzmanlık taşır; ancak hepsi ortak değerler, ortak yönetim ilkeleri ve ortak bir büyüme hedefiyle hareket eder.</p>
<p>İstanbul'daki yönetim merkezimiz, Tekirdağ/Çorlu'daki üretim operasyonlarımız ve Zürih'teki uluslararası iş geliştirme ofisimizle; yerel üretim gücünü küresel pazarlara taşıyan bir yapı kuruyoruz.</p>
<p>Yatırımcılar, kamu kurumları, iş ortakları ve kurumsal müşteriler için OMAR GROUP; tek muhataplı, çok uzmanlıklı ve uzun vadeli düşünen bir çözüm ortağıdır.</p>`;

  const bodyEN = `
<p>OMAR GROUP is a multi-sector group of companies operating in manufacturing, furniture, architectural design, electrical and energy applications, chemicals, home care products, international trade, communications and brand management.</p>
<p>The group's core strength is uniting its sectoral expertise, manufacturing capability, international business network and project development experience <strong>under a single corporate vision</strong>. Each group company carries independent expertise in its own field — yet all move with shared values, shared governance principles and a shared growth objective.</p>
<p>With our management centre in Istanbul, production operations in Tekirdağ/Çorlu and international business development office in Zurich, we are building a structure that carries local production strength into global markets.</p>
<p>For investors, public institutions, business partners and corporate clients, OMAR GROUP is a solution partner with a single point of contact, multiple fields of expertise and a long-term mindset.</p>`;

  const body = `
${pageHero(ctx, {
    kicker: t(i18n.nav.corporate, lang),
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Farklı sektörlerde uzmanlaşmış şirketleri tek vizyon altında birleştiren bir grup.'
        : 'A group uniting companies specialised in different sectors under one vision.',
    crumbs
  })}
<section class="section">
  <div class="container">
    <div class="two-col">
      <div class="sticky-aside">
        <span class="kicker" data-reveal>${lang === 'tr' ? 'Biz Kimiz' : 'Who We Are'}</span>
        <h2 data-reveal style="--reveal-delay:.08s">${
          lang === 'tr' ? 'Çok sektörlü bir<br>şirketler grubu' : 'A multi-sector<br>group of companies'
        }</h2>
        <div data-reveal style="--reveal-delay:.14s"><a class="link-more" href="${ROUTES.companies[lang]}">${esc(
    t(i18n.actions.exploreCompanies, lang)
  )} ${arrow(15)}</a></div>
      </div>
      <div class="prose" data-reveal>${lang === 'tr' ? bodyTR : bodyEN}</div>
    </div>
  </div>
</section>
<section class="section section--flush"><div class="container">${statsBlock(ctx)}</div></section>
<section class="section">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: t(i18n.sections.sectorsKicker, lang),
      title: esc(t(i18n.sections.sectorsTitle, lang))
    })}
    ${sectorGrid(ctx, { compact: true })}
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP; üretimden uluslararası ticarete uzanan çok sektörlü yapısıyla uzman şirketleri tek kurumsal vizyon altında birleştirir.'
        : 'OMAR GROUP unites specialist companies under a single corporate vision, from manufacturing to international trade.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Tarihçe ────────────────────────────────────────────────────── */
export function history(ctx) {
  const { lang, i18n, data } = ctx;
  const label = t(i18n.nav.history, lang);
  const crumbs = crumbsFor(ctx, 'history', label);

  const milestones = data.milestones || [];
  const timeline = milestones.length
    ? `<div class="feature-list-wrap">${milestones
        .map(
          (m) => `<div class="info-card" data-reveal style="margin-bottom:1rem">
      <span class="kicker kicker--bare">${esc(String(m.year))}</span>
      <h3>${esc(t(m.title, lang))}</h3>
      <p>${esc(t(m.text, lang))}</p>
    </div>`
        )
        .join('')}</div>`
    : `<div class="empty-state" data-reveal>
    ${mark(56)}
    <h3 class="empty-title">${esc(t(i18n.misc.historyEmptyTitle, lang))}</h3>
    <p class="empty-text">${
      lang === 'tr'
        ? 'Grubun kuruluşundan bugüne uzanan kilometre taşları, kurumsal arşiv ve doğrulama çalışması tamamlandığında bu sayfada kronolojik olarak yayınlanacak.'
        : 'The milestones from the group’s founding to today will be published here chronologically once corporate archive and verification work is complete.'
    }</p>
  </div>`;

  const narrTR = `
<p>OMAR GROUP'un hikâyesi, üretim atölyesinden çok sektörlü bir şirketler grubuna uzanan bir kurumsallaşma yolculuğudur. Grup; önce üretim kabiliyetini, ardından mühendislik, kimya, tasarım, ticaret ve iletişim uzmanlıklarını aynı çatı altında toplayarak bugünkü yapısına ulaşmıştır.</p>
<p>Bu sayfadaki kronoloji, kurumsal arşiv çalışmamız doğrultusunda belgelenmiş kilometre taşlarıyla adım adım zenginleştirilecektir.</p>`;
  const narrEN = `
<p>OMAR GROUP's story is a journey of institutionalisation — from a production workshop to a multi-sector group of companies. The group reached its present structure by first consolidating its manufacturing capability, then bringing engineering, chemicals, design, trade and communications expertise under the same roof.</p>
<p>The chronology on this page will be enriched step by step with milestones documented through our corporate archive work.</p>`;

  const body = `
${pageHero(ctx, {
    kicker: t(i18n.nav.corporate, lang),
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Üretim atölyesinden çok sektörlü bir gruba uzanan yolculuk.'
        : 'The journey from a production workshop to a multi-sector group.',
    crumbs,
    theme: 'architecture'
  })}
<section class="section">
  <div class="container">
    <div class="two-col">
      <div class="sticky-aside">
        <div class="prose" data-reveal>${lang === 'tr' ? narrTR : narrEN}</div>
        ${ctx.site.showDraftBadges ? `<div data-reveal>${draftBadge(ctx)}</div>` : ''}
      </div>
      <div>${timeline}</div>
    </div>
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP tarihçesi ve kilometre taşları: üretimden çok sektörlü şirketler grubuna uzanan kurumsallaşma yolculuğu.'
        : 'OMAR GROUP history and milestones: the journey of institutionalisation from manufacturing to a multi-sector group.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Yönetim Yaklaşımı ──────────────────────────────────────────── */
export function management(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.nav.management, lang);
  const crumbs = crumbsFor(ctx, 'management', label);

  const principles =
    lang === 'tr'
      ? [
          ['Merkezî vizyon, yerinden yönetim', 'Grup stratejisi, finansal disiplin ve kurumsal standartlar merkezde belirlenir; her grup şirketi kendi pazarında hızlı ve özerk karar alır.'],
          ['Ölçülebilirlik', 'Hedefler sayısal olarak tanımlanır, düzenli raporlanır ve şeffaf biçimde izlenir. Ölçemediğimiz hiçbir şeyi yönetmeye çalışmayız.'],
          ['Sektörler arası sinerji', 'Yatırım ve proje kararlarında grup şirketlerinin birbirini güçlendirme potansiyeli sistematik olarak değerlendirilir.'],
          ['Risk ve uyum', 'Mevzuata tam uyum, iş güvenliği ve finansal ihtiyatlılık; büyüme hedeflerinin önünde değil, temelinde yer alır.'],
          ['İnsan ve liyakat', 'Yöneticilerimizi liyakatle seçer, yetkiyle donatır ve sonuçla değerlendiririz. Kurumsallaşma, kişilere değil sistemlere dayanır.'],
          ['Uzun vade', 'Çeyreklik dalgalanmalara göre değil, on yıllık değer üretimine göre karar alırız.']
        ]
      : [
          ['Central vision, devolved management', 'Group strategy, financial discipline and corporate standards are set centrally; each group company decides quickly and autonomously in its own market.'],
          ['Measurability', 'Objectives are defined numerically, reported regularly and tracked transparently. We do not attempt to manage what we cannot measure.'],
          ['Cross-sector synergy', 'In investment and project decisions, the potential of group companies to strengthen one another is evaluated systematically.'],
          ['Risk and compliance', 'Full regulatory compliance, occupational safety and financial prudence are the foundation of our growth targets — not an obstacle to them.'],
          ['People and merit', 'We select our managers on merit, equip them with authority and evaluate them on results. Institutionalisation rests on systems, not individuals.'],
          ['The long term', 'We decide based on a decade of value creation, not quarterly fluctuations.']
        ];

  const leadershipNote =
    lang === 'tr'
      ? 'Yönetim kurulu ve üst yönetim kadromuz, kurumsal doğrulama süreci tamamlandığında bu sayfada yayınlanacaktır.'
      : 'Our board and senior management team will be published on this page once corporate verification is complete.';

  const body = `
${pageHero(ctx, {
    kicker: t(i18n.nav.corporate, lang),
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Bağımsız şirketleri güçlü bir grup yapan şey, ortak yönetim ilkeleridir.'
        : 'What turns independent companies into a strong group is shared governance.',
    crumbs,
    theme: 'investment'
  })}
<section class="section">
  <div class="container">
    <div class="grid-2" style="gap:1.6rem">
      ${principles
        .map(
          ([h, p], i) => `<div class="info-card" data-reveal style="--reveal-delay:${((i % 2) * 0.08).toFixed(2)}s">
        <span class="kicker kicker--bare">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`
        )
        .join('')}
    </div>
    <div style="margin-top:2.5rem" data-reveal>
      <p class="badge-pending">${esc(leadershipNote)}</p>
    </div>
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP yönetim yaklaşımı: merkezî vizyon, yerinden yönetim, ölçülebilirlik, risk ve uyum, liyakat ve uzun vadeli değer üretimi.'
        : 'OMAR GROUP management approach: central vision, devolved management, measurability, risk and compliance, merit and long-term value.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Vizyon, Misyon ve Değerler ─────────────────────────────────── */
export function vision(ctx) {
  const { lang, i18n, data } = ctx;
  const label = t(i18n.nav.vision, lang);
  const crumbs = crumbsFor(ctx, 'vision', label);

  const vTR = 'Farklı sektörlerdeki uzmanlığımızı tek vizyon altında birleştirerek; Türkiye’den dünyaya değer taşıyan, güvenilir ve sürdürülebilir bir uluslararası şirketler grubu olmak.';
  const vEN = 'To be a trusted, sustainable international group of companies that carries value from Türkiye to the world by uniting our sector expertise under one vision.';
  const mTR = 'Üretim gücümüzü, mühendislik ve tasarım kabiliyetimizi, ticaret ağımızı ve iletişim uzmanlığımızı; müşterilerimiz, iş ortaklarımız ve toplum için kalıcı değere dönüştürmek.';
  const mEN = 'To turn our manufacturing strength, engineering and design capability, trade network and communications expertise into lasting value for our customers, partners and society.';

  const body = `
${pageHero(ctx, {
    kicker: t(i18n.nav.corporate, lang),
    title: esc(label),
    lead: t(ctx.site.brand.tagline, lang),
    crumbs
  })}
<section class="section">
  <div class="container">
    <div class="grid-2">
      <div class="info-card" data-reveal style="padding:2.4rem">
        <span class="kicker">${lang === 'tr' ? 'Vizyon' : 'Vision'}</span>
        <h3 style="font-size:1.5rem;line-height:1.35">${esc(lang === 'tr' ? vTR : vEN)}</h3>
      </div>
      <div class="info-card" data-reveal style="--reveal-delay:.1s;padding:2.4rem">
        <span class="kicker">${lang === 'tr' ? 'Misyon' : 'Mission'}</span>
        <h3 style="font-size:1.5rem;line-height:1.35">${esc(lang === 'tr' ? mTR : mEN)}</h3>
      </div>
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: t(i18n.sections.valuesKicker, lang),
      title: esc(lang === 'tr' ? 'Değerlerimiz' : 'Our Values')
    })}
    <div class="values-grid">
      ${data.values
        .map(
          (v, i) => `<div class="value-card" data-reveal style="--reveal-delay:${((i % 4) * 0.06).toFixed(2)}s">
        <span class="value-num">${String(i + 1).padStart(2, '0')}</span>
        <h3 class="value-title">${esc(t(v.title, lang))}</h3>
        <p class="value-text">${esc(t(v.text, lang))}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>
${ctaBand(ctx)}`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP vizyonu, misyonu ve kurumsal değerleri: güven, kalite, yenilikçilik, sürdürülebilirlik, etik yönetim ve uluslararası standartlar.'
        : 'OMAR GROUP vision, mission and corporate values: trust, quality, innovation, sustainability, ethical governance and international standards.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}
