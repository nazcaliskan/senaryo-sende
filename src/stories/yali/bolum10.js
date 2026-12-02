import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Sırr-ı Sahil · 1. Sezon · Bölüm 10: "Mühür Kalkınca" (sezon finali)
// Biçim: bolum2.js'in başındaki açıklamayla aynı. Sonlar: { end, ad, t, odul, set?, mood?, on? } (son düğümünde `lines` yok).
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun gerçek sonlarıyla (`end`) biter.
//
// Yapı: yalının bahçesi, öğlen (soğuk açılış: 9. bölümün son cümlesi, mühür kalkar; vasiyetin ilk kâğıdı okunur:
// "Yalı benim değil. Hatice'nindir."; Kandilli payı Kenan'a, piyano Hatice'ye, defterler yakılsın, Rıfat'a boş sandalye,
// Nevzat'a "bir eylül istemezsem kâğıdı getir", ikinci kâğıt mahzende) -> bahçe, öğleden sonra (Hatice sofradan kalkar;
// Müzeyyen'in gecesi) -> yanmış yalının içi (icra memuru: tahliye, ipotek, tedbir; Kenan'ın borcu, düşmüş avizenin altında)
// -> mahzen (BİLGİ KIRILMASI: sandığın ikinci dibinde Müzeyyen'in 1986'da Hatice'yi evlat edinmek için imzaladığı noter
// kâğıdı ve ikinci not: Rıfat reddetmişti, "Kızım kimsenin evlatlığı olmaz"; Müzeyyen'in kırk yıl "kızım" dememesi kibir
// değil, Rıfat'ın sözüydü; sandığı torununa o açtırmıştı; demir kapı) -> yalının iskelesi, akşam (Nevzat: ev satılacak mı;
// Selim: yarın savcılık; gece yarısı son karar) -> yönlendirme -> altı son.
//
// Sonlar (route sırası `yon` düğümünde):
//   s_deniz  Boğaz'ın Altında   kapiya_indi (seçenek yalnızca anahtar + demir_kapi ile görünür: m1 -> m2k)
//   s_imza   İki İmza           imza_birlikte (seçenek yalnızca selim>=4 ile görünür)
//   s_kuller Küller             satis_karari  ya da (yukarıdakiler yoksa) hatice<=1
//   s_varis  Yalnız Vâris       tek_basina
//   s_kalfa  Kalfa              kagitlar_hatice (seçenek yalnızca hatice>=4 ile görünür)
//   s_hala   Sofradaki Sandalye varsayılan
//
// YENİ MEKÂN YOK. Bahçe ve sofra 'bahce'; yanmış yalının içi 'yali' + 'gece' (isteğe bağlı 7. bölümdeki yali_ic_yanik notu);
//   mahzen 'mahzen'; yalının iskelesi 'iskele' + 'gece'. s_deniz: 'mahzen' + 'sualti'. s_varis: 'yali' + 'gece'.
// YENİ KARAKTER YOK. cast: nevzat (2. bölüm), perihan, komiser (5. bölüm), doktor (2. bölüm), memur (İcra memuru Nurten
//   Hanım, 5. bölüm). Yeni kanon: Müzeyyen'in Kandilli'deki aile evinde payı var; Mart 1986'da Beyoğlu'nda bir noterde
//   hazırlatılan evlat edinme kâğıdı (Müzeyyen'in imzası var, Hatice'nin ve Rıfat'ın hanesi boş).
//
// Önceki bölümlerden okunan bayraklar: acan_muzeyyen / acan_hatice / acan_kenan / acan_selim, aciklanan_muzeyyen /
// aciklanan_hatice / aciklanan_kenan / aciklanan_nevzat, perihan_ihbar / perihan_kovuldu / perihan_kaldi, hatice_sagda /
// hatice_karsida / hatice_secti, kurtar_gunluk / kurtar_portre / kurtar_tapu / kurtar_piyano, miras_kalem / miras_alyans /
// miras_mektup, kagit_sende / kagit_haticede / kagit_kul, anahtar, demir_kapi, senet_sende / senet_selimde / senet_kasada,
// suret_alindi, ipotek_tutanakta, borc_sende, kiz_soz, kiz_kaslar, nevzat_kovuldu / nevzat_sessiz / nevzat_bekleyis,
// kagidi_istedin, selime_kenan, dugun_soruldu, rifat_gozgoze, odeme_defteri, defter_kenanda, foto_sakli.
// Güven koşulları: 'selim>=3', 'selim<3', 'selim>=4', 'hatice>=3', 'hatice<3', 'hatice>=4', 'hatice<=1'.
//
// Bu bölümün bayrakları:
//   vasiyet_tutanakta / vasiyet_sofrada / herkes_dinledi     vasiyetin geri kalanını kim duydu, kim yazdı
//   hatice_pesinde / sofrada_kaldin / kenan_halaya            Hatice sofradan kalkınca
//   babaanne_kaldi / babaanne_dondu / hatice_sorsun           Müzeyyen'in gecesi (kulübe / hastane / Hatice karar verdi: kulübe)
//   hatice_imzaladi / perihan_dilekcede / babaanne_itiraz     tahliyeye karşı dilekçe
//   kandilli_kenan / nevzat_parasi / borc_yari                Kenan'ın borcu
//   evlatlik_haticeye / evlatlik_babaanne / evlatlik_sandikta 1986 evlat edinme kâğıdı
//   kapiya_indi                                               demir kapı (gizli son)
//   satilmayacak / nevzat_haticeye / nevzat_fiyat             Nevzat'ın "ev satılacak mı" sorusu
//   imza_birlikte / selim_yalniz / selim_vazgec               Selim ve yarınki savcılık
//   kagitlar_hatice / satis_karari / tek_basina / sofra_kuruldu   gece yarısı, son karar

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] },
  memur: { ad: 'Nurten Hanım', renk: 0x5a5048, sac: 0x3a2a20, ek: ['topuz'] }
};

