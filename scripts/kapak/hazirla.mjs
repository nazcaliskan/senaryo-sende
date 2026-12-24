// Kapak üretiminin node tarafı: plan.json'daki her hikâyenin kapak karakterlerini oyundaki 3D eşlemeyle (esle3d.js
// gorunum3d: hikâye kadrosu -> gerçekçi avatar, renk değiştirmeleri, boy, kilo) çözer ve Blender'ın okuyacağı tarifleri
// yazar. Her avatarın oyundaki GLB'si (meshopt + nicemli) Blender'ın açabileceği düz bir GLB'ye çevrilir; dokular ve
// boyama maskeleri oyundakilerin aynısıdır (public/insan/<avatar>/). Böylece kapaktaki kişi oyundakiyle aynıdır.
//
//   node scripts/kapak/hazirla.mjs <çıkış klasörü> [hikâye kimlikleri...]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../../src/stories/index.js';
import { hikayeEsle } from '../../src/karakter2d/eslem.js';
import { gorunum3d } from '../../src/insan/esle3d.js';
import { IFADE3D } from '../../src/insan/insan3d.js';
import { AVATARLAR } from '../../src/insan/katalog3d.js';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.resolve(process.argv[2] || '/tmp/kapak_uret');
const SADECE = new Set(process.argv.slice(3));
const PLAN = JSON.parse(fs.readFileSync(path.join(KOK, 'scripts/kapak/plan.json'), 'utf8'));
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });

// sRGB hex -> doğrusal RGB (three.js Color ile aynı)
const lin = h => { const s = String(h || '#888888').replace('#', ''); return [0, 2, 4].map(i => { const c = parseInt(s.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); };
const luma = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

async function avatarGlb(id) {
  const hedef = path.join(OUT, 'kisi', id + '.glb');
  if (fs.existsSync(hedef)) return hedef;
  const doc = await io.read(path.join(KOK, 'public/insan', id, 'model.glb'));
  await doc.transform(dequantize());
  for (const e of doc.getRoot().listExtensionsUsed()) if (/meshopt|quantization/i.test(e.extensionName)) e.dispose();
  await io.write(hedef, doc);
  return hedef;
}

fs.mkdirSync(path.join(OUT, 'kisi'), { recursive: true });
for (const w of WORLDS) {
  const plan = PLAN[w.id];
  if (!plan || (SADECE.size && !SADECE.has(w.id))) continue;
  const esle = hikayeEsle(w), kisiler = [];
  for (const kp of plan.kisiler) {
    const p = esle[kp.k];
    if (!p) { console.error('YOK', w.id, kp.k); continue; }
    const g = gorunum3d(p, w.id + '.' + kp.k), A = AVATARLAR[g.avatar], ref = A.ref;
    const d = ad => path.join(KOK, 'public/insan', g.avatar, ad + '.webp');
    const morf = {};
    for (const [a, x] of Object.entries(IFADE3D[kp.ifade || 'notr'] || {})) morf[a] = (morf[a] || 0) + x * (kp.ifadeGuc ?? 1);
    for (const [a, x] of Object.entries(kp.morf || {})) morf[a] = (morf[a] || 0) + x;
    // renk değiştirme (oyundaki malzeme.js ile aynı): [hedef doğrusal RGB, özgün ortalama parlaklık] ya da null
    const boya = (h, r) => (h ? [lin(h), luma(lin(r || '#808080'))] : null);
    // ten: oyundaki fotogerçekçi karakterlerle aynı (scripts/foto/kisi-hazirla.mjs tenCarpan): 2D ten, avatarın özgün
    // tenine yarı yarıya, açığa doğru neredeyse hiç; buğday/zeytin için hafif sıcak
    const tenCarp = g.ten ? lin(g.ten).map((x, i) => x / Math.max(lin(ref.ten)[i], 0.01))
      : /^#[0-9a-f]{6}$/i.test(p.ten || '') ? lin(p.ten).map((x, i) => Math.min(1.03, Math.max(0.6, Math.sqrt(x / Math.max(lin(ref.ten)[i], 0.01)) * 0.94)) * [1.0, 0.965, 0.9][i]) : null;
    kisiler.push({
      ...kp, kimlik: w.id + '.' + kp.k, yas: g.yas, ad: (w.cast && w.cast[kp.k] && w.cast[kp.k].ad) || kp.k, cins: g.cins, avatar: g.avatar, olcek: g.olcek, en: g.en, morf,
      glb: await avatarGlb(g.avatar),
      doku: { bas: d('bas'), bas_n: d('bas_n'), govde: d('govde'), govde_n: A.normal.includes('govde') ? d('govde_n') : null, sac: A.malz.includes('sac') ? d('sac') : null,
        // 4. tur: düzeltilmiş saç maskesi (scripts/foto/maske-bas-duzelt.py) varsa o
        maske_bas: process.env.MASKE_BAS && fs.existsSync(path.join(process.env.MASKE_BAS, g.avatar + '.png')) ? path.join(process.env.MASKE_BAS, g.avatar + '.png') : d('maske_bas'), maske_govde: d('maske_govde'), ek: Object.fromEntries(A.ek.map(e => [e, [d(e), A.normal.includes(e) ? d(e + '_n') : null]])) },
      boya: { ten: tenCarp, sacBas: boya(g.sac, ref.sacBas || ref.sac), sac: boya(g.sac, ref.sac), ust: boya((kp.renk && kp.renk.ust) || g.ust, ref.ust), alt: boya((kp.renk && kp.renk.alt) || g.alt, ref.alt), goz: g.goz ? lin(g.goz) : null }
    });
  }
  const tarif = { id: w.id, ad: w.ad, tur: w.tur, renk: w.renk, ...plan, kisiler };
  fs.writeFileSync(path.join(OUT, w.id + '.json'), JSON.stringify(tarif, null, 1));
  console.log('TARİF', w.id, kisiler.map(k => k.k + '(' + k.avatar + ')').join(' '));
}
