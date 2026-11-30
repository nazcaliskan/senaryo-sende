// Bir bölümün ölçüleri: kelime, karar, mekân, koşullu satır sayısı.
// Kullanım: node scripts/bolum-ozet.mjs yali 3
import { WORLDS } from '../src/stories/index.js';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { episodesOf } from '../src/engine/episodes.js';
import { normChoice } from '../src/engine/graph.js';

const [id = 'yali', no = '1'] = process.argv.slice(2);
const ekler = await Promise.all((process.env.EK_HIKAYE || '').split(',').filter(Boolean).map(p => import(pathToFileURL(path.resolve(p)).href).then(m => m.default)));
const w = ekler.find(w => w.id === id) || WORLDS.find(w => w.id === id), ep = episodesOf(w).find(e => e.no === +no);
if (!ep || !ep.nodes) { console.error('bölüm yok'); process.exit(1); }
const words = s => (s || '').replace(/\{[^}]+\}/g, 'x').split(/\s+/).filter(Boolean).length;
let kelime = 0, karar = 0, kosullu = 0, ipucsuz = [], etkisiz = [];
const mekan = new Set(), onceki = new Set();
for (const e of episodesOf(w).filter(e => e.ei < ep.ei && e.nodes)) for (const n of Object.values(e.nodes)) for (const c of n.choices || []) { const x = normChoice(c); if (x.set) onceki.add(x.set); }
for (const [k, n] of Object.entries(ep.nodes)) {
  mekan.add(n.set || ep.set);
  for (const l of n.lines || []) { kelime += words(l[1]); if (l[2] && onceki.has(l[2].replace(/^!/, ''))) kosullu++; }
  if (n.choices) { karar++; if (!n.ipucu) ipucsuz.push(k); for (const c of n.choices.map(normChoice)) { kelime += words(c.t); if (!c.set && !c.guven) etkisiz.push(k + ': ' + c.t.slice(0, 40)); } }
  kelime += words(n.t) + words(n.gelecek);
}
console.log({ bolum: ep.no + '. ' + ep.ad, kelime, karar, mekan: [...mekan], onceki_bolum_bayragina_bagli_satir: kosullu, ipucu_eksik: ipucsuz, etkisiz_karar: etkisiz, dugum: Object.keys(ep.nodes).length });
