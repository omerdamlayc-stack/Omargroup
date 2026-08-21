// OMAR GROUP — form sayfaları: kariyer, tedarikçi, iş birliği/yatırım, iletişim
import { esc, t } from '../lib/util.mjs';
import { globe } from '../lib/art.mjs';
import { ROUTES } from '../lib/routes.mjs';
import { page, pageHero, breadcrumbSchema, arrow, sectionHead } from './layout.mjs';

const crumbs1 = (ctx, label) => [
  { name: t(ctx.i18n.nav.home, ctx.lang), url: ROUTES.home[ctx.lang] },
  { name: label }
];

function field(ctx, { name, labelKey, type = 'text', required = true, full = false, placeholder = '' }) {
  const { lang, i18n } = ctx;
  const label = esc(t(i18n.form[labelKey], lang));
  const id = `f-${name}`;
  const inner =
    type === 'textarea'
      ? `<textarea id="${id}" name="${name}"${required ? ' required' : ''}${placeholder ? ` placeholder="${esc(placeholder)}"` : ''}></textarea>`
      : `<input id="${id}" type="${type}" name="${name}"${required ? ' required' : ''}${placeholder ? ` placeholder="${esc(placeholder)}"` : ''}>`;
  return `<div class="form-field${full ? ' form-field--full' : ''}">
  <label for="${id}">${label}${required ? '' : ''}</label>
  ${inner}
</div>`;
}

function consentRow(ctx) {
  const { lang, i18n } = ctx;
  return `<div class="form-field form-field--full">
  <label class="form-consent">
    <input type="checkbox" name="kvkk_consent" required>
    <span>${esc(t(i18n.form.consent, lang))} <a href="${ROUTES.disclosure[lang]}" target="_blank" rel="noopener">${esc(t(i18n.footer.disclosure, lang))}</a></span>
  </label>
</div>`;
}

function formShell(ctx, { formName, fields, topicSelect = '' }) {
  const { lang, i18n, site } = ctx;
  const hp = site.forms?.honeypotField || 'hp';
  return `<form class="form-shell" data-og-form novalidate method="post" action="#">
  <input type="hidden" name="form_kaynagi" value="${esc(formName)}">
  <div class="hp-field" aria-hidden="true"><input type="text" name="${esc(hp)}" tabindex="-1" autocomplete="off"></div>
  <div class="form-grid">
    ${topicSelect}
    ${fields}
    ${consentRow(ctx)}
    <div class="form-field form-field--full">
      <button class="btn btn--gold" type="submit">${esc(t(i18n.actions.send, lang))} ${arrow()}</button>
    </div>
    <p class="form-status form-field--full" role="status" aria-live="polite"></p>
  </div>
</form>`;
}

/* ── İletişim ──────────────────────────────────────────────────── */
export function contact(ctx) {
  const { lang, i18n, data, site } = ctx;
  const label = t(i18n.nav.contact, lang);
  const crumbs = crumbs1(ctx, label);
  const T = i18n.form.topicOptions;

  const topic = `<div class="form-field form-field--full">
  <label for="f-topic">${esc(t(i18n.form.topic, lang))}</label>
  <select id="f-topic" name="konu_alani">
    ${['general', 'investment', 'supplier', 'career', 'press']
      .map((k) => `<option value="${k}">${esc(t(T[k], lang))}</option>`)
      .join('')}
  </select>
</div>`;

  const offices = data.locations
    .filter((l) => l.verified)
    .map((l) => {
      const lines = [
        l.address?.status === 'live' && l.address.value ? esc(l.address.value) : '',
        l.phone?.status === 'live' && l.phone.value ? `<a href="tel:${esc(l.phone.value.replace(/\s/g, ''))}">${esc(l.phone.value)}</a>` : '',
        l.email?.status === 'live' && l.email.value ? `<a href="mailto:${esc(l.email.value)}">${esc(l.email.value)}</a>` : ''
      ].filter(Boolean);
      return `<div class="office">
  <span class="office-country">${esc(t(l.country, lang))}</span>
  <span class="office-city">${esc(t(l.city, lang))}</span>
  <span class="office-role">${esc(t(l.role, lang))}</span>
  ${lines.map((x) => `<span class="office-line">${x}</span>`).join('')}
</div>`;
    })
    .join('');

  const pendingNote =
    site.contact?.email?.status !== 'live'
      ? `<p class="footer-note" style="margin-top:1rem">${esc(t(i18n.footer.contactPendingNote, lang))}</p>`
      : '';

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Sorularınız, teklifleriniz ve iş birliği fikirleriniz için buradayız.'
        : 'We are here for your questions, proposals and partnership ideas.',
    crumbs,
    theme: 'trade',
    accent: '#6E9BB8'
  })}
