// Müzik temaları: her tür için kısa, döngüye giren, kodla üretilen bir tema ve gergin sahneler için gerilim katmanı.
// Tema: adım süresi (saniye), ölçüdeki adım sayısı, akor dizisi ([bas, ...üst sesler]) ve her adımda çağrılan cal().
// Ses düzeyleri bilerek düşük: müzik konuşmanın (metnin) arkasında kalmalı.
import { piyano, yayli, ped, bas, hihat, davul, firca, can, arp, akordeon, pizz, vibrafon, kalp, osc, filtre, kazanc, zincir, gurultu } from './sentez.js';

// Ölçüye göre melodi: liste[ölçü] = [[adım, nota, (süre adım)], ...]
const melodi = (liste, c, f) => { for (const [s, m, u] of liste[c.b % liste.length]) if (s === c.s) f(m, u || 2); };
const ust = a => a.slice(1);

// Sürekli bir drone: iki ayrık testere dişi, yavaşça gezinen alçak geçiren süzgeç.
function drone(ctx, out, notalar, v, kesim = 240) {
  const lp = filtre(ctx, 'lowpass', kesim, 2), g = kazanc(ctx, v), lfo = osc(ctx, 'sine', 0.07, ctx.currentTime), lg = kazanc(ctx, kesim * 0.5);
  lfo.connect(lg); lg.connect(lp.frequency);
  const k = [lfo];
  for (const f of notalar) for (const d of [-6, 6]) { const o = osc(ctx, 'sawtooth', f, ctx.currentTime, 0, d); o.connect(lp); k.push(o); }
  zincir(lp, g, out); return k;
}

