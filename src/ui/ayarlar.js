import { ayar, putAyar } from '../engine/progress.js';
import { $ } from './dom.js';
import { renderWorlds } from './menu.js';

// Ayarlar ekranı. senaryo_ayar anahtarında saklanır.
function draw() { $('ayGunluk').setAttribute('aria-checked', ayar.gunluk ? 'true' : 'false'); }
export function initAyarlar() {
  $('openAyar').addEventListener('click', () => { draw(); $('ayarlar').classList.add('on'); });
  $('ayGunluk').addEventListener('click', () => { ayar.gunluk = !ayar.gunluk; putAyar(); draw(); });
  $('ayKapat').addEventListener('click', () => { $('ayarlar').classList.remove('on'); renderWorlds(); });
}
