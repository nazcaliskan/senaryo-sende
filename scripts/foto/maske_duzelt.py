# Oyuncu avatarlarının boyama maskesi (kisi.py maske.png: R deri, G saç, B giysi) düzeltmesi — 4. tur.
# Sorun: Cycles'ın saydamlık sekme sınırı yüzünden üst üste binen saç kartları (kâkül, yüze düşen tutamlar, ince teller)
# maskede siyah (sınıfsız) kalıyordu; düzenleyicide saç rengi değişince kâkül ve tutamlar eski renginde kalıyor, saç
# "yamalı" görünüyordu. Düzeltme görüntünün kendisinden: başın çevresinde sınıfsız (ya da çok zayıf sınıflı) ve rengi
# maskedeki saçın renk dağılımına yakın (tenden uzak) pikseller saç sınıfına alınır; 4. turun eklediği saç telleri
# (maskede hiç olmayan, alfası maskenin dışında kalan yerler) de saç olur. Yalnızca numpy + Pillow.
import numpy as np
from PIL import Image, ImageFilter


def _lab(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    X = c @ np.array([0.4124, 0.3576, 0.1805]); Y = c @ np.array([0.2126, 0.7152, 0.0722]); Z = c @ np.array([0.0193, 0.1192, 0.9505])
    f = lambda t: np.where(t > 0.008856, np.cbrt(t), 7.787 * t + 16 / 116)
    fx, fy, fz = f(X / 0.9505), f(Y), f(Z / 1.089)
    return np.stack([116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)], -1)


def _elips(H, W, cx, cy, rx, ry):
    yy, xx = np.mgrid[0:H, 0:W]
    return ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2 < 1


def duzelt(maske, govde, B):
    """maske: (H, W, 3) uint8 (kisi.py maske.png, düzeltilmiş baş dokusuyla), govde: (H, W, 4) uint8 (son pikseller),
    B: bilgi. (1) Kirpikler saç dokusunda olduğu için saç sınıfındaydı: saç rengi açılınca gözler parlıyordu — göz
    çevresinde saç sınıfı kaldırılır. (2) İnce gürültü (kolye zinciri, kenar) saç sınıfından temizlenir. (3) 4. turun
    eklediği saç telleri (maskede sınıfsız, görüntüde var, saçın yanında ve renginde) saç sınıfına alınır."""
    M = maske.copy(); H, W = M.shape[:2]
    ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0]); gx, gy = B['goz']
    G = Image.fromarray(M[..., 1]).filter(ImageFilter.MedianFilter(3))
    g = np.asarray(G).astype(np.float32)
    for ex in (gx - 0.033 * ppm, gx + 0.033 * ppm):
        g[_elips(H, W, ex, gy, 0.024 * ppm, 0.013 * ppm)] = 0
    al = govde[..., 3].astype(np.float32) / 255
    sac = (g > 200) & (M[..., 0] < 60) & (al > 0.95)
    if sac.sum() > 200:
        L = _lab(govde[..., :3].astype(np.float32))
        hs = L[sac]; mu = np.median(hs, 0); sd = np.maximum(hs.std(0), [6, 3, 3])
        d = np.sqrt((((L - mu) / sd) ** 2).sum(-1))
        yakin = np.asarray(Image.fromarray((sac * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25))) > 0
        yuz = _elips(H, W, gx, gy + 0.03 * ppm, 0.075 * ppm, 0.11 * ppm)
        tel = (M.max(-1) < 30) & (al > 0.05) & yakin & ~yuz & (d < 3.5)
        tel[int(gy + 0.25 * ppm):] = False
        g = np.maximum(g, tel * 255.0)
    M[..., 1] = np.clip(g, 0, 255).astype(np.uint8)
    return M
