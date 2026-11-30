import { N } from '../_ortak.js';

// Yanlış Masa · Mini dizi · Bölüm 3: "Düğün"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun sonlarıyla (`end`) biter. Sonların hepsi aşağıdaki `sonlar`
// sözlüğündedir (index.js bunu hikâyenin `sonlar` alanına koyar); eski kısa hikâyenin dört sonu (e_dans, e_itiraf,
// e_liste, e_kac) aynı kimlik, ad, ödül ve tür ile korunur, metinleri sezona göre yeniden yazılmıştır.
//
// Mekânlar: oda (eski gazinonun kulisi, gelin odası), gazino (düğün salonu), bahce (salonun bahçesi; gece terası 'yali'
//   ışığıyla), iskele (salonun altındaki iskele).
// Ölçerler: deniz, toprak, nermin.
// Önceki bölümlerden okunan bayraklar: kina_deniz / kina_toprak / kina_kendin, ezgi_evet / ezgi_bilmem / ezgi_hayir,
//   defter, defter_yazdi, foto_sil, toprak_poz, kahve_sozu, belki, kayik, kural, ceren_soru, inkar, cerene_soyledi,
//   ceren_dost, necdet.
// Bu bölümün bayrakları: ozur / koz / ezgi_gunu, ayakkabi_deniz / ayakkabi_toprak / ayakkabi_yalniz, foto_cuzdan / foto_geri / deniz_sordu, acik_soz / saka / sonra,
//   madde4_ceren / madde4_bekle / ceren_masa, sahit / ceren_sahit, son_deniz / son_toprak / son_nermin / son_kapi,
//   takas_son / itiraf, kadraj / masa7_don, defter_ac / kendi_masam.
//
// SONLAR ve koşulları (hepsi d4b'deki son kararla başlar):
//   e_dans    İskelede İlk Dans (klasik)       iskeleye koş + deniz>=4 iken yarım simitleri martıya uzat
//   e_itiraf  Dürüstlük Krizi (komik)          iskeleye koş + "Önce ben söyleyeceğim"
//   e_kare    Son Kare (klasik, YENİ)          terasa çık (yalnızca toprak>=3 iken açık) + Toprak'ı çek
//   e_tac     Masa 7 (komik, YENİ, ödül: tac)  terasta Toprak'a teşekkür et ya da Nermin Teyze'ye "kendi masama döneceğim"
//   e_liste   Nermin Teyze'nin Defteri (sapma) Nermin Teyze'nin yanında kal + defteri 2. bölümde okumuşsan (defter) "Aç"
//   e_kac     Yanlış Zaman (buruk)             kalabalığın arasından çıkış kapısına yürü

export const cast = {};

const T = 'yali'; // gece terası

export const sonlar = {
  e_dans: { end: 'klasik', ad: 'İskelede İlk Dans', set: 'iskele', on: ['deniz'], odul: { ad: 'Yarım Simit' }, t: 'İki yarım simidi birden uzatıyorsun. Martı bir simitlere bakıyor, bir sana. Sonra kutuyu tahtaların üstüne bırakıp simitleri alıyor ve gidiyor. Bu sefer pazarlık dürüst. Yüzükler nikâh masasına otuz saniye kala yetişiyor; memur gözlüğünü yerden alıp okumaya kaldığı yerden devam ediyor. Düğün bitince Deniz seni iskelede buluyor. Cebinden peçeteyi çıkarıyor, katlarını açıyor ve başparmağını ilk kez çekiyor. “Madde 4: Eğer biri bu sözleşmeyi bozarsa, ilk bozan ben olayım.” Altında bir tarih var: nişan günü. “Sabahtan beri bozuktu” diyor. Peçeteyi ikiye yırtıyor, yarısından bir kayık katlayıp suya bırakıyor. Öbür yarısını sana veriyor; yeni maddeler için. Salondan müzik geliyor. Elini uzatıyor. Kabul ediyorsun. İkiniz de dans etmeyi bilmiyorsunuz ve bu hiç sorun olmuyor. Deniz iki kez ayağına basıyor, sen bir kez onunkine; tahtalar gıcırdıyor, ay ışığı suyun üstünde bir yol çiziyor. “Haritada bu iskele yok” diyor Deniz. “Ben ekleyeceğim.” Pazartesi sabahı telefonuna bir fotoğraf geliyor. Bir peçete. Bu sefer kayık değil, kuğu değil. İki küçük el, iç içe. Yukarıda, terasın korkuluğunda, Nermin Teyze defterine bir şey yazıyor. Altını iki kez çiziyor.' },
  e_itiraf: { end: 'komik', ad: 'Dürüstlük Krizi', set: 'iskele', on: ['deniz'], odul: { ad: 'Islak Konuşma Kâğıdı' }, t: 'Ona dönüyorsun. “Deniz, bu bir aydır...” diye başlıyorsun. Cümlenin tam ortasında martı havalanıyor ve kutuyu suya düşürüyor. Deniz bir sana bakıyor, bir suya. Sonra ceketini çıkarıp sana atıyor ve iskeleden denize atlıyor. Yeşil çoraplarıyla. Kutuyu kurtarıyor. Nikâhın geri kalanını sırılsıklam bir gömlekle yapıyor, yüzükleri titreyen ellerle tepsiye koyuyor ve bütün salon onu ayakta alkışlıyor. Gece konuşmasını yaparken cebinden ıslak bir peçete çıkarıyor. Mürekkep akmış. “Madde 4” diye okuyor; gerisi bir mavi lekeden ibaret. Bardağını sana kaldırıyor: “Ve bana hayatımın en güzel sahte ilişkisini yaşatan kişiye. Madde 4’ü suya kaptırdım. Yarın sabah yeniden yazalım mı? Bu sefer ikimiz.” Salon gülüyor. Sen gülüyorsun. Deniz’in saçından su damlıyor. Cevabını ıslak peçetenin arkasına yazıyorsun. Mürekkep hemen yayılıyor; okunmuyor. Deniz yine de okuyor gibi yapıyor, sonra kulaklarına kadar kızarıyor. Gecenin sonunda Nermin Teyze ikinize birer havlu getiriyor, havluların köşesine altın simle adlarınızı işletmiş. Ne zaman yaptırdığını kimse sormuyor. Martı ise iskelenin ucunda, kuru bir yerde, bütün düğünü izliyor.' },
  e_liste: { end: 'sapma', ad: 'Nermin Teyze’nin Defteri', set: 'gazino', mood: 'disko', on: ['nermin', 'deniz', 'toprak'], odul: { ad: 'Çöpçatan Defteri' }, t: 'Teyzen defteri açıyor. Martılar, sayfa sayfa, üç kuşak. Deniz iskeleden eli boş dönüp sayfalara bakınca duruyor: “Teyze, bu bir veri tabanı. Bununla şirket kurulur.” Toprak makinesini indirip defterin fotoğrafını çekiyor; sayfa sayfa, bütün gece. Nikâh, Nermin Teyze’nin kendi alyansı ve Deniz’in annesinin peçeteden katladığı bir yüzükle kıyılıyor. Ezgi hiç itiraz etmiyor. Altı ay sonra dördünüz bir çöpçatanlık uygulamasının ortağısınız. Adı “Yanlış Masa.” Kullanıcılar kimseyi seçmiyor; uygulama onları yanlış masaya oturtuyor. Mimar ilk kullanıcı. Dişçi ikinci. Romantik komedi bitti; yeni sezon bir girişim hikâyesi. Yüzükler mi? Martı onları hâlâ iade etmedi. Defterde onun da bir sayfası var artık. Toprak uygulamanın bütün fotoğraflarını çekiyor; hiçbir kullanıcı kendi fotoğrafını seçemiyor. Deniz her eşleşmeyi bir haritaya işliyor; harita her ay büyüyor. Nermin Teyze yönetim kurulu başkanı. Toplantılara rugan çantasıyla geliyor ve her toplantıyı aynı cümleyle bitiriyor: “Ben karışmam.”' },
  e_kac: { end: 'buruk', ad: 'Yanlış Zaman', set: 'iskele', mood: 'gece', on: [], odul: { ad: 'Cevaplanmamış Mesaj' }, t: 'Kalabalığın arasından geçip salondan çıkıyorsun. Kimse fark etmiyor; herkes teras kapısında, herkes martıda. Sahil yolunda yürürken arkandan uzun bir alkış sesi geliyor. Yüzükler bulunmuş olmalı. Eve dönüyorsun. Avucundaki kına sönmüş bir harita gibi. Gece yarısı telefonuna bir mesaj geliyor: “Yüzükleri yine bir martıda bulduk. Sen olsan daha çabuk bulurduk. Madde 4’ü sana okuyamadım. Pazartesi geldi. Deniz.” Mesajın altında bir fotoğraf var: peçeteden bir kuğu. Kanadı yamuk. Bir saat sonra bir mesaj daha: Ezgi’den. “Ayakkabımın altındaki isimler silindi. Seninki hâlâ duruyor. Gel bir gün, birlikte silelim.” Sabaha karşı bir üçüncü mesaj: Nermin Teyze’den, dört dakikalık bir sesli mesaj. Dinlemiyorsun. Henüz. Cevap yazıp yazmamak sana kalmış. Ekran kararıyor.' },
  e_kare: { end: 'klasik', ad: 'Son Kare', set: 'bahce', mood: T, on: ['toprak'], odul: { ad: 'Banyo Edilmemiş Film' }, t: 'Makineyi çeviriyorsun ve deklanşöre basıyorsun. Flaş patlıyor. Martı irkilip kutuyu bırakıyor; kutu pastanın yanına, Toprak’ın açık kollarının arasına düşüyor. Ama Toprak kutuya bakmıyor. Sana bakıyor; kadrajın içinden, üç yüz düğünden sonra ilk kez. Yüzükler nikâh masasına yetişiyor. Aşağıda Deniz iskeleden yukarı bakıyor, bir an duruyor, sonra başını sallayıp salona dönüyor; gidişi bir teşekkür gibi. Düğünden sonraki pazartesi, sözleşmenin bittiği gün, bir kafede kahve içiyorsunuz. Toprak makinesini evde bırakmış. Masaya bir film rulosu koyuyor. “İçinde tek kare var” diyor. “Benim fotoğrafım. Sen çektin. Banyo etmeyeceğim. Bazı fotoğraflar yalnızca çekildikleri için güzeldir.” Ruloyu avucuna bırakıyor. Kahveler soğuyor. Kimse fark etmiyor. Bir hafta sonra Nermin Teyze’nin aile grubuna bir fotoğraf düşüyor: kafede, iki fincan, iki el, bir film rulosu. Fotoğrafı kim çekmiş, yazmıyor. Altına teyzen yalnızca bir cümle yazıyor: “Plan B diye bir şey yoktur. Her plan A’dır.” Yüz on iki kalp.' },
  e_tac: { end: 'komik', ad: 'Masa 7', set: 'gazino', mood: 'disko', on: ['nermin', 'ezgi', 'ceren'], odul: { ad: 'Bekârlar Masası Tacı', aks: 'tac' }, t: 'Masa 7’ye dönüp oturuyorsun. Masa boş; herkes martının peşinde. Kalp biçimli aranjmanın önünde tek başına bir limonata içiyorsun. Tam o anda martı terastan salona süzülüyor, avizenin çevresinde bir tur atıyor ve kutuyu tam Masa 7’nin ortasına, çiçekten kalbin içine bırakıyor. Sonra senin tabağındaki böreği alıp gidiyor. Adil bir takas. Yüzükleri nikâh masasına sen götürüyorsun; salon ayakta. Gecenin geri kalanında Masa 7 düğünün en kalabalık masası: mimar peçetelere bina çiziyor, dişçi herkesin gülüşünü puanlıyor, Ceren ile bebek aynı ekmek kabuğunu paylaşıyor. Gelin buketi atıldığında kimseye bakmadan yakalıyorsun. Ezgi saçındaki küçük tacı çıkarıp senin başına koyuyor: “Masa 7’nin başına.” Nermin Teyze defterini açıp senin sayfana yeni bir satır yazıyor: “Plan: Kendisi.” Altını iki kez çiziyor. Gece yarısı orkestra son şarkıyı çalarken Masa 7 halayın başında. Mendili sen sallıyorsun; doğru yöne. Arkanda dişçi, mimar, dayı oğlu, Ceren ve bebeğin mama sandalyesini iten bir garson. Ertesi sabah oturma planı çöpe gidiyor. Ama biri “Masa 7” kartını kesip saklıyor. Sen.' }
};

