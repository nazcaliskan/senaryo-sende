import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 8: "Yarım Kalan Önlük"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g8soguk (folyolu tepsi); görev e8_onluk, yan e8_yan.
//   h1 süreli karar (varsayılan aile_alan). h2'de Kaan sahnede. h4 bölündü: g8kanit (kanıt, Hülya Hanım'a kızının bir buçuk ayından bir şey) -> h4b;
//   g8_hulya_gordu / g8_hulya_gormedi (h5'te anılır). h5 bölündü: g8sira (sıra, Cemal Abi'nin gece ekmeği) -> h5b; g8_ekmek_tam / g8_ekmek_yok (h5b).
//   g8sohbet (sohbet): merdiven kavgasından sonra Saniye Teyze yazıyor -> g8_saniye_yakin / g8_saniye_uzak (h9'da anılır).
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['İlanın on iki ekran görüntüsünü aldın. Tarihli.', 'ilan_kaydet'],
    ['İlanı siteye şikâyet ettin.', 'ilan_sikayet'],
    ['Tolga’yı aradın. Açmadı.', 'tolga_ara'],
    ['Kaan’ı Karaköy vapurunda buldun. Kavanozunda bir ellilik vardı.'],
    ['Hülya Hanım’dan sesli mesaj: “Yarın sabah Kadıköy’deyim.”'],
    ['Sabah sekiz. Kapı çaldı.']],
  gorevler: [
    { id: 'e8_onluk', ad: 'Yarım kalan önlük', alt: 'Hülya Hanım kapıda. Ece’nin söyleyecekleri var. Tolga’nın da kâğıtları.',
      adimlar: [{ id: 'ece', ad: 'Hastane yolunda Ece’nin yanında ol' }, { id: 'hulya', ad: 'Hülya Hanım’a kızını göster' }, { id: 'ekmek', ad: 'Gece ekmeğinin sırasını kur' }, { id: 'saniye', ad: 'Gece Saniye Teyze’ye cevap ver' }], gerek: 3,
      odul: { set: 'e8_onluk', not: 'Hülya Hanım mavi kapaklı defterine bir satır ekledi. Kimse okumadı. Ece gördü.' } },
    { id: 'e8_yan', ad: 'Merdiven ve çatı', yan: true, alt: 'Tolga merdivende. Akşam çatının anahtarı sende.',
      adimlar: [{ id: 'merdiven', ad: 'Merdivende bir hamle yap' }, { id: 'cati', ad: 'Çatıya birini çağır ya da yalnız çık' }],
      odul: { not: 'Çatı kapısının arkasına Kaan tükenmez kalemle küçük bir gitar çizdi.' } }],
  nodes: {
    g8soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Sabah sekiz. Kapının önünde folyolu bir tepsi. Kırk içli köfte, hepsi aynı boy.'],
      [N, 'Tepsiyi tutan parmaklar bembeyaz. Topuz sıkı, manto kahverengi.'],
      [N, 'Kapı açılmadan bir soru geliyor içeri: “Bu evin kirası kaç?”']],
      next: 'h0' },

    h0: { set: 'ev', mood: G, bolum: 'Bölüm 8 · Yarım Kalan Önlük', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, '“Siz kimsiniz? Bu evin kirası kaç?” Hülya Hanım tepsiyi bırakmıyor. Gözleri sende. Tepsiyi tutan parmakları bembeyaz.'],
      [N, 'Topuz sıkı, ruj taze, kahverengi manto ütülü. Bütün gece otobüste oturmuş birine benzemiyor. Otobüs tuvaletinde baştan hazırlanmış. Savaşa gider gibi.'],
      [N, 'Ece’ye de Kaan’a da bakmıyor. Sana bakıyor. Tanımadığına sormak daha kolay. Bunu kimse fark etmez. Sen ediyorsun.'],
      [N, 'Ece’nin sırtında Selim’in önlüğü, kolları uzun. Hülya Hanım önlüğü görünce yumuşuyor. Sonra Kaan’ı görüyor ve o yumuşaklık bir anda gidiyor.', 'selim_plan'],
      [N, 'Ece’nin sırtında unlu yeşil hırka. Hülya Hanım kızının hiç giymediği bir rengi görüyor, sonra unu. Anlamamak için büyük çaba harcıyor.', 'gercek_plan'],
      [N, 'İskeleye gitmek için montunu giymiştin. Hülya Hanım doğruca kapıya geldi. Fotoğraftaki kadın tam karşında.', 'karsila_plan'],
      [N, 'Kaan Ece’nin arkasında, başında mavi bere. Annesini görünce bir adım geri, sonra kendini durdurup bir adım ileri. Çoraplarıyla.'],
      [N, 'Dün Karaköy’de sadece “Anne” diyebilmişti. Şimdi annesi karşısında. Yine sadece o kelime: “Anne.”', 'anneyi_ara'],
      [N, 'Kaan bir ay boyunca annesini aramadı. Annesi onu bir videoda buldu. Kaan’ın yüzünde bir özür var. Ama kelimesi yok.', '!anneyi_ara'],
      ['hulya', 'Dün akşam bir adam aradı beni. Tolga Ersoy. Ev sahibinin vekiliymiş. Kefil olduğum için aramış. “Kızınız sözleşmeyi ihlal ediyor” dedi. “Evde kaçak bir çocuk barındırıyor. Kira ödenmiyor. Otuz sekiz bin borç doğacak.”'],
      ['hulya', '“Bir kâğıt imzalarsanız kefaletten kurtulursunuz” dedi. Ben önce dolandırıcı sandım. Sonra Kaan aradı. Ya da video. Sonra anladım ki kaçak çocuk benim çocuğum. Şimdi soruyorum. Kirası kaç bu evin?'],
      [N, 'Bunları sesini hiç yükseltmeden söylüyor. Bir öğretmenin dikte yazdırması gibi. Aşağıda Saniye Teyze’nin kapısı bir parmak aralanıyor. Tabii ki.'],
      [N, 'Tolga bir anneyi gece aramış. Ece kapı kasasına yaslanıyor: “Annemi aradı. Annemi.”'],
      [N, 'Kaan “Anne, kapüşonlu...” diye başlıyor. Hülya Hanım hâlâ sana bakıyor. Kaan susuyor.'],
      [N, 'Ece’nin dudakları kıpırdıyor, ses yok. Bir buçuk yıl her sabah bu kadına “yorucu” dedi. Şimdi ağzında hiçbir kelime yok.'],
      [N, 'Tepsiden börek değil, başka bir koku geliyor. İçli köfte. Bursa’dan, gece otobüsünde, bir kucakta taşınmış.'],
      [N, 'Hülya Hanım bekliyor. Bir cevap. Senden. Ne diyeceksin?'],
      ['kaan', 'Anne... ben iyiyim. Bak. İyiyim. Ateşim de geçti.']],
      ipucu: 'Bir annenin ilk sorusuna rakamla cevap vermek dürüsttür. Oturtmak onu biraz yumuşatır. Ece’ye bırakmak ise ona kendi kapısını açtırır.',
      choices: [
        { t: '“On sekiz bin. İkiye bölüyoruz. Tolga otuz sekiz istiyor. Yasaya aykırı.”', to: 'h1', set: 'kira_durust' },
        { t: '“Hülya Hanım, içeri buyurun. Önce oturun. Bir kahve yapayım.”', to: 'h1', set: 'hulya_otur', guven: { ece: +1 } },
        { t: 'Ece’ye dön: “Sen anlat. Ben buradayım.”', to: 'h1', set: 'ece_anlatsin', guven: { ece: +1 } }] },

    h1: { set: 'ev', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Hülya Hanım cevabını dinliyor. Bir kaşı kalkıyor. Ece’nin kaşı. Aynısı.'],
      [N, 'Hülya Hanım tekrarlıyor: “On sekiz. Kişi başı dokuz.” Sonra: “Otuz sekiz mi? Hangi yasa buna izin verir?” Hiçbir yasa.', 'kira_durust'],
      [N, 'Hülya Hanım içeri girip tepsiyi tezgâha bırakıyor. Mantosunu çıkarmadan oturuyor. Kahveyi alıyor ama içmiyor. Ellerini ısıtıyor.', 'hulya_otur'],
      [N, 'Ece sana bakıyor, başını sallıyorsun. Ece nefes alıyor: “Anne, içeri gel. Her şeyi anlatacağım. Ama önce Kaan’a sarıl. Bir aydır bunu bekliyor.”', 'ece_anlatsin'],
      [N, 'Hülya Hanım sonunda Kaan’a dönüyor. Bir ay, bir kayıp ilanı, bir karakol, bir video. Ve şimdi Kaan karşısında, çorapla.'],
      [N, 'Kaan ağzını açıyor. Hülya Hanım elini kaldırıyor, Kaan susuyor. Ama el inmiyor. Kaan’ın yanağına gidiyor ve orada kalıyor.'],
      [N, 'Hülya Hanım ayakkabılarını çıkarıp kızınınkilerin, oğlununkilerin yanına diziyor. Topukları aynı hizada. Bunu kim kime öğretmiş, belli.'],
      [N, 'Eli Kaan’ın yanağından saçına kayıyor. Bereyi çıkarıp saçını düzeltiyor. Bir ayın kaybı saç düzelterek kapanır mı? Deniyor.'],
      ['hulya', 'Zayıflamışsın. Yemek yemiyor musun? Bu kapüşonlu senin değil. Kimin bu? Ayakkabın nerede? Neden çorapla duruyorsun? Bir ay. Bir ay, Kaan.'],
      [N, 'Kaan annesinin elini saçından alıp kendi iki elinin arasına koyuyor. Hülya Hanım izin veriyor. Kimseye izin vermezdi.'],
      [N, 'Kimse ağlamıyor. Üçü de aynı yüzü yapıyor: ağlamamak için çok çalışan bir yüz. Bu aile ağlamaz. Yüzünü düzeltir.'],
      [N, 'Hülya Hanım evin içine bakıyor: mavi perdeler, yüksek tavan, sardunyalar. Bir anne kızının yaşadığı yeri ilk kez görüyor.'],
      [N, 'Kaan son bir haftadır salondaki kanepede uyuyor. Ondan önce üç hafta çatıdaydı. Hülya Hanım kanepedeki kazağa, yastığa, ilaç kutusuna bakıp anlıyor.', 'salon_kal'],
      [N, 'Hülya Hanım tavana çıkan uzatma kablosunu görüyor: “O ne?” Kaan: “Benim odam. Çatıda.” Hülya Hanım’ın yüzü çöküyor.', 'cati_kal'],
      [N, 'Kaan üç hafta çatıda, sonra yan dairede, bir ses teknisyeninin odasında uyudu. “Yabancının evinde” lafı Hülya Hanım’ın yüzünü geriyor. Kaan hemen: “İyi biri anne. Kimyon koyuyor.”', 'umut_sor'],
      [N, 'Kaan annesinin numarasını buzdolabına yapıştırmıştı. Hülya Hanım oğlunun yazısıyla yazılmış kendi numarasına bakıyor.', 'kaan_karar'],
      [N, 'Ece kapı kasasında. Annesiyle kardeşini izliyor, bir adım atamıyor. Sana bakıyor. Bu ailenin ortasında sen de duruyorsun.'],
      ['hulya', 'Siz. Ev arkadaşı. Siz neyi biliyordunuz?'],
      [N, 'Koridorda bir aile, bir kapı, bir yabancı. Ve yabancı sensin. Napacaksın?']],
      sure: 10,
      ipucu: 'Bir ailenin ilk dakikası kutsaldır. Çekilmek saygıdır. Yanında kalmak bir el uzatmaktır. Kaan’ı balkona çıkarmak ise annesiyle ablasına bir an verir.',
      choices: [
        { t: 'Sessizce mutfağa çekil. Kapıyı arala, kapama.', to: 'h2', set: 'aile_alan', varsayilan: true },
        { t: 'Ece’nin yanına geç. Omzunu omzuna değdir.', to: 'h2', set: 'yaninda_kal', guven: { ece: +1 } },
        { t: '“Kaan, gel. Balkona çıkalım. Sardunyaları göster annene sonra.”', to: 'h2', set: 'kaan_balkon', guven: { kaan: +1 } }] },

    h2: { set: 'ev', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Mutfağa çekiliyorsun. Hülya Hanım’ın tepsisinin folyosunu kaldırıyorsun: kırk içli köfte, hepsi aynı boy. Bu da bir mektup. Okunmuyor, yeniyor.', 'aile_alan'],
      [N, 'Ece’nin omzu omzuna değiyor, bir parmak yaslanıyor. Hülya Hanım görüyor, gözleri kısılıyor. Tipik anne gözü.', 'yaninda_kal'],
      [N, 'Balkonda Kaan sardunyaları gösteriyor: “Melahat teyzenin. Kendisi ölmüş ama bunlar ölmüyor.” İçeriden Ece’nin alçak, uzun sesi. İtiraf uzun sürer.', 'kaan_balkon'],
      [N, 'Kaan parmağını toprağa değdiriyor: “Annem çiçek sever. Babamın alerjisi var diye eve sokmaz. Annem balkonda yetiştirir. Gizli.”', 'sardunya'],
      [N, 'Mutfak saati tıkırdıyor, buzdolabı uğulduyor. Evin sesleri bir anneyle bir kızın arasındaki sessizliği dolduruyor.'],
      [N, 'İçeriden Ece’nin sesi. Sonra Hülya Hanım bir şey söylüyor, Ece susuyor. Sandalye gıcırdıyor. Hülya Hanım kalkıyor.'],
      ['hulya', 'Ellerin neden yanık, kızım? Bir buçuk yıldır hangi hastanede eller böyle yanar?'],
      ['hulya', 'Ben bunu burada konuşmayacağım. Bir mutfakta, ayakta, bir yabancının önünde. Sen bana bir şey göstereceksin. Bir buçuk yıl, her sabah sekizde, “yorucu” dedin. Göster bana o yorgunluğu. Hastaneni göster.'],
      [N, 'Buzdolabına bakıyor: kurallar, yıldız, ilaç saatleri, gülen kavanoz, kendi numarası, “sola.” Bir ailenin hikâyesi. Ama kendi ailesinin değil.'],
      [N, 'İlaç saatlerini okuyor, kızının yazısıyla: “Ateş otuz sekizi geçerse beni uyandır.” Parmağı o satırda uzun süre kalıyor.'],
      [N, 'Hülya Hanım çantasını omzuna alıp Ece’ye bakıyor: “Hangi hastane? Kadıköy’de hangisi? Ben bir kere adres yazmıştım, kaybettim. Şimdi gideceğiz. Hepimiz.”'],
      [N, 'Ece Selim’le dokuzda acilin kapısında buluşacaktı. Kendi zamanında söyleyecekti. Ama zamanından önce bir anne geldi.', 'selim_plan'],
      [N, 'Ece gerçeği bu sabah önlüksüz söyleyecekti. Ama annesi mutfakta, ayakta konuşmayacağını söylüyor. Gerçeğin bile bir yere ihtiyacı var.', 'gercek_plan'],
      [N, 'Hülya Hanım’ı iskelede karşılayıp ona Kadıköy’ü anlatacaktın. Şimdi kapıda ve bir hastanenin yolunu soruyor. Anneler karşısında planlar hep böyle dağılır.', 'karsila_plan'],
      [N, 'Kaan ayakkabılarını giyiyor. Bu sefer bağcıklarını çözmüyor. Annesinin yanına geçip “Ben de geliyorum” diyor. Kimse hayır demiyor.'],
      [N, 'Ece bir adım atıp duruyor. Sana bakıyor. Hastaneye gitmek artık gösteri değil. Sonu belli bir yolculuk. Yanında kim olacak?'],
      ['kaan', 'Ben de geliyorum. Ne olursa olsun. Bir ay saklandım, yeter.']],
      ipucu: 'Bir hastaneye giderken Selim’e haber vermek bir kapıyı önceden açar. Bir eli tutmak yolu kısaltır. Bir annenin çantasını taşımak ise ona bir an nefes verir.',
      choices: [
        { t: 'Selim’e yaz: “Geliyoruz. Ece söyleyecek. Kapıda ol.”', to: 'h3', set: 'selim_haber', adim: 'e8_onluk.ece' },
        { t: 'Yolda Ece’nin elini tut.', to: 'h3', set: 'el_tut2', guven: { ece: +1 }, adim: 'e8_onluk.ece' },
        { t: '“Hülya Hanım, çantanızı ben taşıyayım.”', to: 'h3', set: 'canta_tasi', toast: 'Hülya Hanım çantayı verdi. Ağırdı. İçinde bir defter vardı.', adim: 'e8_onluk.ece' }] },

    h3: { set: 'hastane', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Ne seçtiysen, sabah dokuzda dördünüz birden yola çıkıyorsunuz. Hülya Hanım önde, dimdik.'],
      [N, 'Kadıköy sokakları sabah dokuzda kalabalık. Ama bu dört kişi kalabalıkta bile ayrı yürüyor.'],
      [N, 'Selim hemen cevaplıyor: “Kapıdayım. Kahve de alırım.” Bir mesaj daha: “Ece söyleyecek mi? Gerçekten mi? Ayakta alkışlarım. İçimden.”', 'selim_haber'],
      [N, 'Ece’nin eli soğuk. Yol boyunca bırakmıyorsun. Hülya Hanım bir köşede dönüp ellere bakıyor, bir şey demeden adımlarını yavaşlatıyor.', 'el_tut2'],
      [N, 'Hülya Hanım’ın çantası ağır. İçinde mavi kapaklı, yıpranmış bir defter. Yolda bir kez çantaya bakıp rahatlıyor. Ne defteri bu?', 'canta_tasi'],
      [N, 'Hastaneye on beş dakika. Hülya Hanım yürümek istiyor. Her köşede soruyor: “Bu fırın mı?” Değil. Kızının hayatını harita gibi okumaya çalışıyor.'],
      [N, 'Kaan bir adım geride, sonra yanında, sonra yine geride. Hülya Hanım Kaan’ı koluna takıyor. Kaan bir daha geride kalmıyor.'],
      [N, 'Acil girişi. Bir hafta önce Kaan’ı buraya ateşler içinde getirmiştiniz. Kaan bu sefer ayakta. Hülya Hanım kapıya tapınağa bakar gibi bakıyor.'],
      [N, 'Triyajda aynı hemşire. Kaan’ı tanıyıp selam veriyor, Ece’yi görünce kendi kendine gülümsüyor: “Sağ alt lob.” Çoktan tahmin etmiş.'],
      [N, 'Selim kapıda, elinde iki kahve. Hülya Hanım’ı görünce duraksıyor, kahveyi uzatıyor: “Hülya teyze, ben Selim. Ece’nin sınıf arkadaşı.”'],
      [N, 'Hülya Hanım Selim’in isim kartına bakıyor: “Dr. Selim Kaya.” Sonra kızına. Kızının üstünde hiçbir isim kartı yok.'],
      [N, 'Selim kendi önlüğünü Ece’nin sırtında görünce gözleri doluyor. Ece düğmelere dokunuyor. Sonra çıkarıp Selim’e geri veriyor.', 'selim_plan'],
      [N, 'Ece yeşil hırkasıyla duruyor ve kollarındaki un hastanenin floresan ışığında bir önlüğün beyazı gibi parlıyor. Ece kollarına bakıyor ama unu silkelemiyor.', 'gercek_plan'],
      [N, 'Hülya Hanım’ın yüzü kıpırdamıyor. Bir buçuk yılın sonunda bir koridorun ortasında, sabah dokuzda.'],
      [N, 'Ece derin bir nefes alıyor ve bir buçuk yıllık o cümleyi söylüyor.'],
      ['ece', 'Anne. Ben burada çalışmıyorum. Hiç çalışmadım. Beşinci sınıfta bıraktım. Ameliyathanede bayıldım. İki kez. Bir buçuk yıldır bir fırında hamur yoğuruyorum. Gece onda gidiyorum, sabah altıda çıkıyorum. Perşembeleri şarkı söylüyorum. Bir barda.'],
      ['ece', 'Sen benim doktorum diyordun. Ben her sabah sana yalan söyledim. Her sabah. Özür dilerim. Ama pişman değilim. Bunu da bilmen lazım. Fırından pişman değilim.'],
      [N, 'Selim bir adım geri çekiliyor. Ece’ye bakıp belli belirsiz başını sallıyor. Söyledin, der gibi.'],
      [N, 'Acil kapısı açılıp kapanıyor, bir sedye geçiyor. Biri Selim’i çağırıyor, Selim gitmiyor. Hülya Hanım tek kelime etmiyor.'],
      [N, 'Aynı kahverengi gözlü üç kişi, üçü de sessiz. Selim kahveleri tutmaya devam ediyor. Biri bir şeyi tutmalı.'],
      [N, 'Hülya Hanım kahveyi kibarca geri veriyor: “Teşekkür ederim evladım.” Arkasını dönüp bahçeye yürüyor, yavaş ve dimdik.'],
      [N, 'Bekleme salonundaki piyanonun kapağı hâlâ kilitli, üstünde hâlâ saksı. Ece bir hafta önce ona bakmıştı, şimdi bakmıyor. Gözleri annesinin sırtında.'],
      [N, 'Ece, Kaan, Selim, olduğu yerde. Hülya Hanım bankın yanında ayakta, sırtı size dönük. Birinin gitmesi lazım.'],
      [N, 'Kim gidecek? Ece mi kalacak, sen mi gideceksin, Kaan mı?']],
      ipucu: 'Bir annenin arkasından gitmek onu yalnız bırakmamaktır, ama onun yalnızlığını da bozar. Ece’nin yanında kalmak onun yeni bir başlangıcını tutar. Kaan’ı göndermek ise bir kapıyı ona açar.',
      choices: [
        { t: 'Hülya Hanım’ın arkasından git.', to: 'h4', set: 'hulya_takip' },
        { t: 'Ece’nin yanında kal. “Söyledin. Bitti.”', to: 'h4', set: 'ece_kal', guven: { ece: +1 } },
        { t: 'Kaan’a dön: “Annenin yanına sen git.”', to: 'h4', set: 'kaan_git', guven: { kaan: +1 } }] },

    h4: { set: 'hastane', mood: G, on: ['hulya'], lines: [
      [N, 'Hastanenin kapısı açılıp kapanıyor. Her açılışta içeri aralık soğuğu doluyor.'],
      [N, 'Hastane bahçesi. Aralık soğuğu. Bankların çoğu boş. Bir ağaçta son sarı yapraklar rüzgâra direniyor.'],
      [N, 'Hülya Hanım’ın yanına gidiyorsun. İkiniz de konuşmuyorsunuz. Sadece çeşmenin sesi.', 'hulya_takip'],
      [N, 'Ece’nin yanında kalıyorsun. Ece basamağa oturuyor. Selim kahveyi uzatıyor, bu sefer içiyor. “Söyledim. Söyledim.” Selim bir yanına, sen öbür yanına oturuyorsunuz.', 'ece_kal'],
      [N, 'Bir süre sonra Hülya Hanım bahçeden elini kaldırıp çağırıyor. Ece’yi değil, seni. Ece sana bakıp “Git” diyor ve sen bahçeye yürüyorsun.', 'ece_kal'],
      [N, 'Kaan annesinin yanına gidip duruyor. Hülya Hanım oğlunun koluna giriyor. Bir süre sonra sana el ediyor.', 'kaan_git'],
      [N, 'Hülya Hanım çantasından o mavi defteri çıkarıyor. Bir yabancıya, sana, uzatmadan önce bir an tutuyor.'],
      [N, 'Hülya Hanım bankın yanında, gözleri kuru. Çantasını açıp mavi kapaklı defteri çıkarıyor. Sayfalar eski, el yazısı, bir öğretmenin yazısı kadar düzgün.'],
      ['hulya', 'Ben öğretmen olacaktım, biliyor musun? Edebiyat. Kazandım da. Bursa’da. Sonra Ece’nin babasıyla evlendim. “Eczacının karısı öğretmenlik mi yapar” dedi annem. Yapmadım. Bu defter benim. Ders planlarım. Hiç girmediğim derslerin.'],
      [N, 'Defterde şiirler, “Bu hafta Yunus Emre” gibi notlar, otuz yıl önceki tarihler. Bu defteri bir gece otobüsünde yanına almış.'],
      ['hulya', 'Ben Ece’ye hiç sormadım, “Sen ne olmak istiyorsun?” diye. Dedesi doktordu. Babası eczacı. “Ece de doktor olur” dedik. O da oldu. Olmaya çalıştı. Benim olmadığım şeyi ona yaptırdım. Bunu bugün öğrendim. Bir hastanenin kapısında.'],
      [N, 'Bir sayfada kendi şiiri ve altında kırmızı kalemle not: “Güzel. Ama korkak. Daha cesur yaz.” Kendi şiirine, kendi öğretmen sesiyle.'],
      [N, 'Defteri kapatıyor. Elleri titremiyor. Hamur yoğururken, röntgen okurken titremeyen Ece’nin elleri gibi. O ellerin nereden geldiğini şimdi görüyorsun.'],
      [N, 'Bir sayfayı açık uzatıyor. İki dize okuyabiliyorsun: “Kapıyı kim çalsa ben açarım / bir tek kendi kapımı açamam.” Sonra geri alıyor.'],
      ['hulya', 'Bir buçuk yıl. Her sabah. Ben de her sabah ona inandım. Neden inandım biliyor musun? Çünkü inanmak istiyordum. Benim doktorum. Siz ev arkadaşısınız. Söyleyin bana. Kızım iyi mi? Gerçekten iyi mi?'],
      [N, 'Ayağıyla bir yaprağı çeşmenin dibine itiyor: “Ece küçükken yaprak toplardı. Kitap aralarında kuruturdu. Anatomi kitabında da vardır, eminim.”'],
      [N, 'Bir annenin bir yabancıya sorabileceği en zor soru: kızım iyi mi? Ece’yi bir buçuk aydır tanıyorsun. İki kez kilitlenen kapı, menemen, şarkı, çatı.'],
      [N, 'Parmakları defterin yıpranmış köşesinde. Otuz yıl, bir çantadan ötekine taşınmış bir defter.'],
      [N, 'Bir çocuk babasının elini tutup acile yürüyor. Hülya Hanım cevabını öğretmen gibi bekliyor. Acele yok. Ama soru geri alınmaz.'],
      ['hulya', 'Söyleyin. Bir öğretmene yalan söylenmez.'],
      [N, 'Kızın iyi mi? Bir buçuk ayda ne gördün?']],
      next: 'g8kanit' },

    h4b: { set: 'hastane', mood: 'bahce', on: ['hulya'], lines: [
      [N, 'Hülya Hanım bankın kenarına iliştiriyor kendini. “Şimdi söyle” diyor. “Gösterdin. Şimdi anlat.”']],
      ipucu: 'Bir anneye kızını anlatmak bir hediyedir. Ona bir kapı göstermek bir yol. Ona bir düşmanı göstermek ise ona bir savaş verir.',
      choices: [
        { t: 'Ece’yi anlat: fırını, Cemal Abi’yi, Arka Oda’yı, titremeyen ellerini.', to: 'h5', set: 'ece_ovgu', guven: { ece: +1 } },
        { t: '“Selim, dekanlıkta bir dosyanın açık olduğunu söyledi. Dönmek isterse.”', to: 'h5', set: 'dekanlik' },
        { t: 'Tolga’yı anlat: ilanı, zarfı, tehditleri. “Size de oyun oynuyor.”', to: 'h5', set: 'tolga_anlat' }] },

    h5: { set: 'sokak', mood: G, on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Sen konuşuyorsun. Hülya Hanım dinliyor. Bir kere bile sözünü kesmiyor.'],
      [N, 'Anlatıyorsun: menemen, avuçtaki yanıklar, “Doktor elleri”, on iki masa önünde bir şarkı. “Gece yoğurduğum her şey sabah ekmek olur.” Hülya Hanım gözlerini kapatıp dinliyor.', 'ece_ovgu'],
      [N, 'Bir süre susuyor: “Şarkıyı kim yazdı?” Ece, diyorsun. Öğretmen gibi bakıyor: “Hece ölçüsü var mı?” Bilmiyorsun. Hülya Hanım ilk kez gülüyor.', 'ece_ovgu'],
      [N, 'Hülya Hanım başını sallıyor: “Açık bir dosya. Bir kapı. Ama o kapıyı ben göstermeyeceğim artık. Kendisi bulursa bulsun.”', 'dekanlik'],
      [N, 'Yüzü değişiyor. Defteri kapatan öğretmen gidiyor, eczacının karısı geliyor: “Beni gece aradı. Kefil diye, çocuğumla. Ben o adama bir şey göstereceğim.”', 'tolga_anlat'],
      [N, 'Öğlen Hülya Hanım fırını görmek istiyor. Ece: “Şimdi mi?” Annesi: “Şimdi. Bir buçuk yıldır uyuyorum zaten. Artık uyanayım.”'],
      [N, 'Hülya Hanım her duvar resminin önünde bir saniye duruyor. Gözleri kapalı kadının önünde biraz daha uzun. Başını hafifçe eğip yürüyor.'],
      [N, 'Ece fısıldıyor: “Her gece bu resmin önünden geçiyorum, bir kere durmadım. Annem ilk geçişte durdu.”'],
      [N, 'Gece Fırını’nın kepengi yarı inik. Cemal Abi taburede uyukluyor. Sesleri duyup kepengi kaldırıyor. Ece’yi, Hülya Hanım’ı görüyor. Her şeyi anlıyor.'],
      [N, 'İçerisi kucak gibi sıcak. Hülya Hanım mantosunun düğmelerini açıyor. Kızının dünyasında ilk kez üşümüyor.'],
      [N, 'Cemal Abi elini önlüğüne silip başını eğiyor: “Hanımefendi, kızınız bu fırının en iyi hamurcusu. Benden iyi. Babamdan da iyi.”'],
      [N, 'Hülya Hanım bahçede gösterdiğin şeyi aklından çıkaramıyor. Cemal Abi’nin unlu ellerine bakıyor, kızının ellerine bakar gibi.', 'g8_hulya_gordu'],
      [N, 'Hülya Hanım fırının içine dikkatle bakıyor. Bahçede ikna olmamıştı. Burada, unun içinde, bir şey arıyor.', 'g8_hulya_gormedi'],
      [N, 'Hülya Hanım içeri bakıyor: un çuvalları, tahta tezgâh, taş fırın. Bir çivide asılı bir bone. Kızının bonesi.'],
      [N, 'Cemal Abi bir somunu bölüp uzatıyor: “Ekmek reddedilmez. Bu fırının kuralı.” Hülya Hanım alıp buharını kokluyor.'],
      [N, 'Ece bir adım geride, annesinin bu gizli yere girmesini izliyor. Bir sırrın içine biri girince sır neye dönüşür? Ece’nin yüzünde cevap yok. Ama korku da yok.'],
      [N, 'Kaan cebinden bozukluk çıkarıp tezgâha bırakıyor: “Cemal abi, ekmek borcu.” Cemal Abi almıyor, hepsini Kaan’ın cebine geri koyuyor.'],
      [N, 'Hülya Hanım ortası çukurlaşmış tezgâha dokunuyor. Kızının ellerinin bir buçuk yıl dokunduğu yer. Elini kaldırmıyor.'],
      [N, 'Radyoda eski bir şarkı. Hülya Hanım başını kaldırıyor: “Bu şarkı... Biz bunu düğünümüzde...” Bitirmiyor. Cemal Abi sesi açıyor.'],
      [N, 'Ekmeği ısırıyor: “Bunu sen mi yaptın?” Ece başını sallıyor. Hülya Hanım bir lokma daha alıyor. Söylemesine gerek yok.'],
      [N, 'Cemal Abi bir tepsi daha çıkarıyor. “Burası sizin de fırınınız artık, hanımefendi” diyor. “Ne zaman isterseniz.”'],
      [N, 'Cemal Abi kara tahtayı çeviriyor. Tebeşir sana uzanıyor.']],
      next: 'g8sira' },

    h5b: { set: 'sokak', mood: 'bahce', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Hülya Hanım tahtadaki sırayı yüksek sesle okuyor, bir öğretmen gibi. Sonuna bir nokta koyuyor. “Tamam” diyor.', 'g8_ekmek_tam'],
      [N, 'Tahtadaki sıra karışık. Cemal Abi düzeltmiyor. “Hamur affeder” diyor. Hülya Hanım gülüyor, ilk defa.', 'g8_ekmek_yok'],
      [N, 'Fırında, ekmek kokusunun içinde, sıra sende. Ne yapıyorsun?']],
      ipucu: 'Bir annenin önünde hamur yoğurmak bir gösteridir, ama bir itiraf da olabilir. Onları yalnız bırakmak bir aileye bir fırın verir. Cemal Abi’yi konuşturmak ise bir babanın yerini doldurur.',
      choices: [
        { t: '“Ece, annene bir ekmek yoğur. Şimdi. Önünde.”', to: 'h6', set: 'ekmek_yap', guven: { ece: +1 } },
        { t: 'Kaan’ı al, kepengin dışına çık. Onları yalnız bırak.', to: 'h6', set: 'firin_birak', guven: { kaan: +1 } },
        { t: '“Cemal Abi, Ece’nin ilk gecesini anlatır mısınız?”', to: 'h6', set: 'cemal_tanistir' }] },

    // Mini oyun (kanıt): Hülya Hanım’a kızının bir buçuk ayından bir şey göster.
    g8kanit: { set: 'hastane', mood: 'bahce', on: ['hulya'], lines: [
      ['hulya', 'Anlatma. Göster. Kızım bir buçuk ay ne yaptı? Bir şey göster bana. Laf değil.'],
      [N, 'Hülya Hanım çantasını dizine koyuyor, iki elini üstüne. Bekliyor.']],
      ipucu: 'Bir anne kızının ne kadar yorulduğunu değil, kimi koruduğunu görmek ister. Kaan’ın borç listesini hatırla.',
      oyun: { tur: 'kanit', kim: 'hulya', soru: 'Hülya Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'liste', ad: 'Kaan’ın borç listesi', t: 'Berenin içinden çıkan: “Cemal abi: ekmek. Saniye teyze: kazak. Reçel: ödenecek.”', sonuc: 'dogru', tepki: 'Hülya Hanım listeyi iki kere okuyor. “Reçel” diyor. “Kırk gün. Kardeşini kırk gün beslemiş.” Kâğıdı katlayıp çantasına koyuyor.' },
        { id: 'kavanoz', delil: 'kavanoz', sonuc: 'dogru', tepki: 'Hülya Hanım kavanozun fotoğrafına bakıyor. “Gece dörtte yıkamış” diyor. “Ben ona bulaşık yıkatamazdım.”' },
        { id: 'ekmek', ad: 'Gece Fırını’nın ekmeği', t: 'Cemal Abi’nin fırınından, sabahın ilk somunu. Ece yoğurdu.', sonuc: 'dogru', tepki: 'Hülya Hanım ekmeği kokluyor. “Bunu o mu yaptı?” Başını sallıyorsun. Bir şey demiyor.' },
        { id: 'onluk', ad: 'Ece’nin beyaz önlüğü', t: 'Selim’den ödünç. Bir günlük.', sonuc: 'yanlis', tepki: 'Hülya Hanım önlüğe bakıp yüzünü çeviriyor. “Bu ödünç” diyor. “Ben ödüncü değil, kızımı soruyorum.”' }] },
      choices: [
        { t: 'Hülya Hanım kızını gördü.', to: 'g8kanit_iyi', sonuc: 'dogru', set: 'g8_hulya_gordu', adim: 'e8_onluk.hulya' },
        { t: 'Hülya Hanım ikna olmadı.', to: 'g8kanit_kotu', set: 'g8_hulya_gormedi' }] },

    g8kanit_iyi: { set: 'hastane', mood: 'bahce', on: ['hulya'], lines: [
      [N, 'Hülya Hanım gözlüğünü çıkarıp mantonun cebine koyuyor. Gözlüksüz bir öğretmen, kimseyi düzeltmeyecek demek.']],
      next: 'h4b' },

    g8kanit_kotu: { set: 'hastane', mood: 'bahce', on: ['hulya'], lines: [
      [N, 'Hülya Hanım çantasını kapatıyor. Fermuarın sesi bahçede bir cümle kadar uzun.']],
      next: 'h4b' },

    // Mini oyun (sıra): Cemal Abi’nin gece ekmeğinin sırası.
    g8sira: { set: 'sokak', mood: 'bahce', on: ['hulya', 'ece'], lines: [
      [N, 'Cemal Abi un çuvalına yaslanıyor. “Kural basit” diyor. “Tuz una değer, maya değmez. Önce kuru, sonra su.”'],
      ['ece', 'Sonra yoğurursun. On dakika. Kolun kopana kadar değil, hamur sus diyene kadar.'],
      ['hulya', 'Sonra?'],
      [N, '“Sonra beklersin” diyor Cemal Abi. “Örtüp. Bir saat. Sonra şekil, çizik. Taş ısınmadan fırına girmez.”']],
      ipucu: 'Önce kuru malzeme, sonra su. Yoğurma beklemeden önce. Çizik şekilden sonra. Fırın en son, taş ısınınca.',
      oyun: { tur: 'sira', soru: 'Gece ekmeğini sırala. Tahtaya sen yaz.', hata: 2,
        kartlar: ['Un ve tuz, maya ayrı köşede', 'Su, yavaş yavaş', 'Yoğur, hamur sus diyene kadar', 'Örtüp beklet, bir saat', 'Şekil ver, çizik at', 'Taş ısınınca fırına'],
        sonucMetni: { dogru: 'Altı satır. Tebeşir tozu parmağında. Cemal Abi başını sallıyor.', yanlis: 'Çizik beklemeden önceye kaçtı. Cemal Abi gözlerini kapatıyor. “Hamur affeder. Ben etmem.”' } },
      choices: [
        { t: 'Ekmeğin sırası tahtada.', to: 'h5b', sonuc: 'dogru', set: 'g8_ekmek_tam', adim: 'e8_onluk.ekmek' },
        { t: 'Sıra karıştı.', to: 'h5b', set: 'g8_ekmek_yok' }] },

    // Mini oyun (sohbet): merdiven kavgasından sonra Saniye Teyze yazıyor.
    g8sohbet: { set: 'apartman', lines: [
      [N, 'Merdiven boşaldı. Kapın kapanmadan telefonun titriyor. Saniye Teyze. Bütün mesajları büyük harfle başlıyor, noktayla bitiyor.']],
      ipucu: 'Saniye Teyze bir şey biliyor ama kimse ona sormuyor. Sorarsan defterini biraz daha açar.',
      oyun: { tur: 'sohbet', kim: 'saniye', soru: 'Saniye Teyze yazıyor.', akis: [
        ['saniye', 'Evladım. Defteri yazdım. Bugün de yazdım.'],
        ['saniye', 'Tolga Bey. Merdiven. Kırmızı ipli anahtar elinde. Saat yazdım.'],
        { secenek: [
          { t: 'Teyze, o defter altın değerinde. Saklayın.', y: 1, cevap: [['saniye', 'Saklıyorum. Yastığın altında. Kırk yıldır orada.']] },
          { t: 'Teyze, artık yazmayın, başınız derde girer.', y: -1, cevap: [['saniye', 'Yazmazsam unuturum. Unutursam ben de bir şey olurum.']] },
          { t: 'Saat kaçtı?', y: 0, cevap: [['saniye', 'Yazdım ama gözlüğüm mutfakta. Yarın söylerim.']] }] },
        ['saniye', 'Hülya Hanım iyi kadın. Köftesinden bir tane getirdi. Haşlamış, kızartmamış. Sağlıklı.'],
        { secenek: [
          { t: 'Yarın size çay getiririm. Defteri birlikte okuruz.', y: 1, cevap: [['saniye', 'Getir. Ama defteri ben okurum. Sen dinlersin.']] },
          { t: 'İyi geceler teyze.', y: 0, cevap: [['saniye', 'İyi geceler. Kapını kilitle. İki tur.']] }] }],
      sonucMetni: { iyi: 'Saniye Teyze bir gül gönderiyor. Emoji değil, bir yağlı boya tablonun fotoğrafı. Kendisi yapmış.', orta: 'Saniye Teyze “Peki.” yazıyor. Noktayla.', kotu: 'Saniye Teyze çevrimdışı. Ama ışığı yanık.' } },
      choices: [
        { t: 'Saniye Teyze’yi dinledin.', to: 'g8sohbet_iyi', sonuc: 'iyi', set: 'g8_saniye_yakin', adim: 'e8_onluk.saniye' },
        { t: 'Saniye Teyze’yle yarım kaldı.', to: 'g8sohbet_kotu', set: 'g8_saniye_uzak' }] },

    g8sohbet_iyi: { set: 'apartman', lines: [
      [N, 'Kapını iki tur kilitliyorsun. Merdivenden aşağıda bir kapının da iki tur döndüğünü duyuyorsun.']],
      next: 'h8' },

    g8sohbet_kotu: { set: 'apartman', lines: [
      [N, 'Kapını kapatıyorsun. Bir tur. Aşağıda bir kapı aralık kalıyor, ışığı merdivene düşüyor.']],
      next: 'h8' },

    h6: { set: 'apartman', mood: G, on: ['hulya', 'ece', 'tolga'], lines: [
      [N, 'Kaan dışarıda, kasaların üstünde bekliyor. Ayağıyla bir ritim tutuyor. Kırk İki Basamak, tabii ki.'],
      [N, 'Ne seçtiysen, fırın o an bir kalp gibi atıyor.'],
      [N, 'Ece bonesini çividen alıp takıyor. Un, su, maya. Ellerini hamura gömüyor. Hülya Hanım kızının titremeyen ellerini izliyor.', 'ekmek_yap'],
      [N, 'İkisi de konuşmuyor. Sadece hamurun kalp gibi ritmi. Bir ara Hülya Hanım da elini hamura koyuyor. Ece durmuyor. Annesinin eli hamurda kalıyor.', 'ekmek_yap'],
      [N, 'Kaan’la kepenk önündeki kasalara oturuyorsunuz. İçeriden bir Ece gülüşü, bir Hülya Hanım yükselişi. Kaan: “Bu iyi. Bağırıyorlarsa iyi.”', 'firin_birak'],
      [N, 'Cemal Abi o geceyi anlatıyor: kapıda sırılsıklam bir kız, “İş var mı?” ve elleri. “Doktor elleri” demiş, kız ağlamış.', 'cemal_tanistir'],
      [N, 'Alçak sesle: “O gece bu kızın burada bir babası olmalıydı. Ben oldum. Bir gece, sonra her gece.” Hülya Hanım teşekkür eder gibi başını eğiyor.', 'cemal_tanistir'],
      [N, 'Çıkarken Hülya Hanım’ın kucağında sıcak bir somun. Bebek gibi, iki koluyla göğsüne bastırıyor.'],
      [N, 'Kaan kepenk inerken Cemal Abi’ye el sallıyor. Cemal Abi bir somun daha fırlatıyor. Kaan havada yakalıyor. Takım olmuşlar.'],
      [N, 'Cemal Abi el sallıyor. Hülya Hanım bir şey söylüyor, Cemal Abi gülüyor. Kepenk iniyor. Bu gece Ece işe gelecek.'],
      [N, 'Öğleden sonra dört. Apartman kapısı aralık. Merdivende o koku: nane sakızı ve biber. Hülya Hanım burnunu kırıştırıyor.'],
      [N, 'Hülya Hanım basamakları saymaya başlıyor, Kaan da onunla. Bütün anneler bu merdiveni sayıyor.'],
      [N, 'İkinci kat sahanlığında Tolga. Lacivert takım, makosenler, gümüş yüzük, elinde deri dosya. Sizi görünce sırıtıyor. Geniş, fazla geniş.'],
      ['tolga', 'Hülya Hanım! Ne güzel. Dün telefonda konuşmuştuk. Size zahmet olmasın diye ben geldim. Kâğıtlar hazır. Bir imza. Kefaletten kurtulursunuz. Bu evin dertleri sizin derdiniz olmaz artık.'],
      [N, 'Ece annesinin önüne geçmek istiyor. Annesi kolundan tutup yerinde tutuyor.'],
      [N, 'Tolga dosyayı açıyor: “Kefaletin sona erdirilmesi ve tahliye taahhüdü.” Biri Hülya Hanım, biri Ece için iki imza yeri.'],
      ['tolga', 'Doktor hanımın da imzası lazım. Ama bunu hallederiz. Annesi ikna eder. Değil mi? Anneler her şeyi halleder. Benim annem de hallederdi.'],
      [N, 'Kombi bakımı günü bu ayakkabıların izini fotoğraflamıştın. Tolga basamakta duruyor, topuğu sana dönük ve çentik orada, aynı çentik.', 'iz_foto'],
      [N, 'Gece yarısı arabadan fotoğraf çeken adamı sen de çekmiştin. Plakasıyla, yüzüğüyle. Aynı yüzük şimdi dosyanın kenarında.', 'tolga_foto'],
      [N, 'İlanın ekran görüntüleri telefonunda, Leyla’da, Ege’de ve kendi e-postanda, tarih ve saatleriyle duruyor: böreğin tepsisi ve zarf. Tolga silmişti, sen kaydetmiştin.', 'ilan_kaydet'],
      [N, 'Kaan önce ayakkabılara, sonra yüzüğe bakıyor. Bir adım geri gidip ablasının arkasına geçiyor. Tanıdı. Ece bunu hissediyor.'],
      [N, 'Hülya Hanım gözlüğünü takıp kâğıdı virgül virgül okuyor. Tolga altın renkli ağır bir kalem uzatıyor.'],
      ['tolga', 'Hülya Hanım, imza yeri burası. İki dakikanızı alır. Sonra herkes rahat eder.'],
      [N, 'Bütün merdiven susuyor. Herkes sana bakıyor. Bir şey yapacaksan şimdi.']],
      ipucu: 'Bir anneye “imzalamayın” demek ona güvenmektir. Bir delili Tolga’nın yüzüne göstermek kozunu erken açmaktır. Bir avukatı hoparlöre almak ise bu merdivene bir hukuk getirir.',
      choices: [
        { t: '“Hülya Hanım, imzalamayın. Bu kâğıt yasal değil.”', to: 'h7', set: 'imzalama', adim: 'e8_yan.merdiven' },
        { t: 'Telefonu çıkar, ilanın ekran görüntüsünü Tolga’ya göster.', to: 'h7', set: 'ilan_goster', adim: 'e8_yan.merdiven' },
        { t: 'Leyla’yı ara, hoparlöre al: “Avukatımız dinliyor.”', to: 'h7', set: 'leyla_ara', adim: 'e8_yan.merdiven' }] },

    h7: { set: 'apartman', mood: 'gergin', on: ['hulya', 'tolga', 'saniye'], lines: [
      [N, 'Bir saniye. Merdivende bir saniye bir saat gibi geçiyor.'],
      [N, 'Hülya Hanım kalemi almıyor. Gözlüğünü çantasına koyuyor: “İmzalamıyorum. Ben edebiyat okudum. Bu kâğıt kötü yazılmış. Bir de yalan söylüyor.”', 'imzalama'],
      [N, 'Telefonu Tolga’ya uzatıyorsun: ilan, börek, zarf. Tolga’nın gülümsemesi bir an donuyor: “Portföy çalışması. Hayal etmek suç değil.”', 'ilan_goster'],
      [N, 'Hülya Hanım ekrana eğiliyor: “Bu ne?” Kira zarfı, diyorsun. Salı kayboldu. Hülya Hanım Tolga’ya kopya çeken öğrenciye bakar gibi bakıyor.', 'ilan_goster'],
      [N, 'Leyla hoparlörden: “Tolga Bey, merhaba. Av. Leyla Aksoy. Kefil kiracı adına tahliye taahhüdü imzalayamaz. Bu kâğıdın hukuki karşılığı yok.”', 'leyla_ara'],
      [N, 'Tolga kızarıyor: “Hanımefendi, bu dostane bir teklif.” Leyla: “Dostane teklifleri arabulucu masasında konuşuruz. 12 Aralık, saat on.” Telefon kapanıyor.', 'leyla_ara'],
      [N, 'Yukarıda Umut’un kapısı aralanıyor. Elinde kayıt ışığı kırmızı yanan bir telefon. Bir şey demiyor. Tolga o kırmızı ışığı görüyor.'],
      ['tolga', 'Kayıt mı yapıyorsunuz? Ne güzel. Herkes her şeyi kaydediyor bu binada.'],
      [N, 'Tolga dosyayı sertçe kapatıyor ve bir an kimseye bakmıyor. Sonra sesini yumuşatıp eski tonuna dönüyor. Ama gözleri dönmüyor.'],
      ['tolga', 'Peki. Arabulucuda görüşürüz. Bu arada bir bilgi: çocuk polisine bir bildirim yaptım dün. Kayıp bir çocuk, bu adreste. Vatandaşlık görevi. Biri gelir yakında. Sorar. Bakarsınız.'],
      [N, 'Çocuk polisi. Leyla demişti: “Bu dosyayı siz kapatırsınız.” Kapatmak için bir anne lazımdı. İşte anne merdivende.'],
      [N, 'Kaan bembeyaz. Ece öne çıkıyor ama Hülya Hanım daha hızlı. Bir basamak çıkıp Tolga’nın karşısına geçiyor. Bir basamak aşağıda ama daha uzun görünüyor.'],
      ['hulya', 'Çocuk polisi gelsin. Ben annesiyim. Buradayım. Çocuğum benimle. Kayıp değil artık. Bunu ben söylerim. Size bir şey söyleyeyim mi? Bir daha beni gece arama. Bir daha kızımın kapısının koluna dokunma.'],
      [N, 'Bu ses merdiven boşluğunda yankılanıyor. Bir sınıfı susturmak için yapılmış, otuz yıl kullanılmamış, hiç paslanmamış bir ses. Bütün apartman dinliyor.'],
      [N, 'Kapı kolunu Hülya Hanım nereden biliyor? Kaan fırının önünde ya da hastane bahçesinde anlatmış olmalı. Tolga’nın dosyayı tutan elleri bembeyaz kesiliyor.'],
      [N, 'İkinci katın kapısı açılıyor. Gözlüğü burnunda, defteri elinde, Paşa ayaklarının dibinde Saniye Teyze. Kalemini topuzundan çekiyor. Mahkeme kurulmuştur.'],
      [N, 'Saniye Teyze bir gün hâkimin karşısında okuyacağını söylemişti. Hâkim yok. Ama Tolga var ve defter açık.', 'saniye_tanik'],
      ['saniye', 'Ben okuyayım mı, {kh}? Yoksa sen mi bir şey diyeceksin?'],
      [N, 'Tolga Saniye Teyze’yi görünce bir şey hatırlıyor: bir cam, bir top, çocukluğu. Bir basamak iniyor, sonra bir daha. Ama gitmiyor.'],
      [N, 'Saniye Teyze defteri açıyor. Bütün merdiven bekliyor. Sen ne yapacaksın?']],
      ipucu: 'Bir defteri okumak bir apartmanın hafızasını konuşturur. Bir kapıyı göstermek bir sınır çizer. Nevzat Bey’i çağırmak ise bir yeğene amcasının yüzünü gösterir.',
      choices: [
        { t: '“Saniye Teyze, defterinizi okur musunuz? Yüksek sesle.”', to: 'g8sohbet', set: 'saniye_oku', toast: 'Saniye Teyze gözlüğünü burnunun ucuna itti.' },
        { t: 'Aşağı, apartman kapısını göster: “Çıkış orada, Tolga Bey.”', to: 'g8sohbet', set: 'kapi_goster' },
        { t: 'Nevzat Bey’i ara: “Yeğeniniz merdivende. Gelir misiniz?”', to: 'g8sohbet', set: 'nevzat_cagir', guven: { nevzat: +1 } }] },

    h8: { set: 'ev', mood: 'gece', on: ['hulya', 'ece', 'kaan'], lines: [
      [N, 'Ne yaptıysan yaptın. Tolga’nın yüzündeki sırıtış ilk kez gidiyor.'],
      [N, 'Saniye Teyze ölçü okur gibi yüksek sesle okuyor: “Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. Aşağı. Hızlı. Kapıyı açık bıraktı.” Sonra önceki salı, önceki perşembe.', 'saniye_oku'],
      [N, 'Tolga ağzını açıyor, Saniye Teyze sayfayı çeviriyor: “Üç gece. Karşıda siyah araba. Plaka...” Plakayı okuyor. Tolga basamakları hızla iniyor, kapıyı yine açık bırakıyor.', 'saniye_oku'],
      [N, 'Aşağıyı gösteriyorsun. Tolga dördünüze bakıyor. Tık tık iniyor. Kapı bu sefer kapanıyor.', 'kapi_goster'],
      [N, 'Nevzat Bey’i arıyorsun: “Merdivende mi? Tolga mı? Ver ona.” Nevzat Bey’in sesi merdiven boşluğunda yankılanıyor: “Anahtarı getir. Bugün. Kırmızı ipliyi.”', 'nevzat_cagir'],
      [N, 'Tolga telefonu tek kelime etmeden geri veriyor. Yüzünde bir an, sadece bir an, amcasından korkan bir çocuk beliriyor. Sonra kapı kapanıyor.', 'nevzat_cagir'],
      [N, 'Merdiven susuyor. Saniye Teyze Hülya Hanım’a bakıyor: “Siz annesiniz.” Hülya Hanım: “Siz terzisiniz.” Bu binada bu bir parola.'],
      [N, 'Akşam masada içli köfte, Cemal Abi’nin ekmeği, annenin son kavanozu. Hülya Hanım başta, Ece, Kaan, sen. Bir de davetsiz gelip davetli gibi oturan Saniye Teyze.'],
      [N, 'Sadece yemek konuşuluyor. Saniye Teyze: “Paşa on dört yaşında.” Hülya Hanım: “Bizim de kedimiz vardı.” Kaan: “Yoktu.” Hülya Hanım: “Gizli vardı. Balkonda.” Herkes gülüyor.'],
      [N, 'Hülya Hanım telefonla birini arıyor: “Benim. Buradayım, ikisi de. İyiler.” Dinliyor. “Hayır, dönmüyorlar. Ben bir hafta kalıyorum.”'],
      [N, 'Saniye Teyze köfteyi tadıyor: “Bursa. Antep değil. Biraz daha yumuşak.” Bir terzi, bir öğretmenin köftesinin dikişlerini tanıyor.'],
      [N, 'Telefonu kapatıp Kaan’a bakıyor: “Baban. Kızgın. Ama ağladı. Otuz yılda ilk kez.” Kaan çatalını bırakıyor. Ece masanın altında elini tutuyor.'],
      [N, 'Ece’ye dönüyor: “Bir hafta kalacağım. Kefil benim. O adamın karşısına ben de çıkacağım.” Ece annesinin elini tutuyor. Saniye Teyze bunu deftere yazmamak için büyük irade gösteriyor.'],
      [N, 'Mülakat cuma, otobüs yarın sabah dokuzda. Bilet çantanda. Bu sofrada bir aile birleşirken sen bir otobüs koltuğunu düşünüyorsun.', 'izmir_evet'],
      [N, 'Annene burada bir hayatın olduğunu söylemiştin. Sofraya bakıyorsun: köfte, ekmek, terzi, abla, kardeş. Hayat bu. Fotoğrafını annene atıyorsun. Annen kalp yolluyor.', 'izmir_hayir'],
      [N, 'Bulaşık bitince Hülya Hanım ellerini kurulayıp Ece’nin saçını düzeltiyor. Ece bir şey demiyor. Bir buçuk yıldır biri saçını düzeltmemişti.'],
      [N, 'Hülya Hanım bulaşıkları kimseye bırakmıyor. Sadece Ece kurulayabilir. Yan yana dururken bir ninni mırıldanıyor, Ece bir yerinde katılıyor.'],
      [N, 'Gece on birde Kaan cebinden eski, paslı bir anahtar çıkarıyor. Ece yeni kilidi takınca anahtar Kaan’da kalmış. Sana uzatıyor.'],
      [N, 'Bir ay boyunca bu onun evinin anahtarıydı. Şimdi annesi aşağıda ve anahtarı bırakıyor.'],
      ['kaan', 'Ben bu gece annemin yanında uyuyacağım. Kanepede. Çatı boş. Bir gece de sen kullan. Oradan bütün Kadıköy görünüyor. Yalnız çıkma ama. Yalnız çıkınca insan üşüyor. Ben bilirim.'],
      [N, 'Kapıda: “Pencerede buğuya bir kelime yazmıştım. Silme. Ya da sil. Artık doğru değil. Ben evdeyim.” Salona, annesinin yanına gidiyor.'],
      [N, 'Anahtar avucunda soğuk. Çatıdan bütün Kadıköy görünüyor. Bir duvarın öbür yanında Umut, bir telefonun ucunda Ege, ya da sadece sen ve şehir.'],
      [N, 'Kime haber vereceksin? Duvarın öbür yanına mı, bir telefonun ucuna mı, yoksa bu gece yalnız mı çıkacaksın?']],
      ipucu: 'Bir çatıya kimi çağırdığın, gecenin kimin hatırasında kalacağını belirler. Yalnız çıkmak da bir cevaptır, kendine.',
      choices: [
        { t: 'Duvara dört kez vur. Umut’u çatıya çağır.', to: 'h9', set: 'cati_umut', guven: { umut: +1 }, adim: 'e8_yan.cati' },
        { t: 'Ege’ye yaz: “Bir çatı var. Şehir var. Gelir misin?”', to: 'h9', set: 'cati_ege', guven: { ege: +1 }, adim: 'e8_yan.cati' },
        { t: 'Yalnız çık. Bir battaniye al.', to: 'h9', set: 'cati_yalniz', adim: 'e8_yan.cati' }] },

    h9: { set: 'apartman', mood: 'gece', son: true, on: ['umut?cati_umut', 'ege?cati_ege'], lines: [
      [N, 'Dört tık. Bir dakika sonra Umut iki battaniye ve termosla kapıda: “Dört tık ‘buradayım’ demekti. Sen ‘gel’ diye kullandın. Kelimeyi değiştirdin.” Gülerek çıkıyorsunuz.', 'cati_umut'],
      [N, 'Çatıda Kaan’ın şiltesi, lambası, kirişte son şarkısı. Umut pencereyi açıyor: ışıklar, çatılar, deniz. “Bunu kaydetmeyeceğim. Bir kere dinleyeceğim.”', 'cati_umut'],
      [N, 'Umut kirişteki kıtayı okuyor: “Basmadan geçtim, kimse uyanmasın diye.” Gülümsüyor: “Bu çocuk benden iyi ses teknisyeni olur. Neyin susacağını biliyor.”', 'cati_umut'],
      [N, 'Omuz omuza, battaniye ikinizin üstünde. Uzakta vapur. Umut “Re bemol” diye fısıldıyor, yüzü çok yakın. Aranızda artık bir karış değil, bir nefes var.', 'cati_umut'],
      [N, 'Yirmi dakika sonra Ege nefes nefese kapıda: “Kurbağalıdere’den buraya rekor.” Elinde defter ve gofret. Çatıya çıkıyorsunuz.', 'cati_ege'],
      [N, 'Ege pencereyi açıp susuyor. Sonra çatıları çizmeye başlıyor. Bir süre sonra fark ediyorsun: çizdiği çatılar değil. Sensin.', 'cati_ege'],
      [N, 'Ege: “Eskişehir’de çatılar düzdür. Burada hepsi eğri, her biri başka yöne bakıyor. Ama hepsi aynı gökyüzünün altında.”', 'cati_ege'],
      [N, 'Defteri uzatıyor. Altında: “Bu projenin asıl haritası.” Gofreti bölüyor, eli bir an elinin üstünde kalıyor. Kırıntılar battaniyeye dökülüyor. Kimse silkelemiyor.', 'cati_ege'],
      [N, 'Yalnızsın, battaniye omzunda. Kaan haklıydı, üşüyorsun. Ama aşağıda sardunyalı balkonun, yanında mikrofon standı, uzakta sönmüş bir kafe tabelası.', 'cati_yalniz'],
      [N, 'Şehrin sesleri yukarı çıkıyor: motor, köpek, uzak vapur. Umut olsa notasını, Ege olsa resmini söylerdi. Sen sadece dinliyorsun.', 'cati_yalniz'],
      [N, 'Kirişte Kaan’ın son şarkısı duruyor ve altına kurşun kalemle bir satır ekliyorsun. Ne yazdığını kimse bilmeyecek. Belki sabah sen bile hatırlamayacaksın.', 'cati_yalniz'],
      [N, 'Mutfaktan Hülya Hanım’ın ninnisi, Ece’nin sesi, Kaan’ın ağızla ritmi. Gece yarısı bir mutfakta bir aile. Çatının tahtaları sesi yukarı taşıyor.'],
      [N, 'Tam o sırada cebin titriyor. Gece yarısı. Bu saatte gelen telefon hiçbir zaman iyi haber değildir.'],
      [N, 'Gece yarısını yirmi geçe telefon çalıyor. Kozyatağı kodlu bilinmeyen bir numara. Ağlamaklı, hızlı bir kadın sesi.'],
      [N, '“Merhaba, ben Nevzat Ersoy’un kızı Şule. Babamın telefonunda sizin numaranız ‘Sardunya’ diye kayıtlı. Babam akşam Tolga’yla telefonda kavga etmiş. Bağırmış. Sonra göğsü sıkışmış.”'],
      [N, '“Şimdi hastanede. Yoğun bakımda değil, gözlemde. Ama sizi sordu. ‘Sardunyaları kim suluyor’ dedi. Bir de ‘Kırmızı ip’ dedi. ‘Tolga getirmedi.’ Siz biliyor musunuz bu ne demek?”'],
      [N, 'Şule ekliyor: “Babam sizi çok seviyor. Her pazar telefonda anlatıyor. ‘Sabah suluyor’ diyor. Annemi anlatır gibi.” Sesi bir an kırılıyor.'],
      [N, 'Ekranda bir isim kalıyor: Sardunya. Senin adın onun telefonunda bir sabah kahvesinin adı olmuş.'],
      [N, 'Battaniyeyi omzundan indiriyorsun ve gece birden soğuyor. Şehrin ışıkları uzakta titriyor.'],
      [N, 'Kırmızı ip. Boş halka. Tolga getirmedi. Arabuluculuğa dört gün var. Ev sahibi hastanede. Vekâletname hâlâ Tolga’da.'],
      [N, 'Pencerenin camında, buğunun içinde silinmeye yüz tutmuş o kelime duruyor: “Eve.” Parmağını camda gezdiriyorsun ve kelime siliniyor. Yerine hiçbir şey yazmıyorsun.'],
      [N, 'Telefonu kapatıyorsun. Çatının penceresinden Kozyatağı görünmüyor. Ama şehrin öbür ucunda bir hastane odasında bir adam, telefonunda bir kiracısını “Sardunya” diye kaydetmiş.'],
      [N, 'Aşağı bakıyorsun. Sokak boş, karşıda siyah araba yok. Ama bakkalın önünde, lambanın altında biri duruyor, elinde telefon ışığı. Tık tık. Sonra yürüyüp gidiyor.'],
      [N, 'Kim olduğunu göremedin. Ama tık tık sesini artık herkes tanıyor bu binada.'],
      [N, 'Dört gün. Bir hastane. Bir kırmızı ip. Bu hikâye artık bir masaya gidiyor.'],
      [N, 'Telefonunda Saniye Teyze’nin son mesajı: “Defteri kapattım. Yarın yine açarım. İyi geceler evladım.” Noktalama işaretleri kusursuz.', 'g8_saniye_yakin'],
      [N, 'Saniye Teyze’nin mesajlarına cevap vermedin. Aşağıda onun ışığı hâlâ yanıyor. Defter açık, kalem elinde.', 'g8_saniye_uzak'],
      [N, 'Aşağıdan bir pencerenin ışığı sönüyor. Hülya Hanım’ın odası. Mavi kapaklı defter masada, bir satırı yeni.', 'e8_onluk'],
      [N, 'Battaniyeyi katlıyorsun. Aşağıda bir aile uyuyor. Ama senin bu gece uyuman zor, abi. Çok zor.']],
      gelecek: 'Ertesi sabah hastanede Nevzat Bey gözlerini açıyor ve ilk kez “Melahat” demiyor. Senin adını söylüyor. Sonra yatağının yanındaki dolabı gösteriyor: içinde Tolga’ya verdiği vekâletnamenin bir kopyası ve altında, kendi el yazısıyla, bir not.' }
  }
};
