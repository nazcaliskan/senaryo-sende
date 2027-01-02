// Fotogerçekçi karakter görüntülerinin (src/scene/fotograf/) node tarafı: hikâye kadrolarındaki her karakteri oyundaki
// 3D eşlemeyle (esle3d.js gorunum3d: avatar, ten/saç/giysi rengi, boy, kilo, duruş) çözer ve Blender'ın (kisi.py)
// okuyacağı tarifleri yazar. Oyuncu avatarları (60 Rocketbox avatarı, özgün renkleriyle) "oyuncu.<avatar>" adıyla eklenir.
// Avatar GLB'leri kapak hattındaki gibi Blender'ın açabileceği düz GLB'ye çevrilir (meshopt/nicemleme açılır).
//
//   node scripts/foto/kisi-hazirla.mjs <çıkış klasörü> [kimlik süzgeci (ör. kurye. ya da oyuncu.)]
// Çıktı: <çıkış>/tarif/<kimlik>.json, <çıkış>/glb/<avatar>.glb, <çıkış>/liste.json (kimlik listesi)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../../src/stories/index.js';
import { hikayeEsle } from '../../src/karakter2d/eslem.js';
import { gorunum3d } from '../../src/insan/esle3d.js';
import { AVATARLAR } from '../../src/insan/katalog3d.js';

