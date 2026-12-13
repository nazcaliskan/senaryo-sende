// Görsel anlatım (DOM katmanı): anlatılan nesne/olay ekranda küçük bir illüstrasyon "insert"i olarak belirir;
// metindeki ışık/hava olayları sahnenin ruh hâline geçici olarak yansır.
// Motor tek bir kancayla çağırır: dialog.js showLine → gorselSatir(satır, biçimlenmiş metin, düğüm).
// Kurallar: ./kurallar.js · çizimler: ./ciz.js · sınırlar: ./secici.js. Akışı, kararları, bayrakları değiştirmez.
import { S, azHareket } from '../engine/state.js';
import { ayar } from '../engine/progress.js';
import { N } from '../stories/_ortak.js';
import { setMood } from '../scene/stage.js';
import { satirAday, ruhEsle, TURLER } from './kurallar.js';
import { insertSVG } from './ciz.js';
import { Secici } from './secici.js';

const CSS = `
#gorsel { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
#gorsel .gv-karart { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 40%, rgba(4,6,16,.55), rgba(0,0,6,.92)); opacity: 0; transition: opacity 1.4s ease; }
#gorsel .gv-flas { position: absolute; inset: 0; background: #e8f2ff; opacity: 0; mix-blend-mode: screen; }
#gorsel .gv-flas.on { animation: gvFlas 1.1s ease-out; }
@keyframes gvFlas { 0% { opacity: 0 } 6% { opacity: .75 } 14% { opacity: .08 } 22% { opacity: .55 } 100% { opacity: 0 } }
#gorsel .gv { position: absolute; left: 0; top: 0; width: var(--gw, 240px); transform-origin: 50% 0;
  filter: drop-shadow(0 14px 22px rgba(0,0,0,.55)) drop-shadow(0 0 1px rgba(0,0,0,.6));
  opacity: 0; translate: var(--gx, 40px) -6px; rotate: var(--gr, 0deg); transition: opacity .38s ease, translate .5s cubic-bezier(.2,.9,.25,1.15); }
#gorsel .gv.on { opacity: 1; translate: 0 0; }
#gorsel .gv.cik { opacity: 0; translate: var(--gx, 40px) 0; transition: opacity .3s ease, translate .35s ease-in; }
#gorsel .gv svg { display: block; width: 100%; height: auto; }
#gorsel.az .gv, #gorsel.az .gv.cik { translate: 0 0; transition: opacity .3s ease; }
`;

let kok = null, karartEl = null, flasEl = null, aktif = null, secici = new Secici(), sonDugum = null, sonBolum = null, satirNo = 0;
let gecici = null;       // { dugum, mood } — metin olayının uyguladığı geçici ruh hâli
let bekleyen = null;     // mesajı sonraki satırda gelecek insert

const azMi = () => azHareket() || !!(ayar && (ayar.azHareket || ayar.hareketAzalt));
const simdi = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;

