# 4. tur: yapay zekâ geçişi gövdeye, ellere ve saça; göz kırpma karelerinin yeniden kurulması; kaybolan aksesuarların
# (dudak piercingi vb.) geri getirilmesi; saç renginin korunması. Girdi 3. turun çıktısıdır (scripts/foto/kisi-ai.py:
# yüzler işlenmiş), model aynıdır (Realistic Vision V5.1 + LCM-LoRA + sd-vae-ft-mse; bkz. docs/ekran/foto/DURUM.md).
#
#   <venv>/bin/python -I scripts/foto/kisi-ai4.py <model> <cizim2 (özgün)> <cizim_ai (3. tur)> <çıkış (cizim_ai4)> [önek ...]
#
# Aile başına (sıcak/soğuk/gün):
#  1. Saç rengi: 3. turun yüz geçişi kızılı kahveye, sarıyı griye kaydırabiliyordu. Ten olmayan piksellerde renk
#     (Lab a,b; düşük frekans) özgün çizime geri çekilir.
#  2. Gövde, eller, saç: bütün görüntü 512 px'lik örtüşen karolarla (karakterin kapladığı alana göre yerleşir) img2img,
#     güç AI_GOVDE_GUC (0,3), 2 adım, sabit tohum — kumaş, eller ve saç telleri fotoğraf gibi. Yüz (ifadelerin değiştirdiği
#     her yer + yüz elipsi) 3. turdaki gibi kalır (ifade kareleriyle birebir uyum). Karo sonucu düşük frekansta (ışık,
#     renk) girdiye hizalanır: yalnızca ayrıntı değişir, sahnenin ışığı ve giysi renkleri (logolar) değişmez.
#     Eller ayrıca 2 kat büyütülmüş kesitte işlenir (parmaklar ~15 px; modelin el bilgisi ancak bu ölçekte çalışır).
#  3. Saç silueti: kubbe/kask gibi düz başın üst kenarına, saçın kendi renginde ince, kıvrık, yarı saydam teller eklenir
#     (alfa da genişler), sonra 2. adımın geçişi telleri saçla kaynaştırır.
#  4. İkinci duruş (govdeB): yalnızca A'dan farklı bölgesi (kollar) aynı biçimde işlenir, gerisi A'nın sonucu.
#  5. İfade kareleri: gövdedeki değişiklik (fark) her kareye eklenir — değişmeyen yerler gövdeyle piksel piksel aynı.
#  6. Göz kırpma: özgün çizimde kapalı göz kapağı Rocketbox dokusu yüzünden koyu/lekeli (göz kalemi, kirpik gölgesi
#     kapağa yayılmış) ve 3. tur açık gözün izini bırakıyordu. Kapak, ifadenin (açık gözlü) karesinden göz açıklığı
#     doldurularak (çevredeki deri) yeniden kurulur; özgün kapaktan yalnızca ince ayrıntı (kirpik çizgisi) alınır.
#  7. Aksesuar: özgün çizimde olup 3. turda kaybolan küçük, gri/metal yapılar (dudak/burun halkası) özgünden geri konur.
# Çıkış, 3. turla aynı dosya adları + .tamam; kisi-son.py SON_AI=<çıkış> ile kullanır (maskeler piksel farkından:
# .tur4 işareti).
import sys, os, json, time, subprocess
import numpy as np
import cv2
from PIL import Image

GUC = float(os.environ.get('AI_GOVDE_GUC', '0.3'))
EL_GUC = float(os.environ.get('AI_EL_GUC', '0.35'))
TOHUM = 4321
ZEMIN = np.array((72, 68, 64), np.float32)
DURUMLAR = ('0', 'k', 'y', 'a')
IFADELER = ('notr', 'gulumse', 'kahkaha', 'uzgun', 'kizgin', 'saskin', 'endiseli', 'utangac')
T, O = 512, 96
KIRP_GUC = float(os.environ.get('AI_KIRP_GUC', '0'))
SAC_TEL = os.environ.get('AI_SAC_TEL', '1') == '1'
# saç teli eklenecek avatarlar (başın üstü açık saç; şapka, başörtüsü, kel ve çok kısa saçlılar dışarıda — 60 avatarın
# baş kesitlerine bakılarak seçildi). Erkeklerde teller kısa.
TELLI = {'e01', 'e02', 'e04', 'e06', 'e10', 'e21', 'e22', 'e23', 'e29', 'e30', 'e05', 'e07', 'e08', 'e16', 'e20', 'e25', 'e26', 'e38',
         'k01', 'k02', 'k04', 'k05', 'k07', 'k08', 'k09', 'k11', 'k12', 'k13', 'k14', 'k15', 'k17', 'k18', 'k19', 'k21', 'k22',
         'k23', 'k24', 'k26', 'k27', 'k29'}

pipe = None