export const bolum3 = {
  start: 'd0',
  nodes: {
    d0: { set: 'oda', bolum: 'Bölüm 3 · Düğün', on: ['ezgi'], lines: [
      [N, 'Düğün sabahı. Kına gecesinden beri Deniz’den tek bir peçete gelmedi.'],
      [N, 'Saat dokuzda telefonuna baktın. Onda. On birde. Akşam dokuzda gelen fotoğraflar bir ay sürmüştü; şimdi ekran boş ve sen o boşluğu ezbere biliyorsun.'],
      [N, 'Kına gecesinin sonu hâlâ gözünün önünde. Perde karardıktan sonra kimse bir şey söylemedi. Akordeoncu sazını kılıfına koydu. Mimar buketi bir sandalyeye bıraktı. Nermin Teyze tepsiyi yerden almadan köşke çıktı.'],
      [N, 'Deniz kınalı ellerini cebine sokup Bora’yla birlikte gitti. Giderken döndü. Bir şey söyleyecekti. Söylemedi. Başparmağı hâlâ turuncuydu.'],
      [N, 'Avucuna bakıyorsun. Kına iki günde solmuş ama Deniz’in çizdiği küçük daire ve ortasındaki nokta hâlâ orada. “Buradasınız.” Peki o nerede?', 'kina_deniz'],
      [N, 'Avucuna bakıyorsun. Toprak’ın çizdiği ufuk çizgisi hâlâ orada, biraz solmuş. Bir fotoğrafçının fırça darbesi. Ufkun öbür yanında ne var?', 'kina_toprak'],
      [N, 'Avucuna bakıyorsun. Kendi sürdüğün kına düzensiz, kenarları taşmış ama tamamen senin. Kimse sana bunu nasıl yapacağını göstermedi.', 'kina_kendin'],
      [N, 'Düğün salonu Boğaz kıyısında eski bir gazino. Yarım yüzyıl önce burada şarkıcılar sahneye çıkarmış. Gelin odası olarak kullanılan küçük bir kulis var; aynasının çevresinde ampuller, duvarında soluk afişler.'],
      [N, 'Ezgi gelinliğiyle aynanın önünde. Gelinlik sade, beyaz, kolları dantel. Saçında küçük, parlak bir taç. Bu sefer düğmesi yok; fermuarı var. Fermuar da yerinde.'],
      [N, 'Seni aynada görünce dönmüyor. Aynadan konuşuyor. Ezgi önemli şeyleri hep aynadan söyler; yüzüne bakarak söylerse ağlayacağını bilir.'],
      ['ezgi', 'Konuşmamız lazım ve konuşmamamız lazım. Bugün benim düğünüm. Bu yüzden konuşacağız ama kısa. Sonra herkes ne yaparsa yapsın.'],
      ['ezgi', 'Kınada bana “evet” dedin. Perdede “pazartesi” yazıyordu. Ben sana inanıyorum. Perdeye değil.', 'ezgi_evet'],
      ['ezgi', 'Kınada bana “bilmiyorum” dedin. Perdeden sonra ben de bilmiyorum. Ama bilmediğini bildiğin için seviyorum seni.', 'ezgi_bilmem'],
      ['ezgi', 'Kınada bana annemden kurtulmak için yaptığını söyledin. İnanmadım. Hâlâ inanmıyorum. Yüzün o gece başka bir şey söylüyordu.', 'ezgi_hayir'],
      [N, 'Ezgi aynanın çevresindeki ampullerden birine dokunuyor. Ampul yanıp sönüyor. “Elli yıl önce burada biri sahneye çıkmadan önce bu aynaya bakmış” diyor. “Kalbi küt küt atarak. Benim gibi.”'],
      [N, 'Elini tutuyorsun. Avucundaki kına Ezgi’nin dantel eldiveninin üstünde turuncu bir gölge bırakıyor. Ezgi bakıp gülümsüyor; silmiyor.'],
      [N, 'Kulisin kapısının altından salonun sesleri sızıyor. Garsonların tabak sesi, bir çocuğun koşuşu, bir mikrofonun denenmesi. Düğünlerin sabahı hep aynı sesle başlar; sanki bir orkestra akort yapıyormuş gibi.'],
      [N, 'Kapı tıklanıyor. Bir kez. Bu, Nermin Teyze’nin kapı çalışı değil; teyzen kapıları çalmaz, açar. Kapı yavaşça aralanıyor ve teyzen içeri giriyor.'],
      [N, 'Topuzu her zamankinden alçak. Rugan çanta kolunda değil, elinde, sanki taşıması ağırlaşmış. İki gündür ilk kez seninle aynı odada.'],
      [N, 'Bir şey söylemiyor. Nermin Teyze’nin bir şey söylememesi, Boğaz’ın akmaması gibi bir şey. Ezgi bile aynadan dönüp annesine bakıyor.'],
      [N, 'Teyzen çantasından bordo kapaklı defteri çıkarıyor. Bir sayfa kıvrılmış. Senin sayfan. En altta, senin el yazınla bir satır: “Plan B: Gerek yok.”', 'defter_yazdi'],
      ['nermin', 'Bunu sen mi yazdın, yoksa defter kendi kendine mi akıllandı?', 'defter_yazdi'],
      [N, 'Teyzen defteri açmıyor. Sadece elinde tutuyor, kapağını başparmağıyla okşuyor. Gözleri sende.', '!defter_yazdi'],
      ['nermin', 'Kırk yıldır insanları masalara oturtuyorum. İlk kez biri benim masamı ters çevirdi. Sen. Hem de bir peçeteyle.'],
      [N, 'Sesi kızgın değil. Kırgın da değil. Daha çok, bir oyunu kaybedip kuralları yeniden okuyan birinin sesi. Ne diyeceksin?']],
      ipucu: 'Teyzen ilk kez senden bir şey bekliyor. Ona ne verirsen, bu gece sana aynısıyla dönecek.',
      choices: [
        { t: '“Özür dilerim teyze. Seni kandırdık.”', to: 'd0b', set: 'ozur', guven: { nermin: +1 } },
        { t: '“Sen de yüzükleri sakladın teyze. Martıyı hesaba katmadan.”', to: 'd0b', set: 'koz', toast: 'Ezgi kahkahayı bastı.' },
        { t: 'Ezgi’nin duvağını düzelt: “Bugün Ezgi’nin günü. Biz sonra konuşuruz.”', to: 'd0b', set: 'ezgi_gunu', toast: 'Ezgi elini sıktı.' }] },

    d0b: { set: 'oda', on: ['ezgi'], lines: [
      [N, 'Teyzen bir süre sana bakıyor. Sonra defteri çantasına koyuyor. “Kandırdığınız için değil” diyor, “söylemediğiniz için kızdım. Ben söylenen yalanı severim. Söylenmeyeni sevmem.” Yanağını uzatıyor. Öpüyorsun.', 'ozur'],
      [N, 'Ezgi kahkahayı basıyor. Teyzen önce kızarıyor, sonra kaşlarını kaldırıyor, sonra dudağının kenarı kıpırdıyor. “Martı” diyor, “kariyerimdeki tek leke.” Çantasını koluna geri takıyor; ağırlığı geçmiş gibi.', 'koz'],
      [N, 'Duvağı düzeltiyorsun. Ezgi elini sıkıyor. Teyzen ikinize bakıyor, sonra bir şey söylemeden çıkıyor. Kapıyı bu sefer çarpıyor. Ezgi gülümsüyor: “İyiye işaret. Kapıyı çarpıyorsa annem kendine geldi.”', 'ezgi_gunu'],
      [N, 'Ezgi gelinlik ayakkabılarından birini çıkarıp sana uzatıyor. Beyaz saten, ince topuklu. Altı çevrildiğinde tabanında tükenmez kalemle yazılmış isimler görünüyor.'],
      ['ezgi', 'Gelenek. Bekâr arkadaşların adı ayakkabının altına yazılır. Gece boyunca kimin adı önce silinirse, o evlenir. Annem dün gece yazmış. Bak, kimleri yazmış.'],
      [N, 'Tabanda, Nermin Teyze’nin yuvarlak el yazısıyla isimler: Ceren. Mimar. Dişçi. Dayı oğlu. Toprak. Deniz. Bir de en ortada, bir kalbin içinde, senin adın yok. Kalp boş.'],
      ['ezgi', 'Senin adını yazmamış. Kalbi çizmiş, içini boş bırakmış. Annem ilk kez birinin adını yazmaya korkmuş. Kalemi ben sana veriyorum.'],
      [N, 'Ezgi’nin tükenmez kalemi elinde. Mavi, ucu biraz kurumuş. Kalbin içi boş. Kalbin bir yanında Deniz’in adı, öbür yanında Toprak’ın adı. Teyzen bunu da mı hesapladı?'],
      [N, 'Ezgi bir ayağı çıplak, gelinliğinin eteğini tutmuş, bekliyor. Dışarıdan orkestranın akort sesleri geliyor. Kalbin içine ne yazacaksın?']],
      ipucu: 'Gelin ayakkabısının altındaki yazı gece boyunca dans pistinde silinecek. Hangi isimle yan yana silineceğini sen seçiyorsun.',
      choices: [
        { t: 'Adını kalbin içine, Deniz’in adına yakın yaz', to: 'd1', set: 'ayakkabi_deniz', guven: { deniz: +1 } },
        { t: 'Adını kalbin içine, Toprak’ın adına yakın yaz', to: 'd1', set: 'ayakkabi_toprak', guven: { toprak: +1 } },
        { t: 'Adını kalbin tam ortasına, tek başına yaz', to: 'd1', set: 'ayakkabi_yalniz', guven: { nermin: +1 } }] },

    d1: { set: 'gazino', on: ['toprak'], lines: [
      [N, 'Adını Deniz’in adının hemen yanına yazıyorsun. Mürekkep kalbin çizgisine değiyor. Ezgi ayakkabıya bakıp tek kelime söylüyor: “Nihayet.”', 'ayakkabi_deniz'],
      [N, 'Adını Toprak’ın adının yanına yazıyorsun. Ezgi kaşlarını kaldırıyor, sonra gülümsüyor. “Fotoğrafçı” diyor. “Annem bunu görünce bayılacak. Plan B’si tuttu sanacak.”', 'ayakkabi_toprak'],
      [N, 'Adını kalbin tam ortasına, tek başına, büyük harflerle yazıyorsun. Ezgi ayakkabıyı alıp uzun uzun bakıyor. “Bu en zoru” diyor. “Bunu silmek için çok dans etmem lazım.”', 'ayakkabi_yalniz'],
      [N, 'Salon öğleden sonra boş ve yankılı. Garsonlar masaları kuruyor. Tavandaki eski avizenin kristalleri tek tek silinmiş; her biri yere küçük bir gökkuşağı düşürüyor. Sahnenin önünde bir dans pisti, pistin önünde nikâh masası.'],
      [N, 'Girişte yine bir şövale. Yine bir oturma planı. Parmağını isimlerin üstünde gezdirmene gerek yok; nereye bakacağını biliyorsun.'],
      [N, '“Masa 7: Bekârlar.” Bu sefer kırmızı keçeli kalemle değil, mavi tükenmezle. Altına sonradan eklenmiş, küçük harflerle bir not: “ve sahte sevgililer.”'],
      [N, 'Masa 7’nin listesi uzun: mimar, dişçi, dayı oğlu, mama sandalyesindeki bebek. İki isim yan yana: seninki ve Deniz’inki. Bir de en sonda üçüncü bir isim: Ceren.'],
      [N, 'Teyzen planı değiştirmemiş. Ya da değiştirmiş, sonra geri almış. Hangisi daha kötü, bilemiyorsun.'],
      [N, 'Garsonlardan biri seni tanıyor. Nişandaki börek garsonu. “Siz organizasyondan değil miydiniz?” diye soruyor. “Bu akşam kim yönetiyor?” Cevap vermeden önce Masa 7’nin peçetelerini düzeltmiş buluyorsun kendini.', 'organizator'],
      [N, 'Nikâh masasının üstünde bir tepsi, tepsinin üstünde kadife bir yastık. Yüzükler henüz orada değil. Bu sefer kimin cebinde olduğunu herkes biliyor. Herkes de ona göre dua ediyor.'],
      [N, 'Arkandan tanıdık bir deklanşör sesi. Döndüğünde Toprak orada. Fötr, iki makine ve elinde kahverengi bir zarf.'],
      ['toprak', 'Kınadan sonra uyumadım. Karanlık odada sabahladım. Sana bir şey getirdim. Bir de bir özür.'],
      ['toprak', 'Ceren’e bütün dosyaları ben verdim. Filmden taradıklarımı ayırmadım. Peçeteyi o gece perdede görünce midem düştü. Objektif yalan söylemez ama fotoğrafçı dikkatsiz olabilir.'],
      [N, 'Gözlerinin altı mor. Gömleği dünkü gömlek değil ama ütüsüz. Fötrünü çıkarıp göğsüne bastırıyor; bir özür dileyenin, bir de cenazedeki birinin yaptığı gibi.'],
      ['toprak', 'Ceren’i suçlama. O sadece bir klasör açtı. Klasörü ben doldurdum. Üç yüz düğünde ilk kez bir kareyi çekmemem gerekiyordu. Çektim.'],
      [N, 'Zarfı uzatıyor. İçinde siyah beyaz, filmden basılmış, kenarları beyaz bir fotoğraf. Kına gecesi. Yansıtıcının gümüşünde ikinizin yüzü, kıvrılmış ve küçülmüş, aynı yüzeyde. Köşesinde kurşun kalemle: “Aynı anda.”'],
      [N, 'Zarfın dibinde bir fotoğraf daha var. Nişan sabahı, oturma planının önünde sen. Silmesini istediğin kare. Köşesinde: “Rulonun en iyisi.”', 'foto_sil'],
      [N, 'Zarfın dibinde bir fotoğraf daha var. Nişan sabahı, pasta büfesinin yanında gülen sen. Köşesinde: “Bir sır.”', 'toprak_poz'],
      ['toprak', 'Kahve sözün hâlâ geçerli mi bilmiyorum. Geçerli değilse de bu fotoğraf senin.', 'kahve_sozu'],
      ['toprak', '“Belki” demiştin. Ben belkiyi severim. İçinde her şey var.', 'belki'],
      ['toprak', 'Sözleşmen bugün bitiyor. Bunu bilmeni istedim, o kadar. Gerisi senin.', '!kahve_sozu'],
      [N, 'Fotoğrafa uzun uzun bakıyorsun. İkinizin yüzü gümüşün içinde, çarpık ve aynı. Toprak bakışını takip ediyor ama bir şey söylemiyor. Bekliyor; bir kareyi bekler gibi.'],
      [N, 'Salonun kapısında bir kıpırtı. Lacivert bir ceket görünüp hemen kayboluyor. Toprak da görüyor. Fotoğraf hâlâ elinde. Ne yapacaksın?']],
      ipucu: 'Toprak’ın fotoğrafı bir kapı. Cüzdanına koyarsan açık kalır; geri verirsen aralık kalır.',
      choices: [
        { t: 'Fotoğrafı cüzdanına koy: “Kahve hâlâ geçerli.”', to: 'd2', set: 'foto_cuzdan', guven: { toprak: +1 } },
        { t: 'Fotoğrafı ona geri ver: “Bunu sen sakla. Albümüne koy.”', to: 'd2', set: 'foto_geri', toast: 'Toprak fotoğrafı göğüs cebine koydu.' },
        { t: '“Teşekkür ederim. Deniz’i gördün mü? Az önce kapıdaydı.”', to: 'd2', set: 'deniz_sordu', guven: { deniz: +1, toprak: -1 } }] },

    d2: { set: 'bahce', on: ['deniz'], lines: [
      [N, 'Toprak gülümsüyor; ilk kez makinesini kaldırmadan. “Bu sefer ben de kadraja girerim” diyor. “Sonra.”', 'foto_cuzdan'],
      [N, 'Toprak fotoğrafı alıp göğüs cebine, kalbinin üstüne koyuyor. “Albüm kalın olacak demiştim” diyor. “Bu sayfa boş kalsın.”', 'foto_geri'],
      [N, 'Toprak başıyla bahçe kapısını gösteriyor. “Orada” diyor. “Yarım saattir aynı üç kartı okuyor. Birini ezberledi bile, ağaca okuyor.” Sesinde kırgınlık yok. Belki biraz.', 'deniz_sordu'],
      [N, 'Salonun bahçesi denize iniyor. Çakıllı bir yol, iki sıra zakkum, ucunda bir iskele. Öğleden sonra güneşi suyun üstünde kırılıyor.'],
      [N, 'Deniz bir zakkumun dibinde, sırtı sana dönük. Elinde üç küçük kart. Kartlar nişandakiler değil; yeni, bembeyaz. Ama kenarları şimdiden yumuşamış.'],
      [N, 'Zakkumların arasından bir arı geçiyor, Deniz’in kulağının dibinde dönüyor. Deniz farkında değil. Bütün dikkati elindeki kartlarda; dudakları kıpırdıyor, sesi yok.'],
      [N, 'Takım elbisesi lacivert. Kravatı lacivert. Paçasının altından yeşil bir çorap görünüyor.'],
      ['deniz', '“Bora ile Ezgi’nin hikâyesi bir haritadır. Bir haritada...” Hayır. Haritayı bıraktım. Herkes haritadan sıkıldı. “Bora ile Ezgi’nin hikâyesi...”'],
      [N, 'Kartı ters çevirip arkasına bir şey karalıyor, sonra üstünü çiziyor. Bir daha yazıyor. Bir daha çiziyor. Kartın arkası artık bir haritaya benziyor; her yolu kapalı bir harita.'],
      [N, 'Çakılların üstünde adımını duyunca susuyor. Dönmüyor. Kartları göğsüne bastırıyor.'],
      ['deniz', 'Biliyorum, sensin. Kına gecesinden beri ayak seslerini tanıyorum. Bu da sözleşmede yoktu.'],
      ['deniz', 'Sana peçete yollamadım. Kınadan sonra katlamaya oturdum. Bir kuğu çıktı. Annemin dediği kuğu. Yollamadım.'],
      [N, 'Cebinden bir peçete çıkarıyor. Bir kuğu. Kusurlu; boynu fazla kalın, kanadının biri yamuk. Ama kuğu.'],
      ['deniz', 'İskelede kayığı birlikte suya bırakmıştık. O gece eve dönerken kayığın nereye gittiğini düşündüm. Haritacı hastalığı. Bilmediğim bir yere gitmesine dayanamıyorum.', 'kayik'],
      ['deniz', 'İskelede bana kuralları hatırlatmıştın. Haklıydın. Kuralları ilk bozan bendim. Hem de ilk günden.', 'kural'],
      ['deniz', 'İskelede bana Ceren’i sormuştun. Dün akşam ona yazdım. Teşekkür ettim. O şaşırdı. Ben de.', 'ceren_soru'],
      [N, 'Bahçenin ucundan Nermin Teyze’nin sesi geliyor; birilerine masa numarası söylüyor. Deniz sesi duyunca kuğuyu cebine geri sokuyor.'],
      [N, 'Kuğuyu avucunda tutuyor. Sıkmıyor. Annesinin sözü aklına gelmiş gibi parmaklarını gevşetiyor. Kuğunun yamuk kanadı rüzgârda bir kez kıpırdıyor.'],
      ['deniz', 'Kına gecesinde ekrana bakarken herkes Madde 1’i okudu. Ben kendi başparmağıma baktım. Bir ay boyunca cebimde taşıdığım şeyin üstünde benim parmağım vardı. Ne komik, değil mi?'],
      ['deniz', 'Perdede gördüğün o satır. Madde 4. Onu sana pazartesiden önce söyleyecektim. Bugün pazar. Ama önce sen bir şey söyle. Bu sözleşme senin için ne?'],
      [N, 'Sonunda dönüyor. Gözleri kızarmış; uykusuzluktan mı, başka bir şeyden mi, bilemiyorsun. Kartlardan biri elinden kayıp çakılların üstüne düşüyor. Kartta tek kelime yazıyor: “Söyle.” Ne söyleyeceksin?']],
      ipucu: 'Deniz’in kapısı ilk kez ardına kadar açık. Ne kadar içeri girersen, o da o kadar dışarı çıkacak.',
      choices: [
        { t: '“Sözleşme bitti, Deniz. Ama ben bitmedim.”', to: 'd2b', set: 'acik_soz', guven: { deniz: +2 } },
        { t: '“Sözleşmenin cezai şartı vardı, unuttun mu? Bir dans.”', to: 'd2b', set: 'saka', guven: { deniz: +1 } },
        { t: '“Düğün bitsin. Sonra konuşuruz.”', to: 'd2b', set: 'sonra', guven: { deniz: -1 }, toast: 'Deniz kartı yerden almadı.' }] },

    d2b: { set: 'bahce', on: [], lines: [
      [N, 'Deniz bir an hiçbir şey söylemiyor. Sonra kuğuyu cebinden çıkarıp senin cebine koyuyor, simidin yanına. “Madde 4’ü bu gece duyacaksın” diyor. “Ben okuyacağım. Yüksek sesle.”', 'acik_soz'],
      [N, 'Deniz gülüyor. Bir ayın gülüşü bir anda. “Cezai şart” diyor. “Hukukçu musun sen?” Kartı yerden alıp cebine koyuyor. Elini bir an elinin üstüne koyuyor; kınanın izinin üstüne.', 'saka'],
      [N, 'Deniz başını sallıyor. “Tamam” diyor. Kartı yerden almıyor. Rüzgâr kartı zakkumların arasına sürüklüyor. “Söyle” yazan kart bir dala takılı kalıyor.', 'sonra'],
      [N, 'Deniz salona dönüyor. Sen bahçede kalıyorsun. Zakkumların arasındaki yol seni salonun arka kapısına, mutfağın önündeki uzun bir masaya getiriyor.'],
      [N, 'Masada gümüş saçlı, ufak tefek bir kadın oturuyor. Önünde bir yığın beyaz peçete. Bir peçete alıyor, katlıyor, bir kuğu koyuyor. Bir peçete daha. Bir kuğu daha. Masada şimdiden yüzlerce kuğu var.'],
      [N, 'Saadet Hanım. Deniz’in annesi. Gözlükleri boynundaki zincirde sallanıyor. Seni görünce elindeki peçeteyi bırakmıyor; yalnızca başıyla karşısındaki sandalyeyi gösteriyor.'],
      [N, '“Bu gece her masaya bir kuğu” diyor. “Gelinin isteği. Kötü günler için değil. Kötü günler geride kalsın diye.” Bir peçeteyi sana uzatıyor. “Sen de bir tane yap.”'],
      [N, 'Deniyorsun. Önce ikiye, sonra köşelerden. Peçete kuğuya benzemiyor. Bir ördeğe benziyor. Ya da yorgun bir martıya. Saadet Hanım gülüyor; gülüşü oğlununki gibi, kısa ve burnundan.'],
      [N, '“Oğlum da ilk seferde martı yapmıştı” diyor. “Yedi yaşındaydı. Ağlamıştı. Ben de ona, her kuğu önce bir martıdır, dedim. Sonra öğrenir.”'],
      [N, 'Elini senin elinin üstüne koyup peçetenin son katını birlikte yapıyorsunuz. Kuğunun boynu kalkıyor. Biraz kalın, biraz yamuk. Ama kuğu.'],
      [N, '“Sıkı tutma demiştim” diyor Saadet Hanım. “Peçeteyi. Sıkı tutarsan buruşur. Gevşek tutarsan uçar. İkisinin arası var. Onu bulana kadar katlarsın.”'],
      [N, 'Mutfaktan bir garson başını uzatıp kuğuları sayıyor. “Yüz on iki” diyor. “Bir tane fazla.” Saadet Hanım sana bakıp gülümsüyor. “Fazla olan iyi” diyor. “Bir masa daha kurulur.”'],
      [N, 'Kuğuyu kuğuların arasına bırakıyor. Hangisinin seninki olduğunu artık bilmiyorsun. Saadet Hanım biliyor. Salondan orkestranın ilk notaları geliyor. Akşam mı oldu?']],
      next: 'd3' },

    d3: { set: 'gazino', on: ['ceren'], lines: [
      [N, 'Akşam iniyor. Salon dolmaya başlıyor. Avizenin ampulleri yanıyor; kristaller şimdi turuncu. Orkestra sahnede saz akort ediyor. Garsonlar tepsilerle dans pistinin çevresinde dolanıyor.'],
      [N, 'Her masada bir peçete kuğu var. Saadet Hanım’ın yüz on iki kuğusu, avizenin ışığında beyaz bir sürü gibi. Hangisinin seninki olduğunu arıyorsun. Bulamıyorsun. Belki de bulmamak daha iyi.'],
      [N, 'Masa 7’ye oturuyorsun. Mimar seni görünce gülümsüyor; bu sefer telefonunda bina yok. Dişçi elini sıkıyor, dişleri ışıl ışıl. Bebek mama sandalyesinde bir ekmek kabuğunu kemiriyor.'],
      [N, 'Masanın ortasında yine kalp biçimli bir aranjman. Nişandakinin aynısı; çiçekçi aynı, kalp aynı, kurdele aynı. Teyzen bir şeyi beğendiyse ikinci kez sipariş eder.'],
      [N, 'Dişçi peçetesini açarken içinden bir kuğu çıkıyor. Kuğuyu bir süre inceliyor, sonra sana dönüp ciddiyetle soruyor: “Bu kuğunun dişleri olsaydı, sizce nasıl olurdu?” Cevap vermene gerek kalmıyor; mimar söze giriyor.'],
      [N, 'Mimar kuğunun bir yapı olarak kusursuz olduğunu, yük dağılımının tam bir köprü gibi çalıştığını anlatıyor. Bebek kuğuyu alıp ağzına götürüyor. Masa 7’nin bütün bilimsel tartışması bir anda sona eriyor.'],
      [N, 'Masanın öbür ucunda, kırmızı değil lacivert bir elbiseyle Ceren oturuyor. Önünde dokunulmamış bir limonata.'],
      [N, 'Ceren seni görünce bakışlarını kaçırmıyor. Dimdik bakıyor. Kına gecesinde mikrofona “Pazartesiye kadar” diyen sesi hâlâ kulaklarında.', 'inkar'],
      [N, 'Ceren seni görünce başını eğiyor. Kına gecesinde “Ben açmadım” diyen sesi hâlâ kulaklarında. Galiba doğruydu.', 'cerene_soyledi'],
      [N, 'Ceren seni görünce gülümsemeye çalışıyor. Kına gecesinde “Bu sevmek değil, değil mi?” diye sorduğu an aranızda bir köprü gibi duruyor.', 'ceren_dost'],
      [N, 'Ceren’in bileğinde ince bir altın bilezik var. Onu çevirip duruyor. Bilezik nişanda da vardı, kınada da. Sonradan öğreniyorsun: Deniz’in ona aldığı tek doğum günü hediyesi. Üçüncü yıl, unutmadığı tek yıl.'],
      ['ceren', 'Konuşabilir miyiz? Masa 7’de konuşulacak bir şey değil. Ama Masa 7 artık bizim masamız.'],
      [N, 'Masadan kalkıp eski sahnenin yanındaki karanlık köşeye geçiyorsunuz. Duvarda soluk bir afiş: altmışlardan bir şarkıcı, saçları kabarık, mikrofonu kalbine bastırmış.'],
      ['ceren', 'O gösteriyi ben hazırladım. Peçeteyi ben koydum. Sonra çıkarmaya karar verdim. Sonra yine koydum. Sonra bilgisayar dondu ve karar benden çıktı.'],
      ['ceren', 'Biliyor musun, Toprak’ın dosyasında o fotoğrafın kırpılmamış hâli de var. Deniz’in başparmağı yok. Madde 4’ün tamamı okunuyor.'],
      [N, 'Afişteki şarkıcının yüzüne bakıyor. “Bu kadın da sahneye çıkmadan önce ağlarmış” diyor. “Garsonlardan biri anlattı. Sonra çıkar, en neşeli şarkıyı söylermiş.” Gülümsüyor. “Ben ağlamayı bitirdim. Şarkıya geçiyorum.”'],
      [N, 'Bunu söylerken telefonunu çıkarıyor. Ekran kararık. Bir tuşa basarsa açılacak. Parmağı tuşun üstünde, kınadaki gibi.'],
      ['ceren', 'Söylememi ister misin? Ne yazdığını. Benim için bir şey değişmez artık. Ama senin için belki değişir.']],
      ipucu: 'Bir sırrı başkasından öğrenmek de bir yoldur. Ama sırrın sahibi bunu bilirse yol değişir.',
      choices: [
        { t: '“Söyle.”', to: 'd3b', set: 'madde4_ceren', toast: 'Ceren telefonun ekranını açtı.' },
        { t: '“Hayır. Onun ağzından duymak istiyorum.”', to: 'd3b', set: 'madde4_bekle', guven: { deniz: +1 } },
        { t: 'Telefonu nazikçe kapat: “Gel, Masa 7’ye dönelim. İkimiz de bu düğünde fazlayız.”', to: 'd3b', set: 'ceren_masa', guven: { nermin: +1 } }] },

    d3b: { set: 'gazino', on: ['nermin', 'ceren?ceren_masa'], lines: [
      [N, 'Ceren ekranı açıp okuyor. Yüksek sesle değil; yalnızca senin duyacağın kadar. “Madde 4: Eğer biri bu sözleşmeyi bozarsa...” Duruyor. “Gerisini o söylesin” diyor. “Bu kadarı benim borcumdu.”', 'madde4_ceren'],
      [N, 'Ceren telefonu yavaşça kapatıyor. “Doğru” diyor. “Ben de onun ağzından duymak isterdim. Ama bana hiç böyle bir şey yazmadı.” Gülüyor; bu sefer gerçekten.', 'madde4_bekle'],
      [N, 'Telefonunu kapatıp elini tutuyorsun. Ceren bir an şaşırıyor, sonra elini çekmiyor. Masa 7’ye birlikte dönüyorsunuz. Mimar ikinize birer limonata dolduruyor.', 'ceren_masa'],
      [N, 'Sahnede bir mikrofon cızırtısı. Bütün salon aynı anda irkiliyor; bu sesi bir ay önce bir bahçede duymuştunuz.'],
      [N, 'Nermin Teyze sahnede. Mikrofonu iki eliyle, bir ödül gecesinin sunucusu gibi tutuyor. Ama bu sefer topuzu alçak, sesi alçak, gözleri bir noktada değil.'],
      ['nermin', 'Sevgili misafirler. Kısa konuşacağım. Ben kısa konuşmayı bilmem ama deneyeceğim.'],
      ['nermin', 'Bu gece kimseyi kimseyle tanıştırmayacağım. Kimsenin burcuna bakmayacağım. Kimsenin annesinin huyunu sormayacağım. Bir saat boyunca. Söz.'],
      [N, 'Salon gülüyor. Masa 7’de dişçi saatine bakıp kronometreyi başlatıyor. Mimar ona dirsek atıyor.'],
      ['nermin', 'Kırk yıldır insanları masalara oturtuyorum. Bazen doğru masaya, çoğu zaman yanlış masaya. Bugün öğrendim ki yanlış masa diye bir şey yokmuş. Sadece yanlış zaman varmış.'],
      [N, 'Bunu söylerken sana bakıyor. Sonra Deniz’e. Sonra Toprak’a. Sonra kimseye. Mikrofonu indirip bir an duruyor.'],
      ['nermin', 'Ezgi’m, Bora’m. Sizi ben oturtmadım aslında. Siz kendiniz oturdunuz. Ben sadece sandalyeyi çektim. Mutlu olun. Bitti. Bir saat başladı.'],
      [N, 'Saadet Hanım ön masada mendilini gözüne bastırıyor. Ezgi kulisin kapısının aralığından bakıyor; duvağı kapının kenarından taşmış. Toprak bu konuşmayı çekmiyor. Makinesi göğsünde, kolları kavuşuk.'],
      [N, 'Salon alkışlıyor. Teyzen sahneden inerken topuğu basamağa takılıyor. Onu tutan ilk el Deniz’in eli. İkincisi Toprak’ınki. Teyzen ikisine birden bakıyor, sonra başını sallıyor; sanki bir şeyi kendi kendine onaylıyor.'],
      [N, 'Masa 7’ye dönerken teyzen yanından geçiyor ve fısıldıyor: “Bir saat dedim. Bir saat sonra yine başlarım.” Gülüyor musun?']],
      next: 'd4' },

    d4: { set: 'gazino', on: ['ezgi', 'deniz', 'nermin'], lines: [
      [N, 'Orkestra susuyor. Işıklar kısılıyor. Kapı açılıyor ve Ezgi, Bora’nın koluna girmiş, salona giriyor. Salon ayağa kalkıyor.'],
      [N, 'Ezgi’nin gelinliğinin eteği pistin parkesinde hışırdıyor. Bora’nın eli titriyor; Ezgi onu sıkıca tutuyor, sanki düşecek olan damatmış gibi. Avizenin bütün kristalleri aynı anda parlıyor.'],
      [N, 'Masa 7’nin yanından geçerken Ezgi bir an duruyor ve sana göz kırpıyor. Ayakkabısının altındaki isimleri hatırlatır gibi. Sonra yürümeye devam ediyor.'],
      [N, 'Nikâh masasında yaşlı bir nikâh memuru oturuyor. Gözlükleri burnunun ucunda, önünde kalın bir defter. Bu düğünde herkesin bir defteri var.'],
      [N, 'Şahitler yerini alıyor. Damadın şahidi Deniz. Lacivert, yeşil çoraplı, bir eli sürekli göğüs cebinin üstünde. Gelinin şahidi ise yok.'],
      [N, 'Ceren’in sandalyesi boş, çünkü Ceren Masa 7’de, senin yanında oturuyor ve nikâhın başladığını yeni fark ediyor.', 'ceren_masa'],
      [N, 'Ceren’in sandalyesi boş. Kulisten burnunu çeken birinin sesi geliyor. Maskarası akmış; yeniden çekiyor olmalı.', '!ceren_masa'],
      [N, 'Bora masaya oturmadan önce Deniz’e dönüp göğüs cebini gösteriyor. Deniz cebine dokunuyor. Başparmağıyla işaret veriyor. Yüzükler orada. Bora rahat bir nefes alıyor. Salon da.'],
      [N, 'Nikâh memuru gözlüğünün üstünden salona bakıyor. “Gelinin şahidi?” diye soruyor. Ezgi salonu tarıyor. Gözleri Masa 7’de duruyor. Sende.'],
      ['ezgi', 'Sen. Gel. Lütfen. Ben düğmesini diktiğin kişiyim. Şahidim ol.'],
      [N, 'Salon sana dönüyor. Nermin Teyze ön masada, mendili elinde. Deniz nikâh masasının öbür ucunda, sana bakıyor. Teyzen bunu planlamadı. Bu sefer masa kendiliğinden kuruluyor.'],
      [N, 'Kulisin kapısı aralık. Ceren her an çıkabilir. Ya da kalemi sen alırsın. Ne yapacaksın?']],
      ipucu: 'Nikâh masasının bir ucunda Deniz var. Öbür ucuna kim oturursa, bu gecenin geri kalanında onun yanında olacak.',
      choices: [
        { t: 'Masaya yürü ve gelinin şahidi ol', to: 'd4b', set: 'sahit', guven: { deniz: +1, nermin: +1 } },
        { t: '“Ceren gelsin. Bu onun yeri.”', to: 'd4b', set: 'ceren_sahit', toast: 'Ezgi başını salladı. Gururla.' }] },

    d4b: { set: 'gazino', on: ['deniz', 'nermin', 'toprak'], lines: [
      [N, 'Masaya yürüyorsun. Kalemi alıyorsun. Deniz’in karşısına oturuyorsun. Masa dar; dizleriniz neredeyse değiyor. Deniz’in gözleri bir an kapanıyor, sonra açılıyor.', 'sahit'],
      [N, 'Ceren kulisten çıkıyor. Seni görünce duruyor, sonra boş sandalyeye bakıyor. “Benim yerim mi?” diye soruyor. Başınla evet diyorsun. Oturuyor. Deniz ona bakıp başını eğiyor; bir teşekkür.', 'ceren_sahit'],
      [N, 'Salon nefesini tutuyor. Nermin Teyze mendilini katlayıp açıyor. Saadet Hanım’ın elinde bir kuğu, parmakları kanadının üstünde. Toprak salonun en arka köşesinden çekiyor; deklanşör sesi her cümlenin arasında bir nokta gibi.'],
      [N, 'Nikâh memuru okumaya başlıyor. Uzun, eski, güzel cümleler. Ezgi “Evet” diyor. Bora öyle yüksek sesle “Evet” diyor ki avize sallanıyor. Salon gülüyor, alkışlıyor.'],
      [N, '“Yüzükler” diyor memur.'],
      [N, 'Deniz göğüs cebine uzanıyor. Eli cebin üstünde duruyor. Sonra iç cebine. Sonra pantolonunun cebine. Sonra yine baştan. Daha hızlı.'],
      [N, 'Yüzü kravatının rengini alıyor. Bir ay önceki yüz. Bir ay önceki eller.'],
      [N, 'Ceketini çıkarıp silkeliyor. Bir kuğu düşüyor, bir konuşma kartı, bir de bayatlamış yarım simit. Salonun yarısı simide bakıyor. Yüzük düşmüyor.'],
      ['deniz', 'Buradaydı. Az önce buradaydı. Masanın üstüne koydum, nikâh defterinin yanına, şahit kalemini almak için...'],
      [N, 'Nikâh masasının arkasında, salonun denize açılan büyük teras kapısı ardına kadar açık. Akşam rüzgârı tülleri şişiriyor. Kapının pervazında bir martı duruyor.'],
      [N, 'Kocaman, gri sırtlı, sarı gözlü. Gagasında kadife, lacivert bir kutu. Salona bakıyor.'],
      ['deniz', 'Necdet.', 'necdet'],
      [N, 'Deniz’in sesi bir fısıltı ama bütün salon duyuyor. Martı adını duyunca bir kez bağırıyor. Tanıştık der gibi.', 'necdet'],
      [N, 'Deniz’in ağzından tek kelime çıkmıyor. Bu, bir ay önceki martı mı? Bütün martılar birbirine benzer. Ama bu, kutuyu tutuşundan tanınıyor.', '!necdet'],
      ['nermin', 'Bu sefer ben değilim! Yemin ederim! Çantama bakın!'],
      [N, 'Teyzen rugan çantasını ters çeviriyor. İçinden bir defter, bir ruj, bir mendil, iki lokum ve dişçinin kartviziti düşüyor. Yüzük yok.'],
      [N, 'Memur gözlüğünü çıkarıp siliyor, tekrar takıyor. “Kırk yıldır nikâh kıyıyorum” diyor. “Yüzük kayboldu, damat bayıldı, gelin kaçtı. Martı ilk.” Salonun bir köşesinden bastırılmış bir kahkaha yükseliyor.'],
      [N, 'Martı kanatlarını açıyor. Deniz nikâh masasının üstünden atlıyor; kalem, defter ve memurun gözlüğü havalanıyor. Martı terastan aşağı süzülüyor. Deniz merdivenlere, iskeleye doğru koşuyor.'],
      [N, 'Toprak makinesini kaldırmış, terasa doğru koşuyor. Nermin Teyze defterini yerden kapıp göğsüne bastırıyor. Salonun çıkış kapısı ise açık ve kimse ona bakmıyor.'],
      [N, 'Ezgi gelinliğinin eteğini toplamış, Bora’ya bakıyor. Bora omuz silkiyor. “Yüzük olmadan da evliyiz” diyor. Memur “Kanunen evet, annesine göre hayır” diyor. Nermin Teyze başını sallıyor; memurla hemfikir.'],
      [N, 'Masa 7 ayakta. Mimar terasın yüksekliğini hesaplıyor, dişçi martının gagasının kapanma kuvvetini tahmin ediyor. Bebek alkışlıyor.'],
      [N, 'Herkes bir yöne koşuyor. Sen nereye koşacaksın?']],
      ipucu: 'Gecenin sonunda kimin yanında olacağını bu koşu belirler. Bazı kapılar ancak kalbin yeterince açıksa görünür.',
      choices: [
        { t: 'İskeleye koş, Deniz’in peşinden', to: 'd5a', set: 'son_deniz' },
        { t: 'Toprak’la terasa çık: “Flaşın hazır mı?”', to: 'd5b', if: 'toprak>=3', set: 'son_toprak' },
        { t: 'Nermin Teyze’nin yanında kal: “Teyze, o defterde martılar da var mı?”', to: 'd5c', set: 'son_nermin' },
        { t: 'Kalabalığın arasından sessizce çıkış kapısına yürü', to: 'e_kac', set: 'son_kapi' }] },

    d5a: { set: 'iskele', on: ['deniz'], lines: [
      [N, 'İskele salonun tam altında. Tahtaları eski ve ıslak. Akşamın son ışığı suyun üstünde turuncu bir şerit. Martı iskelenin ucundaki demir babada. Tabii ki.'],
      [N, 'Deniz babaya üç adım kala durmuş. Elleri iki yanında, nefes nefese. Kravatı yamulmuş. Seni görünce omuzları bir karış iniyor.'],
      [N, 'Yukarıdan merdivenlerden inen ayak sesleri. Birileri peşinizden geliyor ama yavaşlıyor, duruyor. Galiba Ezgi onları durdurdu. İskelede yalnızca ikiniz ve bir martı varsınız.'],
      ['deniz', 'Geldin. Bir ay önce de geldin. Hep geliyorsun.'],
      [N, 'Deniz’in ceketi omzunda değil; merdivenlerde bir yerde kalmış. Gömleğinin kolları sıvalı. Kına izleri bilek kemiklerinde hâlâ silik bir turuncu.'],
      [N, 'Martı ikinize bakıyor. Kutu gagasında sallanıyor. Hiç acelesi yok.'],
      [N, 'Ezgi’nin ayakkabısının altında, kalbin içinde, adın Deniz’in adının yanında. Dans pistinde silinmeye başlamış mıdır?', 'ayakkabi_deniz'],
      [N, 'Cebinde, bir aydır taşıdığın yarım simit var. Yanında Deniz’in kına gecesinde getirdiği öbür yarı. İkisi de taş gibi. Ama martılar seçici değildir.'],
      [N, 'Cebinde bir de Deniz’in kuğusu var. Kanadı yamuk. Parmakların ona değiyor.', 'acik_soz'],
      ['deniz', 'Sana bir şey itiraf edeyim. O peçete bir aydır benim cebimde. Her gün ceket değiştirdim, her gün peçeteyi yeni cebe koydum. Bir kere bile kaybetmedim. Hayatımda kaybetmediğim ilk şey.'],
      [N, 'Rüzgâr ikinizin arasından geçiyor. Salondan orkestra bekleme müziği çalıyor; kimse ne yapacağını bilmiyor. Martı bile bekliyor.'],
      ['deniz', 'Madde 4’ü sana burada söyleyeceğim. Martı kutuyu bırakmasa bile. Önce...'],
      [N, 'Martı tüylerini kabartıyor. Kutu bir sağa, bir sola. Yukarıda, salonun teras korkuluğuna bütün düğün dizilmiş; Ezgi’nin duvağı rüzgârda bir bayrak gibi dalgalanıyor.'],
      [N, 'Deniz bir adım atıyor, martıya değil, sana. Tahta gıcırdıyor. Martı başını çeviriyor. Kutu bir an gagasından kayıp yine tutuluyor; yukarıdan bütün düğün “Ooo” diyor.'],
      [N, 'Deniz’in elleri titremiyor. Bir aydır ilk kez titremiyor. Cebindeki peçetenin köşesi dışarı taşmış; rüzgâr onu bir bayrak gibi oynatıyor.'],
      [N, 'Uzaktan, salonun açık pencerelerinden orkestranın beklerken çaldığı eski bir şarkı geliyor. Nişandaki şarkı. Kim istedi bunu? Herhalde biri istedi.'],
      [N, 'Deniz’in gözleri seninkilerde. Simit cebinde. Cümle ağzında. Hangisi önce?']],
      ipucu: 'Martılar pazarlığa açıktır, ama yalnızca güvenen iki kişinin uzattığı ele. Gerçeğin ise martıyla işi yoktur.',
      choices: [
        { t: 'İki yarım simidi birlikte martıya uzat', to: 'e_dans', if: 'deniz>=4', set: 'takas_son' },
        { t: '“Önce ben söyleyeceğim, Deniz.” De ve ona dön.', to: 'e_itiraf', set: 'itiraf' }] },

    d5b: { set: 'bahce', mood: T, on: ['toprak'], lines: [
      [N, 'Teras salonun üstünde, denize uzanan geniş bir taş balkon. Fenerler, saksılar, bir köşede düğün pastasının yedeği. Martı aşağı inmemiş; korkuluğun ucunda, pastanın tam üstünde duruyor.'],
      [N, 'Ezgi’nin ayakkabısının altında adın Toprak’ın adının yanında. Bunu ona söylemedin. Söylemen gerekmiyor belki; Toprak her şeyi zaten bir kare olarak görüyor.', 'ayakkabi_toprak'],
      [N, 'Toprak flaşı makinenin üstüne takıyor. Elleri hızlı ama sakin. Fötrü uçmasın diye bir elini başına bastırıyor.'],
      [N, 'Terasın taşları gün boyu güneşi emmiş, hâlâ ılık. Fenerlerin ışığı Toprak’ın yüzünün bir yarısını turuncuya boyamış; öbür yarısı denizin karanlığında.'],
      ['toprak', 'Nişanda işe yaramıştı. Martılar flaştan hoşlanmaz. Ama bu sefer bir sorun var. Martı pastanın üstünde. Flaş patlarsa kutu pastaya düşer. Pasta da denize.'],
      [N, 'Aşağıda, iskelede, Deniz’in lacivert ceketi görünüyor. Martıya doğru bağırıyor. Martı ona bakmıyor bile.'],
      [N, 'Teras kapısında birkaç misafir birikmiş, telefonlarını kaldırmışlar. Toprak onlara dönüp bir parmağını dudaklarına götürüyor. Misafirler telefonlarını indiriyor. Toprak bir düğünde bunu yapabilen tek kişi.'],
      ['toprak', 'Biliyor musun, bütün düğünleri çektim ama kendimi hiç çekmedim. Üç yüz düğün. Bir karede bile yokum. Fotoğrafçının kuralı bu: hep makinenin arkasında kalırsın.'],
      ['toprak', 'Bir de şunu bil. Kına gecesinde sana neden diye sormuştum. Cevabını bekledim. Bekledim. Cevap aslında bendeydi: ben de neden burada olduğumu bilmiyordum. Şimdi biliyorum.'],
      [N, 'Makineyi sana uzatıyor. “Sen çek” diyor. “Martıyı. Ben kutuyu yakalarım.” Makine ağır ve sıcak; onun ellerinin sıcaklığı.'],
      [N, 'Makinenin kayışında bir etiket var, el yazısıyla: “Kemeraltı, 1987.” Babasının makinesi. Toprak bunu sana söylemiyor. Söylemesine gerek yok; makineyi uzatırken ellerinin bir an duraksadığını görüyorsun.'],
      [N, 'Vizörden bakıyorsun. Martı orada. Pasta orada. Kadrajın kenarında, kutuyu yakalamak için kollarını açmış, fötrü yamulmuş, hem ciddi hem komik, Toprak. Deklanşör parmağının altında.'],
      [N, 'Martı başını yana yatırıp size bakıyor. Pasta kremasının kokusu, deniz, Toprak’ın limon kolonyası. Aşağıdan Deniz’in sesi bir kez daha geliyor; senin adını söylüyor mu, martınınkini mi, rüzgârdan anlaşılmıyor.'],
      [N, 'Kimi çekeceksin?']],
      ipucu: 'Bir fotoğrafçıyı kadraja almak ona bir kapı açmaktır. Makineyi geri vermek de bir cevaptır.',
      choices: [
        { t: 'Makineyi çevir ve Toprak’ı çek', to: 'e_kare', set: 'kadraj', guven: { toprak: +1 } },
        { t: 'Makineyi geri ver: “Teşekkür ederim, Toprak. Ben Masa 7’ye dönüyorum.”', to: 'e_tac', set: 'masa7_don' }] },

    d5c: { set: 'gazino', on: ['nermin'], lines: [
      [N, 'Salon boşalmış; herkes teras kapısına ya da iskeleye koşmuş. Ön masada yalnızca Nermin Teyze kalmış; dökülen çantasının yanında, defteri kucağında.'],
      [N, 'Teyzenin yanında beyaz saten bir ayakkabı duruyor; Ezgi nikâh için çıkarıp annesine emanet etmiş. Tabanda, kalbin tam ortasında, tek başına senin adın. Teyzen ayakkabıyı kucağına almış, adını okşuyor.', 'ayakkabi_yalniz'],
      [N, 'Teyzenin topuzundan iki toka düşmüş. Toplamamış. Ruju hafif taşmış; aynaya bakmadan sürmüş olmalı. Nermin Teyze’yi ilk kez bu kadar dağınık görüyorsun.'],
      [N, 'Yanına oturuyorsun. Teyzen sana bakmıyor; defterin kapağına bakıyor. Bordo deri, köşeleri kıvrık, kırk yıllık.'],
      ['nermin', 'Bu sefer ben yapmadım. Gerçekten. Bir ömür boyu her şeyi ben yaptım, ilk kez bir şeyi ben yapmadım ve bütün salon bana baktı. Ne garip.'],
      ['nermin', 'Biliyor musun yavrum, bu defteri annemden aldım. Annem de kendi annesinden. Üç kuşak. Bu mahallede kim kiminle evlendiyse burada yazar. Kimin kimden ayrıldığı da.'],
      ['nermin', 'Bir de martılar. Annem martıları da yazardı. Hangisi hangi iskeleden ne çalar. İnanmazsın. Beş sayfa.'],
      [N, 'Sesi alçak, neredeyse fısıltı. Salonun öbür ucunda biri “Martı terasta!” diye bağırıyor; teyzen başını bile kaldırmıyor.'],
      [N, 'Defterin arka kapağını açıyor. Sararmış sayfalarda, üç farklı el yazısıyla, martılar. Tarihler, iskeleler, çalınanlar: bir şapka, bir mendil, bin dokuz yüz yetmiş ikide bir nişan yüzüğü.'],
      [N, 'Martı sayfalarının sonuncusunda, yeni bir mürekkeple, dün gece yazılmış bir satır var: “Sahil yolu. Gri sırtlı. Yüzük kutusu sever. Simide zaafı var.” Altında bir soru işareti. Teyzen artık martıyı da hesaba katıyor.'],
      [N, 'Defteri okumuştun. Teyzen bunu biliyor. Gözleri bir an seninkilere kayıyor. “Sen benim defterimin ilk okuru oldun” diyor. “Annemden sonra.”', 'defter'],
      [N, 'Defteri hiç okumadın. Teyzen bunu da biliyor. “Sen benim defterime hiç bakmadın” diyor. “Bunu sevdim. Ama bakmayan, içinde ne olduğunu bilmez.”', '!defter'],
      ['nermin', 'Annem bir keresinde martıya kendi nişan yüzüğünü kaptırmış. Babam iskeleden atlamış. Yüzüğü bulamamış ama annemi bulmuş. Annem bu sayfayı yazarken gülmüş, mürekkep yayılmış, bak.'],
      [N, 'Sayfanın ortasında eski, mavi bir mürekkep lekesi. Lekenin içinde, zar zor okunan bir tarih. Teyzen lekenin üstüne parmağını koyuyor; sanki hâlâ ıslakmış gibi.'],
      ['nermin', 'Şimdi söyle. Açayım mı? Martının adresi burada yazıyor olabilir. Ya da kapatayım, biz de herkes gibi kendi masamıza dönelim.'],
      [N, 'Defterin kenarına iliştirilmiş siyah beyaz bir fotoğraf var. Genç bir Nermin, gür bir topuz, Masa 12. Yanında peçetesini kovalayan zayıf bir adam. Fotoğrafın arkasında: “Yanlış masa. Doğru adam.”'],
      [N, 'Teras kapısından martının çığlığı geliyor. Uzaktan Deniz’in sesi. Salonun ortasında Masa 7, kalp biçimli aranjmanıyla, boş. Teyzenin parmağı sayfaların arasında. Ne diyeceksin?']],
      ipucu: 'Bir defteri açtırmak için önce onu bir kez okumuş olmak gerekir. Masa 7 ise herkese her zaman açık.',
      choices: [
        { t: '“Aç teyze. Bu defter bir hazine.”', to: 'e_liste', if: 'defter', set: 'defter_ac', guven: { nermin: +1 } },
        { t: '“Kapat teyze. Bu gece kendi masama döneceğim.”', to: 'e_tac', set: 'kendi_masam' }] },

    ...sonlar
  }
};
