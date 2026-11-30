import { WORLDS } from '../stories/index.js';
import { realEnds } from '../engine/progress.js';
import { allEnds } from '../engine/episodes.js';
import { $ } from './dom.js';

// Koleksiyon: her sonun bıraktığı ödüller.
export function openKol() {
  const list = $('kolList'); list.textContent = ''; let got = 0, total = 0;
  for (const w of WORLDS) { const mine = realEnds(w); for (const { key, node: n } of allEnds(w)) { if (!n.odul) continue; total++; const has = mine.includes(key); if (has) got++;
    const row = document.createElement('div'); row.className = 'item' + (has ? '' : ' lock'); const b = document.createElement('b'); b.textContent = has ? n.odul.ad + (n.odul.aks ? ' (avatara takılır)' : '') : '? ? ?';
    const s = document.createElement('span'); s.textContent = w.ad + (has ? ' · ' + n.ad : ''); row.append(b, s); list.appendChild(row); } }
  $('kolNote').textContent = got + ' / ' + total + ' ödül. Her son farklı bir ödül bırakır.'; $('kol').classList.add('on');
}
export function initKoleksiyon() {
  $('openKol').addEventListener('click', openKol); $('kolKapat').addEventListener('click', () => $('kol').classList.remove('on'));
}
