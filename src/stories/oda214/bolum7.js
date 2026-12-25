import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 7: "Şafak Seferi"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g7soguk (gişenin önünde gri kapüşon); görev o7_vapur, yan o7_yan.
//   g1b süreli karar (varsayılan kamera_bos). g2 bölündü (g2b: Ekin anlatıyor). g7ara (ara): vapur yalpalayınca Ekin'in cebinden düşenler -> g7_cep_tam / g7_cep_eksik (g3'te anılır)
//   g3 bölündü (g3b: martılar, zarf). g7sira (sıra): Remzi Usta'nın hamur usulü, Ekin'in ilk gecesinden -> g7_hamur_tam / g7_hamur_yarim (g5'te anılır)
//   g7c -> g7sohbet (sohbet): akşam Haydar Bey tek parmakla yazıyor -> g7_haydar_yakin / g7_haydar_kisa (g8'de anılır)
//   g7'deki Nurten Abla telefonu anlatıcıya alındı. Gizeme yeni delil eklenmedi; oyunların içeriği tarafsız.
export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Ekin’in “Babama” zarfı hâlâ ortada.'],
    ['Kuzey Gecesi’nde Sarp’ın kabinine çıktın.', 'dans_sarp'],
    ['Kuzey Gecesi’nde Ilgaz’ı pistin ortasına çektin.', 'dans_ilgaz'],
    ['Su’nun sırrı: Nişantaşı değil, Esenyurt. Kahve içmiyor, kahve yapıyor.', 'g6_su_sir'],
    ['Gece Ekin yazdı: “Altıda iskele. Yalnız gel.”']],
  gorevler: [
    { id: 'o7_vapur', ad: 'İlk vapur', alt: 'Ekin bir vapurluk zaman verdi. Karaköy’e gidip gelene kadar.',
      adimlar: [{ id: 'kamera', ad: 'Ekin’i kameradan koru' }, { id: 'cep', ad: 'Ekin’in düşürdüklerini topla' }, { id: 'hamur', ad: 'Usta’nın usulünü dinle' }, { id: 'zarf', ad: '“Babama” zarfına karar ver' }], gerek: 3,
      odul: { set: 'o7_vapur', not: 'Ekin’in telefonunda yeni bir kişi: “214.”' } },
    { id: 'o7_yan', ad: 'İskeledeki baba', yan: true, alt: 'Haydar Bey her sabah martılara simit atıyor. Bugün de.',
      adimlar: [{ id: 'haydar', ad: 'Haydar Bey’e bir şey söyle' }, { id: 'aksam', ad: 'Akşam Haydar Bey’in mesajına cevap ver' }],
      odul: { not: 'Haydar Bey’in telefonunda senin adın: “Ekin’in arkadaşı.”' } }],
  nodes: {
    g7soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Saat altıya dört var. İskelenin gişesinin önünde biri duruyor, bilet almıyor.'],
      [N, 'Gri kapüşonlu, elinde iki kâğıt bardak çay. Birinin üstünde kalemle bir kaktüs çizili.'],
      [N, 'Üç adım kala dönüyor.']],
      next: 'g00' },

    g00: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 7 · Şafak Seferi', on: [], next: 'g0', lines: [
      [N, 'Saat 04:50. Ekin “altıda iskele, yalnız gel” dedi ve sen taksi arıyorsun. Uygulama dönüp duruyor. Bu saatte kimse kimseyi almak istemiyor.'],
      [N, 'Yangın merdiveninden çıkarken arkana bakıyorsun. Danışmanın camında Nurten Abla’nın topuzu. Başını kaldırmıyor, ama kalemi bulmacanın üstünde bir an duruyor.'],
      [N, 'Sonunda eski, sarı, arka koltuğu yamalı bir taksi geliyor. Radyoda türkü. “Kadıköy iskelesi” diyorsun. Şoför aynadan bakıyor: “İlk vapur mu?”'],
      [N, 'Şoför köprüye çıkarken kendi kendine anlatıyor: “Ben de gençken her sabah ilk vapura binerdim. Karşıda bir kız vardı. Bir yıl her sabah. Bir kere bile konuşmadım. Sonra o evlendi. Ben de evlendim. Başkasıyla.”'],
      [N, 'Cebinde iki zarf, telefonunda Ekin’in mesajı. Bir haftadır kovaladığın her şey şimdi tek bir mesajın ucunda.'],
      [N, 'Kadıköy’e inerken aynadan bakıyor: “Kimi bekliyorsan bu sefer konuş. Vapur her sabah kalkar, insan her sabah aynı kalmaz.” Taksimetrenin yarısını alıyor: “Öğrencisin. Belli.”'],
      [N, 'Taksiden iniyorsun. İskelenin ışıkları, martılar, tuz ve mazot kokusu. Şoför el sallayıp gidiyor.']] },

    g0: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Kadıköy iskelesinde saat 05:48 ve gökyüzü lacivertten griye dönüyor. Deniz siyah ve sakin. İskelenin hâlâ yanan ışıkları suyun üstüne uzun, sarı çizgiler çekiyor.'],
      [N, 'Turnikelerde birkaç kişi: termoslu bir temizlikçi, oltalı iki balıkçı, kucağında çocuğu uyuyan bir kadın.'],
      [N, 'İlk vapur altıda Karaköy’e kalkıyor. Gişenin camında tarifeler asılı, arkasındaki görevli de en az senin kadar uykusuz, esniyor.'],
      [N, 'Cebinde “214” ve “Babama” var. Yangın merdiveni, taksi, köprü. Gece hiç uyumadın, gözlerin yanıyor, ama her şey çok net, fazlasıyla uyanık.'],
      [N, 'Ekin’in “Yalnız gel” mesajını gece yüz kere okudun. Son görülme gizli, profil fotoğrafı yok. Yalnızca bir numara ve bir cümle.'],
      [N, 'Ekin’in gittiği gece kapının önüne geçmiştin ve o seni hiç güç kullanmadan kenara çekip burada çözülmüyor demişti. Bu sabah, belki, başka bir yerde çözülüyor.', 'durdurdu'],
      [N, '“Dön ama, Profesör’ü sonsuza kadar sulayamam” demiştin. Ekin dönmedi, ama bir mesaj attı ve ilk cümlesi Profesör’dü.', 'birak'],
      [N, 'O gece Ekin’in avucuna bir şey bırakmıştın, atkını ya da şarj aletini. Bu sabah onu görürsen hâlâ avucunda mı olacak?', 'atki_verdi'],
      [N, 'Zarfı fırında yalnız açmıştın ve Ekin bunu Remzi Usta’dan biliyor. Bu sabahki davet belki o seçimin karşılığı.', 'zarf_aldi'],
      [N, 'Zarfı Haydar Bey’in eline vermiştin, o da sana geri vermişti. Ekin bunu bilmiyorsa bile bu sabah seni çağırdı.', 'zarf_haydar'],
      [N, 'Başka mesajlar da var. Ilgaz gece ikide: “Barış’ın notunu düşünüyorum. Uyuyamıyorum. Sen de uyumuyorsun, biliyorum.” Sarp gece üçte: “Ceketin bende. Ne zaman istersen.” Haydar Bey dörtte: sadece bir martı fotoğrafı.'],
      [N, 'Henüz kimseye bir şey yazmadın. Saat 05:51, dokuz dakika var ve parmağın ekranın üstünde. Bir mesaj iki saniye sürer, ama her şeyi değiştirebilir. Ne yapacaksın?']],
      ipucu: 'Ekin “yalnız gel” dedi. Bu sözü tutmak Ekin’in güvenini kazandırır. Bir başkasına haber vermek, bir başkasının güvenini.',
      choices: [
        { t: 'Telefonu cebine koy. Kimseye bir şey yazma. Yalnızsın.', to: 'g1', set: 'yalniz_geldi', guven: { ekin: +1 } },
        { t: 'Ilgaz’a yaz: “Kadıköy iskelesi. Bir şey olursa diye. Gelme.”', to: 'g1', set: 'ilgaz_haber', guven: { ilgaz: +1, ekin: -1 } },
        { t: 'Haydar Bey’e yaz: “Bugün size bir haber getirebilirim. Pansiyonda kalın.”', to: 'g1', set: 'haydar_haber' }] },

    g1: { set: 'iskele', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Telefonu cebine koyuyorsun ve ekran kararıyor. İskelenin ışıkları bir bir sönmeye başlıyor. Sabah geliyor ve elektrik ona kibarca yer açıyor.', 'yalniz_geldi'],
      [N, 'Ilgaz on saniyede yazıyor: “Tamam. Gelmiyorum. Ama telefonum hep açık.” Bir mesaj daha: “Dikkat et.” İçinde bir şey hafifliyor, bir şey ağırlaşıyor.', 'ilgaz_haber'],
      [N, 'Yazıyorsun ve Haydar Bey bir dakika sonra, tek parmakla, harfleri yan yana düşmüş bir cevap gönderiyor: “Bekliyorum. Hep beklerim.” Altında pansiyonun penceresinden çekilmiş bir martı fotoğrafı.', 'haydar_haber'],
      [N, 'Saat 05:56’da gişenin camının önünde biri duruyor. Bilet almıyor, sadece duruyor ve sırtı sana dönük.'],
      [N, 'Gri bir kapüşonlu, kapüşon başında, kot, spor ayakkabılar. Ayakkabılardan birinin bağcığı farklı renkte, kahverengi. Haydar Bey’in ayakkabısındaki bağcıkla aynı renk.'],
      [N, 'Sırtındaki çanta, o gece yatağın üstünde yavaş yavaş doldurulan çanta. Şimdi daha boş görünüyor, ya da sen daha dolu görmeyi bekliyordun.'],
      [N, 'Kalbin göğsünde, yürüyorsun ve adımların iskelenin tahtalarında yankılanıyor. Gri kapüşon dönmüyor, ama omuzları kıpırdıyor. Duydu.'],
      [N, 'Üç adım kala dönüyor.'],
      [N, 'Ekin. Zayıflamış, gözlerinin altı koyu. Saçını kısaltmış, belli ki kendi kesmiş, yamuk yumuk. Ama gülüşü aynı: hızlı, sıcak. Bir saniye sonra aynı hızla gidiyor.'],
      [N, 'Boynunda senin atkın var, ya da elinde kablosu parmaklarına dolanmış bir şarj aleti. O gece verdiğin şey hâlâ onda.', 'atki_verdi'],
      [N, 'Elinde iki kâğıt bardak çay var ve birini sana uzatıyor. Seninkine bir şeker atmış. Bir kere sormuştu, bir daha hiç sormadı.'],
      ['ekin', 'Profesör nasıl?'],
      [N, 'Sesi çatlak. Bir haftadır az konuşmuş, ya da çok ağlamış birinin sesi, belki ikisi birden.'],
      [N, 'Bardağı alırken parmakların onunkine değiyor ve Ekin’in parmakları soğuk. Bir fırının sıcağından çıkmış birinin değil, sabahın soğuğunda uzun süre beklemiş birinin parmakları.'],
      [N, 'Ellerinde un izi yok, bir haftadır hamur yoğurmamış. Ama tırnaklarının dibinde başka bir şey var, toprak. Belki Saniye Hanım’ın bahçesinden, Kuzguncuk’un küçük, eğimli bahçelerinden, saksılardan.'],
      [N, 'Kapüşonlunun cebinden üstünde küçük, plastik bir kaktüs olan bir anahtarlık sarkıyor, Profesör’ün minyatürü. Ekin fark edip utanır gibi cebine geri itiyor.'],
      [N, 'Gişedeki görevli esnemeyi bırakıp size bakıyor, sonra kayıtsızca bilet makinesine dönüyor. Bu iskelede her sabah birileri birilerine kavuşuyor ve görevli hepsini çoktan görmüş.'],
      [N, 'Vapurun düdüğü çalıyor, altıya iki var. Ekin önce vapura, sonra sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir haftadır aradığın kişi karşında. İlk tepkin, Ekin’in bu sabah sana ne kadarını anlatacağını belirleyebilir.',
      choices: [
        { t: 'Çayı bırak. Sarıl.', to: 'g1b', set: 'ekin_sarildi', guven: { ekin: +1 } },
        { t: '“Neredeydin? Baban bir haftadır seni arıyor. Ben bir haftadır seni arıyorum.”', to: 'g1b', set: 'ekin_kizdi', guven: { ekin: -1 } },
        { t: '“Profesör iyi. Ama seni soruyor. Şapkası hep yamuk, düzeltecek biri lazım.”', to: 'g1b', set: 'ekin_profesor', guven: { ekin: +1 }, toast: 'Ekin bir saniyeliğine gerçekten güldü.' }] },

    g1b: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Çay bardağı tahtaya düşüyor, umurunda değil. Ekin’e sarılıyorsun. Önce kaskatı, sonra çözülüyor. Çenesini omzuna dayıyor. “Biliyorum. Biliyorum.” Neyi, söylemiyor.', 'ekin_sarildi'],
      [N, 'Ekin’in yüzü bir an kapanıyor, sonra açılıyor, ama daha yorgun. “Haklısın. Bir hafta. Biliyorum.” Çayından bir yudum. “Vapura binelim. Kızgınlığını denize bırak. Deniz de tuzlu, kızgınlık da. Kimse fark etmez.”', 'ekin_kizdi'],
      [N, 'Ekin bir saniye gerçekten gülüyor, sonra yasakmış gibi ağzını kapatıyor. “Şapkasını düzeltme. Yamuk durmayı seviyor. Ciddiye alınmak istemiyor.”', 'ekin_profesor'],
      [N, 'Vapurun salonunda ahşap sıralar var. Kapının yanındaki sırada çantası kucağında, kulaklığı takılı bir öğrenci oturuyor. Çantanın askısında sizin fakültenin rozeti.'],
      [N, 'Ekin onu görmüyor, sen görüyorsun. Öğrenci başını kaldırıp Ekin’e bir saniye fazla uzun bakıyor, sonra telefonunda bir şey açıp kaydırıyor ve yeniden Ekin’e bakıyor.'],
      [N, 'Fısıltı Kutusu’nun gönderilerinde Ekin’in fotoğrafı yoktu, ama yorumlarda vardı. Biri uzun saçlı, gülümseyen kayıt fotoğrafını bulup yüklemişti. Bu Ekin’in saçları kısa, ama gözler aynı.'],
      [N, 'Öğrenci telefonunu yavaşça kaldırıyor, kamerası açık. Görünmemek için parlaklığı kısmış, ama vapurun camında ekranın yansıması var ve kadrajda Ekin duruyor.'],
      [N, 'Ekin hâlâ görmüyor, uzaklaşan Kadıköy’e bakıyor. Elleri çay bardağının etrafında, babasının pastayı tuttuğu gibi.'],
      [N, 'Bir hafta önce Moda’da bir banka oturmuştun ve deniz tarafından biri seni çekmişti. Altı bin kişi gördü, fırının adresi yayıldı. Bir deklanşör sesi bir hayatı ne kadar değiştirebilir?'],
      [N, 'Öğrencinin parmağı ekranın üstünde bekliyor. Ne yapacaksın?']],
      sure: 8,
      ipucu: 'Bir kamera, bir yüz, bir saniye. Ekin’i korumanın birden fazla yolu var. Her biri bir başkasıyla da bir şey yapar.',
      choices: [
        { t: 'Kalk, öğrenciyle Ekin’in arasına otur. Sırtını kameraya ver.', to: 'g2', set: 'kamera_kapat', guven: { ekin: +1 }, adim: 'o7_vapur.kamera' },
        { t: 'Öğrencinin yanına git: “Bir saniye. Çekmeden önce: sen de bir şey saklıyor musun?”', to: 'g2', set: 'kamera_yuzles', adim: 'o7_vapur.kamera' },
        { t: 'Hiçbir şey yapma. Belki çekmeyecek.', to: 'g2', set: 'kamera_bos', guven: { ekin: -1 }, varsayilan: true, adim: 'o7_vapur.kamera' }] },

    g2: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Yer değiştirip Ekin’in önüne, kameranın açısına oturuyorsun. Ekin anlıyor. Masanın altında elini bulup bir kere sıkıyor. Öğrenci telefonu indirip iç çekiyor.', 'kamera_kapat'],
      [N, 'Öğrencinin yanına oturup soruyorsun. Çocuk kızarıyor: “Ne? Ben sadece...” Susuyor. “Benim de var. Herkesin var.” Telefonu çantaya koyuyor ve bir sonraki iskelede, inmesi gerekmezken iniyor.', 'kamera_yuzles'],
      [N, 'Hiçbir şey yapmıyorsun. Öğrencinin parmağı ekrana dokunuyor. Ekin bir şey sezip dönüyor, telefonu görüyor. Kapüşonu geçirip pencereye dönüyor. Yeniden konuşması uzun sürüyor.', 'kamera_bos'],
      [N, 'Vapur iskeleden çıkarken bir dalgaya bindiriyor. Salon yalpalıyor, Ekin’in cebinden bir şeyler sıralara saçılıyor.']],
      next: 'g7ara' },

    g2b: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'İlk vapurun salonu neredeyse boş. Sıralar soğuk, camlar buğulu. Çaycı önce kendi çayını içiyor. Adalet.'],
      [N, 'En arkadaki sıraya oturuyorsunuz, Ekin pencere tarafında. Kapüşonunu indirdiğinde saçlarının gerçekten kısa olduğunu görüyorsun. Makas izleri, bir yerde neredeyse kafa derisine kadar inmiş.'],
      ['ekin', 'Kendim kestim. Ayna yoktu. Usta’nın fırınında bir teneke vardı, ona baktım. Sen gelmeden önce bir kuaföre gidecektim. Gitmedim. Para.'],
      [N, 'Vapur iskeleden ayrılıyor ve motorun titreşimi sıraların içinden geçiyor. Pencerede Kadıköy uzaklaşıyor, Haydarpaşa’nın kuleleri griliğin içinde duruyor.'],
      ['ekin', 'Annem geçen şubat hastalandı. Böbrek. Diyaliz. Babam o ay fabrikadan çıkarıldı. Kırk yaşından sonra kimse işe almıyor bizim orada. Burs geliyordu. Ben bursu eve yolladım. Yetmedi. Nisanda kaydımı dondurdum, Moda’daki fırını buldum, gece vardiyası. Ödemelerin üstüne bir de ilaç parası.'],
      [N, 'Bunu çok düz anlatıyor, bir tarif okur gibi. Bir yıldır kafasının içinde bu cümleleri defalarca kurmuş olmalı, hiç kimseye söylemeden.'],
      [N, 'Çaycı tepsiyle geliyor. Ekin’e bakıp bir an duruyor, para almadan iki bardak bırakıyor: “İlk vapurun çayı ikram.” Yalan. Güzel bir yalan.'],
      [N, 'Ekin bardağın buharını yüzüne tutup gözlerini kapatıyor. “Saniye Hanım’ın evinde çay hep açık. Nurten Abla’nınkinden de açık. İki kız kardeş, iki ayrı çay.”'],
      ['ekin', 'Burs gelmeye devam etti. Vakfa söylemedim. Söylesem keserlerdi, söylemesem çalmış olurdum. Ben de hiç dokunmadım. Ayrı bir hesap. Kart yok. Fırından vakfa geri ödemeye başladım. Kendi kendime. Defter. Sen gördün.'],
      [N, 'Mavi defter geliyor gözünün önüne. Kırmızı satırlar, “Benim değil”, kırk bir hafta.', 'defter_foto'],
      [N, 'Mavi defter kapalı, lastikli, masanın köşesinde tam yerinde duruyor. Ekin döndüğünde bıraktığı gibi bulacak.', 'defter_kapali'],
      ['ekin', 'Gittiğim gece fırına gittim. İki gece arkada uyudum. Üçüncü gece... Danışmayı aradım. Fırının telefonundan. Başka kimseyi arayamazdım. Annemi arayamam, babamı arayamam. Nurten Abla’yı aradım.'],
      [N, 'İçinde bir şey yerinden oynuyor. Nurten Abla, kalemi topuzunda. Ben uyumuyordum, kart okuttu, çıktı diyen ve raporuna yalnızca saati yazan Nurten Abla.'],
      ['ekin', 'Nurten Abla’nın kız kardeşi Kuzguncuk’ta oturuyor. Saniye Hanım. Yalnız. Bir yıldır kimseyle konuşmamış. Nurten Abla beni ona yolladı. Bir anahtar, bir adres. “Kimseye söyleme” dedi. “Ben de söylemem. Sorarlarsa sadece saati söylerim.”'],
      [N, 'Raporuna yalnızca saati yazmasını sen istemiştin ve o saat yalan söylemez demişti. Saat yalan söylemedi. Ama Nurten Abla saatten fazlasını biliyordu.', 'rapor_etme'],
      [N, 'Nurten Abla sana Ekin’in geçen nisanki kayboluşunu, annesinin hastalığını anlatmıştı. O zaman da biliyordu. Hep biliyordu.', 'nurten_gecmis'],
      [N, 'Vapur denizin ortasında, pencerede Sarayburnu beliriyor. Ekin çay bardağını iki eliyle tutup sana dönüyor: “Sor. Bir şey sor. Bir tane. Cevap vereceğim.” Ne soracaksın?']],
      ipucu: 'Ekin bir soruya cevap verecek. Hangisini sorduğun, bu hikâyenin hangi düğümünün önce çözüleceğini belirler.',
      choices: [
        { t: '“O gece Fısıltı’ya seni kim yazdı? Biliyor musun?”', to: 'g3', set: 'ekin_ihbar' },
        { t: '“Vakıf bunu öğrendi. Belge istedi. Ne yapacaksın?”', to: 'g3', set: 'ekin_borc', guven: { ekin: +1 } },
        { t: '“Baban. Ona ne zaman söyleyeceksin?”', to: 'g3', set: 'ekin_baba', guven: { ekin: -1 } }] },

    // Mini oyun (ara): vapur yalpalayınca Ekin'in cebinden düşenler.
    g7ara: { set: 'vapur', mood: 'safak', lines: [
      [N, 'Ekin eğilmeye çalışıyor ama öğrenci hâlâ salonda, kapüşonunu indirmek istemiyor. Sana bakıyor.'],
      [N, 'Üç şey düştü. Biri yuvarlandı, biri kaydı, biri uçtu.']],
      ipucu: 'Yuvarlanan şey sıraların altına gider, kayan şey kırmızı halıda kalır, uçan şey cama yapışır.',
      oyun: { tur: 'ara', soru: 'Ekin’in cebinden düşen üç şeyi bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'sol_sira', ad: 'Ahşap sıra', t: 'Sıranın altında küçük, plastik bir kaktüs: Profesör anahtarlığı. Şapkası yamuk.' },
          { yer: 'koridor', ad: 'Kırmızı halı', t: 'Halıda bir vapur bileti, iki kere katlanmış. Dönüş bileti. Ekin dönmeyi düşünmüş.' },
          { yer: 'sag_sira', ad: 'Sağdaki sıra', t: 'Sıranın kenarında bir mandalina. Kabuğunda tükenmezle yazılmış: “S.H.” Saniye Hanım koymuş olmalı.' },
          { yer: 'can', ad: 'Can simidi', bos: true, t: 'Can simidinin üstünde “Kadıköy-Karaköy” yazıyor. Kimse cebine sığdıramaz.' },
          { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Saat altıyı iki geçiyor. Saat düşmez, ama zaman kayıyor.' }],
        sonucMetni: { tamam: 'Anahtarlık, bilet, mandalina. Ekin üçünü avucuna alıp bir süre bakıyor.', eksik: 'Bir şey eksik. Ekin “Boş ver” diyor, ama gözü sıraların altında.' } },
      choices: [
        { t: 'Ekin’in düşürdükleri toplandı.', to: 'g7ara_iyi', sonuc: 'tamam', set: 'g7_cep_tam', adim: 'o7_vapur.cep' },
        { t: 'Bir şey kayıp kaldı.', to: 'g7ara_kotu', set: 'g7_cep_eksik' }] },

    g7ara_iyi: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      ['ekin', 'Dönüş bileti. Gördün. Tamam, aldım. Dönebilirim diye.'],
      [N, 'Ekin mandalinayı ikiye bölüp yarısını sana uzatıyor. Saniye Hanım’ın harfleri ikiye ayrılıyor: S ve H.']],
      next: 'g2b' },

    g7ara_kotu: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      ['ekin', 'Boş ver. Bir şey eksik olsun. Alışkınım.'],
      [N, 'Ekin kapüşonunu biraz daha indiriyor. Vapurun motoru sıraların içinden geçiyor.']],
      next: 'g2b' },

    g3: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ekin uzun süre pencereye bakıyor. “Kim yazdı bilmiyorum. Ama kim gördü, biliyorum. Bir sabah, saat beşte biri fırına dünden kalan ucuz ekmekten almaya geldi. Üstümde önlük vardı. Bana baktı. Ben ona baktım.”', 'ekin_ihbar'],
      [N, '“Elinde telefon vardı, bir hikâye çekiyordu galiba. Beni görünce hemen indirdi. Korktu. Ben sadece günaydın dedim. Cevap vermedi. Bir hafta sonra Fısıltı yazdı.”', 'ekin_ihbar'],
      [N, '“Kim olduğunu söylemeyeceğim” diyor Ekin, “Çünkü emin değilim. Çünkü o kişi de bir şey saklıyordu. Benim gibi. Beni yazdıysa korktuğu için yazdı. Korkan birini yazmayacağım. Ben bunu yapmam.”', 'ekin_ihbar'],
      [N, 'Ekin başını sallıyor. “Biliyorum, Sarp söyledi. Sorma.” Cebinden bir hesap kâğıdı çıkarıyor: “Kalan borç. Fırınla kırk bir hafta. İki işle yirmi. Ocakta dilekçe verirsem, vakıf beklerse, mezun olmadan biter. Beklemezse...” Kâğıdı katlıyor: “Beklemez.”', 'ekin_borc'],
      [N, 'Ekin’in yüzü kapanıyor. “Ne zaman mı? Üç metre. İskelede üç metre yürüyemedim. Bir yıl her pazar ‘burs yattı baba’ dedim. Bilmiyorum. Belki hiç.” Pencereye dönüyor: “Sorduğun için kızmıyorum. Cevabım yok sadece.”', 'ekin_baba'],
      [N, 'İçerisi çok sıcak geldiği için Ekin dışarı çıkmak istiyor ve güvertede, vapurun kıç tarafında korkuluğun yanında duruyorsunuz. Martılar dümen suyunda dönüyor, köpüğün içine dalıp çıkıyor.'],
      [N, 'Ekin korkuluğa yaslanıp ellerine bakıyor. “Fırında ilk gece Usta bana bir şey öğretti” diyor.']],
      next: 'g7sira' },

    g3b: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ekin cebinden yarım bir simit çıkarıp bir parça koparıyor ve havaya atıyor. Bir martı havada kapıyor. Ekin gülümsüyor, babasının iskeledeki gülüşünün aynısıyla, ve ikisi de bunu bilmiyor.'],
      ['ekin', 'Babam da martılara simit atıyordu. İskelede. Gördüm. Bir parçayı atmadan önce bir saniye bekliyordu. Hep öyle yapar. Tavuklara yem atarken de. Yere düşmesin diye.'],
      [N, 'Cebindeki kahverengi zarfın, bandı hâlâ yapışık “Babama”nın köşesi ceketinin içinden seni dürtüyor.'],
      [N, 'Ekin zarfın senin cebinde olduğunu biliyor. Gözü bir an cebine, sonra denize kayıyor.'],
      [N, 'Zarfı Haydar Bey’in yanında açmıştın ve Haydar Bey “Babama” kelimesini gördü. Ekin bunu Remzi Usta’dan duymuş olmalı. “Babam gördü mü?” diye sormamak için dişlerini sıkıyor.', 'zarf_birlikte'],
      [N, 'Haydar Bey’e zarfı gösterip vermemiş, Ekin bunu size kendisi verecek demiştin. Remzi Usta her şeyi anlattığı için Ekin bunu da biliyor. Yüzünde hem minnet hem korku var.', 'babama_sakla'],
      ['ekin', 'O zarfı dün gece yazdım. Saniye Hanım’ın mutfağında. Dört kere yazdım. Dördüncüsünü zarfa koydum. Ne yazdığımı hatırlamıyorum. Hatırlamak istemiyorum.'],
      [N, 'Güvertenin öbür ucunda bir adam balık yemi atınca martılar ona dönüyor, sonra yine size. Biri korkuluğa, Ekin’in elinin yanına konup parmaklarına bakıyor. Ekin kıpırdamıyor ve martı havalanıyor.'],
      ['ekin', 'Köyde bir karga vardı. Kanadı kırık. Ona Profesör dedim. Gözlüklü gibi bakıyordu. İyileşince gitti. Hiç dönmedi. Kaktüse aynı adı koydum çünkü kaktüs gidemez. Saçma.'],
      [N, 'Rüzgâr Ekin’in kısa saçlarını dağıtıyor. Elini cebine sokup bir şey arıyor, bulamıyor. Belki bir kalem, üç renkli kalemlerinden biri.'],
      [N, 'Sonra salonda topladığın anahtarlığı hatırlayıp cebine dokunuyor. Profesör orada. Bir şey kaybolmamış.', 'g7_cep_tam'],
      [N, 'Vapurda düşenlerden biri hâlâ salonda bir sıranın altında. Ekin aramaktan vazgeçiyor.', 'g7_cep_eksik'],
      [N, 'Ekin korkuluğun üstüne parmağıyla bir çan eğrisi çiziyor, ortasına bir nokta, en ucuna bir nokta koyuyor. “Sarp en uçta. Ben ortada sanıyordum kendimi. Meğer ben de uçtaymışım. Öbür uçta.”'],
      [N, 'Vapur Karaköy’e yaklaşırken Galata Kulesi grinin içinden beliriyor. Ekin zarfın durduğu cebine bakıyor. Ne yapacaksın?']],
      ipucu: 'Ekin sana bir karar bırakmıştı. Şimdi karşında. Zarfı ona geri vermek, sözüne sadık kalıp saklamak ya da onu bugün babasına doğru itmek. Hepsi Ekin’le aranızdaki bağı değiştirir.',
      choices: [
        { t: 'Zarfı çıkar, Ekin’in eline koy: “Bu senin. Sen ver. Ne zaman istersen.”', to: 'g4', set: 'zarf_geri', guven: { ekin: +1 }, adim: 'o7_vapur.zarf' },
        { t: 'Zarfı cebinde tut: “Bana bıraktın. Zamanı gelince ben vereceğim. Söz.”', to: 'g4', set: 'zarf_tut', adim: 'o7_vapur.zarf' },
        { t: '“Bugün ver. Baban iskelede. Üç metre. Ben yanında yürürüm.”', to: 'g4', set: 'baba_bugun', guven: { ekin: -1 }, adim: 'o7_vapur.zarf' }] },

    // Mini oyun (sıra): Remzi Usta'nın hamur usulü.
    g7sira: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      ['ekin', 'Usta ilk gece hiçbir şey sormadı. Neden geldin, nerelisin. Sadece usulü anlattı. Bir kere.'],
      [N, 'Ekin parmaklarıyla korkuluğa görünmez bir hamur yoğuruyor. Sanki bir kere daha anlatırsa usul yerine oturacak.']],
      ipucu: 'Usta der ki: önce maya uyanır, ılık suda. Sonra un. Yoğrulur. Hamur dinlenirken kimse konuşmaz. Sonra şekil, sonra fırın. En son “Kolay gelsin.”',
      oyun: { tur: 'sira', soru: 'Usta’nın usulünü sırala.', hata: 2,
        kartlar: ['Mayayı ılık suda uyandır', 'Unu ekle, yoğur', 'Hamur dinlenirken konuşma', 'Şekil ver', 'Fırına sür', 'Kapıdan çıkana “Kolay gelsin” de'],
        sonucMetni: { dogru: 'Altı adım. Ekin son adımda gülüyor: “Usta bunu bana söyletmek için iki gece bekledi.”', yanlis: 'Hamur dinlenmeden şekil verilmez. Ekin başını sallıyor: “Usta duysa fırından atardı.”' } },
      choices: [
        { t: 'Usta’nın usulü tamam.', to: 'g7sira_iyi', sonuc: 'dogru', set: 'g7_hamur_tam', adim: 'o7_vapur.hamur' },
        { t: 'Usul karıştı.', to: 'g7sira_kotu', set: 'g7_hamur_yarim' }] },

    g7sira_iyi: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      ['ekin', 'Hamur dinlenirken kimse konuşmaz. Ben bir haftadır dinleniyorum galiba.'],
      [N, 'Ekin bunu bir şaka gibi söylüyor ama gülmüyor. Martılar vapurun peşinde.']],
      next: 'g3b' },

    g7sira_kotu: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      ['ekin', 'Olsun. Ben de ilk gece karıştırdım. Usta bir şey demedi, sadece hamuru baştan yoğurdu.'],
      [N, 'Ekin ellerini cebine sokuyor. Usulün yarısı rüzgârda kalıyor.']],
      next: 'g3b' },

    g4: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Zarfı Ekin’in avucuna koyuyorsun. Ekin bir süre ona bakıp kapüşonlunun cebine sokuyor ve elini cebin üstüne bastırıyor. “Ağır. Senin cebinde daha hafifti galiba.”', 'zarf_geri'],
      [N, 'Zarf cebinde kalıyor ve Ekin başını sallıyor. “Söz. Sen sözlerini tutuyorsun. Bunu biliyorum. Bağcıktan beri” diyor ve bir martıya bir parça simit daha atıyor.', 'zarf_tut'],
      [N, 'Ekin bembeyaz oluyor. “Bugün mü?” Çok küçük bir ses. “Bugün değil. Lütfen.” Korkuluğu eklemleri beyazlayana kadar sıkıyor, sonra bırakıyor. “Belki. Belki bugün. Bilmiyorum.”', 'baba_bugun'],
      [N, 'Vapur Karaköy’e yanaşıyor, kimse inmiyor. Halatlar atılıp çözülüyor, birkaç kişi biniyor ve vapur Kadıköy’e geri dönüyor. Ekin bunu biliyordu, bileti gidiş dönüş almış.'],
      [N, 'Ekin bir süre sessiz kalıyor, sonra sana dönüyor ve gözlerinde o eski oda arkadaşı bakışı beliriyor. Akşam yediyle on bir arasındaki o oda arkadaşlığı.'],
      ['ekin', 'Benim hikâyemi dinledin. Ben de seninkini merak ediyorum. Saniye Hanım’ın evinde Fısıltı’yı okudum. Hepsini. Senin hakkında da yazmışlar. Sarp. Bir de pencereye çakıl atan biri. Sekiz yıllık mektuplar.'],
      [N, 'Gülümsüyor ve bu sefer gülümseme kaybolmuyor. Bir haftadır ilk kez kendi hayatından başka birinin hayatına bakıyor.'],
      ['ekin', 'Sarp iyi biridir. Kötü bir öğrencidir ama iyi biridir. Kimse dinlemezken konuşur. Çakıl atan çocuğu tanımıyorum. Ama sekiz yıl bir şey saklayan biri, bir şeyi gerçekten saklamayı bilir. Bu da bir şeydir.'],
      [N, 'Kuzey Gecesi’nde Sarp’ın kabinine çıkıp elini tutmuştun. Ekin bunu bilmiyor olabilir, ama yüzüne bakıp bir şey okuyor.', 'dans_sarp'],
      [N, 'Kuzey Gecesi’nde Ilgaz’ı pistin ortasına çekmiştin, biri sekiz yıl diye bağırmış, Ilgaz gülmüştü. Ekin bunu bilmiyor, ama senin yüzün biliyor ve yüzler pek iyi sır tutmaz.', 'dans_ilgaz'],
      [N, 'Kaldırımda ceketini Sarp’ın omuzlarına koymuştun, ceket hâlâ onda. Bu sabah sana ceketin bende diye yazdı.', 'sarp_teselli'],
      ['ekin', 'Sana bir şey sorayım. Ben bir hafta boyunca tek bir soruyu düşündüm, “Ben kimim?” Sen bu bir haftada başka bir soru düşündün galiba. Sen kimi seçtin?'],
      [N, 'Bacanın dumanı rüzgârda yatay. Ekin dirseklerini korkuluğa dayamış, çenesi avuçlarında. Ders dinleyen bir öğrenci gibi.'],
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
      [N, 'Vapur Kadıköy iskelesine yanaşırken güneş çoktan doğmuş. İskele artık kalabalık. İşe gidenler, okula gidenler ve simitçinin tablasının önünde uzayan bir kuyruk var.'],
      [N, 'Ekin vapurun kapısının önünde, inen kalabalığın arasında kapüşonunu başına geçiriyor. Sen yanındasın. Halatlar bağlanıyor, rampa iniyor.'],
      [N, 'Ekin’in elleri kapüşonlunun cebinde bir şeyi sıkıyor, ya zarfı ya kendi yumruğunu. Rampanın demirleri ayaklarınızın altında takırdıyor.'],
      [N, 'Usta’nın usulü aklına geliyor: hamur dinlenirken kimse konuşmaz. Ekin de konuşmuyor. Dinleniyor belki.', 'g7_hamur_tam'],
      [N, 'Usta’nın usulünün yarısını hatırlıyorsun. Ekin’in yüzünde öbür yarısı var: korku.', 'g7_hamur_yarim'],
      [N, 'Ve iskelenin ucunda, her sabahki gibi, kahverengi ceket ve kır bıyık. Haydar Bey. Martılara simit atıyor, her parçadan önce bir saniye bekliyor.'],
      [N, 'Ona pansiyonda kalmasını yazmıştın, o da hep beklerim demişti. Beklememiş. Ya da beklemeyi her sabahki gibi iskelede yapmayı seçmiş.', 'haydar_haber'],
      [N, 'Simitçinin tablasının önündeki kuyrukta bir çocuk annesinin elini çekiştirip martıları gösteriyor. Bir vapur daha yanaşıyor ve düdüğü iskelenin bütün tahtalarını titretiyor.'],
      [N, 'Ekin rampanın ortasında donuyor. Arkasından biri “Pardon” deyip yanından geçiyor, ama Ekin kıpırdamıyor. Gözleri iskelenin öbür ucunda, belki on beş metre ötede, babasında.'],
      [N, 'Haydar Bey başını kaldırmıyor, martılara bakıyor. Bir martı simidi havada kapınca yalnız başına, bir martıya gülüyor.'],
      [N, 'Ekin’in nefesi hızlanıyor. Elini cebine, zarfın olduğu ya da olmadığı cebe sokuyor. Eli boşlukta bir şey arıyor.'],
      [N, 'Zarf Ekin’in cebinde ve Ekin elini cebinin üstüne çok sıkı bastırıyor. Zarfın köşesi kapüşonlunun kumaşından belli oluyor.', 'zarf_geri'],
      [N, 'Ona bugün ver, ben yanında yürürüm demiştin. Ekin sana bakıyor ve gözlerinde bir soru var: şimdi mi, gerçekten mi?', 'baba_bugun'],
      ['ekin', 'Üç metre değil bu. On beş metre. Beş kere üç metre.'],
      [N, 'Haydar Bey’in poşetinde son birkaç parça kalmış. Her parçayı bir saniye tutup bırakıyor. Ekin onun ellerine bakarken bir şey hatırlıyor: köyde, tavukların yanında, aynı eller.'],
      [N, 'Ekin dudaklarını ısırıyor, bir şey söyleyecek gibi. “Baba” kelimesinin ilk harfi dudaklarında kalıyor ama ses çıkmıyor.'],
      [N, 'Kalabalık ikinizi rampanın sonuna, iskelenin tahtalarına itiyor. Haydar Bey hâlâ bakmıyor. Bir martı daha, bir parça daha. Ekin’in eli senin koluna yapışıyor. Ne yapacaksın?']],
      ipucu: 'Bir baba ve bir çocuk arasında on beş metre. Ekin’i itmek, yanında yürümek ya da onu bu anın dışına çıkarmak. Ekin’in bu yürüyüşü ne zaman ve nasıl yapacağını değiştirir.',
      choices: [
        { t: 'Ekin’in sırtına elini koy, hafifçe it: “Git. Şimdi. Ben buradayım.”', to: 'g6', set: 'ittin', guven: { ekin: -1 } },
        { t: 'Ekin’in elini tut. Birlikte, yavaşça, iskelenin ucuna doğru yürü.', to: 'g6', set: 'birlikte_yurudu', guven: { ekin: +1 } },
        { t: 'Kalabalığın arasına gir, Haydar Bey’in görüşünü kapat: “Ekin, şimdi git. Ben ona bakarım.”', to: 'g6', set: 'kacirdin', guven: { ekin: +1 } }] },

    g6: { set: 'iskele', on: ['haydar'], lines: [
      [N, 'Elini Ekin’in sırtına koyup hafifçe itiyorsun. Bir adım, iki adım. Duruyor, dönüyor. Gözlerinde bir şey kırılıyor. “Sen de mi?” Ters yöne, çarşıya koşuyor. Gri kapüşon bir görünüyor, sonra yok.', 'ittin'],
      [N, 'Ekin’in elini tutup beraber yürüyorsunuz. Bir, iki, beş, yedi. Eli titriyor. Sekizinci adımda duruyor: “Yapamıyorum. Bugün değil.” Elini bırakıp geri dönüyor. Kaçmıyor, yürüyor. Kalabalıkta kayboluyor.', 'birlikte_yurudu'],
      [N, 'Haydar Bey’le Ekin’in arasına, kalabalığa giriyorsun. Arkana bakmıyorsun. Ekin’in adımları uzaklaşıyor. Bir el omzunu bir kez sıkıp bırakıyor. Teşekkür. Gidiyor.', 'kacirdin'],
      [N, 'Haydar Bey başını kaldırıp seni görüyor ve yüzü aydınlanıyor. Sonra arkana, kalabalığa bakıyor. Gözleri bir an gri bir şeye takılıp kısılıyor, sonra bırakıyor. Bu şehirde bir sürü gri kapüşonlu var.'],
      ['haydar', 'Günaydın yavrum. Erken kalkmışsın. Vapurdan mı geliyorsun? Martılar bugün çok aç. Ekin’den haber var mı?'],
      [N, 'Simidin son parçasını sana uzatıyor. Martılar için mi senin için mi, belli değil. Alıyorsun, hâlâ ılık.'],
      [N, 'Haydar Bey’in yüzünde bir şey görmüş ama ne gördüğünü bilmeyen birinin ifadesi var. Bir rüyadan uyanıp son sahneyi hatırlamaya çalışan birinin.'],
      ['haydar', 'Az önce bir an... Neyse. Gözlerim yaşlandı. Her gri şeyi Ekin sanıyorum. Dün bir çöp poşetini Ekin sandım. Güldüm sonra. Bu şehirde çok gri var.'],
      [N, 'Ya Ekin’in avucundaki, ya senin cebindeki zarf. On beş metre, sekiz adım ve bir bugün değil.'],
      [N, 'Bir martı Haydar Bey’in omzunun üstünden, kanadı neredeyse kulağına değecek kadar yakından geçiyor ve Haydar Bey irkilmiyor bile. Bir haftada martılara alışmış, ya da bir haftada her şeye.'],
      ['haydar', 'Bu sabah bir rüya gördüm. Ekin küçük, ben genç. Köyün yolunda yürüyoruz. Ekin önden koşuyor. Ben “Yavaş” diyorum. Ekin dönüp “Baba, sen hızlan” diyor. Uyandım. Hızlanamadım.'],
      [N, 'Haydar Bey simit poşetini katlayıp cebine koyuyor. Martılar hâlâ başının üstünde dönüyor, poşetin boş olduğuna inanmıyorlar.'],
      [N, 'Cebinde kahverengi zarfın köşesi duruyor ve Haydar Bey’in gözleri senin yüzünde, Ekin’den haber bekliyor. Ne diyeceksin?', 'zarf_tut'],
      [N, 'Zarf artık Ekin’in cebinde, seninkinde yalnızca bir simit parçası var. Haydar Bey’in gözleri senin yüzünde, Ekin’den haber bekliyor. Ne diyeceksin?', '!zarf_tut']],
      ipucu: 'Haydar Bey bir şey sezdi. Ona doğruyu söylemek, susmak ya da Ekin’in mektubunu şimdi vermek. Bu babanın bu haftayı nasıl bitireceğini değiştirir.',
      choices: [
        { t: '“Ekin’i gördüm. Az önce. İyi. Saçlarını kesmiş. Size gelecek.”', to: 'g7b', set: 'haydar_gordum', guven: { ekin: -1 }, adim: 'o7_yan.haydar' },
        { t: '“Haber yok. Ama yakın. Hissediyorum.”', to: 'g7b', set: 'haydar_soyleme', guven: { ekin: +1 }, adim: 'o7_yan.haydar' },
        { t: 'Kahverengi zarfı çıkar, uzat: “Ekin bunu size yazdı.”', to: 'g7b', set: 'babama_verdi', if: 'zarf_tut', guven: { ekin: -1 }, toast: 'Haydar Bey zarfı iki eliyle aldı.', adim: 'o7_yan.haydar' }] },

    g7b: { set: 'sokak', on: ['sarp'], lines: [
      [N, 'Haydar Bey elini ağzına götürüyor. “Gördün mü? Şimdi mi? Burada mı?” Her yüze bakıyor. “Saçını mı kesmiş?” Hem gülüyor hem ağlıyor. “Gelecek. Gelecek. Tamam. Ben beklerim.”', 'haydar_gordum'],
      [N, 'Haydar Bey başını sallıyor. “Hissediyorsun. Ben de. Bu sabah martılar başkaydı.” Şaka gibi. Ama gözü kalabalıkta gri bir şey arıyor. Pansiyona dönerken iki kere arkasına bakıyor.', 'haydar_soyleme'],
      [N, 'Haydar Bey zarfı iki eliyle alıyor, bandına dokunuyor, açmıyor. Göğsüne bastırıyor. “Burada açmam. Pansiyonda, yalnız. Ekin benim önümde ağlamaz, ben de onun mektubunun önünde ağlamam.” Yavaş yavaş gidiyor.', 'babama_verdi'],
      [N, 'Saat on bir, Kadıköy çarşısı. Sahafların önünde eski plaklar. Bir çocuğun balonu elektrik tellerine takılıyor. Bu şehir bugün kimseye bir şeyi kolay geri vermiyor.'],
      [N, 'Telefonun titriyor, Sarp: “Kadıköy’deyim. Babamın ofisi burada. Bir toplantı, bana bir şey söyleyecekmiş. Kafamı boşaltmak için yürüyorum. Sen neredesin? Ceketin elimde.”'],
      [N, 'On dakika sonra Sarp elinde katlanıp bir poşete konmuş ceketinle sahafın önünde beliriyor. Kendi lacivert ceketini giymiş ama yakası yamuk. Uykusuz, gözlerinin altı koyu.'],
      ['sarp', 'Ceketin. Temiz. Kuru temizlemeciye verdim. Saçma, biliyorum. Bir gece kaldırımda omzuma kondu diye kuru temizleme. Ama öyle hissettim.'],
      [N, 'Poşeti alıyorsun. Ceketinin cebinde bir kâğıt olduğunu hissediyorsun ama çıkarmıyorsun.'],
      ['sarp', 'Kitabın son sayfasını açtım. Ekin’in notunu. Bütün gece o sayfaya baktım. Sonra ilk bölümü baştan çalıştım. Ortalamadan üç sapma uzakta olan, isterse ortalamaya gelirmiş. Ben ortalamaya gelmek istiyorum. Sadece bir kere.'],
      [N, 'Kitabın son sayfasındaki notu ona kaldırımda sen hatırlatmıştın: geçeceksin, ben söylüyorum.', 'sarp_not'],
      [N, 'Vapurda Ekin’e Sarp’ı seçtiğini söylemiştin ve Ekin ona söyle, finalden yetmiş alsın, ben söylüyorum de demişti. Şimdi o mesaj ağzında duruyor.', 'ekin_sarp'],
      [N, 'Ekin’i gördüğünü söylemiyorsun ama Sarp yüzünden anlıyor. “Sabah bir şey olmuş. İyi mi kötü mü?” İkisi de diyorsun. “Çoğu şey öyle.”'],
      [N, 'Sahafın camında kapağında bir tren olan eski bir plak duruyor. Sarp önce plağa, sonra sana bakıp yorgun ama gerçek bir gülümsemeyle gülümsüyor. Ne yapacaksın?']],
      ipucu: 'Sarp bir toplantıya, babasının karşısına gidiyor. Ona ne verdiğin, o odaya ne taşıyacağını belirler.',
      choices: [
        { t: 'Ceketi poşetten çıkar, giy. Sonra yanağına hızlı bir öpücük: “Toplantıya şans.”', to: 'g7', set: 'sarp_yanak', guven: { sarp: +1, ilgaz: -1 } },
        { t: 'Plağı al, ona uzat: “Babana hediye. Gece Yarısı Treni değil ama tren.”', to: 'g7', set: 'sarp_plak', guven: { sarp: +1 } },
        { t: '“Toplantıdan sonra ara. Ama ben şimdi Nurten Abla’yı aramalıyım.”', to: 'g7', set: 'sarp_sonra' }] },

    g7: { set: 'sokak', on: [], lines: [
      [N, 'Sarp bir an kıpırdamıyor. Elini yanağına götürüyor, bir şey düşmüş de arıyormuş gibi. “Şans” diyor, radyo sesinden çok daha küçük. Çarşıya yürüyor. İki kere dönüp bakıyor. İkincisinde gülüyor.', 'sarp_yanak'],
      [N, 'Sarp plağın kapağındaki trene uzun uzun bakıyor. “Babam trenleri severdi. Unutmuştum.” Koltuğunun altına alıyor. “Sağ ol. Cidden. Sağ ol.” Plak koltuğunun altında, kalkan gibi, gidiyor.', 'sarp_plak'],
      [N, 'Sarp başını sallıyor. “Tabii. Önce Ekin’in hikâyesi” diyor. Kızgın değil, anlıyor. Çarşının kalabalığında lacivert ceket bir süre görünüp kayboluyor.', 'sarp_sonra'],
      [N, 'Öğlen Kadıköy çarşısında balıkçılar, manavlar, peynirciler sıralanmış. Kalabalık, gürültü, ıslak taşlar. Bir balıkçı tezgâhına buz döküyor ve buzun sesi küçük bir şelale gibi çağıldıyor.'],
      [N, 'Bir kahvecinin önündeki taburede, duvarın dibinde oturuyorsun. Önünde dokunulmamış bir Türk kahvesi, elinde telefonun.'],
      [N, 'Arayacağın numara danışmanınki değil, Nurten Abla’nın kendi numarası. Kayıtlı değil, ama ilk günün akşamı, annenin isteğiyle, yemek yiyip yemediğini sormak için bir kez aramıştı.'],
      [N, 'Bir, iki kez çalıyor ve üçüncüde açılıyor. Arkada bir televizyonda bir dizi oynuyor, bir kadın ağlıyor. Nurten Abla sesi kısıyor.'],
      [N, 'Nurten Abla: “Efendim yavrum. Yemek yedin mi? Yemedin. Sesinden belli.”'],
      [N, 'Annenin cümlesi bu. Nurten Abla annenle konuşuyor olmalı, belki her gün. Annelerin Fısıltı Kutusu, Ilgaz haklıydı.'],
      [N, 'Ekin’i gördüğünü, vapuru, Saniye Hanım’ı, Kuzguncuk’u anlatıyorsun ve hattın öbür ucunda bir sessizlik oluyor. Televizyondaki kadın ağlamayı bırakıyor, biri onu teselli ediyor.'],
      [N, 'Nurten Abla: “Söyledi demek. İyi. Ben söyleyemezdim. Söz verdim.”'],
      [N, 'Sesi bulmaca çözerken kullandığı ses. Sakin, dikkatli, her harfi yerine koyarak.'],
      [N, 'Nurten Abla: “O gece kapıdaydım. Uyumuyordum. 03:17’de telefonum titredi. Okudum. Sonra merdivenden ayak sesi. Kart okuttu. Bana baktı. Ben ona baktım. “Git” dedim. “Ama bir yere gidersen beni ara.” İki gün aramadı. Üçüncü gece aradı. Kardeşimin anahtarı hep çantamda. Yıllardır. Kimse kullanmadı.”'],
      [N, 'Nurten Abla: “Saniye on yıldır kimseyle konuşmuyordu. Kocası öldü, kapandı. Ekin gitti, iki gün sonra beni aradı Saniye. “Bu çocuk sabah beşte kalkıp benim mutfağımı temizliyor” dedi. On yıl sonra ilk kez güldü telefonda.”'],
      [N, 'Denetimde Cengiz Bey’e otuz yıl önceki oda arkadaşını hatırlatıp bir hafta kazandırmıştı. Kimin için kazandığını o zaman da biliyordu.', 'denetim_sure'],
      [N, 'İlk kez nöbetini bırakıp pastayı ikinci kata taşımıştı. Ekin’in olmadığı bir doğum günü, Ekin’in nerede olduğunu bile bile.', 'kat_pasta'],
      [N, 'Pastadan bir dilimi peçeteye sarıp üstüne “E.” yazmış ve buzluğa koymuştu. O dilim belki Kuzguncuk’a, Saniye Hanım’ın buzluğuna gitti.', 'dilim_sakla'],
      [N, 'Nurten Abla: “Kızdın mı bana? Kızabilirsin. Sana her gün çay verdim, her gün sustum. Ama sen de sustun, değil mi? Herkes bu hikâyede bir şey sustu.”'],
      [N, 'Hattın öbür ucunda Nurten Abla’nın nefesi ve bir çay kaşığının bardağa çarpma sesi duyuluyor. Bir danışmanın arka odasında, öğle arasında, on iki yıldır aynı bardak.'],
      [N, 'Kahvenin köpüğü sönmüş, çarşı uğulduyor. Bir martı balıkçı tezgâhına konuyor ve balıkçı onu bir bezle kovalıyor. Ne diyeceksin?']],
      ipucu: 'Nurten Abla bir haftadır seninle aynı sırrı taşıyordu. Ona ne söylediğin, bundan sonra bu yurtta kimin yanında duracağını belirler.',
      choices: [
        { t: '“Teşekkür ederim. Ekin’i sen kurtardın. Biz değil.”', to: 'g7c', set: 'nurten_tesekkur', guven: { nurten: +1 } },
        { t: '“Bir hafta boyunca beni izledin. Her şeyi bildin. Ve hiçbir şey demedin.”', to: 'g7c', set: 'nurten_kizgin', guven: { nurten: -1 } },
        { t: '“Bu ikimizin arasında kalsın. Haydar Bey’e de, Cengiz Bey’e de.”', to: 'g7c', set: 'nurten_sir', guven: { nurten: +1, ekin: +1 } }] },

    g7c: { set: 'sokak', mood: 'gece', on: ['ilgaz'], next: 'g7sohbet', lines: [
      [N, 'Nurten Abla televizyonu kapatmış. “Ben kimseyi kurtarmadım. Bir anahtar verdim. Kurtulmak Ekin’in işi. Sen de bir anahtarsın, bilmiyor musun?” Kapatıyor. Kahven soğuk ama iyi.', 'nurten_tesekkur'],
      [N, 'Nurten Abla uzun süre susuyor. “Haklısın. İzledim. Bildim. Demedim. Benim işim bu. Camın arkasında oturmak” diyor. Sesi kırılmıyor ama inceliyor. “Akşam çay yine var. Gelmezsen anlarım.” Kapatıyor.', 'nurten_kizgin'],
      [N, 'Nurten Abla burnundan güler. “Bu kampüste bir Fısıltı Kutusu var, bir de bizim kutumuz. Bizimki küçük ama sağlam.” Kapatmadan: “Saniye’ye söyleyeyim, Ekin’e bir yorgan daha versin. Kuzguncuk soğuktur.”', 'nurten_sir'],
      [N, 'Akşamüstü Kadıköy rıhtımı. Deniz turuncu, pembe, mor. Taşlarda elinde çayla oturanlar, biri gitar çalıyor.'],
      [N, 'Telefonun titriyor, Ilgaz: “Arkana bak.” Arkana baktığında onu on adım geride, bir bankın yanında, montunun fermuarı çenesine kadar çekili, elinde bol tarçınlı iki bardak saleple görüyorsun.'],
      ['ilgaz', 'Gelme dedin. Gelmedim. Sabah gelmedim. Ama akşam için bir şey demedin. Teknik olarak.'],
      [N, 'Yanına oturup sıcak bardağı uzatıyor ve sıcaklık avuçlarına geçiyor. Ilgaz kendi bardağını içmiyor, sadece tutup denize bakıyor.'],
      ['ilgaz', 'Bütün gün telefonum elimdeydi. Bir şey olursa diye. Bir şey oldu mu, bilmiyorum. Yüzün bir şey olmuş diyor. Ama ne olduğunu söylemiyor.'],
      [N, 'Anlatmıyorsun. Ekin’in kısa saçlarını, babasının martılarını, sekiz adımı anlatmıyorsun. Ilgaz da sormuyor, yalnızca omzunu çok hafifçe omzuna yaslıyor ve sen çekmiyorsun.'],
      [N, 'Ilgaz kutunun artık Barış’ın göremeyeceği bir yerde olduğunu söylemişti. Şimdi o kutunun sahibi yanında, bir rıhtımda salep tutuyor. Hiçbir şey vermiyor, hiçbir şey istemiyor.'],
      ['ilgaz', 'Barış bugün odaya geldi. Eşyalarını almaya. Ben yoktum. Yatağının üstüne bir şey bırakmış. Benim laptopumun şarj aleti. Yenisini almış. Kutusu bile açılmamış. Bir de bir not: “Bu senin. Diğer her şey için de borçluyum.”'],
      [N, 'Barış’ın notları üst üste biniyor: özür dilerim kanka, asıl şey için değil, diğer her şey için borçluyum. Herkese bir şey borçlu olduğunu yazıyor. Neyi, hiçbir yere yazmıyor.'],
      [N, 'Güneş batıyor ve rıhtımda biri gitarında yanlış akorlarla Gece Yarısı Treni’ni çalmaya başlıyor. Ilgaz şarkıyı tanımıyor, sen tanıyorsun. Bir şey söylemeden şarkı bitene kadar dinliyorsunuz.'],
      [N, 'Ilgaz salebin son yudumunu içip bardağı ezip cebine koyuyor, çöp bulana kadar. Hep öyleydi. “Beraber dönelim. Bu sefer kapıda iyi geceler demeyeceğim. Merdivenin başına kadar yürüyeceğim. Kurallar ne kadar izin verirse.”']] },

    // Mini oyun (sohbet): akşam Haydar Bey tek parmakla yazıyor.
    g7sohbet: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Kampüse dönen otobüste telefonun titriyor. Haydar Bey. Her harf ayrı bir dokunuş, her kelime bir dakika.']],
      ipucu: 'Haydar Bey bir şey sezdi ama soramıyor. Ona yalan söyleme, ama Ekin’in sözünü de bozma.',
      oyun: { tur: 'sohbet', kim: 'haydar', soru: 'Haydar Bey yazıyor. Cevap ver.', akis: [
        ['haydar', 'yavrum'],
        ['haydar', 'bugun iskelede martilara iki poset attim. biri senin yerine'],
        { secenek: [
          { t: 'Martılar tok yatacak bu gece Haydar Bey.', y: 1, cevap: [['haydar', 'tok yatsinlar. ben de yemek yedim. pansiyonun corbasi']] },
          { t: 'Siz yediniz mi?', y: 0, cevap: [['haydar', 'yedim yedim. sen ye']] },
          { t: 'Yorgunum, sonra yazayım.', y: -1, cevap: [['haydar', 'tamam yavrum']] }] },
        ['haydar', 'zarfi actim. okudum. ekin yazmis', 'babama_verdi'],
        ['haydar', 'sabah bir an onu gordum sandim. gri bir sey. gozlerim'],
        { secenek: [
          { t: 'Gözleriniz iyi Haydar Bey. Yarın da iskelede olun.', y: 1, cevap: [['haydar', 'olurum. her sabah olurum']] },
          { t: 'Belki gerçekten gördünüz.', y: 0, cevap: [['haydar', 'belki. allah buyuk']] },
          { t: 'Her gri şey Ekin değil.', y: -1, cevap: [['haydar', 'biliyorum yavrum. biliyorum']] }] },
        ['haydar', 'iyi geceler yavrum. yarin da iskeledeyim']],
      sonucMetni: { iyi: 'Haydar Bey bir martı fotoğrafı gönderiyor. Bulanık. Martı mı simit mi belli değil.', orta: 'Haydar Bey “peki” yazıyor. Sonra “iyi geceler”.', kotu: 'Haydar Bey yazmayı bırakıyor. Ekranda “çevrimiçi” yazısı uzun süre kalıyor.' } },
      choices: [
        { t: 'Haydar Bey’i akşam yalnız bırakmadın.', to: 'g7sohbet_iyi', sonuc: 'iyi', set: 'g7_haydar_yakin', adim: 'o7_yan.aksam' },
        { t: 'Haydar Bey’le yazışma kısa kaldı.', to: 'g7sohbet_kotu', set: 'g7_haydar_kisa' }] },

    g7sohbet_iyi: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Otobüs köprüye çıkıyor, aşağıda bir vapurun ışıkları.'],
      [N, 'Bir pansiyonda bir baba, Kuzguncuk’ta bir oda arkadaşı. İkisi de aynı denize bakıyor olabilir.']],
      next: 'g8' },

    g7sohbet_kotu: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Telefonu ters çeviriyorsun. Bütün gün bir sırrı taşıdın, bir mesajı daha taşıyamadın.'],
      [N, 'Otobüsün camına başını yaslıyorsun. Cam soğuk, deniz karanlık.']],
      next: 'g8' },

    g8: { set: 'sokak', mood: 'gece', on: [], son: true, lines: [
      [N, 'Akşam kampüse dönüyorsun ve kantinde grubun masası boş. Ilgaz derste, Su işte, Barış yok, Sarp öğrenci işlerinde. Dört boş sandalyeden birinde sarı bere hâlâ duruyor.'],
      [N, 'Gece 214’te Profesör’ü suluyorsun, bir bardak, fazla değil. Mavi defter masada. Bugün Ekin’in yüzünü, kısa saçlarını, bir martıya simit atışını ve babasının gülüşünü gördün.'],
      [N, 'Akşam Sarp’tan bir mesaj gelmiş: “Babam aradı. Hiçbir şey demedi. Sadece final ne zaman dedi. Söyledim. Gelirim dedi. Gelir mi bilmiyorum. Ceketin hâlâ bende.”'],
      [N, 'Ilgaz akşam yazmış: “İskelede bir şey olursa diye telefonum bütün gün açıktı. Bir şey oldu mu?” Tek kelime yolluyorsun: “Oldu.” Cevabı bir nokta. Okudum, buradayım.', 'ilgaz_haber'],
      [N, 'Gece yarısı Haydar Bey’den bir mesaj geliyor: “Zarfı açtım. Okudum. Ekin’e söyle, babası kızgın değil. Babası sadece yorgun.” Altında bu sefer martı fotoğrafı yok. Yarım bir simidin fotoğrafı var.', 'babama_verdi'],
      [N, 'Ilgaz’la merdivenin başına kadar, kuralların izin verdiği kadar yürümüştünüz. Ilgaz orada durup iyi geceler dememiş, yalnızca “Yarın” demişti.'],
      [N, 'On birde annen arıyor, açmıyorsun. Mesaj: “Yorgunsun, biliyorum. Ilgaz’ın annesi dedi ki Ilgaz bugün çok mutluymuş. Neden acaba?” Üç gülen surat. Telefonu ters çeviriyorsun. Ama gülüyorsun.'],
      [N, 'Bütün akşam Ekin’den mesaj gelmiyor. Son görülme gizli. “Saçların güzel olmuş” yazıp gönderiyorsun, tek tik. Gece yarısına doğru iki tik oluyor. Mavi değil, ama iki.'],
      [N, 'Haydar Bey’in akşamki son mesajı hâlâ ekranda: “iyi geceler yavrum. yarın da iskeledeyim.”', 'g7_haydar_yakin'],
      [N, 'Haydar Bey’e akşam kısa yazmıştın. Ekranda onun cevabı: “peki yavrum.” Tek parmakla, dört harf.', 'g7_haydar_kisa'],
      [N, 'Bütün gün bir vapurla Ekin’in hayatına gidip geldin. Mavi defterin arasına vapur biletini koyuyorsun.', 'o7_vapur'],
      [N, 'Saat 03:17’de ekran yanıyor. Üç gecedir susan Fısıltı Kutusu yeniden 03:17’de. Eski bir alışkanlık geri dönmüş.'],
      [N, 'Fotoğraf yerel bir gazete sayfası: cüppeli Ekin, yanında takım elbiseli bir adam. Başlık: “Yıldız Vakfı’ndan Köyümüzün Gururuna Tam Burs.” Haydar Bey’in cebindeki kupürün aynısı.'],
      [N, 'Altında: “214’ün eski sakini. Köyünün gururu. Tam burslu. Aslında bahardan beri okumayan. Babası bu hafta Kadıköy’de bir pansiyonda. Öğrenci işlerinde ağladı diyorlar. Herkez ona selam söylesin.”'],
      [N, 'Gönderi 03:17’de atılmış ve bu sefer düzenlendi yazısı yok. Temiz, telaşsız, sanki biri bu gönderiyi günlerdir hazırlamış da yalnızca saatini beklemiş.'],
      [N, 'Fırın fotoğrafında da, kulüp fotoğrafında da hep bir telaş, bir düzeltme, bir gecikme vardı. Bu gönderide hiçbiri yok. Aynı hesap, başka bir el mi?'],
      [N, 'Yorumlar uçuyor: “Pansiyonun adını biliyorum.” “Huzur Pansiyon, iskelenin arkası.” “Babası bilmiyor muymuş?” “Vakfa ihbar edin.” Biri vakfın telefonunu yapıştırıyor.'],
      [N, 'Oda sessiz. Profesör, boş yatak. Bu gönderiyi şu an Kuzguncuk’ta bir telefon da okuyor olabilir. Umarım okumuyordur, diyorsun.'],
      [N, 'Gönderinin altında yüzlerce kalp, yüzlerce yorum var ve biri binlerce beğeniyle en üste çıkıyor: “Babası buraya kadar gelmiş, ona kimse söylememiş. Asıl ayıp bu.”'],
      [N, 'Haydar Bey telefonunda tek parmakla yazıyor ve Fısıltı Kutusu’nu bilmiyor. Ama köyünden biri, bir kuzen, bir komşu biliyor olabilir. Sarp’ın dediği gibi, herkes herkese yollar.'],
      [N, 'Saat 04:31’de telefonun çalıyor. Bilinmeyen bir sabit hat. Açınca yaşlı, telaşlı bir kadın sesi duyuyorsun, arkada bir siren.'],
      [N, '“Huzur Pansiyon’dan arıyorum. Haydar Bey’in telefonunda sizin numara var, İki yüz on dört diye kayıtlı. Haydar Bey düştü. Köyden biri telefonuna bir şey yollamış, okudu, kalktı, düştü. Ambulans aldı. Haydarpaşa mı Göztepe mi, bilmiyorum.”'],
      [N, '“Elinde kahverengi bir zarf vardı. Ambulansta da bırakmadı. Sedyede, göğsünün üstünde. Görevliler almak istedi, vermedi.”', 'babama_verdi'],
      [N, '“Elinde bir simit poşeti vardı. Boş. Onu bile bırakmadı. Ne bilmiyorum, ne arıyordu, kimi bekliyordu. Siz biliyorsunuz galiba.”', '!babama_verdi']],
      gelecek: 'Haydar Bey hastanede. Fısıltı Kutusu babayı da buldu. Ekin’e kim haber verecek, ve bu gece hesabın arkasındaki el kime ait?' }
  }
};
