// Bölüm benzetimi: bir bölümü, verilen başlangıç durumundan bütün karar dizileriyle oynar.
// Testler kullanır; motorla aynı kuralları (rules.js) uygular.
import { evalCond, applyChoice, applyNode } from './rules.js';
import { normChoice } from './graph.js';
import { gorevleriIsle } from './gorev.js';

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
    if (n.delil || n.adim) { f = new Set(f); g = Object.assign({}, g); applyNode(n, f); gorevleriIsle(ep.gorevler, f, g); }
    if (n.end || n.son) { out.push({ tip: n.end ? 'end' : 'son', id, f, g, yol: [...yol, id] }); return; }
    if (!n.choices) {
      let to = n.next;
      if (!to && n.route) { const r = n.route.find(r => evalCond(r[0], f, g)); if (!r) { err.push(id + ': route eşleşmedi'); return; } to = r[1]; }
      if (!to) { err.push(id + ': çıkmaz (next/choices yok)'); return; }
      walk(to, f, g, [...yol, id]); return;
    }
    const cs = n.choices.map(normChoice).filter(c => evalCond(c.if, f, g));
    if (!cs.length) { err.push(id + ': gösterilecek karar yok'); return; }
    for (const c of cs) { const f2 = new Set(f), g2 = Object.assign({}, g); applyChoice(c, f2, g2); gorevleriIsle(ep.gorevler, f2, g2); walk(c.to, f2, g2, [...yol, id + '#' + n.choices.map(normChoice).indexOf(c)]); }
  };
  walk(ep.start, new Set(state.f), Object.assign({}, state.g), []);
  return { out, err };
}

// Durumları tekilleştirmek için anahtar.
export const stateKey = s => [...s.f].sort().join(',') + '|' + Object.keys(s.g).sort().map(k => k + '=' + s.g[k]).join(',');

// Durum uzayı araması: aynı (düğüm, durum) ikilisine ikinci kez girmez. Yol sayısı patlasa da hızlıdır.
// Dönen: { exits: [{ tip, id, f, g }] (tekil), err, ziyaret }
export function exploreEpisode(ep, state, keep) {
  const err = [], exits = new Map(), seen = new Set();
  const proj = s => (keep ? { f: new Set([...s.f].filter(x => keep.has(x))), g: s.g } : s);
  const stack = [[ep.start, new Set(state.f), Object.assign({}, state.g)]];
  while (stack.length) {
    let [id, f, g] = stack.pop();
    let n = ep.nodes[id];
    if (!n) { err.push('düğüm yok: ' + id); continue; }
    while (n && n.route && !n.lines) { const r = n.route.find(r => evalCond(r[0], f, g)); if (!r) { err.push(id + ': route eşleşmedi'); n = null; break; } id = r[1]; n = ep.nodes[id]; if (!n) err.push('düğüm yok: ' + id); }
    if (!n) continue;
    const key = id + '|' + stateKey(proj({ f, g }));
    if (seen.has(key)) continue; seen.add(key);
    if (n.delil || n.adim) { f = new Set(f); g = Object.assign({}, g); applyNode(n, f); gorevleriIsle(ep.gorevler, f, g); }
    if (n.end || n.son) { const s = proj({ f, g }); exits.set((n.end ? 'end:' : 'son:') + id + '|' + stateKey(s), { tip: n.end ? 'end' : 'son', id, f: s.f, g: s.g }); continue; }
    if (!n.choices) {
      let to = n.next;
      if (!to && n.route) { const r = n.route.find(r => evalCond(r[0], f, g)); if (!r) { err.push(id + ': route eşleşmedi'); continue; } to = r[1]; }
      if (!to) { err.push(id + ': çıkmaz (next/choices yok)'); continue; }
      stack.push([to, f, g]); continue;
    }
    const cs = n.choices.map(normChoice).filter(c => evalCond(c.if, f, g));
    if (!cs.length) { err.push(id + ': gösterilecek karar yok'); continue; }
    for (const c of cs) { const f2 = new Set(f), g2 = Object.assign({}, g); applyChoice(c, f2, g2); gorevleriIsle(ep.gorevler, f2, g2); stack.push([c.to, f2, g2]); }
  }
  return { exits: [...exits.values()], err, ziyaret: seen.size };
}

// Verilen bölümlerin koşullarında geçen bayraklar (güven karşılaştırmaları hariç).
export function usedFlags(eps) {
  const s = new Set(), add = c => { if (!c) return; if (c.includes('&')) { for (const p of c.split('&')) add(p.trim()); return; } if (/[<>=!]=|[<>]/.test(c.replace(/^!/, ''))) return; s.add(c.replace(/^!/, '')); };
  for (const ep of eps) for (const n of Object.values(ep.nodes || {})) {
    for (const l of n.lines || []) add(l[2]);
    for (const c of n.choices || []) add(Array.isArray(c) ? null : c.if);
    for (const r of n.route || []) add(r[0]);
    for (const o of n.on || []) add(o.split('?')[1]);
  }
  return s;
}
