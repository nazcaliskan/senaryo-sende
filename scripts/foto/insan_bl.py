# Fotogerçekçi karakter görüntüleri için Blender yardımcıları (kisi.py kullanır): Rocketbox avatarının Cycles
# malzemeleri (deri: rastgele yürüyüş alt yüzey saçılımı; saç: yumuşak alfalı, anizotropik, ışık geçiren kartlar;
# göz: ıslak kornea; giysi: sheen) ve duruş (kemik döndürme + iki kemikli analitik IK, kapak.py'deki yöntem).
# Renk değiştirme formülleri oyundaki src/insan/malzeme.js ve scripts/kapak/kapak.py ile aynıdır: aynı karakter oyunun
# her görünümünde aynı renktedir.
import bpy, os, math
from mathutils import Vector, Matrix, Quaternion

up = lambda: bpy.context.view_layer.update()


# ---------------------------------------------------------------- düğüm ağacı
class Agac:
    def __init__(self, mat):
        mat.use_nodes = True
        self.n = mat.node_tree.nodes; self.l = mat.node_tree.links
        self.n.clear()
        self.out = self.n.new('ShaderNodeOutputMaterial')

    def __call__(self, tur, **kw):
        d = self.n.new(tur)
        for k, v in kw.items():
            if k.startswith('i_'): d.inputs[k[2:].replace('_', ' ')].default_value = v
            else: setattr(d, k, v)
        return d

    def bag(self, a, b): self.l.new(a, b)


def resim(yol, renk=True):
    im = bpy.data.images.load(yol, check_existing=True)
    im.alpha_mode = 'CHANNEL_PACKED'
    if not renk: im.colorspace_settings.name = 'Non-Color'
    return im


def mixc(t, a, b, fac, tur='MIX'):
    m = t('ShaderNodeMix', data_type='RGBA', blend_type=tur)
    if isinstance(fac, (int, float)): m.inputs[0].default_value = fac
    else: t.bag(fac, m.inputs[0])
    if isinstance(a, tuple): m.inputs[6].default_value = (*a, 1)
    else: t.bag(a, m.inputs[6])
    if isinstance(b, tuple): m.inputs[7].default_value = (*b, 1)
    else: t.bag(b, m.inputs[7])
    return m.outputs[2]


def matf(t, op, a, b=None, c=None, clamp=False):
    m = t('ShaderNodeMath', operation=op, use_clamp=clamp)
    for i, x in enumerate((a, b, c)):
        if x is None: continue
        if isinstance(x, (int, float)): m.inputs[i].default_value = x
        else: t.bag(x, m.inputs[i])
    return m.outputs[0]


def maprange(t, deger, a0, a1, b0, b1, tur='LINEAR'):
    m = t('ShaderNodeMapRange', interpolation_type=tur)
    m.inputs['From Min'].default_value = a0; m.inputs['From Max'].default_value = a1
    m.inputs['To Min'].default_value = b0; m.inputs['To Max'].default_value = b1
    t.bag(deger, m.inputs['Value']); return m.outputs[0]


def boya_uygula(t, renk, maske_kanal, b, yumusak):
    """renk -> hedef × (parlaklık / özgün parlaklık) [saçta oran yumuşatılır], maske kanalı ağırlığıyla (oyundakiyle aynı)."""
    if not b: return renk
    hedef, refL = b
    bw = t('ShaderNodeRGBToBW'); t.bag(renk, bw.inputs[0])
    o = matf(t, 'DIVIDE', bw.outputs[0], max(refL, 0.002))
    if yumusak: o = matf(t, 'MULTIPLY_ADD', o, 0.45, 0.55)
    o = matf(t, 'MINIMUM', o, 2.6)
    vm = t('ShaderNodeVectorMath', operation='SCALE'); vm.inputs[0].default_value = tuple(hedef); t.bag(o, vm.inputs['Scale'])
    return mixc(t, renk, vm.outputs[0], maske_kanal)