<section class="section">
  <div class="container">
    <div class="two-col" style="grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr)">
      <div data-reveal>
        ${formShell(ctx, {
          formName: 'iletisim',
          topicSelect: topic,
          fields: [
            field(ctx, { name: 'ad_soyad', labelKey: 'name' }),
            field(ctx, { name: 'eposta', labelKey: 'email', type: 'email' }),
            field(ctx, { name: 'telefon', labelKey: 'phone', type: 'tel', required: false }),
            field(ctx, { name: 'sirket', labelKey: 'companyName', required: false }),
            field(ctx, { name: 'mesaj', labelKey: 'message', type: 'textarea', full: true })
          ].join('')
        })}
      </div>
      <div class="sticky-aside" data-reveal style="--reveal-delay:.1s">
        <div class="office-list">${offices}</div>
        ${pendingNote}
      </div>
    </div>
  </div>
</section>`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP ile iletişime geçin: İstanbul, Tekirdağ/Çorlu ve Zürih ofisleri, iletişim formu ve iş birliği kanalları.'
        : 'Contact OMAR GROUP: Istanbul, Tekirdağ/Çorlu and Zurich offices, contact form and partnership channels.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Kariyer ───────────────────────────────────────────────────── */
export function career(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.nav.career, lang);
  const crumbs = crumbs1(ctx, label);

  const introTR =
    'Yedi farklı sektörde üretimden tasarıma, mühendislikten uluslararası ticarete uzanan kariyer alanları sunuyoruz. Açık pozisyonlar yayınlandıkça bu sayfada listelenecek; her koşulda genel başvurunuzu bırakabilirsiniz.';
  const introEN =
    'Across seven sectors we offer career paths spanning manufacturing, design, engineering and international trade. Open positions will be listed on this page as they are published — and you can always leave a general application.';

  const perksTR = [
    ['Çok sektörlü kariyer', 'Grup içinde farklı sektörler ve şirketler arasında gelişim ve rotasyon imkânı.'],
    ['Üretimin merkezinde', 'Fikrin sahada ürüne dönüştüğü, gerçek üretim ortamlarında çalışma deneyimi.'],
    ['Liyakat ve gelişim', 'Performansa dayalı değerlendirme, eğitim ve uzun vadeli gelişim planlaması.']
  ];
  const perksEN = [
    ['A multi-sector career', 'Development and rotation opportunities across different sectors and companies within the group.'],
    ['At the heart of production', 'Experience in real manufacturing environments where ideas become products.'],
    ['Merit and growth', 'Performance-based evaluation, training and long-term development planning.']
  ];
  const perks = (lang === 'tr' ? perksTR : perksEN)
    .map(
      ([h, p], i) => `<div class="info-card" data-reveal style="--reveal-delay:${(i * 0.08).toFixed(2)}s"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`
    )
    .join('');

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead: lang === 'tr' ? introTR : introEN,
    crumbs,
    theme: 'creative',
    accent: '#CE7059'
  })}
<section class="section section--flush" style="padding-bottom:clamp(3rem,7vw,5rem)">
  <div class="container"><div class="grid-3">${perks}</div></div>
</section>
<section class="section" style="background:var(--bg-1)">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: lang === 'tr' ? 'Genel Başvuru' : 'General Application',
      title: esc(lang === 'tr' ? 'Bize kendinizden bahsedin' : 'Tell us about yourself')
    })}
    <div data-reveal>
    ${formShell(ctx, {
      formName: 'kariyer',
      fields: [
        field(ctx, { name: 'ad_soyad', labelKey: 'name' }),
        field(ctx, { name: 'eposta', labelKey: 'email', type: 'email' }),
        field(ctx, { name: 'telefon', labelKey: 'phone', type: 'tel', required: false }),
        field(ctx, { name: 'ilgi_alani', labelKey: 'positionArea' }),
        field(ctx, { name: 'cv_baglantisi', labelKey: 'cv', type: 'url', required: false, full: true }),
        field(ctx, { name: 'mesaj', labelKey: 'message', type: 'textarea', full: true })
      ].join('')
    })}
    </div>
  </div>
</section>`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP kariyer: yedi sektörde üretimden tasarıma uzanan kariyer fırsatları ve genel başvuru formu.'
        : 'Careers at OMAR GROUP: opportunities across seven sectors, from manufacturing to design, and a general application form.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── Tedarikçi Başvurusu ───────────────────────────────────────── */
export function supplier(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.nav.supplier, lang);
  const crumbs = crumbs1(ctx, label);

  const introTR =
    'Grup şirketlerimiz; panel levha ve mobilya bileşenlerinden kimyasal hammaddeye, elektrik malzemesinden ambalaja uzanan geniş bir yelpazede tedarikçilerle çalışır. Uzun vadeli, şeffaf ve karşılıklı gelişime açık iş ortaklıkları kurmayı hedefliyoruz.';
  const introEN =
    'Our group companies work with suppliers across a wide range — from panel board and furniture components to chemical raw materials, electrical supplies and packaging. We aim to build long-term, transparent partnerships open to mutual growth.';

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead: lang === 'tr' ? introTR : introEN,
    crumbs,
    theme: 'trade',
    accent: '#6E9BB8'
  })}
