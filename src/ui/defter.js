import { S } from '../engine/state.js';
import { flags, guven } from '../engine/progress.js';
import { GUVEN_VARSAYILAN } from '../engine/rules.js';
import { $ } from './dom.js';

// Defter: cinayet hikâyelerinde bulunan deliller, flört hikâyelerinde karakterlerle yakınlık.
// Hikâye nesnesi:  deliller: { kimlik: { ad, t } }   iliskiler: { guvenAnahtari: { ad, tur?: 'guven' } }  (tur 'guven': kalp yerine ● gösterilir)
export function defterGoster(w) { $('defterBtn').style.display = w && (w.deliller || w.iliskiler) ? '' : 'none'; }

function ac() {
  const w = S.world; if (!w) return;
  $('dfAd').textContent = w.deliller ? 'Dedektif defteri' : 'Defter';
  const il = $('dfIliski'); il.textContent = '';
  if (w.iliskiler) {
    const h = document.createElement('div'); h.className = 'sezon'; h.textContent = 'Yakınlık ve güven'; il.appendChild(h);
    for (const k in w.iliskiler) {
      const v = guven[k] !== undefined ? guven[k] : GUVEN_VARSAYILAN, row = document.createElement('div'); row.className = 'item';
      const b = document.createElement('b'); b.textContent = w.iliskiler[k].ad || k; const gv = w.iliskiler[k].tur === 'guven';
      const s = document.createElement('span'); s.className = gv ? 'guven' : 'kalp'; s.textContent = gv ? '●'.repeat(v) + '○'.repeat(5 - v) : '♥'.repeat(v) + '♡'.repeat(5 - v); row.append(b, s); il.appendChild(row);
    }
  }
  const dl = $('dfDelil'); dl.textContent = '';
  if (w.deliller) {
    const ids = Object.keys(w.deliller), bulunan = ids.filter(k => flags.has('delil_' + k));
    const h = document.createElement('div'); h.className = 'sezon'; h.textContent = 'Deliller · ' + bulunan.length + ' / ' + ids.length; dl.appendChild(h);
    if (!bulunan.length) { const p = document.createElement('p'); p.textContent = 'Henüz delil yok. Sorular sor, etrafa bak.'; dl.appendChild(p); }
    for (const k of bulunan) { const d = w.deliller[k], row = document.createElement('div'); row.className = 'delil';
      const b = document.createElement('b'); b.textContent = d.ad; const t = document.createElement('span'); t.textContent = d.t || ''; row.append(b, t); dl.appendChild(row); }
  }
  $('defter').classList.add('on');
}
export function initDefter() {
  $('defterBtn').addEventListener('click', e => { e.stopPropagation(); ac(); });
  $('dfKapat').addEventListener('click', () => $('defter').classList.remove('on'));
  $('defter').addEventListener('click', e => e.stopPropagation());
}
