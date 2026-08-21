// OMAR GROUP — programatik SVG sanat sistemi.
// Fotoğraf yerine; her sektöre özgü, ince çizgili, sinematik soyut kompozisyonlar üretir.
// Tüm çıktılar inline SVG olarak gömülür; degrade kimlikleri (uid) ile çakışma önlenir.

const GOLD = '#C6A15B';

// Deterministik sözde-rastgele üretici (build'ler arasında sabit çıktı)
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f2 = (n) => Math.round(n * 100) / 100;

function svgWrap(uid, inner, opts = {}) {
  const vb = opts.viewBox || '0 0 800 800';
  const cls = opts.class ? ` class="${opts.class}"` : '';
  const pres = opts.preserve || 'xMidYMid slice';
  let scene = '', vig = '';
  if (opts.scene) {
    // Sinematik sahne: derin zemin + vurgu rengi ışıması + sıcak altın parıltı + vinyet.
    const c = opts.scene;
    scene = `<defs>
<linearGradient id="${uid}-sky" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0%" stop-color="#1A2130"/><stop offset="48%" stop-color="#111620"/><stop offset="100%" stop-color="#0A0D12"/></linearGradient>
<radialGradient id="${uid}-gl1" cx="0.7" cy="0.26" r="0.75"><stop offset="0%" stop-color="${c}" stop-opacity="0.4"/><stop offset="46%" stop-color="${c}" stop-opacity="0.1"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient>
<radialGradient id="${uid}-gl2" cx="0.12" cy="0.9" r="0.7"><stop offset="0%" stop-color="${GOLD}" stop-opacity="0.16"/><stop offset="100%" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
<radialGradient id="${uid}-vig" cx="0.5" cy="0.44" r="0.78"><stop offset="0%" stop-color="#05070A" stop-opacity="0"/><stop offset="72%" stop-color="#05070A" stop-opacity="0.1"/><stop offset="100%" stop-color="#05070A" stop-opacity="0.62"/></radialGradient>
</defs>
<rect width="800" height="800" fill="url(#${uid}-sky)"/>
<rect width="800" height="800" fill="url(#${uid}-gl1)"/>
<rect width="800" height="800" fill="url(#${uid}-gl2)"/>`;
    vig = `<rect width="800" height="800" fill="url(#${uid}-vig)"/>`;
  }
  return `<svg${cls} viewBox="${vb}" preserveAspectRatio="${pres}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" role="presentation">${scene}${inner}${vig}</svg>`;
}

/* ---------------- Sektör sanatları ---------------- */

// Ahşap: akan damar/halka çizgileri + budak
function artWood(uid, c, opts) {
  const r = rng(11);
  let paths = '';
  const knotX = 560, knotY = 300;
  for (let i = 0; i < 26; i++) {
    const y0 = 30 + i * 30 + r() * 8;
    let d = `M -20 ${f2(y0)}`;
    for (let x = 0; x <= 820; x += 82) {
      const dx = x + 41;
      const distK = Math.hypot(x - knotX, y0 - knotY);
      const bulge = distK < 190 ? (190 - distK) * 0.55 * (y0 > knotY ? 1 : -1) : 0;
      const wob = Math.sin((x + i * 57) / 118) * (10 + r() * 12);
      d += ` Q ${f2(dx)} ${f2(y0 + wob + bulge)}, ${f2(x + 82)} ${f2(y0 + (r() - 0.5) * 9)}`;
    }
    const o = i % 6 === 0 ? 0.5 : 0.1 + r() * 0.14;
    const w = i % 6 === 0 ? 1.6 : 1;
    paths += `<path d="${d}" stroke="${c}" stroke-width="${w}" opacity="${f2(o)}"/>`;
  }
  for (let k = 0; k < 4; k++) {
    paths += `<ellipse cx="${knotX}" cy="${knotY}" rx="${14 + k * 13}" ry="${9 + k * 9}" stroke="${c}" opacity="${f2(0.45 - k * 0.09)}" stroke-width="1.2"/>`;
  }
  return svgWrap(uid, paths, opts);
}

