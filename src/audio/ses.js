// Ses motoru: AudioContext, karıştırıcı (müzik / efekt / ortam / arayüz + yankı yolları), zamanlayıcı,
// müzik ve ortam seçimi (tür + ruh hâli + mekân), konuşma sırasında müziği kısma (ducking) ve oyunun kullandığı küçük API.
// Tarayıcı kuralı gereği AudioContext ilk dokunuşta (sesBaslat) kurulur. O zamana kadar gelen istekler hatırlanır
// ve ses başlayınca uygulanır. DOM ya da Web Audio yoksa (Node testleri) bütün fonksiyonlar sessizce hiçbir şey yapmaz.
import { ayar } from '../engine/progress.js';
import { S } from '../engine/state.js';
import { TEMALAR, temaKur, temaYanki } from './muzik.js';
import { MEKANLAR, HAVALAR, SET_ORTAM, disMi, martilar } from './ortam.js';
import { satirSesi, kararSesi, delilSesi, guvenSesi, mesajGeldiSesi, mesajGittiSesi, odulSesi, bolumSonuSesi } from './arayuz.js';
import { yankiTepki } from './sentez.js';
import { anlaticiKonusuyor } from './anlatici.js';
import { muzikKaydiVar, ortamKaydiVar, muzikKayitKur, ortamKayitKur, kayitDurum, kayitYukle, MUZIK_KAZANC, ORTAM_KAZANC } from './kayit.js';
import { MUZIK_KAYITLARI, ORTAM_KAYITLARI } from './kayitlar.js';
import { efektleriYukle, efektCal } from './efekt.js';

// Hikâyelerin `tur` alanı -> müzik teması. Listede yoksa anahtar sözcükle tahmin edilir (turTema).
export const TUR_TEMA = {
  'Yalı draması': 'dram', 'Polisiye': 'polisiye', 'Cinayet': 'polisiye', 'Fantastik gençlik': 'fantastik', 'Mafya draması': 'mafya',
  'Romantik komedi': 'komedi', 'Aile komedisi · romantik': 'komedi', 'Ofis dramı · romantik komedi': 'komedi',
  'Gerilim': 'gerilim', 'Gündelik dram': 'lofi', 'Kampüs gizemi': 'gizem', 'Romantik dram': 'romantik'
};
function turTema(tur) {
  if (!tur) return null;
  if (TUR_TEMA[tur]) return TUR_TEMA[tur];
  if (TEMALAR[tur]) return tur;
  const t = String(tur).toLocaleLowerCase('tr');
  for (const [re, ad] of [[/komedi/, 'komedi'], [/gizem|sır/, 'gizem'], [/polis|cinayet|dedektif/, 'polisiye'], [/gerilim|korku/, 'gerilim'],
    [/fantastik|büyü/, 'fantastik'], [/mafya/, 'mafya'], [/romant|aşk/, 'romantik'], [/dram/, 'dram']]) if (re.test(t)) return ad;
  return 'lofi';
}
// Ruh hâli -> tema (türün temasının yerine geçer). gergin: hafif türlerde gizem, diğerlerinde gerilim.
const YUMUSAK = new Set(['komedi', 'lofi', 'lofi_sakin', 'romantik']);
const MOOD_TEMA = { yangin: 'gerilim', sihir: 'gizem', sualti: 'gizem', safak: 'safak', disko: 'lofi' };
// Mekân -> tema, yalnızca listelenen türlerde (ör. romantik komedide kafe lo-fi olur, mafyada olmaz).
const SET_TEMA = {
  kafe: [['lofi', 'romantik', 'komedi', 'dram'], 'lofi'], ofis: [['lofi', 'dram'], 'lofi'],
  ev: [['lofi'], 'lofi_sakin'], apartman: [['lofi'], 'lofi_sakin'], hastane: [['lofi', 'komedi', 'romantik'], 'dram']
};
// Müziğin rengi (alçak geçiren süzgeç): gece ve yağmurda daha boğuk.
const RENK = { gece: 2600, yagmur: 3400, sualti: 1400 };
// Ducking: anlatıcı konuşurken / karakter satırı yazılırken müzik bus'ının hedef kazancı.
const DUCK = { anlatici: 0.4, diyalog: 0.72 };
// Kaydırıcı 1'deyken bus kazançları; müzik konuşmanın arkasında kalsın diye düşük.
const MUZIK_KAT = 1, EFEKT_KAT = 0.9, ORTAM = 1.4, ARAYUZ = 1.5;
const GECIS = { tema: 3, mekan: 2, hava: 2.5 };
const TEMA_EN_AZ = 8, TEMA_BEKLE = 1.2;   // bir tema en az bu kadar çalar; istek bu kadar sabit kalmalı

