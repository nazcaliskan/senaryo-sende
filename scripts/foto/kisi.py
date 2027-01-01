# Fotogerçekçi karakter görüntüsü (Blender Cycles, başsız). Tarif: scripts/foto/kisi-hazirla.mjs çıktısı.
#
#   blender -b --factory-startup -P scripts/foto/kisi.py -- <tarif.json> <çıkış klasörü> [ölçek=1] [örnek=128] [ifadeler=hepsi]
#
# Sabit kamera: her karakter aynı kamerayla (65 mm, göz hizası 1,6 m) ve saydam arka planla (film_transparent), tam boy
# (ayak altından 2 m'ye) çizilir; görüntüler yan yana dizildiğinde boyları tutarlıdır. Karakter ekranın sağına ~25°
# döner, başı ve gözleri kameranın biraz sağına bakar (oyunda sağdaki karakterler aynalanır ve ortaya bakar).
#
# Işık aileleri: ışıklar Cycles "light group"larına ayrılır (anahtar, tepe, dolgu, sol/sağ kenar, ortam) ve tek bir
# çizimden, ışık doğrusal toplandığı için, her ışık ailesinin görüntüsü ayrı ayrı (her grup OIDN ile gürültüsüz)
# birleştirilir: sicak (akşam iç mekân: sıcak anahtar ve tepe ışığı), soguk (gece/yağmur: loş mavi anahtar, güçlü soğuk
# kenar ışığı), gun (gün ışığı: nötr güçlü anahtar, gök dolgusu). Oyun plakanın ailesine göre seçer.
# İki duruş: A (karakterin kendi duruşu) ve B (başka bir duruş); baş kareleri iki duruşta ortaktır (baş ve boyun aynı).
#
# Çıktı (<çıkış>/<kimlik>/<aile>/): govde.png (duruş A), govdeB.png (duruş B), <ifade>_<d>.png (baş bölgesi kareleri;
# d: 0 ifade, k göz kırpma, y yarım ağız, a açık ağız); <kimlik>/bilgi.json dikdörtgenler ve çıpalar; oyuncu
# avatarlarında <kimlik>/maske.png. Yarıda kalırsa yeniden çalıştırınca bitmiş kareler atlanır.
import bpy, sys, os, json, math, time
from mathutils import Vector, Matrix, Quaternion
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from insan_bl import *

ARG = sys.argv[sys.argv.index('--') + 1:]
K = json.load(open(ARG[0]))
CIK = os.path.join(ARG[1], K['kimlik'])
OLCEK = float(ARG[2]) if len(ARG) > 2 else 1.0
ORNEK = int(ARG[3]) if len(ARG) > 3 else 128
SADECE = ARG[4].split(',') if len(ARG) > 4 and ARG[4] else None
HDRI = os.environ.get('FOTO_HDRI', '')
os.makedirs(CIK, exist_ok=True)
T0 = time.time()

# İfadeler (oyundaki src/insan/insan3d.js IFADE3D ile aynı şekil anahtarı karışımları; ağız durumları AGIZ3D'den)
IFADE = {
    # 5. tur: telefon boyunda okunur, belirgin ifadeler (eski değerler: git geçmişi). Duchenne gülümsemesi (yanaklar
    # kalkar, gözler kısılır), öfke (kaşlar aşağı ve içe, dudaklar sıkı), üzüntü (kaşların içi yukarı, ağız köşeleri
    # aşağı), şaşkınlık (kaşlar yukarı, gözler açık, çene düşük), endişe, utanç (bakış aşağı, tek yanlı küçük gülümseme).
    'notr': {},
    # Rocketbox ARKit şekilleri çok hafif: değerler 1'in üstüne taşınır (şekil doğrusal; karisim en çok 2,0'a izin verir)
    # gülümseme simetrik ve hafif açık (üst dişler görünür, dudaklar aralık): telefonda gerçek gülümseme okunur
    'gulumse': {'smile': 1.6, 'cheekSquint': 1.4, 'eyeSquint': 0.8, 'upperUp': 0.45, 'lowerDown': 0.3, 'jawOpen': 0.1},
    'kahkaha': {'smile': 1.7, 'jawOpen': 0.5, 'lowerDown': 0.35, 'cheekSquint': 1.5, 'eyeSquint': 1.0, 'browOuterUp': 0.3, 'browInnerUp': 0.3, 'upperUp': 0.5},
    'uzgun': {'frown': 1.7, 'browInnerUp': 1.4, 'eyeLookDown': 0.4, 'press': 0.4, 'blink': 0.25, 'rollLower': 0.2, 'eyeSquint': 0.15},
    'kizgin': {'browDown': 1.6, 'noseSneer': 1.1, 'press': 1.2, 'eyeSquint': 0.5, 'frown': 0.6, 'mouthClose': 0.25},
    'saskin': {'browInnerUp': 1.4, 'browOuterUp': 1.8, 'eyeWide': 1.5, 'jawOpen': 0.55, 'mouthFunnel': 0.4, 'lowerDown': 0.15},
    'endiseli': {'browInnerUp': 1.4, 'browDown': 0.35, 'stretch': 0.9, 'eyeWide': 0.6, 'frown': 0.6, 'press': 0.3},
    'utangac': {'smileL': 1.4, 'smile': 0.25, 'cheekSquint': 0.6, 'eyeLookDown': 1.0, 'press': 0.3, 'blink': 0.2, 'browInnerUp': 0.6},
}
DURUM = {'0': {}, 'k': {'blink': 1.0}, 'y': {'jawOpen': 0.14, 'lowerDown': 0.18, 'stretch': 0.06}, 'a': {'jawOpen': 0.3, 'lowerDown': 0.3, 'stretch': 0.12, 'upperUp': 0.12}}

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

