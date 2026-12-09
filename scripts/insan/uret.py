# 3D insan üretimi (Blender + MPFB2, başsız çalışır).
#
#   blender -b --python scripts/insan/uret.py -- <cins k|e> <çıkış klasörü> [varlık kimlikleri...]
#
# Her cinsiyet için bir temel beden üretir: MakeHuman taban ağı (yardımcı geometri silinmiş), oyun motoru iskeleti
# (MPFB 'game_engine' + göz kemikleri), gözler, dişler, dil. Bedenin şekil değişimleri (kilo, kas, yaş, etnik köken,
# göğüs, kalça, omuz, yüz biçimleri) ve yüz ifadeleri (ARKit yüz birimleri) şekil anahtarı (glTF morph target) olarak
# saklanır. Katalogdaki her varlık (saç, kaş, kirpik, sakal, kıyafet, ayakkabı, gözlük) aynı iskelete bağlanır ve
# bedenin bütün şekil anahtarlarını taşır: oyunda beden kaydırıcıyla değişince kıyafet de aynı biçimde uyar.
#
# Uydurma (fitting), MakeHuman .mhclo dosyasındaki köşe referanslarıyla yapılır (MPFB ClothesService ile aynı formül):
# giysi köşesi = taban ağındaki üç köşenin ağırlıklı toplamı + ölçekli kayma. Her şekil anahtarı için taban ağı o
# anahtarla bükülür, varlık yeniden uydurulur, fark varlığın şekil anahtarı olur.
#
# Çıktı: <çıkış>/<cins>/govde.glb, <çıkış>/<cins>/<id>.glb ve <çıkış>/<cins>/meta.json (paketle.mjs ve dokular.py okur).
# Yalnızca CC0 varlıklar (MakeHuman sistem varlıkları ve CC0 topluluk paketleri) kullanılır; MakeHuman ile üretilen
# insan modelleri de CC0'dır.
import bpy, bmesh, sys, os, json, math, gzip, re
import numpy as np
from mathutils import Vector

from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
from bl_ext.user_default.mpfb.services.locationservice import LocationService
from bl_ext.user_default.mpfb.entities.objectproperties import HumanObjectProperties
from bl_ext.user_default.mpfb.entities.clothes.mhclo import Mhclo

ARG = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
CINS, OUT = ARG[0], ARG[1]
SADECE = set(ARG[2:])
BURASI = os.path.dirname(os.path.abspath(__file__))
KATALOG = json.load(open(os.path.join(BURASI, 'katalog.json')))
UDATA = LocationService.get_user_data()
SDATA = LocationService.get_mpfb_data()
os.makedirs(os.path.join(OUT, CINS), exist_ok=True)


def hedef(ad):
    """MakeHuman hedef dosyası (sistem: .target.gz, yüz birimleri: kullanıcı verisinde .target)."""
    for kok in (os.path.join(SDATA, 'targets'), os.path.join(UDATA, 'targets')):
        for alt, _d, dosyalar in os.walk(kok):
            for f in dosyalar:
                if f in (ad + '.target.gz', ad + '.target'):
                    return os.path.join(alt, f)
    raise IOError('hedef yok: ' + ad)


# ---------------------------------------------------------------- şekil anahtarları
# Beden: ('ad', {'macro': {...}}) makro değişimi; ('ad', [(hedef, ağırlık), ...]) ayrıntı hedeflerinin toplamı.
BEDEN = [
    ('kilo_art', {'weight': 1.0}), ('kilo_az', {'weight': 0.0}),
    ('kas_art', {'muscle': 1.0}), ('kas_az', {'muscle': 0.0}),
    ('yas', {'age': 0.85}),                                   # ~70 yaş (0.5 = 25 yaş); orta yaş ≈ 0.45
    ('afrika', {'race': {'african': 1.0, 'asian': 0.0, 'caucasian': 0.0}}),
    ('asya', {'race': {'asian': 1.0, 'african': 0.0, 'caucasian': 0.0}}),
    ('gogus_art', {'cupsize': 1.0}), ('gogus_az', {'cupsize': 0.0}),
    ('kalca_art', [('hip-scale-horiz-incr', 0.8), ('buttocks-volume-incr', 0.6)]),
    ('kalca_az', [('hip-scale-horiz-decr', 0.8), ('buttocks-volume-decr', 0.5)]),
    ('omuz_art', [('torso-scale-horiz-incr', 0.6), ('torso-vshape-incr', 0.6)]),
    ('omuz_az', [('torso-scale-horiz-decr', 0.6), ('torso-vshape-decr', 0.6)]),
    ('gobek', [('stomach-pregnant-incr', 0.55)]),
]
def lr(ad):
    return [('l-' + ad, 1.0), ('r-' + ad, 1.0)]
