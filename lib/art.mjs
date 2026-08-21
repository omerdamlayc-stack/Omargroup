// OMAR GROUP — jeneratif görsel sistem (inline SVG)
// Stok görsel kullanılmaz: her sektör için sinematik, soyut ve deterministik
// SVG atmosferleri build sırasında üretilir. Gerçek fotoğraf/video arşivi
// hazır olduğunda bu atmosferler medya slotlarıyla değiştirilebilir
// (bkz. README — Görsel Yönetimi).
import { mulberry32, round1 } from './util.mjs';

const P = (deg, r, cx = 0, cy = 0) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [round1(cx + r * Math.cos(a)), round1(cy + r * Math.sin(a))];
};

// ── Yedi parçalı halka monogram: yedi iştirak, tek form ─────────────────────
export function mark(size = 44, { cls = '', stroke = 'currentColor', draw = false } = {}) {
  const c = 50, r = 38, seg = 360 / 7, gap = 9, w = 7.5;
  let paths = '';
  for (let i = 0; i < 7; i++) {
    const a1 = i * seg + gap / 2;
    const a2 = (i + 1) * seg - gap / 2;
    const [x1, y1] = P(a1, r, c, c);
    const [x2, y2] = P(a2, r, c, c);
    paths += `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}"${draw ? ' pathLength="1"' : ''}/>`;
  }
  const core = `<circle cx="${c}" cy="${c}" r="9.5" fill="${stroke}" stroke="none"/>`;
  return `<svg class="mark${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" aria-hidden="true" focusable="false">${paths}${core}</svg>`;
}

// ── Ortak SVG kabuğu ────────────────────────────────────────────────────────
const shell = (inner, { vb = '0 0 1600 1000', cls = '' } = {}) =>
  `<svg class="atm${cls ? ' ' + cls : ''}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`;

const lin = (id, from, to, deg = 90) => {
  const a = ((deg - 90) * Math.PI) / 180;
  const x = Math.cos(a) * 0.5, y = Math.sin(a) * 0.5;
  return `<linearGradient id="${id}" x1="${round1(0.5 - x)}" y1="${round1(0.5 - y)}" x2="${round1(0.5 + x)}" y2="${round1(0.5 + y)}">${from
    .map((s, i) => `<stop offset="${round1((i / (from.length - 1)) * 100)}%" stop-color="${s}"/>`)
    .join('')}</linearGradient>`;
  // "to" param kullanılmıyor; from = stop dizisi
};

const rad = (id, stops, cx = 0.5, cy = 0.5, r = 0.7) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops
    .map(([o, c, op]) => `<stop offset="${o}%" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`)
    .join('')}</radialGradient>`;

// ── Tema atmosferleri ───────────────────────────────────────────────────────

function atmGroup(id) {
  const g = `<defs>
    ${lin(id + 'b', ['#0B0D10', '#10141B', '#0B0D10'], null, 115)}
    ${rad(id + 'g', [[0, '#C6A15B', 0.16], [45, '#C6A15B', 0.05], [100, '#C6A15B', 0]], 0.72, 0.3, 0.75)}
    ${rad(id + 'g2', [[0, '#3D4B63', 0.35], [100, '#3D4B63', 0]], 0.18, 0.85, 0.8)}
  </defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/>
  <rect width="1600" height="1000" fill="url(#${id}g2)"/>
  <g class="atm-drift"><rect width="1600" height="1000" fill="url(#${id}g)"/></g>`;
  // ince diyagonal çizgiler
  let lines = '<g stroke="#E9E5DC" stroke-opacity="0.045" stroke-width="1">';
  for (let i = 0; i < 11; i++) {
    const x = -200 + i * 200;
    lines += `<line x1="${x}" y1="1100" x2="${x + 560}" y2="-100"/>`;
  }
  lines += '</g>';
  // büyük, soluk yedi parçalı halka
  const ring = `<g class="atm-drift2" transform="translate(1190 310)" opacity="0.16">${ringArcs(330, 13, '#C6A15B')}</g>
  <g transform="translate(1190 310)" opacity="0.05">${ringArcs(470, 1.5, '#E9E5DC')}</g>`;
  return shell(g + lines + ring);
}

function ringArcs(r, w, color) {
  const seg = 360 / 7, gap = 7;
  let s = `<g fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round">`;
  for (let i = 0; i < 7; i++) {
    const [x1, y1] = P(i * seg + gap / 2, r);
    const [x2, y2] = P((i + 1) * seg - gap / 2, r);
    s += `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}"/>`;
  }
  return s + '</g>';
}

