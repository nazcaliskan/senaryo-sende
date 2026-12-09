// Karakter → ses eşlemesini (src/audio/karakter_sesleri.js ESLEME) üretir. Ücretsiz, API çağrısı yok.
//   node scripts/karakter-sesleri.mjs          eşlemeyi yazdırır
//   node scripts/karakter-sesleri.mjs --yaz    karakter_sesleri.js içindeki ESLEME'yi günceller (var olan atamalar korunur)
// Cinsiyet ve yaş 2D çizimdeki tahminden gelir (karakter2d/eslem.js), böylece ses görünüşle uyumlu olur.
// Bir hikâyede karakterler konuşma miktarına göre sıralanır; her biri o yaş/cinsiyet havuzunda hikâyede henüz
// kullanılmamış sesi alır (havuz hikâyeye göre döndürülür ki her hikâyenin başrolü aynı sesle konuşmasın).
import fs from 'node:fs';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { hikayeEsle } from '../src/karakter2d/eslem.js';
import { SESLER, ESLEME } from '../src/audio/karakter_sesleri.js';

// Elle düzeltmeler: 'hikâye.anahtar' -> { cins, yas } ya da { ses }
const DUZELT = {
  'gece.ses': { ses: 'fX2E2RN5ErvSbyB10f04' },
  'fal.anne': { cins: 'k', yas: 'yasli' },          // Anneannen
  'ailegrubu.anneanne': { cins: 'k', yas: 'yasli' },
  'evarkadasi.kaan': { cins: 'e', yas: 'genc' },     // 17 yaşında
  'yali.muzeyyen': { cins: 'k', yas: 'yasli' },
  'yali.hatice': { cins: 'k', yas: 'yasli' },
  'yali.nadide': { cins: 'k', yas: 'yasli' },
  'yali.muzeyyen84': { cins: 'k', yas: 'genc' },
  'yali.hatice_kucuk': { cins: 'k', yas: 'genc' }
};
const fnv = t => { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const havuz = (c, y) => Object.keys(SESLER).filter(id => SESLER[id][1] === c && SESLER[id][2] === y && id !== 'fX2E2RN5ErvSbyB10f04');

const yeni = {};
for (const w of WORLDS) {
  const p2 = hikayeEsle(w), miktar = {};
  for (const ep of episodesOf(w)) for (const n of Object.values(ep.nodes || {})) for (const l of n.lines || []) if (l[0] !== N) miktar[l[0]] = (miktar[l[0]] || 0) + l[1].length;
  const eski = ESLEME[w.id] || {}, out = {}, kul = new Map();
  for (const [k, id] of Object.entries(eski)) if (SESLER[id]) { out[k] = id; kul.set(id, (kul.get(id) || 0) + 1); }
  const sira = Object.keys(miktar).sort((a, b) => miktar[b] - miktar[a]);
  for (const k of sira) {
    if (out[k]) continue;
    const d = DUZELT[w.id + '.' + k] || {};
    if (d.ses) { out[k] = d.ses; kul.set(d.ses, (kul.get(d.ses) || 0) + 1); continue; }
    const p = p2[k] || {}, cins = d.cins || p.cins || 'e', yas = d.yas || p.yas || 'genc';
    let h = havuz(cins, yas); if (!h.length) h = havuz(cins, 'orta');
    const off = fnv(w.id + cins + yas) % h.length, dongu = h.slice(off).concat(h.slice(0, off));
    // en az kullanılan, eşitlikte döngü sırası
    let en = dongu[0]; for (const id of dongu) if ((kul.get(id) || 0) < (kul.get(en) || 0)) en = id;
    out[k] = en; kul.set(en, (kul.get(en) || 0) + 1);
  }
  yeni[w.id] = out;
}
const metin = 'export const ESLEME = {\n' + Object.entries(yeni).map(([w, m]) => '  ' + w + ': {\n' + Object.entries(m).map(([k, id]) => `    ${/^[a-z_][a-z0-9_]*$/i.test(k) ? k : JSON.stringify(k)}: '${id}',${' '.repeat(Math.max(1, 14 - k.length))}// ${SESLER[id][0]}`).join('\n').replace(/,(\s*\/\/[^\n]*)$/, '$1') + '\n  }').join(',\n') + '\n};';
if (process.argv.includes('--yaz')) {
  const f = 'src/audio/karakter_sesleri.js', s = fs.readFileSync(f, 'utf8');
  const yeniS = s.replace(/export const ESLEME = \{[\s\S]*?\n\};|export const ESLEME = \{\};/, metin);
  fs.writeFileSync(f, yeniS); console.log('yazıldı:', f);
} else console.log(metin);
