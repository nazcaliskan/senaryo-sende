import { ayar, putAyar } from '../engine/progress.js';
import { $ } from './dom.js';
import { renderWorlds } from './menu.js';
import { sesDuzey, sesSatir } from '../audio/ses.js';
import { anlaticiDuzey } from '../audio/anlatici.js';
import { muzikAtiflari } from '../audio/kayitlar.js';
import { HIZLAR } from '../engine/altyazi.js';
import { otoDuraklat } from '../engine/dialog.js';
import { gorunum } from '../scene/fotograf/ayar.js';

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
  $('ayOto').setAttribute('aria-checked', ayar.oto !== false ? 'true' : 'false');
  $('ayAkici').setAttribute('aria-checked', ayar.anlatim !== 'tam' ? 'true' : 'false');
  $('ayTepki').setAttribute('aria-checked', ayar.tepki !== false ? 'true' : 'false');
  const su = $('aySureli'); if (su) su.setAttribute('aria-checked', ayar.sureli !== false ? 'true' : 'false');
  const sb = $('aySeslendirme'); if (sb) sb.setAttribute('aria-checked', ayar.seslendirme !== false ? 'true' : 'false');
  const hb = $('ayHiz'); hb.textContent = '';
  for (const [v, t] of HIZLAR) { const b = document.createElement('button'); b.textContent = t; if ((ayar.hiz || 'normal') === v) b.className = 'sel';
    b.addEventListener('click', () => { ayar.hiz = v; putAyar(); draw(); }); hb.appendChild(b); }
  for (const [k, id, vid] of DUZEY) { $(id).value = yuzde(ayar[k]); $(vid).textContent = '%' + yuzde(ayar[k]); }
  const box = $('ayKalite'); box.textContent = '';
  for (const [v, t] of KALITE) { const b = document.createElement('button'); b.textContent = t; if (ayar.kalite === v) b.className = 'sel';
    b.addEventListener('click', () => { ayar.kalite = v; if (v !== 'otomatik') ayar.otoSonuc = null; putAyar(); draw(); kaliteDegisti(); }); box.appendChild(b); }
  const kb = $('ayKarakter'); if (kb) { kb.textContent = '';
    const simdi = gorunum();
    for (const [v, t] of [['foto', 'Fotogerçekçi (önerilen)'], ['3d', 'Gerçek zamanlı 3D'], ['2d', 'Çizim']]) { const b = document.createElement('button'); b.textContent = t; if (simdi === v) b.className = 'sel';
      b.addEventListener('click', () => { if (simdi === v) return; ayar.gorunum = v; ayar.karakter = v === '2d' ? '2d' : '3d'; ayar.karakterSecim = true; putAyar();
        // adres satırındaki zorlama (?foto, ?k3d, ?k2d) seçimi gölgelemesin
        const u = new URL(location.href); for (const q of ['foto', 'k3d', 'k2d']) u.searchParams.delete(q); location.replace(u.toString()); }); kb.appendChild(b); } }
}
// Müzik atıfları (CC-BY parçalar zorunlu; CC0 parçalar teşekkür olarak), Kapat düğmesinin üstünde.
function atifEkle() {
  const kapat = $('ayKapat'); if (!kapat || $('ayAtif')) return;
  const a = muzikAtiflari(), d = document.createElement('div');
  d.id = 'ayAtif'; d.className = 'ayar';
  const sp = document.createElement('span'), b = document.createElement('b'), sm = document.createElement('small');
  b.textContent = 'Müzik atıfları';
  sm.textContent = a.ccby.join(' · ') + '. Diğer parçalar (CC0, FreePD.com): ' + a.cc0.join(', ') + '.';
  sp.append(b, sm); d.appendChild(sp); kapat.before(d);
}
export function initAyarlar() {
  atifEkle();
  $('openAyar').addEventListener('click', () => { draw(); $('ayarlar').classList.add('on'); });
  $('ayGunluk').addEventListener('click', () => { ayar.gunluk = !ayar.gunluk; putAyar(); draw(); });
  $('ayOto').addEventListener('click', () => { ayar.oto = ayar.oto === false; putAyar(); otoDuraklat(false); draw(); });
  $('ayAkici').addEventListener('click', () => { ayar.anlatim = ayar.anlatim === 'tam' ? 'akici' : 'tam'; putAyar(); draw(); });
  $('ayTepki').addEventListener('click', () => { ayar.tepki = ayar.tepki === false; putAyar(); draw(); });
  const su = $('aySureli'); if (su) su.addEventListener('click', () => { ayar.sureli = ayar.sureli === false; putAyar(); draw(); });
  const sb = $('aySeslendirme'); if (sb) sb.addEventListener('click', () => { ayar.seslendirme = ayar.seslendirme === false; putAyar(); anlaticiDuzey(); draw(); });
  for (const [k, id, vid] of DUZEY) $(id).addEventListener('input', e => {
    ayar[k] = +e.target.value / 100; $(vid).textContent = '%' + yuzde(ayar[k]); putAyar(); sesDuzey(); anlaticiDuzey();
    // Efekt düzeyi değişince kısa bir örnek tık (çok sık değil).
    if (k === 'efekt' && performance.now() - ornekT > 150) { ornekT = performance.now(); sesSatir(); }
  });
  $('ayKapat').addEventListener('click', () => { $('ayarlar').classList.remove('on'); renderWorlds(); });
}
