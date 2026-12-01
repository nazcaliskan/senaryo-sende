import { N } from '../_ortak.js';
import { komiser, fehime } from './kadro.js';

// Son Vapur · 1. Sezon · Bölüm 4: "Gözaltı"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: Kadıköy Emniyeti, sorgu odası (sabah) -> koridor (Ece) -> emniyetin önü, sokak (öğle; Metin) -> iskele çay
// bahçesi (manşet, Tarık’ın telefonu, Bora) -> oyuncunun Moda’daki evi (gece; pano) -> kapıda bergamot (bölüm sonu).
// MEKÂNLAR: resmi_daire (Kadıköy Emniyet Müdürlüğü: sorgu odası, koridor), sokak (emniyetin önü, Kadıköy çarşısı),
//   kafe (Kadıköy iskelesinin karşısındaki çay bahçesi; Metin’in sabah altıda açılır dediği yer), apartman (oyuncunun
//   Moda’daki eski apartman dairesi: üçüncü kat, kitap yığınları, duvarda mantar pano, balkondan deniz görünür).
// YENİ KARAKTERLER: komiser (3. bölümden), fehime (Fehime Teyze, emniyette ifade verirken; sahnede).
//   Sahnede olmayanlar: Tarık Abi (Kıyı Haber’in sahibi ve editörü; yalnızca telefonda, anlatıcı aktarır),
//   Av. Suat Demirel (yalnızca anılır).
//
// Önceki bölümlerden okunan bayraklar: teslim_ettin / telefona_baktin / aramalara_baktin, ece_suclandi / ece_sakladin /
//   ece_teslim, metinle_gittin, reddettin / nazliyla_ciktin, komisere_gittin / teslim_oldun / sahne_senin, tanistin,
//   kapiyi_caldin / mesaj_attin, canta, roman_sordun, nazli_yaninda, odayi_aradin.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   feride_anlattin / sadece_saatler / avukat_istedin   sorguda ne anlattın
//   rapor_okudun / foto_baktin / ece_ifade              Komiserin üç dosyasından hangisine baktın
//   anlasma / yazacagim / pazarlik                      Komiserin şartı: zarf birlikte açılacak, yazmayacaksın
//   ece_ozur / ece_sordun4 / ece_gectin                 koridorda Ece
//   metinle_yurudun / eve_kostun / baba_sordun          emniyetin önünde Metin
//   tarik_soz / istifa / uc_gun                         Tarık Abi’nin telefonu
//   bora_ret / bora_soz / bora_kapi_sordun              Bora’nın teklifi
//   pano_nazli / pano_vakif / pano_telefon              panonun ortasına ne iğneledin
//   kapiyi_actin / kapidan_konustun / komiseri_aradin   gece yarısı kapıda Nazlı
// Güven: metin, ece, nazli, komiser (bu bölümden itibaren değişir).

export const cast = { komiser, fehime };