// Ev kimyası: saflık — yükselen damla/baloncuklar + yumuşak dalga
function artHomechem(uid, c, opts) {
  const r = rng(23);
  let out = `<defs><radialGradient id="${uid}-g"><stop offset="0%" stop-color="${c}" stop-opacity="0.35"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
  out += `<circle cx="560" cy="250" r="220" fill="url(#${uid}-g)"/>`;
  for (let i = 0; i < 34; i++) {
    const cx = 60 + r() * 680, cy = 80 + r() * 640, rad = 3 + r() * (i % 7 === 0 ? 52 : 20);
    if (i % 3 === 0) out += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(rad)}" fill="${c}" opacity="${f2(0.05 + r() * 0.08)}"/>`;
    else out += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(rad)}" stroke="${c}" stroke-width="1.1" opacity="${f2(0.12 + r() * 0.25)}"/>`;
  }
  for (let w = 0; w < 3; w++) {
    let d = `M -20 ${560 + w * 60}`;
    for (let x = 0; x <= 820; x += 100) d += ` Q ${x + 50} ${560 + w * 60 + (w % 2 ? -26 : 26)}, ${x + 100} ${560 + w * 60}`;
    out += `<path d="${d}" stroke="${c}" stroke-width="1.2" opacity="${f2(0.32 - w * 0.09)}"/>`;
  }
  return svgWrap(uid, out, opts);
}

// Enerji: akım sinüsleri + parlak düğümler
function artEnergy(uid, c, opts) {
  const r = rng(37);
  let out = `<defs><linearGradient id="${uid}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c}" stop-opacity="0"/><stop offset="50%" stop-color="${c}" stop-opacity="0.4"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>`;
  out += `<rect x="588" y="0" width="2" height="800" fill="url(#${uid}-b)"/>`;
  for (let i = 0; i < 16; i++) {
    const y0 = 60 + i * 45;
    const amp = 14 + (i % 5) * 7;
    const ph = i * 0.9;
    let d = `M -20 ${y0}`;
    for (let x = -20; x <= 820; x += 20) d += ` L ${x} ${f2(y0 + Math.sin(x / 90 + ph) * amp)}`;
    const hot = i === 7;
    out += `<path d="${d}" stroke="${c}" stroke-width="${hot ? 1.8 : 1}" opacity="${hot ? 0.7 : f2(0.09 + (i % 4) * 0.05)}"/>`;
  }
  for (let n = 0; n < 7; n++) {
    const x = 70 + r() * 660, y = 90 + r() * 620;
    out += `<circle cx="${f2(x)}" cy="${f2(y)}" r="2.4" fill="${c}" opacity="0.85"/><circle cx="${f2(x)}" cy="${f2(y)}" r="9" stroke="${c}" stroke-width="1" opacity="0.3"/>`;
  }
  return svgWrap(uid, out, opts);
}

// Yaratıcı iletişim: diyafram yaprakları + ışınlar
function artCreative(uid, c, opts) {
  let out = '';
  const cx = 400, cy = 380;
  for (let ring = 0; ring < 4; ring++) {
    out += `<circle cx="${cx}" cy="${cy}" r="${120 + ring * 62}" stroke="${c}" stroke-width="1" opacity="${f2(0.3 - ring * 0.06)}"/>`;
  }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const deg = (a * 180) / Math.PI;
    out += `<path d="M ${cx} ${cy - 258} A 258 258 0 0 1 ${f2(cx + 258 * Math.sin(0.9))} ${f2(cy - 258 * Math.cos(0.9))}" stroke="${c}" stroke-width="1.4" opacity="0.4" transform="rotate(${f2(deg)} ${cx} ${cy})"/>`;
  }
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + 0.13;
    const r1 = 300, r2 = 300 + 30 + (i % 5) * 34;
    out += `<line x1="${f2(cx + r1 * Math.cos(a))}" y1="${f2(cy + r1 * Math.sin(a))}" x2="${f2(cx + r2 * Math.cos(a))}" y2="${f2(cy + r2 * Math.sin(a))}" stroke="${c}" stroke-width="1" opacity="${f2(0.14 + (i % 3) * 0.1)}"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="7" fill="${c}" opacity="0.9"/><circle cx="${cx}" cy="${cy}" r="46" stroke="${c}" stroke-width="1.4" opacity="0.6"/>`;
  return svgWrap(uid, out, opts);
}

