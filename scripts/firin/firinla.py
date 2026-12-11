# Blender 4.5 (başsız): mekânın ışık/gölge oranı atlasını Cycles ile fırınlar.
# blender -b --factory-startup -P scripts/firin/firinla.py -- <giris.glb> <cikis.png> <boyut> <ornek> <isik.json>
#
# Atlas = (Cycles'ın gölgeli, sekmeli (GI) ışınımı) / (aynı ışıkların gölgesiz, sekmesiz ışınımı + açık gök).
# Yani ışığın rengi ve gücünden bağımsız bir çarpan: gölgede ve köşede < 1, sıçrayan ışığın aydınlattığı yerde > 1.
# Oyun bu çarpanı kendi (dinamik, ruh hâline göre değişen) ışığına uygular. Kayıt: çarpan / 2 (8 bit, 0.5 = 1).
import sys, json, math, bpy
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:]
giris, cikis, S, ornek, isikDosya = argv[0], argv[1], int(argv[2]), int(argv[3]), argv[4]
I = json.load(open(isikDosya))

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.use_denoising = False
sc.cycles.max_bounces = 4
sc.cycles.diffuse_bounces = 3
sc.cycles.glossy_bounces = 0
sc.cycles.transmission_bounces = 0
sc.cycles.sample_clamp_indirect = 4.0
sc.world = bpy.data.worlds.new('Dunya')
sc.world.use_nodes = True
bg = sc.world.node_tree.nodes['Background']
bg.inputs['Color'].default_value = (1, 1, 1, 1)
dunya = I['dunya'] / math.pi           # yarımküre ışınımı E = pi * L
bg.inputs['Strength'].default_value = dunya

bpy.ops.import_scene.gltf(filepath=giris)

def malzeme(ad, albedo):
    m = bpy.data.materials.new(ad); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (albedo, albedo, albedo, 1); b.inputs['Roughness'].default_value = 1.0
    return m

adaylar = [o for o in sc.objects if o.type == 'MESH' and o.name.startswith('F')]
fm = malzeme('FIRIN_BAKE', 0.55)
nd = fm.node_tree.nodes.new('ShaderNodeTexImage')
em = malzeme('ENGEL', 0.35)
for o in sc.objects:
    o.select_set(False)
    if o.type != 'MESH':
        continue
    if o.name.endswith('g'):
        o.visible_shadow = False          # oyunda gölge düşürmeyen yüzeyler (tavan, halı, ışıklı pencere...)
    if o not in adaylar:
        o.data.materials.clear(); o.data.materials.append(em)
for o in adaylar:
    o.data.materials.clear(); o.data.materials.append(fm)
    o.select_set(True)
bpy.context.view_layer.objects.active = adaylar[0]

# ışıklar (three.js birimleri: kandela -> W = 4*pi*I; yönlü: W/m^2)
yuk = Vector((0, 0, 1))
def bv(p):  # three (y yukarı) -> blender (z yukarı)
    return Vector((p[0], -p[2], p[1]))
for i, L in enumerate(I['isiklar']):
    if L['I'] <= 0:
        continue
    if L['tur'] == 'gunes':
        d = bpy.data.lights.new('L%d' % i, 'SUN'); d.energy = L['I']; d.angle = math.radians(4)
    elif L['tur'] == 'spot':
        d = bpy.data.lights.new('L%d' % i, 'SPOT'); d.energy = L['I'] * 4 * math.pi; d.shadow_soft_size = 0.08
        d.spot_size = 2 * L['aci']; d.spot_blend = L['yari']
    else:
        d = bpy.data.lights.new('L%d' % i, 'POINT'); d.energy = L['I'] * 4 * math.pi; d.shadow_soft_size = 0.08
    o = bpy.data.objects.new('L%d' % i, d); sc.collection.objects.link(o)
    o.location = bv(L['p'])
    if L['tur'] in ('gunes', 'spot'):
        yon = (bv(L['hedef']) - bv(L['p'])).normalized()
        o.rotation_euler = yon.to_track_quat('-Z', 'Y').to_euler()