def model_yukle(MODEL):
    global pipe, torch
    import torch
    from diffusers import StableDiffusionImg2ImgPipeline, AutoencoderKL, LCMScheduler
    torch.set_num_threads(int(os.environ.get('AI_IS', os.cpu_count() or 4)))
    DT = torch.bfloat16
    vae = AutoencoderKL.from_pretrained(os.path.join(MODEL, 'vae'), torch_dtype=DT)
    pipe = StableDiffusionImg2ImgPipeline.from_pretrained(os.path.join(MODEL, 'rv51'), vae=vae, safety_checker=None, requires_safety_checker=False, torch_dtype=DT)
    pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
    pipe.load_lora_weights(os.path.join(MODEL, 'lcm')); pipe.fuse_lora()
    pipe.unet.to(memory_format=torch.channels_last); pipe.vae.to(memory_format=torch.channels_last)
    pipe.set_progress_bar_config(disable=True)


def isle(rgb, prompt, guc):
    adim = max(2, int(np.ceil(2 / guc - 1e-6)))     # int(adim * guc) = 2 gerçek adım
    while int(adim * guc) < 2: adim += 1
    out = pipe(prompt=prompt, image=Image.fromarray(np.clip(rgb + 0.5, 0, 255).astype(np.uint8)), strength=guc, guidance_scale=1.0,
               num_inference_steps=adim, generator=torch.Generator().manual_seed(TOHUM)).images[0]
    return np.asarray(out.convert('RGB')).astype(np.float32)


def tarif(B, govde=True):
    cins = 'woman' if B.get('cins') == 'k' else 'man'
    yas = {'yasli': 'elderly ', 'orta': 'middle-aged ', 'genc': 'young '}.get(B.get('yas'), '')
    return f'RAW photo, {yas}turkish {cins}, real clothes, fabric texture, realistic hands, natural hair strands, natural skin, cinematic light, film grain'


def oku(yol):
    return np.asarray(Image.open(yol).convert('RGBA')).astype(np.float32)


def oku_kare(yol, w, h):
    c = oku(yol)[:h, :w]
    if c.shape[0] < h or c.shape[1] < w: c = np.pad(c, ((0, h - c.shape[0]), (0, w - c.shape[1]), (0, 0)), mode='edge')
    return c


def kaydet(dizi, yol):
    Image.fromarray(np.clip(dizi + 0.5, 0, 255).astype(np.uint8), 'RGBA').save(yol, compress_level=1)


def yuvarla(x):
    return np.floor(np.clip(x + 0.5, 0, 255)).astype(np.float32)


def bl(x, r):
    return cv2.GaussianBlur(x, (0, 0), r)


def lab(rgb):
    return cv2.cvtColor(np.clip(rgb / 255, 0, 1).astype(np.float32), cv2.COLOR_RGB2LAB)


def rgb_(L):
    return cv2.cvtColor(L.astype(np.float32), cv2.COLOR_LAB2RGB) * 255


def dusuk_hizala(A, R, w, r, kanallar=(0, 1, 2), uygula=None):
    """A'nın (Lab) düşük frekansını R'ninkine eşitler; ölçüm w ağırlıklı (normalize evrişim). uygula: düzeltmenin
    piksel başına oranı (varsayılan 1)."""
    LA, LR = lab(A), lab(R); out = LA.copy()
    ww = bl(w, r); f = 1 if uygula is None else uygula
    for c in kanallar:
        out[..., c] = LA[..., c] + f * bl((LR[..., c] - LA[..., c]) * w, r) / np.maximum(ww, 1e-4) * np.clip(ww * 6, 0, 1)
    return rgb_(out)


def kayip_ayrinti(A, Gt, al, ppm):
    """Karo geçişinin sildiği ya da bozduğu küçük, keskin ayrıntılar (kolye ucu, düğme, giysi yazısı, logo kenarı):
    girdide güçlü yerel kontrast var, çıktıda yok ya da çok farklı. Dönen ağırlık: girdi geri konur."""
    Li = lab(Gt[..., :3])[..., 0]; Lo = lab(A)[..., 0]
    ei = bl(np.abs(Li - bl(Li, 1.5)), 2); eo = bl(np.abs(Lo - bl(Lo, 1.5)), 2)
    fark = bl(np.abs(Lo - Li), 2)
    m = (((ei > 5) & (eo < 0.45 * ei)) | ((ei > 7) & (fark > 14))) & (al > 0.5)
    m = m.astype(np.uint8)
    n, lb, st, _ = cv2.connectedComponentsWithStats(m)
    keep = np.zeros_like(m); sinir = 0.0008 * ppm * ppm
    buyuk = st[:, cv2.CC_STAT_AREA] <= sinir
    buyuk[0] = False
    keep = buyuk[lb].astype(np.uint8)
    keep = cv2.dilate(keep, np.ones((5, 5), np.uint8))
    return bl(keep.astype(np.float32), 1.5)


def kompozit(rgba):
    al = rgba[..., 3:] / 255
    return rgba[..., :3] * al + ZEMIN * (1 - al)


