# Karakter görüntülerinin son işlemi (sistem Python'u: numpy + Pillow): kisi.py'nin PNG çıktılarından oyunun WebP'leri.
#
#   python3 scripts/foto/kisi-son.py <çizim klasörü> <public/foto/kisi> [kimlik ...]
#
# Her karakter için <hedef>/<kimlik>/:
#   g<boy>.webp                gövde (nötr ifade), boy = 900 (telefon) ve 1400 (geniş ekran)
#   <ifade><boy>.webp          baş bölgesi şeridi: 4 kare yan yana [ağız kapalı, göz kırpma, yarım ağız, açık ağız]
# Baş kareleri gövdenin üstüne konur. Her karenin alfası "fark maskesi"dir: yalnızca gövde görüntüsünden farklı olan
# (ifadeyle değişen) pikseller, yumuşak kenarlı; kalan yerler saydam. Böylece aynı sahnenin iki ayrı çiziminin gürültü
# farkı dikdörtgen bir ek yeri olarak görünmez. Ölçekleme önce tam kareye yapıştırılıp sonra küçültülerek yapılır
# (küçük görüntüdeki dikdörtgen tam piksele oturur, alt piksel kayması olmaz).
# Ayrıca <hedef>/../kisi.json bildirimine karakterin çıpaları yazılır (bkz. src/scene/fotograf/bildirim.js).
import sys, os, json, glob
import numpy as np
from PIL import Image, ImageFilter

KAYNAK, HEDEF = sys.argv[1], sys.argv[2]
SADECE = set(sys.argv[3:])
BOYLAR0 = (1000, 1600)   # eski tam boy görüntüler (1. tur)
YENI_BOY = tuple(int(x) for x in os.environ.get('SON_BOYLAR', '2048').split(','))   # 2. tur: uyluktan yukarı kadraj
DURUMLAR = ('0', 'k', 'y', 'a')
IFADELER = ('notr', 'gulumse', 'kahkaha', 'uzgun', 'kizgin', 'saskin', 'endiseli', 'utangac')
BILDIRIM = os.path.join(os.path.dirname(HEDEF.rstrip('/')), 'kisi.json')
Q_GOVDE = Q_BAS = int(os.environ.get('SON_Q', '88'))   # 3. tur: 80 -> 88 (yapay zekâ ile gelen ten ve göz ayrıntısı sıkıştırmada silinmesin)
# 3. tur: SON_AI=<klasör> (scripts/foto/kisi-ai.py çıktısı) varsa pikseller oradan (yapay zekâ ile iyileştirilmiş baş),
# fark maskeleri yine özgün çizimden
SON_AI = os.environ.get('SON_AI')


def piksel(kl, ad):
    """Çizim dosyasının piksel kaynağı: aile klasörünün AI karşılığı bitmişse (.tamam) oradan, yoksa özgün."""
    # SON_AI4 (4. tur) varsa önce o, yoksa SON_AI (3. tur)
    for d in (os.environ.get('SON_AI4'), SON_AI):
        if not d: continue
        kim, aile = os.path.basename(os.path.dirname(kl.rstrip('/'))), os.path.basename(kl.rstrip('/'))
        a = os.path.join(d, kim, aile)
        if os.path.exists(os.path.join(a, '.tamam')) and os.path.exists(os.path.join(a, ad)): return os.path.join(a, ad)
    return os.path.join(kl, ad)


