// Not: tema için public/muzik/ altında gerçek kayıt varsa ses.js (kayit.js) onu çalar; buradaki sentez temalar yedektir.
// Müzik: her tür / ruh hâli için kodla üretilen, katmanlı ve döngüsü fark edilmeyen temalar.
// Bir tema: tempo, gam, bölümler (A/B akor dizileri, her akor bir ölçü), plan (bölüm sırası) ve her adımda
// çağrılan cal(c). Motor şunları sağlar:
//   - 4 ölçülük cümleler; her cümlede düzenleme seviyesi (1 sade .. 3 dolu) yavaşça değişir, ara ara "nefes" alır,
//   - cümle başına üretilen bir motif ve ölçüden ölçüye çeşitlemesi (tekrar + değişim; son ölçüde kadans),
//   - güçlü vuruşlarda akor seslerine oturan melodi, küçük zaman / şiddet oynamaları (insan eli),
//   - salınım (swing).
// Böylece akor dizisi aynı kalsa bile her geçiş farklı duyulur. Ses düzeyleri bilerek düşük: müzik konuşmanın arkasında kalmalı.
import {
  rnd, sec, piyano, epiyano, celesta, arp, yayli, ped, bas, kontrbas, pizz, ukulele, can, vibrafon, akordeon,
  davul, trampet, hihat, shaker, firca, kalp, bum, kabarma, drone, filtre, kazanc, zincir, gurultu, osc
} from './sentez.js';

const GAM = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], lidyen: [0, 2, 4, 6, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10] };
const pc = m => ((m % 12) + 12) % 12;
function diziKur(kok, gam, lo, hi) { const g = GAM[gam], l = []; for (let m = lo; m <= hi; m++) if (g.includes(pc(m - kok))) l.push(m); return l; }
const ust = a => a.slice(1);

// Melodi notası akorla yarım ton sürtüşüyorsa (ör. Sol – Sol#) akor sesine kaydır; güçlü vuruşta en yakın akor sesine otur.
function akoraOtur(m, akor, guclu) {
  const pcs = ust(akor).map(pc), p = pc(m);
  if (pcs.includes(p)) return m;
  for (const q of pcs) { const dd = ((q - p + 18) % 12) - 6; if (Math.abs(dd) === 1) return m + dd; }
  if (!guclu) return m;
  let en = m, ef = 99;
  for (const q of pcs) { const dd = ((q - p + 18) % 12) - 6; if (Math.abs(dd) < ef) { ef = Math.abs(dd); en = m + dd; } }
  return en;
}
// Motif: ölçü içindeki ritim + derece hareketi. yogun 0..1.
function motifUret(olcu, yogun) {
  const vurus = olcu === 16 ? [0, 2, 3, 4, 6, 8, 10, 11, 12, 14] : [0, 1, 2, 3, 4, 5, 6, 7];
  const adet = Math.max(2, Math.round(2 + yogun * (olcu === 16 ? 3 : 3) + rnd(-0.6, 0.6)));
  const secilen = new Set([Math.random() < 0.75 ? 0 : sec(vurus.slice(1, 3))]);
  while (secilen.size < adet) secilen.add(sec(vurus));
  const s = [...secilen].sort((a, b) => a - b);
  let d = 0;
  return s.map((x, i) => { if (i) d = Math.max(-4, Math.min(4, d + sec([-2, -1, -1, 1, 1, 2, 0, 3, -3]))); return { s: x, u: (s[i + 1] ?? olcu) - x, d }; });
}