function atmWood(id, accent = '#B4885A') {
  const rand = mulberry32(41);
  let paths = '';
  for (let i = 0; i < 15; i++) {
    const y = 40 + i * 66 + rand() * 30;
    const amp = 26 + rand() * 60;
    const op = 0.05 + rand() * 0.12;
    const wdt = 1 + rand() * 2.4;
    paths += `<path d="M-40 ${round1(y)} C 300 ${round1(y - amp)}, 560 ${round1(y + amp)}, 860 ${round1(y - amp * 0.5)} S 1400 ${round1(y + amp * 0.8)}, 1660 ${round1(y - amp * 0.3)}" fill="none" stroke="${accent}" stroke-opacity="${round1(op * 10) / 10}" stroke-width="${round1(wdt)}"/>`;
  }
  // budak halkaları
  let knots = '';
  const kx = 1150, ky = 640;
  for (let i = 0; i < 6; i++) {
    knots += `<ellipse cx="${kx}" cy="${ky}" rx="${34 + i * 26}" ry="${18 + i * 15}" fill="none" stroke="${accent}" stroke-opacity="${round1((0.14 - i * 0.018) * 100) / 100}" stroke-width="1.4"/>`;
  }
  return shell(`<defs>${lin(id + 'b', ['#14100C', '#1D1610', '#120E0A'], null, 100)}${rad(id + 'g', [[0, accent, 0.14], [100, accent, 0]], 0.75, 0.62, 0.65)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  <g class="atm-drift">${paths}</g>${knots}`);
}

function atmHomecare(id, accent = '#63ADA2') {
  const rand = mulberry32(7);
  let dots = '';
  for (let i = 0; i < 26; i++) {
    const x = rand() * 1600, y = rand() * 1000, r = 6 + rand() * 90;
    const op = 0.03 + rand() * 0.09;
    dots += `<circle cx="${round1(x)}" cy="${round1(y)}" r="${round1(r)}" fill="none" stroke="${accent}" stroke-opacity="${round1(op * 100) / 100}" stroke-width="${r > 50 ? 1.4 : 2}"/>`;
  }
  const big = `<circle cx="1220" cy="300" r="230" fill="none" stroke="${accent}" stroke-opacity="0.18" stroke-width="1.6"/>
  <circle cx="1220" cy="300" r="164" fill="none" stroke="${accent}" stroke-opacity="0.1" stroke-width="1.2"/>
  <path d="M1220 90 a210 210 0 0 1 210 210" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="2.4" stroke-linecap="round"/>`;
  return shell(`<defs>${lin(id + 'b', ['#0B1213', '#0F1A1B', '#0B1112'], null, 120)}${rad(id + 'g', [[0, accent, 0.13], [100, accent, 0]], 0.72, 0.3, 0.7)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  <g class="atm-drift">${dots}</g>${big}`);
}

