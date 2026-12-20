# Karakter yüzlerine yerel, açık kaynak bir görüntü modeliyle düşük gürültülü img2img geçişi (3. tur, "uncanny valley").
# Blender çizimindeki (scripts/foto/kisi.py) baş bölgesi Stable Diffusion 1.5 tabanlı Realistic Vision V5.1
# (CreativeML OpenRAIL-M) + LCM-LoRA (openrail++) + sd-vae-ft-mse (MIT) ile CPU'da (bfloat16, AMX) yeniden işlenir:
# güç 0,10, 2 adım, sabit tohum — geometri, ifade, göz kırpma ve ağız şekli korunur; ten, göz (ıslaklık, parıltı),
# kaş, kirpik ve saç telleri fotoğraf gibi olur. Model indirilmeden çalışmaz (bkz. docs/ekran/foto/DURUM.md, 3. tur).
#
#   <venv>/bin/python -I scripts/foto/kisi-ai.py <model klasörü> <çizim klasörü (cizim2)> <çıkış (cizim_ai)> [kimlik öneki ...]
#
# Çıkış <çıkış>/<kimlik>/<aile>/ altında çizimle aynı adlı PNG'ler (govde.png, govdeB.png, <ifade>_<durum>.png) ve bitti
# işareti (.tamam). kisi-son.py SON_AI=<çıkış> ile bu pikselleri kullanır; ifade karelerinin fark maskeleri yine
# özgün çizimlerden hesaplanır (yalnızca ifadeyle değişen yerler değişir, kare değişiminde titreme olmaz).
#
# Tutarlılık: (1) gövde başı bir kez işlenir; ikinci duruş (gB) ve nötr ifade aynı sonucu kullanır. (2) Her ifadenin
# 0 karesi gövdeyle aynı tohum ve gürültüyle işlenir (değişmeyen bölgeler aynı kalır). (3) Göz kırpma ve ağız kareleri
# ifadenin İŞLENMİŞ 0 karesinin üstüne, yalnızca değişen bölgeye özgün kare konarak hazırlanır ve küçük bir kesitte
# aynı ayarla işlenir; sonuçtan yalnızca o bölge alınır — çevresi işlenmiş 0 karesiyle piksel piksel aynıdır.
import sys, os, json, time
import numpy as np
import cv2
from PIL import Image, ImageFilter

MODEL, KAYNAK, CIKIS = sys.argv[1], sys.argv[2], sys.argv[3]
ONEK = sys.argv[4:]
GUC, ADIM, TOHUM = float(os.environ.get('AI_GUC', '0.1')), int(os.environ.get('AI_ADIM', '20')), 1234
OLCEK = 1.2            # kesit model çözünürlüğüne bu oranla büyütülür (yüz ~300 px -> ~360 px)
BAS_M = 0.32           # baş kesiti: 32 cm kare
ZEMIN = (72, 68, 64)
DURUMLAR = ('0', 'k', 'y', 'a')
IFADELER = ('notr', 'gulumse', 'kahkaha', 'uzgun', 'kizgin', 'saskin', 'endiseli', 'utangac')

import torch
from diffusers import StableDiffusionImg2ImgPipeline, AutoencoderKL, LCMScheduler
torch.set_num_threads(int(os.environ.get('AI_IS', os.cpu_count() or 4)))
DT = torch.bfloat16 if os.environ.get('AI_FP32') is None else torch.float32
vae = AutoencoderKL.from_pretrained(os.path.join(MODEL, 'vae'), torch_dtype=DT)
pipe = StableDiffusionImg2ImgPipeline.from_pretrained(os.path.join(MODEL, 'rv51'), vae=vae, safety_checker=None, requires_safety_checker=False, torch_dtype=DT)
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
pipe.load_lora_weights(os.path.join(MODEL, 'lcm')); pipe.fuse_lora()
pipe.unet.to(memory_format=torch.channels_last); pipe.vae.to(memory_format=torch.channels_last)
pipe.set_progress_bar_config(disable=True)