// Tema çalıştırıcı: (ctx, out) => { kaynaklar, tick(t0, t1) }.
function temaCalistir(T, ctx, out) {
  let hedef = out;
  if (T.kazanc) { const g = kazanc(ctx, T.kazanc); g.connect(hedef); hedef = g; }
  if (T.renk) { const lp = filtre(ctx, 'lowpass', T.renk, 0.5); lp.connect(hedef); hedef = lp; }
  const kaynaklar = T.kur ? T.kur(ctx, hedef) : [];
  const olcu = T.olcu || 8, d = 60 / T.bpm / (olcu === 16 ? 4 : 2), bd = d * olcu;
  const olculer = (T.plan || ['A']).flatMap(l => T.bolum[l].map(a => ({ a, l })));
  const dizi = diziKur(T.kok, T.gam, T.mel[0], T.mel[1]);
  const st = {}, durum = { motif: null, seviye: T.ilkSeviye || 1, son: Math.round((T.mel[0] + T.mel[1]) / 2), mel: [], cumle: -1 };
  let n = null, i = 0;

  function olcuBasi(no) {
    const k = no % 4, cumle = Math.floor(no / 4);
    if (cumle !== durum.cumle) {
      durum.cumle = cumle;
      if (cumle > 0) durum.seviye = cumle % 7 === 6 ? 1 : Math.max(1, Math.min(3, durum.seviye + sec([-1, 0, 1, 1])));
      if (!durum.motif || Math.random() > 0.4) durum.motif = motifUret(olcu, (T.yogun ?? 0.5) * (0.6 + durum.seviye * 0.2));
    }
    const { a } = olculer[no % olculer.length];
    // Ölçünün melodisi: motif (+ çeşitleme), çıpa = önceki notaya en yakın akor sesi.
    let motif = durum.motif.map(x => ({ ...x }));
    if (k === 1 && Math.random() < 0.5 && motif.length > 2) motif.splice(1 + Math.floor(Math.random() * (motif.length - 1)), 1);
    if (k === 1 && Math.random() < 0.5) motif.forEach(x => { x.d += 1; });
    if (k === 3) { motif = motif.slice(0, Math.min(2, motif.length)); const son = motif[motif.length - 1]; son.u = olcu - son.s; }
    const akorNotalari = dizi.filter(m => ust(a).map(pc).includes(pc(m)));
    let cipa = akorNotalari.reduce((e, m) => (Math.abs(m - durum.son) < Math.abs(e - durum.son) ? m : e), akorNotalari[0] ?? durum.son);
    const ci = Math.max(0, dizi.indexOf(cipa));
    durum.mel = motif.map((x, j) => {
      let m = dizi[Math.max(0, Math.min(dizi.length - 1, ci + x.d))];
      const guclu = x.s === 0 || x.s === olcu / 2 || (k === 3 && j === motif.length - 1);
      m = akoraOtur(m, a, guclu);
      return { s: x.s, m, u: x.u };
    });
    if (durum.mel.length) durum.son = durum.mel[durum.mel.length - 1].m;
  }

  return { kaynaklar, tick(t0, t1) {
    if (n === null || n < t0 - 0.25) n = t0 + 0.06;
    while (n < t1) {
      const s = i % olcu, no = Math.floor(i / olcu);
      if (s === 0) olcuBasi(no);
      const o = olculer[no % olculer.length], so = olculer[(no + 1) % olculer.length];
      const t = n + (s % 2 ? (T.salinim || 0) * d : 0) + rnd(0, 0.008);
      T.cal({ ctx, out: hedef, t, s, no, k: no % 4, a: o.a, sonraki: so.a, l: o.l, seviye: durum.seviye, d, bd, mel: durum.mel.filter(x => x.s === s), st, olcu });
      i++; n += d;
    }
  } };
}

// ---- Tema aileleri ----