rig, meshler = kisi_kur(K)
# bazı avatarların (k17) iskelet kökü glTF'te yukarıda (z 0,92): dinlenme yüksekliği korunur (yoksa karakter batıyor,
# görüntüde yalnızca baş kalıyordu)
rig.location = (0, 0, rig.location[2])
DON = 25
rig.rotation_mode = 'XYZ'   # glTF içe aktarımı dörtlü (quaternion) kipte bırakır: Euler dönüşü yoksayılırdı
rig.rotation_euler = (0, 0, math.radians(DON))   # karakterin önü -Y; +Z dönüş: ekranın sağına bakar (3/4)
up()

# ---------------------------------------------------------------- kamera (bütün karakterlerde aynı)
# Kadraj (2. tur): uyluk ortasından başın üstüne (sinematik orta plan; oyun konuşanı yakın planda büyütür). Piksel/metre
# yüksek: yüz ~300 px. Eski tam boy kadraj: FOTO_KADRAJ=-0.06,2.0 FOTO_PPM=777
Z0, Z1 = [float(x) for x in os.environ.get('FOTO_KADRAJ', '0.5,1.96').split(',')]
PPM = float(os.environ.get('FOTO_PPM', '1400'))
GEN = float(os.environ.get('FOTO_GEN', '1.05'))   # kadraj genişliği (m)
H0 = int(round((Z1 - Z0) * PPM / 8) * 8); W0 = int(round(GEN * PPM / 8) * 8)
LENS = 65.0
cam = bpy.data.objects.new('kamera', bpy.data.cameras.new('kamera')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = LENS; cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24.0
vfov = 2 * math.atan(12.0 / LENS)
UZ = (Z1 - Z0) / 2 / math.tan(vfov / 2)
KY = 1.6                                      # kamera yüksekliği: göz hizası (plakalarla aynı; ufuk gözlerden geçer)
cam.location = (0, -UZ, KY)
cam.rotation_euler = (math.radians(90), 0, 0)
cam.data.shift_y = ((Z0 + Z1) / 2 - KY) / (Z1 - Z0)
cam.data.dof.use_dof = False
up()

# ---------------------------------------------------------------- duruş
# B duruşu: karakterin kendi duruşundan farklı, onunla uyumlu ikinci bir duruş (oyunda sahneden sahneye değişir)
IKINCI = {'serbest': ('cep', 'serbest'), 'onde': ('serbest', 'serbest'), 'cep': ('kavus', 'kavus'), 'kalca': ('serbest', 'cep'), 'kavus': ('onde', 'onde')}
# 6. tur: tarifte "serbest" olan karakterler (çoğunluk) hep aynı duruyordu: kimliğin özetiyle doğal çeşitler seçilir
# (iki kol serbest ama asimetrik, tek el cepte, iki el cepte, eller arkada, eller önde). Oyuncu avatarları hariç:
# kıyafet parçaları avatarlar arasında piksel hizası ister (hepsi aynı duruş).
# 6. tur (2): her karakterde A ve B açıkça farklı. A: ağırlığı bir bacakta, rahat duruş (eller cepte/yanda/arkada,
# el kalçada); B: bir jest ya da eşyalı duruş (kollar kavuşmuş, elde telefon, el kalçada...). Tarifteki duruş A ya da B
# olarak kullanılır; "eller önde kavuşmuş" (onde) artık yalnızca istisna (her beş karakterden biri). Oyuncu avatarları
# hariç: kıyafet parçaları avatarlar arasında piksel hizası ister (hepsi aynı duruş).
RAHAT = [('serbest', 'cep'), ('cep', 'serbest'), ('cep', 'cep'), ('serbest', 'kalca'), ('arka', 'arka'), ('kalca', 'serbest'), ('serbest', 'serbest')]
JEST = [('kavus', 'kavus'), ('serbest', 'telefon'), ('kalca', 'kalca'), ('cep', 'telefon'), ('kavus', 'kavus'), ('kalca', 'telefon')]
JEST_TUR = {'kavus', 'kalca'}
CEKETLI = set('e32 e29 e03 e07 e21 e22 e23 e24 e25 e26 e27 k05 k07 k15 k21 k22 k23 k24'.split())   # katalog3d giysi: ceket/takım/blazer
CEKET[0] = K.get('avatar') in CEKETLI and not K['kimlik'].startswith('oyuncu.')
# firar.gonul: blazer + kalça/rahat el önden "iki el kalçada" okunuyordu -> A kollar kavuşmuş
POZ_OZEL = {'firar.gonul': ('kavus', 'kavus'), 'kurye.volkan': ('kavus', 'kavus')}   # kurye.volkan: polo, serbest kol bükük -> iki el kalçada okunuyordu
AVATAR_KAVUS = {'k12', 'e27'}
def kollar_ab(b):
    kl, kr = K.get('kol_l', 'serbest'), K.get('kol_r', 'serbest')
    if K['kimlik'].startswith('oyuncu.') or os.environ.get('FOTO_CESITSIZ'):
        # avatarların ortak duruşu (kıyafet katmanları hizalı kalsın diye hepsinde aynı): kollar dümdüz sarkmasın,
        # sol el cepte, sağ el kalçada (dirsekler bükük); OYUNCU_ESKI_POZ=1 eski tarif duruşu
        if not b:
            if K['kimlik'].startswith('oyuncu.') and not os.environ.get('OYUNCU_ESKI_POZ'): return {'l': 'cep', 'r': 'kalca'}
            return {'l': kl, 'r': kr}
        x = IKINCI.get(K.get('poz'), ('cep', 'serbest')); return {'l': x[0], 'r': x[1]}
    h = _ozet(K['kimlik']); poz = K.get('poz', 'serbest')
    if poz == 'onde' and h % 5 == 0: tarif = ('onde', 'onde')
    elif poz == 'onde': tarif = None
    else: tarif = (kl, kr)
    if tarif and (tarif[0] in JEST_TUR or tarif[1] in JEST_TUR or 'onde' in tarif):
        a = RAHAT[h % len(RAHAT)]; bb = tarif          # tarif bir jestse B olur, A rahat duruş
        # tek elli jest (bir el kalçada, öteki sarkık) zayıf görünüyordu: öteki ele de bir iş
        if 'serbest' in bb and bb != ('serbest', 'serbest'):
            j = bb[0] if bb[0] != 'serbest' else bb[1]
            bb = (j, j) if K.get('yas') == 'yasli' or j == 'kavus' else (j, 'telefon')
        if a[0] == bb[0] or a[1] == bb[1]: a = next(x for x in RAHAT if x[0] != bb[0] and x[1] != bb[1])
    else:
        a = tarif if tarif and tarif != ('serbest', 'serbest') else RAHAT[h % len(RAHAT)]
        bb = JEST[_ozet(K['kimlik'] + '/B') % len(JEST)]
    if TEL_B[0] and 'telefon' not in bb: bb = (bb[0] if bb[0] in ('cep', 'kalca', 'serbest') else 'serbest', 'telefon')
    # 6. tur (3), inceleme: A'da kollar neredeyse dümdüz sarkıyordu (iki el yanda, iki el cepte ya da tek el cepte/öteki
    # yanda: ceketin altında düz kol gibi) -> belirgin bükük duruş; B'de iki el birden kalçada pozluydu -> tek el kalçada.
    if bb == ('kalca', 'kalca'): bb = ('kalca', 'cep') if K.get('yas') == 'yasli' or not K.get('yas') == 'genc' else ('kalca', 'telefon')
    # kalça+cep önden 'iki el kalçada' gibi okunuyordu: cep+telefon
    if set(bb) == {'kalca', 'cep'}: bb = ('cep', 'telefon')
    if set(a) <= {'serbest', 'cep'}:
        GUCLU = [('cep', 'kalca'), ('kalca', 'cep'), ('arka', 'arka'), ('serbest', 'kalca'), ('kalca', 'serbest')]
        aday = [y for y in GUCLU if y[0] != bb[0] and y[1] != bb[1] and not ('kalca' in y and 'kalca' in bb)]
        a = aday[h % len(aday)]
    # "eller arkada" önden bakınca kollar dümdüz sarkıyor gibi görünüyor: yerine kalçada el / cep+kalça
    # son denetim: A bükük olsun (yalnızca yanda/cepte ya da arkada değil) ve B ile aynı kalça jesti olmasın;
    # B'de kalçada el varsa A kollar kavuşmuş (B kavuşmuşsa cep+kalça)
    # (yarısında B'nin kalçadaki elinin karşı tarafında kalçada el: ayna duruş yeter derecede farklı)
    ayna = h % 2 == 0
    if set(a) <= {'serbest', 'cep'} or a == ('arka', 'arka') or ('kalca' in a and 'kalca' in bb and not (ayna and a[0] != bb[0] and a[1] != bb[1])):
        aday = [y for y in [('cep', 'kalca'), ('kalca', 'cep'), ('serbest', 'kalca'), ('kalca', 'serbest')] if y[0] != bb[0] and y[1] != bb[1] and (ayna or not ('kalca' in bb and 'kalca' in y))]
        a = aday[h % len(aday)] if aday else (('kavus', 'kavus') if 'kavus' not in bb else ('cep', 'kalca'))
    # 6. tur (4), inceleme: cep+kalça önden "iki el kalçada" gibi okunuyordu (cepteki dirsek dışarı açık): cepteki el
    # yerine rahat sarkan el; B'de telefon varken öteki el cep yerine rahat sarkar
    if set(a) == {'cep', 'kalca'}: a = tuple('serbest' if y == 'cep' else y for y in a)
    if bb == ('cep', 'telefon'): bb = ('serbest', 'telefon')
    # tek tek inceleme düzeltmeleri (genel kuralın okunmadığı karakterler)
    if K['kimlik'] in POZ_OZEL: a = POZ_OZEL[K['kimlik']]
    # bu kıyafetlerde (k12 fermuarlı kapüşonlu, e27 gömlek-kravat) kalça+serbest kol önden "iki el kalçada" okunuyor
    if K.get('avatar') in AVATAR_KAVUS and not K['kimlik'].startswith('oyuncu.'):
        a = ('kavus', 'kavus')
        if bb == a: bb = ('serbest', 'telefon')
    # inceleme: B'de eller önde karında kavuşmuş eski (durgun) görünümdü -> gençlerde telefon, diğerlerinde kollar kavuşmuş
    if bb == ('onde', 'onde') and not K['kimlik'].startswith('oyuncu.'):
        bb = ('serbest', 'telefon') if K.get('yas') == 'genc' or a == ('kavus', 'kavus') else ('kavus', 'kavus')
    x = bb if b else a
    print('KOLLAR', 'B' if b else 'A', x, flush=True)
    return {'l': x[0], 'r': x[1]}
TEL_B = [False]
# Gençlerde ikinci duruş kimi zaman elde telefon (kimliğin özetiyle, sabit)
def _ozet(x):
    h = 2166136261
    for ch in x: h = ((h ^ ord(ch)) * 16777619) & 0xffffffff
    return h
if K.get('yas') == 'genc' and K.get('poz') in ('serbest', 'onde', 'kalca') and _ozet(K['kimlik']) % 2 == 0 or os.environ.get('FOTO_TELEFON'):
    IKINCI[K.get('poz')] = ('serbest', 'telefon') if K.get('poz') != 'kalca' else ('kalca', 'telefon')
    TEL_B[0] = True
TELEFON = [None]
def poz_kur(b=False):
    if TELEFON[0]: bpy.data.objects.remove(TELEFON[0]); TELEFON[0] = None
    for pbn in rig.pose.bones: pbn.matrix_basis.identity()
    up()
    kontrapost(rig, 1.4 if K['kimlik'].startswith('oyuncu.') else 2.1)
    kol = kollar_ab(b)
    kollar_uygula(rig, kol)
    for s_ in ('l', 'r'):
        if kol[s_] == 'telefon': TELEFON[0] = telefon_kur(rig, s_)
    bak(rig, Vector(cam.location) + Vector((0.35, 0, 0.0)), 0.8, True, Vector(cam.location) + Vector((0.4, 0, 0.0)))
    # 6. tur: manken gibi dimdik durmasın: karaktere özgü hafif baş eğimi (iki duruşta aynı; baş kareleri ortak)
    if not K['kimlik'].startswith('oyuncu.'):
        _e = ((_ozet(K['kimlik'] + '/bas') % 9) - 4) * 1.2
        eksen_don(rig, 'head', kemik_ileri(rig, 'head'), _e); eksen_don(rig, 'neck_01', kemik_ileri(rig, 'head'), _e * 0.4)
    up()
poz_kur(False)
# saçın küresel normal merkezi: gözlerin biraz arkası ve üstü (kafatasının ortası)
_g = (bas_noktasi(rig, 'eye_l') + bas_noktasi(rig, 'eye_r')) / 2
sac_merkez(meshler, tuple(_g - kemik_ileri(rig, 'head') * 0.075 * rig.scale[2] + Vector((0, 0, 0.03 * rig.scale[2]))))
if os.environ.get('FOTO_SAC2', '1') == '1':
    sac_kenar_yaz(meshler)
    if os.environ.get('FOTO_TELLER', '1') == '1': sac_telleri(meshler, K)

if os.environ.get('FOTO_EK'): exec(open(os.environ['FOTO_EK']).read())   # geliştirme: ek betik
SK = sekil_anahtarlari(meshler)
# Yüz kemikleri (Rocketbox yüz iskeleti: ağız köşeleri, yanaklar, kaşlar, göz kapakları): şekil anahtarlarının
# yetmediği yerde ifadeyi taşır. Değerler mm, başın eksenlerinde (dış, yukarı, ileri); 'x' çift kemikte iki yana
# aynalanır, 'l'/'r' tek yan (karakterin solu/sağı). Yalnızca ifade karelerinde (gövde nötr).
KEMIK = {
    'gulumse': {'mouthcorner': (3.0, 5.0, -1.0), 'cheek': (0.8, 2.2, 0), 'eyeblinkbottom': (0, 1.4, 0), 'upperlip': (0, 1.8, 0), 'm:upperlip': (0, 1.5, 0), 'm:bottomlip': (0, -1.0, 0)},
    'kahkaha': {'mouthcorner': (4.0, 6.0, -1.0), 'cheek': (0.8, 3.0, 0), 'eyeblinkbottom': (0, 1.8, 0), 'upperlip': (0, 1.2, 0)},
    'uzgun': {'mouthcorner': (-1.0, -4.0, 0), 'innereyebrow': (-1.0, 3.5, 0), 'outereyebrow': (0, -2.0, 0), 'm:middleeyebrow': (0, 3.0, 0), 'm:bottomlip': (0, 1.0, 0.5)},
    'kizgin': {'innereyebrow': (-2.5, -5.0, 1.0), 'm:middleeyebrow': (0, -4.0, 0.5), 'outereyebrow': (0, -1.0, 0), 'mouthcorner': (-1.0, -1.5, 0),
               'eyeblinktop': (0, -0.7, 0), 'cheek': (0, 1.2, 0), 'm:nose': (0, 0.8, 0)},
    'saskin': {'innereyebrow': (0, 4.0, 0), 'outereyebrow': (0, 4.5, 0), 'm:middleeyebrow': (0, 4.0, 0), 'eyeblinktop': (0, 1.5, 0), 'eyeblinkbottom': (0, -1.0, 0)},
    'endiseli': {'innereyebrow': (-1.5, 3.5, 0), 'outereyebrow': (0, -1.0, 0), 'm:middleeyebrow': (0, 3.0, 0), 'mouthcorner': (2.0, -2.0, 0)},
    'utangac': {'l:mouthcorner': (3.0, 5.5, -0.5), 'r:mouthcorner': (0.5, 1.0, 0), 'l:cheek': (0.5, 2.0, 0), 'eyeblinktop': (0, -1.8, 0), 'innereyebrow': (-0.5, 2.0, 0)},
}
KEMIK_CARPAN = float(os.environ.get('FOTO_KEMIK', '1.0'))
_yuz_kemik = [pb for pb in rig.pose.bones if pb.name.startswith('f_')]
def kemik_ifade(ifd):
    for pb in _yuz_kemik: pb.matrix_basis.identity()
    up()
    d = KEMIK.get(ifd)
    if not d or KEMIK_CARPAN <= 0: return
    ileri = kemik_ileri(rig, 'head').normalized(); yukari = Vector((0, 0, 1)); sag = ileri.cross(yukari).normalized()
    yukari = sag.cross(ileri).normalized()
    ters = rig.matrix_world.inverted().to_3x3()
    for ad, (dis, yk, il) in d.items():
        yan, _, kok = ad.rpartition(':')
        hedef = [('m', -0.0)] if yan == 'm' else [(yan, 0)] if yan in ('l', 'r') else [('l', 0), ('r', 0)]
        for y_, _ in hedef:
            pb = rig.pose.bones.get('f_' + y_ + kok)
            if not pb: continue
            disv = Vector((0, 0, 0)) if y_ == 'm' else (sag if y_ == 'r' else -sag)
            w = (disv * dis + yukari * yk + ileri * il) * 0.001 * KEMIK_CARPAN
            M = pb.matrix.copy(); M.translation = M.translation + ters @ w; pb.matrix = M
            up()
def karisim(d, ifd=None):
    for blks in SK.values():
        for kb in blks: kb.value = 0
    for a, v in d.items():
        for kb in SK.get(a, []):
            kb.slider_max = 2.0; kb.value = max(kb.slider_min, min(2.0, kb.value + v))
    kemik_ifade(ifd)
    up()
eksik = sorted({a for d in list(IFADE.values()) + list(DURUM.values()) for a in d} - set(SK))
if eksik: print('UYARI şekil anahtarı yok:', eksik)

# ---------------------------------------------------------------- ışık grupları
vl = sc.view_layers[0]
GRUPLAR = ['anahtar', 'tepe', 'dolgu', 'kenar_sol', 'kenar_sag', 'ortam']
for g in GRUPLAR: vl.lightgroups.add(name=g)
def isik(ad, grup, aci, yuk_, uzak, guc, boyut, hedef_z=1.45, boyY=None, yansima=False):
    l = bpy.data.lights.new(ad, 'AREA'); l.energy = guc; l.color = (1, 1, 1); l.shape = 'RECTANGLE'; l.size = boyut; l.size_y = boyY or boyut
    o = bpy.data.objects.new(ad, l); sc.collection.objects.link(o)
    a, e = math.radians(aci), math.radians(yuk_)
    h = Vector((0, 0, hedef_z))
    o.location = h + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * uzak
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (h - o.location).to_track_quat('-Z', 'Y')
    o.visible_camera = False; o.lightgroup = grup
    if yansima: o.visible_diffuse = False; o.visible_transmission = False   # yalnızca yansıma: gözde parıltı
    try: l.spread = math.radians(110)
    except Exception: pass
    return o
# açı: 0 kameradan, artı: ekranın sağı. Anahtar ışık karakterin baktığı yandan (ekranın sağı, yukarıdan): yüzün görünen
# yarısı aydınlık, öbür yarısı ve gövdenin arkası gölgede (dolgu zayıf).
isik('anahtar', 'anahtar', float(os.environ.get('FOTO_ANAHTAR', '60')), 34, 2.6, 160, 1.0, 1.6, 1.3)
isik('parilti', 'anahtar', 25, 18, 2.0, 18, 0.25, 1.62, yansima=True)            # gözlerde parıltı (catchlight)
isik('tepe', 'tepe', 10, 72, 2.4, 140, 1.6, 1.4, 1.6)
isik('dolgu', 'dolgu', -50, 10, 3.2, 60, 2.4, 1.2)
isik('kenar_sol', 'kenar_sol', -140, 30, 2.4, 90, 0.5, 1.4, 1.9)
isik('kenar_sag', 'kenar_sag', 140, 30, 2.4, 90, 0.5, 1.4, 1.9)

w = bpy.data.worlds.new('dunya'); sc.world = w; w.use_nodes = True; w.lightgroup = 'ortam'
wn = w.node_tree.nodes; wl = w.node_tree.links; wn.clear()
wo = wn.new('ShaderNodeOutputWorld'); bg = wn.new('ShaderNodeBackground'); bg.inputs[1].default_value = 0.25
if HDRI and os.path.exists(HDRI):
    env = wn.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(HDRI)
    tc = wn.new('ShaderNodeTexCoord'); mp = wn.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, math.radians(180))
    wl.new(tc.outputs['Generated'], mp.inputs[0]); wl.new(mp.outputs[0], env.inputs[0])
    hs = wn.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = 0.0; wl.new(env.outputs[0], hs.inputs['Color'])
    wl.new(hs.outputs[0], bg.inputs[0])
