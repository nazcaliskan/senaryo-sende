import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 9: "Son Vapur"
// Mekânlar: vapur/gece (salon), vapur_guverte/gece, iskele/gece (Anadolu Kavağı), sokak/gece (köprü, Lara'nın arabası), mahzen/gergin (karantina binası, kapı 3), sariyer_sahil/gergin (Anadolu Feneri iskelesi).
// KARAKTERLER: tolga, can, lara, ali, necmi.
// Okunan: gorev_vapur / gorev_karantina, para_gercek / para_sahte, alici_kayit / alici_tolga, delil_tuy, delil_sigorta.
// Bu bölümün bayrakları:
//   canta_takip / canta_birak          (vapur) çantayı alanı takip
//   kafes_bos_ara / kafes_bos_cik      (karantina) boş kafesin önünde
//   tekne_atla / tekne_bagir           Anadolu Feneri iskelesinde Can'ın teknesi

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'vapur', mood: 'gece', bolum: 'Bölüm 9 · Son Vapur', on: [], lines: [
      [N, 'Saat 19.40. Sarıyer iskelesi. Son vapur. Motor homurdanıyor. Martılar uyumuş.'],
      [N, 'Rüzgâr kuzeyden. Karadeniz’den. Soğuk. Boğaz kara ve parlak. Karşıda Anadolu Kavağı’nın ışıkları. Daha ötede, karanlıkta, bir fener. Kırmızı. Beyaz. Kırmızı.']],
      route: [['gorev_vapur', 'i1v'], ['', 'i1k']] },

    i1v: { set: 'vapur_guverte', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Güverte. Çanta omzunda. Yirmi yolcu. Bir balıkçı, oltasıyla. İki genç, el ele. Bir teyze, pazar arabasıyla. Bir adam, kasketli. Kasketli. Necmi değil. Başka biri. Gazete okuyor. Gece.'],
      [N, 'Tolga salonda. Sivil. Bir gazete. Burnu kızarmış. Sana bakmıyor. Bakıyor.'],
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
      next: 'i1x' },

    i1k: { set: 'sokak', mood: 'gece', on: ['lara', 'ali'], lines: [
      [N, 'Lara’nın arabası. Pembe. Köprü. Avrupa’dan Asya’ya. Trafik. Lara kornaya basıyor. Lady Fıstık arka koltukta, taşıma çantasında. Dr. Ali yanında, veteriner çantası kucağında.'],
      ['lara', 'Bu araba bir kedi için ilk defa bu kadar hızlı gidiyor. Lady Fıstık veterinere bile böyle gitmedi.'],
      [N, 'Poyrazköy. Garipçe tabelası. Sonra karanlık bir yol. Orman. Sonra deniz. Sonra bir bina. Taş, iki katlı, pencereleri demirli. Tabelası paslı: “Eski Karantina · Giriş Yasak.”'],
      [N, 'Arka taraf. Bir iskele. Çürük tahta. Bir kapı. Üstünde boyayla bir rakam: 3.'],
      [N, 'Anahtar cebinde. Demir, soğuk. Kilit paslı. Anahtar dönüyor. Gıcırtı. Kapı açılıyor.']],
      next: 'i1kx' },

    i1kx: { set: 'sokak', mood: 'gece', on: ['ali', 'lara'], lines: [
      [N, 'Karantinanın arka yolu. Arabayı uzağa park ediyorsunuz. Yürüyerek. Orman. Bir baykuş. Uzakta köpekler.'],
      [N, 'Lara topuklularını çıkarmış, elinde tutuyor. Çorapla yürüyor. Dikenler. Bir şey demiyor. Lady Fıstık arabada kaldı. “Bu iş ona göre değil” dedi.'],
      [N, 'Dr. Ali fenerini kısıyor. Bir duvar. Eski, taş, yer yer yıkık. Duvarın üstünde cam kırıkları. Dr. Ali çantasından bir battaniye çıkarıyor. Camların üstüne seriyor. “Bunu köpek yakalamak için taşırım” diyor. “İlk defa insan için.”'],
      [N, 'Duvarın öbür tarafında bir bekçi kulübesi. Işık yanık. İçinde bir bekçi. Uyuyor. Kucağında bir köpek. O da uyuyor. Lara fısıldıyor: “İkisi de horluyor.”']],
      next: 'i1kb' },

    i1kb: { set: 'mahzen', mood: 'gergin', on: ['ali', 'lara'], lines: [
      [N, 'İçeride karanlık. Feneri açıyorsun. Kafesler. Yirmi. Otuz. Her birinde bir hayvan. Bir papağan. İki tilki. Bir Bengal kedisi. Bir kaplumbağa. Hepsi bir etiketle. “DXB.” “DOH.” “RUH.”'],
      [N, 'Dr. Ali kafeslere bakıyor. Yüzü bembeyaz. “Bunlar kaçak” diyor. “Hepsi. Bir şebeke. Sultan sadece biri.”'],
      [N, 'En köşede bir kafes. Büyük. Temiz. Bir ipek yastık. Bir porselen kâse, altın şeritli. Bir etiket: “DXB · VIP.” Kafes boş.'],
      [N, 'Dr. Ali kafesin tabanına elini koyuyor. “Sıcak” diyor. “Beş dakika. Belki on. Buradaydı.”'],
      [N, 'Kafesin tabanında bir şey. Küçük, metal, kanlı bir şey. Bir çip. Bir pirinç tanesi büyüklüğünde. Ensesinden çıkarılmış. Dr. Ali çipi alıyor. Bir cımbızla. Yüzü değişiyor. “Kötü bir veteriner” diyor. “Çok kötü.”'],
      [N, 'Dışarıdan bir motor sesi. İskeleden. Bir tekne.']],
      ipucu: 'Bir boş kafes ve bir motor sesi. Burada kalırsan bu hayvanlar kurtulur. Çıkarsan Sultan’a bir adım daha yaklaşırsın.',
      choices: [
        { t: 'Lara’ya: “Bu hayvanları fotoğrafla, Tolga’ya gönder.” Sen dışarı koş.', to: 'i2', set: 'kafes_bos_cik', guven: { takip: +1 } },
        { t: 'Kafesleri açmaya başla. Dr. Ali’yle. Bir kafes, bir kafes daha.', to: 'i2', set: 'kafes_bos_ara', guven: { ali: +2 } }] },

    i1x: { set: 'sokak', mood: 'gece', on: ['lara', 'tolga'], lines: [
      [N, 'Poyrazköy yolu. Karanlık. Farlar ağaçları yalıyor. Bir tilki yolun ortasında. Fren. Tilki bakıyor. Geçiyor.'],
      [N, 'Taksinin arka koltuğu. Tolga öne eğilmiş, şoföre yol tarif ediyor. Önde Can’ın arabasının stop lambaları. Kırmızı. Yüz metre.', 'canta_takip'],
      [N, 'Lara’nın arabası. Lady Fıstık arka koltukta tıslıyor. Tilkiye mi, gecenin kendisine mi.', 'canta_birak'],
      [N, 'Telefonda Fikriye Teyze’nin grubu. Fotoğraflar. Fenerler. Kıyı boyunca. Teyzeler sabahlıkla. Biri bir şemsiye tutuyor, yağmur yok ama tutuyor. Biri torununu getirmiş. Biri köpeğini.'],
      [N, 'İki yüz teyze. Gece dokuzda. Bir kedi için.'],
      [N, 'Yolun sonunda deniz. Bir iskele. Bir tekne. Motoru çalışıyor.']],
      next: 'i2' },

    i2: { set: 'sariyer_sahil', mood: 'gergin', on: ['can'], lines: [
      [N, 'Anadolu Feneri iskelesi. Gece dokuz. Karantinanın arkasındaki iskele. Bir tekne. Hızlı, beyaz. Motoru çalışıyor. İskelede Can. Elinde bir taşıma çantası. Çantanın içinden bir ses. Bir miyav. Kızgın, uzun, kraliyet.'],
      [N, 'Can seni görüyor. Fenerin ışığı yüzünde. Kırmızı. Beyaz. Kırmızı.'],
      ['can', 'Bakıcı! Her yerdesin! Bir kedi bakıcısı benim hayatımı mahvetti. Teyzem bile bu kadar uğraşmazdı.'],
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
      [N, 'Sultan suya atlıyor.'],
      [N, 'Karadeniz’in ağzında, gece dokuzda, bir kedi denize atlıyor. Bir Van kedisi. Van kedileri yüzer. Biliyor musun? Yüzer.'],
      [N, 'Bir beyaz baş suyun üstünde. Fenerin ışığında. Kırmızı. Beyaz. Kırmızı. Sonra karanlık. Bir dalga.'],
      [N, 'Can teknenin direksiyonunda donup kalmış. Tekne boşta dönüyor. Tolga iskelenin ucunda. Bağırıyor: “Motoru durdur!” Can durduruyor. Ellerini kaldırıyor. Ağlıyor. “Ben sadece borcumu ödeyecektim” diyor. “Kedi... kedi neden atladı?”'],
      [N, 'Suyun üstü boş. Fener dönüyor. Bir ışık huzmesi. Boğaz’ın ağzı. Karşı yaka. Rumelifeneri. Bir kilometre. Belki fazla.'],
      [N, 'Telefonun titriyor. Nihat Bey. Hiç mesaj atmaz. Atmış. “Rumelifeneri’ndeyim. Necmi getirdi beni. Kırmızı teknenin altına bir kâse koydum. Bekliyorum.”']],
      gelecek: 'Final: bir gece, bir kilometre deniz, bir kırmızı tekne, bir porselen kâse ve yedi yıl önce aynı yerde bulunmuş bir kedi.' }
  }
};
