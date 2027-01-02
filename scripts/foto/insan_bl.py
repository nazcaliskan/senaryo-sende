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


def matf_vec(t, renk, k):
    """renk × k (k: tek değerli çıkış)"""
    vm = t('ShaderNodeVectorMath', operation='SCALE'); t.bag(renk, vm.inputs[0]); t.bag(k, vm.inputs['Scale'])
    return vm.outputs[0]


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
    if yumusak:
        # 4. tur: saçta tel kontrastı oranın üssüyle (0,75) korunur; eskiden 0,45·oran+0,55 düz bir "bone" gibi
        # gösteriyordu. Doygun hedef renk (2D paletin canlı kızılı/sarısı) %25 parlaklığına çekilir: boyalı saç gibi.
        o = matf(t, 'POWER', o, 0.75)
        L_ = 0.2126 * hedef[0] + 0.7152 * hedef[1] + 0.0722 * hedef[2]
        hedef = [0.75 * c + 0.25 * L_ for c in hedef]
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
    hsd = t('ShaderNodeHueSaturation'); hsd.inputs['Saturation'].default_value = float(os.environ.get('FOTO_TEN_DOY', '0.95')); t.bag(renk, hsd.inputs['Color'])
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
        # iç giysi (balıkçı yaka vb.) ayrı maskeyle (doku.maske_ic, R kanalı) ve ayrı renkle (boya.ic): kıyafet çeşitlemesi
        if D.get('maske_ic') and Bo.get('ic'):
            mk2 = t('ShaderNodeTexImage', image=resim(D['maske_ic'], False)); t.bag(uv.outputs[0], mk2.inputs[0])
            sm2 = t('ShaderNodeSeparateColor'); t.bag(mk2.outputs[0], sm2.inputs[0])
            renk = boya_uygula(t, renk, sm2.outputs[0], Bo.get('ic'), False)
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
    b.subsurface_method = os.environ.get('FOTO_SSS', 'RANDOM_WALK_SKIN')
    b.inputs['Subsurface IOR'].default_value = 1.4
    b.inputs['Subsurface Anisotropy'].default_value = 0.8
    t.bag(maprange(t, deri, 0, 1, 0.5, 0.35), b.inputs['Specular IOR Level'])
    # kumaşta sheen; başta yok (boyalı saç derisi kumaş tüyü gibi beyazımsı parlıyordu)
    # Sheen: beyaz renkli ve güçlü (0.5) iken koyu kumaşı (siyah takım, koyu gömlek) gri/bej bir tül gibi açıyordu.
    # Gerçek yün/pamukta hafif ve kumaşın kendi renginde.
    SH = float(os.environ.get('FOTO_SHEEN', '0.15'))
    if not bas:
        t.bag(maprange(t, deri, 0, 1, SH, 0.0), b.inputs['Sheen Weight'])
        t.bag(mixc(t, renk, (1, 1, 1), float(os.environ.get('FOTO_SHEEN_TINT', '0.3'))), b.inputs['Sheen Tint'])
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
        L_ = 0.2126 * hedef[0] + 0.7152 * hedef[1] + 0.0722 * hedef[2]
        hedef = [0.75 * c + 0.25 * L_ for c in hedef]     # 4. tur: canlı sarı -> doğal sarışın
        bw = t('ShaderNodeRGBToBW'); t.bag(tex.outputs[0], bw.inputs[0])
        o = matf(t, 'MINIMUM', matf(t, 'MULTIPLY_ADD', matf(t, 'DIVIDE', bw.outputs[0], max(refL, 0.002)), 0.35, 0.85), 1.6)
        vm = t('ShaderNodeVectorMath', operation='SCALE'); vm.inputs[0].default_value = tuple(hedef); t.bag(o, vm.inputs['Scale'])
        renk = vm.outputs[0]
    else:
        renk = boya_uygula(t, tex.outputs[0], 1.0, Bo.get('sac'), True)
    # 2. tur: tel tel ayrışma (kartlar miğfer gibi düz görünmesin). Teller dokuda U doğrultusunda akar: V boyunca çok
    # sık, U boyunca seyrek bir gürültü her teli biraz açık/koyu yapar (renk ±%15, hafif kabartma, uçlarda alfa eşiği).
    # Katmanların arası ortam kapatmasıyla koyulaşır (kökler ve iç katmanlar koyu, dış teller parlak: derinlik).
    uvm = t('ShaderNodeMapping'); uvm.inputs['Scale'].default_value = (3.0, 420.0, 1.0); t.bag(uv.outputs[0], uvm.inputs[0])
    tel = t('ShaderNodeTexNoise'); tel.inputs['Scale'].default_value = 1.0; tel.inputs['Detail'].default_value = 3.0; tel.inputs['Roughness'].default_value = 0.6
    t.bag(uvm.outputs[0], tel.inputs['Vector'])
    telk = maprange(t, tel.outputs[0], 0.3, 0.7, 0.0, 1.0)
    renk = mixc(t, renk, matf_vec(t, renk, matf(t, 'MULTIPLY_ADD', telk, 0.32, 0.84)), 1.0)
    if os.environ.get('FOTO_SAC_AO', '1') == '1':
        ao = t('ShaderNodeAmbientOcclusion', only_local=True, samples=int(os.environ.get('FOTO_SAC_AO_N', '4'))); ao.inputs['Distance'].default_value = 0.035
        renk = mixc(t, renk, matf_vec(t, renk, matf(t, 'MULTIPLY_ADD', ao.outputs['AO'], 0.6, 0.4)), 1.0)
    b = t('ShaderNodeBsdfPrincipled'); t.bag(renk, b.inputs['Base Color'])
    bw = t('ShaderNodeRGBToBW'); t.bag(tex.outputs[0], bw.inputs[0])
    t.bag(maprange(t, bw.outputs[0], 0.0, 0.2, 0.5, 0.36), b.inputs['Roughness'])
    b.inputs['Specular IOR Level'].default_value = 0.3
    if os.environ.get('FOTO_SAC2', '1') == '1':
        # tepe: yukarı bakan yerlerde parlama daha az (ışık tepeden geldiğinde kask gibi parlıyordu)
        gn = t('ShaderNodeNewGeometry'); gz = t('ShaderNodeSeparateXYZ'); t.bag(gn.outputs['Normal'], gz.inputs[0])
        t.bag(maprange(t, gz.outputs['Z'], 0.2, 0.9, 0.3, 0.14), b.inputs['Specular IOR Level'])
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
    bp = t('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.35; bp.inputs['Distance'].default_value = 0.0004
    t.bag(telk, bp.inputs['Height']); t.bag(nn.outputs[0], bp.inputs['Normal'])
    t.bag(bp.outputs[0], b.inputs['Normal'])
    tr = t('ShaderNodeBsdfTranslucent'); t.bag(renk, tr.inputs['Color'])
    mx = t('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.1
    t.bag(b.outputs[0], mx.inputs[1]); t.bag(tr.outputs[0], mx.inputs[2])
    # alfa: 0.12-0.75 arası yumuşak (tel uçları incelir); düz alfa kart kenarlarını kesmez
    a = maprange(t, tex.outputs[1], 0.1, 0.75, 0.0, 1.0, 'SMOOTHSTEP')
    if os.environ.get('FOTO_SAC2', '1') == '1':
        # 2b: kask görünümünü kırmak için kart kenarları (alın çizgisi, tepe silueti dahil) ve kameraya yan bakan yerler
        # tel tel aşınır: 'sac_kenar' (kartın kenarına 2 cm içinde 1→0, sac_kenar_yaz) ile yüzeyin bakış açısı, ince bir
        # tel gürültüsüyle eşiklenir. Kenarda tellerin ~%30'u kalır, iç bölge aynen.
        uvm2 = t('ShaderNodeMapping'); uvm2.inputs['Scale'].default_value = (5.0, 900.0, 1.0); uvm2.inputs['Location'].default_value = (0.37, 0.11, 0.5)
        t.bag(uv.outputs[0], uvm2.inputs[0])
        tel2 = t('ShaderNodeTexNoise'); tel2.inputs['Scale'].default_value = 1.0; tel2.inputs['Detail'].default_value = 2.0
        t.bag(uvm2.outputs[0], tel2.inputs['Vector'])
        n2 = maprange(t, tel2.outputs[0], 0.35, 0.65, 0.0, 1.0)
        ka = t('ShaderNodeAttribute', attribute_name='sac_kenar')
        lw = t('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.5
        sil = maprange(t, lw.outputs['Facing'], 0.3, 0.85, 0.0, float(os.environ.get('FOTO_SAC_SIL', '1.0')), 'SMOOTHSTEP')
        e = matf(t, 'MAXIMUM', ka.outputs['Fac'], sil)
        keep = maprange(t, matf(t, 'ADD', n2, matf(t, 'SUBTRACT', 1.0, e)), 0.7, 0.86, 0.0, 1.0)
        a = matf(t, 'MULTIPLY', a, keep)
    # tel uçları: alfa eşiği tel tel değişir (kart kenarı düz bir çizgi gibi kesilmez, uçlar lif lif incelir)
    a = matf(t, 'MULTIPLY', a, maprange(t, matf(t, 'SUBTRACT', tex.outputs[1], matf(t, 'MULTIPLY', telk, 0.35)), 0.05, 0.3, 0.0, 1.0))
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
    if kisi.get('govde_kaynak'): kiyafet_tak(kisi, rig, meshler)
    o_, en = kisi.get('olcek', 1), kisi.get('en', 1)
    rig.scale = (o_ * en, o_ * en, o_)
    return rig, meshler


def _yuz_sil(o, sil):
    """o ağından malzeme adı sil(ad) doğru olan yüzleri (ve boşta kalan köşeleri) siler; şekil anahtarları korunur."""
    import bmesh
    adlar = [sl.material.name.split('.')[0] if sl.material else '' for sl in o.material_slots]
    bm = bmesh.new(); bm.from_mesh(o.data)
    yuzler = [f for f in bm.faces if sil(adlar[f.material_index] if f.material_index < len(adlar) else '')]
    bmesh.ops.delete(bm, geom=yuzler, context='FACES')
    bm.to_mesh(o.data); bm.free(); o.data.update()


def kiyafet_tak(kisi, rig, meshler):
    """4. tur kıyafet seçimi: Rocketbox avatarlarının iskeleti cinsiyet içinde birebir aynı (kemik dinlenme konumları
    özdeş); bir avatarın başı (bas, saç, göz, gözlük) başka bir avatarın gövdesiyle (govde: giysi, eller) birleştirilir.
    Kaynak gövde, kendi dokuları ve boyama maskesiyle, bu karakterin iskeletine bağlanır; gövde derisi (eller, boyun,
    göğüs) bu karakterin tenine çekilir (kisi['govde_kaynak']['boya']['ten'] çarpanı, kisi-hazirla.mjs)."""
    gk = kisi['govde_kaynak']
    k2 = dict(kisi); k2['doku'] = {**kisi['doku'], **gk['doku']}; k2['boya'] = {**kisi['boya'], **gk.get('boya', {})}
    k2['kimlik'] = kisi['kimlik'] + '_k'
    once = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=gk['glb'])
    yeni = [o for o in bpy.data.objects if o not in once]
    rig2 = next(o for o in yeni if o.type == 'ARMATURE')
    for o in list(yeni):
        if o.type != 'MESH': continue
        if o.name.startswith('Icosphere') or not any(sl.material and sl.material.name.split('.')[0] == 'govde' for sl in o.material_slots):
            bpy.data.objects.remove(o); continue
        _yuz_sil(o, lambda ad: ad != 'govde')
        for i, slot in enumerate(o.material_slots):
            if slot.material and slot.material.name.split('.')[0] == 'govde': o.material_slots[i].material = deri_malzeme(k2, False)
        for poly in o.data.polygons: poly.use_smooth = True
        mw = o.matrix_world.copy(); o.parent = rig; o.matrix_world = mw
        for md in o.modifiers:
            if md.type == 'ARMATURE': md.object = rig
        if not os.environ.get('FOTO_ALTBOLME_YOK') and len(o.data.polygons) > 500:
            sd = o.modifiers.new('altbolme', 'SUBSURF'); sd.levels = 0; sd.render_levels = 1; sd.uv_smooth = 'PRESERVE_BOUNDARIES'
        if 'custom_normal' in o.data.attributes: o.data.attributes.remove(o.data.attributes['custom_normal'])
        o['kiyafet'] = 1
        meshler.append(o)
    bpy.data.objects.remove(rig2)
    # kendi gövdesi (giysi ve eller) silinir
    for o in meshler:
        if not o.get('kiyafet'): _yuz_sil(o, lambda ad: ad.startswith('govde_'))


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


def parmaklar(rig, s, kivrim, bas=0.3, toplu=1.0):
    """Doğal el: kıvrım işaret parmağından serçeye artar (gevşek elde serçe en kıvrık), uç boğumlar daha az; parmaklar
    yana açılmaz (Rocketbox'ın dinlenme duruşunda parmaklar yelpaze gibi açık: 'toplu' ile birbirine yaklaşır)."""
    def P(n): return bas_noktasi(rig, n + '_' + s)
    def avuc_():
        boy = (P('middle_02') - P('middle_01')).normalized(); en = (P('index_01') - P('pinky_01')).normalized()
        return boy.cross(en).normalized() * (1 if s == 'l' else -1)
    # 1) parmakları topla: kök boğum avuç normali çevresinde orta parmağa doğru döner
    for f, aci in (('index', 5.0), ('ring', -4.0), ('pinky', -9.0)):
        ad = f + '_01_' + s
        if ad not in rig.pose.bones or 'middle_01_' + s not in rig.pose.bones: continue
        # dönüş yönü: parmak ucunu orta parmağın ucuna yaklaştıran yön (ölçülür, işaret kuralına güvenilmez)
        n = avuc_(); a = bas_noktasi(rig, ad); uc = uc_noktasi(rig, ad); m_uc = uc_noktasi(rig, 'middle_01_' + s)
        yon = (uc - a); hedef = (m_uc - a)
        isaret = 1 if yon.cross(hedef).dot(n) > 0 else -1
        eksen_don(rig, ad, n, isaret * abs(aci) * toplu)
    # 2) kıvrım
    for f, ek in (('index', -0.25), ('middle', 0.0), ('ring', 0.15), ('pinky', 0.32)):
        for n_, c in (('01', 0.65), ('02', 1.0), ('03', 0.6)):
            ad = f + '_' + n_ + '_' + s
            if ad not in rig.pose.bones: continue
            avuc = avuc_()
            sonraki = f + '_0' + str(int(n_) + 1) + '_' + s
            yon = ((bas_noktasi(rig, sonraki) if sonraki in rig.pose.bones else uc_noktasi(rig, ad)) - bas_noktasi(rig, ad)).normalized()
            eksen_don(rig, ad, yon.cross(avuc).normalized(), (kivrim * (1 + ek)) * c)
    for n_, c in (('01', 0.4), ('02', 0.6), ('03', 0.5)):
        ad = 'thumb_' + n_ + '_' + s
        if ad not in rig.pose.bones: continue
        avuc = avuc_()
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
    """Kol duruşları: serbest (yanlarda, dirsek bükük), onde (eller önde kavuşmuş), cep, kalca, kavus, arka, telefon."""
    ileri, sol, yuk = govde_cercevesi(rig)
    pel = bas_noktasi(rig, 'pelvis'); gog = bas_noktasi(rig, 'spine_03'); oz = rig.scale[2]
    def nok(baz, x, y, z): return baz + sol * x * oz + ileri * y * oz + yuk * z * oz
    for s, sg in (('l', 1), ('r', -1)):
        k = kollar[s]
        if k == 'serbest':
            # dirsek bükük, el uyluğun önünde; iki yan biraz farklı (dik ve simetrik "manken" duruşu olmasın)
            fark = 0.025 if s == 'l' else -0.01
            if 'kalca' in kollar.values() and os.environ.get('FOTO_DUZKOL', '1') == '1':
                # öteki el kalçadayken bu kol neredeyse düz sarkar: bilek uyluğun yanında, dirsek gövdeye yakın ve geriye
                # (bükük, dışa açık dirsek önden "iki el kalçada" gibi okunuyordu)
                iki_kemik_ik(rig, s, nok(pel, sg * 0.2, 0.025, -0.16), nok(pel, sg * 0.22, -0.6, 0.35)); kol_burul(rig, s, sg * 8)
            else:
                iki_kemik_ik(rig, s, nok(pel, sg * 0.215, 0.13 + fark, -0.09 + fark), nok(pel, sg * 0.3, -0.6, 0.3)); kol_burul(rig, s, sg * float(os.environ.get('FOTO_SB', '20')))
            yonelt(rig, 'hand_' + s, (-sol * sg) * 0.25 + ileri * 0.25 - yuk * 1.0, 'middle_01_' + s)
            # gevşek el: FOTO_GEVSEK<1 parmakları açar (tam kıvrımda el pençe gibi okunuyordu)
            G = float(os.environ.get('FOTO_GEVSEK', '0.5'))
            parmaklar(rig, s, (30 if s == 'l' else 24) * G, 0.22 * (0.5 + 0.5 * G))
        elif k == 'onde':   # eller karın önünde üst üste
            ust = s == 'r'
            # bilek karın önünde (gövdenin 25 cm önü, kalçanın 6 cm altı): kol gövdeye girmesin
            iki_kemik_ik(rig, s, nok(pel, sg * 0.035, 0.25 + (0.02 if ust else 0), -0.06 + (0.025 if ust else 0)), nok(pel, sg * 0.45, -0.1, 0.3))
            kol_burul(rig, s, sg * 40)
            yonelt(rig, 'hand_' + s, (-sol * sg) * 0.9 + ileri * 0.15 - yuk * 0.4, 'middle_01_' + s)
            parmaklar(rig, s, 30, 0.2)
        elif k == 'cep':
            # el cepte: bilek cep ağzında, el aşağı ve içe, parmaklar kumaşın içinde kalır (kemerin üstünde durmaz)
            # bilek cep ağzının biraz altında, el iyice cebe batar: yalnızca bilek ve başparmak görünür; dirsek dışarıda
            iki_kemik_ik(rig, s, nok(pel, sg * 0.175, 0.06, -0.03), nok(pel, sg * 0.7, -0.6, 0.25)); kol_burul(rig, s, sg * 25)
            parmaklar(rig, s, 25, 0.15)
            yonelt(rig, 'hand_' + s, (nok(pel, sg * 0.12, -0.02, -0.17) - bas_noktasi(rig, 'hand_' + s)), 'middle_01_' + s)
        elif k == 'kalca':
            # el kalçanın önünde (avuç belde, parmaklar öne-aşağı), dirsek dışarıda: görüntüde el görünür, arkaya kaçmaz
            if CEKET[0]:
                # ceketlilerde el ceket eteğinde kayboluyordu: el bel hizasında, dirsek daha dışarıda (jest okunur)
                iki_kemik_ik(rig, s, nok(pel, sg * 0.2, 0.075, 0.17), nok(pel, sg * 1.0, -0.15, 0.35)); kol_burul(rig, s, sg * 60)
                yonelt(rig, 'hand_' + s, nok(pel, sg * 0.11, 0.14, 0.08) - bas_noktasi(rig, 'hand_' + s), 'middle_01_' + s)
            else:
                iki_kemik_ik(rig, s, nok(pel, sg * 0.19, 0.07, 0.09), nok(pel, sg * 0.75, -0.1, 0.3)); kol_burul(rig, s, sg * 55)
                yonelt(rig, 'hand_' + s, nok(pel, sg * 0.1, 0.13, 0.0) - bas_noktasi(rig, 'hand_' + s), 'middle_01_' + s)
            parmaklar(rig, s, 15, 0.1)
        elif k == 'telefon':   # telefon elde, karın önünde (ekranı yukarı-öne dönük), dirsek gövdeye yakın
            iki_kemik_ik(rig, s, nok(pel, sg * 0.1, 0.24, 0.19), nok(pel, sg * 0.45, -0.3, -0.1))
            yonelt(rig, 'hand_' + s, (-sol * sg) * 0.35 + ileri * 0.9 + yuk * 0.12, 'middle_01_' + s)
            kol_burul(rig, s, sg * float(os.environ.get('FOTO_TEL_BURUL', '-70')))
            parmaklar(rig, s, 38, 0.35)
        elif k == 'arka':   # eller arkada kavuşmuş (bilekler kalçanın arkasında), omuzlar hafif geride
            iki_kemik_ik(rig, s, nok(pel, sg * 0.07, -0.16, -0.01 + (0.02 if s == 'r' else 0)), nok(pel, sg * 0.45, 0.2, 0.3))
            kol_burul(rig, s, sg * -30)
            parmaklar(rig, s, 35, 0.25)
        elif k == 'kavus':
            # kollar kavuşmuş ama "üst üste iki kütük" olmasın: kollar biraz aşağıda, önkollar çapraz açılı;
            # üstteki elin parmakları karşı pazının üstünde, alttaki el karşı kolun altına (koltuk altına) girer
            ust = s == 'r'
            if ust:
                bilek = nok(gog, -sg * 0.09, 0.19, -0.06)
                yon = (-sol * sg) * 0.6 + ileri * -0.8 + yuk * 0.45
            else:
                bilek = nok(gog, -sg * 0.12, 0.13, -0.13)
                yon = (-sol * sg) * 0.5 + ileri * -1.0 + yuk * 0.25
            iki_kemik_ik(rig, s, bilek, nok(gog, sg * 0.5, 0.5, -0.45))
            kol_burul(rig, s, sg * (40 if ust else 20))
            yonelt(rig, 'hand_' + s, yon, 'middle_01_' + s)
            parmaklar(rig, s, 35 if ust else 75, 0.25 if ust else 0.35)


CEKET = [False]   # kisi.py: ceketli/takım elbiseli karakter (kalçada el bel hizasında)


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


def avuc_normali(rig, s):
    def P(n): return bas_noktasi(rig, n + '_' + s)
    boy = (P('middle_02') - P('middle_01')).normalized(); en = (P('index_01') - P('pinky_01')).normalized()
    return boy.cross(en).normalized() * (1 if s == 'l' else -1)


def telefon_kur(rig, s):
    """Elde telefon: köşeleri yuvarlatılmış ince kutu (koyu cam/metal), avucun üstünde, parmak doğrultusunda."""
    oz = rig.scale[2]
    el = bas_noktasi(rig, 'hand_' + s); mo = bas_noktasi(rig, 'middle_01_' + s)
    ileri_ = (mo - el).normalized(); n = avuc_normali(rig, s) * float(os.environ.get('FOTO_TEL_YON', '1'))
    yan = ileri_.cross(n).normalized(); ileri_ = n.cross(yan).normalized()
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object; o.name = 'telefon'
    o.data.transform(Matrix.Diagonal((0.072 * oz, 0.148 * oz, 0.0085 * oz, 1)))
    bv = o.modifiers.new('pah', 'BEVEL'); bv.width = 0.0035 * oz; bv.segments = 4; bv.limit_method = 'NONE'
    M = Matrix((yan, ileri_, n)).transposed()
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = M.to_quaternion()
    o.location = el + ileri_ * 0.06 * oz + n * 0.012 * oz
    m = bpy.data.materials.new('telefon'); t = Agac(m)
    b = t('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.012, 0.012, 0.014, 1)
    b.inputs['Roughness'].default_value = 0.18; b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.03
    t.bag(b.outputs[0], t.out.inputs[0])
    o.data.materials.append(m)
    for p_ in o.data.polygons: p_.use_smooth = False
    return o


def sac_kenar_yaz(meshler, mesafe=0.02):
    """Saç malzemeli yüzlerin her köşesine 'sac_kenar' (nokta) özniteliği: saç bölgesinin sınırında (kart kenarı, alın
    çizgisi) 1, sınırdan 'mesafe' içeride 0 (kenarlar boyunca en kısa yol). Saç olmayan köşelerde 0."""
    import bmesh
    for o in meshler:
        idx = [i for i, sl in enumerate(o.material_slots) if sl.material and sl.material.name.startswith('sac_')]
        if not idx: continue
        bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
        sac_v = set(); sinir = set()
        for f in bm.faces:
            if f.material_index in idx:
                for v in f.verts: sac_v.add(v.index)
        for e in bm.edges:
            n = sum(1 for f in e.link_faces if f.material_index in idx)
            if n == 1:
                for v in e.verts: sinir.add(v.index)
        import heapq
        d = {i: 0.0 for i in sinir}; q = [(0.0, i) for i in sinir]
        while q:
            dd, i = heapq.heappop(q)
            if dd > d.get(i, 9) or dd > mesafe: continue
            v = bm.verts[i]
            for e in v.link_edges:
                w = e.other_vert(v)
                if w.index not in sac_v: continue
                nd = dd + e.calc_length()
                if nd < d.get(w.index, 9): d[w.index] = nd; heapq.heappush(q, (nd, w.index))
        bm.free()
        at = o.data.attributes.get('sac_kenar') or o.data.attributes.new('sac_kenar', 'FLOAT', 'POINT')
        vals = [0.0] * len(o.data.vertices)
        for i, dd in d.items():
            if i in sac_v: vals[i] = max(0.0, 1.0 - dd / mesafe)
        at.data.foreach_set('value', vals)


def sac_telleri(meshler, kisi, adet=70, boy=0.012):
    """Uçuşan teller: saç yüzlerinden çıkan kısa, ince eğri teller (Cycles saç BSDF'i, saçın ortalama renginde)."""
    import bmesh
    for o in meshler:
        idx = [i for i, sl in enumerate(o.material_slots) if sl.material and sl.material.name.startswith('sac_')]
        if not idx: continue
        vg = o.vertex_groups.get('sac_vg') or o.vertex_groups.new(name='sac_vg')
        vs = sorted({v for p in o.data.polygons if p.material_index in idx for v in p.vertices})
        if not vs: continue
        # yalnızca başın üst yarısı (tepe ve yanlar; kuyruk/omuzdaki saçtan iğne gibi teller çıkmasın)
        Mw = o.matrix_world; zs = [(Mw @ o.data.vertices[v].co).z for v in vs]; zmax = max(zs)
        for v, z in zip(vs, zs):
            w = max(0.0, min(1.0, 1 - (zmax - z) / 0.09))
            if w > 0: vg.add([v], w, 'REPLACE')
        # renk: dokunun opak piksellerinin ortalaması (boyanmışsa hedef renk)
        Bo = kisi['boya']
        if Bo.get('sac'): renk = tuple(Bo['sac'][0])
        else:
            im = resim(kisi['doku']['sac']); px = list(im.pixels[:])
            r = g = b = n = 0.0
            for k in range(0, len(px), 4 * 97):
                if px[k + 3] > 0.7: r += px[k]; g += px[k + 1]; b += px[k + 2]; n += 1
            renk = tuple((c / max(n, 1)) ** 2.2 for c in (r, g, b))   # sRGB -> doğrusal
        m = bpy.data.materials.new('teller_' + kisi['kimlik']); t = Agac(m)
        h = t('ShaderNodeBsdfHairPrincipled'); h.parametrization = 'COLOR'
        h.inputs['Color'].default_value = (*[max(0.004, c * 0.7) for c in renk], 1)
        h.inputs['Roughness'].default_value = 0.35; h.inputs['Radial Roughness'].default_value = 0.4
        t.bag(h.outputs[0], t.out.inputs[0])
        o.data.materials.append(m)
        ps = o.modifiers.new('teller', 'PARTICLE_SYSTEM').particle_system
        st = ps.settings; st.type = 'HAIR'; st.count = adet; ol = o.matrix_world.to_scale()[2]   # ağ nesnesinin dünya ölçeği (Rocketbox: cm)
        st.hair_length = boy / ol
        st.emit_from = 'FACE'; st.use_emit_random = True; st.use_modifier_stack = True
        st.use_advanced_hair = True; st.normal_factor = boy * 0.35 / ol; st.factor_random = boy * 0.35 / ol; st.tangent_factor = boy / ol; st.tangent_phase = 0.25
        st.material_slot = m.name
        st.root_radius = 1.0; st.tip_radius = 0.0; st.radius_scale = 0.00035 / ol
        st.display_step = 3; st.render_step = 4; st.use_hair_bspline = True
        st.child_type = 'NONE'
        ps.vertex_group_density = 'sac_vg'
        ps.seed = 3
        # kıvrım: rastgele bükülme (brownian) teli düz iğne gibi göstermez
        st.brownian_factor = 0.004 / ol
