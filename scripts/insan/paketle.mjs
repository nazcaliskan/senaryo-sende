// Blender çıktısını (uret.py) oyuna hazırlar: gereksiz verileri atar, köşe verisini ve şekil anahtarlarını nicemler
// (quantize), meshopt ile sıkıştırır; varlık dosyalarında yalnızca kullanılan kemikleri bırakır.
// Kullanım: node scripts/insan/paketle.mjs <uret.py çıkış klasörü> [hedef = public/insan]
// Çıktı: public/insan/<cins>/<ad>.glb (+ dokular.py'nin yazdığı dokular ve insan.json bildirimi)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { prune, dedup, quantize, meshopt, reorder } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2], DST = process.argv[3] || 'public/insan';
if (!SRC) { console.error('uret.py çıkış klasörü verilmedi'); process.exit(1); }
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const KEEP = new Set(['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0', '_MHV', '_MASKE', '_MASKE2']);
const toplam = {};
for (const cins of ['k', 'e']) {
  const dir = path.join(SRC, cins); if (!fs.existsSync(dir)) continue;
  const out = path.join(DST, cins); fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.glb')).sort()) {
    const doc = await io.read(path.join(dir, f));
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (!KEEP.has(s)) p.setAttribute(s, null);
    // Nicemleme, her ağın konumlarını kendi hacmine sığdırıp farkı deri (skin) ters bağ matrislerine yazar: aynı deriyi
    // paylaşan ağlar (beden, göz, diş, dil) için her ağa ayrı deri kopyası verilir.
    const goruldu = new Set();
    for (const n of doc.getRoot().listNodes()) { const sk = n.getSkin(); if (!sk || !n.getMesh()) continue; if (goruldu.has(sk)) n.setSkin(sk.clone()); else goruldu.add(sk); }
    // Varlık dosyalarında (beden dışı) iskeletin yalnızca ağın kullandığı kemikleri kalır: oyunda ağ, adlarına göre
    // bedenin iskeletine bağlanır (kemik hiyerarşisi bedenden gelir). Kaş, kirpik, gözlük gibi küçük dosyalar çok küçülür.
    if (f !== 'govde.glb') {
      const sahne = doc.getRoot().listScenes()[0];
      for (const n of doc.getRoot().listNodes()) {
        const sk = n.getSkin(), m = n.getMesh(); if (!sk || !m) continue;
        const prim = m.listPrimitives()[0], J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
        const kullan = new Set(), e = [], w = [];
        for (let i = 0; i < J.getCount(); i++) { J.getElement(i, e); W.getElement(i, w); for (let c = 0; c < 4; c++) if (w[c] > 0) kullan.add(e[c]); }
        const eski = sk.listJoints(), ibm = sk.getInverseBindMatrices(), sira = [...kullan].sort((a, b) => a - b), yeniNo = new Map(sira.map((j, i) => [j, i]));
        const yeniIbm = new Float32Array(sira.length * 16), tmp = [];
        sira.forEach((j, i) => { ibm.getElement(j, tmp); yeniIbm.set(tmp, i * 16); });
        for (let i = 0; i < J.getCount(); i++) { J.getElement(i, e); W.getElement(i, w); J.setElement(i, e.map((j, c) => (w[c] > 0 ? yeniNo.get(j) : 0))); }
        const tutulan = sira.map(j => eski[j]);
        for (const jn of eski) sk.removeJoint(jn);
        for (const jn of tutulan) { const p = jn.getParentNode(); if (p) p.removeChild(jn); else sahne.removeChild(jn); jn.listChildren().forEach(c => jn.removeChild(c)); sahne.addChild(jn); sk.addJoint(jn); }
        ibm.setArray(yeniIbm);
        const p = n.getParentNode(); if (p) { p.removeChild(n); sahne.addChild(n); }
        sk.setSkeleton(null);
        const kalan = new Set([n, ...tutulan]);
        for (const x of doc.getRoot().listNodes()) if (!kalan.has(x)) x.dispose();
      }
    }
    // özgün köşe numarası tam sayı (16 bit) olarak saklanır
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
      const a = p.getAttribute('_MHV'); if (a) a.setArray(Uint16Array.from(a.getArray(), Math.round));
      // yüz bölge maskeleri 8 bit
      for (const ad of ['_MASKE', '_MASKE2']) { const m = p.getAttribute(ad); if (m) { m.setArray(Uint8Array.from(m.getArray(), x => Math.round(Math.min(1, Math.max(0, x)) * 255))); m.setNormalized(true); } }
    }
    await doc.transform(
      dedup(), prune(),
      reorder({ encoder: MeshoptEncoder, target: 'size' }),
      // konum/şekil anahtarı 11 bit (~0,8 mm), normal 8 bit, UV 12 bit; özgün köşe numarası (_MHV) nicemlenmez
      quantize({ pattern: /^(POSITION|NORMAL|TEXCOORD_0|JOINTS_0|WEIGHTS_0)$/, quantizePosition: 11, quantizeNormal: 8, quantizeTexcoord: 12, quantizeWeight: 8 }),
      // seyrek (sparse) erişimciler meshopt ile sıkıştırılamadığından kullanılmaz: sıfırlar meshopt'ta zaten çok küçülür
      meshopt({ encoder: MeshoptEncoder, level: 'high' }),
      prune()
    );
    const dst = path.join(out, f); await io.write(dst, doc);
    const kb = fs.statSync(dst).size / 1024; toplam[cins] = (toplam[cins] || 0) + kb;
    console.log(cins, f.padEnd(28), Math.round(kb) + ' KB');
  }
}
console.log('toplam', Object.fromEntries(Object.entries(toplam).map(([k, v]) => [k, Math.round(v) + ' KB'])));
