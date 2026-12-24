// Hikâye biçimleri:
//   Kısa hikâye: { id, ad, tur, cast, set, start, nodes }
//   Sezonlu hikâye: { id, ad, tur, cast, set, guven?, sezonlar: [{ ad?, bolumler: [{ ad, start, nodes, cast?, set? }] }] }
// Bölümde isteğe bağlı: gorevler (src/engine/gorev.js), onceki: [['“Önceki bölümde” satırı', 'koşul?'], ...].
// Düğümü olmayan bölüm ({ ad: 'Kriz' }) "yakında" sayılır.
// Bölümler sezonlar boyunca tek bir sırayla numaralanır (ei: 0, 1, 2 ...).

const cache = new WeakMap();
export const isSeason = w => Array.isArray(w.sezonlar);

export function episodesOf(w) {
  if (cache.has(w)) return cache.get(w);
  let list;
  if (!isSeason(w)) list = [{ ei: 0, si: 0, no: 1, ad: w.ad, start: w.start, nodes: w.nodes, cast: w.cast, set: w.set, gorevler: w.gorevler || null, onceki: null }];
  else {
    list = []; let no = 0;
    w.sezonlar.forEach((s, si) => (s.bolumler || []).forEach(b => {
      no++;
      list.push({ ei: list.length, si, no, sezonAd: s.ad || (si + 1) + '. Sezon', ad: b.ad, start: b.start, nodes: b.nodes || null,
        cast: Object.assign({}, w.cast, b.cast), set: b.set || w.set, gorevler: b.gorevler || null, onceki: b.onceki || null });
    }));
  }
  cache.set(w, list); return list;
}
export const playable = ep => !!(ep && ep.nodes && ep.start);

// Sonların kayıt anahtarı: ilk bölümde düğüm adı (eski kayıtlarla uyumlu), sonrakilerde 'ei/düğüm'.
// Hikâyenin `sonlar` sözlüğündeki sonlar (sezon finali için ayrılmış) her zaman yalnızca düğüm adıyla saklanır.
export const endKey = (ei, id, w) => (ei === 0 || (w && w.sonlar && w.sonlar[id]) ? id : ei + '/' + id);
export function allEnds(w) {
  const out = [], seen = new Set();
  for (const ep of episodesOf(w)) if (ep.nodes) for (const id in ep.nodes) if (ep.nodes[id].end) { const key = endKey(ep.ei, id, w); if (!seen.has(key)) { seen.add(key); out.push({ key, id, node: ep.nodes[id], ep }); } }
  if (w.sonlar) for (const id in w.sonlar) if (!seen.has(id)) { seen.add(id); out.push({ key: id, id, node: w.sonlar[id], ep: null }); }
  return out;
}
