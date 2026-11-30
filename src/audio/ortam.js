// Mekân sesleri: her mekân için sürekli bir taban (uğultu, dalga, oda tonu) ve rastgele aralıklı olaylar
// (martı, damla, monitör, araba, kuş, saat, bardak). Hepsi kodla üretilir.
// Kurucu: (ctx, out) => { kaynaklar, tick(t0, t1) }.
import { rnd, sec, osc, filtre, kazanc, zincir, gurultu, beyaz, vurus, surdur, yanki } from './sentez.js';

// Martı kayıtları için yer (public/audio/ altındaki dosya adları). Liste boşsa ya da dosya yüklenemezse martı sentezlenir.
// Lisansı temiz bir CC0 kayıt bulunana kadar boş (bkz. ASSETS.md).
export const MARTI_DOSYALARI = [];
export const martilar = [];

// Rastgele aralıklı olay: ilk olay kısa bir beklemeyle, sonrakiler [min, max] saniye arayla.
function olay(min, max, f) {
  let n = null;
  return (t0, t1) => {
    if (n === null || n < t0 - 0.25) n = t0 + rnd(0.2, min * 0.5);
    while (n < t1) { f(n); n += rnd(min, max); }
  };
}
// Sürekli taban: gürültü -> süzgeç -> kazanç -> out.
function taban(ctx, out, tur, tip, frek, v, Q) {
  const s = gurultu(ctx, tur), g = kazanc(ctx, v); zincir(s, filtre(ctx, tip, frek, Q), g, out); return { s, g };
}
// Yavaş genlik dalgalanması (LFO) ekler.
function dalgalan(ctx, param, hiz, derinlik) { const l = osc(ctx, 'sine', hiz, ctx.currentTime), g = kazanc(ctx, derinlik); l.connect(g); g.connect(param); return l; }
function panla(ctx, out, p) { if (!ctx.createStereoPanner) return out; const pn = ctx.createStereoPanner(); pn.pan.value = p; pn.connect(out); return pn; }

function martiSentez(ctx, out, t) {
  const k = 2 + Math.floor(Math.random() * 3);
  for (let j = 0; j < k; j++) {
    const s = t + j * rnd(0.28, 0.4), d = rnd(0.18, 0.3), o = osc(ctx, 'sawtooth', 1200, s, s + d + 0.05), g = kazanc(ctx, 0);
    o.frequency.setValueAtTime(rnd(1100, 1300), s); o.frequency.linearRampToValueAtTime(rnd(1700, 2000), s + d * 0.3); o.frequency.linearRampToValueAtTime(rnd(1000, 1200), s + d);
    zincir(o, filtre(ctx, 'bandpass', 2200, 3), g, out); surdur(g, s, 0.05, 0.02, d * 0.7, d * 0.3);
  }
}
function marti(ctx, out, t) {
  const hedef = panla(ctx, out, rnd(-0.7, 0.7));
  if (!martilar.length) { martiSentez(ctx, hedef, t); return; }
  const s = ctx.createBufferSource(), g = kazanc(ctx, rnd(0.12, 0.22)); s.buffer = sec(martilar);
  s.playbackRate.value = rnd(0.93, 1.07); zincir(s, filtre(ctx, 'lowpass', 5000), g, hedef); s.start(t);
}

