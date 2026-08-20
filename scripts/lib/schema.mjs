// JSON-LD yapısal veri üreticileri
import { t } from './util.mjs';

export function organizationSchema(ctx, lang) {
  const { site, companies } = ctx;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.domain + (lang === 'en' ? '/en/' : '/'),
    logo: site.domain + '/assets/img/favicon.svg',
    description: t(site.description, lang),
    slogan: t(site.tagline, lang),
    subOrganization: companies.map((co) => ({
      '@type': 'Organization',
      name: t(co.name, lang),
      description: t(co.summary, lang),
    })),
  };
}

export function breadcrumbSchema(ctx, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: ctx.site.domain + it.path,
    })),
  };
}

export function articleSchema(ctx, lang, item, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: t(item.title, lang),
    datePublished: item.date,
    inLanguage: lang,
    mainEntityOfPage: ctx.site.domain + path,
    publisher: { '@type': 'Organization', name: ctx.site.name },
  };
}

export function localBusinessSchema(ctx, lang, loc) {
  if (!loc.address) return null; // Doğrulanmamış adres yayınlanmaz
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${ctx.site.name} — ${t(loc.city, lang)}`,
    address: loc.address,
    telephone: loc.phone || undefined,
  };
}
