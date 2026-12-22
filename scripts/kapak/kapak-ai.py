# 4. tur: kapaklara yerel yapay zekâ geçişi (karakterlerdeki gibi; model ve lisanslar: docs/ekran/foto/DURUM.md).
# Blender çiziminin (scripts/kapak/kapak.py) bütünü 512 px'lik örtüşen karolarla img2img (güç 0,3, 2 adım, sabit tohum),
# sonra her karakterin başı ayrı, büyütülmüş bir kesitte (güç KAPAK_YUZ_GUC, 0,25) — alan derinliğinde bulanık kalan
# (odak dışındaki) başlar bu ikinci geçişe girmez. Işık ve renk düşük frekansta özgüne hizalanır (derecelendirme
# değişmez). Baş konumları kapak.py KAPAK_BASLAR=<json> ile (çizimsiz, ~25 sn) çıkarılır.
#
#   <venv>/bin/python -I scripts/kapak/kapak-ai.py <model> <çizim.png> <baslar.json> <çıkış.png> [<çizim> <baslar> <çıkış> ...]
import sys, os, json, importlib.util
import numpy as np
import cv2
from PIL import Image

sp = importlib.util.spec_from_file_location('k4', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'foto', 'kisi-ai4.py'))
k4 = importlib.util.module_from_spec(sp); sp.loader.exec_module(k4)
MODEL = sys.argv[1]
YUZ_GUC = float(os.environ.get('KAPAK_YUZ_GUC', '0.25'))
YAZILI = {'e35', 'e36', 'k28'}   # şapkada/göğüste POLICE, SECURITY yazısı: karo geçişi küçük harfleri bozuyor
GOZLUKLU = {'k22'}   # ince metal gözlük 0,25'te siliniyor: bu avatarlarda yüz geçişi 3. turdaki gibi hafif (0,12)
k4.model_yukle(MODEL)


