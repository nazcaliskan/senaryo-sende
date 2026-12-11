# Rocketbox dokularını oyuna hazırlar ve boyama maskelerini çıkarır (sistem Python'u: numpy + Pillow).
#
#   python3 -I scripts/insan-rb/dokular.py <Rocketbox Assets/Avatars klasörü> <donustur.py çıkışı> <public/insan>
#
# Her avatar için public/insan/<id>/ altına:
#   bas.webp, govde.webp, sac.webp (+ ek_*.webp)   renk dokuları 1024 px (sRGB); *_d.webp 512 px (hafif kalite)
#   bas_n.webp, govde_n.webp (+ ek_*_n.webp)       normal dokuları 1024 px; *_n_d.webp 512 px
#   maske_bas.webp   R = deri, G = saç (saç derisine boyalı saç)                  512 px
#   maske_govde.webp R = deri, G = üst giysi, B = alt giysi                       512 px
# Maskeler, donustur.py'nin UV taramasından (her doku pikselinin baskın kemiği ve 3B konumu) ve renkten çıkarılır:
#   deri   = yüzün yanak bölgesinden ölçülen deri rengine yakın (CIELAB ΔE) ve deri açıkta olabilecek bir kemikte
#   saç    = baş dokusunda alın saç çizgisinin üstü / ense, deri renginden uzak
#   üst/alt giysi = gövde/kol kemikleri ya da bel çizgisinin (pelvis + 3 cm; katalogda ustZ ile değişir) üstü / altı
# Referans renkler (ortalamalar) bildirime yazılır: oyunda renk değiştirme bunlara göre oranlanır.
import sys, os, json, glob
import numpy as np
from PIL import Image

AV, ARA, HEDEF = sys.argv[1], sys.argv[2], sys.argv[3]
BURASI = os.path.dirname(os.path.abspath(__file__))
KATALOG = json.load(open(os.path.join(BURASI, 'katalog.json')))
SADECE = set(sys.argv[4:])
R = 512


