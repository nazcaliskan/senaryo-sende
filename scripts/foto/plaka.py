# Mekân görüntüsü (fotogerçekçi arka plan plakası; Blender Cycles, başsız). Girdi: plaka-cek.mjs çıktısı.
#
#   blender -b --factory-startup -P scripts/foto/plaka.py -- <foto klasörü> <mekân> <ruh hâli> <çıktı.png> [ölçek=1] [örnek=96]
#
# Sahne: mekânın oyundaki geometrisi ve modelleri (GLB), Poly Haven dokularının 2K özgünleri, oyundaki ışıklar (aynı
# konum/renk, fiziksel birim çevrimiyle), ruh hâlinin anahtar ışığı (güneş/ay), açıklıklardan giren gök (dış mekân HDRI'sı,
# günün saatine göre), isteğe bağlı hacimsel pus, yağmurda ıslak zemin. Kamera, oyunun karakterlerin durduğu alanı
# gösterir; ufuk çizgisi karenin üstten %40'ında (zemin ve karakterlerin durduğu alan geniş, tavan dar) ve karakter görüntüleriyle (kisi.py) aynı yükseklikte (1,38 m), böylece
# karakterler perspektifle uyumlu biçimde önüne konur.
# Ana kare 2880x1920 (3:2); son.py yatay (16:9) ve dikey (telefon) kırpımlarını çıkarır.
# Ayarlar (mekân ve ruh hâli başına kamera, ışık, pus...): scripts/foto/plaka.json
import bpy, sys, os, json, math, time
from mathutils import Vector, Matrix, Quaternion, Euler

ARG = sys.argv[sys.argv.index('--') + 1:]
FOTO, SET, MOOD, CIKTI = ARG[0], ARG[1], ARG[2], ARG[3]
OLCEK = float(ARG[4]) if len(ARG) > 4 else 1.0
ORNEK = int(ARG[5]) if len(ARG) > 5 else 96
BURASI = os.path.dirname(os.path.abspath(__file__))
B = json.load(open(os.path.join(FOTO, 'sahne', SET + '.json')))
AYAR_TUM = json.load(open(os.path.join(BURASI, 'plaka.json')))
def ayar_birlestir(*sozler):
    o = {}
    for s in sozler:
        for k, v in (s or {}).items():
            o[k] = ayar_birlestir(o.get(k), v) if isinstance(v, dict) and isinstance(o.get(k), dict) else v
    return o
# mekânın kendi ışığı ('_'): gündüz mekânlarında (_zaman.gun) gün ışığı ayarı, diğerlerinde akşam/gece iç mekân
Z = AYAR_TUM.get('_zaman', {})
_kendi = MOOD
if MOOD == '_': _kendi = 'gun' if SET in Z.get('gun', []) else 'gece_kendi' if SET in Z.get('gece', []) else '_'
MOODAYAR = ayar_birlestir(AYAR_TUM['_ruh'].get('_varsayilan'), AYAR_TUM['_ruh'].get('gece') if _kendi == 'gece_kendi' else None, AYAR_TUM['_ruh'].get(_kendi))
# dış mekânda yağmur: ıslak zemin ve damlalar; iç mekânda yalnızca ışık (camdan görünen yağmurlu gök)
if MOOD == 'yagmur' and SET in Z.get('dis', []):
    MOODAYAR = ayar_birlestir(MOODAYAR, {'islak': True, 'yagmurDamla': {'sayi': 900, 'yogun': 0.22, 'parlak': 0.25, 'kalin': 0.0008}})
