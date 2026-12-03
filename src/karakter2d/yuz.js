// Baş ve yüz, kapak illüstrasyonu tarzında: gerçekçi oranlar, iki-üç tonlu sert gölge (cel), belirgin kontur.
// Bütün yüz öğeleri ÖNDEN görünüş koordinatlarında tanımlanır; 3/4 dönüşte baş bir silindir/elipsoit gibi döndürülüp
// izdüşürülür (g.F nokta, g.mp yol, g.U saç/şapka). Dönüş yoksa izdüşüm birim dönüşümdür.
// Yollarda yalnızca mutlak komutlar (M L C Q Z) kullanılır ki izdüşüm her noktaya uygulanabilsin.
import { P, pt, lg, rg, klip, yol, cizgi, bz, serit, egri } from './temel.js';
import { mix, lum } from './renk.js';

// Yüz biçimleri: w genişlik, jw çene köşesi genişliği, jy çene köşesinin yüksekliği (göz-çene arası oran), cw çene ucu (60 birimlik yüze göre), uz uzunluk
export const YUZ_BICIM = {
  oval: { ad: 'Oval', w: 1, jw: 0.76, jy: 0.6, cw: 12, uz: 1 },
  yuvarlak: { ad: 'Yuvarlak', w: 1.09, jw: 0.87, jy: 0.55, cw: 17, uz: 0.95 },
  kare: { ad: 'Kare', w: 1.06, jw: 0.92, jy: 0.7, cw: 21, uz: 1 },
  kalp: { ad: 'Kalp', w: 1.04, jw: 0.63, jy: 0.55, cw: 8, uz: 0.98 },
  uzun: { ad: 'Uzun', w: 0.92, jw: 0.77, jy: 0.66, cw: 13, uz: 1.09 },
  elmas: { ad: 'Elmas', w: 1.01, jw: 0.65, jy: 0.62, cw: 9, uz: 1.03 }
};
// Çene biçimleri (yüz biçiminin üstüne): jw/jy çene köşesine eklenir, cw çene ucu genişliğini çarpar.
// Belirtilmezse kadında 'zarif' (V çene hattı, ince sivri uç), erkekte 'duz'.
export const CENE_BICIM = { zarif: 'Zarif', duz: 'Düz', kare: 'Köşeli', sivri: 'Sivri', yuvarlak: 'Yuvarlak', yarik: 'Yarık' };
export const CENE_AYAR = {
  zarif: { jw: 0.03, jy: -0.05, cw: 0.78 }, duz: { jw: 0, jy: 0, cw: 1 }, kare: { jw: 0.07, jy: 0.06, cw: 1.42 },
  sivri: { jw: -0.08, jy: -0.04, cw: 0.55 }, yuvarlak: { jw: 0.03, jy: -0.02, cw: 1.15 }, yarik: { jw: 0.05, jy: 0.04, cw: 1.3 }
};
export const GOZ_BICIM = { badem: 'Badem', yuvarlak: 'Yuvarlak', cekik: 'Çekik', dusuk: 'Düşük uçlu', iri: 'İri' };
export const BURUN_BICIM = { kucuk: 'Küçük', duz: 'Düz', kemerli: 'Kemerli', genis: 'Geniş', kalkik: 'Kalkık' };
export const DUDAK_BICIM = { ince: 'İnce', orta: 'Orta', dolgun: 'Dolgun' };
export const KAS_BICIM = { ince: 'İnce', orta: 'Orta', kalin: 'Kalın', duz: 'Düz', kavisli: 'Kavisli' };

// ---------------------------------------------------------------- 3/4 dönüş izdüşümü

export function yuzDonusum(g) {
  const th = g.don || 0, s = Math.sin(th), co = Math.cos(th), { cx, hw, y0, Hh } = g;
  // yüz yüzeyinin derinliği (u: -1..1 yüz genişliği, v: 0 tepe..1 çene); burun ve ağız öne çıkar
  const zf = (u, v) => {
    let z = 0.92 * Math.sqrt(Math.max(0, 1 - u * u));
    const a = Math.abs(u);
    if (v > 0.36 && v < 0.76) { const t = Math.min(1, (v - 0.36) / 0.34), w = 0.15 + t * 0.08; if (a < w) z += (1 - a / w) * (0.05 + 0.3 * t * t); }
    else if (v >= 0.76 && v < 0.92 && a < 0.4) z += (1 - a / 0.4) * 0.06;
    return z;
  };
  g.F = th ? (x, y, ez = 0) => { const u = (x - cx) / hw; return [cx + hw * (u * co + (zf(u, (y - y0) / Hh) + ez) * s), y]; } : (x, y) => [x, y];
  g.mp = th ? d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, a, b) => { const q = g.F(+a, +b); return P(q[0], q[1]); }) : d => d;
  g.Fs = th ? (x, y) => (g.F(x + 1, y)[0] - g.F(x - 1, y)[0]) / 2 : () => 1;
  // saç ve şapka: kafatası üzerinde (yanlar yerinde kalır, ön/orta kısım dönüş yönüne kayar)
  g.U = (u, v, k) => {
    let x = cx + u * hw;
    if (th) { const vv = Math.max(0, Math.min(1, (v + 0.2) / 0.45)); x = cx + hw * (u * (1 - (1 - co) * 0.6) + 0.8 * Math.sqrt(Math.max(0, 1 - u * u)) * vv * s); }
    const q = [x, y0 + v * Hh]; if (k) q.push(true); return q;
  };
  g.sc = hw / 60;
}

// ---------------------------------------------------------------- yüz dış hattı

// Dış hat noktaları (önden): [x, y, uzak yandaki derinlik, yakın yandaki derinlik, köşe]
function hatNoktalari(g) {
  const { cx, y0, Hh, hw, jw, jy, cw } = g;
  const X = u => cx + u * hw, Y = v => y0 + v * Hh, jv = (jy - y0) / Hh, cu = cw / hw;
  // V çene hattı (zarif/sivri): elmacıktan çene köşesine yumuşak, köşeden çene ucuna düz ve keskin bir hat, küçük belirgin uç
  if (g.cene === 'zarif' || (g.k && g.cene === 'sivri')) {
    const orta = 0.56, mu = jw + (cu + 0.03 - jw) * orta, mv = jv + (0.975 - jv) * orta + 0.006;
    return { yari: [
      [X(-0.6), Y(0.025), 0.1, 0.1], [X(-0.92), Y(0.18), 0, 0], [X(-1.0), Y(0.37), 0, 0], [X(-0.99), Y(0.5), 0.12, -0.05],
      [X(-0.955), Y(0.6), 0.18, -0.1], [X(-jw), Y(jv), 0.2, -0.28], [X(-mu), Y(mv), 0.42, -0.06], [X(-cu - 0.025), Y(0.968), 0.66, 0.2], [X(-cu * 0.42), Y(0.996), 0.82, 0.5]
    ], alt: [cx, Y(1.003), 0.86, 0.86] };
  }
  const k = g.k || g.cene === 'yuvarlak', uc = !k && g.cene !== 'sivri';
  const yari = [ // sol yarı, tepeden çeneye
    [X(-0.6), Y(0.025), 0.1, 0.1], [X(-0.92), Y(0.18), 0, 0], [X(-1.0), Y(0.37), 0, 0], [X(-0.99), Y(0.5), 0.12, -0.05],
    [X(-0.95), Y(0.62), 0.2, -0.12], [X(-jw - (k ? 0.02 : 0)), Y(jv), 0.18, -0.3, !k], [X(-cu - 0.2), Y(0.93), 0.62, 0.15], [X(-cu), Y(0.99), 0.8, 0.5, uc]
  ];
  return { yari, alt: [cx, Y(1.005), 0.86, 0.86] };
}
export function yuzYolu(g) {
  const { cx, hw } = g, th = g.don || 0, s = Math.sin(th), co = Math.cos(th), { yari, alt } = hatNoktalari(g);
  const esle = (q, sag) => {
    const u = (q[0] - cx) / hw, uzak = th && (sag ? th > 0 : th < 0);
    const z = uzak ? q[2] : q[3];
    return [cx + hw * (u * (th ? co : 1) + (th ? z * s : 0)), q[1], q[4]];
  };
  const sol = yari.map(q => esle(q, false)), sag = yari.map(q => esle([2 * cx - q[0], q[1], q[2], q[3], q[4]], true)).reverse();
  const tepe = [cx + (th ? 0.1 * s * hw : 0), g.y0];
  return egri([tepe, ...sol, esle(alt, th > 0), ...sag], true);
}

