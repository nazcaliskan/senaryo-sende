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
  start: 'd0',
  nodes: {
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
        { t: 'Dolabın camına eğil. Klasörlerin sırtlarını tek tek oku.', to: 'd0b', set: 'bak_dolap', delil: 'klasor' },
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
        { t: 'Eğil, oku, telefonunla sayfanın fotoğrafını çek.', to: 'd1b', set: 'zimmet_al', delil: 'anahtar' },
        { t: '“Komiserim, defter açık kaldı. İkinci satıra bakın.” Telefonu bitirmesini bekle.', to: 'd1b', set: 'zimmet_nalan', delil: 'anahtar', guven: { nalan: +1 } },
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
      [N, 'Komiser Nalan sana dönüyor. Bir sonraki soruyu sen sor, der gibi. Ya da Burak’ı nasıl tarttığını görmek istiyor.']],
      ipucu: 'Burak bir yalancı mı, bir korkak mı, yoksa bir tanık mı? Ona nasıl davrandığın, onun son günde hatırlayacağı şeyleri belirler.',
      choices: [
        { t: '“Komiserim, Burak bir tanık. Bir hırsız ama bir tanık. Onu suçlu gibi değil, tanık gibi dinleyelim.”', to: 'd2b', set: 'burak_savun', guven: { nalan: +1 } },
        { t: '“Burak, o sesi tanıdın mı? Kim olduğunu biliyorsun ama söylemiyorsun, değil mi?”', to: 'd2b', set: 'burak_bastir' },
        { t: 'Bir şey sorma. Yanına otur. Makinenin fişini çek, bırak sakinleşsin.', to: 'd2b', set: 'burak_dinle', guven: { remzi: +1 } }] },

    d2b: { set: 'mahzen', on: ['burak', 'nalan', 'remzi'], lines: [
      [N, 'Komiser bir an düşünüyor. Sonra başını sallıyor. Memurlara “kelepçe yok” diyor. Burak sana bakıyor, gözleri minnettar. Sonra omuzları çöküyor.', 'burak_savun'],
      ['burak', 'Sesi tanımadım. Ama yaşlıydı. Bir de... bir tıkırtı vardı. Kapıdan girerken. Sonra dolaba yürürken. Tık, tık. Ben kazan dairesinin kapısının arkasındayken, mermerde değil betonda, ama yine de duydum.', 'burak_savun'],
      [N, 'Burak başını kaldırıyor. Kızgın. Sonra korkuyor. Sonra bir şey hatırlıyor, yüzü değişiyor.', 'burak_bastir'],
      ['burak', 'Tanımadım! Yemin ederim tanımadım! Ama... bir şey vardı. Bir koku. Kapı açılınca. Tatlı bir koku. Vişne gibi. Bir pastane kokusu gibi. Sığınakta. Gece yarısı.', 'burak_bastir'],
      [N, 'Makinenin fişini çekiyorsun. Fanlar yavaşlıyor, duruyor. Uğultu kesiliyor. Sığınak birden sessiz. Bu sessizlik bir yıldır ilk defa. Burak derin bir nefes alıyor, bir tane daha.', 'burak_dinle'],
      ['burak', 'Teşekkürler. Bir yıldır bu sesle uyuyorum. Rüyamda bile duyuyorum. Bir şey daha hatırladım, şimdi, sessizlikte. O ikinci adam yürürken bir tık sesi vardı. Her adımda. Bir de giderken... giderken bir koku. Vişne. Pipo gibi.', 'burak_dinle'],
      [N, 'Komiser Nalan defterine yazıyor. Tık sesi. Vişne kokusu. Sonra sana bakıyor. İkiniz de aynı adı düşünüyorsunuz, ama ikiniz de söylemiyorsunuz. Henüz.'],
      [N, 'Bir memur sığınağın kapısından sesleniyor. “Komiserim! Bodrumdaki kapıcı dairesinde bir şey bulduk.” Remzi Efendi’nin yüzü bembeyaz oluyor. Kasket elinden düşüyor.']],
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
      next: 'd4' },

    d4: { set: 'ev', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Gece. Kaya’nın dairesi. Kaya seni çağırdı, mesajla: “Teyzem aradı. Şifre geldi. Gel. Yalnız gel.” Ezgi de mesaj atmıştı öğlen: “Ticaret Sicil’e baktım. Yükselen Asansör’ün sahibi Selim A. Tek ortak. Adresi Kartal. Kim bu Selim?”', 'ezgi_yardim'],
      [N, 'Gece. Kaya’nın dairesi. Kaya seni çağırdı, mesajla: “Teyzem aradı. Şifre geldi. Gel. Yalnız gel.”', '!ezgi_yardim'],
      [N, 'Kaya bilgisayarın başında. Bulut uygulaması açık. Bir takvim, bir saat çizelgesi, küçük video kareleri. Salı gecesi. On bir. On bir buçuk. On biri kırk. Ve devamı. Silinmemiş. Bulutta bekliyor.'],
      [N, 'Kaya sana bakıyor. Elleri klavyenin üstünde, oynatmaya basmadan önce. “Önce sen izle” diyor. “Ben bir kere izledim. Bir daha izleyemem.”'],
      [N, 'Oynatıyor. On biri kırk bir. Merdiven. Kaya’nın Alman misafirleri, şarap şişeleriyle, kahkahalarla, kapının önünde. Biri dans ediyor. Biri merdivene oturmuş. Kaya kapıda, onları içeri çağırıyor.'],
      [N, 'On biri kırk dokuz. Misafirler içeride. Merdiven boş. Işık sönüyor, otomatik. Karanlık. Kamera gece görüşüne geçiyor. Gri, yeşilimsi, grenli.'],
      [N, 'On biri elli iki. Bir figür. Aşağıdan yukarı çıkıyor. Yavaş. Yüzü görünmüyor, kameranın açısı yukarıdan, sadece başının tepesi, omuzları. Koyu bir hırka. Koltuğunun altında kalın, dikdörtgen bir şey. Sağ elinde bir baston. Işığı yakmıyor.'],
      [N, 'Kayıtta ses var. Kaya sesi açıyor. Partinin müziği kapının arkasından boğuk geliyor. Ama merdivenin sesi de var. Ayak sesleri. Ve her adımda: tık. Tık. Tık.'],
      [N, 'Figür kameranın görüş alanından çıkıyor. Yukarı. Üçüncü kata, senin katına, sonra dördüncüye, beşinciye. On biri elli üçte senin kapının önünden geçen ses. On iki olmadan bir kapı kapanıyor. En üst katta.'],
      [N, 'Kaya oynatmayı durduruyor. Bir şey söylemiyor. Sen de. Kırk saniyelik bir görüntü. Bir yüz yok. Ama bir baston var, bir klasör var, bir ses var.'],
      ['kaya', 'Bunu ben sildim. Partim yüzünden. Bir katili sildim. Farkında olmadan.']],
      ipucu: 'Bu kaydı kim görecek, ne zaman görecek? Bir delil kimin elinde olursa, oyunun kuralları ona göre değişir.',
      choices: [
        { t: '“Bunu hemen Komiser Nalan’a göndereceğiz. Bu gece.”', to: 'd4b', set: 'kamera_nalan', delil: 'kamera', guven: { nalan: +1, kaya: -1 } },
        { t: '“Bir kopyasını bana ver. Önce ben sesini temizleyeyim. Sonra Komiser.”', to: 'd4b', set: 'kamera_sakla', delil: 'kamera', guven: { kaya: +1 } }] },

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
