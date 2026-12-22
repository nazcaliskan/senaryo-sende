# Dizi gibi akış — durum (22 Aralık 2026)

Bildirim: "Daha akıcı hikâyeler olması lazım. Bunlar çok konuşuyor, basıyorsun. Ortamda daha fazla gezilsin, devam
aksın, dizi gibi. Sen aralarda bir şey diyebil."

## Teşhis
- Otomatik akış zaten açıktı (dokunmadan oynanıyordu); zorunlu dokunuş yalnızca kararlardı. Oyuncu **sabırsızlıktan**
  dokunuyordu: satır 3 cümle, tek parça, ekranda sabit kadraj; okuyup bitirince 1-2 sn boş bekleme.
- Seslendirilmiş 1. bölümlerde ElevenLabs okuması altyazı okumasından ~1,5 kat yavaş (yalı 1: 62 satırda ses 273 sn,
  okuma 171 sn) + her satırın sonunda ~0,35 sn sessizlik + 0,6 sn bekleme: yalı 1. bölüm ~34 dk.
- Kamera: 40 sn'lik çok yavaş Ken Burns, konuşana %2,5 itme; mekâna girişte de aynı kare. "Gezinme" yoktu.

## Yapılanlar
- **Altyazı parçaları** (`src/engine/altyazi.js`): uzun satır ekranda en çok ~2 satırlık parçalar hâlinde akar; satırın
  süresi parçalara bölünür; ses çalıyorsa parça sesin ilerleyişini izler. Normal hız biraz çevik (0,27 → 0,25 sn/kelime).
- **Yönetmen** (`src/engine/yonetmen.js` + `src/scene/fotograf/sahne.js`): her satıra çekim — konuşan yakın/orta plan,
  anlatıcı birini adıyla anınca tepki çekimi, betimde ve art arda anlatıda **ara plan** (geniş plaka karakterlerin üstünde
  belirir, kamera mekânda yavaşça kayar), konuşan değişince çoğu kez **sert kesme** (plaka yakınlaşıp yana kayar: başka
  açı). Mekâna girişte **kuruluş planı**: dikey ekranda 1920 px'lik yatay plaka boyunca ~2,8 sn kayma (yatay ekranda geri
  çekilen kamera), ilk cümle zaman bildiriyorsa alt yazı ("SAAT DÖRT YİRMİ"); ilk altyazı planın son çeyreğinde gelir,
  dokunuş planı geçer. Bölüm başına 3-5 mekân değişimi = 3-5 kuruluş planı.
