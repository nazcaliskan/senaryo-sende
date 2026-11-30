// Bölüm benzetimi: bir bölümü, verilen başlangıç durumundan bütün karar dizileriyle oynar.
// Testler kullanır; motorla aynı kuralları (rules.js) uygular.
import { evalCond, applyChoice } from './rules.js';
import { normChoice } from './graph.js';

// state: { f: Set, g: {} }. Dönen her sonuç: { tip: 'son'|'end', id, f, g, yol }
export function playEpisode(ep, state, maxDepth = 300) {
  const out = [], err = [];
  const walk = (id, f, g, yol) => {
    if (yol.length > maxDepth) { err.push('sonsuz döngü: ' + yol.join(' > ')); return; }
    let n = ep.nodes[id];
    if (!n) { err.push('düğüm yok: ' + id + ' (' + yol.join(' > ') + ')'); return; }
    while (n.route && !n.lines) {
      const r = n.route.find(r => evalCond(r[0], f, g));
      if (!r) { err.push(id + ': route eşleşmedi'); return; }
      id = r[1]; n = ep.nodes[id];
      if (!n) { err.push('düğüm yok: ' + id); return; }
    }
    if (n.end || n.son) { out.push({ tip: n.end ? 'end' : 'son', id, f, g, yol: [...yol, id] }); return; }
    if (!n.choices) {
      let to = n.next;
      if (!to && n.route) { const r = n.route.find(r => evalCond(r[0], f, g)); if (!r) { err.push(id + ': route eşleşmedi'); return; } to = r[1]; }
      if (!to) { err.push(id + ': çıkmaz (next/choices yok)'); return; }
      walk(to, f, g, [...yol, id]); return;
    }
    const cs = n.choices.map(normChoice).filter(c => evalCond(c.if, f, g));
    if (!cs.length) { err.push(id + ': gösterilecek karar yok'); return; }
    for (const c of cs) { const f2 = new Set(f), g2 = Object.assign({}, g); applyChoice(c, f2, g2); walk(c.to, f2, g2, [...yol, id + '#' + n.choices.map(normChoice).indexOf(c)]); }
  };
  walk(ep.start, new Set(state.f), Object.assign({}, state.g), []);
  return { out, err };
}

// Durumları tekilleştirmek için anahtar.
export const stateKey = s => [...s.f].sort().join(',') + '|' + Object.keys(s.g).sort().map(k => k + '=' + s.g[k]).join(',');