else:
    bg.inputs[0].default_value = (0.5, 0.5, 0.5, 1)
wl.new(bg.outputs[0], wo.inputs[0])

# Işık aileleri: grup -> (güç, renk). Renkler doğrusal; güçler grupların çizimdeki gücüne çarpan.
AILE = {
    'sicak': {'anahtar': (1.0, (1.0, 0.85, 0.68)), 'tepe': (0.5, (1.0, 0.88, 0.72)), 'dolgu': (0.25, (1.0, 0.92, 0.84)),
              'kenar_sol': (0.6, (1.0, 0.72, 0.42)), 'kenar_sag': (0.35, (1.0, 0.8, 0.6)), 'ortam': (0.5, (1.0, 0.85, 0.7))},
    'soguk': {'anahtar': (0.28, (0.62, 0.75, 1.0)), 'tepe': (0.08, (0.8, 0.85, 1.0)), 'dolgu': (0.06, (0.6, 0.7, 1.0)),
              'kenar_sol': (1.6, (0.5, 0.7, 1.0)), 'kenar_sag': (0.9, (1.0, 0.7, 0.42)), 'ortam': (0.18, (0.55, 0.68, 1.0))},
    # 2. tur: gün ailesi biraz kısık ve ılık (yüzler beyaza kaçıyordu), dolgu daha zayıf (hacim)
    'gun':   {'anahtar': (0.9, (1.0, 0.95, 0.88)), 'tepe': (0.3, (0.97, 0.97, 1.0)), 'dolgu': (0.32, (0.9, 0.93, 1.0)),
              'kenar_sol': (0.4, (1.0, 0.98, 0.95)), 'kenar_sag': (0.4, (1.0, 0.98, 0.95)), 'ortam': (0.5, (0.9, 0.93, 1.0))},
}
AILELER = list(AILE)
# ---------------------------------------------------------------- çizim ayarları
r = sc.render
r.resolution_x = int(W0 * OLCEK); r.resolution_y = int(H0 * OLCEK); r.resolution_percentage = 100
r.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = ORNEK; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.015
sc.cycles.seed = 7; sc.cycles.use_animated_seed = False
sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
try: sc.cycles.denoising_prefilter = 'ACCURATE'; sc.cycles.denoising_quality = 'HIGH'
except Exception: pass
sc.cycles.max_bounces = 10; sc.cycles.transparent_max_bounces = 48; sc.cycles.diffuse_bounces = 3; sc.cycles.glossy_bounces = 3
sc.cycles.transmission_bounces = 6; sc.cycles.volume_bounces = 0
sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
sc.cycles.sample_clamp_indirect = 8.0
r.film_transparent = True
r.use_persistent_data = True
vl.cycles.denoising_store_passes = True
sc.cycles.use_denoising = False          # gruplar birleştirmede ayrı ayrı gürültüden arındırılır
sc.view_settings.view_transform = 'Standard'
r.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; r.image_settings.color_depth = '16'; r.image_settings.exr_codec = 'ZIP'
r.use_compositing = False; r.use_sequencer = False

