// Görsel anlatım: insert illüstrasyonları (saf SVG metni; DOM yok, testte de çalışır).
// Tarz karakterlerle aynı: kalın koyu kontur, sert gölgeli cel-shading (ışık sol üstten), sıcak/soğuk kenar ışığı,
// sinematik gün batımı arka planı ve hafif yarım ton (halftone) dokusu.
//   insertSVG(tur, veri, id) → '<svg ...>...</svg>'
// Çerçeveler: 'ekran' (elde tutulan telefon), 'polaroid' (beyaz kenarlı fotoğraf), 'kart' (koyu kart, altın kenar).
import { TURLER } from './kurallar.js';

const INK = '#16101d';
const r1 = n => Math.round(n * 10) / 10;
export const kacis = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- renk
const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const karis = (a, b, t) => { const x = hex(a), y = hex(b); return rgb(x.map((v, i) => v + (y[i] - v) * t)); };
const golgeR = c => karis(c, '#2a1446', 0.48);     // gölge morumsu-soğuk
const isikR = c => karis(c, '#fff0d2', 0.42);      // ışık sıcak

// ---------------------------------------------------------------- şekil
const rr = (x, y, w, h, r) => `M${r1(x + r)} ${r1(y)}H${r1(x + w - r)}Q${r1(x + w)} ${r1(y)} ${r1(x + w)} ${r1(y + r)}V${r1(y + h - r)}Q${r1(x + w)} ${r1(y + h)} ${r1(x + w - r)} ${r1(y + h)}H${r1(x + r)}Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - r)}V${r1(y + r)}Q${r1(x)} ${r1(y)} ${r1(x + r)} ${r1(y)}Z`;
const daire = (cx, cy, r) => `M${r1(cx - r)} ${r1(cy)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0Z`;
const elipsD = (cx, cy, rx, ry) => `M${r1(cx - rx)} ${r1(cy)}a${r1(rx)} ${r1(ry)} 0 1 0 ${r1(2 * rx)} 0a${r1(rx)} ${r1(ry)} 0 1 0 ${r1(-2 * rx)} 0Z`;
const poly = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
const cizgi = (d, renk = INK, w = 2.4, ek = '') => `<path d="${d}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${ek}/>`;
const dolu = (d, renk, ek = '') => `<path d="${d}" fill="${renk}"${ek}/>`;

