// Görev arayüzü (kurallar: src/engine/gorev.js): sol üstte küçük görev çipi (dokununca bütün görevler ve adımlar),
// bölüm başında "Yeni görev" kartı, adım/görev bildirimleri ve bölüm sonu özetindeki görev listesi.
// Hiçbiri akışı durdurmaz; dokunuşlar hikâyeyi ilerletmez.
import './oyun.css';
import { gorevDurumu } from '../engine/gorev.js';
import { azHareket } from '../engine/state.js';

let hud = null, panel = null, kart = null, bildirim = null, kartT = null, bilT = null, sonEp = null, sonFlags = null;
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const dur = e => { for (const ev of ['click', 'pointerdown', 'touchend', 'touchstart']) e.addEventListener(ev, x => x.stopPropagation()); };

function kur() {
  if (hud || typeof document === 'undefined') return !!hud;
  hud = el('button', '', ''); hud.id = 'gorevHud'; hud.type = 'button'; hud.setAttribute('aria-expanded', 'false'); dur(hud);
  panel = el('div'); panel.id = 'gorevPanel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Görevler'); dur(panel);
  // kart dokunuşları yutmaz (pointer-events: none): altındaki sahneye düşer ve hikâyeyi ilerletir; kart kendiliğinden kapanır
  kart = el('div'); kart.id = 'gorevKart'; kart.setAttribute('role', 'status');
  bildirim = el('div'); bildirim.id = 'gorevBil'; bildirim.setAttribute('role', 'status'); bildirim.setAttribute('aria-live', 'polite');
  hud.addEventListener('click', () => panelAc(!panel.classList.contains('on')));
  document.body.append(hud, panel, kart, bildirim);
  return true;
}

const durumlar = (ep, flags) => (ep && ep.gorevler ? ep.gorevler.map(g => gorevDurumu(g, flags)) : []);
const anaGorev = L => L.find(d => !d.yan && !d.bitti) || L.find(d => !d.yan) || L[0];
const odulYazi = d => (d.odul && d.odul.not) || '';

// Çipi günceller (ya da gizler). goster: oyun ekranındayız
export function gorevHud(ep, flags, goster = true) {
  if (!kur()) return;
  sonEp = ep; sonFlags = flags;
  const L = durumlar(ep, flags);
  if (!goster || !L.length) { hud.classList.remove('on'); panelAc(false); return; }
  const a = anaGorev(L), yan = L.filter(d => d.yan && !d.bitti).length;
  hud.textContent = '';
  const ik = el('i', 'gh-ik' + (a.bitti ? ' bitti' : '')); ik.setAttribute('aria-hidden', 'true');
  const ic = el('span', 'gh-ic'); ic.append(el('small', '', a.bitti ? 'Görev tamam' : a.yan ? 'Yan görev' : 'Görev'), el('b', '', a.ad));
  const sy = el('span', 'gh-sayi', a.sayi + '/' + a.gerek);
  hud.append(ik, ic, sy);
  if (yan) hud.appendChild(el('span', 'gh-yan', '+' + yan));
  hud.setAttribute('aria-label', 'Görev: ' + a.ad + ', ' + a.sayi + ' / ' + a.gerek + (yan ? ', ' + yan + ' yan görev' : '') + '. Ayrıntı için dokun.');
  hud.classList.add('on');
  if (panel.classList.contains('on')) panelDoldur();
}