export function kulaklar(c, g, t) {
  const { cx, ey, hw, Hh } = g, th = g.don || 0, s = Math.sin(th), co = Math.cos(th);
  const h = Hh * 0.27, ust = ey - Hh * 0.075;
  let out = '';
  for (const k of [-1, 1]) {
    const uzak = th && Math.sign(th) === k;
    const ax = cx + hw * (k * co - 0.22 * s), sx = uzak ? 0.55 : th ? 1.15 : 1;
    const x = v => k * v * sx;
    const d = `M${P(x(-5), ust + 2)} C${P(x(5), ust - 6)} ${P(x(12), ust + 2)} ${P(x(11), ust + h * 0.35)} C${P(x(10), ust + h * 0.7)} ${P(x(5), ust + h * 1.02)} ${P(x(-3), ust + h * 0.98)} Z`;
    let e = yol(d, k < 0 ? t.ana : t.golge, `stroke="${t.cizgi}" stroke-width="1.8"`);
    e += yol(`M${P(x(-1), ust + 5)} C${P(x(6), ust + 2)} ${P(x(8), ust + h * 0.3)} ${P(x(5), ust + h * 0.5)} C${P(x(3), ust + h * 0.62)} ${P(x(5), ust + h * 0.75)} ${P(x(2), ust + h * 0.82)} L${P(x(-2), ust + h * 0.6)} Z`, t.derin, 'opacity=".55"');
    e += cizgi(`M${P(x(1), ust + 4)} C${P(x(8), ust + 1)} ${P(x(9.5), ust + h * 0.35)} ${P(x(7), ust + h * 0.6)}`, t.isik, 1.4, k < 0 ? 0.5 : 0.2);
    out += `<g transform="translate(${r(ax)} 0)">${e}</g>`;
  }
  g.kulak = k => [cx + hw * (k * co - 0.22 * s) + k * 4 * (Math.sign(th) === k ? 0.55 : 1), ust + h * 0.95];
  return out;
}

// ---------------------------------------------------------------- baş: deri ve gölgeler