let ctx = null, mix = null, sonT = 0, askiT = 0, sonDuck = 1;
const istek = { menu: true, taban: null, set: null, mood: null, istenen: null, istenenT: 0 };
const aktif = { tema: null, mekan: null, hava: null };     // { ad, g, k, t0 }
const sonenler = new Set();                                // kısılmakta olan katmanlar (geçiş)

const sesVar = () => typeof window !== 'undefined' && typeof document !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
const sinir = (v, d) => (typeof v === 'number' && isFinite(v) ? Math.min(1, Math.max(0, v)) : d);
const hazir = () => !!ctx && ctx.state === 'running' && !document.hidden;

// Karıştırıcı:
//   tema katmanları -> muzik (kaydırıcı) -> renk (alçak geçiren) -> duck -> master
//   tema katmanları -> gönderim -> salon yankısı (üretilmiş impuls, ConvolverNode) -> muzik
//   ortam -> efekt (kaydırıcı) -> master;  arayüz -> efekt + oda yankısı -> efekt
//   master -> sıkıştırıcı (tepe sınırlayıcı) -> hoparlör
export function karisim(c, ops = {}) {
  const k = n => { const g = c.createGain(); g.gain.value = n; return g; };
  const master = k(1), muzik = k(1), efekt = k(1), duck = k(1), ortam = k(ORTAM), arayuz = k(ARAYUZ);
  const renk = c.createBiquadFilter(); renk.type = 'lowpass'; renk.frequency.value = 18000; renk.Q.value = 0.5;
  const yankiM = c.createConvolver(); yankiM.buffer = yankiTepki(c, 2.8, 0.45, 0.025); const yMg = k(0.55);
  const yankiE = c.createConvolver(); yankiE.buffer = yankiTepki(c, 1.1, 0.6, 0.01); const yEs = k(0.22);
  muzik.connect(renk); renk.connect(duck); duck.connect(master);
  yankiM.connect(yMg); yMg.connect(muzik);
  ortam.connect(efekt); arayuz.connect(efekt); arayuz.connect(yEs); yEs.connect(yankiE); yankiE.connect(efekt);
  efekt.connect(master);
  if (ops.limitsiz) master.connect(c.destination);
  else {
    const lim = c.createDynamicsCompressor();
    lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.25;
    master.connect(lim); lim.connect(c.destination);
  }
  return { master, muzik, efekt, ortam, arayuz, renk, duck, yankiM };
}
function duzeyUygula(m = mix, c = ctx, ani = false) {
  if (!m) return;
  const mu = sinir(ayar.muzik, 0.6) * MUZIK_KAT, ef = sinir(ayar.efekt, 0.8) * EFEKT_KAT;
  if (ani) { m.muzik.gain.value = mu; m.efekt.gain.value = ef; return; }
  m.muzik.gain.setTargetAtTime(mu, c.currentTime, 0.05); m.efekt.gain.setTargetAtTime(ef, c.currentTime, 0.05);
}

