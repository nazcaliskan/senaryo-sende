import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 4: "Yağmur Primi"
// Mekânlar: sokak (yağmur, banka önü), kafe (Lezzet Durağı), apartman (Saadet Hanım, Mert), iskele (Karaköy toplantısı).
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   cemoya_kos / yagmur_prim / cemoya_ses        Cemo'nun hesabı kapanınca
//   cop_al / cop_ret / cop_saka                  yağmurda çöp isteyen müşteri
//   koop_evet / koop_suphe / koop_tuba           Nazmi Usta'nın telefon siparişleri fikri (sezon sonu sapma)
//   yagmur_mert / yagmur_selin / yagmur_ikisi    yağmurda iki sipariş
//   cengiz_ara / cengiz_hoca / cengiz_yok        Saadet Hanım'ın adres defteri (cengiz_ulasti)
//   iskele_konus / iskele_arka / iskele_kac      Karaköy toplantısı
//   sozcu_evet / sozcu_hayir / sozcu_ali         Cemo'nun teklifi
//   banka_tasi / banka_izle / banka_155          çarşamba banka (delil: zarf)

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev k4_yagmur, yan k4_yan. d2 süreli karar (süre dolunca uygulama ikisini birden atar).
//   g4iskele: toplantıdan önce Cemo ile Ali bidon/varil kavgasının ortasında; Cemo etrafa bakmanı ister.
//   g4ara (ara): iskelede Kapıda’nın izi -> g4_yaka_karti (d5'te kalabalığı çeken adam, d6'da Cemo anar) / g4_kova (balıkçının kovası; d5'te anılır)
//   g4sohbet (sohbet): çarşamba sabahı annen Maslak plazasından dönüyor -> g4_anne_goz / g4_anne_birak (5. bölüm e3'te annen anar)
export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Saadet Hanım’ın buzdolabında bir not: “Savcı Kemal Bey. Perşembe saat üç. Şifre: Ankara.”', 'delil_dolap_notu'],
    ['Saadet Hanım’la bankaya beraber gitmeye söz verdin.', 'banka_birlikte'],
    ['Polise gideceğini söyledin. Saadet Hanım kapıyı yüzüne kapattı.', 'banka_polis'],
    ['Burak Bey’in ekranında kırmızı halkalı bir harita gördün: kuryeler, kümeler.'],
    ['Gruba bir ekran görüntüsü düştü: Cemo’nun hesabı kalıcı olarak kapatıldı.']],
  gorevler: [
    { id: 'k4_yagmur', ad: 'Yağmurda kimseyi bırakma', alt: 'Bonus iki katı, şehir sırılsıklam. Cemo yolda kaldı, Saadet Hanım bankaya gidiyor.',
      adimlar: [{ id: 'cemo', ad: 'Cemo’yu yalnız bırakma' }, { id: 'defter', ad: 'Saadet Hanım’ın ailesine ulaş' }, { id: 'iskele', ad: 'İskelede Kapıda’nın izini bul' }, { id: 'anne', ad: 'Annene gözünü açık tut de' }], gerek: 3,
      odul: { set: 'k4_yagmur', guven: { cemo: +1 }, not: 'Nazmi Usta yarın çorbana fazladan limon koyacak. Kimse söylemeden.' } },
    { id: 'k4_yan', ad: 'Yağmurda bir kapıda kal', yan: true, alt: 'Aynı yağmurda iki kapı. Birinde biraz fazla kal.',
      adimlar: [{ id: 'kedi', ad: 'Yavruya bir ad koy' }, { id: 'mert', ad: 'Mert’in çayını bitir' }], gerek: 1,
      odul: { not: 'Biri bu gece senin için bir ses kaydı dinleyecek ya da bir kediye mama koyacak.' } }],
  nodes: {
    g4soguk: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Islak rıhtımda boş bir benzin bidonu. Üstünde bir adam, elinde megafon yok. Sesi yetiyor.'],
      [N, 'Kırk kask aynı yöne dönmüş. Kırmızı, yeşil, turuncu, mor. Suyun üstünde Galata’nın ışıkları titriyor.'],
      [N, '“Bizim aramızdan biri konuşsun” diyor adam. Gözleri kalabalığın içinde seni buluyor.'],
      [N, 'Bu soruyu duymadan önce bir levrek poşeti taşıyacaksın. Salı, öğlen on bir.']],
      next: 'd0' },

    d0: { set: 'sokak', mood: 'yagmur', bolum: 'Bölüm 4 · Yağmur Primi', on: [], lines: [
      [N, 'Salı, öğlen on bir. Gökyüzü bir anda açılıyor ve İstanbul’un üstüne kova kova su boşaltıyor. Kaskın camı bir akvaryum.'],
      [N, 'Telefon gidonda titriyor. Kapıda: “Yağmur bonusu ikiye katlandı! Her teslimata otuz lira! Islanmak hiç bu kadar kazandırmamıştı!” Kapıcık bir şemsiyenin altında dans ediyor.'],
      [N, 'Kapıcık şemsiyenin altında. Sen değilsin. Yağmurluğunun içine su girmiş, sırtından aşağı bir dere akıyor. Ayakkabıların iki küçük havuz.'],
      [N, 'Sabahtan beri gruptaki o ekran görüntüsü aklından çıkmıyor. Cemo’nun hesabı kalıcı olarak kapatıldı. Altı yıl. Bir tuşla.'],
      [N, 'Bir otobüs durağının altına sığınıyorsun. Durakta üç kişi var: bir öğrenci, bir teyze, bir başka kurye, yeşil çantalı. Kurye sana başını sallıyor. Sen de ona. Yağmurda kuryeler birbirine selam verir, başka zaman vermez.'],
      [N, 'Teyze ikinize bakıp “Yazık” diyor. “Bu yağmurda.” Sonra çantasından iki şeker çıkarıp uzatıyor. Naneli. Yeşil çantalı kurye şekeri alıp gidiyor, yağmurun içine, bir şey demeden. Sen kalıyorsun.'],
      [N, 'Telefon çalıyor. Cemo. Sesi yağmurun altında boğuk geliyor.'],
      ['cemo', 'Kardeşim. Benzinlikteyim. Çay ocağının altında. Hesap gitti. İtiraz ettim, otomatik cevap geldi. Kapıcık’lı. “Kararımız kesindir.” Bir paket bana kararını söylüyor, düşünebiliyor musun?'],
      ['cemo', 'Annem bilmiyor. Kız kardeşimin dershane taksiti cuma. Ben bir şey isteyeceğim diye aramadım. Sadece birinin sesini duymak istedim.'],
      [N, 'Dün Burak’a iskeleyi haber vermiştin. Cemo’nun hesabı sabah dörtte kapandı. Saat sırası kafanın içinde dönüp duruyor. Sebep sen misin? Bilmiyorsun. Bilmemek daha kötü.', 'iskele_burak'],
      [N, 'Dün gruba iskelede olacağını yazmıştın. Cemo şimdi seni arıyor, belki o yüzden. Grupta adı olan herkesin sesi şu an ona lazım.', 'iskele_evet'],
      [N, 'Islak bir sokak köpeği benzinliğin önünde silkeleniyor, bütün suyu bir müşterinin pantolonuna sıçrıyor. Adam bağırıyor, köpek kuyruk sallıyor. İstanbul’da yağmurun herkese farklı bir anlamı var.'],
      [N, 'Ekranda iki sipariş birden yanıp sönüyor. Otuz lira, otuz lira. Yağmur yağdıkça şehir aç, aç şehir cömert. Bugün belki bin lira çıkar. Belki daha fazla.'],
      [N, 'Benzinlik on dakika ötede. Cemo hattın öbür ucunda susuyor, yağmur susmuyor.']],
      ipucu: 'Yağmur bonusu bugün yağar, yarın yağmaz. Bir dostun sesi de öyle. Hangisinin daha çabuk geçeceğini sen tartacaksın.',
      choices: [
        { t: '“Geliyorum abi. Kıpırdama.” Siparişleri reddet.', to: 'd0b', set: 'cemoya_kos', guven: { cemo: +2, puan: -1 }, adim: 'k4_yagmur.cemo' },
        { t: '“Abi akşam iskelede konuşalım. Yağmur bonusunu kaçırmayayım.”', to: 'd0b', set: 'yagmur_prim', guven: { puan: +1, cemo: -1 } },
        { t: 'Yolda sesli mesaj at: “Abi, ben buradayım. Her şey bitmedi.”', to: 'd0b', set: 'cemoya_ses', guven: { cemo: +1 }, adim: 'k4_yagmur.cemo' }] },

    d0b: { set: 'sokak', mood: 'yagmur', on: ['cemo?cemoya_kos'], lines: [
      [N, 'Benzinliğin arkası bir göl. Cemo çay ocağının sundurmasının altında, motorunun selesine oturmuş. Kaskı kucağında. Seni görünce kalkmıyor. Sadece yanına yer açıyor.', 'cemoya_kos'],
      ['cemo', 'Sipariş reddettin mi lan? Kabul oranın? Deli misin sen? Otur. Otur şuraya. Çay ısmarlayamıyorum, hesabım yok. Şaka şaka, nakit var.', 'cemoya_kos'],
      [N, 'İkiniz yağmuru seyrediyorsunuz. Cemo hiç konuşmuyor. Bu yirmi dakikada Cemo’dan bir kere bile “kardeşim” çıkmıyor. Bu Cemo için kalp krizi demek.', 'cemoya_kos'],
      [N, 'Cemo “Tamam kardeşim, akşam” diyor. Sesinde kızgınlık yok. Bir şey yok. Hattın kapanma sesi, yağmurdan daha yüksek geliyor.', 'yagmur_prim'],
      [N, 'Sesli mesajı yolluyorsun. Kaskın içinden, yağmurun altında, sesin titrek çıkıyor. Bir dakika sonra Cemo cevap veriyor. Sesli değil, yazılı. Tek kelime: “Biliyorum.”', 'cemoya_ses'],
      [N, 'Yağmur devam ediyor. Kapıda bir sipariş daha yolluyor. Kabul ediyorsun. Teslimat adresi Feriköy, dördüncü kat, asansörsüz. Bu şehirde asansörler sanki kuryelerden kaçıyor.'],
      [N, 'Kapıyı bir adam açıyor, atletli, terlikli. Siparişi alıyor. Sonra arkasından iki büyük çöp poşeti çıkarıyor, kapının önüne koyuyor.'],
      [N, '“Aşağı inerken şunları da konteynere atıversene” diyor. “Yağmurda inmek istemiyorum.” Sen sırılsıklam duruyorsun. Kaskından damlayan su paspasın üstünde küçük bir göl yapıyor.'],
      [N, 'Adam bunu gerçekten istiyor. Gülmüyor. Poşetlerden biri sızdırıyor. İçinden balık kokusu geliyor. Dün akşam balık yemişler. Belki levrek.'],
      [N, 'Adamın telefonu elinde. Kapıda uygulaması açık. Yıldız ekranı. Başparmağı yıldızların üstünde bekliyor.']],
      ipucu: 'Bazı müşteriler kurye ile kapıcıyı, kapıcı ile insanı karıştırır. Cevabın bir yıldızı etkiler ama asıl neyi etkileyeceğini o başparmak bilmez.',
      choices: [
        { t: 'Poşetleri al. Hiçbir şey deme. Yıldız yıldızdır.', to: 'd1', set: 'cop_al', guven: { puan: +1 } },
        { t: '“Kusura bakmayın abi, kuryeyim, çöpçü değilim.” Kibarca reddet.', to: 'd1', set: 'cop_ret', guven: { cemo: +1, puan: -1 } },
        { t: '“Çöp teslimatı Kapıda Premium’da var abi. Ayda doksan dokuz lira.”', to: 'd1', set: 'cop_saka' }] },

    d1: { set: 'kafe', on: ['nazmi', 'tuba', 'cemo'], lines: [
      [N, 'Poşetleri alıyorsun. Biri merdivende yırtılıyor. Levrek kılçıkları üçüncü katın sahanlığına saçılıyor. Toplamaya çalışıyorsun. Adamın beş yıldızı bildirim olarak düşüyor. Elin balık kokuyor.', 'cop_al'],
      [N, 'Adam kaşlarını kaldırıyor. “Peki” diyor, poşetleri içeri çekiyor, kapıyı kapatıyor. Merdivenleri inerken bildirim düşüyor. Üç yıldız. Yorum: “Kurye yardımsever değildi.”', 'cop_ret'],
      [N, 'Adam bir saniye bekliyor. Sonra kahkahayı basıyor. “Premium” diyor, “iyiymiş.” Poşetleri içeri alıyor, sana yirmi lira bahşiş veriyor. “Esprisine” diyor. Dört yıldız. Bir yıldızını mizah götürdü.', 'cop_saka'],
      [N, 'Öğleden sonra üç. Lezzet Durağı’nın mutfağına bir ördek gibi giriyorsun. Su damlıyor. Nazmi Usta tek bir bakışla bir havlu fırlatıyor.'],
      ['nazmi', 'Kuru çorap var mı sende? Yok. Tuba, kızım, dolaptaki yedek çorapları getir.'],
      ['tuba', 'Dayı onlar benim çoraplarım! Üstünde ay yıldız deseni var! Burç çorabı onlar!'],
      ['nazmi', 'Getir dedim. Burcu da kurusun.'],
      [N, 'Hamza bulaşıkhaneden bir sandalye getirip sobanın yanına koyuyor. Lokantanın eski bir kuzine sobası var, otuz yıldır kışın yanar. Ayaklarını uzatıyorsun. Çoraplarının buharı tütüyor.'],
      [N, 'Ay yıldızlı çoraplar ayağında, kurye çorbası önünde. Kapı açılıyor ve Cemo içeri giriyor. Sırılsıklam. Ama gülüyor. Cemo’nun gülüşü sel gibi, her yere taşıyor.'],
      ['cemo', 'Usta, ben artık kurye değilim. Resmen. Kapıda beni sildi. Bana bir iş ver. Bulaşık, soğan, ne olursa.'],
      [N, 'Nazmi Usta kepçeyi bırakıyor. Önlüğünü siliyor. Cemo’nun karşısına oturuyor. Usta oturduğunda mutfak susar. Hamza bile musluğu kapatıyor.'],
      ['nazmi', 'Bulaşık Hamza’nın. Soğan benim. Sana başka bir iş var. Benim telefonla sipariş veren müşterilerim var. Otuz yıllık. Yaşlılar, emekliler. Uygulama nedir bilmezler. Kapıda bu siparişlerden komisyon alıyor, ben de söyleyemiyorum.'],
      ['nazmi', 'Lokantanın eski motoru arkada duruyor. Benim rahmetli kardeşimindi. Sen o motorla benim telefon siparişlerimi götür. Komisyon yok. Ücreti ben veririm, bahşiş senin.'],
      [N, 'Cemo bir an konuşamıyor. Sonra sana dönüyor. Gözleri parlıyor ama yağmurdan değil.'],
      ['cemo', 'Usta, bir motor yetmez. Mahallede başka lokantalar da var. Hepsi aynı dertte. Bizim gibi kuryeler de var. Hepsi aynı dertte. Bunu büyütürsek...'],
      ['tuba', 'Büyütürsek bir uygulama yaparız. Adı “Tuba Getir.” Logosu da ben. Bir kristal küre, kanatlı.']],
      ipucu: 'Bir motor, bir lokanta, bir telefon defteri. Bugün küçük bir fikir; ona ne kadar inanırsan o kadar büyür.',
      choices: [
        { t: '“Ben de varım. Hafta sonları sizin siparişleri ben götürürüm.”', to: 'd2', set: 'koop_evet', guven: { cemo: +1 } },
        { t: '“Usta, uygulamasız bu iş dönmez. Ama denemeye değer.”', to: 'd2', set: 'koop_suphe', guven: { puan: +1 } },
        { t: '“Tuba Getir’in logosu kanatlı kristal küre olacaksa ben çekilirim.”', to: 'd2', set: 'koop_tuba' }] },

    d2: { set: 'sokak', mood: 'yagmur', on: [], lines: [
      [N, 'Cemo elini masanın üstünden uzatıyor. Sıkıyorsun. Nazmi Usta ikinizin elinin üstüne bir kepçe koyuyor. Mühür. Tuba bunun fotoğrafını çekiyor. “Tarihi an” diyor.', 'koop_evet'],
      [N, 'Nazmi Usta başını sallıyor. “Doğru söylüyorsun” diyor. “Ama otuz yıl önce de uygulama yoktu, çorba gidiyordu.” Cemo sana bakıyor, bir şey demiyor. Ama defterine bir şey yazıyor.', 'koop_suphe'],
      [N, 'Tuba sana bir kaşık fırlatıyor. Cemo gülmekten iki büklüm. Nazmi Usta kepçeyi üç kere vuruyor. Bu sefer “yeter” değil, “devam.” Mutfakta bir fikir doğuyor, kristal küre logosuyla.', 'koop_tuba'],
      [N, 'Akşam beş. Yağmur hâlâ yağıyor ve ekranda iki sipariş aynı anda yanıp sönüyor. İkisi de tanıdık.'],
      [N, 'Birincisi Cihangir, yedinci kat. “Mercimek, ekstra limon. Yağmurda sipariş verdiğim için özür dilerim. Gerçekten.” Mert.'],
      [N, 'İkincisi Feriköy. Ama adres bir klinik değil, bir sokak köşesi. “Kedi maması, küçük boy. Ve bir havlu. Acil. Lütfen. Köşedeki kırmızı arabanın yanındayım.” Selin.'],
      [N, 'Dün gece Mert’e “Çarşamba gelirim” yazmıştın. Mert yarını beklemiyor gibi. Ya da bekliyor ve bugünü de istiyor.', 'mesaj_mert'],
      [N, 'Dün gece Selin’e “Gece neredeysen oradayım” yazmıştın. Şimdi Selin gece değil, gündüz, bir sokak köşesinde. Bir havluyla.', 'mesaj_selin'],
      [N, 'Kaskının camını siliyorsun. Bir el kadar temiz yer açılıyor, gerisi buğu. Dünyaya bir pencereden bakıyorsun. Kapıda bu pencerenin hangi tarafa açılacağını bilmiyor. Sen biliyorsun. Galiba.'],
      [N, 'Uygulama iki siparişi aynı anda kabul etmene izin veriyor. Ama iki yön tam ters. Biri yokuş yukarı, öbürü yokuş aşağı. Yağmur bonusu ikisinde de otuz lira.'],
      [N, 'Algoritma için iki teslimat iki nokta. Senin için iki nokta iki yüz.']],
      sure: 8,
      ipucu: 'Algoritma iki noktayı birleştirmeyi önerir. Ama aynı yağmurda iki ayrı kapıda aynı anda olamazsın; birinin bekleyeceğini bil.',
      choices: [
        { t: 'Cihangir. Yedinci kat. Mert.', to: 'd3m', set: 'yagmur_mert', guven: { mert: +1 } },
        { t: 'Feriköy. Kırmızı araba. Selin.', to: 'd3s', set: 'yagmur_selin', guven: { selin: +1 } },
        { t: 'İkisini birden kabul et. Önce Selin, sonra Mert. Hızlı ol.', to: 'd3s', set: 'yagmur_ikisi', guven: { puan: +1 }, varsayilan: true }] },

    d3s: { set: 'sokak', mood: 'yagmur', on: ['selin'], lines: [
      [N, 'Feriköy. Kırmızı bir arabanın yanında, kaldırımda çömelmiş biri. Yağmurluk yok. Saçları yüzüne yapışmış. Selin. Arabanın altına bakıyor.'],
      ['selin', 'Geldin! Mamayı aç. Kutuyu değil, poşeti. Sesini çıkar. Kediler poşet sesine gelir. İnsanlar da gelir aslında, ama kediler daha dürüst.'],
      [N, 'Arabanın altında, tekerleğin dibinde, avuç içi kadar bir yavru kedi. Sırılsıklam. Gözleri kocaman. Titriyor.'],
      [N, 'Poşeti hışırdatıyorsun. Yavru bir adım atıyor. Sonra geri kaçıyor. Selin kıpırdamıyor. Yağmur Selin’in ensesinden önlüğünün içine akıyor. Umursamıyor.'],
      ['selin', 'Annesi sabah buradaydı. Bir araba çarptı. Ben kaldırdım. Kurtaramadım. Bu tek kalan. Üç saattir buradayım. Nöbetimden çıktım, eve gitmedim.'],
      [N, 'Bir apartmanın kapısından bir teyze başını uzatıyor. “Kızım üç saattir orada, ben söyledim, eve gir, şemsiye al dedim, dinlemedi” diyor. Sonra sana bir şemsiye uzatıyor. Kurye üstüne şemsiye. Mahallenin ikinci anayasa maddesi.'],
      [N, 'Selin bunu süslemeden söylüyor. Ama elleri titriyor. Soğuktan mı, başka bir şeyden mi, bilmiyorsun.'],
      [N, 'Yere yatıyorsun. Islak asfaltın üstüne, kaskınla, yağmurluğunla. Elini arabanın altına uzatıyorsun, avucunda bir tutam mama. Bir dakika. İki. Yavru avucuna burnunu değdiriyor.'],
      [N, 'Sonra avucuna tırmanıyor. Bu kadar. Bu kadar basit. Selin havluyu açıyor, yavruyu sarıyor. Göğsüne bastırıyor. Bir süre ikiniz de kaldırımda oturuyorsunuz. Yağmurun içinde.'],
      ['selin', 'Pamuk tırmığından sonra kedilerle aran iyi olmamalıydı. Ama bak. Seni sevdi. Kurye türü memeli, kedi fısıldayan.'],
      [N, 'Selin sana bakıyor. Yüzü ıslak. Gülüyor. İlk defa sivri değil. İlk defa sadece gülüyor.'],
      ['selin', 'Bunu da ben adlandırmayacağım. Bağlanırım. Sen koy.', 'selin_dikis'],
      ['selin', 'Bunun adını sen koy. Ben koyarsam bağlanırım. Gerçi bağlandım galiba. Üç saattir bu arabanın altına bakıyorum.', '!selin_dikis'],
      [N, 'Ekranda Mert’in siparişi hâlâ bekliyor. Kapıcık sabırsız: “Teslimat gecikiyor!” Yağmur yavaşlıyor. Selin’in elleri hâlâ titriyor.', 'yagmur_ikisi']],
      ipucu: 'Bir yavru, bir havlu, bir kaldırım. Burada kalan bir şey kazanır. Giden de bir şey kazanır, ama aynı şey değil.',
      choices: [
        { t: '“Adı Yağmur olsun. Klişe ama gerçek.” Kal, kliniğe kadar yürü.', to: 'd4', set: 'selin_yagmur', guven: { selin: +2, puan: -1 }, adim: 'k4_yan.kedi' },
        { t: 'Ceketini çıkar, Selin’in omzuna koy. “Adı sende kalsın.”', to: 'd4', set: 'selin_ceket', guven: { selin: +1 } },
        { t: '“Adı Kapıcık olsun. İntikam.” Sonra Mert’in siparişine koş.', to: 'd3m', set: 'selin_kapicik', guven: { selin: +1, puan: +1 }, if: 'yagmur_ikisi', adim: 'k4_yan.kedi' }] },

    d3m: { set: 'apartman', mood: 'yagmur', on: ['mert'], lines: [
      [N, 'Selin yavruyu göğsüne bastırıyor. “Kapıcık” diyor. “Bir paket gibi uçacak mı?” Gülüyor. Sen motora binerken arkandan bağırıyor: “Yarım mühendis! Ellerini yıka!”', 'selin_kapicik'],
      [N, 'Cihangir. Yedi kat. Merdivenlerde ıslak ayak izlerin. Yedinci katta kapı açık. Mert kapının eşiğinde, elinde bir havlu bekliyor.'],
      ['mert', 'Havlu! Ve çay! Ve özür. Yağmurda sipariş vermemem lazımdı. Ama çorbayı bahane ettim. Gelmeni istedim.'],
      [N, 'Mert bunu düz söylüyor. Sonra söylediğini duyup kızarıyor. Havluyu kafana atıyor, yüzünü görmeyesin diye.'],
      [N, 'Daire bugün farklı. Mikrofonlar balkona doğru çevrilmiş. Balkon kapısı açık, yağmur sesi içeri doluyor. Mert bütün gün yağmuru kaydediyormuş.'],
      ['mert', 'Gerçek yağmur. Biliyor musun, biz oyunlarda gerçek yağmuru kullanmayız. Gerçek yağmur gerçek gibi durmaz. Poşetle yaptığımız daha gerçekçi. Komik değil mi?'],
      [N, 'Mert hoparlörden bir şey açıyor. Senin motorun. Ama bu sefer bir sahnenin içinde, bir karakter yağmurda bir yaşlı kadının kapısına koşuyor. Kapı açılıyor. Bir kedi miyavlıyor.'],
      ['mert', 'Senden esinlendim. Saadet Hanım’ı bana anlatmıştın. Merak etme, isim yok. Sadece bir sahne. Oyunun yönetmeni bayıldı. Kuryenin bir hikâyesi olsun dedi.', 'mert_cati'],
      ['mert', 'Kafamdan uydurdum. Bir kurye, yaşlı bir kadın, bir kedi. Yönetmen bayıldı. Kuryenin bir hikâyesi olsun dedi. Sence gerçek hayatta böyle kuryeler var mı?', '!mert_cati'],
      [N, 'Masanın üstünde senin motorunun ses dosyası açık. Dalga dalga bir grafik. Mert dosyanın adını değiştirmiş: “Fıstık, yağmur, umut.” Umut kelimesini her dosyaya koyuyor. Sebebini sormuyorsun.'],
      ['mert', 'Bir de şu var. Balkonda bir mikrofon bıraktım, gece boyunca kaydediyor. Sabah dinliyorum. Şehrin uykusu. Saat dörtte bir kurye motoru geçiyor her gece. Hep aynı saatte. Belki sensin.'],
      [N, 'Mert sana bir bardak çay uzatıyor. Ellerin soğuk, bardak sıcak. Mert’in parmakları seninkilere bir saniye fazla değiyor. Bir saniye. Ölçülebilir bir süre.'],
      ['mert', 'Yarın stüdyoya geliyorsun, değil mi? Motoru getir. Bir de seni. Seni getir.']],
      ipucu: 'Islak bir havlu, sıcak bir bardak, yarına bir davet. Bu kapıda kalmanın da, gitmenin de bir sesi var; Mert ikisini de kaydeder.',
      choices: [
        { t: '“Gelirim. Ama sahnedeki yaşlı kadın gerçek. Ve başı dertte.”', to: 'd4', set: 'mert_anlat', guven: { mert: +2 }, adim: 'k4_yan.mert' },
        { t: 'Çayı bitir. Havluyu geri ver. “Yarın.” Gülümse.', to: 'd4', set: 'mert_yarin', guven: { mert: +1 }, adim: 'k4_yan.mert' },
        { t: '“Mert, ben şu an hiçbir şeye hazır değilim.”', to: 'd4', set: 'mert_hazir_degil', guven: { mert: -1, anne: +1 } }] },

    d4: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Kliniğe kadar yürüyorsunuz. Yavru Selin’in göğsünde, Fıstık senin elinde, itilerek. Selin kapıda durup “Yağmur” diyor. “Klişe. Ama gerçek.” Kapı kapanıyor. Camdaki “Gerçekten” kelimesi buğulanmış.', 'selin_yagmur'],
      [N, 'Ceketini Selin’in omzuna koyuyorsun. Selin itiraz etmiyor. Bu bir mucize. Kliniğe giderken dönüp bakıyor. “Ceketini getiririm” diyor. “Belki. Belki de vermem.”', 'selin_ceket'],
      [N, 'Mert’in yüzü değişiyor. Gülüşü siliniyor, yerine dikkat geliyor. “Anlat” diyor. Anlatıyorsun. Mert sonuna kadar dinliyor, sonra kalkıp bir mikrofonu kutusuna koyuyor. “Ses kaydı” diyor. “Bir gün işine yarayabilir. Benim işim bu.”', 'mert_anlat'],
      [N, 'Havluyu geri veriyorsun. Mert havluyu alıyor, katlıyor, katlıyor, bir daha katlıyor. “Yarın” diyor. Kapı kapanırken bir gıcırtı. Bu sefer Mert kaydediyor, biliyorsun.', 'mert_yarin'],
      [N, 'Mert başını sallıyor. “Anladım” diyor. Kızmıyor. Sadece biraz soluyor, bir çiçek gibi. “Ama yarın stüdyo yine geçerli. İş olarak.” İş olarak. Bu iki kelime yedi katın her basamağında yankılanıyor.', 'mert_hazir_degil'],
      [N, 'Akşam yedi. Saadet Hanım’ın kapısı. Bu sefer sipariş yok. Kendin geldin. Zili iki kere çalıyorsun.'],
      [N, 'Saadet Hanım kapıyı açıyor. Bugün saçları toplanmış, üstünde lacivert bir elbise. Sanki bir sınava hazırlanıyormuş gibi.'],
      [N, 'Polise gideceğini söylediğin günden beri bu kapı sana kapalıydı. Saadet Hanım şimdi açıyor ama içeri almıyor. Eşikte konuşuyorsunuz.', 'banka_polis'],
      [N, 'Yarın bankaya beraber gidecektiniz. Saadet Hanım bunu hatırlıyor. “Kapıda duracaktın” diyor. “Unutmadın, değil mi?”', 'banka_birlikte'],
      [N, 'Haber videosunu iki kez izlemişti. Saadet Hanım şimdi sana “O videodaki kadın” diyor, “çok saftı. Ben öyle değilim. Değil mi?” Cevabı senden istiyor.', 'banka_ogret'],
      [N, 'Salonun köşesindeki sehpada eski, deri kaplı bir adres defteri. Kenarları kabarmış, bazı sayfaları bantla tutturulmuş. Saadet Hanım mutfağa çay koymaya gidiyor.'],
      [N, 'Defter açık. C harfi. “Cengiz, yeğenim, Ankara.” Altında bir cep numarası, bir de ev numarası. Cengiz’e Saadet Hanım’ın telefonundan ulaşamamıştınız. Belki bu numara başka.'],
      [N, 'Dün buzdolabının notunu aklına yazmıştın, Cengiz’i bulmaya karar vermiştin. İşte. Defter önünde.', 'not_cengiz'],
      [N, 'Mutfaktan çaydanlığın sesi. Saadet Hanım bir şarkı mırıldanıyor, Fransızca. Kırk yıl önce sınıfta söylettiği bir şarkı olmalı.']],
      ipucu: 'Bir defter, bir numara ve bir mutfaktan gelen şarkı. Aileyi devreye sokmanın da birkaç yolu var; birini seçince öbürü kapanır.',
      choices: [
        { t: 'Numarayı kendi telefonuna kaydet. Mutfaktan dönmeden Cengiz’i ara.', to: 'd4b', set: ['cengiz_ara', 'cengiz_ulasti'], guven: { saadet: -1 }, adim: 'k4_yagmur.defter' },
        { t: 'Defteri Saadet Hanım’a götür. “Beraber arayalım. Ev numarasından.”', to: 'd4b', set: ['cengiz_hoca', 'cengiz_ulasti'], guven: { saadet: +1 }, adim: 'k4_yagmur.defter' },
        { t: 'Defteri kapat. Bu onun ailesi, senin değil.', to: 'd4b', set: 'cengiz_yok', guven: { saadet: +1 } }] },

    d4b: { set: 'sokak', mood: 'gece', on: ['volkan'], lines: [
      [N, 'Merdiven boşluğuna çıkıp arıyorsun. Üç çalışta açıyor. Uykulu bir erkek sesi. “Cengiz.” Kendini tanıtıyorsun. Kurye. Halası. Savcı. Para. Cengiz bir süre susuyor.', 'cengiz_ara'],
      [N, 'Ev numarasından arıyorsunuz. Saadet Hanım ahizeyi tutuyor, sen yanında. Bir kadın açıyor, Cengiz’in eşi. Cengiz’i çağırıyor. Saadet Hanım “Ben iyiyim” diyor ilk cümle olarak. İyi olmayan herkesin ilk cümlesi.', 'cengiz_hoca'],
      ['cengiz', 'Halam abartır. Yaşlı. Geçen sene de komşusunun kedisini çaldılar diye polis çağırdı. Kedi balkondaymış. Ama tamam, bakarım. Cuma gelmeye çalışırım. Belki.', 'cengiz_ulasti'],
      [N, 'Cuma. Belki. Perşembe saat üçe bir gün kala, cuma belki. Hat kapanıyor. Cengiz’in sesi Ankara kadar uzak, Ankara kadar resmi.', 'cengiz_ulasti'],
      [N, 'Defteri kapatıyorsun. Saadet Hanım çayı getiriyor. Bir saat oturuyorsunuz, Rauf’u anlatıyor, öğrencilerini, bir vapurda ilk buluşmalarını. Savcıdan hiç bahsetmiyor. Sen de. Kapıdan çıkarken “Yarın” diyor. Sadece bu.', 'cengiz_yok'],
      [N, 'Kurtuluş’tan Karaköy’e iniyorsun. Tarlabaşı’nın ışıkları, Tepebaşı’nın virajı. Şişhane’de kırmızı ışık. Yanında bir motor duruyor. Kırmızı ceket.'],
      [N, 'Volkan. Kaskının camını kaldırıyor. Gözlerinin altı mor ama gülüyor. Çantasında Kapıda logosu yok, düz siyah bir çanta.'],
      ['volkan', 'İskeleye mi? Ben gelmiyorum dedim ya. Esra’nın kontrolü var yarın. Ama sana bir şey söyleyeyim, aramızda kalsın. Yarın bir iş var. Büyük. Sonra bir ay çalışmasam olur.'],
      [N, '“Nerede” diye soruyorsun. Volkan omuz silkiyor. “Adres yarın gelir. Hep son anda gelir. Tek bildiğim, Kurtuluş tarafı. Yine Kurtuluş. Kurtuluş’ta herkesin bir avukatı var galiba.”'],
      [N, 'Kurtuluş. Yarın. Değil, Saadet Hanım’ın günü perşembe, yarın çarşamba. Volkan’ın işi başka. Başka bir yaşlı, başka bir kapı, başka bir kadife kutu mu? Bilmiyorsun.'],
      ['volkan', 'Bak bana öyle bakma. Cemo gibi bakıyorsun. Ben evrak taşıyorum. Esra’nın doğumunda sezaryen olacakmış, özel hastane istiyor. Devlette sıra üç ay.'],
      [N, 'Işık yeşile dönüyor. Volkan gaza basıyor, Karaköy’e değil, Galata’ya doğru, yokuş yukarı. Kırmızı ceket bir an sokak lambasının altında parlıyor, sonra kayboluyor.'],
      [N, 'Kaskının içinde Cemo’nun cümlesi: iyi çocukları da kullanırlar. Bir de annenin cümlesi: susma. İki cümle Şişhane yokuşunda çarpışıyor.']],
      next: 'g4iskele' },

    d5: { set: 'iskele', mood: 'gece', on: ['cemo', 'ali'], lines: [
      [N, 'Gece on bir. Karaköy iskelesi. Yağmur durmuş. Rıhtım ıslak, ışıklar suyun üstünde titriyor. Ve motorlar. Kırk, belki elli motor yan yana, ışıkları denize dönük.'],
      [N, 'Kuryeler. Farklı uygulamaların farklı renkli çantaları. Kırmızı, yeşil, turuncu, mor. Bir gökkuşağı gibi ama yorgun bir gökkuşağı. Herkes kaskını kolunun altına almış.'],
      [N, 'Ali de gelmiş. Sivas’tan, alçılı koluyla. Otobüsle. On iki saat. “Telefonla bağlanırım dedim ama dayanamadım” diyor.'],
      [N, 'Cemo bir benzin bidonunun üstüne çıkıyor. Elinde megafon yok, sesi yeter. Adana sesi bir megafon zaten.'],
      ['cemo', 'Kardeşlerim! Benim hesabım kapandı. Sebep: topluluk kurallarının ihlali. Hangi kural? Benim kuralım şu: biz konuşuruz. Biz soru sorarız. Bizim de bir sesimiz var.'],
      [N, 'Cemo’nun sesi suyun üstünden Haydarpaşa’ya kadar gidiyor gibi. Galata Köprüsü’nün altındaki balıkçılar bile dönüp bakıyor. Bir tanesi oltasını toplayıp kalabalığın arkasına geliyor, dinlemek için.'],
      ['cemo', 'Kapıda bizim sigortamızı ödemiyor. Kazada kolumuzu kırınca bandajlı bildirim atıyor. Puanımızı gece dörtte rastgele düşürüyor. Bunu bir kişi söylerse kapatırlar. Elli kişi söylerse?'],
      ['ali', 'Elli kişiyi de kapatırlar abi!'],
      [N, 'Herkes gülüyor. Cemo da gülüyor. Sonra ciddileşiyor.'],
      ['cemo', 'Kapatırlar. Ama cuma akşamı saat sekizle on arası, en yoğun saat, hepimiz uygulamayı kapatırsak? Bütün uygulamalarda. Bütün İstanbul. İki saat. Sipariş gitmez. O zaman konuşurlar.'],
      [N, 'Yanında duran, mor çantalı bir kurye, Bangladeşli bir genç, kırık bir Türkçeyle soruyor: “Kapatınca para kesmek?” Ali ona dönüyor, alçılı koluyla işaret ediyor. “Para zaten kesik kardeşim. Kolum da kırık.” Genç gülüyor. Anlamış.'],
      [N, 'İskelede bir uğultu. Birileri alkışlıyor, birileri başını sallıyor, birileri telefonuna bakıp sessizce motoruna doğru geri geri yürüyor.'],
      [N, 'Rıhtımın ucunda, sokak lambasının altında, iki adam duruyor. Kurye değiller. Kask yok, çanta yok. Ellerinde telefon. Telefonlar iskeleye dönük.', 'iskele_burak'],
      [N, 'Kalabalığın kenarında kask takmamış biri telefonuyla toplantıyı çekiyor. Yakası boş. Cebindeki kartın sahibi o olmalı. Ozan K., Saha Operasyon.', 'g4_yaka_karti'],
      [N, 'Kovası devrilen balıkçı hâlâ sana bakıyor. Cemo konuşurken bile. Elinde üç istavrit, gözünde bir hesap.', 'g4_kova'],
      [N, 'Cemo sana bakıyor. Kalabalığın içinde, kırk kask arasında, gözleri seni buluyor. Sesi bir ton alçalıyor.'],
      ['cemo', 'Bizim aramızdan biri konuşsun. Benim hesabım yok, ben dışarıdan konuşuyorum. İçeriden biri. Genç biri.']],
      ipucu: 'Elli kask, bir bidon, bir soru. Burada konuşmanın bedelini Burak’ın haritası ödetir, susmanın bedelini ise bu rıhtım.',
      choices: [
        { t: 'Bidonun üstüne çık. Konuş. Ne biliyorsan.', to: 'd6', set: 'iskele_konus', guven: { cemo: +2, puan: -2 } },
        { t: 'Arkada kal. Kaskını tak. Dinle.', to: 'd6', set: 'iskele_arka', guven: { puan: +1 } },
        { t: 'Telefona bak, “annem” de, motoruna doğru yürü.', to: 'd6', set: 'iskele_kac', guven: { cemo: -1, anne: +1 } }] },

    d6: { set: 'iskele', mood: 'gece', on: ['cemo', 'ali'], lines: [
      [N, 'Bidonun üstüne çıkıyorsun. Bacakların titriyor. Elli kask sana dönüyor. Bir saniye ne diyeceğini bilmiyorsun. Sonra ağzından ilk cümle çıkıyor: “Ben dün bir müdüre kahve götürdüm.”', 'iskele_konus'],
      [N, 'Anlatıyorsun. Burak’ı, yulaf sütünü, ekrandaki haritayı, kırmızı halkaları. İskelede kimse kıpırdamıyor. Bir vapur düdük çalıyor, kimse dönüp bakmıyor.', 'iskele_konus'],
      [N, 'Telefonunu kaldırıyorsun. “Kaydı var” diyorsun. “Kırk iki dakika. Kaptan Kurye. Grubu ispiyonla. Hepsi burada.” Bir uğultu. Sonra bir alkış. Sonra elli alkış.', 'burak_kayit'],
      [N, 'Arkada kalıyorsun. Kaskının camı aşağıda. Cemo bir başkasını işaret ediyor, Ali konuşuyor, alçılı kolunu kaldırarak. İskele gülüyor, sonra susuyor, sonra yine gülüyor. Sen dinliyorsun. Dinlemek de bir şey. Ama yalnızca biraz.', 'iskele_arka'],
      [N, 'Motoruna doğru yürüyorsun. Arkanda Cemo’nun sesi: “Kim konuşacak?” Cevap veren biri çıkıyor. Senin sesin değil. Motoru çalıştırıyorsun. Fıstık’ın sesi iskelede bir an yankılanıyor. Herkes duyuyor.', 'iskele_kac'],
      [N, 'Toplantı dağılıyor. Motorlar tek tek çalışıyor, ışıklar Galata Köprüsü’ne doğru akıyor. Cemo ve Ali iskelenin ucunda, denize bakıyorlar. Sen yanlarına gidiyorsun.'],
      ['ali', 'Ben yarın Sivas’a dönüyorum. Annem kolumu görmüş, ağladı. Annem ağlayınca dönmem lazım. Ama cuma akşamı telefondan kapatırım uygulamayı. Sivas’tan bile.'],
      [N, 'Cemo bir sigara yakıyor. Cemo sigara içmez. Bunu herkes bilir. Sigarayı yakıp içmiyor, sadece elinde tutuyor, dumanın denize gitmesini izliyor.'],
      [N, 'Karaköy’ün balıkçı tezgâhları kapanmış, kaldırımda buz ve tuz kokusu kalmış. Bir martı bir ekmek parçası için iki kediyle kavga ediyor. Kediler kazanıyor. Bu şehirde kediler hep kazanır.'],
      ['cemo', 'Hakan bu iskelede sigara içerdi. Ben içmem. Ama bazen yakarım. Onun için.'],
      ['cemo', 'Bak sana bir şey söyleyeceğim. Cuma eylemi için bir sözcü lazım. Basın gelir belki. Burak gelir belki. Benim hesabım yok, beni dinlemezler. Senin hesabın var. Senin puanın var. Sen gençsin, okumuşsun.'],
      [N, 'Burak’ın teklifine evet demiştin. Kaptan rozeti. Cemo bunu bilmiyor. Ya da biliyor ve sana yine de bunu soruyor. Cemo’nun yüzünden okuyamıyorsun.', 'iskele_burak'],
      [N, 'Burak’ın teklifi cumaya kadar geçerli. Cemo’nun eylemi cuma. Aynı gün, iki ayrı kapı.', 'burak_dusun'],
      ['cemo', 'O kartı bana ver. Ozan K. Demek Kapıda bu iskelede. Sözcünün yüzü de o telefonda olacak, bunu bil.', 'g4_yaka_karti'],
      ['cemo', 'Sözcü olursan kapatırlar seni de. Bunu bil. Yalan söylemeyeceğim. Ama sözcü olursan bu iskelede bir şey değişir. Hakan’ın sigarası söner.']],
      ipucu: 'Bir sözcünün adı herkesin ağzında olur; uygulamanın haritasında da. Bu kararın bedeli puanla ödenir, getirisi başka bir şeyle.',
      choices: [
        { t: '“Tamam abi. Sözcü benim.”', to: 'd7', set: 'sozcu_evet', guven: { cemo: +2, puan: -2 } },
        { t: '“Abi yapamam. Annem, kredi, okul. Ama arkanda olurum.”', to: 'd7', set: 'sozcu_hayir', guven: { anne: +1 } },
        { t: '“Ali olsun. Kolunu gösterir, herkes anlar. Ben yanında dururum.”', to: 'd7', set: 'sozcu_ali', guven: { cemo: +1 } }] },

    d7: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'iskele', mood: 'gece', on: ['cemo'], lines: [
      [N, 'Cemo sigarayı denize atıyor. Söndü. Sonra sana sarılıyor. Adana usulü, kemikleri çatırdatan bir sarılma. “Kardeşimmm” diyor. Kulağına. Bir kere. Sonra bırakıyor.', 'sozcu_evet'],
      [N, 'Cemo başını sallıyor. “Anlıyorum” diyor. “Annen önce gelir. Hep önce gelir.” Sigarayı denize atıyor. Söndü. Ama bir duman izi hâlâ havada asılı.', 'sozcu_hayir'],
      [N, 'Ali gözlerini kocaman açıyor. “Ben mi?” diyor. Sonra alçılı kolunu havaya kaldırıyor. “Kolum konuşsun!” Cemo gülüyor. Sigarayı denize atıyor. Söndü.', 'sozcu_ali'],
      [N, 'Gece yarısı. Fıstık’la Galata Köprüsü’nden geçiyorsun. Haliç simsiyah. Balıkçılar oltalarını toplamış. Köprünün üstünde bir sen, bir de iki martı.'],
      [N, 'Telefon titriyor. Kırmızı ışıkta duruyorsun, ekrana bakıyorsun.'],
      [N, 'Selin’den: “Yağmur mamayı bitirdi. Uyuyor. Ceketin hâlâ bende. Yıkadım. Kedi tüyü çıkmadı. Hiç çıkmayacak sanırım.”', 'selin_ceket'],
      [N, 'Selin’den: “Yağmur mamayı bitirdi. Klişe isim ama tuttu. Bütün klinik ona Yağmur diyor. Sen koydun diye. Bu bir veteriner raporu.”', 'selin_yagmur'],
      [N, 'Selin’den: “Kapıcık mamayı bitirdi. İsmi berbat. Ama her bağırdığımda koşarak geliyor. Belki kuryeler gibi.”', 'selin_kapicik'],
      [N, 'Mert’ten: “Ses kaydını dinledim. Saadet Hanım’ın hikâyesini anlatırken sesin bir yerde kırılıyor. O kırılmayı oyuna koymayacağım. O senin.”', 'mert_anlat'],
      [N, 'Mert’ten: “Yarın saat dörtte stüdyo. Beyoğlu, İstiklal’in arkası. Kask getir. Limon bende.”', 'yagmur_mert'],
      [N, 'Annenden: “Ofis temizliği iki saatte bitti. Plazanın tuvaletinde senin uygulamanın logosu vardı. Turuncu paket. Kanatlı. Fırçayla sildim. Gülme.”'],
      [N, 'Annen Kapıda’nın plazasını mı temizliyor? Hangi plaza? Maslak mı? Bir an kırmızı ışık yeşile dönüyor, arkandan bir taksi korna çalıyor.'],
      [N, 'Annene yazıyorsun: “Hangi plaza anne?” Cevap hemen geliyor: “Maslak. Yirmi ikinci kat. Duvarda biz bir aileyiz yazıyor. Onu da sildim. Lekeliydi.” Sonra bir gülme yüzü. Annenin ilk gülme yüzü.'],
      [N, 'Annen her gece Burak’ın masasını silecek. Burak’ın yulaf sütlü bardaklarını çöpe atacak. Bu şehir, bir ipin iki ucunu hep aynı mahallede düğümler.'],
      [N, 'Mesajlara cevap yazmıyorsun. Hepsini okuyup telefonu cebine koyuyorsun. Köprünün ortasında Fıstık’ı durduruyorsun, bir dakika. Haliç’in üstünde Süleymaniye ışıklı. Yarın çarşamba.']],
      next: 'g4sohbet' },

    // Toplantıdan önce, ortasından başlayan bir kavga: Cemo ile Ali, bidon mu varil mi.
    g4iskele: { set: 'iskele', mood: 'gece', on: ['cemo', 'ali'], lines: [
      ['ali', 'Abi bu bidon değil, bu varil! Üstüne çıkarsan denize uçarsın!'],
      ['cemo', 'Varil de olsa çıkarım. Hakan bu iskelede kasaya çıkıp konuşmuştu. Bugün kasa yok.'],
      [N, 'Gece on bire çeyrek var. Rıhtım daha yarı boş. Cemo boş bir benzin bidonunu tekmeyle düzeltiyor. Ali alçılı koluyla tutmaya çalışıyor, tek eliyle, yanlış eliyle.'],
      ['ali', 'Sivas’tan on iki saat otobüsle geldim, kolum alçıda, bir de varil mi tutayım?'],
      ['cemo', 'Kolun alçıda diye geldin zaten. Kolunu gösterirsin, konuşmaya gerek kalmaz.'],
      ['ali', 'Kolumu gösteririm, annem haberlerde görür. Annem görünce öbür kolumu da kırar.'],
      [N, 'Cemo gülüyor. Bugün ilk defa. Sonra sana dönüyor, sesini alçaltıyor.'],
      ['cemo', 'Kardeşim, sen etrafa bir bak. Burak’ın adamları gelir. Hep gelirler. Kask takmazlar, oradan anlarsın.'],
      ['ali', 'Bir de balıkçının kovasına basma. Geçen sefer biri bastı, adam bizi oltayla kovaladı.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme abi, ciddiyim. Annem terlikle de atar.' }, { t: '(Ali’nin omzuna vur)', y: 0 }, { t: 'Gelmeseydin.', y: -1, ifade: 'kizgin', cevap: 'Gelmesem içim rahat eder miydi?' }] }],
      next: 'g4ara' },

    // Mini oyun (ara): toplantıdan önce iskele; Kapıda’nın izi.
    g4ara: { set: 'iskele', mood: 'gece', lines: [
      [N, 'İskelede on dakikan var. Gişe kapalı, fener yanıyor, tahtalar ıslak. Kask takmayan birini arıyorsun. Ya da onun bıraktığı bir şeyi.']],
      ipucu: 'Kask takmayan biri kalabalıktan önce gelir, ışığın altında durur. Balıkçının kovası ise yalnızca belaya çıkar.',
      oyun: { tur: 'ara', soru: 'Toplantı başlamadan iskeleye bak. Kapıda burada mı?', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'fener', ad: 'Fener direği', t: 'Direğin dibinde, ıslak bir yaka kartı. “Kapıda · Saha Operasyon · Ozan K.” İpi kopmuş. Sahibi aceleyle buradan geçmiş.' },
          { yer: 'paspas', ad: 'İskele tahtaları', t: 'Tahtaların arasına sıkışmış bir kâğıt: elle çizilmiş bir iskele, üstünde kırmızı halkalar. Burak’ın ekranındaki haritanın kâğıt hali.' },
          { yer: 'gise', ad: 'İskele gişesi', bos: true, t: 'Gişe kapalı. Camda bir kâğıt: “Son sefer 23.45.” Cemo’nun konuşması bundan kısa sürse iyi olur.' },
          { yer: 'can', ad: 'Can simidi', bos: true, t: 'Can simidinin ipine bir çocuk ayakkabısı bağlanmış. Hikâyesini kimse bilmiyor. Sormak da istemiyorsun.' },
          { yer: 'mavi_kova', ad: 'Mavi kova', bos: true, t: 'Kovada üç istavrit. Kova devriliyor. İstavritler tahtada zıplıyor. Balıkçı yavaşça başını kaldırıyor.' }],
        sonucMetni: { tamam: 'Kartı ve kâğıdı montunun iç cebine sokuyorsun. Cemo bidonun üstüne çıkıyor.', eksik: 'İstavritlerden biri denize geri atlıyor. Balıkçı hâlâ sana bakıyor. Cemo bidonun üstüne çıkıyor.' } },
      choices: [
        { t: 'Kapıda’nın iskelede bıraktığı izi buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_yaka_karti', adim: 'k4_yagmur.iskele' },
        { t: 'Balıkçının kovasını devirdin.', to: 'g4ara_kotu', set: 'g4_kova' }] },

    g4ara_iyi: { set: 'iskele', mood: 'gece', on: ['ali'], lines: [
      [N, 'Kartı Ali’ye gösteriyorsun. Ali okuyor, ıslık çalıyor, ıslık yarıda kalıyor.'],
      ['ali', 'Saha operasyon. Saha neresi abi? Biz miyiz saha?'],
      [N, 'Kâğıdı açıp fenerin ışığına tutuyorsun. Kırmızı halkalardan biri tam bu iskelenin üstünde. Halkanın içine biri kurşun kalemle bir tarih yazmış: bugünün tarihi.']],
      next: 'd5' },

    g4ara_kotu: { set: 'iskele', mood: 'gece', on: ['ali'], lines: [
      [N, 'İstavritleri tek tek kovaya geri koyuyorsun. Biri elinden kayıp denize atlıyor. Balıkçı bir şey demiyor. Demesi gerekmiyor.'],
      ['ali', 'Söyledim abi. Kovaya basma dedim. Oltası nerede, bir bak.'],
      [N, 'Oltası yanında. Balıkçı oltasını yavaşça kucağına alıyor. Sen yavaşça kalabalığın içine giriyorsun.']],
      next: 'd5' },

    // Mini oyun (sohbet): çarşamba sabahı annen gece vardiyasından dönüyor, Maslak plazasından.
    g4sohbet: { set: 'sokak', lines: [
      [N, 'Çarşamba sabahı, yedi buçuk. Annen gece vardiyasından dönüyor. Metrobüsten yazıyor. Uyumamış, belli. Mesajlarında noktalama yok.']],
      ipucu: 'Annen o plazada görünmez biri. Görünmez biri her şeyi görür. Ondan ne istediğin, onun işini de belirler.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen Maslak’tan dönüyor. Yaz.', akis: [
        ['anne', 'uyandın mı'],
        ['anne', 'maslakta duvarda kocaman yazı var. biz bir aileyiz'],
        ['anne', 'ailesi olan adam gece ikide masada yarım yulaf sütü bırakmaz'],
        { secenek: [
          { t: 'O masa kimin anne, adını gördün mü?', y: 1, cevap: [['anne', 'kupada yazıyor. burak. kupasına adını yazdıran adamdan korkarım ben']] },
          { t: 'Sen o masaya dokunma anne.', y: 0, cevap: [['anne', 'dokunmam. silerim sadece. silmek dokunmak sayılmaz']] },
          { t: 'Uyu anne, sonra konuşuruz.', y: -1, cevap: [['anne', 'sonra. hep sonra. peki']] }] },
        ['anne', 'sen bugün nerdesin'],
        { secenek: [
          { t: 'Bir teyzeyle bankaya gidiyorum.', y: 1, cevap: [['anne', 'teyzeyi yalnız bırakma. bankada herkes yalnızdır'], ['anne', 'babanla ilk hesabı açtığımızda ben de yalnızdım. o gün öğrendim']] },
          { t: 'İş. Yağmur bitti, normal iş.', y: 0, cevap: [['anne', 'normal iş diye bir şey kalmadı bu şehirde']] },
          { t: 'Söyleyemem anne.', y: -1, cevap: [['anne', 'söyleyemem diyen çocuk bir şey saklıyordur. ben de saklıyorum. ödeştik']] }] },
        ['anne', 'gözümü açık tutayım mı orda'],
        { secenek: [
          { t: 'Tut anne. Ama dikkat et.', y: 1, sonuc: 'goz', cevap: [['anne', 'tamam. temizlikçiyi kimse görmez. ben herkesi görürüm']] },
          { t: 'Tutma. İşin gider.', y: 0, sonuc: 'birak', cevap: [['anne', 'peki. kapatıyorum gözümü. birini']] }] }],
        sonucMetni: { goz: 'Annen bir kalp atıyor. Sonra bir süpürge. Annenin emojileri az ve kesin.', birak: 'Annen “tamam” yazıyor. Sonra “uyuyorum.” Uyumuyor.' } },
      choices: [
        { t: 'Annene gözünü açık tutmasını söyledin.', to: 'd8', sonuc: 'goz', set: 'g4_anne_goz', guven: { anne: +1 }, adim: 'k4_yagmur.anne' },
        { t: 'Annene o masadan uzak durmasını söyledin.', to: 'd8', sonuc: 'birak', set: 'g4_anne_birak' },
        { t: 'Annene yazamadın. Banka bekliyor.', to: 'd8' }] },

    d8: { set: 'sokak', on: ['saadet'], lines: [
      [N, 'Çarşamba sabahı, dokuz buçuk. Şişli’de bir banka şubesi. Yağmur dinmiş, kaldırımlar parlak. Karşı kaldırımda Fıstık’ın üstünde oturuyorsun. Camdan içerisi görünüyor.'],
      [N, 'Saadet Hanım lacivert elbisesiyle sırada. Elinde nüfus cüzdanı, bir de küçük bir not kâğıdı. Arkasında takım elbiseli genç bir adam yok. Bugün yalnız gelmiş. Ya da öyle görünüyor.'],
      [N, 'Kapıda durmaya söz vermiştin. Banka kapısının önünde, cam kapının yanında duruyorsun. Güvenlik görevlisi sana iki kere bakıyor. Kask kolunun altında. Kuryeler bankalarda hep şüphelidir.', 'banka_birlikte'],
      [N, 'Polise gideceğini söylemiştin. Gitmedin. Saadet Hanım’ın “bir daha bu kapı açılmaz” cümlesi seni durdurdu. Ama buraya geldin. Uzaktan. Kapı açılmasa da kaldırım açık.', 'banka_polis'],
      [N, 'Bankanın önünde sabah telaşı. Bir adam elinde bir dosyayla koşuyor, bir kadın bebek arabasını kapıdan sokmaya çalışıyor, güvenlik görevlisi yardım ediyor. Tuba burada olsa “tekerlekli bir şey” derdi.'],
      [N, 'Telefonunda Kapıda bildirimi: “Çevrimdışısın! Sabah siparişleri seni bekliyor!” Kapıcık sana bir saat gösteriyor. Saat dokuz otuz yedi. Kapıcık bugün de dakik.'],
      [N, 'Uygulamayı kapatıyorsun. Bu sabah teslimat yok. Bu sabah bir kaldırım, bir cam ve camın arkasında lacivert elbiseli bir kadın var.'],
      [N, 'Memur kız Saadet Hanım’la konuşuyor. Bir şey soruyor. Saadet Hanım cevap veriyor, kısa. Memur kız bir müdüre bakıyor. Müdür başını sallıyor. Para sayma makinesinin sesi camdan bile duyuluyor.'],
      [N, 'Yirmi dakika. Saadet Hanım çıkıyor. Kolunun altında bir banka zarfı. Kalın. Çok kalın. Zarfın kenarı yırtılmış, içinden banknotların kenarı görünüyor.'],
      [N, 'Saadet Hanım seni görüyor. Yüzünde utanç ile rahatlama aynı anda. Zarfı göğsüne bastırıyor, Rauf’un bilezik kutusunu bastırdığı gibi.'],
      ['saadet', 'Dört yüz bin. Bütün birikimim. Rauf’un emekli ikramiyesi. Memur kız “Emin misiniz teyzeciğim” dedi üç kere. Ben de “Eminim” dedim üç kere. Kırk yıl sınıfta “emin misiniz” diye soran bendim.'],
      ['saadet', 'Cengiz aradı dün gece. Söylemeye kalktım, sonra Savcı Bey’in sözü aklıma geldi. Söylemedim. Ona da söyleme. Yeğenime söyleme.', 'cengiz_ulasti'],
      [N, 'Zarf kolunun altında. Saadet Hanım’ın kolu ince, zarf kalın. Bir kapkaççı bir saniyede alır. Bir dolandırıcı bir telefonla alır. Yarın saat üç.'],
      [N, 'Saadet Hanım zarfın kenarını düzeltiyor, yırtığı kapatmaya çalışıyor. Kapanmıyor. Parmakları beceriksiz. Kırk yıl kâğıt katlamış, yaprak kesmiş, kurdele bağlamış parmaklar. Bugün bir zarfı kapatamıyor.'],
      [N, 'Bir kurye geçiyor yanınızdan, mor çantalı. Saadet Hanım irkiliyor, zarfı daha sıkı tutuyor. Sonra sana bakıyor. Sen de kuryesin. Ama sen Nazmi’nin çocuğusun. Bu ikisinin farkını yalnızca o biliyor.'],
      [N, 'Kaldırımda insanlar geçiyor, simitçi bağırıyor, bir otobüs duruyor. Kimse bu zarfı görmüyor. Sen görüyorsun.']],
      ipucu: 'Dört yüz bin lira bir kadının kolunun altında. Taşırsan yük senin olur; izlersen kanıt; ararsan kapı kapanabilir ama bir başka kapı açılabilir.',
      choices: [
        { t: '“Ver ben taşıyayım. Eve kadar. Sonra ne yapacağımıza bakarız.”', to: 'd9', set: 'banka_tasi', delil: 'zarf', guven: { saadet: +1 } },
        { t: 'Zarfın fotoğrafını çek. Sonra arkasından yürü, uzaktan.', to: 'd9', set: 'banka_izle', delil: 'zarf' },
        { t: 'Bankanın güvenliğine git: “Bu teyze dolandırılıyor. Yüz elli beşi arayın.”', to: 'd9', set: 'banka_155', guven: { saadet: -2, anne: +1 } }] },

    d9: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Zarfı alıyorsun. Ağır. Para bu kadar ağır mı olur? Kâğıt sonuçta. Ama bu kâğıt bir ömür. Saadet Hanım kolunu senin koluna takıyor. Kurtuluş’a yürüyorsunuz. Yirmi dakika. Hiç konuşmadan.', 'banka_tasi'],
      [N, 'Fotoğrafı çekiyorsun: banka logosu, zarfın yırtık kenarı, saat. Sonra Saadet Hanım’ın on adım arkasından yürüyorsun. O dönüp bakmıyor. Ama biliyor, sen arkasındasın. Omuzları bunu söylüyor.', 'banka_izle'],
      [N, 'Güvenlik görevlisine söylüyorsun. Adam telsizine bir şey diyor. Müdür dışarı çıkıyor, Saadet Hanım’ı nazikçe içeri çağırıyor. Saadet Hanım sana bakıyor. Bir bakış. Sınıftan atılan öğrencinin aldığı bakış.', 'banka_155'],
      [N, 'Yarım saat sonra Saadet Hanım çıkıyor. Zarf hâlâ kolunun altında. “Kendi paramı istedim” diyor müdüre. “Kimseye hesap vermem.” Müdür kâğıt imzalatmış, uyarmış, ama durduramamış. Yasal olarak durduramıyor.', 'banka_155'],
      [N, 'Saadet Hanım sana dönmeden yürüyor. Sen arkasından. Kurtuluş’a kadar. Hiç dönmüyor. Kapıya kadar.', 'banka_155'],
      [N, 'Merdivende bigudili komşu teyze yine kapısını aralamış. Zarfı görüyor. Bir şey demiyor. Ama kapısını kapatmıyor, açık bırakıyor. Bu mahallede açık bırakılmış bir kapı, “buradayım” demektir.'],
      [N, 'Dördüncü kat. Saadet Hanım zarfı mutfak masasına koyuyor. Rauf’un bilezik kutusunun yanına. İkisi yan yana. Bir ömür ve bir evlilik.'],
      [N, 'Pamuk masaya atlayıp zarfın üstüne oturuyor. Dört yüz bin liranın üstünde bir kedi. Saadet Hanım onu indirmiyor. “Bırak” diyor, “o da korusun.”'],
      [N, 'Saadet Hanım iki bardak çay koyuyor. Ellerini bardağa sarıyor. Sesi ince. “Kırk yıl çalıştım” diyor. “Rauf da çalıştı. Biz hiç tatile gitmedik. Hep dedik, emekli olunca. Emekli olunca Rauf hastalandı.”'],
      [N, 'Saadet Hanım zarfa bakıyor. “Bu para bir tatildi” diyor. “Bir Paris tatili. Hiç gitmediğimiz. Kırk yıl Fransızca öğrettim, Paris’i hiç görmedim. Komik, değil mi?” Komik değil. İkiniz de gülmüyorsunuz.'],
      [N, 'Tam o anda telefon çalıyor. Cep telefonu. Gizli numara. Saadet Hanım açıyor. Hoparlör son ses, her zamanki gibi.'],
      [N, 'Kibar ses. “Saadet Hanım, Savcı Kemal. Bankadan çıktığınızı biliyoruz. Çok güzel. Her şey yolunda. Yanınızda kimse var mı?”'],
      [N, 'Saadet Hanım sana bakıyor. Bu sefer “Yok” demeden önce bir saniye duraksıyor. Bir saniye. Sonra “Yok” diyor.'],
      [N, 'Ses devam ediyor. “Çok güzel. Yarın saat üçte bir görevlimiz gelecek. Para ve altınları teslim alacak. Tutanak tutacak. Görevlimiz dikkat çekmemek için kurye kılığında gelecek. Kapıyı açınca şifreyi soracak.”'],
      [N, '“Şifre Ankara. Siz Ankara dediğinizde paketi teslim edeceksiniz. Görevli size bir makbuz verecek. Bu iş bitince hesabınız temizlenecek.”'],
      [N, 'Saadet Hanım telefona “Peki efendim” diyor. Sesi bu sefer titriyor. Telefonu bırakırken ahize masaya çarpıyor, çay bardağı sallanıyor. Pamuk zarfın üstünden fırlıyor.'],
      [N, 'Kurye kılığında. Saadet Hanım yavaşça başını kaldırıp sana bakıyor. Senin turuncu çantana. Kaskına. Kapıda logolu yağmurluğuna.'],
      [N, 'Görevli. Kurye kılığında. Bir dolandırıcı, şehrin en görünmez insanının kılığına girmeyi seçmiş. Çünkü kimse bir kuryeye bakmaz. Kimse bir kuryeye soru sormaz.'],
      [N, 'Telefon kapanıyor. Mutfakta sadece buzdolabının vınlaması. Saadet Hanım’ın gözleri seninkilerde. Ve gözlerinde ilk defa, yeni bir soru var.']],
      son: true,
      gelecek: 'Gelecek bölüm: Savcılıktan Gelen Kurye. Perşembe, saat üç. Bir kapı, bir şifre, bir kadife kutu ve kapının önünde turuncu çantalı biri. Ama İstanbul’da yağmur yeniden başlıyor ve ıslak asfalt hiçbir kuryeyi affetmiyor.' }
  }
};