SETAYAR = AYAR_TUM.get(SET, {})
A = ayar_birlestir(MOODAYAR, SETAYAR.get('_hepsi'), SETAYAR.get(MOOD))
T0 = time.time()

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
def bv(p): return Vector((p[0], -p[2], p[1]))           # three (y yukarı) -> blender (z yukarı)
def lin(h):
    h = int(h); c = [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

# ---------------------------------------------------------------- sahne
bpy.ops.import_scene.gltf(filepath=os.path.join(FOTO, 'sahne', SET + '.glb'))
PH = os.path.join(FOTO, 'ph')

def bagli(node, giris):
    s = node.inputs.get(giris)
    return s.links[0].from_node if s and s.links else None

def resim_yukle(yol, renk):
    im = bpy.data.images.load(yol, check_existing=True)
    if not renk: im.colorspace_settings.name = 'Non-Color'
    return im

def ph_yukselt(mat, pid):
    """glTF içe aktarımının kurduğu düğümlerde düşük çözünürlüklü dokuları 2K Poly Haven özgünleriyle değiştirir."""
    d = os.path.join(PH, pid); bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if not bsdf or not os.path.isdir(d): return
    f = lambda tur: os.path.join(d, '%s_%s_2k.jpg' % (pid, tur))
    n = bagli(bsdf, 'Base Color')
    while n is not None and n.type != 'TEX_IMAGE': n = next((l.from_node for i in n.inputs for l in i.links), None)
    if n is not None and os.path.exists(f('diff')): n.image = resim_yukle(f('diff'), True); n.interpolation = 'Cubic'
    nm = bagli(bsdf, 'Normal')
    if nm is not None and nm.type == 'NORMAL_MAP':
        t = bagli(nm, 'Color')
        if t is not None and t.type == 'TEX_IMAGE' and os.path.exists(f('nor_gl')): t.image = resim_yukle(f('nor_gl'), False)
    r = bagli(bsdf, 'Roughness')
    if r is not None and r.type == 'SEPARATE_COLOR':
        t = bagli(r, 'Color')
        if t is not None and t.type == 'TEX_IMAGE':
            if os.path.exists(f('arm')): t.image = resim_yukle(f('arm'), False)

def cam_malzeme(mat, opak):
    nt = mat.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); b = nt.nodes.new('ShaderNodeBsdfPrincipled')
    b.inputs['Base Color'].default_value = (0.92, 0.95, 0.96, 1); b.inputs['Roughness'].default_value = 0.03
    b.inputs['Transmission Weight'].default_value = 1.0; b.inputs['IOR'].default_value = 1.45
    # ince cam: kırılma yerine düz geçiş (arkadaki manzara kaymasın), az yansıma
    lp = nt.nodes.new('ShaderNodeLightPath'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (0.9, 0.93, 0.94, 1)
    mx = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(lp.outputs['Is Shadow Ray'], mx.inputs[0])
    gl = nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.02
    fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.5
    mx2 = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(fr.outputs[0], mx2.inputs[0]); nt.links.new(tr.outputs[0], mx2.inputs[1]); nt.links.new(gl.outputs[0], mx2.inputs[2])
    nt.links.new(mx2.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], o.inputs[0])
    mat.blend_method = 'BLEND' if hasattr(mat, 'blend_method') else None

ISIK_GUC = A.get('pratikCarpan', 1.0)
for mat in bpy.data.materials:
    if not mat.use_nodes: continue
    ad = mat.name
    if ad.startswith('PH|'): ph_yukselt(mat, ad.split('|')[1])
    elif ad.startswith('CAM|'): cam_malzeme(mat, float(ad.split('|')[1].split('.')[0] or 0))
    # ışıyan yüzeyler (ampul, ekran, tabela): oyundaki parlaklığı ruh hâlinin pratik ışık çarpanıyla izler
    for n in mat.node_tree.nodes:
        if n.type == 'BSDF_PRINCIPLED' and n.inputs['Emission Strength'].default_value > 0:
            # neon yazılar oyunda parlama (bloom) için çok güçlü: fotoğrafta yazı okunur kalsın
            n.inputs['Emission Strength'].default_value *= A.get('yayimCarpan', 1.0) * ISIK_GUC * (A.get('neonCarpan', 0.3) if ad.startswith('NEON') else 1)
        if n.type == 'EMISSION': n.inputs['Strength'].default_value *= A.get('fotoCarpan', 1.0)

# Köşe pahı: kodla kurulan kutu ve silindirlerin keskin, ışık tutmayan kenarları gerçek nesnelerdeki gibi hafifçe
# yuvarlanır (az çokgenli ağlar; açı sınırlı, yalnızca çizimde). Köşe ışıkta ince bir parlak çizgi verir.
for o in bpy.data.objects:
    if o.type == 'MESH' and 4 <= len(o.data.polygons) <= 400 and max(o.dimensions) > 0.05:
        bv_ = o.modifiers.new('pah', 'BEVEL'); bv_.width = min(0.012, 0.08 * min(d for d in o.dimensions if d > 1e-4)); bv_.segments = 2
        bv_.limit_method = 'ANGLE'; bv_.harden_normals = False; bv_.show_viewport = False