// Katman: kendi kazancı olan, yavaşça açılıp kapanan bir ses kaynağı (tema, mekân, hava).
function katmanAc(c, m, ad, kur, hedef, sure, gonderim = 0) {
  const g = c.createGain(); g.gain.value = 0.0001; g.connect(hedef);
  if (gonderim) { const s = c.createGain(); s.gain.value = gonderim; g.connect(s); s.connect(m.yankiM); }
  const k = kur(c, g); g.gain.setTargetAtTime(1, c.currentTime, sure / 3);
  return { ad, g, k, t0: c.currentTime };
}
function katmanKapat(kat, sure) {
  const t = ctx.currentTime, p = kat.g.gain;
  if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t); else { const v = p.value; p.cancelScheduledValues(t); p.setValueAtTime(v, t); }
  p.setTargetAtTime(0.0001, t, sure / 4);
  sonenler.add(kat);
  if (kat.k.kapat) kat.k.kapat();
  setTimeout(() => {
    for (const s of kat.k.kaynaklar || []) { try { s.stop(); } catch (e) { /* zaten durmuş */ } }
    kat.g.disconnect(); sonenler.delete(kat);
  }, sure * 1000 + 800);
}
// Tema: kayıtlı parça varsa onu çalar (yüklenemezse sentez temaya düşer); sentez yolu offline ölçüm (sesOrnekle) için de kullanılır.
const sentezTemaKatmani = (c, m, ad, sure) => katmanAc(c, m, ad, temaKur(ad), m.muzik, sure, temaYanki(ad));
const temaKatmani = (c, m, ad, sure) => (muzikKaydiVar(ad)
  ? katmanAc(c, m, ad, muzikKayitKur(ad, temaKur(ad), { hedef: m.yankiM, miktar: temaYanki(ad) }), m.muzik, sure)
  : sentezTemaKatmani(c, m, ad, sure));
// Ortam: deniz, sokak, kafe ve yağmur için gerçek kayıt (yüklenemezse sentez); içeride yağmur boğuk duyulur.
const mekanKatmani = (c, m, anahtar, sure, sentez = false) => {
  const [ad, gece] = anahtar.split(':'), yedek = (x, o) => MEKANLAR[ad](x, o, { gece: gece === 'gece' });
  return katmanAc(c, m, anahtar, !sentez && ortamKaydiVar(ad) ? ortamKayitKur(ad, yedek) : yedek, m.ortam, sure);
};
const havaKatmani = (c, m, anahtar, sure, sentez = false) => {
  const [ad, dis] = anahtar.split(':'), yedek = (x, o) => HAVALAR[ad](x, o, { dis: dis === 'dis' });
  if (sentez || !ortamKaydiVar(ad)) return katmanAc(c, m, anahtar, yedek, m.ortam, sure);
  return katmanAc(c, m, anahtar, (x, o) => {
    if (dis === 'dis') return ortamKayitKur(ad, yedek)(x, o);
    const lp = x.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.connect(o);
    return ortamKayitKur(ad, (y, h) => HAVALAR[ad](y, h, { dis: false }))(x, lp);
  }, m.ortam, sure);
};

// İstekten çalınması gereken tema / ortam / hava.
function istenenTema() {
  if (istek.menu) return 'menu';
  const taban = istek.taban, mood = istek.mood;
  if (!taban) return null;
  if (mood === 'gergin') return YUMUSAK.has(taban) ? 'gizem' : 'gerilim';
  if (mood === 'sihir' && taban === 'fantastik') return taban;
  if (MOOD_TEMA[mood]) return MOOD_TEMA[mood];
  const st = SET_TEMA[istek.set];
  if (st && st[0].includes(taban)) return st[1];
  return taban;
}
function istenenOrtam() {
  if (istek.menu) return { mekan: null, hava: null };
  const ad = SET_ORTAM[istek.set] || SET_ORTAM[istek.mood] || null;
  const mekan = ad ? ad + (istek.mood === 'gece' ? ':gece' : '') : null;
  const hava = istek.mood === 'yagmur' ? 'yagmur' + (ad && disMi(ad) ? ':dis' : '') : istek.mood === 'yangin' ? 'ates' : null;
  return { mekan, hava };
}

