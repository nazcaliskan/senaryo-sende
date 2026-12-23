# Oyuncu kıyafet seçenekleri (4. tur): her oyuncu avatarı × kıyafet (src/insan/kiyafet3d.js) için gövde görüntüsü
# ve boyama maskesi, avatarın ve gövde avatarının son (yapay zekâ ile işlenmiş) görüntülerinden görüntü uzayında
# birleştirilir (scripts/foto/kiyafet_birlestir.py). İfade şeritleri avatarınkiyle ortaktır (bildirimde 'serit').
#   python3 scripts/foto/kiyafet-son.py <cizim2> <public/foto/kisi> [avatar ...]
# Piksel kaynağı: SON_AI4 (cizim_ai4) > SON_AI (cizim_ai) > cizim2 (kisi-son.py ile aynı öncelik), WebP kisi-son.py
# ile aynı ayarlarla (netlik, kalite 88).
import sys, os, json, re, zlib, importlib.util
import numpy as np
from PIL import Image

KAYNAK, HEDEF = sys.argv[1], sys.argv[2]
SADECE = set(sys.argv[3:])
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kiyafet_birlestir as kb, maske_duzelt
BILDIRIM = os.path.join(os.path.dirname(HEDEF.rstrip('/')), 'kisi.json')
AI = [d for d in (os.environ.get('SON_AI4'), os.environ.get('SON_AI')) if d]

js = open(os.path.join(KOK, 'src/insan/katalog3d.js'), encoding='utf8').read()
AVATARLAR = json.loads(re.search(r'export const AVATARLAR = (\{.*?\});\n', js, re.S).group(1))
kj = open(os.path.join(KOK, 'src/insan/kiyafet3d.js'), encoding='utf8').read()
KIY = {c: dict(re.findall(r"(\w+): '(\w+)'", re.search(c + r': \{([^}]*)\}', kj).group(1))) for c in ('k', 'e')}


def piksel(kim, aile, ad='govde.png'):
    for d in AI:
        p = os.path.join(d, kim, aile)
        if os.path.exists(os.path.join(p, '.tamam')) and os.path.exists(os.path.join(p, ad)): return os.path.join(p, ad)
    return os.path.join(KAYNAK, kim, aile, ad)


def netlik(rgb, alfa):   # kisi-son.py ile aynı
    from PIL import ImageFilter
    a = alfa[..., None].astype(np.float32) / 255; x = rgb.astype(np.float32)
    def bul(d, r): return np.asarray(Image.fromarray(np.clip(d, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)
    pa = bul(x * a, 18); aa = bul(np.repeat(a * 255, 3, -1), 18)[..., :1] / 255
    y = x + 0.15 * (x - pa / np.maximum(aa, 1e-3)); t = np.clip(y / 255, 0, 1)
    t = t + 0.06 * (t - 0.5) * (1 - np.abs(2 * t - 1))
    return np.clip(t * 255, 0, 255)


def lin(h):
    c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def maske(kim, B):
    m = np.asarray(Image.open(os.path.join(KAYNAK, kim, 'maske.png')).convert('RGB'))
    g = np.asarray(Image.open(piksel(kim, 'gun')).convert('RGBA'))
    return maske_duzelt.duzelt(m, g, B)


bildirim = json.load(open(BILDIRIM)); ISLENEN = []


def tek(is_):
    """Bir avatar × kıyafet: görüntüler ve maske yazılır, bildirim girdisi döner (süreç havuzunda)."""
    av, kiy, donor = is_
    taban = 'oyuncu.' + av; A = AVATARLAR[av]; dk = 'oyuncu.' + donor
    B = json.load(open(os.path.join(KAYNAK, taban, 'bilgi.json')))
    kim = taban + '_' + kiy; out = os.path.join(HEDEF, kim); os.makedirs(out, exist_ok=True)
    MA = maske(taban, B); MD = maske(dk, B)
    ten = np.clip(lin(A['ref']['ten']) / np.maximum(lin(AVATARLAR[donor]['ref']['ten']), 0.01), 0.6, 1.6)
    b0 = bildirim[taban]; boy = b0['boylar'][0]; kbt = 0; M = None
    for aile in b0['aileler']:
        Ai = np.asarray(Image.open(piksel(taban, aile)).convert('RGBA')); Di = np.asarray(Image.open(piksel(dk, aile)).convert('RGBA'))
        O, M = kb.birlestir(Ai, MA, Di, MD, B, ten)
        O = O.copy(); O[..., :3] = netlik(O[..., :3], O[..., 3]).astype(np.uint8)
        im = Image.fromarray(O, 'RGBA'); H, W = O.shape[:2]
        if boy != H: im = im.resize((round(W * boy / H), boy), Image.LANCZOS)
        os.makedirs(os.path.join(out, aile), exist_ok=True)
        p = os.path.join(out, aile, 'g%d.webp' % boy); im.save(p, 'WEBP', quality=int(os.environ.get('KIY_Q', '84')), alpha_quality=88, method=6); kbt = max(kbt, os.path.getsize(p))
    mk = Image.fromarray(M); H, W = M.shape[:2]; mb = min(boy, 768)   # kıyafet maskesi: 768 px (site boyutu)
    mk.resize((round(W * mb / H), mb), Image.LANCZOS).save(os.path.join(out, 'm%d.webp' % boy), 'WEBP', lossless=True, method=6)
    v = 0
    for kok_, _, fs in sorted(os.walk(out)):
        for f in sorted(fs): v = zlib.crc32(open(os.path.join(kok_, f), 'rb').read(), v)
    print(kim, '%d KB' % (kbt / 1024), flush=True)
    return kim, {**b0, 'v': '%08x' % v, 'pozlar': ['A'], 'serit': taban, 'govdeAvatar': donor, 'maske': 1, 'kb': {str(boy): round(kbt / 1024)}}


isler = []
for av in sorted(AVATARLAR):
    if SADECE and av not in SADECE: continue
    taban = 'oyuncu.' + av
    if taban not in bildirim or not os.path.exists(os.path.join(KAYNAK, taban, 'maske.png')): continue
    for kiy, donor in KIY[AVATARLAR[av]['cins']].items():
        if donor == av: continue
        if 'oyuncu.' + donor not in bildirim: print('gövde avatarı yok', donor); continue
        isler.append((av, kiy, donor))
from multiprocessing import Pool
with Pool(int(os.environ.get('KIY_IS', '3'))) as havuz:
    for kim, g in havuz.imap_unordered(tek, isler):
        bildirim[kim] = g; ISLENEN.append(kim)
import fcntl
with open('/tmp/kisi_json.kilit', 'w') as kl_:
    fcntl.flock(kl_, fcntl.LOCK_EX)
    guncel = json.load(open(BILDIRIM))
    for k_ in ISLENEN: guncel[k_] = bildirim[k_]
    json.dump(dict(sorted(guncel.items())), open(BILDIRIM + '.tmp', 'w'), separators=(',', ':')); os.replace(BILDIRIM + '.tmp', BILDIRIM)
print('bildirim', len(bildirim) - 1)
