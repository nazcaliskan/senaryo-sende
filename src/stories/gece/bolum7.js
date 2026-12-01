import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 7: "Leman’ın Defteri"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/GECE_KANON.md.
// On birinci gün. Feride annesinin anahtarıyla sarnıçtaki küçük kapıyı açar: 1971'in odası (demir karyola, küçük tezgâh, yarım halı,
// muşambaya sarılı defter). Leman'ın defteri: Necdet'in yedi gecesi, yirmi bir vuruşun başlangıcı, İsmail'in ekmeği, seneti saklayışı;
// son sayfa: "Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun." Merdivendeki nişte yabancının kestiği boş zarf.
// Kerem'in telefonunda Tayfun'un ilk haftadan mesajı (kırmızı ringa). Kuzguncuk'ta mahallenin Sevim'i; bakkal: "Geçen ay bir mimar sordu".
// Feride ve Nermin kuzen olarak karşılaşır. "Kızların sesi" bilmecesi. Gece Kerem itiraf eder.
// Bitiş: Feride'nin evine girilmiş; annesinin kutuları dağıtılmış, L fotoğrafları yok, aynada mavi tebeşirle bir daire (`son: true`).
// Mekânlar: mahzen (sarnıç), yali, kuzguncuk (sokak), kuzguncuk_oda.
// Önceki bölümlerden okunan bayraklar: anahtar_aldi, anahtar_feridede, anahtar_kutuda, tepsi_sozu, saliha_feride, ismaili_sordu, kerem_arastir,
//   kerem_nobet, kerem_eve, tanik_cagirdi, adini_seslendi, kovaladi, tayfuna_defter, kereme_iz, kerem_disarida, keremi_gonderdi, feride_soyledi,
//   feride_bekledi, birlikte_aradi, l_hali_aldi, sevimi_sordu, hamdiye_sordu, carsi_feride, dokudu, nermin_kayik, feride_l, notu_nermine,
//   lemani_sordu, piyano_caldi, tel_buldu, deftere_bakti.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   feride_once / nermin_once / sen_once         sarnıçtaki odaya ilk kim girdi
//   feride_okudu / sen_okudun / nermin_okudu     defteri kim okudu (delil leman_defteri düğümde)
//   kesigi_inceledi / izleri_aradi / feride_teselli   boş zarfın başında
//   kerem_yuzles / keremi_izledi / kereme_guven  Kerem'in telefonu (ilk ikisinde delil kerem_mesaji)
//   orhani_sordu7 / sevim_geldi / lavanta_aldi   Kuzguncuk'ta
//   kuzen_bulusma / feride_gizli / feride_sarildi    Feride defterin sonunda
//   piyano_tahmin / zil_tahmin / tezgah_tahmin   "kızların sesi" nerede
//   kerem_affedildi / kerem_soguk / kerem_gorev  Kerem'in itirafı
// Gizli sayaçlar: iz (sen_okudun, sevim_geldi, piyano_tahmin), sir (sen_once, kesigi_inceledi, izleri_aradi, orhani_sordu7).