function atmEnergy(id, accent = '#D9A84E') {
  const rand = mulberry32(23);
  let traces = '';
  for (let i = 0; i < 9; i++) {
    const y = 90 + i * 105 + rand() * 26;
    const x1 = rand() * 260, seg1 = 220 + rand() * 340, drop = (rand() > 0.5 ? 1 : -1) * (46 + rand() * 90);
    const seg2 = 200 + rand() * 420;
    const op = 0.08 + rand() * 0.14;
    const pts = `M${round1(x1)} ${round1(y)} h${round1(seg1)} l46 ${round1(drop)} h${round1(seg2)} l40 ${round1(-drop * 0.6)} H1660`;
    traces += `<path d="${pts}" fill="none" stroke="${accent}" stroke-opacity="${round1(op * 100) / 100}" stroke-width="1.6"/>`;
    traces += `<circle cx="${round1(x1 + seg1)}" cy="${round1(y)}" r="4" fill="${accent}" fill-opacity="${round1(op * 160) / 100}"/>`;
  }
  const bright = `<g class="atm-pulse"><path d="M-40 640 H420 l60 -110 H900 l52 96 H1660" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="2.2"/>
  <circle cx="480" cy="530" r="5.5" fill="${accent}"/><circle cx="952" cy="626" r="5.5" fill="${accent}"/></g>`;
  return shell(`<defs>${lin(id + 'b', ['#0E0C08', '#171207', '#0D0B07'], null, 105)}${rad(id + 'g', [[0, accent, 0.15], [100, accent, 0]], 0.3, 0.68, 0.75)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  <g class="atm-drift">${traces}</g>${bright}`);
}

function atmCreative(id, accent = '#CE7059') {
  const rand = mulberry32(11);
  let ht = '<g>';
  for (let gx = 0; gx < 14; gx++)
    for (let gy = 0; gy < 9; gy++) {
      const r = 1.2 + (gx / 14) * 3.4;
      ht += `<circle cx="${1080 + gx * 34}" cy="${560 + gy * 34}" r="${round1(r)}" fill="${accent}" fill-opacity="${round1((0.05 + rand() * 0.12) * 100) / 100}"/>`;
    }
  ht += '</g>';
  const shapes = `
  <circle cx="360" cy="270" r="240" fill="${accent}" fill-opacity="0.07"/>
  <circle cx="560" cy="380" r="180" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="1.6"/>
  <rect x="1020" y="120" width="360" height="360" rx="8" fill="none" stroke="#E9E5DC" stroke-opacity="0.08" stroke-width="1.4" transform="rotate(12 1200 300)"/>
  <path d="M120 820 Q 480 640 900 830 T 1660 780" fill="none" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>`;
  return shell(`<defs>${lin(id + 'b', ['#120D0C', '#1A100E', '#100C0B'], null, 125)}${rad(id + 'g', [[0, accent, 0.13], [100, accent, 0]], 0.25, 0.25, 0.7)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  <g class="atm-drift">${shapes}</g>${ht}`);
}

function atmChemistry(id, accent = '#7D8FD4') {
  const rand = mulberry32(17);
  const nodes = [];
  for (let i = 0; i < 22; i++) nodes.push([rand() * 1600, rand() * 1000]);
  let bonds = `<g stroke="${accent}" stroke-width="1.2">`;
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const [x1, y1] = nodes[i], [x2, y2] = nodes[j];
      const d = Math.hypot(x1 - x2, y1 - y2);
      if (d < 280) bonds += `<line x1="${round1(x1)}" y1="${round1(y1)}" x2="${round1(x2)}" y2="${round1(y2)}" stroke-opacity="${round1((1 - d / 280) * 0.22 * 100) / 100}"/>`;
    }
  bonds += '</g>';
  let pts = '';
  for (const [x, y] of nodes) pts += `<circle cx="${round1(x)}" cy="${round1(y)}" r="${round1(2 + rand() * 3.4)}" fill="${accent}" fill-opacity="${round1((0.25 + rand() * 0.4) * 100) / 100}"/>`;
  // altıgen motifler
  let hex = '';
  const hexAt = (cx, cy, r, op) => {
    let d = '';
    for (let k = 0; k <= 6; k++) {
      const [x, y] = P(k * 60, r, cx, cy);
      d += (k ? 'L' : 'M') + x + ' ' + y + ' ';
    }
    return `<path d="${d}Z" fill="none" stroke="${accent}" stroke-opacity="${op}" stroke-width="1.5"/>`;
  };
  hex += hexAt(1240, 260, 90, 0.3) + hexAt(1330, 400, 62, 0.18) + hexAt(1140, 420, 44, 0.12);
  return shell(`<defs>${lin(id + 'b', ['#0B0D14', '#10131E', '#0A0C12'], null, 110)}${rad(id + 'g', [[0, accent, 0.14], [100, accent, 0]], 0.75, 0.3, 0.7)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  <g class="atm-drift">${bonds}${pts}</g>${hex}`);
}

