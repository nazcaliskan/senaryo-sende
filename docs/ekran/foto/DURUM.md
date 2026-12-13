# Fotogerçekçi görüntü — durum

**Kilometre taşı 1b: tamam** (ekranlar: `docs/ekran/foto/m1b/`; ilk sürüm `m1/`). M1 incelemesindeki düzeltmeler:
giysiler beyaz/renkli ve kıvrımlı (AgX pozlaması, kumaşta pürüzlülük değişimi); **üç ışık ailesi** (sicak: akşam iç
mekân, soguk: gece/yağmur dış mekân, gun: gün ışığı + hastane) tek çizimden Cycles ışık gruplarıyla, her biri kenar
ışığıyla — oyun plakanın ailesini seçer; **3/4 dönük, kontrapostlu, iki duruşlu** karakterler (A: kendi duruşu, B: ikinci
duruş, sahneden sahneye değişir; glTF'nin dörtlü dönüş kipi yüzünden önceki görüntüler tam cepheydi, düzeltildi); deri
daha az pembe/turuncu, küçük alt yüzey saçılımı, gözenek kabartması; gözlerde parıltı ışığı; baştaki "sheen" hatası
(saçı gri miğfer gibi gösteriyordu) giderildi; **tam boy** karakterler, ayakta temas gölgesi, ortak film greni; telefonda
karakterler küçüldü, göz hizası kamera (1,6 m) ile mekân daha çok görünüyor.

**Kilometre taşı 2: sürüyor.** Gündelik Hayat karakterlerinin hepsi (79) ve 60 oyuncu avatarı bitti (`public/foto/kisi`).
M1b incelemesi ikinci tur: oyundaki ton artık açık (beyazlar beyaz kalır, plakanın rengi hafif yansır), ayak altında temas
gölgesi + ortam kapatması, yatay ekranda ayaklar altyazı karartmasının üstünde; göz kapağı kızarıklığı kırpılır ve gövde
ağlarına çizimde 1 düzey alt bölme (bu ikisi kalan karakterlere uygulanıyor; bitmiş Gündelik karakterler zaman kalırsa
yeniden çizilecek). Şimdi 120 plaka çiziliyor (~7 dk/plaka, tahmini ~14 saat), ardından kalan 102 karakter (~6 saat).

**Yeniden başlatma (tek komut, bitmiş olanlar atlanır; ara klasör scratchpad'deki foto/):**

    FOTO=/tmp/claude-0/-home-user/1ffa15e7-d686-55cf-8d35-1b676a9ec45f/scratchpad/foto nohup scripts/foto/hepsi.sh > $FOTO/hepsi.log 2>&1 &

(Ara klasör silinmişse `node scripts/foto/kisi-hazirla.mjs $FOTO` ve `node scripts/foto/plaka-cek.mjs $FOTO` önce kendiliğinden
çalışır; HDRI ve Poly Haven dokuları yeniden indirilir.) Bitenler hemen `public/foto/` altına WebP olarak yazılır.

Bilinen zayıflıklar: saç kartları yer yer hâlâ katmanlı/sert (Rocketbox saç geometrisi; ayrı tel kartı eklenmedi), yüz
çözünürlüğü tam boy kadrajda ~170 px, mekân geometrisi bazı yerlerde sade (Kuzguncuk cephesi), alan derinliği yumuşatıyor.

**17:30 — kadraj düzeltmesi.** Plaka kamerasının dikey kaydırmasının işareti terstim: ufuk karenin üstten %34'ü yerine
%66'sında kalıyordu (tavan geniş, zemin dar). Düzeltildi (ufuk artık üstten %40); kalan plakalar doğru çiziliyor. Önceden
çizilen 66 plakanın bildirimdeki ufku düzeltildi ve oyunda bunlar biraz yakınlaştırılıp alta yaslanıyor (tavan daralır);
karakterler ekran kadrajına göre (baş %20, ayak %86) yerleşiyor. Zaman kalırsa eski 66 plaka doğru kamerayla yeniden
çizilecek (`scripts/foto/plaka-hepsi.sh` bitmiş plakaları atladığından önce PNG'leri kenara almak gerekir).

**13 Aralık 06:50 — bütün karakterler bitti.** Hikâyelerdeki 181 karakterin ve 60 oyuncu avatarının hepsi çizildi
(`public/foto/kisi`, ~393 MB; karakter + ışık ailesi başına telefon boyunda ≤ 600 KB). Şimdi sırayla: (1) ters ufuklu
eski ~69 plaka doğru kamerayla yeniden çiziliyor (~6 dk/plaka, ~7 saat) — Sarıyer barınağı ve iskele plakaları yeni
teknelerle (eğik camlı dümen evi, çerçeveli camlar, kapı, çatı korkuluğu/anten/projektör, gövdede tahta kaplama derzleri
ve pas izleri) ve barınaktaki ağ yığınları yumru yerine kıvrımlı, katmanlı örtü olarak; (2) göz kapağı kısıtı ve alt
bölmeden önce çizilmiş ilk 32 karakter (kurye, maslak, dönüşüm'ün bir kısmı) yeniden çiziliyor (~2 saat).
Kuyruk: `$FOTO/sonra.sh` → `$FOTO/sonra2.sh` (günlükler `$FOTO/sonra.log`, `$FOTO/sonra2.log`; `$FOTO/DUR` dosyası
ikinci aşamayı güvenle durdurur).

**13 Aralık 18:00 — kilometre taşı 2 ve 3 tamam (çizimler durduruldu).** Bütün plakalar doğru kamerayla (tavan ≤ ~%20)
yeniden çizildi; bozuk `oda/gergin` da yenilendi. İlk 32 karakterden 24'ü (kurye ve maslak) göz kapağı kısıtı + alt
bölmeyle yeniden çizildi; dönüşüm'ün 8 karakteri (baran, hayriye, necati, gulsen, haldun, tuncay, tulay, ipek) eski
sürümde kaldı (`$FOTO/sonra2.sh` kaldığı yerden sürdürür; önce `$FOTO/DUR` silinmeli). Oyunda: iç mekânda gece/yağmur
artık karaktere mavi ton vermiyor (sıcak giysi ve ten griye çekiliyordu), sıçrayan ışık plakanın doygun tonuyla, hafif
doygunluk artışı. Oyuncu düzenleyicisi fotogerçekçi biçimde çalışıyor (`son/duzenleyici_telefon.webp`). Kapaklar yeniden
çizilmedi (zaman). Son önce/sonra ekranları: `docs/ekran/foto/son/`.
