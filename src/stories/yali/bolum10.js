import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yalıdaki Sır · 1. Sezon · Bölüm 10: "Vasiyet" (sezon finali)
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
    v1: { set: 'bahce', bolum: 'Bölüm 10 · Vasiyet', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat', 'selim'], lines: [
      [N, 'Mühür kalkıyor. Kırmızı mum çarşafın üstüne üç parça hâlinde düşüyor. Kimse toplamıyor.'],
      [N, 'Bıçak kâğıdın içinde bir kere daha ilerliyor. Kapak açılıyor. Bir avuç toz çıkıyor. Kâğıt tozu. Yirmi yılın tozu. Rüzgâr alıp manolyanın dibine götürüyor.'],
      [N, 'Babaannen bıçağı tabağının kenarına bırakıyor. Kâğıdı zarftan iki parmağıyla çekiyor. Hortum burnunda. Kendisi okuyacak.', 'acan_muzeyyen'],
      [N, 'Hatice kâğıdı zarftan çıkarıyor. Babaannene uzatıyor. Babaannen almıyor. “Sen oku” diyor. Hatice kâğıdı açıyor. Elleri bir tepsiyi taşır gibi.', 'acan_hatice'],
      [N, 'Kenan kâğıdı çekiyor. Yazıyı görünce duruyor. Bayram harçlıklarının zarfında bu yazı vardı. Boğazını temizliyor. Okuyor.', 'acan_kenan'],
      [N, 'Selim kâğıdı çıkarıyor. Babasına bakmıyor. Babaannen “Oku oğlum” diyor. Selim bir an kâğıda değil, ona bakıyor. Sonra okuyor.', 'acan_selim'],
      [N, 'Masada kimse kıpırdamıyor. Nevzat’ın eli bastonun başında. Kenan’ın eli masanın kenarında. Hatice’nin elleri kucağında, birbirinin üstünde. Komiserin kalemi havada. Dr. Aylin saatine bakmıyor.'],
      [N, 'Yan yalının hanımı duvarın dibindeki sandalyesine geri dönmüş. Börek tabağı dizinde. Kimse onu çağırmadı. Kimse göndermedi de.'],
      [N, 'İki sayfa. Kalın, sarımsı kâğıt. Lavanta kokmuyor artık; is kokuyor. Bir köşesi kararmış. Şahin’in parmağı mı değdi, ateş mi? En üstte bir tarih: 23 Eylül 2004.'],
      [N, 'Kuzguncuk’tan döndüğü gece. Rıfat’ın ölümünden beş ay sonra. O gün babaannen mavi kapının önünde bir saat ayakta durmuştu. Son kez.'],
      [N, 'Eve dönmüş, odasına çıkmış, sandığın astarını sökmüş olmalı. O gece. Mumu nişan yüzüğüyle bastırmış. Kimse duymamış. Ertesi sabah çayını içmiş. Herkes gibi.'],
      [N, '“Ben Müzeyyen Karahanlı. Aklım başımda. Elim titremiyor. Bu kâğıdı bir sofrada, ben yaşarken açın. Ölünün vasiyeti korkaklıktır.”'],
      [N, '“Yalı kimin, diye soracaksınız. Kırk yıldır herkes soruyor. Ben söyleyeyim: benim değil.”'],
      [N, 'Babaannen elini kaldırıyor. Okuyan duruyor.'],
      [N, 'Kimse nefes almıyor gibi. Bir saat önce komiser yangını okudu. Şahin. Bidon. Çakı. Herkes dinledi. Şimdi bir kadının yirmi yıllık el yazısı. Herkes daha çok dinliyor.'],
      ['muzeyyen', 'Dur.'],
      [N, 'Komiser Tuncay ayakta. Kalemi defterin üstünde. Nevzat bastonuna uzanıyor. Kalkacak. Selim de kalkıyor; babasından bir saniye önce.'],
      ['nevzat', 'Bu aile kâğıdı. Biz bahçenin öbür ucuna geçelim.'],
      ['komiser', 'Hanımefendi, ben yangını yazmaya geldim. Bundan sonrası da benim defterime mi?'],
      ['muzeyyen', 'Bilmiyorum Komiser Bey. Yirmi yıl önce bunu yazarken sofrada bir polis olacağını düşünmedim. Bir yangın da düşünmedim. Bir bahçe de.'],
      [N, 'Babaannen hortumu burnundan bir parmak çekiyor. Nefes alıyor. Geri takıyor. Dr. Aylin bir adım atıyor, sonra duruyor.'],
      [N, 'Perihan defterini açık tutuyor. “Yaz Perihan” demişti babaannen. Kalemi hazır. Ama bu sefer kimse ona bakmıyor.', 'perihan_kaldi'],
      [N, 'Perihan masanın ucunda, telefon kulağında. Kendi avukatını bekliyor. Gözü kâğıtta.', 'perihan_ihbar'],
      [N, 'Perihan’ın hasır sandalyesi boş. Yokuştaki topuk sesi çoktan bitti.', 'perihan_kovuldu'],
      ['muzeyyen', 'Masayı bir kere ben kurdum {evlat}. Bir daha kurmayacağım. Kim dinleyecek, kim yazacak, sen söyle.'],
      [N, 'Çaydanlık taşın üstünde tıkırdıyor. Manolyadan bir yaprak daha düşüyor. Okuyanın parmağı ikinci satırda bekliyor. Bu kâğıdın geri kalanı kimin kulağına gidecek?']],
      ipucu: 'Vasiyetin kimin önünde okunduğu, yarın bu kâğıdın bir hâkimin mi, bir sofranın mı malı olacağını belirler.',
      choices: [
        { t: '“Yazın Komiser Bey. Hepsini.”', to: 'v2', set: 'vasiyet_tutanakta', guven: { muzeyyen: +1 }, toast: 'Komiser defterin yeni bir sayfasını açtı.' },
        { t: '“Yazmayın. Bu sofranın kâğıdı, devletin değil.”', to: 'v2', set: 'vasiyet_sofrada', guven: { hatice: +1 }, toast: 'Hatice çarşafın kenarını düzeltti.' },
        { t: '“Selim, otur. Nevzat Bey, siz de. Bu sofrada herkes duysun.”', to: 'v2', set: 'herkes_dinledi', guven: { selim: +1 }, toast: 'Selim oturdu. Babasının sandalyesini de çekti.' }] },

    v2: { set: 'bahce', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat', 'selim'], lines: [
      [N, 'Komiser “Vasiyet, 23 Eylül 2004” yazıyor. Altını çiziyor. Kalemi bekliyor.', 'vasiyet_tutanakta'],
      [N, 'Komiser defterini kapatıyor. Kalemini cebine koyuyor. Bir adım geri çekiliyor. Duyacak. Yazmayacak.', 'vasiyet_sofrada'],
      [N, 'Nevzat bir an ayakta kalıyor. Sonra oturuyor. Bastonunu masaya yatırıyor. Selim oturmuyor. Babasının arkasında duruyor.', 'herkes_dinledi'],
      [N, 'Nevzat’la Selim manolyanın öbür yanına geçiyor. Aralarında üç adım var. Rüzgâr onlara doğru esiyor. Her kelime oraya da gidecek.', '!herkes_dinledi'],
      [N, '“Tapusu Rıfat’ın. 12 Kasım 1984’ten beri. Rıfat bu nisan öldü. Rıfat’ın kızı Saliha’ydı. Saliha’nın kızı Hatice. Yalı Hatice’nindir.”'],
      [N, 'Hatice kendi adını kendi sesiyle okuyor. Sesi “Hatice” kelimesinde değişmiyor. Bir sonraki satıra geçiyor. Bir tabaktan öbürüne geçer gibi.', 'acan_hatice'],
      [N, 'Bunu bir saat önce komiser yazdı. Şimdi yirmi yıllık bir yazı aynı cümleyi kuruyor. İki kâğıt, bir cümle.', 'aciklanan_hatice'],
      [N, 'Komiserin kaşları kalkıyor. Selim başını Hatice’ye çeviriyor. Kenan çevirmiyor. Kenan bunu bir mahzende, bir mum ışığında öğrenmişti.', '!aciklanan_hatice'],
      [N, '“Hatice’nin babası Cevdet’tir. Hatice bunu bilmiyor. Bu kâğıt açıldığında bilsin. Benden duysun. Bir mektuptan değil.”'],
      [N, 'Hatice bunu bir mektuptan öğrendi. Mahzende. Sandığı açan sendin. Neden sen?'],
      [N, 'Okuyan bir an duruyor. Kâğıdı çeviriyor. Arka yüzü boş. Ön yüze dönüyor. Satırlar sıkışık, yatık. Babaannen bir kere bile üstünü çizmemiş. Yirmi yıl önce hangi gece, hangi masada, bu kadar emin yazmış?'],
      [N, 'Kenan başını eğiyor. Selim Hatice’ye değil, kendi ellerine bakıyor. Nevzat gözlerini kapatıyor. Kırk iki yıl önce bir sofrada bir kâğıdın okunmasını da böyle dinlemişti belki.'],
      [N, '“Benim olan şunlar: Piyano. Defterlerim. Kandilli’deki evden payım. Bir de bu evde kırk yıl. Kırk yıl vasiyet edilmez. Sayan sayar.”'],
      [N, '“Piyanoyu Hatice’ye bırakıyorum. Çalmasın. Tozunu alsın. Ben de öyle yaptım.”'],
      [N, 'Nevzat başını kaldırıyor. Vapurdan duyduğu piyano. “Ben çalmam” demişti babaannen bir düğünde. Kırk iki yıl sonra kendi yazısı söylüyor: Çalmadı. Tozunu aldı.'],
      [N, 'Piyano çimenin üstünde. Kırık bacağı tuğlada. Tozu yok. İsi var. Hatice ona bakmıyor.', 'kurtar_piyano'],
      [N, 'Piyano salonda, avizenin altında yandı. Okuyan bir an duruyor. Babaannen başıyla “devam” diyor.', '!kurtar_piyano'],
      [N, '“Defterlerimi kimse okumasın. Yakın.”'],
      [N, 'Babaannen bu satırda gözlüğünü çıkarıyor. Siliyor. Takmıyor. Elinde tutuyor. Sanki satırın kendisini görmek istemiyor, yalnızca duymak istiyor.'],
      [N, 'Defterler masanın ucunda. Üç tane. Onları ateşten sen çıkardın. Babaannen deftere bakıyor. Sonra sana. Dudağının kenarı kıpırdıyor.', 'kurtar_gunluk'],
      [N, 'Defterler yandı. Babaannenin istediği oldu. Senin elinle değil, Şahin’in çakmağıyla.', '!kurtar_gunluk'],
      [N, '“Kandilli’deki payımı Kenan’a bırakıyorum. Kenan bir gün bir şey batıracak. Dedesinin elleri onda. O gün bu pay ona yetsin. Yetmezse yetmesin. Kimseden istemesin.”'],
      [N, 'Kenan masanın kenarını bırakıyor. Yirmi yıl önce. Kenan o zaman bir şirketin adını bile bilmiyordu.'],
      [N, 'Kenan’ın elleri masanın altına iniyor. Dizinin üstünde birbirini buluyor. Babaannen ona bakmıyor. Bakmaması bir şey söylüyor; ne söylediğini Kenan biliyor.'],
      [N, 'Bir saat önce Kenan borcunu ayakta, komisere yazdırdı. Babaannen yirmi yıl önce oturarak yazmış.', 'aciklanan_kenan'],
      [N, '“Sofrada bir sandalye boş kalsın. Rıfat’ın. Kırk yıl bu evin sofrasına oturmadı. Önüne bir tabak koyun. Yemesin. Otursun.”'],
      [N, 'Herkes masanın ucundaki boş sandalyeye dönüyor. Önünde bir tabak, bir bardak. Hatice koydu. Sabah. Kimseye sormadan.'],
      [N, 'Komşunun hasır sandalyelerinden biri. Ayağının biri kısa; altına katlanmış bir gazete sıkıştırılmış. Tabağın yanında bir çatal bile var. Bardakta çay. Soğumuş. Kimse dokunmamış.'],
      [N, 'Kenan sandalyeye uzanıyor. Belki kaldıracak. Belki düzeltecek. Elini yarı yolda geri çekiyor.'],
      [N, '“Nevzat Arslan’a. Kâğıdımı her eylül istedim. Bir eylül istemezsem ya ölmüşümdür ya artık istemiyorumdur. İkisinde de getir. Bir sofraya koy. Masayı kimin kurdurduğunu ben söyleyeyim. Ben söyleyemezsem sen söyle.”'],
      [N, 'Dün akşam Nevzat eşikteydi. Kâğıt elindeydi. Mektup gelmemişti. Kimse ona bu satırı okumamıştı.'],
      [N, 'Babaannen o kâğıdı bir saat önce kendi sesiyle okudu. Yirmi yıl önce de öyle istemiş.', 'aciklanan_muzeyyen'],
      [N, 'Nevzat bir saat önce söyledi. Oturarak. Yirmi yıl önce ondan istenen şeyi, istendiğini bilmeden.', 'aciklanan_nevzat'],
      [N, '“En küçük torunuma. İkinci kâğıt bu zarfta değil. Mahzende, sandığın ikinci dibinde. Sandığı sana açtıracağım. Mektubu sen bulacaksın. Ondan sonra bunu oku. Tek başına.”'],
      [N, '“M.K.”'],
      [N, 'Babaannen gözlüğünü yeniden takıyor. Masadakilere tek tek bakıyor. Kenan’a. Hatice’ye. Nevzat’a. Selim’e. Sana. En son boş sandalyeye. Orada duruyor.'],
      ['muzeyyen', 'Yirmi yıl önce yazdım. Bir kelimesini değiştirmezdim. Bir tek şunu bilmiyordum: bu sofra bahçede kurulacak. Bilseydim bir satır daha yazardım. Hava soğuk olursa şal getirin diye.'],
      [N, 'Okuyan kâğıdı çarşafa bırakıyor. Sayfanın altı boş. Kimse konuşmuyor. Yan yalının duvarında bir kedi yürüyor, duruyor, dönüp gidiyor.'],
      [N, 'Komşunun hanımı börek tabağını duvarın üstüne bırakıyor. Kalkıyor. Sandalyesini alıp içeri giriyor. Bazı şeyleri bir komşu duymamalı. Duydu ama.'],
      [N, 'Sen o mahzene dört gün önce indin. Hatice’nin fenerinin ardından. “Sandığı {ad} açsın” demişti babaannen. Yirmi yıl önce mi karar vermişti?']],
      next: 'v3' },

    v3: { set: 'bahce', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat'], lines: [
      ['nevzat', 'Ben bunu okumadım.'],
      ['muzeyyen', 'Biliyorum. Okusaydın gelmezdin. Senin de gururun var.'],
      ['nevzat', 'Mektup gelmedi. Ölmüş müdür, istemiyor mudur, bilmedim. İkisinde de geldim.'],
      [N, 'Babaannen Nevzat’a bakıyor. Uzun. Bir sofranın iki ucundan, kırk iki yılın iki ucundan. Ne öfke var o bakışta ne af. Bir hesabın son satırına bakan bir göz.'],
      ['muzeyyen', 'Üçüncüsünü yazmamışım. Hastane.'],
      [N, 'Nevzat gülmüyor. Bastonunun başını avucunda çeviriyor. Bir tur. Durduruyor.'],
      ['nevzat', 'Yirmi yıl önce yazmışsın. Kırk iki yıl her eylül “geri ver” dedin. Yirmi yıl da ölünce getirmemi istedin. Ben ikisini de yaptım. Birini bilerek, birini bilmeden.'],
      ['muzeyyen', 'Hep öyle yaptın Nevzat. Yarısını bilerek.'],
      [N, 'Selim babasına bakıyor. Nevzat oğluna bakmıyor. Çatlak tabağındaki ekmeği bir kere daha koparıyor. Yine yemiyor.'],
      [N, 'Kenan kâğıdı okuyanın önünden alıyor. Kandilli satırına bir daha bakıyor. Parmağıyla. Satırın altına bir çizgi çeker gibi. Çizmiyor. Kâğıdı yerine bırakıyor.'],
      [N, 'Kırk üçüncü mor zarf ceketinin cebinde. Nevzat’ın gözü bir an cebine kayıyor. Lavantayı duyuyor mu?', 'miras_mektup'],
      [N, 'Babaannen sana dönüyor.'],
      ['muzeyyen', 'Sandığı sana Hatice açtırdı. Ben söyledim ona. O gece. Kendi ağzımla söyleyemedim. Bir kâğıt bulsun istedim. Korkaklık. Yazdığım kâğıtta da yazıyor.'],
      [N, 'Mektubu mumun alevine sen tuttun o gece. Babaannenin yirmi yıl hazırladığı kâğıt bir dakikada kül oldu. Hatice onu bir kere okumuştu. Ezberledi.', 'kagit_kul'],
      [N, 'Mektup ceketinin iç cebinde dört gündür. Kenarları yumuşamış.', 'kagit_sende'],
      [N, 'Mektup Hatice’de. Dört gündür göğsünde taşıyor.', 'kagit_haticede'],
      [N, 'Selim masanın öbür ucunda. Ağzını açıyor. Kapatıyor. Babasına bakıyor. Nevzat ona başını sallamıyor. Selim yine de konuşmuyor. Bu sofrada sözü olmayan bir tek o.'],
      [N, 'Hatice kalkıyor.'],
      [N, 'Rıfat’ın taburesinden kalkıyor. Kapıya yakın köşeden. Taburenin bacağı çimene bir kere takılıyor.', 'hatice_secti'],
      [N, 'Babaannenin sağından kalkıyor. Babaannenin eli masanın üstünde, onun eline bir karış uzakta kalıyor.', 'hatice_sagda'],
      [N, 'Masanın öbür ucundan kalkıyor. Babaanneninkinin tam karşısındaki yerden. Arada beş tabak, kırk yıl.', 'hatice_karsida'],
      [N, 'Masanın ucundaki boş sandalyenin arkasına geçiyor. Elini arkalığına koyuyor. Sandalyenin kısa ayağının altındaki gazeteyi ayağıyla düzeltiyor. Sandalye sallanmıyor artık.'],
      ['hatice', 'Her sofrada koydum Hanımım. Kırk yıl. Mutfakta. Kendi masama. Bir tabak. Bir bardak. Kimse görmedi.'],
      ['muzeyyen', 'Ben gördüm.'],
      [N, 'Hatice babaannene bakıyor. Babaannen gözünü indirmiyor. Kırk yıl aynı mutfakta, aynı tabaklar, aynı bardak. Hatice mutfakta o fazladan tabağı her akşam koydu. Babaannen her akşam mutfağın kapısından geçerken gördü. İkisi de bir şey demedi.'],
      ['hatice', 'Neden demediniz?'],
      ['muzeyyen', 'Sen neden koydun?'],
      [N, 'Hatice cevap vermiyor. Babaannen de beklemiyor. Kırk yıllık bir soruya kırk yıllık bir soruyla cevap verilmiş. Masada kimse çatalını oynatmıyor.'],
      [N, 'Hatice elini sandalyeden çekiyor. Önlüğü yok; yine de elini önlüğün olacağı yerde kuruluyor. Sonra arkasını dönüyor.'],
      [N, 'Çimenden kulübeye doğru yürüyor. Hızlı değil. Yavaş da değil. Kırk yıllık adımı. Yolda çaydanlığı taşın üstünden alıyor. Elini yakmıyor; bezi hep cebinde.'],
      [N, 'Kulübenin kapısına varınca duruyor. Dönmüyor. Kapıyı itmiyor. Kaldırıyor. Kapı sıkışıyor; Rıfat’ın kapısı. Giriyor. Kapı aralık kalıyor.'],
      [N, 'Komiser defterine bakıyor. Yazacak bir şey yok. Dr. Aylin bir adım atıyor; babaannen başını sallıyor. Kimse peşinden gitmesin mi demek, biri gitsin mi?'],
      [N, 'Kenan sana bakıyor. Babaannen Hatice’nin sırtına bakıyor. Kimse kalkmıyor. Kim kalkacak?']],
      ipucu: 'Bu öğleden sonra kimin yanında durduğun, akşam kimin kapısının sana açık olacağını değiştirir.',
      choices: [
        { t: 'Hatice’nin peşinden git.', to: 'v4', set: 'hatice_pesinde', guven: { hatice: +1 }, toast: 'Hatice ayak sesini duydu. Durmadı. Ama yavaşladı.' },
        { t: 'Kal. Babaannenin yanındaki boş yere otur.', to: 'v4', set: 'sofrada_kaldin', guven: { muzeyyen: +1 }, toast: 'Babaannen elini masada sana doğru kaydırdı.' },
        { t: '“Ağabey. Halana sen git.”', to: 'v4', set: 'kenan_halaya', guven: { kenan: +1 }, toast: 'Kenan paltosunu sandalyede bıraktı.' }] },

    v4: { set: 'bahce', mood: 'bahce', on: ['muzeyyen', 'hatice', 'kenan', 'doktor'], lines: [
      [N, 'Kulübenin önünde bir kova. Hatice bardakları yıkıyor. Sen yaklaşınca bir bez uzatıyor. Kurulamak için. Bir şey demiyor. Sen kuruluyorsun. O yıkıyor.', 'hatice_pesinde'],
      ['hatice', 'Kırk yıl “Hatice” dedi bana. Bir kere “kızım” demedi. Ben de “Hanımım” dedim. Ödeştik.', 'hatice_pesinde'],
      [N, 'Bardağın birini kovaya geri bırakıyor. Temiz bardağı. Bir daha yıkıyor.', 'hatice_pesinde'],
      [N, 'Babaannenin yanına oturuyorsun. Boş sandalyeyle arasına. Babaannen elini senin elinin üstüne koyuyor. Eli soğuk. Bırakmıyor.', 'sofrada_kaldin'],
      ['muzeyyen', 'Yürüyüşüne bak. Kırk yıldır aynı. Hiç koşmadı bu kız. Bir kere bile.', 'sofrada_kaldin'],
      [N, 'Kenan çimenin ortasında duruyor. Sonra yürüyor. Kulübenin önünde Hatice’nin elinden kovayı alıyor. Hatice bırakıyor. Uzaktan ikisi bir resim gibi. Kimse konuşmuyor.', 'kenan_halaya'],
      [N, 'Kenan dönünce paltosunu sandalyeden alıyor. Giymiyor. Kolunda tutuyor. “Su taşıdık” diyor. Başka bir şey demiyor.', 'kenan_halaya'],
      [N, 'Sofra dağılıyor. Komiser defterini cebine koyup yokuşa iniyor; telsizi cızırdıyor. Selim babasının kolunu tutmuyor; yanında yürüyor. Nevzat bahçe kapısının direğinde bir kere durup yalıya bakıyor. Sonra arabaya biniyor. Araba kalkmıyor. Yokuşun dibinde bekliyor.'],
      [N, 'Perihan’ın kalemi defterin üstünde kalmış. Kendisi kalkmış. Kalemi almaya geri dönmüyor.', 'perihan_kaldi'],
      [N, 'Tabaklar toplanmıyor. Ekmek çarşafın ortasında. Zeytin çekirdekleri bir tabağın kenarında, sıra sıra. Babaannenin dizildiği gibi. Kırk yıldır.'],
      [N, 'Saat üç. Dr. Aylin saatine bakmıyor artık. Babaannenin yanına çömeliyor. Oksijen tüpünün göstergesine dokunuyor.'],
      ['doktor', 'Bir buçuk saat dedik Hanımefendi. Üç saat oldu. Ambulans yokuşun dibinde. Şoför iki kere aradı.'],
      ['muzeyyen', 'Bu gece burada kalacağım.'],
      ['doktor', 'Burada ev yok. Çatı yok. Tüp altı saat gider.'],
      ['muzeyyen', 'Kulübe var. Rıfat yirmi yıl o kulübede yattı. Çatısı akmadı.'],
      [N, 'Kenan doktora bakıyor. Doktor sana bakıyor. Babaannen kimseye bakmıyor. Kendi evinin kara pencerelerine bakıyor.'],
      ['kenan', 'Babaanne. Kalbin.'],
      ['muzeyyen', 'Kalbim seksen iki yıllık. Bu evin duvarlarından genç. Duvarlar ayakta.'],
      ['doktor', 'Duvarlar ilaç almıyor Hanımefendi.'],
      ['muzeyyen', 'Ben de almayacağım. Bir gece. Sabah çay içeceğim. Hatice demleyecek. Sofraya oturacağım. Sonra nereye isterseniz.'],
      [N, 'Babaannen “Hatice demleyecek” derken kulübeye bakıyor. Kulübenin kapısı aralık. İçeriden bir ses yok. Sonra bir ses. Bir bardağın bir kovaya bırakılışı. Babaannen bunu duyunca başını bir kere sallıyor. Kendi kendine.'],
      [N, 'Dr. Aylin bir şey diyecek. Demiyor. Tüpün göstergesine bir daha bakıyor. Bir şey hesaplıyor. Parmakları dizinin üstünde sayıyor.'],
      [N, 'Yan yalının hanımı duvarın üstünden bir battaniye uzatıyor. Kimse istemedi. Kimse almıyor da. Battaniye duvarın üstünde kalıyor.'],
      [N, 'Babaannen battaniyeye bakıyor. Sonra kulübeye. Rıfat’ın kulübesine. Yirmi yıl bir bahçıvanın uyuduğu, kırk yıl kimsenin girmediği oda. Kendisi bir kere bile girmedi mi? Bir kere girdi. Kâğıdı götürdüğü gün.'],
      [N, 'Dr. Aylin kalkıyor. Eğilip sana yaklaşıyor. Sesini alçaltıyor. “Bir gece” diyor. “Kalırsa bir gece. Sabah ne olacağını bilemem. Dönerse de bilemem. Ama dönerse ben bakarım.”'],
      [N, 'Babaannenin gece nerede uyuyacağına sen mi karar vereceksin?']],
      ipucu: 'Babaannenin bu geceyi nerede geçireceği, sabah sofrasında kimlerin oturacağını değiştirir.',
      choices: [
        { t: '“Kalsın. Kulübede. Tüpü ben taşırım.”', to: 'y1', set: 'babaanne_kaldi', guven: { muzeyyen: +1 }, toast: 'Babaannen gözlüğünü çıkarıp sildi.' },
        { t: '“Dönsün. Yarın sabah çaya yine getiririz.”', to: 'y1', set: 'babaanne_dondu', guven: { kenan: +1, muzeyyen: -1 }, toast: 'Babaannen “Yarın” dedi. Bir kere.' },
        { t: '“Hatice’ye sorun. Kırk yıl onun başında o durdu.”', to: 'y1', set: 'hatice_sorsun', guven: { hatice: +1 }, toast: 'Hatice kulübenin kapısında durdu. Düşündü.' }] },

    // ---------- Yanmış yalının içi, öğleden sonra ----------
    y1: { set: 'yali', bolum: 'Yalının içi · 16.10', mood: 'gece', on: ['komiser', 'memur', 'hatice', 'kenan'], lines: [
      [N, 'Babaannen kulübenin sedirinde. Tüp yanında. Battaniye duvardan alınmış. Kapı aralık.', 'babaanne_kaldi'],
      [N, 'Ambulans yokuşun dibinden ağır ağır kalkıyor. Babaannen camdan bakmıyor. Dr. Aylin bakıyor.', 'babaanne_dondu'],
      [N, 'Hatice bir süre kulübenin kapısında duruyor. Sonra “Kalsın” diyor. “Ben başındayım.” Doktor ona kartını veriyor. Hatice kartı önlüğünün olmadığı yere koyuyor. Cebine.', 'hatice_sorsun'],
      [N, 'Komiser yokuştan geri çıkıyor. Telsizini kapatmış. Sarı şeridi kaldırıyor. “Bir saat” diyor. “Ben yanınızdayım. Hiçbir şeye dokunmayın. Dokunursanız bana söyleyin.”'],
      ['komiser', 'Vasiyette bir mahzen geçti. Mahzen sağlam. Ama önce yukarıdan geçeceksiniz. Yukarısı sağlam değil.'],
      [N, 'Ön kapı yok. Menteşeleri var. Hol var; tavanı yok. Yukarıda gökyüzü. Aşağıda kara su birikintileri. Merdivenin yarısı havada bitiyor. Basamakların ucunda bir halı parçası, kıvrılmış, kömürleşmiş. Bir zamanlar kırmızıydı.'],
      [N, 'Ayakkabının altında cam çıtırdıyor. Konsolun yeri duvarda açık renkli bir dikdörtgen. Gümüş tepsi yok. Mektup açacağı yok. Ekmek bıçağı şimdi bahçede, bir tabağın kenarında.'],
      [N, 'Duvarlarda resimlerin yerleri. Dedenin portresinin yeri en büyüğü. Dört çivi. Bir tanesi eğrilmiş.'],
      [N, 'Askı duvarda. Kenan’ın kırmızı başlıklı anahtarı poşette, karakolda. Askının çivisi boş.'],
      [N, 'Merdivenin altında, ateşin ulaşmadığı bir köşede bir terlik. Babaanneninki değil. Hatice gece onları almıştı. Bu Kenan’ın. Çocukluğundan kalma, kenarı kemirilmiş. Kenan görüyor. Almıyor.'],
      [N, 'Mutfağın kapısından biri giriyor. Kırmızı bir dosya. Topuz. İcra memuru Nurten Hanım. Ayakkabılarını sıyırmamak için duvar dibinden yürüyor.'],
      ['memur', 'Kusura bakmayın. Kapıdan girdim. Kapı yoktu.'],
      ['komiser', 'Burası olay yeri Nurten Hanım.'],
      ['memur', 'Biliyorum Komiser Bey. Ben de olay yeri gibi bir dosya getirdim.'],
      [N, 'Dosyayı mutfağın sağlam tezgâhına açıyor. Banka. Takip. Tahliye. Beş gün.'],
      [N, 'Tezgâhın yarısı ayakta. Öbür yarısı ocağın arkasıyla birlikte kara bir oyuk. Nurten Hanım kâğıtlarını oyuğun tarafına koymuyor. Kenarlarını eliyle düzeltiyor.'],
      ['memur', 'Ben bu evde tespit yaptım. Önceki akşam. Hangi oda kimin, yazdım. Piyano, portre, yemek takımı, gümüşler. Şimdi hangisini yazayım? Yazacak oda kalmadı.'],
      [N, 'Hatice mutfağın arka kapısından giriyor. Bir kova suyla. Tezgâhın sağlam yarısını siliyor. Memurun dosyasının çevresini. Dosyaya dokunmadan.'],
      ['memur', 'Ev olay yeri. Olay yerinden kimseyi çıkarmam. Ama dosya yürüyor. Banka beş gün sonra bir anahtar ister. Anahtar teslim edecek kapı da yok, onu da yazarım.'],
      ['komiser', 'Benim raporum ev olay yeri diyor. Sizin dosyanız ev boşaltılsın diyor. Hangisi önce gelir?'],
      ['memur', 'Hangisini önce hâkim okursa. Kırk yıldır öyle.'],
      [N, 'Nurten Hanım kırmızı dosyadan bir kâğıt daha çıkarıyor. Bankanın avukatının dilekçesi. Bir satırın altı çizilmiş: “Borçlu malik.” Memur kalemin ucuyla satıra vuruyor. “Borçlu malik kim?” diyor. “Benim kâğıdımda bir ölü. Ölüden borç istenir mi?”'],
      ['memur', 'İpotek ölü bir adamın vekâletiyle konmuş. Bunu herkes biliyor artık. Bilmek yetmez. Bir hâkimin “dur” demesi lazım. Dilekçe bugün girerse hâkim yarın bakar.'],
      [N, 'Telefonunda akit tablosunun fotoğrafı. Malik vekili: Perihan Sayar. Tarih, imza, mühür. Memur ekrana eğiliyor. “Bunu ekleriz” diyor.', 'suret_alindi'],
      [N, 'Vekâlet itirazı tespit tutanağında zaten var. Memur onu kendi el yazısıyla hatırlıyor. “Ben yazmıştım” diyor. “O akşam. Kimse dinlemedi.”', 'ipotek_tutanakta'],
      [N, 'Ceketinin iç cebinde tapunun aslı. Malik hanesinde Rıfat. Memur ona bakınca ilk kez gülümsüyor. “Kâğıt yanmamış.”', 'kurtar_tapu'],
      [N, 'Tapunun aslı yandı. Memur omuz silkiyor. “Kâğıt yanar. Kayıt Beşiktaş’ta. Ben ondan çıkarırım.”', '!kurtar_tapu'],
      [N, 'Komiserin defterinde bugünün vasiyeti var. “Bir suret veririm” diyor komiser. “Hâkim okusun.”', 'vasiyet_tutanakta'],
      ['memur', 'Dilekçeyi kim imzalayacak? Benim kâğıdımda bir imza yeri var. Bir tane. Malik ölü. Mirasçı canlı. Zilyet canlı. Bir de bütün bunlara sebep olan kâğıt var. Hâkim hangisini önce okursa o.'],
      [N, 'Kenan holde, merdivenin altında. Havada biten basamaklara bakıyor. Çocukken o merdivenin tırabzanından kayardı; babaannen kızardı, Rıfat altta tutardı.'],
      [N, 'Hatice kovayı yere bırakmıyor. Kenan merdivenden gözünü ayırmıyor. Memurun kalemi tezgâhın üstünde. Kime uzatılacak?']],
      ipucu: 'Dilekçedeki imza, bu evin bir hâkimin önünde kimin sesiyle konuşacağını belirler. Kimi öne çıkarırsan, o bu evin yükünü biraz daha omzunda hissedecek.',
      choices: [
        { t: '“Hatice imzalasın. Malik o.”', to: 'y2', set: 'hatice_imzaladi', guven: { hatice: +1 }, toast: 'Hatice kovayı yere bıraktı. Ellerini eteğine sildi.' },
        { t: '“Perihan Hanım’ın vekâleti dilekçenin ilk satırına yazılsın. Kenan’ın fotoğraflarıyla.”', to: 'y2', set: 'perihan_dilekcede', guven: { kenan: +1 }, toast: 'Kenan başını kaldırdı. Üç taksit boşa gitmemişti.' },
        { t: '“Babaannem imzalasın. Kırk yıl bu evde oturan o.”', to: 'y2', set: 'babaanne_itiraz', guven: { muzeyyen: +1 }, toast: 'Memur dosyaya “zilyet” yazdı. Altını çizdi.' }] },

    y2: { set: 'yali', mood: 'gece', on: ['kenan', 'komiser', 'hatice'], lines: [
      [N, 'Hatice tezgâha geliyor. Kalemi alıyor. Adını yazıyor. Yalnızca adını. Soyadı yerinde kalem bir an duruyor. Sonra devam ediyor. Memur bakmıyor. Görmezden gelmeyi bilen biri.', 'hatice_imzaladi'],
      [N, 'Hatice imzayı atıp kalemi kapatıyor. “Kırk yıl bu evin tabaklarını saydım” diyor. “Şimdi de kâğıtlarını.”', 'hatice_imzaladi'],
      [N, 'Kenan telefonundan fotoğrafları gösteriyor. On dört gece. Otel lobisi. Sırtı boş klasör. Memur bir bir sayıyor. “Bunlar pahalı fotoğraflar” diyor. Kenan “Üç taksit” diyor.', 'perihan_dilekcede'],
      [N, 'Mont astarındaki fotoğraflar. Islak, kenarları kıvrık. Memur onları da dosyaya koyuyor.', 'foto_sakli'],
      [N, 'Memur babaannenin imzasını almaya gidiyor. Döndüğünde kâğıt elinde. “Titrek ama okunuyor” diyor. “Kırk yıllık zilyet. Hâkim sever.”', 'babaanne_itiraz'],
      [N, 'Memur dosyanın bir kopyasını hastaneye de bırakacak. “Hanımefendi okusun” diyor. “Ben gece yarısına kadar çalışırım. İcra hiç uyumaz.”', 'babaanne_dondu'],
      [N, 'Memur gidiyor. Komiser kapı olmayan kapıda duruyor. Saatine bakıyor. Yarım saat.'],
      [N, 'Salon. Ya da salondan kalan. Tavan yok. Ortada avize. Düşmüş, yamulmuş, kollarından biri parkeye saplanmış.'],
      [N, 'Kenan avizenin yanına çömeliyor. Kararmış mum yuvalarını sayıyor. Dudakları kıpırdıyor.'],
      ['kenan', 'Kırk sekiz. Nevzat Bey doğru saymış.'],
      [N, 'Kenan bir mum yuvasını parmağıyla temizliyor. Altından pirinç çıkıyor. Parlıyor. Bir tane. Kırk yedisi kara.'],
      ['kenan', 'Çocukken yılbaşında hepsini yakardık. Rıfat merdivenle çıkardı, tek tek. Babaannem aşağıdan sayardı. Bir tanesi hep sönerdi. Hangisi olduğunu hiç bulamazdık.'],
      [N, 'Kenan avizenin altındaki parkeye bakıyor. Avizenin düştüğü yerde parke çökmüş. Altında mahzenin tavanı. Ev katman katman. Sofra, salon, mahzen. Ateş ilk ikisini aldı. Üçüncüsü bekliyor.'],
      [N, 'Kenan ayağa kalkıyor. Ellerini cebine sokuyor. Başkasının paltosunun cepleri. Çıkarıyor.'],
      [N, 'Salonun köşesinde, piyanonun durduğu yerde parkenin rengi açık. Dört tekerlek izi. Kenan oraya bakıyor. Sonra pencereye. Pencere bir oyuk. Oyuktan iskele görünüyor.'],
      ['kenan', 'Bekir o gün şurada oturuyordu. Babaannemin sandalyesinde. Senedi dizinde tuttu, piyanoyu, portreyi, gümüşleri tek tek saydı. Ben ayakta dinledim. Sekiz ay önce okumadan imzaladığım kâğıdı o gün ilk kez dinledim. Okusaydım ne değişirdi?'],
      ['kenan', 'İpotek düşerse ev kurtulur. Borç kurtulmaz. Banka parayı şirketten ister. Şirket benim. Bir de Bekir’in senedi. Teminat yandı. Sigorta düştü. Senet duruyor.'],
      ['komiser', 'Bekir içeride. Tefecilik suç. Ama o senet bir kâğıt. Bir avukat bulur. Bulur.'],
      [N, 'Komiser kapı olmayan kapıdan dışarı bakıyor. Bahçede, kulübenin önünde, Hatice kovayı boşaltıyor. Su çimene yayılıyor. Komiser bir şey diyecek gibi oluyor. Demiyor. Yarım saat yirmi dakikaya iniyor.'],
      ['kenan', 'Kandilli. Babaannem yirmi yıl önce biliyormuş. Ben batıracağım diye yazmış. Haklı çıkmak için mi yazdı, beni kurtarmak için mi?'],
      [N, 'O gün Bekir’e “Borç bende” demiştin. Senin adın da o defterde. Kenan sana bakıyor. Bunu unutmamış.', 'borc_sende'],
      [N, 'Kenan bugün öğlen sofrada borcunu söylediğinde Nevzat “Ben öderim” demişti. Babaannen “Bu sefer olmaz” demişti. Teklif masada kaldı mı, gitti mi, kimse bilmiyor.', 'aciklanan_kenan'],
      [N, 'Rıfat’ın ödeme defteri ceketinde. Yirmi yıl, iki yüz kırk taksit. Kenan defteri görüyor. Gözünü kaçırmıyor.', 'odeme_defteri'],
      [N, 'Kenan avizenin kolunu bir kere daha tutuyor. Pirinç ellerini karartıyor. Avucuna bakıyor. Kara. Siliyor. Paltoya. Başkasının paltosuna. Sonra fark ediyor. Elini indiriyor.'],
      ['kenan', 'Nevzat Bey sabah aradı. Öğlenden önce. “Kâğıtsız” dedi. “Senet istemem. Faiz istemem.” Kırk iki yıl kâğıt biriktiren adam.'],
      [N, 'Kenan avizenin kolunu tutuyor. Çekmiyor. Bırakmıyor. Bu borcu kim taşıyacak?']],
      ipucu: 'Kenan’ın borcunu kimin parası kapatırsa, Kenan o kapıya bir daha başka gözle bakacak. Bazı paralar borcu kapatır, bazıları yeni bir kapı açar.',
      choices: [
        { t: '“Kandilli payını al. Babaannen senin için ayırmış.”', to: 'm1', set: 'kandilli_kenan', guven: { muzeyyen: +1 }, toast: 'Kenan avizenin kolunu bıraktı.' },
        { t: '“Nevzat Bey’in parasını al. Kâğıtsızsa kâğıtsız.”', to: 'm1', set: 'nevzat_parasi', guven: { kenan: +1, hatice: -1 }, toast: 'Hatice mutfakta bir bardağı fazla sert bıraktı.' },
        { t: '“Yarısı benim. Senedin altına ben de imza atarım.”', to: 'm1', set: 'borc_yari', guven: { kenan: +1 }, toast: 'Kenan güldü. Üç gündür ilk kez.' }] },

    // ---------- Mahzen: ikinci kâğıt ----------
    m1: { set: 'mahzen', bolum: 'Mahzen · 18.00', mood: 'gece', on: [], lines: [
      [N, 'Kenan babaannesini aramaya gidiyor. Kandilli’yi soracak. Kapı olmayan kapıdan çıkarken başını eğiyor.', 'kandilli_kenan'],
      [N, 'Kenan telefonu kulağına götürüyor. Nevzat’ın numarası. Çalıyor. Kenan kapatmıyor.', 'nevzat_parasi'],
      [N, 'Kenan cebinden bir kalem çıkarıyor. Avizenin yanındaki kara toza bir şey yazıyor. Siliyor. “Yarın” diyor. “Bekir’in avukatına birlikte.”', 'borc_yari'],
      [N, 'Komiser mahzenin kapısını açıyor. Mutfağın altında, taş basamaklar. Elektrik yok. Elinde bir fener, sana uzatıyor. Kendisi üstte kalıyor.'],
      ['komiser', 'Vasiyet tek başına dedi. Ben buradayım. Bağırırsanız gelirim.'],
      [N, 'Basamaklar soğuk. Ateş buraya inmemiş. Yalnızca kokusu inmiş. Taş, rutubet, eski şarap. Bir de is.'],
      [N, 'Fenerin ışığı duvarlarda geziniyor. Şarap rafları. Boş şişeler. Bir köşede eski bir bisiklet; Kenan’ın. Bir köşede küçük bir sandal küreği; kimin olduğunu bilmiyorsun. Mahzen kırk yıl kimsenin atmadığı şeylerle dolu.'],
      [N, 'Sandık yerinde. Dört gün önce açtığın gibi. Kapağı kapalı. Arkasında, duvara gömülü, paslı demir kapı.'],
      [N, 'Sandığın üstünde toz yok. Biri silmiş. Dört günde bir mahzene kim iner? Hatice. Belki dün gece. Belki bu sabah, çaydan önce. Toz silmek onun dua etme biçimi.'],
      [N, 'Pirinç anahtar boynunda. Kilide uyuyor. Çeviriyorsun. Hatice o gece “Benim elim titriyor” demişti. Senin elin titremiyor. Bu sefer.', 'anahtar'],
      [N, 'Kilit o geceden beri kilitlemiyor. Kapak kendiliğinden kalkıyor.', '!anahtar'],
      [N, 'İçeride mücevher kutuları. Eski faturalar. Babanın nüfus kâğıdı. Tapunun ve mektubun durduğu yer boş.'],
      [N, 'Sandığın dibine vuruyorsun. Ses boş. Kenarda bir tahta çivisiz. Tırnağını sokuyorsun. Tahta kalkıyor. Denizci bir dedenin yaptırdığı sandık. Denizciler her şeyi iki kat saklar.'],
      [N, 'İkinci dipte bir kâğıt. Kalın, noter kâğıdı, mavi damgalı. Bir de üstüne iğnelenmiş küçük bir sayfa. Babaannenin yazısı. Bu sefer kısa.'],
      [N, 'Feneri sandığın kenarına yaslıyorsun. Işık kâğıdın üstüne düşüyor. Yukarıdan komiserin öksürüğü. Sonra hiçbir ses. Dört gün önce burada Kenan merdivenin son basamağında durmuştu. Şimdi basamaklar boş.'],
      [N, '“Sandığı açtın. Mektubu okudun. Cevdet ‘Müzeyyen bilmez’ yazmış. Bildim. Hep bildim. Kırk yıl onun için bilmez kaldım.”'],
      [N, '“Mart 1986. Hatice bir tabak kırdı. Ertesi hafta Beyoğlu’nda bir notere gittim. Hatice’yi evlat edinmek için kâğıt yazdırdım. Kızım olsun diye. Adım onun olsun diye. İmzaladım.”'],
      [N, 'Noter kâğıdını açıyorsun. Evlat edinen: Müzeyyen Karahanlı. İmza var. Yatık, sert. Evlat edinilen: Hatice. Hanesi boş. Altında bir hane daha: “Ailesinin rızası.” O da boş.'],
      [N, 'İmza dört gün önce sofrada gördüğün imzayla aynı. Vasiyetin altındakiyle aynı. Kırk yılda bir harfi bile değişmemiş. Bir kadın bir kere imza atmayı öğrenmiş, bir daha başka türlü atmamış.'],
      [N, '“Kulübeye götürdüm. Rıfat okudu. Yırtmadı. Geri verdi. ‘Hanım’ dedi. ‘Kızım kimsenin evlatlığı olmaz. Bu evin kızıysa kendi ayağıyla olur. Kâğıtla olursa kâğıt bir gün yırtılır.’”'],
      [N, '“Kâğıdı buraya koydum. Kırk yıl ‘Hatice’ dedim. ‘Kızım’ demedim. Herkes kibrimden sandı. Rıfat’ın sözüydü. Ben de kibrimi o söze kılıf yaptım. İkisi de doğru.”'],
      [N, '“Bu kâğıdı ne yapacağını ben bilmem. Hatice’ye hiç sorulmadı. Sen sor ya da sorma. M.K.”'],
      [N, 'Fenerin ışığı titriyor. Senin elin değil. Pil.'],
      [N, 'Noter kâğıdının tarihi: 17 Mart 1986. Tabağın kırıldığı haftanın sonu. Kâğıdın kenarında bir iz. Bir bardağın dibi. Çay. Biri bu kâğıdı bir masaya koymuş, üstüne bardağını koymuş, kaldırmayı unutmuş.'],
      [N, 'Kulübedeki masa. Rıfat’ın masası. Bugün öğlen üstünde çarşaf vardı. Kırk yıl önce bu kâğıt vardı. Rıfat okurken çayını kâğıdın üstüne koymuş. Kızını vermeyen bir adam, bir bardağı nereye koyduğuna bakmamış.'],
      [N, 'Dört gündür kırk yıllık bir kibrin ortasında durduğunu sanıyordun. “Affedemedim ama gönderemedim” diyen bir kadın. Kocasının kızını kalfa yapan bir hanım. Şimdi elinde imzalı bir kâğıt var. Reddeden o değildi.'],
      [N, 'Kırk yıl “Hatice” dedi. Bir mutfakta “Bu evin tabağı senin tabağın” dedi. Bayramlarda lavanta kokulu mendiller verdi. Hatice hiçbirini kullanmadı. Çekmecesinde durdu. Yandı.'],
      [N, 'Rıfat ölünce babaannen bu kâğıdı Hatice’ye neden vermedi? Rıfat’ın sözü ölümle bitmez mi? Vekâlet ölümle biter. Söz?'],
      [N, 'Bir de sen. Sandığı sana açtırdı. Mektubu sana buldurdu. Bu kâğıdı sana okuttu. Kırk yıllık bir sırrı torununa devretti. Devretmek mi, yüklemek mi?'],
      [N, 'Demir kapının ardından o uğultu. Dört gün önce kulağını dayadığında duymuştun. Su gibi. Ya da çok eski bir motor gibi. Yangından sonra daha yüksek mi?', 'demir_kapi'],
      [N, 'Kâğıtları üst üste koyuyorsun. Noter kâğıdı, babaannenin notu. İkisi de avucunun içinde. Hafif. Kırk yıl bu hafiflikte bir şey bir sandığın dibinde durmuş, bir evin bütün ağırlığını taşımış.'],
      [N, 'Merdivenden ayak sesi. Komiserin değil. Düz ayakkabı. Taşları bilen ayaklar. Hatice son basamakta duruyor. Elinde bir fener. Senin elindeki kâğıda bakıyor. Neyi gördü?']],
      route: [['!anahtar', 'm2'], ['demir_kapi', 'm2k'], ['', 'm2']] },

    m2: { set: 'mahzen', mood: 'gece', on: ['hatice'], lines: [
      ['hatice', 'Komiser Bey merdivenin başında. “Tek başına” dedi. Ben yine de indim. Kimse bana inme demedi.'],
      [N, 'Kâğıt elinde. Mavi damga fenerin ışığında. Hatice bir adım daha atmıyor. Bekliyor.']],
      ipucu: 'Bu kâğıdın gideceği el, Hatice’nin bu eve bundan sonra nasıl bakacağını değiştirir. Bazı kâğıtlar okununca küçülür, bazıları büyür.',
      choices: [
        { t: 'Kâğıdı Hatice’ye uzat. “Oku.”', to: 'i1', set: 'evlatlik_haticeye', guven: { hatice: +1 }, toast: 'Hatice feneri basamağa bıraktı. İki eliyle aldı.' },
        { t: 'Kâğıdı katla. “Önce babaanneme götüreceğim. İmza onun.”', to: 'i1', set: 'evlatlik_babaanne', guven: { muzeyyen: +1 }, toast: 'Hatice kenara çekildi. Merdiveni sana bıraktı.' },
        { t: 'Kâğıdı ikinci dibe geri koy. Tahtayı kapat.', to: 'i1', set: 'evlatlik_sandikta', toast: 'Tahta yerine oturdu. Ses çıkmadı.' }] },

    m2k: { set: 'mahzen', mood: 'gece', on: ['hatice'], lines: [
      ['hatice', 'Komiser Bey merdivenin başında. “Tek başına” dedi. Ben yine de indim. Kimse bana inme demedi.'],
      [N, 'Kâğıt elinde. Mavi damga fenerin ışığında. Hatice bir adım daha atmıyor. Bekliyor.'],
      [N, 'Fenerin ışığı demir kapıya kayıyor. Kilidin yerindeki pirinç çapa parlıyor. Boynundaki anahtarın başında aynı çapa var.']],
      ipucu: 'Bu kâğıdın gideceği el, Hatice’nin bu eve bundan sonra nasıl bakacağını değiştirir. Bir de kapı var; dedenin kimseyi yaklaştırmadığı kapı.',
      choices: [
        { t: 'Kâğıdı Hatice’ye uzat. “Oku.”', to: 'i1', set: 'evlatlik_haticeye', guven: { hatice: +1 }, toast: 'Hatice feneri basamağa bıraktı. İki eliyle aldı.' },
        { t: 'Kâğıdı katla. “Önce babaanneme götüreceğim. İmza onun.”', to: 'i1', set: 'evlatlik_babaanne', guven: { muzeyyen: +1 }, toast: 'Hatice kenara çekildi. Merdiveni sana bıraktı.' },
        { t: 'Kâğıdı ikinci dibe geri koy. Tahtayı kapat.', to: 'i1', set: 'evlatlik_sandikta', toast: 'Tahta yerine oturdu. Ses çıkmadı.' },
        { t: 'Kâğıdı cebine koy. Anahtarı boynundan çıkar. Demir kapıya yürü.', to: 'p_deniz', set: 'kapiya_indi', guven: { hatice: +1 }, toast: 'Hatice feneri kaldırdı. Arkandan geliyordu.' }] },

    // Gizli son: demir kapı (yalnızca anahtar + demir_kapi).
    p_deniz: { set: 'mahzen', mood: 'gece', on: ['hatice'], lines: [
      [N, 'Anahtarı çapanın ortasına bastırıyorsun. Delik yok. Çapa içeri gömülüyor. Bir tık. Sonra bir tık daha. Kırk yıldır dönmemiş bir şey dönüyor.'],
      ['hatice', 'Deden bu kapıya kimseyi yaklaştırmazdı {kh}. Bana anahtarı verirken “Neyi açtığını sorma” dedi.'],
      ['hatice', 'Sormadım. Kırk yıl. Bugün sorarım.'],
      [N, 'Hatice’nin sesi mahzenin taşlarında dönüp geri geliyor. Yukarıda komiserin ayak sesi bir an duruyor. Sonra devam ediyor.'],
      [N, 'Anahtar çapanın içinde kalıyor. Çekemiyorsun. Hatice elini senin elinin üstüne koyuyor. Birlikte bir tur daha çeviriyorsunuz. Taşın içinden, çok derinden, bir zincirin çözüldüğünü duyuyorsunuz.'],
      [N, 'Kapı içeri açılmıyor. Yana kayıyor. Taşın içinde bir ray. Arkasında dar, nemli bir tünel. Duvarlarda tuz. Aşağıya inen basamaklar. Basamakların ucunda su sesi.'],
      [N, 'Uğultu artık uzaktan gelmiyor. Tam önünüzden geliyor. Fenerin ışığı suyun yüzünde kırılıyor. Suyun yüzünde, pirinç bir şey.'],
      [N, 'Yukarıda komiser “Her şey yolunda mı?” diye sesleniyor. Cevap vermiyorsun. Hatice de vermiyor. Bir basamak daha iniyorsunuz. Su ayak bileğinizde. Ne gördün?']],
      next: 'yon' },

    // ---------- Yalının iskelesi, akşam ----------
    i1: { set: 'iskele', bolum: 'İskele · 19.40', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Hatice kâğıdı okuyor. Fenerin ışığında. Bir kere. Katlıyor. Bir daha açmıyor. Göğsüne koymuyor. Elinde tutuyor. “Dedem” diyor. Yalnızca bu. Sonra merdivenden çıkıyor. Senden önce.', 'evlatlik_haticeye'],
      [N, 'Kâğıdı babaannene götürdün. Kendi imzasına baktı. Kırk yıllık. “Hâlâ benim elim” dedi. Kâğıdı yastığının altına koydu. Hatice’ye bir şey söylemedi.', 'evlatlik_babaanne'],
      [N, 'Babaannen hastanede. Pencerede otopark, bir çam, bir parça gök. Dr. Aylin “Uyudu” diye yazdı.', 'babaanne_dondu'],
      [N, 'Tahta yerine oturdu. Hatice bir şey sormadı. Merdivenden çıkarken bir kere dönüp sandığa baktı. Sonra sana.', 'evlatlik_sandikta'],
      [N, 'Akşam. Güneş karşı kıyının arkasına inmiş. Kandilli’nin pencereleri tek tek yanıyor.'],
      [N, 'Mahzenden çıktığında komiser saatine bakmamıştı. “Bir saat” demişti. İki saat olmuş. Şeridi yeniden gerdi, bir şey demedi, yokuştan indi. “Yarın” dedi yalnızca. “Rapor yarın.”'],
      [N, 'İskelenin tahtaları ılık. Bütün gün güneş almış. Ayakkabılarını çıkarıyorsun. Çocukken burada yalınayak koşardınız. Babaannen pencereden “Kıymık!” diye bağırırdı. Kimse dinlemezdi.'],
      [N, 'İskelenin dördüncü halkasının yanında paslı halka. Dün gece bağladığın düğüm hâlâ orada. Suyun içinde gerilip gevşiyor.'],
      [N, 'Bahçeden basamaklara bir baston iniyor. Nevzat. Yavaş. Her basamakta durup soluklanmıyor; her basamakta duruyor.'],
      [N, 'Nevzat iskelenin başında duruyor. Tahtaya bakıyor. Ucundaki babaya. Bastonunu iki tahtanın arasındaki boşluğa sokmamak için ucunu bir kere yokluyor.'],
      [N, 'Ters sandal yerinde. Komiserin ekibi altındaki poşeti almış. Tahtaların arasındaki izmarit de yok. İskele temiz. Önceki gece bu tahtalardan biri benzin taşıdı.'],
      ['nevzat', 'Simit sepetini buraya koyardım. Bu babanın dibine. Rıfat iskeleyi sularken beni kovmazdı. Hanım kovardı. Sonra mutfaktan çay gönderirdi.'],
      ['nevzat', 'Şekerli. Ondan sonra hiç şekerli içmedim.'],
      [N, 'Nevzat babanın üstüne eğiliyor. Eliyle tahtayı yokluyor. Bir çentik. Çocuk eliyle, çakıyla açılmış. N. Kırk yıldan fazla. Su, tuz, ayak. Silinmemiş.'],
      ['nevzat', 'Rıfat görmüştü. Bir şey demedi. Ertesi gün tahtayı zımparalamadı. Bıraktı.'],
      [N, 'Dün şafakta, yangından sonra, onu bahçe kapısından kovmuştun. Bugün iskeleye kadar inmiş.', 'nevzat_kovuldu'],
      [N, 'Dün şafakta, yangından sonra, ikiniz bahçe kapısında konuşmadan durmuştunuz. Bugün de bir süre konuşmuyor.', 'nevzat_sessiz'],
      [N, '“Kırk iki yıl önce de bir gece bir haber beklemiştim” demişti. Bu sefer haber geldi. Zarfın içinde.', 'nevzat_bekleyis'],
      [N, 'Dün akşam kâğıdı ondan istemiştin. Vermemişti. Bugün sofraya kendi koydu.', 'kagidi_istedin'],
      [N, 'Ceketinin iç cebinden ipe bağlı bir deste çıkarıyor. Mor. Kalın. Babanın üstüne koyuyor. Rüzgâr kenarlarını kıpırdatıyor.'],
      [N, 'Zarfların hiçbirinde ad yok. Hiçbirinde pul yok; elden bırakılmışlar. Kenarları sararmış. Bazılarının kapağı açılıp yeniden kapatılmış. Bazıları hiç açılmamış.'],
      ['nevzat', 'Onun. Bende durmasının bir anlamı kalmadı. Siz verin. Ben veremem. Kulübeye kadar yürüyemem; yürürsem dönemem.'],
      [N, 'Kırk üçüncü eylül mektubu senin cebinde. Destenin yanına koysan deste tamamlanır. Elin cebine gidiyor. Duruyor.', 'miras_mektup'],
      [N, 'Nevzat denize bakıyor. Bir vapur Kandilli’ye yanaşıyor. Işıkları suda uzuyor.'],
      ['nevzat', 'Sabahları vapurdan piyano duyardım. Bu pencereden. Kimin çaldığını bilmeden. Sonra bir düğünde tanıştık. Sorduğumda “Ben çalmam” dedi. Yalan söyledi. Ben de inandım. İkimiz de hep böyleydik.'],
      [N, 'Nevzat sana dönüyor. Gözleri yaşlı bir adamın gözleri. Sulanmış değil. Yorgun.'],
      ['nevzat', 'Bir şey soracağım. Hukuk sormuyor. Ben soruyorum. O kâğıtta bir madde vardı. Satılırsa ilk teklif bana. Müzeyyen imzaladı. Hatice Hanım imzalamadı. Hiçbir hâkim beni dinlemez.'],
      ['nevzat', 'Yine de soracağım. Kırk iki yıl beklemiş bir adam bir soru sorabilir. Bu ev satılacak mı?'],
      [N, 'Paslı halkada düğüm geriliyor. Bir vapur geçiyor. Dalgası iskelenin ayaklarına çarpıyor. Nevzat bastonuna dayanmış, cevabı bekliyor. Ne diyeceksin?']],
      ipucu: 'Nevzat’a verdiğin cevap, kırk iki yıllık bir sorunun kapanıp kapanmayacağını belirler. Bir cevap evi bağlar, bir cevap evin sahibine döner, bir cevap kapıyı aralık bırakır.',
      choices: [
        { t: '“Satılmayacak. Maddeyi de unutun.”', to: 'i2', set: 'satilmayacak', guven: { selim: +1 }, toast: 'Bahçede, ağaçların arasında Selim durdu. Duymuştu.' },
        { t: '“Bana sormayın. Hatice’ye sorun. Ev onun.”', to: 'i2', set: 'nevzat_haticeye', guven: { hatice: +1 }, toast: 'Nevzat bastonunu kulübeye doğru çevirdi. Yürümedi.' },
        { t: '“Belki. Fiyatınızı söyleyin.”', to: 'i2', set: 'nevzat_fiyat', guven: { kenan: +1 }, toast: 'Nevzat bir rakam söyledi. Sekiz haneli.' }] },

    i2: { set: 'iskele', bolum: 'İskele · 21.10', mood: 'gece', on: ['selim'], lines: [
      ['nevzat', 'Anladım. Kırk iki yıl “belki” diyen bir kadına benzemiyorsunuz. Sesiniz onunki.', 'satilmayacak'],
      [N, 'Nevzat babaya dokunuyor. Sepeti koyduğu yere. Sonra basamaklara dönüyor. Bastonun sesi yukarı çıkıyor, uzaklaşıyor.', 'satilmayacak'],
      ['nevzat', 'Hatice Hanım’a. Doğru. Ev onun. Ben ona hiçbir şey sormadım. Kırk yıl kapıyı o açtı. “Hoş geldiniz” dedi. Ben “Teşekkür ederim” dedim. O kadar.', 'nevzat_haticeye'],
      [N, 'Nevzat kulübenin ışığına bakıyor. Yürümüyor. Kulübenin ışığı yanıp duruyor. Sonra basamaklardan çıkıyor.', 'nevzat_haticeye'],
      ['nevzat', 'Rakamı söyledim. Bekirlerin, bankaların, hepsinin. Üstünde bir de sizin için. Kâğıdı Hatice Hanım imzalar. Siz yalnızca evet dersiniz.', 'nevzat_fiyat'],
      [N, 'Nevzat kartını babanın üstüne, mor destenin yanına bırakıyor. Kabartma A. Basamaklardan çıkıyor. Kart rüzgârda bir kere kalkıyor, düşmüyor.', 'nevzat_fiyat'],
      [N, 'Mor deste babanın üstünde kalıyor. Rüzgâr ipin ucunu kıpırdatıyor. Kırk iki eylül. Kulübeye yüz adım. Kim taşıyacak?'],
      [N, 'Bir saat geçiyor. Kulübeden bir öksürük. Sonra bir bardağın tabağa konuşu. Yokuşta bir köpek havlıyor. İskelenin altında su, taşlara vurup geri çekiliyor.'],
      [N, 'Telefonun titriyor. Nurten Hanım. Mesaj kısa.'],
      [N, '“Malikin dilekçesi kayda girdi. Hâkim yarın onda bakacak. Hatice Hanım’ın imzası güzel. N.”', 'hatice_imzaladi'],
      [N, '“Ölü adamın vekâleti dilekçenin ilk sayfasında. Hâkim önce onu okuyacak. Ağabeyinize söyleyin, fotoğraflar işe yaradı. N.”', 'perihan_dilekcede'],
      [N, '“Zilyet itirazı alındı. Bu gece o evden kimse çıkmıyor. Hanımefendinin eli titrekti, imzası değil. N.”', 'babaanne_itiraz'],
      [N, 'Basamaklardan başka bir ayak sesi. Hızlı. Selim. Ceketi yok. Gömleğinin kolları kıvrık. Elinde iki bardak çay. Hatice vermiş.'],
      [N, 'Hatice çayı vermiş. Bir bardak değil, iki. Selim’e “Birini götür” demiş. Selim kime götüreceğini sormamış.'],
      [N, 'Bardağın birini sana uzatıyor. Yanına oturuyor. Dizini çekmiyor. Dünkü gibi.', 'selim>=3'],
      [N, 'Bardağı babanın üstüne koyuyor. Senin yanına değil. İki adım öteye oturuyor.', 'selim<3'],
      ['selim', 'Yarın dokuzda Kadıköy. Bilirkişi. Öğlen savcılık. Vahap’ın ifadesi hazır. Kurutma kâğıdı bende. Bir de babam.'],
      [N, 'Selim “bir de babam” derken sesi değişmiyor. Bir kalemi listeye ekler gibi. Bardağını babanın üstüne koyuyor. Sonra geri alıyor. Elleri boş durmayı bilmiyor.'],
      [N, 'Senet ceketinin iç cebinde. Selim bunu biliyor. Gözü cebine gidiyor. Bir kere.', 'senet_sende'],
      [N, 'Selim gömleğinin düğmesine dokunuyor. Senet hâlâ orada. Göğsünde. Dört gündür.', 'senet_selimde'],
      ['selim', 'Senedi bu sabah kasadan aldım. Babam şifreyi değiştirmemiş. Kırk iki yıl. Yirmi iki, dokuz, seksen dört.', 'senet_kasada'],
      [N, '“Ya o ya şirket” demişti Nevzat, düğünden bir hafta önce. Selim şirketi seçmişti. Sonra hiçbirini.', 'dugun_soruldu'],
      [N, 'Kenan dört ay önce Selim’e sormuştu: “Perihan Sayar sizin avukatınız mı?” Selim cevap vermemişti. Kenan haklıydı.', 'selime_kenan'],
      ['selim', 'Babam “Bir kere titredim, iki oldu” dedi bugün. Üçüncüsü yarın olacak. Ben olacağım.'],
      [N, 'Selim mor desteyi görüyor. Babanın üstünde. İpine dokunuyor. Kasada gördüğü deste. Açmamıştı. Şimdi de açmıyor.'],
      ['selim', 'Bunları kasada gördüm. O gece. Senedin yanında. Babam senedi kasaya koyarken bunları hiç kımıldatmamış. Tozları aynı yerdeydi.'],
      ['selim', 'Üç yıl önce bu iskelede babaannen bana babamın adını söyledi. Ben de sana söyleyemedim. Gittim. Şimdi babamın adını bir savcıya söyleyeceğim. Bu sefer kaçmak yok.'],
      [N, 'Babası bugün her şeyi tutanağa kendisi yazdırdı. Savcı yine de soracak. Oğlu yine de anlatacak.', 'aciklanan_nevzat'],
      ['selim', 'Yarın gelir misin? Bir tanık lazım değil. Avukatım var. Bilirkişim var. Vahap var. Sana sormak için soruyorum.'],
      [N, 'Paslı halkadaki düğüm suyun içinde gerilip gevşiyor. Selim ona bakıyor. Bilmiyor kimin bağladığını. Sormuyor. Bir vapurun ışığı yüzünden geçiyor, gidiyor.'],
      [N, 'Selim bardağını iki eliyle tutuyor. Çay soğumuş. İçmiyor. Üç yıl önce bu iskelede bir soru sormadan gitmişti. Bu sefer sordu. Cevabın ne?']],
      ipucu: 'Selim’e vereceğin cevap, yarın onun hangi koridorda kiminle oturacağını belirler. Bazı cevaplar bu iskelede biter; bazıları buradan başlar.',
      choices: [
        { t: '“Geleceğim. Yanında oturacağım. İfadenin altına ben de imza atacağım.”', to: 'f_son', if: 'selim>=4', set: 'imza_birlikte', guven: { selim: +1 }, toast: 'Selim bardağı bıraktı. Elini uzattı. Tuttun.' },
        { t: '“Git. Kendi ayağınla. Ben burada lazımım.”', to: 'i3', set: 'selim_yalniz', guven: { selim: +1 }, toast: 'Selim başını salladı. Bu sefer kaçmadı.' },
        { t: '“Gitme. Babana karşı imza atma. Bu ev buna değmez.”', to: 'i3', set: 'selim_vazgec', guven: { selim: -1 }, toast: 'Selim ayağa kalktı. Bardağı babanın üstünde bıraktı.' }] },

    i3: { set: 'iskele', bolum: 'İskele · 23.40', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Selim yokuşu çıkıyor. Yarın sabah dokuzda Kadıköy’de olacak. Yalnız. Kendi seçtiği gibi.', 'selim_yalniz'],
      [N, 'Selim yokuşu çıkıyor. Bir yerde duruyor. Dönmüyor. Sonra yine yürüyor. Yarın gidecek mi? Gidecek. Sana söylemeden.', 'selim_vazgec'],
      [N, 'Gece. Yan yalının ışığı söndü. Kulübenin penceresinde bir lamba. Babaannenin tüpünün hışırtısı bahçeyi geçip iskeleye kadar geliyor.', 'babaanne_kaldi'],
      [N, 'Gece. Kulübenin penceresinde bir lamba. Hatice babaannenin başında. Tüpün hışırtısı iskeleye kadar geliyor.', 'hatice_sorsun'],
      [N, 'Gece. Kulübenin penceresinde bir lamba. Hatice tek başına. Babaannen hastanede. Doktor on birde aradı: “Uyuyor.”', 'babaanne_dondu'],
      [N, 'Basamaklardan Kenan iniyor. Başkasının paltosu omzunda. Uyuyamamış. Yanına oturuyor. Ayaklarını suya sarkıtmıyor; çocukken sarkıtırdı.'],
      ['kenan', 'Kandilli’yi aradım. Ev duruyor. Pay duruyor. Babaannem “Senindi zaten” dedi. Yirmi yıldır benimmiş. Bilmiyordum.', 'kandilli_kenan'],
      ['kenan', 'Nevzat açtı. “Kâğıtsız” dedi bir daha. Sabah hesaba geçer. Bekir kapanır. Banka kapanır. Ben bir adama borçlu kalırım. Kâğıtsız.', 'nevzat_parasi'],
      ['kenan', 'Yarın Bekir’in avukatına birlikte gideceğiz. İki imza. Kardeş kardeş. Babaannem duyunca güldü.', 'borc_yari'],
      [N, 'Kenan mor desteyi görüyor. Babanın üstünde. Dokunmuyor.'],
      ['kenan', 'Bunlar ne?'],
      [N, 'Söylüyorsun. Kırk iki eylül. Kırk iki “Kâğıdımı geri ver.” Kenan uzun süre bir şey demiyor. Sonra gülüyor. Sessiz.'],
      ['kenan', 'Babaannem her eylül bir hafta kimseyle konuşmazdı. Migren derdi. Kapısını kilitlerdi. Ben de “Kadın hâli” derdim. Kırk iki yıl mektup yazıyormuş.'],
      [N, 'Ceketinde dolma kalem. Ucu kuru. Babaannenin nişan kalemi. Kenan ona bakıyor. “Ondan ne yazılır?” diyor. Bilmiyorsun.', 'miras_kalem'],
      [N, 'Alyans serçe parmağında. Haziran 1964. Kenan parmağını görüyor. Bir şey demiyor.', 'miras_alyans'],
      [N, 'Manolyaya dayalı portre karanlıkta. Dedenin yüzü görünmüyor. Yaldızlı çerçeve görünüyor.', 'kurtar_portre'],
      [N, 'Kumkapı’dan dönen defter Kenan’ın paltosunda. Dedenin 1984 defteri. Kenan dizine koyuyor. Açmıyor.', 'defter_kenanda'],
      [N, 'Kenan suya bakıyor. Yıllar önce bu iskelenin ucundan sekiz yaşında bir çocuk düştü. Sen. Kenan peşinden atladı. Rıfat ikinizi çıkardı. Düğüm o yaz öğretildi.'],
      ['kenan', 'O gün suda seni tutamadım. Elimden kaydın. Rıfat tuttu. Sonra bana bir halat verdi. “Bir daha birinin peşinden atlarsan önce bunu bağla” dedi. Ben bağlamadım. Hiçbir şeyi bağlamadım. Atladım hep.'],
      ['kenan', 'Rıfat yirmi yıl her ayın biri yürüdü. Kumkapı’ya. Babaannem pazara gidiyor sandı. Biz bunu bir haftada öğrendik. Bir haftada her şeyi öğrendik.'],
      ['kenan', 'Yarın ne olacak {ad}? Hâkim. Savcı. Banka. Bekir. Hepsi kâğıt. Ama sabah biri kalkacak, çayı demleyecek. Kim?'],
      [N, 'Kenan’ın sorusu suyun üstünde kalıyor. Ceketinin cebine dokunuyorsun. Vasiyet. Babaannenin yazısı. Yirmi yıl önce her şeyi saymış. Piyanoyu, defterleri, payı, sandalyeyi. Bir tek bunu saymamış: sabah çayı kim demleyecek.'],
      [N, 'Ceketinde vasiyet. İki sayfa. Gece yarısına yirmi dakika. Tahliyeye beş gün; gece yarısı dört.'],
      [N, 'Kenan ayağa kalkıyor. Paltonun düğmelerini ilikliyor. Çözüyor. Yine ilikliyor. Toplantıdan önce kravat bağlayan bir adamın elleri. Toplantı yok. Bir gece var, bir bahçe, bir kulübe.'],
      [N, 'Kulübenin lambası yanıyor. Bahçede, taşın üstünde, çaydanlık soğuk. Yokuşun dibinde bir arabanın farları bir kere yanıp sönüyor. Nevzat gitmemiş.'],
      [N, 'Rüzgâr dönüyor. Poyraz. Manolyanın dalları bahçedeki masanın üstünde birbirine sürtünüyor. Çarşafın bir ucu kalkıp iniyor. Masada kimse yok. Bütün sandalyeler boş. Rıfat’ınki de. Ama o başka türlü boş.'],
      [N, 'Kenan paltosunu omzundan alıyor. Sana uzatıyor. Sen almıyorsun. O da çekmiyor. Palto ikinizin arasında, havada. Bu gece son kararı kim verecek?']],
      ipucu: 'Bu gece verdiğin son karar, sabah bu bahçede kimin uyanacağını belirler. Sezon boyunca kime güvendiysen, o da bu kararın bir ucundan tutacak.',
      choices: [
        { t: 'Vasiyeti kulübenin eşiğine bırak. Kapıyı çalma.', to: 'f_son', if: 'hatice>=4', set: 'kagitlar_hatice', guven: { hatice: +1 }, toast: 'Lamba bir an titredi. Kapı açılmadı. Henüz.' },
        { t: 'Nevzat’ı ara. “Teklifiniz hâlâ geçerli mi?”', to: 'f_son', set: 'satis_karari', guven: { kenan: +1 }, toast: 'Yokuşun dibindeki farlar yandı. Söndü.' },
        { t: '“Yarın herkes evine gitsin ağabey. Bu evi ben beklerim.”', to: 'f_son', set: 'tek_basina', guven: { kenan: -1 }, toast: 'Kenan paltoyu geri çekti.' },
        { t: '“Kalk ağabey. Ateşi yakalım. Çaydanlığı koy.”', to: 'f_son', set: 'sofra_kuruldu', guven: { muzeyyen: +1 }, toast: 'Kenan paltoyu omzuna attı. Odun aramaya gitti.' }] },

    // ---------- Gece yarısından sonra: kişiselleştirme ----------
    f_son: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı. Telefon titriyor. İcradan otomatik mesaj: tahliyeye dört gün. Okumadan siliyorsun.'],
      [N, 'Karşı kıyıda Kandilli’nin ışıkları birer birer sönüyor. Bir vapur son seferini yapıyor; boş, ışıklı, ağır. Dalgası iskelenin ayaklarına üç kere vuruyor. Sonra su düzleşiyor.'],
      [N, 'Selim yokuşun dibinde, arabasında uyuyor. Gitmedi. Sabah sekizde camına vuracaksın. Senet de, kurutma kâğıdı da, Vahap’ın titrek yazısı da bir deri dosyada.', 'imza_birlikte'],
      [N, 'Selim’in eli gece boyunca bir kere bile babasını aramadı. Telefonu kapalı değil. Açık. Çalmıyor.', 'imza_birlikte'],
      [N, 'Vasiyet eşikte. Üstüne bir taş koydun. Rüzgâr almasın diye. Kulübenin lambası bir süre daha yanıyor. Kapı aralanıyor. Bir el. Taş yerinde, zarf yok.', 'kagitlar_hatice'],
      [N, 'Sabaha karşı kulübeden bir ses. Ağlamak değil. Bir bardağın tabağa konuşu. Bir daha. Bir daha.', 'kagitlar_hatice'],
      [N, 'Nevzat ikinci çalışta açıyor. Uyanık. “Geçerli” diyor. Sonra susuyor. “Ama satan siz değilsiniz.” Biliyorsun. Sabah Hatice’ye soracaksın. Hatice ne diyecek, biliyor musun?', 'satis_karari'],
      [N, 'Telefonu kapatıyorsun. Komiserin şeridinin altından geçiyorsun. Mutfağın altında taş basamaklar. Ceketinde vasiyet. Cebinde kibrit. Elin titremiyor.', 'satis_karari'],
      [N, 'Kenan yokuşu çıkıyor. Bir kere dönüp bakıyor. “Sen de mi?” diyor. Neyi kastettiğini sormuyorsun. Babaannenin ağzından mı çıktı, dedenin mi?', 'tek_basina'],
      [N, 'Kulübenin önüne gidiyorsun. Kapıyı çalmıyorsun. Lambaya bakıyorsun. Sonra iskeleye dönüyorsun. Gecenin geri kalanı senin.', 'tek_basina'],
      [N, 'Kenan kuru dal getiriyor. Ateş zor tutuşuyor. Bir kere sönüyor. Kenan üflüyor. Çocukken Rıfat’ın sobasına üflediği gibi. Tutuşuyor.', 'sofra_kuruldu'],
      [N, 'Çaydanlık taşın üstüne geri konuyor. Kulübenin kapısı açılıyor. Hatice çıkıyor. Bir şey demiyor. Bardakları sayıyor.', 'sofra_kuruldu'],
      [N, 'Kulübenin lambası erken söndü. Hatice bu akşam kimseye çay koymadı. Kapının yanında, karanlıkta, küçük bir valizin köşesi.', 'hatice<=1'],
      [N, 'Rıfat’ın sandalyesi bahçede, masanın ucunda. Önündeki tabak çiy tutuyor. Kimse kaldırmadı.'],
      [N, 'Dedenin portresi manolyaya dayalı. Çiy çerçevenin yaldızında. Kırık köşesi aşağıda.', 'kurtar_portre'],
      [N, 'Piyanonun kapağı açık. Gece bir kere, rüzgârla, bir tel ötüyor.', 'kurtar_piyano'],
      [N, 'Babaannenin defterleri kulübede, yastığının yanında. Yakılmadı. Henüz.', 'kurtar_gunluk'],
      [N, 'Tapunun aslı ceketinde. Kenarları yumuşadı. Malik hanesinde Rıfat. Sabah onu kimin önüne koyacaksın?', 'kurtar_tapu'],
      [N, 'Babaannenin bu sofrada okuduğu kâğıt kucağında, yastığının altında. Kırk iki yıl sonra kendi kâğıdı.', 'aciklanan_muzeyyen'],
      [N, 'Kenan bugün öğlen sofrada ilk kez halasına “Halam” dedi. Bu gece kulübenin önünden geçerken bir kere daha söylüyor. Kimse duymuyor. Duyulsun diye değil.', 'aciklanan_hatice'],
      [N, 'Kenan’ın borcu bugün bir tutanakta, bir sofrada. Artık yalnızca onun sırtında değil. Kimin sırtında?', 'aciklanan_kenan'],
      [N, 'Nevzat’ın sözü bir tutanakta. Oğlunun sözü yarın bir başkasında. Babayla oğul aynı kâğıdın iki ucunda.', 'aciklanan_nevzat'],
      [N, 'Zarfı açan el babaannenin eliydi. Bıçak hâlâ tabağının kenarında.', 'acan_muzeyyen'],
      [N, 'Zarfı açan el Hatice’nin eliydi. Ekmek bıçağı yıkandı, kurulandı, mutfağın sağlam çekmecesine kondu.', 'acan_hatice'],
      [N, 'Zarfı açan el Kenan’ındı. Bıçak cebinde. Unutmuş.', 'acan_kenan'],
      [N, 'Zarfı açan el Selim’indi. Babasının gözünün önünde.', 'acan_selim'],
      [N, 'Sabaha karşı bir martı manolyanın dalına konuyor. Bir yaprak daha düşüyor, bu sefer Rıfat’ın tabağına. Kimse almıyor. Kim alacaktı?'],
      [N, 'Sabah oluyor. Bir vapur düdük çalıyor. Kim kalktı? Kim gitti?']],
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