const r = n => Math.round(n * 10) / 10;
export function bas(c, g, p, t, e) {
  const { cx, y0, cy, ey, hw, Hh, mp } = g;
  const X = u => cx + u * hw, Y = v => y0 + v * Hh, Q = (u, v, k) => { const q = [X(u), Y(v)]; if (k) q.push(true); return q; };
  const d = yuzYolu(g); g.yuzD = d;
  const yk = klip(c, 'yk', d);
  const jv = (g.jy - y0) / Hh, jw = g.jw;
  let s = '';
  // boyna düşen sert çene gölgesi (yüzün arkasında, boynun üstünde)
  const cg = egri([Q(-jw - 0.04, jv - 0.04), Q(-jw + 0.02, jv + 0.14), Q(-0.42, 1.12), Q(0, 1.2), Q(0.5, 1.15), Q(jw + 0.06, jv + 0.2), Q(jw + 0.06, jv - 0.04)], true);
  const nk = g.nk || hw * 0.4, bk = klip(c, 'bnk', `M${P(cx - nk - 1, g.jy - 10)} L${P(cx + nk + 1, g.jy - 10)} L${P(cx + nk + 1, g.sy + 30)} L${P(cx - nk - 1, g.sy + 30)} Z`);
  s += `<g clip-path="${bk}">${yol(mp(cg), t.derin, 'opacity=".75"')}</g>`;
  s += yol(d, lg(c, 'yt', X(-1), 0, X(1), 0, [[0, mix(t.ana, t.isik, 0.35)], [0.45, t.ana], [1, mix(t.ana, t.golge, 0.25)]]));
  let ic = '';
  // ana gölge (sağ yan): şakaktan elmacık altına, ağız kenarından çeneye; sert kenarlı
  const ana = egri([Q(0.4, -0.05), Q(0.52, 0.16), Q(0.6, 0.3), Q(0.63, 0.42), Q(0.74, 0.53), Q(0.63, 0.63), Q(0.47, 0.75), Q(0.4, 0.86), Q(0.3, 0.95), Q(0.12, 1.04), Q(1.4, 1.1, 1), Q(1.4, -0.1, 1)], true);
  ic += yol(mp(ana), t.golge);
  // ikinci ton: çene ve elmacık altında koyu çekirdek gölge
  ic += yol(mp(egri([Q(0.86, 0.62), Q(0.66, 0.66), Q(0.5, 0.79), Q(0.36, 0.95), Q(0.18, 1.06), Q(1.3, 1.1, 1), Q(1.2, 0.6, 1)], true)), t.derin, 'opacity=".45"');
  // elmacık altı çukuru (her iki yanda)
  for (const k of [-1, 1]) ic += yol(mp(egri([Q(k * 0.94, 0.61), Q(k * 0.74, 0.66), Q(k * 0.56, 0.72), Q(k * 0.66, 0.71), Q(k * 0.86, 0.68)], true)), k < 0 ? t.golge : t.derin, `opacity="${k < 0 ? (g.k ? 0.22 : 0.35) : 0.4}"`);
  // çene hattı: alt kenar boyunca ince koyu bant (sol yanda da)
  const vCene = g.cene === 'zarif' || (g.k && g.cene === 'sivri');
  if (vCene) {
    // V çene: hattı izleyen keskin gölge bandı + üstünde ince ışık sırtı (çene kemiği), çene ucunda küçük ışık
    const cu = g.cw / hw;
    ic += yol(mp(egri([Q(-jw - 0.06, jv - 0.06), Q(-jw + 0.05, jv - 0.005), Q(-0.42, 0.895), Q(-cu - 0.02, 0.952), Q(0, 0.972), Q(0, 1.1, 1), Q(-1.2, 1.1, 1)], true)), t.golge, 'opacity=".62"');
    ic += yol(mp(serit(Q(-jw + 0.05, jv - 0.025), Q(-jw * 0.7 + 0.03, jv + 0.055), Q(-0.42, 0.872), Q(-cu - 0.03, 0.93), tt => Math.sin(Math.PI * tt) * 2.2 * g.sc, 10)), t.isik, 'opacity=".42"');
  } else ic += yol(mp(egri([Q(-jw - 0.05, jv - 0.02), Q(-0.5, 0.9), Q(-0.18, 0.99), Q(0, 1.02), Q(0, 1.1, 1), Q(-1.2, 1.1, 1)], true)), t.golge, 'opacity=".55"');
  // çene yarığı
  if (g.cene === 'yarik') { ic += cizgi(mp(`M${P(X(0.01), Y(0.93))} Q${P(X(-0.01), Y(0.965))} ${P(X(0.015), Y(0.995))}`), t.derin, 1.6 * g.sc, 0.7); ic += cizgi(mp(`M${P(X(-0.05), Y(0.935))} Q${P(X(-0.07), Y(0.965))} ${P(X(-0.05), Y(0.99))}`), t.isik, 1.4 * g.sc, 0.45); }
  // alın gölgesi (saç dibinde) ve göz çukurları: kaş kemiğinin altı
  ic += `<rect x="${X(-1.3)}" y="${Y(-0.05)}" width="${hw * 2.6}" height="${Hh * 0.3}" fill="${lg(c, 'ya', 0, Y(0.02), 0, Y(0.28), [[0, t.derin, 0.5], [0.5, t.golge, 0.18], [1, t.golge, 0]])}"/>`;
  for (const k of [-1, 1]) {
    const o = k * g.ex;
    ic += yol(mp(egri([[cx + k * 0.09 * hw, ey - Hh * 0.07], [cx + o - k * g.ew * 0.4, ey - Hh * 0.075], [cx + o + k * g.ew * 1.05, ey - Hh * 0.05], [cx + o + k * g.ew * 1.2, ey - Hh * 0.005], [cx + o + k * g.ew * 0.6, ey - Hh * 0.04], [cx + o - k * g.ew * 0.5, ey - Hh * 0.035], [cx + k * 0.13 * hw, ey + Hh * 0.02], [cx + k * 0.12 * hw, ey + Hh * 0.08]], true)), k < 0 ? t.golge : t.derin, `opacity="${k < 0 ? 0.75 : 0.55}"`);
    // göz altı torbası: ince sert gölge
    ic += yol(mp(egri([[cx + o - k * g.ew * 0.9, ey + g.eh * 1.3], [cx + o, ey + g.eh * 2.3], [cx + o + k * g.ew * 0.95, ey + g.eh * 1.1], [cx + o + k * g.ew * 0.2, ey + g.eh * 1.75]], true)), t.golge, `opacity="${p.yas === 'yasli' ? 0.7 : 0.4}"`);
  }
  // ışıklar (sert kenarlı): alın, sol elmacık, çene ucu
  ic += yol(mp(egri([Q(-0.5, 0.16), Q(-0.1, 0.1), Q(0.18, 0.16), Q(-0.05, 0.27), Q(-0.42, 0.28)], true)), t.isik, 'opacity=".3"');
  ic += yol(mp(egri([Q(-0.78, 0.54), Q(-0.56, 0.52), Q(-0.4, 0.58), Q(-0.6, 0.61), Q(-0.8, 0.6)], true)), t.isik, 'opacity=".38"');
  ic += yol(mp(egri([Q(-0.2, 0.93), Q(-0.02, 0.92), Q(0.06, 0.96), Q(-0.12, 0.98)], true)), t.isik, 'opacity=".45"');
  // allık
  const tenL = lum(p.ten || '#c08a62'), allik = ((p.allik !== undefined && p.allik !== null ? p.allik : (g.k ? 0.22 : 0.04)) + (e.allik || 0) * (g.k ? 0.8 : 0.6)) * (tenL < 0.3 ? 0.5 : tenL < 0.45 ? 0.75 : 1);
  if (allik > 0.01) for (const k of [-1, 1]) { const q = g.F(X(k * 0.55), Y(0.63)); ic += `<ellipse cx="${r(q[0])}" cy="${r(q[1])}" rx="${r(hw * 0.3 * g.Fs(X(k * 0.55), Y(0.63)))}" ry="${r(Hh * 0.06)}" fill="${rg(c, 'al' + k, q[0], q[1], hw * 0.3, [[0, t.allik, Math.min(0.7, allik)], [1, t.allik, 0]])}"/>`; }
  // gülerken elmacıklar kalkar: sert ışık lekesi
  if (e.yanak) for (const k of [-1, 1]) ic += yol(mp(egri([Q(k * 0.72, 0.6), Q(k * 0.5, 0.56), Q(k * 0.36, 0.63), Q(k * 0.55, 0.66)], true)), k < 0 ? t.isik : t.ana, `opacity="${0.45 * e.yanak}"`);
  ic += yasCizgileri(g, p, t, e);
  s += `<g clip-path="${yk}">${ic}</g>`;
  s += yol(d, 'none', `stroke="${t.cizgi}" stroke-width="2.4" stroke-linejoin="round"`);
  return s;
}

function yasCizgileri(g, p, t, e) {
  const { cx, ey, hw, ny, my, mw, y0, Hh, mp, sc } = g; let s = '';
  const yas = p.yas === 'yasli' ? 2 : p.yas === 'orta' ? 1 : 0;
  const c = (e.agiz.c || 0) * sc;
  // burun-dudak çizgisi (gülerken her yaşta)
  const naz = yas === 2 ? 0.7 : yas === 1 ? 0.5 : c > 5 * sc ? 0.35 : g.k ? 0.12 : 0.28;
  for (const k of [-1, 1]) {
    if (naz) s += yol(mp(serit([cx + k * (g.nw + 4 * sc), ny - 6 * sc], [cx + k * (g.nw + 12 * sc), ny + 2 * sc], [cx + k * (mw + 8 * sc), my - 6 * sc - c * 0.4], [cx + k * (mw + 5 * sc + c * 0.3), my + 4 * sc - c * 0.5], tt => (1.8 - tt * 1.5) * sc * (k > 0 ? 1.3 : 1), 8)), k > 0 ? t.derin : t.golge, `opacity="${naz}"`);
    if (yas >= 1) s += cizgi(mp(`M${P(cx + k * (g.ex - g.ew * 0.7), ey + g.eh * 2.2)} Q${P(cx + k * g.ex, ey + g.eh * 3.2)} ${P(cx + k * (g.ex + g.ew * 0.9), ey + g.eh * 2)}`), t.derin, 1.1, yas === 2 ? 0.5 : 0.3);
    if (yas === 2) {
      for (let i = 0; i < 3; i++) s += cizgi(mp(`M${P(cx + k * (g.ex + g.ew + 2), ey - 2 + i * 3.5)} L${P(cx + k * (g.ex + g.ew + 8 - i), ey - 4 + i * 5.5)}`), t.derin, 1, 0.45);
      s += cizgi(mp(`M${P(cx + k * (mw + 2), my + 4)} Q${P(cx + k * (mw + 5), my + 11)} ${P(cx + k * (mw + 4), my + 17)}`), t.derin, 1.3, 0.45);
    }
  }
  if (yas >= 1) for (let i = 0; i < yas + 1; i++) s += cizgi(mp(`M${P(cx - hw * 0.38, y0 + Hh * (0.2 + i * 0.045))} Q${P(cx, y0 + Hh * (0.185 + i * 0.045))} ${P(cx + hw * 0.38, y0 + Hh * (0.2 + i * 0.045))}`), t.derin, 1, yas === 2 ? 0.3 : 0.16);
  return s;
}

// ---------------------------------------------------------------- gözler