# köşe renkli ağlar (tekne gövdeleri vb.): glTF'nin köşe rengi taban rengine bağlanır (yoksa düz beyaz kalıyordu)
for o in bpy.data.objects:
    if o.type != 'MESH' or not o.data.color_attributes: continue
    ca = o.data.color_attributes[0].name
    for sl in o.material_slots:
        m = sl.material
        if not m or not m.use_nodes: continue
        b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not b or b.inputs['Base Color'].links: continue   # dokulu + köşe renkliyi (tekne gövdesi) glTF içe aktarıcı zaten çarpıyor
        cn = m.node_tree.nodes.new('ShaderNodeVertexColor'); cn.layer_name = ca
        m.node_tree.links.new(cn.outputs['Color'], b.inputs['Base Color'])

# 6. tur: düz renkli yüzeyler (dokusuz duvar, tavan, dolap, sıva) bilgisayar çizimi gibi pürüzsüz ve tek tondu: ince
# sıva/boya dokusu (çok ölçekli gürültü: hafif ton dalgalanması, mikro tümsek, pürüz değişimi). Dokulu, ışıyan, cam ve
# köşe renkli malzemelere dokunulmaz. Ayar: duzDoku (0 kapatır), duzTon, duzTumsek.
DUZ = A.get('duzDoku', 1.0)
if DUZ:
    for mat in bpy.data.materials:
        if not mat.use_nodes or mat.name.startswith(('CAM|', 'NEON', 'PH|')): continue
        nt = mat.node_tree
        b = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not b or b.inputs['Base Color'].links or b.inputs['Emission Strength'].default_value > 0: continue
        if b.inputs['Transmission Weight'].default_value > 0.1 or b.inputs['Alpha'].default_value < 0.95: continue
        tc = nt.nodes.new('ShaderNodeTexCoord')
        n1 = nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 3.0; n1.inputs['Detail'].default_value = 6; n1.inputs['Roughness'].default_value = 0.55
        n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 140.0; n2.inputs['Detail'].default_value = 4
        nt.links.new(tc.outputs['Object'], n1.inputs['Vector']); nt.links.new(tc.outputs['Object'], n2.inputs['Vector'])
        c0 = tuple(b.inputs['Base Color'].default_value)
        hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value = c0
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 1 - 0.09 * A.get('duzTon', 1.0) * DUZ; mr.inputs['To Max'].default_value = 1 + 0.06 * A.get('duzTon', 1.0) * DUZ
        nt.links.new(n1.outputs['Fac'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], hs.inputs['Value'])
        nt.links.new(hs.outputs['Color'], b.inputs['Base Color'])
        r0 = b.inputs['Roughness'].default_value
        if not b.inputs['Roughness'].links:
            mr2 = nt.nodes.new('ShaderNodeMapRange'); mr2.inputs['To Min'].default_value = max(0, r0 - 0.08); mr2.inputs['To Max'].default_value = min(1, r0 + 0.1)
            nt.links.new(n1.outputs['Fac'], mr2.inputs['Value']); nt.links.new(mr2.outputs['Result'], b.inputs['Roughness'])
        if not b.inputs['Normal'].links:
            bm = nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = 0.12 * A.get('duzTumsek', 1.0) * DUZ; bm.inputs['Distance'].default_value = 0.002
            nt.links.new(n2.outputs['Fac'], bm.inputs['Height']); nt.links.new(bm.outputs['Normal'], b.inputs['Normal'])

# gölge düşürmeyen yüzeyler (oyunda golgesiz): tavan, ışıklı pencere, ampul
for o in bpy.data.objects:
    if o.type == 'MESH' and 'GOLGESIZ' in o.name: o.visible_shadow = False
# gizlenecekler (ayardan): adında geçen nesneler ve bütün çocukları; içlerindeki ışıklar da kurulmaz
def _gizle(o):
    o.hide_render = True
    for c in o.children: _gizle(c)
for ad in A.get('gizle', []):
    for o in list(bpy.data.objects):
        if ad in o.name: _gizle(o)
