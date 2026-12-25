# Senaryo Sende · hikâye yazım rehberi

## 2026-12 YENİ KURALLAR (eski kurallarla çelişirse bunlar geçerli)
Kullanıcı: "Türkçesi ve akıcılığı bozuk, fazla konuşma var, çok daha akıcı olmalı; daha fazla karar verebilmeliyim ve
kararlarım hikâyenin sonunu bariz şekilde değiştirmeli."

### Türkçe: anadili Türkçe olan biri yazmış gibi
- Çeviri kokan, yapay cümle yok. Kendine sesli oku: bir İstanbullu böyle konuşur mu? Konuşmuyorsa yeniden yaz.
- **Kesik kesik cümle yığını yok.** "Şişli. Kafesli asansör. Beşinci kat. Nane kokusu." gibi art arda isim cümleleri en çok
  bölümde bir kez. Normal, akan cümleler kur: "Şişli'deki binanın kafesli asansörü seni beşinci kata çıkarıyor; koridor nane kokuyor."
- **Her satıra benzetme / espri / hikmet sıkıştırma.** "Bir öğretmen kompozisyon okumuş gibi.", "Adliye, şehrin bütün dertlerinin
  aynı kuyrukta beklediği yer.", "Bu odada nane şekeri sayısı bir öfke ölçeği." türü yorumlar bölümde en çok 2-3 tane. Espriyi
  açıklama, tekrarlama ("Kerem üç sayfa yazdı, Nermin üç cümle." sonra yine "üç sayfada söyleyemezdi" → bir kez yeter).
- Dilbilgisi: doğru hâl ekleri ("şablondan korkmak", "şablona korkmak" değil), doğru ek uyumu, "de/da" "ki" yazımı, Türkçe
  tırnak “ ” ve kesme işareti. Devrik cümle yalnızca konuşmada ve doğal yerde.
- Konuşmalar gerçek insan gibi: yarım cümle, "ya", "abi", "kanka", "hadi ya", "yok artık", "valla", "neyse" gibi doğal dolgular
  ölçülü; herkes aynı esprili ağızla konuşmasın, her karakterin kendi ağzı olsun (teyze, plaza çalışanı, kurye, öğrenci farklı).
- Anlatıcı yorum yapmaz, olayı ilerletir. Bir şeyi bir kez söyler.

### Az konuşma, çok olay
- Bölüm hedefi **2.500-3.500 kelime** (eskiden 5.000). Kesilen yer boş laf, tekrar, açıklama, yorum; olay örgüsü korunur.
- Bir düğümde karardan ya da bir oyundan önce en çok **~8 satır**. Oyuncu en geç 8-10 satırda bir şey yapsın: karar, tepki çipi
  ya da mini oyun.
- "Uzun konuşma sahnesi" zorunluluğu (8+ satır, 7+ konuşmacı değişimi) **kaldırıldı**. Kişi başına art arda en çok 3 satır kuralı duruyor.
- Bir karakter bir şeyi bir kez söyler; aynı bilgiyi iki karakter tekrar etmez.

### Daha çok karar, ve kararlar sonu değiştirir
- Bölüm başına **en az 6 karar** (tepki çipleri hariç), bunların **2'si büyük karar**.
- **Büyük karar**: seçeneğe `buyuk: 'Deniz bunu unutmayacak.'` yazılır (her seçeneğe kendi cümlesi). Ekranda "bunu hatırlayacak"
  bildirimi çıkar ve karar, hikâye sonundaki **"Senin hikâyen"** ekranında listelenir. Büyük karar mutlaka kalıcı bir bayrak koyar
  (`set`), adı `k<bölüm>_<konu>_<seçim>` (ör. `k3_mail_sil`).