function panelDoldur() {
  panel.textContent = '';
  const L = durumlar(sonEp, sonFlags || new Set());
  panel.appendChild(el('h3', '', 'Bu bölümün görevleri'));
  for (const d of L) panel.appendChild(gorevSatiri(d));
  const k = el('button', 'gp-kapat', 'Kapat'); k.type = 'button'; k.addEventListener('click', () => panelAc(false)); panel.appendChild(k);
}
function gorevSatiri(d, ozet) {
  const s = el('div', 'gp-gorev' + (d.bitti ? ' bitti' : '') + (d.yan ? ' yan' : ''));
  const b = el('div', 'gp-bas'); b.append(el('small', '', d.yan ? 'Yan görev' : 'Ana görev'), el('b', '', d.ad), el('span', 'gp-sayi', d.bitti ? '✓' : d.sayi + '/' + d.gerek));
  s.appendChild(b);
  if (d.alt && !ozet) s.appendChild(el('p', '', d.alt));
  const ul = el('ul');
  for (const a of d.adimlar) { const li = el('li', a.tamam ? 'ok' : '', a.ad); li.setAttribute('aria-label', a.ad + (a.tamam ? ' (tamam)' : ' (bekliyor)')); ul.appendChild(li); }
  s.appendChild(ul);
  const o = odulYazi(d); if (o) s.appendChild(el('p', 'gp-odul', (d.bitti ? 'Ödül: ' : 'Ödülü: ') + o));
  return s;
}
export function panelAc(v) {
  if (!panel) return;
  if (v) panelDoldur();
  panel.classList.toggle('on', !!v); hud && hud.setAttribute('aria-expanded', v ? 'true' : 'false');
}

// Bölüm başı kartı: "Yeni görev" — birkaç saniye üstte kalır, kendiliğinden kapanır; akışı ve dokunuşları durdurmaz.
export function gorevKarti(ep, flags) {
  if (!kur()) return;
  const L = durumlar(ep, flags); if (!L.length) return;
  clearTimeout(kartT); kart.textContent = '';
  const a = anaGorev(L), yan = L.filter(d => d.yan);
  kart.append(el('small', '', 'Yeni görev'), el('b', 'f-baslik', a.ad));
  if (a.alt) kart.appendChild(el('p', '', a.alt));
  const ul = el('ul'); for (const x of a.adimlar) ul.appendChild(el('li', x.tamam ? 'ok' : '', x.ad)); kart.appendChild(ul);
  if (yan.length) kart.appendChild(el('p', 'gk-yan', 'Yan görev: ' + yan.map(d => d.ad).join(' · ')));
  kart.classList.remove('cik'); kart.classList.add('on');
  kartT = setTimeout(kartKapat, azHareket() ? 3800 : 5200);
}
export function kartKapat() { if (!kart) return; clearTimeout(kartT); kart.classList.add('cik'); setTimeout(() => kart.classList.remove('on', 'cik'), 320); }

// Bildirim: adım ilerledi ya da görev bitti
export function gorevBildir(tip, d) {
  if (!kur() || !d) return;
  clearTimeout(bilT); bildirim.textContent = '';
  bildirim.className = 'on ' + tip;
  if (tip === 'tamam') { bildirim.append(el('small', '', d.yan ? 'Yan görev tamamlandı' : 'Görev tamamlandı'), el('b', '', d.ad)); const o = odulYazi(d); if (o) bildirim.appendChild(el('span', '', o)); }
  else bildirim.append(el('small', '', 'Görev · ' + d.sayi + '/' + d.gerek), el('b', '', d.ad));
  if (hud) { hud.classList.remove('nabiz'); void hud.offsetWidth; hud.classList.add('nabiz'); }
  bilT = setTimeout(() => { bildirim.className = ''; }, tip === 'tamam' ? 3600 : 2400);
}

export function gorevGizle() {
  if (!hud) return; clearTimeout(kartT); clearTimeout(bilT);
  hud.classList.remove('on'); panelAc(false); kart.classList.remove('on', 'cik'); bildirim.className = '';
}

// Bölüm sonu özetine görev listesi
export function gorevOzet(box, ep, flags) {
  if (!box) return;
  box.textContent = '';
  const L = durumlar(ep, flags); box.style.display = L.length ? '' : 'none';
  if (!L.length) return;
  const biten = L.filter(d => d.bitti).length;
  box.appendChild(el('h3', '', 'Görevler · ' + biten + '/' + L.length));
  for (const d of L) box.appendChild(gorevSatiri(d, true));
}