// İstenen durumu çalan duruma uygular. Tema değişimi bir süre beklenir (hızlı düğüm geçişlerinde müzik zıplamasın).
function uygula() {
  if (!ctx) return;
  // Bellek: düzeyi sıfır olan katman hiç kurulmaz (çözülmüş bir müzik kaydı ~47 MB); düzey açılınca 100 ms içinde
  // yumuşakça başlar, sıfırlanınca söner ve tamponu bırakılır. Müzik müzik kaydırıcısına, ortam ve hava efekte bağlı.
  const muzikVar = sinir(ayar.muzik, 0.6) > 0, ortamVar = sinir(ayar.efekt, 0.8) > 0;
  const now = ctx.currentTime, tema = muzikVar ? istenenTema() : null;
  if (tema !== istek.istenen) { istek.istenen = tema; istek.istenenT = now; }
  const akt = aktif.tema && aktif.tema.ad;
  if (tema !== akt) {
    const hemen = !aktif.tema || !tema || akt === 'menu' || tema === 'menu';
    if (hemen || (now - istek.istenenT >= TEMA_BEKLE && now - aktif.tema.t0 >= TEMA_EN_AZ)) {
      if (aktif.tema) katmanKapat(aktif.tema, GECIS.tema);
      aktif.tema = tema ? temaKatmani(ctx, mix, tema, GECIS.tema) : null;
    }
  }
  const { mekan, hava } = ortamVar ? istenenOrtam() : { mekan: null, hava: null };
  if ((aktif.mekan && aktif.mekan.ad) !== mekan) {
    if (aktif.mekan) katmanKapat(aktif.mekan, GECIS.mekan);
    aktif.mekan = mekan ? mekanKatmani(ctx, mix, mekan, GECIS.mekan) : null;
  }
  if ((aktif.hava && aktif.hava.ad) !== hava) {
    if (aktif.hava) katmanKapat(aktif.hava, GECIS.hava);
    aktif.hava = hava ? havaKatmani(ctx, mix, hava, GECIS.hava) : null;
  }
  const r = (!istek.menu && RENK[istek.mood]) || 18000;
  mix.renk.frequency.setTargetAtTime(r, now, 1.2);
}

// Ducking: anlatıcı konuşuyorsa (dosya ya da TTS) ya da karakter satırı yazılıyorsa müziği kıs.
function konusmaDuzeyi() {
  let konusuyor = false; try { konusuyor = anlaticiKonusuyor(); } catch (e) { /* yok say */ }
  if (konusuyor) return DUCK.anlatici;
  if (S.playing && S.yaziyor && S.speaker) return DUCK.diyalog;
  return 1;
}
function duckGuncelle() {
  const h = konusmaDuzeyi();
  if (h === sonDuck) return;
  // Kısma hızlı (~0,1 sn), geri açma yavaş (~0,7 sn): pompalama duyulmasın.
  mix.duck.gain.setTargetAtTime(h, ctx.currentTime, h < sonDuck ? 0.08 : 0.45);
  mix.ortam.gain.setTargetAtTime(ORTAM * (h < 0.5 ? 0.75 : 1), ctx.currentTime, 0.3);
  sonDuck = h;
}

