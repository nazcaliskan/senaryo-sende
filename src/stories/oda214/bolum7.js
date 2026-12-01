import { N } from '../_ortak.js';

// Oda 214 · Bölüm 7: "İlk Vapur"
// Sabah altıda Kadıköy iskelesi. Ekin. İlk vapurda Ekin anlatır: annesinin hastalığı, babasının işi, kaydı dondurma, fırın,
// burs parası, ve ters köşe: gittiği gecenin ikinci gecesi fırından danışmayı aramış; Nurten Abla onu Kuzguncuk'taki kız
// kardeşi Saniye Hanım'ın evine yerleştirmiş. Güvertede "Babama" zarfı ve "Sen kimi seçtin?". Dönüşte iskelede Haydar Bey.
// Öğlen çarşıda Nurten Abla'yla telefon. Gece 03:17'de Fısıltı Kutusu gazete kupürüyle Ekin'i ve babasını yazar; 04:30'da
// pansiyondan arama: Haydar Bey hastaneye kaldırıldı.
//
// Mekânlar: iskele (Kadıköy iskelesi, şafak), vapur (vapurun salonu), vapur_guverte (açık güverte), sokak (Kadıköy çarşısı).
// Önceki bölümlerden okunan bayraklar: zarf_aldi, zarf_haydar, zarf_birlikte, babama_sakla, haydar_yurudu, atki_verdi, birak,
//   durdurdu, gece_yaninda, defter_foto, defter_kapali, defter_sarp, gulay_sor, gulay_ekin, vakif_geciktir, vakif_dogru, moda_girdi,
//   moda_foto, dans_sarp, dans_ilgaz, bar_baris, sarp_teselli, sarp_not, baris_durak, baris_foto, foto_incele, rapor_etme,
//   nurten_gecmis, denetim_sure, kat_pasta, dilim_sakla.
// Bu bölümün bayrakları:
//   yalniz_geldi / ilgaz_haber / haydar_haber      iskeleye nasıl gelindi
//   ekin_sarildi / ekin_kizdi / ekin_profesor      ilk karşılaşma
//   ekin_ihbar / ekin_borc / ekin_baba             vapurda ilk soru
//   zarf_geri / zarf_tut / baba_bugun              güvertede "Babama" zarfı
//   ekin_sarp / ekin_ilgaz / ekin_kimse            "Sen kimi seçtin?"
//   ittin / birlikte_yurudu / kacirdin             dönüşte iskelede Haydar Bey
//   haydar_gordum / haydar_soyleme / babama_verdi  Ekin gittikten sonra Haydar Bey'e
//   nurten_tesekkur / nurten_kizgin / nurten_sir   Nurten Abla'nın sırrı
//   kamera_kapat / kamera_yuzles / kamera_bos      vapurda Ekin'i çekmeye çalışan öğrenci
//   sarp_yanak / sarp_plak / sarp_sonra            çarşıda Sarp (babasıyla toplantıya gidiyor)

export const cast = {};