function gozNoktalari(g, k, p, e, acik) {
  const { cx, ey, ex, ew, eh, sc } = g;
  const tip = p.gozTip || 'badem';
  const tilt = (tip === 'cekik' ? 5 : tip === 'dusuk' ? -3.6 : tip === 'yuvarlak' ? 0.3 : 1.4) * sc;
  const h = eh * (tip === 'iri' ? 1.32 : tip === 'yuvarlak' ? 1.22 : tip === 'cekik' ? 0.72 : tip === 'dusuk' ? 0.92 : 1);
  const ew2 = ew * (tip === 'iri' ? 1.06 : tip === 'cekik' ? 1.05 : tip === 'yuvarlak' ? 0.94 : 1);
  const ecx = cx + k * ex, I = [ecx - k * ew2, ey + h * 0.35], O = [ecx + k * ew2 * 1.02, ey - tilt];
  const kiz = (e.kizgin || 0) * 3.4 * sc, uz = (e.uzgun || 0) * 2.6 * sc;
  const u1 = [ecx - k * ew2 * 0.42, ey - h * 1.62 * acik + kiz - uz * 0.5], u2 = [ecx + k * ew2 * 0.5, ey - h * 1.5 * acik - tilt * 0.6 + uz * 0.9 + kiz * 0.25];
  const alt = e.alt || 0;
  const l1 = [ecx + k * ew2 * 0.45, ey + h * 1.15 * (1 - alt * 0.75) - tilt * 0.3], l2 = [ecx - k * ew2 * 0.42, ey + h * 1.12 * (1 - alt * 0.6)];
  return { ecx, I, O, u1, u2, l1, l2, h };
}

export function gozler(c, g, p, t, e) {
  const { ey, ew, mp, sc } = g;
  const iris = p.gozRenk || '#5a3a22', lash = mix(p.sacRenk && lum(p.sacRenk) < 0.3 ? p.sacRenk : '#1a1210', '#0a0606', 0.6);
  const kirpik = p.kirpik !== undefined ? p.kirpik : (g.k ? 1 : 0);
  let acikG = '', kapali = '';
  for (const k of [-1, 1]) {
    const n = gozNoktalari(g, k, p, e, e.mutlu ? 0.2 : (e.goz !== undefined ? e.goz : 1));
    const { ecx, I, O, u1, u2, l1, l2, h } = n;
    const sekil = mp(`M${pt(I)} C${pt(u1)} ${pt(u2)} ${pt(O)} C${pt(l1)} ${pt(l2)} ${pt(I)} Z`);
    const kid = klip(c, 'gk' + k, sekil);
    let s = '';
    // göz kapağı derisi: kıvrım ile kirpik hattı arası (açık), kıvrımın üstü gölgede
    const kh = (p.yas === 'yasli' ? 1.6 : 2.1) * h, kv = e.kizgin ? h * 0.9 : 0;
    const kivrim = [[I[0] + k * 1.5 * sc, I[1] - h * 0.9], [u1[0], u1[1] - kh + kv], [u2[0], u2[1] - kh * 0.85 + kv * 0.3], [O[0] + k * 2 * sc, O[1] - h * 0.6]];
    s += yol(mp(`M${pt(kivrim[0])} C${pt(kivrim[1])} ${pt(kivrim[2])} ${pt(kivrim[3])} C${P(u2[0], u2[1] - 1)} ${P(u1[0], u1[1] - 1)} ${pt(I)} Z`), k < 0 ? mix(t.ana, t.isik, 0.3) : t.ana);
    if (p.far) s += yol(mp(`M${pt(kivrim[0])} C${pt(kivrim[1])} ${pt(kivrim[2])} ${P(O[0] + k * 6 * sc, O[1] - h * 1.2)} C${P(u2[0], u2[1] - 1)} ${P(u1[0], u1[1] - 1)} ${pt(I)} Z`), p.far, 'opacity=".55"');
    // akı: kirli beyaz, üst kapağın düşürdüğü sert gölge bandı
    const ak = mix('#efe6e0', t.ana, 0.12);
    s += yol(sekil, ak);
    const bx = (e.bak ? e.bak[0] : 0) * ew * 0.22, by = (e.bak ? e.bak[1] : 0) * h * 0.5;
    const ix0 = ecx + bx + k * 0.3 * sc, iy0 = ey - h * 0.05 + by, ir0 = g.ir;
    const [ix, iy] = g.F(ix0, iy0), irx = ir0 * g.Fs(ix0, iy0);
    let gi = '';
    gi += `<ellipse cx="${r(ix)}" cy="${r(iy)}" rx="${r(irx)}" ry="${r(ir0)}" fill="${rg(c, 'ir' + k, ix, iy, ir0, [[0, mix(iris, '#000', 0.5)], [0.35, iris], [0.72, mix(iris, '#fff', 0.18)], [0.88, mix(iris, '#000', 0.35)], [1, mix(iris, '#000', 0.7)]], ix - ir0 * 0.15, iy + ir0 * 0.35)}" stroke="${mix(iris, '#000', 0.75)}" stroke-width="${r(0.9 * sc)}"/>`;
    // irisin alt yarısında ışık hilali (sert)
    gi += yol(`M${P(ix - irx * 0.7, iy + ir0 * 0.15)} C${P(ix - irx * 0.5, iy + ir0 * 0.8)} ${P(ix + irx * 0.5, iy + ir0 * 0.8)} ${P(ix + irx * 0.72, iy + ir0 * 0.12)} C${P(ix + irx * 0.4, iy + ir0 * 0.5)} ${P(ix - irx * 0.4, iy + ir0 * 0.5)} ${P(ix - irx * 0.7, iy + ir0 * 0.15)} Z`, mix(iris, '#fff', 0.4), 'opacity=".55"');
    gi += `<ellipse cx="${r(ix)}" cy="${r(iy)}" rx="${r(irx * 0.42)}" ry="${r(ir0 * 0.42)}" fill="#070405"/>`;
    // üst kapağın gölgesi
    gi += yol(mp(`M${P(I[0], I[1] - 20)} L${P(O[0], O[1] - 20)} L${P(O[0], O[1] + h * 0.2)} C${P(u2[0], u2[1] + h * 1.05)} ${P(u1[0], u1[1] + h * 1.1)} ${P(I[0], I[1] + h * 0.15)} Z`), '#2a1214', 'opacity=".42"');
    // ışık parlaması (tek, keskin)
    gi += `<ellipse cx="${r(ix - irx * 0.42)}" cy="${r(iy - ir0 * 0.38)}" rx="${r(ir0 * 0.26)}" ry="${r(ir0 * 0.22)}" fill="#fff" opacity=".95"/>`;
    if (e.islak) gi += `<ellipse cx="${r(ix + irx * 0.1)}" cy="${r(iy + ir0 * 0.62)}" rx="${r(irx * 0.75)}" ry="${r(ir0 * 0.16)}" fill="#fff" opacity=".6"/>`;
    // iç köşe (gözyaşı kesesi)
    gi += `<ellipse cx="${r(g.F(I[0] + k * 2.2 * sc, I[1])[0])}" cy="${r(I[1] - 0.4)}" rx="${r(2.4 * sc)}" ry="${r(1.6 * sc)}" fill="${mix(t.dudak, '#fff', 0.2)}" opacity=".8"/>`;
    s += `<g clip-path="${kid}">${gi}</g>`;
    // alt kapak: ışıklı kenar ve ince kirpik hattı (dış yarıda belirgin)
    s += cizgi(mp(`M${P(O[0] - k * 1.5 * sc, O[1] + h * 0.4)} C${P(l1[0], l1[1] + h * 0.35)} ${P(l2[0], l2[1] + h * 0.35)} ${P(I[0] + k * 2 * sc, I[1] + h * 0.3)}`), t.isik, 1.5 * sc, 0.55);
    s += yol(mp(serit([O[0], O[1] + 0.3], [l1[0], l1[1]], [l2[0], l2[1]], [I[0] + k * 1.5 * sc, I[1]], tt => (1 - tt * 0.8) * 1.5 * sc, 10)), t.cizgi, 'opacity=".75"');
    // kapak kıvrımı çizgisi ve kıvrımın üstünde sert gölge
    s += cizgi(mp(`M${pt(kivrim[0])} C${pt(kivrim[1])} ${pt(kivrim[2])} ${pt(kivrim[3])}`), t.cizgi, 1.3 * sc, 0.75);
    // üst kapak çizgisi (kirpik hattı): kalın, dış köşeye doğru kalınlaşır
    const w = (g.k ? 3.4 : 2.6) * sc;
    s += yol(mp(serit([I[0] + k * 0.3, I[1] - 0.2], u1, u2, [O[0] + k * 1.6 * sc, O[1] + 0.4], tt => (0.35 + Math.min(1, tt * 1.4) * 0.85 - Math.max(0, tt - 0.88) * 3) * w, 16)), lash);
    // kadınlarda dışa uzanan kirpik kanadı, eyeliner
    if (g.k || p.liner) {
      const L = (p.liner ? 9 : 5) * sc;
      s += yol(mp(serit([O[0] - k * 3 * sc, O[1] - 0.6 * sc], [O[0] + k * L * 0.3, O[1] - L * 0.12], [O[0] + k * L * 0.7, O[1] - L * 0.32], [O[0] + k * L, O[1] - L * 0.55], tt => (1 - tt) * (p.liner ? 3 : 2.2) * sc, 6)), lash);
    }
    if (kirpik) {
      const sayi = kirpik >= 2 ? 5 : 3;
      for (let i = 0; i < sayi; i++) {
        const tt = 0.6 + i * (0.36 / (sayi - 1)), a = bz(I, u1, u2, O, tt), L = (2.6 + tt * 3.6) * sc * (kirpik >= 2 ? 1.3 : 1);
        const ax = k * (0.45 + tt * 0.9);
        s += yol(mp(serit([a[0], a[1] + 0.5], [a[0] + ax * L * 0.2, a[1] - L * 0.5], [a[0] + ax * L * 0.6, a[1] - L * 0.8], [a[0] + ax * L * 1.05, a[1] - L * 0.75], tt2 => 1.2 * sc * (1 - tt2 * 0.9), 5)), lash);
      }
    }
    if (e.islak) s += cizgi(mp(`M${P(O[0] - k * 3, O[1] + h * 0.6)} C${P(l1[0], l1[1] + 1)} ${P(l2[0], l2[1] + 1)} ${P(I[0] + k * 3, I[1] + 1)}`), '#e8f4ff', 1.3, 0.6);
    acikG += s;
    // kapalı göz: kapak derisi + kirpik hattı
    const alt = e.mutlu ? -h * 1.3 : h * 0.55;
    const kp = `M${pt(I)} C${P(I[0] + k * ew * 0.5, ey + alt)} ${P(O[0] - k * ew * 0.45, ey + alt - 0.5)} ${pt(O)}`;
    let ks = yol(mp(`M${pt(kivrim[0])} C${pt(kivrim[1])} ${pt(kivrim[2])} ${pt(kivrim[3])} L${pt(O)} C${P(O[0] - k * ew * 0.45, ey + alt - 0.5)} ${P(I[0] + k * ew * 0.5, ey + alt)} ${pt(I)} Z`), k < 0 ? t.ana : mix(t.ana, t.golge, 0.5));
    ks += cizgi(mp(kp), lash, (g.k ? 2.8 : 2.2) * sc);
    ks += cizgi(mp(`M${pt(kivrim[0])} C${pt(kivrim[1])} ${pt(kivrim[2])} ${pt(kivrim[3])}`), t.cizgi, 1.2 * sc, 0.5);
    if (kirpik && !e.mutlu) for (let i = 0; i < 3; i++) { const tt = 0.55 + i * 0.17, a = bz(I, [I[0] + k * ew * 0.5, ey + alt], [O[0] - k * ew * 0.45, ey + alt], O, tt); ks += cizgi(mp(`M${pt(a)} L${P(a[0] + k * (1.5 + i) * sc, a[1] + (3 + i * 0.6) * sc)}`), lash, 1.1 * sc); }
    kapali += ks;
  }
  return `<g class="k2-goz-acik">${acikG}</g><g class="k2-goz-kapali">${kapali}</g>`;
}

