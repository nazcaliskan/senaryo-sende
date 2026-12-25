// Yalı mı Yâr mı? · 1. Sezon · Bölüm 2: "Söz Verilmişti"
// 2026-12 yeniden yazım: düğüm kimlikleri, kararlar ve bayraklar test/yali.test.js için aynen korundu; satırlar kısaltıldı,
// dili sadeleştirildi. Büyük kararlar: k1 (mahzendeki kâğıtlar), k6 (Nevzat'ın kâğıdı), k7 (pirinç anahtar).
// Biçim: docs/YAZIM_REHBERI.md. Konuşan N = anlatıcı.
// Bölüm 1'den gelen bayraklar: acik / zarf_cebinde, yuzles / soguk_selam, selim, demir_kapi, kenana_sordun / ekrani_gordun,
//   kalfa_sandalye, merdivende / salonda_kaldin, kapiyi_dinledin, rifat_soruldu / fener_sende, rifati_anlattin / sandiga_kadar.
// Bu bölümün bayrakları (sonraki bölümler kullanır): kagit_sende / kagit_haticede / kagit_kul (+ k2_kagit_*),
//   duydu_sen / duydu_hatice / duydu_kenan, nevzat_red / nevzat_oyala / nevzat_sordu (+ k2_nevzat_*), anahtar (+ k2_anahtar_*).
// Yalnızca bu bölümde okunanlar: kenani_cektin / kenani_biraktin, kahve_aldin / selimi_sinadin, mesaj_yazdin / mesaj_sustun,
//   adiyla_seslendin / kenan_merdiven, kapida_karsila / sirtini_dondun, nevzat_asansor / lavanta_hatirla.
// Kanon: babaanne merdivenden düşerken göğsüne dedenin 1984 defterini bastırmıştır (3. bölüm). Nevzat'ın orkideleri bankoda kalır.

const N = '*';

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston', 'orkide'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] }
};