def karolar(maske, T=T, O=O):
    """maske (h, w) bool: karakterin kapladığı alan; örtüşen karo köşeleri."""
    H, W = maske.shape
    ys, xs = np.where(maske)
    if not len(ys): return []
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    def eksen(a0, a1, N):
        L = a1 - a0
        if L <= T: c = max(0, min(N - T, (a0 + a1) // 2 - T // 2)); return [c]
        n = int(np.ceil((L - O) / (T - O)))
        return [int(round(a0 + i * (L - T) / (n - 1))) if n > 1 else a0 for i in range(n)]
    return [(x, y) for y in eksen(y0, y1, H) for x in eksen(x0, x1, W)]


PENCERE = np.clip((np.minimum(np.minimum(np.arange(T), T - 1 - np.arange(T))[:, None], np.minimum(np.arange(T), T - 1 - np.arange(T))[None, :]) + 1) / O, 0.01, 1)[..., None]


def ai_karolu(rgb, al, prompt, gerekli=None):
    """rgb (H, W, 3) zemin üstüne kompozit; gerekli: yalnızca bu maskeyle kesişen karolar. Dönen: (sonuç, ağırlık)."""
    H, W = al.shape
    acc = np.zeros_like(rgb); wt = np.zeros((H, W, 1), np.float32)
    for x, y in karolar(al > 0.05):
        if gerekli is not None and not gerekli[y:y + T, x:x + T].any(): continue
        if al[y:y + T, x:x + T].max() < 0.05: continue
        t = rgb[y:y + T, x:x + T]
        if t.shape[0] < T or t.shape[1] < T:
            t = np.pad(t, ((0, T - t.shape[0]), (0, T - t.shape[1]), (0, 0)), mode='edge')
        o = isle(t, prompt, GUC)[:min(T, H - y), :min(T, W - x)]
        p = PENCERE[:o.shape[0], :o.shape[1]]
        acc[y:y + T, x:x + T] += o * p; wt[y:y + T, x:x + T] += p
    return np.where(wt > 0, acc / np.maximum(wt, 1e-6), rgb), np.clip(wt * 4, 0, 1)


def deri_rengi(GA, B, ppm):
    gx, gy = B['goz']; ornek = []
    for dx in (-0.03, 0.03):
        x, y = int(gx + dx * ppm), int(gy + 0.035 * ppm); r = max(3, int(0.006 * ppm))
        p = GA[y - r:y + r, x - r:x + r]; p = p[p[..., 3] > 250][:, :3]
        if len(p): ornek.append(p)
    if not ornek: return None
    return np.median(lab(np.concatenate(ornek)[None])[0], 0)


def deri_maskesi(rgb, ref):
    """Ten benzerliği (0..1): Lab a,b uzaklığı ve parlaklık."""
    if ref is None: return np.zeros(rgb.shape[:2], np.float32)
    L = lab(rgb)
    d = np.sqrt((L[..., 1] - ref[1]) ** 2 + (L[..., 2] - ref[2]) ** 2)
    return (np.exp(-(d / 9) ** 2) * np.clip(1 - np.abs(L[..., 0] - ref[0]) / 45, 0, 1)).astype(np.float32)


def elips(H, W, cx, cy, rx, ry, yumusak):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    r = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    return np.clip((1 - r) * min(rx, ry) / yumusak + 0.5, 0, 1).astype(np.float32)


# ---- saç teli (3) ----
def sac_telleri(GA, B, ppm, deri, tohum):
    """Başın üst silüetine saçın renginde ince teller: (rgb katmanı, alfa katmanı) — boş dönerse saç yok (kel)."""
    H, W = GA.shape[:2]; al = GA[..., 3] / 255
    tx, ty = B['tepe']; gx, gy = B['goz']
    # silüet: tepe ile kulak hizası arası (göz hizasının biraz üstüne kadar), başın genişliği içinde
    yb = int(gy - 0.01 * ppm); x0, x1 = int(gx - 0.13 * ppm), int(gx + 0.13 * ppm); y0 = max(0, int(ty - 0.03 * ppm))
    bol = al[y0:yb, x0:x1] > 0.5
    if bol.sum() < 100: return None
    rgb = GA[..., :3]
    # saç mı (tepedeki renk tenden farklı ve kel değil)?
    tp = GA[int(ty + 0.015 * ppm):int(ty + 0.035 * ppm), int(tx - 0.03 * ppm):int(tx + 0.03 * ppm)]
    tp = tp[tp[..., 3] > 250][:, :3]
    if len(tp) < 50: return None
    if deri_maskesi(tp[None], deri)[0].mean() > 0.35: return None
    sac_ort = np.median(tp, 0)
    rng = np.random.default_rng(tohum)
    kat = np.zeros((H, W, 3), np.float32); ka = np.zeros((H, W), np.float32)
    # kenar noktaları: her sütunda en üstteki saç pikseli (tepe) + yanlarda her satırda en dış piksel
    noktalar = []
    for x in range(x0, x1):
        c = np.where(al[y0:yb, x] > 0.5)[0]
        if len(c): noktalar.append((x, y0 + c[0], 0.0, -1.0))
    for y in range(y0, yb):
        c = np.where(al[y, x0:x1] > 0.5)[0]
        if len(c) and y > ty + 0.04 * ppm:
            noktalar.append((x0 + c[0], y, -1.0, 0.0)); noktalar.append((x0 + c[-1], y, 1.0, 0.0))
    if not noktalar: return None
    # normaller: başın merkezinden dışa (yanlarda yatay, tepede dikey arası)
    cx, cy = gx, gy - 0.02 * ppm
    n = int(len(noktalar) * 0.55)
    sec = rng.choice(len(noktalar), size=n, replace=True)
    olcek = ppm / 1400 * (1.0 if B.get('cins') == 'k' else 0.6)
    for i in sec:
        x, y, _, _ = noktalar[i]
        nx, ny = x - cx, y - cy; L = np.hypot(nx, ny) + 1e-6; nx, ny = nx / L, ny / L
        # tel saçın akışında (başın çevresi boyunca aşağı doğru) uzanır, ucu hafifçe dışarı kalkar: kök içeride,
        # gövde silüete yakın yay çizer (radyal "elektriklenmiş" diken değil)
        ic = rng.uniform(3, 10) * olcek; boy = rng.gamma(2.2, 5.0) * olcek
        tx_, ty_ = -ny, nx                          # teğet
        if ty_ < 0 or (abs(ty_) < 0.2 and (tx_ > 0) != (x > cx)): tx_, ty_ = -tx_, -ty_
        kalk = rng.uniform(0.15, 0.5)
        p0 = np.array([x - nx * ic, y - ny * ic])
        p2 = p0 + boy * np.array([tx_ + nx * kalk, ty_ + ny * kalk]) + np.array([nx, ny]) * ic
        p1 = (p0 + p2) / 2 + np.array([nx, ny]) * boy * rng.uniform(0.1, 0.3)
        # rengi: kökün yanındaki saçın rengi, biraz açık (uçlar ışık alır)
        renk = None
        for ic_ in (8, 12, 18, 26):          # kökün içerisindeki tam opak saç pikseli (kenarda RGB güvenilmez)
            kx, ky = int(np.clip(x - nx * ic_ * olcek, 0, W - 1)), int(np.clip(y - ny * ic_ * olcek, 0, H - 1))
            if GA[ky, kx, 3] > 250: renk = rgb[ky, kx]; break
        if renk is None: renk = sac_ort
        renk = np.clip(0.5 * renk + 0.5 * sac_ort, 0, 255) * rng.uniform(0.95, 1.2)
        guc = rng.uniform(0.25, 0.65)
        ts = np.linspace(0, 1, 24)
        pts = ((1 - ts)[:, None] ** 2 * p0 + 2 * ((1 - ts) * ts)[:, None] * p1 + (ts ** 2)[:, None] * p2)
        tek = np.zeros((H, W), np.uint8)
        cv2.polylines(tek, [np.round(pts * 4).astype(np.int32)], False, 255, 1, cv2.LINE_AA, shift=2)
        # uca doğru incelir: dışarıdaki kısmın alfası uzaklıkla azalır
        ys_, xs_ = np.nonzero(tek)
        if not len(ys_): continue
        d = np.hypot(xs_ - p0[0], ys_ - p0[1]) / max(np.hypot(*(p2 - p0)), 1)
        a = tek[ys_, xs_] / 255 * guc * np.clip(1 - d, 0.15, 1)
        yeni = np.maximum(ka[ys_, xs_], a)
        kat[ys_, xs_] = np.where((a >= ka[ys_, xs_])[:, None], renk, kat[ys_, xs_]); ka[ys_, xs_] = yeni
    return kat, ka * 255


def anten_temizle(G, B, ppm):
    """2. turun uçuşan saç eğrileri (Cycles, 70 tel) başın üstünde uzun, düz "anten" gibi duruyordu: saç silüetinden
    6 px'ten uzağa çıkan ince yapılar (göz hizasının üstünde) silinir; yakındakiler kalır."""
    H, W = G.shape[:2]; gx, gy = B['goz']
    y1 = int(min(H, gy)); al = G[:y1, ..., 3] / 255
    A = (al > 0.04).astype(np.uint8)
    govde = cv2.morphologyEx(A, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    yakin = cv2.dilate(govde, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    sil = bl(((A > 0) & (yakin == 0)).astype(np.float32), 0.8)
    sil = np.clip(sil * 2, 0, 1) * (1 - yakin)
    out = G.copy(); out[:y1, ..., 3] = G[:y1, ..., 3] * (1 - sil)
    return out


def tel_ekle(G, katman):
    if katman is None: return G
    kat, ka = katman; out = G.copy()
    a = ka / 255; ga = G[..., 3] / 255
    # telin altındaki saç değişmez (alfa zaten 1); dışarıda tel zeminin üstüne "over"
    yeni_a = a + ga * (1 - a)
    out[..., :3] = (kat * a[..., None] + G[..., :3] * (ga * (1 - a))[..., None]) / np.maximum(yeni_a, 1e-4)[..., None]
    out[..., 3] = yeni_a * 255
    return out


# ---- göz kırpma (6) ----
def kirpma_kur(c0o, cko, F0r, rect0, rectk, B, ppm):
    """Kapalı göz kapağı: özgün çizimde Rocketbox dokusu yüzünden koyu/lekeli (göz kalemi ve kirpik gölgesi kapağa
    yayılmış) ve 3. tur açık gözün izini bırakıyordu. Kapanan bölge (özgün 0 ve k karelerinin farkı, göz elipsleriyle
    sınırlı) ifadenin yeni 0 karesinde çevresindeki deriyle doldurulur (düşük frekans: ten rengi ve gölgeleme);
    özgün kapaktan yalnızca ince ayrıntı (kirpik çizgisi, kıvrım) eklenir. c0o: özgün 0 karesi (baş dikdörtgeni),
    cko: özgün k karesi, F0r: yeni 0 karesinin göz dikdörtgeni (RGBA). Dönen: (yeni RGB, ağırlık) ya da None."""
    x, y, w, h = rectk; bx, by = rect0[:2]
    taban = c0o[y - by:y - by + h, x - bx:x - bx + w]
    d = np.abs(cko[..., :3] - taban[..., :3]).max(-1)
    gx, gy = B['goz']; yari = 0.036 * ppm
    R = np.zeros((h, w), np.uint8)
    for ex in (gx - yari, gx + yari):
        E = elips(h, w, ex - x, gy - y, 0.032 * ppm, 0.016 * ppm, 2) > 0.5
        m = ((d > 8) & E).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))     # ince saç telleri gider
        n, lb, st, _ = cv2.connectedComponentsWithStats(m)
        if n < 2: continue
        i = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        if st[i, cv2.CC_STAT_AREA] < 25: continue
        R |= (lb == i).astype(np.uint8)
    if R.sum() < 40: return None
    R = cv2.morphologyEx(R, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    R = cv2.dilate(R, np.ones((5, 5), np.uint8))
    rgb = np.clip(F0r[..., :3] + 0.5, 0, 255).astype(np.uint8)
    dolu = cv2.inpaint(rgb, R, 9, cv2.INPAINT_TELEA).astype(np.float32)
    Ld = lab(bl(dolu, 2.0))
    Lk = lab(cko[..., :3])[..., 0]; ince = Lk - bl(Lk, 2.0)
    Ld[..., 0] = Ld[..., 0] + np.clip(ince * 0.7, -14, 4)
    yeni = rgb_(Ld)
    agirlik = bl(cv2.dilate(R, np.ones((3, 3), np.uint8)).astype(np.float32), 2.0)
    if pipe is not None and KIRP_GUC > 0:
        # kapak yapay zekâyla (2 kat büyütülmüş göz şeridi) gerçek kapalı göz gibi işlenir; yalnızca kapak bölgesi alınır
        T_ = yeni * agirlik[..., None] + F0r[..., :3] * (1 - agirlik[..., None])
        N = (int(np.ceil(w * 2 / 8)) * 8, int(np.ceil(h * 2 / 8)) * 8)
        o = isle(cv2.resize(T_, N, interpolation=cv2.INTER_LANCZOS4), 'RAW photo, close-up of closed eyes, eyelids, eyelashes, natural skin texture, film grain', KIRP_GUC)
        o = cv2.resize(o, (w, h), interpolation=cv2.INTER_AREA)
        o = dusuk_hizala(o, T_, np.ones((h, w), np.float32), 5)
        yeni = o
    return yeni, agirlik


# ---- aksesuar (7) ----
AKSESUARLI = set(os.environ.get('AI_AKSESUAR', 'k12').split(','))   # dudak halkalı avatarlar (Eda: k12)


def aksesuar_maskesi(o, r, B, ppm, ofs):
    """o: özgün, r: 3. tur (aynı dikdörtgen, RGBA). ofs: dikdörtgenin görüntüdeki sol üstü. Özgünde olup 3. turda
    kaybolan ince koyu yapılar (dudak/burun halkası, metal çubuk): morfolojik "black-hat" özgünde güçlü, 3. turda yok;
    yalnızca yüzün alt yarısında ve küçük parçalar."""
    if B.get('avatar') not in AKSESUARLI: return None
    h, w = o.shape[:2]
    Lo = lab(o[..., :3])[..., 0]; Lr = lab(r[..., :3])[..., 0]
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    bo = cv2.morphologyEx(Lo, cv2.MORPH_BLACKHAT, k); br = cv2.morphologyEx(Lr, cv2.MORPH_BLACKHAT, k)
    gx, gy = B['goz']
    yuz = elips(h, w, gx - ofs[0], gy + 0.075 * ppm - ofs[1], 0.06 * ppm, 0.05 * ppm, 3)
    m = ((bo > 9) & (br < bo * 0.35) & (Lr - Lo > 8) & (yuz > 0.5) & (o[..., 3] > 200)).astype(np.uint8)
    n, lb, st, _ = cv2.connectedComponentsWithStats(m)
    keep = np.zeros_like(m)
    for i in range(1, n):
        if 8 <= st[i, cv2.CC_STAT_AREA] <= 0.00012 * ppm * ppm: keep[lb == i] = 1
    if keep.sum() == 0: return None
    # histerezis: halkanın zayıf kalan parçaları (dudağın üstü) tohumların yakınında
    zayif = ((bo > 5) & (br < bo * 0.5) & (yuz > 0.5)).astype(np.uint8)
    for _ in range(3): keep = cv2.dilate(keep, np.ones((3, 3), np.uint8)) & zayif | keep
    keep = cv2.dilate(keep, np.ones((3, 3), np.uint8))
    return bl(keep.astype(np.float32), 0.7)


def aile_isle(kl, r3, out, B, ifadeler, prompt):
    os.makedirs(out, exist_ok=True)
    H, W = B['h'], B['w']; ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0])
    G = oku(os.path.join(kl, 'govde.png')); GA = oku(os.path.join(r3, 'govde.png'))
    gx, gy = B['goz']
    RECT = {'0': B['bas'], 'k': B.get('gozD', B['bas']), 'y': B.get('agizD', B['bas']), 'a': B.get('agizD', B['bas'])}
    bx, by, bw, bh = B['bas']
    # 3. turun kareleri ve ifadelerin değiştirdiği her yer (U)
    kare3, kareO = {}, {}
    U = np.zeros((H, W), np.float32)
    for ifd in ifadeler:
        for d in DURUMLAR:
            x, y, w, h = RECT[d]
            kare3[ifd, d] = oku_kare(os.path.join(r3, '%s_%s.png' % (ifd, d)), w, h)
            kareO[ifd, d] = oku_kare(os.path.join(kl, '%s_%s.png' % (ifd, d)), w, h)
        f0 = kare3[ifd, '0']
        U[by:by + bh, bx:bx + bw] = np.maximum(U[by:by + bh, bx:bx + bw], (np.abs(f0[..., :3] - GA[by:by + bh, bx:bx + bw, :3]).max(-1) > 3).astype(np.float32))
        for d in DURUMLAR[1:]:
            x, y, w, h = RECT[d]
            U[y:y + h, x:x + w] = np.maximum(U[y:y + h, x:x + w], (np.abs(kare3[ifd, d][..., :3] - f0[y - by:y - by + h, x - bx:x - bx + w, :3]).max(-1) > 3).astype(np.float32))
    U = bl(cv2.dilate(U, np.ones((15, 15), np.uint8)), 6)
    yuz = elips(H, W, gx, gy + 0.03 * ppm, 0.068 * ppm, 0.098 * ppm, 0.012 * ppm)
    koru = np.clip(np.maximum(U * 1.3, yuz), 0, 1)
    deri = deri_rengi(GA, B, ppm)

    # 1. saç rengi: 3. turun kaydırdığı renk (ten olmayan yerde, düşük frekans) özgüne
    al = GA[..., 3] / 255
    dm = deri_maskesi(GA[..., :3], deri)
    w_renk = (al > 0.5).astype(np.float32) * (1 - dm)
    GAc = GA.copy(); GAc[..., :3] = dusuk_hizala(GA[..., :3], G[..., :3], w_renk, 6, (1, 2)) * w_renk[..., None] + GA[..., :3] * (1 - w_renk[..., None])
    # 3. saç telleri
    tel = sac_telleri(GAc, B, ppm, deri, TOHUM) if SAC_TEL and B.get('avatar') in TELLI else None
    GAc = anten_temizle(GAc, B, ppm)
    GAt = tel_ekle(GAc, tel)
    # 2. karolu geçiş
    alt = GAt[..., 3] / 255
    A, kapsa = ai_karolu(kompozit(GAt), alt, prompt)
    agirlik = np.clip((alt - 0.8) / 0.2, 0, 1) * kapsa[..., 0]     # yarı saydam tel ve kenarlara yapay zekâ girmez
    A = renk_hizala(A, GAt, agirlik, deri)
    A = el_gecisi(A, GAt, B, ppm, deri, prompt)
    ka = kayip_ayrinti(A, GAt, alt, ppm)[..., None]
    A = GAt[..., :3] * ka + A * (1 - ka)
    w_ai = (agirlik * (1 - koru))[..., None]
    GA2 = GAt.copy(); GA2[..., :3] = A * w_ai + GAt[..., :3] * (1 - w_ai)
    # 7. aksesuar (gövde)
    akm = aksesuar_maskesi(G[by:by + bh, bx:bx + bw], GA[by:by + bh, bx:bx + bw], B, ppm, (bx, by))
    if akm is not None:
        s = GA2[by:by + bh, bx:bx + bw]; s[..., :3] = G[by:by + bh, bx:bx + bw, :3] * akm[..., None] + s[..., :3] * (1 - akm[..., None])
    GA2 = yuvarla(GA2)
    kaydet(GA2, os.path.join(out, 'govde.png'))
    D = GA2 - GA          # gövdedeki değişiklik (alfa dahil): karelere eklenir

    # 4. ikinci duruş
    if os.path.exists(os.path.join(r3, 'govdeB.png')):
        GB = oku(os.path.join(r3, 'govdeB.png'))
        fark = (np.abs(GB - GA).max(-1) > 6).astype(np.uint8)
        fark = cv2.morphologyEx(fark, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        if fark.sum() < 50: GB2 = yuvarla(GB + D)
        else:
            bolge = bl(cv2.dilate(fark, np.ones((41, 41), np.uint8)).astype(np.float32), 10)
            GBc = GB.copy(); w_r = (GB[..., 3] > 127).astype(np.float32) * (1 - deri_maskesi(GB[..., :3], deri))
            GBc[..., :3] = dusuk_hizala(GB[..., :3], oku(os.path.join(kl, 'govdeB.png'))[..., :3], w_r, 6, (1, 2)) * w_r[..., None] + GB[..., :3] * (1 - w_r[..., None])
            GBc = anten_temizle(GBc, B, ppm)
            GBt = tel_ekle(GBc, tel)
            alb = GBt[..., 3] / 255
            AB, kB = ai_karolu(kompozit(GBt), alb, prompt, gerekli=bolge > 0.01)
            agB = np.clip((alb - 0.8) / 0.2, 0, 1) * kB[..., 0]
            AB = renk_hizala(AB, GBt, agB, deri)
            AB = el_gecisi(AB, GBt, B, ppm, deri, prompt)
            kb = kayip_ayrinti(AB, GBt, alb, ppm)[..., None]
            AB = GBt[..., :3] * kb + AB * (1 - kb)
            wB = (agB * (1 - koru))[..., None]
            GBx = GBt.copy(); GBx[..., :3] = AB * wB + GBt[..., :3] * (1 - wB)
            GB2 = yuvarla((GB + D) * (1 - bolge[..., None]) + GBx * bolge[..., None])
        kaydet(GB2, os.path.join(out, 'govdeB.png'))

    # 5-7. kareler
    for ifd in ifadeler:
        f0 = kare3[ifd, '0']
        F0 = yuvarla(f0 + D[by:by + bh, bx:bx + bw])
        F0[..., 3] = GA2[by:by + bh, bx:bx + bw, 3]   # alfa gövdeyle aynı (saç telleri)
        akm = aksesuar_maskesi(kareO[ifd, '0'], f0, B, ppm, (bx, by))
        if akm is not None: F0[..., :3] = kareO[ifd, '0'][..., :3] * akm[..., None] + F0[..., :3] * (1 - akm[..., None])
        F0 = yuvarla(F0)
        kaydet(F0, os.path.join(out, '%s_0.png' % ifd))
        for d in DURUMLAR[1:]:
            x, y, w, h = RECT[d]
            sub = kare3[ifd, d]
            F0r = F0[y - by:y - by + h, x - bx:x - bx + w]
            yeni = yuvarla(sub + D[y:y + h, x:x + w]); yeni[..., 3] = F0r[..., 3]
            if d == 'k':
                kk = kirpma_kur(kareO[ifd, '0'], kareO[ifd, 'k'], F0r, B['bas'], RECT['k'], B, ppm)
                if kk is not None:
                    rgbk, bolge = kk
                    # 3. turun karesinden yalnızca kapağın dışında kalan değişiklikler (kaş vb.) alınır
                    yeni[..., :3] = rgbk * bolge[..., None] + yeni[..., :3] * (1 - bolge[..., None])
            else:
                akm = aksesuar_maskesi(kareO[ifd, d], sub, B, ppm, (x, y))
                if akm is not None: yeni[..., :3] = kareO[ifd, d][..., :3] * akm[..., None] + yeni[..., :3] * (1 - akm[..., None])
            kaydet(yuvarla(yeni), os.path.join(out, '%s_%s.png' % (ifd, d)))
    open(os.path.join(out, '.tur4'), 'w').write('1')
    open(os.path.join(out, '.tamam'), 'w').write(time.strftime('%Y-%m-%d %H:%M'))


def renk_hizala(A, Gt, agirlik, deri):
    """Karo sonucunun ışığı (L, geniş yarıçap) ve rengi (a,b) girdiye; tende renk düzeltmesi yarım (yapay zekânın
    daha doğal ten rengi — turuncu/plastik Cycles derisi yerine — kısmen kalır, yüzün 3. tur rengine yaklaşır)."""
    A = dusuk_hizala(A, Gt[..., :3], agirlik, 20, (0,))
    dm = deri_maskesi(Gt[..., :3], deri)
    return dusuk_hizala(A, Gt[..., :3], agirlik, 10, (1, 2), uygula=1 - 0.6 * dm)


def el_gecisi(A, Gt, B, ppm, deri, prompt):
    """Eller: omuz altındaki ten renkli parçalar 2 kat büyütülüp işlenir; sonuç A'ya yumuşak maskeyle."""
    if deri is None or EL_GUC <= 0: return A
    H, W = Gt.shape[:2]; gx, gy = B['goz']
    al = Gt[..., 3] / 255
    dm = deri_maskesi(Gt[..., :3], deri) * (al > 0.5)
    dm[:int(gy + 0.22 * ppm)] = 0                      # boyun/göğüs dekoltesi değil: omuzların altı
    m = (dm > 0.35).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lb, st, cen = cv2.connectedComponentsWithStats(m)
    out = A.copy()
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 0.0004 * ppm * ppm: continue          # ~ 4 cm²'den küçük
        bw_, bh_ = st[i, cv2.CC_STAT_WIDTH], st[i, cv2.CC_STAT_HEIGHT]
        if max(bw_, bh_) > 0.3 * ppm: continue                             # kol/bacak gibi büyük ten alanı: el değil
        S = int(min(256, max(128, max(bw_, bh_) * 1.5)) // 8 * 8)
        cx, cy = cen[i]; x0, y0 = int(np.clip(cx - S / 2, 0, W - S)), int(np.clip(cy - S / 2, 0, H - S))
        kes = A[y0:y0 + S, x0:x0 + S]
        buyuk = cv2.resize(kes, (S * 2, S * 2), interpolation=cv2.INTER_LANCZOS4)
        o = isle(buyuk, prompt.replace('RAW photo,', 'RAW photo, close-up of a hand,'), EL_GUC)
        o = cv2.resize(o, (S, S), interpolation=cv2.INTER_AREA)
        mk = (lb[y0:y0 + S, x0:x0 + S] == i).astype(np.uint8)
        mk = bl(cv2.dilate(mk, np.ones((9, 9), np.uint8)).astype(np.float32), 3)
        yy = np.minimum(np.arange(S), S - 1 - np.arange(S)); kenar = np.clip(np.minimum(yy[:, None], yy[None, :]) / 12, 0, 1)
        mk = (mk * kenar * np.clip((al[y0:y0 + S, x0:x0 + S] - 0.45) / 0.45, 0, 1))[..., None]
        o = renk_hizala(o, kes, np.ones((S, S), np.float32), deri)
        out[y0:y0 + S, x0:x0 + S] = o * mk + kes * (1 - mk)
    return out


def ana():
    global bekleyen
    MODEL, KAYNAK, R3, CIKIS = sys.argv[1:5]
    ONEK = sys.argv[5:]
    model_yukle(MODEL)
    AI_SON = os.environ.get('AI_SON')
    bekleyen = None
    BASLA = time.time()


    def son_bekle():
        global bekleyen
        if not bekleyen: return
        kim, isaret, p = bekleyen; o, e = p.communicate(); bekleyen = None
        if p.returncode == 0: open(isaret, 'w').write(o); print('  son', o.strip().splitlines()[0] if o.strip() else '', flush=True)
        else: print('HATA son', kim, e[-400:], flush=True)


    for kim in sorted(os.listdir(KAYNAK)):
        if ONEK and not any(kim.startswith(o) for o in ONEK): continue
        if os.path.exists(os.path.join(CIKIS, 'DUR')): print('DUR: durduruldu', flush=True); break
        if time.time() - BASLA > float(os.environ.get('AI_SURE', '1e9')): print('AI_SURE doldu', flush=True); break
        bj = os.path.join(KAYNAK, kim, 'bilgi.json')
        if not os.path.exists(bj): continue
        B = json.load(open(bj)); prompt = tarif(B)
        for aile in B.get('aileler', ['']):
            kl = os.path.join(KAYNAK, kim, aile); r3 = os.path.join(R3, kim, aile); out = os.path.join(CIKIS, kim, aile)
            if not os.path.exists(os.path.join(r3, '.tamam')) or os.path.exists(os.path.join(out, '.tamam')): continue
            if os.environ.get('AI_AILE') and aile not in os.environ['AI_AILE'].split(','): continue
            ifadeler = [i for i in IFADELER if all(os.path.exists(os.path.join(kl, '%s_%s.png' % (i, d))) for d in DURUMLAR)]
            t0 = time.time()
            try: aile_isle(kl, r3, out, B, ifadeler, prompt)
            except Exception as e:
                import traceback; traceback.print_exc(); print('HATA', kim, aile, e, flush=True); continue
            print(kim, aile, '%.0f sn' % (time.time() - t0), time.strftime('%H:%M'), flush=True)
        isaret = os.path.join(CIKIS, kim, '.son')
        if AI_SON and all(os.path.exists(os.path.join(CIKIS, kim, a, '.tamam')) for a in B.get('aileler', [''])) and not os.path.exists(isaret):
            son_bekle()
            bekleyen = (kim, isaret, subprocess.Popen(['nice', 'python3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kisi-son.py'), KAYNAK, AI_SON, kim],
                                                      env={**os.environ, 'SON_AI': CIKIS}, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True))
    son_bekle()


if __name__ == '__main__':
    ana()