YUZ = [
    ('yuz_yuvarlak', [('head-round', 1.0)]), ('yuz_kare', [('head-square', 1.0)]), ('yuz_kalp', [('head-invertedtriangular', 1.0)]),
    ('yuz_uzun', [('head-scale-vert-incr', 0.7), ('head-scale-horiz-decr', 0.3)]), ('yuz_elmas', [('head-diamond', 1.0)]),
    ('yuzEn_art', [('head-scale-horiz-incr', 1.0)]), ('yuzEn_az', [('head-scale-horiz-decr', 1.0)]), ('yuz_dolgun', [('head-fat-incr', 1.0)]),
    ('cene_kare', [('chin-width-incr', 0.8), ('chin-bones-incr', 0.8)]), ('cene_zarif', [('chin-width-decr', 0.7), ('chin-bones-decr', 0.6)]),
    ('cene_sivri', [('chin-triangle', 1.0)]), ('cene_yarik', [('chin-cleft-incr', 1.0)]),
    ('goz_iri', lr('eye-scale-incr')), ('goz_kucuk', lr('eye-scale-decr')),
    ('goz_cekik', lr('eye-epicanthus-in') + lr('eye-corner2-up') + [(a, 0.6) for a, _ in lr('eye-height2-decr')]),
    ('goz_dusuk', lr('eye-corner2-down') + [(a, 0.6) for a, _ in lr('eye-eyefold-down')]),
    ('goz_yuvarlak', lr('eye-height2-incr') + [(a, 0.6) for a, _ in lr('eye-height1-incr')]),
    ('gozAra_art', lr('eye-trans-out')), ('gozAra_az', lr('eye-trans-in')),
    ('burun_kucuk', [('nose-volume-decr', 0.8), ('nose-scale-horiz-decr', 0.5)]), ('burun_kemerli', [('nose-hump-incr', 1.0), ('nose-point-down', 0.4)]),
    ('burun_genis', [('nose-flaring-incr', 0.8), ('nose-scale-horiz-incr', 0.7)]), ('burun_kalkik', [('nose-point-up', 1.0)]),
    ('burunBoy_art', [('nose-scale-vert-incr', 1.0)]), ('burunBoy_az', [('nose-scale-vert-decr', 1.0)]),
    ('dudak_dolgun', [('mouth-lowerlip-volume-incr', 1.0), ('mouth-upperlip-volume-incr', 1.0)]),
    ('dudak_ince', [('mouth-lowerlip-volume-decr', 1.0), ('mouth-upperlip-volume-decr', 1.0)]),
    ('agizEn_art', [('mouth-scale-horiz-incr', 1.0)]), ('agizEn_az', [('mouth-scale-horiz-decr', 1.0)]),
    ('kasYuk_art', [('eyebrows-trans-up', 1.0)]), ('kasYuk_az', [('eyebrows-trans-down', 1.0)]),
    ('kasAci_art', [('eyebrows-angle-up', 1.0)]), ('kasAci_az', [('eyebrows-angle-down', 1.0)]),
]
def iki(a):
    return [(a + 'Left', 1.0), (a + 'Right', 1.0)]
