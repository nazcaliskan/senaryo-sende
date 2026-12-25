import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 8: "Kırk Yıllık İtiraf" (2026-12 yeniden yazım)
// Hastane, 08.40: Müzeyyen uyanır, önce evi sorar -> itiraf ilerledikçe oyuncu 1984'te Müzeyyen olur (40 yaşında):
// Rıfat'a not, gazinoda Vahap'a ilk zarf, Nevzat'ın daktiloyla yazılmış anlaşması (iki kapılı plan), aynalı yan oda (BÜYÜK: ikinci
// kapı), bahçede Rıfat'ın teklifi, 03.20 Cevdet'e (BÜYÜK: itiraf / yalan) -> bugün: Nevzat sözünü tutmadı -> yanmış yalının eşiğinde Nevzat.
// Plan: İLK KAPI, Cevdet ikiye kadar kazandırılır, sonra Nevzat "tapunu al, kalk, bir daha oturma" der. İKİNCİ KAPI, kalkmazsa büyük el
//   (dört papaz), yalı Nevzat'a geçer, Nevzat bir lira bedelle Müzeyyen'e devreder. Karşılığı: yalı bir gün satılırsa ilk teklif Nevzat'a.
//   Sabah dokuzda Rıfat parayla gelince Nevzat yalıyı Rıfat'a sattı, Müzeyyen'e verdiği sözü tutmadı ve imzalı kâğıdı kırk yıl sakladı.
//   Müzeyyen her 22 Eylül'de ona imzasız bir mektup yazdı: "Kâğıdımı geri ver."
//
// Büyük kararlar (sonraki bölümler okur):
//   k8_kapi_izin / k8_kapi_red          ikinci kapıya (dört papaza) Müzeyyen izin verdi mi
//   k8_cevdet_itiraf / k8_cevdet_yalan  03.20'de Cevdet'e "Bu masayı ben kurdurdum" dedi mi
// Yalnızca bu bölümde: i_ev_dogru / i_ev_sakla / i_once_sen, i_rifat_not / i_rifat_plan, i_imza_temiz / i_imza_ciz, i_bahce_cik / i_bahce_sakli.

export const cast = {
  cevdet: { ad: 'Cevdet Karahanlı', renk: 0x2e2a36, sac: 0x2a1c14, ek: ['biyik'] },
  muzeyyen84: { ad: 'Müzeyyen', renk: 0x22305a, sac: 0x3a2418, ek: ['topuz'] },
  nevzat84: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0x1c1410, ek: ['kravat', 'biyik'] },
  rifat: { ad: 'Rıfat Efendi', renk: 0x5a4a32, sac: 0xb9b6b0, ek: ['biyik'] },
  krupiye: { ad: 'Krupiye Vahap', renk: 0x141418, sac: 0x1c1410, ek: ['kravat'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] },
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston'] }
};

