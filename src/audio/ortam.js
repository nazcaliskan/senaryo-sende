// Ortam sesleri: her mekân için sürekli bir taban (uğultu, dalga, oda tonu, klima) ve rastgele aralıklı olaylar
// (martı, damla, monitör, araba, kuş, saat, bardak, klavye...). Ayrıca ruh hâline bağlı bir "hava" katmanı
// (yağmur, ateş, gece cırcır böcekleri). Hepsi kodla üretilir. Deniz, sokak, kafe ve yağmur için ses.js önce
// gerçek kayıt (src/audio/kayit.js, CC0) dener; buradaki reçeteler onların yedeğidir. Düzeyler bilerek düşük.
// Kurucu: (ctx, out, ops) => { kaynaklar, tick(t0, t1) }. ops: { gece }
import { rnd, osc, filtre, kazanc, zincir, gurultu, gurultuAn, pembe, vurus, surdur, yanki, panla } from './sentez.js';

// Martı kayıtları için yer bırakıldı (eski API); boş kaldıkça martı sentezlenir. Kayıt eklenmez (lisans).
export const MARTI_DOSYALARI = [];
export const martilar = [];

// Rastgele aralıklı olay: ilk olay kısa bir beklemeyle, sonrakiler [min, max] saniye arayla.
function olay(min, max, f) {
  let n = null;
  return (t0, t1) => {
    if (n === null || n < t0 - 0.25) n = t0 + rnd(0.3, min * 0.6);
    while (n < t1) { f(n); n += rnd(min, max); }
  };
}
const birlikte = (...l) => (t0, t1) => { for (const f of l) f(t0, t1); };
// Sürekli taban: gürültü -> süzgeç -> kazanç -> out.
function taban(ctx, out, tur, tip, frek, v, Q) {
  const s = gurultu(ctx, tur), g = kazanc(ctx, v); zincir(s, filtre(ctx, tip, frek, Q), g, out); return { s, g };
}
// Yavaş genlik / frekans dalgalanması (LFO).
function dalgalan(ctx, param, hiz, derinlik) { const l = osc(ctx, 'sine', hiz, ctx.currentTime), g = kazanc(ctx, derinlik); l.connect(g); g.connect(param); return l; }

