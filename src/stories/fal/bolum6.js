import { N } from '../_ortak.js';

// Telve Yalan Söylemez · 1. sezon · Bölüm 6: "Elli Yıllık Sayfa"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk (telvede kendi kendine beliren harfler); görev t6_sayfa, yan t6_yan.
//   g1’de 5. bölümün g5_ece_*, g3b’de g5_defne_* sonuçları okunur. g1 süreli karar (8 sn, varsayılan ece_yaninda).
//   g3b -> g6sira (sıra, iş adımları): plandan önce Arda’nın orta kahvesi -> g6_kahve_dogru / g6_kahve_karisik (g6’da telve) -> g3c
//   g3c bölündü -> g6kanit (kanıt): iki kuzenin arasına ne koyuyorsun (Kaan’ın boş bileği her yolda doğru) -> g6_kuzen_bag / g6_kuzen_uzak (g4’te) -> g3k (g3c’nin kararı)
//   g5b -> g6arda (sohbet): gece Arda yazıyor, cumartesi pirinç cezveyi kim taşısın -> g6_arda_ben / g6_arda_sen / g6_arda_ece (g7’de) -> g6
export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Ece “yeter” demeye hazırlanıyor. Pirinç, söylenmemiş en önemli kelimeyi alacak.'],
    ['Ece’nin kolilerinden yedi yaşınızın fotoğrafı çıktı. Ece cebine koydu.', 'g5_ece_foto'],
    ['Anneannene her şeyi anlattın: Ocak’ı, yedi günü, borcu.', 'anneye_ocak'],
    ['Anneannenin elini tuttun: “Hallederim anneanne.”', 'anneyi_koru'],
    ['Kaan’la deniz tarafına yürüdünüz. Çay soğudu.', 'kaanla_yuru']],
  gorevler: [
    { id: 't6_sayfa', ad: 'Elli yıllık sayfa', alt: 'Ocak’ın defterinde yırtık bir sayfa, bir babaanne, iki kuzen. Cumartesiye dört gün.',
      adimlar: [{ id: 'kahve', ad: 'Arda’nın orta kahvesini pişir' }, { id: 'kuzen', ad: 'İki kuzenin arasına bir şey koy' }, { id: 'defter', ad: 'Defterden bir kapı aç' },
        { id: 'anne', ad: 'Anneanne yokuşta' }, { id: 'telve', ad: 'Telveye karar ver' }], gerek: 3,
      odul: { set: 't6_sayfa', guven: { defne: +1 }, not: 'Defne kronometresini ilk kez durdurdu ve bir daha başlatmadı.' } },
    { id: 't6_yan', ad: 'Ekip', yan: true, alt: 'Bir kamyonet, bir öpücük ya da bir el sıkışma, bir barista. Kim kiminle?',
      adimlar: [{ id: 'kaan', ad: 'Kaan’a cevap ver' }, { id: 'arda', ad: 'Arda’nın mesajına cevap ver' }], gerek: 2,
      odul: { not: 'Köpük’ün tahtasına Arda yazmış: “Bugün orta. Herkes orta. Sade isteyene nane şekeri.”' } }],
  nodes: {
    g6soguk: { set: 'oda', mood: 'sihir', soguk: true, lines: [
      [N, 'Gece. Kurumuş bir telvenin ortasında bir damla ıslaklık.'],
      [N, 'Islaklık kıpırdıyor, bir harf oluyor. Sonra bir harf daha.'],
      [N, 'Bir kalem masada bekliyor. Söylenen olur, yazılan gider.'],
      [N, 'Bundan önce bir kamyonet, bir itiraf ve bir yokuş var. Salı sabahı.']],
      next: 'g1' },

    g1: { set: 'sokak', bolum: 'Bölüm 6 · Elli Yıllık Sayfa', mood: 'safak', on: ['ece'], sure: 8, lines: [
      [N, 'Salı, sabah yedi, yokuşun dibi. Bir bagaj kapanıyor. Ece’nin annesi Mert’i alıp İzmir’e gidiyor.'],
      [N, 'Ece’nin cebinden bir fotoğrafın köşesi görünüyor. Yedi yaşınız, iki yarım simit. Koliye girmemiş.', 'g5_ece_foto'],
      [N, 'Ece’nin yakası boş. Çengelli iğne bir kolinin dibinde, İzmir yolunda.', 'g5_ece_eksik'],
      [N, 'Teyzenin kocasının beyaz, İzmir plakalı arabası gece yarısı gelmiş. Bagajda iki bavul, bir koli, üstünde Mert yazan bir sırt çantası.'],
      [N, 'Ece’nin annesi ön koltukta. Camı açık ama dışarı bakmıyor. Kucağındaki termosun kapağını açıp kapatıyor, açıp kapatıyor.'],
      [N, 'Ece kaldırımda, babasının yanında. Babası bir şey diyecek, demiyor. Bu ailede bu hafta kimse bir şey demiyor.'],
      [N, 'Ece seni görünce el sallamıyor, sadece başını sallıyor. Gözleri şiş, atkısı burnuna kadar çekili.'],
      [N, 'Ece dün gece söylenmeyenlerini, altı tanesini saymıştı. Bu sabah yedincisi atkısının altında, dudaklarında duruyor. Gördüğünü biliyorsun, söylemeyeceğini de.', 'soylenmeyen'],
      [N, 'Ece dün gece yeter demeye çalışmış, ye deyip kalmıştı. Bu sabah dudakları o hecenin şeklinde donmuş gibi.', 'yeter_simdi'],
      [N, 'Ece’ye beklemesini söylemiştin ve bu sabah Ece bekliyor. Kaldırımda, babasının yanında, bir arabanın kalkmasını. Beklemenin neye benzediğini ikiniz de ilk kez görüyorsunuz.', 'yeter_bekle'],
      [N, 'Arka koltuğun camı iniyor: Mert, pijamasının üstüne mont giydirilmiş, saçı bir tarafa yatmış. Camdan başını uzatıp sana çok ciddi bir yüzle bakıyor.'],
      ['ece', 'Parolayı söyleyecekmiş. Bütün gece prova yaptı. Uyumadı. Annem de uyumadı. Babam da. Ben de. Bu ailede bu gece kimse uyumadı. Bir tek pirinç uyudu herhalde.'],
      [N, 'Ece’nin annesi sana bakıp yorgun yüzüyle gülümsemeye çalışıyor, ama gülümsemesi yarım kalıyor. “Ece’ye göz kulak ol” diyor, sonra kendini düzeltiyor: “Birbirinize.”'],
      [N, 'Ece’nin babası cama eğilip karısına bir şey diyor. Kadın başını sallıyor. Adam elini camın kenarına koyuyor, kadın elini onun elinin üstüne. Bir saniye. Sonra ikisi de çekiyor.'],
      [N, 'Ece bunu görüyor. Sana bakmıyor ama dirseği dirseğine değiyor. Ne demek olduğunu biliyorsun: bakma. Ben bakıyorum, sen bakma.'],
      [N, 'Yokuşun başından simitçinin sesi geliyor, mahalle uyanıyor. Bir kedi bakkalın kepenginin önüne oturmuş, kuyruğunu ayaklarına dolamış, olanları ön sıradan seyrediyor.']],
      ipucu: 'Araba gitmek üzere. Mert’e dönersen bir çocuğun vedasını kolaylaştırırsın. Anneyle konuşursan bir anneyi tutmaya çalışırsın. Ece’nin yanında durursan yalnızca durursun, bu da az şey değil.',
      choices: [
        { t: 'Mert’in camına eğil: “Parola?”', to: 'g1b', set: 'mert_parola', guven: { ece: +1 }, toast: 'Mert gülmemek için dudağını ısırdı.' },
        { t: 'Ece’nin annesinin camına git: “Gitmeden önce Ece’yle bir kere daha konuşun.”', to: 'g1b', set: 'ece_anne_konus', guven: { ece: +1, anne: +1 } },
        { t: 'Hiçbir şey yapma. Ece’nin yanına geç, omzunu omzuna değdir.', to: 'g1b', set: 'ece_yaninda', varsayilan: true, guven: { ece: +1 } }] },

    g1b: { set: 'sokak', mood: 'safak', on: ['ece'], lines: [
      [N, 'Camın önüne eğilip “Parola?” diyorsun. Mert bir an düşünüyor, sonra iki eliyle cama vuruyor: tık tık, tıııık. İki kısa, bir uzun. Sonra bunu yaptığına kendisi de inanamıyormuş gibi gülüyor.', 'mert_parola'],
      [N, 'Mert cebinden kalesinin kapısını, terliğin tekini çıkarıp sana uzatıyor. “Kale sende kalsın. Ablam içine girsin diye. Ben dönünce geri alırım.”', 'mert_parola'],
      [N, 'Terliği alıyorsun. Mavi, çocuk numarası, tabanında bir kale çizimi var. Ece arkanda gülmeyle ağlama arasında, ikisinin de yarısı olan bir ses çıkarıyor.', 'mert_parola'],
      [N, 'Ece’nin annesinin camına eğiliyorsun. Kadın termosun kapağını bırakıp önce sana, sonra Ece’ye bakıyor. Bir şey anlıyor, kapıyı açıp iniyor.', 'ece_anne_konus'],
      [N, 'Ece’yle annesi kaldırımda, arabanın yanında birbirine sarılıyor. Konuşmuyorlar. Sarılmanın içinde bir şeyler söyleniyor ama sen duymuyorsun ve duymaman gerekiyor.', 'ece_anne_konus'],
      [N, 'Ece annesinin kulağına bir şey fısıldıyor ve kadın gözlerini kapatıyor. Sonra Ece’nin saçını düzeltip atkısını burnundan indiriyor: “Yüzünü göreyim.”', 'ece_anne_konus'],
      [N, 'Ece’nin yanına geçiyorsun ve omzun omzuna değiyor. Ece kıpırdamıyor ama ağırlığının bir kısmını sana veriyor. Bir kısmını, yeterince.', 'ece_yaninda'],
      [N, 'Araba kalkıyor. Ne lastiği patlıyor, ne motoru stop ediyor, ne yola bir kedi çıkıyor. Hiçbir şey ertelenmiyor, çünkü annesinin taşınması, kelimesi kelimesine, erteleme konusu değil.', 'ece_yaninda'],
      [N, 'Araba yokuşun dibini dönüp kayboluyor. Mert son ana kadar camdan el sallıyor, Ece de sallıyor. Babası sallamıyor, elleri ceplerinde, yumruk.'],
      [N, 'Ece’nin babası tek kelime etmeden apartmana giriyor ve kapı arkasından ağır ağır kapanıyor. Ece kaldırımda, sen yanında. Kedi kepengin önünden kalkıp gidiyor, gösteri bitti.'],
      ['ece', 'Okula gidelim. Gitmezsem eve girerim. Eve girersem babamla aynı odada otururuz ve ikimiz de duvara bakarız. Bunu dün akşam denedik. İyi bir aktivite değil.'],
      [N, 'Yokuşu birlikte çıkıyorsunuz ve simitçi para istemeden iki simit uzatıyor. Ece birini ikiye bölüyor ve büyük yarısını sana uzatırken eli bir an duruyor, sonra uzatıyor.']],
      next: 'g2' },

    g2: { set: 'okul', bolum: 'Salı · Arka merdiven', on: ['kaan'], lines: [
      [N, 'Spor salonunun yanındaki, kimsenin kullanmadığı arka merdiven. Camı kırık, bantlı. Kaan’ın mesajı ekranda: “Arka merdiven. Öğle. Yalnız. Lütfen.”'],
      [N, 'Kaan merdivenin ortasında, dizleri göğsünde, kucağında kapalı defteriyle oturuyor. Seni görünce kalkmıyor, bir basamak yukarı kayıp yanında yer açıyor.'],
      [N, 'Dün gece iskelede beklerim demiştin ve Kaan bunu bugün de hatırlıyor. İlk iş “Beklemene gerek kalmadı. Ben beklemekten yoruldum. Kendimi beklemekten” diyor.', 'kaan_bekle'],
      [N, 'Dün gece iskelede teklifi sorup yarısını almıştın. Kaan bugün öbür yarısını getirmiş. Yüzünden belli, bir taşı taşır gibi.', 'kaan_zorla'],
      [N, 'Dün gece alnını alnına dayamıştın. Kaan bugün sana bakmıyor, çünkü bakarsa anlatamayacağını biliyor. Merdivenin kırık camına bakıyor.', 'alin_alina'],
      [N, 'Dün gece deniz kenarında yürümüş, martıya simit atmıştın. Kaan bugün cebinden bir parça bayat simit çıkarıp avucunda ufalıyor. Konuşmaya başlamak için elleriyle bir şey yapması gerekiyor.', 'kaanla_yuru'],
      ['kaan', 'Anlatacağım. Hepsini. Sonra sen ne dersen. Konuşma, lütfen. Konuşursan duraklarım. Duraklarsam bir daha başlayamam.'],
      ['kaan', 'Geçen kış Lâl Hanım bizim kapıyı çaldı. Babaanneme bir şey yapılabileceğini söyledi. Gümüş bir çizgiyi silebilir dedi. Ama gümüşün bir şeye ihtiyacı varmış. Bakır cezveye. Saniye’nin torununa geçecek olan.'],
      ['kaan', 'Senin adını, doğum gününü o verdi bana. Taşın, dedi. Yanına yerleş. Cezveyi al ya da ödünç iste ya da… bir yolunu bul. Ben de taşındım. İlk gün adını Ece’ye sordum, bildiğim halde. Duymak istedim.'],
      [N, 'Kaan bileğini, bağcığın ya da boncuğun olmadığı yeri saat yönünün tersine ovuşturuyor. Utandığı zamanki gibi.'],
      ['kaan', 'Okul yolunda vitrinlere bakıyordum ya. Yansımalara. Fark etmişsindir. Lâl Hanım’ın arabasını arıyordum. Siyah, uzun burunlu. Her köşede bekliyor sanıyordum. Bir kere bile görmedim. Ama hep aradım.'],
      ['kaan', 'Defterimin ilk sayfası. Kelimesi kelimesine ne demek. Onu da Lâl Hanım’ın bir cümlesinden yazdım. Bakır kelimesi kelimesine yapar, dedi. Ben de anlamak istedim. Anlayınca da korktum.'],
      ['kaan', 'Sonra seni gördüm. Simitçinin camında saçını düzeltiyordun. İlk gün. Bunu sana söyledim. O kısmı yalan değildi. Hiçbir kısmı yalan değildi aslında. Sadece eksikti.'],
      [N, 'Kaan bileğindeki boş ipi saat yönünde çeviriyor.'],
      ['kaan', 'Gerisi şu. Provada. Kabindeydim. Telefonuma bir mesaj geldi. Lâl Hanım’dan. Tek satır: Işıkları yarım saniye söndür. Söndürdüm. Yarım saniye. Aşağıda Defne senin çantana uzandı.'],
      [N, 'Provanın o anı kafanda yerine oturuyor. Işıklar yarım saniye sönüp yanmıştı ve aşağıda kim vardı diye sormuştun kendine. Cevap kabindeymiş. Senin yanında, merdivenin başında.', 'kabin'],
      [N, 'Provanın o anı kafanda yerine oturuyor. Işıklar yarım saniye sönüp yanmıştı ve herkes bir sigorta sandı, sen de. Sigortanın adı Kaan’mış.', '!kabin'],
      ['kaan', 'Defne’nin ne yapacağını bilmiyordum. Yemin ederim. Lâl Hanım’ın cezveyi Defne’den alacağını sanıyordum. Defne bir dilek tuttu. Gösteri oldu. Sonra ben… Sonra her şey değişti.'],
      [N, 'Gösteride ışıkları birlikte kesmiştiniz, sigorta panosunun önünde. Kaan’ın eli şalterin üstünde senin elinin üstündeydi. Yarım saniyeyi geri almak ister gibi bütün salonu söndürmüştü.', 'isik_kesti'],
      ['kaan', 'Gösteri gecesi Nurhan Hoca bana döküm uzattı. İçmedim. Unutmak istemedim. Seni. Bunu da söyledim. Şimdi bitti. Hepsi bu. Şimdi sen konuş. Ne dersen.']],
      ipucu: 'Kaan sana bütün kartlarını açtı. Affedersen bir kapı açılır, kızarsan bir kapı kapanır ama yarın yine çalınabilir. Nedenini sorarsan ona kendi cevabını buldurursun.',
      choices: [
        { t: 'Elini dizine koy: “Biliyorum. Bir de anlattın. Bu yeter.”', to: 'g2b', set: 'kaani_affet', guven: { kaan: +1 }, toast: 'Kaan’ın omuzları indi.' },
        { t: 'Kalk: “Bütün bu hafta yalan bir hikâyenin içinde mi yaşadım?”', to: 'g2b', set: 'kaana_kiz', guven: { kaan: -1, defne: +1 } },
        { t: 'Kıpırdama, sor: “Neden şimdi? Neden bugün anlattın?”', to: 'g2b', set: 'kaana_neden', guven: { kaan: +1, anne: +1 } }] },

    g2b: { set: 'okul', on: ['kaan'], lines: [
      [N, 'Elini dizine koyuyorsun. Kaan elinin üstüne uzun uzun bakıyor. Yüzünde bir şey kırılıp yeniden yapışıyor, bantla yapıştırılmış merdiven camı gibi. Çatlak duruyor ama tutuyor.', 'kaani_affet'],
      ['kaan', 'Bu kadar kolay olmamalı. Bilmiyorum. Bağırsan daha iyi olurdu belki. Bağırmadın. Şimdi neyle başa çıkacağımı bilmiyorum.', 'kaani_affet'],
      [N, 'Ayağa kalkıyorsun ve sesin merdivenin boşluğunda yukarı çıkıp çatı kapısına çarparak geri geliyor. Kaan başını kaldırmıyor. Hak ettiğini bilen biri gibi oturuyor.', 'kaana_kiz'],
      ['kaan', 'Hayır. Yani evet. İlk üç gün evet. Sonra değil. Ama ilk üç günü geri alamam. Fincan bile alamaz. Ters çevirsen de bedel kalır. Bunu senden öğrendim.', 'kaana_kiz'],
      [N, 'Kaan bir süre gerçekten düşünüyor. Dudakları kıpırdıyor, cevabı içinden bir kez söyleyip beğenmiyor, yeniden kuruyor.', 'kaana_neden'],
      ['kaan', 'Çünkü dün gece babaannem radyoyu açtı ve yüksek yerde ağladı. Çünkü Lâl Hanım dün bana bir mesaj daha attı: Yedinci gece cezve bende olacak, sen de işini bitirmiş olacaksın. Bitirmek istemiyorum.', 'kaana_neden'],
      ['kaan', 'Bir de çünkü… sen bana hiç yalan söylemedin. Hayır diyemezken bile. Olmaz dedin, düşüneceğim dedin, bekle dedin. Hiç yalan söylemedin. Bunu fark edince utandım.', 'kaana_neden'],
      [N, 'Merdivenin kırık camından bahçenin sesleri geliyor, top, bağırış, düdük, hepsi çok uzak. Burada yalnızca ikiniz varsınız ve bir bant parçası rüzgârda pırpır ediyor.'],
      [N, 'Kaan defterinden bir sayfa yırtıp sana uzatıyor: Lâl Hanım’ın mesajlarının kendi el yazısıyla, tarihleriyle kopyalanmış bir listesi. Hepsi orada. Gösterinin gecesi, provanın gecesi, bu sabah.'],
      ['kaan', 'Al. Belki işine yarar. Ocak’ta bir şey kanıtlamak gerekirse. Ya da yakarsın. İkisi de olur. Ben yazdım, sen karar ver. Bu hafta hep böyle oldu zaten.'],
      [N, 'Kâğıdı alıyorsun. Son satır bu sabahın tarihini taşıyor ve Lâl Hanım’ın bu sabahki mesajı yazıyor: “Kelimeye kelime, çocuk. Unutma. Herkesin bir fiyatı var. Seninki ne?”'],
      [N, 'Kaan’ın yüzü yakın ve öğle zili çalmak üzere. Bir şey yapman ya da yapmaman gerekiyor. Kaan bekliyor, ama bu sefer beklemeye razı biri gibi değil, beklemeyi seçmiş biri gibi.']],
      ipucu: 'Bu merdivende bir şey başlayabilir ya da bir anlaşma imzalanabilir. Yürüyüp gidersen Kaan’a düşünme zamanı bırakırsın, ama ikinize de.',
      choices: [
        { t: 'Eğil, yanağına küçük, kısa bir öpücük kondur', to: 'g2c', set: 'yanak', adim: 't6_yan.kaan', guven: { kaan: +1 }, toast: 'Kaan’ın kulakları yandı.' },
        { t: 'Elini uzat: “Ortak mıyız? Lâl’e karşı. Bundan sonra her mesajı bana göstereceksin.”', to: 'g2c', set: 'el_sik', adim: 't6_yan.kaan', guven: { kaan: +1, anne: +1 } },
        { t: 'Kâğıdı katla, cebine koy, merdivenden in. Arkana bakma.', to: 'g2c', set: 'yuru_git', adim: 't6_yan.kaan', guven: { kaan: -1 } }] },

    g2c: { set: 'okul', bolum: 'Okul çıkışı · Kapı', on: ['ece', 'arda', 'kaan?!yuru_git'], lines: [
      [N, 'Eğiliyorsun. Yanağı sıcak, nane şekeri kokuyor. Bir saniye. Tam o an zil çalıyor, bütün okul bağırıyor, sanki hepsi gördü. Kaan kıpırdamıyor. Arkandan: “Bekle. Hayır, gitme. Yani git. Ama bekle.” Dil bilgisi duygularına yetişemiyor.', 'yanak'],
      [N, 'Kaan elini iki yetişkin gibi sıkı ve uzun uzun sıkıyor, sonra bırakmıyor. El sıkışma bir el tutmaya dönüşüyor. İkiniz de fark ediyorsunuz ve ikiniz de bir şey demiyorsunuz.', 'el_sik'],
      [N, 'Merdivenden iniyorsun ve arkana bakmıyorsun. Üçüncü basamakta Kaan’ın çok alçak sesi geliyor: “Haklısın.” Haklı olmak istemiyordun.', 'yuru_git'],
      [N, 'Tarih hocası bir savaşın neden ertelendiğini anlatıyor. Ece sıranın altından sana bakıyor, ikiniz de dudağınızı ısırıyorsunuz. Bu hafta ertelenen her şey acı bir şaka.'],
      [N, 'Okul çıkışı kapı kalabalık. Ortada bir bisiklete yaslanmış biri: kızıl kahverengi önlük, sıvalı kollar. Arda, elinde bir termos ve iki karton bardak.'],
      [N, 'Öğrenciler Köpük’ün çocuğuna bakıyor. Herkes onu tanıyor, herkes bir kez orada bir şey içmiş, bir kez orada bir şey anlatmış. Arda kimseye bakmıyor, kapıdan çıkan Ece’ye bakıyor.'],
      ['arda', 'Kahve değil, ıhlamur. Büyüsüz. Annen gitti, duydum. Bütün çarşı duydu. Çarşı her şeyi duyar. Ihlamur iyi gelir. Babaannem öyle derdi. Her şeye ıhlamur.'],
      [N, 'Ece termostan uzatılan bardağı alıp Arda’ya bakıyor. Bir şey söyleyecekken söylemiyor ve ıhlamuru içiyor, ağzı yanıyor, gülüyor. Arda da gülüyor ve sen ikisinin bir adım gerisinde duruyorsun.'],
      [N, 'Ece’nin gülüşü bir an sana tanıdık geliyor. Kulisteki karton ayın önündeki gülüş değil, daha yeni, henüz adı konmamış bir şey.', 'ece_arda'],
      [N, 'Arda ikinci bardağı sana uzatıp göz kırpıyor: “Perşembe. Unutmadım.” Ece bardağının üstünden ikinize bakıp bir şey anlamaya çalışıyor. Anlamak istemiyor.', 'arda_randevu'],
      [N, 'Kaan merdivenden inip Arda’yı, termosu görünce bir an duruyor, sonra yanınıza geliyor. Arda ona da bardak uzatıyor. İkisi aynı anda bir yudum alıp aynı yüzü yapıyor: çok sıcak.', '!yuru_git'],
      [N, 'Kaan merdivenlerden inip sizi görünce yolunu değiştiriyor ve öbür kapıdan çıkıyor. Arda bunu görüp sana bakıyor. Bir şey sormuyor, bardağının kapağını kapatıyor.', 'yuru_git'],
      ['arda', 'Toplantı. Köpük’te. Şimdi. Annem dükkânı kapattı. Herkes gelsin. Defne de geliyor, ona da söyledim. Sahil yolunda kaldırım çalışması var, arkadan dolaşın.'],
      [N, 'Arda bisikletini sürüyerek yürüyor, Ece yanında, sen arkalarında. Ece bir ara dönüp kaşlarını kaldırarak ne oluyor diye soruyor. Omuz silkiyorsun, o da omuz silkiyor. İkiniz de biliyorsunuz.']],
      next: 'g3' },

    g3: { set: 'kafe', bolum: 'Köpük', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Köpük’te iki masa birleştirilmiş, etrafında altı sandalye. Ortada kurabiye ve bir demlik çay. Kahve yok. “Bugün kahve yok” diyor Arda. “Bugün herkes ayık.”'],
      [N, 'Masada Ece, Defne, Arda ve sen varsınız. Kaan kapıda. Defne’yi görünce duruyor, Defne de onu görüyor. Kuzenler, babaları kardeş. Aralarında bir cam kadar ince bir şey var ve bugün çatlak.'],
      [N, 'Kaan sana anlattıklarını Defne’ye de anlatmış olmalı, ya da Defne bir şekilde öğrenmiş. Defne sandalyesinden kalkmadan, program okur gibi düz bir sesle konuşuyor.'],
      ['defne', 'Işıklar. Yarım saniye. Bu kişi… ben… sigorta sanmıştım. Kabinde sen vardın. Biliyordum aslında. Bilmek istemedim. Bana not yollayan kadının kim olduğunu da bilmek istemedim.'],
      ['defne', 'Not şuydu: Fincanının ikizi bakırdan doluyor. Bir kere dile; baksın sana. İmza yoktu. Gümüş mürekkep vardı. Bu kişi o mürekkebi o gün tanımadı. Dün gazinoda tanıdı.'],
      [N, 'Defne’yi Ocak’ta göstermiştin ve Defne bunu hatırlıyor. Sana bakmıyor ama sana konuşuyor, herkesin önünde dürüst olmanın bedelini sana da ödetmek ister gibi.', 'defneyi_gosterdi'],
      [N, 'Defne’yi Ocak’ta korumuştun ve Defne bugün masada sana en yakın sandalyeyi seçmiş.', 'defneyi_korudu'],
      [N, 'Ocak’ta suçu üstlenmiştin ve Defne bugün ilk iş, tek kelime etmeden senin çayını koyuyor. Defne’nin teşekkürü bu.', 'suc_bende'],
      [N, 'Dün Arda’ya Ece’yi göstermiştin. Bugün masada Arda Ece’nin karşısında oturuyor ve kurabiye tabağını hep onun tarafına itiyor. Ece fark etmiyor, ya da fark etmemiş gibi yapıyor. Ece bu konuda ustadır.', 'ece_arda'],
      [N, 'Perşembe akşamı için Arda’ya evet demiştin. Arda bugün sana bakarken gülüşü yana kayıyor, sonra kapıdaki Kaan’a, sonra yine sana. Hesap yapan bir gülüş bu.', 'arda_randevu'],
      [N, 'Kaan kapıdan girip masadaki boş sandalyeye oturuyor. Altı sandalye, beş kişi. Boş sandalye kimin? Kimse sormuyor, herkes biliyor: Mert’in, ya da Nermin Hanım’ın, ya da bir başkasının.'],
      ['arda', 'Toplantı. Gizli. Annem dükkânı kapattı, kapıya “Tadilat” yazdı. Tadilat bizde yılda bir olur, o da hiç olmaz. Yani bugün önemli bir gün. Başlayalım.'],
      ['arda', 'Durum şu. Dört gün var. Cumartesi gecesi bakır cezve Ocak’a teslim edilecek ya da sen borcunu kapatacaksın. Borç ne, kimse bilmiyor. Lâl Hanım biliyor. O söylemiyor.'],
      ['ece', 'Bir de pirinç. Benim. Annem gitti. Babam duvara bakıyor. Yeter diyemiyorum. Ya da demek istemiyorum. Hangisi olduğunu bilmiyorum. Bu da gündeme eklensin.'],
      [N, 'Masanın etrafındaki yüzler sana dönüyor, Ocak’ın yarım dairesi gibi. Ama bu sefer bakışlar seni yargılamıyor. Senden bir şey bekliyorlar.']],
      ipucu: 'Masanın başı boş. Oturursan herkes sana bakar ve sen herkese karşı sorumlu olursun. Defne’ye bırakırsan bir program çıkar. Herkesi eşit tutarsan karar yavaş ama ortak olur.',
      choices: [
        { t: 'Masanın başına geç: “Cezve benim. Plan da benim olsun. Ama hepinize ihtiyacım var.”', to: 'g3b', set: 'ekip_sen', guven: { ece: +1, kaan: +1 } },
        { t: 'Defne’ye dön: “Sen her şeyi kronometreyle tutarsın. Programı sen yap.”', to: 'g3b', set: 'ekip_defne', guven: { defne: +1 }, toast: 'Defne kronometresini masaya koydu.' },
        { t: 'Ortaya bir kâğıt koy: “Herkes bir şey yazsın. Bildiğini, korktuğunu, istediğini.”', to: 'g3b', set: 'ekip_hep', guven: { arda: +1, defne: +1 } }] },

    g3b: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Masanın başına geçiyorsun. Sandalye öbürlerinden biraz daha yüksek, babaanne usulü, ve oturunca herkes biraz aşağıda kalıyor. Bunu sevmiyorsun, ama oturuyorsun.', 'ekip_sen'],
      [N, 'Defne kronometresini cebine koyuyor, Ece’ye bakarak. Cumartesi sahnenin kenarında o duracak, söz vermişti.', 'g5_defne_ece'],
      [N, 'Defne sana bakıp başını sallıyor. Cumartesi sahnenin kenarında sen duracaksın; o arkada sayacak.', 'g5_defne_ben'],
      [N, 'Defne “tek başına” kelimesini bir kâğıda yazıp üstünü çiziyor. Sana göstermeden.', 'g5_defne_sus'],
      [N, 'Ece masanın altından ayağını ayağına değdiriyor, Kaan defterinde boş bir sayfa çeviriyor, Arda kalemini kulağının arkasından alıyor. Defne kronometreyi kurmuyor, bekliyor.', 'ekip_sen'],
      [N, 'Defne kronometresini masaya koyup bir düğmeye basıyor ve sayılar akmaya başlıyor. Defne’nin yüzü bu hafta ilk kez rahatlıyor. Bir program, saat, kural, onun dili.', 'ekip_defne'],
      ['defne', 'Çarşamba: defter. Nurhan Hoca’nın 1974 sayfası. Perşembe: ne bulursak. Cuma: Hoca’nın sınavı, gerçek, büyüsüz, bunu unutmayın. Cumartesi: Ocak. Bu kişi… ben… her şeyi yazarım.', 'ekip_defne'],
      [N, 'Ortaya bir kâğıt koyuyorsun ve önce kimse yazmıyor. Sonra Ece kalemi alıp bir şey yazıyor, kâğıdı katlayıp Arda’ya veriyor. Arda yazıp katlıyor, sonra Kaan, sonra Defne, en son sen.', 'ekip_hep'],
      [N, 'Kâğıdı açıyorsunuz. Ece: Korkuyorum. Arda: Ben de. Kaan bir isim yazıp karalamış ve karalamanın altında bir O harfi seçiliyor. Defne: Babaannemin bana bakmasını istiyorum. Hâlâ.', 'ekip_hep'],
      [N, 'Kâğıtta senin satırın boş. Kalemi tutuyorsun. Ne yazacağını biliyorsun ama yazarsan gider, söylersen olur. Yazmıyorsun ve kimse sormuyor.', 'ekip_hep'],
      [N, 'Plan şuna dönüşüyor: Lâl Hanım’ın ne istediğini, borcu ve 1974’te ne olduğunu bulmak. Nurhan Hoca’nın defteri bunun ilk kapısı.'],
      ['arda', 'Bir şey daha. Babaannem derdi ki gümüş hiçbir şeyi bedava toplamaz. Elli yıldır kelime biriktiren biri, bir kelime arıyordur. Kendi kelimesini. Herkes kendi kelimesini arar.'],
      [N, 'Üç kızlı fotoğrafı düşünüyorsun. Kenarda yarısı kesik kız ve arkasında üstü çizilip silinmeye çalışılmış bir L harfi. Lâl Hanım kendi adını hiç söylemez.', 'uc_kiz_foto'],
      [N, 'Defne’nin dolabındaki fotoğrafı hatırlıyorsun. Üç kız, biri yarım. Kendi gözünle görmedin ama Defne’nin anlatırken çıkan sesi hâlâ kulağında.', '!uc_kiz_foto'],
      [N, 'Pazar gecesinden beri kesende iki fincan taşıyorsun. Toplantı bitince Defne’ninkini ona uzatıyorsun. “Cumartesiye kadar demiştin. Daha salı.” Ama iki eliyle alıyor.', '!fincan_defneye'],
      [N, 'Toplantı bitiyor. Ece son kurabiyeyi ikiye bölüyor, büyüğünü kime vereceğini bir an bilemiyor. Sonra Arda’ya uzatıyor. Kendisi de şaşırıyor.']],
      next: 'g6sira' },

    // Mini oyun (sıra, iş adımları): plandan önce Arda herkese orta kahve pişirtiyor.
    g6sira: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      ['arda', 'Plan bitti, kahve başlıyor. Bugün herkes orta içecek. Sen pişir, ben söylerim.'],
      ['kaan', 'Ben sade içerim.'],
      ['arda', 'Bugün orta. Sade isteyene nane şekeri.'],
      ['ece', 'Şeker ne zaman giriyor? Ben hep sonradan atarım.'],
      ['arda', 'Şeker kahveyle beraber girer, sonradan değil. Ama sudan önce hiçbir şey girmez. Su soğuk olacak.'],
      ['defne', 'Karıştırmak kaç saniye?'],
      ['arda', 'Köpürmeden önce bir kere. Sonra asla. Kısık ateş.'],
      ['kaan', 'Köpük ne olacak?'],
      ['arda', 'Ateşten alınca köpüğü fincanlara paylaştırırsın, sonra bir kere daha ateşe. Köpüksüz kahve, sözsüz şarkı.'],
      ['ece', 'Bu cümleyi tahtaya yaz Arda.'],
      [N, 'Arda kalemini kulağının arkasından alıyor ama tahtaya değil, sana uzatıyor. Cezve senin elinde.']],
      ipucu: 'Önce soğuk su, sonra kahveyle şeker birlikte, sonra karıştır, sonra kısık ateşte köpür, köpüğü paylaştır, en son bir kere daha ateş.',
      oyun: { tur: 'sira', soru: 'Dört orta kahveyi sırayla pişir.', hata: 3,
        kartlar: ['Cezveye soğuk su koy', 'Kahveyle şekeri birlikte ekle', 'Bir kere karıştır', 'Kısık ateşte köpürt', 'Köpüğü fincanlara paylaştır', 'Bir kere daha ateşe koy'],
        sonucMetni: { dogru: 'Dört fincan, dördünde köpük. Arda bir fincanı ışığa tutuyor. “Bunu bakır öğretmiş” diyor.', yanlis: 'Köpük cezvede kalıyor. Arda “Köpüksüz kahve, sözsüz şarkı” diyor ve yine de içiyor.' } },
      choices: [
        { t: 'Orta kahveyi doğru pişirdin.', to: 'g3c', sonuc: 'dogru', set: 'g6_kahve_dogru', adim: 't6_sayfa.kahve' },
        { t: 'Köpük kaçtı.', to: 'g3c', set: 'g6_kahve_karisik' }] },

    g3c: { set: 'kafe', bolum: 'Köpük’ün önü', on: ['defne', 'kaan'], lines: [
      [N, 'Köpük’ün önüne akşam serinliği denizden geliyor. Kaldırım çalışmasının bariyerleri sokak lambasının altında kırmızı beyaz parlıyor. Arda kapıyı kilitliyor ve “Tadilat” yazısı camda sallanıyor.'],
      [N, 'Defne kaldırımda, Kaan iki adım ötesinde duruyor ve aralarında bir bariyer var. Kimse oraya koymadı ama tam aralarında, bir sınır taşı gibi duruyor. Belediye bile bu kuzenlerin arasını biliyor.'],
      ['defne', 'Bir kere sorsaydın. Bu kişiye. Bana. Bir kere. Kuzeniz. Aynı bahçede büyüdük, her yaz. Bana bir kere sorsaydın, Defne, bu not kimden diye.'],
      ['kaan', 'Sorsaydım ne derdin? Babaannem bakmıyor diye dilek tutacağım mı derdin? Demezdin. Ben de sormadım. İkimiz de bir şey sormadık. Bizim aile böyle.'],
      [N, 'Defne’nin çenesi titriyor. Kurdelesiz saçı rüzgârda yüzüne geliyor, itmiyor. Kaan bileğini saat yönünün tersine ovuşturuyor.'],
      ['defne', 'Babaannem bugün bana baktı. Mutfakta. Bir kere. Bunu sana söylemeyecektim. Şimdi söyledim. Gördün mü, bu kişi… ben… her şeyi sonunda söylüyorum. Sen söylemiyorsun.'],
      [N, 'Kaan bir şey diyecek ama diyemiyor. Bariyerin kırmızı beyaz çizgileri ikisinin yüzüne bir yanıp bir sönerek vuruyor. İki kuzen, iki torun, bir yeşil kapının iki yanı.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): iki kuzenin arasına ne koyuyorsun? Kaan’ın boş bileği her yolda orada.
    g6kanit: { set: 'kafe', on: ['defne', 'kaan'], lines: [
      [N, 'Bariyer ikisinin arasında. İkisi de sana bakmıyor ama ikisi de senin bir şey yapmanı bekliyor.']],
      ipucu: 'Bir babaanne bugün bir kere baktı. Kaan’ın bileğindeki boncuk pazartesiden beri nerede?',
      oyun: { tur: 'kanit', soru: 'İki kuzenin arasına ne koyuyorsun?', esyalar: [
        { id: 'bilek', ad: 'Kaan’ın boş bileği', t: 'Kahverengi ip yok, mavi boncuk yok. Pazartesi babaannesine verdi.', sonuc: 'dogru', tepki: 'Kaan’ın bileğini tutup Defne’ye çeviriyorsun. Kaan “Boncuğu ona verdim” diyor. “Pazartesi.” Defne bileğe bakıyor. Babaannesi bugün baktı.' },
        { id: 'foto', delil: 'uc_kiz', sonuc: 'dogru', tepki: 'Fotoğrafı bariyerin üstüne koyuyorsun. Üç kız, biri yarım. İki kuzen aynı anda eğilip bakıyor. Aynı anda.' },
        { id: 'kronometre', ad: 'Defne’nin kronometresi', t: 'Hâlâ sayıyor. Bu hafta hiç durmadı.', sonuc: 'yanlis', tepki: 'Kronometreyi uzatıyorsun. Defne elinden kapıyor. “Bunu sayma” diyor. “Bunu ben bile saymıyorum.”' },
        { id: 'zil', ad: 'Arda’nın bisiklet zili', t: 'Bisikletin gidonunda, paslı, sesi hâlâ gür.', sonuc: 'komik', tepki: 'Zili çalıyorsun. İki kuzen aynı anda irkilip sana bakıyor. Arda bisikletini senden uzağa çekiyor.' }],
        sonucMetni: { dogru: 'Bariyer hâlâ orada ama ikisi de ona yaslanmıyor artık.', yanlis: 'Defne bir adım geri çekiliyor. Bariyer biraz daha uzun görünüyor.', komik: 'İkisi de aynı anda “Ne yapıyorsun?” diyor. İlk kez bir şeyi aynı anda söylüyorlar.' } },
      choices: [
        { t: 'İki kuzen aynı şeye baktı.', to: 'g3k', sonuc: 'dogru', set: 'g6_kuzen_bag', adim: 't6_sayfa.kuzen' },
        { t: 'Bariyer yerinde kaldı.', to: 'g3k', set: 'g6_kuzen_uzak' }] },

    g3k: { set: 'kafe', on: ['defne', 'kaan'], lines: [
      [N, 'Ece arkanda, Arda’nın bisikletinin yanında sana bakıyor ve gözleriyle bir şey söylüyor: sen bir şey yap, ya da sen bir şey yapma. Ece’nin gözleri bu hafta iki şeyi aynı anda söylüyor.']],
      ipucu: 'İki kuzenin arasında bir bariyer var. Kaldırırsan ikisi de seni hatırlar. Defne’nin yanına geçersen Defne yalnız olmadığını bilir. Geri çekilirsen bu kavga onların olur.',
      choices: [
        { t: 'Bariyeri kenara çek: “Bundan sonra bu ailede herkes soracak. Başlayın.”', to: 'g4', set: 'kuzen_baris', guven: { defne: +1, kaan: +1 }, toast: 'Defne bir adım attı. Kaan da.' },
        { t: 'Defne’nin yanına geç, omzuna dokun', to: 'g4', set: 'defne_yaninda', guven: { defne: +1, kaan: -1 } },
        { t: 'Geri çekil. Ece’nin yanına git. Bu onların kavgası.', to: 'g4', set: 'kuzen_kendi', guven: { ece: +1 } }] },

    g4: { set: 'okul', bolum: 'Çarşamba · Boş sınıf', on: ['hoca'], lines: [
      [N, 'Bariyeri kenara çekiyorsun, demir gıcırdıyor. Defne bir adım atıyor, Kaan da. Arada artık bir şey yok. Kaan elini uzatıyor. Defne bir süre bakıp tutuyor, çocukken tuttuğu gibi, serçe parmağından.', 'kuzen_baris'],
      [N, 'Kaan ile Defne’yi bütün gün koridorda yan yana gördün. Bir kere Kaan’ın boş bileğine bakıp güldüler.', 'g6_kuzen_bag'],
      [N, 'Kaan ile Defne koridorda birbirini görünce yol değiştirdi. Bariyer okula kadar gelmiş.', 'g6_kuzen_uzak'],
      [N, 'Defne’nin yanına geçip omzuna dokunuyorsun. Defne irkiliyor ama omzunu çekmiyor. Kaan ikinize bakıp anlamış gibi başını sallıyor ve ellerini ceplerine sokarak sahil yoluna, yalnız yürüyor.', 'defne_yaninda'],
      [N, 'Geri çekilip Ece’nin yanına gidiyorsun ve Ece koluna giriyor. Arkanızda iki kuzen bir süre daha konuşuyor, sesleri rüzgârda dağılıyor. Dönüp baktığında ikisi de ayrı yönlere gitmiş.', 'kuzen_kendi'],
      [N, 'Ertesi gün çarşamba. Bütün gün Kaan’la Defne’yi koridorda bazen yan yana, bazen uzak görüyorsun. Bütün gün Ece’nin babasından mesaj gelmesini bekliyorsunuz, sen ve Ece. Gelmiyor.'],
      [N, 'Çarşamba okuldan sonra koridorlar boş. Temizlikçinin kovası köşede, paspasın izi yerde kurumuyor. Matematik sınıfının kapısı aralık.'],
      [N, 'Nurhan Hoca öğretmen masasında oturuyor. Önünde kapağında kabartma bir cezve olan kahverengi, kalın, köşeleri aşınmış defter, yanında bir termos ve tek bir fincan var: siyah, ağır, döküm.'],
      [N, 'Nurhan Hoca defteri sıraya bırakmıştı ve sen onu iki gün çantanda taşıyıp hiç açmadın. Bugün geri getiriyorsun ve Nurhan Hoca açmadığını yüzünden anlıyor: “Aferin. Sabır, cebirden zordur.”', 'hocadan_kac'],
      [N, 'Pazartesi Nurhan Hoca’ya şiirini sormuştun. Bugün masada bir yığın kartpostal var, aynı el yazısı, hepsi R. imzalı. Görmeni ister gibi masanın kenarına koymuş.', 'hoca_siir'],
      [N, 'Pazartesi cezveyi saklama teklifine belki demiştin ve Nurhan Hoca bunu unutmamış. Döküm fincanını sana doğru itmiyor ama fincan masanın senin tarafında duruyor.', 'hocaya_guven'],
      [N, 'Tahtada dünden kalma, yarısı silinmiş bir grafik: hiç ulaşmadan yaklaşan bir çizgi. Ucunda tebeşirle küçük bir soru işareti.'],
      ['hoca', 'Otur. Bu defter Ocak’ın. Döküm tutar. Herkes unutsun diye biri hatırlar. Bu sayfaları annem yazdı, ondan önce annesi. Ben otuz yıldır yazıyorum.'],
      [N, 'Defteri açıyor. Sayfalar sararmış, kenarları kahve lekeli. Her sayfada bir tarih, bir maden, bir ad, tırnak içinde bir cümle ve altında bir bedel var. Bazılarının yanında küçük bir çarpı işareti.'],
      [N, 'Nurhan Hoca sayfaları çeviriyor, 1952, 1961, 1968, ve bir yerde durup parmağını bir öğrencinin yanlışını gösterir gibi sayfanın üstüne koyuyor.'],
      [N, 'Bakır, Saniye, 1974. Tırnak içinde: Nermin hiç gitmesin. Altında: Bedel: özür. Gümüşe çöktü. Kenarda küçük, eğik bir el yazısıyla: Gösteri gecesi, kulis, saat yedi.'],
      [N, 'Ama sayfanın alt yarısı yok. Düzgün değil, aceleyle, tek bir çekişte yırtılmış. Yırtığın kenarında, kâğıdın liflerine işlemiş parlak bir leke var: gümüş mürekkep.'],
      ['hoca', 'O gece iki dilek tutuldu. Annem öyle derdi. İkincisinin kaydı vardı. Sonra bir sabah yoktu. Defter Ocak’tan Ocak’a dolaşır. Elli yıl önce bir Ocak toplantısında biri yırttı.'],
      [N, 'Sayfanın en kenarında, yırtığın hemen üstünde Nurhan Hoca’nın annesinin el yazısıyla neredeyse silinmiş bir not daha var. Eğilip okumaya çalışıyorsun.'],
      [N, 'Üçüncü kız kuliste ağladı. Fincanı yoktu. Cezvesi vardı.'],
      ['hoca', 'Bir de benim sayfam var. Bu defterde. 1984. Hiç okumadım. Okuyamam. Döküm, dileyenin kendi kaydını okumasına izin vermez; harfler gözümün önünde kayar. Ama sen okuyabilirsin.']],
      ipucu: 'Defterde üç kapı var: yırtık sayfa elli yıllık bir sırra, Saniye’nin kaydı anneannene, Nurhan Hoca’nın kaydı ona çıkar. Hangisine eğilirsen, öbürleri bir süre bekler.',
      choices: [
        { t: 'Yırtığın kenarındaki gümüş lekeye dokun, ışığa tut', to: 'g4b', set: 'yirtik_sayfa', adim: 't6_sayfa.defter', delil: 'ocak_defteri', guven: { anne: +1 } },
        { t: 'Anneannenin kaydını bir kere daha oku, kelime kelime', to: 'g4b', set: 'anne_kaydi', adim: 't6_sayfa.defter', guven: { anne: +1 } },
        { t: 'Hocanın sayfasını bul: “1984. Bakalım.”', to: 'g4b', set: 'hoca_kaydi', adim: 't6_sayfa.defter', guven: { anne: -1 } }] },

    g4b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Yırtığı pencereye tutuyorsun. Gümüş leke ışıkta parlıyor, bir harfin parçası gibi. Liflerin arasında bir şey daha: kahverengi, elli yıllık bir saç teli.', 'yirtik_sayfa'],
      [N, 'Kartın arkasındaki çizik kalbi ve şişelerin etiketlerini hatırlıyorsun. Aynı mürekkep. Elli yıl önce bu sayfayı yırtan el, bugün şişelere etiket yazan elle aynı mürekkebi kullanıyor.', 'yirtik_sayfa'],
      [N, 'Anneannenin kaydını okuyorsun: Nermin hiç gitmesin. Hiç. Bu kelimenin ağırlığını bir defterin sayfasında, mürekkeple görmek tuhaf. Elli yıllık bir bahçe, dört harf.', 'anne_kaydi'],
      [N, 'Ve bir şey görüyorsun: Bedel: özür. Gümüşe çöktü. Bu satır başka bir el yazısıyla, daha eğik, daha sivri harflerle, sonradan eklenmiş. Nurhan Hoca’nın annesinin yazısı değil.', 'anne_kaydi'],
      ['hoca', 'Doğru gördün. O satırı annem yazmadı. Annem derdi ki o gece bedel satırı boştu. Saniye’nin kelimesinin nereye gittiğini kimse bilmiyordu. Sonra bir sabah satır dolmuştu.', 'anne_kaydi'],
      [N, 'Sayfaları çevirip 1984’ü buluyorsun: Döküm, Nurhan. Tırnak içinde: Rıza’yı unutayım. Altında: Bedel: Rıza’ya dair her şey. Kenarda annesinin notu: Kızım ağladı. Ben de.', 'hoca_kaydi'],
      [N, 'Masadaki R. imzalı kartpostallara bakıyorsun. Her yıl, aynı şehirden. Nurhan Hoca sana bakıyor, okuduğunu biliyor ama ne okuduğunu bilmiyor. Bilmek istiyor mu?', 'hoca_kaydi'],
      [N, 'Nurhan Hoca defteri kapatmıyor. Termosu açıp döküm fincanına kahve koyuyor ve buhar yükseliyor. İçmiyor, fincanı ısınmak için iki elinin arasında tutuyor.'],
      [N, 'Nurhan Hoca 1974’ün Ocak toplantısının kaydını açıyor. Katılanlar: Bakır, Gümüş, Pirinç, Döküm, Cam. Toprak gelmemiş. Yedinci masanın yanında yine boşluk. Hep boşluk.'],
      [N, 'Gümüşün yanına bir ad yazılıp karalanmış ve karalamanın altında yalnızca ilk harf seçiliyor: L. Yanında bir not var: Yeni bekçi. On altı yaşında. Annesinin yerine.'],
      ['hoca', 'On altı yaşında bekçi olmuş. Annesi o yaz ölmüş. Gümüşü bir kıza bırakmış. Bir kızın elinde bütün şehrin kayıp kelimeleri. Annem o gün eve gelip ağlamış. Kime ağladığını söylememiş.'],
      ['hoca', 'Bu kahveyi bir saat sonra içeceğim. Bu konuşmayı unutmak için. Ocak’ın defterini okuyanın döküm içmesi kuraldır. Sen içmeyeceksin. Sen hatırlamalısın. Benim yerime.'],
      ['hoca', 'Bir şey soracağım. Benim kaydımda ne yazıyor? Bir saat sonra unutacağım. Ama bir saatliğine bilmek istiyorum. Kırk yıldır kime şiir yazdığımı. Bir saatliğine.'],
      [N, 'Nurhan Hoca’nın sesi ilk kez titriyor. Topuk sesleri gibi değil, kalemi kâğıda bastırmadan önceki o kısa an gibi.']],
      ipucu: 'Bir saatlik bir bilgi bir ömürlük bir yarayı açabilir ya da kapatabilir. Okursan ona bir saat verirsin. Okumazsan onu kendi unutuşunda korursun.',
      choices: [
        { t: 'Yüksek sesle oku: “Döküm. Nurhan. Rıza’yı unutayım.”', to: 'g5', set: 'hocaya_okudu', guven: { anne: +1 }, toast: 'Nurhan Hoca kartpostallara uzandı.' },
        { t: 'Defteri yavaşça kapat: “Bazı şeyleri bir saatliğine bilmek, hiç bilmemekten zor.”', to: 'g5', set: 'hocaya_okumadi', guven: { anne: +1, ece: +1 } }] },

    g5: { set: 'sokak', bolum: 'Akşamüstü · Yokuş', on: ['anne'], lines: [
      [N, 'Okuyorsun: Rıza’yı unutayım. Nurhan Hoca bir an hiçbir şey yapmıyor, sonra elini kartpostal yığınına uzatıp en üsttekini alıyor, çeviriyor. R. Okuyor, bir daha okuyor.', 'hocaya_okudu'],
      [N, 'Nurhan Hoca sessizce gülüyor. Yüzünün bütün çizgileri bir anda yer değiştiriyor. “Rıza. Bisikletle gelirdi. Zil çalmazdı, ıslık çalardı.” Bir saat. Bir saati var.', 'hocaya_okudu'],
      [N, 'Defteri kapatıyorsun. Nurhan Hoca bir süre kapağa bakıp başını sallıyor: “Haklısın. Ama yine de sormak istedim. Bir dahaki sefere sorduğumu unutacağım. Bu iyi.”', 'hocaya_okumadi'],
      [N, 'Çıkarken dönüp bakıyorsun. Nurhan Hoca döküm fincanını iki eliyle tutuyor, daha içmemiş, bahçeye bakıyor. Bir saati var. Bir saatlik bilgi, ya da bir saatlik merak.'],
      [N, 'Koridorda temizlikçi kadın paspasını sıkıyor. “Hoca yine kaldı. Her çarşamba. Tek başına. Bir fincan kahve. Sonra hiçbir şey hatırlamaz, kapıyı kilitlemeyi bile.”'],
      [N, 'Kadın paspası kovaya daldırıyor. “Ben kilitlerim. Otuz yıldır. Bir şey sormam. Sormadığım için beni severler.” Gülüyor. Senin de bu hafta sorulmamış çok şeyin var.'],
      [N, 'Okuldan çıktığında yokuş akşam güneşinde turuncu. Bakkal kepengi yarıya indirip önüne bir tabure çekmiş, çayını içiyor. Simitçi tezgâhını topluyor.'],
      [N, 'Ve yokuşun başında, anneannenin evinin önünde bir şey görüyorsun ve adımın yavaşlıyor: anneannen. Basamakta değil, kaldırımda.'],
      [N, 'Mor hırkası, terlik değil ayakkabıları, elinde bir çanta. Kaldırımın ucunda duruyor. Bir ayağı kaldırımda, öteki elli yıldır inmediği yokuşun ilk taşında.'],
      [N, 'Pazartesi gecesi ona her şeyi, Ocak’ı, yedi günü, borcu anlatmıştın ve anneannen o gece bir şey dememişti. Bugün diyor. Ayaklarıyla.', 'anneye_ocak'],
      [N, 'Pazartesi gecesi hallederim demiştin. Anneannen hallettiğini görmeyi beklememiş, kendi yapmaya karar vermiş. Kimseye sormadan, elli yıl önceki gibi.', 'anneyi_koru'],
      [N, 'Nermin Hanım’ın mavi yününü ona getirmiştin ve anneannen onu parmağına dolamış, mavi bir yüzük gibi. Bir eli duvarda, öbür elinde mavi yün.', 'nermine_ugra'],
      ['anne', 'Bakma öyle. Yaşlı bir kadın yokuştan iniyor. Haber değil bu. Fırına gidiyorum. Ekmek alacağım.'],
      [N, 'Fırın yokuşun ortasında. Elli yıldır karşı kaldırımdan, öbür sokaktan dolaşarak gittiği fırın. Bugün düz yokuştan inmek istiyor. Ekmek için, elbette ekmek için.'],
      [N, 'Anneannen bir adım atıyor ve taş sağlam. İkinci adımda elini duvardan çekiyor, üçüncü adımda durup nefes alıyor ve yokuşun sonuna, yeşil kapıya bakıyor.'],
      [N, 'Yeşil kapının arkasında, bahçenin içindeki hasır sandalyede bir gölge doğrulup ayağa kalkıyor. Bastonuna yaslanarak çizginin üstüne geliyor ve yokuşun başına bakıyor.'],
      [N, 'Bakkal çay bardağını tabağına koyuyor, simitçi tezgâhını toplamayı bırakıyor, karşı balkonda çamaşır toplayan bir kadın mandalı elinde unutuyor. Yokuş, kimse söylemeden, nefesini tutuyor.'],
      [N, 'Bu mahalle bu iki kadını bilir. Elli yıldır biri yokuşun başında, biri sonunda. Kimse nedenini sormadı, herkes kendi hikâyesini uydurdu: bir kavga, bir erkek, bir borç. Kimse bir fincan demedi.'],
      [N, 'İki kadın yokuşun iki ucunda. Aralarında on dört lamba, bir bakkal, bir fırın ve elli yıl var. Biri iniyor, biri bekliyor. Biri bir çizgi, biri bir basamak.']],
      ipucu: 'Anneannen yokuşun ilk taşında. Koluna girersen yolu kısaltırsın. Eve döndürürsen onu korursun. Yalnızca izlersen bu yürüyüşü ona bırakırsın.',
      choices: [
        { t: 'Koluna gir: “Fırın yolda, değil mi? Ben de ekmek alacaktım.”', to: 'g5b', set: 'anneyi_indir', adim: 't6_sayfa.anne', guven: { anne: +1 }, toast: 'Anneannen kolunu sıktı.' },
        { t: 'Önüne geç: “Anneanne, bugün değil. Hava soğuk. Eve dönelim.”', to: 'g5b', set: 'anneyi_cikar', adim: 't6_sayfa.anne', guven: { anne: -1 } },
        { t: 'Yaklaşma. Bakkalın taburesinin yanında dur, izle.', to: 'g5b', set: 'anneyi_izle', adim: 't6_sayfa.anne', guven: { anne: +1 } }] },

    g5b: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Koluna giriyorsun ve anneannen kolunu sıkıyor. Yokuşu birlikte iniyorsunuz, bir lamba, iki lamba. Bakkal çay bardağını tabağına koyup ne yapacağını bilmeden ayağa kalkıyor.', 'anneyi_indir'],
      [N, 'Fırının önünde duruyorsunuz. Anneannen ekmek almıyor, fırının camından yokuşun sonuna bakıyor. Nermin Hanım çizginin üstünde ve aralarında yedi lamba kaldı.', 'anneyi_indir'],
      ['anne', 'Bugünlük bu kadar. Bugünlük yarısı. Yarısı da bir şeydir. Elli yıldır sıfırdı.', 'anneyi_indir'],
      [N, 'Önüne geçiyorsun. Anneannen durup sana bakıyor ve gözlüğünü uzun uzun siliyor. Sonra ayağını yokuşun ilk taşından çekip kaldırıma geri koyuyor.', 'anneyi_cikar'],
      ['anne', 'Haklısın. Hava soğuk. Elli yıldır hava soğuk. Yarın belki ısınır.', 'anneyi_cikar'],
      [N, 'Yokuşun sonunda Nermin Hanım bir süre daha çizginin üstünde duruyor, sonra yavaş, çok yavaş hasır sandalyesine dönüyor.', 'anneyi_cikar'],
      [N, 'Bakkalın taburesinin yanında duruyorsun ve anneannen yalnız iniyor, her lambada bir kez durarak. Bakkal sana bir tabure daha çekiyor, oturmuyorsun. İkiniz de izliyorsunuz.', 'anneyi_izle'],
      [N, 'Anneannen fırına girip bir ekmek alarak çıkıyor. Ekmeği koltuğunun altına sıkıştırıp yokuşun sonuna, Nermin Hanım’a bakıyor. Ekmeğin ucunu koparıp ağzına atıyor, gülüyor gibi.', 'anneyi_izle'],
      ['anne', 'Gördün mü? Ekmek aldım. Elli yıldır ilk defa sıcak ekmek. Yolda yenmez derdi annem. Ben yedim. Kimseye söyleme.', 'anneyi_izle'],
      [N, 'Yokuşun sonunda Nermin Hanım çizgiden çekilmiyor. Bastonunu toprağa saplamış, gözü yokuşun ortasında, fırının önünde. Elli yıldır yaptığı gibi bekliyor. Ama bugün yüzü başka.'],
      [N, 'Yeşil kapının yanında, babaannesinin arkasında Kaan beliriyor ve elini onun omzuna koyuyor. Uzaktan bile görüyorsun: Nermin Hanım elini torununun elinin üstüne koyuyor. İki el, bir omuz, bir çizgi.'],
      [N, 'Eve dönüyorsunuz ve anneannen yokuşu çıkarken bir kez bile dönüp bakmıyor. Ama kapının önündeki basamakta durup ekmeğin ucundan bir parça daha koparıyor ve basamağa bırakıyor. Kuşlara, ya da birine.'],
      [N, 'Eve girince anneannen ayakkabılarını çıkarıyor. Elli yıldır en alt rafta parlayan ayakkabılar. Bugün tabanlarında yokuşun tozu var. Silmiyor. Ucu dışarı bakacak şekilde kapının dibine diziyor. Bir gün daha giyecek gibi.'],
      [N, 'Akşam yemeğinde annen anneannene bakıp “Anne, yanakların kızarmış” diyor. “Soğuk” diyor anneannen. Annen bir şey sormuyor, ama tabağına sıcak olanlardan iki dilim ekmek koyuyor.']],
      next: 'g6arda' },

    // Mini oyun (sohbet): gece Arda yazıyor.
    g6arda: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Gece odanda telefonun titriyor. Arda. Köpük’ü kapatmış olmalı; mesajında kahve yok, sadece kelime var.']],
      ipucu: 'Arda bir cezveden söz ediyor ama aslında bir yük soruyor. Ona ne dediğin, cumartesi kimin elinde neyin olacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'arda', soru: 'Arda yazıyor.', akis: [
        ['arda', 'ece bugün nakaratı bir kere çatlatmadan söyledi. kafede. kimse yokken'],
        ['arda', 'ben vardım ama. ben kimse sayılmam'],
        { secenek: [
          { t: 'Sayılırsın Arda.', y: 1, cevap: [['arda', 'sayılırım. tamam. bunu tahtaya yazmam ama']] },
          { t: 'Ece’ye söyledin mi?', y: 0, cevap: [['arda', 'söylemedim. pirinç bekletir, ben de bekliyorum']] },
          { t: 'Bunu bana neden anlatıyorsun?', y: -1, cevap: [['arda', 'çünkü başka kime anlatayım']] }] },
        ['arda', 'cumartesi ocak’ta pirinç cezveyi biri taşımalı. ailede kimse kalmadı. ben mi, sen mi, ece mi'],
        { secenek: [
          { t: 'Sen taşı. Senin ailen.', y: 1, sonuc: 'ben', cevap: [['arda', 'benim ailem. evet. ellerim titrerse tut']] },
          { t: 'Ben taşırım. Bakır pirinci taşır.', y: 0, sonuc: 'sen', cevap: [['arda', 'bakır pirinci taşır. bunu babaannem de derdi']] },
          { t: 'Ece taşısın. Dilek onun.', y: 0, sonuc: 'ece', cevap: [['arda', 'dilek onun. cezve de onun olsun bir gece']] }] }],
        sonucMetni: { ben: 'Arda bir cezve emojisi atıyor. Sonra bir el.', sen: 'Arda bir fincan emojisi atıyor. Orta.', ece: 'Arda bir mikrofon emojisi atıyor. Sonra siliyor, yerine nota koyuyor.' } },
      choices: [
        { t: 'Pirinç cezveyi Arda taşıyacak.', to: 'g6', sonuc: 'ben', set: 'g6_arda_ben', guven: { arda: +1 }, adim: 't6_yan.arda' },
        { t: 'Pirinç cezveyi sen taşıyacaksın.', to: 'g6', sonuc: 'sen', set: 'g6_arda_sen', adim: 't6_yan.arda' },
        { t: 'Pirinç cezveyi Ece taşıyacak.', to: 'g6', set: 'g6_arda_ece', adim: 't6_yan.arda' }] },

    g6: { set: 'oda', bolum: 'Gece · Oda', mood: 'sihir', on: ['anne'], lines: [
      [N, 'Ağzında hâlâ Köpük’teki orta kahvenin tadı. Doğru pişirmiştin; Arda fincanı ışığa tutup “bakır öğretmiş” demişti.', 'g6_kahve_dogru'],
      [N, 'Ağzında hâlâ köpüğü kaçmış kahvenin acısı. Arda yine de sonuna kadar içmişti.', 'g6_kahve_karisik'],
      [N, 'Gece odanda kese masanın üstünde, kurumuş telveli fincan yuvasında duruyor. Ya bir, ya iki. Bu hafta kaç fincan taşıdığını saymaktan yoruldun, fincan taşımacılığında uzmanlaştın.'],
      [N, 'Kesende bir fincan ve bir boş yuva var. Defne’nin fincanı, pazar akşamı kapıda avucuna koyduğundan beri Defne’de. İkiz kuralı kafanda: birine söylenen, ötekinin telvesinde görünür.', 'fincan_defneye'],
      [N, 'Kesende bir fincan ve bir boş yuva var. Defne’nin fincanı salıdan, Köpük’te uzattığından beri yine Defne’de. İkiz kuralı kafanda: birine söylenen, ötekinin telvesinde görünür.', '!fincan_defneye'],
      [N, 'Kapın aralanıyor ve anneannen elinde bir bardak ıhlamurla giriyor. Bardağı masaya, kesenin yanına bırakıyor. Kesenin ipine bakıyor ama dokunmuyor.'],
      ['anne', 'Fırına kadar indim bugün. Ya da yarısına. Ya da ekmeğe. Sen nasıl söylersen. Bacaklarım ağrıyor. Elli yıllık bir ağrı. Güzel bir ağrı.'],
      ['anne', 'Bir de şunu söyleyeyim. Cumartesi Ocak’a ben de geleceğim. Sen istesen de istemesen de. Bakırın eski sahibi olarak. Ocak beni hatırlar. Ben de onları.'],
      [N, 'Anneannen gidiyor, ama kapıyı kapatmadan bir an durup “Kaan’a kızma” diyor. Kimden duyduğunu sormuyorsun. Bu yokuşta herkes her şeyi duyuyor, radyolar bile.'],
      [N, 'Fincanı yuvasından çıkarıyorsun. Kurumuş, simsiyah telve. Ama ortasında bir damla kadar bir ıslaklık var. Kurumuş telvenin ortasında bir damla yeniden ıslanmış.'],
      [N, 'Islaklık kıpırdayıp bir harfin şeklini alıyor, sonra bir harf daha. Telvenin içinde kendi kendine eğik, titrek bir el yazısı beliriyor. Biri ikiz fincana şu an bir şey söylüyor.'],
      [N, 'Harfler bir fotoğrafın banyoda çıkması gibi yavaş yavaş beliriyor: Babaanne. Bana. Baktı. Bugün. Mutfakta. Bir kere.'],
      [N, 'Defne. Kendi fincanına fısıldıyor. Babaannesi bugün ona bir kez bakmış. Defne bunu birine söylemek istemiş, kimseye söyleyememiş ve fincanına söylemiş. Fincan da sana getirmiş.'],
      [N, 'Kafede Defne kâğıda babaannemin bana bakmasını istiyorum, hâlâ diye yazmıştı. Bugün olmuş, bir kez. Telvede ben kelimesi yok, ama cümle bütün.', 'ekip_hep'],
      [N, 'Yanında bir kalem var, kural da kafanda: söylenen olur, yazılan gider. Telveye yazarsan Defne’nin fincanında görünür. Ama yazdığın şey ikizinde silinir mi, kalır mı, bilmiyorsun.'],
      [N, 'Defne’nin dolabındaki fotoğraf aklına geliyor: tahta kaşıktan mikrofon tutan küçük kız, babaannesi yokuşa, kız babaannesine bakıyor. Bir gün bana da bakacak. O gün bugünmüş. Bir çarşamba, mutfakta, bir kere.'],
      [N, 'Defne bunu kime söyleyecekti? Kaan’a söyledi, kavganın ortasında. Babaannesine söyleyemez, annesiyle babası Ankara’da. Fincanına söyledi ve fincan da en yakın kulağa, seninkine getirdi.'],
      [N, 'Fincanı avucunda çeviriyorsun. Kulpun dibinde yaldızın aşındığı yer. Senin fincanında anneannenin, Defne’ninkinde Nermin Hanım’ın başparmağı. İki başparmak elli yıl boyunca aynı yeri aşındırmış.'],
      [N, 'Pencerenin dışında yokuş sessiz. Anneannenin penceresinde radyo kısık ve bu gece haber değil, şarkı çalıyor, nakarat. Yokuşun sonunda da aynı şarkı. İki radyo yine konuşuyor.']],
      ipucu: 'Telve sana bir sevinç getirdi. Cevap yazarsan Defne yalnız olmadığını bilir ama yazdığın gider. Yalnızca bakarsan bu sevinç onun kalır.',
      choices: [
        { t: 'Parmağınla telveye yaz: “Gördüm.”', to: 'g7', set: 'telveye_yaz', adim: 't6_sayfa.telve', guven: { defne: +1 }, toast: 'Telve bir an parladı.' },
        { t: 'Yazma. Fincanı yuvasına koy, ışığı söndür.', to: 'g7', set: 'telveye_bak', adim: 't6_sayfa.telve', guven: { anne: +1 } }] },

    g7: { set: 'oda', mood: 'sihir', on: [], son: true, lines: [
      [N, 'Parmağınla yazıyorsun: Gördüm. Telve parmağının altında ıslak ve ılık. Harfler bir an parlayıp kayboluyor. Gitti. Yazılan gider ve şimdi Defne’nin fincanında görünüyor olmalı.', 'telveye_yaz'],
      [N, 'Cumartesi pirinç cezveyi Arda taşıyacak. Elleri titrerse tutacaksın; söz verdin.', 'g6_arda_ben'],
      [N, 'Cumartesi pirinç cezveyi sen taşıyacaksın. Bakır pirinci taşır. Kesenin ağırlığı şimdiden omzunda.', 'g6_arda_sen'],
      [N, 'Cumartesi pirinç cezveyi Ece taşıyacak. Bir gece, bir dilek, bir cezve. Onun.', 'g6_arda_ece'],
      [N, 'Bir dakika sonra telefonun titriyor. Defne, tek kelime, noktasız: “gördüm.” Küçük harfle. Defne her şeyi büyük harfle başlatır, bu sefer başlatmamış.', 'telveye_yaz'],
      [N, 'Fincanı yuvasına koyuyorsun ve telvedeki yazı kendi kendine kuruyup siliniyor. Defne’nin sevinci Defne’ye kalıyor. Işığı söndürüyorsun ve karanlıkta telvenin hâlâ ılık olduğunu hissediyorsun.', 'telveye_bak'],
      [N, 'Uyumak üzereyken pencerenin camına bir şey vuruyor: tık, bir çakıl taşı. Biri, on altı yaşındaki biri gibi, cama taş atıyor.'],
      [N, 'Pencereyi açıyorsun ama sokak boş, kimse yok. Ama pervazın tam ortasında serçe parmağı boyunda, camdan, ağzı açık, boş bir şişe duruyor.'],
      [N, 'Şişeyi alıyorsun. Boynundaki ince etikette eğik, gümüş mürekkeple hayır yazıyor, yanında senin harfin. Telvesi yok. Şişenin dibi sanki hiçbir şey olmamış gibi tertemiz.'],
      [N, 'Ve ağzının içinde bir şey değişiyor, dişini kaybettiğin yer gibi. Dilin bir haftadır aynı boşluğa gidiyordu. Şimdi gidiyor ve boşluk yok, orada bir şey var.'],
      [N, 'Dudakların kendiliğinden kıpırdıyor. Bir kelime, kısa, kolay, bir haftadır yüz kez söylemek istediğin.'],
      [N, '“Hayır.”'],
      [N, 'Sesin odada tuhaf, hem yabancı hem tanıdık. Bir daha: hayır. Bir daha: hayır. Gülüyorsun, ağlıyorsun. Komşular kavga ediyorsun sanacak.'],
      [N, 'Kelimeye kelime. Lâl Hanım bir şişe açmış. Biri ona gönüllü bir kelime vermiş, senin hayırın için. Ama kim?'],
      [N, 'Telefonun titriyor. Kaan’dan dokuz saniyelik bir sesli mesaj. Açıyorsun.'],
      [N, 'Önce bir nefes, sonra iskeleden arandığını belli eden bir deniz sesi, sonra Kaan’ın alçak, titrek, gülmeye çalışan sesi.'],
      [N, '“Şişeyi aldın mı? Aldıysan bir şey de. Bir kere. Hayır de. Duymak istiyorum. Ben…” Bir sessizlik. “Seni… Dur. Bir daha deneyeyim.”'],
      [N, '“İyi geceler…” Ve orada, adının olması gereken yerde bir boşluk, bir nefes. Bir fincanın dibi gibi yuvarlak, kocaman, bomboş bir sessizlik. Sonra mesaj bitiyor.'],
      [N, 'Kaan Lâl Hanım’a en değerli kelimesini vermiş. Senin hayırın için senin adını vermiş. Bundan sonra seni hiçbir zaman adınla çağıramayacak.'],
      [N, 'Mesajı tekrar tekrar dinliyorsun. Boşluğa gelince her seferinde nefesini tutuyorsun, bu sefer gelecek gibi. Gelmiyor. Bir yanda iyi geceler, öbür yanda deniz sesi.'],
      [N, 'Kaan’a yazıyorsun, parmakların titriyor. Neden yazıp siliyorsun, ne yaptın yazıp siliyorsun. Sonunda büyük harfle, ünlemsiz tek bir kelime gönderiyorsun: Hayır.'],
      [N, 'Cevap bir saniyede geliyor. İki saniyelik, yalnızca gülüşten oluşan bir sesli mesaj. Sonra bir yazı: “Ne güzel kelime. Bana hayır demen için bir hafta bekledim. Değdi. Yarın konuşuruz, Orta.”'],
      [N, 'Orta. Kahveni nasıl içtiğin, adının yerine. Kaan sana fincansız, kendi bulduğu bir ad koymuş ve bu kelimeyi ondan kimse alamaz. Ekranın ışığında gülümsediğini fark ediyorsun.'],
      [N, 'Pervazda boş bir şişe, dudaklarında geri gelmiş bir kelime, telefonunda dokuz saniyelik bir boşluk. Yedi günün dördüncüsü başlıyor.'],
      [N, 'Ve yokuş, iki radyonun arasında, devam edecek.']],
      gelecek: 'Gelecek bölümde: İlk Hayır. Adını söyleyemeyen bir çocuk, ilk kez hayır diyebilen sen ve sahil yolunda bir yürüyüş.' }
  }
};
