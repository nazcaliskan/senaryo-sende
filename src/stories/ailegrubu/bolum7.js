import { N } from '../_ortak.js';

// Sessize Al · Bölüm 7: "Yedi Yıllık Mektup"
// Kutu açılır: Ege'nin yedi yıl önce yazdığı mektup, açılmamış. Selin'in nedeni. Kulaklıktaki kayıt: Selin'in sesi.
// Ardından kafede düğün kriz masası: salon yok, yer lazım. Anneanne yokuşunu önerir. Kuzguncuk yokuşunda keşif,
// müteahhide anneannenin kendi okuduğu cevap, Turgut Dayı'nın borcu için bir çözüm. Akşam yokuşta Ege; Alaz'ın daveti;
// Selin'in on dördüncü maddesi. Bölüm Onur'un yanlış mesajıyla biter: gizli belediye randevusu.
//
// EV SAHNESİ NOTU: Karacaların salonu ve mutfağı 'ev' mekânıyla; yatak odaları 'oda'.
// Mekânlar: oda, kafe, kuzguncuk, ev.
// Anlatıcı ağzından: Kuzguncuk muhtarı Şükrü Bey, bakkal, müteahhit Bülent Bey.
// Önceki bölümlerden okunan bayraklar: kutu_bugece, kutu_yarin, kutu_ege, ses_ege, ses_alaz, ses_selin, ses_sahiplen,
//   yuz_acik, son_vapur, ege_sen_gittin, mektup_ege, dc_sir, ameliyat_simdi, ameliyat_sonra, okuma_ders, okuma_anne,
//   tdayi_borc, tdayi_sor, sen_oku, oku_dogru, satma, bizimle_yasa, kucuk_dugun, v_alaz_dans.
// Bu bölümün bayrakları:
//   mektup_ac / mektup_birlikte / mektup_iade    Ege'nin mektubu (10. bölüm okur)
//   selin_affet / selin_kizgin / selin_anlatsin  Selin'in nedeni
//   tarafc_dinle / tarafc_sakla / tarafc_selin   Taraf C kaseti (Kemal Bey'in teybi; son şarkı "Görüldü", 10. bölüm okur)
//   yer_yokus / yer_gazino / yer_kucuk           düğün yeri için oyun
//   olcu_alaz / olcu_ege / olcu_arda             yokuşu kiminle ölçtün
//   borc_aile / borc_ege_kira / borc_dayi        Turgut Dayı'nın borcu (borc_ege_kira: Ege alt kata kiracı; 8-10 okur)
//   ege_kal_de / ege_bilmem / ege_yeni           yedi yıl sonra "Kal" sorusu
//   alaz_randevu / alaz_sonra / alaz_hayir       Alaz'ın daveti
//   madde_sil / madde_kal / madde_ege            Selin'in on dördüncü maddesi
//   bel_selin / bel_herkes / bel_anne            Onur'un yanlış mesajı: gizli nikâh (8. bölüm okur)

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'oda', bolum: 'Bölüm 7 · Yedi Yıllık Mektup', on: ['selin', 'ege?kutu_ege'], lines: [
      [N, 'Kutunun kapağı kalkıyor ve odaya yedi yıllık bir koku yayılıyor: eski kâğıt, kurumuş bir çiçek, bir de artık hiçbir yerde satılmayan, çok hafif bir parfüm. Selin’in lise parfümü; zaman tüneli bazen bir burun deliğinden açılır.'],
      [N, 'Bu sabah, hastaneden döner dönmez. Babana fırın ekmeği götürdünüz, sonra Selin seni koluna takıp doğruca bu odaya yürüdü; ayakkabılarınızı çıkarmaya bile fırsat olmadı.', 'kutu_bugece'],
      [N, 'Bir gün sonra. Uyudunuz; Selin kutunun yanında, eski lise yatağında. Sabah kapını elinde iki çayla tıklattı ve “Hazırım” dedi. Hazır değildi, ama çaylar soğumadan geldi; o da bir şey.', 'kutu_yarin'],
      [N, 'Bir gün sonra, akşam. Ege kapıda ayakkabılarını çıkarıp çorapla odaya girdi; bu evde kimse ona terlik vermeyi akıl etmedi, misafir terliği protokolü çöktü. Selin ona bakamıyor, Ege de Selin’e bakmıyor. İkisi de kutuya bakıyor.', 'kutu_ege'],
      [N, 'Kutudan önce notlar çıkıyor: Selin’in renkli kalemlerle tutulmuş, kenarlarında küçük tablolar olan üniversite notları. Selin tablo tutmayı on dokuz yaşında öğrenmiş, belli ki aşık olmuş. Notların altında kurumuş bir papatya, bir sinema bileti ve bir kartpostal var.'],
      [N, 'Kartpostalın önünde Ankara Kalesi, arkasında senin el yazın: “Abla, burası soğuk. Simit yok. Sen olsan tablo yapardın, ben sadece üşüyorum.” İlk kışında Ankara’dan yazmıştın ve unutmuşsun. Selin saklamış, aynı kutuda, zarfın hemen üstünde.'],
      [N, 'Sinema bileti iki kişilik, tarihi yedi yıl önceki bir cumartesi; Onur’dan çok önce. Kiminle gittiğini sormuyorsun, ama Selin bileti görünce soruyu beklemeden “Gizem’le” diyor. “Çok kötü bir filmdi. Yarısında çıktık.”'],
      [N, 'Ve en dipte, düz duran, köşesi bile kıvrılmamış beyaz bir zarf. Üstündeki el yazısını tanıyorsun; lisede bütün ödevlerin kenarına şarkı sözü yazan yazı. Zarfta tek kelime var, senin adın; köşesinde de küçük bir kaset çizimi.'],
      [N, 'Zarf kapalı; mühürsüz, yapıştırılmış ve yapıştırıldığı yer yedi yıldır hiç kalkmamış. Selin açmamış. Önizlemede okuduğun cümle doğruymuş: açmadım bile.'],
      [N, 'Zarfın yanında bir kaset daha var, üstünde aynı yazıyla: Yan Yana, Taraf C. Oysa Taraf C diye bir şey yoktur; kasetlerin iki tarafı olur. Ege fiziğe meydan okuyup bir üçüncüsünü yapmış.'],
      [N, 'Ege’nin kulaklığında Selin’e ait bir kayıt vardı ve kulaklığı geri verirken dinlemediğini söylemiştin. Şimdi Selin telefonundan Ege’nin ona yolladığı ses dosyasını açıyor. Yedi yıl önceki genç, kararlı bir ses, Selin’in sesi: “Ege, mektubu vereceğim. Söz. Yarın sabah. Kahvaltıda.”', 'son_vapur'],
      [N, 'Ege Selin’e ait bir kayıttan bahsetmişti. Şimdi Selin telefonundan Ege’nin ona dün gece yolladığı ses dosyasını açıyor. Yedi yıl önceki genç, kararlı bir ses, Selin’in sesi: “Ege, mektubu vereceğim. Söz. Yarın sabah. Kahvaltıda.”', '!son_vapur'],
      [N, 'Kahvaltı. Selin’in hayatında sana hazırladığı tek kahvaltı, fazla pişmiş yumurtasıyla; sen yememiştin. Selin o sabah mektubu vermek için kahvaltı hazırlamış, sonra vermemiş. Yumurtanın neden o kadar piştiği şimdi anlaşılıyor.'],
      [N, 'Ege’nin “Vermedi, değil mi?” sorusunu okumuştun. Cevap şimdi avucunda, kapalı bir zarf olarak duruyor.', 'mektup_ege'],
      [N, 'Sesli mesajında Selin’e “Aç kutuyu. Benimle. Ege de bilsin” demiştin ve otuz dört kişi duydu. Selin bu sabah o kelimeyi tekrarladı, “Benimle,” ve kutuyu açtı. Şimdi sıra zarfta.', 'ses_selin'],
      [N, 'Selin eşikten odaya bir adım, sonra bir adım daha atıyor ve lise yatağının kenarına oturuyor. Kutuya değil, pervazdaki boy çizgisine bakıyor: on yedi yaş. O çizgiden sonra annen bir daha çizmemiş; Selin o yaz büyümeyi bırakmış.'],
      [N, 'Pencereden sabah ışığı giriyor ve kaktüsün gölgesi zarfın üstüne düşüyor; dikenleri tam adının harflerinin üstünde. Sokaktan bir simitçinin sesi geliyor. Hayat devam ediyor ve bir zarf açılmak üzere.'],
      [N, 'Zarf avucunda; hafif, bir yaprak kâğıt, belki iki. Yedi yıl bu kadar hafif olabiliyormuş. Ne yapacaksın?']],
      ipucu: 'Yedi yıllık bir zarfı açmak, birlikte açmak ya da kapalı geri vermek. Her biri bu mektubun sana ne söyleyeceğini değil, kimin önünde söyleyeceğini değiştirir.',
      choices: [
        { t: 'Aç. Şimdi. Kendin oku.', to: 'g1', set: 'mektup_ac', guven: { ege: +1 }, toast: 'Zarfın yapışkanı yedi yıl sonra kalktı.' },
        { t: '“Bunu Ege’nin önünde açacağım.”', to: 'g1', set: 'mektup_birlikte', guven: { ege: +1 }, toast: 'Zarf cebine girdi. Kapalı.' },
        { t: 'Açma. Ege’ye geri ver: “Söylemek istediğini kendin söyle.”', to: 'g1', set: 'mektup_iade', toast: 'Zarf bir elden öbürüne geçti. Yedi yıl sonra.' }] },

    g1: { set: 'oda', on: ['selin'], lines: [
      [N, 'Zarfı açıyorsun; yapışkan yedi yıl sonra hafif bir sesle kalkıyor. İçinde bir defterden koparılmış tek bir çizgili yaprak var. Kenarında küçük bir tablo; Selin’in değil, Ege’nin. Gitmek ve kalmak, iki sütun. Kalmak sütunu boş.', 'mektup_ac'],
      [N, 'Mektup kısa. “Bunu okuyorsan, ben henüz gitmedim. Uçak yarın on birde. Mesaj atacağım; mesaj kısa, mektup uzun. Uzun kısmı bu: Bir kelime yaz. Kal. Kalırım. Yazmazsan, giderim ve bir gün dönerim, belki sen bunu okuduktan çok sonra. Taraf C senin. Dinlersen anlarsın. Ege.”', 'mektup_ac'],
      [N, 'Kâğıdın altında, kurşun kalemle, sonradan eklenmiş silik bir satır daha var: “Not: Selin’e verdim. Selin’e güveniyorum. Selin hiçbir şeyi kaybetmez.” Bu cümle, odadaki herkesin boğazına aynı anda takılıyor.', 'mektup_ac'],
      [N, 'Zarfı açmadan cebine koyuyorsun. Selin sana bakıyor; bu kararın onu kurtardığını mı, mahkûm ettiğini mi bilmiyor. Zarf cebinde ağır değil, ama cebin artık başka bir cep.', 'mektup_birlikte'],
      [N, 'Zarfı açmadan geri veriyorsun; Ege’ye, ya da Ege’ye ulaşacak bir ele, Selin’e. Selin zarfı yedi yıl önce aldığı gibi iki eliyle alıyor: “Bu sefer vereceğim. Bu sefer kaybetmeyeceğim.”', 'mektup_iade'],
      [N, 'Ege odanın köşesinde, çorapla duruyor. Mektubu senin elinde görünce bir adım geri atıp duvara yaslanıyor. Yedi yıl önce yazdığı cümleleri senin gözlerinde okuyor ve kulakları kızarıyor.', 'kutu_ege'],
      [N, 'Selin dar, gıcırtılı lise yatağının kenarında ellerini dizlerinin arasına sıkıştırıp konuşmaya başlıyor. Tablosu yok, kalem kapağı yok; yalnızca sesi var.'],
      ['selin', 'Yirmi dört yaşındaydım. Sen on dokuz. Ankara’da üniversiteyi kazanmıştın, bursla. Ege gidiyordu. Ege o gece kapıya geldi, zarfı verdi, “Kal yazarsa kalırım” dedi. Ben zarfı aldım ve düşündüm: Kal yazarsa o kalır. Kal yazmazsa sen kalırsın. Ankara’ya gitmezsin. Onu beklersin. Yıllarca.'],
      ['selin', 'Ben senin gitmeni istedim. Benim gibi olmanı istemedim. Ben kimseyi beklemedim, kimseyi kaybetmedim, çünkü hiçbir şeyi riske atmadım. Ben tablo tuttum. Sen tablo tutmuyordun. Sen bekleyecektin. Ben de zarfı sakladım. Bir haftalığına diye. Sonra bir ay. Sonra utandım. Sonra yedi yıl.'],
      [N, 'Selin bir kez burnunu çekiyor. Ağlamıyor; Selin ağlamaz. Ama sesi bir yerinden, bir çay bardağının kenarındaki görünmez bir çizik gibi, incecik kırılıyor.'],
      ['selin', 'Ege’ye ertesi gün mesaj attım. “Verdim” yazdım. Yalan. Ege uçaktan önce sana “Gitmemi ister misin?” yazdı. Sen cevap vermedin. Ege cevabının bu olduğunu sandı. Senin cevabın yoktu çünkü sorunun yarısı bendeydi. Bir kutuda.'],
      [N, 'Sen Ankara’ya gittin, dört yıl kaldın, döndün; Ege dönmedi. Arada bir kez, ikinci yılın kışında, onun profil fotoğrafını açıp kapatmıştın. O kadar. Yedi yıl, bu kadar küçük işaretlerden yapılmış.'],
      [N, 'Selin yedi yaşında oyuncak ayını balkondan attığını söylemişti ve gözleri gülmüyordu. Şimdi biliyorsun: Selin bütün hayatı boyunca kardeşinin bir şeyini kaybetmekten korkmuş. Bir ayı, bir mektup, bir hayat.', 'dc_sir'],
      ['selin', 'Söyle. Bir şey söyle. Kız. Bağır. Tablo tutmasını bilmeyen bir kardeşin bana bağırdığını duymak istiyorum.']],
      ipucu: 'Ablan seni korumak için senden bir şey sakladı. Onu affetmek, kızgınlığını söylemek ya da sırrın son halkasını ona taşıtmak: her biri ikinizin arasındaki yedi yılı farklı kapatır.',
      choices: [
        { t: 'Yanına otur. “Seni affediyorum. Ama bir daha benim yerime karar verme.”', to: 'g1b', set: 'selin_affet', guven: { selin: +1 }, toast: 'Selin başını omzuna koydu. Ağladı.' },
        { t: '“Kızgınım abla. Çok. Ve bunu söylemek bana iyi geliyor.”', to: 'g1b', set: 'selin_kizgin', guven: { selin: -1 }, toast: 'Selin başını salladı. “İyi. Kız.”' },
        { t: '“Ege’ye sen anlat. Kendi ağzından. Benden değil.”', to: 'g1b', set: 'selin_anlatsin', toast: 'Selin telefonunu aldı. Elleri titriyordu.' }] },

    g1b: { set: 'ev', on: ['arda', 'defne', 'selin'], lines: [
      [N, 'Selin başını omzuna koyup ağlıyor. Selin ağlamaz; ama ağlıyor ve yedi yılın gözyaşı lise yatağının gıcırtısına karışıyor. Saçını okşuyorsun. “Bir daha senin yerine karar vermem” diyor. “Tabloya yazacağım. Kırmızı.”', 'selin_affet'],
      [N, '“Kızgınım” diyorsun. Selin başını sallıyor: “İyi. Kız.” Kızıyorsun; sesin yükseliyor, bir şeyler söylüyorsun ve ne söylediğini sonra hatırlamayacaksın. Selin dinliyor. Bitince yalnızca “Haklısın” diyor. Sonra ikiniz de uzun süre pencereye bakıyorsunuz.', 'selin_kizgin'],
      [N, '“Ege’ye sen anlat.” Selin titreyen elleriyle telefonunu alıp Ege’yi arıyor. Ege açıyor. Selin “Ege, ben” diyor ve on dakika konuşuyor; sen odadan çıkıp koridorda duvara yaslanıyorsun. İçeriden bir kez Selin’in kahkahası, bir kez ağlaması geliyor.', 'selin_anlatsin'],
      [N, 'Ege bütün bunları odanın ortasında, kutunun yanında dinledi; Selin’in “Yirmi dört yaşındaydım” cümlesinde gözlerini kapattı. “Sana kızamıyorum abla” dedi. “Ben de kaçtım. Mektup yazıp kaçtım. Sen sakladın, ben gittim. İkimiz de korkaktık.”', 'kutu_ege'],
      [N, 'Salonda Arda ile Defne var. Arda’nın kucağında gümüş rengi, köşeleri çizik, iki hoparlörlü, kulplu bir teyp duruyor; Kemal Bey’in tavan arasından, Defne getirmiş. “Babam bunu atamamış” diyor Defne. “Hiçbir şeyi atamaz. Telefonunu çorbadan bile çıkardı.”'],
      [N, 'Arda teybi sehpaya koyup fişini takıyor ve küçük, kırmızı, yorgun bir ışık yanıyor. Sana dönüp kapağı açıyor; kaset yuvası boş, bekliyor. Bu evde bir kaset olduğunu Arda nereden biliyor? Arda bu evde her şeyi duyar; tıpkı bir kalorifer borusu gibi.'],
      [N, 'Kutudan çıkan kaset elinde: Yan Yana, Taraf C. Plastiği sararmış, etiketinin köşesi kalkmış, bandı gergin. Yedi yıldır kimse onu bir teybe koymamış.'],
      [N, 'Selin salonun kapısında duruyor, içeri girmiyor, kasete bakıyor. Bu kaseti de yedi yıl boyunca, ne olduğunu bilmeden saklamış; dinlemeye cesaret edememiş. Bir mektubu açmayan biri, bir kaseti de dinlemez.'],
      [N, 'Defne teybin hoparlörüne parmağıyla dokunuyor: “Babam bununla annemi tavlamış. Bir yaz boyunca kaset doldurmuş. Annem hâlâ saklıyor. Bütün kasetler aynı şarkıyla bitiyormuş.” Arda Defne’ye bakıyor; kafasının içinde not aldığı belli. Yaz projesi bulundu.'],
      [N, 'Kaset elinde, teybin kapağı açık, kırmızı ışık yanıyor. Ne yapacaksın?']],
      ipucu: 'Yedi yıllık bir kaset, birinin sesini taşıyor. Onu şimdi dinlemek, sahibiyle dinlemek ya da önce ablana vermek; her biri o sesin sana nasıl ulaşacağını değiştirir.',
      choices: [
        { t: 'Kaseti tak. Şimdi dinle.', to: 'g2', set: 'tarafc_dinle', guven: { ege: +1 }, toast: 'Teybin düğmesi tık diye indi.' },
        { t: 'Kaseti cebine koy. “Ege’yle dinleyeceğim.”', to: 'g2', set: 'tarafc_sakla', toast: 'Arda teybin kapağını kapattı. Hayal kırıklığıyla.' },
        { t: 'Selin’e uzat: “Önce sen dinle. Yedi yıl sen taşıdın.”', to: 'g2', set: 'tarafc_selin', guven: { selin: +1 }, toast: 'Selin kaseti iki parmağıyla tuttu.' }] },

    g2: { set: 'kafe', on: ['selin', 'anne', 'sevim', 'onur'], lines: [
      [N, 'Öğle, Moda’daki kafe. Bu ay bu kafe ailenin resmî karargâhı oldu; sahibi artık sipariş bile sormuyor: Selin’e ıhlamur, sana kahve, Alaz’a limonlu su. Vitrindeki parmak kalbi hâlâ yerinde.'],
      [N, 'Kaseti teybe takmıştın. Önce bir cızırtı, sonra kuş sesleri, sonra okul bahçesi: bir zil, uzaktan çocuk sesleri. On yedi yaşında bir ses “Bu taraf boş kalsın diye kaydettim. Sen doldur” diyordu. Yedi dakika bahçe sesi, sonra bir gitar ve bir şarkı. Adını Ege söylüyordu: “Görüldü.” Gitmeden önceki gece yazmış.', 'tarafc_dinle'],
      [N, 'Kaset cebinde. Kafede masaya otururken elini cebinin üstüne koyuyorsun; plastik sert ve köşeli. Ege’yle dinleyeceksin, ne zaman olduğunu bilmeden. Ama bir kaset beklemeyi bilir; yedi yıllık tecrübesi var.', 'tarafc_sakla'],
      [N, 'Selin kaseti kafeye getirmiş, ıhlamurunun yanında duruyor. Dün gece tek başına dinlemiş, gözleri şiş. Sana yalnızca şunu söyledi: “Son şarkının adı Görüldü. Bunu bana neden vermiş, şimdi anlıyorum. Sana verseydim, adı başka olurdu.”', 'tarafc_selin'],
      [N, 'Masanın etrafında bir kriz kurulu toplanmış: Selin, Onur, annen, Sevim Hanım ve telefon hoparlöründe anneannen. Baban evde, sargılı eliyle görüntülü aramada; ekranda yalnızca bıyığı ve bir gözü görünüyor. Selin’in tablosu açık, en üst satır kırmızı: Yer. Durum: yok.'],
      ['selin', 'Altmış dokuz gün. Üç yüz kişi. Salon yok. Kapora yok. Seçenekler. Bir: Sevim Hanım’ın kuzeninin oteli. Balo salonu. Pahalı. İki: Necla Abla’nın gazinosu. Yüz kişi alır. Üç: Belediyenin nikâh salonu, sonra küçük bir yemek. Kırk kişi.'],
      [N, 'Sevim Hanım otel seçeneğinde telefonunu çıkarıp balo salonunu gösteriyor: kristal avizeler, halı, sahne. Annen “Güzel” diyor, sonra fiyatı görüp çay bardağını tabağa öyle sert bırakıyor ki Sevim Hanım telefonu sessizce çantasına geri koyuyor.'],
      [N, 'Onur mendilini katlayıp açıp katlıyor ve sonunda konuşuyor: “Efendim, ben size bir şey söyleyeyim mi? Ben kalabalıkta kaybolurum. Düğünümde kaybolmak istemem efendim.” Kimse cevap vermiyor; Selin masanın altından elini sıkıyor.'],
      [N, 'Üçüncü seçeneği söylerken Selin’in sesi değişiyor. Gelinlik provasında yatak odasında söylediği cümle aklına geliyor: belediye, on dakika, iki şahit. Onur da Selin’e bakıyor; bu sefer burnunu mendiline gömmeden.', 'kucuk_dugun'],
      [N, 'Hoparlörden anneannenin sesi geliyor, kocaman, telefon ağzına yapışmış gibi: “Dört. Benim yokuşum. Benim kapımın önü. Mahalle düğünü. Masalar yokuşa dizilir. Komşular sandalye getirir. Muhtar Şükrü benim öğrencim; izin verir.”'],
      [N, 'Masaya bir sessizlik çöküyor. Sevim Hanım “Öğrencim mi?” diye soruyor; anneannen hoparlörden “Kursta” diyor ve bir an susuyor. Annen sana bakıyor; ya hiç bilmiyor ya yarısını biliyor. “Hangi kurs anne?” Anneannen kestirip atıyor: “Sonra. Önce düğün.”'],
      [N, 'Anneannen hastanede söz vermişti: düğünü görecek; yokuşu, masaları, Selin’i. Ameliyat haftaya. Telefonun hoparlöründen sesi hiç bu kadar emin gelmemişti.', 'ameliyat_simdi'],
      [N, 'Anneannen düğünden sonra ameliyat olacak; yokuşu bulanık görecek, masaları el yordamıyla sayacak. Ama sesi kaya gibi: “Ben o yokuşu gözü kapalı bilirim.” Kimse gülmüyor; çünkü doğru.', 'ameliyat_sonra'],
      [N, 'Selin tablodaki dört seçeneğe, sonra sana bakıyor. Annen de, Sevim Hanım da, Onur da sana bakıyor; ekrandaki babanın tek gözü bile. Bu ailede kararlar artık sana posta kutusu gibi teslim ediliyor. Ne diyeceksin?']],
      ipucu: 'Bir düğünün yeri, o düğünün kimin düğünü olduğunu söyler. Ama ne seçersen seç, bu aile o yerde bir kez daha toplanacak.',
      choices: [
        { t: '“Anneannenin yokuşu. Ev satılmadan önce, evin önünde.”', to: 'g3', set: 'yer_yokus', guven: { selin: +1 }, toast: 'Hoparlörden anneannenin kahkahası.' },
        { t: '“Necla Abla’nın gazinosu. Veda gecesini oraya sığdırdık.”', to: 'g3', set: 'yer_gazino', toast: 'Selin tabloya “gazino” yazdı. Annen kaşını kaldırdı.' },
        { t: '“Küçük. Belediye. Abla ne istiyorsa o.”', to: 'g3', set: 'yer_kucuk', guven: { selin: +1 }, toast: 'Selin bir an gözlerini kapattı. Onur elini tuttu.' }] },

    g3: { set: 'kuzguncuk', on: ['anneanne', 'alaz', 'ege'], lines: [
      [N, '“Anneannenin yokuşu.” Hoparlörden anneannenin kahkahası cızırdayarak geliyor, annen gözlerini kapatıyor. Sevim Hanım “Yokuş mu? Gelinlik yokuşta mı yürüyecek?” diye panikliyor. Selin tabloya bakıp yazıyor: Kuzguncuk. Yanına soru işareti koymuyor.', 'yer_yokus'],
      [N, '“Necla Abla’nın gazinosu.” Selin tabloya yazıyor, annen kaşını kaldırıyor. Selin Necla Abla’yı arıyor; Necla Abla dinliyor, uzun süre susuyor: “Kızım, gazino o hafta tadilatta. Ama sana bir şey söyleyeyim: altmışlarda bir yokuş düğünü gördüm. Hayatımın en güzel düğünüydü.” Selin telefonu kapatıp önce tabloya, sonra anneanneye bakıyor.', 'yer_gazino'],
      [N, '“Küçük. Belediye.” Selin bir an gözlerini kapatıyor, Onur elini tutuyor. Annen bir şey diyecek oluyor, Sevim Hanım koluna dokunuyor. Hoparlörden anneannen: “Belediye olur. Sonra yemek benim yokuşumda. Kırk kişi de olur, üç yüz kişi de. Yokuş uzar.” Selin gülüp tabloya iki satır yazıyor: Belediye. Yokuş.', 'yer_kucuk'],
      [N, 'Ertesi gün sabah on, Kuzguncuk yokuşu her zamanki gibi: arnavut kaldırımı, iki yanında ahşap evler, kapı önlerinde saksılar, bir bakkal, bir berber, bir kahve. En tepede de mavi, ahşap, iki katlı, parmaklığında boş bir mandal olan ev: anneanneninki.'],
      [N, 'Parmaklıktaki mandala biri bir şey asmış; kırmızı bir levha değil, beyaz bir kâğıt. Büyük, titrek harflerle, bir harfi ters: “SATILIK DEĞİL.” Anneannen kendi eliyle yazmış ve Turgut Dayı’nın mandalına asmış. Mandal sonunda doğru tarafa geçti.'],
      [N, 'Muhtar Şükrü Bey bahçe kapısında, elinde bir defterle duruyor; altmışlarında, gözlüklü, kasketli. Anneannenin kurstaki sınıf arkadaşı, mektupları okumadan dağıtan eski postacı. Şimdi bir izin kâğıdını parmağıyla harf harf takip ederek okuyor; anneannen yanında, düzeltiyor.'],
      [N, 'Şükrü Bey seni görünce kasketini çıkarıyor: “Sen o torunsun. Saniye Hanım bütün sınıfa anlattı. Bir torunu varmış, mavi defteri ilk gören. Sınıfta herkes seni tanır.” Bir sınıf dolusu yaşlının seni tanıdığını bilmiyordun. Şükrü Bey bunu anlayıp gülüyor ve kasketini yeniden takıyor.'],
      [N, 'Çarşamba akşamları, kurs; anneannenin büyük harfli kâğıdını sen tutmuştun. Şimdi aynı sınıftan iki öğrenci bir düğün iznini birbirinin yanlışlarını düzelterek okuyor. Biri “düğün”ü “dügün” okuyor, öbürü “Ğ” diye uyarıyor ve ikisi kıkırdıyor.', 'okuma_ders'],
      [N, 'Alaz yokuşun dibinde makinesini gökyüzüne doğrultmuş, ışığı ölçüyor: “Akşam altıda güneş tam yokuşun ucundan batıyor. Gelin yokuşu inerken arkasından güneş. Bu kareyi yüz yıl ararsın, bulamazsın. Burada var.”'],
      [N, 'Selin yokuşun ortasında durup yukarı bakıyor; gelinliğiyle bu yokuşu inerken ayakkabılarının arnavut kaldırımında neler çekeceğini hesaplıyor, kaşının ucu kıpırdıyor. Sonra kendi kendine “Spor ayakkabı. Beyaz. Kimse görmez” diyor ve tabloya yazıyor. Kriz yönetiminde yeni bir zafer.'],
      [N, 'Ege yokuşun ortasında bir kapı eşiğine oturmuş, elinde şerit metre ve defter, hoparlörlerin yerini hesaplıyor: “Yokuş bir amfi gibi. Ses aşağı akar. Müziği tepeye koyarsan bütün mahalle dinler. İstemese de.”'],
      [N, 'Yokuşun kapıları birer birer açılıyor. Berber önlüğüyle çıkıp “Düğün mü?” diye soruyor. Bakkal kimse istemeden dükkânın önüne iki kasa gazoz diziyor. Kahvedeki emekliler tavla zarlarını bırakıp yokuşa bakıyor. Kuzguncuk düğün kokusunu, bir köpeğin et kokusunu aldığı hızla alıyor.'],
      [N, 'Karşı evin penceresinden yaşlı bir kadın sesleniyor: “Saniye! Gelin kim? Torun mu?” Anneannen yukarı bakmadan “Torun. Büyüğü” diyor. Kadın “Benim masam olsun! Ben sarma getiririm!” diye bağırıyor ve Selin’in tablosuna, istemese de, bir satır daha ekleniyor.'],
      [N, 'Sesli mesajın otuz dört kişinin üstünden Ege’ye gitmişti. Ege o günden beri sana bakarken bir şey bekliyor; sabırla, bir şarkının girişini bekler gibi.', 'ses_ege'],
      [N, 'Sesli mesajın Alaz’a gitmişti: “Bir kere bir şey al. Benden.” Alaz o günden beri sana her baktığında bir şey almak ister gibi elini uzatıp geri çekiyor.', 'ses_alaz'],
      [N, 'Yokuşun uzunluğu ölçülecek; Muhtar Şükrü Bey kaç masa sığacağını, Selin tablosu için metreyi bilmek istiyor. Birinin şerit metrenin bir ucunu tutması, öbürünün dibe kadar götürmesi gerek. Alaz’ın elinde lazer ölçer, Ege’nin elinde şerit metre var; Arda da bir rulo kabloyla yokuşu tırmanıyor. Kiminle ölçeceksin?']],
      ipucu: 'Bir yokuşu ölçmek bir saat sürer. O bir saatte kimin yanında yürürsen, düğün günü o yokuşu inerken aklına o kişi gelecek.',
      choices: [
        { t: 'Alaz’la. Lazerin kırmızı noktasını takip et.', to: 'g4', set: 'olcu_alaz', guven: { alaz: +1 }, toast: 'Kırmızı nokta ayakkabının ucunda durdu.' },
        { t: 'Ege’yle. Şerit metrenin ucunu tut.', to: 'g4', set: 'olcu_ege', guven: { ege: +1 }, toast: 'Şerit metre ikinizin arasında gerildi.' },
        { t: 'Arda’yla. Kabloyu sar.', to: 'g4', set: 'olcu_arda', guven: { selin: +1 }, toast: 'Arda kabloyu boynuna doladı. Kulaklık gibi.' }] },

    g4: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Alaz’la yokuşu iniyorsun. Lazerin kırmızı noktası arnavut kaldırımlarının üstünde zıplıyor; bir taşa, bir kediye, bir kapı eşiğine. Alaz bir ara noktayı senin ayakkabının ucuna getirip orada bırakıyor: “Bu nokta, ölçümün başlangıcı.” Yokuş yüz on dört metre çıkıyor; Alaz rakamı telefonuna yazmıyor, ezberliyor.', 'olcu_alaz'],
      [N, 'Ege’yle yokuşu iniyorsun; şerit metrenin ucu sende, rulosu onda. Her on metrede durup bir taşa tebeşirle işaret koyuyorsunuz. Metre ikinizin arasında gergin; biriniz durunca öbürü hissediyor. Yüz on dört metre. Ege son işareti ayağının yanına koyup bir kaset çiziyor.', 'olcu_ege'],
      [N, 'Arda’yla kabloyu sarıyorsun; Arda kabloyu bir kulaklık gibi boynuna dolamış. Yokuşu inip çıkıp her kapıya priz soruyorsunuz: berber, bakkal, kahveci, hepsi evet diyor. Bakkal bir priz için Arda’ya bir gazoz veriyor; Arda gazozu içmiyor, Defne’ye saklıyor.', 'olcu_arda'],
      [N, 'Öğleden sonra iki. Yokuşun dibinde siyah bir araba duruyor ve deri ceketli Bülent Bey iniyor; bir hafta doldu, cevap günü. Arkasından kendi arabasından Turgut Dayı iniyor: kravatı gevşek, gözleri kızarık, telefonu cebinde sessizde.'],
      [N, 'Anneannen bahçe kapısında, elinde dört sayfalık ön sözleşme, gözlüğü burnunun ucunda. Bülent Bey’i görünce kâğıtları göğsüne bastırıyor.'],
      [N, 'Geçen hafta bu kâğıdı sana uzatmış, sen de “Sen oku” diye geri vermiştin. Anneannen bir hafta boyunca, her gece, mavi defterin yanında büyüteçle okumuş.', 'sen_oku'],
      [N, 'Geçen hafta bu kâğıdı üçüncü sayfadaki maddeyle birlikte sen okumuştun. Anneannen bir hafta boyunca o maddeyi büyüteçle kendisi okumaya çalışmış, her gece bir kelime.', 'oku_dogru'],
      ['anneanne', 'Bülent Bey. Bir hafta verdiniz. Okudum. Kendim. Dört sayfa. Bir haftada. Gözüm görmüyor, harfi bilmiyorum, ama okudum.'],
      [N, 'Anneannen üçüncü sayfayı açıp parmağını bir satıra koyuyor ve yavaşça, harf harf, sesli okuyor: “Sa-tı-cı. İki yıl. Ken-di ko-nu-tu-nu. Ken-di-si te-min e-der.” Duruyor ve başını kaldırıyor.'],
      [N, 'Muhtar Şükrü Bey defterini göğsüne bastırıyor, gözleri dolu; kursta anneannenin yanında oturan adam, sınıf arkadaşının bir müteahhide okuduğu ilk cümleyi dinledi. Berber kapıdan tek başına alkışlamaya başlıyor, sonra bakkal da katılıyor.'],
      ['anneanne', 'Kendim temin ederim. Doğru. Kendi konutumu kendim temin ederim. Bu ev. Bu benim konutum. Ben bunu temin ettim, elli iki yıl önce. Hayır.'],
      [N, 'Yokuş susuyor; berber makasını indiriyor, bakkal kapıya çıkıyor, Şükrü Bey defterini kapatıyor. Bülent Bey güneş gözlüğünü çıkarıyor ve bu sefer gülmüyor. Başını sallıyor: “Saygı duyarım, Saniye Hanım.” Arabasına binip gidiyor.'],
      [N, 'Turgut Dayı bahçe kapısının dibine çöküyor: bir avukat, bir kefalet, bir lokanta, kaçan bir arkadaş. Ev satılmayınca dayının kendi evi gidecek. Bunu artık herkes biliyor; ya da bilmeyen, sen söyleyince öğrenecek.'],
      [N, 'Erik ağacının arkasında dayının sana anlattığı borç şimdi bahçe kapısının dibinde, herkesin önünde duruyor. Dayın burnunu çekiyor ve saklamıyor.', 'tdayi_sor'],
      [N, 'Bahçe masasında herkesin önünde “Kefil oldum” demişti. Bir hafta sonra aynı cümle bahçe kapısının dibinde, bu sefer sessizce, yeniden söyleniyor.', 'tdayi_borc'],
      [N, 'Ege yokuşun ortasında, şerit metresi elinde, donmuş bakıyor. Alaz dipte, lazeri kapalı. Arda bakkalın önünde, elinde gazoz şişesi. Herkes bir ölçünün ortasında kalakalmış.'],
      [N, 'Anneannen elini oğlunun başına koyuyor, bir şey söylemiyor. Sonra sana dönüyor: “Bir yol bul. Sen bu evin en kafalısısın. Bu ev satılmayacak. Ama oğlum da evsiz kalmayacak.” Ne yapacaksın?']],
      ipucu: 'Bir evi kurtarmak, bir dayının borcunu taşımayı gerektiriyor. Ailece taşımak, evin boş katını işe yaramak ya da yükü dayının omzunda bırakmak: her biri bu yokuşta başka bir düğün kurar.',
      choices: [
        { t: '“Ailece ödeyelim. Taksit taksit. Herkes bir parça.”', to: 'g5', set: 'borc_aile', guven: { selin: +1 }, toast: 'Turgut Dayı başını kaldırdı. Gözleri ıslaktı.' },
        { t: '“Alt kat boş. Kiraya ver. Ege’nin oturacak yeri yok.”', to: 'g5', set: 'borc_ege_kira', guven: { ege: +1 }, toast: 'Ege şerit metreyi düşürdü.' },
        { t: '“Dayı, bu senin borcun. Annenin evi değil.”', to: 'g5', set: 'borc_dayi', toast: 'Turgut Dayı ayağa kalktı. Yavaşça.' }] },

    g5: { set: 'kuzguncuk', mood: 'gece', on: ['ege'], lines: [
      [N, '“Ailece ödeyelim.” Selin tablosunu açıyor ve bir dakikada bir ödeme planı hazır. Baban görüntülü aramadan “Fırının ilk kârı” diyor. Kemal Bey’in adı bir satıra giriyor; kimse yazmadı, Kemal Bey kendisi aradı. Annen “Ben de altınlarımı” diyor. Turgut Dayı elli iki yaşında, bir bahçe kapısının dibinde, açık açık ağlıyor.', 'borc_aile'],
      [N, '“Alt kat boş. Ege’nin oturacak yeri yok.” Ege şerit metreyi düşürüyor ve rulo yokuştan aşağı, açıla açıla, yüz on dört metre yuvarlanıyor. Anneannen gülüyor: “Kiracı. Erkek kiracı. Gitar çalar. Gece geç gelir. Kirasını Turgut’un borcuna yatırır.” Ege hiçbir şey sormadan “Kabul” diyor. Dedenin odası, kırk yıl sonra ilk kiracısını alıyor.', 'borc_ege_kira'],
      [N, '“Dayı, bu senin borcun.” Turgut Dayı yavaşça ayağa kalkıp ceketini düzeltiyor: “Haklısın. Bu benim borcum. Benim evim gidecek. Ben bir daireye geçerim. Kiralık. Asansörlü.” Acı acı gülüyor. Anneannen oğlunun koluna giriyor: “Benim evime gelirsin. Asansörsüz.”', 'borc_dayi'],
      [N, 'Akşam olunca anneannenin bahçe duvarının üstüne oturuyorsun. Aşağıda Kuzguncuk’un ışıkları yanmaya başlıyor: kahvenin, bakkalın, iskelenin feneri. Yokuş, bir düğünü bekleyen bir yokuş gibi duruyor.'],
      [N, 'Erik ağacının dallarında ilk küçük, yeşil erikler belirmiş. Kovadaki yuvada artık üç yumurta yok; üç açık, sarı kenarlı ağız var. Anneleri geldiğinde üçü birden bağırıyor ve anneannen her seferinde pencereden “Tamam, tamam” diye cevap veriyor.'],
      [N, 'Ege yanına çıkıp duvara oturuyor; onun bacakları bahçeye, seninkiler yokuşa sarkıyor. Aranızda yine bir boşluk var, ama bu sefer daha küçük; bir şerit metrenin ölçemeyeceği kadar küçük.'],
      [N, 'Mektubu okudun: “Bir kelime yaz. Kal. Kalırım.” Ege bunu biliyor; ya Selin söyledi ya da yüzünden anladı. Şimdi duvarda, yanında, yedi yıl sonra o kelimeyi bekleyen bir adam oturuyor.', 'mektup_ac'],
      [N, 'Mektup cebinde, kapalı; Ege’nin önünde açacağını söylemiştin. Şimdi çıkarıp ona uzatıyorsun. Ege zarfı açıp kendi yazısını okuyor ve yüzü değişiyor; yedi yıl önceki kendini okuyan birinin yüzü. Sonra zarfı sana geri veriyor: “Son cümle hâlâ geçerli.”', 'mektup_birlikte'],
      [N, 'Mektubu Ege’ye geri vermiştin, ya da Selin vermiş. Ege onu cebinde kapalı taşıyor: “Kendim söyleyeceğim. Yedi yıl önce yazdım, çünkü söyleyemedim. Şimdi söyleyeceğim. Mektupta şunu yazıyordu: Bir kelime yaz. Kal. Kalırım.”', 'mektup_iade'],
      ['ege', 'Alt katta mı otururum, annemin evinde mi, Berlin’de mi, fark etmez. Yedi yıl önce bir kelime istedim. Şimdi yine istiyorum. Ama bu sefer bir kelime değil. Bir cevap. Ne olursa.'],
      [N, 'Ege sana değil, aşağıya, iskelenin fenerine bakıyor. Kulaklığındaki yarım kaset çıkartması neredeyse tamamen kalkmış; bir köşesi rüzgârda titriyor, gitmek mi kalmak mı bilemiyor.'],
      [N, 'Taraf C’yi dinlemiştin: okul bahçesi, bir zil, yedi dakikalık bir sessizlik ve bir şarkı, Görüldü. Ege bunu bilmiyor; ya da biliyor, yüzünde bir şarkının sözlerini bekleyen birinin sabırsızlığı var.', 'tarafc_dinle'],
      [N, 'Kaset hâlâ cebinde; Ege’yle dinleyeceğini söylemiştin. Ege cebindeki köşeli şekli görüp tahmin ediyor: “Hâlâ çalışıyor mu?” “Teybi buldum” diyorsun. Ege gülüyor: “O kasette benim en kötü şarkım var. Ve en doğrusu.”', 'tarafc_sakla'],
      [N, 'Bahçeden anneannenin sesi geliyor; okuduğu bir şeyi yüksek sesle, kendine heceliyor: “Ka-pı.” Sonra “Ev.” Sonra sessizlik. Ne diyeceksin?']],
      ipucu: 'Yedi yıl önce bir kelime istenmişti. Bugün o kelimeyi söyleyebilir, bilmediğini itiraf edebilir ya da artık başka biri olduğunu söyleyebilirsin. Ege hepsini dinleyecek.',
      choices: [
        { t: '“Kal.”', to: 'g6', set: 'ege_kal_de', guven: { ege: +1 }, toast: 'Kulaklıktaki çıkartma rüzgârda koptu.' },
        { t: '“Bilmiyorum, Ege. Ama gitme de.”', to: 'g6', set: 'ege_bilmem', toast: 'Ege güldü. “Bu da bir kelime.”' },
        { t: '“Yedi yıl önceki ben değilim. Beni yeniden tanı.”', to: 'g6', set: 'ege_yeni', guven: { ege: +1 }, toast: 'Ege elini uzattı. “Merhaba. Ben Ege.”' }] },

    g6: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], lines: [
      [N, '“Kal.” Kelime kısık sesle çıkıyor, ama rüzgâr onu alıp yokuşun başından aşağı yuvarlıyor. Ege bir süre hiçbir şey söylemiyor; kulaklığındaki çıkartma rüzgârda kopup bahçeye düşüyor ve Ege onu almıyor. “Tamam” diyor; yedi yıllık bir tamam. Elini elinin üstüne koyuyor ve ikiniz iskeleye bakıyorsunuz.', 'ege_kal_de'],
      [N, '“Bilmiyorum. Ama gitme de.” Ege gülüyor: “Bu da bir kelime. Hatta iki. Yedi yıl önce bir kelime istedim, şimdi iki aldım. Enflasyon.” Gülüşü yokuştan aşağı iniyor. Sonra ciddileşiyor: “Gitmeyeceğim. Bilmediğin kadar burada kalırım.”', 'ege_bilmem'],
      [N, '“Yedi yıl önceki ben değilim.” Ege elini uzatıyor: “Merhaba. Ben Ege. Ses mühendisi. İşsiz. Kiracı olabilirim. Lokum sevmem, sen sevmezsin diye.” Elini sıkıyorsun; Ege bırakmıyor: “Memnun oldum.” İlk kez tanışıyormuşsunuz gibi, ama çok daha iyi bir ilk tanışma.', 'ege_yeni'],
      [N, 'Ege yokuştan aşağı iniyor; ya annesine ya da alt kata, çarşafları kaldırmaya gidecek. Sen duvarda kalıyorsun. Yokuşun dibinden biri çıkıyor; elinde makine değil, büyük, kahverengi, kenarı kıvrık bir zarf var.'],
      [N, 'Duvarın taşları hâlâ günün sıcağını tutuyor; avucunu taşa bastırıyorsun. Bu duvarı yedi yaşında, dizini merdivende yardığın yaz da tırmanmıştın. Taşlar aynı; sen değilsin.'],
      [N, 'Alaz duvarın dibinde durup yukarı bakıyor: “İnebilir misin? Yoksa ben mi çıkayım? Çıkarsam düşerim. Rize’de duvar yoktu. Sadece yamaç vardı.”'],
      [N, 'Alaz yokuşu ölçerken lazerin kırmızı noktasını ayakkabının ucunda bırakmıştı. Şimdi aynı lazer elinde, kapalı. Bir ara açıp kırmızı noktayı senin ayağının hemen altındaki taşa tutuyor, sonra kapatıyor: “Başlangıç noktası.”', 'olcu_alaz'],
      [N, 'Alaz’ın ceketinde un var; sabah fırına uğramış, Rıza Usta ona bir torba çörek vermiş. Torbayı sana uzatıyor: “Babanın fırınından. Rıza Usta yine çay vermedi. Rizeli olduğumu hatırladı.” Bu, iki adam arasında artık bir gelenek.'],
      [N, 'İniyorsun. Alaz zarfı uzatıyor; içinde yedi anlık fotoğraf var. Kafede gülerken, bayramda erik ağacının altında, terzinin aynasında, kovanın tenekesinde, vedada sırtını dönmüşken, hastanede pencerenin önünde. Ve yedincisi: bugün, yokuşta, ayakkabının ucunda lazerin kırmızı noktası.'],
      ['alaz', 'Hastanede bir şey al dedin. Bunları al. Hepsi senin. Ben bir tane bile saklamayacağım. Çünkü saklamayı bilmiyorum; ama vermeyi biliyorum. Ve bir şey daha: Cumartesi. Bir randevu. Gerçek bir randevu. Makinesiz. Fotoğrafsız. Sadece ikimiz. On dördüncü madde beni öldürse de.'],
      [N, 'Vedada dans etmiştiniz ve Alaz iki kez ayağına basıp “Yavaşı öğretmediler” demişti. Şimdi bir randevu teklif ederken de aynı yavaşlıkla, aynı acemilikle konuşuyor; ayakları yerinde duramıyor.', 'v_alaz_dans'],
      [N, 'Duvarın öbür yanında Ege’nin ayak sesleri yokuşta kayboluyor. Az önce ona bir şey söyledin. Alaz bunu duymadı; ya da duydu. Fotoğrafçılar her şeyi duyar ama hiçbir şey demez.', 'ege_kal_de'],
      [N, 'Her fotoğrafın arkasında küçük, eğik bir el yazısıyla bir tarih ve tek bir kelime var. Kafe: “İlk.” Bayram: “Kova.” Terzi: “Yeşil.” Veda: “Sırt.” Hastane: “Pencere.” Yokuş: “Başlangıç.” Yedincinin arkası boş; Alaz ona bir kelime bulamamış.'],
      [N, 'Fotoğraflar elinde: yedi kare, yedi sen, Alaz’ın gözünden. Kendi yüzünü hiç bu kadar dikkatle görmemiştin; meğer sol kaşın düşündüğünde kalkıyormuş. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı sana sakladığı her şeyi verdi ve bir akşam istedi. Evet demek, ertelemek ya da hayır demek; her biri onun bir sonraki karesini değiştirir.',
      choices: [
        { t: '“Evet. Cumartesi. Makinesiz.”', to: 'g7', set: 'alaz_randevu', guven: { alaz: +1 }, toast: 'Alaz zıpladı. Gerçekten zıpladı.' },
        { t: '“Düğünden sonra, Alaz. Önce bu düğünü atlatalım.”', to: 'g7', set: 'alaz_sonra', toast: 'Alaz başını salladı. “Bekleyebilirim. Ben ışık beklerim.”' },
        { t: '“Hayır. Özür dilerim. Ama fotoğrafları saklayacağım.”', to: 'g7', set: 'alaz_hayir', guven: { alaz: -1, ege: +1 }, toast: 'Alaz gülümsedi. Yalnızca dudaklarıyla.' }] },

    g7: { set: 'ev', mood: 'gece', on: ['selin'], lines: [
      [N, '“Evet. Cumartesi. Makinesiz.” Alaz zıplıyor; gerçekten, arnavut kaldırımının üstünde, bir çocuk gibi zıplıyor. Sonra toparlanıp ceketini düzeltiyor: “Yani güzel. Tamam. Cumartesi. Ben bir yer bulurum. Işığı iyi olan.” Yokuştan inerken iki kez dönüp bakıyor; üçüncüde düşüyor, kalkıyor ve el sallıyor.', 'alaz_randevu'],
      [N, '“Düğünden sonra.” Alaz başını sallıyor: “Bekleyebilirim. Ben ışık beklerim. Bazen üç saat, bazen üç gün. Bir keresinde Uzungöl’de sis kalksın diye üç hafta bekledim. Kalktı.” Gülüp yokuştan iniyor; arkasına bakmamak için kendini zor tutuyor.', 'alaz_sonra'],
      [N, '“Hayır.” Alaz yalnızca dudaklarıyla gülümsüyor: “Tamam. Fotoğrafları sakla ama, onlar senin. Ben düğünü çekeceğim. Çok güzel çekeceğim. Bu benim işim.” Yokuştan inerken elini ceketinin iç cebine götürüyor; cebi boş, ilk kez.', 'alaz_hayir'],
      [N, 'Gece, Moda’da Karacaların salonu. Baban kanepede sargılı elini bir yastığa koymuş, uyuyor. Annen mutfakta, ama bu sefer cam silmiyor; Selin’in tablosunu okuyor. Selin annene tablosunu ilk kez açtı; bu, ailede bir devlet sırrının paylaşılması gibi.'],
      [N, 'Annen tablonun bir satırında kaşlarını çatıyor: “Bu sarma kimin?” “Karşı evin teyzesi” diyor Selin, “anneannemin komşusu.” Annen başını sallıyor: “Onun sarması limonlu olur. Nurten’inki gibi.” Sonra tabloya kendi notunu ekliyor: Limon az.'],
      [N, 'Salonun ortasındaki sehpada Kemal Bey’in teybi duruyor; kırmızı ışığı hâlâ yanıyor, kimse kapatmamış. Baban uyurken teybe bir kez bakmış, sonra uyumuş. Teyp, Kayalar’dan Karacalar’a geçen ilk eşya; un hariç.'],
      [N, 'Selin salonun öbür ucunda, pencerenin önünde, dizüstüyle oturuyor. Ekranda fotoğrafçı sözleşmesi açık ve on dördüncü madde kıpkırmızı: “Fotoğrafçı, aile bireyleriyle duygusal ilişkiye girmez.”'],
      ['selin', 'Bu maddeyi koyduğumda ne düşündüm biliyor musun? Fotoğrafçı kuzenlerden birine aşık olur, düğünü çekmez, kuzenle dans eder, benim fotoğraflarım bulanık çıkar. Tablodaki risk buydu. Bulanık fotoğraf.'],
      ['selin', 'Sonra Alaz geldi. Kafede beni çekti, gülmeyen bir gelin. Ben o fotoğrafa baktım ve kendimi ilk kez net gördüm. Gülmeyen biri. Hep bir şeyi kaybetmekten korkan biri. Sonra o adam sana baktı. Ben de maddeyi kırmızıya boyadım. Seni kaybetmemek için. Yine.'],
      [N, 'Selin bir süre ekrana, sonra sana bakıyor. Fazla pişmiş bir yumurta, bir zarf, yedi yıl. Selin bir daha senin yerine karar vermeyeceğini söylemişti; şimdi bir maddeyi senin önüne koyuyor.'],
      [N, 'Bugün ablana “Bir daha benim yerime karar verme” demiştin; Selin o cümleyi tablonun en üstüne, kırmızıyla yazdı. Şimdi bu maddeyi de sana soruyor.', 'selin_affet'],
      [N, 'Bugün ablana kızdın; Selin dinledi ve “Haklısın” dedi. Şimdi tablosunun bir maddesini sana uzatıyor; bir özür gibi, bir hediye gibi.', 'selin_kizgin'],
      ['selin', 'Sileyim mi? Sen söyle. Ben bir daha senin yerine karar vermeyeceğim. Ama bu madde benim sözleşmemde. Senin hayatında. Ya da Ege için de mi yazmalıyım? O da artık aile. Damadın kardeşi.'],
      [N, 'İmleç maddenin sonunda yanıp sönüyor, sabırsız bir kalp atışı gibi. Ne diyeceksin?']],
      ipucu: 'Bir sözleşme maddesi bir şakadan doğdu ama bir yasak gibi yaşadı. Onu silmek, bırakmak ya da genişletmek: her biri bu düğünde kimin kime yaklaşabileceğini söyler.',
      choices: [
        { t: '“Sil abla.”', to: 'g8', set: 'madde_sil', guven: { alaz: +1 }, toast: 'Kırmızı satır kayboldu. Selin kaydet’e bastı.' },
        { t: '“Bırak. Düğün senin. Kurallar senin.”', to: 'g8', set: 'madde_kal', guven: { selin: +1 }, toast: 'Selin maddenin rengini kırmızıdan griye çevirdi.' },
        { t: '“Ege de aile. Madde ona da geçerli mi, sen karar ver.”', to: 'g8', set: 'madde_ege', toast: 'Selin güldü. Uzun zamandır ilk kez bu kadar.' }] },

    g8: { set: 'ev', mood: 'gece', on: ['anne', 'selin'], lines: [
      [N, '“Sil abla.” Selin maddeyi seçip siliyor, kırmızı satır kayboluyor ve sözleşme on üç maddeye iniyor. “Kaydet”e basıp sana dönüyor: “On üç uğursuz sayıdır. Ama bu ay bu ailede uğursuz bir şey kalmadı. Hepsi yaşandı.”', 'madde_sil'],
      [N, '“Bırak.” Selin maddeyi silmiyor, rengini kırmızıdan griye çeviriyor: “Gri. Ne yasak ne serbest. Bulanık. Tıpkı korktuğum fotoğraflar gibi.” Gülüyor; bu ay Selin, yıllık gülme kotasını doldurdu.', 'madde_kal'],
      [N, '“Ege de aile.” Selin uzun zamandır ilk kez bu kadar gülüyor ve maddeye bir ek yazıyor: “Damadın kardeşi için de geçerlidir. Ancak gelinin kardeşi itiraz ederse, madde askıya alınır.” “İtiraz ediyor musun?” diye soruyor ve sen cevap vermeden maddeyi kaydediyor.', 'madde_ege'],
      [N, 'Annen mutfaktan elinde yazıcıdan yeni çıkmış, hâlâ sıcak bir tablo çıktısıyla geliyor. Parmağı bir satırda duruyor: “Yer: Kuzguncuk yokuşu.” Annen o satırı okşuyor.'],
      [N, 'Annen çıktıyı buzdolabına, sararmış “Düğüne doksan bir gün” kâğıdının yanına mıknatısla asıyor. Eski sayının üstünü çizip altına yenisini yazıyor: Altmış sekiz. Altına da Selin’in eski notunu kendi el yazısıyla kopyalıyor: Panik yok.'],
      [N, 'Bütün telefonlar birden titriyor: annenin, Selin’in, seninki. Karaca ve Aydın Düğün grubu; ama yazan Sevim Hanım değil, Onur. Onur bu grupta hiç yazmaz; yazdığında efendim kelimesi ekranı doldurur.'],
      [N, 'Mesaj şöyle: “Selinciğim, belediyeden randevu aldım. Perşembe sabah onda. Sadece ikimiz ve iki şahit. Kimseye söyleme. Düğünü bozmuyoruz, ama önce evlenelim. Ben o kalabalıkta kaybolacağım diye korkuyorum. Önce senin yanında, sessizce evet demek istiyorum. Seni seviyorum efendim.”'],
      [N, 'Bir dakika sonra Onur’dan: “Bu Selin’e gidecekti efendim.” Ardından: “Yanlış gruba gitti efendim.” Ardından: “Özür dilerim efendim.” En sonunda da bir aksırık resmi; Onur bir yerden aksırık resmi bulmuş. İnsanlık bu teknolojiye hazır değildi.'],
      [N, 'Grubun geri kalanı bir dakika susuyor. Sonra Ege, abisinin mesajının altına yazıyor: “Abi. Sen de mi?” Ve bir kalp; kardeşten abiye, yirmi iki kişinin önünde.'],
      [N, 'Baban kanepede uyanıp gözlüğünü takmadan, sağlam eliyle telefonuna bakıyor. Mesajı okuyunca kaşları kalkıyor: “Perşembe mi?” diyor uyku sesiyle. “Perşembe fırın açık mı?” Kimse cevap vermiyor ve baban gülümseyerek yeniden uyuyor.'],
      [N, 'Selin telefonuna bakıyor; önce bembeyaz, sonra kıpkırmızı oluyor, sonra yüzünde bir şey çözülüyor. Gülüyor ve ağlıyor. Gelinlik provasında yatak odasında anlattığı rüya: belediye, on dakika, iki şahit. Onur bunu duymamıştı; ya da duymuştu.'],
      [N, 'Gelinlik provasında Selin’e “Küçült o zaman” demiştin ve Selin kaşının ucu kıpırdayarak hesap yapmıştı. Meğer hesabı Onur’la paylaşmış.', 'kucuk_dugun'],
      [N, 'Annen telefonuna bakıp Sevim Hanım’ın yazdığını görüyor: “Perşembe mi? Ben de geliyorum.” Ardından Nurten Teyze: “Biz de!” Turgut Dayı: “Belediye nerede?” Ve en sonunda anneanneden, büyük harflerle: “BEN ŞAHİT OLACAĞIM.” Gizli nikâh, dört dakikada kamu malı oldu.'],
      [N, 'Selin gözleri yaşlı, gülerek sana dönüyor: “Perşembe. Gizli nikâh. Yirmi iki kişilik grupta. Bu aile hiçbir sırrı yirmi dört saat tutamıyor.” Annen salonun ortasında, telefon elinde, grup yöneticisi olarak bir karar vermek üzere. Ne yapacaksın?']],
      ipucu: 'Bir gizli nikâh yirmi iki kişilik bir gruba düştü. Ablanı koruyabilir, herkesi davet edebilir ya da anneni durdurabilirsin. Perşembe sabahı belediyede kaç kişinin olacağını sen belirliyorsun.',
      choices: [
        { t: 'Selin’i kucakla: “Perşembe sadece ikiniz. Ben kapıyı tutarım.”', to: 'g9', set: 'bel_selin', guven: { selin: +1 }, toast: 'Selin telefonunu kapattı. Ekranı aşağı.' },
        { t: 'Gruba yaz: “Herkes gelsin. Gizli nikâhın en kalabalığı olsun.”', to: 'g9', set: 'bel_herkes', toast: 'Grup yüz kırk mesaj daha aldı.' },
        { t: 'Annenin elinden telefonu nazikçe al: “Anne. Bu sefer yazma.”', to: 'g9', set: 'bel_anne', toast: 'Annen bir an bekledi. Sonra bıraktı.' }] },

    g9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Selin’i kucaklıyorsun: “Perşembe sadece ikiniz. Ben kapıyı tutarım.” Selin telefonunu kapatıp ekranı aşağı çeviriyor; bu ailenin sırrı, ama Selin bunu ilk kez bilerek yapıyor. “Kapıyı tutacaksın” diyor. “Biliyorum. Sen bu ay hep kapı tuttun.”', 'bel_selin'],
      [N, 'Gruba yazıyorsun: “Herkes gelsin. Gizli nikâhın en kalabalığı olsun.” Grup patlıyor; yüz kırk mesaj. Sevim Hanım bir canlı yayın duyurusu yapıyor, siliyor, sonra “Şaka” yazıyor. Selin gülerek başını iki yana sallıyor: “Bu aile beni öldürecek. Ama güzel öldürecek.”', 'bel_herkes'],
      [N, 'Annenin elinden telefonu nazikçe alıyorsun: “Anne. Bu sefer yazma.” Annen bir an bekliyor; yöneticisi olduğu gruba bir şey yazmak üzereydi. Sonra telefonu bırakıyor: “Ben yönetici olarak bir şey yazmayacağım. Ama perşembe sabah onda belediyenin önünde olacağım. Yönetici olarak değil. Anne olarak.”', 'bel_anne'],
      [N, 'Gece yarısı herkes uyuyor, sen hariç. Masada yedi anlık fotoğraf yan yana dizili: yedi sen. Birinde gülüyorsun, birinde sırtın dönük, birinde ayakkabının ucunda kırmızı bir nokta var.'],
      [N, 'Fotoğrafların yanında açılmış bir zarf duruyor. Kâğıdı bir kez daha okuyorsun: “Kal. Kalırım.” Kenardaki tabloda kalmak sütunu hâlâ boş. Kurşun kalemi alıp o sütuna bir şey yazmayı düşünüyorsun; yazmıyorsun. Henüz.', 'mektup_ac'],
      [N, 'Zarf artık sende değil. Ama yokuşun duvarında bir adam onu cebinden çıkarıp sana kendi sesiyle okumuştu. Mektupların da, sesli mesajlar gibi, bir ömrü var: yedi yıl, ya da bir dakika.', 'mektup_iade'],
      [N, 'Telefonun titriyor; Ege yazmış: “Alt katın çarşaflarını kaldırdım. Takvimi koparmadım. Anneannen koparma dedi. Kırk yıllık takvimin yaprağı benim kiramla birlikte duracak.”', 'borc_ege_kira'],
      [N, 'Telefonun titriyor; Ege yazmış: “Annemin evindeyim. Odamda. Duvarda hâlâ lise posterim var. Yarın kaldırıyorum. Ya da kaldırmıyorum. Bakalım.”', '!borc_ege_kira'],
      [N, 'Telefonun bir kez daha titriyor; Alaz. Fotoğraf değil, yazı: “Cumartesi saat altı. Moda iskelesi. Makine evde. Gelirsen bir şey getirme. Gelmezsen de bir şey getirme.”', 'alaz_randevu'],
      [N, 'Telefonun bir kez daha titriyor; Alaz: “Yokuşun ışığını hesapladım. Gelin yokuşu inerken saat altıyı on iki geçe olmalı. Selin Hanım’a söyle. Ben düğünü çekeceğim. Ve sana bir şey borçluyum: bir hayır. Teşekkür ederim.”', 'alaz_hayir'],
      [N, 'Telefonun bir kez daha titriyor; Alaz: “Düğünden sonra. Not aldım. Takvime yazdım. Uzungöl’de üç hafta bekledim. Burada altmış sekiz gün beklerim. Kolay.”', 'alaz_sonra'],
      [N, 'Yukarıda kalorifer borusundan bir ses: tık, tık, tık. Arda’nın odasından cevap: tık, tık, tık. Sonra yukarıdan dördüncü bir vuruş; yeni bir kod. Arda’nın kapısının altından bir kahkaha sızıyor. Bu apartmanın kalorifer sistemi artık tam teşekküllü bir mesajlaşma uygulaması.'],
      [N, 'Arda’nın kapısının önünde Kemal Bey’in teybi duruyor ve üstüne Defne’nin el yazısıyla bir not yapıştırılmış: “Babam geri istemiyor. Kasetler sizde kalsın, dedi. Bir ev bir teyp eksik yaşar, iki ev bir teyple barışır.” Kemal Bey’in cümlesi olmalı; Defne altını çizmiş.'],
      [N, 'Perşembe sabah onda belediye: bir gizli nikâh, yirmi iki kişilik bir sır. Anneannen büyük harflerle “Şahit olacağım” yazdı; nikâh defterine adını kendi eliyle yazacak. Henüz yazamıyor ve perşembeye üç gün var.']],
      gelecek: 'Perşembe sabahı belediye: Selin ile Onur’un gizli nikâhı, peşlerinden gelen iki aile ve nikâh defterine adını ilk kez kendi eliyle yazmaya çalışan bir anneanne.' }
  }
};
