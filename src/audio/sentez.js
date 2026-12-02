// Sentez yardımcıları: gürültü tamponları, üretilmiş yankı tepkisi (impuls), zarflar ve küçük "çalgılar".
// Hiçbir kayıt ya da örnek kullanılmaz; her şey osilatör ve gürültüden üretilir.
// Bütün fonksiyonlar (ctx, out, ...) alır; hem gerçek AudioContext hem OfflineAudioContext ile çalışır.

export const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
export const rnd = (a, b) => a + Math.random() * (b - a);
export const sec = l => l[Math.floor(Math.random() * l.length)];
const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));

// ---- Bağlama göre bir kez üretilen tamponlar ----
const onbellek = new WeakMap();
function tampon(ctx) { let c = onbellek.get(ctx); if (!c) { c = {}; onbellek.set(ctx, c); } return c; }
// Döngü dikişi duyulmasın diye: kuyruğun son k örneğini başa çapraz geçişle karıştırır ve kısaltılmış tampon döner.
function dikisli(ctx, d, k) {
  const n = d.length - k, b = ctx.createBuffer(1, n, ctx.sampleRate), o = b.getChannelData(0);
  for (let i = 0; i < n; i++) o[i] = d[i];
  for (let i = 0; i < k; i++) { const a = i / k; o[i] = d[i] * a + d[n + i] * (1 - a); }
  return b;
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
// Pembe gürültü (Paul Kellet yaklaşımı): yağmur, rüzgâr, kalabalık için daha doğal.
export function pembe(ctx) {
  const c = tampon(ctx);
  if (!c.pembe) {
    const n = ctx.sampleRate * 4, d = new Float32Array(n);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
    }
    c.pembe = dikisli(ctx, d, Math.floor(ctx.sampleRate * 0.05));
  }
  return c.pembe;
}
// Kahverengi gürültü: alçak frekanslı uğultu (dalga, şehir, oda tonu) için.
export function kahve(ctx) {
  const c = tampon(ctx);
  if (!c.kahve) {
    const n = ctx.sampleRate * 4, d = new Float32Array(n);
    let son = 0;
    for (let i = 0; i < n; i++) { son = (son + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = son * 3.5; }
    c.kahve = dikisli(ctx, d, Math.floor(ctx.sampleRate * 0.08));
  }
  return c.kahve;
}
// Plak cızırtısı: seyrek, rastgele genlikli kısa tıkırtılar (lo-fi için).
export function cizirti(ctx) {
  const c = tampon(ctx);
  if (!c.cizirti) {
    const sr = ctx.sampleRate, n = sr * 5, b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) {
      if (Math.random() < 9 / sr) { const a = rnd(0.2, 1) * (Math.random() < 0.5 ? -1 : 1), u = 2 + Math.floor(Math.random() * 6); for (let j = 0; j < u && i + j < n; j++) d[i + j] += a * (1 - j / u); }
      d[i] += (Math.random() * 2 - 1) * 0.015;
    }
    c.cizirti = b;
  }
  return c.cizirti;
}

// Üretilmiş yankı tepkisi: ön gecikme, birkaç erken yansıma ve zamanla kararan (yüksekleri yutulan)
// üstel sönümlü stereo kuyruk. sure ≈ RT60 (saniye), parlak 0..1.
export function yankiTepki(ctx, sure = 2.4, parlak = 0.5, onGecikme = 0.02) {
  const c = tampon(ctx), key = 'ir' + sure + '_' + parlak + '_' + onGecikme;
  if (c[key]) return c[key];
  const sr = ctx.sampleRate, n = Math.floor(sr * (sure + onGecikme)), b = ctx.createBuffer(2, n, sr), pd = Math.floor(onGecikme * sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let lp = 0;
    for (let i = pd; i < n; i++) {
      const t = (i - pd) / sr, zarf = Math.pow(10, -3 * t / sure) * Math.min(1, t / 0.004);
      const a = 0.05 + (0.25 + parlak * 0.65) * Math.exp(-t * 3 / sure * 2);   // süzgeç katsayısı: zamanla kararır
      lp += a * ((Math.random() * 2 - 1) - lp); d[i] = lp * zarf;
    }
    // Erken yansımalar: kanal başına farklı gecikmeler (genişlik).
    for (let k = 0; k < 7; k++) { const j = pd + Math.floor(sr * rnd(0.004, 0.07)); if (j < n) d[j] += (Math.random() < 0.5 ? -1 : 1) * rnd(0.15, 0.45) * (1 - k / 9); }
  }
  c[key] = b; return b;
}
export function yanki(ctx, sure = 2, parlak = 0.5) { const v = ctx.createConvolver(); v.buffer = yankiTepki(ctx, sure, parlak); return v; }

