import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(process.argv[2]);
for (const n of doc.getRoot().listNodes()) {
  const m = n.getMesh(); if (!m) continue;
  const p = m.listPrimitives()[0].getAttribute('POSITION');
  const mn = [9,9,9], mx = [-9,-9,-9]; const e = [];
  for (let i = 0; i < p.getCount(); i++) { p.getElement(i, e); for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], e[k]); mx[k] = Math.max(mx[k], e[k]); } }
  const sk = n.getSkin();
  console.log(n.getName(), 'T', n.getTranslation().map(x=>+x.toFixed(3)), 'S', n.getScale().map(x=>+x.toFixed(4)), 'min', mn.map(x=>+x.toFixed(3)), 'max', mx.map(x=>+x.toFixed(3)), 'norm', p.getNormalized(), 'skin', sk && sk.listJoints().length);
  if (sk && n.getName()==='goz') { const ibm = sk.getInverseBindMatrices(); const j = sk.listJoints(); j.forEach((jn, i) => { if (jn.getName().startsWith('eye')) { const el=[]; ibm.getElement(i, el); console.log(jn.getName(), el.map(x=>+x.toFixed(3)).join(' '), 'T', jn.getTranslation().map(x=>+x.toFixed(3))); } }); }
}
