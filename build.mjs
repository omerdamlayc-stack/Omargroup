#!/usr/bin/env node
// OMAR GROUP — statik site üreticisi (bağımlılıksız)
// Kullanım: node build.mjs  →  çıktı: dist/
import fs from 'node:fs';
import path from 'node:path';
import { readJSON, writePage, copyDir, t } from './lib/util.mjs';
import { atmosphere, faviconSVG } from './lib/art.mjs';
import { ogImage } from './lib/png.mjs';
import { ROUTES, companyUrl, projectUrl, newsUrl } from './lib/routes.mjs';

import { home } from './templates/home.mjs';
import { about, history, management, vision } from './templates/corporate.mjs';
import { companiesIndex, companyDetail } from './templates/companies.mjs';
import { sectorsPage, projectsIndex, projectDetail, sustainability, newsIndex, newsDetail } from './templates/sections.mjs';
import { contact, career, supplier, partnership } from './templates/forms.mjs';
import { kvkk, privacy, cookiePolicy, disclosure, notFound } from './templates/legal.mjs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const C = (f) => path.join(ROOT, 'content', f);

// ── İçerik yükle ────────────────────────────────────────────────
const site = readJSON(C('site.json'));
const i18n = readJSON(C('i18n.json'));
const data = {
  subsidiaries: readJSON(C('subsidiaries.json')).items.sort((a, b) => a.order - b.order),
  sectors: readJSON(C('sectors.json')).items,
  stats: readJSON(C('stats.json')).items,
  values: readJSON(C('values.json')).items,
  milestones: readJSON(C('milestones.json')).items,
  locations: readJSON(C('locations.json')).items,
  projects: readJSON(C('projects.json')).items,
  news: readJSON(C('news.json')).items
};

// ── dist hazırlığı ──────────────────────────────────────────────
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
copyDir(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
fs.mkdirSync(path.join(DIST, 'assets/img'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'assets/img/favicon.svg'), faviconSVG());
fs.writeFileSync(path.join(DIST, 'assets/img/og-default.png'), ogImage());

// ── Sayfa üretimi ───────────────────────────────────────────────
const pages = []; // sitemap için: {url, altUrl, lang}
let count = 0;

function ctxFor(lang, url, altUrl, route) {
  return { lang, url, altUrl, route, i18n, site, data, art: { atmosphere } };
}

function emit(lang, url, altUrl, route, render) {
  const ctx = ctxFor(lang, url, altUrl, route);
  const html = render(ctx);
  writePage(DIST, url === '/' ? '' : url, html);
  pages.push({ url, altUrl, lang });
  count++;
}

// Statik rotalar
const staticPages = [
  ['home', home],
  ['about', about],
  ['history', history],
  ['management', management],
  ['vision', vision],
  ['companies', companiesIndex],
  ['sectors', sectorsPage],
  ['projects', projectsIndex],
  ['sustainability', sustainability],
  ['news', newsIndex],
  ['contact', contact],
  ['career', career],
  ['supplier', supplier],
  ['partnership', partnership],
  ['kvkk', kvkk],
  ['privacy', privacy],
  ['cookiePolicy', cookiePolicy],
  ['disclosure', disclosure]
];

for (const [route, render] of staticPages) {
  emit('tr', ROUTES[route].tr, ROUTES[route].en, route, render);
  emit('en', ROUTES[route].en, ROUTES[route].tr, route, render);
}

// İştirak detay sayfaları
for (const co of data.subsidiaries) {
  emit('tr', companyUrl(co, 'tr'), companyUrl(co, 'en'), 'companies', (ctx) => companyDetail(ctx, co));
  emit('en', companyUrl(co, 'en'), companyUrl(co, 'tr'), 'companies', (ctx) => companyDetail(ctx, co));
}

// Proje detayları (taslaklar yalnızca showDraftBadges açıkken üretilir)
for (const p of data.projects.filter((p) => !p.draft || site.showDraftBadges)) {
  emit('tr', projectUrl(p, 'tr'), projectUrl(p, 'en'), 'projects', (ctx) => projectDetail(ctx, p));
  emit('en', projectUrl(p, 'en'), projectUrl(p, 'tr'), 'projects', (ctx) => projectDetail(ctx, p));
}

// Haber detayları
for (const n of data.news.filter((n) => !n.draft || site.showDraftBadges)) {
  emit('tr', newsUrl(n, 'tr'), newsUrl(n, 'en'), 'news', (ctx) => newsDetail(ctx, n));
  emit('en', newsUrl(n, 'en'), newsUrl(n, 'tr'), 'news', (ctx) => newsDetail(ctx, n));
}

// 404 (Vercel: dist/404.html)
{
  const ctx = ctxFor('tr', '/404', '/404', 'home');
  fs.writeFileSync(path.join(DIST, '404.html'), notFound(ctx));
}

// ── robots.txt + sitemap.xml ────────────────────────────────────
const base = site.siteUrl?.status === 'live' ? site.siteUrl.value.replace(/\/$/, '') : '';
let robots = 'User-agent: *\nAllow: /\n';
if (base) {
  robots += `Sitemap: ${base}/sitemap.xml\n`;
  const urls = pages
    .map(
      (p) => `  <url>
    <loc>${base}${p.url}</loc>
    <xhtml:link rel="alternate" hreflang="${p.lang === 'tr' ? 'en' : 'tr'}" href="${base}${p.altUrl}"/>
  </url>`
    )
    .join('\n');
  fs.writeFileSync(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
  );
} else {
  console.log('ℹ sitemap.xml atlandı — content/site.json içindeki siteUrl "live" yapıldığında üretilir.');
}
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots);

console.log(`✔ ${count} sayfa üretildi → dist/ (${pages.filter((p) => p.lang === 'tr').length} TR + ${pages.filter((p) => p.lang === 'en').length} EN)`);
