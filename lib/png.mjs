// Bağımlılıksız PNG üretimi — Open Graph varsayılan görseli (1200×630)
// Koyu antrasit zemin üzerinde yedi parçalı altın halka monogram.
// Gerçek marka görseli hazırlandığında assets/img/og-default.png ile değiştirilebilir.
import zlib from 'node:zlib';

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

export function encodePNG(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filtre: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit derinliği
  ihdr[9] = 6; // renk tipi RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const clamp255 = (v) => Math.max(0, Math.min(255, Math.round(v)));

export function ogImage() {
  const W = 1200, H = 630;
  const buf = Buffer.alloc(W * H * 4);
  const cx = W / 2, cy = H / 2 - 14;
  const R = 128, thick = 15, seg = 360 / 7, gap = 10;
  const gold = [198, 161, 91];

  const inSegment = (a) => {
    const m = ((a % seg) + seg) % seg;
    return m >= gap / 2 && m <= seg - gap / 2;
  };

  for (let y = 0; y < H; y++) {
    const tv = y / H;
    // dikey zemin gradyanı
    const base = [11 + 4 * (1 - tv), 13 + 5 * (1 - tv), 16 + 8 * (1 - tv)];
    for (let x = 0; x < W; x++) {
      const dx = x - cx, dy = y - cy;
      const dist = Math.hypot(dx, dy);
      let [r, g, b] = base;
      // altın parıltı
      const glow = Math.exp(-(dist * dist) / (2 * 210 * 210)) * 0.16;
      r += gold[0] * glow; g += gold[1] * glow; b += gold[2] * glow;
      // halka
      const band = Math.abs(dist - R);
      if (band < thick) {
        const ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
        const a = ((ang % 360) + 360) % 360;
        if (inSegment(a)) {
          const alpha = Math.min(1, (thick - band) / 2.2);
          r = r * (1 - alpha) + gold[0] * alpha;
          g = g * (1 - alpha) + gold[1] * alpha;
          b = b * (1 - alpha) + gold[2] * alpha;
        }
      }
      // merkez nokta
      if (dist < 26) {
        const alpha = Math.min(1, (26 - dist) / 2.2);
        r = r * (1 - alpha) + gold[0] * alpha;
        g = g * (1 - alpha) + gold[1] * alpha;
        b = b * (1 - alpha) + gold[2] * alpha;
      }
      // alt altın çizgi
      if (y >= H - 8 && y < H - 5) {
        const fade = 1 - Math.abs(x - cx) / cx;
        r = r * (1 - fade * 0.8) + gold[0] * fade * 0.8;
        g = g * (1 - fade * 0.8) + gold[1] * fade * 0.8;
        b = b * (1 - fade * 0.8) + gold[2] * fade * 0.8;
      }
      const o = (y * W + x) * 4;
      buf[o] = clamp255(r);
      buf[o + 1] = clamp255(g);
      buf[o + 2] = clamp255(b);
      buf[o + 3] = 255;
    }
  }
  return encodePNG(W, H, buf);
}