# bölgeye göre gizle (6. tur: oyuncak kutu binaların yerine gerçek cephe modelleri): sınır kutusu tamamen
# [xmin, xmax, ymin, ymax, zmin, zmax] (three koordinatı) içinde kalan ağlar
for kb in A.get('gizleBolge', []):
    bpy.context.view_layer.update()
    for o in list(bpy.data.objects):
        if o.type != 'MESH' or o.hide_render: continue
        pts = [o.matrix_world @ Vector(c) for c in o.bound_box]
        xs = [p_.x for p_ in pts]; ys = [p_.z for p_ in pts]; zs = [-p_.y for p_ in pts]
        if min(xs) >= kb[0] and max(xs) <= kb[1] and min(ys) >= kb[2] and max(ys) <= kb[3] and min(zs) >= kb[4] and max(zs) <= kb[5]:
            o.hide_render = True
# malzemesine göre gizle (ör. Blender'a bozuk aktarılan piramit çatı)
for ad in A.get('gizleMalzeme', []):
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and any(sl.material and ad in sl.material.name for sl in o.material_slots): o.hide_render = True

# kartlı ağaçların yerine gerçek ağaç modelleri (Poly Haven, CC0): oyundaki ağacın yeri ve boyu (taç ~4,4 m × ölçek)
AGAC_ID = ['island_tree_01', 'jacaranda_tree', 'tree_small_02', 'island_tree_02']
def agac_ekle(a, i):
    import glob
    mid = AGAC_ID[(a.get('tohum', i) + i) % len(AGAC_ID)]
    yol = next(iter(glob.glob(os.path.join(FOTO, 'phm', mid, '*.gltf'))), None)
    if not yol: return
    once = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=yol)
    yeni = [o for o in bpy.data.objects if o not in once]
    kok = [o for o in yeni if o.parent is None]
    bpy.context.view_layer.update()
    zs = [ (o.matrix_world @ Vector(c)).z for o in yeni if o.type == 'MESH' for c in o.bound_box ]
    boy = max(zs) - min(zs) if zs else 1
    olc = 4.6 * a.get('s', 1) / max(boy, 0.1)
    for o in kok:
        o.scale = tuple(v * olc for v in o.scale); o.location = bv(a['p']); o.rotation_euler.z += (a.get('tohum', i) * 1.7) % 6.28
AGACLAR = B.get('agaclar', [])
for i, a in enumerate(AGACLAR): agac_ekle(a, i)

# 6. tur: ek eşyalar (Poly Haven, CC0; $FOTO/phm/<ad>/*.gltf, scripts/kapak/model-indir.py ile): ayardaki 'ekModel'
# listesi; her biri { ad, p: [x, y, z] (three koordinatı, taban noktası), don (derece, y çevresinde), boy (m, en yüksek
# boyut ölçeği; yoksa modelin kendi ölçüsü), s (ölçek çarpanı) }
def model_ekle(m):
    import glob
    yol = next(iter(glob.glob(os.path.join(FOTO, 'phm', m['ad'], '*.gltf'))), None)
    if not yol: print('UYARI model yok', m['ad']); return
    once = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=yol)
    yeni = [o for o in bpy.data.objects if o not in once]
    kok = [o for o in yeni if o.parent is None]
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in yeni if o.type == 'MESH' for c in o.bound_box]
    if not pts: return
    zmin = min(v.z for v in pts); boy = max(v.z for v in pts) - zmin
    olc = (m['boy'] / max(boy, 1e-3) if m.get('boy') else 1.0) * m.get('s', 1.0)
    for o in kok:
        o.location = o.location - Vector((0, 0, zmin))
    bpy.context.view_layer.update()
    piv = bpy.data.objects.new('ek_' + m['ad'], None); sc_ = bpy.context.scene; sc_.collection.objects.link(piv)
    for o in kok: o.parent = piv
    piv.scale = (olc, olc, olc); piv.location = bv(m['p']); piv.rotation_euler.z = math.radians(m.get('don', 0))
    print('EK', m['ad'], 'olcek %.2f' % olc, 'boy %.2f' % boy, flush=True)
for m in A.get('ekModel', []): model_ekle(m)