const KIYAFET = JSON.parse(fs.readFileSync(new URL('./kiyafet.json', import.meta.url), 'utf8'));
const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.resolve(process.argv[2] || '/tmp/foto');
const SUZ = process.argv.slice(3);
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
for (const d of ['tarif', 'glb']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const lin = h => { const s = String(h || '#888888').replace('#', ''); return [0, 2, 4].map(i => { const c = parseInt(s.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); };
const luma = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

async function avatarGlb(id) {
  const hedef = path.join(OUT, 'glb', id + '.glb');
  if (fs.existsSync(hedef)) return hedef;
  const doc = await io.read(path.join(KOK, 'public/insan', id, 'model.glb'));
  await doc.transform(dequantize());
  for (const e of doc.getRoot().listExtensionsUsed()) if (/meshopt|quantization/i.test(e.extensionName)) e.dispose();
  await io.write(hedef, doc);
  return hedef;
}

// 3D duruş -> görüntüdeki kol duruşu (kapak.py ile aynı adlar): [sol kol, sağ kol]
const KOLLAR = { serbest: ['serbest', 'serbest'], onde: ['onde', 'onde'], cep: ['cep', 'serbest'], kalca: ['kalca', 'serbest'], kavus: ['kavus', 'kavus'] };

// Ten çeşitliliği (2. tur): hikâye karakterinin 2D teni (Türkiye yelpazesi: buğday, esmer, koyu) avatarın özgün tenine
// yarı yarıya yaklaştırılır (doğrusal ışıkta kanal başına çarpan, kök alınarak yumuşatılır, sınırlı). Renk değiştirmesi
// açıkça verilmiş (oyuncu) ya da 2D teni olmayan karakterlerde özgün ten kalır.
const tenCarpan = (ten2d, refTen) => {
  if (!ten2d || !/^#[0-9a-f]{6}$/i.test(ten2d)) return null;
  const a = lin(ten2d), b = lin(refTen);
  // açığa doğru neredeyse hiç (soluk balmumu görünümü olmasın), koyuya doğru serbest; Rocketbox derileri pembeye
  // çalar: buğday/zeytin tonu için hafif sıcak (yeşil ve mavi biraz az)
  const SICAK = [1.0, 0.965, 0.9];
  return a.map((x, i) => Math.min(1.03, Math.max(0.6, Math.sqrt(x / Math.max(b[i], 0.01)) * 0.94)) * SICAK[i]);
};
async function tarif(kimlik, g, ad, ten2d) {
  const A = AVATARLAR[g.avatar], ref = A.ref;
  const d = a => path.join(KOK, 'public/insan', g.avatar, a + '.webp');
  const boya = (h, r) => (h ? [lin(h), luma(lin(r || '#808080'))] : null);
  const tenCarp = g.ten ? lin(g.ten).map((x, i) => x / Math.max(lin(ref.ten)[i], 0.01)) : tenCarpan(ten2d, ref.ten);
  const [kl, kr] = KOLLAR[g.poz] || KOLLAR.serbest;
  // kıyafet çeşitlemesi (scripts/foto/kiyafet.json): onarılmış giysi maskesi ve kimliğe göre üst/alt/iç giysi rengi
  const KY = KIYAFET.karakter[kimlik], KA = KIYAFET._avatar[g.avatar];
  const kyMaske = a => (KA && KA[a] && fs.existsSync(path.join(OUT, 'maske', KA[a])) ? path.join(OUT, 'maske', KA[a]) : null);
  const kyBoya = (alan, ozg) => (KY && KY[alan] ? [lin(KY[alan]), (KA.refL && KA.refL[alan]) || luma(lin(ozg || '#808080'))] : null);
  const sonuc = {
    kimlik, ad, cins: g.cins, yas: g.yas, avatar: g.avatar, olcek: g.olcek, en: g.en, poz: g.poz, kol_l: kl, kol_r: kr,
    glb: await avatarGlb(g.avatar),
    doku: { bas: d('bas'), bas_n: d('bas_n'), govde: d('govde'), govde_n: A.normal.includes('govde') ? d('govde_n') : null, sac: A.malz.includes('sac') ? d('sac') : null,
      maske_bas: fs.existsSync(path.join(OUT, 'maske', g.avatar + '_maske_bas.png')) ? path.join(OUT, 'maske', g.avatar + '_maske_bas.png') : d('maske_bas'), maske_govde: d('maske_govde'),   /* maske_bas: onarılmış saç maskesi (sac_maske.py) */ ek: Object.fromEntries(A.ek.map(e => [e, [d(e), A.normal.includes(e) ? d(e + '_n') : null]])) },
    boya: { ten: tenCarp, sacBas: boya(g.sac, ref.sacBas || ref.sac), sac: boya(g.sac, ref.sac), ust: boya(g.ust, ref.ust), alt: boya(g.alt, ref.alt), goz: g.goz ? lin(g.goz) : null }
  };
  if (KY && kyMaske('maske_govde')) {
    sonuc.doku.maske_govde = kyMaske('maske_govde'); if (kyMaske('maske_ic')) sonuc.doku.maske_ic = kyMaske('maske_ic');
    sonuc.boya.ust = kyBoya('ust', ref.ust) || sonuc.boya.ust; sonuc.boya.alt = kyBoya('alt', ref.alt) || sonuc.boya.alt; sonuc.boya.ic = kyBoya('ic', null);
  }
  return sonuc;

}

const liste = [];
const yaz = async (kimlik, g, ad, ten2d) => {
  if (SUZ.length && !SUZ.some(s => kimlik.startsWith(s))) return;
  fs.writeFileSync(path.join(OUT, 'tarif', kimlik + '.json'), JSON.stringify(await tarif(kimlik, g, ad, ten2d), null, 1));
  liste.push(kimlik);
};
for (const w of WORLDS) {
  const esle = hikayeEsle(w);
  for (const k of Object.keys(esle)) await yaz(w.id + '.' + k, gorunum3d(esle[k], w.id + '.' + k), (w.cast && w.cast[k] && w.cast[k].ad) || k, esle[k].ten);
}
for (const av of Object.keys(AVATARLAR).sort()) await yaz('oyuncu.' + av, gorunum3d({ cins: AVATARLAR[av].cins, av3: av, poz: 'serbest' }, 'oyuncu'), av);
fs.writeFileSync(path.join(OUT, 'liste.json'), JSON.stringify(liste));
console.log(liste.length, 'tarif ->', OUT);