IFADE = [
    ('blink', iki('eyeBlink')), ('jawOpen', [('jawOpen', 1.0)]),
    ('mouthFunnel', [('mouthFunnel', 1.0)]), ('mouthPucker', [('mouthPucker', 1.0)]),
    ('smile', iki('mouthSmile')), ('smileL', [('mouthSmileLeft', 1.0)]), ('frown', iki('mouthFrown')), ('stretch', iki('mouthStretch')),
    ('press', iki('mouthPress')), ('upperUp', iki('mouthUpperUp')),
    ('browInnerUp', [('browInnerUp', 1.0)]), ('browDown', iki('browDown')), ('browOuterUp', iki('browOuterUp')),
    ('eyeWide', iki('eyeWide')), ('eyeSquint', iki('eyeSquint')), ('cheekSquint', iki('cheekSquint')), ('noseSneer', iki('noseSneer')),
    ('eyeLookDown', iki('eyeLookDown')),
]
ANAHTARLAR = BEDEN + YUZ + IFADE


# ---------------------------------------------------------------- yardımcılar
def karisim(obj):
    """Şekil anahtarlarının karışımı (Basis + Σ fark × değer), N×3."""
    kb = obj.data.shape_keys.key_blocks
    n = len(obj.data.vertices)
    tmp = np.empty(n * 3, dtype=np.float64)
    kb[0].data.foreach_get('co', tmp)
    basis = tmp.reshape(-1, 3).copy()
    out = basis.copy()
    for k in kb[1:]:
        if k.value == 0 or k.mute:
            continue
        k.data.foreach_get('co', tmp)
        out += (tmp.reshape(-1, 3) - basis) * k.value
    return out


def makro_uygula(bm, makro):
    for k, v in makro.items():
        if k != 'race':
            HumanObjectProperties.set_value(k, v, entity_reference=bm)
    for k, v in makro['race'].items():
        HumanObjectProperties.set_value(k, v, entity_reference=bm)
    TargetService.reapply_macro_details(bm)


def hedef_farki(bm, liste):
    """Ayrıntı hedeflerinin toplam köşe farkı (N×3)."""
    kb = bm.data.shape_keys.key_blocks
    n = len(bm.data.vertices)
    basis = np.empty(n * 3); kb[0].data.foreach_get('co', basis); basis = basis.reshape(-1, 3)
    d = np.zeros((n, 3))
    tmp = np.empty(n * 3)
    for ad, w in liste:
        sk = TargetService.load_target(bm, hedef(ad), weight=0.0, name='tmp_hedef')
        sk.data.foreach_get('co', tmp)
        d += (tmp.reshape(-1, 3) - basis) * w
        bm.shape_key_remove(sk)
    return d


def silinenler(yol):
    """mhclo 'delete_verts' bölümü: tek sayılar ve 'a - b' aralıkları."""
    out, durum = [], False
    for satir in open(yol, encoding='utf-8', errors='ignore'):
        s = satir.split('#')[0].strip()
        if not s:
            continue
        if s.startswith('delete_verts'):
            durum = True
            continue
        if durum:
            w = s.split()
            if not re.match(r'^[0-9]', w[0]):
                durum = False
                continue
            i = 0
            while i < len(w):
                if i + 2 < len(w) and w[i + 1] == '-':
                    out.extend(range(int(w[i]), int(w[i + 2]) + 1)); i += 3
                else:
                    out.append(int(w[i])); i += 1
    return sorted(set(out))


class Uydur:
    """.mhclo köşe referanslarıyla numpy uydurma (MPFB ClothesService.fit_clothes_to_human ile aynı)."""
    def __init__(self, mhclo, n, olcek):
        self.ref = np.array([mhclo.verts[i]['verts'] for i in range(n)], dtype=np.int64)
        self.w = np.array([mhclo.verts[i]['weights'] for i in range(n)], dtype=np.float64)
        self.off = np.array([list(mhclo.verts[i]['offsets']) for i in range(n)], dtype=np.float64)
        self.xs, self.ys, self.zs = mhclo.x_scale, mhclo.y_scale, mhclo.z_scale
        self.olcek = olcek

    def __call__(self, H):
        if self.xs:
            x = abs(H[self.xs[0], 0] - H[self.xs[1], 0]) / self.xs[2]
            y = abs(H[self.ys[0], 2] - H[self.ys[1], 2]) / self.ys[2]
            z = abs(H[self.zs[0], 1] - H[self.zs[1], 1]) / self.zs[2]
        else:
            x = y = z = self.olcek
        return (H[self.ref] * self.w[..., None]).sum(1) + self.off * np.array([x, z, y])


