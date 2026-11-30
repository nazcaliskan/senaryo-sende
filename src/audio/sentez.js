// Sentez yardımcıları: gürültü tamponları, zarflar, yankı ve küçük "çalgılar".
// Bütün fonksiyonlar (ctx, out, ...) alır; hem gerçek AudioContext hem OfflineAudioContext ile çalışır.

export const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
export const rnd = (a, b) => a + Math.random() * (b - a);
export const sec = l => l[Math.floor(Math.random() * l.length)];

// Bağlama göre bir kez üretilen tamponlar (beyaz ve kahverengi gürültü, yankı tepkisi).
const onbellek = new WeakMap();
function tampon(ctx) {
  let c = onbellek.get(ctx);
  if (!c) { c = {}; onbellek.set(ctx, c); }
  return c;
}
export function beyaz(ctx) {
  const c = tampon(ctx);
  if (!c.beyaz) {
    const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    c.beyaz = b;
  }
  return c.beyaz;
}
// Kahverengi gürültü: alçak frekanslı uğultu (dalga, şehir, oda tonu) için.
export function kahve(ctx) {
  const c = tampon(ctx);
  if (!c.kahve) {
    const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let son = 0;
    for (let i = 0; i < n; i++) { son = (son + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = son * 3.5; }
    // Döngü dikişi duyulmasın diye uçları yumuşat.
    const k = Math.floor(ctx.sampleRate * 0.05);
    for (let i = 0; i < k; i++) { const a = i / k; d[i] *= a; d[n - 1 - i] *= a; }
    c.kahve = b;
  }
  return c.kahve;
}
// Oda yankısı: üstel sönen stereo gürültüden üretilen tepki.
export function yanki(ctx, sure = 2) {
  const c = tampon(ctx), key = 'yanki' + sure;
  if (!c[key]) {
    const n = Math.floor(ctx.sampleRate * sure), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
    c[key] = b;
  }
  const v = ctx.createConvolver(); v.buffer = c[key]; return v;
}

// Sürekli (döngülü) gürültü kaynağı. Katman durunca kaynaklarla birlikte durdurulur.
export function gurultu(ctx, tur = 'beyaz') {
  const s = ctx.createBufferSource(); s.buffer = tur === 'kahve' ? kahve(ctx) : beyaz(ctx); s.loop = true;
  s.start(ctx.currentTime, Math.random() * 1.5); return s;
}
export function filtre(ctx, type, freq, Q = 0.7) { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = Q; return f; }
export function kazanc(ctx, v = 1) { const g = ctx.createGain(); g.gain.value = v; return g; }
export function zincir(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; }
export function osc(ctx, type, f, t, bitis, det = 0) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.start(t); if (bitis) o.stop(bitis); return o; }

// Vurmalı zarf: hızlı atak, üstel sönüm.
export function vurus(g, t, tepe, atak, sonum) {
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(tepe, t + atak);
  g.gain.setTargetAtTime(0.0001, t + atak, sonum / 4);
}
// Sürdürülen zarf: atak, sürme, bırakma.
export function surdur(g, t, tepe, atak, sure, birak) {
  const s = t + Math.max(atak, sure);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(tepe, t + atak);
  g.gain.setValueAtTime(tepe, s); g.gain.linearRampToValueAtTime(0.0001, s + birak);
}

// ---- Çalgılar: (ctx, out, t, nota (midi), süre, şiddet) ----

