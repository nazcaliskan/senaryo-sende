# Microsoft Rocketbox avatarını (MIT) oyunun 3D insan biçimine dönüştürür (Blender, başsız):
#
#   blender -b --python scripts/insan-rb/donustur.py -- <facial.fbx> <çıkış klasörü> <kimlik>
#
# - Biped iskeleti (Bip01 ...) oyunun kullandığı adlara (pelvis, spine_01, upperarm_l, hand_l, index_01_l, eye_l ...)
#   çevrilir; src/insan/insan3d.js'teki duruş, IK ve bakış kodu aynen çalışır.
# - 176 yüz şekil anahtarından yalnızca oyunun kullandıkları kalır; ARKit sol/sağ çiftleri birleştirilir
#   (smile = MouthSmileLeft + MouthSmileRight ...). Adlar insan3d.js'teki IFADE3D/AGIZ3D tablolarıyla aynıdır.
# - Göz küreleri (göz kemiklerine bağlı yüzler) ayrı malzemeye ayrılır (ıslak kornea için).
# - Dönüşümler uygulanır (metre, Y yukarı glTF), dokular GLB'ye gömülmez (dokular.py ayrı WebP üretir).
# - Her malzemenin UV uzayında her doku pikseli için baskın kemik sınıfı ve dinlenme pozundaki 3B konumu taranır
#   (<kimlik>_uv.npz): dokular.py bunlarla deri / saç / üst giysi / alt giysi maskelerini çıkarır.
# Çıktı: <çıkış>/<kimlik>.glb, <kimlik>_uv.npz, <kimlik>.json
import bpy, sys, os, json
import numpy as np

ARG = sys.argv[sys.argv.index('--') + 1:]
FBX, OUT, KIM = ARG[0], ARG[1], ARG[2]
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=FBX)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
me_o = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o not in (arm, me_o):
        bpy.data.objects.remove(o, do_unlink=True)
# FBX içe aktarımının eklediği eylem (nesne ölçeğini 0,01'e geri anahtarlar) ve poz: temizlenir, dinlenme pozu esas
for o in (arm, me_o):
    o.animation_data_clear()
    if getattr(o.data, 'shape_keys', None): o.data.shape_keys.animation_data_clear()
for a in list(bpy.data.actions):
    bpy.data.actions.remove(a)
for pb in arm.pose.bones:
    pb.matrix_basis.identity()

# ---------------------------------------------------------------- kemik adları
def kemik_adi(ad):
    a = ad.replace('Bip01 ', '').strip()
    yan = None
    if a.startswith('L ') or a.startswith('R '):
        yan, a = a[0].lower(), a[2:]
    tablo = {'Pelvis': 'pelvis', 'Spine': 'spine_01', 'Spine1': 'spine_02', 'Spine2': 'spine_03', 'Neck': 'neck_01', 'Head': 'head',
             'Clavicle': 'clavicle', 'UpperArm': 'upperarm', 'Forearm': 'lowerarm', 'Hand': 'hand', 'Thigh': 'thigh', 'Calf': 'calf',
             'Foot': 'foot', 'Toe0': 'ball'}
    if a in tablo:
        return tablo[a] + ('_' + yan if yan else '')
    if a.startswith('Finger') and yan:
        n = a[6:]
        parmak = ['thumb', 'index', 'middle', 'ring', 'pinky'][int(n[0])]
        return '%s_%02d_%s' % (parmak, 1 if len(n) == 1 else int(n[1]) + 1, yan)   # Finger2 -> 01, Finger21 -> 02, Finger22 -> 03
    if a == 'LEye':
        return 'eye_l'
    if a == 'REye':
        return 'eye_r'
    if a == 'MJaw':
        return 'jaw'
    return 'f_' + a.lower()       # diğer yüz kemikleri

for b in arm.data.bones:
    yeni = kemik_adi(b.name)
    vg = me_o.vertex_groups.get(b.name)
    if vg:
        vg.name = yeni
    b.name = yeni

