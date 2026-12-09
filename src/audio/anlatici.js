import { ayar } from '../engine/progress.js';
import { ttsAyari } from './anlatici_sesleri.js';
import { fmt } from '../avatar/profil.js';

// Seslendirme: anlatıcı ve karakter satırlarının önceden üretilmiş (ElevenLabs) ses dosyaları çalınır.
// Dosyalar public/ses/<hikâye id>/ altında; manifest.json { satır kimliği: dosya adı } (scripts/seslendir.mjs üretir).
// Kimlik: anlatıcı satırında satirKimligi(metin), karakter satırında satirKimligi(anahtar + '|' + metin).
// Anlatıcı satırının dosyası yoksa tarayıcının konuşma sentezi (Web Speech API, tr-TR) hikâyenin ses profiliyle okur;
// karakter satırının dosyası yoksa satır sessiz kalır (altyazı + ağız hareketi, eskisi gibi).
// Ayarlar: ayar.seslendirme === false ya da ayar.anlatici (düzey) 0 ise hepsi susar.
// Çalma Web Audio ile yapılır (tek AudioContext, ilk dokunuşta açılır; mobilde kilit böyle açılır): dosya indirilip
// çözülür, AnalyserNode'dan konuşma genliği okunur (konusmaGenligi; 2D/3D ağız animasyonu için). Sonraki satırın
// dosyası önceden indirilir (seslendirmeOnYukle). Web Audio yoksa <audio> öğesine düşülür.
const manifestler = {}, hazir = {};

