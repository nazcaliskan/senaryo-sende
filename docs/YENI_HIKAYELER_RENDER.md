# Yeni hikâyeler · üretilecek görüntüler

**23 Aralık:** aşağıdaki sekiz hikâyenin (firar, aidat, dukkan, kombi, sandik, kedi, canta, ekmek) karakter görüntüleri ve kapakları üretildi (bkz. docs/ekran/foto/DURUM.md, 4. tur); `RENDER_BEKLEYEN` boş.

Bu dosyadaki hikâyelerin fotogerçekçi karakter görüntüleri (`public/foto/kisi/<hikâye>.<anahtar>/`) ve sinematik kapakları
(`public/kapak/<hikâye>.webp`, `<hikâye>_genis.webp`, `scripts/kapak/plan.json` girdisi) henüz üretilmedi.

Şimdilik nasıl görünüyorlar:
- Karakterler: oyun, karakterin 3D avatarının oyuncu görüntüsünü (özgün renkleriyle) kullanır (`src/scene/fotograf/bildirim.js` `kisiBul`).
  Avatar kadro eşlemesinden (`src/karakter2d/eslem.js` → `src/insan/esle3d.js` `avatarSec`) gelir; aşağıdaki tabloda yazılı. Aynı hikâyede iki
  karakter aynı yedek görüntüyü paylaşmaz (test denetler).
- Kapak: menü kartı `./kapak/<id>.webp` yüklenemeyince 2D yedek kapağa düşer (`src/ui/kapak.js`, `BAS` tablosundaki iki karakter).
- `src/stories/render_bekleyen.js` listesindeki hikâyeler için testler bu yedeklerin var olduğunu denetler.

Üretim (görsel hattı sahibi için): `node scripts/foto/kisi-hazirla.mjs <çıkış> firar.` ile tarifler çıkar, `scripts/foto/kisi-hepsi.sh firar.`
ile görüntüler üretilir; kapak için `scripts/kapak/plan.json`'a girdi eklenir. Hepsi bitince hikâye `RENDER_BEKLEYEN` listesinden çıkarılır.

## Babaanne Firarda (`firar`) · Gündelik hayat · yol komedisi
Kapak önerisi: Kocazeytin'in (dev, oyuk gövdeli yaşlı zeytin ağacı) altında, kırmızı traktör römorkunda saman balyalarının üstünde lila elbiseli
babaanne (Nebahat) gülüyor; önde kaptan kasketli Hüsnü direksiyonda. Işık: öğle, Ege güneşi. Plan karakterleri: `nebahat` (gulumse), `husnu` (gulumse).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| nebahat | Babaannen (Nebahat) | 79 · kadın | beyaz saç topuz, ince gözlük, inci küpe | lila hırka / lila elbise; nikâhta krem, papatyalı yakalı gelinlik | emekli terzi, hazırcevap, inatçı, naftalin çeker | k22 |
| husnu | Hüsnü Kaptan | 81 · erkek | beyaz saç, beyaz pala bıyık, güneş yanığı | lacivert kaptan ceketi, kaptan kasketi | emekli vapur kaptanı, yavaş konuşur, fıkra anlatır | e32 |
| baba | Baban (Necati) | 56 · erkek | kırlaşmış saç, bıyık, gözlük | düz gömlek, yelek; finalde kahverengi eski ceket | emekli gümrük memuru, kuralcı, navigasyona küs | e23 |
| anne | Annen (Sevda) | 55 · kadın | koyu saç topuz | balıkçı yaka kazak, önlük | ordu doyuracak kadar yemek yapar, sessiz ağlar | k02 |
| gonul | Gönül Hala | 52 · kadın | kızıl boyalı uzun saç, koyu rimel | yeşil bluz | boşanmış, yüksek sesli, komplo teorisyeni, kalbi yumuşak | k05 |
| efe | Efe | 17 · erkek | koyu saç, ince | siyah kapüşonlu | her şeyi canlı yayınlar | e07 |
| baris | Barış | 31 · erkek | koyu saç, düzgün tıraş | ütülü beyaz gömlek, ceket | kabin memuru, kuru espri, titiz | e25 |
| nehir | Nehir Muhtar | 29 · kadın | koyu kumral, topuz ya da açık saç, güneş yanığı | kot tulum, lastik çizme; kına gecesinde elbise | genç muhtar, ziraat mühendisi, traktör kullanır | k17 |
| turan | Turan Amca | 58 · erkek | gri saç, kalın bıyık, göbekli | takım elbise | zeytinyağcı, güleç, borç batağında | e03 |
| haluk | Haluk Bey | 57 · erkek | jöleli koyu-gri saç | takım elbise, kravat | sigorta bölge müdürü, sert ama kırılgan | e24 |
| doktor | Dr. Sinan | 40 · erkek | koyu saç, gözlük | beyaz önlük | köy sağlık ocağı doktoru, vicdanıyla Turan arasında | e30 |
| memur | Nikâh Memuru Fikret Bey | 60 · erkek | gri saç, gözlük | gri takım elbise | resmî ama gülümser | e27 |