function atmTrade(id, accent = '#6E9BB8') {
  const rand = mulberry32(29);
  const ports = [[190, 640], [470, 350], [820, 520], [1130, 260], [1420, 470], [980, 760], [1500, 720]];
  let arcs = `<g fill="none" stroke="${accent}" stroke-linecap="round">`;
  const pairs = [[0, 1], [1, 3], [0, 2], [2, 4], [3, 4], [2, 5], [4, 6], [1, 2]];
  for (const [a, b] of pairs) {
    const [x1, y1] = ports[a], [x2, y2] = ports[b];
    const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - Math.hypot(x2 - x1, y2 - y1) * 0.28;
    arcs += `<path d="M${x1} ${y1} Q ${round1(mx)} ${round1(my)} ${x2} ${y2}" stroke-opacity="${round1((0.14 + rand() * 0.2) * 100) / 100}" stroke-width="1.5" stroke-dasharray="1 7"/>`;
  }
  arcs += '</g>';
  let dots = '';
  for (const [x, y] of ports) dots += `<circle cx="${x}" cy="${y}" r="4.5" fill="${accent}" fill-opacity="0.8"/><circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${accent}" stroke-opacity="0.25"/>`;
  // enlem çizgileri
  let grid = `<g stroke="#E9E5DC" stroke-opacity="0.04">`;
  for (let i = 1; i < 7; i++) grid += `<line x1="0" y1="${i * 140}" x2="1600" y2="${i * 140}"/>`;
  for (let i = 1; i < 11; i++) grid += `<line x1="${i * 145}" y1="0" x2="${i * 145}" y2="1000"/>`;
  grid += '</g>';
  return shell(`<defs>${lin(id + 'b', ['#0A0E12', '#0E141B', '#090D11'], null, 115)}${rad(id + 'g', [[0, accent, 0.13], [100, accent, 0]], 0.68, 0.28, 0.75)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  ${grid}<g class="atm-drift">${arcs}</g>${dots}`);
}

function atmArchitecture(id, accent = '#B9AE9C') {
  let grid = `<g stroke="${accent}" stroke-opacity="0.06" stroke-width="1">`;
  for (let i = 0; i < 22; i++) grid += `<line x1="${i * 76}" y1="0" x2="${i * 76}" y2="1000"/>`;
  for (let i = 0; i < 14; i++) grid += `<line x1="0" y1="${i * 76}" x2="1600" y2="${i * 76}"/>`;
  grid += '</g>';
  // perspektif çizgileri
  const vx = 1210, vy = 420;
  let persp = `<g stroke="${accent}" stroke-opacity="0.2" stroke-width="1.3">`;
  for (const [x, y] of [[-100, 980], [180, 1050], [520, 1080], [-140, 620], [-80, 260], [140, -60], [620, -80]])
    persp += `<line x1="${x}" y1="${y}" x2="${vx}" y2="${vy}"/>`;
  persp += `</g><circle cx="${vx}" cy="${vy}" r="5" fill="${accent}" fill-opacity="0.7"/>
  <path d="M330 760 L330 300 L860 180 L860 760" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="1.8"/>
  <path d="M400 760 L400 340" stroke="${accent}" stroke-opacity="0.14" stroke-width="1.2"/>
  <path d="M500 760 L500 318" stroke="${accent}" stroke-opacity="0.14" stroke-width="1.2"/>
  <path d="M330 460 L860 350" stroke="${accent}" stroke-opacity="0.14" stroke-width="1.2"/>`;
  return shell(`<defs>${lin(id + 'b', ['#0E0E0C', '#151511', '#0D0D0B'], null, 100)}${rad(id + 'g', [[0, accent, 0.1], [100, accent, 0]], 0.3, 0.3, 0.8)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  ${grid}<g class="atm-drift">${persp}</g>`);
}

