// Vücut ve kıyafetler: boyun/göğüs derisi, kollar ve eller, üst giysi, dış giysi (ceket, hırka, önlük...), alt (pantolon, etek).
import { P, pt, lg, rg, klip, yol, cizgi, elips, egri, serit } from './temel.js';
import { mix, acik, koyu, lum } from './renk.js';

// Kıyafet tanımları. ic: içteki üst, dis: üstüne giyilen, alt: pantolon/etek/elbise.
//   yaka: yuvarlak | v | gomlek | balikci | kayik | kalp | kare
//   kol: uzun | kisa | yok | yarim
export const KIYAFETLER = {
  tisort:  { ad: 'Tişört', ic: { yaka: 'yuvarlak', kol: 'kisa', boy: 690 } },
  gomlek:  { ad: 'Gömlek', ic: { yaka: 'gomlek', kol: 'uzun', dugme: 1, boy: 700 } },
  kazak:   { ad: 'Kazak', ic: { yaka: 'yuvarlak', kol: 'uzun', orgu: 1, boy: 700, kalin: 1 } },
  balikci: { ad: 'Balıkçı yaka', ic: { yaka: 'balikci', kol: 'uzun', orgu: 1, boy: 700, kalin: 1 } },
  bluz:    { ad: 'Bluz', ic: { yaka: 'v', kol: 'uzun', boy: 640, yumusak: 1 }, kadin: 1 },
  elbise:  { ad: 'Elbise', ic: { yaka: 'kalp', kol: 'kisa', boy: 600, elbise: 1 }, alt: 'elbise', kadin: 1 },
  hirka:   { ad: 'Hırka', ic: { yaka: 'yuvarlak', kol: 'uzun', boy: 680, icRenk: 1 }, dis: { tip: 'hirka', boy: 730 } },
  ceket:   { ad: 'Ceket', ic: { yaka: 'gomlek', kol: 'uzun', icRenk: 1, boy: 690 }, dis: { tip: 'ceket', boy: 745 } },
  takim:   { ad: 'Takım elbise', ic: { yaka: 'gomlek', kol: 'uzun', icRenk: 1, boy: 690 }, dis: { tip: 'ceket', boy: 745 }, kravat: 1, altAyni: 1 },
  yelek:   { ad: 'Yelek', ic: { yaka: 'gomlek', kol: 'uzun', icRenk: 1, boy: 690 }, dis: { tip: 'yelek', boy: 660 }, kravat: 1 },
  doktor:  { ad: 'Doktor önlüğü', ic: { yaka: 'v', kol: 'kisa', icRenk: 2, boy: 690 }, dis: { tip: 'doktor', boy: 900 }, steteskop: 1 },
  hasta:   { ad: 'Hastane önlüğü', ic: { yaka: 'yuvarlak', kol: 'kisa', desen: 'nokta', boy: 860 }, alt: 'pantolon', sabitRenk: '#a9c8dc' },
  polis:   { ad: 'Polis üniforması', ic: { yaka: 'gomlek', kol: 'uzun', dugme: 1, boy: 700, apolet: 1, cep: 1, rozet: 1 }, kravat: 1, kravatRenk: '#141a2a', sabitRenk: '#2a3a5c' },
  kaptan:  { ad: 'Kaptan üniforması', ic: { yaka: 'gomlek', kol: 'uzun', icRenk: 1, boy: 690 }, dis: { tip: 'kaptan', boy: 750 }, kravat: 1, kravatRenk: '#111', sabitRenk: '#1a2440', altAyni: 1 },
  onluk:   { ad: 'Önlük', ic: { yaka: 'gomlek', kol: 'uzun', dugme: 1, boy: 700 }, dis: { tip: 'onluk', boy: 920 } },
  mont:    { ad: 'Mont', ic: { yaka: 'balikci', kol: 'uzun', icRenk: 3, boy: 690 }, dis: { tip: 'mont', boy: 740 } },
  deri:    { ad: 'Deri ceket', ic: { yaka: 'yuvarlak', kol: 'kisa', icRenk: 1, boy: 656 }, dis: { tip: 'deri', boy: 668 } },
  kapusonlu: { ad: 'Kapüşonlu', ic: { yaka: 'yuvarlak', kol: 'uzun', boy: 688, kapus: 1, kalin: 1 } },
  yazlik:  { ad: 'Yazlık elbise', ic: { yaka: 'aski', kol: 'yok', boy: 600, elbise: 1, yumusak: 1 }, alt: 'elbise', kadin: 1 }
};
export const KIYAFET_ADLARI = Object.keys(KIYAFETLER);

const kum = (c, t) => { const L = lum(c); return { ana: c, isik: mix(c, '#fff4e8', L > 0.75 ? 0.45 : L < 0.15 ? 0.18 : 0.24), golge: koyu(c, L > 0.75 ? 0.28 : 0.46), derin: koyu(c, L > 0.75 ? 0.5 : 0.74), cizgi: mix(koyu(c, 0.85), '#08040a', 0.4) }; };

// Cel gölgeli kumaş dolgusu: soldan ışık; ışık, ana ton, gölge ve koyu gölge sert geçişli bantlar
const bantlar = (k, a = 0.2, b = 0.64) => [[0, k.isik], [a, k.isik], [a + 0.025, k.ana], [b, k.ana], [b + 0.03, k.golge], [0.93, k.golge], [0.95, k.derin], [1, k.derin]];
function kumasDolgu(c, ad, g, k) { return lg(c, ad, g.cx - g.sw - 20, 0, g.cx + g.sw + 20, 0, bantlar(k)); }
// Sivrilen kıvrım şeridi (kumaş kırışığı): iki ucu ince, ortası kalın, sert kenarlı
const kivrim = (a, b, bk, w, n = 9) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * bk, ny = dx / L * bk; return serit(a, [a[0] + dx / 3 + nx, a[1] + dy / 3 + ny], [a[0] + dx * 2 / 3 + nx, a[1] + dy * 2 / 3 + ny], b, tt => Math.sin(Math.PI * tt) * w, n); };

// ---------------------------------------------------------------- kollar