export const bolum10 = {
  start: 'v1',
  nodes: {
    // ---------- Yalının bahçesi, öğlen: vasiyet ----------
    v1: { set: 'bahce', bolum: 'Bölüm 10 · Mühür Kalkınca', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat', 'selim'], lines: [
      [N, 'Mühür kalkıyor ve kırmızı mum çarşafın üstüne üç parça hâlinde düşüyor; kimse toplamıyor.'],
      [N, 'Bıçak kâğıdın içinde bir kere daha ilerliyor ve kapak açılınca bir avuç yirmi yıllık kâğıt tozu çıkıyor. Rüzgâr onu alıp manolyanın dibine götürüyor.'],
      [N, 'Babaannen bıçağı tabağının kenarına bırakıp kâğıdı zarftan iki parmağıyla çekiyor. Hortum burnunda; kendisi okuyacak.', 'acan_muzeyyen'],
      [N, 'Hatice kâğıdı zarftan çıkarıp babaannene uzatıyor ama babaannen almıyor: “Sen oku.” Hatice kâğıdı bir tepsi taşır gibi iki eliyle açıyor.', 'acan_hatice'],
      [N, 'Kenan kâğıdı çekiyor ve yazıyı görünce duruyor; bayram harçlıklarının zarfında bu yazı vardı. Boğazını temizleyip okumaya başlıyor.', 'acan_kenan'],
      [N, 'Selim kâğıdı çıkarıyor ve babasına bakmıyor. Babaannen “Oku oğlum” deyince bir an kâğıda değil ona bakıyor, sonra okuyor.', 'acan_selim'],
      [N, 'Masada kimse kıpırdamıyor: Nevzat’ın eli bastonun başında, Kenan’ınki masanın kenarında, Hatice’nin elleri kucağında üst üste. Komiserin kalemi havada ve Dr. Aylin saatine bakmıyor.'],
      [N, 'Yan yalının hanımı börek tabağı dizinde, duvarın dibindeki sandalyesine geri dönmüş. Kimse onu çağırmadı, ama kimse göndermedi de.'],
      [N, 'İki sayfa, kalın ve sarımsı bir kâğıt; artık lavanta değil is kokuyor. Bir köşesi kararmış; Şahin’in parmağı mı değdi, ateş mi? En üstte bir tarih var: 23 Eylül 2004.'],
      [N, 'Kuzguncuk’tan döndüğü gece, Rıfat’ın ölümünden beş ay sonra. O gün babaannen mavi kapının önünde son kez, bir saat ayakta durmuştu.'],
      [N, 'O gece eve dönüp odasına çıkmış, sandığın astarını söküp mumu nişan yüzüğüyle bastırmış olmalı. Kimse duymamış; ertesi sabah herkes gibi çayını içmiş.'],
      [N, '“Ben Müzeyyen Karahanlı. Aklım başımda. Elim titremiyor. Bu kâğıdı bir sofrada, ben yaşarken açın. Ölünün vasiyeti korkaklıktır.”'],
      [N, '“Yalı kimin, diye soracaksınız. Kırk yıldır herkes soruyor. Ben söyleyeyim: benim değil.”'],
      [N, 'Babaannen elini kaldırınca okuyan duruyor.'],
      [N, 'Kimse nefes almıyor gibi. Bir saat önce komiser yangını, Şahin’i, bidonu, çakıyı okumuştu ve herkes dinlemişti; şimdi bir kadının yirmi yıllık el yazısını daha da dikkatle dinliyorlar.'],
      ['muzeyyen', 'Dur.'],
      [N, 'Komiser Tuncay ayakta, kalemi defterin üstünde. Nevzat kalkmak için bastonuna uzanıyor ve Selim babasından bir saniye önce kalkıyor.'],
      ['nevzat', 'Bu aile kâğıdı. Biz bahçenin öbür ucuna geçelim.'],
      ['komiser', 'Hanımefendi, ben yangını yazmaya geldim. Bundan sonrası da benim defterime mi?'],
      ['muzeyyen', 'Bilmiyorum Komiser Bey. Yirmi yıl önce bunu yazarken sofrada bir polis olacağını düşünmedim. Bir yangın da düşünmedim. Bir bahçe de.'],
      [N, 'Babaannen hortumu burnundan bir parmak çekip nefes alıyor ve geri takıyor. Dr. Aylin bir adım atıp duruyor.'],
      [N, 'Babaannen “Yaz Perihan” demişti ve Perihan defterini açık, kalemini hazır tutuyor, ama bu sefer kimse ona bakmıyor.', 'perihan_kaldi'],
      [N, 'Perihan masanın ucunda, telefon kulağında, kendi avukatını bekliyor; gözü kâğıtta.', 'perihan_ihbar'],
      [N, 'Perihan’ın hasır sandalyesi boş; yokuştaki topuk sesi çoktan bitti.', 'perihan_kovuldu'],
      ['muzeyyen', 'Masayı bir kere ben kurdum {evlat}. Bir daha kurmayacağım. Kim dinleyecek, kim yazacak, sen söyle.'],
      [N, 'Çaydanlık taşın üstünde tıkırdıyor ve manolyadan bir yaprak daha düşüyor. Okuyanın parmağı ikinci satırda bekliyor; bu kâğıdın geri kalanı kimin kulağına gidecek?']],
      ipucu: 'Vasiyetin kimin önünde okunduğu, yarın bu kâğıdın bir hâkimin mi, bir sofranın mı malı olacağını belirler.',
      choices: [
        { t: '“Yazın Komiser Bey. Hepsini.”', to: 'v2', set: 'vasiyet_tutanakta', guven: { muzeyyen: +1 }, toast: 'Komiser defterin yeni bir sayfasını açtı.' },
        { t: '“Yazmayın. Bu sofranın kâğıdı, devletin değil.”', to: 'v2', set: 'vasiyet_sofrada', guven: { hatice: +1 }, toast: 'Hatice çarşafın kenarını düzeltti.' },
        { t: '“Selim, otur. Nevzat Bey, siz de. Bu sofrada herkes duysun.”', to: 'v2', set: 'herkes_dinledi', guven: { selim: +1 }, toast: 'Selim oturdu. Babasının sandalyesini de çekti.' }] },

    v2: { set: 'bahce', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat', 'selim'], lines: [
      [N, 'Komiser “Vasiyet, 23 Eylül 2004” yazıp altını çiziyor ve kalemini bekletiyor.', 'vasiyet_tutanakta'],
      [N, 'Komiser defterini kapatıp kalemini cebine koyuyor ve bir adım geri çekiliyor; duyacak ama yazmayacak.', 'vasiyet_sofrada'],
      [N, 'Nevzat bir an ayakta kaldıktan sonra oturup bastonunu masaya yatırıyor. Selim oturmuyor, babasının arkasında duruyor.', 'herkes_dinledi'],
      [N, 'Nevzat’la Selim üç adım arayla manolyanın öbür yanına geçiyor, ama rüzgâr onlara doğru esiyor ve her kelime oraya da gidecek.', '!herkes_dinledi'],
      [N, '“Tapusu Rıfat’ın. 12 Kasım 1984’ten beri. Rıfat bu nisan öldü. Rıfat’ın kızı Saliha’ydı. Saliha’nın kızı Hatice. Yalı Hatice’nindir.”'],
      [N, 'Hatice kendi adını kendi sesiyle okuyor ve sesi “Hatice” kelimesinde değişmiyor. Bir tabaktan öbürüne geçer gibi sonraki satıra geçiyor.', 'acan_hatice'],
      [N, 'Bir saat önce komiserin yazdığı cümleyi şimdi yirmi yıllık bir yazı kuruyor; iki kâğıt, bir cümle.', 'aciklanan_hatice'],
      [N, 'Komiserin kaşları kalkıyor ve Selim başını Hatice’ye çeviriyor. Kenan çevirmiyor; o bunu bir mahzende, mum ışığında öğrenmişti.', '!aciklanan_hatice'],
      [N, '“Hatice’nin babası Cevdet’tir. Hatice bunu bilmiyor. Bu kâğıt açıldığında bilsin. Benden duysun. Bir mektuptan değil.”'],
      [N, 'Hatice bunu bir mektuptan, mahzende öğrendi ve sandığı açan sendin. Neden sen?'],
      [N, 'Okuyan bir an durup kâğıdı çeviriyor; arka yüzü boş. Ön yüzdeki satırlar sıkışık ve yatık, babaannen bir kere bile üstünü çizmemiş. Yirmi yıl önce hangi gece, hangi masada bu kadar emin yazmış?'],
      [N, 'Kenan başını eğiyor, Selim Hatice’ye değil kendi ellerine bakıyor, Nevzat gözlerini kapatıyor. Kırk iki yıl önce bir kâğıdın okunmasını da belki böyle dinlemişti.'],
      [N, '“Benim olan şunlar: Piyano. Defterlerim. Kandilli’deki evden payım. Bir de bu evde kırk yıl. Kırk yıl vasiyet edilmez. Sayan sayar.”'],
      [N, '“Piyanoyu Hatice’ye bırakıyorum. Çalmasın. Tozunu alsın. Ben de öyle yaptım.”'],
      [N, 'Nevzat başını kaldırıyor; vapurdan duyduğu piyano. Babaannen bir düğünde “Ben çalmam” demişti ve kırk iki yıl sonra kendi yazısı söylüyor: Çalmadı, tozunu aldı.'],
      [N, 'Piyano çimenin üstünde, kırık bacağı tuğlada; tozu yok ama isi var. Hatice ona bakmıyor.', 'kurtar_piyano'],
      [N, 'Piyano salonda, avizenin altında yandı. Okuyan bir an duruyor ve babaannen başıyla devam etmesini işaret ediyor.', '!kurtar_piyano'],
      [N, '“Defterlerimi kimse okumasın. Yakın.”'],
      [N, 'Babaannen bu satırda gözlüğünü çıkarıp siliyor ama takmıyor, elinde tutuyor; sanki satırı görmek değil, yalnızca duymak istiyor.'],
      [N, 'Ateşten senin çıkardığın üç defter masanın ucunda. Babaannen önce deftere, sonra sana bakıyor ve dudağının kenarı kıpırdıyor.', 'kurtar_gunluk'],
      [N, 'Defterler yandı ve babaannenin istediği oldu; senin elinle değil, Şahin’in çakmağıyla.', '!kurtar_gunluk'],
      [N, '“Kandilli’deki payımı Kenan’a bırakıyorum. Kenan bir gün bir şey batıracak. Dedesinin elleri onda. O gün bu pay ona yetsin. Yetmezse yetmesin. Kimseden istemesin.”'],
      [N, 'Kenan masanın kenarını bırakıyor. Yirmi yıl önce yazılmış; Kenan o zaman bir şirketin adını bile bilmiyordu.'],
      [N, 'Kenan’ın elleri masanın altına inip dizinin üstünde birbirini buluyor. Babaannen ona bakmıyor; bakmaması bir şey söylüyor ve ne söylediğini Kenan biliyor.'],
      [N, 'Bir saat önce Kenan borcunu ayakta, komisere yazdırdı; babaannen yirmi yıl önce oturarak yazmış.', 'aciklanan_kenan'],
      [N, '“Sofrada bir sandalye boş kalsın. Rıfat’ın. Kırk yıl bu evin sofrasına oturmadı. Önüne bir tabak koyun. Yemesin. Otursun.”'],
      [N, 'Herkes masanın ucundaki boş sandalyeye dönüyor. Önündeki tabağı ve bardağı Hatice sabah, kimseye sormadan koydu.'],
      [N, 'Komşunun hasır sandalyelerinden biri; kısa ayağının altına katlanmış bir gazete sıkıştırılmış. Tabağın yanında bir çatal bile var ve bardaktaki çay kimse dokunmadan soğumuş.'],
      [N, 'Kenan sandalyeye uzanıyor; belki kaldıracak, belki düzeltecek, ama elini yarı yolda geri çekiyor.'],
      [N, '“Nevzat Arslan’a. Kâğıdımı her eylül istedim. Bir eylül istemezsem ya ölmüşümdür ya artık istemiyorumdur. İkisinde de getir. Bir sofraya koy. Masayı kimin kurdurduğunu ben söyleyeyim. Ben söyleyemezsem sen söyle.”'],
      [N, 'Dün akşam Nevzat eşikte, kâğıt elindeydi. Mektup gelmemişti ve kimse ona bu satırı okumamıştı.'],
      [N, 'Babaannen o kâğıdı bir saat önce kendi sesiyle okudu; yirmi yıl önce de bunu istemiş.', 'aciklanan_muzeyyen'],
      [N, 'Nevzat bir saat önce, oturarak söyledi; yirmi yıl önce ondan istenen şeyi, istendiğini bilmeden.', 'aciklanan_nevzat'],
      [N, '“En küçük torunuma. İkinci kâğıt bu zarfta değil. Mahzende, sandığın ikinci dibinde. Sandığı sana açtıracağım. Mektubu sen bulacaksın. Ondan sonra bunu oku. Tek başına.”'],
      [N, '“M.K.”'],
      [N, 'Babaannen gözlüğünü yeniden takıp masadakilere tek tek bakıyor: Kenan’a, Hatice’ye, Nevzat’a, Selim’e, sana. En son boş sandalyeye bakıyor ve orada kalıyor.'],
      ['muzeyyen', 'Yirmi yıl önce yazdım. Bir kelimesini değiştirmezdim. Bir tek şunu bilmiyordum: bu sofra bahçede kurulacak. Bilseydim bir satır daha yazardım. Hava soğuk olursa şal getirin diye.'],
      [N, 'Okuyan kâğıdı çarşafa bırakıyor; sayfanın altı boş. Kimse konuşmuyor. Yan yalının duvarında bir kedi yürüyor, duruyor, dönüp gidiyor.'],
      [N, 'Komşu hanım börek tabağını duvarın üstüne bırakıp sandalyesiyle içeri giriyor. Bazı şeyleri bir komşu duymamalı; duydu ama.'],
      [N, 'O mahzene dört gün önce, Hatice’nin fenerinin ardından indin. Babaannen “Sandığı {ad} açsın” demişti; buna yirmi yıl önce mi karar vermişti?']],
      next: 'v3' },

    v3: { set: 'bahce', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat'], lines: [
      ['nevzat', 'Ben bunu okumadım.'],
      ['muzeyyen', 'Biliyorum. Okusaydın gelmezdin. Senin de gururun var.'],
      ['nevzat', 'Mektup gelmedi. Ölmüş müdür, istemiyor mudur, bilmedim. İkisinde de geldim.'],
      [N, 'Babaannen bir sofranın, kırk iki yılın iki ucundan Nevzat’a uzun uzun bakıyor. O bakışta ne öfke var ne af; bir hesabın son satırına bakan bir göz.'],
      ['muzeyyen', 'Üçüncüsünü yazmamışım. Hastane.'],
      [N, 'Nevzat gülmüyor. Bastonunun başını avucunda bir tur çevirip durduruyor.'],
      ['nevzat', 'Yirmi yıl önce yazmışsın. Kırk iki yıl her eylül “geri ver” dedin. Yirmi yıl da ölünce getirmemi istedin. Ben ikisini de yaptım. Birini bilerek, birini bilmeden.'],
      ['muzeyyen', 'Hep öyle yaptın Nevzat. Yarısını bilerek.'],
      [N, 'Selim babasına bakıyor, Nevzat ise oğluna değil; çatlak tabağındaki ekmeği bir kere daha koparıyor ve yine yemiyor.'],
      [N, 'Kenan kâğıdı okuyanın önünden alıp Kandilli satırına bir daha bakıyor. Parmağını altından, bir çizgi çeker gibi geçiriyor ama çizmiyor ve kâğıdı yerine bırakıyor.'],
      [N, 'Kırk üçüncü mor zarf ceketinin cebinde. Nevzat’ın gözü bir an cebine kayıyor; lavantayı duyuyor mu?', 'miras_mektup'],
      [N, 'Babaannen sana dönüyor.'],
      ['muzeyyen', 'Sandığı sana Hatice açtırdı. Ben söyledim ona. O gece. Kendi ağzımla söyleyemedim. Bir kâğıt bulsun istedim. Korkaklık. Yazdığım kâğıtta da yazıyor.'],
      [N, 'O gece mektubu mumun alevine sen tuttun ve babaannenin yirmi yıl hazırladığı kâğıt bir dakikada kül oldu. Hatice onu bir kere okumuş ve ezberlemişti.', 'kagit_kul'],
      [N, 'Mektup dört gündür ceketinin iç cebinde ve kenarları yumuşamış.', 'kagit_sende'],
      [N, 'Mektup Hatice’de; dört gündür onu göğsünde taşıyor.', 'kagit_haticede'],
      [N, 'Selim masanın öbür ucunda ağzını açıp kapatıyor ve babasına bakıyor. Nevzat başını sallamıyor ve Selim yine de konuşmuyor; bu sofrada sözü olmayan bir tek o.'],
      [N, 'Hatice kalkıyor.'],
      [N, 'Kapıya yakın köşedeki Rıfat’ın taburesinden kalkarken taburenin bacağı çimene bir kere takılıyor.', 'hatice_secti'],
      [N, 'Babaannenin sağından kalkıyor ve babaannenin eli masanın üstünde, onun elinden bir karış uzakta kalıyor.', 'hatice_sagda'],
      [N, 'Babaannenin tam karşısından, masanın öbür ucundan kalkıyor; arada beş tabak ve kırk yıl.', 'hatice_karsida'],
      [N, 'Masanın ucundaki boş sandalyenin arkasına geçip elini arkalığına koyuyor ve kısa ayağın altındaki gazeteyi ayağıyla düzeltiyor; sandalye artık sallanmıyor.'],
      ['hatice', 'Her sofrada koydum Hanımım. Kırk yıl. Mutfakta. Kendi masama. Bir tabak. Bir bardak. Kimse görmedi.'],
      ['muzeyyen', 'Ben gördüm.'],
      [N, 'Hatice babaannene bakıyor ve babaannen gözünü indirmiyor. Kırk yıl aynı mutfakta, aynı tabaklar, aynı bardak: Hatice o fazladan tabağı her akşam koydu, babaannen mutfağın kapısından geçerken her akşam gördü ve ikisi de bir şey demedi.'],
      ['hatice', 'Neden demediniz?'],
      ['muzeyyen', 'Sen neden koydun?'],
      [N, 'Hatice cevap vermiyor, babaannen de beklemiyor; kırk yıllık bir soruya kırk yıllık bir soruyla cevap verilmiş. Masada kimse çatalını oynatmıyor.'],
      [N, 'Hatice elini sandalyeden çekiyor ve önlüğü olmadığı hâlde elini önlüğün olacağı yerde kuruluyor. Sonra arkasını dönüyor.'],
      [N, 'Kulübeye doğru ne hızlı ne yavaş, kırk yıllık adımlarıyla yürüyor. Yolda çaydanlığı taşın üstünden alıyor; bezi hep cebinde olduğu için elini yakmıyor.'],
      [N, 'Kulübenin kapısında duruyor ama dönmüyor. Rıfat’ın sıkışan kapısını itmek yerine kaldırarak açıyor, giriyor ve kapı aralık kalıyor.'],
      [N, 'Komiser defterine bakıyor ama yazacak bir şey yok. Dr. Aylin bir adım atınca babaannen başını sallıyor; kimse peşinden gitmesin mi demek, biri gitsin mi?'],
      [N, 'Kenan sana, babaannen Hatice’nin sırtına bakıyor ve kimse kalkmıyor. Kim kalkacak?']],
      ipucu: 'Bu öğleden sonra kimin yanında durduğun, akşam kimin kapısının sana açık olacağını değiştirir.',
      choices: [
        { t: 'Hatice’nin peşinden git.', to: 'v4', set: 'hatice_pesinde', guven: { hatice: +1 }, toast: 'Hatice ayak sesini duydu. Durmadı. Ama yavaşladı.' },
        { t: 'Kal. Babaannenin yanındaki boş yere otur.', to: 'v4', set: 'sofrada_kaldin', guven: { muzeyyen: +1 }, toast: 'Babaannen elini masada sana doğru kaydırdı.' },
        { t: '“Ağabey. Halana sen git.”', to: 'v4', set: 'kenan_halaya', guven: { kenan: +1 }, toast: 'Kenan paltosunu sandalyede bıraktı.' }] },

    v4: { set: 'bahce', mood: 'bahce', on: ['muzeyyen', 'hatice', 'kenan', 'doktor'], lines: [
      [N, 'Hatice kulübenin önünde bir kovada bardakları yıkıyor. Sen yaklaşınca kurulaman için bir bez uzatıyor ve bir şey demiyor; o yıkıyor, sen kuruluyorsun.', 'hatice_pesinde'],
      ['hatice', 'Kırk yıl “Hatice” dedi bana. Bir kere “kızım” demedi. Ben de “Hanımım” dedim. Ödeştik.', 'hatice_pesinde'],
      [N, 'Temiz bardaklardan birini kovaya geri bırakıp bir daha yıkıyor.', 'hatice_pesinde'],
      [N, 'Babaannenin yanına, boş sandalyeyle arasına oturuyorsun. Babaannen soğuk elini senin elinin üstüne koyuyor ve bırakmıyor.', 'sofrada_kaldin'],
      ['muzeyyen', 'Yürüyüşüne bak. Kırk yıldır aynı. Hiç koşmadı bu kız. Bir kere bile.', 'sofrada_kaldin'],
      [N, 'Kenan çimenin ortasında bir süre durduktan sonra yürüyüp kulübenin önünde kovayı Hatice’nin elinden alıyor ve Hatice bırakıyor. Uzaktan ikisi, kimsenin konuşmadığı bir resim gibi.', 'kenan_halaya'],
      [N, 'Kenan dönünce paltosunu sandalyeden alıyor ama giymeyip kolunda tutuyor. “Su taşıdık” diyor, başka bir şey demiyor.', 'kenan_halaya'],
      [N, 'Sofra dağılıyor. Komiser defterini cebine koyup telsizi cızırdayarak yokuşa iniyor. Selim babasının kolunu tutmadan yanında yürüyor; Nevzat bahçe kapısının direğinde bir kere durup yalıya bakıyor ve arabaya biniyor. Araba kalkmıyor, yokuşun dibinde bekliyor.'],
      [N, 'Perihan kalkıp gitmiş ama kalemi defterin üstünde kalmış ve almaya geri dönmüyor.', 'perihan_kaldi'],
      [N, 'Tabaklar toplanmıyor. Ekmek çarşafın ortasında, zeytin çekirdekleri bir tabağın kenarında, babaannenin kırk yıldır dizdiği gibi sıra sıra.'],
      [N, 'Saat üç. Dr. Aylin artık saatine bakmıyor; babaannenin yanına çömelip oksijen tüpünün göstergesine dokunuyor.'],
      ['doktor', 'Bir buçuk saat dedik Hanımefendi. Üç saat oldu. Ambulans yokuşun dibinde. Şoför iki kere aradı.'],
      ['muzeyyen', 'Bu gece burada kalacağım.'],
      ['doktor', 'Burada ev yok. Çatı yok. Tüp altı saat gider.'],
      ['muzeyyen', 'Kulübe var. Rıfat yirmi yıl o kulübede yattı. Çatısı akmadı.'],
      [N, 'Kenan doktora, doktor sana bakıyor. Babaannen kimseye bakmıyor; kendi evinin kara pencerelerine bakıyor.'],
      ['kenan', 'Babaanne. Kalbin.'],
      ['muzeyyen', 'Kalbim seksen iki yıllık. Bu evin duvarlarından genç. Duvarlar ayakta.'],
      ['doktor', 'Duvarlar ilaç almıyor Hanımefendi.'],
      ['muzeyyen', 'Ben de almayacağım. Bir gece. Sabah çay içeceğim. Hatice demleyecek. Sofraya oturacağım. Sonra nereye isterseniz.'],
      [N, 'Babaannen “Hatice demleyecek” derken aralık duran kulübe kapısına bakıyor. İçeriden önce hiç ses gelmiyor, sonra bir bardağın kovaya bırakılışı duyuluyor ve babaannen kendi kendine başını bir kere sallıyor.'],
      [N, 'Dr. Aylin bir şey diyecekken vazgeçip tüpün göstergesine bir daha bakıyor; parmakları dizinin üstünde bir şey hesaplıyor.'],
      [N, 'Yan yalının hanımı duvarın üstünden, kimse istemediği hâlde bir battaniye uzatıyor. Kimse almıyor da ve battaniye duvarın üstünde kalıyor.'],
      [N, 'Babaannen önce battaniyeye, sonra Rıfat’ın kulübesine bakıyor: yirmi yıl bir bahçıvanın uyuduğu, kırk yıl kimsenin girmediği oda. Kendisi hiç girmedi mi? Bir kere girdi, kâğıdı götürdüğü gün.'],
      [N, 'Dr. Aylin kalkıp sana eğiliyor ve sesini alçaltıyor: “Bir gece. Kalırsa bir gece. Sabah ne olacağını bilemem. Dönerse de bilemem. Ama dönerse ben bakarım.”'],
      [N, 'Babaannenin bu gece nerede uyuyacağına sen mi karar vereceksin?']],
      ipucu: 'Babaannenin bu geceyi nerede geçireceği, sabah sofrasında kimlerin oturacağını değiştirir.',
      choices: [
        { t: '“Kalsın. Kulübede. Tüpü ben taşırım.”', to: 'y1', set: 'babaanne_kaldi', guven: { muzeyyen: +1 }, toast: 'Babaannen gözlüğünü çıkarıp sildi.' },
        { t: '“Dönsün. Yarın sabah çaya yine getiririz.”', to: 'y1', set: 'babaanne_dondu', guven: { kenan: +1, muzeyyen: -1 }, toast: 'Babaannen “Yarın” dedi. Bir kere.' },
        { t: '“Hatice’ye sorun. Kırk yıl onun başında o durdu.”', to: 'y1', set: 'hatice_sorsun', guven: { hatice: +1 }, toast: 'Hatice kulübenin kapısında durdu. Düşündü.' }] },

    // ---------- Yanmış yalının içi, öğleden sonra ----------
    y1: { set: 'yali', bolum: 'Yalının içi · 16.10', mood: 'gece', on: ['komiser', 'memur', 'hatice', 'kenan'], lines: [
      [N, 'Babaannen kulübenin sedirinde, tüp yanında; battaniye duvardan alınmış ve kapı aralık.', 'babaanne_kaldi'],
      [N, 'Ambulans yokuşun dibinden ağır ağır kalkıyor. Babaannen camdan bakmıyor, Dr. Aylin bakıyor.', 'babaanne_dondu'],
      [N, 'Hatice bir süre kulübenin kapısında durduktan sonra “Kalsın” diyor. “Ben başındayım.” Doktorun verdiği kartı önlüğünün olmadığı yere, cebine koyuyor.', 'hatice_sorsun'],
      [N, 'Komiser telsizini kapatmış, yokuştan geri çıkıp sarı şeridi kaldırıyor: “Bir saat. Ben yanınızdayım. Hiçbir şeye dokunmayın. Dokunursanız bana söyleyin.”'],
      ['komiser', 'Vasiyette bir mahzen geçti. Mahzen sağlam. Ama önce yukarıdan geçeceksiniz. Yukarısı sağlam değil.'],
      [N, 'Ön kapı yok, menteşeleri duruyor. Holün tavanı yok; yukarıda gökyüzü, aşağıda kara su birikintileri ve havada biten yarım bir merdiven. Basamakların ucunda bir zamanlar kırmızı olan, kıvrılmış, kömürleşmiş bir halı parçası.'],
      [N, 'Ayakkabının altında cam çıtırdıyor. Konsolun yeri duvarda açık renkli bir dikdörtgen; gümüş tepsi de mektup açacağı da yok. Ekmek bıçağı şimdi bahçede, bir tabağın kenarında.'],
      [N, 'Duvarlarda resimlerin yerleri kalmış ve en büyüğü dedenin portresininki; dört çividen biri eğrilmiş.'],
      [N, 'Askı duvarda ama çivisi boş; Kenan’ın kırmızı başlıklı anahtarı bir poşette, karakolda.'],
      [N, 'Merdivenin altında, ateşin ulaşmadığı bir köşede bir terlik duruyor. Babaanneninkileri Hatice gece almıştı; bu, Kenan’ın çocukluğundan kalma, kenarı kemirilmiş terlik. Kenan görüyor ama almıyor.'],
      [N, 'Mutfağın kapısından elinde kırmızı bir dosyayla, topuzlu bir kadın giriyor: icra memuru Nurten Hanım. Ayakkabılarını sıyırmamak için duvarın dibinden yürüyor.'],
      ['memur', 'Kusura bakmayın. Kapıdan girdim. Kapı yoktu.'],
      ['komiser', 'Burası olay yeri Nurten Hanım.'],
      ['memur', 'Biliyorum Komiser Bey. Ben de olay yeri gibi bir dosya getirdim.'],
      [N, 'Dosyayı mutfağın sağlam tezgâhına açıyor: banka, takip, tahliye, beş gün.'],
      [N, 'Tezgâhın yarısı ayakta, öbür yarısı ocağın arkasıyla birlikte kara bir oyuk. Nurten Hanım kâğıtlarını oyuğun tarafına koymuyor ve kenarlarını eliyle düzeltiyor.'],
      ['memur', 'Ben bu evde tespit yaptım. Önceki akşam. Hangi oda kimin, yazdım. Piyano, portre, yemek takımı, gümüşler. Şimdi hangisini yazayım? Yazacak oda kalmadı.'],
      [N, 'Hatice elinde bir kova suyla mutfağın arka kapısından giriyor ve tezgâhın sağlam yarısını, memurun dosyasının çevresini, dosyaya dokunmadan siliyor.'],
      ['memur', 'Ev olay yeri. Olay yerinden kimseyi çıkarmam. Ama dosya yürüyor. Banka beş gün sonra bir anahtar ister. Anahtar teslim edecek kapı da yok, onu da yazarım.'],
      ['komiser', 'Benim raporum ev olay yeri diyor. Sizin dosyanız ev boşaltılsın diyor. Hangisi önce gelir?'],
      ['memur', 'Hangisini önce hâkim okursa. Kırk yıldır öyle.'],
      [N, 'Nurten Hanım kırmızı dosyadan bankanın avukatının dilekçesini çıkarıyor; bir satırın altı çizilmiş: “Borçlu malik.” Kalemin ucuyla satıra vuruyor: “Borçlu malik kim? Benim kâğıdımda bir ölü. Ölüden borç istenir mi?”'],
      ['memur', 'İpotek ölü bir adamın vekâletiyle konmuş. Bunu herkes biliyor artık. Bilmek yetmez. Bir hâkimin “dur” demesi lazım. Dilekçe bugün girerse hâkim yarın bakar.'],
      [N, 'Telefonundaki akit tablosu fotoğrafında malik vekili Perihan Sayar, tarih, imza ve mühür var. Memur ekrana eğilip “Bunu ekleriz” diyor.', 'suret_alindi'],
      [N, 'Vekâlet itirazı zaten tespit tutanağında ve memur onu kendi el yazısıyla hatırlıyor. “Ben yazmıştım” diyor. “O akşam. Kimse dinlemedi.”', 'ipotek_tutanakta'],
      [N, 'Tapunun aslı, malik hanesinde Rıfat, ceketinin iç cebinde. Memur ona bakınca ilk kez gülümsüyor: “Kâğıt yanmamış.”', 'kurtar_tapu'],
      [N, 'Tapunun aslı yandı ama memur omuz silkiyor: “Kâğıt yanar. Kayıt Beşiktaş’ta. Ben ondan çıkarırım.”', '!kurtar_tapu'],
      [N, 'Komiserin defterinde bugünün vasiyeti var. “Bir suret veririm” diyor. “Hâkim okusun.”', 'vasiyet_tutanakta'],
      ['memur', 'Dilekçeyi kim imzalayacak? Benim kâğıdımda bir imza yeri var. Bir tane. Malik ölü. Mirasçı canlı. Zilyet canlı. Bir de bütün bunlara sebep olan kâğıt var. Hâkim hangisini önce okursa o.'],
      [N, 'Kenan holde, merdivenin altında, havada biten basamaklara bakıyor. Çocukken o tırabzandan kayardı; babaannen kızar, Rıfat aşağıda tutardı.'],
      [N, 'Hatice kovayı yere bırakmıyor, Kenan gözünü merdivenden ayırmıyor ve memurun kalemi tezgâhın üstünde. Kime uzatılacak?']],
      ipucu: 'Dilekçedeki imza, bu evin bir hâkimin önünde kimin sesiyle konuşacağını belirler. Kimi öne çıkarırsan, o bu evin yükünü biraz daha omzunda hissedecek.',
      choices: [
        { t: '“Hatice imzalasın. Malik o.”', to: 'y2', set: 'hatice_imzaladi', guven: { hatice: +1 }, toast: 'Hatice kovayı yere bıraktı. Ellerini eteğine sildi.' },
        { t: '“Perihan Hanım’ın vekâleti dilekçenin ilk satırına yazılsın. Kenan’ın fotoğraflarıyla.”', to: 'y2', set: 'perihan_dilekcede', guven: { kenan: +1 }, toast: 'Kenan başını kaldırdı. Üç taksit boşa gitmemişti.' },
        { t: '“Babaannem imzalasın. Kırk yıl bu evde oturan o.”', to: 'y2', set: 'babaanne_itiraz', guven: { muzeyyen: +1 }, toast: 'Memur dosyaya “zilyet” yazdı. Altını çizdi.' }] },

    y2: { set: 'yali', mood: 'gece', on: ['kenan', 'komiser', 'hatice'], lines: [
      [N, 'Hatice tezgâha gelip kalemi alıyor ve yalnızca adını yazıyor; soyadının yerinde kalem bir an duruyor, sonra devam ediyor. Memur, görmezden gelmeyi bilen biri olarak bakmıyor.', 'hatice_imzaladi'],
      [N, 'Hatice imzayı atıp kalemi kapatıyor. “Kırk yıl bu evin tabaklarını saydım” diyor. “Şimdi de kâğıtlarını.”', 'hatice_imzaladi'],
      [N, 'Kenan telefonundan on dört gecenin fotoğraflarını, otel lobisini, sırtı boş klasörü gösteriyor ve memur bir bir sayıyor. “Bunlar pahalı fotoğraflar” diyor; Kenan “Üç taksit” diyor.', 'perihan_dilekcede'],
      [N, 'Mont astarındaki ıslak, kenarları kıvrık fotoğrafları da memur dosyaya koyuyor.', 'foto_sakli'],
      [N, 'Memur babaannenin imzasını almaya gidip elinde kâğıtla dönüyor. “Titrek ama okunuyor” diyor. “Kırk yıllık zilyet. Hâkim sever.”', 'babaanne_itiraz'],
      [N, 'Memur dosyanın bir kopyasını hastaneye de bırakacak. “Hanımefendi okusun” diyor. “Ben gece yarısına kadar çalışırım. İcra hiç uyumaz.”', 'babaanne_dondu'],
      [N, 'Memur gidiyor. Komiser kapı olmayan kapıda saatine bakıyor; yarım saat kaldı.'],
      [N, 'Salon, ya da salondan kalan: tavan yok, ortada düşmüş, yamulmuş ve bir kolu parkeye saplanmış avize.'],
      [N, 'Kenan avizenin yanına çömelip kararmış mum yuvalarını dudakları kıpırdayarak sayıyor.'],
      ['kenan', 'Kırk sekiz. Nevzat Bey doğru saymış.'],
      [N, 'Kenan bir mum yuvasını parmağıyla temizleyince altından parlayan pirinç çıkıyor; bir tane parlak, kırk yedisi kara.'],
      ['kenan', 'Çocukken yılbaşında hepsini yakardık. Rıfat merdivenle çıkardı, tek tek. Babaannem aşağıdan sayardı. Bir tanesi hep sönerdi. Hangisi olduğunu hiç bulamazdık.'],
      [N, 'Kenan avizenin düştüğü yerde çökmüş parkeye ve altındaki mahzenin tavanına bakıyor. Ev katman katman: sofra, salon, mahzen. Ateş ilk ikisini aldı, üçüncüsü bekliyor.'],
      [N, 'Kenan ayağa kalkıp ellerini başkasının paltosunun ceplerine sokuyor, sonra çıkarıyor.'],
      [N, 'Salonun köşesinde, piyanonun durduğu yerde parkenin rengi açık ve dört tekerlek izi var. Kenan oraya, sonra iskelenin göründüğü pencere oyuğuna bakıyor.'],
      ['kenan', 'Bekir o gün şurada oturuyordu. Babaannemin sandalyesinde. Senedi dizinde tuttu, piyanoyu, portreyi, gümüşleri tek tek saydı. Ben ayakta dinledim. Sekiz ay önce okumadan imzaladığım kâğıdı o gün ilk kez dinledim. Okusaydım ne değişirdi?'],
      ['kenan', 'İpotek düşerse ev kurtulur. Borç kurtulmaz. Banka parayı şirketten ister. Şirket benim. Bir de Bekir’in senedi. Teminat yandı. Sigorta düştü. Senet duruyor.'],
      ['komiser', 'Bekir içeride. Tefecilik suç. Ama o senet bir kâğıt. Bir avukat bulur. Bulur.'],
      [N, 'Komiser kapı olmayan kapıdan dışarı bakıyor; bahçede Hatice kulübenin önünde kovayı boşaltıyor ve su çimene yayılıyor. Komiser bir şey diyecek gibi olup vazgeçiyor; yarım saat yirmi dakikaya iniyor.'],
      ['kenan', 'Kandilli. Babaannem yirmi yıl önce biliyormuş. Ben batıracağım diye yazmış. Haklı çıkmak için mi yazdı, beni kurtarmak için mi?'],
      [N, 'O gün Bekir’e “Borç bende” demiştin ve senin adın da o defterde. Kenan sana bakıyor; bunu unutmamış.', 'borc_sende'],
      [N, 'Kenan bugün öğlen sofrada borcunu söylediğinde Nevzat “Ben öderim” demiş, babaannen “Bu sefer olmaz” demişti. Teklifin masada mı kaldığını, gittiğini mi kimse bilmiyor.', 'aciklanan_kenan'],
      [N, 'Rıfat’ın yirmi yıl, iki yüz kırk taksitlik ödeme defteri ceketinde. Kenan defteri görüyor ve gözünü kaçırmıyor.', 'odeme_defteri'],
      [N, 'Kenan avizenin kolunu bir kere daha tutunca pirinç ellerini karartıyor. Kararan avucunu paltoya, başkasının paltosuna siliyor, sonra fark edip elini indiriyor.'],
      ['kenan', 'Nevzat Bey sabah aradı. Öğlenden önce. “Kâğıtsız” dedi. “Senet istemem. Faiz istemem.” Kırk iki yıl kâğıt biriktiren adam.'],
      [N, 'Kenan avizenin kolunu ne çekiyor ne bırakıyor. Bu borcu kim taşıyacak?']],
      ipucu: 'Kenan’ın borcunu kimin parası kapatırsa, Kenan o kapıya bir daha başka gözle bakacak. Bazı paralar borcu kapatır, bazıları yeni bir kapı açar.',
      choices: [
        { t: '“Kandilli payını al. Babaannen senin için ayırmış.”', to: 'm1', set: 'kandilli_kenan', guven: { muzeyyen: +1 }, toast: 'Kenan avizenin kolunu bıraktı.' },
        { t: '“Nevzat Bey’in parasını al. Kâğıtsızsa kâğıtsız.”', to: 'm1', set: 'nevzat_parasi', guven: { kenan: +1, hatice: -1 }, toast: 'Hatice mutfakta bir bardağı fazla sert bıraktı.' },
        { t: '“Yarısı benim. Senedin altına ben de imza atarım.”', to: 'm1', set: 'borc_yari', guven: { kenan: +1 }, toast: 'Kenan güldü. Üç gündür ilk kez.' }] },

    // ---------- Mahzen: ikinci kâğıt ----------
    m1: { set: 'mahzen', bolum: 'Mahzen · 18.00', mood: 'gece', on: [], lines: [
      [N, 'Kenan Kandilli’yi sormak için babaannesini aramaya gidiyor ve kapı olmayan kapıdan çıkarken başını eğiyor.', 'kandilli_kenan'],
      [N, 'Kenan telefonu kulağına götürüyor; Nevzat’ın numarası çalıyor ve Kenan kapatmıyor.', 'nevzat_parasi'],
      [N, 'Kenan cebinden çıkardığı kalemle avizenin yanındaki kara toza bir şey yazıp siliyor. “Yarın” diyor. “Bekir’in avukatına birlikte.”', 'borc_yari'],
      [N, 'Komiser mutfağın altındaki taş basamaklara açılan mahzen kapısını açıyor. Elektrik olmadığı için elindeki feneri sana uzatıyor ve kendisi yukarıda kalıyor.'],
      ['komiser', 'Vasiyet tek başına dedi. Ben buradayım. Bağırırsanız gelirim.'],
      [N, 'Basamaklar soğuk; ateş buraya inmemiş, yalnızca kokusu inmiş. Taş, rutubet, eski şarap ve is.'],
      [N, 'Fenerin ışığı duvarlarda geziniyor: şarap rafları, boş şişeler, bir köşede Kenan’ın eski bisikleti, öbüründe kimin olduğunu bilmediğin küçük bir sandal küreği. Mahzen kırk yıl kimsenin atmadığı şeylerle dolu.'],
      [N, 'Sandık, dört gün önce açtığın gibi yerinde ve kapağı kapalı. Arkasında, duvara gömülü paslı demir kapı duruyor.'],
      [N, 'Sandığın üstünde toz yok; biri silmiş. Dört günde bir mahzene kim iner? Hatice, belki dün gece, belki bu sabah çaydan önce; toz silmek onun dua etme biçimi.'],
      [N, 'Boynundaki pirinç anahtar kilide uyuyor ve çeviriyorsun. Hatice o gece “Benim elim titriyor” demişti; bu sefer senin elin titremiyor.', 'anahtar'],
      [N, 'Kilit o geceden beri kilitlemiyor ve kapak kendiliğinden kalkıyor.', '!anahtar'],
      [N, 'İçeride mücevher kutuları, eski faturalar ve babanın nüfus kâğıdı var; tapunun ve mektubun durduğu yer boş.'],
      [N, 'Sandığın dibine vurunca boş bir ses geliyor. Kenardaki çivisiz tahtaya tırnağını sokup kaldırıyorsun; denizci bir dedenin yaptırdığı sandık bu ve denizciler her şeyi iki kat saklar.'],
      [N, 'İkinci dipte kalın, mavi damgalı bir noter kâğıdı ve üstüne iğnelenmiş, babaannenin yazısıyla bu sefer kısa tutulmuş bir sayfa var.'],
      [N, 'Feneri sandığın kenarına yaslayınca ışık kâğıda düşüyor. Yukarıdan komiserin öksürüğü geliyor, sonra hiçbir ses. Dört gün önce Kenan merdivenin son basamağında durmuştu; şimdi basamaklar boş.'],
      [N, '“Sandığı açtın. Mektubu okudun. Cevdet ‘Müzeyyen bilmez’ yazmış. Bildim. Hep bildim. Kırk yıl onun için bilmez kaldım.”'],
      [N, '“Mart 1986. Hatice bir tabak kırdı. Ertesi hafta Beyoğlu’nda bir notere gittim. Hatice’yi evlat edinmek için kâğıt yazdırdım. Kızım olsun diye. Adım onun olsun diye. İmzaladım.”'],
      [N, 'Noter kâğıdını açıyorsun. Evlat edinen: Müzeyyen Karahanlı, yatık ve sert imzasıyla. Evlat edinilen: Hatice, hanesi boş. Altındaki “Ailesinin rızası” hanesi de boş.'],
      [N, 'İmza dört gün önce sofrada gördüğünle, vasiyetin altındakiyle aynı; kırk yılda tek bir harfi değişmemiş. Bir kadın bir kere imza atmayı öğrenmiş ve bir daha başka türlü atmamış.'],
      [N, '“Kulübeye götürdüm. Rıfat okudu. Yırtmadı. Geri verdi. ‘Hanım’ dedi. ‘Kızım kimsenin evlatlığı olmaz. Bu evin kızıysa kendi ayağıyla olur. Kâğıtla olursa kâğıt bir gün yırtılır.’”'],
      [N, '“Kâğıdı buraya koydum. Kırk yıl ‘Hatice’ dedim. ‘Kızım’ demedim. Herkes kibrimden sandı. Rıfat’ın sözüydü. Ben de kibrimi o söze kılıf yaptım. İkisi de doğru.”'],
      [N, '“Bu kâğıdı ne yapacağını ben bilmem. Hatice’ye hiç sorulmadı. Sen sor ya da sorma. M.K.”'],
      [N, 'Fenerin ışığı titriyor; senin elin değil, pil.'],
      [N, 'Noter kâğıdının tarihi 17 Mart 1986, tabağın kırıldığı haftanın sonu. Kenarında bir bardak dibi izi var; biri bu kâğıdı bir masaya koymuş, üstüne çayını bırakmış ve kaldırmayı unutmuş.'],
      [N, 'Kulübedeki masa, Rıfat’ın masası; bugün öğlen üstünde çarşaf vardı, kırk yıl önce bu kâğıt. Kızını vermeyen bir adam, okurken bardağını nereye koyduğuna bakmamış.'],
      [N, 'Dört gündür kırk yıllık bir kibrin ortasında durduğunu sanıyordun: “Affedemedim ama gönderemedim” diyen bir kadın, kocasının kızını kalfa yapan bir hanım. Şimdi elinde imzalı bir kâğıt var ve reddeden o değildi.'],
      [N, 'Kırk yıl “Hatice” dedi, bir mutfakta “Bu evin tabağı senin tabağın” dedi, bayramlarda lavanta kokulu mendiller verdi. Hatice hiçbirini kullanmadı; çekmecesinde durdular ve yandılar.'],
      [N, 'Rıfat ölünce babaannen bu kâğıdı Hatice’ye neden vermedi? Vekâlet ölümle biter; peki söz?'],
      [N, 'Bir de sen varsın. Sandığı sana açtırdı, mektubu sana buldurdu, bu kâğıdı sana okuttu ve kırk yıllık bir sırrı torununa devretti. Devretmek mi bu, yüklemek mi?'],
      [N, 'Demir kapının ardından dört gün önce kulağını dayadığında duyduğun uğultu geliyor; su gibi ya da çok eski bir motor gibi. Yangından sonra daha mı yüksek?', 'demir_kapi'],
      [N, 'Noter kâğıdıyla babaannenin notunu üst üste koyuyorsun; ikisi de avucunun içinde, hafif. Bu hafiflikte bir şey kırk yıl bir sandığın dibinde durmuş ve bir evin bütün ağırlığını taşımış.'],
      [N, 'Merdivenden komiserinkine benzemeyen, taşları bilen, düz ayakkabılı ayak sesleri geliyor. Hatice elinde bir fenerle son basamakta durup elindeki kâğıda bakıyor. Neyi gördü?']],
      route: [['!anahtar', 'm2'], ['demir_kapi', 'm2k'], ['', 'm2']] },

    m2: { set: 'mahzen', mood: 'gece', on: ['hatice'], lines: [
      ['hatice', 'Komiser Bey merdivenin başında. “Tek başına” dedi. Ben yine de indim. Kimse bana inme demedi.'],
      [N, 'Kâğıt elinde ve mavi damga fenerin ışığında parlıyor. Hatice bir adım daha atmadan bekliyor.']],
      ipucu: 'Bu kâğıdın gideceği el, Hatice’nin bu eve bundan sonra nasıl bakacağını değiştirir. Bazı kâğıtlar okununca küçülür, bazıları büyür.',
      choices: [
        { t: 'Kâğıdı Hatice’ye uzat. “Oku.”', to: 'i1', set: 'evlatlik_haticeye', guven: { hatice: +1 }, toast: 'Hatice feneri basamağa bıraktı. İki eliyle aldı.' },
        { t: 'Kâğıdı katla. “Önce babaanneme götüreceğim. İmza onun.”', to: 'i1', set: 'evlatlik_babaanne', guven: { muzeyyen: +1 }, toast: 'Hatice kenara çekildi. Merdiveni sana bıraktı.' },
        { t: 'Kâğıdı ikinci dibe geri koy. Tahtayı kapat.', to: 'i1', set: 'evlatlik_sandikta', toast: 'Tahta yerine oturdu. Ses çıkmadı.' }] },

    m2k: { set: 'mahzen', mood: 'gece', on: ['hatice'], lines: [
      ['hatice', 'Komiser Bey merdivenin başında. “Tek başına” dedi. Ben yine de indim. Kimse bana inme demedi.'],
      [N, 'Kâğıt elinde ve mavi damga fenerin ışığında parlıyor. Hatice bir adım daha atmadan bekliyor.'],
      [N, 'Fenerin ışığı demir kapıya kayınca kilidin yerindeki pirinç çapa parlıyor; boynundaki anahtarın başında da aynı çapa var.']],
      ipucu: 'Bu kâğıdın gideceği el, Hatice’nin bu eve bundan sonra nasıl bakacağını değiştirir. Bir de kapı var; dedenin kimseyi yaklaştırmadığı kapı.',
      choices: [
        { t: 'Kâğıdı Hatice’ye uzat. “Oku.”', to: 'i1', set: 'evlatlik_haticeye', guven: { hatice: +1 }, toast: 'Hatice feneri basamağa bıraktı. İki eliyle aldı.' },
        { t: 'Kâğıdı katla. “Önce babaanneme götüreceğim. İmza onun.”', to: 'i1', set: 'evlatlik_babaanne', guven: { muzeyyen: +1 }, toast: 'Hatice kenara çekildi. Merdiveni sana bıraktı.' },
        { t: 'Kâğıdı ikinci dibe geri koy. Tahtayı kapat.', to: 'i1', set: 'evlatlik_sandikta', toast: 'Tahta yerine oturdu. Ses çıkmadı.' },
        { t: 'Kâğıdı cebine koy. Anahtarı boynundan çıkar. Demir kapıya yürü.', to: 'p_deniz', set: 'kapiya_indi', guven: { hatice: +1 }, toast: 'Hatice feneri kaldırdı. Arkandan geliyordu.' }] },

    // Gizli son: demir kapı (yalnızca anahtar + demir_kapi).
    p_deniz: { set: 'mahzen', mood: 'gece', on: ['hatice'], lines: [
      [N, 'Anahtarı çapanın ortasına bastırıyorsun; delik yok ama çapa içeri gömülüyor. Bir tık, bir tık daha ve kırk yıldır dönmemiş bir şey dönüyor.'],
      ['hatice', 'Deden bu kapıya kimseyi yaklaştırmazdı {kh}. Bana anahtarı verirken “Neyi açtığını sorma” dedi.'],
      ['hatice', 'Sormadım. Kırk yıl. Bugün sorarım.'],
      [N, 'Hatice’nin sesi mahzenin taşlarından dönüp geri geliyor. Yukarıda komiserin ayak sesi bir an durup devam ediyor.'],
      [N, 'Anahtar çapanın içinde kalıyor ve çekemiyorsun. Hatice elini senin elinin üstüne koyuyor, birlikte bir tur daha çeviriyorsunuz ve taşın çok derininden bir zincirin çözüldüğünü duyuyorsunuz.'],
      [N, 'Kapı içeri açılmıyor, taşın içindeki bir rayda yana kayıyor. Arkasında duvarları tuz bağlamış dar, nemli bir tünel ve ucunda su sesi gelen, aşağı inen basamaklar var.'],
      [N, 'Uğultu artık uzaktan değil, tam önünüzden geliyor. Fenerin ışığı suyun yüzünde kırılıyor ve suyun yüzünde pirinç bir şey parlıyor.'],
      [N, 'Yukarıdan komiser “Her şey yolunda mı?” diye sesleniyor ama ne sen cevap veriyorsun ne Hatice. Bir basamak daha inince su ayak bileklerinize geliyor. Ne gördün?']],
      next: 'yon' },

    // ---------- Yalının iskelesi, akşam ----------
    i1: { set: 'iskele', bolum: 'İskele · 19.40', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Hatice kâğıdı fenerin ışığında bir kere okuyup katlıyor ve bir daha açmıyor; göğsüne de koymuyor, elinde tutuyor. Yalnızca “Dedem” diyor ve senden önce merdivenden çıkıyor.', 'evlatlik_haticeye'],
      [N, 'Kâğıdı babaannene götürdüğünde kırk yıllık kendi imzasına bakıp “Hâlâ benim elim” dedi. Kâğıdı yastığının altına koydu ve Hatice’ye bir şey söylemedi.', 'evlatlik_babaanne'],
      [N, 'Babaannen hastanede, penceresinde otopark, bir çam ve bir parça gök. Dr. Aylin “Uyudu” diye yazdı.', 'babaanne_dondu'],
      [N, 'Tahta yerine oturdu ve Hatice bir şey sormadı. Merdivenden çıkarken bir kere dönüp önce sandığa, sonra sana baktı.', 'evlatlik_sandikta'],
      [N, 'Akşam. Güneş karşı kıyının arkasına inmiş ve Kandilli’nin pencereleri tek tek yanıyor.'],
      [N, 'Mahzenden çıktığında komiser saatine bakmamıştı; “Bir saat” demişti, iki saat olmuştu. Şeridi yeniden gerdi ve yalnızca “Yarın” dedi, “rapor yarın”, sonra yokuştan indi.'],
      [N, 'İskelenin tahtaları bütün gün güneş aldığı için ılık; ayakkabılarını çıkarıyorsun. Çocukken burada yalınayak koşardınız, babaannen pencereden “Kıymık!” diye bağırırdı ve kimse dinlemezdi.'],
      [N, 'İskelenin dördüncü halkasının yanındaki paslı halkada dün gece bağladığın düğüm hâlâ duruyor, suyun içinde gerilip gevşiyor.'],
      [N, 'Bahçeden basamaklara bir baston iniyor: Nevzat. Yavaş; her basamakta soluklanmak için değil, yalnızca durmak için duruyor.'],
      [N, 'Nevzat iskelenin başında durup tahtaya ve ucundaki babaya bakıyor. Bastonunu iki tahtanın arasındaki boşluğa sokmamak için ucunu bir kere yokluyor.'],
      [N, 'Ters sandal yerinde; komiserin ekibi altındaki poşeti almış, tahtaların arasındaki izmarit de yok. İskele temiz, ama önceki gece bu tahtalardan biri benzin taşıdı.'],
      ['nevzat', 'Simit sepetini buraya koyardım. Bu babanın dibine. Rıfat iskeleyi sularken beni kovmazdı. Hanım kovardı. Sonra mutfaktan çay gönderirdi.'],
      ['nevzat', 'Şekerli. Ondan sonra hiç şekerli içmedim.'],
      [N, 'Nevzat babanın üstüne eğilip eliyle tahtayı yokluyor ve bir çentik buluyor: bir çocuk eliyle, çakıyla açılmış bir N. Kırk yıldan fazla su, tuz ve ayak görmüş ama silinmemiş.'],
      ['nevzat', 'Rıfat görmüştü. Bir şey demedi. Ertesi gün tahtayı zımparalamadı. Bıraktı.'],
      [N, 'Dün şafakta, yangından sonra onu bahçe kapısından kovmuştun; bugün iskeleye kadar inmiş.', 'nevzat_kovuldu'],
      [N, 'Dün şafakta, yangından sonra bahçe kapısında konuşmadan durmuştunuz; bugün de bir süre konuşmuyor.', 'nevzat_sessiz'],
      [N, '“Kırk iki yıl önce de bir gece bir haber beklemiştim” demişti. Bu sefer haber geldi; zarfın içindeydi.', 'nevzat_bekleyis'],
      [N, 'Dün akşam kâğıdı ondan istemiştin ama vermemişti; bugün sofraya kendisi koydu.', 'kagidi_istedin'],
      [N, 'Ceketinin iç cebinden ipe bağlı, kalın, mor bir deste çıkarıp babanın üstüne koyuyor ve rüzgâr kenarlarını kıpırdatıyor.'],
      [N, 'Zarfların hiçbirinde ad ya da pul yok; elden bırakılmışlar. Kenarları sararmış, bazılarının kapağı açılıp yeniden kapatılmış, bazıları hiç açılmamış.'],
      ['nevzat', 'Onun. Bende durmasının bir anlamı kalmadı. Siz verin. Ben veremem. Kulübeye kadar yürüyemem; yürürsem dönemem.'],
      [N, 'Kırk üçüncü eylül mektubu senin cebinde ve destenin yanına koysan deste tamamlanacak. Elin cebine gidiyor ve duruyor.', 'miras_mektup'],
      [N, 'Nevzat denize bakıyor; Kandilli’ye yanaşan bir vapurun ışıkları suda uzuyor.'],
      ['nevzat', 'Sabahları vapurdan piyano duyardım. Bu pencereden. Kimin çaldığını bilmeden. Sonra bir düğünde tanıştık. Sorduğumda “Ben çalmam” dedi. Yalan söyledi. Ben de inandım. İkimiz de hep böyleydik.'],
      [N, 'Nevzat sana dönüyor. Gözleri yaşlı bir adamın gözleri; sulanmış değil, yorgun.'],
      ['nevzat', 'Bir şey soracağım. Hukuk sormuyor. Ben soruyorum. O kâğıtta bir madde vardı. Satılırsa ilk teklif bana. Müzeyyen imzaladı. Hatice Hanım imzalamadı. Hiçbir hâkim beni dinlemez.'],
      ['nevzat', 'Yine de soracağım. Kırk iki yıl beklemiş bir adam bir soru sorabilir. Bu ev satılacak mı?'],
      [N, 'Paslı halkadaki düğüm geriliyor ve geçen bir vapurun dalgası iskelenin ayaklarına çarpıyor. Nevzat bastonuna dayanmış, cevabını bekliyor. Ne diyeceksin?']],
      ipucu: 'Nevzat’a verdiğin cevap, kırk iki yıllık bir sorunun kapanıp kapanmayacağını belirler. Bir cevap evi bağlar, bir cevap evin sahibine döner, bir cevap kapıyı aralık bırakır.',
      choices: [
        { t: '“Satılmayacak. Maddeyi de unutun.”', to: 'i2', set: 'satilmayacak', guven: { selim: +1 }, toast: 'Bahçede, ağaçların arasında Selim durdu. Duymuştu.' },
        { t: '“Bana sormayın. Hatice’ye sorun. Ev onun.”', to: 'i2', set: 'nevzat_haticeye', guven: { hatice: +1 }, toast: 'Nevzat bastonunu kulübeye doğru çevirdi. Yürümedi.' },
        { t: '“Belki. Fiyatınızı söyleyin.”', to: 'i2', set: 'nevzat_fiyat', guven: { kenan: +1 }, toast: 'Nevzat bir rakam söyledi. Sekiz haneli.' }] },

    i2: { set: 'iskele', bolum: 'İskele · 21.10', mood: 'gece', on: ['selim'], lines: [
      ['nevzat', 'Anladım. Kırk iki yıl “belki” diyen bir kadına benzemiyorsunuz. Sesiniz onunki.', 'satilmayacak'],
      [N, 'Nevzat sepeti koyduğu yerde babaya dokunup basamaklara dönüyor ve bastonunun sesi yukarı çıkarak uzaklaşıyor.', 'satilmayacak'],
      ['nevzat', 'Hatice Hanım’a. Doğru. Ev onun. Ben ona hiçbir şey sormadım. Kırk yıl kapıyı o açtı. “Hoş geldiniz” dedi. Ben “Teşekkür ederim” dedim. O kadar.', 'nevzat_haticeye'],
      [N, 'Nevzat kulübenin ışığına bakıyor ama yürümüyor; ışık yanmaya devam ediyor ve Nevzat sonunda basamaklardan çıkıyor.', 'nevzat_haticeye'],
      ['nevzat', 'Rakamı söyledim. Bekirlerin, bankaların, hepsinin. Üstünde bir de sizin için. Kâğıdı Hatice Hanım imzalar. Siz yalnızca evet dersiniz.', 'nevzat_fiyat'],
      [N, 'Nevzat kabartma A harfli kartını babanın üstüne, mor destenin yanına bırakıp basamaklardan çıkıyor. Kart rüzgârda bir kere kalkıyor ama düşmüyor.', 'nevzat_fiyat'],
      [N, 'Mor deste babanın üstünde kalıyor ve rüzgâr ipin ucunu kıpırdatıyor. Kırk iki eylül, kulübeye yüz adım; kim taşıyacak?'],
      [N, 'Bir saat geçiyor. Kulübeden önce bir öksürük, sonra bir bardağın tabağa konuşu duyuluyor; yokuşta bir köpek havlıyor ve iskelenin altında su taşlara vurup geri çekiliyor.'],
      [N, 'Telefonun titriyor; Nurten Hanım’dan kısa bir mesaj.'],
      [N, '“Malikin dilekçesi kayda girdi. Hâkim yarın onda bakacak. Hatice Hanım’ın imzası güzel. N.”', 'hatice_imzaladi'],
      [N, '“Ölü adamın vekâleti dilekçenin ilk sayfasında. Hâkim önce onu okuyacak. Ağabeyinize söyleyin, fotoğraflar işe yaradı. N.”', 'perihan_dilekcede'],
      [N, '“Zilyet itirazı alındı. Bu gece o evden kimse çıkmıyor. Hanımefendinin eli titrekti, imzası değil. N.”', 'babaanne_itiraz'],
      [N, 'Basamaklardan hızlı bir ayak sesi geliyor: Selim, ceketsiz, gömleğinin kolları kıvrık, elinde Hatice’nin verdiği iki bardak çay.'],
      [N, 'Hatice bir değil iki bardak vermiş ve Selim’e “Birini götür” demiş; Selim de kime götüreceğini sormamış.'],
      [N, 'Bardağın birini sana uzatıp yanına oturuyor ve dünkü gibi dizini çekmiyor.', 'selim>=3'],
      [N, 'Bardağı senin yanına değil babanın üstüne koyuyor ve iki adım öteye oturuyor.', 'selim<3'],
      ['selim', 'Yarın dokuzda Kadıköy. Bilirkişi. Öğlen savcılık. Vahap’ın ifadesi hazır. Kurutma kâğıdı bende. Bir de babam.'],
      [N, 'Selim “bir de babam” derken, bir listeye kalem ekler gibi sesini değiştirmiyor. Bardağını babanın üstüne koyup geri alıyor; elleri boş durmayı bilmiyor.'],
      [N, 'Senet ceketinin iç cebinde ve Selim bunu biliyor; gözü bir kere cebine gidiyor.', 'senet_sende'],
      [N, 'Selim gömleğinin düğmesine dokunuyor; senet dört gündür hâlâ orada, göğsünde.', 'senet_selimde'],
      ['selim', 'Senedi bu sabah kasadan aldım. Babam şifreyi değiştirmemiş. Kırk iki yıl. Yirmi iki, dokuz, seksen dört.', 'senet_kasada'],
      [N, 'Nevzat düğünden bir hafta önce “Ya o ya şirket” demişti. Selim şirketi seçmiş, sonra hiçbirini seçmemişti.', 'dugun_soruldu'],
      [N, 'Kenan dört ay önce Selim’e “Perihan Sayar sizin avukatınız mı?” diye sormuştu. Selim cevap vermemişti ama Kenan haklıydı.', 'selime_kenan'],
      ['selim', 'Babam “Bir kere titredim, iki oldu” dedi bugün. Üçüncüsü yarın olacak. Ben olacağım.'],
      [N, 'Selim babanın üstündeki mor desteyi görüp ipine dokunuyor. Kasada gördüğü deste bu; o zaman açmamıştı, şimdi de açmıyor.'],
      ['selim', 'Bunları kasada gördüm. O gece. Senedin yanında. Babam senedi kasaya koyarken bunları hiç kımıldatmamış. Tozları aynı yerdeydi.'],
      ['selim', 'Üç yıl önce bu iskelede babaannen bana babamın adını söyledi. Ben de sana söyleyemedim. Gittim. Şimdi babamın adını bir savcıya söyleyeceğim. Bu sefer kaçmak yok.'],
      [N, 'Babası bugün her şeyi tutanağa kendisi yazdırdı; savcı yine de soracak, oğlu da yine de anlatacak.', 'aciklanan_nevzat'],
      ['selim', 'Yarın gelir misin? Bir tanık lazım değil. Avukatım var. Bilirkişim var. Vahap var. Sana sormak için soruyorum.'],
      [N, 'Paslı halkadaki düğüm suyun içinde gerilip gevşiyor. Selim kimin bağladığını bilmeden ona bakıyor ama sormuyor; bir vapurun ışığı yüzünden geçip gidiyor.'],
      [N, 'Selim soğumuş çayını iki eliyle tutuyor ama içmiyor. Üç yıl önce bu iskeleden bir soru sormadan gitmişti; bu sefer sordu. Cevabın ne?']],
      ipucu: 'Selim’e vereceğin cevap, yarın onun hangi koridorda kiminle oturacağını belirler. Bazı cevaplar bu iskelede biter; bazıları buradan başlar.',
      choices: [
        { t: '“Geleceğim. Yanında oturacağım. İfadenin altına ben de imza atacağım.”', to: 'f_son', if: 'selim>=4', set: 'imza_birlikte', guven: { selim: +1 }, toast: 'Selim bardağı bıraktı. Elini uzattı. Tuttun.' },
        { t: '“Git. Kendi ayağınla. Ben burada lazımım.”', to: 'i3', set: 'selim_yalniz', guven: { selim: +1 }, toast: 'Selim başını salladı. Bu sefer kaçmadı.' },
        { t: '“Gitme. Babana karşı imza atma. Bu ev buna değmez.”', to: 'i3', set: 'selim_vazgec', guven: { selim: -1 }, toast: 'Selim ayağa kalktı. Bardağı babanın üstünde bıraktı.' }] },

    i3: { set: 'iskele', bolum: 'İskele · 23.40', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Selim yokuşu çıkıyor. Yarın sabah dokuzda, kendi seçtiği gibi yalnız, Kadıköy’de olacak.', 'selim_yalniz'],
      [N, 'Selim yokuşu çıkarken bir yerde duruyor ama dönmüyor, sonra yine yürüyor. Yarın gidecek mi? Gidecek, sana söylemeden.', 'selim_vazgec'],
      [N, 'Gece. Yan yalının ışığı söndü, kulübenin penceresinde bir lamba yanıyor ve babaannenin tüpünün hışırtısı bahçeyi geçip iskeleye kadar geliyor.', 'babaanne_kaldi'],
      [N, 'Gece. Kulübenin penceresinde bir lamba yanıyor, Hatice babaannenin başında ve tüpün hışırtısı iskeleye kadar geliyor.', 'hatice_sorsun'],
      [N, 'Gece. Kulübenin penceresinde bir lamba ve Hatice tek başına. Babaannen hastanede; doktor on birde arayıp “Uyuyor” dedi.', 'babaanne_dondu'],
      [N, 'Başkasının paltosu omzunda, uyuyamamış Kenan basamaklardan inip yanına oturuyor. Çocukken sarkıttığı ayaklarını bu kez suya sarkıtmıyor.'],
      ['kenan', 'Kandilli’yi aradım. Ev duruyor. Pay duruyor. Babaannem “Senindi zaten” dedi. Yirmi yıldır benimmiş. Bilmiyordum.', 'kandilli_kenan'],
      ['kenan', 'Nevzat açtı. “Kâğıtsız” dedi bir daha. Sabah hesaba geçer. Bekir kapanır. Banka kapanır. Ben bir adama borçlu kalırım. Kâğıtsız.', 'nevzat_parasi'],
      ['kenan', 'Yarın Bekir’in avukatına birlikte gideceğiz. İki imza. Kardeş kardeş. Babaannem duyunca güldü.', 'borc_yari'],
      [N, 'Kenan babanın üstündeki mor desteyi görüyor ama dokunmuyor.'],
      ['kenan', 'Bunlar ne?'],
      [N, 'Söylüyorsun: kırk iki eylül, kırk iki kere “Kâğıdımı geri ver.” Kenan uzun süre bir şey demiyor, sonra sessizce gülüyor.'],
      ['kenan', 'Babaannem her eylül bir hafta kimseyle konuşmazdı. Migren derdi. Kapısını kilitlerdi. Ben de “Kadın hâli” derdim. Kırk iki yıl mektup yazıyormuş.'],
      [N, 'Ceketinde babaannenin ucu kuru nişan kalemi var. Kenan ona bakıp “Ondan ne yazılır?” diyor ve bilmiyorsun.', 'miras_kalem'],
      [N, 'Haziran 1964 yazan alyans serçe parmağında. Kenan parmağını görüyor ama bir şey demiyor.', 'miras_alyans'],
      [N, 'Manolyaya dayalı portre karanlıkta; dedenin yüzü görünmüyor, yalnızca yaldızlı çerçeve seçiliyor.', 'kurtar_portre'],
      [N, 'Kumkapı’dan dönen dedenin 1984 defteri Kenan’ın paltosunda. Kenan onu dizine koyuyor ama açmıyor.', 'defter_kenanda'],
      [N, 'Kenan suya bakıyor. Yıllar önce bu iskelenin ucundan sekiz yaşında bir çocuk, sen, düşmüştün; Kenan peşinden atlamış, Rıfat ikinizi çıkarmıştı. Düğüm o yaz öğretildi.'],
      ['kenan', 'O gün suda seni tutamadım. Elimden kaydın. Rıfat tuttu. Sonra bana bir halat verdi. “Bir daha birinin peşinden atlarsan önce bunu bağla” dedi. Ben bağlamadım. Hiçbir şeyi bağlamadım. Atladım hep.'],
      ['kenan', 'Rıfat yirmi yıl her ayın biri yürüdü. Kumkapı’ya. Babaannem pazara gidiyor sandı. Biz bunu bir haftada öğrendik. Bir haftada her şeyi öğrendik.'],
      ['kenan', 'Yarın ne olacak {ad}? Hâkim. Savcı. Banka. Bekir. Hepsi kâğıt. Ama sabah biri kalkacak, çayı demleyecek. Kim?'],
      [N, 'Kenan’ın sorusu suyun üstünde asılı kalıyor. Ceketinin cebindeki vasiyete dokunuyorsun. Babaannen yirmi yıl önce piyanoyu, defterleri, payı, sandalyeyi, her şeyi saymış; bir tek sabah çayını kimin demleyeceğini saymamış.'],
      [N, 'Ceketinde iki sayfalık vasiyet var. Gece yarısına yirmi dakika kaldı; tahliyeye beş gün, gece yarısı dört olacak.'],
      [N, 'Kenan ayağa kalkıp paltosunun düğmelerini ilikliyor, çözüyor, yine ilikliyor; toplantıdan önce kravat bağlayan bir adamın elleri. Toplantı yok; bir gece, bir bahçe ve bir kulübe var.'],
      [N, 'Kulübenin lambası yanıyor ve bahçede, taşın üstündeki çaydanlık soğumuş. Yokuşun dibinde bir arabanın farları bir kere yanıp sönüyor; Nevzat gitmemiş.'],
      [N, 'Rüzgâr poyraza dönüyor. Manolyanın dalları bahçedeki masanın üstünde birbirine sürtünüyor ve çarşafın bir ucu kalkıp iniyor. Masada kimse yok, bütün sandalyeler boş; Rıfat’ınki de, ama o başka türlü boş.'],
      [N, 'Kenan paltosunu omzundan alıp sana uzatıyor. Sen almıyorsun, o da çekmiyor ve palto ikinizin arasında havada kalıyor. Bu gece son kararı kim verecek?']],
      ipucu: 'Bu gece verdiğin son karar, sabah bu bahçede kimin uyanacağını belirler. Sezon boyunca kime güvendiysen, o da bu kararın bir ucundan tutacak.',
      choices: [
        { t: 'Vasiyeti kulübenin eşiğine bırak. Kapıyı çalma.', to: 'f_son', if: 'hatice>=4', set: 'kagitlar_hatice', guven: { hatice: +1 }, toast: 'Lamba bir an titredi. Kapı açılmadı. Henüz.' },
        { t: 'Nevzat’ı ara. “Teklifiniz hâlâ geçerli mi?”', to: 'f_son', set: 'satis_karari', guven: { kenan: +1 }, toast: 'Yokuşun dibindeki farlar yandı. Söndü.' },
        { t: '“Yarın herkes evine gitsin ağabey. Bu evi ben beklerim.”', to: 'f_son', set: 'tek_basina', guven: { kenan: -1 }, toast: 'Kenan paltoyu geri çekti.' },
        { t: '“Kalk ağabey. Ateşi yakalım. Çaydanlığı koy.”', to: 'f_son', set: 'sofra_kuruldu', guven: { muzeyyen: +1 }, toast: 'Kenan paltoyu omzuna attı. Odun aramaya gitti.' }] },

    // ---------- Gece yarısından sonra: kişiselleştirme ----------
    f_son: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı telefon titriyor; icradan otomatik mesaj: tahliyeye dört gün. Okumadan siliyorsun.'],
      [N, 'Karşı kıyıda Kandilli’nin ışıkları birer birer sönüyor. Son seferini yapan boş, ışıklı bir vapurun dalgası iskelenin ayaklarına üç kere vuruyor, sonra su düzleşiyor.'],
      [N, 'Selim gitmemiş, yokuşun dibinde arabasında uyuyor. Sabah sekizde camına vuracaksın; senet, kurutma kâğıdı ve Vahap’ın titrek yazısı bir deri dosyada.', 'imza_birlikte'],
      [N, 'Selim’in telefonu kapalı değil, açık, ama gece boyunca babasını bir kere bile aramıyor ve telefon çalmıyor.', 'imza_birlikte'],
      [N, 'Vasiyeti rüzgâr almasın diye eşiğe, üstüne bir taş koyarak bıraktın. Kulübenin lambası bir süre daha yanıyor, sonra kapı aralanıp bir el uzanıyor; taş yerinde, zarf yok.', 'kagitlar_hatice'],
      [N, 'Sabaha karşı kulübeden bir ses geliyor; ağlamak değil, bir bardağın tabağa konuşu. Bir daha, bir daha.', 'kagitlar_hatice'],
      [N, 'Nevzat uyanık ve ikinci çalışta açıyor. “Geçerli” diyor, susuyor, sonra ekliyor: “Ama satan siz değilsiniz.” Biliyorsun; sabah Hatice’ye soracaksın. Ne diyeceğini biliyor musun?', 'satis_karari'],
      [N, 'Telefonu kapatıp komiserin şeridinin altından geçiyor ve mutfağın altındaki taş basamaklara yöneliyorsun. Ceketinde vasiyet, cebinde kibrit; elin titremiyor.', 'satis_karari'],
      [N, 'Kenan yokuşu çıkarken bir kere dönüp “Sen de mi?” diyor. Neyi kastettiğini sormuyorsun; bu söz babaannenin ağzından mı çıktı, dedenin mi?', 'tek_basina'],
      [N, 'Kulübenin önüne gidip kapıyı çalmadan lambaya bakıyorsun, sonra iskeleye dönüyorsun; gecenin geri kalanı senin.', 'tek_basina'],
      [N, 'Kenan kuru dal getiriyor ama ateş zor tutuşuyor ve bir kere sönüyor. Kenan çocukken Rıfat’ın sobasına üflediği gibi üflüyor ve ateş tutuşuyor.', 'sofra_kuruldu'],
      [N, 'Çaydanlık taşın üstüne geri konunca kulübenin kapısı açılıyor. Hatice çıkıyor ve bir şey demeden bardakları sayıyor.', 'sofra_kuruldu'],
      [N, 'Kulübenin lambası erken söndü ve Hatice bu akşam kimseye çay koymadı. Kapının yanında, karanlıkta küçük bir valizin köşesi görünüyor.', 'hatice<=1'],
      [N, 'Rıfat’ın sandalyesi bahçede, masanın ucunda duruyor ve önündeki tabak çiy tutuyor; kimse kaldırmadı.'],
      [N, 'Dedenin portresi kırık köşesi aşağıda, manolyaya dayalı; çiy çerçevenin yaldızında.', 'kurtar_portre'],
      [N, 'Piyanonun kapağı açık ve gece bir kere, rüzgârla bir tel ötüyor.', 'kurtar_piyano'],
      [N, 'Babaannenin defterleri kulübede, yastığının yanında; yakılmadı, henüz.', 'kurtar_gunluk'],
      [N, 'Tapunun aslı ceketinde ve kenarları yumuşamış; malik hanesinde Rıfat. Sabah onu kimin önüne koyacaksın?', 'kurtar_tapu'],
      [N, 'Babaannenin bu sofrada okuduğu kâğıt yastığının altında; kırk iki yıl sonra kendi kâğıdı.', 'aciklanan_muzeyyen'],
      [N, 'Kenan bugün öğlen sofrada halasına ilk kez “Halam” dedi ve bu gece kulübenin önünden geçerken bir kere daha söylüyor. Kimse duymuyor; zaten duyulsun diye değil.', 'aciklanan_hatice'],
      [N, 'Kenan’ın borcu bugün bir sofrada, bir tutanağa geçti ve artık yalnızca onun sırtında değil. Kimin sırtında?', 'aciklanan_kenan'],
      [N, 'Nevzat’ın sözü bir tutanakta, oğlununki yarın bir başkasında olacak; baba ile oğul aynı kâğıdın iki ucunda.', 'aciklanan_nevzat'],
      [N, 'Zarfı açan el babaannenin eliydi ve bıçak hâlâ tabağının kenarında.', 'acan_muzeyyen'],
      [N, 'Zarfı açan el Hatice’nin eliydi; ekmek bıçağı yıkandı, kurulandı ve mutfağın sağlam çekmecesine kondu.', 'acan_hatice'],
      [N, 'Zarfı açan el Kenan’ındı ve bıçak, unuttuğu için hâlâ cebinde.', 'acan_kenan'],
      [N, 'Zarfı açan el, babasının gözünün önünde, Selim’indi.', 'acan_selim'],
      [N, 'Sabaha karşı bir martı manolyanın dalına konuyor ve bir yaprak daha düşüyor, bu sefer Rıfat’ın tabağına. Kimse almıyor; kim alacaktı?'],
      [N, 'Sabah oluyor ve bir vapur düdük çalıyor. Kim kalktı, kim gitti?']],
      next: 'yon' },

    // ---------- Yönlendirme: hangi son ----------
    yon: { route: [
      ['kapiya_indi', 's_deniz'],
      ['imza_birlikte', 's_imza'],
      ['satis_karari', 's_kuller'],
      ['tek_basina', 's_varis'],
      ['kagitlar_hatice', 's_kalfa'],
      ['hatice<=1', 's_kuller'],
      ['', 's_hala']] },

    // ---------- Sonlar ----------
    s_hala: { ...sonlar.s_hala, t: 'Sabah altıda Hatice ateşi yakıyor. Çaydanlık taşın üstünde. Bahçeye çıktığında masa kurulu: Rıfat’ın masası, komşunun çarşafı, çatlak tabaklar. Çatlakları Hatice yine kendi tarafına çevirmiş. Bir bardak fazla. Kimse sormuyor. Hâkim cuma günü “dur” diyor. Ölü bir adamın imzasıyla konmuş ipotek düşüyor; banka alacağını şirketten istiyor. Borç yerinde duruyor. Ama artık bir kişinin sırtında değil. Kandilli’deki pay, senin arabanın parası, Hatice’nin yirmi iki yıl Kuzguncuk’a ödediği faturaların yanında biriktirdiği zarf masaya konuyor. Kenan hepsini bir deftere yazıyor. Her ayın biri. Rıfat’ın defteri gibi. Yalının çatısı bahara kadar branda. Sofra kış boyunca kulübede. Babaannen o kışı çıkaramıyor. Şubatta bir sabah çayını içiyor, bardağı tabağına ters kapatıyor. Bir daha kaldırmıyor. Martta masada iki boş sandalye var. Hatice ikisine de tabak koyuyor. Selim bir pazar yokuşu çıkıp kapıda duruyor; Hatice ona bir sandalye daha çekiyor. Kimse yalı kimin diye sormuyor artık. Hatice bir kere söylüyor, çay koyarken: “Kâğıtta benim. Sofrada herkesin.”' },

    s_imza: { ...sonlar.s_imza, t: 'Savcılık koridoru. Dokuzu on geçe. Selim yanında oturuyor; dizinde deri dosya, gömleğinin altında hiçbir şey yok artık. Senet bilirkişide. Vahap’ın titrek yazısı yanında. Kurutma kâğıdı bir poşette. Selim ifadesini imzalıyor. Sonra sen, tanık olarak. Kâğıdın en altında, babasının aleyhine verilmiş beyanın hemen altında, iki imza var. Nevzat Arslan aynı koridorda, karşı bankta. Bastonu dizinde. Avukatı yok. Savcıya “Ben söyledim, o yazdı” diyor. Oğluna bakmıyor. Arslan Otelleri bir hafta içinde dosyadan çekiliyor; hâkim ipoteği düşürüyor. Kenan’ın borcu bir faiz tablosuna dönüşüyor; uzun ama okunur. Selim’in telefonu o günden sonra babasından çalmıyor. Bir kere çalıyor, eylülde, yirmi ikisinde. Açmıyor. Sonra geri arıyor. Bir akşam iskelede, üç yıl önce seni bıraktığı yerde duruyor. Paslı halkada senin bağladığın düğüm hâlâ orada. Eğilip bakıyor. Çözmüyor. “Bu sefer gitmeden önce soracağım” diyor. “Kalabilir miyim?” Cevap vermiyorsun. Yanındaki halkaya bir ip dolayıp aynı düğümü bağlıyorsun. Önce bir kere. Sonra altından. Sonra kendi içinden.' },

    s_kalfa: { ...sonlar.s_kalfa, t: 'Sabah zarf eşikte değil. Kulübenin lambası sabaha kadar yanmış. Altıda bahçede ateş, taşın üstünde çaydanlık. Hatice’nin belinde yine önlük; kulübenin çivisinde bulduğu eski bir önlük. Masaya iki kâğıt koyuyor. Vasiyet. Bir de 1986’nın kâğıdı; sandığın dibinden mi aldı, babaanneden mi, kendi cebinden mi, söylemiyor. Vasiyeti sana itiyor: “Bunu hâkime götür. Bankayı bununla durdur. Satmayacağım. Vermeyeceğim. Adım tapuya yazılacak. Kâğıt bunun için.” Öbür kâğıdı, yarım imzalı evlatlığı, dörde katlıyor. Önlüğünün cebine koyuyor. “Bu bende kalsın. İmzalamayacağım. Dedem haklıymış. Ben bu evin kızıyım; bunu bir kâğıdın söylemesine ihtiyacım yok.” Yalı kurtuluyor. Ev Hatice’nin; Hatice evin kalfası. İkisini de değiştirmiyor. Babaannen fincanını alırken Hatice’nin elini bir an fazla tutuyor. Hatice çekmiyor. Babaannen “kızım” demiyor. Hatice “anne” demiyor. Rıfat’ın sandalyesi masanın köşesinde; her sabah önüne bir bardak konuyor. Pazarları Hatice Kuzguncuk’a gidiyor, bahçeyi suluyor, bu sefer içeri de giriyor. Akşam dönüyor. Kapı sıkışıyor. İtmiyor, kaldırıyor. Bazı sırlar söylenmeden de biliniyor.' },

    s_kuller: { ...sonlar.s_kuller, t: 'Kâğıtlar avucunda kıvrılıp küle dönüyor. Mahzende, mumun üstünde. Bir vasiyet. Yirmi yılın iki sayfası. Kimse görmüyor. Görse ne değişirdi? Hatice satışı Beşiktaş’ta imzalıyor. Adını yazıyor, soyadı hanesinde kalem durmuyor. Alıcı Arslan Otelleri. Öncelik maddesine kimsenin ihtiyacı olmuyor; teklif zaten ilk ona yapıldı. Hatice kalemi bırakıyor, boynundan pirinç bir şey çıkarıp masanın üstüne koyuyor. Parayı ailenin hesabına yatırtıyor. Kendi payından tek kuruş almıyor. Banka kapanıyor. Bekir’in senedi kapanıyor. Hesabınızda sekiz haneli bir para kalıyor. Babaannen bunu hastanede öğreniyor. “Kime?” diye sormuyor. Biliyor. Gözlüğünü çıkarıyor, bir daha takmıyor. Hatice bir sabah küçük bir valizle bahçe kapısından çıkıyor. Kuzguncuk’a. Mavi kapıyı içeriden sürgülüyor. Arkasına bakmıyor. Kenan her ay sana bir mesaj atıyor: “Ödendi.” Neyin ödendiğini yazmıyor. Yıllar sonra o otelin lobisinde kahve içiyorsun. Şekersiz. Duvarda, çerçevenin içinde, paslı bir demir kilit; ortasında pirinç bir çapa. Altında küçük bir pirinç levha: “Yalının hatırası.”' },

    s_varis: { end: 'buruk', ad: 'Yalnız Vâris', set: 'yali', mood: 'gece', odul: { ad: 'Tek Kişilik Fincan' }, t: 'Herkesi gönderiyorsun. Babaanneni hastaneye. Kenan’ı Kandilli’ye. Hatice’yi Kuzguncuk’a, kendi evine. Selim’i yokuştan aşağı. Kimse itiraz etmiyor. En kötüsü bu. Hatice noterde vekâletini sana veriyor; tek cümle kurmadan, tek imzayla. Bankayla sen konuşuyorsun. Bekir’in avukatıyla sen. Sigortacıyla, hâkimle, çatı ustasıyla sen. Tedbir çıkıyor. İpotek düşüyor. Borç senin adına yeniden yazılıyor. Her ayın biri. Rıfat gibi. Yürüyerek değil, ama yalnız. Yalının çatısı bir yılda kapanıyor. Salona yeni bir avize asılmıyor. Kırk sekiz mum kimseye lazım değil. Babaannen bahara kadar yaşıyor. Hastanede. Her pazar gidiyorsun. “Sofra kuruldu mu?” diye soruyor. “Kuruldu” diyorsun. Yalan. O da biliyor. Akşamları kulübede, Rıfat’ın masasında, tek bir fincanla çay içiyorsun. Sandalye bir tane. Bir gün Hatice’den bir kartpostal geliyor. Kuzguncuk’tan. Tek satır: “Kapı sıkışıyor. İtme, kaldır.” Ev kurtuldu. İçinde kimse yok. Bir tek sen.' },

    s_deniz: { ...sonlar.s_deniz, t: 'Fenerin ışığı suyun üstündeki şeye değiyor. Pirinç kaplı, balina sırtı gibi kambur, küçük bir denizaltı. Perçinleri yeşillenmiş, lombozu kırk yıldır silinmemiş. Yanında tebeşirle, sonradan, eğri harflerle: “Karahanlı I”. İkiz sandıkları yaptıran denizci dedenin işi; Cevdet de kimseye göstermemiş. Uğultu onun içinden geliyor. Bir yerde, kırk yıldır, küçük bir motor rölantide bekliyor. Kaptan koltuğunda dedenin şapkası ve bir not. Cevdet’in yazısı: “Tapular, borçlar, kumar masaları... Hepsi yukarıda kalsın. Asıl miras bu.” Yukarıda komiser bir kere daha sesleniyor. İcra, banka, Nevzat, vasiyet. Hepsi bir kat yukarıda, bir ses kadar uzakta. Hatice feneri sana veriyor. Şapkayı alıyor, tozunu üfleyip başına takıyor. Kırk yıl bir mutfağı yöneten eller, bir dümene aynı dikkatle oturuyor. Bir kolu indiriyor. Motor öksürüyor, sonra tutuyor. “Otur {kh}” diyor. “Kapıyı kim kapatacak?” Aile draması burada bitiyor. Lomboza ilk kez Boğaz’ın dibindeki ışık düşüyor. Yeni sezonun adı: Boğaz’ın Altında.' }
  }
};
