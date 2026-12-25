// Hangi bölümlerin seslendirildiği (🎧 Sesli rozeti için): her bölümün satırlarının ne kadarının ses arşivinden
// (src/audio/ses_arsivi.js; satır düzeyinde ya da her cümlesi arşivde) gerçekten sesli çalındığı hesaplanır. Bölümün
// bütün satırları paydadadır (telefon mesajı ve yer tutuculu satırlar dahil), yani oran oyuncunun duyacağı kadardır.
// Çıktı: src/audio/sesli_dizin.js (pakete girer, ayrıca indirilmez)
//   { "<hikâye id>": { "<bölüm sırası (0'dan)>": kapsama oranı (0..1) } }   (yalnızca kapsaması ESIK'i geçen bölümler)
// Kullanım: node scripts/sesli-dizin.mjs   (seslendirme ya da ses arşivi değişince; test/sesli.test.js eşzamanlılığı denetler)
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { bolumKapsami } from './ses-kapsam.mjs';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ESIK = 0.5;

export function sesliDizin() {
  const dizin = {};
  for (const w of WORLDS) episodesOf(w).forEach((ep, ei) => {
    if (!ep.nodes) return;
    const r = bolumKapsami(w, ep), oran = r.satir ? (r.satirDuzeyi + r.cumleDuzeyi) / r.satir : 0;
    if (oran >= ESIK) (dizin[w.id] = dizin[w.id] || {})[ei] = Math.round(oran * 1000) / 1000;
  });
  return dizin;
}

export const dosyaMetni = d => '// scripts/sesli-dizin.mjs üretir; elle düzenlenmez. { hikâye id: { bölüm sırası: seslendirme kapsamı } }\n' +
  'export const SESLI = ' + JSON.stringify(d) + ';\n';

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const d = sesliDizin();
  writeFileSync(join(KOK, 'src', 'audio', 'sesli_dizin.js'), dosyaMetni(d));
  console.log(JSON.stringify(d, null, 1));
}
