// Güvence katmanı: her mekânın önceden alınmış görüntüsü (public/arka/<mekân>_y.webp yatay, _d.webp dikey kadraj;
// scripts/arka-cek.mjs üretir) tuvalin ARKASINDA, #stage'in CSS arka planı olarak her zaman durur.
// WebGL hiç çizemezse, bağlam kaybolursa, mekân geç kalır/yüklenemezse ya da piksel sınaması ekranın siyah kaldığını
// söylerse tuval gizlenir (yedek mod: html.yedek) ve oyuncu yine mekânı görür; karakterler 2D katmanla (src/karakter2d)
// bu görüntünün önünde çizilir. Kök neden ve ayrıntı: src/scene/guvenlik.js.
import { SET_ADLARI } from './sets/index.js';

const stage = typeof document !== 'undefined' ? document.getElementById('stage') : null;
let sonSet = null, sonAdres = '', yedek = false, yedekNeden = '';
const dinleyiciler = new Set();

// Dikey (telefon) kadrajı: stage.js'teki kamera da en/boy < 0.8'de dikey ayara geçer.
export const dikeyMi = (w = innerWidth, h = innerHeight) => w / Math.max(1, h) < 0.8;
// Mekânın görüntüsünün adresi (bilinmeyen mekân, sets/index.js'teki gibi yalıya düşer).
export const arkaAdresi = (set, dikey) => './arka/' + (SET_ADLARI.includes(set) ? set : 'yali') + (dikey ? '_d' : '_y') + '.webp';

// Mekânın görüntüsünü arka plana koyar (yüklenince; yüklenemezse ruh hâli rengi kalır).
export function arkaGoster(set) {
  if (!stage) return;
  sonSet = set || sonSet || 'yali';
  const url = arkaAdresi(sonSet, dikeyMi());
  if (url === sonAdres) return;
  sonAdres = url;
  const im = new Image(); im.decoding = 'async';
  im.onload = () => { if (sonAdres === url) stage.style.setProperty('--arka', 'url("' + url + '")'); };
  im.onerror = () => { if (sonAdres === url) sonAdres = ''; };
  im.src = url;
}
if (typeof window !== 'undefined') window.addEventListener('resize', () => { if (sonSet) arkaGoster(sonSet); });

// Ruh hâlinin rengi (görüntünün altında ve yedek modda üstünde hafif bir ton olarak).
export function ruhRengi(css) { if (stage) stage.style.setProperty('--ruh', css); }

// Yedek mod: tuval gizlenir, görüntü + 2D karakterler. Bir kez girilir (oturum boyunca).
export function yedekModu(neden) {
  if (yedek) return false;
  yedek = true; yedekNeden = String(neden || '');
  try { document.documentElement.classList.add('yedek'); } catch (e) { /* DOM yok */ }
  console.warn('Güvence katmanı (yedek mod):', yedekNeden);
  for (const f of dinleyiciler) { try { f(yedekNeden); } catch (e) { console.warn(e); } }
  return true;
}
export const yedekte = () => yedek;
export const yedekDurum = () => ({ yedek, neden: yedekNeden, set: sonSet, adres: sonAdres });
export const yedekDinle = f => { dinleyiciler.add(f); return () => dinleyiciler.delete(f); };