// Zamanlayıcı: her 100 ms'de bir, önümüzdeki ~0,35 saniyenin notalarını ve olaylarını zamanlar.
function zamanla() {
  if (!ctx || ctx.state !== 'running') return;
  uygula(); duckGuncelle();
  const now = ctx.currentTime, t0 = Math.max(sonT, now), t1 = now + 0.35;
  if (t1 <= t0) return;
  for (const kat of [aktif.tema, aktif.mekan, aktif.hava, ...sonenler]) if (kat && kat.k.tick) kat.k.tick(t0, t1);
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

// ---- Dışa açık API ----

// İlk kullanıcı etkileşiminde çağrılır (pointerdown / keydown / touchend). Bağlamı kurar ya da askıdaysa sürdürür.
export function sesBaslat() {
  if (!sesVar()) return;
  if (!ctx) {
    try { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC({ latencyHint: 'playback' }); } catch (e) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e2) { ctx = null; return; }
    }
    mix = karisim(ctx); duzeyUygula(mix, ctx, true);
    document.addEventListener('visibilitychange', gorunurluk);
    setInterval(zamanla, 100);
    uygula();
    efektleriYukle(ctx);   // kayıtlı efektler (public/efekt/) arka planda
  }
  if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
}
// Ayarlardaki müzik / efekt düzeyi değişince.
export const sesDuzey = () => duzeyUygula();
// Hikâyenin türüne göre müzik ('Polisiye' gibi bir tür ya da 'polisiye' gibi bir tema adı).
export function sesTur(tur) { istek.menu = false; istek.taban = turTema(tur); uygula(); }
// Düğümün mekânı ve ruh hâli: ortam sesi geçişle değişir; ruh hâli / mekân müziği seçer.
export function sesMekan(set, mood) { istek.menu = false; istek.set = set || null; istek.mood = mood || null; uygula(); }
// Menü: hafif tema, ortam sesi yok.
export function sesMenu() { istek.menu = true; istek.set = null; istek.mood = null; uygula(); }

const sonCalma = {};
const tekSes = (ad, ara, f, ...a) => {
  if (!hazir()) return;
  const t = ctx.currentTime; if (sonCalma[ad] && t - sonCalma[ad] < ara) return; sonCalma[ad] = t;
  f(ctx, mix.arayuz, t + 0.01, ...a);
};
// Kayıtlı efekt (public/efekt/, efekt.js) hazırsa onu çalar, değilse sentez yedeğini (arayuz.js).
const kayitliSes = (ad, ara, efekt, yedek, ...a) => tekSes(ad, ara, (c, out, t, ...b) => {
  if (!efektCal(c, mix.efekt, t, efekt)) yedek && yedek(c, out, t, ...b);
}, ...a);
export const sesSatir = () => tekSes('satir', 0.05, satirSesi);
export const sesKarar = (onemli = false) => (onemli ? kayitliSes('karar', 0.1, 'karar', kararSesi, true) : tekSes('karar', 0.1, kararSesi, false));
export const sesDelil = () => kayitliSes('delil', 0.4, 'delil', delilSesi);
export const sesGuven = (yon = 1) => tekSes('guven', 0.4, guvenSesi, yon);
export const sesMesaj = (ben = false) => (ben ? kayitliSes('mesajGit', 0.2, 'mesaj_giden', mesajGittiSesi) : kayitliSes('mesajGel', 0.25, 'mesaj_sohbet', mesajGeldiSesi));
export const sesOdul = (buyuk = false) => tekSes('odul', 0.5, odulSesi, buyuk);
export const sesBolumSonu = () => kayitliSes('bolumSonu', 1, 'cliffhanger', bolumSonuSesi);
// Bölüm açılış kartı: whoosh (kayıt yoksa sessiz).
export const sesAcilis = () => kayitliSes('acilis', 2, 'whoosh', null);
// Metindeki olayın sesi (kapı çaldı, telefon titredi...): efekt.js olayEfekti ile seçilir. Aynı efekt en az 12 sn,
// iki olay sesi arası en az 3 sn; kayıt yoksa sessiz (bu olayların sentez yedeği yok).
let sonOlay = -1e9;
export function sesOlay(efekt) {
  if (!efekt || !hazir() || ctx.currentTime - sonOlay < 3) return false;
  const t = ctx.currentTime; if (sonCalma['olay_' + efekt] && t - sonCalma['olay_' + efekt] < 12) return false;
  if (!efektCal(ctx, mix.efekt, t + 0.25, efekt, 0.8)) return false;
  sonCalma['olay_' + efekt] = t; sonOlay = t; return true;
}

// ---- Hata ayıklama ve ölçüm ----