// ---- Olay sesleri ----
function marti(ctx, out, t, v = 1) {
  const hedef = panla(ctx, out, rnd(-0.8, 0.8)), k = 1 + Math.floor(Math.random() * 3), uzak = rnd(0.4, 1) * v;
  for (let j = 0; j < k; j++) {
    const s = t + j * rnd(0.3, 0.45), d = rnd(0.22, 0.38), f0 = rnd(1500, 1800);
    const o = osc(ctx, 'sawtooth', f0, s, s + d + 0.05), g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 2400, 2.5), lp = filtre(ctx, 'lowpass', 3800);
    o.frequency.setValueAtTime(f0 * 0.85, s); o.frequency.linearRampToValueAtTime(f0 * 1.25, s + d * 0.25); o.frequency.exponentialRampToValueAtTime(f0 * 0.7, s + d);
    const vb = osc(ctx, 'sine', rnd(28, 40), s, s + d + 0.05), vg = kazanc(ctx, 40); zincir(vb, vg, o.frequency);
    zincir(o, bp, lp, g, hedef); surdur(g, s, 0.022 * uzak, 0.03, d * 0.6, d * 0.4);
  }
}
function kus(ctx, out, t, v = 1) {
  const hedef = panla(ctx, out, rnd(-0.8, 0.8)), k = 2 + Math.floor(Math.random() * 4), f = rnd(2800, 4600), yukari = Math.random() < 0.5;
  for (let j = 0; j < k; j++) {
    const s = t + j * rnd(0.08, 0.14), d = rnd(0.04, 0.09), o = osc(ctx, 'sine', f, s, s + d + 0.03), g = kazanc(ctx, 0);
    o.frequency.setValueAtTime(yukari ? f : f * 1.35, s); o.frequency.exponentialRampToValueAtTime(yukari ? f * 1.35 : f, s + d);
    zincir(o, g, hedef); surdur(g, s, 0.03 * v, 0.008, d * 0.6, d * 0.4);
  }
}
function tik(ctx, out, t, f, v, Q = 4, sure = 0.03) {
  const g = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + sure + 0.05), filtre(ctx, 'bandpass', f, Q), g, out); vurus(g, t, v, 0.001, sure);
}
function bardak(ctx, out, t, v = 1) {
  const hedef = panla(ctx, out, rnd(-0.6, 0.6));
  for (const f of [2600, 3700, 5200]) { const o = osc(ctx, 'sine', f * rnd(0.97, 1.03), t, t + 0.6), g = kazanc(ctx, 0); zincir(o, g, hedef); vurus(g, t, 0.006 * v, 0.002, 0.35); }
}
function vapurDudugu(ctx, out, t, v = 1) {
  const d = rnd(1.6, 2.4), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 500);
  for (const f of [110, 138.6]) osc(ctx, 'sawtooth', f, t, t + d + 1).connect(lp);
  zincir(lp, g, panla(ctx, out, rnd(-0.5, 0.5))); surdur(g, t, 0.01 * v, 0.25, d, 1.2);
}
function klakson(ctx, out, t) {
  const d = rnd(0.15, 0.35), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 1400), f = rnd(380, 470);
  for (const r of [1, 1.26]) osc(ctx, 'square', f * r, t, t + d + 0.1).connect(lp);
  zincir(lp, g, panla(ctx, out, rnd(-0.8, 0.8))); surdur(g, t, 0.0035, 0.01, d, 0.05);
}
// Kalabalık mırıltısı: konuşma formantlarında, farklı hızlarda dalgalanan pembe gürültü.
function mirilti(ctx, out, v, parlak = 1) {
  const uzak = filtre(ctx, 'lowpass', 1600 * parlak); uzak.connect(out);
  const a = taban(ctx, uzak, 'kahve', 'lowpass', 300, 0.05 * v), k = [a.s];
  for (const [f, hz] of [[320, 0.37], [650, 0.61], [1100, 0.83], [1900, 1.1]]) {
    const b = taban(ctx, uzak, 'pembe', 'bandpass', f, 0.03 * v, 2.5); b.g.gain.value = 0.02 * v; k.push(b.s, dalgalan(ctx, b.g.gain, hz * rnd(0.8, 1.2), 0.014 * v));
  }
  return k;
}
function klavye(ctx, out) {
  const hedef = panla(ctx, out, rnd(-0.5, 0.5)), adet = 3 + Math.floor(Math.random() * 12);
  return t => { let s = t; for (let j = 0; j < adet; j++) { tik(ctx, hedef, s, rnd(2500, 4200), rnd(0.008, 0.014), 3, 0.02); s += rnd(0.07, 0.2) + (Math.random() < 0.1 ? 0.35 : 0); } };
}
function oda(ctx, out, v = 1) { const a = taban(ctx, out, 'kahve', 'lowpass', 200, 0.04 * v), b = taban(ctx, out, 'pembe', 'highpass', 3000, 0.003 * v); return [a.s, b.s]; }
function saat(ctx, out, v = 1) {
  let n = null, i = 0;
  return (t0, t1) => {
    if (n === null || n < t0 - 0.25) n = t0 + 0.3;
    while (n < t1) { tik(ctx, out, n, i++ % 2 ? 2200 : 2800, 0.03 * v, 6, 0.035); n += 1.0; }
  };
}
// Deniz: kahverengi taban + üst üste binen, farklı uzunlukta kabaran dalgalar (stereo).
function deniz(ctx, out, v = 1) {
  const a = taban(ctx, out, 'kahve', 'lowpass', 420, 0.16 * v), k = [a.s], dal = [];
  for (const p of [-0.6, 0.6]) {
    const s = gurultu(ctx, 'pembe'), lp = filtre(ctx, 'lowpass', 500), g = kazanc(ctx, 0.0001); zincir(s, lp, g, panla(ctx, out, p)); k.push(s);
    dal.push(olay(5, 9, t => {
      const yuk = rnd(1.6, 2.8), tepe = rnd(0.03, 0.06) * v;
      g.gain.setTargetAtTime(tepe, t, yuk / 3); g.gain.setTargetAtTime(0.0001, t + yuk, rnd(0.8, 1.4));
      lp.frequency.setTargetAtTime(rnd(1200, 1800), t, yuk / 3); lp.frequency.setTargetAtTime(420, t + yuk, 1.1);
    }));
  }
  return { k, tick: birlikte(...dal) };
}
function ruzgar(ctx, out, v = 1) {
  const s = gurultu(ctx, 'pembe'), bp = filtre(ctx, 'bandpass', 500, 0.8), g = kazanc(ctx, 0.012 * v);
  zincir(s, bp, g, out); return [s, dalgalan(ctx, bp.frequency, 0.06, 250), dalgalan(ctx, g.gain, 0.09, 0.007 * v)];
}
function cirlak(ctx, out, v = 1) {
  return olay(0.6, 2.2, t => {
    const hedef = panla(ctx, out, rnd(-0.9, 0.9)), f = rnd(4200, 5200), k = 2 + Math.floor(Math.random() * 3);
    for (let j = 0; j < k; j++) {
      const s = t + j * 0.11, o = osc(ctx, 'sine', f, s, s + 0.08), am = osc(ctx, 'square', 60, s, s + 0.08), ag = kazanc(ctx, 0), g = kazanc(ctx, 0);
      zincir(am, kazanc(ctx, 0.5), ag.gain); zincir(o, ag, g, hedef); surdur(g, s, 0.02 * v, 0.005, 0.05, 0.02);
    }
  });
}

