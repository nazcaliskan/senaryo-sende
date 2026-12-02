import { N } from '../_ortak.js';

// Sihr-i Fincan · 1. sezon · Bölüm 6: "Elli Yıllık Sayfa"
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
    g1: { set: 'sokak', bolum: 'Bölüm 6 · Elli Yıllık Sayfa', mood: 'safak', on: ['ece'], lines: [
      [N, 'Bir arabanın bagajı kapanınca çıkan ses, bir kapının kapanma sesinden daha uzun sürüyor. Sabah yedi, yokuşun dibi.'],
      [N, 'Bu Ece’nin babasının eski arabası değil; teyzesinin kocasının beyaz, İzmir plakalı arabası, gece yarısı gelmiş. Bagajında iki bavul, bir koli ve üstünde Mert yazan bir sırt çantası var.'],
      [N, 'Ece’nin annesi ön koltukta, kemeri takılı oturuyor. Camı açık ama dışarı bakmıyor; kucağındaki termosun kapağını açıp kapatıyor, açıp kapatıyor.'],
      [N, 'Ece kaldırımda, babasının yanında duruyor. Babası ellerini ceplerine sokup çıkarıyor, yine sokuyor; bir şey söyleyecek ama söylemiyor. Bu ailede bu hafta herkes bir şey söylemiyor.'],
      [N, 'Ece seni görünce elini kaldırmıyor, yalnızca bir kez başını sallıyor. Gözleri şiş, atkısı ilk günkü gibi burnuna kadar çekili; ilk gün ne kadar uzakta kaldı.'],
      [N, 'Ece dün gece söylenmeyenlerini, altı tanesini saymıştı. Bu sabah yedincisi atkısının altında, dudaklarında duruyor; gördüğünü biliyorsun, söylemeyeceğini de.', 'soylenmeyen'],
      [N, 'Ece dün gece yeter demeye çalışmış, ye deyip kalmıştı. Bu sabah dudakları o hecenin şeklinde donmuş gibi.', 'yeter_simdi'],
      [N, 'Ece’ye beklemesini söylemiştin ve bu sabah Ece bekliyor; kaldırımda, babasının yanında, bir arabanın kalkmasını. Beklemenin neye benzediğini ikiniz de ilk kez görüyorsunuz.', 'yeter_bekle'],
      [N, 'Arka koltuğun camı iniyor: Mert, pijamasının üstüne mont giydirilmiş, saçı bir tarafa yatmış. Camdan başını uzatıp sana çok ciddi bir yüzle bakıyor.'],
      ['ece', 'Parolayı söyleyecekmiş. Bütün gece prova yaptı. Uyumadı. Annem de uyumadı. Babam da. Ben de. Bu ailede bu gece kimse uyumadı. Bir tek pirinç uyudu herhalde.'],
      [N, 'Ece’nin annesi sana bakıp yorgun yüzüyle gülümsemeye çalışıyor, ama gülümsemesi yarım kalıyor. “Ece’ye göz kulak ol” diyor, sonra kendini düzeltiyor: “Birbirinize.”'],
      [N, 'Ece’nin babası arabanın kapısına eğilip karısına bir şey söylüyor ve kadın başını sallıyor. Adam elini camın kenarına koyuyor, kadın elini onun elinin üstüne koyuyor; bir saniye, sonra ikisi de çekiyor.'],
      [N, 'Ece bunu görüyor; sana bakmıyor ama dirseği dirseğine değiyor. Ne demek olduğunu biliyorsun: bakma; ben bakıyorum, sen bakma.'],
      [N, 'Yokuşun başından simitçinin sesi geliyor, mahalle uyanıyor. Bir kedi bakkalın kepenginin önüne oturmuş, kuyruğunu ayaklarına dolamış, olanları ön sıradan seyrediyor.']],
      ipucu: 'Araba gitmek üzere. Mert’e dönersen bir çocuğun vedasını kolaylaştırırsın; anneyle konuşursan bir anneyi tutmaya çalışırsın; Ece’nin yanında durursan yalnızca durursun, bu da az şey değil.',
      choices: [
        { t: 'Mert’in camına eğil: “Parola?”', to: 'g1b', set: 'mert_parola', guven: { ece: +1 }, toast: 'Mert gülmemek için dudağını ısırdı.' },
        { t: 'Ece’nin annesinin camına git: “Gitmeden önce Ece’yle bir kere daha konuşun.”', to: 'g1b', set: 'ece_anne_konus', guven: { ece: +1, anne: +1 } },
        { t: 'Hiçbir şey yapma. Ece’nin yanına geç, omzunu omzuna değdir.', to: 'g1b', set: 'ece_yaninda', guven: { ece: +1 } }] },

    g1b: { set: 'sokak', mood: 'safak', on: ['ece'], lines: [
      [N, 'Camın önüne eğilip “Parola?” diyorsun. Mert bir an düşünüyor, sonra iki eliyle cama vuruyor: tık tık, tıııık; iki kısa, bir uzun. Sonra bunu yaptığına kendisi de inanamıyormuş gibi gülüyor.', 'mert_parola'],
      [N, 'Mert cebinden kalesinin kapısını, terliğin tekini çıkarıp sana uzatıyor. “Kale sende kalsın. Ablam içine girsin diye. Ben dönünce geri alırım.”', 'mert_parola'],
      [N, 'Terliği alıyorsun; mavi, çocuk numarası, tabanında bir kale çizimi var. Ece arkanda gülmeyle ağlama arasında, ikisinin de yarısı olan bir ses çıkarıyor.', 'mert_parola'],
      [N, 'Ece’nin annesinin camına eğiliyorsun. Kadın termosun kapağını bırakıp önce sana, sonra Ece’ye bakıyor; bir şey anlıyor, kapıyı açıp iniyor.', 'ece_anne_konus'],
      [N, 'Ece’yle annesi kaldırımda, arabanın yanında birbirine sarılıyor. Konuşmuyorlar; sarılmanın içinde bir şeyler söyleniyor ama sen duymuyorsun ve duymaman gerekiyor.', 'ece_anne_konus'],
      [N, 'Ece annesinin kulağına bir şey fısıldıyor ve kadın gözlerini kapatıyor. Sonra Ece’nin saçını düzeltip atkısını burnundan indiriyor: “Yüzünü göreyim.”', 'ece_anne_konus'],
      [N, 'Ece’nin yanına geçiyorsun ve omzun omzuna değiyor. Ece kıpırdamıyor ama ağırlığının bir kısmını sana veriyor; bir kısmını, yeterince.', 'ece_yaninda'],
      [N, 'Araba kalkıyor; ne lastiği patlıyor, ne motoru stop ediyor, ne yola bir kedi çıkıyor. Hiçbir şey ertelenmiyor, çünkü annesinin taşınması, kelimesi kelimesine, erteleme konusu değil.', 'ece_yaninda'],
      [N, 'Araba yokuşun dibini dönüp kayboluyor. Mert son ana kadar camdan el sallıyor, Ece de sallıyor; babası sallamıyor, elleri ceplerinde, yumruk.'],
      [N, 'Ece’nin babası tek kelime etmeden apartmana giriyor ve kapı arkasından ağır ağır kapanıyor. Ece kaldırımda, sen yanında; kedi kepengin önünden kalkıp gidiyor, gösteri bitti.'],
      ['ece', 'Okula gidelim. Gitmezsem eve girerim. Eve girersem babamla aynı odada otururuz ve ikimiz de duvara bakarız. Bunu dün akşam denedik. İyi bir aktivite değil.'],
      [N, 'Yokuşu birlikte çıkıyorsunuz ve simitçi para istemeden iki simit uzatıyor. Ece birini ikiye bölüyor ve büyük yarısını sana uzatırken eli bir an duruyor, sonra uzatıyor.']],
      next: 'g2' },

    g2: { set: 'okul', bolum: 'Salı · Arka merdiven', on: ['kaan'], lines: [
      [N, 'Spor salonunun yanındaki, çatıya çıkan, kimsenin kullanmadığı arka merdivendesin; yarısındaki pencerenin camı kırık, bantla yapıştırılmış. Kaan’ın mesajı hâlâ ekranda: “Arka merdiven. Öğle. Yalnız. Lütfen.”'],
      [N, 'Kaan merdivenin ortasında, dizleri göğsünde, kucağında kapalı defteriyle oturuyor. Seni görünce kalkmıyor, bir basamak yukarı kayıp yanında yer açıyor.'],
      [N, 'Dün gece iskelede beklerim demiştin ve Kaan bunu bugün de hatırlıyor. İlk iş “Beklemene gerek kalmadı. Ben beklemekten yoruldum. Kendimi beklemekten” diyor.', 'kaan_bekle'],
      [N, 'Dün gece iskelede teklifi sorup yarısını almıştın. Kaan bugün öbür yarısını getirmiş; yüzünden belli, bir taşı taşır gibi.', 'kaan_zorla'],
      [N, 'Dün gece alnını alnına dayamıştın. Kaan bugün sana bakmıyor, çünkü bakarsa anlatamayacağını biliyor; merdivenin kırık camına bakıyor.', 'alin_alina'],
      [N, 'Dün gece deniz kenarında yürümüş, martıya simit atmıştın. Kaan bugün cebinden bir parça bayat simit çıkarıp avucunda ufalıyor; konuşmaya başlamak için elleriyle bir şey yapması gerekiyor.', 'kaanla_yuru'],
      ['kaan', 'Anlatacağım. Hepsini. Sonra sen ne dersen. Konuşma, lütfen. Konuşursan duraklarım. Duraklarsam bir daha başlayamam.'],
      ['kaan', 'Geçen kış Lâl Hanım bizim kapıyı çaldı. Babaanneme bir şey yapılabileceğini söyledi. Gümüş bir çizgiyi silebilir dedi. Ama gümüşün bir şeye ihtiyacı varmış. Bakır cezveye. Saniye’nin torununa geçecek olan.'],
      ['kaan', 'Senin adını, doğum gününü o verdi bana. Taşın, dedi. Yanına yerleş. Cezveyi al ya da ödünç iste ya da… bir yolunu bul. Ben de taşındım. İlk gün adını Ece’ye sordum, bildiğim halde. Duymak istedim.'],
      [N, 'Kaan bileğini, bağcığın ya da boncuğun olmadığı yeri saat yönünün tersine ovuşturuyor; utandığı zamanki gibi.'],
      ['kaan', 'Okul yolunda vitrinlere bakıyordum ya. Yansımalara. Fark etmişsindir. Lâl Hanım’ın arabasını arıyordum. Siyah, uzun burunlu. Her köşede bekliyor sanıyordum. Bir kere bile görmedim. Ama hep aradım.'],
      ['kaan', 'Defterimin ilk sayfası. Kelimesi kelimesine ne demek. Onu da Lâl Hanım’ın bir cümlesinden yazdım. Bakır kelimesi kelimesine yapar, dedi. Ben de anlamak istedim. Anlayınca da korktum.'],
      ['kaan', 'Sonra seni gördüm. Simitçinin camında saçını düzeltiyordun. İlk gün. Bunu sana söyledim. O kısmı yalan değildi. Hiçbir kısmı yalan değildi aslında. Sadece eksikti.'],
      ['kaan', 'Gerisi şu. Provada. Kabindeydim. Telefonuma bir mesaj geldi. Lâl Hanım’dan. Tek satır: Işıkları yarım saniye söndür. Söndürdüm. Yarım saniye. Aşağıda Defne senin çantana uzandı.'],
      [N, 'Provanın o anı kafanda yerine oturuyor; ışıklar yarım saniye sönüp yanmıştı ve aşağıda kim vardı diye sormuştun kendine. Cevap kabindeymiş; senin yanında, merdivenin başında.', 'kabin'],
      [N, 'Provanın o anı kafanda yerine oturuyor; ışıklar yarım saniye sönüp yanmıştı ve herkes bir sigorta sandı, sen de. Sigortanın adı Kaan’mış.', '!kabin'],
      ['kaan', 'Defne’nin ne yapacağını bilmiyordum. Yemin ederim. Lâl Hanım’ın cezveyi Defne’den alacağını sanıyordum. Defne bir dilek tuttu. Gösteri oldu. Sonra ben… Sonra her şey değişti.'],
      [N, 'Gösteride ışıkları birlikte kesmiştiniz, sigorta panosunun önünde; Kaan’ın eli şalterin üstünde senin elinin üstündeydi. Yarım saniyeyi geri almak ister gibi bütün salonu söndürmüştü.', 'isik_kesti'],
      ['kaan', 'Gösteri gecesi Nurhan Hoca bana döküm uzattı. İçmedim. Unutmak istemedim. Seni. Bunu da söyledim. Şimdi bitti. Hepsi bu. Şimdi sen konuş. Ne dersen.']],
      ipucu: 'Kaan sana bütün kartlarını açtı. Affedersen bir kapı açılır, kızarsan bir kapı kapanır ama yarın yine çalınabilir; nedenini sorarsan ona kendi cevabını buldurursun.',
      choices: [
        { t: 'Elini dizine koy: “Biliyorum. Bir de anlattın. Bu yeter.”', to: 'g2b', set: 'kaani_affet', guven: { kaan: +1 }, toast: 'Kaan’ın omuzları indi.' },
        { t: 'Kalk: “Bütün bu hafta yalan bir hikâyenin içinde mi yaşadım?”', to: 'g2b', set: 'kaana_kiz', guven: { kaan: -1, defne: +1 } },
        { t: 'Kıpırdama, sor: “Neden şimdi? Neden bugün anlattın?”', to: 'g2b', set: 'kaana_neden', guven: { kaan: +1, anne: +1 } }] },

    g2b: { set: 'okul', on: ['kaan'], lines: [
      [N, 'Elini dizine koyuyorsun. Kaan elinin üstüne uzun uzun bakıyor; yüzünde bir şey kırılıp yeniden yapışıyor, bantla yapıştırılmış merdiven camı gibi. Çatlak duruyor ama tutuyor.', 'kaani_affet'],
      ['kaan', 'Bu kadar kolay olmamalı. Bilmiyorum. Bağırsan daha iyi olurdu belki. Bağırmadın. Şimdi neyle başa çıkacağımı bilmiyorum.', 'kaani_affet'],
      [N, 'Ayağa kalkıyorsun ve sesin merdivenin boşluğunda yukarı çıkıp çatı kapısına çarparak geri geliyor. Kaan başını kaldırmıyor; hak ettiğini bilen biri gibi oturuyor.', 'kaana_kiz'],
      ['kaan', 'Hayır. Yani evet. İlk üç gün evet. Sonra değil. Ama ilk üç günü geri alamam. Fincan bile alamaz. Ters çevirsen de bedel kalır. Bunu senden öğrendim.', 'kaana_kiz'],
      [N, 'Kaan bir süre gerçekten düşünüyor; dudakları kıpırdıyor, cevabı içinden bir kez söyleyip beğenmiyor, yeniden kuruyor.', 'kaana_neden'],
      ['kaan', 'Çünkü dün gece babaannem radyoyu açtı ve yüksek yerde ağladı. Çünkü Lâl Hanım dün bana bir mesaj daha attı: Yedinci gece cezve bende olacak, sen de işini bitirmiş olacaksın. Bitirmek istemiyorum.', 'kaana_neden'],
      ['kaan', 'Bir de çünkü… sen bana hiç yalan söylemedin. Hayır diyemezken bile. Olmaz dedin, düşüneceğim dedin, bekle dedin. Hiç yalan söylemedin. Bunu fark edince utandım.', 'kaana_neden'],
      [N, 'Merdivenin kırık camından bahçenin sesleri geliyor, top, bağırış, düdük, hepsi çok uzak. Burada yalnızca ikiniz varsınız ve bir bant parçası rüzgârda pırpır ediyor.'],
      [N, 'Kaan defterinden bir sayfa yırtıp sana uzatıyor: Lâl Hanım’ın mesajlarının kendi el yazısıyla, tarihleriyle kopyalanmış bir listesi. Hepsi orada; gösterinin gecesi, provanın gecesi, bu sabah.'],
      ['kaan', 'Al. Belki işine yarar. Ocak’ta bir şey kanıtlamak gerekirse. Ya da yakarsın. İkisi de olur. Ben yazdım, sen karar ver. Bu hafta hep böyle oldu zaten.'],
      [N, 'Kâğıdı alıyorsun. Son satır bu sabahın tarihini taşıyor ve Lâl Hanım’ın bu sabahki mesajı yazıyor: “Kelimeye kelime, çocuk. Unutma. Herkesin bir fiyatı var. Seninki ne?”'],
      [N, 'Kaan’ın yüzü yakın ve öğle zili çalmak üzere; bir şey yapman ya da yapmaman gerekiyor. Kaan bekliyor, ama bu sefer beklemeye razı biri gibi değil, beklemeyi seçmiş biri gibi.']],
      ipucu: 'Bu merdivende bir şey başlayabilir ya da bir anlaşma imzalanabilir. Yürüyüp gidersen Kaan’a düşünme zamanı bırakırsın, ama ikinize de.',
      choices: [
        { t: 'Eğil, yanağına küçük, kısa bir öpücük kondur', to: 'g2c', set: 'yanak', guven: { kaan: +1 }, toast: 'Kaan’ın kulakları yandı.' },
        { t: 'Elini uzat: “Ortak mıyız? Lâl’e karşı. Bundan sonra her mesajı bana göstereceksin.”', to: 'g2c', set: 'el_sik', guven: { kaan: +1, anne: +1 } },
        { t: 'Kâğıdı katla, cebine koy, merdivenden in. Arkana bakma.', to: 'g2c', set: 'yuru_git', guven: { kaan: -1 } }] },

    g2c: { set: 'okul', bolum: 'Okul çıkışı · Kapı', on: ['ece', 'arda', 'kaan?!yuru_git'], lines: [
      [N, 'Eğiliyorsun; yanağı sıcak ve nane şekeri kokuyor. Bir saniye; tam o anda zil çalıyor ve bütün okul aynı anda bağırıyor, sanki hepsi gördü. Kaan yerinden kıpırdamıyor; merdivenden inerken arkandan “Bekle. Hayır, gitme. Yani git. Ama bekle” diyor, dil bilgisi duygularına yetişemiyor.', 'yanak'],
      [N, 'Kaan elini iki yetişkin gibi sıkı ve uzun uzun sıkıyor, sonra bırakmıyor; el sıkışma bir el tutmaya dönüşüyor. İkiniz de fark ediyorsunuz ve ikiniz de bir şey demiyorsunuz.', 'el_sik'],
      [N, 'Merdivenden iniyorsun ve arkana bakmıyorsun. Üçüncü basamakta Kaan’ın çok alçak sesi geliyor: “Haklısın.” Haklı olmak istemiyordun.', 'yuru_git'],
      [N, 'Öğleden sonraki dersler uzun. Tarih öğretmeni bir savaşın neden ertelendiğini anlatıyor ve Ece sıranın altından sana bakıyor; ikiniz de gülmemek için dudağınızı ısırıyorsunuz. Ertelenen her şey bu hafta size acı bir şaka gibi geliyor.'],
      [N, 'Okul çıkışı demir kapının önü kalabalık. Kalabalığın ortasında, kapının hemen dışında, bir bisikletin selesine yaslanmış biri var; kızıl kahverengi önlük, sıvalı kollar. Arda, elinde bir termos ve iki karton bardak.'],
      [N, 'Öğrenciler Köpük’ün çocuğuna bakıyor; herkes onu tanıyor, herkes bir kez orada bir şey içmiş, bir kez orada bir şey anlatmış. Arda kimseye bakmıyor, kapıdan çıkan Ece’ye bakıyor.'],
      ['arda', 'Kahve değil, ıhlamur. Büyüsüz. Annen gitti, duydum. Bütün çarşı duydu. Çarşı her şeyi duyar. Ihlamur iyi gelir. Babaannem öyle derdi. Her şeye ıhlamur.'],
      [N, 'Ece termostan uzatılan bardağı alıp Arda’ya bakıyor; bir şey söyleyecekken söylemiyor ve ıhlamuru içiyor, ağzı yanıyor, gülüyor. Arda da gülüyor ve sen ikisinin bir adım gerisinde duruyorsun.'],
      [N, 'Ece’nin gülüşü bir an sana tanıdık geliyor; kulisteki karton ayın önündeki gülüş değil, daha yeni, henüz adı konmamış bir şey.', 'ece_arda'],
      [N, 'Arda ikinci bardağı sana uzatıp göz kırpıyor: “Perşembe. Unutmadım.” Ece bardağının üstünden ikinize bakıp bir şey anlamaya çalışıyor; anlamak istemiyor.', 'arda_randevu'],
      [N, 'Kaan okulun merdivenlerinden iniyor ve Arda’yı, termosu, bardakları görünce bir an duruyor, sonra yanınıza geliyor. Arda ona da bir bardak uzatıyor; Kaan alıp teşekkür ediyor ve ikisi aynı anda bir yudum alıp aynı yüzü yapıyor: çok sıcak.', '!yuru_git'],
      [N, 'Kaan merdivenlerden inip sizi görünce yolunu değiştiriyor ve öbür kapıdan çıkıyor. Arda bunu görüp sana bakıyor; bir şey sormuyor, bardağının kapağını kapatıyor.', 'yuru_git'],
      ['arda', 'Toplantı. Köpük’te. Şimdi. Annem dükkânı kapattı. Herkes gelsin. Defne de geliyor, ona da söyledim. Sahil yolunda kaldırım çalışması var, arkadan dolaşın.'],
      [N, 'Arda bisikletini sürüyerek yürüyor, Ece yanında, sen arkalarında. Ece bir ara dönüp kaşlarını kaldırarak ne oluyor diye soruyor; omuz silkiyorsun, o da omuz silkiyor. İkiniz de biliyorsunuz.']],
      next: 'g3' },

    g3: { set: 'kafe', bolum: 'Köpük', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Okul çıkışı Köpük’te beş masanın ikisi birleştirilmiş, çevresine altı sandalye çekilmiş; Arda’nın işi. Masanın ortasında bir tabak kurabiye ve bir demlik çay var, kahve yok. “Bugün kahve yok. Bugün herkes ayık” diyor Arda.'],
      [N, 'Masada Ece, Defne, Arda ve sen varsınız; Kaan kapıda. Defne’yi görünce duruyor, Defne de onu görüyor. Kuzenler, babaları kardeş; aralarında bir cam kadar ince bir şey var ve bugün çatlak.'],
      [N, 'Kaan sana anlattıklarını Defne’ye de anlatmış olmalı, ya da Defne bir şekilde öğrenmiş. Defne sandalyesinden kalkmadan, program okur gibi düz bir sesle konuşuyor.'],
      ['defne', 'Işıklar. Yarım saniye. Bu kişi… ben… sigorta sanmıştım. Kabinde sen vardın. Biliyordum aslında. Bilmek istemedim. Bana not yollayan kadının kim olduğunu da bilmek istemedim.'],
      ['defne', 'Not şuydu: Fincanının ikizi bakırdan doluyor. Bir kere dile; baksın sana. İmza yoktu. Gümüş mürekkep vardı. Bu kişi o mürekkebi o gün tanımadı. Dün gazinoda tanıdı.'],
      [N, 'Defne’yi Ocak’ta göstermiştin ve Defne bunu hatırlıyor; sana bakmıyor ama sana konuşuyor, herkesin önünde dürüst olmanın bedelini sana da ödetmek ister gibi.', 'defneyi_gosterdi'],
      [N, 'Defne’yi Ocak’ta korumuştun ve Defne bugün masada sana en yakın sandalyeyi seçmiş.', 'defneyi_korudu'],
      [N, 'Ocak’ta suçu üstlenmiştin ve Defne bugün ilk iş, tek kelime etmeden senin çayını koyuyor; Defne’nin teşekkürü bu.', 'suc_bende'],
      [N, 'Dün Arda’ya Ece’yi göstermiştin. Bugün masada Arda Ece’nin karşısında oturuyor ve kurabiye tabağını hep onun tarafına itiyor. Ece fark etmiyor, ya da fark etmemiş gibi yapıyor; Ece bu konuda ustadır.', 'ece_arda'],
      [N, 'Perşembe akşamı için Arda’ya evet demiştin. Arda bugün sana bakarken gülüşü yana kayıyor, sonra kapıdaki Kaan’a, sonra yine sana; hesap yapan bir gülüş bu.', 'arda_randevu'],
      [N, 'Kaan kapıdan girip masadaki boş sandalyeye oturuyor; altı sandalye, beş kişi. Boş sandalye kimin? Kimse sormuyor, herkes biliyor: Mert’in, ya da Nermin Hanım’ın, ya da bir başkasının.'],
      ['arda', 'Toplantı. Gizli. Annem dükkânı kapattı, kapıya “Tadilat” yazdı. Tadilat bizde yılda bir olur, o da hiç olmaz. Yani bugün önemli bir gün. Başlayalım.'],
      ['arda', 'Durum şu. Dört gün var. Cumartesi gecesi bakır cezve Ocak’a teslim edilecek ya da sen borcunu kapatacaksın. Borç ne, kimse bilmiyor. Lâl Hanım biliyor. O söylemiyor.'],
      ['ece', 'Bir de pirinç. Benim. Annem gitti. Babam duvara bakıyor. Yeter diyemiyorum. Ya da demek istemiyorum. Hangisi olduğunu bilmiyorum. Bu da gündeme eklensin.'],
      [N, 'Masanın etrafındaki yüzler sana dönüyor, Ocak’ın yarım dairesi gibi. Ama bu sefer bakışlar seni yargılamıyor; senden bir şey bekliyorlar.']],
      ipucu: 'Masanın başı boş. Oturursan herkes sana bakar ve sen herkese karşı sorumlu olursun. Defne’ye bırakırsan bir program çıkar. Herkesi eşit tutarsan karar yavaş ama ortak olur.',
      choices: [
        { t: 'Masanın başına geç: “Cezve benim. Plan da benim olsun. Ama hepinize ihtiyacım var.”', to: 'g3b', set: 'ekip_sen', guven: { ece: +1, kaan: +1 } },
        { t: 'Defne’ye dön: “Sen her şeyi kronometreyle tutarsın. Programı sen yap.”', to: 'g3b', set: 'ekip_defne', guven: { defne: +1 }, toast: 'Defne kronometresini masaya koydu.' },
        { t: 'Ortaya bir kâğıt koy: “Herkes bir şey yazsın. Bildiğini, korktuğunu, istediğini.”', to: 'g3b', set: 'ekip_hep', guven: { arda: +1, defne: +1 } }] },

    g3b: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Masanın başına geçiyorsun. Sandalye öbürlerinden biraz daha yüksek, babaanne usulü, ve oturunca herkes biraz aşağıda kalıyor. Bunu sevmiyorsun, ama oturuyorsun.', 'ekip_sen'],
      [N, 'Ece masanın altından ayağını ayağına değdiriyor, Kaan defterinde boş bir sayfa çeviriyor, Arda kalemini kulağının arkasından alıyor. Defne kronometreyi kurmuyor, bekliyor.', 'ekip_sen'],
      [N, 'Defne kronometresini masaya koyup bir düğmeye basıyor ve sayılar akmaya başlıyor. Defne’nin yüzü bu hafta ilk kez rahatlıyor; bir program, saat, kural, onun dili.', 'ekip_defne'],
      ['defne', 'Çarşamba: defter. Nurhan Hoca’nın 1974 sayfası. Perşembe: ne bulursak. Cuma: Hoca’nın sınavı, gerçek, büyüsüz, bunu unutmayın. Cumartesi: Ocak. Bu kişi… ben… her şeyi yazarım.', 'ekip_defne'],
      [N, 'Ortaya bir kâğıt koyuyorsun ve önce kimse yazmıyor. Sonra Ece kalemi alıp bir şey yazıyor, kâğıdı katlayıp Arda’ya veriyor; Arda yazıp katlıyor, sonra Kaan, sonra Defne, en son sen.', 'ekip_hep'],
      [N, 'Kâğıdı açıyorsunuz. Ece: Korkuyorum. Arda: Ben de. Kaan bir isim yazıp karalamış ve karalamanın altında bir O harfi seçiliyor. Defne: Babaannemin bana bakmasını istiyorum. Hâlâ.', 'ekip_hep'],
      [N, 'Kâğıtta senin satırın boş. Kalemi tutuyorsun; ne yazacağını biliyorsun ama yazarsan gider, söylersen olur. Yazmıyorsun ve kimse sormuyor.', 'ekip_hep'],
      [N, 'Plan şuna dönüşüyor: Lâl Hanım’ın ne istediğini, borcu ve 1974’te ne olduğunu bulmak. Nurhan Hoca’nın defteri bunun ilk kapısı.'],
      ['arda', 'Bir şey daha. Babaannem derdi ki gümüş hiçbir şeyi bedava toplamaz. Elli yıldır kelime biriktiren biri, bir kelime arıyordur. Kendi kelimesini. Herkes kendi kelimesini arar.'],
      [N, 'Üç kızlı fotoğrafı düşünüyorsun; kenarda yarısı kesik kız ve arkasında üstü çizilip silinmeye çalışılmış bir L harfi. Lâl Hanım kendi adını hiç söylemez.', 'uc_kiz_foto'],
      [N, 'Defne’nin dolabındaki fotoğrafı hatırlıyorsun; üç kız, biri yarım. Kendi gözünle görmedin ama Defne’nin anlatırken çıkan sesi hâlâ kulağında.', '!uc_kiz_foto'],
      [N, 'Pazar gecesinden beri kesende iki fincan taşıyorsun. Toplantı bitince kesenin ipini çözüp Defne’nin fincanını ona uzatıyorsun. “Cumartesiye kadar demiştin. Daha salı” diyor, ama yine de iki eliyle alıyor.', '!fincan_defneye'],
      [N, 'Toplantı bitiyor. Herkes kalkarken Arda kapıdaki “Tadilat” yazısını düzeltiyor, Ece son kurabiyeyi ikiye bölüyor ve büyük yarısını kime uzatacağını bir an bilemiyor; sonra Arda’ya uzatıyor ve kendisi de şaşırıyor.']],
      next: 'g3c' },

    g3c: { set: 'kafe', bolum: 'Köpük’ün önü', on: ['defne', 'kaan'], lines: [
      [N, 'Köpük’ün önüne akşam serinliği denizden geliyor; kaldırım çalışmasının bariyerleri sokak lambasının altında kırmızı beyaz parlıyor. Arda kapıyı kilitliyor ve “Tadilat” yazısı camda sallanıyor.'],
      [N, 'Defne kaldırımda, Kaan iki adım ötesinde duruyor ve aralarında bir bariyer var. Kimse oraya koymadı ama tam aralarında, bir sınır taşı gibi duruyor; belediye bile bu kuzenlerin arasını biliyor.'],
      ['defne', 'Bir kere sorsaydın. Bu kişiye. Bana. Bir kere. Kuzeniz. Aynı bahçede büyüdük, her yaz. Bana bir kere sorsaydın, Defne, bu not kimden diye.'],
      ['kaan', 'Sorsaydım ne derdin? Babaannem bakmıyor diye dilek tutacağım mı derdin? Demezdin. Ben de sormadım. İkimiz de bir şey sormadık. Bizim aile böyle.'],
      [N, 'Defne’nin çenesi titriyor; kurdelesiz saçı rüzgârda yüzüne geliyor, itmiyor. Kaan bileğini saat yönünün tersine ovuşturuyor.'],
      ['defne', 'Babaannem bugün bana baktı. Mutfakta. Bir kere. Bunu sana söylemeyecektim. Şimdi söyledim. Gördün mü, bu kişi… ben… her şeyi sonunda söylüyorum. Sen söylemiyorsun.'],
      [N, 'Kaan bir şey diyecek ama diyemiyor. Bariyerin kırmızı beyaz çizgileri ikisinin yüzüne bir yanıp bir sönerek vuruyor; iki kuzen, iki torun, bir yeşil kapının iki yanı.'],
      [N, 'Ece arkanda, Arda’nın bisikletinin yanında sana bakıyor ve gözleriyle bir şey söylüyor: sen bir şey yap, ya da sen bir şey yapma. Ece’nin gözleri bu hafta iki şeyi aynı anda söylüyor.']],
      ipucu: 'İki kuzenin arasında bir bariyer var. Kaldırırsan ikisi de seni hatırlar; Defne’nin yanına geçersen Defne yalnız olmadığını bilir; geri çekilirsen bu kavga onların olur.',
      choices: [
        { t: 'Bariyeri kenara çek: “Bundan sonra bu ailede herkes soracak. Başlayın.”', to: 'g4', set: 'kuzen_baris', guven: { defne: +1, kaan: +1 }, toast: 'Defne bir adım attı. Kaan da.' },
        { t: 'Defne’nin yanına geç, omzuna dokun', to: 'g4', set: 'defne_yaninda', guven: { defne: +1, kaan: -1 } },
        { t: 'Geri çekil. Ece’nin yanına git. Bu onların kavgası.', to: 'g4', set: 'kuzen_kendi', guven: { ece: +1 } }] },

    g4: { set: 'okul', bolum: 'Çarşamba · Boş sınıf', on: ['hoca'], lines: [
      [N, 'Bariyeri kenara çekiyorsun ve demir kaldırımda gıcırdıyor. Defne bir adım atıyor, Kaan da; artık aralarında hiçbir şey yok. Birbirlerine bakıyorlar, sonra Kaan elini uzatıyor; Defne bir süre bakıp tutuyor, çocukken tuttuğu gibi, serçe parmağından.', 'kuzen_baris'],
      [N, 'Defne’nin yanına geçip omzuna dokunuyorsun. Defne irkiliyor ama omzunu çekmiyor. Kaan ikinize bakıp anlamış gibi başını sallıyor ve ellerini ceplerine sokarak sahil yoluna, yalnız yürüyor.', 'defne_yaninda'],
      [N, 'Geri çekilip Ece’nin yanına gidiyorsun ve Ece koluna giriyor. Arkanızda iki kuzen bir süre daha konuşuyor, sesleri rüzgârda dağılıyor; dönüp baktığında ikisi de ayrı yönlere gitmiş.', 'kuzen_kendi'],
      [N, 'Ertesi gün çarşamba. Bütün gün Kaan’la Defne’yi koridorda bazen yan yana, bazen uzak görüyorsun. Bütün gün Ece’nin babasından mesaj gelmesini bekliyorsunuz, sen ve Ece; gelmiyor.'],
      [N, 'Çarşamba okuldan sonra koridorlar boş; temizlikçinin kovası köşede, paspasın izi yerde kurumuyor. Matematik sınıfının kapısı aralık.'],
      [N, 'Nurhan Hoca öğretmen masasında oturuyor; önünde kapağında kabartma bir cezve olan kahverengi, kalın, köşeleri aşınmış defter, yanında bir termos ve tek bir fincan var: siyah, ağır, döküm.'],
      [N, 'Nurhan Hoca defteri sıraya bırakmıştı ve sen onu iki gün çantanda taşıyıp hiç açmadın. Bugün geri getiriyorsun ve Nurhan Hoca açmadığını yüzünden anlıyor: “Aferin. Sabır, cebirden zordur.”', 'hocadan_kac'],
      [N, 'Pazartesi Nurhan Hoca’ya şiirini sormuştun. Bugün masada aynı şehirden, aynı el yazısıyla, hepsi R. imzalı bir kartpostal yığını var; Nurhan Hoca onları senin görmeni ister gibi masanın kenarına koymuş.', 'hoca_siir'],
      [N, 'Pazartesi cezveyi saklama teklifine belki demiştin ve Nurhan Hoca bunu unutmamış. Döküm fincanını sana doğru itmiyor ama fincan masanın senin tarafında duruyor.', 'hocaya_guven'],
      [N, 'Tahtada dünkü dersten kalma, yarısı silinmiş bir grafik var, ulaşmadan yaklaşan bir çizgi. Nurhan Hoca silmeyi unutmuş ya da silmek istememiş; çizginin ucunda tebeşirle küçük bir soru işareti duruyor.'],
      ['hoca', 'Otur. Bu defter Ocak’ın. Döküm tutar. Herkes unutsun diye biri hatırlar. Bu sayfaları annem yazdı, ondan önce annesi. Ben otuz yıldır yazıyorum.'],
      [N, 'Defteri açıyor. Sayfalar sararmış, kenarları kahve lekeli; her sayfada bir tarih, bir maden, bir ad, tırnak içinde bir cümle ve altında bir bedel var. Bazılarının yanında küçük bir çarpı işareti.'],
      [N, 'Nurhan Hoca sayfaları çeviriyor, 1952, 1961, 1968, ve bir yerde durup parmağını bir öğrencinin yanlışını gösterir gibi sayfanın üstüne koyuyor.'],
      [N, 'Bakır, Saniye, 1974. Tırnak içinde: Nermin hiç gitmesin. Altında: Bedel: özür. Gümüşe çöktü. Kenarda küçük, eğik bir el yazısıyla: Gösteri gecesi, kulis, saat yedi.'],
      [N, 'Ama sayfanın alt yarısı yok; düzgün değil, aceleyle, tek bir çekişte yırtılmış. Yırtığın kenarında, kâğıdın liflerine işlemiş parlak bir leke var: gümüş mürekkep.'],
      ['hoca', 'O gece iki dilek tutuldu. Annem öyle derdi. İkincisinin kaydı vardı. Sonra bir sabah yoktu. Defter Ocak’tan Ocak’a dolaşır. Elli yıl önce bir Ocak toplantısında biri yırttı.'],
      [N, 'Sayfanın en kenarında, yırtığın hemen üstünde Nurhan Hoca’nın annesinin el yazısıyla neredeyse silinmiş bir not daha var. Eğilip okumaya çalışıyorsun.'],
      [N, 'Üçüncü kız kuliste ağladı. Fincanı yoktu. Cezvesi vardı.'],
      ['hoca', 'Bir de benim sayfam var. Bu defterde. 1984. Hiç okumadım. Okuyamam. Döküm, dileyenin kendi kaydını okumasına izin vermez; harfler gözümün önünde kayar. Ama sen okuyabilirsin.']],
      ipucu: 'Defterde üç kapı var: yırtık sayfa elli yıllık bir sırra, Saniye’nin kaydı anneannene, Nurhan Hoca’nın kaydı ona çıkar. Hangisine eğilirsen, öbürleri bir süre bekler.',
      choices: [
        { t: 'Yırtığın kenarındaki gümüş lekeye dokun, ışığa tut', to: 'g4b', set: 'yirtik_sayfa', delil: 'ocak_defteri', guven: { anne: +1 } },
        { t: 'Anneannenin kaydını bir kere daha oku, kelime kelime', to: 'g4b', set: 'anne_kaydi', guven: { anne: +1 } },
        { t: 'Hocanın sayfasını bul: “1984. Bakalım.”', to: 'g4b', set: 'hoca_kaydi', guven: { anne: -1 } }] },

    g4b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Yırtığın kenarını pencereye tutuyorsun ve gümüş leke ışıkta parlıyor, bir harfin parçası gibi, bir çizginin başı gibi. Kâğıdın lifleri arasında bir şey daha var: gümüş değil, kahverengi, elli yıllık bir saç teli.', 'yirtik_sayfa'],
      [N, 'Kartın arkasındaki çizik kalbi ve şişelerin etiketlerini hatırlıyorsun; aynı mürekkep. Elli yıl önce bu sayfayı yırtan el, bugün şişelere etiket yazan elle aynı mürekkebi kullanıyor.', 'yirtik_sayfa'],
      [N, 'Anneannenin kaydını okuyorsun: Nermin hiç gitmesin. Hiç; bu kelimenin ağırlığını bir defterin sayfasında, mürekkeple görmek tuhaf. Elli yıllık bir bahçe, dört harf.', 'anne_kaydi'],
      [N, 'Ve bir şey görüyorsun: Bedel: özür. Gümüşe çöktü. Bu satır başka bir el yazısıyla, daha eğik, daha sivri harflerle, sonradan eklenmiş. Nurhan Hoca’nın annesinin yazısı değil.', 'anne_kaydi'],
      ['hoca', 'Doğru gördün. O satırı annem yazmadı. Annem derdi ki o gece bedel satırı boştu. Saniye’nin kelimesinin nereye gittiğini kimse bilmiyordu. Sonra bir sabah satır dolmuştu.', 'anne_kaydi'],
      [N, 'Sayfaları çevirip 1984’ü buluyorsun: Döküm, Nurhan. Tırnak içinde: Rıza’yı unutayım. Altında: Bedel: Rıza’ya dair her şey. Kenarda annesinin notu: Kızım ağladı. Ben de.', 'hoca_kaydi'],
      [N, 'Masadaki R. imzalı kartpostallara bakıyorsun; her yıl, aynı şehirden. Nurhan Hoca sana bakıyor, okuduğunu biliyor ama ne okuduğunu bilmiyor. Bilmek istiyor mu?', 'hoca_kaydi'],
      [N, 'Nurhan Hoca defteri kapatmıyor. Termosu açıp döküm fincanına kahve koyuyor ve buhar yükseliyor; içmiyor, fincanı ısınmak için iki elinin arasında tutuyor.'],
      [N, 'Nurhan Hoca 1974’ün Ocak toplantısının kaydını açıyor. Katılanlar: Bakır, Gümüş, Pirinç, Döküm, Cam; Toprak gelmemiş. Yedinci masanın yanında yine boşluk; hep boşluk.'],
      [N, 'Gümüşün yanına bir ad yazılıp karalanmış ve karalamanın altında yalnızca ilk harf seçiliyor: L. Yanında bir not var: Yeni bekçi. On altı yaşında. Annesinin yerine.'],
      ['hoca', 'On altı yaşında bekçi olmuş. Annesi o yaz ölmüş. Gümüşü bir kıza bırakmış. Bir kızın elinde bütün şehrin kayıp kelimeleri. Annem o gün eve gelip ağlamış. Kime ağladığını söylememiş.'],
      ['hoca', 'Bu kahveyi bir saat sonra içeceğim. Bu konuşmayı unutmak için. Ocak’ın defterini okuyanın döküm içmesi kuraldır. Sen içmeyeceksin. Sen hatırlamalısın. Benim yerime.'],
      ['hoca', 'Bir şey soracağım. Benim kaydımda ne yazıyor? Bir saat sonra unutacağım. Ama bir saatliğine bilmek istiyorum. Kırk yıldır kime şiir yazdığımı. Bir saatliğine.'],
      [N, 'Nurhan Hoca’nın sesi ilk kez titriyor; topuk sesleri gibi değil, kalemi kâğıda bastırmadan önceki o kısa an gibi.']],
      ipucu: 'Bir saatlik bir bilgi bir ömürlük bir yarayı açabilir ya da kapatabilir. Okursan ona bir saat verirsin; okumazsan onu kendi unutuşunda korursun.',
      choices: [
        { t: 'Yüksek sesle oku: “Döküm. Nurhan. Rıza’yı unutayım.”', to: 'g5', set: 'hocaya_okudu', guven: { anne: +1 }, toast: 'Nurhan Hoca kartpostallara uzandı.' },
        { t: 'Defteri yavaşça kapat: “Bazı şeyleri bir saatliğine bilmek, hiç bilmemekten zor.”', to: 'g5', set: 'hocaya_okumadi', guven: { anne: +1, ece: +1 } }] },

    g5: { set: 'sokak', bolum: 'Akşamüstü · Yokuş', on: ['anne'], lines: [
      [N, 'Okuyorsun: Rıza’yı unutayım. Nurhan Hoca bir an hiçbir şey yapmıyor, sonra elini kartpostal yığınına uzatıp en üsttekini alıyor, çeviriyor; R. Okuyor, bir daha okuyor.', 'hocaya_okudu'],
      [N, 'Nurhan Hoca sessizce gülüyor; yüzünün bütün çizgileri bir anda yer değiştiriyor. “Rıza. Bisikletle gelirdi. Zil çalmazdı, ıslık çalardı.” Bir saat; bir saati var.', 'hocaya_okudu'],
      [N, 'Defteri kapatıyorsun. Nurhan Hoca bir süre kapağa bakıp başını sallıyor: “Haklısın. Ama yine de sormak istedim. Bir dahaki sefere sorduğumu unutacağım. Bu iyi.”', 'hocaya_okumadi'],
      [N, 'Sınıftan çıkarken kapıda dönüp bakıyorsun. Nurhan Hoca döküm fincanını iki elinin arasında tutuyor, henüz içmemiş, pencereden bahçeye bakıyor. Bir saati var; bir saatlik bir bilgi, ya da bir saatlik bir merak.'],
      [N, 'Koridorda temizlikçi kadın paspasını sıkıyor ve seni görünce başını sallıyor. “Hoca yine geç kaldı. Her çarşamba. Hep tek başına. Hep bir fincan kahve. Sonra hiçbir şey hatırlamaz, kapıyı kilitlemeyi bile.”'],
      [N, 'Kadın paspası kovaya daldırıyor. “Ben kilitlerim. Otuz yıldır. Bir şey sormam. Sormadığım için beni severler.” Gülüyor; senin de bu hafta sorulmamış çok şeyin var.'],
      [N, 'Okuldan çıktığında yokuş akşam güneşinde turuncu. Bakkal kepengi yarıya indirip önüne bir tabure çekmiş, çayını içiyor; simitçi tezgâhını topluyor.'],
      [N, 'Ve yokuşun başında, anneannenin evinin önünde bir şey görüyorsun ve adımın yavaşlıyor: anneannen. Basamakta değil, kaldırımda.'],
      [N, 'Mor hırkası, terlik değil ayakkabıları, elinde bir çanta; kaldırımın ucunda duruyor. Bir ayağı kaldırımda, öteki elli yıldır inmediği yokuşun ilk taşında.'],
      [N, 'Pazartesi gecesi ona her şeyi, Ocak’ı, yedi günü, borcu anlatmıştın ve anneannen o gece bir şey dememişti. Bugün diyor; ayaklarıyla.', 'anneye_ocak'],
      [N, 'Pazartesi gecesi hallederim demiştin. Anneannen hallettiğini görmeyi beklememiş, kendi yapmaya karar vermiş; kimseye sormadan, elli yıl önceki gibi.', 'anneyi_koru'],
      [N, 'Nermin Hanım’ın mavi yününü ona getirmiştin ve anneannen onu parmağına dolamış, mavi bir yüzük gibi. Bir eli duvarda, öbür elinde mavi yün.', 'nermine_ugra'],
      ['anne', 'Bakma öyle. Yaşlı bir kadın yokuştan iniyor. Haber değil bu. Fırına gidiyorum. Ekmek alacağım.'],
      [N, 'Fırın yokuşun ortasında; elli yıldır karşı kaldırımdan, öbür sokaktan dolaşarak gittiği fırın. Bugün düz yokuştan inmek istiyor; ekmek için, elbette ekmek için.'],
      [N, 'Anneannen bir adım atıyor ve taş sağlam. İkinci adımda elini duvardan çekiyor, üçüncü adımda durup nefes alıyor ve yokuşun sonuna, yeşil kapıya bakıyor.'],
      [N, 'Yeşil kapının arkasında, bahçenin içindeki hasır sandalyede bir gölge doğrulup ayağa kalkıyor. Bastonuna yaslanarak çizginin üstüne geliyor ve yokuşun başına bakıyor.'],
      [N, 'Bakkal çay bardağını tabağına koyuyor, simitçi tezgâhını toplamayı bırakıyor, karşı balkonda çamaşır toplayan bir kadın mandalı elinde unutuyor. Yokuş, kimse söylemeden, nefesini tutuyor.'],
      [N, 'Bu mahalle bu iki kadını biliyor, bilmeyen yok; elli yıldır biri yokuşun başında, biri sonunda. Kimse nedenini sormadı, herkes kendi hikâyesini uydurdu; bir kavga, bir erkek, bir borç. Hiçbiri bir fincan demedi.'],
      [N, 'İki kadın yokuşun iki ucunda; aralarında on dört lamba, bir bakkal, bir fırın ve elli yıl var. Biri iniyor, biri bekliyor; biri bir çizgi, biri bir basamak.']],
      ipucu: 'Anneannen yokuşun ilk taşında. Koluna girersen yolu kısaltırsın; eve döndürürsen onu korursun; yalnızca izlersen bu yürüyüşü ona bırakırsın.',
      choices: [
        { t: 'Koluna gir: “Fırın yolda, değil mi? Ben de ekmek alacaktım.”', to: 'g5b', set: 'anneyi_indir', guven: { anne: +1 }, toast: 'Anneannen kolunu sıktı.' },
        { t: 'Önüne geç: “Anneanne, bugün değil. Hava soğuk. Eve dönelim.”', to: 'g5b', set: 'anneyi_cikar', guven: { anne: -1 } },
        { t: 'Yaklaşma. Bakkalın taburesinin yanında dur, izle.', to: 'g5b', set: 'anneyi_izle', guven: { anne: +1 } }] },

    g5b: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Koluna giriyorsun ve anneannen kolunu sıkıyor; yokuşu birlikte iniyorsunuz, bir lamba, iki lamba. Bakkal çay bardağını tabağına koyup ne yapacağını bilmeden ayağa kalkıyor.', 'anneyi_indir'],
      [N, 'Fırının önünde duruyorsunuz. Anneannen ekmek almıyor, fırının camından yokuşun sonuna bakıyor; Nermin Hanım çizginin üstünde ve aralarında yedi lamba kaldı.', 'anneyi_indir'],
      ['anne', 'Bugünlük bu kadar. Bugünlük yarısı. Yarısı da bir şeydir. Elli yıldır sıfırdı.', 'anneyi_indir'],
      [N, 'Önüne geçiyorsun. Anneannen durup sana bakıyor ve gözlüğünü uzun uzun siliyor; sonra ayağını yokuşun ilk taşından çekip kaldırıma geri koyuyor.', 'anneyi_cikar'],
      ['anne', 'Haklısın. Hava soğuk. Elli yıldır hava soğuk. Yarın belki ısınır.', 'anneyi_cikar'],
      [N, 'Yokuşun sonunda Nermin Hanım bir süre daha çizginin üstünde duruyor, sonra yavaş, çok yavaş hasır sandalyesine dönüyor.', 'anneyi_cikar'],
      [N, 'Bakkalın taburesinin yanında duruyorsun ve anneannen yalnız iniyor, her lambada bir kez durarak. Bakkal sana bir tabure daha çekiyor, oturmuyorsun; ikiniz de izliyorsunuz.', 'anneyi_izle'],
      [N, 'Anneannen fırına girip bir ekmek alarak çıkıyor. Ekmeği koltuğunun altına sıkıştırıp yokuşun sonuna, Nermin Hanım’a bakıyor; ekmeğin ucunu koparıp ağzına atıyor, gülüyor gibi.', 'anneyi_izle'],
      ['anne', 'Gördün mü? Ekmek aldım. Elli yıldır ilk defa sıcak ekmek. Yolda yenmez derdi annem. Ben yedim. Kimseye söyleme.', 'anneyi_izle'],
      [N, 'Yokuşun sonunda Nermin Hanım çizginin üstünden çekilmiyor; bastonunu toprağa saplayıp iki eliyle tutuyor, gözleri yokuşun ortasında, fırının önünde. Bugün gelmeyecek olanı da elli yıldır yaptığı gibi bekliyor; ama bugün yüzü başka.'],
      [N, 'Yeşil kapının yanında, babaannesinin arkasında Kaan beliriyor ve elini onun omzuna koyuyor. Uzaktan bile görüyorsun: Nermin Hanım elini torununun elinin üstüne koyuyor; iki el, bir omuz, bir çizgi.'],
      [N, 'Eve dönüyorsunuz ve anneannen yokuşu çıkarken bir kez bile dönüp bakmıyor. Ama kapının önündeki basamakta durup ekmeğin ucundan bir parça daha koparıyor ve basamağa bırakıyor; kuşlara, ya da birine.'],
      [N, 'Kapıdan girerken anneannen ayakkabılarını çıkarıp ayakkabılığa koyuyor; elli yıldır en alt rafta hiç giyilmemiş gibi parlayan ayakkabılar. Bugün tabanlarında yokuşun tozu var ve anneannen tozu silmiyor; bir gün daha giyecek gibi, ucu dışarı bakacak biçimde kapının dibine diziyor.'],
      [N, 'Akşam yemeğinde annen anneannene bakıp “Anne, yanakların kızarmış” diyor. “Soğuk” diyor anneannen. Annen bir şey sormuyor, ama tabağına sıcak olanlardan iki dilim ekmek koyuyor.']],
      next: 'g6' },

    g6: { set: 'oda', bolum: 'Gece · Oda', mood: 'sihir', on: [], lines: [
      [N, 'Gece odanda kese masanın üstünde, kurumuş telveli fincan yuvasında duruyor; ya bir, ya iki. Bu hafta kaç fincan taşıdığını saymaktan yoruldun, fincan taşımacılığında uzmanlaştın.'],
      [N, 'Kesende bir fincan ve bir boş yuva var; Defne’nin fincanı, pazar akşamı kapıda avucuna koyduğundan beri Defne’de. İkiz kuralı kafanda: birine söylenen, ötekinin telvesinde görünür.', 'fincan_defneye'],
      [N, 'Kesende bir fincan ve bir boş yuva var; Defne’nin fincanı salıdan, Köpük’te uzattığından beri yine Defne’de. İkiz kuralı kafanda: birine söylenen, ötekinin telvesinde görünür.', '!fincan_defneye'],
      [N, 'Kapın aralanıyor ve anneannen elinde bir bardak ıhlamurla giriyor. Bardağı masaya, kesenin yanına bırakıyor; kesenin ipine bakıyor ama dokunmuyor.'],
      ['anne', 'Fırına kadar indim bugün. Ya da yarısına. Ya da ekmeğe. Sen nasıl söylersen. Bacaklarım ağrıyor. Elli yıllık bir ağrı. Güzel bir ağrı.'],
      ['anne', 'Bir de şunu söyleyeyim. Cumartesi Ocak’a ben de geleceğim. Sen istesen de istemesen de. Bakırın eski sahibi olarak. Ocak beni hatırlar. Ben de onları.'],
      [N, 'Anneannen gidiyor, ama kapıyı kapatmadan bir an durup “Kaan’a kızma” diyor. Kimden duyduğunu sormuyorsun; bu yokuşta herkes her şeyi duyuyor, radyolar bile.'],
      [N, 'Fincanı yuvasından çıkarıyorsun; kurumuş, simsiyah telve. Ama ortasında bir damla kadar bir ıslaklık var; kurumuş telvenin ortasında bir damla yeniden ıslanmış.'],
      [N, 'Islaklık kıpırdayıp bir harfin şeklini alıyor, sonra bir harf daha; telvenin içinde kendi kendine eğik, titrek bir el yazısı beliriyor. Biri ikiz fincana şu an bir şey söylüyor.'],
      [N, 'Harfler bir fotoğrafın banyoda çıkması gibi yavaş yavaş beliriyor: Babaanne. Bana. Baktı. Bugün. Mutfakta. Bir kere.'],
      [N, 'Defne. Kendi fincanına fısıldıyor; babaannesi bugün ona bir kez bakmış. Defne bunu birine söylemek istemiş, kimseye söyleyememiş ve fincanına söylemiş; fincan da sana getirmiş.'],
      [N, 'Kafede Defne kâğıda babaannemin bana bakmasını istiyorum, hâlâ diye yazmıştı. Bugün olmuş, bir kez. Telvede ben kelimesi yok, ama cümle bütün.', 'ekip_hep'],
      [N, 'Yanında bir kalem var, kural da kafanda: söylenen olur, yazılan gider. Telveye yazarsan Defne’nin fincanında görünür; ama yazdığın şey ikizinde silinir mi, kalır mı, bilmiyorsun.'],
      [N, 'Telveye bakarken Defne’nin dolabındaki fotoğraf geliyor aklına: bahçe kapısının önünde tahta kaşıktan mikrofon tutan küçük kız, babaannesi yokuşun başına, kız babaannesine bakıyor. Bir gün bana da bakacak; o gün bugünmüş, bir çarşamba, mutfakta, bir kez.'],
      [N, 'Defne bunu kime söyleyecekti? Kaan’a söyledi, kavganın ortasında; babaannesine söyleyemez, annesiyle babası Ankara’da. Fincanına söyledi ve fincan da en yakın kulağa, seninkine getirdi.'],
      [N, 'Fincanı avucunda çeviriyorsun; kulpun dibinde yaldızın aşındığı yer. Senin fincanında anneannenin, Defne’ninkinde Nermin Hanım’ın başparmağı; iki başparmak elli yıl boyunca aynı yeri aşındırmış.'],
      [N, 'Pencerenin dışında yokuş sessiz. Anneannenin penceresinde radyo kısık ve bu gece haber değil, şarkı çalıyor, nakarat; yokuşun sonunda da aynı şarkı. İki radyo yine konuşuyor.']],
      ipucu: 'Telve sana bir sevinç getirdi. Cevap yazarsan Defne yalnız olmadığını bilir ama yazdığın gider; yalnızca bakarsan bu sevinç onun kalır.',
      choices: [
        { t: 'Parmağınla telveye yaz: “Gördüm.”', to: 'g7', set: 'telveye_yaz', guven: { defne: +1 }, toast: 'Telve bir an parladı.' },
        { t: 'Yazma. Fincanı yuvasına koy, ışığı söndür.', to: 'g7', set: 'telveye_bak', guven: { anne: +1 } }] },

    g7: { set: 'oda', mood: 'sihir', on: [], son: true, lines: [
      [N, 'Parmağınla yazıyorsun: Gördüm. Telve parmağının altında ıslak ve ılık; harfler bir an parlayıp kayboluyor. Gitti; yazılan gider ve şimdi Defne’nin fincanında görünüyor olmalı.', 'telveye_yaz'],
      [N, 'Bir dakika sonra telefonun titriyor; Defne, tek kelime, noktasız: “gördüm.” Küçük harfle; Defne her şeyi büyük harfle başlatır, bu sefer başlatmamış.', 'telveye_yaz'],
      [N, 'Fincanı yuvasına koyuyorsun ve telvedeki yazı kendi kendine kuruyup siliniyor; Defne’nin sevinci Defne’ye kalıyor. Işığı söndürüyorsun ve karanlıkta telvenin hâlâ ılık olduğunu hissediyorsun.', 'telveye_bak'],
      [N, 'Uyumak üzereyken pencerenin camına bir şey vuruyor: tık, bir çakıl taşı. Biri, on altı yaşındaki biri gibi, cama taş atıyor.'],
      [N, 'Pencereyi açıyorsun ama sokak boş, kimse yok. Ama pervazın tam ortasında serçe parmağı boyunda, camdan, ağzı açık, boş bir şişe duruyor.'],
      [N, 'Şişeyi alıyorsun. Boynundaki ince etikette eğik, gümüş mürekkeple hayır yazıyor, yanında senin harfin. Telvesi yok; şişenin dibi sanki hiçbir şey olmamış gibi tertemiz.'],
      [N, 'Ve ağzının içinde bir şey değişiyor, dişini kaybettiğin yer gibi. Dilin bir haftadır aynı boşluğa gidiyordu; şimdi gidiyor ve boşluk yok, orada bir şey var.'],
      [N, 'Dudakların kendiliğinden kıpırdıyor; bir kelime, kısa, kolay, bir haftadır yüz kez söylemek istediğin.'],
      [N, '“Hayır.”'],
      [N, 'Sesin odanın içinde tuhaf, hem yabancı hem tanıdık. Bir daha diyorsun, hayır, bir daha, hayır; gülüyorsun, ağlıyorsun, ikisi aynı anda. Hayır, hayır, hayır; komşular seni bir tartışmanın ortasında sanacak.'],
      [N, 'Kelimeye kelime; Lâl Hanım bir şişe açmış. Biri ona gönüllü bir kelime vermiş, senin hayırın için. Ama kim?'],
      [N, 'Telefonun titriyor; Kaan’dan dokuz saniyelik bir sesli mesaj. Açıyorsun.'],
      [N, 'Önce bir nefes, sonra iskeleden arandığını belli eden bir deniz sesi, sonra Kaan’ın alçak, titrek, gülmeye çalışan sesi.'],
      [N, '“Şişeyi aldın mı? Aldıysan bir şey de. Bir kere. Hayır de. Duymak istiyorum. Ben…” Bir sessizlik. “Seni… Dur. Bir daha deneyeyim.”'],
      [N, '“İyi geceler…” Ve orada, adının olması gereken yerde bir boşluk, bir nefes; bir fincanın dibi gibi yuvarlak, kocaman, bomboş bir sessizlik. Sonra mesaj bitiyor.'],
      [N, 'Kaan Lâl Hanım’a en değerli kelimesini vermiş; senin hayırın için senin adını vermiş. Bundan sonra seni hiçbir zaman adınla çağıramayacak.'],
      [N, 'Mesajı bir daha, bir daha dinliyorsun ve boşluğa geldiğinde her seferinde nefesini tutuyorsun, sanki bu sefer gelecekmiş gibi; gelmiyor. Kaan’ın sesi boşluğun iki yanında, bir yanında iyi geceler, öbür yanında denizin sesi.'],
      [N, 'Kaan’a yazıyorsun, parmakların titriyor. Neden yazıp siliyorsun, ne yaptın yazıp siliyorsun; sonunda büyük harfle, ünlemsiz tek bir kelime gönderiyorsun: Hayır.'],
      [N, 'Cevap bir saniyede geliyor; iki saniyelik, yalnızca gülüşten oluşan bir sesli mesaj. Sonra bir yazı: “Ne güzel kelime. Bana hayır demen için bir hafta bekledim. Değdi. Yarın konuşuruz, Orta.”'],
      [N, 'Orta; kahveni nasıl içtiğin, adının yerine. Kaan sana fincansız, kendi bulduğu bir ad koymuş ve bu kelimeyi ondan kimse alamaz. Ekranın ışığında gülümsediğini fark ediyorsun.'],
      [N, 'Pervazda boş bir şişe, dudaklarında geri gelmiş bir kelime, telefonunda dokuz saniyelik bir boşluk. Yedi günün dördüncüsü başlıyor.'],
      [N, 'Ve yokuş, iki radyonun arasında, devam edecek.']],
      gelecek: 'Gelecek bölümde: İlk Hayır. Adını söyleyemeyen bir çocuk, ilk kez hayır diyebilen sen ve sahil yolunda bir yürüyüş.' }
  }
};
