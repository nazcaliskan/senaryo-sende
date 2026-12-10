import { N } from '../_ortak.js';

// Telve Yalan Söylemez · 1. sezon · Bölüm 7: "İlk Hayır"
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
    h1: { set: 'okul', bolum: 'Bölüm 7 · İlk Hayır', on: ['kaan'], lines: [
      [N, 'Hayır. Hayır. Hayır. Bir hafta sonra kelime geri geldi ve sabahtan beri şeker gibi ağzında çeviriyorsun.'],
      [N, 'Perşembe sabahı, okul kapısı. Simitçiye bir haftadır ilk kez hayır dedin. Adam şaşırdı, güldü, simidi yine de poşete koydu: “Hayır diyen müşteriye bedava.” Hayırın da piyasası varmış yani.'],
      [N, 'Kahvaltıda annene de hayır dedin, ikinci yumurtaya. Annen “Sende bir şey var bu sabah” dedi. Var valla. Bir kelime var.'],
      [N, 'Kaan kapının yanında duvara yaslanmış. Yakası yine içe kıvrık, kulaklığın ucu cebinde, hiçbir yere bağlı değil. Seni görünce doğruluyor.'],
      [N, 'Her sabahki gibi adını söyleyecek. Dudakları ilk harfin şeklini alıyor, orada kalıyor. Kelime yok. Senin adın artık onda değil, gazinoda bir şişede.'],
      ['kaan', 'Günaydın, Orta.'],
      [N, 'Orta. Kahveni nasıl içtiğin. Dün gece mesajda yazmıştı, şimdi sesli söylüyor. Gülümsüyor, ama gülümsemesinin altında bir fincanın dibine çökmüş telve gibi bir şey var.'],
      [N, 'Merdivende yanağına bir öpücük kondurmuştun. Kaan bugün sana bakarken gözleri bir an yanağına, kendi yanağına gidiyor ve eli farkında olmadan oraya kalkıp iniyor.', 'yanak'],
      [N, 'Merdivende el sıkışıp ortak olmuştunuz. Kaan bugün el sıkışmak için elini uzatıyor, sonra vazgeçip cebine sokuyor. Ortaklar her gün el sıkışmaz, ortaklar yalnızca bilir.', 'el_sik'],
      [N, 'Merdivende arkana bakmadan gitmiştin. Kaan bugün de bunu bekliyor gibi bir adım geride, kapının demirine yaslanmış, gitmene izin vermeye hazır duruyor.', 'yuru_git'],
      [N, 'Kaan’ı affetmiş, biliyorum, bir de anlattın demiştin. Kaan dün gece bunun karşılığını kendi cinsinden, bir adla ödemiş.', 'kaani_affet'],
      [N, 'Kaan’a kızıp bütün bu hafta yalan bir hikâyenin içinde mi yaşadım diye sormuştun. Kaan dün gece cevabını vermiş: yalan bir hikâyede kimse kendi en değerli kelimesini vermez.', 'kaana_kiz'],
      ['kaan', 'Dün gece gazinoya gittim. Lâl Hanım kapıda karşıladı, sanki bekliyormuş gibi. Kelimeye kelime dedi. Ne vereceksin? Ben de en değerlisini dedim. Güldü. Romantik dedi. Aptalca. İkisi aynı şey.'],
      ['kaan', 'Şişeyi kendi elimle yazdırdım etikete. Ve ağzımdan çıktı, gitti. Bir dakika önce vardı. Senin adın. Bir dakika sonra yerinde bir boşluk. Dilim oraya gidiyor. Bulamıyor.'],
      [N, 'Kaan bunu bir haber okur gibi, sesi titremeden anlatıyor. Ama elleri ceplerinde, kumaşın altında yumruk, tıpkı Defne’ninkiler gibi. Bu ailede herkes yumruğunu cebinde saklar.'],
      [N, 'Arkasından iki çocuk geçiyor. “Günaydın Kaan.” “Günaydın Emre. Günaydın Selin.” Herkesin adını söyleyebiliyor. Bir tek seninki yok.'],
      [N, 'Kaan da bunu fark ediyor. Çocukların arkasından, sonra sana bakıyor. Bütün dünyanın adı ağzında, bir tanesi hariç, ve hangisinin hariç olacağını kendisi seçmiş.'],
      ['kaan', 'Pişman değilim. Bunu bil. Bir haftadır hayır diyemiyordun ve bu benim yüzümdendi. Yarı yarıya. Şimdi diyebiliyorsun. Bir kere de bana de. Hak ediyorum.']],
      ipucu: 'Kaan sana bir ad bıraktı: Orta. Geri almak için savaşırsan bir hedef koyarsın. Kabul edersen onun armağanını kabul edersin. Sitem edersen ona kendi bedelini hatırlatırsın.',
      choices: [
        { t: '“Hayır. Bunu kabul etmiyorum. Adımı senden geri alacağız. Cumartesi.”', to: 'h1b', set: 'adimi_geri', guven: { kaan: +1 }, toast: 'Kaan’ın gözleri parladı.' },
        { t: '“Orta. Güzel. Kimse bana böyle seslenmedi. Kalsın.”', to: 'h1b', set: 'orta_kalsin', guven: { kaan: +1 } },
        { t: '“Bana sormadan nasıl yaparsın? Benim adım, Kaan.”', to: 'h1b', set: 'kaana_sitem', guven: { kaan: -1, anne: +1 } }] },

    h1b: { set: 'okul', on: ['kaan'], lines: [
      [N, 'Hayır kelimesi ağzından çıkarken Kaan bir şarkının en sevdiği yerini dinler gibi gözlerini kapatıyor, sonra açıyor. Gözleri parlıyor.', 'adimi_geri'],
      ['kaan', 'Bir daha söyle. Şaka. Söyleme. Tamam. Cumartesi. Geri alırız. Ya da almayız. Ama hayır dedin. Bana. Bunu kimse geri alamaz. Fincan bile.', 'adimi_geri'],
      [N, 'Kaan bir an sana bakıp gülüyor ve bu sefer gülüşünün altında telve yok. Düz, sıcak, utangaç bir gülüş.', 'orta_kalsin'],
      ['kaan', 'Kimse böyle seslenmedi çünkü kimse senin kahveni benim kadar dikkatle izlemedi. Orta. Şekerli ama çok değil. Dengeli. Arda söylemişti, biliyorum. Ondan önce ben fark etmiştim.', 'orta_kalsin'],
      [N, 'Kaan’ın yüzü kararmıyor, haklı olduğunu bilerek başını sallıyor. Bu hafta herkes haklı ve herkes bir şeyi yanlış yapıyor.', 'kaana_sitem'],
      ['kaan', 'Haklısın. Sormadım. Sorsaydım hayır derdin. Ve haklı olurdun. Ben de yine yapardım. Bu da benim kötü huyum. Bundan sonra sorarım. Sorabildiğim kadar.', 'kaana_sitem'],
      [N, 'Zil çalıyor ve kalabalık kapıdan içeri akıyor. Kaan kalabalığa karışmadan önce bir an durup elini kaldırıyor. Bileğinde senin bağladığın bağcık, ya da bağcığın olmadığı yerde boncuğun izi.'],
      [N, 'Bağcık. Ece’nin kopan bağcığının yarısı. Bir haftada rengi solmuş, ucu açılmış ama Kaan onu bir kez bile çıkarmamış. Duşta bile, demişti bir gün, sen sormuş muydun, hatırlamıyorsun.', 'boncuk'],
      [N, 'Merdivenleri çıkarken kalabalığın içinden, kimseye değil, Kaan’ın sesi geliyor: “Orta.” Sadece bu. Bir deneme gibi, kelimenin ağırlığını tartar gibi.']],
      next: 'h2' },

    h2: { set: 'okul', bolum: 'İkinci ders · Koridor', on: ['ece', 'defne'], lines: [
      [N, 'İkinci derste Ece’nin sırası boş. Masasının köşesinde ne simit var ne tost. Öğretmen yoklamada adını okuyor, kimse cevap vermiyor. Öğretmen bir an durup bir çizgi çekiyor.'],
      [N, 'Dersin ortasında kapı açılıyor ve saçı ıslak, montunun fermuarı yarıda kalmış Ece giriyor. Özür dileyip sırasına oturuyor ve sana bakmıyor. Bakarsa bir şey olacağı belli.'],
      [N, 'Teneffüste Nurhan Hoca’yla çarpışıyorsunuz, kâğıtları saçılıyor. Birinin kenarında yeni dört dize: bisiklet zili değil, bir ıslık. Kimin ıslığı, bilmem.'],
      [N, 'Nurhan Hoca kâğıtları alıp sana bakıyor ve bir an, yalnızca bir an yüzünde bir soru beliriyor. “Dün sana bir şey mi anlattım? Çarşamba. Okuldan sonra. Bir şey anlattım gibi geliyor. Hatırlamıyorum.”'],
      [N, 'Dün ona kaydını okumuştun. Rıza, bir saatlik bir ad. Şimdi yüzünde yalnızca bir gölgesi, bir ıslık var. Nurhan Hoca kendi kendine başını sallıyor: “Neyse. Önemli olsaydı yazardım.”', 'hocaya_okudu'],
      [N, 'Topuk sesleri koridorda saat gibi uzaklaşıyor, hiçbir şeyi hatırlamayan bir saat gibi. Arkasından bakıyorsun. Bu hafta herkes bir şey taşıyor ve Nurhan Hoca hepsinin unutuşunu taşıyor.'],
      [N, 'Teneffüste koridorun sonundaki pervazdasınız. Ece pervaza oturup dizlerini göğsüne çekiyor. Bugün simidi yok, ellerini dizlerinin arasına sıkıştırmış.'],
      ['ece', 'Babam kolileri açıyor. Bu sabah. Saat altıda kalkmış, mutfak kolisini açmış. Tencereler yerine dönmüş. Sonra kitap kolisini. Sonra kış. Sonra… benimkini.'],
      ['ece', 'Ece kırılır. Benim yazdığım koli. Babam açmış, içine bakmış. İçinde fincanlar vardı, annemin fincanları. Bir tanesi kırık. Kolinin içinde kırılmış. Babam kırık fincanı eline aldı ve oturdu. Mutfak masasına. Hâlâ orada oturuyor herhalde.'],
      [N, 'Ece bunu anlatırken gözleri kuru. Ağlamaktan yorulmuş gözler. Annesinin yüzündeki bir haftalık yorgunluk artık kızının yüzünde.'],
      [N, 'Dün sabah yokuşun dibinde Ece’nin yanında, omzun omzunda durmuştun. Ece bugün omzunu yine omzuna yaslıyor. Bu sefer bir kısmını değil, bütün ağırlığını veriyor.', 'ece_yaninda'],
      [N, 'Mert’in terliğini, kalenin kapısını çantandan çıkarıp Ece’ye gösteriyorsun. Ece terliğe bakıyor ve aynı anda hem gülüyor hem ağlıyor: “O kale hâlâ salonda. Babam ona dokunmadı. Tek ona dokunmadı.”', 'mert_parola'],
      [N, 'Ece söylemediği altı kelimeyi söylemişti. Bugün yedinciyi söylemek için ağzını açıyor gibi, sonra kapatıyor ve sana değil, kendine “Bugün değil” diyor.', 'soylenmeyen'],
      [N, 'Koridorun ucundan Defne geliyor, elinde biri paslı üç anahtarlık bir halka. Pervazın önünde sallıyor. Tıngırtı gizli operasyon müziği gibi.'],
      ['defne', 'Gösteri sorumlusunun anahtarları. Bodrum. Dekor deposu, kostüm deposu, bir de arşiv. Bu kişi… ben… arşive hiç girmedim. Kimse girmez. Kapısında “Girmeyiniz” yazıyor. Kimse de girmez zaten.'],
      [N, 'Dün Köpük’ün önünde Defne’nin yanına geçmiştin ve Defne bugün anahtarları kimseye göstermeden ilk sana uzatıyor.', 'defne_yaninda'],
      [N, 'Dün Köpük’ün önünde bariyeri kaldırmıştın. Defne bugün anahtarları sallarken “Kaan da gelecekti. Biyoloji sınavı var. Gelemedi. Ama bana söyledi. Bunu söylemesi yeni” diyor.', 'kuzen_baris'],
      [N, 'Programı Defne kendisi yapmıştı: çarşamba defter, perşembe ne bulursak. Bugün perşembe ve Defne kronometresine bakıyor: “Öğle arası kırk dakika. Otuz beşte çıkmamız lazım.”', 'ekip_defne'],
      ['defne', 'Arşivde 1974’ün kutusu olmalı. Okulun her yılın gösterisi için bir kutusu var. Program, fotoğraflar, bir de… bilmiyorum. Bu kişi… ben… hiç açmadım. Babaannemin yılını açmaya korktum.']],
      ipucu: 'Bodrum dar ve karanlık. Defne’yle gidersen onun korktuğu kutuyu birlikte açarsınız. Ece’yi alırsan onu bir saatliğine evinden uzaklaştırırsın. Üçünüz giderseniz kalabalık olursunuz, sessizlik zorlaşır.',
      choices: [
        { t: 'Anahtarı al: “Defne, ikimiz. Senin babaannenin yılı, senin elinle açılsın.”', to: 'h3', set: 'arsiv_defne', guven: { defne: +1 } },
        { t: 'Ece’nin elini çek: “Ece de geliyor. Bir saat babasını düşünmesin.”', to: 'h3', set: 'arsiv_ece', guven: { ece: +1 } },
        { t: 'İkisine de bak: “Üçümüz. Bodrumda kimse kimseyi yalnız bırakmasın.”', to: 'h3', set: 'arsiv_hep', guven: { ece: +1, defne: +1 } }] },

    h3: { set: 'mahzen', bolum: 'Öğle · Okulun bodrumu', on: ['defne?!arsiv_ece', 'ece?!arsiv_defne'], lines: [
      [N, 'Bodrumda merdivenin son basamağında ışık bitiyor. Defne duvarda bir düğme buluyor ve tavandaki tek, sararmış ampul konferans salonundaki lamba gibi cızırdayarak yanıyor.'],
      [N, 'Koridor dar, iki yanı kapı. Dekor deposunun kapısı aralık. İçeride karton ağaçlar, köpükten bir şato ve seçmede gördüğün yarısı boyanmış ayın kardeşi, bir güneş duruyor.'],
      [N, 'En sonda bir kapı daha var. Üstünde bantla yapıştırılmış, köşeleri kıvrılmış, elle yazılmış bir kâğıt: Girmeyiniz. Altında daha küçük, daha eski bir yazı: Arşiv.'],
      [N, 'Paslı anahtar kilitte iki kez dönüp üçüncüde takılıyor ve Defne omzuyla kapıya yükleniyor. Kapı gıcırdayarak açılıyor. İçeriden toz, kâğıt ve nem kokusu, en derinden de kahve kokusu çıkıyor.'],
      [N, 'Raflar tavana kadar. Üstüne yıl yazılmış karton kutular: 1998, 1983, 1961. Sırası yok. Biri dizmiş, biri bozmuş, biri yarım bırakmış.'],
      [N, 'Defne parmağını yılların üstünde gezdirerek kutuların arasında yürüyor. Bileğindeki kronometre tıkırdıyor ve dakikalar akıyor.', 'arsiv_defne'],
      [N, 'Ece raflara ağzı açık bakıyor. “Burası bir mezarlık. Gösteri mezarlığı. Benim seçmem de bir gün buraya gelecek. Bir kutuda. Çatlayan sesimle” diyor, sonra kendi şakasına gülmüyor.', 'arsiv_ece'],
      [N, 'Defne bir yandan, Ece bir yandan rafları tarıyor. Ece bir kutuya bakıp “Ben bu yıl doğdum!” diye bağırıyor, Defne “şşt” yapıyor. Sonra o da bir kutuya bakıp gülümsüyor.', 'arsiv_hep'],
      [N, 'Rafların arasında iple bağlı eski bir afiş. Ece açıyor: 1989, bir müzikal, elinde fincan tutan bir kız. Altında küçük harflerle: Sahne tasarımı ve fotoğraflar, L. S. Misafir sanatçı.'],
      [N, 'L. S.. Leman Sarraf. Elli yıl önce bu okulun fotoğrafçısı, on beş yıl sonra misafir sanatçı. Bu okula geri gelmiş. Belki her yıl, belki her gösteride, salonun en arkasında, elinde bir kamerayla.'],
      [N, 'En alt rafta, en arkada üstündeki yıl yarı silinmiş bir kutu duruyor: 1974. Kapağındaki bant sararmış, kurumuş, kenarları kalkmış, ama kesik değil. Elli yıldır kimse açmamış.'],
      [N, 'Kutuyu çekiyorsun, ağır. Ampulün altına koyduğunuzda bant dokunur dokunmaz kendiliğinden kopuyor ve kapak kalkıyor.'],
      [N, 'İçinde sararmış programlar, bir zarf fotoğraf, rulo rulo negatif olan küçük metal bir kutu ve fotoğraf kulübünün bir kartviziti.'],
      [N, 'Programlardan birini açıyorsun. Kâğıt elinde ufalanacak gibi. 1974 gösteri programı: sırayla koro, şiir, skeç ve en sonda kapanış şarkısı.'],
      [N, 'Kapanış şarkısı: Saniye ve Nermin. Kimsenin üstü çizilmemiş, iki ad yan yana duruyor. Altında, daha küçük harflerle bir satır daha var: Fotoğraflar: Leman Sarraf.'],
      [N, 'Leman, L. Üç kızlı fotoğrafın arkasında üstü çizilip silinmeye çalışılmış harf, fotoğrafın kenarındaki yarım kız. Fotoğraflar: Leman. Bütün fotoğrafları o çekmiş ve kendisi hiçbirinde yok.', 'uc_kiz_foto'],
      [N, 'Leman, L. Ocak defterindeki karalanmış gümüş bekçinin adı. Yeni bekçi, on altı yaşında, annesinin yerine. Yırtığın kenarındaki kahverengi saç teli, on altı yaşında bir kızın saçı.', 'yirtik_sayfa'],
      [N, 'Anneannenin camlı dolabından çıkan programı hatırlıyorsun. Orada Nermin’in adının üstü kurşun kalemle çizilmişti. Burada çizik yok. Demek biri sonradan, bir evde, bir programın üstünü çizmiş.'],
      [N, 'Zarfı açıyorsun. Onlarca fotoğraf: provalar, koridorlar, merdiven altı. Saniye ve Nermin, Saniye ve Nermin. Gülerken, kavga ederken, nakaratın yüksek yerinde. Hiçbirinde üçüncü kız yok.']],
      ipucu: 'Kutudan bir şey alıp çıkabilirsin. Program bir kanıttır. Negatifler henüz görülmemiş bir şeydir. Telefonla çekersen her şey yerinde kalır, elli yıldır olduğu gibi.',
      choices: [
        { t: 'Programı al, katla, defterinin arasına koy', to: 'h3b', set: 'program_al', delil: 'program_1974', guven: { anne: +1 } },
        { t: 'Metal kutuyu aç, negatifleri ampule tut', to: 'h3b', set: 'negatif_al', delil: 'negatif', guven: { defne: +1 } },
        { t: 'Hiçbir şeye dokunma. Telefonunla her şeyin fotoğrafını çek.', to: 'h3b', set: 'telefonla_cek', guven: { ece: +1 } }] },

    h3b: { set: 'mahzen', on: ['defne?!arsiv_ece', 'ece?!arsiv_defne'], lines: [
      [N, 'Programı katlıyorsun ve kâğıt katlanırken çıtırdıyor, ama kırılmıyor. Defterinin iki sayfasının arasına, bir çiçek kurutur gibi koyuyorsun.', 'program_al'],
      [N, 'Defterin artık bir kanıt taşıyor: anneannenin programında çizik var, bunda yok. Çiziği kim attı ve neden kurşun kalem, gümüş değil? Demek Leman değil. Başka biri.', 'program_al'],
      [N, 'Metal kutuyu açıp bir ruloyu çözüyor ve ampule tutuyorsun. Negatiflerde renkler ters. Siyahlar beyaz, beyazlar siyah, yüzler hayalet gibi.', 'negatif_al'],
      [N, 'Rulonun sonunda iki kızın olmadığı tek kare var: bir kulis, etrafında ampuller olan bir ayna ve aynanın önünde yüzünü ellerinin arasına almış, ağlayan bir kız.', 'negatif_al'],
      [N, 'Kızın avucunda parlak bir şey var. Negatifte siyah ama şeklini tanıyorsun: zincirin ucunda küçük bir cezve. Aynada çekenin yansıması yok. Kendi kendini çekmiş.', 'negatif_al'],
      [N, 'Üçüncü kız kuliste ağladı. Fincanı yoktu, cezvesi vardı. Ocak defterinin kenar notu, elli yıl sonra bir negatifin içinde.', 'negatif_al'],
      [N, 'Telefonunu çıkarıp programı, fotoğrafları birer birer, kutunun kendisini ve üstündeki yılı çekiyorsun. Flaş her patladığında bodrumun duvarları bir an bembeyaz oluyor.', 'telefonla_cek'],
      [N, 'Her şey elli yıldır olduğu gibi yerinde kalıyor, ama artık cebinde bir kopyası var. Ece fotoğraflara bakıp “Bunlar bizim gibi. Sen ve ben. Fotoğrafı çeken kim, bizimkini?” diyor.', 'telefonla_cek'],
      [N, 'En altta kenarı yanık bir fotoğraf daha: üç kız, bu sefer üçü de tam. Ortada anneannen, solunda Nermin, sağında kahverengi saçlı, iri gözlü, elinde makine, boynunda zincir olan bir kız.'],
      [N, 'Kız gülümsemiyor, kameraya değil Saniye’ye bakıyor. Saniye Nermin’e bakıyor, Nermin de gülerek kameraya. Üç kız üç yöne bakıyor, bir zincir gibi, ve halkalardan biri hep dışarıda.'],
      [N, 'Fotoğrafın arkasında yuvarlak, çocukça bir kurşun kalem yazısı var: Bir kere de ben olayım. L.'],
      ['defne', 'Bu kişi… ben… bu cümleyi biliyorum. Bir kere birinin bana bakmasını istiyorum. Telvede yazdığım cümle. Bunu ben yazdım. Elli yıl sonra. Aynı şey.', '!arsiv_ece'],
      ['ece', 'Bir kere de ben olayım. Herkesin içinde bir kere de ben olayım diyen bir kız var. Benimkinde de var. Senin içinde de var. Bu kadın canavar değil. Bu kadın… bir kız.', 'arsiv_ece'],
      [N, 'Ampul cızırdayıp bir an sönüyor ve yeniden yanıyor. Fotoğraf elinde: kahverengi saçlı, iri gözlü, on altı yaşında bir kız. Annesi o yaz ölmüş ve bütün şehrin kayıp kelimeleri onun elinde.']],
      ipucu: 'Lâl Hanım’ın kim olduğunu artık biliyorsun. Ona acırsan bir kapı aralanır. Öfkelenirsen o kapıyı kendine kalkan yaparsın. İkisi de cumartesiye taşınacak.',
      choices: [
        { t: 'Fotoğrafı göğsüne bastır: “Herkes onu dışarıda bırakmış. Elli yıl.”', to: 'h4', set: 'lale_acima', guven: { defne: +1, ece: +1 } },
        { t: 'Fotoğrafı kutuya geri at: “Bir kere de ben olayım diye iki kadını elli yıl ayırmış.”', to: 'h4', set: 'lale_ofke', guven: { anne: +1 } }] },

    h4: { set: 'kafe', bolum: 'Okul çıkışı · Köpük', on: ['arda', 'ece'], lines: [
      [N, 'Fotoğrafı göğsüne bastırıyorsun. Kahverengi saçlı kız kâğıdın içinden sana değil, elli yıldır Saniye’ye bakıyor. Bu bakışı tanıyorsun. Bir pencereden bakan bir pencere.', 'lale_acima'],
      [N, 'Fotoğrafı kutuya geri atıyorsun ve kutunun dibine yüzüstü düşüyor, arkasındaki yazı yukarıda kalıyor: bir kere de ben olayım. Kapağı kapatıyorsun ama yazı hâlâ gözünün önünde.', 'lale_ofke'],
      [N, 'Okul çıkışı Köpük’ün camındaki “Tadilat” yazısı kaldırılmış ve yerine Arda’nın el yazısıyla, ünlemsiz, büyük harfsiz bir kâğıt asılmış: Bu akşam iskelede ateş. Büyüsüz. Herkes davetli.'],
      [N, 'Arda tezgâhta, sırtı kapıya dönük, fincanları tek tek indirip siliyor, geri koyuyor. Hepsi zaten temiz. Ama siliyor.'],
      [N, 'Ece seninle ve bodrumdan beri tek kelime etmedi. Kapıdan girince Arda’yı görüp bir an duruyor. Arda dönmüyor. Ece tabureye oturuyor ve Arda yine de dönmüyor.'],
      ['arda', 'Orta, şekerli ama çok değil. Bir de bir ıhlamur, çok sıcak, çünkü ağzını yakmayı seviyor. Görmeden biliyorum. Sesinizden.'],
      [N, 'Dün Arda’nın Ece’ye nasıl baktığını ona söylemiştin ve Arda bugün Ece’ye bakmamak için bütün raftaki fincanları siliyor. Bunu sen de görüyorsun, Ece de. Kimse bir şey demiyor.', 'ece_arda'],
      [N, 'Bu akşam için Arda’ya evet demiştin. Arda dönüp sana bakıyor: “Yürüyüş. Planı değiştirdim. Herkes gelsin dedim. Kusura bakma. Yürüyüş… iki kişi için fazla ciddi bir kelimeymiş.”', 'arda_randevu'],
      [N, 'Arda’ya dost olalım demiştin. Arda bugün iki fincan getiriyor ve kendi fincanını da yanınıza koyup oturuyor. Dostlar oturur.', 'arda_dost'],
      [N, 'Ece’nin telefonu titriyor. Ekranda babası yazıyor ve açmıyor. Bir daha titreyince açıyor, dinliyor, kapatıyor.'],
      ['ece', 'Babam annemin yanına gitmeye karar vermiş. Bu sabah. Kırık fincanı gördükten sonra. Arabayı çalıştırmış. Çalışmış. Bir saat sonra benzin bitmiş, otoyolun girişinde. Depo doluydu. Yemin ederim doluydu.'],
      ['ece', 'Şimdi otoyolun kenarında bekliyor. Kurtarıcıyı. Gülerek anlattı. Babam hiç gülmez. Gülerek anlattı ve sonra dedi ki: Ece, bu evde bir şey var. Ben deliriyorum.'],
      [N, 'Ece fincanını iki eliyle tutup ağzını yakıyor. Gözleri sulanıyor, yanıktan mı başka bir şeyden mi, belli değil. Arda tezgâhın arkasından ona bir peçete uzatıyor. Ece alıyor, ama bakışmıyorlar.'],
      ['ece', 'Yeter diyeceğim. Biliyorum. Diyeceğim. Ama önce bir şey söylemem lazım. Yedincisini. Ve onu nasıl söyleyeceğimi bilmiyorum. Kime söyleyeceğimi biliyorum ama nasıl, bilmiyorum.'],
      [N, 'Köpük’ün kapısının zili çınlıyor ama kimse girmiyor, rüzgâr. Ece yine de babası, annesi, Mert gelecekmiş gibi dönüp kapıya bakıyor. Kimse yok ve kapı yavaşça kapanıyor.'],
      [N, 'Arda kapıdaki “Açık”ı “Kapalı”ya çeviriyor. Saat daha dört. “Bugün yeter” diyor, sonra kendi kelimesine takılıp duruyor: “Yani, bugün kapalı. Başka kelime bulamadım.”'],
      [N, 'Arda bir an Ece’ye, sonra sana, sonra yine Ece’ye bakıyor. Anlamak istemediği bir şeyi anlıyor gibi.']],
      ipucu: 'Ece’nin babası otoyolun kenarında. Ece’yi babasına götürürsen bir aileye bir adım atarsın. Kafede tutarsan Ece’ye ve Arda’ya zaman verirsin. Ece’yi kendi kararıyla yalnız bırakırsan ona güvendiğini gösterirsin.',
      choices: [
        { t: '“Kalk. Babanın yanına gidelim. Otoyola. Kurtarıcıdan önce biz varalım.”', to: 'h4b', set: 'ece_babaya', guven: { ece: +1 } },
        { t: 'Ece’nin elini Arda’nın uzattığı peçeteyle birlikte tut: “Burada kal. Biraz.”', to: 'h4b', set: 'ece_kafede', guven: { ece: +1, arda: +1 } },
        { t: '“Ne yapacağını sen biliyorsun. Ben akşam iskelede olacağım.”', to: 'h4b', set: 'ece_yalniz', guven: { ece: -1, anne: +1 } }] },

    h4b: { set: 'kafe', on: ['arda', 'ece?ece_kafede'], lines: [
      [N, 'Otoyolun girişine bir taksi, bir otobüs ve yarım saatlik bir yürüyüşle varıyorsunuz. Ece’nin babası elinde bir kâğıt bardak çayla arabanın kaputuna oturmuş. Sizi görünce gözlerine inanamıyor.', 'ece_babaya'],
      [N, 'Ece babasının yanına, kaputa oturuyor ve bir şey demiyor. Babası çayını ona uzatıyor, Ece içiyor. Babası kolunu omzuna atıyor. Sen biraz uzakta, bariyerin yanında geçen arabaları sayıyorsun.', 'ece_babaya'],
      [N, 'Kurtarıcı geldiğinde Ece’nin babası sana dönüp “Sağ ol. Ece’yi getirdiğin için. Ben getiremiyordum. Bir haftadır aynı evde iki ayrı şehirdeydik” diyor.', 'ece_babaya'],
      [N, 'Ece’nin elini Arda’nın uzattığı peçetenin üstünden tutuyorsun. Üç el, bir peçete. Arda elini çekmiyor, Ece de. Bir süre öyle kalıyorsunuz, saçma ve sıcak.', 'ece_kafede'],
      [N, 'Sonra yavaşça elini çekiyorsun. Arda’nın da Ece’nin de eli peçetenin üstünde kalıyor. Fark etmiyorlar, ya da fark ediyorlar ve çekmiyorlar.', 'ece_kafede'],
      [N, 'Ece’ye ne yapacağını bildiğini söylüyorsun. Ece bir süre sana bakıp başını sallıyor, kalkıyor ve kapıdan dönüp bakmadan çıkıyor. Arda bezini tezgâha bırakıyor.', 'ece_yalniz'],
      ['arda', 'Ona güvendin. Bu iyi. Ama bazen insan güvenilmek istemez. Biri gelsin ister. Babaannem öyle derdi. Babaannem çok şey derdi, çoğu yanlıştı, bu doğruydu.', 'ece_yalniz'],
      [N, 'Köpük’ün duvarındaki saat on biri yedi geçe durmuş. Arda bugün ona bir kez bakıyor: “Babaannem nişanlı amcaya kahve yapmıştı. O saatte. Kırk yıl önce. Kırk yıl bekledi o adam. Bunu biliyor muydun?”'],
      ['arda', 'Bu sabah amca gelmedi. Kırk yılda ilk defa. Masası boş. Hastaneye kaldırılmış. Kalbi. Bir arkadaşı söyledi. Kalbi bekleyememiş.'],
      [N, 'Arda bunu düz bir sesle söylüyor, ama eli rafa, pirinç cezvenin kırmızı kurdelesine gidiyor. Kurdeleyi bir, iki kez düzeltiyor, bir şey bağlar gibi.'],
      ['arda', 'Pirinç beklemeyi sever. Ama insan beklemekten ölür. Bunu bir pirinç ailesinin çocuğu söylüyor. Not al.']],
      next: 'h4c' },

    h4c: { set: 'sokak', bolum: 'Akşamüstü · Evin önü', on: ['anne'], lines: [
      [N, 'Akşamüstü iskeleye gitmeden önce eve uğruyorsun. Anneannen evin önündeki basamakta, dizlerinde gümüş düğmeli yelek, elinde iğne iplik, gözlüğü burnunun ucunda oturuyor.'],
      [N, 'Basamak artık onun yeri olmuş. Üç gündür her akşam burada. Geçen komşular selam veriyor, anneannen selamları adlarıyla alıyor. Elli yıldır pencereden gördüğü yüzler şimdi bir kol mesafesinde.'],
      ['anne', 'Gel kuzum. Bak. Bir düğme eksik. En üstteki. Annemin yeleğinden elli yılda bir düğme bile düşmedi. Bu hafta düştü.'],
      [N, 'Yeleğe bakıyorsun. Gümüş düğmeler sırayla dizili, son düğme senin açık bıraktığın yerde. Ve en üstte bir boşluk var. İplik düzgünce, makasla kesilmiş gibi. Düşmemiş. Biri almış.'],
      [N, 'Pazar gecesi gazinoda Lâl Hanım masana eğilip yeleğin yakışmış, son düğmeyi açık bırakmış demişti. Konuşurken bir saniyeliğine elini omzuna, yakana koymuştu.'],
      ['anne', 'Bugün bir şey öğrendin. Yüzünden belli. Bodrumdan çıkmış gibisin. Tozlu. Sor bana ya da söyle bana. Bu yaşta ikisi de olur.'],
      [N, 'Telefonunda bodrumun fotoğrafları, defterinde bir program, ya da aklında bir negatif. Bir ad: Leman. Anneannen bu adı elli yıldır söylemiyor. Söyleyemiyor mu, istemiyor mu?'],
      [N, 'Anneannen iğneye ilk denemede iplik geçiriyor. Bu hafta elleri titremiyor. Düğmesiz yeri dikmeye, boşluğu kapatmaya başlıyor.']],
      ipucu: 'Bir ad var cebinde. Anneannene söylersen elli yıllık bir kapıyı aralarsın. Söylemezsen onu cumartesiye kadar korursun, belki kendini de.',
      choices: [
        { t: 'Yanına otur, fısılda: “Leman. Fotoğrafları o çekmiş, değil mi anneanne?”', to: 'h5', set: 'anneye_leman', guven: { anne: +1 } },
        { t: 'Yeleği kucağından al, dikişi bitir: “Bir şey yok anneanne. Toz bu.”', to: 'h5', set: 'leman_sakla', guven: { anne: -1, ece: +1 } }] },

    h5: { set: 'sokak', bolum: 'Akşam · İskele', mood: 'gece', on: ['kaan', 'arda', 'ece', 'defne'], lines: [
      [N, 'Leman. Anneannenin iğnesi kumaşta yarı yolda duruyor. Sonra devam ediyor. “Fotoğrafları o çekerdi. Hep. Biz gülerdik, o çekerdi. Bir kere de ben olayım derdi. Biz gülerdik.” İğne duruyor. “Gülmemeliydik.”', 'anneye_leman'],
      [N, 'Anneannen başka bir şey söylemiyor. Yeleği katlayıp kucağına koyuyor ve gözlüğünü uzun uzun siliyor. Elli yıllık bir adı ilk kez duymuş gibi değil, elli yıldır her gece duymuş gibi.', 'anneye_leman'],
      [N, 'Yeleği ve iğneyi kucağından alıp dikişi sen bitiriyorsun. Çarpık, iki yerde iplik düğümleniyor. Anneannen gülüyor: “Annem görse ağlardı.” Bir şey sormuyor, ama gözü telefonunda.', 'leman_sakla'],
      [N, 'Akşam iskelede deniz turuncu, mor, kapkara. Çakıllıkta Arda bir tenekede tahta parçalarıyla küçük bir ateş yakmış.'],
      [N, 'Ateşin etrafında taşlarda insanlar. Defne dizinde battaniye, Ece yanında, aralarında bir termos ıhlamur.'],
      [N, 'Kaan biraz uzakta, iskelenin ucunda ayakta durup denize bakıyor ve ateşe gelmiyor. Ne zaman çağrılacağını mı, ne zaman gitmesi gerektiğini mi bekliyor, bilinmiyor.'],
      [N, 'Ece babasıyla birlikte gelmiş. Babası ateşin biraz uzağında, bir bankta oturmuş telefonla annesiyle konuşuyor. Sesi alçak ve sakin, bir haftadır ilk kez sakin.', 'ece_babaya'],
      [N, 'Ece Arda’nın yanında, ateşin aynı tarafında oturuyor ve aralarında yarım taş kadar boşluk var. Kimse bir şey demiyor. Defne kaşını kaldırıp sana bakıyor, sen omuz silkiyorsun.', 'ece_kafede'],
      [N, 'Ece geç ve yalnız geliyor. Yüzü yorgun ama çenesi dik. Bir şey yapmış ve kimseye anlatmayacak. Ateşin başına oturup ellerini ısıtıyor.', 'ece_yalniz'],
      [N, 'Arda sana dönüyor: “Hoş geldin. Yürüyüş bu kadar. Ateş etrafında dönen bir yürüyüş. Çok yürüdük, bak, bir tur attık.”'],
      [N, 'Ateşin üstünde senin mutfaktaki gibi sıradan alüminyum bir cezve. Arda herkese büyüsüz kahve pişiriyor. Kahve taşacakken duruyor. Kimse tutmuyor, Arda ateşi kısmış. Büyü değil, beceri.'],
      ['arda', 'Kural. Bu gece kimse dilek tutmuyor. Kimse fal bakmıyor. Kimse bir kelime kaybetmiyor. Sadece kahve. Kahve sadece kahve olabilir mi bir gece? Deneyelim.'],
      [N, 'Kahveler karton bardaklarda dağıtılıyor: Defne’ninki sade, Ece’ninki çok şekerli, Arda’nınki orta, seninki orta. Arda göz kırpıyor: “Dengeli iki insan. Bu masada ikimiz.”'],
      [N, 'Defne ateşe bakarken birden “Bu kişi… ben… bugün bir fotoğrafta kendimi gördüm. Elli yıl önce çekilmiş. Benim yüzüm değil. Benim cümlem” diyor. Kimse cevap vermiyor. Ateş çıtırdıyor.'],
      [N, 'Dün kuzenleri barıştırmıştın. Defne bu akşam iskelenin ucundaki Kaan’a bir kere bakıyor, sonra ona bir bardak kahve götürüyor. Beraber denize bakıyorlar.', 'kuzen_baris'],
      [N, 'Ateşin etrafında üç boş taş var: biri Kaan’ın yanında, iskeleye en yakın. Biri Arda’nın yanında, cezveye en yakın. Biri Ece’nin yanında, ateşe en yakın. Hangisine oturacaksın?']],
      ipucu: 'Ateşin etrafında üç taş. Kime yakın oturursan, bu gece onun sesini daha çok duyarsın. Cumartesi hepsine ihtiyacın olacak. Bu gece bir tanesini seçiyorsun.',
      choices: [
        { t: 'İskeleye en yakın taşa, Kaan’ın yanına git', to: 'h5b', set: 'ates_kaan', guven: { kaan: +1 } },
        { t: 'Cezvenin yanındaki taşa, Arda’nın yanına otur', to: 'h5b', set: 'ates_arda', guven: { arda: +1 } },
        { t: 'Ateşin dibine, Ece’nin yanına çök', to: 'h5b', set: 'ates_ece', guven: { ece: +1 } }] },

    h5b: { set: 'sokak', mood: 'gece', on: ['kaan', 'arda', 'ece'], lines: [
      [N, 'İskeleye yürüyorsun. Kaan seni görünce bir adım kenara çekilip korkuluğun yanında yer açıyor ve ikiniz de denize bakıyorsunuz. Ateşin ışığı sırtlarınızda.', 'ates_kaan'],
      [N, 'Kaan bir şey söylemiyor. Karton bardağını korkuluğa koyup elini korkuluğun üstünde, senin elinin yanında tutuyor. Bir parmak mesafe, sonra yarım parmak.', 'ates_kaan'],
      [N, 'Arda’nın yanına oturuyorsun ve Arda sopayı sana veriyor: “Ateşi sen kurcala. Ben çok kurcaladım, ateş benden sıkıldı.” Ateş senin elinde birden yükseliyor ve gülüyorsunuz.', 'ates_arda'],
      ['arda', 'Biliyor musun, ben sana yürüyüş teklif ettim. Sonra planı değiştirdim. Neden biliyor musun? Ben de bilmiyorum. Yani biliyorum. Söylemeyeceğim. Pirinç ailesi söylemez, bekletir.', 'ates_arda'],
      [N, 'Arda’nın gözü ateşin öbür yanında, Ece’de. Sen sopayla bir kor parçasını çevirip kıvılcım saçıyorsun. Arda gözünü kaçırıp sana bakıyor ve yakalandığını biliyor.', 'ates_arda'],
      [N, 'Ece’nin yanına çöküyorsun. Ece ellerini ateşe uzatmış. Seni görünce bir elini çekip koluna giriyor ve bir şey söylemeden ateşe bakıyorsunuz.', 'ates_ece'],
      ['ece', 'Hatırlıyor musun, ilkokulda kamp ateşi yakmıştık okulun bahçesinde. Öğretmen yasaklamıştı. Biz yine yaktık. Mum ile. Bir mum. Kamp ateşi dediğimiz şey bir mumdu. Ve sabaha kadar konuştuk. Mum on dakikada bitti.', 'ates_ece'],
      [N, 'Ece gülüyor ve gülüşü bir akora dönmüyor, kendi sesi. Kısık, titrek, sıcak. Bu sesi bir haftadır duymamıştın. Arda ateşin öbür yanından bu gülüşe bakıyor ve sopayı elinden düşürüyor.', 'ates_ece'],
      [N, 'Arda herkese bir yudum daha koyup bardağını kaldırıyor: “Büyüsüz kahveye.” Karton bardaklar tokuşunca ses çıkmıyor, tık yok. Herkes fark edip gülüyor.'],
      [N, 'Defne ilk kez kendi kendine bir şarkı mırıldanıyor: anneannenin radyosundaki nakarat. Ece kısık sesle ikinci sesi tutuyor. Yüksek yerden bir önceki dizenin sonunda ikisi de gizli bir nefes alıyor. İkisi de çatlamıyor.'],
      [N, 'Kimse alkışlamıyor. Arda sopasıyla tenekeye vuruyor: iki kısa, bir uzun. Ece başını kaldırıyor. Bu parolayı ona kim söyledi? Kimse. Arda tahmin etmiş.'],
      [N, 'Saat dokuzda ateş küçülüyor. Defne battaniyesini katlıyor, Ece’nin babası telefonu kapatıp kızını çağırıyor, Arda tenekeye su döküyor. Ateş cızırdayarak sönüyor ve duman denize doğru kıvrılıyor.'],
      [N, 'Herkes dağılırken Kaan iskelenin ucunda kalıyor ve sana bakıyor. Gitme demiyor, kal demiyor, elinde boş kahve bardağıyla bekliyor.']],
      next: 'h6' },

    h6: { set: 'sokak', bolum: 'İskelenin ucu', mood: 'gece', on: ['kaan'], lines: [
      [N, 'İskelenin ucundasınız. Arkanızda ateşin son dumanı, önünüzde kapkara deniz ve tek lambanın suyun üstüne çizdiği titrek yol. Pazar gecesi de buradaydınız. Bir hafta, bir ömür.'],
      [N, 'Kaan korkuluğa yaslanmış, sen yanındasın ve kimse konuşmuyor. Dalgalar iskelenin direklerine çarpıp geri çekiliyor. Her çarpışta bir şapırtı, saat gibi.'],
      ['kaan', 'Bir şey söyleyeceğim. Bu sefer bitireceğim. Yokuşta yarım bırakmıştım. Kulisin arkasında yarım bırakmıştım. Bu sefer bitireceğim. Sonra sen ne dersen.'],
      [N, 'Kahve sözün vardı. Her şey bitince, büyüsüz. Kaan cebinden yine iki şeker, biri sade, biri orta için, çıkarıp avucuna koyuyor. Şaka, ama bu sefer şaka değil gibi.', 'kahve_sozu'],
      ['kaan', 'Senin adını verdim. Bunu biliyorsun. Neden verdiğimi bilmiyorsun. En değerlisi olduğu için. Bir haftadır her gece yatmadan önce söylüyordum. Yüksek sesle değil. Kendime. Bir kere. İyi geceler, sonra adın.'],
      ['kaan', 'Şimdi söyleyemiyorum. Ve hâlâ her gece aynı şeyi yapıyorum. İyi geceler, sonra boşluk. Boşluk da senin. Biliyor musun? Boşluk bile senin şeklinde.'],
      [N, 'Kaan sana dönüyor. Yüzünün yarısı lambanın ışığında, gözlerini kırpmıyor. Bir şeyi ilk kez söyleyen birinin yüzü bu, kulisin arkasındaki gibi, ama daha yakın.'],
      ['kaan', 'Seni seviyorum, Orta. Galiba ilk gün simitçinin camında. Galiba bahçede, fotoğrafın üstünde ellerimiz. Galiba hiçbirinde, galiba hepsinde. Bilmiyorum. Bu da kelimesi kelimesine.'],
      [N, 'Dalga çarpıyor, lamba suda titriyor. Kaan’ın yüzü bir karış ötede. Nane şekeri ve kahve. Bekliyor. Ama beklemeyi seçen biri gibi değil, beklemekten korkan biri gibi.'],
      [N, 'Merdivende yanağına kondurduğun bir saniyelik öpücüğü hatırlıyorsun. Kaan da hatırlıyor. Gözleri dudaklarına iniyor, sonra yeniden gözlerine çıkıyor.', 'yanak'],
      [N, 'Ve artık bir kelimen var, bir haftadır yoktu: hayır. İstersen diyebilirsin. Bu, istersen evet diyebileceğin anlamına da geliyor. İlk kez ikisi de senin.']],
      ipucu: 'İlk defa hem evet hem hayır senin. Yaklaşırsan bir şey başlar. Erteleme dersen cumartesiye bir söz bırakırsın. Hayır dersen o kelimeyi ilk defa gerçekten kullanırsın.',
      choices: [
        { t: 'Yaklaş. Dudakların bir an, yalnızca bir an, onunkilere değsin.', to: 'h6b', set: 'opucuk', guven: { kaan: +1 }, toast: 'Lamba suyun üstünde bir an durdu sanki.' },
        { t: 'Elini yüzüne koy: “Cumartesiden sonra. Her şey bitince. Söz.”', to: 'h6b', set: 'cumartesiden_sonra', guven: { kaan: +1, anne: +1 } },
        { t: 'Nazikçe: “Hayır, Kaan. Şimdi değil. Belki hiç. Bilmiyorum.”', to: 'h6b', set: 'hayir_dedin', guven: { kaan: -1, arda: +1 } }] },

    h6b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Yaklaşıyorsun ve bir an, yalnızca bir an dudakların onunkilere bir fincanın kenarına değer gibi değiyor. Kahve ve nane. Sonra çekiliyorsun ve Kaan bir süre gözlerini açmıyor.', 'opucuk'],
      ['kaan', 'Bir şey söyle. Hayır, söyleme. Bir şey söylersen biter. Biraz daha. Pirinç olsaydım… Neyse. Pirinç değilim. Bakırın yanında duran bir çocuğum. Yeter bu.', 'opucuk'],
      [N, 'Kaan gözleri kapalı, alnı alnında gülüyor. Dalgalar çarpıyor ve iskele hafifçe sallanıyor gibi. Belki sallanmıyor, belki sen sallanıyorsun.', 'opucuk'],
      [N, 'Elini yüzüne koyuyorsun. Kaan gözlerini kapatıp yanağını avucuna yaslıyor. Bir kedi gibi, bir çocuk gibi, bekleyen biri gibi.', 'cumartesiden_sonra'],
      ['kaan', 'Cumartesiden sonra. Söz. Kelimesi kelimesine. Bu sözü fincan duymadı ama ben duydum. Fincandan daha iyi duyarım. Kimse bunu bilmez.', 'cumartesiden_sonra'],
      [N, 'Hayır diyorsun. Kelime ağzından yumuşacık çıkıyor, bir haftalık yokluktan sonraki ilk gerçek işi bu. Kaan bir an donup kalıyor, sonra başını sallıyor.', 'hayir_dedin'],
      ['kaan', 'Biliyor musun, sana bu kelimeyi geri versin diye adını verdim. İlk kullanışı bana. Adil. Kelimesi kelimesine adil. Kızmadım. Söz. Belki biraz. Söz değil.', 'hayir_dedin'],
      [N, 'Kaan korkuluktan ayrılıp bir adım geri çekiliyor. Bu sefer ellerini cebine sokmuyor, yanında sallanıyorlar. İncinmiş ama dürüst bir gülümsemeyle gülümsüyor.', 'hayir_dedin'],
      [N, 'Giderken arkanıza bakıyorsunuz: tüten ıslak bir teneke, boş taşlar, kumda bir sopa. Haftanın en güzel saatinden bir duman kalmış. Yarın bir şey olacak. İkiniz de biliyorsunuz.'],
      [N, 'Kaan bir ara eğilip düz, beyaz, yuvarlak bir çakıl taşı alıyor ve sana uzatıyor: “Ateşin yanından. Büyüsüz. Cebinde dursun. Cumartesi gerekirse birinin camına atarsın.”'],
      [N, 'Yokuşa doğru yan yana, konuşmadan yürüyorsunuz. Bakkalın kepengi inik, fırının ışığı sönük. Yokuşun sonunda, yeşil kapının önünde bir lamba yanıyor ve bir gölge duruyor.']],
      next: 'h7' },

    h7: { set: 'sokak', bolum: 'Gece · Yeşil kapı', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Yeşil kapının arkasında bahçenin lambası yanık. Nermin Hanım hasır sandalyede değil, çizginin üstünde, bastonsuz ayakta duruyor. Bastonu limon ağacına yaslanmış.'],
      [N, 'Elleri kapının demirinde, gözleri yokuşun başında, anneannenin ışığı yanan penceresinde. Oradan bir radyo çalıyor ve buradan duyuluyor. Nakarat yüksek yere yaklaşıyor.'],
      ['kaan', 'Babaanne? Saat on bir. Üşüyeceksin. İçeri girelim.'],
      ['nermin', 'Saniye dün yarı yola kadar indi. Fırına kadar. Gördüm. Bu yokuşta her şey görünür. Elli yıldır ilk defa. Yarı yol, Kaan. Yarısı o, yarısı ben. Matematik bu.'],
      [N, 'Dün anneannenin koluna girip fırına kadar indirmiştin ve Nermin Hanım bunu biliyor. Gözleri sende. Teşekkür etmiyor, bir şey istiyor.', 'anneyi_indir'],
      [N, 'Dün anneannenin yokuştan yalnız inişini izlemiştin ve Nermin Hanım da izlemiş, sıcak ekmeğin ucunu koparışını bile görmüş. “Yolda yemek yemezdi. Hep ben yerdim. O kızardı.”', 'anneyi_izle'],
      [N, 'Dün anneanneni yokuşun başında geri çevirmiştin ve Nermin Hanım bunu da biliyor, ama yüzü sert değil. “İyi ettin. Biri birini durdurmalı. Kimse beni durdurmadı. Kimse onu durdurmadı. Bak.”', 'anneyi_cikar'],
      [N, 'İlk gece, bu kapıda ona bahçeden çıkaracağım demiştin. Nermin Hanım şimdi o sözü sana bir fincanı uzatır gibi geri uzatıyor.', 'nermine_soz'],
      ['nermin', 'Ben de yarı yola gideceğim. Bu gece. Çizgiden bir adım. Sonra bir adım daha. Fırına kadar değil belki. Bakkala kadar. Bir lamba. Bir lamba bile yeter.'],
      [N, 'Nermin Hanım’ın sesinde heyecan değil, bir karar var. Elli yıl bekledikten sonra beklemeyi bırakmaya karar veren birinin sesi. Kaan bunu duyuyor ve yüzü bembeyaz oluyor.'],
      [N, 'Toprakta elli yılda kendi kendine oluşmuş, kireç gibi beyaz çizgi lambanın altında parlıyor. Bu gece daha beyaz, bir şeyi biliyor gibi.'],
      [N, 'Hiç gitmesin, kelimesi kelimesine. Elli yıldır her taksi kapıda bozuldu, her bilet kayboldu, eşikte bayıldı. Peki fincan bir adımı nasıl ölçer?'],
      [N, 'Bahçenin köşesindeki eski radyo bu gece fişe takılı. Kablosu duvardan sökülüp yeni bir uzatmaya bağlanmış, Kaan’ın işi olmalı. Radyo açık değil ama kırmızı ışığı yanıyor, bekliyor.'],
      [N, 'Kaan babaannesinin kolunu tutuyor ama Nermin Hanım kolunu yavaşça ve kararlılıkla çekiyor. Sonra sana dönüp kapının demirinin arasından elini uzatıyor. Avucu yukarı, bekliyor.']],
      ipucu: 'Nermin Hanım’ın eli demirin arasından uzanıyor. Tutarsan bir adıma ortak olursun. Beklemesini söylersen cumartesiye bir umut bırakırsın. Kaan’ı uyarırsan onu torunuyla baş başa bırakırsın.',
      choices: [
        { t: 'Hayır de: “Cumartesiyi bekleyin. Yalnızca iki gün. Lütfen.”', to: 'h8', set: 'nermine_bekle', guven: { anne: +1, kaan: +1 } },
        { t: 'Elini tut. Demirin arasından. Sıkıca.', to: 'h8', set: 'nermine_el', guven: { kaan: +1, defne: +1 } },
        { t: 'Kaan’a dön: “Bu gece yanından ayrılma. Kapıyı kilitle.”', to: 'h8', set: 'kaani_uyar', guven: { kaan: +1 } }] },

    h8: { set: 'sokak', mood: 'gece', on: ['nermin?nermine_el', 'kaan'], son: true, lines: [
      [N, 'Hayır diyorsun. Nermin Hanım’ın eli havada kalıp iniyor. Gülümsüyor: “Saniye’nin torunu bana hayır diyor. Elli yıldır kimse bana hayır demedi. Herkes bekle dedi.” Başını sallıyor: “Bekleyeyim.”', 'nermine_bekle'],
      [N, 'Kaan babaannesini içeri götürüyor ve kapının önünde bir an dönüp sana bakıyor. Gözlerinde bir teşekkür var. Lamba sönüyor.', 'nermine_bekle'],
      [N, 'Demirin arasından elini tutuyorsun. Nermin Hanım’ın eli kuru, ince, sıcak. Parmakları elini sıkıyor ve çizginin üstünden bir adım atıyor. Bir şey olmuyor. Bir saniye boyunca hiçbir şey olmuyor.', 'nermine_el'],
      [N, 'Sonra Nermin Hanım’ın eli elinin içinde ağırlaşıyor ve dizleri bükülüyor. Kaan bağırıyor. Kapıyı açıyorsun ve Nermin Hanım çizginin bir adım ötesinde, kaldırımın kenarında kollarına düşüyor.', 'nermine_el'],
      [N, 'Kapıyı kilitle diyorsun ve Kaan başını sallayıp babaannesini içeri götürüyor. Kilidin iki kez döndüğünü duyuyorsun. Kaan mesaj atıyor: “Kilitledim. Anahtar cebimde. Uyumayacağım.”', 'kaani_uyar'],
      [N, 'Eve dönüyorsun ve yokuş sessiz. Anneannenin radyosu da, yokuşun sonundaki radyo da susmuş. İki pencere, ikisi de karanlık. Gece yarısı.', '!nermine_el'],
      [N, 'Saat üçte telefonun titriyor. Kaan. Açıyorsun. Önce bir nefes, sonra bir siren, sonra Kaan’ın titrek, nefes nefese sesi.', '!nermine_el'],
      [N, '“Uyuyakalmışım. Bir dakika. Bir dakika uyumuşum. Kalktığımda kapı açıktı. Anahtar cebimde değildi. Babaannem çizgiyi geçmiş. Bir adım. Sonra düşmüş. Kaldırımda buldum.”', '!nermine_el'],
      [N, 'Pijamanın üstüne mont, ayakta terlik, yokuşu koşarak iniyorsun. Bakkal, fırın, Ece’nin sokağı. Yeşil kapı ardına kadar açık, rüzgârda gıcırdıyor.', '!nermine_el'],
      [N, 'Kapının önündeki beyaz çizgi bu gece bir yerinden kopmuş. Tam ortasından küçük, ince bir terlik izi geçiyor. İzin öbür yanında, kaldırımın üstünde düşmüş bir baston duruyor.', '!nermine_el'],
      [N, 'Kaan telefonla ambulans çağırırken sen kaldırımda, Nermin Hanım’ın başını dizine koymuş oturuyorsun. Nefesi var, yavaş ve düzenli. Yüzü sakin, uyur gibi. Elin hâlâ elinin içinde ve bırakmıyor.', 'nermine_el'],
      [N, 'Kaldırım buz gibi. Kaan’ın sesi titriyor, adresi iki kere yanlış söylüyor, üçüncüde düzeltiyor. Yokuşun pencereleri tek tek yanıyor. Kimse çıkmıyor, herkes bakıyor.', 'nermine_el'],
      [N, 'Ambulansın mavi ışığı yokuşun bütün pencerelerine vuruyor, bir mavi, bir karanlık, bir mavi. Pencereler birer birer yanıyor: bakkal, simitçi, karşı apartman ve anneannenin penceresi.'],
      [N, 'Sedyede gözleri kapalı, yüzü sakin, bileğinde iki mavi boncukla Nermin Hanım yatıyor. Elli yıl sonra bir adım. Ve şimdi ilk kez bahçenin dışında, bir sedyenin üstünde, yokuş aşağı gidiyor.'],
      [N, 'Sağlık görevlisi sana yaşını, ilaçlarını, adını, Nermin Hanım’ın adını soruyor. Nermin diyorsun ve görevli yazıyor. Sanki elli yıldır bu kadının adını kimse bir kâğıda yazmamış gibi geliyor sana.'],
      [N, 'Kaan ambulansın kapısında sana bakıyor. Adını söyleyecek ama söyleyemiyor. “Orta” diyor, sesi kırık. “Gel. Lütfen. Gel.”'],
      [N, 'Ambulansın kapısı kapanmadan Nermin Hanım’ın eli sedyeden sarkıyor. Avucunda bir şey parlıyor. Mavi değil, gümüş. Küçük, yuvarlak bir düğme. Anneannenin yeleğindekilerin aynısı.', '!nermine_el'],
      [N, 'Binmeden Nermin Hanım gözlerini açıp fısıldıyor: “Leman. Dün gece geldi. Kapıya. Geç dedi. Saniye yarı yolda seni bekliyor dedi.” Gözleri kapanıyor.', 'nermine_el'],
      [N, 'Hiç gitmesin. Bir kadın elli yıl sonra gidiyor, ama bilinçsiz. Fincan bunu nasıl sayacak, gitmek mi, kalmak mı? Kelimesi kelimesine, bir sedye nereye götürür?'],
      [N, 'Yokuşun başında, anneannenin evinin önündeki basamakta mor bir hırka beliriyor: anneannen, ayakkabılarını giymiş. Ambulansın arkasından bakıyor, sonra basamaktan kaldırıma, oradan yokuşa iniyor.'],
      [N, 'Telefonun bir kez daha titriyor. Bilinmeyen bir numaradan imzasız tek bir satır: “Bir adım. Gördün mü, gümüş bir çizgiyi silebilir. Cumartesi gerisini konuşuruz.”'],
      [N, 'Mesajın altında, gönderen bilgisinin yerinde tek bir harf var: L. Ekranı kilitliyorsun ve ekranın siyahında kendi yüzünü görüyorsun. Yeleksiz, düğmesiz, gece yarısı.'],
      [N, 'Yedi günün beşincisi başlıyor. Ve anneannen, elli yıl sonra, gece yarısı, bir ambulansın arkasından yokuşu iniyor.'],
      [N, 'Ve yokuş, mavi ışıkların ardında, devam edecek.']],
      gelecek: 'Gelecek bölümde: İki Sandalye. Bahçesinden çıkan bir kadın, yokuşu inen bir kadın ve elli yıl sonra aynı odada iki sandalye.' }
  }
};
