// Parametrik 2D karakter: katmanlı SVG üretir.
// p: { cins: 'k'|'e', vucut, boy (-1..1), ten, yuz, gozTip, gozRenk, kasTip, burunTip, dudakTip, yas: 'genc'|'orta'|'yasli',
//      sac, sacRenk, sakal, gozluk, kupe, sapka, sapkaRenk, kiyafet, ustRenk, altRenk, icRenk, vurgu, alt: 'pantolon'|'etek',
//      ruj, far, allik, kirpik, liner, rozet, ceneTip ve isteğe bağlı ince ayarlar (-1..1): burunBoy, gozAra, gozBoy, kasYuk, kasAci, agizEn, yuzEn }
// opt: { ifade: 'notr'|..., kadraj: 'govde'|'portre'|'tam' }
import { tenSeti, mix, lum, TENLER } from './renk.js';
import { YUZ_BICIM, CENE_AYAR, kulaklar, bas, gozler, kaslar, burun, agiz, sakal, yuzDonusum } from './yuz.js';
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
// Baş açısı: önden ya da 3/4 (hafif yana dönük). -1 izleyicinin soluna, 1 sağına bakar.
export const ACILAR = { 0: 'Önden', 1: '3/4 sağa', '-1': '3/4 sola' };
export const VARSAYILAN = {
  cins: 'k', vucut: 'orta', boy: 0, ten: TENLER[3], yuz: 'oval', gozTip: 'badem', gozRenk: '#5a3a22', kasTip: 'orta', burunTip: 'duz', dudakTip: 'orta', yas: 'genc',
  sac: 'uzun', sacRenk: '#3e2517', sakal: null, gozluk: null, kupe: null, sapka: null, sapkaRenk: null, kiyafet: 'tisort', ustRenk: '#2f5fa8', altRenk: '#2a2a32', icRenk: '#f2efe8', vurgu: '#8a2030',
  alt: 'pantolon', poz: 'serbest', aci: 0, ruj: null, far: null, allik: undefined, kirpik: undefined, liner: false, rozet: null
};

let sayac = 0;

