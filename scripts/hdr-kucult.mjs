// Radiance .hdr (RGBE) dosyalarını yarı boyuta indirir (ortam ışığı için 512x256 yeter).
// Kullanım: node scripts/hdr-kucult.mjs public/sahne/hdri/*.hdr
import fs from 'node:fs';

function oku(buf) {
  let p = 0; const satir = () => { let s = ''; while (buf[p] !== 10) s += String.fromCharCode(buf[p++]); p++; return s; };
  let s; while ((s = satir()) !== '') { /* başlık */ }
  const [, h, , w] = satir().split(' ').map(Number);
  const out = new Float32Array(w * h * 3), sc = new Uint8Array(w * 4);
  for (let y = 0; y < h; y++) {
    if (buf[p] === 2 && buf[p + 1] === 2) {                    // yeni RLE
      p += 4;
      for (let c = 0; c < 4; c++) { let x = 0; while (x < w) { let n = buf[p++]; if (n > 128) { n -= 128; const v = buf[p++]; while (n--) sc[(x++) * 4 + c] = v; } else while (n--) sc[(x++) * 4 + c] = buf[p++]; } }
    } else { for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) sc[x * 4 + c] = buf[p++]; }
    for (let x = 0; x < w; x++) { const e = sc[x * 4 + 3], f = e ? Math.pow(2, e - 136) : 0; for (let c = 0; c < 3; c++) out[(y * w + x) * 3 + c] = sc[x * 4 + c] * f; }
  }
  return { w, h, d: out };
}
function yaz(w, h, d) {
  const head = Buffer.from(`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${h} +X ${w}\n`), px = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) { const r = d[i * 3], g = d[i * 3 + 1], b = d[i * 3 + 2], m = Math.max(r, g, b);
    if (m < 1e-32) continue; const e = Math.ceil(Math.log2(m)) , f = 256 / Math.pow(2, e); px[i * 4] = Math.min(255, r * f); px[i * 4 + 1] = Math.min(255, g * f); px[i * 4 + 2] = Math.min(255, b * f); px[i * 4 + 3] = e + 128; }
  return Buffer.concat([head, px]);
}
for (const f of process.argv.slice(2)) {
  const { w, h, d } = oku(fs.readFileSync(f)); if (w <= 512) { console.log(f, 'zaten küçük'); continue; }
  const W = w / 2, H = h / 2, o = new Float32Array(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) o[(y * W + x) * 3 + c] = (d[((2 * y) * w + 2 * x) * 3 + c] + d[((2 * y) * w + 2 * x + 1) * 3 + c] + d[((2 * y + 1) * w + 2 * x) * 3 + c] + d[((2 * y + 1) * w + 2 * x + 1) * 3 + c]) / 4;
  fs.writeFileSync(f, yaz(W, H, o)); console.log(f, w + 'x' + h, '->', W + 'x' + H, Math.round(fs.statSync(f).size / 1024) + ' KB');
}
