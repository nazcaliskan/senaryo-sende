import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 8: "Yüze Söylenmeyen"
// Hastanede Haydar Bey (hipertansif kriz, gözlem). Ekin hastaneye gelir, kapıda durur, uyuyan babasının elini tutar. Bekleme
// salonunda Su: telefonunun arşivinde "Moda 05:02 #sabahrutini" (delil su_firin). Kütüphanede Sarp: babasıyla toplantı. Fısıltı
// Kutusu oyuncuya Ekin ihbarının asıl metnini yollar: "Gerçekten çok kritik, herkes bilmeli." (düğüm delil: dm_dil). Kantinde
// Barış döner. Gece Ekin bir geceliğine 214'e döner. Sabah: dilekçe tamamlanmış; Fısıltı'dan DM: "Yarın gece son gönderim."
//
// Mekânlar: hastane (acil gözlem, koridor, bekleme salonu), okul (kütüphane), kafe (kantin), oda (214).
// Önceki bölümlerden okunan bayraklar: babama_verdi, zarf_geri, zarf_tut, haydar_gordum, haydar_soyleme, ittin, birlikte_yurudu,
//   kacirdin, nurten_tesekkur, nurten_kizgin, nurten_sir, sarp_yanak, sarp_plak, sarp_sonra, ekin_sarp, ekin_ilgaz, ekin_kimse,
//   moda_girdi, moda_foto, moda_gec, su_sarildi, su_bastir, su_zaman, baris_durak, baris_foto, baris_git, foto_incele, ekin_ihbar.
// Bu bölümün bayrakları:
//   ekin_haber / bekle_hastane / nurten_haber      Ekin'e nasıl haber verildi
//   hastane_dogru / hastane_umut / hastane_el      uyanan Haydar Bey'e
//   kapi_it / koridor_otur / baba_uyandir          Ekin kapıda
//   arsiv_gor / su_sor / su_teselli               bekleme salonunda Su (arsiv_gor, su_sor: delil su_firin)
//   sarp_baba_iyi / sarp_final / sarp_ilgaz       kütüphanede Sarp
//   fisilti_cevap / dm_sarp / dm_sakla            asıl ihbar metni (düğüm delil: dm_dil)
//   baris_affet / baris_hesap / baris_notr        kantinde Barış
//   ekin_su_soyle / ekin_su_sakla / ekin_kal      gece 214'te Ekin
//   koy_savun / telefon_kapat / ekin_cevap        Haydar Bey'in telefonunda köy

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g8soguk (yedinci perde, kapıda gri kapüşon); görev o8_perde, yan o8_yan.
//   h0 bölündü (h0b: Ekin'e kim söyleyecek, süreli, varsayılan bekle_hastane). g8ara (ara): ambulanstan koridora saçılan eşyalar -> g8_esya_tam / g8_esya_eksik (h1c'de anılır)
//   h1 iki kez bölündü (h1c: Haydar Bey uyanıyor, h1d: "Ekin nerede?"). g8kanit (kanıt): gazetedeki fotoğrafın üstüne Haydar Bey'e başka bir şey göster -> g8_baba_gordu / g8_baba_bos (h2'de anılır)
//   h5 bölündü (h5c: kantin). g8sohbet (sohbet): gece Ilgaz yazıyor -> g8_ilgaz_yakin / g8_ilgaz_uzak (h5c'de anılır)
//   h2'deki annenin telefonu anlatıcıya alındı. Geri çağrı: g6_su_sir (h3). Gizeme yeni delil eklenmedi.
export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['İlk vapurda Ekin her şeyi anlattı: annesi, fırın, burs, Saniye Hanım.'],
    ['“Babama” zarfını Haydar Bey’e verdin.', 'babama_verdi'],
    ['Zarfı Ekin’e geri verdin. Ne zaman isterse.', 'zarf_geri'],
    ['03:17’de Fısıltı yine yazdı: Ekin’in babası Kadıköy’de bir pansiyonda.'],
    ['Gece 04:31: Haydar Bey düştü. Ambulans.']],
  gorevler: [
    { id: 'o8_perde', ad: 'Yedi numaralı perde', alt: 'Bir baba gözlemde, bir çocuk üç metre ötede. Arada sen varsın.',
      adimlar: [{ id: 'esya', ad: 'Haydar Bey’in eşyalarını topla' }, { id: 'baba', ad: 'Haydar Bey’e başka bir şey göster' }, { id: 'koy', ad: 'Köyün telefonuna bir karar ver' }, { id: 'su', ad: 'Bekleme salonunda Su’ya bir tavır al' }], gerek: 3,
      odul: { set: 'o8_perde', not: 'Bu hafta bir perdenin önünde bekledin ve kimseyi bırakmadın.' } },
    { id: 'o8_yan', ad: 'İki el', yan: true, alt: 'Biri herkes yazıyor, biri herkez. Bir de gece yazan biri var.',
      adimlar: [{ id: 'dm', ad: 'Ekran görüntüsüne bir karar ver' }, { id: 'ilgaz', ad: 'Gece Ilgaz’a cevap ver' }],
      odul: { not: 'Ilgaz’ın tablosunda yeni bir sütun: “Bize yardım edenler.” İlk satırda sen varsın.' } }],
  nodes: {
    g8soguk: { set: 'hastane', mood: 'gece', soguk: true, lines: [
      [N, 'Bir monitör ötüyor. Yedinci perdenin arkasında bir adam, iki eli göğsünün üstünde.'],
      [N, 'Kapının eşiğinde gri bir kapüşon. Üç metre. Bu sefer gerçekten üç metre.'],
      [N, 'Kimse kıpırdamıyor.']],
      next: 'h0' },

    h0: { set: 'hastane', mood: 'gece', bolum: 'Bölüm 8 · Yüze Söylenmeyen', on: [], lines: [
      [N, 'Gece 04:31’de gelen telefonla buradasın: Haydar Bey pansiyonda düşmüş. Haydarpaşa’da acil servis, saat 05:20.'],
      [N, 'Hemşireye adını söylüyorsun. “Gözlemde. Yedi numara. Tansiyon. Şu an stabil. Yakını mısınız?” Bir saniye duraksayıp “Evet” diyorsun. Yalan mı, değil mi, bilmiyorsun.'],
      [N, 'Gözlem odasında yataklar perdelerle ayrılmış. Yedinci perdenin arkasında Haydar Bey yatıyor. Gözleri kapalı, kolunda serum, göğsünde kablolar, bıyığı uykuda bile kırlaşmış ve düzgün.'],
      [N, 'Ceketi yatağın ayak ucunda katlanmış duruyor. Ya ambulans görevlisi ya kendisi katlamış. Kareli çanta yatağın altında.'],
      [N, 'Göğsünün üstünde, iki elinin altında bandı açılmış kahverengi zarf duruyor. Uykuda bile bırakmamış. Hemşire almaya çalışmış olmalı, zarfın köşesi biraz buruşmuş.', 'babama_verdi'],
      [N, 'Elinin altında boş, katlanmış bir simit poşeti var, martılar için. Hemşire onu atmak istemiş olmalı, ama Haydar Bey bırakmamış.', '!babama_verdi'],
      [N, 'Monitördeki rakamlar yüksek, sonra biraz daha az yüksek. İnip çıkan bir çizgi. Sarp’ın kitabındaki çan eğrisi gibi değil, daha sinirli, daha telaşlı.'],
      [N, 'Yatağın yanındaki turuncu plastik sandalyeye oturuyorsun. Öğrenci işlerindeki sandalyelerin aynısı. Bu şehirde her bekleyiş aynı renkte.'],
      [N, 'Haydar Bey’e Ekin’i gördüğünü, saçlarını kestiğini, geleceğini söylemiştin. O da ben beklerim demişti. Sonra 03:17 geldi, sonra düştü.', 'haydar_gordum'],
      [N, 'Haydar Bey’e haber yok ama yakın, hissediyorum demiştin. O da iskelede gri bir şeye bakmıştı. Şimdi gözleri kapalı.', 'haydar_soyleme'],
      [N, 'İskelede Ekin’in sırtına elini koymuştun ve Ekin sen de mi deyip koşmuştu. Bu sabah o koşunun neye çarptığını görüyorsun.', 'ittin'],
      [N, 'İskelede Ekin’le sekiz adım yürümüştünüz ve sekizinci adımda durmuştu. Dokuzuncu adım bu yatağın yanında mı atılacak?', 'birlikte_yurudu'],
      [N, 'Telefonun elinde, ekranda Ekin’in yeni numarası ve ona yazdığın son mesaj: “Saçların güzel olmuş.” İki tik, mavi değil.'],
      [N, 'Yan perdenin arkasında yaşlı bir kadın uyuyor. Refakatçisi, kızı olmalı, sandalyede başı öne düşmüş. Kızın elindeki tespihin taneleri uykuda bile parmaklarının arasından kayıyor.'],
      [N, 'Serumun torbası yarılanmış ve damlalar tek tek düşüyor. Saymaya başlıyorsun ve kırk ikiye kadar sayıyorsun. Bekleme listesindeki kırk iki kişi, Cengiz Bey’in rakamı.'],
      [N, 'Telefonunda başka bir numara daha var: Nurten Abla, Saniye Hanım’ın kız kardeşi. Saniye Hanım’ın evinde Ekin uyuyor olmalı, ya da uyumuyor ve 03:17’yi okumuş olabilir.'],
      [N, 'Dolabın üstündeki hastane poşetinde Haydar Bey’in cüzdanı, saati ve pansiyonun katlanmış kartı var. Arkasında kendi el yazısıyla yan yana iki numara.'],
      [N, 'Saatin camı çizik. Akrep ve yelkovan beşi yirmi beş geçeyi gösteriyor, duvardaki saatle aynı. Bu adamın saati hiç geri kalmamış.'],
      [N, 'Ambulans görevlileri aceleyle çıkmış. Koridorda, sedyenin geçtiği yerde bir şeyler kalmış olabilir.']],
      next: 'g8ara' },

    h0b: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Monitör bir kez farklı ötüyor. Hemşire perdeyi aralayıp bakıyor, bir şey yazıp gidiyor. Haydar Bey’in parmakları zarfın ya da poşetin üstünde kıpırdıyor. Ne yapacaksın?']],
      sure: 10,
      ipucu: 'Ekin’e bu haberi kimin vereceği önemli. Doğrudan sen, biraz sonra sen ya da Ekin’e en yakın olan biri. Her biri Ekin’in buraya nasıl geleceğini değiştirir.',
      choices: [
        { t: 'Ekin’i ara. Şimdi. Açmazsa yaz: “Baban hastanede. Haydarpaşa. İyi. Gel.”', to: 'h1', set: 'ekin_haber', guven: { ekin: +1 } },
        { t: 'Bekle. Haydar Bey uyanınca ne istediğini sor. Sonra.', to: 'h1', set: 'bekle_hastane', varsayilan: true },
        { t: 'Nurten Abla’yı ara: “Saniye Hanım Ekin’i getirebilir mi? Yalnız gelmesin.”', to: 'h1', set: 'nurten_haber', guven: { nurten: +1 } }] },

    // Mini oyun (ara): ambulanstan koridora saçılan eşyalar.
    g8ara: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Koridor boş, parlak, ıslak. Sedyenin tekerlek izleri bir yerden bir yere gidiyor.'],
      [N, 'Haydar Bey’in poşetinde cüzdanı ve saati var. Ama bir babanın cebinde daha fazlası olur.']],
      ipucu: 'Tekerlek izlerini takip et. Islak zeminde kayan şey levhanın dibinde durur, düşen şey şeritlerin üstünde kalır, sıkışan şey panoya takılır.',
      oyun: { tur: 'ara', soru: 'Haydar Bey’in koridorda kalan üç eşyasını bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'islak', ad: 'Islak zemin levhası', t: 'Levhanın dibinde eski, tuşları aşınmış bir telefon. Ekranında bir martı duvar kâğıdı.' },
          { yer: 'serit', ad: 'Yerdeki şeritler', t: 'Sarı şeridin üstünde bir gözlük. Bir camı çatlak ama sağlam.' },
          { yer: 'ilan', ad: 'Duvardaki ilan', t: 'İlanların arasına sıkışmış küçük bir fotoğraf: çocuk Ekin, omzunda kanadı sarılı bir karga.' },
          { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Saat beşi yirmi beş geçiyor. Haydar Bey’in kol saati de aynı saati gösteriyordu.' },
          { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Zeminde yalnızca tekerlek izleri. Bir de senin ayakkabının çamuru.' }],
        sonucMetni: { tamam: 'Telefon, gözlük, fotoğraf. Üçünü Haydar Bey’in komodinine diziyorsun.', eksik: 'Bir şey eksik kaldı. Koridorun ışığı bir an titriyor.' } },
      choices: [
        { t: 'Haydar Bey’in eşyaları toplandı.', to: 'g8ara_iyi', sonuc: 'tamam', set: 'g8_esya_tam', adim: 'o8_perde.esya' },
        { t: 'Bir eşya eksik kaldı.', to: 'g8ara_kotu', set: 'g8_esya_eksik' }] },

    g8ara_iyi: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Fotoğrafı gözlüğün yanına koyuyorsun. Karga gözlüklü gibi duruyor. Profesör, ilk Profesör.'],
      [N, 'Yan perdeden yaşlı kadının kızı bakıyor, bir şey demiyor, başını sallıyor.']],
      next: 'h0b' },

    g8ara_kotu: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Telefonu buluyorsun, gerisi koridorun bir yerinde kalıyor. Temizlikçi sabah bulur belki.'],
      [N, 'Komodine telefonu koyuyorsun. Ekranında bir martı. Haydar Bey’in martıları.']],
      next: 'h0b' },

    h1: { set: 'hastane', mood: 'safak', on: ['haydar'], lines: [
      [N, 'Bir, iki kez çalıyor ve üçüncüde açılıyor. Ses yok, yalnızca nefes. “Baban hastanede. Haydarpaşa. İyi. Stabil. Gel” diyorsun. Nefes duruyor, sonra çok küçük bir ses: “Geliyorum.” Kapanıyor.', 'ekin_haber'],
      [N, 'Telefonu cebine koyup Haydar Bey’in yüzüne bakıyorsun. Bir saat, iki saat. Hemşireler değişiyor, pencereden giren ışık beyazlaşıyor ve Haydar Bey’in göz kapakları kıpırdamaya başlıyor.', 'bekle_hastane'],
      [N, 'Nurten Abla ilk çalışta açıyor, hiçbir şey sormuyor. “Saniye’yi arıyorum. Ekin’i o getirir. On yıldır evden çıkmadı, bugün çıkar.” Kapatıyor. Bir dakika sonra mesaj: “Yemek yedin mi? Kantinden poğaça al. Hastane poğaçası kötüdür.” Kriz anında bile poğaça. Öncelikler.', 'nurten_haber'],
      [N, 'Koridorun sonundaki pencere griye dönüyor.']],
      next: 'h1c' },

    h1c: { set: 'hastane', mood: 'safak', on: ['haydar'], lines: [
      [N, 'Altı buçukta vardiya değişiyor. Bir hemşire “Bütün gece burada mıydın?” diye soruyor, başını sallayınca sana bir battaniye getiriyor.'],
      [N, 'İnce, mavi bir battaniye. Ekin’in fırında, un çuvallarının arasındaki battaniyesi geliyor aklına. Bu şehirde herkes bir yerde bir battaniyeye sarılıyor.'],
      [N, 'Saat yedide Haydar Bey gözlerini açıyor. Önce tavana, sonra monitöre, sonra sana bakıyor. Seni tanıyıp kuru dudaklarıyla gülümsemeye çalışıyor.'],
      [N, 'Gözlüğünü komodinden alıp takıyor. Bir camı çatlak, ama dünyayı tutuyor.', 'g8_esya_tam'],
      [N, 'Eli komodinde gözlüğünü arıyor. Yok. Seni bulanık görüyor ama tanıyor.', 'g8_esya_eksik'],
      ['haydar', 'Sen. İki yüz on dört. Yine sen. Ben bu şehirde hep seni buluyorum.'],
      [N, 'Su istiyor ve plastik bardağı dudaklarına tutuyorsun. Bir yudum, iki. Bardağı kendisi tutmak için elini kaldırıyor, ama elinde serum olduğu için vazgeçiyor.'],
      ['haydar', 'Köyden Mehmet yolladı. Telefonuma. Bir resim. Ekin’in gazetedeki resmi, bir de yazı. Pansiyonun adı bile yazıyordu. Bütün köy okumuş. Mehmet “Bu ne Haydar” dedi. Ben de kalktım. Sonra yerdeydim.'],
      [N, 'Fısıltı Kutusu bir babayı yerden kaldırmadı, yere düşürdü. Altı bin kişinin içinden biri ona yolladı. Herkes herkese yollar.'],
      [N, 'Hemşire tansiyonuna bakıyor, rakamı söylemeden yazıyor. “Kızım, kaç?” “İyi amca, iyi.” Haydar Bey gülüyor: “Bu şehirde herkes bana iyi diyor. Kimse rakam söylemiyor.”'],
      ['haydar', 'Kızmadım. Biliyor musun? Kızmadım. Yazana kızmadım. Ekin’e hiç kızmadım. Kendime kızdım. Bir yıl her pazar “burs yattı” dedi, ben bir kere bile “Sen nasılsın yavrum” demedim. Hep “Annen iyi” dedim. Hep annesini anlattım. Ekin’i sormadım.'],
      [N, 'Elini göğsüne, zarfın üstüne koyuyor. Okumuş. Ne yazdığını söylemiyor, ama eli zarfın üstünde açık bir kapının üstüne konmuş bir el gibi duruyor.', 'babama_verdi'],
      [N, 'Elini göğsüne, boşluğa koyuyor ve bir şey arıyor. Ekin’in bir mektubu varsa, onu henüz bilmiyor.', '!babama_verdi'],
      ['haydar', 'Ama bir şey merak ediyorum. Bunu yazan kim? Bir insan bir başka insanın babasının pansiyonunu neden yazar? Ben köyde yaşarım. Bizim orada dedikodu olur. Ama yüzüne söylenir. Buradaki dedikodunun yüzü yok.'],
      [N, 'Bir an gözlerini kapatıp açıyor. Monitördeki rakamlar bir tık yükseliyor ve hemşire perdenin arkasından bir göz atıyor.'],
      ['haydar', 'Bizim köyde bir söz var. “Yüzüne söylenmeyen laf, sırtına yük olur.” Ben bir hafta sırtımda bir yük taşıdım, kimin koyduğunu bilmeden. Ağırmış. Düştüm.'],
      [N, 'Haydar Bey’in telefonu komodinde, ekranda hâlâ gazetedeki fotoğraf. Cüppeli bir Ekin, gülümseyen.']],
      next: 'g8kanit' },

    h1d: { set: 'hastane', mood: 'safak', on: ['haydar'], lines: [
      ['haydar', 'Ekin nerede? Biliyorsun. Hep biliyordun. Bana bir şey söyle. Ne olursa. Ben artık her şeyi kaldırırım. Düştüm, kalktım. Bir daha düşmem.'],
      [N, 'Eli yatağın kenarında, avucu yukarı bakıyor. Bir şey bekliyor. Ne yapacaksın?']],
      ipucu: 'Bu adam artık her şeyi duymak istiyor. Ama bu sabah duyacakları, Ekin’in kapıdan nasıl gireceğini de değiştirebilir.',
      choices: [
        { t: 'Her şeyi anlat. Fırın, defter, kayıt, Kuzguncuk. Hepsini.', to: 'h2', set: 'hastane_dogru', guven: { ekin: -1 } },
        { t: '“Ekin geliyor. Şu anda yolda. Gerisini Ekin anlatsın.”', to: 'h2', set: 'hastane_umut', guven: { ekin: +1 } },
        { t: 'Hiçbir şey söyleme. Avucuna elini koy. Sık.', to: 'h2', set: 'hastane_el', guven: { ekin: +1 }, toast: 'Haydar Bey gözlerini kapattı ve elini bırakmadı.' }] },

    // Mini oyun (kanıt): gazetedeki fotoğrafın üstüne Haydar Bey'e başka bir şey göster.
    g8kanit: { set: 'hastane', mood: 'safak', on: ['haydar'], lines: [
      [N, 'O fotoğrafı köyde herkes gördü. Haydar Bey’in gözü hâlâ ona kayıyor.'],
      [N, 'Ekin’in nerede olduğunu söylemeden de bir şey gösterebilirsin. İyi olduğunu söyleyen bir şey.']],
      ipucu: 'Haydar Bey bir yer sormuyor, bir işaret arıyor: Ekin’e birinin baktığına, Ekin’in bir şeyi hâlâ sevdiğine dair.',
      oyun: { tur: 'kanit', kim: 'haydar', soru: 'Haydar Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'profesor', ad: 'Profesör’ün fotoğrafı', t: 'Telefonunda, dün sabah çekilmiş. Kaktüs büyümüş, şapkası yamuk.', sonuc: 'dogru', tepki: 'Haydar Bey fotoğrafa uzun uzun bakıyor. “Profesör. Karganın adını vermiş. Hâlâ veriyor demek.”' },
        { id: 'defter', ad: 'Mavi defterin fotoğrafı', t: 'Kırmızı satırlar, her kuruş yazılı. Kenarında: “Benim değil.”', if: 'defter_foto', sonuc: 'dogru', tepki: 'Haydar Bey satırlara bakıyor. “Benim değil yazmış. Harcamamış. Benim kızım bu.”' },
        { id: 'fisilti', ad: 'Fısıltı’nın gönderisi', t: 'Gazete kupürü, 03:17.', sonuc: 'yanlis', tepki: 'Haydar Bey gözlerini kapatıyor. “Onu değil, yavrum. Onu gördüm.”' },
        { id: 'simit', ad: 'Simit poşeti', t: 'Haydar Bey’in boş, katlanmış poşeti.', sonuc: 'komik', tepki: 'Haydar Bey güler gibi oluyor. “Martılar bugün aç kalacak. Benim yerime sen at.”' }] },
      choices: [
        { t: 'Haydar Bey bir işaret gördü.', to: 'g8kanit_iyi', sonuc: 'dogru', set: 'g8_baba_gordu', adim: 'o8_perde.baba' },
        { t: 'Haydar Bey gazeteye döndü.', to: 'g8kanit_kotu', set: 'g8_baba_bos' }] },

    g8kanit_iyi: { set: 'hastane', mood: 'safak', on: ['haydar'], lines: [
      ['haydar', 'Tamam. Şimdi biraz nefes aldım. Monitör de aldı, bak.'],
      [N, 'Monitördeki rakam bir tık düşüyor. Haydar Bey telefonunu ters çevirip komodine bırakıyor.']],
      next: 'h1d' },

    g8kanit_kotu: { set: 'hastane', mood: 'safak', on: ['haydar'], lines: [
      ['haydar', 'Peki yavrum. Bir şey göstermesen de olur.'],
      [N, 'Haydar Bey’in başparmağı telefonun ekranında, gazetedeki fotoğrafın üstünde kalıyor.']],
      next: 'h1d' },

    h2: { set: 'hastane', on: ['ekin', 'haydar'], lines: [
      [N, 'Anlatıyorsun: fırın, battaniye, defterin kırmızı satırları, kırk bir hafta, Saniye Hanım. Haydar Bey hiç sözünü kesmiyor. Kırk bir hafta deyince gözlerini kapatıyor. Bitince: “Doktorum benim.” Annenin polaroide yazdığı cümle. Bilmeden.', 'hastane_dogru'],
      [N, 'Haydar Bey’in yüzü korkuyla umut arası bir şeyle doluyor. “Yolda. Tamam.” Gözünü perdenin aralığına dikiyor. Her geçen hemşirede gözleri parlayıp sönüyor.', 'hastane_umut'],
      [N, 'Elini avucuna koyuyorsun ve Haydar Bey parmaklarını kuvvetle kapatıyor. Bir çiftçinin eli. Bir süre öyle kalıyorsunuz, sonra ilaçların etkisiyle elini bırakmadan uykuya dalıyor.', 'hastane_el'],
      [N, 'Poğaça çantanda ezilmiş. Soğuk ama iyi. Annen arıyor: “Hastanedeymişsin.” Nurten Abla söylemiş. Annelerin kutusu yine çalışıyor.'],
      [N, 'Annenin sesi telefonda: “Ben gelmeyeyim mi? Bir otobüs. On bir saat. Sabaha oradayım. Ne lazım? Çorba mı? Ekin’in babasına çorba götür. Hasta adam çorba ister.”'],
      [N, 'Anneni gelmemesi için ikna ediyorsun ve annen gelmek isteyen birinin sesiyle “Peki” diyor. “Ekin’e selam söyle. Köfteyi hatırlıyor mu acaba?” Hatırlıyor diyorsun. Bilmiyorsun, ama hatırlıyor.'],
      [N, 'Saat dokuzda Haydar Bey ilacın etkisiyle derin derin uyuyor. Doktor uğrayıp bir şey yazıyor: “Gözlem devam. Öğleden sonra servis.”'],
      [N, 'Uyurken eli göğsünün üstünde, az önce gösterdiğin şeyin üstünde.', 'g8_baba_gordu'],
      [N, 'Uyurken bile kaşları çatık. Telefonunda gazetedeki fotoğraf hâlâ açık.', 'g8_baba_bos'],
      [N, 'Gözlem odasının kapısı açılıyor ve eşikte gri kapüşonlu biri duruyor. Kapüşon başında değil, saçları kısa ve düzensiz, sırtında çanta, nefes nefese. Koşmuş.'],
      [N, 'Bir adım geride siyah mantolu, beyaz yazmalı, elinde file taşıyan yaşlı bir kadın. Nurten Abla’nın yüzü, ama daha ince, daha sessiz: kız kardeşi Saniye Hanım.', 'nurten_haber'],
      [N, 'Ekin’in nefesi kesik kesik. Kuzguncuk’tan buraya nasıl geldiğini sonra anlatacak. Bir dolmuş, bir vapur, koşarak çıkılan bir yokuş. Şimdi yalnızca duruyor ve nefes alıyor.'],
      [N, 'Kapının yanındaki dezenfektan şişesinden ellerine iki kez sıkıp uzun, çok uzun ovuşturuyor, elleri bir hamurdan çıkmış gibi temizlenene kadar. Sonra bir kez daha.'],
      [N, 'Ekin kapının eşiğinde, gözleri yedinci perdede. Aralık perdeden babasının battaniyenin altındaki iki ayağını görüyor. Bir çorap delik.'],
      [N, 'Ekin kıpırdamıyor. Üç metre. Bu sefer gerçekten üç metre, kapıdan yatağa.'],
      [N, 'Ekin’i iskelede itmiştin ve o sen de mi demişti. Şimdi sana aynı soruyla bakıyor, ama bu sefer cevabını bekleyen bir soruyla.', 'ittin'],
      [N, 'İskelede sekiz adım yürümüştünüz. Ekin sana bakıyor ve gözlerinde bir rakam var: dokuz, dokuzuncu adım.', 'birlikte_yurudu'],
      [N, 'İskelede Ekin’i kalabalıkla kapatıp kaçırmıştın ve Ekin bunu biliyor. Bu sefer kaçırılmak istemiyor gibi bakıyor, ama kalmayı da bilmiyor.', 'kacirdin'],
      [N, 'Ekin’in elinde kahverengi zarf yok, çünkü zarf artık babasının göğsünde, ellerinin altında. Ekin bunu görüyor ve yüzünde bir şey çökerken bir şey açılıyor.', 'babama_verdi'],
      [N, 'Ekin’in elinde bandı hâlâ yapışık kahverengi zarf var. Onu iki eliyle, pastayı tutan babası gibi tutuyor.', 'zarf_geri'],
      [N, 'Kahverengi zarf hâlâ senin cebinde. Ekin önce cebine, sonra babasının ayaklarına bakıyor.', 'zarf_tut'],
      [N, 'Ekin’in ayakkabısındaki kahverengi bağcık, yatağın altında kareli çantanın yanında duran babasının ayakkabısındaki bağcıkla aynı renk. Bir bağcık bir yerden bir yere geçmiş.'],
      [N, 'Ekin’in elleri titriyor. Kapüşonlunun kollarını avuçlarının içine çekip yumruk yapıyor, ilk gece 03:17’de yatağının kenarında, çıplak ayakları soğuk parkede otururken yaptığı gibi.'],
      ['ekin', 'Uyuyor mu? Uyuyorsa... Uyuyorsa girebilirim. Uyanıksa giremem. Saçma, biliyorum.'],
      [N, 'Fısıltıyla söylüyor. Monitör ötmeye devam ediyor. Yanından geçen bir hemşire “Hasta yakını mısınız?” diye soruyor ve Ekin cevap vermiyor. Ne yapacaksın?']],
      ipucu: 'Ekin üç metrenin başında. Onu içeri itmek, onunla dışarıda oturmak ya da babasını uyandırmak. Bu iki insanın ilk karşılaşmasının nasıl olacağını belirler.',
      choices: [
        { t: 'Ekin’in elinden tut, perdenin aralığına kadar götür, bırak: “Uyuyor. Git.”', to: 'h2b', set: 'kapi_it', guven: { ekin: +1 } },
        { t: 'Koridordaki sandalyeye otur. Yanındaki sandalyeye vur: “Hazır olana kadar.”', to: 'h2b', set: 'koridor_otur', guven: { ekin: +1 } },
        { t: 'Yatağa git, Haydar Bey’in omzuna dokun: “Haydar Bey. Biri geldi.”', to: 'h2b', set: 'baba_uyandir', guven: { ekin: -1 } }] },

    h2b: { set: 'hastane', on: ['ekin'], lines: [
      [N, 'Ekin’in eli elinde, perdeye kadar üç metre yürüyorsunuz. Ekin elini bırakıp içeri giriyor, sandalyeye oturup babasının elini alıyor. Haydar Bey uyuyor, ama parmakları uykuda Ekin’inkileri sıkıyor. Ekin başını yatağın kenarına dayıyor.', 'kapi_it'],
      [N, 'Koridorda bir saat oturuyorsunuz. Ekin hiç konuşmuyor. Sonra bir anda kalkıp içeri giriyor. Sandalye gıcırdıyor. Sonra çok alçak bir ses: “Baba.”', 'koridor_otur'],
      [N, 'Omzuna dokununca Haydar Bey gözlerini yarım açıyor, Ekin’i görüyor. “Yav...” diyebiliyor sadece. İlaç kazanıyor, gözleri kapanıyor. Ekin eşikte donuyor, sonra yavaşça girip yanına oturuyor.', 'baba_uyandir'],
      [N, 'Saniye Hanım termostan iki bardak çay doldurup birini sana uzatıyor ve hiç konuşmuyor. Nurten Abla’nın kız kardeşi, ama Nurten Abla her şeyi söyler, Saniye Hanım hiçbir şey. Yalnızca çay.', 'nurten_haber'],
      [N, 'Bir saat sonra Ekin babasının eski, tuşları aşınmış telefonuyla çıkıyor. Ekran durmadan yanıyor: Mehmet Amca, Hanım, yine Mehmet Amca, bilinmeyen numaralar.'],
      ['ekin', 'Köy. Bütün köy arıyor. Annem iki kere aradı. Açamadım. Mehmet Amca on bir kere. Mehmet Amca babamın kuzeni. Babama o fotoğrafı o yolladı. İyilik olsun diye. “Haberin olsun” diye.'],
      [N, 'Telefon Ekin’in elinin içinde bir kez daha titriyor. Ekin babasının telefonuna, babasının hayatının bütün seslerine bakıyor, sonra telefonu sana uzatıyor.'],
      ['ekin', 'Ben açamam. Annem açarsa ağlar. Mehmet Amca açarsa bağırır. Bütün köy bu telefonun içinde. Sen tut. Ne istersen yap. Ben babamın yanına dönüyorum.'],
      [N, 'Ve perdenin arkasına dönüyor. Sandalyenin gıcırtısı, bir fısıltı ve monitörün ötüşü.'],
      [N, 'Telefon elinde titriyor, ekranda on ikinci kez Mehmet Amca yazıyor. Koridorun sonundaki pencereden Haydarpaşa’nın kuleleri görünüyor, griliğin içinde iki taş parmak.'],
      [N, 'Geçen bir hemşire kibar ama yorgun bir sesle “Telefonu sessize alın lütfen” diyor. Telefon titremeye devam ediyor. Ne yapacaksın?']],
      ipucu: 'Bir köy bu telefonun ucunda. Ona cevap vermek, sessizlik vermek ya da sözü Ekin’e geri vermek. Ekin’in eve döndüğünde neyle karşılaşacağını değiştirir.',
      choices: [
        { t: 'Aç: “Mehmet Bey, ben Ekin’in oda arkadaşıyım. Ekin burada, babasının yanında. Ekin hiçbir şey çalmadı. Herkese söyleyin.”', to: 'h3', set: 'koy_savun', guven: { ekin: +1 }, adim: 'o8_perde.koy' },
        { t: 'Telefonu kapat. Tamamen. Bugün bu odaya köy girmesin.', to: 'h3', set: 'telefon_kapat', adim: 'o8_perde.koy' },
        { t: 'Perdenin arasından telefonu Ekin’e geri uzat: “Annen arıyor. Sadece annen. Aç.”', to: 'h3', set: 'ekin_cevap', guven: { ekin: -1 }, adim: 'o8_perde.koy' }] },

    h3: { set: 'hastane', on: ['ekin', 'su'], lines: [
      [N, 'Açıyorsun. Bir adam bağırmaya başlıyor, sesini duyunca susuyor. Fırını, defteri, geri ödemeyi anlatıyorsun. Uzun bir sessizlik. “Ben bunu bilmiyordum. Kimse bilmiyordu. Köyün grubuna yazayım.” Biraz sonra bildirim: Mehmet Amca Ekin’in gazete fotoğrafını yeniden atmış, altına tek kelime: “Gururumuz.”', 'koy_savun'],
      [N, 'Telefonu kapatıyorsun ve ekran kararıyor. Koridora bir sessizlik iniyor. Köy, İstanbul, Fısıltı, hepsi bir saatliğine bir düğmeyle susuyor. Telefonu Ekin’in çantasına koyuyorsun.', 'telefon_kapat'],
      [N, 'Ekin telefonu alıyor. Ekranda “Hanım.” Annesi. Açıyor ve sadece “Anne” diyebiliyor. Öbür uçta bir kadın ağlıyor. Ekin perdenin arkasına çekiliyor, bir saat çıkmıyor.', 'ekin_cevap'],
      [N, 'Öğlene doğru Haydar Bey’i servise çıkarıyorlar. Ekin elinde babasının ceketiyle sedyenin peşinde. Asansör kapanmadan sana başıyla bir şey diyor, kal mı git mi, belli değil. Kalıyorsun.'],
      [N, 'Öğlen bekleme salonunda sıra sıra turuncu sandalyeler ve sesi kısık bir televizyon var. Bir çocuk yerde oyuncak arabasını sürüyor, bir kadın tespih çekiyor.'],
      [N, 'Kapıdan hızlı, nefes nefese biri giriyor. Saçları dağınık, makyajsız, elinde pembe kılıflı telefonu. Su.'],
      [N, 'Pembe kılıftaki yıldız çıkartmasının köşesi kalkmış. Su farkında olmadan onu kaldırıp bastırıyor, kaldırıp bastırıyor.'],
      [N, 'Yokuşta sana “kahve içmedim, kahve yaptım” yazmıştı. Montunun altından görünen önlük ipi o mesajın devamı.', 'g6_su_sir'],
      [N, 'Su seni görüp duruyor, sonra yanına geliyor ama oturmuyor, önünde ayakta kalıyor. Gözleri kızarmış. Gece hiç uyumamış.'],
      ['su', 'Duydum. Herkes duydu. Ekin’in babası. Düşmüş. Hastaneye kaldırılmış. Fısıltı yüzünden. Herkes konuşuyor.'],
      [N, 'Sesi de elleri de titriyor. Telefonu tutan elinin başparmağı kılıfın kenarında, yıldız çıkartmasının üstünde dolaşıp duruyor.'],
      [N, 'Şafakta Moda Kahve’ye girmiştin ve Su sana sade bir kahve yapıp kimseye, lütfen demişti. Kimseye söylemedin.', 'moda_girdi'],
      [N, 'Şafakta Moda Kahve’nin camından Su’nun fotoğrafını çekmiştin ve Su başını çevirmişti. O sabahtan beri sana farklı bakıyor. Bildiğini biliyor.', 'moda_foto'],
      [N, 'Su’ya gece çimlerde sarılmıştın ve o geceden beri sana bir şey anlatmak istiyor. Şimdi bu salonda o şey boğazında duruyor.', 'su_sarildi'],
      [N, 'Su’yu otobüse kadar yürütmüştün. Esenyurt, kimseye söyleme. Söylemedin ve Su bunu biliyor.', 'su_zaman'],
      [N, 'Bekleme salonunun televizyonunda öğle haberleri var. Bir muhabir bir üniversitenin önünde konuşuyor, altyazıda “Anonim hesaplar gençleri nasıl etkiliyor?” yazıyor. Su ekrana bakıyor, sonra bakmıyor.'],
      [N, 'Tespih çeken kadın sormadan Su’ya bir mendil uzatıyor. Su alıyor ve teşekkür etmeyi unutuyor. Kadın gülümseyip tespihine dönüyor.'],
      [N, 'Su yanındaki sandalyeye düşer gibi oturup telefonunu kucağına koyuyor. Ekranda kendi profili, hikâye arşivi açık. Parmağı yukarı aşağı kayıyor, bir şey arıyor ya da bir şeyden kaçıyor.'],
      [N, 'Ekranda bir an bir hikâye beliriyor: karanlık bir sokak, buğulu bir vitrin camı, camın arkasında simitler ve bulanık, kırmızı bir tabela. Su parmağını hızla kaydırıyor ve hikâye kayboluyor.'],
      [N, 'Su’nun ayakkabısında Moda’nın çamuru, montunun altından önlük ipi sarkıyor. İşten doğruca gelmiş. Bu sefer otobüsle değil, cebindeki son parayla taksiyle.'],
      ['su', 'Ben... Ekin’in babasını görmek istiyorum. Özür dilemek istiyorum. Ama ne için özür dileyeceğimi söyleyemem. Bu çok kritik bir şey. Gerçekten çok...'],
      [N, 'Kelime boğazında kalıyor. Su “kritik” kelimesini ilk kez bitiremiyor. Telefonu kucağında, ekranı açık. Ne yapacaksın?']],
      ipucu: 'Su’nun ekranında bir şey vardı. Bakmak, sormak ya da bırakmak. Su’nun sırrına hangi kapıdan gireceğini belirler.',
      choices: [
        { t: 'Telefona uzan, nazikçe: “Su. Az önceki hikâye. Göster bana.”', to: 'h4', set: 'arsiv_gor', delil: 'su_firin', guven: { su: -1 }, adim: 'o8_perde.su' },
        { t: '“O fırına gidiyordun, değil mi? Her sabah. Ekin seni orada gördü.”', to: 'h4', set: 'su_sor', delil: 'su_firin', adim: 'o8_perde.su' },
        { t: 'Telefonu kucağında bırak. Elini omzuna koy: “Burada otur. Bu kadar.”', to: 'h4', set: 'su_teselli', guven: { su: +1 }, adim: 'o8_perde.su' }] },

    h4: { set: 'okul', on: ['sarp'], lines: [
      [N, 'Elini uzatıyorsun. Su telefonu bir an göğsüne bastırıp sana veriyor. Arşivde geri kaydırıyorsun: karanlık sokak, buğulu cam, “Sabah Fırını” tabelası ve yazı: “Moda 05:02 #sabahrutini.” Ekim ortası. Vitrinde, simitlerin arkasında önlüklü, gri kapüşonlu biri.', 'arsiv_gor'],
      [N, 'Telefonu geri veriyorsun, Su almıyor. “Hiç paylaşmadım. Çektim, sonra kim olduğunu gördüm, arşive attım.” Doğru olabilir. Ama başka bir şey paylaşmış da olabilir.', 'arsiv_gor'],
      [N, 'Su donuyor, sonra yavaşça başını sallıyor. “Her sabah dünden kalan ekmek alıyorum. Teyzem için, ucuz. Bir sabah tezgâhta Ekin’i gördüm. Önlüklü. Ben de önlüklüydüm, kafenin. Baktık birbirimize.” Arşivden hikâyeyi gösteriyor: “Moda 05:02 #sabahrutini,” camın arkasında Ekin. “Bunu çektim. Paylaşmadım.”', 'su_sor'],
      [N, 'Elini omzuna koyuyorsun. Önce gergin, sonra gevşiyor. Yarım saat konuşmadan oturuyorsunuz. Sonra Su “Kantinde görüşürüz” deyip Haydar Bey’in odasına uğramadan gidiyor.', 'su_teselli'],
      [N, 'Akşam kütüphanenin üçüncü katındaki sessiz çalışma salonundasın, yeşil abajurların altında, Su’yla konuştuğun masada. Bu sefer karşında Sarp oturuyor.'],
      [N, 'Önünde sayfaları üç renk kalemle dolmuş istatistik kitabı var, Ekin’in renkleri. Ekin’in kalem kutusundan bir kalem eksik, fark ettin mi? Şu an Sarp’ın elinde.'],
      [N, 'Sarp seni görünce kitabı kapatmıyor, yalnızca kaydırıp sana yer açıyor. Kulaklığının bir tarafı kulağında ama müzik yok. Sessizlik dinliyor.'],
      [N, 'Kadıköy’de sahafın önünde yanağına hızlı bir öpücük bırakıp toplantıya şans demiştin. Sarp şimdi yüzüne bakarken o yanak bir an kızarıyor gibi.', 'sarp_yanak'],
      [N, 'Ona babası için kapağında tren olan bir plak vermiştin. O plak hâlâ Sarp’ın çantasının yanında, poşetin içinde duruyor.', 'sarp_plak'],
      [N, 'Ona toplantıdan sonra aramasını söylemiştin, aramamıştı. Şimdi karşında ve bir şey anlatmak istiyor.', 'sarp_sonra'],
      [N, 'Masanın köşesindeki peçeteye bir tren çizilmiş. Vagonları sayıyorsun, dört tane. Dördüncü vagonun penceresinde gülen küçük bir yüz var.'],
      ['sarp', 'Babamla toplantı. Ofisinde. Masanın arkasında. Ben karşısında. “Fısıltı denen şeyi gördüm” dedi. Ben kalkıp gidecektim. Sonra dedi ki, “Ben de iki kere kaldım. İktisat. Kimse bilmez.”'],
      [N, 'Gülüyor ve görevli yine “Şşşt” diyor. Sarp sesini alçaltıyor ama gülmeyi bırakmıyor. Gözleri yaşlı.'],
      ['sarp', 'Yirmi iki yıldır bana “Bizim ailede kimse kalmaz” dedi. Kalmış. İki kere. Şimdi bana şirkette yer var dedi, final ne olursa olsun. Ama ben finali geçmek istiyorum. Onun için değil. Ekin’in kitabındaki not için.'],
      [N, 'Plağı babasına vermiş. Babası “Nereden buldun?” demiş. “Biri verdi.” “Kim?” “Bir oda arkadaşının oda arkadaşı.” Babası hiçbir şey anlamamış. Plak masada kalmış.', 'sarp_plak'],
      [N, 'Sarp kitabın kenarına Ekin’in kalemiyle yazıyor: “Babam iki kere kalmış.” Yanına bir gülen yüz çiziyor. Kötü bir gülen yüz. Ekin’inkiler çok daha güzeldi.'],
      ['sarp', 'Final üç hafta sonra. Ekin’i gördün mü bugün? Hastanede olduğunu duydum. Babasının. Herkes duydu. Fısıltı bir babayı yere düşürdü. Bunu yazan kim, bilmek istiyorum. Bilmek ve ona bir şey söylemek.'],
      [N, 'Pencereden radyo binasının bodrumu görünüyor, karanlık. Sarp üç gecedir yayın yapmıyor. Kampüsün sesi susmuş, kimse bir şey demiyor.'],
      ['sarp', 'Bir şey diyeyim mi? Radyoya bir mesaj geldi dün. Bir istek. Gece Yarısı Treni. Neden diye sorulmuş, cevap yazılmış: “Makinist uyandı.” İmza yok. Ama üç renk kalem. Mesaj kâğıdı değil, bir fotoğraf; kâğıdın fotoğrafı.'],
      [N, 'Kitabın sayfasındaki çan eğrisinin en ucunda o küçük adam duruyor. Sarp parmağıyla yanına başka bir adam çiziyor. En uçta, yan yana iki adam. Ne yapacaksın?']],
      ipucu: 'Sarp bu akşam babasıyla barıştı, Fısıltı’yla değil. Ona ne verdiğin. Bir umut mu, bir hedef mi, bir başkası mı. Aranızdaki şeyin adını koyar.',
      choices: [
        { t: 'Çizdiği ikinci adamın elini birincinin eline bağla: “Babanla iyi olmana sevindim. Gerçekten.”', to: 'h4b', set: 'sarp_baba_iyi', guven: { sarp: +1 } },
        { t: 'Kitabı aç: “Üç hafta. Her gece. Burada. Yetmiş.”', to: 'h4b', set: 'sarp_final', guven: { sarp: +1 } },
        { t: '“Sarp, Ilgaz’ı tanıyor musun? Bu gece onu da çağıralım. Fısıltı’yı birlikte bulalım.”', to: 'h4b', set: 'sarp_ilgaz', guven: { ilgaz: +1 } }] },

    h4b: { set: 'okul', mood: 'gece', on: ['sarp'], delil: 'dm_dil', lines: [
      [N, 'İki adamın ellerini birleştiriyorsun. Sarp uzun uzun bakıyor. “Bu artık çan eğrisi değil. Bu bir... bilmiyorum ne.” Üstlerine küçük bir güneş çiziyor. Çok kötü bir güneş. Ama güneş.', 'sarp_baba_iyi'],
      [N, 'Kitabı birinci bölümden açıyorsun. “Her gece mi?” “Her gece.” “Üç hafta?” “Üç hafta.” İlk soruyu yüksek sesle okuyor. Görevli “Şşşt” diyor, fısıldayarak devam ediyor.', 'sarp_final'],
      [N, 'Sarp duruyor. “Pencereye çakıl atan çocuk” diyor, biraz acı gülerek. “Tanımıyorum. Ama tanımak istiyorum galiba. Bir şeyi beraber bulmak, birini tanımanın iyi yolu.” Telefonu çıkarıyor: “Numarasını ver.”', 'sarp_ilgaz'],
      [N, 'Saat 23:10’da kütüphane kapanmak üzere. Görevli ışıkları tek tek söndürüyor ve yeşil abajurlar birer birer kararıyor.'],
      [N, 'Telefonun titriyor. Profil fotoğrafı siyah bir hesaptan, doğrudan sana bir mesaj: Fısıltı Kutusu.'],
      [N, 'Sarp’ın telefonu titremiyor, yalnızca seninki. Sarp önce yüzüne, sonra telefonuna bakıp bir şey anlıyor ve yaklaşıyor.'],
      [N, 'Mesajda bir ekran görüntüsü: Fısıltı’ya gelmiş başka bir mesaj. Gönderen “anonim_1903,” profil fotoğrafı yok. Tarih: Ekin’in gittiği gecenin bir önceki akşamı, 22:04.'],
      [N, 'Mesaj şu: “C Blok 214’teki ikinci sınıf öğrenci okumuyor. Kaydı yok, bahardan beri. Ama yurtta kalıyor, burs alıyor. Bu gerçekten çok kritik, herkes bilmeli. Lütfen paylaşın. Kaynak güvenilir.”'],
      [N, 'Gerçekten çok kritik, herkes bilmeli. Herkes, doğru yazılmış, S’yle.'],
      [N, 'Altında Fısıltı’nın sana yazdığı satır: “Bunu ben yazmadım. Gelen buydu, ben sadece paylaştım. Babasına olanlar için özür dilerim. Herkezden özür dilerim. Ama en çok ondan.”'],
      [N, 'Herkez, Z’yle. Aynı ekranda iki ayrı el: biri herkes yazıyor, öbürü herkez. Biri ihbar ediyor, öbürü paylaşıyor.'],
      [N, 'Mesajı bir daha okuyorsun: kaynak güvenilir. Bunu yazan kişi kaynağın ta kendisi. Bir sabah beşte buğulu bir camın önünde önlüğüyle duran kişi.'],
      [N, 'Kantinde kâğıtları serdiğiniz sabah geliyor aklına. On dokuz gönderi, on dokuz herkez. Yönetici her seferinde Z’yle yazar. Bu mesajda S var, demek ki mesajı yazan yönetici değil.', 'herkez_buldu'],
      [N, 'Gerçekten çok kritik. Bu cümleyi tek bir kişiden duydun, oryantasyondan beri her gün. Kütüphanede, çimenlerde ve bugün öğlen hastanede, yarım kalmış hâliyle.'],
      [N, 'Mesaj 22:04’te, Ekin’in gittiği gecenin bir önceki akşamı gönderilmiş. O akşam sen kafede Ilgaz’la havuçlu kek yiyordun, Sarp gelip boş bir bardak bırakmıştı. Peki Su o akşam grupta ne yazmıştı?'],
      [N, 'Grubu açıp o akşama kadar yukarı kaydırıyorsun. 21:58, Su: “Yarın vize, uyuyorum, iyi geceler.” 22:10, Su: “Uyuyamadım.” Arada altı dakika ve o altı dakikada başka bir kutuya gitmiş bir mesaj.'],
      [N, 'Sarp ekranın üstüne eğilmiş okuyor ve yüzü değişiyor. “Kritik” diyor yavaşça, “Bu kelimeyi... Bu kelimeyi biri hep söyler. Biri. Kim?” Cevabı senin yüzünde arıyor.'],
      [N, 'Telefonun ekranında iki kelime yan yana duruyor, herkes ve herkez. Bir hayatı yazanla onu paylaşan arasındaki mesafe tek bir harf kadar.'],
      [N, 'Görevli son abajuru söndürüyor ve karanlıkta yalnızca telefonun ışığı kalıyor. Ne yapacaksın?']],
      ipucu: 'Hesabın arkasındaki kişi bir kapı açtı. Ona cevap vermek, bunu Sarp’la paylaşmak ya da kimseye söylemeden saklamak. O kapının arkasında kimin seni bekleyeceğini belirler.',
      choices: [
        { t: 'Fısıltı Kutusu’na yaz: “Neden bana yolluyorsun? Kim olduğunu biliyorum sanırım.”', to: 'h5', set: 'fisilti_cevap', guven: { baris: +1 }, adim: 'o8_yan.dm' },
        { t: 'Sarp’a bak: “Biliyorum kim. Ama önce emin olmam lazım. Bana yardım et.”', to: 'h5', set: 'dm_sarp', guven: { sarp: +1 }, adim: 'o8_yan.dm' },
        { t: 'Ekran görüntüsünü kaydet. Telefonu cebine koy. Kimseye bir şey söyleme.', to: 'h5', set: 'dm_sakla', adim: 'o8_yan.dm' }] },

    h5: { set: 'kafe', on: ['baris', 'ilgaz', 'su?!su_teselli'], lines: [
      [N, 'Yazıyorsun ve mesaj hemen görülüyor. “Yazıyor” beliriyor, siliniyor, yeniden beliriyor. Sonunda tek bir cevap geliyor: “Biliyorsun. Biliyorum ki biliyorsun. Yarın kantinde ol. Sabah dokuz.”', 'fisilti_cevap'],
      [N, 'Sarp telefonunu cebine koyuyor. “Tamam. Önce emin ol. Ben buradayım” diyor ve karanlıkta elini bir saniyeliğine senin elinin üstüne koyuyor. “Ne yapmak istersen. Birlikte.”', 'dm_sarp'],
      [N, 'Ekran görüntüsünü kaydedip telefonu cebine koyuyorsun. Sarp bir şey sormuyor. Ama çıkarken kapıyı tutuyor ve kolunu bir saniye fazla tutuyor.', 'dm_sakla'],
      [N, 'Gece yarısı. Kütüphanenin önünden yurda yürüyorsun. Telefonun bir daha titriyor, bu sefer tanıdık bir isimle.']],
      next: 'g8sohbet' },

    h5c: { set: 'kafe', on: ['baris', 'ilgaz', 'su?!su_teselli'], lines: [
      [N, 'Ertesi sabah saat dokuzda kantindesin. Semaver, tepsiler, televizyonda sabah haberleri ve grubun masası.'],
      [N, 'Ilgaz oturmuş, önünde biri senin için iki çay var. Köşede gözlerinin altı mor Su oturuyor, önünde dokunulmamış bir poğaça. Dördüncü sandalyede, masanın kenarında sarı bere bekliyor.'],
      [N, 'Gece yazışmıştınız. Ilgaz o yüzden iki çay almış, biri iki şekerli. Seninki.', 'g8_ilgaz_yakin'],
      [N, 'Gece Ilgaz’a kısa yazmıştın. Çayını yine almış ama sormuyor, gözü tencerede.', 'g8_ilgaz_uzak'],
      [N, 'Su kollarını kavuşturmuş, ellerini koltuk altlarına sıkıştırmış. Soğuktan değil, bir şeyi tutmak için. Ilgaz ona bir çay uzatıyor, Su almayınca çayı önüne bırakıyor.'],
      [N, 'Kantinin kapısı açılıyor ve beresiz, sarı kapüşonlu biri giriyor. Saçları kısalmış, yüzü zayıflamış, elinde kapağı bantla sabitlenmiş bir tencere var.'],
      [N, 'Barış masaya yürürken kantindeki bütün başlar dönüyor: “O.” “Kantinde kavga eden.” “Ilgaz’ın oda arkadaşı.” Barış hiçbirini duymuyormuş gibi tencereyi masanın ortasına bırakıyor.'],
      [N, 'Tencerenin bandında önce “Kanka” yazılıp çizilmiş, altına “Ilgaz” yazılıp o da çizilmiş. En altta küçük harflerle: “Herkese.” S’yle. Barış bu sefer doğru yazmış.'],
      ['baris', 'Pilav. Nohutlu. Ilgaz nohudu sevmez, biliyorum. Ama yer. Benim için yer. Hep yer.'],
      [N, 'Sesi kısık ve hiç şaka yok. Bir süre tencereye bakıyor, sonra sarı bereyi sandalyeden alıp elinde tutuyor ama başına geçirmiyor.'],
      [N, 'Durakta, gece yarısı yanına oturup benim otobüsüm de gelmedi demiştin ve Barış o gece bir sonraki otobüsü seninle beklemişti. Şimdi sana bakarken gözlerinde o durağın ışığı var.', 'baris_durak'],
      [N, 'Durakta ağlarken onun fotoğrafını çekmiştin. Barış şimdi sana bakarken o deklanşör sesini yeniden duyuyor gibi gözlerini kaçırıyor.', 'baris_foto'],
      [N, 'Durakta onu görmüş ama yanına gitmemiştin. Barış bunu ya bilmiyor ya biliyor. Gözlerinde hiçbir şey yok, yalnızca yorgunluk.', 'baris_git'],
      [N, 'Su sandalyesinde kıpırdıyor, Barış’a bakıyor. Barış Su’ya bakmıyor. İkisinin arasında gergin bir ip gibi bir şey var ve onu kimse görmüyor, sen görüyorsun.'],
      ['baris', 'Ilgaz. Kutu için. Fotoğrafı ben çektim. Senin yatağının altından. Sarı terlik benimdi. Ben yalan söyledim. Ve sonra her gün yalan söyledim. Bunu söylemek için iki gece bir otobüs durağında oturdum.'],
      [N, 'Kantin susuyor. Ilgaz kıpırdamıyor, Su ellerini ağzına götürüyor. Barış fotoğrafı çektiğini söylüyor ama paylaştığını, Fısıltı’yı söylemiyor. Yarım bir itiraf bu.'],
      [N, 'Ilgaz’ın elleri çay bardağının iki yanında, yüzü dümdüz. En kızgın hâli bu. Barış’ın elinde bere. Su ikisinin arasında bakıyor. Herkes sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Barış bir şeyi itiraf etti ama hepsini değil. Onu affetmek, sıkıştırmak ya da kararı Ilgaz’a bırakmak. Barış’ın bundan sonra neyi söyleyeceğini değiştirir.',
      choices: [
        { t: 'Pilavın kapağını aç, bir kaşık al: “Nohutlu. İyi olmuş. Otur Barış.”', to: 'h5b', set: 'baris_affet', guven: { baris: +1, ilgaz: -1 } },
        { t: '“Fotoğrafı çektin. Peki kim paylaştı Barış? Söyle. Şimdi. Hepimizin önünde.”', to: 'h5b', set: 'baris_hesap', guven: { baris: -1, ilgaz: +1 } },
        { t: 'Ilgaz’a dön: “Bu senin kutun. Karar senin.”', to: 'h5b', set: 'baris_notr', guven: { ilgaz: +1 } }] },

    // Mini oyun (sohbet): gece Ilgaz yazıyor.
    g8sohbet: { set: 'okul', mood: 'gece', lines: [
      [N, 'Ilgaz. Sekiz yıldır gece yarısı yazmaz, mektup yazar. Bu gece yazıyor.']],
      ipucu: 'Ilgaz bütün gün telefonunu elinde tuttu. Ona bir şey anlat, az da olsa.',
      oyun: { tur: 'sohbet', kim: 'ilgaz', soru: 'Ilgaz yazıyor. Cevap ver.', akis: [
        ['ilgaz', 'bütün gün hastanedeydin. nurten abla söyledi'],
        ['ilgaz', 'haydar bey nasıl'],
        { secenek: [
          { t: 'Daha iyi. Ekin geldi. Yanında.', y: 1, cevap: [['ilgaz', 'iyi. çok iyi. sekiz adım değil bu sefer']] },
          { t: 'Gözlemde. Bilmiyorum.', y: 0, cevap: [['ilgaz', 'bilmemek de bir şey. bekle']] },
          { t: 'Yarın anlatırım.', y: -1, cevap: [['ilgaz', 'tamam']] }] },
        ['ilgaz', 'barış yazdı. yarın dokuzda kantine tencereyle geliyormuş'],
        { secenek: [
          { t: 'Gel. Ben de gelirim. Yanında olurum.', y: 1, cevap: [['ilgaz', 'nohutlu yapmasın bari']] },
          { t: 'Sen ne yapacaksın?', y: 0, cevap: [['ilgaz', 'bilmiyorum. dinleyeceğim. sonra bakarız']] },
          { t: 'Gitme bence.', y: -1, cevap: [['ilgaz', 'giderim. kutu benim']] }] },
        ['ilgaz', 'iyi geceler. yangın merdiveni kilitli, deneme']],
      sonucMetni: { iyi: 'Ilgaz bir mektup zarfı emojisi gönderiyor. Gönderilmemiş mektupların gönderilmiş ilki.', orta: 'Ilgaz “iyi geceler” yazıp çıkıyor.', kotu: 'Ilgaz çevrimdışı. Sekiz yıl bekleyen biri bir gece daha bekler.' } },
      choices: [
        { t: 'Ilgaz’la gece yazıştın.', to: 'g8sohbet_iyi', sonuc: 'iyi', set: 'g8_ilgaz_yakin', adim: 'o8_yan.ilgaz' },
        { t: 'Ilgaz’la yazışma kısa kaldı.', to: 'g8sohbet_kotu', set: 'g8_ilgaz_uzak' }] },

    g8sohbet_iyi: { set: 'okul', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. C Blok’un danışmasında ışık yanıyor; Nurten Abla bulmaca çözüyor.'],
      [N, 'Merdivenden çıkarken yangın merdiveninin kapısına bakıyorsun. Kilitli. Ilgaz haklı.']],
      next: 'h5c' },

    g8sohbet_kotu: { set: 'okul', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Bir gün boyunca herkese bir şey söyledin, Ilgaz’a söyleyecek bir şey kalmadı.'],
      [N, 'Danışmanın önünden geçerken Nurten Abla başını kaldırmadan “Yat artık” diyor.']],
      next: 'h5c' },

    h5b: { set: 'kafe', mood: 'gece', on: ['ilgaz', 'sarp'], next: 'h6', lines: [
      [N, 'Kapağı açıyorsun, buhar. Bir kaşık: nohutlu, güzel. Barış oturuyor. Ilgaz bir süre kıpırdamıyor, sonra bir kaşık alıp “Kötü” diyor. Barış ağlarken güler gibi gülüyor. Kimse kimseye bakmıyor. Herkes pilav yiyor.', 'baris_affet'],
      [N, 'Barış sana bakıyor, kantin dinliyor. “Bu gece. Burada değil, herkesin önünde değil. Sana söyleyeceğim. Söz.” Bereyi ve tencereyi bırakıp gidiyor. Ilgaz tencereye bakıp kalıyor.', 'baris_hesap'],
      [N, 'Ilgaz önce sana, sonra Barış’a uzun uzun bakıyor. Kapağı açıp bir kaşık alıyor. “Nohudu sevmem. Yerim ama.” Barış oturuyor. İki arkadaş bir tencerenin iki yanında susarak yiyor. Su’nun gözleri dolu.', 'baris_notr'],
      [N, 'Akşam kantin boşalmış. Yalnızca termoslarıyla sınav haftasına hazırlanan birkaç masa dolu. Semaver kısılmış, kasadaki çocuk telefonunda maç izliyor.'],
      [N, 'Ilgaz laptopunu açmış, yanında yıkanmış pilav tenceresi. Ilgaz yıkamış. Kapıdan lacivert ceketiyle Sarp geliyor.'],
      [N, 'Kütüphanede Sarp’a Ilgaz’ı çağırmayı önermiştin. Sarp numarayı alıp yazmış ve gelmiş. Şimdi ikisi aynı masada.', 'sarp_ilgaz'],
      [N, 'İkisi birbirine yurt kapısındaki o gecedeki gibi bakıyor. Sokak lambası, bir poşet salep, bir ceket. Ama bu sefer ikisi de başını eğmiyor, ikisi de elini uzatıyor.'],
      ['sarp', 'Sarp. Radyo. Elli beş.'],
      ['ilgaz', 'Ilgaz. Bilgisayar. Sekiz yıl.'],
      [N, 'Bir an hiçbiri gülmüyor, sonra ikisi birden gülüyor. Kantinin boşluğunda iki gülüş birbirine çarpıp sönüyor. Kasadaki çocuk maçtan başını kaldırıp bakıyor, belki bu daha iyi bir maç.'],
      [N, 'Ilgaz laptopu Sarp’a çeviriyor. Tablosu: kırk iki gönderi, saatler, kelimeler. Bir sütun herkez, bir sütun düzenlendi. En sonda yeni başlık: “Fotoğrafın açısı.”'],
      ['ilgaz', 'Kulüpteki fotoğrafı inceledim. Kabinin aynasında bir yansıma var. Sarı. Biliyorum ne olduğunu. Bilmek istemiyorum. Ama biliyorum.'],
      [N, 'Sarp ekrana uzun uzun eğiliyor, sonra Ilgaz’a, sonra sana bakıyor. “Oda arkadaşın” diyor Ilgaz’a, alçak sesle. Ilgaz çok yavaş başını sallıyor.'],
      ['sarp', 'Ben de tahmin etmiştim. Durakta ağlarken gördüm onu. Kulüpten sonra. Ben kaldırımdaydım, o duraktaydı. Aynı gece, aynı sokak, iki ayrı köşe. İkimiz de aynı şeyden ağlıyorduk galiba.'],
      [N, 'Masada üç kişi, bir laptop, boş bir tencere ve iki çay var. Kimse Barış demiyor, ama isim masanın ortasında, tencerenin içinde sarı bir bere gibi duruyor.'],
      [N, 'Kasadaki çocuk maçtaki gole bağırıyor, sonra kantinin sessizliğinde utanıp susuyor. Kimse ona bakmıyor. Masadaki üç kişi bir peçeteye bakıyor.'],
      ['ilgaz', 'Yarın gece son gönderiyi atacakmış. Sana da yazdı, değil mi? Bana da yazdı. Sarp’a da. Herkese aynı mesaj. Bizi çağırıyor. Durdurulmak istiyor.'],
      [N, 'Sarp ceketinin cebinden Ekin’in mavi kalemini çıkarıp bir peçeteye bir saat yazıyor, 03:17, ve peçeteyi masanın ortasına koyuyor. Kimse bir şey demiyor. Saat orada duruyor, yarın gece.']] },

    h6: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Gece 214’ün kapısı üç kere, kısa kısa vuruluyor. Ekin hiç kapı çalmazdı. Açıyorsun: elinde sırt çantasıyla Ekin, arkasında Nurten Abla. “Bir gece. Kurala aykırı. Kural benim.” Nurten Abla gidiyor.'],
      [N, 'Ekin odaya girip duruyor ve bakıyor: kendi toplu yatağı, masası, mavi defter, organik kimya kitabı, radyo ve pervazda şapkası yamuk Profesör.'],
      [N, 'Pervaza yürüyüp Profesör’ün toprağına parmağını bastırıyor, nemli. Sana dönüyor ve hiçbir şey demiyor, ama yüzünde iki haftadır görmediğin bir şey var: bir sükûnet.'],
      ['ekin', 'Babamın yanında bütün gün oturdum. Uyandı. Akşam. Beni gördü. Hiçbir şey demedi. Ben de demedim. Elini tuttum. O da tuttu. Bir saat. Sonra “Saçın kısa olmuş” dedi. Ben de “Evet” dedim. Bu kadar.'],
      [N, 'Ekin dolabını açıyor. Anayasa hâlâ kapağın içinde. Parmağını dördüncü maddenin üstünde gezdirip gülümsüyor ve kapağı kapatıyor.'],
      [N, 'Kolunun ucu hâlâ sökük lacivert montu askıdan alıp sırtına geçiriyor ve aynada bir an kendine bakıyor. Kısa saçlar, eski mont. “Ben gibiyim. Biraz” diyor.'],
      [N, 'İki haftadır kimsenin oturmadığı yatağına oturuyor ve yatak gıcırdıyor. Ekin yüzünü buruşturuyor, çünkü bu sesi özlemiş.'],
      [N, 'Cebinden 214 etiketli bir anahtar çıkarıyor. Etiket yeni, yanık değil. “Kayıp anahtarım. Hiç kaybolmamıştı. Ben sakladım. Bir gün dönmek için.”'],
      ['ekin', 'Yarın sabah onu servise alacaklar. Cuma taburcu. Gülay Hoca bana mesaj attı, sen mi verdin numaramı? Dilekçeyi cuma bekliyor. Babamla gideceğim. Bu gece burada uyumak istedim. Bir gece. Kendi yatağımda. Sonra... Sonra bilmiyorum.'],
      [N, 'Gülay Hoca’ya bankta Ekin’in adını, fırını, dersleri söylemiştin ve o kâğıdın kenarına bir harf yazmıştı: E.', 'gulay_ekin'],
      [N, 'Gülay Hoca’ya ocakta dönmek isteyen bir arkadaşın için sormuştun. Gülay Hoca arkadaşının kim olduğunu bulmuş.', 'gulay_sor'],
      [N, 'Ekin Profesör’ü sokak lambasına doğru tutuyor. “Büyümüş. Kaktüsler büyümez sanırdım. Meğer biri bakınca büyüyorlarmış.” Şapkasını düzeltmeden yerine koyuyor.'],
      [N, 'Koridordan bir kapı sesi geliyor, biri lavaboya gidiyor ve Ekin kıpırdamıyor. İki hafta önce bu ses onu kapıya bakmaya zorlardı. Bu gece yalnızca bir yurdun gece seslerini dinliyor.'],
      [N, 'Ekin tavan ışığını söndürüp yalnızca masa lambasını bırakıyor ve elektrikli ısıtıcıyı dolabın arkasından çıkarıyor. İki bardak, seninkine bir şeker. Bir kere sordu, bir daha sormadı.'],
      [N, 'Saat 03:16 ve ikiniz de uyanıksınız. Odada iki kişi var ve ikiniz de öbürünün uyanık olduğunu biliyorsunuz, tıpkı ilk gece gibi.'],
      [N, '03:17’de telefonlar titremiyor, Fısıltı susuyor. Ekin önce telefonuna, sonra sana bakıyor: “Bu gece yok. İlginç.”'],
      ['ekin', 'Biliyor musun, beni yazanın kim olduğunu biliyorum. Tahmin ediyorum. Sana söylemedim. Söylemeyeceğim de. Ama sen de tahmin ediyorsun. Yüzünden okuyorum.'],
      [N, 'Masa lambasının ışığı Ekin’in yüzünün yarısını aydınlatıyor ve Ekin bekliyor. Ne yapacaksın?']],
      ipucu: 'Ekin bir isim söylemeyeceğini söyledi. Ona bir isim söylemek, susmak ya da başka bir şey istemek. Ekin’in o kişiyle karşılaştığında ne yapacağını değiştirir.',
      choices: [
        { t: '“Su. Değil mi? Fırında seni gören Su’ydu.”', to: 'h7', set: 'ekin_su_soyle', guven: { ekin: -1 } },
        { t: '“Söylemeyeceğim. Sen de söyleme. Ama bileceğim.”', to: 'h7', set: 'ekin_su_sakla', guven: { ekin: +1 } },
        { t: '“İsim değil. Bir şey istiyorum. Kal. Bu odaya geri dön. Ocakta. Söz ver.”', to: 'h7', set: 'ekin_kal', guven: { ekin: +1 }, toast: 'Ekin ısıtıcının fişini çekti. Uzun düşündü.' }] },

    h7: { set: 'oda', mood: 'safak', on: [], son: true, lines: [
      [N, 'Ekin uzun uzun bakıp hafifçe başını sallıyor. “O sabah ikimiz de önlüklüydük. Ben fırının, o kafenin. İki saklanan, bir camın iki yanında. Ben günaydın dedim. O kaçtı. Kaçmayı anlarım.” Lambayı kapatıyor.', 'ekin_su_soyle'],
      [N, 'Ekin karanlıkta gülümsüyor. “İyi. Bil. Ama söyleme. Bu en zoru.” Lambayı kapatıyor. “Sen bu odaya yakışıyorsun, biliyor musun? Ben yakışmıyordum belki. Hep bir ayağım kapıda.”', 'ekin_su_sakla'],
      [N, 'Ekin ısıtıcının fişini çekiyor, uzun süre susuyor. “Ocakta. Gülay Hoca evet derse. Vakıf beklerse. Babam... babam bekler.” Lambayı kapatıyor. “Söz vermem. Ama denerim. Bu daha dürüst.”', 'ekin_kal'],
      [N, 'Sabah uyandığında oda gri ve soğuk. Pencereden giren ilk ışık yine Ekin’in yatağına düşüyor.'],
      [N, 'Yatak toplanmış, çarşafın köşeleri askeri bir düzgünlükte, ama bu sefer yastığın üstünde mavi, plastik bir dosya var.'],
      [N, 'Dosyada bir dilekçe. Gece danışmanın yazıcısından basılmış olmalı. “Fen Fakültesi Dekanlığına. Kayıt yenileme ve yeniden başlama talebi.” Bu sefer tam.'],
      [N, 'Son paragraf: “Yıldız Vakfı bursumla ilgili hatamı kabul ediyor, ekteki ödeme planıyla düzeltmek istiyorum. Bugüne kadarki geri ödemelerin dekontları ektedir.” Altında mavi kalemle eğik bir imza.'],
      [N, 'Dosyanın üstünde aynanın kenarındaki notun kardeşi sarı bir yapışkan not duruyor: “Cuma 10:00. Dekanlık. Babamla. Sen de gel. Profesör’ü sula. E.”'],
      [N, 'Profesör’ün toprağı nemli. Ekin gece, sen uyurken sulamış. Saksının dibinde yine bir kâğıt köşesi var mı diye bakıyorsun, yok. Bu sefer söylenecek her şey yastığın üstünde.'],
      [N, 'Ekin’in kapıdaki isim kartının altına tükenmez kalemle çizilmiş soru işaretinin noktasını biri, Ekin olmalı, uzatıp bir ünleme çevirmiş.'],
      [N, 'Mavi defter masada, lastiği takılı. Ekin onu almamış, bırakmış. Üstünde bir not daha var: “Bunu sen tut. Bir gün geri isterim.”'],
      [N, 'Dilekçenin ekinde dekontlar tarihleriyle sıralanmış, her biri birkaç yüz lira. Toplamı borcun yanında çok küçük, ama bir başlangıç. Kırk bir haftanın ilk sayfaları.'],
      [N, 'Bu hafta bir perdenin önünde bekledin. Mavi defterin arasında hastanenin çay fişi duruyor, katlanmış.', 'o8_perde'],
      [N, 'Gece gelen mesajlar. Ilgaz: “Barış odaya döndü. Uyumadı. Üçte mutfağa gitti. Pilav yapmadı. Sadece oturdu.” Sarp: “Kim olduğunu biliyorum galiba. Senin bildiğin değil. Öbürü. Hesabın sahibi.”'],
      [N, 'Gece ikide Su yazmış: “Uyuyamıyorum. Sana bir şey söylemem lazım. Kantinde değil, başka bir yerde. Bana birkaç gün ver.” Ardından: “Bu gerçekten...” Kelime yarım kalmış, öyle gönderilmiş.'],
      [N, 'Ve saat 05:12’de profil fotoğrafı siyah bir hesaptan bir mesaj daha gelmiş.'],
      [N, '“Perşembe gecesi 03:17’de son gönderimi atacağım. Fısıltı Kutusu kapanacak. Son gönderide her şey olacak: herkezin sırrı. Kim ne yazdı, kim ne sakladı. Seninki, Ekin’inki, Sarp’ınki, Ilgaz’ınki. Benimki de. Durdurmak istersen beni bul. 03:17’ye kadar. Sonra her şey herkezin.”']],
      gelecek: 'Perşembe gecesi 03:17. Ekin’in dekanlığından bir gün önce, tesadüf değil. O saate kadar hesabın arkasındaki eli bulabilecek misin?' }
  }
};
