import { N } from '../_ortak.js';

// Fısıltı Kutusu · Bölüm 7: "Şafak Seferi"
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
    g00: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 7 · Şafak Seferi', on: [], next: 'g0', lines: [
      [N, 'Saat 04:50’de yurdun önündeki sokak lambalarının yarısı sönük. Bir çöp konteynerinin yanında iki kedi bir poşeti paylaşamıyor, telefonundaki taksi uygulaması da dönüp duruyor; bu saatte kimse kimseyi almak istemiyor, kediler bile.'],
      [N, 'Yangın merdiveninin kapısından çıkarken bu sefer arkana baktın. Danışmanın camında ışık yanıyordu ve camın arkasında bir topuz, bir kalem, bir siluet vardı: Nurten Abla. Başını kaldırmadı, ama kalemi bulmacanın üstünde bir an durdu.'],
      [N, 'Sonunda arka koltuğu yamalı, eski, sarı bir taksi geliyor. Altmışlarındaki şoförün radyosunda doksan sekiz nokta dört değil, bir türkü kanalı çalıyor. “Kadıköy iskelesi” diyorsun, şoför dikiz aynasından bakıp “İlk vapur mu?” diye soruyor ve başını sallıyorsun.'],
      [N, 'Şoför bir süre sessizce sürüyor, sonra köprüye çıkarken kendi kendine konuşur gibi anlatıyor: “Ben de gençken her sabah ilk vapura binerdim. Karşıda bir kız vardı. Bir yıl her sabah. Bir kere bile konuşmadım. Sonra evlendi. Ben de evlendim. Başkasıyla. İkimiz de.”'],
      [N, 'Köprünün üstünden şehir ışık ışık uzanıyor, Boğaz’ın siyahında bir tanker çok yavaş kuzeye ilerliyor. Şoför türkünün sesini açıp bir dize mırıldanıyor, sonra yeniden kısıyor.'],
      [N, 'Cebinde iki zarf, telefonunda Ekin’in mesajı. Bir hafta, iki zarf, bir defter, bir pasta, bir battaniye; hepsi şimdi gecenin en karanlık saatinde bir taksinin arka koltuğunda, tek bir mesajın ucunda duruyor.'],
      [N, 'Kadıköy’e inerken şoför seni aynadan bir kez daha süzüyor. “Kimi bekliyorsan, bu sefer konuş. Vapur her sabah kalkar ama insan her sabah aynı kalmaz.” Taksimetre bir rakam gösteriyor, şoför yarısını alıyor: “Öğrencisin. Belli.”'],
      [N, 'Taksiden inince iskelenin ışıkları, martıların ilk sesleri ve tuzla mazot karışımı deniz kokusu karşılıyor seni. Şoför camı indirip bir şey daha söylüyor ama türkü kelimeleri yutuyor; el sallayıp gidiyor.']] },

    g0: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Kadıköy iskelesinde saat 05:48 ve gökyüzü lacivertten griye dönüyor. Deniz siyah ve sakin; iskelenin hâlâ yanan ışıkları suyun üstüne uzun, sarı çizgiler çekiyor.'],
      [N, 'Turnikelerin önünde birkaç kişi var: elinde termosuyla bir temizlik görevlisi, oltalarını omuzlamış iki balıkçı, kucağında çocuğu uyuyan bir kadın ve gazetesini katlayıp bir bankta gözlerini kapatmış bir adam.'],
      [N, 'İlk vapur altıda Karaköy’e kalkıyor. Gişenin camında tarifeler asılı, arkasındaki görevli de en az senin kadar uykusuz, esniyor.'],
      [N, 'Cebinde “214” ve “Babama” var. Yangın merdiveni, taksi, köprü; gece hiç uyumadın, gözlerin yanıyor, ama her şey çok net, fazlasıyla uyanık.'],
      [N, 'Ekin’in “Yalnız gel” mesajını gece yüz kere okudun. Son görülme gizli, profil fotoğrafı yok; yalnızca bir numara ve bir cümle.'],
      [N, 'Ekin’in gittiği gece kapının önüne geçmiştin ve o seni hiç güç kullanmadan kenara çekip burada çözülmüyor demişti. Bu sabah, belki, başka bir yerde çözülüyor.', 'durdurdu'],
      [N, '“Dön ama, Profesör’ü sonsuza kadar sulayamam” demiştin. Ekin dönmedi, ama bir mesaj attı ve ilk cümlesi Profesör’dü.', 'birak'],
      [N, 'O gece Ekin’in avucuna bir şey bırakmıştın, atkını ya da şarj aletini. Bu sabah onu görürsen hâlâ avucunda mı olacak?', 'atki_verdi'],
      [N, 'Zarfı fırında yalnız açmıştın ve Ekin bunu Remzi Usta’dan biliyor. Bu sabahki davet belki o seçimin karşılığı.', 'zarf_aldi'],
      [N, 'Zarfı Haydar Bey’in eline vermiştin, o da sana geri vermişti. Ekin bunu bilmiyorsa bile bu sabah seni çağırdı.', 'zarf_haydar'],
      [N, 'Telefonunda başka mesajlar da var. Ilgaz gece ikide: “Barış’ın notunu düşünüyorum. Uyuyamıyorum. Sen de uyumuyorsun, biliyorum.” Sarp gece üçte: “Ceketin bende. Ne zaman istersen.” Haydar Bey gece dörtte, yalnızca bir martı fotoğrafı.'],
      [N, 'Henüz kimseye bir şey yazmadın. Saat 05:51, dokuz dakika var ve parmağın ekranın üstünde. Bir mesaj iki saniye sürer, ama her şeyi değiştirebilir. Ne yapacaksın?']],
      ipucu: 'Ekin “yalnız gel” dedi. Bu sözü tutmak Ekin’in güvenini kazandırır; bir başkasına haber vermek, bir başkasının güvenini.',
      choices: [
        { t: 'Telefonu cebine koy. Kimseye bir şey yazma. Yalnızsın.', to: 'g1', set: 'yalniz_geldi', guven: { ekin: +1 } },
        { t: 'Ilgaz’a yaz: “Kadıköy iskelesi. Bir şey olursa diye. Gelme.”', to: 'g1', set: 'ilgaz_haber', guven: { ilgaz: +1, ekin: -1 } },
        { t: 'Haydar Bey’e yaz: “Bugün size bir haber getirebilirim. Pansiyonda kalın.”', to: 'g1', set: 'haydar_haber' }] },

    g1: { set: 'iskele', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Telefonu cebine koyuyorsun ve ekran kararıyor. İskelenin ışıkları bir bir sönmeye başlıyor; sabah geliyor ve elektrik ona kibarca yer açıyor.', 'yalniz_geldi'],
      [N, 'Yazıyorsun ve Ilgaz on saniye içinde cevap veriyor: “Tamam. Gelmiyorum. Ama telefonum açık. Hep açık.” Ardından bir mesaj daha: “Dikkat et.” Telefonu cebine koyarken içinde bir şey hafifliyor, bir şey ağırlaşıyor.', 'ilgaz_haber'],
      [N, 'Yazıyorsun ve Haydar Bey bir dakika sonra, tek parmakla, harfleri yan yana düşmüş bir cevap gönderiyor: “Bekliyorum. Hep beklerim.” Altında pansiyonun penceresinden çekilmiş bir martı fotoğrafı.', 'haydar_haber'],
      [N, 'Saat 05:56’da gişenin camının önünde biri duruyor; bilet almıyor, sadece duruyor ve sırtı sana dönük.'],
      [N, 'Gri bir kapüşonlu, kapüşon başında, kot, spor ayakkabılar. Ayakkabılardan birinin bağcığı farklı renkte, kahverengi; Haydar Bey’in ayakkabısındaki bağcıkla aynı renk.'],
      [N, 'Sırtındaki çanta, o gece yatağın üstünde yavaş yavaş doldurulan çanta; şimdi daha boş görünüyor, ya da sen daha dolu görmeyi bekliyordun.'],
      [N, 'Kalbin göğsünde, yürüyorsun ve adımların iskelenin tahtalarında yankılanıyor. Gri kapüşon dönmüyor, ama omuzları kıpırdıyor; duydu.'],
      [N, 'Üç adım kala dönüyor.'],
      [N, 'Ekin; daha zayıf, elmacık kemikleri daha belirgin, gözlerinin altı daha koyu. Saçları kısalmış, biri, belki kendisi, makasla düzensizce kesmiş. Ama gülümsemesi aynı, hızlı ve şaşırtıcı derecede sıcak; bir saniye sonra da aynı hızla kayboluyor.'],
      [N, 'Boynunda senin atkın var, ya da elinde kablosu parmaklarına dolanmış bir şarj aleti; o gece verdiğin şey hâlâ onda.', 'atki_verdi'],
      [N, 'Elinde iki kâğıt bardak çay var ve birini sana uzatıyor; seninkine bir şeker atmış. Bir kere sormuştu, bir daha hiç sormadı.'],
      ['ekin', 'Profesör nasıl?'],
      [N, 'Sesi çatlak; bir haftadır az konuşmuş, ya da çok ağlamış birinin sesi, belki ikisi birden.'],
      [N, 'Bardağı alırken parmakların onunkine değiyor ve Ekin’in parmakları soğuk. Bir fırının sıcağından çıkmış birinin değil, sabahın soğuğunda uzun süre beklemiş birinin parmakları.'],
      [N, 'Ellerinde un izi yok, bir haftadır hamur yoğurmamış. Ama tırnaklarının dibinde başka bir şey var, toprak; belki Saniye Hanım’ın bahçesinden, Kuzguncuk’un küçük, eğimli bahçelerinden, saksılardan.'],
      [N, 'Kapüşonlunun cebinden üstünde küçük, plastik bir kaktüs olan bir anahtarlık sarkıyor, Profesör’ün minyatürü. Ekin fark edip utanır gibi cebine geri itiyor.'],
      [N, 'Gişedeki görevli esnemeyi bırakıp size bakıyor, sonra kayıtsızca bilet makinesine dönüyor. Bu iskelede her sabah birileri birilerine kavuşuyor ve görevli hepsini çoktan görmüş.'],
      [N, 'Vapurun düdüğü çalıyor, altıya iki var. Ekin önce vapura, sonra sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir haftadır aradığın kişi karşında. İlk tepkin, Ekin’in bu sabah sana ne kadarını anlatacağını belirleyebilir.',
      choices: [
        { t: 'Çayı bırak. Sarıl.', to: 'g1b', set: 'ekin_sarildi', guven: { ekin: +1 } },
        { t: '“Neredeydin? Baban bir haftadır seni arıyor. Ben bir haftadır seni arıyorum.”', to: 'g1b', set: 'ekin_kizdi', guven: { ekin: -1 } },
        { t: '“Profesör iyi. Ama seni soruyor. Şapkası hep yamuk, düzeltecek biri lazım.”', to: 'g1b', set: 'ekin_profesor', guven: { ekin: +1 }, toast: 'Ekin bir saniyeliğine gerçekten güldü.' }] },

    g1b: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Çay bardağı iskelenin tahtalarına düşüp devriliyor ama umurunda değil, Ekin’e sarılıyorsun. Ekin önce kaskatı, sonra bir şey çözülüyor; çenesini omzuna dayıyor, nefesini tutup uzun uzun bırakıyor. “Biliyorum. Biliyorum” diyor, ama neyi bildiğini söylemiyor.', 'ekin_sarildi'],
      [N, 'Ekin’in yüzü bir an kapanıyor, sonra açılıyor ama daha yorgun. “Haklısın. Bir haftadır. Biliyorum” diyor ve çayından bir yudum alıyor. “Vapura binelim. Kızgınlığını denizde bırak. Deniz tuzlu, kızgınlık tuzlu, kimse fark etmez.”', 'ekin_kizdi'],
      [N, 'Ekin başını geriye atarak bir saniyeliğine gerçekten gülüyor, sonra gülmek yasakmış gibi eliyle ağzını kapatıyor. “Şapkasını sen düzeltme. O yamuk olmayı seviyor. Profesör o. Ciddiye alınmak istemiyor.”', 'ekin_profesor'],
      [N, 'Vapurun salonunda ahşap sıralar var. Kapının yanındaki sırada çantası kucağında, kulaklığı takılı bir öğrenci oturuyor; çantanın askısında sizin fakültenin rozeti.'],
      [N, 'Ekin onu görmüyor, sen görüyorsun. Öğrenci başını kaldırıp Ekin’e bir saniye fazla uzun bakıyor, sonra telefonunda bir şey açıp kaydırıyor ve yeniden Ekin’e bakıyor.'],
      [N, 'Fısıltı Kutusu’nun gönderilerinde Ekin’in fotoğrafı yoktu, ama yorumlarda vardı; biri uzun saçlı, gülümseyen kayıt fotoğrafını bulup yüklemişti. Bu Ekin’in saçları kısa, ama gözler aynı.'],
      [N, 'Öğrenci telefonunu yavaşça kaldırıyor, kamerası açık. Görünmemek için parlaklığı kısmış, ama vapurun camında ekranın yansıması var ve kadrajda Ekin duruyor.'],
      [N, 'Ekin hâlâ görmüyor, uzaklaşan Kadıköy’e bakıyor; elleri çay bardağının etrafında, babasının pastayı tuttuğu gibi.'],
      [N, 'Bir hafta önce Moda’da bir banka oturmuştun ve deniz tarafından biri seni çekmişti; altı bin kişi gördü, fırının adresi yayıldı. Bir deklanşör sesi bir hayatı ne kadar değiştirebilir?'],
      [N, 'Öğrencinin parmağı ekranın üstünde bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir kamera, bir yüz, bir saniye. Ekin’i korumanın birden fazla yolu var; her biri bir başkasıyla da bir şey yapar.',
      choices: [
        { t: 'Kalk, öğrenciyle Ekin’in arasına otur. Sırtını kameraya ver.', to: 'g2', set: 'kamera_kapat', guven: { ekin: +1 } },
        { t: 'Öğrencinin yanına git: “Bir saniye. Çekmeden önce: sen de bir şey saklıyor musun?”', to: 'g2', set: 'kamera_yuzles' },
        { t: 'Hiçbir şey yapma. Belki çekmeyecek.', to: 'g2', set: 'kamera_bos', guven: { ekin: -1 } }] },

    g2: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Sıra değiştirip Ekin’in önüne, öğrencinin görüş açısına oturuyorsun, sırtın kameraya dönük. Ekin önce şaşırıyor, sonra anlıyor; hiçbir şey demiyor ama masanın altında senin elini bulup bir kez sıkıyor. Öğrenci telefonunu indirip iç çekiyor ve kulaklığını düzeltiyor.', 'kamera_kapat'],
      [N, 'Öğrencinin yanına oturup telefonuna bakmadan soruyorsun. Öğrenci kızarıyor, “Ne?” diyor, telefonunu indiriyor. “Ben sadece...” deyip susuyor, sonra “Benim de var. Herkesin var” diyor. Telefonunu çantasına koyuyor ve bir sonraki iskelede, inmesi gerekmediği hâlde iniyor.', 'kamera_yuzles'],
      [N, 'Hiçbir şey yapmıyorsun ve öğrencinin parmağı ekrana dokunuyor. Deklanşör sesi kapalı ama Ekin bir şey hissedip başını çeviriyor, öğrenciyi ve telefonu görüyor. Hiçbir şey demeden kapüşonunu başına geçirip pencereye dönüyor; yeniden konuşmaya başlaması uzun sürüyor.', 'kamera_bos'],
      [N, 'İlk vapurun salonu neredeyse boş; ahşap sıralar cilalı ve soğuk, pencereler buğulu. Çaycı tezgâhındaki semaver kaynıyor ama çaycı henüz kimseye çay dağıtmıyor, önce kendi çayını içiyor, ki bu da bir tür adalet.'],
      [N, 'En arkadaki sıraya oturuyorsunuz, Ekin pencere tarafında. Kapüşonunu indirdiğinde saçlarının gerçekten kısa olduğunu görüyorsun; makas izleri, bir yerde neredeyse kafa derisine kadar inmiş.'],
      ['ekin', 'Kendim kestim. Ayna yoktu. Usta’nın fırınında bir teneke vardı, ona baktım. Sen gelmeden önce bir kuaföre gidecektim. Gitmedim. Para.'],
      [N, 'Vapur iskeleden ayrılıyor ve motorun titreşimi sıraların içinden geçiyor. Pencerede Kadıköy uzaklaşıyor, Haydarpaşa’nın kuleleri griliğin içinde duruyor.'],
      ['ekin', 'Annem geçen şubat hastalandı. Böbrek. Diyaliz. Babam o ay fabrikadan çıkarıldı. Kırk yaşından sonra kimse işe almıyor bizim orada. Burs geliyordu. Ben bursu eve yolladım. Yetmedi. Nisanda kaydımı dondurdum, Moda’daki fırını buldum, gece vardiyası. Ödemelerin üstüne bir de ilaç parası.'],
      [N, 'Bunu çok düz anlatıyor, bir tarif okur gibi. Bir yıldır kafasının içinde bu cümleleri defalarca kurmuş olmalı, hiç kimseye söylemeden.'],
      [N, 'Çaycı sonunda tepsiyle sıraların arasında dolaşmaya başlıyor. Sizin sıraya gelince Ekin’e bakıp bir an duraklıyor, sonra para almadan iki bardak bırakıyor: “İlk vapurun çayı ikram.” Yalan, ama güzel bir yalan.'],
      [N, 'Ekin bardağın buharını yüzüne tutup gözlerini kapatıyor. “Saniye Hanım’ın evinde çay hep açık. Nurten Abla’nınkinden de açık. İki kız kardeş, iki ayrı çay.”'],
      ['ekin', 'Burs gelmeye devam etti. Vakfa söylemedim. Söylesem keserlerdi, söylemesem çalmış olurdum. Ben de hiç dokunmadım. Ayrı bir hesap. Kart yok. Fırından vakfa geri ödemeye başladım. Kendi kendime. Defter. Sen gördün.'],
      [N, 'Mavi defter geliyor gözünün önüne; kırmızı satırlar, “Benim değil”, kırk bir hafta.', 'defter_foto'],
      [N, 'Mavi defter kapalı, lastikli, masanın köşesinde tam yerinde duruyor; Ekin döndüğünde bıraktığı gibi bulacak.', 'defter_kapali'],
      ['ekin', 'Gittiğim gece fırına gittim. İki gece arkada uyudum. Üçüncü gece... Danışmayı aradım. Fırının telefonundan. Başka kimseyi arayamazdım. Annemi arayamam, babamı arayamam. Nurten Abla’yı aradım.'],
      [N, 'İçinde bir şey yerinden oynuyor. Nurten Abla, kalemi topuzunda; ben uyumuyordum, kart okuttu, çıktı diyen ve raporuna yalnızca saati yazan Nurten Abla.'],
      ['ekin', 'Nurten Abla’nın kız kardeşi Kuzguncuk’ta oturuyor. Saniye Hanım. Yalnız. Bir yıldır kimseyle konuşmamış. Nurten Abla beni ona yolladı. Bir anahtar, bir adres. “Kimseye söyleme” dedi. “Ben de söylemem. Sorarlarsa sadece saati söylerim.”'],
      [N, 'Raporuna yalnızca saati yazmasını sen istemiştin ve o saat yalan söylemez demişti. Saat yalan söylemedi; ama Nurten Abla saatten fazlasını biliyordu.', 'rapor_etme'],
      [N, 'Nurten Abla sana Ekin’in geçen nisanki kayboluşunu, annesinin hastalığını anlatmıştı. O zaman da biliyordu; hep biliyordu.', 'nurten_gecmis'],
      [N, 'Vapur denizin ortasında, pencerede Sarayburnu beliriyor. Ekin çay bardağını iki eliyle tutup sana dönüyor: “Sor. Bir şey sor. Bir tane. Cevap vereceğim.” Ne soracaksın?']],
      ipucu: 'Ekin bir soruya cevap verecek. Hangisini sorduğun, bu hikâyenin hangi düğümünün önce çözüleceğini belirler.',
      choices: [
        { t: '“O gece Fısıltı’ya seni kim yazdı? Biliyor musun?”', to: 'g3', set: 'ekin_ihbar' },
        { t: '“Vakıf bunu öğrendi. Belge istedi. Ne yapacaksın?”', to: 'g3', set: 'ekin_borc', guven: { ekin: +1 } },
        { t: '“Baban. Ona ne zaman söyleyeceksin?”', to: 'g3', set: 'ekin_baba', guven: { ekin: -1 } }] },

    g3: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ekin uzun süre pencereye bakıyor. “Kim yazdı bilmiyorum. Ama kimin bildiğini biliyorum. Bir kişi gördü beni. Bir sabah, saat beş. Fırına ekmek almaya gelmişti. Dünden kalan ekmekten, ucuz olandan. Önlüğüm üstümdeydi. Bana baktı. Ben ona baktım.”', 'ekin_ihbar'],
      [N, '“Telefonu elindeydi. Yüzüne tutuyordu, bir şey çekiyordu, bir hikâye galiba. Beni görünce telefonu indirdi. Hemen. Korktu. Ben korkmadım. Ben sadece günaydın dedim. O cevap vermedi. Bir hafta sonra Fısıltı yazdı.”', 'ekin_ihbar'],
      [N, '“Kim olduğunu söylemeyeceğim” diyor Ekin, “Çünkü emin değilim. Çünkü o kişi de bir şey saklıyordu. Benim gibi. Beni yazdıysa korktuğu için yazdı. Korkan birini yazmayacağım. Ben bunu yapmam.”', 'ekin_ihbar'],
      [N, 'Ekin başını sallıyor. “Biliyorum. Sarp söyledi. Bir şekilde öğrendim, sorma.” Cebinden katlanmış bir hesap kâğıdı çıkarıyor: “Kalan borç. Fırınla kırk bir hafta. İki işle yirmi. Ocakta dilekçe verirsem ve vakıf beklerse, mezun olmadan biter. Beklemezse...” Kâğıdı katlıyor: “Beklemezse beklemez.”', 'ekin_borc'],
      [N, 'Ekin’in yüzü kapanıyor. “Ne zaman mı? Üç metre. İskelede üç metreyi yürüyemedim. Bir yıldır her pazar burs yattı baba dedim. Ne zaman söyleyeceğim? Bilmiyorum. Belki hiç.” Pencereye dönüyor: “Bunu sorduğun için sana kızmıyorum. Sadece cevabım yok.”', 'ekin_baba'],
      [N, 'İçerisi çok sıcak geldiği için Ekin dışarı çıkmak istiyor ve güvertede, vapurun kıç tarafında korkuluğun yanında duruyorsunuz. Martılar dümen suyunda dönüyor, köpüğün içine dalıp çıkıyor.'],
      [N, 'Ekin cebinden yarım bir simit çıkarıp bir parça koparıyor ve havaya atıyor; bir martı havada kapıyor. Ekin gülümsüyor, babasının iskeledeki gülüşünün aynısıyla, ve ikisi de bunu bilmiyor.'],
      ['ekin', 'Babam da martılara simit atıyordu. İskelede. Gördüm. Bir parçayı atmadan önce bir saniye bekliyordu. Hep öyle yapar. Tavuklara yem atarken de. Yere düşmesin diye.'],
      [N, 'Cebindeki kahverengi zarfın, bandı hâlâ yapışık “Babama”nın köşesi ceketinin içinden seni dürtüyor.'],
      [N, 'Ekin zarfın senin cebinde olduğunu biliyor; gözü bir an cebine, sonra denize kayıyor.'],
      [N, 'Zarfı Haydar Bey’in yanında açmıştın ve Haydar Bey “Babama” kelimesini gördü; Ekin bunu Remzi Usta’dan duymuş olmalı. “Babam gördü mü?” diye sormamak için dişlerini sıkıyor.', 'zarf_birlikte'],
      [N, 'Haydar Bey’e zarfı gösterip vermemiş, Ekin bunu size kendisi verecek demiştin. Remzi Usta her şeyi anlattığı için Ekin bunu da biliyor; yüzünde hem minnet hem korku var.', 'babama_sakla'],
      ['ekin', 'O zarfı dün gece yazdım. Saniye Hanım’ın mutfağında. Dört kere yazdım. Dördüncüsünü zarfa koydum. Ne yazdığımı hatırlamıyorum. Hatırlamak istemiyorum.'],
      [N, 'Güvertenin öbür ucunda bir adam balık yemi atınca martılar ona dönüyor, sonra yine size. Biri korkuluğa, Ekin’in elinin yanına konup parmaklarına bakıyor; Ekin kıpırdamıyor ve martı havalanıyor.'],
      ['ekin', 'Köyde bir karga vardı. Kanadı kırık. Ona Profesör dedim. Gözlüklü gibi bakıyordu. İyileşince gitti. Hiç dönmedi. Kaktüse aynı adı koydum çünkü kaktüs gidemez. Saçma.'],
      [N, 'Rüzgâr Ekin’in kısa saçlarını dağıtıyor. Elini cebine sokup bir şey arıyor, bulamıyor; belki bir kalem, üç renkli kalemlerinden biri.'],
      [N, 'Ekin korkuluğun üstüne parmağıyla bir çan eğrisi çiziyor, ortasına bir nokta, en ucuna bir nokta koyuyor. “Sarp en uçta. Ben ortada sanıyordum kendimi. Meğer ben de uçtaymışım. Öbür uçta.”'],
      [N, 'Vapur Karaköy’e yaklaşırken Galata Kulesi grinin içinden beliriyor. Ekin zarfın durduğu cebine bakıyor. Ne yapacaksın?']],
      ipucu: 'Ekin sana bir karar bırakmıştı. Şimdi karşında. Zarfı ona geri vermek, sözüne sadık kalıp saklamak ya da onu bugün babasına doğru itmek; hepsi Ekin’le aranızdaki bağı değiştirir.',
      choices: [
        { t: 'Zarfı çıkar, Ekin’in eline koy: “Bu senin. Sen ver. Ne zaman istersen.”', to: 'g4', set: 'zarf_geri', guven: { ekin: +1 } },
        { t: 'Zarfı cebinde tut: “Bana bıraktın. Zamanı gelince ben vereceğim. Söz.”', to: 'g4', set: 'zarf_tut' },
        { t: '“Bugün ver. Baban iskelede. Üç metre. Ben yanında yürürüm.”', to: 'g4', set: 'baba_bugun', guven: { ekin: -1 } }] },

    g4: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Zarfı Ekin’in avucuna koyuyorsun. Ekin bir süre ona bakıp kapüşonlunun cebine sokuyor ve elini cebin üstüne bastırıyor. “Ağır. Senin cebinde daha hafifti galiba.”', 'zarf_geri'],
      [N, 'Zarf cebinde kalıyor ve Ekin başını sallıyor. “Söz. Sen sözlerini tutuyorsun. Bunu biliyorum. Bağcıktan beri” diyor ve bir martıya bir parça simit daha atıyor.', 'zarf_tut'],
      [N, 'Ekin’in yüzü bembeyaz oluyor. “Bugün mü?” diyor, çok küçük bir sesle, “Ben... Bugün değil. Lütfen.” Korkuluğu iki eliyle, eklemleri beyazlayana kadar sıkıyor, sonra yavaşça bırakıyor. “Belki. Belki bugün. Bilmiyorum.”', 'baba_bugun'],
      [N, 'Vapur Karaköy’e yanaşıyor, kimse inmiyor; halatlar atılıp çözülüyor, birkaç kişi biniyor ve vapur Kadıköy’e geri dönüyor. Ekin bunu biliyordu, bileti gidiş dönüş almış.'],
      [N, 'Ekin bir süre sessiz kalıyor, sonra sana dönüyor ve gözlerinde o eski oda arkadaşı bakışı beliriyor; akşam yediyle on bir arasındaki o oda arkadaşlığı.'],
      ['ekin', 'Benim hikâyemi dinledin. Ben de seninkini merak ediyorum. Saniye Hanım’ın evinde Fısıltı’yı okudum. Hepsini. Senin hakkında da yazmışlar. Sarp. Bir de pencereye çakıl atan biri. Sekiz yıllık mektuplar.'],
      [N, 'Gülümsüyor ve bu sefer gülümseme kaybolmuyor. Bir haftadır ilk kez kendi hayatından başka birinin hayatına bakıyor.'],
      ['ekin', 'Sarp iyi biridir. Kötü bir öğrencidir ama iyi biridir. Kimse dinlemezken konuşur. Çakıl atan çocuğu tanımıyorum. Ama sekiz yıl bir şey saklayan biri, bir şeyi gerçekten saklamayı bilir. Bu da bir şeydir.'],
      [N, 'Kuzey Gecesi’nde Sarp’ın kabinine çıkıp elini tutmuştun. Ekin bunu bilmiyor olabilir, ama yüzüne bakıp bir şey okuyor.', 'dans_sarp'],
      [N, 'Kuzey Gecesi’nde Ilgaz’ı pistin ortasına çekmiştin, biri sekiz yıl diye bağırmış, Ilgaz gülmüştü. Ekin bunu bilmiyor, ama senin yüzün biliyor ve yüzler pek iyi sır tutmaz.', 'dans_ilgaz'],
      [N, 'Kaldırımda ceketini Sarp’ın omuzlarına koymuştun, ceket hâlâ onda; bu sabah sana ceketin bende diye yazdı.', 'sarp_teselli'],
      ['ekin', 'Sana bir şey sorayım. Ben bir hafta boyunca tek bir soruyu düşündüm, “Ben kimim?” Sen bu bir haftada başka bir soru düşündün galiba. Sen kimi seçtin?'],
      [N, 'Vapurun bacasından yükselen duman rüzgârda yatay uzanıyor. Galata’nın arkasından güneş bir an çıkıp bir bulutun arkasına giriyor; Ekin dirseklerini korkuluğa dayamış, çenesini avuçlarına koymuş, bir dersi dinleyen bir öğrenci gibi.'],
      [N, 'Rüzgâr sözcükleri alıp martılara götürüyor. Ekin bir sınav kâğıdındaki son soruya bakar gibi gözlerini senin gözlerine dikmiş, cevabını bekliyor. Ne diyeceksin?']],
      ipucu: 'Ekin bunu kimseye söylemeyecek. Ama sen söylediğin anda, kendi içinde bir şey yerine oturacak.',
      choices: [
        { t: '“Sarp. Galiba. Kimse dinlemezken konuşan biri.”', to: 'g5', set: 'ekin_sarp', guven: { sarp: +1 } },
        { t: '“Ilgaz. Galiba. Sekiz yıl bekleyen biri.”', to: 'g5', set: 'ekin_ilgaz', guven: { ilgaz: +1 } },
        { t: '“Kimseyi. Şu an seni seçtim. Bir oda arkadaşını.”', to: 'g5', set: 'ekin_kimse', guven: { ekin: +1 } }] },

    g5: { set: 'iskele', mood: 'safak', on: ['ekin', 'haydar'], lines: [
      [N, 'Ekin gülüyor. “Kötü bir öğrenci. Ama iyi bir ses” diyor, sonra ciddileşiyor: “Ona söyle, finalden yetmiş alsın. Ben söylüyorum de.” Simidin son parçasını martılara atıyor.', 'ekin_sarp'],
      [N, 'Ekin yavaşça başını sallıyor. “Sekiz yıl. Ben bir yıl saklayamadım bir şeyi. O sekiz yıl saklamış. Ona dikkat et. Bir şeyi o kadar uzun saklayan biri, onu verdiği gün çok kırılgandır.”', 'ekin_ilgaz'],
      [N, 'Ekin bir şey demiyor, sonra omzunu hafifçe senin omzuna yaslıyor. “Kötü bir seçim. Ben kaçan biriyim. Ama teşekkür ederim” diyor ve omzunu çekmiyor. Vapur Kadıköy’e yaklaşıyor.', 'ekin_kimse'],
      [N, 'Vapur Kadıköy iskelesine yanaşırken güneş çoktan doğmuş. İskele artık kalabalık; işe gidenler, okula gidenler ve simitçinin tablasının önünde uzayan bir kuyruk var.'],
      [N, 'Ekin vapurun kapısının önünde, inen kalabalığın arasında kapüşonunu başına geçiriyor; sen yanındasın. Halatlar bağlanıyor, rampa iniyor.'],
      [N, 'Ekin’in elleri kapüşonlunun cebinde bir şeyi sıkıyor, ya zarfı ya kendi yumruğunu. Rampanın demirleri ayaklarınızın altında takırdıyor.'],
      [N, 'Ve iskelenin ucunda, her sabah olduğu gibi, kahverengi bir ceket ve kırlaşmış bir bıyık duruyor; bir elinde simit, öbüründe boş bir poşet. Martılara simit atıyor ve her parçadan önce bir saniye bekliyor.'],
      [N, 'Ona pansiyonda kalmasını yazmıştın, o da hep beklerim demişti. Beklememiş; ya da beklemeyi her sabahki gibi iskelede yapmayı seçmiş.', 'haydar_haber'],
      [N, 'Simitçinin tablasının önündeki kuyrukta bir çocuk annesinin elini çekiştirip martıları gösteriyor. Bir vapur daha yanaşıyor ve düdüğü iskelenin bütün tahtalarını titretiyor.'],
      [N, 'Ekin rampanın ortasında donuyor. Arkasından biri “Pardon” deyip yanından geçiyor, ama Ekin kıpırdamıyor; gözleri iskelenin öbür ucunda, belki on beş metre ötede, babasında.'],
      [N, 'Haydar Bey başını kaldırmıyor, martılara bakıyor. Bir martı simidi havada kapınca yalnız başına, bir martıya gülüyor.'],
      [N, 'Ekin’in nefesi hızlanıyor. Elini cebine, zarfın olduğu ya da olmadığı cebe sokuyor; eli boşlukta bir şey arıyor.'],
      [N, 'Zarf Ekin’in cebinde ve Ekin elini cebinin üstüne çok sıkı bastırıyor; zarfın köşesi kapüşonlunun kumaşından belli oluyor.', 'zarf_geri'],
      [N, 'Ona bugün ver, ben yanında yürürüm demiştin. Ekin sana bakıyor ve gözlerinde bir soru var: şimdi mi, gerçekten mi?', 'baba_bugun'],
      ['ekin', 'Üç metre değil bu. On beş metre. Beş kere üç metre.'],
      [N, 'Haydar Bey’in poşetinde son birkaç parça kalmış; her parçayı bir saniye tutup bırakıyor. Ekin onun ellerine bakarken bir şey hatırlıyor: köyde, tavukların yanında, aynı eller.'],
      [N, 'Ekin dudaklarını ısırıyor, bir şey söyleyecek gibi; “Baba” kelimesinin ilk harfi dudaklarında kalıyor ama ses çıkmıyor.'],
      [N, 'Kalabalık ikinizi rampanın sonuna, iskelenin tahtalarına itiyor. Haydar Bey hâlâ bakmıyor; bir martı daha, bir parça daha. Ekin’in eli senin koluna yapışıyor. Ne yapacaksın?']],
      ipucu: 'Bir baba ve bir çocuk arasında on beş metre. Ekin’i itmek, yanında yürümek ya da onu bu anın dışına çıkarmak; Ekin’in bu yürüyüşü ne zaman ve nasıl yapacağını değiştirir.',
      choices: [
        { t: 'Ekin’in sırtına elini koy, hafifçe it: “Git. Şimdi. Ben buradayım.”', to: 'g6', set: 'ittin', guven: { ekin: -1 } },
        { t: 'Ekin’in elini tut. Birlikte, yavaşça, iskelenin ucuna doğru yürü.', to: 'g6', set: 'birlikte_yurudu', guven: { ekin: +1 } },
        { t: 'Kalabalığın arasına gir, Haydar Bey’in görüşünü kapat: “Ekin, şimdi git. Ben ona bakarım.”', to: 'g6', set: 'kacirdin', guven: { ekin: +1 } }] },

    g6: { set: 'iskele', on: ['haydar'], lines: [
      [N, 'Elini Ekin’in sırtına koyup hafifçe itiyorsun. Ekin bir adım, iki adım atıp duruyor ve sana dönüyor; gözlerinde bir şey kırılıyor. “Sen de mi?” diyor ve ters yöne, kalabalığın içine, çarşıya doğru koşuyor. Gri kapüşon bir an görünüyor, sonra yok.', 'ittin'],
      [N, 'Ekin’in elini tutup birlikte yürüyorsunuz; bir adım, iki, beş, yedi. Ekin’in eli elinin içinde titriyor ve sekizinci adımda duruyor. “Yapamıyorum. Bugün değil” diye fısıldıyor, elini bırakıp geri dönüyor. Kaçmıyor, yürüyor; kalabalığın içinde kayboluyor.', 'birlikte_yurudu'],
      [N, 'Kalabalığın arasına, Haydar Bey’le Ekin’in arasına giriyorsun ve arkana bakmıyorsun. Ekin’in adımlarının uzaklaştığını duyuyorsun; bir el bir an omzuna dokunup sıkıyor, bırakıyor. Teşekkür. Sonra gidiyor.', 'kacirdin'],
      [N, 'Haydar Bey başını kaldırıp seni görüyor ve yüzü aydınlanıyor. Sonra arkana, kalabalığa bakıyor; gözleri bir an gri bir şeye takılıp kısılıyor, sonra bırakıyor. Bu şehirde bir sürü gri kapüşonlu var.'],
      ['haydar', 'Günaydın yavrum. Erken kalkmışsın. Vapurdan mı geliyorsun? Martılar bugün çok aç. Ekin’den haber var mı?'],
      [N, 'Simidin son parçasını sana uzatıyor; martılar için mi senin için mi, belli değil. Alıyorsun, hâlâ ılık.'],
      [N, 'Haydar Bey’in yüzünde bir şey görmüş ama ne gördüğünü bilmeyen birinin ifadesi var; bir rüyadan uyanıp son sahneyi hatırlamaya çalışan birinin.'],
      ['haydar', 'Az önce bir an... Neyse. Gözlerim yaşlandı. Her gri şeyi Ekin sanıyorum. Dün bir çöp poşetini Ekin sandım. Güldüm sonra. Bu şehirde çok gri var.'],
      [N, 'Ya Ekin’in avucundaki, ya senin cebindeki zarf; on beş metre, sekiz adım ve bir bugün değil.'],
      [N, 'Bir martı Haydar Bey’in omzunun üstünden, kanadı neredeyse kulağına değecek kadar yakından geçiyor ve Haydar Bey irkilmiyor bile. Bir haftada martılara alışmış, ya da bir haftada her şeye.'],
      ['haydar', 'Bu sabah bir rüya gördüm. Ekin küçük, ben genç. Köyün yolunda yürüyoruz. Ekin önden koşuyor. Ben “Yavaş” diyorum. Ekin dönüp “Baba, sen hızlan” diyor. Uyandım. Hızlanamadım.'],
      [N, 'Haydar Bey simit poşetini katlayıp cebine koyuyor. Martılar hâlâ başının üstünde dönüyor, poşetin boş olduğuna inanmıyorlar.'],
      [N, 'Cebinde kahverengi zarfın köşesi duruyor ve Haydar Bey’in gözleri senin yüzünde, Ekin’den haber bekliyor. Ne diyeceksin?', 'zarf_tut'],
      [N, 'Zarf artık Ekin’in cebinde, seninkinde yalnızca bir simit parçası var. Haydar Bey’in gözleri senin yüzünde, Ekin’den haber bekliyor. Ne diyeceksin?', '!zarf_tut']],
      ipucu: 'Haydar Bey bir şey sezdi. Ona doğruyu söylemek, susmak ya da Ekin’in mektubunu şimdi vermek; bu babanın bu haftayı nasıl bitireceğini değiştirir.',
      choices: [
        { t: '“Ekin’i gördüm. Az önce. İyi. Saçlarını kesmiş. Size gelecek.”', to: 'g7b', set: 'haydar_gordum', guven: { ekin: -1 } },
        { t: '“Haber yok. Ama yakın. Hissediyorum.”', to: 'g7b', set: 'haydar_soyleme', guven: { ekin: +1 } },
        { t: 'Kahverengi zarfı çıkar, uzat: “Ekin bunu size yazdı.”', to: 'g7b', set: 'babama_verdi', if: 'zarf_tut', guven: { ekin: -1 }, toast: 'Haydar Bey zarfı iki eliyle aldı.' }] },

    g7b: { set: 'sokak', on: ['sarp'], lines: [
      [N, 'Haydar Bey’in yüzü bir an kımıldamıyor, sonra elini ağzına götürüyor. “Gördün mü? Şimdi mi? Burada mı?” Kalabalığa dönüp her yüze bakıyor. “Saçlarını mı kesmiş?” Gülüyor ve ağlıyor, ikisini aynı anda, hangisi olduğunu bilmeden. “Gelecek. Gelecek. Tamam. Ben beklerim.”', 'haydar_gordum'],
      [N, 'Haydar Bey başını sallıyor. “Hissediyorsun. Ben de. Bu sabah martılar farklıydı” diyor, şaka gibi, ama gözleri kalabalığın içinde gri bir şeyi aramayı sürdürüyor. Pansiyona dönerken iki kez arkasına bakıyor.', 'haydar_soyleme'],
      [N, 'Haydar Bey zarfı iki eliyle alıp üstündeki kelimeye bakıyor, bandına dokunuyor ama açmıyor, göğsüne bastırıyor. “Burada açmam. Pansiyonda. Yalnız. Ekin de benim önümde ağlamaz. Ben de onun mektubunun önünde ağlamam.” Zarf göğsünde, yavaş yavaş gidiyor.', 'babama_verdi'],
      [N, 'Saat on birde Kadıköy çarşısının girişindesin. Kitapçıların önünde sergiler, bir sahafın kapısında eski plaklar var; bir çocuk balonunu kaçırıyor ve balon iki binanın arasında elektrik tellerine takılıyor, şehir bugün kimseye bir şeyi kolay kolay geri vermiyor.'],
      [N, 'Telefonun titriyor, Sarp: “Kadıköy’deyim. Babamın ofisi burada. Bir toplantı, bana bir şey söyleyecekmiş. Kafamı boşaltmak için yürüyorum. Sen neredesin? Ceketin elimde.”'],
      [N, 'On dakika sonra Sarp elinde katlanıp bir poşete konmuş ceketinle sahafın önünde beliriyor. Kendi lacivert ceketini giymiş ama yakası yamuk; uykusuz, gözlerinin altı koyu.'],
      ['sarp', 'Ceketin. Temiz. Kuru temizlemeciye verdim. Saçma, biliyorum. Bir gece kaldırımda omzuma kondu diye kuru temizleme. Ama öyle hissettim.'],
      [N, 'Poşeti alıyorsun. Ceketinin cebinde bir kâğıt olduğunu hissediyorsun ama çıkarmıyorsun.'],
      ['sarp', 'Kitabın son sayfasını açtım. Ekin’in notunu. Bütün gece o sayfaya baktım. Sonra ilk bölümü baştan çalıştım. Ortalamadan üç sapma uzakta olan, isterse ortalamaya gelirmiş. Ben ortalamaya gelmek istiyorum. Sadece bir kere.'],
      [N, 'Kitabın son sayfasındaki notu ona kaldırımda sen hatırlatmıştın: geçeceksin, ben söylüyorum.', 'sarp_not'],
      [N, 'Vapurda Ekin’e Sarp’ı seçtiğini söylemiştin ve Ekin ona söyle, finalden yetmiş alsın, ben söylüyorum de demişti. Şimdi o mesaj ağzında duruyor.', 'ekin_sarp'],
      [N, 'Ekin’i gördüğünü Sarp’a söylemiyorsun, ama Sarp yüzüne bakıp bir şey anlıyor. “Bir şey olmuş. Sabah bir şey olmuş. İyi bir şey mi, kötü bir şey mi?” İkisi de diyorsun; Sarp başını sallıyor: “Çoğu şey öyle.”'],
      [N, 'Sahafın camında kapağında bir tren olan eski bir plak duruyor. Sarp önce plağa, sonra sana bakıp yorgun ama gerçek bir gülümsemeyle gülümsüyor. Ne yapacaksın?']],
      ipucu: 'Sarp bir toplantıya, babasının karşısına gidiyor. Ona ne verdiğin, o odaya ne taşıyacağını belirler.',
      choices: [
        { t: 'Ceketi poşetten çıkar, giy. Sonra yanağına hızlı bir öpücük: “Toplantıya şans.”', to: 'g7', set: 'sarp_yanak', guven: { sarp: +1, ilgaz: -1 } },
        { t: 'Plağı al, ona uzat: “Babana hediye. Gece Yarısı Treni değil ama tren.”', to: 'g7', set: 'sarp_plak', guven: { sarp: +1 } },
        { t: '“Toplantıdan sonra ara. Ama ben şimdi Nurten Abla’yı aramalıyım.”', to: 'g7', set: 'sarp_sonra' }] },

    g7: { set: 'sokak', on: [], lines: [
      [N, 'Sarp bir an kıpırdamıyor, sonra elini yanağına götürüyor, sanki bir şey düşmüş de onu arıyormuş gibi. “Şans” diyor, radyo sesinden çok daha küçük bir sesle, ve çarşının içine yürüyor. İki kez arkasına bakıyor; ikincisinde gülüyor.', 'sarp_yanak'],
      [N, 'Sarp plağı alıp kapağındaki trene uzun uzun bakıyor. “Babam trenleri severdi. Bunu unutmuştum” diyor ve plağı koltuğunun altına alıyor. “Teşekkür ederim. Bunu gerçekten... Teşekkür ederim.” Plak koltuğunun altında, bir kalkan gibi, gidiyor.', 'sarp_plak'],
      [N, 'Sarp başını sallıyor. “Tabii. Önce Ekin’in hikâyesi” diyor; kızgın değil, anlıyor. Çarşının kalabalığında lacivert ceket bir süre görünüp kayboluyor.', 'sarp_sonra'],
      [N, 'Öğlen Kadıköy çarşısında balıkçılar, manavlar, peynirciler sıralanmış; kalabalık, gürültü, ıslak taşlar. Bir balıkçı tezgâhına buz döküyor ve buzun sesi küçük bir şelale gibi çağıldıyor.'],
      [N, 'Bir kahvecinin önündeki taburede, duvarın dibinde oturuyorsun; önünde dokunulmamış bir Türk kahvesi, elinde telefonun.'],
      [N, 'Arayacağın numara danışmanınki değil, Nurten Abla’nın kendi numarası; kayıtlı değil, ama ilk günün akşamı, annenin isteğiyle, yemek yiyip yemediğini sormak için bir kez aramıştı.'],
      [N, 'Bir, iki kez çalıyor ve üçüncüde açılıyor. Arkada bir televizyonda bir dizi oynuyor, bir kadın ağlıyor; Nurten Abla sesi kısıyor.'],
      ['nurten', 'Efendim yavrum. Yemek yedin mi? Yemedin. Sesinden belli.'],
      [N, 'Annenin cümlesi bu. Nurten Abla annenle konuşuyor olmalı, belki her gün; annelerin Fısıltı Kutusu, Ilgaz haklıydı.'],
      [N, 'Ekin’i gördüğünü, vapuru, Saniye Hanım’ı, Kuzguncuk’u anlatıyorsun ve hattın öbür ucunda bir sessizlik oluyor. Televizyondaki kadın ağlamayı bırakıyor, biri onu teselli ediyor.'],
      ['nurten', 'Söyledi demek. İyi. Ben söyleyemezdim. Söz verdim.'],
      [N, 'Sesi bulmaca çözerken kullandığı ses; sakin, dikkatli, her harfi yerine koyarak.'],
      ['nurten', 'O gece kapıdaydım. Uyumuyordum. 03:17’de telefonum titredi. Okudum. Sonra merdivenden ayak sesi. Kart okuttu. Bana baktı. Ben ona baktım. “Git” dedim. “Ama bir yere gidersen beni ara.” İki gün aramadı. Üçüncü gece aradı. Kardeşimin anahtarı hep çantamda. Yıllardır. Kimse kullanmadı.'],
      ['nurten', 'Saniye on yıldır kimseyle konuşmuyordu. Kocası öldü, kapandı. Ekin gitti, iki gün sonra beni aradı Saniye. “Bu çocuk sabah beşte kalkıp benim mutfağımı temizliyor” dedi. On yıl sonra ilk kez güldü telefonda.'],
      [N, 'Denetimde Cengiz Bey’e otuz yıl önceki oda arkadaşını hatırlatıp bir hafta kazandırmıştı. Kimin için kazandığını o zaman da biliyordu.', 'denetim_sure'],
      [N, 'İlk kez nöbetini bırakıp pastayı ikinci kata taşımıştı; Ekin’in olmadığı bir doğum günü, Ekin’in nerede olduğunu bile bile.', 'kat_pasta'],
      [N, 'Pastadan bir dilimi peçeteye sarıp üstüne “E.” yazmış ve buzluğa koymuştu. O dilim belki Kuzguncuk’a, Saniye Hanım’ın buzluğuna gitti.', 'dilim_sakla'],
      ['nurten', 'Kızdın mı bana? Kızabilirsin. Sana her gün çay verdim, her gün sustum. Ama sen de sustun, değil mi? Herkes bu hikâyede bir şey sustu.'],
      [N, 'Bir balıkçı tezgâhının başında bir kadın, taze mi diye lüferin gözüne bakıyor; balıkçı yemin ediyor, kadın inanmıyor ama yine de alıyor. Bu çarşıda herkes birbirine biraz yalan söylüyor ve herkes bunu biliyor.'],
      [N, 'Hattın öbür ucunda Nurten Abla’nın nefesi ve bir çay kaşığının bardağa çarpma sesi duyuluyor; bir danışmanın arka odasında, öğle arasında, on iki yıldır aynı bardak.'],
      [N, 'Kahvenin köpüğü sönmüş, çarşı uğulduyor. Bir martı balıkçı tezgâhına konuyor ve balıkçı onu bir bezle kovalıyor. Ne diyeceksin?']],
      ipucu: 'Nurten Abla bir haftadır seninle aynı sırrı taşıyordu. Ona ne söylediğin, bundan sonra bu yurtta kimin yanında duracağını belirler.',
      choices: [
        { t: '“Teşekkür ederim. Ekin’i sen kurtardın. Biz değil.”', to: 'g7c', set: 'nurten_tesekkur', guven: { nurten: +1 } },
        { t: '“Bir hafta boyunca beni izledin. Her şeyi bildin. Ve hiçbir şey demedin.”', to: 'g7c', set: 'nurten_kizgin', guven: { nurten: -1 } },
        { t: '“Bu ikimizin arasında kalsın. Haydar Bey’e de, Cengiz Bey’e de.”', to: 'g7c', set: 'nurten_sir', guven: { nurten: +1, ekin: +1 } }] },

    g7c: { set: 'sokak', mood: 'gece', on: ['ilgaz'], next: 'g8', lines: [
      [N, 'Nurten Abla bir şey demiyor; televizyonun sesi tamamen kesiliyor, kapatmış. “Ben kimseyi kurtarmadım. Bir anahtar verdim. Kurtulmak Ekin’in işi. Sen de bir anahtarsın, bilmiyor musun?” diyor ve kapatıyor. Kahveni içiyorsun; soğuk ama iyi.', 'nurten_tesekkur'],
      [N, 'Nurten Abla uzun süre susuyor. “Haklısın. İzledim. Bildim. Demedim. Benim işim bu. Camın arkasında oturmak” diyor; sesi kırılmıyor ama inceliyor. “Akşam çay yine var. Gelmezsen anlarım.” Kapatıyor.', 'nurten_kizgin'],
      [N, 'Nurten Abla burnundan kısa bir gülüşle gülüyor. “Bu kampüste bir Fısıltı Kutusu var, bir de bizim kutumuz. Bizimki daha küçük. Ama sağlam.” Kapatmadan önce ekliyor: “Saniye’ye söyleyeyim, Ekin’e bir yorgan daha versin. Kuzguncuk soğuktur.”', 'nurten_sir'],
      [N, 'Akşamüstü Kadıköy rıhtımında güneş Sarayburnu’nun arkasına iniyor; deniz önce turuncu, sonra pembe, sonra mor oluyor. Rıhtımın taşlarında elinde çayla oturanlar var, kimi gitar çalıyor, kimi yalnızca bakıyor.'],
      [N, 'Telefonun titriyor, Ilgaz: “Arkana bak.” Arkana baktığında onu on adım geride, bir bankın yanında, montunun fermuarı çenesine kadar çekili, elinde bol tarçınlı iki bardak saleple görüyorsun.'],
      ['ilgaz', 'Gelme dedin. Gelmedim. Sabah gelmedim. Ama akşam için bir şey demedin. Teknik olarak.'],
      [N, 'Yanına oturup sıcak bardağı uzatıyor ve sıcaklık avuçlarına geçiyor. Ilgaz kendi bardağını içmiyor, sadece tutup denize bakıyor.'],
      ['ilgaz', 'Bütün gün telefonum elimdeydi. Bir şey olursa diye. Bir şey oldu mu, bilmiyorum. Yüzün bir şey olmuş diyor. Ama ne olduğunu söylemiyor.'],
      [N, 'Anlatmıyorsun; Ekin’in kısa saçlarını, babasının martılarını, sekiz adımı anlatmıyorsun. Ilgaz da sormuyor, yalnızca omzunu çok hafifçe omzuna yaslıyor ve sen çekmiyorsun.'],
      [N, 'Ilgaz kutunun artık Barış’ın göremeyeceği bir yerde olduğunu söylemişti. Şimdi o kutunun sahibi yanında, bir rıhtımda salep tutuyor; hiçbir şey vermiyor, hiçbir şey istemiyor.'],
      ['ilgaz', 'Barış bugün odaya geldi. Eşyalarını almaya. Ben yoktum. Yatağının üstüne bir şey bırakmış. Benim laptopumun şarj aleti. Yenisini almış. Kutusu bile açılmamış. Bir de bir not: “Bu senin. Diğer her şey için de borçluyum.”'],
      [N, 'Barış’ın notları birbirine ekleniyor: özür dilerim kanka, asıl şey için değil, diğer her şey için de borçluyum. Barış birine bir şey borçlu olduğunu her yere yazıyor, ama neyi borçlu olduğunu hiçbir yere.'],
      [N, 'Güneş batıyor ve rıhtımda biri gitarında yanlış akorlarla Gece Yarısı Treni’ni çalmaya başlıyor. Ilgaz şarkıyı tanımıyor, sen tanıyorsun; bir şey söylemeden şarkı bitene kadar dinliyorsunuz.'],
      [N, 'Ilgaz kalkarken salebin son yudumunu içip bardağı ezerek bir çöp kutusu bulana kadar cebine koyuyor; hep öyle yapardı, sokağa hiçbir şey atmaz. “Yurda birlikte dönelim. Bu sefer kapıda iyi geceler demeyeceğim. Merdivenin başına kadar yürüyeceğim. Kurallar izin verdiği kadar.”']] },

    g8: { set: 'sokak', mood: 'gece', on: [], son: true, lines: [
      [N, 'Akşam kampüse dönüyorsun ve kantinde grubun masası boş; Ilgaz derste, Su işte, Barış yok, Sarp öğrenci işlerinde. Dört boş sandalyeden birinde sarı bere hâlâ duruyor.'],
      [N, 'Gece 214’te Profesör’ü suluyorsun, bir bardak, fazla değil; mavi defter masada. Bugün Ekin’in yüzünü, kısa saçlarını, bir martıya simit atışını ve babasının gülüşünü gördün.'],
      [N, 'Akşam Sarp’tan bir mesaj gelmiş: “Babam aradı. Hiçbir şey demedi. Sadece final ne zaman dedi. Söyledim. Gelirim dedi. Gelir mi bilmiyorum. Ceketin hâlâ bende.”'],
      [N, 'Ilgaz akşam yazmış: “İskelede bir şey olursa diye telefonum bütün gün açıktı. Bir şey oldu mu?” Bir cevap yazıp siliyorsun ve tek bir kelime gönderiyorsun: “Oldu.” Ilgaz’ın cevabı bir nokta; okudum, buradayım.', 'ilgaz_haber'],
      [N, 'Gece yarısı Haydar Bey’den bir mesaj geliyor: “Zarfı açtım. Okudum. Ekin’e söyle, babası kızgın değil. Babası sadece yorgun.” Altında bu sefer martı fotoğrafı yok; yarım bir simidin fotoğrafı var.', 'babama_verdi'],
      [N, 'Ilgaz’la merdivenin başına kadar, kuralların izin verdiği kadar yürümüştünüz. Ilgaz orada durup iyi geceler dememiş, yalnızca “Yarın” demişti.'],
      [N, 'Saat on birde annen arıyor, açmıyorsun. Bir mesaj atıyor: “Yorgunsun, biliyorum. Ilgaz’ın annesi dedi ki Ilgaz bugün çok mutluymuş. Neden acaba?” Altında üç gülen surat var. Telefonu ters çeviriyorsun, ama gülümsüyorsun.'],
      [N, 'Bütün akşam Ekin’den mesaj gelmiyor; son görülme gizli. “Saçların güzel olmuş” yazıp gönderiyorsun, tek tik. Gece yarısına doğru iki tik oluyor; mavi değil, ama iki.'],
      [N, 'Saat 03:17’de ekran yanıyor. Üç gecedir susan Fısıltı Kutusu yeniden 03:17’de; eski bir alışkanlık geri dönmüş.'],
      [N, 'Paylaşılan fotoğraf yerel bir gazete sayfası: cüppesiyle lise mezuniyetindeki Ekin, yanında takım elbiseli bir adam ve başlık, “Yıldız Vakfı’ndan Köyümüzün Gururuna Tam Burs.” Haydar Bey’in cebinden çıkardığı kupürün aynısı, internetten bulunmuş.'],
      [N, 'Altında şöyle yazıyor: “214’ün eski sakini. Köyünün gururu. Tam burslu. Aslında bahardan beri hiç okumayan. Babası bu hafta İstanbul’da, Kadıköy’de bir pansiyonda. Öğrenci işlerinde ağladı diyorlar. Herkez ona selam söylesin.”'],
      [N, 'Gönderi 03:17’de atılmış ve bu sefer düzenlendi yazısı yok; temiz, telaşsız, sanki biri bu gönderiyi günlerdir hazırlamış da yalnızca saatini beklemiş.'],
      [N, 'Fırın fotoğrafında da, kulüp fotoğrafında da hep bir telaş, bir düzeltme, bir gecikme vardı. Bu gönderide hiçbiri yok; aynı hesap, başka bir el mi?'],
      [N, 'Yorumlar çok hızlı akıyor: “Pansiyonun adını biliyorum.” “Huzur Pansiyon, iskelenin arkası.” “Babası bilmiyor muymuş?” “Vakfa ihbar edin.” “Köyünün gazetesine yazın.” Biri gazetenin, biri vakfın telefon numarasını yazıyor.'],
      [N, 'Telefonun ekranı elinde ısınıyor ve odada hiç ses yok; pervazda Profesör, Ekin’in boş yatağı. Bu gönderiyi şu anda Kuzguncuk’ta, Saniye Hanım’ın evinde bir telefon da okuyor olabilir; okumuyor olmasını umuyorsun.'],
      [N, 'Gönderinin altında yüzlerce kalp, yüzlerce yorum var ve biri binlerce beğeniyle en üste çıkıyor: “Babası buraya kadar gelmiş, ona kimse söylememiş. Asıl ayıp bu.”'],
      [N, 'Haydar Bey telefonunda tek parmakla yazıyor ve Fısıltı Kutusu’nu bilmiyor. Ama köyünden biri, bir kuzen, bir komşu biliyor olabilir; Sarp’ın dediği gibi, herkes herkese yollar.'],
      [N, 'Saat 04:31’de telefonun çalıyor; bilinmeyen bir sabit hat. Açınca yaşlı, telaşlı bir kadın sesi duyuyorsun, arkada bir siren.'],
      [N, '“Huzur Pansiyon’dan arıyorum. Haydar Bey’in telefonunda sizin numaranız var, İki yüz on dört diye kayıtlı. Haydar Bey düştü. Telefonuna bir şey geldi, köyden biri yollamış, okudu, kalktı, düştü. Ambulans aldı. Haydarpaşa’ya mı, Göztepe’ye mi, bilmiyorum.”'],
      [N, '“Elinde kahverengi bir zarf vardı. Ambulansta da bırakmadı. Sedyede, göğsünün üstünde. Görevliler almak istedi, vermedi.”', 'babama_verdi'],
      [N, '“Elinde bir simit poşeti vardı. Boş. Onu bile bırakmadı. Ne bilmiyorum, ne arıyordu, kimi bekliyordu. Siz biliyorsunuz galiba.”', '!babama_verdi']],
      gelecek: 'Haydar Bey hastanede. Fısıltı Kutusu babayı da buldu. Ekin’e kim haber verecek, ve bu gece hesabın arkasındaki el kime ait?' }
  }
};
