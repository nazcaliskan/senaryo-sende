# Oyuncu kıyafet seçimi (4. tur): avatarın başı + başka bir avatarın gövdesi, görüntü uzayında birleştirilir.
# Rocketbox oyuncu avatarları aynı iskelet, aynı ölçek (olcek=en=1), aynı duruş, kamera ve ışıkla çizildiği için
# (cinsiyet içinde) pikseller birebir hizalıdır; Blender'da baş/gövde birleştirmesi (insan_bl.kiyafet_tak) gerekmez.
# Katman sırası gerçekteki gibi: gövde avatarının giysisi boynu örter, avatarın saçı giysinin üstüne düşer; gövde
# avatarının derisi (eller, boyun, göğüs) bu avatarın tenine çekilir; gövde avatarının başı (saçı, yüzü) silinir.
# Yalnızca numpy + Pillow.
import numpy as np
from PIL import Image, ImageFilter


def _dog(c):
    c = c / 255.0; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def _geri(x):
    x = np.clip(x, 0, 1); return np.where(x <= 0.0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - 0.055) * 255


def _yumusat(m, r):
    return np.asarray(Image.fromarray(np.clip(m * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255


def birlestir(A, MA, D, MD, B, ten_carpan):
    """A, D: (H, W, 4) uint8 avatar ve gövde görüntüleri (aynı aile), MA, MD: (H, W, 3) uint8 boyama maskeleri.
    ten_carpan: gövde derisine (doğrusal, kanal başına) çarpan. Dönen: (görüntü RGBA uint8, maske RGB uint8)."""
    H, W = A.shape[:2]
    ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0]); gx, gy = B['goz']
    yy = np.arange(H, dtype=np.float32)[:, None] * np.ones((1, W), np.float32)
    ma, md = MA.astype(np.float32) / 255, MD.astype(np.float32) / 255
    aA, aD = A[..., 3].astype(np.float32) / 255, D[..., 3].astype(np.float32) / 255
    bas_bolge = np.clip((gy + 0.30 * ppm - yy) / (0.04 * ppm), 0, 1)          # omuz hizasının üstü
    sac_bolge = np.clip((gy + 0.55 * ppm - yy) / (0.05 * ppm), 0, 1)         # omuzlara dökülen saç
    giysiD = np.clip((md[..., 2] - 0.3) / 0.4, 0, 1)
    # avatarın katkısı: saçı (her yerde, omuzların biraz altına kadar), yüzü/boynu (gövdenin giysisi olmayan yerde) ve
    # baştaki sınıfsız pikseller (göz, ağız içi, kaş, gözlük): gövde avatarının giysisi örtmüyorsa
    sacA = np.clip((ma[..., 1] - 0.3) / 0.4, 0, 1) * sac_bolge
    giysiA = np.clip((ma[..., 2] - 0.3) / 0.4, 0, 1)
    tenA = (1 - giysiA) * (1 - giysiD) * bas_bolge
    wA = np.maximum(sacA, tenA) * (aA > 0.01)
    wA = _yumusat(wA, 1.2)
    # gövde avatarının başı: saçı ve omuz hizasının üstündeki derisi (avatar orada değilse saydam olur)
    sacD = np.clip((md[..., 1] - 0.3) / 0.4, 0, 1)
    tenD_ust = np.clip((md[..., 0] - 0.3) / 0.4, 0, 1) * np.clip((gy + 0.16 * ppm - yy) / (0.03 * ppm), 0, 1)
    sinifsizD = (md.max(-1) < 0.3) * bas_bolge * np.clip((gy + 0.12 * ppm - yy) / (0.03 * ppm), 0, 1)
    silD = _yumusat(np.clip(np.maximum.reduce([sacD * sac_bolge, tenD_ust, sinifsizD]), 0, 1), 1.0)
    # gövde derisi bu avatarın tenine
    Dl = _dog(D[..., :3].astype(np.float32))
    tenD = np.clip((md[..., 0] - 0.2) / 0.5, 0, 1)[..., None]
    Dl = Dl * (1 + (np.array(ten_carpan, np.float32) - 1) * tenD)
    Drgb = _geri(Dl)
    aD2 = aD * (1 - silD)
    # birleşim ("over": avatar katmanı gövdenin üstünde)
    a_ust = aA * wA
    a = a_ust + aD2 * (1 - a_ust)
    rgb = (A[..., :3] * a_ust[..., None] + Drgb * (aD2 * (1 - a_ust))[..., None]) / np.maximum(a, 1e-4)[..., None]
    out = np.dstack([rgb, a * 255])
    M = ma * wA[..., None] + md * (1 - wA[..., None])
    return np.clip(out + 0.5, 0, 255).astype(np.uint8), np.clip(M * 255 + 0.5, 0, 255).astype(np.uint8)