export function geometri(p, yon) {
  const k = p.cins !== 'e', yz = YUZ_BICIM[p.yuz] || YUZ_BICIM.oval, v = VUCUTLAR[p.vucut] || VUCUTLAR.orta;
  // Gerçekçi oranlar: baş boyu ~1/6.5 boy, göz hattı başın ortasında, uzun boyun.
  const cx = 250, sy = k ? 296 : 306, Hh = (k ? 150 : 160) * yz.uz, cy = sy - (k ? 50 : 54), y0 = cy - Hh, ey = y0 + Hh * 0.5;
  const ia = v => typeof v === 'number' && isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0;
  const hw = (k ? 50 : 55) * yz.w * (p.vucut === 'dolgun' ? 1.05 : 1) * (1 + ia(p.yuzEn) * (k ? 0.04 : 0.085));
  // yüz ince ayarları (-1..1; yoksa 0): burun boyu, göz arası, göz iriliği, kaş yüksekliği. Çene biçimi: CENE_BICIM.
  const bB = ia(p.burunBoy), gA = ia(p.gozAra), gB = ia(p.gozBoy), kY = ia(p.kasYuk), aE = ia(p.agizEn);
  const cn = CENE_AYAR[p.ceneTip] || CENE_AYAR[k ? 'zarif' : 'duz'];
  const ny = ey + Hh * (0.212 + bB * 0.036), my = ey + Hh * (0.31 + bB * 0.014);
  const sc = hw / 60;
  const g = {
    k, cx, y0, Hh, cy, ey, hw, jw: yz.jw * (k ? 0.95 : 1.02) + cn.jw, jy: ey + (cy - ey) * (yz.jy + cn.jy), cw: yz.cw * sc * (k ? 1 : 1.3) * (p.vucut === 'dolgun' ? 1.2 : 1) * cn.cw, cene: p.ceneTip || (k ? 'zarif' : 'duz'),
    ex: hw * (0.42 + gA * 0.05), ew: hw * (k ? 0.235 : 0.22) * (1 + gB * 0.12), eh: hw * (k ? 0.092 : 0.082) * (1 + gB * 0.2), ir: hw * (k ? 0.122 : 0.112) * (1 + gB * 0.08), ny, my, mw: hw * (k ? 0.33 : 0.35) * (1 + aE * 0.16), nw: hw * (k ? 0.15 : 0.18) * (1 + aE * 0.1),
    kasY: -kY * Hh * 0.026, kasA: ia(p.kasAci) * 3.2, burunB: bB,
    sy, sw: (k ? 116 : 148) * v.o, nk: (k ? 19 : 27) * v.n, bw: (k ? 100 : 128) * v.g, ww: (k ? 74 : 102) * v.bel, kal: (k ? 116 : 106) * v.kal,
    belY: 590, dirsekY: 585, bilekY: 772, elBoy: k ? 78 : 88,
    kol: { u: (k ? 17 : 22) * v.kol, e: (k ? 12.5 : 16) * v.kol, f: (k ? 13.5 : 17.5) * v.kol, w: (k ? 9 : 11.2) * v.kol }
  };
  const a = yon !== undefined ? yon : (+p.aci || 0);
  g.yon = Math.max(-1, Math.min(1, a));
  g.don = g.yon * 0.34;
  yuzDonusum(g);
  return g;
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

// Işık filtresi: koyu dış kontur (siluet), mekân renginde güçlü kenar ışığı (rim, sağ/üst) ve isteğe bağlı ikinci
// renk (sol kenar, neon/gün batımı karşı ışığı). Kenar ışığı kaynak alfanın kaydırılmış kopyasından farkla bulunur;
// saç, yüz ve kıyafet aynı ışığı alır. Siluetin dışına hafif ışık taşması (bloom) eklenir.
function isikFiltresi(c, rim, rimG, rim2, rim2G) {
  const kenar = (renk, dx, dy, guc, ad) => `<feOffset in="SourceAlpha" dx="${dx}" dy="${dy}" result="o${ad}"/><feComposite in="SourceAlpha" in2="o${ad}" operator="out" result="k${ad}"/>` +
    `<feGaussianBlur in="k${ad}" stdDeviation="1" result="b${ad}"/><feFlood flood-color="${renk}" flood-opacity="${guc}"/><feComposite in2="b${ad}" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="r${ad}"/>` +
    `<feGaussianBlur in="k${ad}" stdDeviation="3" result="g${ad}"/><feFlood flood-color="${renk}" flood-opacity="${(guc * 0.28).toFixed(2)}"/><feComposite in2="g${ad}" operator="in"/><feComposite in2="SourceAlpha" operator="out" result="y${ad}"/>`;
  let f = `<filter id="${c.id}ik" x="-8%" y="-5%" width="116%" height="110%" color-interpolation-filters="sRGB">` +
    `<feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d"/><feFlood flood-color="#0a0610"/><feComposite in2="d" operator="in" result="kt"/>`;
  const dugum = ['kt'];
  if (rim) { f += kenar(rim, -5, 2.2, rimG, 1); dugum.push('y1'); }
  dugum.push('SourceGraphic');
  if (rim) dugum.push('r1');
  if (rim2) { f += kenar(rim2, 5, 1.5, rim2G, 2); dugum.splice(1, 0, 'y2'); dugum.push('r2'); }
  f += `<feMerge>${dugum.map(d => `<feMergeNode in="${d}"/>`).join('')}</feMerge></filter>`;
  c.defs.push(f);
}

// Konuşma/göz kırpma görüntülerinin değiştiği yüz bölgesi (dış viewBox koordinatlarında: x, y, w, h).
// sahne2d yalnızca bu bölgeyi ayrı katman olarak canlı tutar.
export function yuzKutusu(p0, opt = {}) {
  const p = normalize(p0), g = geometri(p, opt.yon);
  const sc = 1 + Math.max(-1, Math.min(1, +p.boy || 0)) * 0.05, X = x => 250 + (x - 250) * sc, Y = y => 1000 + (y - 1000) * sc;
  const x0 = X(g.cx - g.hw * 1.05), x1 = X(g.cx + g.hw * 1.05), y0 = Y(g.ey - g.Hh * 0.2), y1 = Y(g.cy + 6);
  return { x: Math.floor(x0), y: Math.floor(y0), w: Math.ceil(x1 - x0) + 1, h: Math.ceil(y1 - y0) + 1 };
}

export function karakterSVG(p0, opt = {}) {
  const p = normalize(p0);
  const c = { id: 'k' + (++sayac).toString(36) + '_', defs: [] };
  if (p.poz === 'omuz' && !(opt.yon !== undefined ? opt.yon : +p.aci)) opt = Object.assign({}, opt, { yon: 1 });
  const g = geometri(p, opt.yon), t = tenSeti(p.ten); g.id = c.id;
  // yumuşak gölgeler bulanıklık filtresi yerine radyal gradyanla (rasterleme çok daha hızlı)
  c.defs.push(`<radialGradient id="${c.id}yg"><stop offset="0" stop-color="#05030a"/><stop offset=".55" stop-color="#05030a" stop-opacity=".7"/><stop offset="1" stop-color="#05030a" stop-opacity="0"/></radialGradient>`);
  const rim = opt.rim === null ? null : (opt.rim || '#ffd9a8'), rimG = opt.rimGuc !== undefined ? opt.rimGuc : 0.85;
  isikFiltresi(c, rim, rimG, opt.rim2 || null, opt.rim2Guc !== undefined ? opt.rim2Guc : 0.55);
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

  // gövde açısı: 3/4 başta gövde de biraz döner; omuz üstünden bakışta gövde ters yöne döner
  const gy = p.poz === 'omuz' ? -Math.sign(g.yon || 1) : g.yon * 0.55;
  const govdeTf = gy ? ` transform="translate(${(250 + gy * 5).toFixed(1)} 0) scale(${(1 - Math.abs(gy) * 0.08).toFixed(3)} 1) translate(-250 0)"` : '';
  const zemin = `<ellipse cx="${250 + g.yon * 6}" cy="998" rx="${(g.kal + 90).toFixed(0)}" ry="26" fill="url(#${c.id}yg)" opacity=".75"/>`;
  const vb = opt.kadraj === 'omuz' ? '60 200 380 320' : opt.kadraj === 'el' ? '300 700 120 200' : opt.kadraj === 'ust' ? '40 50 420 560' : opt.kadraj === 'onizle' ? '50 -14 400 800' : opt.kadraj === 'portre' ? '100 -12 300 352' : opt.kadraj === 'yuz' ? '150 40 200 250' : '0 -30 500 1030';
  return `<svg class="k2" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet"><defs>${c.defs.join('')}</defs>` +
    `<g transform="translate(250 1000) scale(${(1 + Math.max(-1, Math.min(1, +p.boy || 0)) * 0.05).toFixed(3)}) translate(-250 -1000)">${zemin}<g class="k2-nefes" filter="url(#${c.id}ik)"><g class="k2-bas">${arka}</g><g class="k2-govde"${govdeTf}>${govde}</g><g class="k2-bas">${yuz}${on}</g></g></g></svg>`;
}
