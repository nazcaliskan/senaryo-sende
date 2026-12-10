import { WORLDS } from '../stories/index.js';
import { S } from '../engine/state.js';
import { saves, endsOf, realEnds } from '../engine/progress.js';
import { startWorld, stopPlay } from '../engine/dialog.js';
import { isSeason, episodesOf } from '../engine/episodes.js';
import { badge } from '../engine/sezon.js';
import { openBolumler } from './bolum.js';
import { adim } from '../avatar/profil.js';
import { loadSet, setMood, hideCast } from '../scene/stage.js';
import { els, $ } from './dom.js';
import { openKur, kuralGoruldu } from './kurallar.js';
import { sesMenu } from '../audio/ses.js';
import { kapak, kapakResmi } from './kapak.js';
import { kategorisi, KATEGORILER } from './kategori.js';
import { sesliBolumVar, sesliRozet } from '../audio/sesli.js';

// Ana menü: kapaklı hikâye kartları, kategori filtresi ve "Kaldığın yerden" rafı.
export function showMenu() {
  stopPlay(); sesMenu(); els.toast.classList.remove('on');
  els.play.classList.remove('on'); els.end.classList.remove('on'); for (const id of ['bolumler', 'bolumSonu']) $(id).classList.remove('on', 'ozetli');
  els.menu.classList.add('on'); els.toMenu.style.display = 'none'; $('restart').style.display = 'none'; $('otoBtn').style.display = 'none'; $('defterBtn').style.display = 'none'; $('defter').classList.remove('on');
  els.topAd.textContent = 'Senaryo Sende'; els.topTur.textContent = 'Etkileşimli dizi'; hideCast(); $('whoAd').textContent = adim(); renderWorlds();
}

let secKat = 'Tümü', onizleT = 0;

function ilerleme(w) {
  const total = endsOf(w).length, got = realEnds(w).length;
  if (!isSeason(w)) return { oran: total ? got / total : 0, yazi: got + ' / ' + total + ' son', bas: !!(saves[w.id] && w.nodes[saves[w.id].n]) };
  const eps = episodesOf(w), s = saves[w.id], bitti = s && s.tamam ? s.tamam.length : 0;
  const yarim = s && s.n ? 0.5 : 0;
  return { oran: Math.min(1, (bitti + yarim) / eps.length), yazi: (bitti ? bitti + ' / ' + eps.length + ' bölüm' : eps.length + ' bölüm') + (total ? ' · ' + got + ' / ' + total + ' son' : ''), bas: !!s && (bitti > 0 || !!s.n) };
}
// Kapak görüntüleri kart ekrana yaklaşınca üretilir (kapak.js: boşta, tek tek, önbellekli).
const izleyici = typeof IntersectionObserver === 'function' ? new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { izleyici.unobserve(e.target); const f = e.target._yukle; e.target._yukle = null; if (f) f(); } }, { rootMargin: '200px' }) : null;
function kapakIzle(cv, f) { if (!izleyici) { f(); return; } cv._yukle = f; izleyici.observe(cv); }
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };

