// Ses motoru: AudioContext, karıştırıcı (müzik / efekt), zamanlayıcı ve oyunun kullandığı küçük API.
// Tarayıcı kuralı gereği AudioContext ilk dokunuşta (sesBaslat) kurulur. O zamana kadar gelen istekler
// (tema, mekân, gerilim) hatırlanır ve ses başlayınca uygulanır. DOM ya da Web Audio yoksa (Node testleri)
// bütün fonksiyonlar sessizce hiçbir şey yapmaz.
import { ayar } from '../engine/progress.js';
import { TEMALAR, temaKur, gerilimKur } from './muzik.js';
import { MEKANLAR, martilar, MARTI_DOSYALARI } from './ortam.js';
import { satirSesi, kararSesi, odulSesi, bolumSonuSesi } from './arayuz.js';

// Hikâyelerin `tur` alanı -> müzik teması.
export const TUR_TEMA = { 'Yalı draması': 'dram', 'Polisiye': 'polisiye', 'Fantastik gençlik': 'fantastik', 'Mafya draması': 'mafya', 'Romantik komedi': 'romkom', 'Gerilim': 'gerilim' };
// Gerilim katmanını açan ruh hâlleri ve düzeyleri.
const GERILIM = { gergin: 1, gece: 0.55 };
// Kaydırıcı 1'deyken bus kazançları; müzik konuşmanın arkasında kalsın diye düşük.
const MUZIK_KAT = 0.7, EFEKT_KAT = 0.9;
const GECIS = { tema: 2.5, mekan: 1.5, gerilim: 3 };

let ctx = null, mix = null, sonT = 0, askiT = 0;
const istek = { tema: null, mekan: null, gerilim: 0 };
const aktif = { tema: null, mekan: null, gerilim: null };   // { ad, g, k, duzey }
const sonenler = new Set();                                 // kısılmakta olan katmanlar (geçiş)

const sesVar = () => typeof window !== 'undefined' && typeof document !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
const sinir = (v, d) => (typeof v === 'number' && isFinite(v) ? Math.min(1, Math.max(0, v)) : d);
const hazir = () => !!ctx && ctx.state === 'running' && !document.hidden;

// Karıştırıcı: müzik ve efekt bus'ları -> ana kazanç -> sıkıştırıcı (tepe sınırlayıcı) -> hoparlör.
export function karisim(c) {
  const lim = c.createDynamicsCompressor();
  lim.threshold.value = -12; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.25;
  const master = c.createGain(), muzik = c.createGain(), efekt = c.createGain();
  muzik.connect(master); efekt.connect(master); master.connect(lim); lim.connect(c.destination);
  return { master, muzik, efekt };
}
function duzeyUygula(m = mix, c = ctx, ani = false) {
  if (!m) return;
  const mu = sinir(ayar.muzik, 0.6) * MUZIK_KAT, ef = sinir(ayar.efekt, 0.8) * EFEKT_KAT;
  if (ani) { m.muzik.gain.value = mu; m.efekt.gain.value = ef; return; }
  m.muzik.gain.setTargetAtTime(mu, c.currentTime, 0.05); m.efekt.gain.setTargetAtTime(ef, c.currentTime, 0.05);
}

// Katman: kendi kazancı olan, yavaşça açılıp kapanan bir ses kaynağı (tema, mekân, gerilim).
function katmanAc(ad, kur, hedef, duzey, sure) {
  const g = ctx.createGain(); g.gain.value = 0.0001; g.connect(hedef);
  const k = kur(ctx, g); g.gain.setTargetAtTime(duzey, ctx.currentTime, sure / 3);
  return { ad, g, k, duzey };
}
function katmanKapat(kat, sure) {
  const t = ctx.currentTime, p = kat.g.gain;
  if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t); else { const v = p.value; p.cancelScheduledValues(t); p.setValueAtTime(v, t); }
  p.setTargetAtTime(0.0001, t, sure / 3);
  sonenler.add(kat);
  setTimeout(() => {
    for (const s of kat.k.kaynaklar || []) { try { s.stop(); } catch (e) { /* zaten durmuş */ } }
    kat.g.disconnect(); sonenler.delete(kat);
  }, sure * 1000 + 600);
}

// İstenen durumu (istek) çalan duruma (aktif) uygular.
function uygula() {
  if (!ctx) return;
  if ((aktif.tema && aktif.tema.ad) !== istek.tema) {
    if (aktif.tema) katmanKapat(aktif.tema, GECIS.tema);
    aktif.tema = istek.tema ? katmanAc(istek.tema, temaKur(istek.tema), mix.muzik, 1, GECIS.tema) : null;
  }
  if ((aktif.mekan && aktif.mekan.ad) !== istek.mekan) {
    if (aktif.mekan) katmanKapat(aktif.mekan, GECIS.mekan);
    aktif.mekan = istek.mekan ? katmanAc(istek.mekan, MEKANLAR[istek.mekan], mix.efekt, 1, GECIS.mekan) : null;
  }
  const gd = istek.gerilim;
  if (gd > 0 && !aktif.gerilim) aktif.gerilim = katmanAc('gerilim', gerilimKur, mix.muzik, gd, GECIS.gerilim);
  else if (gd > 0 && aktif.gerilim.duzey !== gd) { aktif.gerilim.duzey = gd; aktif.gerilim.g.gain.setTargetAtTime(gd, ctx.currentTime, GECIS.gerilim / 3); }
  else if (!gd && aktif.gerilim) { katmanKapat(aktif.gerilim, GECIS.gerilim); aktif.gerilim = null; }
}