# Birleştirme sahnesi (yalnızca compositor; nesnesiz, kamera gerekmez): EXR'deki ışık gruplarını OIDN'den geçirir,
# her aile için ağırlıklı toplar, alfayı koyar ve AgX ile PNG yazar.
BS = bpy.data.scenes.new('birlestir'); BS.use_nodes = True
BS.view_settings.view_transform = os.environ.get('FOTO_VT', 'Khronos PBR Neutral')
BS.view_settings.look = os.environ.get('FOTO_LOOK', 'None')
BS.view_settings.exposure = float(os.environ.get('FOTO_POZ', '-1.45'))
BS.render.image_settings.file_format = 'PNG'
def birlestir(exr, ad):
    img = bpy.data.images.load(exr); w, h = img.size
    BS.render.resolution_x, BS.render.resolution_y, BS.render.resolution_percentage = w, h, 100
    nt = BS.node_tree; nt.nodes.clear(); L = nt.links.new
    im = nt.nodes.new('CompositorNodeImage'); im.image = img
    dn = {}
    for g in GRUPLAR:
        d = nt.nodes.new('CompositorNodeDenoise'); d.prefilter = 'ACCURATE'
        L(im.outputs['Combined_' + g], d.inputs['Image']); L(im.outputs['Denoising Normal'], d.inputs['Normal']); L(im.outputs['Denoising Albedo'], d.inputs['Albedo'])
        dn[g] = d.outputs[0]
    cikis = []
    for aile, A in AILE.items():
        top = None
        for g in GRUPLAR:
            k, c = A[g]
            m = nt.nodes.new('CompositorNodeMixRGB'); m.blend_type = 'MULTIPLY'; m.inputs[0].default_value = 1.0
            L(dn[g], m.inputs[1]); m.inputs[2].default_value = (c[0] * k, c[1] * k, c[2] * k, 1)
            if top is None: top = m.outputs[0]
            else:
                a = nt.nodes.new('CompositorNodeMixRGB'); a.blend_type = 'ADD'; a.inputs[0].default_value = 1.0
                L(top, a.inputs[1]); L(m.outputs[0], a.inputs[2]); top = a.outputs[0]
        sa = nt.nodes.new('CompositorNodeSetAlpha'); sa.mode = 'REPLACE_ALPHA'; L(top, sa.inputs['Image']); L(im.outputs['Alpha'], sa.inputs['Alpha'])
        fo = nt.nodes.new('CompositorNodeOutputFile'); fo.base_path = os.path.join(CIK, aile); fo.format.file_format = 'PNG'; fo.format.color_mode = 'RGBA'; fo.format.color_depth = '8'
        fo.file_slots[0].path = ad + '#'; L(sa.outputs[0], fo.inputs[0]); cikis.append(os.path.join(CIK, aile))
    co = nt.nodes.new('CompositorNodeComposite'); L(sa.outputs[0], co.inputs[0])
    bpy.ops.render.render(scene=BS.name, write_still=False)
    bpy.data.images.remove(img)
    # Dosya çıkışı kare numarasını ekler (ad1.png): asıl ada çevrilir
    for d in cikis:
        for f in os.listdir(d):
            if f.startswith(ad) and f[len(ad):] in ('1.png', '0001.png', '01.png', '001.png'): os.replace(os.path.join(d, f), os.path.join(d, ad + '.png'))

