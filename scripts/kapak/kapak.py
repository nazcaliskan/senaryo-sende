# Hikâye kapakları (Blender Cycles, başsız). Tarif: scripts/kapak/hazirla.mjs çıktısı (<çıkış>/<id>.json): kapaktaki
# karakterler oyundaki 3D eşlemenin aynısıdır (aynı ağlar, şekil anahtarları, dokular, renkler); burada yalnızca duruş
# (kemik döndürme + iki kemikli analitik IK), ışık, kamera, mekân (Poly Haven CC0 HDRI ve küçük sahne öğeleri), sis,
# alan derinliği ve renk derecelendirmesi eklenir. Başlık görsele gömülmez: oyun HTML'de üzerine yazar.
#
#   blender -b --python scripts/kapak/kapak.py -- <tarif.json> <dikey|genis> <çıktı.png> [ölçek=1] [örnek=0]
#
# Görünüm: dikey 1000x1500 (2:3, menü kartı), genis 1600x900 (16:9, son.py 1920x1080'e büyütür). ölçek < 1 hızlı önizleme.
# Geliştirme için ortam değişkenleri: KAPAK_HDRI (HDRI klasörü), KAPAK_KAM (kamera JSON'u, plandakinin yerine),
# KAPAK_GIZLE (adında geçen ağları gizle), KAPAK_ISIK (yalnızca bu numaralı ışıklar), KAPAK_HAM (compositor yok),
# KAPAK_ALTBOL (alt bölme uygulanacak parça türleri), KAPAK_AZAMI_ORNEK, KAPAK_BLEND (.blend kaydet), KAPAK_DEBUG.
import bpy, sys, os, json, math, random
from mathutils import Vector, Matrix, Quaternion, Euler

