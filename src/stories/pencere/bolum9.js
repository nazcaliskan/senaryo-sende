import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 9: "Erguvanlar Açarken" (mart, nisan)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman/safak, kafe/kafe (Telve), sokak/sokak, iskele/safak (Moda iskelesi, Bayram’ın bankı), apartman/apartman,
//   apartman/gece, sokak/gergin.
// KARAKTERLER: aras, deniz, ege, defne, bayram, nermin, muammer, anne, husnu.
// Büyük kararlar: k9_defne_ikna / k9_kumbara / k9_ege_halletsin (j3: şirketin dört oyu), k9_bayram_anlatsin / k9_bayram_sir (j4: seyir defteri).
// Okunan önceki bayraklar: k8_davet_*, k8_defter_ac, k8_defter_nermin, k8_defter_geri, viyana_*, k7_deniz_*, k4_itiraz, delil_defne_listesi.
// Mini oyunlar: g9kanit (Defne’ye binayı göster), g9sira (fırtına gecesi, defterden).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] }
};

export const bolum9 = {
  start: 'j0',
  gorevler: [
    { id: 'p9_erguvan', ad: 'Hıdrellez’den önce', alt: 'Son toplantı 5 Mayıs. Dörde dört. Bir oy ve bir gerçek eksik.',
      adimlar: [{ id: 'defne', ad: 'Defne’ye binayı göster' }, { id: 'defter', ad: 'Fırtına gecesini defterden oku' }, { id: 'yuzuk', ad: 'Muammer Bey’in yüzüğünü gör' }], gerek: 2,
      odul: { guven: { nermin: +1 }, not: 'Nermin Hanım sana biraz daha güveniyor.' } }],
  onceki: [
    ['On dört şubatta Aras’ın konserine gittin.', 'k8_davet_aras'],
    ['On dört şubatta Deniz’le çatıdaydın.', 'k8_davet_deniz'],
    ['On dört şubatta Ege’nin makarnasına gittin.', 'k8_davet_ege'],
    ['On dört şubatta Hüsnü Efendi’nin çayına gittin.', 'k8_davet_yok'],
    ['Bilirkişi raporu: bina riskli. Son toplantı 5 Mayıs, Hıdrellez. Dörde dört.']],
  nodes: {
    j0: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Moda iskelesinde bir bank. Tahtasına yıllar önce bir çakıyla iki harf kazınmış: B ve N.'],
      [N, 'Yaşlı bir kaptan bankta oturuyor; kucağında tuzlu suyla kararmış bir defter.'],
      [N, '“Yedi kırk” diyor. “Belediye. Yapıldı.”'],
      [N, 'İki ay önce bu adamın kalbi üç dakika durmuştu.']],
      next: 'j1' },

    j1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 9 · Erguvanlar Açarken', on: ['aras'], lines: [
      [N, 'Mart başı. Bayram Bey üç dakikalık bir kalp durmasından döndü; haftalardır neredeyse hiç konuşmuyor. Yokuşun başındaki erguvanlar tomurcuklanıyor.'],
      [N, 'Hüsnü Efendi her sabah hastaneye gidip kaptanın yanında bir saat oturuyor. Dönüşte simit alıyor; biri Saadet Hanım’ın.'],
      [N, 'Sabah ipte bir not: “Viyana sözleşmesi bugün. Karar senin değil, benim. Ama lambana bakacağım. Bir kere yanarsa imzalarım. Üç kere yanarsa yırtarım. Karşıdan.”'],
      [N, 'On dört şubat gecesi lambanı üç kere yakıp perdeni çekmiştin. Aras o günden beri her gece perdeye bakıyor.', 'p8_lamba'],
      [N, 'Lamba elinin altında. Aras’ın penceresinde perde açık; o da elinde bir kalemle bekliyor.']],
      ipucu: 'Aras kararı sana bıraktı ama bırakmadı. Lambayı yakmamak da bir cevap.',
      choices: [
        { t: 'Lambayı bir kere yak.', to: 'j1b', set: 'aras_imza' },
        { t: 'Lambayı üç kere yak.', to: 'j1b', set: 'aras_yirt', guven: { aras: +1 } },
        { t: 'Lambaya dokunma. Kararı ona bırak.', to: 'j1b', set: 'aras_kendi', guven: { aras: +1 } }] },

    j1b: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Karşıda Aras kalemi kaldırıyor, imzalıyor. Sonra elini cama koyuyor. 10 Mayıs. Viyana.', 'aras_imza'],
      [N, 'Karşıda Aras sözleşmeyi ikiye yırtıyor ve parçaları pencereden sokağa atmıyor; katlayıp cebine koyuyor.', 'aras_yirt'],
      [N, 'Karşıda Aras uzun süre bekliyor. Lamba yanmıyor. Sonra gülümsüyor, kalemi bırakıp piyanonun başına oturuyor. Kararını kendi verecek.', 'aras_kendi'],
      [N, 'Telve’de Deniz’in önünde bir sözleşme var. Kerem’in Karaköy dükkânı için; haziranda taşınma.'],
      ['deniz', 'Kerem diyor ki: “Ya ortak ol ya kiracı.” Telve yıkılırsa nereye gideceğim? Ya yıkılmazsa?'],
      [N, 'Deniz’in elinde kalem, kapağı dişlerinin arasında. Sözleşmenin her sayfasının köşesini bir kere katlayıp açıyor.'],
      ['deniz', 'Bu sefer sana sormayacağım. Ama burada dur, imzalarken.']],
      ipucu: 'Deniz kendi kararını verecek. Yanında durmak bile bir şey söyler.',
      choices: [
        { t: 'Yanında dur, bir şey söyleme.', to: 'j2', set: 'deniz_ortak', guven: { deniz: +1 } },
        { t: '“İmzala. Ne olursa olsun bir kapın olsun.”', to: 'j2', set: 'deniz_imza' },
        { t: '“Yırt. Telve kalacak.”', to: 'j2', set: 'deniz_yirt', guven: { deniz: +1 } }] },

    j2: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Deniz sözleşmenin üstüne kendi el yazısıyla bir satır ekliyor: “Kiracı Kavruk, ortak Telve.” Sonra imzalıyor.', 'deniz_ortak'],
      [N, 'Deniz imzalıyor. Kalemi bırakırken eli titremiyor; ama tahtaya o gün hiçbir şey yazmıyor.', 'deniz_imza'],
      [N, 'Deniz sözleşmeyi yırtmıyor; çerçeveletmek için Hüsnü Efendi’ye veriyor. “Bir kere biri bana kalırsın dedi” diyor.', 'deniz_yirt'],
      [N, 'Kapının zili çalıyor. Ege içeri giriyor; elinde mavi mühürlü bir dosya.'],
      ['ege', 'Belediye güçlendirme projemi uygulanabilir buldu. Mavi mühür. Bina yıkılmak zorunda değil.'],
      ['ege', 'Boş satıra güçlendirmeyi yazıp imzaladım. Ortaklar kızdı ama imza imzadır.', 'p8_ege_guclendir'],
      ['ege', 'Ortaklıktan çıktım. Şimdi yalnızca iki numaranın kiracısıyım. Garip, hafif.', 'p8_ege_cik'],
      ['ege', 'Ama karar Defne’nin dört oyunda. Bir yatırımcı geldi dün, gri takım elbiseli. Defne’ye otel için iki katını teklif etti.']],
      next: 'j2b' },

    j2b: { set: 'sokak', mood: 'sokak', on: ['husnu'], lines: [
      [N, 'Öğle üzeri Hüsnü Efendi kapıcı dairesinin önünde, aynada kravat bağlamaya çalışıyor. Kravat üçüncü kez göbeğinde bitiyor.'],
      ['husnu', 'Saadet Hanım’ı Hıdrellez’e çağırdım. “Gelirim” dedi. Kırk yıldır kravat takmadım, düğümü unuttum.', 'p8_husnu_not'],
      ['husnu', 'Saadet Hanım’ı Hıdrellez’e çağırdım. Simidi ben aldığımdan beri bana “Hüsnü Bey” diyor.', 'p8_husnu_simit'],
      ['husnu', 'Fırının camındaki not yüzünden bütün sokak beni tanıyor. Saadet Hanım da Hıdrellez’e gelecek, öyle dedi.', 'p8_husnu_imza'],
      ['husnu', 'Saadet Hanım’a hâlâ bir şey diyemedim. Ama Hıdrellez’de diyeceğim, kravatla.', 'k8_davet_yok'],
      [N, 'Fırından bir çocuk koşarak geliyor; elinde bir poşet, içinde iki simit ve bir kâğıt: “Hüsnü Bey’e. Kravatsız da olur. S.”'],
      [N, 'Kravatın ucu bir kere daha göbeğine düşüyor. Hüsnü Efendi aynaya bakıp iç çekiyor.']],
      ipucu: 'Hüsnü Efendi kırk yıldır kendine bir şey istemedi. Ne yaptığın, Hıdrellez gecesi onun nasıl görüneceğini belirler.',
      choices: [
        { t: 'Kravatı boynundan al, düzgün bir düğüm at.', to: 'j3', set: 'p9_kravat_bagla', guven: { nermin: +1 } },
        { t: '“Kravatı boş ver. Gömleğin en üst düğmesini aç, öyle git.”', to: 'j3', set: 'p9_kravat_yok' },
        { t: 'Onu berbere götür. Bıyığı da bir düzelsin.', to: 'j3', set: 'p9_berber' }] },

    j3: { set: 'sokak', mood: 'sokak', on: ['defne', 'ege'], lines: [
      [N, 'Akşamüstü yokuşun başında Defne’yi buluyorsun. Gri takımlı bir adamla konuşuyor; adam gidince sana dönüyor.'],
      ['defne', 'Dörde dört. Benim dört oyum. Yatırımcı otel istiyor, Ege güçlendirme. Ben ikisinin ortasındayım. Hesap makinesi otel diyor.'],
      ['defne', 'Ege ortaklıktan çıktı, biliyorsun. Artık hesabı yalnız ben yapıyorum.', 'p8_ege_cik'],
      ['defne', 'Bana bir sebep göster. Rakam değil. Bir sebep.']],
      next: 'g9kanit' },

    g9kanit: { set: 'sokak', mood: 'sokak', on: ['defne'], lines: [
      [N, 'Defne kollarını kavuşturup bekliyor. Erguvan dalları başının üstünde sallanıyor.']],
      ipucu: 'Defne rakamla yaşıyor. Ona bir rakamın taşıyamayacağı bir şey göster.',
      oyun: { tur: 'kanit', kim: 'defne', soru: 'Defne’ye binayı ne anlatır?', esyalar: [
        { id: 'cizim', ad: 'Güçlendirme çizimi', t: 'Ege’nin yılbaşı hediyesi. Makara ve ip olduğu gibi korunmuş.', sonuc: 'dogru', tepki: 'Defne çizime eğiliyor. “Makarayı bile korumuş” diyor. “Ege bunu Lizbon’da da yapıyordu. Bir pencereyi korumak için bir binayı çiziyordu.”' },
        { id: 'liste', delil: 'defne_listesi', sonuc: 'dogru', tepki: 'Kendi listesini görünce Defne gülümsüyor. “Ben bile bu binaya inanmamıştım” diyor. “Siz inanmışsınız.”' },
        { id: 'kutu', ad: 'Teneke kutu', t: 'Bir yazın notları. Hepsinin altında “Karşıdan.”', sonuc: 'dogru', tepki: 'Defne bir notu okuyor ve uzun süre bir şey demiyor. “Bu bir otelin lobisine sığmaz” diyor sonunda.' },
        { id: 'pasa', ad: 'Paşa', t: 'Nermin Hanım’ın diyetteki kedisi. Tam o sırada sokaktan geçiyor.', sonuc: 'komik', tepki: 'Paşa Defne’nin ayağına sürtünüyor. Defne ilk kez kahkahayla gülüyor.' }],
        sonucMetni: { dogru: 'Defne kollarını indiriyor. “Bir sebep” diyor. “Tamam.”', komik: 'Defne Paşa’yı kucağına alıyor. “Bu bir sebep değil” diyor. “Ama iyi bir kedi.”' } },
      choices: [
        { t: 'Defne’ye bir sebep gösterdin.', to: 'j3b', sonuc: 'dogru', set: 'g9_defne_sebep', adim: 'p9_erguvan.defne' },
        { t: 'Defne’yi güldürdün.', to: 'j3b', set: 'g9_defne_gul' }] },

    j3b: { set: 'sokak', mood: 'sokak', on: ['defne', 'ege'], lines: [
      ['defne', 'Peki. Ama bir şey daha lazım. Ben dört oyumu verirsem şirket benden bir hesap sorar. Siz ne yapacaksınız?'],
      [N, 'Ege arkandan yaklaşıyor. Defne’yle aralarındaki şey bir iş ortaklığından fazlası; ikisi de bunu biliyor, hiçbiri söylemiyor.'],
      ['ege', 'Ben konuşurum ortaklarla. Bu benim işim. Sen karışma, {kh}.']],
      soru: 'Şirketin dört oyu için ne yapacaksın?',
      ipucu: 'Defne’yi ikna edersen bina yaşar ama Defne bir şey kaybeder. Komşularla para toplarsan herkes bir şey verir. Ege’ye bırakırsan Ege bir şeyini feda eder.',
      choices: [
        { t: '“Defne, oyunu güçlendirmeye ver. Senin adınla.”', to: 'j3c', set: 'k9_defne_ikna', guven: { ege: +1 },
          buyuk: 'Defne’yi dört oyunu güçlendirmeye vermesi için ikna ettin.' },
        { t: '“Şirketin dairelerini biz alırız. Bütün sokak bir kumbaraya.”', to: 'j3c', set: 'k9_kumbara', guven: { deniz: +1, nermin: +1 },
          buyuk: 'Şirketin dairelerini almak için bütün sokağa bir kumbara açtın.' },
        { t: '“Ege halletsin. Onun işi.”', to: 'j3c', set: 'k9_ege_halletsin', guven: { ege: +1 },
          buyuk: 'Şirketin oylarını Ege’ye bıraktın.' }] },

    j3c: { set: 'sokak', mood: 'sokak', on: ['defne', 'ege'], lines: [
      [N, 'Defne uzun süre sana bakıyor. Sonra tabletini açıp bir şey yazıyor. “Adımla” diyor. “Hayatımda ilk kez hesapsız bir oy.”', 'k9_defne_ikna'],
      [N, 'Deniz ertesi sabah Telve’nin tezgâhına büyük bir cam kavanoz koyuyor; etiketinde “Leylak’ın daireleri” yazıyor. Akşama kadar yarısı doluyor.', 'k9_kumbara'],
      [N, 'Ege başını sallıyor. Bir hafta sonra şirketteki hissesini Defne’ye satıyor; karşılığında dört oyun güçlendirmeye gitmesini istiyor.', 'k9_ege_halletsin'],
      ['defne', 'Bir şey bilin. Ben bu binayı kurtarmadım. Siz kurtardınız. Ben sadece hesap makinesini kapattım.']],
      next: 'j3d' },

    j3d: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Ertesi gün gri takımlı adam Telve’ye geliyor. Kartını tezgâha bırakıp sana dönüyor; Deniz’e bakmıyor bile.'],
      [N, 'Adam yedi numaranın kiracısını arıyormuş. Kâmil Bey’i ikna edecek birine iyi bir “danışmanlık ücreti” teklif ediyor; rakamı peçeteye yazıp sana itiyor.'],
      ['deniz', 'Bülent’e dikkat edin. Yabancı sevmez.'],
      [N, 'Bülent tam o anda uzun bir tıslama çıkarıyor. Buhar adamın gri ceketinin koluna değiyor; adam bir adım geri çekiliyor ama peçeteyi geri almıyor.'],
      [N, 'Kumbara kavanozu tezgâhın ucunda; yarıya kadar dolu. Peçetedeki rakam kavanozun on katı.', 'k9_kumbara']],
      ipucu: 'Bir peçete, bir rakam. Ne yaptığın, Hıdrellez’de herkesin sana nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Peçeteyi ikiye katla, Bülent’in altına koy. “Bardak altlığı.”', to: 'j4', set: 'p9_pecete_alti', guven: { deniz: +1 } },
        { t: 'Kartı al. Kâmil Bey’e kimin ne teklif ettiğini göstereceksin.', to: 'j4', set: 'p9_kart_al' },
        { t: '“Bu sokakta danışman yok. Komşu var.” Kapıyı göster.', to: 'j4', set: 'p9_kapi_goster', guven: { nermin: +1 } }] },

    j4: { set: 'iskele', mood: 'safak', on: ['bayram'], lines: [
      [N, 'Nisan. Bayram Bey hastaneden çıktı. Sabahları Moda iskelesindeki bankta oturuyor; tahtasında yıllar önce kazınmış iki harf var: B ve N. Nevin; karısının adı.'],
      [N, 'Babaannenin atkısı hâlâ Bayram Bey’in boynunda. Karda sardığın günden beri geri vermemiş; sen de istememişsin.', 'p7_kardan_atki'],
      [N, 'Yanına oturuyorsun. Bayram Bey kucağındaki defteri açıyor. Sesi kısık, kelimeleri tek tek bırakıyor.'],
      ['bayram', 'Fırtına gecesi. Okuyabilirsin. Gözlerim artık okumuyor.'],
      [N, 'Sayfada iri, titrek bir yazı var. Satırlar karışık; Bayram Bey onları gece boyunca yazmış.']],
      next: 'g9sira' },

    g9sira: { set: 'iskele', mood: 'safak', on: ['bayram'], lines: [
      [N, 'Satırları sırasıyla okumaya çalışıyorsun. Bayram Bey gözlerini kapatmış, dinliyor.']],
      ipucu: 'Bir gecenin sırası: önce fırtına, sonra su, sonra karar, en son sabah.',
      oyun: { tur: 'sira', soru: 'Fırtına gecesini defterden sırayla oku.', hata: 3,
        kartlar: ['Gece yarısı. Lodos. Bodrum su aldı.', 'Hüsnü kova taşıyor.', 'Kolon. Çatlak uzamış.', 'Tebeşirle işaretledim. Çocuklar uyuyor.', 'Yedi kırk. Belediye. Yapıldı.'],
        sonucMetni: { dogru: 'Son satırın altında küçük bir çapa çizimi var. Bodrumdaki kolonun yanındakinin aynısı.', yanlis: 'Satırlar karışıyor. Ama son satır açık: “Yedi kırk. Belediye. Yapıldı.”' } },
      choices: [
        { t: 'Geceyi sırayla okudun.', to: 'j4b', sonuc: 'dogru', set: 'defter_oku', adim: 'p9_erguvan.defter' },
        { t: 'Satırlar karıştı.', to: 'j4b', set: 'defter_karisik' }] },

    j4b: { set: 'iskele', mood: 'safak', on: ['bayram'], delil: 'seyir_defteri', lines: [
      ['bayram', 'Ben yaptım. Başvuruyu. Sabah yedi kırkta, elden. İkizler için, Hüsnü için, Nermin için. Senin için de; o zaman seni pek tanımıyordum.'],
      ['bayram', '1999’da bir bina ayakta kalmadı. Ben denizdeydim. Bu sefer karadaydım. Söylemedim, çünkü herkes evini kaybedecek diye bana kızacaktı.'],
      ['bayram', 'Nermin benim için yalan söyledi. Kırk yıldır beni koruyor. Bunu bilen bir sen var, bir de o.'],
      [N, 'Bayram Bey defteri kapatıp sana uzatıyor. “Hıdrellez’de toplantı var” diyor. “Ne yapacağıma sen karar ver, tayfa. Ben karar vermekten yoruldum.”']],
      soru: 'Bayram Bey’in sırrını ne yapacaksın?',
      ipucu: 'Gerçeği kendi ağzından söylerse bir kaptan olarak söyler. Sen saklarsan Nermin Hanım’ın yalanı masada kalır.',
      choices: [
        { t: '“Siz anlatın, kaptanım. Herkesin önünde. Ben yanınızda olacağım.”', to: 'j4c', set: 'k9_bayram_anlatsin', guven: { nermin: +1 },
          buyuk: 'Bayram Bey’den Hıdrellez’de gerçeği kendisinin anlatmasını istedin.' },
        { t: '“Kimse bilmeyecek. Bu sizin sırrınız.”', to: 'j4c', set: 'k9_bayram_sir',
          buyuk: 'Bayram Bey’in sırrını saklamaya söz verdin.' }] },

    j4c: { set: 'iskele', mood: 'safak', on: ['bayram'], lines: [
      ['bayram', 'Kaptan en son iner. Ama bu sefer önce ben konuşurum. Sonra inerim.', 'k9_bayram_anlatsin'],
      [N, 'Bayram Bey başını sallıyor ama gözleri denizde. “Söz” diyor. “Ama Nermin’in yalanı benim yükümdü. Şimdi senin.”', 'k9_bayram_sir'],
      [N, 'Bankın tahtasındaki B ve N’ye parmağıyla dokunuyor. Bir vapur düdüğü Kadıköy’den yankılanıyor.'],
      [N, 'Hastanede yeğeni olduğunu söylediğin geceyi hatırlıyor. “Yeğenim” diyor sana, ilk kez gülerek.', 'p8_refakat_yalan']],
      next: 'j4d' },

    j4d: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      [N, 'Yokuşu çıkarken Nermin Hanım’ı kapısının önünde, Paşa’yla buluyorsun. Bankta oturduğunuzu penceresinden görmüş.'],
      ['nermin', 'Kaptan sana defteri okuttu. Yüzünden belli. Kırk yıldır kimseye okutmadı.'],
      ['nermin', 'Ben yılbaşında yalan söyledim. Bunu biliyorsun artık. Benden ne bekliyorsun?'],
      [N, 'Nermin Hanım kapının pervazına tutunuyor. Paşa ayaklarının arasında bir ileri bir geri yürüyor.'],
      [N, 'Kapının içinde, portmantoda Bayram Bey’in eski bir şapkası asılı. Kırk yıldır orada olmalı; tozlanmamış.']],
      ipucu: 'Nermin Hanım kırk yıldır bir adamı koruyor. Ne dediğin, Hıdrellez’de onun kimin yanında oturacağını belirler.',
      choices: [
        { t: '“Hiçbir şey. Yalnızca Hıdrellez’de onun yanında oturun.”', to: 'j4e', set: 'p9_nermin_yaninda', guven: { nermin: +1 } },
        { t: '“Yalanınızı geri alın. Herkesin önünde.”', to: 'j4e', set: 'p9_nermin_geri_al' },
        { t: '“Siz de yorgunsunuz, Nermin Hanım. Bırakın artık.”', to: 'j4e', set: 'p9_nermin_birak' }] },

    j4e: { set: 'apartman', mood: 'apartman', on: ['bayram'], lines: [
      [N, 'Nermin Hanım başını sallıyor ve kapıyı açık bırakıyor. Akşam Bayram Bey’in kapısına bir tencere çorba bırakıyor.', 'p9_nermin_yaninda'],
      [N, 'Nermin Hanım bir şey demeden kapısını kapatıyor. Kapının ardında yedi saatin tıkırtısı, bir de uzun bir sessizlik.', 'p9_nermin_geri_al'],
      [N, 'Nermin Hanım “Yorgunum” diyor yalnızca. “Kırk bir yıl.” Paşa’yı kucağına alıp içeri giriyor.', 'p9_nermin_birak'],
      [N, 'Ertesi sabah Bayram Bey kapısında, elinde naftalinli lacivert bir kaptan ceketi. Yakasındaki sırmalar kararmış, bir düğmesi eksik.'],
      ['bayram', 'Toplantıya bununla gireceğim. Son kez. Ama ütü bilmem. Karım yapardı.'],
      [N, 'Ceketi sana uzatıyor. Eksik düğmenin yerinde bir iplik sarkıyor.']],
      ipucu: 'Kaptan son kez üniforma giyecek. Ceketi kime götürdüğün, o gün kimin yanında duracağını değiştirebilir.',
      choices: [
        { t: 'Ceketi Nermin Hanım’a götür. Düğmeyi o diksin.', to: 'j5', set: 'p9_ceket_nermin', guven: { nermin: +1 } },
        { t: 'Annenle birlikte ütüle, düğmeyi kendin dik.', to: 'j5', set: 'p9_ceket_sen' },
        { t: '“Kaptanım, ceketi değil sizi dinleyecekler.” Ceketi geri ver.', to: 'j5', set: 'p9_ceket_yok' }] },

    j5: { set: 'apartman', mood: 'apartman', on: ['muammer', 'aras'], adim: 'p9_erguvan.yuzuk', lines: [
      [N, 'Aras dedesini bir günlüğüne bakımevinden çıkarmış; Muammer Bey tekerlekli sandalyesinde, Aras’ın salonunda, piyanosunun eski yerinde.'],
      ['muammer', 'Bunu 1965’te Kapalıçarşı’dan aldım. Nermin’e verecektim. Piyanonun içindeki zarfla birlikte. Sonra korktum.'],
      [N, 'Avucunda küçük, ince bir yüzük var; taşı solmuş. Yanında bir mendil; köşesinde N ve M işlenmiş.'],
      [N, 'Muammer Bey seni görünce “Gece nöbetçim geldi” diyor. Hastanede bir gece yanında kalmıştın; unutmamış.', 'p8_dede_sen'],
      ['muammer', 'Hıdrellez’de soracağım. Gül ağacının altında. Saniye o ağacı benim için dikmişti, bilir misin? “Bir gün sorarsın” demişti.']],
      ipucu: 'Muammer Bey bir düğün istiyor. Senin yardımın, Nermin Hanım’ın cevabını değiştirmeyebilir; ama gecenin nasıl geçeceğini değiştirir.',
      choices: [
        { t: '“Hazırlıkları ben yaparım. Masa, çiçek, piyano.”', to: 'j5b', set: 'dugun_plan', guven: { nermin: +1 } },
        { t: '“Önce toplantı bitsin, Muammer Bey.”', to: 'j5b', set: 'dugun_sonra' },
        { t: '“Nermin Hanım’a önceden bir sorayım mı?”', to: 'j5b', set: 'nermin_cevap' }] },

    j5b: { set: 'apartman', mood: 'apartman', on: ['muammer', 'aras'], lines: [
      [N, 'Aras dolaptan naftalin kokulu bir takım elbise çıkarıyor. Muammer Bey’in 1965’te diktirdiği takım; ceketin cebinden hâlâ bir sinema bileti çıkıyor.'],
      ['aras', 'Dedem bunu giyecekmiş. Başka bir şey giymem diyor.'],
      [N, 'Ceket omuzlarından iki parmak geniş, pantolon belinden bir karış. Muammer Bey aynada kendine bakıp kahkaha atıyor; uzun zamandır ilk kez.'],
      [N, 'Aras ceketi dedesinin omzunda tutarken sana bakıp göz kırpıyor. Bir şakaya ilk kez seni ortak ediyor.'],
      ['muammer', 'Altmış yılda ben küçülmüşüm, takım büyümüş. Bir çaresi var mı, Saniye’nin torunu?']],
      ipucu: 'Bir takım elbise, altmış yıllık bir cesaret. Ne yaptığın, Muammer Bey’in gül ağacının altında nasıl duracağını belirler.',
      choices: [
        { t: 'Annenin dikiş kutusunu getir, iğneyle daralt.', to: 'j6', set: 'p9_takim_igne', guven: { nermin: +1 } },
        { t: '“Takımı giymeyin. Aras’ın hırkası size daha çok yakışır.”', to: 'j6', set: 'p9_takim_hirka', guven: { aras: +1 } },
        { t: '“Bol olsun. Altmış yılın payı.”', to: 'j6', set: 'p9_takim_bol' }] },

    j6: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'Gece annen arıyor. Sesi heyecanlı, bir şeyi uzun süre düşünmüş birinin sesi.'],
      [N, 'Şubatta ona “Sat” demiştin. Annen o gece hesap makinesini kapatıp Eskişehir’deki evi emlakçıya vermiş.', 'p8_anne_sat'],
      [N, 'Kâmil Bey’i ararım demiştin, aradın da. Almanya’dan kısa, kibar bir “Düşüneceğim” gelmişti.', 'p8_kamil_ara'],
      ['anne', 'Eskişehir’deki evi satıp yedi numarayı Kâmil Bey’den alacağım. Saniye’nin dairesini geri alacağım. Sana. Bir borcum var.'],
      ['anne', 'Kâmil Bey Hıdrellez toplantısına gelecekmiş. Almanya’dan. Kararını orada verecek.']],
      ipucu: 'Annen bir borcu ödemek istiyor. Kabul etmek onu affetmek olabilir; reddetmek onu özgür bırakmak.',
      choices: [
        { t: '“Al, anne. Ama ikimiz oturalım.”', to: 'j6c', set: 'anne_birlikte', guven: { nermin: +1 } },
        { t: '“Evini satma. Ben kiracı kalırım.”', to: 'j6c', set: 'anne_hayir' },
        { t: '“Al. Benim için değil, Saniye için.”', to: 'j6c', set: 'anne_ev' }] },

    j6c: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Annen telefonu kapatır kapatmaz bir mesaj geliyor. Almanya’dan bir numara. Kâmil Bey; Türkçesi biraz eskimiş.'],
      [N, 'Mesajda üç satır var: “Hıdrellez’de geliyorum. Yedi numaranın oyu benim. Kiracım ne düşünüyor, ondan duymak isterim.”'],
      [N, 'Ekranın altında yazıyor işareti bir yanıp bir sönüyor. Sonra duruyor. Kâmil Bey cevabını bekliyor.'],
      [N, 'Karşı pencerede Aras’ın lambası yanıyor. Annen hâlâ hatta olsa “Saniye ne derdi” diye sorardı; bu sefer kimse sormuyor.']],
      ipucu: 'Yedi numaranın oyu dördün dördüncüsü. Kâmil Bey’e ne yazdığın, Hıdrellez’de o oyun nereye gideceğini değiştirebilir.',
      choices: [
        { t: 'Yaz: “Güçlendirmeye oy verin. Bu bina yaşar.”', to: 'j6b', set: 'p9_kamil_guclendir', guven: { nermin: +1 } },
        { t: 'Yaz: “Daireyi anneme satın. Oyu o versin.”', to: 'j6b', set: 'p9_kamil_anne' },
        { t: 'Yaz: “Gelin, kendiniz görün. Pencereden bakın.”', to: 'j6b', set: 'p9_kamil_gel', guven: { aras: +1 } }] },

    j6b: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      [N, 'Ertesi gün Aras kapında. Elinde eski bir kaset var; üstünde iki harf: A ve L.'],
      [N, 'Aras teybi kendi getirmiş; koltuğunun altında, kablosu sarkıyor. Senin evinde teyp olmadığını biliyor.'],
      ['aras', 'Lale Viyana’ya gitti. Giderken bunu bıraktı. On yıl önce kaydettiğimiz düet. Sonunda benim sesim var; ben unutmuşum.'],
      [N, 'Kaseti eski teyp çalara takıyorsun. Bir piyano, bir kadın sesi, sonra durgunluk. Sonra yirmi yaşında bir erkek sesi, utangaç.'],
      [N, 'Aras dedesinin takımını giymiş halini telefonda gösteriyor: hırkayla, gülerek. “Senin fikrin” diyor.', 'p9_takim_hirka'],
      [N, 'Kayıttaki genç ses: “Bir gün karşıdaki dönerse, bunu ona çalacağım. Sonunu o bilir.” Kayıt bitiyor.'],
      ['aras', 'Viyana’yı imzaladım. 10 Mayıs. Hıdrellez’den beş gün sonra.', 'aras_imza'],
      ['aras', 'Viyana’yı yırttım. Lale bana kızmadı; “Biliyordum” dedi.', 'aras_yirt'],
      ['aras', 'Viyana’ya daha karar vermedim. Hıdrellez’de vereceğim. Bir dilekle.', 'aras_kendi']],
      ipucu: 'Aras sana on yıllık bir sesi dinletti. Ne söylediğin, onun Hıdrellez’de ne dileyeceğini değiştirebilir.',
      choices: [
        { t: '“Sonunu biliyorum, Aras. Hep biliyordum.”', to: 'j6d', set: 'p9_kaset_son', guven: { aras: +1 } },
        { t: 'Kaseti geri sar, bir daha dinle.', to: 'j6d', set: 'p9_kaset_dinle' }] },

    j6d: { set: 'bahce', mood: 'gece', on: ['husnu'], lines: [
      [N, 'Akşam arka bahçeden duman yükseliyor. İkizler eski bir mangalı ortaya koymuş, Hıdrellez’de ateşten atlamanın provasını yapıyor.'],
      ['husnu', 'Kızlar, bina sigortasız! Ateş değil, mangal o. Atlarsanız düşersiniz!'],
      [N, 'İkizlerden biri atlıyor; ayakkabısının ucu mangalın kenarına değiyor ama düşmüyor. Öbürü sana el sallıyor: sıra sende.'],
      [N, 'Paşa bahçe duvarının üstünden dumanı izliyor. Bayram Bey’in penceresi aralanıyor.'],
      [N, 'Mangalın yanında, bir taşın altında ikizlerin yazdığı bir kâğıt var: “Dilekler.” İlk satırda “Bina kalsın” yazıyor, ikincisinde “Sınavı geçelim.”']],
      ipucu: 'Bir prova, biraz duman. Ne yaptığın, Hıdrellez gecesinin nasıl başlayacağını değiştirir.',
      choices: [
        { t: 'Atla. Bir dilek tut.', to: 'j7', set: 'p9_atla', guven: { deniz: +1 } },
        { t: 'Hüsnü Efendi’nin kovasını kap, mangalı söndür.', to: 'j7', set: 'p9_sondur', guven: { nermin: +1 } },
        { t: 'İkizlere ateşin yerine bir sıra mum diz. Üstünden onlar atlasın.', to: 'j7', set: 'p9_mum' }] },

    j7: { set: 'sokak', mood: 'gergin', on: ['deniz', 'ege'], lines: [
      [N, 'Mangalın dumanı hâlâ saçlarında. Bayram Bey penceresinden “Atlayanın dileği tutar, tayfa” diye sesleniyor.', 'p9_atla'],
      [N, 'Erguvanlar açtığı gece yokuşta sesler yükseliyor. Telve’nin önünde Deniz ve Ege karşı karşıya duruyor.'],
      ['deniz', 'Sen dört yıl gittin. Ben on bir yıl kaldım. Şimdi gelip bu binayı kurtaran kahraman mı oluyorsun?'],
      ['ege', 'Ben kahraman değilim. Ben sadece bir çizim yaptım. Sen kaldın, evet. Ama kalmak da bir kaçış olabilir, Deniz.'],
      [N, 'İkisi de sana dönüyor. Sokağın pencereleri tek tek aralanıyor; ikizler, Hüsnü Efendi, Nermin Hanım.']],
      ipucu: 'Deniz ve Ege kavga ediyor. Araya girersen birini seçmiş olursun; ya da ikisini de.',
      choices: [
        { t: 'Deniz’in yanına geç.', to: 'j7c', set: 'kavga_deniz', guven: { deniz: +1, ege: -1 } },
        { t: 'Ege’nin yanına geç.', to: 'j7c', set: 'kavga_ege', guven: { ege: +1, deniz: -1 } },
        { t: '“İkiniz de haklısınız. Ve ikiniz de bu binayı seviyorsunuz.”', to: 'j7c', set: 'kavga_aras' }] },

    j7c: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Deniz tezgâhın arkasına dönüp kepengi indiriyor. Ege bir süre sokakta kalıyor, sonra merdivenin basamağına oturuyor.', 'kavga_deniz'],
      [N, 'Ege sana bakıp başını sallıyor, ama içeri girmiyor. Deniz kepengi sertçe indiriyor; kilidin sesi yokuşun sonuna kadar gidiyor.', 'kavga_ege'],
      [N, 'İkisi de bir an sana, sonra birbirine bakıyor. Deniz önce gülüyor; Ege de. Ama ikisi de ayrı kapılara gidiyor.', 'kavga_aras'],
      [N, 'Merdivende, kapının önünde biri bir çakıl taşı unutmuş. Ege’nin taşı; dört yıldır cebinde taşıdığı.'],
      [N, 'Telve’nin kepenginin altından bir ışık sızıyor. Deniz içeride, yalnız.'],
      [N, 'Yukarıda Nermin Hanım’ın penceresi kapanıyor. Sokak bu kavgayı yarın sabaha kadar unutmayacak.']],
      ipucu: 'Bu gece biri kırıldı. Kime gittiğin, yarın gül ağacının altında kimin yanında duracağını değiştirebilir.',
      choices: [
        { t: 'Çakıl taşını al, iki numaranın kapısına bırak.', to: 'j8', set: 'p9_tas_ege', guven: { ege: +1 } },
        { t: 'Kepengi tıklat. “Deniz, bir kahve yap. İkimize.”', to: 'j8', set: 'p9_kepenk_deniz', guven: { deniz: +1 } },
        { t: 'Kimseye gitme. Taşı cebine koy, yukarı çık. Yarın ikisi de seni bulur.', to: 'j8', set: 'p9_tas_sen' }] },

    j8: { set: 'apartman', mood: 'gece', son: true, on: ['husnu'], lines: [
      [N, 'Deniz susuyor, Ege susuyor. Bir pencereden Nermin Hanım’ın sesi geliyor: “Herkes yatsın. Yarın Hıdrellez.”', 'kavga_aras'],
      [N, 'Hıdrellez arifesi. Fırının yanındaki küçük bahçede Saniye Hanım’ın diktiği gül ağacı açmış; Hüsnü Efendi budamış, dallarına kırmızı kurdeleler bağlamış.'],
      ['husnu', 'Yarın gece herkes bir dilek asacak. Saniye Hanım her yıl ağacın dibine bir şey gömerdi. Bir yıl sarı bir mandal gömdü, ikincisini.'],
      [N, 'Hüsnü Efendi’nin boynunda senin bağladığın kravat; bu akşam çıkarmamış, provası yapılıyor.', 'p9_kravat_bagla'],
      [N, 'Hüsnü Efendi berberden yeni çıkmış; bıyığı ince, ensesi tıraşlı. Saadet Hanım fırının camından iki kere bakıyor.', 'p9_berber'],
      [N, 'Annenin dikiş kutusu hâlâ Aras’ın salonunda. Takımın paçaları iğnelenmiş, bir askıda, gül ağacına bakan pencerenin önünde asılı.', 'p9_takim_igne'],
      [N, 'Nermin Hanım’ın kapısında Bayram Bey’in şapkası asılı. İkisi içeride, çay içiyorlar; kapı aralık.', 'p9_nermin_yaninda'],
      [N, 'Bayram Bey’in ceketi Nermin Hanım’ın kapısının yanındaki askıda; eksik düğme yerinde, sırmalar parlatılmış.', 'p9_ceket_nermin'],
      [N, 'Bayram Bey’in ceketi senin dolabında asılı; annen düğmesini dikerken iğneyi iki kere parmağına batırdı.', 'p9_ceket_sen'],
      [N, 'Bahçede ikizlerin dizdiği mumlar hâlâ duruyor. Yarın onların yerine gerçek ateş yakılacak.', 'p9_mum'],
      [N, 'Telve’nin tezgâhında Bülent’in altında katlanmış bir peçete duruyor. Deniz onu atmamış; “Bülent’in maaşı” diyor müşterilere.', 'p9_pecete_alti'],
      [N, 'Gri takımlı adamın kartı cüzdanında. Kâmil Bey’e yarın gösterecek bir şeyin var.', 'p9_kart_al'],
      [N, 'Kapıcı dairesinin camında Kâmil Bey’in Almanya’dan yolladığı uçuş bilgisi asılı: Hıdrellez sabahı, Sabiha Gökçen.', 'p9_kamil_gel'],
      [N, 'Telve’nin kepengi gece yarısı yarıya kadar açık. İçeride iki fincan; biri senin, biri Deniz’in. Deniz konuşmuyor ama fincanını seninkine vuruyor.', 'p9_kepenk_deniz'],
      [N, 'İki numaranın kapısındaki çakıl taşı sabah yok. Kapının altından bir kâğıt: “Taşımı bulmuşsun. Yine.”', 'p9_tas_ege'],
      [N, 'Gece yarısı pencereni açtığında mandalda üç kâğıt var. Biri eğik yazıyla, biri tebeşir tozlu, biri mimar harfleriyle.'],
      [N, 'Üçünde de aynı cümle: “Yarın gece, gül ağacının altında.”']],
      gelecek: 'Hıdrellez. Bir toplantı, bir gerçek, bir oy ve bir gül ağacına asılacak tek bir dilek.' }
  }
};
