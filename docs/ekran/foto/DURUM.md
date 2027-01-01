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

## 3. tur (19 Aralık) — "uncanny valley": yerel yapay zekâ yüz geçişi, kenar ışığı, netlik

**Teşhis (iPhone 15, Playwright `devices['iPhone 15']`, dikey 393×659 @3x ve yatay; `scripts/foto/ekran3.mjs`):**
dikeyde konuşan karakterin tuvali 1472×2048 ve ekranda ~596×831 CSS px, yani cihaz pikseli / görüntü pikseli = 1,22
(görüntü hafifçe büyütülüyor; yatayda 0,66, küçültülüyor). Netlikten çok **yüz** sorunu: Rocketbox baş dokusu ve
OIDN gürültü gidermesi teni mum/plastik gibi düz bırakıyor; gözler cam bilye gibi (ıslaklık ve gerçek parıltı yok),
kaş/kirpik/dudak sınırları yumuşak, saç "kask"; yüz bir video oyunu NPC'si gibi okunuyor. Ayrıca: (1) sağda duran
karakter aynalandığı için giysi yazıları ters ("YTIRUCES"); (2) karakterler arkalarındaki parlak pencere/lambadan hiç
kenar ışığı almıyor, mekâna "yapıştırılmış" görünüyor; (3) WebP kalitesi 80'de ten ayrıntısı siliniyordu.

**Yerel AI yüz geçişi (`scripts/foto/kisi-ai.py`, toplu: `scripts/foto/kisi-ai-hepsi.sh`):** Stable Diffusion 1.5
tabanlı **Realistic Vision V5.1** (SG161222/Realistic_Vision_V5.1_noVAE, lisans **CreativeML OpenRAIL-M**: çıktıların
ticari kullanımı serbest, kullanım kısıtları modelin kötüye kullanımıyla ilgili) + **LCM-LoRA SD1.5**
(latent-consistency/lcm-lora-sdv1-5, **openrail++**) + **sd-vae-ft-mse** (stabilityai, **MIT**). Hugging Face'ten
indirildi, ücretli servis yok. CPU'da bfloat16 (Xeon AMX): baş kesiti (32 cm, ~450 px → 544 px) img2img, güç 0,10,
2 adım, sabit tohum, CFG yok → **~3,2 sn/kesit**; karakter + ışık ailesi başına ~70 sn, hikâye karakteri ~3,6 dk,
avatar (3 ifade) ~1,5 dk; 241 karakter ~12 saat. Güç 0,2–0,4 çok daha "fotoğraf" ama kimliği ve ifadeyi siliyor
(göz kırpma yarım, açık ağız kapanıyor; `deneme` kıyasları) — 0,10 ifadeyi, kırpmayı ve ağız şekillerini koruyor.
**Tutarlılık:** gövde başı bir kez işlenir (B duruşu ve nötr ifade aynı sonucu kullanır); her ifadenin 0 karesi aynı
tohumla işlenip yalnızca ifadenin değiştirdiği yer (geniş, gürültüsü temizlenmiş fark maskesi) alınır, düşük frekanslı
ton farkı değişmeyen bölgeye göre hizalanır; göz kırpma/ağız kareleri işlenmiş 0 karesinin üstüne kurulup küçük bir
kesitte işlenir ve yalnızca değişen bölge alınır — çevresi piksel piksel aynı, kare değişiminde titreme yok.
kisi-son.py `SON_AI` ile pikselleri buradan, fark maskelerini özgün çizimden alır; WebP kalitesi 80 → 88.
Bilinen sınırlar: bazı aksesuarlar (dudak piercingi) kayboluyor, kızıl saç biraz kahveye kayıyor, gövde/eller
(Cycles) yüze göre hâlâ daha "CG".

**Oyunda (src/scene/fotograf/):** mekânın en parlak bölgesinden (plakanın 48×27 örneği) yön, renk ve güç ölçülür;
karakterin ışığa bakan kenarına yumuşak bir **kenar ışığı** (çeyrek çözünürlükte siluet farkı, büyütülerek yumuşar,
'screen', en çok %30) eklenir; hafif **vinyet** (`.fvinyet`); yazılı giysili avatarlar (`YAZILI_AVATAR`: e35 POLICE,
e36/k28 SECURITY) aynalanmaz.

**20 Aralık 05:20 — 241 karakterin hepsi (723 karakter+aile) işlendi**, hata yok; kisi.json sürümleri dosyalarla
uyumlu; `public/foto/kisi` 390 → 343 MB (ifade şeritlerinde gürültü lekeleri artık maskeye girmiyor), en büyük
karakter+aile 705 KB (sınır 850). Gerçek süre ~15 saat (ilk tahmin 12; WebP kodlaması ve tek çekirdekli kısımlar).
Önce/sonra (iPhone 15 emülasyonu, dikey/yatay, yüz yakın kesitleri, 4 karakterin ifade dizileri): `docs/ekran/foto/tur3/`.