export const MEKANLAR = {
  // Deniz kıyısı: dalgalar ve martı (gece martı yok, cırcır var).
  deniz(ctx, out, ops = {}) {
    const d = deniz(ctx, out), m = ops.gece ? cirlak(ctx, out, 0.5) : olay(6, 15, t => marti(ctx, out, t));
    return { kaynaklar: d.k, tick: birlikte(d.tick, m) };
  },
  // Vapur güvertesi: rüzgâr, alçak motor, dalga, arada uzak düdük ve martı.
  vapur_guverte(ctx, out, ops = {}) {
    const d = deniz(ctx, out, 0.7), r = ruzgar(ctx, out, 1.2), mo = osc(ctx, 'sawtooth', 46, ctx.currentTime), mg = kazanc(ctx, 0.01); zincir(mo, filtre(ctx, 'lowpass', 120), mg, out);
    const ev = birlikte(d.tick, olay(25, 50, t => vapurDudugu(ctx, out, t, 0.6)), ops.gece ? () => {} : olay(9, 20, t => marti(ctx, out, t, 0.6)));
    return { kaynaklar: [...d.k, ...r, mo], tick: ev };
  },
  // Vapur salonu: motor uğultusu, hafif titreşim, uzak mırıltı.
  vapur(ctx, out) {
    const mo = osc(ctx, 'sawtooth', 44, ctx.currentTime), mg = kazanc(ctx, 0.014), l = dalgalan(ctx, mg.gain, 0.3, 0.004); zincir(mo, filtre(ctx, 'lowpass', 140), mg, out);
    const a = taban(ctx, out, 'kahve', 'lowpass', 260, 0.08), m = mirilti(ctx, out, 0.35, 0.8);
    return { kaynaklar: [mo, l, a.s, ...m], tick: olay(30, 60, t => vapurDudugu(ctx, out, t, 0.4)) };
  },
  // Mahzen: yankılı su damlası ve çok düşük oda tonu.
  mahzen(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 150, 0.1), v = yanki(ctx, 2.4, 0.3), vg = kazanc(ctx, 0.5), kuru = kazanc(ctx, 0.4);
    zincir(v, vg, out); kuru.connect(out);
    const damla = olay(1.2, 3.5, t => {
      const f0 = rnd(650, 1100), o = osc(ctx, 'sine', f0, t, t + 0.25), g = kazanc(ctx, 0);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * rnd(1.8, 2.4), t + 0.05);
      o.connect(g); g.connect(kuru); g.connect(v); vurus(g, t, rnd(0.04, 0.08), 0.002, 0.09);
    });
    return { kaynaklar: [a.s], tick: damla };
  },
  // Hastane: yumuşak monitör bip'i, havalandırma, floresan vızıltısı, arada uzak anons çanı.
  hastane(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 220, 0.05), h = taban(ctx, out, 'pembe', 'bandpass', 900, 0.006, 0.5);
    const vz = osc(ctx, 'sawtooth', 100, ctx.currentTime), vg = kazanc(ctx, 0.004); zincir(vz, filtre(ctx, 'bandpass', 200, 1), vg, out);
    const sag = panla(ctx, out, 0.35);
    let n = null; const aralik = rnd(0.9, 1.1);
    const bip = (t0, t1) => {
      if (n === null || n < t0 - 0.25) n = t0 + 0.2;
      while (n < t1) { const o = osc(ctx, 'sine', 880, n, n + 0.2), g = kazanc(ctx, 0); zincir(o, filtre(ctx, 'lowpass', 2000), g, sag); surdur(g, n, 0.012, 0.006, 0.08, 0.05); n += aralik; }
    };
    const anons = olay(40, 80, t => { [[76, 0], [72, 0.45]].forEach(([m, dt]) => { const o = osc(ctx, 'sine', 440 * Math.pow(2, (m - 69) / 12), t + dt, t + dt + 1.5), g = kazanc(ctx, 0); zincir(o, g, out); vurus(g, t + dt, 0.006, 0.01, 1.2); }); });
    return { kaynaklar: [a.s, h.s, vz], tick: birlikte(bip, anons) };
  },
  // Sokak: şehir uğultusu, geçen arabalar, ara sıra uzak korna.
  sokak(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 350, 0.16), b = taban(ctx, out, 'pembe', 'bandpass', 900, 0.012, 0.5);
    const l = dalgalan(ctx, b.g.gain, 0.13, 0.006);
    const araba = olay(6, 14, t => {
      const d = rnd(3, 5), s = ctx.createBufferSource(), bp = filtre(ctx, 'bandpass', 300, 1.2), g = kazanc(ctx, 0), yon = Math.random() < 0.5 ? -1 : 1;
      s.buffer = pembe(ctx); s.loop = true;
      const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      zincir(s, bp, g); if (pn) { g.connect(pn); pn.connect(out); pn.pan.setValueAtTime(-0.9 * yon, t); pn.pan.linearRampToValueAtTime(0.9 * yon, t + d); } else g.connect(out);
      bp.frequency.setValueAtTime(260, t); bp.frequency.linearRampToValueAtTime(650, t + d / 2); bp.frequency.linearRampToValueAtTime(240, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(rnd(0.05, 0.08), t + d / 2); g.gain.linearRampToValueAtTime(0.0001, t + d);
      s.start(t, Math.random()); s.stop(t + d + 0.1);
    });
    return { kaynaklar: [a.s, b.s, l], tick: birlikte(araba, olay(18, 40, t => klakson(ctx, out, t))) };
  },
  // Mahalle (Kuzguncuk): uzak şehir, kuşlar, hafif esinti.
  mahalle(ctx, out, ops = {}) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 300, 0.06), r = ruzgar(ctx, out, 0.6);
    return { kaynaklar: [a.s, ...r], tick: ops.gece ? cirlak(ctx, out, 0.7) : olay(3, 8, t => kus(ctx, out, t, 0.8)) };
  },
  // Bahçe: kuş cıvıltısı ve esinti (gece: cırcır böcekleri).
  bahce(ctx, out, ops = {}) {
    const r = ruzgar(ctx, out, 0.8);
    return { kaynaklar: r, tick: ops.gece ? cirlak(ctx, out) : olay(1.5, 5, t => kus(ctx, out, t)) };
  },
  // Barınak (gece sahil): rüzgâr ve uzak dalga.
  barinak(ctx, out) {
    const d = deniz(ctx, out, 0.5), r = ruzgar(ctx, out, 1.4);
    return { kaynaklar: [...d.k, ...r], tick: d.tick };
  },
  // Yalı: sessiz oda tonu ve duvar saatinin tıkırtısı.
  yali(ctx, out) { return { kaynaklar: oda(ctx, out, 1.2), tick: saat(ctx, out) }; },
  // Ev: öğleden sonra; buzdolabı uğultusu, dışarıdan uzak kuş ve şehir.
  ev(ctx, out, ops = {}) {
    const k = oda(ctx, out, 0.9), bz = osc(ctx, 'sine', 120, ctx.currentTime), bg = kazanc(ctx, 0.0025), l = dalgalan(ctx, bg.gain, 0.02, 0.0015);
    zincir(bz, bg, out); const dis = filtre(ctx, 'lowpass', 1200); dis.connect(out);
    const s = taban(ctx, dis, 'kahve', 'lowpass', 300, 0.03);
    return { kaynaklar: [...k, bz, l, s.s], tick: ops.gece ? () => {} : olay(6, 14, t => kus(ctx, dis, t, 0.5)) };
  },
  // Apartman: oda tonu, uzak şehir, arada komşu kapısı / adımlar.
  apartman(ctx, out) {
    const k = oda(ctx, out), dis = filtre(ctx, 'lowpass', 700); dis.connect(out);
    const s = taban(ctx, dis, 'kahve', 'lowpass', 280, 0.05);
    const kapi = olay(25, 55, t => { tik(ctx, out, t, 180, 0.03, 1.5, 0.18); tik(ctx, out, t + 0.02, 900, 0.008, 2, 0.08); });
    return { kaynaklar: [...k, s.s], tick: kapi };
  },
  // Oda: çok hafif oda tonu.
  oda(ctx, out) { return { kaynaklar: oda(ctx, out), tick() {} }; },
  // Ofis: klima, klavye kümeleri, arada fare tıkı.
  ofis(ctx, out) {
    const kl = taban(ctx, out, 'pembe', 'lowpass', 500, 0.035), hv = taban(ctx, out, 'pembe', 'bandpass', 1500, 0.004, 0.7), a = taban(ctx, out, 'kahve', 'lowpass', 150, 0.04);
    const yaz = olay(3, 8, t => klavye(ctx, out)(t)), fare = olay(4, 11, t => { tik(ctx, out, t, 3000, 0.01, 5, 0.012); if (Math.random() < 0.4) tik(ctx, out, t + 0.12, 3000, 0.008, 5, 0.012); });
    return { kaynaklar: [kl.s, hv.s, a.s], tick: birlikte(yaz, fare) };
  },
  // Büro / resmi daire: daha sakin; klima, saat, seyrek kâğıt / daktilo.
  buro(ctx, out) {
    const kl = taban(ctx, out, 'pembe', 'lowpass', 450, 0.025), a = taban(ctx, out, 'kahve', 'lowpass', 180, 0.04);
    const kagit = olay(10, 22, t => { const g = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + 0.5, 'pembe'), filtre(ctx, 'bandpass', 3500, 0.8), g, out); surdur(g, t, 0.006, 0.05, 0.2, 0.15); });
    return { kaynaklar: [kl.s, a.s], tick: birlikte(saat(ctx, out, 0.6), kagit, olay(8, 20, t => klavye(ctx, out)(t))) };
  },
  // Kafe: mırıltı, fincan / kaşık şıngırtısı, arada espresso makinesi.
  kafe(ctx, out) {
    const m = mirilti(ctx, out, 0.8);
    const fincan = olay(3, 8, t => { bardak(ctx, out, t, 0.8); if (Math.random() < 0.5) bardak(ctx, out, t + rnd(0.12, 0.25), 0.5); });
    const makine = olay(30, 60, t => { const d = rnd(2, 3.5), g = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + d + 0.5, 'pembe'), filtre(ctx, 'highpass', 2500), g, panla(ctx, out, 0.6)); surdur(g, t, 0.008, 0.2, d, 0.3); });
    return { kaynaklar: m, tick: birlikte(fincan, makine) };
  },
  // Gazino: kalabalık uğultusu ve bardak şıngırtısı.
  gazino(ctx, out) { return { kaynaklar: mirilti(ctx, out, 1.2), tick: olay(3, 8, t => bardak(ctx, out, t)) }; },
  // Boş salon (gazino üst kat, bugünkü gazino): geniş oda tonu, saat.
  bos_salon(ctx, out) { const k = oda(ctx, out, 1.3); return { kaynaklar: k, tick: saat(ctx, out, 0.5) }; },
  // Okul: koridordan uzak mırıltı, dışarıda kuşlar.
  okul(ctx, out) { const m = mirilti(ctx, out, 0.7, 0.7); return { kaynaklar: m, tick: olay(5, 12, t => kus(ctx, out, t, 0.5)) }; },
  // Su altı: boğuk uğultu, kabarcıklar.
  sualti(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 180, 0.12);
    const kabarcik = olay(0.5, 2, t => { const k = 2 + Math.floor(Math.random() * 5); for (let j = 0; j < k; j++) { const s = t + j * rnd(0.04, 0.1), f = rnd(300, 900), o = osc(ctx, 'sine', f, s, s + 0.08), g = kazanc(ctx, 0); o.frequency.exponentialRampToValueAtTime(f * 2, s + 0.06); zincir(o, g, out); vurus(g, s, 0.01, 0.003, 0.05); } });
    return { kaynaklar: [a.s], tick: kabarcik };
  }
};