# ---------------------------------------------------------------- ışıklar
# three.js (fiziksel ışık): nokta/spot şiddeti kandela, yönlü ışık lüks. Cycles: nokta W = 4π·cd·k
K = A.get('isikBirim', 0.6)
for i, L in enumerate(B['isiklar']):
    if not L.get('gorunur', True): continue
    if any(g in y for g in A.get('gizle', []) for y in L.get('yol', [])): continue
    renk = tuple(L['renk'])
    if L['tur'] == 'gunes': continue           # mekânın kendi yönlü ışığı yerine ruh hâlinin güneşi/ayı
    tur = 'SPOT' if L['tur'] == 'spot' else 'POINT'
    d = bpy.data.lights.new('L%d' % i, tur)
    d.energy = L['I'] * 4 * math.pi * K * ISIK_GUC
    d.color = tuple(min(1, c) for c in renk) if not A.get('pratikRenk') else tuple(A['pratikRenk'])
    if A.get('pratikRenkCarp'): d.color = tuple(c * m for c, m in zip(d.color, A['pratikRenkCarp']))
    d.shadow_soft_size = A.get('pratikBoyut', 0.06)
    if tur == 'SPOT': d.spot_size = min(math.pi, 2 * L['aci']); d.spot_blend = max(0.05, L.get('yari', 0.3))
    o = bpy.data.objects.new('L%d' % i, d); sc.collection.objects.link(o); o.location = bv(L['p'])
    if tur == 'SPOT': o.rotation_euler = (bv(L['hedef']) - bv(L['p'])).normalized().to_track_quat('-Z', 'Y').to_euler()
# ruh hâlinin ek ışıkları (ayardan): [x, y, z] three koordinatı
for i, L in enumerate(A.get('ekIsik', [])):
    d = bpy.data.lights.new('E%d' % i, L.get('tur', 'POINT')); d.energy = L['guc']; d.color = tuple(L.get('renk', (1, 1, 1)))
    d.shadow_soft_size = L.get('boyut', 0.1)
    if d.type == 'AREA': d.size = L.get('boyut', 1); d.size_y = L.get('boyutY', L.get('boyut', 1)); d.shape = 'RECTANGLE'
    if d.type == 'SPOT': d.spot_size = math.radians(L.get('koni', 60)); d.spot_blend = 0.5
    o = bpy.data.objects.new('E%d' % i, d); sc.collection.objects.link(o); o.location = bv(L['p'])
    if 'hedef' in L: o.rotation_euler = (bv(L['hedef']) - bv(L['p'])).normalized().to_track_quat('-Z', 'Y').to_euler()
# güneş / ay: oyundaki anahtar ışık yönü (bilgi.isikYon) ve ruh hâlinin rengi
md = B['mood']
gun = A.get('gunes', {})
if gun.get('guc', 0) > 0:
    s = bpy.data.lights.new('gunes', 'SUN'); s.energy = gun['guc']; s.angle = math.radians(gun.get('aci', 1.5))
    s.color = tuple(gun['renk']) if 'renk' in gun else lin(md['key'][0])
    o = bpy.data.objects.new('gunes', s); sc.collection.objects.link(o)
    yon = gun.get('yon') or B['bilgi'].get('isikYon') or [4, 8, 6]
    o.rotation_euler = (bv([0, 0, -3]) - bv(yon)).normalized().to_track_quat('-Z', 'Y').to_euler()
    if gun.get('yonDerece'):
        az, el = [math.radians(x) for x in gun['yonDerece']]
        v = Vector((math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el)))
        o.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler()

# dünya: dış mekân HDRI'sı (günün saatine göre) — açıklıklardan ışık ve görünen gök
w = bpy.data.worlds.new('dunya'); sc.world = w; w.use_nodes = True
wn = w.node_tree.nodes; wl = w.node_tree.links; wn.clear()
wo = wn.new('ShaderNodeOutputWorld')
hd = A.get('hdri')
# 6. tur: fotoğraf arka plan (hdriPlaka): mekânın kendi geometrisi gizlenir, gerçek bir sokağın yüksek çözünürlüklü
# HDRI'sı (Poly Haven, CC0) kamera yönünde arka plan olur (ufuk ve kamera yüksekliği plakalarla aynı: göz hizası)
HP = A.get('hdriPlaka')
if HP:
    for o in bpy.data.objects:
        if o.type in ('MESH', 'CURVE', 'LIGHT') and not o.name.startswith(('yagmur', 'damla')): o.hide_render = True
    hd = HP['ad']
HD_COZ = HP.get('cozunurluk', '2k') if HP else '2k'
if HP:   # yalnızca arka plan: önem haritası gereksiz (16K'da bellek yetmiyordu)
    w.cycles.sampling_method = 'NONE'