// Çalan katmanlar, bağlamın durumu ve düğüm sayısı göstergeleri.
export function sesDurum() {
  return {
    durum: ctx ? ctx.state : 'yok', istek: { ...istek, istenen: istenenTema(), ...istenenOrtam() },
    katmanlar: [aktif.tema && 'tema:' + aktif.tema.ad, aktif.mekan && 'mekan:' + aktif.mekan.ad, aktif.hava && 'hava:' + aktif.hava.ad,
      ...[...sonenler].map(k => 'kapaniyor:' + k.ad)].filter(Boolean),
    martiKayit: martilar.length, kayit: { ...kayitDurum }, muzik: mix ? mix.muzik.gain.value : null, efekt: mix ? mix.efekt.gain.value : null,
    duck: mix ? mix.duck.gain.value : null, renk: mix ? mix.renk.frequency.value : null, zaman: ctx ? ctx.currentTime : 0
  };
}
// OfflineAudioContext ile bir sesi oyundaki karıştırıcıdan geçirip ölçer: { rms, tepe, rmsDb, tepeDb, klip }.
// tip: 'tema' | 'mekan' | 'hava' | 'arayuz' | 'karisim' (ad = [tema, mekan, arayüz sesi], hepsi aynı anda).
// ops.limitsiz: sınırlayıcıyı devre dışı bırakır (ham tepe seviyesini görmek için).
export async function sesOrnekle(tip, ad, sure = 4, sr = 22050, ops = {}) {
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const c = new OAC(2, Math.floor(sr * sure), sr), m = karisim(c, ops); duzeyUygula(m, c, true);
  const ARAYUZ = { satir: satirSesi, karar: kararSesi, onemliKarar: (x, o, t) => kararSesi(x, o, t, true), delil: delilSesi, guven: guvenSesi,
    guvenAz: (x, o, t) => guvenSesi(x, o, t, -1), mesajGeldi: mesajGeldiSesi, mesajGitti: mesajGittiSesi, odul: odulSesi, bolumSonu: bolumSonuSesi };
  const kur = (t, a) => {
    let kat = null;
    if (t === 'tema' || t === 'gerilim') kat = sentezTemaKatmani(c, m, t === 'gerilim' ? 'gerilim' : a, 0.01);
    else if (t === 'mekan') kat = mekanKatmani(c, m, SET_ORTAM[a] && !MEKANLAR[a] ? SET_ORTAM[a] : a, 0.01, true);
    else if (t === 'hava') kat = havaKatmani(c, m, a, 0.01, true);
    else if (t === 'arayuz') ARAYUZ[a](c, m.arayuz, 0.05);
    if (kat) { kat.g.gain.cancelScheduledValues(0); kat.g.gain.value = 1; kat.k.tick(0, sure); }
  };
  if (tip === 'kayit') {   // kayıt, aynı karıştırıcıdan: ad = tema adı (ilk parça) ya da 'ortam:deniz' gibi
    const [o, oad] = ad.split(':'), ort = o === 'ortam' && ORTAM_KAYITLARI[oad];
    const b = await kayitYukle(c, ort ? ort.dosya : MUZIK_KAYITLARI[ad][0].dosya), s = c.createBufferSource(), g = c.createGain();
    g.gain.value = ort ? ORTAM_KAZANC * (ort.kazanc || 1) : MUZIK_KAZANC; s.buffer = b; s.connect(g); g.connect(ort ? m.ortam : m.muzik);
    s.start(0, ort ? 0 : Math.min(20, b.duration / 4));
  } else if (tip === 'karisim') { kur('tema', ad[0]); if (ad[1]) kur('mekan', ad[1]); kur('arayuz', ad[2] || 'odul'); } else kur(tip, ad);
  const b = await c.startRendering();
  let top = 0, n = 0, tepe = 0, klip = 0;
  for (let ch = 0; ch < b.numberOfChannels; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) { const v = d[i]; top += v * v; n++; const a = Math.abs(v); if (a > tepe) tepe = a; if (a >= 0.999) klip++; } }
  const rms = Math.sqrt(top / n), db = v => (v > 0 ? Math.round(20 * Math.log10(v) * 10) / 10 : -Infinity);
  return { rms, tepe, rmsDb: db(rms), tepeDb: db(tepe), klip };
}