# ---------------------------------------------------------------- şekil anahtarları
SK = {
    'blink': ['AK_09_EyeBlinkLeft', 'AK_10_EyeBlinkRight'],
    'smile': ['AK_44_MouthSmileLeft', 'AK_45_MouthSmileRight'], 'smileL': ['AK_44_MouthSmileLeft'],
    'cheekSquint': ['AK_07_CheekSquintLeft', 'AK_08_CheekSquintRight'], 'eyeSquint': ['AK_19_EyeSquintLeft', 'AK_20_EyeSquintRight'],
    'frown': ['AK_30_MouthFrownLeft', 'AK_31_MouthFrownRight'], 'browInnerUp': ['AK_03_BrowInnerUp'],
    'browDown': ['AK_01_BrowDownLeft', 'AK_02_BrowDownRight'], 'browOuterUp': ['AK_04_BrowOuterUpLeft', 'AK_05_BrowOuterUpRight'],
    'eyeWide': ['AK_21_EyeWideLeft', 'AK_22_EyeWideRight'], 'jawOpen': ['AK_25_JawOpen'], 'mouthFunnel': ['AK_32_MouthFunnel'],
    'mouthPucker': ['AK_38_MouthPucker'], 'press': ['AK_36_MouthPressLeft', 'AK_37_MouthPressRight'],
    'stretch': ['AK_46_MouthStretchLeft', 'AK_47_MouthStretchRight'], 'upperUp': ['AK_48_MouthUpperUpLeft', 'AK_49_MouthUpperUpRight'],
    'noseSneer': ['AK_50_NoseSneerLeft', 'AK_51_NoseSneerRight'], 'mouthClose': ['AK_27_MouthClose'],
    'lowerDown': ['AK_34_MouthLowerDownLeft', 'AK_35_MouthLowerDownRight'], 'eyeLookDown': ['AK_11_EyeLookDownLeft', 'AK_12_EyeLookDownRight'],
    'rollLower': ['AK_40_MouthRollLower'],
}
me = me_o.data
kb = me.shape_keys.key_blocks if me.shape_keys else None
n = len(me.vertices)
anahtarlar = []
if kb:
    def co(k):
        a = np.empty(n * 3, np.float32); k.data.foreach_get('co', a); return a
    taban = co(kb[0])
    yeni = {}
    for ad, kaynak in SK.items():
        if not all(k in kb for k in kaynak):
            print('UYARI eksik anahtar', KIM, ad); continue
        d = np.zeros(n * 3, np.float32)
        for k in kaynak:
            d += co(kb[k]) - taban
        yeni[ad] = taban + d
    # eski anahtarları sil (taban dışında), yenilerini ekle
    me_o.active_shape_key_index = 0
    for k in list(kb)[1:]:
        me_o.shape_key_remove(k)
    for ad, v in yeni.items():
        k = me_o.shape_key_add(name=ad, from_mix=False); k.data.foreach_set('co', v)
        anahtarlar.append(ad)

# ---------------------------------------------------------------- dönüşümleri uygula
bpy.context.view_layer.objects.active = arm
for o in (arm, me_o):
    o.select_set(True)
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

# ---------------------------------------------------------------- malzemeler: govde, bas, sac, goz (+ ek_*: gözlük, şapka, teçhizat)
# Tabanca ağları silinir (hikâyelerde silah yok). Özgün malzeme adı (doku dosyalarının öneki) meta'da saklanır.
def tur(m):
    a = m.name.lower()
    for k, v in (('opacity', 'sac'), ('hair', 'sac'), ('head', 'bas'), ('body', 'govde'), ('pistol', 'sil')):
        if k in a: return v
    return 'ek_' + a.split('_', 1)[-1].split('.')[0]
kaynak_ad = {}
sil_i = set()
for i, m in enumerate(me.materials):
    t = tur(m)
    if t == 'sil': sil_i.add(i); continue
    kaynak_ad[t] = m.name.split('.')[0]
    m.name = t
if sil_i:
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in sil_i], context='FACES')
    bm.to_mesh(me); bm.free()
    for i in sorted(sil_i, reverse=True): me.materials.pop(index=i)
    # silinen yüzlerin artık köşeleri
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.to_mesh(me); bm.free()
gozm = bpy.data.materials.new('goz'); me.materials.append(gozm); goz_i = len(me.materials) - 1
gid = {me_o.vertex_groups[a].index for a in ('eye_l', 'eye_r') if me_o.vertex_groups.get(a)}
def baskin(v):
    if not v.groups: return -1
    g = max(v.groups, key=lambda g: g.weight); return g.group
for p in me.polygons:
    if gid and all(baskin(me.vertices[i]) in gid for i in p.vertices):
        p.material_index = goz_i
for m in me.materials:
    m.use_nodes = False

# ---------------------------------------------------------------- yön ve ölçüler (Blender: Z yukarı)
def kemik_bas(ad):
    b = arm.data.bones.get(ad); return list(arm.matrix_world @ b.head_local) if b else None