bg = wn.new('ShaderNodeBackground'); bg.inputs[1].default_value = A.get('hdriGuc', 1.0)
if hd and os.path.exists(os.path.join(FOTO, 'hdri', hd + '_' + HD_COZ + '.hdr')):
    env = wn.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(os.path.join(FOTO, 'hdri', hd + '_' + HD_COZ + '.hdr')); env.interpolation = 'Cubic'
    tc = wn.new('ShaderNodeTexCoord'); mp = wn.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, math.radians(float(os.environ.get('PLAKA_HDRI_DON', A.get('hdriDon', 0)))))
    wl.new(tc.outputs['Generated'], mp.inputs[0]); wl.new(mp.outputs[0], env.inputs[0])
    hs = wn.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = A.get('hdriDoygun', 1.0); wl.new(env.outputs[0], hs.inputs['Color'])
    tn = wn.new('ShaderNodeMix'); tn.data_type = 'RGBA'; tn.blend_type = 'MULTIPLY'; tn.inputs[0].default_value = 1
    tn.inputs[7].default_value = (*A.get('hdriRenk', (1, 1, 1)), 1); wl.new(hs.outputs[0], tn.inputs[6])
    wl.new(tn.outputs[2], bg.inputs[0])
else:
    bg.inputs[0].default_value = (*A.get('gokRenk', (0.02, 0.025, 0.04)), 1)
wl.new(bg.outputs[0], wo.inputs[0])

# hacimsel pus (ışık hüzmeleri görünsün): kameranın önünde, mekânı kaplayan kutu
pus = A.get('pus', 0)
if pus > 0:
    bpy.ops.mesh.primitive_cube_add(size=1, location=bv(A.get('pusMerkez', [0, 2, -1])))
    o = bpy.context.active_object; o.name = 'pus'; o.scale = A.get('pusBoyut', (16, 12, 5))
    m = bpy.data.materials.new('pus'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); v = nt.nodes.new('ShaderNodeVolumePrincipled')
    v.inputs['Density'].default_value = pus; v.inputs['Anisotropy'].default_value = 0.55
    v.inputs['Color'].default_value = (*A.get('pusRenk', (0.9, 0.9, 0.95)), 1)
    nt.links.new(v.outputs[0], out.inputs['Volume']); o.data.materials.append(m)
    o.visible_shadow = False

# ıslak zemin: zemine yakın yatay yüzeylerde pürüzlülük düşer (su birikintileri), renk koyulaşır
if A.get('islak'):
    for mat in bpy.data.materials:
        if not (mat.use_nodes and mat.name.startswith('PH|')): continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not bsdf: continue
        nt = mat.node_tree
        geo = nt.nodes.new('ShaderNodeNewGeometry'); sx = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(geo.outputs['Normal'], sx.inputs[0])
        yat = nt.nodes.new('ShaderNodeMapRange'); yat.inputs['From Min'].default_value = 0.85; yat.inputs['From Max'].default_value = 0.98; nt.links.new(sx.outputs[2], yat.inputs['Value'])
        nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.6; nz.inputs['Detail'].default_value = 8; nz.inputs['Roughness'].default_value = 0.65
        bir = nt.nodes.new('ShaderNodeMapRange'); bir.inputs['From Min'].default_value = 0.42; bir.inputs['From Max'].default_value = 0.55; nt.links.new(nz.outputs[0], bir.inputs['Value'])
        isl = nt.nodes.new('ShaderNodeMath'); isl.operation = 'MULTIPLY'; nt.links.new(yat.outputs[0], isl.inputs[0]); nt.links.new(bir.outputs[0], isl.inputs[1])
        r_in = bsdf.inputs['Roughness']; eski = r_in.links[0].from_socket if r_in.links else None
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'FLOAT'; nt.links.new(isl.outputs[0], mx.inputs[0])
        if eski: nt.links.new(eski, mx.inputs[2])
        else: mx.inputs[2].default_value = r_in.default_value
        mx.inputs[3].default_value = 0.04; nt.links.new(mx.outputs[0], r_in)
        c_in = bsdf.inputs['Base Color']; ec = c_in.links[0].from_socket if c_in.links else None
        if ec:
            koy = nt.nodes.new('ShaderNodeMix'); koy.data_type = 'RGBA'; koy.blend_type = 'MULTIPLY'
            fk = nt.nodes.new('ShaderNodeMath'); fk.operation = 'MULTIPLY'; fk.inputs[1].default_value = 0.6
            nt.links.new(yat.outputs[0], fk.inputs[0]); nt.links.new(fk.outputs[0], koy.inputs[0])
            nt.links.new(ec, koy.inputs[6]); koy.inputs[7].default_value = (0.45, 0.45, 0.47, 1); nt.links.new(koy.outputs[2], c_in)

