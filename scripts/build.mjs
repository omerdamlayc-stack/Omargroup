#!/usr/bin/env node
// OMAR GROUP — statik site üretimi (bağımlılıksız).
// Kullanım: node scripts/build.mjs   → dist/ klasörüne yazar.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { t, published } from './lib/util.mjs';
import { ROUTES, r, companyPath, projectPath, newsPath } from './lib/routes.mjs';
import { layout, breadcrumbs } from './lib/html.mjs';
import { faviconSvg } from './lib/art.mjs';
import { scanPhotos } from './lib/photos.mjs';

import { homePage } from './pages/home.mjs';
import { aboutPage, historyPage, governancePage, vmvPage } from './pages/corporate.mjs';
import { companiesIndex, companyDetail } from './pages/companies.mjs';
import { sectorsPage } from './pages/sectors.mjs';
import { projectsPage, projectDetail, newsIndex, newsDetail } from './pages/portfolio.mjs';
import {
  sustainabilityPage, careersPage, suppliersPage, partnershipPage,
  contactPage, legalPage, notFoundPage,
} from './pages/engage.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const readJson = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

/* ---------- İçerik yükle ---------- */
const site = readJson('content/site.json');
const i18n = readJson('content/i18n.json');
const pages = readJson('content/pages.json');
const companiesRaw = readJson('content/companies.json');
const sectors = readJson('content/sectors.json');
const projects = readJson('content/projects.json');
const news = readJson('content/news.json');
const stats = readJson('content/stats.json');
const values = readJson('content/values.json');
const milestones = readJson('content/milestones.json');
const locations = readJson('content/locations.json');
const legal = readJson('content/legal/legal.json');

const photos = scanPhotos(ROOT);

const companies = companiesRaw.items
  .filter((c) => c.active !== false)
  .sort((a, b) => (a.order || 0) - (b.order || 0));

/* ---------- Varlık sürümü (cache-bust) ---------- */
const hashOf = (p) => {
  try { return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, p))).digest('hex').slice(0, 8); }
  catch { return '0'; }
};
const assetVer = crypto.createHash('sha256')
  .update(hashOf('assets/css/main.css') + hashOf('assets/js/main.js'))
  .digest('hex').slice(0, 8);

const ctx = {
  site, i18n, pages, companies, sectors, projects, news, stats, values, milestones, locations, legal,
  companiesMeta: { heading: companiesRaw.heading, intro: companiesRaw.intro },
  photos,
  sectorsMeta: { heading: sectors.heading, intro: sectors.intro },
  assetVer,
  breadcrumbsHtml: (c, lang, crumbs) => breadcrumbs(c, lang, crumbs),
};

/* ---------- Yazma yardımcıları ---------- */
const written = [];
function writePage(pathname, html) {
  const rel = pathname.endsWith('.html')
    ? pathname.replace(/^\//, '')
    : path.join(pathname.replace(/^\//, ''), 'index.html');
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  written.push(pathname);
}

function emit(lang, pathname, altPath, pageData) {
  const html = layout(ctx, lang, { ...pageData, path: pathname, altPath });
  writePage(pathname, html);
  if (!pathname.endsWith('.html')) {
    sitemapEntries.push({ path: pathname, lang, alt: altPath });
  }
}

/* ---------- Derleme ---------- */
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const sitemapEntries = [];
const LANGS = ['tr', 'en'];

for (const lang of LANGS) {
  const other = lang === 'tr' ? 'en' : 'tr';
  const R = (k) => ROUTES[k][lang];
  const RA = (k) => ROUTES[k][other];

  emit(lang, R('home'), RA('home'), homePage(ctx, lang));
  emit(lang, R('about'), RA('about'), aboutPage(ctx, lang));
  emit(lang, R('history'), RA('history'), historyPage(ctx, lang));
  emit(lang, R('governance'), RA('governance'), governancePage(ctx, lang));
  emit(lang, R('vmv'), RA('vmv'), vmvPage(ctx, lang));
  emit(lang, R('companies'), RA('companies'), companiesIndex(ctx, lang));
  emit(lang, R('sectors'), RA('sectors'), sectorsPage(ctx, lang));
  emit(lang, R('projects'), RA('projects'), projectsPage(ctx, lang));
  emit(lang, R('sustainability'), RA('sustainability'), sustainabilityPage(ctx, lang));
  emit(lang, R('news'), RA('news'), newsIndex(ctx, lang));
  emit(lang, R('careers'), RA('careers'), careersPage(ctx, lang));
  emit(lang, R('suppliers'), RA('suppliers'), suppliersPage(ctx, lang));
  emit(lang, R('partnership'), RA('partnership'), partnershipPage(ctx, lang));
  emit(lang, R('contact'), RA('contact'), contactPage(ctx, lang));

  for (const co of companies) {
    emit(lang, companyPath(co, lang), companyPath(co, other), companyDetail(ctx, lang, co));
  }
  for (const p of published(projects.items)) {
    emit(lang, projectPath(p, lang), projectPath(p, other), projectDetail(ctx, lang, p));
  }
  for (const n of published(news.items)) {
    emit(lang, newsPath(n, lang), newsPath(n, other), newsDetail(ctx, lang, n));
  }
  for (const doc of legal.docs) {
    emit(lang, ROUTES[docKey(doc.id)][lang], ROUTES[docKey(doc.id)][other], legalPage(ctx, lang, doc));
  }

  const nf = notFoundPage(ctx, lang);
  const nfPath = lang === 'tr' ? '/404.html' : '/en/404.html';
  writePage(nfPath, layout(ctx, lang, { ...nf, path: nfPath, altPath: lang === 'tr' ? '/en/404.html' : '/404.html' }));
}

function docKey(id) {
  return { kvkk: 'kvkk', privacy: 'privacy', cookies: 'cookies', disclosure: 'disclosure' }[id];
}

/* ---------- Varlıklar ---------- */
fs.writeFileSync(path.join(ROOT, 'assets/img/favicon.svg'), faviconSvg());
fs.cpSync(path.join(ROOT, 'assets'), path.join(DIST, 'assets'), { recursive: true });
if (fs.existsSync(path.join(ROOT, 'admin'))) {
  fs.cpSync(path.join(ROOT, 'admin'), path.join(DIST, 'admin'), { recursive: true });
}

/* ---------- sitemap.xml + robots.txt ---------- */
const byPath = new Map(sitemapEntries.map((e) => [e.path, e]));
const urls = sitemapEntries.map((e) => {
  const loc = site.domain + e.path;
  const altLoc = site.domain + e.alt;
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="${e.lang}" href="${loc}"/>
    <xhtml:link rel="alternate" hreflang="${e.lang === 'tr' ? 'en' : 'tr'}" href="${altLoc}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${e.lang === 'tr' ? loc : altLoc}"/>
  </url>`;
}).join('\n');

fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);

fs.writeFileSync(path.join(DIST, 'robots.txt'),
`User-agent: *
Allow: /

Sitemap: ${site.domain}/sitemap.xml
`);

console.log(`✓ ${written.length} sayfa üretildi → dist/`);
console.log(`✓ sitemap.xml (${sitemapEntries.length} URL), robots.txt, varlıklar kopyalandı`);
