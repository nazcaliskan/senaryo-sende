import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 7: "Kelimeye Kelime"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: perşembe sabahı okul, adını söyleyemeyen Kaan ("Orta") -> Ece geç gelir, babası kolileri açıyor; Defne'nin bodrum anahtarı ->
// okulun bodrumundaki arşiv: 1974 asıl programı, Leman Sarraf'ın fotoğrafları ve negatifleri -> Köpük'te Ece ve Arda ->
// akşam iskelede büyüsüz ateş (Arda'nın yürüyüşü herkese dönüşür) -> iskelenin ucunda Kaan -> gece yeşil kapı, Nermin çizgide.
// Bitiş (son: true): Nermin Hanım gece yarısı çizgiyi geçmeye çalışır, bir adım atar ve düşer. Elli yıl sonra ilk kez bahçenin
// dışında, ama baygın. Ambulans yokuşu iniyor.
//
// Kanon (bu bölümde açılır): Leman Sarraf, 1974'te okulun fotoğrafçısıydı; bütün fotoğrafları o çekti, kendisi hiçbirinde yok
// (üç kızlı fotoğraftaki yarım kız onun zamanlayıcıyla denemesi). Asıl programda: "Kapanış şarkısı: Saniye ve Nermin.
// Fotoğraflar: Leman Sarraf." Negatiflerden biri: kuliste ağlayan, elinde küçük gümüş cezve tutan bir kız.
// Kaan kelimeye kelime olarak oyuncunun adını verdi; oyuncuya "Orta" der. Oyuncu "hayır" diyebiliyor (seçeneklerde kullanılır).
//
// Mekânlar: okul, mahzen (okulun bodrumundaki arşiv), kafe (Köpük), sokak (iskele, yokuş, yeşil kapı).
// Karakterler (bu bölümün cast'ı): arda, nermin.
//
// Önceki bölümlerden okunan bayraklar: yanak, el_sik, yuru_git, kaani_affet, kaana_kiz, kaana_neden, ekip_sen, ekip_defne, ekip_hep,
//   kuzen_baris, defne_yaninda, kuzen_kendi, yirtik_sayfa, anne_kaydi, hoca_kaydi, hocaya_okudu, anneyi_indir, anneyi_cikar,
//   anneyi_izle, telveye_yaz, mert_parola, ece_yaninda, arda_randevu, arda_dost, ece_arda, soylenmeyen, uc_kiz_foto, nermine_soz,
//   nermine_ugra, kahve_sozu, boncuk.
// Bu bölümün bayrakları:
//   adimi_geri / orta_kalsin / kaana_sitem          Kaan adını söyleyemeyince
//   arsiv_defne / arsiv_ece / arsiv_hep             bodruma kiminle
//   program_al / negatif_al / telefonla_cek         arşivde ne alınır
//   lale_acima / lale_ofke                          Leman'ı anlayınca
//   ece_babaya / ece_kafede / ece_yalniz            Ece'nin babası kolileri açarken
//   anneye_leman / leman_sakla                      evin önünde, eksik düğme
//   ates_kaan / ates_arda / ates_ece                iskelede ateşin başında
//   opucuk / cumartesiden_sonra / hayir_dedin       iskelenin ucunda
//   nermine_bekle / nermine_el / kaani_uyar         gece yeşil kapı
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] }
};

