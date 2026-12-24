# Hikâye kapakları (Blender Cycles, başsız). Tarif: scripts/kapak/hazirla.mjs çıktısı (<çıkış>/<id>.json): kapaktaki
# karakterler oyundaki 3D eşlemenin aynısıdır (aynı gerçekçi Rocketbox avatarları, yüz şekil anahtarları, dokular, renkler); burada yalnızca duruş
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
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'foto'))
import insan_bl as IB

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
# Rocketbox dokuları + boyama maskeleri (public/insan/<avatar>/): deri yalnızca maskenin deri olduğu yerde alt yüzey
# saçılımı ve düşük pürüzlülük alır; ten / saç / giysi rengi değiştirmesi oyundakiyle aynı formülle.
def boya_uygula(t, renk, maske_kanal, b, yumusak):
    """renk -> hedef × (parlaklık / özgün parlaklık) [saçta oran yumuşatılır], maske kanalı ağırlığıyla."""
    if not b: return renk
    hedef, refL = b
    bw = t('ShaderNodeRGBToBW'); t.bag(renk, bw.inputs[0])
    o = matf(t, 'DIVIDE', bw.outputs[0], max(refL, 0.002))
    if yumusak: o = matf(t, 'MULTIPLY_ADD', o, 0.45, 0.55)
    o = matf(t, 'MINIMUM', o, 2.6)
    vm = t('ShaderNodeVectorMath', operation='SCALE'); vm.inputs[0].default_value = tuple(hedef); t.bag(o, vm.inputs['Scale'])
    return mixc(t, renk, vm.outputs[0], maske_kanal)