// Piyano + ped (menü, romantik, dram, şafak): kırık akor arpeji, ped, bas, motif melodisi; dolu yerde yaylılar.
function piyanoTema(o) {
  return { ...o, cal(c) {
    const u = ust(c.a), arpNota = [...u, u[0] + 12, u[1] + 12];
    if (c.s === 0) {
      for (const m of u) (o.padTip === 'yayli' ? yayli : ped)(c.ctx, c.out, c.t, m, c.bd * 0.95, o.padV, 0.35);
      if (o.basV) bas(c.ctx, c.out, c.t, c.a[0], c.bd * 0.9, o.basV);
      piyano(c.ctx, c.out, c.t, c.a[0] + 12, c.bd * 0.8, o.piyV * 0.9);
      if (c.seviye >= 3 && o.yayliUst) for (const m of u.slice(-2)) yayli(c.ctx, c.out, c.t + 0.05, m + 12, c.bd * 0.95, o.yayliUst, 0.5);
    }
    const desen = o.desen[(c.no + Math.floor(c.no / 4)) % o.desen.length];
    if (c.seviye >= 2 || c.s === 0 || c.s === c.olcu / 2) {
      const idx = desen[c.s]; if (idx != null && idx >= 0) piyano(c.ctx, c.out, c.t, arpNota[idx % arpNota.length], c.d * 3, o.piyV * (c.s % 4 === 0 ? 1 : 0.72) * rnd(0.85, 1.05));
    }
    if (c.seviye >= (o.melSeviye || 2)) for (const x of c.mel) piyano(c.ctx, c.out, c.t + 0.012, x.m, x.u * c.d * 1.3, o.melV * rnd(0.9, 1.05));
    if (o.parilti && c.s === 4 && c.k === 3 && Math.random() < 0.5) celesta(c.ctx, c.out, c.t, u[u.length - 1] + 24, 1.6, o.parilti);
  } };
}

// Arp + celesta (gizem, fantastik): yukarı-aşağı celesta arpejleri, alçak arp, ped, pedal bas.
function arpTema(o) {
  return { ...o, cal(c) {
    const u = ust(c.a), sira = [...u, ...u.map(m => m + 12), u[0] + 24];
    if (c.s === 0) {
      for (const m of u) ped(c.ctx, c.out, c.t, m, c.bd * 0.95, o.padV);
      bas(c.ctx, c.out, c.t, c.a[0], c.bd * 0.95, o.basV);
      if (c.no % 2 === 0) c.st.yon = Math.random() < 0.5 ? 1 : -1;
    }
    const yukari = [0, 1, 2, 3, 4, 5, 6, 7], j = c.st.yon === -1 ? 7 - yukari[c.s] : yukari[c.s];
    const yogun = c.seviye >= 2 ? 1 : c.s % 2 === 0;
    if (yogun) celesta(c.ctx, c.out, c.t, sira[j % sira.length] + 12, 1.3, o.celV * (c.s % 4 === 0 ? 1 : 0.7) * rnd(0.85, 1.05));
    if (c.seviye >= 2 && (c.s === 0 || c.s === 3 || c.s === 6)) arp(c.ctx, c.out, c.t, u[c.s / 3 % u.length] - 12 + (c.s === 6 ? 12 : 0), 1.6, o.arpV);
    if (c.seviye >= 3) for (const x of c.mel) can(c.ctx, c.out, c.t, x.m + 12, 2.2, o.melV);
  } };
}