// Piyano benzeri: üçgen + oktav sinüs, kararan alçak geçiren süzgeç.
export function piyano(ctx, out, t, m, sure = 1.5, v = 0.3) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 3000), bg = kazanc(ctx, 0.25);
  lp.frequency.setValueAtTime(3200, t); lp.frequency.setTargetAtTime(900, t, 0.3);
  osc(ctx, 'triangle', f, t, t + sure + 0.5).connect(lp); osc(ctx, 'sine', f * 2, t, t + sure + 0.5).connect(bg); bg.connect(lp);
  zincir(lp, g, out); vurus(g, t, v, 0.006, sure);
}
// Yaylı ped: iki ayrık testere dişi, yavaş atak.
export function yayli(ctx, out, t, m, sure = 3, v = 0.08) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 1100);
  for (const d of [-7, 7]) osc(ctx, 'sawtooth', f, t, t + sure + 1.2, d).connect(lp);
  zincir(lp, g, out); surdur(g, t, v, Math.min(0.8, sure / 2), sure, 1);
}
// Yumuşak ped (menü, kapanış): sinüs + oktav üçgen.
export function ped(ctx, out, t, m, sure = 3, v = 0.07) {
  const f = mtof(m), g = kazanc(ctx, 0), tg = kazanc(ctx, 0.3);
  osc(ctx, 'sine', f, t, t + sure + 1.6).connect(g); osc(ctx, 'triangle', f * 2, t, t + sure + 1.6, 4).connect(tg); tg.connect(g);
  g.connect(out); surdur(g, t, v, Math.min(1.2, sure / 2), sure, 1.5);
}
export function bas(ctx, out, t, m, sure = 0.5, v = 0.3) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 500);
  osc(ctx, 'triangle', f, t, t + sure + 0.3).connect(lp); osc(ctx, 'sine', f, t, t + sure + 0.3).connect(lp);
  zincir(lp, g, out); vurus(g, t, v, 0.01, sure);
}
export function hihat(ctx, out, t, v = 0.05, uzun = false) {
  const s = ctx.createBufferSource(), g = kazanc(ctx, 0), hp = filtre(ctx, 'highpass', 7000); s.buffer = beyaz(ctx);
  zincir(s, hp, g, out); vurus(g, t, v, 0.002, uzun ? 0.25 : 0.06); s.start(t, Math.random()); s.stop(t + 0.4);
}
export function davul(ctx, out, t, v = 0.25) {
  const o = osc(ctx, 'sine', 110, t, t + 0.5), g = kazanc(ctx, 0);
  o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
  zincir(o, g, out); vurus(g, t, v, 0.004, 0.35);
}
// Fırça trampet: bant geçiren gürültü.
export function firca(ctx, out, t, v = 0.04) {
  const s = ctx.createBufferSource(), g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 2500, 0.8); s.buffer = beyaz(ctx);
  zincir(s, bp, g, out); vurus(g, t, v, 0.005, 0.18); s.start(t, Math.random()); s.stop(t + 0.4);
}
// Çan: uyumsuz kısmi tonlar, uzun sönüm.
export function can(ctx, out, t, m, sure = 2.5, v = 0.12) {
  const f = mtof(m);
  for (const [r, a, d] of [[1, 1, 1], [2, 0.45, 0.7], [2.76, 0.3, 0.5], [5.4, 0.15, 0.3]]) {
    if (f * r > ctx.sampleRate * 0.45) continue;   // Nyquist sınırının üstündeki kısmi tonları atla
    const g = kazanc(ctx, 0); osc(ctx, 'sine', f * r, t, t + sure + 0.2).connect(g); g.connect(out); vurus(g, t, v * a, 0.003, sure * d);
  }
}
// Arp / harp: kısa üçgen çekme.
export function arp(ctx, out, t, m, sure = 1.2, v = 0.12) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 2800);
  osc(ctx, 'triangle', f, t, t + sure + 0.2).connect(lp); zincir(lp, g, out); vurus(g, t, v, 0.004, sure);
}
// Akordeon: ayrık testere dişleri + titreşim (vibrato) + alt oktav kare dalga.
export function akordeon(ctx, out, t, m, sure = 0.4, v = 0.06) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 1900), bit = t + sure + 0.2, lg = kazanc(ctx, 6), sg = kazanc(ctx, 0.25);
  osc(ctx, 'sine', 5.5, t, bit).connect(lg);
  for (const d of [-9, 9]) { const o = osc(ctx, 'sawtooth', f, t, bit, d); lg.connect(o.detune); o.connect(lp); }
  osc(ctx, 'square', f / 2, t, bit).connect(sg); sg.connect(lp);
  zincir(lp, g, out); surdur(g, t, v, 0.03, sure, 0.08);
}
// Pizzicato: çok kısa, yumuşak çekme.
export function pizz(ctx, out, t, m, v = 0.14) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 2000);
  osc(ctx, 'triangle', f, t, t + 0.5).connect(lp); osc(ctx, 'sine', f, t, t + 0.5).connect(lp);
  zincir(lp, g, out); vurus(g, t, v, 0.003, 0.28);
}
// Vibrafon: sinüs + hafif tremolo.
export function vibrafon(ctx, out, t, m, sure = 1.6, v = 0.08) {
  const f = mtof(m), g = kazanc(ctx, 0), tr = kazanc(ctx, 1), lg = kazanc(ctx, 0.3), h = kazanc(ctx, 0.12), bit = t + sure + 0.3;
  osc(ctx, 'sine', 4.5, t, bit).connect(lg); lg.connect(tr.gain);
  osc(ctx, 'sine', f, t, bit).connect(tr); osc(ctx, 'sine', f * 4, t, bit).connect(h); h.connect(tr);
  zincir(tr, g, out); vurus(g, t, v, 0.004, sure);
}
// Kalp atışı (lub-dub): gerilim katmanı için.
export function kalp(ctx, out, t, v = 0.2) {
  for (const [dt, a] of [[0, 1], [0.22, 0.7]]) {
    const o = osc(ctx, 'sine', 60, t + dt, t + dt + 0.4), g = kazanc(ctx, 0);
    o.frequency.setValueAtTime(70, t + dt); o.frequency.exponentialRampToValueAtTime(38, t + dt + 0.15);
    zincir(o, g, out); vurus(g, t + dt, v * a, 0.008, 0.25);
  }
}
