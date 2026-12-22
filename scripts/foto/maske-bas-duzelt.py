# Avatar baş dokusunun boyama maskesi (public/insan/<avatar>/maske_bas.webp: R deri, G saç) — 4. tur düzeltmesi.
# Özgün maskede başa boyanmış saçın bir kısmı (kâkül, alın ve şakaktaki saç, ense) sınıfsız (siyah) kalıyordu; fotogerçekçi
# düzenleyicide saç rengi değişince bu bölgeler eski renginde kalıyordu. Doku uzayında, baş dokusunun (bas.webp) rengi
# maskedeki saç piksellerinin renk dağılımına tenden daha yakın olan sınıfsız ya da deri pikselleri saç sınıfına alınır
# (yalnızca mevcut saç bölgesinin yakınında; göz, ağız ve kulak içi dokusu dokunulmaz). Çıktı PNG, kisi.py tarifinde
# doku.maske_bas yerine kullanılır.
#   python3 scripts/foto/maske-bas-duzelt.py <public/insan> <çıkış klasörü> [avatar ...]
import sys, os
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from maske_duzelt import _lab

KOK, CIK = sys.argv[1], sys.argv[2]
os.makedirs(CIK, exist_ok=True)
avs = sys.argv[3:] or sorted(d for d in os.listdir(KOK) if os.path.exists(os.path.join(KOK, d, 'maske_bas.webp')))
for av in avs:
    m = np.asarray(Image.open(os.path.join(KOK, av, 'maske_bas.webp')).convert('RGB')).astype(np.float32) / 255
    N = m.shape[0]
    b = np.asarray(Image.open(os.path.join(KOK, av, 'bas.webp')).convert('RGB').resize((N, N), Image.LANCZOS)).astype(np.float32)
    L = _lab(b)
    sac = (m[..., 1] > 0.8) & (m[..., 0] < 0.2)
    out = m.copy()
    yy, xx = np.mgrid[0:N, 0:N] / N
    # deri örneği: yüzün ortası (yanaklar ve alın altı; Rocketbox baş dokusunda yüz ortada, burun ~%35 yükseklikte)
    yanak = (((xx - 0.5) / 0.1) ** 2 + ((yy - 0.33) / 0.05) ** 2 < 1) & (m[..., 0] > 0.5)
    if sac.sum() > 500 and yanak.sum() > 100:
        # sac örneği: mevcut saç sınıfının deriye benzemeyen kısmı
        ds = L[yanak]; mu2, sd2 = np.median(ds, 0), np.maximum(ds.std(0), [5, 2.5, 2.5])
        d2 = np.sqrt((((L - mu2) / sd2) ** 2).sum(-1))
        hs = L[sac & (d2 > 3)]
        if len(hs) < 200: hs = L[sac]
        mu, sd = np.median(hs, 0), np.maximum(hs.std(0), [5, 2.5, 2.5])
        d1 = np.sqrt((((L - mu) / sd) ** 2).sum(-1))
        # yüz çekirdeği (göz, burun, ağız çevresi) daima deri; alt bant (göz/ağız içi/diş dokuları) dokunulmaz
        cekirdek = ((xx - 0.5) / 0.12) ** 2 + ((yy - 0.355) / 0.085) ** 2 < 1
        ust = yy < 0.6
        # doku: saç tel tel (ince ölçekte parlaklık değişimi büyük), deri düz
        Lp = Image.fromarray(np.clip(L[..., 0] * 2.55, 0, 255).astype(np.uint8))
        o1 = np.asarray(Lp.filter(ImageFilter.BoxBlur(2))).astype(np.float32); o2 = np.asarray(Image.fromarray(np.clip((L[..., 0] * 2.55) ** 2 / 255, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(2))).astype(np.float32) * 255
        v = np.sqrt(np.maximum(o2 - o1 ** 2, 0)) / 2.55
        dokubolge = ((yy < 0.42) | ((yy > 0.6) & (xx > 0.28))) & ~cekirdek
        kirmizi_ic = np.asarray(Image.fromarray(((m[..., 0] > 0.5) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(7))) > 0
        yakin = np.asarray(Image.fromarray((sac * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(int(N * 0.15) | 1))) > 0
        sacmi = (ust & ~cekirdek & yakin & (d1 < 2.5) & (d1 < 0.7 * d2)) | (dokubolge & kirmizi_ic & (v > 4.5) & (d2 > 2.0) & (d1 < 4))
        derimi = ust & ~cekirdek & (d2 < 2.5) & (d2 < 0.7 * d1)
        f = lambda x, r: np.asarray(Image.fromarray((x * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255
        ag = f(sacmi, 0.8); dg = f(derimi & (m[..., 1] > 0.5), 0.8)
        out[..., 1] = np.clip(np.maximum(out[..., 1], ag) - dg, 0, 1)
        out[..., 0] = np.clip(np.maximum(out[..., 0] * (1 - ag), dg), 0, 1)
        print(av, 'saç +%.1f%%' % (100 * (ag > 0.5).sum() / sac.sum()), 'deri +%.1f%%' % (100 * (dg > 0.5).sum() / sac.sum()))
    Image.fromarray(np.clip(out * 255 + 0.5, 0, 255).astype(np.uint8)).save(os.path.join(CIK, av + '.png'))
