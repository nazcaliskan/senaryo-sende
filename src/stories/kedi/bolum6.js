import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 6: "Beş Milyonluk Kedi"
// Mekânlar: avukat_burosu (Begüm'ün avukatı), ofis (sigorta şirketi, Levent), kafe (Lara'yla), sariyer_barinak/safak (Ali), yali/gece.
// KARAKTERLER: begum, lara, ali, tolga, nihat.
// Okunan: delil_tuy, delil_kamera, delil_cip, necmi_anlas / necmi_polis, paylasim_kar, kar_yem.
// Bu bölümün bayrakları:
//   sigorta_kopya / sigorta_sor          poliçe (kopya: delil sigorta)
//   lara_baris / lara_kavga              Lara'yla
//   gece_ali / gece_tolga / gece_begum   akşam kimin yanında

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'avukat_burosu', bolum: 'Bölüm 6 · Beş Milyonluk Kedi', on: ['begum'], lines: [
      [N, 'Sabah dokuz. Nişantaşı. Bir avukat bürosu. Mermer, deri, sessizlik. Begüm Hanım’ın kırk yıllık avukatı Selim Bey. Seksenlerinde. Gözlüğü zincirli.'],
      [N, 'Begüm Hanım bir koltukta. Kar kucağında. Bırakmamış. “Bir dakika bile ayrılamıyorum” diyor. “Sultan’dan ayrıldım, gitti.”'],
      [N, 'Selim Bey bir dosya açıyor. Begüm Hanım’ın bütün evrakları. Tapu, banka, vasiyet. Ve bir dosya daha. İnce. Yeni. “Sultan Mahmut · Sigorta.”'],
      ['begum', 'Sigorta mı? Benim kedimin sigortası mı var?'],
      [N, 'Selim Bey okuyor. İki hafta önce. Hayat ve kaçırılma sigortası. Beş milyon. Lehdar: Begüm Hanım. Başvuruyu yapan: “Can B., vekâleten.” Begüm Hanım’ın Can’a verdiği genel vekâletname ile.'],
      ['begum', 'Vekâletname... Geçen yıl verdim. Ameliyat olacaktım. “Teyzeciğim işlerini ben hallederim” dedi.'],
      [N, 'Begüm Hanım Kar’ı daha sıkı tutuyor. Kar itiraz ediyor. Begüm Hanım bırakmıyor.']],
      ipucu: 'Bir poliçe bir planın haritasıdır. Haritanın kopyası ya bir mahkemede ya bir çekmecede durur.',
      choices: [
        { t: '“Selim Bey, bir kopya alabilir miyim? Bir de vekâletnamenin.”', to: 'f0b', set: 'sigorta_kopya', delil: 'sigorta', guven: { begum: +1 } },
        { t: '“Sigorta şirketine gidip soralım. Ödeme talebi yapılmış mı?”', to: 'f0b', set: 'sigorta_sor', guven: { tolga: +1 } }] },

    f0b: { set: 'ofis', on: ['begum'], lines: [
      [N, 'Selim Bey fotokopi makinesine gidiyor. Kendisi. Seksen yaşında. Makine gıcırdıyor. İki kopya. Birini sana veriyor. “Avukat değilsin” diyor. “Ama bu kâğıdı bir avukat gibi sakla.”', 'sigorta_kopya'],
      [N, 'Levent. Bir sigorta şirketi. Cam kule. Yirmi sekizinci kat. Begüm Hanım’ın soyadı söylenince kapılar açılıyor. Bir müdür. Kravatlı, gergin.'],
      [N, 'Müdür ekranına bakıyor. “Hasar talebi” diyor. “Dün gece. Saat on bir. Kaçırılma. Talep sahibi vekil sıfatıyla Can Bey. Ödeme süresi: kedi yetmiş iki saat içinde bulunmazsa.”'],
      ['begum', 'Yetmiş iki saat. Fidye notu da yetmiş iki saat diyordu.'],
      [N, 'Müdür kızarıyor. “Hanımefendi, bu bizim için de... alışılmadık. Bir kedi için beş milyon. Ama prim ödenmiş. Peşin. Can Bey’in kartıyla.”'],
      [N, 'Begüm Hanım ayağa kalkıyor. Kar’ı müdürün masasına koyuyor. Kar müdürün kravatını kokluyor. “Bu Sultan değil” diyor Begüm Hanım. “Ama Sultan bulunursa sizin beş milyonunuz cebinizde kalır. Bulun.”']],
      next: 'f0c' },

    f0c: { set: 'ofis', on: ['begum'], tepki: [{ satir: 4, secenekler: [{ t: 'Haklısınız Begüm Hanım!', y: 1, ifade: 'kizgin', cevap: 'Tabii haklıyım! Paha biçilmez!' }, { t: '(eksperi kapıya götür)', y: 0 }, { t: 'Adam işini yapıyor.', y: -1, ifade: 'saskin', cevap: 'Kedimi tartarak mı?' }] }], lines: [
      [N, 'Müdürün odasına biri giriyor. Kısa boylu, gözlüklü, elinde bir şerit metre. Eksper. Hasar uzmanı. “Kediyi görmem lazım” diyor. “Prosedür.”'],
      [N, 'Eksper Kar’ı görüyor. Masada. Metresini açıyor. Kar’ın kuyruğunu ölçüyor. Kar izin veriyor. Kulaklarını ölçüyor. Kar izin vermiyor. Metre yere düşüyor.'],
      [N, 'Eksper not alıyor. “Bu kedi Sultan değil” diyor. “Biliyoruz” diyorsun. Eksper başını sallıyor. “Yine de piyasa değeri lazım. Karşılaştırma için.”'],
      [N, 'Eksper hesap makinesine bir şey yazıyor. “Benzer bir Van, sertifikasız, iki bin lira. Sertifikalı, kırk bin. Instagram’lı... bilmiyorum. Bizim tabloda Instagram yok.”'],
      ['begum', 'Sultan paha biçilmez! Tablonuza ekleyin! Paha biçilmez diye bir sütun açın!'],
      [N, 'Eksper Begüm Hanım’a bakıyor. Sonra tablosuna. Bir sütun açıyor gerçekten. Başlığı: “Paha biçilmez.” Altına bir şey yazamıyor. Kalem havada kalıyor.']],
      next: 'f0x' },

    f0x: { set: 'sokak', on: ['begum'], lines: [
      [N, 'Levent’ten çıkıyorsunuz. Begüm Hanım yürümek istiyor. Nişantaşı’na kadar. Topuklularıyla. Kırk dakika.'],
      [N, 'Bir pet shop. Begüm Hanım duruyor. Vitrinde tasmalar. Begüm Hanım içeri giriyor. Bir tasma alıyor. Basit, kırmızı, deri. Sultan’ınki altın.'],
      ['begum', 'Bu Kar için. Ya da Sultan için. Bilmiyorum. Döndüğünde basit bir tasma takacağım. Altın tasma ağır gelmiştir ona. Yedi yıl.'],
      [N, 'Kasada bir kız Begüm Hanım’ı tanıyor. “Sultan’ın annesi!” Begüm Hanım bir an kaskatı. Sonra gülümsüyor. “Evet” diyor. Sesi titriyor. “Annesiyim.”'],
      [N, 'Dükkândan çıkarken Begüm Hanım ilk defa kolunu sana uzatıyor. Topukluları yoruldu. Koluna giriyor. Nişantaşı’nda iki kişi, bir tasma.']],
      next: 'f1' },

    f1: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Öğle. Pembe kafe. Lara masada. Lady Fıstık kucağında. Lara’nın gözleri şiş. Ağlamış.'],
      ['lara', 'Dün “bu Sultan değil” yazdım. Doğruydu. Ama yüz bin kişi bana saldırdı. “Kıskançsın”, “kedi düşmanı.” Lady Fıstık’a bile. Lady Fıstık hiçbir şey yapmadı.', 'paylasim_kar'],
      ['lara', 'Sultan’ın hesabı üç gündür sessiz. Herkes bana soruyor. “Sen bilirsin, rakipsin.” Bilmiyorum. Ama bir şey biliyorum.', '!paylasim_kar'],
      [N, 'Lara telefonunu çeviriyor. Bir hesap. “gulf.pets.official.” Özel. Ama Lara’nın takip isteği kabul edilmiş. Lara bir “kedi annesi” olarak tanınıyor.'],
      [N, 'Hesapta bir hikâye. Dün gece. Bir kafes. İçinde beyaz bir şey. Bulanık. Altında Arapça bir yazı. Lara tercüme uygulamasından okuyor: “Yeni misafirimiz. Yakında Dubai’de. Kraliyet kanı.”'],
      ['lara', 'Bunu kimseye göstermedim. Sana gösteriyorum. Çünkü Lady Fıstık senin ayakkabını kokladığında tısladı. Sultan’ın kokusu. Lady Fıstık Sultan’dan nefret eder. Ama onu bir kafeste istemez.']],
      ipucu: 'Lara bir rakip, bir kanıt ve bir kalp. Ona nasıl karşılık verdiğin, onun bu hikâyede yanında mı karşında mı duracağını belirler.',
      choices: [
        { t: '“Teşekkürler Lara. Sultan dönünce ilk fotoğrafı Lady Fıstık’la çekeceğiz.”', to: 'f1b', set: 'lara_baris', guven: { takip: +2 } },
        { t: '“Bunu neden şimdi söylüyorsun? Dün beni rezil ettin.”', to: 'f1b', set: 'lara_kavga', guven: { takip: -1 } }] },

    f1b: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara gülüyor. Ağlarken. Lady Fıstık’ı kaldırıyor, yüzüne. “Duydun mu?” diyor. “Sultan’la fotoğraf. Sekiz yıllık rekabet bitti.” Lady Fıstık tıslıyor. Lara gülmeye devam ediyor.', 'lara_baris'],
      [N, 'Lara telefonunu alıyor. Gözleri soğuk. “Haklısın” diyor. “Ben de seni anlamadım.” Ekran görüntüsünü yine de sana gönderiyor. Bir şey demeden. Kalkıyor. Lady Fıstık omzunda. Gidiyor.', 'lara_kavga'],
      [N, 'Ekran görüntüsü telefonunda. Bir kafes. Arapça bir yazı. Ve kafesin arkasında, bulanık, bir pencere. Pencereden bir şey görünüyor. Bir kule. Kırmızı beyaz. Bir deniz feneri.']],
      next: 'f1c' },

    f1c: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Lara’nın arabası. Pembe. Sahil yolu. Bebek, Arnavutköy, Rumelihisarı. Boğaz sağda, parlıyor.'],
      [N, 'Lady Fıstık arka koltukta, kendi koltuğunda. Kemerli. Bir güneş gözlüğü var başında. Lara takmış. Lady Fıstık çıkarmaya çalışıyor.'],
      [N, 'Bir kırmızı ışık. Yan arabada bir çocuk. Lady Fıstık’ı görüyor. Bağırıyor: “Lady Fıstık!” Anne camı açıyor. Fotoğraf. Lara gülümsüyor, el sallıyor. Işık yeşil.'],
      [N, 'Tarabya’da bir kahveci. Lara iki kahve alıyor. Arabaya dönerken bir afiş görüyor. Bir direkte. Kayıp kedi ilanı. “Pamuk. Beyaz. Ödül.” Lara duruyor. Fotoğrafını çekiyor. “Bunu da gruba atarım” diyor. “Bir kedi bulunurken bir başkası da bulunsun.”'],
      [N, 'Sarıyer’in ormanına sapıyorsunuz. Barınağın yolu. Köpek havlamaları. Lady Fıstık güneş gözlüğünü sonunda atıyor. Lara bir şey demiyor. Aynadan sana bakıyor, gülüyor.']],
      next: 'f2' },

    f2: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Akşamüstü. Barınak. Dr. Ali kafeslerin arasında. Ekran görüntüsünü gösteriyorsun.'],
      [N, 'Dr. Ali büyütüyor. Kule. Kırmızı beyaz şeritli. “Rumelifeneri değil bu” diyor. “Rumelifeneri’nin feneri beyaz. Bu Anadolu Feneri. Karşı yaka. Garipçe değil, Poyrazköy tarafı.”'],
      ['ali', 'Anadolu Feneri’nde bir sürü depo var. Balıkçı depoları. Bir de eski bir karantina binası. Hayvan ihracatçıları kullanır. Yurt dışına gidecek hayvanlar orada bekletilir.'],
      [N, 'Dr. Ali bir harita açıyor. Telefonunda. Bir nokta. “Gulf Pets”in kayıtlı adresi. Anadolu Feneri. Eski karantina binası.', 'delil_cip'],
      [N, 'Barınağın kapısında kollarında yara bandıyla bir kedi. Senin ameliyatta tuttuğun kedi. Topallıyor ama yürüyor. Sana doğru. Ayaklarına sürünüyor.'],
      ['ali', 'Seni tanıyor. Kedi unutmaz. Seni hep hatırlayacak. Bunu bil.']],
      next: 'f2y' },

    f2y: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dr. Ali haritayı kapatıyor. Önlüğünün cebine bir çip okuyucu koyuyor. Bir de bir kedi maması. Bir de bir havlu. “Kedi kurtarma çantası” diyor. “Her zaman hazır.”'],
      [N, 'Dr. Ali sana dönüyor. “Bir şey daha” diyor. “Begüm Hanım bugün aradı. Kar için. Sahiplenmek istiyor. Gerçekten. Evrakları sordu. Kırk madde sormadı.”', 'kar_yem'],
      [N, 'Dr. Ali Kar’ın boş kafesine bakıyor. Gülümsüyor. “Benim şartım tuttu” diyor. “Bir sokak kedisi bir yalıda. Sen bunu yaptın. Bir tuzak olarak başladı. Bir ev olarak bitiyor.”', 'kar_yem'],
      [N, 'Dr. Ali Kar’ın kafesinin önünde duruyor. Kar uyuyor. “Hayır dediğin için hâlâ burada” diyor. “Bazen bir kediyi korumak onu hiçbir yere götürmemektir.”', 'kar_hayir'],
      [N, 'Kaptan avludan koşarak geliyor. Üç bacakla. Ağzında bir terlik. Dr. Ali’nin terliği. Bırakıyor ayağına. Dr. Ali “Görev” diyor. “Kaptan her akşam terliğimi getirir. Benden başka kimse için yapmaz.” Kaptan terliği alıp sana getiriyor.']],
      next: 'f2x' },

    f2x: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Barınaktan Sarıyer’e. Sonra Sarıyer’den yalıya vapurla. Son sefer. Güvertede beş kişi.'],
      [N, 'Bir balıkçı oltasıyla. Bir çift, el ele. Bir kadın, kucağında bir taşıma çantası. Kedi. Gri. Uyuyor.'],
      [N, 'Kadın seni görüyor. Telefonunu çıkarıyor. “Sultan’ın bakıcısı değil misiniz?” Fikriye Teyze’nin grubunda. “Benim kedim de bir kere kaçtı” diyor. “Üç gün. Bir çatıda buldum. Kediler döner. İnanın.”'],
      [N, 'Vapur yalının iskelesinin önünden geçiyor. Yalının ışıkları yanık. Bir pencerede Begüm Hanım. Pencereden Boğaz’a bakıyor. Bir pencere, bir kadın, bir gece.']],
      next: 'f2z' },

    f2z: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Yalının salonu. Begüm Hanım’ın telefonu çalıyor. Ekranda bir ad. “Canım.” Kalp emojili. Begüm Hanım telefona bakıyor. Üç çalış. Dört. Hoparlöre alıyor.'],
      [N, 'Can’ın sesi. Neşeli. Bir dalga sesi arkada. “Teyzeciğim! Döndüğünü duydum! İzmir’deyim. Deniz harika. Sultan’ı duydum, çok üzüldüm. Bir şey lazım mı?”'],
      [N, 'Begüm Hanım bir şey demiyor. Telefona bakıyor. Elleri dizinde. Yüzüklerinden biri, büyük bir yakut, ışığı yakalıyor.'],
      [N, 'Can devam ediyor. “Teyzeciğim, bir de şey. Vekâletname. Bir iki işlem var. Sigorta gibi şeyler. Sıkıcı. Ben hallederim. Sen hiç yorulma.”'],
      ['begum', 'Can. İzmir’de deniz hangi taraftan vuruyor?'],
      [N, 'Bir saniye sessizlik. Sonra Can gülüyor. “Batıdan teyzeciğim. Her yerde batıdan.” Begüm Hanım telefonu kapatıyor. Bir şey söylemeden.'],
      [N, 'Begüm Hanım telefonu masaya ters çeviriyor. “Kilyos’ta deniz kuzeyden vurur” diyor. Kimseye değil. “Çocukken onu Kilyos’a ben götürürdüm. Hatırlamıyor.”']],
      next: 'f3' },

    f3: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Gece. Yalı. Salon. Begüm Hanım masada. Önünde bir kâğıt. Kırk madde. Sultan’ın listesi. Okuyor. Madde madde. Yüksek sesle.'],
      ['begum', '“Madde 40: Sultan Bey yalıdan çıkmaz. Hiçbir koşulda.” Yedi yıl. Yedi yıl bu kediyi bir yalıya hapsettim. Sokaktan bulunmuş bir kediyi.'],
      [N, 'Begüm Hanım kâğıdı ikiye yırtıyor. Sonra dörde. Sonra sekize. Parçaları havaya atıyor. Kâğıtlar halıya yağıyor. Kar parçaları kovalıyor.', 'kar_yem'],
      [N, 'Begüm Hanım kâğıdı ikiye yırtıyor. Sonra dörde. Sonra sekize. Parçalar halıda. Kimse kovalamıyor. Begüm Hanım parçalara bakıyor. “Sultan olsaydı kovalardı belki” diyor. “Bilmiyorum. Önünde hiç kâğıt yırtmadım.”', '!kar_yem'],
      ['begum', 'Nihat. Sen biliyor muydun? Can’ı. Sigortayı. Her şeyi.'],
      [N, 'Nihat Bey kapının yanında. Dimdik. Eldivenleri ellerinde değil. Cebinde. Ellerini arkasında birleştirmiş. Titriyor.'],
      ['nihat', 'Hanımefendi. Ben kırk yıldır bu evde bir şeyi öğrendim. Bazı şeyler bilinir, söylenmez.'],
      [N, 'Begüm Hanım ona bakıyor. Uzun. Sonra kalkıyor. Merdivenden çıkıyor. Bir şey söylemeden. Yatak odasının kapısı kapanıyor. Kilitlenmiyor.'],
      [N, 'Gece yarısı. Herkes bir yerde. Barınakta bir veteriner nöbette. Bir arabada bir komiser yardımcısı, kapının önünde. Yukarıda bir kadın, bir kâğıt yığınının başında. Nerede olacaksın?']],
      ipucu: 'Fidyeden önceki son gece. Kimin yanında olduğun, yarın kimin yanında yürüyeceğini belirleyebilir.',
      choices: [
        { t: 'Barınağa git. Dr. Ali’nin nöbetine. Bir termos çayla.', to: 'f3b', set: 'gece_ali', guven: { ali: +2 } },
        { t: 'Kapının önündeki arabaya in. Tolga’ya bir kahve götür.', to: 'f3b', set: 'gece_tolga', guven: { tolga: +2 } },
        { t: 'Yukarı çık. Begüm Hanım’ın kapısını çal.', to: 'f3b', set: 'gece_begum', guven: { begum: +2 } }] },

    f3b: { set: 'yali', mood: 'gece', on: ['nihat'], son: true, lines: [
      [N, 'Barınak. Gece. Dr. Ali bir kafesin önünde, yerde oturuyor. Bir köpek kucağında, uyuyor. Seni görünce gülümsüyor. Termosu açıyorsun. İki bardak. Köpek uyanmıyor. Dr. Ali omzunu omzuna yaslıyor. “Yarın gelirim” diyor. “Sultan’ı bulursak ilk muayeneyi ben yaparım.”', 'gece_ali'],
      [N, 'Araba. Tolga direksiyonda. Burnu kıpkırmızı. Kahveyi alıyor. Bir yudum. Hapşırıyor, kahve dökülmüyor. “Sekiz yıllık polislik” diyor. “İlk defa bir kedi için nöbet tutuyorum. Alerjim var ama. Bunu bil. Bu bir fedakârlık.”', 'gece_tolga'],
      [N, 'Kapıyı çalıyorsun. Begüm Hanım açıyor. Sabahlıkla. Elinde bir fotoğraf albümü. “Gel” diyor. İçeri. Yatağın üstünde fotoğraflar. Sultan. Can. Can sekiz yaşında, Sultan yok daha, Can’ın kucağında bir oyuncak kedi. “O zaman da bir kedi istiyordu” diyor Begüm Hanım. “Ben almadım. Alerjim var sandım. Yoktu.”', 'gece_begum'],
      [N, 'Sabaha karşı. Mutfakta bir ışık. Nihat Bey. Bir kâse hazırlıyor. Japon. Ton balığı. Bir tane yere, bir tane tezgâha. Sonra ikisini de bir saklama kabına koyuyor. Ceketini giyiyor. Bir şapka. Arka kapı.'],
      [N, 'İskele. Bir sandal. Nihat Bey sandala biniyor. Yetmiş yaşında. Kürek çekiyor. Kuzeye. Karanlıkta. Sandal küçülüyor. Boğaz’ın ortasında bir nokta.'],
      [N, 'Telefonun titriyor. “sultan_bizde_72”: “Bugün akşam sekiz. Son vapur. Kadıköy-Sarıyer seferi yok, biliyorum. Ama Sarıyer’den Anadolu Kavağı’na son vapur var. 19.45. Para bir spor çantasında. Vapurun güvertesinde, arka banka bırak. Kedi Anadolu Kavağı iskelesinde.”']],
      gelecek: 'Güzellik yarışması: fidyeden birkaç saat önce bir otelin balo salonunda uluslararası kedi şovu, bir yeğen, Dubai’den bir alıcı, sahneye çıkan Lady Fıstık ve sabah sandalla kuzeye kürek çeken bir uşak.' }
  }
};
