import { ayar } from '../engine/progress.js';
import { ttsAyari } from './anlatici_sesleri.js';
import { fmt } from '../avatar/profil.js';

// Anlatıcı seslendirmesi: anlatıcı satırının önceden üretilmiş ses dosyası varsa çalınır.
// Dosyalar public/ses/<hikâye id>/ altında; manifest.json { satır kimliği: dosya adı } (scripts/seslendir.mjs üretir).
// Dosya yoksa tarayıcının konuşma sentezi (Web Speech API, tr-TR) hikâyenin ses profiliyle okur.
// Anlatıcı düzeyi (ayarlar) 0 ise ikisi de susar.
const manifestler = {}, hazir = {};
let calan = null, calanMetin = '';

// Satır kimliği: metnin FNV-1a özeti (betik de aynısını kullanır).
export function satirKimligi(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
const idOf = w => (typeof w === 'string' ? w : w && w.id);
const duzey = () => (typeof ayar.anlatici === 'number' ? ayar.anlatici : 0.9);

export function anlaticiHazirla(w) {
  const id = idOf(w); ttsHazirla();
  if (!manifestler[id]) manifestler[id] = fetch('./ses/' + id + '/manifest.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(m => (hazir[id] = m));
  return manifestler[id];
}
// Okuma kesilince (oyuncu ilerledi) ses dosyası tıkırtısız, kısa bir kısılmayla susar.
function sondur(a) {
  const v0 = a.volume; let i = 0;
  const t = setInterval(() => { i++; try { a.volume = Math.max(0, v0 * (1 - i / 5)); } catch (e) { /* iOS: ses düzeyi salt okunur */ } if (i >= 5) { clearInterval(t); a.pause(); } }, 24);
}
export function anlaticiDur() { if (calan) { sondur(calan); calan = null; calanMetin = ''; } ttsDur(); }
// w: hikâye nesnesi (ya da id); metin: ham satır (dosya kimliği için); okunacak: oyuncuya göre doldurulmuş metin (TTS için).
export function anlaticiOku(w, metin, okunacak) {
  anlaticiDur();
  const v = duzey(), id = idOf(w), m = hazir[id];
  if (!v) return false;
  const dosya = m && m[satirKimligi(metin)];
  if (dosya) { calan = new Audio('./ses/' + id + '/' + dosya); calanMetin = okunacak || metin; calan.volume = Math.min(1, v); calan.play().catch(() => {}); return true; }
  return ttsOku(w, okunacak || fmt(String(metin || '')), v);
}
export function anlaticiDuzey() { if (calan) calan.volume = Math.min(1, duzey()); if (!duzey()) ttsDur(); }

// ---- Tarayıcı TTS yedeği ----
const synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
let sesler = [], kilitAcik = false;
const ERKEK = /(male|erkek|man\b|tolga|cem\b|ahmet|emre|kerem|murat|mehmet|ali\b|yusuf|can\b|burak)/i;
const KADIN = /(female|kadın|kadin|woman|yelda|filiz|seda|zeynep|emel|elif|ay[sş]e|ebru|esra|g[uü]l|melek|selin|damla|google t[uü]rk)/i;

function sesleriYukle() { if (synth) sesler = synth.getVoices().filter(s => /^tr([-_]|$)/i.test(s.lang)); }
let ttsKuruldu = false;
function ttsHazirla() {
  if (!synth || ttsKuruldu) return; ttsKuruldu = true;
  sesleriYukle();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', sesleriYukle); else synth.onvoiceschanged = sesleriYukle;
  // Mobil Safari/Chrome konuşmayı ancak bir kullanıcı hareketinden sonra başlatır: ilk dokunuşta boş bir okuma ile kilidi aç.
  const ac = () => {
    if (kilitAcik) return; kilitAcik = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'tr-TR'; synth.speak(u); } catch (e) { /* yok say */ }
    for (const t of ['pointerdown', 'keydown', 'touchend']) window.removeEventListener(t, ac, true);
  };
  for (const t of ['pointerdown', 'keydown', 'touchend']) window.addEventListener(t, ac, true);
}
ttsHazirla();

function sesSec(cinsiyet) {
  if (!sesler.length) sesleriYukle();
  if (!sesler.length) return null;
  const istenen = cinsiyet === 'kadin' ? KADIN : ERKEK, karsi = cinsiyet === 'kadin' ? ERKEK : KADIN;
  return sesler.find(s => istenen.test(s.name)) || sesler.find(s => !karsi.test(s.name)) || sesler[0];
}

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
// Parçalar arası duraklama (ms): bitiş işaretine göre.
const duraklama = p => (/…$/.test(p) ? 360 : /[?!]$/.test(p) ? 230 : /[.]$/.test(p) ? 170 : 80);
const HARF_SN = 13.5;   // rate 1'de saniyedeki yaklaşık harf (Türkçe)

// Etkin okuma: { no, metin, uz, parcalar: [{ t, bas }], i, basla, rate, sinir: { konum, i } }
let okuma = null, okumaNo = 0, bekleT = 0, izleT = 0, iptalAni = -1e9;

function ttsOku(w, metin, v) {
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false;
  const p = ttsAyari(w), ses = sesSec(p.cinsiyet);
  const temiz = ttsTemizle(metin);
  if (!temiz) return false;
  const rate = p.rate || 1;
  let bas = 0;
  const parcalar = okumaParcalari(temiz, Math.round(175 * Math.min(1, rate))).map(t => { const i = temiz.indexOf(t, bas); const o = { t, bas: i < 0 ? bas : i }; bas = o.bas + t.length; return o; });
  const no = ++okumaNo;
  okuma = { no, metin: String(metin), uz: temiz.length, parcalar, i: -1, basla: 0, rate, sinir: null, bekliyor: false };
  const konus = i => {
    if (!okuma || okuma.no !== no) return;
    if (i >= parcalar.length) { bitir(); return; }
    const parca = parcalar[i], u = new SpeechSynthesisUtterance(parca.t);
    u.lang = ses ? ses.lang : 'tr-TR'; if (ses) try { u.voice = ses; } catch (e) { /* geçersiz ses: varsayılan tr-TR */ }
    u.pitch = p.pitch || 1; u.rate = rate; u.volume = Math.min(1, v);
    let bitti = false;
    const sonra = () => {
      if (bitti || !okuma || okuma.no !== no) return; bitti = true;
      okuma.bekliyor = true; clearTimeout(bekleT);
      bekleT = setTimeout(() => { if (okuma && okuma.no === no) { okuma.bekliyor = false; konus(i + 1); } }, i + 1 < parcalar.length ? duraklama(parca.t) : 0);
    };
    u.onend = sonra; u.onerror = sonra;
    u.onboundary = e => { if (okuma && okuma.no === no && typeof e.charIndex === 'number') okuma.sinir = { konum: parca.bas + e.charIndex, i, t: performance.now() }; };
    okuma.i = i; okuma.basla = performance.now(); okuma.sinir = null; okuma.sonra = sonra;
    synth.speak(u);
    if (synth.paused) synth.resume();
  };
  // Önceki okuma iptal edildiyse Chrome hemen gelen speak() çağrısını yutabilir: kısa bir bekleme.
  const mesgul = synth.speaking || synth.pending;
  if (mesgul) synth.cancel();
  if (mesgul || performance.now() - iptalAni < 80) bekleT = setTimeout(() => konus(0), 60); else konus(0);
  // Bazı tarayıcılar (Safari) onend'i kaçırır: konuşma bitmiş görünüyorsa sıradakine geç.
  clearInterval(izleT);
  izleT = setInterval(() => {
    if (!okuma || okuma.no !== no) { clearInterval(izleT); return; }
    if (okuma.i >= 0 && !okuma.bekliyor && !synth.speaking && !synth.pending && performance.now() - okuma.basla > 600 && okuma.sonra) okuma.sonra();
  }, 300);
  return true;
}
function bitir() { okuma = null; clearInterval(izleT); clearTimeout(bekleT); }
function ttsDur() { okumaNo++; bitir(); if (synth && (synth.speaking || synth.pending)) { synth.cancel(); iptalAni = performance.now(); } }

// Şu an okunan metin ve okumanın neresinde olunduğu (0..1); ağız eşzamanlaması için (karakter2d/sahne2d.js).
// speechSynthesis `boundary` olayı varsa ondan, yoksa okuma hızından tahmin edilir. Okuma yoksa null.
export function okumaKonumu() {
  if (calan && calanMetin && !calan.paused && !calan.ended && calan.duration > 0) return { metin: calanMetin, oran: Math.min(1, calan.currentTime / calan.duration) };
  if (!okuma || okuma.i < 0) return null;
  const parca = okuma.parcalar[okuma.i];
  let konum;
  if (okuma.bekliyor) konum = parca.bas + parca.t.length;
  else {
    // son `boundary` olayından (yoksa parçanın başından) bu yana geçen süre kadar ilerlenmiş sayılır
    const sn = okuma.sinir && okuma.sinir.i === okuma.i ? okuma.sinir : { konum: parca.bas, t: okuma.basla };
    konum = Math.min(parca.bas + parca.t.length, sn.konum + (performance.now() - sn.t) / 1000 * HARF_SN * okuma.rate);
  }
  return { metin: okuma.metin, oran: okuma.uz ? Math.min(0.999, konum / okuma.uz) : 1 };
}
// Ducking için (ses.js): anlatıcı şu an konuşuyor mu (ses dosyası ya da TTS).
export function anlaticiKonusuyor() { return !!(calan && !calan.paused && !calan.ended) || !!okuma || !!(synth && synth.speaking); }