<section class="section">
  <div class="container">
    <div data-reveal>
    ${formShell(ctx, {
      formName: 'tedarikci',
      fields: [
        field(ctx, { name: 'ad_soyad', labelKey: 'name' }),
        field(ctx, { name: 'sirket', labelKey: 'companyName' }),
        field(ctx, { name: 'eposta', labelKey: 'email', type: 'email' }),
        field(ctx, { name: 'telefon', labelKey: 'phone', type: 'tel', required: false }),
        field(ctx, {
          name: 'tedarik_kategorisi',
          labelKey: 'supplierField',
          full: true,
          placeholder: t(i18n.form.supplierFieldPlaceholder, lang)
        }),
        field(ctx, { name: 'mesaj', labelKey: 'message', type: 'textarea', full: true })
      ].join('')
    })}
    </div>
  </div>
</section>`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP tedarikçi başvurusu: mobilya bileşenleri, kimyasal hammadde, elektrik malzemesi ve ambalaj kategorilerinde tedarikçi adaylığı.'
        : 'OMAR GROUP supplier application: apply as a supplier in furniture components, chemical raw materials, electrical supplies and packaging.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}

/* ── İş Birliği ve Yatırım ─────────────────────────────────────── */
export function partnership(ctx) {
  const { lang, i18n } = ctx;
  const label = t(i18n.nav.partnership, lang);
  const crumbs = crumbs1(ctx, label);

  const modelsTR = [
    ['Yatırım ortaklığı', 'Grup şirketlerinin büyüme planlarına veya yeni sektör yatırımlarına ortak olmak isteyen yatırımcılar için.'],
    ['Ticari iş birliği', 'Distribütörlük, özel etiket üretim, sözleşmeli üretim ve tedarik iş birlikleri için.'],
    ['Proje geliştirme', 'Tasarım, üretim, elektrik ve uygulamayı tek çatı altında isteyen kurumsal projeler için.'],
    ['Uluslararası temsil', 'OMAR TRADECO ağı üzerinden ihracat, ithalat ve pazar geliştirme iş birlikleri için.']
  ];
  const modelsEN = [
    ['Investment partnership', 'For investors who want to join group companies’ growth plans or new sector investments.'],
    ['Commercial cooperation', 'For distribution, private-label manufacturing, contract manufacturing and sourcing partnerships.'],
    ['Project development', 'For corporate projects that want design, production, electrical and implementation under one roof.'],
    ['International representation', 'For export, import and market development cooperation through the OMAR TRADECO network.']
  ];
  const models = (lang === 'tr' ? modelsTR : modelsEN)
    .map(
      ([h, p], i) => `<div class="info-card" data-reveal style="--reveal-delay:${((i % 2) * 0.08).toFixed(2)}s">
    <span class="kicker kicker--bare">${String(i + 1).padStart(2, '0')}</span>
    <h3>${esc(h)}</h3><p>${esc(p)}</p>
  </div>`
    )
    .join('');

  const body = `
${pageHero(ctx, {
    kicker: 'OMAR GROUP',
    title: esc(label),
    lead:
      lang === 'tr'
        ? 'Birlikte daha büyük değerler üretelim: yatırım, tedarik, proje geliştirme ve uluslararası iş birliği.'
        : 'Let’s create greater value together: investment, sourcing, project development and international cooperation.',
    crumbs,
    theme: 'investment'
  })}
<section class="section section--flush" style="padding-bottom:clamp(3rem,7vw,5rem)">
  <div class="container"><div class="grid-2">${models}</div></div>
</section>
<section class="section" style="background:var(--bg-1)">
  <div class="container">
    ${sectionHead(ctx, {
      kicker: lang === 'tr' ? 'İş Birliği Teklifi' : 'Partnership Proposal',
      title: esc(lang === 'tr' ? 'Teklifinizi iletin' : 'Send us your proposal')
    })}
    <div data-reveal>
    ${formShell(ctx, {
      formName: 'is-birligi',
      fields: [
        field(ctx, { name: 'ad_soyad', labelKey: 'name' }),
        field(ctx, { name: 'sirket', labelKey: 'companyName' }),
        field(ctx, { name: 'eposta', labelKey: 'email', type: 'email' }),
        field(ctx, { name: 'telefon', labelKey: 'phone', type: 'tel', required: false }),
        field(ctx, { name: 'konu', labelKey: 'subject', full: true }),
        field(ctx, { name: 'mesaj', labelKey: 'message', type: 'textarea', full: true })
      ].join('')
    })}
    </div>
  </div>
</section>`;

  return page(ctx, {
    title: label,
    desc:
      lang === 'tr'
        ? 'OMAR GROUP ile iş birliği ve yatırım: yatırım ortaklığı, ticari iş birliği, proje geliştirme ve uluslararası temsil modelleri.'
        : 'Partner and invest with OMAR GROUP: investment partnership, commercial cooperation, project development and international representation.',
    body,
    schemas: [breadcrumbSchema(ctx, crumbs)]
  });
}
