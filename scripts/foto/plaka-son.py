# Plaka son işlemi (sistem Python'u: numpy + Pillow): plaka.py'nin 2880x1920 ana karesinden oyunun WebP'leri ve bildirim.
#
#   python3 scripts/foto/plaka-son.py <ana kare.png> <public/foto> <mekân> <ruh hâli ya da _>
#
# Çıktı: <public/foto>/plaka/<mekân>/<ruh>_y.webp (yatay 1920x1080, 16:9 orta kırpım) ve <ruh>_d.webp (dikey 888x1920,
# telefon; orta kırpım), <public/foto>/plaka.json'a ufuk satırı (her kırpım için, üstten oran), karakterlerin renk tonu
# (karakterlerin duracağı orta bölgenin ortalama rengi, beyaza doğru yumuşatılmış) ve ışık çarpanı.
# Çok ince film greni eklenir (bant oluşmasın, fotoğraf dokusu); kenar karartma oyunda ayrı katmandır.
import sys, os, json, io
import numpy as np
from PIL import Image

src, kok, SET, MOOD = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
UFUK = float(sys.argv[5]) if len(sys.argv) > 5 else 0.40
ad = 'varsayilan' if MOOD == '_' else MOOD
os.makedirs(os.path.join(kok, 'plaka', SET), exist_ok=True)
im = Image.open(src).convert('RGB'); W, H = im.size
a = np.asarray(im).astype(np.float32) / 255

def gren(x, tohum):
    rng = np.random.default_rng(tohum)
    g = rng.normal(0, 1, x.shape[:2]).astype(np.float32)
    lum = x.mean(2, keepdims=True)
    return np.clip(x + g[..., None] * 0.010 * (1.15 - lum), 0, 1)

def kaydet(x, yol, alt, ust, q=82):
    out = Image.fromarray((x * 255 + 0.5).astype(np.uint8))
    def boy(k): b = io.BytesIO(); out.save(b, 'WEBP', quality=k, method=6); return b.tell() / 1024
    while q < 92 and boy(q) < alt: q += 2
    while q > 62 and boy(q) > ust: q -= 3
    out.save(yol, 'WEBP', quality=q, method=6)
    return round(os.path.getsize(yol) / 1024)

# yatay: 16:9 orta kırpım -> 1920x1080
hy = round(W * 9 / 16); y0 = (H - hy) // 2
yat = np.asarray(Image.fromarray((a[y0:y0 + hy] * 255).astype(np.uint8)).resize((1920, 1080), Image.LANCZOS)).astype(np.float32) / 255
kb_y = kaydet(gren(yat, 1), os.path.join(kok, 'plaka', SET, ad + '_y.webp'), 160, 380)
# dikey: telefon oranı (390x844 ~ 0.462) orta kırpım, tam yükseklik
wd = round(H * 0.4625); wd -= wd % 2; x0 = (W - wd) // 2
dik = a[:, x0:x0 + wd]
kb_d = kaydet(gren(dik, 2), os.path.join(kok, 'plaka', SET, ad + '_d.webp'), 140, 340)

# karakter tonu: orta bölge (genişliğin %30-70'i, yüksekliğin %25-85'i)
bol = a[int(H * 0.25):int(H * 0.85), int(W * 0.3):int(W * 0.7)]
ort = bol.reshape(-1, 3).mean(0)
lum = float(0.2126 * ort[0] + 0.7152 * ort[1] + 0.0722 * ort[2])
c = ort / max(ort.max(), 1e-4)
ton = 1 - 0.18 * (1 - c)                          # renk yönü korunur, gücü yumuşatılır (ışık ailesi asıl rengi verir)
# ışık çarpanı: bütün karenin orta parlaklığı (gece sahnesinde karakterler de karanlıkta kalsın)
dog = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
tum = float(np.median(0.2126 * dog[..., 0] + 0.7152 * dog[..., 1] + 0.0722 * dog[..., 2]))
isik = float(np.clip((max(tum, 1e-3) / 0.09) ** 0.3, 0.72, 1.04))
B_yol = os.path.join(kok, 'plaka.json')
try: B = json.load(open(B_yol))
except Exception: B = {}
import zlib
v = zlib.crc32(open(os.path.join(kok, 'plaka', SET, ad + '_d.webp'), 'rb').read(), zlib.crc32(open(os.path.join(kok, 'plaka', SET, ad + '_y.webp'), 'rb').read()))
B[SET + '/' + MOOD] = {'v': '%08x' % v, 'y': [1920, 1080], 'd': [wd, H], 'ufuk': {'y': round((UFUK * H - y0) / hy, 4), 'd': UFUK},
                       'ton': '#%02x%02x%02x' % tuple(int(round(v * 255)) for v in ton), 'isik': round(isik, 3), 'kb': {'y': kb_y, 'd': kb_d}}
json.dump(dict(sorted(B.items())), open(B_yol, 'w'), separators=(',', ':'))
print(SET, MOOD, 'yatay', kb_y, 'KB, dikey', kb_d, 'KB, ton', B[SET + '/' + MOOD]['ton'], 'ışık', round(isik, 2))
