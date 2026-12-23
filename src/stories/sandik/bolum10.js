import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Sandıktan Babam Çıktı · Bölüm 10 (final): "Sandık"
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Mekânlar: kuzguncuk/safak, okul (Kuzguncuk İlkokulu, sandık), okul/bahce, gazino/gece, okul/gece (sayım).
// KARAKTERLER: tahsin, nuran, cevdet, hayriye, aysen, semih, deniz, oguz.
// Yeni bayraklar: canta_al / canta_birak (babanın postacı çantası; j1’de görünür). Sonların route’u değişmedi.
// Ek sahneler (Aralık 2026): buzdolabındaki kimlik (j0a-j0a2), çocukların ‘sağ el / sol el’ çıkış anketi (j2c), propaganda mı ikram mı tepsisi (j2z).
// Okunan: itiraz_resmi / itiraz_basin, ittifak_evet, yayin_hepsi / yayin_resmi / yayin_yok, para_sakla, delil_plan, delil_zarf.

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 10 · Sandık', on: ['tahsin', 'nuran'], lines: [
      [N, 'Pazar. Sabah altı. Baban kapıda. Kravat bağlı. 1994. Defter koltuğunun altında.'],
      [N, 'Annen arkasında. Bir tepsi. Gözleme değil. Boş. Sandık günü propaganda yasak. Gözleme de propaganda sayılabilir. Tepsiyi götürüyor yine de. Alışkanlık.'],
      [N, 'Sokak sessiz. Afişler hâlâ duvarlarda. Babanın yüzü. Bir milim bile eğri değil.'],
      [N, 'Fırıncı Hamdi kapıda. Bir simit uzatıyor babana. Bir şey demiyor. Yasak. Ama simidi uzatıyor.'],
      [N, 'Hayriye Teyze penceresinde. Bülbül kucağında. Babana el sallıyor. Yasak. Ama el sallıyor.']],
      next: 'j0a' },

    j0a: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], tepki: [{ satir: 2, secenekler: [{ t: 'İşaret değil, buzdolabı!', y: 1, ifade: 'kahkaha', cevap: 'Buzdolabı da bir işaret.' }, { t: '(çekmeceye bak)', y: 0 }, { t: 'Baba, geç kalıyoruz!', y: -1, ifade: 'kizgin', cevap: 'Sandık kaçmaz. Kimlik kaçar.' }] }], lines: [
      [N, 'Kırk adım. Baban duruyor. Ceketinin cebini yokluyor. Bir daha. Pantolonu. Defterin arası. “Kimliğim yok” diyor. Sakin. Fazla sakin. Kırk adım geri.'],
      [N, 'Ev ayakta. Annen çekmeceleri açıyor, sen kitaplığı. Baban defterin sayfalarını tek tek çeviriyor. 1986, 1994, 2003. Kimlik hiçbir yılda yok.'],
      ['tahsin', 'Otuz sekiz yıl kapı kapı “Kimliğinizi görebilir miyim?” dedim. Şimdi kendi kimliğimi kendi evimde bulamıyorum. Bu bir işaret.'],
      [N, 'Annen buzdolabını açıyor. Peynir. Zeytin. Tereyağının yanında, bir buzdolabı poşetinde, bir kimlik. Annen poşeti iki parmağıyla kaldırıyor. Baban kızarıyor.'],
      ['nuran', 'Dün gece “bozulmasın” dedin. Uykunda. Sabaha karşı ikide. Ben duydum, ama bu kadarını düşünmedim.'],
      [N, 'Baban kimliği alıyor. Soğuk. Fotoğraftaki adam bıyıklı, saçları kapkara. Kapının yanında, askıda, postacı çantası. Kahverengi, kenarları aşınmış. Baban çantaya bakıyor. Sonra sana. Ne diyeceksin?']],
      ipucu: 'Otuz sekiz yıllık bir çanta, bir aday. Babanın sandığa neyle gideceği, mahallenin onu bugün nasıl göreceğini değiştirir.',
      choices: [
        { t: '“Çantayı al baba. Bugün de bir şey teslim ediyorsun.”', to: 'j0a2', set: 'canta_al', guven: { baba: +1 } },
        { t: '“Bırak. Bugün postacı değil, adaysın.”', to: 'j0a2', set: 'canta_birak', guven: { oy: +1 } }] },

    j0a2: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban çantayı omzuna asıyor. Kayışı bir delik kısaltıyor. İçi boş. “Boş çanta hafif olur” diyor. “Ama boş çantayla yürümesini bilmeyen postacı değildir.”', 'canta_al'],
      [N, 'Baban çantaya dokunuyor. Askıdan almıyor. “Haklısın” diyor. “Bugün ben zarfım. Beni biri taşısın.” Annen koluna giriyor. Taşıyor.', 'canta_birak'],
      [N, 'Kapıdan ikinci kez çıkıyorsunuz. Hamdi kapısında hâlâ. Yine bir simit uzatıyor. “Az önce verdim ya” diyor baban. “O kimliksiz adamaydı” diyor Hamdi. “Bu kimlikliye.”'],
      [N, 'Hayriye Teyze penceresinden sesleniyor: “Kimlik buzdolabından mı çıktı?” Bütün sokak duymuş. Daha saat yedi olmadan. Propaganda yasak. Dedikodu serbest.']],
      next: 'j0b' },

    j0b: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Okula yürürken bostanın önünden geçiyorsunuz. Örtülü kepçe orada. Ama örtü yok artık. Gece biri kaldırmış.'],
      [N, 'Kepçenin sarı gövdesi kâğıtla kaplı. Babanın yırtık afişleri. Bantla birleştirilmiş yarım yüzler. Yamuk, buruşuk, yüzlerce. Kepçe babanın yüzlerinden bir yorgan giymiş.'],
      [N, 'Kepçenin kovasında üç çocuk uyuyor. Afiş ekibi. Müdür çocuğun elinde bir rulo bant. Uyurken bile bırakmamış.'],
      [N, 'Paşa kepçenin paletinin üstünde. Nöbette. Başını kaldırıyor. Babanı görünce kuyruğunu bir kere sallıyor. Sonra nöbete dönüyor.'],
      [N, 'Baban duruyor. Kepçeye bakıyor. Kendi yüzlerine. Yırtılıp yapıştırılmış, yağmurda kalmış, köpeğin altında uyumuş bütün yüzlerine.'],
      [N, 'Annen çocukları uyandırmıyor. Tepsinin altından bir battaniye çıkarıyor. Kovanın içine örtüyor. Neden battaniye getirdiğini bilmiyordu. Şimdi biliyor.']],
      next: 'j0x' },

    j0x: { set: 'okul', mood: 'bahce', on: ['hayriye'], tepki: [{ satir: 2, secenekler: [{ t: 'Bülbül de oy mu verecek?', y: 1, ifade: 'kahkaha', cevap: 'Verse Tahsin’e verirdi.' }, { t: '(arabayı it)', y: 0 }, { t: 'Kedi yasak teyze.', y: -1, cevap: 'Kanunda yazmıyor.' }] }], lines: [
      [N, 'Okulun bahçesi. Sabah sekiz. Bir polis, iki sandık başkanı, bir masa, bir liste. Kuyruk kapıya kadar.'],
      [N, 'Hayriye Teyze geliyor. Bir pazar arabası. İçinde Bülbül. Battaniyeye sarılı. Bastonu arabanın sapında.'],
      ['hayriye', 'Bülbül evde kalmadı. Kırk yıldır her seçimde kocamla gelirdim. Kocam yok. Bülbül var.'],
      [N, 'Polis arabaya bakıyor. Bir kedi. Kanunda bir şey var mı? Yok. Polis başını sallıyor. Hayriye Teyze geçiyor.'],
      [N, 'Kuyrukta fırıncı Hamdi, un kokulu. Kahveci Rıza, kravatlı. Berber Nihat, kolonya kokulu. Kuzguncuk bir okul bahçesinde, bir sabah, kuyrukta.'],
      [N, 'Doksan yaşındaki Beylerbeyi adayı da kuyrukta. Kuzguncuk’ta değil, kendi mahallesinde oy verecek, ama yanlış okula gelmiş. Ayşen Hanım ona yol tarif ediyor. Amca babana el sallıyor: “Unutma, aza!”']],
      next: 'j1' },

    j1: { set: 'okul', on: ['aysen', 'tahsin', 'cevdet'], lines: [
      [N, 'Kuzguncuk İlkokulu. Bahçede çocukların çizdiği bir pano: “Mahallem.” Ahşap evler, bir incir, bir vapur.'],
      [N, 'Üç sınıf, üç sandık. Kapıda Ayşen Hanım. Seçim kurulundan, denetimde. Babanı görünce başını sallıyor. Bir mühür sesi gibi.'],
      [N, 'Ayşen Hanım bir liste uzatıyor. Seçmen listesi. Güncellenmiş. Bakkalın adresi: üç kişi. Kırk bir değil. Üç. Cevdet, karısı, oğlu.', 'itiraz_resmi'],
      [N, 'Okulun önünde bir otobüs duruyor. Sivas plakalı. İçinden otuz kişi iniyor. Sarıkaya’lar. Hepsi “bakkalın üstünde” oturuyor. Kâğıt üstünde. Bir kısmı yaşıyor gerçekten. Ayşen Hanım listeye bakıyor. Kaşlarını çatıyor. Ama itiraz yok. Kanun kanundur.', 'itiraz_basin'],
      [N, 'Ayşen Hanım babanın omzundaki çantaya bakıyor. “İçinde ne var?” Baban açıyor. Boş. “Boş çanta propaganda sayılmaz” diyor Ayşen Hanım. Sonra ekliyor: “Dolu olsa da sayılmazdı herhalde.”', 'canta_al'],
      [N, 'Babanın eli sürekli omzuna gidiyor. Olmayan kayışı arıyor. Bulamıyor. Her seferinde bir an duruyor, sonra eli göğsüne iniyor. Kimliğin üstüne.', 'canta_birak'],
      [N, 'Baban perdenin arkasına giriyor. Bir dakika. İki. Beş. Ayşen Hanım saatine bakıyor. Baban çıkıyor. Yüzü kırmızı. “Mührü nereye basacağımı bilemedim” diyor. “Otuz sekiz yıl mühür bastım, hep başkasının zarfına.”'],
      [N, 'Cevdet arkadan giriyor. Tespihsiz. Babanla göz göze geliyor. İkisi de başını sallıyor. İki eski komşu. Bir sandık.']],
      next: 'j1b' },

    j1b: { set: 'okul', on: ['hayriye', 'aysen'], lines: [
      [N, 'Üçüncü sınıf. Sandık bir sıranın üstünde. Sıranın altında bir sakız. Uğurlu. Müdür çocuğun operasyonu yerinde.'],
      [N, 'Hayriye Teyze perdenin arkasına giriyor. Pazar arabası dışarıda. Bülbül arabadan atlıyor. Perdenin altından içeri süzülüyor. Perde kıpırdıyor.'],
      [N, 'Ayşen Hanım perdeye bakıyor. Bir kedi kuyruğu dışarıda. Kanunda bir şey var mı? Gözlüğünü düzeltiyor. Kitaba bakmıyor. Bekliyor.'],
      [N, 'Hayriye Teyze çıkıyor. Zarfı sandığa atıyor. Bülbül çıkıyor. Ağzında bir mühür. Sandık başkanının yedek mührü. Ayşen Hanım eğiliyor. Mührü kedinin ağzından alıyor. “Teşekkür ederim” diyor. Kediye.'],
      [N, 'Hayriye Teyze sana dönüyor. Kulağına eğiliyor. Yasak. Fısıldıyor. “Kime verdim biliyor musun?” Cevap beklemiyor. “Ben de bilmiyorum. Gözlerimi kapattım, kocamı düşündüm, bastım.”'],
      [N, 'Kapıda Cevdet’in karısı ve oğlu. Bakkalın üstünde oturan üç kişiden ikisi. Yaşayan iki seçmen. Oğlan babanın afişine bakıyor kapıda. Yasak. Ama bakıyor.']],
      next: 'j2' },

    j2: { set: 'okul', mood: 'bahce', on: ['deniz', 'oguz', 'semih'], lines: [
      [N, 'Öğle. Okul bahçesi. Oy kullanan herkes bahçede bir süre kalıyor. Kimse eve gitmiyor. Bir mahalle bekleşiyor.'],
      [N, 'Semih telefonuna bakmıyor. İlk defa. Yasak. Ama elinde bir kâğıt, bir kalem. Herkesin yüzünü çiziyor. Kötü çiziyor. Herkes gülüyor.'],
      [N, 'Babanın portresinde bıyık bir karış, kravat iki karış. Baban kâğıda uzun uzun bakıyor. “Benziyor” diyor. Ciddi. Semih kâğıdı katlayıp babana veriyor. Baban defterin arasına koyuyor, 1994’ün yanına.'],
      [N, 'Deniz bir köşede. Oy kullanmış. Kendine. Ya da babana. Söylemiyor.', 'ittifak_hayir'],
      [N, 'Deniz bir köşede. Oy kullanmış. Babana. Kendi adayı olduğu bir seçimde, rakibine. Kurul başkanı bunu fark etmiş, gülümsemiş.', 'ittifak_evet'],
      [N, 'Oğuz bahçenin duvarında oturuyor. Elleri toprak. Sabah bostandaydı. İncirin dibine bir kâğıt gömmüş. Ne yazdığını söylemiyor.'],
      [N, 'Bahçede bir televizyon. Okulun hademesinin. Bir haber: “Kuzguncuk’ta hayalet seçmen iddiası savcılıkta.”', 'yayin_hepsi'],
      [N, 'Uzakta, Beylerbeyi yönünden, bir orkestranın provası. Gazino. Zafer kutlamasının provası. Rüzgâr bir arabesk getiriyor.']],
      next: 'j2b' },

    j2b: { set: 'okul', mood: 'bahce', on: ['tahsin', 'cevdet'], lines: [
      [N, 'Bahçenin köşesi. Bir çınar. Baban çınarın altında Cevdet’i buluyor. Yeleğinin iç cebine uzanıyor. Bir zarf. Kenarı dantelli. Dün gecenin mektubu.'],
      [N, 'Baban zarfı uzatıyor. İki eliyle. Otuz sekiz yılın hareketiyle. “Elden” diyor. “Sana. Sonuca bakmaz.”'],
      [N, 'Zarfın üstünde tespih. Kehribar. Baban ikisini birlikte veriyor. Cevdet tespihi alıyor. Parmakları sayıyor. Bir boşlukta duruyor. Bir şey demiyor.', 'tespih_al'],
      [N, 'Cevdet’in elinde tespih. Tam. Otuz dört. Zarfı alırken tespihi çeviriyor. Sana bakıyor. Bir saniye. Taneyi kimin taktığını biliyor gibi.', 'tespih_tamam'],
      [N, 'Cevdet zarfı açmıyor. Önlüğü yok bugün, takım elbise var. Ceketinin iç cebine koyuyor. Yüreğinin üstüne. Sonra elini cebin üstünde tutuyor.'],
      ['cevdet', 'Otuz sekiz yıl bana mektup getirdin Tahsin. İlk defa sen yazmışsın. Akşam okurum. Sayımdan sonra. Hangi tarafta olursam.'],
      [N, 'İki adam çınarın altında. Biri bakkal, biri postacı. Kuyrukta bekleyenler bakıyor. Yasak. Kimse bir şey demiyor. Ama bakıyorlar.']],
      next: 'j2c' },

    j2c: { set: 'okul', on: ['semih'], tepki: [{ satir: 3, secenekler: [{ t: 'Çocuklar bizi geçti.', y: 1, ifade: 'kahkaha', cevap: 'Geçmedi abi, solladı.' }, { t: '(şeker al)', y: 0 }, { t: 'Abartma Semih.', y: -1, cevap: 'Abartmıyorum, analiz ediyorum.' }] }], lines: [
      [N, 'Okulun kapısı. Afiş ekibinin üç çocuğu bir sıra taşımış, kapının yanına koymuş. Sıranın üstünde kareli defter. Kapakta: “Çıkış Anketi. Gizli.” Altında: “Naneli şeker hediye.”'],
      [N, 'Müdür çocuk oy verip çıkan herkese soruyor. “Kime verdiniz?” Kimse söylemiyor. Yasak. Herkes şekeri alıyor yine de.'],
      [N, 'En küçük çocuk bir yöntem bulmuş. Şekeri sağ elle alan bir sütun, sol elle alan bir sütun. Neden, kimse bilmiyor. Çocuk biliyor. Bilimsel.'],
      ['semih', 'Abi bu çocuklar benden iyi analist. Ben üç aydır yorum okuyorum, bunlar el okuyor.'],
      [N, 'Fırıncı Hamdi sağ elle alıyor. Kahveci Rıza sol. Berber Nihat iki eliyle, iki şeker. Çocuk onu “kararsız” sütununa yazıyor. Nihat itiraz ediyor. Şekerleri geri vermiyor.'],
      [N, 'Müdür çocuk sütunları topluyor, dili dışarıda. Sonucu kimseye göstermiyor. Defteri kapatıp üstüne oturuyor. “Akşam beşte” diyor. “Resmi sonuçla aynı anda. Saygı.”']],
      next: 'j2x' },

    j2x: { set: 'sokak', on: ['aysen', 'cevdet'], lines: [
      [N, 'Öğleden sonra. Okulun önünden bir minibüs geçiyor. Kapısında Cevdet’in afişi. İçinde davul. Zurna. Bir hoparlör: “Cevdet yine Cevdet!”'],
      [N, 'Yasak. Seçim günü propaganda yasak. Ayşen Hanım okulun kapısından çıkıyor. Ellerini beline koyuyor. Minibüsün önüne geçiyor. Minibüs duruyor.'],
      [N, 'Ayşen Hanım şoförün camına eğiliyor. Bir şey söylüyor. Duyulmuyor. Şoför Selçuk. Yüzü kızarıyor. Davul susuyor. Zurna susuyor. Hoparlör bir “Cev...” deyip susuyor.'],
      [N, 'Minibüs geri geri gidiyor. Yokuştan aşağı. Dönmeden. Ayşen Hanım kapıya dönüyor. Sana bakıyor. Gözlüğünü düzeltiyor. “Kolay gelsin” diyor. Bir göz kırpar gibi. Belki.'],
      [N, 'Okulun bahçesinde alkış. Kısa. Sonra herkes kendi işine dönüyor. Yasak.']],
      next: 'j2z' },

    j2z: { set: 'okul', mood: 'bahce', on: ['aysen', 'nuran'], tepki: [{ satir: 3, secenekler: [{ t: 'Söyle anne!', y: 1, ifade: 'kahkaha', cevap: 'Söylerim. Kırk yıl sustum.' }, { t: '(sarma uzat)', y: 0 }, { t: 'Anne, sus lütfen.', y: -1, cevap: 'Ben susarım, tepsi susmaz.' }] }], lines: [
      [N, 'Saat üç. Bahçede bekleyen mahalle acıkıyor. Annenin boş tepsisi bir sıranın üstünde. Önce biri bir kurabiye koyuyor. Sonra biri iki dolma. Sonra bir kap pilav.'],
      [N, 'Yarım saatte boş tepsi bir sofra oluyor. Börek, sarma, bir tencere kısır, Hamdi’nin simitleri. Kimse “Tahsin’e oy” demiyor. Herkes sadece koyuyor.'],
      [N, 'Ayşen Hanım kapıdan çıkıyor. Tepsiye bakıyor. Gözlüğünü indiriyor. “Bu propaganda mı?” diyor. Bütün bahçe donuyor. Bir kısır kaşığı havada kalıyor.'],
      ['nuran', 'Bu ikram Ayşen Hanım. Ben koymadım. Mahalle koydu. Ben sadece tepsiyi unuttum.'],
      [N, 'Ayşen Hanım bir sarma alıyor. Yiyor. Çiğniyor. Uzun. Gözlerini kapatıyor bir an. Sonra kanun kitabına bakar gibi tepsiye bakıyor.'],
      [N, '“Tarafsız” diyor. “Ama çok iyi.” Bir sarma daha alıp içeri giriyor. Bahçe alkışlamıyor. Yasak. Ama herkes bir sarma alıyor.']],
      next: 'j2y' },

    j2y: { set: 'okul', on: ['aysen', 'tahsin', 'cevdet'], tepki: [{ satir: 3, secenekler: [{ t: 'Sakin ol baba.', y: 1, ifade: 'gulumse', cevap: 'Sakinim. Elim değil.' }, { t: '(kalemi tut)', y: 0 }, { t: 'İmza at artık baba!', y: -1, ifade: 'kizgin', cevap: 'İmza acele etmez.' }] }], lines: [
      [N, 'Saat dört elli. Ayşen Hanım bir tutanak çıkarıyor. Adayların imzası. Sandık kapanmadan önce. Kanun.'],
      [N, 'Cevdet kalemi alıyor. Kendi kalemi. Altın kaplama. On sekiz yıllık. İmzalıyor. Hızlı. Bir kıvrım, bir çizgi.'],
      [N, 'Baban kalemi alıyor. Ayşen Hanım’ın tükenmezi. Bir an duruyor. Eli titriyor. İmza atılacak yere bakıyor. Bir kutu.'],
      ['tahsin', 'Otuz sekiz yıl başkalarına imza attırdım. Teslim aldım diye. Şimdi ben teslim ediyorum.'],
      [N, 'Baban imzalıyor. Yavaş. Her harf ayrı. “Tahsin.” Altına bir çizgi. Düz. Bir milim bile eğri değil.'],
      [N, 'Ayşen Hanım tutanağı alıyor. İki imzaya bakıyor. Biri hızlı, biri yavaş. Mührü basıyor. Tak. Saat beşe bir dakika var.']],
      next: 'j3' },

    j3: { set: 'okul', mood: 'gece', on: ['aysen', 'tahsin', 'cevdet', 'hayriye'], lines: [
      [N, 'Akşam beş. Sandık kapanıyor. Sayım. Bir sınıf. Bir masa. Ayşen Hanım, iki görevli, üç aday, bir de izleyiciler. Sınıf dolu. Koridor dolu. Bahçe dolu.'],
      [N, 'Zarflar açılıyor. Birer birer. Ayşen Hanım her birini okuyor. Yüksek sesle. “Tahsin.” “Cevdet.” “Deniz.” “Tahsin.” “Geçersiz, üstüne gözleme resmi çizilmiş.”'],
      [N, 'Baban sayıyor. Defterine. Her oy bir çizgi. Cevdet sayıyor. Tespihiyle. Her oy bir boncuk.'],
      [N, 'Kapının aralığında müdür çocuk, kareli defteri göğsüne bastırmış. Her “Tahsin”de bir sütuna bakıyor, her “Cevdet”te öbürüne. Dudakları kıpırdıyor. Naneli şeker kokuyor.'],
      [N, 'Saat yedi. Sınıf sessiz. Son zarflar. Ayşen Hanım kâğıtları topluyor. Hesap makinesi. Tık tık. Gözlüğünü çıkarıyor. Herkese bakıyor.']],
      route: [['para_sakla', 'j_kaybet'], ['oy<=2', 'j_kaybet'], ['itiraz_resmi', 'j_kazan'], ['ittifak_evet', 'j_kazan'], ['', 'j_berabere']] },

    j_kazan: { set: 'okul', mood: 'gece', on: ['tahsin', 'nuran', 'cevdet'], lines: [
      [N, 'Ayşen Hanım okuyor. Tahsin: 712. Cevdet: 588. Deniz: 104.'],
      [N, 'Bir saniye sessizlik. Sonra Hayriye Teyze’nin bastonu yere vuruyor. Bir kere. Sonra koridordan bir alkış. Sonra bahçeden. Sonra bütün Kuzguncuk.'],
      [N, 'Baban defterine bakıyor. Çizgileri sayıyor. Tutuyor. Defteri kapatıyor. Lastiği takıyor. Bir kere.'],
      [N, 'Cevdet babanın önüne geliyor. Elini uzatıyor. Baban sıkıyor. Cevdet bir şey söylüyor, kimse duymuyor. Sonra gidiyor. Gazino boş kalacak bu gece.'],
      [N, 'Cevdet kapıda duruyor. Ceketinin iç cebine dokunuyor. Mektup orada. Çıkarmıyor. Elini cebin üstünde bırakıp koridora çıkıyor.'],
      [N, 'Semih telefonunu çıkarıyor. Yasak bitti. Bir saniye düşünüyor. Sonra telefonu cebine geri koyuyor. Bu anı çekmiyor. Bakıyor sadece.'],
      [N, 'Bahçeden üç çocuğun sesi. Müdür çocuk bağırıyor: “Kale direği!” Bütün bahçe gülüyor. Paşa havlıyor. Bir kere.'],
      [N, 'Annen babanın boynuna sarılıyor. Kırk iki yıl. İlk defa herkesin önünde. Baban kızarıyor. Kravat yamuk. Kimse düzeltmiyor.'],
      [N, 'Baban sana dönüyor. Kalabalığın arasından.']],
      ipucu: 'Kazandınız. Şimdi bu zaferin kimin yanında kutlanacağına sen karar veriyorsun.',
      choices: [
        { t: 'Babana sarıl. “Muhtarım.”', to: 'e_muhtar', set: 'son_muhtar' },
        { t: 'Babanın elindeki aza kâğıdını al. “Ben de varım.”', to: 'e_aza', set: 'son_aza' },
        { t: 'Kalabalığın arasında Deniz’i bul. Elini tut.', to: 'e_deniz', set: 'son_deniz', if: 'deniz>=4' },
        { t: 'Bahçeye çık. Duvarda oturan Oğuz’un yanına.', to: 'e_oguz', set: 'son_oguz', if: 'oguz>=4' }] },

    j_berabere: { set: 'okul', mood: 'gece', on: ['tahsin', 'cevdet', 'hayriye'], lines: [
      [N, 'Ayşen Hanım okuyor. Tahsin: 612. Cevdet: 612. Deniz: 180.'],
      [N, 'Sınıf donuyor. Ayşen Hanım bir daha sayıyor. Bir daha. Aynı. Eşit.'],
      [N, 'Ayşen Hanım kanun kitabını açıyor. Sayfa çeviriyor. “Eşitlik halinde kura” diyor. Bir torba istiyor. Kimsede torba yok. Annen tepsisinin altından bir bez torba çıkarıyor. Gözleme torbası.'],
      [N, 'Koridordan bir uğultu. Eşit. Eşit. Kelime ağızdan ağıza bahçeye kadar gidiyor. Bahçede biri “Ne demek eşit?” diye bağırıyor. Biri cevap veriyor: “Kedi kadar fark yok.”'],
      [N, 'Cevdet tespihini çekiyor. Hızlı. Baban defterini açıyor. Kapatıyor. İkisi de aynı anda saate bakıyor.'],
      [N, 'Hayriye Teyze bastonuyla kalkıyor. Bülbül kucağında.']],
      ipucu: 'Eşitlik bir yazı tura. Ama bu mahallede yazı tura bile bir hikâye.',
      choices: [
        { t: '“Hayriye Teyze çeksin. Bu mahallenin en eski seçmeni.”', to: 'e_kura', set: 'son_kura' },
        { t: 'Kurayı bekleme. Bahçeye çık, Deniz’in yanına.', to: 'e_deniz', set: 'son_deniz', if: 'deniz>=4' },
        { t: 'Kurayı bekleme. Bostana koş, incirin altına. Oğuz orada.', to: 'e_oguz', set: 'son_oguz', if: 'oguz>=4' },
        { t: 'Kura ne olursa olsun, telefonu aç: “Şükrü Bey, pazartesi savcılık.”', to: 'e_bostan', set: 'son_bostan', if: 'delil_plan' }] },

    j_kaybet: { set: 'okul', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Ayşen Hanım okuyor. Cevdet: 701. Tahsin: 512. Deniz: 210.'],
      [N, 'Sessizlik. Koridorda biri iç çekiyor. Bahçede biri bir şey fırlatıyor, bir şişe, kırılmıyor.'],
      [N, 'Baban defterine bakıyor. Çizgileri sayıyor. Tutuyor. Kendi oyunu bile sayıyor. Defteri kapatıyor. Lastik takmıyor.'],
      [N, 'Uzakta gazinonun orkestrası başlıyor. Zafer kutlaması. Rüzgâr arabeski okula kadar getiriyor.'],
      [N, 'Cevdet sınıftan çıkarken babanın önünde duruyor. Elini uzatmıyor. Ceketinin cebine dokunuyor. Mektup orada. “Okuyacağım” diyor. Sesi zafer sesi değil. Gidiyor.'],
      [N, 'Bahçede üç çocuk. Müdür çocuk raporunu yırtmıyor. Katlıyor. Cebine koyuyor. “Kale direği yine de lazım” diyor. Kimseye değil. Kendine.'],
      [N, 'Annen babanın elini tutuyor. Baban sana bakıyor. Yorgun. “Otuz sekiz yıl” diyor. “Her kapı açıldı. Bu açılmadı.”']],
      ipucu: 'Kaybetmek bir son mu, bir başlangıç mı? Elinde ne kaldığına bak.',
      choices: [
        { t: 'Babanın koluna gir. Eve yürü. Bir şey deme.', to: 'e_rezidans', set: 'son_rezidans' },
        { t: '“Baba, zarf bizde. Pazartesi savcılık. Bostan daha bitmedi.”', to: 'e_bostan', set: 'son_bostan', if: 'delil_zarf' }] },

    ...sonlar
  }
};