export const TEMALAR = {
  // Menü: yumuşak ped, seyrek piyano, arada celesta parıltısı (Do majör).
  menu: piyanoTema({ kazanc: 1.4, bpm: 58, kok: 60, gam: 'major', mel: [67, 84], yanki: 0.55, yogun: 0.25, melSeviye: 2, ilkSeviye: 1,
    padV: 0.022, piyV: 0.04, melV: 0.05, basV: 0, parilti: 0.02,
    desen: [[0, null, 2, null, 1, null, 3, null], [0, null, 1, null, 2, null, null, 4]],
    bolum: { A: [[36, 55, 59, 64, 67], [33, 55, 59, 60, 64], [29, 53, 57, 60, 64], [31, 55, 59, 62, 64]], B: [[28, 55, 59, 62, 64], [29, 53, 57, 60, 64], [26, 53, 57, 60, 64], [31, 53, 55, 60, 62]] },
    plan: ['A', 'A', 'B', 'A'] }),
  // Romantik: piyano arpejleri + yumuşak ped + piyano melodisi; dolu yerde yaylılar (Fa majör).
  romantik: piyanoTema({ bpm: 70, kok: 65, gam: 'major', mel: [65, 81], yanki: 0.45, yogun: 0.45,
    padV: 0.016, piyV: 0.042, melV: 0.07, basV: 0.06, yayliUst: 0.012, parilti: 0.015,
    desen: [[0, 1, 2, 3, 4, 3, 2, 1], [0, 2, 1, 3, 2, 4, 3, 1], [0, null, 2, 1, 3, null, 2, 1]],
    bolum: { A: [[29, 57, 60, 65], [26, 57, 60, 65], [34, 57, 62, 65], [36, 55, 60, 64]], B: [[31, 58, 62, 65], [33, 55, 60, 64], [34, 57, 62, 65], [36, 58, 60, 64]] },
    plan: ['A', 'A', 'B', 'A'] }),
  // Dram: yaylı ped, ağır piyano arpeji ve melodi (La minör).
  dram: piyanoTema({ bpm: 64, kok: 57, gam: 'minor', mel: [64, 79], yanki: 0.5, yogun: 0.4, padTip: 'yayli',
    padV: 0.014, piyV: 0.04, melV: 0.065, basV: 0.07, yayliUst: 0.01,
    desen: [[0, 1, 2, 1, 3, 1, 2, 1], [0, 2, 3, 2, 1, 2, 3, 4]],
    bolum: { A: [[33, 57, 60, 64], [29, 57, 60, 65], [36, 55, 60, 64], [35, 55, 59, 62]], B: [[26, 57, 62, 65], [36, 57, 60, 64], [28, 57, 59, 64], [28, 56, 59, 64]] },
    plan: ['A', 'A', 'B', 'A'] }),
  // Şafak: umutlu, aydınlık (Re majör).
  safak: piyanoTema({ bpm: 62, kok: 62, gam: 'major', mel: [66, 83], yanki: 0.55, yogun: 0.35,
    padV: 0.018, piyV: 0.036, melV: 0.06, basV: 0.05, yayliUst: 0.012, parilti: 0.018,
    desen: [[0, null, 1, 2, 3, null, 2, 1], [0, 1, 2, 3, 4, 3, 2, 1]],
    bolum: { A: [[38, 57, 62, 66], [37, 57, 61, 64], [35, 57, 62, 66], [31, 57, 59, 62]], B: [[28, 55, 59, 62], [31, 55, 59, 62], [33, 57, 62, 64], [33, 57, 61, 64]] },
    plan: ['A', 'B'] }),
  // Gizem: celesta / arp arpejleri, ped, pedal bas (Re minör).
  gizem: arpTema({ bpm: 76, kok: 62, gam: 'minor', mel: [69, 86], yanki: 0.6, yogun: 0.3,
    padV: 0.012, basV: 0.06, celV: 0.035, arpV: 0.05, melV: 0.022,
    bolum: { A: [[38, 53, 57, 64], [34, 53, 57, 62], [31, 55, 58, 64], [33, 55, 57, 62]], B: [[34, 53, 57, 62], [33, 53, 57, 64], [31, 55, 58, 64], [33, 55, 61, 64]] },
    plan: ['A', 'A', 'B'] }),
  // Fantastik: aynı aile, aydınlık lidyen (Re).
  fantastik: arpTema({ bpm: 82, kok: 62, gam: 'lidyen', mel: [69, 88], yanki: 0.55, yogun: 0.4,
    padV: 0.013, basV: 0.06, celV: 0.035, arpV: 0.05, melV: 0.025,
    bolum: { A: [[38, 57, 62, 66], [38, 56, 59, 64], [35, 54, 59, 61], [31, 54, 59, 62]], B: [[28, 55, 59, 62], [33, 57, 61, 64], [30, 57, 61, 64], [31, 55, 59, 62]] },
    plan: ['A', 'A', 'B'] }),

  // Polisiye / noir: yürüyen kontrbas, fırça + ride, vibrafon akorları, swing (Re minör).
  polisiye: { bpm: 88, olcu: 8, salinim: 0.3, kok: 62, gam: 'minor', mel: [65, 81], yanki: 0.35, yogun: 0.45,
    bolum: { A: [[38, 53, 57, 60, 64], [38, 53, 57, 60, 64], [34, 53, 57, 62], [33, 55, 58, 61]], B: [[31, 53, 58, 62], [36, 52, 58, 62], [29, 52, 57, 60], [33, 55, 61, 64]] },
    plan: ['A', 'A', 'B', 'A'],
    cal(c) {
      if (c.s % 2 === 0) {
        const kok = c.a[0] < 36 ? c.a[0] + 12 : c.a[0], u = ust(c.a), sk = c.sonraki[0] < 36 ? c.sonraki[0] + 12 : c.sonraki[0];
        const yol = [kok, u.map(m => m - 24).find(m => m > kok) ?? kok + 7, kok + 7, sk + (Math.random() < 0.5 ? 1 : -1)];
        if (c.seviye >= 2 || c.s === 0 || c.s === 4) kontrbas(c.ctx, c.out, c.t, yol[c.s / 2], (c.s === 0 ? 0.2 : 0.15) * rnd(0.9, 1.05), c.d * 1.8);
      }
      if (c.s === 2 || c.s === 6) firca(c.ctx, c.out, c.t, 0.03);
      if (c.seviye >= 2) hihat(c.ctx, c.out, c.t, [0.012, 0.006, 0.016, 0.008][c.s % 4], c.s % 4 === 2);
      if (c.s === 0 && c.seviye >= 1) for (const m of ust(c.a)) vibrafon(c.ctx, c.out, c.t + rnd(0, 0.02), m + 12, c.bd * 0.6, 0.014);
      if (c.s === 5 && c.seviye >= 2 && Math.random() < 0.5) for (const m of ust(c.a).slice(1)) vibrafon(c.ctx, c.out, c.t, m + 12, 0.6, 0.01);
      if (c.seviye >= 3) for (const x of c.mel) vibrafon(c.ctx, c.out, c.t, x.m + 12, x.u * c.d * 1.4, 0.035);
      if (c.s === 0 && c.k === 0) davul(c.ctx, c.out, c.t, 0.06);
    } },

  // Mafya: tango — habanera bas, kesik bandoneon akorları, legato bandoneon melodisi, dolu yerde pizzicato (La minör).
  mafya: { bpm: 112, olcu: 8, kok: 57, gam: 'minor', mel: [64, 79], yanki: 0.3, yogun: 0.55,
    bolum: { A: [[45, 57, 60, 64], [45, 57, 60, 64], [40, 56, 59, 62], [40, 56, 59, 62]], B: [[38, 57, 62, 65], [45, 57, 60, 64], [38, 57, 62, 65], [40, 56, 59, 62]] },
    plan: ['A', 'A', 'B', 'A'],
    cal(c) {
      const h = { 0: 0, 3: 7, 4: 0, 6: 12 }[c.s];
      if (h !== undefined && (c.seviye >= 2 || c.s !== 6)) kontrbas(c.ctx, c.out, c.t, c.a[0] - 12 + h, 0.2, c.d * 1.2);
      if (c.s === 0 || c.s === 4 || (c.seviye >= 3 && c.s === 2)) for (const m of ust(c.a)) akordeon(c.ctx, c.out, c.t, m, c.d * 0.55, 0.011);
      if (c.seviye >= 2) for (const x of c.mel) akordeon(c.ctx, c.out, c.t, x.m, x.u * c.d * 0.92, 0.026);
      if (c.seviye >= 3 && (c.s === 1 || c.s === 5)) pizz(c.ctx, c.out, c.t, ust(c.a)[2] + 12, 0.05);
      if (c.s === 0 && c.k === 3) piyano(c.ctx, c.out, c.t, c.a[0] - 12, 1, 0.05);
    } },

  // Komedi: pizzicato bas, ukulele benzeri tel çırpması, shaker, oynak glockenspiel / pizzicato melodisi (Do majör).
  komedi: { kazanc: 2, bpm: 112, olcu: 8, salinim: 0.12, kok: 60, gam: 'major', mel: [67, 84], yanki: 0.25, yogun: 0.6,
    bolum: { A: [[36, 60, 64, 67], [33, 60, 64, 69], [38, 60, 65, 69], [31, 59, 62, 65]], B: [[29, 60, 65, 69], [28, 60, 64, 67], [38, 60, 62, 66], [31, 59, 62, 65]] },
    plan: ['A', 'A', 'B', 'A'],
    cal(c) {
      const k = c.a[0] < 36 ? c.a[0] + 12 : c.a[0];
      if (c.s === 0) pizz(c.ctx, c.out, c.t, k, 0.12);
      if (c.s === 4) pizz(c.ctx, c.out, c.t, k + 7, 0.1);
      if (c.s === 7 && c.seviye >= 3) pizz(c.ctx, c.out, c.t, c.sonraki[0] + (c.sonraki[0] < 36 ? 12 : 0) - 1, 0.07);
      const strum = (yon, v) => ust(c.a).forEach((m, j, l) => ukulele(c.ctx, c.out, c.t + (yon > 0 ? j : l.length - 1 - j) * 0.012, m, v, 0.35));
      if (c.s === 2 || c.s === 6) strum(1, 0.028);
      if (c.seviye >= 2 && c.s === 3) strum(-1, 0.016);
      if (c.seviye >= 2 && c.s % 2 === 1) shaker(c.ctx, c.out, c.t, 0.018);
      if (c.seviye >= 2) for (const x of c.mel) (Math.floor(c.no / 4) % 2 ? can(c.ctx, c.out, c.t, x.m + 12, 0.9, 0.022) : pizz(c.ctx, c.out, c.t, x.m, 0.075));
    } },

  // Lo-fi (gündelik): yumuşak davul, salınımlı hi-hat, elektrikli piyano akorları, yuvarlak bas, plak cızırtısı (Fa majör).
  lofi: lofiTema(false),
  // Sakin lo-fi (ev): davulsuz; elektrikli piyano, bas ve cızırtı.
  lofi_sakin: lofiTema(true),

  // Gerilim / korku: alçak drone, rüzgâr ıslığı, karanlık yaylı ped, seyrek uyumsuz tınılar, uzak vuruşlar, kabaran nefes.
  gerilim: { bpm: 60, olcu: 8, kok: 60, gam: 'minor', mel: [60, 84], yanki: 0.65, yogun: 0.2,
    bolum: { A: [[36, 48, 55, 63], [36, 49, 56, 63], [36, 48, 55, 63], [35, 47, 55, 62]] }, plan: ['A'],
    kur(ctx, out) {
      const k = drone(ctx, out, [65.41, 98.0], 0.035, 230, 0.05);
      const r = gurultu(ctx, 'pembe'), bp = filtre(ctx, 'bandpass', 1400, 9), rg = kazanc(ctx, 0.01), l = osc(ctx, 'sine', 0.05, ctx.currentTime), lg = kazanc(ctx, 500);
      zincir(l, lg, bp.frequency); zincir(r, bp, rg, out); k.push(r, l); return k;
    },
    cal(c) {
      if (c.s === 0 && c.no % 2 === 0) for (const m of ust(c.a)) yayli(c.ctx, c.out, c.t, m, c.bd * 1.9, 0.012, 0.1);
      if (Math.random() < 0.05 * c.seviye && c.s % 2 === 0) celesta(c.ctx, c.out, c.t, sec([72, 73, 78, 79, 84, 85]), 2.5, 0.022);
      if (c.seviye >= 2 && (c.s === 0 || c.s === 2)) kontrbas(c.ctx, c.out, c.t, 36, c.s === 0 ? 0.1 : 0.065, 0.5);
      if (c.seviye >= 3 && c.s === 0) kalp(c.ctx, c.out, c.t + c.d * 4, 0.05);
      if (c.s === 0 && c.k === 0 && c.no % 8 === 4 && Math.random() < 0.6) bum(c.ctx, c.out, c.t, 0.09);
      if (c.k === 3 && c.s === 2 && Math.random() < 0.35) kabarma(c.ctx, c.out, c.t, c.d * 5.5, 0.018);
    } }
};
TEMALAR.romkom = TEMALAR.komedi;   // eski ad

