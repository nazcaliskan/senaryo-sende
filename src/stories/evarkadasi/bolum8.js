import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 8: "Beyaz Önlük"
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
    h0: { set: 'ev', mood: G, bolum: 'Bölüm 8 · Beyaz Önlük', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, '“Siz kimsiniz? Bu evin kirası kaç?” Hülya Hanım bunu sorarken tepsiyi bırakmıyor. Gözleri sende ama elleri tepsinin kenarında, beyaz.'],
      [N, 'Topuzu sıkı, rujü taze, mantosu kahverengi ve ütülü. Gece boyunca otobüste oturmuş bir kadın böyle görünmez. Hülya Hanım otobüsün tuvaletinde yeniden hazırlanmış olmalı. Bir savaşa gider gibi.'],
      [N, 'Ece’nin önünde duruyor ama Ece’ye bakmıyor. Kaan’a da bakmıyor. Sana bakıyor; tanımadığı birine sormak daha kolay. Kimse bir annenin önce yabancıya sorduğunu fark etmez. Sen ediyorsun.'],
      [N, 'Ece’nin üstünde Selim’in önlüğü. Kolları uzun. Göğsündeki cepte bir kalem, Selim’in kalemi. Hülya Hanım önlüğü görüyor. Bir an gözleri yumuşuyor. Sonra Kaan’ı görüyor ve yumuşaklık gidiyor.', 'selim_plan'],
      [N, 'Ece’nin üstünde yeşil hırka. Unlu kollar. Hülya Hanım hırkayı görüyor; kızının hiç giymediği bir renk. Sonra unu görüyor. Bir şey anlamıyor. Anlamamaya çalışıyor.', 'gercek_plan'],
      [N, 'İskeleye gitmek için montunu giymiştin. Hülya Hanım doğruca kapıya geldi. Montun hâlâ sırtında, kapının yanında. Ece’nin verdiği fotoğraf cebinde. Fotoğraftaki kadın kapıda duruyor.', 'karsila_plan'],
      [N, 'Kaan Ece’nin arkasında. Kapüşonlu, mavi bere, kırmızı bere elinde. Annesini görünce bir adım geri gidiyor. Sonra kendini durduruyor. Bir adım öne geliyor. Ayakkabılarını giymemiş; çorapla.'],
      [N, 'Dün Karaköy iskelesinde annesini aramıştı. “Anne” demişti. Sadece bu. Şimdi annesi karşısında ve Kaan yine yalnızca o kelimeyi söyleyebiliyor. “Anne.”', 'anneyi_ara'],
      [N, 'Kaan bir ay boyunca annesini aramadı. Buzdolabına numarasını yapıştırdı ama aramadı. Annesi videodan buldu onu. Bir barda, ablasının yanında. Şimdi Kaan’ın yüzünde bir özür var, bir kelimesi yok.', '!anneyi_ara'],
      ['hulya', 'Dün akşam bir adam aradı beni. Tolga Ersoy. Ev sahibinin vekiliymiş. Kefil olduğum için aramış. “Kızınız sözleşmeyi ihlal ediyor” dedi. “Evde kaçak bir çocuk barındırıyor. Kira ödenmiyor. Otuz sekiz bin borç doğacak.”'],
      ['hulya', '“Bir kâğıt imzalarsanız kefaletten kurtulursunuz” dedi. Ben önce dolandırıcı sandım. Sonra Kaan aradı. Ya da video. Sonra anladım ki kaçak çocuk benim çocuğum. Şimdi soruyorum. Kirası kaç bu evin?'],
      [N, 'Hülya Hanım bunları söylerken sesini yükseltmiyor. Bir dikte gibi okuyor; bir öğretmen tahtaya yazarken. Her cümleden sonra bir nefes. Arkasında, merdiven boşluğunda, Saniye Teyze’nin kapısı bir parmak aralanıyor.'],
      [N, 'Tolga Hülya Hanım’ı aramış. Bir kefili. Bir anneyi. Gece. Ece bunu duyunca bir adım geri gidiyor, kapı kasasına yaslanıyor. “Annemi” diyor. “Annemi aradı.”'],
      [N, 'Kaan bir şey söylemek istiyor. “Anne, kapüşonlu...” diye başlıyor. Hülya Hanım ona bakmıyor; hâlâ sana bakıyor. Kaan susuyor. Bir ay sonra ilk cümlesini annesinin bakmadığı bir anda söylemek istemiyor.'],
      [N, 'Ece’nin dudakları kıpırdıyor ama ses çıkmıyor. Bir buçuk yıl her sabah sekizde bu kadına “yorucu” dedi. Şimdi bu kadın kapısında ve Ece’nin ağzında hiçbir kelime yok. Ne yorucu, ne başka bir şey.'],
      [N, 'Tepsi hâlâ Hülya Hanım’ın elinde. Folyonun altından sıcak bir koku. Börek değil bu; başka bir şey. İçli köfte belki. Bursa’dan, bir gece otobüsünde, bir kucakta taşınmış.']],
      ipucu: 'Bir annenin ilk sorusuna rakamla cevap vermek dürüsttür. Oturtmak onu biraz yumuşatır. Ece’ye bırakmak ise ona kendi kapısını açtırır.',
      choices: [
        { t: '“On sekiz bin. İkiye bölüyoruz. Tolga otuz sekiz istiyor. Yasaya aykırı.”', to: 'h1', set: 'kira_durust' },
        { t: '“Hülya Hanım, içeri buyurun. Önce oturun. Bir kahve yapayım.”', to: 'h1', set: 'hulya_otur', guven: { ece: +1 } },
        { t: 'Ece’ye dön: “Sen anlat. Ben buradayım.”', to: 'h1', set: 'ece_anlatsin', guven: { ece: +1 } }] },

    h1: { set: 'ev', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Hülya Hanım rakamı tekrar ediyor. “On sekiz. İkiye bölünce dokuz.” Kafasında bir hesap yapıyor; bir intern maaşıyla, bir eczacının karısının bütçesiyle. Sonra “Otuz sekiz” diyor. “Hangi yasa buna izin verir?” Hiçbir yasa.', 'kira_durust'],
      [N, 'Hülya Hanım içeri giriyor. Tepsiyi mutfağa bırakıyor; tezgâha, annenin börek tepsisinin durduğu yere. Oturuyor. Mantosunu çıkarmıyor. Kahveyi yapıyorsun. Hülya Hanım fincanı alıyor, içmiyor. Elleri ısınsın diye tutuyor.', 'hulya_otur'],
      [N, 'Ece sana bakıyor. Sen başını sallıyorsun. Ece bir nefes alıyor. “Anne” diyor. “İçeri gel. Her şeyi anlatacağım. Ama önce Kaan’a sarıl. O bir aydır bunu bekliyor.”', 'ece_anlatsin'],
      [N, 'Hülya Hanım Kaan’a dönüyor. Sonunda. Bir ay. Bir kayıp ilanı. Bir polis karakolu. Bir video. Ve şimdi Kaan, karşısında, çorapla, bir kapüşonlunun içinde.'],
      [N, 'Kaan bir şey söylemek için ağzını açıyor. Hülya Hanım elini kaldırıyor. Kaan susuyor. Hülya Hanım elini indirmiyor; Kaan’ın yüzüne götürüyor. Avucunu yanağına koyuyor. Bir süre öyle kalıyor.'],
      [N, 'Hülya Hanım kapının eşiğini geçiyor. Ayakkabılarını çıkarıyor. Ayakkabılığa bakıyor; kızının ayakkabıları, topukları hizalı. Oğlunun ayakkabıları, burnu tutkallı. Kendi ayakkabılarını yanlarına diziyor. Topuklar aynı hizada. Bunu kim kime öğretti, belli.'],
      [N, 'Sonra Hülya Hanım’ın eli Kaan’ın yanağından kayıp saçına gidiyor. Bereyi çıkarıyor. Saçını düzeltiyor. Bir anne bir ayın kaybını saçı düzelterek telafi edebilir mi? Etmeye çalışıyor.'],
      ['hulya', 'Zayıflamışsın. Yemek yemiyor musun? Bu kapüşonlu senin değil. Kimin bu? Ayakkabın nerede? Neden çorapla duruyorsun? Bir ay. Bir ay, Kaan.'],
      [N, 'Kaan cevap vermiyor. Ama annesinin elini tutuyor. Saçından alıp kendi iki elinin arasına koyuyor. Bir ayda büyümüş ellerin arasına. Hülya Hanım elinin tutulmasına izin veriyor. Bunu kimseye izin vermezdi.'],
      [N, 'Kaan ağlamıyor. Hülya Hanım ağlamıyor. İkisi de aynı yüzü yapıyor; Ece’nin yüzünü. Ağlamamak için çok çalışan bir yüz. Bu aile ağlamaz. Bu aile yüzünü düzeltir.'],
      [N, 'Hülya Hanım bir an evin içine bakıyor. Mavi kadife perdeler. Yüksek tavan. Balkonda sardunyalar. Duvarda, bir tablonun eskiden asılı olduğu açık renkli dikdörtgen. Bir anne kızının yaşadığı yeri ilk kez görüyor.'],
      [N, 'Kaan bir ay boyunca bu evde neredeyse hiç yalnız kalmadı. Kanepede uyudu, salonda, ablasının ve senin aranızda. Hülya Hanım kanepeye bakıyor; yün kazak, yastık, ilaç kutusu. Anlıyor.', 'salon_kal'],
      [N, 'Kaan bir ay boyunca çatıda uyudu. Hülya Hanım koridordaki uzatma kablosunu görüyor, yukarı çıkan. “O ne?” diye soruyor. Kaan “Benim odam” diyor. “Çatıda.” Hülya Hanım’ın yüzü bir anda çöküyor.', 'cati_kal'],
      [N, 'Kaan bir ay boyunca bazı geceler çatıda, sonra yan dairede, bir ses teknisyeninin sessiz odasında uyudu. Hülya Hanım bunu bir yabancının evinde diye duyuyor. Yüzü geriliyor. Kaan “İyi biri, anne” diyor. “Kimyon koyuyor.”', 'umut_sor'],
      [N, 'Kaan ilanını gördüğünde “Bir gün düşüneceğim” demişti. Sonra annesinin numarasını buzdolabına yapıştırdı. Bu onun düşündüğü şeydi. Hülya Hanım numaraya bakıyor; kendi numarası, oğlunun yazısıyla.', 'kaan_karar'],
      [N, 'Ece kapı kasasında, önlüğü ya da hırkasıyla. Annesiyle kardeşini izliyor. Bir adım atmıyor. Atamıyor. Sonra sana bakıyor. Bu ailenin içinde sen de duruyorsun; bir koridorda, iki kapının arasında.']],
      ipucu: 'Bir ailenin ilk dakikası kutsaldır. Çekilmek saygıdır. Yanında kalmak bir el uzatmaktır. Kaan’ı balkona çıkarmak ise annesiyle ablasına bir an verir.',
      choices: [
        { t: 'Sessizce mutfağa çekil. Kapıyı arala, kapama.', to: 'h2', set: 'aile_alan' },
        { t: 'Ece’nin yanına geç. Omzunu omzuna değdir.', to: 'h2', set: 'yaninda_kal', guven: { ece: +1 } },
        { t: '“Kaan, gel. Balkona çıkalım. Sardunyaları göster annene sonra.”', to: 'h2', set: 'kaan_balkon', guven: { kaan: +1 } }] },

    h2: { set: 'ev', mood: G, on: ['hulya', 'ece'], lines: [
      [N, 'Mutfağa çekiliyorsun. Kapıyı aralık bırakıyorsun. Hülya Hanım’ın tepsisinin folyosunu kaldırıyorsun. İçli köfte. Hepsi aynı boy, aynı şekil, aynı sabır. Bir gecede yapılmış kırk tane.', 'aile_alan'],
      [N, 'Ece’nin omzu omzuna değiyor. Ece kıpırdamıyor ama bir parmak sana yaslanıyor. Hülya Hanım bunu görüyor. Kızının bir yabancıya yaslandığını. Bir şey söylemiyor. Gözleri kısılıyor; bir anne gözü.', 'yaninda_kal'],
      [N, 'Balkon. Kaan sardunyaları gösteriyor; kırmızı, pembe, beyaz. “Bunlar Melahat teyzenin” diyor. “Ölmüş. Ama bunlar ölmüyor. Her sabah suluyoruz.” İçeriden Ece’nin sesi geliyor, alçak, uzun. Bir itiraf uzun sürer.', 'kaan_balkon'],
      [N, 'Kaan saksılardan birinin toprağına parmağını değdiriyor. Nevzat Bey gibi. Nemli. Bu sabah biri sulamış. Kaan sana bakıyor. “Annem çiçek sever” diyor. “Babam alerjisi var diye eve sokmaz. Annem balkonda yetiştirir. Gizli.”', 'sardunya'],
      [N, 'Mutfaktaki saat tıkırdıyor. Buzdolabı uğulduyor. Bu evin sesleri, Umut’un “hayalet” dediği uğultu. Bir annenin ve bir kızın arasındaki sessizliği dolduruyor. Kaan saatin tıkırtısına ayağıyla eşlik ediyor; farkında olmadan.'],
      [N, 'İçeriden Ece’nin sesi. Ne dediğini duymuyorsun. Ama Hülya Hanım bir şey söylüyor ve Ece susuyor. Sonra Hülya Hanım ayağa kalkıyor. Sandalye gıcırdıyor. Mantosunu düzeltiyor.'],
      ['hulya', 'Ben bunu burada konuşmayacağım. Bir mutfakta, ayakta, bir yabancının önünde. Sen bana bir şey göstereceksin. Bir buçuk yıl, her sabah sekizde, “yorucu” dedin. Göster bana o yorgunluğu. Hastaneni göster.'],
      [N, 'Hülya Hanım mutfağa bakıyor. Buzdolabının kapağı. Kurallar, yıldız, ilaç saatleri, gülen kavanoz, kendi numarası oğlunun yazısıyla, Saniye Teyze’nin “sola”sı, bir başka annenin numarası. Bir ailenin bütün hikâyesi. Kendi ailesinin değil.'],
      [N, 'Hülya Hanım buzdolabının kapağına yaklaşıyor. İlaç saatlerini okuyor. “Sekiz, on altı, gece yarısı.” Kızının yazısı: “Ateş otuz sekizi geçerse beni uyandır.” Hülya Hanım parmağını o satırın üstünde tutuyor. Uzun.'],
      [N, 'Hülya Hanım çantasını omzuna alıyor. Ece’ye bakıyor. “Hangi hastane?” diyor. “Kadıköy’de hangisi? Ben adres yazmıştım bir kere, kaybettim. Şimdi gideceğiz. Hepimiz.”'],
      [N, 'Ece Selim’le anlaşmıştı. Dokuzda acilin kapısında. Önlük, bir koridor, birkaç dakika. Sonra Ece kendi zamanında söyleyecekti. Kendi zamanı gelmeden gelen bir anne.', 'selim_plan'],
      [N, 'Ece gerçeği söyleyecekti. Bu sabah, önlüksüz. Ama annesi “mutfakta, ayakta, bir yabancının önünde” konuşmayacağını söylüyor. Ece’nin gerçeğinin bile bir yere ihtiyacı var.', 'gercek_plan'],
      [N, 'Hülya Hanım’ı iskelede sen karşılayacaktın. Onunla yürüyecek, ona Kadıköy’ü, fırını, çatıyı anlatacaktın. Şimdi Hülya Hanım kapıda ve bir hastanenin yolunu soruyor.', 'karsila_plan'],
      [N, 'Kaan balkondan içeri giriyor ya da mutfaktan çıkıyor. Ayakkabılarını giyiyor. Bağcıklarını bağlıyor; bu sefer açmıyor. Annesinin yanına duruyor. “Ben de geliyorum” diyor. Kimse ona “Hayır” demiyor.'],
      [N, 'Ece bir adım atıyor. Duruyor. Sana bakıyor. Hastaneye gitmek bir gösteri değil artık. Bir yolculuk. Sonu belli bir yol. Ama yolda yanında kim olacak, ne taşıyacak?']],
      ipucu: 'Bir hastaneye giderken Selim’e haber vermek bir kapıyı önceden açar. Bir eli tutmak yolu kısaltır. Bir annenin çantasını taşımak ise ona bir an nefes verir.',
      choices: [
        { t: 'Selim’e yaz: “Geliyoruz. Ece söyleyecek. Kapıda ol.”', to: 'h3', set: 'selim_haber' },
        { t: 'Yolda Ece’nin elini tut.', to: 'h3', set: 'el_tut2', guven: { ece: +1 } },
        { t: '“Hülya Hanım, çantanızı ben taşıyayım.”', to: 'h3', set: 'canta_tasi', toast: 'Hülya Hanım çantayı verdi. Ağırdı. İçinde bir defter vardı.' }] },

    h3: { set: 'hastane', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Selim bir dakika içinde cevap veriyor: “Kapıdayım. Kahvem de var. Ona bir tane alırım.” Sonra bir mesaj daha: “Ece söyleyecek mi? Gerçekten mi? Ben ayakta alkışlarım. İçimden.”', 'selim_haber'],
      [N, 'Ece’nin eli soğuk. Yolda bırakmıyorsun. Hülya Hanım önde yürüyor, ikinizi görmüyor. Bir köşede dönüp bakıyor; eller. Bir şey söylemiyor. Önüne dönüyor. Adımlarını yavaşlatıyor.', 'el_tut2'],
      [N, 'Hülya Hanım’ın çantası ağır. İçinde bir defter var; kapağı mavi, köşeleri yıpranmış. Hülya Hanım yolda bir kez çantaya bakıyor, defterin orada olduğunu görüyor, rahatlıyor. Ne defteri bu? Sormuyorsun.', 'canta_tasi'],
      [N, 'Yol. Yeldeğirmeni’nden hastaneye on beş dakika. Hülya Hanım taksi istemiyor; yürümek istiyor. Her köşede bir şey soruyor. “Bu fırın mı?” Değil. “Bu kafe mi?” Değil. Kızının hayatını bir harita gibi okumaya çalışıyor.'],
      [N, 'Kaan annesinin yanında yürüyor; bir adım geride, sonra yanında, sonra yine bir adım geride. Hülya Hanım bir an duruyor, Kaan’ı koluna takıyor. Kaan bir daha geride kalmıyor.'],
      [N, 'Devlet hastanesinin acil girişi. Bir hafta önce Kaan’ı buraya getirmiştiniz, ateşler içinde. Kaan kapıya bakıyor. Bu sefer ayakları üstünde. Hülya Hanım ise kapıya bir tapınak gibi bakıyor.'],
      [N, 'Triyaj masasındaki hemşire. Bir hafta önceki. Gözlükleri yine saçının üstünde. Kaan’ı görüyor, tanıyor. Başıyla selam veriyor. Sonra Ece’yi görüyor. “Sağ alt lob” diyor kendi kendine, gülümseyerek. Ece’nin kim olduğunu tahmin etmiş.'],
      [N, 'Selim kapıda. Önlüklü, stetoskoplu, elinde iki karton bardak kahve. Hülya Hanım’ı görünce bir an duruyor. Sonra kahveyi uzatıyor. “Hülya teyze” diyor. “Ben Selim. Ece’nin sınıf arkadaşı.”'],
      [N, 'Hülya Hanım kahveyi alıyor. Selim’in önlüğüne bakıyor, isim kartına. Dr. Selim Kaya. Sonra kızına dönüyor. Kızının önlüğünde ya da hırkasında isim kartı yok.'],
      [N, 'Ece Selim’in önlüğünü giymiş, kolları uzun. Selim bunu görüyor ve bir an gözleri doluyor; kendi önlüğünü bir başkasının sırtında görmek. Ece önlüğün düğmelerine dokunuyor. Sonra çıkarıyor. Hastanenin kapısında. Selim’e geri veriyor.', 'selim_plan'],
      [N, 'Ece yeşil hırkasıyla duruyor. Kollarındaki un. Hastanenin floresan ışığında un daha beyaz görünüyor; bir önlüğün beyazı gibi. Ece kollarına bakıyor, silkelemiyor.', 'gercek_plan'],
      [N, 'Ece bir nefes alıyor. Annesine bakıyor. Ve bir buçuk yıllık o cümleyi, sabah sekizlerin, “yorucu”ların, bayram masalarındaki “bizim doktorumuz”un cümlesini söylüyor.'],
      ['ece', 'Anne. Ben burada çalışmıyorum. Hiç çalışmadım. Beşinci sınıfta bıraktım. Ameliyathanede bayıldım. İki kez. Bir buçuk yıldır bir fırında hamur yoğuruyorum. Gece onda gidiyorum, sabah altıda çıkıyorum. Perşembeleri şarkı söylüyorum. Bir barda.'],
      ['ece', 'Sen benim doktorum diyordun. Ben her sabah sana yalan söyledim. Her sabah. Özür dilerim. Ama pişman değilim. Bunu da bilmen lazım. Fırından pişman değilim.'],
      [N, 'Selim bir adım geri çekiliyor. Kahveyi bırakmıyor ama tutuşu değişiyor; bir doktorun değil, bir arkadaşın tutuşu. Ece’ye bakıyor. Başını bir kez, belli belirsiz sallıyor. Bir onay. “Söyledin” der gibi.'],
      [N, 'Acil kapısı açılıp kapanıyor. Bir sedye geçiyor. Bir hemşire Selim’i çağırıyor; Selim gitmiyor. Hülya Hanım’ın elinde karton bardak. Kahveden buhar yükseliyor. Hülya Hanım hiçbir şey söylemiyor.'],
      [N, 'Kaan annesine bakıyor. Sonra ablasına. Sonra yere. Bir aile, bir acil servisin kapısında, üçü de aynı kahverengi gözlerle, üçü de bir şey söylemeden. Selim kahveleri tutmaya devam ediyor.'],
      [N, 'Sonra kahveyi Selim’e geri veriyor. Kibarca. “Teşekkür ederim evladım” diyor. Sonra arkasını dönüyor ve hastanenin bahçesine doğru yürüyor. Yavaş. Dimdik. Mantosunun eteği rüzgârda.'],
      [N, 'Bekleme salonundaki piyano. Kapağı kilitli, üstünde saksı. Ece bir hafta önce ona bakmıştı. Şimdi bakmıyor. Gözleri annesinin sırtında.'],
      [N, 'Ece olduğu yerde. Kaan olduğu yerde. Selim iki kahveyle. Hülya Hanım bahçenin ortasındaki banka varıyor. Oturmuyor. Ayakta duruyor. Sırtı size dönük. Birinin gitmesi gerek.']],
      ipucu: 'Bir annenin arkasından gitmek onu yalnız bırakmamaktır, ama onun yalnızlığını da bozar. Ece’nin yanında kalmak onun yeni bir başlangıcını tutar. Kaan’ı göndermek ise bir kapıyı ona açar.',
      choices: [
        { t: 'Hülya Hanım’ın arkasından git.', to: 'h4', set: 'hulya_takip' },
        { t: 'Ece’nin yanında kal. “Söyledin. Bitti.”', to: 'h4', set: 'ece_kal', guven: { ece: +1 } },
        { t: 'Kaan’a dön: “Annenin yanına sen git.”', to: 'h4', set: 'kaan_git', guven: { kaan: +1 } }] },

    h4: { set: 'hastane', mood: G, on: ['hulya'], lines: [
      [N, 'Hastane bahçesi. Kasım sonunun soğuğu. Bankların çoğu boş. Bir köşede bir hemşire, yanında bir hasta yakını, bir termostan çay paylaşıyorlar. Bir ağaçta son birkaç sarı yaprak, rüzgârda tutunmaya çalışıyor.'],
      [N, 'Bahçe. Kuru yapraklar, bir çeşme, kırık bir bank. Hülya Hanım’ın yanına geliyorsun. Bir şey söylemiyorsun. O da söylemiyor. Bir süre ikiniz de çeşmenin sesini dinliyorsunuz.', 'hulya_takip'],
      [N, 'Ece’nin yanında kalıyorsun. Ece kapının önündeki basamağa oturuyor. Selim kahveyi uzatıyor; Ece bu kez alıyor. İçiyor. “Söyledim” diyor. “Söyledim.” Selim yanına oturuyor. Sen öbür yanına.', 'ece_kal'],
      [N, 'Bir süre sonra Hülya Hanım sizi çağırıyor. Bahçeden, elini kaldırarak. Ece’yi değil. Seni. Ece sana bakıyor; “Git” diyor. Bahçeye yürüyorsun.', 'ece_kal'],
      [N, 'Kaan annesinin yanına gidiyor. Hülya Hanım onu görüyor. Kaan bir şey söylemeden yanına duruyor. Sonra Hülya Hanım oğlunun koluna giriyor. Bir süre sonra sana el ediyor. Seni çağırıyor.', 'kaan_git'],
      [N, 'Hülya Hanım bankın yanında. Gözleri kuru. Çantasını istiyor senden ya da kendi çantasını açıyor. Mavi kapaklı defteri çıkarıyor. Açıyor. Sayfalar el yazısı. Eski. Bir öğretmenin yazısı gibi düzgün.'],
      ['hulya', 'Ben öğretmen olacaktım, biliyor musun? Edebiyat. Kazandım da. Bursa’da. Sonra Ece’nin babasıyla evlendim. “Eczacının karısı öğretmenlik mi yapar” dedi annem. Yapmadım. Bu defter benim. Ders planlarım. Hiç girmediğim derslerin.'],
      [N, 'Defterin sayfalarında şiirler, sorular, “Bu hafta Yunus Emre.” Tarihler otuz yıl öncesinin. Hülya Hanım defteri bir otobüste, bir gece, oğlunu ve kızını görmeye gelirken yanına almış.'],
      ['hulya', 'Ben Ece’ye hiç sormadım, “Sen ne olmak istiyorsun?” diye. Dedesi doktordu. Babası eczacı. “Ece de doktor olur” dedik. O da oldu. Olmaya çalıştı. Benim olmadığım şeyi ona yaptırdım. Bunu bugün öğrendim. Bir hastanenin kapısında.'],
      [N, 'Hülya Hanım bir sayfayı gösteriyor. Bir şiir; kendi yazmış. Altında bir not, kırmızı kalemle, sanki bir öğrencisine yazmış gibi: “Güzel. Ama korkak. Daha cesur yaz.” Kendi şiirine, kendi öğretmen sesiyle.'],
      [N, 'Hülya Hanım defteri kapatıyor. Elleri titremiyor. Ece’nin elleri gibi. Hamuru yoğururken, mikrofonu tutarken, röntgeni okurken titremeyen eller. Bu ellerin nereden geldiğini şimdi görüyorsun.'],
      [N, 'Hülya Hanım defteri sana uzatıyor. Bir sayfa açık. Bir şiir. Yunus Emre değil; kendi yazmış, otuz yıl önce. İki dize okuyabiliyorsun: “Kapıyı kim çalsa ben açarım / bir tek kendi kapımı açamam.” Defteri geri alıyor.'],
      ['hulya', 'Bir buçuk yıl. Her sabah. Ben de her sabah ona inandım. Neden inandım biliyor musun? Çünkü inanmak istiyordum. Benim doktorum. Siz ev arkadaşısınız. Söyleyin bana. Kızım iyi mi? Gerçekten iyi mi?'],
      [N, 'Hülya Hanım kuru bir yaprağı ayağıyla yerinden oynatıyor. Yaprak çeşmenin dibine kayıyor. Hülya Hanım ona bakıyor. “Ece küçükken yaprak toplardı” diyor. “Kitapların arasında kuruturdu. Anatomi kitabının arasında da vardır. Bakın, eminim vardır.”'],
      [N, 'Bir annenin bir yabancıya sorduğu en zor soru bu. Kızım iyi mi. Ece’yi bir buçuk aydır tanıyorsun. Gece dörtte iki kez kilitlenen bir kapı, bir menemen, bir şarkı, bir çatı arası.'],
      [N, 'Hülya Hanım’ın ellerinde defter. Parmakları kapağın yıpranmış köşesinde. Otuz yıl bir çantadan bir çantaya taşınmış bir defter. Bir eczanenin arka odasında, bir mutfak çekmecesinde, bir gece otobüsünde.'],
      [N, 'Bahçede bir hemşire sigara içiyor. Bir çocuk babasının elini tutmuş, acile yürüyor. Hülya Hanım cevabını bekliyor. Bir öğretmen gibi; acele yok, ama soru geri alınmaz.']],
      ipucu: 'Bir anneye kızını anlatmak bir hediyedir. Ona bir kapı göstermek bir yol. Ona bir düşmanı göstermek ise ona bir savaş verir.',
      choices: [
        { t: 'Ece’yi anlat: fırını, Cemal Abi’yi, Arka Oda’yı, titremeyen ellerini.', to: 'h5', set: 'ece_ovgu', guven: { ece: +1 } },
        { t: '“Selim, dekanlıkta bir dosyanın açık olduğunu söyledi. Dönmek isterse.”', to: 'h5', set: 'dekanlik' },
        { t: 'Tolga’yı anlat: ilanı, zarfı, tehditleri. “Size de oyun oynuyor.”', to: 'h5', set: 'tolga_anlat' }] },

    h5: { set: 'sokak', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Anlatıyorsun. Bir menemen. Avuçlarındaki yanıklar. Cemal Abi’nin “Doktor elleri.” Arka Oda’da, on iki masanın önünde, bir şarkı. “Gece yoğurduğum her şey sabah ekmek olur.” Hülya Hanım gözlerini kapatıyor. Dinliyor.', 'ece_ovgu'],
      [N, 'Hülya Hanım bir şey söylemiyor. Sonra yalnızca soruyor: “Şarkıyı kim yazdı?” Ece yazdı, diyorsun. Hülya Hanım gözlerini açıyor. Bir öğretmen gibi bakıyor. “Hece ölçüsü var mı?” Bilmiyorsun. Hülya Hanım gülüyor; ilk kez.', 'ece_ovgu'],
      [N, 'Hülya Hanım başını sallıyor. “Açık bir dosya” diyor. “Bir kapı.” Sonra duruyor. “Ama ben artık o kapıyı ona göstermeyeceğim. Kendisi bulursa bulsun. Ben bulmadım, o bulsun.”', 'dekanlik'],
      [N, 'Hülya Hanım’ın yüzü değişiyor. Ders defterini kapatan kadın gidiyor; eczacının karısı geliyor. “Beni gece aradı” diyor. “Kefil diye. Çocuğumla. Ben o adama bir şey göstereceğim. Bir edebiyat öğretmeni ne gösterir, bilmiyorsa.”', 'tolga_anlat'],
      [N, 'Öğle. Hastaneden çıkıyorsunuz. Hülya Hanım bir şey istiyor: fırını görmek. Ece duruyor. “Şimdi mi?” diyor. “Şimdi” diyor annesi. “Gündüz. Gece göremem. Gece uyurum. Bir buçuk yıldır uyuyorum. Uyanayım.”'],
      [N, 'Yeldeğirmeni. Duvar resimleri. Hülya Hanım her birinin önünde bir saniye duruyor. Gözleri kapalı kadının önünde biraz daha uzun. Bir şey söylemiyor. Ama yürümeye devam etmeden önce başını hafifçe eğiyor.'],
      [N, 'Ece bir köşede duruyor. Annesinin gözleri kapalı kadına eğilişini izliyor. “Ben her gece bu resmin önünden geçiyorum” diyor alçak sesle, sana. “Bir kere bile durmadım. Annem ilk geçişte durdu.”'],
      [N, 'Gece Fırını. Kepenk yarı inik. Cemal Abi içeride, bir tabureye oturmuş, uyukluyor; ama sesleri duyunca gözlerini açıyor. Kepengi kaldırıyor. Ece’yi görüyor. Hülya Hanım’ı görüyor. Bir anda anlıyor.'],
      [N, 'Fırının içi sıcak. Dışarıdaki kasım soğuğundan sonra bir kucak gibi. Hülya Hanım mantosunun düğmelerini açıyor. Bir kere, iki kere. Bir buçuk yıl sonra ilk kez kızının dünyasında üşümüyor.'],
      [N, 'Cemal Abi önlüğünü siliyor. Hülya Hanım’a elini uzatmıyor; unlu. Başını eğiyor. “Hanımefendi” diyor. “Kızınız bu fırının en iyi hamurcusu. Benden iyi. Benim babamdan da iyi.”'],
      [N, 'Hülya Hanım fırının içine bakıyor. Un çuvalları, tahta tezgâh, taş fırının ağzı. Çivide asılı bir bone. Kızının bonesi. Hülya Hanım boneye uzun uzun bakıyor.'],
      [N, 'Cemal Abi bir somun alıp ikiye bölüyor. Hülya Hanım’a uzatıyor. “Ekmek reddedilmez” diyor. “Bu fırının kuralı.” Hülya Hanım alıyor. Ekmeğin içinden buhar çıkıyor. Kokluyor.'],
      [N, 'Ece bir adım geride duruyor. Annesinin fırına girmesini, bonesine bakmasını, ekmeği almasını izliyor. Bir buçuk yıldır kimseye göstermediği bir yer. Bir sırrın içine biri girince sır neye dönüşür? Ece’nin yüzünde cevap yok. Ama korku da yok.'],
      [N, 'Kaan tezgâhın kenarına dokunuyor. Çatının kirişlerinde asılı “Yediklerim” listesi: “Cemal abi: ekmek, ödenecek.” Cebinden bozuk paraları çıkarıyor, tezgâha bırakıyor. Cemal Abi bakıyor. Almıyor. Kaan’ın cebine geri koyuyor.'],
      [N, 'Hülya Hanım fırının tahta tezgâhına dokunuyor. Yıllar boyunca hamurla cilalanmış, ortası çukurlaşmış bir tahta. Kızının ellerinin bir buçuk yıl boyunca dokunduğu yer. Elini kaldırmıyor. Isısını hissediyor gibi.'],
      [N, 'Cemal Abi’nin radyosu çalıyor. Eski bir şarkı. Hülya Hanım başını kaldırıyor. “Bu şarkı” diyor. “Biz bunu düğünümüzde...” Cümlesini bitirmiyor. Cemal Abi radyonun sesini biraz açıyor.'],
      [N, 'Hülya Hanım ekmeği ısırıyor. Çiğniyor. Yutuyor. Sonra kızına dönüyor. “Bunu sen mi yaptın?” Ece başını sallıyor. Hülya Hanım bir lokma daha alıyor. Bir şey söylemiyor. Bir şey söylemesi gerekmiyor.']],
      ipucu: 'Bir annenin önünde hamur yoğurmak bir gösteridir, ama bir itiraf da olabilir. Onları yalnız bırakmak bir aileye bir fırın verir. Cemal Abi’yi konuşturmak ise bir babanın yerini doldurur.',
      choices: [
        { t: '“Ece, annene bir ekmek yoğur. Şimdi. Önünde.”', to: 'h6', set: 'ekmek_yap', guven: { ece: +1 } },
        { t: 'Kaan’ı al, kepengin dışına çık. Onları yalnız bırak.', to: 'h6', set: 'firin_birak', guven: { kaan: +1 } },
        { t: '“Cemal Abi, Ece’nin ilk gecesini anlatır mısınız?”', to: 'h6', set: 'cemal_tanistir' }] },

    h6: { set: 'apartman', mood: G, on: ['hulya', 'ece', 'tolga'], lines: [
      [N, 'Ece bonesini çividen alıyor. Takıyor. Kollarını sıvıyor. Bir avuç un, bir tas su, maya. Ellerini hamura gömüyor. Hülya Hanım tezgâhın öbür tarafında. Kızının ellerini izliyor. Titremeyen elleri.', 'ekmek_yap'],
      [N, 'Ece yoğururken konuşmuyor. Hülya Hanım da. Yalnızca hamurun sesi; yumuşak, ritmik, bir kalp gibi. Bir yerde Hülya Hanım elini uzatıyor, hamura dokunuyor. Ece durmuyor. Annesinin eli de hamurda kalıyor.', 'ekmek_yap'],
      [N, 'Kaan’la kepengin önünde oturuyorsunuz. Tahta kasaların üstünde. İçeriden sesler; alçak, uzun. Bir kez Ece’nin gülüşü. Bir kez Hülya Hanım’ın sesi yükseliyor, sonra iniyor. Kaan dizlerini kucaklıyor. “Bu iyi” diyor. “Bağırıyorlarsa iyi.”', 'firin_birak'],
      [N, 'Cemal Abi anlatıyor. Bir gece, bir buçuk yıl önce. Kapıda yağmurdan sırılsıklam bir kız. “İş var mı?” Elleri. “Doktor elleri” demiş. Kız ağlamış. Hülya Hanım bunu dinlerken ekmeği tutuyor. Ekmeği bırakmıyor.', 'cemal_tanistir'],
      [N, 'Cemal Abi bir şey daha söylüyor, alçak sesle: “Bir babası olmalıydı bu kızın, burada, o gece. Ben oldum. Bir gece. Sonra her gece.” Hülya Hanım başını eğiyor. Ağlamıyor. Bir teşekkür gibi eğiyor.', 'cemal_tanistir'],
      [N, 'Fırından çıkarken Hülya Hanım’ın kucağında sıcak bir somun. Ece’nin yoğurduğu ya da Cemal Abi’nin verdiği. Hülya Hanım onu bir bebek gibi taşıyor; iki koluyla, göğsüne bastırarak.'],
      [N, 'Kepengin önünde Cemal Abi elini sallıyor. Hülya Hanım dönüp bakıyor, bir şey söylüyor, duyamıyorsun. Cemal Abi gülüyor. Sonra kepengi indiriyor. Uyuması lazım. Bu gece Ece işe gelecek.'],
      [N, 'Öğleden sonra dört. Lale Apartmanı’na dönüyorsunuz. Kapı aralık. Merdiven boşluğunda bir koku. Nane sakızı. Biber. Hülya Hanım burnunu kırıştırıyor. Dün geceki telefondan tanımıyor ama bir şey seziyor.'],
      [N, 'Merdivenin ilk basamakları. Hülya Hanım saymaya başlıyor; Kaan onunla birlikte. Bir, iki, üç. Annenle aynı. Bütün anneler bu merdiveni sayıyor. Otuz dokuzuncuya gelmeden duruyorlar.'],
      [N, 'İkinci katın sahanlığında Tolga. Lacivert takım, makosenler, gümüş yüzük. Elinde deri bir dosya. Bir basamağa oturmuş, telefonuna bakıyor. Sizi görünce kalkıyor. Gülümsüyor. Geniş, fazla geniş.'],
      ['tolga', 'Hülya Hanım! Ne güzel. Dün telefonda konuşmuştuk. Size zahmet olmasın diye ben geldim. Kâğıtlar hazır. Bir imza. Kefaletten kurtulursunuz. Bu evin dertleri sizin derdiniz olmaz artık.'],
      [N, 'Ece annesinin önüne geçmek istiyor. Annesi onu kolundan tutuyor, yerinde tutuyor. Bir annenin eli. Ece bunu bir buçuk yıl önce de hissetmiş olmalı; fakülteye ilk gittiği gün, kapıda. Şimdi bir merdivende.'],
      [N, 'Dosyayı açıyor. Bir kâğıt. Antetli. “Kefaletin sona erdirilmesi ve tahliye taahhüdü.” Altında iki imza yeri; biri Hülya Hanım için, biri Ece için. Ece’nin yeri de boş.'],
      ['tolga', 'Doktor hanımın da imzası lazım. Ama bunu hallederiz. Annesi ikna eder. Değil mi? Anneler her şeyi halleder. Benim annem de hallederdi.'],
      [N, 'Kombi bakımı günü bu ayakkabıların izini fotoğrafladın. Topuğunda bir çentik. Tolga basamakta duruyor; ayakkabısının topuğu sana dönük. Çentik orada. Aynı çentik.', 'iz_foto'],
      [N, 'Sokağın karşısında, gece yarısı, bir arabanın içinden fotoğraf çeken adamı sen de fotoğraflamıştın. Plaka, yüzük. Şimdi aynı yüzük, bir dosyanın kenarını tutuyor.', 'tolga_foto'],
      [N, 'İlanın ekran görüntüleri telefonunda, tarih ve saatle. Leyla’da, Ege’de, kendi e-postanda. Böreğin tepsisi. Zarf. Tolga silmişti. Sen kaydetmiştin.', 'ilan_kaydet'],
      [N, 'Kaan Tolga’nın ayakkabılarına bakıyor. Sonra yüzüğüne. Çatı kapısının aralığından gördüğü yüzük. Kaan bir şey söylemiyor ama bir adım geri gidiyor, ablasının arkasına. Tanıdı. Ece bunu hissediyor.'],
      [N, 'Hülya Hanım kâğıda bakıyor. Gözlüğünü takıyor. Okuyor. Bir edebiyat öğretmeni gibi okuyor; her kelimeyi, her virgülü. Tolga bir kalem uzatıyor. Altın renkli, ağır. Hülya Hanım kaleme bakıyor.']],
      ipucu: 'Bir anneye “imzalamayın” demek ona güvenmektir. Bir delili Tolga’nın yüzüne göstermek kozunu erken açmaktır. Bir avukatı hoparlöre almak ise bu merdivene bir hukuk getirir.',
      choices: [
        { t: '“Hülya Hanım, imzalamayın. Bu kâğıt yasal değil.”', to: 'h7', set: 'imzalama' },
        { t: 'Telefonu çıkar, ilanın ekran görüntüsünü Tolga’ya göster.', to: 'h7', set: 'ilan_goster' },
        { t: 'Leyla’yı ara, hoparlöre al: “Avukatımız dinliyor.”', to: 'h7', set: 'leyla_ara' }] },

    h7: { set: 'apartman', mood: 'gergin', on: ['hulya', 'tolga', 'saniye'], lines: [
      [N, 'Hülya Hanım kalemi almıyor. Gözlüğünü çıkarıyor, katlıyor, çantasına koyuyor. “İmzalamıyorum” diyor. “Bu çocuk okumuş. Ben de okudum. Edebiyat. Bu kâğıt kötü yazılmış. Bir de yalan söylüyor.”', 'imzalama'],
      [N, 'Telefonu Tolga’ya uzatıyorsun. Ekranda ilan. “Moda’ya 5 dakika.” Börek. Zarf. Tolga bakıyor. Gülümsemesi bir an donuyor; sonra yeniden yerine oturuyor. “Bir portföy çalışması” diyor. “Hayal etmek suç değil.”', 'ilan_goster'],
      [N, 'Hülya Hanım ekrana eğiliyor. Zarfı görüyor. “Bu ne?” Kira zarfı, diyorsun. Salı. Kayboldu. Hülya Hanım Tolga’ya bakıyor. Uzun. Bir öğretmenin kopya çeken öğrenciye baktığı gibi.', 'ilan_goster'],
      [N, 'Leyla’nın sesi hoparlörden, merdiven boşluğunda yankılanıyor: “Tolga Bey, merhaba. Av. Leyla Aksoy. Kefaletin sona erdirilmesi için kiraya verenin onayı gerekir, tahliye taahhüdü ise ancak kiracı tarafından verilebilir. Kefil kiracı adına imza atamaz. Bu kâğıdın hukuki karşılığı yok.”', 'leyla_ara'],
      [N, 'Tolga telefona bakıyor. Yüzü bir an kızarıyor. “Hanımefendi” diyor, “bu bir dostane teklif.” Leyla: “Dostane teklifleri arabulucunun masasında konuşuruz. 12 Aralık, saat on. Görüşmek üzere.” Telefon kapanıyor.', 'leyla_ara'],
      [N, 'Merdivenin üstünden Umut’un kapısı aralanıyor. Umut eşikte, kulaklığı boynunda, elinde telefonu. Kayıt ışığı kırmızı. Bir şey söylemiyor. Yalnızca orada duruyor. Tolga yukarı bakıyor, kırmızı ışığı görüyor.'],
      [N, 'Tolga dosyayı kapatıyor. Sertçe. Bir an kimseye bakmıyor. Sonra sesini yumuşatıyor, eski tonuna dönüyor. Ama gözleri dönmüyor.'],
      ['tolga', 'Peki. Arabulucuda görüşürüz. Bu arada bir bilgi: çocuk polisine bir bildirim yaptım dün. Kayıp bir çocuk, bu adreste. Vatandaşlık görevi. Biri gelir yakında. Sorar. Bakarsınız.'],
      [N, 'Çocuk polisi. Leyla’nın sözleri: “Bu dosyayı ben açmam. Siz kapatırsınız. En kısa sürede.” Kapatmak için bir anne gerekiyordu. Şimdi bir anne merdivende duruyor.'],
      [N, 'Kaan’ın yüzü bembeyaz. Ece bir adım öne çıkıyor. Ama Hülya Hanım daha hızlı. Merdiveni bir basamak çıkıyor, Tolga’nın karşısına geçiyor. Tolga ondan bir basamak yukarıda. Yine de Hülya Hanım daha uzun görünüyor.'],
      ['hulya', 'Çocuk polisi gelsin. Ben annesiyim. Buradayım. Çocuğum benimle. Kayıp değil artık. Bunu ben söylerim. Size bir şey söyleyeyim mi? Bir daha beni gece arama. Bir daha kızımın kapısının koluna dokunma.'],
      [N, 'Hülya Hanım’ın sesi merdiven boşluğunda yankılanıyor. Bir sınıfı susturmak için yapılmış bir ses; otuz yıl kullanılmamış, ama paslanmamış. Bir yerde bir kapı açılıyor. Bir yerde bir kapı kapanıyor. Bütün apartman dinliyor.'],
      [N, 'Kapı kolu. Hülya Hanım bunu nereden biliyor? Kaan. Fırında, kepengin önünde, ya da hastane bahçesinde anlatmış olmalı. Tolga’nın elleri dosyada beyazlaşıyor.'],
      [N, 'İkinci katın kapısı açılıyor. Saniye Teyze. Gözlüğü burnunda, defteri elinde, Paşa ayaklarının dibinde. Kapının eşiğinde duruyor. Defterini açıyor. Kalemini topuzundan çıkarıyor.'],
      [N, 'Saniye Teyze “bir gün gelirim, bir masaya” demişti. “Bir hâkimin karşısında da yazdığımı okurum.” Şimdi bir merdivende, bir hâkim yok, ama bir Tolga var. Defteri açık.', 'saniye_tanik'],
      [N, 'Tolga Saniye Teyze’yi görüyor. Defteri görüyor. Bir şey hatırlıyor; bir cam, bir top, çocukluğu. Bir basamak aşağı iniyor. Sonra bir tane daha. Ama gitmiyor. Bir şey bekliyor.']],
      ipucu: 'Bir defteri okumak bir apartmanın hafızasını konuşturur. Bir kapıyı göstermek bir sınır çizer. Nevzat Bey’i çağırmak ise bir yeğene amcasının yüzünü gösterir.',
      choices: [
        { t: '“Saniye Teyze, defterinizi okur musunuz? Yüksek sesle.”', to: 'h8', set: 'saniye_oku', toast: 'Saniye Teyze gözlüğünü burnunun ucuna itti.' },
        { t: 'Aşağı, apartman kapısını göster: “Çıkış orada, Tolga Bey.”', to: 'h8', set: 'kapi_goster' },
        { t: 'Nevzat Bey’i ara: “Yeğeniniz merdivende. Gelir misiniz?”', to: 'h8', set: 'nevzat_cagir', guven: { nevzat: +1 } }] },

    h8: { set: 'ev', mood: 'gece', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Saniye Teyze okuyor. Yüksek sesle, bir terzinin ölçü okuması gibi. “Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. Aşağı. Hızlı. Kapıyı açık bıraktı.” Sonra bir önceki salı. Bir önceki perşembe.', 'saniye_oku'],
      [N, 'Tolga bir şey söylemek için ağzını açıyor. Saniye Teyze sayfayı çeviriyor. “Üç gece. Karşıda siyah araba. Plaka...” Plakayı okuyor. Tolga’nın plakası. Tolga son basamakları hızlı iniyor. Kapıyı açık bırakıyor. Yine.', 'saniye_oku'],
      [N, 'Aşağıyı gösteriyorsun. Tolga sana bakıyor. Sonra Saniye Teyze’ye, Hülya Hanım’a, Ece’ye. Dört kişi bir merdivende. Tolga basamakları iniyor. Tık tık. Kapı kapanıyor. Bu sefer kapalı.', 'kapi_goster'],
      [N, 'Nevzat Bey’i arıyorsun. Açıyor. “Merdivende mi?” diyor. “Tolga mı? Ver ona.” Telefonu Tolga’ya uzatıyorsun. Tolga almak istemiyor. Alıyor. Nevzat Bey’in sesi, telefondan, merdiven boşluğunda: “Anahtarı getir. Bugün. Kırmızı ipliyi.”', 'nevzat_cagir'],
      [N, 'Tolga telefonu geri veriyor. Bir şey söylemeden iniyor. Ama yüzünde bir şey var; yalnızca bir an. Bir amcanın sesinden korkan bir çocuğun yüzü. Sonra kapı kapanıyor.', 'nevzat_cagir'],
      [N, 'Merdiven bir süre sessiz. Sonra Saniye Teyze defterini kapatıyor. Hülya Hanım’a bakıyor. “Siz annesiniz” diyor. Hülya Hanım “Siz terzisiniz” diyor. Bu apartmanda bu cümleler bir parola gibi. Saniye Teyze içeri davet ediyor. Hülya Hanım giriyor.'],
      [N, 'Akşam. Mutfak. Hülya Hanım’ın içli köfteleri, Cemal Abi’nin ekmeği, annenin son kavanozu. Hülya Hanım masanın başında. Ece yanında. Kaan karşısında. Sen. Bir de Saniye Teyze; davet edilmeden geldi, davet edilmiş gibi oturdu.'],
      [N, 'Masada konuşulan tek şey yemek. Kimse Tolga’yı, hastaneyi, fırını konuşmuyor. Saniye Teyze Paşa’nın yaşını anlatıyor. On dört. Hülya Hanım “Bizim de bir kedimiz vardı” diyor. Kaan “Yoktu” diyor. Hülya Hanım “Gizli vardı. Balkonda” diyor. Herkes gülüyor.'],
      [N, 'Hülya Hanım yemek boyunca konuşmuyor. Sonunda telefonunu çıkarıyor, bir numara arıyor, hoparlöre almadan. “Ben” diyor. “Buradayım. İkisi de. İyiler.” Karşı taraftan bir şey. Hülya Hanım dinliyor. “Hayır” diyor. “Dönmüyorlar. Ben bir hafta kalıyorum.”'],
      [N, 'Saniye Teyze içli köfteyi tadıyor. Gözlerini kapatıyor. “Bursa” diyor. “Antep değil, Bursa. Biraz farklı. Biraz daha yumuşak.” Hülya Hanım gülümsüyor. Bir terzi bir öğretmenin köftesinin dikişlerini tanıyor.'],
      [N, 'Telefonu kapatıyor. Kaan’a bakıyor. “Baban” diyor. “Kızgın. Ama ağladı. Telefonda. Otuz yılda ilk kez.” Kaan çatalını bırakıyor. Bir şey söylemiyor. Ece Kaan’ın elini masanın altından tutuyor.'],
      [N, 'Hülya Hanım bir an Ece’ye dönüyor. “Bir hafta kalacağım” diyor. “Senin evinde. Bu evin kirasını konuşacağız. Kefil benim. O adamın karşısına ben de çıkacağım.” Ece bir şey söylemiyor. Annesinin elini tutuyor.'],
      [N, 'Mülakat. Cuma. Burak’ın bankası. Annenin verdiği bilet çantanda. Yarın sabah dokuzda otobüs kalkacak. Hülya Hanım’ın masasında oturup bunu düşünüyorsun. Bir aile bir masada birleşirken, sen bir otobüs koltuğunu düşünüyorsun.', 'izmir_evet'],
      [N, 'Annene “Burada bir hayatım var” demiştin. Hülya Hanım’ın masasına bakıyorsun. İçli köfte, ekmek, bir terzi, bir abla, bir kardeş. Bir hayat. Annene bir fotoğraf gönderiyorsun. Masanın. Annen bir kalp gönderiyor.', 'izmir_hayir'],
      [N, 'Yemekten sonra Hülya Hanım bulaşıkları yıkıyor. Kimseye izin vermiyor. Ece kurulamak istiyor; izin veriyor. İkisi lavabonun başında, yan yana. Hülya Hanım bir şarkı mırıldanıyor. Ece bir yerinde katılıyor. Aynı şarkı. Bir ninni.'],
      [N, 'Gece on bir. Kaan yanına geliyor. Cebinden bir şey çıkarıyor. Bir anahtar. Eski, paslı; Melahat Hanım’ın “Çatı” zarfındaki anahtar. Ece yeni kilidi takınca anahtar Kaan’a geçmiş. Şimdi sana uzatıyor.'],
      [N, 'Kaan anahtarı avucunda bir an daha tutuyor. Bir ay boyunca bu anahtar onun evinin anahtarıydı. Bir çatı arası, bir şilte, bir pencere. Şimdi annesi aşağıda. Anahtarı bırakıyor.'],
      ['kaan', 'Ben bu gece annemin yanında uyuyacağım. Kanepede. Çatı boş. Bir gece de sen kullan. Oradan bütün Kadıköy görünüyor. Yalnız çıkma ama. Yalnız çıkınca insan üşüyor. Ben bilirim.'],
      [N, 'Kaan gitmeden önce bir şey daha söylüyor, kapıda: “Pencerenin camında bir kelime var. Buğuya yazmıştım. Silme. Ya da sil. Artık doğru değil. Ben evdeyim.” Sonra salona, annesinin yanına gidiyor.'],
      [N, 'Anahtar avucunda. Soğuk, ağır. Çatının penceresinden bütün Kadıköy. Bir duvarın öbür tarafında Umut. Bir telefonun ucunda Ege. Ya da yalnızca sen, bir battaniye ve şehir.']],
      ipucu: 'Bir çatıya kimi çağırdığın, gecenin kimin hatırasında kalacağını belirler. Yalnız çıkmak da bir cevaptır, kendine.',
      choices: [
        { t: 'Duvara dört kez vur. Umut’u çatıya çağır.', to: 'h9', set: 'cati_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Bir çatı var. Şehir var. Gelir misin?”', to: 'h9', set: 'cati_ege', guven: { ege: +1 } },
        { t: 'Yalnız çık. Bir battaniye al.', to: 'h9', set: 'cati_yalniz' }] },

    h9: { set: 'apartman', mood: 'gece', son: true, on: ['umut?cati_umut', 'ege?cati_ege'], lines: [
      [N, 'Dört tık. Bir dakika. Umut kapıda, elinde iki battaniye ve bir termos. “Dört tık” diyor. “Buradayım demekti. Ama sen ‘gel’ diye kullandın. Kelimeyi değiştirdin.” Gülüyor. Çatıya çıkıyorsunuz.', 'cati_umut'],
      [N, 'Çatı arası. Kaan’ın şiltesi, kamp lambası, kirişlerde Kaan’ın son şarkısı. Umut pencereyi açıyor. Kadıköy. Işıklar, çatılar, uzakta deniz. Umut mikrofonunu çıkarmıyor. “Bunu kaydetmeyeceğim” diyor. “Bunu ben dinleyeceğim. Bir kere.”', 'cati_umut'],
      [N, 'Umut kirişlerdeki şarkıyı okuyor. Kaan’ın son kıtası. “Basmadan geçtim, kimse uyanmasın diye.” Umut gülümsüyor. “Bu çocuk benden iyi bir ses teknisyeni olacak” diyor. “Neyin ses çıkaracağını, neyin susacağını biliyor.”', 'cati_umut'],
      [N, 'Umut’un omzu omzunda. Battaniye ikinizin üstünde. Uzakta bir vapur düdüğü. Umut “Re bemol” diye fısıldıyor. Sonra sana dönüyor. Yüzü çok yakın. Bir şey söylemiyor. Sen de. Bir karış değil artık. Bir nefes.', 'cati_umut'],
      [N, 'Ege yirmi dakika sonra kapıda. Bisiklet kaskı elinde, nefes nefese. “Kurbağalıdere’den buraya rekor” diyor. Elinde bir defter ve bir paket gofret. Çatıya çıkıyorsunuz.', 'cati_ege'],
      [N, 'Ege pencereyi açıyor ve hiçbir şey söylemiyor. Uzun süre. Sonra defterini açıp çizmeye başlıyor. Kadıköy’ün çatıları. Sonra bir şey fark ediyorsun: çizdiği çatılar değil. Sen. Pencerenin önünde, battaniyeyle.', 'cati_ege'],
      [N, 'Ege bir ara çizmeyi bırakıp pencereden dışarı bakıyor. “Eskişehir’de çatılar düzdür” diyor. “Burada hepsi eğri. Her biri başka yöne bakıyor. Kimse kimseye uymuyor. Ama hepsi aynı gökyüzünün altında.”', 'cati_ege'],
      [N, 'Ege defteri sana uzatıyor. Çizimin altında: “Bu projenin asıl haritası.” Gofreti ikiye bölüyor. Yarısını sana. Elleri bir an seninkinin üstünde kalıyor. Gofret kırıntıları battaniyeye dökülüyor. Kimse silkelemiyor.', 'cati_ege'],
      [N, 'Yalnızsın. Battaniye omuzlarında. Kaan haklıydı; üşüyorsun. Ama pencereden bütün Kadıköy görünüyor. Senin balkonun aşağıda. Sardunyalar karanlıkta. Yan balkonda bir mikrofon standı. Uzakta bir kafenin söndürülmüş tabelası.', 'cati_yalniz'],
      [N, 'Şehrin sesleri yukarı kadar geliyor. Bir motor, bir köpek, bir vapurun uzak düdüğü. Umut burada olsa hepsinin notasını söylerdi. Ege burada olsa hepsini çizerdi. Sen yalnızca dinliyorsun.', 'cati_yalniz'],
      [N, 'Kirişte Kaan’ın son şarkısı. “Basmadan geçtim, kimse uyanmasın diye.” Altına kurşun kalemle bir satır ekliyorsun. Ne yazdığını kimse bilmeyecek. Sen bile sabah hatırlamayacaksın belki.', 'cati_yalniz'],
      [N, 'Aşağıdan, mutfaktan, Hülya Hanım’ın sesi geliyor; alçak, bir şarkı mırıltısı. Bir ninni mi? Ece’nin sesi ona katılıyor. Sonra Kaan’ın ağızla yaptığı bir ritim. Bir aile, gece yarısı, bir mutfakta. Çatının tahtaları bu sesi yukarı taşıyor.'],
      [N, 'Gece yarısını yirmi geçe telefonun çalıyor. Bilinmeyen bir numara. Kozyatağı kodlu. Bir kadın sesi, ağlamaklı, hızlı.'],
      [N, '“Merhaba, ben Nevzat Ersoy’un kızıyım. Babamın telefonunda sizin numaranız ‘Sardunya’ diye kayıtlı. Babam akşam Tolga’yla kavga etmiş. Telefonda. Bağırmış. Sonra göğsü sıkışmış.”'],
      [N, '“Şimdi hastanede. Yoğun bakımda değil, gözlemde. Ama sizi sordu. ‘Sardunyaları kim suluyor’ dedi. Bir de bir şey daha dedi. ‘Kırmızı ip’ dedi. ‘Tolga getirmedi.’ Bu ne demek bilmiyorum. Siz biliyor musunuz?”'],
      [N, 'Nevzat Bey’in kızı bir şey daha söylüyor: “Babam sizi çok seviyor. Hiç tanımadığım birini. Her pazar telefonda sizi anlatıyor. ‘Sabah suluyor’ diyor. Annemi anlatır gibi.” Sesi bir an kırılıyor. Sonra kendini toparlıyor.'],
      [N, 'Telefonun ekranında bir isim kalıyor: Sardunya. Senin adın onun telefonunda. Bir sabah kahvesinin, bir korkuluğun adı.'],
      [N, 'Battaniyeyi omzundan indiriyorsun. Gece birden soğuk. Şehrin ışıkları uzakta titriyor.'],
      [N, 'Kırmızı ip. Boş halka. Tolga getirmedi. Arabuluculuğa dört gün var. Ev sahibi hastanede. Ve ev sahibinin vekâletnamesi, ev sahibinin yeğeninde.'],
      [N, 'Pencerenin camında, buğunun içinde, silinmeye yüz tutmuş bir kelime: “Eve.” Parmağını camda gezdiriyorsun. Kelime siliniyor. Yerine bir şey yazmıyorsun.'],
      [N, 'Telefonu kapatıyorsun. Çatının penceresinden Kozyatağı görünmüyor. Ama bir yerde, şehrin öbür ucunda, bir hastane odasında bir adam, telefonunda bir kiracısını “Sardunya” diye kaydetmiş.'],
      [N, 'Pencereden aşağıya bakıyorsun. Sokak boş. Sokak lambası yanıp sönüyor. Karşı kaldırımda siyah bir araba yok. Ama bakkalın önünde, sokak lambasının altında, biri duruyor. Bir telefon ışığı. Tık tık. Sonra yürüyor. Gidiyor.']],
      gelecek: 'Ertesi sabah hastanede Nevzat Bey gözlerini açıyor ve ilk kez “Melahat” demiyor. Senin adını söylüyor. Sonra yatağının yanındaki dolabı gösteriyor: içinde Tolga’ya verdiği vekâletnamenin bir kopyası ve altında, kendi el yazısıyla, bir not.' }
  }
};