// Kolun orta çizgisi: omuzdan dirseğe (bel hizası, gövdeye yakın), dirsekten bileğe (kalçanın yanı)
function kolX(g) { const b = g.kol, dx = Math.max(g.ww + b.e + 5, g.sw - 32), wx = g.kal + (g.k ? -2 : 8); return { ox: g.sw - 13, dx, wx }; }
// Duruşlar. Kol pozu her kol için ayrı: serbest (yanda), bel, onde (eller önde), kavusAlt/kavusUst (kollar kavuşturulmuş:
// alttaki kolun eli üstteki kolun altına girer, üstteki el karşı pazıyı kavrar), telefon (ön kol yukarıda, elde telefon), cep.
export const DURUSLAR = { serbest: 'Serbest', bel: 'Eli belinde', onde: 'Eller önde', kavus: 'Kollar kavuşturulmuş', telefon: 'Elde telefon', cep: 'Eller cepte', omuz: 'Omuz üstünden bakış' };
function kolPozu(poz, s) {
  if (poz === 'bel') return s < 0 ? 'bel' : 'serbest';
  if (poz === 'onde') return 'onde';
  if (poz === 'kavus') return s < 0 ? 'kavusAlt' : 'kavusUst';
  if (poz === 'telefon') return s < 0 ? 'telefon' : 'serbest';
  if (poz === 'cep' || poz === 'omuz') return 'cep';
  return 'serbest';
}
// Dirsekte keskin bükülen kollar iki parça (üst kol + ön kol) olarak çizilir; dirsek noktası zincirin 4. noktası
const SEGMENTLI = new Set(['kavusAlt', 'kavusUst', 'telefon']);
// Kolun orta çizgisi (eklem noktaları + yarı genişlik); sağ (+1) / sol (-1) için aynalanır
function kolMerkez(g, s, poz) {
  const { cx, sy, sw, bw } = g, b = g.kol, { ox, dx, wx } = kolX(g), X = v => cx + s * v;
  const omuz = [[X(ox), sy + 40, b.u * 1.16], [X(ox + 2), sy + 95, b.u * 1.05]];
  if (poz === 'bel') return [[X(ox), sy + 40, b.u * 1.16], [X(ox + 8), sy + 95, b.u * 1.05], [X(ox + 22), sy + 150, b.u * 0.94], [X(sw + 40), 500, b.e * 1.05], [X((sw + 40 + g.ww) / 2 + 12), 548, b.f], [X(g.ww + 18), 588, b.w * 1.05]];
  if (poz === 'onde') return [[X(ox), sy + 40, b.u * 1.16], [X(ox - 1), sy + 95, b.u * 1.05], [X((ox + dx) / 2 + 2), sy + 175, b.u * 0.93], [X(dx + 4), 548, b.e], [X(dx * 0.62 + 6), 604, b.f], [X(g.ww * 0.34 + 4), 642, b.w]];
  if (poz === 'cep') return [...omuz, [X(ox + (dx - ox) * 0.6 + 4), sy + 160, b.u * 0.93], [X(dx + 12), 548, b.e * 1.05], [X((dx + g.kal) / 2 - 2), 604, b.f], [X(g.kal - 24), 650, b.w * 1.08]];
  if (poz === 'kavusAlt') return [...omuz, [X(ox + 7), sy + 145, b.u * 0.97], [X(bw + 4), 486, b.e * 1.12], [X(bw * 0.3), 468, b.f * 1.08], [X(-(bw - 4)), 448, b.w * 1.15]];
  if (poz === 'kavusUst') return [...omuz, [X(ox + 9), sy + 155, b.u * 0.97], [X(bw + 8), 522, b.e * 1.12], [X(bw * 0.2), 506, b.f * 1.1], [X(-(bw - 30)), 482, b.w * 1.12]];
  if (poz === 'telefon') return [...omuz, [X(ox + 8), sy + 150, b.u * 0.95], [X(bw + 3), 524, b.e * 1.06], [X(bw * 0.66), 486, b.f], [X(bw * 0.34), 446, b.w * 1.05]];
  return [[X(ox), sy + 40, b.u * 1.16], [X(ox - 1), sy + 80, b.u * 1.06], [X(ox + (dx - ox) * 0.45), sy + 150, b.u * 0.92], [X(dx - (dx - ox) * 0.1), g.dirsekY - 40, b.e * 1.05], [X(dx), g.dirsekY, b.e],
    [X(dx + (wx - dx) * 0.35), g.dirsekY + 62, b.f], [X(wx), g.bilekY, b.w]];
}
// Kapsül: orta çizgi boyunca iki yanı + yuvarlak uçlar (ön kol, kol parçası)
function kapsul(m, gen = 0, basYuvarlak = true) {
  const sol = [], sag = [];
  for (let i = 0; i < m.length; i++) {
    const a = m[Math.max(0, i - 1)], b = m[Math.min(m.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L;
    const w = m[i][2] + gen; sol.push([m[i][0] - ty * w, m[i][1] + tx * w]); sag.push([m[i][0] + ty * w, m[i][1] - tx * w]);
  }
  const uc = (q, o, w) => { let tx = q[0] - o[0], ty = q[1] - o[1]; const L = Math.hypot(tx, ty) || 1; return [q[0] + tx / L * w * 0.75, q[1] + ty / L * w * 0.75]; };
  const n = m.length, son = uc(m[n - 1], m[n - 2], m[n - 1][2] + gen), bas = uc(m[0], m[1], m[0][2] + gen);
  return egri([...sol, son, ...sag.reverse(), ...(basYuvarlak ? [bas] : [])], true);
}
// Orta çizgiyi uzunluk oranına (0..1) göre keser
function kes(pts, oran) {
  const L = []; let top = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); top += d; }
  const hedef = top * oran, out = [pts[0]]; let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    if (acc + L[i - 1] >= hedef) { const t = (hedef - acc) / L[i - 1], a = pts[i - 1], b = pts[i]; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); return out; }
    acc += L[i - 1]; out.push(pts[i]);
  }
  return out;
}
// Kol dış çizgisi: omuz dikişi + orta çizginin iki yanı; gen: kumaş kalınlığı, ucBol: kol ağzı genişliği
function kolYolu(g, s, poz, oran = 1, gen = 0, ucBol = 0, zincir = null) {
  const { cx, sy, sw } = g, b = g.kol, { ox } = kolX(g);
  const m = kes(zincir || kolMerkez(g, s, poz), oran), dis = [], ic = [];
  for (let i = 0; i < m.length; i++) {
    const a = m[Math.max(0, i - 1)], c2 = m[Math.min(m.length - 1, i + 1)];
    let tx = c2[0] - a[0], ty = c2[1] - a[1]; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L;
    // normal: kolun dış tarafına (s yönü)
    let nx = ty, ny = -tx; if (nx * s < 0 || (Math.abs(nx) < 0.2 && ny > 0)) { nx = -nx; ny = -ny; }
    const son = i === m.length - 1, w = m[i][2] + gen + (son ? ucBol : 0);
    // dirsek içi (bükük kolda) daralır ki iç kenar kendini kesmesin
    const icW = w * (poz !== 'serbest' && i === 3 && !zincir ? 0.55 : 1);
    dis.push([m[i][0] + nx * w, m[i][1] + ny * w, son && !zincir]); ic.push([m[i][0] - nx * icW, m[i][1] - ny * icW, son && !zincir]);
  }
  if (zincir && oran >= 1) { const q = m[m.length - 1], o = m[m.length - 2]; let tx = q[0] - o[0], ty = q[1] - o[1]; const L = Math.hypot(tx, ty) || 1; dis.push([q[0] + tx / L * q[2] * 0.8, q[1] + ty / L * q[2] * 0.8]); }
  const ust = [[cx + s * (sw * 0.6 - gen * 0.3), sy + 2 - gen * 0.7, true], [cx + s * (sw - 6 + gen * 0.4), sy + 19 - gen * 0.6]];
  return { d: egri([...ust, ...dis.slice(1), ...ic.slice(1).reverse(), [cx + s * (ox - b.u - gen - 2), sy + 70], [cx + s * (ox - b.u * 1.6 - gen), sy + 30]], true), m };
}
// El: bilekten aşağı uzanan yerel çerçevede (+y parmak ucu yönü, +x dış kenar) avuç, dört parmak ve başparmak.
// Duruşa göre döndürülür: serbest (yanda, parmaklar hafif içe kıvrık), onde (önde kavuşmuş), bel (kalçada, parmaklar aşağı).
const PARMAK = [ // [kök x (W oranı), kök y (L oranı), boy (L oranı), yarı genişlik, kıvrım]
  [0.74, 0.44, 0.27, 3.2, -2.2], [0.28, 0.48, 0.34, 3.6, -2.8], [-0.2, 0.5, 0.37, 3.8, -3.2], [-0.64, 0.49, 0.34, 3.7, -3.6]];
