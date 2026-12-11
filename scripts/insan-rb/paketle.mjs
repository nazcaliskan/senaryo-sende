// donustur.py çıktısı GLB'leri oyuna hazırlar ve bildirimi (public/insan/insan.json) yazar.
// Köşe verisi ve şekil anahtarları nicemlenir (quantize), meshopt ile sıkıştırılır; dokular GLB'de değildir
// (dokular.py ayrı WebP yazar, oyun kaliteye göre 1024 ya da 512 pikselliğini yükler).
// Kullanım: node scripts/insan-rb/paketle.mjs <donustur.py çıkışı> [hedef = public/insan]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, quantize, meshopt, reorder } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2], DST = process.argv[3] || 'public/insan';
if (!SRC) { console.error('donustur.py çıkış klasörü verilmedi'); process.exit(1); }
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const KEEP = new Set(['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0']);
const dokular = JSON.parse(fs.readFileSync(path.join(SRC, 'dokular.json'), 'utf8'));
const avatarlar = {};
let toplam = 0, enBuyuk = 0;
for (const id of Object.keys(dokular).sort()) {
  const doc = await io.read(path.join(SRC, id + '.glb'));
  for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (!KEEP.has(s)) p.setAttribute(s, null);
  await doc.transform(
    dedup({ keepUniqueNames: true }), prune({ keepAttributes: true }),
    reorder({ encoder: MeshoptEncoder, target: 'size' }),
    // konum ve şekil anahtarları 14 bit (yüz ifadelerinde milimetre altı), normal 8 bit
    // UV nicemlenmez: [0,1] dışındaki UV'ler (saç kartları) nicemlenince yeniden ölçek KHR_texture_transform ile dokuya
    // yazılır; GLB'de doku olmadığından (dokular ayrı yüklenir) bu bilgi kaybolur ve kartlar yanlış yerden örneklenir.
    quantize({ pattern: /^(POSITION|NORMAL|JOINTS_0|WEIGHTS_0)$/, quantizePosition: 14, quantizeNormal: 8, quantizeWeight: 8 }),
    meshopt({ encoder: MeshoptEncoder, level: 'high' }),
    prune({ keepAttributes: true })
  );
  fs.mkdirSync(path.join(DST, id), { recursive: true });
  const dst = path.join(DST, id, 'model.glb'); await io.write(dst, doc);
  const v = dokular[id];
  v.boyut['model'] = fs.statSync(dst).size;
  avatarlar[id] = v;
  // yüksek kalitede bir karakterin indirmesi: model + 1024 renk ve normal dokuları + maskeler
  const yuksek = Object.entries(v.boyut).filter(([k]) => !k.endsWith('_d')).reduce((t, [, b]) => t + b, 0);
  const hafif = Object.entries(v.boyut).filter(([k]) => k === 'model' || k.startsWith('maske') || k === 'bas' || k === 'bas_n' || (k.endsWith('_d') && k !== 'bas_d' && k !== 'bas_n_d')).reduce((t, [, b]) => t + b, 0);
  v.indirme = { yuksek, hafif };
  toplam += yuksek; enBuyuk = Math.max(enBuyuk, yuksek);
  console.log(id.padEnd(5), 'model', Math.round(v.boyut.model / 1024) + ' KB', ' yüksek', Math.round(yuksek / 1024) + ' KB', ' hafif', Math.round(hafif / 1024) + ' KB');
}
const bildirim = {
  surum: 2, kaynak: 'Microsoft Rocketbox Avatar Library', lisans: 'MIT', adres: 'https://github.com/microsoft/Microsoft-Rocketbox',
  avatarlar
};
fs.writeFileSync(path.join(DST, 'insan.json'), JSON.stringify(bildirim));
// Oyunun eşleme ve kurulum kodu için küçük, saf katalog (ağ isteği gerektirmez; node testleri de okur)
const kat = {};
for (const [id, v] of Object.entries(avatarlar)) kat[id] = { cins: v.cins, yaslar: v.yaslar, giysi: v.giysi, etiket: v.etiket, alt: v.alt, ref: v.ref, boy: v.boy, gozY: v.gozY, ek: v.ek, malz: v.malz, normal: v.normal };
const KATJS = process.argv[4] || 'src/insan/katalog3d.js';
fs.writeFileSync(KATJS, '// Üretildi: scripts/insan-rb/paketle.mjs (elle düzenlemeyin). Microsoft Rocketbox avatarları, MIT lisansı (ASSETS.md).\n' +
  '// id -> cins, uygun yaş bantları, uygun 2D kıyafet türleri, etiket, alt giysi, özgün renkler (ref), boy (m), göz yüksekliği (m), ek malzemeler, normal dokusu olanlar\n' +
  'export const AVATARLAR = ' + JSON.stringify(kat, null, 0).replace(/\},"/g, '},\n  "') + ';\n');
console.log('avatar', Object.keys(avatarlar).length, 'toplam', Math.round(toplam / 1048576 * 10) / 10 + ' MB', 'en büyük', Math.round(enBuyuk / 1024) + ' KB');