// Mekân (set) -> ortam reçetesi. Listede olmayan mekân için ruh hâli adına bakılır; o da yoksa sessiz.
export const SET_ORTAM = {
  iskele: 'deniz', sariyer_sahil: 'deniz', vapur_guverte: 'vapur_guverte', vapur: 'vapur', sariyer_barinak: 'barinak',
  kuzguncuk: 'mahalle', bahce: 'bahce', gazino_bahce: 'bahce', sokak: 'sokak',
  yali: 'yali', ev: 'ev', apartman: 'apartman', oda: 'oda', kuzguncuk_oda: 'oda',
  gazino: 'gazino', gazino_ust: 'bos_salon', gazino_bugun: 'bos_salon', mahzen: 'mahzen', hastane: 'hastane',
  ofis: 'ofis', avukat_burosu: 'buro', resmi_daire: 'buro', kafe: 'kafe', okul: 'okul', sualti: 'sualti'
};
// Dış mekân reçeteleri (yağmur bunlarda doğrudan, içeride cama vuran boğuk yağmur olarak duyulur).
const DIS = new Set(['deniz', 'vapur_guverte', 'barinak', 'mahalle', 'bahce', 'sokak']);
export const disMi = ad => DIS.has(ad);

// Hava katmanı (ruh hâline göre): yağmur, ateş.
export const HAVALAR = {
  yagmur(ctx, out, ops = {}) {
    const ic = !ops.dis, hedef = ic ? filtre(ctx, 'lowpass', 1400) : out; if (ic) hedef.connect(out);
    const a = taban(ctx, hedef, 'pembe', 'highpass', 500, ic ? 0.05 : 0.04), b = taban(ctx, hedef, 'pembe', 'lowpass', 5000, 0.02);
    const l = dalgalan(ctx, a.g.gain, 0.07, 0.01);
    const damla = olay(0.05, 0.25, t => tik(ctx, panla(ctx, hedef, rnd(-0.9, 0.9)), t, rnd(2000, 6000), rnd(0.004, 0.012), 2, 0.015));
    const gok = olay(35, 80, t => { const g = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + 5, 'pembe'), filtre(ctx, 'lowpass', 120), g, out); surdur(g, t, 0.05, 0.6, 1.2, 3); });
    return { kaynaklar: [a.s, b.s, l], tick: birlikte(damla, gok) };
  },
  ates(ctx, out) {
    const a = taban(ctx, out, 'kahve', 'lowpass', 220, 0.08), l = dalgalan(ctx, a.g.gain, 0.4, 0.03);
    const h = taban(ctx, out, 'pembe', 'bandpass', 900, 0.008, 0.6);
    const citir = olay(0.04, 0.35, t => { const hedef = panla(ctx, out, rnd(-0.6, 0.6)); tik(ctx, hedef, t, rnd(1500, 5000), rnd(0.01, 0.035) * (Math.random() < 0.1 ? 2 : 1), 1.5, rnd(0.005, 0.02)); });
    return { kaynaklar: [a.s, l, h.s], tick: citir };
  }
};
