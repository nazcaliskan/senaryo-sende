// Bir düğümden sonra gelebilecek düğümler (plakaları ve karakterleri önceden indirmek için).
// Saf işlevler: düğümün next, route ve choices[].to hedefleri; satırsız yönlendirmeler birkaç adım izlenir.
// choices iki biçimde olabilir: { to } ya da [metin, hedef].
const hedefOf = c => (c && (c.to || (Array.isArray(c) ? c[1] : null))) || null;
export function sonrakiDugumler(n, ep, enCok = 4) {
  if (!n || !ep || !ep.nodes) return [];
  const hedefler = new Set();
  if (n.next) hedefler.add(n.next);
  for (const r of n.route || []) if (r && r[1]) hedefler.add(r[1]);
  for (const c of n.choices || []) { const h = hedefOf(c); if (h) hedefler.add(h); }
  const out = [], gor = new Set();
  for (let id of hedefler) {
    let m = ep.nodes[id], adim = 0;
    while (m && m.route && !m.lines && adim++ < 4) { id = m.route[0] && m.route[0][1]; m = ep.nodes[id]; }
    if (!m || gor.has(id)) continue; gor.add(id); out.push({ id, n: m });
  }
  return out.slice(0, enCok);
}
// Sonraki düğümlerin mekân + ruh hâli ikilileri (tekrarsız).
export function sonrakiMekanlar(n, ep) {
  const out = [], gor = new Set();
  for (const { n: m } of sonrakiDugumler(n, ep, 99)) {
    const set = m.set || ep.set, a = set + '|' + (m.mood || '');
    if (gor.has(a)) continue; gor.add(a); out.push([set, m.mood || null]);
  }
  return out.slice(0, 4);
}
