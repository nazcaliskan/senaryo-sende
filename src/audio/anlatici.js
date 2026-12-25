import { ayar } from '../engine/progress.js';
import { fmt } from '../avatar/profil.js';
import { planBul, sesAnahtari, OZEL_SES, CUMLE_ARASI, DIZIN_KLASOR, planSuresi } from './ses_arsivi.js';
import { PROFILLER, profilAnahtari } from './anlatici_sesleri.js';
import { karakterSesi, ESLEME } from './karakter_sesleri.js';
import { havuzKur } from './ses_havuzu.js';

// Seslendirme: anlatıcı ve karakter satırlarının önceden üretilmiş (ElevenLabs) ses dosyaları çalınır.
// Dosyalar public/ses/<hikâye id>/ altında. Hangi satırın hangi kayıtla çalınacağını ses arşivi belirler
// (src/audio/ses_arsivi.js): bölüm açılırken hikâyenin anlatıcı ve karakter seslerinin dizinleri (public/ses/dizin/)
// yüklenir; satır, aynı sesle aynı metni taşıyan bir kayıtla (herhangi bir hikâyeden) ya da her cümlesi aynı sesle
// arşivde varsa cümle cümle çalınır. Kaydı olmayan satır sessiz kalır (altyazı + ağız hareketi). Tarayıcının konuşma sentezi (speechSynthesis, robotik
// ses) hiç kullanılmaz.
// Ayarlar: ayar.seslendirme === false ya da ayar.anlatici (düzey) 0 ise hepsi susar.
//
// Sağlamlık (Aralık 2026, "sesler robotik" bildirimi): önceden ses dosyası çalınamayınca (iOS'ta AudioContext kilitli,
// zil düğmesi sessizde Web Audio susar, decodeAudioData hatası, yavaş ağ) anlatıcı satırı tarayıcı TTS'ine düşüyordu;
// seslendirilmemiş bölümlerde (2-10) bütün anlatım TTS idi. TTS kaldırıldı. Şimdi:
//   - iOS'ta dosyalar <audio> öğesiyle çalınır (medya oturumu zil düğmesinden etkilenmez); diğerlerinde Web Audio,
//   - ses dizinleri bölüm açılırken yüklenir; satır dizinden önce gelirse en çok MANIFEST_BEKLE kadar beklenir,
//   - ilk dokunuşta AudioContext açılır, sessiz tampon ve sessiz <audio> çalınır (iOS kilidi), Safari'de
//     navigator.audioSession 'playback' yapılır (zil düğmesi sessizdeyken de duyulur),
//   - Web Audio çözemezse ya da bağlam açılmazsa aynı dosya <audio> ile çalınır; o da olmazsa satır sessiz akar,
//   - her çalmanın güvenlik zaman aşımı vardır (süre + 1,5 sn; süre bilinmiyorsa metin uzunluğundan): ses bitti
//     olayı gelmese de satır asla sonsuza dek beklemez.
const dizinSoz = {}, dizinler = {}, hazir = {}, planlar = new Map();
const MANIFEST_BEKLE = 2500, GUVENLIK_PAYI = 1.5;

// Satır kimliği: metnin FNV-1a özeti (betik de aynısını kullanır).
export function satirKimligi(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
export const satirAnahtari = (k, metin) => (k === '*' ? satirKimligi(metin) : satirKimligi(k + '|' + metin));
const idOf = w => (typeof w === 'string' ? w : w && w.id);
const duzey = () => (ayar.seslendirme === false ? 0 : typeof ayar.anlatici === 'number' ? ayar.anlatici : 0.9);
// iOS / iPadOS (masaüstü kimliğiyle gelen iPad dahil): Web Audio, zil düğmesi sessizdeyken susar; <audio> susmaz.
export const iosMu = () => typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
  (/Macintosh/i.test(navigator.userAgent || '') && (navigator.maxTouchPoints || 0) > 1));
const elTercih = () => iosMu() || !webAudio;
// Akıcı anlatımda <audio> yolunda (iPhone/iPad) seslendirme biraz hızlı çalınır; perde korunur (preservesPitch).
// Ölçüm (Aralık 2026): ElevenLabs okuması altyazı okumasından ~1,5 kat yavaştı; "çok konuşuyor, basıyorsun"
// bildiriminin baş nedeni. Web Audio yolunda (masaüstü) hız 1 kalır: AudioBufferSource hızlanınca perde de yükselir.
export const SES_HIZI = 1.25;
export const sesHizi = () => (ayar.anlatim === 'tam' ? 1 : SES_HIZI);