- Büyük kararların sonuçları **sonraki bölümlerde görünür**: en az bir sahne, satır ya da seçenek ona göre değişir.
- **Sonlar kararlardan çıkar**: her hikâyenin en az **5 belirgin farklı sonu** olsun (kim yanında kalıyor, işini/evini/ilişkisini
  kaybediyor mu, kimin sırrı ortaya çıkıyor). Hangi sonların açılacağını son bölümdeki seçim değil, **10 bölüm boyunca verilen
  büyük kararlar ve güven değerleri** belirler. Son bölümdeki son seçim yalnızca açılmış sonlar arasından yapılır.
- Her son, oyuncunun en az 3 büyük kararına **adıyla** gönderme yapan koşullu satırlar içerir ("O gün maili silmeseydin...").
- Var olan son kimlikleri (koleksiyon) korunur; yeni sonlar eklenebilir, koşulları değişebilir.

### Ses arşivi: ElevenLabs kayıtları boşa gitmez
- Üretilmiş hiçbir ses dosyası silinmez, manifestten çıkarılmaz (test denetler). Hikâyeyi baştan yazınca eski satırın
  kaydı **arşivde** kalır: `scripts/ses_arsivi.json` her kaydın sesini (voice_id), anlatıcı/karakter türünü, metnini,
  süresini ve cümlelerinin dosya içindeki başlangıç-bitiş saniyesini tutar (cümle araları ffmpeg sessizlikleriyle bulunur).
- Oyun bir satırı şöyle seslendirir: **aynı sesle** normalleştirilmiş metni aynı kayıt varsa (herhangi bir hikâyeden) o
  dosya; yoksa satırın **her cümlesi** aynı sesle arşivde varsa cümleler sırayla. Tek cümlesi bile eksik satır sessizdir
  (yarım ses yok, kelime birleştirme yok). Büyük/küçük harf, tırnak, kesme işareti, virgül ve boşluk farkı önemsizdir;
  soru (?), ünlem (!) ve düz cümle sonu ayrıdır; `{ad}` gibi yer tutuculu cümle hiçbir kayda eşleşmez.