def tarif(B):
    cins = 'woman' if B.get('cins') == 'k' else 'man'
    yas = {'yasli': 'elderly ', 'orta': 'middle-aged ', 'genc': 'young '}.get(B.get('yas'), '')
    return f'RAW photo, close portrait of a {yas}turkish {cins}, natural skin texture, skin pores, detailed eyes, catchlight, cinematic light, film grain'


def isle(rgb, prompt):
    """rgb: (h, w, 3) uint8, kenarları 8'in katı. Aynı tohum, aynı ayar."""
    im = Image.fromarray(rgb)
    out = pipe(prompt=prompt, image=im, strength=GUC, guidance_scale=1.0, num_inference_steps=ADIM, generator=torch.Generator().manual_seed(TOHUM)).images[0]
    return np.asarray(out.convert('RGB'))


def kes(rgba, x0, y0, w, h):
    """Görüntünün dışına taşan kesit zeminle doldurulur; RGBA -> zemin üstüne RGB (float)."""
    H, W = rgba.shape[:2]
    k = np.zeros((h, w, 4), np.float32); k[..., :3] = ZEMIN
    a0, b0, a1, b1 = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h)
    k[b0 - y0:b1 - y0, a0 - x0:a1 - x0] = rgba[b0:b1, a0:a1]
    al = k[..., 3:4] / 255
    return k[..., :3] * al + np.array(ZEMIN, np.float32) * (1 - al)


def ai_kesit(rgba, x0, y0, w, h, prompt):
    """Kesiti büyütüp işler, geri küçültür: (h, w, 3) float."""
    N = (int(np.ceil(w * OLCEK / 8)) * 8, int(np.ceil(h * OLCEK / 8)) * 8)
    giris = Image.fromarray(np.clip(kes(rgba, x0, y0, w, h), 0, 255).astype(np.uint8)).resize(N, Image.LANCZOS)
    out = isle(np.asarray(giris), prompt)
    return np.asarray(Image.fromarray(out).resize((w, h), Image.LANCZOS)).astype(np.float32)


def yapistir(hedef, ai, x0, y0, kenar):
    """ai (h, w, 3) hedefin (RGBA float) RGB'sine; ağırlık: kesit kenarında yumuşak geçiş x opaklık (yarı saydam saç
    uçlarında özgün renk kalır, zeminin rengi sızmaz)."""
    H, W = hedef.shape[:2]; h, w = ai.shape[:2]
    yy = np.minimum(np.arange(h), h - 1 - np.arange(h))[:, None]; xx = np.minimum(np.arange(w), w - 1 - np.arange(w))[None, :]
    f = np.clip(np.minimum(yy, xx) / max(1, kenar), 0, 1) if kenar else np.ones((h, w), np.float32)
    a0, b0, a1, b1 = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h)
    bol = hedef[b0:b1, a0:a1]; al = bol[..., 3] / 255
    m = (f[b0 - y0:b1 - y0, a0 - x0:a1 - x0] * np.clip((al - 0.45) / 0.45, 0, 1))[..., None]
    bol[..., :3] = ai[b0 - y0:b1 - y0, a0 - x0:a1 - x0] * m + bol[..., :3] * (1 - m)


def fark_maskesi(a, b, alfa, genis=False):
    """kisi-son.py ile aynı: değişen pikseller, genişletilmiş ve yumuşatılmış (özgün çizimlerden). genis: işlenmiş
    pikseller için (kisi-son.py SON_AI): geçiş, keskinleşen kaş/kirpik/dudaktan uzakta düz tende olur (çift kaş yok)."""
    d = np.abs(a.astype(np.int16) - b.astype(np.int16)).max(-1)
    m = Image.fromarray(((d > 6) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3 if genis else 1)).filter(ImageFilter.MaxFilter(25 if genis else 9)).filter(ImageFilter.GaussianBlur(8 if genis else 4))
    m = np.clip(np.asarray(m).astype(np.float32) / 255 * 1.6, 0, 1)
    h, w = m.shape; k = 12 if genis else 6
    yx = np.minimum(np.minimum(np.arange(h)[:, None], h - 1 - np.arange(h)[:, None]), np.minimum(np.arange(w)[None, :], w - 1 - np.arange(w)[None, :]))
    m *= np.clip((yx - 1) / k, 0, 1)
    return m * (alfa.astype(np.float32) / 255)


