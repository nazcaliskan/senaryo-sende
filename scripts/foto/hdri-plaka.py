# Fotoğraf arka planlı plaka (6. tur): Poly Haven HDRI'sının 8K tonlanmış JPG'si (CC0) plaka kamerasının görüşüne
# yeniden yansıtılır (Blender'sız, az bellek). Kamera plaka.py ile aynı: 28 mm, 36 mm yatay sensör, 2880x1920, ufuk
# karenin üstten %40'ında (kaydırma: dikeyler dik), göz hizası. Ayarlar plaka.json'daki mekân/ruh hâli kaydından:
# hdriPlaka.ad, hdriDon (derece; plaka.py'nin dünya döndürmesiyle aynı yön), hdriRenk (doğrusal çarpan), hdriDoygun,
# pozEk (pozlama, durak). Çıktı plaka.py gibi: <çıktı.png> ve <çıktı.png>.json; sonra plaka-son.py.
#   python3 scripts/foto/hdri-plaka.py <foto klasörü> <mekân> <ruh hâli> <çıktı.png>
# JPG'ler: <foto klasörü>/hdrijpg/<ad>.jpg (yoksa indirilir: api.polyhaven.com, "tonemapped").
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageFilter
FOTO, SET, MOOD, CIKTI = sys.argv[1:5]
BURASI = os.path.dirname(os.path.abspath(__file__))
TUM = json.load(open(os.path.join(BURASI, 'plaka.json')))
def birlestir(*s):
    o = {}
    for x in s:
        for k, v in (x or {}).items(): o[k] = birlestir(o.get(k), v) if isinstance(v, dict) and isinstance(o.get(k), dict) else v
    return o
SA = TUM.get(SET, {}); A = birlestir(SA.get('_hepsi'), SA.get(MOOD))
HP = A.get('hdriPlaka')
if not HP: sys.exit('hdriPlaka yok: %s %s' % (SET, MOOD))
ad = HP['ad']; d = os.path.join(FOTO, 'hdrijpg'); os.makedirs(d, exist_ok=True); jpg = os.path.join(d, ad + '.jpg')
if not os.path.exists(jpg):
    url = json.loads(subprocess.run(['curl', '-sSfL', 'https://api.polyhaven.com/files/' + ad], check=True, capture_output=True).stdout)['tonemapped']['url']
    subprocess.run(['curl', '-sSfL', '-o', jpg, url], check=True)
eq = np.asarray(Image.open(jpg).convert('RGB')).astype(np.float32) / 255
eh, ew = eq.shape[:2]
W, H = 2880, 1920; lens = A.get('kamera', {}).get('lens', 28); ufuk = 0.40
f = lens / 36 * W
X, Y = np.meshgrid((np.arange(W) + 0.5 - W / 2) / f, (np.arange(H) + 0.5 - ufuk * H) / f)
az = np.arctan2(X, 1.0); el = -np.arctan2(Y, np.sqrt(1 + X ** 2))
u0 = (0.25 - float(A.get('hdriDon', 0)) / 360.0) % 1.0
u = ((u0 + az / (2 * np.pi)) % 1.0) * ew - 0.5; v = (0.5 - el / np.pi) * eh - 0.5
x0 = np.floor(u).astype(int); y0 = np.clip(np.floor(v).astype(int), 0, eh - 2); fx = (u - x0)[..., None]; fy = np.clip(v - y0, 0, 1)[..., None]
x0 %= ew; x1 = (x0 + 1) % ew
img = (eq[y0, x0] * (1 - fx) + eq[y0, x1] * fx) * (1 - fy) + (eq[y0 + 1, x0] * (1 - fx) + eq[y0 + 1, x1] * fx) * fy
del eq
# doğrusal ışıkta ton: pozlama, renk çarpanı, doygunluk
lin = np.where(img <= 0.04045, img / 12.92, ((img + 0.055) / 1.055) ** 2.4)
lin *= 2.0 ** float(A.get('pozEk', 0)) * np.array(A.get('hdriRenk', (1, 1, 1)), np.float32)
ds = float(A.get('hdriDoygun', 1.0))
if ds != 1.0:
    l = (lin * np.array([0.2126, 0.7152, 0.0722], np.float32)).sum(-1, keepdims=True); lin = l + (lin - l) * ds
lin = lin / (1 + np.maximum(lin - 1, 0) * 0.5)   # parlakları yumuşak sıkıştır
srgb = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * np.power(np.clip(lin, 0, None), 1 / 2.4) - 0.055)
out = Image.fromarray(np.clip(srgb * 255 + 0.5, 0, 255).astype(np.uint8))
# 8K kaynaktan ~2 kat büyütme: çok hafif yumuşatma (alan derinliği gibi, büyütme pürüzü kalmasın)
out = out.filter(ImageFilter.GaussianBlur(float(A.get('hdriYumusak', 0.8))))
out.save(CIKTI, compress_level=3)
json.dump({'set': SET, 'mood': MOOD, 'ufuk': ufuk, 'ufukDogru': 1, 'kamera': {'konum': [0, 1.6, 3.8], 'lens': lens, 'don': 0}, 'hdri': ad},
          open(CIKTI + '.json', 'w'))
print('tamam', SET, MOOD, ad)
