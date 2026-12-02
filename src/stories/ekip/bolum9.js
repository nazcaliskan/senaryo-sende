import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Çınaraltı Nöbeti · Bölüm 9: "Rozetsiz"
// Yapı: Liman Kafe'nin arka odası (rozetsiz ekip; bütün deliller masada) -> karakol arşivi (gece; 2004 depo yangını dosyası, Leyla'nın
//   daktilolu raporu; arşiv kartında müdürün adı) -> Leyla'nın Cihangir'deki evi (akşam yemeği; çekmecede ARKA anahtarı ya da rafta
//   Zincirli Han fotoğrafı) -> yokuş, taş kuyu (Ilgaz) -> yokuş, gece yarısı (Kerem gelir).
// Bitiş (`son: true`): Leyla'dan mesaj: "Taşları buldum. Yedisini. Saffet'in bodrumunda. Yarın gece on bir. Nuri Bey'i de getir."
//
// MEKÂNLAR: kafe (Liman Kafe'nin arka odası), resmi_daire (karakolun bodrumundaki arşiv), apartman (Leyla'nın evi), kuzguncuk (yokuş).
// YENİ KARAKTER: yok.
// Kanon: Zeynep dilekçeyi vermedi; müdür onu zorunlu izne çıkardı. Arşiv kartında 2004 dosyasını iki hafta önce müdürün istettiği
//   yazar (Leyla eski golf arkadaşı müdürden istemiş; müdür kırmızı ringa, ama Leyla'nın kullandığı biri). 2004 raporundaki ş harfleri
//   aynı yerden kayık (delil eski_rapor, otomatik).
//
// Önceki bölümlerden okunan bayraklar: mektup_zeynep, mektup_ilgaz, mektup_mudur, siparis_aldi, kirkor_tarif, kirkor_koru,
//   kirkor_nuri, sermet_kurtar, vedat_yakala, vedat_kayit, ayakkabi_bakti, zarf_kokla, melahat_sigorta, leyla_ortak, leyla_zeynep,
//   leyla_supheli, leyla_bekle, zeynep_guven, zeynep_test, selin_bekle, selin_guven, ilgaz_yanik, ilgaz_koru, ilgaz_nobet,
//   leyla_anlatti, tarik_husnu, tarik_karakol, noter_yakaladi, behram_anlasma, kerem_konus.
// Bu bölümün bayrakları:
//   selin_ekip / selin_disarda        Selin ekibe alındı mı
//   tarik_ekip / tarik_uzak           Tarık ekibe alındı mı
//   cemil_yol / zeynep_yol            arşive nasıl girildi
//   mudur_ara / mudur_bekle           arşiv kartındaki müdür
//   oyun_oyna / kirkor_sor            Leyla'nın sofrasında
//   cekmece_ara / foto_bak            Leyla mutfaktayken
//   ilgaz_itiraf / ilgaz_erte         taş kuyunun başında
//   kerem_tanik / kerem_git           gece yarısı Kerem
// Deliller: eski_rapor (otomatik).

export const cast = { leyla: kadro.leyla, selin: kadro.selin, kirkor: kadro.kirkor, mudur: kadro.mudur, kerem: kadro.kerem };

