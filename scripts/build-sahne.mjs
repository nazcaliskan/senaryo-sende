// Mekânlar için Poly Haven (CC0) dokularını, HDRI'larını ve modellerini indirir, web için küçültür.
// Kullanım: node scripts/build-sahne.mjs   (çıktı: public/sahne/{doku,hdri,model}/)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { prune, dedup, weld, simplify, textureCompress, reorder, quantize } from '@gltf-transform/functions';
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

export const DOKULAR = ['herringbone_parquet', 'painted_plaster_wall', 'marble_01', 'fabric_pattern_05', 'weathered_planks', 'dark_wooden_planks',
  'castle_brick_07', 'stone_tiles', 'leafy_grass', 'gravel_floor', 'white_plaster_02', 'old_linoleum_flooring_01', 'cobblestone_01', 'red_brick',
  'yellow_plaster', 'wood_floor_worn', 'velour_velvet', 'plastered_wall', 'wood_floor', 'clay_roof_tiles',
  // gündelik mekânlar (ev, ofis)
  'laminate_floor_02', 'floor_tiles_06', 'kitchen_wood', 'dirty_carpet', 'terrazzo_tiles',
  // v3 gerçekçilik turu: ıslak asfalt, kaldırım, yıpranmış sıva/tuğla, kepenk, güverte, mermer karo, fayans, parke
  'asphalt_02', 'pavement_02', 'worn_plaster_wall', 'painted_worn_brick', 'concrete_wall_004', 'painted_metal_shutter',
  'old_wood_floor', 'marble_tiles', 'interior_tiles', 'wood_floor_deck', 'rusty_painted_metal', 'concrete_floor_worn_001',
  'beige_wall_001', 'rectangular_parquet'];
export const HDRILER = ['lythwood_room', 'moonlit_golf', 'castle_zavelstein_cellar', 'qwantani_morning_puresky', 'hospital_room', 'cobblestone_street_night', 'billiard_hall', 'hotel_room', 'unfinished_office',
  // v3: mekâna uygun ortam ışığı
  'comfy_cafe', 'warm_bar', 'school_hall', 'old_room'];
export const MODELLER = ['Chandelier_01', 'ArmChair_01', 'Sofa_01', 'coffee_table_round_01', 'fancy_picture_frame_01', 'mantel_clock_01',
  'Lantern_01', 'old_military_crate', 'street_lamp_01', 'street_lamp_02', 'outdoor_table_chair_set_01',
  'potted_plant_02', 'painted_wooden_bench', 'round_wooden_table_01', 'Chandelier_02', 'SchoolDesk_01', 'desk_lamp_arm_01',
  'dining_chair_02', 'WoodenTable_02', 'potted_plant_04',
  // gündelik mekânlar ve dağınıklık
  'sofa_02', 'modern_coffee_table_01', 'throw_pillows_01', 'pachira_aquatica_01', 'modern_ceiling_lamp_01',
  'office_notepads', 'wall_clock', 'ceramic_vase_01', 'Ottoman_01',
  // zayıf mekânların ikinci elden geçirilişi (sahil, barınak, hastane, mahzen, resmî daire, vapur...)
  'lifebuoy', 'wine_bottles_01', 'wooden_crate_01', 'plastic_crate_01', 'wheelchair_01', 'WetFloorSign_01',
  'korean_fire_extinguisher_01', 'old_tyre', 'caged_hanging_light', 'Television_01', 'tea_set_01', 'vintage_suitcase',
  // v3 gerçekçilik turu: sokak objeleri ve araba, kafe/ofis/okul/hastane/ev eşyaları, iskele
  'covered_car', 'metal_trash_can', 'trashbag', 'exterior_aircon_unit', 'utility_box_01', 'water_manhole_cover', 'rollershutter_door',
  'industrial_wall_lamp', 'hanging_industrial_lamp', 'CashRegister_01',
  'classic_laptop', 'binder_notebook', 'drawer_cabinet', 'SchoolChair_01', 'standing_chalkboard_01', 'medical_box', 'cardboard_box_01',
  'potted_plant_01', 'ornate_mirror_01', 'vintage_grandfather_clock_01', 'ocean_buoy', 'life_jacket',
  'alarm_clock_01', 'standing_picture_frame_01',
  // v4 fotogerçekçilik turu: kafe (bar tabureleri, pastalar, vitrin rafı), apartman (kitaplık, koltuk, sehpa, bitkiler)
  'bar_chair_round_01', 'carrot_cake', 'croissant', 'strawberry_chocolate_cake', 'jug_01',
  'calathea_orbifolia_01', 'hanging_picture_frame_02', 'side_table_01', 'modern_arm_chair_01',
  'wooden_bookshelf_worn', 'anthurium_botany_01', 'hanging_picture_frame_01',
  // yalı: uzun yemek masası, konsol
  'dining_table', 'ClassicConsole_01',
  // bahçe: gerçek çalı ve çiçekler (yuvarlak öbeklerin yerine)
  'shrub_sorrel_01', 'flower_empodium', 'fern_02'];
