// Arayüz sesleri: satır tıkı, seçim / önemli karar, delil, güven değişimi, telefon mesajı, ödül, bölüm sonu.
// Hepsi kısa, yumuşak atak ve sönümlü; kodla üretilir. out: efekt yolu (ses.js küçük bir oda yankısı ekler).
import { osc, filtre, kazanc, zincir, vurus, surdur, gurultuAn, can, ped, piyano, arp, celesta, panla, mtof } from './sentez.js';

// Satır ilerleme: yuvarlak, çok kısa bir ahşap tıkı.
export function satirSesi(ctx, out, t) {
  const o = osc(ctx, 'sine', 1100, t, t + 0.08), g = kazanc(ctx, 0);
  o.frequency.setValueAtTime(1150, t); o.frequency.exponentialRampToValueAtTime(700, t + 0.035);
  zincir(o, g, out); vurus(g, t, 0.045, 0.002, 0.03);
  const ng = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + 0.04), filtre(ctx, 'bandpass', 2600, 2), ng, out); vurus(ng, t, 0.02, 0.001, 0.012);
}
// Seçim: iki notalı, yumuşak bir yükseliş (Mi -> Si). onemli: alttan sıcak bir akor ve çan parıltısı.
export function kararSesi(ctx, out, t, onemli = false) {
  piyano(ctx, out, t, 76, 0.5, 0.07); piyano(ctx, out, t + 0.08, 83, 0.8, 0.07);
  if (!onemli) { can(ctx, out, t + 0.08, 95, 0.7, 0.012); return; }
  for (const m of [52, 59, 64]) ped(ctx, out, t, m, 0.6, 0.02);
  piyano(ctx, out, t, 52, 1.4, 0.05);
  celesta(ctx, out, t + 0.16, 88, 1.4, 0.03); celesta(ctx, out, t + 0.24, 95, 1.6, 0.02);
}
// Delil bulundu: üç notalı yükselen celesta + hafif parıltı (kâğıt hışırtısı).
export function delilSesi(ctx, out, t) {
  [79, 84, 88].forEach((m, i) => celesta(ctx, out, t + i * 0.085, m, 1.3, 0.045 - i * 0.006));
  can(ctx, out, t + 0.26, 100, 1.2, 0.01);
  const g = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + 0.4, 'pembe'), filtre(ctx, 'bandpass', 4200, 0.9), g, panla(ctx, out, -0.3)); surdur(g, t, 0.012, 0.03, 0.12, 0.1);
}
// Güven / ilişki değişimi: yon > 0 sıcak büyük üçlü yükseliş; yon < 0 alçak, boğuk iniş.
export function guvenSesi(ctx, out, t, yon = 1) {
  if (yon > 0) {
    arp(ctx, out, t, 72, 1.2, 0.06); arp(ctx, out, t + 0.11, 76, 1.4, 0.06); arp(ctx, out, t + 0.22, 79, 1.6, 0.05);
    for (const m of [60, 67]) ped(ctx, out, t + 0.05, m, 0.7, 0.018);
  } else {
    const lp = filtre(ctx, 'lowpass', 900); lp.connect(out);
    piyano(ctx, lp, t, 64, 0.9, 0.07); piyano(ctx, lp, t + 0.16, 60, 1.4, 0.065);
    ped(ctx, lp, t + 0.1, 45, 0.9, 0.025);
  }
}
// Telefon: gelen mesaj "pıt-pıt" (iki yumuşak kabarcık), giden mesaj kısa bir "fış" + tık.
function kabarcik(ctx, out, t, f, v) {
  const o = osc(ctx, 'sine', f, t, t + 0.15), g = kazanc(ctx, 0);
  o.frequency.setValueAtTime(f * 0.8, t); o.frequency.exponentialRampToValueAtTime(f * 1.15, t + 0.05);
  zincir(o, g, out); vurus(g, t, v, 0.004, 0.08);
}
export function mesajGeldiSesi(ctx, out, t) {
  const h = panla(ctx, out, 0.25); kabarcik(ctx, h, t, mtof(84), 0.09); kabarcik(ctx, h, t + 0.09, mtof(91), 0.075);
}
export function mesajGittiSesi(ctx, out, t) {
  const g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 1200, 1.5), h = panla(ctx, out, 0.2);
  bp.frequency.setValueAtTime(900, t); bp.frequency.exponentialRampToValueAtTime(4500, t + 0.16);
  zincir(gurultuAn(ctx, t, t + 0.3, 'pembe'), bp, g, h); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.06, t + 0.1); g.gain.setTargetAtTime(0.0001, t + 0.12, 0.03);
  kabarcik(ctx, h, t + 0.13, mtof(88), 0.06);
}
// Ödül: yükselen arpej + parıltı. buyuk: düğümde ödül varsa biraz daha uzun.
export function odulSesi(ctx, out, t, buyuk = false) {
  const notalar = buyuk ? [72, 76, 79, 84, 88] : [72, 76, 79, 84];
  notalar.forEach((m, i) => { arp(ctx, out, t + i * 0.1, m, 1.4, 0.07); celesta(ctx, out, t + i * 0.1, m + 12, 1.2, 0.018); });
  const son = t + notalar.length * 0.1;
  for (const m of [48, 60, 64, 67]) ped(ctx, out, son, m, 1.2, 0.025);
}
// Bölüm sonu: yumuşak plagal + otantik kadans (Fa -> Sol -> Do), sonda çan ve yükselen celesta.
export function bolumSonuSesi(ctx, out, t) {
  [[[41, 57, 60, 65], 0], [[43, 59, 62, 67], 0.75], [[36, 55, 60, 64, 67], 1.5]].forEach(([akor, dt]) => {
    for (const m of akor) ped(ctx, out, t + dt, m, dt > 1 ? 2 : 0.65, 0.022);
    piyano(ctx, out, t + dt, akor[0], dt > 1 ? 3 : 0.9, 0.05);
  });
  piyano(ctx, out, t + 1.5, 72, 2.8, 0.06); piyano(ctx, out, t + 1.62, 76, 2.6, 0.045);
  can(ctx, out, t + 1.5, 84, 2.5, 0.015);
  [79, 84, 88, 91].forEach((m, i) => celesta(ctx, out, t + 1.9 + i * 0.12, m, 1.6, 0.02));
}
