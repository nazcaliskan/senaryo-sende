// Oyuncu avatarlarının kıyafet seçenekleri için Blender tarifleri (4. tur; src/insan/kiyafet3d.js): her avatar ×
// kıyafet için oyuncu.<avatar>_<kıyafet> tarifi, avatarın kendi tarifinden (kisi-hazirla.mjs çıktısı) türetilir;
// govde_kaynak: gövdesi alınan avatarın GLB'si, dokuları ve gövde derisinin bu avatarın tenine çekilmesi için çarpan.
//   node scripts/foto/kiyafet-hazirla.mjs <ara klasör (tarif/, glb/)>
import fs from 'node:fs';
import path from 'node:path';
import { AVATARLAR } from '../../src/insan/katalog3d.js';
import { KIYAFET3D, kiyafetKimlik } from '../../src/insan/kiyafet3d.js';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.resolve(process.argv[2]);
const lin = h => { const s = String(h).replace('#', ''); return [0, 2, 4].map(i => { const c = parseInt(s.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); };
const liste = [];
for (const av of Object.keys(AVATARLAR).sort()) {
  const A = AVATARLAR[av], taban = path.join(OUT, 'tarif', 'oyuncu.' + av + '.json');
  if (!fs.existsSync(taban)) continue;
  const T = JSON.parse(fs.readFileSync(taban, 'utf8'));
  for (const [kiy, donor] of Object.entries(KIYAFET3D[A.cins] || {})) {
    const kim = kiyafetKimlik(av, A.cins, kiy);
    if (kim === 'oyuncu.' + av) continue;
    const D = AVATARLAR[donor], d = a => path.join(KOK, 'public/insan', donor, a + '.webp');
    const glb = path.join(OUT, 'glb', donor + '.glb');
    if (!fs.existsSync(glb)) { console.error('GLB yok', glb); continue; }
    // gövde derisi (eller, boyun, göğüs): bu avatarın teni / gövde avatarının teni (doğrusal, kanal başına)
    const ta = lin(A.ref.ten), td = lin(D.ref.ten);
    const ten = ta.map((x, i) => Math.min(1.6, Math.max(0.6, x / Math.max(td[i], 0.01))));
    const t = { ...T, kimlik: kim, ad: av + ' ' + kiy,
      govde_kaynak: { avatar: donor, glb, doku: { govde: d('govde'), govde_n: D.normal.includes('govde') ? d('govde_n') : null, maske_govde: d('maske_govde') }, boya: { ten, ust: null, alt: null } } };
    fs.writeFileSync(path.join(OUT, 'tarif', kim + '.json'), JSON.stringify(t, null, 1));
    liste.push(kim);
  }
}
fs.writeFileSync(path.join(OUT, 'kiyafet_liste.json'), JSON.stringify(liste));
console.log(liste.length, 'kıyafet tarifi');
