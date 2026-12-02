// Parametrik 2D karakter: katmanlı SVG üretir.
// p: { cins: 'k'|'e', vucut, boy (-1..1), ten, yuz, gozTip, gozRenk, kasTip, burunTip, dudakTip, yas: 'genc'|'orta'|'yasli',
//      sac, sacRenk, sakal, gozluk, kupe, sapka, sapkaRenk, kiyafet, ustRenk, altRenk, icRenk, vurgu, alt: 'pantolon'|'etek',
//      ruj, far, allik, kirpik, liner, rozet }
// opt: { ifade: 'notr'|..., kadraj: 'govde'|'portre'|'tam' }
import { tenSeti, mix, lum, TENLER } from './renk.js';
import { YUZ_BICIM, kulaklar, bas, gozler, kaslar, burun, agiz, sakal } from './yuz.js';
import { boyunGogus, alt, ust, yakaArka, KIYAFETLER } from './govde.js';
import { sacCiz, KULAK_ACIK } from './sac.js';
import { gozluk, kupe, sapka, rozet } from './aksesuar.js';
import { IFADELER } from './ifade.js';

export const VUCUTLAR = {
  ince: { ad: 'İnce', o: 0.95, g: 0.92, bel: 0.9, kal: 0.93, n: 0.95, kol: 0.9 },
  orta: { ad: 'Orta', o: 1, g: 1, bel: 1, kal: 1, n: 1, kol: 1 },
  atletik: { ad: 'Atletik', o: 1.08, g: 1.06, bel: 0.96, kal: 0.97, n: 1.08, kol: 1.12 },
  dolgun: { ad: 'Dolgun', o: 1.05, g: 1.15, bel: 1.32, kal: 1.17, n: 1.12, kol: 1.22 }
};
export const VARSAYILAN = {
  cins: 'k', vucut: 'orta', boy: 0, ten: TENLER[3], yuz: 'oval', gozTip: 'badem', gozRenk: '#5a3a22', kasTip: 'orta', burunTip: 'duz', dudakTip: 'orta', yas: 'genc',
  sac: 'uzun', sacRenk: '#3e2517', sakal: null, gozluk: null, kupe: null, sapka: null, sapkaRenk: null, kiyafet: 'tisort', ustRenk: '#2f5fa8', altRenk: '#2a2a32', icRenk: '#f2efe8', vurgu: '#8a2030',
  alt: 'pantolon', poz: 'serbest', ruj: null, far: null, allik: undefined, kirpik: undefined, liner: false, rozet: null
};

let sayac = 0;

export function geometri(p) {
  const k = p.cins !== 'e', yz = YUZ_BICIM[p.yuz] || YUZ_BICIM.oval, v = VUCUTLAR[p.vucut] || VUCUTLAR.orta;
  const cx = 250, y0 = 74, Hh = (k ? 176 : 184) * yz.uz, cy = y0 + Hh, ey = y0 + Hh * 0.515;
  const hw = (k ? 60 : 66) * yz.w * (p.vucut === 'dolgun' ? 1.04 : 1);
  const ny = ey + Hh * 0.215, my = ny + Hh * 0.118;
  const sy = cy + (k ? 48 : 50);
  return {
    k, cx, y0, Hh, cy, ey, hw, jw: yz.jw * (k ? 0.95 : 1.02), jy: ey + (cy - ey) * yz.jy, cw: yz.cw * (k ? 1 : 1.3) * (p.vucut === 'dolgun' ? 1.2 : 1),
    ex: hw * 0.44, ew: k ? 17.6 : 16.2, eh: k ? 7.8 : 6.8, ir: k ? 9.9 : 9.1, ny, my, mw: k ? 18.5 : 19.5, nw: k ? 7.6 : 9.2,
    sy, sw: (k ? 116 : 140) * v.o, nk: (k ? 21 : 28) * v.n, bw: (k ? 100 : 124) * v.g, ww: (k ? 74 : 100) * v.bel, kal: (k ? 116 : 106) * v.kal,
    belY: 590, dirsekY: 585, bilekY: 772, elBoy: k ? 80 : 88,
    kol: { u: (k ? 17 : 21) * v.kol, e: (k ? 12.5 : 15.5) * v.kol, f: (k ? 13.5 : 17) * v.kol, w: (k ? 9.2 : 11.2) * v.kol }
  };
}

export function normalize(p0) {
  const p = Object.assign({}, VARSAYILAN, p0 || {});
  if (!KIYAFETLER[p.kiyafet]) p.kiyafet = 'tisort';
  return p;
}