export function kaslar(c, g, p, t, e) {
  const { cx, ey, ex, ew, Hh, mp, sc } = g;
  const tip = p.kasTip || 'orta';
  const kalin = ((tip === 'kalin' ? 5.8 : tip === 'ince' ? 2.5 : tip === 'duz' ? 4.4 : 3.9) + (g.k ? 0 : 1.6)) * sc;
  const kavis = (tip === 'kavisli' ? 3.8 : tip === 'duz' ? -2.4 : 0.6) * sc;
  const renk = p.kasRenk || mix(p.sacRenk || '#2a1a14', '#0c0806', lum(p.sacRenk || '#000') > 0.6 ? 0.2 : 0.45);
  const [ki, kd, ku] = (e.kas || [0, 0, 0]).map(v => v * sc);
  const by = ey - Hh * (g.k ? 0.112 : 0.098) + (g.kasY || 0);
  let s = '';
  for (const k of [-1, 1]) {
    const ecx = cx + k * ex;
    const ka = (g.kasA || 0) * sc;   // + iç uç aşağı (sert bakış), - iç uç yukarı (yumuşak bakış)
    const Bi = [ecx - k * ew * 1.12, by + 1.5 * sc - ki - ku + ka], Bo = [ecx + k * ew * 1.32, by + 1 * sc - kd - ku * 0.7 - ka * 0.6];
    const c1 = [ecx - k * ew * 0.4, by - 5.5 * sc - kavis - ku - ki * 0.5], c2 = [ecx + k * ew * 0.6, by - 7 * sc - kavis - ku - kd * 0.6];
    const d = mp(serit(Bi, c1, c2, Bo, tt => kalin * (tt < 0.12 ? 0.75 + tt * 2 : 1 - Math.pow((tt - 0.12) / 0.88, 1.5) * 0.8), 14));
    s += yol(d, lg(c, 'kb' + k, g.F(Bi[0], 0)[0], 0, g.F(Bo[0], 0)[0], 0, [[0, mix(renk, p.ten || '#c08a62', 0.35)], [0.25, renk], [1, renk]]));
    // kıl dokusu: iç uçta dikey, sonra yatıklaşan kısa çizgiler
    let tel = '';
    for (let i = 0; i < 6; i++) { const tt = 0.05 + i * 0.13, a = bz(Bi, c1, c2, Bo, tt); tel += `M${P(...g.F(a[0] - k * 1 * sc, a[1] + kalin * 0.45))} L${P(...g.F(a[0] + k * (1.5 + tt * 3) * sc, a[1] - kalin * 0.5))} `; }
    s += cizgi(tel, mix(renk, '#000', 0.4), 0.9 * sc, 0.5);
    if (e.catik) s += cizgi(mp(`M${P(cx + k * 3.5 * sc, by - 2 * sc)} Q${P(cx + k * 5 * sc, by + 4 * sc)} ${P(cx + k * 4 * sc, by + 9 * sc)}`), t.derin, 1.4 * sc, 0.6);
    if (e.alin && ki > 4 * sc) s += cizgi(mp(`M${P(cx + k * 2, by - 14 * sc - ku)} Q${P(cx + k * ew * 0.6, by - 17 * sc - ku)} ${P(cx + k * ew * 1.2, by - 14 * sc - ku)}`), t.derin, 1.1, 0.3 * e.alin);
  }
  return s;
}

