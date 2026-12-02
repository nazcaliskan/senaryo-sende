import { ayar, putAyar } from '../engine/progress.js';
import { $ } from './dom.js';
import { renderWorlds } from './menu.js';
import { sesDuzey, sesSatir } from '../audio/ses.js';
import { anlaticiDuzey } from '../audio/anlatici.js';

let kaliteDegisti = () => {};
export const onKalite = f => { kaliteDegisti = f; };
const KALITE = [['otomatik', 'Otomatik'], ['yuksek', 'Yüksek'], ['dusuk', 'Hafif']];
// Ses düzeyi kaydırıcıları: [ayar anahtarı, kaydırıcı, değer etiketi]. Değişiklik anında duyulur ve kaydedilir.
const DUZEY = [['muzik', 'ayMuzik', 'ayMuzikV'], ['efekt', 'ayEfekt', 'ayEfektV'], ['anlatici', 'ayAnlatici', 'ayAnlaticiV']];
const yuzde = v => Math.round((typeof v === 'number' ? v : 0) * 100);
let ornekT = 0;

// Ayarlar ekranı. senaryo_ayar anahtarında saklanır.
function draw() {
  $('ayGunluk').setAttribute('aria-checked', ayar.gunluk ? 'true' : 'false');
  for (const [k, id, vid] of DUZEY) { $(id).value = yuzde(ayar[k]); $(vid).textContent = '%' + yuzde(ayar[k]); }
  const box = $('ayKalite'); box.textContent = '';
  for (const [v, t] of KALITE) { const b = document.createElement('button'); b.textContent = t; if (ayar.kalite === v) b.className = 'sel';
    b.addEventListener('click', () => { ayar.kalite = v; if (v !== 'otomatik') ayar.otoSonuc = null; putAyar(); draw(); kaliteDegisti(); }); box.appendChild(b); }
  const kb = $('ayKarakter'); if (kb) { kb.textContent = '';
    for (const [v, t] of [['2d', 'Çizim (2D)'], ['3d', '3D model']]) { const b = document.createElement('button'); b.textContent = t; if ((ayar.karakter || '2d') === v) b.className = 'sel';
      b.addEventListener('click', () => { if ((ayar.karakter || '2d') === v) return; ayar.karakter = v; putAyar(); location.reload(); }); kb.appendChild(b); } }
}
export function initAyarlar() {
  $('openAyar').addEventListener('click', () => { draw(); $('ayarlar').classList.add('on'); });
  $('ayGunluk').addEventListener('click', () => { ayar.gunluk = !ayar.gunluk; putAyar(); draw(); });
  for (const [k, id, vid] of DUZEY) $(id).addEventListener('input', e => {
    ayar[k] = +e.target.value / 100; $(vid).textContent = '%' + yuzde(ayar[k]); putAyar(); sesDuzey(); anlaticiDuzey();
    // Efekt düzeyi değişince kısa bir örnek tık (çok sık değil).
    if (k === 'efekt' && performance.now() - ornekT > 150) { ornekT = performance.now(); sesSatir(); }
  });
  $('ayKapat').addEventListener('click', () => { $('ayarlar').classList.remove('on'); renderWorlds(); });
}