def koordinat_yaz(obj, P):
    obj.data.vertices.foreach_set('co', P.astype(np.float32).ravel())
    obj.data.update()


def anahtar_ekle(obj, ad, P):
    if not obj.data.shape_keys:
        obj.shape_key_add(name='Basis', from_mix=False)
    sk = obj.shape_key_add(name=ad, from_mix=False)
    sk.data.foreach_set('co', P.astype(np.float32).ravel())
    sk.value = 0.0
    return sk


def secili_disa_aktar(nesneler, dosya):
    bpy.ops.object.select_all(action='DESELECT')
    for o in nesneler:
        o.select_set(True)
    bpy.context.view_layer.objects.active = nesneler[0]
    bpy.ops.export_scene.gltf(filepath=dosya, export_format='GLB', use_selection=True, export_yup=True, export_apply=False,
                              export_texcoords=True, export_normals=True, export_tangents=False, export_materials='NONE',
                              export_attributes=True, export_skins=True, export_all_influences=False, export_morph=True,
                              export_morph_normal=False, export_animations=False, export_extras=False, export_cameras=False,
                              export_lights=False)


# ---------------------------------------------------------------- temel beden
bpy.ops.wm.read_factory_settings(use_empty=True)
makro = KATALOG['bedenler'][CINS]
bm = HumanService.create_human(mask_helpers=False, macro_detail_dict=json.loads(json.dumps(makro)))
olcek = HumanObjectProperties.get_value('scale_factor', entity_reference=bm) or 0.1
N = len(bm.data.vertices)
H0 = karisim(bm)
print('BEDEN', CINS, 'köşe', N, 'boy', H0[:, 2].max() - H0[:, 2].min())

# Şekil anahtarlarının taban ağı (yardımcılar dahil) farkları
FARK = {}
for ad, tanim in ANAHTARLAR:
    if isinstance(tanim, dict):
        m2 = json.loads(json.dumps(makro))
        for k, v in tanim.items():
            m2[k] = v
        makro_uygula(bm, m2)
        FARK[ad] = karisim(bm) - H0
        makro_uygula(bm, json.loads(json.dumps(makro)))
    else:
        FARK[ad] = hedef_farki(bm, tanim)
    print('ANAHTAR', ad, round(float(np.abs(FARK[ad]).max()), 4))
assert np.abs(karisim(bm) - H0).max() < 1e-5, 'makro geri dönmedi'
# Etnik köken anahtarları yalnızca baş ve boyunda (yüz hatları); gövdedeki küçük farklar atılır (dosya boyutu).
# Bölge yükseklikle seçilir (göz hizasının ~18 cm altından, yani çene altından yukarısı, yumuşak geçişli); yardımcılar (göz, diş, kirpik
# yuvaları) her zaman dahil: göz yuvası ile göz küresi aynı kaymayı alır.
_gi = {g.name: g.index for g in bm.vertex_groups}
_gz = np.mean([H0[v.index, 2] for v in bm.data.vertices if any(g.group == _gi['joint-l-eye'] for g in v.groups)])
_t = np.clip((H0[:, 2] - (_gz - 0.215)) / 0.04, 0, 1)
_bas = _t * _t * (3 - 2 * _t)
_bas[13380:] = 1
for _a in ('afrika', 'asya'):
    FARK[_a] = FARK[_a] * _bas[:, None]

# İskelet (MPFB oyun motoru iskeleti, taban ağına uydurulmuş) + göz kemikleri
rig = HumanService.add_builtin_rig(bm, 'game_engine')
vg = {g.name: g.index for g in bm.vertex_groups}
def grup_merkezi(ad):
    gi = vg[ad]
    ids = [v.index for v in bm.data.vertices if any(g.group == gi for g in v.groups)]
    return H0[ids].mean(0)