# ---------------------------------------------------------------- çıpalar (piksel)
def piksel(p):
    from bpy_extras.object_utils import world_to_camera_view
    c = world_to_camera_view(sc, cam, Vector(p))
    return (c.x * r.resolution_x, (1 - c.y) * r.resolution_y)
goz = (bas_noktasi(rig, 'eye_l') + bas_noktasi(rig, 'eye_r')) / 2
bas_ = bas_noktasi(rig, 'head')
# baş dikdörtgeni: gözlerin çevresinde, kafatası ve çeneyi kapsar (ifade şekil anahtarları yalnızca bunun içinde değişir)
oz = rig.scale[2]
def dikdortgen(dxs, dzs, dy=0.12):
    """Gözlerin çevresinde (karakter ölçeğinde metre) bir kutunun ekrandaki tam piksel dikdörtgeni (4'ün katı)."""
    ileri_, sol_, yuk_ = govde_cercevesi(rig)
    pp = [piksel(goz + (sol_ * dx + ileri_ * dyy + yuk_ * dz) * oz) for dx in dxs for dyy in (-dy, dy) for dz in dzs]
    x0 = max(0, int(min(p[0] for p in pp)) - 2); x1 = min(r.resolution_x, int(max(p[0] for p in pp)) + 3)
    y0 = max(0, int(min(p[1] for p in pp)) - 2); y1 = min(r.resolution_y, int(max(p[1] for p in pp)) + 3)
    x0 -= x0 % 4; y0 -= y0 % 4; x1 += (-x1) % 4; y1 += (-y1) % 4
    return [x0, y0, x1 - x0, y1 - y0]