export function burun(c, g, p, t) {
  const { cx, ey, ny, Hh, mp, sc } = g;
  const tip = p.burunTip || 'duz';
  // biçime göre: genişlik, uç yüksekliği, köprü genişliği, kanat açıklığı, delik görünürlüğü
  const B = { duz: [0, 0, 0.42, 1, 1], kucuk: [-1.8, -1.8, 0.36, 0.85, 0.85], kemerli: [0.4, 1.4, 0.5, 1, 0.8], genis: [3.4, 0.6, 0.5, 1.4, 1.15], kalkik: [-0.6, -3, 0.38, 0.95, 1.5] }[tip] || [0, 0, 0.42, 1, 1];
  const nw = g.nw + B[0] * sc, uy = ny + B[1] * sc;
  const kok = ey - Hh * 0.04, bw = nw * B[2], kn = B[3];
  let s = '';
  // sağ yan yüzey: kökten kanada sert gölge (kemerli burunda köprüde çıkıntı)
  const kemer = tip === 'kemerli' ? 1.5 : 1;
  s += yol(mp(egri([[cx + bw * 0.4, kok], [cx + bw * 0.9, ey + Hh * 0.05], [cx + bw * 1.1 * kemer, (ey + uy) / 2 + Hh * 0.01], [cx + bw * 1.1, uy - Hh * 0.08], [cx + nw * 0.95 * kn, uy - Hh * 0.025], [cx + nw * 1.05 * kn, uy + 1], [cx + nw * 0.4, uy - 1], [cx + bw * 0.4, uy - Hh * 0.05], [cx + bw * 0.25, ey + Hh * 0.04]], true)), t.golge);
  if (tip === 'kemerli') {
    s += cizgi(mp(`M${P(cx + bw * 0.5, ey + Hh * 0.01)} Q${P(cx + bw * 1.9, (ey + uy) / 2)} ${P(cx + bw * 0.9, uy - Hh * 0.07)}`), t.cizgi, 1.4 * sc, 0.6);
    s += yol(mp(egri([[cx - bw * 0.1, (ey + uy) / 2 - Hh * 0.03], [cx + bw * 0.5, (ey + uy) / 2], [cx - bw * 0.1, (ey + uy) / 2 + Hh * 0.03]], true)), t.isik, 'opacity=".5"');
  }
  // sol yan: ince çizgi
  s += cizgi(mp(`M${P(cx - bw * 0.6, ey + Hh * 0.03)} C${P(cx - bw * 1.0, ey + Hh * 0.1)} ${P(cx - bw * 1.2, uy - Hh * 0.06)} ${P(cx - nw * 0.85, uy - Hh * 0.03)}`), t.golge, 1.2 * sc, 0.6);
  // köprü ışığı (sert, ince)
  s += yol(mp(serit([cx - bw * 0.2, ey + Hh * 0.02], [cx - bw * 0.3, ey + Hh * 0.08], [cx - bw * 0.3, uy - Hh * 0.08], [cx - bw * 0.1, uy - Hh * 0.04], tt => (0.6 + Math.sin(tt * Math.PI) * 1.4) * sc, 8)), t.isik, 'opacity=".7"');
  // uç altı: koyu taban, delikler
  s += yol(mp(`M${P(cx - nw * 0.9, uy - 1.5 * sc)} C${P(cx - nw * 0.5, uy + 2.5 * sc)} ${P(cx + nw * 0.5, uy + 2.5 * sc)} ${P(cx + nw * 0.95, uy - 1.5 * sc)} C${P(cx + nw * 0.5, uy + 0.5 * sc)} ${P(cx - nw * 0.5, uy + 0.5 * sc)} ${P(cx - nw * 0.9, uy - 1.5 * sc)} Z`), t.derin, 'opacity=".8"');
  const dh = B[4];
  for (const k of [-1, 1]) s += yol(mp(`M${P(cx + k * nw * 0.2, uy + 0.2 * sc)} C${P(cx + k * nw * 0.35, uy - 1.6 * sc * dh)} ${P(cx + k * nw * 0.7, uy - 1.4 * sc * dh)} ${P(cx + k * nw * 0.72, uy + 0.4 * sc)} C${P(cx + k * nw * 0.55, uy + 1.2 * sc * dh)} ${P(cx + k * nw * 0.3, uy + 1.2 * sc * dh)} ${P(cx + k * nw * 0.2, uy + 0.2 * sc)} Z`), '#1a0a0c', `opacity="${k < 0 ? 0.6 : 0.8}"`);
  // kanatlar
  for (const k of [-1, 1]) s += cizgi(mp(`M${P(cx + k * nw * 0.7, uy - Hh * 0.045 * kn)} C${P(cx + k * (nw * kn + 2 * sc), uy - Hh * 0.03 * kn)} ${P(cx + k * (nw * kn + 1.6 * sc), uy + 1.5 * sc)} ${P(cx + k * nw * 0.62, uy + 0.8 * sc)}`), t.cizgi, 1.6 * sc, k < 0 ? 0.6 : 0.85);
  // uç ışığı
  const q = g.F(cx - nw * 0.15, uy - Hh * 0.03, 0.08);
  s += `<ellipse cx="${r(q[0])}" cy="${r(q[1])}" rx="${r(nw * 0.32)}" ry="${r(nw * 0.24)}" fill="${t.isik}" opacity=".75"/>`;
  // dudak üstüne düşen gölge
  s += yol(mp(`M${P(cx - nw * 0.3, uy + 1.6 * sc)} C${P(cx + nw * 0.3, uy + 3.5 * sc)} ${P(cx + nw * 1.2, uy + 3 * sc)} ${P(cx + nw * 1.4, uy + 1 * sc)} C${P(cx + nw * 1.0, uy + 6 * sc)} ${P(cx + nw * 0.2, uy + 7 * sc)} ${P(cx - nw * 0.3, uy + 1.6 * sc)} Z`), t.golge, 'opacity=".55"');
  return s;
}

