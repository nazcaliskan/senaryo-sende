// Quaternius "Universal Base Characters" (CC0) paketinden oyunun GLB modellerini üretir.
// Kullanım: node scripts/build-models.mjs "<paketin açıldığı klasör>/Universal Base Characters[Standard]"
// Çıktı: public/models/{yuksek,dusuk}/*.glb  (yüksek: 1024 doku; düşük: 512 doku + yarı çokgen)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, simplify, textureCompress } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2];
if (!SRC) { console.error('paket klasörü verilmedi'); process.exit(1); }
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const KEEP = new Set(['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0']);
const base = path.join(SRC, 'Base Characters/Godot - UE'), hair = path.join(SRC, 'Hairstyles/Rigged to Head Bone/glTF (Godot -Unreal)');
const tex = path.join(SRC, 'Base Characters/Textures');

const jobs = [
  ['kadin', path.join(base, 'Superhero_Female_FullBody.gltf'), { 'T_Superhero_Female_Dark_BaseColor.png': 'T_Superhero_Female_Light_BaseColor.png' }],
  ['erkek', path.join(base, 'Superhero_Male_FullBody.gltf'), { 'T_Superhero_Male_Dark.png': 'T_Superhero_Male_Ligh.png' }],
  ...['Hair_Long', 'Hair_SimpleParted', 'Hair_Buns', 'Hair_Buzzed', 'Hair_BuzzedFemale', 'Hair_Beard', 'Eyebrows_Female', 'Eyebrows_Regular']
    .map(n => [n.toLowerCase().replace('hair_', 'sac_').replace('eyebrows_', 'kas_'), path.join(hair, n + '.gltf'), {}])
];

for (const [kalite, boyut, oran] of [['yuksek', 1024, 1], ['dusuk', 512, 0.45]]) {
  const out = path.join('public/models', kalite); fs.mkdirSync(out, { recursive: true });
  for (const [ad, file, swap] of jobs) {
    const doc = await io.read(file);
    // açık ten dokusu: renk kodda çarpılarak verilir
    for (const t of doc.getRoot().listTextures()) { const u = t.getURI(); if (swap[u]) { t.setImage(fs.readFileSync(path.join(tex, swap[u]))); t.setURI(swap[u]); } }
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (!KEEP.has(s)) p.setAttribute(s, null);
    const steps = [dedup(), prune()];
    if (oran < 1 && !ad.startsWith('kas')) steps.push(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: oran, error: 0.002, lockBorder: true }));
    steps.push(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [boyut, boyut], quality: 82 }), prune());
    await doc.transform(...steps);
    const dst = path.join(out, ad + '.glb'); await io.write(dst, doc);
    console.log(kalite, ad, Math.round(fs.statSync(dst).size / 1024) + ' KB');
  }
}
