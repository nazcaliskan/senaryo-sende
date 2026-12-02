import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 8: "Kanarya Susunca"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis), sokak (Karaköy akşamı), ev (ev), gazino (Kavanoz'un yirmi beşinci yıl gecesi; 'disko' ışığı).
// Okunan önceki bayraklar: kanarya_dort / kanarya_iki / kanarya_bekle, tolga_oyun / tolga_red / tolga_dusun, gece_saril / gece_el / gece_ayril,
//   arda_is / arda_teselli / arda_ozur, mektup_affet / mektup_kiz / mektup_sus, kutu_baba, mulakat_evet / mulakat_hayir / mulakat_belki,
//   defne_kalkan / defne_sessiz, defne_hepsi, mezar_tolga, kaan_eski, roportaj_*.
// Delil: kanarya (k8 düğümüyle; yalnızca tuzak kurulduysa oraya varılır).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   defne_saril / defne_not / defne_soguk      Defne dönünce
//   tuzak_dort / tuzak_iki / tuzak_yok         kanarya tuzağı (C sürümü her iki tuzakta da yalnızca Tolga'ya gider)
//   c_son / c_bilmem / c_guven                 Tolga'ya "son sürüm" cevabı
//   kaan_tuzak_soyle / kaan_tuzak_sakla / kaan_bekle   Kaan'la Karaköy'de (ilk ikisi tuzakla)
//   baba_gonder / baba_ev / baba_birlikte      babanın yeni çizimi
//   dans_kaan / dans_arda / dans_defne / dans_nurten   gazinoda dans
//   tolga_izle / tolga_birak / defne_izle      Tolga gazinodan çıkıp telefonla konuşunca (tolga_izle: "Cem, son sürüm bende" duyuldu)
//   cikis_kaan / cikis_arda / cikis_yalniz     gazinodan kiminle çıktın
// Kanon: Sürümler. A: kapanış karesinde kum saati, "Bekle. Gör." (Kaan). B: kapanışta Kemal Amca'nın tavlası, "Ömür beklemekle geçer." (Nurten, baskı kontrolü).
//   C: kapanışta ters çevrilmiş telefonun ekranı aydınlanıyor, "Beşinci dakika senin." (yalnızca Tolga). D: kapanışta Arda'nın tilkisi bir bardağın yanında, "Demini bekle, dostunu bekle." (Arda).
//   İki sürümlü tuzakta yalnızca A (Kaan) ve C (Tolga). Gerçek final sürümü yalnızca Defne'de ve sende.
//   Kavanoz'un 25. yıl gecesi: Karaköy'de eski bir gazino, sahnede Selma'nın gençlik arkadaşı bir şarkıcı, Nurten Abla karaoke ("Kavanoz'da bir lokum").
//   Bitiş: Ozan Defne'ye Parlak'ın güncellenmiş sunumunun son karesini yollar: ters telefonun ekranı aydınlanıyor, "Beşinci dakika senin." → C → Tolga (tuzak kurulduysa).

export const cast = {};

export const bolum8 = {
  start: 'k0',
  nodes: {
    k0: { set: 'ofis', bolum: 'Bölüm 8 · Kanarya Susunca', on: ['defne', 'tolga', 'nurten'], lines: [
      [N, 'Bir kanaryanın sustuğunu duymak için önce onu kafese koymak gerekir. Bu hafta dört kafes, dört kâğıt, dört insan var; ve pazartesi sabahı Defne geri dönüyor.'],
      [N, 'Saat sekiz elli ve merdivenin başından hızlı, düzenli, sayan topuk sesleri geliyor: seksen dört, seksen beş, seksen altı. Mavi kapı açılıyor.'],
      [N, 'Defne kapıda duruyor; saçları yine sıkı bir at kuyruğunda, omzunda kalın çantası, elinde çelik termosu. Ama ceketinin cebinden taşan yapışkan notların rengi değişmiş: hepsi turuncu. Yeni sezon, yeni renk.'],
      [N, 'Ofis bir an susuyor. Nurten Abla gözlüklerini burnunun ucuna indiriyor; Tolga masasından kalkıp sıcak sesi ve bol kahkahasıyla kollarını açıyor.'],
      ['tolga', 'Defne! Kızım! Hoş geldin! Simit bendendir, bugün sana iki tane! Ben de sana söyleyeyim, o dosya meselesi... boş ver. Herkesin başına gelir. Ben bir şey demiyorum.'],
      [N, 'Tolga Defne’ye sarılıyor; Defne kaskatı, kollarını Tolga’nın sırtına koymuyor, yanında tutuyor. Tolga bunu hissediyor mu? Gülerek geri çekilip bir simit uzatıyor; Defne simidi alıyor ama teşekkür etmiyor.'],
      [N, 'Defne’nin cebinde üstüne bir isim yazılmış katlanmış bir not var ve şimdi o ismin sahibi ona simit uzatıyor. Defne’nin simidi tutan parmakları bembeyaz.', 'defne_hepsi'],
      [N, 'Nurten Abla kalkıp Defne’nin yanına geliyor ve hiçbir şey söylemeden masasından getirdiği kurdeleli şekerci kutusunu Defne’nin masasına bırakıyor; açılmamış, Tolga’nın getirdiği kutu.'],
      ['nurten', 'Senin olsun kızım. Ben şekerci lokumu yemem. Benim lokumum benim.'],
      [N, 'Tolga bunu görüyor ve yüzü bir an kıpırdıyor. Sonra gülüyor. “Nurten Abla hep cömerttir” diyor. Kimse gülmüyor; şaka, alıcı bulamadan iade ediliyor.'],
      [N, 'Defne’yi herkesin önünde savunmuş, kanıtlayacağım demiştin. Defne bunu unutmamış; masasına giderken gözleri seni bulup bir saniye duruyor.', 'defne_kalkan'],
      [N, 'Defne uzaklaştırıldığında susmuş, elini sıkmıştın. Defne masasına giderken sana bakmıyor; ama masasının kenarında, senin tarafında turuncu bir not var.', 'defne_sessiz'],
      [N, 'Kaan’ın masası boş: ne laptopu var ne bardağı. İki hafta. Brif artık Defne’nin değil, onun sandalyesinde uyuyor; nöbet yeri değişmiş.'],
      [N, 'Defne masasına oturup termosunu açıyor ve sana bakıyor. Ofisteki herkes ikinizi izliyor; en çok da Tolga.']],
      ipucu: 'Defne’yi nasıl karşıladığın herkesin önünde olacak. Tolga da izliyor. Bazen en sıcak karşılama, en görünmez olanıdır.',
      choices: [
        { t: 'Kalk, Defne’ye sarıl. Herkesin önünde.', to: 'k0b', set: 'defne_saril', guven: { defne: +1 } },
        { t: 'Masasına turuncu bir not yapıştır: “Kafes hazır.”', to: 'k0b', set: 'defne_not', guven: { defne: +1, kaan: +1 } },
        { t: 'Soğuk dur. Başını salla. Tolga ortaklığınızı bilmesin.', to: 'k0b', set: 'defne_soguk' }] },

    k0b: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Kalkıp Defne’ye sarılıyorsun. Defne bir an kaskatı kalıyor, sonra eriyor; kolları sırtında, termos ensende, soğuk. Kulağına fısıldıyor: “Seksen altı. Bu sabah iki kere saydım.”', 'defne_saril'],
      [N, 'Tolga bunu izleyip gülüyor ve kupasını kaldırıyor. “Ortaklar!” diyor. Bu kelimeyi nereden biliyor? Defne’nin kolları bir an sıkılaşıyor, sonra bırakıyor.', 'defne_saril'],
      [N, 'Turuncu notu Defne’nin ekranının kenarına yapıştırıyorsun. Defne okuyor, notu söküp avucunda tutuyor, sonra bir sırrı yutar gibi bir an dudaklarına götürüyor. Gülüyor, gözleri ıslak.', 'defne_not'],
      [N, 'Uzaktan başını sallıyorsun, Defne de sallıyor; kimse bir şey anlamıyor. Belki Tolga anlıyor, belki anlamıyor. Defne’nin dudağının kenarı bir milim kalkıyor: anladı.', 'defne_soguk'],
      [N, 'Tolga ofisin ortasına gelip kollarını açıyor ve Selma Hanım’ın sesini taklit ediyor, ayaklarıyla terlik sesi bile çıkarıyor; Nurten Abla istemeden burnundan gülüyor.'],
      [N, 'Ofisin havası iki haftadır ilk kez hafifliyor; biri radyoyu açıyor, biri pencereyi, Haliç’ten bir martı sesi giriyor. Tolga radyonun sesini açıp bir şarkıya bilerek yanlış sözlerle eşlik ediyor ve Nurten Abla gülerek “Tövbe” diyor.'],
      ['tolga', 'Arkadaşlar! Final sunumuna on bir gün. Kaan izinde, dosya bende. Bu hafta her şey benden geçecek. Son sürümü perşembe kilitleyeceğiz. Bir de cumartesi gecesi, unutmayın: Kavanoz yirmi beş yaşında. Gazino! Selma ısmarlıyor!'],
      [N, 'Herkes alkışlıyor, Tolga eğilip selam veriyor. Sonra sana dönüp göz kırpıyor. “Çırak” diyor. “Sen bende kal. Son sürümü sen ve ben hazırlayacağız.”'],
      [N, 'Defne masasından sana bakıyor; gözlerinde dört harf var: A, B, C, D.']],
      next: 'k1' },

    k1: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Salı gecesi, ofis boş. Demlik’in panosunun arkasında, örtünün altında ortaklığınızın panosu bekliyor. Defne örtüyü kaldırıyor; bir haftada değişen her şey burada, ama bir şey eksik.'],
      [N, 'Kırmızı ip; hâlâ boşta ya da hâlâ bağlı. Defne önce ipe, sonra sana bakıyor.'],
      ['defne', 'Babamın eczanesinde bir şey öğrendim. Reçete yıldızları bir işe yarıyor, çünkü kalfalar bilmiyor. Bilirlerse yıldız işe yaramaz. Bu tuzak da öyle. Kimse bilmemeli. Kaan bile.'],
      [N, 'Eczanede Defne dört harf yazmıştı: A, B, C, D; dört kanarya. Şimdi o reçete kâğıdı panonun ortasında.', 'kanarya_dort'],
      [N, 'Eczanede Defne iki harf yazmıştı: A ve C, Kaan ve Tolga; iki kanarya. Şimdi o kâğıt panonun ortasında, arasında iki boş satırla.', 'kanarya_iki'],
      [N, 'Eczanede beklemeye karar vermiştiniz. Ama Kaan izinde ve dosya Tolga’da; beklemek artık bir seçenek mi? Defne reçete kâğıdını önlüğünden çıkarıp boş hâliyle panoya iğneliyor.', 'kanarya_bekle'],
      [N, 'Defne termosundan iki kapak çay döküyor. Bu gece içinde ne tarçın var ne nane ne karanfil; sade, koyu, acı. “Bu gece süssüz” diyor. “İşimiz süssüz.”'],
      [N, 'Defne dizüstünü açıyor: final sunumu, otuz sekiz sayfa. Kadıköy’ün yüzleri, kum saati, ince belli bardaklar; son sayfadaki kapanış karesi ise hâlâ boş, bir cümle bekliyor.'],
      ['defne', 'Kapanış karesi. Her sürümde farklı bir kapanış. Feride Hanım’ın en son göreceği şey; Parlak da en çok onu çalmak ister. Bak, dört taslak yaptım.'],
      [N, 'Defne dört kare gösteriyor. A: bir kum saati, son kum tanesi düşüyor, “Bekle. Gör.” B: Kemal Amca’nın tavlası, zarlar havada, “Ömür beklemekle geçer.” C: ters çevrilmiş bir telefon, ekranı birden aydınlanıyor, “Beşinci dakika senin.” D: bir bardağın yanında küçük bir tilki, “Demini bekle, dostunu bekle.”'],
      ['defne', 'A Kaan’a. B Nurten Abla’ya; baskı kontrolü için ona gider zaten. C Tolga’ya. D Arda’ya; storyboard için. Gerçek kapanış ikimizde kalır. Ya da yalnızca A ve C. Ya da hiçbiri.'],
      [N, 'Tolga’ya teklifiyle ilgileniyormuş gibi yapmıştın: “Bana yalnızca hangi sürümün son olduğunu söylersin.” Tolga’nın kapısı açık; C için mükemmel bir kapı.', 'tolga_oyun'],
      [N, 'Tolga’nın teklifini reddetmiştin ve Tolga artık sana daha dikkatli bakıyor. Dikkatli bir göze tuzak kurmak daha zordur.', 'tolga_red'],
      [N, 'Arda’yı Selma Hanım’a önermiştin ve Selma Hanım kabul etti; Arda bu hafta serbest çizer olarak Kavanoz’da. D sürümü onun masasına gidecek.', 'arda_is'],
      [N, 'Pencereden Haliç’in gece ışıkları görünüyor; köprüde son oltacılar, kovalarının yanında termoslarıyla. Onlar da bekliyor. Bu şehirde herkes bir şey bekliyor: bir balık, bir vapur, bir kanarya.'],
      [N, 'Kırmızı ip, dört kâğıt, bir kapanış karesi; ve saat gece yarısına yaklaşıyor.']],
      ipucu: 'Bir tuzak ne kadar genişse o kadar kesin, ama o kadar acımasız. Hiç kurmamak birini korur; belki de yanlış kişiyi.',
      choices: [
        { t: '“Dört sürüm. Herkese. Kanarya hangisiyse.”', to: 'k1b', set: 'tuzak_dort', guven: { defne: +1, kaan: -1 } },
        { t: '“İki sürüm. Kaan ve Tolga. Nurten Abla’yla Arda’yı bunun dışında tutalım.”', to: 'k1b', set: 'tuzak_iki', guven: { kaan: -1, arda: +1 } },
        { t: '“Hiçbiri. Kimseyi kafese koymayalım. Başka bir yol buluruz.”', to: 'k1b', set: 'tuzak_yok', guven: { kaan: +1, defne: -1 } }] },

    k1b: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Defne dört dosya kaydediyor; dört farklı ad, dört farklı tarih, dört farklı kapanış. Her birinin özelliklerine gizli bir harf yazıyor: A, B, C, D. Sonra gerçek dosyayı bir USB belleğe kopyalayıp sana veriyor.', 'tuzak_dort'],
      ['defne', 'Bu sende. Gerçeği. Kimseye verme. Annenin kabı gibi: hepsini sakla.', 'tuzak_dort'],
      [N, 'Defne iki dosya kaydediyor, A ve C, sonra gerçek dosyayı bir USB belleğe kopyalayıp sana uzatıyor. “İki kanarya” diyor. “Biri susacak. Ya da ikisi de öter, o zaman yanılmışız.”', 'tuzak_iki'],
      [N, 'Defne dizüstünü kapatıp uzun süre bir şey demiyor. Sonra reçete kâğıdını panodan söküp katlıyor ve termosunun kapağına yapıştırıyor. “Peki” diyor. “Ama bir şey olursa, bu kâğıt burada.”', 'tuzak_yok'],
      ['defne', 'Biliyor musun, belki haklısın. Babam da öyle der: bazen ilacı vermemek de bir tedavidir. Ama bazen hastalık bekler.', 'tuzak_yok'],
      [N, 'Panoyu örtüp ışıkları kapatıyorsunuz ve merdivenden yan yana iniyorsunuz; Defne fısıltıyla sayıyor. Seksen altı. Hanın kapısında duruyor.'],
      ['defne', 'Yarın Tolga sana soracak. Hangisi son, diye. Ne diyeceğini önceden düşün. Yüzün her şeyi söyler senin. Bunu ilk günden biliyorum.']],
      next: 'k2' },

    k2: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Çarşamba öğleden sonra, ofis yarı boş: Nurten Abla bankada, Defne telefonda Feride Hanım’ın asistanıyla konuşuyor. Tolga seni masasına çağırıyor; kupasını yanına çekmiş, çayını tazelemiş.'],
      [N, 'Tolga’nın ekranında final sunumunun klasörü açık; şifreli. Kaan şifreyi pazartesi, Selma Hanım’ın odasında, onun önünde, dişlerini sıkarak vermiş.'],
      [N, 'Tolga’nın ekranının kenarına bir fotoğraf sıkıştırılmış: kıvırcık saçlı, elinde eskiz defteri olan bir kız, Elif. Köşesine Tolga’nın yuvarlak el yazısıyla Milano’daki serginin açılış tarihi yazılmış: gelecek cuma.'],
      ['tolga', 'Çırak. Klasörde birkaç sürüm var. Defne kaydetmiş. Kızım düzenlidir ama çok düzenli olunca insan kayboluyor. Hangisi son? Perşembe kilitleyeceğim, Selma’ya göstereceğim. Hangisi?'],
      [N, 'Ekranda dosya adları sıralanmış: aynı başlık, farklı tarihler, farklı saatler. Biri en yeni görünüyor: dün gece, saat on bir elli iki. Defne o dosyanın özelliklerine bir harf yazmıştı: C.', '!tuzak_yok'],
      [N, 'Ekranda tek bir dosya var: gerçek sürüm. Defne başka hiçbir şey kaydetmedi; Tolga’nın açtığı dosya, finalde Feride Hanım’ın göreceği dosya olacak.', 'tuzak_yok'],
      [N, 'Tolga’nın masasında simit kırıntıları, bir yığın kâğıt ve açık duran kahverengi defteri var. Bir sayfada senin ilk haftadaki iki kelimen, Tolga’nın el yazısıyla: “Demini bekle.” Altında eklemeleri, kenarında bir çay halkası.'],
      [N, 'Tolga’nın gözleri sende; sıcak, abi gibi. Ama parmakları farenin üstünde bekliyor; bir tık uzakta.'],
      [N, 'Ona Parlak’taki yirmi üçüncü katı, cam duvarları, deniz manzarasını sormuştun; o gün sana kapıyı göstermişti. Şimdi kapının anahtarını istiyor.', 'tolga_oyun'],
      [N, 'Ona “düşüneyim” demiştin. Tolga şimdi düşündüğünün bir işaretini bekliyor; bir dosyanın adında.', 'tolga_dusun'],
      ['tolga', 'Hadi. Kaan yokken bu iş bizim. Sen ve ben. İlk günkü gibi.']],
      ipucu: 'Tolga bir dosya soruyor. Ama asıl sorduğu sana ne kadar güvenebileceği. Ne dersen de, yüzün de bir şey söyleyecek.',
      choices: [
        { t: '“En yenisi abi. Dün gecenin.” Gülümse.', to: 'k2b', set: 'c_son' },
        { t: '“Bilmiyorum abi. Defne’ye sor.”', to: 'k2b', set: 'c_bilmem', guven: { defne: -1 } },
        { t: '“Abi, sen bana güveniyor musun?” Gözlerine bak.', to: 'k2b', set: 'c_guven', guven: { kaan: +1 } }] },

    k2b: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Tolga tıklıyor ve dosya açılıyor: otuz sekiz sayfa. Hızla çevirip kapanış karesinde duruyor, uzun uzun bakıyor ve gülümsüyor.', 'c_son'],
      ['tolga', 'Güzel. Bu çok güzel. Kimin fikri? Defne’nin mi? Seninki mi? Neyse. Takımın. Perşembe kilitliyoruz.', 'c_son'],
      [N, 'Tolga’nın gözleri kapanış karesinde bir süre daha kalıyor: ters çevrilmiş bir telefon, aydınlanan ekran, “Beşinci dakika senin.” Dudaklarını kıpırdatıp cümleyi sessizce tekrarlıyor; ezberliyor gibi.', 'c_son'],
      [N, 'Tolga dosyayı kapatıp kupasından, gövdesinden tutarak bir yudum alıyor ve sana göz kırpıyor. Midende bir şey dönüyor; bir yalanın sıcaklığı, bir tuzağın soğukluğu.', 'c_son'],
      [N, 'Tolga başını sallıyor. “Defne” diyor. “Peki. Sorarım.” Ama kalkmıyor; ekrana bakıp fareyi en yeni dosyanın üstünde tutuyor ve sana bakmadan tıklıyor.', 'c_bilmem'],
      [N, 'Tolga dosyayı açıp kapanış karesine bakıyor ve duyamayacağın bir şey mırıldanıyor. Sonra dosyayı kapatıyor. “Sorarım Defne’ye” diyor yine. Sormuyor.', 'c_bilmem'],
      [N, 'Tolga bir an donuyor, sonra kalın, bol bir kahkaha atıyor. “Güvenmez miyim çırak?” diyor. “İlk günden beri.” Ama gözleri bir saniye ekrana kayıp sana dönüyor; bir saniye fazla.', 'c_guven'],
      ['tolga', 'Asıl sen bana güveniyor musun? Kaan’dan sonra? Nurten’in dedikodularından sonra? O masamı karıştıran çocuktan sonra?', 'c_guven'],
      [N, 'Tolga tıklıyor ve en yeni dosya açılıyor. Kapanış karesine kadar hızla çevirip “Tamam” diyor. “Bu. Belli zaten.”', 'c_guven'],
      [N, 'Tolga kupasını kaldırıyor; çayı soğumuş, yine de içiyor. Ekranı kilitleyip kalkıyor ve her zamanki gibi kupasını yanında götürerek mutfağa gidiyor.'],
      [N, 'Defne telefondan başını kaldırıp sana bakıyor ve başıyla soruyor: tamam mı? Başını sallıyorsun; ya da sallamıyorsun da yüzün senin yerine sallıyor.']],
      next: 'k2c' },

    k2c: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Perşembe sabahı. Selma Hanım’ın kuralı belli: final sunumu basılmayacak. Yalnızca Feride Hanım’a bırakılacak tek bir kopya, kalın kâğıda, renkli basılacak; onu da sunum sabahı yalnızca Nurten Abla, kendi şifresiyle basacak. Bugün sadece deneme baskısı var.'],
      [N, 'Nurten Abla yazıcının başında. Brif’i yazıcının üstünden indirip kucağına almış, kedi mırlıyor. Yazıcı ısınırken Nurten Abla gözlükleri burnunun ucunda, bir sayfayı ışığa tutuyor.'],
      ['nurten', 'Gel bakayım buraya. Bu kâğıtta bir tuhaflık var. Son sayfa. Tavla. Kemal Amca mı bu? “Ömür beklemekle geçer.” Güzel. Ama Defne dün bana başka bir şey göstermişti. Bir kum saati. Hangisi doğru? Ben yirmi altı yıldır bu ofiste iki farklı son sayfa görmedim.', 'tuzak_dort'],
      ['nurten', 'Gel bakayım buraya. Bu deneme baskısı. Son sayfada bir telefon, bir bardak. Güzel. Ama Defne dün bana başka bir şey göstermişti, ekrandan. Bir kum saati. Hangisi doğru? Ben yirmi altı yıldır bu ofiste iki farklı son sayfa görmedim.', 'tuzak_iki'],
      ['nurten', 'Gel bakayım buraya. Deneme baskısı. Son sayfa güzel. Defne’nin işi, belli; her şey yerli yerinde. Ben bir şey demiyorum. Ama bu sefer kâğıdı ben basıyorum, misafir girişinden değil. Kendi adımla.', 'tuzak_yok'],
      [N, 'Nurten Abla’nın gözleri sende; bilmiş, yarım bir gülümseme. Yirmi altı yıllık bir muhasebeci iki farklı son sayfayı fark eder; elbette eder, bir kuruşluk farkı bile kaçırmayan göz bu.', '!tuzak_yok'],
      [N, 'Nurten Abla sayfayı yazıcının tepsisine geri koyup Brif’i yazıcının üstüne bırakıyor; kedi sıcak kâğıtların üstüne kıvrılıyor. Nurten Abla ellerini yeleğine siliyor.'],
      [N, 'Maaş gününde dosyayı Nurten Abla’yla satır satır birlikte kapatmıştın. O gün dile getirilmemiş bir ortaklık başlamıştı.', 'puantaj_yardim'],
      [N, 'İlk gün Nurten Abla’nın bütün dedikodularını dinlemiştin ve o günden bu yana sana her şeyi bir lokumla birlikte uzattı.', 'nurten_dinle'],
      ['nurten', 'Ben bir şey demiyorum. Ama bir şey soruyorum. Bana bir şey söyleyecek misin, yoksa ben bilmiyormuş gibi mi yapayım? İkisini de iyi yaparım.']],
      ipucu: 'Nurten Abla bir şey fark etti. Ona söylemek bir ortak kazandırır, ama bir ağız da. Söylememek bir sırrı korur, belki bir dostu kırar.',
      choices: [
        { t: '“Bu bir tuzak Abla. Kanarya. Kimseye söyleme.”', to: 'k2d', set: 'nurten_ortak', guven: { defne: -1 } },
        { t: '“Defne titizdir Abla. Birkaç taslak var, o kadar.”', to: 'k2d', set: 'nurten_bilmesin' },
        { t: '“Sen bilmiyormuş gibi yap Abla. Ama izle. Bir şey görürsen bana söyle.”', to: 'k2d', set: 'nurten_izle', guven: { kaan: +1 } }] },

    k2d: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla’nın gözleri önce büyüyor, sonra küçülüyor. Bir lokum alıp uzun uzun çiğniyor. “Kanarya” diyor sonunda. “Babam madenciydi, Zonguldak’ta. Kanarya bilirim.” Gözlükleri buğulanıyor.', 'nurten_ortak'],
      ['nurten', 'Kimseye söylemem. Yirmi altı yıldır herkesin maaşını bilirim, kimseye söylemedim. Bunu da söylemem. Ama şunu bil: bu bir lokum değil. Bu ağır.', 'nurten_ortak'],
      [N, 'Nurten Abla yavaşça başını sallıyor. “Titizdir” diyor. “Doğru.” Gözleri bir saniye fazla sende kalıyor, sonra yazıcıya dönüyor. Bir şey anladı mı? Anlamadıysa bile bir şey hissetti.', 'nurten_bilmesin'],
      [N, 'Nurten Abla bilmiş, yarım bir gülümsemeyle gülümsüyor. “Bilmiyormuş gibi yapmak benim mesleğim” diyor. “Yirmi altı yıl. Ben bir şey demiyorum. Ama görürüm.” Gözlüklerini yeleğiyle silip takıyor ve ofise, Tolga’nın masasına bakıyor.', 'nurten_izle'],
      [N, 'Yazıcı homurdanarak deneme baskısını bitiriyor. Nurten Abla sayfaları alıp kendi çekmecesine koyuyor, kilitliyor ve anahtarı bu sefer yeleğinin cebine değil, boynundaki ince zincire takıyor. Güvenlik seviyesi: Nurten.']],
      next: 'k3' },

    k3: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Perşembe akşamı, Karaköy. Hanın önündeki sokakta, simitçinin boş tablasının yanında biri bekliyor; siyah ceket yok, cumartesi sabahki gri kapüşonlu var. Kaan.'],
      [N, 'İzindeki biri işyerinin kapısında beklemez, ama Kaan bekliyor; elleri cebinde, ayaklarını yere vuruyor. Seni görünce elini kaldırıp yarım bir selam veriyor.'],
      ['kaan', 'Ofise giremem. Selma yasakladı. Ama sokak serbest. Sokak kimsenin masası değil.'],
      [N, 'Karaköy’ün akşamında yürüyorsunuz: balıkçılar, meyhaneler, rıhtım. Kaan’ın adımları yavaş; on gündür ilk kez acele etmiyor gibi.'],
      [N, 'Mezarlık gecesi ona sarılmıştın ve on gündür görüşmediniz. Kaan’ın seni arayan gözlerinde bir soru var; cevabını bildiği bir soru.', 'gece_saril'],
      [N, 'Mezarlık gecesi elini tutmuştun; “Bu iş bitince” demişti. Bu iş bitmedi. Ama Kaan elini cebinden çıkarıp yanında sallıyor, bir karış ötede.', 'gece_el'],
      [N, 'Mezarlık gecesi “önce bu iş bitsin” demiştin ve Kaan bunu hatırlıyor; aradaki mesafeyi saygıyla bir adım fazla tutuyor.', 'gece_ayril'],
      ['kaan', 'İzin iyi bir şey. İlk kez on yılda. Annemin menemenine iki kez gittim. Babam bir kez güldü. Bir kez. Saydım. Bir de... Defne bana bir dosya yolladı dün. “Son sürüm. Kontrol et.” Kapanış karesinde bir kum saati. “Bekle. Gör.”', '!tuzak_yok'],
      ['kaan', 'İzin iyi bir şey. İlk kez on yılda. Annemin menemenine iki kez gittim. Babam bir kez güldü. Bir kez. Saydım. Selma bana dosyayı göstermiyor. İyi. Görmezsem dokunamam.', 'tuzak_yok'],
      [N, 'Kaan’ın sesi izin günlerinde değişmiş; daha yavaş, daha alçak, ofisteki keskin uçları törpülenmiş gibi. Konuşurken önce bir martıya, sonra sana, sonra yine martıya bakıyor.'],
      [N, 'Kaan rıhtımın kenarında durup sana dönüyor. Gözlerinde bir şey parlıyor; şüphe değil, zekâ.', '!tuzak_yok'],
      ['kaan', 'Kum saati güzel. Ama Defne bana neden kontrol için dosya yollar? İzindeyim. Kimseye bir şey kontrol edemem. Bir şey var. Bana bir şey söyleyecek misin?', '!tuzak_yok'],
      [N, 'Kaan’ın yüzünde izin boyunca tıraş olmamış bir sakal gölgesi var; onu ofiste hiç böyle görmedin. Daha genç, daha yorgun, daha gerçek; elleri artık ceplerinde değil, yanında, rahat.'],
      [N, 'Rıhtıma bir vapur yanaşıyor ve ışıkları suyu tutuşturuyor. Kaan cevabını bekliyor; martılar ışıkların içinde sapsarı.']],
      ipucu: 'Kaan zeki. Bir tuzağı sezdiğinde, ona içinde olduğunu söylemek ya güveni büyütür ya tuzağı bozar. Söylememek ise başka bir şeyi bozabilir.',
      choices: [
        { t: '“Bu bir kanarya, Kaan. Sana da bir sürüm verdik. Herkese.”', to: 'k3b', set: 'kaan_tuzak_soyle', if: '!tuzak_yok', guven: { kaan: +1, defne: -1 } },
        { t: '“Bir şey yok. Defne titizdir, herkese yolluyor.”', to: 'k3b', set: 'kaan_tuzak_sakla', if: '!tuzak_yok', guven: { defne: +1 } },
        { t: 'Bir şey söyleme. Yanına geç, rıhtımın kenarına otur.', to: 'k3b', set: 'kaan_bekle', guven: { kaan: +1 } }] },

    k3b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan bir an sana bakıyor, sonra önce burnundan, sonra bütün yüzüyle gülmeye başlıyor. “Kanarya” diyor. “Beni de kafese koydunuz. İyi. Doğru. Ben de olsam koyardım.” Sonra ciddileşiyor. “Kendini de koydun mu?”', 'kaan_tuzak_soyle'],
      ['kaan', 'Bunu bana söylediğin için teşekkür ederim. Kanaryam artık ötemez. Ama ben ötmeyecektim zaten. Bunu bilmen lazımdı, bunu da biliyorum.', 'kaan_tuzak_soyle'],
      [N, 'Kaan başını sallıyor. “Defne titizdir” diyor. Bir şey anlamış ama sormuyor; kâğıdı açmayan bir adamın sabrıyla. “Peki. Kontrol ettim. Kum saati güzel.”', 'kaan_tuzak_sakla'],
      [N, 'Ama gözleri bir an sende fazla kalıyor. Biliyor; ya da bilmek istemiyor. Bir tuzağın içinde olduğunu sezip bunu sana söyletmemek, Kaan’ın sana verebileceği en sessiz hediye.', 'kaan_tuzak_sakla'],
      [N, 'Rıhtımın kenarına oturuyorsun ve ayakların suyun üstünde sallanıyor. Kaan bir an durup yanına oturuyor; omuzlarınız değiyor ve hiçbir şey söylemiyorsunuz.', 'kaan_bekle'],
      [N, 'Vapur kalkıyor; dalgalar rıhtıma çarpıp ayakkabılarının ucunu ıslatıyor. Kaan on günlük bir gülüşle gülüyor. “Bu da mezarlığa girmez” diyor. “Bu da çekmecenin dışında kalır.”', 'kaan_bekle'],
      [N, 'Kaan kalkıp ceketini, yani kapüşonlusunu düzeltiyor. “Cumartesi gazino” diyor. “Selma beni de çağırdı. İzindeyim ama yirmi beşinci yıl izin tanımaz, dedi. Geleceğim.”'],
      [N, 'Kaan Haliç’ten gelen serin rüzgârın kaldırdığı ceketinin yakasını düzeltmek için elini uzatıyor; bir saniye. Sonra elini geri çekip cebine sokuyor, sanki hiçbir şey yapmamış gibi.'],
      [N, 'Kaan Galata’ya doğru yokuşu tırmanıyor ve sokak lambasının altında bir saniye duruyor. Bu sefer dönüp bakıyor ve el sallıyor; sonra köşeyi dönüyor. Gelişme kaydedildi.']],
      next: 'k4' },

    k4: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Cuma akşamı Kurtuluş’taki evde bir şey değişmiş: mutfak masasında, ekmek sepetinin yanında babanın deri defteri açık duruyor. Artık kimse saklamıyor.'],
      [N, 'Annen ocağın başında, baban kalemi elinde masada. Defterde yarım bir çizim var: bir mutfak, bir ocak ve saçları topuz, elinde üstüne sarı kâğıt yapıştırılmış bir saklama kabı tutan bir kadın.'],
      [N, 'Mutfağın penceresi açık. Annen pencereyi açık tutmayı hiç sevmez; sinek girer, toz girer, komşunun sesi girer. Ama bu akşam açık ve dışarıdan bir çocuk sesiyle ıhlamur kokusu giriyor. Çay dışarıyı da içine almalı.'],
      [N, 'Annen arada bir dönüp çizime bakıyor. “Burnumu büyük yapmışsın” diyor. “Gerçekçi” diyor baban. Annen kepçeyle babanın omzuna hafifçe vuruyor ve ikisi de gülüyor; kırk bir yılın ilk sanat eleştirisi.'],
      [N, 'Zarfın gecesinde babanı annene doğru itmiştin ve o geceden beri ev başka türlü. Annen babanın çizimlerine kırk bir yıl önce bakmadığı gibi değil, şimdi bakıyor.', 'mektup_affet'],
      [N, 'Zarfın gecesinde annene “benim kapımı da kapatıyorsun” demiştin ve annen iki gün seninle konuşmadı. Bu akşam önüne bir tabak koyuyor; bir kepçe fazla.', 'mektup_kiz'],
      [N, 'Zarfın gecesinde üç bardak çay doldurmuştun. O geceden beri her akşam masada, kimse söylemeden, üç bardak çay oluyor.', 'mektup_sus'],
      [N, 'Masanın köşesinde ikinci zarf duruyor: tapu müdürlüğünün mülakat daveti, final günü, saat on. Annen zarfı kaldırmamış, ama üstüne bir şey de koymamış.'],
      [N, 'Mülakata gideceğini söylemiştin. Annen o geceden beri zarfı her gün bir kez okuyup yerine koyuyor.', 'mulakat_evet'],
      [N, 'Mülakata gitmeyeceğini söylemiştin. Annen zarfa dokunmuyor; ama zarf hâlâ masada, atılmamış.', 'mulakat_hayir'],
      [N, 'Henüz kimseye bir şey söylemedin; zarf çantanda, KPSS kitabının yanında. Annen soruyor mu? Sormuyor; bekliyor.', 'mulakat_belki'],
      ['baba', 'Bak. Bitti. Senin için. Kırk bir yıl sonra ilk kez bir şey bitirdim.'],
      [N, 'Baban defterden bir sayfa koparıp sana uzatıyor: annen, ocak, saklama kabı. Kabın üstündeki sarı kâğıtta minicik harflerle “Biri kimseye” yazıyor, köşede de “R.” var.'],
      ['anne', 'Bir dergi varmış. Hâlâ çıkıyormuş. Aynı dergi. Kırk bir yıl. Babana dedim, gönder bir tane. Ne kaybeder? Gülüyor bana. Sen söyle.']],
      ipucu: 'Babanın çizimi bir kapı. Kırk bir yıl önce kapanmıştı. Şimdi kimin açacağı, nasıl açılacağı bu masada konuşuluyor.',
      choices: [
        { t: '“Gönder baba. Ben postaya veririm. Bu sefer gerçekten.”', to: 'k4b', set: 'baba_gonder', guven: { anne: +1 } },
        { t: '“Gönderme baba. Bu çizimler bizim. Bu evin.”', to: 'k4b', set: 'baba_ev' },
        { t: '“Bir tane de ben çizeyim. Birlikte gönderelim.”', to: 'k4b', set: 'baba_birlikte', guven: { anne: +1, arda: +1 } }] },

    k4b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Baban önce sana, sonra annene bakıyor; annen başını sallıyor. Baban defterden üç sayfa koparıp bir zarfa koyuyor ve üstüne derginin adresini kırk bir yıl önceki el yazısıyla yazıp zarfı sana uzatıyor.', 'baba_gonder'],
      [N, 'Zarfı alıyorsun; hafif, kırk bir yıl hafif. Pazartesi sabahı postaneye gidecek. Annen ocağın başından sesleniyor: “Pulunu ben alırım. Kırlangıçlı olsun.”', 'baba_gonder'],
      [N, 'Baban gülümseyip defteri kapatıyor. “Haklısın” diyor. “Bizim.” Annen bir şey demiyor ama kepçeyi bir kez fazla karıştırıyor, sonra babanın omzuna dokunuyor. “Ama ben görmek istiyorum” diyor. “Her akşam.”', 'baba_ev'],
      [N, 'Baban sana sertten yumuşağa dördüncü kalemi uzatıyor. Defterin boş bir sayfasına bir martı çiziyorsun; yine beceriksiz, yine gagası büyük. Baban yanına bir martı daha çiziyor ve annen ikisinin altına yazıyor: “Recep ve çocuğu.”', 'baba_birlikte'],
      [N, 'Annen yazdığını görünce kendi kendine gülüyor. “Ben de bir şey kattım” diyor. “Zarfa ben koyarım.” Sayfayı katlayıp zarfa koyuyor; babanın elini bırakmadan.', 'baba_birlikte'],
      [N, 'Yemekte annen sana ilk kez iş hakkında olmayan bir soru soruyor: “Yarın gece gazino mu?” Başını sallıyorsun. Annen bir şey düşünüyor, sonra kalkıp yatak odasına gidiyor ve elinde bir kutuyla dönüyor.'],
      ['anne', 'Bunu giy. Benim nişan gecemden. Kırk bir yıl. Hâlâ duruyor. Rengi biraz soldu ama gazino ışığında kimse fark etmez. Ben bir şey demiyorum. Ama giy.'],
      [N, 'Annen kutuyu açmadan önce bir an elinde tutuyor. Kapağında soluk bir etiket var: Kurtuluş’ta bir terzi dükkânının adı ve yedi haneli bir telefon numarası. Annenin babasının dükkânı.'],
      [N, 'Kutunun içinde lacivert, ince, kenarları elle işlenmiş bir şal var; terzi kızının elleri. Şalı omzuna atıyorsun, annen düzeltiyor; bir kez, sonra bir kez daha.']],
      next: 'k5' },

    k5: { set: 'gazino', mood: 'disko', on: ['selma', 'nurten', 'tolga', 'kaan', 'defne'], lines: [
      [N, 'Cumartesi gecesi, Karaköy’de eski bir gazino: kırmızı kadife perdeler, kristal avizeler, sahnenin önünde parlak bir dans pisti. Beyaz örtülü her masanın ortasında içinde mumlar yanan bir kavanoz duruyor.'],
      [N, 'Kavanoz yirmi beş yaşında. Selma Hanım bu gece terlik giymemiş, lacivert kadife bir ayakkabı giymiş; ama burnu yine yuvarlak, prensipler değişmez. Gümüş saçlı, boynunda ince bir inci, masa masa dolaşıp herkesin elini sıkıyor.'],
      [N, 'Gazinonun kapısında bir afiş asılı: “Kavanoz 25 Yaşında.” Altında Arda’nın çizimi var: içinde kâğıtlar değil küçük insanlar olan bir kavanoz; terlikleriyle Selma Hanım, lokumuyla Nurten Abla, simidiyle Tolga, kalemiyle Kaan, notlarıyla Defne ve köşede bir tilkinin yanında sen.'],
      [N, 'Sahnede Selma Hanım’ın yetmişlerindeki gençlik arkadaşı bir şarkıcı, hâlâ güçlü sesiyle eski şarkılar söylüyor. Nurten Abla en önde, örgüsüz, kırmızı bir elbiseyle her şarkıya eşlik ediyor; bütün sözleri biliyor, hatta bazılarını şarkıcıdan önce.'],
      [N, 'Annenin şalı omzunda, el işi kenarları avizelerin ışığında parlıyor. Defne seni görünce gözlerini kocaman açıyor. “Bu ne?” diyor. “Annemin nişanından” diyorsun. Defne parmak uçlarıyla şala dokunuyor.'],
      [N, 'Tolga bütün gece elinde kupa yerine bir rakı kadehiyle masa masa dolaşıyor, herkese sarılıp herkese bir anı anlatıyor; on dört yıl. Bu gece Tolga ofisin abisi; belki de son kez.'],
      [N, 'Kaan kapıda beliriyor. Siyah ceket geri gelmiş, altında kravatsız beyaz bir gömlek, saçı yine planlı dağınık. Selma Hanım onu görünce yanına gidip kolunu tutuyor ve bir masaya götürüyor; herkes bakıyor.'],
      [N, 'Arda da burada; bu hafta Kavanoz’un çizeri olduğu için Selma Hanım davet etmiş. Bir köşede, dizinde çizim defteriyle gazinoyu çiziyor ve seni görünce kalemi duruyor.', 'arda_is'],
      [N, 'Arda da burada; Defne “Ortak dostu” deyip çağırmış. Bir köşede, çizim defteri dizinde, seni görünce kalemi duruyor.', '!arda_is'],
      [N, 'Masalarda meze tabakları var: fava, haydari, patlıcan, kızarmış hellim; garsonlar rakı şişelerini masa masa taşıyor. Selma Hanım bütün hanı davet etmiş: dövme stüdyosunun mavi saçlı kızı, avukat, mali müşavir, kapıcı. Rıhtım Han’ın bütün katları bir gazinoda; asansör hariç, o hâlâ bakımda.'],
      [N, 'Kapıcı Brif’i bile getirmiş! Masanın altındaki taşıma çantasının parmaklıklarından gazinoyu izleyen kedinin gözleri avizelerin ışığında iki sarı ay gibi parlıyor.'],
      ['selma', 'Arkadaşlar. Yirmi beş yıl önce bir bodrum katında bir turşu kavanozu vardı. İçine ilk kâğıdı ben attım. Ne yazıyordu biliyor musunuz? “Kimse bunu okumayacak.” Yanıldım. Herkes okudu. Şimdi dans edin. Ben çok yaşlıyım, siz edin.'],
      [N, 'Şarkıcı yavaş bir şarkıya başlıyor ve ışıklar kısılıyor; pistte ilk çiftler beliriyor. Nurten Abla muhasebeden bir arkadaşını piste çekiyor, Tolga kadehini kaldırıp “Bekleyene!” diye bağırıyor.'],
      [N, 'Kaan masasından, Arda köşesinden sana bakıyor. Defne yanında, ilk kez termossuz, elleri ne yapacağını bilmiyor. Nurten Abla pistten sana el sallıyor. Dört davet, bir pist.']],
      ipucu: 'Bir dansın dört dakikası, bir ofisin dört yılı kadar konuşulur. Kiminle dans edersen, herkes görecek; en çok da dans etmediklerin.',
      choices: [
        { t: 'Kaan’ın masasına git. Elini uzat.', to: 'k5b', set: 'dans_kaan', guven: { kaan: +2, arda: -1 } },
        { t: 'Arda’nın köşesine git. Defterini kapat, elini tut.', to: 'k5b', set: 'dans_arda', guven: { arda: +2, kaan: -1 } },
        { t: 'Defne’yi piste çek. “Ortaklar dans eder.”', to: 'k5b', set: 'dans_defne', guven: { defne: +1 } },
        { t: 'Nurten Abla’nın el salladığı yere git.', to: 'k5b', set: 'dans_nurten', guven: { anne: +1 } }] },

    k5b: { set: 'gazino', mood: 'disko', on: ['kaan?dans_kaan', 'arda?dans_arda', 'defne?dans_defne', 'nurten?dans_nurten'], lines: [
      [N, 'Kaan elini tutuyor ve piste çıkıyorsunuz. Kaan’ın dans etmeyi bilmediğini ilk adımda anlıyorsun; ama elini belinde sıkı tutuyor ve senin adımlarını izliyor. Herkes bakıyor, Kaan’ın kulakları kıpkırmızı.', 'dans_kaan'],
      ['kaan', 'Deneme süresine dahil mi bu? Not ver. Kırmızı kalemim yok. Siyah kalemle ver.', 'dans_kaan'],
      [N, 'Selma Hanım masasından gözlüğünü burnunun ucuna indirmiş, sizi izliyor ve gülümsüyor; bir öğretmenin, bir annenin, yirmi beş yıllık bir kavanozun gülümsemesi.', 'dans_kaan'],
      [N, 'Arda’nın defterini kapatıyorsun. Arda önce şaşırıyor, sonra iki tarafıyla aynı anda gülüyor. Piste çıkıyorsunuz; Arda dans etmeyi biliyor. Eskişehir’de bir yurt odasında sana öğretmişti ve ayakların hatırlıyor.', 'dans_arda'],
      ['arda', 'Otogarda gelmeyen adamla dans ediyorsun. Bunu bilerek mi yapıyorsun? Kaan Bey bize bakıyor. Bakmasın. Dört dakika. Bana dört dakika ver.', 'dans_arda'],
      [N, 'Defne’yi piste çekiyorsun; önce direniyor, sonra bırakıyor. İkiniz de dans etmeyi bilmiyorsunuz. Defne adımları fısıltıyla sayıyor: bir, iki, üç; seksen altıya kadar sayacak gibi. Gülüyorsunuz.', 'dans_defne'],
      ['defne', 'Babam bu fotoğrafı görse ne der? Kızım eczaneyi bıraktı, gazinoda dans ediyor. Bırakayım desin. Bırakayım.', 'dans_defne'],
      [N, 'Nurten Abla seni görünce iki kolunu açıp piste çekiyor; ve Nurten Abla dans etmeyi biliyor, hem de nasıl. Seni bir kez, sonra bir kez daha döndürüyor; bütün gazino alkışlıyor ve annenin şalı havada uçuşuyor.', 'dans_nurten'],
      ['nurten', 'Yirmi altı yıl! Kimse benimle dans etmedi bu gecelerde! Ben bir şey demiyorum ama sen bu ofisin en akıllısısın!', 'dans_nurten'],
      [N, 'Dört dakika, bir şarkı. Gazinonun avizeleri yavaşça dönüyor gibi, ışıklar halının üstünde kayıyor. Masalardan bakan gözler: Selma Hanım’ın, Tolga’nın, Arda’nın ya da Kaan’ın, Nurten Abla’nın. Bir ofisin bütün gözleri bir pistte.'],
      [N, 'Şarkı bitiyor, alkış kopuyor, ışıklar açılıyor. Ve kapının yanında, gazinonun çıkışına giden koridorda Tolga’nın sırtı görünüyor; telefon kulağında. Bir kez arkasına bakıyor, sonra koridordan gecenin içine çıkıyor.']],
      next: 'k6' },

    k6: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Gazinonun arka koridoru: kırmızı halı, solgun duvar kâğıdı, bir yangın tüpü. Koridorun sonundaki kapı aralık; ötesinde Haliç’e bakan bir taraça.'],
      [N, 'Kapının aralığından Tolga’nın alçak sesi geliyor; telefonda konuşuyor. Rakı sesini biraz gevşetmiş, kelimeleri birbirine yapışıyor.'],
      [N, 'Defne dansın ardından seni takip etmiş, yanında duruyor; gözleri kapının aralığında, elleri yumruk.'],
      [N, 'Kapıya yaklaşırsan Tolga’nın ne dediğini duyabilirsin. Ama ya Tolga seni görürse? Bir abi, bir çırak, bir taraça, gece yarısı. Ne diyeceksin? Ben tuvaleti arıyordum mu?'],
      [N, 'Tolga’ya en yeni dosyayı söylemiştin: C. Şimdi Tolga telefonda. Kimi arıyor?', 'c_son'],
      [N, 'Tolga’ya “bana güveniyor musun” diye sormuştun. Tolga bu gece sana iki kez sarıldı; ikincisinde biraz fazla uzun.', 'c_guven'],
      [N, 'Selma Hanım’ın yirmi beşinci yıl konuşması hâlâ kulağında: kimse bunu okumayacak. Yanıldım. Herkes okudu.'],
      ['defne', 'Gidiyor musun? Ben gideyim. Benim adımı zaten kullandı. Bir daha kullanmasın.']],
      ipucu: 'Bir kapının aralığından duyulan bir cümle, bir kanıt değildir; ama bir yöndür. Görülmek ise her şeyi değiştirir.',
      choices: [
        { t: 'Kapıya sessizce yaklaş. Dinle.', to: 'k6b', set: 'tolga_izle', guven: { kaan: +1 } },
        { t: 'Defne’nin kolunu tut. “Bırak. Ona kendi kanaryası ötecek.”', to: 'k6b', set: 'tolga_birak', guven: { defne: +1 } },
        { t: 'Defne’yi gönder. Sen koridorda bekle, gelen olursa öksür.', to: 'k6b', set: 'defne_izle', guven: { defne: +1 } }] },

    k6b: { set: 'gazino', mood: 'gece', on: ['tolga?tolga_izle', 'defne'], lines: [
      [N, 'Ayakkabıların halının üstünde ses çıkarmıyor ve kapının aralığına kadar ilerliyorsun. Taraçada Tolga’nın sırtı ve Haliç’in ışıkları var; sesi rüzgârla birlikte geliyor.', 'tolga_izle'],
      ['tolga', 'Cem. Cem dinle. Son sürüm bende. Pazartesi. Hayır, perşembe kilitlendi. Kapanış karesi değişti. Daha iyi. Evet, yolluyorum. Elif’in okulu... Evet. Biliyorum. Sen hep aynısın. Ben de.', 'tolga_izle'],
      [N, 'Tolga telefonu kapatıp taraçanın korkuluğuna yaslanıyor ve başını eğiyor. Omuzları sallanıyor mu? Ağlıyor mu, gülüyor mu? Uzaktan anlayamıyorsun. Bir adım, iki adım geri çekiliyorsun.', 'tolga_izle'],
      [N, '“Sen hep aynısın.” Ozan’ın duyduğu cümlenin öbür yarısı; bu sefer Cem’in değil, Tolga’nın ağzından.', 'tolga_izle'],
      [N, 'Defne’nin kolunu tutuyorsun. Bir an direniyor, sonra bırakıyor ve ikiniz kapıdan uzaklaşıyorsunuz; arkanızda Tolga’nın sesi anlaşılmaz bir mırıltıya dönüşüyor.', 'tolga_birak'],
      ['defne', 'Haklısın. Kanarya ötecek. Ya da susacak. Biz kendi kulağımızla değil, Parlak’ın ağzından duyacağız. Bu daha temiz.', 'tolga_birak'],
      [N, 'Defne kapıya süzülürken sen koridorun başında, yangın tüpünün yanında bekliyorsun. Bir garson geçerken sana tuhaf tuhaf bakıyor; öksürüyorsun, garson geçip gidiyor. Yangın tüpüyle ilgilenen biri rolünü çok inandırıcı oynamadığın kesin. Defne iki dakika sonra bembeyaz bir yüzle dönüyor.', 'defne_izle'],
      ['defne', '“Cem, son sürüm bende” dedi. “Kapanış karesi değişti.” Benim adımı söylemedi bu sefer. Kimsenin adını söylemedi. Kızının adını söyledi. Elif.', 'defne_izle'],
      [N, 'Koridorda bir an duruyorsunuz; Defne’nin eli seninkinde, ne zaman tuttuğunuzu bilmiyorsunuz. Duvarda bu gazinonun altmışlı yıllardaki bir gecesinin afişi asılı: bir şarkıcının adı, bir tarih. Yıllar geçiyor, gazinolar kalıyor, sırlar kalıyor.'],
      [N, 'Gazinoya, ışıklara, müziğe, kadehlere dönüyorsunuz. Birkaç dakika sonra Tolga da dönüyor; yüzü yıkanmış, gözleri kırmızı. Kadehini kaldırıyor: “Kavanoz’a!” Herkes kaldırıyor, sen de; elin titriyor.']],
      next: 'k7' },

    k7: { set: 'gazino', mood: 'gece', on: ['kaan', 'arda'], lines: [
      [N, 'Gece yarısını geçiyor ve gazino boşalıyor. Şarkıcı herkesin bildiği eski, ağır bir şarkıyla kapanış yapıyor; Nurten Abla mikrofonu alıp bir kıtayı kendi uydurduğu sözlerle söylüyor: “Kavanoz’da bir lokum.” Herkes gülüyor.'],
      [N, 'Selma Hanım ayakkabılarını çıkarıp masanın altına koymuş; çıplak ayakla bir sandalyede, elleri kucağında, olmayan bir Brif’i okşar gibi. Yorgun ve mutlu.'],
      [N, 'Garsonlar masaları topluyor, kristal avizelerin yarısı sönüyor. Tolga bir masada tek başına, kadehi elinde, boş sahneye bakıyor ve kimse yanına oturmuyor. Sonra Nurten Abla oturuyor; konuşmuyorlar. Yirmi altı yıl ile on dört yıl.'],
      [N, 'Kapının önünde iki kişi bekliyor: biri ceketini omzuna atmış, gömleğinin kolları sıvalı Kaan; öbürü çizim defteri koltuğunun altında, ince kot ceketiyle Arda. Birbirlerine bakmıyorlar; ikisi de sana bakıyor. Romantik komedilerin sevdiği kapı sahnesi.'],
      [N, 'Kaan’la gazinonun bütün gözleri önünde dans etmiştin ve Kaan’ın kulakları hâlâ kırmızı.', 'dans_kaan'],
      [N, 'Arda’yla Eskişehir’deki yurt odasının adımlarıyla dans etmiştin; Arda’nın gözleri hâlâ o dört dakikada.', 'dans_arda'],
      [N, 'Defne’yle ya da Nurten Abla’yla dans etmiştin; ne Kaan’la ne Arda’yla. İkisi de bunu not etmiş; ikisi de kapıda.', '!dans_kaan'],
      ['kaan', 'Seni eve bırakayım. Taksi. Şirketten değil. Benden.'],
      ['arda', 'Yürüyerek. Köprüden. Gece güzel. Fermuar evde, beni bekliyor; ama beklesin.'],
      [N, 'Annenin şalı omzunda, çantanda gerçek sürümün olduğu bir USB bellek, kafanda da bir taraçadan gelen ya da gelmeyen bir cümle var.'],
      [N, 'Defne arkandan geçerken kulağına eğiliyor. “Ben taksiye biniyorum” diyor. “Seninle değil. Sen seç. Ama dikkat et: yarın sabah kanarya ötebilir.”']],
      ipucu: 'Gecenin sonu bir yol. Hangi yolu seçersen o yolun sabahı seni bekleyecek. Bazen en net yol, tek başına yürünen yoldur.',
      choices: [
        { t: 'Kaan’ın taksisine bin.', to: 'k7b', set: 'cikis_kaan', guven: { kaan: +1 } },
        { t: 'Arda’yla köprüden yürü.', to: 'k7b', set: 'cikis_arda', guven: { arda: +1 } },
        { t: 'İkisine de teşekkür et. Tek başına yürü.', to: 'k7b', set: 'cikis_yalniz', guven: { anne: +1 } }] },

    k7b: { set: 'sokak', mood: 'gece', on: ['kaan?cikis_kaan', 'arda?cikis_arda'], lines: [
      [N, 'Taksinin arka koltuğundasın, Kaan yanında; İstanbul’un ışıkları camdan kayıp gidiyor. Kaan bir şey söylemiyor, avucu yukarı dönük elini koltuğun ortasına koyuyor. Elini koyuyorsun; Kurtuluş’a kadar bırakmıyor.', 'cikis_kaan'],
      ['kaan', 'Final sunumunda ben yokum. İzindeyim. Ama sen varsın. Sunumu sen yap. Selma’ya ben söyleyeceğim. Tolga’ya değil. Sana.', 'cikis_kaan'],
      [N, 'Gece yarısı Galata Köprüsü’nde balıkçılar hâlâ orada; oltaları suda, kovaları yarı dolu. Arda elleri cebinde yanında yürüyor; önce bir şey söylemiyor, sonra söylüyor.', 'cikis_arda'],
      ['arda', 'Bir stüdyo düşünüyorum. Küçük. Köşe Kahve’nin arkasında bir dükkân boşaldı. Kahve ve çizim. Kendi işim. Kimse beni bir klasör yüzünden atamaz. Belki bir ortak lazım. Belki reklamdan anlayan biri.', 'cikis_arda'],
      [N, 'Arda bunu söylerken sana değil, Haliç’e bakıyor. Ama senin aldığın kemirilmemiş kalem parmaklarının arasında dönüp duruyor.', 'cikis_arda'],
      [N, 'İkisine de teşekkür ediyorsun. Kaan başını sallayıp taksisine biniyor, Arda tek tarafıyla gülümseyip köprüye yürüyor. Sen annenin şalıyla, Karaköy’ün gece sokaklarında tek başına yürüyorsun; tepende uykusuz bir martı.', 'cikis_yalniz'],
      [N, 'Kurtuluş’un yokuşunu çıkarken annenin şalı rüzgârda kıpırdıyor. Belki kırk bir yıl önce bir nişan gecesinde de böyle kıpırdamıştı; annen o gece de bir yolun başındaydı: bir zarf, bir korku, bir kapı.'],
      [N, 'Eve vardığında saat ikiyi geçiyor ve annenin odasının kapısının altından ışık sızıyor. Bekliyor; kırk bir yıldır bekler.'],
      [N, 'Şalı katlayıp kutusuna koyuyorsun ve kapağı kapatırken annenin odasının ışığı sönüyor. Bekleyiş bitti; sen eve geldin.'],
      [N, 'Pazar boyunca telefonun hiç susmuyor, ama beklediğin mesaj gelmiyor. Pazartesi sabahı saat sekiz on yedide Defne arıyor; sesi titriyor.'],
      ['defne', 'Ozan yolladı. Parlak’ın Feride Hanım’a cuma sunacağı final sunumunun son karesi. Bu sabah güncellenmiş. Bak.']],
      route: [['tuzak_yok', 'k9'], ['', 'k8']] },

    k8: { set: 'ofis', on: ['defne'], delil: 'kanarya', lines: [
      [N, 'Telefonu kulağından indirip ekrana bakıyorsun; mesaj yükleniyor. Bir saniye, iki. Ofisin merdivenindesin, kırk üçüncü basamakta; ilk maaşın geldiği basamakta.'],
      [N, 'Ekranda Parlak’ın sunumunun son sayfası beliriyor: masanın üstünde ters çevrilmiş bir telefon, ekranı birden aydınlanıyor. Altında büyük harflerle: “BEŞİNCİ DAKİKA SENİN.”'],
      [N, 'C. Kapanış karesi C; Defne’nin üçüncü taslağı. Ters telefon, aydınlanan ekran. Bir hafta önce yalnızca bir kişinin ekranında açılan dosya.'],
      [N, 'Kaan’ın kum saati değil, Nurten Abla’nın tavlası değil, Arda’nın tilkisi değil. C. Tolga’nın sürümü.', 'tuzak_dort'],
      [N, 'Kaan’ın kum saati değil. C. İki kanaryadan biri öttü: Tolga’nın sürümü.', 'tuzak_iki'],
      [N, 'Tolga’ya gülümseyerek “en yenisi” demiştin. O gülümseme şimdi midende bir taş.', 'c_son'],
      [N, 'Gazinonun taraçasında Tolga “Kapanış karesi değişti. Daha iyi. Yolluyorum” demişti. Şimdi o kare burada.', 'tolga_izle'],
      [N, 'Ekranı büyütüyorsun. Kapanış karesinin köşesinde Parlak’ın gümüş logosu; Defne’nin taslağı, aynı açı, aynı ışık, aynı yazı tipi. Parlak bir şey bile değiştirmemiş; hızlı olan kazanır, ama zahmet etmez.'],
      ['defne', 'Kanarya sustu. Biri susarken öbürü öttü. Bu bir kanıt. Gerçek bir kanıt. Kimsenin bir kupaya, bir cümleye, bir saate yorum yapamayacağı bir şey.'],
      [N, 'Telefon elinde sıcak, ekrandaki cümle ağır. Sonunda bir kanıt; ama içinde sevinç yok, yalnızca bir boşluk. Bir abinin simit poşeti, lahmacun masası, “çırak” deyişi; hepsi bu karenin arkasında duruyor.'],
      [N, 'Defne’nin sesi titriyor ama ağlamıyor. Telefonun öbür ucunda bir kapı açılıp kapanıyor; eczanenin çanı. Defne eczanede, babasının yanında.'],
      ['defne', 'Ama bir şey var. Feride Hanım cuma Parlak’ı dinleyecek, pazartesi bizi. Final. Ve Parlak’ın sunumunda bizim kapanışımız. Tolga’nın verdiği kapanış. Biz o gün ne göstereceğiz?']],
      next: 'k9' },

    k9: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Ekranda Parlak’ın son sayfası: bir telefon, bir bardak, bir cümle. Ama hangi cümle?', 'tuzak_yok'],
      [N, 'Tuzak kurmamış, kimseyi kafese koymamıştınız. Şimdi Parlak’ın sunumunun son karesinde sizin gerçek kapanışınız var: Defne’nin taslağı, gerçek olan. Ne kum saati ne tavla; sizin.', 'tuzak_yok'],
      ['defne', 'Gerçek sürüm. Bizim. Bir hafta önce Tolga açtı onu. Başka kimse değil. Ama bunu kanıtlayamam. Herkes açabilirdi. Kaan bile, izinden. Kanaryamız yoktu.', 'tuzak_yok'],
      [N, 'Ofise giriyorsun; saat dokuz. Tolga masasında, simitler dağıtılmış, kupası elinde. Seni görünce abi gibi gülüyor ve çırak diyor.'],
      ['tolga', 'Günaydın çırak! Final haftası! Bugün simit iki çeşit: susamlı ve kazanmalı. Şaka. Hepsi susamlı. Ama kazanacağız.'],
      [N, 'Tolga’nın masasında, kupasının yanında Kadıköy’de kızına aldığı kitabın poşeti duruyor; hâlâ gönderememiş. Poşetin ağzından İtalyanca bir sergi kataloğunun kapağı görünüyor.'],
      [N, 'Kupanın kulpundaki yapıştırıcı çizgisi sabah ışığında parlıyor; kulpundan değil gövdesinden tutulan bir kupa, bir abinin elinde.'],
      [N, 'Tolga simidini ikiye bölüp yarısını Brif’e uzatıyor; Brif kokluyor, burun kıvırıyor ve Kaan’ın hırkasına geri gömülüyor. “Bu kedi beni hiç sevmedi” diyor Tolga gülerek. “Sekiz yıl. Bir kere bile kucağıma gelmedi. Yazıcıdan indirirken bile tırmalar.” Brif’in kulakları bir milim kıpırdıyor; duymuş gibi.'],
      [N, 'Defne masasına oturuyor; ne sana ne Tolga’ya bakıyor, ekranına bakıyor. Ekranında yeni bir dosya açık: “Final_Gercek_v9.” Kilitli; şifresi yalnızca ikinizde.'],
      [N, 'Nurten Abla masasından sana bakıyor; boynundaki ince zincirde bir anahtar. Bir şey söylemiyor, ama lokum kutusunu açıp sana doğru itiyor; bir lokum, bir anlam.'],
      [N, 'Kaan’ın masası hâlâ boş, Brif onun sandalyesinde. Sandalyenin sırtında Kaan’ın unuttuğu gri, uzun kollu bir hırka var; kedi hırkaya gömülmüş, yalnızca kuyruğu görünüyor.'],
      [N, 'Final sunumuna yedi gün, tapu mülakatına yedi gün; saat on ve saat on bir. Ve bir abinin masasında, Milano’ya gönderilmemiş bir sergi kataloğu.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kavanozun Dibi. Bir kanarya öttü, bir kupa parlıyor ve sen bir abinin gözlerinin içine bakacaksın. Ama Tolga’nın da bir hikâyesi var; ve o hikâye, sandığından çok daha eskiye gidiyor.' }
  }
};