- Anlatıcı kaydı, anlatıcısı aynı sesle olan bütün hikâyelerde (ör. Gündelik Hayat'ın hepsi GÖZDE) kullanılır; karakter
  kaydı aynı ses verilmiş her karakterde.
- **Eski seslendirilmiş bir cümle yerine uyuyorsa, onun ifadesini aynen kullan.** Satır ücretsiz sesli olur. Yakın
  arşiv cümlelerini görmek için: `node scripts/ses-kapsam.mjs --oneri <hikâye> [--bolum N]`.
- Kapsam: `node scripts/ses-kapsam.mjs [--bolum] [hikâye]` (bölüm başına satır/cümle düzeyinde sesli satır),
  `node scripts/ses-kapsam.mjs --eksik [--liste]` (hâlâ üretilmesi gereken satırlar; yalnızca kullanıcı onay verince
  `node scripts/seslendir.mjs <hikâye> --uret` bunları üretir ve arşive ekler). Metin değişince 🎧 dizini:
  `node scripts/sesli-dizin.mjs`.


Bu oyunda bir "hikâye", oyuncunun başrolde olduğu, kararlarla dallanan bir dizidir. Bu rehber hem kullanıcının
kurallarını hem de veri biçimini anlatır. Örnek dosyalar: `src/stories/yali/bolum2.js` (biçim açıklaması başında),
`src/stories/yali/bolum3.js` (uzun bölüm), `src/stories/yali/index.js` (sezonlu hikâye), `src/stories/yali/sonlar.js`.

## Kullanıcının kuralları (aynen uy)
- Anlatıcı ikinci tekil şahıs ve şimdiki zaman kullansın. Cümleler kısa olsun. Karakterler ne hissettiğini söylemesin; yaptıklarıyla göstersin.
- **Anlatıcı sahneyi kursun, konuşmalar uzun ve karşılıklı olsun:** anlatıcı mekânı, ışığı, sesi, kokuyu, bakışları, elleri, susmaları anlatır; sahne açılışı ve geçişler onundur. Konuşma sahnelerinde karakter satırları çoğunlukta olabilir: kısa, karşılıklı, dizi gibi (oyuncunun sözünü anlatıcı aktarır: “Ben mi?” diyorsun.). Yasak olan tek kişilik monologdur: bir karakter art arda en çok üç satır konuşur, sonra ya başkası ya anlatıcı girer. Bölümün bütün satırlarının en az dörtte biri yine anlatıcı satırıdır (görevli bölümlerde test denetler). Anlatıcı metni ileride sesli okunacak (seslendirme): sesli okununca akıcı olsun, parantez, kısaltma, emoji, ekran yönergesi olmasın; her satır 1-3 cümle.
- Her sahne bir soruyla ya da yarım kalan bir hareketle kesilsin.
- Her karar düğümüne bir ipucu (`ipucu`) yaz: yolu söylemesin, neyin değişeceğini sezdirsin.
- Hiçbir ara karar hikâyeyi bitirmesin (sonlar yalnızca son bölümde). Her karar ya bir güven/ilişki değerini ya bir bayrağı değiştirsin; en az bir kararın sonucu aynı bölüm içinde görünsün.
- Oyuncunun adı `{ad}`, hitaplar `{evlat}`, `{kh}`, `{Kh}` ile yazılsın (oyuncu kadın da erkek de olabilir; cinsiyete bağlı Türkçe ifadelerden kaçın ya da hitapları kullan).
- Gerçek dizi, film ya da kitaplardan sahne, replik ya da karakter alma. Her şey özgün.
- Yeni mekân ya da karakter gerekiyorsa dosyanın başına not düş.

## Ton: Wattpad gibi sürükleyici
- Her bölümün ilk iki satırında bir kanca; her bölüm sonunda bir "bir bölüm daha" cümlesi.
- Sırlar, yanlış anlamalar, kıskançlık, gerilim, mizah. Okuru karakterlere bağlayan küçük, somut ayrıntılar (bir alışkanlık, bir söz, bir eşya).
- Flört sahneleri: tatlı, gergin, iması bol; çıplaklık ya da açık cinsellik yok (genel izleyici). Oyuncu kiminle yakınlaşacağını kararlarıyla seçer.
- Cinayet/polisiye: oyuncu gerçekten çözer. Delilleri bulur, tanıkları sorgular, çelişkiyi yakalar; doğru suçlama ancak doğru deliller toplandıysa açılır. Kırmızı ringa olsun ama hile olmasın: çözüm, okurun gördüğü delillerle mantıklı olarak bulunabilsin.

## Veri biçimi
```js
// Düğüm
{ set: 'mekan', mood: 'ruhHali', bolum: 'kart yazısı', on: ['karakter', 'karakter?bayrak'],
  lines: [[N, 'anlatıcı'], ['karakter', 'söz', 'koşul?']],
  ipucu: '...', choices: [{ t, to, set?: 'bayrak' | ['a','b'], guven?: { kim: +1 }, toast?: 'not', if?: 'koşul', delil?: 'kimlik',
                          buyuk?: 'Deniz bunu unutmayacak.' }],
  next?: 'düğüm', route?: [['koşul', 'düğüm'], ['', 'varsayılan']], delil?: 'kimlik', son?: true, gelecek?: '...' }
// Son (yalnızca son bölümde): { end: 'klasik'|'karanlik'|'sapma'|'komik'|'buruk', ad, t, odul: { ad, aks? }, ipucu?, set?, mood?, on? }
```
- **Büyük karar** (`buyuk`): seçeneğe yazılan kısa cümle (boş olamaz; `{ad}` gibi yer tutucular çalışır). Seçilince ekranın üstünde
  ikonlu bir şerit çıkar ("Hikâyen değişti" + cümle; akışı durdurmaz). Seçeneğin `toast`'ı varsa o da gösterilir, yoksa ilişki notu
  gösterilmez (cümle onun yerine geçer). Büyük karar **mutlaka `set` koyar** (`k<bölüm>_<konu>_<seçim>`); test denetler. Kayıtta
  bölümün kararları arasında `buyuk`, bölüm, düğüm ve düğümün sorusu (ekrandaki son satır `?` ile bitiyorsa ya da düğümde `soru: '...'`)
  ile saklanır; bölüm sonu özetinde "Büyük kararlar", hikâye sonunda "Senin hikâyen" listesinde görünür. Karar düğmesinde
  "hikâyeyi değiştirecek" işareti çıkar. Büyük karar kullanan bölümde en az 2 büyük karar düğümü olmalı (test; `BUYUK_SIKI=1 npm test`
  büyük kararı hiç olmayan bölümleri de hata sayar).
- **Sonun ipucu** (`ipucu`, son düğümünde ya da `sonlar` sözlüğünde): kilitli sonun silüetinin altında görünen, oraya ne tür bir
  kararın götürdüğünü sezdiren bir cümle. Yolu söylemesin: "Deniz’e sırtını dönersen." gibi. Yazılmazsa son türüne göre genel bir cümle çıkar.
- Koşul: `'bayrak'`, `'!bayrak'`, `'aras>=3'` (ölçer karşılaştırması); birden fazlası `&` ile VE: `'k3_mail_sil&!iptal&deniz>=3'`. Delil koşulu: `'delil_kimlik'`.
- Ölçerler (güven/ilişki) 0-5, başlangıç 2; adlarını hikâye seçer (ör. `aras`, `deniz`). `iliskiler: { aras: { ad: "Aras" }, amir: { ad: "Amir", tur: "guven" } }` verilirse (tur guven: kalp yerine ●, not "sana daha çok güveniyor") defterde kalp olarak görünür ve değişince "Aras bunu beğendi ♥" notu çıkar.
- Deliller: hikâye `deliller: { kimlik: { ad: 'Kısa ad', t: 'Bir cümlelik açıklama' } }` tanımlar; karar ya da düğüm `delil: 'kimlik'` verir; oyuncu defterinde görür.
- Bölüm: `{ ad, start, nodes, cast? }` · Sezonlu hikâye: `{ id, ad, tur, sure, renk, ozet, set, cast, guven?, iliskiler?, deliller?, sonlar?, sezonlar: [{ ad, bolumler: [...] }] }`.
- Her ara bölümde tam bir `son: true` düğümü (lines'ı olan, `gelecek` cümlesiyle); son bölümde `son: true` yok, `end` düğümleri var.
- Mevcut sonların koleksiyon anahtarını korumak için son düğümlerini hikâyenin `sonlar` sözlüğüne de koy (aynı kimlik, `ad`, `odul`, `end`).
- Mekânlar: `src/scene/sets/index.js` (SET_ADLARI). Ruh hâlleri: `src/scene/moods.js`. Karakter: `{ ad, renk, sac, ek: [...] }`; ek: 'topuz', 'uzun', 'kravat', 'onluk', 'biyik', 'sapka', 'ceket', 'pantolon', 'baston', 'orkide'; istenirse `vucut: { boy, kilo, omuz, kalca, gogus }` ve `yuz: { ... }` (-1..1).

## Doğrulama
- `npm test`: her düğümün ve karar dizisinin bölüm sonuna/bir sona ulaştığını, karakter, mekân, ruh hâli ve delil adlarının tanımlı olduğunu denetler.
- `node scripts/bolum-ozet.mjs <hikâye id> <bölüm no>`: kelime, karar, mekân, önceki bölüm bayraklarına bağlı satır sayısı, eksik ipucu, etkisiz karar.
- Yazılmakta olan bir hikâyeyi ana listeye eklemeden test etmek için: `EK_HIKAYE=src/stories/<klasör>/index.js npm test` ve `EK_HIKAYE=src/stories/<klasör>/index.js node scripts/bolum-ozet.mjs <id> <no>`.

## Görsel anlatım (ekranda beliren nesneler)
Anlatıcı bir nesneyi ya da olayı anlattığında (mesaj, mektup, zarf, gazete manşeti, anahtar, kapı zili, maaş, fotoğraf, yağmur…)
ekranın üst köşesinde kısa süre küçük bir illüstrasyon ("insert") belirir. Çoğunu metinden kendisi bulur (`src/gorsel/kurallar.js`);
yazarın bir şey eklemesi gerekmez. Mesaj alıntısını insert'in içine yazar: `Selim’den bir mesaj geliyor: “Neredesin?”`
(gönderen + tırnak içindeki metin). "…bankadan bir mesaj:" diye biten satırda mesaj bir sonraki satırdan alınır. Düğümde `tel`
varsa telefon türleri gösterilmez (telefon ekranı zaten açık). Dakikada en çok üç insert; aynı tür art arda tekrarlanmaz.
- İsteğe bağlı açık işaretleme: satırın 4. öğesi `[N, 'metin', '', 'mektup']` ya da `[N, 'metin', '', { tur: 'gazete', t: 'YALI SATILDI' }]`
  (koşul yoksa 3. öğe `''`); düğümde `gorsel: 'zarf'` (ilk satırda) ya da `gorsel: { tur, t?, kim?, baslik?, satir?: sıra }`.
  `false` (satırda ya da düğümde) otomatik eşlemeyi kapatır. Türler: `TURLER` (`src/gorsel/kurallar.js`).
- Metindeki "ışıklar sönüyor", "elektrik kesildi", "yağmur başlıyor", "şimşek çakıyor", "hava kararıyor", "sabah oluyor" sahnenin
  ışığını o düğüm boyunca geçici olarak değiştirir.
- Kapsam: `node scripts/gorsel-kapsam.mjs [hikâye id] [--ornek tur]` (kaç satır tetikliyor, bölüm başına kaç insert, en yoğun dakika).

## Dizi gibi akış (kamera, altyazı parçaları, araya girme)
Yazarın bir şey yapması gerekmez; motor kendisi yapar (`src/engine/yonetmen.js`, `src/engine/tepki.js`):
- **Kuruluş planı:** düğüm yeni bir mekâna geçince kamera ~1,5 sn mekânı gezer; ilk altyazı planın ortasında (~0,85 sn) gelir, akış durmaz. Düğümün ilk anlatıcı cümlesi bir zaman
  bildiriyorsa ("Saat dört yirmi.", "Sabah sekiz.", "Ertesi gün.") alt yazı olarak da görünür: sahneyi böyle açmak iyi olur.
- **Çekimler:** konuşan yakın planda. Anlatıcı satırında da karakterler kadrajda kalır: sahnedeki bir karakteri adıyla anmak
  ("Kenan kravatını gevşetiyor") onu tepki çekimine, iki karakteri anmak ikili çekime alır; kimseyi anmayan anlatıda grup çekimi,
  son konuşanın orta planı ve (üç kişi ve üstünde) son konuşan ikisinin ikili çekimi sırayla döner. Boş mekân (ara plan) yalnızca
  sahnede kimse yokken ya da satırın her cümlesi salt mekân betimiyken ("Perdelerden loş bir ışık sızıyor.") gelir, art arda gelmez.
- **Akış hiç durmaz:** sıradaki düğümlerin mekânı, karakterleri (olası ifadeleriyle) ve ilk satırlarının sesi önceden indirilir;
  bölüm sonunda sıradaki bölümün başı da. Her dokunuş bir şey ilerletir (yazıyı tamamlar, sonraki parçaya/satıra geçer, geçiş
  karartmasını, kuruluş planını, mini oyun sonuç kartını geçer). Bölüm sonunda "Sonraki bölüm" düğmesi hemen çıkar; otomatik
  akışta düğmede 10 sn geri sayım işler (dokununca durur). Ölçüm: `node scripts/akis/olcum.mjs` (ölü zaman, uzun satır, boşa
  dokunuş, 1000 kelime başına süre).
- **Altyazı parçaları:** uzun satır ekranda en çok ~2 satırlık parçalar hâlinde akar; yine de satırlar 1-3 cümle kalsın.
- **Araya girme:** karakter satırlarında arada bir 2-3 kısa tepki çipi çıkar (tavır: "Hahaha!", "Sakin ol.", "(göz devir)").
  İstenirse düğüme elle yazılır (satır: düğümün koşulu tutan satırları içindeki sıra; cevap: seçilince konuşanın kısa karşılığı):
  `tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme be!' }, { t: '(sus)', y: 0 }, { t: 'Komik değil.', y: -1 }] }]`
  `y`: 1 sıcak, 0 nötr, -1 soğuk (aynı karaktere iki aynı yönlü tepki ilişkiyi bir puan oynatır); `guven: { kim: +1 }` doğrudan da verilebilir.

## Görevler ve mini oyunlar
Bölüm bir dizi gibi aksın ve oyun gibi oynansın diye: her bölümün bir **görevi**, araya serpilmiş **mini oyunları**, **soğuk açılışı**,
**“Önceki bölümde”** özeti ve uzun, karşılıklı **konuşma sahneleri** olabilir. Örnekler: `src/stories/maslak/bolum1-3.js`,
`src/stories/kurye/bolum1-3.js`, `src/stories/ekmek/bolum1-3.js` (dosya başında "GÖREVLER VE MİNİ OYUNLAR" notu). Motor:
`src/engine/gorev.js`, `src/engine/oyun.js`; arayüz: `src/ui/gorev.js`, `src/ui/oyun.js`. Hepsi isteğe bağlıdır; eski bölümler değişmeden çalışır.

### Görev
Bölüm nesnesine (`export const bolumN = { start, gorevler, onceki, nodes }`) yazılır:
```js
gorevler: [
  { id: 'm1_iz', ad: 'Eli boş çıkma', alt: 'Kısa açıklama (görev kartında görünür).',
    adimlar: [{ id: 'masa', ad: 'Masanı topla' }, { id: 'mail', ad: 'Eylül mailini sakla' }, { id: 'eda', ad: 'Eda’yı yanına al' }],
    gerek: 2,                                   // kaç adım yeter (yoksa hepsi)
    odul: { guven: { eda: +1 }, set: 'm1_bonus', not: 'Bonus sahne açıldı: …' } },   // bir kez uygulanır
  { id: 'm1_yan', ad: 'Kim ne biliyor?', yan: true, adimlar: [...], odul: { not: '…' } }]   // yan görev
```
- Adım ilerlemesi bir **kararın**, bir **düğümün** ya da bir **mini oyun sonucunun** `adim` alanıyla gelir: `adim: 'm1_iz.masa'` ya da
  `adim: ['g.a', 'g.b']`. Düğümdeki `adim` düğüme girilince konur.
- Görevler bayrak olarak saklanır: adım `gorev_<görev>_<adım>`, biten görev `gorev_<görev>`. Kayıt biçimi değişmez; koşullarda
  kullanılabilir. Ödül sahnesi için: `g1r: { route: [['gorev_m1_iz', 'g1bonus'], ['', 'a8']] }`.
- Kimlikler küçük harf/rakam/alt çizgi; görev kimliği hikâye içinde tekil olsun (ör. `m1_iz`, `k2_hafta`).
- Ekranda: sol üstte görev çipi (dokununca bütün görevler ve adımlar), bölüm başında “Yeni görev” kartı, adım ve bitiş bildirimi,
  bölüm sonu özetinde “Görevler” listesi. Hiçbiri akışı durdurmaz.

### Soğuk açılış ve “Önceki bölümde”
- `start` düğümüne `soguk: true` yazılırsa bölüm bir soğuk açılışla başlar (ekranda sinema bantları; karar ya da oyun olmaz).
  Soğuk açılış 3-4 kısa anlatıcı satırıdır: bölümün ilerisinden bir an (“Saat altı on iki. Kucağında bir kutu…”), sonra `next` ile
  `bolum: 'Bölüm N · Ad'` kartı olan asıl ilk düğüme gider. Bölüm başlığı soğuk açılıştan sonra o kartta görünür.
- `onceki: [['Satır', 'koşul?'], ...]` — açılış kartındaki “Önceki bölümde…” özeti. Koşulu tutan ilk dört satır gösterilir (kısa,
  bir cümle, oyuncunun kendi kararlarını hatırlatan: `['Deniz’e her şeyi anlattın. Mercimek soğudu.', 'deniz_bilir']`).
- Bölüm sonu: `son: true` düğümündeki `gelecek` cümlesi (cliffhanger) ve özet ekranındaki görevler.

### Mini oyunlar
Mini oyun bir **karar düğümüdür**: satırlar bitince seçenek düğmeleri yerine oyun açılır; oyunun **sonucu** düğümün `choices`
listesinden birini seçer ve o karar her zamanki gibi uygulanır (bayrak, güven, delil, `adim`, hedef). Eşleşme: `sonuc`u tutan
seçenek; yoksa `sonuc`u olmayan (genel) seçenek; yoksa ilk seçenek. **Her olası sonucu karşılayan koşulsuz bir seçenek yaz**
(en kolayı: son seçenek `sonuc`suz). Her oyunda “Geç” düğmesi vardır (sonuç `'gec'`); oyun asla kilitlenmez. İsteğe bağlı
`sonucMetni: { tamam: '…' }` sonuç kartındaki cümleyi değiştirir; düğümün `ipucu`'su oyunda “İpucu” düğmesi olur.
```js
// ara: sahnede noktalara dokunarak ara. Sonuç: 'tamam' | 'eksik' (bakış hakkı bitti) | 'gec'
g1ara: { set: 'ofis', lines: [[N, 'Saat beşe on var…']], ipucu: '…',
  oyun: { tur: 'ara', soru: 'Tuna Bey gelmeden masanı topla.', gerek: 3, hak: 5,     // hak: boş noktaya bakma hakkı (varsayılan gerek+2)
    noktalar: [{ yer: 'saksi', ad: 'Netra’nın saksısı', t: 'Bulununca okunan cümle.' },        // yer: plaka_yerleri.js
               { yer: 'hali', ad: 'Halı', bos: true, t: 'Boş nokta: komik bir cümle.' }] },
  choices: [{ t: 'Masanı topladın.', to: 'g1ara2', sonuc: 'tamam', adim: 'm1_iz.masa' }, { t: 'Yarım topladın.', to: 'g1ara2' }] }
// sohbet: telefonda canlı yazışma ("yazıyor…", oyuncu cevap seçer). Sonuç: son seçilen cevabın `sonuc`u, yoksa puan: 'iyi' | 'orta' | 'kotu' | 'gec'
oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda özelden yazıyor.', akis: [
  ['eda', 'burcu gruptan attı di mi seni'], ['eda', 'sabah anlatmadın. sorun değil', 'eda_bilmez'],   // 3. öğe: koşul
  { secenek: [{ t: 'Atıldım.', y: 0, cevap: [['eda', 'kas emojisi de gitti']] }, { t: 'Boş ver.', y: -1 }] },  // y: 1 sıcak, 0, -1 soğuk
  ['ben', 'Oyuncunun hazır mesajı'] ] }
// kanit: bir eşya/delil göster. Sonuç: eşyanın `sonuc`u ('dogru' | 'yanlis' | yazarın: 'komik') | 'gec'
oyun: { tur: 'kanit', kim: 'nermin', soru: 'Nermin Hanım’a ne gösteriyorsun?', esyalar: [
  { id: 'mail', delil: 'soru_maili', sonuc: 'dogru', tepki: 'Gösterince okunan cümle.' },   // delil: yalnızca bulunduysa görünür
  { id: 'kaktus', ad: 'Bütçe’nin fotoğrafı', t: 'Açıklama.', sonuc: 'komik', tepki: '…' }] }   // en az bir koşulsuz eşya
// sira: olayları sırala (kartlar doğru sırayla yazılır, ekranda karışık). Sonuç: 'dogru' | 'yanlis' (hata sınırı) | 'gec'
oyun: { tur: 'sira', soru: 'Olanları sırayla anlat.', hata: 3, kartlar: ['İlk olan', 'Sonra', 'En son'] }
```
- **Süreli karar** (oyun değil, karar ekranı): düğüme `sure: 8` (4-30 sn) yaz; süre dolunca `varsayilan: true` seçenek (yoksa
  sonuncusu) seçilir. Varsayılan seçenek “donup kalmak”, “bir şey dememek” gibi olsun ve koşulu olmasın. Oyuncu Ayarlar’dan süreli
  kararları kapatabilir; duraklatınca süre durur.
- “Yalancıyı seç” gibi bir oyun için `kanit` kullan: eşyalar kişiler olur (`{ id: 'sarp', ad: 'Sarp', sonuc: 'dogru' }`).
- **Noktalar mekân plakasındaki gerçek eşyalara oturur:** her noktaya `yer: 'kolon'` yaz; eşya kataloğu
  `src/engine/plaka_yerleri.js` (mekân başına, yatay ve dikey plakada ayrı koordinat; o mekânın bütün ruh hâlleri aynı kamerayla
  çizildiği için hepsinde geçerli). Ad ve metin o eşyaya uysun (“Kalorifer”, “Brandalı araba”); plakada olmayan bir eşyayı
  (yazıcı, takvim) yazma, metni görünen bir eşyaya bağla (“Kaloriferin üstünde bir takvim…”). Katalogda yoksa plakaya bak
  (`public/foto/plaka/<mekân>/varsayilan_y.webp` ve `_d.webp`), iki plakada da görünen eşyayı yüzde olarak ekle. Arama
  sırasında karakterler sahneden çekilir; noktalar küçük parıltılardır, parmak/fare yaklaşınca büyür, ad bakıldıktan sonra
  görünür. Eski biçim (`x`, `y` ekran yüzdesi) yalnızca plakasız görünüm için yedektir; test her ara noktasında `yer` ister.
  Noktalar iki plakada da birbirine çok yakın olmasın (test denetler). 5-7 nokta, 2-3’ü bulunacak; boş noktalar komik olsun.
- Bir bölümde 2-4 mini oyun yeter: bir arama, bir yazışma, bir kanıt/sıra, bir süreli karar. Oyunu hikâyenin zaten durduğu yere
  koy (bekleme, merdiven, telefon titredi). Var olan bir düğümü bölmen gerekirse satır metnini değiştirme (seslendirme kimliği
  metinden çıkar), yalnızca satırları yeni düğüme taşı; düğüm kimliklerini koru, `tepki` satır sıralarını kaydırma.

### Uzun konuşma sahneleri
Anlatıcı tek başına uzun anlatmasın; her bölümde en az bir sahne **karşılıklı konuşma** olsun: 8-20 kısa satır, iki kişi
(ya da oyuncuyla bir kişi), araya bir iki anlatıcı satırı. Oyuncu konuşmaya üç yoldan katılır: `tepki` çipleri (`cevap` ile
karakter karşılık verir), ortada bir karar (üç kısa cümle, hepsi sokak dilinde) ve kararın ardından o seçeneğe özgü 2-4 satır
(`'g1_sarp_biliyordun'` gibi yeni bir bayrakla koşullanır). Sahneyi bir soru ya da yarım bir hareketle bitir. Uzun monolog yok:
bir karakter art arda en çok üç satır konuşur. Görevli her bölümde en az bir düğüm 8+ koşulsuz satır ve en az 7 konuşmacı
değişimiyle karşılıklı bir konuşmadır (`test/gorev.test.js` denetler); oyuncunun repliklerini anlatıcı aktarır ya da `tepki` çipleri verir.

### Doğrulama
- `node --test test/gorev.test.js`: görev ve mini oyun tanımları, `adim` başvuruları, her olası oyun sonucunun ulaşılan her
  durumda bir seçeneğe gitmesi (kilitlenmezlik), görev kaydı.
- `GOREV_EKRAN=docs/ekran/gorev node --test test/gorev_tarayici.test.js`: her oyun türü telefon ve masaüstünde oynanır, geçilir;
  ekran görüntüleri o klasöre yazılır.
