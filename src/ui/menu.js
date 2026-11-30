import { WORLDS } from '../stories/index.js';
import { S } from '../engine/state.js';
import { saves, endsOf, realEnds } from '../engine/progress.js';
import { startWorld, stopPlay } from '../engine/dialog.js';
import { isSeason, episodesOf, playable } from '../engine/episodes.js';
import { badge } from '../engine/sezon.js';
import { openBolumler } from './bolum.js';
import { adim } from '../avatar/profil.js';
import { loadSet, setMood, hideCast } from '../scene/stage.js';
import { els, $ } from './dom.js';
import { openKur, kuralGoruldu } from './kurallar.js';
import { sesMenu } from '../audio/ses.js';

// Ana menü: türlere göre raflanmış hikâye kartları.
export function showMenu() {
  stopPlay(); sesMenu(); els.toast.classList.remove('on');
  els.play.classList.remove('on'); els.end.classList.remove('on'); for (const id of ['bolumler', 'bolumSonu', 'onceki']) $(id).classList.remove('on');
  els.menu.classList.add('on'); els.toMenu.style.display = 'none'; $('restart').style.display = 'none'; $('defterBtn').style.display = 'none'; $('defter').classList.remove('on');
  els.topAd.textContent = 'Senaryo Sende'; els.topTur.textContent = 'Etkileşimli dizi'; hideCast(); $('whoAd').textContent = adim(); renderWorlds();
}

export function renderWorlds() {
  els.worlds.textContent = ''; let lastTur = null, grid = null;
  const shelf = t => { const hd = document.createElement('div'); hd.className = 'raf'; hd.textContent = t; els.worlds.appendChild(hd); grid = document.createElement('div'); grid.className = 'grid'; els.worlds.appendChild(grid); };
  for (const w of WORLDS) {
    if (w.tur !== lastTur) { shelf(w.tur); lastTur = w.tur; }
    const b = document.createElement('button'); b.className = 'world'; b.style.setProperty('--c', w.renk);
    const tur = document.createElement('span'); tur.className = 'tur'; tur.textContent = w.sure;
    const ad = document.createElement('b'); ad.className = 'serif'; ad.textContent = w.ad;
    const d = document.createElement('span'); d.className = 'd'; d.textContent = w.ozet;
    const s = document.createElement('span'); s.className = 's'; const total = endsOf(w).length, got = realEnds(w).length;
    for (let i = 0; i < total; i++) { const dot = document.createElement('i'); if (i < got) dot.className = 'f'; s.appendChild(dot); }
    s.appendChild(document.createTextNode(' ' + got + ' / ' + total + ' son'));
    b.append(tur, ad, d, s);
    if (isSeason(w)) { const eps = episodesOf(w), ep = document.createElement('span'); ep.className = 'bl';
      ep.textContent = eps.length + ' bölüm' + (eps.some(e => !playable(e)) ? ' · ' + eps.filter(playable).length + ' bölüm yayında' : ''); b.insertBefore(ep, s); }
    const rozet = isSeason(w) ? badge(w) : (saves[w.id] && w.nodes[saves[w.id].n] ? 'Kaldığın yerden devam' : null);
    if (rozet) { const go = document.createElement('span'); go.className = 'go'; go.textContent = rozet; b.appendChild(go); }
    // Sezonlu hikâyede karta dokununca bölüm listesi açılır.
    const open = () => (isSeason(w) ? openBolumler(w) : startWorld(w));
    b.addEventListener('click', () => { if (kuralGoruldu()) open(); else openKur(open); });
    b.addEventListener('pointerenter', () => { if (!S.playing && !S.creating) { loadSet(w.set); setMood(); } });
    grid.appendChild(b);
  }
  shelf('Yakında');
  for (const t of ['Dönem dizisi', 'Hastane', 'Bilim kurgu', 'Ağa konağı']) { const b = document.createElement('div'); b.className = 'world soon'; const ad = document.createElement('b'); ad.className = 'serif'; ad.textContent = t; const d = document.createElement('span'); d.className = 'd'; d.textContent = 'Bu türün hikâyesi yazılıyor.'; b.append(ad, d); grid.appendChild(b); }
}
