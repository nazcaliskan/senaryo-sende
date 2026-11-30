import { S } from './state.js';
import { flags, cond, saves, putSaves } from './progress.js';
import { normChoice } from './graph.js';
import { fadeThrough, clearFade } from './transition.js';
import { N } from '../stories/_ortak.js';
import { fmt } from '../avatar/profil.js';
import { els, $, toast } from '../ui/dom.js';
import { loadSet, setMood, stageCast, loadCast, currentSet } from '../scene/stage.js';
import { showEnd } from '../ui/end.js';

// Diyalog motoru: düğümler arasında gezinir, satırları daktilo efektiyle yazar, kararları gösterir.
let lines = [], lineI = 0, full = '', shown = 0, typing = false, waitingChoice = false, busy = false;

export function tickText(dt) {
  if (!typing) return; shown += dt * 52;
  if (shown >= full.length) { shown = full.length; typing = false; els.hint.textContent = 'devam etmek için dokun'; }
  els.text.textContent = full.slice(0, Math.floor(shown));
}
const lum = c => ((c >> 16) & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11;
function showLine() {
  const [k, t] = lines[lineI];
  if (k === N) { els.who.textContent = 'Anlatıcı'; els.who.className = 'narr'; els.who.style.background = ''; els.who.style.color = ''; S.speaker = null; }
  else { const c = S.world.cast[k]; els.who.textContent = c.ad; els.who.className = ''; els.who.style.background = '#' + c.renk.toString(16).padStart(6, '0'); els.who.style.color = lum(c.renk) > 150 ? '#1a1405' : '#fff'; S.speaker = k; }
  full = fmt(t); shown = 0; typing = true; els.text.textContent = ''; els.hint.textContent = '';
}

export function goNode(id) {
  const world = S.world;
  let n = world.nodes[id];
  while (n.route) { id = n.route.find(r => cond(r[0]))[1]; n = world.nodes[id]; }
  const set = n.set || world.set, change = set !== currentSet() || !!n.bolum, w0 = world;
  els.choices.classList.remove('on'); els.choices.textContent = ''; waitingChoice = false; S.speaker = null;
  const enter = () => {
    S.node = n; loadSet(set); setMood(n.mood);
    stageCast((n.on || []).map(k => k.split('?')).filter(p => cond(p[1])).map(p => p[0]));
    if (n.toast) toast(n.toast);
    if (n.end) { delete saves[world.id]; putSaves(); els.play.classList.remove('on'); setTimeout(() => showEnd(id), 1200); return; }
    saves[world.id] = { n: id, f: [...flags] }; putSaves();
    lines = n.lines.filter(l => cond(l[2])); lineI = 0;
    if (!busy) { els.play.classList.add('on'); showLine(); }
  };
  if (!change) { enter(); return; }
  busy = true; els.play.classList.remove('on');
  fadeThrough(n.bolum, () => {
    if (!S.playing || S.world !== w0) return false;
    enter();
  }, n.bolum ? 1600 : 260, ok => {
    busy = false;
    if (ok && S.playing && S.node === n && !n.end) { els.play.classList.add('on'); showLine(); }
  });
}

export function advance() {
  const node = S.node;
  if (!S.playing || waitingChoice || busy || !node || node.end) return;
  if (typing) { shown = full.length; return; }
  if (lineI < lines.length - 1) { lineI++; showLine(); return; }
  if (!node.choices) { goNode(node.next); return; }
  waitingChoice = true; els.hint.textContent = 'kararın?'; S.speaker = null;
  node.choices.map(normChoice).filter(c => cond(c.if)).forEach((c, i) => {
    const b = document.createElement('button'), s = document.createElement('small'); s.textContent = 'Seçim ' + (i + 1); b.append(s, document.createTextNode(fmt(c.t)));
    b.addEventListener('click', e => { e.stopPropagation(); if (c.set) flags.add(c.set); if (c.toast) toast(c.toast); goNode(c.to); }); els.choices.appendChild(b); });
  if (node.ipucu) { const hb = document.createElement('button'); hb.id = 'ipucu'; hb.textContent = 'İpucu göster'; const tip = node.ipucu;
    hb.addEventListener('click', e => { e.stopPropagation(); const d = document.createElement('div'); d.id = 'ipucuT'; d.textContent = 'İpucu: ' + tip; hb.replaceWith(d); }); els.choices.appendChild(hb); }
  els.choices.classList.add('on');
}

export function startWorld(w, fresh) {
  S.world = w; S.playing = true; flags.clear(); busy = false; S.node = null; loadCast(w); S.lookX = 0;
  els.menu.classList.remove('on'); els.end.classList.remove('on'); els.toMenu.style.display = ''; $('restart').style.display = '';
  els.topAd.textContent = w.ad; els.topTur.textContent = w.tur;
  const sv = !fresh && saves[w.id];
  if (sv && w.nodes[sv.n] && !w.nodes[sv.n].end) { for (const f of sv.f || []) flags.add(f); goNode(sv.n); } else goNode(w.start);
}

// Menüye dönerken motoru durdurur.
export function stopPlay() { S.playing = false; S.speaker = null; S.node = null; busy = false; clearFade(); }

export const isWaitingChoice = () => waitingChoice;
export const debugState = () => ({ node: S.node, busy, waitingChoice, typing, lineI, n: lines.length });
