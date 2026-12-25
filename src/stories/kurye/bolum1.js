import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 1: "Dört Virgül Sekiz Yedi"
// Kanon ve karar omurgası: docs/KURYE_KANON.md. Lokanta 'kafe', müşteri kapıları 'apartman', ev 'ev', yollar 'sokak'.
// Büyük kararlar (sonraki bölümler okur):
//   k1_saadet_uyar / k1_saadet_gec      Saadet Hanım'ın telefonundaki sahte mesaj
//   k1_dilekce_imza / k1_dilekce_ret    Cemo'nun dilekçesi
// Küçük kararlar yalnızca bu bölümde okunur.
// Mini oyunlar: a0 süreli karar · g1ara Saadet Hanım'ın salonu (ara) · g1tuba gece Tuba yazıyor (sohbet).

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'k1_goz', ad: 'Mahallenin gözü ol', alt: 'Kurtuluş’ta bir şeyler dönüyor. Saadet Hanım’ın telefonu, Volkan’ın gizli işleri, bir gecede düşen puanlar.',
      adimlar: [{ id: 'ev', ad: 'Saadet Hanım’ın evindeki tuhaflıkları gör' }, { id: 'saadet', ad: 'Saadet Hanım’ı uyar' }, { id: 'cemo', ad: 'Benzinlikte Cemo’yu dinle' }, { id: 'tuba', ad: 'Tuba’nın duyduklarını öğren' }], gerek: 3,
      odul: { not: 'Mahalle seni tanımaya başladı.' } }],
  nodes: {
    g1soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Krem rengi, kablolu bir ev telefonu çalıyor. Yedi kere çalıp susuyor, bir dakika sonra yeniden başlıyor.'],
      [N, 'Beyaz bir kedi ahizeyi kokluyor. Telefonun yanındaki akıllı telefonun çatlak ekranında koca harflerle bir mesaj duruyor: “e-Devlet hesabınız askıya alınmıştır.”'],
      [N, 'Bu eve bugün öğlen bir kâse mercimek gelecek. Getiren sen olacaksın.']],
      next: 'a0' },

    a0: { set: 'sokak', bolum: 'Bölüm 1 · Dört Virgül Sekiz Yedi', lines: [
      [N, 'Perşembe öğlen, Kurtuluş Caddesi. Gidona bağlı telefon yanıp sönüyor: “Yeni sipariş. 1,8 kilometre. Tahmini teslim dört dakika.”'],
      [N, 'Adın {ad}, yirmi iki yaşındasın. Dört aydır Kapıda uygulamasında motokuryesin. Altındaki kırmızı, ikinci el motorun adı Fıstık; kredisinin daha on bir taksidi var.'],
      [N, 'Ekranın köşesinde puanın yazıyor: 4,87. Puan düşerse sipariş azalır, sipariş azalırsa taksit ödenmez.'],
      [N, 'Bir de kimsenin bilmediği bir şey var. Dört ay önce üniversitedeki kaydını dondurdun. Annen hâlâ sabahları derse gittiğini sanıyor.'],
      [N, 'Önündeki ışık kırmızı. Sağındaki kaldırım bomboş, cebinde de Cemo’dan gelmiş, dinlenmemiş bir sesli mesaj var.'],
      [N, 'Sayaç geriye doğru akıyor. Ne yapıyorsun?']],
      sure: 8,
      ipucu: 'Uygulama hızı sever, mahalle dikkati.',
      choices: [
        { t: 'Kaldırımdan kestir.', to: 'a0b', set: 'kaldirim', guven: { puan: +1 } },
        { t: 'Cemo’nun sesli mesajını aç.', to: 'a0b', set: 'cemo_sesli', guven: { cemo: +1 } },
        { t: 'Işığın yanmasını bekle.', to: 'a0b', set: 'isik_bekle', guven: { anne: +1 }, varsayilan: true }] },

    a0b: { set: 'sokak', lines: [
      [N, 'Kaldırıma çıkıyorsun. File çantalı bir teyze kenara çekilip arkandan söyleniyor. Yirmi saniye kazandın.', 'kaldirim'],
      [N, 'Sesli mesajı açıyorsun. Cemo’nun sesi kaskın içinde: “Kardeşim, uygulama güncellenmiş. Kabul oranı yüzde doksanın altına düşen sıranın sonuna atılıyormuş. Akşam benzinliğe gel, konuşacağız.”', 'cemo_sesli'],
      [N, 'Işık yeşile dönene kadar bekliyorsun. Arkadaki taksici kornaya yaslanıyor, sen aynadan ona el sallıyorsun.', 'isik_bekle'],
      [N, 'Teslimat Ergenekon Caddesi’nde bir ofis binasına. Güvenlik görevlisi seni içeri almıyor, müşteri telefonu açmıyor. Altı dakika sonra asansörden takım elbiseli bir adam iniyor, poşeti kapıp gidiyor.'],
      [N, 'Bir sonraki ışıkta bildirimi görüyorsun. Adam uygulamaya “Kurye geç kaldı” yazmış.'],
      [N, 'Fıstık’ı babanın ölümünden üç ay sonra aldın. Evde ödenmemiş bir kredi, okulun harç borcu ve annenin bel fıtığı vardı. Plan basitti: bir dönem çalışacak, borcu kapatıp okula dönecektin.'],
      [N, 'O bir dönem şimdiden ikinci döneme döndü. Telefon yeniden titriyor. Lezzet Durağı’ndan sipariş var.']],
      next: 'a1' },

    a1: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Lezzet Durağı, Kurtuluş Caddesi’nin ortasında eski bir esnaf lokantası. Kuryeler mutfağa arka kapıdan girer.'],
      [N, 'Nazmi Usta seni görünce kepçeyi tencereye üç kere vuruyor. Altmış bir yaşında, Malatyalı. Otuz yıldır kuryelere bedava mercimek veriyor, adına da kurye çorbası diyor.'],
      ['nazmi', 'Geldin mi aslanım? Otur bir dakika, çorban hazır.'],
      [N, 'Tezgâhın öbür ucunda Nazmi Usta’nın yeğeni Tuba çatal bıçak siliyor. Garsonluğu da kasayı da o yapıyor, boş kaldığı her an da burç yorumluyor.'],
      ['tuba', 'Boğa’ymışsın, değil mi? Bugün tekerlekli bir şeye dikkat et diyor.'],
      ['nazmi', 'Kızım, kuryeye tekerlek falı mı bakılır? Bunun her şeyi tekerlekli.'],
      [N, 'Nazmi Usta paketi uzatıyor. Fişin altında bir not var: “Mercimek, küçük ayran. Çorba sıcak olsun. Dördüncü kat, zili iki kere çalın. Saadet Hanım.”'],
      ['nazmi', 'Saadet Hoca’nın siparişini sen götür. Başka kuryeye kapıyı açmıyor artık. Çorbasına gizlice bir dilim limon koydum, sorarsa sen koymadın.']],
      ipucu: 'Lokantada ne kadar oturursan o kadar çok şey duyarsın. Ama sayaç seni bekletmez.',
      choices: [
        { t: 'Taburede oturup çorbanı iç.', to: 'a1b', set: 'corba_otur', guven: { puan: -1 } },
        { t: 'Çorbayı ayakta, üç kaşıkta bitir.', to: 'a1b', set: 'corba_ayak', guven: { puan: +1 } },
        { t: '“Tuba, Volkan yine ne çeviriyor?”', to: 'a1b', set: 'tuba_volkan', adim: 'k1_goz.tuba' }] },

    a1b: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Taburede çorbanı içiyorsun. Nazmi Usta tezgâhın arkasından mahalleyi anlatıyor: kimin dükkânı kapandı, kimin oğlu askerden döndü. Sayaç bu sırada kırmızıya dönüyor.', 'corba_otur'],
      [N, 'Üç kaşıkta bitirip kalkıyorsun. Nazmi Usta arkandan bakıp başını sallıyor.', 'corba_ayak'],
      ['nazmi', 'Çorba bekler, insan beklemez. Ama bu kafayla sen de çok beklemezsin.', 'corba_ayak'],
      ['tuba', 'Volkan dün buradaydı. Telefonda “VIP iş, tanesi bin beş yüz” diyordu. Beni görünce sustu. Volkan hiç susmaz.', 'tuba_volkan'],
      ['nazmi', 'Kız, müşterinin telefonuna kulak verme demedim mi sana?', 'tuba_volkan'],
      ['tuba', 'Kulak vermedim dayı, kulağım kendi gitti.', 'tuba_volkan'],
      [N, 'Paketi çantana koyup Fıstık’a biniyorsun. Saadet Hanım’ın sokağı iki dakika uzakta.']],
      next: 'a2' },

    a2: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Asansörsüz, dört katlı sarı bir apartman. Dördüncü kata kadar seksen iki basamak var; dört aydır her gün sayıyorsun.'],
      [N, 'Zili iki kere çalıyorsun. İçeride bir zincir, bir kilit, sonra bir kilit daha açılıyor.'],
      [N, 'Saadet Hanım yetmiş dokuz yaşında, emekli bir Fransızca öğretmeni. Saçları her zamanki gibi topuz, hırkasının cebinden bir zarf çıkarıyor. Zarfın üstüne kurşun kalemle “Merci” yazmış.'],
      ['saadet', 'Hoş geldin yavrum. Gir bir dakika. Şu telefona bakıver, gözlüğümü bulamıyorum.'],
      [N, 'Ayakkabılarını kapıda çıkarıyorsun. Saadet Hanım içeri gözlük aramaya gidiyor, beyaz kedisi Pamuk da arkasından.'],
      [N, 'Salonda yalnız kalıyorsun.']],
      next: 'g1ara' },

    g1ara: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'İçeriden çekmecelerin açılıp kapandığını duyuyorsun. Şömineli eski salon tertemiz, ama her şey olması gereken yerden biraz kaymış gibi.']],
      ipucu: 'Yalnız yaşayan biri korkunca evi de korkar. Kapıya, telefona, takvime bak.',
      oyun: { tur: 'ara', soru: 'Saadet Hanım gözlüğünü arıyor. Salona bak, bu evde ne değişmiş?', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'telefon', ad: 'Şömine rafındaki telefon', t: 'Ev telefonu şömine rafında, mumların arasında duruyor. Arayanlar listesinde aynı numara var: üç günde on dört kere. Hiçbiri yeğeni Cengiz değil.' },
          { yer: 'pencere', ad: 'Duvar pervazı', t: 'Pervazın üstüne iki kilit ambalajı sıkıştırılmış, fişi dünden. İkisi de pencere kilidi. Dördüncü kattaki bir pencere için.' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin ağzına bir takvim dayanmış. Ayın on beşine “Cengiz arar” yazılmış, yanına da bir soru işareti konmuş.' },
          { yer: 'lambader', ad: 'Gümüş şamdan', bos: true, t: 'Gümüş şamdanın dibinde bir kâse akide şekeri. Bir tane alıyorsun, Pamuk seni görüyor.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Pamuk post halının ortasına oturmuş, gözünü senden ayırmıyor. Bakışma yarışını o kazanıyor.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Duvardaki alçı çiçeğin bir yaprağı kırılmış, tozu hâlâ altında. Kimse süpürmemiş.' }],
        sonucMetni: { tamam: 'Telefon, kilitler, takvim: bu evde biri korkuyor.', eksik: 'Saadet Hanım gözlüğüyle dönüyor, sen hâlâ akide kâsesinin başındasın.' } },
      choices: [
        { t: 'Evdeki tuhaflıkları gördün.', to: 'a3', sonuc: 'tamam', set: 'g1_ev_gordu', adim: 'k1_goz.ev' },
        { t: 'Salonda oyalandın.', to: 'a3', set: 'g1_ev_bos' }] },

    a3: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım gözlüğünü takıp telefonu uzatıyor. Ekranda bir mesaj: “e-Devlet hesabınız askıya alınmıştır. Hesabınızı aşağıdaki bağlantıdan doğrulayınız.” Altında bir bağlantı, “hesabınız” da iki kere yanlış yazılmış.'],
      [N, 'Pencereye yeni kilitler, telefonda on dört arama, şimdi de bu mesaj. Hepsi aynı haftada olmuş.', 'g1_ev_gordu'],
      ['saadet', 'Dün de bir bey aradı. Çok kibar biriydi. “Hanımefendi, adınıza bir işlem yapılmış, sizi koruyacağız” dedi. Ben de korktum tabii.'],
      ['saadet', 'Ama devlet adamı, yalan söyleyecek değil ya.'],
      [N, 'Ekrandaki bağlantıya bakıyorsun. Bu mesajın aynısını geçen ay Tuba’nın annesi de almıştı; tıklamış, kartından üç bin lira çekilmişti.'],
      [N, 'Uygulama cebinde titreyip duruyor: “Teslimat bekleme süresi aşıldı.” Saadet Hanım gözlüğünün üstünden sana bakıyor.']],
      ipucu: 'Bir yabancının işine karışmak bazen ona yapabileceğin en büyük iyiliktir. Bazen de seni çıkamayacağın bir yere sokar.',
      choices: [
        { t: '“Saadet Hanım, bu dolandırıcı. Kimse sizi korumak için aramaz. Kimseye bir şey söylemeyin.”', to: 'a3b', set: 'k1_saadet_uyar', guven: { saadet: +1, puan: -1 }, delil: 'sms', adim: 'k1_goz.saadet',
          buyuk: 'Saadet Hanım bunu unutmayacak. Korktuğunda ilk seni arayacak.' },
        { t: '“Bir bakarım Saadet Hanım, şimdi acelem var.” Telefonu geri ver, merdivenlere koş.', to: 'a3b', set: 'k1_saadet_gec', guven: { puan: +1 },
          buyuk: 'Saadet Hanım kimseyi rahatsız etmemeye karar verdi. Sen de dahil.' }] },

    a3b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Mesajı silip numarayı engelliyorsun. Saadet Hanım ellerini dizine koyup bir süre bir şey demiyor.', 'k1_saadet_uyar'],
      ['saadet', 'Rauf olsaydı ilk bakışta anlardı. Matematikçiydi, sayılar onu kandıramazdı.', 'k1_saadet_uyar'],
      ['saadet', 'Bir daha ararlarsa seni ararım. Olur mu?', 'k1_saadet_uyar'],
      [N, 'Duvardaki siyah beyaz fotoğraflarda bıyıklı, gözlüklü bir adam var. Saadet Hanım senin baktığını görüyor.', 'k1_saadet_gec'],
      ['saadet', 'Rauf. On iki yıl oldu. Her yıldönümümüzde bana bir bilezik alırdı. Paris’e gidecektik, hep seneye kaldı.', 'k1_saadet_gec'],
      [N, 'Telefonu geri veriyorsun. Saadet Hanım “Tabii yavrum, işin var” diyor ve telefonu hırkasının cebine koyuyor. Merdivenlerin yarısına geldiğinde ekranın hâlâ yandığını hatırlıyorsun.', 'k1_saadet_gec'],
      [N, 'Kapıdan çıkarken elinde bir zarf daha var, bu sefer boş. Üstünde “À demain” yazıyor. Yarın görüşürüz demek.'],
      [N, 'Uygulamaya göre bu evde dört dakika kaldın, geç kalmış sayılıyorsun.']],
      next: 'a4' },

    a4: { set: 'sokak', mood: 'gergin', on: ['cemo', 'volkan'], lines: [
      [N, 'Akşamüstü Ergenekon Caddesi’ndeki benzinliğin arkasındasın. Çay ocağının önünde beş tabure, etrafta bir sürü motor var. Kuryeler molayı burada verir.'],
      [N, 'Cemo motorunun selesine yayılmış oturuyor. Yirmi sekiz yaşında, Adanalı, altı yıldır kurye. Elinde bir kâğıt var.'],
      ['cemo', 'Kardeşim, gel hele. Dilekçe yazdık, imza topluyoruz.'],
      [N, 'Kâğıtta üç madde var: kabul oranı cezası kaldırılsın, kuryelere kaza sigortası yapılsın, yağmur bonusu sabitlensin. Altında on dört imza.'],
      [N, 'Yan taburede Volkan oturuyor. Otuz bir yaşında, uygulamanın en yüksek puanlı kuryelerinden biri. Kırmızı ceketini uygulamadan değil, kendi parasıyla almış.'],
      ['volkan', 'Bunu kim okuyacak abi? Plazadakiler bizi haritada nokta olarak görüyor.'],
      ['cemo', 'Geçen ay Ali Bomonti’de düştü, kolu kırıldı. Kapıda ona geçmiş olsun bildirimi attı. Bandajlı Kapıcık resmiyle. Tek kuruş ödemediler.'],
      [N, 'Kimse gülmüyor. Cemo kalemi sana uzatıyor. Volkan da telefonunu.'],
      ['volkan', 'Sana bir şey diyeyim mi? İmza atan herkesin puanı düşüyor. Sendikayla karın doymuyor kardeşim. Esra hamile, mama parası lazım.']],
      ipucu: 'Bu kâğıdın bir kopyası mutlaka plazaya gidecek. Adının nerede durduğunu herkes bilecek.',
      choices: [
        { t: 'Kalemi al, imzanı at.', to: 'a4b', set: 'k1_dilekce_imza', guven: { cemo: +1, puan: -1 }, adim: 'k1_goz.cemo',
          buyuk: 'Adın artık Cemo’nun kâğıdında. Kapıda da bunu bilecek.' },
        { t: '“Abi, ben şimdilik dışarıda kalayım. Taksit var.”', to: 'a4b', set: 'k1_dilekce_ret', guven: { cemo: -1, puan: +1 }, adim: 'k1_goz.cemo',
          buyuk: 'Adın o kâğıtta yok. Cemo bunu unutmayacak, Kapıda da.' }] },

    a4b: { set: 'sokak', mood: 'gergin', on: ['cemo', 'volkan'], lines: [
      [N, 'Adını on beşinci satıra yazıyorsun. Cemo kâğıdı katlayıp göğüs cebine koyuyor ve omzuna bir şaplak atıyor.', 'k1_dilekce_imza'],
      ['cemo', 'İşte bu. Algoritmayı da insan yazıyor kardeşim, unutma.', 'k1_dilekce_imza'],
      [N, 'Cemo kâğıdı geri çekiyor, bir şey demiyor. Çayını bitirip bardağı tabağa biraz sert koyuyor.', 'k1_dilekce_ret'],
      ['volkan', 'Akıllı çocuk. Bak, ben de bugün bir iş aldım. Telegram’dan. Avukat evrakı taşıyorum, tanesi bin beş yüz.'],
      ['cemo', 'Hangi avukat kuryeye bin beş yüz verir Volkan?'],
      ['volkan', 'Zengin avukat abi. Kapıdan zarfı alıyorum, bir arabaya veriyorum. Soru sormak yok, şart bu.'],
      [N, 'Volkan telefonunu gösteriyor. Bu hafta yüz doksan bir teslimat yapmış. Sen yüz kırk dokuzdasın; prim için iki yüz gerekiyor.'],
      ['volkan', 'Pazar gecesine kadar sen iki yüzü görürsen ben sana bir hafta çay ısmarlarım. Göremezsen sen bana.'],
      [N, 'Cemo Volkan’a uzun uzun bakıyor. Sonra sana dönüp alçak sesle konuşuyor: “İyi çocukları da kullanırlar.”'],
      [N, 'Volkan motoruna binip gidiyor. Cemo seni Fıstık’ın yanına kadar yürütüyor.']],
      next: 'a4c' },

    a4c: { set: 'sokak', mood: 'gergin', on: ['cemo'], lines: [
      [N, 'Cemo kaskının arkasındaki etikete dokunuyor. Fıstık’ı ilk aldığın hafta senin kaskına da bir tane yapıştırmıştı: “Yavaş, Fıstık.”'],
      ['cemo', 'Benim bir arkadaşım vardı, Hakan. Üç yıl önce Dolmabahçe’de yağmurda bir minibüs çarptı. Sigortası yoktu.'],
      ['cemo', 'Şirket cenazeye çelenk yolladı. Logolu. Annesi çelengi kapının önüne bıraktı, içeri almadı.'],
      [N, 'Cemo kaskını çevirip iç tarafını gösteriyor. Süngerin üstüne tükenmez kalemle yazılmış: “Hakan. Yavaş git.”'],
      ['cemo', 'Cumartesi akşamı burada toplanıyoruz. Puanı düşenler, ceza yiyenler. Gelirsen sevinirim kardeşim.'],
      [N, 'Telefonun titriyor. Yeni sipariş: Feriköy, “Burcu K.” Müşteri notu tek kelime: “NEREDESİN??”']],
      ipucu: 'Cemo’ya verdiğin cevap, onun sana ne kadar yaslanacağını belirler.',
      choices: [
        { t: '“Gelirim abi.”', to: 'a4d', set: 'cemo_gel', guven: { cemo: +1 } },
        { t: '“Bakarım abi, söz veremem.”', to: 'a4d', set: 'cemo_bak' },
        { t: '“Abi, Hakan’ı bana neden anlattın?”', to: 'a4d', set: 'cemo_neden', guven: { cemo: +1 } }] },

    a4d: { set: 'sokak', mood: 'gergin', on: ['cemo'], lines: [
      ['cemo', 'Sen de bu yolda tek başınasın, ondan. Kimse tek başına durmasın diye anlatıyorum.', 'cemo_neden'],
      [N, 'Cemo motoruna binerken “Cumartesi, unutma” diye bağırıyor.', 'cemo_gel'],
      [N, 'Cemo omuz silkiyor. “Bakarsan iyi olur” deyip motoruna biniyor.', 'cemo_bak'],
      [N, 'Burcu K.’nın mesajları üst üste düşmeye devam ediyor. Kaskını takıp yola çıkıyorsun.']],
      next: 'a5' },

    a5: { set: 'apartman', lines: [
      [N, 'Burcu K. sen yola çıkmadan üç mesaj atmış. Kapısına vardığında sayı yediye çıkıyor.'],
      [N, 'Kapıyı pijamalı, saçı havlulu bir kadın açıyor. Elindeki telefonda hâlâ sana yazdığı mesaj açık.'],
      ['*', 'Burcu K. poşete bakıp “Yarım saattir bekliyorum” diyor. Uygulamada sipariş on bir dakika önce verilmiş.'],
      [N, 'Bahşiş butonunun üstünde parmağı bir an duruyor.']],
      ipucu: 'Bazı müşteriler yıldızı kalbinden verir, bazıları açlığından.',
      choices: [
        { t: '“Afiyet olsun, iyi akşamlar.” Gülümse ve git.', to: 'a5b', set: 'neredesin_kibar', guven: { puan: +1 } },
        { t: '“Buradayım, Burcu Hanım. Yolda yedi kere geldim aslında.”', to: 'a5b', set: 'neredesin_saka' },
        { t: 'Hiçbir şey deme, poşeti uzat.', to: 'a5b', set: 'neredesin_sus', guven: { puan: -1 } }] },

    a5b: { set: 'sokak', lines: [
      [N, 'Burcu K. kapıyı kapatırken “Siz de” diyor. Merdivendeyken bildirim düşüyor: beş yıldız, on lira bahşiş.', 'neredesin_kibar'],
      [N, 'Burcu K. önce kaşlarını çatıyor, sonra kahkahayı basıyor. “Haklısın ya” diyor. Dört yıldız, beş lira bahşiş, bir de gülen yüz.', 'neredesin_saka'],
      [N, 'Poşeti alıp kapıyı kapatıyor. Merdivendeyken bildirim düşüyor: üç yıldız. Açıklamaya “Kurye surat yaptı” yazmış.', 'neredesin_sus'],
      [N, 'Sıradaki sipariş Bomonti’de bir öğrenci evine. Sipariş notunda “Dört dürüm. Bir de hayatın anlamı.” yazıyor.']],
      next: 'a5e' },

    a5e: { set: 'apartman', lines: [
      [N, 'Kapıyı dört üniversiteli açıyor. Salonda yere serilmiş notlar, duvarda bir sınav takvimi, masada boş enerji içeceği kutuları var.'],
      [N, 'Aralarından gözlüklü biri poşeti alıp ciddi bir yüzle sana bakıyor. “Notu okudunuz mu? Hayatın anlamı da siparişteydi.”'],
      [N, 'Arkasındaki takvimde kırmızı kalemle “Algoritma Analizi, final” yazıyor. Bu dersi sen geçen yıl almıştın. Defterin hâlâ evde, yatağının altında.'],
      [N, 'Dördü de cevap bekliyor.']],
      ipucu: 'Bazen bir kapıda kendi eski hayatına rastlarsın. Ne kadar yaklaşacağın sana kalmış.',
      choices: [
        { t: '“Hayatın anlamı dördüncü soru. İlk üçü kolay, dördüncüye zaman ayırın.”', to: 'a5f', set: 'anlam_hoca' },
        { t: '“O stokta yok. Dürümün yanında acı sos var ama.”', to: 'a5f', set: 'anlam_saka', guven: { puan: +1 } },
        { t: 'Bir şey demeden takvime bakıp çık.', to: 'a5f', set: 'anlam_sus' }] },

    a5f: { set: 'sokak', lines: [
      [N, 'Gözlüklü çocuk “Sen bu dersi aldın mı?” diye soruyor. “Aldım” diyorsun. “Geçtin mi?” Geçtin. Dördü birden sana bakıyor, sanki kapıda bir hoca durmuş gibi.', 'anlam_hoca'],
      [N, 'Dördü birden gülüyor. Biri “Beş yıldız, acı sos için” diye bağırıyor.', 'anlam_saka'],
      [N, 'Merdivenleri inerken o takvim gözünün önünden gitmiyor. Senin takviminde artık sınav yok, sadece taksit tarihleri var.', 'anlam_sus'],
      [N, 'Akşam sekiz buçuk. Eve uğramadan önce bir sipariş daha düşüyor: Feriköy Gece Veteriner Kliniği. İki simit, bir ayran, bir kutu kedi maması.']],
      next: 'a5c' },

    a5c: { set: 'apartman', on: ['selin'], lines: [
      [N, 'Kliniğin camına beyaz harflerle “Yirmi dört saat açık” yazılmış, altına biri elle bir kelime eklemiş: “Gerçekten.”'],
      [N, 'İçeride yeşil önlüklü, saçlarını tepesinde toplamış genç bir kadın, bir kedinin patisini sarıyor. Yaka kartında “Vet. Hekim Selin” yazıyor.'],
      ['selin', 'Mamayı tezgâha bırak. Simitleri de bana ver, iki saattir bir şey yemedim.'],
      [N, 'Simidi ağzına götürmeden kediye bakıyor. Kedinin bir kulağı yırtık, kuyruğu yarım.'],
      ['selin', 'Sokaktan getirdiler. Böbrekleri iflas etmiş, adı bile yok. Sabaha çıkarsa ad koyacağım.'],
      [N, 'Kedi başını kaldırıp sana bakıyor. Selin de sana bakıyor; yorgun, biraz da meydan okur gibi.'],
      ['selin', 'Ne o, hiç kedi görmedin mi kurye?']],
      ipucu: 'Gece açık kalan bir yerde herkes biraz yorgundur. Kimi lafla, kimi susarak yaklaşır.',
      choices: [
        { t: '“Gördüm. Bu kadar inatçısını görmedim.”', to: 'a5d', set: 'selin_laf', guven: { selin: +1 } },
        { t: 'Cebindeki akide şekerini tezgâha bırak. “Senin için. Kedi için değil.”', to: 'a5d', set: 'selin_seker', guven: { selin: +1 } },
        { t: '“İyi nöbetler.” Çık.', to: 'a5d', set: 'selin_kac' }] },

    a5d: { set: 'sokak', lines: [
      ['selin', 'İnatçı olmasa çoktan ölmüştü. Bu mahallede inatçı olmayan yaşamıyor.', 'selin_laf'],
      [N, 'Selin ilk kez gülümsüyor, sonra hemen kediye dönüyor.', 'selin_laf'],
      [N, 'Selin şekere bakıyor, sonra sana. Kâğıdını açıp ağzına atıyor. “Bunu bir yaşlı teyzeden aldın” diyor. “Kokusundan belli.”', 'selin_seker'],
      [N, 'Kapıdan çıkarken Selin arkandan sesleniyor: “Mamanın parasını unuttun.” Dönüyorsun, parayı uzatıyor; parmakları bir an parmaklarına değiyor.', 'selin_kac'],
      [N, 'Fıstık’a binerken kliniğin camındaki kelimeye bir kez daha bakıyorsun. Gerçekten.']],
      next: 'a6' },

    a6: { set: 'ev', on: ['anne'], lines: [
      [N, 'Feriköy’de üçüncü kattaki iki oda bir salon. Annen mutfakta ayakta yemek yiyor; gece nöbetine çıkmadan önce hep böyle yapar.'],
      [N, 'Şişli’deki devlet hastanesinde hasta bakıcı. Önlüğü sandalyenin arkasında, babanın hırkası hâlâ salondaki koltukta duruyor.'],
      ['anne', 'Geldin mi yavrum? Tencerede kuru fasulye var.'],
      ['anne', 'Okul nasıl? Bu dönem hiç anlatmıyorsun.'],
      [N, 'Masada bankadan gelmiş bir zarf duruyor, ağzı açık. Babanın kredisinin bu ayki taksiti. Annen zarfı görmeni istemiyormuş gibi üstüne ekmek sepetini koyuyor.'],
      [N, 'Kaşığı tutan elin duruyor. Annen önlüğünü giyerken bir yandan sana bakıyor.']],
      ipucu: 'Bir yalan her gün biraz daha ağırlaşır. Ama doğruyu söylemenin de bir saati var.',
      choices: [
        { t: '“İyi anne. Yoğun.”', to: 'a6b', set: 'anne_yalan' },
        { t: '“Biraz zorlanıyorum aslında.”', to: 'a6b', set: 'anne_yarim', guven: { anne: +1 } },
        { t: '“Sen nasılsın? Belin ağrıyor mu?”', to: 'a6b', set: 'anne_konu' }] },

    a6b: { set: 'ev', on: ['anne'], lines: [
      ['anne', 'Yoğun olsun. Babanın istediği buydu.', 'anne_yalan'],
      [N, 'Annen kapıyı çekip çıkıyor. Kuru fasulye boğazında kalıyor.', 'anne_yalan'],
      ['anne', 'Zorlanırsın tabii. Kolay olsa herkes mühendis olurdu.', 'anne_yarim'],
      [N, 'Annen saçını okşayıp kapıya gidiyor. Eşikte bir an duruyor, bir şey soracak gibi oluyor; sormuyor.', 'anne_yarim'],
      ['anne', 'Belim beni bırakmaz. Sen konuyu değiştirme ama, yakalarım.', 'anne_konu'],
      [N, 'Annen gülerek çıkıyor. Konu değişti ama kapanmadı.', 'anne_konu'],
      [N, 'Buzdolabının kapağında annenin notu duruyor: “Kaskını tak, aklını da tak.” Annenin nöbeti sabaha kadar sürecek.']],
      next: 'a7' },

    a7: { set: 'apartman', mood: 'gece', on: ['mert'], lines: [
      [N, 'Gece ikiyi on geçiyor. Cihangir’de asansörsüz bir binanın yedinci katı. Kapının yanında elle yazılmış bir kâğıt: “Zil bozuk. Merdivenden seslenin, duyarım.”'],
      [N, 'Daha seslenmeden kapı açılıyor. Kulağında kulaklık olan, yirmi altı yaşlarında bir adam elinde mikrofonla duruyor.'],
      ['mert', 'Mercimek, ekstra limon, değil mi? Ben Mert. Merdivende nefes nefese kaldın, duydum.'],
      ['mert', 'Oyunlar için ses efekti yapıyorum. Senin motorunu aşağıda duydum, çok güzel bir öksürüğü var. Bir dakika kaydedebilir miyim?'],
      [N, 'Mikrofonun ucunda tüylü bir kılıf var. Mert ciddi.']],
      ipucu: 'Bazı müşteriler bir kere gelir. Bazılarının kapısı her gece aynı saatte çalar.',
      choices: [
        { t: '“Kaydet. Ama Fıstık’ın adını jenerikte görmek isterim.”', to: 'a7b', set: 'mert_kayit', guven: { mert: +1 } },
        { t: '“Bu kayıt kaç yıldız eder?”', to: 'a7b', set: 'mert_ucret' },
        { t: '“Başka gece. Sıradaki siparişim bekliyor.”', to: 'a7b', set: 'mert_numara', guven: { puan: +1 } }] },

    a7b: { set: 'sokak', mood: 'gece', on: ['mert'], lines: [
      [N, 'Yedi kat aşağı iniyorsunuz. Mert mikrofonu Fıstık’ın egzozuna tutuyor, sen gazı açıyorsun. Mert gözlerini kapatıp dinliyor.', 'mert_kayit'],
      ['mert', 'Fıstık. Not aldım. Jenerikte olacak.', 'mert_kayit'],
      ['mert', 'Beş yıldız ve bir limon.', 'mert_ucret'],
      [N, 'Cebinden bir limon çıkarıp avucuna koyuyor. Sen limona bakıyorsun, o sana. İkiniz de gülüyorsunuz.', 'mert_ucret'],
      ['mert', 'Tamam. Ama motorun bu öksürüğü gitmesin, söz mü?', 'mert_numara'],
      [N, 'Kapı kapanmadan Mert’in “Merdivenden iniş, gece, yedi kat” diye mırıldandığını duyuyorsun. Ayak seslerini de kaydetmiş.', 'mert_numara'],
      [N, 'Fıstık’a binerken telefonun titriyor. Tuba bu saatte uyanık.']],
      next: 'g1tuba' },

    g1tuba: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Kaldırımda motora yaslanıp mesajları açıyorsun.']],
      ipucu: 'Tuba her şeyi duyar ama hepsini söylemez. Doğru soruyu sorarsan söyler.',
      oyun: { tur: 'sohbet', kim: 'tuba', soru: 'Tuba yazıyor.', akis: [
        ['tuba', 'uyudun mu'],
        ['tuba', 'volkan bugün yine geldi. telefonda “kurtuluş, sarı apartman, perşembe” dedi'],
        { secenek: [
          { t: 'Sarı apartman mı? Hangi sokak?', y: 1, sonuc: 'iyi', cevap: [['tuba', 'bilmiyorum, beni görünce sustu'], ['tuba', 'volkan hiç susmaz. sustuysa bir şey var']] },
          { t: 'Volkan’a karışma Tuba.', y: -1, sonuc: 'kotu', cevap: [['tuba', 'dayım gibi konuştun. tamam karışmam']] },
          { t: 'Yatıyorum, sabah anlatırsın.', y: 0, cevap: [['tuba', 'tamam. ay yengeçte, iyi uyu']] }] },
        ['tuba', 'bir de grupta herkesin puanı düşmüş diyorlar. sen de bak'] ] },
      choices: [
        { t: 'Tuba’nın duyduklarını öğrendin.', to: 'a8', sonuc: 'iyi', set: 'g1_tuba_iyi', adim: 'k1_goz.tuba' },
        { t: 'Tuba’yı sabaha bıraktın.', to: 'a8', set: 'g1_tuba_bos' }] },

    a8: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Uygulamayı açıyorsun. Puanın 4,87’den 4,79’a düşmüş. Gerekçe kısmında tek satır var: “Çorba soğuktu.”'],
      [N, 'Kurtuluş’tan Cihangir’e kadar çorba sıcak gitti, bunu biliyorsun. Gece ikide Mert’in kapısında bile kabın kapağı buğuluydu.'],
      [N, 'Kuryeler grubunda mesajlar art arda düşüyor. Herkesin puanı aynı gece, aynı saatte düşmüş; çoğu da dilekçeye imza atan isimler.'],
      [N, 'Sonra bir e-posta geliyor. Gönderen: Burak Yılmaz, Kapıda Bölge Operasyon. Konu: “Performansınız hakkında görüşmemiz gerekiyor.”'],
      [N, 'Tuba’nın mesajı aklına geliyor: herkesin puanı düşmüş. Tuba yine haklı çıktı.', 'g1_tuba_iyi'],
      [N, 'İmzanı attığın gün, aynı gece. Tesadüf olamayacak kadar hızlı.', 'k1_dilekce_imza'],
      [N, 'İmza atmadığın hâlde senin puanın da düştü. Demek ki liste imzaya göre yapılmamış; benzinlikte kiminle oturduğuna bakılmış.', 'k1_dilekce_ret']],
      ipucu: 'Algoritmaya itiraz etmek bir formdur. Kime yazdığın ise bir karardır.',
      choices: [
        { t: 'İtiraz formunu doldur. “Çorba sıcaktı.”', to: 'a9', set: 'itiraz_et', guven: { puan: +1 } },
        { t: 'Gruba yaz: “Bende de düştü. Ne yapıyoruz?”', to: 'a9', set: 'cemoya_yaz', guven: { cemo: +1 } },
        { t: 'Telefonu cebine koy, bir sipariş daha al.', to: 'a9', set: 'sus_devam' }] },

    a9: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'İtiraz formuna “Çorba sıcaktı” yazıp gönderiyorsun. Otomatik cevap anında geliyor: “Geri bildiriminiz için teşekkürler şampiyon!”', 'itiraz_et'],
      [N, 'Grup bir dakika susuyor. Sonra Cemo yazıyor: “Hepimizde düştü. Cumartesi konuşacağız. Kimse tek başına itiraz etmesin.”', 'cemoya_yaz'],
      [N, 'Bir sipariş daha alıyorsun, sonra bir tane daha. Eve döndüğünde saat dört.', 'sus_devam'],
      [N, 'Saat dördü on geçe yatağa uzanırken telefonun yeniden titriyor. Lezzet Durağı’nın sipariş sisteminden bir not düşmüş, siparişi veren Saadet Hanım.'],
      [N, 'Telefonu yatağın kenarına bırakıp tavana bakıyorsun. Feriköy sessiz; aşağıda bir çöp kamyonu geçiyor, sonra bir martı bağırıyor.'],
      [N, 'Sipariş boş, not kısmında büyük harflerle tek bir satır var.'],
      [N, '“SAVCI OLDUĞUNU SÖYLEDİ. KORKTUM.”']],
      gelecek: 'Saadet Hanım bu saatte uyanık ve korkuyor. Telefonu biri daha arıyor.' }
  }
};
