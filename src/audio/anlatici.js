import { ayar } from '../engine/progress.js';
import { profilOf } from './anlatici_sesleri.js';

// Anlatıcı seslendirmesi: anlatıcı satırının önceden üretilmiş ses dosyası varsa çalınır.
// Dosyalar public/ses/<hikâye id>/ altında; manifest.json { satır kimliği: dosya adı } (scripts/seslendir.mjs üretir).
// Dosya yoksa tarayıcının konuşma sentezi (Web Speech API, tr-TR) hikâyenin ses profiliyle okur.
// Anlatıcı düzeyi (ayarlar) 0 ise ikisi de susar.
const manifestler = {}, hazir = {};
let calan = null;

// Satır kimliği: metnin FNV-1a özeti (betik de aynısını kullanır).
export function satirKimligi(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
const idOf = w => (typeof w === 'string' ? w : w && w.id);
const duzey = () => (typeof ayar.anlatici === 'number' ? ayar.anlatici : 0.9);

export function anlaticiHazirla(w) {
  const id = idOf(w); ttsHazirla();
  if (!manifestler[id]) manifestler[id] = fetch('./ses/' + id + '/manifest.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(m => (hazir[id] = m));
  return manifestler[id];
}
export function anlaticiDur() { if (calan) { calan.pause(); calan = null; } ttsDur(); }
// w: hikâye nesnesi (ya da id); metin: ham satır (dosya kimliği için); okunacak: oyuncuya göre doldurulmuş metin (TTS için).
export function anlaticiOku(w, metin, okunacak) {
  anlaticiDur();
  const v = duzey(), id = idOf(w), m = hazir[id];
  if (!v) return false;
  const dosya = m && m[satirKimligi(metin)];
  if (dosya) { calan = new Audio('./ses/' + id + '/' + dosya); calan.volume = Math.min(1, v); calan.play().catch(() => {}); return true; }
  return ttsOku(w, okunacak || metin, v);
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
// Chrome uzun okumaları ~15 sn'de kesebildiği için metni cümlelere böl.
const parcala = t => (t.match(/[^.!?…]+[.!?…]*["”’]?\s*/g) || [t]).map(s => s.trim()).filter(Boolean);

function ttsOku(w, metin, v) {
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false;
  const p = (profilOf(w) || {}).tts || {}, ses = sesSec(p.cinsiyet);
  const temiz = String(metin).replace(/[*_~#<>]/g, '').replace(/\s+/g, ' ').trim();
  if (!temiz) return false;
  for (const parca of parcala(temiz)) {
    const u = new SpeechSynthesisUtterance(parca);
    u.lang = ses ? ses.lang : 'tr-TR'; if (ses) try { u.voice = ses; } catch (e) { /* geçersiz ses: varsayılan tr-TR */ }
    u.pitch = p.pitch || 1; u.rate = p.rate || 1; u.volume = Math.min(1, v);
    u.onerror = () => {};
    synth.speak(u);
  }
  if (synth.paused) synth.resume();
  return true;
}
function ttsDur() { if (synth) synth.cancel(); }
