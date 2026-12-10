# Kapak son işlemi (Python 3 + Pillow + numpy; Blender gerekmez): Cycles çıktısına yumuşak kenar karartma ve çok ince
# film greni ekler, WebP'ye çevirir (dikey ~120-200 KB). Başlık görsele gömülmez.
#   python3 scripts/kapak/son.py <girdi.png> <çıktı.webp> [vinyet=0.35] [kalite=80]
import sys
import numpy as np
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
vin = float(sys.argv[3]) if len(sys.argv) > 3 else 0.45
q = int(sys.argv[4]) if len(sys.argv) > 4 else 80
ham = Image.open(src).convert('RGB')
if ham.width / ham.height > 1.7 and ham.width < 1920: ham = ham.resize((1920, 1080), Image.LANCZOS)   # geniş kapak 1600x900 çizilir
im = np.asarray(ham).astype(np.float32) / 255
h, w = im.shape[:2]
y, x = np.mgrid[0:h, 0:w]
# elips kenar karartma (görüntü oranına göre), merkez biraz yukarıda (yüzler üst yarıda)
dx = (x - w / 2) / (w / 2); dy = (y - h * 0.45) / (h / 2)
r = np.sqrt(dx * dx * 0.85 + dy * dy * 0.75)
k = 1 - vin * np.clip((r - 0.5) / 0.8, 0, 1) ** 1.5
im = im * k[..., None]
# film greni (parlaklığa göre, gölgelerde biraz daha)
rng = np.random.default_rng(7)
g = rng.normal(0, 1, (h, w)).astype(np.float32)
lum = im.mean(2, keepdims=True)
im = im + g[..., None] * 0.012 * (1.2 - lum)
out = Image.fromarray((np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8))
# kalite: verilen değerden başlanır; dosya hedef aralığın (dikey ~120-200 KB, geniş ~100-220 KB) altında kalırsa
# (yumuşak, bulanık görüntülerde) kalite artırılır, üstüne çıkarsa azaltılır
alt, ust = (120, 200) if out.height > out.width else (100, 220)
import io
def boyut(k):
    b = io.BytesIO(); out.save(b, 'WEBP', quality=k, method=6); return b.tell() / 1024
while q < 95 and boyut(q) < alt: q += 2
while q > 60 and boyut(q) > ust: q -= 3
out.save(dst, 'WEBP', quality=q, method=6)
print(dst, out.size, 'q', q, round(__import__('os').path.getsize(dst) / 1024), 'KB')
