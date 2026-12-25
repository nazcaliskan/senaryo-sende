import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 6: "Kırk Bir Hayalet"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Bakkalın üstündeki depo, kapı kapı kırk bir isim, Paşa, Karacaahmet, itiraz ya da paylaşım, fırının önünde Cevdet'in teklifi, mutfakta Tapu zarfı.
// Büyük kararlar: k6_itiraz_resmi / k6_itiraz_basin (f2), k6_teklif_red / k6_teklif_dusun (f4, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: selcuk_konus, mezar_foto, hakan_yazi / hakan_video, selcuk_koru, zarf_hikaye.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 's6_hayalet', ad: 'Kırk bir hayalet', alt: 'Bakkalın üstüne kayıtlı kırk bir seçmenin peşine düş. İtiraz için üç günün var.',
      adimlar: [{ id: 'selcuk', ad: 'Depoda yaşayanla konuş' }, { id: 'dilekce', ad: 'Kapıları dilekçeye sırayla yaz' }, { id: 'itiraz', ad: 'Hayaletleri ortaya çıkar' },
        { id: 'aysen', ad: 'Ayşen Hanım’ı belgeyle ikna et' }, { id: 'teklif', ad: 'Cevdet’in teklifine cevap ver' }], gerek: 3,
      odul: { guven: { baba: +1 }, not: 'Baban teslim defterine yeni bir sayfa açtı: “Kırk bir.” Altına bir tek isim yazdı: “Selçuk. Yaşıyor.”' } }],
  onceki: [
    ['Murat’ın masasındaki imar taslağının fotoğrafını çektin.', 'k5_plan_foto'],
    ['İmar taslağına dokunmadın; ofisten bir baklavayla çıktın.', 'k5_plan_birak'],
    ['Gece ikide babana Kuzguncuk Yapı’nın planını anlattın.', 'k5_baba_bilsin'],
    ['Babana bostanda olanları anlatmadın.', 'k5_baba_bilmesin'],
    ['Oğuz’la incirin dibinde oturdun. Omzu omzundaydı.', 'gece_yakin'],
    ['Semih saydı: bakkalın üstündeki tek odaya kırk bir seçmen kayıtlı.']],
  nodes: {
    g6soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Bir kapı açılıyor ve kapının arkasında ev yok, bir arsa var. Adresin tam ortasında bir kedi uyuyor.'],
      [N, 'Bir kangal ön patilerini emekli bir postacının omuzlarına koyuyor. Postacı gülüyor, kangalın adını söylüyor.'],
      [N, 'Bir telefonun ekranında dalış maskeli bir adam Bodrum’dan el sallıyor: “Ben Kuzguncuk’ta hiç oy kullanmadım ki!”'],
      [N, 'Bu kapılara gelmeden önce bakkalın arkasındaki demir merdiveni çıkman gerekiyor.']],
      next: 'f0' },

    f0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 6 · Kırk Bir Hayalet', on: ['tahsin', 'semih'], lines: [
      [N, 'Sabah altıda bakkalın arkasındasınız. Paslı bir demir merdiven üst kattaki tek kapıya çıkıyor; penceresi kartonla kapatılmış.'],
      [N, 'Semih’in elinde kırk bir ismin çıktısı, babanın elinde teslim defteri var. Baban isimleri tek tek okuyup defterde buluyor.'],
      ['tahsin', 'Halil Sarıkaya. Bu adres. Rahmetli, 2011. Cenazesine ben de gittim.'],
      ['tahsin', 'Nebahat Sarıkaya. Bu adres. Duisburg’da, otuz yıldır. Her bayram kart atar, ben getirirdim.'],
      ['semih', 'Amca, bunların hepsini ezbere mi biliyorsun?'],
      ['tahsin', 'Ezbere değil. Kapı kapı biliyorum. Ezber unutulur, kapı unutulmaz.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Biliyor Semih.', y: 1, cevap: 'Bu adam bir veritabanı.' }, { t: '(say)', y: 0 }] }],
      next: 'f0b' },

    f0b: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'semih'], lines: [
      [N, 'Merdiven gıcırdıyor ve üst kattaki kapı açılıyor. Kapüşonlu, elinde diş fırçası olan biri esneyerek çıkıyor: Selçuk.'],
      [N, 'Sizi görünce donup kalıyor. Diş fırçası ağzında, bir an kaçacak gibi bakıyor.'],
      [N, 'Merdivenin başında sana bir an daha uzun bakıyor. Bakkalda selam vermiştin, hatırlıyor.', 'selcuk_tanis'],
      ['tahsin', 'Günaydın evlat. Korkma. Postacı Tahsin, seni bebekken bilirim.']],
      ipucu: 'Bu merdivende yaşayan tek kişiyle konuşmak, kırk bir ismi okumaktan çok şey söyleyebilir.',
      choices: [
        { t: '“Selçuk, bir çay içelim mi? Sadece konuşalım.”', to: 'f0c', set: 'selcuk_konus', guven: { baba: +1, cevdet: +1 }, adim: 's6_hayalet.selcuk' },
        { t: '“Kusura bakma, uyandırdık.” Merdivenden in.', to: 'f0d', set: 'selcuk_birak', guven: { oy: +1 } }] },

    f0c: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'semih'], lines: [
      [N, 'Selçuk diş fırçasını cebine koyup merdivene oturuyor. Baban termostan bir bardak çay uzatıyor.'],
      [N, 'Selçuk çayı iki eliyle tutuyor. Yukarıda tek bir oda olduğunu, depoyu beklediğini, geceleri orada uyuduğunu anlatıyor.'],
      [N, '“Amcam Murat Bey’e borçlu” diyor. “Dükkânın tadilatı için. Ben arabasını kullanıyorum, borç bitsin diye.”'],
      [N, 'Semih listeye bakıp başını kaldırıyor. “Abi sen listede yoksun” diyor.'],
      [N, 'Selçuk omuz silkiyor. Kendisinin Üsküdar’a, annesinin evine kayıtlı olduğunu söylüyor. Burada yaşayan tek kişi listede değil.'],
      [N, 'Çayın son yudumunu içip bardağı babana uzatıyor. “Amcama konuştuğumuzu söyleyecek misiniz?” diye soruyor.']],
      ipucu: 'Selçuk’un amcasından korkusu, ona verdiğin sözün değerini belirler.',
      choices: [
        { t: '“Söylemeyiz. Bu çay aramızda.”', to: 'f0e', set: 'selcuk_sir', guven: { cevdet: +1 } },
        { t: '“Saklayacak bir şey yok Selçuk. Sen de saklama.”', to: 'f0e', set: 'selcuk_acik', guven: { oy: +1 } }] },

    f0e: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'semih'], lines: [
      [N, 'Selçuk başını sallıyor ve ilk kez gülümsüyor. Gülünce yüzü Cevdet’in gençliğine benziyor.', 'selcuk_sir'],
      [N, 'Selçuk bir süre yere bakıyor. “Haklısınız” diyor, ama merdivenin başına kadar çıkıp bir daha dönmüyor.', 'selcuk_acik'],
      [N, 'Baban defterine yeni bir satır yazıyor: “Selçuk. Yaşıyor. Listede yok.”']],
      next: 'f1' },

    f0d: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'semih'], lines: [
      [N, 'Merdivenden iniyorsunuz. Selçuk kapıyı yavaşça kapatıyor ama perdenin arkasından sizi izlediğini görüyorsun.'],
      [N, 'Semih kapının yanındaki posta kutusuna bakıyor. Kutunun üstünde tek bir isim yazıyor: Selçuk Karabulut. Amcasının, Cevdet’in soyadı; listedeki Sarıkayalardan değil.'],
      ['semih', 'Bu adam listede yok. Burada yaşayan tek kişi listede yok, hayaletler var.']],
      next: 'f1' },

    f1: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Kapı kapı dolaşmaya başlıyorsunuz. Baban hangi zile basılacağını, hangi kapının arkadan dolaşılarak çalınacağını biliyor.'],
      [N, 'Üçüncü kattaki teyze kapıyı açıp listeye bakıyor. “Oğlum Hakan mı?” diyor. “Hakan on yıldır Bodrum’da. Dalgıç oldu.”'],
      [N, 'Bir sonraki kapıda Kemal Sarıkaya’yı soruyorsunuz. Kapıyı açan genç “Dedem” diyor, “2015’te öldü. Ben Mert.”'],
      ['tahsin', 'Kemal Bey her pazartesi gazete beklerdi. Bir pazartesi gazete geç geldi, iki saat bekledi kapıda.'],
      [N, 'Mert gülümsüyor. “Hâlâ anlatıyoruz o pazartesiyi” diyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'İki saat mi?', y: 1, cevap: 'İki saat. Ben de yanında bekledim.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'f1c' },

    f1c: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Bahçeli bir evin önünde kocaman bir kangal yatıyor. Dişleri görünüyor; Semih iki adım geri çekiliyor, sonra üç adım daha.'],
      ['tahsin', 'Paşa! Otur Paşa.'],
      [N, 'Kangal kalkıyor, babana yürüyor ve ön patilerini babanın omuzlarına koyuyor. Babanın bıyığı ıslanıyor; baban gülüyor.'],
      [N, 'Kapıyı Rüştü Bey açıyor. Listede adını görünce kızarıyor: “Bakkalın üstünde mi kayıtlıyım? Ben elli yıldır bu evdeyim!”'],
      ['semih', 'Amca, sen bu köpeği nereden tanıyorsun?'],
      ['tahsin', 'Postacının en iyi arkadaşı köpektir Semih. Önce düşman, sonra arkadaş.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Ben de sordum.', y: 0, cevap: 'Sen söyle, ben daha ısırılmadım.' }, { t: '(Paşa’yı sev)', y: 1 }] }],
      ipucu: 'Rüştü Bey öfkeli. Öfkesi bir imzaya dönüşebilir.',
      choices: [
        { t: '“Rüştü Bey, bunu bir kâğıda yazar mısınız? İmzanızla.”', to: 'f1d', set: 'rustu_imza', guven: { oy: +1 } },
        { t: '“Siz üzülmeyin Rüştü Bey. Biz hallederiz.”', to: 'f1d', set: 'rustu_teselli', guven: { baba: +1 } }] },

    f1d: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Rüştü Bey içeri girip gözlüğünü takıyor ve büyük harflerle yazıyor: “Ben buradayım. Bakkalın üstünde değilim.” Altına imzasını atıyor.', 'rustu_imza'],
      [N, 'Rüştü Bey babana bir köfte uzatıyor, köfteyi Paşa alıyor. “Halledin” diyor. “Elli yıldır bu evdeyim.”', 'rustu_teselli'],
      [N, 'Listedeki bir adresin yerinde bir arsa var. Ortasında gri bir kedi uyuyor.'],
      ['tahsin', 'Burada Sarıkayalar otururdu. 2009’da yıkıldı. Kedileri kaldı.']],
      next: 'f1f' },

    f1f: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Merdivende üçüncü kattaki teyze telefonunu havaya kaldırmış koşuyor. Görüntülü arama: ekranda dalış maskeli bir adam, arkasında deniz.'],
      [N, 'Hakan maskesini alnına kaldırıyor. Kuzguncuk’ta adına oy kullanıldığını duyunca kahkahayı basıyor.'],
      [N, '“On yıldır Bodrum’dayım. Ben Kuzguncuk’ta hiç oy kullanmadım ki!” diyor. “Silinmek istiyorum. Nasıl silinilir?”'],
      [N, 'Semih telefonunu çoktan kaldırmış, kayıtta. Baban sana bakıyor.']],
      ipucu: 'Bir kurul kâğıda inanır. Bir mahalle videoya.',
      choices: [
        { t: '“Hakan Bey, bunu bir dilekçeyle e-postalar mısınız? İmzalı.”', to: 'g6sira', set: 'hakan_yazi', guven: { baba: +1 } },
        { t: '“Semih, kaydet. Hakan Bey, bir daha söyler misiniz?”', to: 'g6sira', set: 'hakan_video', guven: { oy: +1 } }] },

    g6sira: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      ['tahsin', 'Kurul kâğıt ister, kâğıt da sıra ister. Hangi kapı önce, hangisi sonra. Sen yaz, benim elim titriyor.'],
      ['semih', 'Ben de videoyu aynı sırayla keserim. İki iş birden.']],
      ipucu: 'Bu sabah kapıları hangi sırayla çaldınız?',
      oyun: { tur: 'sira', soru: 'Kapıları babanın dilekçesine sırayla yaz.', hata: 3,
        kartlar: ['Depodaki Selçuk: “Ben listede yokum.”', 'Üçüncü kattaki teyze: “Hakan Bodrum’da.”', 'Mert: “Dedem 2015’te öldü.”', 'Paşa ve Rüştü Bey', 'Adresin yerinde bir arsa ve bir kedi', 'Hakan görüntülü: “Silinmek istiyorum.”'],
        sonucMetni: { dogru: 'Baban dilekçeyi okuyup katlıyor. “Bir dağıtım listesi gibi” diyor.', yanlis: 'Semih kartları düzeltiyor. “Köpek önce, kedi sonra” diyor baban.' } },
      choices: [
        { t: 'Kapıları dilekçeye sırayla yazdın.', to: 'f1b', sonuc: 'dogru', adim: 's6_hayalet.dilekce', set: 'g6_dilekce_sira', guven: { baba: +1 } },
        { t: 'Dilekçede kapılar birbirine girdi.', to: 'f1b', set: 'g6_dilekce_karisik' }] },

    f1b: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Öğlen baban Karacaahmet Mezarlığı’nın kapısında duruyor. Listedeki ölülerden üçü burada yatıyor.'],
      [N, 'Mezar taşlarını bulmak uzun sürmüyor. Halil Sarıkaya, 1938-2011. Kemal Sarıkaya, 1931-2015. Saime Sarıkaya, 1940-2018.'],
      [N, 'Baban Halil Bey’in taşının önünde şapkasını çıkarıyor. Uzun süre bir şey demiyor.'],
      ['tahsin', 'Bunların hepsinin mektubunu ben getirdim. Halil Bey’in emekli maaşı kâğıdını öldüğü hafta getirdim. Kapıyı karısı açtı.'],
      ['tahsin', 'Ölüler oy vermez evlat. Ölülere oy verdirilir.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Baba…', y: 1, cevap: 'Bir şey yok. Hatırladım sadece.' }, { t: '(elini omzuna koy)', y: 1 }] }],
      ipucu: 'Bir mezar taşı da bir belgedir. Ama bir mezar taşı bir belgeden fazlasıdır.',
      choices: [
        { t: 'Üç taşın da fotoğrafını çek. Tarihler okunsun.', to: 'f1e', set: 'mezar_foto', guven: { oy: +1 } },
        { t: 'Fotoğraf çekme. Babanın yanında bir dakika dur.', to: 'f1e', set: 'mezar_dua', guven: { baba: +1 } }] },

    f1e: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Telefonunla üç taşı tek tek çekiyorsun. Baban arkanda bekliyor ve yalnızca bir kez “Halil Bey, kusura bakma” diyor.', 'mezar_foto'],
      [N, 'Babanın yanında duruyorsun. Rüzgâr selvilerin arasından geçiyor. Baban şapkasını takıp “Hadi” diyor.', 'mezar_dua'],
      [N, 'Mezarlıktan çıkarken Deniz yazıyor: “Semih’in hikâyesini gördüm. Bir kapı, bir köpek, bir liste. Ne arıyorsunuz?”'],
      [N, 'Kırk bir ismi yazıyorsun. Deniz hemen cevap veriyor: “Benim üç yüz bin takipçim var. Bir kelimen yeter.”']],
      ipucu: 'Deniz’in üç yüz bin takipçisi bir kapı. Açarsan geri kapanmaz.',
      choices: [
        { t: 'Deniz’e yaz: “Bekle. Önce babamla karar vereceğiz.”', to: 'f1g', set: 'deniz_bekle', guven: { baba: +1 } },
        { t: 'Deniz’e yaz: “Hazır ol. Belki bu akşam.”', to: 'f1g', set: 'deniz_hazir', guven: { deniz: +1 } }] },

    f1g: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Deniz bir kalp gönderiyor, sonra bir saat. “Bekliyorum” yazıyor. “Ama haber benden önce başka yere düşerse kızma.”', 'deniz_bekle'],
      [N, 'Deniz bir taslak gönderiyor: siyah bir ekran, ortasında “41” yazıyor. Altına “Hazırım” yazmış.', 'deniz_hazir'],
      [N, 'Mezarlığın kapısında baban bir simitçiden iki simit alıyor. Birini sana veriyor, öbürünü yarıya bölüp kapının önündeki kedilere atıyor.'],
      ['tahsin', 'Ölülerin de kedisi olur. Halil Bey’in kedisi şu sarı olandı. Hâlâ geliyor demek.']],
      next: 'f1x' },

    f1x: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Kapının yanındaki kulübeden bekçi çıkıyor; elinde bir hortum, ayağında lastik çizme. Babanı görünce hortumu yere bırakıyor.'],
      [N, '“Tahsin Abi! Buraya da mı mektup getirdin?” diyor. Sonra listeye bakıyor, Saime Sarıkaya’nın adında duruyor.'],
      [N, '“Cevdet Bey annesinin taşını her cuma kendi siler” diyor. “Geçen cuma yanında takım elbiseli biri vardı. Taşın başında telefonla konuştular, dua etmediler.”'],
      [N, '“Takım elbiseli su istedi bir de” diye ekliyor. “Ayakkabısına çamur olmuş.”']],
      ipucu: 'Bir mezarlık bekçisi bütün mahallenin cumalarını bilir. Ondan ne istediğin akşam karşına çıkar.',
      choices: [
        { t: '“Bu cuma Cevdet Bey gelirse bana haber verir misin abi?”', to: 'f2', set: 'bekci_haber' },
        { t: 'Saime Hanım’ın taşına git, kovadan bir bardak su dök.', to: 'f2', set: 'bekci_su', guven: { baba: +1 } },
        { t: '“Mezarlıkta da mı siyaset abi?” deyip gül, geç.', to: 'f2', set: 'bekci_gec' }] },

    f2: { set: 'kafe', on: ['semih', 'hayriye', 'tahsin'], soru: 'Kırk bir hayaleti ne yapacaksın?', lines: [
      [N, 'Kahvehanede Semih bilgisayarında bir tablo açmış: kırk bir isim, babanın notları ve yeni bir sütun, soyadlar.'],
      ['semih', 'Bak. Yirmi üçü Sarıkaya. Gerisi akraba, komşu, kiracı. Hepsi aynı adreste.'],
      ['hayriye', 'Sarıkaya Cevdet’in annesinin kızlık soyadı. Duisburg’a gidenler de onun kuzenleri. Ben düğünlerine gittim.'],
      ['hayriye', 'Cevdet’in annesi Saime iyi kadındı. Tespihini hep elinde tutardı. Oğluna bıraktı, oğlu da sallıyor.'],
      [N, 'Baban dilekçeyi masaya koyuyor. Semih telefonunu yanına koyuyor; ekranda hazırladığı video duruyor, başlığı yazılmış: “Kuzguncuk’un Kırk Bir Hayaleti.”'],
      ['tahsin', 'Kurul üç gün bakar. İtiraz süresi bugün bitiyor. Ya kurul ya mahalle.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Emin misiniz teyze?', y: 0, cevap: 'Ben düğünlerinde oynadım evladım.' }, { t: 'Vay be.', y: 1 }] }],
      ipucu: 'Kurul hayaletleri listeden siler. Mahalle hayaletleri herkesin önüne koyar. İkisi aynı şey değil.',
      choices: [
        { t: '“Seçim kuruluna. Şimdi. Resmi itiraz.”', to: 'f3', set: 'k6_itiraz_resmi', guven: { baba: +1 }, delil: 'hayalet', adim: 's6_hayalet.itiraz',
          buyuk: 'Kırk bir hayaleti seçim kuruluna resmi itirazla götürdün.' },
        { t: '“Semih, paylaş. Bütün Kuzguncuk görsün.”', to: 'f3b', set: 'k6_itiraz_basin', guven: { oy: +2 }, adim: 's6_hayalet.itiraz',
          buyuk: 'Kırk bir hayaleti kurula değil, internete verdin.' }] },

    f3: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Saat dörtte seçim kurulundasınız. Numaratör iki yüz on biri gösteriyor; ekranda yüz kırk yazıyor.'],
      [N, 'Ayşen Hanım sizi görünce sıradaki numarayı çağırmadan önce gözlüğünü çıkarıp siliyor.'],
      ['aysen', 'Kırk bir. Hepsi aynı adreste. Siz bunları nereden…'],
      ['tahsin', 'Otuz sekiz yıl postacıydım hanımefendi. Hepsinin mektubunu ben taşıdım.'],
      ['aysen', 'Taşımak başka, ispat başka Tahsin Bey. İtiraz için belge lazım. Elinizde ne var?'],
      [N, 'Ayşen Hanım kırk yedi numarayı unutmamış. “Öncelikli” kâğıdı hâlâ masasının kenarında duruyor.', 'aysen_sabir']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hepsini, evet.', y: 1, cevap: 'Hepsini.' }, { t: '(dilekçeyi uzat)', y: 0 }] }],
      next: 'g6kanit' },

    g6kanit: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Ayşen Hanım gözlüğünü burnunun ucuna indiriyor. Mühür masada, bekliyor.']],
      ipucu: 'Kurul hatırayı mühürlemez. Bir isim, bir adres, bir beyan ister.',
      oyun: { tur: 'kanit', kim: 'aysen', soru: 'Ayşen Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'liste', delil: 'hayalet', sonuc: 'dogru', tepki: 'Kırk bir isim, tek adres. Ayşen Hanım parmağını satırların üstünde gezdiriyor ve ölülerin yanında duruyor.' },
        { id: 'rustu', ad: 'Rüştü Bey’in yazısı', t: '“Ben buradayım. Bakkalın üstünde değilim.” Altında imzası.', if: 'rustu_imza', sonuc: 'dogru', tepki: 'Ayşen Hanım yazıyı okurken gülümsememek için dudağını ısırıyor. “Kendi el yazısı” diyor. “Bu bir beyan.”' },
        { id: 'mezar', ad: 'Üç mezar taşının fotoğrafı', t: 'Halil, Kemal, Saime Sarıkaya. Doğum ve ölüm tarihleri okunuyor.', if: 'mezar_foto', sonuc: 'dogru', tepki: 'Ayşen Hanım fotoğraflara uzun uzun bakıyor. “Nüfustan da teyit ederim” diyor, sesi alçalmış.' },
        { id: 'hakan', ad: 'Hakan’ın e-postası', t: 'Bodrum’dan gelen imzalı dilekçe: “Silinmek istiyorum.”', if: 'hakan_yazi', sonuc: 'dogru', tepki: 'Ayşen Hanım e-postayı yazdırıyor. “Kendi imzası” diyor. “Bu yeter.”' },
        { id: 'defter', ad: 'Babanın teslim defteri', t: 'Kırmızı işaretli on dokuz isim. Otuz sekiz yıllık el yazısı.', sonuc: 'yanlis', tepki: 'Ayşen Hanım defteri saygıyla kapatıyor. “Bu bir hatıra Tahsin Bey. Kurul hatırayı mühürlemez. Ben mühürlemek isterdim ama.”' },
        { id: 'kedi', ad: 'Arsadaki kedinin fotoğrafı', t: 'Adresin yerinde oturan tek canlı.', sonuc: 'komik', tepki: 'Ayşen Hanım fotoğrafa bakıyor. “Bu da mı listede?” Baban: “Adreste oturan tek seçmen.”' }],
        sonucMetni: { dogru: 'Ayşen Hanım belgeyi dosyanın en üstüne koyuyor ve mührü eline alıyor.', yanlis: 'Ayşen Hanım listeye dönüyor. Belge masada zaten.', komik: 'Ayşen Hanım fotoğrafı geri veriyor. “Kediyi kayda alamam” diyor. “Ama unutmam.”' } },
      choices: [
        { t: 'Ayşen Hanım’a belgeyi gösterdin.', to: 'g6kanit_iyi', sonuc: 'dogru', adim: 's6_hayalet.aysen', set: 'g6_aysen_ikna', guven: { oy: +1 } },
        { t: 'Ayşen Hanım belge bekliyor.', to: 'g6kanit_kotu', set: 'g6_aysen_kusku' }] },

    g6kanit_iyi: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      ['aysen', 'Bu yeter. Fazlası da var.'],
      [N, 'Baban ellerini masanın kenarına koyuyor, bir teslim imzasını bekler gibi.']],
      next: 'f3r' },

    g6kanit_kotu: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      ['tahsin', 'Hepsinin mektubunu ben taşıdım. Bu da bir belge değil mi?'],
      [N, 'Ayşen Hanım bir süre babana bakıyor, sonra listeye. Kırk bir isim, tek adres; liste kendisi zaten bir belge.']],
      next: 'f3r' },

    f3r: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Mühür kâğıda iniyor. “İtiraz kayda alındı. Üç gün içinde inceleme.”'],
      [N, 'Baban mührün sesini duyunca gözlerini kapatıyor. Otuz sekiz yıl başkalarının mektubuna mühür bastı; ilk kez kendi kâğıdına basılıyor.'],
      ['aysen', 'Tarafsızım Tahsin Bey. Ama listeyi ben de okudum. Okuduğumu unutmam.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Teşekkürler.', y: 1, cevap: 'Teşekkür etmeyin. İşim.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'f3c' },

    f3c: { set: 'resmi_daire', mood: 'gergin', on: ['aysen', 'tahsin'], lines: [
      [N, 'Koridorda bankta biri oturuyor: lacivert takım, parlak ayakkabı, kulağında kablosuz kulaklık. Telefonda.'],
      [N, 'Seni ve babanı görünce sesini alçaltıyor ama yine de duyuyorsun: “Postacı itiraz etti. Evet, kırk biri birden.”'],
      [N, 'Telefonu kapatıp kalkıyor ve babanın önünde duruyor. Gülümsüyor.'],
      [N, '“Tahsin Bey” diyor. “Bu işler uzar. Yaşınız da ilerlemiş. Kendinizi yormayın.”']],
      ipucu: 'Bir tehdit kibar söylenince de tehdittir.',
      choices: [
        { t: 'Babanın önüne geç: “Babamın yaşını sen mi sayıyorsun?”', to: 'f3y', set: 'lacivert_karsi', guven: { baba: +1 } },
        { t: 'Babanın koluna gir. “Hadi baba.” Arkanı dön.', to: 'f3y', set: 'lacivert_gec', guven: { anne: +1 } }] },

    f3b: { set: 'kuzguncuk', on: ['semih', 'cevdet'], lines: [
      [N, 'Semih videoyu kurguluyor: kapılar, ölüler, Bodrum’daki dalgıç, arsadaki kedi. Bir yerde duruyor.'],
      ['semih', 'Selçuk’un yüzü var bir karede. Merdivende, diş fırçasıyla. Kapatayım mı?']],
      ipucu: 'Bir videoda kimin yüzü kalırsa bütün mahalle onu konuşur.',
      choices: [
        { t: '“Kapat. Selçuk hayalet değil, burada yaşayan tek kişi.”', to: 'f3e', set: 'selcuk_koru', guven: { cevdet: +1 } },
        { t: '“Bırak. Herkes kimin yaşadığını görsün.”', to: 'f3e', set: 'selcuk_ifsa', guven: { oy: +1, cevdet: -1 } }] },

    f3e: { set: 'kuzguncuk', on: ['semih', 'cevdet'], lines: [
      [N, 'Semih paylaşıyor. Bir saatte elli bin, iki saatte iki yüz bin izlenme. Bir haber sitesi videoyu alıp “Kuzguncuk’ta Seçmen Skandalı” diye başlık atıyor.'],
      [N, 'Selçuk’un yüzü bulanık. Yorumlarda kimse onu konuşmuyor; herkes Cevdet’i konuşuyor.', 'selcuk_koru'],
      [N, 'Selçuk’un diş fırçalı karesi bir saatte caps olmuş. Biri altına “Kırk birinci hayalet” yazmış.', 'selcuk_ifsa'],
      ['cevdet', 'Komşular, bu bir iftiradır. Liste devletin listesi. Ben kimseyi kaydetmedim. Hizmet süreklidir.'],
      [N, 'Cevdet’in mesajının altına Hayriye Teyze tek bir kelime yazıyor: “Sarıkaya.”']],
      next: 'f3d' },

    f3d: { set: 'kuzguncuk', on: ['nuran', 'tahsin', 'semih'], lines: [
      [N, 'Akşamüstü bir televizyon aracı dar sokağa giremiyor. Muhabir topuklularıyla merdivenli sokağı basamak basamak çıkıyor.'],
      [N, 'Mikrofonu babana uzatıyor. Baban kameraya değil, muhabirin ayakkabılarına bakıyor.'],
      ['tahsin', 'Kızım, bu sokağa topukluyla çıkılmaz. Otuz sekiz yıl ben bile lastik ayakkabıyla çıktım.'],
      ['nuran', 'Gel kızım, bir gözleme ye. Sonra sor ne soracaksan.'],
      [N, 'Akşam haberlerinde Kuzguncuk’un kırk bir hayaleti üçüncü haber oluyor. Kurula itiraz eden kimse yok; listede hepsi duruyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Baba, kamera!', y: 0, cevap: 'Kamera da topukluyla gelmiş.' }, { t: 'Haha!', y: 1, ifade: 'kahkaha' }] }],
      next: 'f3x' },

    f3y: { set: 'resmi_daire', mood: 'gergin', on: ['tahsin'], lines: [
      [N, 'Baban lacivert takımlıya bir an daha bakıyor. “Benim yaşımı sayan otuz sekiz yılı da saysın” diyor, sakin.', 'lacivert_karsi'],
      [N, 'Merdivenleri inerken baban koluna yaslanıyor. Adam arkanızdan bir şey demiyor.', 'lacivert_gec']],
      next: 'f3x' },

    f3x: { set: 'iskele', on: ['tahsin'], lines: [
      [N, 'Akşamüstü Üsküdar iskelesinde balık ekmek teknesi sallanıyor. Baban iki tane söylüyor, bol soğanlı.'],
      [N, 'Bir bankta oturup yiyorsunuz. Ekmek dağılıyor, babanın bıyığına soğan takılıyor.'],
      ['tahsin', 'Halil Bey’in karısı o hafta kapıyı açınca “Halil yok” dedi. Ben de “Biliyorum” dedim. Zarfı yine de uzattım. Başka ne yapacaktım?'],
      ['tahsin', 'Şimdi Halil Bey her seçimde oy veriyor. Bu ayıp evlat. Postacılık değil, insanlık.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Ayıp, evet.', y: 1, cevap: 'Ayıp.' }, { t: '(sus)', y: 0 }] }],
      next: 'f3z' },

    f3z: { set: 'iskele', on: ['tahsin'], lines: [
      [N, 'Balık ekmeğin son lokmasında telefonun çalıyor. Kahveci Rıza Abi, sesi sert: “Semih yanınızda mı? Yarın deneme sınavı var. Geçen sefer matematikten sıfır almış.”'],
      [N, '“Bu gece kahvehanede ders çalışacak” diyor. “Bir daha video lafı duyarsam telefonunu sobaya atarım.”'],
      [N, 'Arkadan Semih’in sesi geliyor: “Baba, tablo yarım kaldı!”']],
      ipucu: 'Semih bu kampanyanın en çok çalışanı. Bir babanın sözü ile bir çocuğun tablosu arasında kalmışsın.',
      choices: [
        { t: '“Rıza Abi, ben gelip bir saat matematik çalıştırırım.”', to: 'f4', set: 'semih_ders' },
        { t: '“Haklısın abi. Tablo bekler, sınav beklemez.”', to: 'f4', set: 'semih_baba', guven: { baba: +1 } },
        { t: '“Abi bu gece Semih’siz olmaz. Yarın sabah erkenden çalışır.”', to: 'f4', set: 'semih_kurtar' }] },

    f4: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'tahsin'], sure: 9, soru: 'Cevdet’e ne cevap vereceksin?', lines: [
      [N, 'Gece baban ekmek almak için fırına çıkıyor, sen de yanında. Fırının önünde bir gölge bekliyor: Cevdet. Tek başına, tespihsiz.'],
      [N, 'Telefonun titriyor. Mezarlık bekçisi yazmış: “Cevdet Bey az önce geldi. Gece. Taşı sildi, yalnızdı.”', 'bekci_haber'],
      [N, 'Cevdet’in elinde ağzı açık bir pet şişe var. Mezarlıktan geliyor olmalı; Saime Hanım’ın taşı bugün iki kez sulandı.', 'bekci_su'],
      [N, 'Cevdet’in ayakkabılarında taze çamur var. Nereden geldiğini sormuyorsun.', 'bekci_gec'],
      ['cevdet', 'Tahsin. Bir dakika. İki eski komşu olarak.'],
      ['cevdet', 'Çekil Tahsin. Sana ihtiyar heyetinde bir koltuk ayarlarım. Bostanın bir köşesi de senin derneğine kalır, söz.'],
      ['cevdet', 'Defterini sildim, unutmadın değil mi? Bir iyilik de sen yap.', 'k2_borc_sildir'],
      ['cevdet', 'Ben de istemiyorum bunu Tahsin. Ama iş benden çıktı. Bir köşe kurtarabilirim, fazlasını değil.', 'cevdet>=4'],
      [N, 'Baban cevap vermiyor. Sana bakıyor; ekmek koltuğunun altında, hâlâ sıcak.']],
      ipucu: 'Bir köşe bostan mı, bütün bostan mı? Düşünmek de bir cevaptır.',
      choices: [
        { t: 'Babana bak ve başını iki yana salla.', to: 'f4b', set: 'k6_teklif_red', guven: { baba: +1, oy: +1 }, adim: 's6_hayalet.teklif',
          buyuk: 'Cevdet’in ihtiyar heyeti teklifini geri çevirdin.' },
        { t: '“Düşünürüz muhtarım.” Zaman kazan.', to: 'f4b', set: 'k6_teklif_dusun', guven: { oy: -1, cevdet: +1 }, varsayilan: true, adim: 's6_hayalet.teklif',
          buyuk: 'Cevdet’e “Düşünürüz” dedin; kapıyı aralık bıraktın.' }] },

    f4b: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'tahsin'], lines: [
      ['tahsin', 'Benim derneğim yok Cevdet. Benim bir mahallem var. Köşesini değil, hepsini istiyorum.', 'k6_teklif_red'],
      [N, 'Cevdet başını sallayıp karanlığa yürüyor. Yürürken elini cebine atıyor; tespihi orada değil.', 'k6_teklif_red'],
      [N, 'Cevdet gülümsüyor. “Düşünün” diyor. “Ama çok düşünmeyin, sandık bekler, müteahhit beklemez.” Baban sana dönüp uzun uzun bakıyor.', 'k6_teklif_dusun'],
      [N, 'Fırının camında Hamdi hamuru bırakmış, izliyor. Cevdet gidince kapıyı aralıyor.'],
      [N, 'Hamdi sesini alçaltıyor. “Cevdet bu sabah buraya bir lacivert takımlıyla geldi. Adam ekmek almadı, kartvizit bıraktı.”']],
      next: 'f4d' },

    f4d: { set: 'sokak', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Yokuşun dibinde sokak lambası bozuk. Bir gölge peşinizden geliyor. Baban duruyor, gölge de duruyor.'],
      [N, 'Baban koltuğunun altındaki ekmekten bir uç koparıp karanlığa uzatıyor. Gölge yaklaşıyor: Selçuk.'],
      [N, 'Selçuk ekmeği alıyor. “Amcam yalnız değil” diye fısıldıyor. “Cumartesi vapurdaki mitinge Murat Bey de gelecek. Ben getireceğim.”', 'selcuk_konus'],
      [N, 'Selçuk ekmeği almadan geri dönüyor. Bir şey diyecekti, vazgeçti.', 'selcuk_birak'],
      ['tahsin', 'O çocuk bebekken bu yokuşta düştü, dizini açtı. Ben taşıdım eve. Şimdi peşimizde.']],
      ipucu: 'Karanlıkta peşinden gelen biri bir gün yanında yürüyebilir.',
      choices: [
        { t: 'Karanlığa seslen: “Selçuk, gel, bizimle yürü.”', to: 'f4e', set: 'selcuk_yuru', guven: { cevdet: +1, baba: +1 } },
        { t: 'Babanın koluna gir. “Yürü baba, eve.”', to: 'f4c', set: 'selcuk_yalniz' }] },

    f4e: { set: 'sokak', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Selçuk karanlıktan çıkıp yanınızda yürümeye başlıyor. Bir süre kimse konuşmuyor; üç kişinin ayak sesi yokuşa yayılıyor.'],
      [N, 'Kahvehanenin önünde Selçuk duruyor. “Ben buradan dönerim” diyor. “Amcam bekler.” Baban ona ekmeğin yarısını veriyor.']],
      next: 'f4c' },

    f4c: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Eve dönmeden kahvehaneye uğruyorsunuz. Kepenk yarıda; içeride Semih ve Hayriye Teyze tavla oynuyor.'],
      [N, 'Hayriye Teyze kazanıyor. Semih telefonuna bakmaktan zar atmayı unutuyor.'],
      ['semih', 'Tabloya hayalet sütunu ekledim. Kırk bir oy düşerse fark kapanıyor. Düşmezse yine Cevdet.'],
      ['hayriye', 'Düşer. Ayşen Hanım’ı tanırım, yeğenimin sınıf arkadaşı. Düşmezse ben düşürürüm.', 'k6_itiraz_resmi'],
      ['hayriye', 'Haberlerde gördüm. Ama listeden kimse silmedi. Haber silmez evladım, kurul siler.', 'k6_itiraz_basin']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Düşecek.', y: 1, cevap: 'İnşallah.' }, { t: '(zarı at)', y: 0 }] }],
      ipucu: 'Bir masada rakamlar, öbüründe tavla. İkisi de sana bir şey söyleyecek.',
      choices: [
        { t: 'Semih’in yanına otur, tabloya bak.', to: 'f4f', set: 'excel_semih', guven: { oy: +1 } },
        { t: 'Hayriye Teyze’nin karşısına geç: “Bir el?”', to: 'f4f', set: 'tavla_hayriye', guven: { anne: +1 } }] },

    f4f: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Semih’in bilgisayarının yanında açık bir matematik kitabı duruyor. Bir saattir denklem çözüyorsunuz; Rıza Abi ocağın başından “Bir sayfa daha!” diye bağırıyor.', 'semih_ders'],
      [N, 'Semih tablosunun yanındaki test kitabına bakıp iç çekiyor. “Babam haklı” diyor. “Ama bunu ona söyleme.”', 'semih_baba'],
      [N, 'Rıza Abi ocağın başından Semih’e bakıyor, sonra sana. “Sabah altıda kitabın başında” diyor. Semih başparmağını kaldırıyor; sesi çıkmıyor.', 'semih_kurtar'],
      [N, 'Semih tabloya bir satır daha ekliyor: kararsızlar. Sayı iki yüz on. “Bunlar kapı ister” diyor. “Video değil.”', 'excel_semih'],
      [N, 'Hayriye Teyze zarları sallarken konuşuyor. “Ayşen’in annesi de seçimde hep beni arardı” diyor. “Kime vereyim diye. Ben de hep söylerdim.”', 'tavla_hayriye'],
      ['hayriye', 'Kızımın kızı Ankara’dan oy vermeye gelecek. Sırf benim için. Sen de babanın kapısını unutma.']],
      next: 'f5' },

    f5: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'tahsin'], lines: [
      [N, 'Mutfakta annen o zarfı ışığa tutuyor: Üsküdar Tapu Müdürlüğü. Köşesinde babanın kırmızı notu.'],
      ['nuran', 'Tahsin, aç şunu. Üç yıldır bu zarf bu evde. Ne var içinde, bilelim.'],
      ['tahsin', 'Postacı zarf açmaz Nuran. Teslim eder ya da etmez.'],
      ['tahsin', 'Üç yıl önce Cevdet bunu bana elden verdi, postaya ver diye. Gönderen muhtarlık. Gideceği yer Tapu. Ben göndermedim.', 'k5_baba_bilsin'],
      ['tahsin', 'Kapıda telefonda konuşuyordu: “Kaşeyi bastım, bostan sizin.” Otuz sekiz yılın tek teslim etmediğim zarfı bu.', 'k5_baba_bilsin'],
      ['tahsin', 'Teslim edilmedi. O kadar. Sorma.', 'k5_baba_bilmesin'],
      [N, 'Annen zarfı masaya bırakıyor. Zarf babanın tabağıyla senin tabağın arasında duruyor.']],
      ipucu: 'Bir zarfı kimin cebinde taşıdığı, onu kimin teslim edeceğini belirler.',
      choices: [
        { t: 'Zarfı al: “Bende dursun baba. Sen yorulma.”', to: 'f5b', set: 'zarf_sende', guven: { anne: +1 } },
        { t: 'Zarfı babanın önüne it: “Senin zarfın. Sen bilirsin.”', to: 'f5b', set: 'zarf_babada', guven: { baba: +1 } }] },

    f5b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'tahsin'], son: true, lines: [
      [N, 'Zarfı gömleğinin iç cebine koyuyorsun. Kâğıt göğsünde ağır duruyor; içinde ne olduğunu bilmediğin hâlde.', 'zarf_sende'],
      [N, 'Baban zarfı alıp teslim defterinin arasına koyuyor ve defterin lastiğini iki kez dolaştırıyor.', 'zarf_babada'],
      ['nuran', 'Ben bu evde otuz sekiz yıl bir postacıyla yaşadım. Bir zarfın bu kadar ağır olduğunu bilmiyordum.'],
      ['tahsin', 'Ağır değil Nuran. Üç yıl taşıyınca ağırlaşıyor, o kadar. Bir gün de hafifler.'],
      [N, 'Baban kalkıp pencereyi açıyor. Aşağıda, bakkalın üst katında bir ışık yanıp sönüyor.']],
      gelecek: 'Vapurda miting: Deniz’in kiraladığı bir şehir hatları vapuru, güvertede baklavayla dolaşan bir müteahhit ve Deniz’in iskelede fısıldadığı bir teklif.' }
  }
};