function kur() {
  if (kok || typeof document === 'undefined') return !!kok;
  const st = document.createElement('style'); st.id = 'gorselStil'; st.textContent = CSS; document.head.appendChild(st);
  kok = document.createElement('div'); kok.id = 'gorsel'; kok.setAttribute('aria-hidden', 'true');
  karartEl = document.createElement('div'); karartEl.className = 'gv-karart';
  flasEl = document.createElement('div'); flasEl.className = 'gv-flas';
  kok.append(karartEl, flasEl);
  // karakterlerin üstünde, anlatı kutusunun, üst çubuğun ve geçiş karartmasının altında
  const k2 = document.getElementById('kadro2d');
  if (k2 && k2.parentNode) k2.parentNode.insertBefore(kok, k2.nextSibling); else document.body.prepend(kok);
  const play = document.getElementById('play');
  if (play && window.MutationObserver) new MutationObserver(() => { if (!play.classList.contains('on')) gizle(); if (!S.playing) temizle(); }).observe(play, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', () => { if (aktif) yerlestir(aktif.el); });
  return true;
}

// ---------------------------------------------------------------- yerleşim
// Insert'in karakter yüzlerini, anlatı kutusunu ve telefon ekranını kapatmadığı yer: üst köşeler ya da üst orta.
const kesisim = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
const dikdortgen = el => { if (!el) return null; const r = el.getBoundingClientRect(); return r.width && r.height ? { l: r.left, r: r.right, t: r.top, b: r.bottom } : null; };
function engeller() {
  const out = [];
  // fotogerçekçi karakterler (src/scene/fotograf/): baş, görüntünün üstten %12-%32'si
  for (const e of document.querySelectorAll('#foto .fk:not(.gizli)')) {
    const r = e.getBoundingClientRect(); if (!r.width) continue;
    const cx = r.left + r.width / 2;
    out.push({ l: cx - r.width * 0.22, r: cx + r.width * 0.22, t: r.top + r.height * 0.1, b: r.top + r.height * 0.34, w: 3 });
  }
  for (const e of document.querySelectorAll('#kadro2d .k2kutu:not(.gizli)')) {
    const r = e.getBoundingClientRect(); if (!r.width) continue;
    const cx = r.left + r.width / 2;   // baş: kutunun üst dörtte biri, ortada
    out.push({ l: cx - r.width * 0.26, r: cx + r.width * 0.26, t: r.top + r.height * 0.03, b: r.top + r.height * 0.3, w: 3 });
  }
  for (const id of ['dlg', 'tel', 'toast']) { const d = dikdortgen(document.getElementById(id)); if (d) out.push({ ...d, w: 6 }); }
  return out;
}
function yerlestir(el) {
  const W = innerWidth, H = innerHeight, dikey = W / H < 0.8;
  const ust = (dikdortgen(document.getElementById('top')) || { b: 50 }).b + 8;
  const dlg = dikdortgen(document.getElementById('dlg')), alt = (dlg ? dlg.t : H * 0.7) - 10;
  const oran = (el.firstChild && el.firstChild.viewBox && el.firstChild.viewBox.baseVal.height / el.firstChild.viewBox.baseVal.width) || 1.05;
  let gw = dikey ? Math.min(W * 0.44, 210) : Math.max(180, Math.min(W * 0.17, 250));
  gw = Math.min(gw, Math.max(110, (alt - ust) / oran));      // anlatı kutusuna değmesin
  const kenar = Math.max(12, W * 0.02), eng = engeller();
  let en = null;
  for (const olcek of [1, 0.82, 0.68]) {
    const w = gw * olcek, h = w * oran;
    const adaylar = [[W - w - kenar, ust, 0], [kenar, ust, 1], [W - w - kenar, ust + H * 0.1, 2], [kenar, ust + H * 0.1, 3], [(W - w) / 2, ust, 4]];
    for (const [x, y, sira] of adaylar) {
      if (y + h > alt) continue;
      const k = { l: x, r: x + w, t: y, b: y + h };
      const ceza = eng.reduce((a, e) => a + kesisim(k, e) * e.w, 0) / (w * h) + sira * 0.01 + (1 - olcek) * 0.3;
      if (!en || ceza < en.ceza) en = { x, y, w, ceza, sag: x > W / 2 };
    }
    if (en && en.ceza < 0.05) break;
  }
  if (!en) en = { x: W - gw - kenar, y: ust, w: gw, sag: true };
  el.style.setProperty('--gw', Math.round(en.w) + 'px');
  el.style.left = Math.round(en.x) + 'px'; el.style.top = Math.round(en.y) + 'px';
  el.style.setProperty('--gx', (en.sag ? 46 : -46) + 'px');
}

// ---------------------------------------------------------------- göster / gizle
function goster(aday) {
  gizle();
  const el = document.createElement('div'); el.className = 'gv gv-' + aday.tur; el.dataset.tur = aday.tur;
  el.innerHTML = insertSVG(aday.tur, aday.veri);
  const T = TURLER[aday.tur];
  el.style.setProperty('--gr', T.cerceve === 'polaroid' ? ((satirNo % 2 ? 1 : -1) * 2.5) + 'deg' : '0deg');
  kok.appendChild(el); yerlestir(el);
  void el.offsetWidth; el.classList.add('on');
  aktif = { el, satir: satirNo, tur: aday.tur, veri: aday.veri, zaman: setTimeout(gizle, 15000) };
}
export function gizle() {
  if (!aktif) return;
  const { el, zaman } = aktif; aktif = null; clearTimeout(zaman);
  el.classList.remove('on'); el.classList.add('cik');
  setTimeout(() => el.remove(), 450);
}

// ---------------------------------------------------------------- ruh hâli olayları
function ruhUygula(etki, dugum) {
  if (etki.karart !== undefined) karartEl.style.opacity = String(etki.karart);
  if (etki.flas && !azMi()) { flasEl.classList.remove('on'); void flasEl.offsetWidth; flasEl.classList.add('on'); }
  const hedef = etki.mood === null ? (dugum && dugum.mood) : etki.mood;
  if (etki.mood !== undefined && (!gecici || gecici.mood !== hedef) && (etki.mood === null || (dugum && dugum.mood) !== hedef)) {
    try { setMood(hedef); gecici = { dugum, mood: hedef }; } catch (e) { /* sahne hazır değil */ }
  }
}
function temizle() {
  gizle(); bekleyen = null; gecici = null;
  if (karartEl) karartEl.style.opacity = '0';
}

// ---------------------------------------------------------------- kanca
// satir: [konuşan, metin, koşul?, gorsel?] · metin: biçimlenmiş metin · dugum: S.node
export function gorselSatir(satir, metin, dugum) {
  try {
    if (!satir || !kur()) return;
    kok.classList.toggle('az', azMi());
    satirNo++;
    if (S.ep !== sonBolum) { sonBolum = S.ep; secici = new Secici(); }
    if (dugum !== sonDugum) {
      // yeni sahne: geçici ışık/karartma biter (goNode düğümün kendi ruh hâlini zaten uyguladı)
      const ilk = !sonDugum; sonDugum = dugum; bekleyen = null; gecici = null;
      if (karartEl) karartEl.style.opacity = '0';
      if (!ilk) gizle();
    }
    const i = dugum && dugum.lines ? dugum.lines.indexOf(satir) : 0;
    // önceki satırda "…bir mesaj:" diye biten bildirim: bu satır mesajın kendisi
    if (bekleyen && aktif && aktif === bekleyen.aktif) {
      const m = (/“([^”]+)”/.exec(metin) || [])[1] || (satir[0] === N ? metin : null);
      bekleyen = null;
      if (m) { const veri = { ...aktif.veri, mesaj: m.trim() }; delete veri.bekle; goster({ tur: aktif.tur, veri }); return; }
    }
    bekleyen = null;
    if (satir[0] === N || satir[3]) { const r = ruhEsle(metin); if (r) ruhUygula(r, dugum); }
    const aday = satirAday(satir, dugum, S.world, i < 0 ? 0 : i, metin, N);
    // ekrandaki telefon insert'i mesajsızsa ve bu satır mesajın kendisini veriyorsa: aynı insert güncellenir (sınır sayılmaz)
    if (aday && aktif && !aktif.veri.mesaj && aday.veri && aday.veri.mesaj && TURLER[aday.tur].telefon && TURLER[aktif.tur].telefon) {
      goster({ tur: aktif.tur, veri: { ...aktif.veri, ...aday.veri } }); return;
    }
    if (aday && secici.dene(aday, simdi())) {
      goster(aday);
      if (aday.veri && aday.veri.bekle) bekleyen = { aktif };
      return;
    }
    // insert iki satır ekranda kalır, sonra kayarak çekilir
    if (aktif && satirNo - aktif.satir >= 2) gizle();
  } catch (e) { if (typeof console !== 'undefined') console.warn('gorsel:', e); }
}

// Test/hata ayıklama: seçicinin zaman sınırlarını sıfırlar (ekran görüntüsü betikleri art arda hızlı ilerlerken).
export function gorselSifirla() { secici = new Secici(); }
if (typeof window !== 'undefined') window.__gorsel = { sifirla: gorselSifirla, gizle };