- **Araya girme** (`src/engine/tepki.js`, `src/ui/tepki.js`): karakter satırlarında ~5 satırda bir, 4,2 sn'lik 3 kısa tepki
  çipi (sıcak / nötr / soğuk: "Hahaha!", "Sakin ol.", "(göz devir)"). Akış durmaz; dokunulmazsa söner. Seçilince "Sen …"
  balonu, konuşanın yüz ifadesi değişir; aynı karaktere iki aynı yönlü tepki ilişkiyi ±1 oynatır (bölümde karakter başına
  bir kez). Yazar düğüme elle de koyabilir (`tepki:`; örnek: yalı 1, `b1j`, Kenan'a "Islanmışsın ama." → "Yağmur yağıyor. Ne
  yapayım?"). Kayıt biçimi değişmedi (yalnızca güven değerleri).
- **Seslendirme** (`src/audio/anlatici.js`): iPhone'da (<audio>) 1,25x, perde korunur; dosya sonundaki sessizlik beklenmez.
  Masaüstü (Web Audio) 1x kalır (hızlanınca perde yükselir).
- **Ayarlar**: "Akıcı anlatım" (kapalıyken eski davranış) ve "Araya girme" anahtarları.
- **Denenip bırakılan:** metni kendiliğinden kısaltmak (salt betim cümlelerini atmak). ~%2-3 kısaltıyor ama gizem
  hikâyelerinde ipucu taşıyan cümleleri de götürüyordu ("Tanık: Hayri Kaya.", "Sol üst köşede … aynı ince çizgi.") ve
  bağlamsız cümle bırakıyordu. Metin yazıldığı gibi kalıyor.

## Dokunuş sayıları
Zorunlu dokunuş (otomatik akış açık) önce de sonra da yalnızca kararlar: 1. bölümde 9-10, 2. bölümde 5-9.

**Sabırsız izleyici modeli** (`scripts/akis/dokunus.mjs`; bütün bölüm, ilk seçenek yolu; hesap): hızlı okur (0,3 sn + 0,2 sn/kelime) bir
altyazıyı bitirdikten sonra ekran 1 sn içinde ilerlemezse dokunur.

| Bölüm | Ses | Süre önce → sonra | Sabırsız dokunuş önce → sonra | Araya girme fırsatı |
|---|---|---|---|---|
| Yalı 2 | yok | 15,0 → 13,8 dk | 174 → 27 | 11 |
| Kurye 2 | yok | 10,5 → 9,7 dk | 104 → 7 | 7 |
| Maslak 2 | yok | 11,1 → 10,3 dk | 103 → 6 | 3 |
| Firar 2 | yok | 15,6 → 14,5 dk | 146 → 8 | 19 |
| Kombi 2 | yok | 6,6 → 6,1 dk | 52 → 3 | 5 |
| Fal 2 | yok | 13,3 → 12,3 dk | 133 → 10 | 12 |
| Yalı 1 | ElevenLabs | 33,9 → 25,3 dk | 243 → 226 | 19 |
| Kurye 1 | ElevenLabs | 23,6 → 17,6 dk | 156 → 141 | 9 |
| Maslak 1 | ElevenLabs | 16,6 → 12,5 dk | 117 → 100 | 7 |
| Aile Grubu 1 | ElevenLabs | 27,9 → 19,5 dk | 340 → 145 | 11 |
| Pencere 1 | ElevenLabs | 36,4 → 25,9 dk | 403 → 271 | 18 |

**Gerçek tarayıcıda** (`scripts/akis/sabirsiz.mjs`; iPhone 15 emülasyonu, Playwright; aynı sabırsız okur botu altyazının ilk harfinden itibaren okur,
okuyup bitirdikten 1 sn sonra ekran değişmemişse dokunur; seçimlerde ilk seçenek; 4'er dakika):

| Bölüm | Önce | Sonra |
|---|---|---|
| Kurye 2 (sessiz) | 28 dokunuş (7/dk), 37 altyazı ekranı | **0 dokunuş**, 93 altyazı ekranı (aynı okuma hızı: 183 → 181 kelime/dk) |
| Kurye 1 (ElevenLabs) | 41 dokunuş (10,2/dk) | **22 dokunuş (5,5/dk)** |

## Ekranlar (iPhone 15 emülasyonu)
- `once_yali_telefon.webp` / `sonra_yali_telefon.webp`: yalı 1 — önce sabit kadraj; sonra kuruluş planı, karşı çekim
  kesmesi, araya girme çipleri ve seçim, ara plan (karakterler kadraj dışında, kamera salonda), büyük karar.
- `once_kurye2_telefon.webp` / `sonra_kurye2_telefon.webp`: kurye 2 — kuruluş planı + "SAAT DÖRT YİRMİ", parça altyazı.
- `sonra_yali_yatay.webp`: yatay ekran (kuruluş çözülmesi, kesme, araya girme, ara plan).

## Kalan zayıflıklar
- Seslendirilmiş 1. bölümler hâlâ sesin hızında akıyor (hızlı okur için yavaş). ElevenLabs yeniden üretilirken daha
  kısa/çevik okuma ve satır sonu sessizliği olmadan üretmek en büyük kazanç olur.
- Ara plan ve kuruluş için mekân başına tek bir geniş plaka var; başka açıdan çizilmiş plakalar (aynı mekânın ikinci
  kamerası) kesmeleri gerçek açı değişimine çevirir (render hattı).
- Anlatıcı karakteri hitapla anınca tepki çekimi yalnızca anahtarı rol olan karakterlerde (anne → "annen") oluyor; "babaannen"
  diye anılan Müzeyyen Hanım gibi adlı karakterlerde olmuyor (kadroda hitap alanı yok).
