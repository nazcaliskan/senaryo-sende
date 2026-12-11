# Blender 4.5 (başsız): HDRI'dan pencere manzarası (düz perspektif kırpım, ton eşlenmiş JPEG kaynağı PNG).
# blender -b --factory-startup -P scripts/firin/manzara.py -- <giris.hdr> <cikis.png> <yaw_derece> <pitch_derece> <yatay_fov> <genislik> <yukseklik> <pozlama>
# yaw: equirect'te bakış yönü (0 = görüntünün ortası), pitch: yukarı (+) / aşağı (-).
# Önizleme için: <yaw> = 'tam' verilirse bütün equirect 2048x1024 olarak yazılır.
import sys, math, bpy
import numpy as np

a = sys.argv[sys.argv.index('--') + 1:]
im = bpy.data.images.load(a[0]); W, H = im.size
px = np.empty(W * H * 4, dtype=np.float32); im.pixels.foreach_get(px)
E = px.reshape(H, W, 4)[..., :3]                 # satır 0 = alt

def ton(c, poz):
    c = c * poz
    c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14)     # ACES (Narkowicz)
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(c, 1 / 2.4) - 0.055)

def kaydet(rgb, yol):                              # rgb: satır 0 = üst
    h, w = rgb.shape[:2]
    o = bpy.data.images.new('o', w, h, alpha=False, float_buffer=False); o.colorspace_settings.name = 'Non-Color'
    A = np.ones((h, w, 4), np.float32); A[..., :3] = rgb
    o.pixels.foreach_set(A[::-1].ravel()); o.filepath_raw = yol; o.file_format = 'PNG'; o.save()

if a[2] == 'tam':
    k = np.linspace(0, H - 1, 1024).astype(int); j = np.linspace(0, W - 1, 2048).astype(int)
    kaydet(ton(E[k][:, j], float(a[3]) if len(a) > 3 else 1.0)[::-1], a[1]); sys.exit(0)

yaw, pitch, fov, w, h, poz = math.radians(float(a[2])), math.radians(float(a[3])), math.radians(float(a[4])), int(a[5]), int(a[6]), float(a[7])
f = (w / 2) / math.tan(fov / 2)
x = (np.arange(w) + 0.5 - w / 2); y = (h / 2 - np.arange(h) - 0.5)
X, Y = np.meshgrid(x, y)
d = np.stack([X, Y, np.full_like(X, f)], -1); d /= np.linalg.norm(d, axis=-1, keepdims=True)
cp, sp = math.cos(pitch), math.sin(pitch)
d = np.stack([d[..., 0], d[..., 1] * cp + d[..., 2] * sp, -d[..., 1] * sp + d[..., 2] * cp], -1)
lon = np.arctan2(d[..., 0], d[..., 2]) + yaw; lat = np.arcsin(np.clip(d[..., 1], -1, 1))
u = (lon / (2 * math.pi) + 0.5) % 1.0; v = lat / math.pi + 0.5
# çift doğrusal örnekleme
fx = u * W - 0.5; fy = v * H - 0.5
x0 = np.floor(fx).astype(int); y0 = np.floor(fy).astype(int); tx = (fx - x0)[..., None]; ty = (fy - y0)[..., None]
g = lambda yy, xx: E[np.clip(yy, 0, H - 1), xx % W]
c = (g(y0, x0) * (1 - tx) + g(y0, x0 + 1) * tx) * (1 - ty) + (g(y0 + 1, x0) * (1 - tx) + g(y0 + 1, x0 + 1) * tx) * ty
kaydet(ton(c, poz), a[1])
print('MANZARA TAMAM', a[1])
