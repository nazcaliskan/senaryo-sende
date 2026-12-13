// Hikâyelerde kullanılan mekân + ruh hâli ikilileri (plakaRuh ile olağanlaştırılmış), kullanım sıklığına göre (en çok
// kullanılan önce). Çıktı: her satırda "mekân ruh sayı" (ruh '_' = mekânın kendi ışığı).
//   node scripts/foto/plaka-liste.mjs [--json]
import { WORLDS } from '../../src/stories/index.js';
import { episodesOf } from '../../src/engine/episodes.js';
import { SET_ADLARI } from '../../src/scene/sets/index.js';
import { plakaRuh } from '../../src/scene/fotograf/bildirim.js';

export function plakaIkilileri() {
  const say = new Map();
  for (const w of WORLDS) for (const ep of episodesOf(w)) {
    if (!ep.nodes) continue;
    for (const n of Object.values(ep.nodes)) {
      if (!n || (!n.lines && !n.choices && !n.end)) continue;
      const set = SET_ADLARI.includes(n.set || ep.set) ? (n.set || ep.set) : 'yali';
      const k = set + '/' + plakaRuh(set, n.mood);
      say.set(k, (say.get(k) || 0) + 1);
    }
  }
  // menünün arkasındaki mekân ve dünya kartlarının mekânları (önizleme) kendi ışığıyla
  for (const w of WORLDS) { const k = (SET_ADLARI.includes(w.set) ? w.set : 'yali') + '/_'; if (!say.has(k)) say.set(k, 1); }
  if (!say.has('yali/_')) say.set('yali/_', 1);
  return [...say].sort((a, b) => b[1] - a[1]);
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const l = plakaIkilileri();
  if (process.argv.includes('--json')) console.log(JSON.stringify(l));
  else for (const [k, n] of l) console.log(k.replace('/', ' '), n);
}
