import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 4: "Sığınaktaki Dolap"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: mahzen (sığınak, kazan dairesi), apartman (bodrum koridoru, lobi), ev (Kaya'nın dairesi, gece).
// KARAKTERLER: nalan, remzi, burak, ezgi, kaya, lal, ferruh.
// Okunan önceki bayraklar: defter_anahtar, delil_ampul / ampul_birak, ifade_yardim, gece_remzi, ezgi_yardim / ezgi_nalan / ezgi_uzak,
//   kaya_flort / kaya_tehdit / kaya_anlasma, hulusi_sor, gulseren_rahat, delil_sesli_mesaj.
// Bu bölümün bayrakları:
//   bak_dolap / bak_makine / bak_zemin             sığınakta ilk neye baktın (dolap: delil klasor)
//   zimmet_al / zimmet_nalan / zimmet_birak        zimmet defteri (al ve nalan: delil anahtar)
//   burak_savun / burak_bastir / burak_dinle       Burak'ın itirafı
//   remzi_savun / remzi_sus / remzi_burak          Remzi'nin zarfı
//   kamera_nalan / kamera_sakla                    Kaya'nın bulut kaydı (ikisi de delil kamera)

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev a4_dolap, yan a4_yan. d2 süreli karar (varsayılan burak_dinle).
  //   d2d bölündü -> g4sira (sıra): Komiser “kulak, sırala bana” der; Burak’ın anlattığı gece ve akıllı prizdeki düşüş ->
  //     g4_gece_sira / g4_gece_karisik (d4’te kapı zili kaydının saatleriyle) -> d2e
  //   d3c -> g4ara (ara): Remzi Efendi kapıya çıkınca kapıcı dairesi; kaloriferde Necdet Bey’in imzalı makbuz koçanı, vazoda harç makbuzları ->
  //     g4_makbuz / g4_remzi_bos (5. bölüm e0c’de Lal’le) -> d3d
  //   d3d -> g4sohbet (sohbet): Kaya’ya inerken Ezgi yazıyor, “ne bakayım?” -> g4_ezgi_bakar / g4_ezgi_uzak (5. bölüm e3’te) -> d4
  start: 'g4soguk',
  onceki: [
    ['Sığınağın kapısı mühürlü kaldı. Remzi Efendi oraya inmiyor.'],
    ['Yeşil defterde Yükselen Asansör’ün faturalarını buldun.', 'defter_fatura'],
    ['Yeşil defterde zimmet defterinin izini sürdün.', 'defter_anahtar'],
    ['Ezgi’yle Burak’ı aramaya çıktın.', 'ezgi_yardim'],
    ['Ezgi’nin derdini Komiser’e taşıdın.', 'ezgi_nalan'],
    ['Kaya’ya Airbnb’yi kimseye söylemeyeceğine söz verdin.', 'kaya_anlasma'],
    ['Kaya’ya sildiği kaydın hesabını sordun.', 'kaya_tehdit'],
    ['Kaya’ya yalan söylerken tatlı olduğunu yüzüne söyledin.', 'kaya_flort']],
  gorevler: [
    { id: 'a4_dolap', ad: 'Sığınaktaki dolap', alt: 'Mühür kırılıyor. Bir dolap, bir zimmet defteri, bir makine ve bir gece.',
      adimlar: [{ id: 'dolap', ad: 'Dolaptaki boşluğu gör' }, { id: 'zimmet', ad: 'Zimmet defterini kayda geçir' }, { id: 'burak', ad: 'Burak’ı tanık gibi dinle' },
        { id: 'sira', ad: 'Komiser’e geceyi sırala' }, { id: 'kamera', ad: 'Kapı zili kaydını al' }], gerek: 3,
      odul: { set: 'a4_dolap', guven: { nalan: +1 }, not: 'Komiser Nalan defterine bir satır ekledi: “Kulak: işe yarıyor.” Sakızından da bir tane uzattı. Naneli.' } },
    { id: 'a4_yan', ad: 'Kapıcının hesabı', yan: true, alt: 'Remzi Efendi’nin zarfı, Ezgi’nin bürosu. Herkesin bir defteri var.',
      adimlar: [{ id: 'remzi', ad: 'Remzi Efendi’nin makbuzlarını gör' }, { id: 'ezgi', ad: 'Ezgi’ye bakacağı yeri söyle' }], gerek: 1,
      odul: { not: 'Hatice Hanım kapına bir tabak hamurlu şey bıraktı. Üstünde bir not: “Zayıfsın.”' } }],
  nodes: {
    g4soguk: { set: 'mahzen', soguk: true, lines: [
      [N, 'Bir telefon ekranında düz bir çizgi. Saat saat, sakin, bir makinenin uykusu.'],
      [N, 'Sonra on biri kırk yedide bir diken. Bir saniyelik. Sonra yine düz.'],
      [N, 'Bir saniye. Bir ampulün dişine bir el değiyor. Kimse görmüyor. Makine görüyor.'],
      [N, 'Bu dikenden önce bir mühür kırılacak. Sabah dokuz. Lale Apartmanı’nın sığınağı.']],
      next: 'd0' },

    d0: { set: 'mahzen', bolum: 'Bölüm 4 · Sığınaktaki Dolap', on: ['nalan', 'remzi'], lines: [
      [N, 'Sabah dokuz. Komiser Nalan kırmızı mumu bir çakıyla kesiyor. Mühür kırılıyor. Sığınağın demir kapısı gıcırdayarak açılıyor. İçeriden soğuk, rutubet ve bir uğultu geliyor.'],
      [N, 'Uğultu. Necdet Bey toplantıda söylemişti. Remzi Efendi de. Gece gelen bir ses. Şimdi sabah, ve hâlâ geliyor. Alçak, düzenli, bir buzdolabı gibi ama daha derin.'],
      [N, 'Sığınak büyük. Beton duvarlar, alçak tavan, çıplak ampuller. Elli yıllık eşyalar: kırık sandalyeler, rulo halılar, bir eski bisiklet, bir dikiş makinesi, çuvallar. Her şeyin üstünde kalın bir toz tabakası.'],
      [N, 'Remzi Efendi kapıda duruyor, içeri girmiyor. “Ben buraya inmem” diyor. “Necdet Bey’den başka kimse inmezdi. Anahtarı yoktu kimsenin.” Sesi titriyor.'],
      ['nalan', 'Sen de gel, kulak. Ama hiçbir şeye dokunma. Eldiven tak. Bir şey görürsen söyle, ellemeden.', 'ifade_yardim'],
      ['nalan', 'Gel bakalım. Necdet Bey seni şahit istemişti. Şahit ol. Ama eldiven tak, hiçbir şeye dokunma.', '!ifade_yardim'],
      [N, 'Sol duvarda gri, metal bir dolap. Kapakları cam, içinde raflar, raflarda klasörler. Sırtlarında Necdet Bey’in el yazısıyla etiketler: “Aidat 2015”, “Kazan Faturaları”, “Çatı Tadilatı 2018”.'],
      [N, 'Sağ köşede, eski kapıların ve halıların arkasında, bir ışık yanıp sönüyor. Yeşil, kırmızı, mavi. Uğultu oradan geliyor. Bir makine. Kablolar duvardaki bir prize uzanıyor.'],
      [N, 'Ve yerde, toz. Kalın, gri, her yeri örtmüş. Ama tozun içinde izler var. Ayakkabı izleri, birden fazla. Bir de küçük, yuvarlak, düzenli noktalar. Bir ayakkabı izinin yanında, her adımda bir nokta.'],
      [N, 'Komiser Nalan bir köşede adli tıp ekibiyle konuşuyor. Sana bakıyor. Gözleri “bir şey var mı” diye soruyor. Gözün üç yere birden kayıyor.']],
      ipucu: 'Sığınağın üç köşesi üç ayrı hikâye anlatıyor. İlk baktığın yer, Komiser’in dosyasına ilk girecek şey olacak.',
      choices: [
        { t: 'Dolabın camına eğil. Klasörlerin sırtlarını tek tek oku.', to: 'd0b', set: 'bak_dolap', adim: 'a4_dolap.dolap', delil: 'klasor' },
        { t: 'Işıklara yürü. Uğuldayan makineye bak.', to: 'd0b', set: 'bak_makine' },
        { t: 'Yere çömel. Tozdaki o yuvarlak noktalara bak.', to: 'd0b', set: 'bak_zemin', guven: { nalan: +1 } }] },

    d0b: { set: 'mahzen', on: ['nalan'], lines: [
      [N, 'Dolabın camına eğiliyorsun. Klasörler sırayla. Aidat 2015, 2016, 2017. Kazan. Çatı. Deprem raporu. Sonra alt raf. Bir boşluk. İki klasörün arasında, bir klasör genişliğinde, boş bir yer.', 'bak_dolap'],
      [N, 'Rafın tozunda dikdörtgen bir iz. Tozsuz, temiz. Bir klasör yıllarca orada durmuş, sonra yakın zamanda alınmış. Boşluğun yanındaki klasörün sırtında etiket: “Asansör Bakım 2013-2018”. Bir sonraki, kayıp olan, 2019’dan başlıyor olmalı.', 'bak_dolap'],
      ['nalan', 'Klasörü alacağım demişti. Klasör burada değil. Cesedin yanında da değildi. Yukarı biri taşımış.', 'bak_dolap'],
      [N, 'Makineye yürüyorsun. Eski kapıların arkasında, bir masanın üstünde, altı tane ekran kartı yan yana dizilmiş, bir metal çerçeveye vidalanmış. Fanlar dönüyor. Işıklar yanıp sönüyor. Isı yayılıyor. Kablolar duvardaki prize, priz apartmanın ortak sayacına.', 'bak_makine'],
      ['nalan', 'Bu ne? Bir bilgisayar mı? Altı tane mi?', 'bak_makine'],
      [N, 'Kripto madenciliği. Bir reklam kurgusunda böyle bir makine görmüştün, bir banka reklamı. Bütün gece çalışır, elektrik yer, para üretir. Kimin parası? Apartmanın elektriğiyle. Toplantıda Burak’ın kapattığı telefon. Ekranındaki kırmızı yeşil grafikler.', 'bak_makine'],
      [N, 'Yere çömeliyorsun. Tozdaki noktalar. Yuvarlak, iki santim çapında, keskin kenarlı. Her biri bir ayakkabı izinin yanında, sağ tarafta. Bir baston. Metal uçlu bir baston, tozu kesmiş. Kauçuk uç bu kadar keskin iz bırakmaz, yayılır.', 'bak_zemin'],
      [N, 'İzler kapıdan dolaba gidiyor. Dolabın önünde karışıyor, sonra kapıya geri dönüyor. Bir yerde, merdivenin dibine yakın, bir ayakkabı izi kaymış. Tozun içinde uzun bir çizgi. Biri bir an dengesini kaybetmiş.', 'bak_zemin'],
      ['nalan', 'Fotoğraflayın şunları. Her noktayı. Bir de ölçü alın. Kulak, sen bunu nereden bildin?', 'bak_zemin'],
      [N, 'Komiser Nalan dolabı açtırıyor. Kilit sağlam, ama kilit Necdet Bey’in anahtarlığındaki küçük anahtarla açılıyor. Komiser içeri bakıyor. Üst raf. Bir defter. İnce, kırmızı kapaklı, eski. Kapağında beyaz harflerle: “Zimmet.”']],
      next: 'd0b2' },

    d0b2: { set: 'mahzen', on: ['lal', 'nalan'], lines: [
      [N, 'Sığınağın kapısında bir ses. Lal. Elinde bir karton tepsi, üç kahve. Polis şeridinin önünde durmuş. Bir memur onu durdurmuş. Lal memura bakıyor. Memur Lal’e bakıyor. Lal bir kahveyi memura uzatıyor. Memur kenara çekiliyor.'],
      ['lal', 'Komiserim, kahve getirdim. Sade. Sizin sade içtiğinizi Remzi Efendi söyledi.'],
      [N, 'Komiser Nalan kahveyi alıyor. Lal’e bakıyor. Bir şey diyecek, “burası olay yeri” diyecek. Demiyor. Kahveden bir yudum alıyor. “İyi kahve” diyor. “Bunu kim yaptı?”'],
      ['lal', 'Ben. Klinikte makine var. Gece nöbetlerinde iki litre içerim. Bir köpek ameliyatı altı saat sürer.'],
      [N, 'Lal merdivenin başında duruyor. Aşağı inmiyor. Dedesinin düştüğü merdiven. On dört basamak. Lal sayıyor, gözleriyle. Dudakları kıpırdıyor. On dört.'],
      ['lal', 'Dedem bu merdiveni her gün inerdi. Kazanı kontrol etmek için değil. Remzi Efendi’nin işi o. Dedem buraya kendi gelirdi. Dolabı açardı, klasörlere bakardı. Hepsini. Her gün. Bir şey eksik mi diye.'],
      ['nalan', 'Her gün mü?'],
      ['lal', 'Her gün. Kırk yıl. Bir bankacının alışkanlığı. Kasa sayımı. Gün sonu. Dedem bir klasörün eksik olduğunu bir saniyede anlardı. Tozdaki izden bile.'],
      [N, 'Komiser kahvesini merdivenin korkuluğuna koyuyor. Sana bakıyor, sonra Lal’e. “Gel” diyor Lal’e. “Ama hiçbir şeye dokunma. Sadece bak. Dedenin gözüyle bak.” Lal bir an duruyor. Sonra ilk basamağa iniyor.']],
      next: 'd0c' },

    d0c: { set: 'mahzen', on: ['nalan'], lines: [
      [N, 'Sığınak 1974’ten kalma. Duvarlarda solmuş tabelalar: “SİVİL SAVUNMA SIĞINAĞI. KAPASİTE: 48 KİŞİ.” Bir köşede paslı bir el pompası. Bir rafta 1999 depreminden kalma çadırlar, hâlâ paketinde. Bir de bir bisiklet. Kimin olduğunu kimse bilmiyor.'],
      [N, 'Necdet Bey’in düzeni her yerde. Raflarda etiketler, el yazısıyla, cetvelle hizalanmış: “Kazan Yedek Parça 2015.” “Çatı Membranı Artığı.” “Bayram Süsleri (Cumhuriyet).” “Bayram Süsleri (Dini).” İkisi ayrı kutularda.'],
      ['nalan', 'Adam bayram süslerini bile ayırmış. Benim evimde çoraplar bile eşleşmiyor.'],
      [N, 'Komiser Nalan sakızını çiğniyor. Sonra duruyor. Burnunu kaldırıyor. Havayı kokluyor. Bir kere. İki kere. Kokladıkça yüzü değişiyor.'],
      ['nalan', 'Bir koku var burada. Sen alıyor musun? Tatlı. Ağır.'],
      [N, 'Koklamaya çalışıyorsun. Rutubet, toz, makine yağı. Bir de... evet. Çok hafif. Bir köşede, merdivenin dibinde, Necdet Bey’in düştüğü yerde. Vişne. Tatlı, ağır, eski. Asansörde aldığın koku.'],
      ['nalan', 'Ben sigarayı bırakalı üç ay oldu. Burnum köpek gibi oldu. Bu tütün kokusu. Pipo tütünü. Aromalı. Bu sığınakta kim pipo içer?'],
      [N, 'Komiser bunu kendine soruyor. Cevap beklemiyor. Not defterine bir şey yazıyor. Sonra sana bakıyor. “Senin kulağın, benim burnum” diyor. “İkimiz bir köpek ediyoruz.”'],
      [N, 'Remzi Efendi kapıda. İçeri girmiyor. Burayı yirmi iki yıldır her sabah kontrol etti. Şimdi giremiyor. Komiser onu çağırmıyor. Kendi gelecek, biliyor.']],
      next: 'd0d' },

    d0d: { set: 'mahzen', on: ['nalan', 'remzi'], lines: [
      [N, 'Olay yeri teknisyeni merdivenin başındaki ampulü yeniden inceliyor. Genç bir kadın, gözlüklü, bir fırça, bir toz. Ampulün camına fırçayı sürüyor. Bir şey çıkıyor. Bir leke. Yarım bir parmak izi.'],
      [N, 'Teknisyen ampulün duyunu kontrol ediyor. Duy sağlam. Kablo sağlam. Ampul yanık değil. Sıkıştırınca yanıyor. Ve camın tozunun bir kısmı silinmiş, tam parmakların tutacağı yerden.'],
      ['nalan', 'Remzi Efendi. Bu ampulü en son ne zaman değiştirdiniz?'],
      ['remzi', 'Hiç değiştirmedim. Necdet Bey değiştirirdi. Ampul işi onundu. Bana güvenmezdi, “sen yanlış watt alırsın” derdi. Kırk watt. Hep kırk watt.'],
      [N, 'Teknisyen ampulün altına bakıyor. Kırk watt. Necdet Bey’in ampulü. Necdet Bey bir ampulü gevşek bırakmaz. Kırk yıllık bir bankacı.'],
      ['nalan', 'Yani biri bu ampulü gevşetti. Tozu sildi. Kendi parmağıyla. Sonra gitti.'],
      [N, 'Remzi Efendi merdivenin başında, eli tırabzanda. Kıpırdamıyor. Sonra alçak sesle bir şey söylüyor. Komiser duymuyor. Sen duyuyorsun.'],
      ['remzi', 'Necdet Bey karanlıktan korkardı. Kimse bilmez. Bir kere sığınakta elektrik kesildi, ben yanındaydım. Elimi tuttu. Altmış yaşında adam. Karanlıkta düştü demek ki. Korkarak.'],
      [N, 'Remzi Efendi gözlerini siliyor. Yeleğinin koluyla. Teknisyen ampulü bir poşete koyuyor, etiketliyor. Komiser dolaba dönüyor. Sen Remzi Efendi’nin yanında kalıyorsun. Bir an. Sonra o da dolaba bakıyor.']],
      next: 'd1' },

    d1: { set: 'mahzen', on: ['nalan', 'remzi'], lines: [
      [N, 'Zimmet defteri. Apartmanın anahtarlarının kime teslim edildiğini yazan defter. Necdet Bey’in defterindeki “Anahtarlar” sayfası bundan bahsediyordu.', 'defter_anahtar'],
      [N, 'Zimmet defteri. Bir apartmanın anahtarlarının kime teslim edildiğini yazan defter. Necdet Bey her şeyi yazardı, anahtarları da.', '!defter_anahtar'],
      [N, 'Komiser defteri eldivenli eliyle alıyor, rafın kenarına koyuyor. Sayfaları çeviriyor. Ana kapı anahtarları, daire daire. Çatı. Kazan dairesi: Remzi. Sığınak: iki satır.'],
      [N, 'Komiser’in telefonu çalıyor. Amiri. Komiser defteri bırakıp kapıya yürüyor, sesini alçaltarak konuşuyor. “Evet amirim. Hayır amirim. Kaza değil amirim, bakın...” Defter rafın kenarında, açık, sığınak sayfasında.'],
      [N, 'Remzi Efendi kapıda. Yüzü bembeyaz. Defterin açık sayfasına bakıyor, uzaktan. Bir şey biliyor. Ya da bir şeyden korkuyor.'],
      [N, 'İki satır. Birincisi okunuyor: “1. Yönetici Necdet. 1998.” İkinci satır biraz silik, kurşun kalemle. Bir isim, bir tarih, bir imza. Eğilsen okuyacaksın. Ama Komiser sırtı dönük, telefonda.']],
      ipucu: 'Zimmet defteri açık duruyor. Onu okumanın da, korumanın da bir yolu var. İkinci anahtar bu bölümden sonra ya bir delil ya da bir soru olacak.',
      choices: [
        { t: 'Eğil, oku, telefonunla sayfanın fotoğrafını çek.', to: 'd1b', set: 'zimmet_al', adim: 'a4_dolap.zimmet', delil: 'anahtar' },
        { t: '“Komiserim, defter açık kaldı. İkinci satıra bakın.” Telefonu bitirmesini bekle.', to: 'd1b', set: 'zimmet_nalan', adim: 'a4_dolap.zimmet', delil: 'anahtar', guven: { nalan: +1 } },
        { t: 'Dokunma. Remzi Efendi’ye dön: “Remzi Efendi, siz bu anahtarı biliyor muydunuz?”', to: 'd1b', set: 'zimmet_birak', guven: { remzi: +1 } }] },

    d1b: { set: 'mahzen', on: ['nalan', 'remzi'], lines: [
      [N, 'Eğiliyorsun. Kurşun kalem, eğik, düzgün harfler. “2. Denetim Kurulu Başkanı Ferruh. 2019.” Altında bir imza. Uzun, eğri, ucunda bir çizgi. Bir hâkim imzası. Fotoğrafını çekiyorsun. Klik. Komiser dönüyor.', 'zimmet_al'],
      ['nalan', 'Ne yaptın? Delile dokundun mu?', 'zimmet_al'],
      [N, 'Telefonu gösteriyorsun. Komiser fotoğrafa bakıyor. Sonra deftere. Sonra sana. Kızacak mı, teşekkür mü edecek, karar veremiyor. Sakızını patlatıyor. “Bir dahakine bana göster” diyor. Ama telefonunu sana geri veriyor.', 'zimmet_al'],
      [N, 'Komiser telefonu kapatıp dönüyor. Gösteriyorsun. Komiser deftere eğiliyor, okuyor. “Denetim Kurulu Başkanı Ferruh. 2019.” Bir imza. Komiser doğruluyor, sakızını çiğnemeyi bırakıyor.', 'zimmet_nalan'],
      ['nalan', 'İkinci anahtar. Ferruh Bey’de. Altı yıldır. Kayda geçsin bu. Aferin kulak. Göz de iyiymiş senin.', 'zimmet_nalan'],
      [N, 'Remzi Efendi’ye dönüyorsun. Remzi Efendi başını sallıyor, sonra iki yana. “Bilmezdim” diyor. “Bilmezdim, Allah şahit. Necdet Bey bana söylemezdi. Ben kazan dairesinin anahtarını taşırım, o kadar.”', 'zimmet_birak'],
      [N, 'Ama kazan dairesi kelimesini söylerken bir şey kırılıyor yüzünde. Bir korku. Gözleri bir an sağ köşeye, uğuldayan makinenin olduğu yere kayıyor. Sonra yere. Komiser telefonunu kapatıyor, defteri alıp bir poşete koyuyor. Okumadan. Şimdilik.', 'zimmet_birak'],
      [N, 'Merdivenden ayak sesleri. İki polis memuru iniyor, aralarında biri. Eşofmanlı, saçı dağınık, gözleri kıpkırmızı. Burak. Fenerbahçe sahilinden, bir banktan getirilmiş.'],
      [N, 'Burak sığınağa girer girmez köşedeki ışıkları görüyor. Yüzü çöküyor. Kendi makinesini görüyor. Kendi fanlarını. Kendi sırrını.'],
      ['burak', 'Tamam. Benim. Benim o. Ama ben öldürmedim. Yemin ederim. Ben sadece... elektrik. Sadece elektrik.']],
      next: 'd2' },

    d2: { set: 'mahzen', on: ['burak', 'nalan', 'remzi'], lines: [
      [N, 'Burak makinenin yanına çöküyor. Bir kırık sandalyeye. Anlatıyor, hızlı, nefes nefese, bir itiraf gibi.'],
      ['burak', 'Bir yıl önce kripto aldım. Çok aldım. Düştü. Borçlandım. Bir arkadaş dedi ki madencilik yap, kendi kendine para üretir. Ama elektrik çok yiyor. Evde yapsam Ezgi fark eder, fatura patlar.'],
      ['burak', 'Kazan dairesinde bir priz var. Sığınağa açılan bir kapı var arada. Remzi abiye söyledim. Ayda beş yüz lira verdim. Kazan dairesinin anahtarını verdi bana. Ben de makineyi buraya, sığınağın köşesine koydum. Kimse inmez diye.'],
      [N, 'Herkes Remzi Efendi’ye dönüyor. Remzi Efendi’nin yüzü bembeyaz, sonra kıpkırmızı. Kasketini çıkarıp ellerinde evirip çeviriyor.'],
      ['remzi', 'Oğlum askerde. Kızım üniversitede. Maaşım yetmiyor. Beş yüz lira. Ben bilmiyordum o makinenin ne olduğunu. Bilgisayar dedi, iş için dedi. Ben de... beş yüz lira.'],
      ['burak', 'O gece saat on bir buçukta indim. Makine durmuştu, yeniden başlatmam lazımdı. Kazan dairesinden girdim. On dakika uğraştım. Sonra sığınağın kapısı açıldı. Biri girdi. El feneri. Necdet Bey. Ben kazan dairesinin kapısının arkasına saklandım.'],
      ['burak', 'Necdet Bey dolaba gitti. Klasör aldı. Sonra kapı bir daha açıldı. Biri daha geldi. Görmedim. Sadece sesini duydum. Alçak bir ses. “Ver onu Necdet.” Necdet Bey bağırdı: “Altı yıl! Altı yıl imzaladın!” Sonra o ses: “Sen beni bilirsin Necdet.”'],
      ['burak', 'Korktum. Kazan dairesinin bahçe kapısından çıktım, kaçtım. Arkamda bir ses duydum. Bir düşme. Ben döndüm mü? Dönmedim. Kaçtım. Eve gittim. Ezgi’ye bir şey söylemedim. Sabah Necdet Bey ölmüştü.'],
      [N, 'Burak ağlıyor. Otuz dört yaşında bir adam, bir kırık sandalyede, kendi makinesinin uğultusunun yanında ağlıyor. Komiser Nalan sakızını çiğnemeyi bırakmış.'],
      [N, 'Gülseren Hanım da aynı cümleyi duymuştu. “Sen beni bilirsin Necdet.” Bahçeden, sığınağın penceresinden. İki tanık, aynı ses.', 'gulseren_rahat'],
      [N, 'Komiser Nalan sana dönüyor. Bir sonraki soruyu sen sor, der gibi. Ya da Burak’ı nasıl tarttığını görmek istiyor.']], sure: 12,
      ipucu: 'Burak bir yalancı mı, bir korkak mı, yoksa bir tanık mı? Ona nasıl davrandığın, onun son günde hatırlayacağı şeyleri belirler.',
      choices: [
        { t: '“Komiserim, Burak bir tanık. Bir hırsız ama bir tanık. Onu suçlu gibi değil, tanık gibi dinleyelim.”', to: 'd2b', set: 'burak_savun', adim: 'a4_dolap.burak', guven: { nalan: +1 } },
        { t: '“Burak, o sesi tanıdın mı? Kim olduğunu biliyorsun ama söylemiyorsun, değil mi?”', to: 'd2b', set: 'burak_bastir' },
        { t: 'Bir şey sorma. Yanına otur. Makinenin fişini çek, bırak sakinleşsin.', to: 'd2b', set: 'burak_dinle', varsayilan: true, adim: 'a4_dolap.burak', guven: { remzi: +1 } }] },

    d2b: { set: 'mahzen', on: ['burak', 'nalan', 'remzi'], lines: [
      [N, 'Komiser bir an düşünüyor. Sonra başını sallıyor. Memurlara “kelepçe yok” diyor. Burak sana bakıyor, gözleri minnettar. Sonra omuzları çöküyor.', 'burak_savun'],
      ['burak', 'Sesi tanımadım. Ama yaşlıydı. Bir de... bir tıkırtı vardı. Kapıdan girerken. Sonra dolaba yürürken. Tık, tık. Ben kazan dairesinin kapısının arkasındayken, mermerde değil betonda, ama yine de duydum.', 'burak_savun'],
      [N, 'Burak başını kaldırıyor. Kızgın. Sonra korkuyor. Sonra bir şey hatırlıyor, yüzü değişiyor.', 'burak_bastir'],
      ['burak', 'Tanımadım! Yemin ederim tanımadım! Ama... bir şey vardı. Bir koku. Kapı açılınca. Tatlı bir koku. Vişne gibi. Bir pastane kokusu gibi. Sığınakta. Gece yarısı.', 'burak_bastir'],
      [N, 'Makinenin fişini çekiyorsun. Fanlar yavaşlıyor, duruyor. Uğultu kesiliyor. Sığınak birden sessiz. Bu sessizlik bir yıldır ilk defa. Burak derin bir nefes alıyor, bir tane daha.', 'burak_dinle'],
      ['burak', 'Teşekkürler. Bir yıldır bu sesle uyuyorum. Rüyamda bile duyuyorum. Bir şey daha hatırladım, şimdi, sessizlikte. O ikinci adam yürürken bir tık sesi vardı. Her adımda. Bir de giderken... giderken bir koku. Vişne. Pipo gibi.', 'burak_dinle'],
      [N, 'Komiser Nalan defterine yazıyor. Tık sesi. Vişne kokusu. Sonra sana bakıyor. İkiniz de aynı adı düşünüyorsunuz, ama ikiniz de söylemiyorsunuz. Henüz.'],
      [N, 'Bir memur sığınağın kapısından sesleniyor. “Komiserim! Bodrumdaki kapıcı dairesinde bir şey bulduk.” Remzi Efendi’nin yüzü bembeyaz oluyor. Kasket elinden düşüyor.']],
      next: 'd2c' },

    d2c: { set: 'mahzen', on: ['ezgi', 'burak'], lines: [
      [N, 'Merdivenden koşarak inen ayak sesleri. Topuklu. Ezgi. Hukuk bürosundan gelmiş, ceketi elinde, nefes nefese. Komiser onu çağırmış ya da biri haber vermiş. Makineyi görüyor. Burak’ı görüyor.'],
      ['ezgi', 'Burak. Bu ne?'],
      ['burak', 'Ezgi... bir dakika. Açıklayabilirim.'],
      ['ezgi', 'Üç aydır mutfak kırıyorsun. Mutfak yerinde. Çünkü mutfak kırmıyormuşsun. Sığınakta bitcoin kazıyormuşsun.'],
      [N, 'Burak bir şey diyecek. Ezgi elini kaldırıyor. Burak susuyor. Komiser Nalan sakızını çiğnemeyi bırakmış, izliyor. Remzi Efendi kapının yanında başını eğmiş. Bir evlilik, bir sığınakta, polis önünde.'],
      ['ezgi', 'Ne kadar borç?'],
      ['burak', 'Dört yüz... dört yüz bin değil! Kırk. Kırk bin. Dolar. Yani... bir buçuk milyon lira.'],
      [N, 'Ezgi sandalyeye çöküyor. Kırık sandalye. Bacağı sallanıyor. Ezgi fark etmiyor. Elini yüzüne kapatıyor. Sonra kaldırıyor. Ağlamıyor. Hesap yapıyor. Bir hukuk kâtibi.'],
      ['ezgi', 'Bir buçuk milyon. Bir de bu makine apartmanın elektriğini çekmiş. Toplantıda Necdet Bey “elektrik faturası iki katına çıktı” dedi. Sendin.'],
      ['burak', 'Ben... evet. Kazan dairesinin prizinden. Kimse buraya inmez diye.'],
      [N, 'Ezgi kalkıyor. Burak’ın önüne geliyor. Bir saniye. Herkes bir tokat bekliyor. Ezgi Burak’ın saçındaki tozu silkeliyor. Tadilat tozu değil. Sığınak tozu. “Eve gidince konuşacağız” diyor. Sesi düz. Burak’ın bütün tokatlardan daha çok korktuğu ses.']],
      next: 'd2d' },

    d2d: { set: 'mahzen', on: ['burak', 'nalan'], lines: [
      [N, 'Komiser Nalan makinenin fişine bakıyor. Bir uzatma kablosu, bir priz, kazan dairesinin duvarında. Kablonun üstüne bir akıllı priz takılmış. Küçük, beyaz, bir uygulamaya bağlı.'],
      ['nalan', 'Bu ne?'],
      ['burak', 'Akıllı priz. Telefondan açıp kapatıyorum. Bir de tüketimi gösteriyor. Saat saat. Faturayı hesaplamak için. Ne kadar çaldığımı bilmek istiyordum. Vicdanen.'],
      [N, 'Komiser bir an duruyor. “Saat saat” diye tekrarlıyor. “Telefonunu ver.” Burak veriyor. Komiser uygulamayı açıyor. Bir grafik. Salı gecesi. Düz bir çizgi, makine çalışıyor. Sonra on biri kırk yedi. Bir düşüş. Bir saniyelik. Sonra yine düz.'],
      ['burak', 'O ne? Ben bir şey yapmadım. O saatte uyuyordum.'],
      [N, 'Komiser sana bakıyor. Sen grafiğe bakıyorsun. Bir saniyelik bir voltaj düşüşü. Aynı hatta başka bir şey. Kazan dairesinin hattında. Merdivenin ampulü de aynı hatta mı? Remzi Efendi başını sallıyor. Aynı sigorta.'],
      ['nalan', 'Biri on biri kırk yedide bu hatta bir şey yaptı. Bir ampul söktü ya da taktı. Makine bir saniye titredi.']],
      next: 'g4sira' },

    // Mini oyun (sıra): Komiser geceyi sıralatıyor.
    g4sira: { set: 'mahzen', on: ['burak', 'nalan'], lines: [
      ['nalan', 'Kulak. Sen sesleri sırayla duyan adamsın. Sırala bana. Kim ne zaman indi, ne zaman ne oldu.'],
      ['burak', 'Ben on bir buçukta indim. Bunu yaz. Ondan önce bir şey yapmadım. Yemin ederim.'],
      [N, 'Komiser defterini sana uzatıyor. Kalemin ucunda sakız izi.']],
      ipucu: 'Burak on bir buçukta iniyor. Necdet Bey’in sana attığı mesaj on biri otuz sekizde. Prizdeki diken, düşmeden sonra gelir.',
      oyun: { tur: 'sira', soru: 'Salı gecesini Komiser’in defterine sırayla yaz.', hata: 3, kartlar: [
        'Burak kazan dairesinden iniyor. Makine durmuş.',
        'Necdet Bey sana sesli mesaj atıyor: “Şahit ol.”',
        'Necdet Bey el feneriyle dolaba gidiyor.',
        'Kapı ikinci kez açılıyor: “Ver onu Necdet.”',
        'Burak bahçe kapısından kaçıyor. Arkada bir düşme.',
        'Akıllı prizde bir saniyelik diken.'] },
      choices: [
        { t: 'Geceyi Komiser’in defterine sırayla yazdın.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_gece_sira', guven: { nalan: +1 }, adim: 'a4_dolap.sira' },
        { t: 'Defterde oklar birbirine girdi.', to: 'g4sira_kotu', set: 'g4_gece_karisik' }] },

    g4sira_iyi: { set: 'mahzen', on: ['burak', 'nalan'], lines: [
      ['nalan', 'On bir buçuk, otuz sekiz, sonra Necdet, sonra ikinci adam, sonra düşme, sonra kırk yedi. Ampul düşmeden sonra elleniyor.'],
      [N, 'Komiser defteri kapatıyor. Sakızı bir an çiğnemeyi unutuyor. Kaza süsü, sırayla yazınca süs olmaktan çıkıyor.']],
      next: 'd2e' },

    g4sira_kotu: { set: 'mahzen', on: ['burak', 'nalan'], lines: [
      ['nalan', 'Burak mesajdan sonra mı inmiş? O zaman Necdet’i merdivende görürdü. Karıştırdın kulak.'],
      ['burak', 'Ben önce indim! Ben hep önce inerim, sonra pişman olurum.'],
      [N, 'Komiser bir sayfa çeviriyor, baştan yazıyor. Kendi el yazısıyla.']],
      next: 'd2e' },

    d2e: { set: 'mahzen', on: ['burak', 'nalan'], lines: [
      [N, 'Komiser ekranın fotoğrafını çekiyor. Burak’a telefonunu geri veriyor. “Bu uygulamayı silme” diyor. “Silersen seni elektrik hırsızlığından değil, delil karartmaktan alırım.” Burak telefonu göğsüne bastırıyor.'],
      ['burak', 'Silmem. Yemin ederim. Bu makine hayatımı mahvetti, bari bir işe yarasın.'],
      [N, 'Komiser makinenin fişini çekiyor. Uğultu duruyor. Sığınak ilk defa üç aydır sessiz. Bu sessizlikte kulağın bir şey duyuyor: yukarıda, lobide, bir baston. Tık. Tık. Biri merdivenin başında durmuş. Dinliyor.']],
      next: 'd3' },

    d3: { set: 'apartman', on: ['remzi', 'nalan'], lines: [
      [N, 'Remzi Efendi’nin dairesi. Bodrum katta, sığınağın kapısının hemen yanında. İki oda, bir mutfak. Duvarda oğlunun asker fotoğrafı, kızının mezuniyet fotoğrafı. Bir seccade. Bir yatak.'],
      [N, 'Yatağın altında bir zarf. Kalın, kahverengi. Memur eldivenli eliyle tutuyor. Açıyor. Para. Yüzlük, iki yüzlük banknotlar, lastikle sarılmış, demet demet. Bir sürü para.'],
      ['nalan', 'Bu ne Remzi Efendi?'],
      ['remzi', 'Aidat. Aidat parası. Ağustos aidatı. Necdet Bey her ayın onunda alırdı benden, sayardı, bankaya yatırırdı. Bu ay alamadı. Ben de sakladım. Kimse sormasın diye. Kimse “Remzi çaldı” demesin diye.'],
      [N, 'Remzi Efendi’nin sesi titriyor. Bir de başka bir zarf çıkıyor yatağın altından. İnce. Burak’ın beş yüz liraları, aylardır biriken.'],
      [N, 'Komiser’in telefonu çalıyor. Amiri. Bu sefer hoparlörü açmıyor ama amirin sesi odaya yayılıyor. Para bulunmuş. Kapıcı. Yönetici ölmeden önce yedek akçede eksik bulmuş. Kapıcı aidatları topluyor. Gerisi basit. Kapıcıyı alın.'],
      [N, 'Komiser Nalan telefonu kapatıyor. Remzi Efendi’ye bakıyor. Sonra sana. Gözlerinde bir şey var. “Ben buna inanmıyorum ama amirim inanıyor” diyor gözleri. “Bana bir şey ver.”'],
      [N, 'Remzi Efendi yatağın kenarına çöküyor. Ellerini dizlerine koyuyor. Yirmi iki yıllık kapıcı. Oğlu askerde. Kızı üniversitede. Ve yatağının altında bir apartmanın aidatı.']],
      ipucu: 'Remzi Efendi’yi bu odadan kim kurtaracak? Elindeki bir makbuz, bir sır, ya da bir sessizlik, onun bu akşamı nerede geçireceğini belirler.',
      choices: [
        { t: 'Cebinden makbuzu çıkar: “Komiserim, ben aidatımı ona verdim, makbuzu burada. Zarftaki para her ay sayılan para.”', to: 'd3b', set: 'remzi_savun', if: 'gece_remzi', guven: { remzi: +2, nalan: +1 } },
        { t: '“Komiserim, Necdet Bey’in defterinde her ayın aidatı yazılı. Zarftaki rakamla karşılaştırın.”', to: 'd3b', set: 'remzi_savun', guven: { remzi: +1, nalan: +1 } },
        { t: 'Bir şey söyleme. Bu dosyayı Komiser yönetir.', to: 'd3b', set: 'remzi_sus', guven: { remzi: -1 } },
        { t: '“İnce zarf Burak’ın. Elektrik parası. Remzi Efendi bir hırsız değil, bir rüşvet aldı, o kadar.”', to: 'd3b', set: 'remzi_burak', guven: { remzi: -1, nalan: +1 } }] },

    d3b: { set: 'apartman', on: ['remzi', 'nalan'], lines: [
      [N, 'Komiser sayıyor. Defterle zarfı karşılaştırıyor. On bir daire, aynı rakam. Kuruşu kuruşuna. Necdet Bey’in kırmızı kalemle yazdığı “Ağustos, beklenen” satırıyla zarftaki para aynı.', 'remzi_savun'],
      [N, 'Komiser Remzi Efendi’nin omzuna dokunuyor. “Kalk Remzi Efendi” diyor. “Bu para aidat. Sen hırsız değilsin. Ama Burak’ın beş yüz lirasını konuşacağız.” Remzi Efendi sana bakıyor. Gözleri dolu. Kasketini başına geçiriyor.', 'remzi_savun'],
      [N, 'Bir şey söylemiyorsun. Komiser bekliyor. Sonra iç çekiyor. Memurlara işaret ediyor. Remzi Efendi’yi kollarından tutup kaldırıyorlar. Kelepçe yok ama araba var. Karakola, ifadeye. Remzi Efendi kapıdan çıkarken sana bakmıyor.', 'remzi_sus'],
      [N, 'Komiser sana bakıyor. Uzun uzun. “Rüşvet aldı” diyor. “Bunu kayda geçirmem lazım.” Remzi Efendi başını önüne eğiyor. Ama Komiser memurlara “Yalnızca ifade” diyor. “Tutuklama yok. Bir hırsız değil bu adam. Bir baba.”', 'remzi_burak'],
      [N, 'Remzi Efendi kapıda duruyor, sana dönüyor. “Söyledin” diyor. “Haklısın. Ama söyledin.” Sonra merdivenden çıkıyor. Lobide, posta kutularının önünde, kendi numarasının, sıfırın önünde duruyor bir an.', 'remzi_burak'],
      [N, 'Merdivenden biri iniyor. Tık. Tık. Ferruh Bey. Takım elbiseli, papyonlu. Bodrum katın merdiveninde duruyor, polis memurlarına bakıyor, Remzi Efendi’ye bakıyor.'],
      ['ferruh', 'Komiser hanım. Kapıcı mı? Ah. Yazık. Yirmi iki yıl. İnsana güvenmek ne zor. Ben söylemiştim Necdet’e, kapıcıya aidat toplatma diye. Dinlemedi.'],
      [N, 'Ferruh Bey bastonuna dayanıyor. Pirinç ucu bodrumun betonunda. Tık. Gözleri bir an sana kayıyor. Sonra Komiser’e.'],
      ['ferruh', 'Yarın akşam olağanüstü toplantı çağrısı yaptım. Yeni yönetici seçeceğiz. Apartman sahipsiz kalamaz. Siz de buyurun komiser hanım. Kamu düzeni.'],
      [N, 'Ferruh Bey merdivenden yukarı çıkıyor. Tık, tık, tık. Ses her katta biraz daha uzaklaşıyor. Komiser sana dönüyor. Bir şey söylemiyor. Ama sakızını patlatıyor, iki kere.']],
      route: [['remzi_sus', 'd3e'], ['', 'd3c']] },

    d3c: { set: 'apartman', on: ['remzi'], lines: [
      [N, 'Komiser gittikten sonra Remzi Efendi’nin dairesinde kalıyorsun. Remzi Efendi’nin karısı Hatice Hanım çay koyuyor. Küçük, tombul, başörtülü. Bir şey demiyor. Sadece bardakları dolduruyor, kocasının omzunu sıvazlıyor, mutfağa dönüyor.'],
      ['remzi', 'Yirmi iki yıl. Bu apartmana yirmi iki yıl önce geldim. Sivas’tan. Bir bavul, bir karı, iki çocuk. Necdet Bey kapıyı açtı. “Kapıcı sen misin?” dedi. “Benim” dedim. “Hesap tutmayı bilir misin?” dedi. “Bilmem” dedim.'],
      ['remzi', '“Öğretirim” dedi. Bir hafta, her akşam, bu masada. Toplama, çıkarma, makbuz. Kuruşu kuruşuna. Bir kere bir kuruş eksik yazdım, beni sabaha kadar oturttu. Hatayı buldum. Sabah beşte.'],
      [N, 'Remzi Efendi gülüyor, gözleri ıslak. Duvarda bir fotoğraf. İki genç, cübbeli, bir mezuniyet. Remzi Efendi’nin çocukları. Biri mühendis, biri öğretmen.'],
      ['remzi', 'Oğlum üniversiteyi kazandığında harç parası yoktu. Necdet Bey bir zarf verdi. “Borç” dedi. Ben her ay ödedim. Beş yıl. Son taksiti verdiğimde zarfı geri verdi. İçinde bütün taksitler. Hiç harcamamış. “Bu senin oğlunun” dedi.'],
      [N, 'Remzi Efendi bunu anlatırken çayını içmiyor. Bardağı iki eliyle tutuyor. Sıcaklığı için.'],
      ['remzi', 'Bu adama kim kıyar evladım? Bir ampul için. Bir klasör için. Dört yüz bin lira için. Necdet Bey dört yüz bin lirayı kendi cebinden verirdi, yeter ki defter doğru olsun.'],
      [N, 'Hatice Hanım mutfaktan çıkıyor. Bir tabak. Remzi Efendi’nin dün getirdiği hamurlu şey. “Yesin” diyor sana. “Yeni geldi, zayıf.” Remzi Efendi gülüyor. “Hatice herkesi zayıf bulur” diyor. “Hulusi’yi bile.”']],
      next: 'g4ara' },

    // Mini oyun (ara): Remzi Efendi diyafona çıkınca kapıcı dairesi.
    g4ara: { set: 'apartman', on: [], lines: [
      [N, 'Diyafon ötüyor. Remzi Efendi “Kargo” diyerek kalkıyor. Hatice Hanım mutfakta, ocağın başında.'],
      [N, 'Kapıcı dairesinde bir dakika yalnızsın. Komiser zarfı sordu. Bu evde zarfın cevabı bir yerde duruyordur.']],
      ipucu: 'Bir kapıcı makbuzlarını sıcak bir yerde saklar. Bir baba da oğlunun harcını göz önünde.',
      oyun: { tur: 'ara', soru: 'Remzi Efendi dönmeden kapıcı dairesine bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferin üstünde bir makbuz koçanı. Son sayfa Salı akşamı. Necdet Bey’in eli: “Ekim aidatları tamam. N.”' },
          { yer: 'vazo', ad: 'Pervazdaki vazo', t: 'Vazoda çiçek yok. Rulo yapılmış harç makbuzları, beş yıllık. Bir lastikle bağlı. Lastiğin altında: “Oğlunun.”' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencere kaldırım hizasında. Geçen ayakkabılar görünüyor. Biri Hulusi’nin, tanıdın. Rugan.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Tavanda bayramdan kalma bir ışık zinciri. Remzi Efendi her ampulü ayrı ayrı vidalamış. Hepsi yanıyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının köşesinde Sivas yazıyor. Altında iki seccade, katlı. Burada kimse ayakkabıyla girmez.' },
          { yer: 'telefon', ad: 'Yerdeki telefon', bos: true, t: 'Şarjdaki telefonun ekranında asker kıyafetli bir genç gülüyor. Remzi Efendi’nin oğlu.' }],
        sonucMetni: { tamam: 'Koçanı yerine koyuyorsun. Hatice Hanım mutfaktan bakıyor. Bir şey demiyor. Görmüş.', eksik: 'Diyafon susuyor. Remzi Efendi elinde bir kargo kutusuyla dönüyor. Sen halının ortasında duruyorsun.' } },
      choices: [
        { t: 'Remzi Efendi’nin makbuzlarını gördün.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_makbuz', guven: { remzi: +1 }, adim: 'a4_yan.remzi' },
        { t: 'Kapıcı dairesinde bir şey bulamadın.', to: 'g4ara_kotu', set: 'g4_remzi_bos' }] },

    g4ara_iyi: { set: 'apartman', on: ['remzi'], lines: [
      ['remzi', 'Kargo değilmiş. Hulusi. Komisyon soruyor. Cenazeden komisyon soruyor.'],
      [N, 'Hatice Hanım çaydanlığı getiriyor. Önce senin bardağını dolduruyor. Kaloriferin üstüne bir bakış atıyor, sonra sana.']],
      next: 'd3d' },

    g4ara_kotu: { set: 'apartman', on: ['remzi'], lines: [
      ['remzi', 'Kargo değilmiş. Hulusi. Komisyon soruyor. Cenazeden komisyon soruyor.'],
      [N, 'Remzi Efendi kutuyu masaya koyuyor. İçinde bir tava. Hatice Hanım’ın siparişi. Kimse bir şey söylemiyor.']],
      next: 'd3d' },

    d3d: { set: 'ev', on: ['lal'], lines: [
      [N, 'Akşam. Lal görüntülü arıyor. Kliniğinden. Arkasında kafesler, bir köpek, iki kedi. Bir de bir tünek. Tünekte yeşil bir papağan.'],
      ['lal', 'Sığınakta ne oldu? Gülseren Hanım aradı, bir şey anlattı, anlamadım. Kedilerden mi bahsediyordu, bitcoin’den mi?'],
      [N, 'Anlatıyorsun. Zimmet defteri. Burak’ın makinesi. Ezgi. Vişne kokusu. Akıllı prizdeki bir saniyelik düşüş. Lal dinliyor. Arkada papağan kanatlarını çırpıyor.'],
      [N, 'Papağan bağırıyor: “Aidat!” Lal irkiliyor. Sen gülüyorsun. Papağan tekrar bağırıyor: “Aidat! Aidat!” Kliniğin bekleme salonundan bir ses: “Ödedim kızım, ödedim!”'],
      ['lal', 'Faiz. Dedemin papağanı. Bekleme salonunda bir amca var, her seferinde ödediğini söylüyor. Üç gündür.'],
      [N, 'Lal ekranı papağana çeviriyor. Faiz yakın çekimde. Yeşil, kırmızı kuyruklu, başını yana eğmiş. Seni inceliyor. Sonra yeni bir kelime söylüyor. Yeni. Lal’in hiç duymadığı.'],
      [N, 'Papağan: “Ferruh.” Sonra: “Ferruh. Denetim.” Sonra kahkaha atar gibi bir ses. Necdet Bey’in kahkahası. Lal ekranı kendine çeviriyor. Yüzü bembeyaz.'],
      ['lal', 'Bunu hiç söylememişti. Dedem evde telefonda konuşurken öğrenmiş olmalı. “Ferruh, denetim.” Kaç kere söylemiş ki papağan öğrensin?'],
      [N, 'Bir papağan bir delil değil. Bir mahkemede kimse bir papağanı dinlemez. Ama Lal bunu kaydediyor. Telefonunda bir video. Faiz, Ferruh, denetim, bir kahkaha. “Belki” diyor Lal. “Belki bir gün.”'],
      [N, 'Telefonun bip ediyor. Bir mesaj. Kaya’dan. “Teyzem aradı. Şifre geldi. Gel. Yalnız gel.”']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): Kaya’ya inerken Ezgi yazıyor.
    g4sohbet: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Merdivenden Kaya’nın katına iniyorsun. Işık otuz saniyede sönüyor. Telefon yine titriyor. Ezgi.']],
      ipucu: 'Ezgi bir şey yapmak istiyor, kocasının yaptığını kapatmak için. Ona bir iş verirsen, yarın elinde bir dosyayla gelir.',
      oyun: { tur: 'sohbet', kim: 'ezgi', soru: 'Ezgi yazıyor.', akis: [
        ['ezgi', 'burak uyudu. kırk bin dolar borcu olan adam nasıl uyur'],
        ['ezgi', 'elektrik faturası onunmuş. toplantıda herkes necdet beye bağırdı. o da bizim yüzümüzden'],
        { secenek: [
          { t: 'Senin yüzünden değil Ezgi.', y: 1, cevap: [['ezgi', 'biliyorum. ama aynı yastıkta yatıyorum']] },
          { t: 'Burak bugün tanık oldu. Hırsız ama tanık.', y: 0, cevap: [['ezgi', 'hırsız ama tanık. bunu çerçeveletirim']] },
          { t: 'Yarın konuşsak?', y: -1, cevap: [['ezgi', 'tamam']] }] },
        ['ezgi', 'bir şey yapmak istiyorum. bürodayım her gün. sicil, ilan, kayıt. ne bakayım söyle'],
        { secenek: [
          { t: 'Yükselen Asansör. Sahibi kim, kimin nesi.', y: 1, sonuc: 'bakar', cevap: [['ezgi', 'yarın sabah ilk iş. kahve bile içmeden']] },
          { t: 'Sen Burak’la ilgilen. Bu bizim işimiz.', y: -1, sonuc: 'uzak', cevap: [['ezgi', 'bizim işimiz. tamam. kimin bizi']] }] }],
        sonucMetni: { bakar: 'Ezgi bir dosya emojisi atıyor. Sonra bir kahve. Sonra kahveyi siliyor.', uzak: 'Ezgi “görüldü”. Merdivenin ışığı sönüyor.' } },
      choices: [
        { t: 'Ezgi’ye bakacağı yeri söyledin.', to: 'g4sohbet_iyi', sonuc: 'bakar', set: 'g4_ezgi_bakar', adim: 'a4_yan.ezgi' },
        { t: 'Ezgi’yi bu işin dışında tuttun.', to: 'g4sohbet_kotu', set: 'g4_ezgi_uzak' }] },

    g4sohbet_iyi: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Işığa basıyorsun. Yanıyor. Bu apartmanda ilk kez biri sana “ne yapayım” diye sordu ve sen cevap verdin.'],
      [N, 'Kaya’nın kapısında kapı zili kamerası. Küçük mavi ışık. Seni çoktan görmüş.']],
      next: 'd4' },

    g4sohbet_kotu: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Karanlıkta düğmeyi arıyorsun. Bulamıyorsun.'],
      [N, 'Kaya’nın kapısında kapı zili kamerası. Küçük mavi ışık. Seni çoktan görmüş.']],
      next: 'd4' },

    d3e: { set: 'sokak', on: ['hulusi'], lines: [
      [N, 'Akşamüstü Moda sahiline iniyorsun. Kafanı boşaltmak için. Sahil kalabalık. Bisikletler, köpekler, bir çift fotoğraf çekiyor. Ve iskelenin başında bir kamera. Bir televizyon ekibi. Muhabir genç, mikrofonu elinde.'],
      [N, 'Kameranın önünde Hulusi. Takım elbisesini giymiş, kravatını düzeltmiş, saçını taramış. Muhabir soruyor: “Lale Apartmanı’nda yaşanan olay hakkında ne düşünüyorsunuz?”'],
      ['hulusi', 'Çok üzücü. Çok. Necdet Bey değerli bir insandı. Ben de o apartmanın emlakçısıyım. Otuz yıldır. Bu arada Moda’da daire arayan izleyicilerimiz için söyleyeyim, Hulusi Emlak, Bahariye Caddesi, numaram...'],
      [N, 'Muhabir mikrofonu çekiyor. Hulusi mikrofonun peşinden eğiliyor, numarasını söylemeye devam ediyor. Kameraman gülmemeye çalışıyor. Muhabir “teşekkürler” diyor, Hulusi “dört, beş, iki” diyor.'],
      [N, 'Hulusi seni görüyor. El sallıyor. Muhabir ona bakıyor, sonra sana. “Siz de mi o apartmanda oturuyorsunuz?” diyor. Mikrofon sana dönüyor. Kamera sana dönüyor. Kırmızı ışık yanıyor.'],
      [N, 'Bir an donuyorsun. Bir hafta önce reklam sesleri kurguluyordun. Deterjan, kola, banka kredisi. Şimdi bir cinayet haberinde bir kameranın önündesin. Ne diyeceksin?'],
      [N, 'Bir şey diyorsun. Kısa. “Komşumuzu kaybettik. Polis araştırıyor. Bekliyoruz.” Muhabir başka bir şey bekliyor. Bir dram, bir gözyaşı, bir isim. Vermiyorsun. Muhabir mikrofonu çekiyor. Hulusi tekrar araya giriyor: “Numaram...”'],
      [N, 'Ekip gidiyor. Hulusi yanına geliyor. “Akşam haberlerinde çıkacağız” diyor. Gururlu. “Annem izleyecek. Seksen yaşında. Beni hiç televizyonda görmedi.” Sonra ciddileşiyor. “Bunu söylememeliydim değil mi? Numaramı.”'],
      [N, 'Bir şey demiyorsun. Hulusi iç çekiyor. “Alışkanlık” diyor. “Otuz yıl. Bir mikrofon gördüm mü numara söylerim. Cenazede bile söyledim bir kere. Kayınpederimin cenazesinde. Karım hâlâ affetmedi.”'],
      [N, 'Telefonun titriyor. Lal görüntülü arıyor. Kliniğinden. Hulusi el sallıyor, uzaklaşıyor, birine telefonda “olaylı ama değerli” diyerek.']],
      next: 'd3d' },

    d4: { set: 'ev', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Gece. Kaya’nın dairesi. Kaya seni çağırdı, mesajla: “Teyzem aradı. Şifre geldi. Gel. Yalnız gel.” Ezgi de mesaj atmıştı öğlen: “Ticaret Sicil’e baktım. Yükselen Asansör’ün sahibi Selim A. Tek ortak. Adresi Kartal. Kim bu Selim?”', 'ezgi_yardim'],
      [N, 'Gece. Kaya’nın dairesi. Kaya seni çağırdı, mesajla: “Teyzem aradı. Şifre geldi. Gel. Yalnız gel.”', '!ezgi_yardim'],
      [N, 'Kaya bilgisayarın başında. Bulut uygulaması açık. Bir takvim, bir saat çizelgesi, küçük video kareleri. Salı gecesi. On bir. On bir buçuk. On biri kırk. Ve devamı. Silinmemiş. Bulutta bekliyor.'],
      [N, 'Kaya sana bakıyor. Elleri klavyenin üstünde, oynatmaya basmadan önce. “Önce sen izle” diyor. “Ben bir kere izledim. Bir daha izleyemem.”'],
      [N, 'Oynatıyor. On biri kırk bir. Merdiven. Kaya’nın Alman misafirleri, şarap şişeleriyle, kahkahalarla, kapının önünde. Biri dans ediyor. Biri merdivene oturmuş. Kaya kapıda, onları içeri çağırıyor.'],
      [N, 'On biri kırk dokuz. Misafirler içeride. Merdiven boş. Işık sönüyor, otomatik. Karanlık. Kamera gece görüşüne geçiyor. Gri, yeşilimsi, grenli.'],
      [N, 'On biri elli iki. Bir figür. Aşağıdan yukarı çıkıyor. Yavaş. Yüzü görünmüyor, kameranın açısı yukarıdan, sadece başının tepesi, omuzları. Koyu bir hırka. Koltuğunun altında kalın, dikdörtgen bir şey. Sağ elinde bir baston. Işığı yakmıyor.'],
      [N, 'Komiser’in defterine sıraladığın geceyi düşünüyorsun. Prizdeki diken on biri kırk yedi. Bu figür on biri elli iki. Beş dakika.', 'g4_gece_sira'],
      [N, 'Komiser’in defterinde senin karıştırdığın oklar var. Ama bu ekranda saat yazıyor: on biri elli iki. Saat karışmaz.', 'g4_gece_karisik'],
      [N, 'Kayıtta ses var. Kaya sesi açıyor. Partinin müziği kapının arkasından boğuk geliyor. Ama merdivenin sesi de var. Ayak sesleri. Ve her adımda: tık. Tık. Tık.'],
      [N, 'Figür kameranın görüş alanından çıkıyor. Yukarı. Üçüncü kata, senin katına, sonra dördüncüye, beşinciye. On biri elli üçte senin kapının önünden geçen ses. On iki olmadan bir kapı kapanıyor. En üst katta.'],
      [N, 'Kaya oynatmayı durduruyor. Bir şey söylemiyor. Sen de. Kırk saniyelik bir görüntü. Bir yüz yok. Ama bir baston var, bir klasör var, bir ses var.'],
      ['kaya', 'Bunu ben sildim. Partim yüzünden. Bir katili sildim. Farkında olmadan.']],
      ipucu: 'Bu kaydı kim görecek, ne zaman görecek? Bir delil kimin elinde olursa, oyunun kuralları ona göre değişir.',
      choices: [
        { t: '“Bunu hemen Komiser Nalan’a göndereceğiz. Bu gece.”', to: 'd4b', set: 'kamera_nalan', adim: 'a4_dolap.kamera', delil: 'kamera', guven: { nalan: +1, kaya: -1 } },
        { t: '“Bir kopyasını bana ver. Önce ben sesini temizleyeyim. Sonra Komiser.”', to: 'd4b', set: 'kamera_sakla', adim: 'a4_dolap.kamera', delil: 'kamera', guven: { kaya: +1 } }] },

    d4b: { set: 'ev', mood: 'gece', on: ['kaya'], son: true, lines: [
      [N, 'Kaya bir an duraksıyor. Sonra gönder tuşuna basıyor. Komiser’in numarasına. Video gidiyor. İki gri tik. Sonra mavi. Komiser uyumuyor.', 'kamera_nalan'],
      [N, 'Bir dakika sonra Kaya’nın telefonu çalıyor. Komiser. Kaya açıyor, hoparlöre alıyor. Komiser’in sesi kısa: “Aldım. Yarın sabah dokuzda ikiniz de karakoldasınız. Belediye işini konuşmayacağız. Şimdilik.” Kaya gözlerini kapatıyor.', 'kamera_nalan'],
      ['kaya', 'Belediye işini konuşmayacağız. Şimdilik. Bu “sonra konuşacağız” demek. Biliyorum.', 'kamera_nalan'],
      [N, 'Kaya bir kopya çıkarıyor. Bir bellek. Sana uzatıyor. Ellerin bir an birbirine değiyor. Kaya elini çekmiyor.', 'kamera_sakla'],
      ['kaya', 'Bana güveniyorsun. Ben de sana güveniyorum. Bu apartmanda bundan nadir bir şey yok. Bir de... dikkatli ol. O merdivenden her gün geçiyorsun. Ben kameradan seni de görüyorum.', 'kamera_sakla'],
      [N, 'Kendi dairene dönüyorsun. Kapıyı iki kere kilitliyorsun. Ses programını açıyorsun. Kayıttaki o kırk saniye. Tık sesleri. Dalga formunda küçük, keskin dikenler.'],
      [N, 'Necdet Bey’in mesajının son iki saniyesini yan yana koyuyorsun. Aynı dikenler. Aynı yükseklik, aynı keskinlik, aynı yankı. Aynı ses. Aynı baston.', 'mesaj_dinle'],
      [N, 'Necdet Bey’in mesajının son iki saniyesini de açıyorsun. Hiç dikkatle dinlememiştin. Büyütüyorsun. Aynı dikenler. Aynı yükseklik. Aynı ses. Aynı baston.', '!mesaj_dinle'],
      [N, 'Ama bir baston sesi, bir isim değildir. Bu apartmanda iki baston var. Biri kauçuk, biri pirinç. Birinin sesi yok, birinin var. Bunu ispat etmek için o iki bastonun sesini kaydetmen lazım. Mermerde. Aynı merdivende.'],
      [N, 'Telefonun titriyor. Bir mesaj. Lal: “Yarın sabah dedemin dairesine giriyorum. Polis izin verdi. Gelir misin? Bir şey bulmak istiyorum. Yalnız giremem.”'],
      [N, 'Bir mesaj daha. Bu sefer bilinmeyen bir numaradan değil. Apartman grubu. Ferruh Bey bir duyuru atmış: “Olağanüstü Kat Malikleri Kurulu. Yarın akşam 21.00. Lobi. Gündem: Yeni yönetici seçimi. Aday: Ferruh. Katılmayan, alınan kararları kabul etmiş sayılır.”'],
      [N, 'Aday: Ferruh. Yeni yönetici. Yedek akçenin, faturaların, zimmet defterinin, bütün apartmanın anahtarlarının sahibi.'],
      [N, 'Vişne kokusu yok bu gece. Ama yukarıdan, beşinci kattan, bir piyano sesi geliyor. Yavaş, eski bir parça. Ferruh Bey piyano çalıyor. Gece yarısı. Bir zafer şarkısı gibi.']],
      gelecek: 'Lal ile Necdet Bey’in boş dairesine giriyorsunuz; bir düğün fotoğrafında tanıdık bir yüz, bir faturanın arkasında bir not ve kapıda beklenmedik bir misafir.' }
  }
};