co_ = np.array([v.co[:] for v in me.vertices])
bas = np.array(kemik_bas('head'))
# burun ucu: baş kemiğinin üstünde, yüz yönünde en uzak köşe -> karakter -Y'ye mi bakıyor?
yakin = co_[(co_[:, 2] > bas[2]) & (co_[:, 2] < bas[2] + 0.12) & (np.abs(co_[:, 0] - bas[0]) < 0.03)]
on_y = float(np.sign(np.median(yakin[:, 1]) - bas[1])) if len(yakin) else -1.0
if on_y > 0:     # +Y'ye bakıyorsa Z etrafında 180° çevir (glTF'de +Z öne baksın)
    import mathutils
    for o in (arm, me_o):
        o.matrix_world = mathutils.Matrix.Rotation(np.pi, 4, 'Z') @ o.matrix_world
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    co_ = np.array([v.co[:] for v in me.vertices])
# ayak tabanı z = 0
zmin = float(co_[:, 2].min())
if abs(zmin) > 1e-4:
    for o in (arm, me_o):
        o.location.z -= zmin
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    co_ = np.array([v.co[:] for v in me.vertices])

# ---------------------------------------------------------------- UV taraması (dokular.py için)
SINIF = {'head': 1, 'neck_01': 2, 'spine_03': 3, 'spine_02': 3, 'spine_01': 3, 'clavicle': 3, 'upperarm': 4, 'lowerarm': 5, 'hand': 6,
         'pelvis': 7, 'thigh': 8, 'calf': 9, 'foot': 10, 'ball': 10}
def sinif(gad):
    if gad.startswith(('thumb', 'index', 'middle', 'ring', 'pinky')): return 6
    if gad.startswith(('f_', 'jaw', 'eye')): return 1
    for k, v in SINIF.items():
        if gad == k or gad.startswith(k + '_'): return v
    return 0
gsinif = {vg.index: sinif(vg.name) for vg in me_o.vertex_groups}
vs = np.array([gsinif.get(baskin(v), 0) for v in me.vertices], np.int8)
R = 512
me.calc_loop_triangles()
uv = me.uv_layers.active.data
tarama = {}
for mi, m in enumerate(me.materials):
    tarama[m.name] = {'sinif': np.zeros((R, R), np.int8), 'xyz': np.full((R, R, 3), np.nan, np.float32)}
for t in me.loop_triangles:
    T = tarama[me.materials[t.material_index].name]
    P = np.array([uv[l].uv[:] for l in t.loops]) * R
    P[:, 1] = R - P[:, 1]                                   # görüntü satırı (üstten)
    x0, y0 = np.floor(P.min(0)).astype(int); x1, y1 = np.ceil(P.max(0)).astype(int)
    x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, R - 1), min(y1, R - 1)
    if x1 < x0 or y1 < y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
    (ax, ay), (bx, by), (cx, cy) = P
    den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
    if abs(den) < 1e-9: continue
    w0 = ((by - cy) * (gx - cx) + (cx - bx) * (gy - cy)) / den
    w1 = ((cy - ay) * (gx - cx) + (ax - cx) * (gy - cy)) / den
    w2 = 1 - w0 - w1
    ic = (w0 >= -0.02) & (w1 >= -0.02) & (w2 >= -0.02)
    if not ic.any(): continue
    vi = t.vertices
    X = co_[list(vi)]
    xyz = w0[..., None] * X[0] + w1[..., None] * X[1] + w2[..., None] * X[2]
    sn = np.bincount(vs[list(vi)].astype(int) + 0, minlength=11).argmax()
    sl = (slice(y0, y1 + 1), slice(x0, x1 + 1))
    T['sinif'][sl][ic] = sn
    T['xyz'][sl][ic] = xyz[ic]
np.savez_compressed(os.path.join(OUT, KIM + '_uv.npz'), **{m + '_' + k: v for m, T in tarama.items() for k, v in T.items()})

meta = {
    'kimlik': KIM, 'anahtarlar': anahtarlar, 'boy': float(co_[:, 2].max()),
    'goz': [(np.array(kemik_bas('eye_l')) + np.array(kemik_bas('eye_r'))).tolist()[i] / 2 for i in range(3)] if kemik_bas('eye_l') else None,
    'pelvis': kemik_bas('pelvis'), 'malzemeler': [m.name for m in me.materials], 'kaynak': kaynak_ad,
    'kose': len(me.vertices), 'ucgen': len(me.loop_triangles), 'kemik': len(arm.data.bones),
}
json.dump(meta, open(os.path.join(OUT, KIM + '.json'), 'w'))

# ---------------------------------------------------------------- GLB
me_o.name = 'insan'; arm.name = 'iskelet'
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, KIM + '.glb'), export_format='GLB', use_selection=True, export_skins=True,
                          export_morph=True, export_morph_normal=False, export_animations=False, export_image_format='NONE',
                          export_materials='EXPORT', export_yup=True, export_tangents=False, export_attributes=False,
                          export_extras=False, export_def_bones=False)
print('TAMAM', KIM, json.dumps({k: meta[k] for k in ('boy', 'kose', 'ucgen', 'kemik')}))