// Testler ve tanı için: hangi yolla kaç satır çalındı.
// satir: satır düzeyinde (bütün kayıt), cumle: cümle düzeyinde (arşivden cümle cümle) çalınan satır sayısı.
// hazir: <audio> yolunda önceden yüklenmiş (havuzda hazır) öğeden başlayan satır sayısı.
export const sesIstatistik = { webaudio: 0, html: 0, hazir: 0, hata: 0, sessiz: 0, zamanAsimi: 0, satir: 0, cumle: 0, son: null, sonYol: null };

// Konuşanın ses dizini anahtarı: anlatıcıda hikâyenin anlatıcı sesi, karakterde kadrodaki sesi (yoksa null).
export function konusanSesi(w, k) {
  const id = idOf(w); if (!id) return null;
  if (k === '*') { const p = PROFILLER[profilAnahtari(w)]; return p ? sesAnahtari('a', p.elevenlabs.id) : null; }
  const v = karakterSesi(id, k); return v ? sesAnahtari('k', v, OZEL_SES[id + '.' + k]) : null;
}
function dizinYukle(a) {
  if (!dizinSoz[a]) dizinSoz[a] = fetch('./' + DIZIN_KLASOR + '/' + a + '.json').then(r => (r.ok ? r.json() : null)).catch(() => null).then(d => (dizinler[a] = d || { d: [], s: {}, c: {} }));
  return dizinSoz[a];
}
// Hikâyenin ses dizinlerini yükler (bölüm açılırken çağrılır); söz, hepsi geldiğinde (ya da yoksa boş) çözülür.
export function anlaticiHazirla(w) {
  const id = idOf(w); if (!id) return Promise.resolve({});
  kilitHazirla();
  const anahtarlar = new Set([konusanSesi(w, '*'), ...Object.keys(ESLEME[id] || {}).map(k => konusanSesi(w, k))].filter(Boolean));
  const soz = Promise.all([...anahtarlar].map(dizinYukle)).then(() => (hazir[id] = true));
  return soz;
}
// Satırın çalma planı (src/audio/ses_arsivi.js planBul): { tur: 'satir'|'cumle', parcalar: [{ url, bas, son }] } ya da null.
export function satirPlani(w, k, metin) {
  const a = konusanSesi(w, k), d = a && dizinler[a]; if (!d || !metin) return null;
  const an = a + '|' + metin; if (planlar.has(an)) return planlar.get(an);
  const p = planBul(d, metin), plan = p && { tur: p.tur, parcalar: p.parcalar.map(x => ({ url: './ses/' + x.dosya, bas: x.bas, son: x.son })) };
  planlar.set(an, plan); if (planlar.size > 400) planlar.delete(planlar.keys().next().value);
  return plan;
}
// Satırın (ilk) ses dosyasının adresi (yoksa null). k: konuşan ('*' anlatıcı), metin: ham satır metni.
export function satirSesi(w, k, metin) { const p = satirPlani(w, k, metin); return p ? p.parcalar[0].url : null; }

