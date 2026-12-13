// Bir düğümden sonra gelebilecek düğümlerin mekân + ruh hâli ikilileri (plakaları önceden indirmek için).
// Saf işlev: düğümün next, route ve choices[].to hedefleri, satırsız yönlendirmeler bir adım izlenir.
export function sonrakiMekanlar(n, ep) {
  if (!n || !ep || !ep.nodes) return [];
  const hedefler = new Set();
  if (n.next) hedefler.add(n.next);
  for (const r of n.route || []) if (r && r[1]) hedefler.add(r[1]);
  for (const c of n.choices || []) if (c && c.to) hedefler.add(c.to);
  const out = [], gor = new Set();
  for (let id of hedefler) {
    let m = ep.nodes[id], adim = 0;
    while (m && m.route && !m.lines && adim++ < 4) { id = m.route[0] && m.route[0][1]; m = ep.nodes[id]; }
    if (!m) continue;
    const set = m.set || ep.set, a = set + '|' + (m.mood || '');
    if (gor.has(a)) continue; gor.add(a); out.push([set, m.mood || null]);
  }
  return out.slice(0, 4);
}