function atmInvestment(id, accent = '#C6A15B') {
  const rand = mulberry32(53);
  let steps = `<g fill="none" stroke="${accent}" stroke-linecap="round">`;
  for (let i = 0; i < 6; i++) {
    const y0 = 880 - i * 40;
    const op = 0.08 + i * 0.05;
    steps += `<path d="M-40 ${y0} L340 ${y0 - 90} L700 ${y0 - 60} L1080 ${y0 - 210} L1660 ${y0 - 260}" stroke-opacity="${round1(op * 100) / 100}" stroke-width="${1.2 + i * 0.3}"/>`;
  }
  steps += '</g>';
  let bars = '';
  for (let i = 0; i < 12; i++) {
    const h = 60 + rand() * 300 + i * 16;
    bars += `<rect x="${140 + i * 118}" y="${1000 - h}" width="2.5" height="${round1(h)}" fill="${accent}" fill-opacity="${round1((0.1 + rand() * 0.16) * 100) / 100}"/>`;
  }
  return shell(`<defs>${lin(id + 'b', ['#0C0B09', '#14110B', '#0B0A08'], null, 100)}${rad(id + 'g', [[0, accent, 0.13], [100, accent, 0]], 0.8, 0.75, 0.75)}</defs>
  <rect width="1600" height="1000" fill="url(#${id}b)"/><rect width="1600" height="1000" fill="url(#${id}g)"/>
  ${bars}<g class="atm-drift">${steps}</g>`);
}

const THEMES = {
  group: atmGroup,
  wood: atmWood,
  homecare: atmHomecare,
  energy: atmEnergy,
  creative: atmCreative,
  chemistry: atmChemistry,
  trade: atmTrade,
  architecture: atmArchitecture,
  investment: atmInvestment
};

let atmCounter = 0;
export function atmosphere(theme, accent) {
  const id = 'a' + (++atmCounter).toString(36) + '_';
  const fn = THEMES[theme] || atmGroup;
  return fn(id, accent);
}
export const resetAtmIds = () => { atmCounter = 0; };

// ── Küresel varlık: tel kafes küre ──────────────────────────────────────────
export function globe({ accent = '#C6A15B' } = {}) {
  const cx = 330, cy = 330, R = 300, tilt = 22;
  const sin = Math.sin((tilt * Math.PI) / 180), cos = Math.cos((tilt * Math.PI) / 180);
  let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#E9E5DC" stroke-opacity="0.22" stroke-width="1.4"/>`;
  // meridyenler
  for (const a of [15, 40, 65, 90, 115, 140, 165]) {
    const rx = Math.abs(Math.cos((a * Math.PI) / 180)) * R;
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${round1(rx)}" ry="${R}" fill="none" stroke="#E9E5DC" stroke-opacity="0.09" stroke-width="1"/>`;
  }
  // paraleller (eğik projeksiyon)
  for (const lat of [-60, -30, 0, 30, 60]) {
    const lr = (lat * Math.PI) / 180;
    const rp = Math.cos(lr) * R;
    const yc = cy - Math.sin(lr) * R * cos;
    g += `<ellipse cx="${cx}" cy="${round1(yc)}" rx="${round1(rp)}" ry="${round1(rp * sin)}" fill="none" stroke="#E9E5DC" stroke-opacity="${lat === 0 ? 0.16 : 0.09}" stroke-width="1"/>`;
  }
  // ofis düğümleri (stilize konumlar) + bağlantı yayları
  const nodes = [
    { id: 'istanbul', x: cx + 108, y: cy - 64 },
    { id: 'corlu', x: cx + 64, y: cy - 34 },
    { id: 'zurich', x: cx - 52, y: cy - 128 }
  ];
  g += `<g fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round">
    <path d="M${nodes[0].x} ${nodes[0].y} Q ${cx + 40} ${cy - 150} ${nodes[2].x} ${nodes[2].y}"/>
    <path d="M${nodes[1].x} ${nodes[1].y} Q ${cx + 96} ${cy - 62} ${nodes[0].x} ${nodes[0].y}"/>
  </g>`;
  for (const n of nodes) {
    g += `<g class="globe-node" data-loc="${n.id}">
      <circle cx="${n.x}" cy="${n.y}" r="6" fill="${accent}"/>
      <circle class="globe-ring" cx="${n.x}" cy="${n.y}" r="14" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.4"/>
    </g>`;
  }
  return `<svg class="globe" viewBox="0 0 660 660" fill="none" role="img" aria-label="OMAR GROUP ofis lokasyonları — stilize küre">${g}</svg>`;
}