goz_merkez = {'l': grup_merkezi('joint-l-eye'), 'r': grup_merkezi('joint-r-eye')}
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')
eb = rig.data.edit_bones
for s in ('l', 'r'):
    b = eb.new('eye_' + s)
    c = Vector(goz_merkez[s]) - rig.location
    b.head = c
    b.tail = c + Vector((0, -0.03, 0))
    b.parent = eb['head']
    b.use_deform = True
bpy.ops.object.mode_set(mode='OBJECT')

# ---------------------------------------------------------------- varlıklar
ESIK = 1.5e-4   # bundan küçük köşe kaymaları sıfırlanır (seyrek şekil anahtarı, daha iyi sıkıştırma)
def esikle(d):
    d = d.copy(); d[np.linalg.norm(d, axis=1) < ESIK] = 0
    return d

def varlik_yukle(yol, tur, izin=None):
    o = HumanService.add_mhclo_asset(yol, bm, asset_type=tur, subdiv_levels=0, material_type='MAKESKIN')
    for m in list(o.modifiers):
        if m.type != 'ARMATURE':
            o.modifiers.remove(m)
    mh = Mhclo(); mh.load(yol)
    n = len(o.data.vertices)
    u = Uydur(mh, n, olcek)
    P0 = u(H0)
    koordinat_yaz(o, P0)
    anahtarlar = []
    for ad, _t in ANAHTARLAR:
        if izin is not None and ad not in izin:
            continue
        d = esikle(u(H0 + FARK[ad]) - P0)
        if np.abs(d).max() > 2e-4:
            anahtar_ekle(o, ad, P0 + d)
            anahtarlar.append(ad)
    o.data.materials.clear()
    return o, mh, anahtarlar, P0

def seyrelt(o, oran):
    """Şekil anahtarlı ağı seyreltir: anahtar farkları köşe özniteliğine taşınır (Decimate öznitelikleri ara değerler),
    anahtarlar silinir, Decimate uygulanır, farklar yeniden anahtar olur."""
    if not o.data.shape_keys:
        anahtar_ekle(o, '_bos', np.array([v.co[:] for v in o.data.vertices]))
    kb = o.data.shape_keys.key_blocks
    n = len(o.data.vertices)
    adlar = [k.name for k in kb[1:] if k.name != '_bos']
    b = np.empty(n * 3); kb[0].data.foreach_get('co', b); b = b.reshape(-1, 3)
    for k in kb[1:]:
        t = np.empty(n * 3); k.data.foreach_get('co', t)
        a = o.data.attributes.new('sk_' + k.name, 'FLOAT_VECTOR', 'POINT')
        a.data.foreach_set('vector', (t.reshape(-1, 3) - b).astype(np.float32).ravel())
    o.shape_key_clear()
    bpy.context.view_layer.objects.active = o
    m = o.modifiers.new('seyrelt', 'DECIMATE'); m.ratio = oran
    bpy.ops.object.modifier_move_to_index(modifier='seyrelt', index=0)
    bpy.ops.object.modifier_apply(modifier='seyrelt')
    n = len(o.data.vertices)
    P = np.empty(n * 3); o.data.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    for ad in adlar:
        a = o.data.attributes['sk_' + ad]; d = np.empty(n * 3); a.data.foreach_get('vector', d)
        anahtar_ekle(o, ad, P + d.reshape(-1, 3))
        o.data.attributes.remove(o.data.attributes['sk_' + ad])
    print('SEYRELT', o.name, n)

meta = {'cins': CINS, 'anahtarlar': [a for a, _ in ANAHTARLAR], 'beden': {}, 'varliklar': {}}

