// URL şeması — tek doğruluk kaynağı. TR varsayılan dil, EN /en/ altında.

export const ROUTES = {
  home:           { tr: '/',                                en: '/en/' },
  about:          { tr: '/kurumsal/hakkimizda/',            en: '/en/corporate/about/' },
  history:        { tr: '/kurumsal/tarihce/',               en: '/en/corporate/history/' },
  governance:     { tr: '/kurumsal/yonetim-yaklasimi/',     en: '/en/corporate/governance/' },
  vmv:            { tr: '/kurumsal/vizyon-misyon-degerler/',en: '/en/corporate/vision-mission-values/' },
  companies:      { tr: '/grup-sirketleri/',                en: '/en/group-companies/' },
  sectors:        { tr: '/faaliyet-alanlari/',              en: '/en/business-areas/' },
  projects:       { tr: '/projeler/',                       en: '/en/projects/' },
  sustainability: { tr: '/surdurulebilirlik/',              en: '/en/sustainability/' },
  news:           { tr: '/haberler/',                       en: '/en/newsroom/' },
  careers:        { tr: '/kariyer/',                        en: '/en/careers/' },
  suppliers:      { tr: '/tedarikci-basvurusu/',            en: '/en/supplier-application/' },
  partnership:    { tr: '/is-birligi-ve-yatirim/',          en: '/en/partnership-and-investment/' },
  contact:        { tr: '/iletisim/',                       en: '/en/contact/' },
  kvkk:           { tr: '/kvkk/',                           en: '/en/legal/kvkk/' },
  privacy:        { tr: '/gizlilik-politikasi/',            en: '/en/legal/privacy-policy/' },
  cookies:        { tr: '/cerez-politikasi/',               en: '/en/legal/cookie-policy/' },
  disclosure:     { tr: '/aydinlatma-metni/',               en: '/en/legal/kvkk-disclosure/' },
};

export const companyPath = (co, lang) =>
  lang === 'tr' ? `/grup-sirketleri/${co.slug.tr}/` : `/en/group-companies/${co.slug.en}/`;

export const projectPath = (p, lang) =>
  lang === 'tr' ? `/projeler/${p.slug.tr}/` : `/en/projects/${p.slug.en}/`;

export const newsPath = (n, lang) =>
  lang === 'tr' ? `/haberler/${n.slug.tr}/` : `/en/newsroom/${n.slug.en}/`;

export const r = (key, lang) => ROUTES[key][lang];