def resim(ad, kayan):
    im = bpy.data.images.new(ad, S, S, alpha=True, float_buffer=kayan)
    im.colorspace_settings.name = 'Non-Color'; im.generated_color = (0, 0, 0, 0)
    return im

def firinla(tur, im, ornek_, **k):
    nd.image = im; fm.node_tree.nodes.active = nd
    sc.cycles.samples = ornek_
    bpy.ops.object.bake(type=tur, margin=6, margin_type='EXTEND', use_clear=True, **k)
    a = np.empty(S * S * 4, dtype=np.float32); im.pixels.foreach_get(a)
    return a.reshape(S, S, 4)

# 1) tam ışınım (gölge + GI)
tam = firinla('DIFFUSE', resim('tam', True), ornek, pass_filter={'DIRECT', 'INDIRECT'})
# 2) konum ve normal (yayım olarak)
bsdf = fm.node_tree.nodes['Principled BSDF']; out = fm.node_tree.nodes['Material Output']
geo = fm.node_tree.nodes.new('ShaderNodeNewGeometry'); emis = fm.node_tree.nodes.new('ShaderNodeEmission')
fm.node_tree.links.new(emis.outputs[0], out.inputs['Surface'])
fm.node_tree.links.new(geo.outputs['Position'], emis.inputs['Color'])
poz = firinla('EMIT', resim('poz', True), 1)
fm.node_tree.links.new(geo.outputs['Normal'], emis.inputs['Color'])
nor = firinla('EMIT', resim('nor', True), 1)

# 3) gölgesiz, sekmesiz referans ışınım (Cycles ile aynı ışık modeli: ters kare, spot konisi)
P = poz[..., :3]; N = nor[..., :3]
nl = np.linalg.norm(N, axis=-1, keepdims=True); N = N / np.maximum(nl, 1e-6)
ref = np.full((S, S), I['dunya'], dtype=np.float32)
for L in I['isiklar']:
    if L['I'] <= 0:
        continue
    if L['tur'] == 'gunes':
        l = np.array(bv(L['p']) - bv(L['hedef'])); l /= np.linalg.norm(l)
        ref += L['I'] * np.clip(N @ l, 0, None)
        continue
    lp = np.array(bv(L['p']))
    d = lp[None, None, :] - P; r = np.linalg.norm(d, axis=-1); l = d / np.maximum(r[..., None], 1e-6)
    e = L['I'] * np.clip((N * l).sum(-1), 0, None) / np.maximum(r * r, 0.01)
    if L['tur'] == 'spot':
        ax = np.array(bv(L['hedef'])) - lp; ax /= np.linalg.norm(ax)
        c = (-l @ ax); c0 = math.cos(L['aci']); c1 = math.cos(L['aci'] * (1 - L['yari']))
        t = np.clip((c - c0) / max(c1 - c0, 1e-4), 0, 1); e *= t * t * (3 - 2 * t)
    ref += e
dolu = tam[..., 3] > 0.5
tamI = tam[..., :3].mean(-1)
oran = np.where(dolu, tamI / np.maximum(ref, 1e-4), 1.0)
# Cycles'ın ışınım birimi (pi ile bölünmüş olabilir): açık, doğrudan aydınlanan yüzeylerde çarpan ~1 olacak biçimde ölçeklenir
olc = np.percentile(oran[dolu & (ref > np.percentile(ref[dolu], 60))], 85)
print('FIRIN olcek', olc, 'ref yuzdelik', np.percentile(ref[dolu], [5, 50, 95]))
oran = np.clip(oran / max(olc, 1e-4), 0, 2) / 2
img = resim('cikis', False)
px = np.ones((S, S, 4), dtype=np.float32); px[..., 0] = px[..., 1] = px[..., 2] = np.where(dolu, oran, 0.5)
img.pixels.foreach_set(px.ravel())
img.filepath_raw = cikis; img.file_format = 'PNG'; img.save()
print('FIRIN TAMAM', len(adaylar), cikis)
