// OMAR GROUP — build yardımcıları (bağımlılıksız)
import fs from 'node:fs';
import path from 'node:path';

export const esc = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const escAttr = esc;

// {tr,en} nesnesinden dil seçimi; düz string ise aynen döner
export const t = (v, lang) => {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return v[lang] ?? v.tr ?? '';
};

export const readJSON = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

export function writePage(distDir, urlPath, html) {
  const clean = urlPath.replace(/\/+$/, '');
  const file =
    clean === '' || clean === '/en'
      ? path.join(distDir, clean, 'index.html')
      : path.join(distDir, clean, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  return file;
}

export function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

// "\n\n" ile ayrılmış düz metni <p> paragraflarına çevirir
export const paragraphs = (text, cls = '') =>
  String(text || '')
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p) => `<p${cls ? ` class="${cls}"` : ''}>${esc(p.trim())}</p>`)
    .join('\n');

const MONTHS = {
  tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};

export function formatDate(iso, lang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return '';
  const [, y, mo, d] = m;
  const month = MONTHS[lang]?.[Number(mo) - 1] || mo;
  return lang === 'tr' ? `${Number(d)} ${month} ${y}` : `${month} ${Number(d)}, ${y}`;
}

// Deterministik sözde-rastgele üretici (jeneratif SVG'lerin build'ler arası sabit kalması için)
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const round1 = (n) => Math.round(n * 10) / 10;

// Türkçe'ye duyarlı büyük harf dönüşümü (i → İ)
export const upper = (s, lang) => String(s || '').toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US');
