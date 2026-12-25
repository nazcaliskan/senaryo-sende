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
      [N, 'Bir ay önce bu adamın kalbi üç dakika durmuştu.']],
      next: 'j1' },

    j1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 9 · Erguvanlar Açarken', on: ['aras'], lines: [
      [N, 'Mart sonu. Bayram Bey üç dakikalık bir kalp durmasından döndü; haftalardır neredeyse hiç konuşmuyor. Yokuşun başındaki erguvanlar tomurcuklanıyor.'],
      [N, 'Sabah ipte bir not: “Viyana sözleşmesi bugün. Karar senin değil, benim. Ama lambana bakacağım. Bir kere yanarsa imzalarım. Üç kere yanarsa yırtarım. Karşıdan.”'],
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
      ['ege', 'Ama karar Defne’nin dört oyunda. Bir yatırımcı geldi dün, gri takım elbiseli. Defne’ye otel için iki katını teklif etti.']],
      next: 'j3' },

    j3: { set: 'sokak', mood: 'sokak', on: ['defne', 'ege'], lines: [
      [N, 'Akşamüstü yokuşun başında Defne’yi buluyorsun. Gri takımlı bir adamla konuşuyor; adam gidince sana dönüyor.'],
      ['defne', 'Dörde dört. Benim dört oyum. Yatırımcı otel istiyor, Ege güçlendirme. Ben ikisinin ortasındayım. Hesap makinesi otel diyor.'],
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
      next: 'j4' },

    j4: { set: 'iskele', mood: 'safak', on: ['bayram'], lines: [
      [N, 'Nisan. Bayram Bey hastaneden çıktı. Sabahları Moda iskelesindeki bankta oturuyor; tahtasında yıllar önce kazınmış iki harf var: B ve N. Nevin; karısının adı.'],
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
      ['bayram', 'Ben yaptım. Başvuruyu. Sabah yedi kırkta, elden. İkizler için, Hüsnü için, Nermin için. Senin için de; o zaman seni tanımıyordum.'],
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
      [N, 'Bankın tahtasındaki B ve N’ye parmağıyla dokunuyor. Bir vapur düdüğü Kadıköy’den yankılanıyor.']],
      next: 'j5' },

    j5: { set: 'apartman', mood: 'apartman', on: ['muammer', 'aras'], adim: 'p9_erguvan.yuzuk', lines: [
      [N, 'Aras dedesini bir günlüğüne bakımevinden çıkarmış; Muammer Bey tekerlekli sandalyesinde, Aras’ın salonunda, piyanosunun eski yerinde.'],
      ['muammer', 'Bunu 1965’te Kapalıçarşı’dan aldım. Nermin’e verecektim. Piyanonun içindeki zarfla birlikte. Sonra korktum.'],
      [N, 'Avucunda küçük, ince bir yüzük var; taşı solmuş. Yanında bir mendil; köşesinde N ve M işlenmiş.'],
      ['muammer', 'Hıdrellez’de soracağım. Gül ağacının altında. Saniye o ağacı benim için dikmişti, bilir misin? “Bir gün sorarsın” demişti.']],
      ipucu: 'Muammer Bey bir düğün istiyor. Senin yardımın, Nermin Hanım’ın cevabını değiştirmeyebilir; ama gecenin nasıl geçeceğini değiştirir.',
      choices: [
        { t: '“Hazırlıkları ben yaparım. Masa, çiçek, piyano.”', to: 'j6', set: 'dugun_plan', guven: { nermin: +1 } },
        { t: '“Önce toplantı bitsin, Muammer Bey.”', to: 'j6', set: 'dugun_sonra' },
        { t: '“Nermin Hanım’a önceden bir sorayım mı?”', to: 'j6', set: 'nermin_cevap' }] },

    j6: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'Gece annen arıyor. Sesi heyecanlı, bir şeyi uzun süre düşünmüş birinin sesi.'],
      ['anne', 'Eskişehir’deki evi satıp yedi numarayı Kâmil Bey’den alacağım. Saniye’nin dairesini geri alacağım. Sana. Bir borcum var.'],
      ['anne', 'Kâmil Bey Hıdrellez toplantısına gelecekmiş. Almanya’dan. Kararını orada verecek.']],
      ipucu: 'Annen bir borcu ödemek istiyor. Kabul etmek onu affetmek olabilir; reddetmek onu özgür bırakmak.',
      choices: [
        { t: '“Al, anne. Ama ikimiz oturalım.”', to: 'j6b', set: 'anne_birlikte', guven: { nermin: +1 } },
        { t: '“Evini satma. Ben kiracı kalırım.”', to: 'j6b', set: 'anne_hayir' },
        { t: '“Al. Benim için değil, Saniye için.”', to: 'j6b', set: 'anne_ev' }] },

    j6b: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      [N, 'Ertesi gün Aras kapında. Elinde eski bir kaset var; üstünde iki harf: A ve L.'],
      ['aras', 'Lale Viyana’ya gitti. Giderken bunu bıraktı. On yıl önce kaydettiğimiz düet. Sonunda benim sesim var; ben unutmuşum.'],
      [N, 'Kaseti eski teyp çalara takıyorsun. Bir piyano, bir kadın sesi, sonra durgunluk. Sonra yirmi yaşında bir erkek sesi, utangaç.'],
      [N, '“Bir gün karşıdaki dönerse, bunu ona çalacağım. Sonunu o bilir.” Kayıt bitiyor.'],
      ['aras', 'Viyana’yı imzaladım. 10 Mayıs. Hıdrellez’den beş gün sonra.', 'aras_imza'],
      ['aras', 'Viyana’yı yırttım. Lale bana kızmadı; “Biliyordum” dedi.', 'aras_yirt'],
      ['aras', 'Viyana’ya daha karar vermedim. Hıdrellez’de vereceğim. Bir dilekle.', 'aras_kendi']],
      ipucu: 'Aras sana on yıllık bir sesi dinletti. Ne söylediğin, onun Hıdrellez’de ne dileyeceğini değiştirebilir.',
      choices: [
        { t: '“Sonunu biliyorum, Aras. Hep biliyordum.”', to: 'j7', set: 'p9_kaset_son', guven: { aras: +1 } },
        { t: 'Kaseti geri sar, bir daha dinle.', to: 'j7', set: 'p9_kaset_dinle' }] },

    j7: { set: 'sokak', mood: 'gergin', on: ['deniz', 'ege'], lines: [
      [N, 'Erguvanlar açtığı gece yokuşta sesler yükseliyor. Telve’nin önünde Deniz ve Ege karşı karşıya duruyor.'],
      ['deniz', 'Sen dört yıl gittin. Ben on bir yıl kaldım. Şimdi gelip bu binayı kurtaran kahraman mı oluyorsun?'],
      ['ege', 'Ben kahraman değilim. Ben sadece bir çizim yaptım. Sen kaldın, evet. Ama kalmak da bir kaçış olabilir, Deniz.'],
      [N, 'İkisi de sana dönüyor. Sokağın pencereleri tek tek aralanıyor; ikizler, Hüsnü Efendi, Nermin Hanım.']],
      ipucu: 'Deniz ve Ege kavga ediyor. Araya girersen birini seçmiş olursun; ya da ikisini de.',
      choices: [
        { t: 'Deniz’in yanına geç.', to: 'j8', set: 'kavga_deniz', guven: { deniz: +1, ege: -1 } },
        { t: 'Ege’nin yanına geç.', to: 'j8', set: 'kavga_ege', guven: { ege: +1, deniz: -1 } },
        { t: '“İkiniz de haklısınız. Ve ikiniz de bu binayı seviyorsunuz.”', to: 'j8', set: 'kavga_aras' }] },

    j8: { set: 'apartman', mood: 'gece', son: true, on: ['husnu'], lines: [
      [N, 'Deniz susuyor, Ege susuyor. Bir pencereden Nermin Hanım’ın sesi geliyor: “Herkes yatsın. Yarın Hıdrellez.”', 'kavga_aras'],
      [N, 'Hıdrellez arifesi. Fırının yanındaki küçük bahçede Saniye Hanım’ın diktiği gül ağacı açmış; Hüsnü Efendi budamış, dallarına kırmızı kurdeleler bağlamış.'],
      ['husnu', 'Yarın gece herkes bir dilek asacak. Saniye Hanım her yıl ağacın dibine bir şey gömerdi. Bir yıl sarı bir mandal gömdü, ikincisini.'],
      [N, 'Gece yarısı pencereni açtığında mandalda üç kâğıt var. Biri eğik yazıyla, biri tebeşir tozlu, biri mimar harfleriyle.'],
      [N, 'Üçünde de aynı cümle: “Yarın gece, gül ağacının altında.”']],
      gelecek: 'Hıdrellez. Bir toplantı, bir gerçek, bir oy ve bir gül ağacına asılacak tek bir dilek.' }
  }
};
