import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Sandıktan Babam Çıktı · Bölüm 10 (final): "Sandık"
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Mekânlar: kuzguncuk/safak, okul (Kuzguncuk İlkokulu, sandık), okul/bahce, gazino/gece, okul/gece (sayım).
// KARAKTERLER: tahsin, nuran, cevdet, hayriye, aysen, semih, deniz, oguz.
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
      next: 'j2x' },

    j2x: { set: 'sokak', on: ['aysen', 'cevdet'], lines: [
      [N, 'Öğleden sonra. Okulun önünden bir minibüs geçiyor. Kapısında Cevdet’in afişi. İçinde davul. Zurna. Bir hoparlör: “Cevdet yine Cevdet!”'],
      [N, 'Yasak. Seçim günü propaganda yasak. Ayşen Hanım okulun kapısından çıkıyor. Ellerini beline koyuyor. Minibüsün önüne geçiyor. Minibüs duruyor.'],
      [N, 'Ayşen Hanım şoförün camına eğiliyor. Bir şey söylüyor. Duyulmuyor. Şoför Selçuk. Yüzü kızarıyor. Davul susuyor. Zurna susuyor. Hoparlör bir “Cev...” deyip susuyor.'],
      [N, 'Minibüs geri geri gidiyor. Yokuştan aşağı. Dönmeden. Ayşen Hanım kapıya dönüyor. Sana bakıyor. Gözlüğünü düzeltiyor. “Kolay gelsin” diyor. Bir göz kırpar gibi. Belki.'],
      [N, 'Okulun bahçesinde alkış. Kısa. Sonra herkes kendi işine dönüyor. Yasak.']],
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