## Aidat Ödenmeden Ölünmez (`aidat`) · Gizem · apartman polisiyesi
Kapak önerisi: gece, Moda'da eski bir apartmanın mermer merdiven boşluğu; otomatik ışık yarı yanık. Ön planda Gülseren Hanım (kucağında sarı
kedi, şaşkın), merdivenin üst sahanlığında pirinç uçlu bastonuyla Ferruh Bey'in silueti. Plan karakterleri: `gulseren` (saskin), `ferruh` (notr).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| necdet | Necdet Bey | 68 · erkek | ince, uzun, gri jöleli saç, gözlük burun ucunda | gri ceket, cebinde üç kalem | titiz yönetici, emekli bankacı | e03 |
| nalan | Komiser Nalan | 45 · kadın | koyu saç sıkı topuz | koyu renk ceket, gömlek | kuru espri, sakız çiğner | k23 |
| remzi | Remzi Efendi | 64 · erkek | kırlaşmış bıyık, kasket | yelek, gömlek | kapıcı, Sivaslı, titiz | e02 |
| gulseren | Gülseren Hanım | 71 · kadın | beyaz saç topuz, kedi madalyonu | lacivert hırka, terlik | 14 kedi, pencereden her şeyi görür | k02 |
| ferruh | Ferruh Bey | 75 · erkek | beyaz saç, düzgün tıraş | takım elbise, papyon; pirinç uçlu baston, pipo | emekli hâkim | e27 |
| burak | Burak | 34 · erkek | dağınık koyu saç, uykusuz | eşofman | kripto borcu, korkak ama dürüst | e06 |
| ezgi | Ezgi | 31 · kadın | kumral uzun saç | takım elbise | hukuk bürosu kâtibi, kararlı | k04 |
| kaya | Kaya | 29 · erkek | dağınık siyah saç, çapkın gülüş | tişört, bir sahnede yamuk kravat | kaçak Airbnb'ci, sevimli düzenbaz | e11 |
| lal | Lal | 28 · kadın | koyu uzun saç | veteriner önlüğü / siyah elbise | Necdet'in torunu, yaslı ama inatçı | k15 |
| hulusi | Emlakçı Hulusi | 55 · erkek | kalın bıyık, parlak ceket | ceket | her şeyden komisyon ister | e07 |

## Bu Dükkân Batmaz Abi (`dukkan`) · Gündelik hayat · esnaf komedisi
Kapak önerisi: sabah, Feriköy'de kırmızı tabelalı küçük bir tost büfesi (“Rıza'nın Yeri”); kepengin önünde tahta taburesinde bıyıklı, yelekli
Rıza Dayı gülüyor, karşı kaldırımda önlüklü, altın zincirli Tuncay kahkahayla bir kaşar kalıbı kaldırıyor. Plan karakterleri: `riza` (gulumse), `tuncay` (kahkaha).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| riza | Rıza Dayı | 70 · erkek | beyaz gür bıyık, beyaz saç | yün yelek, gömlek; sonra baston | kırk yıllık tostçu, kalp hastası, kendi atasözlerini uydurur | e03 |
| sevgul | Sevgül Teyze | 72 · kadın | gri saç topuz | çiçekli elbise, fileli çanta, baston | mahallenin radyosu, çay ödemez | k22 |
| tuncay | Tuncay | 45 · erkek | göbekli, siyah bıyık, altın zincir | beyaz önlük | karşıdaki kokoreççi, arabesk sever, kalbi temiz | e29 |
| melis | Melis | 29 · kadın | koyu kumral uzun saç | takım elbise, mavi kordonlu yaka kartı | plazadan eski iş arkadaşı, Excel dâhisi | k07 |
| kerem | Zabıta Kerem | 31 · erkek | kısa koyu saç | lacivert zabıta üniforması, kasket; sivilde kot ceket | kurallara âşık, tam fiyat öder | e08 |
| emre | Emre | 24 · erkek | topuz saç, üç küpe | “Coffee Is My Love Language” tişört | barista, TikTok'çu | e20 |
| hikmet | Hikmet Bey | 63 · erkek | gri saç, gözlük | yelek | ev sahibi, Rıza'nın eski ortağı | e27 |
| cansu | Cansu | 34 · kadın | sıkı at kuyruğu | siyah takım elbise, beyaz spor ayakkabı | TostLab büyüme müdürü, sonra istifa eder | k04 |
| ozan | Ozan | 27 · erkek | yanları kazınmış jöleli saç | eşofman, beyaz-turuncu spor ayakkabı | Hikmet'in yeğeni, sabotajcı, pişman | e06 |
| anne | Annen | 56 · kadın | koyu saç topuz, altın bilezik | bluz | emekli bankacı, “o maaş” | k05 |

