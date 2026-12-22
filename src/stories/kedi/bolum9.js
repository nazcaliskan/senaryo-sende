import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 9: "Son Vapur"
// Mekânlar: vapur/gece (salon), vapur_guverte/gece, iskele/gece (Anadolu Kavağı), sokak/gece (köprü, Lara'nın arabası), mahzen/gergin (karantina binası, kapı 3), sariyer_sahil/gergin (Anadolu Feneri iskelesi).
// KARAKTERLER: tolga, can, lara, ali, necmi.
// Okunan: gorev_vapur / gorev_karantina, para_gercek / para_sahte, alici_kayit / alici_tolga, delil_tuy, delil_sigorta.
// Bu bölümün bayrakları:
//   canta_takip / canta_birak          (vapur) çantayı alanı takip
//   kafes_bos_ara / kafes_bos_cik      (karantina) boş kafesin önünde
//   tekne_atla / tekne_bagir           Anadolu Feneri iskelesinde Can'ın teknesi
//   fener_can / fener_isaret           Rıfat'ın feneri: Can'ın yüzüne mi, karşı kıyıya işaret mi
// Okunan (yeni): gulf_ifsa / gulf_sessiz (ANF-04), alici_iz / alici_foto, reis_lamba / reis_motor, kilyos_tolga / kilyos_begum. Begüm iskelede kırmızı basit tasmayı ve şalını verir.

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'vapur', mood: 'gece', bolum: 'Bölüm 9 · Son Vapur', on: [], lines: [
      [N, 'Saat 19.40. Sarıyer iskelesi. Son vapur. Motor homurdanıyor. Martılar uyumuş.'],
      [N, 'Rüzgâr kuzeyden. Karadeniz’den. Soğuk. Boğaz kara ve parlak. Karşıda Anadolu Kavağı’nın ışıkları. Daha ötede, karanlıkta, bir fener. Kırmızı. Beyaz. Kırmızı.'],
      [N, 'İskelenin simitçisi tezgâhını topluyor. Son üç simidi sana uzatıyor. “Parası yok” diyor. “Gruptan annem söyledi. Bakıcıya simit verilecek. Aç gitmesin.” Simitler sıcak değil. Ama bu gece bir şey sıcak.'],
      [N, 'Mor spor çantası omzunda bir taş gibi. Etiketi hâlâ sallanıyor. “Spor Dünyası · Sarıyer.” Bir martı çantaya konmaya çalışıyor. Vazgeçiyor. Martı bile bu çantadan bir şey anlamıyor.', 'gorev_vapur'],
      [N, 'Anahtar cebinde. Kapı 3. Demir. Her adımda bacağına vuruyor. Lara’nın arabası iskelenin arkasında, farları kapalı. Lady Fıstık camda. Kulakları dik.', 'gorev_karantina']],
      next: 'i0a' },

    i0a: { set: 'iskele', mood: 'gece', on: ['begum'], tepki: [{ satir: 2, secenekler: [{ t: 'Geri getireceğim.', y: 1, ifade: 'uzgun', cevap: 'Biliyorum. Bu yüzden sana verdim.' }, { t: '(tasmayı cebine koy)', y: 0 }, { t: 'Söz veremem ama.', y: -1, ifade: 'endiseli', cevap: 'Söz isteyen kim?' }] }], lines: [
      [N, 'İskelenin merdivenlerinde topuk sesi. Begüm Hanım. Uzun bir palto, bir şal, başında hiçbir şey. Topuzu bile yapılmamış. Saçları omzunda. Kırk yıldır kimse onu böyle görmemiş.'],
      [N, 'Çantasından bir şey çıkarıyor. Kırmızı, basit, deri bir tasma. Nişantaşı’ndaki pet shop’tan. Sana uzatıyor. Elleri soğuk.'],
      ['begum', 'Altın olan çantada. Kaçıranlar için. Bu senin için. Bulursan bunu tak. Altını hiç takmasın bir daha. Bir kedi bir tasmanın altında ezilmesin.'],
      [N, 'Begüm Hanım arkasına bakıyor. Yalının ışıkları. Bir pencerede Nihat Bey. Sandalyesinde. Elinde bir çay bardağı. İnce belli. Üçüncü zeytini yemiş mi, buradan görünmüyor.'],
      [N, '“Ben gelmiyorum” diyor Begüm Hanım. “Nihat’la bekleyeceğim. Biri beklemeli. Kırk yıl hep o bekledi.” Sonra bir adım yaklaşıyor. Şalını senin boynuna doluyor. “Kuzey rüzgârı” diyor. “Kilyos’tan bilirim.”']],
      next: 'i0b' },

    i0b: { set: 'iskele', mood: 'gece', on: ['fikriye'], tepki: [{ satir: 2, secenekler: [{ t: 'Rıfat Usta efsane!', y: 1, ifade: 'gulumse', cevap: 'Efsane değil. İnatçı.' }, { t: '(fenere bak)', y: 0 }, { t: 'Kırk iki yıl çok ama.', y: -1, ifade: 'uzgun', cevap: 'Kediler için az bile.' }] }], lines: [
      [N, 'İskelenin bankları. Her bankta bir teyze. Her birinin kucağında bir fener. Kapalı. Biri örgü örüyor. Biri simit yiyor. Biri bir kedi taşıma çantası tutuyor. Boş. Hazır.'],
      [N, 'Fikriye Teyze en uçta. Bastonu, bir de Rıfat’ın feneri senin elinde. Seni görünce başını sallıyor. Bir şey söylemiyor. Yanından geçerken fısıldıyor.'],
      ['fikriye', 'Rıfat da çıktı. Teknesiyle. Boğaz’ın ağzında bekleyecek. Motorunu kapatacak. Feneri yakacak. Kırk iki yıl sonra benim için bir şey yapıyor. Kedi için diyor ama.'],
      [N, 'Bir teyze örgüsünü bırakıyor. Telefonuna bakıyor. Grubun son mesajı: “Kilyos hazır. Garipçe hazır. Rumelifeneri hazır. Poyrazköy’de iki kişiyiz ama sayılırız.”'],
      [N, 'Bir başka teyze sana bir poşet uzatıyor. İçinde kurabiye. Kedi şeklinde. “Yolda yersin” diyor. “Bir de kediye. Sultan kurabiye yemez ama. Bilirim. Japon yer. Şımarık.” Teyzeler gülüyor. Bir sürü gülüş, bir sürü fener.'],
      [N, 'Vapurun düdüğü. Bir kere. Uzun. Teyzeler aynı anda başını kaldırıyor. Bir sürü gibi. Fikriye Teyze bastonunu yere vuruyor. “Hadi” diyor. Kime söylediği belli değil.']],
      route: [['gorev_vapur', 'i1v'], ['', 'i1k']] },

    i1v: { set: 'vapur_guverte', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Güverte. Çanta omzunda. Yirmi yolcu. Bir balıkçı, oltasıyla. İki genç, el ele. Bir teyze, pazar arabasıyla. Bir adam, kasketli. Kasketli. Necmi değil. Başka biri. Gazete okuyor. Gece.'],
      [N, 'Tolga salonda. Sivil. Bir gazete. Burnu kızarmış. Sana bakmıyor. Bakıyor.'],
      [N, 'Gazetenin manşeti Tolga’nın yüzünü kapatıyor. “SULTAN SATILIK MI?” Tolga gazeteyi indirip sana bakıyor, yine kaldırıyor. Üç kere. Bir casus filminde değil, bir Kavak vapurundasınız. Herkes Tolga’ya bakıyor.', 'gulf_ifsa'],
      [N, 'Çay ocağından bir çaycı geliyor. Tepsi. “Çay?” Alıyorsun. Çaycı fısıldıyor: “Abla, kasketli adam yarım saattir bir çay içiyor. Soğudu. İçmiyor. Bu adam çay için binmemiş.”'],
      [N, 'Pazar arabalı teyze yanından geçerken göz kırpıyor. Arabasının içinde pırasa yok. Bir fener var. Kapalı. Bir de bir termos. Fikriye Teyze’nin grubundan biri. Gruptan biri her yerde.'],
      [N, 'Arka bank. Boş. Çantayı bırakıyorsun. Bir adım. İki adım. Korkuluğa yaslanıyorsun. Boğaz’a bakıyormuş gibi. Göz ucuyla banka.'],
      [N, 'Vapur kalkıyor. On dakika. Kimse banka yaklaşmıyor. Teyze pazar arabasıyla geçiyor. Durup çantaya bakıyor. “Kimin bu?” diyor. Kimse cevap vermiyor. Teyze devam ediyor.'],
      [N, 'On beşinci dakika. Kasketli adam gazetesini katlıyor. Kalkıyor. Banka yürüyor. Çantayı alıyor. Omzuna atıyor. Merdivene yürüyor. Alt kata. Vapur Anadolu Kavağı’na yanaşıyor.'],
      [N, 'Tolga kalkıyor. Sana bakıyor. Bir işaret. Sen mi takip edeceksin, o mu?']],
      ipucu: 'Bir çanta, bir kasket, bir iskele. Takip edersen bir yüz görürsün. Bırakırsan bir yol görürsün.',
      choices: [
        { t: 'Kasketlinin arkasından in. Yakın dur.', to: 'i1vb', set: 'canta_takip', guven: { tolga: +1 } },
        { t: 'Tolga takip etsin. Sen vapurda kal, Lara’yı ara: “Kavak’a gel.”', to: 'i1vb', set: 'canta_birak', guven: { takip: +1 } }] },

    i1vb: { set: 'iskele', mood: 'gece', on: ['tolga', 'can'], lines: [
      [N, 'Anadolu Kavağı iskelesi. Kasketli iniyor. Sen arkasından. Balık lokantaları, kapanmış. Bir köpek. Kasketli yokuşa sapıyor. Bir araba bekliyor. Kapı açılıyor. İçinde Can. Kasketli çantayı arka koltuğa atıyor.', 'canta_takip'],
      [N, 'Can fermuarı açıyor. Bir deste. Bir deste daha.', 'canta_takip'],
      [N, 'Can bir desteyi çekiyor. Altı beyaz. Kâğıt. Bir tane daha. Kâğıt. Can’ın yüzü değişiyor. Tasma. Altın, taşlı. Can tasmayı görüyor. Elini çekiyor. Yanmış gibi.', 'para_sahte'],
      [N, 'Can desteleri sayıyor. Hepsi gerçek. Sonra tasma. Can tasmayı görüyor. Bir an kıpırdamıyor. Sonra tasmayı torpidoya koyuyor. Dikkatle.', 'para_gercek'],
      [N, 'Araba kalkıyor. Kuzeye. Anadolu Feneri yoluna. Tolga arkandan yetişiyor, nefes nefese. “Plaka?” Söylüyorsun. Tolga telefonunu çıkarıyor. Bir taksi. İkiniz arkasından.', 'canta_takip'],
      [N, 'Tolga kasketliyi takip ediyor. Sen vapurdasın. Vapur dönüş seferine hazırlanıyor. Lara’yı arıyorsun. Lara “beş dakika” diyor. “Kavak’tayım zaten. Karantinadan dönüyorum. Haberler kötü.” Lara’nın arabası iskeleye geliyor. Pembe. Biniyorsun.', 'canta_birak'],
      [N, 'Telefon. Dr. Ali. Karantinadan. Sesi kısık. “Burada değil. Sultan burada değil. Kafes boş. Ama sıcak. Az önce buradaymış.”', 'canta_birak']],
      next: 'i1vc' },

    i1k: { set: 'sokak', mood: 'gece', on: ['lara', 'ali'], lines: [
      [N, 'Lara’nın arabası. Pembe. Köprü. Avrupa’dan Asya’ya. Trafik. Lara kornaya basıyor. Lady Fıstık arka koltukta, taşıma çantasında. Dr. Ali yanında, veteriner çantası kucağında.'],
      ['lara', 'Bu araba bir kedi için ilk defa bu kadar hızlı gidiyor. Lady Fıstık veterinere bile böyle gitmedi.'],
      [N, 'Poyrazköy. Garipçe tabelası. Sonra karanlık bir yol. Orman. Sonra deniz. Sonra bir bina. Taş, iki katlı, pencereleri demirli. Tabelası paslı: “Eski Karantina · Giriş Yasak.”'],
      [N, 'Arka taraf. Bir iskele. Çürük tahta. Bir kapı. Üstünde boyayla bir rakam: 3.'],
      [N, 'Anahtar cebinde. Demir, soğuk. Kilit paslı. Anahtar dönüyor. Gıcırtı. Kapı açılıyor.'],
      [N, 'Köprünün ortasında radyo haberleri. “Ünlü kedi Sultan Mahmut’un kaçırıldığı iddiaları sosyal medyada gündem. Bir uluslararası şebekenin adı geçiyor.” Lara radyoyu kapatıyor. “Benim yüzümden” diyor. “Ya da benim sayemde. Yarın belli olur.”', 'gulf_ifsa'],
      [N, 'Dr. Ali arka koltukta, çantasının fermuarını açıp kapatıyor. Açıp kapatıyor. Lady Fıstık ona bakıyor. Dr. Ali duruyor. “Ameliyattan önce de böyle yaparım” diyor. “Kimse görmez. Fıstık gördü. Şimdi bir kedi beni biliyor.”']],
      next: 'i1kx' },

    i1kx: { set: 'sokak', mood: 'gece', on: ['ali', 'lara'], lines: [
      [N, 'Karantinanın arka yolu. Arabayı uzağa park ediyorsunuz. Yürüyerek. Orman. Bir baykuş. Uzakta köpekler.'],
      [N, 'Lara topuklularını çıkarmış, elinde tutuyor. Çorapla yürüyor. Dikenler. Bir şey demiyor. Lady Fıstık arabada kaldı. “Bu iş ona göre değil” dedi.'],
      [N, 'Dr. Ali fenerini kısıyor. Bir duvar. Eski, taş, yer yer yıkık. Duvarın üstünde cam kırıkları. Dr. Ali çantasından bir battaniye çıkarıyor. Camların üstüne seriyor. “Bunu köpek yakalamak için taşırım” diyor. “İlk defa insan için.”'],
      [N, 'Duvarın öbür tarafında bir bekçi kulübesi. Işık yanık. İçinde bir bekçi. Uyuyor. Kucağında bir köpek. O da uyuyor. Lara fısıldıyor: “İkisi de horluyor.”'],
      [N, 'Lara fısıldıyor. “Bekçi uyuyorsa köpek de uyur” diyor. “Benim teyzem böyle derdi. Teyzem hiç bekçi görmedi ama.” Dr. Ali gülmemek için dudağını ısırıyor. Battaniyeyi duvarın üstüne atıyor.']],
      next: 'i1ky' },

    i1ky: { set: 'sokak', mood: 'gece', on: ['ali', 'lara'], tepki: [{ satir: 3, secenekler: [{ t: 'Kurabiye diplomasisi!', y: 1, ifade: 'kahkaha', cevap: 'Teyzelerin silahı bu.' }, { t: '(nefesini tut)', y: 0 }, { t: 'Lara, dikkat et!', y: -1, ifade: 'endiseli', cevap: 'Dikkat ediyorum. Köpek de.' }] }], lines: [
      [N, 'Duvarın üstündesiniz. Battaniye camları örtüyor. Bekçinin köpeği bir gözünü açıyor. Sonra öbürünü. Kulakları kalkıyor. Hırlamaya hazırlanıyor.'],
      [N, 'Lara cebinden bir paket çıkarıyor. Teyzelerin kurabiyesi. Bir tane atıyor. Köpek kurabiyeye bakıyor. Sonra Lara’ya. Kurabiyeyi alıyor. Yiyor.'],
      [N, 'Bir kurabiye daha. Köpek kuyruğunu sallıyor. Üçüncüde köpek duvarın dibine geliyor. Başını kaldırıyor. Bekliyor. Bekçi horlamaya devam ediyor.'],
      ['lara', 'Gördün mü? Gruptaki teyzeler “kurabiyesiz operasyon olmaz” dedi. Haklıymışlar. Ben bunu hikâyeme koyacağım. Sonra. Çok sonra.'],
      [N, 'Dr. Ali duvardan iniyor. Köpek onu kokluyor. Barınak kokusunu tanıyor. Kuyruğunu daha hızlı sallıyor. Dr. Ali köpeğin kulağının arkasını kaşıyor. Köpek yere yatıyor. Teslim.']],
      next: 'i1kc' },

    i1kc: { set: 'mahzen', mood: 'gergin', on: ['ali', 'lara'], tepki: [{ satir: 3, secenekler: [{ t: 'Lara, sessize al!', y: 0, ifade: 'endiseli', cevap: 'Aldım! Aldım!' }, { t: '(nefesini tut)', y: 0 }, { t: 'Kim arıyor ya?', y: 1, ifade: 'utangac', cevap: 'Annem. Her zaman annem.' }] }], lines: [
      [N, 'Bir koridor. Taş zemin. Duvarlarda eski bir yazı, yarısı silinmiş: “Karantina · Giriş yasaktır · 1931.” Fenerinin ışığında tozlar uçuşuyor. Bir yerde su damlıyor.'],
      [N, 'Koridorun sonunda bir sürgülü kapı. Metal. Dr. Ali eliyle dokunuyor. “Bu” diyor. “Eksperin kaydındaki ses. Bu kapı.” Kapıyı itiyor. Kapı sıkışıyor. Sonra bağırarak açılıyor. Düüüt değil. Gıııc.'],
      [N, 'Lara’nın telefonu çalıyor. Koridorda bir arabesk. Sonuna kadar açık. Lara telefonu düşürüyor, yakalıyor, düşürüyor. Dr. Ali gözlerini kapatıyor.'],
      ['lara', 'Annem! Yine annem! Kadın her operasyonumda arıyor. Doğum günümde aramaz, kedi kurtarırken arar.'],
      [N, 'Lara telefonun ekranına bakıyor. Bir bildirim daha. Pembe nokta. Kıpırdıyor. Çok yakın. Bu binanın içinde. Lara ekranı sana çeviriyor. Yüzü bembeyaz. “Lady Fıstık” diyor. “Yani alıcı. Burada. Üst katta.”', 'alici_iz'],
      [N, 'Yukarıdan ayak sesleri. Ağır. Biri koridorun başına geliyor, sonra vazgeçip uzaklaşıyor. Bir kapı. Bir motor. Araba uzaklaşıyor. Pembe nokta haritada kayıyor. Kuzeye. İskeleye.', 'alici_iz'],
      [N, 'Duvarda bir etiket. Bir kafesin üstünde, boş. “ANF-04.” Lara fısıldıyor: “Dördüncü kafes. Burası. Benim çözdüğüm kod.” Kafesin tabanında beyaz tüyler. Bir avuç.', 'gulf_sessiz'],
      [N, 'Dr. Ali eğiliyor. Tüylerden bir tane alıyor. Fenerin ışığına tutuyor. Uzun, beyaz, ipeksi. “Van” diyor. “Bunu barınakta da gördüm, Can’ın arabasında da. Aynı kedi. Az önce buradaydı.”']],
      next: 'i1kb' },

    i1kb: { set: 'mahzen', mood: 'gergin', on: ['ali', 'lara'], lines: [
      [N, 'İçeride karanlık. Feneri açıyorsun. Kafesler. Yirmi. Otuz. Her birinde bir hayvan. Bir papağan. İki tilki. Bir Bengal kedisi. Bir kaplumbağa. Hepsi bir etiketle. “DXB.” “DOH.” “RUH.”'],
      [N, 'Dr. Ali kafeslere bakıyor. Yüzü bembeyaz. “Bunlar kaçak” diyor. “Hepsi. Bir şebeke. Sultan sadece biri.”'],
      [N, 'Bir kafesin üstünde tanıdık bir etiket. İngilizce, tek kelime: “Gulf.” Beşiktaş’taki bodrumda gördüğün etiketin aynısı. Tolga’nın dosyası bu gece kalınlaşacak.', 'tavsan_ihbar'],
      [N, 'En köşede bir kafes. Büyük. Temiz. Bir ipek yastık. Bir porselen kâse, altın şeritli. Bir etiket: “DXB · VIP.” Kafes boş.'],
      [N, 'Dr. Ali kafesin tabanına elini koyuyor. “Sıcak” diyor. “Beş dakika. Belki on. Buradaydı.”'],
      [N, 'Kafesin tabanında bir şey. Küçük, metal, kanlı bir şey. Bir çip. Bir pirinç tanesi büyüklüğünde. Ensesinden çıkarılmış. Dr. Ali çipi alıyor. Bir cımbızla. Yüzü değişiyor. “Kötü bir veteriner” diyor. “Çok kötü.”'],
      [N, 'Dışarıdan bir motor sesi. İskeleden. Bir tekne.']],
      ipucu: 'Bir boş kafes ve bir motor sesi. Burada kalırsan bu hayvanlar kurtulur. Çıkarsan Sultan’a bir adım daha yaklaşırsın.',
      choices: [
        { t: 'Lara’ya: “Bu hayvanları fotoğrafla, Tolga’ya gönder.” Sen dışarı koş.', to: 'i1z', set: 'kafes_bos_cik', guven: { takip: +1 } },
        { t: 'Kafesleri açmaya başla. Dr. Ali’yle. Bir kafes, bir kafes daha.', to: 'i1z', set: 'kafes_bos_ara', guven: { ali: +2 } }] },

    i1vc: { set: 'iskele', mood: 'gece', on: ['tolga'], tepki: [{ satir: 2, secenekler: [{ t: 'Kediler de bizden!', y: 1, ifade: 'kahkaha', cevap: 'Hapşu! Bizden olsunlar.' }, { t: '(kedileri say)', y: 0 }, { t: 'Kedileri kovala.', y: -1, ifade: 'endiseli', cevap: 'Kovalarsak ses olur.' }] }], lines: [
      [N, 'Anadolu Kavağı iskelesi. Balık lokantalarının ışıkları sönmüş. Ama iskelenin kedileri uyumamış. Yedi tane. Simit kokusunu almışlar. Arkandan yürüyorlar. Bir alay gibi.'],
      [N, 'Tolga yanına geliyor. Burnu kıpkırmızı. Yedi kediye bakıyor. Yedi kedi ona bakıyor. Tolga’nın gözleri sulanıyor. Alerji mi, duygu mu, kimse sormuyor.'],
      ['tolga', 'Sekiz yıllık polislik. Ben bir şebeke takip ediyorum, arkamda yedi kedi var. Raporda bunu nasıl yazacağım? Yanımda yedi sivil destek. Hepsi tüylü.'],
      [N, 'Tolga telefonuna bakıyor. Plaka sorgusu. “Araç kiralık” diyor. “Kiralayan Can B. Kart aynı kart. Kilyos’taki kokteyli ödeyen kart. Bu adam her şeyi aynı kartla yapıyor. Suç bile.”', 'kilyos_tolga'],
      [N, 'Tolga telefonuna bakıyor. Plaka sorgusu. “Araç kiralık” diyor. “Kiralayan bir şirket. Gulf diye başlıyor. Sigortası da onlarda. Her şey kâğıt üstünde, kedi hariç.”', '!kilyos_tolga'],
      [N, 'Simitlerin sonuncusunu yedi kediye bölüyorsun. Yedi parça. Kediler kavga etmiyor. Her biri kendi parçasını alıp karanlığa çekiliyor. Bir tanesi kalıyor. Beyaz. Ama Sultan değil. Kuyruğu kısa. Arkandan geliyor biraz. Sonra o da gidiyor.']],
      next: 'i1w' },

    i1w: { set: 'sokak', mood: 'gece', on: ['tolga?canta_takip', 'lara?canta_birak'], lines: [
      [N, 'Taksi. Şoför genç. Aynada sana bakıyor. “Siz Sultan’ın bakıcısı değil misiniz?” diyor. “Annem gruptan. Şu an Garipçe’de, elinde fener. Babam kızıyor, annem dinlemiyor.”', 'canta_takip'],
      [N, 'Tolga öne eğiliyor. “Öndeki arabayı kaybetme” diyor. Şoför gülüyor. “Abi, bu yolda kaybolacak yer yok. Tek yol. Ya denize gidersin ya ormana.” Gaza basıyor.', 'canta_takip'],
      [N, 'Pembe araba. Lara direksiyonda. Lady Fıstık arka koltukta, K9 yelekli. Telefonundan Tolga’nın konumu bir mavi nokta. Kuzeye kayıyor.', 'canta_birak'],
      [N, 'Lara bir viraj alıyor. Lastikler bağırıyor. “Ehliyetimi bir kediyi kurtarırken kaybedersem” diyor, “hikâyemde bunu da anlatırım.”', 'canta_birak'],
      [N, 'Telefonunda Begüm Hanım’ın mesajı. “Çanta alındı mı?” Yazıyorsun: “Alındı.” Üç nokta. Bir dakika. Sonra: “Tasmayı gördü mü?” Ne yazacağını bilmiyorsun. “Gördü” yazıyorsun.'],
      [N, 'Bir mesaj daha. Bu sefer Nihat Bey’in telefonundan, ama Begüm Hanım yazmış. Belli. Noktalama yok, büyük harf yok. “nihat çay yaptı. ben üç zeytin yedim. sultan gelince dört.”'],
      [N, 'Telefonu cebine koyuyorsun. Boynunda Begüm Hanım’ın şalı. Lavanta ve naftalin kokuyor. Kırk yıllık bir dolabın kokusu. Rüzgâr şalı uçurmaya çalışıyor. Bırakmıyorsun.'],
      [N, 'Begüm Hanım’ın son mesajı. Bir kalp değil. Bir kedi değil. Bir kelime: “İyi.”']],
      next: 'i1x' },

    i1x: { set: 'sokak', mood: 'gece', on: ['lara', 'tolga'], lines: [
      [N, 'Poyrazköy yolu. Karanlık. Farlar ağaçları yalıyor. Bir tilki yolun ortasında. Fren. Tilki bakıyor. Geçiyor.'],
      [N, 'Taksinin arka koltuğu. Tolga öne eğilmiş, şoföre yol tarif ediyor. Önde Can’ın arabasının stop lambaları. Kırmızı. Yüz metre.', 'canta_takip'],
      [N, 'Lara’nın arabası. Lady Fıstık arka koltukta tıslıyor. Tilkiye mi, gecenin kendisine mi.', 'canta_birak'],
      [N, 'Telefonda Fikriye Teyze’nin grubu. Fotoğraflar. Fenerler. Kıyı boyunca. Teyzeler sabahlıkla. Biri bir şemsiye tutuyor, yağmur yok ama tutuyor. Biri torununu getirmiş. Biri köpeğini.'],
      [N, 'İki yüz teyze. Gece dokuzda. Bir kedi için.'],
      [N, 'Yolun sonunda deniz. Bir iskele. Bir tekne. Motoru çalışıyor.'],
      [N, 'Lara’nın telefonunda pembe nokta. Durmuş. Anadolu Feneri’nin iskelesine yakın. Lara gaza basıyor. “Lady Fıstık bizi bekliyor” diyor. “Yani alıcı. Yani pislik. Hepsi aynı nokta artık.”', 'alici_iz'],
      [N, 'Bir viraj daha. Ağaçların arasından fener görünüyor. Anadolu Feneri. Kırmızı beyaz. Dönen ışığı ormanı bir aydınlatıyor, bir karanlığa bırakıyor. Her dönüşte biraz daha yakın.']],
      next: 'i1z' },

    i1z: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Karantinanın arkasındaki yol. Denize iniyor. Kayalar. Rüzgâr. Feneri yakıyorsun. Rıfat Usta’nın fenerini. Ağır, sarı bir ışık.'],
      [N, 'Kafesler açılıyor. Bir papağan uçmuyor, Dr. Ali’nin omzuna konuyor. Tilkiler kaçmıyor, köşeye büzülüyor. Dr. Ali “Yavaş” diyor. “Hepsi yavaş.” Lara her kafesin fotoğrafını çekiyor. Tolga’ya gönderiyor.', 'kafes_bos_ara'],
      [N, 'Boğaz’ın ağzında, denizin ortasında, bir ışık yanıyor. Küçük, sarı. Bir tekne. Motoru kapalı. Bir adam ayakta, elinde bir fener. Senin fenerine cevap veriyor. Bir kere, iki kere.'],
      [N, 'Rıfat Usta. “Fikriye” adlı tekne. Boğaz’ın ağzında. Kırk iki yıl sonra.'],
      [N, 'Karşı kıyıda, Rumelifeneri’nde, bir ışık daha yanıyor. Sonra bir tane daha. Sonra on tane. Teyzeler. Kıyı boyunca. Bir zincir. Bir ışık yolu. Denizin üstünden bakan biri için bir harita.'],
      [N, 'Aşağıda, iskelede, bir motor sesi. Bir tekne. Hızlı, beyaz. Birinin sesi. Kızgın. Can.'],
      [N, 'Lara feneri senin elinden alıyor bir an. Kendi telefonunun ışığını da yakıyor. Sonra Lady Fıstık’ın tasmasındaki küçük ışığı. Üç ışık. “Benden de olsun” diyor. “Bir buçuk milyon takipçi. Bu gece bir tanesi bile izlemiyor. İyi.”', 'gorev_karantina'],
      [N, 'Telefonun titriyor. Gruptan bir video. Rumelifeneri. Hasan Reis’in kulübesinin önü. Bir teyze kameraya fısıldıyor: “Bir de Necmi var burada. Kasketli. Kediler ona çok alışkın. Hiç sevmedim. Ama fener tutuyor.”']],
      next: 'i1zb' },

    i1zb: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Bir ses rüzgârla geliyor. İskeleden. Can bağırıyor, telefona. “Ne demek uçak yok? Ne demek kafes alınmıyor? Ben parasını ödedim!” Bir küfür. Telefon kayalara çarpıyor.', 'alici_foto'],
      [N, 'İskelenin başında bir araba duruyor. Farlar Can’ın üstünde. Gulf Pets’in adamı iniyor. Ceketinin astarında, kendisi bilmeden, bir pembe nokta. “Deal is off” diyor. “Bütün polisler bizi arıyor. Sen bir kediyi bile saklayamıyorsun.” Arabasına biniyor. Gidiyor.', 'alici_iz'],
      [N, 'Boğaz’ın ağzında, Rıfat Usta’nın teknesinin yanında bir motor daha öksürüyor. Hasan Reis. Pruvasında bir projektör. Akünün bütün gücü. Deniz bir anda gündüz gibi.', 'reis_motor'],
      [N, 'Karşı kıyıda, Rumelifeneri’nde, kırmızı teknenin pruvasında küçük, sarı bir alev. Bir gaz lambası. Yedi yıl önce bir yavrunun gördüğü ışık. Sabit. Yanıp sönmüyor.', 'reis_lamba'],
      [N, 'Elindeki fener ağır. Rıfat Usta’nın feneri. Pili yeni. Aşağıda Can teknesinin başında, bir taşıma çantası, kızgın bir miyav. Feneri nereye tutacaksın?']],
      ipucu: 'Bir ışık bir adamın gözünü alır; bir ışık bir kediye yol gösterir. Aynı fener, iki iş.',
      choices: [
        { t: 'Feneri Can’ın yüzüne tut. Gözünü al.', to: 'i2', set: 'fener_can', guven: { tolga: +1 } },
        { t: 'Feneri karşı kıyıya çevir. Yak, söndür, yak.', to: 'i2', set: 'fener_isaret', guven: { begum: +1 } }] },

    i2: { set: 'sariyer_sahil', mood: 'gergin', on: ['can'], lines: [
      [N, 'Anadolu Feneri iskelesi. Gece dokuz. Karantinanın arkasındaki iskele. Bir tekne. Hızlı, beyaz. Motoru çalışıyor. İskelede Can. Elinde bir taşıma çantası. Çantanın içinden bir ses. Bir miyav. Kızgın, uzun, kraliyet.'],
      [N, 'Can seni görüyor. Fenerin ışığı yüzünde. Kırmızı. Beyaz. Kırmızı.'],
      [N, 'Senin fenerin de yüzünde. Sarı. Can elini gözüne siper ediyor. Bir adım geri gidiyor. Halata takılıyor. Neredeyse düşüyor. “Söndür şunu!” diye bağırıyor.', 'fener_can'],
      [N, 'Senin fenerin karşı kıyıda. Yak. Söndür. Yak. Rumelifeneri’nden bir ışık cevap veriyor. Sonra bir tane daha. Can arkasına bakıyor. Bütün kıyı yanıp sönüyor. “Bunlar ne?” diyor. “Teyzeler” diyorsun.', 'fener_isaret'],
      ['can', 'Bakıcı! Her yerdesin! Bir kedi bakıcısı benim hayatımı mahvetti. Teyzem bile bu kadar uğraşmazdı.'],
      ['can', 'Biliyor musun, bu kedi benden çok takipçiye sahip. Benden. Ben bir insanım. Diplomam var. Kedi bir şey yapmıyor, yatıyor. Bir milyon kişi yatışını beğeniyor.'],
      [N, 'Can bir an duruyor. Sesi değişiyor. “Teyzem biliyor mu?” diyor. “Kilyos’u. İzmir değil. Biliyor mu?” Cevap vermiyorsun. Vermene gerek kalmıyor. Can’ın yüzünde bir çocuk. Kumdan kalesi yıkılmış.', 'kilyos_begum'],
      [N, 'Tolga yokuştan koşarak iniyor. Burnu kızarmış. Silahı yok. Sadece bir rozet ve bir mendil.', 'canta_takip'],
      [N, 'Dr. Ali karantinanın kapısında. Kucağında bir tilki yavrusu. Kafesten çıkardığı. Ne yapacağını bilmiyor.', 'kafes_bos_ara'],
      [N, 'Can çantayı tekneye atıyor. Kendisi de atlıyor. Halatı çözüyor. Tekne iskeleden ayrılıyor. Bir metre. İki metre.'],
      [N, 'Taşıma çantası teknenin kıçında. Fermuarı yarı açık. Bir beyaz pati dışarıda. Bir mavi göz. Bir kehribar göz. Fenerin ışığında.']],
      ipucu: 'Bir tekne, bir metre, bir kedi. Atlamak deli işi. Bağırmak bir şans.',
      choices: [
        { t: 'Koş. Atla. Teknenin kıçına.', to: 'i2b', set: 'tekne_atla', guven: { begum: +1 } },
        { t: 'Bağır. “Sultan!” Bütün sesinle.', to: 'i2b', set: 'tekne_bagir', guven: { takip: +1 } }] },

    i2b: { set: 'sariyer_sahil', mood: 'gergin', on: ['can', 'tolga'], son: true, lines: [
      [N, 'Koşuyorsun. İskelenin ucu. Atlıyorsun. Bir saniye havada. Teknenin kıçına düşüyorsun. Dizin çarpıyor. Can dönüyor. Bağırıyor. Tekne sallanıyor. Çanta kayıyor. Fermuar tamamen açılıyor.', 'tekne_atla'],
      [N, '“Sultan!” Sesin fenerin kayalarında yankılanıyor. Çantanın içinde bir şey kıpırdıyor. Bir baş. Kulaklar dik. Sultan sesini duydu. Sultan seni tanıdı. Ya da sadece adını.', 'tekne_bagir'],
      [N, 'Bir beyaz şey çantadan fırlıyor. Bir sıçrayış. Teknenin kenarına. Can uzanıyor. Yakalayamıyor.'],
      [N, 'Can’ın gözleri hâlâ fenerin ışığından kamaşık. Kediyi değil, beyaz bir lekeyi görüyor. Eli boşluğa kapanıyor. Bir avuç rüzgâr.', 'fener_can'],
      [N, 'Sultan teknenin kenarında bir an duruyor. Başını kaldırıyor. Karşı kıyıya bakıyor. Yanıp sönen ışıklara. Sağ kulağı arkaya yatık. Korkuyor. Ama bakıyor.', 'fener_isaret'],
      [N, 'Sultan suya atlıyor.'],
      [N, 'Karadeniz’in ağzında, gece dokuzda, bir kedi denize atlıyor. Bir Van kedisi. Van kedileri yüzer. Biliyor musun? Yüzer.'],
      [N, 'Bir beyaz baş suyun üstünde. Fenerin ışığında. Kırmızı. Beyaz. Kırmızı. Sonra karanlık. Bir dalga.'],
      [N, 'Can teknenin direksiyonunda donup kalmış. Tekne boşta dönüyor. Tolga iskelenin ucunda. Bağırıyor: “Motoru durdur!” Can durduruyor. Ellerini kaldırıyor. Ağlıyor. “Ben sadece borcumu ödeyecektim” diyor. “Kedi... kedi neden atladı?”'],
      [N, 'Hasan Reis’in projektörü suyu tarıyor. Bir sağa, bir sola. Bir an beyaz bir şey parlıyor. Sonra dalga. Hasan Reis bağırıyor: “Gördüm! Kuzeybatı! Yüzüyor!” Sonra rüzgâr sesi yutuyor.', 'reis_motor'],
      [N, 'Karşı kıyıda kırmızı teknenin lambası. Sabit. Küçük. Bir kedinin göreceği kadar. Bir insanın gözden kaçıracağı kadar. Dalgaların arasında bir an kayboluyor, sonra yine orada.', 'reis_lamba'],
      [N, 'Suyun üstü boş. Fener dönüyor. Bir ışık huzmesi. Boğaz’ın ağzı. Karşı yaka. Rumelifeneri. Bir kilometre. Belki fazla.'],
      [N, 'Tolga Can’ın bileğine kelepçe takıyor. Bir tane var. Öbür ucunu kendi bileğine takıyor. “Yedek yok” diyor. “Pazar akşamı. Bütçe.” Can itiraz etmiyor. Denize bakıyor. İkisi de denize bakıyor.'],
      [N, 'Telefonun titriyor. Nihat Bey. Hiç mesaj atmaz. Atmış. “Rumelifeneri’ndeyim. Necmi getirdi beni. Kırmızı teknenin altına bir kâse koydum. Bekliyorum.”']],
      gelecek: 'Final: bir gece, bir kilometre deniz, bir kırmızı tekne, bir porselen kâse ve yedi yıl önce aynı yerde bulunmuş bir kedi.' }
  }
};