// küçük eşyaların dokuları 256 px (indirme boyutu için)
const KUCUK = new Set(['carrot_cake', 'croissant', 'strawberry_chocolate_cake', 'jug_01', 'hanging_picture_frame_01', 'hanging_picture_frame_02', 'trashbag', 'water_manhole_cover', 'classic_laptop', 'binder_notebook', 'medical_box', 'cardboard_box_01', 'alarm_clock_01',
  'brass_candleholders', 'standing_picture_frame_01', 'life_jacket', 'industrial_wall_lamp', 'CashRegister_01',
  'exterior_aircon_unit', 'metal_trash_can', 'potted_plant_01', 'bar_chair_round_01', 'utility_box_01', 'rollershutter_door']);
const HATA = { bar_chair_round_01: 0.05, book_encyclopedia_set_01: 0.05, calathea_orbifolia_01: 0.03, anthurium_botany_01: 0.03 };   // sadeleştirme hata payı (varsayılan 0.01)
const AZAMI = { Chandelier_01: 12000, Chandelier_02: 12000, covered_car: 14000 };   // diğerleri en çok 8000 köşe

const OUT = 'public/sahne', TMP = fs.mkdtempSync(path.join(process.env.SAHNE_GECICI || os.tmpdir(), 'sahne-'));   // indirilen ham dosyalar (güvenilmeyen veri)
const api = async u => (await fetch('https://api.polyhaven.com/' + u)).json();
const indir = async (u, dst) => { if (fs.existsSync(dst)) return; const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.writeFileSync(dst, Buffer.from(await r.arrayBuffer())); };
const kb = f => Math.round(fs.statSync(f).size / 1024) + ' KB';
const sadece = process.argv[2];

if (!sadece || sadece === 'doku') for (const id of DOKULAR) {
  const f = await api('files/' + id); fs.mkdirSync(path.join(OUT, 'doku'), { recursive: true });
  for (const [ad, kaynak] of [['renk', f.Diffuse || f.col_01 || f.diff], ['normal', f.nor_gl], ['arm', f.arm || f.ARM], ['puruz', f.Rough]]) {
    const u = kaynak && kaynak['1k'] && (kaynak['1k'].jpg || kaynak['1k'].png); if (!u) continue;
    const dst = path.join(OUT, 'doku', `${id}_${ad}.webp`); if (fs.existsSync(dst)) continue;
    const ham = path.join(TMP, id + ad); await indir(u.url, ham);
    await sharp(ham).resize(512, 512).webp({ quality: ad === 'renk' ? 82 : 78 }).toFile(dst);
  }
  console.log('doku', id);
}
// masaüstü (yüksek kalite) için renk ve normal haritalarının 1024 px sürümleri: <id>_{renk,normal}_1k.webp
if (sadece === 'doku1k') for (const id of DOKULAR) {
  const f = await api('files/' + id);
  for (const [ad, kaynak] of [['renk', f.Diffuse || f.col_01 || f.diff], ['normal', f.nor_gl]]) {
    const u = kaynak && kaynak['1k'] && (kaynak['1k'].jpg || kaynak['1k'].png); if (!u) continue;
    const dst = path.join(OUT, 'doku', `${id}_${ad}_1k.webp`); if (fs.existsSync(dst)) continue;
    const ham = path.join(TMP, id + ad + '1k'); await indir(u.url, ham);
    await sharp(ham).resize(1024, 1024).webp({ quality: ad === 'renk' ? 80 : 76 }).toFile(dst);
  }
  console.log('doku1k', id);
}
if (!sadece || sadece === 'hdri') for (const id of HDRILER) {
  const f = await api('files/' + id); const dst = path.join(OUT, 'hdri', id + '.hdr');
  await indir(f.hdri['1k'].hdr.url, dst); console.log('hdri', id, kb(dst));
}
if (!sadece || sadece === 'model') {
  await MeshoptEncoder.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
  for (const id of MODELLER) {
    const dst = path.join(OUT, 'model', id + '.glb'); if (fs.existsSync(dst)) { console.log('model', id, kb(dst)); continue; }
    const f = await api('files/' + id), g = f.gltf['1k'].gltf, dir = path.join(TMP, id);
    await indir(g.url, path.join(dir, path.basename(g.url)));
    for (const [rel, v] of Object.entries(g.include || {})) await indir(v.url, path.join(dir, rel));
    const doc = await io.read(path.join(dir, path.basename(g.url)));
    let kose = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) kose += p.getAttribute('POSITION').getCount();
    const adim = [dedup(), prune()];
    const azami = AZAMI[id] || 8000;
    if (kose > azami) adim.push(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: azami / kose, error: HATA[id] || 0.01 }));
    adim.push(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: KUCUK.has(id) ? [256, 256] : [512, 512], quality: 80 }), prune(), reorder({ encoder: MeshoptEncoder }), quantize());
    await doc.transform(...adim);
    doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
    fs.mkdirSync(path.dirname(dst), { recursive: true }); await io.write(dst, doc);
    console.log('model', id, kose, 'köşe', kb(dst));
  }
}
fs.rmSync(TMP, { recursive: true, force: true });