# yağmur: kameranın önündeki hacimde ince, yarı saydam, ışığı yansıtan damla izleri (pozlama süresince uzamış)
def yagmur_ekle(y, kam_konum):
    import random
    R = random.Random(11)
    mat = bpy.data.materials.new('yagmur'); mat.use_nodes = True; nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    # ucuz: çevre ışığını yansıtan parlak yüzey yerine soluk yayım + saydamlık (damla izi sokak ışığında parlar)
    gl = nt.nodes.new('ShaderNodeEmission'); gl.inputs['Strength'].default_value = y.get('parlak', 0.6); gl.inputs['Color'].default_value = (0.85, 0.9, 1.0, 1)
    tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = y.get('yogun', 0.35)
    nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs[0])
    bpy.ops.mesh.primitive_cylinder_add(radius=y.get('kalin', 0.0012), depth=1, vertices=5)
    tem = bpy.context.active_object; tem.data.materials.append(mat)
    kx, ky, kz = kam_konum
    for i in range(y.get('sayi', 2200)):
        o = tem.copy(); sc.collection.objects.link(o)
        d = R.uniform(2.2, 14)
        o.location = (kx + R.uniform(-0.55, 0.55) * d * 1.1, ky + d, R.uniform(-0.3, 4.5))
        o.scale = (1, 1, R.uniform(0.18, 0.45)); o.rotation_euler = (math.radians(y.get('egim', 6)) + R.uniform(-0.03, 0.03), R.uniform(-0.05, 0.05), 0)
        o.visible_shadow = False; o.visible_diffuse = False; o.visible_glossy = False; o.visible_transmission = False
    bpy.data.objects.remove(tem)