def hizala(A, R, w, r=10):
    """A'nın düşük frekanslı farkını (ton, parlaklık) R'ye göre düzeltir; fark yalnızca w ağırlıklı (değişmeyen)
    bölgeden ölçülür ve değişen bölgeye yumuşakça yayılır. Ek yerinde ton sıçraması olmaz."""
    D = (A - R) * w
    bl = lambda x: cv2.GaussianBlur(x, (0, 0), r)
    ww = bl(w[..., 0])[..., None]
    return A - bl(D) / np.maximum(ww, 1e-3) * np.clip(ww * 4, 0, 1)


def oku(yol):
    return np.asarray(Image.open(yol).convert('RGBA')).astype(np.float32)


def oku_kare(yol, w, h):
    """Cycles'ın sınır kırpımı dikdörtgenden 1 piksel farklı olabilir: dikdörtgene oturtulur (kisi-son.py gibi)."""
    c = oku(yol)[:h, :w]
    if c.shape[0] < h or c.shape[1] < w: c = np.pad(c, ((0, h - c.shape[0]), (0, w - c.shape[1]), (0, 0)), mode='edge')
    return c


def kaydet(dizi, yol):
    Image.fromarray(np.clip(dizi + 0.5, 0, 255).astype(np.uint8), 'RGBA').save(yol, compress_level=1)


def aile_isle(kl, out, B, ifadeler, prompt):
    os.makedirs(out, exist_ok=True)
    G = oku(os.path.join(kl, 'govde.png'))
    ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0]); S = int(round(BAS_M * ppm))
    gx, gy = B['goz']; X0, Y0 = int(round(gx - S / 2)), int(round(gy - S * 0.45))
    GA = G.copy(); yapistir(GA, ai_kesit(G, X0, Y0, S, S, prompt), X0, Y0, 28)
    kaydet(GA, os.path.join(out, 'govde.png'))
    if os.path.exists(os.path.join(kl, 'govdeB.png')):
        GB = oku(os.path.join(kl, 'govdeB.png'))
        ayni = (np.abs(GB - G).max(-1) <= 6)[..., None]
        kaydet(np.where(ayni, GA, GB), os.path.join(out, 'govdeB.png'))
    RECT = {'0': B['bas'], 'k': B.get('gozD', B['bas']), 'y': B.get('agizD', B['bas']), 'a': B.get('agizD', B['bas'])}
    bx, by, bw, bh = B['bas']
    for ifd in ifadeler:
        c0 = oku_kare(os.path.join(kl, '%s_0.png' % ifd), bw, bh)
        # ifadenin 0 karesi: gövdeye yapıştırılıp (fark maskesiyle, kisi-son.py gibi) baş kesitiyle aynı biçimde işlenir
        m0 = fark_maskesi(c0, G[by:by + c0.shape[0], bx:bx + c0.shape[1]], c0[..., 3])[..., None]
        if ifd == 'notr' and m0.max() < 0.05: F0 = GA.copy()
        else:
            T = G.copy(); T[by:by + c0.shape[0], bx:bx + c0.shape[1], :3] = c0[..., :3] * m0 + T[by:by + c0.shape[0], bx:bx + c0.shape[1], :3] * (1 - m0)
            F0 = GA.copy(); A = ai_kesit(T, X0, Y0, S, S, prompt)
            # yalnızca ifadenin değiştirdiği yer (geniş maske) yeni işlenmiş görüntüden; gerisi gövdenin işlenmiş başı
            mg = fark_maskesi(c0, G[by:by + c0.shape[0], bx:bx + c0.shape[1]], c0[..., 3], True)[..., None]
            yer = np.zeros(G.shape[:2] + (1,), np.float32); yer[by:by + c0.shape[0], bx:bx + c0.shape[1]] = mg
            Fx = GA.copy(); yapistir(Fx, A, X0, Y0, 28)
            Fx[..., :3] = hizala(Fx[..., :3], GA[..., :3], 1 - yer)
            F0[..., :3] = Fx[..., :3] * yer + GA[..., :3] * (1 - yer)
        kare0 = F0[by:by + bh, bx:bx + bw].copy(); kare0[..., 3] = c0[..., 3]
        kaydet(kare0, os.path.join(out, '%s_0.png' % ifd))
        for d in DURUMLAR[1:]:
            x, y, w, h = RECT[d]
            c = oku_kare(os.path.join(kl, '%s_%s.png' % (ifd, d)), w, h)
            taban = c0[y - by:y - by + h, x - bx:x - bx + w]
            m = fark_maskesi(c, taban, c[..., 3])[..., None]
            T = F0.copy(); T[y:y + h, x:x + w, :3] = c[..., :3] * m + T[y:y + h, x:x + w, :3] * (1 - m)
            M = 24; A = ai_kesit(T, x - M, y - M, w + 2 * M, h + 2 * M, prompt)[M:M + h, M:M + w]
            mg = fark_maskesi(c, taban, c[..., 3], True)[..., None]
            kare = F0[y:y + h, x:x + w].copy()
            A = hizala(A, kare[..., :3], 1 - mg)
            kare[..., :3] = A * mg + kare[..., :3] * (1 - mg); kare[..., 3] = c[..., 3]
            kaydet(kare, os.path.join(out, '%s_%s.png' % (ifd, d)))
    open(os.path.join(out, '.tamam'), 'w').write(time.strftime('%Y-%m-%d %H:%M'))