def srgb_lin(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def lab(rgb):
    l = srgb_lin(rgb)
    M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
    xyz = l @ M.T / np.array([0.9505, 1.0, 1.089])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def hexrenk(c):
    return '#%02x%02x%02x' % tuple(int(round(v * 255)) for v in np.clip(c, 0, 1)[:3])


def doku_bul(klasor, onek, tur):
    # bazı avatarlarda baş dokusu çeşitli: malzeme f110_A_head, doku f110_head_color_a.tga
    if '_A_' in onek:
        y = os.path.join(klasor, onek.replace('_A_', '_') + '_' + tur + '_a.tga')
        if os.path.exists(y): return y
    onek = onek.replace('equpiment', 'equipment')   # bir avatarda malzeme adı yazım hatalı
    adaylar = sorted(glob.glob(os.path.join(klasor, onek + '*_' + tur + '.tga')))
    tam = os.path.join(klasor, onek + '_' + tur + '.tga')
    if os.path.exists(tam): return tam
    adaylar = [a for a in adaylar if not a.endswith('_wrinkle.tga')]
    return adaylar[0] if adaylar else None


def kaydet(im, yol, q, kayipsiz=False):
    im.save(yol, 'WEBP', quality=q, method=6, lossless=kayipsiz)
    return os.path.getsize(yol)


bildirim = {}
for K in KATALOG:
    kim = K['id']
    if SADECE and kim not in SADECE: continue
    meta = json.load(open(os.path.join(ARA, kim + '.json')))
    uv = np.load(os.path.join(ARA, kim + '_uv.npz'))
    tex_klasor = os.path.join(AV, K['kaynak'], 'Textures')
    out = os.path.join(HEDEF, kim); os.makedirs(out, exist_ok=True)
    boyut = {}
    renkler = {}
    for mal, onek in meta['kaynak'].items():
        if mal == 'goz': continue
        rk = doku_bul(tex_klasor, onek, 'color'); nk = doku_bul(tex_klasor, onek, 'normal')
        if not rk: print('UYARI doku yok', kim, mal, onek); continue
        im = Image.open(rk); im = im.convert('RGBA' if im.mode == 'RGBA' else 'RGB')
        if mal == 'sac':
            # saç kartlarının saydam kenarları: renk, saydam piksellere taşırılır (alfa kenarında koyu/açık hale olmasın)
            a = np.asarray(im).astype(np.float32) / 255
            al = a[..., 3:4]
            ort = (a[..., :3] * al).sum((0, 1)) / max(al.sum(), 1)
            a[..., :3] = a[..., :3] * (al > 0.05) + ort * (al <= 0.05)
            im = Image.fromarray((a * 255).astype(np.uint8), 'RGBA')
            renkler['sac_ort'] = ort
        renkler[mal] = np.asarray(im.convert('RGB').resize((R, R), Image.BOX), np.float32) / 255
        for ek, px in (('', 1024), ('_d', 512)):
            boyut[mal + ek] = kaydet(im.resize((px, px), Image.LANCZOS), os.path.join(out, mal + ek + '.webp'), 80 if mal != 'sac' else 85)
        if nk:
            n = Image.open(nk).convert('RGB')
            for ek, px in (('_n', 1024), ('_n_d', 512)):
                boyut[mal + ek] = kaydet(n.resize((px, px), Image.LANCZOS), os.path.join(out, mal + ek + '.webp'), 82)

    goz = np.array(meta['goz']); pelvis_z = meta['pelvis'][2]
    # ---- deri referansı: yanaklar
    bas_c, bas_s, bas_x = renkler['bas'], uv['bas_sinif'], uv['bas_xyz']
    x, y, z = bas_x[..., 0], bas_x[..., 1], bas_x[..., 2]
    yanak = (bas_s > 0) & (z > goz[2] - 0.075) & (z < goz[2] - 0.025) & (np.abs(x) > 0.025) & (np.abs(x) < 0.058) & (y < goz[1] + 0.03)
    if yanak.sum() < 20: print('UYARI yanak az', kim, yanak.sum())
    ten = np.median(bas_c[yanak], 0)
    tenL = lab(ten[None])[0]
    # ---- baş maskesi
    dE = np.linalg.norm(lab(bas_c) - tenL, axis=-1)
    kapli = bas_s > 0
    on = y < goz[1] + 0.045
    sac_bolge = kapli & (((z > goz[2] + 0.06) & on) | ((z > goz[2] + 0.005) & ~on & (np.abs(x) > 0.055)) | ((y > goz[1] + 0.1) & (z > goz[2] - 0.13)))
    sac_m = sac_bolge * ss(12, 26, dE)
    deri_bas = kapli * (1 - ss(14, 30, dE)) * (1 - sac_m)
    m = np.stack([deri_bas, sac_m, np.zeros_like(deri_bas)], -1)
    boyut['maske_bas'] = kaydet(Image.fromarray((m * 255).astype(np.uint8)), os.path.join(out, 'maske_bas.webp'), 90)
    sac_bas = (bas_c * sac_m[..., None]).sum((0, 1)) / max(sac_m.sum(), 1) if sac_m.sum() > 50 else None
    # ---- gövde maskesi
    gc, gs, gx = renkler['govde'], uv['govde_sinif'], uv['govde_xyz']
    gz = gx[..., 2]
    dEg = np.linalg.norm(lab(gc) - tenL, axis=-1)
    # gövde dokusunda deri rengi ellerden ölçülür (eller hemen hep çıplak); kol/bacakta sıkı, gövde ve ayakta çok sıkı eşik
    el = (gs == 6) & (dEg < 22)
    tenG = lab(np.median(gc[el], 0)[None])[0] if el.sum() > 50 else tenL
    dEh = np.linalg.norm(lab(gc) - tenG, axis=-1)
    deri_g = (np.isin(gs, [2, 6]) * (1 - ss(14, 24, dEg)) + np.isin(gs, [4, 5, 8, 9]) * (1 - ss(6, 11, dEh)) + np.isin(gs, [3, 10]) * (1 - ss(4, 7, dEh)))
    ustZ = K.get('ustZ', pelvis_z + 0.03)
    ust = (np.isin(gs, [2, 3, 4, 5]) | (np.isin(gs, [7, 8, 9]) & (gz > ustZ))).astype(np.float32) * (1 - deri_g)
    alt = (np.isin(gs, [7, 8, 9]) & (gz <= ustZ)).astype(np.float32) * (1 - deri_g)
    m = np.stack([deri_g, ust, alt], -1)
    boyut['maske_govde'] = kaydet(Image.fromarray((m * 255).astype(np.uint8)), os.path.join(out, 'maske_govde.webp'), 90)
    ort = lambda c, w: ((c * w[..., None]).sum((0, 1)) / max(w.sum(), 1)) if w.sum() > 30 else None
    ref = {'ten': hexrenk(ten), 'sac': hexrenk(renkler['sac_ort']) if 'sac_ort' in renkler else None,
           'sacBas': hexrenk(sac_bas) if sac_bas is not None else None,
           'ust': hexrenk(ort(gc, ust)) if ort(gc, ust) is not None else None, 'alt': hexrenk(ort(gc, alt)) if ort(gc, alt) is not None else None}
    ek = sorted(m for m in meta['kaynak'] if m.startswith('ek_'))
    malz = sorted(m for m in meta['malzemeler'] if m in renkler or m == 'goz')
    bildirim[kim] = {k: K[k] for k in ('cins', 'yaslar', 'giysi', 'etiket')}
    bildirim[kim].update({'kaynak': K['kaynak'], 'boy': round(meta['boy'], 3), 'gozY': round(float(goz[2]), 3), 'anahtarlar': meta['anahtarlar'],
                          'ek': ek, 'malz': malz, 'normal': sorted(k[:-2] for k in boyut if k.endswith('_n')), 'ref': ref,
                          'alt': K.get('alt', 'pantolon'), 'boyut': boyut})
    print(kim, ref, 'yanak', int(yanak.sum()), 'KB', sum(boyut.values()) // 1024)

yol = os.path.join(ARA, 'dokular.json')
eski = json.load(open(yol)) if SADECE and os.path.exists(yol) else {}
eski.update(bildirim)
json.dump(eski, open(yol, 'w'), ensure_ascii=False, indent=1)