// Ağız. ac: açıklık (0 kapalı), A.c: köşe kalkması. Dudak rengi ten + ruj. Üst dudak gölgede, alt dudak ışıkta.
export function agiz(c, g, p, t, e, ac, ad) {
  const { cx, my, ny, mp, sc } = g, A = e.agiz || {};
  const dolgun = p.dudakTip === 'dolgun' ? 1.3 : p.dudakTip === 'ince' ? 0.72 : 1;
  const yasli = p.yas === 'yasli' ? 0.78 : 1;
  const mw = g.mw * (A.g || 1) * (ac > 0 && A.o ? 1.0 : 1) + (ac > 0 && !A.o ? 1 : 0);
  const cc = (A.c || 0) * sc;
  const ust = (g.k ? 4.6 : 3.4) * dolgun * yasli * sc, alt = (g.k ? 6.6 : 5.2) * dolgun * yasli * sc;
  const renk = p.ruj || (g.k ? mix(t.dudak, '#c8505e', 0.3) : mix(t.dudak, t.golge, 0.3)), renkU = mix(renk, '#2a0a10', 0.3), renkA = renk;
  const a = ac * sc;
  const L = [cx - mw, my - cc], R = [cx + mw, my - cc + (A.dalga ? 0.8 : 0)];
  const ortaU = my + cc * 0.3 - (A.o ? a * 0.45 : a * 0.18), ortaA = my + cc * 0.3 + a * (A.o ? 0.55 : 0.82);
  const ic1 = `M${pt(L)} C${P(cx - mw * 0.55, ortaU + 0.4)} ${P(cx - mw * 0.2, ortaU)} ${P(cx, ortaU)} C${P(cx + mw * 0.2, ortaU)} ${P(cx + mw * 0.55, ortaU + (A.dalga ? -1.2 : 0.4))} ${pt(R)}`;
  const ic2 = `C${P(cx + mw * 0.6, ortaA + (A.o ? -a * 0.1 : 0))} ${P(cx + mw * 0.25, ortaA)} ${P(cx, ortaA)} C${P(cx - mw * 0.25, ortaA)} ${P(cx - mw * 0.6, ortaA + (A.o ? -a * 0.1 : 0))} ${pt(L)}`;
  let s = '';
  // filtrum: iki ince sırt, solu ışıkta
  const fy = ny + 2.5 * sc, yU = ortaU - ust;
  s += yol(mp(`M${P(cx - 3.2 * sc, fy)} C${P(cx - 3.6 * sc, fy + 4 * sc)} ${P(cx - 4.2 * sc, yU - 2 * sc)} ${P(cx - 4.4 * sc, yU)} L${P(cx - 2.4 * sc, yU + 0.3)} C${P(cx - 2.4 * sc, yU - 3 * sc)} ${P(cx - 2 * sc, fy + 3 * sc)} ${P(cx - 1.8 * sc, fy)} Z`), t.isik, 'opacity=".55"');
  s += cizgi(mp(`M${P(cx + 3 * sc, fy + 1)} C${P(cx + 3.4 * sc, fy + 4 * sc)} ${P(cx + 4 * sc, yU - 2 * sc)} ${P(cx + 4.4 * sc, yU)}`), t.golge, 1.3 * sc, 0.7);
  // üst dudak (gölgede)
  s += yol(mp(`M${pt(L)} C${P(cx - mw * 0.7, yU + ust * 0.55 - cc * 0.2)} ${P(cx - mw * 0.42, yU - 0.4)} ${P(cx - mw * 0.18, yU - 0.5)} Q${P(cx, yU + 1.6 * sc)} ${P(cx + mw * 0.18, yU - 0.5)} C${P(cx + mw * 0.42, yU - 0.4)} ${P(cx + mw * 0.7, yU + ust * 0.55 - cc * 0.2)} ${pt(R)} ` +
    `C${P(cx + mw * 0.55, ortaU + 0.4)} ${P(cx + mw * 0.2, ortaU)} ${P(cx, ortaU)} C${P(cx - mw * 0.2, ortaU)} ${P(cx - mw * 0.55, ortaU + 0.4)} ${pt(L)} Z`), renkU, g.k || p.ruj ? '' : 'opacity=".8"');
  // alt dudak: taban, sağ yarısı gölgede, sert parlama
  const yA = ortaA + alt;
  const altYol = mp(`M${pt(R)} C${P(cx + mw * 0.6, ortaA)} ${P(cx + mw * 0.25, ortaA)} ${P(cx, ortaA)} C${P(cx - mw * 0.25, ortaA)} ${P(cx - mw * 0.6, ortaA)} ${pt(L)} C${P(cx - mw * 0.72, yA - alt * 0.2 - cc * 0.25)} ${P(cx - mw * 0.4, yA)} ${P(cx, yA)} C${P(cx + mw * 0.4, yA)} ${P(cx + mw * 0.72, yA - alt * 0.2 - cc * 0.25)} ${pt(R)} Z`);
  s += yol(altYol, renkA, g.k || p.ruj ? '' : 'opacity=".72"');
  s += yol(mp(`M${P(cx + mw * 0.15, ortaA + 0.5)} C${P(cx + mw * 0.5, ortaA + 0.5)} ${P(cx + mw * 0.75, ortaA + alt * 0.3)} ${pt(R)} C${P(cx + mw * 0.7, yA - alt * 0.15)} ${P(cx + mw * 0.4, yA)} ${P(cx + mw * 0.05, yA)} C${P(cx + mw * 0.3, yA - alt * 0.4)} ${P(cx + mw * 0.3, ortaA + alt * 0.4)} ${P(cx + mw * 0.15, ortaA + 0.5)} Z`), mix(renkA, '#2a0a10', 0.3), 'opacity=".6"');
  s += yol(mp(`M${P(cx - mw * 0.42, ortaA + alt * 0.3)} C${P(cx - mw * 0.25, ortaA + alt * 0.2)} ${P(cx - mw * 0.02, ortaA + alt * 0.22)} ${P(cx + mw * 0.06, ortaA + alt * 0.35)} C${P(cx - mw * 0.1, ortaA + alt * 0.58)} ${P(cx - mw * 0.32, ortaA + alt * 0.56)} ${P(cx - mw * 0.42, ortaA + alt * 0.3)} Z`), '#fff', `opacity="${g.k || p.ruj ? 0.4 : 0.2}"`);
  // alt dudağın altındaki sert gölge (çene çukuru)
  s += yol(mp(`M${P(cx - mw * 0.55, yA + 0.8 * sc)} C${P(cx - mw * 0.2, yA + 2.6 * sc)} ${P(cx + mw * 0.3, yA + 2.6 * sc)} ${P(cx + mw * 0.65, yA + 0.4 * sc)} C${P(cx + mw * 0.4, yA + 5.5 * sc)} ${P(cx - mw * 0.3, yA + 5.5 * sc)} ${P(cx - mw * 0.55, yA + 0.8 * sc)} Z`), t.golge, 'opacity=".55"');
  // ağız içi
  if (a > 0.9) {
    const icD = mp(ic1 + ' ' + ic2 + ' Z');
    const kid = klip(c, 'ai' + ad, icD);
    let ic = yol(icD, '#2a080c');
    const disH = A.o ? 0 : Math.min(a * 0.4, 4.6 * sc);
    ic += yol(mp(`M${P(cx - mw, ortaU - 3)} L${P(cx + mw, ortaU - 3)} L${P(cx + mw, ortaU + disH)} L${P(cx - mw, ortaU + disH)} Z`), '#ece4de');
    ic += yol(mp(`M${P(cx + mw * 0.1, ortaU - 3)} L${P(cx + mw, ortaU - 3)} L${P(cx + mw, ortaU + disH)} L${P(cx + mw * 0.1, ortaU + disH)} Z`), '#b8a8a4', 'opacity=".55"');
    if (a > 7 * sc) ic += yol(mp(`M${P(cx - mw * 0.55, ortaA + 1)} C${P(cx - mw * 0.4, ortaA - a * 0.45)} ${P(cx + mw * 0.4, ortaA - a * 0.45)} ${P(cx + mw * 0.55, ortaA + 1)} Z`), '#a03a48');
    s += `<g clip-path="${kid}">${ic}</g>`;
    s += cizgi(mp(ic1), '#1a0408', 1.2 * sc, 0.8);
  } else {
    s += cizgi(mp(ic1), mix(renk, '#120206', 0.75), (A.sik ? 1.9 : 1.5) * sc, 0.95);
  }
  // köşeler
  for (const k of [-1, 1]) {
    const q = k < 0 ? L : R;
    if (cc > 2 * sc) s += cizgi(mp(`M${P(q[0] + k * 0.5, q[1] + 0.5)} Q${P(q[0] + k * 2.5 * sc, q[1] - 0.5 * sc)} ${P(q[0] + k * 2.8 * sc, q[1] - 3.5 * sc)}`), t.cizgi, 1.1 * sc, 0.6);
    else if (cc < -1.5 * sc) s += cizgi(mp(`M${P(q[0] - k * 0.5, q[1] - 1)} Q${P(q[0] + k * 2 * sc, q[1] + 1 * sc)} ${P(q[0] + k * 2.5 * sc, q[1] + 3.5 * sc)}`), t.cizgi, 1, 0.45);
    else s += cizgi(mp(`M${P(q[0] - k * 1.5 * sc, q[1] - 0.3)} L${P(q[0] + k * 1.2 * sc, q[1] - 0.6 * sc)}`), t.cizgi, 1.3 * sc, 0.6);
  }
  return s;
}