function lofiTema(sakin) {
  return { bpm: sakin ? 70 : 76, olcu: 16, salinim: 0.42, kok: 65, gam: 'major', mel: [67, 82], yanki: 0.3, yogun: 0.3, renk: 3600, ilkSeviye: 2,
    bolum: { A: [[31, 58, 62, 65, 69], [36, 58, 62, 64, 67], [29, 57, 60, 64, 67], [26, 53, 57, 60, 64]], B: [[34, 57, 60, 62, 65], [33, 55, 60, 64, 67], [31, 58, 62, 65, 69], [36, 58, 60, 65, 67]] },
    plan: ['A', 'A', 'B', 'A'],
    kur(ctx, out) { const s = gurultu(ctx, 'cizirti'), g = kazanc(ctx, sakin ? 0.025 : 0.035); zincir(s, filtre(ctx, 'highpass', 900), g, out); return [s]; },
    cal(c) {
      const u = ust(c.a);
      if (c.s === 0) u.forEach((m, j) => epiyano(c.ctx, c.out, c.t + j * 0.009, m, c.bd * (c.seviye >= 2 ? 0.55 : 0.9), 0.035 * rnd(0.9, 1.05)));
      if (c.seviye >= 2 && c.s === (c.no % 2 ? 10 : 7)) u.slice(1).forEach((m, j) => epiyano(c.ctx, c.out, c.t + j * 0.008, m, c.d * 4, 0.022));
      const k = c.a[0] < 33 ? c.a[0] + 12 : c.a[0];
      if (c.s === 0) bas(c.ctx, c.out, c.t, k, c.d * 7, 0.11);
      if (c.s === 10 && (c.seviye >= 2 || sakin)) bas(c.ctx, c.out, c.t, Math.random() < 0.6 ? k : k + 7, c.d * 3.5, 0.08);
      if (c.s === 14 && c.seviye >= 3) bas(c.ctx, c.out, c.t, c.sonraki[0] + (c.sonraki[0] < 33 ? 12 : 0) + sec([-1, 2]), c.d * 1.6, 0.06);
      if (c.seviye >= 3) for (const x of c.mel) epiyano(c.ctx, c.out, c.t, x.m + 12, x.u * c.d * 1.2, 0.028);
      if (sakin) return;
      if (c.s === 0 || c.s === 10 || (c.s === 7 && c.seviye >= 2)) davul(c.ctx, c.out, c.t, c.s === 7 ? 0.07 : 0.13);
      if (c.s === 4 || c.s === 12) trampet(c.ctx, c.out, c.t, 0.04);
      if (c.s === 15 && Math.random() < 0.25) trampet(c.ctx, c.out, c.t, 0.012);
      if (c.s % 2 === 0) hihat(c.ctx, c.out, c.t, (c.s % 4 === 0 ? 0.016 : 0.01) * rnd(0.7, 1.1), c.s === 14 && c.k === 3);
    } };
}

// Tema katmanı kurucusu: (ctx, out) => { kaynaklar, tick(t0, t1) }.
export function temaKur(ad) { const T = TEMALAR[ad]; return (ctx, out) => temaCalistir(T, ctx, out); }
export const temaYanki = ad => (TEMALAR[ad] && TEMALAR[ad].yanki) || 0.4;
