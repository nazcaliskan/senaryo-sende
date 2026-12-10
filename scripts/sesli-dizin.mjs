// Hangi bölümlerin seslendirildiği (🎧 Sesli rozeti için): public/ses/<hikâye>/manifest.json dosyalarından,
// her bölümün satırlarının ne kadarının ses dosyası olduğu hesaplanır. Çıktı: src/audio/sesli_dizin.js (pakete girer,
// ayrıca indirilmez)
//   { "<hikâye id>": { "<bölüm sırası (0'dan)>": kapsama oranı (0..1) } }   (yalnızca kapsaması ESIK'i geçen bölümler)
// Kullanım: node scripts/sesli-dizin.mjs   (seslendirme üretildikten sonra; test/sesli.test.js eşzamanlılığı denetler)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { satirAnahtari } from '../src/audio/anlatici.js';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ESIK = 0.5;

export function sesliDizin() {
  const dizin = {};
  for (const w of WORLDS) {
    const yol = join(KOK, 'public', 'ses', w.id, 'manifest.json');
    if (!existsSync(yol)) continue;
    const m = JSON.parse(readFileSync(yol, 'utf8'));
    episodesOf(w).forEach((ep, ei) => {
      let top = 0, var_ = 0;
      for (const n of Object.values(ep.nodes)) for (const l of n.lines || []) { top++; if (m[satirAnahtari(l[0] === N ? '*' : l[0], l[1])]) var_++; }
      const oran = top ? var_ / top : 0;
      if (oran >= ESIK) (dizin[w.id] = dizin[w.id] || {})[ei] = Math.round(oran * 1000) / 1000;
    });
  }
  return dizin;
}

export const dosyaMetni = d => '// scripts/sesli-dizin.mjs üretir; elle düzenlenmez. { hikâye id: { bölüm sırası: seslendirme kapsamı } }\n' +
  'export const SESLI = ' + JSON.stringify(d) + ';\n';

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const d = sesliDizin();
  writeFileSync(join(KOK, 'src', 'audio', 'sesli_dizin.js'), dosyaMetni(d));
  console.log(JSON.stringify(d, null, 1));
}
