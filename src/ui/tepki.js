// Araya girme çipleri (src/engine/tepki.js kuralları): altyazının hemen üstünde 2-3 kısa tepki, birkaç saniye.
// Akış durmaz. Dokunulursa seçilen tepki "Sen" balonu olarak bir an kalır; dokunulmazsa çipler söner (sustun).
// Çip dokunuşu hikâyeyi ilerletmez (olay #play'e ulaşmaz).
import { azHareket } from '../engine/state.js';

let kok = null, zaman = null, aktif = null, secT = null;

function kur() {
  if (kok || typeof document === 'undefined') return kok;
  kok = document.createElement('div'); kok.id = 'tepki'; kok.setAttribute('role', 'group'); kok.setAttribute('aria-label', 'Araya gir');
  for (const ev of ['click', 'pointerdown', 'touchend']) kok.addEventListener(ev, e => e.stopPropagation());
  const play = document.getElementById('play'), dlg = document.getElementById('dlg');
  if (play && dlg) play.insertBefore(kok, dlg); else document.body.appendChild(kok);
  return kok;
}

// sec: { k, ad, secenekler: [{ t, y, ifade }] }, sure: sn; secildi(secenek) çağrılır. Dönen: kimlik (kapatmak için).
export function tepkiGoster(sec, sure, secildi) {
  if (!kur()) return null;
  tepkiKapat(true);
  const no = {}; aktif = no;
  kok.textContent = ''; kok.className = 'on';
  kok.style.setProperty('--tsure', sure + 's');
  const ust = document.createElement('div'); ust.className = 'tp-ust'; ust.textContent = 'Araya gir';
  const sira = document.createElement('div'); sira.className = 'tp-sira';
  sec.secenekler.forEach((s, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tp' + (s.y > 0 ? ' sicak' : s.y < 0 ? ' soguk' : ''); b.textContent = s.t;
    b.style.setProperty('--i', i);
    b.addEventListener('click', e => {
      e.stopPropagation(); if (aktif !== no || kok.classList.contains('secildi')) return;
      clearTimeout(zaman); kok.classList.add('secildi'); b.classList.add('bu');
      const balon = document.createElement('div'); balon.className = 'tp-sen'; const ad = document.createElement('b'); ad.textContent = 'Sen'; balon.append(ad, document.createTextNode(' ' + s.t));
      kok.appendChild(balon);
      try { secildi && secildi(s); } catch (err) { console.warn('Tepki:', err); }
      secT = setTimeout(() => { if (aktif === no) tepkiKapat(); }, azHareket() ? 900 : 1500);
    });
    sira.appendChild(b);
  });
  const cubuk = document.createElement('i'); cubuk.className = 'tp-cubuk';
  kok.append(ust, sira, cubuk);
  zaman = setTimeout(() => { if (aktif === no) tepkiKapat(); }, sure * 1000);
  return no;
}
export function tepkiKapat(hemen) {
  clearTimeout(zaman); clearTimeout(secT); aktif = null;
  if (!kok) return;
  if (hemen) { kok.className = ''; kok.textContent = ''; return; }
  kok.classList.add('cik'); kok.classList.remove('on');
  setTimeout(() => { if (!aktif && kok) { kok.className = ''; kok.textContent = ''; } }, 260);
}
export const tepkiAcik = () => !!aktif;
