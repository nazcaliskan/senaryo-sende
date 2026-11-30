# Senaryo Sende · Claude Code promptları

Sırayla kullan; her prompt bir öncekinin bittiğini varsayar. Başlamadan önce boş bir GitHub deposu aç ve şu dört dosyayı içine koy:
`index.html` (oyunun şu anki hali), `bolum2.js`, `SEZON1_YALIDAKI_SIR.md`, bu dosya.

Her promptun sonunda Claude Code'dan şunu iste: "Bitince ne yaptığını, neyi test ettiğini ve neyin eksik kaldığını yaz."

---

## 1. Projeyi kur ve mevcut oyunu böl

```
Bu depoda tek dosyalık bir oyun var: index.html. Three.js ile çalışan, seçimlere dayalı
etkileşimli bir hikâye oyunu. Bunu davranışını değiştirmeden düzgün bir projeye çevir:

- Vite + three (npm paketi) kullan. TypeScript şart değil, düz JavaScript modülleri yeter.
- src/engine/ : diyalog motoru (düğümler, bayraklar, kararlar, kayıt), ekran geçişleri
- src/scene/  : three.js sahnesi, ışık, mekânlar (her mekân ayrı dosya), karakter üretimi
- src/avatar/ : profil verisi, yüz dokusu, avatar yaratma ekranı
- src/stories/: her hikâye ayrı dosya; şu an index.html içindeki WORLDS dizisi
- src/ui/     : menü, koleksiyon, kurallar, bölüm sonu ekranı
- Hikâye metinlerine dokunma; yalnızca taşı.
- localStorage anahtarlarını aynı bırak (senaryo_profil, senaryo_sonlar, senaryo_kayit, senaryo_kural).

Bitince `npm run build` çalışsın ve dist/ klasörü tek başına açılabilsin. Altı hikâyenin
her birinde bütün düğümlerin bir sona ulaştığını doğrulayan bir test yaz (npm test).
```

## 2. Sezon ve bölüm sistemi

```
SEZON1_YALIDAKI_SIR.md dosyasını oku. Oyuna sezon/bölüm yapısı ekle:

- Bir hikâye artık şu şekilde olabilir: { id, ad, tur, sezonlar: [{ bolumler: [{ ad, start, nodes }] }] }.
  Tek bölümlük kısa hikâyeler eskisi gibi çalışmaya devam etsin.
- Güven ölçeri ekle: kararlar `guven: { kenan: -1, hatice: +1 }` verebilsin. Değerler 0-5 arasında
  tutulsun, kayda girsin. Koşullarda kullanılabilsin: 'selim>=3', 'hatice<2'.
- Kayıt artık hikâye + bölüm + düğüm + bayraklar + güven değerlerini tutsun.
- `son: true` olan düğümde bölüm biter: "Bu bölümde" başlığıyla oyuncunun verdiği kararların
  listesi (karar metni + çıkan not), altında `gelecek` alanındaki tek cümle ve "Sonraki bölüm" düğmesi.
- Yeni bölüm açılırken "Önceki bölümde" ekranı: son bölümde verilen 3 kararın özeti.
- Menüde hikâye kartına dokununca bölüm listesi açılsın: oynanan, sıradaki, kilitli.
- Ayarlara "günde bir bölüm" seçeneği koy (varsayılan kapalı): açıksa sonraki bölüm ertesi gün açılır.

Testleri güncelle: her bölümde her karar dizisi `son: true` düğümüne ya da bir sona ulaşmalı.
```

## 3. Bölüm 2'yi ekle

```
bolum2.js dosyasını Yalıdaki Sır'ın 2. bölümü olarak ekle. Dosyanın başındaki açıklamayı oku.

- 1. bölümü sezon planına göre düzenle: mahzende sandık açılıp ikinci mektup okunduğunda ve
  Kenan merdivende belirdiğinde bölüm bitsin (`son: true`). Şu anki beş sonu kaldırma;
  10. bölümde kullanılacak, src/stories/yali/sonlar.js içine taşı.
  Demir kapı seçeneği kalsın ama artık bir bayrak (`demir_kapi`) koysun ve sandığa dönsün.
- Yeni mekân: 'hastane' (gece yoğun bakım koridoru: uzun koridor, floresan ışık, bekleme sandalyeleri,
  hemşire bankosu, otomatik kapı, pencere). Şafak sahnesinde ışık soğuk maviden sıcak sarıya dönsün.
- Yeni karakterler: nevzat, doktor (bolum2.js içindeki cast).
- `kagit_sende / kagit_haticede / kagit_kul` ve `duydu_sen / duydu_hatice / duydu_kenan` bayraklarını
  kayda yaz; sonraki bölümler kullanacak.

Bölüm 1'den 2'ye geçişi, üç karar düğümünün bütün birleşimlerini (3 x 3 x 3 x 2) otomatik testle doğrula.
```

## 4. Gerçekçi avatar