## Aşk-ı Kombi (`kombi`) · Romantik · gündelik hayat
Kapak önerisi: gece, Cihangir'de eski bir apartman dairesinin buz gibi banyosu; kısa saçlı, iş tulumlu Ceren Usta ağzında fenerle kombinin
kapağını açmış, kapı eşiğinde bereli, battaniyeye sarılı oyuncu; tavandan su damlıyor, üst kattan çello yayı görünüyor. Plan karakterleri:
`ceren` (gulumse), `arda` (saskin).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| ceren | Ceren Usta | 31 · kadın | kısa koyu saç, yağ izli eller | lacivert iş tulumu, babasının kocaman ceketi; finalde beyaz gömlek | hazırcevap, gururlu bağımsız kombi ustası | k17 |
| arda | Arda | 33 · erkek | dağınık kıvırcık saç, uykusuz gözler | kapüşonlu, eski hırka; sahnede siyah gömlek | sakar, nazik çellist, parçayı hep yarıda keser | e20 |
| selin | Selin | 30 · kadın | düz uzun saç, kırmızı ruj | balıkçı yaka, blazer | hırslı fenomen menajeri, hesabın şifresi onda | k24 |
| yigit | Çırak Yiğit | 19 · erkek | ince, bereli, kızaran kulaklar | gömlek üstüne iş yeleği | @KiraciGunlugu hayranı, saf, sadık çırak | e11 |
| nadir | Nadir Bey | 70 · erkek | güneş yanığı yüz, beyaz bıyık | hasır şapka, yelek | Antalya'daki ev sahibi, sesli mesaj ve uydurma atasözü | e24 |
| bulent | Bülent Abi | 55 · erkek | göbekli, bıyıklı, kucağında kedi | kazak, terlik | apartman yöneticisi, her şeyi doğalgaz şirketine bağlar | e13 |
| kaan | Kaan Bey | 45 · erkek | jöleli saç, bembeyaz dişler | lacivert takım, turuncu kravat | IsıPlus satış müdürü, Kemal Usta'nın eski çırağı | e27 |
| anne | Annen | 58 · kadın | koyu boyalı saç, gözlük | bluz | İzmir'den görüntülü arar, “yetkili servis olsun” | k02 |

## Sandıktan Babam Çıktı (`sandik`) · Gündelik hayat · mahalle seçimi komedisi
Kapak önerisi: akşamüstü, Kuzguncuk'ta ahşap evlerin arasında üçüncü kat balkonu; bıyıklı, 1994 model geniş kravatlı emekli postacı Tahsin
elinde çorba kepçesiyle mahalleye bağırıyor, arkasında unlu önlüklü Nuran gözleme tepsisiyle gülüyor; duvarlarda mor fonlu seçim afişleri.
Plan karakterleri: `tahsin` (kahkaha), `nuran` (gulumse).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| tahsin | Baban Tahsin | 64 · erkek | gri saç, kalın bıyık | gömlek, yelek; kampanyada geniş eski kravatlı takım | emekli postacı, her kapıyı bilir, inatçı, saf | e27 |
| nuran | Annen Nuran | 60 · kadın | koyu saç topuz | bluz, unlu önlük | gözlemeci, pratik, kampanyanın gizli beyni | k02 |
| cevdet | Muhtar Cevdet | 58 · erkek | koyu saç, bıyık | lacivert ceket; kehribar tespih | 18 yıllık muhtar ve bakkal, yorgun, kaypak | e13 |
| deniz | Deniz | 27 · kadın | uzun koyu saç | keten ceket; gece eşofman | influencer aday, sonradan gelme, vicdanlı | k15 |
| oguz | Oğuz | 32 · erkek | kısa sakal, toprak eller | iş gömleği | marangoz, bostan gönüllüsü, az konuşur | e08 |
| hayriye | Hayriye Teyze | 75 · kadın | bembeyaz topuz | hırka; kucağında kedi Bülbül | mahallenin en eski seçmeni, tavlacı | k22 |
| semih | Semih | 16 · erkek | kapüşonlu, kulaklıklı | kapüşonlu sweatshirt | kahvecinin oğlu, kampanyanın rapçi sosyal medya müdürü | e20 |
| murat | Müteahhit Murat | 50 · erkek | jöleli saç, beyaz dişler | lacivert takım, turuncu kravat | rezidans müteahhidi, baklava rüşvetçisi | e24 |
| aysen | Ayşen Hanım | 45 · kadın | gözlüklü, topuz | ceket | ilçe seçim kurulu memuru, sabrı az ama adil | k07 |