// ── Grup sinerjisi diyagramı ────────────────────────────────────────────────
// edges: iş birliği bağlantıları (subsidiaries.json id'leri)
const SYNERGY_EDGES = [
  ['omart-design', 'omar-ahsap'],
  ['omart-design', 'omar-elektrik'],
  ['art-kimya', 'odak-global'],
  ['odak-global', 'omar-ajans'],
  ['omar-tradeco', 'omar-ahsap'],
  ['omar-tradeco', 'odak-global'],
  ['omar-tradeco', 'art-kimya'],
  ['omar-ajans', 'omar-tradeco']
];

export function synergyDiagram(companies, lang, tFn) {
  const W = 1040, H = 700, cx = W / 2, cy = H / 2 + 10, R = 268;
  const pos = {};
  companies.forEach((c, i) => {
    const [x, y] = P((360 / companies.length) * i, R, cx, cy);
    pos[c.id] = { x, y, c };
  });
  let spokes = '';
  for (const c of companies) {
    const { x, y } = pos[c.id];
    spokes += `<line class="syn-spoke" data-for="${c.id}" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
  }
  let edges = '';
  for (const [a, b] of SYNERGY_EDGES) {
    if (!pos[a] || !pos[b]) continue;
    const A = pos[a], B = pos[b];
    const mx = (A.x + B.x) / 2 + (cx - (A.x + B.x) / 2) * 0.55;
    const my = (A.y + B.y) / 2 + (cy - (A.y + B.y) / 2) * 0.55;
    edges += `<path class="syn-edge" data-a="${a}" data-b="${b}" d="M${A.x} ${A.y} Q ${round1(mx)} ${round1(my)} ${B.x} ${B.y}"/>`;
  }
  let nodes = '';
  for (const c of companies) {
    const { x, y } = pos[c.id];
    const below = y > cy;
    const name = tFn(c.name, lang);
    nodes += `<g class="syn-node" data-company="${c.id}" tabindex="0" role="listitem" aria-label="${name}">
      <circle class="syn-hit" cx="${x}" cy="${y + (below ? 14 : -12)}" r="58"/>
      <circle class="syn-dot" cx="${x}" cy="${y}" r="10" style="--syn-accent:${c.accent}"/>
      <circle class="syn-halo" cx="${x}" cy="${y}" r="22" style="--syn-accent:${c.accent}"/>
      <text class="syn-label" x="${x}" y="${below ? y + 46 : y - 32}" text-anchor="middle">${name}</text>
    </g>`;
  }
  const center = `<g class="syn-center" transform="translate(${cx - 34} ${cy - 34}) scale(0.68)">${mark(100, { stroke: '#C6A15B' })}</g>
  <text class="syn-center-label" x="${cx}" y="${cy + 62}" text-anchor="middle">OMAR GROUP</text>`;
  return `<svg class="synergy" viewBox="0 0 ${W} ${H}" role="list" aria-label="${lang === 'tr' ? 'Grup şirketleri arasındaki iş birliği ağı' : 'The collaboration network between group companies'}">${spokes}${edges}${nodes}${center}</svg>`;
}

// ── Favicon (SVG) ───────────────────────────────────────────────────────────
export function faviconSVG() {
  const c = 50, r = 38, seg = 360 / 7, gap = 9;
  let paths = '';
  for (let i = 0; i < 7; i++) {
    const [x1, y1] = P(i * seg + gap / 2, r, c, c);
    const [x2, y2] = P((i + 1) * seg - gap / 2, r, c, c);
    paths += `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#0B0D10"/><g fill="none" stroke="#C6A15B" stroke-width="7.5" stroke-linecap="round" transform="translate(9 9) scale(0.82)">${paths}<circle cx="50" cy="50" r="9.5" fill="#C6A15B" stroke="none"/></g></svg>`;
}