# baş (bütün ifade), göz (kırpma) ve ağız (konuşma) dikdörtgenleri; ifadeler yalnızca bunların içinde değişir
BAS = dikdortgen((-0.13, 0.13), (-0.17, 0.1))
GOZ = dikdortgen((-0.08, 0.08), (-0.035, 0.035), 0.05)
AGIZ = dikdortgen((-0.065, 0.065), (-0.165, -0.045), 0.1)
x0, y0, _w, _h = BAS; x1, y1 = x0 + _w, y0 + _h
bilgi = {'kimlik': K['kimlik'], 'avatar': K['avatar'], 'cins': K['cins'], 'yas': K.get('yas'), 'w': r.resolution_x, 'h': r.resolution_y,
         'bas': [x0, y0, x1 - x0, y1 - y0], 'gozD': GOZ, 'agizD': AGIZ, 'goz': [round(v, 1) for v in piksel(goz)], 'kalca': [round(v, 1) for v in piksel(bas_noktasi(rig, 'pelvis'))],
         'tepe': [round(v, 1) for v in piksel(goz + Vector((0, 0, 0.12 * oz)))], 'ayak': [round(v, 1) for v in piksel(Vector((0, 0, 0)))], 'aileler': AILELER, 'don': DON, 'lens': LENS, 'kameraY': KY, 'uzak': UZ, 'kadraj': [Z0, Z1]}