def kapak(GIRIS, BASLAR, CIKIS):
    im = np.asarray(Image.open(GIRIS).convert('RGB')).astype(np.float32)
    H, W = im.shape[:2]
    J = json.load(open(BASLAR)); bas = J['baslar']
    if any('avatar' not in b for b in bas):    # eski baslar.json: avatar kapak tarifinden
        kid = os.path.basename(BASLAR).replace('.baslar.json', '').replace('_genis', '')
        tarif = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(BASLAR))), kid + '.json')))
        av = {k['k']: k.get('avatar') for k in tarif['kisiler']}
        for b in bas: b.setdefault('avatar', av.get(b['k']))
    odak = next((b for b in bas if b.get('odak')), bas[0])
    genel = 'RAW photo, cinematic film still, people, natural skin, real clothes, fabric texture, realistic hands, natural hair, film grain'
    al = np.ones((H, W), np.float32)
    A, kapsa = k4.ai_karolu(im, al, genel)
    # ışık ve renk: geniş yarıçapta özgün (sahne derecelendirmesi), tende renk yarım
    deri = None
    o = odak; ppm = o['ppm']; gx, gy = o['goz']
    x0, y0, r = int(gx), int(gy + 0.035 * ppm), max(3, int(0.006 * ppm))
    if 0 <= y0 < H and 0 <= x0 < W:
        p = np.concatenate([im[y0 - r:y0 + r, int(gx - 0.03 * ppm) - r:int(gx - 0.03 * ppm) + r].reshape(-1, 3), im[y0 - r:y0 + r, int(gx + 0.03 * ppm) - r:int(gx + 0.03 * ppm) + r].reshape(-1, 3)])
        if len(p): deri = np.median(k4.lab(p[None])[0], 0)
    A = k4.renk_hizala(A, im, kapsa[..., 0], deri)
    ka = k4.kayip_ayrinti(A, im, al, ppm * 0.7)[..., None]
    A = im * ka + A * (1 - ka)
    # yazılı giysiler: başın üstünden göğsün altına kadar yüksek kontrastlı yerler (yazı, arma, kenar) özgünden
    Li = k4.lab(im)[..., 0]; ei = k4.bl(np.abs(Li - k4.bl(Li, 1.5)), 1.5)
    for b in bas:
        if b.get('avatar') not in YAZILI: continue
        ppm = b['ppm']; gx, gy = b['goz']
        R = np.zeros((H, W), np.float32)
        R[max(0, int(gy - 0.2 * ppm)):max(0, int(gy + 0.7 * ppm)), max(0, int(gx - 0.35 * ppm)):max(0, int(gx + 0.35 * ppm))] = 1
        yuz = k4.elips(H, W, gx, gy + 0.03 * ppm, 0.07 * ppm, 0.09 * ppm, 0.01 * ppm)
        m = ((ei > 5) & (R > 0)).astype(np.uint8)
        m = k4.bl(cv2.dilate(m, np.ones((9, 9), np.uint8)).astype(np.float32), 2.5) * (1 - yuz)
        A = im * m[..., None] + A * (1 - m[..., None])
    # gözlüklü yüzler karo geçişinden korunur (gözlük silinmesin)
    for b in bas:
        if b.get('avatar') not in GOZLUKLU: continue
        ppm = b['ppm']; gx, gy = b['goz']
        m = k4.elips(H, W, gx, gy + 0.02 * ppm, 0.1 * ppm, 0.13 * ppm, 0.02 * ppm)[..., None]
        A = im * m + A * (1 - m)
    # başlar
    for b in bas:
        if abs(b['derinlik'] - odak['derinlik']) > 0.6 or b['ppm'] < 300: continue        # odak dışı / çok küçük
        ppm = b['ppm']; gx, gy = b['goz']; S = int(round(0.32 * ppm))
        X0, Y0 = int(round(gx - S / 2)), int(round(gy - S * 0.45))
        if X0 + S < 0 or Y0 + S < 0 or X0 >= W or Y0 >= H: continue
        olc = max(1.0, 544 / S)
        N = int(np.ceil(S * olc / 8)) * 8
        kes = np.zeros((S, S, 3), np.float32)
        a0, b0, a1, b1 = max(0, X0), max(0, Y0), min(W, X0 + S), min(H, Y0 + S)
        kes[b0 - Y0:b1 - Y0, a0 - X0:a1 - X0] = A[b0:b1, a0:a1]
        cins = 'woman' if b.get('cins') == 'k' else 'man'
        yas = {'yasli': 'elderly ', 'orta': 'middle-aged ', 'genc': 'young '}.get(b.get('yas'), '')
        pr = f'RAW photo, close portrait of a {yas}turkish {cins}, natural skin texture, skin pores, detailed eyes, catchlight, cinematic light, film grain'
        o = k4.isle(cv2.resize(kes, (N, N), interpolation=cv2.INTER_LANCZOS4), pr, 0.12 if b.get('avatar') in GOZLUKLU else YUZ_GUC)
        o = cv2.resize(o, (S, S), interpolation=cv2.INTER_AREA)
        o = k4.dusuk_hizala(o, kes, np.ones((S, S), np.float32), 12, (0,))
        m = k4.elips(S, S, gx - X0, gy - Y0 + 0.02 * ppm, 0.11 * ppm, 0.14 * ppm, 0.03 * ppm)[..., None]
        A[b0:b1, a0:a1] = (o * m + kes * (1 - m))[b0 - Y0:b1 - Y0, a0 - X0:a1 - X0]
        print('bas', b['k'], S, flush=True)
    Image.fromarray(np.clip(A + 0.5, 0, 255).astype(np.uint8)).save(CIKIS + ".tmp.png"); os.replace(CIKIS + ".tmp.png", CIKIS)
    print('tamam', CIKIS)


is_ = sys.argv[2:]
for i in range(0, len(is_) - 2, 3):
    kapak(*is_[i:i + 3])