function parmakYolu(k, u, b, fw) {
  const dx = u[0] - k[0], dy = u[1] - k[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const p1 = [k[0] + dx * 0.36 + nx * b * 0.6, k[1] + dy * 0.36 + ny * b * 0.6], p2 = [k[0] + dx * 0.72 + nx * b, k[1] + dy * 0.72 + ny * b];
  return serit(k, p1, p2, u, tt => 2 * fw * (1 - tt * 0.16) * (tt > 0.78 ? Math.max(0.42, Math.sqrt(1 - Math.pow((tt - 0.78) / 0.24, 2))) : 1), 9);
}
function el(c, g, s, t, poz) {
  const W = g.kol.w, L = g.elBoy * 1.06, m = kolMerkez(g, s, poz), son = m[m.length - 1], once = m[m.length - 2];
  let dx = son[0] - once[0], dy = son[1] - once[1]; const D = Math.hypot(dx, dy) || 1; dx /= D; dy /= D;
  let aci = Math.atan2(-dx, dy) * 180 / Math.PI;
  // serbest: el dikine yakın sarkar; bel: parmaklar kalçaya doğru aşağı; onde: bilek yönünde, biraz aşağı dönük
  const kivir = poz === 'serbest' ? 1 : poz === 'bel' ? 1.9 : poz === 'kavusUst' ? 2.6 : 2.3, boyK = poz === 'serbest' ? 1 : poz === 'bel' ? 0.82 : poz === 'kavusUst' ? 0.7 : 0.74;
  if (poz === 'serbest') aci *= 0.4; else if (poz === 'bel') aci = aci * 0.25 + s * 8; else if (poz === 'kavusUst') aci = s * 100; else if (poz === 'telefon') aci = aci * 0.8; else aci = aci * 0.55;
  // ışık ekranın solundan: yerel x, s'ye göre ekranda yön değiştirir
  const isikSol = s > 0;
  const dol = lg(c, 'el' + s, -W - 6, 0, W + 6, 0, isikSol ? [[0, t.isik], [0.3, t.isik], [0.33, t.ana], [0.7, t.ana], [0.73, t.golge], [1, t.golge]] : [[0, t.golge], [0.45, t.golge], [0.48, t.ana], [1, t.ana]]);
  const cz = `stroke="${t.cizgi}" stroke-width="1.5" stroke-linejoin="round"`;
  let h = '';
  // avuç / el sırtı
  const avuc = egri([[W - 0.5, -6], [W + 2.6, L * 0.2], [W + 2.4, L * 0.4], [W * 0.9, L * 0.5], [0, L * 0.53], [-W * 0.75, L * 0.52], [-W - 1, L * 0.38], [-W - 2.4, L * 0.2], [-W + 0.5, -6]], true);
  // parmaklar: arkadan (serçe) öne (işaret)
  for (const [fx, fy, fl, fw, fb] of PARMAK) {
    const k = [fx * W, fy * L - 2], uz = fl * L * boyK;
    const u = [k[0] - kivir * 2.2 + fx * 1.5, k[1] + uz];
    h += yol(parmakYolu(k, u, fb * kivir, fw * (W / 10.5) * 1.05), dol, cz);
    // tırnak (parmak ucunda, dış yüzde hafif)
    if (poz === 'serbest' && fx < 0.5) h += elips(u[0] + 0.6, u[1] - 3.2, fw * 0.45, 2.2, '#fff', 0.22);
    // boğum çizgisi
    h += cizgi(`M${P(k[0] - fw * 0.6, k[1] + uz * 0.5)} q${P(fw * 0.6, 1)} ${P(fw * 1.2, 0)}`, t.cizgi, 0.8, 0.35);
  }
  h = yol(avuc, dol, cz) + h;
  // başparmak (önde, iç kenarda)
  if (poz !== 'bel') {
    const bk = [-W * 0.55, L * 0.12], bu = [-W - 1.5 - kivir * 0.6, L * (0.52 - (kivir - 1) * 0.08)];
    h = yol(parmakYolu(bk, bu, -2.4, 4.0 * (W / 10.5)), mix(t.ana, t.isik, isikSol ? 0.35 : 0), cz) + elips(bu[0] + 1.4, bu[1] - 3.4, 2, 2.6, '#fff', 0.22) + h;
  }
  // el sırtında tendon/eklem ışığı ve gölgesi
  h += cizgi(`M${P(-W * 0.2, L * 0.08)} Q${P(-W * 0.1, L * 0.3)} ${P(-W * 0.25, L * 0.46)}`, t.isik, 2, 0.35);
  h += yol(egri([[W - 1, L * 0.05], [W + 2.2, L * 0.25], [W + 1.6, L * 0.45], [W * 0.5, L * 0.4]], true), t.golge, 'opacity=".35"');
  return `<g transform="translate(${son[0].toFixed(1)} ${son[1].toFixed(1)}) rotate(${aci.toFixed(1)}) scale(${s} 1)">${h}</g>`;
}

// ---------------------------------------------------------------- deri: boyun, omuz, göğüs

export function boyunGogus(c, g, t) {
  const { cx, sy, sw, nk, ey } = g;
  const pts = [[cx - nk, ey + 30], [cx - nk * 0.99, sy - 32], [cx - nk * 1.08, sy - 18], [cx - nk - 16, sy - 5], [cx - sw * 0.55, sy + 2], [cx - sw + 6, sy + 19], [cx - sw - 4, sy + 52],
    [cx - sw + 16, sy + 130], [cx - g.bw + 4, 470, true], [cx + g.bw - 4, 470, true], [cx + sw - 16, sy + 130], [cx + sw + 4, sy + 52], [cx + sw - 6, sy + 19], [cx + sw * 0.55, sy + 2], [cx + nk + 16, sy - 5], [cx + nk * 1.08, sy - 18], [cx + nk * 0.99, sy - 32], [cx + nk, ey + 30]];
  let s = yol(egri(pts, true), lg(c, 'bg', cx - sw, 0, cx + sw, 0, [[0, t.isik], [0.22, t.isik], [0.25, t.ana], [0.6, t.ana], [0.63, t.golge], [1, t.golge]]), `stroke="${t.cizgi}" stroke-width="2"`);
  // boyun gölgesi ve kaslar
  s += yol(`M${P(cx - nk, ey + 30)} L${P(cx + nk, ey + 30)} L${P(cx + nk, sy - 20)} C${P(cx + 8, sy - 30)} ${P(cx - 8, sy - 30)} ${P(cx - nk, sy - 20)} Z`, lg(c, 'bng', 0, ey + 40, 0, sy - 10, [[0, t.derin, 0.55], [0.6, t.golge, 0.25], [1, t.golge, 0]]));
  s += yol(`M${P(cx + nk * 0.25, ey + 40)} L${P(cx + nk + 1, ey + 40)} L${P(cx + nk + 1, sy - 16)} C${P(cx + nk * 0.7, sy - 14)} ${P(cx + nk * 0.4, sy - 24)} ${P(cx + nk * 0.3, sy - 40)} Z`, t.golge, 'opacity=".85"');
  if (!g.k) s += yol(`M${P(cx - 4, sy - 34)} C${P(cx - 5, sy - 28)} ${P(cx + 5, sy - 28)} ${P(cx + 4, sy - 34)} C${P(cx + 3, sy - 40)} ${P(cx - 3, sy - 40)} ${P(cx - 4, sy - 34)} Z`, t.isik, 'opacity=".45"') + cizgi(`M${P(cx - 3, sy - 26)} Q${P(cx, sy - 24)} ${P(cx + 4, sy - 27)}`, t.golge, 1.4, 0.6);
  s += cizgi(`M${P(cx - nk * 0.65, ey + 60)} C${P(cx - nk * 0.4, sy - 30)} ${P(cx - 9, sy - 16)} ${P(cx - 5, sy - 8)}`, t.golge, 1.4, 0.16);
  s += cizgi(`M${P(cx + nk * 0.65, ey + 60)} C${P(cx + nk * 0.4, sy - 30)} ${P(cx + 9, sy - 16)} ${P(cx + 5, sy - 8)}`, t.golge, 1.4, 0.22);
  // köprücük kemikleri
  for (const k of [-1, 1]) s += cizgi(`M${P(cx + k * 9, sy - 3)} C${P(cx + k * 26, sy + 2)} ${P(cx + k * 44, sy - 1)} ${P(cx + k * sw * 0.5, sy + 2)}`, t.golge, 2, 0.35);
  s += elips(cx, sy + 4, 6, 4, t.golge, 0.35);
  return s;
}

// ---------------------------------------------------------------- alt: pantolon, etek, bacaklar

export function alt(c, g, p, t, kv) {
  const { cx, ww, kal } = g, bel = g.belY, k = kum(kv.altRenk);
  let s = '';
  const etek = kv.alt === 'etek' || kv.alt === 'elbise';
  if (etek) {
    // bacaklar (diz hizası)
    for (const s2 of [-1, 1]) {
      const d = egri([[cx + s2 * 10, 860], [cx + s2 * (kal - 30), 860], [cx + s2 * (kal - 40), 940], [cx + s2 * (kal - 46), 1010, true], [cx + s2 * 14, 1010, true], [cx + s2 * 10, 940]], true);
      s += yol(d, lg(c, 'bc' + s2, cx + s2 * 10, 0, cx + s2 * (kal - 30), 0, [[0, s2 < 0 ? t.ana : t.golge], [0.5, s2 < 0 ? t.isik : t.ana], [1, s2 < 0 ? t.ana : t.golge]]), `stroke="${t.cizgi}" stroke-width="1.5"`);
    }
    const ek = kv.alt === 'elbise' ? kv.ustRenk : kv.altRenk, kk = kum(ek);
    const hem = 952;
    const pts = [[cx - ww - 1, bel - 4, true], [cx - kal - 1, 715], [cx - kal - 12, 850], [cx - kal - 22, hem, true], [cx - kal * 0.5, hem + 8], [cx, hem + 3], [cx + kal * 0.5, hem + 8], [cx + kal + 22, hem, true], [cx + kal + 12, 850], [cx + kal + 1, 715], [cx + ww + 1, bel - 4, true]];
    s += yol(egri(pts, true), kumasDolgu(c, 'et', g, kk), `stroke="${kk.cizgi}" stroke-width="2"`);
    // etek kıvrımları
    for (const x of [-0.55, -0.15, 0.3, 0.7]) s += cizgi(`M${P(cx + x * kal, 760)} C${P(cx + x * kal * 1.05, 830)} ${P(cx + x * kal * 1.12, 900)} ${P(cx + x * (kal + 14), hem + 4)}`, kk.golge, 6, 0.35);
    for (const x of [-0.35, 0.1, 0.5]) s += cizgi(`M${P(cx + x * kal, 800)} C${P(cx + x * kal * 1.05, 860)} ${P(cx + x * kal * 1.1, 910)} ${P(cx + x * (kal + 12), hem)}`, kk.isik, 3, 0.25);
    s += yol(`M${P(cx - kal - 1, 715)} C${P(cx - kal - 12, 850)} ${P(cx - kal - 22, hem)} ${P(cx - kal - 22, hem)} L${P(cx - kal + 30, hem + 6)} C${P(cx - kal + 30, 850)} ${P(cx - kal + 22, 760)} ${P(cx - kal - 1, 715)} Z`, kk.isik, 'opacity=".18"');
    return s;
  }
  // pantolon
  const pts = [[cx - ww - 3, bel - 6, true], [cx - kal - 2, 720], [cx - kal + 2, 850], [cx - kal + 10, 1010, true], [cx - 10, 1010, true], [cx - 5, 900], [cx, 818, true],
    [cx + 5, 900], [cx + 10, 1010, true], [cx + kal - 10, 1010, true], [cx + kal - 2, 850], [cx + kal + 2, 720], [cx + ww + 3, bel - 6, true]];
  s += yol(egri(pts, true), kumasDolgu(c, 'pn', g, k), `stroke="${k.cizgi}" stroke-width="2"`);
  // ütü çizgileri, kasık kıvrımları, cepler
  for (const s2 of [-1, 1]) {
    s += cizgi(`M${P(cx + s2 * kal * 0.5, 780)} L${P(cx + s2 * kal * 0.52, 1010)}`, k.golge, 1.6, 0.5);
    s += cizgi(`M${P(cx + s2 * 8, 812)} Q${P(cx + s2 * 30, 800)} ${P(cx + s2 * 52, 772)}`, k.golge, 3, 0.4);
    s += cizgi(`M${P(cx + s2 * (ww - 6), bel + 18)} Q${P(cx + s2 * (ww + 4), bel + 50)} ${P(cx + s2 * (kal - 4), bel + 92)}`, k.cizgi, 1.4, 0.55);
  }
  s += cizgi(`M${P(cx + 4, bel + 20)} C${P(cx + 6, 760)} ${P(cx + 3, 800)} ${P(cx - 2, 812)}`, k.cizgi, 1.5, 0.55);
  // kemer
  if (!kv.etekUstte) {
    s += yol(`M${P(cx - ww - 3, bel + 2)} L${P(cx + ww + 3, bel + 2)} L${P(cx + ww + 4, bel + 16)} L${P(cx - ww - 4, bel + 16)} Z`, mix(kv.altRenk, '#000', 0.55));
    s += `<rect x="${cx - 9}" y="${bel + 1}" width="18" height="16" rx="2" fill="none" stroke="#b9a06a" stroke-width="2.6"/>`;
  }
  return s;
}

// ---------------------------------------------------------------- üst giysi

function yakaYolu(g, yaka) {
  const { cx, sy, nk } = g;
  const NL = [cx - nk - 8, sy - 15], NR = [cx + nk + 8, sy - 15];
  switch (yaka) {
    case 'v': return { NL, NR, d: `C${P(cx + nk, sy + 10)} ${P(cx + 8, sy + 46)} ${P(cx, sy + 64)} C${P(cx - 8, sy + 46)} ${P(cx - nk, sy + 10)} ${pt(NL)}` };
    case 'kalp': return { NL: [cx - nk - 20, sy - 10], NR: [cx + nk + 20, sy - 10], d: `C${P(cx + nk + 14, sy + 30)} ${P(cx + 30, sy + 64)} ${P(cx + 12, sy + 70)} Q${P(cx, sy + 66)} ${P(cx, sy + 80)} Q${P(cx, sy + 66)} ${P(cx - 12, sy + 70)} C${P(cx - 30, sy + 64)} ${P(cx - nk - 14, sy + 30)} ${P(cx - nk - 20, sy - 10)}` };
    case 'aski': { const NL2 = [cx - g.bw + 14, sy + 64]; return { NL: NL2, NR: [2 * cx - NL2[0], NL2[1]], d: `C${P(cx + 34, sy + 50)} ${P(cx + 12, sy + 74)} ${P(cx, sy + 70)} C${P(cx - 12, sy + 74)} ${P(cx - 34, sy + 50)} ${pt(NL2)}` }; }
    case 'kare': return { NL: [cx - nk - 18, sy - 10], NR: [cx + nk + 18, sy - 10], d: `L${P(cx + nk + 16, sy + 44)} L${P(cx - nk - 16, sy + 44)} Z` };
    case 'kayik': return { NL: [cx - nk - 34, sy - 6], NR: [cx + nk + 34, sy - 6], d: `C${P(cx + 30, sy + 10)} ${P(cx - 30, sy + 10)} ${P(cx - nk - 34, sy - 6)}` };
    case 'gomlek': return { NL, NR, d: `C${P(cx + nk - 2, sy + 4)} ${P(cx + 8, sy + 26)} ${P(cx, sy + 40)} C${P(cx - 8, sy + 26)} ${P(cx - nk + 2, sy + 4)} ${pt(NL)}` };
    case 'balikci': return { NL, NR, d: `C${P(cx + nk, sy - 8)} ${P(cx - nk, sy - 8)} ${pt(NL)}` };
    default: return { NL, NR, d: `C${P(cx + nk + 2, sy + 2)} ${P(cx + 14, sy + 12)} ${P(cx, sy + 12)} C${P(cx - 14, sy + 12)} ${P(cx - nk - 2, sy + 2)} ${pt(NL)}` };
  }
}

function govdeNoktalari(g, boy, gen = 0, yan = 0, yaka) {
  const { cx, sy, sw, bw, ww, kal } = g;
  const hemW = boy > 760 ? kal + 4 + (boy - 760) * 0.12 : boy > g.belY ? ww + (kal - ww) * Math.min(1, (boy - g.belY) / 140) + 4 : ww + 2;
  const L = [[cx - sw * 0.55 - gen, sy + 1 - gen], [cx - sw + 6 - gen, sy + 20], [cx - sw - 2 - gen, sy + 56], [cx - sw + 16 - gen - yan, sy + 124],
    [cx - bw - gen - yan, 440], [cx - (g.k ? bw - 8 : bw - 4) - gen - yan, 500], [cx - ww - 2 - gen - yan, g.belY]];
  if (boy > g.belY + 40) L.push([cx - (ww + kal) / 2 - 3 - gen - yan, g.belY + 70]);
  if (boy > 780) L.push([cx - kal - 2 - gen - yan, 760]);
  L.push([cx - hemW - gen - yan, boy, true]);
  return yaka === 'aski' ? L.slice(3) : L;
}
function govdeYolu(g, boy, yaka, gen = 0, yan = 0) {
  const { cx } = g, L = govdeNoktalari(g, boy, gen, yan, yaka), R = L.map(([x, y, k]) => [2 * cx - x, y, k]).reverse();
  const yk = yakaYolu(g, yaka);
  const pts = [yk.NL, ...L, [cx, boy + 3], ...R, yk.NR];
  return egri(pts, false).replace(/^M/, 'M') + ' ' + yk.d + ' Z';
}

function kivrimlar(g, k, boy, yumusak) {
  const { cx, sy, sw, bw, ww } = g; let s = '';
  const G = (a, b2, bk, w, op = 0.7) => yol(kivrim(a, b2, bk, w), k.golge, `opacity="${op}"`), I = (a, b2, bk, w, op = 0.5) => yol(kivrim(a, b2, bk, w), k.isik, `opacity="${op}"`);
  for (const s2 of [-1, 1]) {
    // koltuk altından göğse çekme kıvrımları: sert gölge + yanında ışık sırtı
    s += G([cx + s2 * (sw - 20), sy + 92], [cx + s2 * (bw - 44), 474], s2 * 8, 6);
    s += I([cx + s2 * (sw - 28), sy + 86], [cx + s2 * (bw - 50), 462], s2 * 8, 3, s2 < 0 ? 0.6 : 0.25);
    s += G([cx + s2 * (bw - 10), 492], [cx + s2 * (ww - 18), g.belY + 2], s2 * 6, 7, 0.45);
    // bel kıvrımları
    s += G([cx + s2 * (ww - 2), g.belY - 52], [cx + s2 * (ww - 44), g.belY - 12], s2 * -4, 4.5, 0.6);
    s += G([cx + s2 * (ww - 6), g.belY - 26], [cx + s2 * (ww - 34), g.belY + 2], s2 * -3, 3.5, 0.5);
    if (boy > g.belY + 30) s += G([cx + s2 * (ww + 2), g.belY + 26], [cx + s2 * (ww - 36), boy - 8], s2 * 6, 4, 0.45);
    // göğüs altı gölgesi (kadın)
    if (g.k) s += yol(`M${P(cx + s2 * (bw - 14), 470)} C${P(cx + s2 * (bw - 30), 492)} ${P(cx + s2 * 34, 494)} ${P(cx + s2 * 10, 480)} C${P(cx + s2 * 34, 486)} ${P(cx + s2 * (bw - 34), 482)} ${P(cx + s2 * (bw - 14), 470)} Z`, k.golge, `opacity="${yumusak ? 0.8 : 0.7}"`);
  }
  // yaka altı gölgesi, sağ yanda koyu kenar
  s += yol(`M${P(cx - g.nk - 20, sy - 2)} C${P(cx - 10, sy + 16)} ${P(cx + 10, sy + 16)} ${P(cx + g.nk + 20, sy - 2)} C${P(cx + 10, sy + 26)} ${P(cx - 10, sy + 26)} ${P(cx - g.nk - 20, sy - 2)} Z`, k.derin, 'opacity=".45"');
  s += I([cx - bw + 18, sy + 64], [cx - bw * 0.3, 440], -10, 9, 0.35);
  return s;
}

function gomlekYaka(c, g, k) {
  const { cx, sy, nk } = g; let s = '';
  // yakanın boyna değdiği yerde yumuşak gölge
  s += elips(cx, sy - 4, nk + 4, 7, k.derin, 0.3);
  for (const s2 of [-1, 1]) {
    const d = `M${P(cx + s2 * (nk + 1), sy - 26)} C${P(cx + s2 * (nk + 14), sy - 14)} ${P(cx + s2 * (nk + 26), sy + 8)} ${P(cx + s2 * (nk + 30), sy + 24)} L${P(cx + s2 * 3, sy + 40)} C${P(cx + s2 * 8, sy + 22)} ${P(cx + s2 * (nk - 4), sy)} ${P(cx + s2 * (nk - 3), sy - 14)} Z`;
    s += yol(d, s2 < 0 ? k.isik : k.ana, `stroke="${k.cizgi}" stroke-width="1.6"`);
    s += cizgi(`M${P(cx + s2 * (nk + 28), sy + 26)} L${P(cx + s2 * 5, sy + 42)}`, k.derin, 2.2, 0.3);
  }
  return s;
}
function kravat(c, g, renk) {
  const { cx, sy } = g, k = kum(renk);
  let s = yol(`M${P(cx - 8, sy + 22)} L${P(cx + 8, sy + 22)} L${P(cx + 6, sy + 40)} L${P(cx - 6, sy + 40)} Z`, k.ana, `stroke="${k.cizgi}" stroke-width="1.4"`);
  s += yol(`M${P(cx - 6, sy + 40)} L${P(cx + 6, sy + 40)} L${P(cx + 15, 500)} L${P(cx, 520)} L${P(cx - 15, 500)} Z`, lg(c, 'kr', cx - 15, 0, cx + 15, 0, [[0, k.isik], [0.5, k.ana], [1, k.golge]]), `stroke="${k.cizgi}" stroke-width="1.4"`);
  for (let i = 0; i < 5; i++) s += cizgi(`M${P(cx - 6 - i * 1.6, sy + 60 + i * 34)} l${P(12 + i * 3.2, -12)}`, k.isik, 2.4, 0.35);
  return s;
}

// Üst ve dış giysiler; kollar dahil. Sıra: iç gövde, dış gövde, yaka/kravat, kollar, eller.
const icRenkOf = (ic, kv) => ic.icRenk === 1 ? kv.icRenk || '#f2efe8' : ic.icRenk === 2 ? (lum(kv.ustRenk) > 0.75 ? '#7ab8c0' : kv.ustRenk) : ic.icRenk === 3 ? mix(kv.ustRenk, '#222', 0.5) : kv.ustRenk;
// Gömlek yakasının arka bandı: boynun ARKASINDA kalır (önce çizilir), yalnızca boynun iki yanından görünür.
export function yakaArka(c, g, kv) {
  const tanim = KIYAFETLER[kv.tip] || KIYAFETLER.tisort, ic = tanim.ic, dis = tanim.dis;
  if (ic.kapus) {
    // kapüşon: boynun arkasında toplanmış kalın kumaş
    const k = kum(kv.ustRenk), { cx, sy, nk } = g;
    return yol(`M${P(cx - nk - 34, sy + 18)} C${P(cx - nk - 40, sy - 20)} ${P(cx - nk - 10, sy - 52)} ${P(cx, sy - 54)} C${P(cx + nk + 10, sy - 52)} ${P(cx + nk + 40, sy - 20)} ${P(cx + nk + 34, sy + 18)} Z`,
      lg(c, 'yab', cx - nk - 30, 0, cx + nk + 30, 0, [[0, k.ana], [0.4, k.ana], [0.43, k.golge], [1, k.derin]]), `stroke="${k.cizgi}" stroke-width="2.2"`) +
      yol(`M${P(cx - nk - 18, sy + 4)} C${P(cx - nk - 18, sy - 30)} ${P(cx - 10, sy - 42)} ${P(cx, sy - 42)} C${P(cx + 10, sy - 42)} ${P(cx + nk + 18, sy - 30)} ${P(cx + nk + 18, sy + 4)} Z`, k.derin);
  }
  if (ic.yaka !== 'gomlek' || (dis && dis.tip === 'mont')) return '';
  const k = kum(icRenkOf(ic, kv)), { cx, sy, nk } = g;
  return yol(`M${P(cx - nk - 7, sy - 10)} C${P(cx - nk - 6, sy - 28)} ${P(cx - nk + 2, sy - 36)} ${P(cx, sy - 37)} C${P(cx + nk - 2, sy - 36)} ${P(cx + nk + 6, sy - 28)} ${P(cx + nk + 7, sy - 10)} Z`,
    lg(c, 'yab', cx - nk, 0, cx + nk, 0, [[0, k.ana], [1, k.derin]]), `stroke="${k.cizgi}" stroke-width="1.4"`);
}

export function ust(c, g, p, t, kv) {
  const tanim = KIYAFETLER[kv.tip] || KIYAFETLER.tisort, ic = tanim.ic, dis = tanim.dis;
  let icRenk = icRenkOf(ic, kv);
  // deri ceketin altındaki açık renk tişört ceketin gölgesinde kalır: parlak beyaz şerit gibi durmasın
  if (dis && dis.tip === 'deri' && lum(icRenk) > 0.78) icRenk = mix(icRenk, '#4a4a58', 0.3);
  const ki = kum(icRenk), kd = dis ? kum(dis.tip === 'doktor' ? '#f3f3ef' : kv.ustRenk) : null;
  const { cx, sy, sw, nk } = g; let s = '';
  // iç gövde
  const icBoy = ic.elbise ? g.belY + 6 : ic.boy;
  // etek ucunun alta (pantolona) düşürdüğü gölge
  const etekUc = dis ? Math.max(icBoy, dis.boy) : icBoy;
  if (etekUc < 900) s += `<ellipse cx="${cx + 6}" cy="${etekUc + 4}" rx="${g.kal + 6}" ry="12" fill="url(#${g.id}yg)" opacity=".5"/>`;
  const icD = govdeYolu(g, icBoy, ic.yaka, ic.kalin ? 3 : 0);
  s += yol(icD, kumasDolgu(c, 'ic', g, ki), `stroke="${ki.cizgi}" stroke-width="2"`);
  const icK = klip(c, 'ick', icD);
  let icDetay = kivrimlar(g, ki, icBoy, ic.yumusak);
  if (ic.desen === 'nokta') for (let y = sy + 20; y < icBoy; y += 34) for (let x = cx - sw; x < cx + sw; x += 34) icDetay += `<circle cx="${x + ((y / 34) % 2) * 17}" cy="${y}" r="3.2" fill="#ffffff" opacity=".5"/>`;
  if (ic.orgu) { for (let x = cx - g.kal; x < cx + g.kal; x += 7) icDetay += cizgi(`M${P(x, icBoy - 22)} L${P(x, icBoy)}`, ki.golge, 2, 0.45); icDetay += cizgi(`M${P(cx - g.kal, icBoy - 23)} L${P(cx + g.kal, icBoy - 23)}`, ki.golge, 2, 0.5); }
  if (ic.elbise) icDetay += cizgi(`M${P(cx - g.ww - 4, g.belY - 2)} Q${P(cx, g.belY + 6)} ${P(cx + g.ww + 4, g.belY - 2)}`, ki.cizgi, 2, 0.7);
  if (ic.dugme) { icDetay += cizgi(`M${P(cx + 3, sy + 40)} L${P(cx + 3, icBoy)}`, ki.golge, 2, 0.55); for (let y = sy + 70; y < icBoy - 10; y += 62) icDetay += `<circle cx="${cx + 3}" cy="${y}" r="3.4" fill="${ki.isik}" stroke="${ki.cizgi}" stroke-width="1"/>`; }
  if (ic.cep) for (const s2 of [-1, 1]) { icDetay += yol(`M${P(cx + s2 * 30, 410)} L${P(cx + s2 * 78, 410)} L${P(cx + s2 * 78, 466)} L${P(cx + s2 * 30, 466)} Z`, 'none', `stroke="${ki.cizgi}" stroke-width="1.4" opacity=".7"`); icDetay += yol(`M${P(cx + s2 * 28, 404)} L${P(cx + s2 * 80, 404)} L${P(cx + s2 * 80, 424)} L${P(cx + s2 * 54, 430)} L${P(cx + s2 * 28, 424)} Z`, ki.golge, `stroke="${ki.cizgi}" stroke-width="1.4"`); }
  s += `<g clip-path="${icK}">${icDetay}</g>`;
  if (ic.yaka === 'gomlek' && !dis) s += gomlekYaka(c, g, ki);
  if (ic.kapus) s += kapusOn(c, g, ki, icBoy);
  if (ic.yaka === 'aski') for (const s2 of [-1, 1]) s += yol(kivrim([cx + s2 * (g.bw - 26), sy + 64], [cx + s2 * (nk + 20), sy - 4], s2 * 3, 7, 6), ki.ana, `stroke="${ki.cizgi}" stroke-width="1.4"`);
  if (ic.yaka === 'balikci') {
    s += yol(`M${P(cx - nk - 8, sy - 12)} C${P(cx - nk - 6, sy - 40)} ${P(cx - nk - 4, g.cy + 6)} ${P(cx - nk + 2, g.cy - 8)} L${P(cx + nk - 2, g.cy - 8)} C${P(cx + nk + 4, g.cy + 6)} ${P(cx + nk + 6, sy - 40)} ${P(cx + nk + 8, sy - 12)} C${P(cx + 20, sy - 4)} ${P(cx - 20, sy - 4)} ${P(cx - nk - 8, sy - 12)} Z`,
      lg(c, 'bl', cx - nk, 0, cx + nk, 0, [[0, ki.isik], [0.5, ki.ana], [1, ki.golge]]), `stroke="${ki.cizgi}" stroke-width="1.8"`);
    for (let i = 0; i < 3; i++) s += cizgi(`M${P(cx - nk - 3, sy - 32 + i * 9)} Q${P(cx, sy - 24 + i * 9)} ${P(cx + nk + 3, sy - 32 + i * 9)}`, ki.golge, 2, 0.5);
  }
  if (ic.apolet) for (const s2 of [-1, 1]) s += yol(`M${P(cx + s2 * (nk + 18), sy - 8)} L${P(cx + s2 * (sw - 8), sy + 2)} L${P(cx + s2 * (sw - 8), sy + 16)} L${P(cx + s2 * (nk + 16), sy + 4)} Z`, ki.derin, `stroke="${ki.cizgi}" stroke-width="1.2"`) + `<circle cx="${cx + s2 * (nk + 24)}" cy="${sy - 1}" r="3" fill="#d8b44a"/>`;
  if (ic.rozet) s += yol(`M${P(cx + 54, 380)} l7 -12 l7 12 l-3 14 l-8 4 l-8 -4 Z`, '#e0be5a', 'stroke="#8a6a20" stroke-width="1.2"');
  if (tanim.kravat && !dis) s += kravat(c, g, tanim.kravatRenk || kv.vurgu || '#7a2030');

  // dış giysi
  if (dis) s += disGiysi(c, g, p, t, kv, tanim, ki, kd);

  // kollar
  const kolTip = dis && dis.tip !== 'yelek' && dis.tip !== 'onluk' ? 'uzun' : ic.kol;
  const kolK = dis && dis.tip !== 'yelek' && dis.tip !== 'onluk' ? kd : ki;
  const poz0 = p.poz || 'serbest';
  const kapsayan = dis && dis.boy > 640 ? kd.ana : icBoy > 650 ? icRenk : kv.altRenk, cepRenk = kv.alt === 'etek' || kv.alt === 'elbise' ? (kv.alt === 'elbise' ? kv.ustRenk : kv.altRenk) : kapsayan;
  const _d = {}, _k = {}, deriDol = s2 => _d[s2] || (_d[s2] = lg(c, 'kl' + s2, cx + s2 * (g.sw - 30), 0, cx + s2 * (g.sw + 25), 0, s2 < 0 ? [[0, t.golge], [0.2, t.golge], [0.23, t.ana], [0.5, t.ana], [0.53, t.isik], [1, t.isik]] : [[0, t.ana], [0.5, t.ana], [0.53, t.golge], [0.9, t.golge], [0.93, t.derin], [1, t.derin]]));
  const kolDol = s2 => _k[s2] || (_k[s2] = lg(c, 'ks' + s2, cx + s2 * (g.sw - 34), 0, cx + s2 * (g.sw + 28), 0, s2 < 0 ? [[0, kolK.golge], [0.28, kolK.golge], [0.31, kolK.ana], [0.55, kolK.ana], [0.58, kolK.isik], [1, kolK.isik]] : [[0, kolK.ana], [0.45, kolK.ana], [0.48, kolK.golge], [0.9, kolK.golge], [0.93, kolK.derin], [1, kolK.derin]]));
  // önce sol kol ve eli, sonra sağ kol ve eli (önde/kavuşturulmuş duruşta sağ kol solun üstüne biner)
  for (const s2 of [-1, 1]) {
    const poz = kolPozu(poz0, s2), seg = SEGMENTLI.has(poz), tam = kolMerkez(g, s2, poz);
    const ustZ = seg ? tam.slice(0, 4) : null, altZ = seg ? tam.slice(3) : null;
    // deri
    if (seg) s += yol(kolYolu(g, s2, poz, 1, 0, 0, ustZ).d, deriDol(s2), `stroke="${t.cizgi}" stroke-width="2"`) + yol(kapsul(altZ), deriDol(s2), `stroke="${t.cizgi}" stroke-width="2"`);
    else s += yol(kolYolu(g, s2, poz, 1).d, deriDol(s2), `stroke="${t.cizgi}" stroke-width="2"`);
    let uc = tam;   // kolun görünen ucu (manşet için)
    if (kolTip !== 'yok') {
      const gen = kolTip === 'kisa' ? 5 : 3.5;
      const parcalar = [];
      if (!seg) { const oran = kolTip === 'kisa' ? 0.17 : kolTip === 'yarim' ? 0.62 : poz === 'cep' ? 1 : 0.975; const ky = kolYolu(g, s2, poz, oran, gen, kolTip === 'kisa' ? 3 : 1.5); parcalar.push({ d: ky.d, m: ky.m }); uc = ky.m; }
      else {
        const ky = kolYolu(g, s2, poz, kolTip === 'kisa' ? 0.4 : 1, gen, kolTip === 'kisa' ? 3 : 0, ustZ); parcalar.push({ d: ky.d, m: ky.m }); uc = ky.m;
        if (kolTip !== 'kisa') { const m2 = kes(altZ, kolTip === 'yarim' ? 0.4 : 0.9); parcalar.push({ d: kapsul(m2, gen, true), m: m2 }); uc = m2; }
      }
      for (const [i, pr] of parcalar.entries()) {
        s += yol(pr.d, kolDol(s2), `stroke="${kolK.cizgi}" stroke-width="2.2"`);
        const kk = klip(c, 'kk' + s2 + i, pr.d), m = pr.m; let kdet = '';
        const b = g.kol, kx = kolX(g);
        // iç kenar gölgesi, dirsek kıvrımları (sert), omuz ışığı
        kdet += yol(kapsul(m.map(q => [q[0] - s2 * q[2] * 0.7, q[1], q[2] * 0.45])), kolK.derin, 'opacity=".45"');
        if (!seg && m.length > 4) { const e = m[Math.min(4, m.length - 1)]; for (let j = 0; j < 3; j++) kdet += yol(kivrim([e[0] - s2 * e[2], e[1] - 18 + j * 13], [e[0] + s2 * e[2] * 0.6, e[1] - 12 + j * 14], -3, 3.4), kolK.golge, 'opacity=".75"'); }
        if (i === 0) kdet += yol(kivrim([cx + s2 * (g.sw - 10), sy + 8], [cx + s2 * (kx.ox + b.u - 4), sy + 110], s2 * 4, 5), kolK.isik, `opacity="${s2 < 0 ? 0.7 : 0.35}"`);
        if (seg && i === 1) for (let j = 0; j < 2; j++) { const q = m[Math.min(m.length - 1, j + 1)]; kdet += yol(kivrim([q[0] - 6, q[1] - q[2]], [q[0] + 4, q[1] + q[2]], 3, 3), kolK.golge, 'opacity=".7"'); }
        s += `<g clip-path="${kk}">${kdet}</g>`;
      }
      // manşet: kol ağzına dik
      if (kolTip === 'uzun' && poz !== 'cep') {
        const u = uc[uc.length - 1], o = uc[uc.length - 2]; let dx = u[0] - o[0], dy = u[1] - o[1]; const D = Math.hypot(dx, dy) || 1; dx /= D; dy /= D;
        const w = u[2] + 5, nx = -dy, ny = dx, A = (k, geri) => P(u[0] + nx * w * k - dx * geri, u[1] + ny * w * k - dy * geri);
        const mansetRenk = dis && (dis.tip === 'ceket' || dis.tip === 'kaptan') ? ki : null;
        if (mansetRenk) s += yol(`M${A(-1, -2)} L${A(1, -2)} L${A(1, -10)} L${A(-1, -10)} Z`, mansetRenk.ana, `stroke="${mansetRenk.cizgi}" stroke-width="1.2"`);
        else if (ic.kapus || dis && dis.tip === 'deri') s += yol(`M${A(-1.02, 0)} L${A(1.02, 0)} L${A(1, 12)} L${A(-1, 12)} Z`, kolK.golge, `stroke="${kolK.cizgi}" stroke-width="1.4"`);
        else s += cizgi(`M${A(-1, 14)} L${A(1, 14)}`, kolK.cizgi, 1.4, 0.6);
        if (dis && dis.tip === 'kaptan') for (let j = 0; j < 2; j++) s += cizgi(`M${A(-1, 26 + j * 8)} L${A(1, 26 + j * 8)}`, '#d8b44a', 3);
      }
    }
    if (poz === 'cep') s += cepAgzi(g, s2, tam, cepRenk);
    else if (poz === 'telefon') s += el(c, g, s2, t, poz) + telefon(c, g, s2, t, tam);
    else if (poz !== 'kavusAlt') s += el(c, g, s2, t, poz);
  }
  return s;
}
// Eller cepte: bilek cebin ağzında kaybolur; cebin kenarı kolun ucunun üstüne çizilir
function cepAgzi(g, s, m, renk) {
  const u = m[m.length - 1], w = u[2] + 6, k = kum(renk);
  const d = `M${P(u[0] - w * 1.25, u[1] - 4)} C${P(u[0] - w * 0.4, u[1] + 2)} ${P(u[0] + w * 0.4, u[1] + 4)} ${P(u[0] + w * 1.2, u[1] - 1)} L${P(u[0] + w * 1.15, u[1] + 30)} L${P(u[0] - w * 1.2, u[1] + 28)} Z`;
  return yol(d, s < 0 ? k.ana : k.golge, `stroke="${k.cizgi}" stroke-width="1.8"`) + cizgi(`M${P(u[0] - w * 1.1, u[1] + 1)} C${P(u[0] - w * 0.3, u[1] + 7)} ${P(u[0] + w * 0.4, u[1] + 8)} ${P(u[0] + w * 1.05, u[1] + 4)}`, k.derin, 3, 0.6);
}
// Elde telefon: avucun üstünde, arkası izleyiciye dönük; parmak uçları kenarı kavrar
function telefon(c, g, s, t, m) {
  const u = m[m.length - 1], o = m[m.length - 2];
  let dx = u[0] - o[0], dy = u[1] - o[1]; const D = Math.hypot(dx, dy) || 1; dx /= D; dy /= D;
  const x = u[0] + dx * 30, y = u[1] + dy * 30, aci = Math.atan2(dy, dx) * 180 / Math.PI + 90 + s * 8;
  const W = 17, H = 34;
  let f = `<rect x="${-W}" y="${-H}" width="${W * 2}" height="${H * 2}" rx="6" fill="#15161c" stroke="#050508" stroke-width="2"/>`;
  f += `<rect x="${-W + 2}" y="${-H + 2}" width="${W * 2 - 4}" height="${H * 2 - 4}" rx="5" fill="${lg(c, 'tel' + s, -W, 0, W, 0, [[0, '#4a4e5a'], [0.3, '#2a2c34'], [0.32, '#1c1d24'], [1, '#121318']])}"/>`;
  f += `<rect x="${-W + 5}" y="${-H + 5}" width="12" height="18" rx="4" fill="#0a0a0e" stroke="#3a3c44" stroke-width="1"/><circle cx="${-W + 11}" cy="${-H + 10}" r="3" fill="#1a2a44" stroke="#5a6070" stroke-width="1"/><circle cx="${-W + 11}" cy="${-H + 18}" r="2.4" fill="#1a2a44"/>`;
  f += `<path d="M${-W + 3} ${H - 18} L${-W + 9} ${-H + 4}" stroke="#fff" stroke-width="2" opacity=".25"/>`;
  // parmak uçları (kenarda) ve başparmak
  const fd = mix(t.ana, t.golge, s < 0 ? 0.2 : 0.6);
  for (let i = 0; i < 3; i++) f += `<ellipse cx="${W - 1}" cy="${-8 + i * 11}" rx="5" ry="5.5" fill="${fd}" stroke="${t.cizgi}" stroke-width="1.4"/>`;
  f += `<path d="M${-W - 4} ${12} C${-W - 2} ${2} ${-W + 6} ${-4} ${-W + 8} ${2} C${-W + 8} ${8} ${-W + 2} ${16} ${-W - 4} ${18} Z" fill="${t.ana}" stroke="${t.cizgi}" stroke-width="1.4"/>`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${aci.toFixed(1)})">${f}</g>`;
}

