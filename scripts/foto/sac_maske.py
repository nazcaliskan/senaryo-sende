# Baş dokusu saç maskesini (maske_bas G kanalı) onarır: Rocketbox maskesinde saç bölgesinde delikler var (yanlarda yüze
# bitişik saç, tepe şeritleri). Üst bölgede (doku yüksekliğinin ilk %62'si) deri olmayan, zemin olmayan ve mevcut saç
# maskesine bağlı her piksel saç sayılır. TABAN=<klasör> verilirse giriş maskesi oradaki <avatar>.png (4. turun
# maske-bas-duzelt.py çıktısı: renk ve tel dokusuyla düzeltilmiş); bu betik onun üstüne kalan delikleri doldurur.
#   python3 sac_maske.py <public/insan> <çıkış klasörü> [avatar ...]
import sys, os
import numpy as np
from PIL import Image, ImageFilter
KAY, CIK = sys.argv[1], sys.argv[2]; os.makedirs(CIK, exist_ok=True)
avs = sys.argv[3:] or sorted(d for d in os.listdir(KAY) if os.path.exists(os.path.join(KAY, d, 'maske_bas.webp')))
try:
    from scipy import ndimage
except ImportError:
    ndimage = None
def etiket(m):
    # basit bağlı bileşen (4-komşu), scipy yoksa
    if ndimage: return ndimage.label(m)
    H, W = m.shape; lab = np.zeros((H, W), np.int32); n = 0
    for y in range(H):
        for x in range(W):
            if m[y, x] and not lab[y, x]:
                n += 1; st = [(y, x)]; lab[y, x] = n
                while st:
                    cy, cx = st.pop()
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < H and 0 <= nx < W and m[ny, nx] and not lab[ny, nx]: lab[ny, nx] = n; st.append((ny, nx))
    return lab, n
