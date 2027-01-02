# k22 giysi maskesi onarımı (kıyafet çeşitlemesi için): özgün maske_govde'de balıkçı yaka ceketle aynı (üst) kanalda, ceketin
# etek bandı pantolon kanalında, yaka kenarları sınıfsız. Çıktı: <çıkış>/k22_maske_govde.png (R deri, G ceket, B pantolon) ve
# <çıkış>/k22_maske_ic.png (R balıkçı yaka).   python3 kiyafet_maske_k22.py <public/insan> <çıkış klasörü>
import sys, os
import numpy as np
from PIL import Image, ImageFilter
KAY, CIK = sys.argv[1], sys.argv[2]; os.makedirs(CIK, exist_ok=True)
g = np.asarray(Image.open(os.path.join(KAY, 'k22', 'govde.webp')).convert('RGB')).astype(np.float32) / 255
H, W = g.shape[:2]
m = np.asarray(Image.open(os.path.join(KAY, 'k22', 'maske_govde.webp')).convert('RGB').resize((W, H), Image.NEAREST)).copy()
yy, xx = np.mgrid[0:H, 0:W] / np.array([H, W])[:, None, None]
deri = m[..., 0] > 128; ust = m[..., 1] > 128; alt = m[..., 2] > 128
mx = g.max(-1); mn = g.min(-1); sat = (mx - mn) / np.maximum(mx, 1e-3); lum = g.mean(-1)
def kutu(x0, x1, y0, y1): return (xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1)
# balıkçı yaka: boyun V'si ve alt parça, düşük doygunluklu (gri-krem çizgili)
ic_bolge = kutu(0.455, 0.545, 0.46, 0.64) | kutu(0.36, 0.64, 0.79, 0.87)
ic = ic_bolge & (sat < 0.32) & (lum > 0.04) & ~deri
ic = np.asarray(Image.fromarray((ic * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))).astype(bool) & ic_bolge & ~deri
# ceket rengi (kromatiklik): özgün üst kanalın medyanı
ref = np.median(g[ust & ~ic], 0); cr = ref / ref.sum()
kr = np.sqrt(((g / (g.sum(-1, keepdims=True) + 1e-3) - cr) ** 2).sum(-1))
ceket_renk = (kr < 0.07) & (sat > 0.15)
# etek bandı ve kol ağızları: gövde adasında (0.3<x<0.7) ya da üst yarıda (y<0.5) pantolon kanalında kalanlar ceket
bant = alt & (kutu(0.3, 0.7, 0.0, 0.79) | (yy < 0.5))
# yaka kenarları: ceket kanalına yakın, ceket renginde, sınıfsız pikseller
yakin = np.asarray(Image.fromarray((ust * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(17))).astype(bool)
kenar = yakin & ceket_renk & ~deri & ~alt
ceket = (ust | bant | kenar) & ~ic & ~deri
ceket = np.asarray(Image.fromarray((ceket * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))).astype(bool) & ~ic & ~deri
# kol ağızları (el adalarına bitişik tırtıklı uçlar): ceketin yakınında, ceket rengine daha geniş eşikle benzeyen pikseller
yakin2 = np.asarray(Image.fromarray((ceket * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25))).astype(bool)
ceket |= yakin2 & (kr < 0.12) & (sat > 0.1) & ~deri & ~ic & ~alt & (lum > 0.03)
pant = alt & ~bant
out = m.copy(); out[..., 1] = np.where(ceket, 255, 0); out[..., 2] = np.where(pant, 255, 0)
Image.fromarray(out).save(os.path.join(CIK, 'k22_maske_govde.png'))
ic_m = np.zeros_like(m); ic_m[..., 0] = np.where(ic, 255, 0)
Image.fromarray(ic_m).save(os.path.join(CIK, 'k22_maske_ic.png'))
print('ceket', int(ceket.sum()), 'ic', int(ic.sum()), 'pantolon', int(pant.sum()), 'bant', int(bant.sum()), 'kenar', int((kenar & ~ust).sum()))