# Gözler (her göz kendi kemiğine bağlı, bakış için), diş ve dil, yuvalarını kaydıran bütün şekil anahtarlarını taşır
# (yaş ve etnik köken anahtarları yüzü birkaç santim değiştirebilir; dişler ağızda, gözler yuvasında kalmalı).
IZIN = {'goz': None, 'dis': None, 'dil': None}
ekler = {}
for ad, yol in KATALOG['govdeEk'].items():
    o, mh, ank, P0 = varlik_yukle(os.path.join(UDATA, yol), 'Eyes' if ad == 'goz' else ('Teeth' if ad == 'dis' else 'Tongue'), IZIN[ad])
    o.name = ad
    if ad == 'dis':
        seyrelt(o, 0.16)
    ekler[ad] = o
    print('EK', ad, len(o.data.vertices), ank)
goz = ekler['goz']
for g in list(goz.vertex_groups):
    goz.vertex_groups.remove(g)
gl, gr = goz.vertex_groups.new(name='eye_l'), goz.vertex_groups.new(name='eye_r')
PG = np.array([v.co[:] for v in goz.data.vertices])
for v in goz.data.vertices:
    (gl if PG[v.index, 0] > 0 else gr).add([v.index], 1.0, 'REPLACE')

# Beden köşe konumları ve normalleri (H0 ile; örtülme hesabı için)
_tmp = bpy.data.meshes.new("_tmp"); _tmp.vertices.add(N); _tmp.vertices.foreach_set("co", H0.astype(np.float32).ravel())
_tmp.loops.add(len(bm.data.loops)); _tmp.polygons.add(len(bm.data.polygons))
_lv = np.empty(len(bm.data.loops), dtype=np.int32); bm.data.loops.foreach_get("vertex_index", _lv); _tmp.loops.foreach_set("vertex_index", _lv)
_ls = np.empty(len(bm.data.polygons), dtype=np.int32); bm.data.polygons.foreach_get("loop_start", _ls); _tmp.polygons.foreach_set("loop_start", _ls)
_tmp.update(); _nn = np.empty(N * 3); _tmp.vertices.foreach_get("normal", _nn)
GOVDE_P = H0[:13380].copy(); GOVDE_N = _nn.reshape(-1, 3)[:13380].copy(); bpy.data.meshes.remove(_tmp)

# ---------------------------------------------------------------- yüz bölge maskeleri (köşe özniteliği)
# _maske: R = saç derisi (kazınmış saç / kel), G = sakal bölgesi (kirli sakal), B = dudak (ruj)
# _maske2: X = elmacık (allık), Y = üst göz kapağı (far)
def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def grup_agirlik(ad):
    if ad not in vg: return np.zeros(N)
    gi = vg[ad]; w = np.zeros(N)
    for v in bm.data.vertices:
        for g in v.groups:
            if g.group == gi: w[v.index] = g.weight
    return w
W_bas, W_kulak = grup_agirlik('head'), grup_agirlik('ears')
P = GOVDE_P; x, y, z = P[:, 0], P[:, 1], P[:, 2]
zE = (goz_merkez['l'][2] + goz_merkez['r'][2]) / 2
yc = float(np.mean(P[W_bas[:13380] > 0.9, 1]))          # başın ön-arka merkezi (Blender: -y ön)
# ağız merkezi: diş yuvası yardımcılarının ortası (yükseklik) ve o hizadaki en öndeki beden köşesi (derinlik)
_zm = (grup_merkezi('helper-upper-teeth')[2] + grup_merkezi('helper-lower-teeth')[2]) / 2
_on = np.where((np.abs(GOVDE_P[:, 0]) < 0.006) & (np.abs(GOVDE_P[:, 2] - _zm) < 0.006))[0]
agiz = np.array([0.0, float(GOVDE_P[_on, 1].min()) if len(_on) else grup_merkezi('joint-mouth')[1], _zm])
print('AĞIZ', agiz, 'göz', zE)
up = z - zE
arka = ss(-0.03, 0.05, y - yc)
sacci = ss(0, 0.015, up - (0.07 - 0.135 * arka)) * (W_bas[:13380] > 0.5) * (1 - np.clip(W_kulak[:13380] * 3, 0, 1))
on = 1 - ss(-0.01, 0.04, y - yc)
ust_sinir = -0.058 + 0.032 * ss(0.012, 0.04, np.abs(x))
sakal = ss(-0.17, -0.145, up) * (1 - ss(ust_sinir, ust_sinir + 0.012, up)) * on * (W_bas[:13380] + 0.3).clip(0, 1)
de = ((x - agiz[0]) / 0.028) ** 2 + ((z - agiz[2]) / 0.0125) ** 2
dudak = (1 - ss(0.55, 1.0, de)) * (y < agiz[1] + 0.012)
sakal = sakal * (1 - dudak)
el = np.minimum(((np.abs(x) - 0.043) / 0.024) ** 2 + ((up + 0.035) / 0.02) ** 2, 9)
allik = (1 - ss(0.3, 1.0, el)) * on
gx = goz_merkez['l'][0]
kapak = (1 - ss(0.4, 1.0, ((np.abs(x) - abs(gx)) / 0.02) ** 2 + ((up - 0.011) / 0.008) ** 2)) * on
MASKE = np.stack([sacci, sakal, dudak], 1).astype(np.float32)
MASKE2 = np.stack([allik, kapak], 1).astype(np.float32)
print('MASKE', [round(float(a), 1) for a in (sacci.sum(), sakal.sum(), dudak.sum(), allik.sum(), kapak.sum())])

