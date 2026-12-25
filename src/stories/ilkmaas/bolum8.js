import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 8: "Kanarya Susunca"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g8soguk (örtünün altında iki göz, aralık kapı); görev i8_kafes, yan i8_yan.
//   g8sohbet (sohbet): izindeki Kaan annesinin iki tavasından yazıyor -> g8_kaan_yakin / g8_kaan_uzak (k3'te anılır). k3 süreli karar (varsayılan kaan_bekle).
//   k5 bölündü (k5c: Selma'nın konuşması). g8masa: Selma Hanım ile Nurten Abla turşu kavanozunun ilk kışı (uzun karşılıklı konuşma).
//   g8ara (ara): Brif çantadan kaçıyor, gazinoda üç iz -> g8_brif_bulundu / g8_brif_kayip (k7'de anılır)
//   k7b bölündü (k7c: pazartesi sabahı). g8sira (sıra): annenin nişan şalını terzi usulü katla -> g8_sal_duzgun / g8_sal_kirisik (k7c'de anılır)
//   Geri çağrı: g4_kaan_inan (k3). k7c'deki Defne telefonu anlatıcıya alındı. Gizeme yeni ipucu eklenmedi.
export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Mezarlık açıldı. Sekiz yılın kâğıtları halıya döküldü.'],
    ['Tolga’nın eski cümlesi Mezarlık’tan çıktı: “Her yudum bir mola.”', 'mezar_tolga'],
    ['Kaan iki hafta izinde. Dosya artık Tolga’da.'],
    ['Defne’nin babasının eczanesinde bir tuzak doğdu: kanarya.'],
    ['Annen kırk bir yıl önce bir mektubu postaya vermemiş.']],
  gorevler: [
    { id: 'i8_kafes', ad: 'Kafes kuruldu', alt: 'Kanarya hazır. Şimdi kimse bir şey kaçırmasın. Kedi bile.',
      adimlar: [{ id: 'nurten', ad: 'Nurten Abla’ya bir cevap ver' }, { id: 'kaan', ad: 'İzindeki Kaan’a cevap ver' }, { id: 'brif', ad: 'Gazinoda Brif’i bul' }, { id: 'dans', ad: 'Biriyle dans et' }], gerek: 3,
      odul: { set: 'i8_kafes', not: 'Bu hafta hiçbir şey kaçmadı. Kedi bile.' } },
    { id: 'i8_yan', ad: 'Annenin şalı', yan: true, alt: 'Babanın çizimi bitti, annenin şalı kutusundan çıktı.',
      adimlar: [{ id: 'baba', ad: 'Babanın çizimi için bir karar ver' }, { id: 'sal', ad: 'Şalı terzi usulü katla' }],
      odul: { not: 'Annen sabah kutuyu açıp baktı. Bir şey demedi. Bu, övgü.' } }],
  nodes: {
    g8soguk: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Kırmızı kadife bir perde, kristal avizeler. Bir masa örtüsünün altında iki sarı göz.'],
      [N, 'Koridorun sonunda bir kapı aralık. Taraçada biri alçak sesle telefonda konuşuyor.'],
      [N, 'Kim olduğunu görmek için üç adım yeter. Ya da hiç.']],
      next: 'k0' },

    k0: { set: 'ofis', bolum: 'Bölüm 8 · Kanarya Susunca', on: ['defne', 'tolga', 'nurten'], lines: [
      [N, 'Plan basit: finalin kapanış sayfasından farklı sürümler yapıp her şüpheliye başkasını vereceksiniz. Parlak hangisini kullanırsa sızdıran belli olacak. Madenci usulü kanarya tuzağı. Ve bu sabah Defne geri dönüyor.'],
      [N, 'Saat sekiz elli. Merdivenden sayan topuk sesleri: seksen dört, seksen beş, seksen altı. Mavi kapı açılıyor.'],
      [N, 'Defne kapıda: at kuyruğu, termos, kalın çanta. Ama cebinden taşan notların rengi değişmiş. Hepsi turuncu. Yeni sezon.'],
      [N, 'Ofis bir an susuyor. Nurten Abla gözlüklerini burnunun ucuna indiriyor; Tolga masasından kalkıp sıcak sesi ve bol kahkahasıyla kollarını açıyor.'],
      ['tolga', 'Defne! Kızım! Hoş geldin! Simit bendendir, bugün sana iki tane! Ben de sana söyleyeyim, o dosya meselesi... boş ver. Herkesin başına gelir. Ben bir şey demiyorum.'],
      [N, 'Tolga Defne’ye sarılıyor. Defne kaskatı, kollarını onun sırtına koymuyor. Tolga gülerek geri çekilip simit uzatıyor. Defne alıyor, teşekkür etmiyor.'],
      [N, 'Defne’nin cebinde bir isim yazılı katlanmış not var. Şimdi o ismin sahibi ona simit uzatıyor. Simidi tutan parmakları bembeyaz.', 'defne_hepsi'],
      [N, 'Nurten Abla kalkıp tek kelime etmeden Defne’nin masasına kurdeleli şekerci kutusunu bırakıyor. Açılmamış. Tolga’nın getirdiği kutu.'],
      ['nurten', 'Senin olsun kızım. Ben şekerci lokumu yemem. Benim lokumum benim.'],
      [N, 'Tolga bunu görüyor ve yüzü bir an kıpırdıyor. Sonra gülüyor. “Nurten Abla hep cömerttir” diyor. Kimse gülmüyor; şaka, alıcı bulamadan iade ediliyor.'],
      [N, 'Defne’yi herkesin önünde savunmuş, kanıtlayacağım demiştin. Defne bunu unutmamış; masasına giderken gözleri seni bulup bir saniye duruyor.', 'defne_kalkan'],
      [N, 'Defne uzaklaştırıldığında susmuştun. Şimdi masasına giderken sana bakmıyor. Ama masasının kenarında, senin tarafında turuncu bir not var.', 'defne_sessiz'],
      [N, 'Kaan’ın masası boş: ne laptopu var ne bardağı. İki hafta. Brif artık Defne’nin değil, onun sandalyesinde uyuyor; nöbet yeri değişmiş.'],
      [N, 'Defne masasına oturup termosunu açıyor ve sana bakıyor. Ofisteki herkes ikinizi izliyor; en çok da Tolga.']],
      ipucu: 'Defne’yi nasıl karşıladığın herkesin önünde olacak. Tolga da izliyor. Bazen en sıcak karşılama, en görünmez olanıdır.',
      choices: [
        { t: 'Kalk, Defne’ye sarıl. Herkesin önünde.', to: 'k0b', set: 'defne_saril', guven: { defne: +1 } },
        { t: 'Masasına turuncu bir not yapıştır: “Kafes hazır.”', to: 'k0b', set: 'defne_not', guven: { defne: +1, kaan: +1 } },
        { t: 'Soğuk dur. Başını salla. Tolga ortaklığınızı bilmesin.', to: 'k0b', set: 'defne_soguk' }] },

    k0b: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Kalkıp Defne’ye sarılıyorsun. Bir an kaskatı, sonra eriyor. Termos enseni soğutuyor. Kulağına fısıldıyor: “Seksen altı. Bu sabah iki kere saydım.”', 'defne_saril'],
      [N, 'Tolga izleyip kupasını kaldırıyor. “Ortaklar!” Bu kelimeyi nereden biliyor? Defne’nin kolları bir an sıkılaşıyor.', 'defne_saril'],
      [N, 'Turuncu notu Defne’nin ekranına yapıştırıyorsun. Okuyor, söküp avucunda tutuyor. Gülüyor, gözleri ıslak.', 'defne_not'],
      [N, 'Uzaktan başını sallıyorsun, Defne de sallıyor. Kimse bir şey anlamıyor. Defne’nin dudağının kenarı kalkıyor: anladı.', 'defne_soguk'],
      [N, 'Tolga ortaya geçip Selma Hanım’ı taklit ediyor, ayaklarıyla terlik sesi bile çıkarıyor. Nurten Abla istemeden gülüyor.'],
      [N, 'Ofisin havası iki haftadır ilk defa hafifliyor. Biri radyoyu açıyor, biri pencereyi. Tolga bir şarkıya bile bile yanlış sözlerle eşlik ediyor, Nurten Abla “Tövbe” diyor.'],
      ['tolga', 'Arkadaşlar! Final sunumuna on bir gün. Kaan izinde, dosya bende. Bu hafta her şey benden geçecek. Son sürümü perşembe kilitleyeceğiz. Bir de cumartesi gecesi, unutmayın: Kavanoz yirmi beş yaşında. Gazino! Selma ısmarlıyor!'],
      [N, 'Herkes alkışlıyor, Tolga eğilip selam veriyor. Sonra sana dönüp göz kırpıyor. “Çırak” diyor. “Sen bende kal. Son sürümü sen ve ben hazırlayacağız.”'],
      [N, 'Defne masasından sana bakıyor; gözlerinde dört harf var: A, B, C, D.']],
      next: 'k1' },

    k1: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Salı gecesi, ofis boş. Demlik’in panosunun arkasında, örtünün altında sizin pano bekliyor. Defne örtüyü kaldırıyor. Bir şey eksik.'],
      [N, 'Kırmızı ip; hâlâ boşta ya da hâlâ bağlı. Defne önce ipe, sonra sana bakıyor.'],
      ['defne', 'Babamın eczanesinde bir şey öğrendim. Reçete yıldızları bir işe yarıyor, çünkü kalfalar bilmiyor. Bilirlerse yıldız işe yaramaz. Bu tuzak da öyle. Kimse bilmemeli. Kaan bile.'],
      [N, 'Eczanede Defne dört harf yazmıştı: A, B, C, D; dört kanarya. Şimdi o reçete kâğıdı panonun ortasında.', 'kanarya_dort'],
      [N, 'Eczanede Defne iki harf yazmıştı: A ve C, Kaan ve Tolga; iki kanarya. Şimdi o kâğıt panonun ortasında, arasında iki boş satırla.', 'kanarya_iki'],
      [N, 'Eczanede beklemeye karar vermiştiniz. Ama Kaan izinde, dosya Tolga’da. Beklemek hâlâ seçenek mi? Defne reçete kâğıdını boş haliyle panoya iğneliyor.', 'kanarya_bekle'],
      [N, 'Defne termosundan iki kapak çay döküyor. Bu gece içinde ne tarçın var ne nane ne karanfil; sade, koyu, acı. “Bu gece süssüz” diyor. “İşimiz süssüz.”'],
      [N, 'Defne laptopu açıyor: final sunumu, otuz sekiz sayfa. Kadıköy’ün yüzleri, kum saati, bardaklar. Son sayfadaki kapanış karesi hâlâ boş.'],
      ['defne', 'Kapanış karesi. Her sürümde farklı bir kapanış. Feride Hanım’ın en son göreceği şey; Parlak da en çok onu çalmak ister. Bak, dört taslak yaptım.'],
      [N, 'Defne dört kare gösteriyor. A: kum saati, “Bekle. Gör.” B: Kemal Amca’nın tavlası, “Ömür beklemekle geçer.” C: ters telefonun ekranı aydınlanıyor, “Beşinci dakika senin.” D: bardağın yanında tilki, “Demini bekle, dostunu bekle.”'],
      ['defne', 'A Kaan’a. B Nurten Abla’ya; baskı kontrolü için ona gider zaten. C Tolga’ya. D Arda’ya; storyboard için. Gerçek kapanış ikimizde kalır. Ya da yalnızca A ve C. Ya da hiçbiri.'],
      [N, 'Tolga’nın teklifiyle ilgileniyormuş gibi yapmıştın: “Bana sadece hangi sürümün son olduğunu söylersin.” C için mükemmel bir kapı.', 'tolga_oyun'],
      [N, 'Tolga’nın teklifini reddetmiştin ve Tolga artık sana daha dikkatli bakıyor. Dikkatli bir göze tuzak kurmak daha zordur.', 'tolga_red'],
      [N, 'Arda’yı Selma Hanım’a önermiştin ve Selma Hanım kabul etti; Arda bu hafta serbest çizer olarak Kavanoz’da. D sürümü onun masasına gidecek.', 'arda_is'],
      [N, 'Camdan köprüde son oltacılar görünüyor. Onlar da bekliyor. Bu şehirde herkes bir şey bekliyor: balık, vapur, kanarya.'],
      [N, 'Kırmızı ip, dört kâğıt, bir kapanış karesi; ve saat gece yarısına yaklaşıyor.']],
      ipucu: 'Bir tuzak ne kadar genişse o kadar kesin, ama o kadar acımasız. Hiç kurmamak birini korur; belki de yanlış kişiyi.',
      choices: [
        { t: '“Dört sürüm. Herkese. Kanarya hangisiyse.”', to: 'k1b', set: 'tuzak_dort', guven: { defne: +1, kaan: -1 } },
        { t: '“İki sürüm. Kaan ve Tolga. Nurten Abla’yla Arda’yı bunun dışında tutalım.”', to: 'k1b', set: 'tuzak_iki', guven: { kaan: -1, arda: +1 } },
        { t: '“Hiçbiri. Kimseyi kafese koymayalım. Başka bir yol buluruz.”', to: 'k1b', set: 'tuzak_yok', guven: { kaan: +1, defne: -1 } }] },

    k1b: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Defne dört dosya kaydediyor: dört ad, dört kapanış, içine gizli birer harf. Sonra gerçek dosyayı bir USB belleğe kopyalayıp sana veriyor.', 'tuzak_dort'],
      ['defne', 'Bu sende. Gerçeği. Kimseye verme. Annenin kabı gibi: hepsini sakla.', 'tuzak_dort'],
      [N, 'Defne iki dosya kaydediyor, A ve C, gerçek dosyayı USB’ye kopyalayıp sana uzatıyor. “İki kanarya. Biri susacak. İkisi de öterse yanılmışız.”', 'tuzak_iki'],
      [N, 'Defne laptopu kapatıp bir süre susuyor. Reçeteyi panodan söküp termosuna yapıştırıyor. “Peki. Ama bir şey olursa bu kâğıt burada.”', 'tuzak_yok'],
      ['defne', 'Biliyor musun, belki haklısın. Babam da öyle der: bazen ilacı vermemek de bir tedavidir. Ama bazen hastalık bekler.', 'tuzak_yok'],
      [N, 'Panoyu örtüp ışıkları kapatıyorsunuz ve merdivenden yan yana iniyorsunuz; Defne fısıltıyla sayıyor. Seksen altı. Hanın kapısında duruyor.'],
      ['defne', 'Yarın Tolga sana soracak. Hangisi son, diye. Ne diyeceğini önceden düşün. Yüzün her şeyi söyler senin. Bunu ilk günden biliyorum.']],
      next: 'k2' },

    k2: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Çarşamba öğleden sonra, ofis yarı boş. Nurten Abla bankada, Defne telefonda. Tolga seni masasına çağırıyor, kupası yanında.'],
      [N, 'Tolga’nın ekranında final sunumunun klasörü açık; şifreli. Kaan şifreyi pazartesi, Selma Hanım’ın odasında, onun önünde, dişlerini sıkarak vermiş.'],
      [N, 'Tolga’nın ekranının kenarında bir fotoğraf: kıvırcık saçlı, elinde eskiz defteri bir kız. Elif. Köşesinde Milano sergisinin tarihi: gelecek cuma.'],
      ['tolga', 'Çırak. Klasörde birkaç sürüm var. Defne kaydetmiş. Kızım düzenlidir ama çok düzenli olunca insan kayboluyor. Hangisi son? Perşembe kilitleyeceğim, Selma’ya göstereceğim. Hangisi?'],
      [N, 'Ekranda dosya adları: aynı başlık, farklı saatler. En yenisi dün gece 23.52. Defne onun özelliklerine bir harf yazmıştı: C.', '!tuzak_yok'],
      [N, 'Ekranda tek bir dosya var: gerçek sürüm. Defne başka hiçbir şey kaydetmedi; Tolga’nın açtığı dosya, finalde Feride Hanım’ın göreceği dosya olacak.', 'tuzak_yok'],
      [N, 'Tolga’nın masasında açık duran kahverengi defter. Bir sayfada senin ilk haftaki iki kelimen, Tolga’nın yazısıyla: “Demini bekle.”'],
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
      [N, 'Tolga’nın gözleri kapanış karesinde kalıyor: ters telefon, aydınlanan ekran, “Beşinci dakika senin.” Dudakları kıpırdıyor. Ezberliyor gibi.', 'c_son'],
      [N, 'Tolga dosyayı kapatıp kupasından bir yudum alıyor, göz kırpıyor. Midende bir şey dönüyor: yalanın sıcaklığı, tuzağın soğukluğu.', 'c_son'],
      [N, 'Tolga başını sallıyor. “Defne” diyor. “Peki. Sorarım.” Ama kalkmıyor; ekrana bakıp fareyi en yeni dosyanın üstünde tutuyor ve sana bakmadan tıklıyor.', 'c_bilmem'],
      [N, 'Tolga dosyayı açıp kapanış karesine bakıyor ve duyamayacağın bir şey mırıldanıyor. Sonra dosyayı kapatıyor. “Sorarım Defne’ye” diyor yine. Sormuyor.', 'c_bilmem'],
      [N, 'Tolga donuyor, sonra kahkaha. “Güvenmez miyim çırak? İlk günden beri.” Ama gözü bir saniye ekrana kayıyor. Bir saniye fazla.', 'c_guven'],
      ['tolga', 'Asıl sen bana güveniyor musun? Kaan’dan sonra? Nurten’in dedikodularından sonra? O masamı karıştıran çocuktan sonra?', 'c_guven'],
      [N, 'Tolga tıklıyor ve en yeni dosya açılıyor. Kapanış karesine kadar hızla çevirip “Tamam” diyor. “Bu. Belli zaten.”', 'c_guven'],
      [N, 'Tolga kupasını kaldırıyor; çayı soğumuş, yine de içiyor. Ekranı kilitleyip kalkıyor ve her zamanki gibi kupasını yanında götürerek mutfağa gidiyor.'],
      [N, 'Defne telefondan başını kaldırıp sana bakıyor ve başıyla soruyor: tamam mı? Başını sallıyorsun; ya da sallamıyorsun da yüzün senin yerine sallıyor.']],
      next: 'k2c' },

    k2c: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Perşembe sabahı. Selma Hanım’ın kuralı net: final sunumu basılmayacak. Feride Hanım’a tek bir kopya, onu da sunum sabahı Nurten Abla kendi şifresiyle basacak. Bugün sadece deneme baskısı var.'],
      [N, 'Nurten Abla yazıcının başında, Brif kucağında mırlıyor. Gözlük burnunun ucunda, bir sayfayı ışığa tutuyor.'],
      ['nurten', 'Gel bakayım buraya. Bu kâğıtta bir tuhaflık var. Son sayfa. Tavla. Kemal Amca mı bu? “Ömür beklemekle geçer.” Güzel. Ama Defne dün bana başka bir şey göstermişti. Bir kum saati. Hangisi doğru? Ben yirmi altı yıldır bu ofiste iki farklı son sayfa görmedim.', 'tuzak_dort'],
      ['nurten', 'Gel bakayım buraya. Bu deneme baskısı. Son sayfada bir telefon, bir bardak. Güzel. Ama Defne dün bana başka bir şey göstermişti, ekrandan. Bir kum saati. Hangisi doğru? Ben yirmi altı yıldır bu ofiste iki farklı son sayfa görmedim.', 'tuzak_iki'],
      ['nurten', 'Gel bakayım buraya. Deneme baskısı. Son sayfa güzel. Defne’nin işi, belli; her şey yerli yerinde. Ben bir şey demiyorum. Ama bu sefer kâğıdı ben basıyorum, misafir girişinden değil. Kendi adımla.', 'tuzak_yok'],
      [N, 'Nurten Abla bilmiş bilmiş bakıyor. Bir kuruşluk farkı kaçırmayan göz iki ayrı son sayfayı mı kaçıracak?', '!tuzak_yok'],
      [N, 'Sayfayı tepsiye koyup Brif’i yazıcının üstüne bırakıyor. Kedi sıcak kâğıtlara kıvrılıyor.'],
      [N, 'Maaş gününde dosyayı Nurten Abla’yla satır satır birlikte kapatmıştın. O gün dile getirilmemiş bir ortaklık başlamıştı.', 'puantaj_yardim'],
      [N, 'İlk gün Nurten Abla’nın bütün dedikodularını dinlemiştin ve o günden bu yana sana her şeyi bir lokumla birlikte uzattı.', 'nurten_dinle'],
      ['nurten', 'Ben bir şey demiyorum. Ama bir şey soruyorum. Bana bir şey söyleyecek misin, yoksa ben bilmiyormuş gibi mi yapayım? İkisini de iyi yaparım.']],
      ipucu: 'Nurten Abla bir şey fark etti. Ona söylemek bir ortak kazandırır, ama bir ağız da. Söylememek bir sırrı korur, belki bir dostu kırar.',
      choices: [
        { t: '“Bu bir tuzak Abla. Kanarya. Kimseye söyleme.”', to: 'k2d', set: 'nurten_ortak', guven: { defne: -1 }, adim: 'i8_kafes.nurten' },
        { t: '“Defne titizdir Abla. Birkaç taslak var, o kadar.”', to: 'k2d', set: 'nurten_bilmesin', adim: 'i8_kafes.nurten' },
        { t: '“Sen bilmiyormuş gibi yap Abla. Ama izle. Bir şey görürsen bana söyle.”', to: 'k2d', set: 'nurten_izle', guven: { kaan: +1 }, adim: 'i8_kafes.nurten' }] },

    k2d: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla’nın gözleri büyüyor, sonra küçülüyor. Bir lokumu uzun uzun çiğniyor. “Kanarya. Babam Zonguldak’ta madenciydi. Kanarya bilirim.” Gözlükleri buğulanıyor.', 'nurten_ortak'],
      ['nurten', 'Kimseye söylemem. Yirmi altı yıldır herkesin maaşını bilirim, kimseye söylemedim. Bunu da söylemem. Ama şunu bil: bu bir lokum değil. Bu ağır.', 'nurten_ortak'],
      [N, 'Nurten Abla başını sallıyor. “Titizdir. Doğru.” Gözü bir saniye fazla sende kalıyor. Anlamadıysa bile hissetti.', 'nurten_bilmesin'],
      [N, 'Nurten Abla bilmiş bilmiş gülümsüyor. “Bilmiyormuş gibi yapmak benim mesleğim. Yirmi altı yıl. Ama görürüm.” Gözlüğünü silip Tolga’nın masasına bakıyor.', 'nurten_izle'],
      [N, 'Nurten Abla deneme baskısını çekmecesine kilitliyor, anahtarı bu sefer boynundaki ince zincire takıyor. Güvenlik seviyesi: Nurten.']],
      next: 'g8sohbet' },

    // Mini oyun (sohbet): izindeki Kaan annesinin iki tavasından yazıyor.
    g8sohbet: { set: 'ev', mood: 'gece', lines: [
      [N, 'Çarşamba gecesi. Telefonun titriyor. Kaan. İzindeki biri gece onda yazmaz. Kaan yazıyor.']],
      ipucu: 'Kaan izinde ama aklı ofiste. Tuzağı ele verme, ama onu da yalnız bırakma.',
      oyun: { tur: 'sohbet', kim: 'kaan', soru: 'Kaan yazıyor. Cevap ver.', akis: [
        ['kaan', 'annemdeyim. iki tava yaptı. soğanlı, soğansız'],
        ['kaan', 'hangisi. sen seç. ben üç yıldır seçemiyorum'],
        { secenek: [
          { t: 'Soğansız. Babanınki o ya.', y: 1, cevap: [['kaan', 'nereden biliyorsun. babam güldü. ikinci kere']] },
          { t: 'İkisinden de ye.', y: 0, cevap: [['kaan', 'diplomatik. annem seni sevdi']] },
          { t: 'Fark etmez.', y: -1, cevap: [['kaan', 'eder. bu evde eder']] }] },
        ['kaan', 'ofis nasıl. sorma diyeceksin biliyorum'],
        { secenek: [
          { t: 'Sorma. Menemenini ye. Ofis bekler.', y: 1, cevap: [['kaan', 'tamam patron']] },
          { t: 'Her şey yolunda.', y: 0, cevap: [['kaan', 'her şey yolunda diyen biri bir şey saklar. neyse']] },
          { t: 'Sen izindesin Kaan.', y: -1, cevap: [['kaan', 'biliyorum. hatırlatma']] }] },
        ['kaan', 'perşembe akşamı hanın önündeyim. ofise girmem. sokak serbest']],
      sonucMetni: { iyi: 'Kaan bir fotoğraf gönderiyor: iki tava, bir babanın yarım gülümsemesi.', orta: 'Kaan “iyi geceler” yazıyor. Noktalı.', kotu: 'Kaan çevrimdışı oluyor. Menemen soğuyor herhalde.' } },
      choices: [
        { t: 'Kaan’ı izninde yalnız bırakmadın.', to: 'g8sohbet_iyi', sonuc: 'iyi', set: 'g8_kaan_yakin', adim: 'i8_kafes.kaan' },
        { t: 'Kaan’la yazışma kısa kaldı.', to: 'g8sohbet_kotu', set: 'g8_kaan_uzak' }] },

    g8sohbet_iyi: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonu yastığın yanına koyuyorsun. Ekranda iki tava duruyor, biri yarı yarıya boşalmış.'],
      [N, 'Soğansız olan. Kaan üç yıl sonra bir şeyi seçmiş. Ya da sen seçmişsin.']],
      next: 'k3' },

    g8sohbet_kotu: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonu ters çeviriyorsun. Tuzağı korudun. Başka bir şeyi korumadın belki.'],
      [N, 'Ekran bir kere daha yanıyor, sonra sönüyor. Yeni mesaj yok.']],
      next: 'k3' },

    k3: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Perşembe akşamı. Hanın önünde, simitçinin boş tablasının yanında biri bekliyor. Siyah ceket yok, gri kapüşonlu var. Kaan.'],
      [N, 'İzindeki biri işyerinin kapısında beklemez. Kaan bekliyor, elleri cebinde. Seni görünce yarım bir selam veriyor.'],
      [N, 'Elinde bir saklama kabı: annesinin menemeni, soğansız. “Sen seçtin” diyor, kabı uzatırken.', 'g8_kaan_yakin'],
      [N, 'Dün geceki mesajlarına kısa cevap vermiştin. Kaan bunu sormuyor. Sormaması, sormasından ağır.', 'g8_kaan_uzak'],
      [N, 'Bir gece ona “inanıyorum” yazmıştın. Kaan o mesajı hâlâ silmedi; telefonu cebinde, mesaj içinde.', 'g4_kaan_inan'],
      ['kaan', 'Ofise giremem. Selma yasakladı. Ama sokak serbest. Sokak kimsenin masası değil.'],
      [N, 'Karaköy’ün akşamında yürüyorsunuz: balıkçılar, meyhaneler, rıhtım. Kaan’ın adımları yavaş; on gündür ilk kez acele etmiyor gibi.'],
      [N, 'Mezarlık gecesi ona sarılmıştın ve on gündür görüşmediniz. Kaan’ın seni arayan gözlerinde bir soru var; cevabını bildiği bir soru.', 'gece_saril'],
      [N, 'Mezarlık gecesi elini tutmuştun; “Bu iş bitince” demişti. Bu iş bitmedi. Ama Kaan elini cebinden çıkarıp yanında sallıyor, bir karış ötede.', 'gece_el'],
      [N, 'Mezarlık gecesi “önce bu iş bitsin” demiştin ve Kaan bunu hatırlıyor; aradaki mesafeyi saygıyla bir adım fazla tutuyor.', 'gece_ayril'],
      ['kaan', 'İzin iyi bir şey. İlk kez on yılda. Annemin menemenine iki kez gittim. Babam bir kez güldü. Bir kez. Saydım. Bir de... Defne bana bir dosya yolladı dün. “Son sürüm. Kontrol et.” Kapanış karesinde bir kum saati. “Bekle. Gör.”', '!tuzak_yok'],
      ['kaan', 'İzin iyi bir şey. İlk kez on yılda. Annemin menemenine iki kez gittim. Babam bir kez güldü. Bir kez. Saydım. Selma bana dosyayı göstermiyor. İyi. Görmezsem dokunamam.', 'tuzak_yok'],
      [N, 'Kaan’ın sesi izinde değişmiş: daha yavaş, daha alçak, ofisteki keskinliği törpülenmiş. Bir martıya, sana, yine martıya bakıyor.'],
      [N, 'Kaan rıhtımın kenarında durup sana dönüyor. Gözlerinde bir şey parlıyor; şüphe değil, zekâ.', '!tuzak_yok'],
      ['kaan', 'Kum saati güzel. Ama Defne bana neden kontrol için dosya yollar? İzindeyim. Kimseye bir şey kontrol edemem. Bir şey var. Bana bir şey söyleyecek misin?', '!tuzak_yok'],
      [N, 'Yüzünde sakal gölgesi. Daha genç, daha yorgun, daha gerçek. Elleri artık ceplerinde değil.'],
      [N, 'Rıhtıma bir vapur yanaşıyor ve ışıkları suyu tutuşturuyor. Kaan cevabını bekliyor; martılar ışıkların içinde sapsarı.']],
      sure: 10,
      ipucu: 'Kaan zeki. Bir tuzağı sezdiğinde, ona içinde olduğunu söylemek ya güveni büyütür ya tuzağı bozar. Söylememek ise başka bir şeyi bozabilir.',
      choices: [
        { t: '“Bu bir kanarya, Kaan. Sana da bir sürüm verdik. Herkese.”', to: 'k3b', set: 'kaan_tuzak_soyle', if: '!tuzak_yok', guven: { kaan: +1, defne: -1 } },
        { t: '“Bir şey yok. Defne titizdir, herkese yolluyor.”', to: 'k3b', set: 'kaan_tuzak_sakla', if: '!tuzak_yok', guven: { defne: +1 } },
        { t: 'Bir şey söyleme. Yanına geç, rıhtımın kenarına otur.', to: 'k3b', set: 'kaan_bekle', guven: { kaan: +1 }, varsayilan: true }] },

    k3b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan bir an bakıyor, sonra bütün yüzüyle gülüyor. “Kanarya. Beni de kafese koydunuz. İyi. Ben de olsam koyardım.” Sonra ciddileşiyor. “Kendini de koydun mu?”', 'kaan_tuzak_soyle'],
      ['kaan', 'Bunu bana söylediğin için teşekkür ederim. Kanaryam artık ötemez. Ama ben ötmeyecektim zaten. Bunu bilmen lazımdı, bunu da biliyorum.', 'kaan_tuzak_soyle'],
      [N, 'Kaan başını sallıyor. “Defne titizdir.” Bir şey anladı ama sormuyor. “Peki. Kontrol ettim. Kum saati güzel.”', 'kaan_tuzak_sakla'],
      [N, 'Gözü bir an sende fazla kalıyor. Tuzağın içinde olduğunu sezip sana söyletmemek. Kaan’ın en sessiz hediyesi.', 'kaan_tuzak_sakla'],
      [N, 'Rıhtımın kenarına oturuyorsun, ayakların suyun üstünde. Kaan da oturuyor. Omuzlar değiyor. Kimse konuşmuyor.', 'kaan_bekle'],
      [N, 'Vapur kalkıyor, dalga ayakkabılarını ıslatıyor. Kaan gülüyor. “Bu da mezarlığa girmez. Bu çekmecenin dışında kalır.”', 'kaan_bekle'],
      [N, 'Kaan kalkıp kapüşonlusunu düzeltiyor. “Cumartesi gazino. Selma beni de çağırdı. Yirmi beşinci yıl izin tanımaz dedi. Geleceğim.”'],
      [N, 'Rüzgâr yakanı kaldırıyor, Kaan düzeltmek için elini uzatıyor. Bir saniye. Sonra hiçbir şey yapmamış gibi elini cebine sokuyor.'],
      [N, 'Kaan Galata yokuşunda lambanın altında duruyor. Bu sefer dönüp el sallıyor. Gelişme kaydedildi.']],
      next: 'k4' },

    k4: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Cuma akşamı Kurtuluş’taki evde bir şey değişmiş: mutfak masasında, ekmek sepetinin yanında babanın deri defteri açık duruyor. Artık kimse saklamıyor.'],
      [N, 'Annen ocağın başında, baban masada kalemle. Defterde yarım bir çizim: topuzlu bir kadın, elinde sarı notlu bir saklama kabı.'],
      [N, 'Mutfağın penceresi açık. Annen pencereyi hiç açık tutmaz, sinek girer, toz girer. Ama bu akşam açık, dışarıdan ıhlamur kokusu giriyor.'],
      [N, 'Annen çizime bakıyor. “Burnumu büyük yapmışsın.” “Gerçekçi” diyor baban. Annen kepçeyle omzuna vuruyor, ikisi de gülüyor. Kırk bir yılın ilk sanat eleştirisi.'],
      [N, 'O gece babanı annene doğru itmiştin. O geceden beri ev başka. Annen babanın çizimlerine artık bakıyor.', 'mektup_affet'],
      [N, 'O gece annene “benim kapımı da kapatıyorsun” demiştin, iki gün konuşmadı. Bu akşam tabağına bir kepçe fazla koyuyor.', 'mektup_kiz'],
      [N, 'Zarfın gecesinde üç bardak çay doldurmuştun. O geceden beri her akşam masada, kimse söylemeden, üç bardak çay oluyor.', 'mektup_sus'],
      [N, 'Masanın köşesinde tapunun mülakat daveti: final günü, saat on. Annen kaldırmamış, üstüne de bir şey koymamış.'],
      [N, 'Mülakata gideceğini söylemiştin. Annen o geceden beri zarfı her gün bir kez okuyup yerine koyuyor.', 'mulakat_evet'],
      [N, 'Mülakata gitmeyeceğini söylemiştin. Annen zarfa dokunmuyor; ama zarf hâlâ masada, atılmamış.', 'mulakat_hayir'],
      [N, 'Henüz kimseye bir şey söylemedin; zarf çantanda, KPSS kitabının yanında. Annen soruyor mu? Sormuyor; bekliyor.', 'mulakat_belki'],
      ['baba', 'Bak. Bitti. Senin için. Kırk bir yıl sonra ilk kez bir şey bitirdim.'],
      [N, 'Baban defterden bir sayfa koparıp uzatıyor: annen, ocak, saklama kabı. Kabın notunda minicik: “Biri kimseye.” Köşede “R.”'],
      ['anne', 'Bir dergi varmış. Hâlâ çıkıyormuş. Aynı dergi. Kırk bir yıl. Babana dedim, gönder bir tane. Ne kaybeder? Gülüyor bana. Sen söyle.']],
      ipucu: 'Babanın çizimi bir kapı. Kırk bir yıl önce kapanmıştı. Şimdi kimin açacağı, nasıl açılacağı bu masada konuşuluyor.',
      choices: [
        { t: '“Gönder baba. Ben postaya veririm. Bu sefer gerçekten.”', to: 'k4b', set: 'baba_gonder', guven: { anne: +1 }, adim: 'i8_yan.baba' },
        { t: '“Gönderme baba. Bu çizimler bizim. Bu evin.”', to: 'k4b', set: 'baba_ev', adim: 'i8_yan.baba' },
        { t: '“Bir tane de ben çizeyim. Birlikte gönderelim.”', to: 'k4b', set: 'baba_birlikte', guven: { anne: +1, arda: +1 }, adim: 'i8_yan.baba' }] },

    k4b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Baban annene bakıyor, annen başını sallıyor. Baban üç sayfa koparıp zarfa koyuyor, derginin adresini kırk bir yıl önceki el yazısıyla yazıp sana uzatıyor.', 'baba_gonder'],
      [N, 'Zarf hafif. Pazartesi postaneye gidecek. Annen ocaktan sesleniyor: “Pulunu ben alırım. Kırlangıçlı olsun.”', 'baba_gonder'],
      [N, 'Baban defteri kapatıyor. “Haklısın. Bizim.” Annen kepçeyi bir kere fazla karıştırıp babanın omzuna dokunuyor. “Ama ben görmek istiyorum. Her akşam.”', 'baba_ev'],
      [N, 'Baban sana dördüncü kalemi uzatıyor. Defterin boş sayfasına yine gagası büyük bir martı çiziyorsun. Baban yanına bir tane daha çiziyor, annen altına yazıyor: “Recep ve çocuğu.”', 'baba_birlikte'],
      [N, 'Annen yazdığına bakıp gülüyor. “Ben de bir şey kattım. Zarfa ben koyarım.” Babanın elini bırakmadan sayfayı zarfa koyuyor.', 'baba_birlikte'],
      [N, 'Yemekte annen ilk defa iş dışı bir şey soruyor: “Yarın gazino mu?” Başını sallıyorsun. Annen kalkıp yatak odasından bir kutuyla dönüyor.'],
      ['anne', 'Bunu giy. Benim nişan gecemden. Kırk bir yıl. Hâlâ duruyor. Rengi biraz soldu ama gazino ışığında kimse fark etmez. Ben bir şey demiyorum. Ama giy.'],
      [N, 'Kutunun kapağında soluk bir etiket: Kurtuluş’ta bir terzi dükkânı. Annenin babasının dükkânı.'],
      [N, 'İçinde lacivert, ince, kenarları elle işlenmiş bir şal. Nişan gecesinin şalı. Omzuna atıyorsun, annen düzeltiyor. Bir kere, sonra bir daha.']],
      next: 'k5' },

    k5: { set: 'gazino', mood: 'disko', on: ['selma', 'nurten', 'tolga', 'kaan', 'defne'], lines: [
      [N, 'Cumartesi gecesi, Karaköy’de eski bir gazino: kırmızı kadife perde, kristal avize, dans pisti. Her masada içinde mum yanan bir kavanoz.'],
      [N, 'Kavanoz yirmi beş yaşında. Selma Hanım bu gece terlik değil, lacivert kadife ayakkabı giymiş. Ama burnu yine yuvarlak. Prensipler değişmez.'],
      [N, 'Masalarda mumlu kavanozlar, pistte Nurten Abla. Kavanoz’un yirmi beşinci yılı başlıyor.'],
      [N, 'Gazinonun kapısında afiş: “Kavanoz 25 Yaşında.” Altında Arda’nın çizimi: içinde küçük insanlar olan bir kavanoz. Terlikli Selma, lokumlu Nurten, simitli Tolga, kalemli Kaan, notlu Defne ve köşede bir tilkinin yanında sen.'],
      [N, 'Sahnede Selma Hanım’ın eski arkadaşı bir şarkıcı, sesi hâlâ güçlü. Nurten Abla en önde, kırmızı elbiseyle her şarkıya eşlik ediyor. Bazen şarkıcıdan önce.'],
      [N, 'Şal omzunda parlıyor. Defne gözlerini açıyor. “Bu ne?” “Annemin nişanından.” Defne parmak uçlarıyla dokunuyor.'],
      [N, 'Tolga bütün gece elinde rakı kadehiyle masa masa dolaşıp herkese sarılıyor, anı anlatıyor. Bu gece ofisin abisi. Belki son kez.'],
      [N, 'Kaan kapıda beliriyor: siyah ceket geri gelmiş, altında beyaz gömlek. Selma Hanım gidip kolundan tutup bir masaya götürüyor. Herkes bakıyor.'],
      [N, 'Arda da burada, bu hafta Kavanoz’un çizeri. Köşede dizinde defter, gazinoyu çiziyor. Seni görünce kalemi duruyor.', 'arda_is'],
      [N, 'Arda da burada; Defne “Ortak dostu” deyip çağırmış. Bir köşede, çizim defteri dizinde, seni görünce kalemi duruyor.', '!arda_is'],
      [N, 'Masalarda fava, haydari, kızarmış hellim. Selma Hanım bütün hanı çağırmış: dövmeci kız, avukat, müşavir, kapıcı. Rıhtım Han’ın bütün katları burada. Asansör hariç, o hâlâ bakımda.'],
      [N, 'Kapıcı Brif’i bile getirmiş! Taşıma çantasının parmaklıklarından iki sarı göz parlıyor.']],
      next: 'g8masa' },

    k5c: { set: 'gazino', mood: 'disko', on: ['selma', 'nurten', 'tolga', 'kaan', 'defne'], lines: [
      ['selma', 'Arkadaşlar. Yirmi beş yıl önce bir bodrum katında bir turşu kavanozu vardı. İçine ilk kâğıdı ben attım. Ne yazıyordu biliyor musunuz? “Kimse bunu okumayacak.” Yanıldım. Herkes okudu. Şimdi dans edin. Ben çok yaşlıyım, siz edin.'],
      [N, 'Şarkıcı yavaş bir şarkıya geçiyor, ışıklar kısılıyor. Nurten Abla bir arkadaşını piste çekiyor, Tolga kadehini kaldırıyor: “Bekleyene!”'],
      [N, 'Kaan masasından, Arda köşesinden bakıyor. Defne yanında, ilk defa termossuz. Nurten Abla pistten el sallıyor. Dört davet, bir pist.']],
      ipucu: 'Bir dansın dört dakikası, bir ofisin dört yılı kadar konuşulur. Kiminle dans edersen, herkes görecek; en çok da dans etmediklerin.',
      choices: [
        { t: 'Kaan’ın masasına git. Elini uzat.', to: 'k5b', set: 'dans_kaan', guven: { kaan: +2, arda: -1 }, adim: 'i8_kafes.dans' },
        { t: 'Arda’nın köşesine git. Defterini kapat, elini tut.', to: 'k5b', set: 'dans_arda', guven: { arda: +2, kaan: -1 }, adim: 'i8_kafes.dans' },
        { t: 'Defne’yi piste çek. “Ortaklar dans eder.”', to: 'k5b', set: 'dans_defne', guven: { defne: +1 }, adim: 'i8_kafes.dans' },
        { t: 'Nurten Abla’nın el salladığı yere git.', to: 'k5b', set: 'dans_nurten', guven: { anne: +1 }, adim: 'i8_kafes.dans' }] },

    // Selma Hanım ile Nurten Abla turşu kavanozunun ilk kışı (uzun karşılıklı konuşma).
    g8masa: { set: 'gazino', mood: 'disko', on: ['selma', 'nurten'], lines: [
      [N, 'Selma Hanım ile Nurten Abla aynı masada, aynı haydari tabağına aynı anda uzanıyor.'],
      ['nurten', 'Bu kadın beni bir bodrumda işe aldı. Maaş yerine turşu verdi.'],
      ['selma', 'Kavanoz turşusu. Fikir olarak verdim.'],
      ['nurten', 'Fikir olarak yedim o zaman. Bütün kış.'],
      ['selma', 'Şikâyet etmedin ama.'],
      ['nurten', 'Ben bir şey demem. Ama defterime yazdım.'],
      [N, 'Selma Hanım gülüyor. Gözlüğü başının üstünden kayıp burnuna iniyor.'],
      ['selma', 'O defter hâlâ duruyor mu?'],
      ['nurten', 'Hepsi duruyor. Her birinde aynı cümle: Selma Hanım bugün de terlikle geldi.'],
      ['selma', 'Bu gece terlik yok.'],
      ['nurten', 'Gördüm. Yazacağım.'],
      [N, 'Nurten Abla çantasından küçük bir defter çıkarıp gerçekten yazıyor. Tam o sırada kapıcının taşıma çantasının kapağı açılıyor.']],
      next: 'g8ara' },

    // Mini oyun (ara): Brif çantadan kaçıyor, gazinoda üç iz.
    g8ara: { set: 'gazino', mood: 'disko', lines: [
      [N, 'Gri bir gölge masaların arasında kayboluyor. Kapıcı “Pisi” diye fısıldıyor, Brif duymuyor. Duymak istemiyor.'],
      [N, 'Selma Hanım konuşmasına başlamadan bulunmalı. Brif’in gittiği yerde hep bir iz kalır.']],
      ipucu: 'Kedi önce yemeğe gider, sonra tüyünü bir yere sürer, en son karanlık bir yere saklanır.',
      oyun: { tur: 'ara', soru: 'Brif’in üç izini takip et.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'sandalye', ad: 'Sandalye', t: 'Bir sandalyenin üstünde boş bir hellim tabağı. Az önce doluydu. Suçlu yakında.' },
          { yer: 'ayak', ad: 'Masanın ayağı', t: 'Masanın ayağında gri tüyler. Brif buraya sürtünmüş, imza bırakmış.' },
          { yer: 'ortu', ad: 'Masa örtüsü', t: 'Örtünün altından iki sarı göz. Brif, ağzında bir hellim parçası. Yakalandı.' },
          { yer: 'mum', ad: 'Masadaki mum', bos: true, t: 'Mumlu kavanozda yalnızca alev. Brif ateşten anlar, uzak durmuş.' },
          { yer: 'duvar', ad: 'Kadife duvar', bos: true, t: 'Kadife duvarda yirmi beş yıllık bir fotoğraf. Brif’ten önceki zamanlar.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bir zeytin çekirdeği. Brif zeytin yemez. Nurten Abla yer.' }],
        sonucMetni: { tamam: 'Tabak, tüy, örtü. Brif kucağında, ağzında hellim, hiç pişman değil.', eksik: 'Brif kayıp. Bir yerden hellim kokusu geliyor ama nereden?' } },
      choices: [
        { t: 'Brif bulundu.', to: 'g8ara_iyi', sonuc: 'tamam', set: 'g8_brif_bulundu', adim: 'i8_kafes.brif' },
        { t: 'Brif kayıp.', to: 'g8ara_kotu', set: 'g8_brif_kayip' }] },

    g8ara_iyi: { set: 'gazino', mood: 'disko', on: ['selma'], lines: [
      [N, 'Brif’i kapıcının çantasına geri koyuyorsun. Selma Hanım bunu kürsüden görüp başıyla selam veriyor.'],
      ['selma', 'Ofisin en eski çalışanı bulundu. Konuşmaya başlayabiliriz.']],
      next: 'k5c' },

    g8ara_kotu: { set: 'gazino', mood: 'disko', on: ['selma'], lines: [
      [N, 'Brif yok. Kapıcı masaların altında emekliyor. Selma Hanım mikrofonu alıp kapıcıya bakıyor.'],
      ['selma', 'Brif kendi partisini yapıyor. Biz de kendimizinkini yapalım.']],
      next: 'k5c' },

    k5b: { set: 'gazino', mood: 'disko', on: ['kaan?dans_kaan', 'arda?dans_arda', 'defne?dans_defne', 'nurten?dans_nurten'], lines: [
      [N, 'Kaan elini tutuyor, piste çıkıyorsunuz. Dans etmeyi bilmediği ilk adımda belli. Ama belini sıkı tutuyor, senin adımlarını izliyor. Kulakları kıpkırmızı.', 'dans_kaan'],
      ['kaan', 'Deneme süresine dahil mi bu? Not ver. Kırmızı kalemim yok. Siyah kalemle ver.', 'dans_kaan'],
      [N, 'Selma Hanım gözlüğünü indirmiş, sizi izleyip gülümsüyor. Öğretmen gülümsemesi.', 'dans_kaan'],
      [N, 'Arda’nın defterini kapatıyorsun. Önce şaşırıyor, sonra iki tarafıyla gülüyor. Piste çıkıyorsunuz. Eskişehir’de yurt odasında sana dans öğretmişti, ayakların hatırlıyor.', 'dans_arda'],
      ['arda', 'Otogarda gelmeyen adamla dans ediyorsun. Bunu bilerek mi yapıyorsun? Kaan Bey bize bakıyor. Bakmasın. Dört dakika. Bana dört dakika ver.', 'dans_arda'],
      [N, 'Defne’yi piste çekiyorsun. İkiniz de dans bilmiyorsunuz. Defne fısıltıyla sayıyor: bir, iki, üç. Seksen altıya kadar sayacak gibi. Gülüyorsunuz.', 'dans_defne'],
      ['defne', 'Babam bu fotoğrafı görse ne der? Kızım eczaneyi bıraktı, gazinoda dans ediyor. Bırakayım desin. Bırakayım.', 'dans_defne'],
      [N, 'Nurten Abla iki kolunu açıp seni piste çekiyor. Ve Nurten Abla dans etmeyi biliyor, hem de nasıl. Seni iki kere döndürüyor, bütün gazino alkışlıyor.', 'dans_nurten'],
      ['nurten', 'Yirmi altı yıl! Kimse benimle dans etmedi bu gecelerde! Ben bir şey demiyorum ama sen bu ofisin en akıllısısın!', 'dans_nurten'],
      [N, 'Dört dakika, bir şarkı. Avizeler dönüyor gibi. Masalardan bütün ofis bakıyor.'],
      [N, 'Şarkı bitiyor, alkış kopuyor. Ve çıkış koridorunda Tolga’nın sırtı görünüyor, telefon kulağında. Bir kere arkasına bakıyor, sonra gecenin içine çıkıyor.']],
      next: 'k6' },

    k6: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Gazinonun arka koridoru: kırmızı halı, solgun duvar kâğıdı, bir yangın tüpü. Koridorun sonundaki kapı aralık; ötesinde Haliç’e bakan bir taraça.'],
      [N, 'Kapının aralığından Tolga’nın alçak sesi geliyor; telefonda konuşuyor. Rakı sesini biraz gevşetmiş, kelimeleri birbirine yapışıyor.'],
      [N, 'Defne dansın ardından seni takip etmiş, yanında duruyor; gözleri kapının aralığında, elleri yumruk.'],
      [N, 'Kapıya yaklaşırsan Tolga’yı duyabilirsin. Ama ya seni görürse? Ne diyeceksin? Tuvaleti arıyordum mu?'],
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
      [N, 'Halıda ses çıkarmadan kapının aralığına kadar gidiyorsun. Taraçada Tolga’nın sırtı, Haliç’in ışıkları. Sesi rüzgârla geliyor.', 'tolga_izle'],
      ['tolga', 'Cem. Cem dinle. Son sürüm bende. Pazartesi. Hayır, perşembe kilitlendi. Kapanış karesi değişti. Daha iyi. Evet, yolluyorum. Elif’in okulu... Evet. Biliyorum. Sen hep aynısın. Ben de.', 'tolga_izle'],
      [N, 'Tolga telefonu kapatıp korkuluğa yaslanıyor, başını eğiyor. Omuzları sallanıyor mu? Ağlıyor mu, gülüyor mu? Geri çekiliyorsun.', 'tolga_izle'],
      [N, '“Sen hep aynısın.” Ozan’ın duyduğu cümlenin öbür yarısı; bu sefer Cem’in değil, Tolga’nın ağzından.', 'tolga_izle'],
      [N, 'Defne’nin kolunu tutuyorsun. Bir an direniyor, sonra bırakıyor. Uzaklaşıyorsunuz, Tolga’nın sesi mırıltıya dönüyor.', 'tolga_birak'],
      ['defne', 'Haklısın. Kanarya ötecek. Ya da susacak. Biz kendi kulağımızla değil, Parlak’ın ağzından duyacağız. Bu daha temiz.', 'tolga_birak'],
      [N, 'Defne kapıya süzülürken sen koridorda yangın tüpünün yanında bekliyorsun. Bir garson tuhaf tuhaf bakıyor, öksürüyorsun. Yangın tüpü meraklısı rolün hiç inandırıcı değil. Defne iki dakika sonra bembeyaz dönüyor.', 'defne_izle'],
      ['defne', '“Cem, son sürüm bende” dedi. “Kapanış karesi değişti.” Benim adımı söylemedi bu sefer. Kimsenin adını söylemedi. Kızının adını söyledi. Elif.', 'defne_izle'],
      [N, 'Koridorda duruyorsunuz. Defne’nin eli seninkinde, ne zaman tuttuğunuzu bilmiyorsunuz. Duvarda altmışlardan bir afiş. Yıllar geçiyor, sırlar kalıyor.'],
      [N, 'İçeri dönüyorsunuz. Birkaç dakika sonra Tolga da dönüyor, yüzü yıkanmış, gözleri kırmızı. Kadehini kaldırıyor: “Kavanoz’a!” Sen de kaldırıyorsun. Elin titriyor.']],
      next: 'k7' },

    k7: { set: 'gazino', mood: 'gece', on: ['kaan', 'arda'], lines: [
      [N, 'Gece yarısını geçiyor, gazino boşalıyor. Nurten Abla mikrofonu kapıp son kıtayı kendi uydurduğu sözlerle söylüyor: “Kavanoz’da bir lokum.” Herkes gülüyor.'],
      [N, 'Selma Hanım ayakkabılarını çıkarmış, çıplak ayak oturuyor. Elleri kucağında, olmayan bir Brif’i okşar gibi. Yorgun ve mutlu.'],
      [N, 'Gerçek Brif kapıcının çantasında, hellim kokusuyla uyuyor.', 'g8_brif_bulundu'],
      [N, 'Gerçek Brif hâlâ kayıp. Kapıcı masaların altına eğilip “Pisi pisi” diyor.', 'g8_brif_kayip'],
      [N, 'Avizelerin yarısı sönüyor. Tolga bir masada tek başına, boş sahneye bakıyor. Kimse yanına oturmuyor. Sonra Nurten Abla oturuyor. Konuşmuyorlar.'],
      [N, 'Kapının önünde iki kişi bekliyor: ceketi omzunda Kaan ve defteri koltuğunun altında Arda. Birbirlerine bakmıyorlar, ikisi de sana bakıyor. Romantik komedilerin sevdiği kapı sahnesi.'],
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
      [N, 'Taksinin arka koltuğu, Kaan yanında. Bir şey demiyor, avucu yukarı dönük elini koltuğun ortasına koyuyor. Elini koyuyorsun. Kurtuluş’a kadar bırakmıyor.', 'cikis_kaan'],
      ['kaan', 'Final sunumunda ben yokum. İzindeyim. Ama sen varsın. Sunumu sen yap. Selma’ya ben söyleyeceğim. Tolga’ya değil. Sana.', 'cikis_kaan'],
      [N, 'Gece yarısı Galata Köprüsü, balıkçılar hâlâ orada. Arda elleri cebinde yanında yürüyor. Önce bir şey demiyor. Sonra diyor.', 'cikis_arda'],
      ['arda', 'Bir stüdyo düşünüyorum. Küçük. Köşe Kahve’nin arkasında bir dükkân boşaldı. Kahve ve çizim. Kendi işim. Kimse beni bir klasör yüzünden atamaz. Belki bir ortak lazım. Belki reklamdan anlayan biri.', 'cikis_arda'],
      [N, 'Arda bunu söylerken sana değil, Haliç’e bakıyor. Ama senin aldığın kemirilmemiş kalem parmaklarının arasında dönüp duruyor.', 'cikis_arda'],
      [N, 'İkisine de teşekkür ediyorsun. Kaan taksiye biniyor, Arda köprüye yürüyor. Sen annenin şalıyla Karaköy’de tek başına yürüyorsun.', 'cikis_yalniz'],
      [N, 'Kurtuluş yokuşunda annenin şalı rüzgârda kıpırdıyor. Kırk bir yıl önce bir nişan gecesinde de böyle kıpırdamıştı belki.'],
      [N, 'Eve vardığında saat ikiyi geçiyor ve annenin odasının kapısının altından ışık sızıyor. Bekliyor; kırk bir yıldır bekler.'],
      [N, 'Şal omzundan kayıyor. Kutusu masada, kapağı açık, seni bekliyor.']],
      next: 'g8sira' },

    k7c: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Şalı katlayıp kutusuna koyuyorsun ve kapağı kapatırken annenin odasının ışığı sönüyor. Bekleyiş bitti; sen eve geldin.'],
      [N, 'Sabah annen kutuyu açıp bakacak. Şal kenar kenara, püsküller içte. Annen bir şey demeyecek. Bu, övgü.', 'g8_sal_duzgun'],
      [N, 'Şalın bir köşesi kutudan taşıyor. Sabah annen görecek ve iç çekerek yeniden katlayacak.', 'g8_sal_kirisik'],
      [N, 'Pazar boyunca telefonun hiç susmuyor, ama beklediğin mesaj gelmiyor. Pazartesi sabahı saat sekiz on yedide Defne arıyor; sesi titriyor.'],
      [N, 'Defne: “Ozan yolladı. Parlak’ın Feride Hanım’a cuma sunacağı final sunumunun son karesi. Bu sabah güncellenmiş. Bak.”']],
      route: [['tuzak_yok', 'k9'], ['', 'k8']] },

    // Mini oyun (sıra): annenin nişan şalını terzi usulü katla.
    g8sira: { set: 'ev', mood: 'gece', lines: [
      [N, 'Annen şalı verirken bir kere söylemişti, terzi kızı sesiyle: “Şal tıkıştırılmaz. Usulü var.”'],
      [N, 'Kırk bir yıllık bir şalı yanlış katlamak, kırk bir yıllık bir bekleyişi buruşturmak gibi.']],
      ipucu: 'Önce ikiye, kenar kenara. Püsküller içe. Sonra üçe. İpek kâğıda sar. Kutuya, etiketi yukarı bakacak.',
      oyun: { tur: 'sira', soru: 'Şalı annenin usulüyle katla.', hata: 2,
        kartlar: ['İkiye katla, kenar kenara', 'Püskülleri içe kıvır', 'Üçe katla', 'İpek kâğıda sar', 'Kutuya koy, etiket yukarı'],
        sonucMetni: { dogru: 'Şal kutuya tam oturuyor. Terzi dükkânının etiketi yukarıda, soluk ama okunuyor.', yanlis: 'Püsküller dışarıda kaldı. Annen bunu bir kilometreden görür.' } },
      choices: [
        { t: 'Şal usulüyle katlandı.', to: 'g8sira_iyi', sonuc: 'dogru', set: 'g8_sal_duzgun', adim: 'i8_yan.sal' },
        { t: 'Şal biraz kırışık kaldı.', to: 'g8sira_kotu', set: 'g8_sal_kirisik' }] },

    g8sira_iyi: { set: 'ev', mood: 'gece', lines: [
      [N, 'Kapağı kapatmadan önce şala bir kere daha bakıyorsun. Kırk bir yıl önce biri de böyle bakmıştır.'],
      [N, 'Kutunun kenarında annenin el yazısıyla küçük bir not: “Kızıma, ya da oğluma. Hangisi gelirse.”']],
      next: 'k7c' },

    g8sira_kotu: { set: 'ev', mood: 'gece', lines: [
      [N, 'Şalı bir daha açıp katlıyorsun. Olmuyor. Püsküller inatçı, kırk bir yıllık inat.'],
      [N, 'Sonunda kapağı bastırarak kapatıyorsun. Bir püskül dışarıda kalıyor.']],
      next: 'k7c' },

    k8: { set: 'ofis', on: ['defne'], delil: 'kanarya', lines: [
      [N, 'Telefonu kulağından indiriyorsun, mesaj yükleniyor. Kırk üçüncü basamaktasın. İlk maaşın geldiği basamak.'],
      [N, 'Ekranda Parlak’ın sunumunun son sayfası: ters telefon, ekranı aydınlanıyor. Altında kocaman: “BEŞİNCİ DAKİKA SENİN.” C.'],
      [N, 'C. Kapanış karesi C; Defne’nin üçüncü taslağı. Ters telefon, aydınlanan ekran. Bir hafta önce yalnızca bir kişinin ekranında açılan dosya.'],
      [N, 'Kaan’ın kum saati değil, Nurten Abla’nın tavlası değil, Arda’nın tilkisi değil. C. Tolga’nın sürümü.', 'tuzak_dort'],
      [N, 'Kaan’ın kum saati değil. C. İki kanaryadan biri öttü: Tolga’nın sürümü.', 'tuzak_iki'],
      [N, 'Tolga’ya gülümseyerek “en yenisi” demiştin. O gülümseme şimdi midende bir taş.', 'c_son'],
      [N, 'Gazinonun taraçasında Tolga “Kapanış karesi değişti. Daha iyi. Yolluyorum” demişti. Şimdi o kare burada.', 'tolga_izle'],
      [N, 'Büyütüyorsun. Köşede Parlak’ın gümüş logosu. Defne’nin taslağının aynısı, aynı açı, aynı yazı tipi. Değiştirmeye bile üşenmişler.'],
      ['defne', 'Kanarya sustu. Biri susarken öbürü öttü. Bu bir kanıt. Gerçek bir kanıt. Kimsenin bir kupaya, bir cümleye, bir saate yorum yapamayacağı bir şey.'],
      [N, 'Sonunda kanıt. Ama sevinç yok, sadece boşluk. Bir abinin simidi, lahmacunu, “çırak” deyişi. Hepsi bu karenin arkasında.'],
      [N, 'Defne’nin sesi titriyor ama ağlamıyor. Telefonun öbür ucunda bir kapı açılıp kapanıyor; eczanenin çanı. Defne eczanede, babasının yanında.'],
      ['defne', 'Ama bir şey var. Feride Hanım cuma Parlak’ı dinleyecek, pazartesi bizi. Final. Ve Parlak’ın sunumunda bizim kapanışımız. Tolga’nın verdiği kapanış. Biz o gün ne göstereceğiz?']],
      next: 'k9' },

    k9: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Ekranda Parlak’ın son sayfası: bir telefon, bir bardak, bir cümle. Ama hangi cümle?', 'tuzak_yok'],
      [N, 'Tuzak kurmamıştınız. Şimdi Parlak’ın son karesinde sizin gerçek kapanışınız var. Çalınan sizin.', 'tuzak_yok'],
      ['defne', 'Gerçek sürüm. Bizim. Bir hafta önce Tolga açtı onu. Başka kimse değil. Ama bunu kanıtlayamam. Herkes açabilirdi. Kaan bile, izinden. Kanaryamız yoktu.', 'tuzak_yok'],
      [N, 'Ofise giriyorsun; saat dokuz. Tolga masasında, simitler dağıtılmış, kupası elinde. Seni görünce abi gibi gülüyor ve çırak diyor.'],
      ['tolga', 'Günaydın çırak! Final haftası! Bugün simit iki çeşit: susamlı ve kazanmalı. Şaka. Hepsi susamlı. Ama kazanacağız.'],
      [N, 'Tolga’nın masasında Kadıköy’de kızına aldığı kitabın poşeti. Hâlâ gönderememiş. Ağzından İtalyanca bir sergi kataloğu görünüyor.'],
      [N, 'Kupanın kulpundaki yapıştırıcı çizgisi sabah ışığında parlıyor; kulpundan değil gövdesinden tutulan bir kupa, bir abinin elinde.'],
      [N, 'Tolga simidinin yarısını Brif’e uzatıyor. Brif burun kıvırıp Kaan’ın hırkasına gömülüyor. “Bu kedi beni hiç sevmedi. Sekiz yıl. Bir kere bile kucağıma gelmedi.” Brif’in kulakları kıpırdıyor.'],
      [N, 'Defne kimseye bakmadan ekranına dönüyor. Yeni dosya: “Final_Gercek_v9.” Şifresi bir sende bir onda.'],
      [N, 'Nurten Abla boynunda anahtarlı zincir, bir şey demeden lokum kutusunu sana itiyor. Bir lokum, bir anlam.'],
      [N, 'Kaan’ın masası boş. Brif onun sandalyesinde, unuttuğu gri hırkaya gömülmüş. Sadece kuyruğu görünüyor.'],
      [N, 'Çantanda USB bellek, cebinde gazinonun mumlu kavanozundan bir kibrit. Bu hafta hiçbir şey kaçmadı. Kedi bile.', 'i8_kafes'],
      [N, 'Final sunumuna yedi gün, tapu mülakatına yedi gün; saat on ve saat on bir. Ve bir abinin masasında, Milano’ya gönderilmemiş bir sergi kataloğu.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kavanozun Dibi. Bir kanarya öttü, bir kupa parlıyor ve sen bir abinin gözlerinin içine bakacaksın. Ama Tolga’nın da bir hikâyesi var; ve o hikâye, sandığından çok daha eskiye gidiyor.' }
  }
};