# ---------------------------------------------------------------- kamera
W0, H0 = 2880, 1920
KM = A.get('kamera', {})
cam = bpy.data.objects.new('kamera', bpy.data.cameras.new('kamera')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36.0; cam.data.lens = KM.get('lens', 28)
KY = 1.6   # göz hizası: karakter görüntüleriyle aynı (ufuk gözlerden geçer)
konum = KM.get('konum', [0, KY, 3.8])
cam.location = bv(konum)
yaw = math.radians(KM.get('don', 0))          # sola dönüş (+)
cam.rotation_mode = 'XYZ'; cam.rotation_euler = (math.radians(90 + KM.get('egim', 0)), 0, yaw)
# ufuk karenin üstten %40'ında (zemin ve karakterlerin durduğu alan geniş, tavan dar) (ayarla değişebilir): dikey kaydırma (görüntü genişliğine oranla)
cam.data.shift_y = -(0.5 - KM.get('ufuk', 0.40)) * H0 / W0   # eksi: ufuk karenin üstünden 'ufuk' oranında
cam.data.shift_x = KM.get('kaydir', 0)
cam.data.clip_start = 0.05; cam.data.clip_end = 2000
cam.data.dof.use_dof = KM.get('dof', True)
# 2. tur: alan derinliği daha az (arka plan bulanık ve sahte görünüyordu): f/3,2, odak 3 m (karakterlerin durduğu yer)
cam.data.dof.focus_distance = KM.get('odak', float(os.environ.get('PLAKA_ODAK', '3.0'))); cam.data.dof.aperture_fstop = KM.get('fstop', float(os.environ.get('PLAKA_FSTOP', '3.2')))
cam.data.dof.aperture_blades = 7
if A.get('yagmurDamla'): up_ = bpy.context.view_layer.update(); yagmur_ekle(A['yagmurDamla'], tuple(cam.location))

# ---------------------------------------------------------------- çizim
r = sc.render
r.resolution_x = int(W0 * OLCEK); r.resolution_y = int(H0 * OLCEK); r.resolution_percentage = 100
r.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = ORNEK; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.025
sc.cycles.time_limit = float(os.environ.get('PLAKA_SURE', 0))   # saniye (0: sınırsız); OIDN kalan gürültüyü alır
sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
try: sc.cycles.denoising_prefilter = 'ACCURATE'
except Exception: pass
sc.cycles.max_bounces = 8; sc.cycles.diffuse_bounces = 4; sc.cycles.glossy_bounces = 3; sc.cycles.transmission_bounces = 6
sc.cycles.transparent_max_bounces = 16; sc.cycles.volume_bounces = 0
sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
sc.cycles.sample_clamp_indirect = 10.0; sc.cycles.blur_glossy = 1.0
sc.cycles.volume_step_rate = 4.0
r.film_transparent = False
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = A.get('bakis', 'AgX - Medium High Contrast')
r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGB'; r.image_settings.color_depth = '8'

# otomatik pozlama: küçük ve hızlı bir ön çizimin orta parlaklığı ruh hâlinin hedefine getirilir
def on_cizim():
    rx, ry, sm = r.resolution_x, r.resolution_y, sc.cycles.samples
    r.resolution_x, r.resolution_y = 288, 192; sc.cycles.samples = 16
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0
    yol = CIKTI + '.on.exr'; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'
    r.filepath = yol; bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(yol); px = list(im.pixels)
    lum = sorted(0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2] for i in range(0, len(px), 4))
    os.remove(yol)
    r.resolution_x, r.resolution_y = rx, ry; sc.cycles.samples = sm
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGB'; r.image_settings.color_depth = '8'
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = A.get('bakis', 'AgX - Medium High Contrast')
    return lum[len(lum) // 2], lum[int(len(lum) * 0.9)]
poz = A.get('pozlama')
if poz is None:
    med, p90 = on_cizim()
    hedef = A.get('hedefParlaklik', 0.12)
    # orta parlaklık hedefe, ama parlak yerler (lamba, pencere) aşırı patlamasın
    poz = math.log2(max(1e-5, hedef) / max(1e-5, med))
    poz = min(poz, math.log2(max(1e-5, A.get('hedefTepe', 0.9)) / max(1e-5, p90)) + 1.0)
    poz = max(-4, min(6, poz)) + A.get('pozEk', 0)
    print('POZLAMA orta %.4f %%90 %.4f -> %.2f' % (med, p90, poz))
sc.view_settings.exposure = poz

# renk derecelendirmesi (compositor): beyaz dengesi, doygunluk, hafif parlama
sc.use_nodes = True
nt = sc.node_tree; N = nt.nodes; Lk = nt.links; N.clear()
rl = N.new('CompositorNodeRLayers'); son = rl.outputs['Image']
gl = N.new('CompositorNodeGlare'); gl.glare_type = 'BLOOM' if hasattr(gl, 'glare_type') else None
try: gl.quality = 'HIGH'
except Exception: pass
for i in gl.inputs:
    if i.name == 'Threshold': i.default_value = A.get('parlamaEsik', 1.0)
    if i.name == 'Strength': i.default_value = A.get('parlama', 0.25)
    if i.name == 'Size': i.default_value = 0.6
Lk.new(son, gl.inputs['Image']); son = gl.outputs['Image']
cb = N.new('CompositorNodeColorBalance'); cb.correction_method = 'OFFSET_POWER_SLOPE'
dr = A.get('derece', {})
for i in cb.inputs:
    if i.name == 'Slope' and hasattr(i.default_value, '__len__'): i.default_value = (*dr.get('slope', (1, 1, 1)), 1)
    if i.name == 'Power' and hasattr(i.default_value, '__len__'): i.default_value = (*dr.get('power', (1, 1, 1)), 1)
    if i.name == 'Offset' and hasattr(i.default_value, '__len__'): i.default_value = (*dr.get('offset', (0, 0, 0)), 1)
Lk.new(son, cb.inputs['Image']); son = cb.outputs['Image']
hs = N.new('CompositorNodeHueSat'); Lk.new(son, hs.inputs['Image'])
for i in hs.inputs:
    if i.name == 'Saturation': i.default_value = dr.get('doygun', 1.0)
son = hs.outputs['Image']
co = N.new('CompositorNodeComposite'); Lk.new(son, co.inputs['Image'])

if os.environ.get('PLAKA_BLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['PLAKA_BLEND'])
r.filepath = CIKTI
bpy.ops.render.render(write_still=True)
json.dump({'set': SET, 'mood': MOOD, 'pozlama': poz, 'ufuk': KM.get('ufuk', 0.40), 'ufukDogru': 1, 'kamera': {'konum': konum, 'lens': cam.data.lens, 'don': KM.get('don', 0)},
           'sure': round(time.time() - T0)}, open(CIKTI + '.json', 'w'))
print('TAMAM', SET, MOOD, round(time.time() - T0), 's')
