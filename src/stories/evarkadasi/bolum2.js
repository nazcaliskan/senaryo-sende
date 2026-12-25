import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 2: "Yabancı El Yazısı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Buzdolabında yabancı bir el yazısı, kaybolan yoğurt ve gri kapüşonlu. Merdivende nane sakızı ve biberli parfüm (Tolga).
// Ece'nin dil sürçmesi ve telefonundaki çocuk. Umut'un mikrofonu salı sabahı boş evde bir erkek sesi kaydetmiş (Duvar_1).
// Mekânlar: ev, apartman, okul (fakülte), kafe (Fincan).
// Önceki bölümden okunanlar: k1_gece_ac / k1_gece_umut / k1_gece_kayit, k1_ege_ortak / k1_ege_ret.
// Büyük kararlar: k2_ece_zorla / k2_ece_birak (b6, telefondaki çocuk), k2_kayit_sakla / k2_kayit_sil (b8, Duvar_1).
// Mini oyunlar: g2ara salonda yerinden oynayanlar (ara) · g2sira kaybolanlar (sıra).

export const cast = {};

const G = 'bahce';

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Lale Apartmanı’nın üçüncü katına, Ece’nin yanına taşındın. Ece kapısını iki kez kilitliyor.'],
    ['Gece dörtte kapını açıp mutfağa yürüdün. Mutfak boştu; dış kapı tek bir kez kilitlendi.', 'k1_gece_ac'],
    ['Gece dörtte Umut’u çağırdın. O da tek bir kilit kliği duydu.', 'k1_gece_umut'],
    ['Gece dörtte kapıyı açmadın, kaydettin. Kayıtta tek bir kilit kliği var.', 'k1_gece_kayit'],
    ['Reçelin kavanozu yıkanıp geri geldi. Kapağında “Teşekkür ederim” yazıyordu.']],
  gorevler: [
    { id: 'e2_iz', ad: 'Yabancı el', alt: 'Biri bu eve giriyor, yiyor, teşekkür ediyor. Kim, nereden, hangi anahtarla?',
      adimlar: [{ id: 'yazi', ad: 'Yabancı yazıyı sor' }, { id: 'koku', ad: 'Merdivendeki kokunun peşine düş' }, { id: 'salon', ad: 'Mutfaktaki izleri bul' },
        { id: 'sira', ad: 'Kaybolanları sıraya koy' }], gerek: 3,
      odul: { guven: { umut: +1 }, not: 'Umut sana daha çok güveniyor · ipucu: bu eve iki ayrı kişi giriyor.' } }],
  nodes: {
    g2soguk: { set: 'ev', mood: G, soguk: true, lines: [
      [N, 'Salı sabahı, saat on biri on iki geçiyor. Duvarın öbür yanında bir mikrofonun kırmızı ışığı yanıyor.'],
      [N, 'Boş olması gereken bir evde ayak sesleri var; sert, acelesiz adımlar. Bir erkek alçak sesle telefonda konuşuyor.'],
      [N, 'Sonra çok kısa, çok tanıdık bir ses geliyor: deklanşör. O boş ev senin evin.']],
      next: 'b0_r' },

    b0_r: { set: 'ev', mood: 'safak', bolum: 'Bölüm 2 · Yabancı El Yazısı', on: [], lines: [
      [N, 'Sabah altı. Buzdolabında sarı bir post-it var ve yazı Ece’nin yazısı değil.'],
      [N, 'Büyük, yuvarlak, eğri harflerle yazılmış: “Yoğurdu da ben yedim. Özür dilerim. Yenisini aldım.”'],
      [N, 'Alt rafta yeni bir yoğurt duruyor. Senin aldığın marka değil; bakkalın en ucuzu, fiyat etiketi hâlâ üstünde.'],
      [N, 'Dün gece mutfağa attığın üç adımı düşünüyorsun. Biri senden birkaç saniye önce çıkmıştı.', 'k1_gece_ac'],
      [N, 'Umut dün gece bir saat kapında oturdu. Giderken “Bir şey olursa üç tık” dedi.', 'k1_gece_umut'],
      [N, 'Gece dördün kaydını beş kez dinledin. Bir kapı, hafif adımlar, bir fısıltı: “Şşş.” Sonra hiçbir şey.', 'k1_gece_kayit']],
      next: 'b0' },

    b0: { set: 'ev', mood: 'safak', on: ['ece'], lines: [
      [N, 'Altıyı on geçe anahtar iki kez dönüyor ve Ece giriyor. Alnında bone izi, yakasında beyaz bir toz var; un mu, tebeşir mi, ayırt edemiyorsun.'],
      ['ece', 'Günaydın. Erken kalktın. Ben... sana yoğurt aldım. Yani biri aldı. Gördün herhalde.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Biri mi?', y: 0, cevap: 'Ben. Yani... ben de olabilir.' }, { t: '(post-it’e bak)', y: 0 }] }],
      next: 'b0b' },

    b0b: { set: 'ev', mood: 'safak', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Su içmek için bardağı kaldırınca avuçları görünüyor. İkisinde de yeni, pembe yanık izleri var. Telefonla konuşan birinin elleri böyle olmaz.'],
      ['ece', 'Bu yazı benim değil. Ben böyle yuvarlak yazmam. Ama yoğurdu ben almadım dersem yalan olur. Aldım. Sabah bakkaldan.'],
      [N, 'Avuçlarına baktığını görünce ellerini cebine sokuyor.'],
      ['ece', 'Tost makinesi. İş yerinde bir tost makinesi var, kapağı çok sıcak oluyor. Herkesin eli böyle.'],
      [N, 'Ya yazının sahibini tanıyor ya da tanımamak için çok uğraşıyor.']],
      ipucu: 'Ece bir şeyi saklarken kibarlaşıyor. Onu köşeye sıkıştırmak da rahatlatmak da senin elinde.',
      choices: [
        { t: 'Kavanozu göster: “Bunu da biri yıkadı. Kapağına teşekkür yazdı.”', to: 'b1_r', set: 'kavanoz_goster', adim: 'e2_iz.yazi' },
        { t: '“Yazıyı tanıyor musun?”', to: 'b1_r', set: 'yazi_sor', adim: 'e2_iz.yazi' },
        { t: 'Bir şey sorma. İki bardak çay demle.', to: 'b1_r', set: 'cay_demle', guven: { ece: +1 } }] },

    b1_r: { set: 'apartman', mood: G, on: ['umut'], lines: [
      [N, 'Ece kapağın içindeki yazıya uzun uzun bakıyor. “Kibar bir hırsız” diyor. Sesi titremiyor ama kavanozu sana geri verirken gözlerini kaçırıyor.', 'kavanoz_goster'],
      [N, 'Ece başını iki yana sallıyor. “Tanımıyorum” diyor. Sonra post-it’i buzdolabından söküp katlıyor ve cebine koyuyor.', 'yazi_sor'],
      [N, 'Çayı önüne koyunca Ece bir şey diyecek gibi oluyor. Demeden içiyor. Bardağı yıkayıp ters çeviriyor, “Sağ ol” diyor ve odasına giriyor.', 'cay_demle']],
      next: 'b1' },

    b1: { set: 'apartman', mood: G, on: ['umut'], lines: [
      [N, 'Dokuzda merdivende Umut’la karşılaşıyorsun. Pijamasının üstüne bir hırka geçirmiş, elinde “En iyi baba” yazan bir kupa var.'],
      ['umut', 'Babamın. Kupası bende kaldı, babam kalmadı. Kötü espri. Kahve ister misin?'],
      ['umut', 'Dün gece duvardan bir şey duydum. Kapıdan önce bir kavanoz sesi. Sonra tek klik. Senin evden.', 'k1_gece_kayit'],
      ['umut', 'Dün geceki üç tık hâlâ kulağımda. Bir daha olursa bir dakika sürmez, gelirim.', 'k1_gece_umut'],
      ['umut', 'Dün gece mutfakta biri koşturdu. Sen miydin? Parkeden anladım, iki kişi yürüdü.', 'k1_gece_ac']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Başın sağ olsun.', y: 1, cevap: 'Sağ ol. Üç yıl oldu. Kupa hâlâ sıcak tutuyor.' }, { t: 'Kahve iyi olur.', y: 0, cevap: 'Duvardan uzatırım.' }] }],
      next: 'b1b' },

    b1b: { set: 'apartman', mood: G, on: ['umut'], soru: 'Umut’la ne yapacaksın?', lines: [
      [N, 'Umut kupayı iki eliyle tutuyor; kahve çoktan soğumuş, buhar çıkmıyor. Boynundaki kulaklık her zamanki gibi orada, kapalı.'],
      ['umut', 'Ben duvardan çok şey duyarım. Çoğunu duymamış gibi yaparım. Ama senin evine biri giriyorsa, bunu duymamış gibi yapamam.'],
      [N, 'Bunu söyleyince kızarıyor. Belli ki bir komşuyla ilk kez bu kadar uzun konuşuyor.'],
      ['umut', 'Bir de... geceleri üst kattan sesler geliyor. Ben çatı arasında kimse oturmuyor sanıyordum.'],
      [N, 'Merdivenin yukarısına, çatı arasının kapısına doğru bakıyor. Sonra omuz silkiyor, kupasından bir yudum alıyor.']],
      ipucu: 'Umut duvarın öbür yanındaki tek tanığın. Ona ne kadar yaklaşırsan o kadar çok duyar.',
      choices: [
        { t: '“Akşam çay içmeye gel. Sen duyduklarını anlat, ben gördüklerimi.”', to: 'b2_r', set: 'umut_cay', guven: { umut: +1 } },
        { t: '“Sağ ol. Ama bu benim evim, ben hallederim.”', to: 'b2_r', set: 'umut_mesafe', guven: { umut: -1 } }] },

    b2_r: { set: 'okul', mood: G, on: ['ege'], lines: [
      [N, 'Umut kupasını kaldırıyor: “Gece on birde. Ben geç yatarım. Çayı da ben getiririm, senin bardakların çatlak.”', 'umut_cay'],
      [N, 'Umut başını sallıyor, “Tabii” diyor. Kapısını kapatırken kulaklığını takıyor.', 'umut_mesafe'],
      [N, 'Öğlen fakültede proje ön sunumu var. Koridor maket yapıştırıcısı ve soğuk kahve kokuyor. Nuran Hoca ön sırada oturuyor; gözlüğünü takarsa iş kötü demektir.'],
      [N, 'Ege masaya iki kişilik bir pafta yayıyor: Kadıköy haritası, üstünde vapur düdükleri, merdivenler, balıkçı bağırışları. Sunumu sen başlatıyorsun, o devam ediyor.', 'k1_ege_ortak'],
      [N, 'Ege tek başına sunuyor. Paftası yarım, kayıtları eksik. Arka sıradan ona bakıyorsun; elleri titriyor.', 'k1_ege_ret']],
      next: 'b2' },

    b2: { set: 'okul', mood: G, on: ['ege'], lines: [
      [N, 'Nuran Hoca gözlüğünü çıkarıp masaya bırakıyor. Bu iyiye işaret. “Ses güzel fikir” diyor. “Ama haritanız boş. Bir bina seçin, onu dinleyin.”'],
      [N, 'Sonra paftaya eğilip bir yeri kalemle daire içine alıyor: Yeldeğirmeni. “Eski binalar konuşur” diyor. “Siz yeter ki susun.”'],
      ['ege', 'Bir bina! Hangi bina? Bizim ev Kurbağalıdere’de dört kişilik bir bodrum. Buzdolabının sesinden başka bir şey duyulmuyor.'],
      ['ege', 'Babam Eskişehir’de beyaz eşya dükkânı işletiyor. Mezun olamazsam dükkâna dönüyorum. Buzdolabı satıyorum. Ömür boyu.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Olmaz öyle şey.', y: 1, cevap: 'Değil mi? Ben buzdolabının sesine dayanamam.' }, { t: 'Buzdolabı da güzel.', y: -1, cevap: 'Sen de mi babam gibi düşünüyorsun?' }] }],
      next: 'b2b' },

    b2b: { set: 'okul', mood: G, on: ['ege'], soru: 'Ege’ye ne önereceksin?', lines: [
      [N, 'Ege paftayı rulo yapıp koltuğunun altına sıkıştırıyor, sana umutla bakıyor. Bir bina lazım. Kırk iki basamaklı, duvarları ince bir bina.']],
      ipucu: 'Bir binanın sesi bütün projeyi değiştirebilir. Ama o bina senin evin.',
      choices: [
        { t: '“Benim apartmanı kaydet. Kırk iki basamak, ince duvarlar.”', to: 'b2c_r', set: 'proje_ev', guven: { ege: +1 } },
        { t: '“Moda iskelesini seç. Benim apartmanda zaten yeterince ses var.”', to: 'b2c_r', set: 'proje_iskele' }] },

    b2c_r: { set: 'kafe', mood: 'gece', on: ['ege', 'umut'], lines: [
      [N, 'Ege sevinçten paftayı yere düşürüyor. “Perşembe gelirim” diyor. “Merdivenlerinizi kaydedeceğim. Hepsini.”', 'proje_ev'],
      [N, 'Ege biraz bozuluyor ama yazıyor: “İskele. Martılar.” Altına küçük bir patates çiziyor, nedense.', 'proje_iskele']],
      next: 'b2c' },

    b2c: { set: 'kafe', mood: 'gece', on: ['ege', 'umut'], lines: [
      [N, 'Akşam vardiyası. Fincan’ın camları buğulanmış, Sevim Abla mutfakta poğaça sayıyor; her tepsiden birini, kimse görmesin diye kendine ayırıyor.'],
      [N, 'Kapı açılıyor ve Umut giriyor. Kolunun altında dizüstü, boynunda kulaklık. Seni görünce duraksıyor, sanki yanlış kafeye girmiş gibi.'],
      ['umut', 'Evde internet gitti. Burada çalışabilir miyim? Bir çay. Bir de... sessiz bir masa.'],
      [N, 'Ege tezgâhın arkasından onu baştan aşağı süzüyor. Çayın yanına ısmarlanmamış bir latte koyup köpüğüne kalp çiziyor. Yine patates çıkıyor.'],
      ['ege', 'Hoş geldiniz. Bu kalp. İnanmazsanız siz bilirsiniz. Sesçi misiniz? Kulaklıktan belli.'],
      ['umut', 'Ses montajı. Bu kafenin sesi güzel bu arada. Makineniz re bemolde homurdanıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Ciddiyim. Kaydetsem albüm olur.' }, { t: '(Ege’ye bak)', y: 0 }] }],
      next: 'b2d' },

    b2d: { set: 'kafe', mood: 'gece', on: ['ege', 'umut'], soru: 'Molada kimin yanına oturacaksın?', lines: [
      ['ege', 'Re bemol! Duydun mu? Dedenin notası varmış. Proje için bu adamı kiralayalım.'],
      [N, 'Umut köşedeki masaya oturuyor ama ekranına bakmıyor; tezgâha, sana bakıyor. Ege de bunu görüyor.'],
      [N, 'On dakikalık molan var. Ege süt sürahisini sana uzatmış, “Bana kalbi öğret” diyor. Umut köşede, karşısındaki sandalye boş.']],
      ipucu: 'İki kişi aynı anda sana bakıyor. Bir mola bile bir şey söyler.',
      choices: [
        { t: 'Umut’un masasına otur, çayını tazele.', to: 'b3_r', set: 'mola_umut', guven: { umut: +1 } },
        { t: 'Tezgâhta kal, Ege’ye kalp çizmeyi öğret.', to: 'b3_r', set: 'mola_ege', guven: { ege: +1 } },
        { t: 'İkisini aynı masaya oturt: “Siz ikiniz konuşun, ben kahve getiriyorum.”', to: 'b3_r', set: 'mola_ikisi' }] },

    b3_r: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Umut sana dizüstündeki bir ses dalgasını gösteriyor: “Bu senin kahkahan. Az önce. Sakladım, kusura bakma.”', 'mola_umut'],
      [N, 'Ege’nin onuncu denemesi nihayet kalbe benziyor. Bardağı havaya kaldırıp bütün kafeye gösteriyor; Umut bile alkışlıyor.', 'mola_ege'],
      [N, 'Döndüğünde ikisi aynı masada, aynı kulaklığı paylaşıp vapur düdüklerini dinliyorlar. Seni görünce ikisi birden susuyor.', 'mola_ikisi']],
      next: 'b3' },

    b3: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Eve dönüp merdiveni çıkarken burnuna bir koku çarpıyor: nane sakızı ve keskin, biberli bir parfüm. Bu kokuyu bir yerden tanıyorsun ama neresi?'],
      [N, 'Koku ikinci katta, Saniye Teyze’nin kapısında yoğunlaşıyor, sonra yukarı, senin kapına doğru gidiyor.'],
      ['saniye', 'Sen de mi aldın kokuyu? Ben sabahtan beri alıyorum. Pencere açtım, gitmedi.'],
      ['saniye', 'Bu koku Tolga’nın. Nevzat’ın yeğeni. Çocukken bir taşla camımı kırdı. Melahat’in cenazesinde de tabutu kim taşıyacak diye duvara vurdu. Taşıyıcı mı, mirasçı mı, belli değildi.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Ne zaman geldi?', y: 1, cevap: 'Defterime bakarım. Bekle.' }, { t: '(kokla)', y: 0 }] }],
      next: 'b3b' },

    b3b: { set: 'apartman', mood: 'gece', on: ['saniye'], soru: 'Saniye Teyze’den ne isteyeceksin?', delil: 'koku', lines: [
      [N, 'Saniye Teyze kareli defterini açıyor. Parmağı bir satırın üstünde duruyor.'],
      ['saniye', 'Salı, on biri beş. Tık tık. Sert ayakkabı. Yukarı çıktı. Perşembe de aynı. Ben bunu üç haftadır yazıyorum. Kimse sormadı.'],
      [N, 'Defterin kenarında küçük bir çizim var: sivri burunlu bir ayakkabı. Topuğu özenle karalanmış.']],
      ipucu: 'Bu defter bir gün mahkemeye bile gidebilir. Ya da Saniye Teyze onu kapatıp hiç açmaz.',
      choices: [
        { t: '“Bu sayfanın fotoğrafını çekebilir miyim?”', to: 'b3c', set: 'defter_foto', adim: 'e2_iz.koku' },
        { t: '“Siz yazmaya devam edin. Bir gün lazım olacak.”', to: 'b3c', set: 'defter_devam', adim: 'e2_iz.koku' }] },

    b3c: { set: 'apartman', mood: 'gece', on: ['nevzat'], soru: 'Nevzat Bey’e ne diyeceksin?', lines: [
      [N, 'Saniye Teyze defteri sana çeviriyor. “Çek” diyor. “Ama yüzümü çekme. Ben fotoğrafta hep kötü çıkarım.”', 'defter_foto'],
      [N, 'Saniye Teyze defterini göğsüne bastırıyor. “Yazarım” diyor. “Ben ölene kadar yazarım. Sonrasını sen yazarsın.”', 'defter_devam'],
      [N, 'Aşağıdan baston sesi geliyor; üç vuruş. Nevzat Bey elinde bir torba gübreyle merdiveni çıkıyor, her basamakta bir nefes.'],
      ['nevzat', 'Sardunyalara getirdim. Sen ver, evladım. Ben içeri girmeyeyim. Tolga diyor ki amca, kiracının evine girilmez. Haklı.'],
      [N, 'Torbayı uzatırken burnunu çekiyor. Kokuyu o da alıyor.'],
      ['nevzat', 'Tolga mı gelmiş? Bugün? Bana söylemedi. Posta kutusuna bakmıştır. Her hafta bakar, iyi çocuktur.']],
      ipucu: 'Nevzat Bey yeğenine inanıyor. Bir cümleyle bu inancı çatlatabilirsin, ya da bekleyebilirsin.',
      choices: [
        { t: '“Bugün evime biri girmiş, Nevzat Bey. Koku kapıma kadar geliyor.”', to: 'b3d', set: 'nevzat_soyle', guven: { nevzat: -1 } },
        { t: '“Tolga Bey sık gelir mi buraya?”', to: 'b3d', set: 'nevzat_sor' },
        { t: '“Gübreyi ben veririm. Sabah, kahveyle birlikte.”', to: 'b3d', set: 'nevzat_gubre', guven: { nevzat: +1 } }] },

    b3d: { set: 'apartman', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Nevzat Bey’in bıyığı titriyor. “Ece kızdır” diyor. “Ya da sen unuttun, kapıyı açık bıraktın. Gençsiniz.” Ama gözü yukarı, senin kapına kayıyor.', 'nevzat_soyle'],
      ['nevzat', 'Salı, perşembe. Posta kutusu, faturalar. Anahtarlığımı alır, getirir. Ben merdiveni zor çıkıyorum.', 'nevzat_sor'],
      [N, 'Nevzat Bey gülümsüyor. “Melahat de kahveyle verirdi” diyor ve bastonuyla aşağı iniyor. Üç vuruş, üç vuruş.', 'nevzat_gubre'],
      [N, 'Nevzat Bey gittikten sonra sahanlıktaki sahipsiz saksıya bakıyorsun. Toprak yeni sulanmış; dondurma çubuğunun yanına ikinci bir çubuk saplanmış.'],
      [N, 'Üstünde büyük, yuvarlak, eğri harfler: “Ben de koparmadım.” Buzdolabındaki post-it’le aynı yazı.']],
      next: 'b4' },

    b4: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Odana girince gardırobun kapağı aralık, askılar bir yana itilmiş. Fakülteden kalma gri kapüşonlun yerinde yok.'],
      [N, 'Yerde gümüş bir sakız kâğıdı duruyor. Ne sen sakız çiğnersin ne de Ece.'],
      [N, 'Kapüşonluyu alan biri, sakız kâğıdını düşüren başka biri mi? Yoksa aynı kişi mi?']],
      next: 'g2ara' },

    // Mini oyun (ara): mutfakta yerinden oynayanlar.
    g2ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Mutfağa geçiyorsun. Biri burada da dolaşmış ve dolaşırken bir şeyleri yerinden oynatmış.']],
      ipucu: 'Yabancılar evi kendi evleri gibi düzeltir. Neyin yeri değişmiş, ona bak.',
      oyun: { tur: 'ara', soru: 'Mutfakta yerinden oynayan ne?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'perde', ad: 'Tuğla duvar', t: 'Tuğla duvarın önündeki kavanozlar tezgâhın köşesine toplanmış. Sabah duvarın dibindeydiler. Biri duvarı çıplak göstermek istemiş.' },
          { yer: 'balkon_kapi', ad: 'Davlumbaz', t: 'Davlumbazın çeliğinde yağlı bir parmak izi var. Kremli bir el. Ece’nin elleri hep unlu, seninki kuru.' },
          { yer: 'saksi', ad: 'Saksı', t: 'Saksı bir karış sola çekilmiş, tozda eski yerinin dairesi kalmış. Kadraja girsin diye mi?' },
          { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Ada yerinde. Eski çay halkası da yerinde.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Tencere hâlâ boş, kapağı bile kımıldamamış.' }],
        sonucMetni: { tamam: 'Toplanmış kavanozlar, kremli bir el, kaydırılmış saksı. Bu yabancı odanı değil, evin fotoğrafını istiyor.', eksik: 'Mutfak sana bir şey söylemiyor. Ama bir şeylerin değiştiğini hissediyorsun.' } },
      choices: [
        { t: 'Mutfaktaki izleri buldun.', to: 'b5_r', sonuc: 'tamam', set: 'g2_foto', adim: 'e2_iz.salon' },
        { t: 'Mutfağa göz attın.', to: 'b5_r', set: 'g2_his' }] },

    b5_r: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Biri bu evi fotoğraflamış. Ama kim, ne için?', 'g2_foto'],
      [N, 'Bir şeyler değişmiş ama ne olduğunu çıkaramıyorsun.', 'g2_his']],
      next: 'b5' },

    b5: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Saat dokuz. Ece işe çıkmadan önce mutfakta tost yapıyor, peyniri bıçağın ucuyla ince ince kesiyor. Telefonu tezgâhta titriyor; ekranda “Annem” yazıyor.'],
      ['ece', 'Efendim anne. Evet, nöbetteyim. Hayır, yemek yedim. Hastanedeyim, tabii ki hastanedeyim.'],
      [N, 'Ece telefonu kapatıp sana dönüyor. Gözleri bir an büyüyor, sonra toparlanıyor.'],
      ['ece', 'Çağrı merkezine hastane diyorum. Annem anlamaz. Çağrı merkezi deyince kızıyor, hastane deyince rahat ediyor.'],
      [N, 'Tostu çeviriyor. Ekmeğin kenarı yanmak üzere, Ece fark etmiyor. Tost makinesinde çalışan biri için tuhaf.'],
      [N, 'Telefonun ekranı yeniden açılıyor. Duvar kâğıdında gri kapüşonlu, bisikletli bir çocuk gülüyor. Üstündeki kapüşonlu seninkine çok benziyor.'],
      [N, 'Ekranın üstünde yeni bir mesaj beliriyor, gönderen yalnızca “K.”: “Abla, bugün de yukarıdayım.”'],
      ['ece', 'Kuzenim. Bursa’da. On yedi yaşında. Biraz... dağınık bir çocuk.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Mantıklı.', y: 1, cevap: 'Değil mi? Herkes mutlu.' }, { t: 'Annen bilmiyor mu?', y: -1, cevap: 'Annem çok şey bilmiyor.' }] }],
      next: 'b6' },

    b6: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece’nin yalanı karşısında ne yapacaksın?', lines: [
      [N, 'Tavandan bir sürtünme sesi geliyor. Sanki biri yukarıda bir şeyi yerde sürüklüyor. Ece tavana bakmıyor; bakmamaya çalışıyor.'],
      [N, 'Ece telefonu ters çevirip cebine koyuyor. Tostu tabağa alıyor ama yemiyor; peynir kenarlarından donmaya başlıyor.'],
      [N, 'Kapüşonlu, yabancı yazı, ucuz yoğurt, “yukarıdayım” mesajı. Hepsi Ece’nin telefonunda birleşiyor.']],
      ipucu: 'Ece’nin bir sırrı var. Şimdi üstüne gidersen ya kırılır ya anlatır. Beklersen bir gün kendisi gelir, ya da hiç gelmez.',
      choices: [
        { t: '“O kapüşonlu benim, Ece. Fotoğraftaki çocuk kim? Yukarısı neresi?”', to: 'b6r', set: 'k2_ece_zorla', guven: { ece: -1 },
          buyuk: 'Ece’nin üstüne gittin. Bir yalanı yakaladığını ona belli ettin.' },
        { t: '“Bir gün anlatmak istersen, ben buradayım. Kural 2’ye saygım var.”', to: 'b6r', set: 'k2_ece_birak', guven: { ece: +1 },
          buyuk: 'Ece’ye zaman verdin. Sırrını kendisi anlatana kadar bekleyeceksin.' }] },

    b6r: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece’nin yüzü bembeyaz oluyor. “Kuzenim dedim” diyor. “Kapüşonluyu ödünç aldıysam yenisini alırım.” Kapısını iki kez kilitliyor. Tost tezgâhta soğuyor.', 'k2_ece_zorla'],
      ['ece', 'Ben kimseye bir şey sormam. Sen de sorma. Anlaştık mıydı, anlaştık.', 'k2_ece_zorla'],
      [N, 'Ece sana uzun uzun bakıyor. Sonra tostunun yarısını tabağına koyuyor. “Kural 2’yi ben koydum” diyor. “Ama bugün kapım açık.”', 'k2_ece_birak'],
      [N, 'Kapısını kapatıyor ama kilitlemiyor. Bir buçuk yıldır ilk kez.', 'k2_ece_birak'],
      [N, 'Ona doğru Ece montunu giyiyor. Kapıda durup sana dönüyor.']],
      next: 'b6e' },

    b6e: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece’ye ne söz vereceksin?', lines: [
      ['ece', 'Bir şey rica edeceğim. Ben yokken biri gelip kapımı açmak isterse açma. Ev sahibi bile olsa. Benim odam benim.'],
      ['ece', 'Senin kapüşonlun... bulunur. Söz.', 'k2_ece_birak'],
      [N, 'Ece cevap beklemeden kapıyı çekiyor. Anahtar iki kez dönüyor. Merdivende adımları hızlı, hep hızlı.'],
      [N, 'Gardırobunun boş askısı aklına geliyor. Ece’nin odası kilitli, senin odan açık. Hangisi daha güvenli, artık emin değilsin.']],
      ipucu: 'Ece’nin odası onun sınırı. Bu sınıra ne kadar saygı gösterdiğin, onun sana ne kadar açılacağını belirler.',
      choices: [
        { t: 'Kendine söz ver: Ece’nin kapısına kimse dokunmayacak.', to: 'g2sira', set: 'ece_kapi_soz', guven: { ece: +1 } },
        { t: 'Ece’nin kapısının altına bak. Işık var mı?', to: 'g2sira', set: 'ece_kapi_bak' }] },

    // Mini oyun (sıra): kaybolanlar.
    g2sira: { set: 'ev', mood: 'gece', lines: [
      [N, 'Kapının altından ışık yok ama ince bir kablo çıkıyor; Ece’nin odasından koridora, oradan tavana doğru. Bir uzatma kablosu.', 'ece_kapi_bak'],
      [N, 'Mutfak masasına oturup bir kâğıda yazıyorsun: bu evden ne gitti, ne geldi, hangi sırayla?']],
      ipucu: 'İlk gece başladı. Bugün sürüyor.',
      oyun: { tur: 'sira', soru: 'Bu evde olanları sırayla yaz.', hata: 3, kartlar: [
        'Vişne reçeli kayboldu', 'Kavanoz yıkanıp geri geldi', 'Buzdolabına yabancı yazılı bir not', 'Merdivende tanımadığın bir parfüm', 'Gri kapüşonlu gardıroptan gitti'],
        sonucMetni: { dogru: 'Reçel, kavanoz, not, koku, kapüşonlu. Biri karnını doyuruyor, biri evini geziyor.', yanlis: 'Liste karışıyor. Ama listenin uzadığı kesin.' } },
      choices: [
        { t: 'Listeyi sıraya koydun.', to: 'b6s', sonuc: 'dogru', set: 'g2_liste', adim: 'e2_iz.sira' },
        { t: 'Listeyi yazdın.', to: 'b6s', set: 'g2_liste_yarim' }] },

    b6s: { set: 'apartman', mood: 'gece', on: [], soru: 'Çatı kapısının önünde ne yapacaksın?', lines: [
      [N, 'Listeye bakınca iki ayrı el görüyorsun. Biri aç ve özür diliyor. Öbürü sakız çiğniyor, fotoğraf çekiyor.', 'g2_liste'],
      [N, 'Kâğıdı katlıyorsun. Bir şey eksik ama ne olduğunu bilmiyorsun.', 'g2_liste_yarim'],
      [N, 'Tavandan yine o sürtünme sesi geliyor, bu sefer daha uzun. Sonra bir öksürük; boğuk, sonu gelmeyen bir öksürük.'],
      [N, 'Kapıyı açıp merdivenin son kolunu çıkıyorsun. Işık otuz saniye. Çatı kapısının önünde duruyorsun.'],
      [N, 'Saniye Teyze paslı bir asma kilitten söz etmişti. Kapıdaki kilit paslı değil. Yepyeni, parlak, marketten yeni alınmış gibi.'],
      [N, 'Kapının dibinde bir ekmek kırıntısı. Bir de içeriden, çok alçak sesle çalan bir gitar. Işık sönüyor.']],
      ipucu: 'Bu kapının arkasında biri var. Şimdi kapıyı çalarsan o kişi seni tanır.',
      choices: [
        { t: 'Kapıyı iki kez tıklat.', to: 'b6t', set: 'cati_tik' },
        { t: 'Kilide dokun, kımıldıyor mu bak.', to: 'b6t', set: 'cati_kilit' },
        { t: 'Ses çıkarmadan aşağı in.', to: 'b6t', set: 'cati_in' }] },

    b6t: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Tıklatıyorsun. Gitar susuyor. İçeride bir şey devriliyor, sonra derin bir sessizlik. Kimse açmıyor.', 'cati_tik'],
      [N, 'Kilit sağlam, kapı kımıldamıyor. Ama elini çekince içeriden bir nefes sesi duyuyorsun; biri kapının hemen arkasında duruyor.', 'cati_kilit'],
      [N, 'Parmak uçlarına basarak iniyorsun. Otuz dokuzuncu basamağı atlıyorsun. Arkandan gitar yeniden, daha da alçak sesle çalmaya başlıyor.', 'cati_in'],
      [N, 'Daireye girip kapıyı iki kez kilitliyorsun, sırtını kapıya dayıyorsun. Ece’nin kuzeni Bursa’daydı. Peki yukarıda gitar çalan kim?']],
      next: 'b7_r' },

    b7_r: { set: 'ev', mood: 'gece', on: ['umut'], lines: [
      [N, 'On biri beş geçe Umut kapıda. Elinde termos, kolunun altında dizüstü bilgisayar.', 'umut_cay'],
      [N, 'Gece yarısına doğru duvardan üç tık geliyor. Sonra kapın çalıyor; Umut elinde dizüstü bilgisayarıyla duruyor.', 'umut_mesafe']],
      next: 'b7' },

    b7: { set: 'ev', mood: 'gece', on: ['umut'], lines: [
      ['umut', 'Sana bir şey dinletmem lazım. Kayıt bugün sabah alındı. Salı, saat on biri on iki.'],
      ['umut', 'Mikrofon benim odamda ama aynı priz kutusunu paylaşıyoruz. Duvarın içinden senin salonu da alıyor. Bilmiyordum. Bugün öğrendim.'],
      [N, 'Dosyanın adı “Duvar_1.” Umut sesi açıyor. Önce ayak sesleri, sonra bir erkek sesi: “Perdeler eski, atarız. Kız gece yok, öbürü okulda. Salı ve perşembe ev boş.”'],
      [N, 'Arkada art arda deklanşör sesleri, her birinin arasında bir adım. Biri senin salonunda köşe köşe fotoğraf çekiyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ne?!', y: 0, cevap: 'Dinle. Daha bitmedi.' }, { t: '(nefesini tut)', y: 0 }] }],
      next: 'b8' },

    b8: { set: 'ev', mood: 'gece', on: ['umut'], soru: 'Umut kaydı silsin mi?', lines: [
      [N, 'Kayıt bitiyor. Salon o kadar sessiz ki mutfaktan buzdolabının motoru duyuluyor. Bu sesi bir yerden tanıyor gibisin.'],
      [N, 'Fincan’daki takım elbiseli adam. “Kiracı gider abi” diyen. Nane sakızı kokusu da onundu.'],
      ['umut', 'Bunu tutmam doğru mu bilmiyorum. Kimsenin evini dinlemem. Bu ilk kez oldu.'],
      ['umut', 'İstersen şimdi silerim. İstersen saklarım, salı ve perşembe sabahları da kaydı açık bırakırım. Sen söyle.'],
      [N, 'Kulaklığı boynundan çıkarıp masaya koyuyor. İlk kez onu kulaklıksız görüyorsun.']],
      ipucu: 'Bu kayıt seni koruyabilir. Ama başkasının evini dinlemenin de bir bedeli var.',
      choices: [
        { t: '“Sakla. Ve salıları kaydı açık bırak. Bunu kim yapıyorsa bulacağız.”', to: 'b8b', set: 'k2_kayit_sakla', delil: 'kayit',
          buyuk: 'Umut kayıtları saklayacak. Duvar artık senin tanığın.' },
        { t: '“Sil. Kimsenin evini dinlemeyelim. Bunu başka yoldan çözeriz.”', to: 'b8b', set: 'k2_kayit_sil', guven: { umut: +1 },
          buyuk: 'Umut kaydı sildi. Duvar bir daha senin evini dinlemeyecek.' }] },

    b8b: { set: 'ev', mood: 'gece', on: ['umut'], soru: 'Umut giderken ne yapacaksın?', lines: [
      [N, 'Umut dosyayı “Duvar_1” diye bir belleğe kopyalayıp sana uzatıyor. “Bir kopya sende, bir kopya bende” diyor.', 'k2_kayit_sakla'],
      ['umut', 'Mikrofonu salı ve perşembe sabahları açık bırakacağım. Ama sadece o saatler. Gerisini duymak istemem.', 'k2_kayit_sakla'],
      [N, 'Umut dosyanın üstüne basılı tutuyor. “Silindi” yazısı çıkıyor. Bir şey diyecek gibi oluyor, sonra yalnızca gülümsüyor.', 'k2_kayit_sil'],
      ['umut', 'Sesi unutmam ama. Kim olduğunu duyarsam tanırım.', 'k2_kayit_sil'],
      [N, 'Kapıda duruyor. Kulaklığını yeniden boynuna takıyor, elini kapının koluna koyuyor ama çıkmıyor.'],
      ['umut', 'Bu gece kapını iki kez kilitle. Ben de bir süre uyumam. Duvara bir tık atarsan duyarım.']],
      ipucu: 'Umut kapıda bekliyor. Bazı vedalar bir cümleden uzun sürer.',
      choices: [
        { t: '“Kal biraz. Çay soğumadı daha.”', to: 'b9', set: 'umut_kal', guven: { umut: +1 } },
        { t: '“İyi geceler, Umut. Teşekkür ederim.”', to: 'b9', set: 'umut_git' }] },

    b9: { set: 'ev', mood: 'gece', son: true, on: ['umut?umut_kal'], lines: [
      [N, 'Umut bir saat daha kalıyor. Balkonda, iki balkonun arasındaki bir karışlık boşluğa bakarak çay içiyorsunuz. Pek konuşmuyorsunuz.', 'umut_kal'],
      [N, 'Umut gidiyor. Bir dakika sonra duvardan tek bir tık geliyor. İyi geceler.', 'umut_git'],
      [N, 'Umut gidince telefonun titriyor. Bilmediğin bir numara: “Merhaba, ben Tolga, Nevzat Bey’in yeğeni. Yarın saat onda kombi bakımı için geleceğiz. Evde olun lütfen.”'],
      [N, 'Mesajın altında bir de gülen surat var. Kulağında hâlâ kayıttaki ses: “Salı ve perşembe ev boş.”'],
      [N, 'Ece’ye yazıyorsun: “Yarın onda ev sahibinin yeğeni gelecekmiş. Kombi bakımı.” Cevap bir dakikada geliyor.'],
      [N, 'Ece’den: “Gelmesin.” Sonra: “Yani gelsin. Ama odama girmesin. Lütfen.” Sonra bir mesaj daha, bu sefer saat dörtte: “Uyudun mu?”'],
      [N, 'Uyuyamıyorsun. Tavandan gelen gitar sesi sabaha kadar susmuyor; aynı dört akor, hep aynı yerde tökezliyor.']],
      gelecek: 'Yarın saat onda kapı çalacak. Gelen adam nane sakızı çiğniyor, biberli parfüm sürüyor ve sesi Duvar_1’deki sesin aynısı.' }
  }
};
