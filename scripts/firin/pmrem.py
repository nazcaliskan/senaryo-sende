# Blender 4.5 (başsız): HDRI'dan 8 bit, önceden süzülmüş küp ortam haritası atlası (iPhone hattı için; bkz. varlik.js).
# blender -b --factory-startup -P scripts/firin/pmrem.py -- <giris.hdr> <cikis.png>
# Atlas: her satır bir pürüz düzeyi (128, 64, 32, 16, 8, 4 px yüzler), her satırda 6 yüz (+X -X +Y -Y +Z -Z, WebGL düzeni).
# Değerler ölçek * ışınım, sRGB kodlu; ölçek PNG'nin yanına <cikis>.json olarak yazılır.
import sys, json, math, bpy
import numpy as np

argv = sys.argv[sys.argv.index('--') + 1:]
giris, cikis = argv[0], argv[1]
im = bpy.data.images.load(giris)
W, H = im.size
px = np.empty(W * H * 4, dtype=np.float32); im.pixels.foreach_get(px)
env = px.reshape(H, W, 4)[..., :3]          # satır 0 = alt (v = 0)

def yonler(N):
    c = (np.arange(N) + 0.5) / N * 2 - 1
    sc, tc = np.meshgrid(c, c)               # tc: satır (yukarıdan), sc: sütun
    o = np.ones_like(sc)
    yuz = [(o, -tc, -sc), (-o, -tc, sc), (sc, o, tc), (sc, -o, -tc), (sc, -tc, o), (-sc, -tc, -o)]
    out = []
    for x, y, z in yuz:
        L = np.stack([x, y, z], -1); L /= np.linalg.norm(L, axis=-1, keepdims=True)
        Wd = L * np.array([-1, 1, 1])        # three.js: küp dokuda x aynalanır
        out.append(Wd)
    return np.stack(out)                     # 6, N, N, 3 (dünya yönleri)

def ornekle(E, d):
    h, w = E.shape[:2]
    u = np.arctan2(d[..., 2], d[..., 0]) / (2 * math.pi) + 0.5
    v = np.arcsin(np.clip(d[..., 1], -1, 1)) / math.pi + 0.5
    x = np.clip((u * w).astype(int), 0, w - 1); y = np.clip((v * h).astype(int), 0, h - 1)
    return E[y, x]

# küçük kaynak (evrişimler için): 128 x 64, katı açı ağırlıklı
def kucult(E, w, h):
    fy, fx = E.shape[0] // h, E.shape[1] // w
    return E[:h * fy, :w * fx].reshape(h, fy, w, fx, 3).mean((1, 3))
K = kucult(env, 128, 64)
lat = ((np.arange(64) + 0.5) / 64 - 0.5) * math.pi; lon = ((np.arange(128) + 0.5) / 128 - 0.5) * 2 * math.pi
LON, LAT = np.meshgrid(lon, lat)
# u = atan2(z, x)/2pi + .5  =>  açı = (u - .5) * 2pi
kd = np.stack([np.cos(LAT) * np.cos(LON), np.sin(LAT), np.cos(LAT) * np.sin(LON)], -1).reshape(-1, 3)
ka = (np.cos(LAT) * (math.pi / 64) * (2 * math.pi / 128)).reshape(-1)
kv = K.reshape(-1, 3)

def evris(d, p, kosinus=False):
    sh = d.shape[:-1]; d = d.reshape(-1, 3); out = np.empty((d.shape[0], 3), np.float32)
    for i in range(0, d.shape[0], 1024):
        c = np.clip(d[i:i + 1024] @ kd.T, 0, None)
        w = (c if kosinus else c ** p) * ka
        out[i:i + 1024] = (w @ kv) / np.maximum(w.sum(1, keepdims=True), 1e-9)
    return out.reshape(*sh, 3)

boylar = [128, 64, 32, 16, 8, 4]
duzey = []
for j, N in enumerate(boylar):
    d = yonler(N)
    if j == 0: v = ornekle(env, d)
    elif j == 1: v = evris(d, 2000)
    elif j == 2: v = evris(d, 270)
    elif j == 3: v = evris(d, 30)
    else: v = evris(d, 1, kosinus=True)
    duzey.append(v)

lum = lambda a: a @ np.array([0.2126, 0.7152, 0.0722])
olcek = 1.0 / max(np.percentile(lum(duzey[0]), 99.3), 1e-6)
olcek = min(olcek, 1.0 / max(lum(duzey[-1]).max(), 1e-6))   # ışınım düzeyi kırpılmasın
Wt, Ht = 6 * 128, sum(boylar)
A = np.zeros((Ht, Wt, 4), np.float32); A[..., 3] = 1
y = 0
for j, N in enumerate(boylar):
    for f in range(6):
        A[y:y + N, f * N:(f + 1) * N, :3] = duzey[j][f]
    y += N
c = np.clip(A[..., :3] * olcek, 0, 1)
A[..., :3] = np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(c, 1 / 2.4) - 0.055)
out = bpy.data.images.new('pmrem', Wt, Ht, alpha=False, float_buffer=False)
out.colorspace_settings.name = 'Non-Color'
out.pixels.foreach_set(A[::-1].ravel())     # Blender: satır 0 = alt
out.filepath_raw = cikis; out.file_format = 'PNG'; out.save()
json.dump({'olcek': float(olcek), 'boylar': boylar}, open(cikis + '.json', 'w'))
print('PMREM TAMAM', cikis, olcek)