export const bolum9 = { set: 'kafe', start: 'j1', nodes: {

  j1: { set: 'kafe', bolum: 'Bölüm 9 · Rozetsiz', on: ['zeynep', 'cemil', 'ilgaz'], lines: [
    [N, 'Rozetin yok, silahın yok. Bir kafenin arka odasında, bir masanın başında bir dosya açıyorsun ve dosyanın sana ait olmadığını biliyorsun. Polisliğin en dürüst hâli: hiçbir yetki, bir sürü kâğıt.'],
    [N, 'Liman Kafe’nin arka odası aslında bir depo: duvarlarda üst üste kahve çuvalları, köşede kırık sandalyeler, tavanda tek bir ampul; penceresi barınağa bakıyor. Hüsnü’nün karısının yeğeni olan garson kız kapıyı açıp “Ne lazımsa söyleyin” demiş, bir tepsi çayla bir tabak poğaça bırakıp kapıyı kapatmıştı. Kimse ona bir şey açıklamadı; gerek de yoktu. Bu mahallede her şeyin bir akrabası var.'],
    [N, 'Saat on bir. Masanın etrafında altı sandalye var ve biri senin. Zeynep pencerenin önünde, sivil: kot pantolon, gri bir kazak, saçları açık. Sabah müdürün odasına dilekçeyle girmemiş; müdür onu on beş gün zorunlu izne çıkarmış.'],
    ['zeynep', 'Dilekçeyi vermedim. Yırtılmış bir dilekçeyi kimse veremez. Müdür de beni izne çıkardı. On beş gün. Hayatımın ilk izni.', 'zeynep_guven'],
    ['zeynep', 'Dilekçeyi vermedim. Çekmecede kaldı. Bir gün belki veririm. Bugün değil. Müdür de beni izne çıkardı. On beş gün.', 'zeynep_test'],
    [N, 'Cemil Amir masanın başında, bacağı bir kahve çuvalının üstünde, Nuri Amca’nın bastonu dizinde. Önünde ince belli bardağı duruyor; boş.'],
    ['cemil', 'Ben izinli değilim. Ben raporluyum. Bacak. Ilgaz raporumu yazdı, doktor imzaladı. Raporlu bir amir bir kafede oturabilir, değil mi?'],
    [N, 'Ilgaz önlüğü kolunda, kapının yanında; gece nöbetinden çıkmış. Elindeki poşette eczanenin kasasından çıkardığı yeşil, paslı bir lokum kutusu var.', 'mektup_ilgaz'],
    ['ilgaz', 'Babaannemin doğum günü. Kimse bilmez. Ben bile her seferinde iki kere deniyorum.', 'mektup_ilgaz'],
    [N, 'Zeynep’in çantasında zimmet tutanağıyla birlikte yeşil, paslı bir lokum kutusu duruyor. Savcı sabah görmüş, kopyalarını almış ve aslı için “şimdilik komiserde kalsın” demiş.', 'mektup_zeynep'],
    [N, 'Lokum kutusu müdürün elinden Kerem’e geçmişti. Masada kutu yok; yalnızca telefonundaki son fotoğraf var: elli dört zarfın sırtı, tarih tarih.', 'mektup_mudur'],
    [N, 'Masanın ortasına dosyaları birer birer, sesli diziyorsun; anlatıcının işi bu ve şimdi senin işin. Kaldırımdaki cam, tozlu kadife, kayık ş, yedi kâğıt, bir noter mührü, mavi bir defter, yedi adres.'],
    [N, 'Melahat Teyze’nin dolabından bir ekspertiz raporu: L. Aksoy. Oturulamaz.', 'melahat_sigorta'],
    [N, 'Noterin çekmecesinden yırttığın bir zarf köşesi: lavanta.', 'zarf_kokla'],
    [N, 'Yanan büronun merdiveninde bir çift temiz ayakkabının fotoğrafı.', 'ayakkabi_bakti'],
    [N, 'Kirkor Usta’nın dosyası: yedi cetvelli fotoğraf ve arkalarında mor bir damga; Aksoy Ekspertiz. Arşiv.', 'siparis_aldi'],
    [N, 'Kirkor Usta’nın bir anısı: saat üçe çevrilmiş bir fincan kulpu ve lale biçimli bir broş. Asansörde, bir hırkanın yakasında, aynı broş.', 'kirkor_tarif'],
    [N, 'Bir rafın isinde temiz bir dikdörtgen: otuz iki santim, yirmi sekiz santim.'],
    [N, 'Ilgaz’ın imzalı peçetesi: avuç ortası yanığı; sıcak bir şeyi bilerek tutan bir el.', 'ilgaz_yanik'],
    [N, 'Behram’ın mutfak tezgâhındaki mektup: Sermet’in kapısı kapanacaktır. Yeşil nokta.'],
    [N, 'Vedat’ın kayıttaki sözleri, kendi sesiyle: Karaköy’de eski bir apartman, üçüncü kat, isimsiz bir posta kutusu.', 'vedat_kayit'],
    [N, 'Vedat’ın mavi defteri: altı yeşil nokta ve bir boş satır. Behram’ın mektubundaki yeşil nokta, Sermet’in elli dört zarfının altındaki yeşil noktalar; bir imzanın yerine bir renk. Masanın üstündeki her şey bir yere bakıyor, hepsi aynı yere; ama hiçbiri o yerin adını söylemiyor.'],
    ['zeynep', 'Bir avukat bunların hepsine teker teker güler. Bir koku. Bir ayakkabı. Bir alışkanlık. Bir damga ki çalınmış olabilir. Bir daktilo ki tamirde olabilir.'],
    ['zeynep', 'Bize bir şey daha lazım. Bu kadının yirmi yıl önce de aynı daktiloyla yazdığını gösteren bir şey. Bir şey ki onun eli, onun imzası olsun. Yanmamış bir şey.'],
    [N, 'Kapı vuruluyor ve garson kız başını uzatıyor. “Bir gazeteci hanım var” diyor. “Bir de genç bir çocuk. Tarık. İkisi de sizi soruyor.”']],
    ipucu: 'Bir gazeteci bir dosyayı korur ama bir gün yazar. Kapıda bekleyen gazeteciyi içeri alıp almamak, bu odanın sesinin ne kadar yükseğe çıkacağına karar verir.',
    choices: [
      { t: '“Selin’i içeri alın. Bu oda yanarsa bir şahidimiz olsun.”', to: 'j1b', set: 'selin_ekip', guven: { cemil: +1 } },
      { t: '“Selin dışarıda beklesin. Henüz değil.”', to: 'j1b', set: 'selin_disarda', guven: { zeynep: +1 } }] },

  j1b: { set: 'kafe', on: ['zeynep', 'cemil', 'ilgaz', 'selin?selin_ekip', 'tarik'], lines: [
    [N, 'Selin içeri girip çantasını yere bırakıyor ve kayıt cihazını çıkarıyor; sonra masadaki dosyalara bakıp cihazı kapalı hâlde geri koyuyor.', 'selin_ekip'],
    ['selin', 'Üç günümü saymayı bıraktım. Annem dün gece bana bir şey söyledi: “Ilgaz’ın polisi gelecek.” Gelmedin. Ben geldim.', 'selin_ekip'],
    [N, 'Selin masanın ucuna oturup önündeki fotoğraflara tek tek bakıyor; Kirkor’un damgasında durunca yüzü bembeyaz oluyor.', 'selin_ekip'],
    ['selin', 'Duvarımda sigortacıları çizmiştim. Hepsi temiz dedim. Bu kadın benim için bir kahraman gibiydi. Gazeteci olmaya onun haberini okuyunca karar verdim.', 'selin_ekip'],
    [N, 'Garson kız Selin’e kapıda bir şey söylüyor. Selin’in sesi koridordan geliyor; önce kızgın, sonra yumuşak, sonra yalnızca “peki.” Sonra kafenin ön kapısının çanı çalıyor ve telefonuna bir mesaj düşüyor: “Bekliyorum. Ama bu sefer saat saymıyorum. Annem sana güveniyor. Ben de alışıyorum.”', 'selin_disarda'],
    [N, 'Tarık kapıda duruyor: siyah deri ceket, fermuarının çekeceği hâlâ yok, çünkü senin delil poşetinde. Ellerini ceplerine sokmuş, içeri girmeye cesaret edemiyor.'],
    [N, 'Bir haftadır Hüsnü’nün evinde kalıyor ve her akşam Nuri Amca’nın tabağına çorbayı o koyuyor. Bu sabah Nuri Amca ona ilk kez “oğlum” demiş.', 'tarik_husnu'],
    [N, 'Bir haftadır karakolun küçük odasında kalıyor; nöbetçi memur ona tavla öğretmiş. Kaybetmeyi öğrenmiş, kazanmayı henüz değil.', 'tarik_karakol'],
    ['tarik', 'Duydum. Rozetini almışlar. Benim yüzümden başladı bu. Vitrini ben kırdım.'],
    ['tarik', 'Sermet Abi’nin her işine koşardım. Kâğıt götürür, kâğıt getirirdim. Bir yeri biliyorum. Kimse bilmez. Karaköy’de bir posta kutusu. Bir kere Vedat Abi’nin yerine ben gittim.'],
    ['tarik', 'Bir kadın vardı merdivende. Topuzlu. Bana “Teşekkürler oğlum” dedi. Kokusunu hatırlıyorum. Annemin dolabı gibiydi.'],
    [N, 'Tarık bunu söylerken yere bakıyor, sonra başını kaldırıp sana bakıyor; ilk kez korkmuş değil, bir şey yapmak isteyen bir yüz.'],
    ['tarik', 'Bir şey yapmak istiyorum. Bir kere doğru bir şey. Beni de alın.'],
    [N, 'Cemil Amir önce Tarık’a, sonra sana bakıyor; bıyığı kıpırdamıyor. Kararı, mahalledeki ilk sabah Gani’nin önünde bıraktığı gibi sana bırakmış.']],
    ipucu: 'Tarık bir tanık, bir sanık, bir çocuk. Onu yanına alırsan bir kapıyı açar. Uzak tutarsan bir hayatı korursun.',
    choices: [
      { t: '“Otur Tarık. Bu gece ekiptesin. Ama söylediğimiz yerde durursun.”', to: 'j2', set: 'tarik_ekip', guven: { cemil: +1 } },
      { t: '“Hüsnü’nün evine dön. Bu iş bitince sana ihtiyacımız olacak. Şimdi değil.”', to: 'j2', set: 'tarik_uzak', guven: { zeynep: +1 } }] },

  j2: { set: 'kafe', on: ['zeynep', 'cemil', 'tarik?tarik_ekip'], lines: [
    [N, 'Tarık bir sandalye çekiyor ve oturmadan önce Cemil Amir’in bardağına çay dolduruyor. Cemil Amir bardağa bakıyor: doldu. İçmiyor; ama cebine de koymuyor. Teori yeniden test ediliyor.', 'tarik_ekip'],
    [N, 'Tarık başını sallıyor. Kapıdan çıkmadan önce dönüp ceketinin iç cebinden bir şey çıkarıyor ve masaya koyuyor: kırmızı etiketli bir anahtar. Etikette Saffet’in yazısı: BODRUM.', 'tarik_uzak'],
    ['tarik', 'Dayımın. Dükkân mühürlü ama bodrumun öbür kapısı han avlusuna açılır. Bilen yok. Bir gün lazım olur.', 'tarik_uzak'],
    ['zeynep', 'Bir şey lazım dedim. Yirmi yıl önce aynı daktiloyla yazılmış, onun imzasını taşıyan, yanmamış bir şey.'],
    ['cemil', 'Selin’in duvarı. Leyla’nın bürosundaki çerçeve. Eksper, kundaklanan depodaki sahte faturayı ortaya çıkardı. Yıl kaçtı?'],
    ['selin', 'İki bin dört. Ezbere biliyorum. Bir tekstil deposu, Fenerkapı’da. Sahibi sigortayı dolandırmak için yakmış. Leyla Hanım raporunda faturaları çürütmüş.', 'selin_ekip'],
    ['zeynep', 'İki bin dört. Bir depo yangını. Kundaklama. Ceza davası. Bir ceza davasının dosyası...'],
    ['cemil', 'Karakolun arşivinde. Bizim karakolun. O yıl Fenerkapı bize bağlıydı. Ben o dosyayı hatırlıyorum. Necati yürütmüştü.'],
    [N, 'Zeynep’in yüzünden bir şey geçiyor: babasının adı, babasının dosyası. Kalemin kapağını dişliyor.'],
    ['zeynep', 'O dosyada eksper raporunun aslı olur. Daktiloyla. Kırk sayfa. İmzalı.'],
    ['cemil', 'Arşivin anahtarı nöbetçi amirde. Bu gece nöbetçi amir benim. Daha doğrusu, raporluyum ama anahtarı kimse benden geri almadı.'],
    ['zeynep', 'Ya da arşiv memuru Halit Bey’i ararım. Babamın eski arkadaşı. Sabah yedide gelir, bir tutanakla dosyayı verir. Usulüne uygun.'],
    ['cemil', 'Sabah yedi. Müdür sekizde gelir. Bir saat. Müdürün bir saatte ne yaptığını biliyorsun komiserim.'],
    ['zeynep', 'Biliyorum amirim. Ama gece arşive giren raporlu bir amirle rozetsiz bir çaylağın bulduğu bir dosyayı da hiçbir hâkim okumaz.'],
    [N, 'Selin kalemini bırakıyor. “Ben bir haberin kaynağını korumak için hapse girmeye hazırım” diyor. “Ama bir dosyanın hâkim önünde çöpe gitmesine hazır değilim.” Kimseyi tutmuyor; ikisini de.', 'selin_ekip'],
    [N, 'Tarık pencerenin önünde, sırtı size dönük. “Gece giderseniz ben nöbet tutarım” diyor. “Avluda. Kimse gelmez.” Kimse ona cevap vermiyor, ama Cemil Amir başını sallıyor.', 'tarik_ekip'],
    [N, 'İkisi yine sana bakıyor; ilk gecenin tutanağı gibi. İkisi de haklı ve ikisi de bunu biliyor. Bu ekipte en zor iş, iki haklı arasında hakem olmak.']],
    ipucu: 'Gece hızdır ama izsizdir. Sabah usuldür ama bir saat geç kalır. Bu dosyayı mahkemede kim okuyacak, onu düşün.',
    choices: [
      { t: '“Bu gece amirim. Siz anahtarı getirin, ben merdiveni.”', to: 'j2b', set: 'cemil_yol', guven: { cemil: +1 } },
      { t: '“Sabah yedide komiserim. Halit Bey’i arayın.”', to: 'j2b', set: 'zeynep_yol', guven: { zeynep: +1 } }] },

  j2b: { set: 'resmi_daire', bolum: 'Karakolun Arşivi', mood: 'gece', on: ['cemil?cemil_yol', 'zeynep?zeynep_yol'], delil: 'eski_rapor', lines: [
    [N, 'Gece ikide karakolun arka avlusu. Cemil Amir bastonuyla önde, sen arkasında. Nöbetçi memur başını kaldırıp Cemil Amir’i görüyor ve yeniden gazetesine eğiliyor. Bodrum kapısı demir ve pas kokulu; Cemil Amir anahtarı çeviriyor, kilit iki kez takılıp üçüncüde açılıyor. Merdivenin dibinde bir floresan titriyor, sonra yanıyor.', 'cemil_yol'],
    [N, 'Sabah yedi. Yetmişine yakın, beyaz sakallı, gözlükleri alnında arşiv memuru Halit Bey, Zeynep’i görünce gözleri doluyor. “Necati’nin kızı” diyor. “Necati’nin dosyası.” Tarih, saat ve isteyen kişiyle bir tutanak dolduruyor, Zeynep imzalıyor; sonra Halit Bey bodrum kapısını açıp ışığı yakıyor ve öne geçiyor.', 'zeynep_yol'],
    [N, 'Arşiv karakolun altında uzun, alçak, kemerli bir oda. Raflar tavana kadar uzanıyor, dosyaların sırtlarında yıllar yazıyor: doksan iki, doksan sekiz, iki bin üç, iki bin dört. Kâğıt, toz ve fare zehri kokuyor. Bir köşede üstüne naylon örtülmüş eski bir daktilo var; karakolun kendi daktilosu, yıllardır kullanılmıyor.'],
    [N, 'İlk sabahın arka odasını hatırlıyorsun: Tarık’ın sandalyede titreyen bacağı, duvardaki dosyaların sırtları. Hepsi bir zamanlar biri için bir sabahtı; hepsi bir rapordu. Raflar arasında yürürken bir dosyanın sırtında kendi doğum yılını görüyorsun: bir hırsızlık, bir kayıp, bir yangın. Sen doğarken bu karakolda biri bir tutanak yazıyormuş.'],
    [N, 'Bir köşede peyniri kurumuş, boş bir fare kapanı var; kimse yıllardır bakmamış. Fareler de bu arşivden umudu kesmiş.'],
    [N, 'İki bin dört, raf yedi, göz üç: kalın, gri, kenarları kıvrılmış bir klasör. Sırtında el yazısıyla: Fenerkapı. Tekstil deposu. Kundaklama. Komiser N. Kaya. Klasörü indiriyorsun; ağır. Tozunu üflüyorsun ve toz floresanın ışığında bir bulut gibi dağılıyor.'],
    [N, 'Klasörün ilk sayfasında Komiser Necati Kaya’nın el yazısıyla bir not var: “Sigortalının ifadesi ile eksper raporu çelişiyor. Eksper haklı. Genç ama dikkatli. Aferin.”'],
    [N, 'Babasının el yazısı. Zeynep burada olsaydı bu sayfada dururdu; belki durmaz, kalemin kapağını dişleyip sayfayı çevirirdi.', 'cemil_yol'],
    [N, 'Zeynep bu sayfada duruyor ve babasının el yazısına parmağını değdirmeden bakıyor. Sonra sayfayı çeviriyor; Halit Bey başka bir rafa bakıyormuş gibi yapıyor.', 'zeynep_yol'],
    [N, 'İçinde ifadeler, fotoğraflar, faturalar var: kömürleşmiş bir deponun siyah beyaz fotoğrafları, kelepçeli bir adamın fotoğrafı. Ve en arkada, plastik bir dosyanın içinde kırk sayfalık bir rapor: Hasar Tespit ve Ekspertiz Raporu. Daktilo; kâğıt sararmış, harfler hâlâ net.'],
    [N, 'İlk sayfayı ışığa tutuyorsun: işbu rapor, yangının başlangıç noktası, sigortalının beyanı. İşbu, başlangıç, beyanı; hiçbirinde ş yok. Sayfayı çeviriyorsun: taşınmaz, şüpheli, şahit. Ş; satırdan bir saç teli yukarıda. Tökezleyen aynı tuş, yirmi yıl önce.'],
    [N, 'Bir sayfa daha, bir daha. Kırk sayfanın her ş’si aynı yerde, aynı yükseklikte, aynı tökezlemeyle duruyor: Şükran Hanım’ın yedi kâğıdı, noterin taslağı, Behram’ın mektubu, Sermet’in elli dört zarfı.'],
    [N, 'Son sayfa ve imza: mavi mürekkep, genç, gösterişli, kendinden emin bir el. Eksper Leyla Aksoy. İmzanın altında daktiloyla bir not var: “Bu rapor babam Fahri Aksoy’dan kalan daktiloda yazılmıştır; mürekkep ve harf bozuklukları buna bağlıdır.” Genç bir eksperin gururlu, saf ve yirmi yıl sonra çok pahalıya patlayacak bir dipnotu.'],
    [N, 'Yirmi yıl önce bu kadın bir yalanı bir daktilonun harfleriyle çürüttü; yirmi yıl sonra aynı harflerle yedi ev yazdı.'],
    [N, 'Klasörün kapağının içinde bir arşiv kartı var: dosyayı kimler, ne zaman istemiş. Satırların çoğu on beş, yirmi yıl öncesinden; son satır iki hafta önce. İsteyen: Emniyet Müdürü Hikmet Sezer. Gerekçe: Eski dosya incelemesi. Teslim: Aynı gün. Müdür bu dosyayı iki hafta önce, soygundan bir hafta önce istemiş ve geri vermiş. Neden?']],
    next: 'j3' },

  j3: { set: 'resmi_daire', mood: 'gece', on: ['cemil?cemil_yol', 'zeynep?zeynep_yol'], lines: [
    [N, 'Cemil Amir arşiv kartına bakıyor ve bıyığı kıpırdıyor. Kartı parmağıyla çeviriyor; arkasında başka bir şey yazmıyor.', 'cemil_yol'],
    ['cemil', 'Hikmet bu dosyayı ne yapacak? Hikmet ömründe eski dosya okumadı. Yeni dosya da okumaz. Biri istedi ondan. Biri ki Hikmet ona hayır diyemez.', 'cemil_yol'],
    [N, 'Zeynep önce arşiv kartına, sonra Halit Bey’e bakıyor. Halit Bey omuz silkiyor: “Müdür istedi, ben verdim. Bir saat sonra getirdi. Bir hanım bekliyordu arabada.”', 'zeynep_yol'],
    ['zeynep', 'Bir hanım. Arabada. Halit Bey, yüzünü gördünüz mü?', 'zeynep_yol'],
    [N, 'Halit Bey başını iki yana sallıyor. “Topuz” diyor yalnızca. “Bir de cam açılınca bir koku. Ne bileyim, çamaşır kokusu.”', 'zeynep_yol'],
    [N, 'Kartın kenarında küçük, mor bir leke var. Mürekkep değil; bir parmak izi. Biri kartı tutmuş ve parmağında mor bir şey varmış: ıstampa mürekkebi, belki; belki ruj.'],
    [N, 'Selin’in duvarındaki golf fotoğrafı: müdür, Behram ve arka planda, bulanık, golf arabasının direksiyonunda topuzlu bir kadın. Müdür bir halka mı, yoksa bir halkanın elinde oynatılan bir şey mi? Lokantada “payımı unutmayın” diyen adam; odasının pervazında mor kapaklı bir sprey.'],
    [N, 'Müdürün telefon numarası telefonunda kayıtlı. Gece ve rozetsizsin; tek bir aramayla ya bir kapıyı açarsın ya da bütün kapıları kapatırsın.']],
    ipucu: 'Korkan bir müdür ya konuşur ya da önce o arar. Hangisini yapacağını kimse bilmiyor; bekleyen ise sabaha kadar emin kalır.',
    choices: [
      { t: 'Müdürü şimdi ara: “Bu dosyayı iki hafta önce kim için istediniz?”', to: 'j3b', set: 'mudur_ara', guven: { cemil: +1 } },
      { t: 'Kartın fotoğrafını çek, müdürü sonraya bırak', to: 'j3b', set: 'mudur_bekle', guven: { zeynep: +1 } }] },

  j3b: { set: 'resmi_daire', mood: 'gece', on: ['mudur?mudur_ara'], lines: [
    [N, 'Telefon dört kez çalıyor, beşincide açılıyor; uyku dolu, kızgın bir ses: “Kim bu saatte?” Söylüyorsun: dosyayı, yılı, arşiv kartını. Hattın öbür ucunda uzun bir sessizlik; bir yatak gıcırdıyor, bir kapı kapanıyor. Müdür başka bir odaya geçiyor.', 'mudur_ara'],
    ['mudur', 'Bir arkadaş istedi. Eski bir arkadaş. Kitap yazıyormuş. Eski yangınlar hakkında. Ben de verdim. Ne var bunda?', 'mudur_ara'],
    ['mudur', 'Kim mi? Söylemem. Bir hanımefendinin adını gece ikide bir çaylağa söylemem.', 'mudur_ara'],
    [N, 'Hanımefendi. Müdür bu kelimeyi farkında olmadan söylüyor; ya da farkında olarak. Hattın öbür ucunda derin, titrek bir nefes var.', 'mudur_ara'],
    ['mudur', 'Bak çaylak. Ben otuz yıllık polisim. Golf oynarım, yemek yerim, torunumun okulu pahalı. Ama ben ev yakmam. Kimseye ev yaktırmam.', 'mudur_ara'],
    ['mudur', 'O hanım bana yıllardır yardım etti. Kariyerimde. Bir şey isterse yaparım. Bir dosya istedi, verdim. Senin şüphelendiğin şey... Yarın konuşuruz.', 'mudur_ara'],
    [N, 'Müdür kapatıyor. Telefonun ekranında süre: dört dakika on iki saniye. Bir müdürün korkusunun uzunluğu.', 'mudur_ara'],
    [N, 'Arşiv kartının, raporun her ş’sinin, imzanın ve notun fotoğrafını çekiyorsun. Telefonun hafızası doluyor ve eski bir fotoğrafı silmen gerekiyor; Ilgaz’ın vapurdaki martı fotoğrafına geliyorsun. Onu silmiyorsun; başka birini siliyorsun. Müdür bekleyebilir; müdür yarın da müdür. Ama bu dosyayı bu gece kimin istediğini bilen biri varsa, o da yarın sabah bekliyor olacak.', 'mudur_bekle'],
    [N, 'Klasörü kapatıyorsun; rapor plastik dosyasında. Zeynep zimmet tutanağına imza atıyor; Halit Bey tutanağın kopyasını katlayıp kendi cebine koyuyor. “Necati için” diyor.', 'zeynep_yol'],
    [N, 'Klasörü kapatıyorsun. Cemil Amir raporu ceketinin içine, göğsüne koyuyor. “Sabah Halit’e söylerim” diyor. “Ödünç aldım, derim. Halit beni otuz yıldır affeder.”', 'cemil_yol'],
    [N, 'Merdivenin başında floresan bir kez daha titriyor. Yukarıda, karakolun koridorunda numaratör boş boş vızıldıyor: sıfır sıfır sıfır. Bu karakolda hiçbir şey değişmiyor; yalnızca insanlar.'],
    [N, 'Arşivden çıkarken eski karakol daktilosunun naylon örtüsüne takılıyorsun ve örtü kayıyor; altında gri, ağır, tuşları kararmış bir makine var. Ş tuşuna basıyorsun. Kâğıt yok; çekiç havaya kalkıyor, boşluğa vuruyor ve düşüyor. Düz. Bu makine tökezlemiyor; bütün daktilolar tökezlemiyor, yalnızca biri.'],
    [N, 'Telefonun titriyor; Leyla Aksoy’dan bir mesaj.'],
    [N, '“Ortağım. Bu akşam bana yemeğe gel. Cihangir’deki ev. Sekizde. Konuşacak çok şey var. Bir de sana bir iş teklifim var; rozetin yok artık, biliyorum.”', 'leyla_ortak'],
    [N, '“Çaylak. Bu akşam bana yemeğe gel. Cihangir’deki ev. Sekizde. Komiserine söyleme, ona da ayrıca söyleyeceklerim var. Bir de sana bir iş teklifim var.”', 'leyla_zeynep']], next: 'j3c' },

  j3c: { set: 'kafe', bolum: 'Liman Kafe · 17.00', on: ['zeynep', 'cemil', 'ilgaz', 'selin?selin_ekip', 'tarik?tarik_ekip'], lines: [
    [N, 'Liman Kafe’nin arka odası, akşamüstü; pencereden barınak turuncu görünüyor. Masadaki dosyalar yerinde, ama aralarına simit, peynir ve bir kâse zeytin karışmış; Hüsnü gelmiş, gitmiş. Yirmi yıllık raporun fotokopisi masanın ortasında ve Zeynep bir ş harfinin yanına yeşil kalemle yukarıyı gösteren küçük bir ok çizmiş.'],
    ['zeynep', 'Sekizde Cihangir. Ben karşıdaki kahvede olacağım. Cemil Amir sokağın başında. Telefonun açık hatta kalacak, cebinde. Her şeyi duyacağız.'],
    ['zeynep', 'Hiçbir şey sorma. Hiçbir şey alma. Hiçbir şeye dokunma. Gözlerin dışında hiçbir şeyini o eve bırakma.'],
    ['cemil', 'Bir yalancının evinde neye bakılır, biliyor musun çaylak? Yalana değil. Yalan her yerde. Boşluğa bakılır. Bir şeyin olması gereken ama olmadığı yere.'],
    ['cemil', 'Saffet’in kadifesi. Leyla’nın rafı. Bir evde de bir boşluk vardır. Bul onu.'],
    [N, 'Ilgaz masanın ucunda bir kâğıt kayık katlıyor; bitirince ortaya, raporun fotokopisinin üstüne koyuyor, sonra yeniden alıp açıyor ve baştan katlıyor.'],
    ['ilgaz', 'Ben gitmeyeceğim. Biliyorum. Bir eczacı bir eksperin sofrasında ne yapar? Ama bir şey vereceğim sana.'],
    [N, 'Ilgaz cebinden nane şekerine benzeyen iki tabletin olduğu küçük, beyaz bir kutu çıkarıyor.'],
    ['ilgaz', 'Mide için. Gerçekten mide için. Eğer o evde bir şey içersen, sonra bunlardan birini al. Lavanta kokusu ağızda kalır, midede kalır. Bunu da not ettim.'],
    [N, 'Ilgaz bunu söylerken gülmüyor. Kutuyu avucuna bırakıp elini kapatıyor ve üstüne bir saniye fazla kendi elini koyuyor.'],
    [N, 'Müdür sabah dokuzda Zeynep’i aramış ve sesi titriyormuş. Leyla Hanım onu sabah yedide arayıp seni sormuş: “Çaylak dün gece neredeydi?”', 'mudur_ara'],
    ['zeynep', 'Müdür korkuyor. Ömründe ilk kez korkuyor. Bana “Kızım, ben o kadına bir dosya verdim, başka bir şey vermedim” dedi. Kızım dedi. On iki yıldır komiserim diyordu.', 'mudur_ara'],
    [N, 'Müdürü aramadın; kartın fotoğrafı telefonunda. Zeynep sabah müdürün odasının önünden geçmiş; müdür kapısını kapatmış, perdesini çekmiş ve sprey şişesini çöpe atmış. Lavantasız bir müdür; bu da bir ifade.', 'mudur_bekle'],
    ['selin', 'Duvarıma bir kâğıt daha astım. Ortasına. Bir ş harfi. Kocaman. Annem gördü, “Bu ne kızım, alfabe mi öğreniyorsun?” dedi.', 'selin_ekip'],
    [N, 'Tarık pencerenin önünde, barınağa bakıyor. Bir yerde Vedat’ın mühürlü teknesi bağlı; Tarık ona bakıp hiçbir şey söylemiyor.', 'tarik_ekip'],
    ['tarik', 'O kadın bana bir kere “teşekkürler oğlum” dedi. Annem bana hiç teşekkür etmedi. Ben o gün o kadını sevdim. Bunu bilmeniz lazım.', 'tarik_ekip'],
    [N, 'Saat yedi buçuk ve kalkıyorsun. Ceketinin cebinde Ilgaz’ın kutusu, fener, kâğıt kayık ve telefon var; rozet yok. Cemil Amir bastonunu yere iki kez vuruyor; karar vermiş bir adamın sesi.'],
    ['cemil', 'Ben otuz bir yıldır bu işi yapıyorum çaylak. Bir kere bir katilin evinde yemek yedim. Pilav vardı. Hâlâ pilav yiyemiyorum. Sen enginar ye.']], next: 'j4' },

  j4: { set: 'apartman', bolum: 'Cihangir · Leyla’nın Evi · 20.00', on: ['leyla'], lines: [
    [N, 'Cihangir: dik bir sokak, eski bir apartman, dördüncü kat ve asansör yok. Merdivenin her sahanlığında bir saksı, her saksıda bir lavanta. Bu evin sahibinin bir koku sorunu yok; bir koku politikası var.'],
    [N, 'Zeynep apartmanın karşısındaki bir kahvede, sırtı cama dönük oturuyor; Cemil Amir arabada, sokağın başında. Telefon cebinde, açık hatta; Ilgaz’ın feneri öbür cebinde.'],
    [N, 'Dördüncü katın sahanlığında, kapının önündeki paspasın üstünde bir çift ayakkabı duruyor: siyah, kısa topuklu, deri, boyalı; bağcıkları bağlı, iki fiyonk eşit. Kapının dışında bir nöbetçi gibi bekliyor.'],
    [N, 'Kapı zil çalınmadan açılıyor ve Leyla beliriyor: lacivert bir elbise, yakasında lale broş, sargılı eli bir fularla askıya alınmış, topuz yerinde.'],
    ['leyla', 'Geldin. Gel. Ayakkabılarını çıkarma, burası bir müze değil.'],
    [N, 'Ev bir müze: yüksek tavanlar, kalın perdeler, ceviz mobilyalar; duvarlarda yalılar, vapurlar, çarşılarla eski İstanbul fotoğrafları. Parkeler gıcırdamıyor, halılar her adımı yutuyor. Ve her yerde lavanta: vazolarda kurutulmuş demetler, raflarda küçük keseler, banyo kapısının aralığından gelen buhar bile.'],
    [N, 'Bir duvar boydan boya kitaplık: sigorta hukuku, yangın bilimi, İstanbul’un eski haritaları. Bir rafta yalnızca toz tutmamış bir kristal vazoda kurutulmuş bir lavanta demeti var. Pencerenin önünde kapağı kapalı bir piyano; üstündeki örtünün üzerinde bir çerçeve, topuzlu, gülümsemeyen yaşlı bir kadın.'],
    [N, 'Salonun köşesinde ceviz, ağır, üstü boş bir çalışma masası duruyor; yalnızca bir lamba ve bir kalemlik. Masanın tam ortasında, ahşabın üstünde, güneşin yıllarca vurmadığı hafif soluk bir dikdörtgen var. Otuz iki santime yirmi sekiz; gözünle ölçüyorsun. Yanılıyor olabilirsin. Yanılmıyorsun.'],
    [N, 'Yemek masası kurulu: iki tabak, iki kadeh, bir sürahi su ve ortada bir tencere zeytinyağlı enginar ile pilav. Leyla tek eliyle servis yapıyor ve bir damla bile dökmüyor.'],
    ['leyla', 'Annemin tarifi. Annem bu evde doğdu, bu evde öldü. Ben de burada doğdum. Burada öleceğim herhâlde. Bu şehirde bir evin sahibi olmak bir lüks. Bunu benden iyi kimse bilmez.'],
    [N, 'Leyla oturup su kadehini sana doğru itiyor. Sonra yemekten önce içtiği kahvenin fincanını tabağına yerleştirip parmağıyla düzeltiyor; kulp saat üçte.'],
    ['leyla', 'Sermet’i buldun. Vedat’ı yakaladınız. Behram korkuyor. Müdür korkuyor. Bütün şehir senden korkuyor çaylak. Ve sen rozetsizsin. Ne güzel bir tuhaflık.'],
    [N, 'Leyla konuşurken sargılı elini masanın üstünde tutuyor. Fuların içinden temiz, pembe parmak uçları görünüyor; bir haftalık bir yanığın hiç dokunmadığı parmaklar.'],
    ['leyla', 'Sana bir iş teklif edeceğim. Sigorta şirketinde bir pozisyon. Hasar soruşturmacısı. Benim yanımda. Maaşın bir polisin üç katı. Rozet yok, ama rozet ne işe yarıyor ki?'],
    [N, 'Leyla gülümsüyor; sıcak, sabırlı, anaç. Kafedeki ilk gülümseme.'],
    ['leyla', 'Bir de... Behram’ı bitirelim. Birlikte. Bende onun hakkında her şey var. Dosyalarım yandı ama hafızam yanmadı. Hastanede verdiğim listeyi hatırlıyorsun.', 'behram_hedef'],
    ['leyla', 'Bir de... Daktilomu sormuştun hastanede. Ustadan geri aldım bugün. Ş tuşunu düzeltmiş. Artık tökezlemiyor. Ne tuhaf, değil mi? Yirmi yıl tökezledi.', 'leyla_soru'],
    [N, 'Leyla bunu söylerken sana bakıyor ve sen de ona bakıyorsun. İkiniz de neye baktığınızı biliyorsunuz.', 'leyla_soru']],
    ipucu: 'Leyla bir oyun oynuyor ve seni de oyuna çağırıyor. Oynarsan bir kapı aralık kalır. Taşçının adını söylersen bir maske bir saniye düşer; ama oyun biter.',
    choices: [
      { t: 'Su kadehini kaldır: “Teklifinizi düşüneceğim Leyla Hanım. Enginar çok güzel.”', to: 'j4b', set: 'oyun_oyna', guven: { cemil: +1 } },
      { t: 'Çatalını bırak: “Kirkor Usta size selam söyledi.”', to: 'j4b', set: 'kirkor_sor', guven: { zeynep: +1 } }] },

  j4b: { set: 'apartman', on: ['leyla'], lines: [
    [N, 'Leyla kadehini kaldırıp seninkine dokunduruyor: çın. Lokantadaki kaşıkların sesi gibi; ama soğuk.', 'oyun_oyna'],
    ['leyla', 'Düşün. Düşünmek iyidir. Ben de yirmi iki yıl düşündüm. Sonra karar verdim.', 'oyun_oyna'],
    [N, 'Ne kararı, diye sormuyorsun; Leyla da söylemiyor. Enginarın yaprağını çatalıyla ayırıyor, ama ağzına götürmüyor.', 'oyun_oyna'],
    [N, 'Leyla’nın çatalı tabağın üstünde bir, belki iki saniye duruyor. Yüzünde hiçbir şey değişmiyor; yalnızca broşun lalesi nefesiyle birlikte bir kez yükselip iniyor.', 'kirkor_sor'],
    ['leyla', 'Kirkor mu? Kirkor Usta öldü çaylak. On yıl önce. Cenazesine kimse gitmedi. Ben gittim. Tek kişiydim.', 'kirkor_sor'],
    ['leyla', 'Ölülerden selam getiriyorsun. Bu da bir yetenek. Bir eksperde olsa mükemmel olurdu.', 'kirkor_sor'],
    [N, 'Tabut boştu, diyor Kirkor’un sesi kulağında. Leyla cenazeye gittiğini söylüyor; boş bir tabutun başında tek kişi. Belki doğru; belki o gün orada, boş bir tabutun başında bir şeyi anlayan tek kişi oydu.', 'kirkor_sor'],
    [N, 'Mutfaktan bir çaydanlığın düdüğü geliyor ve Leyla kalkıyor.'],
    ['leyla', 'Çay koyayım. Kahveyi sonra içeriz. Sen otur. Misafirsin.'],
    [N, 'Leyla mutfağa yürüyor. Kapıyı kapatmıyor, ama mutfak koridorun sonunda, bir köşenin arkasında; su sesi, bardak sesi geliyor. Bir dakikan var; belki daha az.'],
    [N, 'Kalkıp salonun içinde birkaç adım atıyorsun ve halı sesini yutuyor. Pencereden Cihangir’in damları, ötede Boğaz’ın karanlığı ve bir vapurun ışıkları görünüyor.'],
    [N, 'Çalışma masasının çekmecesi bir parmak aralık; içinde metal bir şey parlıyor.'],
    [N, 'Masanın yanındaki rafta çerçeveler duruyor. Biri ötekilerden eski, siyah beyaz: bir çay ocağının önünde, bir dut ağacının altında bir adam ve küçük bir kız.']],
    ipucu: 'Çekmece bir anahtarı saklıyor olabilir, çerçeve bir geçmişi. Mutfaktaki su sesi kesildiğinde, eline aldığın şeyi yerine koymuş olman gerekecek.',
    choices: [
      { t: 'Çekmeceyi bir parmak daha aç', to: 'j5', set: 'cekmece_ara', guven: { cemil: +1 } },
      { t: 'Eski çerçeveye eğil', to: 'j5', set: 'foto_bak', guven: { zeynep: +1 } }] },

  j5: { set: 'apartman', on: ['leyla'], lines: [
    [N, 'Çekmece sessizce açılıyor: kalemler, ataşlar, bir lup ve bir anahtar. Küçük, pirinç, eski; anahtarlığında kırmızı plastik bir etiket var ve etikette tükenmez kalemle, Saffet’in el yazısıyla tek kelime: ARKA.', 'cekmece_ara'],
    [N, 'İlk gece kedinin avucuna bıraktığı anahtarın ikizi. Saffet bütün anahtarlarına kendi el yazısıyla kırmızı etiket takar; bu ikizi kimse bilmiyordu. Saffet’in dükkânının, bodruma inen arka kapının anahtarı; bir eksperin çekmecesinde.', 'cekmece_ara'],
    [N, 'Fotoğrafını çekip anahtarı aynı açıyla, etiketin aynı tarafı yukarıda olacak şekilde yerine koyuyorsun ve çekmeceyi bir parmak aralık bırakıyorsun.', 'cekmece_ara'],
    [N, 'Çerçeveyi eline almıyorsun, eğiliyorsun: kepengi açık bir çay ocağı, bir dut ağacı ve ağacın altından aşağı inen taş bir merdiven. Zincirli Han; Kirkor’un avlusu, on yıl önce kapanmış çay ocağının açık hâli.', 'foto_bak'],
    [N, 'Adam takım elbiseli, bıyıklı, elinde bir çay bardağı; küçük kız dizinin dibinde, topuzlu, ciddi, elinde bir taş. Fotoğrafın altına mürekkeple yazılmış: Babamla, Zincirli, 1979.', 'foto_bak'],
    [N, 'Bir uzun, iki kısa; Nuri’nin işareti. Bunu ancak eski çarşı bilir, demişti Kirkor; ya da eski çarşıdan birinin kızı. Fotoğrafın arkasındaki duvarda boş, küçük bir çivi var; burada başka bir çerçeve asılıymış ve kaldırılmış, duvarda solgun, kare bir iz kalmış.', 'foto_bak'],
    [N, 'Su sesi kesiliyor ve bir bardak tepsiye konuyor. Ayak sesleri halıya gömülüyor; ne kadar yakın olduğunu bilmiyorsun.'],
    [N, 'Masaya dönüp oturuyorsun ve Leyla tepsiyle beliriyor: iki ince belli bardak, lavanta kokulu bir buhar.'],
    ['leyla', 'Çay. Cemil Bey’in bardakları gibi. Ben de severim ince belliyi.'],
    [N, 'Leyla bardağı önüne koyup tabağını düzeltiyor, sonra kendi bardağının tabağını bir, iki kez çeviriyor; kaşık saat üçte.'],
    [N, 'Bir an konuşmuyorsunuz. Duvardaki eski, sarkaçlı, ağır saat tıkırdıyor; her tıkta sarkacın camında lambanın ışığı bir sağa, bir sola kayıyor.'],
    ['leyla', 'Annem bu saati her pazar kurardı. Ben de kuruyorum. Kırk yıldır bir pazar bile aksatmadım. Bir alışkanlık insanı ayakta tutar çaylak. Bunu sana bir eksper söylüyor.'],
    [N, 'Sonra gözü bir saniyeliğine çalışma masasına, çekmeceye, rafa kayıyor; sonra sana.'],
    ['leyla', 'Bir şeye mi baktın? Babamın fotoğraflarına bayılırlar. Herkes bakar.'],
    [N, 'Çayını içiyorsun; ılık, şekersiz, acı. Yine de içiyorsun. Leyla seni izliyor ve kendi çayına dokunmuyor. Önce saate, sonra sana, sonra yeniden saate bakıyor; bir eksperin bakışı: bir şeyin değerini biçer, bir dakika daha bekler, sonra yeniden biçer.'],
    [N, 'Saat on ve kalkıyorsun. Leyla kapıya kadar geliyor ve eşikte sargılı eliyle değil, öbür eliyle omzuna dokunuyor.'],
    ['leyla', 'Teklifim duruyor çaylak. Yarına kadar. Yarından sonra her şey çok hızlı olacak, sana söyleyeyim.'],
    [N, 'Kapı kapanıyor; arkasından bir sürgünün sesi, iki kez. Bu evde kapılar iki kez sürgülenir.'],
    [N, 'Merdiven, lavanta saksıları, dört kat. Sokağa çıkınca derin bir nefes alıyorsun: deniz, egzoz, kızarmış kestane; lavanta yok. İlk nefesin gibi geliyor. Cebinden Ilgaz’ın kutusunu çıkarıp bir tableti ağzına atıyorsun: nane, keskin, temiz, serin. Lavanta midende bir yerde bir süre daha direniyor, sonra çekiliyor.'],
    [N, 'Karşıdaki kahvede Zeynep ayağa kalkıyor, sokağın başında Cemil Amir arabanın kapısını açıyor. Telefon cebinde, açık hatta; her şeyi duymuşlar.']], next: 'j6' },

  j6: { set: 'kuzguncuk', bolum: 'Yokuş · Taş Kuyu · 23.30', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Cemil Amir seni yokuşun dibinde bıraktı. “Çık” dedi. “Biri seni bekliyor. Ben Hüsnü’nün kapısında bir sigara içeceğim. Sigarayı bırakalı on yıl oldu. Bir tane içeceğim.” On yıllık bir yeminin bir gecelik istisnası.'],
    [N, 'Zeynep arabada kaldı, telefonu kulağında. Kimi aradığını sormadın; sesinin ilk kez bir kız kardeşin sesi olduğunu fark ettin.'],
    [N, 'Yokuş, gece. İncir ağacının yaprakları kararmış gökyüzünde siyah eller gibi; ceviz kapının buzlu camından Hüsnü’nün evinin ışığı sızıyor. Taş kuyunun kenarında önlüksüz Ilgaz oturuyor; bir termos ve biri ince belli iki bardakla. Kedi kuyunun kapağında, Ilgaz’ın dizine dayanmış.'],
    [N, 'İlk gece bu kuyunun başında bir kayıt izlemiştin. Sonra bir sabah Ilgaz burada bir söz istemişti; sonra burada birlikte çay içtiniz, sustuğunuzda bile.'],
    ['ilgaz', 'Hüsnü Abi Cihangir’e gittiğini söyledi. Lavantalı kadının evine. Ben de buraya geldim, eczanede oturamadım.'],
    ['ilgaz', 'Gece yarısından önce mesaj atmadın. Ama geldin. Bu da sayılır.'],
    [N, 'Yanına oturuyorsun; taş soğuk. Ilgaz termosu açıp sana çay koyuyor: sıcak, demli, şekerli; Ilgaz’ın şekeri. Leyla’nın çayının tadı hâlâ ağzında ve bu çay onu siliyor.'],
    [N, 'Ilgaz bir hastane kantininde yanık bir eli anlatmış ve peçeteye imza atmıştı. Bugün o peçete masanın ortasındaydı; Ilgaz bunu biliyor, Zeynep söylemiş.', 'ilgaz_yanik'],
    [N, 'Hastanede Ilgaz’a eve gidip uyumasını söylemiştin. Ilgaz o gün uyumamış; ama bir sözü dinlemeye çalışmış olması yüzünde hâlâ duruyor.', 'ilgaz_koru'],
    [N, 'İki gece önce eczanede yan yana iki taburede sabahı etmiştiniz. Ilgaz o geceyi hiç anmadı, bu gece de anmıyor; ama aynı tabureyi buraya, kuyunun yanına getirmiş.', 'ilgaz_nobet'],
    ['ilgaz', 'Bir şey söyleyeceğim. Eczacı olarak değil. Prospektüs yok bunun. Yan etkileri de belli değil.'],
    ['ilgaz', 'İlk gece kalemi ters tutuyordun. Bunu söylediğimde yüzün kızarmıştı. Ben o gece eczaneye döndüm ve bütün gece rafları düzelttim. Hiçbir rafın düzeltilmeye ihtiyacı yoktu.'],
    ['ilgaz', 'O günden beri her gece raf düzeltiyorum.'],
    [N, 'Ilgaz bunu söyleyip gözlüğünü çıkarıyor; silmiyor, elinde tutuyor. Gözlüksüz yüzü kafedeki gibi: genç, savunmasız, kararlı.'],
    [N, 'Uzakta gecenin son vapuru düdük çalıyor; ışıklarıyla karşı kıyıya giderken suyun üstünde bir çizgi çekiyor. Ilgaz vapuru izliyor, sen Ilgaz’ı. Kedi kuyudan inip ikinizin arasına, taşın üstüne oturuyor; önce sana, sonra Ilgaz’a bakıyor ve hiçbir yere gitmiyor. Bu sahnede ona bir rol yazılmamış, ama kendisi yazmış.'],
    [N, 'Yarın gece bir bodruma ineceksin; belki, ya da başka bir yere. Her şeyin çok hızlı olacağı bir gece. Bunu Ilgaz’a söylemedin; Ilgaz biliyor.']],
    ipucu: 'Bir itiraf yarın geceye bir şey taşır; bir “sonra” ise yarın geceden sonrasına. Ilgaz ikisini de kabul edecek. Ama birini daha uzun hatırlayacak.',
    choices: [
      { t: 'Gözlüğünü elinden al, katla, kuyunun kenarına bırak: “Ben de. İlk geceden beri.”', to: 'j6b', set: 'ilgaz_itiraf', guven: { ilgaz: +1 } },
      { t: 'Elini tut: “Yarın geceden sonra Ilgaz. Her şeyi yarından sonra söyleyeceğim.”', to: 'j6b', set: 'ilgaz_erte' }] },

  j6b: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Gözlüğü katlayıp kuyunun kenarına, termosun yanına bırakıyorsun. Ilgaz önce gözlüğün gittiği yere, sonra sana bakıyor; bu kadar yakından, gözlüksüz seni net görmüyor olmalı. Yine de görüyor. Bir süre ikiniz de kıpırdamıyorsunuz; sonra Ilgaz başını omzuna koyuyor ve saçları boynuna değiyor. Ihlamur, alkol ve biraz da simit kokuyor.', 'ilgaz_itiraf'],
    ['ilgaz', 'Not ediyorum. Bugün. Saat on bir kırk. Yokuş. Kuyu. Bir de kedi şahit.', 'ilgaz_itiraf'],
    [N, 'Ilgaz başını kaldırıyor ve yüzü yüzüne çok yakın; bir an. Sonra yokuşun dibinden bir motor sesi geliyor ve ikiniz de aynı anda gülüyorsunuz; bu mahallede hiçbir an kendi kendine kalamıyor. Motor geçip gidiyor, Ilgaz yeniden başını omzuna koyuyor ve sessizce gülmeye devam ediyor; sen de.', 'ilgaz_itiraf'],
    [N, 'Yarın gece, yarından sonra. Bu kelimeler ağzından çıkarken bir sözün aynı zamanda bir borç olduğunu düşünüyorsun; Ilgaz bunu biliyor, eczacılar borçları unutur ama sözleri unutmaz. Ilgaz’ın elini tutuyorsun; eli termosun sıcaklığında. Elini çekmiyor, parmaklarını parmaklarının arasına yerleştiriyor.', 'ilgaz_erte'],
    ['ilgaz', 'Yarın geceden sonra. Peki. Bir eczacı sabırlıdır. Ama bir şartla. Yarın gece dönmek zorundasın. Yoksa söyleyeceğin şeyi ben uydururum, çok da kötü uydururum.', 'ilgaz_erte'],
    [N, 'Ilgaz ellerinizi bırakmadan gözlüğünü takıyor; gözlük burnunun ucunda kalıyor ve düzeltmiyor.', 'ilgaz_erte'],
    [N, 'Yokuşun dibinden ağır, düzenli ayak sesleri geliyor ve bir el feneri yokuşu tırmanıyor. Fenerin ışığı kuyuya, kediye, Ilgaz’a ve sana vuruyor, sonra iniyor; feneri tutan adam bir an durup nefesleniyor. Lacivert bir palto ve kaşlarının arasında bir çizgi: Avukat Kerem. Arkasında, yokuşun yarısında, kollarını kavuşturmuş Zeynep duruyor; ağabeyinin peşinden yürüyüp gelmiş, bir adım geride.']], next: 'j7' },

  j7: { set: 'kuzguncuk', bolum: 'Yokuş · Gece Yarısı', mood: 'gece', on: ['kerem', 'zeynep', 'ilgaz'], lines: [
    ['kerem', 'Kusura bakmayın. Saat geç. Ama yarın sabah için bir şey söylemem lazım. Sonra unutursam, kendimi affetmem.'],
    [N, 'Kerem’in elinde yeşil, paslı, eski bir lokum kutusu var.', 'mektup_mudur'],
    ['kerem', 'Müdür bunu bana verdi. Hastanede. “Müvekkilinin eşyası, al götür” dedi. Ben de götürdüm. Bir gece. Sonra açtım. Okudum. Elli dört mektup.', 'mektup_mudur'],
    ['kerem', 'Altı yıldır Behram’ın masasına gelen mektupların aynısı. Aynı makine, aynı koku. Yazan aynı kişi. Al. Benim olamaz bu.', 'mektup_mudur'],
    [N, 'Kerem kutuyu sana uzatıyor. Zeynep ağabeyinin eline bakıyor; kutuyu bırakan el titriyor.', 'mektup_mudur'],
    ['kerem', 'Kutuyu Zeynep’e vermişsin. Hastanede. Akıllıca. Müdür benim elime vermek istiyordu, biliyorum.', 'mektup_zeynep'],
    ['kerem', 'Kutuyu bir eczacıya vermişsin. Müdür sabaha kadar eczacıyı aradı. Bulamadı. Eczacılar iyi saklanıyor.', 'mektup_ilgaz'],
    [N, 'Ilgaz gözlüğünü düzeltiyor ve hiçbir şey söylemiyor. Kerem ona bakıp ilk kez, çok kısa gülümsüyor.', 'mektup_ilgaz'],
    ['kerem', 'Altı yıl önce ilk mektup geldiğinde ben ilk işime başlamıştım. Fenerkapı. On iki aile. Mektupta adresleri, isimleri, hangi kâğıdın hazır olduğu yazıyordu.'],
    ['kerem', 'Ben de hazırladım. Annemin ilaç parası için. Sonra annem öldü. Ben hazırlamaya devam ettim. Neden, bilmiyorum. Alışkanlık.'],
    [N, 'Kerem bunu söylerken sesi kırılmıyor; düz bir avukat sesi. Ama paltosunun cebinden çıkardığı eli titriyor; bir mendil arıyor, bulamıyor. Ilgaz cebinden bir mendil uzatıyor; eczacının cebi hiç boş kalmaz.'],
    ['kerem', 'Yarın sabah Behram’ın bütün dosyalarını savcılığa götürebilirim. Tanık olurum. Ama o zaman ben de içeri girerim. Zeynep’in ağabeyi olarak değil, Behram’ın avukatı olarak.'],
    [N, 'Zeynep yokuşun ortasında duruyor ve kollarını çözmüyor. Ağabeyine değil, kuyunun üstündeki kediye bakıyor.'],
    ['zeynep', 'Bana sorma. Bu sefer bana sorma. Ben altı yıl önce sana bir cevap verdim. Yanlış mıydı, doğru muydu, bilmiyorum.'],
    ['zeynep', 'Çaylağa sor. Bu dosya onun. Ben yalnızca kalemini tutuyorum.'],
    [N, 'Kerem sana dönüyor. Kaşlarının arasındaki çizgi fenerin ışığında derin, çok derin; doğruyu söylerken derinleşir.'],
    [N, 'Lokantanın koridorunda “kız kardeşimi dosyadan çekin” demişti. Şimdi kendini dosyaya koymak istiyor.', 'kerem_konus'],
    [N, 'Behram örnek dairede yarı şaka tanık olmayı kabul etmişti. Bir avukat ve onun müvekkili aynı mahkemede, aynı tarafta; bunu gören güler.', 'behram_anlasma']],
    ipucu: 'Bir tanık bir dosyayı ağırlaştırır, bir aileyi hafifletir ya da tersini. Kerem’i kabul edersen yarın elin güçlenir; göndersen bir kardeşi korursun.',
    choices: [
      { t: '“Yarın sabah savcılıkta olun Kerem Bey. Zeynep sizinle gelmeyecek. Ben geleceğim.”', to: 'j8', set: 'kerem_tanik', guven: { zeynep: +1 } },
      { t: '“Gidin Kerem Bey. Bu dosyaya bir Kaya daha girmesin.”', to: 'j8', set: 'kerem_git', guven: { cemil: +1 } }] },

  j8: { set: 'kuzguncuk', mood: 'gece', on: ['kerem', 'zeynep', 'ilgaz', 'nuri'], son: true, lines: [
    [N, 'Kerem başını sallayıp Zeynep’e dönüyor; bir adım atıyor ve duruyor.', 'kerem_tanik'],
    ['kerem', 'Babam bu dosyayı görse ne derdi, biliyor musun?', 'kerem_tanik'],
    ['zeynep', 'Ayran içerdi Kerem. Bir şey demezdi. Bir şişe ayran uzatırdı.', 'kerem_tanik'],
    [N, 'Kerem gülüyor. Zeynep gülmüyor, ama kollarını çözüyor. Altı yıl sonra ilk kez iki kardeş arasında bir şey çözülüyor.', 'kerem_tanik'],
    [N, 'Kerem başını sallayıp fenerini söndürüyor ve karanlıkta yokuştan aşağı yürüyor. Zeynep arkasından bakıyor; bir şey söyleyecek gibi oluyor, sonra yalnızca “Kerem” diyor. Kerem duruyor ama dönmüyor; sonra yürüyor.', 'kerem_git'],
    ['zeynep', 'Haklısın. Bir Kaya yeter. Ama söyle bana; neden içim bu kadar acıyor?', 'kerem_git'],
    [N, 'Ceviz kapı gıcırdamadan açılıyor. Nuri Amca pijamasının üstüne paltosunu geçirmiş, elinde bastonuyla eşikte duruyor.'],
    ['nuri', 'Gürültü ettiniz. Kirkor uyandı. Ben zaten uyumuyordum. Ne oluyor?', 'kirkor_nuri'],
    ['nuri', 'Gürültü ettiniz. Ben zaten uyumuyordum. Kirkor karakoldan aradı, nöbetçiyle tavla oynuyormuş. Ne oluyor?', 'kirkor_koru'],
    [N, 'Ilgaz termosun kapağını kapatıyor, kedi Ilgaz’ın ayağına sürünüyor. Hüsnü’nün evinin penceresinde bir perde aralanıp kapanıyor; Hüsnü’nün karısı her şeyi duyar. Yokuşun aşağısında, sahil yolunda Karan Gayrimenkul’ün tabelası sönük; Sermet hastanede. Tabelanın altındaki vitrinde maket hâlâ duruyor; ortasında boş bir parsel, kenarında minik, mavi bir ev.'],
    [N, 'Telefonun titriyor; gece yarısını üç geçiyor. Bir mesaj: Leyla Aksoy.'],
    [N, '“Ortağım. Haber vereyim dedim. Taşları buldum. Yedisini. Gerçek olanları. Behram’ın adamları saklamış, hem de nereye, bil bakalım.”', 'leyla_ortak'],
    [N, '“Çaylak. Haber vereyim dedim. Taşları buldum. Yedisini. Gerçek olanları. Behram’ın adamları saklamış, hem de nereye, bil bakalım.”', 'leyla_zeynep'],
    [N, '“Saffet’in bodrumunda. Eski hanın altında. Her şeyin başladığı yerde. Yarın gece on bir. Gel, birlikte çıkaralım. Bir rapor yazalım, ikimiz. Nuri Bey’i de getir. Taşları o tanır. Bahçelerine bakar, bilir. Yalnız gel. Komiserine, amirine sonra söyleriz. Bu sefer önce biz.”'],
    [N, 'Mesajı Zeynep’e gösteriyorsun. Zeynep okuyup telefonu Ilgaz’a uzatıyor; Ilgaz okuyup gözlüğünü çıkarıyor. Nuri Amca gözlüksüz okuyor.'],
    ['nuri', 'Saniye’nin evi için bir bodruma inmiştin. Şimdi benim gözlerim için bir bodruma ineceğiz. Gelirim {evlat}. Bastonumu da getiririm.'],
    [N, 'Ilgaz telefonu sana geri verirken ekranı bir an daha tutuyor; parmağı “Nuri Bey’i de getir” satırında duruyor. Bir eczacı reçetedeki tuhaf dozu fark eder.'],
    ['ilgaz', 'Neden Nuri Amca? Taş tanımak için mi? Taşları tanıyan bir usta daha var, karakolda ya da Hüsnü Abi’nin evinde. Ama o kadın onun yaşadığını bilmiyor. Ya da biliyor.'],
    ['zeynep', 'Seksen yaşında, eli kesik, bastonlu bir tanık. Bir bodrumda. Gece. Ne olursa olsun bir kazaya benzer.'],
    [N, 'Kimse cevap vermiyor. Nuri Amca bastonunu taşa bir kez vuruyor ve ses yokuşta yankılanıyor.'],
    [N, 'Bir kuyumcunun bodrumu, eski bir han, yalnız bir çaylak, gece on bir. Bodrum da kuyumcunun dükkânı gibi mühürlü; mühürlü bir yere birini çağırmak için ya bir anahtar ya da bir cesaret gerekir. Leyla’da ikisi de var; bunu biliyorsun, bu gece öğrendin.'],
    [N, 'İlk tuzaktaki cümle: kimseye söylersen bir daha bulamazsın. Aynı saat, aynı yer, aynı “yalnız gel”; bir hikâye kendi etrafında dönüyor. Ama bu sefer cebinde bir fener, bir kâğıt kayık, kırmızı etiketli bir anahtarın ya da bir dut ağacının fotoğrafı ve yirmi yıllık bir raporun ş’leri var.'],
    [N, 'Ve bu sefer yokuşta, gece yarısında, bir kuyunun etrafında mesajı okuyan beş kişi var; kimse bir şey söylemiyor, herkes aynı şeyi düşünüyor. Kedi kuyudan inip yokuştan aşağı, sokağa, çıkmaza doğru yürüyor ve bir kez dönüp sana bakıyor. Bodrumla çıkmaz arasındaki o yolu bir tek o biliyor.']],
    gelecek: 'Son bölümde: Gece on bir. Saffet’in bodrumu. Yedi taş, bir daktilo, bir kedi ve bir rapor. Bu sefer raporu kim yazacak?' }
} };
