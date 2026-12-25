import { N } from '../_ortak.js';
import { komiser, fehime } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 4: "Manşetteki Şüpheli" (cuma)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: resmi_daire/gergin ve resmi_daire/gece (Kadıköy Emniyeti), sokak/safak (emniyetin önü), kafe/kafe ve kafe/safak
//   (iskele karşısındaki çay bahçesi), apartman/gece (Moda’daki ev).
// KARAKTERLER: komiser, fehime, ece, metin, bora, nazli.
// Büyük kararlar: k4_anlasma / k4_yaz (d3: Komiser’in şartı), k4_bora_al / k4_bora_ret (d8: Bora’nın zarfı).
// Okunan önceki bayraklar: kapiyi_caldin, mesaj_attin, k1_dosya_bak, k2_ece_sakla, k2_ece_teslim, k2_telefon_bak, k2_telefon_teslim,
//   k3_hepsi, k3_saat, k3_sus, k3_nazli, k3_hayri, v2_bora_bastir (bora_kapi önceden alındıysa).
// Mini oyunlar: g4saat (Komiser’e geceyi sırala), g4ara (çay bahçesinde manşetler). Süreli karar: d4.

export const cast = { komiser, fehime };

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'v4_sorgu', ad: 'Şüpheli değil, tanık', alt: 'Bir gecede tanıktan şüpheliye döndün. Akşama kadar adını temizlemen lazım.',
      adimlar: [{ id: 'saat', ad: 'Komiser’e geceyi anlat' }, { id: 'dosya', ad: 'Bir dosyayı oku' }, { id: 'manset', ad: 'Manşetleri topla' }], gerek: 2,
      odul: { guven: { komiser: +1 }, not: 'Komiser Feride sana biraz daha güveniyor.' } }],
  onceki: [
    ['Komiser’e Nazlı’dan şüphelendiğini söyledin.', 'k3_hepsi'],
    ['Komiser’e yalnızca saatleri anlattın.', 'k3_saat'],
    ['Komiser’e hiçbir şey anlatmadın, avukat istedin.', 'k3_sus'],
    ['Nazlı güvertede sana babasını anlattı: Rıza Kaptan bu vapurda öldü.', 'k3_nazli'],
    ['Kaptan Hayri sana yirmi iki yıl önceki geceyi anlattı: yapımcı Cemal Ulubay’dı.', 'k3_hayri'],
    ['Cemal her şeyini Rıza Erk Vakfı’na bırakacaktı. Başkanı Nazlı Erk.']],
  nodes: {
    g4soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısına on var. Kapının zili bir kez, kısa çalıyor.'],
      [N, 'Duvardaki mantar pano bomboş; raptiyeler bir fincanın içinde bekliyor.'],
      [N, 'Kapının aralığından içeri ince, acımsı bir koku giriyor. Limon kabuğu gibi ama daha keskin.'],
      [N, 'On beş saat önce bir sorgu odasındaydın.']],
      next: 'd1' },

    d1: { set: 'resmi_daire', mood: 'gergin', bolum: 'Bölüm 4 · Manşetteki Şüpheli', on: ['komiser'], lines: [
      [N, 'Cuma, sabah dokuz. Kadıköy Emniyeti’nin sorgu odası küçük ve fazla aydınlık; masanın üstünde karton bardakta soğumuş bir kahve var.'],
      [N, 'Komiser Feride karşına oturup kareli defterini açıyor. Kasketini masanın kenarına koymuş; saçının topuzu dün geceden beri hiç bozulmamış.'],
      ['komiser', 'Telefon raporu geldi. Ekranda Cemal’in, Sevim Hanım’ın ve sizin izleriniz var. Kaptan dün gece onu açtığınızı söylemişti.', 'k2_telefon_bak'],
      ['komiser', 'Telefon raporu geldi. Ekranda Cemal’in ve Sevim Hanım’ın izleri var. Sizinki yok. Kaptan haklıymış.', 'k2_telefon_teslim'],
      ['komiser', 'Bir de on biri yirmi dörtte Cemal’e yazdığınız mesaj var. Okunmuş, cevaplanmamış. Ölü bir adama son yazanlardan birisiniz.', 'mesaj_attin'],
      ['komiser', 'Kaptan on biri yirmi dörtte sizi Cemal’in kapısında görmüş. Cemal size “Nazlı’ya söyle, cevabım aynı” demiş. Doğru mu?', 'kapiyi_caldin'],
      [N, 'Kıyı Haber’in avukatı yanında oturuyor; dün gece istediğin avukat. Komiser ona bir kez bile bakmıyor.', 'k3_sus'],
      ['komiser', 'Baştan anlatın. Bu sefer sırayla. Ben sırasız hikâye dinlemem.']],
      next: 'g4saat' },

    g4saat: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser kalemini sana uzatıyor ve defterinin boş bir sayfasını çeviriyor.']],
      ipucu: 'Sıra yanlışsa Komiser yalan sanır. Sıra doğruysa boşluğu o da görür.',
      oyun: { tur: 'sira', soru: 'Perşembe gecesini Komiser’e sırayla anlat.', hata: 3,
        kartlar: ['İsimsiz e-posta geliyor', 'Vapur Karaköy’den kalkıyor', 'Kemal Usta Birinci Mevki’ye çay götürüyor', 'Fırtına bastırıyor', 'Motor duruyor', '“Kapıyı kilitledim” mesajı düşüyor'],
        sonucMetni: { dogru: 'Komiser defterine bakıyor, sonra sana. Bir şey demiyor. Kalemini yatırıyor.', yanlis: 'Komiser iki satırın yerini değiştiriyor. “Yorgunsunuz” diyor. “Ya da bir şey karışmış.”' } },
      choices: [
        { t: 'Geceyi sırayla anlattın.', to: 'd2', sonuc: 'dogru', set: 'g4_saat_dogru', adim: 'v4_sorgu.saat' },
        { t: 'Geceyi karışık anlattın.', to: 'd2', set: 'g4_saat_karisik' }] },

    d2: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser defterini kapatıyor. “On biri elliyle gece yarısı arasında on beş dakika” diyor. “Siz de görmüşsünüz.”', 'g4_saat_dogru'],
      [N, 'Komiser defterini kapatıp kaşını kaldırıyor. “Fırtınayı motordan sonra anlattınız” diyor. “Neyse. Ben düzeltirim.”', 'g4_saat_karisik'],
      [N, 'Masaya üç dosya koyuyor: kırmızı, mavi ve sarı. Kırmızının üstünde “Telefon”, mavinin üstünde “Olay yeri”, sarının üstünde “Ece Dalgıç, ifade” yazıyor.'],
      ['komiser', 'Size birini göstereceğim. Yalnızca birini. Hangisini seçtiğiniz bana neyi merak ettiğinizi söyleyecek.'],
      [N, 'Komiser arkasına yaslanıp kollarını kavuşturuyor. Dosyaların köşeleri tam hizada, birbirine paralel.']],
      ipucu: 'Bir dosya bir saati, biri bir eli, biri bir kokuyu anlatıyor.',
      choices: [
        { t: 'Kırmızı dosya: telefon raporu.', to: 'd2a', set: 'rapor_okudun', delil: 'zamanli', adim: 'v4_sorgu.dosya' },
        { t: 'Mavi dosya: olay yeri fotoğrafları.', to: 'd2b', set: 'foto_baktin', delil: 'pecete', adim: 'v4_sorgu.dosya' },
        { t: 'Sarı dosya: Ece’nin ifadesi.', to: 'd2c', set: 'ece_ifade', delil: 'bergamot', adim: 'v4_sorgu.dosya' }] },

    d2a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Rapor üç sayfa. Telefonun ekran kilidi yıllardır kapalıymış. Son arama 23.22’de Nazlı Erk’e yapılmış, iki dakika on saniye sürmüş.'],
      [N, 'Üçüncü sayfada altı çizilmiş bir satır var: “23.50 mesajı, zamanlanmış gönderim. Oluşturulma: 23.31.” 23.31’den sonra ekran bir kez bile açılmamış.'],
      ['komiser', 'Yani on biri otuz birde biri bu mesajı kurdu, sonra telefonu bıraktı. Cemal o saatte ya öldü ya ölmek üzereydi.'],
      ['komiser', 'On biri yirmi ikide son arama da Nazlı Hanım’a. Bunu da biliyor olun.']],
      next: 'd3' },

    d2b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Fotoğraflar parlak ve soğuk. Bronz ödül yakından çekilmiş; bacasının köşesi kararmış, kaidesinde beyaz, incecik lifler var.'],
      ['komiser', 'Peçete lifleri. Ödülün üstünde tek bir parmak izi yok, Cemal’inki bile yok. Biri onu silmiş.'],
      ['komiser', 'Kâğıt peçeteyle bir şeyi bu kadar iyi silmek için sakin olmak gerekir. Panikleyen insan izini bırakır.'],
      [N, 'Bir fotoğrafta sürgülü kapının rayı görünüyor. Rayın içinde katlı, ıslak bir kâğıt parçası.']],
      next: 'd3' },

    d2c: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Ece’nin ifadesi el yazısıyla dört sayfa. Cümleleri kısa ve korkulu. Üçüncü sayfada bir satırın altı çizilmiş.'],
      [N, '“Karanlıkta koridorda biri bana çarptı. Topuksuzdu. Bergamot kokuyordu. Kim olduğunu bilmiyorum.”'],
      ['komiser', 'Bilmiyormuş. Ama ifadesini verirken bir kere “Nazlı Abla” deyip sustu, sonra “bir kadın” dedi. Adını vermedi.'],
      ['komiser', 'İnsan korktuğu kişinin adını vermez. Ya da sevdiği kişinin.']],
      next: 'd3' },

    d3: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser dosyayı kapatıp masanın kenarına itiyor. Sonra ilk kez kasketini eline alıp çeviriyor.'],
      ['komiser', 'Cemal’in avukatı Suat Bey, zarfın yalnızca sizin önünüzde açılmasını istiyor. Vasiyetin şartıymış. Savcı da kabul etti.'],
      ['komiser', 'Bir şartım var. Zarf savcılıkla, benim yanımda açılacak. Ve benim iznim olmadan bu davayla ilgili tek satır yazmayacaksınız.'],
      ['komiser', 'Kabul ederseniz bir dosyanın daha kapağını açarım. Etmezseniz yazarsınız, ben de size bir daha hiçbir şey göstermem.'],
      [N, 'Telefonun cebinde titriyor. Tarık Abi üç kez aramış, bir mesaj atmış: “Rakip site manşet attı. Senin adınla. Bize de bir şey lazım, bugün.”']],
      soru: 'Komiser’in şartını kabul edecek misin?',
      ipucu: 'Yazarsan adını sen temizlersin, ama Komiser’i kaybedersin. Susarsan Komiser yanında olur, ama manşet başkasının.',
      choices: [
        { t: '“Kabul. İzniniz olmadan bir satır bile yazmam.”', to: 'd3a', set: 'k4_anlasma', guven: { komiser: +1 },
          buyuk: 'Komiser’e söz verdin: izni olmadan yazmayacaksın.' },
        { t: '“Kabul etmiyorum. Adım manşette; kendi hikâyemi ben yazacağım.”', to: 'd3b', set: 'k4_yaz', guven: { komiser: -1 },
          buyuk: 'Komiser’in şartını reddettin. Hikâyeni kendin yazacaksın.' }] },

    d3a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      ['komiser', 'Peki. İkinci dosya.'],
      [N, 'Komiser seçmediğin dosyalardan birini açıp önüne kaydırıyor. Hızlıca okuyorsun; o sırada Komiser pencereden bakıyor, sanki hiçbir şey görmüyor.'],
      [N, 'Telefon raporunun üçüncü sayfasında altı çizilmiş bir satır: “23.50 mesajı, zamanlanmış gönderim. Oluşturulma: 23.31.”', '!rapor_okudun'],
      [N, 'Ece’nin ifadesinin altı çizilmiş satırı: “Karanlıkta biri bana çarptı. Topuksuzdu. Bergamot kokuyordu.”', 'rapor_okudun'],
      ['komiser', 'Adli kontrol. Haftada iki gün imzaya geleceksiniz. Şehirden çıkmak yok. Bir de telefonunuz açık kalacak.']],
      ipucu: 'Komiser sana bir kapı açtı. İçeriden ne aldığın senin seçimin.',
      choices: [
        { t: 'Satırı defterine aynen geçir.', to: 'd3c', set: 'k4_ikinci_dosya', delil: 'zamanli', if: '!rapor_okudun' },
        { t: 'Satırı defterine aynen geçir.', to: 'd3c', set: 'k4_ikinci_dosya', delil: 'bergamot', if: 'rapor_okudun' }] },

    d3b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser bir süre hiçbir şey demiyor. Dosyaları üst üste koyup koltuğunun altına alıyor.'],
      ['komiser', 'Yazın. Yalnız şunu bilin: yazdığınız her cümleyi katil de okuyacak. Siz yazdıkça o da neyi bildiğinizi öğrenecek.'],
      ['komiser', 'Adli kontrol. Haftada iki gün imzaya geleceksiniz. Şehirden çıkmak yok.']],
      next: 'd3c' },

    d3c: { set: 'resmi_daire', mood: 'gergin', on: [], lines: [
      [N, 'Koridorun başındaki masada bir memur adli kontrol defterini önüne itiyor. Adının yanına bugünün tarihini yazıp imzanı atacaksın.'],
      [N, 'Tükenmez yazmıyor. Memur masadaki bardaktan başka bir kalem çekip uzatıyor; gövdesinde soluk harflerle “Ulubay Yapım” yazıyor.'],
      [N, '“Geçen ay burada bir dizi çekildi” diyor memur. “Bir kutu kalem bıraktılar. Bütün karakol onlarla imza atıyor.”'],
      [N, 'İmzanı atıyorsun. Kalemin kapağında, daha küçük harflerle bir şey daha yazıyor: “Son Vapur. Hazırlık.”']],
      ipucu: 'Küçük bir eşya. Kimin eline geçeceği belli olmaz.',
      choices: [
        { t: 'Kalemi cebine at.', to: 'd3d', set: 'v4_kalem' },
        { t: 'Kalemi bardağa geri koy.', to: 'd3d', set: 'v4_kalem_birak' }] },

    d3d: { set: 'resmi_daire', mood: 'gece', on: ['fehime'], lines: [
      [N, 'Koridorda çay makinesi tıslıyor. Fehime Teyze bir sırada filesini kucağına almış oturuyor; mandalinalar bugün de on bir.'],
      ['fehime', 'Evladım, gözlüğümü evde unuttum. Bunu imzalatacaklar. Bir okusana, ne yazmışlar?'],
      [N, 'İfade tek sayfa, bilgisayar çıktısı. Son cümle şöyle: “Saat yirmi üç otuzda uyuyordum, hiçbir şey görmedim.”'],
      ['fehime', 'Hiçbir şey görmedim demedim ben. Gözüm kapalıydı dedim. İkisi aynı şey mi?'],
      [N, 'Masadaki memur bir yandan telefonla konuşuyor, bir yandan size bakıp saatini gösteriyor.']],
      soru: 'Fehime Teyze’nin ifadesine ne yapacaksın?',
      ipucu: 'Bir kelime bir ifadeyi değiştirir. Fehime Teyze kimin yanında durduğunu unutmaz.',
      choices: [
        { t: '“Aynı değil. Memura söyleyelim, düzeltsin.”', to: 'd3e', set: 'v4_fehime_duzelt' },
        { t: 'Cümleyi ona bir kez daha, yavaşça oku.', to: 'd3e', set: 'v4_fehime_okudun' },
        { t: '“Teyze, ben de şüpheliyim. Karışmayayım.”', to: 'd3e', set: 'v4_fehime_karisma' }] },

    d3e: { set: 'resmi_daire', mood: 'gece', on: ['fehime'], lines: [
      [N, 'Memur homurdanarak sayfayı geri alıyor. On dakika sonra yeni çıktı geliyor; son cümlede artık “gözüm kapalıydı” yazıyor.', 'v4_fehime_duzelt'],
      ['fehime', 'Kapalı göz başka, uyku başka. Bunu bilen az.', 'v4_fehime_duzelt'],
      [N, 'Fehime Teyze dinliyor, dudaklarını büzüyor ve imzalıyor. “Neyse” diyor. “Yaşlı kadının sözü sayılmaz zaten.”', 'v4_fehime_okudun'],
      [N, 'Fehime Teyze başını sallayıp sayfayı okumadan imzalıyor. Sonra filesindeki mandalinaları bir daha sayıyor.', 'v4_fehime_karisma'],
      [N, 'Gözleri uykulu değil. Sana öyle uzun, öyle uyanık bakıyor ki bir an kendini yine sorguda sanıyorsun.']],
      next: 'd4' },

    d4: { set: 'resmi_daire', mood: 'gece', on: ['fehime', 'ece'], lines: [
      [N, 'Koridorun sonundan Ece geliyor. Topuksuz spor ayakkabılar giymiş; gözleri şiş, rimelsiz.'],
      ['ece', 'Anahtarı güvertede bulduğunu söyledim. Komiser yüzüme baktı, bir şey demedi. Ama inanmadı, biliyorum.', 'k2_ece_sakla'],
      ['ece', 'Kaptana anlatmışsın. Komiser de her şeyi biliyordu, anahtarı da küpeyi de. Platform sözleşmemi askıya aldı bu sabah.', 'k2_ece_teslim'],
      [N, 'Ece yanından geçmek üzere. Durup durmayacağı senin bir sonraki cümlene bağlı.']],
      sure: 10, soru: 'Ece’ye ne diyorsun?',
      ipucu: 'Bir özür bazen bir delilden daha çok kapı açar.',
      choices: [
        { t: '“Özür dilerim. Seni bu işin içine ben soktum.”', to: 'd4a', set: 'ece_ozur', guven: { ece: +1 } },
        { t: '“Nazlı’nın adını neden vermedin?”', to: 'd4a', set: 'ece_sordun4' },
        { t: 'Bir şey deme. Geçmesine izin ver.', to: 'd4a', set: 'ece_gectin', varsayilan: true }] },

    d4a: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece duruyor. Gözlerini kırpıştırıp başını sallıyor; bir şey söyleyecek gibi oluyor ama yalnızca elini kolunda bir an tutuyor.', 'ece_ozur'],
      ['ece', 'Sen sokmadın. Ben o kapıyı on biri yirmide kendim açtım.', 'ece_ozur'],
      ['ece', 'Çünkü emin değilim. Ve emin olmadan birinin hayatını yakmak, onun benim hayatımı yaktığı gibi olurdu.', 'ece_sordun4'],
      [N, 'Ece yanından geçip merdivenlere yürüyor. Bir an duruyor, sonra koşar adımlarla iniyor.', 'ece_gectin'],
      [N, 'Fehime Teyze filesinden bir mandalina çıkarıp çay makinesinin üstüne bırakıyor. “Biri unutmuş” diyor, kimse unutmamışken.', '!v4_fehime_duzelt'],
      [N, 'Fehime Teyze filesinden bir mandalina çıkarıp avucuna koyuyor. “Gözü açık olana” diyor. Mandalina on.', 'v4_fehime_duzelt']],
      next: 'd4b' },

    d4b: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Emniyetin kapısında dört muhabir bekliyor. Biri seni tanıyıp mikrofonunu uzatıyor; arkasında bir kameranın ışığı yanıyor.'],
      [N, '“Cemal Ulubay’ı siz mi öldürdünüz? Bir cümle! Sadece bir cümle!”'],
      [N, 'Karşı kaldırımda, bankın önünde Metin ayağa kalkmış. Simit poşetini bırakmadan sana bakıyor.']],
      soru: 'Mikrofon yüzünde. Ne yapıyorsun?',
      ipucu: 'Kamera bir cümleyi yüz kere oynatır. Susmak da bir cümledir.',
      choices: [
        { t: '“Tanığım, şüpheli değil. Bu kadar.”', to: 'd5', set: 'v4_basina_konustun' },
        { t: 'Başını eğ, kameraların arasından geç.', to: 'd5', set: 'v4_basina_sustun' },
        { t: 'Metin’e bağır: “Simitler soğudu mu?”', to: 'd5', set: 'v4_simit_bagir' }] },

    d5: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Kamera ışığı bir süre arkandan geliyor. Bir muhabir senin cümleni telefonuna tekrar tekrar okuyor.', 'v4_basina_konustun'],
      [N, 'Bütün mikrofonlar bir anda Metin’e dönüyor. Metin poşeti göğsüne bastırıp donup kalıyor; flaşlar onun yüzünde patlıyor.', 'v4_simit_bagir'],
      [N, 'Öğle olmuş. Muhabirleri geride bırakıp karşıya geçiyorsun. Metin’in kucağında bir poşet simit, ayağının dibinde iki karton çay bardağı var.'],
      ['metin', 'Ne bağırıyorsun ya? Herkes bana baktı. Dört saattir buradayım, simitler soğudu tabii.', 'v4_simit_bagir'],
      ['metin', 'Dört saattir buradayım. Simitler soğudu. Çaylar da. Ama ben hâlâ sıcağım, bilmem anlatabiliyor muyum.', '!v4_simit_bagir'],
      [N, 'Kendi cümlesinden utanıp simit poşetini sana uzatıyor. Ellerinde gres yok bugün; tırnaklarının altını bile temizlemiş.'],
      ['metin', 'Vapuru polis mühürledi. Ben de işsiz kaldım iki günlüğüne. Yürüyelim mi biraz? Rıhtıma kadar.']],
      ipucu: 'Metin seni beklemiş. Onunla ne konuştuğun, ondan ne öğreneceğini belirler.',
      choices: [
        { t: 'Simidi al, rıhtıma kadar yanında yürü.', to: 'd5a', set: 'metinle_yurudun', guven: { metin: +1 } },
        { t: '“Baban o gece vapurdaydı. Babanı anlat bana.”', to: 'd5b', set: 'baba_sordun' },
        { t: '“Eve gitmem lazım. Yarın görüşelim.”', to: 'd6', set: 'eve_kostun', guven: { metin: -1 } }] },

    d5a: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Rıhtım boyunca yürüyorsunuz. Metin simidin susamını parmağıyla toplayıp martılara atıyor; tek ayaklı bir martı en öne geçiyor.'],
      ['metin', 'Fikret bu. Bizimle Karaköy’den gelmiş. Vapur mühürlüyken bile peşimi bırakmaz.'],
      ['metin', 'Bir şey söyleyeyim mi? Dün gece kapının arkasında otururken senin nefesini dinledim. Uyuyor musun, uyanık mısın, diye.'],
      [N, 'Kızarıyor ve hemen başka bir şeye bakıyor. Haydarpaşa’nın saat kulesine.']],
      next: 'd6' },

    d5b: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      ['metin', 'Yusuf Reis. Tayfaydı. O gece köşkün merdiveninde beni kucağına almıştı; ben on yaşındaydım.'],
      ['metin', 'Kaptan öldükten bir ay sonra işten çıkarıldı. Kimse sebebini söylemedi. Şimdi Kuzguncuk’ta iskele kahvesinde kendi kendine tavla oynuyor.'],
      [N, 'Metin başını kaldırıp Haydarpaşa’ya bakıyor. Gözünün kenarındaki küçük kas atıyor.'],
      ['metin', 'Bir gün gel, tanıştırayım. Babam yabancıyla konuşmaz. Ama sana konuşur gibi geliyor bana.']],
      next: 'd6' },

    d6: { set: 'kafe', mood: 'kafe', on: [], lines: [
      [N, 'İskele karşısındaki çay bahçesinde herkesin elinde aynı gazete var. Manşet koca harflerle yazılmış: “Son vapurda cinayet: Cemal Ulubay’ı takip eden gazeteci gözaltında.”'],
      [N, 'Altında senin vapura binerken çekilmiş bulanık bir fotoğrafın var. Birileri seni Karaköy’de, kalasın başında çekmiş.'],
      [N, 'Fotoğrafın yanında küçük bir kutu: “Gözaltından çıkan gazeteci: Tanığım, şüpheli değil.” Cümlen tırnak içinde, biraz eğri.', 'v4_basina_konustun'],
      [N, 'İnternet baskısında bu sabahki görüntü de var: başın eğik, yüzün görünmüyor. Altına “Soruları yanıtsız bıraktı” yazmışlar.', 'v4_basina_sustun'],
      [N, 'Sayfanın altında Metin’in fotoğrafı var, simit poşetini göğsüne bastırmış. Altında: “Şüphelinin gizemli simitçisi.”', 'v4_simit_bagir'],
      [N, 'Kıyı Haber de yazmış; Tarık Abi senin telefonda anlattıklarından “Son vapurda bir gece” diye bir yazı çıkarmış. Altında senin adın var.', 'k4_yaz'],
      [N, 'Çaycı seni tanıyıp bir an duraksıyor, sonra bardağını yine de masana koyuyor. Bahçede gazeteler sayfa sayfa dolaşıyor.']],
      next: 'g4ara' },

    g4ara: { set: 'kafe', mood: 'kafe', lines: [
      [N, 'Yan masadaki iki öğrenci fotoğrafına bakıp sana bakıyor. Gazeteleri toplamak, en azından bu bahçede, senin elinde.']],
      ipucu: 'Manşet her yerde. Ama tebeşirle yazılmış olanı silebilirsin.',
      oyun: { tur: 'ara', soru: 'Çay bahçesindeki manşetlerini topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tezgah', ad: 'Gri sandalye', t: 'Gri sandalyenin üstünde katlı bir gazete var. Çaycı kenarına “şüpheli” yazıp çay hesabı tutmuş.' },
          { yer: 'tabure', ad: 'Kanepe', t: 'Kanepenin üstünde açık bir gazete. Fotoğrafının üstünde bir simit halkası; yüzün susamlı.' },
          { yer: 'menu', ad: 'Askılıktaki tahta', t: 'Askılığa asılı kara tahtaya tebeşirle yazılmış: “Bugün: simit, çay, şüpheli.” Elinle siliyorsun. Geriye “simit, çay” kalıyor.' },
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', bos: true, t: 'Eski bir vapur fotoğrafı. Bacasından çıkan duman bir martıya benziyor.' },
          { yer: 'fanus', ad: 'Paşa kılıcı saksısı', bos: true, t: 'Saksının kenarına biri dünkü revaninin tabağını bırakmış. Revani de seni tanıyor gibi bakıyor.' },
          { yer: 'duvar', ad: 'Beyaz duvar', bos: true, t: 'Beyaz duvarda bir afiş: “Kayıp kedi: Pamuk.” Bugün kayıp olan sadece sen değilsin.' }],
        sonucMetni: { tamam: 'Manşetler koltuğunun altında. Çaycı sana bir bardak fazladan koyuyor.', eksik: 'Sen topladıkça biri yeni bir gazete açıyor.' } },
      choices: [
        { t: 'Manşetleri topladın.', to: 'd7', sonuc: 'tamam', set: 'g4_gazete_toplandi', adim: 'v4_sorgu.manset' },
        { t: 'Manşetler bahçede kaldı.', to: 'd7', set: 'g4_gazete_kaldi' }] },

    d7: { set: 'kafe', mood: 'safak', lines: [
      [N, 'Telefonun yine çalıyor. Tarık Abi, Kıyı Haber’in genel yayın yönetmeni; sesi her zamanki gibi kısık ve yorgun.'],
      [N, '“Rakip site seni manşete koydu, biz de senin yazını koyduk. Şimdi herkes bizi arıyor. Bu iyi bir şey mi, kötü bir şey mi, bilmiyorum” diyor.', 'k4_yaz'],
      [N, '“Rakip site seni manşete koydu, sen bize tek satır vermiyorsun. Komiser’e söz vermişsin, duydum. Sana ücretli izin veriyorum. Ama beni yarı yolda bırakma” diyor.', 'k4_anlasma'],
      [N, '“Bir de o simitli çocuk kim? Sosyal medya onu konuşuyor. Kırk bin kişi ‘simitler soğudu mu’ yazmış.”', 'v4_simit_bagir'],
      [N, 'Arkadan haber masasının uğultusu geliyor. Biri senin adını söylüyor, biri gülüyor.']],
      ipucu: 'Tarık Abi seni korumak istiyor, ama gazeteyi de. İkisini birden yapamayabilir.',
      choices: [
        { t: '“Bana üç gün ver, Abi. Üç gün sonra her şeyi getireceğim.”', to: 'd8', set: 'uc_gun' },
        { t: '“İzni alıyorum. Haberin sonunu getireceğim, ama acele etmeyeceğim.”', to: 'd8', set: 'tarik_soz', guven: { komiser: +1 } }] },

    d8: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Telefonu kapattığında karşındaki sandalyeye biri oturuyor. Bora, güneş gözlüklerini çıkarmadan bir zarfı masaya, çay bardağının yanına koyuyor.'],
      ['bora', 'Vasiyet imzalanmadı. Eski vasiyet geçerli. Yani her şey annemle bana kaldı. Tebrikler bana.'],
      ['bora', 'Ama borçlarım var. Kötü insanlara. Mektup açılmadan ne yazdığını bilmem lazım. Mektupta adım geçiyor mu, beni bir şeyle suçluyor mu.'],
      [N, 'Zarfın ağzından kalın bir deste görünüyor. Bora parmağıyla zarfı biraz daha sana itiyor.'],
      ['bora', 'Yarısı şimdi, yarısı mektuptan sonra. Kimse bilmeyecek. Gazeteciler de kira öder, değil mi?'],
      [N, 'Bora’nın elleri titriyor. Bu, babasının parayla her şeyi çözdüğü masalara oturup kalkan bir adamın, ilk kez parayla bir şey istediği masa.']],
      soru: 'Bora’nın zarfını alacak mısın?',
      ipucu: 'Para alırsan Bora sana borçlu olmaz; sen ona olursun. Almazsan bir dost kazanabilir ya da bir düşman.',
      choices: [
        { t: 'Zarfı al. “Mektupta ne varsa sana ilk ben söylerim.”', to: 'd8a', set: 'k4_bora_al',
          buyuk: 'Bora’nın parasını aldın. Mektubu ona ilk sen söyleyeceksin.' },
        { t: 'Zarfı geri it. “Babanın parasıyla ödediği masalardan biri olmayacağım.”', to: 'd8b', set: 'k4_bora_ret',
          buyuk: 'Bora’nın parasını geri ittin.' }] },

    d8a: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Zarf montunun iç cebine giriyor; ağırlığı göğsüne oturuyor. Bora ilk kez gözlüklerini çıkarıyor. Gözleri kıpkırmızı.'],
      ['bora', 'Sana bir şey borçlu kalmayayım. Perşembe gecesi on biri kırkta babamın sürgülü kapısına güverteden gittim. Pervazda bir peçete sıkışmıştı.', '!delil_bora_kapi'],
      ['bora', 'Islaktı, dört kere katlanmıştı. Korktum, denize attım. Polise söylemedim. Şimdi sen biliyorsun.', '!delil_bora_kapi'],
      ['bora', 'O peçeteyi bir daha düşünme demeyeceğim. Ben her gece düşünüyorum.', 'delil_bora_kapi'],
      [N, 'Bora kalkıp gidiyor. Masada kendi bardağının altına bir banknot bırakıyor; çay parası. Babasından öğrendiği tek alışkanlık.']],
      next: 'd8c' },

    d8b: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Bora zarfa bakıyor, sonra sana. Bir süre ne yapacağını bilemiyor. Zarfı alıp cebine sokuyor.'],
      ['bora', 'Babam olsa sana iki katını teklif ederdi. Sen yine de geri iterdin, değil mi?'],
      ['bora', 'Tuhaf. Bunu ilk kez birinin yaptığını görüyorum.'],
      [N, 'Gözlüklerini takıp kalkıyor. Bahçenin kapısında bir an durup sana dönüyor, ama bir şey söylemeden yürüyüp gidiyor.']],
      next: 'd8c' },

    d8c: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Karşı kıyıda Karaköy iskelesinin önünde Nilüfer Hanım yatıyor. Kalasın başına sarı bir polis şeridi gerilmiş; bacasından duman çıkmıyor.'],
      [N, 'Köşkün camında bir siluet var. Kaptan Hayri vapurundan inmemiş; polis şeridinin içinde, kendi köşkünde oturuyor.'],
      [N, 'Kemal Usta iskelenin babasının dibine bir termos koymuş, bir bardak çay dolduruyor ve kimseye vermeden bekliyor.']],
      ipucu: 'Akşam eve döndüğünde neyi panonun ortasına koyduğun, sonra neyi aradığını belirler.',
      choices: [
        { t: 'Eve dön, panonun ortasına Nazlı’nın adını yaz.', to: 'd8e', set: 'pano_nazli' },
        { t: 'Eve dön, panonun ortasına “Rıza Erk Vakfı” yaz.', to: 'd8e', set: 'pano_vakif' },
        { t: 'Eve dön, panonun ortasına telefonun fotoğrafını as.', to: 'd8e', set: 'pano_telefon' }] },

    d8e: { set: 'apartman', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Akşam sekizde Moda’daki evine giriyorsun. Daha montunu çıkarmadan Komiser arıyor.'],
      ['komiser', 'Yazınızı okudum. Katil de okudu. Bundan eminim. Bir şey soracağım ve sonra kapatacağım.', 'k4_yaz'],
      ['komiser', 'Sözünüzü tuttunuz. Bugün kimse sizden bir satır okumadı. Bu yüzden size bir şey söyleyeceğim.', 'k4_anlasma'],
      ['komiser', 'Kapıda kameraya konuşmuşsunuz. Tek cümleymiş, doğru bir cümle. Yine de bir daha olmasın.', 'v4_basina_konustun'],
      ['komiser', 'Kaptan Hayri’nin seyir defterinden perşembeden sonraki sayfa yırtılmış. Sordum. “Çay döktüm, attım” dedi. Kırk yıllık kaptan defterine çay dökmez.'],
      [N, 'Kaptan perşembe gecesi köşkteydi. Güverteyi, sürgülü kapıyı, salonun arka kapısını oradan görüyordu.'],
      ['komiser', 'Siz o gece güvertedeydiniz. Köşkte Kaptan’ı gördünüz mü? Saat kaçtı?', 'guvertede'],
      ['komiser', 'Siz o gece salondaydınız. Kaptan’ı köşkte gören biri var mı, biliyor musunuz?', 'izledin']],
      ipucu: 'Komiser bir sayfayı soruyor. Ne söylediğin, onun kime bakacağını değiştirir.',
      choices: [
        { t: '“On biri otuz sekizde köşkteydi. Telsizle bağırıyordu.”', to: 'd9', set: 'v4_kaptan_kosk', if: 'guvertede', guven: { komiser: +1 } },
        { t: '“Metin’e sorun. Motor durduğunda güvertedeydi.”', to: 'd9', set: 'v4_metine_sor' },
        { t: '“Kaptan’a bir hafta verin. Bir şey söyleyecek.”', to: 'd9', set: 'v4_kaptan_hafta', if: 'k3_hayri' }] },

    d9: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Moda’daki eski apartmanın üçüncü katında oturuyorsun; balkondan Kalamış ve Haydarpaşa görünüyor. Bütün akşam panonun başındasın.'],
      [N, 'Panonun ortasında küçük, dik harflerle bir ad var. Etrafına saatleri, dört kez katlanmış peçeteyi ve bir soru işaretini iğneliyorsun.', 'pano_nazli'],
      [N, 'Panonun ortasında bir vakıf adı var. Altına iki çizgi çekip “Nazlı biliyor muydu?” yazıyorsun.', 'pano_vakif'],
      [N, 'Panonun ortasında telefonun fotoğrafı var. Altına iki saat yazıyorsun: 23.31 ve 23.50. Aradaki on dokuz dakikayı kırmızıyla çiziyorsun.', 'pano_telefon'],
      [N, 'Ulubay Yapım kalemini panonun köşesine iğneliyorsun. Kapağındaki “Hazırlık” kelimesi ışıkta parlıyor.', 'v4_kalem'],
      [N, 'Kalemi karakolda bıraktın. Yine de “Son Vapur. Hazırlık.” yazısı aklından çıkmıyor; panonun köşesine kendi elinle yazıyorsun.', 'v4_kalem_birak'],
      [N, 'Montunun iç cebi hâlâ ağır. Bora’nın zarfını masanın çekmecesine koyup kilitliyorsun.', 'k4_bora_al'],
      [N, 'Gece yarısına on var. Kapının zili bir kez, kısa çalıyor.']],
      next: 'd10' },

    d10: { set: 'apartman', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Kapıyı aralıyorsun. Merdiven boşluğunun ışığında Nazlı duruyor, şemsiyesiz, paltosu ıslak. Elinde kahverengi, kalın bir zarf var; üstüne “Okuyucuya” yazılmış.'],
      ['nazli', 'Dosyama bakmıştın, biliyorum. Bu sefer ben veriyorum. Baştan sona, sırasıyla.', 'k1_dosya_bak'],
      ['nazli', 'Komiser’e adımı vermişsin. Yine de sana getirdim. Okuyucu bu, seçemezsin.', 'k3_hepsi'],
      ['nazli', 'Güvertede bir okuyucu istemiştim. Romanım bu. Son Vapur.', 'k3_nazli'],
      ['nazli', 'Vakfı bilmiyordum. Bunu kimse bana söylemedi. Cemal yirmi yıl boyunca bana bir kere bile bir şey söylemedi.'],
      [N, 'Son cümlede sesi kırılıyor. İlk kez. Hemen toparlanıp zarfı göğsüne bastırıyor.'],
      ['nazli', 'Bir şey daha. Cemal mektup yazamazdı. Kâğıda bağırırdı. O mühürlü zarfta ne varsa, onu Cemal yazmamıştır.']],
      soru: 'Nazlı’yı içeri alacak mısın?',
      ipucu: 'Kapıyı açarsan Nazlı sana bir cümle bırakır. Komiser’i ararsan Nazlı bunu bilir.',
      choices: [
        { t: 'Kapıyı aç: “Gelin, bir çay koyayım.”', to: 'd10a', set: 'kapiyi_actin', guven: { nazli: +1 } },
        { t: 'Kapıdan konuş, zarfı al.', to: 'd10b', set: 'kapidan_konustun' },
        { t: 'Telefonu çıkar, Komiser’i ara.', to: 'd10c', set: 'komiseri_aradin', guven: { komiser: +1, nazli: -1 } }] },

    d10a: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı içeri girip panoya bakıyor. Uzun uzun. Hiçbir şey söylemiyor; yalnızca bir raptiyeyi düzeltip tam ortasına itiyor.'],
      [N, 'Panonun köşesindeki kalemi görüyor. Eline alıp kapağındaki yazıyı okuyor ve yavaşça yerine koyuyor.', 'v4_kalem'],
      ['nazli', 'Hazırlık. Ben daha bir satır yazmadan dizinin kalemini bastırmışlar demek.', 'v4_kalem'],
      ['nazli', 'Çay istemem. Sadece romanı oku. Okuyunca bana bir cümle söyle. Bir tane.'],
      [N, 'Kapıdan çıkarken eşikte duruyor. Merdivenin ışığı sönüyor; karanlıkta sesi daha yakın geliyor.']],
      next: 'd11' },

    d10b: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Zarfı alıyorsun. Nazlı parmaklarını bir an zarfın üstünde tutuyor, sonra çekiyor.'],
      ['nazli', 'Okuyunca bana bir cümle söyle. Bir tane. Fazlasına gerek yok.'],
      [N, 'Merdivenleri iniyor. Ayak sesi hiç duyulmuyor.']],
      next: 'd11' },

    d10c: { set: 'apartman', mood: 'gergin', on: ['nazli', 'komiser'], lines: [
      [N, 'Telefonu çıkarıp Komiser’in numarasını tuşluyorsun. Nazlı ekrana bakıyor ve hafifçe gülümsüyor.'],
      ['nazli', 'Arayabilirsin. Ben de ona bir roman getirdiğimi söylerim. Okumak suç değil.'],
      ['komiser', 'Gece yarısı mı? Senaristle mi? Zarfı alın, kapıyı kapatın, sabah bana getirin. Kimse kimseye kahve yapmasın.'],
      [N, 'Nazlı zarfı eline tutuşturup merdivenleri iniyor. Bir kat aşağıda duruyor: “Okuyunca bana bir cümle söyle” diyor, sesini yükseltmeden.']],
      next: 'd11' },

    d11: { set: 'apartman', mood: 'gece', son: true, lines: [
      [N, 'Zarfın içinde daktiloyla yazılmış, sararmış sayfalar var. İlk sayfada “Son Vapur. Roman. Nazlı Erk. Babama.” yazıyor.'],
      [N, 'Kenarında kurşun kalemle, yeni yazılmış bir not var. Küçük, dik harfler.'],
      [N, '“Bu romanın son bölümünü babam yaşadı. Ben hayal ettim. Biri ise gördü. O kişi hâlâ o vapurda.”'],
      [N, 'Balkondan Karaköy’ün ışıkları görünüyor. Karşı kıyıda, polis şeridinin içinde, bir köşkün camı hâlâ yanıyor.']],
      gelecek: 'Mühürlü zarf açılacak. Ölü bir adam, büyük harflerle, sana yirmi iki yıl önceki bir geceyi anlatacak.' }
  }
};