json.dump(bilgi, open(os.path.join(CIK, 'bilgi.json'), 'w'))

def sinir_ayarla(sinir):
    if sinir:
        x0, y0, w_, h_ = sinir
        r.use_border = True; r.use_crop_to_border = True
        r.border_min_x = x0 / r.resolution_x; r.border_max_x = (x0 + w_) / r.resolution_x
        r.border_max_y = 1 - y0 / r.resolution_y; r.border_min_y = 1 - (y0 + h_) / r.resolution_y
    else:
        r.use_border = False

def ciz(ad, sinir=None):
    """Işık gruplarıyla EXR çizer, her ışık ailesinin PNG'sini yazar (bitmişse atlar), EXR'yi siler."""
    if all(os.path.exists(os.path.join(CIK, a, ad + '.png')) for a in AILELER) and not os.environ.get('FOTO_YENIDEN'): return
    sinir_ayarla(sinir)
    os.makedirs(os.path.join(CIK, '_exr'), exist_ok=True)
    exr = os.path.join(CIK, '_exr', ad + '.exr'); r.filepath = exr
    t = time.time()
    bpy.ops.render.render(write_still=True)
    birlestir(exr, ad); os.remove(exr)
    print('CIZILDI', ad, round(time.time() - t, 1), 's', flush=True)

