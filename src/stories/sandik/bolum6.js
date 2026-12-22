import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 6: "Kırk Bir Hayalet"
// Mekânlar: kuzguncuk/safak (bakkalın arkası), apartman (kapı kapı), sokak (Üsküdar mezarlığı yolu), kafe (kahvehane), resmi_daire (seçim kurulu), kuzguncuk/gece, kuzguncuk_oda/gece.
// KARAKTERLER: tahsin, semih, aysen, cevdet, nuran, hayriye.
// Okunan: aysen_sabir / aysen_israr, baba_bilsin, intikam_var.
// Bu bölümün bayrakları:
//   itiraz_resmi / itiraz_basin         hayalet seçmenler (resmi: delil hayalet)
//   teklif_red / teklif_dusun           Cevdet'in gece teklifi

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 6 · Kırk Bir Hayalet', on: ['tahsin', 'semih'], lines: [
      [N, 'Sabah altı. Bakkalın arkası. Bir demir merdiven, bir kapı. Üst kat. Penceresi karton kaplı.'],
      [N, 'Semih liste elinde. Kırk bir isim. Baban defteri elinde. Otuz sekiz yıl.'],
      ['tahsin', 'Oku.'],
      ['semih', 'Bir. Halil Sarıkaya.'],
      ['tahsin', 'Halil. 2011’de öldü. Cenazesine gittim. Mektuplarını kızı alıyordu.'],
      ['semih', 'İki. Nebahat Sarıkaya.'],
      ['tahsin', 'Halil’in karısı. Almanya’da. Duisburg. Her yılbaşı kart atar. Kartı ben getirirdim.'],
      ['semih', 'Üç. Sultan Sarıkaya.'],
      [N, 'Baban duruyor. Düşünüyor. Sonra gülüyor. Kahkaha.'],
      ['tahsin', 'Sultan Halil’in kedisiydi. Ölünce bakkala geçti. Cevdet besledi. Kedi seçmen olmuş!']],
      next: 'f1' },

    f1: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Kırk bir isim. Baban hepsini biliyor. Kapı kapı dolaşıyorsunuz. Mahallenin her ucu.'],
      [N, 'Bir apartman. Üçüncü kat. Bir teyze kapıyı açıyor. “Oğlum Hakan mı? Hakan on yıldır Antalya’da. Seçmen mi? Burada mı? Bakkalda mı?” Teyze telefonu kapıyor, Hakan’ı arıyor.'],
      [N, 'Bir başka kapı. Bir delikanlı. “Benim adım Kemal ama ben Kemal değilim, ben Mert. Kemal dedem. 2015’te öldü.”'],
      [N, 'Bir başka kapı. Hiç kapı yok. Bir arsa. Bir kedi. Adresin yerinde bir kedi. Semih kediye bakıyor. “Bu da mı seçmen?”'],
      [N, 'Öğlene kadar on dokuz kapı. On dokuz hayalet. Yedi ölü. Dokuz yurt dışında. İki taşınmış. Bir kedi.'],
      [N, 'Baban bir duvarın dibine oturuyor. Defterini açıyor. Her ismin yanına bir işaret koyuyor. Kırmızı kalem. Otuz sekiz yılda kırmızı kalemi hiç kullanmamış. İade edilen mektuplar için almıştı.']],
      next: 'f1b' },

    f1b: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Öğle. Üsküdar. Baban bir mezarlığın önünde duruyor. Listedeki yedi ölüden üçü burada. Karacaahmet’in bir köşesi.'],
      [N, 'Baban mezar taşlarını buluyor. Halil Sarıkaya. 1938–2011. Taşın üstünde bir kumru.'],
      ['tahsin', 'Halil’e son mektubunu ben getirdim. Hastanedeydi. Bir oğlundan. “Baba, geliyorum” yazıyordu. Oğlu gelmedi. Halil mektubu yastığının altında tuttu.'],
      [N, 'Baban taşın tozunu siliyor. Mendiliyle. Sonra cebinden bir kalem çıkarıyor. Defterindeki ismin yanına bir şey yazıyor. Kırmızı değil. Mavi. “Rahmet olsun.”'],
      [N, 'Mezarlığın kapısında bir simitçi. Baban iki simit alıyor. Birini sana veriyor. Birini Halil’in taşının üstüne bırakıyor. Kumruya.']],
      next: 'f2' },

    f2: { set: 'kafe', on: ['semih', 'hayriye'], lines: [
      [N, 'Kahvehane. Öğle. Semih laptopunda. Bir tablo. Kırk bir isim. Yanlarında babanın notları. Bir de yeni bir sütun: soyadlar.'],
      ['semih', 'Bak. Yirmi üçü Sarıkaya. Cevdet’in annesinin kızlık soyadı. Sivaslılar. Hepsi akraba. Hepsi bakkalın üstünde. Bir odada.'],
      [N, 'Kahvehanenin kapısında Hayriye Teyze. Bülbül kucağında. Duyuyor.'],
      ['hayriye', 'On sekiz yıl. Her seçimde Cevdet kırk oy farkla kazandı. Kırk. Ben hep “mahalle seviyor” derdim. Meğer mahalle değilmiş. Mezarlıkmış.'],
      [N, 'Kahvehane susuyor. Okey taşları masada. Kahveci Rıza Abi çay bardağını bırakıyor.'],
      [N, 'İtiraz süresi: seçimden on beş gün önce. Bugün. Saat beşe kadar. Seçim kurulu. Üsküdar. Saat bir buçuk.']],
      ipucu: 'Kırk bir hayalet ya bir kurulun masasında ya bir telefonun ekranında ortaya çıkacak. Biri yavaş ve kesin, öbürü hızlı ve gürültülü.',
      choices: [
        { t: '“Seçim kuruluna. Şimdi. Resmi itiraz.”', to: 'f3', set: 'itiraz_resmi', delil: 'hayalet', guven: { baba: +1 } },
        { t: '“Semih, listeyi paylaş. Bütün Kuzguncuk görsün.”', to: 'f3b', set: 'itiraz_basin', guven: { oy: +2 } }] },

    f3: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Üsküdar Seçim Kurulu. Saat dört. Numaratör: 211. Ekranda: 140.'],
      [N, 'Ayşen Hanım masasından seni görüyor. Bir saniye. Sonra eliyle işaret ediyor. “Gelin.” Sıra beklemeden. “Kolay gelsin demiştiniz” diyor. “Unutmadım.”', 'aysen_sabir'],
      [N, 'Yetmiş bir numara bekleniyor. Saat dört kırk. Baban numaratöre bakıyor. Sonra saatine. Sonra numaratöre. Dört elli beşte kalkıyor, masaya yürüyor. Ayşen Hanım kaşlarını çatıyor. Baban listeyi masaya koyuyor. Kırmızı işaretli. Ayşen Hanım bakıyor. Uzun. Sonra kâğıdı alıyor. “Bu sırayı beklemez” diyor.', 'aysen_israr'],
      ['aysen', 'Kırk bir. Hepsi aynı adreste. Siz bunları nereden...'],
      ['tahsin', 'Otuz sekiz yıl postacıydım hanımefendi. Hepsinin mektubunu ben taşıdım. Ölenlerinkini de.'],
      [N, 'Ayşen Hanım gözlüğünü çıkarıyor. Babana bakıyor. Sonra listeye. Bir mühür. Tak. “İtiraz kayda alındı. Üç gün içinde inceleme.”'],
      [N, 'Baban mührün sesini duyunca gözlerini kapatıyor. İkinci kez bu ay.']],
      next: 'f3x' },

    f3b: { set: 'kuzguncuk', on: ['semih', 'cevdet'], lines: [
      [N, 'Semih paylaşıyor. Bir video. Kapı kapı. Ölüler, Almanya’dakiler, kedi. Başlık: “Kuzguncuk’un 41 Hayaleti 👻”'],
      [N, 'Bir saatte elli bin. İki saatte iki yüz bin. Bir haber sitesi alıyor. Akşam bir televizyon.'],
      [N, 'Bakkalın önünde kalabalık. Telefonlar. Cevdet kapıda. Kepengi yarıya indirmiş. Tespih durmuş.'],
      ['cevdet', 'Bu bir karalama kampanyası! Listeyi ben yapmadım! Nüfus müdürlüğü yaptı!'],
      [N, 'Biri bağırıyor: “Kedin de mi nüfus müdürlüğünden?” Kahkaha. Cevdet kepengi tamamen indiriyor.'],
      [N, 'Ama resmi bir itiraz yok. Süre saat beşte doldu. Liste aynen kalıyor. Kırk bir hayalet, viral ama sandıkta.']],
      next: 'f4' },

    f3x: { set: 'iskele', on: ['tahsin'], tepki: [{ satir: 2, secenekler: [{ t: 'Afiyet olsun baba!', y: 1, ifade: 'gulumse', cevap: 'Sağ ol. Bu zafer balığı.' }, { t: '(limon sık)', y: 0 }, { t: 'Tansiyonun baba!', y: -1, cevap: 'Bir balık bir şey yapmaz.' }] }], lines: [
      [N, 'Üsküdar iskelesi. Akşamüstü. Balık-ekmek teknesi sallanıyor. Baban iki tane söylüyor. Bol soğan.'],
      [N, 'Bir bank. Baban balığı ısırıyor. Ekmek dağılıyor. Bıyığına soğan.'],
      ['tahsin', 'Mühür. Duydun mu sesini? İkinci kez bu ay. Postacıyken her gün mühür sesi duyardım. Hiç böyle gelmemişti.'],
      [N, 'Bir martı bankın arkasında bekliyor. Baban ekmeğin ucunu atıyor. Martı yakalıyor. Bir başka martı geliyor. Baban bir parça daha.'],
      [N, 'Baban balığını bitiriyor. Sonra bir şey yapıyor, hiç yapmadığı bir şey. Telefonunu çıkarıyor. Semih’in hesabına bakıyor. Kendi videosuna. Yorumları okuyor. Yavaşça. Gözlüğünü takarak.'],
      [N, '“Kırk bir hayalet, bir postacı. Film gibi.” “Tahsin amcaya oy yoksa ben de yokum.” “Benim dedem de postacıydı.”'],
      ['tahsin', 'Bunlar kim? Tanımıyorum. Beni tanıyorlar mı?'],
      [N, 'Telefonu cebine koyuyor. Denize bakıyor. Bir vapur geçiyor. Baban el sallıyor. Vapurdan biri el sallıyor. Tanımıyorlar birbirlerini. Sallıyorlar.']],
      next: 'f4' },

    f4: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Gece. Yokuş. Baban ekmek almaya çıkmış. Sen yanında. Fırının önünde bir gölge. Cevdet. Tek başına. Tespihsiz.'],
      ['cevdet', 'Tahsin. Bir dakika. İki eski komşu.'],
      [N, 'Cevdet fırının duvarına yaslanıyor. Yorgun. On sekiz yılın yorgunluğu.'],
      ['cevdet', 'O isimler... annemin akrabaları. Sivas’tan geldiklerinde ilk benim üstümde kaldılar. Sonra gittiler, öldüler, ben silmedim. Silemedim. Annemin akrabaları.'],
      ['cevdet', 'Bir teklif. Çekil. Seçimden sonra seni aza yaparım. İhtiyar heyeti. Maaşı var. Az ama var. Emekli maaşına ek. Nuran da sevinir.'],
      [N, 'Baban ekmeği tutuyor. Sıcak. Buharı soğuk havada yükseliyor. Sana bakıyor.']],
      ipucu: 'Cevdet bir yorgunluk ve bir teklif. Babana ne söyleyeceğini sen söyleyemezsin. Ama gözünle söylersin.',
      choices: [
        { t: 'Babana bak, başını iki yana salla.', to: 'f4b', set: 'teklif_red', guven: { baba: +1, oy: +1 } },
        { t: 'Babana bak. “Düşünürüz” de. Zaman kazan.', to: 'f4b', set: 'teklif_dusun' }] },

    f4b: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'tahsin'], lines: [
      ['tahsin', 'Cevdet. Aza olmam. Otuz sekiz yıl postacıydım, aza olmak için değil. Ekmeğim sıcak. Gidiyorum.', 'teklif_red'],
      [N, 'Cevdet başını sallıyor. Bir şey diyecek. Demiyor. Fırının ışığı yüzünde. Sonra tespihini cebinden çıkarıyor. Sallamıyor. Tutuyor.', 'teklif_red'],
      ['tahsin', 'Düşünürüz Cevdet. İyi geceler.', 'teklif_dusun'],
      [N, 'Cevdet gülümsüyor. Tespihini çıkarıyor. Şıkır şıkır. “Düşünün” diyor. “Murat Bey de düşünsün diyor. Hepimiz düşünelim.” Gidiyor. Murat Bey. Adını ilk defa senin önünde söyledi.', 'teklif_dusun'],
      [N, 'Eve yürüyorsunuz. Baban ekmeği koltuğunun altına sıkıştırmış. Sıcaklığından.']],
      next: 'f4c' },

    f4c: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Eve dönmeden kahvehane. Saat on. Kepenk yarıda. İçeride Semih ve Hayriye Teyze. Bir masada. Tavla. Hayriye Teyze kazanıyor. Semih telefonuna bakıyor, zar atmayı unutuyor.'],
      ['hayriye', 'Bu çocuk zar atmayı bilmiyor. Telefon atmayı biliyor.'],
      [N, 'Semih telefonu çeviriyor. Hayalet seçmenler videosu. Ya da kurulun mühürlü itirazının fotoğrafı. Yorumlar. Biri Duisburg’dan: “Ben Nebahat Sarıkaya. Hâlâ seçmen miyim? Ben Almanya vatandaşıyım otuz yıldır.”'],
      [N, 'Hayriye Teyze gözlüğünü takıyor. Okuyor. Gülüyor. “Nebahat’ı bilirim” diyor. “Halil’in karısı. Kocası ölünce Almanya’ya gitti. Her yılbaşı bana da kart atar. Tahsin getirirdi.”'],
      [N, 'Kahveci Rıza Abi tezgâhın arkasından üç çay koyuyor. Kendine de. Oturuyor. Bir şey söylemiyor. Sonra söylüyor: “Kırk yıldır Cevdet’e oy verdim. Kahvehanenin ruhsatını o hallederdi. Bu sefer düşüneceğim.”'],
      [N, 'Hayriye Teyze zarları atıyor. Dü-şeş. Semih’in bütün taşları kırılıyor. Semih telefonunu bırakıyor. İlk defa oyuna bakıyor. “Bir daha” diyor.']],
      next: 'f5' },

    f5: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'tahsin'], son: true, lines: [
      [N, 'Mutfak. Masada o zarf. Tapu Müdürlüğü. Annen elinde. Işığa tutuyor.'],
      ['nuran', 'Tahsin. Aç şunu. Üç yıldır bu zarf bu evde. Ne var içinde, bilelim.'],
      ['tahsin', 'Açmam. Postacı zarf açmaz. Suç bu. Kanun.'],
      ['nuran', 'Kırk bir ölü seçmen de suç. Kanun.'],
      [N, 'Baban zarfı annenin elinden alıyor. Defterin arasına koyuyor. Lastiği takıyor. İki kere. Üç kere.'],
      [N, 'Annen önlüğünü çıkarıyor. Katlıyor. Masaya bırakıyor. “Ben yatıyorum” diyor. Saat dokuz. Annen dokuzda hiç yatmaz.'],
      [N, 'Baban mutfakta yalnız. Defter önünde. Lastikli. Sana bakıyor. “Kanun kanundur” diyor. “Ama annen haklı galiba. Ben otuz sekiz yıl başkalarının sırlarını taşıdım. Bir kere bile birinin sırrını açmadım. Şimdi açarsam ne olurum?”'],
      [N, 'Telefonun titriyor. Deniz: “Cumartesi vapurda miting yapıyorum. Kiraladım. Bir fikrim var. Sen de gel. Baban da. İkimiz Cevdet’e karşı tek başımıza kaybederiz.”']],
      gelecek: 'Vapurda miting: Deniz’in kiraladığı bir şehir hatları vapuru, bir ittifak teklifi, güvertede baklavayla dolaşan bir müteahhit ve bir zarfın içinden çıkan bir isim.' }
  }
};