export const bolum7 = { start: 'g1', nodes: {
  g1: { set: 'mahzen', bolum: 'Bölüm 7 · Leman’ın Defteri', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Bir kapının ardında elli beş yıllık bir oda var. Sabahın altısında, o kapıyla arandaki bir kulaç suyun önünde duruyorsun.'],
    [N, 'Önce tepsi. Salih’e söz verdin. Mercimek, ekmek, lokum. Kâğıda havayı yazdın: “Bulutlu. Lodos geliyor.” Nermin kâğıdı okudu, “Lodos” dedi, “Salih lodosu sevmez” dedi ve tepsiye dokunmadı.', 'tepsi_sozu'],
    [N, 'Sarnıcın kubbesi sabah da gece gibi. Fenerler suyun üstünde titriyor. Duvardaki üç kelime ışıkta beyaz, karanlıkta gri.'],
    [N, 'Kerem kulübenin arkasından eski bir iskele tahtası getirdi. Uzun, kalın, yosunlu. Çökmüş taş yolun iki ucuna yatırıyorsunuz. Tahta suyun üstünde inliyor ama tutuyor.'],
    [N, 'Anahtar senin avucunda. Yonca başı fenerin ışığında parlıyor. Feride yanında. Anahtara değil, sana bakıyor.', 'anahtar_aldi'],
    [N, 'Anahtar Feride’nin boynunda. İpi çözüyor, avucuna alıyor. Parmakları anahtarın üstünde kapanıyor, açılıyor.', 'anahtar_feridede'],
    [N, 'Feride sabahın beşinde sözlüklerin arkasından dikiş kutusunu indirdi. Anahtarı yumakların arasından çıkardı. Şimdi ipi bileğine dolamış, anahtar avucunda.', 'anahtar_kutuda'],
    [N, 'Nermin tahtanın başında duruyor. Bu kez yalınayak değil. Salih’in eski lastik çizmeleri ayağında, iki numara büyük. Hırkasının üstüne Feride’nin paltosunu giymiş.'],
    ['nermin', 'Halamın kapısı. Otuz yıl öbür yüzünde uyudum. Bir kere vurmadım. Bir kere sormadım. Kim olduğunu bilmediğim bir kızın kapısını çalmaktan korktum.'],
    ['feride', 'Annemin kapısı. Kırk yıl yan evde oturdu. Bir kere girmedi. Bir kere bana anlatmadı. Ben de hiç sormadım. Biz bu ailede soru sormayı bilmiyoruz galiba.'],
    [N, 'İkisi aynı anda susuyor. Aynı kapıya bakıyorlar. Bir halanın ve bir annenin kapısı. Aynı kapı. İki kuzen, aralarında bir kulaç su.'],
    [N, 'Dehlizin ağzında Kerem. Telefonunun ışığını tutuyor. Bu sefer elleri titremiyor. Dün gece buradaydı, gölgeyi gördü.', 'tanik_cagirdi'],
    [N, 'Dehlizin ağzında Kerem. Sabah aradığında hiçbir şey sormadan geldi. Elinde fener, cebinde bir paket bisküvi. “Uzun sürerse” dedi.', '!tanik_cagirdi'],
    [N, 'Telefonun titriyor. Hastaneden bir mesaj. Kerem’in telefonundan, Salih’in büyük harfleriyle yazılmış gibi: “KİLİT ESKİDİR. ZORLAMA. ANAHTAR İKİ KERE DÖNER.” Kerem Salih’e telefonunu bırakmış.', 'kerem_nobet'],
    [N, 'Salih’e Feride’nin kim olduğunu söylemiştin. Bu sabah hastaneden Feride’ye bir mesaj gelmiş. Feride ekranı sana gösteriyor. “ANNENİN KAPISI. SEN AÇ. İSMAİL’İN OĞLU.”', 'saliha_feride'],
    [N, 'Salih sana İsmail’in hikâyesini anlatmıştı. Yedi gece ızgaranın başında oturan bir bahçıvan. Bu sabah bu suyun kıyısında, o adamın bir gece eğeyle kestiği menteşenin yerini görüyorsun. Taşta hâlâ bir yara.', 'ismaili_sordu'],
    [N, 'Tahta inliyor. Biri önce geçecek. Biri kilidi açacak. Biri o odanın havasını ilk soluyacak.']],
    ipucu: 'Bu kapıyı açan, odanın ilk sesini duyacak. Annesinin, halasının ya da kimsenin olmayan bir odanın sesini.',
    choices: [
      { t: 'Anahtarı Feride’ye ver: “Annen sana bıraktı. Sen aç.”', to: 'g1a', set: 'feride_once', guven: { feride: +1 } },
      { t: 'Nermin’e yol ver: “Halan. Senin kapın da.”', to: 'g1a', set: 'nermin_once', guven: { salih: +1 } },
      { t: 'Önce sen geç. İçeride ne olduğunu kimse bilmiyor.', to: 'g1a', set: 'sen_once', guven: { sir: +1 } }] },

  g1a: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride tahtanın üstünde yürüyor. Kollarını iki yana açmış, bir çocuk gibi. Sahanlığa varınca bir an duruyor. Anahtarı kilide sokuyor. Dönmüyor.', 'feride_once'],
    [N, 'Feride anahtarı çıkarıyor. Ucuna nefesini üflüyor. Annesinin yaptığı gibi mi, kendisinin bildiği bir şey mi, bilmiyor. Yeniden sokuyor. Kilit iç çekiyor. Dönüyor.', 'feride_once'],
    [N, 'Nermin tahtaya basıyor. Bir adım. İki. Çizmelerinin içinde ayakları kayıyor. Ortada duruyor, aşağı, suya bakıyor. Su kapkara. Sonra yukarı, harflere bakıyor. Yürümeye devam ediyor.', 'nermin_once'],
    [N, 'Sahanlıkta Feride’den anahtarı alıyor. Kilit eski, pas tutmuş. Nermin anahtarı çevirirken bileğindeki kırmızı ip kilidin halkasına değiyor. Kilit açılıyor. Ses çıkarmadan.', 'nermin_once'],
    [N, 'Tahtanın üstünde yürürken ayağının altında su kıpırdıyor. Sahanlığa atlıyorsun. Fenerini kapıya, kilide, kapının dibine tutuyorsun.', 'sen_once'],
    [N, 'Kapının dibinde, sahanlığın tozunda, eski bir ayak izi yok. Yeni bir ayak izi de yok. Yabancı buraya gelememiş. Ama sahanlığın ucunda, suyun kıyısında, taşa çakılmış yeni bir demir halka var. Biri buraya bir halat bağlamayı planlamış.', 'sen_once'],
    [N, 'Kilidi sen açıyorsun. Feride arkanda, eli sırtında. Anahtar dönerken Feride’nin parmakları sırtında bir kez sıkılıyor.', 'sen_once'],
    [N, 'Demir kapı içeri açılıyor. Alçak. Bir çocuğun boyunda. Eğilip geçiyorsunuz.'],
    [N, 'İçeride hava kuru ve serin. Lavanta değil. Toz, kâğıt, eski yün. Bir de çok hafif, çok eski bir sabun kokusu.'],
    [N, 'Oda küçük. Taş duvarlar, alçak tavan. Bir köşede demir bir karyola, üstünde çürümüş bir şilte. Yanında bir tabure. Taburenin üstünde teneke bir maşrapa, ağzı aşağı.'],
    [N, 'Öbür köşede küçük bir tezgâh. Nermin’inkinin yarısı kadar. Tezgâhta yarım bir halı. Koyu kırmızı. Ortasında bir merdiven başlamış. İki basamak. Üçüncü basamağın yeri boş. İplikler sarkıyor.'],
    [N, 'Duvarın dibinde, taşa oyulmuş bir oyukta, muşambaya sarılmış bir paket. Muşamba kurumuş, çatlamış. Feride eğilip paketi alıyor. Elleri titriyor. Muşamba elinde kırılıyor.'],
    [N, 'İçinden bir defter çıkıyor. Okul defteri. Mavi kapaklı. Kapağın üstünde mürekkeple, yuvarlak, genç bir el yazısıyla: Leman. 1971.']],
    next: 'g2' },

  g2: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], delil: 'leman_defteri', lines: [
    [N, 'Karyolanın kenarına oturuyorsunuz. Üçünüz. Karyola iniyor, gıcırdıyor ama tutuyor. Fenerler taburenin üstünde. Defter Feride’nin dizinde.'],
    [N, 'Sayfalar sararmış ama mürekkep yerinde. Her sayfanın başında bir tarih. On dört kasım. On beş. On altı. Yirmi bire kadar. Yedi gün. Yedi sayfa.'],
    [N, 'Bir de son sayfa. Tarihsiz. Mürekkep başka. Daha koyu. Daha sonra yazılmış gibi.'],
    [N, 'Feride defteri açmıyor. Kapağın üstünde parmağını annesinin adında gezdiriyor. Leman. Hiç duymadığı bir adı, annesinin el yazısıyla.'],
    ['feride', 'Annemin yazısı. Bu yuvarlak L. Benim karnemin her sayfasında bir dalga çizerdi, yanına da bir L. Ben sanırdım ki “Leyla” gibi bir şey. Bir şaka. Annem şaka yapmazdı.'],
    ['nermin', 'Halam. Bir defter tutmuş. Ben de tuttum. Otuz yıl. Bu ailede kızlar karanlıkta defter tutar galiba.'],
    [N, 'Nermin’in odasındaki raflar geliyor gözünün önüne. Her yıl için bir defter. Bir düğüm, bir gün. Bu mavi defter onların hepsinin ilki.', 'deftere_bakti'],
    [N, 'Odanın duvarında, karyolanın başında, yedi çentik daha. Dışarıdaki duvarın içerideki ikizi. Ve çentiklerin yanında, kireçle değil, bir tırnakla kazınmış küçük bir çizim. Bir kayık. İçinde iki çöp adam.'],
    [N, 'Nermin’le dün gece ya da önceki gece birlikte dokumuştun. Ellerin hâlâ kirkitin ağırlığını hatırlıyor. Köşedeki küçük tezgâha bakınca parmakların kendiliğinden kıvrılıyor.', 'dokudu'],
    [N, 'Kubbenin altında bir damla düşüyor. Tak. Hepiniz irkiliyorsunuz. Sonra gülüyorsunuz. Hepiniz aynı anda. Gülüşünüz taş odada büyüyüp sönüyor.']],
    ipucu: 'Bu defteri kimin sesiyle duyarsanız, o ses size eşlik edecek. Bir kızın sesi, bir yeğenin sesi ya da bir yabancının.',
    choices: [
      { t: '“Sen oku Feride.”', to: 'g2a', set: 'feride_okudu', guven: { feride: +1 } },
      { t: 'Defteri al, sen oku. Sesin titremesin.', to: 'g2a', set: 'sen_okudun', guven: { iz: +1 } },
      { t: '“Nermin okusun. O bu sesi tanır.”', to: 'g2a', set: 'nermin_okudu', guven: { salih: +1 } }] },

  g2a: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride ilk sayfayı açıyor. Okumaya başlıyor. İlk cümlede sesi annesinin sesine dönüyor; bunu kendisi de duyuyor, durup yutkunuyor, yeniden başlıyor.', 'feride_okudu'],
    [N, 'Defteri alıyorsun. Sesin taş duvarlarda tuhaf geliyor kulağına. Bir yabancının sesi bir kızın cümlelerini okuyor. Feride gözlerini kapatıyor. Nermin dizlerini karnına çekiyor.', 'sen_okudun'],
    [N, 'Nermin defteri alıyor. Okumaya başlıyor. Sesi ince, kısık, biraz paslı. Bir haftadır duyduğun ses. Halasının cümlelerini sanki kendisi yazmış gibi okuyor.', 'nermin_okudu'],
    [N, '“On dört kasım. Necdet abim kapağı kilitledi. Payını yaz, dedi. Yalının benim payımı ona bırakmamı istiyor. Annemin senedi yüzünden. Senet diyor ki ev kızlarındır. Abim de kız değil.”'],
    [N, '“On beş kasım. Tezgâhım burada. Geçen yaz serin diye indirtmiştim. Dokuyorum. Annem derdi ki her sıranın sonunda yirmi bir kez vur. Vuruyorum. İsmail yukarıda duysun diye. Duyuyor. Izgaradan ekmek attı.”'],
    [N, '“On altı kasım. Abim geldi. Kâğıt getirdi. İmzalamadım. Gitti. Yirmi bir vurdum. Abim yukarıda duydu mu? Duysun. Ben buradayım. Buradayım.”'],
    ['nermin', 'Buradayım. Ben de öyle derdim. Piyanoya. Babama. Halam da demiş. Elli beş yıl önce. Aynı kelime.'],
    [N, '“On sekiz kasım. Annemin senedi bende. Abim biliyor. O yüzden kilitledi. Bulursa yakacak. Bulmayacak. Bir yere koydum. Sarnıçta. Bir zarfa. Zarfı merdivenin nişine. Abim zarfı bulsun. Boş bulsun.”'],
    [N, '“Yirmi kasım. Üşüyorum. Duvara adımı yazdım. Kireçle. Biri bir gün okusun. Burada kaldım. Ölmedim. Kaldım. Bekledim. Bunu bilsinler.”'],
    [N, 'Burada kaldım. Ölmedim. Duvardaki üç kelimenin anlamı. Kubbenin altında, gece boyunca iki anlama bölünen cümle, bir defterin sayfasında tek anlama iniyor.'],
    [N, '“Yirmi bir kasım. Yedinci gece. İsmail menteşeyi kesiyor. Sesini duyuyorum. Gidiyorum. Basamağa bir not bırakacağım. Kızlara basamağı öğretsin. Bu ev bir gün bir kızı daha kapatırsa, o kız bilsin: basmazsan gelmediğini söylersin, basarsan geldiğini.”'],
    [N, 'Sonra son sayfa. Tarihsiz. Mürekkep koyu. El yazısı daha olgun, daha yavaş. Yıllar sonra yazılmış. Biri bu odaya bir kez daha gelmiş ve yazmış.'],
    [N, '“Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun. Bu defteri bulan kızımsa: açma demiştim. Açtın. Aferin. L.”'],
    [N, 'Feride’nin elinden defter kayıyor. Dizine düşüyor. Açık kalıyor. Son sayfada. Aferin.']],
    next: 'g3' },

  g3: { set: 'mahzen', mood: 'gergin', on: ['feride', 'nermin'], delil: 'bos_zarf', lines: [
    [N, 'Nermin defteri Feride’nin dizinden alıp kapatıyor. Kapağın üstüne avucunu koyuyor. “Halam burada yedi gün kaldı” diyor. “Ben otuz yıl. Kim daha cesurdu, bilmiyorum. O çıkmak için yazdı. Ben kalmak için.”'],
    [N, 'Feride defteri göğsüne bastırıyor. Ayağa kalkıyor. Karyola rahatlamış gibi gıcırdıyor. Odadan son çıkan sen oluyorsun; kapıyı kapatmadan önce yarım halıya, iki basamaklı merdivene bir daha bakıyorsun. Üçüncü basamak hiç dokunmamış.'],
    [N, 'Odadan çıkıyorsunuz. Tahtanın üstünden geri, sarnıcın merdivenine. Yabancının söktüğü parmaklık yerde yatıyor. Merdivenin yarısında, duvarda, bir niş.'],
    [N, 'Niş taşa oyulmuş, bir kitap büyüklüğünde. Önü bir zamanlar bir taşla kapatılmış. Taş şimdi yerde, kırık. Harcı keskiyle kazınmış. Taze beyaz toz nişin ağzında.'],
    [N, 'Nişin içinde bir zarf. Kalın, eski, sararmış. Kırmızı bir mumla mühürlenmiş. Mühür yerinde. Ama zarfın ağzı, mührün hemen yanından, bir bıçakla kesilmiş.'],
    [N, 'Kesik düz, temiz, yeni. Kâğıdın lifleri kesiğin kenarında beyaz. Elli beş yıllık bir kâğıdın kesiği bu kadar beyaz olmaz.'],
    [N, 'Zarfı açıyorsun. Boş. Tamamen boş. İçinde yalnızca biraz harç tozu, kesenin elinden düşmüş.'],
    [N, 'Zarfı bulan boş bulsun. Leman’ın cümlesi. Elli beş yıl sonra bir yabancı bu zarfı bulmuş. Boş bulmuş. Leman’ın tuzağı Necdet için kurulmuştu. Necdet’in oğlunun adamına işledi.'],
    ['nermin', 'Halam. Elli beş yıl önce bugünü düşünmüş. Bir yabancının elinin bu zarfa uzanacağını. Ve ona boş bir zarf bırakmış.'],
    ['feride', 'Annem böyleydi. Bir şeyi saklarken yanına bir şey daha saklardı. Bir hediyeyi bulursun, altında asıl hediye. Doğum günlerimde hep öyle yapardı. Ben de hep ilkini bulup sevinirdim.'],
    [N, 'Feride gülüyor. Gülerken ağlıyor. İkisi aynı anda. Yüzü ikisini birden taşıyamıyor; elleriyle yüzünü kapatıyor.'],
    [N, 'Dün gece dehlizde kovaladığın gölge. Çamurda kalan balık kılçığı iz. Bu zarfı kesen el, o gece keskiyi tutan elle aynı olmalı.', 'kovaladi'],
    [N, '“Orhan Bey?” dediğinde dönen baş. Bu nişin önünde duran, bu zarfı kesen, adını duyunca dönen.', 'adini_seslendi']],
    ipucu: 'Boş bir zarf bile bir şey söyler. Kesiğine bakarsan elin kimin olduğunu, yere bakarsan nereden geldiğini görürsün. Ya da önce Feride’ye bakarsın.',
    choices: [
      { t: 'Kesiğe yakından bak. Ne ile, nasıl kesilmiş?', to: 'g3a', set: 'kesigi_inceledi', guven: { sir: +1 } },
      { t: 'Merdivenin tozunda iz ara.', to: 'g3a', set: 'izleri_aradi', guven: { sir: +1 } },
      { t: 'Zarfı bırak. Feride’ye sarıl.', to: 'g3a', set: 'feride_teselli', guven: { feride: +1 } }] },

  g3a: { set: 'mahzen', mood: 'gergin', on: ['feride', 'nermin'], lines: [
    [N, 'Feneri zarfın kenarına tutuyorsun. Kesik düz ama tek hamlede değil; iki hamle. Önce kısa bir delik, sonra uzun bir çekiş. Bıçak değil. Bir maket bıçağı. Mimarların, çizimcilerin kâğıt kestiği ince uçlu bıçak.', 'kesigi_inceledi'],
    [N, 'Kesiğin bir yerinde kâğıt hafifçe mavimsi. Bir parmak oraya basmış. Tozlu, mavi bir parmak.', 'kesigi_inceledi'],
    [N, 'Merdivenin basamaklarında harç tozu. Tozun içinde izler. Büyük, kaymaz taban, balık kılçığı. Basamakları tek tek inmiş, nişin önünde durmuş, ağırlığını sağ ayağına vermiş. Sonra çıkmış.', 'izleri_aradi'],
    [N, 'İzlerin bir tanesinde, ökçenin hemen önünde, küçük bir çentik var. Tabanda bir kesik. Bir çiviye mi basmış, bir taşa mı. Bu çentiği bir ayakkabının altında görürsen tanırsın.', 'izleri_aradi'],
    [N, 'Zarfı nişin kenarına bırakıyorsun. Feride’ye dönüyorsun. Kollarını açmana gerek kalmıyor; Feride kendini o kolların arasına bırakıyor.', 'feride_teselli'],
    [N, 'Bir süre öyle duruyorsunuz. Sarnıcın kubbesinin altında, bir kulaç suyun kıyısında. Feride’nin omuzları sarsılıyor, sonra yavaşlıyor, sonra duruyor. Nermin başka yere bakıyor; kibarlıktan.', 'feride_teselli'],
    ['feride', 'Sağ ol. Yani... sağ ol. Bunu bir haftadır söylemek istiyorum zaten. Bugün bahanem oldu.', 'feride_teselli'],
    [N, 'Kızların sesinin çıktığı yer. Hep birlikte merdiveni çıkarken bu cümle kafanda dönüyor. Bu evde kızların sesi nereden çıkar? Bir zilden. Bir tezgâhtan. Bir piyanodan.'],
    [N, 'Nermin dehlizin ağzında duruyor. Elinde zarf. Mührü parmağıyla okşuyor. Mumun üstünde bir harf kabartması. S. Saadet.'],
    ['nermin', 'Babaannemin annesinin mührü. Bu zarfı halam ondan almış. Ben bu mührü bir kere gördüm. Piyanonun kapağının içinde, küçük bir pirinç levhada. S.H. Bin dokuz yüz elli bir.', 'piyano_caldi'],
    ['nermin', 'Babaannemin annesinin mührü. Bu zarfı halam ondan almış. Bu harfi bir yerde daha gördüm. Çocukken. Hatırlamıyorum nerede. Sesli bir yerde.', '!piyano_caldi']],
    next: 'g4' },

  g4: { set: 'yali', bolum: 'Sabah', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Sarnıçtan çıktığınızda güneş doğmuş. Nermin dehlizin ağzında, gölgenin sınırında durdu ve sizi yolcu etti; elinde mavi defterin kopmuş bir sayfası. Okumak için değil. Tutmak için.'],
    [N, 'Kayıkla hastaneyi denizden görmüştünüz. Nermin bu sabah giderken sana dönüp “Bu gece yine çıkalım mı?” dedi. Sonra kendi sorusuna şaşırdı. Otuz yıl bir kere bile “yine” dememişti.', 'nermin_kayik'],
    [N, 'Mutfakta Kerem kahve yapıyor. Cezveyi iki kez taşırmış, ocağın üstü kahverengi. Üçüncüde başarmış; yüzünde bir zafer.'],
    ['kerem', 'Türk kahvesi. Annemden öğrendim. Yani annem anlattı, ben öğrenmedim. Ama bugün öğrendim. Sarnıçtan çıkanlara kahve. Bir gelenek başlatıyorum.'],
    [N, 'Fincanları masaya koyuyor. Masanın üstünde telefonu. Ekranı yukarı. Bir mesaj geliyor, ekran yanıyor. Kerem cezveyle uğraşıyor, görmüyor.'],
    [N, 'Ekranda bir bildirim. Gönderen: Tayfun Bey. Mesajın ilk satırı görünüyor: “Dünkü gibi, gelişmeleri bana bildir...” Gerisi kesik.'],
    [N, 'Ekran kararıyor. Kerem fincanları dolduruyor. Telefonu alıp cebine koyuyor, bakmadan. Sana dönüyor, gülümsüyor.'],
    ['kerem', 'Zeynep’i aradım dün gece. Teras için. Bugün öğleden sonra bakacak. Yarın büroya gidebiliriz. Bir şey bulursa yani. Bulacak. Zeynep her şeyi bulur. Okulda kaybettiğim silgileri bile bulurdu.', 'kerem_arastir'],
    ['kerem', 'Salih Usta dün gece bana bir şey söyledi. Hastanede. “Sen de kapı tutarsın, ama ışıkla” dedi. Ne demek bilmiyorum. Ama sabaha kadar düşündüm.', 'kerem_nobet'],
    ['kerem', 'Dün beni eve gönderdin. Gittim. Uyuyamadım. Telefonum sabaha kadar çaldı. Açmadım. Sonra kendime kızdım, açmadığım için mi, açmadığım için mi, bilmiyorum.', 'kerem_eve'],
    [N, 'Dünkü gibi. Gelişmeleri bana bildir. Bir mesaj, bir haftalık bir hikâyenin altına başka bir hikâye yazıyor.'],
    [N, 'Kerem kahvesini içiyor. Fincanı tabağına bırakırken eli hafifçe titriyor. Kimse bir şey demiyor. Bir şey diyecek olan sensin.']],
    ipucu: 'Kerem’in telefonunda bir mesaj var. Sorarsan bir kavga, bakarsan bir kanıt, bakmazsan bir güven kazanırsın. Hepsinin bir bedeli var.',
    choices: [
      { t: 'Doğrudan sor: “Tayfun’a ne bildiriyorsun, Kerem?”', to: 'g4a', set: 'kerem_yuzles', delil: 'kerem_mesaji', guven: { kerem: -1 } },
      { t: 'Bir şey deme. Kerem lavaboya dönünce telefonu çevir, mesajı oku.', to: 'g4a', set: 'keremi_izledi', delil: 'kerem_mesaji' },
      { t: 'Görmezden gel. Kahveni iç: “Güzel olmuş.”', to: 'g4a', set: 'kereme_guven', guven: { kerem: +1 } }] },

  g4a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Kerem’in yüzü bembeyaz. Sonra kırmızı. Sonra yine beyaz. Fincanı bırakıyor. Telefonu çıkarıyor, ekranı sana çeviriyor, eli titreyerek.', 'kerem_yuzles'],
    [N, 'Mesaj ilk haftadan. Altında başkaları. Tayfun’dan: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.” Bugünkü: “Dünkü gibi, gelişmeleri bana bildir. Komisyonun güvende.”', 'kerem_yuzles'],
    ['kerem', 'Ben... ilk hafta. Tayfun Bey “Evde hak iddia edecek biri var mı” diye sordu. Ben de bekçi her sabah tepsi indiriyor dedim. Bir kutu var dedim. Ne bileyim! Kedi sanıyordum! Kedi!', 'kerem_yuzles'],
    ['kerem', 'Sonra hiçbir şey söylemedim. Yemin ederim. Bu hafta tek kelime. Ama sen bana öyle bakıyorsun ki... Haklısın. Haklısın öyle bakmakta.', 'kerem_yuzles'],
    [N, 'Kerem lavaboya dönüp cezveyi yıkarken telefonunu çeviriyorsun. Ekran kilitli değil. Mesajlar. İlk haftadan: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.”', 'keremi_izledi'],
    [N, 'Altında Kerem’in cevabı yok. Bir tane bile. Tayfun dört kez yazmış, Kerem bir kez bile cevap vermemiş. Son mesaj bu sabahtan: “Komisyonun güvende. Bana bildir.” Cevapsız.', 'keremi_izledi'],
    [N, 'Telefonu yerine bırakıyorsun. Kerem dönüyor. Bir şey fark etmiyor. Ya da fark ediyor ve fark etmemiş gibi yapıyor. Bu evde herkes o işi iyi öğrendi.', 'keremi_izledi'],
    [N, 'Kahveni içiyorsun. Güzel olmuş diyorsun. Kerem’in yüzü aydınlanıyor. Bir şey diyecek, demiyor. Elini cebindeki telefona koyuyor, orada tutuyor. Sanki telefonun sesini kendi avucunda boğmak istiyor.', 'kereme_guven'],
    ['kerem', 'Bir gün sana bir şey anlatacağım. Bugün değil. Bugün kahve güzel olmuş, bırak öyle kalsın.', 'kereme_guven'],
    [N, 'Kerem’e yabancının izini anlatmıştın, ilk sabah arabada. O gün telefonu titremişti. Tayfun ertesi gün hastanede “gece bile çalıştı” demişti. Bir çizgi bir çizgiye değiyor.', 'kereme_iz'],
    [N, 'Feride kapıda beliriyor. Elinde mavi defter, göğsüne bastırmış. Kerem’e bakıyor, sana bakıyor. Havadaki bir şeyi kokluyor. Bir şey sormuyor.'],
    ['feride', 'Mahalleye çıkacağım. Annemi bilen yaşlılar var. Sevim’i. Şimdi Leman’ı. Benimle gelir misin?']],
    next: 'g5' },

  g5: { set: 'kuzguncuk', bolum: 'Kuzguncuk', mood: 'kuzguncuk', on: ['feride'], lines: [
    [N, 'Kuzguncuk’un yokuşları öğle güneşinde. Ahşap evler, cumbalar, pencerelerde sardunyalar. Bir kedi bir kapı eşiğinde uyuyor, bir martı bir çatı oluğunda. Bir haftadır yalının duvarları arasında yaşayan biri için her şey fazla parlak.'],
    [N, 'Feride önde yürüyor. Her köşede biri ona selam veriyor. “Feride kızım.” “Annenin kızı.” Bu sabah bu cümleler başka çınlıyor.'],
    [N, 'Bir kapının önünde iki yaşlı kadın oturuyor, birinin kucağında bir kedi. Feride’yi görünce susuyorlar. Sonra biri öbürüne bir şey fısıldıyor; “Sevim’in kızı” kelimelerini seçiyorsun. Elli yıldır bu kapının önünde oturan iki kadın, elli yıldır bir şeyi fısıldıyor olabilir mi?'],
    [N, 'Bakkal Hayri. Yetmişlik, gözlüklü, tezgâhın arkasında bir radyo. Feride’yi görünce radyoyu kısıyor.'],
    [N, 'Hayri Amca Sevim Hanım’ı anlatıyor. Seksen yılında gelmişler, Rıza’yla. Rıza Çengelköy’ün en iyi balıkçısıymış. Sevim Hanım hiç yalının önünden geçmezmiş. Yokuşun öbür tarafından dolanırmış. Herkes bir küslük sanırmış.'],
    [N, 'Her on dört kasımda bir demet lavanta alırmış Hayri’den. Kasımda lavanta. Hayri her yıl onun için Kapalıçarşı’dan getirtirmiş. Sorarmış, kime. Sevim Hanım gülümsermiş. “Kendime” dermiş.'],
    [N, 'Sonra bir gün gülün dibinde bir demet lavanta görmüşler. Yalının bahçesinde. Kimse bırakmadı, demişler. Rüzgâr getirdi, demişler.'],
    [N, 'Hayri gözlüğünü çıkarıp siliyor. Feride’ye bakıyor. Bir şeyi söyleyip söylememeyi tartıyor.'],
    [N, 'Bir de geçen ay biri sormuş. Sevim Hanım’ın evini. Kırklarında, güneşten yanmış, kulağında kalem. Mimarmış. Eski evlerin rölevesini çıkarıyormuş. Feride’nin evinin kaç odası var, bodrumu var mı, diye sormuş. Hayri söylememiş. Ama adam evin önünde yarım saat durmuş, bir deftere çizmiş.'],
    [N, 'Hamdi Usta da aynı adamı anlatmıştı. Kulağında kalem. Mavi lekeli kart. Bir ay önce. İki ayrı kapıda, aynı soru.', 'hamdiye_sordu'],
    [N, 'Hamdi Usta Sevim Hanım’ın bileğindeki kurdeleyi anlatmıştı. Hayri de anlatıyor: bileğinde hep bir kurdele. Kırmızı. Bir kere bir çocuk sormuş, “Bir kapı kapandı üstüme” demiş.', 'sevimi_sordu']],
    ipucu: 'Mahallenin belleği bir dükkânın tezgâhında duruyor. Hayri’ye ne sorarsan, o bellekten o parça kopacak.',
    choices: [
      { t: '“O mimar başka ne sordu? Ne zaman, kaç kez geldi?”', to: 'g5a', set: 'orhani_sordu7', guven: { sir: +1 } },
      { t: '“Sevim Hanım ilk geldiğinde nasıldı? Kimdi, nereden?”', to: 'g5a', set: 'sevim_geldi', guven: { iz: +1 } },
      { t: '“Bir demet lavanta var mı, Hayri Amca? On dört kasım yaklaşıyor.”', to: 'g5a', set: 'lavanta_aldi', guven: { feride: +1 } }] },

  g5a: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride'], lines: [
    [N, 'Hayri tezgâhın altından bir defter çıkarıyor. Veresiye defteri. Mimar bir şey almış, borç kalmış. Sayfada bir isim, kendi el yazısıyla: O. Tekin. Bir sigara paketi, bir şişe su. Tarih bir ay önce. Bir de iki hafta önce. Bir de geçen hafta.', 'orhani_sordu7'],
    [N, 'Üç kez gelmiş. İkincisinde Feride’nin kapısının önünde, kilide eğilmiş. Hayri görmüş. Sormuş, adam “Kapı tokmakları çok güzel, fotoğraf çekiyorum” demiş.', 'orhani_sordu7'],
    [N, 'Hayri gülümsüyor. Seksen yılı. Bir kayıkla gelmişler. Rıza kürek çekiyormuş, Sevim pruvada oturuyormuş. Saçları kısacık kesilmiş, bir oğlan çocuğu gibi. Kimseyle konuşmazmış. Bir yıl. Sonra bir gün Hayri’nin dükkânına girip “Bir demet lavanta” demiş. İlk cümlesi.', 'sevim_geldi'],
    [N, 'Bir de nüfusu yokmuş. Muhtar söylemiş. Rıza muhtara bir şeyler anlatmış, geç tescil yaptırmışlar. On yedi yaşında, ilk kez kayda geçen bir kadın. Muhtar gülmüş, “Denizden çıkmış gibi” demiş.', 'sevim_geldi'],
    [N, 'Hayri arka odaya gidip bir demet lavanta getiriyor. Kurutulmuş, mor, bir sicimle bağlı. Para almıyor. Feride’ye uzatıyor.', 'lavanta_aldi'],
    [N, 'Feride demeti burnuna götürüyor. Gözlerini kapatıyor. Uzun süre öyle kalıyor. Hayri de, sen de konuşmuyorsunuz. Dükkânın radyosu kısık bir türkü çalıyor.', 'lavanta_aldi'],
    ['feride', 'Bu yıl ben bırakacağım. Gülün dibine. Annem kırk yıl bıraktı. Kime bıraktığını bilmeden ben de bırakacağım. Yoo, biliyorum artık. Kendine. Halama. Bilmiyorum.', 'lavanta_aldi'],
    [N, 'Dükkândan çıkıyorsunuz. Yokuşun başında Feride duruyor. Yalıya bakıyor. Bahçenin dibindeki kuru havuza.'],
    ['feride', 'Annem kırk yıl yokuşun öbür tarafından dolandı. Bu kapının önünden geçmemek için. Şimdi ben her gün bu kapıdan giriyorum. Garip değil mi? Ben onun hiç yürümediği yolu yürüyorum.'],
    [N, 'Elini tutuyor. Sıkı. Yokuşu birlikte iniyorsunuz. Feride bir kez de bırakmıyor.']],
    next: 'g5b' },

  g5b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride', 'orhan'], lines: [
    [N, 'Yokuşun dibinde, çeşmenin yanında, beyaz bir araba duruyor. Arka camında yelken çıkartması. Kapısı açık. Orhan çeşmenin taşına bir ayağını koymuş, telefonuyla bir kapı tokmağının fotoğrafını çekiyor.'],
    [N, 'Sizi görünce telefonu indiriyor. Gülümsüyor. O geniş, beyaz, otel lobisi gülümsemesi. Ama bu sefer bir an geç geliyor. Bir saniye, yüzü çıplak kalıyor.'],
    ['orhan', 'Komşu! Bekçi! Ne güzel tesadüf. Kuzguncuk’un tokmakları, bakın. Her kapının bir eli var. Bir arşiv yapıyorum. Eski evlerin elleri.'],
    [N, 'Bugün yine kahverengi deri ayakkabılar. Yine paçalarında çamur. Ama bu çamur Kuzguncuk’un yokuşunun çamuru değil. Gri. Harç tozuyla karışık.'],
    ['orhan', 'Salih Usta nasıl? Çok üzüldüm. Gerçekten. Ben o kompresörü... Neyse. Tayfun Bey’in talimatı. Ben yalnızca ölçerim. Ölçü yalan söylemez.'],
    [N, 'Feride’nin eli elinde kaskatı. Orhan’a bakmıyor. Orhan’ın arabasının bagajına bakıyor. Bagaj aralık. İçinde rulolar, bir lazer ölçer, bir de lacivert, katlanmış bir yağmurluk.'],
    [N, 'Bakkal Hayri’nin veresiye defteri geliyor aklına. O. Tekin. Üç kez. Bir sigara, bir şişe su. Feride’nin kilidine eğilen bir adam.', 'orhani_sordu7'],
    [N, 'Merdivenin tozundaki izler. Ökçenin hemen önünde küçük bir çentik. Bir çiviye mi basmış, bir taşa mı. Bu çentiği bir ayakkabının altında görürsen tanırsın.', 'izleri_aradi']],
    ipucu: 'Orhan karşında, gülümsüyor. Ayaklarına bakarsan bir iz, ona bildiğini söylersen bir yüz, Feride’yi çekip götürürsen bir sessizlik kazanırsın.',
    choices: [
      { t: 'Çeşmenin basamağına çıkarken ayakkabısının tabanına bak.', to: 'g5c', set: 'tabani_gordu', guven: { sir: +1 } },
      { t: '“Hayri Amca sizi anlattı. Feride’nin kilidini de fotoğraflamışsınız.”', to: 'g5c', set: 'orhana_hayri' },
      { t: 'Bir şey deme. Feride’yi kolundan tut, yürü.', to: 'g5c', set: 'feride_cekildi', guven: { feride: +1 } }] },

  g5c: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride', 'orhan'], lines: [
    [N, 'Orhan çeşmenin taşından ayağını indiriyor. Bir an tabanı sana dönük. Deri, ama tabanı kauçuk. Balık kılçığı değil. Düz. Bu ayakkabılar gündüz ayakkabıları.', 'tabani_gordu'],
    [N, 'Ama sol ayakkabının ökçesine sıkışmış, kurumuş bir parça şey var. Mavi. Bir tebeşir kırıntısı. Orhan fark etmeden ayağını yere sürtüyor; kırıntı kaldırıma düşüyor. Eğilip alıyorsun, Feride’nin bağcığını bağlar gibi.', 'tabani_gordu'],
    [N, 'Orhan’ın gülümsemesi yüzünde donuyor. Bir saniye. Sonra genişliyor. Fazla genişliyor.', 'orhana_hayri'],
    ['orhan', 'Hayri Amca! Ne tatlı adam. Evet, tokmak. Feride Hanım’ın tokmağı bir aslan başı. Çok nadir. Fotoğrafını almadan geçemedim. Kilit mi? Kilide bakmadım. Tokmak kilidin üstünde ya.', 'orhana_hayri'],
    [N, 'Orhan arabasına biniyor. Hızlı. Bagajı kapatmayı unutmuş. Yokuşu tırmanırken bagaj kapağı her tümsekte açılıp kapanıyor. Lacivert yağmurluğun kolu dışarı sarkıyor.', 'orhana_hayri'],
    [N, 'Feride’nin kolunu tutup yürüyorsun. Orhan arkanızdan bir şey söylüyor; duymuyorsunuz. Duymamaya karar veriyorsunuz. Feride yokuşun yarısında dönüp bakmadan soruyor: “Gitti mi?” Gitmedi. Arabasının yanında durmuş, sizi izliyor.', 'feride_cekildi'],
    ['feride', 'Bir adamın arkamdan bakışını sırtımda hissetmeyi otuz yıldır bilirim. Pencereden yalıya bakarken hep sırtımda biri vardı sanırdım. Meğer annem. Bu başka. Bu soğuk.', 'feride_cekildi'],
    [N, 'Yokuşun başında Feride’nin evi. Aslan başlı tokmak kapının ortasında, ağzında bir halka. Altındaki kilidin etrafında, pirincin üstünde, ince, taze bir çizik. Feride görmüyor. Sen görüyorsun.']],
    next: 'g6' },

  g6: { set: 'kuzguncuk_oda', bolum: 'Öğleden sonra', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride’nin evinde mavi defter masanın üstünde, iki halının yanında. N düğümlü ve L düğümlü. İki merdiven. İki beyaz basamak. Ve bir defter.', 'l_hali_aldi'],
    [N, 'Feride’nin evinde mavi defter masanın üstünde, N düğümlü halının yanında. Merdiven, beyaz basamak. Ve bir defter.', '!l_hali_aldi'],
    [N, 'Feride defteri bir kez daha açıyor. Son sayfayı. Aferin. Parmağını kelimenin üstünde tutuyor.'],
    [N, 'Pencereden yalının bahçesi görünüyor. Kuru havuz, gül ağacı, kulübenin sönük bacası. Salih’siz bahçe bir masa örtüsü kaldırılmış bir sofra gibi; her şey yerinde ama bir şey eksik.'],
    ['feride', 'Bu sayfayı ne zaman yazmış? Ben doğduktan sonra. “Kızımsa” diyor. Bir gün buraya inmiş. Yan evden. Gece. Ben uyurken. Elli yıl sonra kendi hapsine inmiş, bana bir not yazmış.'],
    ['feride', 'Annem derdi ki “Ben bu mahallede kimseye borçlu değilim.” Ben de inanırdım. Meğer bütün mahalleye bir şey borçluymuş. En çok o eve. Bir de kendine.'],
    [N, 'Annesinin adını ona sen söylemiştin. Bir çırpıda. Bu öğleden sonra Feride o çırpıya, o hıza minnet duyuyor gibi. Yavaş bir gerçek bu kadar ağır olmazdı, diyor.', 'feride_soyledi'],
    [N, 'Annesinin adını ilk kez sesli söylerken beklemiştin. Bu öğleden sonra Feride yine bir şey söylemek istiyor; yine bekliyorsun.', 'feride_bekledi'],
    [N, 'Kutuları birlikte karıştırmıştınız. Karnesindeki dalgalar. Feride o karneyi bulup getiriyor, mavi defterin yanına koyuyor. Aynı L.', 'birlikte_aradi'],
    ['feride', 'Bir kuzenim var. Elli yaşına yaklaşmış bir kuzen. Bir mahzende. Bana piyano öğretmiş. Ben ona otuz yıl bir pencereden baktım. Ona ne diyeceğim şimdi? Merhaba kuzen? Halan benim annem?'],
    [N, 'Gülüyor. Sonra gülmüyor. Defteri kapatıyor. Elini defterin üstüne koyuyor, Salih’in İsmail’in defterine yaptığı gibi.'],
    ['feride', 'Bir de Tayfun. O da benim kuzenim, değil mi? Necdet’in oğlu. Annemi kilitleyen adamın oğlu. Annem bu yüzden hiç bayram yapmadı. Bayram akrabalar içindir.']],
    ipucu: 'Feride bir aileye kavuşuyor ve bir aileyi kaybediyor. Ona yol gösterirsen bir buluşma, temkin önerirsen bir sır, sarılırsan yalnızca bir an kazanırsın.',
    choices: [
      { t: '“Bu akşam Nermin’e git. Kuzen olarak. Ben de yanınızda olurum.”', to: 'g6a', set: 'kuzen_bulusma', guven: { feride: +1 } },
      { t: '“Şimdilik kimseye söyleme. Tayfun öğrenirse tehlikeli.”', to: 'g6a', set: 'feride_gizli' },
      { t: 'Bir şey deme. Kalk, ona sarıl.', to: 'g6a', set: 'feride_sarildi', guven: { feride: +1 } }] },

  g6a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Bu akşam mı? Ne giyeceğim? Bir kuzenle ilk kez tanışırken ne giyilir? Elli yıllık bir sırla tanışırken?', 'kuzen_bulusma'],
    [N, 'Feride dolabının önünde duruyor. Bir kazak çıkarıyor, geri koyuyor. Bir başkası. Sonra en dipten bir hırka çıkarıyor. Koyu kırmızı, el örgüsü, eski. Annesinin hırkası. Onu giyiyor.', 'kuzen_bulusma'],
    ['feride', 'Haklısın. Tayfun. Bir kâğıtta Leman’ın kızı yazarsa, bir avukatın gözünde ben de bir “hak iddia eden” olurum. Nermin gibi. Bir sarnıca konacak kadar.', 'feride_gizli'],
    [N, 'Feride defteri kitaplığa, sözlüklerin arkasına koyuyor. Dikiş kutusunun yanına. Sonra kitaplığın önüne bir sandalye çekip oturuyor. Bir bekçi gibi.', 'feride_gizli'],
    [N, 'Kalkıp ona sarılıyorsun. Feride bir an kaskatı kalıyor. Sonra gevşiyor. Başını omzuna bırakıyor. Annesinin lavantası saçlarında.', 'feride_sarildi'],
    ['feride', 'Bir dakika daha. Annem hiç sarılmazdı. Hiç. Bunu hep kendime söylerdim, onu suçlamak için. Bugün anlıyorum. Bir sarnıçta yedi gün üşüyen biri, sonra kimseye sarılamaz. Kollarını açamaz.', 'feride_sarildi'],
    [N, 'Feride geri çekilmiyor. Sen de. Pencereden yalının karanlık gövdesi bakıyor. Bir dakika. İki. Feride sonunda başını kaldırıyor. Yüzü yüzüne çok yakın. Bir şey diyecek. Demiyor. Gülümsüyor.', 'feride_sarildi'],
    [N, 'Akşam iniyor. Yalının bahçesinde Nermin’in saatine bir saat var. Kayıkhaneden çıkıp gülün dibine kadar yürüdüğü saate.']],
    next: 'g7' },

  g7: { set: 'mahzen', bolum: 'Akşam', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Nermin’in odası. Soba yanıyor. Tezgâhın önünde iki tabure. Bir üçüncüsü getirilmiş, eski bir sandık. Feride sandığa oturuyor.', 'kuzen_bulusma'],
    [N, 'Nermin bir şey biliyor. Feride’nin hırkasına bakıyor. Koyu kırmızı, el örgüsü. Bakıyor ve bir şey anlıyor. Annesinin hırkasını giymiş bir kuzen.', 'kuzen_bulusma'],
    ['nermin', 'Feride. Küçük Feride. Bana şarkı söyleyen. O hırka... onu halam örmüş olmalı. O ilmekler. Annem de öyle örerdi. Halamdan öğrendim derdi.', 'kuzen_bulusma'],
    [N, 'Feride bir şey söylemiyor. Nermin’in elini tutuyor. İki kuzen, bir tezgâhın önünde, ellerini birbirine kenetlemiş. Kırk yıl bir bahçe duvarının iki yanında. Şimdi bir taburenin iki ucunda.', 'kuzen_bulusma'],
    [N, 'Nermin’in odası. Feride kapının eşiğinde. İçeri girmek istiyor. Ama girmiyor. Sana bakıyor. Kimseye söyleme demiştin. Bu odaya girmek de söylemek demek.', 'feride_gizli'],
    [N, 'Nermin’in odası. Feride tezgâhın yanında. Gözleri kızarık, yüzü yıkanmış. Nermin ona bakıyor. Bir şey soracak, sormuyor. Bir bardak çay uzatıyor.', 'feride_sarildi'],
    [N, 'Mavi defter tezgâhın üstünde açık. Son sayfa. Kızların sesinin çıktığı yer.'],
    ['nermin', 'Kızların sesi. Bu evde kızların sesi nereden çıkar? Üç yer biliyorum. Hepsini ben kullandım. Halam da kullanmış olmalı.'],
    ['nermin', 'Bir: basamağın zili. Biri basarsa çalar. Halam yaptı onu, demek. İki: tezgâh. Yirmi bir vuruş buradan başlar. Üç: piyano. Tel. Sesim yukarıda oradan çıkar.'],
    [N, 'Bir zil, bir tezgâh, bir piyano. Leman çıktığı yere demiş. Başladığı yere değil.'],
    [N, 'İlk akşam piyanonun sessiz tuşuna basmıştın. Ses vermemişti. İçeriden, çok derinden, metal bir şeyin gerildiğini duymuştun.', 'piyano_caldi'],
    [N, 'İlk gece piyanonun içine bakmıştın. Tel, çekiç, parlamış bir oluk. Bir şeyin binlerce kez sürtündüğü yer.', 'tel_buldu'],
    [N, 'Halasını sormuştun Nermin’e. Bir fotoğraf ters çevrilmiş bir çerçevede, demişti. Babasının masasında. O masa salonda mıydı? Piyanonun yanında mı?', 'lemani_sordu']],
    ipucu: 'Üç ses, üç yer. Leman birini seçti. Sen birini seçeceksin. Yanlış yer de sana bir şey gösterecek.',
    choices: [
      { t: 'Piyanoya çık. Sessiz tuşun altına bak.', to: 'g7a', set: 'piyano_tahmin', guven: { iz: +1 } },
      { t: 'Üçüncü basamağın zilini incele.', to: 'g7a', set: 'zil_tahmin' },
      { t: 'Nermin’in tezgâhını, eski kirişlerini yokla.', to: 'g7a', set: 'tezgah_tahmin' }] },

  g7a: { set: 'mahzen', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Yukarı, salona çıkıyorsun. Piyanonun kapağını kaldırıyorsun. Fener elinde. Sessiz tuşun çekici. Tel. Telin geçtiği oluk. Çekicin altındaki ahşap rayda küçük, pirinç bir levha. Üstünde kazınmış iki harf. S.H. Ve bir yıl. 1951.', 'piyano_tahmin'],
    [N, 'Levhanın kenarında saç kadar ince bir aralık. Bir kapak. Tırnağını sokuyorsun; kımıldamıyor. Bıçağın ucunu sokuyorsun; kımıldamıyor. Kilit yok. Kulp yok. Bir mekanizma var. Neyle açılır, bilmiyorsun.', 'piyano_tahmin'],
    [N, 'Tele dokunuyorsun. Tel gergin. Aşağıda, Nermin’in odasında bir yere bağlı. Tel çekildiğinde çekiç kalkıyor. Belki çekiç kalkınca bu levha da...', 'piyano_tahmin'],
    [N, 'Üçüncü basamağı kaldırıyorsun. Zilin teli. Duvara giriyor. Feneri duvara tutuyorsun. Telin girdiği deliğin yanında, harcın içinde, pirinç bir halka. Üstünde iki harf. S.H. Tel halkadan geçip yukarı, salona doğru gidiyor.', 'zil_tahmin'],
    [N, 'Zilin teli ile piyanonun teli aynı yere gidiyor. Duvarın içinde bir yerde buluşuyorlar. Bu evin bütün telleri, sonunda, o salona, o piyanoya çıkıyor.', 'zil_tahmin'],
    [N, 'Tezgâhın kirişlerini tek tek yokluyorsun. Eski, kalın, cevizden. Bir kirişin altında kazınmış bir harf. N. Bir başkasında L. Ve en altta, ötekilerden eski: S.', 'tezgah_tahmin'],
    ['nermin', 'Bu tezgâh babaannemin annesinden. Saadet Hanım’dan. Sonra halama, sonra anneme, sonra bana. Ama ses burada başlar. Halam “çıktığı yer” demiş. Benim sesim burada çıkmaz. Burada doğar. Yukarıda çıkar.', 'tezgah_tahmin'],
    [N, 'Hep aynı yere varıyorsun. Salon. Piyano. Sessiz tuş. Leman kâğıdı oraya koymuş. Ama nasıl açılır? Kim açar?'],
    ['nermin', 'Teli çekmek lazım. Aşağıdan. Benim her gece çektiğim gibi. Belki halam bunu bilerek yaptı. Kâğıdı alacak olan, aşağıdaki kız olmalı. Yukarıdaki değil.'],
    [N, 'Odanın sobasında bir odun kayıyor. Kıvılcımlar kapağın aralığından fışkırıp sönüyor. Üçünüz de aynı anda soba kapağına bakıyorsunuz; sonra yine birbirinize.'],
    [N, 'Feride piyanonun kapağına, çekice, pirinç levhaya bakıyor. Sonra Nermin’e. Bir şey anlıyor.'],
    ['feride', 'Bir kız aşağıdan çekecek. Bir kız yukarıdan çalacak. Annem bana bir şarkı öğretmedi ama sen öğrettin, Nermin. Annem de sana öğretmişti. O şarkının içinde o tuş var mı?'],
    [N, 'Nermin bir an düşünüyor. Sonra başını sallıyor. Yavaşça. Gözleri dolu.'],
    ['nermin', 'Var. Son nota. Hep o notayla biterdi. Ben de hiç çalamazdım, tuş ses vermezdi. Halam şarkıyı o tuşla bitirmiş. Bitmesin diye.']],
    next: 'g8' },

  g8: { set: 'yali', bolum: 'Gece', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Gece yarısına bir saat var. Kerem yalının kapısında. Arabadan inmiş, kapıyı çalmadan, ellerini ceplerine sokmuş, bekliyor. Işık yanınca bile çalmıyor. Sen açıyorsun.'],
    [N, 'Bahçede rüzgâr dönmüş. Lodos. Kulübenin damındaki teneke bir kez tıkırdıyor, sonra susuyor. Salih burada olsaydı kalkıp çivisini çakardı.'],
    [N, 'Kerem’in yüzü yorgun. Ceketi bir beden büyük. Elinde hiçbir şey yok. İlk kez elleri boş geliyor.'],
    ['kerem', 'Bir şey söylemem lazım. Sabahtan beri söylemem lazım. Söylemezsem bu gece uyuyamam, söylersem belki hiç uyuyamam.'],
    ['kerem', 'İlk hafta. Tayfun Bey beni yemeğe çağırmıştı, hatırlıyor musun? Gitmedim demiştim. Gittim. İlk hafta gittim. Bir kere.'],
    ['kerem', '“Evde hak iddia edecek biri var mı?” dedi. Ben de güldüm. Bekçi her sabah mahzene bir tepsi indiriyor dedim. Basamağın altında bir kutu var dedim. Eğlenceli bir hikâye diye anlattım. Kedi sanıyordum. Herkes kedi sanıyordu.'],
    ['kerem', 'Sonra her şey başladı. Mimar. İzler. Salih Usta’nın kalbi. Ben başlattım. Bir yemekte. Bir eğlenceli hikâyeyle.'],
    [N, 'Mesajı zaten okumuştun. Kerem bunu biliyor. Yine de anlatıyor. Bir yarayı başkası görmüş olsa da kendi eliyle açmak isteyen biri gibi.', 'kerem_yuzles'],
    [N, 'Mesajı gizlice okumuştun. Kerem bilmiyor. Ya da biliyor. Bu itiraf ikinizin arasında çift kat bir şey oluyor; o anlatıyor, sen zaten biliyorsun, ikiniz de susuyorsunuz.', 'keremi_izledi'],
    [N, 'Sabah kahvesini güzel bulmuştun. Telefonuna bakmamıştın. Kerem bu itirafı o yüzden yapıyor belki. Bir güveni hak etmek için önce kırmak gerekirmiş gibi.', 'kereme_guven'],
    [N, 'Kerem’e hastanede bir iş vermiştin. Teras’ı araştır. Belki bu yüzden bu gece buradadır. Bir işin ortasında, önce kendi kirini temizlemek isteyen biri.', 'kerem_arastir'],
    ['kerem', 'Komisyon. Annemin evi. Tayfun Bey her mesajda yazıyor. Komisyonun güvende. Ben bir kere bile cevap vermedim. Ama silmedim de. Neden silmedim, bilmiyorum.']],
    ipucu: 'Kerem kapında, elleri boş. Affedersen bir dost, soğuk kalırsan bir mesafe, ona bir iş verirsen bir ortak kazanırsın.',
    choices: [
      { t: '“Anlattığın için sağ ol. Geç, otur.”', to: 'g8a', set: 'kerem_affedildi', guven: { kerem: +1 } },
      { t: '“Salih Usta hastanede, Kerem. Bir hikâye yüzünden.”', to: 'g8a', set: 'kerem_soguk', guven: { kerem: -1 } },
      { t: '“Düzeltmenin bir yolu var. Teras’ı ve Tayfun’u bul. Belgeyle.”', to: 'g8a', set: 'kerem_gorev', guven: { kerem: +1 } }] },

  g8a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kerem içeri giriyor. Piyanonun taburesine oturuyor. Bir şey diyecek, ağlamaya başlıyor. Sessiz, kısa. Ellerini yüzüne bastırıyor. Sonra kaldırıyor. Gözleri kızarık ama gülüyor.', 'kerem_affedildi'],
    ['kerem', 'Bir haftadır ilk kez nefes alıyorum. Annem derdi ki suçunu söyleyen yarı temizlenir. Öbür yarısını sen temizledin.', 'kerem_affedildi'],
    [N, 'Kerem’in yüzü düşüyor. Başını sallıyor. Bir şey söylemiyor. Kapının eşiğinde, içeri girmeden, bir süre öyle kalıyor.', 'kerem_soguk'],
    ['kerem', 'Haklısın. Bir hikâye yüzünden. Ben hikâyeleri severim. Evlerin hikâyelerini. İlk kez bir hikâye birini hastaneye soktu. Bunu biliyorum. Bilmeye devam edeceğim.', 'kerem_soguk'],
    [N, 'Arabasına yürüyor. Kapıyı açıyor, binmiyor. Kapının üstüne dirseklerini dayayıp yalıya bakıyor. Biraz sonra motor çalışıyor ama araba yokuşun başında duruyor. Gitmiyor.', 'kerem_soguk'],
    [N, 'Kerem’in gözleri parlıyor. Bir iş. Bir dosya. Bildiği bir şey. Cebinden telefonunu çıkarıp Zeynep’in adını buluyor.', 'kerem_gorev'],
    ['kerem', 'Teras’ın ortakları. Tayfun’un şirketleri. Orhan’ın teknesinin ruhsatı. Bir de... Tayfun’un mesajlarını silmeyeceğim. Hiçbirini. Bir avukatın işine yarar. Belki bu yüzden silmemişim.', 'kerem_gorev'],
    ['kerem', 'Zeynep yarın sabah büroda. Gel benimle. Ve annemin yanına da uğramamız lazım. Annem seni görmek istiyor. Bir haftadır senden bahsediyorum. Sesimden anlamış bir şeyleri.', 'kerem_gorev'],
    [N, 'Bahçe kapısının önünde, iskele yönünde bir şey kıpırdıyor. Kerem de görüyor. Bir gölge değil. Feride’nin evinin camında bir ışık. Feride’nin evi boş. Feride saatlerdir bu yalıda, mahzende, kuzeniyle.'],
    [N, 'Kerem gözlerini kısıp bakıyor. “Feride’nin evinde kimse yok” diyor. “Değil mi? Kimse yok.” Cümleyi ikinci kez söylerken sesi inceliyor.'],
    [N, 'Işık bir pencereden ötekine geçiyor. Bir el feneri. Feride’nin evinin içinde biri dolaşıyor.']],
    next: 'g9' },

  g9: { set: 'kuzguncuk_oda', bolum: 'Gece yarısı', mood: 'gergin', on: ['feride', 'kerem'], son: true, lines: [
    [N, 'Mahzenden Nermin’in sesi yükseliyor. Merdivenin başına kadar gelmiş. “Ne oldu?” diye bağırıyor. Otuz yılda ilk kez bir soruyu bağırarak soruyor. Cevap veremiyorsunuz; koşuyorsunuz.'],
    [N, 'Feride önde koşuyor. Bahçe duvarını aşıyor. Lastik çizmeleri çamurda kayıyor. Kerem arkasından, sen arkasından.'],
    [N, 'Yokuşta, yalının köşesinde, beyaz bir araba farlarını yakmadan hareket ediyor. Arka camında bir yelken çıkartması. Yokuşun öbür tarafından, Sevim Hanım’ın kırk yıl dolandığı yoldan, karanlığa karışıyor.'],
    [N, 'Feride’nin kapısı aralık. Kilidin etrafında taze çizikler. Biri ince bir aletle kilidi oynatmış. Feride kapıyı itiyor. İçerisi karanlık. Işık düğmesine basıyor.'],
    [N, 'Oda dağınık. Kitaplar yerlerde. Sözlükler açık, yüzüstü, sırtları kırık. Halı köşesinden kaldırılmış, altına bakılmış. Masanın çekmeceleri yere boşaltılmış.'],
    [N, 'Annesinin kutuları. Hepsi açık. Fotoğraflar yerde, bir rüzgârla savrulmuş gibi. Ama bir rüzgâr seçerek savurmaz. Çengelköy kutusu boş. L. 1969 yok. Çengelköy iskelesindeki genç kadın yok. Sevim’in nüfus fotokopisi yok.'],
    [N, 'Biri Leman’ın her fotoğrafını almış. Yalnızca onunkileri. Feride’nin karnesi yerde, dalgaları ve L’leriyle. Onu almamış. Okumamış. Bir karnenin içinde bir anne aranmaz.'],
    [N, 'Mavi defter. Kitaplığın sözlüklerin arkasında. Feride kitaplığa koşuyor. Sözlükler yerde. Arkası boş. Feride’nin dizleri bükülüyor.', 'feride_gizli'],
    [N, 'Mavi defter Nermin’in odasında, tezgâhın üstünde. Feride onu orada bıraktı. Bu gece bir kuzene gitmek, bir defteri kurtardı.', '!feride_gizli'],
    [N, 'Dikiş kutusu yerde. Kapağı kırılmış. Yumaklar halının üstüne dağılmış. Kadife bölme boş. Anahtar zaten burada değildi. Ama biri onu burada aramış.'],
    ['feride', 'Annem. Annemi çaldılar. Fotoğraflarını. Kırk yıl bu evde yaşadı. Kimse onu tanımadı. Şimdi tanıyan biri gelip onu götürdü.'],
    [N, 'Kerem telefonunu çıkarıyor. Polisi arayacak. Feride elini telefonun üstüne koyuyor. Başını sallıyor. Hayır. Polis gelirse sorular gelir. Sorular gelirse bir mahzen, bir sarnıç, bir kadın. Tayfun’un istediği her şey.'],
    [N, 'Odanın öbür ucunda, pencerenin yanında, Feride’nin aynası. Eski, gümüş çerçeveli, annesinden kalma. Aynaya bakıyorsun. Kendi yüzün. Arkanda Feride, Kerem, dağınık oda.'],
    [N, 'Ve aynanın camının üstünde, tam ortada, yüzünün olduğu yerde, bir daire. Kalın, kesin, tek bir hareketle çizilmiş. Mavi.'],
    [N, 'Üçüncü basamaktaki daire. Bir ölçü noktası. Bir koordinat. Bu gece birisi Feride’nin evini de bir plana işledi.'],
    [N, 'Kerem aynaya bakıyor. Yüzü bembeyaz. Bir şey fısıldıyor. “Bunu ben yaptım. Bir yemekte. Bir hikâyeyle.”', 'kerem_soguk'],
    [N, 'Kerem aynaya bakıyor. Sonra telefonuna. Zeynep’e bir mesaj yazıyor. Kısa. “Yarın sabah yedide. Acil.” Gönderiyor. Elleri titremiyor.', '!kerem_soguk']],
    gelecek: 'Gelecek bölüm: Kerem’in Annesi. Biri Leman’ı Feride’nin evinden çaldı. Ama asıl kâğıt hâlâ bir piyanonun içinde. Ve yabancının listesinde sıradaki yer orası olabilir.' }
} };
