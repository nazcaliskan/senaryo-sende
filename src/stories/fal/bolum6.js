import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 6: "Ocak Defteri"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: salı sabahı yokuşun dibinde Ece'nin annesi ve Mert gider -> okulun arka merdiveni, Kaan'ın bütün itirafı
// (provada ışıkları söndüren oydu) -> Köpük'te ekip: Defne, Kaan, Arda, Ece -> çarşamba Nurhan Hoca'nın Ocak defteri
// (1974 sayfası, yırtık ikinci kayıt; Hoca'nın kendi kaydı) -> yokuş, anneannenin ilk inişi -> gece oda.
// Bitiş (son: true): Kaan kendi en değerli kelimesini Lâl'e verip oyuncunun "hayır"ını geri almıştır. Oyuncu bir hafta sonra
// ilk kez "Hayır" der. Kaan'ın sesli mesajında oyuncunun adının yerinde bir boşluk var.
//
// Yeni kural (bu bölümde açılır):
// 13. Kelimeye kelime: Lâl Hanım'a gönüllü verilen kelime, verenin ağzından o an gider; karşılığında istenen şişe açılır ve
//     içindeki kelime sahibine döner. Kelimeyi başkası için de verebilirsin.
// Kanon: 2. bölümdeki genel provada ışıkları yarım saniye söndüren Kaan'dı (Lâl'in mesajıyla). Defne'ye de Lâl not yollamıştı.
//
// Mekânlar: sokak (yokuşun dibi, akşam yokuş), okul (arka merdiven, Hoca'nın sınıfı), kafe (Köpük), oda.
// Karakterler (bu bölümün cast'ı): arda, hoca.
//
// Önceki bölümlerden okunan bayraklar: yeter_simdi, yeter_bekle, soylenmeyen, ece_sor, ece_sorma, kaan_bekle, kaan_zorla,
//   alin_alina, hocaya_guven, hoca_siir, hocadan_kac, eceyle_defne, eceyi_sec, uc_kiz_foto, arda_randevu, arda_dost, ece_arda,
//   nermine_ugra, eve_don, kaanla_yuru, anneye_ocak, anneyi_koru, kabin, isik_kesti, kaan_yalan_fark, defneyi_gosterdi,
//   suc_bende, defneyi_korudu, ece_ortak, fincan_defneye, kahve_sozu.
// Bu bölümün bayrakları:
//   mert_parola / ece_anne_konus / ece_yaninda      yokuşun dibinde veda
//   kaani_affet / kaana_kiz / kaana_neden           Kaan'ın itirafı
//   yanak / el_sik / yuru_git                       itiraftan sonra
//   ekip_sen / ekip_defne / ekip_hep                Köpük'te plan
//   yirtik_sayfa / anne_kaydi / hoca_kaydi          Ocak defteri
//   hocaya_okudu / hocaya_okumadi                   Hoca'nın kendi kaydı
//   anneyi_indir / anneyi_cikar / anneyi_izle       anneannenin ilk inişi
//   kuzen_baris / defne_yaninda / kuzen_kendi       Köpük'ün önünde iki kuzen
//   telveye_yaz / telveye_bak                       gece, ikiz telve
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum6 = {
  start: 'g1',
  nodes: {
    g1: { set: 'sokak', bolum: 'Bölüm 6 · Ocak Defteri', mood: 'safak', on: ['ece'], lines: [
      [N, 'Bir arabanın bagajı kapanınca çıkan ses, bir kapının kapanma sesinden daha uzun sürüyor. Sabah yedi. Yokuşun dibi.'],
      [N, 'Ece’nin babasının eski arabası değil bu. Teyzesinin kocasının arabası, beyaz, plakası İzmir. Gece yarısı gelmiş. Bagajında iki bavul, bir koli, bir de üstünde Mert yazan bir sırt çantası.'],
      [N, 'Ece’nin annesi ön koltukta. Kemerini takmış. Camı açık ama dışarı bakmıyor. Kucağında bir termos, kapağını açıp kapatıyor. Açıp kapatıyor.'],
      [N, 'Ece kaldırımda, babasının yanında. Babası ellerini ceplerine sokmuş, çıkarmış, yine sokmuş. Bir şey söyleyecek, söylemiyor. Bu ailede herkes bu hafta bir şey söylemiyor.'],
      [N, 'Ece seni görünce elini kaldırmıyor. Başını sallıyor, bir kere. Gözleri şiş. Atkısı burnuna kadar çekili, ilk günkü gibi. İlk gün ne kadar uzak.'],
      [N, 'Ece dün gece söylenmeyenlerini saymıştı. Altı tane. Bu sabah yedincisi dudaklarında, atkısının altında. Gördüğünü biliyorsun. Söylemeyeceğini de.', 'soylenmeyen'],
      [N, 'Ece dün gece yeter demeye çalışmıştı. Ye. Sonra hiçbir şey. Bu sabah dudakları o hecenin şeklinde donmuş gibi.', 'yeter_simdi'],
      [N, 'Ece’ye beklemesini söylemiştin. Bu sabah Ece bekliyor. Kaldırımda, babasının yanında, bir arabanın kalkmasını. Beklemenin neye benzediğini ikiniz de ilk defa görüyorsunuz.', 'yeter_bekle'],
      [N, 'Arka koltuğun camı iniyor. Mert. Pijamasının üstüne mont giydirilmiş, saçı bir tarafa yatmış. Camdan başını uzatıp sana bakıyor. Ciddi.'],
      ['ece', 'Parolayı söyleyecekmiş. Bütün gece prova yaptı. Uyumadı. Annem de uyumadı. Babam da. Ben de. Bu ailede bu gece kimse uyumadı. Bir tek pirinç uyudu herhalde.'],
      [N, 'Ece’nin annesi sana bakıyor. Yorgun, yine de gülümsemeye çalışıyor. Gülümsemesi yarım kalıyor. “Ece’ye göz kulak ol” diyor. Sonra kendini düzeltiyor: “Birbirinize.”'],
      [N, 'Ece’nin babası arabanın kapısına eğiliyor, karısına bir şey söylüyor. Kadın başını sallıyor. Adam elini camın kenarına koyuyor. Kadın elini onun elinin üstüne koyuyor. Bir saniye. Sonra ikisi de çekiyor.'],
      [N, 'Ece bunu görüyor. Sana bakmıyor ama dirseği dirseğine değiyor. Bunun ne demek olduğunu biliyorsun. Bakma demek. Ben bakıyorum, sen bakma.'],
      [N, 'Yokuşun başından simitçinin sesi geliyor. Mahalle uyanıyor. Bir kedi bakkalın kepenginin önüne oturmuş, kuyruğunu ayaklarına dolamış, olanları seyrediyor.']],
      ipucu: 'Araba gitmek üzere. Mert’e dönersen bir çocuğun vedasını kolaylaştırırsın; anneyle konuşursan bir anneyi tutmaya çalışırsın; Ece’nin yanında durursan yalnızca durursun, bu da az şey değil.',
      choices: [
        { t: 'Mert’in camına eğil: “Parola?”', to: 'g1b', set: 'mert_parola', guven: { ece: +1 }, toast: 'Mert gülmemek için dudağını ısırdı.' },
        { t: 'Ece’nin annesinin camına git: “Gitmeden önce Ece’yle bir kere daha konuşun.”', to: 'g1b', set: 'ece_anne_konus', guven: { ece: +1, anne: +1 } },
        { t: 'Hiçbir şey yapma. Ece’nin yanına geç, omzunu omzuna değdir.', to: 'g1b', set: 'ece_yaninda', guven: { ece: +1 } }] },

    g1b: { set: 'sokak', mood: 'safak', on: ['ece'], lines: [
      [N, 'Camın önüne eğiliyorsun. “Parola?” Mert bir an düşünüyor, sonra iki eliyle cama vuruyor. Tık tık, tıııık. İki kısa, bir uzun. Sonra kendisi de bunu yaptığına inanamıyormuş gibi gülüyor.', 'mert_parola'],
      [N, 'Mert cebinden bir şey çıkarıp sana uzatıyor. Kalesinin kapısı. Terliğin tekini. “Kale sende kalsın” diyor. “Ablam içine girsin diye. Ben dönünce geri alırım.”', 'mert_parola'],
      [N, 'Terliği alıyorsun. Mavi, çocuk numarası, tabanında bir kale çizimi. Ece arkanda bir ses çıkarıyor; gülme ile ağlama arasında, ikisinin de yarısı.', 'mert_parola'],
      [N, 'Ece’nin annesinin camına eğiliyorsun. Kadın termosun kapağını bırakıyor. Sana bakıyor. Sonra Ece’ye. Bir şey anlıyor; kapıyı açıyor, iniyor.', 'ece_anne_konus'],
      [N, 'Ece’yle annesi kaldırımda, arabanın yanında, birbirine sarılıyor. Konuşmuyorlar. Sarılmanın içinde bir şeyler söyleniyor ama sen duymuyorsun. Duymaman gerekiyor.', 'ece_anne_konus'],
      [N, 'Ece annesinin kulağına bir şey fısıldıyor. Kadın gözlerini kapatıyor. Sonra Ece’nin saçını düzeltiyor, atkısını burnundan indiriyor. “Yüzünü göreyim” diyor.', 'ece_anne_konus'],
      [N, 'Ece’nin yanına geçiyorsun. Omzun omzuna değiyor. Ece kıpırdamıyor ama ağırlığının bir kısmını sana veriyor. Bir kısmını. Yeterince.', 'ece_yaninda'],
      [N, 'Araba kalkıyor. Ne lastiği patlıyor, ne motoru stop ediyor, ne yolda bir kedi çıkıyor. Hiçbir şey ertelenmiyor. Annesinin taşınması, kelimesi kelimesine, erteleme konusu değil.', 'ece_yaninda'],
      [N, 'Araba yokuşun dibini dönüyor ve kayboluyor. Mert son ana kadar camdan el sallıyor. Ece de sallıyor. Babası sallamıyor; ceplerinde elleri, yumruk.'],
      [N, 'Ece’nin babası bir şey söylemeden apartmana giriyor. Kapı arkasından ağır ağır kapanıyor. Ece kaldırımda. Sen yanında. Kedi kepengin önünden kalkıp gidiyor; gösteri bitti.'],
      ['ece', 'Okula gidelim. Gitmezsem eve girerim. Eve girersem babamla aynı odada otururuz ve ikimiz de duvara bakarız. Bunu dün akşam denedik. İyi bir aktivite değil.'],
      [N, 'Yokuşu birlikte çıkıyorsunuz. Simitçi iki simit uzatıyor, para istemiyor. Ece birini ikiye bölüyor. Büyük yarısını sana uzatırken eli duruyor, bir an. Sonra uzatıyor.']],
      next: 'g2' },

    g2: { set: 'okul', bolum: 'Salı · Arka merdiven', on: ['kaan'], lines: [
      [N, 'Okulun arka merdiveni. Spor salonunun yanındaki, kimsenin kullanmadığı, çatıya çıkan merdiven. Yarısında bir pencere, camı kırık, bantla yapıştırılmış. Kaan’ın mesajı: “Arka merdiven. Öğle. Yalnız. Lütfen.”'],
      [N, 'Kaan merdivenin ortasında oturuyor. Dizleri göğsünde, defteri kucağında kapalı. Seni görünce kalkmıyor. Bir basamak yukarı kayıyor, yanında yer açıyor.'],
      [N, 'Dün gece iskelede beklerim demiştin. Kaan bunu bugün de hatırlıyor. “Beklemene gerek kalmadı” diyor ilk iş. “Ben beklemekten yoruldum. Kendimi beklemekten.”', 'kaan_bekle'],
      [N, 'Dün gece iskelede teklifi sormuştun. Yarısını almıştın. Kaan bugün öbür yarısını getirmiş; yüzünden belli, bir taşı taşır gibi.', 'kaan_zorla'],
      [N, 'Dün gece alnını alnına dayamıştın. Kaan bugün sana bakmıyor. Bakarsa anlatamayacağını biliyor. Merdivenin kırık camına bakıyor.', 'alin_alina'],
      [N, 'Dün gece deniz kenarında yürümüştünüz. Martıya simit atmıştın. Kaan bugün cebinden bir parça bayat simit çıkarıyor, avucunda ufalıyor. Konuşmaya başlamak için bir şey yapması gerekiyor.', 'kaanla_yuru'],
      ['kaan', 'Anlatacağım. Hepsini. Sonra sen ne dersen. Konuşma, lütfen. Konuşursan duraklarım. Duraklarsam bir daha başlayamam.'],
      ['kaan', 'Geçen kış Lâl Hanım bizim kapıyı çaldı. Babaanneme bir şey yapılabileceğini söyledi. Gümüş bir çizgiyi silebilir dedi. Ama gümüşün bir şeye ihtiyacı varmış. Bakır cezveye. Saniye’nin torununa geçecek olan.'],
      ['kaan', 'Senin adını, doğum gününü o verdi bana. Taşın, dedi. Yanına yerleş. Cezveyi al ya da ödünç iste ya da… bir yolunu bul. Ben de taşındım. İlk gün adını Ece’ye sordum, bildiğim halde. Duymak istedim.'],
      [N, 'Kaan bileğini ovuşturuyor. Bağcığın ya da boncuğun olmadığı yeri. Saat yönünün tersine. Utandığı zaman.'],
      ['kaan', 'Okul yolunda vitrinlere bakıyordum ya. Yansımalara. Fark etmişsindir. Lâl Hanım’ın arabasını arıyordum. Siyah, uzun burunlu. Her köşede bekliyor sanıyordum. Bir kere bile görmedim. Ama hep aradım.'],
      ['kaan', 'Defterimin ilk sayfası. Kelimesi kelimesine ne demek. Onu da Lâl Hanım’ın bir cümlesinden yazdım. Bakır kelimesi kelimesine yapar, dedi. Ben de anlamak istedim. Anlayınca da korktum.'],
      ['kaan', 'Sonra seni gördüm. Simitçinin camında saçını düzeltiyordun. İlk gün. Bunu sana söyledim. O kısmı yalan değildi. Hiçbir kısmı yalan değildi aslında. Sadece eksikti.'],
      ['kaan', 'Gerisi şu. Provada. Kabindeydim. Telefonuma bir mesaj geldi. Lâl Hanım’dan. Tek satır: Işıkları yarım saniye söndür. Söndürdüm. Yarım saniye. Aşağıda Defne senin çantana uzandı.'],
      [N, 'Provanın o anı kafanda yerine oturuyor. Işıklar yarım saniye sönüp yanmıştı. Aşağıda kim vardı diye sormuştun kendine. Cevap kabindeymiş. Senin yanında, merdivenin başında.', 'kabin'],
      [N, 'Provanın o anı kafanda yerine oturuyor. Işıklar yarım saniye sönüp yanmıştı. Herkes bir sigorta sandı. Sen de. Sigortanın adı Kaan’mış.', '!kabin'],
      ['kaan', 'Defne’nin ne yapacağını bilmiyordum. Yemin ederim. Lâl Hanım’ın cezveyi Defne’den alacağını sanıyordum. Defne bir dilek tuttu. Gösteri oldu. Sonra ben… Sonra her şey değişti.'],
      [N, 'Gösteride ışıkları birlikte kesmiştiniz. Sigorta panosunun önünde. Kaan’ın eli senin elinin üstündeydi, şalterin üstünde. Yarım saniyeyi geri almak ister gibi bütün salonu söndürmüştü.', 'isik_kesti'],
      ['kaan', 'Gösteri gecesi Nurhan Hoca bana döküm uzattı. İçmedim. Unutmak istemedim. Seni. Bunu da söyledim. Şimdi bitti. Hepsi bu. Şimdi sen konuş. Ne dersen.']],
      ipucu: 'Kaan sana bütün kartlarını açtı. Affedersen bir kapı açılır, kızarsan bir kapı kapanır ama yarın yine çalınabilir; nedenini sorarsan ona kendi cevabını buldurursun.',
      choices: [
        { t: 'Elini dizine koy: “Biliyorum. Bir de anlattın. Bu yeter.”', to: 'g2b', set: 'kaani_affet', guven: { kaan: +1 }, toast: 'Kaan’ın omuzları indi.' },
        { t: 'Kalk: “Bütün bu hafta yalan bir hikâyenin içinde mi yaşadım?”', to: 'g2b', set: 'kaana_kiz', guven: { kaan: -1, defne: +1 } },
        { t: 'Kıpırdama, sor: “Neden şimdi? Neden bugün anlattın?”', to: 'g2b', set: 'kaana_neden', guven: { kaan: +1, anne: +1 } }] },

    g2b: { set: 'okul', on: ['kaan'], lines: [
      [N, 'Elini dizine koyuyorsun. Kaan elinin üstüne bakıyor, uzun uzun. Bir şey kırılıyor yüzünde, sonra yeniden yapışıyor; bantla yapıştırılmış merdiven camı gibi. Çatlak duruyor ama tutuyor.', 'kaani_affet'],
      ['kaan', 'Bu kadar kolay olmamalı. Bilmiyorum. Bağırsan daha iyi olurdu belki. Bağırmadın. Şimdi neyle başa çıkacağımı bilmiyorum.', 'kaani_affet'],
      [N, 'Ayağa kalkıyorsun. Sesin merdivenin boşluğunda yukarı çıkıyor, çatı kapısına çarpıp geri geliyor. Kaan başını kaldırmıyor. Hak ettiğini bilen biri gibi oturuyor.', 'kaana_kiz'],
      ['kaan', 'Hayır. Yani evet. İlk üç gün evet. Sonra değil. Ama ilk üç günü geri alamam. Fincan bile alamaz. Ters çevirsen de bedel kalır. Bunu senden öğrendim.', 'kaana_kiz'],
      [N, 'Kaan bir süre düşünüyor. Gerçekten düşünüyor; dudakları kıpırdıyor, cevabı içinden bir kere söylüyor, beğenmiyor, yeniden kuruyor.', 'kaana_neden'],
      ['kaan', 'Çünkü dün gece babaannem radyoyu açtı ve yüksek yerde ağladı. Çünkü Lâl Hanım dün bana bir mesaj daha attı: Yedinci gece cezve bende olacak, sen de işini bitirmiş olacaksın. Bitirmek istemiyorum.', 'kaana_neden'],
      ['kaan', 'Bir de çünkü… sen bana hiç yalan söylemedin. Hayır diyemezken bile. Olmaz dedin, düşüneceğim dedin, bekle dedin. Hiç yalan söylemedin. Bunu fark edince utandım.', 'kaana_neden'],
      [N, 'Merdivenin kırık camından bahçenin sesi geliyor. Top, bağırış, düdük. Çok uzak. Burada yalnızca ikiniz ve bir bant parçası rüzgârda pırpır ediyor.'],
      [N, 'Kaan defterini açıyor. Bir sayfayı yırtıp sana uzatıyor. Lâl Hanım’ın mesajlarının bir listesi, tarihleriyle, kendi el yazısıyla. Kopyalamış. Hepsini. Gösterinin gecesi, provanın gecesi, bu sabah.'],
      ['kaan', 'Al. Belki işine yarar. Ocak’ta bir şey kanıtlamak gerekirse. Ya da yakarsın. İkisi de olur. Ben yazdım, sen karar ver. Bu hafta hep böyle oldu zaten.'],
      [N, 'Kâğıdı alıyorsun. Son satır bu sabahın tarihi. Lâl Hanım’ın bu sabahki mesajı: “Kelimeye kelime, çocuk. Unutma. Herkesin bir fiyatı var. Seninki ne?”'],
      [N, 'Kaan’ın yüzü yakın. Öğle zili çalmak üzere. Bir şey yapman gerekiyor, ya da yapmaman. Kaan bekliyor. Bu sefer beklemeye razı biri gibi değil; beklemeyi seçmiş biri gibi.']],
      ipucu: 'Bu merdivende bir şey başlayabilir ya da bir anlaşma imzalanabilir. Yürüyüp gidersen Kaan’a düşünme zamanı bırakırsın, ama ikinize de.',
      choices: [
        { t: 'Eğil, yanağına küçük, kısa bir öpücük kondur', to: 'g2c', set: 'yanak', guven: { kaan: +1 }, toast: 'Kaan’ın kulakları yandı.' },
        { t: 'Elini uzat: “Ortak mıyız? Lâl’e karşı. Bundan sonra her mesajı bana göstereceksin.”', to: 'g2c', set: 'el_sik', guven: { kaan: +1, anne: +1 } },
        { t: 'Kâğıdı katla, cebine koy, merdivenden in. Arkana bakma.', to: 'g2c', set: 'yuru_git', guven: { kaan: -1 } }] },

    g2c: { set: 'okul', bolum: 'Okul çıkışı · Kapı', on: ['ece', 'arda', 'kaan?!yuru_git'], lines: [
      [N, 'Eğiliyorsun. Yanağı sıcak, nane şekeri kokuyor. Bir saniye. Zil çalıyor tam o anda, bütün okul aynı anda bağırıyor, sanki hepsi gördü. Kaan yerinden kıpırdamıyor. Merdivenden inerken arkandan “Bekle” diyor. Sonra: “Hayır, gitme. Yani git. Ama bekle.”', 'yanak'],
      [N, 'Kaan elini sıkıyor. Sıkı, uzun, iki yetişkin gibi. Sonra bırakmıyor. El sıkışma bir el tutmaya dönüşüyor. İkiniz de fark ediyorsunuz. İkiniz de bir şey demiyorsunuz.', 'el_sik'],
      [N, 'Merdivenden iniyorsun. Arkana bakmıyorsun. Üçüncü basamakta Kaan’ın sesi geliyor, çok alçak: “Haklısın.” Haklı olmak istemiyordun.', 'yuru_git'],
      [N, 'Öğleden sonraki dersler uzun. Tarih öğretmeni bir savaşın neden ertelendiğini anlatıyor; Ece sıranın altından sana bakıyor, ikiniz de gülmemek için dudağınızı ısırıyorsunuz. Ertelenen her şey bu hafta size bir şaka gibi geliyor. Acı bir şaka.'],
      [N, 'Okul çıkışı. Demir kapının önü kalabalık. Kalabalığın ortasında, kapının hemen dışında, bir bisikletin selesine yaslanmış biri. Kızıl kahverengi önlük, kollar sıvalı. Arda. Elinde bir termos, iki karton bardak.'],
      [N, 'Okulun öğrencileri Arda’ya bakıyor. Köpük’ün çocuğu. Herkes tanıyor; herkes bir kere orada bir şey içmiş, bir kere orada bir şey anlatmış. Arda kimseye bakmıyor. Kapıdan çıkan Ece’ye bakıyor.'],
      ['arda', 'Kahve değil, ıhlamur. Büyüsüz. Annen gitti, duydum. Bütün çarşı duydu. Çarşı her şeyi duyar. Ihlamur iyi gelir. Babaannem öyle derdi. Her şeye ıhlamur.'],
      [N, 'Ece termostan uzatılan bardağı alıyor. Arda’ya bakıyor. Bir şey söyleyecek, söylemiyor. Ihlamuru içiyor. Ağzı yanıyor. Gülüyor. Arda da gülüyor. Sen ikisinin arasında bir adım geride duruyorsun.'],
      [N, 'Ece’nin gülüşü bir an tanıdık geliyor. Kulisin karton ayının önündeki gülüş değil. Daha yeni bir şey. Henüz adı konmamış.', 'ece_arda'],
      [N, 'Arda ikinci bardağı sana uzatıyor. Göz kırpıyor. “Perşembe” diyor. “Unutmadım.” Ece bardağının üstünden ikinize bakıyor. Bir şey anlamaya çalışıyor. Anlamak istemiyor.', 'arda_randevu'],
      [N, 'Kaan okulun merdivenlerinden iniyor. Arda’yı görüyor, termosu, bardakları. Bir an duruyor. Sonra yanınıza geliyor. Arda ona da bir bardak uzatıyor. Kaan alıyor. Teşekkür ediyor. İkisi de bir yudum alıyor, aynı anda, aynı yüzü yapıyor: çok sıcak.', '!yuru_git'],
      [N, 'Kaan merdivenlerden iniyor, sizi görüyor, yolunu değiştirip öbür kapıdan çıkıyor. Arda bunu görüyor. Sana bakıyor. Bir şey sormuyor. Bardağının kapağını kapatıyor.', 'yuru_git'],
      ['arda', 'Toplantı. Köpük’te. Şimdi. Annem dükkânı kapattı. Herkes gelsin. Defne de geliyor, ona da söyledim. Sahil yolunda kaldırım çalışması var, arkadan dolaşın.'],
      [N, 'Bisikletini sürüyerek yürüyor Arda. Ece yanında. Sen arkalarında. Ece bir ara dönüp sana bakıyor, kaşlarını kaldırıyor: ne oluyor? Omuz silkiyorsun. Ece de omuz silkiyor. İkiniz de biliyorsunuz.']],
      next: 'g3' },

    g3: { set: 'kafe', bolum: 'Köpük', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Köpük. Okul çıkışı. Beş masanın ikisi birleştirilmiş, çevresine altı sandalye çekilmiş. Arda’nın işi. Masanın ortasında bir tabak kurabiye, bir demlik çay. Kahve yok. “Bugün kahve yok” diyor Arda. “Bugün herkes ayık.”'],
      [N, 'Masada Ece, Defne, Arda, sen. Kaan kapıda. Defne’yi görünce duruyor. Defne de onu görüyor. Kuzenler. Babaları kardeş. Aralarında bir cam kadar ince bir şey var, bugün çatlak.'],
      [N, 'Kaan sana anlattığını Defne’ye de anlatmış olmalı. Ya da Defne bir şekilde bilmiş. Defne sandalyesinden kalkmadan konuşuyor, sesi düz, program okur gibi.'],
      ['defne', 'Işıklar. Yarım saniye. Bu kişi… ben… sigorta sanmıştım. Kabinde sen vardın. Biliyordum aslında. Bilmek istemedim. Bana not yollayan kadının kim olduğunu da bilmek istemedim.'],
      ['defne', 'Not şuydu: Fincanının ikizi bakırdan doluyor. Bir kere dile; baksın sana. İmza yoktu. Gümüş mürekkep vardı. Bu kişi o mürekkebi o gün tanımadı. Dün gazinoda tanıdı.'],
      [N, 'Defne’yi Ocak’ta göstermiştin. Defne bunu da hatırlıyor; sana bakmıyor, ama sana konuşuyor. Herkesin önünde dürüst olmanın bedelini sana da ödetmek ister gibi.', 'defneyi_gosterdi'],
      [N, 'Defne’yi Ocak’ta korumuştun. Defne bugün masada sana en yakın sandalyede. Bunu seçmiş.', 'defneyi_korudu'],
      [N, 'Ocak’ta suçu üstlenmiştin. Defne bugün çayını sana koyuyor, ilk iş. Bir şey söylemeden. Defne’nin teşekkürü bu.', 'suc_bende'],
      [N, 'Dün Arda’ya Ece’yi göstermiştin. Bugün masada Arda Ece’nin karşısında oturuyor, kurabiye tabağını hep onun tarafına itiyor. Ece fark etmiyor. Ya da fark etmemiş gibi yapıyor. Ece bu konuda iyidir.', 'ece_arda'],
      [N, 'Perşembe akşamı için Arda’ya evet demiştin. Arda bugün sana bakarken gülüşü yana kayıyor, sonra kapıdaki Kaan’a kayıyor, sonra yine sana. Hesap yapan bir gülüş.', 'arda_randevu'],
      [N, 'Kaan kapıdan içeri giriyor. Masaya gelip boş sandalyeye oturuyor. Altı sandalye, beş kişi. Boş sandalye kimin? Kimse sormuyor. Herkes biliyor. Mert’in. Ya da Nermin Hanım’ın. Ya da bir başkasının.'],
      ['arda', 'Toplantı. Gizli. Annem dükkânı kapattı, kapıya “Tadilat” yazdı. Tadilat bizde yılda bir olur, o da hiç olmaz. Yani bugün önemli bir gün. Başlayalım.'],
      ['arda', 'Durum şu. Dört gün var. Cumartesi gecesi bakır cezve Ocak’a teslim edilecek ya da sen borcunu kapatacaksın. Borç ne, kimse bilmiyor. Lâl Hanım biliyor. O söylemiyor.'],
      ['ece', 'Bir de pirinç. Benim. Annem gitti. Babam duvara bakıyor. Yeter diyemiyorum. Ya da demek istemiyorum. Hangisi olduğunu bilmiyorum. Bu da gündeme eklensin.'],
      [N, 'Masanın etrafındaki yüzler sana dönüyor. Ocak’ın yarım dairesi gibi. Ama bu sefer bakışlar seni yargılamıyor. Bekliyorlar. Senden bir şey bekliyorlar.']],
      ipucu: 'Masanın başı boş. Oturursan herkes sana bakar ve sen herkese karşı sorumlu olursun. Defne’ye bırakırsan bir program çıkar. Herkesi eşit tutarsan karar yavaş ama ortak olur.',
      choices: [
        { t: 'Masanın başına geç: “Cezve benim. Plan da benim olsun. Ama hepinize ihtiyacım var.”', to: 'g3b', set: 'ekip_sen', guven: { ece: +1, kaan: +1 } },
        { t: 'Defne’ye dön: “Sen her şeyi kronometreyle tutarsın. Programı sen yap.”', to: 'g3b', set: 'ekip_defne', guven: { defne: +1 }, toast: 'Defne kronometresini masaya koydu.' },
        { t: 'Ortaya bir kâğıt koy: “Herkes bir şey yazsın. Bildiğini, korktuğunu, istediğini.”', to: 'g3b', set: 'ekip_hep', guven: { arda: +1, defne: +1 } }] },

    g3b: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Masanın başına geçiyorsun. Sandalye diğerlerinden biraz daha yüksek, babaanne usulü. Oturunca herkes biraz aşağıda kalıyor. Bunu sevmiyorsun. Ama oturuyorsun.', 'ekip_sen'],
      [N, 'Ece masanın altından ayağını ayağına değdiriyor. Kaan defterini açıp boş bir sayfa çeviriyor. Arda kalemini kulağının arkasından alıyor. Defne kronometreyi kurmuyor; bekliyor.', 'ekip_sen'],
      [N, 'Defne kronometresini masaya koyuyor. Bir düğmeye basıyor. Sayı akmaya başlıyor. Defne’nin yüzü ilk defa bu hafta rahatlıyor. Bir program. Saat. Kural. Onun dili.', 'ekip_defne'],
      ['defne', 'Çarşamba: defter. Nurhan Hoca’nın 1974 sayfası. Perşembe: ne bulursak. Cuma: Hoca’nın sınavı, gerçek, büyüsüz, bunu unutmayın. Cumartesi: Ocak. Bu kişi… ben… her şeyi yazarım.', 'ekip_defne'],
      [N, 'Ortaya bir kâğıt koyuyorsun. Kimse önce yazmıyor. Sonra Ece kalemi alıyor, bir şey yazıp kâğıdı katlıyor, Arda’ya veriyor. Arda yazıyor, katlıyor. Kaan. Defne. En son sen.', 'ekip_hep'],
      [N, 'Kâğıdı açıyorsunuz. Ece: Korkuyorum. Arda: Ben de. Kaan: Bir isim yazmış, sonra karalamış; karalamanın altında bir O harfi seçiliyor. Defne: Babaannemin bana bakmasını istiyorum. Hâlâ.', 'ekip_hep'],
      [N, 'Kâğıtta senin satırın boş. Kalemi tutuyorsun. Ne yazacağını biliyorsun ama yazarsan gider. Söylersen olur, yazarsan gider. Yazmıyorsun. Kimse sormuyor.', 'ekip_hep'],
      [N, 'Plan şuna dönüyor: Lâl Hanım’ın ne istediğini bulmak. Borcu bulmak. 1974’te ne olduğunu bulmak. Nurhan Hoca’nın defteri bunun ilk kapısı.'],
      ['arda', 'Bir şey daha. Babaannem derdi ki gümüş hiçbir şeyi bedava toplamaz. Elli yıldır kelime biriktiren biri, bir kelime arıyordur. Kendi kelimesini. Herkes kendi kelimesini arar.'],
      [N, 'Üç kızlı fotoğrafı düşünüyorsun. Kenarda, yarısı kesik kız. Arkasında üstü çizilip silinmeye çalışılmış bir L harfi. Lâl Hanım kendi adını hiç söylemez.', 'uc_kiz_foto'],
      [N, 'Defne’nin dolabındaki fotoğrafı hatırlıyorsun. Üç kız, biri yarım. Defne’nin anlattığı. Kendi gözünle görmedin ama Defne’nin sesi hâlâ kulağında.', '!uc_kiz_foto'],
      [N, 'Pazar gecesinden beri kesende iki fincan taşıyorsun. Toplantı bitince kesenin ipini çözüp Defne’nin fincanını ona uzatıyorsun. “Cumartesiye kadar demiştin” diyor. “Daha salı.” Yine de alıyor, iki eliyle.', '!fincan_defneye'],
      [N, 'Toplantı bitiyor. Herkes kalkarken Arda kapıdaki “Tadilat” yazısını düzeltiyor. Ece kurabiyenin sonuncusunu ikiye bölüyor. Büyük yarısını kime uzatacağını bir an bilemiyor. Sonra Arda’ya uzatıyor. Kendi de şaşırıyor.']],
      next: 'g3c' },

    g3c: { set: 'kafe', bolum: 'Köpük’ün önü', on: ['defne', 'kaan'], lines: [
      [N, 'Köpük’ün önü. Akşam serinliği denizden geliyor. Kaldırım çalışmasının bariyerleri sokak lambasının altında kırmızı beyaz parlıyor. Arda kapıyı kilitliyor, “Tadilat” yazısı camda sallanıyor.'],
      [N, 'Defne kaldırımda duruyor. Kaan iki adım ötesinde. Aralarında bir bariyer. Kimse koymadı oraya ama tam aralarında duruyor, bir sınır taşı gibi.'],
      ['defne', 'Bir kere sorsaydın. Bu kişiye. Bana. Bir kere. Kuzeniz. Aynı bahçede büyüdük, her yaz. Bana bir kere sorsaydın, Defne, bu not kimden diye.'],
      ['kaan', 'Sorsaydım ne derdin? Babaannem bakmıyor diye dilek tutacağım mı derdin? Demezdin. Ben de sormadım. İkimiz de bir şey sormadık. Bizim aile böyle.'],
      [N, 'Defne’nin çenesi titriyor. Kurdelesiz saçı rüzgârda yüzüne geliyor, itmiyor. Kaan bileğini ovuşturuyor, saat yönünün tersine.'],
      ['defne', 'Babaannem bugün bana baktı. Mutfakta. Bir kere. Bunu sana söylemeyecektim. Şimdi söyledim. Gördün mü, bu kişi… ben… her şeyi sonunda söylüyorum. Sen söylemiyorsun.'],
      [N, 'Kaan bir şey diyecek. Diyemiyor. Bariyerin kırmızı beyaz çizgileri ikisinin yüzüne vuruyor, bir yanıp bir sönüyor. İki kuzen. İki torun. Bir yeşil kapının iki yanı.'],
      [N, 'Ece arkanda, Arda’nın bisikletinin yanında. Sana bakıyor. Gözleriyle bir şey söylüyor: sen bir şey yap. Ya da: sen bir şey yapma. Ece’nin gözleri bu hafta iki şeyi aynı anda söylüyor.']],
      ipucu: 'İki kuzenin arasında bir bariyer var. Kaldırırsan ikisi de seni hatırlar; Defne’nin yanına geçersen Defne yalnız olmadığını bilir; geri çekilirsen bu kavga onların olur.',
      choices: [
        { t: 'Bariyeri kenara çek: “Bundan sonra bu ailede herkes soracak. Başlayın.”', to: 'g4', set: 'kuzen_baris', guven: { defne: +1, kaan: +1 }, toast: 'Defne bir adım attı. Kaan da.' },
        { t: 'Defne’nin yanına geç, omzuna dokun', to: 'g4', set: 'defne_yaninda', guven: { defne: +1, kaan: -1 } },
        { t: 'Geri çekil. Ece’nin yanına git. Bu onların kavgası.', to: 'g4', set: 'kuzen_kendi', guven: { ece: +1 } }] },

    g4: { set: 'okul', bolum: 'Çarşamba · Boş sınıf', on: ['hoca'], lines: [
      [N, 'Bariyeri kenara çekiyorsun. Demir kaldırımda gıcırdıyor. Defne bir adım atıyor. Kaan da. Arada artık hiçbir şey yok. Birbirlerine bakıyorlar. Sonra Kaan elini uzatıyor. Defne bir süre bakıyor. Sonra tutuyor. Çocukken tuttuğu gibi, serçe parmağından.', 'kuzen_baris'],
      [N, 'Defne’nin yanına geçiyorsun. Omzuna dokunuyorsun. Defne irkiliyor, sonra omzunu çekmiyor. Kaan ikinize bakıyor. Başını sallıyor; anlamış. Ellerini ceplerine sokup sahil yoluna yürüyor. Yalnız.', 'defne_yaninda'],
      [N, 'Geri çekiliyorsun. Ece’nin yanına. Ece koluna giriyor. Arkanızda iki kuzen bir süre daha konuşuyor, sesleri rüzgârda dağılıyor. Döndüğünde ikisi de gitmiş. Ayrı ayrı yönlere.', 'kuzen_kendi'],
      [N, 'Ertesi gün. Çarşamba. Bütün gün Kaan’la Defne’yi koridorda görüyorsun; bazen yan yana, bazen uzak. Bütün gün Ece’nin babasından mesaj gelmesini bekliyorsun; Ece de bekliyor. Gelmiyor.'],
      [N, 'Çarşamba. Okuldan sonra. Koridorlar boş, temizlikçinin kovası köşede, paspasın izi yerde kurumuyor. Matematik sınıfının kapısı aralık.'],
      [N, 'Nurhan Hoca öğretmen masasında. Önünde kahverengi, kalın, köşeleri aşınmış defter. Kapağında kabartma bir cezve. Yanında bir termos ve tek bir fincan, siyah, ağır. Döküm.'],
      [N, 'Defteri sıraya bırakmıştı Nurhan Hoca. Sen de iki gün çantanda taşıdın, hiç açmadın. Bugün geri getiriyorsun. Nurhan Hoca açmadığını yüzünden anlıyor. “Aferin” diyor. “Sabır, cebirden zordur.”', 'hocadan_kac'],
      [N, 'Pazartesi Nurhan Hoca’ya şiirini sormuştun. Bugün masada bir kartpostal yığını var. Hepsi aynı şehirden, hepsi aynı el yazısıyla, hepsi R. imzalı. Nurhan Hoca onları senin görmeni ister gibi masanın kenarına koymuş.', 'hoca_siir'],
      [N, 'Pazartesi cezveyi saklamayı belki diye düşünmüştün. Nurhan Hoca bunu unutmamış. Döküm fincanını sana doğru itmiyor ama fincan masanın senin tarafında duruyor.', 'hocaya_guven'],
      [N, 'Tahtada dünkü dersten kalma bir grafik, yarısı silinmiş. Ulaşmadan yaklaşan bir çizgi. Nurhan Hoca silmeyi unutmuş ya da silmek istememiş. Çizginin ucunda tebeşirle küçük bir soru işareti.'],
      ['hoca', 'Otur. Bu defter Ocak’ın. Döküm tutar. Herkes unutsun diye biri hatırlar. Bu sayfaları annem yazdı, ondan önce annesi. Ben otuz yıldır yazıyorum.'],
      [N, 'Defteri açıyor. Sayfalar sararmış, kenarları kahve lekeli. Her sayfada bir tarih, bir maden, bir ad, tırnak içinde bir cümle, altında bir bedel. Bazılarının yanında küçük bir çarpı.'],
      [N, 'Nurhan Hoca sayfaları çeviriyor. 1952. 1961. 1968. Bir yerde duruyor. Parmağını sayfanın üstüne koyuyor, bir öğrencinin yanlışını gösterir gibi.'],
      [N, 'Bakır · Saniye · 1974. Tırnak içinde: Nermin hiç gitmesin. Altında: Bedel: özür. Gümüşe çöktü. Kenarda küçük, eğik bir el yazısı: Gösteri gecesi, kulis, saat yedi.'],
      [N, 'Ama sayfanın alt yarısı yok. Yırtılmış. Düzgün değil; aceleyle, bir çekişte. Yırtığın kenarında, kâğıdın liflerine işlemiş, parlak bir leke. Gümüş mürekkep.'],
      ['hoca', 'O gece iki dilek tutuldu. Annem öyle derdi. İkincisinin kaydı vardı. Sonra bir sabah yoktu. Defter Ocak’tan Ocak’a dolaşır. Elli yıl önce bir Ocak toplantısında biri yırttı.'],
      [N, 'Sayfanın en kenarında, yırtığın hemen üstünde, Nurhan Hoca’nın annesinin el yazısıyla bir not daha. Neredeyse silinmiş. Eğilip okumaya çalışıyorsun.'],
      [N, 'Üçüncü kız kuliste ağladı. Fincanı yoktu. Cezvesi vardı.'],
      ['hoca', 'Bir de benim sayfam var. Bu defterde. 1984. Hiç okumadım. Okuyamam. Döküm, dileyenin kendi kaydını okumasına izin vermez; harfler gözümün önünde kayar. Ama sen okuyabilirsin.']],
      ipucu: 'Defterde üç kapı var: yırtık sayfa elli yıllık bir sırra, Saniye’nin kaydı anneannene, Nurhan Hoca’nın kaydı ona çıkar. Hangisine eğilirsen, öbürleri bir süre bekler.',
      choices: [
        { t: 'Yırtığın kenarındaki gümüş lekeye dokun, ışığa tut', to: 'g4b', set: 'yirtik_sayfa', delil: 'ocak_defteri', guven: { anne: +1 } },
        { t: 'Anneannenin kaydını bir kere daha oku, kelime kelime', to: 'g4b', set: 'anne_kaydi', guven: { anne: +1 } },
        { t: 'Hocanın sayfasını bul: “1984. Bakalım.”', to: 'g4b', set: 'hoca_kaydi', guven: { anne: -1 } }] },

    g4b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Yırtığın kenarını pencereye tutuyorsun. Gümüş leke ışıkta parlıyor. Bir harfin parçası gibi. Bir çizginin başı. Kâğıdın lifleri arasında bir şey daha: bir saç teli. Gümüş değil. Kahverengi. Elli yıllık.', 'yirtik_sayfa'],
      [N, 'Kartın arkasındaki çizik kalbi hatırlıyorsun. Şişelerin etiketlerini. Aynı mürekkep. Elli yıl önce bir sayfayı yırtan el, bugün şişelere etiket yazan elle aynı mürekkebi kullanıyor.', 'yirtik_sayfa'],
      [N, 'Anneannenin kaydını okuyorsun. Nermin hiç gitmesin. Hiç. Bu kelimenin ağırlığını şimdi, bir defterin sayfasında, mürekkeple görmek tuhaf. Elli yıllık bir bahçe, dört harf.', 'anne_kaydi'],
      [N, 'Ve bir şey görüyorsun. Bedel: özür. Gümüşe çöktü. Bu satır başka bir el yazısıyla yazılmış. Daha eğik, daha sivri. Sonradan eklenmiş. Nurhan Hoca’nın annesinin yazısı değil.', 'anne_kaydi'],
      ['hoca', 'Doğru gördün. O satırı annem yazmadı. Annem derdi ki o gece bedel satırı boştu. Saniye’nin kelimesinin nereye gittiğini kimse bilmiyordu. Sonra bir sabah satır dolmuştu.', 'anne_kaydi'],
      [N, 'Sayfaları çeviriyorsun. 1984. Döküm · Nurhan. Tırnak içinde: Rıza’yı unutayım. Altında: Bedel: Rıza’ya dair her şey. Kenarda annesinin notu: Kızım ağladı. Ben de.', 'hoca_kaydi'],
      [N, 'Masadaki kartpostallara bakıyorsun. R. imzalı. Her yıl. Aynı şehirden. Nurhan Hoca sana bakıyor; okuduğunu biliyor, ne okuduğunu bilmiyor. Bilmek istiyor mu?', 'hoca_kaydi'],
      [N, 'Nurhan Hoca defteri kapatmıyor. Termosu açıp döküm fincanına kahve koyuyor. Buhar yükseliyor. İçmiyor. Fincanı iki elinin arasında tutuyor, ısınmak için.'],
      [N, 'Nurhan Hoca defterin bir sayfasını daha çeviriyor. 1974’ün Ocak toplantısının kaydı. Katılanlar: Bakır, Gümüş, Pirinç, Döküm, Cam. Toprak gelmemiş. Yedinci masanın yanında yine boşluk. Hep boşluk.'],
      [N, 'Gümüşün yanında bir ad yazılı, sonra karalanmış. Karalamanın altında yalnızca ilk harf seçiliyor. L. Yanında bir not: Yeni bekçi. On altı yaşında. Annesinin yerine.'],
      ['hoca', 'On altı yaşında bekçi olmuş. Annesi o yaz ölmüş. Gümüşü bir kıza bırakmış. Bir kızın elinde bütün şehrin kayıp kelimeleri. Annem o gün eve gelip ağlamış. Kime ağladığını söylememiş.'],
      ['hoca', 'Bu kahveyi bir saat sonra içeceğim. Bu konuşmayı unutmak için. Ocak’ın defterini okuyanın döküm içmesi kuraldır. Sen içmeyeceksin. Sen hatırlamalısın. Benim yerime.'],
      ['hoca', 'Bir şey soracağım. Benim kaydımda ne yazıyor? Bir saat sonra unutacağım. Ama bir saatliğine bilmek istiyorum. Kırk yıldır kime şiir yazdığımı. Bir saatliğine.'],
      [N, 'Nurhan Hoca’nın sesi ilk defa titriyor. Topuk sesleri gibi değil. Kalemi kâğıda bastırmadan önceki o kısa an gibi.']],
      ipucu: 'Bir saatlik bir bilgi bir ömürlük bir yarayı açabilir ya da kapatabilir. Okursan ona bir saat verirsin; okumazsan onu kendi unutuşunda korursun.',
      choices: [
        { t: 'Yüksek sesle oku: “Döküm. Nurhan. Rıza’yı unutayım.”', to: 'g5', set: 'hocaya_okudu', guven: { anne: +1 }, toast: 'Nurhan Hoca kartpostallara uzandı.' },
        { t: 'Defteri yavaşça kapat: “Bazı şeyleri bir saatliğine bilmek, hiç bilmemekten zor.”', to: 'g5', set: 'hocaya_okumadi', guven: { anne: +1, ece: +1 } }] },

    g5: { set: 'sokak', bolum: 'Akşamüstü · Yokuş', on: ['anne'], lines: [
      [N, 'Okuyorsun. Rıza’yı unutayım. Nurhan Hoca bir an hiçbir şey yapmıyor. Sonra elini kartpostal yığınına uzatıyor. En üsttekini alıyor. Çeviriyor. R. Okuyor. Bir daha okuyor.', 'hocaya_okudu'],
      [N, 'Nurhan Hoca gülüyor. Sesli değil. Yüzünün bütün çizgileri bir anda yer değiştiriyor. “Rıza” diyor. “Bisikletle gelirdi. Zil çalmazdı, ıslık çalardı.” Bir saat. Bir saati var.', 'hocaya_okudu'],
      [N, 'Defteri kapatıyorsun. Nurhan Hoca bir süre kapağa bakıyor. Sonra başını sallıyor. “Haklısın” diyor. “Ama yine de sormak istedim. Bir dahaki sefere sorduğumu unutacağım. Bu iyi.”', 'hocaya_okumadi'],
      [N, 'Sınıftan çıkarken kapıda dönüp bakıyorsun. Nurhan Hoca döküm fincanını iki elinin arasında tutuyor. Henüz içmemiş. Pencereden bahçeye bakıyor. Bir saati var. Bir saatlik bir bilgi, ya da bir saatlik bir merak.'],
      [N, 'Koridorda temizlikçi kadın paspasını sıkıyor. Seni görünce başını sallıyor. “Hoca yine geç kaldı” diyor. “Her çarşamba. Hep tek başına. Hep bir fincan kahve. Sonra hiçbir şey hatırlamaz, kapıyı kilitlemeyi bile.”'],
      [N, 'Kadın paspası kovaya daldırıyor. “Ben kilitlerim” diyor. “Otuz yıldır. Bir şey sormam. Sormadığım için beni severler.” Gülüyor. Senin de sorulmamış çok şeyin var bu hafta.'],
      [N, 'Okuldan çıkıyorsun. Yokuş akşam güneşinde turuncu. Bakkal kepengi yarıya indirmiş, önüne bir tabure çekip oturmuş, çayını içiyor. Simitçi tezgâhını topluyor.'],
      [N, 'Ve yokuşun başında, anneannenin evinin önünde, bir şey görüyorsun ve adımın yavaşlıyor. Anneannen. Basamakta değil. Kaldırımda.'],
      [N, 'Mor hırkası, terlikleri değil ayakkabıları, elinde bir çanta. Kaldırımın ucunda duruyor. Bir ayağı kaldırımda, öteki yokuşun ilk taşında. Elli yıldır inmediği yokuşun ilk taşında.'],
      [N, 'Pazartesi gecesi her şeyi anlatmıştın. Ocak’ı, yedi günü, borcu. Anneannen o gece bir şey dememişti. Bugün diyor. Ayaklarıyla.', 'anneye_ocak'],
      [N, 'Pazartesi gecesi hallederim demiştin. Anneannen hallettiğini görmek istememiş. Kendi yapmaya karar vermiş. Kimseye sormadan. Elli yıl önceki gibi.', 'anneyi_koru'],
      [N, 'Nermin Hanım’ın mavi yününü getirmiştin. Anneannen onu parmağına dolamış. Mavi bir yüzük gibi. Bir eli duvarda, öbür elinde mavi yün.', 'nermine_ugra'],
      ['anne', 'Bakma öyle. Yaşlı bir kadın yokuştan iniyor. Haber değil bu. Fırına gidiyorum. Ekmek alacağım.'],
      [N, 'Fırın yokuşun ortasında. Elli yıldır karşı kaldırımdan, öbür sokaktan dolaşarak gittiği fırın. Bugün düz yokuştan inmek istiyor. Ekmek için. Elbette ekmek için.'],
      [N, 'Anneannen bir adım atıyor. Taş sağlam. İkinci adım. Elini duvardan çekiyor. Üçüncü adımda duruyor, nefes alıyor, yokuşun sonuna bakıyor. Yeşil kapıya.'],
      [N, 'Yeşil kapının arkasında, bahçenin içinde, hasır sandalyede bir gölge doğruluyor. Ayağa kalkıyor. Bastonuna yaslanıp çizginin üstüne geliyor. Yokuşun başına bakıyor.'],
      [N, 'Bakkal çay bardağını tabağına koyuyor. Simitçi tezgâhını toplamayı bırakıyor. Karşı apartmanın balkonunda çamaşır toplayan bir kadın mandalı elinde unutuyor. Yokuş, kimse söylemeden, nefesini tutuyor.'],
      [N, 'Bu mahalle bu iki kadını biliyor. Bilmeyen yok. Elli yıldır biri yokuşun başında, biri sonunda. Kimse sormadı neden. Herkes kendi hikâyesini uydurdu. Bir kavga, bir erkek, bir borç. Hiçbiri bir fincan demedi.'],
      [N, 'İki kadın. Yokuşun iki ucunda. Aralarında on dört lamba, bir bakkal, bir fırın, elli yıl. Biri iniyor, biri bekliyor. Biri bir çizgi, biri bir basamak.']],
      ipucu: 'Anneannen yokuşun ilk taşında. Koluna girersen yolu kısaltırsın; eve döndürürsen onu korursun; yalnızca izlersen bu yürüyüşü ona bırakırsın.',
      choices: [
        { t: 'Koluna gir: “Fırın yolda, değil mi? Ben de ekmek alacaktım.”', to: 'g5b', set: 'anneyi_indir', guven: { anne: +1 }, toast: 'Anneannen kolunu sıktı.' },
        { t: 'Önüne geç: “Anneanne, bugün değil. Hava soğuk. Eve dönelim.”', to: 'g5b', set: 'anneyi_cikar', guven: { anne: -1 } },
        { t: 'Yaklaşma. Bakkalın taburesinin yanında dur, izle.', to: 'g5b', set: 'anneyi_izle', guven: { anne: +1 } }] },

    g5b: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Koluna giriyorsun. Anneannen kolunu sıkıyor. Yokuşu birlikte iniyorsunuz. Bir lamba. İki. Bakkal çay bardağını tabağına koyup ayağa kalkıyor, ne yapacağını bilmeden.', 'anneyi_indir'],
      [N, 'Fırının önünde duruyorsunuz. Anneannen ekmek almıyor. Fırının camından yokuşun sonuna bakıyor. Nermin Hanım çizginin üstünde. Aralarında yedi lamba kaldı.', 'anneyi_indir'],
      ['anne', 'Bugünlük bu kadar. Bugünlük yarısı. Yarısı da bir şeydir. Elli yıldır sıfırdı.', 'anneyi_indir'],
      [N, 'Önüne geçiyorsun. Anneannen durup sana bakıyor. Gözlüğünü siliyor. Uzun uzun. Sonra ayağını yokuşun ilk taşından çekip kaldırıma geri koyuyor.', 'anneyi_cikar'],
      ['anne', 'Haklısın. Hava soğuk. Elli yıldır hava soğuk. Yarın belki ısınır.', 'anneyi_cikar'],
      [N, 'Yokuşun sonunda Nermin Hanım bir süre daha çizginin üstünde duruyor. Sonra hasır sandalyesine dönüyor. Yavaş. Çok yavaş.', 'anneyi_cikar'],
      [N, 'Bakkalın taburesinin yanında duruyorsun. Anneannen yalnız iniyor. Her lambada bir kere duruyor. Bakkal sana bir tabure daha çekiyor, oturmuyorsun. İkiniz de izliyorsunuz.', 'anneyi_izle'],
      [N, 'Anneannen fırına giriyor. Bir ekmek alıp çıkıyor. Ekmeği koltuğunun altına sıkıştırıyor ve yokuşun sonuna, Nermin Hanım’a bakıyor. Ekmeğin ucunu koparıp ağzına atıyor. Gülüyor gibi.', 'anneyi_izle'],
      ['anne', 'Gördün mü? Ekmek aldım. Elli yıldır ilk defa sıcak ekmek. Yolda yenmez derdi annem. Ben yedim. Kimseye söyleme.', 'anneyi_izle'],
      [N, 'Yokuşun sonunda Nermin Hanım çizginin üstünden çekilmiyor. Bastonunu toprağa saplıyor, iki eliyle tutuyor. Gözleri yokuşun ortasında, fırının önünde. Bir şey bekliyor. Bugün gelmeyecek olanı da bekliyor. Elli yıldır yaptığı gibi. Ama bugün yüzü başka.'],
      [N, 'Yeşil kapının yanında Kaan beliriyor. Babaannesinin arkasında. Elini omzuna koyuyor. Uzaktan bile görüyorsun: Nermin Hanım elini torununun elinin üstüne koyuyor. İki el, bir omuz, bir çizgi.'],
      [N, 'Eve dönüyorsunuz. Anneannen yokuşu çıkarken bir kere bile dönüp bakmıyor. Ama kapının önündeki basamakta durup ekmeğin ucundan bir parça daha koparıyor ve onu basamağa bırakıyor. Kuşlara. Ya da birine.'],
      [N, 'Kapıdan girerken anneannen ayakkabılarını çıkarıp ayakkabılığa koyuyor. Elli yıldır ayakkabılığın en alt rafında duran, hiç giyilmemiş gibi parlayan ayakkabılar. Bugün tabanlarında yokuşun tozu var. Anneannen tozu silmiyor. Bir gün daha giyecek gibi, kapının dibine, ucu dışarı bakacak biçimde diziyor.'],
      [N, 'Akşam yemeğinde annen anneannene bakıyor. “Anne, yanakların kızarmış” diyor. “Soğuk” diyor anneannen. Annen bir şey sormuyor. Ama tabağına iki dilim ekmek koyuyor, sıcak olanlardan.']],
      next: 'g6' },

    g6: { set: 'oda', bolum: 'Gece · Oda', mood: 'sihir', on: [], lines: [
      [N, 'Gece. Odan. Kese masanın üstünde. Kurumuş telveli fincan yuvasında. Ya bir, ya iki. Bu hafta kaç fincan taşıdığını saymaktan yoruldun.'],
      [N, 'Kesende bir fincan, bir boş yuva. Defne’nin fincanı Defne’de. Pazar akşamı kapıda avucuna koymuştun. İkiz kural kafanda: birine söylenen, ötekinin telvesinde görünür.', 'fincan_defneye'],
      [N, 'Kesende bir fincan, bir boş yuva. Defne’nin fincanı salıdan beri yine Defne’de. Köpük’te uzatmıştın. İkiz kural kafanda: birine söylenen, ötekinin telvesinde görünür.', '!fincan_defneye'],
      [N, 'Kapın aralanıyor. Anneannen, elinde bir bardak ıhlamur. Bırakıyor masaya. Kesenin yanına. Kesenin ipine bakıyor, dokunmuyor.'],
      ['anne', 'Fırına kadar indim bugün. Ya da yarısına. Ya da ekmeğe. Sen nasıl söylersen. Bacaklarım ağrıyor. Elli yıllık bir ağrı. Güzel bir ağrı.'],
      ['anne', 'Bir de şunu söyleyeyim. Cumartesi Ocak’a ben de geleceğim. Sen istesen de istemesen de. Bakırın eski sahibi olarak. Ocak beni hatırlar. Ben de onları.'],
      [N, 'Anneannen gidiyor. Kapıyı kapatmadan önce bir an duruyor. “Kaan’a kızma” diyor. Kimden duyduğunu sormuyorsun. Bu yokuşta herkes her şeyi duyuyor. Radyolar bile.'],
      [N, 'Fincanı yuvasından çıkarıyorsun. Kurumuş telve. Simsiyah. Ama ortasında bir şey var. Bir ıslaklık. Bir damla kadar. Kurumuş telvenin ortasında bir damla yeniden ıslanmış.'],
      [N, 'Islaklık kıpırdıyor. Bir harfin şeklini alıyor. Sonra bir harf daha. Telvenin içinde, kendi kendine, eğik, titrek bir el yazısı beliriyor. Biri ikiz fincana bir şey söylüyor. Şu an.'],
      [N, 'Harfleri okuyorsun. Yavaş yavaş beliriyorlar, bir fotoğrafın banyoda çıkması gibi. Babaanne. Bana. Baktı. Bugün. Mutfakta. Bir kere.'],
      [N, 'Defne. Kendi fincanına fısıldıyor. Babaannesi ona bakmış. Bugün. Bir kere. Ve Defne bunu birine söylemek istemiş, kimseye söyleyememiş, fincanına söylemiş. Fincan da sana getirmiş.'],
      [N, 'Kafede Defne kâğıda yazmıştı. Babaannemin bana bakmasını istiyorum. Hâlâ. Bugün olmuş. Bir kere. Telvede ben kelimesi yok ama cümle bütün.', 'ekip_hep'],
      [N, 'Yanında kalem var. Kural da kafanda: söylenen olur, yazılan gider. Telveye yazarsan Defne’nin fincanında görünür. Ama yazdığın şey ikizinde silinir mi, kalır mı? Bilmiyorsun.'],
      [N, 'Telveye bakarken aklına Defne’nin dolabındaki fotoğraf geliyor. Tahta kaşıktan mikrofon tutan küçük kız. Bahçe kapısının önünde. Babaannesi yokuşun başına bakıyor, kız babaannesine. Bir gün bana da bakacak. O gün bugünmüş. Bir çarşamba. Mutfakta. Bir kere.'],
      [N, 'Defne bunu kime söyleyecekti? Kaan’a söyledi, kavganın ortasında. Babaannesine söyleyemez. Annesi babası Ankara’da. Fincanına söyledi. Fincan da en yakın kulağa getirdi. Seninkine.'],
      [N, 'Fincanı avucunda çeviriyorsun. Kulpun dibinde yaldızın aşındığı yer. Senin fincanında anneannenin başparmağı. Defne’ninkinde Nermin Hanım’ın. İki başparmak, elli yıl, aynı yerden aşındırmış.'],
      [N, 'Pencerenin dışında yokuş sessiz. İki pencere. Anneannenin penceresinde radyo kısık, bu gece haber değil, şarkı. Nakarat. Yokuşun sonunda da aynı şarkı. İki radyo. Yine konuşuyorlar.']],
      ipucu: 'Telve sana bir sevinç getirdi. Cevap yazarsan Defne yalnız olmadığını bilir ama yazdığın gider; yalnızca bakarsan bu sevinç onun kalır.',
      choices: [
        { t: 'Parmağınla telveye yaz: “Gördüm.”', to: 'g7', set: 'telveye_yaz', guven: { defne: +1 }, toast: 'Telve bir an parladı.' },
        { t: 'Yazma. Fincanı yuvasına koy, ışığı söndür.', to: 'g7', set: 'telveye_bak', guven: { anne: +1 } }] },

    g7: { set: 'oda', mood: 'sihir', on: [], son: true, lines: [
      [N, 'Parmağınla yazıyorsun. Gördüm. Telve parmağının altında ıslak ve ılık. Harfler bir an parlıyor, sonra kayboluyor. Gitti. Yazılan gider. Defne’nin fincanında şimdi görünüyor olmalı.', 'telveye_yaz'],
      [N, 'Telefonun bir dakika sonra titriyor. Defne. Tek kelime, noktasız: “gördüm”. Küçük harfle. Defne her şeyi büyük harfle başlatır. Bu sefer başlatmamış.', 'telveye_yaz'],
      [N, 'Fincanı yuvasına koyuyorsun. Telvedeki yazı kendi kendine kuruyor, siliniyor. Defne’nin sevinci Defne’ye kalıyor. Işığı söndürüyorsun. Karanlıkta telvenin hâlâ ılık olduğunu hissediyorsun.', 'telveye_bak'],
      [N, 'Uyumak üzereyken pencerenin camına bir şey vuruyor. Tık. Bir çakıl taşı. Biri, on altı yaşındaki gibi, cama taş atıyor.'],
      [N, 'Pencereyi açıyorsun. Sokak boş. Kimse yok. Ama pencerenin pervazında, tam ortada, bir şey duruyor. Serçe parmağı boyunda. Camdan. Ağzı açık. Boş.'],
      [N, 'Şişeyi alıyorsun. Boynunda ince bir etiket. Eğik, gümüş mürekkep. Hayır. Yanında senin harfin. Telvesi yok. Şişenin dibi tertemiz, sanki hiç bir şey olmamış gibi.'],
      [N, 'Ve ağzının içinde bir şey değişiyor. Dişini kaybettiğin yer gibi. Dilin bir haftadır aynı boşluğa gidiyordu. Şimdi gidiyor ve boşluk yok. Orada bir şey var.'],
      [N, 'Dudakların kendiliğinden kıpırdıyor. Bir kelime. Kısa. Kolay. Bir haftadır yüz kere söylemek istediğin.'],
      [N, '“Hayır.”'],
      [N, 'Sesin odanın içinde tuhaf. Yabancı ve tanıdık. Bir daha diyorsun. Hayır. Bir daha. Hayır. Gülüyorsun, ağlıyorsun, ikisi aynı anda. Hayır. Hayır. Hayır.'],
      [N, 'Kelimeye kelime. Lâl Hanım bir şişe açmış. Biri ona bir kelime vermiş. Gönüllü. Senin hayırın için. Kim?'],
      [N, 'Telefonun titriyor. Bir sesli mesaj. Kaan. Dokuz saniye. Açıyorsun.'],
      [N, 'Önce bir nefes. Sonra deniz sesi; iskeleden arıyor. Sonra Kaan’ın sesi, alçak, titrek, gülmeye çalışan.'],
      [N, '“Şişeyi aldın mı? Aldıysan bir şey de. Bir kere. Hayır de. Duymak istiyorum. Ben…” Bir sessizlik. “Seni… Dur. Bir daha deneyeyim.”'],
      [N, '“İyi geceler…” Ve orada, adının olması gereken yerde, bir boşluk. Bir nefes. Bir fincanın dibi gibi yuvarlak, kocaman, bomboş bir sessizlik. Sonra mesaj bitiyor.'],
      [N, 'Kaan Lâl Hanım’a bir kelime vermiş. En değerlisini. Senin hayırın için senin adını vermiş. Bundan sonra seni adınla çağıramayacak. Hiç.'],
      [N, 'Mesajı bir daha dinliyorsun. Bir daha. Boşluğa geldiğinde her seferinde nefesini tutuyorsun. Sanki bu sefer gelecek. Gelmiyor. Kaan’ın sesi boşluğun iki yanında; bir yanında iyi geceler, öbür yanında denizin sesi.'],
      [N, 'Kaan’a yazıyorsun. Parmakların titriyor. Neden. Siliyorsun. Yazıyorsun: Ne yaptın. Siliyorsun. Sonunda tek kelime gönderiyorsun, büyük harfle, ünlemsiz: Hayır.'],
      [N, 'Cevap bir saniyede geliyor. Bir gülme sesi. Sesli mesaj, iki saniye, yalnızca gülüş. Sonra yazı: “Ne güzel kelime. Bana hayır demen için bir hafta bekledim. Değdi. Yarın konuşuruz, Orta.”'],
      [N, 'Orta. Kahveni nasıl içtiğin. Adının yerine. Kaan sana bir ad bulmuş, kendi bulmuş, fincansız. Bu kelimeyi kimse ondan alamaz. Ekranın ışığında gülümsediğini fark ediyorsun.'],
      [N, 'Pencerenin pervazında boş şişe. Dudaklarında geri gelmiş bir kelime. Telefonunda dokuz saniyelik bir boşluk. Yedi günden dördüncüsü başlıyor.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Kelimeye Kelime. Adını söyleyemeyen bir çocuk, ilk kez hayır diyebilen sen ve sahil yolunda bir yürüyüş.' }
  }
};
