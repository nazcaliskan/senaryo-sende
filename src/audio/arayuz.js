// Arayüz sesleri: satır ilerleme tıkı, karar tonu, ödül melodisi, bölüm sonu kapanışı. Hepsi kodla üretilir.
import { osc, filtre, kazanc, zincir, vurus, beyaz, can, ped, piyano, arp } from './sentez.js';

// Yumuşak tık: kısa sinüs + süzülmüş gürültü çıtırtısı.
export function satirSesi(ctx, out, t) {
  const o = osc(ctx, 'sine', 1500, t, t + 0.08), g = kazanc(ctx, 0);
  o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.04);
  zincir(o, g, out); vurus(g, t, 0.12, 0.002, 0.03);
  const s = ctx.createBufferSource(), ng = kazanc(ctx, 0); s.buffer = beyaz(ctx);
  zincir(s, filtre(ctx, 'bandpass', 3000, 2), ng, out); vurus(ng, t, 0.07, 0.001, 0.015); s.start(t, Math.random()); s.stop(t + 0.05);
}
// Karar: iki notalı, belirgin ama yumuşak bir yükseliş (Mi -> Si).
export function kararSesi(ctx, out, t) {
  piyano(ctx, out, t, 76, 0.6, 0.12); piyano(ctx, out, t + 0.09, 83, 0.9, 0.12);
  can(ctx, out, t + 0.09, 95, 0.9, 0.025);
}
// Ödül: yükselen arpej + parıltı. buyuk: düğümde ödül varsa biraz daha uzun.
export function odulSesi(ctx, out, t, buyuk = false) {
  const notalar = buyuk ? [72, 76, 79, 84, 88] : [72, 76, 79, 84];
  notalar.forEach((m, i) => { arp(ctx, out, t + i * 0.1, m, 1.4, 0.12); can(ctx, out, t + i * 0.1, m + 12, 1.2, 0.025); });
  const son = t + notalar.length * 0.1;
  for (const m of [60, 64, 67]) ped(ctx, out, son, m, 1, 0.04);
}
// Bölüm sonu: yumuşak bir kapanış kadansı (Fa -> Sol -> Do).
export function bolumSonuSesi(ctx, out, t) {
  [[[53, 57, 60], 0], [[55, 59, 62], 0.7], [[48, 55, 60, 64], 1.4]].forEach(([akor, dt]) => {
    for (const m of akor) ped(ctx, out, t + dt, m, dt > 1 ? 1.6 : 0.6, 0.035);
  });
  piyano(ctx, out, t + 1.4, 72, 2.5, 0.08);
}