ARG = sys.argv[sys.argv.index('--') + 1:]
TARIF = json.load(open(ARG[0]))
GORUNUM = ARG[1]
CIKTI = ARG[2]
OLCEK = float(ARG[3]) if len(ARG) > 3 else 1.0
ORNEK = int(ARG[4]) if len(ARG) > 4 and int(ARG[4]) > 0 else None
if ORNEK: ORNEK = min(ORNEK, int(os.environ.get('KAPAK_AZAMI_ORNEK', 32)))   # OIDN ile 32 örnek yeter (CPU süresi)
HDRI = os.environ.get('KAPAK_HDRI', os.path.join(os.path.dirname(ARG[0]), '..', 'hdri'))
SAHNE = TARIF.get('sahne', {})
KAM = json.loads(os.environ['KAPAK_KAM']) if os.environ.get('KAPAK_KAM') else (TARIF.get('kamera') or {}).get(GORUNUM, {})
R = random.Random(TARIF['id'])

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
up = lambda: bpy.context.view_layer.update()
def bellek(ad):
    if os.environ.get('KAPAK_DEBUG'):
        import resource; print('BELLEK', ad, resource.getrusage(resource.RUSAGE_SELF).ru_maxrss // 1024, 'MB', flush=True)

# ---------------------------------------------------------------- yardımcı: düğüm ağacı
class Agac:
    def __init__(self, mat):
        mat.use_nodes = True
        self.n = mat.node_tree.nodes; self.l = mat.node_tree.links
        self.n.clear()
        self.out = self.n.new('ShaderNodeOutputMaterial')
    def __call__(self, tur, **kw):
        d = self.n.new(tur)
        for k, v in kw.items():
            if k.startswith('i_'):
                d.inputs[k[2:].replace('_', ' ')].default_value = v
            else:
                setattr(d, k, v)
        return d
    def bag(self, a, b):
        self.l.new(a, b)

def resim(yol, renk=True):
    im = bpy.data.images.load(yol, check_existing=True)
    # renk ve alfa ayrı kanallar: düz (straight) alfa ön-çarpımdan geri açılınca düşük alfalı kenarlarda renk patlar
    # (saç uçlarında ve kirpiklerde beyaz parlama); kanal paketli okununca renk olduğu gibi kalır
    im.alpha_mode = 'CHANNEL_PACKED'
    if not renk:
        im.colorspace_settings.name = 'Non-Color'
    return im

def rgb(t, c, ad=''):
    d = t('ShaderNodeRGB'); d.outputs[0].default_value = (c[0], c[1], c[2], 1); return d

def mixc(t, a, b, fac, tur='MIX'):
    m = t('ShaderNodeMix', data_type='RGBA', blend_type=tur)
    t.bag(fac, m.inputs[0]) if not isinstance(fac, (int, float)) else None
    if isinstance(fac, (int, float)): m.inputs[0].default_value = fac
    t.bag(a, m.inputs[6]) if not isinstance(a, tuple) else None
    if isinstance(a, tuple): m.inputs[6].default_value = (*a, 1)
    t.bag(b, m.inputs[7]) if not isinstance(b, tuple) else None
    if isinstance(b, tuple): m.inputs[7].default_value = (*b, 1)
    return m.outputs[2]

def matf(t, op, a, b=None, c=None, clamp=False):
    m = t('ShaderNodeMath', operation=op, use_clamp=clamp)
    for i, x in enumerate((a, b, c)):
        if x is None: continue
        if isinstance(x, (int, float)): m.inputs[i].default_value = x
        else: t.bag(x, m.inputs[i])
    return m.outputs[0]

# ---------------------------------------------------------------- malzemeler (oyundaki malzeme.js'in Cycles karşılığı)
def deri_malzeme(kisi):
    d = kisi['deri']; k = kisi.get('katman', {})
    mat = bpy.data.materials.new('deri_' + kisi['k']); t = Agac(mat)
    tex = t('ShaderNodeTexImage', image=resim(d['doku']))
    uv0 = t('ShaderNodeUVMap', uv_map='UVMap')
    t.bag(uv0.outputs[0], tex.inputs[0])
    carpan = rgb(t, d['carpan'])
    renk = mixc(t, tex.outputs[0], carpan.outputs[0], 1.0, 'MULTIPLY')
    # deri üstü katmanlar: köşe maskesi (R saç derisi, G sakal, B dudak, A allık), ikinci UV x = üst göz kapağı
    ca = t('ShaderNodeVertexColor', layer_name='Color')
    sep = t('ShaderNodeSeparateColor'); t.bag(ca.outputs[0], sep.inputs[0])
    uv1 = t('ShaderNodeUVMap', uv_map='UVMap.001'); sepuv = t('ShaderNodeSeparateXYZ'); t.bag(uv1.outputs[0], sepuv.inputs[0])
    # taneli gürültü (oyundaki gibi UV ızgarasından)
    vm = t('ShaderNodeVectorMath', operation='MULTIPLY'); vm.inputs[1].default_value = (2600, 2600, 2600); t.bag(uv0.outputs[0], vm.inputs[0])
    fl = t('ShaderNodeVectorMath', operation='FLOOR'); t.bag(vm.outputs[0], fl.inputs[0])
    wn = t('ShaderNodeTexWhiteNoise', noise_dimensions='3D'); t.bag(fl.outputs[0], wn.inputs[0])
    tane = wn.outputs[0]
    sd = k.get('sacDerisi')
    if sd and sd[1] >= 1.5:   # kel: dokudaki saç dibi tene döner
        renk = mixc(t, renk, tuple(d['ten']), matf(t, 'MULTIPLY', sep.outputs[0], 0.85))
    elif sd and sd[1] >= 0.5:  # kazınmış saç
        f = matf(t, 'MULTIPLY', sep.outputs[0], matf(t, 'MULTIPLY_ADD', tane, 0.45, 0.55))
        renk = mixc(t, renk, tuple(sd[0]), matf(t, 'MULTIPLY', f, 0.8))
    sk = k.get('sakal')
    if sk:
        st = matf(t, 'MULTIPLY', sep.outputs[1], sk[1])
        st = matf(t, 'MULTIPLY', st, matf(t, 'MULTIPLY_ADD', matf(t, 'GREATER_THAN', tane, 0.55), 0.65, 0.35))
        m = t('ShaderNodeMix', data_type='RGBA'); t.bag(matf(t, 'MINIMUM', st, 0.8), m.inputs[0]); t.bag(renk, m.inputs[6])
        # deri * 0.45 + sakal * 0.35
        k45 = mixc(t, renk, (0.45, 0.45, 0.45), 1.0, 'MULTIPLY'); kk = mixc(t, k45, tuple(x * 0.35 for x in sk[0]), 1.0, 'ADD')
        t.bag(kk, m.inputs[7]); renk = m.outputs[2]
    for ad, kanal in (('ruj', sep.outputs[2]), ('allik', ca.outputs[1]), ('far', sepuv.outputs[0])):
        if ad in k and k[ad][1] > 0:
            renk = mixc(t, renk, tuple(k[ad][0]), matf(t, 'MULTIPLY', kanal, k[ad][1] * (1.0 if ad != 'allik' else 0.8)))
    b = t('ShaderNodeBsdfPrincipled')
    t.bag(renk, b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.47 - 0.05 * (1 - d.get('yasli', 0))
    b.inputs['Subsurface Weight'].default_value = 0.55
    b.inputs['Subsurface Radius'].default_value = (1.0, 0.38, 0.22)
    b.inputs['Subsurface Scale'].default_value = 0.006
    b.subsurface_method = 'RANDOM_WALK_SKIN'
    b.inputs['Specular IOR Level'].default_value = 0.5
    # kabartma: renk dokusunun parlaklığından gözenek ve kırışıklık
    bw = t('ShaderNodeRGBToBW'); t.bag(tex.outputs[0], bw.inputs[0])
    bump = t('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.18 + 0.2 * d.get('yasli', 0); bump.inputs['Distance'].default_value = 0.0015
    t.bag(bw.outputs[0], bump.inputs['Height'])
    # gözenek: nesne uzayında çok ince gürültü (yakın çekimde deri dokusu), ayrıca pürüzlülükte hafif dalgalanma
    tc = t('ShaderNodeTexCoord')
    nz = t('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 900; nz.inputs['Detail'].default_value = 2; nz.inputs['Roughness'].default_value = 0.6
    t.bag(tc.outputs['Object'], nz.inputs['Vector'])
    bump2 = t('ShaderNodeBump'); bump2.inputs['Strength'].default_value = 0.12; bump2.inputs['Distance'].default_value = 0.0004
    t.bag(nz.outputs[0], bump2.inputs['Height']); t.bag(bump.outputs[0], bump2.inputs['Normal'])
    t.bag(bump2.outputs[0], b.inputs['Normal'])
    rr = t('ShaderNodeMapRange'); rr.inputs['To Min'].default_value = 0.38; rr.inputs['To Max'].default_value = 0.55
    nz2 = t('ShaderNodeTexNoise'); nz2.inputs['Scale'].default_value = 60; t.bag(tc.outputs['Object'], nz2.inputs['Vector'])
    t.bag(nz2.outputs[0], rr.inputs['Value']); t.bag(rr.outputs[0], b.inputs['Roughness'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat

def goz_malzeme(kisi):
    mat = bpy.data.materials.new('goz'); t = Agac(mat)
    tex = t('ShaderNodeTexImage', image=resim(kisi['goz']))
    b = t('ShaderNodeBsdfPrincipled'); t.bag(tex.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.18; b.inputs['Specular IOR Level'].default_value = 0.35
    # kornea: dokunun saydam kısmı ince, hafif yansıtan bir kabuk (ıslaklık ve küçük ışık noktası; kenarda parlamasın)
    cam = t('ShaderNodeBsdfGlossy', distribution='GGX'); cam.inputs['Roughness'].default_value = 0.04
    tr = t('ShaderNodeBsdfTransparent')
    km = t('ShaderNodeMixShader'); km.inputs[0].default_value = 0.06; t.bag(tr.outputs[0], km.inputs[1]); t.bag(cam.outputs[0], km.inputs[2])
    a = matf(t, 'GREATER_THAN', tex.outputs[1], 0.5)
    m = t('ShaderNodeMixShader'); t.bag(a, m.inputs[0]); t.bag(km.outputs[0], m.inputs[1]); t.bag(b.outputs[0], m.inputs[2])
    t.bag(m.outputs[0], t.out.inputs[0])
    return mat

def duz_malzeme(ad, renk, puruz=0.4, sss=0.0):
    mat = bpy.data.materials.new(ad); t = Agac(mat)
    b = t('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*renk, 1); b.inputs['Roughness'].default_value = puruz
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Scale'].default_value = 0.003
    t.bag(b.outputs[0], t.out.inputs[0]); return mat

def kil_malzeme(p):
    """Kaş ve kirpik: ince kartlar kenardan bakınca Fresnel parlaması yapmasın diye yalnızca yaygın + saydam."""
    mat = bpy.data.materials.new(p['id']); t = Agac(mat)
    tex = t('ShaderNodeTexImage', image=resim(p['doku']))
    renk = mixc(t, mixc(t, tex.outputs[0], (2, 2, 2), 1.0, 'MULTIPLY'), tuple(p['renk']), 1.0, 'MULTIPLY')
    d = t('ShaderNodeBsdfDiffuse'); t.bag(renk, d.inputs['Color'])
    tr = t('ShaderNodeBsdfTransparent'); m = t('ShaderNodeMixShader')
    t.bag(tex.outputs[1], m.inputs[0]); t.bag(tr.outputs[0], m.inputs[1]); t.bag(d.outputs[0], m.inputs[2]); t.bag(m.outputs[0], t.out.inputs[0])
    return mat

def parca_malzeme(p):
    if p['tur'] in ('kas', 'kirpik') and p.get('doku'): return kil_malzeme(p)
    mat = bpy.data.materials.new(p['id']); t = Agac(mat)
    b = t('ShaderNodeBsdfPrincipled')
    tex = None
    if p.get('doku'):
        tex = t('ShaderNodeTexImage', image=resim(p['doku']))
        uv = t('ShaderNodeUVMap', uv_map='UVMap'); t.bag(uv.outputs[0], tex.inputs[0])
    tur = p['tur']
    if p['mod'] == 'tint' and tex:
        ana = rgb(t, p['renk']).outputs[0]
        if p.get('altZ') is not None:
            uv1 = t('ShaderNodeUVMap', uv_map='UVMap.001'); s = t('ShaderNodeSeparateXYZ'); t.bag(uv1.outputs[0], s.inputs[0])
            mr = t('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); mr.inputs['From Min'].default_value = p['altZ'] - 0.012; mr.inputs['From Max'].default_value = p['altZ'] + 0.012
            t.bag(s.outputs[0], mr.inputs['Value'])
            ana = mixc(t, tuple(p['alt']), ana, mr.outputs[0])
        if p.get('maske'):
            mk = t('ShaderNodeTexImage', image=resim(p['maske'], False)); t.bag(uv.outputs[0], mk.inputs[0])
            sm = t('ShaderNodeSeparateColor'); t.bag(mk.outputs[0], sm.inputs[0])
            ana = mixc(t, ana, tuple(p['ic']), sm.outputs[0]); ana = mixc(t, ana, tuple(p['vurgu']), sm.outputs[1])
        iki = mixc(t, tex.outputs[0], (2, 2, 2), 1.0, 'MULTIPLY')
        renk = mixc(t, iki, ana, 1.0, 'MULTIPLY')
        t.bag(renk, b.inputs['Base Color'])
    elif tex:
        t.bag(tex.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = p.get('puruz') or 0.6
    b.inputs['Metallic'].default_value = p.get('metal') or 0
    if tur in ('sac', 'sakal'):
        # saç: ölçülü, saç renginde parlama; ince kart kenarlarında Fresnel parlaması olmasın diye yansıma düşük
        b.inputs['Roughness'].default_value = 0.5
        b.inputs['Specular IOR Level'].default_value = 0.18
        b.inputs['Specular Tint'].default_value = (*[min(1, 0.3 + x * 3) for x in p['renk']], 1)
    elif tur in ('kas', 'kirpik'):
        b.inputs['Roughness'].default_value = 0.7; b.inputs['Specular IOR Level'].default_value = 0.15
    elif tur in ('ust', 'alt', 'set', 'elbise'):
        b.inputs['Sheen Weight'].default_value = 0.35; b.inputs['Sheen Roughness'].default_value = 0.5
        b.inputs['Specular IOR Level'].default_value = 0.35
    if p.get('alfa') and tex:
        if tur in ('sac', 'kas', 'kirpik', 'sakal'):
            # alfa kenarı yumuşatma: alfanın gücü ince kartlarda hafif artırılır
            t.bag(matf(t, 'POWER', tex.outputs[1], 0.8), b.inputs['Alpha'])
        else:
            t.bag(tex.outputs[1], b.inputs['Alpha'])
    if tur == 'gozluk':
        # gözlük: oyunda tek yüzlü çizilir (camın arka yüzü görünmez); Cycles'ta da arka yüzler saydam
        gm = t('ShaderNodeNewGeometry'); tr = t('ShaderNodeBsdfTransparent'); mx = t('ShaderNodeMixShader')
        t.bag(gm.outputs['Backfacing'], mx.inputs[0]); t.bag(b.outputs[0], mx.inputs[1]); t.bag(tr.outputs[0], mx.inputs[2])
        t.bag(mx.outputs[0], t.out.inputs[0])
        return mat
    if p.get('normal') and tur not in ('sac', 'sakal') and not os.environ.get('KAPAK_NORMALSIZ'):
        nt = t('ShaderNodeTexImage', image=resim(p['normal'], False)); t.bag(uv.outputs[0], nt.inputs[0])
        nm = t('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 0.8; t.bag(nt.outputs[0], nm.inputs['Color']); t.bag(nm.outputs[0], b.inputs['Normal'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat

def gozluk_cami(o, kisi):
    """Gözlük camı: çerçevenin içinde, göz önündeki yüzler ayrı (saydam, hafif yansıtan) malzeme alır. Oyunda cam yüzleri
    arkadan görülmez; kapakta gözler camın ardında net görünsün diye cam saydam çizilir."""
    import numpy as np
    P = np.array([v.co[:] for v in o.data.vertices])
    if not len(P): return
    cam = bpy.data.materials.new('gozluk_cami'); t = Agac(cam)
    g = t('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = 0.04
    tr = t('ShaderNodeBsdfTransparent'); tr.inputs['Color'].default_value = (0.95, 0.95, 0.97, 1)
    m = t('ShaderNodeMixShader'); m.inputs[0].default_value = 0.07; t.bag(tr.outputs[0], m.inputs[1]); t.bag(g.outputs[0], m.inputs[2]); t.bag(m.outputs[0], t.out.inputs[0])
    o.data.materials.append(cam)
    sec = np.zeros(len(P), bool)
    for s_ in (1, -1):
        yan = P[:, 0] * s_ > 0.004
        if yan.sum() < 8: continue
        ex = np.median(P[yan, 0]); ez = np.median(P[yan, 2])
        d = np.hypot(P[:, 0] - ex, P[:, 2] - ez)
        R = np.percentile(d[yan], 92)
        sec |= yan & (d < 0.8 * R)
    for poly in o.data.polygons:
        if all(sec[i] for i in poly.vertices): poly.material_index = 1

# ---------------------------------------------------------------- karakter kurulumu
def kisi_kur(kisi):
    once = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=kisi['glb'])
    yeni = [o for o in bpy.data.objects if o not in once]
    rig = next(o for o in yeni if o.type == 'ARMATURE')
    rig.name = 'rig_' + kisi['k']
    meshler = []
    for o in yeni:
        if o.type == 'MESH' and o.parent is None and o.name.startswith('Icosphere'):
            bpy.data.objects.remove(o); continue
        if o.type != 'MESH': continue
        o.name = kisi['k'] + '_' + o.name
        if any(g and g in o.name for g in os.environ.get('KAPAK_GIZLE', '').split(',')):
            o.hide_render = True
        meshler.append(o)
        if o.data.shape_keys:
            kb = o.data.shape_keys.key_blocks
            for a, v in kisi['morf'].items():
                if a in kb: kb[a].value = v
    # malzemeler
    parca = {p['id']: p for p in kisi['parcalar']}
    for o in meshler:
        ad = o.name[len(kisi['k']) + 1:]
        o.data.materials.clear()
        if ad == 'beden': m = deri_malzeme(kisi)
        elif ad == 'goz': m = goz_malzeme(kisi)
        elif ad == 'dis': m = duz_malzeme('dis', (0.62, 0.56, 0.45), 0.35, 0.3)
        elif ad == 'dil': m = duz_malzeme('dil', (0.4, 0.09, 0.1), 0.4, 0.4)
        elif ad in parca: m = parca_malzeme(parca[ad])
        else: continue
        o.data.materials.append(m)
        tur = parca[ad]['tur'] if ad in parca else ad
        if tur == 'gozluk': gozluk_cami(o, kisi)
        for poly in o.data.polygons: poly.use_smooth = True
        # özel normaller alt bölmeyle birlikte çok bellek ister (karakter başına GB'larca): silinir, yumuşak gölgeleme yeter
        if 'custom_normal' in o.data.attributes: o.data.attributes.remove(o.data.attributes['custom_normal'])
        # pürüzsüz yüzey: beden ve kıyafette bir kademe bölme (kartlarda değil)
        if tur in os.environ.get('KAPAK_ALTBOL', 'ust,alt,set,elbise,ayakkabi,sapka').split(','):   # beden alt bölmesi karakter başına GB'larca bellek ister
            s = o.modifiers.new('yumusat', 'SUBSURF'); s.levels = 0; s.render_levels = 1
        if ad == 'goz':
            o.visible_shadow = False
    rig.scale = (kisi['olcek'],) * 3
    kisi['_rig'] = rig; kisi['_mesh'] = meshler
    bellek('kur ' + kisi['k'])
    return rig

# ---------------------------------------------------------------- duruş
def pb(rig, ad): return rig.pose.bones[ad]
def bas_noktasi(rig, ad): return rig.matrix_world @ pb(rig, ad).head
def uc_noktasi(rig, ad): return rig.matrix_world @ pb(rig, ad).tail

def dondur(rig, ad, q):
    """Kemiği dünya uzayındaki q dönüşüyle kendi başı etrafında döndürür (çocuklar izler)."""
    b = pb(rig, ad)
    Mw = rig.matrix_world
    inv = Mw.inverted()
    qa = (inv.to_quaternion() @ q @ Mw.to_quaternion())
    M = b.matrix.copy(); h = M.to_translation()
    b.matrix = Matrix.Translation(h) @ qa.to_matrix().to_4x4() @ Matrix.Translation(-h) @ M
    up()

def eksen_don(rig, ad, eksen, derece):
    if derece: dondur(rig, ad, Quaternion(Vector(eksen).normalized(), math.radians(derece)))

def yonelt(rig, ad, hedef_yon, cocuk=None):
    """Kemiği (baş -> uç ya da baş -> çocuğun başı) verilen dünya yönüne çevirir."""
    a = bas_noktasi(rig, ad); b = bas_noktasi(rig, cocuk) if cocuk else uc_noktasi(rig, ad)
    q = (b - a).rotation_difference(Vector(hedef_yon))
    dondur(rig, ad, q)

def govde_cercevesi(rig):
    """Karakterin yön vektörleri (dünya): ön (yüzün baktığı), sol (karakterin solu), yukarı."""
    q = rig.matrix_world.to_quaternion()
    return q @ Vector((0, -1, 0)), q @ Vector((1, 0, 0)), Vector((0, 0, 1))

def iki_kemik_ik(rig, s, hedef, kutup):
    """Kol: omuz-dirsek-bilek. Bilek hedefe gider, dirsek kutup yönüne bakar (analitik, FK dönüşleriyle)."""
    ust, alt, el = 'upperarm_' + s, 'lowerarm_' + s, 'hand_' + s
    S = bas_noktasi(rig, ust); E = bas_noktasi(rig, alt); W = bas_noktasi(rig, el)
    l1 = (E - S).length; l2 = (W - E).length
    T = Vector(hedef); d = T - S; L = min(d.length, (l1 + l2) * 0.999); dn = d.normalized()
    P = Vector(kutup) - S
    pn = (P - dn * P.dot(dn)).normalized()
    a = math.acos(max(-1, min(1, (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L))))
    E2 = S + (dn * math.cos(a) + pn * math.sin(a)) * l1
    dondur(rig, ust, (E - S).rotation_difference(E2 - S))
    # dirsek düzlemini tam oturt: üst kolun kendi ekseni etrafında, alt kol hedef tarafına
    E = bas_noktasi(rig, alt); W = bas_noktasi(rig, el)
    dondur(rig, alt, (W - E).rotation_difference(S + dn * L - E))
    if os.environ.get('KAPAK_DEBUG'):
        print('IK', rig.name, s, 'hedef', tuple(round(x, 3) for x in T), 'bilek', tuple(round(x, 3) for x in bas_noktasi(rig, el)), 'dirsek', tuple(round(x, 3) for x in bas_noktasi(rig, alt)), 'omuz', tuple(round(x, 3) for x in S))

def kol_burul(rig, s, derece):
    """Ön kolu kendi ekseni etrafında burar (avuç yönü)."""
    a = bas_noktasi(rig, 'lowerarm_' + s); b = bas_noktasi(rig, 'hand_' + s)
    eksen_don(rig, 'lowerarm_' + s, b - a, derece)

def parmaklar(rig, s, kivrim, bas=0.3):
    """Parmakları avuca doğru kıvırır (derece, eklem başına)."""
    def P(n): return bas_noktasi(rig, n + '_' + s)
    for f, ek in (('index', -0.1), ('middle', 0), ('ring', 0.08), ('pinky', 0.18)):
        for n, c in (('01', 0.7), ('02', 1.0), ('03', 0.7)):
            ad = f + '_' + n + '_' + s
            if ad not in rig.pose.bones: continue
            boy = (P('middle_02') - P('middle_01')).normalized(); en = (P('index_01') - P('pinky_01')).normalized()
            avuc = boy.cross(en).normalized() * (1 if s == 'l' else -1)
            yon = (uc_noktasi(rig, ad) - bas_noktasi(rig, ad)).normalized()
            eksen = yon.cross(avuc).normalized()
            eksen_don(rig, ad, eksen, (kivrim * (1 + ek)) * c)
    for n, c in (('01', 0.4), ('02', 0.6), ('03', 0.5)):
        ad = 'thumb_' + n + '_' + s
        if ad not in rig.pose.bones: continue
        boy = (P('middle_02') - P('middle_01')).normalized(); en = (P('index_01') - P('pinky_01')).normalized()
        avuc = boy.cross(en).normalized() * (1 if s == 'l' else -1)
        yon = (uc_noktasi(rig, ad) - bas_noktasi(rig, ad)).normalized()
        eksen_don(rig, ad, yon.cross(avuc).normalized(), bas * 100 * c)

def sinirli_hedef(rig, hedef):
    """Bakış hedefini gövdeye göre doğal sınırlara çeker: sağa-sola en çok 60°, yukarı 22°, aşağı 32°."""
    ileri, sol, yuk = govde_cercevesi(rig)
    g = (bas_noktasi(rig, 'eye_l') + bas_noktasi(rig, 'eye_r')) / 2
    d = Vector(hedef) - g; L = d.length
    yaw = math.atan2(d.dot(sol), d.dot(ileri)); yat = math.hypot(d.dot(sol), d.dot(ileri))
    pit = math.atan2(d.dot(yuk), yat)
    yaw = max(-math.radians(60), min(math.radians(60), yaw)); pit = max(-math.radians(32), min(math.radians(22), pit))
    y = (ileri * math.cos(yaw) + sol * math.sin(yaw)) * math.cos(pit) + yuk * math.sin(pit)
    return g + y * max(L, 0.5)

def bak(rig, hedef, guc=1.0, gozler=True):
    """Boyun, baş ve gözler hedefe döner (boyun %35, baş %65 payla)."""
    hedef = sinirli_hedef(rig, hedef)
    ileri, sol, yuk = govde_cercevesi(rig)
    for ad, pay in (('neck_01', 0.35 * guc), ('head', 0.65 / (1 - 0.35 * guc) * guc if guc < 1 else 1.0)):
        g = (bas_noktasi(rig, 'eye_l') + bas_noktasi(rig, 'eye_r')) / 2
        simdi = _bas_ileri(rig)
        ist = (Vector(hedef) - g).normalized()
        q = simdi.rotation_difference(ist)
        q = Quaternion().slerp(q, min(1, pay))
        dondur(rig, ad, q)
    if gozler:
        for s in ('l', 'r'):
            g = bas_noktasi(rig, 'eye_' + s)
            simdi = _kemik_ileri(rig, 'eye_' + s)
            ist = (Vector(hedef) - g).normalized()
            dondur(rig, 'eye_' + s, simdi.rotation_difference(ist))

def _kemik_ileri(rig, ad):
    """Kemiğin şimdiki dünya dönüşüyle dinlenmedeki 'ön' (-Y) yönü."""
    b = pb(rig, ad)
    d = (b.matrix @ b.bone.matrix_local.inverted()).to_quaternion()
    return rig.matrix_world.to_quaternion() @ d @ Vector((0, -1, 0))
_bas_ileri = lambda rig: _kemik_ileri(rig, 'head')

def poz_uygula(kisi, kam_konum):
    rig = kisi['_rig']; poz = kisi.get('poz', 'serbest'); ayar = kisi.get('ayar', {})
    ileri, sol, yuk = govde_cercevesi(rig)
    # gövde: kalça/omurga eğimi ve dönüşü (derece): [öne eğilme, dönme (sola +), yana yatma]
    g = ayar.get('govde', [0, 0, 0])
    if any(g):
        for ad, pay in (('spine_01', 0.3), ('spine_02', 0.35), ('spine_03', 0.35)):
            eksen_don(rig, ad, sol, g[0] * pay); eksen_don(rig, ad, yuk, g[1] * pay); eksen_don(rig, ad, ileri, g[2] * pay)
    # bacaklar: hafif kontrapost
    agirlik = ayar.get('agirlik', 1)
    eksen_don(rig, 'thigh_l', ileri, 2.5 * agirlik); eksen_don(rig, 'thigh_r', ileri, 2.5 * agirlik)
    if agirlik:
        tsr = 'calf_' + ('r' if agirlik > 0 else 'l')
        eksen_don(rig, 'thigh_' + ('r' if agirlik > 0 else 'l'), sol, -4); eksen_don(rig, tsr, sol, 9)
        eksen_don(rig, 'pelvis', ileri, -1.8 * agirlik)
    ileri, sol, yuk = govde_cercevesi(rig)
    pel = bas_noktasi(rig, 'pelvis'); gog = bas_noktasi(rig, 'spine_03'); bas_ = bas_noktasi(rig, 'head')
    oz = rig.scale[0]
    def nok(baz, x, y, z):   # karakter çerçevesinde (sağ-sol: +x karakterin solu, y: öne, z: yukarı) metre
        return baz + sol * x * oz + ileri * y * oz + yuk * z * oz
    kollar = {}
    for s, sg in (('l', 1), ('r', -1)):
        k = ayar.get('kol_' + s) or poz
        kollar[s] = k
        if k == 'serbest':
            iki_kemik_ik(rig, s, nok(pel, sg * 0.235, 0.02, -0.15), nok(pel, sg * 0.3, -0.5, 0.25)); kol_burul(rig, s, sg * -10)
            parmaklar(rig, s, 28, 0.25)
        elif k == 'cep':     # el ön cepte
            iki_kemik_ik(rig, s, nok(pel, sg * 0.165, 0.065, -0.035), nok(pel, sg * 0.55, -0.35, 0.3)); kol_burul(rig, s, sg * 25)
            parmaklar(rig, s, 25, 0.2)
            yonelt(rig, 'hand_' + s, (nok(pel, sg * 0.14, 0.09, -0.16) - bas_noktasi(rig, 'hand_' + s)), 'middle_01_' + s)
        elif k == 'arkacep':  # el arka cepte
            iki_kemik_ik(rig, s, nok(pel, sg * 0.14, -0.1, -0.06), nok(pel, sg * 0.6, 0.0, 0.25)); parmaklar(rig, s, 20, 0.2)
        elif k == 'kalca':   # el belde
            iki_kemik_ik(rig, s, nok(pel, sg * 0.2, 0.01, 0.07), nok(pel, sg * 0.7, -0.25, 0.25)); kol_burul(rig, s, sg * 70)
            yonelt(rig, 'hand_' + s, nok(pel, sg * 0.12, 0.06, 0.02) - bas_noktasi(rig, 'hand_' + s), 'middle_01_' + s)
            parmaklar(rig, s, 15, 0.1)
        elif k == 'kavus':   # kollar kavuşturulmuş: ön kollar göğüs altında üst üste, eller karşı kolun üstünde
            ust = s == 'r'   # sağ ön kol üstte
            iki_kemik_ik(rig, s, nok(gog, -sg * 0.1, 0.22 + (0.03 if ust else 0), 0.02 + (0.035 if ust else -0.01)), nok(gog, sg * 0.5, 0.6, -0.2))
            kol_burul(rig, s, sg * (40 if ust else 15))
            yonelt(rig, 'hand_' + s, (-sol * sg) * 0.55 + ileri * -1.0 + yuk * (0.2 if ust else -0.05), 'middle_01_' + s)
            parmaklar(rig, s, 60 if ust else 70, 0.3)
        elif k == 'telefon':  # telefona bakar: el göğüs önünde, avuç yukarı-içe
            iki_kemik_ik(rig, s, nok(gog, sg * 0.06, 0.3, 0.1), nok(gog, sg * 0.35, -0.1, -0.4)); kol_burul(rig, s, sg * 70)
            yonelt(rig, 'hand_' + s, nok(gog, -sg * 0.01, 0.42, 0.2) - bas_noktasi(rig, 'hand_' + s), 'middle_01_' + s)
            parmaklar(rig, s, 40, 0.15)
        elif k == 'kulak':   # telefon kulakta
            iki_kemik_ik(rig, s, nok(bas_, sg * 0.1, 0.06, -0.08), nok(gog, sg * 0.4, 0.0, -0.2)); kol_burul(rig, s, sg * 40)
            yonelt(rig, 'hand_' + s, nok(bas_, sg * 0.07, 0.09, 0.08) - bas_noktasi(rig, 'hand_' + s), 'middle_01_' + s)
            parmaklar(rig, s, 40, 0.2)
        elif k == 'tutar':   # önde bir şey tutar (kart, fincan): el bel hizasında önde
            iki_kemik_ik(rig, s, nok(pel, sg * 0.08, 0.26, 0.17), nok(pel, sg * 0.45, -0.2, 0.2)); kol_burul(rig, s, sg * 55)
            parmaklar(rig, s, 45, 0.25)
        elif k == 'omuz':    # el yanındakinin omzunda (hedef ayar['omuz_hedef'])
            h = Vector(ayar['omuz_hedef'])
            iki_kemik_ik(rig, s, h, nok(gog, sg * 0.5, -0.1, -0.5)); kol_burul(rig, s, sg * 60); parmaklar(rig, s, 25, 0.2)
        elif k == 'hedef':   # serbest hedef: ayar['hedef_<s>'] = [x, y, z] karakter çerçevesinde (göğüs başlangıçlı)
            x, y, z = ayar['hedef_' + s]
            iki_kemik_ik(rig, s, nok(gog, sg * x, y, z), nok(gog, sg * 0.5, -0.1, -0.5)); kol_burul(rig, s, sg * ayar.get('burul_' + s, 30))
            parmaklar(rig, s, ayar.get('kivrim_' + s, 30), 0.2)
        # omuz: el kalkınca köprücük kemiği biraz yükselir
        if k in ('kulak', 'omuz'): eksen_don(rig, 'clavicle_' + s, ileri, sg * 6)
    # baş: hedefe bak (kamera ya da bir nokta), sonra ifade için ek eğim
    hedef = ayar.get('bak')
    if hedef == 'telefon' or (hedef is None and 'telefon' in kollar.values()):
        s = 'r' if kollar.get('r') == 'telefon' else 'l'
        hedef = list(bas_noktasi(rig, 'hand_' + s) + ileri * 0.06 * oz)
    if hedef is None or hedef == 'kamera': hedef = list(kam_konum)
    bak(rig, hedef, ayar.get('bakGuc', 1.0), True)
    b = ayar.get('bas', [0, 0, 0])   # [öne eğim, dönüş (sola +), yana yatış] derece
    if any(b):
        ileri, sol, yuk = govde_cercevesi(rig)
        eksen_don(rig, 'head', sol, b[0]); eksen_don(rig, 'head', yuk, b[1]); eksen_don(rig, 'head', ileri, b[2])
    gz = ayar.get('goz')   # gözler ayrıca bir noktaya (ör. kameraya) bakabilir
    if gz:
        h = list(kam_konum) if gz == 'kamera' else gz
        for s in ('l', 'r'):
            g = bas_noktasi(rig, 'eye_' + s)
            dondur(rig, 'eye_' + s, _kemik_ileri(rig, 'eye_' + s).rotation_difference((Vector(h) - g).normalized()))
    return kollar

# ---------------------------------------------------------------- sahne öğeleri
def yayici(ad, renk, guc):
    mat = bpy.data.materials.new(ad); t = Agac(mat)
    e = t('ShaderNodeEmission'); e.inputs['Color'].default_value = (*renk, 1); e.inputs['Strength'].default_value = guc
    t.bag(e.outputs[0], t.out.inputs[0]); return mat

def kutu(ad, boyut, konum, mat=None, don=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=konum, rotation=don)
    o = bpy.context.active_object; o.name = ad; o.scale = boyut
    if mat: o.data.materials.append(mat)
    return o

def telefon_ekle(kisi, s, isikli=True):
    rig = kisi['_rig']
    el = bas_noktasi(rig, 'hand_' + s); orta = bas_noktasi(rig, 'middle_01_' + s); bas_ = bas_noktasi(rig, 'thumb_02_' + s)
    ileri, sol, yuk = govde_cercevesi(rig)
    boy = (orta - el).normalized()
    merkez = el + (orta - el) * 1.15 + ileri * 0.0
    gov = duz_malzeme('telefon', (0.02, 0.02, 0.025), 0.25)
    o = kutu('telefon', (0.072, 0.152, 0.008), merkez, gov)
    # telefonun yüzü bakışa (başa) dönük, boyu el doğrultusunda
    goz = (bas_noktasi(rig, 'eye_l') + bas_noktasi(rig, 'eye_r')) / 2
    n = (goz - merkez).normalized()
    y = (boy - n * boy.dot(n)).normalized()
    x = y.cross(n)
    o.matrix_world = Matrix((x, y, n)).transposed().to_4x4() @ Matrix.Diagonal((0.072, 0.152, 0.008, 1))
    o.matrix_world.translation = merkez
    ekran = kutu('ekran', (1, 1, 1), merkez, yayici('ekran', (0.55, 0.75, 1.0), 6.0))
    ekran.matrix_world = Matrix((x, y, n)).transposed().to_4x4() @ Matrix.Diagonal((0.066, 0.142, 0.001, 1))
    ekran.matrix_world.translation = merkez + n * 0.0045
    # ekranın yüze vuran ışığı (hafif; yüzü yakmasın)
    if not isikli: return o
    l = bpy.data.lights.new('ekran_isik', 'AREA'); l.size = 0.14; l.energy = TARIF.get('telefonIsik', 0.25); l.color = (0.6, 0.78, 1.0)
    lo = bpy.data.objects.new('ekran_isik', l); sc.collection.objects.link(lo); lo.visible_camera = False
    lo.matrix_world = Matrix((x, -y, -n)).transposed().to_4x4(); lo.matrix_world.translation = merkez + n * 0.05
    return o

def esya_ekle(kisi, s, tur):
    """Elde tutulan küçük eşya: kahve fincanı (Sihr-i Fincan) ya da ince belli çay bardağı (Demli Mesai)."""
    rig = kisi['_rig']
    el = bas_noktasi(rig, 'hand_' + s); orta = bas_noktasi(rig, 'middle_01_' + s); bas_ = bas_noktasi(rig, 'thumb_02_' + s)
    ileri, sol, yuk = govde_cercevesi(rig)
    m = el + (orta - el) * 0.9 + (bas_ - el) * 0.35 + yuk * 0.03
    if tur == 'cay':
        cam = bpy.data.materials.new('cay'); t = Agac(cam)
        g = t('ShaderNodeBsdfGlass'); g.inputs['Roughness'].default_value = 0.02; g.inputs['IOR'].default_value = 1.45
        g.inputs['Color'].default_value = (0.75, 0.22, 0.05, 1); t.bag(g.outputs[0], t.out.inputs[0])
        bpy.ops.mesh.primitive_cylinder_add(radius=0.026, depth=0.09, location=m + yuk * 0.02, vertices=24)
        o = bpy.context.active_object; o.data.materials.append(cam)
        bpy.ops.object.modifier_add(type='SIMPLE_DEFORM'); o.modifiers[-1].deform_method = 'TAPER'; o.modifiers[-1].factor = -0.35
    else:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.032, depth=0.06, location=m + yuk * 0.01, vertices=32)
        o = bpy.context.active_object; o.data.materials.append(duz_malzeme('fincan', (0.85, 0.82, 0.78), 0.15))
        bpy.ops.mesh.primitive_cylinder_add(radius=0.029, depth=0.002, location=m + yuk * 0.039, vertices=32)
        k = bpy.context.active_object; k.data.materials.append(duz_malzeme('kahve', (0.05, 0.025, 0.012), 0.08))
        bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=0.006, location=m - yuk * 0.022, vertices=32)
        t2 = bpy.context.active_object; t2.data.materials.append(duz_malzeme('tabak', (0.55, 0.3, 0.12), 0.25))
        t2.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 1.0

def kart_ekle(kisi):
    """Yaka kartı: boyunda ip, göğüste kart (Yaka Kartı)."""
    rig = kisi['_rig']; ileri, sol, yuk = govde_cercevesi(rig)
    g = bas_noktasi(rig, 'spine_03'); oz = rig.scale[0]
    m = g + ileri * 0.13 * oz - yuk * 0.12 * oz
    kart = kutu('kart', (0.055, 0.004, 0.085), m, duz_malzeme('kart', (0.85, 0.86, 0.88), 0.3))
    kart.rotation_euler = rig.rotation_euler.copy(); kart.rotation_euler.x += math.radians(-12)
    serit = kutu('kart_serit', (0.04, 0.003, 0.012), m + yuk * 0.03, duz_malzeme('kart_serit', (0.05, 0.25, 0.7), 0.4))
    serit.rotation_euler = kart.rotation_euler
    ip = duz_malzeme('ip', (0.05, 0.12, 0.45), 0.6)
    for s in (1, -1):
        a = m + yuk * 0.045 + sol * s * 0.012; b = bas_noktasi(rig, 'neck_01') + sol * s * 0.055 + ileri * 0.03
        bpy.ops.mesh.primitive_cylinder_add(radius=0.004, depth=(b - a).length, location=(a + b) / 2)
        c = bpy.context.active_object; c.rotation_mode = 'QUATERNION'; c.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(b - a); c.data.materials.append(ip)

def bokeh_ekle(b):
    """Uzakta küçük parlak ışıklar: alan derinliğinde yuvarlak bokeh."""
    for i in range(b.get('sayi', 30)):
        x = R.uniform(*b.get('x', (-8, 8))); y = R.uniform(*b.get('y', (6, 25))); z = R.uniform(*b.get('z', (0.5, 5)))
        renk = b['renkler'][i % len(b['renkler'])]
        bpy.ops.mesh.primitive_uv_sphere_add(radius=R.uniform(*b.get('r', (0.03, 0.09))), location=(x, y, z), segments=12, ring_count=6)
        o = bpy.context.active_object; o.data.materials.append(yayici('bokeh%d' % i, renk, R.uniform(*b.get('guc', (15, 60)))))
        o.visible_shadow = False; o.visible_diffuse = False; o.visible_glossy = False

def yagmur_ekle(y):
    mat = bpy.data.materials.new('yagmur'); t = Agac(mat)
    e = t('ShaderNodeEmission'); e.inputs['Color'].default_value = (*y.get('renk', (0.8, 0.85, 1.0)), 1); e.inputs['Strength'].default_value = y.get('guc', 0.8)
    tr = t('ShaderNodeBsdfTransparent'); ad = t('ShaderNodeAddShader'); t.bag(e.outputs[0], ad.inputs[0]); t.bag(tr.outputs[0], ad.inputs[1]); t.bag(ad.outputs[0], t.out.inputs[0])
    bpy.ops.mesh.primitive_cylinder_add(radius=y.get('kalin', 0.0005), depth=1, vertices=4)
    tem = bpy.context.active_object; tem.data.materials.append(mat)
    for i in range(y.get('sayi', 1500)):
        o = tem.copy(); o.data = tem.data; sc.collection.objects.link(o)
        o.location = (R.uniform(*y.get('x', (-4, 4))), R.uniform(*y.get('y', (-1.5, 6))), R.uniform(*y.get('z', (-0.5, 4))))
        o.scale = (1, 1, R.uniform(0.12, 0.35)); o.rotation_euler = (math.radians(y.get('egim', 8)) + R.uniform(-0.03, 0.03), 0, R.uniform(-0.1, 0.1))
        o.visible_shadow = False; o.visible_diffuse = False
    bpy.data.objects.remove(tem)

def zemin_ekle(z):
    bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, 0))
    o = bpy.context.active_object; mat = bpy.data.materials.new('zemin'); t = Agac(mat)
    b = t('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*z.get('renk', (0.03, 0.03, 0.035)), 1)
    b.inputs['Roughness'].default_value = z.get('puruz', 0.6)
    if z.get('islak'):
        n = t('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3; n.inputs['Detail'].default_value = 6
        mr = t('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.45; mr.inputs['From Max'].default_value = 0.6; mr.inputs['To Min'].default_value = 0.05; mr.inputs['To Max'].default_value = 0.45
        t.bag(n.outputs[0], mr.inputs['Value']); t.bag(mr.outputs[0], b.inputs['Roughness'])
    t.bag(b.outputs[0], t.out.inputs[0]); o.data.materials.append(mat)

def model_ekle(m):
    yol = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'sahne', 'model', m['ad'] + '.glb')
    once = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=yol)
    yeni = [o for o in bpy.data.objects if o not in once and o.parent is None]
    for o in yeni:
        o.location = m.get('konum', (0, 0, 0)); o.rotation_euler = (0, 0, math.radians(m.get('don', 0))); o.scale = (m.get('olcek', 1),) * 3

def silindir(ad, a, b, r, mat):
    a = Vector(a); b = Vector(b)
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=(b - a).length, location=(a + b) / 2, vertices=8)
    c = bpy.context.active_object; c.name = ad; c.rotation_mode = 'QUATERNION'; c.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(b - a); c.data.materials.append(mat)
    return c

def vinc_ekle(v):
    """Uzakta kafes kuleli bir inşaat vinci (Arsa Payı): siluet."""
    mat = duz_malzeme('vinc', tuple(v.get('renk', (0.6, 0.35, 0.05))), 0.6)
    x0, y0 = v.get('konum', (6, 30)); h = v.get('boy', 28); w = 0.9
    for dx in (-w / 2, w / 2):
        for dy in (-w / 2, w / 2):
            silindir('vk', (x0 + dx, y0 + dy, 0), (x0 + dx, y0 + dy, h), 0.08, mat)
    for z in range(0, int(h), 2):
        silindir('vc', (x0 - w / 2, y0 - w / 2, z), (x0 + w / 2, y0 - w / 2, z + 2), 0.04, mat)
        silindir('vc', (x0 + w / 2, y0 - w / 2, z), (x0 + w / 2, y0 + w / 2, z + 2), 0.04, mat)
    L = v.get('kol', 22); s = v.get('yon', -1)
    for dz in (0, 1.2):
        silindir('vb', (x0 - s * 6, y0, h + dz), (x0 + s * L, y0, h + dz * (0.3 if dz else 1)), 0.07, mat)
    for i in range(0, int(L), 2):
        silindir('vbc', (x0 + s * i, y0, h), (x0 + s * (i + 2), y0, h + 1.2 - 0.9 * (i / L)), 0.035, mat)
    silindir('vip', (x0 + s * L * 0.7, y0, h), (x0 + s * L * 0.7, y0, h - 9), 0.02, mat)
    kutu('vagirlik', (3, 1.2, 1.4), (x0 - s * 5, y0, h - 0.4), mat)

def pencere_ekle(p):
    """Önde ya da arkada pencere kasası / cam (plaza camı, yalı penceresi) siluetleri."""
    mat = duz_malzeme('kasa', tuple(p.get('renk', (0.02, 0.02, 0.025))), 0.4)
    y = p.get('y', 2.5); w = p.get('aralik', 1.6)
    for i in range(-6, 7):
        kutu('dikme', (p.get('kalin', 0.06), 0.06, 12), (p.get('x0', 0) + i * w, y, 6), mat)
    for z in p.get('yatay', []):
        kutu('kayit', (30, 0.06, p.get('kalin', 0.06)), (0, y, z), mat)
    if p.get('cam'):
        cam = bpy.data.materials.new('cam'); t = Agac(cam)
        g = t('ShaderNodeBsdfGlass'); g.inputs['Roughness'].default_value = 0.02; g.inputs['IOR'].default_value = 1.2
        g.inputs['Color'].default_value = (*p.get('camRenk', (0.75, 0.85, 0.9)), 1)
        t.bag(g.outputs[0], t.out.inputs[0])
        o = kutu('camlar', (30, 0.01, 12), (0, y + 0.04, 6), cam); o.visible_shadow = False

# ---------------------------------------------------------------- kurulum
for kisi in TARIF['kisiler']:
    rig = kisi_kur(kisi)
    rig.location = Vector(kisi.get('konum', (0, 0, 0)))
    rig.rotation_euler = (0, 0, math.radians(kisi.get('don', 0)))
up()

# kamera
cam = bpy.data.objects.new('kamera', bpy.data.cameras.new('kamera')); sc.collection.objects.link(cam); sc.camera = cam
W0, H0 = (1000, 1500) if GORUNUM == 'dikey' else (1600, 900)
cam.data.lens = KAM.get('lens', 85); cam.data.sensor_width = 36; cam.data.sensor_fit = 'AUTO'
odak_k = next((k for k in TARIF['kisiler'] if k['k'] == KAM.get('odak')), TARIF['kisiler'][0])
def goz_orta(k):
    r = k['_rig']; return (bas_noktasi(r, 'eye_l') + bas_noktasi(r, 'eye_r')) / 2
def kamera_kur():
  if 'cerceve' not in KAM: return
  if True:
    # Otomatik kadraj: odak karakterin gözleri karede (yatay, gozOran) noktasında; dikey çerçeve yüksekliği 'cerceve' m
    g = goz_orta(odak_k)
    vfov = 2 * math.atan((18 if H0 >= W0 else 18 * H0 / W0) / cam.data.lens)
    uz = KAM['cerceve'] / (2 * math.tan(vfov / 2))
    az = math.radians(KAM.get('aci', 0)); eg = math.radians(KAM.get('egim', 2))
    yon = Vector((math.sin(az), -math.cos(az), 0)) * math.cos(eg) + Vector((0, 0, math.sin(eg)))
    cam.location = g + yon * uz
    cam.rotation_mode = 'QUATERNION'; cam.rotation_quaternion = (g - cam.location).to_track_quat('-Z', 'Y')
    buyuk = max(W0, H0)
    cam.data.shift_y = -(0.5 - KAM.get('gozOran', 0.33)) * H0 / buyuk
    cam.data.shift_x = -(KAM.get('yatay', 0.5) - 0.5) * W0 / buyuk
    if KAM.get('yatik'): cam.rotation_quaternion = cam.rotation_quaternion @ Quaternion((0, 0, 1), math.radians(KAM['yatik']))
kamera_kur()
if 'cerceve' not in KAM:
    cam.location = Vector(KAM.get('konum', (0, -3, 1.5)))
    hedef = Vector(KAM.get('hedef', (0, 0, 1.5)))
    cam.rotation_mode = 'QUATERNION'
    cam.rotation_quaternion = (hedef - cam.location).to_track_quat('-Z', 'Y')
    if KAM.get('kaydir'): cam.data.shift_x, cam.data.shift_y = KAM['kaydir']
    if KAM.get('yatik'): cam.rotation_quaternion = cam.rotation_quaternion @ Quaternion((0, 0, 1), math.radians(KAM['yatik']))
up()

for kisi in TARIF['kisiler']:
    kollar = poz_uygula(kisi, cam.location)
    for s, k in kollar.items():
        if k in ('telefon', 'kulak'): telefon_ekle(kisi, s, k == 'telefon')
        if k == 'tutar' and kisi.get('esya'): esya_ekle(kisi, s, kisi['esya'])
    if kisi.get('kart'): kart_ekle(kisi)
kamera_kur()   # duruştan sonra gözler biraz yer değiştirir: kadraj yeniden oturtulur

# kıyafetin içinden beden taşmasın: pozdan sonra kıyafetin hemen altında kalan beden köşeleri 'ice' şekil anahtarıyla
# normal boyunca içeri çekilir (oyundaki gizleme ile aynı amaç; burada kenarlara yakın, gizlenmemiş köşeler için)
from mathutils.kdtree import KDTree
def ice_cek(kisi):
    dg = bpy.context.evaluated_depsgraph_get()
    beden = next(o for o in kisi['_mesh'] if o.name.endswith('_beden'))
    giysiler = [o for o in kisi['_mesh'] if any(o.name.endswith('_' + p['id']) for p in kisi['parcalar'] if p['tur'] in ('ust', 'alt', 'set', 'elbise'))]
    if not giysiler: return
    noktalar = []
    for g in giysiler:
        e = g.evaluated_get(dg); m = e.to_mesh()
        noktalar += [(g.matrix_world @ v.co, (g.matrix_world.to_3x3() @ v.normal).normalized()) for v in m.vertices]
        e.to_mesh_clear()
    kd = KDTree(len(noktalar))
    for i, (p, n) in enumerate(noktalar): kd.insert(p, i)
    kd.balance()
    e = beden.evaluated_get(dg); m = e.to_mesh()
    secili = {}
    for v in m.vertices:
        p = beden.matrix_world @ v.co; n = (beden.matrix_world.to_3x3() @ v.normal).normalized()
        c, i, d = kd.find(p)
        if d > 0.03: continue
        # giysi bu köşenin dışında ya da çok yakınındaysa içeri çek
        if (c - p).dot(n) > -0.004: secili[v.index] = max(0.0, 0.016 - max(0.0, (c - p).dot(n)))
    e.to_mesh_clear()
    if not secili: return
    sk = beden.shape_key_add(name='ice', from_mix=False)
    for i, k in secili.items():
        sk.data[i].co = sk.data[i].co - beden.data.vertices[i].normal * (0.008 + k)
    sk.value = 1.0
    up()

bellek('poz')
for kisi in TARIF['kisiler']:
    ice_cek(kisi)
    bellek('ice ' + kisi['k'])
    # bellek: kullanılmayan (sıfır) şekil anahtarları silinir
    for o in kisi['_mesh']:
        if o.data.shape_keys:
            for kb in list(o.data.shape_keys.key_blocks)[1:]:
                if abs(kb.value) < 1e-4: o.shape_key_remove(kb)
up()

# odak: belirtilen karakterin gözleri
odak = KAM.get('odak')
k_odak = next((k for k in TARIF['kisiler'] if k['k'] == odak), TARIF['kisiler'][0])
og = (bas_noktasi(k_odak['_rig'], 'eye_l') + bas_noktasi(k_odak['_rig'], 'eye_r')) / 2
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = (og - cam.location).length + KAM.get('odakKay', 0.0)
cam.data.dof.aperture_fstop = KAM.get('fstop', 2.0)
cam.data.dof.aperture_blades = 7; cam.data.dof.aperture_rotation = math.radians(10)

# ışıklar: kamera-yüz doğrultusuna göre küresel koordinat (aci: 0 kameradan, 90 karakterin solundan (ekranda sağ), 180 arkadan)
yuz = og
ileri_k = (cam.location - yuz); ileri_k.z = 0; ileri_k.normalize()
yan_k = Vector((0, 0, 1)).cross(ileri_k)
for i, L in enumerate(SAHNE.get('isiklar', [])):
    if os.environ.get('KAPAK_ISIK') and str(i) not in os.environ['KAPAK_ISIK'].split(','): continue
    hedef_n = Vector(L['hedef']) if 'hedef' in L else yuz
    a = math.radians(L.get('aci', 0)); e = math.radians(L.get('yukseklik', 20)); r = L.get('uzak', 2.5)
    yon = (ileri_k * math.cos(a) + yan_k * math.sin(a)) * math.cos(e) + Vector((0, 0, math.sin(e)))
    l = bpy.data.lights.new('isik%d' % i, L.get('tur', 'AREA'))
    l.energy = L.get('guc', 100); l.color = L.get('renk', (1, 1, 1))
    if l.type == 'AREA': l.shape = 'DISK' if L.get('disk') else 'RECTANGLE'; l.size = L.get('boyut', 0.5); l.size_y = L.get('boyutY', L.get('boyut', 0.5))
    if l.type == 'SPOT': l.spot_size = math.radians(L.get('koni', 40)); l.spot_blend = 0.4; l.shadow_soft_size = L.get('boyut', 0.1)
    if l.type == 'POINT': l.shadow_soft_size = L.get('boyut', 0.1)
    o = bpy.data.objects.new('isik%d' % i, l); sc.collection.objects.link(o)
    o.location = hedef_n + yon * r
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (hedef_n - o.location).to_track_quat('-Z', 'Y')
    o.visible_camera = bool(L.get('gorunur', False))

# dünya: HDRI (ışık ve görünen arka plan ayrı güçte)
w = bpy.data.worlds.new('dunya'); sc.world = w; w.use_nodes = True
wn = w.node_tree.nodes; wl = w.node_tree.links; wn.clear()
wo = wn.new('ShaderNodeOutputWorld')
h = SAHNE.get('hdri')
if h:
    tc = wn.new('ShaderNodeTexCoord'); mp = wn.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, math.radians(SAHNE.get('hdriDon', 0)))
    env = wn.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(os.path.join(HDRI, h + '_4k.hdr'))
    wl.new(tc.outputs['Generated'], mp.inputs[0]); wl.new(mp.outputs[0], env.inputs[0])
    hs = wn.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = SAHNE.get('hdriDoygun', 1.0)
    hs.inputs['Value'].default_value = 1.0; wl.new(env.outputs[0], hs.inputs['Color'])
    tint = wn.new('ShaderNodeMix'); tint.data_type = 'RGBA'; tint.blend_type = 'MULTIPLY'; tint.inputs[0].default_value = 1.0
    tint.inputs[7].default_value = (*SAHNE.get('hdriRenk', (1, 1, 1)), 1); wl.new(hs.outputs[0], tint.inputs[6])
    b1 = wn.new('ShaderNodeBackground'); b1.inputs[1].default_value = SAHNE.get('ortam', 0.3)
    b2 = wn.new('ShaderNodeBackground'); b2.inputs[1].default_value = SAHNE.get('arka', 0.5)
    wl.new(tint.outputs[2], b1.inputs[0]); wl.new(tint.outputs[2], b2.inputs[0])
    lp = wn.new('ShaderNodeLightPath'); mx = wn.new('ShaderNodeMixShader')
    wl.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); wl.new(b1.outputs[0], mx.inputs[1]); wl.new(b2.outputs[0], mx.inputs[2])
    wl.new(mx.outputs[0], wo.inputs[0])
else:
    b = wn.new('ShaderNodeBackground'); b.inputs[0].default_value = (*SAHNE.get('dunyaRenk', (0.01, 0.01, 0.012)), 1); wl.new(b.outputs[0], wo.inputs[0])

if SAHNE.get('bokeh'): bokeh_ekle(SAHNE['bokeh'])
if SAHNE.get('yagmur'): yagmur_ekle(SAHNE['yagmur'])
if SAHNE.get('zemin'): zemin_ekle(SAHNE['zemin'])
if SAHNE.get('vinc'): vinc_ekle(SAHNE['vinc'])
if SAHNE.get('pencere'): pencere_ekle(SAHNE['pencere'])
for m in SAHNE.get('modeller', []): model_ekle(m)
for i, p in enumerate(SAHNE.get('panolar', [])):   # parlak dikdörtgenler (vitrin, pencere ışığı, tabela) — bulanık arka plan
    o = kutu('pano%d' % i, p['boyut'], p['konum'], yayici('pano%d' % i, p['renk'], p.get('guc', 5)), (0, 0, math.radians(p.get('don', 0))))
    o.visible_shadow = False
if SAHNE.get('hacim'):
    hv = SAHNE['hacim']
    o = kutu('sis', hv.get('boyut', (14, 14, 6)), hv.get('konum', (0, 3, 3)))
    mat = bpy.data.materials.new('sis'); t = Agac(mat)
    v = t('ShaderNodeVolumePrincipled'); v.inputs['Density'].default_value = hv.get('yogun', 0.02); v.inputs['Color'].default_value = (*hv.get('renk', (0.8, 0.85, 1.0)), 1)
    v.inputs['Anisotropy'].default_value = 0.5
    t.bag(v.outputs[0], t.out.inputs['Volume']); o.data.materials.append(mat)

# ---------------------------------------------------------------- görüntü
W, H = (1000, 1500) if GORUNUM == 'dikey' else (1600, 900)   # geniş: son.py 1920x1080'e büyütür (alan derinliğiyle fark edilmez)
sc.render.resolution_x = int(W * OLCEK); sc.render.resolution_y = int(H * OLCEK); sc.render.resolution_percentage = 100
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = ORNEK or SAHNE.get('ornek', 48); sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.03
sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
try: sc.cycles.denoising_use_gpu = False
except Exception: pass
sc.cycles.max_bounces = 8; sc.cycles.transparent_max_bounces = 64; sc.cycles.volume_bounces = 1
sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False; sc.cycles.blur_glossy = 1.0
sc.cycles.sample_clamp_indirect = 6.0
sc.render.threads_mode = 'AUTO'
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = SAHNE.get('bakis', 'AgX - Medium High Contrast')
sc.view_settings.exposure = SAHNE.get('pozlama', 0.0)
sc.render.film_transparent = False

# sis (derinlik pası) + parlama + renk derecelendirmesi + kenar karartma (compositor)
vl = sc.view_layers[0]; vl.use_pass_mist = True
sis = SAHNE.get('sis', {})
w.mist_settings.start = sis.get('bas', 3.0); w.mist_settings.depth = sis.get('derin', 20.0); w.mist_settings.falloff = 'QUADRATIC'
sc.use_nodes = True
nt = sc.node_tree; N = nt.nodes; Lk = nt.links; N.clear()
rl = N.new('CompositorNodeRLayers')
son = rl.outputs['Image']
if sis.get('guc', 0) > 0:
    m = N.new('CompositorNodeMixRGB'); m.blend_type = 'SCREEN'
    mm = N.new('CompositorNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = sis['guc']; Lk.new(rl.outputs['Mist'], mm.inputs[0])
    Lk.new(mm.outputs[0], m.inputs[0]); Lk.new(son, m.inputs[1]); m.inputs[2].default_value = (*sis.get('renk', (0.1, 0.12, 0.15)), 1)
    son = m.outputs[0]
def giris(node, ad, deger, tur=None):
    for i in node.inputs:
        if i.name == ad and (tur is None or (hasattr(i.default_value, '__len__') == (tur == 'renk'))):
            i.default_value = deger; return True
    return False
gl = N.new('CompositorNodeGlare'); gl.glare_type = 'BLOOM'; gl.quality = 'HIGH'
giris(gl, 'Threshold', SAHNE.get('parlamaEsik', 1.3)); giris(gl, 'Strength', SAHNE.get('parlama', 0.22)); giris(gl, 'Size', SAHNE.get('parlamaBoy', 0.7))
Lk.new(son, gl.inputs['Image']); son = gl.outputs['Image']
cb = N.new('CompositorNodeColorBalance'); cb.correction_method = 'OFFSET_POWER_SLOPE'
dr = SAHNE.get('derece', {})
giris(cb, 'Offset', (*dr.get('offset', (0.0, 0.0, 0.0)), 1), 'renk'); giris(cb, 'Power', (*dr.get('power', (1.0, 1.0, 1.0)), 1), 'renk'); giris(cb, 'Slope', (*dr.get('slope', (1.0, 1.0, 1.0)), 1), 'renk')
Lk.new(son, cb.inputs['Image']); son = cb.outputs['Image']
hs = N.new('CompositorNodeHueSat'); Lk.new(son, hs.inputs['Image']); giris(hs, 'Saturation', dr.get('doygun', 1.0))
son = hs.outputs['Image']
co = N.new('CompositorNodeComposite'); Lk.new(son, co.inputs['Image'])

if os.environ.get('KAPAK_HAM'): sc.use_nodes = False
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '8'
bellek('render oncesi')
sc.render.filepath = CIKTI
if os.environ.get('KAPAK_BLEND'):
    bpy.ops.wm.save_as_mainfile(filepath=os.environ['KAPAK_BLEND'])
    if os.environ.get('KAPAK_SADECE_BLEND'): sys.exit(0)
bpy.ops.render.render(write_still=True)
print('BİTTİ', CIKTI)
