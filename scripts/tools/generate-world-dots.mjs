/* Nokta-matris dünya haritası verisi üretir → scripts/lib/world-dots.json
   Kaynak: Natural Earth 110m kara verisi (world-atlas npm paketi, public domain).
   Build ağa çıkmaz; bu script yalnızca veriyi yenilemek istediğinizde çalıştırılır:

     npm i --no-save world-atlas topojson-client
     node scripts/tools/generate-world-dots.mjs

   Izgara eşit aralıklı (equirectangular) projeksiyonda örneklenir; Antarktika
   dışarıda bırakılır (lat -56..72). world-dots.json içindeki projeksiyon
   parametreleri, ofis işaretlerinin aynı düzleme oturması için art.mjs
   tarafından da kullanılır. */
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const topo = require('world-atlas/land-110m.json');
const { feature } = require('topojson-client');

const land = feature(topo, topo.objects.land); // FeatureCollection → MultiPolygon'lar
const rings = [];
for (const f of land.features) {
  const g = f.geometry;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const poly of polys) for (const ring of poly) rings.push(ring);
}

// Işın testi — tüm halkalar üzerinden parite (delikler kendiliğinden çıkarılır)
function onLand(lon, lat) {
  let inside = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

// Projeksiyon: lon -180..180 → x 0..W, lat 72..-56 → y TOP..TOP+128*SCALE
const W = 1200;
const SCALE = W / 360;              // px / derece
const LAT_MAX = 72, LAT_MIN = -56;
const TOP = 24;
const H = Math.round((LAT_MAX - LAT_MIN) * SCALE + TOP * 2);
const SPACING = 9;                  // nokta aralığı (px)

const dots = [];
let row = 0;
for (let y = TOP; y <= H - TOP; y += SPACING, row++) {
  const lat = LAT_MAX - (y - TOP) / SCALE;
  const offset = row % 2 ? SPACING / 2 : 0; // altıgen doku
  for (let x = offset; x <= W; x += SPACING) {
    const lon = x / SCALE - 180;
    if (onLand(lon, lat)) dots.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  }
}

const out = { w: W, h: H, top: TOP, scale: SCALE, latMax: LAT_MAX, latMin: LAT_MIN, spacing: SPACING, dots };
const dest = join(dirname(fileURLToPath(import.meta.url)), '..', 'lib', 'world-dots.json');
writeFileSync(dest, JSON.stringify(out));
console.log(`✓ ${dots.length} nokta → scripts/lib/world-dots.json (${W}×${H})`);