// Satır kimliği: metnin FNV-1a özeti (betik de aynısını kullanır).
export function satirKimligi(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
export const satirAnahtari = (k, metin) => (k === '*' ? satirKimligi(metin) : satirKimligi(k + '|' + metin));
const idOf = w => (typeof w === 'string' ? w : w && w.id);
const duzey = () => (ayar.seslendirme === false ? 0 : typeof ayar.anlatici === 'number' ? ayar.anlatici : 0.9);

export function anlaticiHazirla(w) {
  const id = idOf(w); ttsHazirla(); kilitHazirla();
  if (!manifestler[id]) manifestler[id] = fetch('./ses/' + id + '/manifest.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(m => (hazir[id] = m));
  return manifestler[id];
}
// Satırın ses dosyasının adresi (yoksa null). k: konuşan ('*' anlatıcı), metin: ham satır metni.
export function satirSesi(w, k, metin) {
  const id = idOf(w), m = hazir[id], dosya = m && metin && m[satirAnahtari(k, metin)];
  return dosya ? './ses/' + id + '/' + dosya : null;
}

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
  document.addEventListener('visibilitychange', () => { if (!sctx) return; if (document.hidden) sctx.suspend().catch(() => {}); else sctx.resume().catch(() => {}); });
  return sctx;
}
// Mobil tarayıcılar sesi ancak bir kullanıcı hareketinden sonra açar: ilk dokunuşta bağlamı kur ve sessiz bir kare çal.
let kilitKuruldu = false;
function kilitHazirla() {
  if (kilitKuruldu || typeof window === 'undefined') return; kilitKuruldu = true;
  const ac = () => {
    const c = baglam();
    if (c) { try { if (c.state !== 'running') c.resume().catch(() => {}); const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) { /* yok say */ } }
    if (c && c.state === 'running') for (const t of ['pointerdown', 'keydown', 'touchend']) window.removeEventListener(t, ac, true);
  };
  for (const t of ['pointerdown', 'keydown', 'touchend']) window.addEventListener(t, ac, true);
}
kilitHazirla();

// İndirilmiş + çözülmüş tamponlar (en son kullanılan birkaç tanesi).
const tamponlar = new Map(), EN_COK = 8;
function yukle(url) {
  const v = tamponlar.get(url); if (v) { v.t = performance.now(); return v.p; }
  const c = baglam(); if (!c) return Promise.reject(new Error('web audio yok'));
  const p = fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
    .then(ab => new Promise((ok, red) => { const q = c.decodeAudioData(ab, ok, red); if (q && q.then) q.then(ok, red); }));
  p.catch(() => tamponlar.delete(url));
  tamponlar.set(url, { p, t: performance.now() });
  if (tamponlar.size > EN_COK) { const eski = [...tamponlar.entries()].sort((a, b) => a[1].t - b[1].t)[0]; if (eski[0] !== url) tamponlar.delete(eski[0]); }
  return p;
}
// Sonraki satırın sesini önceden indir (satır: [konuşan, metin]).
export function seslendirmeOnYukle(w, satir) {
  if (!satir || !duzey() || !sctx) return;
  const url = satirSesi(w, satir[0], satir[1]); if (url) yukle(url).catch(() => {});
}

// Çalan dosya: { no, metin, k, bas (bağlam saati, null = yükleniyor), sure, kaynak, g, el (yedek <audio>) }
let calan = null, calmaNo = 0;
const YUKLE_SINIR = 6000;   // dosya bu kadar ms'de gelmezse vazgeçilir (anlatıcıda TTS'e düşülür)
function dosyaCal(url, metin, k, yedek) {
  const no = ++calmaNo, v = Math.min(1, duzey());
  calan = { no, metin, k, bas: null, sure: 0, istek: performance.now() };
  const bitti = () => { if (calan && calan.no === no) calan = null; };
  const vazgec = () => { if (!calan || calan.no !== no) return; calan = null; if (yedek) yedek(); };
  const c = baglam();
  if (!c) {   // Web Audio yok: <audio>
    const el = new Audio(url); el.volume = v; calan.el = el; calan.bas = 0;
    el.onended = bitti; el.onerror = vazgec; el.play().catch(vazgec); return true;
  }
  if (c.state !== 'running' && !document.hidden) c.resume().catch(() => {});
  const zaman = setTimeout(() => { if (calan && calan.no === no && calan.bas === null) vazgec(); }, YUKLE_SINIR);
  // Bağlam açılamazsa (kullanıcı hareketi yok) saat ilerlemez ve ses hiç bitmez: kısa bekleyip vazgeç.
  const acik = () => (c.state === 'running' ? Promise.resolve(true) : Promise.race([c.resume().then(() => c.state === 'running', () => false), new Promise(r => setTimeout(() => r(c.state === 'running'), 400))]));
  yukle(url).then(b => acik().then(ok => { if (!ok) throw new Error('bağlam kapalı'); return b; })).then(b => {
    clearTimeout(zaman);
    if (!calan || calan.no !== no) return;
    const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + 0.02;
    g.gain.value = v; s.buffer = b; s.connect(g); g.connect(sCikis); s.start(t);
    Object.assign(calan, { kaynak: s, g, bas: t, sure: b.duration });
    s.onended = bitti;
  }, () => { clearTimeout(zaman); vazgec(); });
  return true;
}
function calaniDurdur() {
  const x = calan; calan = null; calmaNo++;
  if (!x) return;
  if (x.el) { const a = x.el, v0 = a.volume; let i = 0; const t = setInterval(() => { i++; try { a.volume = Math.max(0, v0 * (1 - i / 5)); } catch (e) { /* iOS */ } if (i >= 5) { clearInterval(t); a.pause(); } }, 24); return; }
  if (x.kaynak && sctx) { const t = sctx.currentTime; try { x.g.gain.setTargetAtTime(0, t, 0.03); x.kaynak.stop(t + 0.15); } catch (e) { /* durmuş */ } }
}

export function anlaticiDur() { calaniDurdur(); ttsDur(); }
// Anlatıcı satırı. w: hikâye nesnesi (ya da id); metin: ham satır (dosya kimliği için); okunacak: oyuncuya göre doldurulmuş metin.
export function anlaticiOku(w, metin, okunacak) {
  anlaticiDur();
  const v = duzey();
  if (!v) return false;
  const oku = okunacak || fmt(String(metin || ''));
  const url = satirSesi(w, '*', metin);
  if (url) return dosyaCal(url, oku, '*', () => ttsOku(w, oku, v));
  return ttsOku(w, oku, v);
}
// Karakter satırı: dosyası varsa çalar ve true döner (ağız sesle oynar); yoksa false (sessiz satır).
export function karakterOku(w, k, metin, okunacak) {
  anlaticiDur();
  if (!duzey()) return false;
  const url = satirSesi(w, k, metin);
  return url ? dosyaCal(url, okunacak || fmt(String(metin || '')), k, null) : false;
}
export function anlaticiDuzey() {
  const v = Math.min(1, duzey());
  if (calan) { if (calan.el) calan.el.volume = v; else if (calan.g && sctx) calan.g.gain.setTargetAtTime(v, sctx.currentTime, 0.05); }
  if (!v) { calaniDurdur(); ttsDur(); }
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
export const seslendirenKim = () => (calan ? calan.k : null);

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
// Ses dosyası çalarken: süreye göre oran; konuşmadaki kısa sessizliklerde (genlik çok düşük) ve dosya yüklenirken
// oran 1 döner ki ağız kapansın (karakter2d/sahne2d.js ve scene/stage.js oran < 1 iken ağzı oynatır). genlik de verilir.
export function okumaKonumu() {
  if (calan) {
    if (calan.el) { const a = calan.el; return { metin: calan.metin, oran: a.duration > 0 ? Math.min(1, a.currentTime / a.duration) : 1, genlik: 0 }; }
    if (calan.bas === null || !sctx) return { metin: calan.metin, oran: 1, genlik: 0 };
    const g = konusmaGenligi(), oran = Math.min(1, Math.max(0, (sctx.currentTime - calan.bas) / (calan.sure || 1)));
    return { metin: calan.metin, oran: g < 0.03 ? 1 : oran, genlik: g };
  }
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
// Ducking ve otomatik akış için (ses.js, dialog.js): biri (anlatıcı ya da karakter) şu an konuşuyor mu (dosya ya da TTS).
// Dosya yüklenirken de true (satır sesi bekler; YUKLE_SINIR'da vazgeçilir).
export function anlaticiKonusuyor() { return !!calan || !!okuma || !!(synth && synth.speaking); }
