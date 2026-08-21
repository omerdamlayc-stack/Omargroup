// OMAR GROUP — URL haritası (TR kökte, EN /en altında)
export const ROUTES = {
  home: { tr: '/', en: '/en/' },
  about: { tr: '/kurumsal/hakkimizda', en: '/en/corporate/about' },
  history: { tr: '/kurumsal/tarihce', en: '/en/corporate/history' },
  management: { tr: '/kurumsal/yonetim-yaklasimi', en: '/en/corporate/management-approach' },
  vision: { tr: '/kurumsal/vizyon-misyon-degerler', en: '/en/corporate/vision-mission-values' },
  companies: { tr: '/grup-sirketleri', en: '/en/group-companies' },
  sectors: { tr: '/faaliyet-alanlari', en: '/en/fields-of-activity' },
  projects: { tr: '/projeler', en: '/en/projects' },
  sustainability: { tr: '/surdurulebilirlik', en: '/en/sustainability' },
  news: { tr: '/haberler', en: '/en/news' },
  career: { tr: '/kariyer', en: '/en/careers' },
  supplier: { tr: '/tedarikci-basvurusu', en: '/en/supplier-application' },
  partnership: { tr: '/is-birligi-ve-yatirim', en: '/en/partnership-and-investment' },
  contact: { tr: '/iletisim', en: '/en/contact' },
  kvkk: { tr: '/kvkk', en: '/en/pdpl' },
  privacy: { tr: '/gizlilik-politikasi', en: '/en/privacy-policy' },
  cookiePolicy: { tr: '/cerez-politikasi', en: '/en/cookie-policy' },
  disclosure: { tr: '/aydinlatma-metni', en: '/en/privacy-notice' }
};

export const companyUrl = (c, lang) =>
  lang === 'tr' ? `/grup-sirketleri/${c.slug.tr}` : `/en/group-companies/${c.slug.en}`;

export const projectUrl = (p, lang) =>
  lang === 'tr' ? `/projeler/${p.slug.tr}` : `/en/projects/${p.slug.en}`;

export const newsUrl = (n, lang) =>
  lang === 'tr' ? `/haberler/${n.slug.tr}` : `/en/news/${n.slug.en}`;