ELLE = {'k22': [(0.12, 0.205, 0.26, 0.50), (0.80, 0.99, 0.33, 0.50), (0.34, 1.0, 0.68, 1.0, 'hepsi'), (0.13, 0.34, 0.68, 0.84, 'hepsi'), (0.82, 1.0, 0.62, 0.68, 'hepsi')]}
for av in avs:
    b = np.asarray(Image.open(os.path.join(KAY, av, 'bas.webp')).convert('RGB')).astype(np.float32) / 255
    tp = os.path.join(os.environ.get('TABAN', ''), av + '.png')
    mk = np.asarray(Image.open(tp if os.environ.get('TABAN') and os.path.exists(tp) else os.path.join(KAY, av, 'maske_bas.webp')).convert('RGB').resize((b.shape[1], b.shape[0]), Image.NEAREST)).copy()
    H, W = mk.shape[:2]
    # elle işaretlenen bölgeler (doku uzayı, [x0, x1, y0, y1] oran): özgün maskede yüz derisine bağlı olduğu için
    # otomatik ayrılamayan saç şeritleri (k22: kulak önü ve arkasındaki sarışın yan saç "deri" sınıfında)
    for x0, x1, y0, y1, *tum in ELLE.get(av, []):
        kx0, kx1, ky0, ky1 = int(x0 * W), int(x1 * W), int(y0 * H), int(y1 * H)
        blok = mk[ky0:ky1, kx0:kx1]; dr = blok[..., 0] > 100
        if tum:   # 'hepsi': bölgedeki zemin olmayan her piksel saç (alt saç adaları)
            dr = b[ky0:ky1, kx0:kx1].mean(-1) > 0.03
        blok[..., 0] = np.where(dr, 0, blok[..., 0]); blok[..., 1] = np.where(dr, 255, blok[..., 1])
    deri = mk[..., 0] > 100; sac = mk[..., 1] > 100
    # sarışın avatarlarda saçın büyük kısmı "deri" sınıfında (yüze bağlı, ada değil): üst bölgede, yüz çekirdeği dışında,
    # tonu (hue) yüz derisinden belirgin sarıya kayan (+9°) ve doygun pikseller saç; aradaki açık teller kapanışla dolar
    if os.environ.get('SAC_TON', '1') == '1':
        bb_ = np.asarray(Image.open(os.path.join(KAY, av, 'bas.webp')).convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
        yt, xt = np.mgrid[0:H, 0:W] / np.array([H, W])[:, None, None]
        r_, g_, b_ = bb_[..., 0], bb_[..., 1], bb_[..., 2]; mx_ = bb_.max(-1); mn_ = bb_.min(-1); d_ = mx_ - mn_ + 1e-6
        hue = np.where(mx_ == r_, ((g_ - b_) / d_) % 6, np.where(mx_ == g_, (b_ - r_) / d_ + 2, (r_ - g_) / d_ + 4)) * 60
        sat_ = d_ / np.maximum(mx_, 1e-3)
        dr_ = mk[..., 0] > 100
        cek_ = ((xt - 0.5) / 0.16) ** 2 + ((yt - 0.36) / 0.15) ** 2 < 1
        yuz = dr_ & (((xt - 0.5) / 0.1) ** 2 + ((yt - 0.36) / 0.08) ** 2 < 1)
        if yuz.sum() > 200:
            hd = np.median(hue[yuz])
            bolge = dr_ & (yt < 0.6) & ~cek_
            ton = bolge & (hue > hd + 9) & (hue < 75) & (sat_ > 0.15)
            ton = np.asarray(Image.fromarray((ton * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))).astype(bool) & bolge
            mk[..., 0] = np.where(ton, 0, mk[..., 0]); mk[..., 1] = np.where(ton, 255, mk[..., 1])
    deri = mk[..., 0] > 100; sac = mk[..., 1] > 100
    # saç içindeki küçük "deri" adaları (sarışın saçta tel aralarının deri sınıfında kalması): yüz/boyun derisinin ana
    # parçasından kopuk, çevresi çoğunlukla saç olan küçük deri bileşenleri saç sayılır
    labd, nd = etiket(deri)
    if nd > 1:
        sy = np.bincount(labd.ravel()); sy[0] = 0; ana = sy.argmax()
        sac_g = np.asarray(Image.fromarray((sac * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
        kenar_sac = np.bincount(labd.ravel(), weights=sac_g.ravel(), minlength=nd + 1)
        kucuk = [i for i in range(1, nd + 1) if i != ana and sy[i] < deri.size * 0.01 and kenar_sac[i] > 0.6 * sy[i]]
        if kucuk:
            ada = np.isin(labd, kucuk)
            mk[..., 0] = np.where(ada, 0, mk[..., 0]); mk[..., 1] = np.where(ada, 255, mk[..., 1])
            deri &= ~ada; sac |= ada
    lum = b @ np.array([0.2126, 0.7152, 0.0722])
    # (deneysel, kapalı: deri gözeneklerini de saç sayıyor) sarışın avatarlarda saçın büyük kısmı "deri" sınıfında: üst bölgede, yüz çekirdeği (göz-burun-ağız elipsi) ve
    # kulak dışında, tel dokulu (ince ölçekte parlaklık değişimi büyük) deri pikselleri saç sayılır
    if os.environ.get('SAC_DOKU', '0') == '1':
        yy0, xx0 = np.mgrid[0:H, 0:W] / np.array([H, W])[:, None, None]
        L8 = np.clip(lum * 255, 0, 255)
        o1 = np.asarray(Image.fromarray(L8.astype(np.uint8)).filter(ImageFilter.BoxBlur(2))).astype(np.float32)
        o2 = np.asarray(Image.fromarray((L8 ** 2 / 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(2))).astype(np.float32) * 255
        vv = np.sqrt(np.maximum(o2 - o1 ** 2, 0))
        vv = np.asarray(Image.fromarray(np.clip(vv * 10, 0, 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(7))).astype(np.float32) / 10
        cekirdek = ((xx0 - 0.5) / 0.17) ** 2 + ((yy0 - 0.36) / 0.16) ** 2 < 1
        tel = (vv > 7) & deri & (yy0 < 0.5) & ~cekirdek
        tel = np.asarray(Image.fromarray((tel * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))).astype(bool) & deri & (yy0 < 0.5) & ~cekirdek
        if tel.sum() > deri.size * 0.002:
            mk[..., 0] = np.where(tel, 0, mk[..., 0]); mk[..., 1] = np.where(tel, 255, mk[..., 1])
            deri &= ~tel; sac |= tel
    ust = np.zeros((H, W), bool); ust[:int(H * 0.62)] = True
    # deri kenarından 3 piksel uzak (derinin kenar dolgusu saç sayılmasın)
    deri_g = np.asarray(Image.fromarray((deri * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
    # (deneysel, kapalı: çene altı gölgesini de saç sayıyor) saç renginde olup "deri" sınıfında kalan pikseller: üst bölgede, yüz çekirdeği
    # dışında, rengi saç dağılımına deriden belirgin biçimde yakın olanlar saç sayılır
    if os.environ.get('SAC_RENK', '0') == '1' and sac.sum() > 500 and deri.sum() > 500:
        yy1, xx1 = np.mgrid[0:H, 0:W] / np.array([H, W])[:, None, None]
        hs_ = b[sac & (yy1 < 0.62)]; ds_ = b[deri & (((xx1 - 0.5) / 0.1) ** 2 + ((yy1 - 0.36) / 0.08) ** 2 < 1)]
        if len(hs_) > 500 and len(ds_) > 200:
            mh, sh = np.median(hs_, 0), np.maximum(hs_.std(0), 0.03); md, sd_ = np.median(ds_, 0), np.maximum(ds_.std(0), 0.02)
            dh = np.sqrt((((b - mh) / sh) ** 2).sum(-1)); dd = np.sqrt((((b - md) / sd_) ** 2).sum(-1))
            cek = ((xx1 - 0.5) / 0.16) ** 2 + ((yy1 - 0.36) / 0.15) ** 2 < 1
            rn = deri & (yy1 < 0.62) & ~cek & (dh < 1.6) & (dd > 3.5) & (dh < 0.4 * dd)
            rn = np.asarray(Image.fromarray((rn * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))).astype(bool) & deri & (yy1 < 0.62) & ~cek
            mk[..., 0] = np.where(rn, 0, mk[..., 0]); mk[..., 1] = np.where(rn, 255, mk[..., 1])
            deri &= ~rn; sac |= rn
    # deri renginde olan pikseller (deri kenarındaki doku dolgusu) aday değil
    dr = b[deri].reshape(-1, 3); ort = np.median(dr, 0) if len(dr) else np.array([0.7, 0.5, 0.4])
    tenli = np.sqrt(((b - ort) ** 2).sum(-1)) < 0.16
    aday = ust & ~deri_g & (lum > 0.025) & ~tenli
    if sac.sum() < 100: 
        print(av, 'sac maskesi yok, atlandi'); continue
    lab, n = etiket(aday | sac)
    tut = np.unique(lab[sac & (lab > 0)])
    yeni = np.isin(lab, tut) & ust
    # deri kenarına kadar doldur (3 px boşluk): yeni saç komşuluğunda deri olmayan pikseller
    yakin = np.asarray(Image.fromarray((yeni * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
    yeni |= yakin & ust & ~deri & (lum > 0.025) & ~tenli
    yeni |= sac
    # kapanış: saçın içindeki çok koyu tel aralıkları (delikler) doldurulur
    im = Image.fromarray((yeni * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.MinFilter(11))
    yeni |= (np.asarray(im) > 0) & ust & ~deri & ~tenli
    # alt bölge (doku yüksekliğinin %62'sinden aşağısı): sarkan saç parçaları (örgü, arka saç) ayrı adalar olarak burada;
    # saç renginde (üstteki saç piksellerinin dağılımı), tel dokulu (ince ölçekte parlaklık değişimi), deri olmayan, göz/ağız
    # bloğunun (sol alt) dışındaki pikseller; küçük kırıntılar atılır
    yy, xx = np.mgrid[0:H, 0:W] / np.array([H, W])[:, None, None]
    hs = b[yeni & ust]
    if len(hs) > 500 and os.environ.get('SAC_ALT', '1') == '1':
        mu = np.median(hs, 0); sd = np.maximum(hs.std(0), 0.03)
        d1 = np.sqrt((((b - mu) / sd) ** 2).sum(-1))
        L8 = Image.fromarray(np.clip(lum * 255, 0, 255).astype(np.uint8))
        o1 = np.asarray(L8.filter(ImageFilter.BoxBlur(2))).astype(np.float32)
        o2 = np.asarray(Image.fromarray(np.clip((lum * 255) ** 2 / 255, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(2))).astype(np.float32) * 255
        v = np.sqrt(np.maximum(o2 - o1 ** 2, 0))
        aday2 = (yy >= 0.62) & ~(xx < 0.27) & ~deri & ~tenli & (d1 < 2.2) & (v > 6) & (lum > 0.03)
        # ada düzeyinde karar: alt bölgedeki her doku adası (zeminle ayrılmış), pikselleri yeterince saç gibiyse
        # ya da zaten saç sınıfındaysa bütünüyle saç (yama yama boyanmasın); deri içeren adalar (boyun) dokunulmaz
        ada_m = (yy >= 0.62) & ~(xx < 0.27) & (lum > 0.02) & ~deri_g & ~tenli
        ada_m = np.asarray(Image.fromarray((ada_m * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5))) > 0
        lab2, n2 = etiket(ada_m)
        alt = np.zeros((H, W), bool)
        if n2:
            say = np.bincount(lab2.ravel(), minlength=n2 + 1)
            sacli = np.bincount(lab2.ravel(), weights=aday2.ravel(), minlength=n2 + 1)
            derili = np.bincount(lab2.ravel(), weights=deri.ravel(), minlength=n2 + 1)
            ince = np.asarray(Image.fromarray((ada_m * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(31))) > 0
            kalin = np.bincount(lab2.ravel(), weights=ince.ravel(), minlength=n2 + 1)   # ince şeritler (dikiş kenarı dolgusu) ada değil
            dy = np.asarray(Image.fromarray((deri * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25))) > 0
            dyak = np.bincount(lab2.ravel(), weights=dy.ravel(), minlength=n2 + 1)   # derinin kenarını saran halka (dolgu) ada değil
            sacV = np.bincount(lab2.ravel(), weights=sac.ravel(), minlength=n2 + 1)   # zaten saç olan (şapka vb. de olabilir) adalar olduğu gibi
            sec = [i for i in range(1, n2 + 1) if say[i] > H * W * 0.001 and sacli[i] > 0.25 * say[i] and derili[i] < 0.05 * say[i] and sacV[i] < 0.9 * say[i] and (kalin[i] > 0.3 * say[i] or (sacV[i] > 0.15 * say[i] and sacli[i] > 0.2 * say[i]))]
            alt = np.isin(lab2, sec)
            alt = np.asarray(Image.fromarray((alt * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))) > 0
            alt &= (yy >= 0.62) & ~(xx < 0.27) & ~deri & (lum > 0.015)
        yeni |= alt
        # kısmen işaretli saç adaları (sarışın örgüler): alt bölgede mevcut saç sınıfının büyük kapanışı (aradaki
        # işaretsiz tel boşlukları dolar); zemin, deri ve ten rengi hariç
        kapa = np.asarray(Image.fromarray(((sac | alt) & (yy >= 0.62) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MinFilter(25))) > 0
        yeni |= kapa & (yy >= 0.62) & ~(xx < 0.27) & ~deri & ~tenli & (lum > 0.02)
    out = mk.copy(); out[..., 1] = np.where(yeni, 255, mk[..., 1])
    Image.fromarray(out).save(os.path.join(CIK, av + '_maske_bas.png'))
    print(av, 'eklenen %.1f%%' % (100 * (yeni & ~sac).sum() / max(sac.sum(), 1)))