# ---------------------------------------------------------------- kıyafetin örttüğü beden köşeleri
# Beden ağı yardımcılar silinmeden önceki normalleri: taban ağının ilk N_GOVDE köşesi gövdedir.
from mathutils.kdtree import KDTree
N_GOVDE = 13380
def ortulen(o, P0, mesafe=0.025, kenar=0.05):
    """Kıyafetin altında kalan beden köşeleri: en yakın kıyafet köşesi yakın ve dışarıda, kıyafetin açık kenarlarından
    (yaka, kol ağzı, etek ucu) uzak. Bunlar oyunda gizlenir (kıyafetin içinden beden çıkmasın)."""
    kt = KDTree(len(P0))
    for i, p in enumerate(P0):
        kt.insert(p, i)
    kt.balance()
    # açık kenar köşeleri
    say = {}
    for p in o.data.polygons:
        vs = list(p.vertices)
        for a, b in zip(vs, vs[1:] + vs[:1]):
            k = (min(a, b), max(a, b)); say[k] = say.get(k, 0) + 1
    kenarlar = {i for k, c in say.items() if c == 1 for i in k}
    kk = KDTree(max(1, len(kenarlar)))
    for j, i in enumerate(kenarlar):
        kk.insert(P0[i], j)
    kk.balance()
    out = set()
    for i in range(N_GOVDE):
        v = Vector(GOVDE_P[i])
        c, ci, d = kt.find(v)
        if d > mesafe:
            continue
        if (c - v).dot(Vector(GOVDE_N[i])) < -0.004:
            continue
        if kenarlar and kk.find(v)[2] < kenar:
            continue
        out.add(i)
    return out

# ---------------------------------------------------------------- katalog varlıkları
for v in KATALOG['varliklar']:
    if CINS not in v['cins'] or (SADECE and v['id'] not in SADECE):
        continue
    yol = os.path.join(UDATA, v['mhclo'])
    tur = {'sac': 'Hair', 'kas': 'Eyebrows', 'kirpik': 'Eyelashes'}.get(v['tur'], 'Clothes')
    # kıyafet ve ayakkabı yalnızca beden şekli anahtarlarını taşır (etnik köken anahtarları bedende çok küçük fark yaratır)
    izin = [a for a, _ in BEDEN if a not in ('afrika', 'asya')] if v['tur'] in ('ust', 'set', 'elbise', 'alt', 'ayakkabi') else None
    try:
        o, mh, ank, P0 = varlik_yukle(yol, tur, izin)
    except Exception as e:
        print('HATA', v['id'], e)
        continue
    o.name = v['id']
    sil = silinenler(yol)
    if v['tur'] in ('ust', 'set', 'elbise', 'alt', 'ayakkabi'):
        sil = sorted(set(sil) | ortulen(o, P0))
    sinir = {'ayakkabi': 2000, 'gozluk': 1500, 'sapka': 1500, 'sakal': 1600}.get(v['tur'], 3800)
    if len(o.data.vertices) > sinir:
        seyrelt(o, sinir / len(o.data.vertices))
    zdepth = getattr(mh, 'zdepth', 50) or 50
    dosya = os.path.join(OUT, CINS, v['id'] + '.glb')
    secili_disa_aktar([rig, o], dosya)
    meta['varliklar'][v['id']] = {
        'tur': v['tur'], 'mhclo': v['mhclo'], 'kose': len(o.data.vertices), 'ucgen': sum(len(p.vertices) - 2 for p in o.data.polygons),
        'anahtarlar': ank, 'sil': sil, 'zdepth': zdepth,
        'altY': float(P0[:, 2].min()), 'ustY': float(P0[:, 2].max()),
    }
    print('VARLIK', v['id'], len(o.data.vertices), len(ank), 'anahtar', len(meta['varliklar'][v['id']]['sil']), 'silinen')
    bpy.data.objects.remove(o)