// ---- Web Audio çalıcı ----
const webAudio = typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
let sctx = null, sCikis = null, sAnaliz = null, analizVeri = null, genlik = 0, genlikT = 0;
function baglam() {
  if (sctx || !webAudio) return sctx;
  try { sctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return (sctx = null); }
  sCikis = sctx.createGain(); sAnaliz = sctx.createAnalyser(); sAnaliz.fftSize = 512; sAnaliz.smoothingTimeConstant = 0.2;
  sCikis.connect(sAnaliz); sAnaliz.connect(sctx.destination);
  analizVeri = new Uint8Array(sAnaliz.fftSize);
  // Sekme gizlenince konuşma da durur (otomatik akış zaten bekler), dönünce kaldığı yerden sürer.
  document.addEventListener('visibilitychange', () => {
    if (!sctx) return;
    if (document.hidden) sctx.suspend().catch(() => {}); else sctx.resume().catch(() => {});
  });
  return sctx;
}
// Sekme gizlenince <audio> konuşması da durur, dönünce kaldığı yerden sürer (Web Audio bağlamından bağımsız).
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (calan && calan.el && !calan.el.paused) { calan.el.pause(); calan.gizliDurdu = true; } }
  else if (calan && calan.gizliDurdu) { calan.gizliDurdu = false; if (calan.devam) calan.devam(); else if (calan.el) calan.el.play().catch(() => {}); }
});
// Yeniden kullanılan <audio> öğeleri havuzu (src/audio/ses_havuzu.js): sonraki satırların dosyaları boştaki öğelere
// önceden yüklenir, satır gelince hazır öğe hemen çalar. iOS bir medya öğesine ancak kullanıcı hareketiyle bir kez
// çaldırıldıktan sonra kendiliğinden çalma izni verir: ilk dokunuşta bütün öğeler (sessizce) "ısıtılır".
export const havuz = havuzKur(() => { if (typeof Audio === 'undefined') return null; const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); return a; });
const mutlak = u => { try { return new URL(u, location.href).href; } catch (e) { return u; } };
// 0,05 sn'lik sessiz WAV (veri adresi): kilit açma için.
function sessizWav() {
  const n = 1102, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), y = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  y(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); y(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 22050, true); v.setUint32(28, 44100, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); y(36, 'data'); v.setUint32(40, n * 2, true);
  let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
  return 'data:audio/wav;base64,' + btoa(s);
}
// Mobil tarayıcılar sesi ancak bir kullanıcı hareketinden sonra açar: her dokunuşta (bağlam çalışana kadar) bağlamı
// sürdür, sessiz bir tampon çal; ilk dokunuşta yedek <audio> öğesini de ısıt. Safari 16.4+: ses oturumu 'playback'
// (iPhone'un zil düğmesi sessizdeyken Web Audio susar; medya oturumu düğmeden etkilenmez).
let kilitKuruldu = false;
// Öğeyi kullanıcı hareketi içinde sessizce çalıp durdur (iOS kilidi). Dosyası önceden yüklenmişse o dosya (tamponu
// kaybolmasın), değilse sessiz WAV çalınır.
function oIsit(o) {
  const el = o.el, url = o.url, bas = o.bas;
  o.isindi = true;
  try {
    el.muted = true;
    if (!url) el.src = sessizWav();
    const sus = el.src, p = el.play();
    const bitir = () => { el.muted = false; if (o.calan) return; if (el.src === sus) { el.pause(); if (url) { try { el.currentTime = bas; } catch (e) { /* meta veri yok */ } } } };
    if (p && p.then) p.then(bitir, () => { el.muted = false; if (!o.calan && el.src === sus) o.isindi = false; }); else bitir();
  } catch (e) { el.muted = false; o.isindi = false; }
}
export const sesKilidiAcik = () => !!sctx && sctx.state === 'running';
function kilitHazirla() {
  if (kilitKuruldu || typeof window === 'undefined') return; kilitKuruldu = true;
  const ac = () => {
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) { /* desteklenmiyor */ }
    const c = baglam();
    if (c) { try { if (c.state !== 'running') c.resume().catch(() => {}); const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) { /* yok say */ } }
    for (const o of havuz.hepsi()) if (!o.isindi && !o.calan) oIsit(o);
    const isindi = havuz.ogeler.length > 0 && havuz.ogeler.every(o => o.isindi);
    if (c && c.state === 'running' && isindi) for (const t of ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click']) window.removeEventListener(t, ac, true);
  };
  for (const t of ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click']) window.addEventListener(t, ac, true);
}
kilitHazirla();

// İndirilmiş + çözülmüş tamponlar (en son kullanılan birkaç tanesi).
const tamponlar = new Map(), EN_COK = 12, onIndirilen = new Set();
function yukle(url) {
  const v = tamponlar.get(url); if (v) { v.t = performance.now(); return v.p; }
  const c = baglam(); if (!c) return Promise.reject(new Error('web audio yok'));
  const p = fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
    .then(ab => new Promise((ok, red) => { let q; try { q = c.decodeAudioData(ab, ok, red); } catch (e) { red(e); } if (q && q.then) q.then(ok, red); }));
  p.catch(() => tamponlar.delete(url));
  tamponlar.set(url, { p, t: performance.now() });
  if (tamponlar.size > EN_COK) { const eski = [...tamponlar.entries()].sort((a, b) => a[1].t - b[1].t)[0]; if (eski[0] !== url) tamponlar.delete(eski[0]); }
  return p;
}
// Sonraki satırın sesini önceden hazırla (satır: [konuşan, metin]). <audio> yolunda ilk parçanın dosyası boştaki bir
// havuz öğesine yüklenir ve parçanın başına sarılır (satır gelince hemen çalar); diğer parçaların dosyaları HTTP
// önbelleğine indirilir. Web Audio yolunda bütün parçaların tamponları indirilip çözülür (bağlam henüz açılmamış olsa da:
// askıdaki bağlam da çözer). zayif: sonraki düğümün/bölümün ilk satırı (bu düğümün sonraki satırlarının öğelerini almaz).
// <audio> yolunda yükleme ON_GECIKME ms sonra başlar: satırın kendi sesi önce başlasın (yeni medya öğesi kurmak ana iş
// parçacığında iş; aynı anda yapılınca çalan satırın başlaması gecikiyordu: ölçümde 'playing' olayı 20-350 ms geç).
const ON_GECIKME = 300, onIsler = [];
let onT = 0;
function sonraHazirla(url, bas, zayif) {
  onIsler.push([url, bas, zayif]);
  if (!onT) onT = setTimeout(() => { onT = 0; for (const a of onIsler.splice(0)) havuz.hazirla(...a); }, ON_GECIKME);
}
export function seslendirmeOnYukle(w, satir, zayif = false) {
  if (!satir || !duzey()) return;
  const plan = satirPlani(w, satir[0], satir[1]); if (!plan) return;
  if (elTercih()) {
    const p0 = plan.parcalar[0]; sonraHazirla(mutlak(p0.url), p0.bas || 0, zayif);
    for (const url of new Set(plan.parcalar.slice(1).map(p => p.url))) if (url !== p0.url && !onIndirilen.has(url)) { onIndirilen.add(url); fetch(url).then(r => r.arrayBuffer()).catch(() => onIndirilen.delete(url)); }   // HTTP önbelleği ısınsın
    return;
  }
  if (!baglam()) return;
  for (const url of new Set(plan.parcalar.map(p => p.url))) yukle(url).catch(() => {});
}

// Metin uzunluğundan konuşma süresi tahmini (sn): süre bilinmeyen çalmalarda güvenlik zaman aşımı için.
export const sureTahmini = metin => 1.2 + String(metin || '').length / 11;

// Çalan dosya: { no, metin, k, bas (bağlam saati; null = yükleniyor), sure, kaynak, g, el (yedek <audio>), sinir (performance.now ms) }
let calan = null, calmaNo = 0;
const YUKLE_SINIR = 6000;   // dosya bu kadar ms'de çalmaya başlamazsa vazgeçilir (satır sessiz akar)
// Güvenlik zaman aşımı: çalma, süresi (bilinmiyorsa tahmini) + pay kadar sonra bitmiş sayılır.
function guvenlikKur(no, sn) {
  if (!calan || calan.no !== no) return;
  clearTimeout(calan.gT); calan.sinir = performance.now() + (sn + GUVENLIK_PAYI) * 1000;
  const bak = () => {
    if (!calan || calan.no !== no) return;
    if (document.hidden) { calan.sinir += 1000; calan.gT = setTimeout(bak, 1000); return; }   // gizliyken ses de durur
    const kalan = calan.sinir - performance.now();
    if (kalan > 20) { calan.gT = setTimeout(bak, kalan); return; }
    sesIstatistik.zamanAsimi++; calaniDurdur();
  };
  calan.gT = setTimeout(bak, (sn + GUVENLIK_PAYI) * 1000);
}
// <audio> ile çal (Web Audio yoksa, çözülemediyse ya da bağlam açılamadıysa). Cümle planında parçalar sırayla:
// parçanın başına sarılır, sonuna gelince durulur, kısa bir aradan sonra sonraki parça (gerekirse başka dosya) çalınır.
function elCal(no, plan, v, vazgec) {
  if (!calan || calan.no !== no) return;
  if (!havuz.hepsi().length) { vazgec(); return; }
  const P = plan.parcalar, hiz = sesHizi();
  const bitti = () => { if (calan && calan.no === no) { clearTimeout(calan.gT); clearInterval(calan.izT); havuz.birak(calan.oge); calan = null; } };
  try {
    Object.assign(calan, { el: null, oge: null, bas: 0, yol: 'html', pi: 0, gecen: 0 });
    if (plan.tur === 'cumle') { calan.toplam = planSuresi(plan); calan.sure = calan.toplam / hiz; }
    guvenlikKur(no, (plan.tur === 'cumle' ? calan.sure : sureTahmini(calan.metin)) + YUKLE_SINIR / 1000);
    let ilk = true;
    const baslat = i => {
      if (!calan || calan.no !== no) return;
      if (document.hidden) { calan.gizliDurdu = true; calan.devam = () => { calan.devam = null; baslat(i); }; return; }
      const p = P[i], tam = mutlak(p.url), bas = p.bas || 0;
      calan.pi = i;
      // Öğe: aynı dosyanın sonraki parçası aynı öğede (sarılır); başka dosya havuzdan (önceden yüklendiyse hazır).
      let el = calan.el;
      if (!calan.oge || calan.oge.url !== tam) {
        const a = havuz.al(tam, bas, calan.oge); if (!a) { vazgec(); return; }
        if (calan.oge && calan.oge !== a.o) { const e0 = calan.el; e0.onended = e0.onerror = e0.onloadedmetadata = null; havuz.birak(calan.oge); }
        calan.oge = a.o; el = calan.el = a.el; calan.hazir = a.hazir;
      }
      try { el.preservesPitch = true; el.webkitPreservesPitch = true; el.defaultPlaybackRate = hiz; } catch (e) { /* eski tarayıcı */ }
      el.muted = false; el.volume = v;
      el.onerror = () => { if (calan && calan.no === no) vazgec(); };
      const sar = () => { try { if (Math.abs(el.currentTime - bas) > 0.05) el.currentTime = bas; } catch (e) { /* metadata yok */ } };
      el.onloadedmetadata = () => {
        if (!calan || calan.no !== no || calan.el !== el) return;
        sar();
        if (plan.tur === 'satir' && isFinite(el.duration) && el.duration > 0) { calan.toplam = el.duration; calan.sure = el.duration / hiz; guvenlikKur(no, el.duration / hiz); }
      };
      el.onended = () => { if (!calan || calan.no !== no) return; if (i + 1 < P.length) sonraki(i); else bitti(); };
      if (el.readyState >= 1) {
        sar();
        if (plan.tur === 'satir' && isFinite(el.duration) && el.duration > 0) { calan.toplam = el.duration; calan.sure = el.duration / hiz; guvenlikKur(no, el.duration / hiz); }
      }
      try { el.playbackRate = hiz; } catch (e) { /* eski tarayıcı */ }
      clearInterval(calan.izT);
      if (p.son !== null) calan.izT = setInterval(() => {
        if (!calan || calan.no !== no) return;
        if (!el.paused && el.currentTime >= p.son - 0.015) { clearInterval(calan.izT); el.pause(); if (i + 1 < P.length) sonraki(i); else bitti(); }
      }, 25);
      const pr = el.play();
      // Sonraki parça başka dosyadaysa boştaki bir öğeye yüklensin (parça geçişinde bekleme olmasın).
      const q = P[i + 1]; if (q && mutlak(q.url) !== tam) sonraHazirla(mutlak(q.url), q.bas || 0, false);
      const basladi = () => { if (ilk && calan && calan.no === no) { ilk = false; sesIstatistik.html++; sesIstatistik.son = p.url; sesIstatistik.sonYol = 'html'; if (calan.hazir) sesIstatistik.hazir++; } };
      if (pr && pr.then) pr.then(basladi, () => { if (calan && calan.no === no) vazgec(); }); else basladi();
    };
    const sonraki = i => {
      const p = P[i]; calan.gecen += (p.son === null ? (calan.el.duration || 0) : p.son) - p.bas;
      calan.araT = setTimeout(() => baslat(i + 1), CUMLE_ARASI / hiz * 1000); calan.gecen += CUMLE_ARASI;
    };
    baslat(0);
  } catch (e) { vazgec(); }
}
function dosyaCal(plan, metin, k, yedek) {
  const no = ++calmaNo, v = Math.min(1, duzey());
  calan = { no, metin, k, bas: null, sure: 0, istek: performance.now(), url: plan.parcalar[0].url, plan };
  sesIstatistik[plan.tur === 'cumle' ? 'cumle' : 'satir']++;
  const vazgec = () => {
    if (!calan || calan.no !== no) return;
    clearTimeout(calan.gT); clearInterval(calan.izT); clearTimeout(calan.araT);
    if (calan.oge) { const e0 = calan.el; e0.onended = e0.onerror = e0.onloadedmetadata = null; try { e0.pause(); } catch (e) { /* yok */ } havuz.birak(calan.oge); }
    calan = null; sesIstatistik.hata++;
    if (yedek) yedek(); else sesIstatistik.sessiz++;
  };
  guvenlikKur(no, sureTahmini(metin) + YUKLE_SINIR / 1000);
  if (elTercih()) { elCal(no, plan, v, vazgec); return true; }
  const c = baglam();
  if (!c) { elCal(no, plan, v, vazgec); return true; }
  if (c.state !== 'running' && !document.hidden) c.resume().catch(() => {});
  // Dosya YUKLE_SINIR içinde gelmezse vazgeçilir.
  const zaman = setTimeout(() => { if (calan && calan.no === no && calan.bas === null) vazgec(); }, YUKLE_SINIR);
  // Bağlam açılamazsa (kullanıcı hareketi yok, iOS'ta kesinti) saat ilerlemez: kısa bekleyip <audio>'ya geç.
  const acik = () => (c.state === 'running' ? Promise.resolve(true) : Promise.race([c.resume().then(() => c.state === 'running', () => false), new Promise(r => setTimeout(() => r(c.state === 'running'), 400))]));
  const urller = [...new Set(plan.parcalar.map(p => p.url))];
  Promise.all(urller.map(yukle)).then(bs => acik().then(ok => ({ bs, ok })), () => ({ bs: null, ok: false })).then(({ bs, ok }) => {
    clearTimeout(zaman);
    if (!calan || calan.no !== no) return;
    if (!bs || !ok) { elCal(no, plan, v, vazgec); return; }   // çözülemedi ya da bağlam kapalı: aynı plan <audio> ile
    try {
      const tampon = new Map(urller.map((u, i) => [u, bs[i]]));
      const g = c.createGain(), t0 = c.currentTime + 0.02; let t = t0; const kaynaklar = [];
      g.gain.value = v; g.connect(sCikis);
      plan.parcalar.forEach((p, i) => {
        const b = tampon.get(p.url), bas = Math.min(p.bas || 0, b.duration), sure = Math.max(0.01, (p.son === null ? b.duration : Math.min(p.son, b.duration)) - bas);
        if (i) t += CUMLE_ARASI;
        const s = c.createBufferSource(); s.buffer = b; s.connect(g); s.start(t, bas, sure); t += sure; kaynaklar.push(s);
      });
      const son = kaynaklar[kaynaklar.length - 1];
      Object.assign(calan, { kaynak: son, kaynaklar, g, bas: t0, sure: t - t0, yol: 'webaudio' });
      son.onended = () => { if (calan && calan.no === no) { clearTimeout(calan.gT); calan = null; } };
      guvenlikKur(no, t - t0);
      sesIstatistik.webaudio++; sesIstatistik.son = plan.parcalar[0].url; sesIstatistik.sonYol = 'webaudio';
    } catch (e) { elCal(no, plan, v, vazgec); }
  });
  return true;
}
function calaniDurdur() {
  const x = calan; calan = null; calmaNo++;
  if (!x) return;
  clearTimeout(x.gT); clearInterval(x.izT); clearTimeout(x.araT);
  if (x.el) {
    const a = x.el; a.onended = null; a.onerror = null; a.onloadedmetadata = null;
    havuz.sol(x.oge);   // kısa ses kısma, sonra durur (öğe havuza döner)
    return;
  }
  if (x.kaynak && sctx) { const t = sctx.currentTime; try { x.kaynak.onended = null; x.g.gain.setTargetAtTime(0, t, 0.03); for (const k of x.kaynaklar || [x.kaynak]) k.stop(t + 0.15); } catch (e) { /* durmuş */ } }
}

// Manifest henüz gelmediyse satır en çok MANIFEST_BEKLE kadar bekler (çalıyor sayılır), sonra dosyası varsa çalınır.
function satirCal(w, k, metin, oku, yedek) {
  const id = idOf(w);
  if (hazir[id] === undefined && id) {
    const no = ++calmaNo;
    calan = { no, metin: oku, k, bas: null, sure: 0, istek: performance.now(), bekliyor: true };
    guvenlikKur(no, MANIFEST_BEKLE / 1000);
    const sonra = () => {
      if (!calan || calan.no !== no) return;
      clearTimeout(calan.gT); calan = null;
      const plan = satirPlani(w, k, metin);
      if (plan) dosyaCal(plan, oku, k, yedek); else if (yedek) yedek(); else sesIstatistik.sessiz++;
    };
    Promise.race([anlaticiHazirla(w), new Promise(r => setTimeout(r, MANIFEST_BEKLE))]).then(sonra);
    return true;
  }
  const plan = satirPlani(w, k, metin);
  if (plan) return dosyaCal(plan, oku, k, yedek);
  if (yedek) return yedek();
  sesIstatistik.sessiz++;
  return false;
}

export function anlaticiDur() { calaniDurdur(); }
// Anlatıcı satırı. w: hikâye nesnesi (ya da id); metin: ham satır (dosya kimliği için); okunacak: oyuncuya göre doldurulmuş metin.
// Çalınacak bir şey varsa (dosya ya da, açıksa, cihaz sesi) true döner.
export function anlaticiOku(w, metin, okunacak) {
  anlaticiDur();
  const v = duzey();
  if (!v) return false;
  const oku = okunacak || fmt(String(metin || ''));
  return satirCal(w, '*', metin, oku, null);
}
// Karakter satırı: dosyası varsa çalar ve true döner (ağız sesle oynar); yoksa false (sessiz satır).
export function karakterOku(w, k, metin, okunacak) {
  anlaticiDur();
  if (!duzey()) return false;
  return satirCal(w, k, metin, okunacak || fmt(String(metin || '')), null);
}
export function anlaticiDuzey() {
  const v = Math.min(1, duzey());
  if (calan) { if (calan.el) calan.el.volume = v; else if (calan.g && sctx) calan.g.gain.setTargetAtTime(v, sctx.currentTime, 0.05); }
  if (!v) calaniDurdur();
}
// Konuşma genliği (0..1, yumuşatılmış): çalan ses dosyasının anlık düzeyi. Ses yoksa 0. 2D/3D ağız için.
export function konusmaGenligi() {
  if (!calan || !sAnaliz || calan.bas === null || !calan.kaynak) return 0;
  const simdi = performance.now(); if (simdi - genlikT < 12) return genlik; genlikT = simdi;
  sAnaliz.getByteTimeDomainData(analizVeri);
  let top = 0; for (let i = 0; i < analizVeri.length; i++) { const x = (analizVeri[i] - 128) / 128; top += x * x; }
  const rms = Math.min(1, Math.sqrt(top / analizVeri.length) * 4);
  genlik = genlik * 0.5 + rms * 0.5;
  return genlik;
}
// Kim konuşuyor (ses dosyası): '*' anlatıcı, karakter anahtarı ya da null.
export const seslendirenKim = () => (calan && !calan.bekliyor ? calan.k : null);

// Tarayıcının konuşma sentezi (speechSynthesis) bilerek kullanılmaz: robotik ses hiç duyulmasın. Seslendirmesi olmayan
// satırlar sessiz altyazı olarak akar. Aşağıdaki metin yardımcıları seslendirme betiği (scripts/seslendir.mjs) içindir.

// Okunacak metni sese hazırlar: emoji, biçim işaretleri, tırnaklar ve kalan yer tutucular atılır;
// üç nokta tek karaktere, uzun tire virgüle çevrilir (doğal duraklama). Kesme işareti (Kenan’ın) korunur.
export function ttsTemizle(t) {
  return String(t || '')
    .replace(/\{[^}]*\}/g, '')
    .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}︎️‍⃣]/gu, '')
    .replace(/[*_~#<>|\[\]]/g, '')
    .replace(/["“”«»„]/g, '')
    .replace(/[‘’`´]/g, '\'')
    .replace(/\.{3,}|…/g, '…')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s+([,.;:!?…])/g, '$1')
    .replace(/,\s*,/g, ',')
    .replace(/\s+/g, ' ').trim()
    .replace(/^[,;:\s]+/, '');
}

// Kısaltmalardan sonra cümle bitmez (Av. Selin, Dr. Ece, vb.).
const KISALTMA = /(?:^|[\s(])(av|dr|prof|doç|op|uzm|bkz|vb|vs|sn|st|no|yy|alb|yzb|bnb|kom|apt|cad|sok|mah|mr|mrs)\.$/i;
// Metni cümlelere böler: . ! ? … sonrasında boşluk ve büyük harf/rakam geliyorsa cümle biter.
// Cümle ortasındaki üç nokta (küçük harfle devam) duraklama olarak kalır, kesilmez.
export function cumleler(t) {
  const out = []; let bas = 0;
  const re = /[.!?…]+(?=\s+[\p{Lu}\d'(])/gu; let m;
  while ((m = re.exec(t))) {
    const son = m.index + m[0].length, parca = t.slice(bas, son);
    if (m[0] === '.' && KISALTMA.test(parca)) continue;
    if (/\d$/.test(t.slice(0, m.index)) && m[0] === '.' && /^\s*\d/.test(t.slice(son))) continue;
    out.push(parca.trim()); bas = son;
  }
  const kalan = t.slice(bas).trim(); if (kalan) out.push(kalan);
  return out.filter(Boolean);
}

// Okuma parçaları: kısa cümleler bir araya toplanır (gereksiz boşluk olmasın); her parça cümle sonunda biter ve
// tarayıcıların uzun okumayı kestiği ~15 sn sınırının altında kalır. Sığmayan tek cümle virgülden bölünür.
export function okumaParcalari(t, enCok = 170) {
  const sonuc = [];
  const ekle = s => { const son = sonuc[sonuc.length - 1]; if (son && son.length + 1 + s.length <= enCok) sonuc[sonuc.length - 1] = son + ' ' + s; else sonuc.push(s); };
  for (const c of cumleler(t)) {
    if (c.length <= enCok) { ekle(c); continue; }
    let kalan = c;
    while (kalan.length > enCok) {
      const pencere = kalan.slice(0, enCok); let k = Math.max(pencere.lastIndexOf(', '), pencere.lastIndexOf('; '), pencere.lastIndexOf(': '));
      if (k < enCok * 0.35) k = pencere.lastIndexOf(' ');
      if (k <= 0) k = enCok - 1;
      sonuc.push(kalan.slice(0, k + 1).trim()); kalan = kalan.slice(k + 1).trim();
    }
    if (kalan) sonuc.push(kalan);
  }
  return sonuc;
}
// Şu an okunan metin ve okumanın neresinde olunduğu (0..1); ağız eşzamanlaması için (karakter2d/sahne2d.js).
// Ses dosyası çalarken: süreye göre oran; konuşmadaki kısa sessizliklerde (genlik çok düşük) ve dosya yüklenirken
// oran 1 döner ki ağız kapansın (karakter2d/sahne2d.js ve scene/stage.js oran < 1 iken ağzı oynatır). Çalan yoksa null.
export function okumaKonumu() {
  if (!calan) return null;
  if (calan.el) { const a = calan.el; return { metin: calan.metin, oran: !a.paused ? elOran(calan) : 1, genlik: 0 }; }
  if (calan.bas === null || !sctx) return { metin: calan.metin, oran: 1, genlik: 0 };
  const g = konusmaGenligi(), oran = Math.min(1, Math.max(0, (sctx.currentTime - calan.bas) / (calan.sure || 1)));
  return { metin: calan.metin, oran: g < 0.03 ? 1 : oran, genlik: g };
}
// <audio> yolunda okumanın neresinde olunduğu (0..1): cümle planında geçen parçalar + çalan parçanın içi.
function elOran(x) {
  const a = x.el, p = x.plan && x.plan.parcalar[x.pi || 0];
  if (!p || x.plan.tur === 'satir') return a.duration > 0 ? Math.min(1, a.currentTime / a.duration) : 1;
  return x.toplam > 0 ? Math.min(1, Math.max(0, (x.gecen + a.currentTime - p.bas) / x.toplam)) : 1;
}
// Ducking ve otomatik akış için (ses.js, dialog.js): biri (anlatıcı ya da karakter) şu an konuşuyor mu.
// Dosya yüklenirken de true (satır sesi bekler); güvenlik zaman aşımı en geç süre + 1,5 sn'de bitirir.
// Akıcı anlatımda dosyanın sonundaki ~0,35 sn sessizlik beklenmez (ElevenLabs dosyaları sessizlikle biter).
export function anlaticiKonusuyor() {
  if (!calan) return false;
  const a = calan.el;
  if (ayar.anlatim === 'tam') return true;
  if (a) { const p = calan.plan && calan.plan.parcalar[calan.pi || 0], sonP = !calan.plan || calan.pi === calan.plan.parcalar.length - 1;
    const bitis = p && p.son !== null ? p.son : a.duration;
    if (sonP && bitis > 0 && !a.paused && a.currentTime >= bitis - 0.32) return false; }
  else if (calan.kaynak && sctx && calan.bas !== null && calan.sure > 0.5 && sctx.currentTime >= calan.bas + calan.sure - 0.32) return false;
  return true;
}
// Çalanın kalan güvenlik süresi (sn; çalan yoksa 0): otomatik akışın ikinci emniyeti (dialog.js).
export const konusmaKalan = () => (calan && calan.sinir ? Math.max(0, (calan.sinir - performance.now()) / 1000) : 0);
