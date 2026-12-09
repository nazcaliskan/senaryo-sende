# 3D insan dokuları: MakeHuman CC0 dokularını oyuna hazırlar (Python 3 + Pillow + numpy; Blender gerekmez).
#
#   python3 scripts/insan/dokular.py <MPFB kullanıcı verisi klasörü> <uret.py çıkış klasörü> [hedef = public/insan]
#
# - Deri: cinsiyet × yaş (genç/orta/yaşlı) × ton (açık/koyu) için 1K ve 2K WebP. Oyunda en yakın ton seçilir ve
#   seçilen ten rengine göre çarpılarak boyanır (ortalama renk bildirimde).
# - Göz: iris renklerine göre birkaç doku (oyunda en yakın renk seçilir).
# - Saç, kaş, kirpik, sakal, kıyafet ('tint'): doku gri ayrıntıya çevrilir (ortalaması 0,5; oyunda seçilen renk × 2 ×
#   ayrıntı). Katalogdaki 'siniflar' (ör. takım elbisede beyaz gömlek, kravat) ayrı bir sınıf maskesine yazılır ve her
#   sınıfın ayrıntısı kendi içinde normalize edilir.
# - Ayakkabı ve gözlük ('orijinal'): doku renkleriyle kalır.
# - Normal haritaları 512 px.
# Bildirim: <hedef>/insan.json (beden bilgisi, şekil anahtarları, varlıklar, dokular, gizlenecek beden köşeleri).
import sys, os, re, json, math
import numpy as np
from PIL import Image, ImageFilter

UDATA, URET = sys.argv[1], sys.argv[2]
HEDEF = sys.argv[3] if len(sys.argv) > 3 else 'public/insan'
BURASI = os.path.dirname(os.path.abspath(__file__))
KATALOG = json.load(open(os.path.join(BURASI, 'katalog.json')))
DOKU = os.path.join(HEDEF, 'doku')
os.makedirs(DOKU, exist_ok=True)
Image.MAX_IMAGE_PIXELS = None


def mhmat(mhclo_yol):
    """mhclo -> malzeme özellikleri (doku yolları, saydamlık, çift yüz)."""
    klasor = os.path.dirname(mhclo_yol)
    mat = None
    for s in open(mhclo_yol, encoding='utf-8', errors='ignore'):
        w = s.split()
        if len(w) >= 2 and w[0] == 'material':
            mat = os.path.join(klasor, w[1])
    out = {'klasor': klasor}
    if not mat or not os.path.exists(mat):
        return out
    for s in open(mat, encoding='utf-8', errors='ignore'):
        w = s.split()
        if len(w) < 2 or w[0].startswith('#') or w[0].startswith('//'):
            continue
        k = w[0]
        if k in ('diffuseTexture', 'normalmapTexture', 'bumpmapTexture', 'bumpTexture', 'transparencymapTexture', 'specularmapTexture', 'aomapTexture'):
            p = os.path.join(os.path.dirname(mat), os.path.basename(w[1]))
            if os.path.exists(p):
                out[k] = p
        elif k in ('transparent', 'backfaceCull', 'alphaToCoverage'):
            out[k] = w[1].lower() == 'true'
        elif k == 'diffuseColor':
            out[k] = [float(x) for x in w[1:4]]
        elif k == 'shininess':
            out[k] = float(w[1])
    return out


def kaydet(im, ad, boyut, q=70, kayipsiz=False):
    if max(im.size) > boyut:
        im = im.resize((boyut, boyut) if im.size[0] == im.size[1] else (boyut, int(boyut * im.size[1] / im.size[0])), Image.LANCZOS)
    yol = os.path.join(DOKU, ad + '.webp')
    im.save(yol, 'WEBP', quality=q, alpha_quality=70, method=6, lossless=kayipsiz)
    return ad + '.webp'