export const bolum8 = {
  // GÖREVLER VE MİNİ OYUNLAR: i0 soğuk açılış · i4s planı sırala (sıra) · i5 aynalı odada süreli karar (varsayılan: izin ver)
  //   i6b'de tepki çipleri.
  start: 'i0',
  onceki: [
    ['Yangından babaannenin defterlerini kurtardın.', 'k7_kurtar_defter'],
    ['Yangından dedenin portresini kurtardın.', 'k7_kurtar_portre'],
    ['Yangından piyanoyu kurtardın.', 'k7_kurtar_piyano'],
    ['Yangından tapuyu kurtardın.', 'k7_kurtar_tapu'],
    ['Komisere Hatice’nin adını verdin.', 'k7_suphe_hatice'],
    ['Komisere Bekir’in ve Şahin’in adını verdin.', 'k7_suphe_bekir'],
    ['Babaannen uyandı: “Size bir şey itiraf edeceğim.”']],
  gorevler: [
    { id: 'y8_itiraf', ad: 'Kırk yıllık itiraf', alt: 'Masayı kim, neden kurdurdu? Babaannenin gecesini baştan sona yaşa.',
      adimlar: [{ id: 'not', ad: 'Rıfat’a notu yaz' }, { id: 'plan', ad: 'Planı aklında sıraya koy' }, { id: 'rifat', ad: 'Bahçede Rıfat’ı dinle' }],
      gerek: 2, odul: { guven: { muzeyyen: +1 }, not: 'Babaannen anlatırken ilk kez elini bırakmadı.' } }],
  nodes: {
    i0: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, '21 Eylül 1984, akşam dokuza yirmi var. Lavanta kokulu mor bir kâğıdın üstünde bir dolma kalem duruyor.'],
      [N, 'Kalemi tutan el genç, yüzük parmağında ince bir alyans var. El yazmaya başlıyor: “Rıfat. Bu gece Tarabya.”'],
      [N, 'O el senin babaannenin eli. Ve bu gece onun gözünden bakacaksın.']],
      next: 'i1' },

    i1: { set: 'hastane', bolum: 'Bölüm 8 · Kırk Yıllık İtiraf', mood: 'safak', on: ['muzeyyen'], lines: [
      ['muzeyyen', 'Su.'],
      [N, 'Bardağı dudağına tutuyorsun. Bir yudum alıyor, sonra elini kaldırıp saçındaki külü parmaklarının arasında ufalıyor.'],
      ['muzeyyen', 'Kül. Kenan nerede? Hayır, önce evi söyle.'],
      [N, 'Göğsünde bir monitör kablosu, kolunda serum var. Ama sesi sofradaki sesi.']],
      ipucu: 'Ona doğruyu söylersen sana doğruyu anlatır. Yalan söylersen fark eder.',
      choices: [
        { t: '“Yalı yandı babaanne. Duvarlar ayakta, içi yok.”', to: 'i1b', set: 'i_ev_dogru', guven: { muzeyyen: +1 }, toast: 'Babaannen gözlerini kapadı. Ağlamadı.' },
        { t: '“Biraz duman oldu. Önemli bir şey yok.”', to: 'i1b', set: 'i_ev_sakla', guven: { muzeyyen: -1 }, toast: 'Babaannen saçındaki küle baktı.' },
        { t: '“Önce sen anlat. Masayı kim kurdurdu?”', to: 'i1b', set: 'i_once_sen', toast: 'Babaannen ilk kez gülümsedi.' }] },

    i1b: { set: 'hastane', mood: 'safak', on: ['muzeyyen'], lines: [
      ['muzeyyen', 'İçi yok. Peki. Kırk yıl bir şey için bu kadar uğraşıp sonunda kendi içine bakmak zorunda kalınıyormuş.', 'i_ev_dogru'],
      ['muzeyyen', 'Duman. Saçında duman değil, kül var evladım. Bana yalan söylemeyi benden öğrenmedin, bari şimdi başlama.', 'i_ev_sakla'],
      ['muzeyyen', 'Sofrada da hep ilk sen sorardın. Peki.', 'i_once_sen'],
      ['muzeyyen', 'Defterlerim kurtulmuş, Hatice söyledi. Onları okuma. Ben anlatacağım.', 'k7_kurtar_defter'],
      ['muzeyyen', 'Cevdet’in portresini kurtarmışsın. Ondan ne istedin? Hep aynı yüzle bakar.', 'k7_kurtar_portre'],
      ['muzeyyen', 'Piyano kurtulmuş. Akordu bozuktu zaten.', 'k7_kurtar_piyano'],
      ['muzeyyen', 'Tapuyu kurtarmışsın. Kâğıtlar her zaman kurtulur. Kâğıtlar bu evin en sağlam şeyidir.', 'k7_kurtar_tapu'],
      ['muzeyyen', 'O masayı ben kurdurdum. Cevdet’i kaybettirmek için değil, oynamayı bıraksın diye. Dinle.'],
      [N, 'Sesi alçalıyor. Gözlerini kapatıyor ve sen onunla birlikte kırk yıl geriye gidiyorsun.']], next: 'i2' },

    i2: { set: 'yali', bolum: '21 Eylül 1984 · 20.40', mood: 'gece', on: ['rifat'], lines: [
      [N, 'Kırk yaşındasın. Yatak odanda, yazı masanın başında oturuyorsun. Kocan bu gece Tarabya’da bir masaya oturacak ve bunu senden saklıyor.'],
      [N, 'Masayı Nevzat Arslan’a sen kurdurdun. Bir mektupla, imzasız. Kocanın kumarı bir gecede bitsin diye.'],
      [N, 'Rıfat’ı pencereden çağırıyorsun. Bahçıvan ellerini önlüğüne silerek merdivenin dibine geliyor.'],
      ['rifat', 'Buyurun Hanımım.'],
      [N, 'Elindeki mor kâğıdı katlıyorsun. Rıfat’a bu gecenin ne kadarını anlatacaksın?']],
      ipucu: 'Rıfat’a yalnızca bir yer ve saat verirsen o gece orada bekler. Planı anlatırsan hazırlıklı gelir.',
      choices: [
        { t: 'Yalnızca notu ver: “Bu gece burada ol. Sorma.”', to: 'i3', set: 'i_rifat_not', adim: 'y8_itiraf.not', guven: { hatice: +1 }, toast: 'Rıfat notu okumadan cebine koydu.' },
        { t: 'Planı anlat: “Kaybederse Nevzat şu kadar isteyecek. Hazır ol.”', to: 'i3', set: 'i_rifat_plan', adim: 'y8_itiraf.not', guven: { muzeyyen: +1 }, toast: 'Rıfat bir şey hesapladı.' }] },

    i3: { set: 'yali', mood: 'gece', on: ['cevdet', 'rifat'], lines: [
      [N, 'Rıfat notu okumadan cebine koyuyor. “Sarıyer’e balığa çıkacağım” diyor. Sana değil, kendine söyler gibi.', 'i_rifat_not'],
      [N, 'Rıfat rakamı duyunca uzun süre susuyor. “Sorarım, ederim” diyor. Kocana söyleyeceği cümle bu olacak.', 'i_rifat_plan'],
      [N, 'Çalışma odasının kapısını açıyorsun. Cevdet kasanın önünde, avucunda tapu var.'],
      [N, 'Kocan sana ne söylerse söylesin, nereye gittiğini biliyorsun. Kravatını düzeltiyorsun.'],
      ['cevdet', 'Bir işim var. Geç dönerim.'],
      [N, '“Geç kalma” diyorsun. Bu iki kelimenin içinde bütün gece var.'],
      [N, 'Arka merdivenden Hatice’nin paltoyu uzattığını görüyorsun. Kocan kıza öyle bakıyor ki, yirmi yıldır bildiğin bir şey yine midene oturuyor.'],
      [N, 'Taksiye binerken şoföre “Kandilli” diyorsun. Köşeyi dönünce “Tarabya” diyorsun.']], next: 'i4' },

    i4: { set: 'gazino_ust', bolum: 'Tarabya · 22.30', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Gazinonun üst katına Cevdet’ten önce geliyorsun. Trençkotunu portmantoya asıyor, üçüncü sandalyeye oturuyorsun.'],
      [N, 'Krupiye Vahap’a ilk zarfı uzatıyorsun. İçinde çeyiz bileziklerin var.'],
      ['nevzat84', 'Müzeyyen Hanım. Planı bir kere daha konuşalım, sonra siz yan odaya geçin.'],
      ['nevzat84', 'İlk kapı: ikiye kadar Cevdet Bey’i kazandırırız. Sonra ben “Tapunu al, kalk, bir daha hiçbir masaya oturma” derim.'],
      ['nevzat84', 'İkinci kapı: kalkmazsa büyük el. Yalı bana geçer, ben de bir lira bedelle size devrederim. Ev sizin olur, kocanız da bir daha oynayamaz.'],
      [N, 'Nevzat önüne daktiloyla yazılmış bir kâğıt koyuyor. En altta bir paragraf daha var: “Yalı bir gün satılırsa ilk teklif Nevzat Arslan’a yapılacaktır.”'],
      ['nevzat84', 'Bu kadarı benim hakkım. Çocukken o evin arka kapısından girerdim. Bir gün ön kapısından girmek istiyorum.']],
      ipucu: 'Bu kâğıt kırk yıl Nevzat’ın kasasında duracak. Nasıl imzaladığın, kırk yıl sonra ne söyleyeceğini belirler.',
      choices: [
        { t: 'Olduğu gibi imzala.', to: 'i4c', set: 'i_imza_temiz', toast: 'İki imza yan yana.' },
        { t: 'Son paragrafın üstünü çiz, öyle imzala.', to: 'i4c', set: 'i_imza_ciz', guven: { muzeyyen: +1 }, toast: 'Nevzat çizgiye baktı ve gülümsedi.' }] },

    i4c: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84'], tepki: [
      { satir: 2, secenekler: [{ t: 'Hatırlıyorum.', y: 1, cevap: 'Biliyordum.' }, { t: '(sus)', y: 0 }, { t: 'Saçmalama Nevzat.', y: -1, cevap: 'Kırk yıl sonra da saçmalarım.' }] }],
      lines: [
      [N, 'Nevzat kâğıdı katlayıp iç cebine koyuyor. Vahap desteleri saymak için aşağı iniyor; odada ikiniz kalıyorsunuz.'],
      ['nevzat84', 'Çocukken yalıya simit getirirdim. Arka kapıdan. Bir gün mutfakta genç bir gelin bana şekerli çay verdi.'],
      ['nevzat84', 'Çayı verirken “Ön kapıdan girersin bir gün” dedi. Hatırlıyor musunuz?'],
      [N, 'Hatırlıyorsun. On dokuz yaşındaydın, yalıya yeni gelin gelmiştin. Simitçi çocuğun elleri soğuktan kıpkırmızıydı.'],
      [N, 'O çocuk şimdi karşında, kocanın evini almaya hazır bir adam.']],
      ipucu: 'Nevzat bu gece bir şey duymak istiyor. Ne duyacağı, ileride ne yapacağını değiştirebilir.',
      choices: [
        { t: '“Hatırlıyorum. Ön kapı da hâlâ orada.”', to: 'i4s', set: 'i_cay_hatirla', guven: { selim: +1 }, toast: 'Nevzat ilk kez gerçekten gülümsedi.' },
        { t: '“Hatırlamıyorum. Bu gece işimize bakalım.”', to: 'i4s', set: 'i_cay_unut', guven: { muzeyyen: -1 }, toast: 'Nevzat’ın yüzü kapandı.' }] },

    i4s: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Yan odaya geçmeden planın her adımını aklından bir kere daha geçiriyorsun.']],
      ipucu: 'Önce kazanır, sonra teklif gelir. Kalkmazsa büyük el. Sonunda ev bir liraya döner.',
      oyun: { tur: 'sira', soru: 'Planı sırasıyla diz.', hata: 3, kartlar: [
        'Cevdet ikiye kadar kazanır.',
        'Nevzat “Tapunu al, kalk” der.',
        'Cevdet kalkmazsa büyük el oynanır.',
        'Yalı Nevzat’a geçer.',
        'Nevzat yalıyı bir liraya Müzeyyen’e devreder.'] },
      choices: [
        { t: 'Planı ezbere biliyorsun.', to: 'i5', sonuc: 'dogru', adim: 'y8_itiraf.plan', set: 'i_plan_tamam' },
        { t: 'Planın bir yeri aklından kaydı.', to: 'i5', set: 'i_plan_eksik' }] },

    i5: { set: 'gazino_ust', bolum: 'Yan oda · 02.05', mood: 'gergin', on: ['krupiye'], lines: [
      [N, 'Gazinocunun buzlu camlı yazıhanesinde oturuyorsun. Duvardaki aynadan masa görünüyor.'],
      [N, 'Saat ikiyi geçti. Cevdet kazanıyor. Nevzat teklifini yaptı: “Tapunu al, kalk.”'],
      [N, 'Cevdet kalkmıyor. “Bir el daha” diyor. Sesi aynanın ardından bile duyuluyor.'],
      [N, 'Vahap kapıyı aralayıp sana bakıyor. Elinde ikinci zarf için açılmış bir avuç var; annenden kalan iğne ve iki yüzük bu zarfta.'],
      [N, 'Zarfı verirsen dört papaz masaya düşecek. Vermezsen kocan bu gece kazanarak eve dönecek ve yarın yine oynayacak.']],
      ipucu: 'İzin verirsen yalıyı kocanın elinden sen alırsın. Vermezsen ne olacağını Nevzat’a bırakırsın.',
      sure: 12,
      choices: [
        { t: 'Zarfı Vahap’a ver.', to: 'i6', set: 'k8_kapi_izin', varsayilan: true, guven: { muzeyyen: -1 }, toast: 'Vahap zarfı cebine koydu.',
          buyuk: 'Babaannen ikinci kapıya izin verdi. Dört papazı masaya o koydurdu.' },
        { t: 'Zarfı geri çek: “Durun. Bu kadarı yeter.”', to: 'i6', set: 'k8_kapi_red', guven: { muzeyyen: +1 }, toast: 'Vahap kapıyı kapattı.',
          buyuk: 'Babaannen son anda vazgeçti. Ama masa artık onun elinde değildi.' }] },

    i6: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84'], lines: [
      [N, 'Aynada Vahap’ın başparmağı destenin köşesinde duruyor. Nevzat dört papazı tek tek açıyor.', 'k8_kapi_izin'],
      [N, 'Vahap kapıyı kapatıyor. Ama aynada Nevzat’ın şoförünün Vahap’a başka bir zarf uzattığını görüyorsun.', 'k8_kapi_red'],
      [N, 'Nevzat senin iznin olmadan da masayı döndürüyor. Dört papaz yine geliyor. Planın senin elinde olduğunu sanmıştın.', 'k8_kapi_red'],
      [N, 'Cevdet tapuyu masaya bırakıp senedi imzalıyor. İkinci nüshada imzanın altında bir boşluk kalıyor.'],
      [N, 'Cevdet bahçeye iniyor. Arkasından merdivenleri yavaşça iniyorsun.']], next: 'i6a' },

    i6a: { set: 'gazino_bahce', bolum: 'Gazinonun bahçesi · 02.50', mood: 'gece', on: ['rifat', 'cevdet'], lines: [
      [N, 'Çınarın arkasında duruyorsun. Rıfat’ın feneri basamaklarda, Cevdet sahil duvarında.'],
      [N, 'Rıfat teklifini yapıyor: birikimi, teknesi, bağı. Yalıyı geri alacak ama tapu kendi adına olacak.'],
      [N, 'Rıfat’ın feneri bir an çınara dönüyor. Işık yüzüne vuruyor. Rıfat seni görüyor.'],
      [N, 'Bankın üstünde mendilin unutuldu; lavanta kokuyor.']],
      ipucu: 'Rıfat seni gördü. Saklanmaya devam edersen o da görmemiş gibi yapar. Çıkarsan bu gece iki kişi bir sır taşır.',
      choices: [
        { t: 'Saklanmaya devam et.', to: 'i7', set: 'i_bahce_sakli', adim: 'y8_itiraf.rifat', guven: { hatice: +1 }, toast: 'Rıfat feneri başka yöne çevirdi.' },
        { t: 'Cevdet gittikten sonra Rıfat’ın yanına in.', to: 'i6b', set: 'i_bahce_cik', adim: 'y8_itiraf.rifat', guven: { muzeyyen: +1 }, toast: 'Rıfat kasketini çıkardı.' }] },

    i6b: { set: 'gazino_bahce', mood: 'gece', on: ['rifat'], tepki: [
      { satir: 1, secenekler: [{ t: 'Haklısın.', y: 1 }, { t: '(başını eğ)', y: 0 }, { t: 'Sen kim oluyorsun?', y: -1, cevap: 'Bahçıvanım Hanımım. Gece de bahçıvanım.' }] }],
      lines: [
      ['rifat', 'Hanımım, siz bu gece burada yoktunuz.'],
      ['rifat', 'Bey’in yüzüne sabah nasıl bakacaksınız bilmem. Ben her sabah bakarım, alışırım.'],
      [N, 'Rıfat motoruna iniyor. “Hatice’ye bir şey olmasın” diyor. Senin kızın değil o, ama kırk yıl senin evinde büyüyecek.']], next: 'i7' },

    i7: { set: 'gazino_ust', bolum: 'Tarabya · 03.20', mood: 'gergin', on: ['cevdet', 'nevzat84'], lines: [
      [N, 'Üst kata dönüyorsun. Bir kahve söylüyorsun, fincanın kenarında rujunun izi kalıyor. Üçüncü sandalyeye oturuyorsun.'],
      [N, 'Kapı gıcırdıyor. Cevdet eşikte. Seni görüyor.'],
      ['nevzat84', 'Cevdet Bey. Dönmeyeceğinizi sanıyorduk.'],
      [N, 'Cevdet sana bakıyor. Bir şey sormuyor. Ona bir şey söylemen lazım.']],
      ipucu: 'İtiraf edersen kırk yıl bunu birlikte taşırsınız. Yalan söylersen tek başına.',
      choices: [
        { t: '“Bu masayı ben kurdurdum.”', to: 'i8', set: 'k8_cevdet_itiraf', guven: { muzeyyen: +1 },
          buyuk: 'Babaannen o gece dedene itiraf etti. Kırk yıl boyunca ikisi de biliyordu.' },
        { t: '“Seni eve götürmeye geldim.”', to: 'i8', set: 'k8_cevdet_yalan', guven: { muzeyyen: -1 },
          buyuk: 'Babaannen o gece dedene yalan söyledi. Dede bunu hiç öğrenmedi, ya da öğrendiğini hiç söylemedi.' }] },

    i8: { set: 'hastane', bolum: 'Bugün · Hastane', mood: 'safak', on: ['muzeyyen'], lines: [
      ['muzeyyen', 'Cevdet “Ne zamandan beri?” dedi. Şaşırmadı bile. Bildiğini o gece anladım.', 'k8_cevdet_itiraf'],
      ['muzeyyen', 'Cevdet “Hadi” dedi. İnandı. Ya da inanmış gibi yaptı. Bunu kırk yıl düşündüm.', 'k8_cevdet_yalan'],
      ['muzeyyen', 'Sabah dokuzda Rıfat parayla geldi. Nevzat parayı aldı, yalıyı Rıfat’a sattı. Bana bir lira bile sormadı.'],
      ['muzeyyen', 'Sözünü tutmadı. Kâğıdımı da vermedi. Kırk yıl her 22 Eylül’de ona imzasız bir mektup yazdım: “Kâğıdımı geri ver.”'],
      [N, 'Eli titriyor. Yüzük parmağında aynı ince alyans duruyor.'],
      ['muzeyyen', 'Dört papaza ben izin verdim. Bu evi ben yaktım, kırk yıl önce. Dün geceki ateş yalnızca sonradan geldi.', 'k8_kapi_izin'],
      ['muzeyyen', 'Son anda vazgeçtim. Nevzat yine de oynattı. O gece öğrendim ki masa kurdurana değil, kurana aitmiş.', 'k8_kapi_red'],
      ['muzeyyen', 'Mektuplarım sende, öyle mi? Okudun mu? Okuma. Bazı şeyleri yazmak yetiyor.', 'k6_kasa_mektup'],
      [N, 'Babaannen yorgun düşüyor. Gözlerini kapatıyor ama elini bırakmıyor.']], next: 'i8b' },

    i8b: { set: 'hastane', mood: 'safak', on: ['muzeyyen', 'doktor'], lines: [
      ['muzeyyen', 'Simitçi çocuğa çay verdim, kırk yıl sonra evimi istedi. Bazen iyilik de borç olur.', 'i_cay_hatirla'],
      ['muzeyyen', 'O çocuğu unuttum dedim ona. Unutmamıştım. Unutmuş gibi yapmak, kırk yılın en pahalı yalanıydı.', 'i_cay_unut'],
      ['muzeyyen', 'Hatice nerede? Ona söyleyin, bu gece yanımda kalmasın. Bu gece ben bir şey düşüneceğim.'],
      [N, 'Dr. Aylin içeri girip serumu kontrol ediyor. “Yorulmasın” diyor sana, babaanne duymasın diye fısıltıyla.'],
      ['doktor', 'Ama bir şey söyleyeyim: bu sabah gözünü açar açmaz sizi sordu. Kenan’ı değil, Hatice’yi değil. Sizi.'],
      [N, 'Koridora çıkınca telefonunda Kenan’dan tek satır var, numarası gizli: “Sağım. Az kaldı.”']],
      ipucu: 'Babaannen bu gece yalnız düşünmek istiyor. Yanında kalmak ya da gitmek ona bir şey söyler.',
      choices: [
        { t: 'Kapının önünde bir sandalyede bekle.', to: 'i8c', set: 'i_kapida', guven: { muzeyyen: +1 } },
        { t: 'Hatice’yi bul, ona babaannenin sözünü ilet.', to: 'i8c', set: 'i_haticeye', guven: { hatice: +1 } }] },

    i8c: { set: 'hastane', mood: 'safak', on: ['hatice?i_haticeye'], lines: [
      [N, 'Sandalyede otururken kapının ardından babaannenin bir şey mırıldandığını duyuyorsun. Bir isim: Saliha.', 'i_kapida'],
      [N, 'Hatice kantinde, önünde soğumuş bir çay. Sözü iletince başını sallıyor: “Biliyorum. Hanımım böyle gecelerde yalnız kalmak ister.”', 'i_haticeye'],
      ['hatice', 'Ben kırk yıl onun kapısında bekledim {kh}. Bir gece de sen bekle.', 'i_haticeye'],
      [N, 'Kapı çalıyor. Hemşire başını uzatıyor: “Yalıda biri sizi soruyor. Bastonlu bir bey. Elinde bir kâğıt varmış.”']], next: 'i9' },

    i9: { set: 'yali', bolum: 'Yanmış yalı · Akşam', mood: 'gece', on: ['nevzat'], son: true, lines: [
      [N, 'Akşam yalıya dönüyorsun. Kapının çerçevesi kararmış, eşik kül içinde.'],
      [N, 'Eşikte Nevzat Arslan duruyor. Bastonuna yaslanmış, elinde sararmış, katlı bir kâğıt var.'],
      [N, 'Kâğıdın altında kırk yıllık iki imza görünüyor. Birini tanıyorsun: babaannenin imzası.'],
      ['nevzat', 'Bunu size değil, Müzeyyen’e getirdim. Kırk yıl bekledim. Bu eylül mektup gelmedi.']],
      gelecek: 'Gelecek bölümde: Eşikteki Misafir. Nevzat neden şimdi geldi ve Kenan nerede?' }
  }
};