**Yeniden çalıştırma** (model ~4,3 GB, scratchpad'deki `tur3/modeller`; yoksa `huggingface_hub.snapshot_download` ile
SG161222/Realistic_Vision_V5.1_noVAE [model_index, scheduler, text_encoder, tokenizer, unet, vae], stabilityai/sd-vae-ft-mse,
latent-consistency/lcm-lora-sdv1-5; venv: torch (CPU) + diffusers + transformers + peft + opencv-python-headless):

    T=/tmp/claude-0/-home-user/1ffa15e7-d686-55cf-8d35-1b676a9ec45f/scratchpad/tur3
    AI_SURE=6600 FOTO=$T/../foto AI_VENV=$T/ai AI_MODEL=$T/modeller scripts/foto/kisi-ai-hepsi.sh >> $T/hepsi.log 2>&1

Bitmiş aileler (`.tamam`) ve karakterler (`.son`) atlanır; `AI_SURE` saniye sonra karakter sınırında, `$FOTO/cizim_ai/DUR`
ile hemen sonraki karakterde güvenle durur. Yeni çizilen bir karakterde önce `cizim_ai/<kimlik>` silinmeli.

## 4. tur (22 Aralık–) — gövde/el/saç yapay zekâ geçişi, göz kırpma, saç rengi, kıyafet seçimi, kapaklar

