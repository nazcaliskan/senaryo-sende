# Oyuncu kıyafeti: üst ve alt ayrı seçilir (4. tur, ikinci sürüm). Rocketbox oyuncu avatarları cinsiyet içinde aynı
# iskelet, ölçek, duruş, kamera ve ışıkla çizildiği için pikselleri hizalıdır: her giysi parçası bir "kaynak" avatarın
# son (yapay zekâ ile işlenmiş) gövde görüntüsünden katman olarak kesilir, her avatarın başı da ayrı bir katman olur;
# oyun bunları üst üste koyar (src/scene/fotograf/parca.js): alt giysi, baş+boyun, üst giysi, saç.
#   python3 scripts/foto/parca-son.py <cizim2> <public/foto/kisi>
# Çıktı: <hedef>/_parca/<cins>_<yer>_<tür>/<aile>/p2048.webp (RGBA katman) ve <hedef>/_parca/<...>/m2048.webp (boyama
# maskesi, 768 px kayıpsız); <hedef>/oyuncu.<avatar>/<aile>/h2048.webp (baş ve boyun), s2048.webp (saç) ve
# <hedef>/oyuncu.<avatar>/hm2048.webp (baş maskesi). Bildirim: kisi.json "_parca".
# Piksel kaynağı: SON_AI4 > SON_AI > cizim2 (kisi-son.py gibi); netlik ve kalite kisi-son.py ile aynı.
import sys, os, json, re, zlib, fcntl
import numpy as np
from PIL import Image, ImageFilter
KAYNAK, HEDEF = sys.argv[1], sys.argv[2]
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import maske_duzelt
BILDIRIM = os.path.join(os.path.dirname(HEDEF.rstrip('/')), 'kisi.json')
AI = [d for d in (os.environ.get('SON_AI4'), os.environ.get('SON_AI')) if d]
Q = int(os.environ.get('PARCA_Q', '86'))
kj = open(os.path.join(KOK, 'src/insan/kiyafet3d.js'), encoding='utf8').read()
PARCA = json.loads(re.search(r'export const PARCA3D = (\{.*?\});\n', kj, re.S).group(1))


def piksel(kim, aile, ad='govde.png'):
    for d in AI:
        p = os.path.join(d, kim, aile)
        if os.path.exists(os.path.join(p, '.tamam')) and os.path.exists(os.path.join(p, ad)): return os.path.join(p, ad)
    return os.path.join(KAYNAK, kim, aile, ad)


