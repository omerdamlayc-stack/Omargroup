// Fotoğraf katmanı — assets/img/photos/ klasörünü tarar.
// Dosya adı kuralı (uzantı: .avif / .webp / .jpg / .jpeg / .png):
//   hero-1 … hero-4        → ana sayfa hero rotasyonu
//   <iştirak-id>           → iştirak paneli + iştirak detay hero'su (ör. omar-ahsap.webp)
//   project-<proje-id>     → proje kartı ve proje detay hero'su
//   group                  → kurumsal sayfalar (hakkımızda / vizyon)
// Aynı ada sahip birden çok format varsa <picture> ile avif → webp → jpg sırasında sunulur.
// Fotoğraf yoksa ilgili bileşen programatik SVG sahnesine geri düşer.

import fs from 'node:fs';
import path from 'node:path';

const FORMATS = ['avif', 'webp', 'jpg', 'jpeg', 'png'];
const MIME = { avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };

export function scanPhotos(root) {
  const dir = path.join(root, 'assets/img/photos');
  const map = new Map();
  if (!fs.existsSync(dir)) return map;
  for (const f of fs.readdirSync(dir)) {
    const ext = path.extname(f).slice(1).toLowerCase();
    if (!FORMATS.includes(ext)) continue;
    const key = path.basename(f, path.extname(f));
    if (!map.has(key)) map.set(key, {});
    map.get(key)[ext] = `/assets/img/photos/${f}`;
  }
  return map;
}

// Bir anahtar için <picture> üretir; fotoğraf yoksa null döner.
// opts.eager: hero benzeri hemen görünen alanlar için lazy loading'i kapatır.
export function photoPicture(photos, key, opts = {}) {
  const set = photos.get(key);
  if (!set) return null;
  const fallback = set.jpg || set.jpeg || set.png || set.webp || set.avif;
  const sources = [];
  if (set.avif && fallback !== set.avif) sources.push(`<source srcset="${set.avif}" type="${MIME.avif}">`);
  if (set.webp && fallback !== set.webp) sources.push(`<source srcset="${set.webp}" type="${MIME.webp}">`);
  const loading = opts.eager ? 'fetchpriority="high"' : 'loading="lazy"';
  const img = `<img src="${fallback}" alt="" ${loading} decoding="async">`;
  return sources.length ? `<picture>${sources.join('')}${img}</picture>` : img;
}