// Endüstriyel kimya: altıgen kafes + vurgulu bağlar
function artChem(uid, c, opts) {
  const r = rng(53);
  let out = '';
  const R = 52, dx = R * 1.732, dy = R * 1.5;
  const nodes = [];
  for (let row = -1; row < 12; row++) {
    for (let col = -1; col < 10; col++) {
      const x = col * dx + (row % 2 ? dx / 2 : 0);
      const y = row * dy;
      let d = '';
      for (let k = 0; k <= 6; k++) {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        d += `${k ? 'L' : 'M'} ${f2(x + R * Math.cos(a))} ${f2(y + R * Math.sin(a))} `;
      }
      const glow = r() > 0.9;
      out += `<path d="${d}Z" stroke="${c}" stroke-width="${glow ? 1.4 : 1}" opacity="${glow ? 0.45 : f2(0.07 + r() * 0.08)}"/>`;
      if (r() > 0.88) nodes.push([x + R * Math.cos(Math.PI / 6), y + R * Math.sin(Math.PI / 6)]);
    }
  }
  for (const [x, y] of nodes.slice(0, 12)) {
    out += `<circle cx="${f2(x)}" cy="${f2(y)}" r="4" fill="${c}" opacity="0.75"/><circle cx="${f2(x)}" cy="${f2(y)}" r="11" stroke="${c}" stroke-width="1" opacity="0.25"/>`;
  }
  return svgWrap(uid, out, opts);
}

// Uluslararası ticaret: küre kafesi + rota yayları
function artTrade(uid, c, opts) {
  const r = rng(71);
  let out = '';
  const cx = 400, cy = 420, R = 300;
  out += `<circle cx="${cx}" cy="${cy}" r="${R}" stroke="${c}" stroke-width="1.1" opacity="0.35"/>`;
  for (let i = 1; i < 6; i++) {
    const rx = R * Math.cos((i / 6) * Math.PI * 0.5 - 0.0001) * (i / 6 < 0.5 ? 1 : 1);
    const k = Math.abs(Math.cos((i / 6) * Math.PI));
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${f2(R * k)}" ry="${R}" stroke="${c}" stroke-width="0.9" opacity="0.16"/>`;
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${f2(R * k)}" stroke="${c}" stroke-width="0.9" opacity="0.16"/>`;
  }
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = r() * Math.PI * 2, rad = R * (0.25 + r() * 0.68);
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 2) % pts.length];
    const mx = (x1 + x2) / 2 + (y2 - y1) * 0.25, my = (y1 + y2) / 2 - (x2 - x1) * 0.25;
    out += `<path d="M ${f2(x1)} ${f2(y1)} Q ${f2(mx)} ${f2(my)}, ${f2(x2)} ${f2(y2)}" stroke="${c}" stroke-width="1.1" opacity="${f2(0.3 + (i % 3) * 0.12)}"/>`;
  }
  for (const [x, y] of pts) out += `<circle cx="${f2(x)}" cy="${f2(y)}" r="3" fill="${c}" opacity="0.85"/>`;
  return svgWrap(uid, out, opts);
}