export const TEMALAR = {
  // Menü: yumuşak ped + seyrek piyano.
  menu: { adim: 0.5, olcu: 8,
    akor: [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]],
    cal(c) {
      if (c.s === 0) for (const m of c.a) ped(c.ctx, c.out, c.t, m + 12, 3.6, 0.022);
      melodi([[[0, 76], [3, 79]], [[0, 72], [5, 76]], [[0, 77], [4, 76]], [[0, 74], [6, 71]]], c, m => piyano(c.ctx, c.out, c.t, m, 2.2, 0.05));
    } },
  // Dram: yaylı ped, piyano arpeji ve ağır bir melodi (La minör).
  dram: { adim: 60 / 72 / 2, olcu: 8,
    akor: [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [40, 56, 59, 64]],
    cal(c) {
      if (c.s === 0) { for (const m of ust(c.a)) yayli(c.ctx, c.out, c.t, m, c.d * 7.6, 0.022); bas(c.ctx, c.out, c.t, c.a[0], 2.5, 0.1); }
      const u = ust(c.a); piyano(c.ctx, c.out, c.t, u[[0, 1, 2, 1, 0, 1, 2, 1][c.s]] + 12, 1.2, 0.045);
      melodi([[[0, 76], [4, 74], [6, 72]], [[0, 72], [4, 69]], [[0, 67], [3, 72], [4, 76]], [[0, 71], [4, 68]]], c, m => piyano(c.ctx, c.out, c.t, m, 2, 0.07));
    } },
  // Polisiye: düşük bas, hi-hat, fırça trampet, vibrafon (Re minör).
  polisiye: { adim: 60 / 92 / 2, olcu: 8,
    akor: [[38, 62, 65, 69], [38, 62, 65, 69], [34, 62, 65, 70], [33, 61, 64, 69]],
    cal(c) {
      if (c.s === 0 || c.s === 3 || c.s === 5) bas(c.ctx, c.out, c.t, c.a[0] + (c.s === 5 ? 7 : 0), 0.35, 0.2);
      hihat(c.ctx, c.out, c.t, c.s % 2 ? 0.03 : 0.016);
      if (c.s === 0) davul(c.ctx, c.out, c.t, 0.12);
      if (c.s === 4) firca(c.ctx, c.out, c.t, 0.035);
      if (c.s === 2 && c.b % 2 === 0) for (const m of ust(c.a)) vibrafon(c.ctx, c.out, c.t, m, 1, 0.02);
      melodi([[[6, 74]], [[0, 77], [2, 76], [4, 74]], [[1, 70], [4, 69]], [[0, 73], [6, 69]]], c, m => vibrafon(c.ctx, c.out, c.t, m + 12, 1.4, 0.04));
    } },
  // Fantastik: arp çekmeleri, çan melodisi, yumuşak ped (Re lidyen).
  fantastik: { adim: 60 / 84 / 2, olcu: 8,
    akor: [[38, 62, 66, 69], [38, 64, 68, 71], [35, 62, 66, 71], [31, 62, 67, 71]],
    cal(c) {
      const u = ust(c.a), dizi = [...u, ...u.map(m => m + 12)];
      if (c.s === 0) { for (const m of u) ped(c.ctx, c.out, c.t, m, c.d * 7.5, 0.016); bas(c.ctx, c.out, c.t, c.a[0], 2.4, 0.08); }
      arp(c.ctx, c.out, c.t, dizi[[0, 1, 2, 3, 4, 5, 4, 3][c.s]], 1, 0.045);
      melodi([[[0, 86], [4, 85]], [[0, 88], [4, 83]], [[0, 86], [4, 90]], [[0, 83], [6, 81]]], c, m => can(c.ctx, c.out, c.t, m, 2.2, 0.03));
    } },
  // Mafya: tango; habanera bas, kesik akordeon akorları, akordeon melodisi (La minör).
  mafya: { adim: 0.125, olcu: 8,
    akor: [[45, 57, 60, 64], [45, 57, 60, 64], [40, 56, 59, 62], [40, 56, 59, 62], [45, 57, 60, 64], [45, 57, 60, 64], [38, 57, 62, 65], [40, 56, 59, 62]],
    cal(c) {
      const h = { 0: 0, 3: 7, 4: 0, 6: 12 }[c.s];
      if (h !== undefined) bas(c.ctx, c.out, c.t, c.a[0] - 12 + h, 0.2, 0.2);
      if (c.s === 0 || c.s === 4) for (const m of ust(c.a)) akordeon(c.ctx, c.out, c.t, m, 0.09, 0.014);
      melodi([[[0, 76, 3], [3, 77, 1], [4, 76, 4]], [[0, 72, 2], [2, 71, 2], [4, 69, 4]], [[0, 71, 3], [3, 72, 1], [4, 74, 4]], [[0, 77, 2], [2, 76, 2], [4, 74, 4]],
        [[0, 76, 6], [6, 74, 2]], [[0, 72, 4], [4, 76, 4]], [[0, 77, 3], [3, 76, 1], [4, 74, 4]], [[0, 71, 4], [4, 68, 2], [6, 71, 2]]],
      c, (m, u) => akordeon(c.ctx, c.out, c.t, m, u * c.d * 0.9, 0.03));
    } },
  // Romantik komedi: hafif pizzicato, oynak melodi, arada bir çan (Do majör).
  romkom: { adim: 60 / 112 / 2, olcu: 8,
    akor: [[36, 60, 64, 67], [33, 60, 64, 69], [29, 60, 65, 69], [31, 59, 62, 67]],
    cal(c) {
      if (c.s === 0 || c.s === 4) pizz(c.ctx, c.out, c.t, c.a[0] + 12, 0.13);
      if (c.s === 2 || c.s === 6) for (const m of ust(c.a).slice(0, 2)) pizz(c.ctx, c.out, c.t, m, 0.05);
      melodi([[[0, 72], [1, 74], [2, 76], [4, 79], [6, 76]], [[0, 76], [2, 74], [3, 72], [4, 69], [6, 72]], [[0, 77], [2, 76], [4, 74], [6, 72]], [[0, 71], [2, 74], [4, 79], [5, 77], [6, 74]]],
        c, m => pizz(c.ctx, c.out, c.t, m, 0.09));
      if (c.s === 0 && c.b === 0) can(c.ctx, c.out, c.t, 96, 1.5, 0.02);
    } },
  // Gerilim: alçak drone (tritonlu), seyrek uyumsuz piyano, saat gibi tıkırtı.
  gerilim: { adim: 0.5, olcu: 8,
    akor: [[36], [36]],
    surekli: (ctx, out) => drone(ctx, out, [65.4, 92.5], 0.05, 260),
    cal(c) {
      if (c.s % 2 === 0) hihat(c.ctx, c.out, c.t, 0.012);
      if (c.s === 0 && c.b === 0) piyano(c.ctx, c.out, c.t, 84, 3, 0.03);
      if (c.s === 4 && c.b === 1) piyano(c.ctx, c.out, c.t, 85, 3, 0.025);
      if (c.s === 6 && c.b === 1) bas(c.ctx, c.out, c.t, 30, 2, 0.12);
    } }
};

// Tema katmanı kurucusu: (ctx, out) => { kaynaklar, tick(t0, t1) }. tick, [t0, t1) aralığındaki adımları zamanlar.
export function temaKur(ad) {
  const T = TEMALAR[ad];
  return (ctx, out) => {
    const kaynaklar = T.surekli ? T.surekli(ctx, out) : [];
    let n = null, i = 0;
    return { kaynaklar, tick(t0, t1) {
      if (n === null || n < t0 - 0.25) n = t0 + 0.05;
      while (n < t1) {
        const b = Math.floor(i / T.olcu) % T.akor.length;
        T.cal({ ctx, out, t: n, s: i % T.olcu, b, a: T.akor[b], d: T.adim });
        i++; n += T.adim;
      }
    } };
  };
}

// Gerilim katmanı: düşük drone + kalp atışı. Düzeyi ses.js'te ruh hâline göre açılıp kısılır.
export function gerilimKur(ctx, out) {
  const kaynaklar = drone(ctx, out, [55, 58.3], 0.045, 200);
  const hava = gurultu(ctx, 'kahve'), hg = kazanc(ctx, 0.02), lp = filtre(ctx, 'lowpass', 120);
  zincir(hava, lp, hg, out); kaynaklar.push(hava);
  let n = null;
  return { kaynaklar, tick(t0, t1) {
    if (n === null || n < t0 - 0.25) n = t0 + 0.1;
    while (n < t1) { kalp(ctx, out, n, 0.16); n += 1.05; }
  } };
}