// ---- Düğüm yardımcıları ----
export function gurultu(ctx, tur = 'beyaz') {
  const s = ctx.createBufferSource();
  s.buffer = tur === 'kahve' ? kahve(ctx) : tur === 'pembe' ? pembe(ctx) : tur === 'cizirti' ? cizirti(ctx) : beyaz(ctx); s.loop = true;
  s.start(ctx.currentTime, Math.random() * 1.5); return s;
}
// Tek seferlik gürültü patlaması (t'de başlar, bitis'te durur).
export function gurultuAn(ctx, t, bitis, tur = 'beyaz') {
  const s = ctx.createBufferSource(); s.buffer = tur === 'pembe' ? pembe(ctx) : beyaz(ctx);
  s.start(t, Math.random() * 1.5); s.stop(bitis); return s;
}
export function filtre(ctx, type, freq, Q = 0.7) { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = Q; return f; }
export function kazanc(ctx, v = 1) { const g = ctx.createGain(); g.gain.value = v; return g; }
export function zincir(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; }
export function osc(ctx, type, f, t, bitis, det = 0) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.start(t); if (bitis) o.stop(bitis); return o; }
// Stereo konum (yoksa doğrudan çıkış).
export function panla(ctx, out, p) {
  if (!p || !ctx.createStereoPanner) return out;
  const pn = ctx.createStereoPanner(); pn.pan.value = sinirla(p, -1, 1); pn.connect(out); return pn;
}
const notaPan = m => sinirla((m - 64) / 48, -0.45, 0.45);

// Vurmalı zarf: hızlı atak, üstel sönüm.
export function vurus(g, t, tepe, atak, sonum) {
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(tepe, t + atak);
  g.gain.setTargetAtTime(0.0001, t + atak, sonum / 4);
}
// Sürdürülen zarf: atak, sürme, bırakma (yumuşak, üstel bırakma).
export function surdur(g, t, tepe, atak, sure, birak) {
  const s = t + Math.max(atak, sure);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(tepe, t + atak);
  g.gain.setValueAtTime(tepe, s); g.gain.setTargetAtTime(0.0001, s, birak / 4);
}

// ---- Çalgılar: (ctx, out, t, nota (midi), süre, şiddet) ----