// Sakal ve bıyık (yüzün üstünde, saçın altında). Kirli sakal: ten üstüne soğuk koyu ton + ince benek dokusu.
export function sakal(c, g, p, t) {
  const tip = p.sakal; if (!tip) return '';
  const { cx, cy, ey, hw, jw, jy, my, mw, ny, Hh, mp, sc } = g;
  const renk = p.sakalRenk || p.sacRenk || '#2a1a14', ko = mix(renk, '#000', 0.35), ac = mix(renk, '#fff', 0.18);
  const pid = c.id + 'skd';
  c.defs.push(`<pattern id="${pid}" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><circle cx="1" cy="1" r=".5" fill="${ko}"/><circle cx="1.8" cy="1.7" r=".4" fill="${ko}"/></pattern>`);
  let s = '';
  const alan = k2 => mp(`M${P(cx - hw * 0.97, ey + Hh * 0.04)} C${P(cx - hw * 0.96, ey + Hh * 0.2)} ${P(cx - hw * jw - 5, jy - 10)} ${P(cx - hw * jw - 1, jy + 2)} C${P(cx - hw * jw + 6, jy + 18 + k2)} ${P(cx - 20 * sc, cy + 3 + k2)} ${P(cx, cy + 5 + k2)} C${P(cx + 20 * sc, cy + 3 + k2)} ${P(cx + hw * jw - 6, jy + 18 + k2)} ${P(cx + hw * jw + 1, jy + 2)} C${P(cx + hw * jw + 5, jy - 10)} ${P(cx + hw * 0.96, ey + Hh * 0.2)} ${P(cx + hw * 0.97, ey + Hh * 0.04)} ` +
    `C${P(cx + hw * 0.86, ey + Hh * 0.16)} ${P(cx + hw * 0.66, ey + Hh * 0.24)} ${P(cx + mw + 7 * sc, my - 2 * sc)} C${P(cx + mw + 3 * sc, my + 9 * sc)} ${P(cx - mw - 3 * sc, my + 9 * sc)} ${P(cx - mw - 7 * sc, my - 2 * sc)} C${P(cx - hw * 0.66, ey + Hh * 0.24)} ${P(cx - hw * 0.86, ey + Hh * 0.16)} ${P(cx - hw * 0.97, ey + Hh * 0.04)} Z`);
  const biyikD = mp(`M${P(cx, ny + 3.5 * sc)} C${P(cx - 6 * sc, ny + 2.5 * sc)} ${P(cx - mw - 3 * sc, ny + 5 * sc)} ${P(cx - mw - 5 * sc, my + 2 * sc)} C${P(cx - mw - 5 * sc, my + 4 * sc)} ${P(cx - mw - 2 * sc, my + 3 * sc)} ${P(cx - mw + 1, my - 2 * sc)} C${P(cx - 8 * sc, my - 4.5 * sc)} ${P(cx - 3 * sc, my - 4.5 * sc)} ${P(cx, my - 5 * sc)} C${P(cx + 3 * sc, my - 4.5 * sc)} ${P(cx + 8 * sc, my - 4.5 * sc)} ${P(cx + mw - 1, my - 2 * sc)} C${P(cx + mw + 2 * sc, my + 3 * sc)} ${P(cx + mw + 5 * sc, my + 4 * sc)} ${P(cx + mw + 5 * sc, my + 2 * sc)} C${P(cx + mw + 3 * sc, ny + 5 * sc)} ${P(cx + 6 * sc, ny + 2.5 * sc)} ${P(cx, ny + 3.5 * sc)} Z`);
  if (tip === 'kirli') {
    const d = alan(0) + ' ' + biyikD;
    s += yol(d, mix(renk, '#2a3444', 0.4), 'opacity=".26"');
    s += yol(d, `url(#${pid})`, 'opacity=".3"');
    return s;
  }
  const golgeli = d => yol(d, lg(c, 'sak' + s.length, 0, ey, 0, cy + 10, [[0, ac], [0.4, renk], [1, ko]]), `stroke="${ko}" stroke-width="${r(1.4 * sc)}"`);
  if (tip === 'keci') s += golgeli(mp(`M${P(cx - mw - 1, my + 5 * sc)} C${P(cx - mw, cy - 4)} ${P(cx - 9 * sc, cy + 6 * sc)} ${P(cx, cy + 7 * sc)} C${P(cx + 9 * sc, cy + 6 * sc)} ${P(cx + mw, cy - 4)} ${P(cx + mw + 1, my + 5 * sc)} C${P(cx + 7 * sc, my + 10 * sc)} ${P(cx - 7 * sc, my + 10 * sc)} ${P(cx - mw - 1, my + 5 * sc)} Z`));
  else if (tip === 'sakal' || tip === 'biyiksakal') {
    const d = alan(5 * sc);
    s += golgeli(d);
    // sert ışık/gölge bantları ve kıl uçları
    s += `<g clip-path="${klip(c, 'skk', d)}">${yol(mp(egri([[cx + hw * 0.2, ey], [cx + hw * 0.5, jy], [cx + hw * 0.1, cy + 10], [cx + hw * 1.5, cy + 10, 1], [cx + hw * 1.5, ey, 1]], true)), ko, 'opacity=".55"')}${yol(d, `url(#${pid})`, 'opacity=".5"')}</g>`;
    let tel = ''; for (let i = 0; i < 14; i++) { const x = cx - hw * 0.75 + i * hw * 0.115, y = Math.abs(x - cx) < mw + 5 ? cy - 2 : jy + 4 - Math.abs(x - cx) * 0.12; tel += `M${P(...g.F(x, y))} L${P(...g.F(x + (x - cx) * 0.03, y + 6 * sc))} `; }
    s += cizgi(tel, ko, 1.1, 0.55);
  }
  s += yol(biyikD, lg(c, 'by', 0, ny + 3, 0, my + 3, [[0, ac], [1, ko]]), `stroke="${ko}" stroke-width="${r(1.2 * sc)}"`);
  s += yol(biyikD, `url(#${pid})`, 'opacity=".4"');
  return s;
}
