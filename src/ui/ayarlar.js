import { ayar, putAyar } from '../engine/progress.js';
import { $ } from './dom.js';
import { renderWorlds } from './menu.js';

let kaliteDegisti = () => {};
export const onKalite = f => { kaliteDegisti = f; };
const KALITE = [['otomatik', 'Otomatik'], ['yuksek', 'Yüksek'], ['dusuk', 'Hafif']];

// Ayarlar ekranı. senaryo_ayar anahtarında saklanır.
function draw() {
  $('ayGunluk').setAttribute('aria-checked', ayar.gunluk ? 'true' : 'false');
  const box = $('ayKalite'); box.textContent = '';
  for (const [v, t] of KALITE) { const b = document.createElement('button'); b.textContent = t; if (ayar.kalite === v) b.className = 'sel';
    b.addEventListener('click', () => { ayar.kalite = v; if (v !== 'otomatik') ayar.otoSonuc = null; putAyar(); draw(); kaliteDegisti(); }); box.appendChild(b); }
}
export function initAyarlar() {
  $('openAyar').addEventListener('click', () => { draw(); $('ayarlar').classList.add('on'); });
  $('ayGunluk').addEventListener('click', () => { ayar.gunluk = !ayar.gunluk; putAyar(); draw(); });
  $('ayKapat').addEventListener('click', () => { $('ayarlar').classList.remove('on'); renderWorlds(); });
}
