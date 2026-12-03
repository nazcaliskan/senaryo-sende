// Görsel anlatım kapsamı: 12 hikâyedeki bütün satırları tarar, kaç satırın insert tetiklediğini (eşleme) ve
// seçici sınırlarıyla kaçının gerçekten gösterileceğini (bölüm bölüm, dakikada en çok kaç) raporlar.
//   node scripts/gorsel-kapsam.mjs [hikâye id] [--ornek tur]
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { satirAday, ruhEsle } from '../src/gorsel/kurallar.js';
import { Secici, satirSuresi } from '../src/gorsel/secici.js';

const sadece = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
const oi = process.argv.indexOf('--ornek'), ornekTur = oi > 0 ? process.argv[oi + 1] : null;
const say = {}, gosterilen = {}; let toplam = 0, anlati = 0, eslesen = 0, gos = 0, ruh = 0, enYogun = 0;
const satirlar = [];
for (const w of WORLDS) {
  if (sadece && w.id !== sadece) continue;
  const bolumler = [];
  for (const ep of episodesOf(w)) {
    // Bölüm tek bir okuma gibi: düğümler tanım sırasıyla, satırlar art arda (dallar dahil; üst sınır kestirimi).
    const sec = new Secici(); let zaman = 0, adet = 0; const anlar = [];
    for (const nd of Object.values(ep.nodes)) {
      (nd.lines || []).forEach((l, i) => {
        toplam++; if (l[0] === N) anlati++;
        const a = satirAday(l, nd, w, i, l[1], N);
        if (ruhEsle(l[1])) ruh++;
        if (a) { eslesen++; say[a.tur] = (say[a.tur] || 0) + 1; if (ornekTur === a.tur) satirlar.push(w.id + ' ' + ep.no + ' | ' + l[1].slice(0, 160)); }
        if (a && sec.dene(a, zaman)) { adet++; gos++; gosterilen[a.tur] = (gosterilen[a.tur] || 0) + 1; anlar.push(zaman); }
        zaman += satirSuresi(l[1]);
      });
    }
    let yogun = 0; for (const t of anlar) yogun = Math.max(yogun, anlar.filter(u => u >= t && u < t + 60).length);
    enYogun = Math.max(enYogun, yogun);
    bolumler.push({ no: ep.no, adet, dk: zaman / 60, yogun });
  }
  console.log(w.id.padEnd(11), bolumler.map(b => `B${b.no}:${b.adet}`).join(' '), ' | en yoğun dakika:', Math.max(...bolumler.map(b => b.yogun)), '| en az:', Math.min(...bolumler.map(b => b.adet)), '| dakikada ort.:', (bolumler.reduce((a, b) => a + b.adet, 0) / bolumler.reduce((a, b) => a + b.dk, 0)).toFixed(2));
}
const sirala = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ':' + v).join(' ');
console.log(`\nsatır: ${toplam} (anlatıcı ${anlati}) · eşleşen: ${eslesen} (%${(100 * eslesen / toplam).toFixed(1)}) · gösterilen: ${gos} · ruh hâli olayı: ${ruh} · en yoğun dakika: ${enYogun} insert`);
console.log('eşleşen türler :', sirala(say));
console.log('gösterilen     :', sirala(gosterilen));
console.log('tür sayısı     :', Object.keys(say).length);
if (ornekTur) console.log('\n' + satirlar.slice(0, 40).join('\n'));