// Cel-shading: şeklin sağ altında sert gölge, sol üstünde ince sıcak ışık hilali, üstte kalın kontur.
// c: { id, n, defs }  o: { s: gölge genişliği, h: ışık genişliği, w: kontur }
function cel(c, d, renk, o = {}) {
  const k = c.id + 'p' + (c.n++), s = o.s ?? 6, h = o.h ?? 2.2, w = o.w ?? 3;
  c.defs.push(`<path id="${k}" d="${d}"/><clipPath id="${k}c"><use href="#${k}"/></clipPath>`);
  return `<g clip-path="url(#${k}c)"><use href="#${k}" fill="${o.golge || golgeR(renk)}"/><use href="#${k}" fill="${o.isik || isikR(renk)}" transform="translate(${-s} ${-s})"/><use href="#${k}" fill="${renk}" transform="translate(${-s + h} ${-s + h})"/></g>` +
    (w ? `<use href="#${k}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>` : '');
}
function lg(c, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
  const k = c.id + 'g' + (c.n++);
  c.defs.push(`<linearGradient id="${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, s, a]) => `<stop offset="${o}" stop-color="${s}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`);
  return `url(#${k})`;
}
function rgd(c, stops, cx = 0.5, cy = 0.5, r = 0.6) {
  const k = c.id + 'g' + (c.n++);
  c.defs.push(`<radialGradient id="${k}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, s, a]) => `<stop offset="${o}" stop-color="${s}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`);
  return `url(#${k})`;
}
// Sinematik arka plan (x, y, w, h): gün batımı ya da gece; yarım ton noktaları ve çapraz ışık hüzmesi.
const TEMA = {
  gunbatimi: ['#ffb24a', '#f2585b', '#5a1e5c', '#1c0f2e'],
  gece: ['#5fb3d9', '#2c4f8a', '#1b1a45', '#0b0a1a'],
  sicak: ['#ffd27a', '#e98a3a', '#7a2f3a', '#1d1016'],
  soguk: ['#bfe8ff', '#5a8fc8', '#2b3a6b', '#101426'],
  pembe: ['#ffc2dc', '#ff5fa2', '#6a2a7a', '#1a0d26'],
  yesil: ['#d8ffb0', '#3fbf8f', '#1f5560', '#0b1a1e'],
};
function arka(c, x, y, w, h, tema = 'gunbatimi', isinlar = true) {
  const t = TEMA[tema] || TEMA.gunbatimi;
  const k = c.id + 'ht';
  if (!c.ht) { c.ht = 1; c.defs.push(`<pattern id="${k}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2.5" cy="2.5" r="1.05" fill="${INK}"/></pattern>`); }
  const kl = c.id + 'ak' + (c.n++); c.defs.push(`<clipPath id="${kl}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`);
  return `<g clip-path="url(#${kl})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${rgd(c, [[0, t[0]], [0.35, t[1]], [0.75, t[2]], [1, t[3]]], 0.62, 0.38, 0.85)}"/>` +
    (isinlar ? `<path d="M${x + w * 0.55} ${y}L${x + w * 0.78} ${y}L${x + w * 0.2} ${y + h}L${x - w * 0.1} ${y + h}Z" fill="#fff" opacity=".07"/><path d="M${x + w * 0.86} ${y}L${x + w * 0.94} ${y}L${x + w * 0.5} ${y + h}L${x + w * 0.38} ${y + h}Z" fill="#fff" opacity=".05"/>` : '') +
    `<rect x="${x}" y="${y + h * 0.45}" width="${w}" height="${h * 0.55}" fill="url(#${k})" opacity=".16"/></g>`;
}
// Kalın, okunur sahne yazısı (sahne içi yazılar için; hepsi kaçışlı)
const yaz = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-family="${o.font || 'Manrope, system-ui, sans-serif'}" font-size="${o.b || 11}" font-weight="${o.k || 700}" fill="${o.r || INK}"${o.h ? ` text-anchor="${o.h}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.it ? ' font-style="italic"' : ''}${o.op ? ` opacity="${o.op}"` : ''}>${kacis(s)}</text>`;
// Sözcük kaydırma: en çok `max` satır, taşan sonu "…"
export function sar(metin, genislik, max) {
  const sozler = String(metin || '').split(/\s+/).filter(Boolean), out = []; let s = '';
  for (const w of sozler) {
    if (!s) s = w; else if ((s + ' ' + w).length <= genislik) s += ' ' + w; else { out.push(s); s = w; }
    if (out.length === max) break;
  }
  if (out.length < max && s) out.push(s);
  const tum = sozler.join(' ');
  if (out.join(' ').length < tum.length) { let son = out[max - 1] || ''; if (son.length > genislik - 1) son = son.slice(0, genislik - 1); out[max - 1] = son.replace(/[\s.,;:]+$/, '') + '…'; }
  return out.map(l => l.length > genislik + 2 ? l.slice(0, genislik) + '…' : l);
}
const satirlar = (x, y, metin, gen, max, o = {}) => sar(metin, gen, max).map((l, i) => yaz(x, y + i * (o.ara || (o.b || 11) * 1.28), l, o)).join('');
const bas = s => (String(s || '?').trim()[0] || '?').toLocaleUpperCase('tr');

// ---------------------------------------------------------------- telefon (elde)
// Telefonu tutan el + gövde; ekranIci(x, y, w, h) ekran içeriğini verir. Görünüm alanı 240x270.
function eldeTelefon(c, ekranIci, tema = 'gece') {
  const X = 66, Y = 16, W = 118, H = 222;
  let s = arka(c, 0, 0, 240, 270, tema);
  s += dolu(daire(125, 120, 92), rgd(c, [[0, '#ffffff', 0.22], [1, '#ffffff', 0]]));
  s += `<g transform="rotate(-5 125 130)">`;
  s += cel(c, rr(X - 6, Y - 6, W + 12, H + 12, 22), '#2a2733', { s: 7, h: 2.5, w: 3.4 });
  s += dolu(rr(X, Y, W, H, 16), '#0d1016');
  const kl = c.id + 'ek'; c.defs.push(`<clipPath id="${kl}"><path d="${rr(X, Y, W, H, 16)}"/></clipPath>`);
  s += `<g clip-path="url(#${kl})">${ekranIci(X, Y, W, H)}<path d="M${X + W * 0.6} ${Y}L${X + W} ${Y}L${X + W} ${Y + H * 0.3}Z" fill="#fff" opacity=".06"/></g>`;
  s += dolu(rr(X + W / 2 - 18, Y + 5, 36, 9, 4.5), '#05060a');
  s += `</g>`;
  // el: başparmak sağdan, avuç alttan (genel ten, sıcak ışık)
  const ten = '#d39a74';
  s += cel(c, 'M40 270C44 236 52 214 70 202C84 194 98 198 104 210L118 238C124 252 128 262 128 270Z', ten, { s: 7 });
  s += cel(c, 'M186 196C200 194 210 204 206 216L196 246C192 256 180 256 178 246L176 212C176 204 180 197 186 196Z', ten, { s: 5 });
  s += cel(c, 'M60 214C52 214 46 222 50 230L62 244C68 250 78 246 76 236L72 222C70 216 66 214 60 214Z', ten, { s: 4 });
  return s;
}
const saatMetni = v => v.saat ? String(v.saat[0]).padStart(2, '0') + ':' + String(v.saat[1]).padStart(2, '0') : 'şimdi';

function telBildirim(c, v) {
  return eldeTelefon(c, (X, Y, W, H) => {
    let s = dolu(`M${X} ${Y}h${W}v${H}h${-W}Z`, lg(c, [[0, '#2a3f6e'], [0.6, '#3a2550'], [1, '#14101e']]));
    s += yaz(X + W / 2, Y + 50, '09:41', { b: 30, k: 800, r: '#fff', h: 'middle', op: 0.9 });
    s += yaz(X + W / 2, Y + 64, 'kilit ekranı', { b: 7.5, k: 600, r: '#cfd6ff', h: 'middle', op: 0.7 });
    const by = Y + 80, kim = v.kim || 'Yeni mesaj';
    s += dolu(rr(X + 6, by, W - 12, 82, 12), '#f5f2ee', ' opacity=".95"');
    s += dolu(rr(X + 12, by + 7, 16, 16, 4), '#25d366') + cizgi(`M${X + 16} ${by + 18}l2-4a4.5 4.5 0 1 1 2 2Z`, '#fff', 1.4);
    s += yaz(X + 32, by + 15, 'MESAJLAR', { b: 6.5, k: 800, r: '#6a6470', ls: 0.6 }) + yaz(X + W - 12, by + 15, 'şimdi', { b: 6.5, r: '#6a6470', h: 'end', k: 600 });
    s += yaz(X + 12, by + 33, kim === 'Sen' ? 'Sen' : kim, { b: 9.5, k: 800 });
    s += satirlar(X + 12, by + 46, v.mesaj || 'Yeni bir mesaj var', 23, 3, { b: 8.4, k: 600, r: '#2a2430', ara: 10.6 });
    s += dolu(rr(X + 6, by + 88, W - 12, 26, 10), '#f5f2ee', ' opacity=".55"');
    s += dolu(rr(X + 12, by + 97, W - 50, 4, 2), '#8a8290') + dolu(rr(X + 12, by + 104, W - 70, 4, 2), '#a8a0ae');
    return s;
  });
}
function telGrup(c, v) {
  return eldeTelefon(c, (X, Y, W, H) => {
    let s = dolu(`M${X} ${Y}h${W}v${H}h${-W}Z`, '#0b141a');
    s += dolu(`M${X} ${Y}h${W}v40h${-W}Z`, '#1f2c34');
    s += dolu(daire(X + 18, Y + 28, 8), '#7ac7a0') + yaz(X + 18, Y + 31, bas(v.grup), { b: 8, k: 800, r: '#0b141a', h: 'middle' });
    s += yaz(X + 31, Y + 27, sar(v.grup || 'Grup', 15, 1)[0], { b: 8.5, k: 800, r: '#e9edef' }) + yaz(X + 31, Y + 36, 'grup · 14 kişi', { b: 6.5, r: '#8696a0', k: 600 });
    // önceki mesajlar (yer tutucu balonlar)
    s += dolu(rr(X + 8, Y + 50, 64, 20, 7), '#202c33') + dolu(rr(X + 14, Y + 57, 40, 3.5, 2), '#53636c') + dolu(rr(X + 14, Y + 63, 28, 3.5, 2), '#53636c');
    s += dolu(rr(X + W - 64, Y + 76, 56, 16, 7), '#005c4b') + dolu(rr(X + W - 58, Y + 82, 38, 3.5, 2), '#3aa58c');
    const sat = sar(v.mesaj || '…', 20, 5), bh = 24 + sat.length * 10.5, by = Y + 100;
    s += dolu(rr(X + 8, by, W - 22, bh, 8), '#202c33');
    s += yaz(X + 14, by + 12, v.kim && v.kim !== 'Sen' ? v.kim : 'Biri', { b: 7.5, k: 800, r: '#f3a86a' });
    s += sat.map((l, i) => yaz(X + 14, by + 24 + i * 10.5, l, { b: 8.2, k: 600, r: '#e9edef' })).join('');
    s += yaz(X + W - 18, by + bh - 4, saatMetni(v), { b: 6, r: '#8696a0', h: 'end' });
    return s;
  }, 'soguk');
}
function telArama(c, v) {
  return eldeTelefon(c, (X, Y, W, H) => {
    let s = dolu(`M${X} ${Y}h${W}v${H}h${-W}Z`, lg(c, [[0, '#3c2a5c'], [0.5, '#1c2a48'], [1, '#0a0d16']]));
    s += yaz(X + W / 2, Y + 36, 'gelen arama', { b: 7.5, k: 700, r: '#cfd6ff', h: 'middle', ls: 0.5 });
    s += dolu(daire(X + W / 2, Y + 78, 26), '#ffffff', ' opacity=".12"') + dolu(daire(X + W / 2, Y + 78, 34), '#ffffff', ' opacity=".06"');
    s += cel(c, daire(X + W / 2, Y + 78, 20), '#8a7fd0', { s: 4, w: 2 }) + yaz(X + W / 2, Y + 85, bas(v.kim), { b: 18, k: 800, r: '#fff', h: 'middle' });
    s += satirlar(X + W / 2, Y + 122, v.kim || 'Bilinmeyen numara', 16, 2, { b: 11, k: 800, r: '#fff', h: 'middle' });
    s += yaz(X + W / 2, Y + 148, 'arıyor…', { b: 8, k: 600, r: '#cfd6ff', h: 'middle' });
    s += cel(c, daire(X + 30, Y + 190, 13), '#ff4d4d', { s: 3, w: 2 }) + cel(c, daire(X + W - 30, Y + 190, 13), '#2fd47a', { s: 3, w: 2 });
    s += cizgi(`M${X + 23} ${Y + 192}q7-6 14 0`, '#fff', 2.4) + cizgi(`M${X + W - 37} ${Y + 188}q7 6 14 0`, '#fff', 2.4);
    return s;
  }, 'pembe');
}
function telSosyal(c, v) {
  return eldeTelefon(c, (X, Y, W, H) => {
    let s = dolu(`M${X} ${Y}h${W}v${H}h${-W}Z`, '#fbfaf8');
    s += dolu(daire(X + 16, Y + 30, 8), lg(c, [[0, '#feda75'], [0.5, '#d62976'], [1, '#4f5bd5']], 0, 0, 1, 1));
    s += yaz(X + 28, Y + 33, v.kim ? v.kim.toLocaleLowerCase('tr').replace(/\s+/g, '.') : 'kullanici', { b: 8, k: 800 });
    s += arka(c, X, Y + 44, W, 96, 'gunbatimi');
    s += dolu(`M${X} ${Y + 140}L${X + 30} ${Y + 104}L${X + 52} ${Y + 122}L${X + 80} ${Y + 92}L${X + W} ${Y + 140}Z`, '#2a1430');
    s += dolu(daire(X + 82, Y + 70, 11), '#ffe7a8');
    s += cizgi(`M${X + 12} ${Y + 156}c0-6 8-6 8 0c0-6 8-6 8 0c0 6-8 10-8 12c0-2-8-6-8-12Z`, '#e0245e', 2) + dolu(`M${X + 12} ${Y + 156}c0-6 8-6 8 0c0-6 8-6 8 0c0 6-8 10-8 12c0-2-8-6-8-12Z`, '#e0245e');
    s += cizgi(`M${X + 34} ${Y + 150}h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-4 3v-3a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z`, INK, 1.6);
    s += yaz(X + 12, Y + 182, '2.418 beğeni', { b: 7.5, k: 800 });
    s += satirlar(X + 12, Y + 195, v.mesaj || 'yeni gönderi', 24, 2, { b: 7.5, k: 600, r: '#333' });
    return s;
  }, 'pembe');
}
function telKayit(c, v) {
  return eldeTelefon(c, (X, Y, W, H) => {
    let s = dolu(`M${X} ${Y}h${W}v${H}h${-W}Z`, '#0b141a');
    s += yaz(X + W / 2, Y + 40, v.kim || 'Ses kaydı', { b: 9, k: 800, r: '#e9edef', h: 'middle' });
    s += dolu(rr(X + 8, Y + 92, W - 16, 40, 12), '#202c33');
    s += cel(c, daire(X + 26, Y + 112, 11), '#25d366', { s: 3, w: 1.6 }) + dolu(poly([[X + 23, Y + 106], [X + 31, Y + 112], [X + 23, Y + 118]]), '#0b141a');
    for (let i = 0; i < 16; i++) { const h = 4 + Math.abs(Math.sin(i * 1.7) * 14); s += dolu(rr(X + 44 + i * 4, Y + 112 - h / 2, 2.4, h, 1.2), i < 6 ? '#25d366' : '#8696a0'); }
    s += yaz(X + W - 14, Y + 128, '0:37', { b: 6.5, r: '#8696a0', h: 'end' });
    s += v.mesaj ? satirlar(X + 10, Y + 156, '“' + v.mesaj + '”', 22, 4, { b: 7.8, k: 600, r: '#c7d0d4', it: 1 }) : '';
    return s;
  }, 'yesil');
}

// ---------------------------------------------------------------- sahne illüstrasyonları (200x150 alan, sol üst 0,0)
const S = {};
S.foto = (c, v) => arka(c, 0, 0, 200, 150, 'gunbatimi') + dolu(daire(140, 62, 22), '#ffe2a0', ' opacity=".95"') +
  dolu('M0 150V112Q40 98 80 108T160 100Q186 98 200 104V150Z', '#3a1a40') +
  cel(c, 'M62 150C62 120 70 104 86 100C80 92 80 78 90 72C100 66 112 72 112 84C112 92 108 98 104 100C118 104 126 120 126 150Z', '#1c1424', { s: 4, isik: '#ff8a5c' }) +
  cel(c, 'M118 150C118 126 124 112 138 108C132 100 132 88 142 84C152 80 160 88 158 98C158 104 154 108 150 110C162 114 168 128 168 150Z', '#1c1424', { s: 4, isik: '#ff8a5c' });
S.cerceve = (c) => dolu('M0 0h200v150H0Z', lg(c, [[0, '#5a3a2a'], [1, '#2a1a14']])) + dolu('M0 0h200v150H0Z', '#000', ' opacity=".0"') +
  cel(c, rr(44, 10, 112, 132, 4), '#c8932f', { s: 6, w: 3 }) + dolu(rr(56, 22, 88, 108, 2), lg(c, [[0, '#e8d2a6'], [1, '#a88454']])) +
  cel(c, 'M72 130C72 104 80 92 92 88C86 82 84 70 92 62C100 56 110 60 112 70C114 80 110 86 106 88C120 92 128 106 128 130Z', '#5a4030', { s: 4, w: 2 }) +
  cizgi(rr(56, 22, 88, 108, 2), '#6a4a1a', 2) + cizgi('M100 10L100 0', '#3a2a1a', 1.6) + dolu(daire(100, 6, 3), '#c8932f');
S.mektup = (c, v) => arka(c, 0, 0, 200, 150, 'sicak', false) +
  `<g transform="rotate(-6 100 76)">` + cel(c, poly([[36, 14], [164, 14], [168, 140], [32, 140]]), '#f3e6cc', { s: 7 }) +
  cizgi('M34 58H166M33 98H167', '#c9b48e', 1.2) +
  (v.mesaj ? satirlar(46, 36, v.mesaj, 24, 6, { b: 9.5, k: 600, r: '#3a2a5a', it: 1, font: 'Georgia, serif', ara: 15 }) :
    [32, 46, 60, 74, 88, 102, 116].map((y, i) => cizgi(`M46 ${y}q10 -4 20 0t20 0t20 0t20 0${i % 3 === 2 ? '' : 't20 0t10 0'}`, '#3a2a5a', 1.5)).join('')) + `</g>`;
S.not = (c, v) => arka(c, 0, 0, 200, 150, 'sicak', false) + `<g transform="rotate(4 100 76)">` +
  cel(c, poly([[48, 18], [152, 16], [156, 124], [60, 132], [44, 120]]), '#ffe066', { s: 7 }) + dolu(poly([[44, 120], [60, 132], [58, 116]]), '#d4b030') +
  dolu(rr(84, 10, 32, 14, 2), '#ffffff', ' opacity=".55"') +
  (v.mesaj ? satirlar(58, 44, v.mesaj, 16, 5, { b: 10, k: 700, r: '#2a2040', it: 1, ara: 15 }) : cizgi('M60 52q12-6 24 0t24 0t24 0M60 74q12-6 24 0t24 0M60 96q12-6 24 0t24 0t16 0', '#2a2040', 2)) + `</g>`;
S.zarf = (c) => arka(c, 0, 0, 200, 150, 'gunbatimi') + `<g transform="rotate(-4 100 80)">` +
  cel(c, rr(30, 34, 140, 92, 4), '#efe2c8', { s: 7 }) + cizgi('M32 38L100 88L168 38', INK, 2.6) + cizgi('M32 124L84 78M168 124L116 78', '#b8a27e', 1.6) +
  cel(c, daire(100, 88, 12), '#b3202a', { s: 3, w: 2 }) + cizgi('M95 84l10 8M105 84l-10 8', '#7a1018', 1.4) +
  dolu(rr(142, 44, 18, 22, 1), '#5a8fc8') + cizgi(rr(142, 44, 18, 22, 1), INK, 1.4) + `</g>`;
S.gazete = (c, v) => arka(c, 0, 0, 200, 150, 'soguk', false) + `<g transform="rotate(-3 100 80)">` +
  cel(c, poly([[22, 12], [178, 8], [182, 144], [18, 146]]), '#ece6da', { s: 7 }) +
  yaz(100, 30, 'GÜNDEM', { b: 15, k: 400, font: 'Anton, Impact, sans-serif', h: 'middle', ls: 2 }) + cizgi('M28 36H174', INK, 1.6) +
  satirlar(100, 56, (v.mesaj || 'SON DAKİKA').toLocaleUpperCase('tr'), 17, 3, { b: 13, k: 400, font: 'Anton, Impact, sans-serif', h: 'middle', ara: 17 }) +
  dolu(rr(30, 108, 56, 30, 1), '#8a8478') + dolu(poly([[30, 138], [48, 120], [60, 130], [86, 112], [86, 138]]), '#4a4640') +
  [110, 117, 124, 131].map(y => dolu(rr(94, y, 76, 3, 1.5), '#9a9488')).join('') + `</g>`;
S.anahtar = (c) => arka(c, 0, 0, 200, 150, 'gunbatimi') + `<g transform="rotate(-24 100 75)">` +
  cel(c, 'M28 75a26 26 0 1 1 52 0a26 26 0 1 1 -52 0ZM42 75a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z', '#d9a83a', { s: 5 }) +
  cel(c, 'M78 69H170V81H160V95H150V81H140V91H130V81H78Z', '#d9a83a', { s: 4 }) + `</g>` +
  cizgi('M58 34Q40 20 30 34', INK, 2.6) + cel(c, rr(18, 30, 26, 18, 3), '#f3e6cc', { s: 3, w: 2 }) + dolu(daire(38, 39, 2.5), INK);
S.kapi = (c, v) => dolu('M0 0h200v150H0Z', lg(c, [[0, '#2a2240'], [1, '#120e1c']])) +
  cel(c, rr(56, 8, 88, 142, 3), '#7a3a2a', { s: 7 }) + cizgi(rr(68, 22, 64, 48, 2), '#4a2016', 2.2) + cizgi(rr(68, 80, 64, 56, 2), '#4a2016', 2.2) +
  cel(c, daire(126, 84, 5), '#e0b04a', { s: 2, w: 2 }) + dolu('M56 146h88v4H56Z', '#ffd27a', ' opacity=".9"') + dolu('M40 150L56 146h88l16 4Z', '#ffd27a', ' opacity=".35"') +
  cel(c, rr(156, 60, 16, 24, 4), '#d8d2c4', { s: 3, w: 2 }) + dolu(daire(164, 72, 4), '#e8a03a') +
  cizgi('M180 60q8 12 0 24M188 54q12 18 0 36', '#ffe2a0', 2.4) + yaz(30, 40, 'TAK', { b: 16, k: 400, font: 'Anton, Impact, sans-serif', r: '#ffe2a0' }) + yaz(14, 62, 'TAK', { b: 13, k: 400, font: 'Anton, Impact, sans-serif', r: '#ffe2a0', op: 0.7 });
S.para = (c, v) => arka(c, 0, 0, 200, 150, 'yesil') +
  [0, 1, 2].map(i => `<g transform="translate(${i * 6 - 6} ${-i * 8}) rotate(${i * 4 - 4} 100 100)">` + cel(c, rr(36, 76, 128, 56, 4), '#8fd19e', { s: 5 }) + cizgi(rr(44, 84, 112, 40, 2), '#3a7a4a', 1.4) + dolu(daire(100, 104, 12), '#5aa56a') + yaz(100, 108, '₺', { b: 13, k: 800, r: '#1a3a22', h: 'middle' }) + `</g>`).join('') +
  cel(c, rr(88, 56, 22, 70, 2), '#e9d9a8', { s: 3, w: 2 }) + (v.tutar ? dolu(rr(46, 8, 108, 26, 13), '#16101d', ' opacity=".8"') + yaz(100, 26, v.tutar, { b: 13, k: 800, r: '#bff5c8', h: 'middle' }) : '');
S.bordro = (c, v) => arka(c, 0, 0, 200, 150, 'soguk', false) + `<g transform="rotate(-3 100 75)">` +
  cel(c, poly([[34, 8], [166, 8], [166, 136], [150, 142], [134, 136], [118, 142], [102, 136], [86, 142], [70, 136], [54, 142], [34, 136]]), '#f4f1ea', { s: 6 }) +
  yaz(100, 26, 'MAAŞ BORDROSU', { b: 10, k: 800, h: 'middle', ls: 0.8 }) + cizgi('M44 32H156', INK, 1.4) +
  [44, 54, 64, 74].map(y => dolu(rr(46, y, 60, 3.5, 1.5), '#9a96a0') + dolu(rr(124, y, 30, 3.5, 1.5), '#9a96a0')).join('') + cizgi('M44 86H156', INK, 1) +
  yaz(46, 102, 'NET', { b: 9, k: 800 }) + yaz(154, 104, v.tutar || '₺ ——', { b: 12, k: 800, h: 'end', r: '#1f7a3a' }) +
  cel(c, daire(140, 122, 9), '#2a6ad1', { s: 2, w: 1.6 }) + `</g>`;
S.davet = (c, v) => arka(c, 0, 0, 200, 150, 'soguk') + cel(c, rr(30, 14, 140, 122, 10), '#f7f7fb', { s: 6 }) +
  dolu(rr(30, 14, 140, 26, 10), '#2a6ad1') + dolu('M30 30h140v10H30Z', '#2a6ad1') + yaz(42, 31, 'TOPLANTI DAVETİ', { b: 9, k: 800, r: '#fff', ls: 0.6 }) +
  satirlar(42, 58, v.mesaj || 'Görüşme', 22, 2, { b: 10, k: 800 }) + yaz(42, 88, '◷ ' + (v.saat ? saatMetni(v) : 'yarın 10:00'), { b: 8.5, k: 700, r: '#555' }) +
  cel(c, rr(42, 104, 50, 20, 10), '#2fb36a', { s: 2, w: 1.6 }) + yaz(67, 117, 'Katıl', { b: 8.5, k: 800, r: '#fff', h: 'middle' }) +
  cel(c, rr(100, 104, 58, 20, 10), '#ece8f0', { s: 2, w: 1.6 }) + yaz(129, 117, 'Reddet', { b: 8.5, k: 800, h: 'middle' });
S.takvim = (c, v) => arka(c, 0, 0, 200, 150, 'sicak') + `<g transform="rotate(3 100 75)">` + cel(c, rr(50, 18, 100, 120, 6), '#f7f3ec', { s: 6 }) +
  dolu(rr(50, 18, 100, 30, 6), '#d8323a') + dolu('M50 36h100v12H50Z', '#d8323a') + cizgi(rr(50, 18, 100, 120, 6), INK, 3) +
  [70, 100, 130].map(x => cel(c, rr(x - 4, 8, 8, 18, 4), '#8a8a94', { s: 2, w: 1.6 })).join('') +
  yaz(100, 42, v.gun && v.gun.alt === 'gün' ? 'KALAN' : 'TARİH', { b: 10, k: 800, r: '#fff', h: 'middle', ls: 1.4 }) +
  yaz(100, 106, String(v.gun ? v.gun.sayi : '14'), { b: String(v.gun ? v.gun.sayi : '14').length > 3 ? 24 : 50, k: 400, font: 'Anton, Impact, sans-serif', h: 'middle' }) +
  yaz(100, 126, v.gun ? v.gun.alt.toLocaleUpperCase('tr') : '', { b: 9, k: 800, h: 'middle', ls: 1.2 }) + `</g>`;
S.saat = (c, v) => {
  const [h, m] = v.saat || [10, 10], a1 = ((h % 12) + m / 60) * 30 * Math.PI / 180, a2 = m * 6 * Math.PI / 180;
  let s = arka(c, 0, 0, 200, 150, 'gece') + cel(c, daire(100, 76, 60), '#3a3248', { s: 6 }) + dolu(daire(100, 76, 50), '#f4efe4') + cizgi(daire(100, 76, 50), INK, 2);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += cizgi(`M${r1(100 + Math.sin(a) * 42)} ${r1(76 - Math.cos(a) * 42)}L${r1(100 + Math.sin(a) * (i % 3 ? 46 : 48))} ${r1(76 - Math.cos(a) * (i % 3 ? 46 : 48))}`, INK, i % 3 ? 1.6 : 3); }
  s += cizgi(`M100 76L${r1(100 + Math.sin(a1) * 26)} ${r1(76 - Math.cos(a1) * 26)}`, INK, 4.4) + cizgi(`M100 76L${r1(100 + Math.sin(a2) * 38)} ${r1(76 - Math.cos(a2) * 38)}`, INK, 3);
  s += dolu(daire(100, 76, 4), '#d8323a') + dolu('M60 40A50 50 0 0 1 110 26', 'none') + cizgi('M62 46A48 48 0 0 1 96 28', '#fff', 3, ' opacity=".7"');
  if (v.saat) s += dolu(rr(62, 126, 76, 20, 10), INK, ' opacity=".82"') + yaz(100, 141, saatMetni(v), { b: 13, k: 800, r: '#ffd27a', h: 'middle' });
  return s;
};
S.harita = (c, v) => arka(c, 0, 0, 200, 150, 'yesil', false) +
  cel(c, poly([[16, 22], [70, 12], [130, 24], [184, 14], [184, 130], [130, 140], [70, 128], [16, 138]]), '#efe8d6', { s: 6 }) +
  dolu(poly([[70, 12], [130, 24], [130, 140], [70, 128]]), '#000', ' opacity=".07"') +
  cizgi('M16 80Q60 70 92 90T184 70', '#7ab8e0', 7) + cizgi('M40 20L60 136M110 18L120 140M16 50L184 44', '#d8cbb0', 3.5) +
  cizgi('M40 120Q70 100 90 104T138 62', '#d8323a', 2.4, ' stroke-dasharray="5 4"') +
  cel(c, 'M138 64C126 52 126 36 138 32C150 36 150 52 138 64Z', '#d8323a', { s: 3, w: 2.2 }) + dolu(daire(138, 42, 4), '#fff') +
  (v.mesaj ? dolu(rr(20, 112, 160, 22, 6), INK, ' opacity=".82"') + yaz(100, 127, sar(v.mesaj, 30, 1)[0], { b: 9, k: 700, r: '#fff', h: 'middle' }) : '');
S.ilac = (c) => arka(c, 0, 0, 200, 150, 'soguk') + cel(c, rr(28, 30, 76, 96, 6), '#f4f6fa', { s: 6 }) + dolu(rr(28, 54, 76, 22, 0), '#2a8ad1') + yaz(66, 69, 'mg 500', { b: 9, k: 800, r: '#fff', h: 'middle' }) +
  cel(c, rr(112, 62, 70, 52, 8), '#cfd6e0', { s: 4 }) + [0, 1, 2].map(i => [0, 1].map(j => cel(c, elipsD(126 + i * 21, 78 + j * 20, 8, 7), '#ffffff', { s: 2, w: 1.6 })).join('')).join('') +
  `<g transform="rotate(-30 60 136)">` + cel(c, rr(42, 128, 36, 14, 7), '#e8503a', { s: 2, w: 2 }) + dolu(rr(60, 128, 18, 14, 0), '#f4f6fa', ' opacity=".9"') + cizgi(rr(42, 128, 36, 14, 7), INK, 2) + `</g>`;
S.bileklik = (c, v) => arka(c, 0, 0, 200, 150, 'soguk') +
  cel(c, 'M14 96C40 74 160 74 186 96L186 118C160 96 40 96 14 118Z', '#f4f6fa', { s: 5 }) + dolu(rr(62, 84, 76, 22, 3), '#ffffff') + cizgi(rr(62, 84, 76, 22, 3), INK, 1.6) +
  Array.from({ length: 18 }, (_, i) => dolu(`M${68 + i * 3.6} 88h${i % 3 ? 1.2 : 2}v14h${-(i % 3 ? 1.2 : 2)}Z`, INK)).join('') +
  dolu(rr(14, 94, 30, 10, 3), '#2a8ad1') + yaz(100, 40, v.yalin ? 'HASTANE' : 'HASTA BİLEKLİĞİ', { b: 13, k: 400, font: 'Anton, Impact, sans-serif', r: '#fff', h: 'middle', ls: 1.2 }) +
  dolu(rr(86, 50, 28, 8, 2), '#d8323a') + dolu(rr(96, 44, 8, 20, 2), '#d8323a');
const fincan = (c, renk) => cel(c, elipsD(100, 122, 60, 12), '#f4efe6', { s: 3 }) + cel(c, 'M62 70H138L130 112C128 120 72 120 70 112Z', renk, { s: 6 }) + cizgi('M138 80C156 80 156 102 134 104', INK, 4) + cizgi('M138 80C152 80 152 100 134 101', renk, 2);
S.kahve = (c) => arka(c, 0, 0, 200, 150, 'sicak') + fincan(c, '#f4efe6') + dolu(elipsD(100, 70, 38, 6), '#5a2e1a') + cizgi(elipsD(100, 70, 38, 6), INK, 2.4) + dolu(elipsD(92, 69, 10, 2), '#a8703a') +
  cizgi('M84 56q-8-12 0-22t0-22M104 52q-8-12 0-22t0-20M120 56q-6-10 0-18', '#fff', 2.6, ' opacity=".7"');
S.cay = (c) => arka(c, 0, 0, 200, 150, 'sicak') + cel(c, elipsD(100, 128, 48, 10), '#c8302a', { s: 3 }) +
  cel(c, 'M76 34H124C124 60 112 72 112 82C112 94 126 104 122 124H78C74 104 88 94 88 82C88 72 76 60 76 34Z', '#b4401a', { s: 5, isik: '#ff9a50' }) +
  dolu('M80 34H120C120 40 120 44 118 46H82C80 44 80 40 80 34Z', '#ffd8a8', ' opacity=".55"') + cizgi('M86 50Q84 66 94 80', '#fff', 2.4, ' opacity=".6"') +
  cizgi('M92 26q-6-8 0-14M108 26q-6-8 0-14', '#fff', 2.2, ' opacity=".6"');
S.fal = (c) => arka(c, 0, 0, 200, 150, 'pembe') + cel(c, elipsD(100, 120, 64, 13), '#f4efe6', { s: 3 }) + dolu(elipsD(100, 120, 40, 8), '#5a2e1a', ' opacity=".55"') +
  cel(c, 'M66 116L74 66C76 58 124 58 126 66L134 116Z', '#f4efe6', { s: 6 }) +
  cizgi('M82 80q6 8 0 16M100 72q-6 10 4 18q8 6 0 14M118 84q-6 6 0 14', '#5a2e1a', 3) +
  cizgi('M150 30l4 8l8 2l-8 2l-4 8l-4-8l-8-2l8-2Z', '#ffe2a0', 2) + cizgi('M40 40l3 5l5 1l-5 1l-3 5l-3-5l-5-1l5-1Z', '#ffe2a0', 1.6);
S.yagmur = (c) => {
  let s = arka(c, 0, 0, 200, 150, 'gece') + [30, 70, 120, 160].map((x, i) => dolu(daire(x, 100 + (i % 2) * 14, 10 + i * 2), ['#ffb24a', '#ff5fa2', '#5fb3d9', '#ffd27a'][i], ' opacity=".55"')).join('');
  for (let i = 0; i < 26; i++) { const x = (i * 37) % 200, y = (i * 53) % 150; s += cizgi(`M${x} ${y}l-5 16`, '#cfe6ff', 1.4, ' opacity=".75"'); }
  for (let i = 0; i < 7; i++) { const x = 14 + i * 27, y = 30 + (i * 41) % 90; s += cel(c, `M${x} ${y}c-5 7-5 12 0 12c5 0 5-5 0-12Z`, '#bfe0ff', { s: 2, w: 1.4 }); }
  return s + cizgi('M100 0V150M0 76H200', '#2a2240', 6);
};
S.simsek = (c) => dolu('M0 0h200v150H0Z', lg(c, [[0, '#0b0a1a'], [1, '#2a2a5a']])) + dolu('M0 0h200v150H0Z', rgd(c, [[0, '#cfe6ff', 0.5], [1, '#cfe6ff', 0]], 0.55, 0.3, 0.6)) +
  cel(c, 'M10 40C10 24 34 18 44 28C52 12 82 10 92 26C104 14 132 18 134 34C152 30 170 40 166 54H14C6 54 6 44 10 40Z', '#4a4a7a', { s: 6 }) +
  cel(c, 'M108 54L86 96H104L90 146L136 84H114L130 54Z', '#fff4a8', { s: 4, golge: '#ffd24a', isik: '#ffffff' }) +
  dolu('M0 130Q50 118 100 128T200 124V150H0Z', '#0b0a14');
S.araba = (c, v) => arka(c, 0, 0, 200, 150, v.taksi ? 'gece' : 'gunbatimi') + dolu('M0 128h200v22H0Z', '#1a1426') + cizgi('M0 138h200', '#ffd27a', 2, ' stroke-dasharray="14 10" opacity=".6"') +
  cel(c, 'M22 116L30 92Q36 80 52 76L72 56Q80 48 96 48H130Q144 48 152 58L168 78Q182 82 184 96V116Z', v.taksi ? '#ffcc1a' : '#c8302a', { s: 7 }) +
  dolu('M78 60Q84 54 96 54H112V78H62Z', '#9fd4f0') + dolu('M118 54H130Q140 54 146 62L156 78H118Z', '#9fd4f0') + cizgi('M78 60Q84 54 96 54H112V78H62ZM118 54H130Q140 54 146 62L156 78H118Z', INK, 2.2) +
  dolu('M84 56l-10 20h8l10-20Z', '#fff', ' opacity=".5"') +
  cel(c, daire(56, 118, 16), '#26222e', { s: 3 }) + dolu(daire(56, 118, 6), '#9a96a6') + cel(c, daire(150, 118, 16), '#26222e', { s: 3 }) + dolu(daire(150, 118, 6), '#9a96a6') +
  dolu(elipsD(180, 96, 6, 5), '#fff6c8') + dolu('M184 92L200 84V108L184 100Z', '#fff6c8', ' opacity=".45"') +
  (v.taksi ? cel(c, rr(96, 36, 32, 12, 3), '#1a1426', { s: 2, w: 1.8 }) + yaz(112, 45.5, 'TAKSİ', { b: 7.5, k: 800, r: '#ffcc1a', h: 'middle' }) + cizgi('M30 100H182', INK, 0) + Array.from({ length: 8 }, (_, i) => dolu(rr(74 + i * 10, 92, 5, 5, 0), INK)).join('') : '');
S.vapur = (c) => arka(c, 0, 0, 200, 150, 'gunbatimi') + dolu(daire(150, 58, 18), '#ffe2a0') +
  dolu('M0 92L16 86L30 90L48 80L60 86L80 82L92 88V100H0Z', '#3a1a40') + dolu('M0 100h200v50H0Z', lg(c, [[0, '#5a2a5a'], [1, '#1a0f2a']])) +
  cizgi('M10 112h30M60 120h44M130 110h50M90 132h40', '#ffb24a', 2, ' opacity=".7"') +
  cel(c, 'M44 104L52 120H158L170 104Z', '#f4efe6', { s: 4 }) + cel(c, rr(62, 86, 90, 18, 2), '#f4efe6', { s: 4 }) + dolu('M44 104h126v4H44Z', '#c8302a') +
  Array.from({ length: 7 }, (_, i) => dolu(rr(68 + i * 12, 91, 7, 6, 1), '#ffd27a')).join('') +
  cel(c, rr(98, 66, 14, 20, 1), '#1a1426', { s: 2, w: 2 }) + dolu('M98 70h14v4H98Z', '#c8302a') + cizgi('M104 60q-8-10 0-18q8-8 0-16', '#fff', 3, ' opacity=".35"');
S.bilet = (c, v) => arka(c, 0, 0, 200, 150, 'pembe') + `<g transform="rotate(-8 100 75)">` +
  cel(c, 'M20 44H180V66A9 9 0 0 0 180 84V106H20V84A9 9 0 0 0 20 66Z', '#f4e6c8', { s: 6 }) + cizgi('M136 48V102', INK, 1.6, ' stroke-dasharray="3 3"') +
  yaz(32, 66, 'BİLET', { b: 20, k: 400, font: 'Anton, Impact, sans-serif', ls: 2 }) + yaz(32, 82, 'GİDİŞ · TEK KİŞİ', { b: 7.5, k: 800, r: '#6a4a3a', ls: 0.6 }) + yaz(32, 96, 'NO 0471', { b: 7.5, k: 700, r: '#6a4a3a' }) +
  Array.from({ length: 12 }, (_, i) => dolu(`M${146 + i * 2.6} 56h${i % 3 ? 1 : 1.8}v40h${-(i % 3 ? 1 : 1.8)}Z`, INK)).join('') + `</g>`;
S.koli = (c) => arka(c, 0, 0, 200, 150, 'sicak') + cel(c, poly([[40, 56], [100, 40], [160, 56], [160, 126], [100, 142], [40, 126]]), '#c8894a', { s: 6 }) +
  dolu(poly([[100, 72], [160, 56], [160, 126], [100, 142]]), '#8a5a2a', ' opacity=".55"') + cizgi('M40 56L100 72L160 56M100 72V142', INK, 2.4) +
  dolu(poly([[64, 50], [124, 34], [136, 37], [76, 53]]), '#e8c890') + dolu(poly([[70, 62], [76, 64], [76, 130], [70, 128]]), '#e8c890', ' opacity=".8"') +
  cel(c, poly([[110, 92], [146, 82], [146, 104], [110, 114]]), '#fff', { s: 2, w: 1.6 }) + cizgi('M116 96l22-6M116 102l16-4', '#8a8a94', 1.6) +
  cizgi('M58 96l-4 10l8-2', '#3a2a1a', 1.8);
S.yuzuk = (c) => arka(c, 0, 0, 200, 150, 'pembe') + cel(c, rr(54, 78, 92, 54, 8), '#5a1a3a', { s: 5 }) + cel(c, 'M54 82L60 38Q100 26 140 38L146 82Z', '#6a2248', { s: 5 }) +
  dolu(rr(62, 84, 76, 20, 6), '#2a0a1a') + cizgi(elipsD(100, 84, 18, 14), '#e8c060', 5) + cizgi(elipsD(100, 84, 18, 14), '#fff3c0', 1.4, ' opacity=".8"') +
  cel(c, poly([[90, 70], [110, 70], [116, 62], [100, 52], [84, 62]]), '#cfefff', { s: 3, w: 2 }) +
  cizgi('M100 30v12M84 40l6 6M116 40l-6 6', '#fff', 2.2) + cizgi('M150 30l3 6l6 2l-6 2l-3 6l-3-6l-6-2l6-2Z', '#ffe2a0', 1.6);
S.kan = (c) => dolu('M0 0h200v150H0Z', lg(c, [[0, '#3a3a46'], [1, '#1a1a22']])) + Array.from({ length: 5 }, (_, i) => cizgi(`M0 ${i * 34 + 10}H200M${(i % 2) * 34 + 20} ${i * 34 + 10}v34M${(i % 2) * 34 + 88} ${i * 34 + 10}v34M${(i % 2) * 34 + 156} ${i * 34 + 10}v34`, '#4a4a58', 1.4)).join('') +
  cel(c, 'M60 96c-14 0-22 8-18 16c6 10 30 12 40 4c8-8 0-20-22-20Z', '#7a0f1e', { s: 3, w: 2, isik: '#c8303a' }) +
  cel(c, 'M128 54c-8 12-8 20 0 20c8 0 8-8 0-20Z', '#7a0f1e', { s: 2, w: 2, isik: '#c8303a' }) + cel(c, daire(104, 70, 4), '#7a0f1e', { s: 1, w: 1.6 }) + cel(c, daire(150, 92, 3), '#7a0f1e', { s: 1, w: 1.4 });
S.iz = (c) => {
  let s = arka(c, 0, 0, 200, 150, 'soguk', false);
  const ayak = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + dolu(elipsD(0, 0, 9, 15), '#3a2a2a', ' opacity=".75"') + dolu(elipsD(0, 20, 7, 7), '#3a2a2a', ' opacity=".75"') + `</g>`;
  s += ayak(40, 120, -20) + ayak(68, 96, -14) + ayak(64, 56, -24) + ayak(96, 36, -10);
  s += cel(c, daire(132, 84, 30), '#cfe6ff', { s: 4, w: 4, isik: '#ffffff', golge: '#8ab0d0' }) + dolu(daire(132, 84, 30), '#fff', ' opacity=".15"');
  s += Array.from({ length: 5 }, (_, i) => cizgi(`M${118 + i * 2} ${70 + i * 2}a${14 - i * 2} ${16 - i * 2} 0 1 1 ${2 * (14 - i * 2)} 6`, '#3a3a5a', 1.4)).join('');
  return s + cel(c, poly([[152, 106], [160, 100], [188, 132], [180, 140]]), '#5a3a2a', { s: 2, w: 2.4 });
};
S.delil = (c, v) => arka(c, 0, 0, 200, 150, 'soguk') + `<g transform="rotate(-5 100 76)">` +
  cel(c, rr(40, 18, 120, 122, 4), '#e6eef4', { s: 6, isik: '#ffffff' }) + dolu(rr(40, 18, 120, 14, 2), '#d8323a') + yaz(100, 28.5, 'DELİL · EVIDENCE', { b: 7, k: 800, r: '#fff', h: 'middle', ls: 1 }) +
  dolu(rr(48, 40, 104, 60, 3), '#c8d4dc', ' opacity=".6"') + cizgi('M60 50h80M60 60h60', '#9aaab6', 2) +
  [108, 118, 128].map(y => cizgi(`M48 ${y}H152`, '#9aaab6', 1)).join('') + yaz(50, 115, 'NO:', { b: 7, k: 800 }) +
  (v.baslik ? yaz(68, 115, sar(v.baslik, 18, 1)[0], { b: 7.5, k: 800, r: '#2a3a8a' }) : '') + `</g>` +
  cel(c, rr(146, 30, 28, 40, 3), '#f4e6c8', { s: 3, w: 2 }) + cizgi('M160 30V14Q150 8 140 18', INK, 1.6);
S.belge = (c, v) => arka(c, 0, 0, 200, 150, 'sicak', false) + `<g transform="rotate(4 100 76)">` +
  cel(c, rr(40, 10, 120, 134, 2), '#f6f1e6', { s: 6 }) + yaz(100, 34, v.baslik || 'EVRAK', { b: (v.baslik || '').length > 9 ? 12 : 16, k: 400, font: 'Anton, Impact, sans-serif', h: 'middle', ls: 1.6 }) +
  cizgi('M52 42H148', INK, 1.2) + [54, 64, 74, 84, 94].map((y, i) => dolu(rr(52, y, i % 2 ? 72 : 92, 3.5, 1.5), '#9a948a')).join('') +
  `<g transform="rotate(-14 124 116)">` + cizgi(daire(124, 116, 17), '#b3202a', 2.6, ' opacity=".85"') + cizgi(daire(124, 116, 12), '#b3202a', 1.4, ' opacity=".85"') + yaz(124, 119, 'MÜHÜR', { b: 6.5, k: 800, r: '#b3202a', h: 'middle' }) + `</g>` +
  cizgi('M54 124q8-10 14 0t14-2', '#2a3a8a', 1.8) + `</g>`;
S.kamera = (c, v) => dolu('M0 0h200v150H0Z', '#0d1410') + dolu('M0 0h200v150H0Z', rgd(c, [[0, '#4a7a5a', 0.6], [1, '#0d1410', 0]])) +
  Array.from({ length: 30 }, (_, i) => dolu(`M0 ${i * 5}h200v1.2H0Z`, '#000', ' opacity=".25"')).join('') +
  dolu('M20 150L70 70H130L180 150Z', '#1e2a22') + cizgi('M70 70L20 150M130 70L180 150M100 70V150', '#3a5a44', 1.6) +
  cel(c, 'M88 96C88 84 96 78 100 78C104 78 112 84 112 96L114 130H86Z', '#141a16', { s: 3, w: 1.6, isik: '#6a9a7a' }) + dolu(daire(100, 72, 8), '#141a16') +
  dolu(daire(18, 16, 5), '#ff2a2a') + yaz(28, 20, 'REC', { b: 10, k: 800, r: '#ff6a6a' }) + yaz(186, 20, 'KAM 02', { b: 9, k: 800, r: '#bfe8c8', h: 'end' }) +
  yaz(186, 142, (v.saat ? saatMetni(v) : '23:47') + ':12', { b: 10, k: 800, r: '#bfe8c8', h: 'end' }) + cizgi('M8 8h14M8 8v14M192 8h-14M192 8v14M8 142h14M8 142v-14M192 142h-14M192 142v-14', '#bfe8c8', 1.6);
S.cicek = (c) => arka(c, 0, 0, 200, 150, 'pembe') + cel(c, 'M76 96L100 150L124 96Z', '#e8d6b8', { s: 4 }) + cizgi('M100 140L84 70M100 140L100 60M100 140L118 72', '#3a8a4a', 3) +
  [[84, 66, '#e0245e'], [100, 54, '#ff8ab0'], [118, 68, '#e0245e'], [72, 84, '#ffd27a'], [130, 86, '#ff8ab0']].map(([x, y, r]) => cel(c, `M${x} ${y - 13}C${x + 13} ${y - 13} ${x + 13} ${y + 11} ${x} ${y + 11}C${x - 13} ${y + 11} ${x - 13} ${y - 13} ${x} ${y - 13}Z`, r, { s: 4, w: 2.2 }) + cizgi(`M${x - 5} ${y - 2}q5 6 10 0`, golgeR(r), 1.6)).join('') +
  cel(c, 'M82 112L118 112L112 124L88 124Z', '#c8302a', { s: 2, w: 2 });
S.bilgisayar = (c, v) => arka(c, 0, 0, 200, 150, 'soguk') + cel(c, rr(36, 22, 128, 86, 6), '#2a2733', { s: 5 }) + dolu(rr(42, 28, 116, 74, 2), '#eef3fa') +
  dolu(rr(42, 28, 116, 10, 2), '#c8d4e4') + [0, 1, 2].map(i => dolu(daire(48 + i * 6, 33, 2), ['#ff5f57', '#febc2e', '#28c840'][i])).join('') +
  [0, 1, 2, 3, 4].map(i => dolu(rr(52 + i * 18, 92 - [20, 34, 26, 44, 38][i], 12, [20, 34, 26, 44, 38][i], 1), i === 3 ? '#d8323a' : '#2a8ad1')).join('') + cizgi('M48 92H150', INK, 1.2) +
  cel(c, 'M20 108H180L190 124H10Z', '#3a3644', { s: 3 }) + dolu(rr(84, 112, 32, 6, 2), '#1a1822');
S.eposta = (c, v) => arka(c, 0, 0, 200, 150, 'soguk') + cel(c, rr(24, 14, 152, 98, 6), '#2a2733', { s: 5 }) + dolu(rr(30, 20, 140, 86, 2), '#f7f8fb') +
  dolu(rr(30, 20, 140, 14, 2), '#2a6ad1') + yaz(36, 30, '✉ Gelen kutusu', { b: 7.5, k: 800, r: '#fff' }) +
  yaz(36, 46, 'Kimden: ' + (v.kim || '—'), { b: 7.5, k: 800 }) + cizgi('M36 52H164', '#d0d4dc', 1) +
  satirlar(36, 64, v.mesaj || 'Konu: (yeni ileti)', 30, 3, { b: 7.8, k: 600, r: '#333', ara: 10 }) +
  cel(c, 'M14 112H186L194 126H6Z', '#3a3644', { s: 3 });

// ---------------------------------------------------------------- çerçeveler

const TELEFON_CIZ = { bildirim: telBildirim, grup: telGrup, arama: telArama, sosyal: telSosyal, kayit: telKayit };

// Kartın alt yazısı: mesaj/başlık varsa o, yoksa türün etiketi.
function altYazi(tur, v) {
  if (tur === 'gazete' || tur === 'not' || tur === 'mektup' || tur === 'harita' || tur === 'eposta' || tur === 'davet') return null;   // metin zaten çizimde
  if (tur === 'delil' && v.mesaj) return v.mesaj;
  if (v.mesaj) return '“' + v.mesaj + '”';
  return null;
}

let sayac = 0;
export function insertSVG(tur, veri = {}, id) {
  const T = TURLER[tur]; if (!T) return '';
  const c = { id: id || 'gv' + (++sayac).toString(36) + '_', n: 0, defs: [] };
  const v = veri || {};
  let govde, W = 240, H;
  if (TELEFON_CIZ[tur]) { H = 270; govde = TELEFON_CIZ[tur](c, v); }
  else if (T.cerceve === 'polaroid') {
    const alt = v.mesaj ? sar(v.mesaj, 26, 2) : [];
    H = 232 + alt.length * 15;
    govde = cel(c, rr(8, 8, 224, H - 16, 3), '#f7f4ee', { s: 5, h: 1.5, w: 3 }) +
      `<g transform="translate(20 20)">${S[tur](c, v)}${cizgi(rr(0, 0, 200, 150, 0), INK, 2)}</g>` +
      dolu(rr(20, 20, 200, 150, 0), lg(c, [[0, '#fff', 0.18], [0.4, '#fff', 0], [1, '#000', 0.12]], 0, 0, 1, 1)) +
      yaz(120, 194, T.etiket, { b: 15, k: 800, r: '#3a3048', h: 'middle', it: 1, font: '"Segoe Print", "Bradley Hand", "Comic Sans MS", cursive' }) +
      alt.map((l, i) => yaz(120, 214 + i * 15, l, { b: 10.5, k: 600, r: '#4a4058', h: 'middle', it: 1 })).join('');
  } else {
    const ay = altYazi(tur, v), alt = ay ? sar(ay, 30, 3) : [];
    H = 196 + (alt.length ? alt.length * 15 + 8 : 0);
    // illüstrasyon kartın içindeki yuvarlak köşeli pencereye kırpılır (clipPath, dönüşümlü grubun kendi koordinatında)
    const kl = c.id + 'kk'; c.defs.push(`<clipPath id="${kl}"><path d="${rr(0, 0, 200, 150, 6)}"/></clipPath>`);
    govde = dolu(rr(3, 3, 234, H - 6, 14), lg(c, [[0, '#2a2236'], [1, '#100c16']])) + cizgi(rr(3, 3, 234, H - 6, 14), '#d9a83a', 2.2) +
      yaz(20, 27, T.etiket.toLocaleUpperCase('tr'), { b: 11, k: 800, r: '#f4b84c', ls: 2.2 }) + dolu(rr(20 + T.etiket.length * 9.6, 21, Math.max(10, 196 - T.etiket.length * 9.6), 1.6, 0.8), '#f4b84c', ' opacity=".35"') +
      `<g transform="translate(20 36)"><g clip-path="url(#${kl})">${S[tur](c, v)}</g>${cizgi(rr(0, 0, 200, 150, 6), INK, 2.4)}</g>` +
      alt.map((l, i) => yaz(20, 206 + i * 15, l, { b: 11.5, k: 600, r: '#f3ede3' })).join('');
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${kacis(T.etiket + (v.kim ? ': ' + v.kim : '') + (v.mesaj ? ' — ' + v.mesaj : ''))}"><defs>${c.defs.join('')}</defs>${govde}</svg>`;
}

export const SAHNE_TURLERI = Object.keys(S);
export const TELEFON_TURLERI = Object.keys(TELEFON_CIZ);
