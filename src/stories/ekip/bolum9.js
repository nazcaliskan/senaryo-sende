import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 9: "Rozetsiz"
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
    [N, 'Hastane gecesinden sonra görevden uzaklaştırıldın. Rozet yok, silah yok. Bir kafenin arka odasında sana ait olmayan bir dosyayı açıyorsun. Polisliğin en dürüst hâli: sıfır yetki, bir sürü kâğıt.'],
    [N, 'Liman Kafe’nin arka odası aslında depo: kahve çuvalları, kırık sandalyeler, tek bir ampul. Garson kız, Hüsnü’nün karısının yeğeni, bir tepsi çay ve poğaça bırakıp kapıyı kapatmış. Bu mahallede her şeyin bir akrabası var.'],
    [N, 'Saat on bir, masada altı sandalye. Zeynep pencerenin önünde, sivil, saçları açık. Müdür onu on beş gün zorunlu izne çıkarmış. Cemil Amir de raporlu. Ekip resmen dağıldı, gayriresmi toplandı.'],
    ['zeynep', 'Dilekçeyi vermedim. Yırtılmış bir dilekçeyi kimse veremez. Müdür de beni izne çıkardı. On beş gün. Hayatımın ilk izni.', 'zeynep_guven'],
    ['zeynep', 'Dilekçeyi vermedim. Çekmecede kaldı. Bir gün belki veririm. Bugün değil. Müdür de beni izne çıkardı. On beş gün.', 'zeynep_test'],
    [N, 'Cemil Amir masanın başında, bacağı bir kahve çuvalının üstünde, Nuri Amca’nın bastonu dizinde. Önünde ince belli bardağı duruyor; boş.'],
    ['cemil', 'Ben izinli değilim. Ben raporluyum. Bacak. Ilgaz raporumu yazdı, doktor imzaladı. Raporlu bir amir bir kafede oturabilir, değil mi?'],
    [N, 'Ilgaz önlüğü kolunda, kapının yanında; gece nöbetinden çıkmış. Elindeki poşette eczanenin kasasından çıkardığı yeşil, paslı bir lokum kutusu var.', 'mektup_ilgaz'],
    ['ilgaz', 'Babaannemin doğum günü. Kimse bilmez. Ben bile her seferinde iki kere deniyorum.', 'mektup_ilgaz'],
    [N, 'Zeynep’in çantasında zimmet tutanağıyla paslı yeşil lokum kutusu. Savcı sabah kopyalarını almış, “aslı şimdilik komiserde kalsın” demiş.', 'mektup_zeynep'],
    [N, 'Lokum kutusu müdürün elinden Kerem’e geçmişti. Masada kutu yok; yalnızca telefonundaki son fotoğraf var: elli dört zarfın sırtı, tarih tarih.', 'mektup_mudur'],
    [N, 'Dosyaları masaya tek tek, sesli diziyorsun: kaldırımdaki cam, tozlu kadife, kayık ş, yedi kâğıt, noter mührü, mavi defter, yedi adres.'],
    [N, 'Melahat Teyze’nin dolabından bir ekspertiz raporu: L. Aksoy. Oturulamaz.', 'melahat_sigorta'],
    [N, 'Noterin çekmecesinden yırttığın bir zarf köşesi: lavanta.', 'zarf_kokla'],
    [N, 'Yanan büronun merdiveninde bir çift temiz ayakkabının fotoğrafı.', 'ayakkabi_bakti'],
    [N, 'Kirkor Usta’nın dosyası: yedi cetvelli fotoğraf ve arkalarında mor bir damga; Aksoy Ekspertiz. Arşiv.', 'siparis_aldi'],
    [N, 'Kirkor Usta’nın bir anısı: saat üçe çevrilmiş bir fincan kulpu ve lale biçimli bir broş. Asansörde, bir hırkanın yakasında, aynı broş.', 'kirkor_tarif'],
    [N, 'Bir rafın isinde temiz bir dikdörtgen: otuz iki santim, yirmi sekiz santim.'],
    [N, 'Ilgaz’ın imzalı peçetesi: avuç ortası yanığı; sıcak bir şeyi bilerek tutan bir el.', 'ilgaz_yanik'],
    [N, 'Behram’ın mutfak tezgâhındaki mektup: Sermet’in kapısı kapanacaktır. Yeşil nokta.'],
    [N, 'Vedat’ın kayıttaki sözleri, kendi sesiyle: Karaköy’de eski bir apartman, üçüncü kat, isimsiz bir posta kutusu.', 'vedat_kayit'],
    [N, 'Vedat’ın defteri: altı yeşil nokta, bir boş satır. Behram’ın mektubundaki nokta, elli dört zarftaki noktalar. İmza yerine bir renk. Masadaki her şey aynı yere bakıyor ama o yerin adını kimse söylemiyor.'],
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
    [N, 'Garson kız Selin’e kapıda bir şey söylüyor. Selin önce kızgın, sonra yumuşak, sonra sadece “peki.” Çan çalıyor, telefonuna mesaj düşüyor: “Bekliyorum. Annem sana güveniyor. Ben de alışıyorum.”', 'selin_disarda'],
    [N, 'Tarık kapıda: siyah deri ceket, fermuarın çekeceği hâlâ senin delil poşetinde. Elleri cebinde, girmeye cesaret edemiyor.'],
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
    [N, 'Tarık oturmadan önce Cemil Amir’in bardağına çay dolduruyor. Cemil Amir bakıyor: doldu. İçmiyor. Ama cebine de koymuyor. Teori yeniden test ediliyor.', 'tarik_ekip'],
    [N, 'Tarık başını sallıyor. Çıkmadan dönüp iç cebinden kırmızı etiketli bir anahtar çıkarıp masaya koyuyor. Etikette Saffet’in yazısı: BODRUM.', 'tarik_uzak'],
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
    [N, 'Selin kalemini bırakıyor. “Kaynağımı korumak için hapse girerim. Ama dosyanın hâkim önünde çöpe gitmesine hazır değilim.” İkisini de tutmuyor.', 'selin_ekip'],
    [N, 'Tarık cam kenarında, sırtı dönük. “Gece giderseniz ben avluda nöbet tutarım. Kimse gelmez.” Kimse cevap vermiyor ama Cemil Amir başını sallıyor.', 'tarik_ekip'],
    [N, 'İkisi yine sana bakıyor; ilk gecenin tutanağı gibi. İkisi de haklı ve ikisi de bunu biliyor. Bu ekipte en zor iş, iki haklı arasında hakem olmak.']],
    ipucu: 'Gece hızdır ama izsizdir. Sabah usuldür ama bir saat geç kalır. Bu dosyayı mahkemede kim okuyacak, onu düşün.',
    choices: [
      { t: '“Bu gece amirim. Siz anahtarı getirin, ben merdiveni.”', to: 'j2b', set: 'cemil_yol', guven: { cemil: +1 } },
      { t: '“Sabah yedide komiserim. Halit Bey’i arayın.”', to: 'j2b', set: 'zeynep_yol', guven: { zeynep: +1 } }] },

  j2b: { set: 'resmi_daire', bolum: 'Karakolun Arşivi', mood: 'gece', on: ['cemil?cemil_yol', 'zeynep?zeynep_yol'], delil: 'eski_rapor', lines: [
    [N, 'Gece iki, karakolun arka avlusu. Cemil Amir bastonuyla önde. Nöbetçi memur onu görüp gazetesine geri eğiliyor. Bodrum kapısının kilidi üçüncüde açılıyor, floresan titreyip yanıyor.', 'cemil_yol'],
    [N, 'Sabah yedi. Yetmişine yakın, beyaz sakallı arşiv memuru Halit Bey, Zeynep’in babasının eski arkadaşı. Onu görünce gözleri doluyor. “Necati’nin kızı. Necati’nin dosyası.” Tutanak dolduruyor, Zeynep imzalıyor, bodruma iniyorlar.', 'zeynep_yol'],
    [N, 'Arşiv karakolun altında, uzun, alçak, kemerli bir oda. Dosyaların sırtında yıllar: doksan iki, iki bin üç, iki bin dört. Toz ve fare zehri kokuyor. Köşede naylon örtülü eski bir daktilo, karakolun kendi daktilosu.'],
    [N, 'Raflar arasında yürürken bir dosyanın sırtında kendi doğum yılını görüyorsun. Sen doğarken burada biri tutanak yazıyormuş.'],
    [N, 'Bir köşede peyniri kurumuş, boş bir fare kapanı var; kimse yıllardır bakmamış. Fareler de bu arşivden umudu kesmiş.'],
    [N, 'İki bin dört, raf yedi, göz üç: kalın, gri bir klasör. Sırtında: Fenerkapı. Tekstil deposu. Kundaklama. Komiser N. Kaya. Zeynep’in babası. Tozunu üflüyorsun.'],
    [N, 'Klasörün ilk sayfasında Komiser Necati Kaya’nın el yazısı: “Sigortalının ifadesi ile eksper raporu çelişiyor. Eksper haklı. Genç ama dikkatli. Aferin.”'],
    [N, 'Babasının el yazısı. Zeynep burada olsaydı bu sayfada dururdu; belki durmaz, kalemin kapağını dişleyip sayfayı çevirirdi.', 'cemil_yol'],
    [N, 'Zeynep babasının el yazısına dokunmadan bakıyor. Sonra sayfayı çeviriyor. Halit Bey başka rafa bakıyormuş gibi yapıyor.', 'zeynep_yol'],
    [N, 'İfadeler, fotoğraflar, kömürleşmiş bir depo. En arkada kırk sayfalık bir rapor: Hasar Tespit ve Ekspertiz. Daktiloyla, harfler hâlâ net.'],
    [N, 'İlk sayfa: işbu rapor, başlangıç, beyanı. Ş yok. Sayfayı çeviriyorsun: taşınmaz, şüpheli, şahit. Ş satırdan bir saç teli yukarıda. Aynı tökezleyen tuş, yirmi yıl önce.'],
    [N, 'Bir sayfa daha, bir daha. Kırk sayfanın her ş’si aynı yerde tökezliyor. Tapudaki yedi kâğıt, noterin taslağı, Behram’ın mektubu, elli dört zarf. Hepsi.'],
    [N, 'Son sayfada imza: genç, gösterişli bir el. Eksper Leyla Aksoy. Altında daktiloyla not: “Bu rapor babam Fahri Aksoy’dan kalan daktiloda yazılmıştır.” Genç bir eksperin gururlu dipnotu. Yirmi yıl sonra çok pahalıya patlayacak.'],
    [N, 'Yirmi yıl önce bu kadın bir yalanı bir daktilonun harfleriyle çürüttü; yirmi yıl sonra aynı harflerle yedi ev yazdı.'],
    [N, 'Kapağın içinde arşiv kartı. Son satır iki hafta önce: İsteyen Emniyet Müdürü Hikmet Sezer. Soygundan bir hafta önce istemiş, aynı gün geri vermiş. Neden?']],
    next: 'j3' },

  j3: { set: 'resmi_daire', mood: 'gece', on: ['cemil?cemil_yol', 'zeynep?zeynep_yol'], lines: [
    [N, 'Cemil Amir arşiv kartına bakıyor ve bıyığı kıpırdıyor. Kartı parmağıyla çeviriyor; arkasında başka bir şey yazmıyor.', 'cemil_yol'],
    ['cemil', 'Hikmet bu dosyayı ne yapacak? Hikmet ömründe eski dosya okumadı. Yeni dosya da okumaz. Biri istedi ondan. Biri ki Hikmet ona hayır diyemez.', 'cemil_yol'],
    [N, 'Zeynep karta, sonra Halit Bey’e bakıyor. Halit Bey omuz silkiyor: “Müdür istedi, verdim. Bir saat sonra getirdi. Arabada bir hanım bekliyordu.”', 'zeynep_yol'],
    ['zeynep', 'Bir hanım. Arabada. Halit Bey, yüzünü gördünüz mü?', 'zeynep_yol'],
    [N, 'Halit Bey başını iki yana sallıyor. “Topuz” diyor yalnızca. “Bir de cam açılınca bir koku. Ne bileyim, çamaşır kokusu.”', 'zeynep_yol'],
    [N, 'Kartın kenarında mor bir leke. Mürekkep değil, parmak izi. Istampa mürekkebi belki. Belki ruj.'],
    [N, 'Selin’in duvarındaki golf fotoğrafı: müdür, Behram ve arkada golf arabasında topuzlu bir kadın. Müdür halkanın içinde mi, yoksa halkanın oynattığı biri mi? Lokantada “payımı unutmayın” diyen adam.'],
    [N, 'Müdürün telefon numarası telefonunda kayıtlı. Gece ve rozetsizsin; tek bir aramayla ya bir kapıyı açarsın ya da bütün kapıları kapatırsın.']],
    ipucu: 'Korkan bir müdür ya konuşur ya da önce o arar. Hangisini yapacağını kimse bilmiyor; bekleyen ise sabaha kadar emin kalır.',
    choices: [
      { t: 'Müdürü şimdi ara: “Bu dosyayı iki hafta önce kim için istediniz?”', to: 'j3b', set: 'mudur_ara', guven: { cemil: +1 } },
      { t: 'Kartın fotoğrafını çek, müdürü sonraya bırak', to: 'j3b', set: 'mudur_bekle', guven: { zeynep: +1 } }] },

  j3b: { set: 'resmi_daire', mood: 'gece', on: ['mudur?mudur_ara'], lines: [
    [N, 'Telefon dört kere çalıyor, beşincide uyku dolu, kızgın bir ses: “Kim bu saatte?” Dosyayı, yılı, kartı söylüyorsun. Uzun bir sessizlik. Bir kapı kapanıyor, müdür başka odaya geçiyor.', 'mudur_ara'],
    ['mudur', 'Bir arkadaş istedi. Eski bir arkadaş. Kitap yazıyormuş. Eski yangınlar hakkında. Ben de verdim. Ne var bunda?', 'mudur_ara'],
    ['mudur', 'Kim mi? Söylemem. Bir hanımefendinin adını gece ikide bir çaylağa söylemem.', 'mudur_ara'],
    [N, 'Hanımefendi. Müdür bu kelimeyi farkında olmadan söylüyor; ya da farkında olarak. Hattın öbür ucunda derin, titrek bir nefes var.', 'mudur_ara'],
    ['mudur', 'Bak çaylak. Ben otuz yıllık polisim. Golf oynarım, yemek yerim, torunumun okulu pahalı. Ama ben ev yakmam. Kimseye ev yaktırmam.', 'mudur_ara'],
    ['mudur', 'O hanım bana yıllardır yardım etti. Kariyerimde. Bir şey isterse yaparım. Bir dosya istedi, verdim. Senin şüphelendiğin şey... Yarın konuşuruz.', 'mudur_ara'],
    [N, 'Müdür kapatıyor. Telefonun ekranında süre: dört dakika on iki saniye. Bir müdürün korkusunun uzunluğu.', 'mudur_ara'],
    [N, 'Kartın, raporun, imzanın fotoğrafını çekiyorsun. Hafıza doluyor, bir fotoğraf silmen lazım. Ilgaz’ın vapurdaki martı fotoğrafını silmiyorsun, başkasını siliyorsun. Müdür bekleyebilir. Yarın da müdür.', 'mudur_bekle'],
    [N, 'Klasörü kapatıyorsun. Zeynep tutanağı imzalıyor, Halit Bey kopyasını katlayıp cebine koyuyor. “Necati için.”', 'zeynep_yol'],
    [N, 'Klasörü kapatıyorsun. Cemil Amir raporu ceketinin içine, göğsüne koyuyor. “Sabah Halit’e ödünç aldım derim. Otuz yıldır affeder.”', 'cemil_yol'],
    [N, 'Floresan bir kez daha titriyor. Yukarıda numaratör vızıldıyor: sıfır sıfır sıfır. Bu karakolda hiçbir şey değişmiyor. Sadece insanlar.'],
    [N, 'Çıkarken karakolun eski daktilosunun örtüsüne takılıyorsun. Ş tuşuna basıyorsun, çekiç boşluğa vurup düşüyor. Düz. Bu makine tökezlemiyor. Bütün daktilolar tökezlemez, sadece biri.'],
    [N, 'Telefonun titriyor; Leyla Aksoy’dan bir mesaj.'],
    [N, '“Ortağım. Bu akşam bana yemeğe gel. Cihangir’deki ev. Sekizde. Konuşacak çok şey var. Bir de sana bir iş teklifim var; rozetin yok artık, biliyorum.”', 'leyla_ortak'],
    [N, '“Çaylak. Bu akşam bana yemeğe gel. Cihangir’deki ev. Sekizde. Komiserine söyleme, ona da ayrıca söyleyeceklerim var. Bir de sana bir iş teklifim var.”', 'leyla_zeynep']], next: 'j3c' },

  j3c: { set: 'kafe', bolum: 'Liman Kafe · 17.00', on: ['zeynep', 'cemil', 'ilgaz', 'selin?selin_ekip', 'tarik?tarik_ekip'], lines: [
    [N, 'Liman Kafe, akşamüstü, barınak turuncu. Dosyaların arasına simit, peynir, zeytin karışmış. Hüsnü gelmiş gitmiş. Raporun fotokopisinde Zeynep bir ş’nin yanına yeşil kalemle yukarı bakan minik bir ok çizmiş.'],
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
    [N, 'Müdürü aramadın. Ama Zeynep sabah odasının önünden geçmiş: müdür kapıyı kapatmış, perdeyi çekmiş, lavanta spreyini çöpe atmış. Lavantasız müdür. Bu da bir ifade.', 'mudur_bekle'],
    ['selin', 'Duvarıma bir kâğıt daha astım. Ortasına. Bir ş harfi. Kocaman. Annem gördü, “Bu ne kızım, alfabe mi öğreniyorsun?” dedi.', 'selin_ekip'],
    [N, 'Tarık pencerenin önünde, barınağa bakıyor. Bir yerde Vedat’ın mühürlü teknesi bağlı; Tarık ona bakıp hiçbir şey söylemiyor.', 'tarik_ekip'],
    ['tarik', 'O kadın bana bir kere “teşekkürler oğlum” dedi. Annem bana hiç teşekkür etmedi. Ben o gün o kadını sevdim. Bunu bilmeniz lazım.', 'tarik_ekip'],
    [N, 'Saat yedi buçuk, kalkıyorsun. Cebinde Ilgaz’ın kutusu, fener, kâğıt kayık, telefon. Rozet yok. Cemil Amir bastonunu yere iki kere vuruyor. Karar verilmiş.'],
    ['cemil', 'Ben otuz bir yıldır bu işi yapıyorum çaylak. Bir kere bir katilin evinde yemek yedim. Pilav vardı. Hâlâ pilav yiyemiyorum. Sen enginar ye.']], next: 'j4' },

  j4: { set: 'apartman', bolum: 'Cihangir · Leyla’nın Evi · 20.00', on: ['leyla'], lines: [
    [N, 'Cihangir: dik sokak, eski apartman, dördüncü kat, asansör yok. Her sahanlıkta bir saksı lavanta. Bu evin bir koku sorunu yok, koku politikası var.'],
    [N, 'Zeynep karşıdaki kahvede, sırtı cama dönük. Cemil Amir arabada. Telefon cebinde, açık hat. Öbür cebinde Ilgaz’ın feneri.'],
    [N, 'Dördüncü katta paspasın üstünde bir çift ayakkabı: siyah, kısa topuklu, boyalı, bağcıklar bağlı, iki fiyonk eşit. Kapının dışında nöbetçi gibi.'],
    [N, 'Kapı zil çalınmadan açılıyor ve Leyla beliriyor: lacivert bir elbise, yakasında lale broş, sargılı eli bir fularla askıya alınmış, topuz yerinde.'],
    ['leyla', 'Geldin. Gel. Ayakkabılarını çıkarma, burası bir müze değil.'],
    [N, 'Leyla’nın Cihangir’deki evi müze gibi: yüksek tavan, ağır perde, eski İstanbul fotoğrafları. Halılar her adımı yutuyor. Ve her yerde lavanta: vazolarda, raflarda keseler halinde.'],
    [N, 'Bir duvar boyu kitaplık: sigorta hukuku, yangın bilimi, eski haritalar. Kapağı kapalı bir piyano, üstünde topuzlu, gülümsemeyen yaşlı bir kadının fotoğrafı.'],
    [N, 'Köşede ağır, boş bir ceviz çalışma masası. Ortasında, güneşin yıllarca vurmadığı soluk bir dikdörtgen. Otuz iki santime yirmi sekiz. Yanan bürodaki raf iziyle aynı boy. Yanılıyor olabilirsin. Yanılmıyorsun.'],
    [N, 'Sofra kurulu: iki tabak, iki kadeh, zeytinyağlı enginar ve pilav. Leyla tek eliyle servis yapıyor, bir damla dökmüyor.'],
    ['leyla', 'Annemin tarifi. Annem bu evde doğdu, bu evde öldü. Ben de burada doğdum. Burada öleceğim herhâlde. Bu şehirde bir evin sahibi olmak bir lüks. Bunu benden iyi kimse bilmez.'],
    [N, 'Leyla oturup su kadehini sana doğru itiyor. Sonra yemekten önce içtiği kahvenin fincanını tabağına yerleştirip parmağıyla düzeltiyor; kulp saat üçte.'],
    ['leyla', 'Sermet’i buldun. Vedat’ı yakaladınız. Behram korkuyor. Müdür korkuyor. Bütün şehir senden korkuyor çaylak. Ve sen rozetsizsin. Ne güzel bir tuhaflık.'],
    [N, 'Leyla sargılı elini masada tutuyor. Fuların içinden parmak uçları görünüyor: temiz, pembe. Bir haftalık yanığın hiç dokunmadığı parmaklar.'],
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
    [N, 'Leyla’nın çatalı bir iki saniye havada kalıyor. Yüzü değişmiyor. Sadece broşun lalesi nefesiyle bir kere inip kalkıyor.', 'kirkor_sor'],
    ['leyla', 'Kirkor mu? Kirkor Usta öldü çaylak. On yıl önce. Cenazesine kimse gitmedi. Ben gittim. Tek kişiydim.', 'kirkor_sor'],
    ['leyla', 'Ölülerden selam getiriyorsun. Bu da bir yetenek. Bir eksperde olsa mükemmel olurdu.', 'kirkor_sor'],
    [N, 'Tabut boştu, diyor Kirkor’un sesi kulağında. Leyla cenazeye tek başına gittiğini söylüyor. Boş tabutun başında bir şeyi anlayan tek kişi belki oydu.', 'kirkor_sor'],
    [N, 'Mutfaktan bir çaydanlığın düdüğü geliyor ve Leyla kalkıyor.'],
    ['leyla', 'Çay koyayım. Kahveyi sonra içeriz. Sen otur. Misafirsin.'],
    [N, 'Leyla mutfağa yürüyor, kapıyı kapatmıyor ama mutfak koridorun sonunda. Su sesi, bardak sesi. Bir dakikan var. Belki daha az.'],
    [N, 'Kalkıp salonda birkaç adım atıyorsun, halı sesini yutuyor. Camdan Cihangir’in damları, ötede Boğaz’ın karanlığı.'],
    [N, 'Çalışma masasının çekmecesi bir parmak aralık; içinde metal bir şey parlıyor.'],
    [N, 'Rafta çerçeveler. Biri daha eski, siyah beyaz: bir çay ocağının önünde, dut ağacının altında bir adam ve küçük bir kız.']],
    ipucu: 'Çekmece bir anahtarı saklıyor olabilir, çerçeve bir geçmişi. Mutfaktaki su sesi kesildiğinde, eline aldığın şeyi yerine koymuş olman gerekecek.',
    choices: [
      { t: 'Çekmeceyi bir parmak daha aç', to: 'j5', set: 'cekmece_ara', guven: { cemil: +1 } },
      { t: 'Eski çerçeveye eğil', to: 'j5', set: 'foto_bak', guven: { zeynep: +1 } }] },

  j5: { set: 'apartman', on: ['leyla'], lines: [
    [N, 'Çekmece sessizce açılıyor: kalemler, ataşlar, bir lup ve bir anahtar. Küçük, pirinç, eski. Kırmızı etiketinde Saffet’in yazısıyla: ARKA.', 'cekmece_ara'],
    [N, 'İlk gece kedinin avucuna bıraktığı anahtarın ikizi. Saffet’in bodruma inen arka kapısının anahtarı. Bir eksperin çekmecesinde.', 'cekmece_ara'],
    [N, 'Fotoğrafını çekip anahtarı aynı açıyla, etiketin aynı tarafı yukarıda olacak şekilde yerine koyuyorsun ve çekmeceyi bir parmak aralık bırakıyorsun.', 'cekmece_ara'],
    [N, 'Çerçeveye eğiliyorsun: kepengi açık bir çay ocağı, dut ağacı, altından inen taş merdiven. Zincirli Han. Kirkor’un avlusu, çay ocağı daha kapanmamışken.', 'foto_bak'],
    [N, 'Takım elbiseli, bıyıklı bir adam, elinde çay bardağı. Dizinin dibinde topuzlu, ciddi küçük bir kız, elinde bir taş. Altında: Babamla, Zincirli, 1979.', 'foto_bak'],
    [N, 'Bir uzun, iki kısa. Nuri Amca’nın kapı vuruşu. Kirkor bunu ancak eski çarşı bilir demişti. Ya da eski çarşıdan birinin kızı. Fotoğrafın yanındaki duvarda boş bir çivi ve solgun, kare bir iz. Bir çerçeve kaldırılmış.', 'foto_bak'],
    [N, 'Su sesi kesiliyor ve bir bardak tepsiye konuyor. Ayak sesleri halıya gömülüyor; ne kadar yakın olduğunu bilmiyorsun.'],
    [N, 'Masaya dönüp oturuyorsun ve Leyla tepsiyle beliriyor: iki ince belli bardak, lavanta kokulu bir buhar.'],
    ['leyla', 'Çay. Cemil Bey’in bardakları gibi. Ben de severim ince belliyi.'],
    [N, 'Leyla bardağı önüne koyup tabağını düzeltiyor, sonra kendi bardağının tabağını bir, iki kez çeviriyor; kaşık saat üçte.'],
    [N, 'Bir an konuşmuyorsunuz. Duvardaki eski, sarkaçlı, ağır saat tıkırdıyor; her tıkta sarkacın camında lambanın ışığı bir sağa, bir sola kayıyor.'],
    ['leyla', 'Annem bu saati her pazar kurardı. Ben de kuruyorum. Kırk yıldır bir pazar bile aksatmadım. Bir alışkanlık insanı ayakta tutar çaylak. Bunu sana bir eksper söylüyor.'],
    [N, 'Sonra gözü bir saniyeliğine çalışma masasına, çekmeceye, rafa kayıyor; sonra sana.'],
    ['leyla', 'Bir şeye mi baktın? Babamın fotoğraflarına bayılırlar. Herkes bakar.'],
    [N, 'Çayını içiyorsun: ılık, acı. Leyla kendi çayına dokunmuyor. Saate, sana, yine saate bakıyor. Eksper bakışı: değer biçer, bir dakika bekler, yeniden biçer.'],
    [N, 'Saat on ve kalkıyorsun. Leyla kapıya kadar geliyor ve eşikte sargılı eliyle değil, öbür eliyle omzuna dokunuyor.'],
    ['leyla', 'Teklifim duruyor çaylak. Yarına kadar. Yarından sonra her şey çok hızlı olacak, sana söyleyeyim.'],
    [N, 'Kapı kapanıyor; arkasından bir sürgünün sesi, iki kez. Bu evde kapılar iki kez sürgülenir.'],
    [N, 'Dört kat merdiven. Sokağa çıkınca derin bir nefes: deniz, egzoz, kestane. Lavanta yok. Ilgaz’ın verdiği nane tabletini ağzına atıyorsun. Temiz.'],
    [N, 'Karşıdaki kahvede Zeynep ayağa kalkıyor, sokağın başında Cemil Amir arabanın kapısını açıyor. Telefon cebinde, açık hatta; her şeyi duymuşlar.']], next: 'j6' },

  j6: { set: 'kuzguncuk', bolum: 'Yokuş · Taş Kuyu · 23.30', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Cemil Amir seni yokuşun dibinde bırakıyor. “Çık. Biri seni bekliyor. Ben Hüsnü’nün kapısında bir sigara içeceğim. On yıl önce bıraktım. Bir tane içeceğim.”'],
    [N, 'Zeynep arabada kaldı, telefonu kulağında. Kimi aradığını sormadın; sesinin ilk kez bir kız kardeşin sesi olduğunu fark ettin.'],
    [N, 'Yokuş, gece. İncir yaprakları gökyüzünde siyah eller gibi. Taş kuyunun kenarında Ilgaz oturuyor, bir termos ve iki ince belli bardakla. Kedi kuyunun kapağında, Ilgaz’ın dizine dayanmış.'],
    [N, 'İlk gece bu kuyunun başında kayıt izlemiştin. Sonra bir sabah Ilgaz burada söz istemişti. Sonra birlikte çay içtiniz, sustuğunuzda bile.'],
    ['ilgaz', 'Hüsnü Abi Cihangir’e gittiğini söyledi. Lavantalı kadının evine. Ben de buraya geldim, eczanede oturamadım.'],
    ['ilgaz', 'Gece yarısından önce mesaj atmadın. Ama geldin. Bu da sayılır.'],
    [N, 'Yanına oturuyorsun, taş soğuk. Ilgaz termostan çay koyuyor: demli, şekerli. Leyla’nın çayının tadını siliyor.'],
    [N, 'Ilgaz hastane kantininde yanık eli anlatıp peçeteye imza atmıştı. Bugün o peçete masanın ortasındaydı. Zeynep söylemiş.', 'ilgaz_yanik'],
    [N, 'Hastanede Ilgaz’a eve gidip uyumasını söylemiştin. Ilgaz o gün uyumamış; ama bir sözü dinlemeye çalışmış olması yüzünde hâlâ duruyor.', 'ilgaz_koru'],
    [N, 'İki gece önce eczanede yan yana iki taburede sabahı etmiştiniz. Ilgaz o geceyi hiç anmıyor. Ama aynı tabureyi buraya, kuyunun yanına getirmiş.', 'ilgaz_nobet'],
    ['ilgaz', 'Bir şey söyleyeceğim. Eczacı olarak değil. Prospektüs yok bunun. Yan etkileri de belli değil.'],
    ['ilgaz', 'İlk gece kalemi ters tutuyordun. Bunu söylediğimde yüzün kızarmıştı. Ben o gece eczaneye döndüm ve bütün gece rafları düzelttim. Hiçbir rafın düzeltilmeye ihtiyacı yoktu.'],
    ['ilgaz', 'O günden beri her gece raf düzeltiyorum.'],
    [N, 'Ilgaz bunu söyleyip gözlüğünü çıkarıyor; silmiyor, elinde tutuyor. Gözlüksüz yüzü kafedeki gibi: genç, savunmasız, kararlı.'],
    [N, 'Gecenin son vapuru düdük çalıyor. Ilgaz vapuru izliyor, sen Ilgaz’ı. Kedi ikinizin arasına oturuyor ve hiçbir yere gitmiyor. Ona rol yazılmamış, kendisi yazmış.'],
    [N, 'Yarın gece bir bodruma ineceksin; belki, ya da başka bir yere. Her şeyin çok hızlı olacağı bir gece. Bunu Ilgaz’a söylemedin; Ilgaz biliyor.']],
    ipucu: 'Bir itiraf yarın geceye bir şey taşır; bir “sonra” ise yarın geceden sonrasına. Ilgaz ikisini de kabul edecek. Ama birini daha uzun hatırlayacak.',
    choices: [
      { t: 'Gözlüğünü elinden al, katla, kuyunun kenarına bırak: “Ben de. İlk geceden beri.”', to: 'j6b', set: 'ilgaz_itiraf', guven: { ilgaz: +1 } },
      { t: 'Elini tut: “Yarın geceden sonra Ilgaz. Her şeyi yarından sonra söyleyeceğim.”', to: 'j6b', set: 'ilgaz_erte' }] },

  j6b: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Gözlüğü katlayıp termosun yanına bırakıyorsun. Ilgaz gözlüksüz seni net görmüyor olmalı. Yine de görüyor. Sonra başını omzuna koyuyor. Ihlamur ve biraz simit kokuyor.', 'ilgaz_itiraf'],
    ['ilgaz', 'Not ediyorum. Bugün. Saat on bir kırk. Yokuş. Kuyu. Bir de kedi şahit.', 'ilgaz_itiraf'],
    [N, 'Ilgaz başını kaldırıyor, yüzü yüzüne çok yakın. Bir an. Sonra yokuştan bir motor sesi ve ikiniz aynı anda gülüyorsunuz. Bu mahallede hiçbir an kendi kendine kalamıyor.', 'ilgaz_itiraf'],
    [N, 'Yarın gece, yarından sonra. Söz aynı zamanda borçtur. Eczacılar borcu unutur, sözü unutmaz. Ilgaz’ın elini tutuyorsun. Parmaklarını parmaklarının arasına yerleştiriyor.', 'ilgaz_erte'],
    ['ilgaz', 'Yarın geceden sonra. Peki. Bir eczacı sabırlıdır. Ama bir şartla. Yarın gece dönmek zorundasın. Yoksa söyleyeceğin şeyi ben uydururum, çok da kötü uydururum.', 'ilgaz_erte'],
    [N, 'Ilgaz ellerinizi bırakmadan gözlüğünü takıyor; gözlük burnunun ucunda kalıyor ve düzeltmiyor.', 'ilgaz_erte'],
    [N, 'Yokuştan ağır ayak sesleri, bir fener yaklaşıyor. Lacivert palto, kaşların arasında o çizgi: Avukat Kerem. Arkasında, yokuşun yarısında, kollarını kavuşturmuş Zeynep. Ağabeyinin peşinden gelmiş, bir adım geride.']], next: 'j7' },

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
    [N, 'Kerem’in sesi kırılmıyor, düz avukat sesi. Ama cebinden çıkan eli titriyor, mendil arıyor, bulamıyor. Ilgaz bir mendil uzatıyor. Eczacının cebi boş kalmaz.'],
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
    [N, 'Kerem feneri söndürüp yokuştan iniyor. Zeynep arkasından sadece “Kerem” diyor. Kerem duruyor, dönmüyor. Sonra yürüyor.', 'kerem_git'],
    ['zeynep', 'Haklısın. Bir Kaya yeter. Ama söyle bana; neden içim bu kadar acıyor?', 'kerem_git'],
    [N, 'Ceviz kapı gıcırdamadan açılıyor. Nuri Amca pijamasının üstüne paltosunu geçirmiş, elinde bastonuyla eşikte duruyor.'],
    ['nuri', 'Gürültü ettiniz. Kirkor uyandı. Ben zaten uyumuyordum. Ne oluyor?', 'kirkor_nuri'],
    ['nuri', 'Gürültü ettiniz. Ben zaten uyumuyordum. Kirkor karakoldan aradı, nöbetçiyle tavla oynuyormuş. Ne oluyor?', 'kirkor_koru'],
    [N, 'Ilgaz termosu kapatıyor. Hüsnü’nün evinde bir perde aralanıp kapanıyor. Aşağıda Karan Gayrimenkul’ün vitrininde maket hâlâ duruyor, ortasında boş bir parsel ve minik mavi bir ev.'],
    [N, 'Telefonun titriyor; gece yarısını üç geçiyor. Bir mesaj: Leyla Aksoy.'],
    [N, '“Ortağım. Haber vereyim dedim. Taşları buldum. Yedisini. Gerçek olanları. Behram’ın adamları saklamış, hem de nereye, bil bakalım.”', 'leyla_ortak'],
    [N, '“Çaylak. Haber vereyim dedim. Taşları buldum. Yedisini. Gerçek olanları. Behram’ın adamları saklamış, hem de nereye, bil bakalım.”', 'leyla_zeynep'],
    [N, '“Saffet’in bodrumunda. Her şeyin başladığı yerde. Yarın gece on bir. Gel, birlikte çıkaralım, bir rapor yazalım. Nuri Bey’i de getir, taşları o tanır. Yalnız gel. Komiserine, amirine sonra söyleriz. Bu sefer önce biz.”'],
    [N, 'Mesajı Zeynep’e gösteriyorsun. Zeynep okuyup telefonu Ilgaz’a uzatıyor; Ilgaz okuyup gözlüğünü çıkarıyor. Nuri Amca gözlüksüz okuyor.'],
    ['nuri', 'Saniye’nin evi için bir bodruma inmiştin. Şimdi benim gözlerim için bir bodruma ineceğiz. Gelirim {evlat}. Bastonumu da getiririm.'],
    [N, 'Ilgaz telefonu geri verirken parmağı “Nuri Bey’i de getir” satırında duruyor. Eczacı reçetedeki tuhaf dozu fark eder.'],
    ['ilgaz', 'Neden Nuri Amca? Taş tanımak için mi? Taşları tanıyan bir usta daha var, karakolda ya da Hüsnü Abi’nin evinde. Ama o kadın onun yaşadığını bilmiyor. Ya da biliyor.'],
    ['zeynep', 'Seksen yaşında, eli kesik, bastonlu bir tanık. Bir bodrumda. Gece. Ne olursa olsun bir kazaya benzer.'],
    [N, 'Kimse cevap vermiyor. Nuri Amca bastonunu taşa bir kez vuruyor ve ses yokuşta yankılanıyor.'],
    [N, 'Mühürlü bir kuyumcu bodrumu, yalnız bir çaylak, gece on bir. Mühürlü yere birini çağırmak için ya anahtar ya cesaret lazım. Leyla’da ikisi de var.'],
    [N, 'İlk tuzaktaki cümle gibi: kimseye söylersen bulamazsın. Aynı saat, aynı yer, aynı “yalnız gel.” Ama bu sefer cebinde bir fener, bir kâğıt kayık ve yirmi yıllık bir raporun ş’leri var.'],
    [N, 'Ve bu sefer mesajı okuyan beş kişi var. Kimse bir şey demiyor. Kedi kuyudan inip çıkmaza doğru yürüyor, bir kere dönüp sana bakıyor. Bodrumla çıkmaz arasındaki yolu bir tek o biliyor.']],
    gelecek: 'Son bölümde: Gece on bir. Saffet’in bodrumu. Yedi taş, bir daktilo, bir kedi ve bir rapor. Bu sefer raporu kim yazacak?' }
} };