export const MEKANLAR = {
  // İskele: dalga (taban + kabaran dalgalar) ve martı.
  iskele(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 500, 0.22), s = gurultu(ctx), lp = filtre(ctx, 'lowpass', 500), g = kazanc(ctx, 0);
    zincir(s, lp, g, out);
    const dalga = olay(4, 7, t => {
      const yuk = rnd(1.4, 2.2);
      g.gain.setTargetAtTime(rnd(0.06, 0.1), t, yuk / 3); g.gain.setTargetAtTime(0.0001, t + yuk, 0.9);
      lp.frequency.setTargetAtTime(1300, t, yuk / 3); lp.frequency.setTargetAtTime(450, t + yuk, 1);
    });
    const kus = olay(5, 13, t => marti(ctx, out, t));
    return { kaynaklar: [a.s, s], tick(t0, t1) { dalga(t0, t1); kus(t0, t1); } };
  },
  // Mahzen: yankılı su damlası ve çok düşük oda tonu.
  mahzen(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 150, 0.12), v = yanki(ctx, 2.4), vg = kazanc(ctx, 0.45), kuru = kazanc(ctx, 0.5);
    zincir(v, vg, out); kuru.connect(out);
    const damla = olay(0.9, 2.8, t => {
      const f0 = rnd(650, 1100), o = osc(ctx, 'sine', f0, t, t + 0.25), g = kazanc(ctx, 0);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * rnd(1.8, 2.4), t + 0.05);
      o.connect(g); g.connect(kuru); g.connect(v); vurus(g, t, rnd(0.1, 0.18), 0.002, 0.09);
    });
    return { kaynaklar: [a.s], tick: damla };
  },
  // Hastane: kalp monitörü bip'i ve floresan vızıltısı (50 Hz şebekenin 100 Hz'i).
  hastane(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 200, 0.05), h = taban(ctx, out, 'beyaz', 'highpass', 4000, 0.004);
    const vz = osc(ctx, 'sawtooth', 100, ctx.currentTime), vg = kazanc(ctx, 0.012); zincir(vz, filtre(ctx, 'bandpass', 200, 1), vg, out);
    let n = null;
    const bip = (t0, t1) => {
      if (n === null || n < t0 - 0.25) n = t0 + 0.2;
      while (n < t1) { const o = osc(ctx, 'sine', 960, n, n + 0.2), g = kazanc(ctx, 0); zincir(o, g, out); surdur(g, n, 0.05, 0.005, 0.09, 0.03); n += 1.0; }
    };
    return { kaynaklar: [a.s, h.s, vz], tick: bip };
  },
  // Sokak: şehir uğultusu ve arada geçen uzak bir araba.
  sokak(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 350, 0.22), b = taban(ctx, out, 'beyaz', 'bandpass', 900, 0.018, 0.5);
    const l = dalgalan(ctx, b.g.gain, 0.13, 0.008);
    const araba = olay(6, 14, t => {
      const d = rnd(3, 5), s = ctx.createBufferSource(), bp = filtre(ctx, 'bandpass', 300, 1.2), g = kazanc(ctx, 0), yon = Math.random() < 0.5 ? -1 : 1;
      s.buffer = beyaz(ctx); s.loop = true;
      const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      zincir(s, bp, g); if (pn) { g.connect(pn); pn.connect(out); pn.pan.setValueAtTime(-0.9 * yon, t); pn.pan.linearRampToValueAtTime(0.9 * yon, t + d); } else g.connect(out);
      bp.frequency.setValueAtTime(260, t); bp.frequency.linearRampToValueAtTime(650, t + d / 2); bp.frequency.linearRampToValueAtTime(240, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(rnd(0.07, 0.11), t + d / 2); g.gain.linearRampToValueAtTime(0.0001, t + d);
      s.start(t, Math.random()); s.stop(t + d + 0.1);
    });
    return { kaynaklar: [a.s, b.s, l], tick: araba };
  },
  // Bahçe: kuş cıvıltısı ve hafif esinti.
  bahce(ctx, out) {
    const e = taban(ctx, out, 'beyaz', 'bandpass', 600, 0.015, 0.4), l = dalgalan(ctx, e.g.gain, 0.09, 0.01);
    const kus = olay(1.5, 5, t => {
      const hedef = panla(ctx, out, rnd(-0.8, 0.8)), k = 2 + Math.floor(Math.random() * 4), f = rnd(2800, 4200), yukari = Math.random() < 0.5;
      for (let j = 0; j < k; j++) {
        const s = t + j * rnd(0.09, 0.14), d = rnd(0.05, 0.09), o = osc(ctx, 'sine', f, s, s + d + 0.03), g = kazanc(ctx, 0);
        o.frequency.setValueAtTime(yukari ? f : f * 1.4, s); o.frequency.exponentialRampToValueAtTime(yukari ? f * 1.4 : f, s + d);
        zincir(o, g, hedef); surdur(g, s, 0.03, 0.008, d * 0.6, d * 0.4);
      }
    });
    return { kaynaklar: [e.s, l], tick: kus };
  },
  // Yalı: sessiz oda tonu ve duvar saatinin tıkırtısı.
  yali(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 250, 0.06);
    let n = null, i = 0;
    const saat = (t0, t1) => {
      if (n === null || n < t0 - 0.25) n = t0 + 0.3;
      while (n < t1) {
        const s = ctx.createBufferSource(), g = kazanc(ctx, 0); s.buffer = beyaz(ctx);
        zincir(s, filtre(ctx, 'bandpass', i++ % 2 ? 2200 : 2800, 6), g, out); vurus(g, n, 0.09, 0.001, 0.035); s.start(n, Math.random()); s.stop(n + 0.1);
        n += 1.0;
      }
    };
    return { kaynaklar: [a.s], tick: saat };
  },
  // Gazino: uzak kalabalık uğultusu (konuşma formantlarında dalgalanan gürültü) ve bardak şıngırtısı.
  gazino(ctx, out) {
    const uzak = filtre(ctx, 'lowpass', 1800); uzak.connect(out);
    const a = taban(ctx, uzak, 'kahve', 'lowpass', 300, 0.08), k = [a.s];
    for (const [f, hz] of [[350, 0.37], [700, 0.61], [1200, 0.83]]) { const b = taban(ctx, uzak, 'beyaz', 'bandpass', f, 0.035, 3); k.push(b.s, dalgalan(ctx, b.g.gain, hz, 0.02)); }
    const bardak = olay(4, 10, t => {
      const hedef = panla(ctx, out, rnd(-0.6, 0.6));
      for (const f of [2600, 3700, 5200]) { const o = osc(ctx, 'sine', f * rnd(0.97, 1.03), t, t + 0.5), g = kazanc(ctx, 0); zincir(o, g, hedef); vurus(g, t, 0.012, 0.002, 0.3); }
    });
    return { kaynaklar: k, tick: bardak };
  },
  // Oda: çok hafif oda tonu.
  oda(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 200, 0.045), b = taban(ctx, out, 'beyaz', 'highpass', 3000, 0.002);
    return { kaynaklar: [a.s, b.s], tick() {} };
  }
};