export const bolum7 = {
  start: 'g00',
  nodes: {
    g00: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 7 · İlk Vapur', on: [], next: 'g0', lines: [
      [N, 'Saat 04:50. Yurdun önündeki sokak. Sokak lambalarının yarısı sönük. Bir çöp konteynerinin yanında iki kedi, bir poşeti paylaşamıyor. Telefonunda bir taksi uygulaması dönüyor, dönüyor. Bu saatte kimse kimseyi almak istemiyor.'],
      [N, 'Yangın merdiveninin kapısından çıkarken bu sefer arkana baktın. Danışmanın camında ışık yanıyordu. Camın arkasında bir silüet, bir topuz, bir kalem. Nurten Abla. Başını kaldırmadı. Ama kalemi bir an durdu. Bulmacanın üstünde.'],
      [N, 'Sonunda bir taksi. Sarı, eski, arka koltuğu yamalı. Şoför altmışlarında, radyosu açık. Doksan sekiz nokta dört değil; bir türkü kanalı. Adresi söylüyorsun. “Kadıköy iskelesi.” Şoför dikiz aynasından bakıyor. “İlk vapur mu?” Başını sallıyorsun.'],
      [N, 'Şoför bir süre sessiz sürüyor. Sonra, köprüye çıkarken, kendi kendine konuşur gibi: “Ben de gençken her sabah ilk vapura binerdim. Karşıda bir kız vardı. Bir yıl her sabah. Bir kere bile konuşmadım. Sonra evlendi. Ben de evlendim. Başkasıyla. İkimiz de.”'],
      [N, 'Köprünün üstünde şehir. Işıklar, ışıklar, ışıklar. Boğaz’ın siyahı. Bir tanker, çok yavaş, kuzeye. Şoför türkünün sesini açıyor, bir dize mırıldanıyor, sonra kısıyor.'],
      [N, 'Cebinde iki zarf. Telefonunda Ekin’in mesajı. Bir hafta, iki zarf, bir defter, bir pasta, bir battaniye. Şimdi bir taksinin arka koltuğunda, gecenin en karanlık saatinde, hepsi bir mesajın ucunda.'],
      [N, 'Şoför Kadıköy’e inerken seni bir kez daha aynadan süzüyor. “Kimi bekliyorsan” diyor, “bu sefer konuş. Vapur her sabah kalkar ama insan her sabah aynı kalmaz.” Taksimetre bir rakam gösteriyor. Şoför yarısını alıyor. “Öğrencisin” diyor. “Belli.”'],
      [N, 'Taksiden iniyorsun. İskelenin ışıkları. Martıların ilk sesleri. Denizin kokusu, tuz ve mazot. Şoför camı indirip bir şey daha söylüyor ama türkü sesi kelimeleri yutuyor. El sallıyor. Gidiyor.']] },

    g0: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Kadıköy iskelesi. Saat 05:48. Gökyüzü lacivertten griye dönüyor. Deniz siyah ve sakin. İskelenin ışıkları hâlâ yanıyor, suyun üstünde uzun sarı çizgiler.'],
      [N, 'Turnikelerin önünde birkaç kişi. Bir temizlik görevlisi, elinde termos. İki balıkçı, oltaları omuzlarında. Bir kadın, kucağında uyuyan bir çocuk. Bir adam, gazetesini katlamış, bir bankta oturmuş, gözleri kapalı.'],
      [N, 'İlk vapur altıda. Karaköy. Gişenin camında tarifeler. Camın arkasında görevli esniyor.'],
      [N, 'Cebinde iki zarf. “214” ve “Babama.” Yangın merdiveni, taksi, köprü. Gece hiç uyumadın. Gözlerin yanıyor. Ama her şey çok net. Çok uyanık.'],
      [N, 'Telefonunda Ekin’in mesajı. “Yalnız gel.” Gece onu yüz kere okudun. Son görülme gizli. Profil fotoğrafı yok. Bir numara, bir cümle.'],
      [N, 'Ekin’in gittiği gece kapının önüne geçmiştin. Ekin seni kenara çekmişti, hiç güç kullanmadan. “Burada çözülmüyor.” Bu sabah, belki, başka bir yerde çözülüyor.', 'durdurdu'],
      [N, '“Dön ama” demiştin. “Profesör’ü sonsuza kadar sulayamam.” Ekin dönmedi. Ama bir mesaj attı. İlk cümlesi Profesör’dü.', 'birak'],
      [N, 'Ekin’in avucunda bir şey bırakmıştın o gece. Atkını ya da şarj aletini. Bu sabah onu görürsen, avucunda mı olacak?', 'atki_verdi'],
      [N, 'Zarfı fırında, yalnız açmıştın. Ekin bunu biliyor; Remzi Usta söylemiş. Bu sabahki davet o seçimin karşılığı belki.', 'zarf_aldi'],
      [N, 'Zarfı Haydar Bey’in eline vermiştin. Haydar Bey sana geri vermişti. Ekin bunu biliyor mu? Bilmiyorsa bile, bu sabah seni çağırdı.', 'zarf_haydar'],
      [N, 'Telefonunda başka mesajlar da var. Ilgaz, gece ikide: “Barış’ın notunu düşünüyorum. Uyuyamıyorum. Sen de uyumuyorsun, biliyorum.” Sarp, gece üçte: “Ceketin bende. Ne zaman istersen.” Haydar Bey, gece dörtte, sadece bir martı fotoğrafı.'],
      [N, 'Kimseye bir şey yazmadın. Henüz. Saat 05:51. Dokuz dakika. Ekranın üstünde parmağın. Bir mesaj ne kadar sürer? İki saniye. Bir mesaj neyi değiştirir? Her şeyi. Ne yapacaksın?']],
      ipucu: 'Ekin “yalnız gel” dedi. Bu sözü tutmak Ekin’in güvenini kazandırır; bir başkasına haber vermek, bir başkasının güvenini.',
      choices: [
        { t: 'Telefonu cebine koy. Kimseye bir şey yazma. Yalnızsın.', to: 'g1', set: 'yalniz_geldi', guven: { ekin: +1 } },
        { t: 'Ilgaz’a yaz: “Kadıköy iskelesi. Bir şey olursa diye. Gelme.”', to: 'g1', set: 'ilgaz_haber', guven: { ilgaz: +1, ekin: -1 } },
        { t: 'Haydar Bey’e yaz: “Bugün size bir haber getirebilirim. Pansiyonda kalın.”', to: 'g1', set: 'haydar_haber' }] },

    g1: { set: 'iskele', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Ekran kararıyor. İskelenin ışıkları bir bir sönmeye başlıyor; sabah geliyor ve elektrik ona yer açıyor.', 'yalniz_geldi'],
      [N, 'Yazıyorsun. Ilgaz on saniye içinde cevap veriyor: “Tamam. Gelmiyorum. Ama telefonum açık. Hep açık.” Bir mesaj daha: “Dikkat et.” Telefonu cebine koyuyorsun. İçinde bir şey hafifliyor, bir şey ağırlaşıyor.', 'ilgaz_haber'],
      [N, 'Yazıyorsun. Haydar Bey bir dakika sonra cevap veriyor. Tek parmakla yazılmış, harfleri yan yana düşmüş: “Bekliyorum. Hep beklerim.” Bir martı fotoğrafı. Pansiyonun penceresinden.', 'haydar_haber'],
      [N, 'Saat 05:56. Gişenin camının önünde biri duruyor. Bilet almıyor. Sadece duruyor. Sırtı sana dönük.'],
      [N, 'Gri bir kapüşonlu. Kapüşon başında. Kot. Spor ayakkabılar. Ayakkabılardan birinin bağcığı farklı renk. Kahverengi. Haydar Bey’in ayakkabısındaki bağcığın rengi.'],
      [N, 'Sırt çantası. O gece yatağın üstünde yavaş yavaş doldurulan çanta. Şimdi daha boş görünüyor. Ya da sen daha dolu görmeyi bekliyordun.'],
      [N, 'Kalbin göğsünde. Yürüyorsun. Adımların iskelenin tahtalarında yankılanıyor. Gri kapüşon dönmüyor. Ama omuzları kıpırdıyor. Duydu.'],
      [N, 'Üç adım kala dönüyor.'],
      [N, 'Ekin. Daha zayıf. Elmacık kemikleri daha belirgin, gözlerinin altı daha koyu. Saçları kısalmış; biri, belki kendi, makasla kesmiş, düzensiz. Ama gülümsemesi aynı. Hızlı ve şaşırtıcı derecede sıcak. Ve bir saniye sonra, aynı hızla, kayboluyor.'],
      [N, 'Boynunda bir atkı. Senin atkın. Ya da elinde bir şarj aleti, kablosu parmaklarına dolanmış. O gece verdiğin şey. Avucunda. Hâlâ.', 'atki_verdi'],
      [N, 'Elinde bir kâğıt bardak çay. İki tane. Birini sana uzatıyor. Seninkine bir şeker atmış. Bir kere sormuştu, bir daha sormadı.'],
      ['ekin', 'Profesör nasıl?'],
      [N, 'Sesi çatlak. Bir haftadır az konuşmuş birinin sesi. Ya da çok ağlamış. Ya da ikisi.'],
      [N, 'Bardağı tutarken parmakların onunkine değiyor. Soğuk. Ekin’in parmakları soğuk. Bir fırının sıcağından çıkmış biri değil; bir sabahın soğuğunda uzun süre beklemiş biri.'],
      [N, 'Ekin’in ellerinde un izi yok. Bir haftadır hamur yoğurmamış. Ama tırnaklarının dibinde başka bir şey var. Toprak. Saniye Hanım’ın bahçesi belki. Saksılar. Kuzguncuk’un küçük, eğimli bahçeleri.'],
      [N, 'Kapüşonlunun cebinden bir şey sarkıyor. Bir anahtarlık. Üstünde küçük, plastik bir kaktüs. Profesör’ün minyatürü. Ekin fark edip anahtarlığı cebine geri itiyor. Utanır gibi.'],
      [N, 'Gişedeki görevli esnemeyi bırakıp size bakıyor. Sonra kayıtsızca bilet makinesine dönüyor. Bu iskelede her sabah birileri birilerine kavuşuyor. Görevli hepsini görmüş.'],
      [N, 'Vapurun düdüğü. Altıya iki var. Ekin vapura bakıyor, sonra sana. Ne yapacaksın?']],
      ipucu: 'Bir haftadır aradığın kişi karşında. İlk tepkin, Ekin’in bu sabah sana ne kadarını anlatacağını belirleyebilir.',
      choices: [
        { t: 'Çayı bırak. Sarıl.', to: 'g1b', set: 'ekin_sarildi', guven: { ekin: +1 } },
        { t: '“Neredeydin? Baban bir haftadır seni arıyor. Ben bir haftadır seni arıyorum.”', to: 'g1b', set: 'ekin_kizdi', guven: { ekin: -1 } },
        { t: '“Profesör iyi. Ama seni soruyor. Şapkası hep yamuk, düzeltecek biri lazım.”', to: 'g1b', set: 'ekin_profesor', guven: { ekin: +1 }, toast: 'Ekin bir saniyeliğine gerçekten güldü.' }] },

    g1b: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Çay bardağı iskelenin tahtalarına düşüyor, devriliyor. Umurunda değil. Ekin’e sarılıyorsun. Ekin kaskatı. Sonra bir şey çözülüyor; çenesini omzuna dayıyor, nefesini tutuyor, bırakıyor. Uzun. “Biliyorum” diyor, “biliyorum.” Neyi bildiğini söylemiyor.', 'ekin_sarildi'],
      [N, 'Ekin’in yüzü kapanıyor. Bir an. Sonra açılıyor; ama daha yorgun. “Haklısın” diyor. “Bir haftadır. Biliyorum.” Çayından bir yudum alıyor. “Vapura binelim. Kızgınlığını denizde bırak. Deniz tuzlu, kızgınlık tuzlu, kimse fark etmez.”', 'ekin_kizdi'],
      [N, 'Ekin gülüyor. Gerçekten, başını geriye atarak, bir saniye. Sonra eliyle ağzını kapatıyor, sanki gülmek yasakmış gibi. “Şapkasını sen düzeltme” diyor. “O yamuk olmayı seviyor. Profesör o. Ciddiye alınmak istemiyor.”', 'ekin_profesor'],
      [N, 'Vapurun salonu. Ahşap sıralar. Kapının yanındaki sırada bir öğrenci oturuyor; sırt çantası kucağında, kulaklığı takılı. Kampüsün çantası. Fakültenin rozeti çantanın askısında.'],
      [N, 'Ekin onu görmüyor. Sen görüyorsun. Öğrenci bir an başını kaldırıyor, Ekin’e bakıyor. Bakışı bir saniye fazla uzun sürüyor. Sonra telefonuna dönüyor. Bir şey açıyor. Bir şeyi kaydırıyor. Tekrar Ekin’e bakıyor.'],
      [N, 'Fısıltı Kutusu’nun gönderilerinde Ekin’in fotoğrafı yoktu. Ama yorumlarda vardı. Biri kayıt fotoğrafını bulmuş, yüklemişti. Uzun saçlı, gülümseyen Ekin. Bu Ekin’in saçları kısa. Ama gözler aynı.'],
      [N, 'Öğrenci telefonunu kaldırıyor. Yavaşça. Kamerası açık. Ekranın parlaklığı düşük; görünmemeye çalışıyor. Ama vapurun camında ekranın yansıması var. Kadrajda Ekin.'],
      [N, 'Ekin hâlâ görmüyor. Pencereye bakıyor. Kadıköy uzaklaşıyor. Elleri çay bardağının etrafında. Babasının pastayı tuttuğu gibi.'],
      [N, 'Bir hafta önce Moda’da sen bir banka oturmuştun ve deniz tarafından biri seni çekmişti. Altı bin kişi gördü. Fırının adresi yayıldı. Bir deklanşör sesi bir hayatı ne kadar değiştirir?'],
      [N, 'Öğrencinin parmağı ekranın üstünde. Ne yapacaksın?']],
      ipucu: 'Bir kamera, bir yüz, bir saniye. Ekin’i korumanın birden fazla yolu var; her biri bir başkasıyla da bir şey yapar.',
      choices: [
        { t: 'Kalk, öğrenciyle Ekin’in arasına otur. Sırtını kameraya ver.', to: 'g2', set: 'kamera_kapat', guven: { ekin: +1 } },
        { t: 'Öğrencinin yanına git: “Bir saniye. Çekmeden önce: sen de bir şey saklıyor musun?”', to: 'g2', set: 'kamera_yuzles' },
        { t: 'Hiçbir şey yapma. Belki çekmeyecek.', to: 'g2', set: 'kamera_bos', guven: { ekin: -1 } }] },

    g2: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Sıra değiştiriyorsun. Ekin’in önüne, öğrencinin görüş açısına. Sırtın kameraya dönük. Ekin bir an şaşırıyor, sonra anlıyor. Bir şey demiyor. Ama eli masanın altında senin elini buluyor, bir kez sıkıyor. Öğrenci telefonunu indiriyor, iç çekiyor, kulaklığını düzeltiyor.', 'kamera_kapat'],
      [N, 'Öğrencinin yanına oturuyorsun. Telefonuna bakmadan soruyorsun. Öğrenci kızarıyor. “Ne?” diyor. Sonra telefonunu indiriyor. “Ben sadece...” Sonra susuyor. “Benim de var” diyor sonunda. “Herkesin var.” Telefonu çantasına koyuyor. Bir sonraki iskelede iniyor, iniş iskelesi olmadığı hâlde.', 'kamera_yuzles'],
      [N, 'Hiçbir şey yapmıyorsun. Öğrencinin parmağı ekrana dokunuyor. Deklanşör sesi kapalı ama Ekin bir şey hissediyor; başını çeviriyor. Öğrenciyi görüyor. Telefonu. Hiçbir şey demiyor. Kapüşonunu başına geçiriyor ve pencereye dönüyor. Bir daha konuşmaya başlaması uzun sürüyor.', 'kamera_bos'],
      [N, 'İlk vapur. Salonda neredeyse kimse yok. Ahşap sıralar, cilalı, soğuk. Pencereler buğulu. Çaycı tezgâhında bir semaver kaynıyor; çaycı henüz kimseye çay dağıtmıyor, kendi çayını içiyor.'],
      [N, 'En arkadaki sırada oturuyorsunuz. Ekin pencere tarafında. Kapüşonunu indiriyor. Saçları gerçekten kısa. Makas izleri. Bir yerde neredeyse kafa derisine kadar.'],
      ['ekin', 'Kendim kestim. Ayna yoktu. Usta’nın fırınında bir teneke vardı, ona baktım. Sen gelmeden önce bir kuaföre gidecektim. Gitmedim. Para.'],
      [N, 'Vapur iskeleden ayrılıyor. Motorun titreşimi sıraların içinden geçiyor. Pencerede Kadıköy uzaklaşıyor. Haydarpaşa’nın kuleleri, griliğin içinde.'],
      ['ekin', 'Annem geçen şubat hastalandı. Böbrek. Diyaliz. Babam o ay fabrikadan çıkarıldı. Kırk yaşından sonra kimse işe almıyor bizim orada. Burs geliyordu. Ben bursu eve yolladım. Yetmedi. Nisanda kaydımı dondurdum, Moda’daki fırını buldum, gece vardiyası. Ödemelerin üstüne bir de ilaç parası.'],
      [N, 'Bunu çok düz anlatıyor. Bir tarifi okur gibi. Bir yıldır kafasının içinde bu cümleleri defalarca kurmuş olmalı. Hiç kimseye söylemeden.'],
      [N, 'Çaycı nihayet kalkıyor. Tepsiyle sıraların arasında dolaşıyor. Sizin sıranıza gelince Ekin’e bakıyor, bir an duraklıyor. Sonra iki bardak çay bırakıyor, para almadan. “İlk vapurun çayı ikram” diyor. Yalan. Ama güzel bir yalan.'],
      [N, 'Ekin bardağı alıyor, buharını yüzüne tutuyor. Gözlerini kapatıyor. “Saniye Hanım’ın evinde çay hep açık” diyor. “Nurten Abla’nınkinden de açık. İki kız kardeş, iki ayrı çay.”'],
      ['ekin', 'Burs gelmeye devam etti. Vakfa söylemedim. Söylesem keserlerdi, söylemesem çalmış olurdum. Ben de hiç dokunmadım. Ayrı bir hesap. Kart yok. Fırından vakfa geri ödemeye başladım. Kendi kendime. Defter. Sen gördün.'],
      [N, 'Mavi defter. Kırmızı satırlar. “Benim değil.” Kırk bir hafta.', 'defter_foto'],
      [N, 'Mavi defter. Kapalı, lastikli, masanın köşesinde, tam yerinde. Ekin dönünce bıraktığı gibi bulacak.', 'defter_kapali'],
      ['ekin', 'Gittiğim gece fırına gittim. İki gece arkada uyudum. Üçüncü gece... Danışmayı aradım. Fırının telefonundan. Başka kimseyi arayamazdım. Annemi arayamam, babamı arayamam. Nurten Abla’yı aradım.'],
      [N, 'Bir şey yerinden oynuyor. Nurten Abla. Kalemi topuzunda. “Ben uyumuyordum. Kart okuttu, çıktı.” Raporuna yalnızca saati yazan Nurten Abla.'],
      ['ekin', 'Nurten Abla’nın kız kardeşi Kuzguncuk’ta oturuyor. Saniye Hanım. Yalnız. Bir yıldır kimseyle konuşmamış. Nurten Abla beni ona yolladı. Bir anahtar, bir adres. “Kimseye söyleme” dedi. “Ben de söylemem. Sorarlarsa sadece saati söylerim.”'],
      [N, 'Raporuna sadece saati yazmasını sen istemiştin. Nurten Abla “Saat yalan söylemez” demişti. Saat yalan söylemedi. Nurten Abla saatten fazlasını biliyordu.', 'rapor_etme'],
      [N, 'Nurten Abla sana Ekin’in geçen nisanki kayboluşunu anlatmıştı. Annesi hastaymış. O zaman da biliyordu. Hep biliyordu.', 'nurten_gecmis'],
      [N, 'Vapur denizin ortasında. Pencerede Sarayburnu beliriyor. Ekin çay bardağını iki eliyle tutuyor. Babasının pastayı tuttuğu gibi. Sana dönüyor. “Sor” diyor. “Bir şey sor. Bir tane. Cevap vereceğim.” Ne soracaksın?']],
      ipucu: 'Ekin bir soruya cevap verecek. Hangisini sorduğun, bu hikâyenin hangi düğümünün önce çözüleceğini belirler.',
      choices: [
        { t: '“O gece Fısıltı’ya seni kim yazdı? Biliyor musun?”', to: 'g3', set: 'ekin_ihbar' },
        { t: '“Vakıf bunu öğrendi. Belge istedi. Ne yapacaksın?”', to: 'g3', set: 'ekin_borc', guven: { ekin: +1 } },
        { t: '“Baban. Ona ne zaman söyleyeceksin?”', to: 'g3', set: 'ekin_baba', guven: { ekin: -1 } }] },

    g3: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ekin uzun bir süre pencereye bakıyor. “Kim yazdı bilmiyorum” diyor. “Ama kimin bildiğini biliyorum. Bir kişi gördü beni. Bir sabah, saat beş. Fırına ekmek almaya gelmişti. Dünden kalan ekmekten, ucuz olandan. Önlüğüm üstümdeydi. Bana baktı. Ben ona baktım.”', 'ekin_ihbar'],
      [N, '“Telefonu elindeydi. Yüzüne tutuyordu, bir şey çekiyordu, bir hikâye galiba. Beni görünce telefonu indirdi. Hemen. Korktu. Ben korkmadım. Ben sadece ‘Günaydın’ dedim. O cevap vermedi. Bir hafta sonra Fısıltı yazdı.”', 'ekin_ihbar'],
      [N, '“Kim olduğunu söylemeyeceğim” diyor Ekin. “Çünkü emin değilim. Çünkü o kişi de bir şey saklıyordu. Benim gibi. Beni yazdıysa korktuğu için yazdı. Korkan birini yazmayacağım. Ben bunu yapmam.”', 'ekin_ihbar'],
      [N, 'Ekin başını sallıyor. “Biliyorum” diyor. “Sarp söyledi. Bir şekilde öğrendim, sorma.” Cebinden katlanmış bir kâğıt çıkarıyor. Bir hesap. “Kalan borç. Fırınla kırk bir hafta. İki işle yirmi. Ocakta dilekçe verirsem ve vakıf beklerse, mezun olmadan biter. Beklemezse...” Kâğıdı katlıyor. “Beklemezse beklemez.”', 'ekin_borc'],
      [N, 'Ekin’in yüzü kapanıyor. “Ne zaman mı?” diyor. “Üç metre. İskelede üç metreyi yürüyemedim. Bir yıldır her pazar ‘burs yattı baba’ dedim. Ne zaman söyleyeceğim? Bilmiyorum. Belki hiç.” Pencereye dönüyor. “Bunu sorduğun için sana kızmıyorum. Sadece cevabım yok.”', 'ekin_baba'],
      [N, 'Güverte. Rüzgâr. Ekin dışarı çıkmak istedi; içerisi çok sıcakmış. Vapurun kıç tarafında, korkuluğun yanında duruyorsunuz. Martılar vapurun dümen suyunda dönüyor, köpüğün içine dalıp çıkıyor.'],
      [N, 'Ekin cebinden yarım bir simit çıkarıyor. Bir parça koparıp havaya atıyor. Bir martı havada kapıyor. Ekin gülümsüyor. Babasının iskeledeki gülüşünün aynısı. İkisi de bilmiyor.'],
      ['ekin', 'Babam da martılara simit atıyordu. İskelede. Gördüm. Bir parçayı atmadan önce bir saniye bekliyordu. Hep öyle yapar. Tavuklara yem atarken de. Yere düşmesin diye.'],
      [N, 'Cebinde kahverengi zarf. “Babama.” Bandı hâlâ yapışık. Zarfın köşesi ceketinin içinden dürtüyor.'],
      [N, 'Ekin zarfın senin cebinde olduğunu biliyor. Gözü bir an cebine kayıyor. Sonra denize.'],
      [N, 'Zarfı Haydar Bey’in yanında açmıştın. Haydar Bey “Babama” kelimesini gördü. Ekin bunu Remzi Usta’dan duymuş olmalı. “Babam gördü mü?” diye sormuyor. Sormamak için dişlerini sıkıyor.', 'zarf_birlikte'],
      [N, 'Haydar Bey’e zarfı göstermiş ama vermemiştin. “Ekin bunu size kendisi verecek” demiştin. Ekin bunu da biliyor. Remzi Usta her şeyi anlatıyor. Ekin’in yüzünde bir minnet ve bir korku.', 'babama_sakla'],
      ['ekin', 'O zarfı dün gece yazdım. Saniye Hanım’ın mutfağında. Dört kere yazdım. Dördüncüsünü zarfa koydum. Ne yazdığımı hatırlamıyorum. Hatırlamak istemiyorum.'],
      [N, 'Güvertenin öbür ucunda bir adam balık yemi atıyor; martılar ona dönüyor, sonra yine size. Bir tanesi korkuluğa, Ekin’in elinin yanına konuyor. Ekin kıpırdamıyor. Martı Ekin’in parmaklarına bakıyor. Sonra havalanıyor.'],
      ['ekin', 'Köyde bir karga vardı. Kanadı kırık. Ona Profesör dedim. Gözlüklü gibi bakıyordu. İyileşince gitti. Hiç dönmedi. Kaktüse aynı adı koydum çünkü kaktüs gidemez. Saçma.'],
      [N, 'Rüzgâr Ekin’in kısa saçlarını dağıtıyor. Elini cebine sokuyor, bir şey arıyor, bulamıyor. Bir kalem belki. Üç renkli kalemlerinden biri.'],
      [N, 'Ekin korkuluğun üstünde parmağıyla bir şey çiziyor. Bir eğri. Bir çan eğrisi. Ortasında bir nokta, en ucunda bir nokta. “Sarp en uçta” diyor. “Ben ortada sanıyordum kendimi. Meğer ben de uçtaymışım. Öbür uçta.”'],
      [N, 'Vapur Karaköy’e yaklaşıyor. Galata Kulesi grinin içinden beliriyor. Ekin zarfın olduğu cebine bakıyor. Ne yapacaksın?']],
      ipucu: 'Ekin sana bir karar bırakmıştı. Şimdi karşında. Zarfı ona geri vermek, sözüne sadık kalıp saklamak ya da onu bugün babasına doğru itmek; hepsi Ekin’le aranızdaki bağı değiştirir.',
      choices: [
        { t: 'Zarfı çıkar, Ekin’in eline koy: “Bu senin. Sen ver. Ne zaman istersen.”', to: 'g4', set: 'zarf_geri', guven: { ekin: +1 } },
        { t: 'Zarfı cebinde tut: “Bana bıraktın. Zamanı gelince ben vereceğim. Söz.”', to: 'g4', set: 'zarf_tut' },
        { t: '“Bugün ver. Baban iskelede. Üç metre. Ben yanında yürürüm.”', to: 'g4', set: 'baba_bugun', guven: { ekin: -1 } }] },

    g4: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Zarfı Ekin’in avucuna koyuyorsun. Ekin bir süre zarfa bakıyor, sonra kapüşonlunun cebine sokuyor. Cebin üstüne elini bastırıyor. “Ağır” diyor. “Senin cebinde daha hafifti galiba.”', 'zarf_geri'],
      [N, 'Zarf cebinde kalıyor. Ekin başını sallıyor. “Söz” diye tekrarlıyor. “Sen sözlerini tutuyorsun. Bunu biliyorum. Bağcıktan beri.” Bir martıya bir parça simit daha atıyor.', 'zarf_tut'],
      [N, 'Ekin’in yüzü bembeyaz oluyor. “Bugün mü?” diyor. Sesi çok küçük. “Ben... Bugün değil. Lütfen.” Korkuluğu iki eliyle tutuyor. Parmak eklemleri beyazlaşıyor. Sonra yavaşça bırakıyor. “Belki” diyor. “Belki bugün. Bilmiyorum.”', 'baba_bugun'],
      [N, 'Vapur Karaköy’e yanaşıyor, kimse inmiyor. Halatlar atılıyor, çözülüyor. Birkaç kişi biniyor. Vapur geri dönüyor. Kadıköy’e. Ekin bunu biliyordu. Bilet gidiş dönüş.'],
      [N, 'Ekin bir süre sessiz. Sonra sana dönüyor. Gözlerinde bir şey değişiyor; o eski oda arkadaşı bakışı. Akşam yedi ile on bir arasındaki o oda arkadaşlığı.'],
      ['ekin', 'Benim hikâyemi dinledin. Ben de seninkini merak ediyorum. Saniye Hanım’ın evinde Fısıltı’yı okudum. Hepsini. Senin hakkında da yazmışlar. Sarp. Bir de pencereye çakıl atan biri. Sekiz yıllık mektuplar.'],
      [N, 'Gülümsüyor. Bu sefer kaybolmayan bir gülümseme. Bir haftadır ilk kez kendi hayatından başka birinin hayatına bakıyor.'],
      ['ekin', 'Sarp iyi biridir. Kötü bir öğrencidir ama iyi biridir. Kimse dinlemezken konuşur. Çakıl atan çocuğu tanımıyorum. Ama sekiz yıl bir şey saklayan biri, bir şeyi gerçekten saklamayı bilir. Bu da bir şeydir.'],
      [N, 'Kuzey Gecesi’nde Sarp’ın kabinine çıkmıştın. Elini tutmuştun. Ekin bunu bilmiyor olabilir. Ama yüzüne bakıyor ve bir şey okuyor.', 'dans_sarp'],
      [N, 'Kuzey Gecesi’nde Ilgaz’ı pistin ortasına çekmiştin. Birisi “Sekiz yıl!” diye bağırmıştı. Ilgaz gülmüştü. Ekin bunu bilmiyor. Ama senin yüzün biliyor.', 'dans_ilgaz'],
      [N, 'Kaldırımda Sarp’ın omuzlarına ceketini koymuştun. Ceket hâlâ onda. Bu sabah sana yazdı: “Ceketin bende.”', 'sarp_teselli'],
      ['ekin', 'Sana bir şey sorayım. Ben bir hafta boyunca tek bir soruyu düşündüm, “Ben kimim?” Sen bu bir haftada başka bir soru düşündün galiba. Sen kimi seçtin?'],
      [N, 'Vapurun bacasından bir duman yükseliyor, rüzgârda yatay. Galata’nın arkasından güneş bir an çıkıyor, bir bulutun arkasına giriyor. Ekin korkuluğa dirseklerini dayamış, çenesini avuçlarına koymuş. Bir öğrenci gibi. Bir dersi dinleyen bir öğrenci gibi.'],
      [N, 'Rüzgâr sözcükleri alıp martılara götürüyor. Ekin cevabını bekliyor; gözleri senin gözlerinde, bir sınav kâğıdındaki son soruya bakar gibi. Ne diyeceksin?']],
      ipucu: 'Ekin bunu kimseye söylemeyecek. Ama sen söylediğin anda, kendi içinde bir şey yerine oturacak.',
      choices: [
        { t: '“Sarp. Galiba. Kimse dinlemezken konuşan biri.”', to: 'g5', set: 'ekin_sarp', guven: { sarp: +1 } },
        { t: '“Ilgaz. Galiba. Sekiz yıl bekleyen biri.”', to: 'g5', set: 'ekin_ilgaz', guven: { ilgaz: +1 } },
        { t: '“Kimseyi. Şu an seni seçtim. Bir oda arkadaşını.”', to: 'g5', set: 'ekin_kimse', guven: { ekin: +1 } }] },

    g5: { set: 'iskele', mood: 'safak', on: ['ekin', 'haydar'], lines: [
      [N, 'Ekin gülüyor. “Kötü bir öğrenci” diyor. “Ama iyi bir ses.” Sonra ciddileşiyor. “Ona söyle, finalden yetmiş alsın. Ben söylüyorum de.” Simidin son parçasını martılara atıyor.', 'ekin_sarp'],
      [N, 'Ekin başını sallıyor. Yavaşça. “Sekiz yıl” diyor. “Ben bir yıl saklayamadım bir şeyi. O sekiz yıl saklamış. Ona dikkat et. Bir şeyi o kadar uzun saklayan biri, onu verdiği gün çok kırılgandır.”', 'ekin_ilgaz'],
      [N, 'Ekin bir şey demiyor. Sonra omzunu omzuna yaslıyor. Hafifçe. “Kötü bir seçim” diyor. “Ben kaçan biriyim. Ama teşekkür ederim.” Omzunu çekmiyor. Vapur Kadıköy’e yaklaşıyor.', 'ekin_kimse'],
      [N, 'Kadıköy. Vapur iskeleye yanaşıyor. Güneş doğmuş. İskele artık kalabalık; işe gidenler, okula gidenler, simitçinin tablasının önünde bir kuyruk.'],
      [N, 'Ekin kapüşonunu başına geçiriyor. Vapurun kapısının önünde, inen kalabalığın arasında. Yanında sen. Halatlar bağlanıyor, rampa iniyor.'],
      [N, 'Ekin’in elleri kapüşonlunun cebinde. Bir şey sıkıyor. Ya zarfı, ya kendi yumruğunu. Rampanın demirleri ayaklarının altında takırdıyor.'],
      [N, 'Ve iskelenin ucunda, her sabah olduğu gibi, kahverengi bir ceket. Kırlaşmış bıyık. Bir elinde simit, öbür elinde boş bir poşet. Martılara simit atıyor. Her parçayı atmadan önce bir saniye bekliyor.'],
      [N, 'Ona pansiyonda kalmasını yazmıştın. “Bekliyorum. Hep beklerim.” Beklememiş. Ya da iskelede beklemeyi seçmiş. Her sabahki gibi.', 'haydar_haber'],
      [N, 'Simitçinin tablası. Kuyruk. Bir çocuk annesinin elini çekiştiriyor, martıları gösteriyor. Bir vapur daha yanaşıyor; düdüğü iskelenin bütün tahtalarını titretiyor.'],
      [N, 'Ekin donuyor. Rampanın ortasında. Arkasından biri “Pardon” diyor, yanından geçiyor. Ekin kıpırdamıyor. Gözleri babasında. İskelenin öbür ucunda. Belki on beş metre.'],
      [N, 'Haydar Bey başını kaldırmıyor. Martılara bakıyor. Bir martı simidi havada kapıyor, Haydar Bey gülüyor. Yalnız başına, bir martıya.'],
      [N, 'Ekin’in nefesi hızlanıyor. Elini cebine sokuyor. Zarfın olduğu cebe. Ya da zarfın olmadığı cebe. Eli boşlukta bir şey arıyor.'],
      [N, 'Zarf Ekin’in cebinde. Ekin cebinin üstüne elini bastırıyor, çok sıkı. Zarfın köşesi kapüşonlunun kumaşından belli oluyor.', 'zarf_geri'],
      [N, 'Ona “Bugün ver” demiştin. “Ben yanında yürürüm.” Ekin sana bakıyor. Gözlerinde bir soru: Şimdi mi? Gerçekten mi?', 'baba_bugun'],
      ['ekin', 'Üç metre değil bu. On beş metre. Beş kere üç metre.'],
      [N, 'Haydar Bey’in poşetinde son birkaç parça kalmış. Her parçayı bir saniye tutuyor, sonra bırakıyor. Ekin onun ellerine bakıyor. Bir şey hatırlıyor; köyde, tavukların yanında, aynı eller.'],
      [N, 'Ekin dudaklarını ısırıyor. Bir şey söyleyecek gibi. “Baba” kelimesinin ilk harfi dudaklarında kalıyor. Ses çıkmıyor.'],
      [N, 'Kalabalık ikinizi itiyor, rampanın sonuna, iskelenin tahtalarına. Haydar Bey hâlâ bakmıyor. Bir martı daha. Bir parça daha. Ekin’in eli senin koluna yapışıyor. Ne yapacaksın?']],
      ipucu: 'Bir baba ve bir çocuk arasında on beş metre. Ekin’i itmek, yanında yürümek ya da onu bu anın dışına çıkarmak; Ekin’in bu yürüyüşü ne zaman ve nasıl yapacağını değiştirir.',
      choices: [
        { t: 'Ekin’in sırtına elini koy, hafifçe it: “Git. Şimdi. Ben buradayım.”', to: 'g6', set: 'ittin', guven: { ekin: -1 } },
        { t: 'Ekin’in elini tut. Birlikte, yavaşça, iskelenin ucuna doğru yürü.', to: 'g6', set: 'birlikte_yurudu', guven: { ekin: +1 } },
        { t: 'Kalabalığın arasına gir, Haydar Bey’in görüşünü kapat: “Ekin, şimdi git. Ben ona bakarım.”', to: 'g6', set: 'kacirdin', guven: { ekin: +1 } }] },

    g6: { set: 'iskele', on: ['haydar'], lines: [
      [N, 'Ekin’in sırtına elini koyup itiyorsun. Hafifçe. Ekin bir adım atıyor. İki. Sonra duruyor. Sana dönüyor; gözlerinde bir şey kırılıyor. “Sen de mi?” diyor. Ve koşuyor. Ters yöne. Kalabalığın içine, çarşıya doğru. Gri kapüşon bir an görünüyor, sonra yok.', 'ittin'],
      [N, 'Ekin’in elini tutuyorsun. Birlikte yürüyorsunuz. Bir adım. İki. Beş. Yedi. Ekin’in eli elinin içinde titriyor, sonra bir yerde, sekizinci adımda, duruyor. Ekin duruyor. “Yapamıyorum” diyor. Fısıltıyla. “Bugün değil.” Elini bırakıyor ve geri dönüyor. Yürüyerek. Kaçmıyor; yürüyor. Kalabalığın içinde kayboluyor.', 'birlikte_yurudu'],
      [N, 'Kalabalığın arasına giriyorsun, Haydar Bey’le Ekin’in arasına. Arkana bakmıyorsun. Ekin’in adımlarının uzaklaştığını duyuyorsun. Bir el bir an omzuna dokunuyor, sıkıyor, bırakıyor. Teşekkür. Sonra gidiyor.', 'kacirdin'],
      [N, 'Haydar Bey başını kaldırıyor. Seni görüyor. Yüzü aydınlanıyor. Sonra arkana bakıyor, kalabalığa. Gözleri bir an kalabalığın içinde gri bir şeye takılıyor. Kısılıyor. Sonra bırakıyor. Bir sürü gri kapüşonlu var bu şehirde.'],
      ['haydar', 'Günaydın yavrum. Erken kalkmışsın. Vapurdan mı geliyorsun? Martılar bugün çok aç. Ekin’den haber var mı?'],
      [N, 'Elindeki simidin son parçasını sana uzatıyor. Martılar için mi, senin için mi, belli değil. Alıyorsun. Ilık.'],
      [N, 'Haydar Bey’in yüzünde bir şey var. Bir şey görmüş ama ne gördüğünü bilmeyen birinin yüzü. Bir rüyadan uyanınca rüyanın son sahnesini hatırlamaya çalışan birinin.'],
      ['haydar', 'Az önce bir an... Neyse. Gözlerim yaşlandı. Her gri şeyi Ekin sanıyorum. Dün bir çöp poşetini Ekin sandım. Güldüm sonra. Bu şehirde çok gri var.'],
      [N, 'Ekin’in avucundaki zarf. Ya da senin cebindeki zarf. On beş metre. Sekiz adım. Bir “bugün değil.”'],
      [N, 'Bir martı Haydar Bey’in omzunun üstünden geçiyor, kanadı neredeyse kulağına değiyor. Haydar Bey irkilmiyor bile. Bir haftada martılara alışmış. Ya da bir haftada her şeye alışmış.'],
      ['haydar', 'Bu sabah bir rüya gördüm. Ekin küçük, ben genç. Köyün yolunda yürüyoruz. Ekin önden koşuyor. Ben “Yavaş” diyorum. Ekin dönüp “Baba, sen hızlan” diyor. Uyandım. Hızlanamadım.'],
      [N, 'Haydar Bey simit poşetini katlıyor, cebine koyuyor. Martılar hâlâ başının üstünde dönüyor, poşetin boş olduğuna inanmıyorlar.'],
      [N, 'Cebinde kahverengi zarfın köşesi. Haydar Bey’in gözleri senin yüzünde. Ekin’den haber var mı? Ne diyeceksin?', 'zarf_tut'],
      [N, 'Zarf artık Ekin’in cebinde. Senin cebinde sadece bir simit parçası. Haydar Bey’in gözleri senin yüzünde. Ekin’den haber var mı? Ne diyeceksin?', '!zarf_tut']],
      ipucu: 'Haydar Bey bir şey sezdi. Ona doğruyu söylemek, susmak ya da Ekin’in mektubunu şimdi vermek; bu babanın bu haftayı nasıl bitireceğini değiştirir.',
      choices: [
        { t: '“Ekin’i gördüm. Az önce. İyi. Saçlarını kesmiş. Size gelecek.”', to: 'g7b', set: 'haydar_gordum', guven: { ekin: -1 } },
        { t: '“Haber yok. Ama yakın. Hissediyorum.”', to: 'g7b', set: 'haydar_soyleme', guven: { ekin: +1 } },
        { t: 'Kahverengi zarfı çıkar, uzat: “Ekin bunu size yazdı.”', to: 'g7b', set: 'babama_verdi', if: 'zarf_tut', guven: { ekin: -1 }, toast: 'Haydar Bey zarfı iki eliyle aldı.' }] },

    g7b: { set: 'sokak', on: ['sarp'], lines: [
      [N, 'Haydar Bey’in yüzü bir an kımıldamıyor. Sonra elini ağzına götürüyor. “Gördün mü?” diyor. “Şimdi mi? Burada mı?” Kalabalığa dönüyor, gözleri her yüzde. “Saçlarını mı kesmiş?” Gülüyor ve ağlıyor, ikisi aynı anda, ve hangisi olduğunu bilmiyor. “Gelecek” diyor. “Gelecek. Tamam. Ben beklerim.”', 'haydar_gordum'],
      [N, 'Haydar Bey başını sallıyor. “Hissediyorsun” diyor. “Ben de. Bu sabah martılar farklıydı.” Bunu bir şaka gibi söylüyor ama gözleri kalabalığın içinde gri bir şeyi aramaya devam ediyor. Pansiyona dönerken iki kez arkasına bakıyor.', 'haydar_soyleme'],
      [N, 'Haydar Bey zarfı iki eliyle alıyor. Üstündeki kelimeye bakıyor. “Babama.” Bandına dokunuyor. Açmıyor. Göğsüne bastırıyor. “Burada açmam” diyor. “Pansiyonda. Yalnız. Ekin de benim önümde ağlamaz. Ben de onun mektubunun önünde ağlamam.” Gidiyor. Yavaş. Zarfı göğsünde.', 'babama_verdi'],
      [N, 'Kadıköy çarşısının girişi. Saat on bir. Kitapçıların önünde sergiler, bir sahafın kapısında eski plaklar. Bir çocuk bir balonu kaçırıyor; balon iki binanın arasında, elektrik tellerine takılıyor.'],
      [N, 'Telefonun titriyor. Sarp: “Kadıköy’deyim. Babamın ofisi burada. Bir toplantı, bana bir şey söyleyecekmiş. Kafamı boşaltmak için yürüyorum. Sen neredesin? Ceketin elimde.”'],
      [N, 'On dakika sonra sahafın önünde. Sarp elinde senin ceketin, katlanmış, bir poşetin içinde. Kendi ceketini giymiş; lacivert. Ama yakası yamuk. Uykusuz. Gözlerinin altı koyu.'],
      ['sarp', 'Ceketin. Temiz. Kuru temizlemeciye verdim. Saçma, biliyorum. Bir gece kaldırımda omzuma kondu diye kuru temizleme. Ama öyle hissettim.'],
      [N, 'Poşeti uzatıyor. Alıyorsun. Ceketin cebinde bir kâğıt var. Hissediyorsun ama çıkarmıyorsun.'],
      ['sarp', 'Kitabın son sayfasını açtım. Ekin’in notunu. Bütün gece o sayfaya baktım. Sonra ilk bölümü baştan çalıştım. Ortalamadan üç sapma uzakta olan, isterse ortalamaya gelirmiş. Ben ortalamaya gelmek istiyorum. Sadece bir kere.'],
      [N, 'Kitabın son sayfasındaki notu ona sen hatırlatmıştın. Kaldırımda. “Geçeceksin. Ben söylüyorum.”', 'sarp_not'],
      [N, 'Vapurda Ekin’e Sarp’ı seçtiğini söylemiştin. Ekin “Ona söyle, finalden yetmiş alsın. Ben söylüyorum de” demişti. Şimdi o mesaj ağzında.', 'ekin_sarp'],
      [N, 'Ekin’i gördüğünü Sarp’a söylemiyorsun. Ama Sarp yüzüne bakıyor ve bir şey anlıyor. “Bir şey olmuş” diyor. “Sabah bir şey olmuş. İyi bir şey mi, kötü bir şey mi?” İkisi de diyorsun. Sarp başını sallıyor. “Çoğu şey öyle.”'],
      [N, 'Sahafın camında eski bir plak duruyor. Kapağında bir tren. Sarp plağa bakıyor, sonra sana. Gülümsüyor. Yorgun ama gerçek. Ne yapacaksın?']],
      ipucu: 'Sarp bir toplantıya, babasının karşısına gidiyor. Ona ne verdiğin, o odaya ne taşıyacağını belirler.',
      choices: [
        { t: 'Ceketi poşetten çıkar, giy. Sonra yanağına hızlı bir öpücük: “Toplantıya şans.”', to: 'g7', set: 'sarp_yanak', guven: { sarp: +1, ilgaz: -1 } },
        { t: 'Plağı al, ona uzat: “Babana hediye. Gece Yarısı Treni değil ama tren.”', to: 'g7', set: 'sarp_plak', guven: { sarp: +1 } },
        { t: '“Toplantıdan sonra ara. Ama ben şimdi Nurten Abla’yı aramalıyım.”', to: 'g7', set: 'sarp_sonra' }] },

    g7: { set: 'sokak', on: [], lines: [
      [N, 'Sarp bir an kıpırdamıyor. Sonra elini yanağına götürüyor, sanki bir şey düşmüş de onu arıyormuş gibi. “Şans” diyor. Sesi radyo sesi değil, çok daha küçük. Çarşının içine yürüyor. İki kez arkasına bakıyor. İkincisinde gülüyor.', 'sarp_yanak'],
      [N, 'Sarp plağı alıyor. Kapağındaki trene bakıyor. Uzun. “Babam trenleri severdi” diyor. “Bunu unutmuştum.” Plağı koltuğunun altına alıyor. “Teşekkür ederim. Bunu gerçekten... Teşekkür ederim.” Gidiyor. Plak koltuğunun altında, bir kalkan gibi.', 'sarp_plak'],
      [N, 'Sarp başını sallıyor. “Tabii” diyor. “Önce Ekin’in hikâyesi.” Kızgın değil. Anlıyor. Gidiyor. Çarşının kalabalığında lacivert ceket bir süre görünüyor, sonra kayboluyor.', 'sarp_sonra'],
      [N, 'Öğlen. Kadıköy çarşısı. Balıkçılar, manavlar, peynirciler. Kalabalık, gürültü, ıslak taşlar. Bir balıkçı tezgâhına buz döküyor; buzun sesi bir şelale gibi.'],
      [N, 'Bir duvarın dibinde, bir kahvecinin önündeki taburede oturuyorsun. Önünde bir Türk kahvesi, dokunulmamış. Telefonun elinde.'],
      [N, 'Nurten Abla. Danışmanın numarası değil; Nurten Abla’nın kendi numarası. Kayıtlı değil. Ama bir kere aramıştı, ilk günün akşamı, yemek yiyip yemediğini sormak için. Annenin isteğiyle.'],
      [N, 'Çalıyor. Bir kez. İki. Üçüncüde açılıyor. Arkada bir televizyon sesi; bir dizi, bir kadın ağlıyor. Nurten Abla sesi kısıyor.'],
      ['nurten', 'Efendim yavrum. Yemek yedin mi? Yemedin. Sesinden belli.'],
      [N, 'Annenin cümlesi. Nurten Abla annenle konuşuyor olmalı. Belki her gün. Annelerin Fısıltı Kutusu. Ilgaz haklıydı.'],
      [N, 'Ekin’i gördüğünü söylüyorsun. Vapuru. Saniye Hanım’ın adını söylüyorsun. Kuzguncuk’u. Hattın öbür ucunda bir sessizlik. Televizyondaki kadın ağlamayı bırakıyor; biri onu teselli ediyor.'],
      ['nurten', 'Söyledi demek. İyi. Ben söyleyemezdim. Söz verdim.'],
      [N, 'Sesi bulmaca çözerken kullandığı ses. Sakin, dikkatli, her harfi yerine koyarak.'],
      ['nurten', 'O gece kapıdaydım. Uyumuyordum. 03:17’de telefonum titredi. Okudum. Sonra merdivenden ayak sesi. Kart okuttu. Bana baktı. Ben ona baktım. “Git” dedim. “Ama bir yere gidersen beni ara.” İki gün aramadı. Üçüncü gece aradı. Kardeşimin anahtarı hep çantamda. Yıllardır. Kimse kullanmadı.'],
      ['nurten', 'Saniye on yıldır kimseyle konuşmuyordu. Kocası öldü, kapandı. Ekin gitti, iki gün sonra beni aradı Saniye. “Bu çocuk sabah beşte kalkıp benim mutfağımı temizliyor” dedi. On yıl sonra ilk kez güldü telefonda.'],
      [N, 'Denetimde Cengiz Bey’e otuz yıl önceki oda arkadaşını hatırlatmıştı. Bir hafta kazandırmıştı. Kimin için kazandığını o zaman da biliyordu.', 'denetim_sure'],
      [N, 'Pastayı ikinci kata taşımıştı, ilk kez nöbetini bırakıp. Ekin’in olmadığı bir doğum günü. Ekin’in nerede olduğunu bile bile.', 'kat_pasta'],
      [N, 'Pastadan bir dilimi peçeteye sarıp “E.” yazmıştı. Buzluğa. O dilim belki Kuzguncuk’a gitti. Belki Saniye Hanım’ın buzluğuna.', 'dilim_sakla'],
      ['nurten', 'Kızdın mı bana? Kızabilirsin. Sana her gün çay verdim, her gün sustum. Ama sen de sustun, değil mi? Herkes bu hikâyede bir şey sustu.'],
      [N, 'Bir balıkçı tezgâhının başında bir kadın lüferin gözüne bakıyor, taze mi diye. Balıkçı yemin ediyor. Kadın inanmıyor, yine de alıyor. Bu çarşıda herkes birbirine biraz yalan söylüyor ve herkes bunu biliyor.'],
      [N, 'Hattın öbür ucunda Nurten Abla’nın nefesi. Bir çay kaşığının bardağa çarpma sesi. Bir yerde, bir danışmanın arka odasında, öğle arasında, on iki yıldır aynı bardak.'],
      [N, 'Kahvenin köpüğü sönmüş. Çarşının gürültüsü. Bir martı balıkçı tezgâhının üstüne konuyor, balıkçı onu bir bezle kovalıyor. Ne diyeceksin?']],
      ipucu: 'Nurten Abla bir haftadır seninle aynı sırrı taşıyordu. Ona ne söylediğin, bundan sonra bu yurtta kimin yanında duracağını belirler.',
      choices: [
        { t: '“Teşekkür ederim. Ekin’i sen kurtardın. Biz değil.”', to: 'g7c', set: 'nurten_tesekkur', guven: { nurten: +1 } },
        { t: '“Bir hafta boyunca beni izledin. Her şeyi bildin. Ve hiçbir şey demedin.”', to: 'g7c', set: 'nurten_kizgin', guven: { nurten: -1 } },
        { t: '“Bu ikimizin arasında kalsın. Haydar Bey’e de, Cengiz Bey’e de.”', to: 'g7c', set: 'nurten_sir', guven: { nurten: +1, ekin: +1 } }] },

    g7c: { set: 'sokak', mood: 'gece', on: ['ilgaz'], next: 'g8', lines: [
      [N, 'Nurten Abla bir şey demiyor. Televizyonun sesi bir an tamamen kesiliyor; kapatmış. “Ben kimseyi kurtarmadım” diyor sonra. “Bir anahtar verdim. Kurtulmak Ekin’in işi. Sen de bir anahtarsın, bilmiyor musun?” Kapatıyor. Kahveni içiyorsun. Soğuk ama iyi.', 'nurten_tesekkur'],
      [N, 'Nurten Abla uzun bir süre susuyor. “Haklısın” diyor. “İzledim. Bildim. Demedim. Benim işim bu. Camın arkasında oturmak.” Sesi kırılmıyor ama inceliyor. “Akşam çay yine var. Gelmezsen anlarım.” Kapatıyor.', 'nurten_kizgin'],
      [N, 'Nurten Abla gülüyor. Kısa, burnundan. “Bu kampüste bir Fısıltı Kutusu var” diyor, “bir de bizim kutumuz. Bizimki daha küçük. Ama sağlam.” Kapatmadan önce ekliyor: “Saniye’ye söyleyeyim, Ekin’e bir yorgan daha versin. Kuzguncuk soğuktur.”', 'nurten_sir'],
      [N, 'Akşamüstü. Kadıköy rıhtımı. Güneş Sarayburnu’nun arkasına iniyor; deniz turuncu, sonra pembe, sonra mor. Rıhtımın taşlarında oturan insanlar, ellerinde çay, kimisi gitar çalıyor, kimisi sadece bakıyor.'],
      [N, 'Telefonun titriyor. Ilgaz: “Arkana bak.” Arkana bakıyorsun. On adım geride, bir bankın yanında, montunun fermuarı çenesine kadar çekili. Elinde iki bardak. Salep. Tarçını bol.'],
      ['ilgaz', 'Gelme dedin. Gelmedim. Sabah gelmedim. Ama akşam için bir şey demedin. Teknik olarak.'],
      [N, 'Yanına oturuyor. Bardağı uzatıyor. Sıcak. Avuçlarına geçiyor. Ilgaz kendi bardağını içmiyor, sadece tutuyor. Denize bakıyor.'],
      ['ilgaz', 'Bütün gün telefonum elimdeydi. Bir şey olursa diye. Bir şey oldu mu, bilmiyorum. Yüzün bir şey olmuş diyor. Ama ne olduğunu söylemiyor.'],
      [N, 'Anlatmıyorsun. Ekin’in kısa saçlarını, babasının martılarını, sekiz adımı anlatmıyorsun. Ilgaz sormuyor. Sadece omzunu omzuna yaslıyor. Çok hafif. Çekmiyorsun.'],
      [N, 'Kutu artık Barış’ın göremeyeceği bir yerde. Ilgaz bunu sana söylemişti. Şimdi o kutunun sahibi yanında, bir rıhtımda, salep tutuyor. Ve hiçbir şey vermiyor. Hiçbir şey istemiyor.'],
      ['ilgaz', 'Barış bugün odaya geldi. Eşyalarını almaya. Ben yoktum. Yatağının üstüne bir şey bırakmış. Benim laptopumun şarj aleti. Yenisini almış. Kutusu bile açılmamış. Bir de bir not: “Bu senin. Diğer her şey için de borçluyum.”'],
      [N, 'Barış’ın notları. Özür dilerim kanka. Asıl şey için değil. Diğer her şey için de borçluyum. Barış birine bir şey borçlu olduğunu her yerde yazıyor, ama neyi borçlu olduğunu hiçbir yerde.'],
      [N, 'Güneş battı. Rıhtımda biri gitarında Gece Yarısı Treni’ni çalmaya başlıyor. Yanlış akorlarla. Ilgaz şarkıyı tanımıyor. Sen tanıyorsun. Bir şey söylemiyorsun. Şarkı bitene kadar dinliyorsunuz.'],
      [N, 'Ilgaz kalkarken salebin son yudumunu içiyor, bardağı ezip cebine koyuyor. Bir çöp kutusu bulana kadar. Hep öyle yapardı. Sokağa hiçbir şey atmaz. “Yurda birlikte dönelim” diyor. “Bu sefer kapıda iyi geceler demeyeceğim. Merdivenin başına kadar yürüyeceğim. Kurallar izin verdiği kadar.”']] },

    g8: { set: 'sokak', mood: 'gece', on: [], son: true, lines: [
      [N, 'Akşam. Kadıköy’den yurda dönen otobüs. Kampüs. Kantin. Grubun masası boş. Ilgaz derste, Su işte, Barış yok. Sarp öğrenci işlerinde. Bir masa, dört boş sandalye. Bir sarı bere hâlâ birinin sandalyesinde.'],
      [N, 'Gece. 214. Profesör. Bir bardak. Fazla değil. Mavi defter masada. Bugün Ekin’in yüzünü gördün. Kısa saçlarını. Bir martıya simit atışını. Babasının gülüşünü.'],
      [N, 'Sarp’tan bir mesaj, akşam: “Babam aradı. Hiçbir şey demedi. Sadece ‘Final ne zaman?’ dedi. Söyledim. ‘Gelirim’ dedi. Gelir mi bilmiyorum. Ceketin hâlâ bende.”'],
      [N, 'Ilgaz’dan bir mesaj, akşam: “İskelede bir şey olursa diye telefonum bütün gün açıktı. Bir şey oldu mu?” Cevap yazıyorsun. Siliyorsun. Tek bir kelime yazıyorsun: “Oldu.” Ilgaz’ın cevabı bir nokta. Okudum. Buradayım.', 'ilgaz_haber'],
      [N, 'Haydar Bey’den bir mesaj, gece yarısı: “Zarfı açtım. Okudum. Ekin’e söyle, babası kızgın değil. Babası sadece yorgun.” Altında bir martı fotoğrafı yok. Bir simit fotoğrafı var. Yarım bir simit.', 'babama_verdi'],
      [N, 'Ilgaz’la merdivenin başına kadar yürümüştün. Kurallar izin verdiği kadar. Ilgaz orada durmuş, “İyi geceler” dememiş. “Yarın” demişti. Sadece bu. Yarın.'],
      [N, 'Annen arıyor, saat on birde. Açmıyorsun. Bir mesaj atıyor: “Yorgunsun, biliyorum. Ilgaz’ın annesi dedi ki Ilgaz bugün çok mutluymuş. Neden acaba?” Altında üç tane gülen yüz. Telefonu ters çeviriyorsun. Gülümsüyorsun ama.'],
      [N, 'Ekin’den bir mesaj gelmiyor bütün akşam. Numaraya bakıyorsun. Son görülme gizli. Bir mesaj yazıyorsun: “Saçların güzel olmuş.” Gönderiyorsun. Tek tik. Sonra, gece yarısına doğru, iki tik. Mavi değil. Ama iki.'],
      [N, 'Saat 03:17. Ekran yanıyor. Fısıltı Kutusu. Üç gecedir susan hesap. Şimdi tekrar 03:17. Eski alışkanlık.'],
      [N, 'Bir fotoğraf. Bir gazete sayfası. Yerel bir gazete. Ekin, lise mezuniyetinde, cüppesiyle. Yanında takım elbiseli bir adam. Başlık: “Yıldız Vakfı’ndan Köyümüzün Gururuna Tam Burs.” Haydar Bey’in cebinden çıkardığı kupürün aynısı. İnternetten bulunmuş.'],
      [N, 'Altında: “214’ün eski sakini. Köyünün gururu. Tam burslu. Aslında bahardan beri hiç okumayan. Babası bu hafta İstanbul’da, Kadıköy’de bir pansiyonda. Öğrenci işlerinde ağladı diyorlar. Herkez ona selam söylesin.”'],
      [N, 'Gönderinin saati 03:17. Düzenlendi yazısı yok bu sefer. Temiz. Telaşsız. Sanki biri bu gönderiyi günlerdir hazırlamış, sadece saatini beklemiş.'],
      [N, 'Fırın fotoğrafında, kulüp fotoğrafında hep bir telaş vardı. Bir düzeltme, bir gecikme. Bu gönderide hiçbiri yok. Aynı hesap, başka bir el mi?'],
      [N, 'Yorumlar. Hızlı. Çok hızlı. “Pansiyonun adını biliyorum.” “Huzur Pansiyon, iskelenin arkası.” “Babası bilmiyor muymuş?” “Vakfa ihbar edin.” “Köyünün gazetesine yazın.” Biri gazetenin telefon numarasını yazıyor. Biri vakfın.'],
      [N, 'Telefonun ekranı elinde ısınıyor. Odanın içinde ses yok. Pervazda Profesör. Ekin’in boş yatağı. Bu gönderiyi şu anda Kuzguncuk’ta, Saniye Hanım’ın evinde, bir telefon da okuyor olabilir. Ya da okumuyor. Umarsın ki okumuyor.'],
      [N, 'Gönderinin altında yüzlerce kalp. Yüzlerce yorum. Bir tanesi en üste çıkıyor, binlerce beğeniyle: “Babası buraya kadar gelmiş, ona kimse söylememiş. Asıl ayıp bu.”'],
      [N, 'Haydar Bey telefonuyla tek parmakla yazıyor. Fısıltı Kutusu’nu bilmiyor. Ama köyünden biri biliyor olabilir. Bir kuzen, bir komşu. Herkes herkese yollar. Sarp böyle demişti.'],
      [N, 'Saat 04:31. Telefonun çalıyor. Bilinmeyen bir sabit hat. Açıyorsun. Bir kadın sesi, yaşlı, telaşlı, arkada bir siren.'],
      [N, '“Huzur Pansiyon’dan arıyorum. Haydar Bey’in telefonunda sizin numaranız var, ‘İki yüz on dört’ diye kayıtlı. Haydar Bey düştü. Telefonuna bir şey geldi, köyden biri yollamış, okudu, kalktı, düştü. Ambulans aldı. Haydarpaşa’ya mı, Göztepe’ye mi, bilmiyorum.”'],
      [N, '“Elinde kahverengi bir zarf vardı. Ambulansta da bırakmadı. Sedyede, göğsünün üstünde. Görevliler almak istedi, vermedi.”', 'babama_verdi'],
      [N, '“Elinde bir simit poşeti vardı. Boş. Onu bile bırakmadı. Ne bilmiyorum, ne arıyordu, kimi bekliyordu. Siz biliyorsunuz galiba.”', '!babama_verdi']],
      gelecek: 'Haydar Bey hastanede. Fısıltı Kutusu babayı da buldu. Ekin’e kim haber verecek, ve bu gece hesabın arkasındaki el kime ait?' }
  }
};