**Gövde, eller, saç (`scripts/foto/kisi-ai4.py`, kuyruk `scripts/foto/tur4-hepsi.sh`):** 3. turun çıktısı (yüzler
işlenmiş) girdi. Bütün görüntü, karakterin kapladığı alana yerleşen örtüşen 512 px karolarla img2img (aynı model,
güç 0,3, 2 adım, sabit tohum): kumaş gerçek dokuma, kıvrımlar doğal, eller ve saç telleri fotoğraf gibi. Yüz (ifadelerin
değiştirdiği her yer + yüz elipsi) 3. turdaki gibi kalır; gövdedeki değişiklik (fark) her ifade karesine eklenir —
değişmeyen yerde kareler gövdeyle piksel piksel aynı, kisi-son.py maskeleri artık doğrudan piksel farkından (`.tur4`).
Karo sonucu ışık (L, geniş yarıçap) ve renkte (a,b; tende yarım) girdiye hizalanır: sahne ışığı ve logolar değişmez.
Eller 2 kat büyütülmüş kesitte ayrıca işlenir (güç 0,35). Kaybolan küçük keskin ayrıntılar (kolye ucu, düğme, giysi
yazısı) girdiden geri konur.
**Saç:** 2. turun başın üstünde "anten" gibi duran uzun düz uçuşan telleri silinir; saçın akışında (baş çevresi
boyunca, hafif kalkık) ince, yarı saydam teller eklenir (şapka/başörtüsü/kel avatarlar hariç, `TELLI`); saç rengi
3. turun kaydırdığı yerde (ten olmayan, düşük frekans) özgüne çekilir (kızıl kahveye kaymaz).
**Göz kırpma:** özgün çizimde kapalı kapak Rocketbox dokusu yüzünden koyu/lekeli, 3. turda da açık gözün izi
kalıyordu; kapak, ifadenin yeni 0 karesinde göz açıklığı çevresindeki deriyle doldurularak kurulur, özgün kapaktan
yalnızca ince ayrıntı (kirpik çizgisi) eklenir. **Aksesuar:** Eda'nın (k12) dudak halkası özgünden geri konur.
**Kapaklar (`scripts/kapak/kapak-ai.py`, `kapak-ai-hepsi.sh`):** Blender çiziminin bütünü karolarla (0,3), odaktaki
başlar büyütülmüş kesitte (0,25; gözlüklü k22'de 0,12 — gözlük silinmesin); yazılı giysiler (SECURITY) korunur.
Baş konumları `kapak.py KAPAK_BASLAR=<json>` ile çizimsiz çıkarılır. Ayrıca k17 iskelet kökü düzeltildi (kapakta ve
karakter çiziminde k17'li karakterler batıyor, görüntüde yalnızca baş kalıyordu: oyuncu.k17, ilkmaas.sevgi, masa.ezgi,
vapur.sevim yeniden çizildi).

**Saç rengi (kullanıcı notu "saç renkleri tam olmuyor"):** kök neden boyama maskesi: Rocketbox baş dokusunun maskesinde
(maske_bas) başa boyanmış saçın bir kısmı (kâkül, alın, şakak, ense; bazı sarışın avatarlarda saç adaları "deri")
sınıfsızdı; düzenleyicide renk değişince kâkül eski renginde kalıyordu, hikâye karakterlerinin Blender'daki saç
boyamasında da aynı. `scripts/foto/maske-bas-duzelt.py` maskeyi doku uzayında renk + tel dokusu ile düzeltir (60
avatar, `$F/maske_bas/<avatar>.png`, tariflerde kullanılır); oyuncu maskeleri yeniden çizildi (avatar başına ~10 sn).
`scripts/foto/maske_duzelt.py`: kirpikler saç sınıfından çıkarılır (açık saçta gözler parlıyordu), ince gürültü
temizlenir, eklenen teller saç olur. Tarayıcıda (`src/scene/fotograf/boya.js`): maskenin %12'nin altındaki saç
değeri yok sayılır (açık renk seçilince yüz boyanıyordu), koyudan açığa boyarken tel kontrastı yumuşatılır, parlak uçlar
sınırlanır. Maskeler en çok 1024 px (530 → ~85 KB). Hikâye kadrosunda boyalı saçlar (kızıl/bakır, sarı: Gönül Hala,
Gülşen, Defne, Sevim, Ece, Lale, Nermin, Ceren) artık istenen renkte (`esle3d.js boyaliSac`; 7 karakter yeniden çizildi).

**Kıyafet seçimi (kullanıcı notu "kıyafet seçemiyorum"):** Rocketbox oyuncu avatarlarının iskeleti cinsiyet içinde
birebir aynı ve hepsi aynı ölçek/duruş/kamera/ışıkla çizildiği için pikseller hizalı: avatarın başı (yüz, saç, boyun)
başka bir avatarın gövdesiyle görüntü uzayında birleştirilir (`scripts/foto/kiyafet_birlestir.py`, `kiyafet-son.py`;
Blender'da birleştirmeyle — `insan_bl.kiyafet_tak` — karşılaştırıldı, fark yok denecek kadar az). Katmanlar gerçekteki
gibi: giysi boynu örter, saç giysinin üstüne düşer, gövdenin derisi avatarın tenine çekilir. Kıyafetler
(`src/insan/kiyafet3d.js`): kadın günlük k13, ofis k21, spor k12, şık k22, mont k04; erkek günlük e01, ofis e21, spor
e10, şık e25, mont e04. 290 görüntü (`public/foto/kisi/oyuncu.<avatar>_<kıyafet>/`, yalnızca gövde + maske; ifade
şeritleri avatarınki, bildirimde `serit`). Düzenleyicide "Kıyafet" sekmesinde seçilir (profil alanı `kiy3`; eski
kayıtlar avatarın kendi kıyafetiyle açılır); üst/alt giysi rengi seçimi kıyafetin üstüne çalışır.

**23 Aralık — yeni hikâyeler.** firar, aidat, dukkan, kombi, sandik, kedi, canta, ekmek kadroları (73 karakter)
düzeltilmiş saç maskesi ve k17 iskeletiyle Blender'da çizildi, 3. tur yüz geçişinden geçti; 8 kapak (`plan.json`
girdileri) çizildi ve yapay zekâ geçişinden geçti; hikâyeler `RENDER_BEKLEYEN`'den çıkarıldı. Site 800 MB sınırı için
bu karakterler şimdilik WebP kalite 80 (`SON_Q`), kıyafet maskeleri 768 px, kıyafet gövdeleri kalite 84; 4. tur
geçişinden sonra (görüntüler daha küçük) 88'e dönülebilir. kisi-son.py boyut koruması: karakter + aile 820 KB'ı aşarsa
kalite kademeli düşer. Kuyruk (`$S/tur4/sira2.sh`, kaldığı yerden): yeni hikâyeler 4. tur, sonra kalan bütün
karakterler 4. tur.

**24 Aralık — yeni hikâye kapakları yeniden (inceleme: "jenerik iki kişilik portre, kapak önerisine uymuyor").**
Her kapak `docs/YENI_HIKAYELER_RENDER.md`'deki kapak önerisinin mekânında: Poly Haven (CC0) mekân HDRI'ları görünür arka
plan (modern_bathroom, church_stairway, urban_street_03, dresden_station_night, balcony, small_harbor_01,
dry_hay_field, blue_lagoon_night) ve `plan.json` `sahne.nesneler` ile kurulan eşyalar (`kapak.py nesne_ekle`: kutu,
silindir, küre, torus, prosedürel fayans/saman/tahta; Poly Haven modelleri `scripts/kapak/model-indir.py` ile
`$KAPAK_MODEL`'e). Kombi + bakır borular + fayans + kapıdan sızan sıcak ışık (kombi), mermer merdiven + tırabzan + sarı
kedi + yarı yanık lamba (aidat), kırmızı tabelalı tost büfesi + tabure (dukkan), yağmurlu metrobüs peronu + kırmızı
stop lambaları + yerde mandalinalar (canta), mor seçim afişleri + şeffaf sandık + kepçe ve gözleme tepsisi (sandik),
yalı penceresi + perde + pervazda tüy ve beyaz kedi + deniz feneri (kedi), iskele + vapur + simit tezgâhı + tüylü
mikrofon ve ekmek torbası (ekmek), kırmızı römork + saman balyaları (firar). Elde tutulan yeni eşyalar (`ESYA2`):
fener, kepçe, ekmek, çanta, mikrofon, kâğıt torba, tepsi. Karakter giysisi kapakta renklendirilebilir (`renk.ust`,
ör. Ceren'in lacivert iş kıyafeti). `hazirla.mjs MASKE_BAS=` düzeltilmiş saç maskelerini kullanır.
**Saç:** otomatik eşleme saçı tarif edilmiş 20 yeni-hikâye karakterine kel/kazınmış avatar veriyordu (Necdet, Turan,
Rıza, Ferruh, Doruk...): `src/karakter2d/kadro2d.js OZEL` ile saçlı avatarlar (e05, e26, e22, e21, e23, e04, e06,
e25, e28, e37); bu karakterler yeniden çizildi.

**24 Aralık (sonra) — kapaklar oyunun mekân plakalarıyla.** İnceleme: ilkel eşyalar (düz dikdörtgenler, yumurta
mikrofon) ucuz bir sahne dekoru gibiydi. Sekiz kapak artık oyunun kendi fotogerçekçi plakasının (hikâyenin en çok
kullandığı mekân: ev/gece, apartman/gece, sokak, sokak/yağmur, kuzguncuk/şafak, yalı/gece, iskele/şafak, bahçe;
2880×1920 özgün çizim, `$F/p2/plaka`) bir kesitiyle: `kapak.py` plaka kipi (`sahne.plaka`) kamerayı plakanınkiyle aynı
yere/yöne koyar (three (0, 1.6, 3.8), 28 mm), kesiti odak uzaklığı ve optik eksen kaydırmasıyla tam karşılar
(perspektif ve ufuk birebir); karakterler saydam zeminle ve gölge yakalayıcıyla (temas gölgesi) çizilir,
`kapak-plaka.py` plakanın aynı kesitini alan derinliği için bulanıklaştırıp altına koyar, tek derecelendirme; ışık
yönü/rengi plakanın ışığına göre. Eşya yok. Sonra aynı yapay zekâ geçişi (karolar 0,3, odaktaki yüzler 0,25).
Önce/sonra (üst: ilk sade portreler, orta: eşyalı deneme, alt: plakalı): `docs/ekran/foto/tur4/yeni_kapaklar_plaka.webp`.

**24 Aralık — kıyafet: üst ve alt ayrı.** Tek parça kıyafet seçimi (oyuncu.<av>_<kıyafet> görüntüleri, 290 adet,
`kiyafet-son.py`) kaldırıldı; yerine giysi parçası katmanları: `scripts/foto/parca-son.py` her parçayı bir kaynak
avatarın son gövde görüntüsünden boyama maskesiyle keser (üst: üst giysi + kollar/eller, alt: alt giysi + bacaklar, bel
için 4,5 cm yukarı uzatılmış), her avatarın baş+boyun (`h`) ve saç (`s`) katmanını ayrıca çıkarır; oyunda
`src/scene/fotograf/parca.js` sırasıyla alt, baş, üst, saç diye üst üste koyar (cinsiyet içinde iskelet/kamera/ışık aynı,
pikseller hizalı) ve parçanın derisini avatarın tenine çeker; boyama maskesi de birleştirilir, giysi renk değiştirme
(boya.js) parçaların kaynak avatar renklerine göre çalışır. Seçenekler (`src/insan/kiyafet3d.js` PARCA3D): kadın üst
tişört, gömlek, bluz, kazak, kapüşonlu, blazer, ceket, mont, atlet, elbise (elbise altı kaplar); kadın alt kot, kumaş,
haki, etek, şort; erkek üst tişört, polo, gömlek, kazak, kapüşonlu, eşofman, ceket, mont, kot ceket, atlet; erkek alt
kot, kumaş, chino, eşofman, şort. Düzenleyicide "Üst" ve "Alt" sıraları küçük örnek görüntülerle (`_parca/<id>/k.webp`);
"Kendi" avatarın özgün kıyafeti. Profil alanları `ustK`/`altK`; eski `kiy3` kayıtları `KIY_ESKI` ile çevrilir. Boyut:
parçalar 30 × ~0,4 MB + başlar 60 × ~0,2 MB; dist 791 → ~722 MB. Görüntü: `docs/ekran/foto/tur4/ust_alt_kiyafet.webp`,
`ust_alt_sekme.webp`. Bilinen sınır: parça sınırında (bilek, omuz) birkaç piksellik kenar izi kalabiliyor; kaynak avatarın
kol duruşu aynı olduğu için kollar parçanın kaynağından gelir (ten rengi avatara çekilir).

**25 Aralık — 5. tur: belirgin yüz ifadeleri.** Rocketbox'ın ARKit şekil anahtarları telefon boyunda okunmayacak kadar
hafifti. `kisi.py`: (1) şekil değerleri 1'in üstüne taşınır (en çok 2,0; şekiller doğrusal), (2) yeni `KEMIK` tablosu
Rocketbox yüz kemiklerini (ağız köşeleri, yanaklar, iç/orta/dış kaşlar, üst/alt göz kapakları, dudaklar) mm cinsinden
başın eksenlerinde kaydırır. Sonuç: Duchenne gülümsemesi (köşeler yukarı, yanaklar kalkar, alt kapaklar kısılır),
kahkaha, öfke (kaşlar aşağı ve içe, gözler kısık, dudaklar sıkı), üzüntü (kaşların içi yukarı, köşeler aşağı), şaşkınlık
(kaşlar yukarı, gözler açık, çene düşük), endişe, utanç (tek yanlı gülümseme, bakış aşağı). Konuşma ağız durumları
(y/a) ifadenin üstüne eklenir. Gövde değişmez: yalnızca baş kareleri yeniden çizilir, sonra 3. ve 4. tur yapay zekâ
geçişleri (yüz geçişi 0,10: ifadeyi düzleştirmiyor) ve WebP. Kuyruk: `scripts/foto/tur5-ifade.sh <önekler>` (kaldığı
yerden sürer; `$FOTO/tur5/bas`, `sifir` işaretleri; bellek yetmeyip öldürülen geçişi bitti saymaz). Sıra: oyuncu
avatarları (bitti, 60/60; parça ve baş katmanları yeniden), yeni hikâyeler, sonra hepsi. Önce/sonra:
`docs/ekran/foto/tur4/ifade5_avatarlar.webp` (sol: eski, sağ: yeni; nötr, gülümseme, endişe).

**25 Aralık — 6. tur: duruşlar ve mekânlar.** Denetim (iPhone 13, `scripts/foto/ekran6.mjs`, 10 konuşma sahnesi + seçim):
tariflerin ~%65'inde iki kol "serbest" (herkes aynı duruyor), B duruşunda sık sık kollar kavuşmuş; serbest kollar dik ve
simetrik, avuçlar öne dönük, parmaklar yelpaze gibi açık (Rocketbox dinlenme duruşu); cep duruşunda el kemerin üstünde;
bazı mekânlar boş (Kuzguncuk düz duvar, sokak), dokusuz yüzeyler pürüzsüz bilgisayar çizimi gibi; gece dış mekânda
karakterler plakadan parlak. Düzeltmeler:
- `insan_bl.py parmaklar`: kıvrım işaretten serçeye artar, uç boğumlar az; parmaklar orta parmağa doğru toplanır.
  `serbest`: dirsek bükük, avuç uyluğa dönük, iki yan farklı; `cep`: bilek cep ağzında, el kumaşın içinde; yeni `arka`
  (eller arkada).
- `kisi.py CESIT_A/B`: tarifi serbest olan karakterlere kimliğin özetiyle yedi doğal A duruşundan biri (asimetrik serbest,
  tek el cepte, iki el cepte, eller arkada, önde, el kalçada) ve ondan farklı bir B (kavuşmuş, cepler, önde, telefon...).
  Oyuncu avatarları tek ortak duruşta (kıyafet parçaları piksel hizası ister).
- Kuyruk `scripts/foto/tur6-poz.sh <önekler>`: karakter baştan çizilir (gövde A/B + 5. turun ifadeleri), sonra 3./4. tur
  yapay zekâ geçişleri ve WebP; hikâye hikâye.
- Plakalar (`plaka.py`): dokusuz malzemelere ince sıva/boya dokusu (ton dalgalanması, mikro tümsek, pürüz değişimi;
  `duzDoku`), ayardan ek eşya (`ekModel`: Poly Haven CC0 modelleri, `$FOTO/phm`, `scripts/kapak/model-indir.py`).
  19 mekâna eşya eklendi (televizyon dolabı, bitkiler, sehpa ve çay takımı, tavan lambası, bank, saksılar, kasalar,
  fıçılar, kara tahta, yangın tüpü, kitaplık, şamdan...). Bütün plakalar yeniden çiziliyor (`foto/p3`).
- `sahne.js tonUygula`: gece/yağmur dış mekânda (soğuk aile) karakter parlaklığının alt sınırı 0,72 → 0,60, çarpan 0,92.
- Sokak (bütün ruh hâlleri): oyuncak kutu binalar yerine gerçek sokak fotoğrafı: `plaka.py hdriPlaka` mekânın
  geometrisini gizler, Poly Haven'ın 16K HDRI'sı (CC0) kameranın yönünde arka plan olur (göz hizası, ufuk %40, aynı
  kaydırma: karakterlerle perspektif uyumlu). Gündüz/şafak/gergin: `urban_alley_01` (balkonlu, kepenkli dar sokak, park
  etmiş arabalar), gece: `cobblestone_street_night` (arnavut kaldırımı, sokak lambaları, park etmiş arabalar), yağmur:
  `vignaioli_night` (ıslak taş zemin, fenerler) + yağmur damlaları. 16K görüntü belleği için dünya önem haritası kapalı.
  Önce/sonra: `docs/ekran/foto/tur6/mekan_once_sonra_1.webp` (sokak, kafe, apartman).
- 2. parti: fotoğraf arka planlı plakalar bütün mekânlarda (resmi_daire hariç; sokak 1. partide). `scripts/foto/hdri-plaka.py`
  Poly Haven HDRI'larının 8K tonlanmış JPG'sini (CC0; `$FOTO/hdrijpg`) plaka kamerasına (28 mm, ufuk %40, kaydırma) numpy
  ile yansıtır (Blender'sız, ~10 sn/plaka, az bellek); ruh hâlleri doğrusal ışıkta ton/pozlama/doygunlukla (`plaka.json`:
  hdriPlaka, hdriDon, hdriRenk, hdriDoygun, pozEk). Seçimler: kafe comfy_cafe; ev brown_photostudio_04 (gece
  lythwood_lounge); apartman photo_studio_london_hall (gece lythwood_lounge); ofis poly_haven_studio; oda hotel_room;
  kuzguncuk_oda lythwood_room; yalı combination_room; hastane hospital_room_2; okul newman_locker_room; mahzen
  castle_zavelstein_cellar; gazino colorful_studio; gazino_ust music_hall_02; avukat bürosu photo_studio_loft_hall; vapur
  aft_lounge; iskele simons_town_harbour (gece aynı fotoğraf alacakaranlık tonunda); sarıyer sahil point_beach_promenade
  (gece blue_lagoon_night); kuzguncuk palermo_sidewalk (gece vignaioli_night); bahçe killesberg_park; vapur güvertesi
  shark_rock_pier; sarıyer barınak simons_town_harbour; gazino bahçe/bugün golden_bay. Önce/sonra:
  `docs/ekran/foto/tur6/mekan_once_sonra_2.webp`, `_3.webp`.
- 3. parti (inceleme düzeltmeleri): her mekânın bütün ruh hâlleri aynı fotoğraf ve açı (ton farklı; gece iç mekânda sıcak
  ve az doygun lamba ışığı, dış mekânda alacakaranlık); açılar telefonun dikey kırpımında (ortadaki şerit) arkada derinlik
  kalacak biçimde yeniden seçildi (duvara bakan açılar elendi). Değişen fotoğraflar: oda relax_inn_seaview_suite (balkon,
  deniz), kuzguncuk_oda lythwood_lounge, gazino dancing_hall (sahne), avukat bürosu reading_room, ofis poly_haven_studio
  (koridor açısı), hastane hospital_room_2 (koridora açılan kapı), kafe (asma kat), ev (mutfak), sokak bütün ruh hâllerinde
  urban_alley_01. "Ara" mini oyununun noktaları (`src/engine/plaka_yerleri.js`) yeni fotoğraflardaki gerçek eşyalara
  yeniden yerleştirildi (kimlikler aynı); doğrulama ekran görüntüleri `docs/ekran/foto/tur6/ara_noktalari_*.webp`
  (`scripts/foto/ekran6-ara.mjs`). Not: hikâyelerdeki nokta metinleri eski eşyaları anabilir (ör. "Islak zemin levhası").
- Duruş 1. parti: Firar'ın 12 karakteri yeni duruşlar ve 5. turun ifadeleriyle baştan çizildi (3. tur yüz geçişi; 4. tur
  gövde geçişi hız için sonraya bırakıldı, `TUR6_AI4=0`, bekleyenler `$FOTO/tur6/ai4_bekleyen.txt`). Önce/sonra:
  `docs/ekran/foto/tur6/poz_firar.webp` (A ve B duruşları). Tarifi kavuşmuş/önde olan karakterlerde değişiklik ellerde ve
  parmaklarda; tarifi serbest olanlarda duruş çeşitlendi.
- Duruş 2. parti (inceleme: değişim fazla incelikliydi): her karakterde A ve B açıkça farklı (`kisi.py RAHAT/JEST`):
  A ağırlığı bir bacakta rahat duruş, B jest ya da eşyalı duruş (kollar kavuşmuş, elde telefon, eller kalçada...);
  tarifteki jest B olur; "eller önde kavuşmuş" yalnızca istisna; tek elli jestte öteki el de iş görür. Daha güçlü
  kontrapost, karaktere özgü hafif baş eğimi (iki duruşta aynı). Kalçada el artık kalçanın önünde, dirsek dışarıda.
  Aidat'ın karakterleri bu kurallarla: `docs/ekran/foto/tur6/poz_aidat.webp`. Firar bu kurallarla yeniden sırada.
- Duruş 3. parti: Dükkân karakterleri. Kollar kavuşmuş duruş düzeltildi (kollar daha aşağıda, önkollar çapraz açılı,
  üstteki el karşı pazıda, alttaki el koltuk altında); cepte el: bilek cep ağzında, dirsek dışarı-geride, el cebe
  batar (yalnızca bilek/manşet görünür). Önce/sonra: `docs/ekran/foto/tur6/poz_dukkan.webp`.
- Duruş 4. parti: Maslak karakterleri (`docs/ekran/foto/tur6/poz_maslak.webp`).
- Duruş 5. parti: Kurye karakterleri (`docs/ekran/foto/tur6/poz_kurye.webp`).
- Duruş 6. parti: Yalı karakterleri (`docs/ekran/foto/tur6/poz_yali.webp`).
- Duruş 7. parti: Aşk-ı Kombi karakterleri (`docs/ekran/foto/tur6/poz_kombi.webp`).
- Duruş 8. parti: Sandıktan Babam Çıktı karakterleri (`docs/ekran/foto/tur6/poz_sandik.webp`).
- Duruş 9. parti: Kedi Gitti karakterleri (`docs/ekran/foto/tur6/poz_kedi.webp`).
- Duruş 10. parti: Yanlış Çanta karakterleri (`docs/ekran/foto/tur6/poz_canta.webp`).
- Duruş 11. parti: Babaanne / Ekmek karakterleri (`docs/ekran/foto/tur6/poz_ekmek.webp`).
- Duruş 12. parti: Aile Grubu karakterleri (`docs/ekran/foto/tur6/poz_ailegrubu.webp`).
- Duruş 13. parti: Firar (yeni kurallar) karakterleri (`docs/ekran/foto/tur6/poz_firar.webp`).
- Oyuncu avatarları: 6. turun parmakları ve 5. turun düzeltilmiş gülümsemesi (simetrik, hafif açık, üst dişler); hepsi aynı duruşta (kıyafet katmanları hizalı), parça katmanları yeniden üretildi (`docs/ekran/foto/tur6/poz_oyuncu.webp`).
- Duruş düzeltme partisi (inceleme): A'da kollar neredeyse dümdüz sarkan duruşlar (iki el yanda, iki el cepte, tek el
  cepte/öteki yanda, eller arkada) artık bükük: cep+kalça, kalçada el ya da (B'de kalça varsa) kollar kavuşmuş/ayna
  kalça; B'de iki el birden kalçada olmuyor (tek el kalçada, öteki cepte ya da telefonda). Kural `kisi.py kollar_ab`
  son denetimi; etkilenen 94 karakter yeniden çizildi (`docs/ekran/foto/tur6/poz_duzeltme_*.webp`).
- Avatarların ortak duruşu artık rahat: sol el cepte, sağ el kalçada (`kisi.py` oyuncu dalı; `OYUNCU_ESKI_POZ=1` eski duruş); kıyafet parça katmanları bu duruştan yeniden üretildi; karışık üst/alt oyunda denendi (`docs/ekran/foto/tur6/poz_oyuncu2.webp`, `oyuncu2_kiyafet_karisik.webp`). Bilinen, önceden de olan kusur: bazı karışımlarda omuz yanında soluk tarak gibi kalıntı ve manşet kenarında tırtıklı kesik (parça maskesi; ayrıca düzeltilecek).
- Kıyafet parça maskesi temizliği (`parca-son.py`): alt giysi katmanına karışan üst giysi/kol kenarı çizgileri ve gövdeden kopuk parçalar ayıklandı (bel uzatmasıyla üç kez kopyalanıp omuz yanında tarak gibi iz bırakıyordu); katmanlarda siluetten uzak soluk pikseller siliniyor; maskede kol ile el arasındaki sınıfsız manşet şeridi üst katmana katılıyor (tırtıklı kesik yok). Önce/sonra (oyunda karışık üst/alt): `docs/ekran/foto/tur6/parca_temiz_once_sonra.webp`.
- Işık ailesi düzeltmesi: yalı, iskele, sokak ve Sarıyer sahilinin kendi ('_') fotoğrafları gündüz ama mekânlar `_zaman.gece` listesindeydi; karakterler (düzenleyicideki avatar dahil, düzenleyici yalı salonunda) loş mavi 'soguk' ışıkla, aydınlık pencerenin önünde karanlık ve bulanık görünüyordu. Bu dört mekân `_zaman.gun`a alındı (`plaka.json`, `bildirim.js`; test güncellendi). Önce/sonra: `docs/ekran/foto/tur6/editor_isik_iphone.webp`, `editor_isik_masaustu.webp`.
- Cep düzeltmesi (inceleme): cepteki elin dirseği yarı yarıya içeri, bilek biraz aşağıda (önden "elini kalçaya koymuş"
  gibi okunmuyordu); B'de kalça+cep yerine cep+telefon. Cep kullanan 70 karakter yeniden çizildi
  (`docs/ekran/foto/tur6/cep_once_sonra.webp`, `poz_cep_*.webp`).
- Duruş 14. parti: Dönüşüm karakterleri (`docs/ekran/foto/tur6/poz_donusum.webp`).
- Duruş 15. parti: Fal karakterleri (`docs/ekran/foto/tur6/poz_fal.webp`).
- Duruş 16. parti: Ev Arkadaşı karakterleri (`docs/ekran/foto/tur6/poz_evarkadasi.webp`).
- Duruş 17. parti: Masa karakterleri (`docs/ekran/foto/tur6/poz_masa.webp`).
- Duruş 18. parti: Racon karakterleri (`docs/ekran/foto/tur6/poz_racon.webp`).
- Duruş 19. parti: Gece karakterleri (`docs/ekran/foto/tur6/poz_gece.webp`).
- Duruş 20. parti: Oda 214 karakterleri (`docs/ekran/foto/tur6/poz_oda214.webp`).
- Duruş 21. parti: İlk Maaş karakterleri (`docs/ekran/foto/tur6/poz_ilkmaas.webp`).
- Duruş 22. parti: Vapur karakterleri (`docs/ekran/foto/tur6/poz_vapur.webp`).
- Duruş 23. parti: Pencere karakterleri (`docs/ekran/foto/tur6/poz_pencere.webp`).
- Duruş 24. parti: Ekip karakterleri (`docs/ekran/foto/tur6/poz_ekip.webp`).
- Cep/kalça 2. düzeltme ve ceketliler: A'da cep+kalça yerine kalça+rahat el (önden "iki el kalçada" okunuyordu), B'de
  cep+telefon yerine rahat el+telefon; ceket/takım/blazer giyenlerde (katalog3d giysi) kalçadaki el bel hizasında,
  dirsek daha dışarıda (`insan_bl.py CEKET`). Daha önce yayınlanan etkilenen karakterler yeniden çizildi
  (`docs/ekran/foto/tur6/cep3_once_sonra.webp`, `ceket_kalca_once_sonra.webp`, `poz_cep3_*.webp`).
- **Kurulum (kapsayıcı yenilenince):** `ARAC=<araç> FOTO=<ara> scripts/foto/kurulum.sh` Blender 4.5 LTS'yi, npm
  bağımlılıklarını, CPU'lu yapay zekâ venv'ini ve modelleri (Realistic Vision V5.1 noVAE, LCM-LoRA, sd-vae-ft-mse;
  Hugging Face, ücretsiz), HDRI'yı indirir ve tarifleri hazırlar; çizim kuyruğu `scripts/foto/kuyruk.sh <parça listeleri>`
  (setsid/nohup ile kopuk, işaretlerle kaldığı yerden). `tur6-poz.sh` artık boş ara klasörle de çalışır.
- **İnceleme düzeltmeleri (6. kısım):** `kisi.py` `POZ_OZEL` tek tek karakterlere A duruşu verir (firar.gonul, kurye.volkan; k12 ve e27 avatarlı herkes:
  kollar kavuşmuş; "iki el kalçada" okunuyordu); kaptan üniforması (e32) ceketliler listesinde (kalçadaki el bel hizasında).
  `insan_bl.py` gevşek el: `FOTO_GEVSEK` (varsayılan 0.5) serbest eldeki parmak kıvrımını yarıya indirir (pençe gibi
  okunmasın). Bundan önce çizilen CEP3 karakterleri `poz_gevsek_*` parçalarıyla yeniden çiziliyor.
  Kalça+serbest duruşta serbest kol neredeyse düz sarkar (`FOTO_DUZKOL`, dirsek gövdeye yakın).
- **Saç maskesi onarımı:** Rocketbox `maske_bas` saç maskesinde delikler vardı (yüz yanındaki saç, tepe şeritleri); saç
  yeniden boyanınca bu yerler özgün renkte kalıyor, kır saç alttan kahverengi görünüyordu (yapay zekâ geçişi değil, ham
  çizim). `scripts/foto/sac_maske.py` her avatarın maskesini onarır (üst bölgede deri/ten renginde olmayan, saça bağlı
  pikseller; delikler kapanışla dolar) -> `$FOTO/maske/<avatar>_maske_bas.png`; `kisi-hazirla.mjs` varsa onu kullanır.
