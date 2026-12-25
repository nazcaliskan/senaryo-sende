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
  hatice_kucuk: { ad: 'Hatice', renk: 0x3f7a5a, sac: 0x2a1c14, ek: ['uzun', 'onluk'] },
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
      next: 'i0h' },

    i0h: { set: 'hastane', bolum: 'Bölüm 8 · Kırk Yıllık İtiraf', mood: 'safak', on: ['hatice'], lines: [
      [N, 'Babaannenin odasının önündeki sandalyede Hatice oturuyor. Üstü başı is kokmuyor; dizinde katlanmış bir kâğıt var.'],
      [N, 'Komiser onu sabah aramış. Seni görünce ayağa kalkıyor ama yaklaşmıyor. “Adımı siz vermişsiniz” diyor.', 'k7_suphe_hatice'],
      [N, 'Seni görünce başını kaldırıyor. “Komiser Perihan Hanım’ı sormuş” diyor. “Ben de yanında oturdum, hiçbir şey demedim.”', 'k7_suphe_perihan'],
      [N, 'Seni görünce başını kaldırıyor. “Komiser Bekir’i sormuş” diyor. “Rıfat Efendi’nin borcunu ödediği adamın oğlunu.”', 'k7_suphe_bekir'],
      [N, 'Seni görünce kalkıp yanına geliyor. “Kimseyi söylememişsiniz” diyor. “Komiser bana da sordu. Ben de sizi söylemedim.”', 'k7_suphe_yok'],
      [N, 'Dizindeki kâğıdı açıp kapatıyor. Hanımın kapısı aralık; içeriden monitörün düzenli sesi geliyor.']],
      ipucu: 'Hatice kayıp bir saatini kimseye anlatmadı. Sana anlatıp anlatmayacağı, şimdi ne söylediğine bağlı.',
      choices: [
        { t: '“Özür dilerim Hatice.”', to: 'i0i', set: 'i_hatice_ozur', guven: { hatice: +1 } },
        { t: '“O bir saati bana anlat. Kimseye söylemem.”', to: 'i0i', set: 'i_hatice_sor' },
        { t: 'Yanına otur. Bir şey söyleme.', to: 'i0i', set: 'i_hatice_otur', guven: { hatice: +1 } }] },

    i0i: { set: 'hastane', mood: 'safak', on: ['hatice'], lines: [
      ['hatice', 'Ben de yerinizde olsam beni söylerdim. Kayıp bir saati olan kalfaya kim inanır?', 'i_hatice_ozur'],
      [N, 'Hatice kâğıdı dizinde açıyor: Kuzguncuk’tan Üsküdar’a bir taksi fişi, 23.10. “Babamın evindeydim” diyor. “Bir şeyi unutmuştum, almaya gittim.”', 'i_hatice_sor'],
      [N, 'Neyi unuttuğunu sormuyorsun. Fişi katlayıp sana uzatıyor: “Komisere siz verin. Benden almaz.”', 'i_hatice_sor'],
      [N, 'Hatice bir şey söylemiyor. Bir dakika sonra başını omzuna yaslıyor, sonra kendini toparlayıp doğruluyor.', 'i_hatice_otur'],
      [N, 'İçeriden babaannenin sesi geliyor, ince ve kuru.']], next: 'i1' },

    i1: { set: 'hastane', mood: 'safak', on: ['muzeyyen'], lines: [
      ['muzeyyen', 'Su.'],
      [N, 'Bardağı dudağına tutuyorsun. Bir yudum alıyor, sonra elini kaldırıp saçındaki külü parmaklarının arasında ufalıyor.'],
      ['muzeyyen', 'Kül. Kenan nerede? Hayır, önce evi söyle.'],
      [N, 'Gözlerinde ince bir alay var. Mangal yalanını unutmamış.', 'h_dr_yalan'],
      [N, 'Gözü komodinin yanına getirdiğin şeye kayıyor, sonra yine sana dönüyor.', 'h_esya_goster'],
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
        { t: 'Yalnızca notu ver: “Bu gece burada ol. Sorma.”', to: 'i2h', set: 'i_rifat_not', adim: 'y8_itiraf.not', guven: { hatice: +1 }, toast: 'Rıfat notu okumadan cebine koydu.' },
        { t: 'Planı anlat: “Kaybederse Nevzat şu kadar isteyecek. Hazır ol.”', to: 'i2h', set: 'i_rifat_plan', adim: 'y8_itiraf.not', guven: { muzeyyen: +1 }, toast: 'Rıfat bir şey hesapladı.' }] },

    i2h: { set: 'yali', mood: 'gece', on: ['hatice_kucuk'], lines: [
      [N, 'Merdivenden inerken mutfağın ışığını görüyorsun. Hatice tezgâhın başında, Beyin akşam çayını demliyor; on yedi yaşında, saçları örgülü.'],
      [N, 'Bu kızı on yedi yıldır mutfakta büyütüyorsun. Kimin kızı olduğunu biliyorsun; o bilmiyor.'],
      ['hatice_kucuk', 'Hanımım, Bey’e çay götüreyim mi? Bir de paltosunu hazırladım, hava dönüyor.']],
      ipucu: 'Hatice bu gecenin hiçbir şeyini bilmiyor. Ona ne kadarını yükleyeceğin sana kalmış.',
      choices: [
        { t: '“Paltoyu sen ver. Bey sana bir şey söylerse dinle, sorma.”', to: 'i2i', set: 'i_kiz_palto', guven: { hatice: +1 } },
        { t: '“Bu gece mutfaktan çıkma. Kapıyı kilitle, kimseye açma.”', to: 'i2i', set: 'i_kiz_kilit', guven: { muzeyyen: +1 } },
        { t: 'Boynundaki ince zinciri çıkar, kızın avucuna koy: “Sakla bunu.”', to: 'i2i', set: 'i_kiz_zincir', guven: { hatice: +1, muzeyyen: -1 } }] },

    i2i: { set: 'yali', mood: 'gece', on: ['hatice_kucuk'], lines: [
      [N, 'Hatice paltoyu koluna alıyor. Arka merdivene çıkarken dönüp sana bakıyor; ne sorması gerektiğini bilmiyor.', 'i_kiz_palto'],
      [N, 'Hatice başını sallıyor. Kapıyı kilitliyor ama sabaha kadar mutfağın ışığı sönmeyecek; bunu biliyorsun.', 'i_kiz_kilit'],
      [N, 'Hatice zincire bakıyor, sonra sana. Bir şey sormadan önlüğünün yakasının içine, boynuna takıyor.', 'i_kiz_zincir'],
      [N, 'Çalışma odasından kasanın kapağının kapandığını duyuyorsun. Cevdet tapuyu almış.']], next: 'i3' },

    i3: { set: 'yali', mood: 'gece', on: ['cevdet', 'rifat'], lines: [
      [N, 'Rıfat notu okumadan cebine koyuyor. “Sarıyer’e balığa çıkacağım” diyor. Sana değil, kendine söyler gibi.', 'i_rifat_not'],
      [N, 'Rıfat rakamı duyunca uzun süre susuyor. “Sorarım, ederim” diyor. Kocana söyleyeceği cümle bu olacak.', 'i_rifat_plan'],
      [N, 'Çalışma odasının kapısını açıyorsun. Cevdet kasanın önünde, avucunda tapu var.'],
      [N, 'Kocan sana ne söylerse söylesin, nereye gittiğini biliyorsun. Kravatını düzeltiyorsun.'],
      ['cevdet', 'Bir işim var. Geç dönerim.'],
      [N, '“Geç kalma” diyorsun. Bu iki kelimenin içinde bütün gece var.'],
      [N, 'Arka merdivenden Hatice’nin paltoyu uzattığını görüyorsun. Kocan kıza öyle bakıyor ki, yirmi yıldır bildiğin bir şey yine midene oturuyor.'],
      [N, 'Taksiye binerken şoföre “Kandilli” diyorsun. Köşeyi dönünce “Tarabya” diyorsun.']], next: 'i3t' },

    i3t: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Şoför dikiz aynasından sana bakıyor. Genç, bıyıklı, radyosu açık. “Tarabya’da gazino mu abla?” diye soruyor.'],
      [N, 'Bir saat sonra bu arabaya kocan binecek. Aynı yolu gidecek, aynı aynaya bakacak.']],
      ipucu: 'Bu şoför bu gece iki kişiyi aynı kapıya götürecek. Senden ne hatırlayacağını sen seçiyorsun.',
      choices: [
        { t: 'Eşarbını başına bağla, yüzünü cama çevir. Cevap verme.', to: 'i3u', set: 'i_esarp' },
        { t: 'Şoföre bir banknot uzat: “Beni hiç görmedin.”', to: 'i3u', set: 'i_sofor_para', guven: { muzeyyen: -1 } },
        { t: '“Evet. Arka kapıda bırak, mutfak tarafında.”', to: 'i3u', set: 'i_sofor_acik', guven: { muzeyyen: +1 } }] },

    i3u: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Şoför omuz silkip radyonun sesini açıyor. Yol boyunca mendilini elinden bırakmıyorsun; lavanta arabanın içine siniyor.', 'i_esarp'],
      [N, 'Şoför banknotu torpidoya koyuyor. “Ben kimseyi görmem abla” diyor. Kocan da ona aynı parayı verecek; bunu yıllar sonra defterde okuyacaksın.', 'i_sofor_para'],
      [N, 'Şoför başını sallıyor. Arka kapıda durduğunda “Kolay gelsin” diyor; sesinde soru yok.', 'i_sofor_acik'],
      [N, 'Gazinonun arka kapısında mutfaktan yağ ve kahve kokusu geliyor. Bir garson sigarasını söndürüp kapıyı tutuyor; merdiven seni bekliyor.']], next: 'i4' },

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
      [N, 'Buzlu camın ardında Cevdet bir garson çocuğa kefil oluyor; çocuğun kolunu tutan adam elini çekiyor. Kocanın bu hâlini kırk yıl görmedin.', 'c_yasar_kefil'],
      [N, 'Buzlu camın ardında Cevdet bir garsonun tepsisine bir fiş bırakıyor. Kendi fişleri erirken başkasına fiş veriyor.', 'c_yasar_bahsis'],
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
        { t: 'Saklanmaya devam et.', to: 'i6v', set: 'i_bahce_sakli', adim: 'y8_itiraf.rifat', guven: { hatice: +1 }, toast: 'Rıfat feneri başka yöne çevirdi.' },
        { t: 'Cevdet gittikten sonra Rıfat’ın yanına in.', to: 'i6b', set: 'i_bahce_cik', adim: 'y8_itiraf.rifat', guven: { muzeyyen: +1 }, toast: 'Rıfat kasketini çıkardı.' }] },

    i6b: { set: 'gazino_bahce', mood: 'gece', on: ['rifat'], tepki: [
      { satir: 1, secenekler: [{ t: 'Haklısın.', y: 1 }, { t: '(başını eğ)', y: 0 }, { t: 'Sen kim oluyorsun?', y: -1, cevap: 'Bahçıvanım Hanımım. Gece de bahçıvanım.' }] }],
      lines: [
      ['rifat', 'Hanımım, siz bu gece burada yoktunuz.'],
      ['rifat', 'Bey’in yüzüne sabah nasıl bakacaksınız bilmem. Ben her sabah bakarım, alışırım.'],
      [N, 'Rıfat motoruna iniyor. “Hatice’ye bir şey olmasın” diyor. Senin kızın değil o, ama kırk yıl senin evinde büyüyecek.']], next: 'i6v' },

    i6v: { set: 'gazino', mood: 'gergin', on: ['krupiye'], lines: [
      [N, 'Merdivenin dibinde Vahap seni bekliyor. Uzun parmakları tırabzanın üstünde, sesini alçaltıyor.'],
      ['krupiye', 'Hanımefendi, ikinci kapının parası konuşulmamıştı. Ben bu gece kendi elimle bir adamın evini aldım. Bunun bedeli başka.'],
      [N, 'Çantanda çeyiz bileziklerinden iki tane kaldı. Yukarıda Cevdet, kapının önünde; ayak seslerini tanıyorsun.']],
      ipucu: 'Vahap bu gecenin tek tanığı değil ama tek eli. O elin kırk yıl ne yazacağı burada belirlenebilir.',
      choices: [
        { t: 'Son iki bileziği Vahap’ın avucuna bırak.', to: 'i7', set: 'i_vahap_ode', guven: { muzeyyen: -1 } },
        { t: '“Konuşulan konuşuldu Vahap. Bir lira fazla yok.”', to: 'i7', set: 'i_vahap_red' },
        { t: '“Bir gün biri sana bu geceyi sorarsa doğruyu söyle. Bedeli bu.”', to: 'i7', set: 'i_vahap_soz', guven: { muzeyyen: +1, selim: +1 } }] },

    i7: { set: 'gazino_ust', bolum: 'Tarabya · 03.20', mood: 'gergin', on: ['cevdet', 'nevzat84'], lines: [
      [N, 'Üst kata dönüyorsun. Bir kahve söylüyorsun, fincanın kenarında rujunun izi kalıyor. Üçüncü sandalyeye oturuyorsun.'],
      [N, 'Kapı gıcırdıyor. Cevdet eşikte. Seni görüyor.'],
      [N, 'Eşarbın hâlâ başında. Cevdet seni yine de ilk bakışta tanıyor.', 'i_esarp'],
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
      ['muzeyyen', 'Vahap’a o gece “bir gün doğruyu söyle” dedim. Kırk yıl bekledim, kimse ona sormadı.', 'i_vahap_soz'],
      ['muzeyyen', 'Kasadaki zarfı Cevdet açmış, defterinde yazıyormuş. Cumartesi gidecektim. Gitmedim. Sebebini ona hiç söylemedim.', 'c_kasa_ac'],
      ['muzeyyen', 'Cevdet zarfımı açmadan cebinde taşımış. Ölünce ceketinin iç cebinden çıktı, mührü bozulmamış.', 'c_kasa_al'],
      ['muzeyyen', 'Vahap’a son iki bileziğimi verdim. Sustu. Parayla susan adam parayla da konuşur, bunu da kırk yıl bekledim.', 'i_vahap_ode'],
      ['muzeyyen', 'Dört papaza ben izin verdim. Bu evi ben yaktım, kırk yıl önce. Dün geceki ateş yalnızca sonradan geldi.', 'k8_kapi_izin'],
      ['muzeyyen', 'Son anda vazgeçtim. Nevzat yine de oynattı. O gece öğrendim ki masa kurdurana değil, kurana aitmiş.', 'k8_kapi_red'],
      ['muzeyyen', 'Mektuplarım sende, öyle mi? Okudun mu? Okuma. Bazı şeyleri yazmak yetiyor.', 'k6_kasa_mektup'],
      [N, 'Babaannen yorgun düşüyor. Gözlerini kapatıyor ama elini bırakmıyor.']], next: 'i8h' },

    i8h: { set: 'hastane', mood: 'safak', on: ['muzeyyen'], lines: [
      [N, 'Bir süre sonra gözlerini yeniden açıyor. Pencereden Boğaz’a, karşı kıyıdaki kararmış çatıya bakıyor.'],
      ['muzeyyen', 'Bana bir şey getirdin mi oradan? Kırk yıllık evden bir şey kaldıysa söyle.'],
      [N, 'Elinde, cebinde, telefonunda yangından kalan birkaç şey var. Ona hangisini vereceğine karar ver.']],
      ipucu: 'Babaannen kırk yıl bir evi korudu. Şimdi ondan geriye ne kaldığını senden duyacak.',
      choices: [
        { t: 'Kenan’ın şişedeki notunu göster: “Ben yakmadım.”', to: 'i8i', if: 'h_not_cep', set: 'i_ver_not', guven: { kenan: +1, muzeyyen: +1 } },
        { t: 'Kurtardığın defterlerden birini aç, ilk sayfasını oku.', to: 'i8i', if: 'k7_kurtar_defter', set: 'i_ver_defter', guven: { muzeyyen: +1 } },
        { t: 'Pamuk’un fotoğrafını göster: “Kedi kurtuldu.”', to: 'i8i', if: 'h_kedi', set: 'i_ver_kedi', guven: { hatice: +1 } },
        { t: '“Bir şey getiremedim babaanne. Yalnızca kendimi.”', to: 'i8i', set: 'i_ver_yok' }] },

    i8i: { set: 'hastane', mood: 'safak', on: ['muzeyyen'], lines: [
      [N, 'Babaannen kâğıdı iki eliyle tutuyor. Harflere uzun uzun bakıyor. “Kenan’ın yazısı” diyor. “Çocukken de g harfini böyle yuvarlak yazardı.”', 'i_ver_not'],
      [N, 'İlk sayfada 1985 yazıyor; bir alışveriş listesi, bir telefon numarası, bir de kenarda tek satır: “Bugün Rıfat’a teşekkür edemedim.” Babaannen gözlerini kapatıyor.', 'i_ver_defter'],
      [N, 'Babaannen fotoğrafa bakıp gülümsüyor. “Pamuk’un torununun torunu” diyor. “Hatice inanır buna. Ben de inanırım artık.”', 'i_ver_kedi'],
      ['muzeyyen', 'Yeter. Bir kişi kaldıysa ev kalmıştır.', 'i_ver_yok'],
      [N, 'Elini bırakmıyor. Monitörün sesi yavaşlıyor; uyuyor. Parmakları yine de senin parmaklarının arasında, sıkı.']], next: 'i8b' },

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
      [N, 'Kuzguncuk’taki kapının arkasındaki fotoğraf aklına geliyor: Saliha ve Hatice, 1967.', 'd_saliha_ver'],
      [N, 'Hatice kantinde, önünde soğumuş bir çay. Sözü iletince başını sallıyor: “Biliyorum. Hanımım böyle gecelerde yalnız kalmak ister.”', 'i_haticeye'],
      [N, 'Hatice’nin yakasından ince bir zincir görünüyor. Kırk yıldır boynunda; çıkardığını hiç görmedin.', 'i_kiz_zincir'],
      ['hatice', 'Hanımım bir gece bana “kapıyı kilitle, kimseye açma” demişti. Sabaha kadar mutfağın ışığını söndürmedim.', 'i_kiz_kilit'],
      ['hatice', 'Ben kırk yıl onun kapısında bekledim {kh}. Bir gece de sen bekle.', 'i_haticeye'],
      [N, 'Kapı çalıyor. Hemşire başını uzatıyor: “Yalıda biri sizi soruyor. Bastonlu bir bey. Elinde bir kâğıt varmış.”']], next: 'i8k' },

    i8k: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Yalıya giden taksideyken Komiser Tuncay arıyor. Yorgun ama sesi bu kez daha sıcak.'],
      [N, 'Bahçedeki derin iz kırk üç numaraymış. Sarıyer’deki iz de. “Ayakkabının sahibini arıyoruz” diyor. “Siz ağabeyinizden bir haber aldınız mı?”'],
      [N, 'Telefonunda Kenan’ın sabahki tek satırı duruyor. Numara yabancı.']],
      ipucu: 'Komiser Kenan’ı arıyor. Ona ne verirsen Kenan’a o kadar yaklaşır.',
      choices: [
        { t: 'Kenan’ın mesajını ve numarayı komisere gönder.', to: 'i8l', set: 'i_komiser_numara', guven: { kenan: -1 } },
        { t: '“Haber yok komiserim.”', to: 'i8l', set: 'i_komiser_yok', guven: { kenan: +1 } },
        { t: '“Kenan’ı ben bulurum. Siz kırk üç numarayı bulun.”', to: 'i8l', set: 'i_komiser_pazarlik' }] },

    i8l: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Komiser numarayı tekrar ettiriyor. “Kartlı bir hat” diyor. “Sarıyer’de bir büfeden alınmış. Sağ olun.”', 'i_komiser_numara'],
      [N, 'Komiser bir süre susuyor. “Peki” diyor. Sesi inanmamış bir adamın sesi.', 'i_komiser_yok'],
      [N, 'Komiser kısa bir kahkaha atıyor. “Anlaştık” diyor. “Ama ağabeyinizi benden önce bulursanız bana getirin.”', 'i_komiser_pazarlik'],
      [N, 'Taksi yalının yokuşunu tırmanıyor. Yokuşun kenarında hâlâ itfaiyenin bıraktığı su birikintileri var. Bahçe kapısının önünde bir araba, farları açık.']], next: 'i8m' },

    i8m: { set: 'bahce', mood: 'gece', on: ['selim'], lines: [
      [N, 'Arabanın direksiyonunda Selim oturuyor. Motor çalışıyor; babası bahçede, kararmış eşiğin önünde.'],
      [N, 'Selim camı indiriyor. Dün gece Tarabya’dan beri uyumamış gibi.', 'k6_selim_dinle'],
      [N, 'Selim camı indiriyor. Kapıyı yüzüne kapattığından beri ilk kez göz göze geliyorsunuz.', 'k6_selim_sil'],
      ['selim', 'Babam bir kâğıt getirdi. Ne olduğunu bana söylemedi. Ben burada bekleyeceğim, istersen yanında dururum.']],
      ipucu: 'Selim babasıyla senin arandaki eşikte. Onu nerede durduracağını sen seçiyorsun.',
      choices: [
        { t: '“Gel. Babanın karşısında yanımda dur.”', to: 'i8n', set: 'i_selim_yanimda', guven: { selim: +1 } },
        { t: '“Arabada kal Selim. Bu benim kapım.”', to: 'i8n', set: 'i_selim_araba' },
        { t: '“Git Selim. Babanı da al, git.”', to: 'i8n', set: 'i_selim_git', guven: { selim: -1, muzeyyen: +1 } }] },

    i8n: { set: 'bahce', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim motoru kapatıp iniyor. Bahçenin yolunda bir adım arkanda yürüyor; adımlarınız çakılda aynı anda sesleniyor.', 'i_selim_yanimda'],
      [N, 'Selim başını sallayıp camı kaldırıyor. Dikiz aynasında gözleri seni kapıya kadar izliyor.', 'i_selim_araba'],
      [N, 'Selim bir süre direksiyona bakıyor. “Babam benimle gelmez” diyor. Yine de motoru çalıştırıp yokuşun başına kadar geri çekiliyor.', 'i_selim_git'],
      [N, 'Bahçe kül ve ıslak toprak kokuyor. Manolyanın yaprakları kavrulmuş; eşikte biri bekliyor.']], next: 'i9' },

    i9: { set: 'yali', bolum: 'Yanmış yalı · Akşam', mood: 'gece', on: ['nevzat'], son: true, lines: [
      [N, 'Akşam yalıya dönüyorsun. Kapının çerçevesi kararmış, eşik kül içinde.'],
      [N, 'Eşikte Nevzat Arslan duruyor. Bastonuna yaslanmış, elinde sararmış, katlı bir kâğıt var.'],
      [N, 'Dün gece de eşikte durmuştu. Bu kez eşik kül içinde ve o yine aynı yerde.', 'e_nevzat_esik'],
      [N, 'Bu kez elinde orkide yok. Geri gönderilecek bir şey getirmemiş; yalnızca bir kâğıt.', 'd_orkide_iade'],
      [N, 'Selim arkanda duruyor. Babası onu görünce bastonunu bir an daha sıkı tutuyor.', 'i_selim_yanimda'],
      [N, 'Kâğıdın altında kırk yıllık iki imza görünüyor. Birini tanıyorsun: babaannenin imzası.'],
      ['nevzat', 'Bunu size değil, Müzeyyen’e getirdim. Kırk yıl bekledim. Bu eylül mektup gelmedi.']],
      gelecek: 'Gelecek bölümde: Eşikteki Misafir. Nevzat neden şimdi geldi ve Kenan nerede?' }
  }
};