def piksel_maskesi(a, b, alfa):
    """4. tur (.tur4): kareler gövdeyle (alt kareler ifadenin 0 karesiyle) değişmeyen yerde piksel piksel aynı; maske
    doğrudan piksel farkından (gürültü yok), geniş ve yumuşak."""
    d = np.abs(a.astype(np.int16) - b.astype(np.int16)).max(-1)
    m = Image.fromarray(((d > 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3))
    m = np.clip(np.asarray(m).astype(np.float32) / 255 * 2, 0, 1)
    h, w = m.shape; k = 4
    yx = np.minimum(np.minimum(np.arange(h)[:, None], h - 1 - np.arange(h)[:, None]), np.minimum(np.arange(w)[None, :], w - 1 - np.arange(w)[None, :]))
    m *= np.clip((yx - 1) / k, 0, 1)
    return m * (alfa.astype(np.float32) / 255)


def fark_maskesi(a, b, alfa, genis=False):
    """a, b: (h, w, 4) uint8. Ağırlık: değişen pikseller (eşik üstü fark), genişletilmiş ve yumuşatılmış. genis: yapay
    zekâ ile işlenmiş pikseller (SON_AI; kisi-ai.py ile aynı maske): geçiş özelliklerden uzakta, düz tende."""
    d = np.abs(a.astype(np.int16) - b.astype(np.int16)).max(-1)
    m = Image.fromarray(((d > 6) * 255).astype(np.uint8))
    m = m.filter(ImageFilter.MinFilter(3 if genis else 1)).filter(ImageFilter.MaxFilter(25 if genis else 9)).filter(ImageFilter.GaussianBlur(8 if genis else 4))
    m = np.asarray(m).astype(np.float32) / 255
    m = np.clip(m * 1.6, 0, 1)
    # dikdörtgenin kenarına doğru sıfıra iner (OIDN kenar etkileri hiç görünmesin)
    h, w = m.shape; k = 12 if genis else 6
    yx = np.minimum(np.minimum(np.arange(h)[:, None], h - 1 - np.arange(h)[:, None]), np.minimum(np.arange(w)[None, :], w - 1 - np.arange(w)[None, :]))
    m *= np.clip((yx - 1) / k, 0, 1)
    return m * (alfa.astype(np.float32) / 255)


def netlik(rgb, alfa):
    """Yerel kontrast ("clarity", geniş yarıçaplı keskinleştirme) ve hafif S eğrisi: düz stüdyo ışığında yumuşak kalan
    hacimleri (kumaş kıvrımı, yüz) fotoğraftaki gibi belirginleştirir. Bulanıklaştırma alfa ağırlıklı (kenarda arka
    planın siyahı içeri sızmasın)."""
    a = alfa[..., None].astype(np.float32) / 255
    x = rgb.astype(np.float32)
    def bul(d, r):
        return np.asarray(Image.fromarray(np.clip(d, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)
    pa = bul(x * a, 18); aa = bul(np.repeat(a * 255, 3, -1), 18)[..., :1] / 255
    yumusak = pa / np.maximum(aa, 1e-3)
    y = x + 0.15 * (x - yumusak)
    t = np.clip(y / 255, 0, 1)
    t = t + 0.06 * (t - 0.5) * (1 - np.abs(2 * t - 1))          # hafif S eğrisi
    return np.clip(t * 255, 0, 255)


def kaydet(im, yol, q):
    im.save(yol, 'WEBP', quality=q, alpha_quality=90, method=6)
    return os.path.getsize(yol)


def aile_isle(kl, out, B, ifadeler, BOYLAR):
    os.makedirs(out, exist_ok=True)
    G0 = np.asarray(Image.open(os.path.join(kl, 'govde.png')).convert('RGBA'))          # maskeler için (özgün)
    AI = piksel(kl, 'govde.png') != os.path.join(kl, 'govde.png')
    T4 = AI and os.path.exists(os.path.join(os.path.dirname(piksel(kl, 'govde.png')), '.tur4'))
    GP = np.asarray(Image.open(piksel(kl, 'govde.png')).convert('RGBA'))                 # pikseller
    G = GP.copy(); G[..., :3] = netlik(GP[..., :3], GP[..., 3]).astype(np.uint8); govde = Image.fromarray(G, 'RGBA')
    W, H = govde.size
    toplam = {b: 0 for b in BOYLAR}
    for boy in BOYLAR:
        s = boy / H; ww = round(W * s)
        toplam[boy] += kaydet(govde.resize((ww, boy), Image.LANCZOS) if boy != H else govde, os.path.join(out, 'g%d.webp' % boy), Q_GOVDE)
    # kareler: 0 baş (ifade), k göz bölgesi, y/a ağız bölgesi; küçük görüntüdeki dikdörtgenler dışa yuvarlanır
    RECT = {'0': B['bas'], 'k': B.get('gozD', B['bas']), 'y': B.get('agizD', B['bas']), 'a': B.get('agizD', B['bas'])}
    def kucuk(rc, boy):
        s = boy / H; a0, b0 = int(np.floor(rc[0] * s)), int(np.floor(rc[1] * s)); a1, b1 = int(np.ceil((rc[0] + rc[2]) * s)), int(np.ceil((rc[1] + rc[3]) * s))
        return [a0, b0, a1 - a0, b1 - b0]
    dik = {boy: {d: kucuk(RECT[d], boy) for d in DURUMLAR} for boy in BOYLAR}
    def kucult(dizi, boy):
        if boy == H: return dizi
        ww = round(W * boy / H)
        if dizi.ndim == 2: return np.asarray(Image.fromarray(np.clip(dizi * 255, 0, 255).astype(np.uint8)).resize((ww, boy), Image.LANCZOS)).astype(np.float32) / 255
        return np.asarray(Image.fromarray(np.clip(dizi, 0, 255).astype(np.uint8)).resize((ww, boy), Image.LANCZOS)).astype(np.float32)
    for ifd in ifadeler:
        kareler = {b: [] for b in BOYLAR}
        c0 = None; tam0 = None
        for d in DURUMLAR:
            x0, y0, w, h = RECT[d]
            def kare_oku(yol):
                c = np.asarray(Image.open(yol).convert('RGBA'))
                # Cycles'ın sınır kırpımı dikdörtgenden 1 piksel farklı olabilir: dikdörtgene oturtulur
                c = c[:h, :w]
                if c.shape[0] < h or c.shape[1] < w: c = np.pad(c, ((0, h - c.shape[0]), (0, w - c.shape[1]), (0, 0)), mode='edge')
                return c
            c = kare_oku(os.path.join(kl, '%s_%s.png' % (ifd, d)))
            cp = kare_oku(piksel(kl, '%s_%s.png' % (ifd, d)))
            if d == '0':
                taban = G0[y0:y0 + h, x0:x0 + w]; c0 = c
                tam = GP[..., :3].astype(np.float32).copy()
            else:
                # alt kare, ifadenin kendi karesinin (0) üstüne konur: fark ona göre
                bx, by = x0 - B['bas'][0], y0 - B['bas'][1]
                taban = c0[by:by + h, bx:bx + w]
                tam = tam0.copy()
            if T4:
                tp = GP[y0:y0 + h, x0:x0 + w] if d == '0' else cp0[by:by + h, bx:bx + w]
                m = piksel_maskesi(cp, tp, cp[..., 3])
            else: m = fark_maskesi(c, taban, c[..., 3], AI)
            if d == '0': cp0 = cp
            tam[y0:y0 + h, x0:x0 + w] = cp[..., :3] * m[..., None] + tam[y0:y0 + h, x0:x0 + w] * (1 - m[..., None])
            if d == '0':
                tam0 = tam.copy(); tam0[y0:y0 + h, x0:x0 + w] = cp[..., :3]   # alt karelerin zemini: ifadenin ham karesi
            maske = np.zeros((H, W), np.float32); maske[y0:y0 + h, x0:x0 + w] = m
            tamN = netlik(tam, G0[..., 3])
            for boy in BOYLAR:
                a0, b0, aw, ah = dik[boy][d]
                rgb = kucult(tamN, boy)[b0:b0 + ah, a0:a0 + aw]; mm = kucult(maske, boy)[b0:b0 + ah, a0:a0 + aw]
                kareler[boy].append(np.dstack([np.clip(rgb, 0, 255), np.clip(mm * 255, 0, 255)]).astype(np.uint8))
        for boy in BOYLAR:
            hh = max(k.shape[0] for k in kareler[boy])
            serit = np.concatenate([np.pad(k, ((0, hh - k.shape[0]), (0, 0), (0, 0))) for k in kareler[boy]], 1)
            toplam[boy] += kaydet(Image.fromarray(serit, 'RGBA'), os.path.join(out, '%s%d.webp' % (ifd, boy)), Q_BAS)
    # ikinci duruş: yalnızca gövde (baş kareleri A ile ortak)
    if os.path.exists(os.path.join(kl, 'govdeB.png')):
        gB = Image.open(piksel(kl, 'govdeB.png')).convert('RGBA'); GB = np.asarray(gB).copy()
        GB[..., :3] = netlik(GB[..., :3], GB[..., 3]).astype(np.uint8); gB = Image.fromarray(GB, 'RGBA')
        for boy in BOYLAR:
            toplam[boy] += kaydet(gB.resize((round(W * boy / H), boy), Image.LANCZOS) if boy != H else gB, os.path.join(out, 'gB%d.webp' % boy), Q_GOVDE)
    return W, H, toplam, dik


try: bildirim = json.load(open(BILDIRIM))
except Exception: bildirim = {}
def kart(kl, out, B):
    """Avatar galerisi için baş ve omuzlar (3:4, 180×240): gün ışığı gövdesinden, gözlerin çevresinde."""
    yol = piksel(os.path.join(kl, 'gun'), 'govde.png')
    if not os.path.exists(yol): return
    im = Image.open(yol).convert('RGBA'); ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0])
    gx, gy = B['goz']; w = 0.42 * ppm; h = w * 4 / 3; y0 = gy - 0.2 * ppm
    k = im.crop((round(gx - w / 2), round(y0), round(gx + w / 2), round(y0 + h))).resize((180, 240), Image.LANCZOS)
    zemin = Image.new('RGBA', k.size, (46, 42, 50, 255)); zemin.alpha_composite(k)
    zemin.convert('RGB').save(os.path.join(out, 'kart.webp'), 'WEBP', quality=82, method=6)


klasorler = sorted(glob.glob(os.path.join(KAYNAK, '*', 'bilgi.json')))
ISLENEN = []
if os.environ.get('SON_KART'):   # yalnızca galeri kartları (eski ya da yeni çizimlerden)
    for bj in klasorler:
        kl = os.path.dirname(bj); B = json.load(open(bj)); kim = B['kimlik']
        if kim.startswith('oyuncu.') and (not SADECE or kim in SADECE or any(kim.startswith(x) for x in SADECE)):
            os.makedirs(os.path.join(HEDEF, kim), exist_ok=True); kart(kl, os.path.join(HEDEF, kim), B)
    sys.exit(0)
for bj in klasorler:
    kl = os.path.dirname(bj); B = json.load(open(bj)); kim = B['kimlik']
    if SADECE and kim not in SADECE and not any(kim.startswith(s) for s in SADECE): continue
    aileler = [a for a in B.get('aileler', ['']) if os.path.exists(os.path.join(kl, a, 'govde.png'))]
    if not aileler: continue
    ka = os.path.join(kl, aileler[0])
    ifadeler = [i for i in IFADELER if all(os.path.exists(os.path.join(ka, '%s_%s.png' % (i, d))) for d in DURUMLAR)]
    if not ifadeler: continue
    out = os.path.join(HEDEF, kim); os.makedirs(out, exist_ok=True)
    yeni = B['kadraj'][0] > 0.2
    BOYLAR = tuple(b for b in YENI_BOY if b <= B['h']) if yeni else BOYLAR0
    enb = {b: 0 for b in BOYLAR}
    for aile in aileler:
        # boyut sınırı (test: karakter + aile başına en çok 850 KB): aşılırsa kalite adım adım düşürülür
        q0 = (Q_GOVDE, Q_BAS)
        while True:
            W, H, toplam, dik = aile_isle(os.path.join(kl, aile), os.path.join(out, aile), B, ifadeler, BOYLAR)
            if toplam[min(BOYLAR)] <= 820 * 1024 or Q_GOVDE <= 70: break
            Q_GOVDE -= 4; Q_BAS -= 4
            print('  boyut', aile, round(toplam[min(BOYLAR)] / 1024), 'KB -> kalite', Q_GOVDE, flush=True)
        Q_GOVDE, Q_BAS = q0
        for b in BOYLAR: enb[b] = max(enb[b], toplam[b])
    toplam = enb
    pozlar = ['A'] + (['B'] if os.path.exists(os.path.join(ka, 'govdeB.png')) else [])
    # oyuncu avatarı: boyama maskesi (kayıpsız) ve bildirimde işaret
    maske = os.path.exists(os.path.join(kl, 'maske.png'))
    if kim.startswith('oyuncu.'): kart(kl, out, B)
    if maske:
        mk = Image.open(os.path.join(kl, 'maske.png')).convert('RGB'); W, H = mk.size
        # 4. tur: kirpik, ince gürültü ve eklenen saç telleri (scripts/foto/maske_duzelt.py); son pikseller gün ışığı gövdesi
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import maske_duzelt
        gp = piksel(os.path.join(kl, 'gun' if 'gun' in aileler else aileler[0]), 'govde.png')
        mk = Image.fromarray(maske_duzelt.duzelt(np.asarray(mk), np.asarray(Image.open(gp).convert('RGBA')), B))
        for boy in BOYLAR:
            # maske yumuşak bölgelerden oluşur: oyun tuvale ölçekleyerek çizer; en çok 1024 px (4. tur: 530 -> ~85 KB)
            mb = min(boy, 1024)
            mm = mk if mb == H else mk.resize((round(W * mb / H), mb), Image.LANCZOS)
            mm.save(os.path.join(out, 'm%d.webp' % boy), 'WEBP', lossless=True, method=6)
    # eski dosyalar (başka boyda) silinir (yenileri yazıldıktan sonra)
    for kok_, _, fs in os.walk(out):
        for f in fs:
            if f.endswith('.webp') and f != 'kart.webp' and not any(f.endswith('%d.webp' % b) for b in BOYLAR): os.remove(os.path.join(kok_, f))
    import zlib
    v = 0
    for kok_, _, fs in sorted(os.walk(out)):
        for f in sorted(fs): v = zlib.crc32(open(os.path.join(kok_, f), 'rb').read(), v)
    ISLENEN.append(kim)
    bildirim[kim] = {'v': '%08x' % v, 'w': W, 'h': H, 'bas': B['bas'], 'goz': B['goz'], 'tepe': B['tepe'], 'kalca': B['kalca'], 'ifade': ifadeler, 'aileler': aileler, 'pozlar': pozlar, 'ayak': B.get('ayak'),
                     'boylar': list(BOYLAR), 'kadraj': B['kadraj'], 'kameraY': B['kameraY'],
                     'kb': {str(b): round(toplam[b] / 1024) for b in BOYLAR}, **({'maske': 1} if maske else {}), 'dik': {str(b): [dik[b][d] for d in DURUMLAR] for b in BOYLAR}}
    print(kim, {b: '%d KB' % (toplam[b] / 1024) for b in BOYLAR}, flush=True)
# _kamera: kadrajı bildirilmemiş (eski) görüntülerin ortak kamerası; değişmez
bildirim['_kamera'] = bildirim.get('_kamera') or {'kameraY': 1.6, 'kadraj': [-0.06, 2.0], 'lens': 65.0, 'uzak': 5.58, 'don': 25}
# aynı anda çalışan başka kisi-son/kiyafet-son süreçlerinin yazdıklarını silmemek için: kilitle, yeniden oku, yalnızca
# bu süreçte işlenenleri güncelle
import fcntl
with open('/tmp/kisi_json.kilit', 'w') as kl_:
    fcntl.flock(kl_, fcntl.LOCK_EX)
    try: guncel = json.load(open(BILDIRIM))
    except Exception: guncel = {}
    for k_ in ISLENEN: guncel[k_] = bildirim[k_]
    guncel['_kamera'] = bildirim['_kamera']
    json.dump(dict(sorted(guncel.items())), open(BILDIRIM + '.tmp', 'w'), separators=(',', ':')); os.replace(BILDIRIM + '.tmp', BILDIRIM)
print('bildirim', BILDIRIM, len(bildirim) - 1)
