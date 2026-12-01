import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 8: "Kanarya"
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
    k0: { set: 'ofis', bolum: 'Bölüm 8 · Kanarya', on: ['defne', 'tolga', 'nurten'], lines: [
      [N, 'Bir kanaryanın sustuğunu duymak için önce onu kafese koymak gerekir. Bu hafta dört kafes, dört kâğıt, dört insan. Ve pazartesi sabahı, Defne geri dönüyor.'],
      [N, 'Saat sekiz elli. Merdivenin başında topuk sesleri. Hızlı, düzenli, sayan. Seksen dört, seksen beş, seksen altı. Mavi kapı açılıyor.'],
      [N, 'Defne kapıda duruyor. Saçları yine sıkı bir at kuyruğunda, omzunda kalın çantası, elinde çelik termos. Ama ceketinin cebinden taşan yapışkan notların rengi değişmiş: hepsi turuncu.'],
      [N, 'Ofis bir an susuyor. Nurten Abla gözlüklerini burnunun ucuna indiriyor. Tolga masasından kalkıyor, kollarını açıyor; kahkahası bol, sesi sıcak.'],
      ['tolga', 'Defne! Kızım! Hoş geldin! Simit bendendir, bugün sana iki tane! Ben de sana söyleyeyim, o dosya meselesi... boş ver. Herkesin başına gelir. Ben bir şey demiyorum.'],
      [N, 'Tolga Defne’ye sarılıyor. Defne kaskatı. Kollarını Tolga’nın sırtına koymuyor; yanlarında tutuyor. Tolga bunu hissediyor mu? Geri çekiliyor, gülerek, bir simit uzatıyor. Defne simidi alıyor. Teşekkür etmiyor.'],
      [N, 'Defne’nin cebinde katlanmış bir not var; bir isim yazılı. Şimdi o ismin sahibi ona simit uzatıyor. Defne’nin parmakları simidin üstünde beyaz.', 'defne_hepsi'],
      [N, 'Nurten Abla kalkıp Defne’nin yanına geliyor. Bir şey söylemiyor. Masasından getirdiği kurdeleli şekerci kutusunu Defne’nin masasına koyuyor. Açılmamış. Tolga’nın getirdiği kutu.'],
      ['nurten', 'Senin olsun kızım. Ben şekerci lokumu yemem. Benim lokumum benim.'],
      [N, 'Tolga bunu görüyor. Bir an yüzü kıpırdıyor. Sonra gülüyor. “Nurten Abla hep cömerttir” diyor. Kimse gülmüyor.'],
      [N, 'Defne’yi herkesin önünde savunmuştun. Kanıtlayacağım demiştin. Defne bunu unutmadı; masasına giderken gözleri seni buluyor ve bir saniye duruyor.', 'defne_kalkan'],
      [N, 'Defne uzaklaştırıldığında susmuştun; elini sıkmıştın. Defne masasına giderken sana bakmıyor. Ama masasının kenarında, senin tarafında, turuncu bir not var.', 'defne_sessiz'],
      [N, 'Kaan’ın masası boş. Laptopu yok. Bardağı yok. İki hafta. Brif onun sandalyesinde uyuyor; Defne’nin sandalyesinden oraya taşınmış.'],
      [N, 'Defne masasına oturuyor. Termosunu açıyor. Sana bakıyor. Ofiste herkes ikinizi izliyor; Tolga en çok.']],
      ipucu: 'Defne’yi nasıl karşıladığın herkesin önünde olacak. Tolga da izliyor. Bazen en sıcak karşılama, en görünmez olanıdır.',
      choices: [
        { t: 'Kalk, Defne’ye sarıl. Herkesin önünde.', to: 'k0b', set: 'defne_saril', guven: { defne: +1 } },
        { t: 'Masasına turuncu bir not yapıştır: “Kafes hazır.”', to: 'k0b', set: 'defne_not', guven: { defne: +1, kaan: +1 } },
        { t: 'Soğuk dur. Başını salla. Tolga ortaklığınızı bilmesin.', to: 'k0b', set: 'defne_soguk' }] },

    k0b: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Kalkıp Defne’ye sarılıyorsun. Defne bir an kaskatı, sonra eriyor. Kolları sırtında, termos ensende, soğuk. “Seksen altı” diye fısıldıyor kulağına. “Bu sabah iki kere saydım.”', 'defne_saril'],
      [N, 'Tolga bunu izliyor. Gülüyor, kupasını kaldırıyor. “Ortaklar!” diyor. Bu kelimeyi nereden biliyor? Defne’nin kolları bir an sıkılaşıyor, sonra bırakıyor.', 'defne_saril'],
      [N, 'Turuncu notu Defne’nin ekranının kenarına yapıştırıyorsun. Defne okuyor. Notu söküp avucunda tutuyor, sonra ağzına götürüp bir an tutuyor, bir sırrı yutar gibi. Gülüyor, gözleri ıslak.', 'defne_not'],
      [N, 'Başını sallıyorsun, uzaktan. Defne de başını sallıyor. Kimse bir şey anlamıyor. Belki Tolga anlıyor; belki anlamıyor. Defne’nin dudağının kenarı bir milim kalkıyor: anladı.', 'defne_soguk'],
      [N, 'Tolga ofisin ortasına geliyor. Kollarını açıyor. Selma Hanım’ın sesini taklit ediyor, terlik sesi bile çıkarıyor ayaklarıyla; Nurten Abla burnundan gülüyor, istemeden.'],
      [N, 'Ofisin havası iki haftadır ilk kez hafifliyor. Biri radyoyu açıyor, biri pencereyi. Haliç’ten bir martı sesi. Tolga radyonun sesini açıp bir şarkıya eşlik ediyor; yanlış sözlerle, bilerek. Nurten Abla “Tövbe” diyor, gülerek.'],
      ['tolga', 'Arkadaşlar! Final sunumuna on bir gün. Kaan izinde, dosya bende. Bu hafta her şey benden geçecek. Son sürümü perşembe kilitleyeceğiz. Bir de cumartesi gecesi, unutmayın: Kavanoz yirmi beş yaşında. Gazino! Selma ısmarlıyor!'],
      [N, 'Herkes alkışlıyor. Tolga eğilip selam veriyor. Sonra sana dönüyor, göz kırpıyor. “Çırak” diyor. “Sen bende kal. Son sürümü sen ve ben hazırlayacağız.”'],
      [N, 'Defne masasından sana bakıyor. Gözlerinde dört harf. A, B, C, D.']],
      next: 'k1' },

    k1: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Salı gecesi. Ofis boş. Demlik’in panosunun arkasında, örtünün altında, ortaklığınızın panosu. Defne örtüyü kaldırıyor. Bir hafta içinde ne değişmişse, hepsi burada; ama bir şey eksik.'],
      [N, 'Kırmızı ip. Hâlâ boşta ya da hâlâ bağlı. Defne ipe bakıyor, sonra sana.'],
      ['defne', 'Babamın eczanesinde bir şey öğrendim. Reçete yıldızları bir işe yarıyor, çünkü kalfalar bilmiyor. Bilirlerse yıldız işe yaramaz. Bu tuzak da öyle. Kimse bilmemeli. Kaan bile.'],
      [N, 'Eczanede Defne dört harf yazmıştı: A, B, C, D. Dört kanarya. Şimdi o reçete kâğıdı panonun ortasında.', 'kanarya_dort'],
      [N, 'Eczanede Defne iki harf yazmıştı: A, C. Kaan ve Tolga. İki kanarya. Şimdi o kâğıt panonun ortasında; arada iki boş satır.', 'kanarya_iki'],
      [N, 'Eczanede beklemeye karar vermiştiniz. Ama Kaan izinde ve dosya Tolga’da. Beklemek artık bir seçenek mi? Defne reçete kâğıdını önlüğünden çıkarıp panoya iğneliyor; boş.', 'kanarya_bekle'],
      [N, 'Defne termosundan iki kapak çay döküyor. Bu gece içinde ne tarçın ne nane ne karanfil var. Sade, koyu, acı. “Bu gece süssüz” diyor. “İşimiz süssüz.”'],
      [N, 'Defne dizüstünü açıyor. Final sunumu: otuz sekiz sayfa. Kadıköy’ün yüzleri, kum saati, ince belli bardaklar. Son sayfa, kapanış karesi, henüz boş. Bir cümle bekliyor.'],
      ['defne', 'Kapanış karesi. Her sürümde farklı bir kapanış. Feride Hanım’ın en son göreceği şey; Parlak da en çok onu çalmak ister. Bak, dört taslak yaptım.'],
      [N, 'Defne dört kare gösteriyor. A: Bir kum saati, son kum tanesi düşüyor. “Bekle. Gör.” B: Kemal Amca’nın tavlası, zarlar havada. “Ömür beklemekle geçer.” C: Ters çevrilmiş bir telefon, ekranı birden aydınlanıyor. “Beşinci dakika senin.” D: Bir bardağın yanında küçük bir tilki. “Demini bekle, dostunu bekle.”'],
      ['defne', 'A Kaan’a. B Nurten Abla’ya; baskı kontrolü için ona gider zaten. C Tolga’ya. D Arda’ya; storyboard için. Gerçek kapanış ikimizde kalır. Ya da yalnızca A ve C. Ya da hiçbiri.'],
      [N, 'Tolga’ya ilgileniyormuş gibi yapmıştın. “Bana yalnızca hangi sürümün son olduğunu söylersin.” Tolga’nın kapısı açık. C için mükemmel bir kapı.', 'tolga_oyun'],
      [N, 'Tolga’nın teklifini reddetmiştin. Tolga sana artık daha dikkatli bakıyor. Bir tuzak, dikkatli bir göze daha zor kurulur.', 'tolga_red'],
      [N, 'Arda’yı Selma Hanım’a önermiştin. Selma Hanım kabul etti; Arda bu hafta serbest çizer olarak Kavanoz’da. D sürümü onun masasına gidecek.', 'arda_is'],
      [N, 'Pencereden Haliç’in gece ışıkları. Köprünün üstünde son oltacılar, kovalarının yanında termoslarıyla. Onlar da bekliyor. Herkes bir şey bekliyor bu şehirde; bir balık, bir vapur, bir kanarya.'],
      [N, 'Kırmızı ip. Dört kâğıt. Bir kapanış karesi. Ve saat gece yarısına yaklaşıyor.']],
      ipucu: 'Bir tuzak ne kadar genişse o kadar kesin, ama o kadar acımasız. Hiç kurmamak birini korur; belki de yanlış kişiyi.',
      choices: [
        { t: '“Dört sürüm. Herkese. Kanarya hangisiyse.”', to: 'k1b', set: 'tuzak_dort', guven: { defne: +1, kaan: -1 } },
        { t: '“İki sürüm. Kaan ve Tolga. Nurten Abla’yla Arda’yı bunun dışında tutalım.”', to: 'k1b', set: 'tuzak_iki', guven: { kaan: -1, arda: +1 } },
        { t: '“Hiçbiri. Kimseyi kafese koymayalım. Başka bir yol buluruz.”', to: 'k1b', set: 'tuzak_yok', guven: { kaan: +1, defne: -1 } }] },

    k1b: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Defne dört dosya kaydediyor. Dört farklı ad, dört farklı tarih, dört farklı kapanış. Her birinin özelliklerine gizli bir harf yazıyor: A, B, C, D. Sonra gerçek dosyayı bir USB belleğe kopyalayıp sana veriyor.', 'tuzak_dort'],
      ['defne', 'Bu sende. Gerçeği. Kimseye verme. Annenin kabı gibi: hepsini sakla.', 'tuzak_dort'],
      [N, 'Defne iki dosya kaydediyor. A ve C. Gerçek dosyayı bir USB belleğe kopyalıyor, sana uzatıyor. “İki kanarya” diyor. “Biri susacak. Ya da ikisi de öter, o zaman yanılmışız.”', 'tuzak_iki'],
      [N, 'Defne dizüstünü kapatıyor. Uzun süre bir şey demiyor. Sonra reçete kâğıdını panodan söküyor, katlayıp termosunun kapağına yapıştırıyor. “Peki” diyor. “Ama bir şey olursa, bu kâğıt burada.”', 'tuzak_yok'],
      ['defne', 'Biliyor musun, belki haklısın. Babam da öyle der: bazen ilacı vermemek de bir tedavidir. Ama bazen hastalık bekler.', 'tuzak_yok'],
      [N, 'Panoyu örtüyorsunuz. Işıkları kapatıyorsunuz. Merdivende yan yana iniyorsunuz. Defne sayıyor, fısıltıyla. Seksen altı. Hanın kapısında duruyor.'],
      ['defne', 'Yarın Tolga sana soracak. Hangisi son, diye. Ne diyeceğini önceden düşün. Yüzün her şeyi söyler senin. Bunu ilk günden biliyorum.']],
      next: 'k2' },

    k2: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Çarşamba öğleden sonra. Ofis yarı boş. Nurten Abla bankada, Defne Feride Hanım’ın asistanıyla telefonda. Tolga seni masasına çağırıyor. Kupasını çekiyor yanına; çayını tazelemiş.'],
      [N, 'Tolga’nın ekranında final sunumunun klasörü. Şifreli. Kaan şifreyi pazartesi vermiş; Selma Hanım’ın odasında, Selma Hanım’ın önünde, dişlerini sıkarak.'],
      [N, 'Tolga’nın ekranının kenarına bir fotoğraf sıkıştırılmış. Kıvırcık saçlı bir kız, elinde bir eskiz defteri. Elif. Fotoğrafın köşesine Tolga’nın yuvarlak el yazısıyla bir tarih yazılmış: Milano’daki serginin açılışı. Gelecek cuma.'],
      ['tolga', 'Çırak. Klasörde birkaç sürüm var. Defne kaydetmiş. Kızım düzenlidir ama çok düzenli olunca insan kayboluyor. Hangisi son? Perşembe kilitleyeceğim, Selma’ya göstereceğim. Hangisi?'],
      [N, 'Ekranda dosya adları. Aynı başlık, farklı tarihler, farklı saatler. Bir tanesi en yeni görünüyor: dün gece, saat on bir elli iki. Defne o dosyanın özelliklerine bir harf yazmıştı: C.', '!tuzak_yok'],
      [N, 'Ekranda tek bir dosya. Gerçek sürüm. Defne başka hiçbir şey kaydetmedi. Tolga’nın açtığı dosya, finalde Feride Hanım’ın göreceği dosya.', 'tuzak_yok'],
      [N, 'Tolga’nın masasında simit kırıntıları, bir yığın kâğıt, kahverengi defteri. Defter açık; bir sayfada senin iki kelimen, ilk haftadan. “Demini bekle.” Tolga’nın el yazısıyla. Altında eklemeleri. Defterin kenarında bir çay halkası.'],
      [N, 'Tolga’nın gözleri sende. Sıcak. Abi gibi. Ama parmakları faresinin üstünde, bekliyor; bir tık uzakta.'],
      [N, 'Ona Parlak’taki yirmi üçüncü katı sormuştun. Cam duvarlar, deniz manzarası. O gün sana kapıyı göstermişti. Şimdi kapının anahtarını istiyor.', 'tolga_oyun'],
      [N, 'Ona “düşüneyim” demiştin. Tolga şimdi düşündüğünün bir işaretini bekliyor; bir dosyanın adında.', 'tolga_dusun'],
      ['tolga', 'Hadi. Kaan yokken bu iş bizim. Sen ve ben. İlk günkü gibi.']],
      ipucu: 'Tolga bir dosya soruyor. Ama asıl sorduğu sana ne kadar güvenebileceği. Ne dersen de, yüzün de bir şey söyleyecek.',
      choices: [
        { t: '“En yenisi abi. Dün gecenin.” Gülümse.', to: 'k2b', set: 'c_son' },
        { t: '“Bilmiyorum abi. Defne’ye sor.”', to: 'k2b', set: 'c_bilmem', guven: { defne: -1 } },
        { t: '“Abi, sen bana güveniyor musun?” Gözlerine bak.', to: 'k2b', set: 'c_guven', guven: { kaan: +1 } }] },

    k2b: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Tolga tıklıyor. Dosya açılıyor. Otuz sekiz sayfa. Tolga hızla çeviriyor, kapanış karesinde duruyor. Uzun uzun bakıyor. Gülümsüyor.', 'c_son'],
      ['tolga', 'Güzel. Bu çok güzel. Kimin fikri? Defne’nin mi? Seninki mi? Neyse. Takımın. Perşembe kilitliyoruz.', 'c_son'],
      [N, 'Tolga’nın gözleri kapanış karesinde bir süre daha kalıyor. Ters çevrilmiş bir telefon, ekranı aydınlanıyor. Beşinci dakika senin. Tolga dudaklarını kıpırdatıyor, cümleyi sessizce tekrar ediyor.', 'c_son'],
      [N, 'Tolga dosyayı kapatıyor. Kupasından bir yudum alıyor. Gövdesinden tutarak. Sana göz kırpıyor. Midende bir şey dönüyor; bir yalanın sıcaklığı, bir tuzağın soğukluğu.', 'c_son'],
      [N, 'Tolga başını sallıyor. “Defne” diyor. “Peki. Sorarım.” Kalkmıyor ama. Ekrana bakıyor. Fareyi en yeni dosyanın üstünde tutuyor. Tıklıyor. Sana bakmadan.', 'c_bilmem'],
      [N, 'Tolga dosyayı açıyor, kapanış karesine bakıyor. Bir şey mırıldanıyor; duyamıyorsun. Sonra dosyayı kapatıyor. “Sorarım Defne’ye” diyor yine. Sormuyor.', 'c_bilmem'],
      [N, 'Tolga bir an donuyor. Sonra gülüyor, kalın, bol. “Güvenmez miyim çırak?” diyor. “İlk günden beri.” Ama gözleri bir saniye ekrana kayıyor, sonra sana dönüyor. Bir saniye fazla.', 'c_guven'],
      ['tolga', 'Asıl sen bana güveniyor musun? Kaan’dan sonra? Nurten’in dedikodularından sonra? O masamı karıştıran çocuktan sonra?', 'c_guven'],
      [N, 'Tolga fareyi tıklıyor. En yeni dosya açılıyor. Kapanış karesine kadar hızla çeviriyor. “Tamam” diyor. “Bu. Belli zaten.”', 'c_guven'],
      [N, 'Tolga kupasını kaldırıyor. Çayı soğumuş. Yine de içiyor. Ekranı kilitliyor. Kalkıp mutfağa gidiyor. Kupasını yanında götürüyor. Her zamanki gibi.'],
      [N, 'Defne telefondan başını kaldırıyor. Sana bakıyor. Bir baş hareketi: tamam mı? Başını sallıyorsun. Ya da sallamıyorsun; yüzün senin yerine sallıyor.']],
      next: 'k2c' },

    k2c: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Perşembe sabahı. Selma Hanım’ın kuralı: final sunumu basılmayacak. Ama Feride Hanım’a bırakılacak tek bir kopya, kalın kâğıda, renkli. Onu yalnızca Nurten Abla basacak, kendi şifresiyle, sunum sabahı. Bugün yalnızca deneme baskısı.'],
      [N, 'Nurten Abla yazıcının başında. Brif’i kucağına almış, yazıcının üstünden indirmiş, kedi kucağında mırlıyor. Yazıcı ısınıyor. Nurten Abla’nın gözlükleri burnunun ucunda, bir sayfayı ışığa tutuyor.'],
      ['nurten', 'Gel bakayım buraya. Bu kâğıtta bir tuhaflık var. Son sayfa. Tavla. Kemal Amca mı bu? “Ömür beklemekle geçer.” Güzel. Ama Defne dün bana başka bir şey göstermişti. Bir kum saati. Hangisi doğru? Ben yirmi altı yıldır bu ofiste iki farklı son sayfa görmedim.', 'tuzak_dort'],
      ['nurten', 'Gel bakayım buraya. Bu deneme baskısı. Son sayfada bir telefon, bir bardak. Güzel. Ama Defne dün bana başka bir şey göstermişti, ekrandan. Bir kum saati. Hangisi doğru? Ben yirmi altı yıldır bu ofiste iki farklı son sayfa görmedim.', 'tuzak_iki'],
      ['nurten', 'Gel bakayım buraya. Deneme baskısı. Son sayfa güzel. Defne’nin işi, belli; her şey yerli yerinde. Ben bir şey demiyorum. Ama bu sefer kâğıdı ben basıyorum, misafir girişinden değil. Kendi adımla.', 'tuzak_yok'],
      [N, 'Nurten Abla’nın gözleri sende. Bilmiş, yarım bir gülümseme. Yirmi altı yıllık bir muhasebeci iki farklı son sayfayı fark eder; elbette eder.', '!tuzak_yok'],
      [N, 'Nurten Abla sayfayı yazıcının tepsisine geri koyuyor. Brif’i yazıcının üstüne bırakıyor. Kedi sıcak kâğıtların üstüne kıvrılıyor. Nurten Abla ellerini yeleğine siliyor.'],
      [N, 'Maaş gününde Nurten Abla’yla dosyayı birlikte kapatmıştın. Satır satır. O gün bir ortaklık başlamıştı; dile getirilmemiş, ama başlamış.', 'puantaj_yardim'],
      [N, 'İlk gün Nurten Abla’nın bütün dedikodularını dinlemiştin. O gün bugüne kadar Nurten Abla sana her şeyi bir lokumla uzattı.', 'nurten_dinle'],
      ['nurten', 'Ben bir şey demiyorum. Ama bir şey soruyorum. Bana bir şey söyleyecek misin, yoksa ben bilmiyormuş gibi mi yapayım? İkisini de iyi yaparım.']],
      ipucu: 'Nurten Abla bir şey fark etti. Ona söylemek bir ortak kazandırır, ama bir ağız da. Söylememek bir sırrı korur, belki bir dostu kırar.',
      choices: [
        { t: '“Bu bir tuzak Abla. Kanarya. Kimseye söyleme.”', to: 'k2d', set: 'nurten_ortak', guven: { defne: -1 } },
        { t: '“Defne titizdir Abla. Birkaç taslak var, o kadar.”', to: 'k2d', set: 'nurten_bilmesin' },
        { t: '“Sen bilmiyormuş gibi yap Abla. Ama izle. Bir şey görürsen bana söyle.”', to: 'k2d', set: 'nurten_izle', guven: { kaan: +1 } }] },

    k2d: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla’nın gözleri büyüyor. Sonra küçülüyor. Bir lokum alıp ağzına atıyor, uzun uzun çiğniyor. “Kanarya” diyor sonunda. “Babam madenciydi, Zonguldak’ta. Kanarya bilirim.” Gözlükleri buğulanıyor.', 'nurten_ortak'],
      ['nurten', 'Kimseye söylemem. Yirmi altı yıldır herkesin maaşını bilirim, kimseye söylemedim. Bunu da söylemem. Ama şunu bil: bu bir lokum değil. Bu ağır.', 'nurten_ortak'],
      [N, 'Nurten Abla başını sallıyor, yavaşça. “Titizdir” diyor. “Doğru.” Gözleri bir saniye fazla sende. Sonra yazıcıya dönüyor. Bir şey anladı mı? Anlamadıysa bile bir şey hissetti.', 'nurten_bilmesin'],
      [N, 'Nurten Abla gülümsüyor; bilmiş, yarım. “Bilmiyormuş gibi yapmak benim mesleğim” diyor. “Yirmi altı yıl. Ben bir şey demiyorum. Ama görürüm.” Gözlüklerini yeleğiyle siliyor, takıyor. Ofise bakıyor; Tolga’nın masasına.', 'nurten_izle'],
      [N, 'Yazıcı homurdanıyor, deneme baskısı bitiyor. Nurten Abla sayfaları alıp kendi çekmecesine koyuyor; çekmeceyi kilitliyor; anahtarı bu sefer yeleğinin cebine değil, boynundaki ince zincire takıyor.']],
      next: 'k3' },

    k3: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Perşembe akşamı. Karaköy. Hanın önündeki sokakta, simitçinin boş tablasının yanında, biri bekliyor. Siyah ceket yok; gri kapüşonlu, cumartesi sabahki. Kaan.'],
      [N, 'İzinde olan biri işyerinin kapısında beklemez. Kaan bekliyor. Ellerini cebine sokmuş, ayaklarını yere vuruyor. Seni görünce elini kaldırıyor; yarım bir selam.'],
      ['kaan', 'Ofise giremem. Selma yasakladı. Ama sokak serbest. Sokak kimsenin masası değil.'],
      [N, 'Yürüyorsunuz. Karaköy’ün akşamı. Balıkçılar, meyhaneler, rıhtım. Kaan’ın adımları yavaş; on gündür ilk kez acele etmiyor gibi.'],
      [N, 'Mezarlık gecesi ona sarılmıştın. On gündür görüşmediniz. Kaan’ın gözleri seni ararken bir şey var; bir soru, bir de cevabını bildiği bir soru.', 'gece_saril'],
      [N, 'Mezarlık gecesi elini tutmuştun. “Bu iş bitince” demişti. Bu iş bitmedi. Ama Kaan elini cebinden çıkarıyor, yanında sallıyor; bir karış ötede.', 'gece_el'],
      [N, 'Mezarlık gecesi “önce bu iş bitsin” demiştin. Kaan bunu hatırlıyor; aradaki mesafeyi bir adım fazla tutuyor, saygıyla.', 'gece_ayril'],
      ['kaan', 'İzin iyi bir şey. İlk kez on yılda. Annemin menemenine iki kez gittim. Babam bir kez güldü. Bir kez. Saydım. Bir de... Defne bana bir dosya yolladı dün. “Son sürüm. Kontrol et.” Kapanış karesinde bir kum saati. “Bekle. Gör.”', '!tuzak_yok'],
      ['kaan', 'İzin iyi bir şey. İlk kez on yılda. Annemin menemenine iki kez gittim. Babam bir kez güldü. Bir kez. Saydım. Selma bana dosyayı göstermiyor. İyi. Görmezsem dokunamam.', 'tuzak_yok'],
      [N, 'Kaan’ın sesi izin günlerinde değişmiş. Daha yavaş, daha alçak. Ofisteki keskin uçlar törpülenmiş gibi. Konuşurken bir martıya bakıyor, sonra sana, sonra yine martıya.'],
      [N, 'Kaan duruyor. Rıhtımın kenarında. Sana dönüyor. Gözlerinde bir şey parlıyor; bir şüphe değil, bir zekâ.', '!tuzak_yok'],
      ['kaan', 'Kum saati güzel. Ama Defne bana neden kontrol için dosya yollar? İzindeyim. Kimseye bir şey kontrol edemem. Bir şey var. Bana bir şey söyleyecek misin?', '!tuzak_yok'],
      [N, 'Kaan’ın yüzünde bir sakal gölgesi var; izinde traş olmamış. Ofiste hiç böyle görmedin. Daha genç, daha yorgun, daha gerçek. Elleri ceplerinde değil artık; yanında, rahat.'],
      [N, 'Rıhtımda bir vapur yanaşıyor. Işıkları suyu tutuşturuyor. Kaan cevabını bekliyor. Martılar ışıkların içinde, sarı.']],
      ipucu: 'Kaan zeki. Bir tuzağı sezdiğinde, ona içinde olduğunu söylemek ya güveni büyütür ya tuzağı bozar. Söylememek ise başka bir şeyi bozabilir.',
      choices: [
        { t: '“Bu bir kanarya, Kaan. Sana da bir sürüm verdik. Herkese.”', to: 'k3b', set: 'kaan_tuzak_soyle', if: '!tuzak_yok', guven: { kaan: +1, defne: -1 } },
        { t: '“Bir şey yok. Defne titizdir, herkese yolluyor.”', to: 'k3b', set: 'kaan_tuzak_sakla', if: '!tuzak_yok', guven: { defne: +1 } },
        { t: 'Bir şey söyleme. Yanına geç, rıhtımın kenarına otur.', to: 'k3b', set: 'kaan_bekle', guven: { kaan: +1 } }] },

    k3b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan bir an sana bakıyor. Sonra gülmeye başlıyor. Burnundan, sonra bütün yüzüyle. “Kanarya” diyor. “Beni de kafese koydunuz. İyi. Doğru. Ben de olsam koyardım.” Sonra ciddileşiyor. “Kendini de koydun mu?”', 'kaan_tuzak_soyle'],
      ['kaan', 'Bunu bana söylediğin için teşekkür ederim. Kanaryam artık ötemez. Ama ben ötmeyecektim zaten. Bunu bilmen lazımdı, bunu da biliyorum.', 'kaan_tuzak_soyle'],
      [N, 'Kaan başını sallıyor. “Defne titizdir” diyor. Bir şey anlamış ama sormuyor. Kâğıdı açmayan bir adamın sabrıyla. “Peki. Kontrol ettim. Kum saati güzel.”', 'kaan_tuzak_sakla'],
      [N, 'Ama gözleri bir an sende fazla kalıyor. Biliyor. Ya da bilmek istemiyor. Bir tuzağın içinde olduğunu sezmek ve bunu sana söyletmemek; Kaan’ın sana verebileceği en sessiz hediye.', 'kaan_tuzak_sakla'],
      [N, 'Rıhtımın kenarına oturuyorsun. Ayakların suyun üstünde sallanıyor. Kaan bir an duruyor, sonra yanına oturuyor. Omuzlarınız değiyor. Bir şey söylemiyorsunuz.', 'kaan_bekle'],
      [N, 'Vapur kalkıyor. Dalgalar rıhtıma çarpıyor, ayakkabılarının ucunu ıslatıyor. Kaan gülüyor; on günlük bir gülüş. “Bu da mezarlığa girmez” diyor. “Bu da çekmecenin dışında kalır.”', 'kaan_bekle'],
      [N, 'Kaan kalkıyor. Ceketini, yani kapüşonlusunu düzeltiyor. “Cumartesi gazino” diyor. “Selma beni de çağırdı. İzindeyim ama yirmi beşinci yıl izin tanımaz, dedi. Geleceğim.”'],
      [N, 'Kaan elini uzatıp ceketinin yakasını düzeltiyor; rüzgâr kaldırmış, Haliç’ten gelen serin rüzgâr. Bir saniye. Sonra elini geri çekiyor, cebine sokuyor, sanki bir şey yapmamış gibi.'],
      [N, 'Kaan Galata’ya doğru yokuşu tırmanıyor. Sokak lambasının altında bir saniye duruyor. Bu sefer dönüp bakıyor. El sallıyor. Sonra köşeyi dönüyor.']],
      next: 'k4' },

    k4: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Cuma akşamı Kurtuluş’taki evde bir şey değişmiş. Mutfak masasında, ekmek sepetinin yanında, babanın deri defteri açık duruyor. Kimse saklamıyor artık.'],
      [N, 'Annen ocağın başında. Baban masada, kalemi elinde. Defterin sayfasında yarım bir çizim: bir mutfak, bir ocak, bir kadın; kadının saçları topuz, elinde bir saklama kabı, kabın üstünde sarı bir kâğıt.'],
      [N, 'Mutfağın penceresi açık. Annen pencereyi açık tutmayı hiç sevmez; sinek girer, toz girer, komşunun sesi girer. Bu akşam açık. Dışarıdan bir çocuk sesi, bir ıhlamur kokusu. Çay dışarıyı da içine almalı.'],
      [N, 'Annen arada bir dönüp çizime bakıyor. “Burnumu büyük yapmışsın” diyor. Baban “Gerçekçi” diyor. Annen kepçeyle babanın omzuna hafifçe vuruyor. İkisi de gülüyor.'],
      [N, 'Zarfın gecesinde babanı annene doğru itmiştin. O geceden beri ev başka türlü. Annen babanın çizimlerine bakıyor; kırk bir yıl önce bakmadığı gibi değil, şimdi.', 'mektup_affet'],
      [N, 'Zarfın gecesinde annene “benim kapımı da kapatıyorsun” demiştin. Annen iki gün seninle konuşmadı. Bu akşam önüne bir tabak koyuyor; bir kepçe fazla.', 'mektup_kiz'],
      [N, 'Zarfın gecesinde üç bardak çay doldurmuştun. O geceden beri her akşam üç bardak çay masada; kimse söylemeden.', 'mektup_sus'],
      [N, 'Masanın köşesinde ikinci zarf. Tapu müdürlüğünün. Mülakat. Final günü, saat on. Annen zarfı kaldırmamış; ama üstüne de bir şey koymamış.'],
      [N, 'Mülakata gideceğini söylemiştin. Annen o geceden beri zarfı her gün bir kez okuyor, sonra yerine koyuyor.', 'mulakat_evet'],
      [N, 'Mülakata gitmeyeceğini söylemiştin. Annen zarfa dokunmuyor. Ama zarf hâlâ masada. Atılmamış.', 'mulakat_hayir'],
      [N, 'Henüz kimseye bir şey söylemedin. Zarf çantanda, KPSS kitabının yanında. Annen soruyor mu? Sormuyor. Bekliyor.', 'mulakat_belki'],
      ['baba', 'Bak. Bitti. Senin için. Kırk bir yıl sonra ilk kez bir şey bitirdim.'],
      [N, 'Baban defterden bir sayfa koparıyor. Sana uzatıyor. Annen, ocak, saklama kabı. Kabın üstündeki sarı kâğıtta minicik harflerle: “Biri kimseye.” Sayfanın köşesinde: “R.”'],
      ['anne', 'Bir dergi varmış. Hâlâ çıkıyormuş. Aynı dergi. Kırk bir yıl. Babana dedim, gönder bir tane. Ne kaybeder? Gülüyor bana. Sen söyle.']],
      ipucu: 'Babanın çizimi bir kapı. Kırk bir yıl önce kapanmıştı. Şimdi kimin açacağı, nasıl açılacağı bu masada konuşuluyor.',
      choices: [
        { t: '“Gönder baba. Ben postaya veririm. Bu sefer gerçekten.”', to: 'k4b', set: 'baba_gonder', guven: { anne: +1 } },
        { t: '“Gönderme baba. Bu çizimler bizim. Bu evin.”', to: 'k4b', set: 'baba_ev' },
        { t: '“Bir tane de ben çizeyim. Birlikte gönderelim.”', to: 'k4b', set: 'baba_birlikte', guven: { anne: +1, arda: +1 } }] },

    k4b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Baban sana bakıyor. Sonra annene. Annen başını sallıyor. Baban defterden üç sayfa koparıp bir zarfa koyuyor. Zarfın üstüne derginin adresini yazıyor; el yazısı kırk bir yıl önceki gibi. Zarfı sana uzatıyor.', 'baba_gonder'],
      [N, 'Zarfı alıyorsun. Hafif. Kırk bir yıl hafif. Pazartesi sabahı postaneye. Annen ocağın başından sesleniyor: “Pulunu ben alırım. Kırlangıçlı olsun.”', 'baba_gonder'],
      [N, 'Baban gülümsüyor. Defteri kapatıyor. “Haklısın” diyor. “Bizim.” Annen bir şey demiyor ama kepçeyi bir kez fazla karıştırıyor. Sonra babanın omzuna dokunuyor. “Ama ben görmek istiyorum” diyor. “Her akşam.”', 'baba_ev'],
      [N, 'Baban sana bir kalem uzatıyor. Sertten yumuşağa, dördüncüsü. Defterin boş bir sayfasına bir martı çiziyorsun; yine beceriksiz, yine gagası büyük. Baban yanına bir martı daha çiziyor. Annen ikisinin altına yazıyor: “Recep ve çocuğu.”', 'baba_birlikte'],
      [N, 'Annen yazdığını görünce kendi kendine gülüyor. “Ben de bir şey kattım” diyor. “Zarfa ben koyarım.” Sayfayı katlayıp bir zarfa koyuyor. Babanın elini bırakmıyor.', 'baba_birlikte'],
      [N, 'Yemekte annen sana bir şey soruyor; ilk kez iş hakkında değil. “Yarın gece gazino mu?” Başını sallıyorsun. Annen bir şey düşünüyor, sonra kalkıp yatak odasına gidiyor. Elinde bir kutuyla dönüyor.'],
      ['anne', 'Bunu giy. Benim nişan gecemden. Kırk bir yıl. Hâlâ duruyor. Rengi biraz soldu ama gazino ışığında kimse fark etmez. Ben bir şey demiyorum. Ama giy.'],
      [N, 'Annen kutuyu açmadan önce bir an elinde tutuyor. Kutunun kapağında soluk bir etiket: bir terzi dükkânının adı, Kurtuluş, bir telefon numarası, yedi haneli. Annenin babasının dükkânı.'],
      [N, 'Kutunun içinde lacivert, ince bir şal. Kenarları elle işlenmiş; terzi kızının elleri. Şalı omzuna atıyorsun. Annen düzeltiyor. Bir kez. Sonra bir kez daha.']],
      next: 'k5' },

    k5: { set: 'gazino', mood: 'disko', on: ['selma', 'nurten', 'tolga', 'kaan', 'defne'], lines: [
      [N, 'Cumartesi gecesi. Karaköy’de eski bir gazino. Kırmızı kadife perdeler, kristal avizeler, sahnenin önünde parlak bir dans pisti. Masalarda beyaz örtüler, her masanın ortasında bir kavanoz; içinde mumlar.'],
      [N, 'Kavanoz yirmi beş yaşında. Selma Hanım bu gece terlik giymemiş; lacivert kadife bir ayakkabı, ama burnu yuvarlak. Saçları gümüş, boynunda ince bir inci. Masa masa dolaşıp herkesin elini sıkıyor.'],
      [N, 'Gazinonun kapısında bir afiş: “Kavanoz 25 Yaşında.” Altında Arda’nın çizimi: bir kavanoz, içinde kâğıtlar değil, küçük insanlar; Selma Hanım terlikleriyle, Nurten Abla lokumuyla, Tolga simidiyle, Kaan kalemiyle, Defne notlarıyla. Bir de köşede, bir tilkinin yanında, sen.'],
      [N, 'Sahnede Selma Hanım’ın gençlik arkadaşı bir şarkıcı; yetmişlerinde, sesi hâlâ güçlü. Eski şarkılar söylüyor. Nurten Abla en önde, örgüsüz, kırmızı bir elbiseyle; her şarkıya eşlik ediyor, bütün sözleri biliyor.'],
      [N, 'Annenin şalı omzunda. Kenarlarındaki el işi avizelerin ışığında parlıyor. Defne seni görünce gözlerini kocaman açıyor. “Bu ne?” diyor. “Annemin nişanından” diyorsun. Defne şala dokunuyor, parmak uçlarıyla.'],
      [N, 'Tolga bütün gece masa masa dolaşıyor. Elinde bir rakı kadehi, kupası değil. Herkese sarılıyor, herkese bir anı anlatıyor. On dört yıl. Bu gece Tolga ofisin abisi; belki son kez.'],
      [N, 'Kaan kapıda beliriyor. Siyah ceket geri gelmiş; altında beyaz bir gömlek, kravatsız. Saçı yine planlı dağınık. Selma Hanım onu görünce yanına gidiyor, kolunu tutuyor, bir masaya götürüyor. Herkes bakıyor.'],
      [N, 'Arda da burada. Selma Hanım onu davet etmiş; bu hafta Kavanoz’un çizeri. Bir köşede, çizim defteri dizinde, gazinoyu çiziyor. Seni görünce kalemi duruyor.', 'arda_is'],
      [N, 'Arda da burada. Defne çağırmış; “Ortak dostu” demiş. Bir köşede, çizim defteri dizinde. Seni görünce kalemi duruyor.', '!arda_is'],
      [N, 'Masalarda meze tabakları: fava, haydari, patlıcan, kızarmış hellim. Garsonlar rakı şişelerini masa masa taşıyor. Bir masada dövme stüdyosunun mavi saçlı kızı oturuyor; Selma Hanım bütün hanı davet etmiş. Avukat, mali müşavir, kapıcı. Rıhtım Han’ın bütün katları bir gazinoda.'],
      [N, 'Kapıcı Brif’i getirmiş! Bir kedi taşıma çantasında, masanın altında. Brif kafesin parmaklıklarından gazinoyu izliyor, gözleri avizelerin ışığında iki sarı ay.'],
      ['selma', 'Arkadaşlar. Yirmi beş yıl önce bir bodrum katında bir turşu kavanozu vardı. İçine ilk kâğıdı ben attım. Ne yazıyordu biliyor musunuz? “Kimse bunu okumayacak.” Yanıldım. Herkes okudu. Şimdi dans edin. Ben çok yaşlıyım, siz edin.'],
      [N, 'Şarkıcı yavaş bir şarkıya başlıyor. Işıklar kısılıyor. Pistte ilk çiftler. Nurten Abla muhasebedeki bir arkadaşını çekiyor piste. Tolga kadehini kaldırıyor, “Bekleyene!” diye bağırıyor.'],
      [N, 'Kaan masasından sana bakıyor. Arda köşesinden. Defne yanında, termossuz ilk kez, elleri ne yapacağını bilmiyor. Nurten Abla pistten sana el sallıyor.']],
      ipucu: 'Bir dansın dört dakikası, bir ofisin dört yılı kadar konuşulur. Kiminle dans edersen, herkes görecek; en çok da dans etmediklerin.',
      choices: [
        { t: 'Kaan’ın masasına git. Elini uzat.', to: 'k5b', set: 'dans_kaan', guven: { kaan: +2, arda: -1 } },
        { t: 'Arda’nın köşesine git. Defterini kapat, elini tut.', to: 'k5b', set: 'dans_arda', guven: { arda: +2, kaan: -1 } },
        { t: 'Defne’yi piste çek. “Ortaklar dans eder.”', to: 'k5b', set: 'dans_defne', guven: { defne: +1 } },
        { t: 'Nurten Abla’nın el salladığı yere git.', to: 'k5b', set: 'dans_nurten', guven: { anne: +1 } }] },

    k5b: { set: 'gazino', mood: 'disko', on: ['kaan?dans_kaan', 'arda?dans_arda', 'defne?dans_defne', 'nurten?dans_nurten'], lines: [
      [N, 'Kaan elini tutuyor. Piste çıkıyorsunuz. Kaan dans etmeyi bilmiyor; bunu ilk adımda anlıyorsun. Ama elini belinde tutuyor, sıkı, ve senin adımlarını izliyor. Herkes bakıyor. Kaan’ın kulakları kıpkırmızı.', 'dans_kaan'],
      ['kaan', 'Deneme süresine dahil mi bu? Not ver. Kırmızı kalemim yok. Siyah kalemle ver.', 'dans_kaan'],
      [N, 'Selma Hanım masasından sizi izliyor. Gözlüğünü burnunun ucuna indirmiş. Gülümsüyor; bir öğretmenin, bir annenin, yirmi beş yıllık bir kavanozun gülümsemesi.', 'dans_kaan'],
      [N, 'Arda’nın defterini kapatıyorsun. Arda şaşırıyor, sonra gülüyor; iki tarafıyla aynı anda. Piste çıkıyorsunuz. Arda dans etmeyi biliyor; Eskişehir’de bir yurt odasında sana öğretmişti, hatırlıyorsun, ayakların hatırlıyor.', 'dans_arda'],
      ['arda', 'Otogarda gelmeyen adamla dans ediyorsun. Bunu bilerek mi yapıyorsun? Kaan Bey bize bakıyor. Bakmasın. Dört dakika. Bana dört dakika ver.', 'dans_arda'],
      [N, 'Defne’yi piste çekiyorsun. Defne direniyor, sonra bırakıyor. İkiniz de dans etmeyi bilmiyorsunuz. Defne adımları sayıyor, fısıltıyla: bir, iki, üç. Seksen altıya kadar sayacak gibi. Gülüyorsunuz.', 'dans_defne'],
      ['defne', 'Babam bu fotoğrafı görse ne der? Kızım eczaneyi bıraktı, gazinoda dans ediyor. Bırakayım desin. Bırakayım.', 'dans_defne'],
      [N, 'Nurten Abla seni görünce iki kolunu açıyor. Piste çekiyor. Nurten Abla dans etmeyi biliyor; hem de nasıl. Seni bir kez döndürüyor, bir kez daha. Bütün gazino alkışlıyor. Annenin şalı havada uçuyor.', 'dans_nurten'],
      ['nurten', 'Yirmi altı yıl! Kimse benimle dans etmedi bu gecelerde! Ben bir şey demiyorum ama sen bu ofisin en akıllısısın!', 'dans_nurten'],
      [N, 'Dört dakika. Bir şarkı. Gazinonun avizeleri yavaşça dönüyor gibi, ışıklar halının üstünde kayıyor. Masalardan bakan gözler; Selma Hanım’ın, Tolga’nın, Arda’nın ya da Kaan’ın, Nurten Abla’nın. Bir ofisin bütün gözleri bir pistte.'],
      [N, 'Şarkı bitiyor. Alkış. Işıklar açılıyor. Ve kapının yanında, gazinonun çıkışına giden koridorda, Tolga’nın sırtı. Telefonunu kulağına götürmüş. Bir kez arkasına bakıyor. Sonra koridora, gecenin içine çıkıyor.']],
      next: 'k6' },

    k6: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Gazinonun arka koridoru. Kırmızı halı, solgun duvar kâğıdı, bir yangın tüpü. Koridorun sonunda bir kapı; aralık. Kapının ötesinde gazinonun arka bahçesi, Haliç’e bakan bir taraça.'],
      [N, 'Kapının aralığından Tolga’nın sesi geliyor. Alçak. Telefonda. Rakı sesini biraz gevşetmiş; kelimeleri birbirine yapışık.'],
      [N, 'Defne yanında. Dansın ardından seni takip etmiş. Gözleri kapının aralığında. Elleri yumruk.'],
      [N, 'Kapıya yaklaşırsan Tolga’nın ne dediğini duyabilirsin. Ama Tolga seni görürse? Bir abi, bir çırak, bir taraça, gece yarısı. Ne diyeceksin?'],
      [N, 'Tolga’ya en yeni dosyayı söylemiştin. C. Şimdi Tolga telefonda. Kimi arıyor?', 'c_son'],
      [N, 'Tolga’ya “bana güveniyor musun” diye sormuştun. Tolga bu gece sana iki kez sarıldı. İkincisinde biraz fazla uzun.', 'c_guven'],
      [N, 'Selma Hanım’ın yirmi beşinci yıl konuşması hâlâ kulağında: kimse bunu okumayacak. Yanıldım. Herkes okudu.'],
      ['defne', 'Gidiyor musun? Ben gideyim. Benim adımı zaten kullandı. Bir daha kullanmasın.']],
      ipucu: 'Bir kapının aralığından duyulan bir cümle, bir kanıt değildir; ama bir yöndür. Görülmek ise her şeyi değiştirir.',
      choices: [
        { t: 'Kapıya sessizce yaklaş. Dinle.', to: 'k6b', set: 'tolga_izle', guven: { kaan: +1 } },
        { t: 'Defne’nin kolunu tut. “Bırak. Ona kendi kanaryası ötecek.”', to: 'k6b', set: 'tolga_birak', guven: { defne: +1 } },
        { t: 'Defne’yi gönder. Sen koridorda bekle, gelen olursa öksür.', to: 'k6b', set: 'defne_izle', guven: { defne: +1 } }] },

    k6b: { set: 'gazino', mood: 'gece', on: ['tolga?tolga_izle', 'defne'], lines: [
      [N, 'Halının üstünde ayakkabıların ses çıkarmıyor. Kapının aralığına kadar. Taraçada Tolga’nın sırtı, Haliç’in ışıkları. Sesi rüzgârla geliyor.', 'tolga_izle'],
      ['tolga', 'Cem. Cem dinle. Son sürüm bende. Pazartesi. Hayır, perşembe kilitlendi. Kapanış karesi değişti. Daha iyi. Evet, yolluyorum. Elif’in okulu... Evet. Biliyorum. Sen hep aynısın. Ben de.', 'tolga_izle'],
      [N, 'Tolga telefonu kapatıyor. Taraçanın korkuluğuna yaslanıyor. Başını eğiyor. Omuzları sallanıyor mu? Ağlıyor mu, gülüyor mu? Uzaktan anlayamıyorsun. Geri çekiliyorsun. Bir adım. İki.', 'tolga_izle'],
      [N, '“Sen hep aynısın.” Ozan’ın duyduğu cümlenin öbür yarısı. Bu sefer Cem’in değil, Tolga’nın ağzından.', 'tolga_izle'],
      [N, 'Defne’nin kolunu tutuyorsun. Defne bir an direniyor, sonra bırakıyor. İkiniz de kapıdan uzaklaşıyorsunuz. Arkanızda Tolga’nın sesi, kelimeleri anlaşılmaz bir mırıltı.', 'tolga_birak'],
      ['defne', 'Haklısın. Kanarya ötecek. Ya da susacak. Biz kendi kulağımızla değil, Parlak’ın ağzından duyacağız. Bu daha temiz.', 'tolga_birak'],
      [N, 'Defne kapıya süzülüyor. Sen koridorun başında, yangın tüpünün yanında bekliyorsun. Bir garson geçiyor, sana tuhaf bakıyor. Öksürüyorsun. Garson geçip gidiyor. Defne iki dakika sonra dönüyor, yüzü bembeyaz.', 'defne_izle'],
      ['defne', '“Cem, son sürüm bende” dedi. “Kapanış karesi değişti.” Benim adımı söylemedi bu sefer. Kimsenin adını söylemedi. Kızının adını söyledi. Elif.', 'defne_izle'],
      [N, 'Koridorda bir an duruyorsunuz. Defne’nin eli seninkinde; ne zaman tuttuğunuzu bilmiyorsunuz. Duvarda eski bir afiş: bu gazinonun altmışlı yıllardaki bir gecesi, bir şarkıcının adı, bir tarih. Yıllar geçiyor, gazinolar kalıyor, sırlar kalıyor.'],
      [N, 'Gazinoya dönüyorsunuz. Işıklar, müzik, kadehler. Birkaç dakika sonra Tolga da dönüyor; yüzü yıkanmış, gözleri kırmızı. Kadehini kaldırıyor. “Kavanoz’a!” Herkes kaldırıyor. Sen de kaldırıyorsun. Elin titriyor.']],
      next: 'k7' },

    k7: { set: 'gazino', mood: 'gece', on: ['kaan', 'arda'], lines: [
      [N, 'Gece yarısını geçiyor. Gazino boşalıyor. Şarkıcı son şarkısını söylüyor; eski, ağır, herkesin bildiği bir şarkı. Nurten Abla mikrofonu alıp bir kıta da kendisi söylüyor: kendi uydurduğu sözlerle, “Kavanoz’da bir lokum.” Herkes gülüyor.'],
      [N, 'Selma Hanım ayakkabılarını çıkarmış, masanın altına koymuş. Çıplak ayakla, bir sandalyede, Brif’in olmadığı bir kucağı okşar gibi elleri kucağında. Yorgun, mutlu.'],
      [N, 'Garsonlar masaları topluyor. Kristal avizelerin yarısı sönüyor. Tolga bir masada tek başına, kadehi elinde, boş bir sahneye bakıyor. Kimse yanına oturmuyor. Sonra Nurten Abla oturuyor. Bir şey konuşmuyorlar. Yirmi altı yıl ile on dört yıl.'],
      [N, 'Kapının önünde iki kişi bekliyor. Biri Kaan; ceketini omzuna atmış, gömleğinin kolları sıvalı. Biri Arda; çizim defteri koltuğunun altında, kot ceketi ince. İkisi birbirine bakmıyor. İkisi de sana bakıyor.'],
      [N, 'Kaan’la dans etmiştin. Gazinonun bütün gözleri önünde. Kaan’ın kulakları hâlâ kırmızı.', 'dans_kaan'],
      [N, 'Arda’yla dans etmiştin. Eskişehir’deki yurt odasının adımlarıyla. Arda’nın gözleri hâlâ o dört dakikada.', 'dans_arda'],
      [N, 'Defne’yle ya da Nurten Abla’yla dans etmiştin. Ne Kaan’la ne Arda’yla. İkisi de bunu not etmiş; ikisi de kapıda.', '!dans_kaan'],
      ['kaan', 'Seni eve bırakayım. Taksi. Şirketten değil. Benden.'],
      ['arda', 'Yürüyerek. Köprüden. Gece güzel. Fermuar evde, beni bekliyor; ama beklesin.'],
      [N, 'Annenin şalı omzunda. Çantanda bir USB bellek, gerçek sürüm. Ve kafanda bir taraçadan gelen bir cümle, ya da gelmeyen bir cümle.'],
      [N, 'Defne arkandan geçiyor, kulağına eğiliyor. “Ben taksiye biniyorum” diyor. “Seninle değil. Sen seç. Ama dikkat et: yarın sabah kanarya ötebilir.”']],
      ipucu: 'Gecenin sonu bir yol. Hangi yolu seçersen o yolun sabahı seni bekleyecek. Bazen en net yol, tek başına yürünen yoldur.',
      choices: [
        { t: 'Kaan’ın taksisine bin.', to: 'k7b', set: 'cikis_kaan', guven: { kaan: +1 } },
        { t: 'Arda’yla köprüden yürü.', to: 'k7b', set: 'cikis_arda', guven: { arda: +1 } },
        { t: 'İkisine de teşekkür et. Tek başına yürü.', to: 'k7b', set: 'cikis_yalniz', guven: { anne: +1 } }] },

    k7b: { set: 'sokak', mood: 'gece', on: ['kaan?cikis_kaan', 'arda?cikis_arda'], lines: [
      [N, 'Taksinin arka koltuğu. Kaan yanında. İstanbul’un ışıkları camdan kayıp gidiyor. Kaan bir şey söylemiyor. Elini koltuğun ortasına koyuyor, avucu yukarı. Elini koyuyorsun. Kurtuluş’a kadar bırakmıyor.', 'cikis_kaan'],
      ['kaan', 'Final sunumunda ben yokum. İzindeyim. Ama sen varsın. Sunumu sen yap. Selma’ya ben söyleyeceğim. Tolga’ya değil. Sana.', 'cikis_kaan'],
      [N, 'Galata Köprüsü. Gece yarısı. Balıkçılar hâlâ orada, oltaları suda, kovaları yarı dolu. Arda yanında yürüyor, ellerini cebine sokmuş. Bir şey söylemiyor; sonra söylüyor.', 'cikis_arda'],
      ['arda', 'Bir stüdyo düşünüyorum. Küçük. Köşe Kahve’nin arkasında bir dükkân boşaldı. Kahve ve çizim. Kendi işim. Kimse beni bir klasör yüzünden atamaz. Belki bir ortak lazım. Belki reklamdan anlayan biri.', 'cikis_arda'],
      [N, 'Arda bunu söylerken sana bakmıyor. Haliç’e bakıyor. Ama elindeki kalem; senin aldığın, kemirilmemiş kalem, parmaklarının arasında dönüyor, dönüyor.', 'cikis_arda'],
      [N, 'İkisine de teşekkür ediyorsun. Kaan başını sallıyor, taksisine biniyor. Arda gülümsüyor, tek tarafıyla, köprüye yürüyor. Sen tek başına Karaköy’ün gece sokaklarında, annenin şalıyla, yürüyorsun. Bir martı tepende, uykusuz.', 'cikis_yalniz'],
      [N, 'Kurtuluş’un yokuşunu çıkarken annenin şalı rüzgârda kıpırdıyor. Kırk bir yıl önce bir nişan gecesinde de böyle kıpırdamıştı belki. Annen o gece de bir yolun başındaydı; bir zarf, bir korku, bir kapı.'],
      [N, 'Eve vardığında saat ikiyi geçiyor. Annenin odasının ışığı yanık. Kapının altından sızan ışık. Bekliyor. Kırk bir yıldır bekler.'],
      [N, 'Şalı katlayıp kutusuna koyuyorsun. Kutunun kapağını kapatırken annenin odasının ışığı sönüyor. Bekleyiş bitti; sen eve geldin.'],
      [N, 'Pazar boyunca telefonun hiç susmuyor. Ama beklediğin mesaj gelmiyor. Pazartesi sabahı, saat sekiz on yedi. Defne arıyor. Sesi titriyor.'],
      ['defne', 'Ozan yolladı. Parlak’ın Feride Hanım’a cuma sunacağı final sunumunun son karesi. Bu sabah güncellenmiş. Bak.']],
      route: [['tuzak_yok', 'k9'], ['', 'k8']] },

    k8: { set: 'ofis', on: ['defne'], delil: 'kanarya', lines: [
      [N, 'Telefonu kulağından indirip ekrana bakıyorsun. Mesaj yükleniyor. Bir saniye. İki. Ofisin merdivenindesin, kırk üçüncü basamakta; ilk maaşın geldiği basamakta.'],
      [N, 'Ekranda bir görüntü. Parlak’ın sunumunun son sayfası. Ters çevrilmiş bir telefon, bir masanın üstünde. Telefonun ekranı birden aydınlanıyor. Altında büyük harflerle: “BEŞİNCİ DAKİKA SENİN.”'],
      [N, 'C. Kapanış karesi C. Defne’nin dördüncü değil, üçüncü taslağı. Ters telefon, aydınlanan ekran. Bir hafta önce yalnızca bir kişinin ekranında açılan dosya.'],
      [N, 'Kaan’ın kum saati değil. Nurten Abla’nın tavlası değil. Arda’nın tilkisi değil. C. Tolga’nın sürümü.', 'tuzak_dort'],
      [N, 'Kaan’ın kum saati değil. C. İki kanaryadan biri öttü. Tolga’nın sürümü.', 'tuzak_iki'],
      [N, 'Tolga’ya “en yenisi” demiştin. Gülümseyerek. O gülümseme şimdi midende bir taş.', 'c_son'],
      [N, 'Gazinonun taraçasında Tolga “Kapanış karesi değişti. Daha iyi. Yolluyorum” demişti. Şimdi o kare burada.', 'tolga_izle'],
      [N, 'Ekranı büyütüyorsun. Kapanış karesinin köşesinde Parlak’ın gümüş logosu. Defne’nin taslağı; aynı açı, aynı ışık, aynı yazı tipi. Parlak bir şey bile değiştirmemiş. Hızlı olan kazanır.'],
      ['defne', 'Kanarya sustu. Biri susarken öbürü öttü. Bu bir kanıt. Gerçek bir kanıt. Kimsenin bir kupaya, bir cümleye, bir saate yorum yapamayacağı bir şey.'],
      [N, 'Elindeki telefon sıcak. Ekrandaki cümle ağır. Bir kanıt, sonunda. Ama içinde bir sevinç yok; yalnızca bir boşluk. Bir abinin simit poşeti, lahmacun masası, “çırak” deyişi. Hepsi bu karenin arkasında.'],
      [N, 'Defne’nin sesi titriyor ama ağlamıyor. Telefonun öbür ucunda bir kapı açılıyor, kapanıyor; eczanenin çanı. Defne eczanede. Babasının yanında.'],
      ['defne', 'Ama bir şey var. Feride Hanım cuma Parlak’ı dinleyecek, pazartesi bizi. Final. Ve Parlak’ın sunumunda bizim kapanışımız. Tolga’nın verdiği kapanış. Biz o gün ne göstereceğiz?']],
      next: 'k9' },

    k9: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Ekranda Parlak’ın son sayfası. Bir telefon, bir bardak, bir cümle. Ama hangi cümle?', 'tuzak_yok'],
      [N, 'Tuzak kurmamıştınız. Kimseyi kafese koymamıştınız. Şimdi Parlak’ın sunumunun son karesinde sizin gerçek kapanışınız var: Defne’nin taslağı, gerçek olan. Kum saati de değil, tavla da değil. Sizin.', 'tuzak_yok'],
      ['defne', 'Gerçek sürüm. Bizim. Bir hafta önce Tolga açtı onu. Başka kimse değil. Ama bunu kanıtlayamam. Herkes açabilirdi. Kaan bile, izinden. Kanaryamız yoktu.', 'tuzak_yok'],
      [N, 'Ofise giriyorsun. Saat dokuz. Tolga masasında. Simitler dağıtılmış. Kupası elinde. Seni görünce gülüyor. Abi gibi. Çırak diyor.'],
      ['tolga', 'Günaydın çırak! Final haftası! Bugün simit iki çeşit: susamlı ve kazanmalı. Şaka. Hepsi susamlı. Ama kazanacağız.'],
      [N, 'Tolga’nın masasında, kupasının yanında, bir kitapçı poşeti. Kadıköy’de kızına aldığı kitap. Hâlâ gönderememiş. Poşetin ağzından bir kapak görünüyor: bir sergi kataloğu, İtalyanca.'],
      [N, 'Kupanın kulpundaki yapıştırıcı çizgisi sabah ışığında parlıyor. Kulpundan değil, gövdesinden tutulan bir kupa. Bir abinin elinde.'],
      [N, 'Tolga simidini ikiye bölüyor, yarısını Brif’e uzatıyor. Brif kokluyor, burun kıvırıyor, Kaan’ın hırkasına geri gömülüyor. “Bu kedi beni hiç sevmedi” diyor Tolga, gülerek. “Sekiz yıl. Bir kere bile kucağıma gelmedi. Yazıcıdan indirirken bile tırmalar.” Brif’in kulakları bir milim kıpırdıyor; duymuş gibi.'],
      [N, 'Defne masasına oturuyor. Sana bakmıyor. Tolga’ya bakmıyor. Ekranına bakıyor. Ekranında yeni bir dosya açık. Adı: “Final_Gercek_v9.” Kilitli. Yalnızca ikinizde şifresi.'],
      [N, 'Nurten Abla masasından sana bakıyor. Boynundaki ince zincirde bir anahtar. Bir şey söylemiyor. Ama lokum kutusunu açıp sana doğru itiyor; bir lokum, bir anlam.'],
      [N, 'Kaan’ın masası hâlâ boş. Brif onun sandalyesinde. Sandalyenin sırtında Kaan’ın unuttuğu bir hırka; gri, kolları uzun. Kedi hırkaya gömülmüş, yalnızca kuyruğu görünüyor.'],
      [N, 'Final sunumuna yedi gün. Tapu mülakatına yedi gün. Saat on ve saat on bir. Ve bir abinin masasında, Milano’ya gönderilmemiş bir sergi kataloğu.']],
      son: true,
      gelecek: 'Gelecek bölüm: Abi. Bir kanarya öttü, bir kupa parlıyor ve sen bir abinin gözlerinin içine bakacaksın. Ama Tolga’nın da bir hikâyesi var; ve o hikâye, sandığından çok daha eskiye gidiyor.' }
  }
};