// Piyano: üçgen temel + hafif kaymış 2. ve 3. kısmi ton, çekiç gürültüsü, şiddete göre parlaklık,
// iki aşamalı sönüm (hızlı ilk düşüş + uzun kuyruk).
export function piyano(ctx, out, t, m, sure = 1.5, v = 0.3) {
  const f = mtof(m), hedef = panla(ctx, out, notaPan(m)), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 3000, 0.5), bit = t + sure * 1.6 + 0.4;
  const ac = Math.min(9000, 900 + v * 14000 + f * 2);
  lp.frequency.setValueAtTime(ac, t); lp.frequency.setTargetAtTime(Math.max(500, f * 2.2), t + 0.01, 0.35 + sure * 0.15);
  osc(ctx, 'triangle', f, t, bit).connect(lp);
  const h2 = kazanc(ctx, 0); osc(ctx, 'sine', f * 2.003, t, bit).connect(h2); h2.connect(lp); vurus(h2, t, 0.35, 0.004, sure * 0.6);
  if (f < 1200) { const h3 = kazanc(ctx, 0); osc(ctx, 'sine', f * 3.009, t, t + 0.8).connect(h3); h3.connect(lp); vurus(h3, t, 0.12, 0.003, 0.4); }
  zincir(lp, g, hedef);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.005);
  g.gain.setTargetAtTime(v * 0.45, t + 0.005, 0.12); g.gain.setTargetAtTime(0.0001, t + 0.25, Math.max(0.2, sure / 3));
  const ng = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + 0.05), filtre(ctx, 'bandpass', Math.min(6000, f * 5), 1.2), ng, hedef); vurus(ng, t, v * 0.08, 0.001, 0.025);
}
// Elektrikli piyano (Rhodes benzeri): FM — oran 1 modülatör, hızla azalan indeks; çan gibi kısa bir "tine".
export function epiyano(ctx, out, t, m, sure = 1.8, v = 0.2) {
  const f = mtof(m), hedef = panla(ctx, out, notaPan(m)), g = kazanc(ctx, 0), bit = t + sure + 1.2;
  const car = osc(ctx, 'sine', f, t, bit), mod = osc(ctx, 'sine', f, t, bit), mg = kazanc(ctx, 0);
  mg.gain.setValueAtTime(f * (0.6 + v * 2.5), t); mg.gain.setTargetAtTime(f * 0.12, t, 0.25);
  zincir(mod, mg, car.frequency); zincir(car, g, hedef);
  const tg = kazanc(ctx, 0); zincir(osc(ctx, 'sine', f * 7.1, t, t + 0.3), tg, hedef); vurus(tg, t, v * 0.05, 0.002, 0.12);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006);
  g.gain.setTargetAtTime(v * 0.55, t + 0.006, 0.3); g.gain.setValueAtTime(v * 0.5, t + sure); g.gain.setTargetAtTime(0.0001, t + sure, 0.25);
}
// Celesta / müzik kutusu: sinüs + kısa ömürlü üst kısmi tonlar, yumuşak çekiç.
export function celesta(ctx, out, t, m, sure = 1.4, v = 0.1) {
  const f = mtof(m), hedef = panla(ctx, out, notaPan(m) * 1.4);
  for (const [r, a, d] of [[1, 1, 1], [2, 0.18, 0.35], [4.02, 0.08, 0.12]]) {
    if (f * r > ctx.sampleRate * 0.45) continue;
    const g = kazanc(ctx, 0); zincir(osc(ctx, 'sine', f * r, t, t + sure * d + 0.3), g, hedef); vurus(g, t, v * a, 0.002, sure * d);
  }
}
// Arp / harp: üçgen + sinüs, kapanan süzgeç; çekme sesi.
export function arp(ctx, out, t, m, sure = 1.4, v = 0.12) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 4000, 0.6), hedef = panla(ctx, out, notaPan(m));
  lp.frequency.setValueAtTime(Math.min(8000, f * 8), t); lp.frequency.setTargetAtTime(f * 2, t, 0.15);
  osc(ctx, 'triangle', f, t, t + sure + 0.3).connect(lp); const sg = kazanc(ctx, 0.6); zincir(osc(ctx, 'sine', f, t, t + sure + 0.3), sg, lp);
  zincir(lp, g, hedef); vurus(g, t, v, 0.003, sure);
}
// Yaylı ped: iki ayrık testere dişi, yavaş atak, yumuşak süzgeç.
export function yayli(ctx, out, t, m, sure = 3, v = 0.08, parlak = 0.5) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 700 + parlak * 1400, 0.4), bit = t + sure + 2.5;
  for (const d of [-8, 7]) osc(ctx, 'sawtooth', f, t, bit, d).connect(lp);
  zincir(lp, g, panla(ctx, out, notaPan(m) * 0.6)); surdur(g, t, v, Math.min(1.2, sure / 2), sure, 1.8);
}
// Yumuşak ped: sinüs + oktav üçgen (ucuz, sıcak).
export function ped(ctx, out, t, m, sure = 3, v = 0.07) {
  const f = mtof(m), g = kazanc(ctx, 0), tg = kazanc(ctx, 0.22);
  osc(ctx, 'sine', f, t, t + sure + 2.5).connect(g); osc(ctx, 'triangle', f * 2, t, t + sure + 2.5, 5).connect(tg); tg.connect(g);
  g.connect(panla(ctx, out, notaPan(m) * 0.5)); surdur(g, t, v, Math.min(1.4, sure / 2), sure, 2);
}
export function bas(ctx, out, t, m, sure = 0.5, v = 0.3) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 420, 0.6);
  osc(ctx, 'triangle', f, t, t + sure + 0.6).connect(lp); osc(ctx, 'sine', f, t, t + sure + 0.6).connect(lp);
  zincir(lp, g, out);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.012);
  g.gain.setTargetAtTime(v * 0.6, t + 0.012, 0.2); g.gain.setTargetAtTime(0.0001, t + sure, 0.08);
}
// Kontrbas çekmesi: kısa, yuvarlak, hafif perde düşüşü.
export function kontrbas(ctx, out, t, m, v = 0.25, sure = 0.5) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 600, 0.8), o = osc(ctx, 'triangle', f, t, t + sure + 0.4), s = osc(ctx, 'sine', f, t, t + sure + 0.4);
  o.detune.setValueAtTime(18, t); o.detune.setTargetAtTime(0, t, 0.03);
  lp.frequency.setValueAtTime(1400, t); lp.frequency.setTargetAtTime(380, t, 0.08);
  o.connect(lp); s.connect(lp); zincir(lp, g, out); vurus(g, t, v, 0.006, sure);
}
// Pizzicato: kısa, gövde rezonanslı çekme.
export function pizz(ctx, out, t, m, v = 0.14) {
  const f = mtof(m), g = kazanc(ctx, 0), bp = filtre(ctx, 'lowpass', Math.min(5000, f * 5), 0.9), hedef = panla(ctx, out, notaPan(m));
  const o = osc(ctx, 'triangle', f, t, t + 0.6); o.detune.setValueAtTime(12, t); o.detune.setTargetAtTime(0, t, 0.02);
  o.connect(bp); osc(ctx, 'sine', f, t, t + 0.6).connect(bp);
  zincir(bp, g, hedef); vurus(g, t, v, 0.003, 0.3);
}
// Ukulele benzeri tel çekme: iki testere dişi, hızla kapanan süzgeç, parmak tıkırtısı.
export function ukulele(ctx, out, t, m, v = 0.08, sure = 0.6) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 3000, 1.5), hedef = panla(ctx, out, notaPan(m) * 0.8 + 0.15);
  lp.frequency.setValueAtTime(Math.min(7000, f * 9), t); lp.frequency.setTargetAtTime(f * 1.6, t, 0.07);
  for (const d of [-4, 4]) osc(ctx, 'sawtooth', f, t, t + sure + 0.3, d).connect(lp);
  zincir(lp, g, hedef); vurus(g, t, v, 0.002, sure);
}
// Glockenspiel / çan: uyumsuz kısmi tonlar, uzun sönüm.
export function can(ctx, out, t, m, sure = 2.5, v = 0.12, oranlar = [[1, 1, 1], [2.76, 0.3, 0.5], [5.4, 0.12, 0.3]]) {
  const f = mtof(m), hedef = panla(ctx, out, notaPan(m));
  for (const [r, a, d] of oranlar) {
    if (f * r > ctx.sampleRate * 0.45) continue;
    const g = kazanc(ctx, 0); zincir(osc(ctx, 'sine', f * r, t, t + sure * d + 0.3), g, hedef); vurus(g, t, v * a, 0.003, sure * d);
  }
}
// Vibrafon: sinüs + 4. kısmi ton, hafif tremolo.
export function vibrafon(ctx, out, t, m, sure = 1.6, v = 0.08) {
  const f = mtof(m), g = kazanc(ctx, 0), tr = kazanc(ctx, 1), lg = kazanc(ctx, 0.22), h = kazanc(ctx, 0), bit = t + sure + 0.4;
  osc(ctx, 'sine', 5, t, bit).connect(lg); lg.connect(tr.gain);
  osc(ctx, 'sine', f, t, bit).connect(tr); zincir(osc(ctx, 'sine', f * 4, t, t + 0.4), h, tr); vurus(h, t, 0.15, 0.002, 0.15);
  zincir(tr, g, panla(ctx, out, notaPan(m))); vurus(g, t, v, 0.004, sure);
}
// Akordeon / bandoneon: ayrık testere dişleri + vibrato + alt oktav kare dalga.
export function akordeon(ctx, out, t, m, sure = 0.4, v = 0.06) {
  const f = mtof(m), g = kazanc(ctx, 0), lp = filtre(ctx, 'lowpass', 1700, 0.5), bit = t + sure + 0.4, lg = kazanc(ctx, 5), sg = kazanc(ctx, 0.2);
  osc(ctx, 'sine', 5.2, t, bit).connect(lg);
  for (const d of [-8, 8]) { const o = osc(ctx, 'sawtooth', f, t, bit, d); lg.connect(o.detune); o.connect(lp); }
  osc(ctx, 'square', f / 2, t, bit).connect(sg); sg.connect(lp);
  zincir(lp, g, panla(ctx, out, -0.15)); surdur(g, t, v, 0.04, sure, 0.12);
}