def lum(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def hex2rgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255


def srgb2lin(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def ayrinti(dosya, ad, boyut, siniflar=None, alfa_var=False, alfa_dosya=None):
    """Renkli dokuyu gri ayrıntıya (ortalama 0,5) çevirir; sınıf maskesi varsa her sınıf kendi içinde normalize edilir."""
    im = Image.open(dosya)
    alfa = None
    if alfa_dosya:
        alfa = np.asarray(Image.open(alfa_dosya).convert('L').resize(im.size), dtype=np.float32) / 255
    elif im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        alfa = np.asarray(im.convert('RGBA'), dtype=np.float32)[..., 3] / 255
    rgb = np.asarray(im.convert('RGB'), dtype=np.float32) / 255
    if max(im.size) > 1024:   # analiz 1K'da
        k = 1024 / max(im.size)
        rgb = np.asarray(Image.fromarray((rgb * 255).astype(np.uint8)).resize((int(im.size[0] * k), int(im.size[1] * k)), Image.LANCZOS), dtype=np.float32) / 255
        if alfa is not None:
            alfa = np.asarray(Image.fromarray((alfa * 255).astype(np.uint8)).resize((rgb.shape[1], rgb.shape[0]), Image.LANCZOS), dtype=np.float32) / 255
    L = srgb2lin(lum(rgb))
    gecerli = (alfa > 0.5) if alfa is not None else np.ones(L.shape, bool)
    sinif = np.zeros(L.shape, np.int8)
    maske_ad = None
    if siniflar:
        # sınıflar: 'ana' (özgün kumaş rengi) + verilen renkler; her piksel en yakın renge (doğrusal RGB)
        adlar = ['ana'] + list(siniflar.keys())
        renkler = [None] + [srgb2lin(hex2rgb(siniflar[k])) for k in siniflar]
        lin = srgb2lin(rgb)
        ana = siniflar.get('_ana')
        uzak = []
        for i, ad_ in enumerate(adlar):
            if ad_ == 'ana':
                ref = srgb2lin(hex2rgb(ana)) if ana else np.median(lin[gecerli], axis=0)
            elif ad_ == '_ana':
                ref = np.array([9, 9, 9])
            else:
                ref = renkler[i]
            uzak.append(((lin - ref) ** 2).sum(-1))
        sinif = np.argmin(np.stack(uzak, -1), -1).astype(np.int8)
        # gürültüyü temizle: medyan süzgeç
        sm = Image.fromarray((sinif * 60).astype(np.uint8)).filter(ImageFilter.ModeFilter(5))
        sinif = (np.asarray(sm) // 60).astype(np.int8)
        m = np.zeros(L.shape + (3,), np.uint8)
        for i, ad_ in enumerate(adlar):
            if ad_ == 'ic':
                m[sinif == i, 0] = 255
            elif ad_ == 'vurgu':
                m[sinif == i, 1] = 255
            elif ad_ == 'sabit':
                m[sinif == i, 2] = 255
        maske_ad = kaydet(Image.fromarray(m), ad + '_m', 256, kayipsiz=True)
    out = np.zeros(L.shape, np.float32)
    for c in np.unique(sinif):
        sec = (sinif == c)
        ref = sec & gecerli
        ort = float(L[ref].mean()) if ref.sum() > 50 else float(L[gecerli].mean())
        out[sec] = L[sec] / max(ort, 1e-3) * 0.5
    g = np.clip(out, 0, 1) ** (1 / 2.2)            # sRGB'ye benzer kodlama: koyu ayrıntı korunur (shader'da ^2.2)
    g8 = (g * 255).astype(np.uint8)
    if alfa is not None and alfa_var:
        a8 = (alfa * 255).astype(np.uint8)
        im2 = Image.merge('RGBA', [Image.fromarray(g8)] * 3 + [Image.fromarray(a8)])
    else:
        im2 = Image.fromarray(g8).convert('RGB')
    return kaydet(im2, ad, boyut), maske_ad, float(L[gecerli].mean())


def normal(dosya, ad, boyut=512):
    im = Image.open(dosya).convert('RGB')
    return kaydet(im, ad + '_n', boyut, q=68)


def bump2normal(dosya, ad, boyut=512, guc=2.0):
    """Yükseklik (bump) haritasından normal haritası."""
    im = Image.open(dosya).convert('L')
    if max(im.size) > boyut * 2:
        im = im.resize((boyut * 2, boyut * 2), Image.LANCZOS)
    h = np.asarray(im, dtype=np.float32) / 255
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * guc
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * guc
    n = np.stack([-dx, dy, np.ones_like(h)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return kaydet(Image.fromarray(((n * 0.5 + 0.5) * 255).astype(np.uint8)), ad + '_n', boyut, q=68)


# Lisanslar: MakeHuman paket bildirimlerinden (packs/*.json); yalnızca CC0 kabul edilir
LISANS = {}
for f in os.listdir(os.path.join(UDATA, 'packs')):
    if f.endswith('.json'):
        for ad, b in json.load(open(os.path.join(UDATA, 'packs', f))).items():
            LISANS.setdefault(ad, (b.get('license'), f[:-5], b.get('author')))

bildirim = {'surum': 1, 'anahtarlar': None, 'beden': {}, 'deri': {}, 'goz': {}, 'varliklar': {}}

# ---------------------------------------------------------------- beden bilgisi (uret.py meta)
for cins in ('k', 'e'):
    mp = os.path.join(URET, cins, 'meta.json')
    if not os.path.exists(mp):
        continue
    meta = json.load(open(mp))
    bildirim['anahtarlar'] = meta['anahtarlar']
    bildirim['beden'][cins] = meta['beden']
    for vid, v in meta['varliklar'].items():
        b = bildirim['varliklar'].setdefault(vid, {'tur': v['tur'], 'cins': [], 'sil': {}, 'anahtarlar': {}, 'zdepth': v['zdepth'], 'y': {}})
        b['cins'].append(cins)
        b['sil'][cins] = v['sil']
        b['anahtarlar'][cins] = v['anahtarlar']
        b['y'][cins] = [round(v['altY'], 3), round(v['ustY'], 3)]

# ---------------------------------------------------------------- deri
DERI = {
    'k': {'genc': ('young_caucasian_female', 'young_african_female'), 'orta': ('middleage_caucasian_female', 'middleage_african_female'), 'yasli': ('old_caucasian_female', 'old_african_female')},
    'e': {'genc': ('young_caucasian_male', 'young_african_male'), 'orta': ('middleage_caucasian_male', 'middleage_african_male'), 'yasli': ('old_caucasian_male', 'old_african_male')},
}
for cins, yaslar in DERI.items():
    for yas, (acik, koyu) in yaslar.items():
        for ton, kaynak in (('acik', acik), ('koyu', koyu)):
            mat = os.path.join(UDATA, 'skins', kaynak, kaynak + '.mhmat')
            dif = None
            for s in open(mat, encoding='utf-8', errors='ignore'):
                w = s.split()
                if len(w) >= 2 and w[0] == 'diffuseTexture':
                    dif = os.path.join(UDATA, 'skins', kaynak, os.path.basename(w[1]))
            im = Image.open(dif).convert('RGB')
            a = np.asarray(im.resize((256, 256)), dtype=np.float32) / 255
            # ortalama ten rengi: yüzün ortasından (yanaklar, burun; UV'de baş adasının ortası) — oyunda en çok görünen yer
            orta = a[int(256 * 0.42):int(256 * 0.58), int(256 * 0.80):int(256 * 0.93)].reshape(-1, 3)
            ort = np.median(orta, axis=0)
            ad = f'deri_{cins}_{yas}_{ton}'
            d1 = kaydet(im, ad, 1024, q=84)
            d2 = kaydet(im, ad + '_2k', 2048, q=82)
            assert LISANS.get(kaynak, ('?',))[0] == 'CC0', kaynak
            bildirim['deri'][ad] = {'doku': d1, 'doku2k': d2, 'ort': '#%02x%02x%02x' % tuple(int(x * 255) for x in ort), 'kaynak': kaynak, 'lisans': 'CC0'}
            print('deri', ad, bildirim['deri'][ad]['ort'])

# ---------------------------------------------------------------- gözler
for ad in ('brown', 'brownlight', 'green', 'blue', 'lightblue', 'grey', 'bluegreen', 'deepblue'):
    p = os.path.join(UDATA, 'eyes', 'materials', ad + '_eye.png')
    if not os.path.exists(p):
        continue
    im = Image.open(p).convert('RGBA')        # alfa: saydam kornea bölgesi (oyunda atılır, altındaki iris görünür)
    a = np.asarray(im.convert('RGB').resize((256, 256)), dtype=np.float32) / 255
    # iris: dokudaki iki gözden birinin (merkez ~ (0,70; 0,29)) çevresindeki halka
    yy, xx = np.mgrid[0:256, 0:256]
    r = np.hypot(xx - 180, yy - 75)
    iris = a[(r > 11) & (r < 25)]
    ort = np.median(iris, axis=0)
    assert LISANS.get(ad, ('?',))[0] == 'CC0', ad
    bildirim['goz'][ad] = {'doku': kaydet(im, 'goz_' + ad, 384, q=84), 'lisans': 'CC0', 'iris': '#%02x%02x%02x' % tuple(int(x * 255) for x in ort)}
    print('göz', ad, bildirim['goz'][ad]['iris'])

# ---------------------------------------------------------------- varlıklar
BOYUT = {'sac': 512, 'kas': 256, 'kirpik': 128, 'sakal': 512, 'gozluk': 256, 'sapka': 384, 'ayakkabi': 512}
for v in KATALOG['varliklar']:
    vid = v['id']
    if vid not in bildirim['varliklar']:
        continue
    b = bildirim['varliklar'][vid]
    kaynak = os.path.basename(os.path.dirname(v['mhclo']))
    lis = LISANS.get(kaynak, (None, None, None))
    if lis[0] != 'CC0':
        raise SystemExit('CC0 olmayan varlık: ' + vid + ' ' + str(lis))
    b['kaynak'] = {'ad': kaynak, 'paket': lis[1], 'yazar': lis[2], 'lisans': lis[0]}
    m = mhmat(os.path.join(UDATA, v['mhclo']))
    mod = v.get('renk', 'orijinal' if v['tur'] in ('ayakkabi', 'gozluk') else 'tint')
    alfa = v['tur'] in ('sac', 'kas', 'kirpik', 'sakal') or m.get('transparent', False)
    b.update({'renk': mod, 'alfa': alfa, 'cift': not m.get('backfaceCull', True) or v['tur'] in ('sac', 'elbise', 'alt', 'set', 'ust', 'sakal'),
              'puruz': v.get('puruz'), 'altZ': v.get('altZ'), 'metal': v.get('metal')})
    dif = m.get('diffuseTexture')
    boyut = BOYUT.get(v['tur'], 768)
    if dif:
        if mod == 'tint':
            d, mask, _ = ayrinti(dif, vid, boyut, v.get('siniflar'), alfa, m.get('transparencymapTexture'))
            b['doku'] = d
            if mask:
                b['maske'] = mask
        else:
            im = Image.open(dif)
            im = im.convert('RGBA') if alfa else im.convert('RGB')
            b['doku'] = kaydet(im, vid, boyut)
    else:
        b['renkSabit'] = '#%02x%02x%02x' % tuple(int(min(1, x) * 255) for x in m.get('diffuseColor', [0.5, 0.5, 0.5]))
    if m.get('normalmapTexture'):
        b['normal'] = normal(m['normalmapTexture'], vid)
    elif (m.get('bumpmapTexture') or m.get('bumpTexture')) and v['tur'] not in ('kas', 'kirpik', 'sac'):
        b['normal'] = bump2normal(m.get('bumpmapTexture') or m.get('bumpTexture'), vid)
    print('varlık', vid, b.get('doku'), b.get('maske'), b.get('normal'))

json.dump(bildirim, open(os.path.join(HEDEF, 'insan.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
tops = sum(os.path.getsize(os.path.join(DOKU, f)) for f in os.listdir(DOKU))
print('dokular toplam', round(tops / 1024), 'KB')