# önceki meta ile birleştir (yalnızca bazı varlıklar yeniden üretildiyse)
# ---------------------------------------------------------------- beden ağı: anahtarlar, yardımcıların silinmesi
bm.shape_key_clear()
koordinat_yaz(bm, H0)
for ad, _t in ANAHTARLAR:
    anahtar_ekle(bm, ad, H0 + esikle(FARK[ad]))
for m in list(bm.modifiers):
    if m.type != 'ARMATURE':
        bm.modifiers.remove(m)
# özgün köşe numarası (kıyafetin örttüğü beden üçgenlerini oyunda gizlemek için)
at = bm.data.attributes.new('_mhv', 'FLOAT', 'POINT')
at.data.foreach_set('value', np.arange(N, dtype=np.float32))
M1 = np.zeros((N, 3), np.float32); M1[:13380] = MASKE
M2 = np.zeros((N, 2), np.float32); M2[:13380] = MASKE2
bm.data.attributes.new('_maske', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', M1.ravel())
bm.data.attributes.new('_maske2', 'FLOAT2', 'POINT').data.foreach_set('vector', M2.ravel())
govde_g = vg['body']
sil = [v.index for v in bm.data.vertices if not any(g.group == govde_g for g in v.groups)]
mesh = bm.data
bmo = bmesh.new(); bmo.from_mesh(mesh)
bmo.verts.ensure_lookup_table()
bmesh.ops.delete(bmo, geom=[bmo.verts[i] for i in sil], context='VERTS')
bmo.to_mesh(mesh); bmo.free()
kemikler = {b.name for b in rig.data.bones}
for g in list(bm.vertex_groups):
    if g.name not in kemikler:
        bm.vertex_groups.remove(g)
mesh.materials.clear()
bm.name = 'beden'
print('BEDEN AĞI', len(mesh.vertices), 'köşe', len(mesh.polygons), 'yüz')

# iskelet ve kemik bilgisi
rig.name = 'iskelet'
meta['beden'] = {
    'kose': len(mesh.vertices), 'ucgen': sum(len(p.vertices) - 2 for p in mesh.polygons),
    'boy': float(H0[:, 2].max() - H0[:, 2].min()), 'gozMerkez': {k: [float(x) for x in v] for k, v in goz_merkez.items()},
    'kemikler': [b.name for b in rig.data.bones],
    'ekler': {ad: {'kose': len(o.data.vertices)} for ad, o in ekler.items()},
}
secili_disa_aktar([rig, bm] + list(ekler.values()), os.path.join(OUT, CINS, 'govde.glb'))
for o in ekler.values():
    bpy.data.objects.remove(o)

mdos = os.path.join(OUT, CINS, 'meta.json')
if SADECE and os.path.exists(mdos):
    eski = json.load(open(mdos))
    eski['varliklar'].update(meta['varliklar'])
    eski['beden'] = meta['beden']; eski['anahtarlar'] = meta['anahtarlar']
    meta = eski
json.dump(meta, open(mdos, 'w'), ensure_ascii=False, indent=1)
print('BİTTİ', CINS)