## Kedi Gitti, Fidye Geldi (`kedi`) · Gizem · polisiye komedi
Kapak önerisi: gece, Sarıyer'de bembeyaz ahşap bir yalının açık penceresinde rüzgârla uçuşan perde; pervazda uzun beyaz bir tüy; önde
siyah takımlı, beyaz eldivenli yaşlı uşak Nihat şaşkın, yanında topuzlu, kocaman gözlüklü Begüm Hanım; uzakta kırmızı-beyaz deniz feneri.
Plan karakterleri: `nihat` (saskin), `begum` (gulumse). (Kedi Sultan Mahmut: beyaz uzun tüylü Van kedisi, bir göz mavi bir göz kehribar.)

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| begum | Begüm Hanım | 58 · kadın | sarı boyalı saç topuz, kocaman gözlük | lila şal, palto | sosyete, kırk maddelik kedi listesi, dramatik | k02 |
| nihat | Uşak Nihat Bey | 70 · erkek | beyaz saç, dimdik | siyah takım, beyaz eldiven | kırk yıllık uşak, sadık, sırrı var | e27 |
| ali | Dr. Ali | 35 · erkek | ıslak koyu saç | yeşil veteriner önlüğü, lastik çizme | barınak veterineri, şefkatli, esprili | e30 |
| tolga | Komiser Yardımcısı Tolga | 33 · erkek | kısa saç, kızarık burun | sivil ceket | kedi alerjili polis, keskin | e07 |
| fikriye | Fikriye Teyze | 70 · kadın | gri topuz | balıkçı yaka kazak, pazar arabası | sahildeki kırk kedinin annesi, 200 teyzelik ağ | k09 |
| can | Can | 30 · erkek | sarı saç | beyaz keten gömlek, altın saat | Begüm'ün yeğeni, borçlu, fidyeci | e08 |
| lara | Lara | 26 · kadın | pembe saç | pembe ceket | rakip kedi influencer'ı, kedisi Lady Fıstık | k15 |
| necmi | Pire Necmi | 50 · erkek | bıyık, kasket | kedi tüylü hırka | “kiralık kedi” işleten eski kedi hırsızı | e24 |

## Yanlış Çanta, Doğru Durak (`canta`) · Gerilim · romantik komedi
Kapak önerisi: akşam, yağmurlu Mecidiyeköy metrobüs peronu; kırmızı stop lambalarının önünde kalabalık, yerde devrilmiş bir pazar arabası ve
yuvarlanan mandalinalar; ön planda koyu yeşil ceketli Kuzey, askısı gri bantlı siyah sırt çantasını tutarak şaşkın bakıyor; yanında bembeyaz
topuzlu, mor hırkalı Sabahat Teyze elinde eski bir tuşlu telefonla gülümsüyor (telefonun arkasında bantlı bir kâğıt: “SAVCI BEY ARARSA AÇ”).
Işık: gece, ıslak zeminde kırmızı yansımalar. Plan karakterleri: `kuzey` (saskin), `sabahat` (gulumse).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| kuzey | Kuzey | 31 · erkek | dağınık koyu saç, uykusuz gözler | koyu yeşil ceket, siyah tişört, belinde gri bant; finalde lacivert gala takımı | dizi setinde ışıkçı, kuru espri, babaannesine düşkün | e25 |
| duru | Duru | 27 · kadın | kızıl-kahve uzun saç, çoğu zaman toplu | çağrı merkezi kıyafeti, mor hırka ve şal (teyze kostümü), gri sade ceket | çağrı merkezinde yan masa, tiyatro okulu yarım, ses taklitçisi | k11 |
| sabahat | Sabahat Teyze | 74 · kadın | bembeyaz sıkı topuz, ince gözlük | mor hırka, en üst düğmesi ilikli | emekli terzi, altın günü kasası, dimdik ve gururlu | k02 |
| fusun | Füsun Hanım | 72 · kadın | sarıya boyalı topuz, kırmızı ruj | lacivert elbise (Sabahat dikti) | menekşe meraklısı rakip, iki yıl önce dolandırılmış | k22 |
| rustem | Başkomiser Rüstem | 56 · erkek | kırlaşmış saç, kalın bıyık | kolları sıvalı gömlek, sivilde eşofman ve bere | Dolandırıcılık Büro, yorgun, hep acılı dürüm | e24 |
| serkan | Serkan Bey | 34 · erkek | kısa koyu saç, jöleli | lacivert kravat, beyaz gömlek, elinde tablet | takım lideri, KPI düşkünü, müşteri listesi sızdırıyor | e08 |
| tayfun | Tayfun | 23 · erkek | ince, kısa siyah saç | eşofman, ucuz mont, mavi atkı, ucu bantlı ayakkabı | borçlu kurye, eski işletme öğrencisi | e11 |
| cuneyt | Savcı Bey / Cüneyt Bey | 49 · erkek | kenarları kırlaşmış saç, düzgün tıraş | kömür grisi takım, ince kravat, limon kolonyası | “Savcı Bey” sesi, şebekenin başı, aşırı kibar | e23 |