// Mimari: perspektif çizgileri + altın oran
function artArchitecture(uid, c, opts) {
  let out = '';
  const vx = 640, vy = 300;
  for (let i = 0; i < 15; i++) {
    const y = -60 + i * 64;
    out += `<line x1="-20" y1="${y}" x2="${vx}" y2="${vy}" stroke="${c}" stroke-width="1" opacity="${f2(0.08 + (i % 4) * 0.07)}"/>`;
  }
  let x = 30, gap = 8;
  for (let i = 0; i < 16; i++) {
    out += `<line x1="${f2(x)}" y1="-20" x2="${f2(x)}" y2="820" stroke="${c}" stroke-width="1" opacity="${f2(0.05 + (i % 5) * 0.05)}"/>`;
    x += gap; gap *= 1.32;
  }
  // Altın oran dikdörtgeni ve spiral yayı
  out += `<rect x="120" y="430" width="292.8" height="181" stroke="${c}" stroke-width="1.3" opacity="0.5"/>`;
  out += `<rect x="120" y="430" width="181" height="181" stroke="${c}" stroke-width="1" opacity="0.3"/>`;
  out += `<path d="M 120 430 A 181 181 0 0 1 301 611" stroke="${c}" stroke-width="1.4" opacity="0.65"/>`;
  out += `<circle cx="301" cy="430" r="3.4" fill="${c}" opacity="0.9"/>`;
  return svgWrap(uid, out, opts);
}

// Grup / genel: merkez halkalar + yedi ışın (yedi iştirak)
function artGroup(uid, c = GOLD, opts) {
  let out = '';
  const cx = 400, cy = 400;
  for (let i = 0; i < 5; i++) {
    out += `<circle cx="${cx}" cy="${cy}" r="${90 + i * 68}" stroke="${c}" stroke-width="1" opacity="${f2(0.26 - i * 0.045)}"/>`;
  }
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
    const x1 = cx + 96 * Math.cos(a), y1 = cy + 96 * Math.sin(a);
    const x2 = cx + 356 * Math.cos(a), y2 = cy + 356 * Math.sin(a);
    out += `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${c}" stroke-width="1" opacity="0.3"/>`;
    out += `<circle cx="${f2(x2)}" cy="${f2(y2)}" r="3.2" fill="${c}" opacity="0.8"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="5" fill="${c}" opacity="0.95"/>`;
  return svgWrap(uid, out, opts);
}

const ART = {
  wood: artWood,
  homechem: artHomechem,
  energy: artEnergy,
  creative: artCreative,
  chem: artChem,
  trade: artTrade,
  architecture: artArchitecture,
  group: (uid, c, opts) => artGroup(uid, c, opts),
};

// opts.scene: true → çizgi sanatının altına sinematik sahne (zemin + ışıma + vinyet) serilir.
export function sectorArt(style, accent, uid, opts = {}) {
  const fn = ART[style] || artGroup;
  return fn(uid, accent || GOLD, opts.scene ? { scene: accent || GOLD } : {});
}

/* ---------------- Logo ve monogram ---------------- */

// Monogram: tek merkez (O) etrafında yedi iştiraki simgeleyen yedi işaret.
export function monogram(size = 40, cls = 'logo-mark') {
  const c = 24, r1 = 15.5, r2 = 11.5;
  let ticks = '';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
    const x1 = c + (r1 + 2.4) * Math.cos(a), y1 = c + (r1 + 2.4) * Math.sin(a);
    const x2 = c + (r1 + 6.4) * Math.cos(a), y2 = c + (r1 + 6.4) * Math.sin(a);
    ticks += `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><circle cx="${c}" cy="${c}" r="${r1}" stroke="currentColor" stroke-width="2"/><circle cx="${c}" cy="${c}" r="${r2}" stroke="currentColor" stroke-width="1" opacity="0.55"/>${ticks}</svg>`;
}

// Favicon: koyu zemin üzerinde altın monogram (bağımsız dosya)
export function faviconSvg() {
  const c = 24, r1 = 14, r2 = 10.2;
  let ticks = '';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
    const x1 = c + (r1 + 2.2) * Math.cos(a), y1 = c + (r1 + 2.2) * Math.sin(a);
    const x2 = c + (r1 + 5.6) * Math.cos(a), y2 = c + (r1 + 5.6) * Math.sin(a);
    ticks += `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${GOLD}" stroke-width="1.7" stroke-linecap="round"/>`;
  }
  return `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="10" fill="#0D1015"/><circle cx="${c}" cy="${c}" r="${r1}" stroke="${GOLD}" stroke-width="2"/><circle cx="${c}" cy="${c}" r="${r2}" stroke="${GOLD}" stroke-width="1" opacity="0.55"/>${ticks}</svg>`;
}