karisim(IFADE['notr'])
if os.environ.get('FOTO_TEST') == 'B':
    poz_kur(True); ciz('govdeB'); sys.exit(0)
if os.environ.get('FOTO_TEST') == 'bas':   # geliştirme: yalnızca baş ve omuzlar
    ciz('portre', dikdortgen((-0.3, 0.3), (-0.45, 0.2))); sys.exit(0)
if not os.environ.get('FOTO_SADECE_BAS'): ciz('govde')
ifadeler = SADECE or list(IFADE)
if os.environ.get('FOTO_TEST') or os.environ.get('FOTO_SADECE_GOVDE'): ifadeler = []
ORNEK_BAS = int(os.environ.get('FOTO_BAS_ORNEK', 56))
for ifd in ifadeler:
    for dk, dd in DURUM.items():
        m = dict(IFADE[ifd])
        for a, v in dd.items(): m[a] = m.get(a, 0) + v
        karisim(m, ifd)
        sc.cycles.samples = ORNEK_BAS
        ciz('%s_%s' % (ifd, dk), BAS if dk == '0' else GOZ if dk == 'k' else AGIZ)
# ikinci duruş (yalnızca gövde; baş kareleri ortak). Oyuncu avatarlarında tek duruş.
if not K['kimlik'].startswith('oyuncu.') and not os.environ.get('FOTO_SADECE_BAS') and not os.environ.get('FOTO_TEST'):
    karisim(IFADE['notr']); sc.cycles.samples = ORNEK
    poz_kur(True); ciz('govdeB')
    poz_kur(False)
# Oyuncu avatarları: boyama maskesi (düzenleyicide ten/saç/giysi rengi tarayıcıda değiştirilebilsin). R = deri, G = saç,
# B = giysi (üst 1.0, alt 0.5). Işıksız yayım malzemeleriyle, nötr ifadede, gövde görüntüsüyle aynı kadraj.
if (K['kimlik'].startswith('oyuncu.') or os.environ.get('FOTO_MASKE')) and not os.environ.get('FOTO_TEST'):
    karisim(IFADE['notr'])
    def maske_mat(eski, tur):
        m = bpy.data.materials.new('maske_' + eski.name); t = Agac(m)
        e = t('ShaderNodeEmission'); e.inputs['Strength'].default_value = 1.0
        tr = t('ShaderNodeBsdfTransparent'); mx = t('ShaderNodeMixShader')
        uv = t('ShaderNodeUVMap', uv_map='UVMap')
        if tur in ('bas', 'govde'):
            kd = K['govde_kaynak']['doku'] if (tur == 'govde' and K.get('govde_kaynak') and eski.name.split('.')[0].endswith('_k') or tur == 'govde' and K.get('govde_kaynak') and eski.name.endswith('_k')) else K['doku']
            mk = t('ShaderNodeTexImage', image=resim(kd['maske_' + tur], False), interpolation='Closest'); t.bag(uv.outputs[0], mk.inputs[0])
            sm = t('ShaderNodeSeparateColor'); t.bag(mk.outputs[0], sm.inputs[0])
            cm = t('ShaderNodeCombineColor')
            t.bag(sm.outputs[0], cm.inputs[0])
            if tur == 'bas': t.bag(sm.outputs[1], cm.inputs[1])
            else: t.bag(matf(t, 'MAXIMUM', sm.outputs[1], matf(t, 'MULTIPLY', sm.outputs[2], 0.5)), cm.inputs[2])
            t.bag(cm.outputs[0], e.inputs['Color'])
            mx.inputs[0].default_value = 1.0
        elif tur == 'sac':
            e.inputs['Color'].default_value = (0, 1, 0, 1)
            tex = t('ShaderNodeTexImage', image=resim(K['doku']['sac'])); t.bag(uv.outputs[0], tex.inputs[0])
            t.bag(maprange(t, tex.outputs[1], 0.1, 0.75, 0.0, 1.0, 'SMOOTHSTEP'), mx.inputs[0])
        else:
            e.inputs['Color'].default_value = (0, 0, 0, 1); mx.inputs[0].default_value = 1.0
        t.bag(tr.outputs[0], mx.inputs[1]); t.bag(e.outputs[0], mx.inputs[2]); t.bag(mx.outputs[0], t.out.inputs[0])
        return m
    for o in meshler:
        for sl in o.material_slots:
            if not sl.material: continue
            ad = sl.material.name
            tur = 'bas' if ad.startswith('bas_') else 'govde' if ad.startswith('govde_') else 'sac' if ad.startswith('sac_') else 'diger'
            sl.material = maske_mat(sl.material, tur)
    for ob in sc.objects:
        if ob.type == 'LIGHT': ob.hide_render = True
    sc.world = None
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0
    sc.cycles.samples = 16; sc.cycles.use_denoising = False; sc.cycles.use_adaptive_sampling = False
    for g in list(vl.lightgroups): vl.lightgroups.remove(g)
    vl.cycles.denoising_store_passes = False
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '8'
    sinir_ayarla(None); r.filepath = os.path.join(CIK, 'maske.png')
    if not os.path.exists(r.filepath): bpy.ops.render.render(write_still=True)
print('TAMAM', K['kimlik'], round(time.time() - T0), 's')