def netlik(rgb, alfa):   # kisi-son.py ile aynı
    a = alfa[..., None].astype(np.float32) / 255; x = rgb.astype(np.float32)
    def bul(d, r): return np.asarray(Image.fromarray(np.clip(d, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)
    pa = bul(x * a, 18); aa = bul(np.repeat(a * 255, 3, -1), 18)[..., :1] / 255
    y = x + 0.15 * (x - pa / np.maximum(aa, 1e-3)); t = np.clip(y / 255, 0, 1)
    t = t + 0.06 * (t - 0.5) * (1 - np.abs(2 * t - 1))
    return np.clip(t * 255, 0, 255)


def yum(m, r): return np.asarray(Image.fromarray(np.clip(m * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255


def maske(kim, B):
    m = np.asarray(Image.open(os.path.join(KAYNAK, kim, 'maske.png')).convert('RGB'))
    return maske_duzelt.duzelt(m, np.asarray(Image.open(piksel(kim, 'gun')).convert('RGBA')), B).astype(np.float32) / 255


def agirliklar(M, B, H, W):
    ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0]); gx, gy = B['goz']; ky = B['kalca'][1]
    yy = np.arange(H, dtype=np.float32)[:, None] * np.ones((1, W), np.float32)
    xx = np.ones((H, 1), np.float32) * np.arange(W, dtype=np.float32)[None, :]
    deri = np.clip((M[..., 0] - 0.3) / 0.4, 0, 1); sac = np.clip((M[..., 1] - 0.3) / 0.4, 0, 1)
    b = M[..., 2]; ust = np.clip((b - 0.75) / 0.15, 0, 1); alt = np.clip((b - 0.3) / 0.15, 0, 1) * (1 - ust)
    bacak = np.clip((yy - (ky + 0.05 * ppm)) / (0.03 * ppm), 0, 1) * (np.abs(xx - gx) < 0.17 * ppm)
    govde_deri = deri * np.clip((yy - (gy + 0.16 * ppm)) / (0.03 * ppm), 0, 1)
    return dict(ppm=ppm, gy=gy, yy=yy, deri=deri, sac=sac, ust=ust, alt=alt, bacak=bacak, govde_deri=govde_deri,
                sinifsiz=(M.max(-1) < 0.3).astype(np.float32))


def bagli(m, y0, k=4):
    """m içinde, y0 satırının altındaki (bacaklar) bölgeye bağlı kısım (kaba ölçekte jeodezik genişleme): alt giysiye
    karışan, gövdeden kopuk kol/omuz parçalarını ayıklar."""
    H, W = m.shape; h, w = H // k, W // k
    km = m[:h * k, :w * k].reshape(h, k, w, k).any(axis=(1, 3))
    t = np.zeros_like(km); t[y0 // k:] = km[y0 // k:]
    while True:
        g = t.copy(); g[1:] |= t[:-1]; g[:-1] |= t[1:]; g[:, 1:] |= t[:, :-1]; g[:, :-1] |= t[:, 1:]; g &= km
        if (g == t).all(): break
        t = g
    b = np.zeros((H, W), bool); b[:h * k, :w * k] = np.repeat(np.repeat(t, k, 0), k, 1)
    return (np.asarray(Image.fromarray((b * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * k + 1))) > 0).astype(np.float32)


def temizle(alfa, r=15):
    """Ana siluetten (alfa > yarım) r pikselden uzak kalan soluk başıboş pikselleri siler (katman kenarı kalıntıları)."""
    ana = np.asarray(Image.fromarray(((alfa > 128) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(r))) > 0
    return alfa * ana


def kaydet_katman(rgba, yol):
    im = Image.fromarray(np.clip(rgba + 0.5, 0, 255).astype(np.uint8), 'RGBA'); im.save(yol, 'WEBP', quality=Q, alpha_quality=85, method=6)
    return os.path.getsize(yol)


def kaydet_maske(M, w, yol):
    H, W = M.shape[:2]; mb = 768
    Image.fromarray(np.clip(M * 255 + 0.5, 0, 255).astype(np.uint8)).resize((round(W * mb / H), mb), Image.LANCZOS).save(yol, 'WEBP', lossless=True, method=6)


def surum(kl):
    v = 0
    for kok_, _, fs in sorted(os.walk(kl)):
        for f in sorted(fs): v = zlib.crc32(open(os.path.join(kok_, f), 'rb').read(), v)
    return '%08x' % v


bildirim = json.load(open(BILDIRIM)); parca_bil = {}
aileler = ['sicak', 'soguk', 'gun']
for cins, yerler in PARCA.items():
    for yer, turler in yerler.items():
        for tur, kaynak in turler.items():
            if os.environ.get('PARCA_SADECE') and '%s_%s_%s' % (cins, yer, tur) not in os.environ['PARCA_SADECE'].split(','): continue
            av = kaynak['av']; kim = 'oyuncu.' + av
            B = json.load(open(os.path.join(KAYNAK, kim, 'bilgi.json'))); M = maske(kim, B)
            pid = '%s_%s_%s' % (cins, yer, tur); out = os.path.join(HEDEF, '_parca', pid); os.makedirs(out, exist_ok=True)
            kb = 0
            for aile in aileler:
                G = np.asarray(Image.open(piksel(kim, aile)).convert('RGBA')).astype(np.float32); H, W = G.shape[:2]
                w = agirliklar(M, B, H, W)
                if yer == 'ust':
                    a = np.maximum(w['ust'], np.maximum(w['govde_deri'] * (1 - w['bacak']), w['alt'] * kaynak.get('tam', 0)))
                    if kaynak.get('tam'): a = np.maximum(a, w['bacak'] * w['deri'])
                    # manşet: maskede kol ile el arasında sınıfsız, tırtıklı bir şerit kalıyordu (gömlek manşeti);
                    # hem giysiye hem ele yakın sınıfsız pikseller üst katmana katılır (kesik tırtık bırakmasın)
                    def yak(m, r): return np.asarray(Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(r))).astype(np.float32) / 255
                    a = np.maximum(a, yak(w['ust'], 61) * yak(w['deri'] * (1 - w['bacak']), 61))
                else:
                    # eller (bacak dışındaki deri) alt katmana girmesin: bel uzatmasında kopyalanınca manşette tırtık oluyordu
                    a = np.maximum(w['alt'] * (1 - yum(w['deri'] * (1 - w['bacak']), 2.0)), w['bacak'] * w['deri'])
                    # maskede üst giysinin ve kolların kenar yumuşatması mavi kanalda "alt" aralığından geçiyordu: ince
                    # kenar çizgileri alt katmana karışıp aşağıdaki bel uzatmasıyla üç kez kopyalanınca omuz ve kol
                    # yanında tarak gibi izler ve manşetlerde tırtık bırakıyordu. Yalnız kalın (gerçek) alt giysi kalır.
                    cek = (np.asarray(Image.fromarray(((a > 0.6) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(9))) > 0)
                    a = a * cek * bagli(a > 0.3, int(B['kalca'][1] + 0.1 * w['ppm']))
                    # bel: alt giysi üst giysinin altında ~5 cm yukarı uzatılır (üst giysi kısa kalırsa boşluk olmasın):
                    # katmanın yukarı kaydırılmış kopyaları altına konur (sütun sütun sürükleme çizgi bırakıyordu)
                    adim = max(1, int(0.015 * w['ppm']))
                    for k in (3, 2, 1):
                        sh = k * adim; ak = np.zeros_like(a); ak[:-sh] = a[sh:]; gk = G.copy(); gk[:-sh] = G[sh:]
                        yeni = ak * (1 - a); G[..., :3] = G[..., :3] * (1 - yeni[..., None]) + gk[..., :3] * yeni[..., None]
                        G[..., 3] = np.maximum(G[..., 3], gk[..., 3] * (yeni > 0)); a = np.maximum(a, ak * 0.9)
                a = np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))).astype(np.float32) / 255
                a = yum(a, 1.5)
                K = G.copy(); K[..., :3] = netlik(G[..., :3], G[..., 3]); K[..., 3] = temizle(G[..., 3] * a)
                os.makedirs(os.path.join(out, aile), exist_ok=True)
                kb += kaydet_katman(K, os.path.join(out, aile, 'p2048.webp'))
            Mk = M.copy(); Mk[..., 0] *= (1 if yer == 'ust' else 1); kaydet_maske(Mk, W, os.path.join(out, 'm2048.webp'))
            parca_bil[pid] = {'v': surum(out), 'av': av, 'tam': kaynak.get('tam', 0), 'kb': round(kb / 1024)}
            print(pid, av, '%d KB' % (kb / 1024), flush=True)
# avatarların baş katmanları
for k in ([] if os.environ.get('PARCA_BASSIZ') else sorted(bildirim)):
    if not k.startswith('oyuncu.') or '_' in k: continue
    B = json.load(open(os.path.join(KAYNAK, k, 'bilgi.json'))); M = maske(k, B); out = os.path.join(HEDEF, k); kb = 0
    for aile in aileler:
        G = np.asarray(Image.open(piksel(k, aile)).convert('RGBA')).astype(np.float32); H, W = G.shape[:2]
        w = agirliklar(M, B, H, W)
        bas_bolge = np.clip((w['gy'] + 0.30 * w['ppm'] - w['yy']) / (0.04 * w['ppm']), 0, 1)
        giysi = np.clip((M[..., 2] - 0.3) / 0.4, 0, 1)
        hb = yum(np.clip(np.maximum(w['deri'], w['sinifsiz']) * (1 - giysi) * bas_bolge + w['sac'] * bas_bolge, 0, 1), 0.8)
        sac_bolge = np.clip((w['gy'] + 0.55 * w['ppm'] - w['yy']) / (0.05 * w['ppm']), 0, 1)
        sb = yum(w['sac'] * sac_bolge, 0.8)
        for ad, a in (('h', hb), ('s', sb)):
            K = G.copy(); K[..., :3] = netlik(G[..., :3], G[..., 3]); K[..., 3] = temizle(G[..., 3] * a, 21 if ad == 's' else 15)
            kb += kaydet_katman(K, os.path.join(out, aile, '%s2048.webp' % ad))
    kaydet_maske(M, W, os.path.join(out, 'hm2048.webp'))
    v = 0
    for aile in aileler:
        for ad in ('h', 's'): v = zlib.crc32(open(os.path.join(out, aile, '%s2048.webp' % ad), 'rb').read(), v)
    v = zlib.crc32(open(os.path.join(out, 'hm2048.webp'), 'rb').read(), v)
    parca_bil['bas:' + k] = {'v': '%08x' % v, 'kb': round(kb / 1024)}
    print('baş', k, '%d KB' % (kb / 1024), flush=True)
with open('/tmp/kisi_json.kilit', 'w') as kl_:
    fcntl.flock(kl_, fcntl.LOCK_EX)
    guncel = json.load(open(BILDIRIM)); guncel['_parca'] = {**guncel.get('_parca', {}), **parca_bil}
    json.dump(dict(sorted(guncel.items())), open(BILDIRIM + '.tmp', 'w'), separators=(',', ':')); os.replace(BILDIRIM + '.tmp', BILDIRIM)
print('parça bildirimi', len(parca_bil))
# düzenleyici için küçük örnek görüntüler (<parça>/k.webp, 96×120): üst giyside gövde, altta bacaklar
for pid in sorted(k for k in parca_bil if not k.startswith('bas:')):
    yer = pid.split('_')[1]; kim = 'oyuncu.' + parca_bil[pid]['av']
    B = json.load(open(os.path.join(KAYNAK, kim, 'bilgi.json'))); ppm = B['h'] / (B['kadraj'][1] - B['kadraj'][0]); gx, gy = B['goz']
    im = Image.open(os.path.join(HEDEF, '_parca', pid, 'gun', 'p2048.webp')).convert('RGBA')
    y0 = gy + (0.12 if yer == 'ust' else 0.62) * ppm; hh = (0.62 if yer == 'ust' else 0.75) * ppm
    if parca_bil[pid].get('tam'): y0, hh = gy + 0.12 * ppm, 1.2 * ppm
    ww = hh * 0.8; kut = im.crop((int(gx - ww / 2), int(y0), int(gx + ww / 2), int(min(B['h'], y0 + hh))))
    if yer == 'alt':   # eller ve bel dikişi örnekte görünmesin: yalnız bacakların ortası
        dar = int(0.30 * ppm); x0 = (kut.width - dar) // 2; ic = kut.crop((x0, int(0.05 * ppm), x0 + dar, kut.height))
        kut = Image.new('RGBA', kut.size, (0, 0, 0, 0)); kut.alpha_composite(ic, (x0, int(0.05 * ppm)))
    zem = Image.new('RGBA', kut.size, (58, 56, 62, 255)); zem.alpha_composite(kut)
    zem.convert('RGB').resize((96, 120), Image.LANCZOS).save(os.path.join(HEDEF, '_parca', pid, 'k.webp'), 'WEBP', quality=72)
print('örnekler tamam')