```
Avatar şu an küre ve silindirlerden yapılmış stilize bir figür. Bunu gerçek bir insan modeline çevir:

- Lisansı ticari kullanıma uygun (tercihen CC0) insan modeli kullan. Önce seçenekleri araştır,
  bana lisanslarıyla birlikte 2-3 aday sun, ben seçeyim. Kaynağı ve lisansı ASSETS.md dosyasına yaz.
- Model GLB olsun, public/models/ altında dursun, GLTFLoader ile yüklensin.
- Yüz şekli morph target'larla ayarlansın: yüz genişliği, çene, burun, göz aralığı, dudak dolgunluğu.
- Ten, göz rengi, kaş, kirpik, eyeliner, far, ruj, allık: yüz dokusunun üstüne katman olarak çizilsin
  (mevcut faceTex fikri korunabilir ama modelin UV haritasına göre).
- Saç: en az 6 hazır saç modeli, renk seçimiyle.
- Avatar yaratma ekranında model büyük görünsün, parmakla döndürülebilsin, yüze yakınlaşma düğmesi olsun.
- Aynı model sistemini hikâyedeki diğer karakterler için de kullan; her karakterin yüzü farklı olsun.
- Karakterler konuşurken basit dudak hareketi ve göz kırpma; beklerken nefes alma animasyonu.
- Telefonlarda 30 fps altına düşerse daha hafif bir modele geçen bir kalite ayarı ekle.
```

## 5. Gerçekçi mekânlar

```
Mekânlar şu an kutu ve silindirlerden yapılmış. Bunları gerçekçi hale getir:

- Lisansı uygun (tercihen CC0) hazır modeller ve dokular kullan; kaynak ve lisansları ASSETS.md'ye ekle.
- MeshStandardMaterial ve PBR dokular; ortam ışığı için HDRI; yumuşak gölgeler.
- Hafif post-processing: bloom (lambalar, mum), hafif vinyet, renk düzeltme. Mekânın ruh haline göre değişsin.
- Öncelik sırası: yalı salonu, iskele (gece), mahzen, bahçe (sabah), hastane koridoru.
  Sonra: sokak, gazino, genç odası.
- Dış mekânlarda gökyüzü, su yansıması ve uzakta karşı kıyı ışıkları.
- Kamera: konuşana yumuşak dönüş, karar anlarında hafif yaklaşma, mekân değişiminde kararma.
- Her mekân ayrı dosyada kalsın ve geç yüklensin (lazy load); açılış ekranı 3 saniyeyi geçmesin.
```

## 6. Ses

```
Oyuna ses ekle. Bütün sesler lisansı uygun (tercihen CC0) olsun; kaynakları ASSETS.md'ye yaz.

- Her tür için bir müzik teması (dram, polisiye, fantastik, mafya, romantik komedi, gerilim);
  gergin sahnelerde gerilim katmanı eklensin.
- Mekân sesleri: iskelede dalga ve martı, mahzende damla, hastanede monitör, sokakta şehir.
- Arayüz sesleri: metin ilerleme, karar, ödül.
- Ayarlarda müzik ve efekt için ayrı ses düzeyi; tarayıcı kuralı gereği ses ilk dokunuştan sonra başlasın.
```

## 7. Yayınla

```
Oyunu statik site olarak yayına hazırla:

- GitHub Pages için bir Actions iş akışı yaz: main'e her gönderimde build alıp yayınlasın.
- Telefonda ana ekrana eklenebilsin (manifest, ikon, tam ekran).
- Yüklenme göstergesi; internet koparsa oynanmış bölümler çalışmaya devam etsin.
- iPhone Safari ve Android Chrome'da dokunma, klavye açılınca ekran kayması ve yatay/dikey dönüşü test et.
- README.md yaz: oyun nedir, nasıl çalıştırılır, yeni hikâye nasıl eklenir.
```

## 8. Yeni bölüm yazdırma promptu (her bölüm için tekrar kullan)

```
SEZON1_YALIDAKI_SIR.md dosyasını ve src/stories/yali/ altındaki önceki bölümleri oku.
[N]. bölümü yaz. Kurallar:

- Uzunluk: 6.000-7.000 kelime, 8-10 karar, 3-4 mekân. bolum2.js ile aynı veri biçimi.
- Planın o bölüm için söylediği olayları ve bitiş cümlesini aynen koru.
- Hiçbir karar hikâyeyi bitirmesin. Her karar ya bir güven değerini ya bir bayrağı değiştirsin
  ve en az bir kararın sonucu aynı bölüm içinde görünür olsun.
- Önceki bölümlerin bayraklarına göre en az 6 satır değişsin (kim ne biliyor, kim nerede).
- Anlatıcı ikinci tekil şahıs ve şimdiki zaman kullansın. Cümleler kısa olsun.
  Karakterler ne hissettiğini söylemesin; yaptıklarıyla göstersin.
- Her sahne bir soruyla ya da yarım kalan bir hareketle kesilsin.
- Her karar düğümüne bir ipucu yaz: yolu söylemesin, neyin değişeceğini sezdirsin.
- Oyuncunun adı {ad}, hitaplar {evlat}, {kh}, {Kh} ile yazılsın.
- Gerçek dizi, film ya da kitaplardan sahne, replik ya da karakter alma.
- Yeni mekân ya da karakter gerekiyorsa dosyanın başına not düş.

Yazdıktan sonra bütün karar birleşimlerinin bölüm sonuna ulaştığını testle doğrula
ve bana bölümün bir sayfalık özetini ver.
```