export const bolum7 = {
  start: 'h1',
  nodes: {
    h1: { set: 'okul', bolum: 'Bölüm 7 · Kelimeye Kelime', on: ['kaan'], lines: [
      [N, 'Bir kelimeyi geri almak, onu ilk kez söylemekten daha tuhaf. Sabahtan beri ağzında bir şeker gibi çeviriyorsun. Hayır. Hayır. Hayır.'],
      [N, 'Perşembe. Okulun demir kapısı. Simitçiye hayır dedin; ilk defa, bir haftadır ilk defa. Adam şaşırdı, sonra güldü, sonra simidi yine de poşete koydu. “Hayır diyen müşteriye bedava” dedi.'],
      [N, 'Annene hayır dedin, kahvaltıda, ikinci bir yumurta istemediğin için. Annen dönüp sana baktı. “Sende bir şey var bu sabah” dedi. Var. Bir kelime var. Geri gelmiş.'],
      [N, 'Kaan kapının yanında, duvara yaslanmış. Ceketinin yakası yine içe kıvrık. Kulaklığı takılı ama müzik çalmıyor; ucu cebinde, hiçbir yere bağlı değil. Seni görünce doğruluyor.'],
      [N, 'Ağzını açıyor. Adını söyleyecek. Her sabah yaptığı gibi. Dudakları ilk harfin şeklini alıyor ve orada kalıyor. Bir nefes. Bir boşluk. Kaan dudağını ısırıyor.'],
      ['kaan', 'Günaydın, Orta.'],
      [N, 'Orta. Kahveni nasıl içtiğin. Dün gece mesajda yazmıştı. Şimdi sesli. Kaan bunu söylerken gülümsüyor ama gülümsemesinin altında bir şey var, bir fincanın dibine çökmüş telve gibi.'],
      [N, 'Merdivende yanağına bir öpücük kondurmuştun. Kaan bugün sana bakarken gözleri bir an yanağına, kendi yanağına gidiyor; eli farkında olmadan oraya kalkıyor, sonra iniyor.', 'yanak'],
      [N, 'Merdivende el sıkışmıştınız. Ortak. Kaan bugün elini uzatıyor, el sıkışmak için. Sonra vazgeçip elini cebine sokuyor. Ortaklar el sıkışmaz her gün. Ortaklar yalnızca bilir.', 'el_sik'],
      [N, 'Merdivende arkana bakmadan gitmiştin. Kaan bugün de bunu bekliyor gibi; bir adım geri duruyor, kapının demirine yaslanmış, gitmene izin vermeye hazır.', 'yuru_git'],
      [N, 'Kaan’ı affetmiştin. Biliyorum, demiştin, bir de anlattın. Kaan dün gece bunun karşılığını ödemiş. Kendi cinsinden. Bir adla.', 'kaani_affet'],
      [N, 'Kaan’a kızmıştın. Bütün bu hafta yalan bir hikâyenin içinde mi yaşadım. Kaan dün gece cevabını vermiş. Yalan bir hikâyede kimse kendi en değerli kelimesini vermez.', 'kaana_kiz'],
      ['kaan', 'Dün gece gazinoya gittim. Lâl Hanım kapıda karşıladı, sanki bekliyormuş gibi. Kelimeye kelime dedi. Ne vereceksin? Ben de en değerlisini dedim. Güldü. Romantik dedi. Aptalca. İkisi aynı şey.'],
      ['kaan', 'Şişeyi kendi elimle yazdırdım etikete. Ve ağzımdan çıktı, gitti. Bir dakika önce vardı. Senin adın. Bir dakika sonra yerinde bir boşluk. Dilim oraya gidiyor. Bulamıyor.'],
      [N, 'Kaan bunu anlatırken sesi titremiyor. Bir haberi okur gibi. Ama elleri ceplerinde, kumaşın altında yumruk. Defne’ninki gibi. Bu ailede herkes yumruğunu cebinde saklar.'],
      [N, 'Kaan’ın arkasından iki çocuk geçiyor, birbirine itişerek. Biri Kaan’a “Günaydın Kaan” diyor. Kaan “Günaydın Emre” diyor, sonra öbürüne “Günaydın Selin.” Herkesin adını söyleyebiliyor. Bir tek senin adın yok onun ağzında. Bir tek o.'],
      [N, 'Bunu Kaan da fark ediyor. Çocukların arkasından bakıyor, sonra sana. Bütün dünyanın adı ağzında, bir tanesi hariç. Hangisinin hariç olduğunu kendisi seçmiş.'],
      ['kaan', 'Pişman değilim. Bunu bil. Bir haftadır hayır diyemiyordun ve bu benim yüzümdendi. Yarı yarıya. Şimdi diyebiliyorsun. Bir kere de bana de. Hak ediyorum.']],
      ipucu: 'Kaan sana bir ad bıraktı: Orta. Geri almak için savaşırsan bir hedef koyarsın; kabul edersen onun armağanını kabul edersin; sitem edersen ona kendi bedelini hatırlatırsın.',
      choices: [
        { t: '“Hayır. Bunu kabul etmiyorum. Adımı senden geri alacağız. Cumartesi.”', to: 'h1b', set: 'adimi_geri', guven: { kaan: +1 }, toast: 'Kaan’ın gözleri parladı.' },
        { t: '“Orta. Güzel. Kimse bana böyle seslenmedi. Kalsın.”', to: 'h1b', set: 'orta_kalsin', guven: { kaan: +1 } },
        { t: '“Bana sormadan nasıl yaparsın? Benim adım, Kaan.”', to: 'h1b', set: 'kaana_sitem', guven: { kaan: -1, anne: +1 } }] },

    h1b: { set: 'okul', on: ['kaan'], lines: [
      [N, 'Hayır. Kelime ağzından çıkarken Kaan gözlerini kapatıyor, bir şarkının en sevdiği yerini dinler gibi. Sonra açıyor. Gözleri parlıyor.', 'adimi_geri'],
      ['kaan', 'Bir daha söyle. Şaka. Söyleme. Tamam. Cumartesi. Geri alırız. Ya da almayız. Ama hayır dedin. Bana. Bunu kimse geri alamaz. Fincan bile.', 'adimi_geri'],
      [N, 'Kaan bir an sana bakıyor. Sonra gülüyor. Bu sefer gülüşünün altında telve yok. Düz, sıcak, utangaç bir gülüş.', 'orta_kalsin'],
      ['kaan', 'Kimse böyle seslenmedi çünkü kimse senin kahveni benim kadar dikkatle izlemedi. Orta. Şekerli ama çok değil. Dengeli. Arda söylemişti, biliyorum. Ondan önce ben fark etmiştim.', 'orta_kalsin'],
      [N, 'Kaan’ın yüzü kararmıyor. Başını sallıyor. Haklı olduğunu biliyor. Bu hafta herkes haklı ve herkes bir şeyi yanlış yapıyor.', 'kaana_sitem'],
      ['kaan', 'Haklısın. Sormadım. Sorsaydım hayır derdin. Ve haklı olurdun. Ben de yine yapardım. Bu da benim kötü huyum. Bundan sonra sorarım. Sorabildiğim kadar.', 'kaana_sitem'],
      [N, 'Zil çalıyor. Kalabalık kapıdan içeri akıyor. Kaan kalabalığa karışmadan önce bir an duruyor. Elini kaldırıyor. Bileğinde, senin bağladığın bağcık. Ya da bağcığın olmadığı yerde, boncuğun izi.'],
      [N, 'Bağcık. Ece’nin kopan bağcığının yarısı. Bir haftada rengi solmuş, ucu açılmış. Kaan onu bir kere bile çıkarmamış. Duşta bile, dedi bir gün. Sordun mu, hatırlamıyorsun.', 'boncuk'],
      [N, 'Merdivenleri çıkarken arkandan Kaan’ın sesi geliyor, kalabalığın içinden, kimseye değil: “Orta.” Sadece bu. Bir deneme gibi. Kelimenin ağırlığını tartar gibi.']],
      next: 'h2' },

    h2: { set: 'okul', bolum: 'İkinci ders · Koridor', on: ['ece', 'defne'], lines: [
      [N, 'İkinci ders. Ece’nin sırası boş. Masasının köşesinde ne simit var ne tost. Öğretmen yoklamada adını okuyor; kimse cevap vermiyor. Öğretmen bir an duruyor, sonra bir çizgi çekiyor.'],
      [N, 'Ders yarısında kapı açılıyor. Ece. Saçı ıslak, montunun fermuarı yarıda kalmış. Özür diliyor, sırasına oturuyor. Sana bakmıyor. Bakarsa bir şey olacak, belli.'],
      [N, 'Teneffüste kapıda Nurhan Hoca’yla çarpışıyorsun. Kâğıtları yere saçılıyor. Eğilip topluyorsun. Bir tanesinin kenarında dört dize, yeni yazılmış: Bisiklet zili değil, bir ıslık; kimin ıslığı, bilmem.'],
      [N, 'Nurhan Hoca kâğıtları alıyor. Sana bakıyor. Bir an, yalnızca bir an, yüzünde bir soru beliriyor. “Dün sana bir şey mi anlattım?” diyor. “Çarşamba. Okuldan sonra. Bir şey anlattım gibi geliyor. Hatırlamıyorum.”'],
      [N, 'Dün ona kaydını okumuştun. Rıza. Bir saatlik bir ad. Şimdi yüzünde yalnızca bir gölgesi var; bir ıslık. Nurhan Hoca başını sallıyor, kendine. “Neyse” diyor. “Önemli olsaydı yazardım.”', 'hocaya_okudu'],
      [N, 'Topuk sesleri koridorda uzaklaşıyor. Saat gibi. Hiçbir şeyi hatırlamayan bir saat. Arkasından bakıyorsun. Bu hafta herkes bir şey taşıyor; Nurhan Hoca hepsinin unutuşunu taşıyor.'],
      [N, 'Teneffüste koridorun sonundaki pervaz. Ece pervaza oturuyor, dizlerini göğsüne çekiyor. Simidi yok bugün. Ellerini dizlerinin arasına sıkıştırmış.'],
      ['ece', 'Babam kolileri açıyor. Bu sabah. Saat altıda kalkmış, mutfak kolisini açmış. Tencereler yerine dönmüş. Sonra kitap kolisini. Sonra kış. Sonra… benimkini.'],
      ['ece', 'Ece kırılır. Benim yazdığım koli. Babam açmış, içine bakmış. İçinde fincanlar vardı, annemin fincanları. Bir tanesi kırık. Kolinin içinde kırılmış. Babam kırık fincanı eline aldı ve oturdu. Mutfak masasına. Hâlâ orada oturuyor herhalde.'],
      [N, 'Ece bunu anlatırken gözleri kuru. Ağlamaktan yorulmuş gözler. Bir haftalık bir yorgunluk; Ece’nin annesinin yüzündekinin aynısı, artık kızının yüzünde.'],
      [N, 'Dün sabah yokuşun dibinde Ece’nin yanında durmuştun. Omzun omzunda. Ece bugün omzunu yine omzuna yaslıyor. Bir kısmını değil, bütün ağırlığını.', 'ece_yaninda'],
      [N, 'Mert’in terliği çantanda. Kalenin kapısı. Ece’ye gösteriyorsun. Ece terliğe bakıyor. Gülüyor ve ağlıyor, ikisi aynı anda. “O kale hâlâ salonda” diyor. “Babam ona dokunmadı. Tek ona dokunmadı.”', 'mert_parola'],
      [N, 'Ece söylemediği altı kelimeyi söylemişti. Bugün yedinciyi söylemek için ağzını açıyor gibi. Sonra kapatıyor. “Bugün değil” diyor kendine. Sana değil.', 'soylenmeyen'],
      [N, 'Koridorun öbür ucundan Defne geliyor. Elinde bir anahtar halkası. Üç anahtar, biri paslı. Pervazın önünde duruyor, anahtarları sallıyor. Tıngırtı koridorda çınlıyor.'],
      ['defne', 'Gösteri sorumlusunun anahtarları. Bodrum. Dekor deposu, kostüm deposu, bir de arşiv. Bu kişi… ben… arşive hiç girmedim. Kimse girmez. Kapısında “Girmeyiniz” yazıyor. Kimse de girmez zaten.'],
      [N, 'Dün Köpük’ün önünde Defne’nin yanına geçmiştin. Defne bugün anahtarları ilk sana uzatıyor. Kimseye göstermeden.', 'defne_yaninda'],
      [N, 'Dün Köpük’ün önünde bariyeri kaldırmıştın. Defne bugün anahtarları sallarken “Kaan da gelecekti” diyor. “Biyoloji sınavı var. Gelemedi. Ama bana söyledi. Bunu söylemesi yeni.”', 'kuzen_baris'],
      [N, 'Defne programı kendisi yapmıştı. Çarşamba defter, perşembe ne bulursak. Bugün perşembe. Defne kronometresine bakıyor. “Öğle arası kırk dakika” diyor. “Otuz beşte çıkmamız lazım.”', 'ekip_defne'],
      ['defne', 'Arşivde 1974’ün kutusu olmalı. Okulun her yılın gösterisi için bir kutusu var. Program, fotoğraflar, bir de… bilmiyorum. Bu kişi… ben… hiç açmadım. Babaannemin yılını açmaya korktum.']],
      ipucu: 'Bodrum dar ve karanlık. Defne’yle gidersen onun korktuğu kutuyu birlikte açarsınız; Ece’yi alırsan onu bir saatliğine evinden uzaklaştırırsın; üçünüz giderseniz kalabalık olursunuz, sessizlik zorlaşır.',
      choices: [
        { t: 'Anahtarı al: “Defne, ikimiz. Senin babaannenin yılı, senin elinle açılsın.”', to: 'h3', set: 'arsiv_defne', guven: { defne: +1 } },
        { t: 'Ece’nin elini çek: “Ece de geliyor. Bir saat babasını düşünmesin.”', to: 'h3', set: 'arsiv_ece', guven: { ece: +1 } },
        { t: 'İkisine de bak: “Üçümüz. Bodrumda kimse kimseyi yalnız bırakmasın.”', to: 'h3', set: 'arsiv_hep', guven: { ece: +1, defne: +1 } }] },

    h3: { set: 'mahzen', bolum: 'Öğle · Okulun bodrumu', on: ['defne?!arsiv_ece', 'ece?!arsiv_defne'], lines: [
      [N, 'Bodrum. Merdivenin son basamağında ışık bitiyor. Defne duvarda bir düğme buluyor; tavanda tek bir ampul, sararmış, cızırdayarak yanıyor. Konferans salonundaki lamba gibi.'],
      [N, 'Koridor dar, iki yanı kapı. Dekor deposunun kapısı aralık; içeride karton ağaçlar, köpükten bir şato, Ece’nin seçmede gördüğü yarısı boyanmış ayın kardeşi, bir güneş.'],
      [N, 'En sonda bir kapı daha. Üstünde elle yazılmış bir kâğıt, bantla yapıştırılmış, köşeleri kıvrılmış: Girmeyiniz. Altında, daha küçük, daha eski bir yazı: Arşiv.'],
      [N, 'Paslı anahtar kilitte iki kere dönüyor, üçüncüde takılıyor. Defne omzuyla kapıya yükleniyor. Kapı gıcırdayarak açılıyor; içeriden toz, kâğıt ve nem kokusu çıkıyor. Bir de, en derinde, kahve.'],
      [N, 'Raflar tavana kadar. Karton kutular, yan yana, üst üste. Her birinin üstünde siyah kalemle bir yıl. 1998. 1983. 1961. Sırası yok. Biri sırayla koymuş, biri bozmuş, biri yeniden koymaya çalışıp yarıda bırakmış.'],
      [N, 'Defne kutuların arasında yürüyor, parmağını yıllar üstünde gezdiriyor. Kronometre bileğinde tıkırdıyor. Dakikalar akıyor.', 'arsiv_defne'],
      [N, 'Ece raflara bakıyor, ağzı açık. “Burası bir mezarlık” diyor. “Gösteri mezarlığı. Benim seçmem de bir gün buraya gelecek. Bir kutuda. Çatlayan sesimle.” Sonra kendi şakasına gülmüyor.', 'arsiv_ece'],
      [N, 'Defne bir yandan, Ece bir yandan rafları tarıyor. Ece bir kutunun üstündeki yıla bakıp bağırıyor: “Ben doğdum bu yıl!” Defne sus işareti yapıyor. Sonra kendisi de bir kutuya bakıp gülümsüyor; o da bir yıl bulmuş.', 'arsiv_hep'],
      [N, 'Rafların arasında eski bir gösteri afişi, rulo yapılmış, bir iple bağlanmış. Ece açıyor. 1989. Bir müzikal. Afişte bir kız, elinde bir fincan. Altında küçük harflerle: Sahne tasarımı ve fotoğraflar, L. S. Misafir sanatçı.'],
      [N, 'L. S. Leman Sarraf. Elli yıl önce bu okulun fotoğrafçısı, on beş yıl sonra misafir sanatçı. Bu okula geri gelmiş. Belki her yıl. Belki her gösteride, salonun en arkasında, bir kamera ile.'],
      [N, 'En alt rafta, en arkada, bir kutu. Üstündeki yıl yarı silik: 1974. Kutunun kapağı bantla kapatılmış. Bant sararmış, kurumuş, kenarları kalkmış. Ama kesik değil. Elli yıldır kimse açmamış.'],
      [N, 'Kutuyu çekiyorsun. Ağır. Ampulün altına koyuyorsunuz. Bant kendiliğinden kopuyor, dokunur dokunmaz. Kapak kalkıyor.'],
      [N, 'İçinde: bir yığın program, sararmış, birbirine yapışmış. Bir zarf dolusu fotoğraf. Küçük, metal bir kutu, içinde rulolar halinde film negatifleri. Bir de bir kartvizit, üstünde okulun fotoğraf kulübünün adı.'],
      [N, 'Programlardan birini açıyorsun. Kâğıt elinde ufalanacak gibi. Gösteri programı, 1974. Sırayla numaralar. Koro. Şiir. Skeç. Ve en sonda, kapanış şarkısı.'],
      [N, 'Kapanış şarkısı: Saniye ve Nermin. Kimsenin üstü çizilmemiş. İki ad yan yana. Ve altında, daha küçük harflerle, bir satır daha. Fotoğraflar: Leman Sarraf.'],
      [N, 'Leman. L. Üç kızlı fotoğrafın arkasındaki üstü çizilip silinmeye çalışılmış harf. Fotoğrafın kenarındaki yarım kız. Fotoğraflar: Leman. Bütün fotoğrafları o çekmiş. Kendisi hiçbirinde yok.', 'uc_kiz_foto'],
      [N, 'Leman. L. Ocak defterindeki karalanmış gümüş bekçinin adı. Yeni bekçi. On altı yaşında. Annesinin yerine. Yırtığın kenarındaki kahverengi saç teli. On altı yaşında bir kızın saçı.', 'yirtik_sayfa'],
      [N, 'Anneannenin programını hatırlıyorsun. Camlı dolabın en arkasından çıkan. Orada Nermin’in adının üstü kurşun kalemle çizilmişti. Burada çizik yok. Biri, sonradan, bir evde, bir programın üstünü çizmiş.'],
      [N, 'Fotoğraf zarfını açıyorsun. Onlarca fotoğraf. Provalar. Koridorlar. Merdivenin altı. Saniye ve Nermin, Saniye ve Nermin, Saniye ve Nermin. Hep ikisi. Gülerken, kavga ederken, nakaratın yüksek yerinde. Hiçbirinde üçüncü bir kız yok.']],
      ipucu: 'Kutudan bir şey alıp çıkabilirsin. Program bir kanıttır; negatifler henüz görülmemiş bir şeydir; telefonla çekersen her şey yerinde kalır, elli yıldır olduğu gibi.',
      choices: [
        { t: 'Programı al, katla, defterinin arasına koy', to: 'h3b', set: 'program_al', delil: 'program_1974', guven: { anne: +1 } },
        { t: 'Metal kutuyu aç, negatifleri ampule tut', to: 'h3b', set: 'negatif_al', delil: 'negatif', guven: { defne: +1 } },
        { t: 'Hiçbir şeye dokunma. Telefonunla her şeyin fotoğrafını çek.', to: 'h3b', set: 'telefonla_cek', guven: { ece: +1 } }] },

    h3b: { set: 'mahzen', on: ['defne?!arsiv_ece', 'ece?!arsiv_defne'], lines: [
      [N, 'Programı katlıyorsun. Kâğıt katlanırken bir çıtırtı. Kırılmadı. Defterinin arasına koyuyorsun, iki sayfanın arasına, bir çiçek kurutur gibi.', 'program_al'],
      [N, 'Defterin artık bir kanıt taşıyor. Anneannenin programında çizik var, bunda yok. Çiziği kim attı? Ve neden kurşun kalem? Gümüş değil. Leman değil o zaman. Başka biri.', 'program_al'],
      [N, 'Metal kutuyu açıyorsun. İçinde rulolar. Birini çözüp ampule tutuyorsun. Negatifler, ters renkli, siyahlar beyaz, beyazlar siyah. Hayalet gibi yüzler.', 'negatif_al'],
      [N, 'Rulonun sonunda bir kare. Hep ikisi olmayan tek kare. Bir kulis; bir ayna, aynanın etrafında ampuller. Aynanın önünde bir kız oturmuş. Yüzü ellerinin arasında. Ağlıyor.', 'negatif_al'],
      [N, 'Kızın elinde, avucunun içinde, parlak bir şey. Negatifte siyah görünüyor ama şeklini tanıyorsun. Küçük bir cezve. Bir zincirin ucunda. Ve aynada, kızın arkasında, bulanık, fotoğrafı çeken kişinin yansıması yok. Kendi kendini çekmiş.', 'negatif_al'],
      [N, 'Üçüncü kız kuliste ağladı. Fincanı yoktu. Cezvesi vardı. Ocak defterinin kenar notu, bir negatifin içinde, elli yıl sonra.', 'negatif_al'],
      [N, 'Telefonunu çıkarıyorsun. Programı çekiyorsun. Fotoğrafları, birer birer. Kutunun kendisini, üstündeki yılı. Flaş her patladığında bodrumun duvarları bir an bembeyaz oluyor.', 'telefonla_cek'],
      [N, 'Her şey yerinde kalıyor. Elli yıldır olduğu gibi. Ama artık bir kopyası var, cebinde. Ece fotoğraflara bakıp “Bunlar bizim gibi” diyor. “Sen ve ben. Fotoğrafı çeken kim, bizimkini?”', 'telefonla_cek'],
      [N, 'Fotoğrafların en altında bir tane daha var. Bir kenarı yanık. Üç kız, ama bu sefer üçü de tam. Ortada anneannen, solunda Nermin, sağında bir kız; kahverengi saç, iri gözler, elinde bir fotoğraf makinesi, boynunda zincir.'],
      [N, 'Kız gülümsemiyor. Kameraya bakmıyor. Saniye’ye bakıyor. Ve Saniye Nermin’e bakıyor. Ve Nermin kameraya, gülerek. Üç kız, üç yöne bakıyor. Bir zincir gibi. Halkalardan biri hep dışarıda.'],
      [N, 'Fotoğrafın arkasında bir yazı. Kurşun kalem, yuvarlak, çocukça: Bir kere de ben olayım. L.'],
      ['defne', 'Bu kişi… ben… bu cümleyi biliyorum. Bir kere birinin bana bakmasını istiyorum. Telvede yazdığım cümle. Bunu ben yazdım. Elli yıl sonra. Aynı şey.', '!arsiv_ece'],
      ['ece', 'Bir kere de ben olayım. Herkesin içinde bir kere de ben olayım diyen bir kız var. Benimkinde de var. Senin içinde de var. Bu kadın canavar değil. Bu kadın… bir kız.', 'arsiv_ece'],
      [N, 'Ampul cızırdıyor. Bir an sönüp yanıyor. Fotoğraf elinde. Kahverengi saçlı, iri gözlü bir kız. On altı yaşında. Annesi o yaz ölmüş. Bütün şehrin kayıp kelimeleri onun elinde.']],
      ipucu: 'Lâl Hanım’ın kim olduğunu artık biliyorsun. Ona acırsan bir kapı aralanır; öfkelenirsen o kapıyı kendine kalkan yaparsın. İkisi de cumartesiye taşınacak.',
      choices: [
        { t: 'Fotoğrafı göğsüne bastır: “Herkes onu dışarıda bırakmış. Elli yıl.”', to: 'h4', set: 'lale_acima', guven: { defne: +1, ece: +1 } },
        { t: 'Fotoğrafı kutuya geri at: “Bir kere de ben olayım diye iki kadını elli yıl ayırmış.”', to: 'h4', set: 'lale_ofke', guven: { anne: +1 } }] },

    h4: { set: 'kafe', bolum: 'Okul çıkışı · Köpük', on: ['arda', 'ece'], lines: [
      [N, 'Fotoğrafı göğsüne bastırıyorsun. Kahverengi saçlı kız kâğıdın içinden sana bakmıyor. Saniye’ye bakıyor. Elli yıldır. Bu bakışı tanıyorsun. Bir pencereden bakan bir pencere.', 'lale_acima'],
      [N, 'Fotoğrafı kutuya geri atıyorsun. Kutunun dibine düşüyor, yüzüstü. Arkasındaki yazı yukarıda kalıyor. Bir kere de ben olayım. Kapağı kapatıyorsun. Yazı hâlâ gözünün önünde.', 'lale_ofke'],
      [N, 'Köpük. Okul çıkışı. Camdaki “Tadilat” yazısı kaldırılmış, yerine bir başka kâğıt asılmış: Bu akşam iskelede ateş. Büyüsüz. Herkes davetli. Arda’nın el yazısı. Ünlem yok, büyük harf yok.'],
      [N, 'İçeride Arda tezgâhta, sırtı kapıya dönük, raftaki fincanları birer birer indiriyor, siliyor, geri koyuyor. Hepsi temiz. Silmeye devam ediyor.'],
      [N, 'Ece seninle. Bodrumdan beri tek kelime etmedi. Kapıdan girince Arda’yı görüyor ve durup bir an ona bakıyor. Arda dönmüyor. Ece tabureye oturuyor. Arda yine de dönmüyor.'],
      ['arda', 'Orta, şekerli ama çok değil. Bir de bir ıhlamur, çok sıcak, çünkü ağzını yakmayı seviyor. Görmeden biliyorum. Sesinizden.'],
      [N, 'Dün Arda’nın Ece’ye nasıl baktığını ona söylemiştin. Arda bugün Ece’ye bakmamak için bütün raftaki fincanları siliyor. Bunu görüyorsun. Ece de görüyor. Kimse bir şey demiyor.', 'ece_arda'],
      [N, 'Bu akşam için Arda’ya evet demiştin. Arda dönüp sana bakıyor. “Yürüyüş” diyor. “Planı değiştirdim. Herkes gelsin dedim. Kusura bakma. Yürüyüş… iki kişi için fazla ciddi bir kelimeymiş.”', 'arda_randevu'],
      [N, 'Arda’ya dost olalım demiştin. Arda bugün iki fincan getiriyor ve kendi fincanını da yanınıza koyup oturuyor. Dostlar oturur.', 'arda_dost'],
      [N, 'Ece’nin telefonu titriyor. Ekrana bakıyor. Babası. Açmıyor. Bir daha titriyor. Açıyor. Dinliyor. Kapatıyor.'],
      ['ece', 'Babam annemin yanına gitmeye karar vermiş. Bu sabah. Kırık fincanı gördükten sonra. Arabayı çalıştırmış. Çalışmış. Bir saat sonra benzin bitmiş, otoyolun girişinde. Depo doluydu. Yemin ederim doluydu.'],
      ['ece', 'Şimdi otoyolun kenarında bekliyor. Kurtarıcıyı. Gülerek anlattı. Babam hiç gülmez. Gülerek anlattı ve sonra dedi ki: Ece, bu evde bir şey var. Ben deliriyorum.'],
      [N, 'Ece fincanını iki eliyle tutuyor. Ağzını yakıyor. Gözleri sulanıyor; yanıktan mı, başka bir şeyden mi, belli değil. Arda tezgâhın arkasından ona bir peçete uzatıyor. Ece alıyor. Bakışmıyorlar.'],
      ['ece', 'Yeter diyeceğim. Biliyorum. Diyeceğim. Ama önce bir şey söylemem lazım. Yedincisini. Ve onu nasıl söyleyeceğimi bilmiyorum. Kime söyleyeceğimi biliyorum ama nasıl, bilmiyorum.'],
      [N, 'Köpük’ün kapısının zili çınlıyor. Kimse girmiyor. Rüzgâr. Ece yine de dönüp kapıya bakıyor; babası gelecekmiş gibi, annesi, Mert. Kimse yok. Kapı yavaşça kapanıyor.'],
      [N, 'Arda tezgâhın arkasından çıkıyor. Kapıya gidip “Açık” yazan levhayı “Kapalı”ya çeviriyor. Saat daha dört. “Bugün yeter” diyor. Sonra kendi kelimesine şaşırıp duruyor. “Yani, bugün kapalı. Başka kelime bulamadım.”'],
      [N, 'Arda bir an Ece’ye bakıyor. Sonra sana. Sonra yine Ece’ye. Bir şey anlıyor gibi. Anlamak istemediği bir şeyi.']],
      ipucu: 'Ece’nin babası otoyolun kenarında. Ece’yi babasına götürürsen bir aileye bir adım atarsın; kafede tutarsan Ece’ye ve Arda’ya zaman verirsin; Ece’yi kendi kararıyla yalnız bırakırsan ona güvendiğini gösterirsin.',
      choices: [
        { t: '“Kalk. Babanın yanına gidelim. Otoyola. Kurtarıcıdan önce biz varalım.”', to: 'h4b', set: 'ece_babaya', guven: { ece: +1 } },
        { t: 'Ece’nin elini Arda’nın uzattığı peçeteyle birlikte tut: “Burada kal. Biraz.”', to: 'h4b', set: 'ece_kafede', guven: { ece: +1, arda: +1 } },
        { t: '“Ne yapacağını sen biliyorsun. Ben akşam iskelede olacağım.”', to: 'h4b', set: 'ece_yalniz', guven: { ece: -1, anne: +1 } }] },

    h4b: { set: 'kafe', on: ['arda', 'ece?ece_kafede'], lines: [
      [N, 'Otoyolun girişi. Bir taksi, bir otobüs, yarım saat yürüyüş. Ece’nin babası arabanın kaputuna oturmuş, elinde bir kâğıt bardak çay. Sizi görünce gözlerine inanmıyor.', 'ece_babaya'],
      [N, 'Ece babasının yanına oturuyor, kaputa. Bir şey demiyor. Babası çayını ona uzatıyor. Ece içiyor. Babası kolunu omzuna atıyor. Sen biraz uzakta, bariyerin yanında, arabaların geçişini sayıyorsun.', 'ece_babaya'],
      [N, 'Kurtarıcı geldiğinde Ece’nin babası sana dönüp “Sağ ol” diyor. “Ece’yi getirdiğin için. Ben getiremiyordum. Bir haftadır aynı evde iki ayrı şehirdeydik.”', 'ece_babaya'],
      [N, 'Ece’nin elini tutuyorsun. Peçetenin üstünden. Arda’nın uzattığı peçete. Üç el, bir peçete. Arda elini çekmiyor. Ece de. Bir süre öyle kalıyorsunuz, saçma, sıcak.', 'ece_kafede'],
      [N, 'Sonra elini çekiyorsun. Yavaşça. Arda’nın eli de Ece’nin eli de peçetenin üstünde kalıyor. Fark etmiyorlar. Ya da fark ediyorlar ve çekmiyorlar.', 'ece_kafede'],
      [N, 'Ece’ye ne yapacağını bildiğini söylüyorsun. Ece bir süre sana bakıyor. Sonra başını sallıyor. Kalkıyor. Kapıdan çıkarken dönüp bakmıyor. Arda bezini tezgâha bırakıyor.', 'ece_yalniz'],
      ['arda', 'Ona güvendin. Bu iyi. Ama bazen insan güvenilmek istemez. Biri gelsin ister. Babaannem öyle derdi. Babaannem çok şey derdi, çoğu yanlıştı, bu doğruydu.', 'ece_yalniz'],
      [N, 'Köpük’ün duvarındaki saat on biri yedi geçe durmuş. Arda bugün ona bir kere bakıyor ve “Babaannem nişanlı amcaya kahve yapmıştı” diyor. “O saatte. Kırk yıl önce. Kırk yıl bekledi o adam. Bunu biliyor muydun?”'],
      ['arda', 'Bu sabah amca gelmedi. Kırk yılda ilk defa. Masası boş. Hastaneye kaldırılmış. Kalbi. Bir arkadaşı söyledi. Kalbi bekleyememiş.'],
      [N, 'Arda bunu söylerken sesi düz. Ama eli rafa gidiyor, pirinç cezveye, kırmızı kurdelesine. Kurdeleyi düzeltiyor. Bir kere. İki kere. Bir şey bağlar gibi.'],
      ['arda', 'Pirinç beklemeyi sever. Ama insan beklemekten ölür. Bunu bir pirinç ailesinin çocuğu söylüyor. Not al.']],
      next: 'h4c' },

    h4c: { set: 'sokak', bolum: 'Akşamüstü · Evin önü', on: ['anne'], lines: [
      [N, 'Akşamüstü. Eve uğruyorsun, iskeleye gitmeden önce. Anneannen evin önündeki basamakta. Dizlerinde gümüş düğmeli yelek. Elinde iğne iplik. Gözlüğü burnunun ucunda.'],
      [N, 'Basamak artık onun yeri olmuş. Üç gündür her akşam burada. Komşular geçerken selam veriyor; anneannen selamı alıyor, adlarıyla. Elli yıldır pencereden gördüğü yüzler, şimdi bir kol mesafesinde.'],
      ['anne', 'Gel kuzum. Bak. Bir düğme eksik. En üstteki. Annemin yeleğinden elli yılda bir düğme bile düşmedi. Bu hafta düştü.'],
      [N, 'Yeleğe bakıyorsun. Gümüş düğmeler sırayla. Son düğme açık bıraktığın yerde. Ve en üstte bir boşluk; iplik kesik, düzgün, makasla kesilmiş gibi. Düşmemiş. Biri almış.'],
      [N, 'Pazar gecesi gazinoda Lâl Hanım masana eğilmişti. Yeleğin yakışmış demişti. Son düğmeyi açık bırakmış demişti. Konuşurken elini omzuna, yakana koymuştu. Bir saniye.'],
      ['anne', 'Bugün bir şey öğrendin. Yüzünden belli. Bodrumdan çıkmış gibisin. Tozlu. Sor bana ya da söyle bana. Bu yaşta ikisi de olur.'],
      [N, 'Telefonunda bodrumun fotoğrafları. Ya da defterinin arasında bir program. Ya da cebinde bir negatifin anısı. Bir ad. Leman. Anneannen bu adı elli yıldır söylemiyor. Belki söyleyemiyor. Belki söylemek istemiyor.'],
      [N, 'Anneannen iğneye iplik geçiriyor. İlk denemede tutturuyor. Elleri titremiyor bu hafta. Düğmesiz yeri dikmeye başlıyor; kapatıyor, boşluğu.']],
      ipucu: 'Bir ad var cebinde. Anneannene söylersen elli yıllık bir kapıyı aralarsın; söylemezsen onu cumartesiye kadar korursun, belki kendini de.',
      choices: [
        { t: 'Yanına otur, fısılda: “Leman. Fotoğrafları o çekmiş, değil mi anneanne?”', to: 'h5', set: 'anneye_leman', guven: { anne: +1 } },
        { t: 'Yeleği kucağından al, dikişi bitir: “Bir şey yok anneanne. Toz bu.”', to: 'h5', set: 'leman_sakla', guven: { anne: -1, ece: +1 } }] },

    h5: { set: 'sokak', bolum: 'Akşam · İskele', mood: 'gece', on: ['kaan', 'arda', 'ece', 'defne'], lines: [
      [N, 'Leman. Anneannenin iğnesi duruyor. Kumaşın içinde, yarı yolda. Sonra yeniden yürüyor. Bir dikiş. İki. “Fotoğrafları o çekerdi” diyor. “Hep. Biz gülerdik, o çekerdi. Bir kere de ben olayım derdi. Biz gülerdik.” İğne duruyor. “Gülmemeliydik.”', 'anneye_leman'],
      [N, 'Anneannen bir şey daha söylemiyor. Yeleği katlayıp kucağına koyuyor. Gözlüğünü siliyor. Uzun uzun. Elli yıllık bir adı ilk defa duymuş gibi değil. Elli yıldır her gece duymuş gibi.', 'anneye_leman'],
      [N, 'Yeleği kucağından alıyorsun. İğneyi alıyorsun. Dikişi sen bitiriyorsun; çarpık, iki yerde iplik düğümleniyor. Anneannen gülüyor. “Annem görse ağlardı” diyor. Bir şey sormuyor. Ama gözü telefonunda.', 'leman_sakla'],
      [N, 'İskele. Akşam. Denizin üstünde son turuncu, sonra mor, sonra kapkara. İskelenin dibindeki çakıllıkta küçük bir ateş. Arda bir tenekenin içinde yakmış; kaldırım çalışmasından kalma tahta parçaları.'],
      [N, 'Ateşin çevresinde taşlar, taşların üstünde insanlar. Arda, elinde bir uzun sopa, ateşi kurcalıyor. Defne bir taşın üstünde, dizlerinde bir battaniye. Ece Defne’nin yanında, ikisinin arasında bir termos ıhlamur.'],
      [N, 'Kaan biraz uzakta, iskelenin ucunda, ayakta. Denize bakıyor. Ateşe gelmiyor. Bekliyor; ne zaman çağrılacağını mı, ne zaman gitmesi gerektiğini mi, bilinmiyor.'],
      [N, 'Ece babasıyla birlikte gelmiş. Babası ateşin biraz uzağında, bir bankta oturuyor, telefonuyla konuşuyor. Annesiyle. Sesi alçak, sakin. Bir haftadır ilk defa sakin.', 'ece_babaya'],
      [N, 'Ece Arda’nın yanında oturuyor. Ateşin aynı tarafında. Aralarında yarım taş kadar boşluk. Kimse bir şey demiyor. Defne kaşını kaldırıp sana bakıyor. Sen omuz silkiyorsun.', 'ece_kafede'],
      [N, 'Ece geç geliyor. Yalnız. Yüzü yorgun ama çenesi dik. Bir şey yapmış ve kimseye anlatmayacak. Ateşin başına oturup ellerini ısıtıyor.', 'ece_yalniz'],
      [N, 'Arda sana dönüyor. “Hoş geldin” diyor. “Yürüyüş bu kadar. Ateş etrafında dönen bir yürüyüş. Çok yürüdük, bak, bir tur attık.”'],
      [N, 'Ateşin üstünde bir cezve. Sıradan bir cezve, alüminyum, sapı yarı erimiş. Senin mutfağındaki gibi. Arda kahve pişiriyor, büyüsüz, herkes için. Kahve köpürüyor, taşacakken duruyor. Kimse tutmuyor; Arda sopayla ateşi biraz kısmış.'],
      ['arda', 'Kural. Bu gece kimse dilek tutmuyor. Kimse fal bakmıyor. Kimse bir kelime kaybetmiyor. Sadece kahve. Kahve sadece kahve olabilir mi bir gece? Deneyelim.'],
      [N, 'Kahveler dağıtılıyor. Karton bardaklarda. Defne’ninki sade. Ece’ninki çok şekerli. Arda’nınki orta. Seninki orta. Arda göz kırpıyor: “Dengeli iki insan. Bu masada ikimiz.”'],
      [N, 'Defne ateşe bakarken birden konuşuyor. “Bu kişi… ben… bugün bir fotoğrafta kendimi gördüm” diyor. “Elli yıl önce çekilmiş. Benim yüzüm değil. Benim cümlem.” Kimse cevap vermiyor. Ateş çıtırdıyor.'],
      [N, 'Dün Köpük’ün önünde iki kuzeni barıştırmıştın. Defne bu akşam bir kere iskelenin ucuna, Kaan’a bakıyor. Sonra kalkıp ona bir bardak kahve götürüyor. Kaan alıyor. İkisi bir süre birlikte denize bakıyor.', 'kuzen_baris'],
      [N, 'Ateşin etrafında üç boş taş var. Biri Kaan’ın yanında, iskeleye en yakın. Biri Arda’nın yanında, cezveye en yakın. Biri Ece’nin yanında, ateşe en yakın. Hangisine oturacaksın?']],
      ipucu: 'Ateşin etrafında üç taş. Kime yakın oturursan, bu gece onun sesini daha çok duyarsın. Cumartesi hepsine ihtiyacın olacak; bu gece bir tanesini seçiyorsun.',
      choices: [
        { t: 'İskeleye en yakın taşa, Kaan’ın yanına git', to: 'h5b', set: 'ates_kaan', guven: { kaan: +1 } },
        { t: 'Cezvenin yanındaki taşa, Arda’nın yanına otur', to: 'h5b', set: 'ates_arda', guven: { arda: +1 } },
        { t: 'Ateşin dibine, Ece’nin yanına çök', to: 'h5b', set: 'ates_ece', guven: { ece: +1 } }] },

    h5b: { set: 'sokak', mood: 'gece', on: ['kaan', 'arda', 'ece'], lines: [
      [N, 'İskeleye yürüyorsun. Kaan seni görünce bir adım kenara çekiliyor, korkuluğun yanında yer açıyor. İkiniz de denize bakıyorsunuz. Arkada ateşin ışığı sırtlarınızda.', 'ates_kaan'],
      [N, 'Kaan bir şey söylemiyor. Karton bardağını korkuluğa koyuyor. Elini korkuluğun üstünde, senin elinin yanında tutuyor. Bir parmak mesafe. Sonra yarım parmak.', 'ates_kaan'],
      [N, 'Arda’nın yanına oturuyorsun. Arda sopayı sana veriyor. “Ateşi sen kurcala” diyor. “Ben çok kurcaladım, ateş benden sıkıldı.” Ateş senin elinde birden yükseliyor. Gülüyorsunuz.', 'ates_arda'],
      ['arda', 'Biliyor musun, ben sana yürüyüş teklif ettim. Sonra planı değiştirdim. Neden biliyor musun? Ben de bilmiyorum. Yani biliyorum. Söylemeyeceğim. Pirinç ailesi söylemez, bekletir.', 'ates_arda'],
      [N, 'Arda’nın gözü ateşin öbür yanında, Ece’de. Sen sopayla bir kor parçasını çeviriyorsun. Kor kıvılcım saçıyor. Arda gözünü kaçırıyor, sana bakıyor, yakalandığını biliyor.', 'ates_arda'],
      [N, 'Ece’nin yanına çöküyorsun. Ece ellerini ateşe uzatmış. Seni görünce bir elini çekip koluna giriyor. Bir şey söylemiyor. Ateşe bakıyorsunuz.', 'ates_ece'],
      ['ece', 'Hatırlıyor musun, ilkokulda kamp ateşi yakmıştık okulun bahçesinde. Öğretmen yasaklamıştı. Biz yine yaktık. Mum ile. Bir mum. Kamp ateşi dediğimiz şey bir mumdu. Ve sabaha kadar konuştuk. Mum on dakikada bitti.', 'ates_ece'],
      [N, 'Ece gülüyor. Gülüşü bir akora dönmüyor, kendi sesi; kısık, titrek, sıcak. Bu sesi bir haftadır duymamıştın. Arda ateşin öbür yanından bu gülüşe bakıyor ve sopayı elinden düşürüyor.', 'ates_ece'],
      [N, 'Arda kahve cezvesini ateşten alıp herkesin bardağına bir yudum daha koyuyor. Kendi bardağını kaldırıyor. “Büyüsüz kahveye” diyor. Herkes bardağını kaldırıyor. Karton bardaklar birbirine değince ses çıkarmıyor. Tık yok. Kimse fark etmiyor; ya da herkes fark ediyor ve gülüyor.'],
      [N, 'Defne ilk defa bir şarkı mırıldanıyor. Kendi kendine, ateşe. Anneannenin radyosundaki nakarat. Ece ikinci sesi tutuyor, kısık. Yüksek yere geliyorlar. Defne bir önceki dizenin sonunda gizli bir nefes alıyor. Ece de. İkisi de çatlamıyor.'],
      [N, 'Kimse alkışlamıyor. Arda sopasıyla tenekeye iki kere vuruyor. İki kısa. Bir uzun. Ece başını kaldırıp ona bakıyor. Bu parolayı kim söyledi ona? Sen bakıyorsun. Ece de sana bakıyor. Kimse söylemedi. Arda tahmin etmiş.'],
      [N, 'Saat dokuz. Ateş küçülüyor. Defne battaniyesini katlıyor. Ece’nin babası telefonu kapatıp kızını çağırıyor. Arda tenekeye su döküyor; ateş cızırdayarak sönüyor, duman denize doğru kıvrılıyor.'],
      [N, 'Herkes dağılırken Kaan iskelenin ucunda kalıyor. Sana bakıyor. Gitme demiyor. Kal demiyor. Bekliyor. Kahve bardağı elinde, boş.']],
      next: 'h6' },

    h6: { set: 'sokak', bolum: 'İskelenin ucu', mood: 'gece', on: ['kaan'], lines: [
      [N, 'İskelenin ucu. Arkanızda ateşin son dumanı. Önünüzde deniz, kapkara, ve tek lambanın suyun üstüne çizdiği titrek yol. Pazar gecesi de buradaydınız. Bir hafta. Bir ömür.'],
      [N, 'Kaan korkuluğa yaslanmış. Sen yanında. Kimse konuşmuyor. Dalgalar iskelenin direklerine çarpıp geri çekiliyor. Her çarpışta bir şapırtı. Saat gibi.'],
      ['kaan', 'Bir şey söyleyeceğim. Bu sefer bitireceğim. Yokuşta yarım bırakmıştım. Kulisin arkasında yarım bırakmıştım. Bu sefer bitireceğim. Sonra sen ne dersen.'],
      [N, 'Kahve sözün vardı. Her şey bitince, büyüsüz. Kaan cebinden iki şeker çıkarıyor yine. Biri sade için, biri orta için. Avucuna koyuyor. Şaka. Bu sefer şaka değil gibi.', 'kahve_sozu'],
      ['kaan', 'Senin adını verdim. Bunu biliyorsun. Neden verdiğimi bilmiyorsun. En değerlisi olduğu için. Bir haftadır her gece yatmadan önce söylüyordum. Yüksek sesle değil. Kendime. Bir kere. İyi geceler, sonra adın.'],
      ['kaan', 'Şimdi söyleyemiyorum. Ve hâlâ her gece aynı şeyi yapıyorum. İyi geceler, sonra boşluk. Boşluk da senin. Biliyor musun? Boşluk bile senin şeklinde.'],
      [N, 'Kaan sana dönüyor. Yüzünün yarısı lambanın ışığında. Gözlerini kırpmıyor. Bir şeyi ilk defa söyleyen birinin yüzü. Kulisin arkasındaki gibi, ama daha yakın.'],
      ['kaan', 'Seni seviyorum, Orta. Galiba ilk gün simitçinin camında. Galiba bahçede, fotoğrafın üstünde ellerimiz. Galiba hiçbirinde, galiba hepsinde. Bilmiyorum. Bu da kelimesi kelimesine.'],
      [N, 'Dalgalar bir kere daha çarpıyor. Lamba suyun üstünde titriyor. Kaan’ın yüzü bir karış ötende. Nane şekeri ve kahve. Bekliyor. Bu sefer beklemeyi seçmiş biri gibi değil. Beklemekten korkan biri gibi.'],
      [N, 'Merdivende yanağına kondurduğun öpücüğü hatırlıyorsun. Bir saniyelik. Kaan da hatırlıyor; gözleri dudaklarına iniyor, sonra yeniden gözlerine çıkıyor.', 'yanak'],
      [N, 'Ve artık bir kelimen var. Bir haftadır yoktu. Hayır. İstersen diyebilirsin. Bu, istersen evet diyebileceğin anlamına da geliyor. İlk defa. İkisi de senin.']],
      ipucu: 'İlk defa hem evet hem hayır senin. Yaklaşırsan bir şey başlar; erteleme dersen cumartesiye bir söz bırakırsın; hayır dersen o kelimeyi ilk defa gerçekten kullanırsın.',
      choices: [
        { t: 'Yaklaş. Dudakların bir an, yalnızca bir an, onunkilere değsin.', to: 'h6b', set: 'opucuk', guven: { kaan: +1 }, toast: 'Lamba suyun üstünde bir an durdu sanki.' },
        { t: 'Elini yüzüne koy: “Cumartesiden sonra. Her şey bitince. Söz.”', to: 'h6b', set: 'cumartesiden_sonra', guven: { kaan: +1, anne: +1 } },
        { t: 'Nazikçe: “Hayır, Kaan. Şimdi değil. Belki hiç. Bilmiyorum.”', to: 'h6b', set: 'hayir_dedin', guven: { kaan: -1, arda: +1 } }] },

    h6b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Yaklaşıyorsun. Bir an. Dudakların onunkilere değiyor, yalnızca bir an, bir fincanın kenarına değer gibi. Kahve ve nane. Sonra çekiliyorsun. Kaan gözlerini açmıyor bir süre.', 'opucuk'],
      ['kaan', 'Bir şey söyle. Hayır, söyleme. Bir şey söylersen biter. Biraz daha. Pirinç olsaydım… Neyse. Pirinç değilim. Bakırın yanında duran bir çocuğum. Yeter bu.', 'opucuk'],
      [N, 'Kaan gülüyor, gözleri kapalı, alnı alnında. Dalgalar çarpıyor. İskele hafifçe sallanıyor gibi. Belki sallanmıyor. Belki sen sallanıyorsun.', 'opucuk'],
      [N, 'Elini yüzüne koyuyorsun. Kaan gözlerini kapatıyor, yanağını avucuna yaslıyor. Bir kedi gibi, bir çocuk gibi, bekleyen biri gibi.', 'cumartesiden_sonra'],
      ['kaan', 'Cumartesiden sonra. Söz. Kelimesi kelimesine. Bu sözü fincan duymadı ama ben duydum. Fincandan daha iyi duyarım. Kimse bunu bilmez.', 'cumartesiden_sonra'],
      [N, 'Hayır diyorsun. Kelime ağzından yumuşak çıkıyor, bir haftalık bir yokluktan sonra ilk gerçek işi bu. Kaan bir an donup kalıyor. Sonra başını sallıyor.', 'hayir_dedin'],
      ['kaan', 'Biliyor musun, sana bu kelimeyi geri versin diye adını verdim. İlk kullanışı bana. Adil. Kelimesi kelimesine adil. Kızmadım. Söz. Belki biraz. Söz değil.', 'hayir_dedin'],
      [N, 'Kaan korkuluktan ayrılıyor. Bir adım geri. Ellerini cebine sokmuyor bu sefer. Yanında sallanıyorlar. Gülümsüyor; incinmiş, ama dürüst bir gülümseme.', 'hayir_dedin'],
      [N, 'İskeleden ayrılırken arkanıza bakıyorsunuz. Ateşin yerinde ıslak bir teneke, tütüyor. Taşlar boş. Arda’nın sopası kumda. Bir haftanın en güzel saatinden geriye bir duman. Yarın bir şey olacak; ikiniz de biliyorsunuz ama söylemiyorsunuz.'],
      [N, 'Kaan bir ara duruyor, yere eğilip bir çakıl taşı alıyor. Düz, beyaz, yuvarlak. Sana uzatıyor. “Ateşin yanından” diyor. “Büyüsüz. Cebinde dursun. Cumartesi gerekirse birinin camına atarsın.”'],
      [N, 'Yokuşa doğru yürüyorsunuz. Yan yana. Konuşmadan. Bakkalın kepengi inik, fırının ışığı sönük. Yokuşun sonunda, yeşil kapının önünde, bir lamba yanıyor. Ve bir gölge.']],
      next: 'h7' },

    h7: { set: 'sokak', bolum: 'Gece · Yeşil kapı', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Yeşil kapı. Bahçenin lambası yanık. Nermin Hanım hasır sandalyede değil. Çizginin üstünde. Ayakta, bastonsuz. Bastonu limon ağacına yaslanmış.'],
      [N, 'Elleri kapının demirinde. Gözleri yokuşun başında, anneannenin penceresinde. Orada ışık var. Radyo çalıyor; buradan duyuluyor, nakarat, yüksek yere yaklaşıyor.'],
      ['kaan', 'Babaanne? Saat on bir. Üşüyeceksin. İçeri girelim.'],
      ['nermin', 'Saniye dün yarı yola kadar indi. Fırına kadar. Gördüm. Bu yokuşta her şey görünür. Elli yıldır ilk defa. Yarı yol, Kaan. Yarısı o, yarısı ben. Matematik bu.'],
      [N, 'Dün anneannenin koluna girip fırına kadar indirmiştin. Nermin Hanım bunu biliyor. Gözleri sende. Teşekkür etmiyor. Bir şey istiyor.', 'anneyi_indir'],
      [N, 'Dün anneannenin yokuştan yalnız inişini izlemiştin. Nermin Hanım da izlemiş. Sıcak ekmeğin ucunu koparışını bile görmüş. “Yolda yemek yemezdi” diyor. “Hep ben yerdim. O kızardı.”', 'anneyi_izle'],
      [N, 'Dün anneanneni yokuşun başında geri çevirmiştin. Nermin Hanım bunu da biliyor. Yüzü sert değil. “İyi ettin” diyor. “Biri birini durdurmalı. Kimse beni durdurmadı. Kimse onu durdurmadı. Bak.”', 'anneyi_cikar'],
      [N, 'Bahçeden çıkaracağım demiştin ona. Ilk gece, bu kapıda. Nermin Hanım şimdi o sözü sana geri uzatıyor gibi bakıyor; bir fincanı uzatır gibi.', 'nermine_soz'],
      ['nermin', 'Ben de yarı yola gideceğim. Bu gece. Çizgiden bir adım. Sonra bir adım daha. Fırına kadar değil belki. Bakkala kadar. Bir lamba. Bir lamba bile yeter.'],
      [N, 'Nermin Hanım’ın sesinde bir şey var. Heyecan değil. Bir karar. Elli yıl bekledikten sonra, bekleyen bir insanın beklemeyi bırakma kararı. Kaan bunu duyuyor. Yüzü bembeyaz.'],
      [N, 'Çizgi. Toprakta, kireç gibi beyaz, elli yılda kendi kendine oluşmuş. Lambanın altında parlıyor. Bu gece daha beyaz. Bir şeyi bilir gibi.'],
      [N, 'Hiç gitmesin. Kelimesi kelimesine. Elli yıldır her otobüs bozuldu, her bilet kayboldu, havalimanında bayıldı. Bir adım. Fincan bir adımı nasıl ölçer?'],
      [N, 'Bahçenin köşesindeki eski radyo bu gece fişe takılı. Kablosu duvardan sökülmüş, yeni bir uzatmaya bağlanmış. Kaan’ın işi olmalı. Radyo açık değil ama kırmızı ışığı yanıyor. Bekliyor.'],
      [N, 'Kaan babaannesinin kolunu tutuyor. Nermin Hanım kolunu çekiyor; yavaşça ama kararlı. Sonra sana dönüyor. Kapının demirinin arasından elini uzatıyor. Avucu yukarı. Bekliyor.']],
      ipucu: 'Nermin Hanım’ın eli demirin arasından uzanıyor. Tutarsan bir adıma ortak olursun; beklemesini söylersen cumartesiye bir umut bırakırsın; Kaan’ı uyarırsan onu torunuyla baş başa bırakırsın.',
      choices: [
        { t: 'Hayır de: “Cumartesiyi bekleyin. Yalnızca iki gün. Lütfen.”', to: 'h8', set: 'nermine_bekle', guven: { anne: +1, kaan: +1 } },
        { t: 'Elini tut. Demirin arasından. Sıkıca.', to: 'h8', set: 'nermine_el', guven: { kaan: +1, defne: +1 } },
        { t: 'Kaan’a dön: “Bu gece yanından ayrılma. Kapıyı kilitle.”', to: 'h8', set: 'kaani_uyar', guven: { kaan: +1 } }] },

    h8: { set: 'sokak', mood: 'gece', on: ['nermin?nermine_el', 'kaan'], son: true, lines: [
      [N, 'Hayır diyorsun. Nermin Hanım’ın eli bir an havada kalıyor. Sonra iniyor. Gülümsüyor. “Saniye’nin torunu bana hayır diyor” diyor. “Elli yıldır kimse bana hayır demedi. Herkes bekle dedi.” Başını sallıyor. “Bekleyeyim.”', 'nermine_bekle'],
      [N, 'Kaan babaannesini içeri götürüyor. Kapının önünde bir an dönüp sana bakıyor. Gözlerinde bir teşekkür. Lamba sönüyor.', 'nermine_bekle'],
      [N, 'Elini tutuyorsun. Demirin arasından. Nermin Hanım’ın eli kuru, ince, sıcak. Parmakları elini sıkıyor. Bir adım atıyor. Çizginin üstünden. Bir şey olmuyor. Bir saniye. Hiçbir şey olmuyor.', 'nermine_el'],
      [N, 'Sonra Nermin Hanım’ın eli elinin içinde ağırlaşıyor. Dizleri bükülüyor. Kaan bağırıyor. Kapıyı açıyorsun; Nermin Hanım kollarına düşüyor, çizginin bir adım ötesinde, kaldırımın kenarında.', 'nermine_el'],
      [N, 'Kapıyı kilitle diyorsun. Kaan başını sallıyor. Babaannesini içeri götürüyor. Kilidin döndüğünü duyuyorsun. İki kere. Kaan sana mesaj atıyor: “Kilitledim. Anahtar cebimde. Uyumayacağım.”', 'kaani_uyar'],
      [N, 'Eve dönüyorsun. Yokuş sessiz. Anneannenin radyosu susmuş. Yokuşun sonundaki radyo da. İki pencere, ikisi de karanlık. Gece yarısı.', '!nermine_el'],
      [N, 'Saat üç. Telefonun titriyor. Kaan. Açıyorsun. Önce bir nefes, sonra bir siren sesi, sonra Kaan’ın sesi; titrek, nefes nefese.', '!nermine_el'],
      [N, '“Uyuyakalmışım. Bir dakika. Bir dakika uyumuşum. Kalktığımda kapı açıktı. Anahtar cebimde değildi. Babaannem çizgiyi geçmiş. Bir adım. Sonra düşmüş. Kaldırımda buldum.”', '!nermine_el'],
      [N, 'Yokuşu koşarak iniyorsun. Pijamanın üstüne mont, ayağında ayakkabı değil terlik. Lambalar birer birer arkanda kalıyor. Bakkal. Fırın. Ece’nin apartmanına giden sokak. Yeşil kapı açık, ardına kadar, rüzgârda gıcırdıyor.', '!nermine_el'],
      [N, 'Kapının önündeki çizgi. Toprakta, beyaz. Ama bu gece bir yerinden kopmuş. Tam ortasından bir ayak izi geçiyor. Küçük, ince, bir terlik izi. Ve izin öbür yanında, kaldırımın üstünde, düşmüş bir baston.', '!nermine_el'],
      [N, 'Kaan telefonla ambulans çağırırken sen kaldırımda, Nermin Hanım’ın başını dizine koymuş oturuyorsun. Nefesi var. Yavaş, düzenli. Yüzü sakin, uyur gibi. Elin hâlâ elinin içinde. Bırakmıyor.', 'nermine_el'],
      [N, 'Kaldırımın soğuğu pantolonunun içinden geçiyor. Kaan’ın sesi titriyor, adresi iki kere yanlış söylüyor, üçüncüde düzeltiyor. Yokuşun pencereleri birer birer yanıyor. Kimse dışarı çıkmıyor. Herkes bakıyor.', 'nermine_el'],
      [N, 'Ambulansın mavi ışığı yokuşun bütün pencerelerine vuruyor. Bir mavi, bir karanlık, bir mavi. Pencereler birer birer yanıyor. Bakkal. Simitçi. Karşı apartman. Anneannenin penceresi.'],
      [N, 'Sedyede Nermin Hanım. Gözleri kapalı. Yüzü sakin. Bileğinde iki mavi boncuk. Bir adım. Elli yıl sonra bir adım. Ve şimdi bahçenin dışında, ilk defa, sedyenin üstünde, yokuş aşağı.'],
      [N, 'Sağlık görevlisi sana bir şey soruyor. Yaşını, ilaçlarını, adını. Nermin Hanım’ın adını. Söylüyorsun. Nermin. Görevli yazıyor. Elli yıldır bu kadının adını bir kâğıda kimse yazmamış gibi geliyor sana.'],
      [N, 'Kaan ambulansın kapısında. Sana bakıyor. Bir şey söyleyecek. Adını söyleyecek. Söyleyemiyor. “Orta” diyor. Sesi kırık. “Gel. Lütfen. Gel.”'],
      [N, 'Ambulansın kapısı kapanmadan önce Nermin Hanım’ın eli sedyenin kenarından sarkıyor. Avucu açık. İçinde bir şey parlıyor. Mavi değil. Gümüş. Küçük, yuvarlak, bir düğme. Anneannenin yeleğindekilerin aynısı.', '!nermine_el'],
      [N, 'Ambulansa binmeden önce Nermin Hanım bir an gözlerini açıyor. Sana bakıyor. Fısıldıyor, zor duyuluyor: “Leman. Dün gece geldi. Kapıda. Geç dedi. Saniye yarı yolda seni bekliyor dedi.” Gözleri yeniden kapanıyor.', 'nermine_el'],
      [N, 'Hiç gitmesin. Bir kadın elli yıl sonra gidiyor. Ama bilinçsiz. Fincan bunu nasıl sayacak? Gitmek mi? Kalmak mı? Kelimesi kelimesine, bir sedye nereye götürür?'],
      [N, 'Yokuşun başında, anneannenin evinin önünde, basamakta, mor bir hırka. Anneannen. Ayakkabılarını giymiş. Ambulansın arkasından bakıyor. Sonra basamaktan iniyor. Kaldırıma. Yokuşa.'],
      [N, 'Telefonun bir kere daha titriyor. Bilinmeyen bir numara. Tek satır, imzasız: “Bir adım. Gördün mü, gümüş bir çizgiyi silebilir. Cumartesi gerisini konuşuruz.”'],
      [N, 'Mesajın altında, gönderen bilgisinin yerinde, bir harf. L. Ekranı kilitliyorsun. Ekranın siyahında kendi yüzün. Yeleğin olmadan, düğmesiz, gece yarısı.'],
      [N, 'Yedi günden beşincisi başlıyor. Ve anneannen, elli yıl sonra, gece yarısı, bir ambulansın arkasından yokuşu iniyor.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Hastane. Bahçesinden çıkan bir kadın, yokuşu inen bir kadın ve elli yıl sonra aynı odada iki sandalye.' }
  }
};
