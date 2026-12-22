import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 2: "Polis Yok"
// Mekânlar: yali/safak, sokak (yalının kapısı, polis), yali (kütüphane), sariyer_sahil (Fikriye Teyze), kafe (Sarıyer'de bir kahveci), yali/gece.
// KARAKTERLER: tolga, nihat, fikriye, lara, begum.
// Okunan: kural_harfiyen / kural_esnek, can_supheli, sabah_ara.
// Bu bölümün bayrakları:
//   tolga_anlat / tolga_sakla          polise fidye notunu söylemek
//   not_isik / not_birak               notu ışığa tutmak (isik: delil fidye)
//   fikriye_soz / fikriye_gec          Fikriye Teyze'nin şartı
//   lara_ortak / lara_sus              rakip influencer

export const cast = {};

export const bolum2 = {
  start: 'b0',
  nodes: {
    b0: { set: 'yali', mood: 'safak', bolum: 'Bölüm 2 · Polis Yok', on: ['nihat'], lines: [
      [N, 'Sabah sekiz. Salonda telefon elinde. Sultan’ın hesabı. Siyah fotoğraf. “Özledim? 🐾” Yorumlar akıyor: “Sultan iyi mi?”, “ne oldu”, “kapak fotoğrafı mı bu?”'],
      [N, 'Ayarlar. Oturumlar. Bir cihaz daha giriş yapmış. Gece 03.40. Konum: belirsiz. Cihaz: “iPhone (Can)”.'],
      [N, 'Can. İsmini değiştirmemiş bile. Ya çok aptal ya çok emin.'],
      [N, 'Nihat Bey omzunun üstünden bakıyor. Gözlüğünü takmış. Ekrana dokunmadan okuyor. Bir şey demiyor. Dudakları bir an sıkılıyor.'],
      ['nihat', 'Can Bey dün gece burada değildi. Begüm Hanım’a öyle söyleyeceğim. Burada değildi.'],
      [N, 'Nihat Bey bunu bir emir gibi söylüyor. Ya da bir rica gibi. Ya da bir yalan gibi.']],
      next: 'b0x' },

    b0x: { set: 'yali', mood: 'safak', on: [], lines: [
      [N, 'Telefonun durmuyor. Sultan’ın hesabına yorumlar. Beş yüz. Bin. Biri bir haber sitesinden: “Sultan Mahmut’un hesabında gizemli paylaşım.”'],
      [N, 'Bir mail. Begüm Hanım’ın PR ajansından. Konu satırı büyük harf: “ACİL. SULTAN’IN İMAJI.” İçinde bir plan: bugün bir “sanat fotoğrafı” açıklaması, yarın bir mama reklamı.'],
      [N, 'Bir mail daha. Bir mama markası. Sözleşme. Sultan’ın bu ay üç fotoğraf borcu var. Gecikirse ceza.'],
      [N, 'Bir mail daha. Bir televizyon programı. Sabah kuşağı. “Sultan’ı stüdyoya getirebilir misiniz? Salı.” Salı. Sultan nerede, kimse bilmiyor.'],
      [N, 'Mutfaktan Nihat Bey’in sesi. Kahvaltı hazır. Tek kişilik. Ama iki kâse var tezgâhta. Biri yerde. Boş.']],
      next: 'b0c' },

    b0c: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Mutfak. Nihat Bey yerdeki boş kâseye bakıyor. Yedi yıllık alışkanlık. Her sabah önce bir kâse yere. Bu sabah da koymuş. Kimse itmedi.'],
      [N, 'Nihat Bey kâseyi kaldırmıyor. Yerde bırakıyor. Önlüğünü düzeltiyor. Sana bir çay koyuyor. Bardağın altına bir peçete. Sonra bir tane daha. Elleri meşgul olsun diye.'],
      [N, 'Yatak odasına dönüyorsun. Açık pencere. Aşağısı iskele. Pencerenin altında yağmurdan ıslanmış bir saçak. Saçağın ucunda iki iz. Yuvarlak, derin. Bir merdivenin ayakları.'],
      [N, 'Pencerenin pervazında çamur. Küçük bir parça. Kuruyor. Bir ayakkabı ucu gibi. Kedinin değil. Kedi çamura basmaz. Kedi pervazdan atlar.'],
      [N, 'Pervazın dış kenarında bir çizik. Taze. Sanki biri pencereyi dışarıdan bir aletle açmış. Ya da açılmış pencereyi zorlamış gibi göstermek istemiş.'],
      [N, 'Aşağıda iskelede bir martı. Bir şeyi gagalıyor. Kırmızı bir şey. Kumaş. Martı kumaşı alıp uçuyor. Denize düşürüyor.']],
      next: 'b1' },

    b1: { set: 'sokak', on: ['tolga', 'nihat'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok yaşa!', y: 1, ifade: 'gulumse', cevap: 'Sağ olun. Hapşu! Bir daha söylemeyin, yine hapşırırım.' }, { t: '(mendil uzat)', y: 1 }, { t: 'Kedi yok burada.', y: -1, ifade: 'saskin', cevap: 'Burnum yalan söylemez.' }] }], lines: [
      [N, 'Kapı çalıyor. Zil değil. Tokmak. Üç kere. Resmi.'],
      [N, 'Kapıda biri. Otuzlarında, ceketli, rozetli. Komiser yardımcısı Tolga. Elinde bir defter. Burnunda bir mendil.'],
      ['tolga', 'Günaydın. Komşunuz aradı. Gece ikide yalının iskelesinden fırtınada bir bot çıkmış. Bir kontrol. Her şey yolunda mı? Hapşu!'],
      [N, 'Tolga kapının eşiğinde hapşırıyor. Bir kere. İki kere. Üçüncüde gözleri yaşarıyor.'],
      ['tolga', 'Pardon. Kedi alerjim var. Bu evde kedi mi var? Hapşu! Çok kedi mi var?'],
      [N, 'Nihat Bey arkanda. Bir şey söylemiyor. Ama sana bakıyor. Fidye notunda üç kelime: “Polis yok.”'],
      [N, 'Tolga defterine bir şey yazıyor. Sonra sana bakıyor. Gözleri kızarmış ama keskin. “Bir şey mi var?” diyor. “Yüzünüz bir şey söylüyor.”']],
      ipucu: 'Not “polis yok” diyor. Ama polis kapıda, hapşırıyor. Söylemek bir risk, saklamak başka bir risk.',
      choices: [
        { t: 'Tolga’yı içeri al. Kapıyı kapat. Fısılda: “Bir kedi kaçırıldı.”', to: 'b1b', set: 'tolga_anlat', guven: { tolga: +2, begum: -1 } },
        { t: '“Her şey yolunda. Fırtınada bot kontrolü. Teşekkürler.”', to: 'b1b', set: 'tolga_sakla', guven: { begum: +1 } }] },

    b1b: { set: 'yali', on: ['tolga', 'nihat'], lines: [
      [N, 'Tolga içeri giriyor. Mendil burnunda. Notu okuyor. Hapşırıyor. Notun üstüne değil, kenara, dikkatle. Bir profesyonel.', 'tolga_anlat'],
      ['tolga', 'İki milyon. Bir kedi için. Ben polis olalı sekiz yıl. Kuyumcu, banka, bir kere bir köpek. Kedi ilk. Resmi kayıt açmayacağım. Henüz. Siz de kimseye söylemeyin. Kaçıranlar izliyorsa izliyordur.', 'tolga_anlat'],
      [N, 'Tolga kartını bırakıyor. Arkasına cep numarası. “Antihistaminik alacağım” diyor. “Sonra döneceğim. Sivil.”', 'tolga_anlat'],
      [N, 'Tolga başını sallıyor. İnanmıyor. Belli. Ama kartını yine de bırakıyor. “Bir şey olursa” diyor. Hapşırıyor. Gidiyor. Kapıda dönüyor. “Bu evde kedi var değil mi? Burnum yalan söylemez.”', 'tolga_sakla'],
      [N, 'Kapı kapanıyor. Nihat Bey kütüphaneye yürüyor. Sana da gel işareti yapıyor. Masada fidye notu.']],
      next: 'b1c' },

    b1c: { set: 'iskele', mood: 'safak', on: ['tolga?tolga_anlat'], lines: [
      [N, 'İskele. Islak tahta. Tolga eğiliyor. Mendil burnunda. Tahtadaki yağ lekesine bakıyor. Bir bot motoru. Benzin. Taze.', 'tolga_anlat'],
      ['tolga', 'Fırtınada bu iskeleye bot yanaştırmak deliliktir. Ya çok iyi denizci ya çok borçlu biri. Hapşu! Bu da kedi tüyü. Rüzgâr bile kedi tüyü taşıyor.', 'tolga_anlat'],
      [N, 'Tolga bir babanın dibinden bir şey çekiyor. Bir parça kumaş. Kırmızı kadife. Bir tasmanın parçası. Bir naylon poşete koyuyor. Cebinden çıkardığı poşet. Hep yanında taşıyormuş.', 'tolga_anlat'],
      ['tolga', 'Resmi değil bu. Ben sadece kumaş topluyorum. Hobim. Hapşu!', 'tolga_anlat'],
      [N, 'İskele. Islak tahta. Tek başınasın. Tahtada bir yağ lekesi. Bir bot motoru. Benzin kokusu hâlâ havada.', 'tolga_sakla'],
      [N, 'Bir babanın dibinde kırmızı bir şey. Kadife. Sultan’ın tasmasının parçası. Cebine koyuyorsun. Sabah merdivende bulduğun tokanın yanına.', 'tolga_sakla'],
      [N, 'İskelenin ucunda bir sigara izmariti. Islak. Filtresi altın şeritli. Pahalı. Dün gece birinin Boğaz’a fırlattığı sigaranın kardeşi.']],
      next: 'b2' },

    b2: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Kütüphane. Bin kitap, bir pencere, bir masa. Masada not. Nihat Bey eldivenlerini takmış. Notun yanında bir büyüteç. Begüm Hanım’ın kocasından kalma.'],
      [N, 'Not kısa. Büyük harfler. Lazer yazıcı. Kâğıt kalın. Krem rengi. Bir otel kâğıdı gibi.'],
      ['nihat', 'Bu kâğıdı tanıyorum galiba. Ama emin değilim. Yaşlandım.'],
      [N, 'Pencereden sabah güneşi geliyor. Notu güneşe tutabilirsin. Ya da büyütece bakarsın. Ya da notu çantana koyup bir uzmana götürürsün.']],
      ipucu: 'Bir kâğıt bazen yazısından çok kendisiyle konuşur.',
      choices: [
        { t: 'Notu pencereye, güneşe tut.', to: 'b2b', set: 'not_isik', delil: 'fidye', guven: { takip: +1 } },
        { t: 'Notu zarfına koy. “Bunu bir uzmana götüreceğim.”', to: 'b2b', set: 'not_birak' }] },

    b2b: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Güneş kâğıdın içinden geçiyor. Köşede bir şey beliriyor. Bir filigran. Bir arma. Bir taç, bir kedi, iki harf: “B.H.”', 'not_isik'],
      [N, 'Nihat Bey büyüteci bırakıyor. Yüzü beyaz. “Begüm Hanım’ın kâğıdı” diyor. “Kendi armalı. Bu yalıdan başka hiçbir yerde yok. Çekmecesinde. Kilitli.”', 'not_isik'],
      [N, 'Not içeriden yazılmış. Bu yalıdan. Bu yalının kâğıdıyla.', 'not_isik'],
      [N, 'Notu zarfına koyuyorsun. Nihat Bey bakıyor. “Hangi uzman?” diyor. Bilmiyorsun. Nihat Bey başını sallıyor. “Sarıyer’de bir uzman var” diyor. “Kedi uzmanı. Fikriye Hanım. Sahilde. Kırk kedisi var. Polisten iyi.”', 'not_birak'],
      [N, 'Nihat Bey pencereye yürüyor. Boğaz’a bakıyor. “Sahilde bir kadın var” diyor. “Fikriye Hanım. Sultan’ı bulduğumuz gece o da oradaydı. Sarıyer’deki her kediyi bilir.”']],
      next: 'b2c' },

    b2c: { set: 'yali', on: ['nihat'], tepki: [{ satir: 4, secenekler: [{ t: 'Siz de mi uyanıktınız?', y: -1, ifade: 'saskin', cevap: 'Ben her sabah beşte uyanırım.' }, { t: '(ekrana bak)', y: 0 }, { t: 'Yazıcı bozuktur belki.', y: 1, ifade: 'gulumse', cevap: 'Belki. Makineler de yaşlanır.' }] }], lines: [
      [N, 'Kütüphanenin köşesinde yazıcı. Dün gece ışığı yanıp sönen yazıcı. Ekranına dokunuyorsun. Bir menü. Son işler.'],
      [N, 'Son iş: Cumartesi, 05.52. Bir sayfa. Belge adı yok. Kâğıt kaynağı: Çekmece 2.'],
      [N, 'Çekmece 2. Açıyorsun. Krem rengi kâğıtlar. Köşelerinde altın kabartma. Arma. Çekmecenin kilidi var. Kilit açık. Anahtar üstünde.'],
      [N, 'Beşi elli iki geçe biri bu yazıcıdan bir sayfa bastı. Altıda kapının altında bir zarf vardı. Sekiz dakika. Bir yalının içinden kapısına sekiz dakika.'],
      ['nihat', 'Ben altıda kapıyı açtım. Gazeteyi almak için. Zarf oradaydı. Beşte uyanırım ama altıya kadar mutfaktan çıkmam.'],
      [N, 'Nihat Bey bunu sormadan söylüyor. Sen bir şey sormadın. Nihat Bey anahtarı çekmeceden alıyor. Cebine koyuyor. Kilitliyor. “Bundan sonra kilitli” diyor.']],
      next: 'b3' },

    b3: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Sarıyer sahili. Öğle. Bir bank. Bankın etrafında kırk kedi. Gerçekten kırk. Siyah, sarı, tekir, üç renkli, tek kulaklı, kuyruksuz.'],
      [N, 'Bankın üstünde bir kadın. Yetmişlerinde. Bir alışveriş arabası, içinde kırk kutu mama. Bir pazar çantası. Bir telefon, bir kulaklık, ikisi birden kullanılıyor.'],
      ['fikriye', 'Sultan mı? Biliyorum. Herkes biliyor. Sabah Instagram’da siyah fotoğraf. Kedi annelerinin grubunda konuşuldu. İki yüz teyze. Sarıyer’den Beşiktaş’a.'],
      [N, 'Fikriye Teyze bir kutu mamayı açıyor. Kırk kedi aynı anda başını çeviriyor. Bir orkestra gibi.'],
      ['fikriye', 'Bulurum. İki yüz teyzem var. Her sokağın bir teyzesi. Ama bir şartım var. Bu kırk kediye bir hafta sen bakacaksın. Sabah yedide, akşam yedide. Ben arayacağım, sen besleyeceksin.'],
      [N, 'Kırk kedi sana bakıyor. Seksen göz. Biri, tek kulaklı olan, ayakkabını kokluyor. Hapşırıyor.']],
      ipucu: 'Fikriye Teyze’nin ağı bir istihbarat servisi. Bedeli kırk kedi. Ödersen bu sahil seninle konuşur.',
      choices: [
        { t: '“Anlaştık. Sabah yedide buradayım.”', to: 'b3b', set: 'fikriye_soz', guven: { fikriye: +2 } },
        { t: '“Teyze, zamanım yok. Yetmiş iki saat. Sadece bir haber verin.”', to: 'b3b', set: 'fikriye_gec', guven: { fikriye: -1 } }] },

    b3b: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Fikriye Teyze telefonu kulağına götürüyor. “Kızlar” diyor. “Beyaz Van. Bir mavi bir kehribar göz. Görenler yazsın. Bakıcı bizden.” Sonra telefonu kapatıyor. “Bir saat” diyor. “İki yüz teyze bir saatte bir şehri tarar.”', 'fikriye_soz'],
      [N, 'Fikriye Teyze sana bakıyor. Uzun. “Yetmiş iki saat” diyor. “Kediler zamana bakmaz. Teyzeler de.” Bir mama kutusu daha açıyor. Seni görmezden geliyor. Kırk kedi de.', 'fikriye_gec'],
      [N, 'Sahilin ilerisinde bir kafe. Pembe tenteli. Önünde bir kalabalık. Telefonlar havada. Ortada biri, bir kedi taşıma çantasıyla.']],
      next: 'b3c' },

    b3c: { set: 'sariyer_sahil', on: ['fikriye?fikriye_soz'], lines: [
      [N, 'Fikriye Teyze bir mama kutusunu eline tutuşturuyor. “İlk ders” diyor. “Önce Tarkan. Sonra Sezen. Sonra Barış. Sırayı bozarsan kavga çıkar.”', 'fikriye_soz'],
      [N, 'Tarkan sarı, tombul. Sezen üç renkli, bir gözü kapalı, bütün mamaya göz diker. Barış siyah, yaşlı, diğerlerini bekler. Kırk kedi, kırk şarkıcı.', 'fikriye_soz'],
      [N, 'Sırayı bozuyorsun. Sezen Tarkan’ın kâsesine dalıyor. Kavga. Tüyler. Fikriye Teyze tek bir ıslık çalıyor. Kırk kedi duruyor. Bir orkestra şefi gibi.', 'fikriye_soz'],
      ['fikriye', 'Kedi kendi adını bilir. Sultan’ın da başka bir adı vardı. Nihat biliyor. Sor ona. İnsan kaybolunca eski adıyla aranır.', 'fikriye_soz'],
      [N, 'Sahil boyunca yürüyorsun. Tek başına. Arkandan bir kedi geliyor. Tek kulaklı olan. Ayakkabını kokladığı. On adım arkada. Durunca duruyor. Yürüyünce yürüyor.', 'fikriye_gec'],
      [N, 'Telefonuna bir mesaj. Bilinmeyen numara. “Fikriye’nin kızlarındanım. Fikriye kızdı. Ama ben söyleyeyim: dün gece Rumelifeneri yolunda bir bot. Işıksız. Fırtınada.”', 'fikriye_gec'],
      [N, 'Pembe tenteli kafenin önündeki kalabalık büyüyor. Biri bağırıyor: “Lady Fıstık canlı yayında!”']],
      next: 'b4' },

    b4: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Kafe. Pembe. Her şey pembe. Masalar, sandalyeler, latte’ler. Bir masada bir genç kadın. Yirmilerinde, pembe saç, pembe ceket. Kucağında bir kedi. Pembe değil. Ama tasması pembe. Lady Fıstık.'],
      [N, 'Lara. Lady Fıstık’ın sahibi. Sekiz yüz bin takipçi. Sultan’ın ezeli rakibi. Instagram’da. İki kedi hiç karşılaşmadı. Ama hesapları savaşta.'],
      ['lara', 'Sen Sultan’ın bakıcısısın değil mi? Gördüm seni dün, Begüm’ün hikâyesinde. Siyah fotoğraf ne? Ne oluyor? Sultan öldü mü?'],
      [N, 'Lara’nın telefonu masada. Kamera açık. Bir yayın mı? Bir video mu? Belli değil.'],
      ['lara', 'Bak. Ben Sultan’ı sevmem. Herkes biliyor. Ama bir kedinin başına bir şey gelirse... ben de bir kedi annesiyim. Söyle.']],
      ipucu: 'Lara bir rakip, bir megafon. Ona söylemek bütün İstanbul’a söylemek demek. Söylememek onu daha meraklı yapar.',
      choices: [
        { t: 'Telefonunu kapattır. Sonra fısılda. “Kaçırıldı. Yardım et ama sus.”', to: 'b4b', set: 'lara_ortak', guven: { takip: +1 } },
        { t: '“Kapak fotoğrafı denemesi. Sanat. Sultan iyi.”', to: 'b4b', set: 'lara_sus' }] },

    b4b: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara telefonunu kapatıyor. Ters çeviriyor. Dinliyor. Gözleri kocaman. Sonra Lady Fıstık’ı göğsüne bastırıyor. “Biri bir kediyi kaçırdı mı?” diyor. “Bir kedi annesinin en büyük kâbusu. Ne lazım? Takipçi mi? Para mı? Lady Fıstık’ın da bir stilisti var, kedi kokusunu bilir.”', 'lara_ortak'],
      [N, 'Lara gözlerini kısıyor. “Sanat” diyor. “Tamam.” Telefonunu alıyor. Bir şey yazıyor. Paylaşmıyor. Henüz. “Sultan iyi olsun” diyor. Gülümsüyor. Bir rakip gülümsemesi.', 'lara_sus'],
      [N, 'Lady Fıstık Lara’nın kucağından atlıyor. Masanın altına. Ayakkabını kokluyor. Uzun uzun. Sultan’ın kokusu. Sonra tıslıyor.']],
      next: 'b4x' },

    b4x: { set: 'sokak', on: [], lines: [
      [N, 'Kafeden yalıya dolmuş. Şoförün aynasından bir kedi biblosu sallanıyor. Beyaz. Bir gözü mavi.'],
      [N, 'Telefonun titriyor. Fikriye Teyze’nin numarası. Bir sesli mesaj. Bir dakika. Rüzgâr sesi, martılar, bir teyzenin sesi: “Kızlar uyandı. Rumelikavağı’ndan biri yazdı. Beyaz bir şey gördüm diyor. Ama poşet olabilir. Bakacağız.”'],
      [N, 'Dolmuş Tarabya’da duruyor. Bir teyze biniyor. Elinde bir kedi maması poşeti. Seni görüyor. “Bakıcı!” diyor. “Gruptayım! Sultan bulunacak, merak etme.” Yanına oturuyor. Bir kurabiye uzatıyor.'],
      [N, 'İki durak sonra bir teyze daha. Yine gruptan. Sonra bir tane daha. Dolmuş Sarıyer’e varınca içinde dört teyze, bir sen, dört kurabiye. Şoför “bu ne toplantı?” diyor. Teyzeler “gizli” diyor.']],
      next: 'b4y' },

    b4y: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Akşamüstü. Yalı. Tablet çalıyor. Begüm Hanım değil. Bir adam. Gözlüklü, saçları jöleli. Begüm Hanım’ın PR danışmanı. Arkasında bir beyaz tahta. Üstünde yazıyor: “SULTAN KRİZİ.”'],
      [N, 'Danışman hızlı konuşuyor. Bugün bir fotoğraf lazım. Mama sözleşmesi. Ceza maddesi. Takipçi kaybı. Algoritma. Algoritma kelimesini dört kere söylüyor.'],
      [N, 'Begüm Hanım ekranın köşesinde. Küçük bir kutu. Sessiz. Gözleri kızarık. Danışman konuşuyor, o bakıyor.'],
      [N, 'Nihat Bey bir albüm getiriyor. Kalın, deri. İçinde Sultan’ın yedi yılı. Fotoğraf fotoğraf. İlk sayfa: ıslak, sıska, bir gözü kapalı bir yavru. Bir balıkçı teknesinin altında.'],
      [N, 'Danışman albümü görüyor. “Mükemmel!” diyor. “Eski bir fotoğraf. Yeniymiş gibi. Kimse anlamaz. Bugünün tarihi, eski bir Sultan.”']],
      ipucu: 'Bir milyon iki yüz bin kişi bir kediyi bekliyor. Eski bir fotoğraf zaman kazandırır; doğru bir cümle güven kazandırır. İkisi aynı anda olmaz.',
      choices: [
        { t: 'Eski bir fotoğraf seç. Yeni gibi paylaş. Danışman haklı.', to: 'b4z', set: 'eski_foto', guven: { begum: +1, takip: -1 } },
        { t: 'Fotoğraf yok. Tek cümle yaz: “Sultan dinleniyor. Bekleyin.”', to: 'b4z', set: 'durust_not', guven: { takip: +1 } }] },

    b4z: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Albümden bir fotoğraf. Geçen bahar. Sultan bir manolya dalının altında. Paylaşıyorsun. Yüz bin beğeni. Danışman alkışlıyor. Begüm Hanım alkışlamıyor.', 'eski_foto'],
      [N, 'Bir saat sonra bir yorum. En üstte. “Bu fotoğraf geçen nisandan. Manolya kasımda açmaz.” Beş bin beğeni. Danışman ekranı kapatıyor.', 'eski_foto'],
      [N, 'Tek cümle. Siyah zemin, beyaz harf. “Sultan dinleniyor. Bekleyin.” Danışman başını tutuyor. Algoritma. Ama yorumlar başka akıyor: “Bekliyoruz.” “Sultan’a iyi dinlenmeler.” “Biz buradayız.”', 'durust_not'],
      [N, 'Begüm Hanım ekranda. Kendi küçük kutusundan. İlk defa konuşuyor. Alçak sesle. “Bekliyoruz” diyor. Danışmana değil. Sana.', 'durust_not'],
      [N, 'Nihat Bey albümün ilk sayfasını açık bırakıyor. Islak yavru. Balıkçı teknesi. Fotoğrafın altında kurşun kalemle bir kelime. Nihat Bey’in el yazısı: “Balıkçı.”']],
      next: 'b5' },

    b5: { set: 'yali', mood: 'gece', on: ['nihat', 'begum'], son: true, lines: [
      [N, 'Gece. Yalı. Salon. Tablet masada. Begüm Hanım Paris’ten bağlı. Uyumamış. Gözlükleri yok. Yaşlı görünüyor. Sadece yaşlı.'],
      [N, 'Sultan’ın hesabına bir DM. Bilinmeyen hesap: “sultan_bizde_72.” Bir video. On saniye.'],
      [N, 'Videoda Sultan. Bir taşıma çantasının içinde. Uyanık. Kızgın. Kulakları geride. Önünde bir kâse. Mama. Sultan kokluyor. Yiyor.'],
      ['begum', 'Yiyor mu? Yiyor! Sultan Japon mamasından başka bir şey yemez! O mamayı nereden buldular? Nişantaşı’nda tek bir dükkânda var!'],
      [N, 'Video bitiyor. Bir mesaj daha: “İki milyon. Kripto. Cüzdan adresi yarın. Yarın akşam ikinci kanıt.”'],
      [N, 'Nihat Bey videoyu bir kere daha izliyor. Gözlüğünü takmış. Kâseye bakıyor. Kâse beyaz, porselen, kenarında altın bir şerit.'],
      [N, 'Nihat Bey ekrandan başını kaldırıyor. Bir şey söyleyecek. Begüm Hanım’a bakıyor. Söylemiyor. “İyi geceler hanımefendi” diyor. Salondan çıkıyor.'],
      [N, 'Telefonuna bir mesaj. Tolga: “Antihistaminik aldım. Yarın sabah sivil geliyorum. Videoyu gördüm mü? Hayır. Ama görmem lazım. Hapşu.” Mesajda gerçekten hapşu yazıyor.', 'tolga_anlat'],
      [N, 'Telefonuna bir mesaj. Lara: “Videoyu gördüm. Fıstık’ın stilisti o çantayı tanıdı. Lüks marka değil. Pet shop malı. Ucuz. Kaçıran zengin değil.”', 'lara_ortak'],
      [N, 'Mutfaktan bir ses. Bir dolap. Açılıyor, kapanıyor. Gidip bakıyorsun. Mutfak boş. Kâse dolabı açık. Bir raf. Beyaz porselen kâseler. Kenarlarında altın şerit. On iki tane olmalı. On bir tane var.']],
      gelecek: 'Mama teyzeler: iki yüz kadının Sarıyer’den Beşiktaş’a uzanan WhatsApp ağı, bir balıkçının kamerası, Nişantaşı’nda bir mama dükkânı ve eksik bir kâse.' }
  }
};