// İfadenin konuşma ağızları (konusma.js AGIZ): 0 = ifadenin kendi ağzı, 1 = yarı açık (ı/i ve çoğu ünsüz),
// 2 = geniş açık (a/e), 3 = yuvarlak (o/ö/u/ü), 4 = kapalı (m/b/p, duraklama)
export const AGIZ_SAYISI = 5;
function konusmaIfadesi(e, i) {
  if (!i) return e;
  const A = e.agiz;
  if (i === 3) return Object.assign({}, e, { agiz: Object.assign({}, A, { a: Math.max(A.o ? A.a * 0.85 : 0, 11.5), o: 1, sik: 0, dis: 0, g: 0.56, c: A.c * 0.2 }) });
  if (i === 4) return Object.assign({}, e, { agiz: Object.assign({}, A, { a: 0, o: 0, dis: 0, sik: 1, g: Math.min(A.g, 0.94), c: A.c * 0.5 }) });
  const a = i === 1 ? Math.max(A.a, 6.5) : Math.max(A.a + 3, 13.5);
  return Object.assign({}, e, { agiz: Object.assign({}, A, { a, sik: 0, o: 0, g: i === 2 ? Math.max(1.02, A.g * 1.04) : Math.max(0.9, A.g * 0.95), c: A.c * (A.a > 6 ? 1 : 0.7) }) });
}

export function karakterSVG(p0, opt = {}) {
  const p = normalize(p0);
  const c = { id: 'k' + (++sayac).toString(36) + '_', defs: [] };
  const g = geometri(p), t = tenSeti(p.ten); g.id = c.id;
  c.defs.push(`<filter id="${c.id}blr" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>`);
  // Kenar ışığı (rim light): siluetin sağ ve üst kenarında, mekân ışığının renginde ince parlak şerit.
  // Kaynak alfanın kaydırılmış kopyasından farkla bulunur; tüm katmanlar (saç, yüz, kıyafet) aynı ışığı alır.
  const rim = opt.rim === null ? null : (opt.rim || '#fff0dc'), rimG = opt.rimGuc !== undefined ? opt.rimGuc : 0.4;
  if (rim) c.defs.push(`<filter id="${c.id}rim" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="-4.5" dy="2" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="k"/><feGaussianBlur in="k" stdDeviation="0.9" result="kb"/><feFlood flood-color="${rim}" flood-opacity="${rimG}"/><feComposite in2="kb" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="r"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="r"/></feMerge></filter>`);
  const e = IFADELER[opt.ifade] || IFADELER.notr;
  const tanim = KIYAFETLER[p.kiyafet];
  const ustRenk = tanim.sabitRenk && !p._renkSerbest ? tanim.sabitRenk : p.ustRenk;
  const kv = { tip: p.kiyafet, ustRenk, altRenk: tanim.altAyni ? ustRenk : p.altRenk, icRenk: p.icRenk, vurgu: p.vurgu, alt: tanim.alt || p.alt };
  if (tanim.alt === 'pantolon' && tanim.sabitRenk) kv.altRenk = tanim.sabitRenk;
  p._ten = p.ten;
  const kulakAcik = KULAK_ACIK.has(p.sac) || (p.cins === 'e' && !['uzun', 'dalgali'].includes(p.sac));

  let arka = sacCiz(c, g, p, 'arka');
  let govde = '';
  govde += alt(c, g, p, t, kv);
  govde += yakaArka(c, g, kv);
  govde += boyunGogus(c, g, t);
  govde += ust(c, g, p, t, kv);
  govde += rozet(c, g, p.rozet);

  let yuz = '';
  yuz += kulaklar(c, g, t);
  yuz += bas(c, g, p, t, e);
  yuz += gozler(c, g, p, t, e);
  yuz += kaslar(c, g, p, t, e);
  yuz += burun(c, g, p, t);
  yuz += sakal(c, g, p, t);
  for (let i = 0; i < AGIZ_SAYISI; i++) { const ki = konusmaIfadesi(e, i); yuz += `<g class="k2-agiz-${i}">${agiz(c, g, p, t, ki, ki.agiz.a, i)}</g>`; }
  if (kulakAcik) yuz += kupe(c, g, p.kupe);
  let on = sacCiz(c, g, p, 'on');
  on += gozluk(c, g, p.gozluk);
  on += sapka(c, g, p.sapka, p.sapkaRenk);

  const vb = opt.kadraj === 'omuz' ? '60 200 380 320' : opt.kadraj === 'el' ? '300 700 120 200' : opt.kadraj === 'ust' ? '30 200 440 560' : opt.kadraj === 'onizle' ? '50 -14 400 800' : opt.kadraj === 'portre' ? '100 -12 300 352' : opt.kadraj === 'yuz' ? '150 40 200 250' : '0 -30 500 1030';
  return `<svg class="k2" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet"><defs>${c.defs.join('')}</defs>` +
    `<g transform="translate(250 1000) scale(${(1 + Math.max(-1, Math.min(1, +p.boy || 0)) * 0.05).toFixed(3)}) translate(-250 -1000)"><g class="k2-nefes"${rim ? ` filter="url(#${c.id}rim)"` : ''}><g class="k2-bas">${arka}</g><g class="k2-govde">${govde}</g><g class="k2-bas">${yuz}${on}</g></g></g></svg>`;
}