/* ---------------- İkonlar (24x24, çizgi) ---------------- */

const ICONS = {
  wood: '<path d="M4 17c3-1.5 5-4.5 5-8M4 12.5C6.2 11.4 7.6 9.3 7.8 7M4 21c4.6-2 8-6.6 8-12M15 3c-2 2.6-3 5.9-3 9 0 3.4 1.2 6.6 3 9M19 5c-1.6 2.2-2.5 5-2.5 8s.9 5.8 2.5 8"/>',
  homechem: '<path d="M12 3c3 4 6 7.2 6 11a6 6 0 0 1-12 0c0-3.8 3-7 6-11Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  energy: '<path d="M13 2 5 13h5.5L10 22l8-11h-5.5L13 2Z"/>',
  creative: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v3.2M12 17.8V21M3 12h3.2M17.8 12H21M5.8 5.8 8 8M16 16l2.2 2.2M18.2 5.8 16 8M8 16l-2.2 2.2"/>',
  chem: '<path d="M10 3h4M11 3v5.2L5.6 17a3 3 0 0 0 2.6 4.5h7.6a3 3 0 0 0 2.6-4.5L13 8.2V3"/><path d="M8 14h8"/>',
  trade: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9Z"/>',
  architecture: '<path d="M3 21h18M6 21V8l6-4 6 4v13M10 21v-5h4v5M9.5 11h5"/>',
  investment: '<path d="M4 20V10M9.5 20V4M15 20v-9M20.5 20V7"/><path d="M2.5 20h19"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  pin: '<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.4 13.4 0 0 1 0 18 13.4 13.4 0 0 1 0-18Z"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  shield: '<path d="M12 3 5 6v5c0 5 3 8.4 7 10 4-1.6 7-5 7-10V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
};

export function icon(name, size = 24, cls = 'icon') {
  const body = ICONS[name] || ICONS.arrow;
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
}

/* ---------------- Dünya paneli ---------------- */

// Sade, premium bir "küresel varlık" paneli: graticule + konum işaretleri + bağlantı yayları.
// Doğruluk iddiası taşıyan bir harita değil; lokasyonların soyut, zarif bir temsili.
export function worldPanel(locations, lang, tFn) {
  const W = 1200, H = 520;
  let out = '';
  // Graticule
  for (let i = 1; i < 12; i++) {
    out += `<line x1="${(W / 12) * i}" y1="0" x2="${(W / 12) * i}" y2="${H}" stroke="currentColor" stroke-width="0.6" opacity="0.10"/>`;
  }
  for (let i = 1; i < 6; i++) {
    out += `<line x1="0" y1="${(H / 6) * i}" x2="${W}" y2="${(H / 6) * i}" stroke="currentColor" stroke-width="0.6" opacity="0.10"/>`;
  }
  // Lon/lat → pano koordinatı (Avrupa/Anadolu odaklı pencere: lon 4..34, lat 50..38)
  const px = (lon) => ((lon - 4) / 30) * W * 0.72 + W * 0.14;
  const py = (lat) => ((50 - lat) / 12) * H * 0.56 + H * 0.2;
  const pts = locations.map((l) => ({ ...l, x: px(l.lon), y: py(l.lat) }));
  // Bağlantı yayları
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j];
      const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - Math.abs(a.x - b.x) * 0.18 - 30;
      out += `<path d="M ${f2(a.x)} ${f2(a.y)} Q ${f2(mx)} ${f2(my)}, ${f2(b.x)} ${f2(b.y)}" stroke="${GOLD}" stroke-width="1.1" opacity="0.5" stroke-dasharray="1 6" stroke-linecap="round"/>`;
    }
  }
  // İşaretler + etiketler (labelAnchor / labelDy ile çakışmalar location verisinden yönetilir)
  for (const p of pts) {
    const label = tFn(p.city, lang);
    const anchor = p.labelAnchor || (p.x > W * 0.75 ? 'end' : 'start');
    const dy = typeof p.labelDy === 'number' ? p.labelDy : -14;
    const lx = anchor === 'end' ? p.x - 16 : p.x + 16;
    out += `<circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="4" fill="${GOLD}"/>`;
    out += `<circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="10" stroke="${GOLD}" stroke-width="1" opacity="0.5" class="pulse"/>`;
    out += `<circle cx="${f2(p.x)}" cy="${f2(p.y)}" r="17" stroke="${GOLD}" stroke-width="0.7" opacity="0.22"/>`;
    out += `<text x="${f2(lx)}" y="${f2(p.y + dy)}" text-anchor="${anchor}" class="world-label">${label}</text>`;
    out += `<text x="${f2(lx)}" y="${f2(p.y + dy + 17)}" text-anchor="${anchor}" class="world-sub">${tFn(p.role, lang)}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${locations.map((l) => tFn(l.city, lang)).join(', ')}">${out}</svg>`;
}

