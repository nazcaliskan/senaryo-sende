# 4. tur: plaka kipindeki kapak çiziminin (kapak.py, saydam zemin + temas gölgesi) altına oyunun mekân plakasının aynı
# kesiti konur: arka plan alan derinliği için bulanık, ışık/renk plakaya göre; tek bir son renk derecelendirmesi.
#   python3 scripts/kapak/kapak-plaka.py <tarif.json> <dikey|genis> <çizim.png (RGBA)> <plaka.png (2880x1920)> <çıkış.png>
import sys, json
import numpy as np
from PIL import Image, ImageFilter
tarif, gor, cizim, plaka, cikis = sys.argv[1:6]
T = json.load(open(tarif)); PL = T['sahne']['plaka']
c = Image.open(cizim).convert('RGBA'); W, H = c.size
cx0, cy0, cw = PL['kirp'][gor]; ch = cw * H / W
bg = Image.open(plaka).convert('RGB').crop((int(round(cx0)), int(round(cy0)), int(round(cx0 + cw)), int(round(cy0 + ch)))).resize((W, H), Image.LANCZOS)
bg = bg.filter(ImageFilter.GaussianBlur(PL.get('bulanik', 0.006) * W))
b = np.asarray(bg).astype(np.float32) / 255
b = b * PL.get('arkaIsik', 1.0)                                    # arka planın parlaklığı (karakterlere göre)
x = np.asarray(c).astype(np.float32) / 255; a = x[..., 3:]
o = x[..., :3] * a + b * (1 - a)
# ortak derecelendirme: hafif S eğrisi ve plakanın tonuna doğru çok az
o = np.clip(o, 0, 1); o = o + 0.05 * (o - 0.5) * (1 - np.abs(2 * o - 1))
Image.fromarray((np.clip(o, 0, 1) * 255 + 0.5).astype(np.uint8)).save(cikis)
print('plaka', cikis)