export const bolum4 = {
  start: 'd1',
  nodes: {
    // ---------- Sorgu odası ----------
    d1: { set: 'resmi_daire', bolum: 'Bölüm 4 · Gözaltı', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Bir gece önce bir cinayeti çözmeye çalışıyordun. Bu sabah o cinayetin şüphelisi olarak bir masanın önünde oturuyorsun.'],
      [N, 'Kadıköy Emniyeti. Sorgu odası. Saat sekizi yirmi geçiyor.'],
      [N, 'Oda küçük, duvarları kirli bir yeşile boyanmış. Tavanda tek bir floresan, vapurdakiler gibi titremiyor; sabit, acımasız bir beyazla yanıyor.'],
      [N, 'Masanın üstünde şeffaf bir poşet var. Poşetin içinde siyah, ince, ekranı çatlak bir telefon. Arkasındaki çıkartma okunuyor: Ulubay Yapım.'],
      [N, 'Gece boyunca montunun cebinde yatan telefon. Şimdi bir delil. Bir de senin hakkında bir cümle.'],
      [N, 'Kapı açılıyor. Komiser Feride iki plastik bardakla giriyor. Birini senin önüne koyuyor.'],
      ['komiser', 'Makine çayı. Vapurdakinin yanında içilmez, biliyorum. Ama sıcak.'],
      [N, 'Karşına oturuyor. Şapkasını çıkarıp masanın kenarına koyuyor. Saçı sıkı bir topuz; gece boyunca bir tel bile kımıldamamış.'],
      [N, 'Defterini açıyor. Sayfa dolu. Senin el yazından daha düzenli, senin el yazından daha küçük.'],
      ['komiser', 'Telefonun üstünde üç kişinin parmak izi var. Cemal Ulubay’ın. Sevim Ulubay’ın. Bir de...'],
      [N, 'Bir de senin. Telefonu Sevim’in elinden çektin, mesajlara girdin. Komiser bunu söylerken sesini yükseltmiyor; yalnızca kalemini masaya bırakıyor.', 'telefona_baktin'],
      [N, 'Bir de senin. Arama kaydına baktın, ekranı kaydırdın. Komiser bunu söylerken sesini yükseltmiyor; yalnızca kalemini masaya bırakıyor.', 'aramalara_baktin'],
      [N, 'Bir de kimsenin değil. Telefona dokunmadın; ellerini kaldırdın. Komiser bunu söylerken ilk kez kalemini yere değil, kulağının arkasına koyuyor.', 'teslim_ettin'],
      ['komiser', 'Sizinki çıkmadı. Bunu not ettim. Telefonu cebinize koyan kişi de eldiven giymiş ya da çok dikkatli tutmuş.', 'teslim_ettin'],
      ['komiser', 'Telefona dokunmak suç değil. Aptallık bile değil. Yalnızca benim işimi zorlaştırıyor.', '!teslim_ettin'],
      [N, 'Vapura binmeden önce Cemal Ulubay’ın önüne çıktın. Herkesin önünde. Komiser bunu da biliyor; Bora anlatmış, üç kere.', 'tanistin'],
      [N, 'Saat yirmi üçü yirmi dörtte kapısını çaldın. Kemal Usta görmüş. Komiser bunu da biliyor.', 'kapiyi_caldin'],
      [N, 'Saat yirmi üçü yirmi dörtte ona mesaj attın. Mesajın Cemal’in telefonunda, okunmuş, iki mavi tikle. Komiser bunu da biliyor.', 'mesaj_attin'],
      ['komiser', 'Size bir şey soracağım ve cevabınız bu dosyanın kalınlığını belirleyecek.'],
      ['komiser', 'Bu gece ne gördünüz? Ne düşündünüz değil. Ne gördünüz.'],
      [N, 'Çay bardağı avucunda yumuşuyor. Dışarıda koridordan bir telsiz cızırtısı geçiyor, bir kapı çarpıyor.'],
      [N, 'Elinde saatler var, bir koku, bir işaret. Bir de adı söylenmemiş bir şüphe. Ne kadarını vereceksin?']],
      ipucu: 'Bir komisere her şeyi anlatmak seni ona yaklaştırır ama seni de onun hikâyesine yazar. Susmak seni korur; yalnız da bırakır.',
      choices: [
        { t: 'Her şeyi anlat. Saatleri, kokuyu, noktalı virgülü. Ve aklındaki ismi.', to: 'd2a', set: 'feride_anlattin', guven: { komiser: +1 }, toast: 'Komiser Feride kalemini bıraktı ve yalnızca dinledi.' },
        { t: 'Yalnızca saatleri anlat. İsim verme.', to: 'd2b', set: 'sadece_saatler' },
        { t: '“Avukatım gelmeden konuşmayacağım.”', to: 'd2c', set: 'avukat_istedin', guven: { komiser: -1 }, toast: 'Komiser defterini kapattı.' }] },

    d2a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Anlatıyorsun. Karaköy. Kalası geçen yedi yolcu. Yirmi üçü yirmi ikide götürülen çay.'],
      [N, 'Yirmi üçü yirmi sekizde lavaboya giden bir kadın ve ıslak dönen saçları. Yirmi üçü ellide bir noktalı virgül.'],
      [N, 'Sonra bir isim söylüyorsun. Sesin, söylemeden önce bir an duruyor; bir kalemin kâğıttan kalkıp beklemesi gibi.'],
      [N, 'Nazlı Erk.'],
      [N, 'Komiser hiçbir şey yazmıyor. Kalemini masaya koymuş, ellerini birleştirmiş, seni dinliyor. Gözleri bir kere bile saatine kaymıyor.'],
      ['komiser', 'Babası bu vapurun kaptanıymış. Kızı her perşembe arkasından binermiş. Romanı çalınmış.'],
      ['komiser', 'Dün gece de bir vakfın başkanı olacağını öğrendi. Önünde milyonlar duran bir kadın neden o milyonları verecek adamı öldürsün?'],
      [N, 'Bunu sana soruyor ama sana sormuyor. Kendine soruyor. Sesi bir an yumuşuyor, bir an sertleşiyor.'],
      ['komiser', 'Bilmiyordu, diyeceksiniz. Yüzünü gördüm. Gerçekten bilmiyordu.'],
      ['komiser', 'O zaman güdüsü para değil. Başka bir şey. Neydi?'],
      [N, 'Ad, diyorsun. Bir romanın kapağındaki ad.'],
      [N, 'Komiser uzun uzun yüzüne bakıyor. Sonra defterini açıp tek bir kelime yazıyor. Görmüyorsun ne yazdığını.'],
      ['komiser', 'Bir ad için kimse öldürmez, derdim. Yirmi yıldır bu işi yapıyorum; artık demiyorum.']],
      next: 'd3' },

    d2b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Saatleri anlatıyorsun. Yalnızca saatleri. Kimin ne yaptığını değil, neyin ne zaman olduğunu.'],
      [N, 'Yirmi üçü on beş, kapı içeriden kilitlenir. Yirmi üçü yirmi iki, çay. Yirmi üçü yirmi sekiz, fırtına.'],
      [N, 'Yirmi üçü otuz sekiz, motor durur. Yirmi üçü elli, iki telefona aynı mesaj. Gece yarısını beş geçe, bir tepsinin yere düşüşü.'],
      [N, 'Komiser yazıyor. Senin söylediğin her saatin yanına başka bir saat yazıyor; başkalarının ifadesinden.'],
      [N, 'Bazen iki saat birbirini tutuyor, bazen tutmuyor. Tutmayan yerlerde kalemini durdurup sana bakıyor.'],
      ['komiser', 'Kimin adını söylemiyorsunuz? Söylemediğiniz bir ad var. Yüzünüzden okunuyor.'],
      [N, 'Bir şey söylemiyorsun. Gazeteciliğin ilk dersi: sus, karşındaki sessizliği doldurur.'],
      [N, 'Komiser Feride bu dersi senden önce almış. O da susuyor. Sessizlik iki kişilik bir masada uzun sürüyor.'],
      ['komiser', 'Peki. Kanıtı olmayan adı söylememek bir erdemdir. Ya da bir taktik.'],
      ['komiser', 'Hangisi olduğunu sonra anlarım.']],
      next: 'd3' },

    d2c: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, '“Avukatım gelmeden konuşmayacağım” diyorsun. Cümle odada büyüyor, duvara çarpıp geri dönüyor.'],
      [N, 'Komiser defterini kapatıyor. Kızgın değil. Hayal kırıklığına uğramış da değil. Yalnızca beklediği bir şeyin olduğunu gören biri gibi.'],
      ['komiser', 'Hakkınız. Avukatınız var mı?'],
      [N, 'Yok. Kıyı Haber’in avukatı yok; Kıyı Haber’in bir odası, iki bilgisayarı ve Tarık Abi var. Bunu söylemiyorsun.'],
      ['komiser', 'Baro birini yollar. Öğleden önce gelmez. Bu arada siz burada oturursunuz, ben de dışarıda başkalarını dinlerim.'],
      ['komiser', 'Ve bu vapurdaki herkes size dair bir şey söyleyecek. Siz kendinize dair hiçbir şey söylemeyeceksiniz.'],
      [N, 'Kalkıyor. Kapıda duruyor.'],
      ['komiser', 'Bir şey söyleyeyim mi? Suçlular genelde ilk soruda avukat ister. Masumlar üçüncü soruda.'],
      ['komiser', 'Siz ilkinde istediniz. Bu bir şey kanıtlamaz. Ama not ederim.'],
      [N, 'Kapı kapanıyor. Bir saat geçiyor. Kimse gelmiyor. Sonra kapı yeniden açılıyor; Komiser elinde üç dosyayla dönüyor, avukat yok.'],
      ['komiser', 'Baro meşgul. Ben de meşgulüm. Konuşmayın; yalnızca bakın. Bakmak hakkınızı ihlal etmez.']],
      next: 'd3' },

    d3: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser masaya üç dosya koyuyor. Kartonları solmuş, köşeleri kıvrık. Birinin üstünde kırmızı kalemle bir saat yazıyor, birinin üstünde bir fotoğraf numarası, birinin üstünde bir isim.'],
      ['komiser', 'Size bir şey göstereceğim. Neden gösterdiğimi sormayın; ben de bilmiyorum.'],
      ['komiser', 'Belki yirmi yıldır bu masada oturanların hiçbiri bu dosyaları benden önce görmeyi istemedi. Siz istiyorsunuz. Gözünüzden belli.'],
      [N, 'Birinci dosya: telefon inceleme raporu. Cemal Ulubay’ın telefonundan çıkan her şey, satır satır.'],
      [N, 'İkinci dosya: olay yeri fotoğrafları. Birinci Mevki, ışıkta, yakından. Ödül, halı, masa.'],
      [N, 'Üçüncü dosya: bir ifade tutanağı. Üstünde bir ad: Ece Dalgıç. Saat dördü kırk geçe alınmış.'],
      [N, 'Planlandı: 23.31. O satırı zaten gördün. Birinci dosya senin için yeni bir şey söylemeyebilir.', 'telefona_baktin'],
      [N, 'Ece’nin sandalda, brandanın altında sana anlattıkları aklında. Ama polise ne anlattığını bilmiyorsun.', 'ece_sakladin'],
      ['komiser', 'Birine bakın. Hepsine bakmanıza izin veremem; ben bile hepsine bakmaya korkuyorum.'],
      [N, 'Bunu söylerken yüzü oynamıyor. Şaka mı, itiraf mı, anlayamıyorsun. Galiba ikisi.']],
      ipucu: 'Her dosya başka bir kapıyı aralar. Bir saat, bir iz, bir ses; hangisi senin elinde eksikse onu seç.',
      choices: [
        { t: 'Telefon raporunu aç.', to: 'd3a', set: 'rapor_okudun', delil: 'zamanli' },
        { t: 'Olay yeri fotoğraflarına bak.', to: 'd3b', set: 'foto_baktin', delil: 'pecete' },
        { t: 'Ece’nin ifadesini oku.', to: 'd3c', set: 'ece_ifade', delil: 'bergamot', guven: { ece: +1 } }] },

    d3a: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Rapor on iki sayfa. Saatler, numaralar, mesajlar. Cemal Ulubay’ın son gecesi bir tablonun satırlarına dökülmüş.'],
      [N, 'Yirmi üçü yirmi iki: giden arama. Rehberde tek harf: N. İki dakika on saniye.'],
      [N, 'Yirmi üçü yirmi dört: gelen mesaj. Senin mesajın. Okundu.', 'mesaj_attin'],
      [N, 'Yirmi üçü otuz bir: bir uygulama açılmış, bir mesaj yazılmış, bir zaman seçilmiş.'],
      [N, 'Planlandı: 23.31. Gönderildi: 23.50. İki alıcı: Sevim. N.'],
      [N, 'Yirmi üçü otuz birden sonra telefonun ekranı bir daha açılmamış. Ne bir arama, ne bir dokunuş. On dokuz dakika boyunca karanlık bir ekran.'],
      [N, 'Sonra yirmi üçü ellide kendi kendine uyanmış, mesajı yollamış ve yine kararmış.'],
      [N, 'Bir şey daha: Telefonun ekran kilidi yok. Yıllardır yokmuş. Komiser parmağıyla o satırın altını çiziyor.'],
      ['komiser', 'Kilitsiz bir telefon. Bir masanın üstünde. Odaya giren herkes onu kullanabilirdi.'],
      ['komiser', 'Ölü bir adam, ölümünden yirmi dakika sonra mesaj yolluyor. Ya kendisi kurdu ya da başkası. Kendisi kurduysa neden noktalı virgül koydu?'],
      [N, 'Bu soruyu sana sormuyor. Ama noktalı virgülü ondan önce sen söylemiştin. Gözleri sana dönüyor.', 'feride_anlattin'],
      [N, 'Raporu kapatıyorsun. On dokuz dakika. Bir ölüyü yaşatmak için yeter.']],
      next: 'd4' },

    d3b: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Fotoğraflar ışıkta, bütün çirkinlikleriyle. Gece göremediğin şeyleri şimdi görüyorsun.'],
      [N, 'Halının üstünde Cemal Ulubay’ın bir eli; parmakları masanın ayağına doğru uzanmış. Bir yüzük, bir saat. Saat durmamış.'],
      [N, 'Bronz vapur ödülü. Yakın çekim. Kaidesinin köşesinde koyu bir leke.'],
      [N, 'Sonra çok yakın bir çekim daha. Kaidenin pürüzlü pirinç yüzeyinde beyaz, incecik iplikler. Pamuk gibi, kâğıt gibi.'],
      ['komiser', 'Peçete. Kâğıt peçete. Biri ödülü silmiş. Ödülün üstünde tek bir parmak izi yok; Cemal Ulubay’ınki bile yok.'],
      ['komiser', 'Kendi ödülüne dokunmayan bir yapımcı. Olur mu? Olmaz. Geçen ay aldı; herkese gösteriyordu.'],
      [N, 'Peçete. Sobanın yanında, ıslak boynunu bir peçeteyle silen bir kadın. Peçeteyi dört kere katlayıp kenarlarını tırnağıyla bastırıp cebine koyuşu.', 'nazli_yaninda'],
      [N, 'Peçete. Uzaktan gördüğün bir kadın, ensesini silip peçeteyi dikkatle katlayıp cebine koyuyordu.', '!nazli_yaninda'],
      [N, 'Fotoğrafı bir süre elinde tutuyorsun. Komiser seni izliyor.'],
      ['komiser', 'Bir şey mi hatırladınız?'],
      [N, 'Hatırladığın şeyi söylersen bir peçete bir kadına dönüşecek. Söylemezsen bir peçete bir peçete olarak kalacak.'],
      [N, 'Komiser fotoğrafı elinden alıyor. Yerine koyuyor. Cevabını beklemiyor; yüzünden okumuş.']],
      next: 'd4' },

    d3c: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Tutanak üç sayfa. Ece’nin sözleri bir memurun düz cümlelerine çevrilmiş; yine de arasından onun sesi duyuluyor.'],
      [N, '“Yirmi üçü yirmide güverte kapısından girdim. Sözleşmem için yalvardım. Bardağı devirdim. Çıktığımda sağdı.”'],
      [N, '“Karanlıkta küpemi bulmak için yedek anahtarı aldım. İçeride biri daha vardı. Masanın yanında. Kâğıt hışırtısı.”'],
      [N, '“Yüzünü görmedim. Kokusunu aldım. Bergamot. Acı, keskin.”'],
      [N, 'Son satırın altında memurun notu: “İfade veren bu kokuyu daha önce bir yerden bildiğini, ama nereden bildiğini hatırlamadığını söyledi.”'],
      [N, 'Hatırlıyor. Sana söyledi; güvertede, koridorun ucunda. Nazlı Abla’nın parfümü. Ama polise söylememiş.', 'delil_bergamot'],
      [N, 'Ece’yi salonun ortasında herkese gösterdin. Ama ifadesinde senin adın yok. Hiçbir yerde. Seni anmamış bile.', 'ece_suclandi'],
      ['komiser', 'Bu kız ya çok iyi bir oyuncu ya da gerçekten korkmuş. Ben ikisinin farkını yirmi yıldır öğrenmeye çalışıyorum.'],
      ['komiser', 'Bergamot. Siz bu kokuyu bir yerden biliyor musunuz?'],
      [N, 'Ece’nin söylemediği adı sen söylersen, onun yerine sen konuşmuş olursun. Komiser sana bakıyor, bekliyor.'],
      [N, 'Tutanağı kapatıyorsun. Kapatmadan önce son sayfadaki imzaya bakıyorsun. Ece adının ilk harfini öyle büyük yazmış ki, geri kalanı küçücük kalmış.']],
      next: 'd4' },

    d4: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser dosyaları topluyor. Üst üste koyuyor, kenarlarını masaya vurarak hizalıyor. Sonra ellerini dosyaların üstüne koyuyor.'],
      ['komiser', 'Sizi bırakacağım. Adli kontrol. Haftada iki gün imza, yurt dışına çıkış yok.'],
      ['komiser', 'Telefon cebinizden çıktı ama bu bir şey kanıtlamaz. Savcı da öyle düşünüyor. Şimdilik.'],
      ['komiser', 'Bir şey daha var. Avukat Suat Demirel’in elinde bir zarf duruyor. Üstünde sizin için yazılmış bir cümle.'],
      [N, 'Bana bir şey olursa, perşembe gecesi vapurdaki gazeteciye verin. Sevim’in iskelede tekrarladığı cümle aklına geliyor.'],
      ['komiser', 'Savcılık zarfı yarın sabah açtıracak. Avukatın bürosunda. Siz de orada olacaksınız; muhatap sizsiniz.'],
      ['komiser', 'Benim şartım şu: O zarfta ne yazıyorsa, ben izin vermeden tek kelimesi bir sitede çıkmayacak.'],
      [N, 'Sesi sakin. Pazarlık eden birinin değil, bir kural koyan birinin sesi.'],
      [N, 'Ama gözleri pazarlık ediyor. Bu kadını yirmi yıldır gazeteciler yakmış olmalı. Ya da yakmaya çalışmış.'],
      [N, 'Altı aydır bu adam hakkında yazıyorsun. Ve şimdi o adam sana, ölmeden bir gün önce, bir şey yazmış.']],
      ipucu: 'Komisere söz verirsen kapılar açılır ama kalemin bağlanır. Söz vermezsen kalemin serbest kalır; kapılar da kapanır.',
      choices: [
        { t: '“Söz veriyorum. Sizin izniniz olmadan tek kelime yok.”', to: 'd4a', set: 'anlasma', guven: { komiser: +1 }, toast: 'Komiser Feride elini uzattı. Sıkı bir el.' },
        { t: '“Ben gazeteciyim. Gerçeği yazarım; ne zaman yazacağıma ben karar veririm.”', to: 'd4b', set: 'yazacagim', guven: { komiser: -1 }, toast: 'Komiser bir şey demedi. Yalnızca not aldı.' },
        { t: '“Yazmam. Ama zarfın bir kopyası bende kalacak.”', to: 'd4c', set: 'pazarlik', toast: 'Komiser ilk kez gülümsedi. Çok kısa.' }] },

    d4a: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Elini uzatıyor. Sıkıyorsun. Eli kuru, sıcak, kısa tırnaklı. Bir saniye fazla tutuyor; tartar gibi.'],
      ['komiser', 'İyi. Ben de size bir şey vereyim, karşılıklı olsun.'],
      ['komiser', 'Kaptan Hayri seyir defterini bize verdi. Bir sayfası eksik. Perşembe gecesinin sayfası değil; ondan sonraki.'],
      ['komiser', 'Yırtılmış. Kenarı düzgün değil; aceleyle. Kendisine sordum. “Çay döktüm, attım” dedi.'],
      [N, 'Kırk yıldır her şeyi yazan bir adam bir sayfayı çay döktü diye atar mı? Komiser bunu söylemiyor. Yüzünden okuyorsun.'],
      ['komiser', 'Bunu size neden söyledim, bilmiyorum. Belki siz de onun yüzüne bakıp yalan söyleyip söylemediğini anlarsınız.']],
      next: 'd5' },

    d4b: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser kalemini bir an havada tutuyor. Sonra defterine bir şey yazıyor. Kısa.'],
      ['komiser', 'Haklısınız. Siz gazetecisiniz. Ben de polisim.'],
      ['komiser', 'Siz ne zaman yazacağınıza karar verirsiniz. Ben de ne zaman size bir şey anlatacağıma karar veririm.'],
      ['komiser', 'Şimdilik cevabım: hiçbir zaman.'],
      [N, 'Kapıyı açıp koridordaki memura sesleniyor. İmza kâğıtları, adli kontrol tutanağı. Sesinde kızgınlık yok; yalnızca bir kapının kapanma sesi.'],
      [N, 'Masadan kalkarken bir an duruyor. “Yine de zarf açılırken orada olacaksınız” diyor. “Bu sizin hakkınız. Benim değil.”']],
      next: 'd5' },

    d4c: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiserin dudağının kenarı bir milim kalkıyor. Bu gece boyunca gördüğün en büyük gülümseme bu olabilir.'],
      ['komiser', 'Pazarlık. Gazeteciler pazarlık etmez, alır; polisler pazarlık etmez, verir. Siz ikisi de değilsiniz.'],
      ['komiser', 'Peki. Kopyası sizde kalsın. Ama o kopyayı bir kasaya koyacaksınız, masanıza değil.'],
      [N, 'Defterine yazıyor. Sonra sayfayı çevirip sana gösteriyor. Altında senin adın ve bir çizgi; imza yeri.'],
      [N, 'İmzalıyorsun. Bir dakika önce bir şüpheliydin. Şimdi bir anlaşmanın tarafısın. Bu odada iki şey arasındaki mesafe bir imza.']],
      next: 'd5' },

    // ---------- Koridor ----------
    d5: { set: 'resmi_daire', mood: 'gece', on: ['ece', 'fehime'], lines: [
      [N, 'Koridor uzun, linolyum, bir hastane koridoru gibi kokuyor. Duvar boyunca plastik sandalyeler. Birinde Fehime Teyze oturuyor, filesi kucağında.'],
      [N, 'Sana el sallıyor. “Evladım, sen de mi? Bana dört saattir aynı şeyi soruyorlar. Ben uyuyordum diyorum, inanmıyorlar.”'],
      [N, 'Bir mandalina uzatıyor. Alıyorsun. Kabuğu hâlâ serin.'],
      [N, '“Uyuyordum” diyor bir daha, sana değil, mandalinaya. “Kırk yıldır o vapurda uyurum. Kimse inanmaz.” Gözlerini kapatıyor ama kapatmadan önce bir an sana bakıyor; çok uyanık bir bakış.'],
      [N, 'Koridorun ucunda bir kapı açılıyor. Ece çıkıyor. Bir memurun yanında, montunun kolları ellerinin üstüne çekilmiş.'],
      [N, 'Sarı saçları kurumuş, topuz yapılmış, yine dağılmış. Yüzünde makyaj yok. Yirmi altı yaşından daha genç görünüyor.'],
      [N, 'Seni görünce adımları yavaşlıyor. Gözleri seninkileri buluyor ve bir an orada kalıyor.'],
      [N, 'Sen de, diye fısıldamıştı. Şimdi o iki kelimeyi yeniden söyleyecekmiş gibi duruyor. Söylemiyor. Yalnızca çenesini kaldırıyor.', 'ece_suclandi'],
      [N, 'Sandalın içinde, brandanın altında, ona montunu vermiştin. Şimdi bakışında bir teşekkür var, bir de korku; senin için.', 'ece_sakladin'],
      [N, 'Kaptana seslenmiştin. Bağırmıştın: “Buldum!” Ece bunu unutmamış ama yüzünde kin yok; yalnızca yorgunluk.', 'ece_teslim'],
      [N, 'Memur onu imza masasına götürüyor. Bırakılıyor. Senin gibi. Adli kontrol, senin gibi.'],
      [N, 'İmzasını atıyor; ilk harfi kocaman, gerisi küçücük. Sonra döner kapıya doğru yürüyor. Yanından geçecek.']],
      ipucu: 'Ece’ye ne dediğin, bu şehirde yanında kimin duracağını belirleyecek. Bir yalnızlık bazen bir cümleyle biter.',
      choices: [
        { t: 'Önüne geç: “Özür dilerim. Vapurda. Her şey için.”', to: 'd5a', set: 'ece_ozur', guven: { ece: +1 }, toast: 'Ece durdu.' },
        { t: '“Polise bergamotu neden söylemedin?”', to: 'd5b', set: 'ece_sordun4' },
        { t: 'Yol ver. Bir şey deme.', to: 'd5c', set: 'ece_gectin', guven: { ece: -1 }, toast: 'Ece kapıdan çıktı, dönmedi.' }] },

    d5a: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Önüne geçiyorsun. Özür diliyorsun. Cümle beklediğinden kısa çıkıyor; daha uzun olsun istiyorsun ama uzatacak kelime bulamıyorsun.'],
      [N, 'Ece bir süre sana bakıyor. Sonra gözleri doluyor ve sinirleniyor, çünkü gözlerinin dolmasını istemiyor.'],
      ['ece', 'Özür. Vapurda herkes özür diliyordu. Sen bir şey yapmadın ki.', '!ece_suclandi'],
      ['ece', 'Kâğıdı okudun. Herkesin önünde. Ben de olsam okurdum belki. Bilmiyorum.', 'ece_suclandi'],
      ['ece', 'Bu sabah menajerim aradı. Platform sözleşmeyi askıya almış. “Soruşturma bitene kadar.” Bitene kadar.'],
      ['ece', 'Bitmezse? Ben yirmi altı yaşındayım. İki yıl beklemek bana yirmi yıl gibi geliyor.'],
      [N, 'Burnunu çekiyor, montunun koluyla siliyor. Sonra gülüyor; ağlayan birinin gülüşü.'],
      ['ece', 'Bak. Sen bu işi çözeceksin, değil mi? Yüzünden belli. Bırakmayacaksın.'],
      ['ece', 'Ben de bırakmayacağım. Numaramı al. Bir şey lazım olursa ara. Gece de olsa.'],
      [N, 'Telefonunu alıp numarasını kendisi yazıyor. Kaydederken adını “Ece” değil, “Sandal” yazıyor.', 'ece_sakladin'],
      [N, 'Telefonunu alıp numarasını kendisi yazıyor. Kaydederken adını yazmıyor; yalnızca bir yıldız koyuyor.', '!ece_sakladin']],
      next: 'd6' },

    d5b: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Soruyu sesini alçaltarak soruyorsun. Memur birkaç adım ötede, telefonuna bakıyor.'],
      [N, 'Ece’nin yüzü bir an kapanıyor. Sonra açılıyor; kızgın bir açılış.'],
      ['ece', 'Ne söyleyecektim? Bir parfüm. Bir koku. Yirmi yıldır bana ablalık yapan bir kadının kokusu.'],
      ['ece', 'Polise “Nazlı Abla” desem, ilk sorulacak şey ne biliyor musun? “Sen o odada ne arıyordun?” Ben o odadaydım. O değil, ben.'],
      ['ece', 'Koku bir delil değil. Ben bir deliliğim. Küpem, çizmem, rujum. Hepsi benim.'],
      [N, 'Sesi titriyor ama kırılmıyor. Bir sahneyi yüz kere prova etmiş birinin, sahneyi ilk kez gerçekten oynaması gibi.'],
      ['ece', 'Hem belki yanılıyorum. Belki herkes bergamot sürüyordur. Belki o koku başka birinin.'],
      ['ece', 'Ben kimseyi asmak istemiyorum. Bana yaptıklarını bir başkasına yapmak istemiyorum.'],
      [N, 'Bunu söylerken sana bakmıyor. Ama cümle senin için. Vapurdaki salonun ortası için.', 'ece_suclandi'],
      [N, 'Kapıya yürüyor. Döner kapının içinde bir an dönüp sana bakıyor. Cam onu ikiye bölüyor; yarısı içeride, yarısı sokakta.']],
      next: 'd6' },

    d5c: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Kenara çekiliyorsun. Ece yanından geçiyor. Omzu omzuna değmiyor; aradaki boşluğu ikiniz de dikkatle koruyorsunuz.'],
      [N, 'Döner kapı dönüyor. Ece dışarıda. Sokağın gürültüsü bir an içeri doluyor, sonra kapı onu da alıp götürüyor.'],
      [N, 'Fehime Teyze mandalinasını soyarken sana bakıyor. Kabuğu filesine koyuyor.'],
      [N, '“Kızcağız” diyor. “Bütün gece kimse onun yanına oturmadı.” Bu bir sitem mi, bir gözlem mi, anlamıyorsun.'],
      [N, 'Belki ikisi. Fehime Teyze’nin cümleleri öyle; kabuğu ayrı, içi ayrı.']],
      next: 'd6' },

    // ---------- Emniyetin önü ----------
    d6: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Döner kapıdan çıkıyorsun. Öğle güneşi gözlerini alıyor. Bir gece ve bir sabah boyunca gün ışığı görmemişsin; şehir çok parlak, çok gürültülü, çok normal.'],
      [N, 'Kadıköy. Bir simitçi, bir dolmuş kuyruğu, telefonuna bağıran bir adam. Kimse dün gece bir vapurda bir adamın öldüğünü bilmiyor gibi.'],
      [N, 'Merdivenin dibinde, kaldırıma oturmuş biri var. Lacivert tulumunun üstüne eski bir mont geçirmiş. Yanında bir poşet.'],
      [N, 'Metin. Seni görünce kalkıyor. Poşet elinde, ne yapacağını bilmeden.'],
      ['metin', 'Simit. Sabah aldım. Soğudu tabii. Dört saattir buradayım.', 'metin>=3'],
      ['metin', 'Sen içerideydin, ben dışarıdaydım. Kaptan beni vapurdan yolladı, “git uyu” dedi. Uyuyamadım.', 'metin>=3'],
      ['metin', 'Kemal Abi’nin ifadesi bitince onu evine bıraktım. Sonra buraya geldim. Neden geldim, bilmiyorum.', 'metin<3'],
      ['metin', 'Yani biliyorum. Bir şey soracaktım. Unuttum.', 'metin<3'],
      [N, 'Makine dairesine inen merdivende elini tutmuştun. On dört basamak. Elinin sıcaklığını hâlâ hatırlıyorsun; bu sabah da aynı sıcaklıkla sana simit uzatıyor.', 'metinle_gittin'],
      [N, 'Kadıköy’de, iskelenin karşısındaki çay bahçesinde bir çay sözü vermişti. Sabah altıda açar. Saat on iki. Altı saat geç kaldın.', 'reddettin'],
      [N, 'Güvertede Nazlı’yla tek başına kaldığını biliyor. “Bir daha tek başına çıkma” demişti. Şimdi yüzünde o cümlenin gölgesi var.', 'nazliyla_ciktin'],
      [N, 'Simidi alıyorsun. Soğuk, sert, susamları dökülüyor. Bu gece yediğin ilk şey.'],
      ['metin', 'Vapuru polis mühürledi. Karaköy’de bekliyor. Şirket “bakım” diyor, Kaptan “cenaze” diyor.'],
      ['metin', 'Kaptan bu sabah bir şey dedi bana. “Ben o kıza yirmi yıl bakmadım. Dün gece baktım.” Başka bir şey demedi.'],
      [N, 'Metin bunu söyleyip susuyor. Sen de susuyorsun. O kız kim, ikiniz de biliyorsunuz.'],
      [N, 'Telefonunun ekranı titriyor. Bildirimler. Onlarca. Henüz bakmıyorsun.']],
      ipucu: 'Metin’le biraz yürürsen bu şehir sana daha yumuşak gelecek. Eve koşarsan hikâyeye yetişeceksin. Babasını sorarsan bir kapı aralanır ama başka biri kapanır.',
      choices: [
        { t: '“Yürüyelim. İskeleye kadar. Çayı şimdi içeriz.”', to: 'd7', set: 'metinle_yurudun', guven: { metin: +1 }, toast: 'Metin poşeti katladı, cebine koydu. Gülümsedi.' },
        { t: '“Sağ ol. Eve gitmem lazım; yazmam lazım.”', to: 'd6b', set: 'eve_kostun', guven: { metin: -1 }, toast: 'Metin başını salladı. Poşeti sana verdi.' },
        { t: '“Baban o vapurda tayfaymış. Yirmi yıl önce. O gece de orada mıydı?”', to: 'd6c', set: 'baba_sordun', toast: 'Metin’in yüzünden bir şey geçti.' }] },

    d6b: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Teşekkür ediyorsun. Yazman gerektiğini söylüyorsun. Sesin kendi kulağına bile bahane gibi geliyor.'],
      [N, 'Metin bir şey demiyor. Poşeti sana veriyor; içinde iki simit daha.'],
      ['metin', 'Peki. Yaz. Ama doğrusunu yaz.'],
      ['metin', 'İskele karşısındaki çay bahçesi. Bilirsin artık.'],
      [N, 'Taksiye biniyorsun. Arka camdan bakıyorsun. Metin kaldırımda duruyor, ellerini montunun cebine sokmuş.'],
      [N, 'Taksi köşeyi dönmeden fikrini değiştiriyorsun. Şoföre iskeleye gitmesini söylüyorsun. Eve gitmeden önce bir çay. Yalnız.'],
      [N, 'Yalnız içilen çay da çaydır. Ama iki şekeri kendin atıyorsun; tadı biraz eksik.']],
      next: 'd7' },

    d6c: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Metin’in yüzü bir an kapanıyor. Bir kapının, rüzgârda değil, birinin eliyle kapanışı gibi.'],
      ['metin', 'Babam mı? Kim söyledi?'],
      [N, 'Kendisi söylemişti. Makine dairesinde, karanlıkta. “Babam bu vapurda tayfaydı.”', 'metinle_gittin'],
      [N, 'Mürettebat odasının duvarında bir fotoğraf vardı. Bir kaptan, bir kız çocuğu. Tayfaları sormak senin işin.', 'odayi_aradin'],
      ['metin', 'Tayfaydı. On iki yıl. Rıza Kaptan’ın yanında.'],
      ['metin', 'O gece... o gece ben de vapurdaydım. On yaşındaydım. Babam beni yanına almıştı, cuma okul yoktu.'],
      [N, 'Duruyor. Bir şey söyleyecek, söylemiyor. Bu gece bunu kaçıncı kez yaptığını saymayı bırakmıştın; şimdi yeniden saymaya başlıyorsun.'],
      ['metin', 'Kaptanın düştüğünü görmedim. Bir şey gördüm ama. Sonra anlatırım.'],
      ['metin', 'Ya da hiç anlatmam. Bilmiyorum. Babam yaşıyor; ona sor.'],
      [N, 'Elleriyle simit poşetini buruşturuyor. Sonra fark edip düzeltiyor.'],
      ['metin', 'Gel. Çay. Bu konuyu da orada kapatırız.'],
      [N, 'Kapatırız. Kapatmak istediği bir konu. Bunu defterine yazmıyorsun ama aklının bir köşesine iğneliyorsun.']],
      next: 'd7' },

    // ---------- İskele çay bahçesi ----------
    d7: { set: 'kafe', mood: 'safak', on: ['metin'], lines: [
      [N, 'İskelenin karşısındaki çay bahçesi. Plastik sandalyeler, sarı masa örtüleri, martılar. Kadıköy vapuru yanaşıyor, insanlar kalası koşarak iniyor.'],
      [N, 'Vapurun adı başka: Nilüfer Hanım değil. Yine de kalası her inen kişi sana bir an tanıdık geliyor.'],
      [N, 'Garson iki bardak çay koyuyor. Metin senin bardağının yanına iki şeker diziyor, kendisininkine hiç koymuyor.', 'metinle_yurudun'],
      [N, 'Gülüyorsun. Bu sefer şekerleri o mu dizdi, sen mi istedin, hatırlamıyorsun; ama iki tane.', 'metinle_yurudun'],
      [N, 'Masada yalnızsın. Garson tek bardak çay koyuyor. Sen iki şeker atıyorsun. Karşındaki sandalye boş; bir martı gelip arkalığına konuyor.', 'eve_kostun'],
      [N, 'Sonra telefonunun ekranına bakıyorsun. Bildirimler. Yüz yirmi yedi.'],
      [N, 'En üstte bir haber sitesinin başlığı. Kıyı Haber değil. Daha büyük, daha gürültülü bir site.'],
      [N, '“Son vapurda cinayet: Cemal Ulubay’ı takip eden gazeteci gözaltında.” Altında senin fotoğrafın.'],
      [N, 'Fotoğraf eski. Bir basın toplantısında, elinde ses kaydedici, Cemal Ulubay’a bir şey soruyorsun. Arkada Cemal’in yüzü bulanık, seninki net.'],
      [N, 'Altında yorumlar. Okumuyorsun. Okumamaya çalışıyorsun; gözün yine de birkaçını yakalıyor.'],
      ['metin', 'Bakma onlara. Kimse senin yüzünü tanımıyor. Ben de tanımıyordum, iskelede. Bir kere gördüm, şimdi tanıyorum.', 'metin>=3'],
      [N, 'Telefon çalıyor. Ekranda: Tarık Abi.'],
      [N, 'Kıyı Haber’in sahibi. Editörü. Muhasebecisi. Bazen de çaycısı. Altı aydır dosyanı ona anlatıyorsun; altı aydır “sabret” diyor.'],
      [N, 'Açıyorsun. Tarık Abi bağırmıyor. Bu, bağırmasından daha kötü.'],
      [N, '“Reklam veren iki şirket aradı. Avukatları aradı. Ulubay Yapım’ın avukatları aradı. Herkes aradı, sen hariç.”'],
      [N, '“Seni bir süre izne çıkarıyorum. Ücretli. Şimdilik. Senin için de iyi olur. Ne dersin?”']],
      ipucu: 'Tarık Abi’ye ne söylediğin, bu dosyanın senin adınla mı, başkasının adıyla mı yazılacağını belirler.',
      choices: [
        { t: '“Abi, bana güven. Gerçek haberi ben yazacağım. Senin sitende.”', to: 'd7a', set: 'tarik_soz', toast: 'Tarık Abi uzun uzun sustu. Sonra “Peki” dedi.' },
        { t: '“İzin değil, istifa ediyorum. Seni bu işe karıştırmam.”', to: 'd7b', set: 'istifa', guven: { metin: +1 }, toast: 'Bir kapı kapandı. Metin elini masanın üstüne, seninkinin yanına koydu.' },
        { t: '“Üç gün ver. Üç gün sonra ya bir haber ya bir istifa.”', to: 'd7c', set: 'uc_gun', toast: 'Tarık Abi: “Üç gün. Dördüncü gün yoksun.”' }] },

    d7a: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Tarık Abi bir süre hiçbir şey demiyor. Hattın öbür ucunda bir çakmak sesi. Yıllardır bıraktığını söylüyor.'],
      [N, '“Peki” diyor sonunda. “Yaz. Ama kanıtla yaz. Yarım haber, haber değildir; dedikodudur. Biz dedikodu sitesi değiliz.”'],
      [N, '“Biz her şey sitesiyiz ama dedikodu sitesi değiliz.” Bunu söylerken güldüğünü duyuyorsun. On yıllık bir gülüş, yorgun.'],
      [N, 'Telefonu kapatıyorsun. Bir söz verdin. Komisere de bir söz vermiştin; ikisi aynı masada nasıl oturacak, şimdilik bilmiyorsun.', 'anlasma'],
      [N, 'Telefonu kapatıyorsun. Bir söz verdin. Kalemin hâlâ senin; Komiserin sana kapıları kapattığını biliyorsun.', 'yazacagim'],
      [N, 'Telefonu kapatıyorsun. Bir söz verdin. Kasada duracak bir kopya, sitede duracak bir haber. Arada bir imza.', 'pazarlik']],
      next: 'd8' },

    d7b: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'İstifa ediyorsun. Cümle ağzından çıkarken kendi sesini tanımıyorsun.'],
      [N, 'Tarık Abi bir süre hiçbir şey demiyor. Sonra “Saçmalama” diyor. Sonra “Peki” diyor. Sonra yine “Saçmalama.”'],
      [N, '“Bilgisayarın masanda duruyor” diyor sonunda. “Ben kimseyi oturtmuyorum. Haberin olsun.” Telefonu kapatıyor.'],
      [N, 'Ellerin masanın üstünde. Bir işin yok artık. Bir basın kartın var ama arkasında yazan site seni artık tanımıyor.'],
      [N, 'Metin elini masanın üstüne koyuyor. Seninkinin yanına. Dokunmuyor; aradaki mesafe bir parmak.', 'metinle_yurudun'],
      [N, '“Benim de işim yok artık galiba” diyor. “Vapur mühürlü. Makinistsiz bir makine dairesi. İkimiz işsiziz.” Gülüyor. Gülüşü sana geçiyor.', 'metinle_yurudun'],
      [N, 'Martı masanın kenarına konuyor. İki ayaklı. Fikret değil; yine de bir an Fikret sanıyorsun.']],
      next: 'd8' },

    d7c: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, '“Üç gün” diyor Tarık Abi. “Üç gün sonra ya bana bir haber getirirsin ya da bir istifa mektubu.”'],
      [N, '“İkisini birden getirme. Ben ikisini birden okuyacak yaşta değilim.”'],
      [N, 'Telefonu kapatıyorsun. Üç gün. Bir cinayeti çözmek için kısa, bir istifa mektubu yazmak için uzun.'],
      [N, 'Defterini açıyorsun. Bir sayfanın tepesine büyük harflerle yazıyorsun: ÜÇ GÜN. Sonra kendi büyük harflerine bakıp bir an Cemal Ulubay’ı düşünüyorsun.'],
      [N, 'Sonuna bir nokta koyuyorsun. Ölmüş bir adama inat.']],
      next: 'd8' },

    d8: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Masanın üstüne bir gölge düşüyor. Pahalı bir parfüm, bayat bir konyak kokusu. Bora Ulubay.'],
      [N, 'Dün geceki takımı üstünde. Kravatı yok. Süet ayakkabıları kurumuş ama lekeleri kalmış.'],
      [N, 'Karşına oturuyor. Sormadan. Garsona bir şey işaret ediyor; garson gelmiyor.'],
      ['bora', 'Seni aradım. Açmadın. Ben de buldum. Bu şehirde herkes bu çay bahçesine gelir; bir gün, bir yerden.'],
      [N, 'Metin ayağa kalkıyor. Bora’ya bakıyor. Bora ona bakmıyor bile.', 'metinle_yurudun'],
      ['metin', 'Ben şuradayım. İskelede.', 'metinle_yurudun'],
      [N, 'Metin uzaklaşıyor. Ama iskelenin korkuluğuna yaslanıp yüzünü bu tarafa çeviriyor.', 'metinle_yurudun'],
      ['bora', 'Babam sana bir zarf bırakmış. Bana bir şey bırakmadı. Anneme de. Bir vakfa.'],
      ['bora', 'Rıza Erk Vakfı. Biliyor musun ne demek bu? Babam, ömründe bir gün bir şey bağışlamadı. Bir garsona bahşiş bile.'],
      [N, 'Sesi yüksek. Etraftaki masalardan başlar dönüyor. Bora umursamıyor; ya da umursamamaya alışmış.'],
      ['bora', 'Vasiyet imzalanmadı. Cuma imzalanacaktı. Ölünce imzalanmadı.'],
      ['bora', 'Yani her şey annemle bana kalıyor. Ne şanslıyım, değil mi? Herkes bunu düşünüyor. Sen de düşünüyorsun.'],
      [N, 'Düşünüyorsun. Bir vasiyet bir gün sonra değişecekti ve adam bir gün önce öldü. Bunu düşünmemek mümkün değil.'],
      ['bora', 'Sana bir teklifim var. O zarfta ne yazıyorsa bana söyle. Önce bana.'],
      ['bora', 'Borçlarım var. Kötü insanlara. Mirasa el koyacaklar. Zarfta beni kurtaracak ya da batıracak bir şey varsa, bilmem lazım.'],
      [N, 'Cebinden bir zarf çıkarıp masaya koyuyor. İçinde para olduğu belli. Kalın.'],
      [N, 'Bora on biri kırkta babasının kapısını çaldığını sana anlatmıştı. Cevap gelmemişti. Bunu hatırlıyorsun; o da hatırladığını biliyor.', 'delil_bora_kapi']],
      ipucu: 'Bora’nın parası bir kapı açar ama arkasında bir borç bırakır. Reddedersen bir düşman, sorarsan bir tanık kazanabilirsin.',
      choices: [
        { t: 'Zarfı geri it: “Param var. Ölen babanın mektubunu satmam.”', to: 'd8a', set: 'bora_ret', toast: 'Bora zarfı aldı. Gülmedi.' },
        { t: 'Parayı alma ama söz ver: “Sana haber vereceğim.”', to: 'd8b', set: 'bora_soz', toast: 'Bora ilk kez sana teşekkür etti.' },
        { t: '“Sana bir şey söylerim, sen de bana bir şey söyle: on biri kırkta sürgülü kapıdan ne gördün?”', to: 'd8c', set: 'bora_kapi_sordun', delil: 'bora_kapi', toast: 'Bora yutkundu.' }] },

    d8a: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Zarfı parmağının ucuyla masanın öbür ucuna itiyorsun. Zarf bir şekerliğe çarpıp duruyor.'],
      [N, 'Bora zarfa bakıyor. Sonra sana. Gülmüyor. Bu gece boyunca ve bu sabah hep güldü; şimdi gülmüyor.'],
      ['bora', 'Tamam. Ölen babanın mektubu. Güzel cümle. Yaz onu da.'],
      ['bora', 'Benim babam bana hiç mektup yazmadı. Sana yazdı. Bunu düşün biraz.'],
      [N, 'Zarfı cebine koyuyor. Kalkıyor. Giderken bir şey söylüyor, sana değil, rüzgâra.'],
      [N, '“Borç insanı öldürmez” diyor. “Borçlu insanı öldürür.” Sonra kalabalığa karışıyor.'],
      [N, 'Bu cümlenin bir tehdit mi, bir itiraf mı, bir kehanet mi olduğunu bilmiyorsun. Defterine yazıyorsun. Üçü birden olabilir.']],
      next: 'd9' },

    d8b: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Zarfı almıyorsun. Ama Bora’ya söz veriyorsun: zarfta onu ilgilendiren bir şey varsa, haber vereceksin.'],
      [N, 'Bora’nın omuzları bir an iniyor. Sanki dün geceden beri o omuzları kulaklarında taşıyormuş.'],
      ['bora', 'Teşekkür ederim.'],
      [N, 'Bunu söylediğine kendisi şaşırıyor. Kelime ağzında yabancı. Otuz bir yılda kaç kere söylediğini düşünüyor gibi.'],
      ['bora', 'Annem söylemez ama o da korkuyor. Babam ölmeden önce bize bir şey hazırlıyordu. Vasiyetten başka bir şey.'],
      ['bora', 'Bir mektup. Basın toplantısında okuyacaktı. “Herkes öğrenecek” diyordu. Neyi, bilmiyorum.'],
      [N, 'Herkes öğrenecek. Bu gece Cemal Ulubay her şeyi anlatacak. İsimsiz e-postanın cümlesi kafanın içinde bir çan gibi çalıyor.'],
      [N, 'Bora kalkıyor. Zarfını cebine koyuyor. “Ararsın” diyor. Soru değil. Bir rica, bir emir kılığında.']],
      next: 'd9' },

    d8c: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Bora yutkunuyor. Gözünü zarftan ayırıp sana dikiyor.'],
      ['bora', 'Sürgülü kapı. Perde çekiliydi, dedim. Işık yanıyordu.'],
      ['bora', 'Bir şey daha var. Polise söylemedim. Kimseye.'],
      [N, 'Sesini alçaltıyor. Masaya eğiliyor. Konyak kokusu yüzüne vuruyor.'],
      ['bora', 'Kapının önündeki tahtalarda bir şey vardı. Bir peçete. Islak, buruşmamış. Katlanmış. Dört kere.'],
      ['bora', 'Rüzgâr onu almamıştı çünkü kapının pervazına sıkışmıştı. Ben eğildim, aldım. Sonra korktum, denize attım.'],
      ['bora', 'Neden attım bilmiyorum. Babamın kapısının önünde bir peçete. Kimin, neden. Kafam çalışmadı.'],
      [N, 'Güvertede, Metin’le halat tutarken korkuluğun dibinde beyaz bir şey görmüştün. Rüzgâr senden önce kapmıştı. Demek bir değil, iki peçete.', 'guvertede'],
      [N, 'Dört kere katlanmış bir peçete. Bu katlayışı daha önce gördün. Bir sobanın yanında, ıslak bir boynu silen bir el.', 'nazli_yaninda'],
      ['bora', 'Şimdi sen söyle. Zarfta ne var?'],
      [N, 'Bilmediğini söylüyorsun. Doğru. Bora sana inanıyor; ilk kez. Zarfını alıp kalkıyor.'],
      ['bora', 'Yarın öğrenirsin. Sonra bana söylersin. Bir peçete karşılığı.']],
      next: 'd9' },

    // ---------- Ev ----------
    d9: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Moda. Eski bir apartmanın üçüncü katı. Merdivenlerde kedi maması ve sabun kokusu. Kapının önünde iki günlük gazete.'],
      [N, 'İçeri giriyorsun. Ev senden bir gece daha yaşlı. Lavabonun içinde bir fincan, masada açık bir dosya, balkonun kapısı aralık.'],
      [N, 'Balkondan deniz görünüyor. Kalamış’ın ışıkları, daha uzakta Haydarpaşa’nın karanlık kulesi. Bir vapur geçiyor; ışıkları suda titriyor.'],
      [N, 'Çalışma masanın üstündeki duvarda mantar bir pano var. Altı aydır Cemal Ulubay dosyası orada duruyor: makbuzlar, fotoğraflar, iğneler, kırmızı ipler.'],
      [N, 'İğneleri tek tek söküyorsun. Işıkçılar, davalar, ödenmemiş yevmiyeler. Hepsi hâlâ doğru. Hepsi artık başka bir hikâyenin dipnotu.'],
      [N, 'Defterinden yeni kâğıtlar koparıyorsun. Saatleri yazıyorsun, her birini ayrı bir kâğıda. Yirmi üçü on beş. Yirmi üçü yirmi iki. Yirmi üçü otuz bir.'],
      [N, 'Sonra isimler. Nazlı. Ece. Sevim. Bora. Kemal. Hayri. Metin. Fehime Teyze. Fikret.'],
      [N, 'Fikret’i yazıp gülüyorsun. Sonra iğnelemekten vazgeçmiyorsun.'],
      [N, 'Cemal’in çantasındaki basın bülteni aklında. Bir Cemal Ulubay hikâyesi. Danışman: Nazlı Erk. Bir kâğıda bunu da yazıyorsun.', 'canta'],
      [N, 'Nazlı’nın sana anlattığı roman aklında. Yirmi iki yıl. Babamın daktilosuyla. Bir kâğıda bunu da yazıyorsun.', 'roman_sordun'],
      [N, 'Panonun ortası boş. Her şeyin etrafında döneceği tek bir iğnelik yer.'],
      [N, 'Saat on biri geçiyor. Perşembe gecesinden tam bir gün sonra. Neyi ortaya koyacaksın?']],
      ipucu: 'Panonun ortasına ne koyarsan, yarın her şeye onun gözüyle bakacaksın. Bir kişi, bir para, bir telefon.',
      choices: [
        { t: 'Ortaya Nazlı Erk’in adını iğnele.', to: 'd9a', set: 'pano_nazli', guven: { nazli: -1 } },
        { t: 'Ortaya “Rıza Erk Vakfı” yaz. Ölen adam neden her şeyini bıraktı?', to: 'd9b', set: 'pano_vakif', delil: 'vakif' },
        { t: 'Ortaya telefonu koy: neden senin cebin?', to: 'd9c', set: 'pano_telefon', guven: { komiser: +1 } }] },

    d9a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kâğıda adını yazıyorsun. Büyük harflerle değil; küçük, dik, düzenli. Onun yazdığı gibi. Fark etmeden.'],
      [N, 'İğneyi batırıyorsun. Mantar bir an direniyor, sonra kabul ediyor.'],
      [N, 'Kırmızı ipleri bağlıyorsun. Lavaboya bir ip. Islak saça bir ip. Noktalı virgüle bir ip. Rıza Kaptan’ın sözüne bir ip.'],
      [N, 'Her ip ortadaki ada gidiyor. Pano bir örümcek ağına dönüyor; ortasında bir isim, kımıldamadan bekliyor.'],
      [N, 'Bir şey eksik. Vakıf. Önünde milyonlar duran bir kadın. Bu ip hiçbir yere bağlanmıyor; elinde sallanıyor.'],
      [N, 'İpi masanın kenarına bırakıyorsun. Bir dahaki sefere, diyorsun. Bir dahaki sefere nereye bağlandığını bileceksin.']],
      next: 'd10' },

    d9b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kâğıda yazıyorsun: Rıza Erk Vakfı. Altına bir soru işareti. Sonra bir tane daha.'],
      [N, 'Cemal Ulubay. Bahşiş vermeyen adam, Bora öyle dedi. Işıkçıların yevmiyesini ödemeyen adam, senin dosyan öyle diyor.'],
      [N, 'Bu adam ölmeden bir gün önce, bir romanını çaldığı kadının babasının adına bir vakıf kuruyor. Her şeyini bırakıyor.'],
      [N, 'Suçluluk mu? Bir pazarlık mı? Bir kadının susmasının bedeli mi?'],
      [N, 'Ya da başka bir şey. Senin bilmediğin, yirmi yıl önce bir kasım gecesinde kalmış bir şey.'],
      [N, 'Yirmi yıl oldu, kimse hatırlamıyor. Kemal Usta’nın kapıda duyduğu cümle. İğneyi tam vakfın yanına, ikinci bir kâğıda batırıyorsun: 2003.'],
      [N, 'Rıza Kaptan’ın öldüğü yıl. Bir adam bir yılı unutmak için her şeyini verir mi?']],
      next: 'd10' },

    d9c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kâğıda bir telefon çiziyorsun. Kötü bir çizim; dikdörtgen, ekranında bir çatlak. Ortaya iğneliyorsun.'],
      [N, 'Neden senin cebin? Bora’nın sorusu. Salonda yedi cep vardı.'],
      [N, 'Çünkü sen yabancıydın. Çünkü altı aydır onun hakkında yazıyordun. Çünkü kapısını çaldın ya da ona yazdın.'],
      [N, 'Çünkü seni o vapura biri çağırdı. Biri seni oraya hem tanık hem şüpheli olarak yazdı.'],
      [N, 'Telefonun yanına isimsiz e-postayı iğneliyorsun. Saat 21.12. Son vapur kimseyi beklemez.'],
      [N, 'İki kâğıt yan yana. Biri seni çağırdı, biri seni suçladı. Aynı el olabilir mi?'],
      [N, 'Komiser bu soruyu sorarken yüzünü oynatmamıştı. Ya çok şanssızsınız ya da biri sizi çok iyi tanıyor. Şimdi yüzünü oynatmadan aynı soruyu sen soruyorsun.']],
      next: 'd10' },

    // ---------- Gece yarısı ----------
    d10: { set: 'apartman', mood: 'gergin', on: [], lines: [
      [N, 'Saat yirmi üçü elli. Balkondan son vapurun düdüğü geliyor; uzaktan, Kadıköy’den. Bir gece önce sen o vapurdaydın.'],
      [N, 'Kapı çalıyor. İki kere. Yumrukla değil, parmak boğumlarıyla. Nazik.'],
      [N, 'Bu çalışı biliyorsun. Bir gece önce bir kapıyı sen böyle çaldın.', 'kapiyi_caldin'],
      [N, 'Kalkıp kapıya yürüyorsun. Gözetleme deliğinden bakmadan önce bir şey duruyor seni.'],
      [N, 'Bir koku. Kapının altından, eşiğin aralığından içeri sızan bir koku. Limon kabuğu gibi. Ama daha keskin.'],
      [N, 'Gözetleme deliğinden bakıyorsun. Merdiven ışığı sönük. Koyu renk bir palto, kalkık bir yaka. Elinde kalın, kahverengi bir zarf.'],
      [N, 'Nazlı Erk.'],
      [N, 'Kapının öbür yanında sakin duruyor. Zile basmıyor bir daha. Bekliyor. Bekleyebilir; yirmi yıl bekledi.'],
      [N, 'Adresini kimden aldı? Kıyı Haber’in sitesinde yazmıyor. Telefon rehberinde yok. Kimse bilmiyor.'],
      [N, 'Panonun ortasındaki isim seni izliyor. Elin kapı kolunda.', 'pano_nazli'],
      [N, 'Telefonun ekranında Komiser Feride’nin numarası. Akşam imza kâğıdının köşesine yazmıştı.']],
      ipucu: 'Kapıyı açarsan elindekini görürsün ama o da senin panonu görür. Kapının ardından konuşursan güvende kalırsın; bir şey eksik kalır.',
      choices: [
        { t: 'Kapıyı aç.', to: 'd10a', set: 'kapiyi_actin', guven: { nazli: +1 } },
        { t: 'Açma. Kapının ardından konuş: “Ne istiyorsun?”', to: 'd10b', set: 'kapidan_konustun' },
        { t: 'Önce Komiseri ara. Sonra kapıyı aç.', to: 'd10c', set: 'komiseri_aradin', guven: { komiser: +1, nazli: -1 } }] },

    d10a: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Kapıyı açıyorsun. Nazlı eşikte. Merdiven ışığı tam o anda sönüyor; yüzü yarı karanlıkta kalıyor.'],
      ['nazli', 'Geç oldu, biliyorum. Ama sen de geç yatıyorsun. Işığın yanıyordu.'],
      [N, 'İçeri girmiyor. Eşikte duruyor. Gözü omzunun üstünden içeriye kayıyor; masaya, balkona, panoya.'],
      [N, 'Panoyu görüyor. Ortasındaki kâğıdı. Kendi adını, kendi el yazısına benzeyen bir yazıyla.', 'pano_nazli'],
      [N, 'Gülümsüyor. Kızgın değil. Bir yazarın, birinin kendi kitabını okuduğunu gördüğündeki gülümsemesi.', 'pano_nazli'],
      [N, 'Panoyu görüyor. Ortasındaki kâğıtta babasının adı. Bir an gözlerini kapatıyor.', 'pano_vakif'],
      [N, 'Panoyu görüyor. Ortasında bir telefon çizimi. Bir an, çok kısa, dudağı kıpırdıyor; bir şey söyleyecekmiş gibi.', 'pano_telefon']],
      next: 'd11' },

    d10b: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Kapıyı açmıyorsun. Alnını tahtaya dayıyorsun. Ne istediğini soruyorsun.'],
      [N, 'Öbür yandan bir süre ses gelmiyor. Sonra tahtanın öbür yüzüne bir avuç dayanıyor; tahta hafifçe gıcırdıyor.'],
      [N, 'Bir gece önce bir kapının iki yanında iki kişi daha böyle durmuştu. Sen ve Metin. Şimdi aynı şeyin karanlık aynası.', 'metin_kapida'],
      ['nazli', 'Akıllısın. Açma. Ben de açmazdım.'],
      ['nazli', 'Sana bir şey getirdim. Kapının önüne bırakacağım. Ben merdivenden inince alırsın.'],
      [N, 'Zarfın eşiğe bırakılışını duyuyorsun. Sonra ayak sesleri değil; yalnızca bir nefes. Hâlâ orada.']],
      next: 'd11' },

    d10c: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Telefonu kulağına götürüyorsun. İkinci çalışta açılıyor. Komiser Feride uyumuyormuş.'],
      [N, 'Fısıldıyorsun. Kim, nerede, saat kaç. Komiser hiçbir şey sormuyor; yalnızca dinliyor.'],
      [N, '“Kapıyı açın” diyor. “Hattı kapatmayın. Telefonu cebinize koyun. Ben dinliyorum.”'],
      [N, 'Telefonu cebine koyuyorsun. Ekran açık. Kapıyı açıyorsun.'],
      [N, 'Nazlı eşikte. Gözü önce sana, sonra cebine kayıyor. Gülümsüyor; bir öğretmenin iyi bir cevap veren öğrencisine gülümsemesi.'],
      ['nazli', 'Komiser Hanım’a iyi geceler. Ben uzun kalmayacağım.']],
      next: 'd11' },

    d11: { set: 'apartman', mood: 'gergin', on: ['nazli'], son: true, lines: [
      ['nazli', 'Romanımın bir kopyası. Daktilo yazısı. İlk bölümü.'],
      ['nazli', 'Polis Cemal’in çantasındakini aldı. Bu benim. Yirmi iki yıldır yatağımın altında duruyordu.'],
      [N, 'Zarf ağır. Kenarları yumuşamış. Üstünde dik, düzenli bir el yazısıyla tek kelime: Okuyucuya.'],
      ['nazli', 'Herkes benim yaptığımı düşünecek. Sen de düşünüyorsun. Yüzünden okunuyor; hep okunuyordu.'],
      ['nazli', 'Düşün. Ama önce oku. Bir insanı yargılamadan önce onun yazdığını oku. Bunu Cemal hiç yapmadı.'],
      [N, 'Kapının altından gelen not cebinde değil artık; panoda, bir iğnenin ucunda. Sen değilsin; biliyorum. Aynı el, şimdi sana bir roman uzatıyor.'],
      ['nazli', 'Vakfı bilmiyordum.'],
      [N, 'Bunu söylerken sesi değişiyor. Bütün gece hiç değişmeyen ses, bir kelimede kırılıyor. Vakıf.'],
      ['nazli', 'Yemin ederim bilmiyordum. Babamın adını taşıyacak bir vakıf. Başkanı ben. Yirmi yıl bana adımı vermeyen adam...'],
      [N, 'Cümlesini bitirmiyor. Bitiremiyor. Yakasını düzeltiyor.'],
      ['nazli', 'Yarın zarf açılacakmış. Senin zarfın. Avukatın bürosunda.'],
      ['nazli', 'Bir şey söyleyeyim mi? Cemal mektup yazamazdı. Ömründe tek bir mektup yazmadı. Kâğıda bağırırdı.'],
      ['nazli', 'O zarfta ne yazıyorsa, onu yazdırmak için birine çok ihtiyacı olmuş demektir. Sana.'],
      [N, 'Merdivene dönüyor. İlk basamakta duruyor. Arkasını dönmeden konuşuyor.'],
      ['nazli', 'İyi geceler. Okuduğun zaman bana bir cümle söyle. Yalnızca bir cümle. Hangisini sevdiğini.'],
      [N, 'Ayak sesleri iniyor. Apartmanın dış kapısı kapanıyor. Koku merdivende bir süre daha kalıyor.'],
      [N, 'Telefonun cebinde. Hattın öbür ucunda Komiser Feride. “Kokuyu ben de duydum sanki” diyor. Şaka mı yapıyor, bilmiyorsun.', 'komiseri_aradin'],
      [N, 'Masaya oturup zarfı açıyorsun. Sararmış kâğıtlar. Daktilonun harfleri hafif yamuk; e harfi her seferinde biraz yukarıda.'],
      [N, 'İlk sayfa. Son Vapur. Roman. Nazlı Erk. 2004. Bir alt satırda: Babama.'],
      [N, 'Sayfayı çeviriyorsun. İlk cümleyi okumak için. Ve okumadan önce gözün sayfanın kenarına takılıyor.'],
      [N, 'Kenara, kurşun kalemle, yeni bir el yazısıyla, bu gece yazılmış bir not düşülmüş. Dik, düzenli, küçük.'],
      [N, '“Bu romanın son bölümünü babam yaşadı. Ben hayal ettim. Biri ise gördü. O kişi hâlâ o vapurda.”'],
      [N, 'Kim? Ve neden bunu sana, bir cinayetin ertesi gecesi, kendi eliyle getirdi?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Vasiyet. Mühürlü zarf açılıyor. Büyük harflerle, tek bir noktalama olmadan, ölü bir adam sana yirmi yıllık bir geceyi anlatıyor.' }
  }
};