## Ekmek Almaya Çıkmıştım (`ekmek`) · Gündelik hayat · viral komedi
Kapak önerisi: sabah, Beşiktaş iskelesi; arkada yanaşan bir vapur ve martılar; ön planda kıvırcık saçlı, haki montlu Doruk elindeki tüylü gri
mikrofonu (Pamuk) uzatmış, kahkaha atıyor; yanında sol kaşı unlu, bordo kazaklı, beyaz önlüklü Gamze elinde yeşil harfli bir kâğıt torba
(“Hamdi Fırını · 1979”), gülümsüyor; aralarında yerde sarı, iri, bir kulağı dik bir sokak köpeği ağzında bir somun ekmek (kulağında sarı
belediye küpesi). Kadrajın kenarında lacivert, sarı ördekli bir pijama kolu ve koltuk altı (oyuncu, yüzü görünmez). Işık: erken sabah,
soğuk mavi deniz, sıcak fırın ışığı. Plan karakterleri: `doruk` (kahkaha), `gamze` (gulumse).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| doruk | Doruk | 29 · erkek | uzun boylu, koyu kahve kıvırcık saç | haki mont, kot, cebinden simit sarkar; elinde tüylü gri mikrofon | sokak röportajcısı, meraklı, iyi niyetli, beş parasız | e11 |
| gamze | Gamze | 28 · kadın | koyu kahve uzun saç, kalemle tutturulmuş topuz; kaşında un | bordo kazak, beyaz fırın önlüğü | fırıncının kızı, eski mimar, hesapçı, sert ama sıcak | k25 |
| hamdi | Hamdi Usta | 67 · erkek | bembeyaz saç, beyaz bıyık, kolunda yanık izi | unlu beyaz önlük, eski gömlek | kırk beş yıllık fırıncı, inatçı, az ve öz konuşur | e05 |
| anne | Annen (Nurhan Hoca) | 59 · kadın | koyu kahve topuz, gözlük başının üstünde | mor hırka, ev kıyafeti; elinde tahta kaşık ya da tebeşir | emekli edebiyat öğretmeni, dilbilgisi takıntılı, sonradan fenomen | k11 |
| mujgan | Müjgan Hanım | 48 · kadın | siyah kısa saç, koyu ruj | siyah ceket, siyah pantolon, “Bakiye” yazılı kupa | muhasebe müdürü, buz gibi; gizlice bir milyonluk mizah sayfası | k23 |
| necdet | Necdet Bey | 63 · erkek | gümüş saç | kahverengi takım, gevşek kravat, hep yatakta ayakkabılarıyla | yatak şirketinin patronu, uykusuz, çocuksu, esnaf ruhlu | e24 |
| tuna | Tuna Ergin | 36 · erkek | geriye taranmış siyah saç | renkli takım (bordo/beyaz/altın), altında tişört, altın zincir, beyaz spor ayakkabı | ajans kurucusu, kibar, kaygan, her imzayı üfler | e01 |
| berk | Berk | 22 · erkek | ince, kısa siyah saç | kapüşonlu, boynunda kablolu kulaklık, omzunda kamera | kameraman, kırgın, kadraj dışında kalmış | e02 |
