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

## 2. tur (16 Aralık) — renk, sinematik kadraj, saç, duruş, kapaklar

**Kök neden (soluk ten, gri/zeytin siyahlar):** (1) karakter çizimleri ~1,5–2 durak fazla pozlanmıştı (yanak 251/255,
beyaz gömlekten parlak) ve AgX parlakları beyaza doğru soldurdu; (2) kumaşta beyaz renkli, güçlü (0,5) "sheen" koyu
kumaşın üstüne gri/bej bir tül seriyordu (siyah takım 100/88/70 çıkıyordu); (3) oyunda karakterin üstüne plakanın
renginden 'screen' ile %6 ekleniyordu (siyahları açar) ve CSS doygunluk filtresi. Düzeltme: Khronos PBR Neutral görünüm
dönüşümü (temel renkleri olduğu gibi korur), pozlama −1,45, sheen 0,15 ve kumaşın kendi renginde, deri doygunluğu
0,95; oyunda 'screen' kaldırıldı, ton çarpanı daha açık. Siyah takım artık ~30/25/18, ten sıcak buğday.
**Ten çeşitliliği:** hikâye karakterinin 2D teni (Türkiye yelpazesi) avatarın dokusuna yarı yarıya yaklaştırılır
(açığa doğru neredeyse hiç; buğday/zeytin için hafif sıcak) — `kisi-hazirla.mjs tenCarpan`, kapaklarda da aynı.

**Sinematik kadraj:** karakterler artık uyluk ortasından başın üstüne (0,5–1,96 m) 1400 piksel/metre çiziliyor (yüz ~300
px; 1472×2048). Oyunda konuşan orta-yakın planda (bel üstü, ekran yüksekliğinin ~%86'sı px/m), dinleyenler yanlarda
geniş planda, karanlık ve hafif bulanık (alan derinliği); geçişler 0,8 sn yumuşak kamera hareketi. Göz hizası her zaman
plakanın ufkunda (fiziksel olarak doğru: yaklaşan kişi yalnızca büyür). Eski (tam boy) görüntüler de aynı düzende
çalışır (kişi başına `kadraj`/`boylar` bildirimde). Tek boy (2048) WebP, karakter+aile başına ~580 KB.
**Saç:** kartlarda tel tel renk/kabartma gürültüsü, katmanlar arası ortam kapatması (kökler koyu), uçlarda tel tel alfa.
**Duruş:** anahtar ışık 60°'ye (yüzde daha çok hacim); gençlerin bir kısmında ikinci duruş elde telefon (yeni nesne).
**Galeri:** düzenleyicide avatar kartları küçük `kart.webp` (180×240) — 30 tane 2048'lik gövde çözülmüyor.
**Kapaklar:** `scripts/kapak/kapak.py` artık `insan_bl.py` malzemelerini (yeni deri/saç/kumaş) ve AgX Punchy kullanıyor;
15 kapak × 2 yön yeniden çiziliyor (`$K=scratchpad/kapak`, günlük `$K/hepsi_tur2.log`).

**Çizim kuyruğu (yeniden başlatma; bitenler atlanır):**

    F=/tmp/claude-0/-home-user/1ffa15e7-d686-55cf-8d35-1b676a9ec45f/scratchpad/foto
    FOTO=$F BLENDER=/usr/local/bin/blender nohup scripts/foto/kisi-hepsi2.sh > $F/hepsi2.log 2>&1 &

Sıra: Gündelik Hayat → diğer hikâyeler → oyuncu avatarları. ~5,5 dk/karakter (avatar ~2,5 dk); toplam ~20 saat.
Çizimler `$F/cizim2`, günlükler `$F/log2`; `$F/DUR2` dosyası güvenle durdurur. Her karakter bitince WebP'si
`public/foto/kisi`'ye yazılır (eskiler silinir) — oyun karışık durumda da çalışır.

**16 Aralık 14:30 —** 15 kapak (dikey + geniş) yeni malzemelerle yeniden çizildi (`public/kapak`). Kurye'nin ilk
karakterleri yeni biçimde oyunda (önce/sonra: konuşan yakın planda, ten sıcak, kahverengi ceket kahverengi). Düzenleyicide
"Yüze yaklaş" artık fotogerçekçi biçimde de çalışıyor (baş ve omuzlar). Gün ışığı ailesi biraz kısıldı (yüzler beyaza
kaçıyordu; kurye.anne ve kurye.cemo bu yüzden kuyruğun sonunda yeniden çizilecek).
**Plakalar:** alan derinliği f/1,6 → f/3,2 (odak 3 m). Karakterler bitince `$F/sira3.sh` bütün plakaları en çok
kullanılandan başlayarak yeniden çizer (`$F/p2`, günlük `$F/plaka2.log`; ~6 dk/plaka). Zaman yetmezse kalanlar eski
(daha bulanık) plakalarla kalır — tutarsızlık yok, yalnızca netlik farkı.

**16 Aralık 20:15 —** 60 karakter yeni biçimde bitti (kurye, maslak, dönüşüm'ün 11'i — eski kalan 8'i dahil —,
evarkadaşı, ailegrubu, ilkmaas'ın bir kısmı). Hız ~6 dk/karakter. Önce/sonra ekranları: `docs/ekran/foto/tur2/`.
Tahmin: Gündelik ~22:00, oyuncu avatarları ~01:00, diğer hikâyeler ~11:30 (17 Aralık), sonra plakalar.

**16 Aralık 20:45 — saç (2b, inceleme notu: kadınlarda tepe "kask/bere" gibi).** `insan_bl.py`: (1) her saç kartının
kenarından 2 cm içeriye kadar (alın çizgisi ve tepe silueti dahil; `sac_kenar_yaz` köşe özniteliği) ve kameraya yan
bakan yüzeylerde alfa ince bir tel gürültüsüyle eşiklenir — kenarlar lif lif, düz kabuk silueti kırılır; (2) tepede
(yukarı bakan normal) parlama azaltıldı; (3) başın üst 9 cm'sinden 70 kısa uçuşan tel (Cycles saç eğrisi, saçın
ortalama renginde). maslak.eda ve maslak.pinar'da denendi (`$F/../test/sac_cmp.jpg`): belirgin biçimde daha iyi; çizim
süresi aynı. 20:40'tan sonra çizilen her karakterde açık (`FOTO_SAC2=0` kapatır). Daha önce bitmiş 26 kadın karakter
(`$F/sac_yeniden.txt`) bütün karakterler bittikten sonra yeniden çizilir, ardından 15 kapak yeni saçla, sonra plakalar
(`$F/sira3.sh`). Bilinen sınır: Rocketbox saç kartlarının biçimi değişmiyor; tepe hâlâ düzgün bir kubbe.
