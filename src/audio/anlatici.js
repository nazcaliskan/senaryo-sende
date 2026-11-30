import { ayar } from '../engine/progress.js';

// Anlatıcı seslendirmesi: anlatıcı satırının önceden üretilmiş ses dosyası varsa çalınır.
// Dosyalar public/ses/<hikâye id>/ altında; manifest.json { satır kimliği: dosya adı } (scripts/seslendir.mjs üretir).
// Dosya yoksa oyun sessizce metinle devam eder.
const manifestler = {}, hazir = {};
let calan = null;

// Satır kimliği: metnin FNV-1a özeti (betik de aynısını kullanır).
export function satirKimligi(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }

export function anlaticiHazirla(id) {
  if (!manifestler[id]) manifestler[id] = fetch('./ses/' + id + '/manifest.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(m => (hazir[id] = m));
  return manifestler[id];
}
export function anlaticiDur() { if (calan) { calan.pause(); calan = null; } }
export function anlaticiOku(id, metin) {
  anlaticiDur();
  const v = typeof ayar.anlatici === 'number' ? ayar.anlatici : 0.9, m = hazir[id];
  if (!v || !m) return false;
  const dosya = m[satirKimligi(metin)]; if (!dosya) return false;
  calan = new Audio('./ses/' + id + '/' + dosya); calan.volume = Math.min(1, v); calan.play().catch(() => {});
  return true;
}
export function anlaticiDuzey() { if (calan) calan.volume = Math.min(1, typeof ayar.anlatici === 'number' ? ayar.anlatici : 0.9); }