// GÖREVLER VE MİNİ OYUNLAR: g2soguk soğuk açılış -> k1 · g2ara koridor (ara) · g2kanit refakatçi kartı (kanıt)
//   k5m süreli karar (varsayılan: yerinde otur). test/yali.test.js bu bölümün karar dizilerini sayar: oyunların tek sonucu var.
export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Babaannen vasiyetini sofrada açacaktı. Selim kapıdan girdi ve yalının ipotekli olduğunu söyledi.'],
    ['Dedenin zarfını herkesin önünde açtın. Kenan levyeyle mahzene indi.', 'acik'],
    ['Dedenin zarfını kimseye göstermeden cebine koydun.', 'zarf_cebinde'],
    ['İskelede Selim’e bir şans daha verdin.', 'selim'],
    ['İskelede Selim’i gönderdin.', '!selim'],
    ['Sandık açıldı. Mektupta “Hatice benim kızımdır” yazıyordu ve merdivende Kenan duruyordu.']],
  gorevler: [
    { id: 'y2_gece', ad: 'Sabaha kadar', alt: 'Babaannen yoğun bakımda. Gece uzun, koridor daha uzun.',
      adimlar: [{ id: 'kenan', ad: 'Kenan’ı mahzende bırakma' }, { id: 'koridor', ad: 'Koridoru kolaçan et' }, { id: 'hatice', ad: 'Hatice Kalfa’yla bir çay iç' },
        { id: 'nevzat', ad: 'Nevzat Arslan’a boyun eğme' }], gerek: 3,
      odul: { guven: { muzeyyen: +1 }, not: 'Babaannen gözünü açtığında ilk seni sordu.' } }],
  nodes: {
    g2soguk: { set: 'hastane', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dört. Yoğun bakımın buzlu camının önünde bir sıra plastik sandalye duruyor.'],
      [N, 'Sandalyelerden birinde ince bir zincir var, ucunda küçük bir pirinç anahtar. Kimse dokunmuyor.'],
      [N, 'Koridorun sonunda asansör çınlıyor ve bastonlu bir adam iniyor; elinde katlanmış bir kâğıt var.'],
      [N, 'Ama bu koridora gelmeden önce mahzenden çıkman gerekiyor. Elinde bir tapu, karşında ağabeyin var.']],
      next: 'k1' },

    k1: { set: 'mahzen', bolum: 'Bölüm 2 · Söz Verilmişti', mood: 'gergin', on: ['kenan', 'hatice', 'selim?selim'], lines: [
      [N, 'Mektup hâlâ elinde. Kenan merdivenin son basamağında duruyor, yüzünde hiçbir ifade yok.'],
      [N, 'Fener yerde duruyor; camı buğulanmış, ışığı Kenan’ın ayakkabılarına vuruyor.', 'fener_sende'],
      [N, 'Kenan’ın elinde salondan kaptığı ilk mektup var, terden yumuşamış.', 'acik'],
      [N, 'Selim merdivenin dibinde bekliyor. Araya girmiyor ama gitmiyor da.', 'selim'],
      ['kenan', 'Demek yalı bizim bile değilmiş. Üç yıldır kimin evini kurtarmaya çalışıyorum ben?'],
      [N, 'Bağırmıyor. Kenan alçak sesle konuşunca korkarsın.'],
      ['hatice', 'Kenan Bey, ben bir şey istemiyorum. Bu kâğıdı bugüne kadar görmedim bile.'],
      ['kenan', 'Sen karışma Hatice. Kırk yıl sustun, beş dakika daha sus.'],
      [N, 'Hatice susuyor ama bu sefer başını eğmiyor. Kenan mumu alıyor ve alevi kâğıtlara yaklaştırıyor; eli titriyor.'],
      ['selim', 'Kenan, bırak şu mumu.', 'selim'],
      ['kenan', '{ad}, yak gitsin. Babaannem bunu öğrenirse bu geceyi çıkaramaz. Ben de hapse girerim. Ne olur.']],
      ipucu: 'Kimseyi kaybetmezsin ama sezon boyunca kimin sana güveneceği burada belli olur.',
      choices: [
        { t: 'Bileğini tut: “Yeter ağabey. Bu ev yalanla ayakta durmaz.”', to: 'k2', set: ['kagit_sende', 'k2_kagit_sende'], guven: { kenan: -1, hatice: +1 }, toast: 'Kenan bunu unutmayacak.',
          buyuk: 'Tapuyu da mektubu da sen sakladın. Gerçeğin ne zaman söyleneceğine artık sen karar vereceksin.' },
        { t: 'Kâğıtları Hatice’ye uzat: “Karar senin. Bu senin hayatın.”', to: 'k2', set: ['kagit_haticede', 'k2_kagit_hatice'], guven: { hatice: +2 }, toast: 'Hatice kâğıtları göğsüne bastırdı.',
          buyuk: 'Kâğıtları Hatice’ye verdin. Bundan sonra onun sırrı onun elinde.' },
        { t: 'Mektubu yak, tapuyu sakla: “Sır gitsin, ev kalsın.”', to: 'k2', set: ['kagit_kul', 'k2_kagit_yak'], guven: { kenan: +2, hatice: -2 }, toast: 'Hatice gözlerini senden kaçırdı.',
          buyuk: 'Dedenin mektubunu yaktın. Hatice’nin kim olduğunu söyleyen tek kâğıt artık yok.' }] },

    k2: { set: 'mahzen', on: ['kenan', 'hatice'], lines: [
      [N, 'Mektup avucunda kıvrılıp küle dönüyor. Hatice sana değil, külün düştüğü yere bakıyor.', 'kagit_kul'],
      [N, 'Kenan derin bir nefes alıyor; yıllardır ilk kez nefes alıyormuş gibi.', 'kagit_kul'],
      [N, 'Kâğıtlar ceketinin iç cebine giriyor. Kenan’ın gözü cebinden ayrılmıyor.', 'kagit_sende'],
      [N, 'Hatice kâğıtları göğsüne bastırıyor. Kenan elini uzatacak gibi oluyor, sonra indiriyor.', 'kagit_haticede'],
      ['kenan', 'Tamam. Ben yukarı çıkıyorum. Babaannemin yüzüne bakabilecek miyim, onu bile bilmiyorum.'],
      ['hatice', 'Bakacaksın Kenan Bey. Ben kırk yıl baktım, sen de bakarsın.'],
      [N, 'Kenan bir şey diyecek gibi oluyor ama diyemiyor. Selim merdivenin başında yukarıyı dinliyor.', 'selim'],
      [N, 'Tam o sırada yukarıdan önce bir sandalyenin devrildiği, sonra ağır bir şeyin parkeye düştüğü duyuluyor.'],
      ['hatice', 'Hanımım!'],
      [N, 'Fener yine senin elinde. Işığı on dokuz basamağı tek tek sayıyor; üçüncüsü hâlâ ayağının altında oynuyor.', 'fener_sende']], next: 'k2b' },

    k2b: { set: 'mahzen', mood: 'gergin', on: ['kenan', 'hatice'], lines: [
      [N, 'Hatice basamakları ikişer ikişer çıkıyor. Peşinden atılıyorsun; üçüncü basamakta ayağın kayınca dönüp aşağı bakıyorsun.'],
      [N, 'Kenan kıpırdamamış. Mumun yanında, kolları iki yanında duruyor. Yukarı çıkmaktan korkuyor.'],
      ['kenan', 'Ben yaptım bunu, değil mi? Sofrada ben söyledim. İpoteği ben...'],
      [N, 'Sekiz yaşındayken iskeleden düştüğünde Kenan peşinden atlamıştı. Şimdi merdivenin dibinde atlayamayan bir adam duruyor.'],
      [N, 'Yukarıdan Hatice’nin sesi bir kez daha geliyor, bu sefer çatlak: “Hanımım!”']],
      ipucu: 'Ağabeyin bir kol boyu ötede. Ona uzanırsan bu gece seninle yürür, uzanmazsan kendi yolunu bulur.',
      choices: [
        { t: 'Geri dön, elini tut: “Gel. Birlikte çıkıyoruz.”', to: 'k2c', set: 'kenani_cektin', adim: 'y2_gece.kenan', toast: 'Kenan elini iki kere sıktı.' },
        { t: 'Onu orada bırak, Hatice’nin peşinden koş.', to: 'k2c', set: 'kenani_biraktin', toast: 'Kenan arkandan bir şey söyledi. Duymadın.' }] },

    k2c: { set: 'yali', mood: 'gergin', on: ['hatice'], tepki: [
      { satir: 3, secenekler: [{ t: 'Buradayım.', y: 1, cevap: 'Elini ver. Bırakma.' }, { t: '(diz çök)', y: 0 }, { t: 'Ne yapacağız?', y: -1, cevap: 'Bilmiyorum {kh}. İlk kez bilmiyorum.' }] }],
      lines: [
      [N, 'Salonun ışığı gözünü alıyor. Sofra hâlâ kurulu; Selim’in tabağına dokunulmamış, ayva tatlısının kaymağı sararmış.'],
      [N, 'Avizenin kırk sekiz mumundan biri sönmüş. Dedenin portresi her zamanki yerinde, olan biteni yukarıdan izliyor.'],
      [N, 'Babaannenin bir terliği ayağında, öbürü dördüncü basamakta kalmış. Sabahlığının kuşağı çözülmüş.'],
      ['hatice', 'Gel {kh}. Başını tut. Ben elini tutuyorum.'],
      [N, 'Hatice yere diz çökmüş, babaannenin başını dizine almış. Bir şey mırıldanıyor; ninni değil, bir alışveriş listesi: ıhlamur, limon, bal, tülbent.'],
      [N, 'Kırk yıldır her hastalıkta hazırladığı şeyler bunlar. Ağzından başka bir şey çıkmıyor.']], next: 'k3' },

    k3: { set: 'yali', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'selim?selim'], lines: [
      [N, 'Babaannen merdivenin dibinde, halının üstünde yatıyor. Gözleri açık ama sizi görmüyor.'],
      [N, 'Göğsüne deri kaplı bir defter bastırmış. Hatice defteri almaya çalışıyor, parmakları açılmıyor.'],
      [N, 'Kenan seninle el ele çıktı ama salonu görünce elini bırakıyor.', 'kenani_cektin'],
      [N, 'Kenan mahzen kapısının eşiğinde duruyor, yaklaşmıyor. Telefon çoktan elinde.', 'kenani_biraktin'],
      ['selim', 'Nabız var. Hızlı ama var. Başını kaldırmayın, konuşun onunla.', 'selim'],
      ['muzeyyen', 'Rıfat’a söyleyin... Masayı... Masayı ben...'],
      [N, 'Cümlenin sonu gelmiyor. Kenan adresi iki kere yanlış söyleyince telefonu sen alıyorsun.'],
      [N, 'On bir dakika sonra kapının önünde mavi ışıklar dönüyor. Sağlık görevlileri babaanneni defteriyle birlikte sedyeye alıyor.'],
      [N, 'Selim’in telefonu çalıyor. Ekrana bakıp “Babam” diyor. “Onu durdurmam lazım. Hastaneye gelirim.”', 'selim'],
      [N, 'Görevli sedyeyi iterken soruyor: “Yanında bir kişi gelebilir. Kim geliyor?”']],
      ipucu: 'Babaannen yolda konuşmaya devam edecek. Onu kim duyarsa sırrı o taşır.',
      choices: [
        { t: '“Ben geliyorum.”', to: 'k3y', set: 'duydu_sen', guven: { muzeyyen: +1 } },
        { t: '“Hatice gelsin. En çok onun elini tanır.”', to: 'k3y', set: 'duydu_hatice', guven: { hatice: +1 } },
        { t: '“Kenan gitsin. Evraklar onda.”', to: 'k3y', set: 'duydu_kenan', guven: { kenan: +1 } }] },

    k3y: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Ambulansın içi beyaz ve dar. Maskenin plastiğinde babaannenin nefesi bir görünüp bir kayboluyor.', 'duydu_sen'],
      [N, 'Bir ara gözünü açıp sana bakıyor. “Cevdet” diyor, sonra parmaklarını avucunda iki kere sıkıyor.', 'duydu_sen'],
      [N, 'Kenan’ın arabasıyla ambulansın peşinden gidiyorsunuz. Kenan sahil yolunda hiçbir kırmızı ışıkta durmuyor, tek kelime de etmiyor.', 'duydu_hatice'],
      [N, 'Bir ara direksiyona bir kere vuruyor, sonra iki eliyle kavrayıp yola bakıyor.', 'duydu_hatice'],
      [N, 'Hatice’yle bir taksinin arka koltuğundasınız. Hatice zinciri avucunda sıkıyor, dudakları kıpırdıyor.', 'duydu_kenan'],
      [N, 'Taksici radyoyu kısıyor ve hiçbir şey sormuyor. Önünüzde ambulansın mavi ışığı bir görünüp bir kayboluyor.', 'duydu_kenan'],
      [N, 'Sahil yolu bomboş. Yağmur dinmiş, asfalt sokak lambalarını yansıtıyor.'],
      [N, 'Hastanenin acil kapısına vardığınızda saat ikiyi geçmiş.'],
      [N, 'Acilin kapısında Kenan’ın telefonu titriyor. Sofrada gördüğün mesajın devamı ekranda: “Biz unutmadık. Yarın.” Kenan telefonu hemen ters çeviriyor, ekranı dizine bastırıyor.', 'ekrani_gordun'],
      [N, 'Acilin kapısında Kenan’ın telefonu titriyor. Ekrana bakıp parmaklarını iki kere sıkıyor; sofrada “Banka” dediği andaki gibi.', 'kenana_sordun'],
      [N, 'Kenan’ın ceketinin altından, çalışma odasındaki dolaptan aldığı levyenin ucu görünüyor. Hâlâ yanında taşıyor.', 'kapiyi_dinledin']], next: 'k4' },

    k4: { set: 'hastane', bolum: 'Gece 02.40 · Yoğun bakım koridoru', on: ['doktor', 'kenan'], lines: [
      [N, 'Babaannen yol boyunca elini bırakmadı ve aynı cümleyi üç kere söyledi: “Masayı ben kurdurdum. Nevzat söz vermişti.”', 'duydu_sen'],
      [N, 'Ambulanstan inen Hatice’nin yüzü bembeyaz. Ne duyduğunu soruyorsun, başını iki yana sallıyor.', 'duydu_hatice'],
      [N, 'Kenan ambulanstan inerken gözlerini kaçırıyor ve çok hızlı söylüyor: “Bir şey demedi.”', 'duydu_kenan'],
      [N, 'Babaanneni kırmızı yazılı bir kapının ardına götürüyorlar. Defter de onunla gidiyor.'],
      [N, 'Kayıt bankosundaki görevli yakınlık derecesini soruyor. Hatice bir an duruyor, sonra “Kalfası” diyor.'],
      [N, 'Bir saat sonra elinde dosyayla genç bir doktor çıkıyor; yakasındaki kartta Dr. Aylin yazıyor.'],
      ['doktor', 'Müzeyyen Hanım’ı yoğun bakıma aldık. Kalbi yorgun. Bu gece kritik; sabaha çıkarsa konuşuruz.'],
      ['doktor', 'Bir şey daha. Bilinci kapanmadan önce “vasiyetim kasada değil” dedi. Bilmeniz gerekir diye düşündüm.'],
      ['kenan', 'Kasada değilse nerede?'],
      [N, 'Kimse cevap vermiyor. Koridorun ucundaki otomatik kapı açılıyor.']],
      route: [['selim', 'k5a'], ['', 'k5b']] },

    k5a: { set: 'hastane', on: ['selim', 'kenan'], lines: [
      [N, 'Gelen Selim. Ceketinin omzu ıslak, elinde iki karton bardak var. Birini sana uzatıyor: sade, şekersiz. Unutmamış.'],
      ['selim', 'Babam da yolda. Çiçekle gelecek, çok kibar konuşacak ve sana bir kâğıt uzatacak. O kâğıdı bu gece imzalama.'],
      ['selim', 'Kırk yıldır bu ailenin en zayıf gecesini bekliyor. Bu gece o gece.'],
      ['kenan', 'Bu adam burada ne arıyor?'],
      [N, 'Selim’e kapıda “Selim Bey” demiştin. Şimdi elinde iki kahveyle, o soğukluğu unutmuş gibi duruyor.', 'soguk_selam'],
      [N, 'İskelede tek başına okuduğun mektup hâlâ ceketinin cebinde. Kimseye göstermedin; Selim’e de.', 'zarf_cebinde']], next: 'k5d' },

    k5d: { set: 'hastane', mood: 'hastane', on: ['selim', 'hatice'], tepki: [
      { satir: 1, secenekler: [{ t: 'Hatice!', y: 1, ifade: 'gulumseme', cevap: 'Ne var? Sofradan aç kalktı adam.' }, { t: '(gülümse)', y: 0 }, { t: 'Sırası mı şimdi?', y: -1, cevap: 'Karnı tok olan daha iyi düşünür.' }] }],
      lines: [
      [N, 'Hatice Selim’i baştan aşağı süzüyor. Sonra çantasından peçeteye sarılı bir dilim ekmek çıkarıp uzatıyor.'],
      ['hatice', 'Siz bir şey yemediniz Selim Bey. Sofradan aç kalktınız.'],
      [N, 'Selim şaşırıyor, sonra gülümsüyor ve ekmeği alıyor. Öbür elindeki kahve hâlâ sana uzanıyor.'],
      ['selim', 'Babam beni burada görürse kimin tarafında olduğumu anlar. Bundan sonra geri dönüşü yok.']],
      ipucu: 'Kahveyi alırsan bir şey söylemiş olursun, almazsan başka bir şey.',
      choices: [
        { t: 'Kahveyi al, yanına otur. Bir şey sorma.', to: 'k5c', set: 'kahve_aldin', toast: 'Selim yanına oturdu.' },
        { t: 'Alma: “Önce söyle. Babanın kâğıdında senin imzan var mı?”', to: 'k5c', set: 'selimi_sinadin', toast: 'Selim bardağı yere bıraktı.' }] },

    k5b: { set: 'hastane', on: [], lines: [
      [N, 'Kapıdan kimse girmiyor. Telefonun kayıtlı olmayan bir numarayla titriyor ama numarayı ezbere biliyorsun.'],
      [N, 'Selim yazmış: “Kovdun, haklıydın. Yine de bil: babam hastaneye geliyor. Sana bir kâğıt uzatacak. Bu gece imzalama.”'],
      [N, 'Hatice yanına oturuyor. Telefonuna bakmıyormuş gibi yapıyor, sonra elini bir an dizine koyup kalkıyor.'],
      [N, 'Salonda Kenan’la Selim’in kavgasını dinlemiştin: “Ben anlaşma yapmadım, babam yaptı.” O cümle hâlâ kulağında.', 'salonda_kaldin'],
      [N, 'Mutfakta Hatice’ye mektuptaki Rıfat cümlesinden hiç söz etmemiştin. Sandığa kadar sustun; şimdi susmak daha zor.', 'sandiga_kadar']], next: 'k5e' },

    k5e: { set: 'hastane', mood: 'hastane', on: ['kenan'], lines: [
      [N, 'Mesajın altında üç nokta beliriyor, kayboluyor, yeniden beliriyor. Selim bir şey daha yazmaya çalışıyor ama yazamıyor.'],
      ['kenan', 'O mu? Selim mi? Bu gece bile mi?'],
      [N, 'Telefonu göğsüne çeviriyorsun. Kenan omuz silkip uzaklaşıyor. Üç nokta bir daha gelmiyor.']],
      ipucu: 'Selim bir mesaj uzağında. Cevap verirsen kapıyı aralık bırakırsın.',
      choices: [
        { t: 'Cevap yaz: “Neden umurunda?”', to: 'k5c', set: 'mesaj_yazdin', toast: 'Cevap bir dakika sonra geldi.' },
        { t: 'Telefonu ters çevir. Cevap verme.', to: 'k5c', set: 'mesaj_sustun', toast: 'Telefon bir kere daha titredi. Bakmadın.' }] },

    k5c: { set: 'hastane', mood: 'hastane', on: ['hatice', 'kenan', 'selim?selim'], lines: [
      [N, 'Kahve ılık. Selim’in omzu omzuna değiyor ve bir süre ikiniz de konuşmuyorsunuz.', 'kahve_aldin'],
      ['selim', 'Üç yılda bir tek bunu unutmadım. Gerisini unutmaya çalıştım, beceremedim.', 'kahve_aldin'],
      ['selim', 'Henüz yok. Babam imzamı bekliyor, ben de bir şey bekliyorum. Söylersem gelmez.', 'selimi_sinadin'],
      [N, 'Cevap tek satır: “Çünkü o kâğıdı babam bana yazdırdı. Virgüllerine kadar.”', 'mesaj_yazdin'],
      [N, 'Telefon dizinin üstünde ters dururken bir kez daha titriyor. Bakmıyorsun.', 'mesaj_sustun'],
      [N, 'Saat üçü geçiyor. Hatice koridorun ucunda, pencerenin önünde zincirini parmaklarında döndürüyor.'],
      [N, 'Kenan merdiven boşluğunun kapısında, sesini alçaltmış, telefonla konuşuyor. Arada duvara yaslanıp gözlerini kapatıyor.'],
      [N, 'Kenan’ın telefonuna gelen mesaj aklına geliyor: “Vade yaklaşıyor.” Gece üçte kiminle konuşuyor?', 'ekrani_gordun'],
      [N, 'İkisi de birkaç adım ötende ve ikisi de yapayalnız. Bu gece ikisinin birden yanında olamazsın.']],
      ipucu: 'Kimin yanına gidersen sabah onun boşluğunu daha çok hissedeceksin.',
      choices: [
        { t: 'Hatice’nin yanına git, ona adıyla seslen: “Hatice.”', to: 'k5h', set: 'adiyla_seslendin', toast: 'Hatice “Kalfa” denmeden döndü.' },
        { t: 'Kenan’ın peşinden merdiven boşluğuna in.', to: 'k5k', set: 'kenan_merdiven', toast: 'Kenan telefonu kapattı.' }] },

    k5h: { set: 'hastane', mood: 'hastane', on: ['hatice'], lines: [
      [N, 'Hatice dönüyor. Kırk yıldır bu evde herkes ona “Kalfa” dedi, sen bile. Bu gece ilk kez yalnızca adıyla seslendin.'],
      ['hatice', 'Söyle {kh}.'],
      ['hatice', 'Hanımım uyanınca yüzüne nasıl bakacağım? Kocasının kızıyım ben. O biliyor muydu?'],
      [N, 'Bilmiyorsun. Mektupta “Müzeyyen bilmez” yazıyordu ama babaannen merdivende bir kumar masası için “ben” dedi.'],
      ['hatice', 'Rıfat Efendi hep “yarın evime giderim” derdi, hiç gidemedi. O ev hâlâ onu bekliyor mu acaba?'],
      [N, 'Avucuna mahzenden kalan bir kibrit kutusu bırakıyor. “Lazım olur” diyor ama ne için lazım olacağını söylemiyor.'],
      [N, 'Sandalyene dönerken arkana bakıyorsun. Hatice alnını cama dayamış, zincir avucunda.'],
      [N, 'Mutfakta ona mektuptaki Rıfat cümlesini sen anlatmıştın. Şimdi o cümle camın önünde, ikinizin arasında duruyor.', 'rifati_anlattin'],
      [N, 'Bahçede, kulübenin önünde “Babam derdim, dedemmiş aslında” demişti. Bu gece o cümlenin öbür yarısını öğreniyor.', 'rifat_soruldu'],
      [N, 'Sofrada kırk yılda ilk kez Hanımının sağına oturmuştu. O sandalyeden kalkıp bu camın önüne geldi.', 'kalfa_sandalye']], next: 'g2ara' },

    k5k: { set: 'hastane', mood: 'hastane', on: ['kenan'], tepki: [
      { satir: 3, secenekler: [{ t: 'Sevinmekte haklıydın.', y: 1, cevap: 'Haklı mıydım? Bilmiyorum artık.' }, { t: '(omzuna dokun)', y: 0 }, { t: 'Ayıp ettin.', y: -1, cevap: 'Biliyorum. Söyleme, biliyorum.' }] }],
      lines: [
      [N, 'Merdiven boşluğu soğuk, eski sigara kokuyor. Kenan seni görünce telefonu kapatıp göğsüne bastırıyor.'],
      ['kenan', 'Bir arkadaştı. Borç istedim. Gece üçte borç isteyen bir adam oldum, düşünebiliyor musun?'],
      [N, 'Kenan’ın arkadaşlarını tanırsın; hiçbiri gece üçte borç istenecek kadar yakın değil.'],
      ['kenan', 'O mektubu ilk okuduğumda bir an sevindim. Tapu bizim değilse ipotek de geçersiz dedim. Sonra Hatice’nin yüzünü gördüm.'],
      ['kenan', 'Biraz hava alacağım. Babaanneme bir şey olursa ara beni. Açarım, söz.'],
      [N, 'Aşağı iniyor. On üçüncü basamakta ayak sesleri kesiliyor; bir kapı, bir motor, sonra hiçbir şey. Ceketi yukarıda kaldı.']], next: 'g2ara' },

    // Mini oyun (ara): bekleme koridoru. Tek sonuç; adım düğüme girince gelir.
    g2ara: { set: 'hastane', mood: 'gece', adim: 'y2_gece.koridor', lines: [
      [N, 'Saat üç buçuk. Oturmaktan her yerin ağrıyor; kalkıp koridorda yürüyorsun.'],
      [N, 'Bu gece buradan geçen herkes arkasında bir şey bırakmış.']],
      ipucu: 'Duvara, yere ve saate bak.',
      oyun: { tur: 'ara', soru: 'Koridorda yürü. Bu gece buradan kim geçmiş?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'ilan', ad: 'Duvardaki form', t: 'Duvara iliştirilmiş refakatçi formunda Hatice’nin el yazısı var. Yakınlık hanesine kalemi iki kere bastırmış ama bir şey yazmamış.' },
          { yer: 'zemin', ad: 'Parlak zemin', t: 'Asansörden sandalyelere kadar çamurlu ayakkabı izleri uzanıyor. Kenan’ın ayakkabıları mahzenden beri bu renk.' },
          { yer: 'saat', ad: 'Duvar paneli', t: 'Duvar panelindeki saat üç dakika ileri. Altına bantla bir kâğıt yapıştırmışlar: “İLERİDİR, DÜZELTMEYİN.”' },
          { yer: 'islak', ad: 'Turuncu desenli zemin', bos: true, t: 'Temizlikçi turuncu desenli zemini yeni silmiş. “Basma” diyor. Basmıyorsun.' },
          { yer: 'serit', ad: 'Mavi şerit', bos: true, t: 'Duvardaki mavi şerit radyolojiye gidiyor. Yoğun bakıma giden şerit yok.' }],
        sonucMetni: { tamam: 'Boş bir hane, çamurlu izler, ileri bir saat. Bu koridor sizi tanıyor artık.', eksik: 'Temizlikçi seni sandalyene geri yolluyor: “Otur evladım, yürüyerek iyileşmiyor.”' } },
      choices: [{ t: 'Koridoru baştan başa yürüdün.', to: 'g2kanit' }] },

    // Mini oyun (kanıt): bankoda refakatçi kartı.
    g2kanit: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Bankodaki hemşire başını kaldırmadan sesleniyor: “Refakatçi kartı çıkacak. Hastanın nesi oluyorsunuz? Bir şey gösterin.”']],
      ipucu: 'Hemşire gecenin üçünde hikâye dinlemez. Ona kısa bir şey göster.',
      oyun: { tur: 'kanit', soru: 'Hemşire bir belge bekliyor. Ne gösteriyorsun?', esyalar: [
        { id: 'kimlik', ad: 'Nüfus cüzdanın', sonuc: 'dogru', tepki: 'Soyadı tutuyor. Hemşire karta adını yazıyor, yanına küçük harflerle “torunu” ekliyor.' },
        { id: 'foto', ad: 'Bayram fotoğrafı', sonuc: 'komik', tepki: 'Hemşire fotoğrafa uzun uzun bakıyor. “Bu sen misin? Ne tatlıymışsın.” Sonra yine kimlik istiyor.' },
        { id: 'mektup', ad: 'Dedenin mektubu', if: 'kagit_sende', sonuc: 'yanlis', tepki: 'Hemşire mektubu açmadan geri uzatıyor. “Bunları burada açmayın.”' }],
        sonucMetni: { dogru: 'Kart boynunda, üstünde adın yazıyor.', komik: 'Sonunda kimliği de veriyorsun. Hemşire fotoğrafı geri vermek istemiyor.', yanlis: 'Mektup cebine, kimlik bankoya. Kart çıkıyor.' } },
      choices: [{ t: 'Refakatçi kartını aldın.', to: 'g2hat' }] },

    g2hat: { set: 'hastane', mood: 'gece', on: ['hatice'], adim: 'y2_gece.hatice', tepki: [
      { satir: 2, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, doğru söylüyorum.' }, { t: '(bir yudum al)', y: 0 }, { t: 'Bence güzel.', y: -1, ifade: 'saskin', cevap: 'Güzel mi? Senin damağını ben mi bozdum?' }] }],
      lines: [
      [N, 'Çay makinesinin önünde Hatice bozuk paralarını sayıyor. Makineye hafifçe bir tekme atıyorsun; iki bardak birden düşüyor.'],
      ['hatice', 'Hırsızlık bu. Hanımım duysa ikimizi de evden atar.'],
      ['hatice', 'Rengine bak. Bu çay değil, çayın hatırası.'],
      [N, 'Hatice bardağı iki eliyle tutuyor, içmiyor, ısınıyor. Sonra yoğun bakımın kapısına bakıp gülmeyi unutuyor.']],
      next: 'k5m' },

    k5m: { set: 'hastane', mood: 'hastane', on: ['doktor', 'hatice'], lines: [
      [N, 'Dördü geçerken yoğun bakımın kapısı açılıyor. Dr. Aylin elini kaldırıyor; kötü bir haber yok.'],
      ['doktor', 'Bir dakikalığına gözlerini açtı. Ritmi biraz düzeldi. Bir şey sordu: “Sofra kuruldu mu?”'],
      ['doktor', 'Bir de bir isim söyledi: Rıfat. Haber verilmesini istiyor. Rıfat Bey’e ulaşabilir misiniz?'],
      [N, '“Rıfat Efendi yıllar önce öldü” diyorsun. Doktor başını sallıyor; bu koridorda ölülerin adı çok anılıyor.'],
      [N, 'Kenan’ın sandalyesi boş, ceketi sırtlığında. Aradığında bir mesaj geliyor: “Az kaldı. Geliyorum.”', 'kenan_merdiven'],
      [N, 'Selim’in sözü aklında: babası bu gece gelecek. Onu nerede bekleyeceksin?']],
      ipucu: 'Kapıda karşılarsan konuşmayı sen başlatırsın. Beklersen o seni seçtiği yerde bulur.',
      sure: 9,
      choices: [
        { t: 'Kalk, asansörün önünde bekle. Geleni kapıda karşıla.', to: 'k6', set: 'kapida_karsila', toast: 'Asansörün göstergesi kıpırdıyor.' },
        { t: 'Yerinde otur. Gelene sırtını dön.', to: 'k6', set: 'sirtini_dondun', varsayilan: true, toast: 'Arkanda koridor, önünde buzlu bir cam.' }] },

    k6: { set: 'hastane', mood: 'gece', on: ['nevzat', 'selim?selim'], lines: [
      [N, 'Asansörün kapısı açılınca tam karşısındasın. Gri saçlı, bastonlu adam seni görünce hiç şaşırmıyor.', 'kapida_karsila'],
      [N, 'Arkanda bir baston sesi duruyor. Adam etrafından dolaşıp önüne geçiyor.', 'sirtini_dondun'],
      [N, 'Kucağında beyaz orkideler var. Onları boş bir sandalyeye bırakıp bastonunun gümüş başını iki eliyle kavrıyor.'],
      ['nevzat', 'Geçmiş olsun. Ben Nevzat Arslan. Sen küçük torun olmalısın; gözlerin dedenin gözleri.'],
      ['nevzat', 'Müzeyyen’i kırk yıldır tanırım. O masada o da vardı. Sana söylemediler mi?'],
      [N, 'Paltosunun iç cebinden krem rengi, kalın bir kâğıt çıkarıyor. En üstünde Arslan Otelleri’nin yaldızlı logosu var.'],
      ['nevzat', 'Bu gece imzalarsan hastane masrafı benden. Ağabeyinin borcu sabah kapanır. Siz de bir yıl yalıda kalırsınız, misafirim olarak.'],
      ['selim', 'Baba, yoğun bakımın kapısındayız.', 'selim'],
      ['nevzat', 'İş her kapının önünde yapılır oğlum.', 'selim']],
      ipucu: 'Soru sorarsan cevap verir. Ama onun anlattığı 1984 başkalarınınkiyle aynı olmayacak.',
      choices: [
        { t: 'Kâğıdı ikiye yırt: “Dedem size bir kere kaybetti. Ben kaybetmeyeceğim.”', to: 'k7', set: ['nevzat_red', 'k2_nevzat_red'], adim: 'y2_gece.nevzat', toast: 'Nevzat gülümsedi.',
          buyuk: 'Nevzat Arslan’ın kâğıdını yüzüne karşı yırttın. Bunu unutacak biri değil.' },
        { t: 'Zaman kazan: “Babaannem gözünü açmadan hiçbir şey imzalamam.”', to: 'k7', set: ['nevzat_oyala', 'k2_nevzat_oyala'], toast: 'Nevzat kâğıdı sandalyeye bıraktı.',
          buyuk: 'Nevzat’ı oyaladın. Kâğıdı hâlâ masada, kapı aralık.' },
        { t: 'Sor: “O masada babaannem ne arıyordu?”', to: 'k6b', set: ['nevzat_sordu', 'k2_nevzat_sor'], adim: 'y2_gece.nevzat',
          buyuk: '1984’ü Nevzat’a sordun. Artık onun anlattığını da biliyorsun.' }] },

    k6b: { set: 'hastane', mood: 'gece', on: ['nevzat', 'selim?selim'], lines: [
      ['nevzat', 'Demek gerçekten söylememişler. Otur evladım.'],
      ['nevzat', 'O masayı ben kurmadım. Bana bir mektup geldi; bir yer, bir saat ve tek bir cümle: “Cevdet bu gece her şeyini ortaya koyacak. Kazan ki bir daha oynamasın.”'],
      ['nevzat', 'İmza yoktu. Ama o lavanta kokulu kâğıdı Karahanlı Yalısı’nda çok gördüm.'],
      [N, 'Lavanta. Babaannenin odası, çekmeceleri, mendilleri kırk yıldır lavanta kokar.'],
      ['nevzat', 'Büyükannene sor. Uyanırsa.'],
      ['selim', 'Baba, yeter.', 'selim'],
      [N, 'Nevzat orkideleri hemşire bankosuna bırakıp asansöre yürüyor. Bastonunun sesi koridorda yankılanıyor.'],
      [N, 'Nevzat’ın anlattığı gece 1984’te. Selim “Babam o yılı hiç anmaz” demişti; babası şimdi o yılı kendi ağzıyla anlatıyor.', 'yuz_1984']], next: 'k6c' },

    k6c: { set: 'hastane', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Nevzat düğmeye basıyor. Kat göstergesi yavaş yavaş iniyor: sekiz, yedi, altı.'],
      [N, 'Dönüp sana bakıyor ve bastonunun ucuyla yere iki kere vuruyor; bir davet gibi, ya da bir sınav.'],
      [N, 'Asansör beşte. Bir şey soracaksan ya şimdi ya hiç.']],
      ipucu: 'Peşinden gidersen bir cevap daha alırsın; oturursan kendi cevabını aramaya başlarsın.',
      choices: [
        { t: 'Peşinden git: “O mektubu hâlâ saklıyor musunuz?”', to: 'k7', set: 'nevzat_asansor', toast: 'Nevzat asansörün kapısını tuttu.' },
        { t: 'Yerinde kal. Lavanta kokusunu aklına yaz.', to: 'k7', set: 'lavanta_hatirla', toast: 'Bir koku, bir kâğıt, bir oda.' }] },

    k7: { set: 'hastane', bolum: 'Şafak', mood: 'safak', on: [], lines: [
      [N, '“Kâğıt saklanmaz evladım,” diyor Nevzat, “kâğıt beklenir.” Kapı kapanıyor.', 'nevzat_asansor'],
      [N, 'Yırttığın kâğıdın iki yarısı yerde kalmış. Sabaha karşı temizlikçi süpürüp götürüyor.', 'nevzat_red'],
      [N, 'Nevzat’ın kâğıdı hâlâ sandalyede; üstüne altın kabartmalı kartını bırakmış.', 'nevzat_oyala'],
      [N, 'Bir ara uyuyakalmışsın. Uyandığında koridor şafakla ağarmış, kucağında bir hastane battaniyesi var.'],
      [N, 'Kenan’ın sandalyesinde yalnızca ceketi duruyor. Telefonu kapalı. Ceketin cebinden Sarıyer’de kesilmiş bir benzin fişi çıkıyor.'],
      [N, 'Hatice’nin sandalyesinde iki şey var: kırk yıldır boynundan çıkarmadığı pirinç anahtar ve dörde katlanmış bir not.'],
      [N, 'Notta Hatice’nin yuvarlak el yazısı: “Beni aramayın. Babamın evine gidiyorum. Sormam gereken biri var. Anahtar artık benim değil.”'],
      [N, 'Altında daha titrek bir satır var: “Hanımım yolda bana her şeyi söyledi.”', 'duydu_hatice'],
      [N, 'Anahtarın başında kabartma bir çapa var; mahzendeki demir kapının üstündekinin aynısı.', 'demir_kapi']],
      ipucu: 'Anahtar yalnızca sandığı açmıyordu.',
      choices: [
        { t: 'Anahtarı al, zincirini boynuna geçir.', to: 'k7b', set: ['anahtar', 'k2_anahtar_al'], toast: 'Anahtar artık sende.',
          buyuk: 'Hatice’nin pirinç anahtarını boynuna taktın. Hangi kapıyı açtığını henüz bilmiyorsun.' },
        { t: 'Sandalyede bırak: “O onun. Dönünce kendi alır.”', to: 'k7b', set: 'k2_anahtar_birak', guven: { hatice: +1 },
          buyuk: 'Anahtarı Hatice’ye bıraktın. Kendi kapısını o açacak.' }] },

    k7b: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Zincir boynunda soğuk. Anahtar gömleğinin altında, tam göğsünün ortasında duruyor.', 'anahtar'],
      [N, 'Notu katlayıp anahtarın yanına koyuyorsun. Hatice dönüp kendi alsın.', '!anahtar'],
      [N, 'Hatice’yi arıyorsun. Telefon iki kez çalıp kapanıyor. Bir dakika sonra tek kelimelik bir mesaj geliyor: “İyiyim.”'],
      [N, 'Selim gece babasının asansörü kapanınca kalkmış. “Onun ne yapacağını bilmem lazım” demişti. Telefonun sessiz.', 'selim'],
      [N, 'Selim’den yeni bir mesaj yok. Gece yazdığı son satır ekranda duruyor.', '!selim'],
      [N, 'Gündüz hemşireleri dinç ve gürültülü geliyor. Biri bankodaki orkidelere bir bardak su koyup “Ne güzel” diyor.'],
      [N, 'Kenan’ın ceketini katlayıp sandalyenin arkasına asıyorsun. Dönerse bulsun diye.'],
      [N, 'Cebinde dün geceki fener duruyor. Pili bitmek üzere; mahzendeki demir kapıyı ilk o fenerin titrek ışığında görmüştün.', 'fener_sende'],
      [N, 'Mahzende önce sandığı açmıştın. Demir kapıya bakmadın; ardındaki uğultuyu yalnızca Hatice duydu.', 'sandik_once'],
      [N, 'Selim’in “Babam o yılı hiç anmaz” dediği yıl, 1984, bu gece üçüncü kez karşına çıkıyor.', 'yuz_1984'],
      [N, 'Babaannenin sofrada “Bir şey sor bana” deyişini düşünüyorsun. Sorduğun sorunun cevabını hâlâ alamadın.', 'dede_soruldu'],
      [N, 'Merdivende gördüğün deri defter babaannenin göğsünde, sedyede gitmişti. Şimdi yoğun bakımda, bir komodinin üstünde.', 'merdivende']], next: 'k8' },

    k8: { set: 'hastane', mood: 'safak', on: ['doktor'], son: true, lines: [
      [N, 'Yoğun bakımın kapısı açılıyor. Dr. Aylin maskesini indiriyor; yüzünden bir şey okunmuyor.'],
      [N, 'Tam o sırada bankadan bir mesaj geliyor:'],
      [N, '“Sayın ilgili, ipotekli taşınmaza ilişkin dosyanız icra müdürlüğüne devredilmiştir. Tahliye tarihi: 9 gün sonra.”'],
      [N, 'Doktor konuşmaya başlıyor ve ilk kelimesi şu oluyor: “Maalesef...”']],
      gelecek: 'Gelecek bölümde: Dedenin Defteri. O geceyi dedenin gözünden sen oynayacaksın.' }
  }
};