function disGiysi(c, g, p, t, kv, tanim, ki, kd) {
  const { cx, sy, sw, nk } = g, dis = tanim.dis; let s = '';
  if (dis.tip === 'deri') return deriCeket(c, g, kv, ki, kd, dis);
  if (dis.tip === 'onluk') {
    const r = kv.vurgu && kv.vurgu !== kv.ustRenk ? kv.vurgu : '#f4f0e6', k = kum(r);
    s += cizgi(`M${P(cx - 36, 420)} C${P(cx - 40, 360)} ${P(cx - nk - 4, sy)} ${P(cx - nk, sy - 18)}`, k.golge, 5);
    s += cizgi(`M${P(cx + 36, 420)} C${P(cx + 40, 360)} ${P(cx + nk + 4, sy)} ${P(cx + nk, sy - 18)}`, k.golge, 5);
    const d = egri([[cx - 44, 420, true], [cx + 44, 420, true], [cx + g.ww - 6, g.belY - 10], [cx + g.kal + 2, 760], [cx + g.kal + 6, dis.boy, true], [cx - g.kal - 6, dis.boy, true], [cx - g.kal - 2, 760], [cx - g.ww + 6, g.belY - 10]], true);
    s += yol(d, lg(c, 'on', cx - g.kal, 0, cx + g.kal, 0, [[0, k.isik], [0.5, k.ana], [1, k.golge]]), `stroke="${k.cizgi}" stroke-width="1.8"`);
    s += cizgi(`M${P(cx - g.ww - 8, g.belY)} L${P(cx + g.ww + 8, g.belY)}`, k.golge, 6, 0.7);
    s += yol(`M${P(cx - 40, 650)} L${P(cx + 40, 650)} L${P(cx + 38, 720)} L${P(cx - 38, 720)} Z`, 'none', `stroke="${k.cizgi}" stroke-width="1.4" opacity=".6"`);
    for (const x of [-0.5, 0.4]) s += cizgi(`M${P(cx + x * g.kal, g.belY + 20)} C${P(cx + x * g.kal * 1.05, 760)} ${P(cx + x * g.kal * 1.1, 840)} ${P(cx + x * g.kal * 1.1, dis.boy - 4)}`, k.golge, 5, 0.3);
    return s;
  }
  // gövde paneli (ceket, hırka, yelek, doktor, kaptan, mont)
  const gen = dis.tip === 'mont' ? 9 : dis.tip === 'yelek' ? 1 : 5;
  const kalinK = kd;
  const kesim = dis.tip === 'yelek' ? 'v' : 'v';
  const d = govdeYolu(g, dis.boy, kesim, gen, dis.tip === 'doktor' ? 4 : 0);
  // ceketin ön açıklığı: boyundan düğmeye V, düğmeden eteğe ters V
  const dugY = dis.tip === 'hirka' || dis.tip === 'doktor' || dis.tip === 'mont' ? null : (dis.tip === 'yelek' ? 470 : 560);
  const yakaAlt = dis.tip === 'yelek' ? 470 : dis.tip === 'hirka' ? 600 : dis.tip === 'doktor' ? 520 : dis.tip === 'mont' ? 2000 : 545;
  s += yol(d, kumasDolgu(c, 'ds', g, kalinK), `stroke="${kalinK.cizgi}" stroke-width="2.2"`);
  const dk = klip(c, 'dk', d);
  let det = kivrimlar(g, kalinK, dis.boy, false);
  if (dis.tip === 'mont') {
    det += cizgi(`M${P(cx + 4, sy)} L${P(cx + 4, dis.boy)}`, kalinK.derin, 3, 0.8);
    for (let y = 400; y < dis.boy - 20; y += 70) det += cizgi(`M${P(cx - g.kal - 10, y)} Q${P(cx, y + 10)} ${P(cx + g.kal + 10, y)}`, kalinK.golge, 2.4, 0.45);
  }
  // açıklık
  if (dis.tip !== 'mont') {
    const acik = dis.tip === 'hirka' ? 16 : 0;
    const V = `M${P(cx - nk - 9, sy - 16)} L${P(cx - acik, yakaAlt)} ${dugY ? `L${P(cx, dugY)} L${P(cx - (dis.tip === 'yelek' ? 30 : 24), dis.boy + 4)} L${P(cx + (dis.tip === 'yelek' ? 30 : 24), dis.boy + 4)} L${P(cx, dugY)}` : `L${P(cx - acik, dis.boy + 6)} L${P(cx + acik, dis.boy + 6)}`} L${P(cx + acik, yakaAlt)} L${P(cx + nk + 9, sy - 16)} Z`;
    det += `<g>${ust2(c, g, ki, V)}</g>`;
    if (dugY) det += yol(`M${P(cx, dugY + 2)} L${P(cx - 24, dis.boy + 6)} L${P(cx + 24, dis.boy + 6)} Z`, mix(kv.altRenk, '#000', 0.25), `stroke="${kalinK.cizgi}" stroke-width="1.5"`);
  }
  s += `<g clip-path="${dk}">${det}</g>`;
  // iç gömlek yakası ve kravat
  if (dis.tip !== 'mont' && tanim.ic.yaka === 'gomlek') s += gomlekYaka(c, g, ki);
  if (tanim.kravat) s += kravat(c, g, tanim.kravatRenk || kv.vurgu || '#7a2030');
  // klapalar
  if (dis.tip === 'ceket' || dis.tip === 'doktor' || dis.tip === 'kaptan') {
    for (const s2 of [-1, 1]) {
      const by = dis.tip === 'doktor' ? 500 : 540;
      const L = `M${P(cx + s2 * (nk + 9), sy - 16)} L${P(cx + s2 * (nk + 34), sy + 36)} L${P(cx + s2 * (nk + 24), sy + 44)} L${P(cx + s2 * (nk + 50), sy + 62)} C${P(cx + s2 * 50, 430)} ${P(cx + s2 * 18, 500)} ${P(cx + s2 * 1, by)} L${P(cx + s2 * 4, by - 30)} C${P(cx + s2 * 8, 470)} ${P(cx + s2 * (nk - 2), sy + 60)} ${P(cx + s2 * (nk - 4), sy - 6)} Z`;
      s += yol(L, s2 < 0 ? kalinK.isik : mix(kalinK.ana, kalinK.golge, 0.5), `stroke="${kalinK.cizgi}" stroke-width="1.8"`);
      s += cizgi(`M${P(cx + s2 * (nk + 6), sy + 30)} C${P(cx + s2 * (nk + 4), sy + 120)} ${P(cx + s2 * 20, 470)} ${P(cx + s2 * 6, by - 20)}`, kalinK.derin, 1.5, 0.35);
    }
  }
  if (dis.tip === 'hirka' || dis.tip === 'yelek') {
    for (const s2 of [-1, 1]) s += cizgi(`M${P(cx + s2 * (nk + 9), sy - 16)} L${P(cx + s2 * (dis.tip === 'hirka' ? 16 : 1), yakaAlt)} ${dis.tip === 'hirka' ? `L${P(cx + s2 * 16, dis.boy + 4)}` : ''}`, kalinK.golge, 7, 0.8);
    if (dis.tip === 'hirka') for (let y = 560; y < dis.boy; y += 48) s += `<circle cx="${cx - 16}" cy="${y}" r="4" fill="${kalinK.isik}" stroke="${kalinK.cizgi}"/>`;
    else for (let y = 500; y < dis.boy; y += 44) s += `<circle cx="${cx + 1}" cy="${y}" r="3.6" fill="${kalinK.derin}"/>`;
  }
  // düğmeler, cepler
  if (dis.tip === 'ceket') { s += `<circle cx="${cx + 2}" cy="${dugY}" r="5" fill="${kalinK.derin}" stroke="${kalinK.cizgi}"/>`; }
  if (dis.tip === 'kaptan') for (const s2 of [-1, 1]) for (let i = 0; i < 3; i++) s += `<circle cx="${cx + s2 * 26}" cy="${520 + i * 62}" r="5.5" fill="#e0be5a" stroke="#8a6a20" stroke-width="1.2"/>`;
  if (dis.tip === 'ceket' || dis.tip === 'kaptan' || dis.tip === 'doktor') {
    for (const s2 of [-1, 1]) s += cizgi(`M${P(cx + s2 * 40, 650)} L${P(cx + s2 * (g.kal - 8), 646)}`, kalinK.cizgi, 2, 0.7);
    s += cizgi(`M${P(cx + 56, 430)} L${P(cx + g.bw - 18, 424)}`, kalinK.cizgi, 2, 0.6);
  }
  if (dis.tip === 'doktor') {
    s += yol(`M${P(cx + 60, 404)} l8 -22 l4 0 l-4 24 Z`, '#2a5aa0');
    if (tanim.steteskop) {
      s += cizgi(`M${P(cx - nk - 4, sy - 10)} C${P(cx - nk - 18, sy + 60)} ${P(cx - 30, 450)} ${P(cx - 20, 470)}`, '#2a2a30', 4);
      s += cizgi(`M${P(cx + nk + 4, sy - 10)} C${P(cx + nk + 16, sy + 40)} ${P(cx + 40, 400)} ${P(cx + 44, 430)}`, '#2a2a30', 4);
      s += `<circle cx="${cx - 18}" cy="476" r="9" fill="#b8bcc4" stroke="#55585e" stroke-width="2"/><circle cx="${cx - 18}" cy="476" r="4" fill="#e8eaee"/>`;
    }
  }
  return s;
}
// Kapüşonlu: önde boynu saran kapüşon kenarları, bağcıklar, kanguru cebi, ribanalı etek
function kapusOn(c, g, k, boy) {
  const { cx, sy, nk } = g; let s = '';
  for (const s2 of [-1, 1]) {
    const d = `M${P(cx + s2 * (nk + 30), sy + 16)} C${P(cx + s2 * (nk + 26), sy - 8)} ${P(cx + s2 * (nk + 6), sy - 20)} ${P(cx + s2 * (nk - 2), sy - 14)} C${P(cx + s2 * (nk - 4), sy + 10)} ${P(cx + s2 * 14, sy + 36)} ${P(cx, sy + 46)} C${P(cx + s2 * 20, sy + 44)} ${P(cx + s2 * (nk + 20), sy + 34)} ${P(cx + s2 * (nk + 30), sy + 16)} Z`;
    s += yol(d, s2 < 0 ? k.ana : k.golge, `stroke="${k.cizgi}" stroke-width="2"`);
    s += yol(kivrim([cx + s2 * (nk + 22), sy + 14], [cx + s2 * 8, sy + 40], -s2 * 2, 3.5), k.derin, 'opacity=".6"');
    // bağcık
    const bx = cx + s2 * 12;
    s += cizgi(`M${P(bx, sy + 38)} C${P(bx + s2 * 2, sy + 80)} ${P(bx - s2 * 2, sy + 110)} ${P(bx + s2 * 1, sy + 140)}`, mix(k.ana, '#fff', 0.55), 3.2);
    s += cizgi(`M${P(bx + 1.2, sy + 40)} C${P(bx + s2 * 2 + 1.2, sy + 80)} ${P(bx - s2 * 2 + 1.2, sy + 110)} ${P(bx + s2 * 1 + 1.2, sy + 138)}`, k.derin, 1, 0.5);
    s += `<rect x="${(bx + s2 * 1 - 2.2).toFixed(1)}" y="${sy + 138}" width="4.4" height="11" rx="1.5" fill="#c8c8c8" stroke="${k.cizgi}" stroke-width="1"/>`;
  }
  // kanguru cebi
  const ust = boy - 120, alt = boy - 30;
  s += yol(`M${P(cx - 56, ust)} L${P(cx + 56, ust)} L${P(cx + 76, alt)} L${P(cx - 76, alt)} Z`, 'none', `stroke="${k.cizgi}" stroke-width="1.8" opacity=".8"`);
  for (const s2 of [-1, 1]) s += yol(`M${P(cx + s2 * 56, ust)} C${P(cx + s2 * 70, ust + 30)} ${P(cx + s2 * 70, alt - 30)} ${P(cx + s2 * 76, alt)} L${P(cx + s2 * 80, alt)} C${P(cx + s2 * 76, alt - 40)} ${P(cx + s2 * 74, ust + 20)} ${P(cx + s2 * 60, ust - 2)} Z`, k.derin, 'opacity=".7"');
  // ribanalı etek
  s += yol(`M${P(cx - g.ww - 6, boy - 24)} L${P(cx + g.ww + 6, boy - 24)} L${P(cx + g.ww + 4, boy)} L${P(cx - g.ww - 4, boy)} Z`, k.golge, `stroke="${k.cizgi}" stroke-width="1.6"`);
  for (let x = cx - g.ww; x < cx + g.ww; x += 6) s += cizgi(`M${P(x, boy - 22)} L${P(x, boy - 2)}`, k.derin, 1.2, 0.5);
  return s;
}
// Deri ceket: kısa kesim, geniş yaka, verev fermuar, parlak sert ışıklar
function deriCeket(c, g, kv, ki, kd, dis) {
  const { cx, sy, nk } = g, k = Object.assign({}, kd, { isik: mix(kd.ana, '#ffffff', 0.3) }), boy = dis.boy; let s = '';
  const d = govdeYolu(g, boy, 'v', 6);
  s += yol(d, lg(c, 'drc', cx - g.sw - 20, 0, cx + g.sw + 20, 0, bantlar(k, 0.16, 0.6)), `stroke="${k.cizgi}" stroke-width="2.4"`);
  const dk = klip(c, 'drk', d);
  let det = kivrimlar(g, k, boy, false);
  // açıklık: içteki tişört (dar; ceketin gölgesinde kalır, kenarları koyulaşır; etek ucunun altına taşmaz)
  const acD = `M${P(cx - nk - 9, sy - 16)} L${P(cx - 22, 470)} L${P(cx - 28, boy + 6)} L${P(cx + 24, boy + 6)} L${P(cx + 16, 470)} L${P(cx + nk + 9, sy - 16)} Z`;
  det += yol(acD, lg(c, 'drv', cx - 30, 0, cx + 26, 0, [[0, ki.golge], [0.16, ki.golge], [0.2, ki.ana], [0.55, ki.ana], [0.6, ki.golge], [1, ki.derin]]), `stroke="${ki.cizgi}" stroke-width="1.6"`);
  det += yol(acD, lg(c, 'drg', 0, sy, 0, boy, [[0, '#0a0610', 0.4], [0.25, '#0a0610', 0.12], [0.7, '#0a0610', 0.1], [1, '#0a0610', 0.42]]));
  // parlak deri: omuz ve göğüste keskin beyaz ışık çizgileri
  for (const [a, b, w] of [[[cx - g.sw + 20, sy + 30], [cx - g.bw + 10, 430], 5], [[cx - 70, sy + 70], [cx - 52, 460], 3.5], [[cx - g.bw + 4, 500], [cx - g.ww + 8, boy - 30], 3]]) det += yol(kivrim(a, b, -6, w), mix(k.ana, '#ffffff', 0.55), 'opacity=".6"');
  // bel bandı
  det += yol(`M${P(cx - g.kal, boy - 22)} L${P(cx + g.kal, boy - 22)} L${P(cx + g.kal, boy + 6)} L${P(cx - g.kal, boy + 6)} Z`, k.derin, 'opacity=".55"');
  s += `<g clip-path="${dk}">${det}</g>`;
  // fermuar (açık ceketin iki kenarında)
  s += cizgi(`M${P(cx - 23, 478)} L${P(cx - 29, boy)}`, '#b8b8c0', 2.2) + cizgi(`M${P(cx + 17, 478)} L${P(cx + 25, boy)}`, '#8a8a92', 2.2);
  // geniş yaka (klapa) ve çıtçıtlar
  for (const s2 of [-1, 1]) {
    const L = `M${P(cx + s2 * (nk + 6), sy - 22)} C${P(cx + s2 * (nk + 30), sy - 6)} ${P(cx + s2 * (nk + 50), sy + 30)} ${P(cx + s2 * (nk + 58), sy + 52)} L${P(cx + s2 * (nk + 34), sy + 70)} L${P(cx + s2 * (s2 < 0 ? 22 : 16), 470)} L${P(cx + s2 * (nk + 4), sy + 6)} Z`;
    s += yol(L, s2 < 0 ? k.isik : k.golge, `stroke="${k.cizgi}" stroke-width="2"`);
    s += `<circle cx="${(cx + s2 * (nk + 44)).toFixed(1)}" cy="${sy + 46}" r="3" fill="#c8c8d0" stroke="${k.cizgi}"/>`;
  }
  return s;
}
// Dış giysinin açıklığında görünen iç giysi (V şekli) + düğme hattı
function ust2(c, g, ki, V) {
  return yol(V, kumasDolgu(c, 'v', g, ki), `stroke="${ki.cizgi}" stroke-width="1.6"`) + cizgi(`M${P(g.cx + 2, g.sy + 40)} L${P(g.cx + 2, 760)}`, ki.golge, 1.6, 0.5);
}