// Zamanlayıcı: her 100 ms'de bir, önümüzdeki ~0,35 saniyenin notalarını ve olaylarını zamanlar.
function zamanla() {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime, t0 = Math.max(sonT, now), t1 = now + 0.35;
  if (t1 <= t0) return;
  for (const kat of [aktif.tema, aktif.mekan, aktif.gerilim, ...sonenler]) if (kat) kat.k.tick(t0, t1);
  sonT = t1;
}

// Sekme gizlenince sesi kıs ve bağlamı askıya al; dönünce aç.
function gorunurluk() {
  clearTimeout(askiT);
  if (document.hidden) {
    mix.master.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    askiT = setTimeout(() => { if (document.hidden) ctx.suspend().catch(() => {}); }, 400);
  } else {
    ctx.resume().catch(() => {});
    mix.master.gain.setTargetAtTime(1, ctx.currentTime, 0.15);
  }
}

// Martı kayıtları: yüklenemezse ortam.js martıyı sentezler.
function martiYukle() {
  if (typeof fetch !== 'function') return;
  for (const f of MARTI_DOSYALARI) {
    fetch('./audio/' + f).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then(ab => new Promise((ok, hata) => ctx.decodeAudioData(ab, ok, hata)))
      .then(b => { martilar.push(b); }).catch(() => {});
  }
}

// ---- Dışa açık API ----

// İlk kullanıcı etkileşiminde çağrılır (pointerdown / keydown). Bağlamı kurar ya da askıdaysa sürdürür.
export function sesBaslat() {
  if (!sesVar()) return;
  if (!ctx) {
    try { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); } catch (e) { ctx = null; return; }
    mix = karisim(ctx); duzeyUygula(mix, ctx, true);
    document.addEventListener('visibilitychange', gorunurluk);
    setInterval(zamanla, 100);
    martiYukle(); uygula();
  }
  if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
}
// Ayarlardaki müzik / efekt düzeyi değişince.
export const sesDuzey = () => duzeyUygula();
// Hikâyenin türüne göre müzik teması ('Polisiye' gibi bir tür ya da 'polisiye' gibi bir tema adı).
export function sesTur(tur) { istek.tema = TUR_TEMA[tur] || (TEMALAR[tur] ? tur : null); uygula(); }
// Düğümün mekânı ve ruh hâli: mekân sesi geçişle değişir, 'gergin' / 'gece' gerilim katmanını açar.
export function sesMekan(set, mood) { istek.mekan = MEKANLAR[set] ? set : null; istek.gerilim = GERILIM[mood] || 0; uygula(); }
// Menü: hafif tema, mekân sesi ve gerilim yok.
export function sesMenu() { istek.tema = 'menu'; istek.mekan = null; istek.gerilim = 0; uygula(); }
const tekSes = (f, ...a) => { if (hazir()) f(ctx, mix.efekt, ctx.currentTime + 0.01, ...a); };
export const sesSatir = () => tekSes(satirSesi);
export const sesKarar = () => tekSes(kararSesi);
export const sesOdul = (buyuk = false) => tekSes(odulSesi, buyuk);
export const sesBolumSonu = () => tekSes(bolumSonuSesi);

// ---- Hata ayıklama ve ölçüm ----

// Çalan katmanlar ve bağlamın durumu.
export function sesDurum() {
  return {
    durum: ctx ? ctx.state : 'yok', istek: { ...istek },
    katmanlar: [aktif.tema && 'tema:' + aktif.tema.ad, aktif.mekan && 'mekan:' + aktif.mekan.ad, aktif.gerilim && 'gerilim:' + aktif.gerilim.duzey,
      ...[...sonenler].map(k => 'kapaniyor:' + k.ad)].filter(Boolean),
    martiKayit: martilar.length, muzik: mix ? mix.muzik.gain.value : null, efekt: mix ? mix.efekt.gain.value : null
  };
}
// OfflineAudioContext ile bir sesi oyundaki karıştırıcıdan geçirip ölçer: { rms, tepe }.
// tip: 'tema' | 'mekan' | 'gerilim' | 'arayuz' | 'karisim' (ad = [tema, mekan, arayüz sesi], hepsi aynı anda).
export async function sesOrnekle(tip, ad, sure = 4, sr = 22050) {
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const c = new OAC(2, Math.floor(sr * sure), sr), m = karisim(c); duzeyUygula(m, c, true);
  const ARAYUZ = { satir: satirSesi, karar: kararSesi, odul: odulSesi, bolumSonu: bolumSonuSesi };
  const kur = (t, a) => {
    if (t === 'tema') temaKur(a)(c, m.muzik).tick(0, sure);
    else if (t === 'mekan') MEKANLAR[a](c, m.efekt).tick(0, sure);
    else if (t === 'gerilim') gerilimKur(c, m.muzik).tick(0, sure);
    else if (t === 'arayuz') ARAYUZ[a](c, m.efekt, 0.05);
  };
  if (tip === 'karisim') { kur('tema', ad[0]); kur('mekan', ad[1]); kur('gerilim'); kur('arayuz', ad[2] || 'odul'); } else kur(tip, ad);
  const b = await c.startRendering();
  let top = 0, n = 0, tepe = 0;
  for (let ch = 0; ch < b.numberOfChannels; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) { const v = d[i]; top += v * v; n++; if (Math.abs(v) > tepe) tepe = Math.abs(v); } }
  return { rms: Math.sqrt(top / n), tepe };
}
