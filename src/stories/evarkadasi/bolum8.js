import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 8: "Yarım Kalan Önlük"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Hülya Hanım kapıda. Tolga onu dün kefil olarak aramış: "Kızınız kiracı olarak sözleşmeyi ihlal ediyor, evde kaçak bir çocuk
// var; şu kâğıdı imzalarsanız kefaletten kurtulursunuz." Hülya'nın Kaan'la karşılaşması. Hastane: Ece'nin itirafı, Dr. Selim.
// Hastane bahçesinde Hülya'nın kendi yarım kalmış hayali. Gece Fırını'nda Cemal Abi ve Hülya. Merdivende Tolga, imza kâğıtlarıyla;
// Saniye Teyze'nin defteri. Gece çatı arası. Bölüm, Nevzat Bey'in kızından gelen telefonla biter: Nevzat Bey hastanede.
//
// Mekânlar: ev (ev içi), apartman (çatı arası gece), hastane (acil girişi ve bahçe), sokak (Yeldeğirmeni, Gece Fırını), apartman (merdiven).
// Önceki bölümlerden okunan bayraklar: gercek_plan, selim_plan, karsila_plan, anneyi_ara, kaan_karar, kaan_inan, kaan_bilmem,
//   salon_kal, cati_kal, umut_sor, saniye_tanik, ilan_kaydet, sardunya, kaan_sahne, tolga_foto, iz_foto, izmir_evet, izmir_hayir.
// Bu bölümün bayrakları:
//   kira_durust / hulya_otur / ece_anlatsin     Hülya'nın ilk sorusuna
//   aile_alan / yaninda_kal / kaan_balkon      aile karşılaşırken
//   selim_haber / el_tut2 / canta_tasi         hastaneye giderken
//   hulya_takip / ece_kal / kaan_git           itiraftan sonra
//   ece_ovgu / dekanlik / tolga_anlat          Hülya'yla bahçede
//   ekmek_yap / firin_birak / cemal_tanistir   Gece Fırını'nda
//   imzalama / ilan_goster / leyla_ara         merdivende Tolga ve kâğıtlar
//   saniye_oku / kapi_goster / nevzat_cagir    Tolga'nın tehdidinden sonra (saniye_oku: 10. bölüm okur)
//   cati_umut / cati_ege / cati_yalniz         çatıda gece (9. bölüm okur)

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'ev', mood: G, bolum: 'Bölüm 8 · Yarım Kalan Önlük', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, '“Siz kimsiniz? Bu evin kirası kaç?” Hülya Hanım bunu sorarken tepsiyi bırakmıyor; gözleri sende, ama tepsinin kenarını tutan parmakları bembeyaz kesilmiş.'],
      [N, 'Topuzu sıkı, rujü taze, kahverengi mantosu ütülü; bütün gece otobüste oturmuş bir kadın böyle görünmez. Hülya Hanım otobüsün tuvaletinde baştan hazırlanmış olmalı, bir savaşa gider gibi.'],
      [N, 'Ece’nin önünde duruyor ama ne Ece’ye ne Kaan’a bakıyor; sana bakıyor, çünkü tanımadığı birine sormak daha kolay. Kimse bir annenin önce yabancıya sorduğunu fark etmez; sen ediyorsun.'],
      [N, 'Ece’nin üstünde kolları uzun gelen Selim’in önlüğü var, göğüs cebinde Selim’in kalemi. Hülya Hanım önlüğü görünce gözleri bir an yumuşuyor, sonra Kaan’ı görüyor ve o yumuşaklık bir anda kayboluyor.', 'selim_plan'],
      [N, 'Ece’nin üstünde kolları unlu yeşil hırka var; Hülya Hanım kızının hiç giymediği bir rengi görüyor, sonra unu. Bir şey anlamıyor, daha doğrusu anlamamak için büyük bir çaba harcıyor.', 'gercek_plan'],
      [N, 'İskeleye gitmek için montunu giymiştin ama Hülya Hanım doğruca kapıya geldi. Montun hâlâ sırtında, Ece’nin verdiği fotoğraf cebinde; fotoğraftaki kadın tam karşında duruyor.', 'karsila_plan'],
      [N, 'Kaan Ece’nin arkasında, kapüşonlu, başında mavi bere, kırmızısı elinde. Annesini görünce bir adım geri gidiyor, sonra kendini durdurup bir adım öne çıkıyor; ayakkabılarını giymemiş, çoraplarıyla.'],
      [N, 'Dün Karaköy iskelesinde annesini aramış ve yalnızca “Anne” diyebilmişti. Şimdi annesi karşısında ve Kaan yine yalnızca o kelimeyi söyleyebiliyor: “Anne.”', 'anneyi_ara'],
      [N, 'Kaan bir ay boyunca annesini aramadı; numarasını buzdolabına yapıştırdı ama aramadı. Annesi onu bir videodan, bir barda, ablasının yanında buldu; şimdi Kaan’ın yüzünde bir özür var, ama bir kelimesi yok.', '!anneyi_ara'],
      ['hulya', 'Dün akşam bir adam aradı beni. Tolga Ersoy. Ev sahibinin vekiliymiş. Kefil olduğum için aramış. “Kızınız sözleşmeyi ihlal ediyor” dedi. “Evde kaçak bir çocuk barındırıyor. Kira ödenmiyor. Otuz sekiz bin borç doğacak.”'],
      ['hulya', '“Bir kâğıt imzalarsanız kefaletten kurtulursunuz” dedi. Ben önce dolandırıcı sandım. Sonra Kaan aradı. Ya da video. Sonra anladım ki kaçak çocuk benim çocuğum. Şimdi soruyorum. Kirası kaç bu evin?'],
      [N, 'Hülya Hanım bütün bunları sesini hiç yükseltmeden, bir öğretmenin tahtaya dikte yazdırması gibi söylüyor, her cümleden sonra bir nefes. Arkasında, merdiven boşluğunda, Saniye Teyze’nin kapısı bir parmak aralanıyor; tabii ki.'],
      [N, 'Tolga Hülya Hanım’ı, bir kefili, bir anneyi gece aramış. Ece bunu duyunca bir adım geri gidip kapı kasasına yaslanıyor: “Annemi” diyor, “annemi aradı.”'],
      [N, 'Kaan “Anne, kapüşonlu...” diye başlıyor, ama Hülya Hanım ona değil, hâlâ sana bakıyor ve Kaan susuyor. Bir ay sonraki ilk cümlesini annesinin bakmadığı bir anda söylemek istemiyor.'],
      [N, 'Ece’nin dudakları kıpırdıyor ama ses çıkmıyor. Bir buçuk yıl boyunca her sabah sekizde bu kadına “yorucu” dedi; şimdi kadın kapısında ve Ece’nin ağzında ne “yorucu” ne de başka bir kelime var.'],
      [N, 'Tepsi hâlâ Hülya Hanım’ın elinde ve folyonun altından börek değil, başka bir sıcak koku geliyor; içli köfte belki. Bursa’dan, bir gece otobüsünde, bir kucakta taşınmış.']],
      ipucu: 'Bir annenin ilk sorusuna rakamla cevap vermek dürüsttür. Oturtmak onu biraz yumuşatır. Ece’ye bırakmak ise ona kendi kapısını açtırır.',
      choices: [
        { t: '“On sekiz bin. İkiye bölüyoruz. Tolga otuz sekiz istiyor. Yasaya aykırı.”', to: 'h1', set: 'kira_durust' },
        { t: '“Hülya Hanım, içeri buyurun. Önce oturun. Bir kahve yapayım.”', to: 'h1', set: 'hulya_otur', guven: { ece: +1 } },
        { t: 'Ece’ye dön: “Sen anlat. Ben buradayım.”', to: 'h1', set: 'ece_anlatsin', guven: { ece: +1 } }] },

    h1: { set: 'ev', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Hülya Hanım rakamı tekrarlıyor: “On sekiz, ikiye bölünce dokuz.” Kafasında bir intern maaşıyla bir eczacı karısının bütçesini karşılaştırıyor, sonra “Otuz sekiz” diyor, “hangi yasa buna izin verir?” Hiçbir yasa.', 'kira_durust'],
      [N, 'Hülya Hanım içeri girip tepsiyi tezgâha, annenin börek tepsisinin durduğu yere bırakıyor ve mantosunu çıkarmadan oturuyor. Yaptığın kahveyi alıyor ama içmiyor; yalnızca ellerini ısıtmak için tutuyor.', 'hulya_otur'],
      [N, 'Ece sana bakıyor, sen başını sallıyorsun ve Ece derin bir nefes alıyor: “Anne, içeri gel. Her şeyi anlatacağım. Ama önce Kaan’a sarıl. O bir aydır bunu bekliyor.”', 'ece_anlatsin'],
      [N, 'Hülya Hanım sonunda Kaan’a dönüyor. Bir ay, bir kayıp ilanı, bir polis karakolu, bir video; ve şimdi Kaan karşısında, çorapla, bir kapüşonlunun içinde.'],
      [N, 'Kaan bir şey söylemek için ağzını açınca Hülya Hanım elini kaldırıyor ve Kaan susuyor. Ama Hülya Hanım elini indirmiyor; onu Kaan’ın yüzüne götürüp avucunu yanağına koyuyor ve bir süre öyle kalıyor.'],
      [N, 'Hülya Hanım eşiği geçip ayakkabılarını çıkarıyor ve ayakkabılığa bakıyor: kızının topukları hizalı ayakkabıları, oğlunun burnu tutkallı spor ayakkabıları. Kendininkileri yanlarına, topukları aynı hizada diziyor; bunu kim kime öğretmiş, belli.'],
      [N, 'Sonra Hülya Hanım’ın eli Kaan’ın yanağından saçına kayıyor; bereyi çıkarıp saçını düzeltiyor. Bir anne bir ayın kaybını saç düzelterek telafi edebilir mi? Deniyor.'],
      ['hulya', 'Zayıflamışsın. Yemek yemiyor musun? Bu kapüşonlu senin değil. Kimin bu? Ayakkabın nerede? Neden çorapla duruyorsun? Bir ay. Bir ay, Kaan.'],
      [N, 'Kaan cevap vermiyor ama annesinin elini saçından alıp bir ayda büyümüş iki elinin arasına koyuyor. Hülya Hanım elinin tutulmasına izin veriyor, ki bunu kimseye izin vermezdi.'],
      [N, 'Ne Kaan ağlıyor ne Hülya Hanım; ikisi de aynı yüzü, Ece’nin yüzünü yapıyor, ağlamamak için çok çalışan bir yüz. Bu aile ağlamaz, bu aile yüzünü düzeltir.'],
      [N, 'Hülya Hanım bir an evin içine bakıyor: mavi kadife perdeler, yüksek tavan, balkondaki sardunyalar ve duvarda bir zamanlar tablo asılı olan açık renkli dikdörtgen. Bir anne kızının yaşadığı yeri ilk kez görüyor.'],
      [N, 'Kaan bir ay boyunca bu evde neredeyse hiç yalnız kalmadı, kanepede, ablasıyla senin arandaki salonda uyudu. Hülya Hanım kanepedeki yün kazağa, yastığa ve ilaç kutusuna bakıp anlıyor.', 'salon_kal'],
      [N, 'Kaan bir ay boyunca çatıda uyudu. Hülya Hanım koridordan yukarı çıkan uzatma kablosunu görüp “O ne?” diye soruyor; Kaan “Benim odam, çatıda” diyor ve Hülya Hanım’ın yüzü bir anda çöküyor.', 'cati_kal'],
      [N, 'Kaan bir ay boyunca bazı geceler çatıda, sonra yan dairede, bir ses teknisyeninin sessiz odasında uyudu. Hülya Hanım “bir yabancının evinde” diye duyuyor ve yüzü geriliyor; Kaan hemen ekliyor: “İyi biri, anne. Kimyon koyuyor.”', 'umut_sor'],
      [N, 'Kaan ilanını gördüğünde bir gün düşüneceğini söylemiş, sonra annesinin numarasını buzdolabına yapıştırmıştı; düşündüğü şey buydu. Hülya Hanım numaraya, oğlunun yazısıyla yazılmış kendi numarasına bakıyor.', 'kaan_karar'],
      [N, 'Ece kapı kasasında, önlüğü ya da hırkasıyla, annesiyle kardeşini izliyor ve bir adım bile atamıyor. Sonra sana bakıyor; bu ailenin ortasında, bir koridorda, iki kapının arasında sen de duruyorsun.']],
      ipucu: 'Bir ailenin ilk dakikası kutsaldır. Çekilmek saygıdır. Yanında kalmak bir el uzatmaktır. Kaan’ı balkona çıkarmak ise annesiyle ablasına bir an verir.',
      choices: [
        { t: 'Sessizce mutfağa çekil. Kapıyı arala, kapama.', to: 'h2', set: 'aile_alan' },
        { t: 'Ece’nin yanına geç. Omzunu omzuna değdir.', to: 'h2', set: 'yaninda_kal', guven: { ece: +1 } },
        { t: '“Kaan, gel. Balkona çıkalım. Sardunyaları göster annene sonra.”', to: 'h2', set: 'kaan_balkon', guven: { kaan: +1 } }] },

    h2: { set: 'ev', mood: G, on: ['hulya', 'ece'], lines: [
      [N, 'Mutfağa çekilip kapıyı aralık bırakıyorsun ve Hülya Hanım’ın tepsisinin folyosunu kaldırıyorsun: içli köfte, hepsi aynı boy, aynı şekil, aynı sabır. Bir gecede yapılmış tam kırk tane; bu da bir çeşit mektup, sadece okunmuyor, yeniyor.', 'aile_alan'],
      [N, 'Ece’nin omzu omzuna değiyor; kıpırdamıyor ama bir parmak sana yaslanıyor. Hülya Hanım kızının bir yabancıya yaslandığını görüyor ve bir şey söylemiyor; yalnızca gözleri kısılıyor, tipik bir anne gözü.', 'yaninda_kal'],
      [N, 'Balkonda Kaan sardunyaları gösteriyor: “Bunlar Melahat teyzenin. Ölmüş, ama bunlar ölmüyor. Her sabah suluyoruz.” İçeriden Ece’nin alçak, uzun sesi geliyor; bir itiraf uzun sürer.', 'kaan_balkon'],
      [N, 'Kaan, tıpkı Nevzat Bey gibi, parmağını bir saksının toprağına değdiriyor; nemli, biri bu sabah sulamış. Sana bakıyor: “Annem çiçek sever. Babam alerjisi var diye eve sokmaz, annem balkonda yetiştirir. Gizli.”', 'sardunya'],
      [N, 'Mutfaktaki saat tıkırdıyor, buzdolabı Umut’un hayalet dediği uğultusuyla uğulduyor; bu evin sesleri bir anneyle bir kızın arasındaki sessizliği dolduruyor. Kaan farkında olmadan saatin tıkırtısına ayağıyla eşlik ediyor.'],
      [N, 'İçeriden Ece’nin sesi geliyor ama ne dediğini duyamıyorsun. Sonra Hülya Hanım bir şey söylüyor, Ece susuyor; sandalye gıcırdıyor, Hülya Hanım ayağa kalkıp mantosunu düzeltiyor.'],
      ['hulya', 'Ben bunu burada konuşmayacağım. Bir mutfakta, ayakta, bir yabancının önünde. Sen bana bir şey göstereceksin. Bir buçuk yıl, her sabah sekizde, “yorucu” dedin. Göster bana o yorgunluğu. Hastaneni göster.'],
      [N, 'Hülya Hanım buzdolabının kapağına bakıyor: kurallar, yıldız, ilaç saatleri, gülen kavanoz, oğlunun yazısıyla kendi numarası, Saniye Teyze’nin “sola”sı ve bir başka annenin numarası. Bir ailenin bütün hikâyesi; ama kendi ailesinin değil.'],
      [N, 'Yaklaşıp ilaç saatlerini okuyor, “sekiz, on altı, gece yarısı”, ve kızının yazısıyla eklenmiş satırı: “Ateş otuz sekizi geçerse beni uyandır.” Parmağını uzun süre o satırın üstünde tutuyor.'],
      [N, 'Hülya Hanım çantasını omzuna alıp Ece’ye bakıyor: “Hangi hastane? Kadıköy’de hangisi? Ben bir kere adres yazmıştım, kaybettim. Şimdi gideceğiz. Hepimiz.”'],
      [N, 'Ece Selim’le dokuzda acilin kapısında buluşmak üzere anlaşmıştı: önlük, bir koridor, birkaç dakika, sonra kendi zamanında söyleyecekti. Ama işte kendi zamanı gelmeden gelen bir anne.', 'selim_plan'],
      [N, 'Ece gerçeği bu sabah önlüksüz söyleyecekti. Ama annesi mutfakta, ayakta, bir yabancının önünde konuşmayacağını söylüyor; Ece’nin gerçeğinin bile bir yere ihtiyacı var.', 'gercek_plan'],
      [N, 'Hülya Hanım’ı iskelede sen karşılayacak, onunla yürüyüp ona Kadıköy’ü, fırını, çatıyı anlatacaktın. Şimdi Hülya Hanım kapıda ve bir hastanenin yolunu soruyor; planlar, anneler karşısında hep böyle dağılır.', 'karsila_plan'],
      [N, 'Kaan balkondan ya da mutfaktan çıkıp ayakkabılarını giyiyor ve bu sefer bağcıklarını bağladıktan sonra çözmüyor. Annesinin yanına geçip “Ben de geliyorum” diyor ve kimse ona hayır demiyor.'],
      [N, 'Ece bir adım atıp duruyor ve sana bakıyor. Hastaneye gitmek artık bir gösteri değil, sonu belli bir yolculuk; ama yolda yanında kim olacak, ne taşıyacak?']],
      ipucu: 'Bir hastaneye giderken Selim’e haber vermek bir kapıyı önceden açar. Bir eli tutmak yolu kısaltır. Bir annenin çantasını taşımak ise ona bir an nefes verir.',
      choices: [
        { t: 'Selim’e yaz: “Geliyoruz. Ece söyleyecek. Kapıda ol.”', to: 'h3', set: 'selim_haber' },
        { t: 'Yolda Ece’nin elini tut.', to: 'h3', set: 'el_tut2', guven: { ece: +1 } },
        { t: '“Hülya Hanım, çantanızı ben taşıyayım.”', to: 'h3', set: 'canta_tasi', toast: 'Hülya Hanım çantayı verdi. Ağırdı. İçinde bir defter vardı.' }] },

    h3: { set: 'hastane', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Selim bir dakika içinde cevap veriyor: “Kapıdayım. Kahvem de var, ona da bir tane alırım.” Ardından bir mesaj daha: “Ece söyleyecek mi? Gerçekten mi? Ben ayakta alkışlarım. İçimden.”', 'selim_haber'],
      [N, 'Ece’nin eli soğuk ve yol boyunca bırakmıyorsun. Hülya Hanım önde yürüyor, bir köşede dönüp ellere bakıyor, hiçbir şey söylemeden önüne dönüyor ve adımlarını yavaşlatıyor.', 'el_tut2'],
      [N, 'Hülya Hanım’ın çantası ağır; içinde kapağı mavi, köşeleri yıpranmış bir defter var. Yolda bir kez çantaya bakıp defterin orada olduğunu görünce rahatlıyor. Ne defteri bu? Sormuyorsun.', 'canta_tasi'],
      [N, 'Yeldeğirmeni’nden hastaneye on beş dakika ve Hülya Hanım taksi istemiyor, yürümek istiyor. Her köşede bir şey soruyor, “Bu fırın mı?”, değil, “Bu kafe mi?”, değil; kızının hayatını bir harita gibi okumaya çalışıyor.'],
      [N, 'Kaan annesinin yanında yürüyor; bir adım geride, sonra yanında, sonra yine geride. Hülya Hanım bir an durup Kaan’ı koluna takıyor ve Kaan bir daha geride kalmıyor.'],
      [N, 'Devlet hastanesinin acil girişi; bir hafta önce Kaan’ı buraya ateşler içinde getirmiştiniz. Kaan bu kez ayakları üstünde kapıya bakıyor, Hülya Hanım ise bir tapınağa bakar gibi.'],
      [N, 'Triyaj masasında bir hafta önceki hemşire, gözlükleri yine saçının üstünde. Kaan’ı tanıyıp başıyla selam veriyor, sonra Ece’yi görüp gülümseyerek kendi kendine “Sağ alt lob” diyor; Ece’nin kim olduğunu çoktan tahmin etmiş.'],
      [N, 'Selim kapıda, önlüğü ve stetoskobuyla, elinde iki karton bardak kahve. Hülya Hanım’ı görünce bir an duraksıyor, sonra kahveyi uzatıyor: “Hülya teyze, ben Selim. Ece’nin sınıf arkadaşı.”'],
      [N, 'Hülya Hanım kahveyi alıp Selim’in önlüğündeki isim kartına bakıyor, “Dr. Selim Kaya”, sonra kızına dönüyor. Kızının önlüğünde ya da hırkasında hiçbir isim kartı yok.'],
      [N, 'Selim, kendi önlüğünü kolları uzun bir şekilde Ece’nin sırtında görünce bir an gözleri doluyor. Ece önlüğün düğmelerine dokunuyor, sonra hastanenin kapısında çıkarıp Selim’e geri veriyor.', 'selim_plan'],
      [N, 'Ece yeşil hırkasıyla duruyor ve kollarındaki un hastanenin floresan ışığında bir önlüğün beyazı gibi parlıyor. Ece kollarına bakıyor ama unu silkelemiyor.', 'gercek_plan'],
      [N, 'Ece derin bir nefes alıp annesine bakıyor ve bir buçuk yıllık o cümleyi, sabah sekizlerin, “yorucu”ların, bayram sofralarındaki “bizim doktorumuz”un cümlesini söylüyor.'],
      ['ece', 'Anne. Ben burada çalışmıyorum. Hiç çalışmadım. Beşinci sınıfta bıraktım. Ameliyathanede bayıldım. İki kez. Bir buçuk yıldır bir fırında hamur yoğuruyorum. Gece onda gidiyorum, sabah altıda çıkıyorum. Perşembeleri şarkı söylüyorum. Bir barda.'],
      ['ece', 'Sen benim doktorum diyordun. Ben her sabah sana yalan söyledim. Her sabah. Özür dilerim. Ama pişman değilim. Bunu da bilmen lazım. Fırından pişman değilim.'],
      [N, 'Selim bir adım geri çekiliyor; kahveyi bırakmıyor ama tutuşu bir doktorunki değil, bir arkadaşınki oluyor. Ece’ye bakıp başını belli belirsiz bir kez sallıyor; söyledin, der gibi.'],
      [N, 'Acil kapısı açılıp kapanıyor, bir sedye geçiyor, bir hemşire Selim’i çağırıyor ama Selim gitmiyor. Hülya Hanım’ın elindeki karton bardaktan buhar yükseliyor ve Hülya Hanım tek kelime etmiyor.'],
      [N, 'Kaan önce annesine, sonra ablasına, sonra yere bakıyor; bir acil servisin kapısında aynı kahverengi gözlü üç kişi, üçü de sessiz. Selim kahveleri tutmaya devam ediyor, çünkü biri bir şeyi tutmalı.'],
      [N, 'Sonra Hülya Hanım kahveyi kibarca Selim’e geri veriyor: “Teşekkür ederim evladım.” Arkasını dönüp hastanenin bahçesine doğru yürüyor, yavaş ve dimdik, mantosunun eteği rüzgârda.'],
      [N, 'Bekleme salonundaki piyanonun kapağı hâlâ kilitli, üstünde hâlâ saksı. Ece bir hafta önce ona bakmıştı, şimdi bakmıyor; gözleri annesinin sırtında.'],
      [N, 'Ece olduğu yerde, Kaan olduğu yerde, Selim elinde iki kahveyle. Hülya Hanım bahçenin ortasındaki banka varıyor ama oturmuyor, sırtı size dönük ayakta duruyor. Birinin gitmesi gerek.']],
      ipucu: 'Bir annenin arkasından gitmek onu yalnız bırakmamaktır, ama onun yalnızlığını da bozar. Ece’nin yanında kalmak onun yeni bir başlangıcını tutar. Kaan’ı göndermek ise bir kapıyı ona açar.',
      choices: [
        { t: 'Hülya Hanım’ın arkasından git.', to: 'h4', set: 'hulya_takip' },
        { t: 'Ece’nin yanında kal. “Söyledin. Bitti.”', to: 'h4', set: 'ece_kal', guven: { ece: +1 } },
        { t: 'Kaan’a dön: “Annenin yanına sen git.”', to: 'h4', set: 'kaan_git', guven: { kaan: +1 } }] },

    h4: { set: 'hastane', mood: G, on: ['hulya'], lines: [
      [N, 'Hastane bahçesinde kasım sonunun soğuğu var ve bankların çoğu boş. Bir köşede bir hemşireyle bir hasta yakını bir termostan çay paylaşıyor, bir ağaçta son sarı yapraklar rüzgâra direniyor.'],
      [N, 'Bahçede kuru yapraklar, bir çeşme, kırık bir bank. Hülya Hanım’ın yanına gidiyorsun ve ikiniz de bir şey söylemiyorsunuz; bir süre yalnızca çeşmenin sesini dinliyorsunuz.', 'hulya_takip'],
      [N, 'Ece’nin yanında kalıyorsun. Ece kapının önündeki basamağa oturuyor; Selim kahveyi uzatıyor ve Ece bu kez alıp içiyor. “Söyledim” diyor, “söyledim.” Selim bir yanına, sen öbür yanına oturuyorsunuz.', 'ece_kal'],
      [N, 'Bir süre sonra Hülya Hanım bahçeden elini kaldırıp çağırıyor; Ece’yi değil, seni. Ece sana bakıp “Git” diyor ve sen bahçeye yürüyorsun.', 'ece_kal'],
      [N, 'Kaan annesinin yanına gidip hiçbir şey söylemeden yanına duruyor ve Hülya Hanım oğlunun koluna giriyor. Bir süre sonra sana el ediyor; seni çağırıyor.', 'kaan_git'],
      [N, 'Hülya Hanım bankın yanında, gözleri kuru. Çantasını açıp mavi kapaklı defteri çıkarıyor; sayfalar eski, el yazısı, bir öğretmenin yazısı kadar düzgün.'],
      ['hulya', 'Ben öğretmen olacaktım, biliyor musun? Edebiyat. Kazandım da. Bursa’da. Sonra Ece’nin babasıyla evlendim. “Eczacının karısı öğretmenlik mi yapar” dedi annem. Yapmadım. Bu defter benim. Ders planlarım. Hiç girmediğim derslerin.'],
      [N, 'Defterin sayfalarında şiirler, sorular, “Bu hafta Yunus Emre” gibi notlar ve otuz yıl öncesinin tarihleri var. Hülya Hanım bu defteri bir gece otobüsünde, oğlunu ve kızını görmeye gelirken yanına almış.'],
      ['hulya', 'Ben Ece’ye hiç sormadım, “Sen ne olmak istiyorsun?” diye. Dedesi doktordu. Babası eczacı. “Ece de doktor olur” dedik. O da oldu. Olmaya çalıştı. Benim olmadığım şeyi ona yaptırdım. Bunu bugün öğrendim. Bir hastanenin kapısında.'],
      [N, 'Hülya Hanım bir sayfayı gösteriyor: kendi yazdığı bir şiir ve altında, bir öğrenciye yazılmış gibi kırmızı kalemle bir not, “Güzel. Ama korkak. Daha cesur yaz.” Kendi şiirine, kendi öğretmen sesiyle.'],
      [N, 'Hülya Hanım defteri kapatıyor ve elleri titremiyor; tıpkı hamur yoğururken, mikrofon tutarken, röntgen okurken titremeyen Ece’nin elleri gibi. O ellerin nereden geldiğini şimdi görüyorsun.'],
      [N, 'Hülya Hanım defteri bir sayfası açık halde sana uzatıyor; Yunus Emre değil, otuz yıl önce kendi yazdığı bir şiir. İki dizesini okuyabiliyorsun: “Kapıyı kim çalsa ben açarım / bir tek kendi kapımı açamam.” Sonra defteri geri alıyor.'],
      ['hulya', 'Bir buçuk yıl. Her sabah. Ben de her sabah ona inandım. Neden inandım biliyor musun? Çünkü inanmak istiyordum. Benim doktorum. Siz ev arkadaşısınız. Söyleyin bana. Kızım iyi mi? Gerçekten iyi mi?'],
      [N, 'Hülya Hanım ayağıyla kuru bir yaprağı çeşmenin dibine itiyor ve ona bakıyor. “Ece küçükken yaprak toplardı” diyor, “kitapların arasında kuruturdu. Anatomi kitabının arasında da vardır, bakın, eminim vardır.”'],
      [N, 'Bir annenin bir yabancıya sorabileceği en zor soru bu: kızım iyi mi? Ece’yi bir buçuk aydır tanıyorsun; gece dörtte iki kez kilitlenen bir kapı, bir menemen, bir şarkı, bir çatı arası.'],
      [N, 'Hülya Hanım’ın parmakları defterin yıpranmış köşesinde. Otuz yıl boyunca bir çantadan ötekine, bir eczanenin arka odasından bir mutfak çekmecesine, oradan bir gece otobüsüne taşınmış bir defter.'],
      [N, 'Bahçede bir hemşire sigara içiyor, bir çocuk babasının elini tutup acile yürüyor. Hülya Hanım cevabını bir öğretmen gibi bekliyor; acele yok, ama soru geri alınmaz.']],
      ipucu: 'Bir anneye kızını anlatmak bir hediyedir. Ona bir kapı göstermek bir yol. Ona bir düşmanı göstermek ise ona bir savaş verir.',
      choices: [
        { t: 'Ece’yi anlat: fırını, Cemal Abi’yi, Arka Oda’yı, titremeyen ellerini.', to: 'h5', set: 'ece_ovgu', guven: { ece: +1 } },
        { t: '“Selim, dekanlıkta bir dosyanın açık olduğunu söyledi. Dönmek isterse.”', to: 'h5', set: 'dekanlik' },
        { t: 'Tolga’yı anlat: ilanı, zarfı, tehditleri. “Size de oyun oynuyor.”', to: 'h5', set: 'tolga_anlat' }] },

    h5: { set: 'sokak', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Anlatıyorsun: bir menemen, avuçlardaki yanıklar, Cemal Abi’nin “Doktor elleri”, Arka Oda’da on iki masanın önünde bir şarkı, “Gece yoğurduğum her şey sabah ekmek olur.” Hülya Hanım gözlerini kapatıp dinliyor.', 'ece_ovgu'],
      [N, 'Hülya Hanım bir süre susuyor, sonra yalnızca “Şarkıyı kim yazdı?” diye soruyor. Ece yazdı diyorsun; Hülya Hanım gözlerini açıp bir öğretmen gibi bakıyor: “Hece ölçüsü var mı?” Bilmiyorsun ve Hülya Hanım ilk kez gülüyor.', 'ece_ovgu'],
      [N, 'Hülya Hanım başını sallıyor: “Açık bir dosya. Bir kapı.” Sonra duraksıyor: “Ama ben artık o kapıyı ona göstermeyeceğim. Kendisi bulursa bulsun. Ben bulmadım, o bulsun.”', 'dekanlik'],
      [N, 'Hülya Hanım’ın yüzü değişiyor; ders defterini kapatan kadın gidiyor, eczacının karısı geliyor. “Beni gece aradı” diyor, “kefil diye, çocuğumla. Ben o adama bir şey göstereceğim. Bir edebiyat öğretmeni ne gösterir, bilmiyorsa.”', 'tolga_anlat'],
      [N, 'Öğlen hastaneden çıkarken Hülya Hanım fırını görmek istiyor. Ece duruyor: “Şimdi mi?” Annesi “Şimdi” diyor, “gündüz. Gece uyurum. Bir buçuk yıldır uyuyorum zaten, artık uyanayım.”'],
      [N, 'Yeldeğirmeni’nde Hülya Hanım her duvar resminin önünde bir saniye duruyor, gözleri kapalı kadının önünde biraz daha uzun. Hiçbir şey söylemiyor, ama yürümeden önce başını hafifçe eğiyor.'],
      [N, 'Ece bir köşede durup annesinin resme eğilişini izliyor ve alçak sesle sana fısıldıyor: “Ben her gece bu resmin önünden geçiyorum, bir kere bile durmadım. Annem ilk geçişte durdu.”'],
      [N, 'Gece Fırını’nın kepengi yarı inik; Cemal Abi içeride bir taburede uyukluyor, ama sesleri duyunca gözlerini açıp kepengi kaldırıyor. Ece’yi, sonra Hülya Hanım’ı görüyor ve bir anda her şeyi anlıyor.'],
      [N, 'Fırının içi, dışarıdaki kasım soğuğundan sonra bir kucak gibi sıcak. Hülya Hanım mantosunun düğmelerini bir, iki açıyor; bir buçuk yıl sonra kızının dünyasında ilk kez üşümüyor.'],
      [N, 'Cemal Abi unlu elini uzatmak yerine önlüğüne silip başını eğiyor: “Hanımefendi, kızınız bu fırının en iyi hamurcusu. Benden iyi. Benim babamdan da iyi.”'],
      [N, 'Hülya Hanım fırının içine bakıyor: un çuvalları, tahta tezgâh, taş fırının ağzı ve bir çivide asılı bir bone. Kızının bonesi; Hülya Hanım ona uzun uzun bakıyor.'],
      [N, 'Cemal Abi bir somunu ikiye bölüp Hülya Hanım’a uzatıyor: “Ekmek reddedilmez, bu fırının kuralı.” Hülya Hanım alıyor ve içinden buhar yükselen ekmeği kokluyor.'],
      [N, 'Ece bir adım geride, bir buçuk yıldır kimseye göstermediği bu yere annesinin girmesini, bonesine bakmasını, ekmeği almasını izliyor. Bir sırrın içine biri girince sır neye dönüşür? Ece’nin yüzünde cevap yok, ama korku da yok.'],
      [N, 'Kaan tezgâhın kenarına dokunurken çatıdaki listesini hatırlıyor: “Cemal abi: ekmek, ödenecek.” Cebinden bozuklukları çıkarıp tezgâha bırakıyor; Cemal Abi bakıyor, almıyor ve hepsini Kaan’ın cebine geri koyuyor.'],
      [N, 'Hülya Hanım yıllarca hamurla cilalanmış, ortası çukurlaşmış tahta tezgâha dokunuyor; kızının ellerinin bir buçuk yıl boyunca dokunduğu yer. Elini kaldırmıyor, ısısını hissetmek ister gibi.'],
      [N, 'Cemal Abi’nin radyosunda eski bir şarkı çalıyor ve Hülya Hanım başını kaldırıyor: “Bu şarkı... Biz bunu düğünümüzde...” Cümlesini bitirmiyor; Cemal Abi radyonun sesini biraz açıyor.'],
      [N, 'Hülya Hanım ekmeği ısırıp çiğniyor, yutuyor, sonra kızına dönüyor: “Bunu sen mi yaptın?” Ece başını sallıyor. Hülya Hanım bir lokma daha alıyor ve bir şey söylemiyor; söylemesine gerek yok.']],
      ipucu: 'Bir annenin önünde hamur yoğurmak bir gösteridir, ama bir itiraf da olabilir. Onları yalnız bırakmak bir aileye bir fırın verir. Cemal Abi’yi konuşturmak ise bir babanın yerini doldurur.',
      choices: [
        { t: '“Ece, annene bir ekmek yoğur. Şimdi. Önünde.”', to: 'h6', set: 'ekmek_yap', guven: { ece: +1 } },
        { t: 'Kaan’ı al, kepengin dışına çık. Onları yalnız bırak.', to: 'h6', set: 'firin_birak', guven: { kaan: +1 } },
        { t: '“Cemal Abi, Ece’nin ilk gecesini anlatır mısınız?”', to: 'h6', set: 'cemal_tanistir' }] },

    h6: { set: 'apartman', mood: G, on: ['hulya', 'ece', 'tolga'], lines: [
      [N, 'Ece bonesini çividen alıp takıyor, kollarını sıvıyor; bir avuç un, bir tas su, maya. Ellerini hamura gömüyor ve Hülya Hanım tezgâhın öbür yanından kızının titremeyen ellerini izliyor.', 'ekmek_yap'],
      [N, 'Ece yoğururken ikisi de konuşmuyor, yalnızca hamurun yumuşak, ritmik, bir kalp gibi sesi var. Bir ara Hülya Hanım elini uzatıp hamura dokunuyor; Ece durmuyor ve annesinin eli de hamurda kalıyor.', 'ekmek_yap'],
      [N, 'Kaan’la kepengin önündeki tahta kasaların üstüne oturuyorsunuz; içeriden alçak, uzun sesler geliyor, bir kez Ece’nin gülüşü, bir kez Hülya Hanım’ın yükselip inen sesi. Kaan dizlerini kucaklıyor: “Bu iyi. Bağırıyorlarsa iyi.”', 'firin_birak'],
      [N, 'Cemal Abi bir buçuk yıl önceki o geceyi anlatıyor: kapıda yağmurdan sırılsıklam bir kız, “İş var mı?”, ve elleri; “Doktor elleri” demiş, kız ağlamış. Hülya Hanım dinlerken elindeki ekmeği bırakmıyor.', 'cemal_tanistir'],
      [N, 'Cemal Abi alçak sesle ekliyor: “Bir babası olmalıydı bu kızın burada, o gece. Ben oldum. Bir gece, sonra her gece.” Hülya Hanım başını eğiyor; ağlamıyor, bir teşekkür gibi eğiyor.', 'cemal_tanistir'],
      [N, 'Fırından çıkarken Hülya Hanım’ın kucağında, Ece’nin yoğurduğu ya da Cemal Abi’nin verdiği sıcak bir somun var. Onu bir bebek gibi, iki koluyla göğsüne bastırarak taşıyor.'],
      [N, 'Kepengin önünde Cemal Abi el sallıyor; Hülya Hanım dönüp bir şey söylüyor, duyamıyorsun, Cemal Abi gülüyor. Sonra kepengi indiriyor; uyuması lazım, bu gece Ece işe gelecek.'],
      [N, 'Öğleden sonra dörtte Lale Apartmanı’na dönüyorsunuz; kapı aralık ve merdiven boşluğunda o koku var, nane sakızı ve biber. Hülya Hanım burnunu kırıştırıyor; dün geceki telefondan tanımıyor ama bir şey seziyor.'],
      [N, 'Hülya Hanım ilk basamaklarda saymaya başlıyor, Kaan da onunla; bir, iki, üç. Tıpkı annen gibi; bütün anneler bu merdiveni sayıyor ve otuz dokuzuncuya gelmeden duruyorlar.'],
      [N, 'İkinci katın sahanlığında lacivert takımı, makosenleri ve gümüş yüzüğüyle Tolga bir basamağa oturmuş, elinde deri bir dosya, telefonuna bakıyor. Sizi görünce kalkıp gülümsüyor; geniş, fazlasıyla geniş.'],
      ['tolga', 'Hülya Hanım! Ne güzel. Dün telefonda konuşmuştuk. Size zahmet olmasın diye ben geldim. Kâğıtlar hazır. Bir imza. Kefaletten kurtulursunuz. Bu evin dertleri sizin derdiniz olmaz artık.'],
      [N, 'Ece annesinin önüne geçmek istiyor ama annesi onu kolundan tutup yerinde tutuyor. Ece bu eli bir buçuk yıl önce, fakülteye ilk gittiği gün kapıda da hissetmiş olmalı; şimdi bir merdivende.'],
      [N, 'Tolga dosyayı açıyor: antetli bir kâğıt, “Kefaletin sona erdirilmesi ve tahliye taahhüdü.” Altında biri Hülya Hanım, biri Ece için iki imza yeri var; Ece’ninki de boş.'],
      ['tolga', 'Doktor hanımın da imzası lazım. Ama bunu hallederiz. Annesi ikna eder. Değil mi? Anneler her şeyi halleder. Benim annem de hallederdi.'],
      [N, 'Kombi bakımı günü bu ayakkabıların izini fotoğraflamıştın. Tolga basamakta duruyor, topuğu sana dönük ve çentik orada, aynı çentik.', 'iz_foto'],
      [N, 'Gece yarısı sokağın karşısında bir arabanın içinden fotoğraf çeken adamı sen de fotoğraflamıştın, plakasıyla, yüzüğüyle. Şimdi aynı yüzük bir dosyanın kenarını tutuyor.', 'tolga_foto'],
      [N, 'İlanın ekran görüntüleri telefonunda, Leyla’da, Ege’de ve kendi e-postanda, tarih ve saatleriyle duruyor: böreğin tepsisi ve zarf. Tolga silmişti, sen kaydetmiştin.', 'ilan_kaydet'],
      [N, 'Kaan önce Tolga’nın ayakkabılarına, sonra çatı kapısının aralığından gördüğü yüzüğe bakıyor. Hiçbir şey söylemeden bir adım geri gidip ablasının arkasına geçiyor; tanıdı ve Ece bunu hissediyor.'],
      [N, 'Hülya Hanım gözlüğünü takıp kâğıdı bir edebiyat öğretmeni gibi, her kelimesini ve her virgülünü tartarak okuyor. Tolga altın renkli, ağır bir kalem uzatıyor ve Hülya Hanım kaleme bakıyor.']],
      ipucu: 'Bir anneye “imzalamayın” demek ona güvenmektir. Bir delili Tolga’nın yüzüne göstermek kozunu erken açmaktır. Bir avukatı hoparlöre almak ise bu merdivene bir hukuk getirir.',
      choices: [
        { t: '“Hülya Hanım, imzalamayın. Bu kâğıt yasal değil.”', to: 'h7', set: 'imzalama' },
        { t: 'Telefonu çıkar, ilanın ekran görüntüsünü Tolga’ya göster.', to: 'h7', set: 'ilan_goster' },
        { t: 'Leyla’yı ara, hoparlöre al: “Avukatımız dinliyor.”', to: 'h7', set: 'leyla_ara' }] },

    h7: { set: 'apartman', mood: 'gergin', on: ['hulya', 'tolga', 'saniye'], lines: [
      [N, 'Hülya Hanım kalemi almıyor; gözlüğünü çıkarıp katlıyor ve çantasına koyuyor. “İmzalamıyorum” diyor, “bu çocuk okumuş, ben de okudum, edebiyat. Bu kâğıt kötü yazılmış. Bir de yalan söylüyor.”', 'imzalama'],
      [N, 'Telefonu Tolga’ya uzatıyorsun; ekranda ilan, “Moda’ya 5 dakika”, börek, zarf. Tolga’nın gülümsemesi bir an donuyor, sonra yerine oturuyor: “Bir portföy çalışması. Hayal etmek suç değil.”', 'ilan_goster'],
      [N, 'Hülya Hanım ekrana eğilip zarfı görüyor: “Bu ne?” Kira zarfı, diyorsun, salı günü kayboldu. Hülya Hanım Tolga’ya bir öğretmenin kopya çeken öğrenciye baktığı gibi, uzun uzun bakıyor.', 'ilan_goster'],
      [N, 'Leyla’nın sesi hoparlörden merdiven boşluğunda yankılanıyor: “Tolga Bey, merhaba. Av. Leyla Aksoy. Kefaletin sona erdirilmesi için kiraya verenin onayı gerekir, tahliye taahhüdü ise ancak kiracı tarafından verilebilir. Kefil kiracı adına imza atamaz. Bu kâğıdın hukuki karşılığı yok.”', 'leyla_ara'],
      [N, 'Tolga’nın yüzü bir an kızarıyor: “Hanımefendi, bu bir dostane teklif.” Leyla: “Dostane teklifleri arabulucunun masasında konuşuruz. 12 Aralık, saat on. Görüşmek üzere.” Telefon kapanıyor.', 'leyla_ara'],
      [N, 'Yukarıda Umut’un kapısı aralanıyor; Umut eşikte, kulaklığı boynunda, elinde kayıt ışığı kırmızı yanan bir telefon. Hiçbir şey söylemiyor, yalnızca orada duruyor; Tolga yukarı bakıp o kırmızı ışığı görüyor.'],
      [N, 'Tolga dosyayı sertçe kapatıyor ve bir an kimseye bakmıyor. Sonra sesini yumuşatıp eski tonuna dönüyor; ama gözleri dönmüyor.'],
      ['tolga', 'Peki. Arabulucuda görüşürüz. Bu arada bir bilgi: çocuk polisine bir bildirim yaptım dün. Kayıp bir çocuk, bu adreste. Vatandaşlık görevi. Biri gelir yakında. Sorar. Bakarsınız.'],
      [N, 'Çocuk polisi. Leyla’nın sözleri aklına geliyor: “Bu dosyayı ben açmam, siz kapatırsınız, en kısa sürede.” Kapatmak için bir anne gerekiyordu ve şimdi bir anne merdivende duruyor.'],
      [N, 'Kaan’ın yüzü bembeyaz, Ece bir adım öne çıkıyor, ama Hülya Hanım ondan hızlı. Bir basamak çıkıp Tolga’nın karşısına geçiyor; Tolga bir basamak yukarıda olduğu halde Hülya Hanım daha uzun görünüyor.'],
      ['hulya', 'Çocuk polisi gelsin. Ben annesiyim. Buradayım. Çocuğum benimle. Kayıp değil artık. Bunu ben söylerim. Size bir şey söyleyeyim mi? Bir daha beni gece arama. Bir daha kızımın kapısının koluna dokunma.'],
      [N, 'Hülya Hanım’ın sesi merdiven boşluğunda yankılanıyor; bir sınıfı susturmak için yapılmış, otuz yıl kullanılmamış ama hiç paslanmamış bir ses. Bir yerde bir kapı açılıyor, bir yerde bir kapı kapanıyor; bütün apartman dinliyor.'],
      [N, 'Kapı kolunu Hülya Hanım nereden biliyor? Kaan fırının önünde ya da hastane bahçesinde anlatmış olmalı. Tolga’nın dosyayı tutan elleri bembeyaz kesiliyor.'],
      [N, 'İkinci katın kapısı açılıyor ve eşikte gözlüğü burnunda, defteri elinde, ayaklarının dibinde Paşa’yla Saniye Teyze beliriyor. Defterini açıp kalemini topuzundan çekiyor; mahkeme kurulmuştur.'],
      [N, 'Saniye Teyze bir gün bir masaya geleceğini, bir hâkimin karşısında da yazdıklarını okuyacağını söylemişti. Şimdi bir merdivendeyiz; hâkim yok, ama Tolga var ve defter açık.', 'saniye_tanik'],
      [N, 'Tolga Saniye Teyze’yi ve defteri görünce bir şey hatırlıyor; bir cam, bir top, çocukluğu. Bir basamak iniyor, sonra bir tane daha, ama gitmiyor; bir şey bekliyor.']],
      ipucu: 'Bir defteri okumak bir apartmanın hafızasını konuşturur. Bir kapıyı göstermek bir sınır çizer. Nevzat Bey’i çağırmak ise bir yeğene amcasının yüzünü gösterir.',
      choices: [
        { t: '“Saniye Teyze, defterinizi okur musunuz? Yüksek sesle.”', to: 'h8', set: 'saniye_oku', toast: 'Saniye Teyze gözlüğünü burnunun ucuna itti.' },
        { t: 'Aşağı, apartman kapısını göster: “Çıkış orada, Tolga Bey.”', to: 'h8', set: 'kapi_goster' },
        { t: 'Nevzat Bey’i ara: “Yeğeniniz merdivende. Gelir misiniz?”', to: 'h8', set: 'nevzat_cagir', guven: { nevzat: +1 } }] },

    h8: { set: 'ev', mood: 'gece', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Saniye Teyze bir terzinin ölçü okuması gibi yüksek sesle okuyor: “Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. Aşağı. Hızlı. Kapıyı açık bıraktı.” Sonra bir önceki salı, bir önceki perşembe.', 'saniye_oku'],
      [N, 'Tolga bir şey söylemek için ağzını açıyor ama Saniye Teyze sayfayı çeviriyor: “Üç gece. Karşıda siyah araba. Plaka...” ve Tolga’nın plakasını okuyor. Tolga son basamakları hızla iniyor ve kapıyı yine açık bırakıyor.', 'saniye_oku'],
      [N, 'Aşağıyı gösteriyorsun. Tolga önce sana, sonra Saniye Teyze’ye, Hülya Hanım’a, Ece’ye bakıyor; bir merdivende dört kişi. Basamakları tık tık iniyor ve kapı bu sefer kapanıyor.', 'kapi_goster'],
      [N, 'Nevzat Bey’i arıyorsun ve açıyor: “Merdivende mi? Tolga mı? Ver ona.” Tolga telefonu almak istemiyor ama alıyor, ve Nevzat Bey’in sesi merdiven boşluğunda yankılanıyor: “Anahtarı getir. Bugün. Kırmızı ipliyi.”', 'nevzat_cagir'],
      [N, 'Tolga telefonu tek kelime etmeden geri verip iniyor; ama yüzünde bir an, yalnızca bir an, amcasının sesinden korkan bir çocuğun ifadesi beliriyor. Sonra kapı kapanıyor.', 'nevzat_cagir'],
      [N, 'Merdiven bir süre sessiz kalıyor. Sonra Saniye Teyze defterini kapatıp Hülya Hanım’a bakıyor: “Siz annesiniz.” Hülya Hanım “Siz terzisiniz” diyor; bu apartmanda bu cümleler bir parola. Saniye Teyze onu içeri davet ediyor.'],
      [N, 'Akşam mutfakta Hülya Hanım’ın içli köfteleri, Cemal Abi’nin ekmeği ve annenin son kavanozu masada. Hülya Hanım başta, Ece yanında, Kaan karşısında, sen; bir de davet edilmeden gelip davet edilmiş gibi oturan Saniye Teyze.'],
      [N, 'Masada yalnızca yemek konuşuluyor; ne Tolga ne hastane ne fırın. Saniye Teyze Paşa’nın on dört yaşında olduğunu anlatıyor, Hülya Hanım “Bizim de bir kedimiz vardı” diyor, Kaan “Yoktu” diyor, Hülya Hanım “Gizli vardı, balkonda” diyor ve herkes gülüyor.'],
      [N, 'Hülya Hanım yemek boyunca pek konuşmuyor; sonunda telefonunu çıkarıp hoparlöre almadan birini arıyor. “Benim” diyor, “buradayım, ikisi de. İyiler.” Karşı taraf bir şey söylüyor, Hülya Hanım dinliyor: “Hayır, dönmüyorlar. Ben bir hafta kalıyorum.”'],
      [N, 'Saniye Teyze içli köfteyi tadıp gözlerini kapatıyor: “Bursa. Antep değil, Bursa. Biraz farklı, biraz daha yumuşak.” Hülya Hanım gülümsüyor; bir terzi, bir öğretmenin köftesinin dikişlerini tanıyor.'],
      [N, 'Telefonu kapatıp Kaan’a bakıyor: “Baban. Kızgın. Ama ağladı, telefonda. Otuz yılda ilk kez.” Kaan çatalını bırakıyor ve hiçbir şey söylemiyor; Ece masanın altından onun elini tutuyor.'],
      [N, 'Hülya Hanım Ece’ye dönüyor: “Bir hafta kalacağım, senin evinde. Bu evin kirasını konuşacağız. Kefil benim; o adamın karşısına ben de çıkacağım.” Ece bir şey söylemeden annesinin elini tutuyor; Saniye Teyze de bu sahneyi defterine yazmamaya büyük bir irade gösteriyor.'],
      [N, 'Mülakat cuma, Burak’ın bankasında, ve annenin verdiği bilet çantanda; otobüs yarın sabah dokuzda kalkacak. Hülya Hanım’ın sofrasında bir aile birleşirken sen bir otobüs koltuğunu düşünüyorsun.', 'izmir_evet'],
      [N, 'Annene burada bir hayatın olduğunu söylemiştin. Hülya Hanım’ın sofrasına bakıyorsun: içli köfte, ekmek, bir terzi, bir abla, bir kardeş; bir hayat. Masanın fotoğrafını annene gönderiyorsun, annen bir kalp gönderiyor.', 'izmir_hayir'],
      [N, 'Yemekten sonra Hülya Hanım bulaşıkları kimseye bırakmadan yıkıyor; yalnızca Ece’nin kurulamasına izin veriyor. Lavabonun başında yan yana dururlarken Hülya Hanım bir şarkı mırıldanıyor, Ece bir yerinde katılıyor; aynı şarkı, bir ninni.'],
      [N, 'Gece on birde Kaan yanına gelip cebinden eski, paslı bir anahtar çıkarıyor; Melahat Hanım’ın “Çatı” zarfındaki anahtar. Ece yeni kilidi takınca anahtar Kaan’a geçmiş, şimdi sana uzatıyor.'],
      [N, 'Kaan anahtarı avucunda bir an daha tutuyor; bir ay boyunca bu, onun evinin anahtarıydı, bir çatı arası, bir şilte, bir pencere. Şimdi annesi aşağıda ve anahtarı bırakıyor.'],
      ['kaan', 'Ben bu gece annemin yanında uyuyacağım. Kanepede. Çatı boş. Bir gece de sen kullan. Oradan bütün Kadıköy görünüyor. Yalnız çıkma ama. Yalnız çıkınca insan üşüyor. Ben bilirim.'],
      [N, 'Kaan gitmeden kapıda bir şey daha söylüyor: “Pencerenin camında bir kelime var, buğuya yazmıştım. Silme. Ya da sil. Artık doğru değil. Ben evdeyim.” Sonra salona, annesinin yanına gidiyor.'],
      [N, 'Anahtar avucunda soğuk ve ağır. Çatının penceresinden bütün Kadıköy görünüyor; bir duvarın öbür yanında Umut, bir telefonun ucunda Ege, ya da yalnızca sen, bir battaniye ve şehir.']],
      ipucu: 'Bir çatıya kimi çağırdığın, gecenin kimin hatırasında kalacağını belirler. Yalnız çıkmak da bir cevaptır, kendine.',
      choices: [
        { t: 'Duvara dört kez vur. Umut’u çatıya çağır.', to: 'h9', set: 'cati_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Bir çatı var. Şehir var. Gelir misin?”', to: 'h9', set: 'cati_ege', guven: { ege: +1 } },
        { t: 'Yalnız çık. Bir battaniye al.', to: 'h9', set: 'cati_yalniz' }] },

    h9: { set: 'apartman', mood: 'gece', son: true, on: ['umut?cati_umut', 'ege?cati_ege'], lines: [
      [N, 'Dört tık ve bir dakika sonra Umut elinde iki battaniye ve bir termosla kapıda. “Dört tık buradayım demekti” diyor, “ama sen onu gel diye kullandın; kelimeyi değiştirdin.” Gülerek çatıya çıkıyorsunuz.', 'cati_umut'],
      [N, 'Çatı arasında Kaan’ın şiltesi, kamp lambası ve kirişlerde son şarkısı duruyor. Umut pencereyi açınca Kadıköy beliriyor; ışıklar, çatılar, uzakta deniz. Mikrofonunu çıkarmıyor: “Bunu kaydetmeyeceğim. Bunu ben dinleyeceğim, bir kere.”', 'cati_umut'],
      [N, 'Umut kirişteki son kıtayı okuyor, “Basmadan geçtim, kimse uyanmasın diye”, ve gülümsüyor: “Bu çocuk benden iyi bir ses teknisyeni olacak. Neyin ses çıkaracağını, neyin susacağını biliyor.”', 'cati_umut'],
      [N, 'Umut’un omzu omzunda, battaniye ikinizin üstünde, uzakta bir vapur düdüğü. Umut “Re bemol” diye fısıldıyor, sonra yüzü çok yakın, sana dönüyor. Ne o bir şey söylüyor ne sen; aranızda artık bir karış değil, bir nefes var.', 'cati_umut'],
      [N, 'Ege yirmi dakika sonra elinde bisiklet kaskıyla, nefes nefese kapıda: “Kurbağalıdere’den buraya rekor.” Elinde bir defter ve bir paket gofret var; çatıya çıkıyorsunuz.', 'cati_ege'],
      [N, 'Ege pencereyi açıyor ve uzun süre hiçbir şey söylemiyor. Sonra defterini açıp Kadıköy’ün çatılarını çizmeye başlıyor; ama bir süre sonra fark ediyorsun, çizdiği çatılar değil, sensin, pencerenin önünde, battaniyeyle.', 'cati_ege'],
      [N, 'Ege bir ara çizmeyi bırakıp dışarı bakıyor: “Eskişehir’de çatılar düzdür. Burada hepsi eğri, her biri başka yöne bakıyor, kimse kimseye uymuyor. Ama hepsi aynı gökyüzünün altında.”', 'cati_ege'],
      [N, 'Ege defteri sana uzatıyor; çizimin altında “Bu projenin asıl haritası” yazıyor. Gofreti ikiye bölüp yarısını veriyor ve eli bir an elinin üstünde kalıyor. Kırıntılar battaniyeye dökülüyor ve kimse silkelemiyor; yarın sabah Saniye Teyze bunu da fark edecek, ama bu gece kimsenin umurunda değil.', 'cati_ege'],
      [N, 'Yalnızsın, battaniye omuzlarında, ve Kaan haklıydı, üşüyorsun. Ama pencereden bütün Kadıköy görünüyor: aşağıda karanlıkta sardunyalı balkonun, yanında bir mikrofon standı, uzakta söndürülmüş bir kafe tabelası.', 'cati_yalniz'],
      [N, 'Şehrin sesleri yukarı kadar çıkıyor: bir motor, bir köpek, uzak bir vapur düdüğü. Umut burada olsa hepsinin notasını, Ege olsa hepsinin resmini söylerdi; sen yalnızca dinliyorsun.', 'cati_yalniz'],
      [N, 'Kirişte Kaan’ın son şarkısı duruyor ve altına kurşun kalemle bir satır ekliyorsun. Ne yazdığını kimse bilmeyecek; belki sabah sen bile hatırlamayacaksın.', 'cati_yalniz'],
      [N, 'Aşağıdan, mutfaktan Hülya Hanım’ın alçak sesli bir mırıltısı geliyor, bir ninni mi? Ece’nin sesi ona katılıyor, sonra Kaan’ın ağızla yaptığı ritim. Gece yarısı bir mutfakta bir aile ve çatının tahtaları bu sesi yukarı taşıyor.'],
      [N, 'Gece yarısını yirmi geçe telefonun çalıyor; bilinmeyen, Kozyatağı kodlu bir numara. Hattın öbür ucunda ağlamaklı, hızlı konuşan bir kadın sesi var.'],
      [N, '“Merhaba, ben Nevzat Ersoy’un kızıyım. Babamın telefonunda sizin numaranız ‘Sardunya’ diye kayıtlı. Babam akşam Tolga’yla kavga etmiş. Telefonda. Bağırmış. Sonra göğsü sıkışmış.”'],
      [N, '“Şimdi hastanede. Yoğun bakımda değil, gözlemde. Ama sizi sordu. ‘Sardunyaları kim suluyor’ dedi. Bir de bir şey daha dedi. ‘Kırmızı ip’ dedi. ‘Tolga getirmedi.’ Bu ne demek bilmiyorum. Siz biliyor musunuz?”'],
      [N, 'Nevzat Bey’in kızı bir şey daha ekliyor: “Babam sizi çok seviyor. Hiç tanımadığım birini. Her pazar telefonda sizi anlatıyor, sabah suluyor diyor, annemi anlatır gibi.” Sesi bir an kırılıyor, sonra toparlanıyor.'],
      [N, 'Ekranda bir isim kalıyor: Sardunya. Senin adın onun telefonunda bir sabah kahvesinin, bir korkuluğun adı olmuş.'],
      [N, 'Battaniyeyi omzundan indiriyorsun ve gece birden soğuyor; şehrin ışıkları uzakta titriyor.'],
      [N, 'Kırmızı ip, boş halka, Tolga getirmedi. Arabuluculuğa dört gün var, ev sahibi hastanede ve ev sahibinin vekâletnamesi hâlâ ev sahibinin yeğeninde.'],
      [N, 'Pencerenin camında, buğunun içinde silinmeye yüz tutmuş o kelime duruyor: “Eve.” Parmağını camda gezdiriyorsun ve kelime siliniyor; yerine hiçbir şey yazmıyorsun.'],
      [N, 'Telefonu kapatıyorsun. Çatının penceresinden Kozyatağı görünmüyor; ama şehrin öbür ucunda bir hastane odasında bir adam, telefonunda bir kiracısını “Sardunya” diye kaydetmiş.'],
      [N, 'Pencereden aşağıya bakıyorsun; sokak boş, lamba yanıp sönüyor ve karşı kaldırımda siyah bir araba yok. Ama bakkalın önünde, lambanın altında biri duruyor, elinde bir telefon ışığı. Tık tık; sonra yürüyüp gidiyor.']],
      gelecek: 'Ertesi sabah hastanede Nevzat Bey gözlerini açıyor ve ilk kez “Melahat” demiyor. Senin adını söylüyor. Sonra yatağının yanındaki dolabı gösteriyor: içinde Tolga’ya verdiği vekâletnamenin bir kopyası ve altında, kendi el yazısıyla, bir not.' }
  }
};