/* ---------------- Sinerji diyagramı ---------------- */

// Merkezde OMAR GROUP, çevresinde iştirak düğümleri; ince bağlantı hatları.
export function synergyDiagram(companies, lang, tFn) {
  const W = 900, H = 640, cx = W / 2, cy = H / 2;
  const R = 236;
  let lines = '', nodes = '';
  const n = companies.length;
  companies.forEach((co, i) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    const x = cx + R * Math.cos(a), y = cy + (R * 0.78) * Math.sin(a);
    lines += `<line x1="${cx}" y1="${cy}" x2="${f2(x)}" y2="${f2(y)}" stroke="currentColor" stroke-width="1" opacity="0.18" class="syn-line" data-co="${co.id}"/>`;
    const next = companies[(i + 1) % n];
    const a2 = -Math.PI / 2 + (((i + 1) % n) / n) * Math.PI * 2;
    const x2 = cx + R * Math.cos(a2), y2 = cy + (R * 0.78) * Math.sin(a2);
    lines += `<path d="M ${f2(x)} ${f2(y)} Q ${cx} ${cy}, ${f2(x2)} ${f2(y2)}" stroke="currentColor" stroke-width="0.7" opacity="0.07"/>`;
    nodes += `<g class="syn-node" data-co="${co.id}" data-accent="${co.accent}" tabindex="0" role="button" aria-label="${tFn(co.name, lang)}">
      <circle cx="${f2(x)}" cy="${f2(y)}" r="34" class="syn-halo" fill="${co.accent}" opacity="0"/>
      <circle cx="${f2(x)}" cy="${f2(y)}" r="26" class="syn-dot" stroke="${co.accent}" stroke-width="1.5" fill="rgba(13,16,21,0.85)"/>
      <circle cx="${f2(x)}" cy="${f2(y)}" r="5" fill="${co.accent}"/>
      <text x="${f2(x)}" y="${f2(y + (y > cy ? 52 : -44))}" text-anchor="middle" class="syn-label">${tFn(co.name, lang)}</text>
    </g>`;
  });
  const center = `<g class="syn-center"><circle cx="${cx}" cy="${cy}" r="58" stroke="${GOLD}" stroke-width="1.4" fill="rgba(13,16,21,0.9)"/><circle cx="${cx}" cy="${cy}" r="49" stroke="${GOLD}" stroke-width="0.7" opacity="0.5"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" class="syn-center-t1">OMAR</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="syn-center-t2">GROUP</text></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" fill="none" xmlns="http://www.w3.org/2000/svg" class="synergy-svg">${lines}${center}${nodes}</svg>`;
}

// İnce doku (grain) — data URI olarak CSS'te kullanılır
export function grainDataUri() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="120" height="120" filter="url(#n)" opacity="0.05"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export { GOLD };
