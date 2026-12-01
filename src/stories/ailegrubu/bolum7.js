import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 7: "Kutudaki Mektup"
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
    g0: { set: 'oda', bolum: 'Bölüm 7 · Kutudaki Mektup', on: ['selin', 'ege?kutu_ege'], lines: [
      [N, 'Kutunun kapağı kalkıyor ve yedi yıllık bir koku odaya yayılıyor: eski kâğıt, kurumuş bir çiçek, bir de çok hafif, artık hiçbir yerde satılmayan bir parfüm. Selin’in lise parfümü.'],
      [N, 'Bu sabah. Hastaneden döner dönmez. Babana fırın ekmeği götürdünüz, sonra Selin seni koluna aldı ve doğruca bu odaya yürüdü. Ayakkabılarınızı bile çıkarmadınız.', 'kutu_bugece'],
      [N, 'Bir gün sonra. Uyudunuz. Selin kutunun yanında, eski yatağında uyudu. Sabah kapını tıklattı. Elinde iki çay vardı. “Hazırım” dedi. Hazır değildi. Ama çaylar soğumadan geldi.', 'kutu_yarin'],
      [N, 'Bir gün sonra, akşam. Ege kapıda. Ayakkabılarını çıkarıp terliksiz, çorapla odaya girdi; bu evde kimse ona terlik vermeyi akıl etmedi. Selin ona bakamıyor. Ege de Selin’e bakmıyor. İkisi kutuya bakıyor.', 'kutu_ege'],
      [N, 'Kutunun içinde önce notlar. Selin’in üniversite notları, renkli kalemlerle, kenarlarında küçük tablolar. Selin tablo tutmayı on dokuz yaşında öğrenmiş. Notların altında kurumuş bir papatya, bir sinema bileti, bir kartpostal.'],
      [N, 'Kartpostalın üstünde Ankara Kalesi. Arkasında senin el yazın: “Abla, burası soğuk. Simit yok. Sen olsan tablo yapardın, ben sadece üşüyorum.” Ankara’dan, ilk kışından, Selin’e yazmıştın. Unutmuşsun. Selin saklamış. Aynı kutuda, zarfın üstünde.'],
      [N, 'Sinema bileti iki kişilik. Tarihi yedi yıl önceki bir cumartesi. Selin’in Onur’la tanışmasından çok önce. Kiminle gittiğini sormuyorsun. Selin bileti görünce “Gizem’le” diyor, sormadan. “Çok kötü bir filmdi. Yarısında çıktık.”'],
      [N, 'Ve en dipte, düz duran, köşesi bile kıvrılmamış, beyaz bir zarf. Zarfın üstünde el yazısı. Bu el yazısını tanıyorsun; lisede bütün ödevlerinin kenarına şarkı sözü yazan yazı. Zarfta tek kelime: senin adın. Köşesinde küçük bir kaset çizimi.'],
      [N, 'Zarf kapalı. Mühürsüz, yapıştırılmış. Yapıştırıldığı yer yedi yıldır hiç kalkmamış. Selin açmamış. Önizlemede okuduğun cümle doğruymuş: Açmadım bile.'],
      [N, 'Zarfın yanında bir kaset daha var. Üstünde aynı yazı: Yan Yana, Taraf C. Taraf C diye bir şey yoktu. Kasetlerin iki tarafı olur. Ege bir üçüncüsünü yapmış.'],
      [N, 'Ege’nin kulaklığında bir kayıt vardı. Selin’e ait. Kulaklığı geri verirken dinlemediğini söylemiştin. Şimdi Selin kendi telefonunu çıkarıyor, Ege’nin ona yolladığı bir ses dosyasını açıyor. Yedi yıl önceki bir ses. Selin’in sesi, genç, kararlı: “Ege, mektubu vereceğim. Söz. Yarın sabah. Kahvaltıda.”', 'son_vapur'],
      [N, 'Ege bir kayıttan bahsetmişti; Selin’e ait. Şimdi Selin kendi telefonunu çıkarıyor, Ege’nin ona dün gece yolladığı bir ses dosyasını açıyor. Yedi yıl önceki bir ses. Selin’in sesi, genç, kararlı: “Ege, mektubu vereceğim. Söz. Yarın sabah. Kahvaltıda.”', '!son_vapur'],
      [N, 'Kahvaltı. Selin’in hayatında sana hazırladığı tek kahvaltı. Fazla pişmiş yumurta. Sen yememiştin. Selin o sabah mektubu vermek için kahvaltı hazırlamış. Sonra vermemiş.'],
      [N, 'Ege’nin mesajına cevap olarak “Vermedi, değil mi?” sorusunu okumuştun. Cevap şimdi bir zarf, kapalı, avucunda.', 'mektup_ege'],
      [N, 'Sesli mesajında Selin’e “Aç kutuyu. Benimle. Ege de bilsin” demiştin. Otuz dört kişi duydu. Selin bu sabah o cümleyi tekrarladı: “Benimle.” Kutuyu açtı. Şimdi sıra zarfta.', 'ses_selin'],
      [N, 'Selin kapının eşiğinden odaya bir adım atıyor. Sonra bir adım daha. Lise yatağının kenarına oturuyor ama kutuya bakmıyor; pervazdaki boy çizgisine bakıyor. On yedi yaş. O çizgiden sonra annen bir daha çizmemiş. Selin o yaz büyümeyi bırakmış.'],
      [N, 'Pencereden sabah ışığı giriyor. Kaktüsün gölgesi zarfın üstüne düşüyor; dikenleri adının harflerinin üstünde. Aşağıdan, sokaktan, bir simitçinin sesi geliyor. Hayat devam ediyor. Bir zarf açılmak üzere.'],
      [N, 'Zarf avucunda. Hafif. Bir yaprak kâğıt, belki iki. Ne yapacaksın?']],
      ipucu: 'Yedi yıllık bir zarfı açmak, birlikte açmak ya da kapalı geri vermek. Her biri bu mektubun sana ne söyleyeceğini değil, kimin önünde söyleyeceğini değiştirir.',
      choices: [
        { t: 'Aç. Şimdi. Kendin oku.', to: 'g1', set: 'mektup_ac', guven: { ege: +1 }, toast: 'Zarfın yapışkanı yedi yıl sonra kalktı.' },
        { t: '“Bunu Ege’nin önünde açacağım.”', to: 'g1', set: 'mektup_birlikte', guven: { ege: +1 }, toast: 'Zarf cebine girdi. Kapalı.' },
        { t: 'Açma. Ege’ye geri ver: “Söylemek istediğini kendin söyle.”', to: 'g1', set: 'mektup_iade', toast: 'Zarf bir elden öbürüne geçti. Yedi yıl sonra.' }] },

    g1: { set: 'oda', on: ['selin'], lines: [
      [N, 'Zarfı açıyorsun. Yapışkan yedi yıl sonra hafif bir sesle kalkıyor. İçinde tek yaprak kâğıt, çizgili, bir defterden koparılmış. Kenarında küçük bir tablo; Selin’in değil, Ege’nin. Gitmek ve kalmak, iki sütun. Kalmak sütunu boş.', 'mektup_ac'],
      [N, 'Mektup kısa. “Bunu okuyorsan, ben henüz gitmedim. Uçak yarın on birde. Mesaj atacağım; mesaj kısa, mektup uzun. Uzun kısmı bu: Bir kelime yaz. Kal. Kalırım. Yazmazsan, giderim ve bir gün dönerim, belki sen bunu okuduktan çok sonra. Taraf C senin. Dinlersen anlarsın. Ege.”', 'mektup_ac'],
      [N, 'Kâğıdın altında, kurşun kalemle, sonradan eklenmiş, silik bir satır daha: “Not: Selin’e verdim. Selin’e güveniyorum. Selin hiçbir şeyi kaybetmez.”', 'mektup_ac'],
      [N, 'Zarfı cebine koyuyorsun. Kapalı. Selin sana bakıyor; bu kararın onu kurtardığını mı, mahkûm ettiğini mi bilmiyor. Zarf cebinde ağır değil. Ama cebin artık başka bir cep.', 'mektup_birlikte'],
      [N, 'Zarfı açmadan geri veriyorsun. Ege’ye ya da Ege’ye ulaşacak bir ele; Selin’e. Selin zarfı alıyor, iki eliyle, yedi yıl önce aldığı gibi. “Bu sefer vereceğim” diyor. “Bu sefer kaybetmeyeceğim.”', 'mektup_iade'],
      [N, 'Ege odanın köşesinde, çorapla duruyor. Mektubu senin elinde görünce bir adım geri atıyor; duvara. Yedi yıl önce yazdığı cümleleri senin gözlerinde okuyor. Kulakları kızarıyor.', 'kutu_ege'],
      [N, 'Selin yatağın kenarına oturuyor. Lise yatağı, dar, gıcırtılı. Ellerini dizlerinin arasına sıkıştırıyor. Konuşmaya başlıyor. Tablosu yok. Kalem kapağı yok. Sadece sesi.'],
      ['selin', 'Yirmi dört yaşındaydım. Sen on dokuz. Ankara’da üniversiteyi kazanmıştın, bursla. Ege gidiyordu. Ege o gece kapıya geldi, zarfı verdi, “Kal yazarsa kalırım” dedi. Ben zarfı aldım ve düşündüm: Kal yazarsa o kalır. Kal yazmazsa sen kalırsın. Ankara’ya gitmezsin. Onu beklersin. Yıllarca.'],
      ['selin', 'Ben senin gitmeni istedim. Benim gibi olmanı istemedim. Ben kimseyi beklemedim, kimseyi kaybetmedim, çünkü hiçbir şeyi riske atmadım. Ben tablo tuttum. Sen tablo tutmuyordun. Sen bekleyecektin. Ben de zarfı sakladım. Bir haftalığına diye. Sonra bir ay. Sonra utandım. Sonra yedi yıl.'],
      [N, 'Selin bir kez burnunu çekiyor. Ağlamıyor. Selin ağlamaz. Ama sesi bir yerinden ince bir çatlakla kırılıyor; bir çay bardağının kenarındaki görünmez bir çizik gibi.'],
      ['selin', 'Ege’ye ertesi gün mesaj attım. “Verdim” yazdım. Yalan. Ege uçaktan önce sana “Gitmemi ister misin?” yazdı. Sen cevap vermedin. Ege cevabının bu olduğunu sandı. Senin cevabın yoktu çünkü sorunun yarısı bendeydi. Bir kutuda.'],
      [N, 'Ankara’ya gitmiştin. Dört yıl. Döndün. Ege dönmedi. Arada bir kez, ikinci yılın kışında, onun profil fotoğrafını açıp kapatmıştın. O kadar. Yedi yıl bu kadar küçük işaretlerden yapılmış.'],
      [N, 'Selin yedi yaşındayken oyuncak ayını balkondan attığını söylemişti. Gözleri gülmüyordu. Şimdi biliyorsun: Selin bütün hayatı boyunca kardeşinin bir şeyini kaybetmekten korkmuş. Bir ayı. Bir mektup. Bir hayat.', 'dc_sir'],
      ['selin', 'Söyle. Bir şey söyle. Kız. Bağır. Tablo tutmasını bilmeyen bir kardeşin bana bağırdığını duymak istiyorum.']],
      ipucu: 'Ablan seni korumak için senden bir şey sakladı. Onu affetmek, kızgınlığını söylemek ya da sırrın son halkasını ona taşıtmak: her biri ikinizin arasındaki yedi yılı farklı kapatır.',
      choices: [
        { t: 'Yanına otur. “Seni affediyorum. Ama bir daha benim yerime karar verme.”', to: 'g1b', set: 'selin_affet', guven: { selin: +1 }, toast: 'Selin başını omzuna koydu. Ağladı.' },
        { t: '“Kızgınım abla. Çok. Ve bunu söylemek bana iyi geliyor.”', to: 'g1b', set: 'selin_kizgin', guven: { selin: -1 }, toast: 'Selin başını salladı. “İyi. Kız.”' },
        { t: '“Ege’ye sen anlat. Kendi ağzından. Benden değil.”', to: 'g1b', set: 'selin_anlatsin', toast: 'Selin telefonunu aldı. Elleri titriyordu.' }] },

    g1b: { set: 'ev', on: ['arda', 'defne', 'selin'], lines: [
      [N, 'Selin başını omzuna koyuyor ve ağlıyor. Selin ağlamaz. Ağlıyor. Yedi yılın gözyaşı lise yatağının gıcırtısıyla birlikte. Sen onun saçını okşuyorsun. Selin “Bir daha senin yerine karar vermem” diyor. “Tabloya yazacağım. Kırmızı.”', 'selin_affet'],
      [N, '“Kızgınım” diyorsun. Selin başını sallıyor. “İyi” diyor. “Kız.” Kızıyorsun. Sesin yükseliyor, bir şey söylüyorsun, ne söylediğini sonra hatırlamayacaksın. Selin dinliyor. Bitince yalnızca “Haklısın” diyor. Sonra ikiniz de uzun süre pencereye bakıyorsunuz.', 'selin_kizgin'],
      [N, '“Ege’ye sen anlat.” Selin telefonunu alıyor. Elleri titriyor. Ege’yi arıyor. Ege açıyor. Selin “Ege, ben” diyor ve sonra on dakika konuşuyor; sen odadan çıkıyorsun. Koridorda duvara yaslanıyorsun. İçeriden bir kez Selin’in kahkahası, bir kez ağlaması geliyor.', 'selin_anlatsin'],
      [N, 'Ege kutunun yanında, odanın ortasında, bütün bunları dinledi. Selin’in “Yirmi dört yaşındaydım” cümlesinde gözlerini kapattı. “Sana kızamıyorum abla” dedi Ege. “Ben de kaçtım. Mektup yazıp kaçtım. Sen sakladın, ben gittim. İkimiz de korkaktık.”', 'kutu_ege'],
      [N, 'Salonda Arda ile Defne. Arda’nın kucağında bir şey: gümüş rengi, köşeleri çizik, iki hoparlörlü, kulplu bir teyp. Kemal Bey’in tavan arasından. Defne getirmiş. “Babam bunu atamamış” diyor Defne. “Hiçbir şeyi atamaz. Telefonunu çorbadan bile çıkardı.”'],
      [N, 'Arda teybi sehpanın üstüne koyuyor. Fişini takıyor. Teybin ışığı yanıyor; kırmızı, küçük, yorgun. Arda sana dönüp kapağı açıyor. Kaset yuvası boş. Bekliyor. Bu evde bir kasetin var olduğunu Arda nereden bildi? Arda bu evde her şeyi duyar; boru gibi.'],
      [N, 'Kutunun içinden çıkan kaset elinde. Yan Yana, Taraf C. Kasetin plastiği sararmış, etiketin köşesi kalkmış. İçindeki bant gergin. Yedi yıldır kimse onu bir teybe koymamış.'],
      [N, 'Selin salonun kapısında duruyor. İçeri girmiyor. Kasete bakıyor. Bu kaseti de yedi yıl saklamış; ne olduğunu bilmeden. Dinlemeye cesaret edememiş. Bir mektubu açmayan biri bir kaseti de dinlemez.'],
      [N, 'Defne teybin hoparlörüne parmağıyla dokunuyor. “Babam bununla annemi tavlamış” diyor. “Bir kaset doldurmuş, bir yaz boyunca. Annem hâlâ saklıyor. Bütün kasetler aynı şarkıyla bitiyormuş.” Arda Defne’ye bakıyor. Bir şey not ediyor gibi.'],
      [N, 'Kaset elinde. Teybin kapağı açık. Kırmızı ışık yanıyor. Ne yapacaksın?']],
      ipucu: 'Yedi yıllık bir kaset, birinin sesini taşıyor. Onu şimdi dinlemek, sahibiyle dinlemek ya da önce ablana vermek; her biri o sesin sana nasıl ulaşacağını değiştirir.',
      choices: [
        { t: 'Kaseti tak. Şimdi dinle.', to: 'g2', set: 'tarafc_dinle', guven: { ege: +1 }, toast: 'Teybin düğmesi tık diye indi.' },
        { t: 'Kaseti cebine koy. “Ege’yle dinleyeceğim.”', to: 'g2', set: 'tarafc_sakla', toast: 'Arda teybin kapağını kapattı. Hayal kırıklığıyla.' },
        { t: 'Selin’e uzat: “Önce sen dinle. Yedi yıl sen taşıdın.”', to: 'g2', set: 'tarafc_selin', guven: { selin: +1 }, toast: 'Selin kaseti iki parmağıyla tuttu.' }] },

    g2: { set: 'kafe', on: ['selin', 'anne', 'sevim', 'onur'], lines: [
      [N, 'Öğle. Moda’daki kafe. Bu ay bu kafe ailenin karargâhı oldu. Kafe sahibi artık siparişi sormuyor; Selin’e ıhlamur, sana kahve, Alaz’a limonlu su. Vitrindeki parmak kalbi hâlâ orada.'],
      [N, 'Kaseti teybe takmıştın. Önce cızırtı. Sonra kuş sesleri. Okul bahçesi; bir zil, uzaktan çocuk sesleri. Sonra on yedi yaşında bir sesin “Bu taraf boş kalsın diye kaydettim. Sen doldur” demesi. Sonra yedi dakika bahçe sesi. Sonra bir gitar ve bir şarkı. Şarkının adını Ege söylüyor: “Görüldü.” Hiç duymamıştın. Ege onu gitmeden önceki gece yazmış.', 'tarafc_dinle'],
      [N, 'Kaset cebinde. Kafede masaya otururken cebinin üstüne elini koyuyorsun. Plastik sert, köşeli. Ege’yle dinleyeceksin. Ne zaman, bilmiyorsun. Ama bir kaset beklemeyi bilir.', 'tarafc_sakla'],
      [N, 'Selin kaseti kafeye getirmiş. Ihlamurunun yanında duruyor. Dün gece tek başına dinlemiş; sabah gözleri şiş. Sana yalnızca bir şey söyledi: “Son şarkının adı Görüldü. Bunu bana neden vermiş, şimdi anlıyorum. Sana verseydim, adı başka olurdu.”', 'tarafc_selin'],
      [N, 'Masanın etrafında bir kriz kurulu: Selin, Onur, annen, Sevim Hanım, telefon hoparlöründe anneannen. Baban evde, sargılı eliyle, görüntülü aramada; ekranda yalnızca bıyığı ve bir göz görünüyor. Selin’in tablosu açık. En üst satır kırmızı: Yer. Durum: yok.'],
      ['selin', 'Altmış dokuz gün. Üç yüz kişi. Salon yok. Kapora yok. Seçenekler. Bir: Sevim Hanım’ın kuzeninin oteli. Balo salonu. Pahalı. İki: Necla Abla’nın gazinosu. Yüz kişi alır. Üç: Belediyenin nikâh salonu, sonra küçük bir yemek. Kırk kişi.'],
      [N, 'Sevim Hanım otel seçeneğini söyleyince telefonunu çıkarıyor, balo salonunun fotoğraflarını gösteriyor. Kristal avizeler, halı, sahne. Annen fotoğraflara bakıp “Güzel” diyor. Sonra fiyatı görüp çay bardağını tabağa bırakıyor. Bardak tabağa fazla sert iniyor. Sevim Hanım telefonu çantasına koyuyor.'],
      [N, 'Onur mendilini katlıyor, açıyor, katlıyor. Bir şey söylemek istiyor. Sonunda söylüyor: “Efendim, ben size bir şey söyleyeyim mi? Ben kalabalıkta kaybolurum. Düğünümde kaybolmak istemem efendim.” Kimse ona cevap vermiyor. Selin masanın altından elini sıkıyor.'],
      [N, 'Üçüncü seçeneği söylerken Selin’in sesi değişiyor. Gelinlik provasında yatak odasında söylediği cümle aklına geliyor: belediye, on dakika, iki şahit. Onur da Selin’e bakıyor; burnunu mendiline gömmeden.', 'kucuk_dugun'],
      [N, 'Telefonun hoparlöründen anneannenin sesi geliyor, kocaman, telefon ağzına çok yakın: “Dört. Benim yokuşum. Benim kapımın önü. Mahalle düğünü. Masalar yokuşa dizilir. Komşular sandalye getirir. Muhtar Şükrü benim öğrencim; izin verir.”'],
      [N, 'Masada bir sessizlik. Sevim Hanım “Öğrencim mi?” diye soruyor. Anneannen hoparlörden “Kursta” diyor, sonra bir an susuyor. Annen sana bakıyor. Annen hâlâ bilmiyor ya da yarısını biliyor. “Hangi kurs anne?” diyor. Anneannen “Sonra” diyor. “Önce düğün.”'],
      [N, 'Anneannen hastanede iki göz sözü vermişti: düğünü görecek. Yokuşu, masaları, Selin’i. Ameliyat haftaya. Telefonun hoparlöründen sesi hiç bu kadar emin gelmemişti.', 'ameliyat_simdi'],
      [N, 'Anneannen düğünden sonra ameliyat olacak. Yokuşu bulanık görecek. Masaları el yordamıyla sayacak. Ama sesi bu kadar emin. “Ben o yokuşu gözü kapalı bilirim” diyor. Kimse gülmüyor.', 'ameliyat_sonra'],
      [N, 'Selin tablodaki dört seçeneğe bakıyor. Sonra sana. Annen sana. Sevim Hanım sana. Onur bile. Ekrandaki babanın tek gözü sana. Ne diyeceksin?']],
      ipucu: 'Bir düğünün yeri, o düğünün kimin düğünü olduğunu söyler. Ama ne seçersen seç, bu aile o yerde bir kez daha toplanacak.',
      choices: [
        { t: '“Anneannenin yokuşu. Ev satılmadan önce, evin önünde.”', to: 'g3', set: 'yer_yokus', guven: { selin: +1 }, toast: 'Hoparlörden anneannenin kahkahası.' },
        { t: '“Necla Abla’nın gazinosu. Veda gecesini oraya sığdırdık.”', to: 'g3', set: 'yer_gazino', toast: 'Selin tabloya “gazino” yazdı. Annen kaşını kaldırdı.' },
        { t: '“Küçük. Belediye. Abla ne istiyorsa o.”', to: 'g3', set: 'yer_kucuk', guven: { selin: +1 }, toast: 'Selin bir an gözlerini kapattı. Onur elini tuttu.' }] },

    g3: { set: 'kuzguncuk', on: ['anneanne', 'alaz', 'ege'], lines: [
      [N, '“Anneannenin yokuşu.” Hoparlörden anneannenin kahkahası geliyor; telefonun sesi cızırdıyor. Annen gözlerini kapatıyor. Sevim Hanım “Yokuş mu? Gelinlik yokuşta mı yürüyecek?” diyor. Selin tabloya bakıyor, sonra yazıyor: Kuzguncuk. Yanına bir soru işareti koymuyor.', 'yer_yokus'],
      [N, '“Necla Abla’nın gazinosu.” Selin tabloya yazıyor. Annen kaşını kaldırıyor. Selin Necla Abla’yı arıyor. Necla Abla açıyor, dinliyor, uzun süre susuyor. Sonra: “Kızım, gazino o hafta tadilatta. Ama sana bir şey söyleyeyim: bir yokuş düğünü gördüm altmışlarda. Hayatımın en güzel düğünüydü.” Selin telefonu kapatıp tabloya bakıyor. Sonra anneanneye.', 'yer_gazino'],
      [N, '“Küçük. Belediye.” Selin bir an gözlerini kapatıyor. Onur elini tutuyor. Annen bir şey diyecek oluyor; Sevim Hanım koluna dokunuyor. Hoparlörden anneannen: “Belediye olur. Sonra yemek benim yokuşumda. Kırk kişi de olur, üç yüz kişi de. Yokuş uzar.” Selin gülüyor. Tabloya iki satır yazıyor: Belediye. Yokuş.', 'yer_kucuk'],
      [N, 'Ertesi gün. Kuzguncuk yokuşu. Sabah on. Yokuş her zamanki gibi: arnavut kaldırımı, iki yanında ahşap evler, kapı önlerinde saksılar, bir bakkal, bir berber, bir kahve. Ve en tepede, mavi, ahşap, iki katlı, bahçe parmaklığında boş bir mandal: anneannenin evi.'],
      [N, 'Parmaklığın mandalına biri bir şey asmış. Kırmızı değil. Beyaz bir kâğıt. Büyük, titrek harflerle, bir harfi ters: “SATILIK DEĞİL.” Anneannen yazmış. Kendi eliyle. Turgut Dayı’nın mandalına.'],
      [N, 'Muhtar Şükrü Bey anneannenin bahçe kapısında, elinde bir defter. Altmışlarında, gözlüklü, kasketli. Anneannenin kurstaki sınıf arkadaşı; eski postacı. Mektupları okumadan dağıtan adam. Şimdi bir izin kâğıdını harf harf, parmağıyla takip ederek okuyor. Anneannen yanında, düzeltiyor.'],
      [N, 'Şükrü Bey seni görünce kasketini çıkarıyor. “Sen o torunsun” diyor. “Saniye Hanım bütün sınıfa anlattı. Bir torunu varmış, mavi defteri ilk gören. Sınıfta herkes seni tanır.” Bir sınıf dolusu yaşlı insanın seni tanıdığını bilmiyordun. Şükrü Bey bilmediğini görüp gülüyor; kasketini yeniden takıyor.'],
      [N, 'Kurs. Çarşamba akşamları. Anneannenin büyük harfli kâğıdını tutmuştun. Şimdi aynı sınıftan iki öğrenci bir düğün izni okuyor; birbirlerinin yanlışlarını düzelterek. Biri “düğün”ü “dügün” okuyor. Öbürü “Ğ” diyor. İkisi gülüyor.', 'okuma_ders'],
      [N, 'Alaz yokuşun dibinde, makinesini gökyüzüne doğrultmuş. Işığı ölçüyor. “Akşam altıda güneş tam yokuşun ucundan batıyor” diyor. “Gelin yokuşu inerken arkasından güneş. Bu kareyi yüz yıl ararsın, bulamazsın. Burada var.”'],
      [N, 'Selin yokuşun ortasında durup yukarı bakıyor. Gelinliğiyle bu yokuşu inerken ayakkabılarının arnavut kaldırımında ne yapacağını hesaplıyor; kaşının ucu kıpırdıyor. Sonra “Spor ayakkabı” diyor, kendi kendine. “Beyaz. Kimse görmez.” Tabloya yazıyor.'],
      [N, 'Ege yokuşun ortasında, bir kapı eşiğine oturmuş, elinde bir şerit metre ve bir defter. Hoparlörlerin nereye konacağını hesaplıyor. “Yokuş bir amfi gibi” diyor. “Ses aşağı akar. Müziği tepeye koyarsan bütün mahalle dinler. İstemese de.”'],
      [N, 'Yokuşun kapıları birer birer açılıyor. Berber önlüğüyle çıkıp “Düğün mü?” diye soruyor. Bakkal dükkânının önüne iki kasa gazoz koyuyor, daha kimse istemeden. Kahvedeki emekliler tavla zarlarını bırakıp yokuşa bakıyor. Kuzguncuk bir düğün kokusu alıyor; bir köpeğin et kokusu alması gibi.'],
      [N, 'Karşı evin penceresinden yaşlı bir kadın sesleniyor: “Saniye! Gelin kim? Torun mu?” Anneannen yukarı bakmadan “Torun” diyor. “Büyüğü.” Kadın “Benim masam olsun!” diye bağırıyor. “Ben sarma getiririm!” Selin’in tablosuna bir satır daha ekleniyor.'],
      [N, 'Sesli mesajın Ege’ye gitmişti, otuz dört kişinin üstünden. Ege o günden beri sana bakarken bir şeyi bekliyor; sabırla, bir şarkının girişini bekler gibi.', 'ses_ege'],
      [N, 'Sesli mesajın Alaz’a gitmişti. “Bir kere bir şey al. Benden.” Alaz o günden beri sana her baktığında bir şey almak ister gibi elini uzatıp geri çekiyor.', 'ses_alaz'],
      [N, 'Yokuşun uzunluğu ölçülecek. Muhtar Şükrü Bey kaç masa sığacağını bilmek istiyor. Selin tablosu için metre istiyor. Şerit metrenin bir ucunu birinin tutması, öbür ucunu birinin yokuşun dibine kadar götürmesi gerek. Alaz’ın elinde bir lazer ölçer var; Ege’nin elinde şerit metre. Arda bir rulo kabloyla yokuşu çıkıyor. Kiminle ölçeceksin?']],
      ipucu: 'Bir yokuşu ölçmek bir saat sürer. O bir saatte kimin yanında yürürsen, düğün günü o yokuşu inerken aklına o kişi gelecek.',
      choices: [
        { t: 'Alaz’la. Lazerin kırmızı noktasını takip et.', to: 'g4', set: 'olcu_alaz', guven: { alaz: +1 }, toast: 'Kırmızı nokta ayakkabının ucunda durdu.' },
        { t: 'Ege’yle. Şerit metrenin ucunu tut.', to: 'g4', set: 'olcu_ege', guven: { ege: +1 }, toast: 'Şerit metre ikinizin arasında gerildi.' },
        { t: 'Arda’yla. Kabloyu sar.', to: 'g4', set: 'olcu_arda', guven: { selin: +1 }, toast: 'Arda kabloyu boynuna doladı. Kulaklık gibi.' }] },

    g4: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Alaz’la yokuşu iniyorsun. Lazerin kırmızı noktası arnavut kaldırımlarının üstünde zıplıyor; bir taşın, bir kedinin, bir kapı eşiğinin üstünde. Alaz noktayı bir ara senin ayakkabının ucuna getirip orada bırakıyor. “Bu nokta” diyor, “ölçümün başlangıcı.” Yokuş yüz on dört metre çıkıyor. Alaz rakamı telefonuna yazmıyor; ezberliyor.', 'olcu_alaz'],
      [N, 'Ege’yle yokuşu iniyorsun. Şerit metrenin ucu sende, rulosu onda. Her on metrede durup bir taşa tebeşirle işaret koyuyorsunuz. Şerit metre ikinizin arasında gergin; biriniz durunca öbürü hissediyor. Yüz on dört metre. Ege son işareti senin ayağının yanına koyuyor ve bir kaset çiziyor.', 'olcu_ege'],
      [N, 'Arda’yla kabloyu sarıyorsun. Arda kabloyu boynuna doluyor, kulaklık gibi. Yokuşu inip çıkıyorsunuz, her kapıdan bir priz soruyorsunuz. Berber, bakkal, kahveci. Hepsi evet diyor. Bakkal bir priz için Arda’ya bir gazoz veriyor. Arda gazozu Defne’ye saklıyor.', 'olcu_arda'],
      [N, 'Öğleden sonra iki. Bir siyah araba yokuşun dibinde duruyor. Deri ceketli bir adam iniyor. Bülent Bey. Bir hafta geçti. Cevap günü. Turgut Dayı arkasından, kendi arabasından iniyor. Kravatı gevşek, gözleri kızarık. Telefonu cebinde, sessizde.'],
      [N, 'Anneannen bahçe kapısında. Elinde ön sözleşme. Dört sayfa. Gözlüğü burnunun ucunda. Bülent Bey’i görünce kâğıtları göğsüne bastırıyor.'],
      [N, 'Geçen hafta bu kâğıdı sana uzatmıştı. Sen kâğıdı geri vermiştin: “Sen oku.” Anneannen bir hafta okumuş. Her gece. Mavi defterin yanında, büyüteçle.', 'sen_oku'],
      [N, 'Geçen hafta bu kâğıdı sen okumuştun; üçüncü sayfadaki maddeyle birlikte. Anneannen bir hafta boyunca o maddeyi büyüteçle kendisi okumaya çalışmış. Her gece bir kelime.', 'oku_dogru'],
      ['anneanne', 'Bülent Bey. Bir hafta verdiniz. Okudum. Kendim. Dört sayfa. Bir haftada. Gözüm görmüyor, harfi bilmiyorum, ama okudum.'],
      [N, 'Anneannen kâğıdın üçüncü sayfasını açıyor. Parmağını bir satıra koyuyor. Yavaşça, harf harf, sesli okuyor: “Sa-tı-cı. İki yıl. Ken-di ko-nu-tu-nu. Ken-di-si te-min e-der.” Duruyor. Başını kaldırıyor.'],
      [N, 'Muhtar Şükrü Bey defterini göğsüne bastırıyor. Gözleri dolu. Kursta anneannenin yanında oturan adam, bir sınıf arkadaşının bir müteahhide okuduğu ilk cümleyi dinledi. Berber kapıdan alkışlamaya başlıyor; tek başına, sonra bakkal da.'],
      ['anneanne', 'Kendim temin ederim. Doğru. Kendi konutumu kendim temin ederim. Bu ev. Bu benim konutum. Ben bunu temin ettim, elli iki yıl önce. Hayır.'],
      [N, 'Yokuş susuyor. Berber makasını indiriyor. Bakkal kapıya çıkıyor. Muhtar Şükrü Bey defterini kapatıyor. Bülent Bey güneş gözlüğünü çıkarıyor; bu sefer gülmüyor. Başını sallıyor. “Saygı duyarım, Saniye Hanım” diyor. Arabasına biniyor. Gidiyor.'],
      [N, 'Turgut Dayı bahçe kapısının dibine çöküyor. Bir avukat, bir kefalet, bir lokanta, bir kaçan arkadaş. Ev satılmayınca dayının kendi evi gidecek. Bunu herkes biliyor artık; ya da bilmeyen sen söyleyince öğrenecek.'],
      [N, 'Erik ağacının arkasında dayının sana anlattığı borç şimdi bahçe kapısının dibinde, herkesin önünde. Dayı burnunu çekiyor. Saklamıyor.', 'tdayi_sor'],
      [N, 'Bahçe masasında herkesin önünde “Kefil oldum” demişti. Bir hafta sonra aynı cümle bahçe kapısının dibinde, bu sefer sessiz.', 'tdayi_borc'],
      [N, 'Ege yokuşun ortasında, şerit metresi elinde, durmuş bakıyor. Alaz yokuşun dibinde, lazeri kapalı. Arda bakkalın önünde, gazoz şişesi elinde. Herkes bir ölçünün ortasında kalmış.'],
      [N, 'Anneannen oğlunun başına elini koyuyor. Bir şey söylemiyor. Sonra sana dönüyor. “Bir yol bul” diyor. “Sen bu evin en kafalısısın. Bu ev satılmayacak. Ama oğlum da evsiz kalmayacak.” Ne yapacaksın?']],
      ipucu: 'Bir evi kurtarmak, bir dayının borcunu taşımayı gerektiriyor. Ailece taşımak, evin boş katını işe yaramak ya da yükü dayının omzunda bırakmak: her biri bu yokuşta başka bir düğün kurar.',
      choices: [
        { t: '“Ailece ödeyelim. Taksit taksit. Herkes bir parça.”', to: 'g5', set: 'borc_aile', guven: { selin: +1 }, toast: 'Turgut Dayı başını kaldırdı. Gözleri ıslaktı.' },
        { t: '“Alt kat boş. Kiraya ver. Ege’nin oturacak yeri yok.”', to: 'g5', set: 'borc_ege_kira', guven: { ege: +1 }, toast: 'Ege şerit metreyi düşürdü.' },
        { t: '“Dayı, bu senin borcun. Annenin evi değil.”', to: 'g5', set: 'borc_dayi', toast: 'Turgut Dayı ayağa kalktı. Yavaşça.' }] },

    g5: { set: 'kuzguncuk', mood: 'gece', on: ['ege'], lines: [
      [N, '“Ailece ödeyelim.” Selin tablosunu açıyor; bir dakika içinde bir ödeme planı. Baban görüntülü aramada “Fırının ilk kârı” diyor. Kemal Bey’in adı bir satıra giriyor; kimse yazmadı, Kemal Bey kendi aradı. Annen “Ben de altınlarımı” diyor. Turgut Dayı ağlıyor. Elli iki yaşında, bir bahçe kapısının dibinde, açık açık.', 'borc_aile'],
      [N, '“Alt kat boş. Ege’nin oturacak yeri yok.” Ege şerit metreyi düşürüyor. Rulo yokuştan aşağı yuvarlanıyor, açılarak, yüz on dört metre. Anneannen gülüyor. “Kiracı” diyor. “Erkek kiracı. Gitar çalar. Gece geç gelir. Kirasını Turgut’un borcuna yatırır.” Ege “Kabul” diyor, hiçbir şey sormadan. Dedenin odası, çarşaflar, takvim. Kırk yıl sonra bir kiracı.', 'borc_ege_kira'],
      [N, '“Dayı, bu senin borcun.” Turgut Dayı ayağa kalkıyor. Yavaşça. Ceketini düzeltiyor. “Haklısın” diyor. “Bu benim borcum. Benim evim gidecek. Ben bir daireye geçerim. Kiralık. Asansörlü.” Gülüyor; acı bir gülüş. Anneannen oğlunun koluna giriyor. “Benim evime gelirsin” diyor. “Asansörsüz.”', 'borc_dayi'],
      [N, 'Akşam. Yokuşun tepesinde, anneannenin bahçe duvarının üstünde oturuyorsun. Aşağıda Kuzguncuk’un ışıkları yanmaya başlıyor; kahvenin, bakkalın, iskelenin feneri. Yokuş, bir düğünü bekleyen bir yokuş gibi.'],
      [N, 'Bahçede erik ağacının dallarında ilk küçük, yeşil erikler. Kovadaki yuvada artık üç yumurta yok; üç ağız var, açık, sarı kenarlı. Annesi geldiğinde üçü birden bağırıyor. Anneannen her bağırışta pencereden “Tamam, tamam” diyor.'],
      [N, 'Ege yanına çıkıyor. Duvara oturuyor. Bacakları bahçeye sarkıyor, seninkiler yokuşa. Aranızda yine bir boşluk. Ama bu sefer daha küçük. Bir şerit metrenin ölçemeyeceği kadar küçük.'],
      [N, 'Mektubu okudun. “Bir kelime yaz. Kal. Kalırım.” Ege bunu biliyor. Okuduğunu Selin söyledi ya da yüzünden anladı. Şimdi duvarda, yanında, o kelimeyi bekleyen bir adam oturuyor. Yedi yıl sonra.', 'mektup_ac'],
      [N, 'Mektup cebinde. Kapalı. Ege’nin önünde açacağını söyledin. Şimdi cebinden çıkarıp ona uzatıyorsun. Ege zarfı açıyor, kendi yazısını okuyor. Yüzü değişiyor; yedi yıl önceki kendisini okuyan birinin yüzü. Sonra zarfı sana geri veriyor. “Son cümle hâlâ geçerli” diyor.', 'mektup_birlikte'],
      [N, 'Mektubu Ege’ye geri vermiştin. Ya da Selin vermiş. Ege mektubu cebinde taşıyor; kapalı. “Kendim söyleyeceğim” diyor. “Yedi yıl önce yazdım çünkü söyleyemedim. Şimdi söyleyeceğim. Mektupta şunu yazıyordu: Bir kelime yaz. Kal. Kalırım.”', 'mektup_iade'],
      ['ege', 'Alt katta mı otururum, annemin evinde mi, Berlin’de mi, fark etmez. Yedi yıl önce bir kelime istedim. Şimdi yine istiyorum. Ama bu sefer bir kelime değil. Bir cevap. Ne olursa.'],
      [N, 'Ege sana bakmıyor. Aşağıya, iskelenin fenerine bakıyor. Kulaklığı boynunda. Kulak yastığındaki yarım kaset çıkartması artık neredeyse tamamen kalkmış; bir köşesi rüzgârda titriyor.'],
      [N, 'Taraf C’yi dinlemiştin. Okul bahçesi, bir zil, yedi dakika sessizlik ve bir şarkı: Görüldü. Ege bunu bilmiyor. Ya da biliyor; yüzünde bir şarkının sözlerini bekleyen birinin sabırsızlığı var.', 'tarafc_dinle'],
      [N, 'Kaset hâlâ cebinde. Ege’yle dinleyeceğini söylemiştin. Ege cebindeki köşeli şekli görüyor; ne olduğunu tahmin ediyor. “Hâlâ çalışıyor mu?” diyor. “Teybi buldum” diyorsun. Ege gülüyor. “O kasette benim en kötü şarkım var” diyor. “Ve en doğrusu.”', 'tarafc_sakla'],
      [N, 'Bahçeden anneannenin sesi geliyor; okuduğu bir şeyi heceliyor, yüksek sesle, kendine. “Ka-pı.” Sonra “Ev.” Sonra sessizlik. Ne diyeceksin?']],
      ipucu: 'Yedi yıl önce bir kelime istenmişti. Bugün o kelimeyi söyleyebilir, bilmediğini itiraf edebilir ya da artık başka biri olduğunu söyleyebilirsin. Ege hepsini dinleyecek.',
      choices: [
        { t: '“Kal.”', to: 'g6', set: 'ege_kal_de', guven: { ege: +1 }, toast: 'Kulaklıktaki çıkartma rüzgârda koptu.' },
        { t: '“Bilmiyorum, Ege. Ama gitme de.”', to: 'g6', set: 'ege_bilmem', toast: 'Ege güldü. “Bu da bir kelime.”' },
        { t: '“Yedi yıl önceki ben değilim. Beni yeniden tanı.”', to: 'g6', set: 'ege_yeni', guven: { ege: +1 }, toast: 'Ege elini uzattı. “Merhaba. Ben Ege.”' }] },

    g6: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], lines: [
      [N, '“Kal.” Kelime yokuşun başından aşağı yuvarlanıyor; sesin kısık ama rüzgâr onu taşıyor. Ege bir süre hiçbir şey söylemiyor. Kulaklığındaki çıkartma rüzgârda kopup bahçeye düşüyor. Ege onu almıyor. “Tamam” diyor. Yedi yıllık bir “tamam.” Sonra elini senin elinin üstüne koyuyor ve ikiniz iskeleye bakıyorsunuz.', 'ege_kal_de'],
      [N, '“Bilmiyorum. Ama gitme de.” Ege gülüyor. “Bu da bir kelime” diyor. “Hatta iki. Yedi yıl önce bir kelime istedim, şimdi iki aldım. Enflasyon.” Gülüşü yokuştan aşağı iniyor. Sonra ciddileşip “Gitmeyeceğim” diyor. “Bilmediğin kadar burada kalırım.”', 'ege_bilmem'],
      [N, '“Yedi yıl önceki ben değilim.” Ege elini uzatıyor. “Merhaba” diyor. “Ben Ege. Ses mühendisi. İşsiz. Kiracı olabilirim. Lokum sevmem, sen sevmezsin diye.” Elini sıkıyorsun. Ege elini bırakmıyor. “Memnun oldum” diyor. İlk kez tanışıyormuşsunuz gibi.', 'ege_yeni'],
      [N, 'Ege yokuştan aşağı iniyor; annesine gidecek ya da alt kata, çarşafları kaldırmaya. Sen duvarda kalıyorsun. Yokuşun dibinden biri çıkıyor. Elinde makine yok. Elinde bir zarf. Kahverengi, büyük, kenarı kıvrık.'],
      [N, 'Bahçe duvarının taşları hâlâ günün sıcağını tutuyor. Avucunu taşa bastırıyorsun. Bu duvarı yedi yaşında da tırmanmıştın; dizini merdivende yardığın yaz. Taşlar aynı. Sen değil.'],
      [N, 'Alaz. Duvarın dibinde duruyor. Yukarı bakıyor. “İnebilir misin?” diyor. “Yoksa ben mi çıkayım? Çıkarsam düşerim. Rize’de duvar yoktu. Sadece yamaç vardı.”'],
      [N, 'Alaz yokuşu ölçerken lazerin kırmızı noktasını ayakkabının ucunda bırakmıştı. Şimdi duvarın dibinde aynı lazer elinde, kapalı. Bir ara açıp kırmızı noktayı duvarın taşına, senin ayağının hemen altına tutuyor. Sonra kapatıyor. “Başlangıç noktası” diyor.', 'olcu_alaz'],
      [N, 'Alaz’ın ceketinde un var. Sabah fırına uğramış; Rıza Usta ona bir torba çörek vermiş. Torbayı sana uzatıyor. “Babanın fırınından” diyor. “Rıza Usta yine çay vermedi. Rizeli olduğumu hatırladı.”'],
      [N, 'İniyorsun. Alaz zarfı sana uzatıyor. İçinde yedi anlık fotoğraf. Kafede gülerken. Bayramda erik ağacının altında. Terzinin aynasında. Kovanın tenekesinde. Vedada sırtını dönmüşken. Hastanede pencerenin önünde. Ve yedincisi: bugün, yokuşta, lazerin kırmızı noktası ayakkabının ucunda.'],
      ['alaz', 'Hastanede bir şey al dedin. Bunları al. Hepsi senin. Ben bir tane bile saklamayacağım. Çünkü saklamayı bilmiyorum; ama vermeyi biliyorum. Ve bir şey daha: Cumartesi. Bir randevu. Gerçek bir randevu. Makinesiz. Fotoğrafsız. Sadece ikimiz. On dördüncü madde beni öldürse de.'],
      [N, 'Vedada dans etmiştiniz. Alaz iki kez ayağına basmıştı. “Yavaşı öğretmediler” demişti. Şimdi bir randevu teklif ederken yine bir yavaşlıkla, bir acemilikle konuşuyor. Ayakları kıpır kıpır.', 'v_alaz_dans'],
      [N, 'Duvarın öbür yanında Ege’nin ayak sesleri yokuşta kayboluyor. Az önce ona bir şey söyledin. Alaz bunu duymadı. Ya da duydu. Fotoğrafçılar her şeyi duyar ama bir şey demez.', 'ege_kal_de'],
      [N, 'Her fotoğrafın arkasında küçük, eğik bir el yazısı. Tarih ve tek kelime. Kafe: “İlk.” Bayram: “Kova.” Terzi: “Yeşil.” Veda: “Sırt.” Hastane: “Pencere.” Yokuş: “Başlangıç.” Yedincinin arkası boş. Alaz ona bir kelime bulamamış.'],
      [N, 'Fotoğraflar elinde. Yedi kare. Yedi sen. Alaz’ın gözünden. Kendi yüzünü hiç bu kadar dikkatli görmemiştin. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı sana sakladığı her şeyi verdi ve bir akşam istedi. Evet demek, ertelemek ya da hayır demek; her biri onun bir sonraki karesini değiştirir.',
      choices: [
        { t: '“Evet. Cumartesi. Makinesiz.”', to: 'g7', set: 'alaz_randevu', guven: { alaz: +1 }, toast: 'Alaz zıpladı. Gerçekten zıpladı.' },
        { t: '“Düğünden sonra, Alaz. Önce bu düğünü atlatalım.”', to: 'g7', set: 'alaz_sonra', toast: 'Alaz başını salladı. “Bekleyebilirim. Ben ışık beklerim.”' },
        { t: '“Hayır. Özür dilerim. Ama fotoğrafları saklayacağım.”', to: 'g7', set: 'alaz_hayir', guven: { alaz: -1, ege: +1 }, toast: 'Alaz gülümsedi. Yalnızca dudaklarıyla.' }] },

    g7: { set: 'ev', mood: 'gece', on: ['selin'], lines: [
      [N, '“Evet. Cumartesi. Makinesiz.” Alaz zıplıyor. Gerçekten zıplıyor; arnavut kaldırımının üstünde, bir çocuk gibi. Sonra kendini toparlayıp ceketini düzeltiyor. “Yani” diyor, “güzel. Tamam. Cumartesi. Ben... bir yer bulurum. Işığı iyi olan.” Yokuştan aşağı inerken iki kez arkasına bakıyor. Üçüncüde düşüyor. Kalkıyor. El sallıyor.', 'alaz_randevu'],
      [N, '“Düğünden sonra.” Alaz başını sallıyor. “Bekleyebilirim” diyor. “Ben ışık beklerim. Bazen üç saat. Bazen üç gün. Bir keresinde Uzungöl’de üç hafta bekledim, sis kalksın diye. Kalktı.” Gülüyor. Yokuştan aşağı iniyor. Arkasına bakmıyor; bakmamak için çok uğraşıyor.', 'alaz_sonra'],
      [N, '“Hayır.” Alaz gülümsüyor. Yalnızca dudaklarıyla. “Tamam” diyor. “Fotoğrafları sakla ama. Onlar senin. Ben düğünü çekeceğim. Çok güzel çekeceğim. Bu benim işim.” Yokuştan aşağı iniyor. Ceketinin iç cebine elini götürüyor; cebi boş. İlk kez.', 'alaz_hayir'],
      [N, 'Gece. Moda. Karacaların salonu. Baban kanepede, sargılı elini bir yastığın üstüne koymuş, uyuyor. Annen mutfakta, bu sefer cam silmiyor; tabloyu okuyor. Selin’in tablosunu. Selin annene ilk kez tablosunu açtı.'],
      [N, 'Annen tablonun bir satırında durup kaşlarını çatıyor, Selin’e “Bu sarma kimin?” diye soruyor. “Karşı evin teyzesi” diyor Selin. “Saniye anneannemin komşusu.” Annen başını sallıyor. “Onun sarması limonlu olur” diyor. “Nurten’inki gibi.” Sonra tabloya bir not ekliyor: Limon az.'],
      [N, 'Salonun ortasında, sehpanın üstünde, Kemal Bey’in teybi. Kırmızı ışığı hâlâ yanıyor; kimse kapatmamış. Baban uyurken teybe bir kez bakmış, sonra uyumuş. Teyp, Kayalar’dan Karacalar’a geçen ilk eşya. Un hariç.'],
      [N, 'Selin salonun öbür ucunda, pencerenin önünde, dizüstüyle. Ekranda sözleşme. Fotoğrafçı sözleşmesi. On dördüncü madde, kırmızı: “Fotoğrafçı, aile bireyleriyle duygusal ilişkiye girmez.”'],
      ['selin', 'Bu maddeyi koyduğumda ne düşündüm biliyor musun? Fotoğrafçı kuzenlerden birine aşık olur, düğünü çekmez, kuzenle dans eder, benim fotoğraflarım bulanık çıkar. Tablodaki risk buydu. Bulanık fotoğraf.'],
      ['selin', 'Sonra Alaz geldi. Kafede beni çekti, gülmeyen bir gelin. Ben o fotoğrafa baktım ve kendimi ilk kez net gördüm. Gülmeyen biri. Hep bir şeyi kaybetmekten korkan biri. Sonra o adam sana baktı. Ben de maddeyi kırmızıya boyadım. Seni kaybetmemek için. Yine.'],
      [N, 'Selin bir süre ekrana bakıyor. Sonra sana. Kahvaltıda fazla pişmiş yumurta, bir zarf, yedi yıl. Selin bir daha senin yerine karar vermeyeceğini söylemişti. Şimdi bir maddeyi senin önüne koyuyor.'],
      [N, 'Ablana bugün “Bir daha benim yerime karar verme” demiştin. Selin o cümleyi tablonun en üstüne yazdı. Kırmızı. Şimdi bu maddeyi de sana soruyor.', 'selin_affet'],
      [N, 'Ablana bugün kızdın. Selin dinledi. “Haklısın” dedi. Şimdi tablosunun bir maddesini sana uzatıyor; bir özür gibi, bir hediye gibi.', 'selin_kizgin'],
      ['selin', 'Sileyim mi? Sen söyle. Ben bir daha senin yerine karar vermeyeceğim. Ama bu madde benim sözleşmemde. Senin hayatında. Ya da Ege için de mi yazmalıyım? O da artık aile. Damadın kardeşi.'],
      [N, 'İmleç maddenin sonunda yanıp sönüyor. Ne diyeceksin?']],
      ipucu: 'Bir sözleşme maddesi bir şakadan doğdu ama bir yasak gibi yaşadı. Onu silmek, bırakmak ya da genişletmek: her biri bu düğünde kimin kime yaklaşabileceğini söyler.',
      choices: [
        { t: '“Sil abla.”', to: 'g8', set: 'madde_sil', guven: { alaz: +1 }, toast: 'Kırmızı satır kayboldu. Selin kaydet’e bastı.' },
        { t: '“Bırak. Düğün senin. Kurallar senin.”', to: 'g8', set: 'madde_kal', guven: { selin: +1 }, toast: 'Selin maddenin rengini kırmızıdan griye çevirdi.' },
        { t: '“Ege de aile. Madde ona da geçerli mi, sen karar ver.”', to: 'g8', set: 'madde_ege', toast: 'Selin güldü. Uzun zamandır ilk kez bu kadar.' }] },

    g8: { set: 'ev', mood: 'gece', on: ['anne', 'selin'], lines: [
      [N, '“Sil abla.” Selin maddeyi seçip siliyor. Kırmızı satır kayboluyor. Sözleşme on üç maddeye iniyor. Selin “Kaydet”e basıyor. Sonra sana dönüp “On üç uğursuz sayıdır” diyor. “Ama bu ay bu ailede uğursuz bir şey kalmadı. Hepsi yaşandı.”', 'madde_sil'],
      [N, '“Bırak.” Selin maddeyi silmiyor. Rengini kırmızıdan griye çeviriyor. “Gri” diyor. “Ne yasak ne serbest. Bulanık. Tıpkı korktuğum fotoğraflar gibi.” Gülüyor. Bu ay Selin çok gülüyor.', 'madde_kal'],
      [N, '“Ege de aile.” Selin gülüyor; uzun zamandır ilk kez bu kadar. Maddeye bir ek yazıyor: “Damadın kardeşi için de geçerlidir. Ancak gelinin kardeşi itiraz ederse, madde askıya alınır.” Sonra “İtiraz ediyor musun?” diye soruyor. Cevap vermeden önce Selin maddeyi kaydediyor.', 'madde_ege'],
      [N, 'Annen mutfaktan çıkıyor. Elinde Selin’in tablosunun çıktısı; yazıcıdan yeni çıkmış, sıcak. Okuduğu yerde parmağı bir satırda duruyor: “Yer: Kuzguncuk yokuşu.” Annen o satırı okşuyor.'],
      [N, 'Annen çıktıyı buzdolabına mıknatısla asıyor. “Düğüne doksan bir gün” yazısının yanına. O kâğıt hâlâ orada, sararmış. Annen eski kâğıdın üstüne bir çizgi çekip altına yeni bir sayı yazıyor: Altmış sekiz. Altına Selin’in eski notunu kopyalıyor, kendi el yazısıyla: Panik yok.'],
      [N, 'Telefonlar titriyor. Hepsi birden. Annenin, Selin’in, seninki. Karaca ve Aydın Düğün grubu. Sevim Hanım değil. Onur. Onur bu grupta hiç yazmaz. Onur yazarken efendim kelimesi ekranı doldurur.'],
      [N, 'Mesaj şöyle: “Selinciğim, belediyeden randevu aldım. Perşembe sabah onda. Sadece ikimiz ve iki şahit. Kimseye söyleme. Düğünü bozmuyoruz, ama önce evlenelim. Ben o kalabalıkta kaybolacağım diye korkuyorum. Önce senin yanında, sessizce evet demek istiyorum. Seni seviyorum efendim.”'],
      [N, 'Mesajın altında, bir dakika sonra, Onur’dan: “Bu Selin’e gidecekti efendim.” Altında: “Yanlış gruba gitti efendim.” Altında: “Özür dilerim efendim.” Altında bir aksırık resmi. Onur bir aksırık resmi bulmuş.'],
      [N, 'Grubun geri kalanı bir dakika susuyor. Sonra Ege yazıyor; abisinin mesajının altına: “Abi. Sen de mi?” Sonra bir kalp. Kardeşinden abisine, yirmi iki kişinin önünde.'],
      [N, 'Baban kanepede uyanıyor. Sargılı elini kaldırıp sağlam eliyle telefonuna bakıyor. Gözlüğünü takmadan. Mesajı okuyor; kaşları kalkıyor. “Perşembe mi?” diyor, uyku sesiyle. “Perşembe fırın açık mı?” Kimse ona cevap vermiyor. Baban yeniden uyuyor. Gülümseyerek.'],
      [N, 'Selin telefonuna bakıyor. Bembeyaz. Sonra kıpkırmızı. Sonra bir şey oluyor yüzünde, bir şey çözülüyor. Gülüyor. Ağlıyor. Gelinlik provasında yatak odasında anlattığı rüya: belediye, on dakika, iki şahit. Onur bunu duymamıştı. Ya da duymuştu.'],
      [N, 'Gelinlik provasında Selin’e “Küçült o zaman” demiştin. Selin hesaplamıştı; kaşının ucu kıpırdamıştı. Meğer hesabı Onur’la paylaşmış.', 'kucuk_dugun'],
      [N, 'Annen telefonuna bakıyor. Sevim Hanım’ın grupta yazdığını görüyor: “Perşembe mi? Ben de geliyorum.” Sonra Nurten Teyze: “Biz de!” Sonra Turgut Dayı: “Belediye nerede?” Sonra anneannenin yazısı, büyük harflerle: “BEN ŞAHİT OLACAĞIM.”'],
      [N, 'Selin sana dönüyor. Gözleri yaşlı, gülüyor. “Perşembe” diyor. “Gizli nikâh. Yirmi iki kişilik grupta. Bu aile hiçbir sırrı yirmi dört saat tutamıyor.” Annen salonun ortasında, telefonu elinde, yönetici olarak bir karar vermek üzere. Ne yapacaksın?']],
      ipucu: 'Bir gizli nikâh yirmi iki kişilik bir gruba düştü. Ablanı koruyabilir, herkesi davet edebilir ya da anneni durdurabilirsin. Perşembe sabahı belediyede kaç kişinin olacağını sen belirliyorsun.',
      choices: [
        { t: 'Selin’i kucakla: “Perşembe sadece ikiniz. Ben kapıyı tutarım.”', to: 'g9', set: 'bel_selin', guven: { selin: +1 }, toast: 'Selin telefonunu kapattı. Ekranı aşağı.' },
        { t: 'Gruba yaz: “Herkes gelsin. Gizli nikâhın en kalabalığı olsun.”', to: 'g9', set: 'bel_herkes', toast: 'Grup yüz kırk mesaj daha aldı.' },
        { t: 'Annenin elinden telefonu nazikçe al: “Anne. Bu sefer yazma.”', to: 'g9', set: 'bel_anne', toast: 'Annen bir an bekledi. Sonra bıraktı.' }] },

    g9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Selin’i kucaklıyorsun. “Perşembe sadece ikiniz” diyorsun. “Ben kapıyı tutarım.” Selin telefonunu kapatıp ekranı aşağı çeviriyor. Bu ailenin sırrı: telefonu ters çevirmek. Selin bunu ilk kez bilerek yapıyor. “Kapıyı tutacaksın” diyor. “Biliyorum. Sen bu ay hep kapı tuttun.”', 'bel_selin'],
      [N, 'Gruba yazıyorsun: “Herkes gelsin. Gizli nikâhın en kalabalığı olsun.” Grup patlıyor. Yüz kırk mesaj. Sevim Hanım bir canlı yayın duyurusu yapıyor, sonra siliyor, sonra “Şaka” yazıyor. Selin sana bakıp başını iki yana sallıyor, gülerek. “Bu aile beni öldürecek” diyor. “Ama güzel öldürecek.”', 'bel_herkes'],
      [N, 'Annenin elinden telefonu nazikçe alıyorsun. “Anne. Bu sefer yazma.” Annen bir an bekliyor. Gruba, yöneticisi olduğu gruba, bir şey yazmak üzereydi. Sonra telefonu bırakıyor. “Ben yönetici olarak bir şey yazmayacağım” diyor. “Ama perşembe sabah onda belediyenin önünde olacağım. Yönetici olarak değil. Anne olarak.”', 'bel_anne'],
      [N, 'Gece yarısı. Herkes uyuyor. Sen uyumuyorsun. Masanın üstünde yedi anlık fotoğraf, yan yana dizili. Yedi sen. Birinde gülüyorsun, birinde sırtın dönük, birinde ayakkabının ucunda kırmızı bir nokta.'],
      [N, 'Fotoğrafların yanında açılmış bir zarf. İçindeki kâğıdı bir kez daha okuyorsun. “Kal. Kalırım.” Kâğıdın kenarındaki tablo: Gitmek ve kalmak. Kalmak sütunu hâlâ boş. Kurşun kalemi alıp o sütuna bir şey yazmayı düşünüyorsun. Yazmıyorsun. Henüz.', 'mektup_ac'],
      [N, 'Zarf artık sende değil. Ama yokuşun duvarında bir adam onu cebinden çıkarıp okumuştu. Sana kendi sesiyle söylemişti. Mektupların da sesli mesajlar gibi bir ömrü var; yedi yıl, bir dakika.', 'mektup_iade'],
      [N, 'Telefonun titriyor. Ege. “Alt katın çarşaflarını kaldırdım. Takvimi koparmadım. Anneannen koparma dedi. Kırk yıllık takvimin yaprağı benim kiramla birlikte duracak.”', 'borc_ege_kira'],
      [N, 'Telefonun titriyor. Ege. “Annemin evindeyim. Odamda. Duvarda hâlâ lise posterim var. Yarın kaldırıyorum. Ya da kaldırmıyorum. Bakalım.”', '!borc_ege_kira'],
      [N, 'Telefonun bir kez daha titriyor. Alaz. Bir fotoğraf değil. Bir yazı. “Cumartesi saat altı. Moda iskelesi. Makine evde. Gelirsen bir şey getirme. Gelmezsen de bir şey getirme.”', 'alaz_randevu'],
      [N, 'Telefonun bir kez daha titriyor. Alaz. “Yokuşun ışığını hesapladım. Gelin yokuşu inerken saat altıyı on iki geçe olmalı. Selin Hanım’a söyle. Ben düğünü çekeceğim. Ve sana bir şey borçluyum: bir hayır. Teşekkür ederim.”', 'alaz_hayir'],
      [N, 'Telefonun bir kez daha titriyor. Alaz. “Düğünden sonra. Not aldım. Takvime yazdım. Uzungöl’de üç hafta bekledim. Burada altmış sekiz gün beklerim. Kolay.”', 'alaz_sonra'],
      [N, 'Yukarıda, kalorifer borusunda bir ses. Tık. Tık. Tık. Arda’nın odasından cevap: Tık. Tık. Tık. Sonra bir dördüncü vuruş, yukarıdan. Yeni bir kod. Arda’nın kapısının altından bir kahkaha sızıyor.'],
      [N, 'Arda’nın kapısının önünde Kemal Bey’in teybi duruyor. Üstüne Defne’nin el yazısıyla bir not yapıştırılmış: “Babam geri istemiyor. Kasetler sizde kalsın, dedi. Bir ev bir teyp eksik yaşar, iki ev bir teyple barışır.” Kemal Bey’in cümlesi olmalı. Defne altını çizmiş.'],
      [N, 'Perşembe. Sabah onda belediye. Bir gizli nikâh, yirmi iki kişilik bir sır. Anneannen “Şahit olacağım” diye yazdı, büyük harflerle. Nikâh defterine adını kendi yazacak. Henüz yazamıyor. Perşembeye üç gün var.']],
      gelecek: 'Perşembe sabahı belediye: Selin ile Onur’un gizli nikâhı, peşlerinden gelen iki aile ve nikâh defterine adını ilk kez kendi eliyle yazmaya çalışan bir anneanne.' }
  }
};