# ---------------------------------------------------------------- malzemeler
def deri_malzeme(kisi, bas):
    """Deri + giysi (tek doku, maskeyle ayrılır). Deride: alt yüzey saçılımı (rastgele yürüyüş, deri yarıçapı),
    dokunun ince ayrıntısından gözenek pürüzlülüğü, hafif yağlı (düşük pürüzlü) T bölgesi yerine genel yarı mat ten.
    Giyside: sheen (kumaş tüyü), yüksek pürüzlülük."""
    D, Bo = kisi['doku'], kisi['boya']
    mat = bpy.data.materials.new(('bas_' if bas else 'govde_') + kisi['kimlik']); t = Agac(mat)
    uv = t('ShaderNodeUVMap', uv_map='UVMap')
    tex = t('ShaderNodeTexImage', image=resim(D['bas' if bas else 'govde'])); t.bag(uv.outputs[0], tex.inputs[0])
    mk = t('ShaderNodeTexImage', image=resim(D['maske_bas' if bas else 'maske_govde'], False)); t.bag(uv.outputs[0], mk.inputs[0])
    sm = t('ShaderNodeSeparateColor'); t.bag(mk.outputs[0], sm.inputs[0])
    deri = sm.outputs[0]
    renk = tex.outputs[0]
    # deride doku hafifçe doygunluktan arındırılır (Rocketbox derisi turuncu/pembe; göz kapakları kızıl görünüyordu)
    hsd = t('ShaderNodeHueSaturation'); hsd.inputs['Saturation'].default_value = 0.82; t.bag(renk, hsd.inputs['Color'])
    renk = mixc(t, renk, hsd.outputs[0], deri)
    if bas:
        # göz kapağı / göz altı kızarıklığı: dokuda pişmiş, çok doygun kırmızı-turuncu bölgeler kırpılır (doygunluk
        # 0.5'in üstü sıkıştırılır); yalnızca deride
        hsv = t('ShaderNodeSeparateColor', mode='HSV'); t.bag(renk, hsv.inputs[0])
        s2 = matf(t, 'MINIMUM', hsv.outputs[1], matf(t, 'MULTIPLY_ADD', matf(t, 'MAXIMUM', matf(t, 'SUBTRACT', hsv.outputs[1], 0.5), 0.0), 0.3, 0.5))
        cc = t('ShaderNodeCombineColor', mode='HSV'); t.bag(hsv.outputs[0], cc.inputs[0]); t.bag(s2, cc.inputs[1]); t.bag(hsv.outputs[2], cc.inputs[2])
        renk = mixc(t, renk, cc.outputs[0], deri)
    if Bo.get('ten'): renk = mixc(t, renk, mixc(t, renk, tuple(Bo['ten']), 1.0, 'MULTIPLY'), deri)
    if bas:
        # saç maskesi: dokular.py'nin maskesi tepede (doku üst kenarı, v > 0.86) deri de saç da olmayan boşluklar
        # bırakabiliyor; orada özgün koyu saç kalır, boyalı saçla tepe ortası lekeli görünür. Üst kenarda deri olmayan
        # her yer saç sayılır.
        sx = t('ShaderNodeSeparateXYZ'); t.bag(uv.outputs[0], sx.inputs[0])
        ust = maprange(t, sx.outputs[1], 0.84, 0.88, 0, 1)
        sacm = matf(t, 'MAXIMUM', sm.outputs[1], matf(t, 'MULTIPLY', ust, matf(t, 'SUBTRACT', 1.0, deri, clamp=True)))
        renk = boya_uygula(t, renk, sacm, Bo.get('sacBas'), True)
    else:
        renk = boya_uygula(t, renk, sm.outputs[1], Bo.get('ust'), False)
        renk = boya_uygula(t, renk, sm.outputs[2], Bo.get('alt'), False)
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    # pürüzlülük: deride 0.42-0.5 (dokunun koyu gözenek/kırışık yerleri biraz daha mat), giyside 0.85
    bw = t('ShaderNodeRGBToBW'); t.bag(tex.outputs[0], bw.inputs[0])
    # gözenek ölçeğinde gürültü: pürüzlülük kırılması ve hafif kabartma (deri düz plastik gibi parlamasın)
    tc = t('ShaderNodeTexCoord')
    nz = t('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 900.0; nz.inputs['Detail'].default_value = 4.0
    t.bag(tc.outputs['Object'], nz.inputs['Vector'])
    gozenek = matf(t, 'ADD', maprange(t, bw.outputs[0], 0.05, 0.6, 0.58, 0.44), maprange(t, nz.outputs[0], 0.3, 0.7, -0.08, 0.08))
    # kumaş: dokunun koyu (kıvrım, dikiş) yerleri daha mat
    kumasR = maprange(t, bw.outputs[0], 0.0, 0.5, 0.95, 0.78)
    p = mixc(t, kumasR, gozenek, deri)
    t.bag(p, b.inputs['Roughness'])
    t.bag(matf(t, 'MULTIPLY', deri, 0.6), b.inputs['Subsurface Weight'])
    b.inputs['Subsurface Radius'].default_value = (0.85, 0.42, 0.3)
    b.inputs['Subsurface Scale'].default_value = 0.003
    b.subsurface_method = 'RANDOM_WALK_SKIN'
    b.inputs['Subsurface IOR'].default_value = 1.4
    b.inputs['Subsurface Anisotropy'].default_value = 0.8
    t.bag(maprange(t, deri, 0, 1, 0.5, 0.35), b.inputs['Specular IOR Level'])
    # kumaşta sheen; başta yok (boyalı saç derisi kumaş tüyü gibi beyazımsı parlıyordu)
    if not bas: t.bag(maprange(t, deri, 0, 1, 0.5, 0.0), b.inputs['Sheen Weight'])
    b.inputs['Sheen Roughness'].default_value = 0.45
    # deride ince bir yağ tabakası: çok düşük ağırlıklı, keskin bir kaplama yansıması (balmumu görünümünü kırar)
    t.bag(maprange(t, deri, 0, 1, 0.0, 0.12 if bas else 0.06), b.inputs['Coat Weight'])
    b.inputs['Coat Roughness'].default_value = 0.32
    b.inputs['Coat IOR'].default_value = 1.4
    n = D.get('bas_n' if bas else 'govde_n')
    if n and os.path.exists(n):
        nt = t('ShaderNodeTexImage', image=resim(n, False)); t.bag(uv.outputs[0], nt.inputs[0])
        nm = t('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 1.2
        t.bag(nt.outputs[0], nm.inputs['Color'])
        bp = t('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.04; bp.inputs['Distance'].default_value = 0.0005
        t.bag(nz.outputs[0], bp.inputs['Height']); t.bag(nm.outputs[0], bp.inputs['Normal'])
        t.bag(bp.outputs[0], b.inputs['Normal']); t.bag(nm.outputs[0], b.inputs['Coat Normal'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat


def sac_malzeme(kisi):
    """Saç kartları: alfa yumuşak geçişli (uçlar ince ve yarı saydam), saç doğrultusunda anizotropik parlama, arkadan
    gelen ışığı geçiren ince bir yarı saydamlık (kask gibi tek parça görünmesin)."""
    D, Bo = kisi['doku'], kisi['boya']
    mat = bpy.data.materials.new('sac_' + kisi['kimlik']); t = Agac(mat)
    uv = t('ShaderNodeUVMap', uv_map='UVMap')
    tex = t('ShaderNodeTexImage', image=resim(D['sac'])); t.bag(uv.outputs[0], tex.inputs[0])
    acik = Bo.get('sac') and sum(Bo['sac'][0]) / 3 > 0.12
    if acik:
        # açık (kır, sarı) hedef renkte dokunun koyu kökleri kartları lekeli gösterir (boyalı saç derisi düz açık renk):
        # parlaklık oranı büyük ölçüde düzleştirilir, kartlar saç derisiyle aynı tonda biraz daha açık
        hedef, refL = Bo['sac']
        bw = t('ShaderNodeRGBToBW'); t.bag(tex.outputs[0], bw.inputs[0])
        o = matf(t, 'MINIMUM', matf(t, 'MULTIPLY_ADD', matf(t, 'DIVIDE', bw.outputs[0], max(refL, 0.002)), 0.2, 0.95), 1.6)
        vm = t('ShaderNodeVectorMath', operation='SCALE'); vm.inputs[0].default_value = tuple(hedef); t.bag(o, vm.inputs['Scale'])
        renk = vm.outputs[0]
    else:
        renk = boya_uygula(t, tex.outputs[0], 1.0, Bo.get('sac'), True)
    # saç teli ayrıntısı: dokunun parlaklığından hafif kontrast
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    bw = t('ShaderNodeRGBToBW'); t.bag(tex.outputs[0], bw.inputs[0])
    t.bag(maprange(t, bw.outputs[0], 0.0, 0.2, 0.5, 0.36), b.inputs['Roughness'])
    b.inputs['Specular IOR Level'].default_value = 0.3
    b.inputs['Anisotropic'].default_value = 0.85
    b.inputs['Anisotropic Rotation'].default_value = 0.25
    # saç kartlarında doku "U" doğrultusunda akar: teğet UV'den
    tg = t('ShaderNodeTangent', direction_type='UV_MAP', uv_map='UVMap'); t.bag(tg.outputs[0], b.inputs['Tangent'])
        # Gölgeleme normali: kartların kendi normali ile başın merkezinden dışa doğru (küresel) normalin karışımı. Tek tek
    # kartların köşeli, arkası kararmış görünümü yerine saç bir hacim gibi yumuşakça gölgelenir (oyun motorlarındaki
    # klasik saç kartı yöntemi). Merkez, duruştan sonra sac_merkez() ile yazılır.
    gm = t('ShaderNodeNewGeometry')
    mrk = t('ShaderNodeCombineXYZ'); mrk.name = 'SAC_MERKEZ'
    fark = t('ShaderNodeVectorMath', operation='SUBTRACT'); t.bag(gm.outputs['Position'], fark.inputs[0]); t.bag(mrk.outputs[0], fark.inputs[1])
    kn = t('ShaderNodeVectorMath', operation='NORMALIZE'); t.bag(fark.outputs[0], kn.inputs[0])
    nk = t('ShaderNodeMix', data_type='VECTOR'); nk.inputs[0].default_value = 0.65
    t.bag(gm.outputs['Normal'], nk.inputs[4]); t.bag(kn.outputs[0], nk.inputs[5])
    nn = t('ShaderNodeVectorMath', operation='NORMALIZE'); t.bag(nk.outputs[1], nn.inputs[0])
    t.bag(nn.outputs[0], b.inputs['Normal'])
    tr = t('ShaderNodeBsdfTranslucent'); t.bag(renk, tr.inputs['Color'])
    mx = t('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.1
    t.bag(b.outputs[0], mx.inputs[1]); t.bag(tr.outputs[0], mx.inputs[2])
    # alfa: 0.12-0.75 arası yumuşak (tel uçları incelir); düz alfa kart kenarlarını kesmez
    a = maprange(t, tex.outputs[1], 0.1, 0.75, 0.0, 1.0, 'SMOOTHSTEP')
    # gölge ışınları için kartlar yarı saydam: üst üste binen katmanların birbirine düşürdüğü koyu gölge tepeyi
    # lekeli/kararmış gösteriyordu (gerçek saçta ışık tellerin arasından süzülür)
    lp = t('ShaderNodeLightPath')
    a = matf(t, 'MULTIPLY', a, matf(t, 'MULTIPLY_ADD', lp.outputs['Is Shadow Ray'], -0.6, 1.0))
    sd = t('ShaderNodeBsdfTransparent')
    mx2 = t('ShaderNodeMixShader'); t.bag(a, mx2.inputs[0]); t.bag(sd.outputs[0], mx2.inputs[1]); t.bag(mx.outputs[0], mx2.inputs[2])
    t.bag(mx2.outputs[0], t.out.inputs[0])
    return mat


def goz_malzeme(kisi):
    D, Bo = kisi['doku'], kisi['boya']
    mat = bpy.data.materials.new('goz_' + kisi['kimlik']); t = Agac(mat)
    tex = t('ShaderNodeTexImage', image=resim(D['bas']))
    renk = tex.outputs[0]
    if Bo.get('goz'):
        bw = t('ShaderNodeRGBToBW'); t.bag(renk, bw.inputs[0])
        a = maprange(t, bw.outputs[0], 0.015, 0.06, 0, 1, 'SMOOTHSTEP')
        c = maprange(t, bw.outputs[0], 0.3, 0.5, 1, 0, 'SMOOTHSTEP')
        w = matf(t, 'MULTIPLY', a, c)
        gz = Bo['goz']; ort = sum(gz) / 3
        gz = tuple((c * 0.7 + ort * 0.3) * 0.75 for c in gz)   # iris: daha az doygun ve koyu (sarı "parlayan göz" olmasın)
        vm = t('ShaderNodeVectorMath', operation='SCALE'); vm.inputs[0].default_value = gz; t.bag(matf(t, 'DIVIDE', bw.outputs[0], 0.16), vm.inputs['Scale'])
        renk = mixc(t, renk, vm.outputs[0], w)
    # göz akı kardan beyaz olmasın (gerçek sklera hafif sıcak gri)
    renk = mixc(t, renk, (0.78, 0.74, 0.7), 1.0, 'MULTIPLY')
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.35
    b.inputs['Subsurface Weight'].default_value = 0.3; b.inputs['Subsurface Scale'].default_value = 0.002
    b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.02; b.inputs['Coat IOR'].default_value = 1.38
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat


def ek_malzeme(kisi, ad):
    renk_y, nor_y = kisi['doku']['ek'].get(ad, [None, None])
    mat = bpy.data.materials.new(ad + '_' + kisi['kimlik']); t = Agac(mat)
    b = t('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.5
    if renk_y and os.path.exists(renk_y):
        tex = t('ShaderNodeTexImage', image=resim(renk_y)); t.bag(tex.outputs[0], b.inputs['Base Color'])
        if 'glass' in ad or 'gozluk' in ad: t.bag(tex.outputs[1], b.inputs['Alpha'])
    if nor_y and os.path.exists(nor_y):
        nt = t('ShaderNodeTexImage', image=resim(nor_y, False)); nm = t('ShaderNodeNormalMap'); t.bag(nt.outputs[0], nm.inputs['Color']); t.bag(nm.outputs[0], b.inputs['Normal'])
    t.bag(b.outputs[0], t.out.inputs[0])
    return mat


# ---------------------------------------------------------------- kurulum
def kisi_kur(kisi):
    once = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=kisi['glb'])
    yeni = [o for o in bpy.data.objects if o not in once]
    rig = next(o for o in yeni if o.type == 'ARMATURE')
    meshler = []
    for o in yeni:
        if o.type != 'MESH': continue
        if o.parent is None and o.name.startswith('Icosphere'):
            bpy.data.objects.remove(o); continue
        meshler.append(o)
        for i, slot in enumerate(o.material_slots):
            ad = slot.material.name.split('.')[0] if slot.material else ''
            if ad == 'bas': m = deri_malzeme(kisi, True)
            elif ad == 'govde': m = deri_malzeme(kisi, False)
            elif ad == 'sac' and kisi['doku'].get('sac'): m = sac_malzeme(kisi)
            elif ad == 'goz': m = goz_malzeme(kisi)
            elif ad.startswith('ek_'): m = ek_malzeme(kisi, ad)
            else: continue
            o.material_slots[i].material = m
        for poly in o.data.polygons: poly.use_smooth = True
        # alt bölme (1 düzey, yalnızca çizimde): dirsek ve omuzdaki köşeli siluetler yumuşar (şekil anahtarları ve
        # iskelet bozulmadan, armature'dan sonra uygulanır)
        if not os.environ.get('FOTO_ALTBOLME_YOK') and len(o.data.polygons) > 500:
            sd = o.modifiers.new('altbolme', 'SUBSURF'); sd.levels = 0; sd.render_levels = 1; sd.uv_smooth = 'PRESERVE_BOUNDARIES'
        if 'custom_normal' in o.data.attributes: o.data.attributes.remove(o.data.attributes['custom_normal'])
    o_, en = kisi.get('olcek', 1), kisi.get('en', 1)
    rig.scale = (o_ * en, o_ * en, o_)
    return rig, meshler


def sekil_anahtarlari(meshler):
    """ad -> [şekil anahtarı blokları] (aynı ad birden çok ağda olabilir)."""
    s = {}
    for o in meshler:
        if o.data.shape_keys:
            for kb in o.data.shape_keys.key_blocks[1:]: s.setdefault(kb.name, []).append(kb)
    return s


# ---------------------------------------------------------------- duruş
def pb(rig, ad): return rig.pose.bones[ad]
def bas_noktasi(rig, ad): return rig.matrix_world @ pb(rig, ad).head
def uc_noktasi(rig, ad): return rig.matrix_world @ pb(rig, ad).tail


def dondur(rig, ad, q):
    b = pb(rig, ad); Mw = rig.matrix_world
    qa = (Mw.inverted().to_quaternion() @ q @ Mw.to_quaternion())
    M = b.matrix.copy(); h = M.to_translation()
    b.matrix = Matrix.Translation(h) @ qa.to_matrix().to_4x4() @ Matrix.Translation(-h) @ M
    up()


def eksen_don(rig, ad, eksen, derece):
    if derece and ad in rig.pose.bones: dondur(rig, ad, Quaternion(Vector(eksen).normalized(), math.radians(derece)))


def yonelt(rig, ad, hedef_yon, cocuk=None):
    a = bas_noktasi(rig, ad); b = bas_noktasi(rig, cocuk) if cocuk else uc_noktasi(rig, ad)
    dondur(rig, ad, (b - a).rotation_difference(Vector(hedef_yon)))


def govde_cercevesi(rig):
    q = rig.matrix_world.to_quaternion()
    return q @ Vector((0, -1, 0)), q @ Vector((1, 0, 0)), Vector((0, 0, 1))


def iki_kemik_ik(rig, s, hedef, kutup):
    ust, alt, el = 'upperarm_' + s, 'lowerarm_' + s, 'hand_' + s
    S = bas_noktasi(rig, ust); E = bas_noktasi(rig, alt); W = bas_noktasi(rig, el)
    l1 = (E - S).length; l2 = (W - E).length
    T = Vector(hedef); d = T - S; L = min(d.length, (l1 + l2) * 0.999); dn = d.normalized()
    P = Vector(kutup) - S
    pn = (P - dn * P.dot(dn)).normalized()
    a = math.acos(max(-1, min(1, (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L))))
    E2 = S + (dn * math.cos(a) + pn * math.sin(a)) * l1
    dondur(rig, ust, (E - S).rotation_difference(E2 - S))
    E = bas_noktasi(rig, alt); W = bas_noktasi(rig, el)
    dondur(rig, alt, (W - E).rotation_difference(S + dn * L - E))


def kol_burul(rig, s, derece):
    a = bas_noktasi(rig, 'lowerarm_' + s); b = bas_noktasi(rig, 'hand_' + s)
    eksen_don(rig, 'lowerarm_' + s, b - a, derece)


def parmaklar(rig, s, kivrim, bas=0.3):
    def P(n): return bas_noktasi(rig, n + '_' + s)
    for f, ek in (('index', -0.15), ('middle', 0), ('ring', 0.1), ('pinky', 0.22)):
        for n, c in (('01', 0.7), ('02', 1.0), ('03', 0.7)):
            ad = f + '_' + n + '_' + s
            if ad not in rig.pose.bones: continue
            boy = (P('middle_02') - P('middle_01')).normalized(); en = (P('index_01') - P('pinky_01')).normalized()
            avuc = boy.cross(en).normalized() * (1 if s == 'l' else -1)
            sonraki = f + '_0' + str(int(n) + 1) + '_' + s
            yon = ((bas_noktasi(rig, sonraki) if sonraki in rig.pose.bones else uc_noktasi(rig, ad)) - bas_noktasi(rig, ad)).normalized()
            eksen_don(rig, ad, yon.cross(avuc).normalized(), (kivrim * (1 + ek)) * c)
    for n, c in (('01', 0.4), ('02', 0.6), ('03', 0.5)):
        ad = 'thumb_' + n + '_' + s
        if ad not in rig.pose.bones: continue
        boy = (P('middle_02') - P('middle_01')).normalized(); en = (P('index_01') - P('pinky_01')).normalized()
        avuc = boy.cross(en).normalized() * (1 if s == 'l' else -1)
        yon = (uc_noktasi(rig, ad) - bas_noktasi(rig, ad)).normalized()
        eksen_don(rig, ad, yon.cross(avuc).normalized(), bas * 100 * c)


def kemik_ileri(rig, ad):
    b = pb(rig, ad)
    d = (b.matrix @ b.bone.matrix_local.inverted()).to_quaternion()
    return rig.matrix_world.to_quaternion() @ d @ Vector((0, -1, 0))


def bak(rig, hedef, guc=1.0, gozler=True, goz_hedef=None):
    ileri, sol, yuk = govde_cercevesi(rig)
    for ad, pay in (('neck_01', 0.35 * guc), ('head', 0.65 / (1 - 0.35 * guc) * guc if guc < 1 else 1.0)):
        g = (bas_noktasi(rig, 'eye_l') + bas_noktasi(rig, 'eye_r')) / 2
        simdi = kemik_ileri(rig, 'head')
        q = simdi.rotation_difference((Vector(hedef) - g).normalized())
        dondur(rig, ad, Quaternion().slerp(q, min(1, pay)))
    if gozler:
        h = Vector(goz_hedef or hedef)
        for s in ('l', 'r'):
            g = bas_noktasi(rig, 'eye_' + s)
            dondur(rig, 'eye_' + s, kemik_ileri(rig, 'eye_' + s).rotation_difference((h - g).normalized()))


def kollar_uygula(rig, kollar):
    """Kol duruşları: serbest (yanlarda, dirsek hafif bükük), onde (eller önde kavuşmuş), cep, kalca, kavus."""
    ileri, sol, yuk = govde_cercevesi(rig)
    pel = bas_noktasi(rig, 'pelvis'); gog = bas_noktasi(rig, 'spine_03'); oz = rig.scale[2]
    def nok(baz, x, y, z): return baz + sol * x * oz + ileri * y * oz + yuk * z * oz
    for s, sg in (('l', 1), ('r', -1)):
        k = kollar[s]
        if k == 'serbest':
            iki_kemik_ik(rig, s, nok(pel, sg * 0.215, 0.1, -0.11), nok(pel, sg * 0.3, -0.6, 0.3)); kol_burul(rig, s, sg * -18)   # dirsek hafif bükük, el önde
            parmaklar(rig, s, 24, 0.25)
        elif k == 'onde':   # eller karın önünde üst üste
            ust = s == 'r'
            # bilek karın önünde (gövdenin 25 cm önü, kalçanın 6 cm altı): kol gövdeye girmesin
            iki_kemik_ik(rig, s, nok(pel, sg * 0.035, 0.25 + (0.02 if ust else 0), -0.06 + (0.025 if ust else 0)), nok(pel, sg * 0.45, -0.1, 0.3))
            kol_burul(rig, s, sg * 40)
            yonelt(rig, 'hand_' + s, (-sol * sg) * 0.9 + ileri * 0.15 - yuk * 0.4, 'middle_01_' + s)
            parmaklar(rig, s, 30, 0.2)
        elif k == 'cep':
            iki_kemik_ik(rig, s, nok(pel, sg * 0.165, 0.065, -0.035), nok(pel, sg * 0.55, -0.35, 0.3)); kol_burul(rig, s, sg * 25)
            parmaklar(rig, s, 25, 0.2)
            yonelt(rig, 'hand_' + s, (nok(pel, sg * 0.14, 0.09, -0.16) - bas_noktasi(rig, 'hand_' + s)), 'middle_01_' + s)
        elif k == 'kalca':
            iki_kemik_ik(rig, s, nok(pel, sg * 0.2, 0.01, 0.07), nok(pel, sg * 0.7, -0.25, 0.25)); kol_burul(rig, s, sg * 70)
            yonelt(rig, 'hand_' + s, nok(pel, sg * 0.12, 0.06, 0.02) - bas_noktasi(rig, 'hand_' + s), 'middle_01_' + s)
            parmaklar(rig, s, 15, 0.1)
        elif k == 'kavus':
            ust = s == 'r'
            iki_kemik_ik(rig, s, nok(gog, -sg * 0.1, 0.17 + (0.03 if ust else 0), -0.02 + (0.035 if ust else -0.01)), nok(gog, sg * 0.5, 0.6, -0.2))
            kol_burul(rig, s, sg * (40 if ust else 15))
            yonelt(rig, 'hand_' + s, (-sol * sg) * 0.55 + ileri * -1.0 + yuk * (0.2 if ust else -0.05), 'middle_01_' + s)
            parmaklar(rig, s, 60 if ust else 70, 0.3)


def kontrapost(rig, agirlik=1.0):
    """Ağırlık bir bacakta: kalça hafif yana kayar ve eğilir, diğer diz bükülür, omuzlar ters yöne hafif eğilir."""
    ileri, sol, yuk = govde_cercevesi(rig)
    eksen_don(rig, 'thigh_l', ileri, 2.0); eksen_don(rig, 'thigh_r', ileri, 2.0)
    yan = 'r' if agirlik > 0 else 'l'
    eksen_don(rig, 'thigh_' + yan, sol, -5); eksen_don(rig, 'calf_' + yan, sol, 10)
    eksen_don(rig, 'pelvis', ileri, -2.2 * agirlik)
    for ad, pay in (('spine_01', 0.4), ('spine_02', 0.3), ('spine_03', 0.3)):
        eksen_don(rig, ad, ileri, 2.6 * agirlik * pay)


def sac_merkez(meshler, merkez):
    """Saç malzemelerinin küresel normal merkezi (dünya koordinatı; duruştan sonra)."""
    for o in meshler:
        for sl in o.material_slots:
            m = sl.material
            if m and m.node_tree and 'SAC_MERKEZ' in m.node_tree.nodes:
                n = m.node_tree.nodes['SAC_MERKEZ']
                n.inputs[0].default_value, n.inputs[1].default_value, n.inputs[2].default_value = merkez