function kart(w, kucuk) {
  const b = el('button', 'world' + (kucuk ? ' mini' : '')); b.style.setProperty('--c', w.renk);
  const kp = kapak(w), cv = el('div', 'kapak resimli'); cv.style.background = kp.arka;
  // Sinematik kapak görüntüsü (Blender); yüklenemezse 2D yedek kapak (karakter çizimleri) kurulur.
  const resim = el('img', 'kapakResim'); resim.alt = ''; resim.draggable = false; resim.decoding = 'async'; resim.loading = 'lazy';
  resim.onload = () => cv.classList.add('hazir');
  resim.onerror = () => {
    resim.remove(); cv.classList.remove('resimli');
    const imgler = kp.kisiler.map(k => { const im = el('img', 'kk k' + k.i + ' n' + k.n); im.alt = ''; im.draggable = false; im.decoding = 'async'; cv.insertBefore(im, cv.firstChild); return im; });
    kapakIzle(cv, () => kp.yukle().forEach((p, i) => p.then(src => { const im = imgler[i]; if (!src || !im) return; im.onload = () => im.classList.add('hazir'); im.src = src; })));
  };
  resim.src = kapakResmi(w); cv.appendChild(resim);
  cv.appendChild(el('span', 'etk tur', kategorisi(w)[0]));
  if (isSeason(w)) cv.appendChild(el('span', 'etk bl', episodesOf(w).length + ' bölüm'));
  if (sesliBolumVar(w)) { const r = sesliRozet(isSeason(w) ? '🎧 1. bölüm sesli' : '🎧 Sesli'); r.classList.add('etk'); cv.appendChild(r); }   // ElevenLabs seslendirmesi
  const bs = el('div', 'baslik'); bs.append(el('small', '', w.tur), el('b', 'f-dizi', w.ad)); cv.appendChild(bs);
  const pr = ilerleme(w), alt = el('div', 'alt');
  if (!kucuk) alt.appendChild(el('span', 'd', w.ozet));
  const bar = el('div', 'ilerle'), dol = el('i'); dol.style.width = Math.round(pr.oran * 100) + '%'; bar.appendChild(dol);
  alt.append(bar, el('span', 's', pr.yazi));
  const rozet = isSeason(w) ? badge(w) : (pr.bas ? 'Kaldığın yerden devam' : null);
  if (rozet) alt.appendChild(el('span', 'go', rozet));
  else if (!pr.bas) alt.appendChild(el('span', 'yeni', 'Başla'));
  b.append(cv, alt);
  b.setAttribute('aria-label', w.ad + ', ' + w.tur + (rozet ? ', ' + rozet : ''));
  // Sezonlu hikâyede karta dokununca bölüm listesi açılır.
  const open = () => (isSeason(w) ? openBolumler(w) : startWorld(w));
  b.addEventListener('click', () => { if (kuralGoruldu()) open(); else openKur(open); });
  // Fareyle kartın üstünde bir süre durunca arkadaki mekân o hikâyeninkine geçer (kartlar arasında gezinirken her birini kurmaz).
  b.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(onizleT); onizleT = setTimeout(() => { if (!S.playing && !S.creating && els.menu.classList.contains('on')) { loadSet(w.set); setMood(); } }, 450); });
  b.addEventListener('pointerleave', () => clearTimeout(onizleT));
  return b;
}

export function renderWorlds() {
  els.worlds.textContent = '';
  // Kaldığın yerden: yarım kalan hikâyeler yatay kaydırılan bir rafta.
  const yarim = WORLDS.filter(w => ilerleme(w).bas);
  if (yarim.length) {
    els.worlds.appendChild(el('div', 'raf', 'Kaldığın yerden'));
    const sira = el('div', 'sira'); for (const w of yarim) sira.appendChild(kart(w, true)); els.worlds.appendChild(sira);
  }
  const fl = el('div', 'filtre'); fl.setAttribute('role', 'tablist');
  const grid = el('div', 'grid kapaklar');
  const doldur = () => {
    grid.textContent = '';
    for (const w of WORLDS) if (secKat === 'Tümü' || kategorisi(w).includes(secKat)) grid.appendChild(kart(w));
  };
  for (const k of KATEGORILER) {
    const c = el('button', k === secKat ? 'sel' : '', k); c.setAttribute('role', 'tab'); c.setAttribute('aria-selected', k === secKat);
    c.addEventListener('click', () => { secKat = k; for (const x of fl.children) { x.classList.toggle('sel', x === c); x.setAttribute('aria-selected', x === c); } doldur(); });
    fl.appendChild(c);
  }
  els.worlds.append(el('div', 'raf', 'Hikâyeler'), fl, grid); doldur();
  els.worlds.appendChild(el('div', 'raf', 'Yakında'));
  const yk = el('div', 'grid yakin');
  for (const t of ['Dönem dizisi', 'Hastane', 'Bilim kurgu', 'Ağa konağı']) { const b = el('div', 'world soon'); b.append(el('b', 'f-baslik', t), el('span', 'd', 'Bu türün hikâyesi yazılıyor.')); yk.appendChild(b); }
  els.worlds.appendChild(yk);
}
