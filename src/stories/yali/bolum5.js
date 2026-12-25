import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 5: "Kumdaki İzler"
// Biçim: bolum2.js'in başındaki açıklamayla aynı.
// Yapı: Sarıyer sahili (soğuk açılış: 4. bölümün son cümlesinden devam; Kenan'ın arabası, kumdaki iki iz, komiser,
// ıslak kartvizit) -> yalı (şafak; tespit mesajı: tahliyeye yedi gün) -> Av. Perihan Sayar'ın bürosu (Kenan'ın sesli
// mesajı, vekâlet, tapunun aslı) -> Çağlayan, icra dairesi (bankanın dosyası; Arslan Otelleri'nin müdahalesi: 1984
// senedinin ikinci nüshasındaki boşluğa eklenmiş satır; koridorda Selim) -> Beşiktaş tapu müdürlüğü (bilgi kırılması:
// "ipotek işinde ben yoktum" diyen Perihan'ın imzası, ipotekte Rıfat'ın vekili olarak; vekâlet 2 Mart 2004, Rıfat'ın
// ölümünden bir ay önce) -> yalı (icra memurunun tespiti; senedin aslı; Selim'in beyanı, `son: true`).
//
// YENİ KARAKTERLER (bu bölümün cast'ında): perihan (Av. Perihan Sayar, ailenin avukatı; gizlisi Arslan'dan da ücret
// alması, bu bölümde açık edilmez, yalnızca ipucu: Selim'e "babam selam söyledi", telefonda "N.A.", ücret hanesinin boş
// olması, Nevzat'ın arabasıyla aynı dakikada gelmesi, "Nevzat Bey şekersiz içer"), komiser (Komiser Tuncay, Sarıyer
// Karakolu), memur (İcra memuru Nurten Hanım). nevzat 2. bölümden aynen alındı.
// MEKÂN (yapıldı): sariyer_sahil — Sarıyer'de gece sahil otoparkı ve kumsal: polis şeridi, kapısı açık lacivert
//   araba, el fenerleri, kumda iki iz, uzakta sahil güvenlik botunun ışığı — d1, d2 (şimdilik 'iskele').
// MEKÂN (yapıldı): avukat_burosu — Nişantaşı'nda eski bir apartmanın üçüncü katı: pirinç levha, kafes kapılı
//   asansör, dosya dolu raflar, yeşil mürekkepli dolma kalem, pencerede çınar — d4, d5 (şimdilik 'oda').
// MEKÂN (yapıldı): icra_dairesi — Çağlayan Adliyesi'nde icra dairesi: sıra numaratörü, floresan, tavana kadar
//   dosya, tahta bank, cam bölmeli gişe — d6, d7 (şimdilik 'hastane').
// MEKÂN (yapıldı): tapu_mudurlugu — Beşiktaş Tapu Müdürlüğü: gişe, arşivden gelen sararmış akit tabloları,
//   koridorda tek pencere — d8, d9 (şimdilik 'hastane').
//
// Önceki bölümlerden okunan bayraklar: gece_selim / gece_hatice / kenan_cekmece, defter_kenanda, tapu_piyanoda,
// kagit_sende / kagit_haticede / kagit_kul, kartvizit, senet_cizdi / senet_bos, sayfa_cepte, odeme_defteri /
// sandik_kapali, selim, anahtar, nevzat_red / nevzat_oyala / nevzat_sordu, bekir_sure / borc_sende / kenan_yalniz,
// kenan_sozu / soz_yok, hatice_bekle / onluk_sandikta / birlikte_soracagiz, kapida_dogru / kapida_yalan, hile_gordu.
// Güven koşulları: 'selim>=3' (Selim koridorda not bırakır; imzadan önce sana bakar), 'hatice>=3' (Hatice kendisi arar).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   sahil_bekir / sahil_sustun / sahil_otopark     komisere ne söylendi (Bekir'in adı / hiçbir şey / üç aylık geceler)
//   kart_polise / kart_cepte                        Perihan'ın sahildeki ıslak kartviziti polise mi verildi, cepte mi
//   vekalet_tam / vekalet_dosya / vekalet_yok       Perihan'a verilen yetki
//   tapu_perihanda / tapu_sakli / tapu_haticeye / tapu_inkar   tapunun aslı (tapu_perihanda: aslı Perihan'ın çantasında)
//   senet_foto / cizgi_soylendi / senet_sustun      icra dosyasında eklenmiş satır karşısında ne yapıldı
//   selime_soru / selim_el / selimden_kactin        koridorda Selim'e ne verildi
//   imza_soruldu / suret_alindi / hatice_mart       Perihan'ın ipotekteki imzası (suret_alindi: akit tablosunun fotoğrafı
//                                                   oyuncuda; hatice_mart: Hatice Rıfat'ın Mart 2004'te şehre indiğini anlattı)
//   defter_tutanakta / ipotek_tutanakta / perihan_konustu / nevzata_soru   tespit tutanağına ne geçti
//   selime_bak / cizgi_tutanakta / selime_sirt      Selim imzalarken ne yapıldı
// Güven: selim, kenan, hatice oynar; muzeyyen bu bölümde uyuyor.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  memur: { ad: 'Nurten Hanım', renk: 0x5a5048, sac: 0x3a2a20, ek: ['topuz'] }
};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış y5soguk (tutanağın altında tanıdık bir imza); görev y5_kum, yan y5_yan.
//   d3 -> y5hatice (sohbet): şafakta Hatice hastaneden yazmaya devam ediyor (“Hanımım gözünü açarsa ne diyeyim?”) -> y5hatice_iyi /
//     _kotu -> d4; y5_hatice_dogru / _yalan / _el d9’da Hatice’nin mesajı.
//   d4 bölündü (giriş satırları d4’te) -> y5kanit (kanıt): Perihan Kenan’ın yerine konuşabileceğini görmek istiyor; icra mesajı her yolda
//     doğru, ıslak kart (kart_cepte) doğru, anahtar yanlış, ayakkabıdaki kum komik -> y5kanit_iyi / _kotu -> d4k; y5_perihan_ikna /
//     y5_perihan_mesafe d5’te Perihan.
//   d6 süreli karar (10 sn, varsayılan senet_sustun).
//   d9 bölündü (d8’in tepkileri d9’da) -> y5sira (sıra, belgelerden zaman çizelgesi): tapu dökümü, ödeme defteri ve akit tablosundan
//     tarihleri sırala (1984 ilk taksit, 1 Mart 2004 son makbuz, 2 Mart ipotek, Nisan ölüm, sekiz ay önce Kenan’ın borcu) ->
//     y5sira_iyi / _kotu -> d9m; y5_tarih_dogru / y5_tarih_karisik d10’da Perihan.
//   d9 bölündü -> y5ara (ara, yalı plakası): tespitten önce salonu kendin say (avize, babaannenin sandalyesi, pervazda dürbün) ->
//     y5ara_iyi / _kotu -> d9k; y5_salon_tam / y5_salon_eksik d10’da memur Nurten Hanım.
//   d5 ve d8’de Perihan’ın uzun satırları anlatıcı vuruşlarıyla bölündü; telefondaki Kenan, Hatice ve komiser satırları anlatıcıya alındı.
//   Bayraklar bölüm içinde kalır; Perihan’ın gizlisine yeni ipucu eklenmez.
export const bolum5 = {
  start: 'y5soguk',
  onceki: [
    ['Kuzguncuk’ta ikiz sandık açıldı. Yirmi yıllık bir ödeme defteri.'],
    ['Rıfat’ın ödeme defterini cebine koydun.', 'odeme_defteri'],
    ['Bekir’e “Benimle konuşun” dedin. Borç artık sende.', 'borc_sende'],
    ['Kenan’a söz verdin: borcunu kendi ağzıyla söyleyecek.', 'kenan_sozu'],
    ['Gece Sarıyer sahilinde Kenan’ın arabası, kapısı açık. Kumda iki iz.']],
  gorevler: [
    { id: 'y5_kum', ad: 'Kumdaki izler', alt: 'Kenan kayıp, tahliyeye yedi gün. Bir avukat, bir icra dosyası, bir tapu kaydı. Bugün kâğıt kâğıt yürü.',
      adimlar: [{ id: 'komiser', ad: 'Komisere bir şey söyle' }, { id: 'kart', ad: 'Sahildeki karta karar ver' }, { id: 'perihan', ad: 'Perihan’a kim olduğunu göster' },
        { id: 'vekalet', ad: 'Vekâlete karar ver' }, { id: 'tapu', ad: 'Tapunun aslına karar ver' }, { id: 'senet', ad: 'İcra dosyasındaki satıra bir şey yap' },
        { id: 'tapukayit', ad: 'Tapu müdürlüğünde bir şey yap' }, { id: 'salon', ad: 'Tespitten önce salonu say' }, { id: 'tutanak', ad: 'Tutanağa bir şey söylet' }], gerek: 5,
      odul: { not: 'Gece Komiser Tuncay kısa bir mesaj attı: “Kırk üç numaralı ayakkabı satan dükkânları sayıyorum. Sarıyer’de üç tane var.”' } },
    { id: 'y5_yan', ad: 'Tanıdık yüzler', yan: true, alt: 'Hatice hastanede, Selim bir kapının eşiğinde. Bugün kime ne söyleyeceksin?',
      adimlar: [{ id: 'hatice', ad: 'Hatice’ye cevap yaz' }, { id: 'selim', ad: 'Koridorda Selim’e bir şey yap' }, { id: 'son', ad: 'Selim imzalamadan önce bir şey yap' }], gerek: 2,
      odul: { not: 'Hatice gece hastane kantininden iki simit aldı, birini senin için ayırdı. Sabaha kadar çantasında taşıdı.' } }],
  nodes: {
    y5soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam. Yalının salonunda bir masa, bir tutanak, dört kişi.'],
      [N, 'Kâğıdın en altında bir imza. Yavaş atılmış, harf harf.'],
      [N, 'Tanıdık bir imza. Kimse ona bakmıyor; o da kimseye.'],
      [N, 'Bundan önce bir sahil var. Kumda iki iz.']],
      next: 'd1' },

    // ---------- Sarıyer sahili: soğuk açılış ----------
    d1: { set: 'sariyer_sahil', bolum: 'Bölüm 5 · Kumdaki İzler', mood: 'gece', on: ['komiser', 'selim?gece_selim'], lines: [
      [N, 'Kumda iki kişinin ayak izi var: biri yola çıkıyor, öbürü suyun kenarında bitiyor.'],
      [N, 'Telefondaki polis memuru susuyor, arkada telsiz cızırdıyor. “Gelebilir misiniz?” Saat on ikiyi yirmi geçiyor.'],
      [N, 'Selim yirmi dakikada kapıda. Arabanın kapısını içeriden açıyor, hiçbir şey sormuyor. Yol boyu ikiniz de susuyorsunuz.', 'gece_selim'],
      [N, 'Hatice telefonda tek kelime diyor: “Git.” Kapatmadan ekliyor: “Montunu al {kh}. Sahil soğuk olur.”', 'gece_hatice'],
      [N, 'Taksiye biniyorsun. Şoför radyoyu kısıp aynadan bakıyor, bir şey sormuyor. Sarıyer’e kadar Boğaz sağında, simsiyah.', '!gece_selim'],
      [N, 'Cebindeki otopark fişleri her virajda kalçana batıyor.', 'kenan_cekmece'],
      [N, 'Sahil yolunun sonunda mavi ışıklar dönüyor, polis şeridi rüzgârda çırpınıyor. İçeride Kenan’ın lacivert arabası: sürücü kapısı açık, farlar sönmüş.'],
      [N, 'Tavan lambası saatlerdir yanmış, ışığı sararmış. Ön camın içi buğulu; birinin nefesi orada kalmış.'],
      [N, 'Torpidoda açılmamış bir paket simit. Sabah hastanede Kenan sana simit uzatmış, kendininkini dizinde tutmuştu.'],
      [N, 'Kumsalda üç fener gidip geliyor. Uzakta, suyun üstünde sahil güvenlik botunun ışığı yavaş yavaş ilerliyor.'],
      [N, 'Yakası kalkık paltolu, kır bıyıklı, kırklarında bir adam şeridi kaldırıp seni içeri alıyor; elinde defter, kalemi kulağında. Davaya bakan komiser.'],
      [N, 'Şeridin dışında lastik çizmeli, yağmurluklu bir balıkçı. Bir polisle konuşuyor, eliyle iki kere yolun sonunu gösteriyor.'],
      [N, 'Otoparkta Kenan’ın arabasından başka araba yok. Asfaltın en ucunda bir yağ lekesi. Taze mi? Fenerler oraya hiç dönmüyor.'],
      ['komiser', 'Komiser Tuncay. Sarıyer. Siz kardeşi olmalısınız. Arabaya dokunmayın. Size bir şey göstereceğim.'],
      ['selim', 'Ben buradayım. Arabada beklerim. Ya da beklemem. Sen söyle.', 'gece_selim'],
      [N, 'Komiser feneri kuma çeviriyor. Arabanın kapısından iki çift iz yan yana başlıyor, bir süre birlikte suya gidiyor.'],
      [N, 'Sonra ayrılıyorlar. Bir çift sola dönüp yola tırmanıyor: derin, topuktan basan, ağır bir yürüyüş.'],
      [N, 'Öbür çift dümdüz suya iniyor ve dalganın vurduğu çizgide bitiyor. Ötesi su.'],
      ['komiser', 'Ağabeyiniz kaç numara giyer?'],
      [N, 'Bilmiyorsun. Ömrünüz aynı evde geçti, ayakkabıları holde dururdu, Hatice boyardı. Ama numarasını hiç sormadın.'],
      ['komiser', 'Balıkçı farları saat on gibi görmüş. Kendi teknesini bağlarken. Bir de yolun sonunda bir araba daha görmüş. Farları kapalı. Motoru çalışıyormuş, sesinden anlamış. Gece yarısı döndüğünde o araba yokmuş.'],
      ['komiser', 'Rengini soruyorum, “gece her araba kara” diyor. Haklı.'],
      ['komiser', 'Önemli değil. Öğreniriz. Arabada telefonu ve cüzdanı vardı. Cüzdanda para duruyor. Kartlar duruyor. Telefonu inceleme için aldık. Son arama dokuzu elli iki geçe. Bir kadın numarası.'],
      [N, '“Arabada bir defter var mıydı? Kahverengi, eski.” Komiser defterine bakıyor: “Yok. Telefonda da sormuştunuz.”', 'defter_kenanda'],
      [N, 'Yolcu koltuğu sonuna kadar geri itilmiş. Kenan o koltuğu hep öne çekerdi, arkaya çanta koymak için. Kimseyi yanına oturtmazdı.'],
      [N, 'Komiser kalemini kulağından alıp yeni bir sayfa açıyor.'],
      ['komiser', 'Şimdi bana doğruyu söyleyin. Ağabeyinizin bir derdi var mıydı? Borç. Düşman. Kadın. Bir şey.']],
      ipucu: 'Komisere verdiğin her bilgi bugün birinin kapısını çaldıracak. Hangi kapı olduğu, ne söylediğine bağlı.',
      choices: [
        { t: 'Bekir’in adını ver: “Kumkapı’dan bir tefeci. Bugün vadesi dolan bir senedi vardı.”', to: 'd2', set: 'sahil_bekir', adim: 'y5_kum.komiser', guven: { kenan: -1 }, toast: 'Komiser adı iki kere sordu. İkinci kere yazdı.' },
        { t: '“Derdi yoktu. Babaannemiz hasta, o kadar.”', to: 'd2', set: 'sahil_sustun', adim: 'y5_kum.komiser', guven: { kenan: +1 }, toast: 'Komiser defterini kapattı. Kalemini kapatmadı.' },
        { t: '“Üç aydır her gece buraya geliyordu. Gece ikiden sabaha.”', to: 'd2', set: 'sahil_otopark', adim: 'y5_kum.komiser', toast: 'Komiser başını kaldırıp direkteki kameraya baktı.' }] },

    d2: { set: 'sariyer_sahil', mood: 'gece', on: ['komiser', 'selim?gece_selim'], lines: [
      ['komiser', 'Bekir. Kumkapı. Soyadı yok. Tanıyorum aslında. Herkes tanır. Sabah çağırırız. Gelir; Bekir her çağrıldığında gelir. Ondan korkarım.', 'sahil_bekir'],
      [N, 'Bekir’in krem rengi kartvizitini cebinden çıkarıp komisere veriyorsun. Komiser kartı ışığa tutuyor, arkasını çeviriyor, boş; geri veriyor.', 'kartvizit'],
      ['komiser', 'Derdi yoktu. Peki. Derdi olmayan adam gece yarısı arabasının kapısını açık bırakıp suya yürümez. Ama siz bilirsiniz.', 'sahil_sustun'],
      [N, 'Komiser bunu sana değil, suya bakarak söylüyor ve defterine okuyamadığın tek bir kelime yazıyor.', 'sahil_sustun'],
      [N, 'Fişleri çıkarıp komisere uzatıyorsun ama lastik kopuyor ve fişler kuma saçılıyor. Komiser eğilip hepsini tek tek topluyor.', 'kenan_cekmece'],
      ['komiser', 'Her gece. İkiyi geçe. Bu otoparkın kamerası çalışıyor, ben bilirim, belediyeye üç kere yazdım. Sabah bakarız. Kiminle oturduğunu görürüz.', 'sahil_otopark'],
      [N, 'Komiser seni kumsalda bırakıp telsize gidiyor ve fenerini sana veriyor: “İzlere basmayın. Yanlarından yürüyün.”'],
      [N, 'Selim arabadan inmiyor. Ön camın ardında yüzü göstergelerin ışığında yeşil, telefonu kulağında; bu saatte kiminle konuşuyor?', 'gece_selim'],
      [N, 'Hatice’den bir mesaj geliyor, “Vardın mı?”, bir dakika sonra bir tane daha: “Bir şey bulursan bana söyle. Ne bulursan.”', 'gece_hatice'],
      [N, 'Ne sen kimseye mesaj atıyorsun ne kimse sana. Telefonun ekranında yalnızca saat var: biri otuz geçiyor.', 'kenan_cekmece'],
      [N, 'İzlerin yanından suya yürüyorsun ve ıslak kum ayakkabının içine giriyor. Dalga her gelişinde izlerin sonundan biraz daha yiyor.'],
      [N, 'İzin bittiği yerde duruyorsun. Önünde su, karşıda Anadolu Kavağı’nın birkaç ışığı, Karadeniz’e çıkan bir yük gemisi.'],
      [N, 'Fenerle suyun kenarını tarıyorsun: bir pet şişe, bir halat parçası, yosun ve eski bir çocuk terliği teki. Kenan’dan ne bir düğme var ne bir anahtar.'],
      [N, 'Son iz derin; topuk değil, parmak ucu. Biri burada ağırlığını öne verip suya bakmış. Ne kadar? Dalga her gelişinde izi biraz daha siliyor.'],
      [N, 'Kenan sekiz yaşındaki seni kurtarmak için yüzme bilmeden suya atlamıştı. Babaannen “Yüzme bilmeyen adam denize atlamaz” deyip bir hafta onunla konuşmamıştı.'],
      [N, 'Fenerin ışığı dalganın çekildiği çizginin bir karış yukarısında, yarısı kuma gömülmüş, ıslak, beyaz bir şeye takılıyor.'],
      [N, 'Eğilip alıyorsun: kalın kâğıttan bir kartvizit. Su içine işlemiş ama yazı duruyor: “Av. Perihan Sayar”, Nişantaşı’nda bir adres ve bir telefon.'],
      [N, 'Kartı çeviriyorsun. Arkasında yeşil mürekkeple, yuvarlak, düzgün bir el yazısı var: “Yarın 09.00. Aslını getirin.”'],
      [N, 'Yeşil mürekkep ıslanıp kenarlarından yayılmış ama okunuyor. Yarın, yani bugün; saat sabahın birine geliyor.'],
      [N, 'Kartın köşesi kıvrılmış; biri uzun süre cebinde taşımış. Kenan kartvizitleri hep gömlek cebine koyardı. O cep suya girmeden mi boşaldı, sonra mı?'],
      [N, 'Aslını; neyin aslını? Kenan’ın kimseye söylemediği bir randevusu varmış. Bu kart kimin cebinden düştü, yola çıkanın mı, suya inenin mi?'],
      [N, 'Cebinde artık iki kartvizit var: biri Kumkapı, biri Nişantaşı. Biri Kenan’ın borcu, peki öbürü ne?', 'kartvizit'],
      [N, 'Arkandan komiserin sesi geliyor: “Bir şey mi buldunuz?” Kart avucunda ve ıslak kâğıt parmaklarına yapışıyor.']],
      ipucu: 'Bu kart sabah bir kapıyı açacak. Kapının ardındaki kişinin seni nasıl karşılayacağı, kartı kimin taşıdığına bağlı.',
      choices: [
        { t: 'Kartı komisere ver: “Burada, suyun kenarındaydı.”', to: 'd3', set: 'kart_polise', adim: 'y5_kum.kart', toast: 'Komiser kartı bir poşete koydu ve numarayı yüksek sesle okudu.' },
        { t: 'Kartı cebine koy: “Hayır. Bir midye kabuğu.”', to: 'd3', set: 'kart_cepte', adim: 'y5_kum.kart', guven: { kenan: +1 }, toast: 'Islak kart ceketinin cebinde. Komiser bilmiyor.' }] },

    // ---------- Yalı: şafak ----------
    d3: { set: 'yali', bolum: 'Yeniköy · Şafak', mood: 'safak', on: ['selim?gece_selim'], lines: [
      [N, 'Komiser sabah dörtte seni eve gönderiyor: “Burada yapabileceğiniz bir şey yok. Telefonunuz açık olsun.” Sahil güvenliğin botu hâlâ aynı hızla gidip geliyor.'],
      [N, 'Selim seni yalının kapısında bırakıyor, motoru kapatmıyor. Gözü direksiyonda: “Sabah babamın yanında olmam lazım. Bir dosya var. Sonra ararım.”', 'gece_selim'],
      [N, 'Selim’in arabası yokuşu çıkarken bir kere fren yapıyor ve stop lambaları yanıp sönüyor, sonra gidiyor. Ne söyleyecekti?', 'gece_selim'],
      [N, 'Yalı karanlık ve hol soğuk. Dedenin portresi yerinde; çerçevede Şahin’in metresinin bıraktığı ince toz izi duruyor.'],
      [N, 'Piyanonun üstünde, Kenan’ın iki parmağıyla ittiği yerde tapu duruyor. Katlayıp iç cebine koyuyorsun; kâğıt göğsüne değiyor.', 'tapu_piyanoda'],
      [N, 'Tapu mahzenden beri ceketinin iç cebinden çıkmadı. Rıfat Efendi’nin adının yazılı olduğu kâğıt iki gecedir göğsünde uyuyor.', 'kagit_sende'],
      [N, 'Tapu konsolun çekmecesinde, yakmadığın tek kâğıt. Çekmeceyi açıp bakıyorsun; duruyor.', 'kagit_kul'],
      [N, 'Tapu Hatice’de. Mahzende kâğıtları ona uzatmıştın; nerede sakladığını ne sen sordun ne o söyledi.', 'kagit_haticede'],
      [N, 'Boynundaki anahtarı çıkarıp konsolun üstüne koyuyor, sonra geri alıp yeniden boynuna geçiriyorsun.', 'anahtar'],
      [N, 'Mutfağa inip Hatice’nin tertemiz tezgâhında çaydanlığı ocağa koyuyorsun. Su kaynıyor, bardağı dolduruyorsun ama içmiyorsun.'],
      [N, 'Kenan’ın odasının kapısını açıyorsun. Yatak toplu, sandalyenin arkasında dünkü kravatı asılı ve masada ucunda telefon olmayan bir şarj aleti duruyor.'],
      [N, 'Dolabın dibindeki ayakkabılardan birinin tabanına bakıyorsun. Kenan hep aynı modeli alırdı; numara silinmiş. Teki öbürüne değmesin diye yerine koyuyorsun.'],
      [N, 'Masanın başındaki babaannenin sandalyesine dün Bekir oturmuştu ve minderinde hâlâ bir çöküntü var. Düzeltmeye uzanıyorsun ama elin minderin üstünde kalıyor.'],
      [N, 'Telefonun titriyor; bu sefer bankadan değil, icra müdürlüğünden bir mesaj:'],
      [N, '“Sayın ilgili, ipotekli taşınmazda tahliye öncesi tespit bugün saat 18.00’de yapılacaktır. Taşınmazda bulunmanız rica olunur. Tahliyeye kalan süre: 7 gün.”'],
      [N, 'Yedi gün; dün sekizdi. Bu sayı sen uyusan da uyumasan da küçülüyor.'],
      [N, 'Kenan’a söz vermiştin: onun borcu, onun ağzından. Babaannen uyandığında Kenan burada olmazsa o borcu kimin ağzı söyleyecek?', 'kenan_sozu'],
      [N, '“Söz yok” demiştin, Kenan da “o zaman sen söylersin” demişti. Bu sabah söyleyecek kimse yok; babaannen uyuyor, Kenan yok.', 'soz_yok'],
      [N, 'Kenan “babaanneme söyleme” demişti ama polise ne söyleyeceğini hiç sormamıştı.', 'sahil_bekir'],
      [N, 'Islak kartvizit kurusun diye masanın üstünde açık duruyor; yeşil yazı kâğıda iyice yayılmış: “Yarın 09.00. Aslını getirin.”', 'kart_cepte'],
      [N, 'Kartvizit artık polisin poşetinde, ama adresi aklında: Nişantaşı, üçüncü kat, dokuz.', 'kart_polise'],
      [N, 'Hatice’den kısa bir mesaj geliyor: “Hanımım uyuyor. Doktor bugün de uyutacak. Kenan Bey’den haber var mı?”'],
      [N, 'Yazmaya başlıyor, siliyor, bir daha yazıyorsun: “Yok.” Gönderiyorsun.'],
      [N, 'Pencereden iskele görünüyor; halatlar gevşek, gece siyah olan su şimdi gri. Saat sekizi kırk geçiyor. Nişantaşı’na kaç dakika?']],
      next: 'y5hatice' },

    // Mini oyun (sohbet): şafakta Hatice hastaneden yazmayı sürdürüyor.
    y5hatice: { set: 'yali', mood: 'safak', on: [], lines: [
      [N, '“Yok” yazdın. Üç nokta beliriyor, kayboluyor, yine beliriyor. Hatice hastane koridorunda, tek parmakla yazıyor.']],
      ipucu: 'Hatice kırk yıl Hanımına hiç yalan söylemedi. Ona ne dersen, Hanımı gözünü açınca onu söyleyecek.',
      oyun: { tur: 'sohbet', kim: 'hatice', soru: 'Hatice yazıyor.', akis: [
        ['hatice', 'yok mu'],
        ['hatice', 'hanımım gözünü açarsa ne diyeyim. önce kenan beyi sorar. hep önce onu sorar'],
        { secenek: [
          { t: 'Doğruyu söyle. Arıyoruz de.', y: 1, sonuc: 'dogru', cevap: [['hatice', 'doğruyu. tamam. kırk yıl ona yalan söylemedim, bugün de söylemem']] },
          { t: 'İşte de. Bir toplantıda.', y: 0, sonuc: 'yalan', cevap: [['hatice', 'toplantıda. peki. kenan bey toplantıda. ben de inanırım belki']] },
          { t: 'Bir şey deme. Elini tut.', y: 1, sonuc: 'el', cevap: [['hatice', 'elini tutarım. elleri soğuk. ama tutarım']] }] },
        ['hatice', 'sen de bir şey ye. biliyorum yemedin. çaydanlığın altını kapattın mı'],
        { secenek: [
          { t: 'Kapattım.', y: 0, cevap: [['hatice', 'yalan. ama kapat']] },
          { t: 'Çay koydum, içmedim.', y: 1, cevap: [['hatice', 'iç. soğuk da olsa iç']] }] }],
        sonucMetni: { dogru: 'Hatice tek kelime yazıyor: “tamam.” Noktası var.', yalan: 'Hatice “peki” yazıyor. Sonra bir daha: “peki.”', el: 'Hatice bir el fotoğrafı yolluyor: babaannenin eli, onun avucunda.' } },
      choices: [
        { t: 'Hatice’ye doğruyu söylemesini yazdın.', to: 'y5hatice_iyi', sonuc: 'dogru', set: 'y5_hatice_dogru', adim: 'y5_yan.hatice' },
        { t: 'Hatice’ye babaannenin elini tutmasını yazdın.', to: 'y5hatice_iyi', sonuc: 'el', set: 'y5_hatice_el', adim: 'y5_yan.hatice' },
        { t: 'Hatice’ye “Kenan işte” dedirttin.', to: 'y5hatice_kotu', set: 'y5_hatice_yalan' }] },

    y5hatice_iyi: { set: 'yali', mood: 'safak', on: [], lines: [
      [N, 'Soğumuş çayı bir dikişte içiyorsun. Hatice görse kızardı; görmese de kızar.']],
      next: 'd4' },

    y5hatice_kotu: { set: 'yali', mood: 'safak', on: [], lines: [
      [N, 'Telefonu masaya ters koyuyorsun. Kenan toplantıda. Bu yalanı Hatice söyleyecek, sen değil. Bu daha mı kolay?']],
      next: 'd4' },

    // ---------- Avukat bürosu ----------
    d4: { set: 'avukat_burosu', bolum: 'Nişantaşı · Avukat bürosu · 09.00', mood: 'oda', on: ['perihan'], lines: [
      [N, 'Eski bir apartmanın kapısında pirinç levha: “Av. Perihan Sayar.” Asansörün kafes kapısını kendin çekiyorsun; asansör üçüncü kata öksürerek çıkıyor.'],
      [N, 'Kapıyı ellisine yakın, kısa kır saçlı, bileğinde iri bir erkek saati olan bir kadın açıyor: Perihan, on beş yıldır babaannenin kira ve vergi işlerine bakan avukat. Gözü önce sana, sonra arkana, merdivene gidiyor.'],
      ['perihan', 'Polis sabah yedide aradı. Kartımı bir sahilde bulmuşlar. Kenan Bey’in kardeşisiniz. Geleceğinizi tahmin etmiştim. Buyurun.', 'kart_polise'],
      [N, 'Sesi düz. Kapıyı arkandan kapatıp, çevirdiğini sana göstermeden kilidi bir kere çeviriyor.', 'kart_polise'],
      ['perihan', 'Kenan Bey nerede? Dokuz dedik. Dokuz demek, Kenan Bey için sekiz elli demektir.', 'kart_cepte'],
      [N, 'Islak kartı uzatıyorsun. Yeşil yazıya bakıyor, kartı mendille kurulayıp çekmecesine koyuyor ve çekmeceyi kilitliyor.', 'kart_cepte'],
      ['perihan', 'Sarıyer. Demek oraya gitti.', 'kart_cepte'],
      [N, 'Büro tek oda; tavana kadar raflarda sırtı yazılı klasörler, pencerenin önünde bir çınar ve masada biri yeşil mürekkepli üç kalem var.'],
      [N, 'Klasörlerin sırtında soyadlar; birinde seninki: “Karahanlı. Kira. Vergi.” Yanında sırtı boş, ince bir klasör. Kadının gözü senin gözünü izleyip o boş sırta varıyor. Bir şey demiyor.'],
      [N, 'Duvardaki tek çerçevede bir fotoğraf: bir teknenin güvertesinde saçları uçuşan genç bir kadın, arkada Boğaz. Hangi yaz olduğunu sormuyorsun.'],
      [N, 'Masanın köşesindeki not kâğıtlarının her yaprağında kabartma tek bir harf var: A. Kadın desteyi bir dosyanın altına itiyor.'],
      [N, 'Perihan Hanım seni süzüyor; önce yüzüne, sonra ayakkabılarındaki kuma.']],
      next: 'y5kanit' },

    // Mini oyun (kanıt): Perihan, Kenan’ın yerine konuşacak birini görmek istiyor. İcra mesajı d3’te her yolda telefonda.
    y5kanit: { set: 'avukat_burosu', mood: 'oda', on: ['perihan'], lines: [
      ['perihan', 'Kenan Bey gelmedi, siz geldiniz. Bu büroya gelen herkes bir şey getirir. Siz ne getirdiniz?']],
      ipucu: 'Perihan bir avukat. Bir kâğıtta adınızın yazdığını görmek ister; tercihen resmî bir kâğıtta.',
      oyun: { tur: 'kanit', kim: 'perihan', soru: 'Perihan Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'mesaj', ad: 'İcra müdürlüğünün mesajı', t: 'Bu sabah geldi: “Taşınmazda bulunmanız rica olunur. Tahliyeye kalan süre: 7 gün.”', sonuc: 'dogru', tepki: 'Perihan ekrana eğiliyor, gözlüğünü indiriyor. “Taşınmazda bulunmanız rica olunur” diye okuyor. “Demek sizi de muhatap almışlar. Oturun.”' },
        { id: 'kart', if: 'kart_cepte', ad: 'Islak kartvizit', t: 'Sahilde suyun kenarındaydı. Yeşil mürekkep: “Yarın 09.00. Aslını getirin.”', sonuc: 'dogru', tepki: 'Perihan kendi el yazısına bakıyor ve yüzü bir an kıpırdıyor. “Kenan Bey’e yazmıştım” diyor. “Size ulaşmış. Oturun.”' },
        { id: 'anahtar', if: 'anahtar', ad: 'Pirinç anahtar', t: 'Boynunda. Başında küçük bir çapa.', sonuc: 'yanlis', tepki: 'Perihan anahtara bakıyor, dokunmuyor. “Anahtar kapı açar” diyor. “Dosya açmaz.”' },
        { id: 'kum', ad: 'Ayakkabındaki kum', t: 'Sarıyer’den. Gece yarısından beri ayakkabının içinde.', sonuc: 'komik', tepki: 'Ayakkabını silkiyorsun. Perihan halısına dökülen kuma bakıyor, bir şey demiyor. Demesine gerek yok.' }],
        sonucMetni: { dogru: 'Perihan kalemini kâğıda değdiriyor. Yeşil mürekkep.', yanlis: 'Perihan arkasına yaslanıyor. Saatine bakıyor.', komik: 'Perihan halıya bakıyor. Sonra sana. Saat dokuzu iki geçiyor.' } },
      choices: [
        { t: 'Perihan seni muhatap aldı.', to: 'y5kanit_iyi', sonuc: 'dogru', set: 'y5_perihan_ikna', adim: 'y5_kum.perihan' },
        { t: 'Perihan seni tartmaya devam ediyor.', to: 'y5kanit_kotu', set: 'y5_perihan_mesafe' }] },

    y5kanit_iyi: { set: 'avukat_burosu', mood: 'oda', on: ['perihan'], lines: [
      [N, 'Perihan masanın öbür yanındaki sandalyeyi kalemle gösteriyor. Sandalye zaten çekilmiş; seni bekliyormuş.']],
      next: 'd4k' },

    y5kanit_kotu: { set: 'avukat_burosu', mood: 'oda', on: ['perihan'], lines: [
      [N, 'Perihan bir süre susuyor. Sonra yine de oturmanı işaret ediyor; ayakta kalan müvekkil masraf çıkarır.']],
      next: 'd4k' },

    d4k: { set: 'avukat_burosu', mood: 'oda', on: ['perihan'], lines: [
      ['perihan', 'Ben Perihan Sayar. On beş yıldır Müzeyyen Hanım’ın işlerine bakarım. Kira, vergi, sigorta. Sizi ilk kez görüyorum. Müzeyyen Hanım sizi bu işlerden uzak tutardı. Kenan Bey’i de tutmak isterdi. Tutamadı.'],
      ['perihan', 'Kenan Bey dün öğlen geldi. Yirmi dakika oturdu. Kartımın arkasına saati ben yazdım. Bir şey getirmesini istedim. Gelmedi.'],
      [N, '“Ne konuştunuz?” diyorsun. Perihan masanın üstündeki kalemlerin yerini değiştirip yeşil olanı en sağa alıyor.'],
      ['perihan', 'Avukatla müvekkilin konuştuğu konuşulmaz. Ama size şu kadarını söyleyeyim: Kenan Bey bir çıkış yolu sordu. Ben de bir çıkış yolu olabilir dedim. O yolun bir kâğıda ihtiyacı vardı.'],
      ['perihan', 'Dün gece de aradı. Dokuzu elli iki geçe. Açmadım. Mesaj bıraktı. Polise söyledim. Size de dinleteyim; siz ailesiniz.'],
      [N, 'Telefonunu masaya koyup hoparlörü açıyor. Önce rüzgâr, sonra telefonun hemen dibinde kırılan bir dalga duyuluyor.'],
      [N, 'Hoparlörden Kenan’ın sesi: “Perihan Hanım. Kenan. Aslını yarın getiremeyeceğim. Biri... Bir dakika.”'],
      [N, 'Bir araba kapısı; başka bir ses mi, rüzgâr mı? Sonra hat kapanıyor. On bir saniye.'],
      [N, 'Kadın mesajı bir daha açmıyor ve sen istemeden ikinci kere dinletmiyor; telefonu ters çevirip masaya koyuyor.'],
      [N, '“Bir kez daha.” Kadın açıyor: rüzgâr, dalga, Kenan, “Biri...” Bu sefer “biri”den sonra bir nefes duyuyorsun. Kenan’ın mı, değil mi? Bilmiyorsun.'],
      ['perihan', 'Polis kaydını aldı. Bir uzman dinleyecek. Bana sorarsanız rüzgâr. Rüzgâr her şeye benzer.'],
      [N, 'Biri; kim? Arabanın geriye itilmiş yolcu koltuğu geliyor aklına. Kenan kimseyi yanına oturtmazdı.'],
      ['perihan', 'İpotek işini Kenan Bey bankayla kendisi yaptı. Beni haberdar etmedi. Ben dosyayı icraya düşünce gördüm. Dün akşam. Yani benim de elimde yedi gün var. Sizin kadar.'],
      ['perihan', 'Müzeyyen Hanım uyuyor. Kenan Bey yok. Yalıda oturan ve aileyi temsil edebilecek tek kişi sizsiniz. Bana bir imza lazım.'],
      [N, 'Bir kâğıt uzatıyor: avukatlık sözleşmesi ve vekâlet başvurusu. Alttaki iki imza yerinden biri dolu; onun imzası.'],
      [N, 'İmza dikkatini çekiyor. “Sayar”ın S’si büyük; kuyruğu adın bütün harflerinin altından geçip sona kadar uzanıyor. Altı çizilmiş bir ad gibi.'],
      [N, 'Ücret hanesi boş. Sorunca “Müzeyyen Hanım’la eski hesabımız var” diyor. “Sonra konuşuruz.”'],
      [N, 'Kalemi, yeşil mürekkepli olanı sana uzatıyor. Telefonu masada titriyor ve ekranında iki harf var: “N.A.” Kadın bu sefer telefonu ne ters çeviriyor ne açıyor.'],
      ['perihan', 'İmzalarsanız bugün dosyayı birlikte açarız. İmzalamazsanız ben açarım, siz koridorda beklersiniz.']],
      ipucu: 'Bir imza bir kapıyı açar. Bu kâğıdın açtığı kapıdan kimlerin geçeceğini şimdi bilemezsin; ama gün bitmeden aynı imzayı bir daha göreceksin.',
      choices: [
        { t: 'İmzala. Bütün işler için.', to: 'd5', set: 'vekalet_tam', adim: 'y5_kum.vekalet', toast: 'Perihan kâğıdı mürekkebi kurumadan çekmeceye koydu.' },
        { t: 'İmzala ama üstüne kendi elinle yaz: “Yalnızca bu icra dosyası için.”', to: 'd5', set: 'vekalet_dosya', adim: 'y5_kum.vekalet', toast: 'Perihan eklediğin satırı okudu. Bir şey demedi.' },
        { t: 'İmzalama: “Önce dosyayı görelim.”', to: 'd5', set: 'vekalet_yok', adim: 'y5_kum.vekalet', toast: 'Perihan kalemi geri aldı ve kapağını kapattı.' }] },

    d5: { set: 'avukat_burosu', mood: 'oda', on: ['perihan'], lines: [
      ['perihan', 'Mesajı gösterdiniz; taşınmazda bulunacaksınız. O zaman bu kâğıdın altındaki ad da sizin.', 'y5_perihan_ikna'],
      [N, 'Perihan kâğıdı sana çeviriyor ama kalemi elinden bırakmıyor. Kenan’ın yerine gelen birine yarım güveniyor.', 'y5_perihan_mesafe'],
      [N, 'Perihan kâğıdı çekmeceye koyup kilitliyor, anahtarı ceketinin cebine atıyor ve saatine bakıyor.', 'vekalet_tam'],
      ['perihan', 'Güzel. Artık sizin adınıza konuşabilirim. Her yerde.', 'vekalet_tam'],
      [N, 'Eklediğin satırı, “Yalnızca bu icra dosyası için,” dudakları kıpırdayarak bir daha okuyor ve kâğıdı dosyaya koyuyor.', 'vekalet_dosya'],
      ['perihan', 'Dikkatli insansınız. Müzeyyen Hanım da öyledir. Kâğıdın altını okur, üstünü okur, sonra imza atmaz.', 'vekalet_dosya'],
      [N, 'Perihan kalemi kapatıp kalemliğe koyuyor. Boş kâğıdı ikiye katlıyor ama atmıyor, dosyanın arasına koyuyor.', 'vekalet_yok'],
      ['perihan', 'Peki. Koridorda beklersiniz. Ben size anlatırım. Ne kadarını anlatacağıma da ben karar veririm.', 'vekalet_yok'],
      [N, 'Pencereyi aralıyor ve çınarın yaprakları odaya hışırdıyor. Aşağıda bir kapıcı kaldırımı yıkıyor.'],
      ['perihan', 'Şimdi. Kenan Bey’e “aslını getirin” dedim. Tapunun aslını. Mahzende bulduğunuz kâğıdı. Kenan Bey bana dün anlattı. Rıfat Efendi adına bir tapu.'],
      ['perihan', 'O kâğıt bu dosyanın kalbi. Yalı kâğıtta kimin, ben bilmeliyim. Mahkemeden önce ben.'],
      ['perihan', 'Size kısaca anlatayım. Banka parasını istiyor; yalıyı satıp alacak. Yedi gün sonra kapıya bir çilingir, iki polis ve bir nakliye kamyonu gelir. Bu işin şakası yok. Kimse ağlayan yaşlı kadına bakıp vazgeçmez.'],
      [N, 'Perihan saatine bakıyor; erkek saati bileğinde tıkırdıyor. Konuşurken bir an bile durmuyor, ama saati duruyor gibi.'],
      ['perihan', 'Yedi günde ya parayı bulursunuz ya da dosyada bir delik. Para yok, biliyorum. Kenan Bey’in şirketinin hesaplarını gördüm. Geriye delik kalıyor.'],
      [N, 'Delik. Kadın bu kelimeyi söylerken gözü bir an rafın en üstündeki sırtı boş klasöre kayıp sana dönüyor.'],
      [N, 'Sana “babaanneme söyleme” diyen Kenan dün öğlen buraya gelip mahzeni bu kadına anlatmış.'],
      [N, 'Tapu iç cebinde, göğsüne değiyor. Kadının gözü bir şeyi tahmin eder gibi bir an ceketine gidiyor.', '!kagit_haticede'],
      [N, 'Tapu Hatice’de. Hatice hastanede babaannenin başında, önlüğü Kuzguncuk’ta, sandıkta.', 'onluk_sandikta'],
      [N, 'Tapu Hatice’de. Hatice hastanede, önlüğünün bağları çözük, babaannenin başında.', 'hatice_bekle'],
      [N, 'Rıfat’ın siyah muşamba ödeme defteri de, yirmi yıllık taksitleriyle iç cebinde. Kadına göstermiyorsun.', 'odeme_defteri'],
      [N, 'Cüzdanında dedenin defterinden kopardığın katlanmış bir sayfa daha var: “M. bilmemeli.” Bu kadın M.’yi on beş yıldır tanıyor.', 'sayfa_cepte'],
      ['perihan', 'Bakın. Kenan Bey bana bir şey getirecekti, getiremedi. Şimdi siz buradasınız. Tapunun aslı nerede?'],
      [N, 'Kadın ellerini masanın üstünde birleştirip bekliyor; erkek saati bileğinde tıkırdıyor. Telefonu bir daha titriyor, “N.A.,” ve bu sefer ters çeviriyor.']],
      ipucu: 'Tapunun aslı kimin elindeyse, akşam yalıda o konuşacak. Bir kâğıdı emanet etmek, sesini de emanet etmektir.',
      choices: [
        { t: 'Tapuyu iç cebinden çıkar, masaya koy.', to: 'd6', if: '!kagit_haticede', set: 'tapu_perihanda', adim: 'y5_kum.tapu', guven: { hatice: -1 }, toast: 'Perihan tapuyu okumadı. Önce imzalarına baktı.' },
        { t: '“Aslı bende kalacak. Fotokopisini çekin.”', to: 'd6', if: '!kagit_haticede', set: 'tapu_sakli', adim: 'y5_kum.tapu', toast: 'Fotokopi makinesi ısınana kadar Perihan bir şey demedi.' },
        { t: '“Tapu Hatice Kalfa’da. Ona sormadan bir şey söyleyemem.”', to: 'd6', if: 'kagit_haticede', set: 'tapu_haticeye', adim: 'y5_kum.tapu', guven: { hatice: +1 }, toast: 'Perihan, Hatice’nin adını not etti.' },
        { t: 'Yalan söyle: “Hangi tapu? Kenan size masal anlatmış.”', to: 'd6', set: 'tapu_inkar', adim: 'y5_kum.tapu', guven: { kenan: -1 }, toast: 'Perihan gülümsedi. Bir sonraki soruyu sormadı.' }] },

    // ---------- İcra dairesi ----------
    d6: { set: 'resmi_daire', bolum: 'Çağlayan · İcra dairesi · 11.40', mood: 'hastane', on: ['perihan'], sure: 10, lines: [
      [N, 'Perihan tapuyu açıp okumadan önce alttaki imzalara bakıyor, sonra katlayıp çantasına koyuyor ve fermuarı çekiyor. “Akşam getiririm” diyor.', 'tapu_perihanda'],
      [N, 'Fotokopi makinesi tapuyu ağır ağır yutup geri veriyor ve aslı yine iç cebine giriyor. Perihan kopyayı çantasına koyarken köşesini kıvırıyor.', 'tapu_sakli'],
      [N, 'Perihan Hatice’nin adını defterine yazıp altını bir kere, sonra bir kere daha çiziyor.', 'tapu_haticeye'],
      [N, 'Perihan senin yalanına ne orada bir şey dedi ne arabada, ama Kenan’ın adını bir daha ağzına almadı.', 'tapu_inkar'],
      [N, 'Adliye bir şehir kadar büyük: asansör kuyruğu, güvenlik kapısı, cüppeli adamlar, ellerinde dosyalarla koşan stajyerler. İcra dairesi dördüncü katta.'],
      [N, 'Numaratör kırmızı rakamlarla ötüyor. Bankta kucağında uyuyan çocukla bir kadın, aynı kâğıdı üçüncü kez okuyan bir adam.'],
      [N, 'Floresan vızıldıyor, babaannenin yattığı koridordaki vızıltının aynısı; bu şehirdeki bütün devlet koridorları aynı lambayla aydınlanıyor.'],
      [N, 'Yolda Perihan kuralı anlatıyor: icra dosyası defter gibidir, kim ne yazdıysa orada durur. Kimse sayfa koparamaz. Ama kimse her sayfayı da okumaz.'],
      ['perihan', 'Memurlara güler yüz gösterin. Ama bir şey sormayın. Soru soran aile, dosyada saklayacak bir şeyi olan ailedir.'],
      [N, 'Perihan sıraya girmeden memura adını söylüyor. Beş dakika sonra kenarı lastikli, kalın bir dosya geliyor.', 'vekalet_tam'],
      [N, 'Perihan sıraya girmeden memura senin el yazılı satırını gösteriyor. Memur satırı okuyup kaşını kaldırıyor, ama dosyayı yine de veriyor.', 'vekalet_dosya'],
      [N, 'Perihan dosyayı bankın ucunda açıyor; sen iki adım uzaktasın. Sayfaları senin göremeyeceğin açıyla çeviriyor, bir yerde durup bir şey okuyor.', 'vekalet_yok'],
      ['perihan', 'Bankanın dosyası. Borçlu, Kenan Bey’in şirketi. Teminat, yalı. Ödeme yok, ihtar var, ikinci ihtar var. Tahliye, yedi gün. Buraya kadar bildiğimiz.'],
      [N, 'Perihan bir sayfayı okumadan, sonra bir tane daha çeviriyor. Mühürlü, imzalı, kalın bir sayfanın köşesinde parmağı bir an duruyor.'],
      ['perihan', 'Bu da bilmediğimiz. Bir hafta önce dosyaya bir dilekçe girmiş. Müdahale. Arslan Otelleri.'],
      [N, 'Dilekçenin ekinde gri, lekeli, kenarları kararmış eski bir kâğıdın fotokopisi var.'],
      [N, 'Okuyorsun: “Boğaziçi, Yeniköy. Karahanlı Yalısı ve müştemilatı. Borç sebebi: oyun.” Altında 22 Eylül 1984 ve dedenin adı. Yazı güzel, fazla güzel.'],
      [N, 'Bu yazıyı tanıyorsun. Bir gece bir gazinonun üst katında, başka birinin elleriyle, bu kâğıdın üstüne eğilmiştin: Vahap’ın yazısı.'],
      [N, 'İmzanın altında, eskiden boş olan üç parmaklık yerde başka bir elden, daha dik, daha sıkışık bir satır var:'],
      [N, '“Borçlu, işbu yalının ileride kimin adına kayıtlı olursa olsun, ilk satışında önceliğin Nevzat Arslan’a ait olduğunu kabul ve taahhüt eder.”'],
      ['perihan', 'Kumar borcu mahkemede para etmez. Bunu Nevzat Bey de bilir. Ama bu satır borç değil. Söz. Mahkeme sözü dinler. Hele imzanın altına yazılmışsa.'],
      ['perihan', 'Banka yalıyı satarsa alıcı belli olur. Satmadan önce bir anlaşma olursa, alıcı yine belli olur. Bu satır, hangi kapıdan girerseniz girin, aynı odaya çıkarır.'],
      [N, 'Perihan bunu bir ders anlatır gibi, satırın ne kadar iyi kurulduğunu takdir eder gibi söylüyor; sonra bunu fark edip sesini düzeltiyor.'],
      [N, 'O boşluğa kalemin ucu kâğıdı yırtacak kadar bastırarak çapraz bir çizgi çekmiştin. Gri fotokopide çizgi yok; ya da fotokopi onu yutmuş.', 'senet_cizdi'],
      [N, 'O boşluğa bakmadan imzalayıp kalkmıştın. Üç parmak boşluk kırk iki yıl boş durmamış.', 'senet_bos'],
      [N, 'Rıfat’ın notu aklına geliyor: “Senedin öbür nüshası Nevzat Bey’de kaldı. Geri istedim. ‘Lazım olur’ dedi.” Lazım olmuş.', 'senet_bos'],
      [N, 'O gece kartlara değil, gülümseyen kaybeden adama bakmıştın. Bu satırı yazdığı gün de gülümsemiş miydi?', 'nevzat_izledi'],
      ['perihan', 'Dilekçenin son paragrafı. Dinleyin: “Senedin aslı, Arslan Otelleri yetkilisi Selim Arslan tarafından bugün saat 18.00’de taşınmazda yapılacak tespitte ibraz edilecek; yetkilinin beyanı tutanağa geçirilecektir.”'],
      [N, 'Selim bu sabah “bir dosya var” demişti; bu dosya.', 'gece_selim'],
      [N, 'Selim bu akşam yalıya elinde bu kâğıtla gelecek ve bir memurun önünde bu satırın kırk iki yıldır orada durduğunu söyleyecek. Ya da söylemeyecek mi?'],
      [N, 'Bankın ucundaki adam kâğıdını dördüncü kez okuyor, çocuk uyanıyor. Burada kimse kimsenin dosyasına bakmıyor.'],
      [N, 'Perihan dosyayı dizine koyuyor ve fotokopi ikinizin arasında kalıyor. Numaratör bir kere daha ötüyor.']],

      ipucu: 'Bu satırın kimin elinden çıktığını akşam biri imzasıyla söyleyecek. Şimdi gördüğün ya da söylediğin, o anı değiştirecek.',
      choices: [
        { t: 'Telefonunla fotokopinin fotoğrafını çek. Satırın harflerine yaklaş.', to: 'd7', set: 'senet_foto', adim: 'y5_kum.senet', toast: 'Fotoğrafta satırın mürekkebi imzanınkinden bir ton koyu.' },
        { t: 'Perihan’a söyle: “O boşluğa bir çizgi çekilmişti. Biliyorum.”', to: 'd7', if: 'senet_cizdi', set: 'cizgi_soylendi', adim: 'y5_kum.senet', toast: 'Perihan sana uzun uzun baktı. “Nereden?” dedi.' },
        { t: 'Bir şey söyleme. Dosyayı Perihan’a geri it.', to: 'd7', set: 'senet_sustun', adim: 'y5_kum.senet', varsayilan: true, guven: { kenan: +1 }, toast: 'Perihan dosyayı lastikledi. Fotokopi en üstte kaldı.' }] },

    d7: { set: 'resmi_daire', mood: 'hastane', on: ['perihan', 'selim'], lines: [
      [N, 'Telefonu fotokopiye yaklaştırınca ekranda harfler büyüyor: “Kabul ve taahhüt eder.” Satırın mürekkebi, fotokopide bile imzanınkinden bir ton koyu.', 'senet_foto'],
      [N, 'Perihan telefonuna bakıp bir şey diyecekken vazgeçiyor ve dosyayı biraz kendine doğru çekiyor.', 'senet_foto'],
      ['perihan', 'Nereden biliyorsunuz? Kırk iki yıl önceki bir kâğıdın üstünde ne olduğunu?', 'cizgi_soylendi'],
      [N, '“Dedemin defterinde yazıyor” diyorsun. Defter Kenan’la birlikte kayıp ve Perihan bunu bilmiyor.', 'defter_kenanda'],
      [N, '“Dedemin defterinde yazıyor” diyorsun. Defter hastanede, babaannenin dolabında ve Perihan onu sormuyor.', '!defter_kenanda'],
      ['perihan', 'Defter. Peki. Defter mahkemede tanık olmaz. Ama aslına bakarız. Akşam.', 'cizgi_soylendi'],
      [N, 'Perihan dosyayı lastikleyip camın arkasındaki memura geri veriyor ve adıyla teşekkür ediyor.', 'senet_sustun'],
      [N, 'Koridorun ucunda asansörün kapısı açılıyor ve üç adam çıkıyor; ikisi gri takım elbiseli, ellerinde çanta, avukat yürüyüşüyle.'],
      [N, 'Üçüncüsü Selim: lacivert takım, kravat, koltuğunun altında deri bir dosya ve gece Sarıyer’de değilmiş gibi tıraşlı bir yüz.'],
      [N, 'Oysa gece Sarıyer’deydi, yüzü göstergelerin ışığında yeşil. Şimdi o yeşilden iz yok, kravatı kusursuz. Kim bağladı?', 'gece_selim'],
      [N, 'Üç yıl önce, düğüne bir hafta kala da bu yürüyüşle gitmişti: hızlı, başı dik, geriye bakmadan.', '!gece_selim'],
      [N, 'Selim seni görüp bir an duruyor. Yanındaki adam bir şey söylüyor ve Selim başını sallıyor ama sana bakmaya devam ediyor.', 'selim'],
      [N, 'Selim seni görüyor ama görmemiş gibi yanındaki adama dönüp bir şey soruyor. İskelede kovduğun adam bu sefer sana sırtını dönüyor.', '!selim'],
      [N, 'Yanındaki avukatlardan biri dosyasını açıp Selim’e bir sayfa gösteriyor ve Selim okumadan başını sallıyor; okumadan imzalayan adamlar gibi, Kenan gibi.'],
      [N, 'Perihan kalkıp ceketini düzeltiyor ve Selim’e doğru bir adım atıyor, sonra senin yanında olduğunu hatırlamış gibi duruyor.'],
      ['perihan', 'Selim Bey.'],
      ['selim', 'Perihan Hanım. Nasılsınız? Babam selam söyledi.'],
      [N, 'Selam. Perihan başını eğip “Sağ olsun” diyor. Selim’in yanındaki avukatlardan biri Perihan’a tanıdık bir gülümsemeyle gülümsüyor. Hımm.'],
      [N, 'Selim sana dönüp bir şey söyleyecekken yanındaki adam saatine bakıyor.'],
      ['selim', 'Kenan’dan haber var mı?', 'gece_selim'],
      [N, 'Yanından geçerken elinin tersi senin elinin tersine değiyor ve avucuna dörde katlı bir kâğıt mendil bırakıp yürümeye devam ediyor.', 'selim>=3'],
      [N, 'Mendili açıyorsun. Kurşun kalemle, aceleyle yazılmış: “Akşam ne görürsen gör.” Cümlenin sonu yok, nokta bile yok.', 'selim>=3'],
      [N, 'Selim deri dosyayı koltuğunun altında daha sıkı tutuyor. Kırk iki yıl bir kasada durmuş senedin aslı şimdi o dosyada, bir koltuk altında mı?'],
      [N, 'Avukatlar icra müdürünün odasına yürüyor ve Selim onların bir adım arkasında kapının eşiğinde duruyor. Dönüp bakacak mı?']],
      ipucu: 'Selim akşam bir kâğıt imzalayacak. Ona şimdi ne verdiğin, imzayı atarken aklından neyin geçeceğini değiştirebilir.',
      choices: [
        { t: 'Kapının önüne yürü: “O satırı kim yazdı Selim?”', to: 'd8', set: 'selime_soru', adim: 'y5_yan.selim', toast: 'Avukatlardan biri araya girdi. Selim sözünü kesmesine izin verdi.' },
        { t: 'Ona doğru yürü. Bir şey sorma. Yalnızca elini tut.', to: 'd8', if: 'selim', set: 'selim_el', adim: 'y5_yan.selim', guven: { selim: +1 }, toast: 'Selim elini çekmedi. Bırakan sen oldun.' },
        { t: 'Arkanı dön. Asansöre yürü.', to: 'd8', set: 'selimden_kactin', adim: 'y5_yan.selim', guven: { selim: -1 }, toast: 'Asansörün kapısı kapanırken Selim hâlâ eşikteydi.' }] },

    // ---------- Tapu müdürlüğü: bilgi kırılması ----------
    d8: { set: 'resmi_daire', bolum: 'Beşiktaş · Tapu müdürlüğü · 14.10', mood: 'hastane', on: ['perihan', 'selim?selime_soru'], lines: [
      ['selim', 'Ben yazmadım.', 'selime_soru'],
      [N, 'Selim bunu kapının eşiğinden, avukatın omzunun üstünden söylüyor ve kim yazdı diye sormana fırsat kalmadan kapı kapanıyor.', 'selime_soru'],
      [N, 'Selim’in soğuk eli bir an seninkini sıkıp gevşiyor ve bırakan sen oluyorsun. Kapı kapanıyor; arkasından Selim’e ait olmayan bir kahkaha geliyor.', 'selim_el'],
      [N, 'Asansörün aynasında kendi yüzünü görüyorsun. Kapı kapanırken aynanın kenarında Selim’in lacivert omzu kıpırdamadan duruyor.', 'selimden_kactin'],
      [N, 'Perihan arabayı kendisi, hızlı kullanıyor. Telefonu iki kere çalıyor, bakmıyor. Bir kere de kulaklıktan arayıp sadece “Geliyoruz” diyor. Kime?'],
      [N, 'Tapu müdürlüğü bir iş hanının iki katı: gişeler, elinde tapu senedi ve çay bardağıyla dolaşan emlakçılar ve köşede el ele bir ev alırken gülen bir çift.'],
      ['perihan', 'Bir kayıt dökümü alacağım. Takyidat. Yalının üstünde ne var, ne yok. Beş dakika.'],
      [N, 'Gişedeki genç memur parseli yazıp ekranı sana doğru çeviriyor, Perihan ekranı geri çeviriyor. Memur omuz silkip yazıcıya basıyor.'],
      [N, 'Memur kimlik istiyor. Cüzdanında kimlik, otopark fişi, iki banknot ve dörde katlı bir sayfa. Memur sayfaya bakmıyor; Perihan bakıyor.', 'sayfa_cepte'],
      [N, 'Memur kimlik istiyor ve cüzdanını açıyorsun: kimliğin, iki banknot, eski bir vapur jetonu. Memur kimliği alıp numarayı yazıyor.', '!sayfa_cepte'],
      [N, 'Kâğıt sıcak çıkıyor, Perihan almadan sen görüyorsun. Malik hanesinde tek ad: Rıfat. Altında: 12 Kasım 1984, satış, önceki malik Cevdet Karahanlı.'],
      [N, 'Kırk iki yıl; bu satır kırk iki yıldır değişmemiş. Rıfat yirmi iki yıl önce öldü ama kâğıtta hâlâ yaşıyor.'],
      [N, 'Babaannen kırk iki yıl bu evde hanım oldu; sofrayı kurdu, yakaları düzeltti. Ve kâğıtta her sabah bahçıvanının evinde uyandı.'],
      [N, 'Rıfat her sabah bu evin, kendi evinin çimini biçti ve her akşam kendi kulübesine çekildi. Kimseye söylemeden.'],
      [N, 'Rıfat’ın defterindeki ilk makbuz Kasım 1984, Kumkapı’ya ilk yürüyüş; tapudaki tarihle aynı ay.', 'odeme_defteri'],
      [N, 'Altta bir satır daha var: “Takyidat: İpotek. Lehine: banka.” Tarih on ay önce.'],
      ['perihan', 'Bu kadar yeter.'],
      [N, 'Memur arşivden ince, yeni bir dosya getiriyor: “İpoteğin akit tablosu. Avukat Hanım isteriz diye çıkardım.” Ne gayretli memur.'],
      ['perihan', 'Gerek yoktu.'],
      [N, 'Ama memur dosyayı açık hâlde gişenin üstüne, ikinizin arasına koymuş.'],
      [N, 'Bankanın kaşesi, altta iki imza bloğu. Birinde Kenan’ın imzası, büyük bir K ve düz bir çizgi; şirketi adına, borçlu.'],
      [N, 'Öbür blok: “Malik: Rıfat.” Altında: “Malik adına vekâleten.” Vekâletname: Beyoğlu Noterliği, 2 Mart 2004.'],
      [N, 'Ve imza.'],
      [N, 'Büyük bir S ve kuyruğu adın bütün harflerinin altından geçip sona kadar uzanıyor; altı çizilmiş bir ad gibi.'],
      [N, 'Bu imzayı bu sabah yeşil mürekkeple bir avukatlık sözleşmesinin altında gördün. Sen de imzaladın; aynı kâğıtta yan yanasınız.', 'vekalet_tam'],
      [N, 'Bu imzayı bu sabah, senin el yazınla “yalnızca bu icra dosyası için” yazdığın kâğıdın altında, seninkinin yanında gördün.', 'vekalet_dosya'],
      [N, 'Bu imzayı bu sabah imzalamadığın kâğıdın altında gördün; o kâğıt şimdi bir dosyanın arasında, ikiye katlı duruyor.', 'vekalet_yok'],
      [N, '“İpotek işini Kenan Bey bankayla kendisi yaptı. Beni haberdar etmedi. Dosyayı dün akşam gördüm.” Bu sabah, dokuzda, yeşil kalemle oynarken söylemişti.'],
      [N, '2 Mart 2004. Rıfat Nisan 2004’te bahçıvan kulübesinde öldü; bir ay önce bir notere gidip bu kadına vekâlet vermiş.'],
      [N, 'Defterdeki son makbuz 1 Mart 2004, Bekir’in imzası. Rıfat son taksiti ödemiş ve ertesi sabah bir notere gitmiş.', 'odeme_defteri'],
      [N, 'Kuzguncuk’taki sandıkta duran defterin son sayfasında Bekir’in imzası, Mart 2004. Ertesi gün mü? Defter sandıkta; kontrol edemezsin.', 'sandik_kapali'],
      [N, 'Ölü bir adamın vekâleti, yirmi iki yıl sonra, bir bankanın kaşesinin altında.'],
      [N, 'Perihan dosyayı ne kapatıyor ne saklamaya çalışıyor; bir süre imzasına, sonra sana bakıyor.'],
      ['perihan', 'Evet. Benim imzam.'],
      ['perihan', 'Rıfat Efendi 2004 martında büroma geldi. Ben o zaman yirmi beş yaşındaydım; levhamın pirinci daha kararmamıştı. Takım elbiseyle geldi. Ceketi ona büyüktü.'],
      ['perihan', '“Bir gün bu evin bir işi olur” dedi. “Ben olmam. Sen yaparsın.” Genel bir vekâlet. Kime, neden, söylemedi. Ücretini nakit ödedi. Bozuk paraya kadar.'],
      [N, 'Gişedeki memur başını kaldırmıyor. Perihan’ın sesi bir kat alçalıyor; yeşil mürekkepli kalemi çantasının ağzında.'],
      ['perihan', 'Bir ay sonra öldü. Vekâlet ölümle biter. Bunu da biliyorum. On ay önce Kenan Bey geldi; banka on gün süre vermişti. Tapuda kimse nüfusa bakmadı. Ben de bakmalarını istemedim.'],
      ['perihan', 'Bu sabah size yalan söyledim. Kenan Bey’e söz vermiştim. Kimse bilmeyecekti.'],
      [N, 'Kenan’a söz vermiş, Kenan da senden söz istemişti. Bu evde herkes birine söz veriyor ve kimse kimseye bir şey söylemiyor; bir söz bankası kurulsa iflas etmezdi.'],
      [N, '“Kenan biliyor muydu?” diyorsun. “Yalının kimin üstünde olduğunu? On ay önce?” Perihan bir süre düşünüyor; düşünüyor mu, hesap mı yapıyor?'],
      ['perihan', 'Kenan Bey imzasını attığı sayfanın yalnızca kendi yarısını okudu. Çoğu insan öyle yapar. Öbür yarıyı ben okudum.'],
      [N, 'Gişedeki memur başka bir müşteriyle konuşuyor ama kulağı bu tarafta ve Perihan sesini alçaltıyor.'],
      ['perihan', 'Bu imza geçersiz bir ipotek demek. Bankanın icrası durur. Ama bunu bir mahkemede söylediğimiz gün iki şey olur. Ben cüppemi çıkarırım. Siz de yalıdan çıkarsınız.'],
      ['perihan', 'Çünkü o zaman yalı kâğıtta kimin, herkes okur. Rıfat Efendi’nin. Rıfat Efendi’nin mirasçısı da...'],
      [N, 'Cümleyi bitirmeden sana bakıyor. Sen kimin adını söyleyeceğini biliyorsun, o da biliyor; hangisi önce söyleyecek?']],
      ipucu: 'Bu imzayı bilen herkes artık seninle aynı yükü taşıyacak. Kime söylediğin, ya da söylemediğin, akşam masada kimin susacağını belirler.',
      choices: [
        { t: '“Bu sabah bana yalan söylediniz. Başka neyi söylemediniz?”', to: 'd9', set: 'imza_soruldu', adim: 'y5_kum.tapukayit', toast: 'Perihan saatine baktı. Cevap vermedi.' },
        { t: 'Bir şey söyleme. Perihan lavaboya gidince akit tablosunun fotoğrafını çek.', to: 'd9', set: 'suret_alindi', adim: 'y5_kum.tapukayit', toast: 'Gişedeki memur gördü. Görmemiş gibi yaptı.' },
        { t: 'Koridora çık, Hatice’yi ara: “Mart 2004’te Rıfat Efendi şehre indi mi?”', to: 'd9', set: 'hatice_mart', adim: 'y5_kum.tapukayit', guven: { hatice: +1 }, toast: 'Hatice uzun süre sustu. Sonra hatırladı.' }] },

    d9: { set: 'resmi_daire', bolum: 'Öğleden sonra', mood: 'hastane', on: ['perihan'], lines: [
      ['perihan', 'Siz bu dosyada müvekkilsiniz. Müvekkil sorar, avukat cevap verir. Ama her soruya değil. Bugün değil.', 'imza_soruldu'],
      [N, 'Perihan akit tablosunu memura geri uzatıyor ve memur dosyayı numaralı bir arşiv rafına koyuyor. Numarayı aklına yazıyorsun.', 'imza_soruldu'],
      [N, 'Perihan elleri ıslak, kâğıt havlu bulamamış, lavabodan dönüyor. Dosya gişede, aynı yerde ve senin telefonunda artık bir sayfa daha var.', 'suret_alindi'],
      [N, 'Memur dosyayı kaldırırken göz kırpmadan sana bakıyor, bir şey de demeden dosyayı rafa koyuyor.', 'suret_alindi'],
      [N, 'Koridorun tek penceresi bir otoparka bakıyor. Hatice ikinci çalışta, babaannenin odasından fısıldayarak açıyor.', 'hatice_mart'],
      [N, 'Hatice telefonda: “Mart. Evet. Bir sabah takım elbisesini giydi. Hiç giymezdi; düğünden kalmaydı. Kravatı bağlayamadı. Ben bağladım. “Şehre iniyorum” dedi. “Bir işim var.””', 'hatice_mart'],
      [N, 'Hatice telefonda: “Akşam döndü. Ayakkabıları çamurluydu. “Hallettim” dedi. Ne halletti, sormadım. Babam bir şey söylemediyse sorulmazdı. Neden soruyorsun {kh}?”', 'hatice_mart'],
      [N, 'Ne diyeceğini bilemeyip “Sonra anlatırım” diyorsun. Hatice bir süre susuyor: “Sen de mi?” Kapatmıyor, sen de kapatmıyorsun.', 'hatice_mart'],
      [N, 'Hatice telefonda: “Bir şey daha. Kenan Bey’in ayakkabıları. Kırk bir numara. Ben boyarım. Polis sorar diye düşündüm.”', 'hatice_mart'],
      [N, 'Kırk bir. Yola çıkan izler derin ve büyüktü; peki suyun kenarında biten izler hangisiydi, hangisi kırk bir?', 'hatice_mart'],
      [N, 'Perihan’ın arabası Beşiktaş’tan çıkarken konuşmuyor. Sen cebindeki buruşuk kâğıda tarihleri yazıyorsun; akşam bir memurun önünde ağzından doğru sırayla çıksınlar.']],
      next: 'y5sira' },

    // Mini oyun (sıra, belgelerden zaman çizelgesi): bugün görülen kâğıtlardaki tarihler.
    y5sira: { set: 'sokak', on: ['perihan'], lines: [
      [N, 'Tapu dökümünde bir satır, ödeme defterinde bir makbuz, akit tablosunda bir imza. Hepsinin bir tarihi var.'],
      ['perihan', 'Tarih sayıyorsunuz. Dudaklarınız kıpırdıyor. Mahkemede tarihler sesli sayılır, bilmiş olun.'],
      [N, 'Perihan bunu söylerken vitesi değiştiriyor; sana bakmıyor. Arabanın içi yeşil mürekkep ve deri kokuyor.']],
      ipucu: 'Rıfat’ın yolu Kasım 1984’te başlıyor. Son makbuzla ipotek arasında bir gün var. Ölüm ondan bir ay sonra. Kenan’ın borcu en yakın olanı.',
      oyun: { tur: 'sira', soru: 'Bugün gördüğün kâğıtlardaki tarihleri sırala.', hata: 3,
        kartlar: ['Kasım 1984: Rıfat ilk taksiti Kumkapı’ya götürüyor', '1 Mart 2004: defterdeki son makbuz', '2 Mart 2004: ipotek, Rıfat’ın vekâletiyle', 'Nisan 2004: Rıfat kulübede ölüyor', 'Sekiz ay önce: Kenan Bekir’den borç alıyor'],
        sonucMetni: { dogru: 'Kâğıtta beş satır, alt alta. Bir günlük boşluk iki satırın arasında parlıyor.', yanlis: 'Kâğıtta oklar birbirine giriyor. Ölüm ipotekten önce mi, sonra mı? Bir daha sayıyorsun.' } },
      choices: [
        { t: 'Tarihleri sıraladın.', to: 'y5sira_iyi', sonuc: 'dogru', set: 'y5_tarih_dogru', adim: 'y5_kum.tapukayit' },
        { t: 'Tarihler karıştı.', to: 'y5sira_kotu', set: 'y5_tarih_karisik' }] },

    y5sira_iyi: { set: 'sokak', on: ['perihan'], lines: [
      [N, 'Kâğıdı katlıyorsun. Perihan göz ucuyla bakıyor; gördüğü satırlar onu güldürmüyor.'],
      ['perihan', 'İyi saymışsınız. Keşke ben bu kadar iyi saymasaydım.']],
      next: 'd9m' },

    y5sira_kotu: { set: 'sokak', on: ['perihan'], lines: [
      [N, 'Kâğıtta oklar birbirine giriyor. Perihan kırmızı ışıkta duruyor, bir şey söylemek istiyor, söylemiyor.']],
      next: 'd9m' },

    d9m: { set: 'yali', on: [], lines: [
      [N, 'Perihan seni yalının yokuşunda bırakıp “Altıda buradayım. Tapuyu getiririm” diyor ve arabası tapuyla birlikte gidiyor.', 'tapu_perihanda'],
      [N, 'Perihan seni yokuşta bırakıyor: “Altıda buradayım.” Motoru kapatmadan ekliyor: “Bugün gördüğünüzü kimseye söylemeyin. Kendi iyiliğiniz için.”', '!tapu_perihanda'],
      [N, 'Yalı boş ve holde ayakkabılarını çıkarmıyorsun. Salondaki masanın on iki sandalyesini sayıyorsun; akşam kaç tanesi dolacak?'],
      [N, 'Mutfakta bir kâğıda iki imza çiziyorsun: önce Kenan’ınki, büyük bir K, gerisi düz; sonra kuyruğu adın altından geçen o S. Elin bir yerde takılıyor, bir daha deniyorsun.'],
      [N, 'Kâğıdı buruşturup çöpe değil, cebine koyuyorsun.'],
      [N, 'Hatice’yi arıyorsun, banko açıyor: “Hatice Hanım hastanın yanında, telefonunu kapattı.” Not bırakmıyorsun.', 'hatice<3'],
      [N, 'Hatice arıyor, sesi yorgun: “Hanımım uyuyor. Elini tuttum, sıktı. Bir kere. Doktor ‘refleks’ dedi. Ben refleks bilmem.” Kenan’ı soruyor, söylüyorsun. Hatta sadece monitörün sesi kalıyor.', 'hatice>=3'],
      [N, 'Selim’i arıyorsun; çalıyor, çalıyor, açılmıyor. Sonra bir mesaj geliyor: “Toplantıdayım. Akşam görüşürüz.” Akşam, bir tutanağın başında.', 'selim'],
      [N, 'Hatice’nin sabahki mesajı hâlâ ekranda: “Hanımım sorarsa arıyoruz diyeceğim. Doğruyu.” Bugün kimse sormadı.', 'y5_hatice_dogru'],
      [N, 'Hatice’nin sabahki mesajı hâlâ ekranda: “Kenan Bey toplantıda diyeceğim.” Bütün gün süren bir toplantı.', 'y5_hatice_yalan'],
      [N, 'Hatice öğlen bir fotoğraf daha atmış: aynı el, aynı avuç. Altında tek kelime: “Tutuyorum.”', 'y5_hatice_el'],
      [N, 'Saat dördü geçiyor ve telefonun çalıyor: Komiser Tuncay.'],
      [N, 'Komiser telefonda: “Bekir’i getirttik. Dün gece onda Kumkapı’da bir kahvedeymiş. Yirmi kişi görmüş. Yirmisi de aynı cümleyi kurdu. Kelimesi kelimesine. Bu beni rahatlatmadı.”', 'sahil_bekir'],
      [N, 'Komiser telefonda: “Size selam söyledi. “Akşam gelmeyeceğim, söyleyin” dedi. “Evde misafir var, ayıp olur.” Hangi misafir, onu da biliyor.”', 'sahil_bekir'],
      [N, 'Komiser telefonda: “Telefonunun dökümü geldi. Son aradığı numara bir avukatın. Ondan önce, akşam dokuzda, bir de kontörlü bir hat. Sahibi yok. Bana bir şey söylemediniz. Söyleyecek misiniz?”', 'sahil_sustun'],
      [N, 'Komiser telefonda: “Kameraya baktım. Üç ay, hemen her gece. İkiyi on geçe geliyor. Hep aynı arabanın yanına park ediyor. Gri bir araba. Plakası çamurlu. Kimse inmiyor. Bir saat oturuyorlar. Sonra gri araba gidiyor.”', 'sahil_otopark'],
      [N, 'Komiser telefonda: “Dün gece de geldi mi? Geldi. Ama dün gece saat onda. Kamera on biri çeyrek geçe kapanmış. Elektrik. Belediyeye dördüncü kere yazacağım.”', 'sahil_otopark'],
      [N, 'Komiser telefonda: “Sahil güvenlik sabaha kadar taradı, öğlene kadar taradı. Bir şey yok. Bu iyi haber de olabilir. Bir şey daha: yola çıkan izler kırk üç numara. Ağabeyiniz kaç giyerdi, öğrendiniz mi?”'],
      [N, '“Kırk bir” diyorsun. Komiser bir süre susup “Peki” diyor ve kalemin kâğıda sürtündüğünü duyuyorsun.', 'hatice_mart'],
      [N, 'İkinci kere “Bilmiyorum” diyorsun ve komiser bu sefer hiçbir şey demiyor.', '!hatice_mart'],
      [N, 'Kenan’ın sesi kulağında: “Aslını yarın getiremeyeceğim. Biri...” Biri kim; kırk üç numara giyen biri mi?'],
      [N, 'Kulübenin önünde duruyorsun; Rıfat’ın kasketi hâlâ çivide. Bu kulübe, çimen, manolya, iskele kâğıtta kırk iki yıldır onun. Kapıyı açmıyorsun.'],
      [N, 'Manolyanın altında serçeler yine kavga ediyor ve biri ayağının dibine konup bir şey arıyor, bulamayıp uçuyor. Saat beşe yaklaşıyor; önce kimi bekliyorsun?'],
      [N, 'Telefonu kapatıyorsun. Yokuşun başında, bahçe kapısının önünde motoru çalışan, camları koyu siyah bir araba duruyor; saat beşe on var.', 'borc_sende'],
      [N, 'Bahçe kapısında siyah bir araba. Bekir “yarın akşam” demişti: “Nerede olacağınızı ben bilirim.” Kenan’ın nerede olduğunu biliyor mu?', 'kenan_yalniz'],
      [N, 'Bahçe kapısı boş; Bekir bir hafta demişti ve bugün haftanın ikinci günü. Kapının önündeki çakıllarda dünkü izmarit hâlâ duruyor.', 'bekir_sure'],
      [N, 'Saat beşi çeyrek geçiyor. Altıda bir yabancı bu salonu sayacak. Ondan önce sen say.']],
      next: 'y5ara' },

    // Mini oyun (ara): tespitten önce yalının salonu.
    y5ara: { set: 'yali', mood: 'gergin', on: [], lines: [
      [N, 'Salon boş. Tutanağa her şey bir satır olacak: avize, sandalye, perde. Ama her satırın bir hikâyesi var.']],
      ipucu: 'Babaannen bu salonu sayarken avizeden başlardı. Sonra kendi sandalyesine, en son dedenin penceresine bakardı.',
      oyun: { tur: 'ara', soru: 'Memur gelmeden salonun hatırasını kendin say.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'avize', ad: 'Avize', t: 'Kırk sekiz mum. Her yılbaşı bir adam yakardı, babaannen sayardı. Tutanağa “avize, bir adet” yazılacak.' },
          { yer: 'sandalye', ad: 'Babaannenin sandalyesi', t: 'Minderdeki çöküntü düzelmemiş. Sandalyeyi masaya bir parmak itiyorsun. Tutanakta on iki sandalyeden biri olacak.' },
          { yer: 'sol_pencere', ad: 'Pencere', t: 'Pervazda dedenin pirinç dürbünü, iskeleye çevrili. Kimse çevirmemiş, kimse geri çevirmemiş.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının saçakları taranmış. Hatice tarar. Hatice yok; saçaklar yine de düz.' },
          { yer: 'parke', ad: 'Parke', bos: true, t: 'Parkede dünden kalma çakıl tozu. Kimse silmemiş. Silersen bir gün daha geçmiş olacak.' }],
        sonucMetni: { tamam: 'Kırk sekiz mum, bir minder, bir dürbün. Salonu sen saydın; memur ancak yazacak.', eksik: 'Salon sana sırtını dönmüş gibi. Saat beşe yirmi var.' } },
      choices: [
        { t: 'Salonu kendin saydın.', to: 'y5ara_iyi', sonuc: 'tamam', set: 'y5_salon_tam', adim: 'y5_kum.salon' },
        { t: 'Salonun yarısını saydın.', to: 'y5ara_kotu', set: 'y5_salon_eksik' }] },

    y5ara_iyi: { set: 'yali', mood: 'gergin', on: [], lines: [
      [N, 'Dürbünü iskeleden çevirmiyorsun. Kenan dönerse oradan döner.']],
      next: 'd9k' },

    y5ara_kotu: { set: 'yali', mood: 'gergin', on: [], lines: [
      [N, 'Avizenin altında durup yukarı bakıyorsun. Mumları saymaya başlıyorsun, on birde şaşırıyorsun.']],
      next: 'd9k' },

    d9k: { set: 'yali', mood: 'gergin', on: [], lines: [
      [N, 'Hol aynasında yüzün: dünkü gömlek, sabahki kum, öğlenki floresan. Sabah Kenan’a içinden “tıraşsız” demiştin. Şimdi sen öylesin.'],
      [N, 'Nevzat’ın imzasız teklifine bir daha bakıyorsun: bir yıl yalıda misafir olarak kalmak. Kâğıdın kenarı çantada yumuşamış.', 'nevzat_oyala'],
      [N, 'Babaannenin odasında yatağın kenarına oturuyorsun. Komodindeki mor, lavanta kokulu kâğıtlardan birini koklayıp yerine koyuyor, desteyi hizalıyorsun.'],
      [N, 'Kapıya yürüyüp anahtarı kilide sokuyorsun ve arkanda yokuşun dibinden bir motor sesi yükseliyor. Dönüp bakıyor musun?']],
      next: 'd10' },

    // ---------- Yalı: tespit ----------
    d10: { set: 'yali', bolum: 'Yeniköy · Yalı · 18.00', mood: 'gergin', on: ['memur', 'nevzat', 'selim', 'perihan'], lines: [
      [N, 'İcra müdürlüğünün beyaz arabası yokuşu çıkınca siyah araba geri geri gidiyor; Bekir icranın olduğu yerde durmaz.', 'borc_sende'],
      [N, 'Siyah araba beyaz arabayı görünce çakılları sıçratmadan yavaşça gidiyor. Camı bir parmak iniyor, bir öksürük geliyor ve cam kapanıyor.', 'kenan_yalniz'],
      [N, 'Önce dosyası ve çantasıyla küçük, tıknaz bir kadın geliyor: icra memuru. Ayakkabılarını kapıda çıkarmaya kalkıyor; “Gerek yok” diyorsun, yine de çıkarıyor.'],
      ['perihan', 'Tarihleri sıraya koymuşsunuz, yüzünüzden belli. Memur sorarsa öyle söyleyin. Sesli.', 'y5_tarih_dogru'],
      [N, 'Cebindeki kâğıtta tarihler hâlâ birbirine girmiş. Memur sorarsa hangisini önce söyleyeceksin?', 'y5_tarih_karisik'],
      ['memur', 'Nurten. İcra memuruyum. Korkmayın {Kh}, bugün kimseyi çıkarmıyoruz. Bakacağız, yazacağız. Kim oturuyor, hangi oda kimin. Sonra bir beyan alacağız. Sonra gideceğim.'],
      [N, 'Odaları birlikte geziyorsunuz; memur her kapıda bir adım girip çıkıyor. Babaannenin odasında komodindeki mor kâğıtlara dokunmadan bakıyor: “Hanımefendi hastanede mi? Geçmiş olsun.” Yazıyor.'],
      ['memur', 'Avize, kristal, bir adet. Kaç mumu var? Kırk sekiz mi? Siz saymışsınız; ben de öyle yazıyorum.', 'y5_salon_tam'],
      [N, 'Memur salonda “avize, bir adet” yazıyor. Kaç mumu olduğunu sormuyor; sen de bilmiyorsun.', 'y5_salon_eksik'],
      [N, 'Kenan’ın odasında: “Bu oda?” “Ağabeyimin.” “Kendisi nerede?” Cevap yok. Memur bekleyip “bulunmadı” yazıyor; kalemi o kelimede bir an duruyor.'],
      [N, 'Altıyı iki geçe iki araba arka arkaya yokuşu çıkıyor. Birinden Perihan, öbüründen bastonuyla Nevzat Arslan ve deri dosyası koltuğunun altında Selim.'],
      [N, 'İki araba aynı dakikada gelmiş; yokuşun dibinde birbirini mi beklediler, yoksa tesadüf mü? Perihan arabasını kilitlerken Nevzat ona başıyla selam veriyor.'],
      [N, 'Perihan’ın çantası omzunda, fermuarı kapalı ve tapu orada. Nevzat’ın gözü bir an çantaya, sonra yalıya gidiyor.', 'tapu_perihanda'],
      ['nevzat', 'İyi akşamlar. Geçmiş olsun. Hem büyükanneniz için hem ağabeyiniz için. Duydum. İstanbul küçük.'],
      ['nevzat', 'Hastanede yırttığınız kâğıdın yenisini getirmedim. Merak etmeyin. Kâğıt yırtılır. Ev yırtılmaz.', 'nevzat_red'],
      ['nevzat', 'Hastanede bıraktığım kâğıt hâlâ çantanızda mı? Duruyorsa iyi. Kâğıt beklemeyi bilir.', 'nevzat_oyala'],
      ['nevzat', 'Büyükannenize sordunuz mu? Uyanmadı daha. Biliyorum. Uyandığında ilk ne söyleyecek, merak ediyorum.', 'nevzat_sordu'],
      [N, 'Uzun masaya oturuyorlar ve Bekir’in dün oturduğu sandalyeye, babaannenin sandalyesine Nevzat oturuyor. Kimse ona bir şey söylemiyor.'],
      [N, 'Nevzat piyanoyu, portreyi, avizeyi süzüyor. Bu salonu en son ne zaman gördü? Bakışı bir şey arıyor ve avizeye takılıyor.'],
      ['nevzat', 'Avize değişmiş. Eskisinde kırk sekiz mum vardı. Ben çocukken iskelede simit satarken bu pencerelerden ışık taşardı, sayardım.'],
      [N, 'Selim babasının yanına değil, masanın öbür ucunda kapıya yakın bir sandalyeye ilişiyor. Deri dosya dizinde ve elleri dosyanın üstünde kıpırdamıyor.'],
      ['perihan', 'Çay var mı? Nevzat Bey şekersiz içer.'],
      [N, 'Nevzat’ın çayı nasıl içtiğini Perihan’ın nereden bildiğini kimse sormuyor. Sen de. Mutfağa inip Hatice’nin bardaklarına çay koyuyorsun.'],
      [N, 'Memur salonu dolaşıp piyanoyu ve portreyi yazıyor; gümüşlere bakıyor ama yazmıyor. “Menkul ayrı dosya” diyor kendi kendine.'],
      [N, 'Mutfakta Hatice’nin önlüğünün çivisi boş. Memur “Burada kim oturuyor?” diyor. “Hatice Kalfa.” Memur “Kalfa”yı yazıp siliyor, sadece adını yazıyor.', 'onluk_sandikta'],
      [N, 'Hatice’nin önlüğü çivide değil; hastanede, Hatice’nin boynunda, bağları çözük. Memur “Burada kim oturuyor?” diyor. “Hatice.” Yazıyor.', '!onluk_sandikta'],
      [N, 'Memur masaya oturup dosyasını açıyor. Selim de deri dosyayı açıp içinden şeffaf bir zarf, zarfın içinden de bir kâğıt çıkarıyor.'],
      [N, 'Selim zarfı açmadan duruyor. Babası avizeye bakıyor, Perihan defterine yazıyor. Kimse acele etmiyor; bir tek sen.'],
      [N, 'Kâğıt sararmış, köşeleri yumuşamış, katlandığı yerlerden incelmiş: Vahap’ın güzel yazısı, dedenin imzası ve altında o satır.'],
      [N, 'Satırın altında, harflerin arasından geçen ince, çapraz, bastırılmış bir çizgi; kâğıt bir yerinden yırtık. Satır çizginin üstüne yazılmış, harfler çizgiyi atlıyor.', 'senet_cizdi'],
      [N, 'Fotokopi çizgiyi yutmuştu ama asıl yutmamış. Kırk iki yıl önce o çizgiyi çeken el şimdi masanın öbür yanında, kendi torununun parmaklarında.', 'senet_cizdi'],
      [N, 'Satır boşluğa kenar boşluğuna kadar tam oturuyor; ne çizgi var ne leke. Üç parmak boşluk kırk iki yıl beklemiş, sonra biri gelip doldurmuş.', 'senet_bos'],
      [N, 'Satırın mürekkebi imzanınkinden bir ton koyu; telefonundaki fotoğrafta da öyleydi, asılda daha da belli.', 'senet_foto'],
      [N, 'Perihan senedin aslına bakıp sabah ona söylediğin çizgiyi görüyor. Bir şey demeden gözünü kâğıttan kaldırıp pencereye çeviriyor.', 'cizgi_soylendi'],
      ['nevzat', 'Kırk iki yıl önce bu kâğıdı Rıfat Efendi’ye geri vermedim. İstedi. “Lazım olur” dedim. Kimse bana inanmadı. Bakın. Oldu.'],
      ['nevzat', 'Rıfat Efendi yalıyı benden geri aldı. Parayı nereden bulduğunu da biliyorum. Ama senet ödenmedi. Senet geri alınmadı. Bu satır da kırk iki yıldır burada.'],
      ['nevzat', 'Ben bu evi hiçbir zaman zorla almak istemedim {evlat}. Satılsın istedim. Bir gün bu ailenin içinden biri kalkıp “artık yeter” desin istedim. Bu satır yalnızca sıranın kimde olduğunu söylüyor.'],
      [N, 'Selim bu sırada başını kaldırıp babasına bakıyor ama Nevzat oğluna bakmıyor; cümlesini bitirip şekersiz çayını alıyor.'],
      [N, 'Nevzat elini senedin üstüne değil kenarına koyuyor, bir şeyi sevmeye kıyamayan bir adam gibi.'],
      [N, 'Perihan senede bakarken çantasının fermuarıyla oynuyor, aç kapa, aç kapa. Fark edince elini çekip avucu aşağıda dizinin üstüne koyuyor.'],
      ['memur', 'Bu tespitte senedin aslı ibraz edildi, tutanağa yazıyorum. Yetkilinin beyanını alacağım. İtirazınız, söyleyeceğiniz bir şey varsa şimdi söyleyin. Sonra mahkemede söylersiniz ama ben burada yazamam.'],
      [N, 'Herkes sana bakıyor, Perihan bile; onun sana söylemesi gereken şeyi senden beklediği belli. Ne yapıyorsun?']],
      ipucu: 'Bu tutanağa ne geçerse yalının dosyasında yıllarca kalacak. Masaya koyduğun şey, Nevzat’ın yüzünde bir şeyi değiştirebilir; Perihan’ın yüzünde başka bir şeyi.',
      choices: [
        { t: 'Rıfat’ın ödeme defterini memurun önüne koy: “Bu yalının parası yirmi yıl boyunca Kumkapı’ya ödendi. Size değil.”', to: 'd11', if: 'odeme_defteri', set: 'defter_tutanakta', adim: 'y5_kum.tutanak', guven: { hatice: -1, kenan: +1 }, toast: 'Memur defterin kapağını tutanağa “siyah muşamba defter” diye yazdı.' },
        { t: 'Telefonu memura uzat: “Bu evin ipoteği ölü bir adamın vekâletiyle kurulmuş. Fotoğrafı bende.”', to: 'd11', if: 'suret_alindi', set: 'ipotek_tutanakta', adim: 'y5_kum.tutanak', toast: 'Perihan’ın kalemi masaya düştü.' },
        { t: '“Avukatım konuşsun.” Perihan’a dön.', to: 'd11', set: 'perihan_konustu', adim: 'y5_kum.tutanak', toast: 'Perihan konuştu. Uzun konuştu. İpotek kelimesini bir kere bile söylemedi.' },
        { t: 'Nevzat’a dön: “Bu satırı kim yazdı?”', to: 'd11', set: 'nevzata_soru', adim: 'y5_kum.tutanak', toast: 'Nevzat gülümsedi. Bu, cevaptan daha uzun sürdü.' }] },

    d11: { set: 'yali', mood: 'gergin', on: ['memur', 'nevzat', 'selim', 'perihan'], lines: [
      [N, 'Memur defteri açıp sayfaları çeviriyor; her sayfada bir tarih, bir rakam, bir imza. Sona gelince yazmayı bırakıp bir süre bakıyor.', 'defter_tutanakta'],
      [N, 'Nevzat defterin son sayfasındaki imzayı oturduğu yerden görüyor. “Halim’in oğlu” diyor, kimseye değil. Bastonu tutan eli beyazlıyor.', 'defter_tutanakta'],
      [N, 'Selim babasının beyazlayan eline, bir şey öğrenmiş gibi değil, bir şeyi doğrulamış gibi bakıyor.', 'defter_tutanakta'],
      [N, 'Rıfat “Hatice hiç bilmeyecek” diye yazmıştı ve bu defter şimdi bir devlet tutanağının içinde. Memur sayfa numarasını not ediyor.', 'defter_tutanakta'],
      ['memur', 'Bu bir ipotek itirazı. İcra hukuk mahkemesinin işi, benim değil. Ama beyanınızı yazarım. Yazıyorum.', 'ipotek_tutanakta'],
      [N, 'Perihan kalemini yerden alıp masaya koymadan avucunda tutuyor. Ne sana bakıyor ne Nevzat’a; telefonunun kara ekranına bakıyor.', 'ipotek_tutanakta'],
      ['nevzat', 'Ölü bir adamın vekâleti. Ölü bir adamın yalısı. Peki o zaman söyleyin {evlat}: ölü adamın yalısı kime kalır?', 'ipotek_tutanakta'],
      [N, 'Nevzat cevap beklemeden mutfağın kapısına, Hatice’nin kırk yıldır girip çıktığı kapıya bakıyor.', 'ipotek_tutanakta'],
      ['perihan', 'Müvekkilim adına bütün itirazlarımızı mahkemeye sunacağız. Senedin ibrazına, dayanağına, satırın sonradan eklendiğine dair. Tutanağa “itiraz edildi” yazılsın, yeter.', 'perihan_konustu'],
      [N, 'Perihan ne ipoteği söylüyor ne vekâleti ne imzasını; kısa, düzgün, ölçülü cümleler kuruyor. Memur yazıyor: “İtiraz edildi.”', 'perihan_konustu'],
      ['nevzat', 'Perihan Hanım her zaman ölçülüdür. Bunu severim.', 'perihan_konustu'],
      ['nevzat', 'Vahap yazdı. O gece. Dedenizin gözünün önünde. Dedeniz okudu ve imzaladı. Okumadıysa da imzaladı. Bu ailenin huyu.', 'nevzata_soru'],
      ['nevzat', 'Çizgi mi? O gece o masada çok şey çizildi {evlat}. Kimin neyi çizdiği kimin aklında kalır?', 'senet_cizdi'],
      [N, 'Nevzat bunu gülümseyerek, gözü yüzünde söylüyor; senin ne bildiğini ölçüyor. Memurun kalemi havada. Yazmalı mı?', 'nevzata_soru'],
      [N, 'Cüzdanındaki sayfa: “M. bilmemeli.” Nevzat masanın başında, babaannenin sandalyesinde oturuyor. M. neyi bilmemeliydi ve Nevzat biliyor mu?', 'sayfa_cepte'],
      ['memur', 'Şimdi yetkilinin beyanı. Selim Arslan. Arslan Otelleri adına.'],
      [N, 'Memur tutanağın ilk sayfasını bitirip çantasından bir karbon kâğıt çıkarıyor; bu devirde, üç nüsha. Biri dosyaya, biri Arslan’a, biri size.'],
      [N, 'Kalemi kâğıda bastırarak yazıyor. Kırk iki yıl önce Vahap da üç nüsha yazsaydı ne olurdu; üçüncü nüsha kimde dururdu?'],
      [N, 'Selim deri dosyayı kapatıyor ama senedi zarfına geri koymuyor, masanın ortasında bırakıyor. Herkes görsün diye mi, yoksa artık ona dokunmak istemediği için mi?'],
      [N, 'Memur tutanağı Selim’e doğru çevirip onaylaması için bir satırı yüksek sesle okuyor.'],
      ['memur', '“Senedin ikinci nüshası 22 Eylül 1984’ten bu yana Arslan ailesinin kasasında muhafaza edilmiştir. Senet üzerinde sonradan yapılmış bir ekleme ya da değişiklik yoktur. Senet asıldır.” Doğru mu Selim Bey?'],
      [N, 'Selim önce tutanağa, sonra senede, sonra babasına bakıyor. Nevzat başını sallamıyor; sallamasına gerek yok.'],
      [N, 'Salonda yalnızca babaannenin her pazar kurduğu duvar saatinin sesi var. Bu pazar kimse kurmadı ama yine de çalışıyor; birkaç gün daha çalışır.'],
      [N, 'Perihan kalemini kapatıyor, Nevzat çay bardağını tabağa bırakıyor, memur bekliyor. Herkes bir şeyi bırakıyor; bir Selim tutuyor.'],
      [N, 'Selim cebinden bir dolma kalem çıkarıp kapağını açıyor ve uç kâğıda bir parmak uzakta duruyor.'],
      [N, 'Bugün öğlen elinin tersi senin elinin tersine değmişti ve şimdi o el kalemi tutuyor. Hafifçe titriyor mu, sana mı öyle geliyor?', 'selim_el'],
      [N, 'Cebindeki kâğıt mendilde o cümle var: “Akşam ne görürsen gör.” Sonu yok.', 'selim>=3'],
      [N, 'Öğlen sorduğun soruya “ben yazmadım” demişti; şimdi yazmadığı bir satırın altına imza atacak.', 'selime_soru'],
      [N, 'Öğlen ona sırtını dönmüştün ve şimdi o sana dönmüyor; gözü kâğıtta.', 'selimden_kactin'],
      [N, 'Selim bir an başını kaldırıyor. Sana bakacak mı?']],
      ipucu: 'Selim imzayı atacak. Ama bir imzanın neye atıldığını atan kişiden başka kimse bilmez. Ona şimdi bıraktığın şey, yarın onu bulup bulamayacağını belirler.',
      choices: [
        { t: '“Selim. Bana bak. Sonra imzala.”', to: 'd12', set: 'selime_bak', adim: 'y5_yan.son', guven: { selim: +1 }, toast: 'Selim baktı. Kalemi bırakmadı.' },
        { t: 'Memura dön: “Satırın altındaki çizgiyi de tutanağa yazın.”', to: 'd12', if: 'senet_cizdi', set: 'cizgi_tutanakta', adim: 'y5_yan.son', toast: 'Memur senedi lambanın ışığına tuttu.' },
        { t: 'Pencereye dön. Arkanı ona ver.', to: 'd12', set: 'selime_sirt', adim: 'y5_yan.son', guven: { selim: -1 }, toast: 'Kalemin kâğıda değdiğini sesinden duydun.' }] },

    d12: { set: 'yali', mood: 'gece', on: ['memur', 'nevzat', 'selim', 'perihan'], son: true, lines: [
      [N, 'Selim sana bir nefes kadar bakıyor. Gözlerinde bir şey söylemek isteyen birinin değil, bir şeyi söylememeye karar vermiş birinin bakışı var.', 'selime_bak'],
      [N, 'Memur senedi lambaya tutuyor, çizgi ışıkta belli oluyor. “İmza altındaki satırın altında çapraz bir çizgi görüldü” diye yazıyor. Nevzat omuz silkiyor: “Kırk iki yıllık kâğıt. Çizik olur.”', 'cizgi_tutanakta'],
      [N, 'Pencereye dönüyorsun. Camdaki yansımada masanın etrafındaki dört kişi küçücük; Selim’in eğilen başı ve kalemin sesi.', 'selime_sirt'],
      [N, 'Dışarıda su kararıyor. Kenan’ın ayakkabıları dolapta, kumda kırk üç numara bir iz. İkisinin sahibi de burada değil.'],
      [N, 'Kenan bu masada babaannenin sağında otururdu. Bugün onun sandalyesine kimse oturmadı, memur bile; memur başka bir sandalye çekti.'],
      [N, 'Telefon titriyor; Hatice: “Hanımım uyuyor. Ben buradayım. Kenan Bey’in yatağını açtım, ışığını yaktım. Dönerse karanlık bulmasın.”', 'hatice>=3'],
      [N, 'Telefonun bir kere titriyor ama bakmıyorsun. Kimin olduğunu bilmiyorsun; sonra bakacaksın.', 'hatice<3'],
      [N, 'Selim yavaş, harf harf imzalıyor. Bu, yıllarca kartların, mektupların altına attığı imza değil; daha dik, daha sert, daha yavaş.', 'selim>=3'],
      [N, 'Selim bir çırpıda, hızlı imzalıyor ve kalemin kapağını kapatıyor.', 'selim<3'],
      [N, 'Nevzat bastonuna yaslanarak ayağa kalkıp elini oğlunun omzuna koyuyor ve Selim omzunu çekmiyor.'],
      ['nevzat', 'Teşekkür ederim Nurten Hanım. Geç saate kaldınız. {evlat}, çay için de teşekkür ederim. Büyükannenizin çayı gibi değil. Ama yakın.'],
      [N, 'Selim sana hiç bakmadan kalemi cebine, senedi zarfına, zarfı deri dosyaya koyup dosyayı koltuğunun altına alıyor; her hareketi bir öncekinden biraz daha yavaş.'],
      [N, 'Nevzat kapıda durup portreye bakıyor. Hastanede “Gözlerin dedenin gözleri” demişti. Şimdi o gözlere bakıyor ve hiçbir şey demiyor.'],
      [N, 'Perihan tutanağın bir suretini isteyip katlıyor ve çantasına, tapunun yanına koyup fermuarı çekiyor.', 'tapu_perihanda'],
      [N, 'Perihan tutanağın bir suretini isteyip katlıyor ve gözü ceketinin şişkinliğine, cebindeki tapuya gidiyor.', 'tapu_sakli'],
      [N, 'Memur tutanağı sana uzatıyor: “Okuyun. Siz de imzalayacaksınız; bulundunuz diye. İtirazınız varsa altına yazın.”'],
      [N, 'Okuyorsun: tarih, saat, adres, odalar, piyano, portre, senedin aslı. Ve beyan: “Senet üzerinde sonradan yapılmış bir ekleme ya da değişiklik yoktur. Senet asıldır.”'],
      [N, 'Kâğıdın en altında, babasının lehine verilmiş beyanın hemen altında, Selim’in imzası var.']],
      gelecek: 'Gelecek bölümde: Tanıdık İmza. O imzanın neyi örttüğünü ancak Selim’e hâlâ ulaşabiliyorsan öğreneceksin.' }
  }
};