// ---- Vurmalılar ----
export function davul(ctx, out, t, v = 0.25) {
  const o = osc(ctx, 'sine', 110, t, t + 0.5), g = kazanc(ctx, 0);
  o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
  zincir(o, g, out); vurus(g, t, v, 0.004, 0.3);
}
export function trampet(ctx, out, t, v = 0.08) {
  const g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 1900, 0.7), lp = filtre(ctx, 'lowpass', 5000);
  zincir(gurultuAn(ctx, t, t + 0.3, 'pembe'), bp, lp, g, out); vurus(g, t, v, 0.002, 0.16);
  const b = osc(ctx, 'triangle', 190, t, t + 0.15), bg = kazanc(ctx, 0); b.frequency.setTargetAtTime(160, t, 0.03);
  zincir(b, bg, out); vurus(bg, t, v * 0.5, 0.002, 0.07);
}
export function hihat(ctx, out, t, v = 0.05, uzun = false) {
  const g = kazanc(ctx, 0), hp = filtre(ctx, 'highpass', 7000);
  zincir(gurultuAn(ctx, t, t + 0.4), hp, g, panla(ctx, out, 0.25)); vurus(g, t, v, 0.002, uzun ? 0.25 : 0.05);
}
export function shaker(ctx, out, t, v = 0.03) {
  const g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 6500, 1.2);
  zincir(gurultuAn(ctx, t, t + 0.15), bp, g, panla(ctx, out, -0.3));
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.018); g.gain.setTargetAtTime(0.0001, t + 0.02, 0.02);
}
// Fırça trampet: bant geçiren gürültü.
export function firca(ctx, out, t, v = 0.04) {
  const g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 2600, 0.8);
  zincir(gurultuAn(ctx, t, t + 0.4, 'pembe'), bp, g, out);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.setTargetAtTime(0.0001, t + 0.012, 0.05);
}
// Kalp atışı (lub-dub).
export function kalp(ctx, out, t, v = 0.2) {
  for (const [dt, a] of [[0, 1], [0.22, 0.7]]) {
    const o = osc(ctx, 'sine', 60, t + dt, t + dt + 0.4), g = kazanc(ctx, 0);
    o.frequency.setValueAtTime(70, t + dt); o.frequency.exponentialRampToValueAtTime(38, t + dt + 0.15);
    zincir(o, g, out); vurus(g, t + dt, v * a, 0.008, 0.25);
  }
}
// Alçak "bum": uzaktan gelen derin vuruş (gerilim).
export function bum(ctx, out, t, v = 0.15) {
  const o = osc(ctx, 'sine', 55, t, t + 3), g = kazanc(ctx, 0); o.frequency.setValueAtTime(62, t); o.frequency.exponentialRampToValueAtTime(31, t + 1.2);
  zincir(o, g, out); vurus(g, t, v, 0.02, 2.4);
  const ng = kazanc(ctx, 0); zincir(gurultuAn(ctx, t, t + 2, 'pembe'), filtre(ctx, 'lowpass', 180), ng, out); vurus(ng, t, v * 0.6, 0.03, 1.2);
}
// Kabaran nefes: yükselen bant geçiren gürültü (gerilim geçişleri).
export function kabarma(ctx, out, t, sure = 3, v = 0.03) {
  const g = kazanc(ctx, 0), bp = filtre(ctx, 'bandpass', 300, 2);
  bp.frequency.setValueAtTime(250, t); bp.frequency.exponentialRampToValueAtTime(2400, t + sure);
  zincir(gurultuAn(ctx, t, t + sure + 0.3, 'pembe'), bp, g, out);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + sure); g.gain.setTargetAtTime(0.0001, t + sure, 0.05);
}
// Sürekli drone: ayrık testere dişleri + sinüs alt ses, LFO ile gezinen alçak geçiren süzgeç.
export function drone(ctx, out, frekanslar, v, kesim = 240, hiz = 0.07) {
  const lp = filtre(ctx, 'lowpass', kesim, 1.5), g = kazanc(ctx, v), t = ctx.currentTime, lfo = osc(ctx, 'sine', hiz, t), lg = kazanc(ctx, kesim * 0.45);
  zincir(lfo, lg, lp.frequency);
  const k = [lfo];
  for (const f of frekanslar) {
    for (const d of [-7, 6]) { const o = osc(ctx, 'sawtooth', f, t, 0, d); o.connect(lp); k.push(o); }
    const s = osc(ctx, 'sine', f / 2, t), sg = kazanc(ctx, 0.5); zincir(s, sg, lp); k.push(s);
  }
  zincir(lp, g, out); return k;
}