# AI_SON=<public/foto/kisi>: her karakter bitince kisi-son.py (sistem Python'u) ile oyunun WebP'leri hemen yazılır.
# <çıkış>/DUR dosyası varsa sıradaki karaktere geçmeden durur (kaldığı yerden sürer: bitmiş aileler atlanır).
import subprocess
AI_SON = os.environ.get('AI_SON')
bekleyen = None
BASLA = time.time()


def son_bekle():
    global bekleyen
    if not bekleyen: return
    kim, isaret, p = bekleyen; out, err = p.communicate(); bekleyen = None
    if p.returncode == 0: open(isaret, 'w').write(out); print('  son', out.strip().splitlines()[0] if out.strip() else '', flush=True)
    else: print('HATA son', kim, err[-400:], flush=True)
for kim in sorted(os.listdir(KAYNAK)):
    if ONEK and not any(kim.startswith(o) for o in ONEK): continue
    if os.path.exists(os.path.join(CIKIS, 'DUR')): print('DUR: durduruldu', flush=True); break
    # AI_SURE=<sn>: o kadar süre sonra karakter sınırında durur (arka plan işinin zaman sınırından önce, güvenle)
    if time.time() - BASLA > float(os.environ.get('AI_SURE', '1e9')): print('AI_SURE doldu', flush=True); break
    bj = os.path.join(KAYNAK, kim, 'bilgi.json')
    if not os.path.exists(bj): continue
    B = json.load(open(bj)); prompt = tarif(B)
    for aile in B.get('aileler', ['']):
        kl = os.path.join(KAYNAK, kim, aile); out = os.path.join(CIKIS, kim, aile)
        if not os.path.exists(os.path.join(kl, 'govde.png')) or os.path.exists(os.path.join(out, '.tamam')): continue
        ifadeler = [i for i in IFADELER if all(os.path.exists(os.path.join(kl, '%s_%s.png' % (i, d))) for d in DURUMLAR)]
        t0 = time.time(); aile_isle(kl, out, B, ifadeler, prompt)
        print(kim, aile, '%.0f sn' % (time.time() - t0), time.strftime('%H:%M'), flush=True)
    isaret = os.path.join(CIKIS, kim, '.son')
    if AI_SON and all(os.path.exists(os.path.join(CIKIS, kim, a, '.tamam')) for a in B.get('aileler', [''])) and not os.path.exists(isaret):
        # WebP kodlaması bir sonraki karakterin yapay zekâ geçişiyle aynı anda (bir önceki bitmeden yenisi başlamaz:
        # kisi.json'a sırayla yazılır)
        son_bekle()
        bekleyen = (kim, isaret, subprocess.Popen(['nice', 'python3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kisi-son.py'), KAYNAK, AI_SON, kim],
                                                  env={**os.environ, 'SON_AI': CIKIS}, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True))
son_bekle()