def deri_malzeme(kisi, bas):
    D, Bo = kisi['doku'], kisi['boya']
    mat = bpy.data.materials.new(('bas_' if bas else 'govde_') + kisi['k']); t = Agac(mat)
    uv = t('ShaderNodeUVMap', uv_map='UVMap')
    tex = t('ShaderNodeTexImage', image=resim(D['bas' if bas else 'govde'])); t.bag(uv.outputs[0], tex.inputs[0])
    mk = t('ShaderNodeTexImage', image=resim(D['maske_bas' if bas else 'maske_govde'], False)); t.bag(uv.outputs[0], mk.inputs[0])
    sm = t('ShaderNodeSeparateColor'); t.bag(mk.outputs[0], sm.inputs[0])
    renk = tex.outputs[0]
    if Bo.get('ten'): renk = mixc(t, renk, mixc(t, renk, tuple(Bo['ten']), 1.0, 'MULTIPLY'), sm.outputs[0])
    if bas: renk = boya_uygula(t, renk, sm.outputs[1], Bo.get('sacBas'), True)
    else:
        renk = boya_uygula(t, renk, sm.outputs[1], Bo.get('ust'), False)
        renk = boya_uygula(t, renk, sm.outputs[2], Bo.get('alt'), False)
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    rr = t('ShaderNodeMapRange'); rr.inputs['To Min'].default_value = 0.82; rr.inputs['To Max'].default_value = 0.46
    t.bag(sm.outputs[0], rr.inputs['Value']); t.bag(rr.outputs[0], b.inputs['Roughness'])
    t.bag(matf(t, 'MULTIPLY', sm.outputs[0], 0.5), b.inputs['Subsurface Weight'])
    b.inputs['Subsurface Radius'].default_value = (1.0, 0.38, 0.22)
    b.inputs['Subsurface Scale'].default_value = 0.006
    b.subsurface_method = 'RANDOM_WALK_SKIN'
    b.inputs['Specular IOR Level'].default_value = 0.45
    sh = t('ShaderNodeMapRange'); sh.inputs['To Min'].default_value = 0.3; sh.inputs['To Max'].default_value = 0.0
    t.bag(sm.outputs[0], sh.inputs['Value']); t.bag(sh.outputs[0], b.inputs['Sheen Weight'])   # kumaşta sheen
    n = D.get('bas_n' if bas else 'govde_n')
    if n and os.path.exists(n):
        nt = t('ShaderNodeTexImage', image=resim(n, False)); t.bag(uv.outputs[0], nt.inputs[0])
        nm = t('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 0.9; t.bag(nt.outputs[0], nm.inputs['Color']); t.bag(nm.outputs[0], b.inputs['Normal'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat

def sac_malzeme(kisi):
    D, Bo = kisi['doku'], kisi['boya']
    mat = bpy.data.materials.new('sac_' + kisi['k']); t = Agac(mat)
    tex = t('ShaderNodeTexImage', image=resim(D['sac']))
    renk = boya_uygula(t, tex.outputs[0], 1.0, Bo.get('sac'), True)
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.45; b.inputs['Specular IOR Level'].default_value = 0.2
    b.inputs['Anisotropic'].default_value = 0.6
    # alfa neredeyse ikili (oyundaki alfa sınaması gibi): yarı saydam kartlar köşeli gri lekeler yapıyordu
    a = t('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); a.inputs['From Min'].default_value = 0.2; a.inputs['From Max'].default_value = 0.65
    t.bag(tex.outputs[1], a.inputs['Value'])
    # gölge ışınlarında kartlar yarı saydam: üst üste binen kartların birbirine düşürdüğü koyu gölge saçı lekeli, tepeyi
    # kararmış gösteriyordu (scripts/foto/insan_bl.py ile aynı düzeltme)
    lp = t('ShaderNodeLightPath')
    t.bag(matf(t, 'MULTIPLY', a.outputs[0], matf(t, 'MULTIPLY_ADD', lp.outputs['Is Shadow Ray'], -0.6, 1.0)), b.inputs['Alpha'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat

def goz_malzeme(kisi):
    D, Bo = kisi['doku'], kisi['boya']
    mat = bpy.data.materials.new('goz_' + kisi['k']); t = Agac(mat)
    tex = t('ShaderNodeTexImage', image=resim(D['bas']))
    renk = tex.outputs[0]
    if Bo.get('goz'):
        # iris: orta parlaklıktaki pikseller hedef renge (oyundaki gibi)
        bw = t('ShaderNodeRGBToBW'); t.bag(renk, bw.inputs[0])
        a = t('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); a.inputs['From Min'].default_value = 0.015; a.inputs['From Max'].default_value = 0.06; t.bag(bw.outputs[0], a.inputs['Value'])
        c = t('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); c.inputs['From Min'].default_value = 0.3; c.inputs['From Max'].default_value = 0.5
        c.inputs['To Min'].default_value = 1; c.inputs['To Max'].default_value = 0; t.bag(bw.outputs[0], c.inputs['Value'])
        w = matf(t, 'MULTIPLY', a.outputs[0], c.outputs[0])
        vm = t('ShaderNodeVectorMath', operation='SCALE'); vm.inputs[0].default_value = tuple(Bo['goz']); t.bag(matf(t, 'DIVIDE', bw.outputs[0], 0.16), vm.inputs['Scale'])
        renk = mixc(t, renk, vm.outputs[0], w)
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.3; b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.03
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat

def duz_malzeme(ad, renk, puruz=0.4, sss=0.0):
    mat = bpy.data.materials.new(ad); t = Agac(mat)
    b = t('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*renk, 1); b.inputs['Roughness'].default_value = puruz
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Scale'].default_value = 0.003
    t.bag(b.outputs[0], t.out.inputs[0]); return mat

def ek_malzeme(kisi, ad):
    renk_y, nor_y = kisi['doku']['ek'].get(ad, [None, None])
    mat = bpy.data.materials.new(ad + '_' + kisi['k']); t = Agac(mat)
    b = t('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.5
    if renk_y and os.path.exists(renk_y):
        tex = t('ShaderNodeTexImage', image=resim(renk_y)); t.bag(tex.outputs[0], b.inputs['Base Color'])
        if 'glass' in ad or 'gozluk' in ad: t.bag(tex.outputs[1], b.inputs['Alpha'])
    if nor_y and os.path.exists(nor_y):
        nt = t('ShaderNodeTexImage', image=resim(nor_y, False)); nm = t('ShaderNodeNormalMap'); t.bag(nt.outputs[0], nm.inputs['Color']); t.bag(nm.outputs[0], b.inputs['Normal'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat

# ---------------------------------------------------------------- karakter kurulumu
def kisi_kur(kisi):
    once = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=kisi['glb'])
    yeni = [o for o in bpy.data.objects if o not in once]
    rig = next(o for o in yeni if o.type == 'ARMATURE')
    rig.name = 'rig_' + kisi['k']
    meshler = []
    for o in yeni:
        if o.type != 'MESH': continue
        if o.parent is None and o.name.startswith('Icosphere'):
            bpy.data.objects.remove(o); continue
        o.name = kisi['k'] + '_' + o.name
        meshler.append(o)
        if o.data.shape_keys:
            kb = o.data.shape_keys.key_blocks
            for a, v in kisi['morf'].items():
                if a in kb: kb[a].value = min(1.0, v)
        for i, slot in enumerate(o.material_slots):
            ad = slot.material.name.split('.')[0] if slot.material else ''
            # 2. tur: oyundaki fotogerçekçi karakterlerle aynı malzemeler (scripts/foto/insan_bl.py: kumaşta hafif sheen,
            # tel tel saç, gözenekli deri); KAPAK_ESKI_MALZEME=1 eskileri
            yeni = not os.environ.get('KAPAK_ESKI_MALZEME')
            if ad == 'bas': m = (IB.deri_malzeme if yeni else deri_malzeme)(kisi, True)
            elif ad == 'govde': m = (IB.deri_malzeme if yeni else deri_malzeme)(kisi, False)
            elif ad == 'sac' and kisi['doku'].get('sac'): m = (IB.sac_malzeme if yeni else sac_malzeme)(kisi)
            elif ad == 'goz': m = (IB.goz_malzeme if yeni else goz_malzeme)(kisi)
            elif ad.startswith('ek_'): m = ek_malzeme(kisi, ad)
            else: continue
            o.material_slots[i].material = m
        for poly in o.data.polygons: poly.use_smooth = True
        if 'custom_normal' in o.data.attributes: o.data.attributes.remove(o.data.attributes['custom_normal'])
    o_, en = kisi.get('olcek', 1), kisi.get('en', 1)
    rig.scale = (o_ * en, o_ * en, o_)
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
            sonraki = f + '_0' + str(int(n) + 1) + '_' + s
            yon = ((bas_noktasi(rig, sonraki) if sonraki in rig.pose.bones else uc_noktasi(rig, ad)) - bas_noktasi(rig, ad)).normalized()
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
            iki_kemik_ik(rig, s, nok(gog, -sg * 0.1, 0.17 + (0.03 if ust else 0), -0.02 + (0.035 if ust else -0.01)), nok(gog, sg * 0.5, 0.6, -0.2))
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

def _p(tip, konum, mat, **kw):
    if tip == 'cyl': bpy.ops.mesh.primitive_cylinder_add(radius=kw.get('r', 0.02), depth=kw.get('d', 0.1), location=konum, vertices=24)
    elif tip == 'sph': bpy.ops.mesh.primitive_uv_sphere_add(radius=kw.get('r', 0.05), location=konum, segments=24, ring_count=12)
    else: bpy.ops.mesh.primitive_cube_add(size=1, location=konum)
    o = bpy.context.active_object
    if kw.get('s'): o.scale = kw['s']
    if kw.get('rot'): o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = kw['rot']
    o.data.materials.append(mat)
    for pg in o.data.polygons: pg.use_smooth = tip != 'box'
    return o
def _yon(v): return Vector((0, 0, 1)).rotation_difference(v)
def _kepce(m, ileri, sol, yuk):
    met = duz_malzeme('kepce', (0.8, 0.8, 0.82), 0.15); met.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 1.0
    _p('cyl', m + yuk * 0.14, met, r=0.008, d=0.32, rot=_yon(yuk))
    o = _p('sph', m + yuk * 0.31 + ileri * 0.03, met, r=0.045, s=(1, 1, 0.55))
def _fener(m, ileri, sol, yuk):
    _p('cyl', m + ileri * 0.06, duz_malzeme('fener', (0.05, 0.05, 0.06), 0.3), r=0.018, d=0.14, rot=_yon(ileri))
    l = bpy.data.lights.new('fener', 'SPOT'); l.energy = 6; l.spot_size = math.radians(40); l.color = (1.0, 0.92, 0.75)
    lo = bpy.data.objects.new('fener', l); sc.collection.objects.link(lo); lo.location = m + ileri * 0.14
    lo.rotation_mode = 'QUATERNION'; lo.rotation_quaternion = (-ileri).to_track_quat('Z', 'Y')
def _ekmek(m, ileri, sol, yuk):
    _p('sph', m + ileri * 0.04, duz_malzeme('ekmek', (0.62, 0.36, 0.14), 0.7), r=0.07, s=(2.0, 1.0, 0.9))
def _canta(m, ileri, sol, yuk):
    _p('box', m + ileri * 0.02 - yuk * 0.2 + sol * 0.05, duz_malzeme('canta', (0.03, 0.03, 0.035), 0.75), s=(0.24, 0.11, 0.32))
    _p('box', m + ileri * 0.08 - yuk * 0.12 + sol * 0.05, duz_malzeme('bant', (0.45, 0.45, 0.47), 0.6), s=(0.04, 0.01, 0.16))
def _mikrofon(m, ileri, sol, yuk):
    _p('cyl', m + yuk * 0.08 + ileri * 0.05, duz_malzeme('mik', (0.05, 0.05, 0.05), 0.4), r=0.012, d=0.18, rot=_yon(yuk + ileri))
    _p('sph', m + yuk * 0.2 + ileri * 0.17, duz_malzeme('pamuk', (0.55, 0.55, 0.57), 0.95), r=0.055, s=(1, 1, 1.3))
def _torba(m, ileri, sol, yuk):
    _p('box', m + ileri * 0.05 + yuk * 0.05, duz_malzeme('torba', (0.78, 0.66, 0.48), 0.85), s=(0.16, 0.1, 0.24))
    _p('sph', m + ileri * 0.05 + yuk * 0.2, duz_malzeme('ekmek2', (0.62, 0.36, 0.14), 0.7), r=0.05, s=(1.0, 1.0, 1.8))
def _tepsi(m, ileri, sol, yuk):
    met = duz_malzeme('tepsi', (0.72, 0.6, 0.35), 0.25); met.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 1.0
    _p('cyl', m + ileri * 0.12 + yuk * 0.03, met, r=0.2, d=0.012)
    for dx in (-0.08, 0.0, 0.08): _p('sph', m + ileri * (0.12 + dx * 0.5) + sol * dx + yuk * 0.05, duz_malzeme('gozleme', (0.78, 0.55, 0.28), 0.7), r=0.07, s=(1.3, 1.0, 0.18))
ESYA2 = {'kepce': _kepce, 'fener': _fener, 'ekmek': _ekmek, 'canta': _canta, 'mikrofon': _mikrofon, 'torba': _torba, 'tepsi': _tepsi}

def esya_ekle(kisi, s, tur):
    """Elde tutulan küçük eşya: kahve fincanı (Sihr-i Fincan) ya da ince belli çay bardağı (Demli Mesai)."""
    rig = kisi['_rig']
    el = bas_noktasi(rig, 'hand_' + s); orta = bas_noktasi(rig, 'middle_01_' + s); bas_ = bas_noktasi(rig, 'thumb_02_' + s)
    ileri, sol, yuk = govde_cercevesi(rig)
    m = el + (orta - el) * 0.9 + (bas_ - el) * 0.35 + yuk * 0.03
    if tur in ESYA2:
        ESYA2[tur](m, ileri, sol, yuk); return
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

def nesne_malzeme(n, ad):
    """nesneler için malzeme: renk, puruz, metal, cam (geçirgen), yayici (ışık), doku (prosedürel: 'karo' fayans, 'saman',
    'tahta')."""
    mat = bpy.data.materials.new(ad); t = Agac(mat)
    if n.get('yayici'):
        e = t('ShaderNodeEmission'); e.inputs['Color'].default_value = (*n.get('renk', (1, 1, 1)), 1); e.inputs['Strength'].default_value = n['yayici']
        t.bag(e.outputs[0], t.out.inputs[0]); return mat
    b = t('ShaderNodeBsdfPrincipled'); renk = n.get('renk', (0.5, 0.5, 0.5))
    b.inputs['Roughness'].default_value = n.get('puruz', 0.5); b.inputs['Metallic'].default_value = n.get('metal', 0.0)
    if n.get('cam'):
        b.inputs['Transmission Weight'].default_value = n['cam']; b.inputs['Roughness'].default_value = n.get('puruz', 0.05)
    doku = n.get('doku')
    if doku == 'karo':   # fayans: kare ızgara, derz koyu
        tc = t('ShaderNodeTexCoord'); br = t('ShaderNodeTexBrick'); br.inputs['Scale'].default_value = n.get('olcekDoku', 8.0)
        br.offset = 0.0; br.inputs['Mortar Size'].default_value = 0.012; br.inputs['Color1'].default_value = (*renk, 1)
        br.inputs['Color2'].default_value = (*[c * 0.93 for c in renk], 1); br.inputs['Mortar'].default_value = (*[c * 0.45 for c in renk], 1)
        br.squash = 1.0; br.squash_frequency = 1
        t.bag(tc.outputs['Object'], br.inputs['Vector']); t.bag(br.outputs['Color'], b.inputs['Base Color'])
        b.inputs['Roughness'].default_value = 0.12
    elif doku in ('saman', 'tahta', 'kumas'):
        tc = t('ShaderNodeTexCoord'); nz = t('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = {'saman': 60.0, 'tahta': 6.0, 'kumas': 120.0}[doku]
        nz.inputs['Detail'].default_value = 8.0
        mp = t('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.0, 1.0, 12.0) if doku == 'saman' else (1.0, 8.0, 1.0)
        t.bag(tc.outputs['Object'], mp.inputs[0]); t.bag(mp.outputs[0], nz.inputs['Vector'])
        cr = t('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = (*[c * 0.6 for c in renk], 1); cr.color_ramp.elements[1].color = (*[min(1, c * 1.25) for c in renk], 1)
        t.bag(nz.outputs['Fac'], cr.inputs['Fac']); t.bag(cr.outputs['Color'], b.inputs['Base Color'])
    else:
        b.inputs['Base Color'].default_value = (*renk, 1)
    t.bag(b.outputs[0], t.out.inputs[0]); return mat


def nesne_ekle(n, i=[0]):
    """Sahnedeki eşya (kapak önerisindeki mekân ve aksesuarlar): tip kutu | silindir | kure | torus | model (public/sahne/model
    ya da $KAPAK_MODEL/<ad>.glb, Poly Haven CC0). konum, boyut / r / derin, don [x,y,z derece], olcek, malzeme alanları;
    'tekrar': {sayi, yay: [dx, dy, dz]} rastgele dağıtılmış kopyalar (ör. yerde mandalinalar, tepside simitler)."""
    i[0] += 1; ad = 'nesne%d' % i[0]
    tek = n.get('tekrar')
    sayi = tek['sayi'] if tek else 1
    mat = None if n['tip'] == 'model' else nesne_malzeme(n, ad)
    for j in range(sayi):
        k = Vector(n.get('konum', (0, 0, 0)))
        if tek: k = k + Vector([R.uniform(-d, d) for d in tek.get('yay', (0.3, 0.3, 0.0))])
        don = [math.radians(x) for x in n.get('don', (0, 0, 0))]
        if tek and tek.get('donRastgele'): don[2] += R.uniform(0, 6.28)
        if n['tip'] == 'kutu':
            bpy.ops.mesh.primitive_cube_add(size=1, location=k, rotation=don); o = bpy.context.active_object; o.scale = n.get('boyut', (0.3, 0.3, 0.3))
            if n.get('pah'): bv = o.modifiers.new('pah', 'BEVEL'); bv.width = n['pah']; bv.segments = 3
        elif n['tip'] == 'silindir':
            bpy.ops.mesh.primitive_cylinder_add(radius=n.get('r', 0.1), depth=n.get('derin', 0.3), location=k, rotation=don, vertices=n.get('kenar', 32)); o = bpy.context.active_object
        elif n['tip'] == 'kure':
            bpy.ops.mesh.primitive_uv_sphere_add(radius=n.get('r', 0.05), location=k, rotation=don, segments=24, ring_count=12); o = bpy.context.active_object
            if n.get('basik'): o.scale = n['basik']
        elif n['tip'] == 'torus':
            bpy.ops.mesh.primitive_torus_add(major_radius=n.get('r', 0.07), minor_radius=n.get('r2', 0.02), location=k, rotation=don); o = bpy.context.active_object
        elif n['tip'] == 'model':
            yol = os.path.join(os.environ.get('KAPAK_MODEL', ''), n['ad'], n['ad'] + '_1k.gltf')
            if not os.path.exists(yol): yol = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'sahne', 'model', n['ad'] + '.glb')
            once = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=yol)
            for o in [o for o in bpy.data.objects if o not in once and o.parent is None]:
                o.location = k; o.rotation_mode = 'XYZ'; o.rotation_euler = don; o.scale = (n.get('olcek', 1),) * 3
                if n.get('renk'):
                    for c in [o] + list(o.children_recursive):
                        if c.type == 'MESH':
                            for sl in c.material_slots: sl.material = nesne_malzeme(n, ad + 'm')
            continue
        else: continue
        o.name = ad; o.data.materials.append(mat)
        if n.get('yumusak', True):
            for pg in o.data.polygons: pg.use_smooth = n['tip'] in ('kure', 'torus', 'silindir')
        if n.get('golgesiz'): o.visible_shadow = False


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
    # bazı avatarların (k17) iskelet kökü glTF'te yukarıda (z 0,92) durur: dinlenme konumu korunur, yoksa karakter batar
    rig.location = rig.location + Vector(kisi.get('konum', (0, 0, 0)))
    rig.rotation_mode = 'XYZ'   # glTF içe aktarımı dörtlü kipte bırakır: Euler dönüşü yoksayılırdı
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
    # saçın küresel normal merkezi (insan_bl.sac_malzeme): gözlerin biraz arkası ve üstü
    _r = kisi['_rig']; _g = (bas_noktasi(_r, 'eye_l') + bas_noktasi(_r, 'eye_r')) / 2
    IB.sac_merkez(kisi['_mesh'], tuple(_g - IB.kemik_ileri(_r, 'head') * 0.075 * _r.scale[2] + Vector((0, 0, 0.03 * _r.scale[2]))))
    if os.environ.get('FOTO_SAC2', '1') == '1':   # tel tel kart kenarları ve uçuşan teller (insan_bl 2b)
        IB.sac_kenar_yaz(kisi['_mesh']); IB.sac_telleri(kisi['_mesh'], kisi)
kamera_kur()   # duruştan sonra gözler biraz yer değiştirir: kadraj yeniden oturtulur

bellek('poz')
for kisi in TARIF['kisiler']:
    # bellek: kullanılmayan (sıfır) şekil anahtarları silinir
    for o in kisi['_mesh']:
        if o.data.shape_keys:
            for kb in list(o.data.shape_keys.key_blocks)[1:]:
                if abs(kb.value) < 1e-4: o.shape_key_remove(kb)
up()

# 4. tur (inceleme 2): plaka kipi — oyunun fotogerçekçi mekân plakasının (scripts/foto/plaka.py: kamera (0, 1.6, 3.8)
# three, 28 mm, 2880x1920, ufuk %40) bir kesiti arka plan olur. Kamera plakanınkiyle aynı yerde ve yönde; kesit, odak
# uzaklığı (28·2880/kesit eni) ve optik eksen kaydırmasıyla tam karşılanır (perspektif birebir). Karakterler saydam
# zeminle (gölge yakalayıcı: temas gölgesi) çizilir; arka plan kapak-plaka.py'de bulanıklaştırılıp altına konur.
PL = SAHNE.get('plaka')
if PL:
    cx0, cy0, cw = PL['kirp'][GORUNUM]; ch = cw * H0 / W0
    cam.location = Vector((0, -3.8, 1.6)); cam.rotation_mode = 'XYZ'; cam.rotation_euler = (math.radians(90), 0, 0)
    cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36.0; cam.data.lens = 28.0 * 2880.0 / cw
    xa, ya = 1440.0 - cx0, 768.0 - cy0           # optik eksenin kesitteki yeri (piksel)
    cam.data.shift_x = (cw / 2 - xa) / cw; cam.data.shift_y = (ya - ch / 2) / cw
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); yak = bpy.context.active_object; yak.name = 'golge_yakalayici'
    yak.is_shadow_catcher = True
# odak: belirtilen karakterin gözleri
odak = KAM.get('odak')
k_odak = next((k for k in TARIF['kisiler'] if k['k'] == odak), TARIF['kisiler'][0])
og = (bas_noktasi(k_odak['_rig'], 'eye_l') + bas_noktasi(k_odak['_rig'], 'eye_r')) / 2
cam.data.dof.use_dof = not SAHNE.get('plaka')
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
for n in SAHNE.get('nesneler', []): nesne_ekle(n)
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
sc.view_settings.look = os.environ.get('KAPAK_LOOK') or SAHNE.get('bakis', 'AgX - Punchy')
sc.view_settings.exposure = SAHNE.get('pozlama', 0.0) + float(os.environ.get('KAPAK_POZ', '0'))
sc.render.film_transparent = bool(SAHNE.get('plaka'))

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
if os.environ.get('KAPAK_BASLAR'):
    # 4. tur: yapay zekâ yüz geçişi (kapak-ai.py) için karakterlerin baş konumları (piksel) ve ölçeği; çizim yapılmaz
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update()
    def px(v):
        c = world_to_camera_view(sc, cam, v); return [c.x * sc.render.resolution_x, (1 - c.y) * sc.render.resolution_y, c.z]
    baslar = []
    for kisi in TARIF['kisiler']:
        r = kisi['_rig']; g = goz_orta(kisi); bas = bas_noktasi(r, 'head')
        a, b = px(g), px(g + Vector((0, 0, 0.1 * r.scale[2])))
        baslar.append({'k': kisi['k'], 'avatar': kisi.get('avatar'), 'cins': kisi.get('cins'), 'yas': kisi.get('yas'), 'goz': a[:2], 'derinlik': a[2], 'ppm': math.hypot(b[0] - a[0], b[1] - a[1]) / (0.1 * r.scale[2]),
                       'odak': kisi is k_odak})
    json.dump({'w': sc.render.resolution_x, 'h': sc.render.resolution_y, 'baslar': baslar}, open(os.environ['KAPAK_BASLAR'], 'w'))
    print('BASLAR', os.environ['KAPAK_BASLAR']); sys.exit(0)
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '8'
if SAHNE.get('plaka'): sc.render.image_settings.color_mode = 'RGBA'
bellek('render oncesi')
sc.render.filepath = CIKTI
if os.environ.get('KAPAK_BLEND'):
    bpy.ops.wm.save_as_mainfile(filepath=os.environ['KAPAK_BLEND'])
    if os.environ.get('KAPAK_SADECE_BLEND'): sys.exit(0)
bpy.ops.render.render(write_still=True)
print('BİTTİ', CIKTI)
