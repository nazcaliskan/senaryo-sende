import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 8: "Hanın Bodrumu"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Ölü sanılan Taşçı Kirkor, Nuri Amca'nın kapısının altından bir mektup bırakır. Zincirli Han'ın bodrumunda, on yıl önce
// sahte bir cenazeyle "ölen" usta anlatır: iki ay önce eldivenli, koyu gözlüklü, lavanta kokulu bir kadın cetvelli fotoğraflarla
// yedi cam taş ısmarladı. Gece Rumelikavağı'ndaki yanık evde Sermet bağlı; yeşil bir lokum kutusunda elli dört daktilolu
// talimat. Vedat evi yakar. Hastanede müdür ve Kerem; çaylak görevden uzaklaştırılır. Asansörde Leyla, yakasında lale broş.
// Mekânlar: kuzguncuk (yokuş), mahzen (Kirkor'un atölyesi), sariyer_sahil (Rumelikavağı'ndaki yanık ev), hastane.
// Okunan önceki bayraklar: k1_nuri_kelepce, k4_mudur_*, k7_yangin_dosya, k7_kamera_*.
// Büyük kararlar: k8_kirkor_dosya / k8_kirkor_soz (i2x) · k8_sermet_kurtar / k8_vedat_yakala (i6, süreli) ·
//   k8_kutu_zeynep / k8_kutu_ilgaz / k8_kutu_mudur (i7x).
// Mini oyunlar: g8ara Kirkor'un atölyesi (ara) · i4s Ilgaz yolda yazıyor (sohbet) · i6 süreli karar.
// Genişletme (2026-12): i1c çaycı çocuk (g8_cayci_yol / g8_kendi_yol -> i3) · i4d müdürün telefonu (g8_tel_* -> i5r, i7x) ·
//   i5r Rıza Reis (g8_riza_anahtar / g8_riza_eve -> i6b) · i4s (g8_ilgaz_sabah / g8_ilgaz_kisa -> i7b) · i2b'de 7. bölümün ayakkabı/teselli karşılığı.

export const cast = { kirkor: kadro.kirkor, vedat: kadro.vedat, mudur: kadro.mudur, kerem: kadro.kerem, leyla: kadro.leyla };

export const bolum8 = {
  start: 'i0',
  onceki: [
    ['Leyla’nın bürosu yandı; rafta isin ortasında temiz bir dikdörtgen kaldı.'],
    ['Yangın merdiveninde Leyla’nın ayakkabılarına baktın: kupkuru.', 'k7_yangin_ayakkabi'],
    ['Yanan arşivden bir dosya kurtardın; arkasında yarım bir mor damga.', 'k7_yangin_dosya'],
    ['Yangın gecesi Leyla’nın yanında oturdun.', 'k7_yangin_teselli'],
    ['Eczanenin kamerası açık kaldı; nöbeti Ilgaz’la tuttun.', 'k7_kamera_acik'],
    ['Eczanenin kamerasını kapattın; Ilgaz dosyadan çıktı.', 'k7_kamera_kapat']],
  gorevler: [
    { id: 'e8_han', ad: 'Hanın bodrumu', alt: 'Ölü bir usta, bağlı bir emlakçı, elli dört mektup. Bu gece kimi kurtaracağını seç.',
      adimlar: [{ id: 'kirkor', ad: 'Kirkor Usta’yı bul' }, { id: 'atolye', ad: 'Atölyeye bak' }, { id: 'ev', ad: 'Rumelikavağı’ndaki eve gir' },
        { id: 'kutu', ad: 'Mektupları birine emanet et' }], gerek: 3,
      odul: { guven: { cemil: +1 }, not: 'Cemil Amir sana daha çok güveniyor · ipucu: taşı ısmarlayan, ustanın kapısını nasıl çalacağını biliyordu.' } }],
  nodes: {

  i0: { set: 'kuzguncuk', mood: 'safak', soguk: true, lines: [
    [N, 'Şafak. Mavi evin yeni kapısının altından katlanmış bir kâğıt kayıyor.'],
    [N, 'Kâğıtta eski, eğik bir el yazısı: “Nuri. Zincirli’nin altında. Eski çay ocağının arkasında. Bir uzun, iki kısa.”'],
    [N, 'Altında bir imza yok. Yalnızca tebeşirle çizilmiş küçük bir lale.']],
    next: 'i1' },

  i1: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 8 · Hanın Bodrumu', on: ['nuri', 'husnu'], lines: [
    [N, 'Sabah yedi. Hüsnü telefonda “Gel evlat, Nuri seni istiyor” dedi. Nuri Amca kapının önünde, takım elbisesini giymiş, kravatını bağlamış.'],
    ['nuri', 'Kirkor. Ölmemiş. Bu yazıyı kırk yıl okudum, başkası yazamaz. On yıl önce cenazesini kaldırdılar. Ben hasta yatıyordum, gidemedim.'],
    ['nuri', 'Bir uzun iki kısa. Bizim çarşının kapı vuruşu. Kapıyı böyle çalan çarşı adamıdır, başkası açılmaz.'],
    [N, 'Nuri Amca serçe parmağından eski, gümüş bir yüzük çıkarıyor. Ortasında mat, yeşil bir taş.'],
    ['nuri', 'Ustalık yüzüğüm. Kirkor’unkinde kırmızı taş vardı. Bunu görünce kapıyı açar.'],
    ['nuri', 'Sana güvenmedim ilk gece evlat. Kelepçe soğuktu. Ama bugün güveniyorum. Yüzüğü al.', 'k1_nuri_kelepce']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Emin misiniz?', y: 0, cevap: 'Kırk yıl. Eminim.' }, { t: '(kâğıda bak)', y: 1 }] }],
    next: 'i1x' },

  i1x: { set: 'kuzguncuk', mood: 'safak', on: ['nuri', 'husnu'], soru: 'Nuri Amca’yı götürecek misin?', lines: [
    ['husnu', 'Zincirli Han, Kapalıçarşı’nın arkası. Seksen yaşında adam o merdivenleri iner mi Nuri?'],
    ['nuri', 'İner. Kırk yıl indim. Bir gün daha inerim.']],
    ipucu: 'Nuri Amca gelirse kapı kolay açılır ama o merdiven onun için uzun. Yüzük de kapıyı açar; Nuri’nin gözü açmaz.',
    choices: [
      { t: 'Koluna gir: “Birlikte gidiyoruz Nuri Amca. Merdivenleri yavaş çıkarız.”', to: 'i1b', set: 'nuri_yanina', guven: { cemil: +1 } },
      { t: 'Yüzüğü al: “Siz bugün dinlenin. Yüzüğünüz yeter.”', to: 'i1b', set: 'nuri_yuzuk', guven: { zeynep: +1 } }] },

  i1b: { set: 'kuzguncuk', mood: 'safak', on: ['nuri', 'husnu'], lines: [
    [N, 'Nuri Amca bastonunu alıp kapıyı kilitliyor. Anahtarı Hüsnü’ye veriyor. “Bir şey olursa” diyor, “sen bilirsin.”', 'nuri_yanina'],
    [N, 'Nuri Amca yüzüğü avucuna bırakıyor ve elini bir süre üstünde tutuyor. “Kirkor’a söyle” diyor, “Nuri hâlâ ters tutuyor kalemi.”', 'nuri_yuzuk']],
    next: 'i1c' },

  // Ek sahne (gündelik, komik): çarşının çaycı çocuğu. Seçim i3'te Kirkor'un "burası bilindi" sözünü doğrular ya da yalanlar.
  i1c: { set: 'sokak', on: ['nuri?nuri_yanina'], soru: 'Çaycı çocuğa ne diyeceksin?', lines: [
    [N, 'Kapalıçarşı’nın arkası. Hanlar birbirine girmiş; her köşede bir tabela, her tabelanın altında bir çaycı. Hamallar sırtlarındaki küfelerle yanından geçip “Destur!” diye bağırıyor.'],
    [N, 'Tepsisinde on bardakla koşan bir çocuk önünü kesiyor. “Abi Zincirli mi? Kısa yol bende. Bir de çay alırsan, merdiveni de gösteririm.”'],
    [N, 'Nuri Amca bastonunu kaldırıyor. “Bu yolları ben bu çocuğun dedesine öğrettim” diyor. Çocuk hiç bozulmuyor: “Dedem de öyle diyor amca.”', 'nuri_yanina'],
    [N, 'Çocuğun gözü avucundaki gümüş yüzükte. “Usta yüzüğü bu abi” diyor. “Kimin?”', 'nuri_yuzuk']],
    ipucu: 'Çarşıda kısa yol bilen herkes, gördüğünü de kısa yoldan anlatır.',
    choices: [
      { t: 'Bir çay al, çocuğun kısa yolundan git', to: 'i2', set: 'g8_cayci_yol' },
      { t: '“Sağ ol aslanım, yolu biliyoruz.” Kendi yolundan yürü', to: 'i2', set: 'g8_kendi_yol' }] },

  i2: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Öğlen, ama burası gece. Zincirli Han’ın avlusundan bir merdiven iniyor; eski çay ocağının arkasında alçak, demir bir kapı. Kapının üstünde tebeşirle bir lale.'],
    [N, 'Bir uzun, iki kısa vuruyorsun. İçeride bir şey kıpırdıyor. Sürgü açılıyor; bir göz aralıktan bakıyor.'],
    [N, 'Nuri Amca bastonuyla öne çıkıyor. “Kirkor” diyor. Kapı ardına kadar açılıyor.', 'nuri_yanina'],
    [N, 'Yüzüğü aralığa tutuyorsun. Bir süre sessizlik. Sonra kapı ardına kadar açılıyor.', 'nuri_yuzuk'],
    [N, 'Kapıda beli bükük, ufak tefek bir adam. Beyaz saçlar, önlüğü taş tozu, başında eski bir şapka. Taşçı Kirkor.'],
    ['kirkor', 'Nuri. Kırk yıl sonra yine benim kapımı çaldın. Sen hep erken gelirdin.', 'nuri_yanina'],
    ['kirkor', 'Nuri’nin yüzüğü. Nuri yaşıyor demek. Ben de yaşıyorum. Girin, ama ışığı yakmayın, gözlerim kötü.', 'nuri_yuzuk']],
    next: 'i2a' },

  i2a: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], soru: 'Kirkor’la nasıl konuşacaksın?', lines: [
    [N, 'Atölye bir mağara gibi: tezgâh, lup, eğeler, bir gaz lambası, raflarda kavanoz kavanoz renkli cam.'],
    ['kirkor', 'On yıl önce borcum vardı. Büyük borç. Ölü adama borç sorulmaz. Bir dostum cenaze kaldırdı, tabut boştu.'],
    ['kirkor', 'O günden beri burada yaşarım. Gündüz uyurum, gece keserim. Kimse bilmez. Yalnız bir kişi bildi. İki ay önce.'],
    [N, 'Kirkor bir yeşil bardağa çay dolduruyor. Elleri titremiyor; yalnızca sesi.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Boş tabut mu?', y: 0, cevap: 'Boş. İçine iki tuğla koydular, ağır gelsin diye.' }, { t: '(etrafa bak)', y: 0 }] }, { satir: 2, secenekler: [{ t: 'Kim bildi?', y: 0, cevap: 'Sabret. Çay soğumadan anlatırım.' }, { t: '(sus, bekle)', y: 1 }] }],
    ipucu: 'Bu adam on yıldır kimseyle konuşmadı. Ona bir bardak çay ya da bir rozet uzatabilirsin.',
    choices: [
      { t: 'Yeşil bardağı al, taburede otur: “Anlatın usta. Acelemiz yok.”', to: 'i2b', set: 'kirkor_cay', guven: { cemil: +1 }, adim: 'e8_han.kirkor' },
      { t: 'Kimliğini tezgâha koy: “Yedi cam taş. İki ay önce. Kimin için kestiniz?”', to: 'i2b', set: 'kirkor_rozet', guven: { zeynep: +1 }, adim: 'e8_han.kirkor' }] },

  i2b: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    ['kirkor', 'Acele yok. Güzel söz. Bu çarşıda kimse söylemezdi.', 'kirkor_cay'],
    ['kirkor', 'Rozet. Ölü adam rozetten korkmaz evlat. Ama peki. Ben de anlatmak istiyordum zaten.', 'kirkor_rozet'],
    ['kirkor', 'Bir kadın geldi. Eldivenli, koyu gözlüklü, başında eşarp. Kapıyı bir uzun iki kısa çaldı. Nuri’nin vuruşuyla. Çarşı çocuğu demek.'],
    ['kirkor', 'Eski İstanbul ağzıyla konuştu. Çok kibar. “Usta efendi” dedi. Lavanta kokuyordu. Yedi taş istedi, yedi cam. Bir gerdanlığın taşları gibi.'],
    [N, 'Kirkor bir an duruyor. “Ayakkabıları boyalıydı” diyor. “Bu bodrumun tozunda bir leke bile almadan geldi, gitti.”'],
    [N, 'Aklına yangın merdiveni geliyor: baştan aşağı is ve su, ortasında kupkuru, boyalı bir çift ayakkabı.', 'k7_yangin_ayakkabi'],
    [N, 'Yangın gecesi başını omzuna yaslayan kadını düşünüyorsun. O gece de lavanta kokuyordu.', 'k7_yangin_teselli'],
    ['kirkor', 'Ölçü için fotoğraflar getirdi. Cetvelli, stüdyo ışığında. Nakit ödedi. Ben de kestim. Her taşa kendi kusurumu koydum. Usta adını bırakır.']],
    next: 'i2c' },

  i2c: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    ['kirkor', 'Sonra korktum. Bir kadın ölü bir adamın kapısını bilerek çalıyorsa, o adamın ne zaman öleceğini de bilir.'],
    [N, 'Nuri Amca tezgâha yaklaşıp Kirkor’un elini tutuyor. İki yaşlı el, ikisi de taş tozundan çatlak.', 'nuri_yanina'],
    ['nuri', 'Sen öldün diye ağladım Kirkor. Saniye de ağladı. Bir helva yaptı, kimse yemedi.', 'nuri_yanina'],
    ['kirkor', 'Saniye Hanım’ın helvası. Kırk yıldır aklımda. Nuri, kusura bakma.', 'nuri_yanina'],
    [N, 'Kirkor Nuri Amca’nın yüzüğünü avucunda tutuyor, kırmızı taşlı kendi yüzüğünün yanına koyuyor. Bir süre ikisine bakıyor.', 'nuri_yuzuk'],
    ['kirkor', 'Nuri’ye söyle, ben de ters tutuyorum kalemi. Hep tuttum.', 'nuri_yuzuk']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Sizi korurum usta.', y: 1, cevap: 'Koru. Ama önce dinle.' }, { t: '(sus)', y: 0 }] }],
    next: 'g8ara' },

  // Mini oyun (ara): Kirkor'un atölyesi.
  g8ara: { set: 'mahzen', mood: 'gece', lines: [
    [N, 'Kirkor çayı tazelemek için arka odaya geçiyor. Atölye bir dakikalığına senin.']],
    ipucu: 'Bir usta her şeyi saklar. Kadının bıraktığı bir şey bu odada olmalı.',
    oyun: { tur: 'ara', soru: 'Kirkor’un atölyesinde ne var?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sol_raf', ad: 'Korkuluğun dibi', t: 'Korkuluğun dibine dizilmiş yedi küçük cam taslağı; her birinin bir kenarı bilerek eğik. Gerdanlıktaki camların ikizleri.' },
        { yer: 'sandik', ad: 'Taş basamaklar', t: 'Basamağın kenarında bir deri eldiven teki. Kadın eldiveni, ince. Burnuna yaklaştırıyorsun: lavanta.' },
        { yer: 'kemer_yani', ad: 'Kemerin yanı', t: 'Kemerin yanında çerçevesiz eski bir fotoğraf: Zincirli Han, üç genç usta. Birinin dizinin dibinde topuzlu küçük bir kız.' },
        { yer: 'mum', ad: 'Işık giren kemer', bos: true, t: 'Kemerin altında yarıya kadar erimiş bir mum. Kirkor elektriğe güvenmiyor.' },
        { yer: 'zemin', ad: 'Taş zemin', bos: true, t: 'Zeminde cam tozu. Ayakkabının altında kum gibi gıcırdıyor.' }],
      sonucMetni: { tamam: 'Yedi taslak, lavanta kokan bir eldiven, bir fotoğrafta topuzlu bir kız. Kadın burada bir iz bırakmış.', eksik: 'Kirkor dönüyor, elinde çaydanlık. Tur yarım kalıyor.' } },
    choices: [
      { t: 'Atölyeyi taradın.', to: 'i2x', sonuc: 'tamam', set: 'g8_atolye_tam', guven: { zeynep: +1 }, adim: 'e8_han.atolye' },
      { t: 'Atölyeye şöyle bir baktın.', to: 'i2x', set: 'g8_atolye_yarim' }] },

  i2x: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], soru: 'Kirkor’dan ne isteyeceksin?', lines: [
    [N, 'Kirkor tezgâhın çekmecesini açıyor. İçinde bir dosya: sipariş kâğıdı, cetvelli fotoğraflar, bir nakit makbuzu.'],
    [N, 'Fotoğrafların arkasındaki mor damgayı tanıyorsun. Yangından kurtardığın fotoğrafın yarım damgasının bütünü: Aksoy Ekspertiz · Arşiv.', 'k7_yangin_dosya'],
    ['kirkor', 'Bu dosyayı alırsan ben ölü olmaktan çıkarım evlat. Mahkemeye çıkarım, adım yazılır. Alacaklılarım gelir. O kadın da gelir.'],
    ['kirkor', 'Almazsan sana o kadını anlatırım. Gözümle gördüğümü. Bir gün yüzünü görürsem tanırım. Sesini de.'],
    ['nuri', 'Kirkor korkuyor evlat. Ben de korkardım. Ama sen bilirsin.', 'nuri_yanina']],
    ipucu: 'Kâğıt mahkemede konuşur. Usta ise bir gün o kadının karşısında konuşabilir. İkisini birden alamazsın.',
    choices: [
      { t: '“Dosyayı istiyorum usta. Her fotoğrafı, her kâğıdı. Sizi ben korurum.”', to: 'i3', set: 'k8_kirkor_dosya', delil: 'kopya_siparis', guven: { zeynep: +1 },
        buyuk: 'Taşçının sipariş dosyasını aldın. Kirkor artık ölü değil.' },
      { t: '“Dosya sizde kalsın. Bana o kadını anlatın; bir gün yüzüne söylersiniz.”', to: 'i3', set: 'k8_kirkor_soz', guven: { cemil: +1 },
        buyuk: 'Kirkor’un dosyasını almadın; ona söz verdin. Usta bir gün tanıklık edecek.' }] },

  i3: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Kirkor dosyayı tezgâhın üstünde sana doğru itiyor. Elini dosyadan çekmeden önce bir saniye bekliyor.', 'k8_kirkor_dosya'],
    ['kirkor', 'Al. On yıl ölü kaldım. Yeter. Bir gün o kadını mahkemede görürsem gözlerine bakarım.', 'k8_kirkor_dosya'],
    [N, 'Kirkor dosyayı çekmeceye geri koyup kilitliyor. Anahtarı boynuna asıyor.', 'k8_kirkor_soz'],
    ['kirkor', 'Kadın çayı içmedi. Bardağı aldı, kulbunu saat üçe çevirdi, geri koydu. Çarşıda bunu yalnızca bir aile yapardı.', 'k8_kirkor_soz'],
    ['kirkor', 'Bir de bir zümrüt getirdi. Gerçek, bahçeli. Bir lale broşa taktırdı. Lale, eski bir dükkânın tabelasıydı. Hatırlayamıyorum hangisi.', 'k8_kirkor_soz'],
    [N, 'Merdivenin başından çaycı çocuğun sesi geliyor: “Kirkor Usta’ya iki çay!” Çarşı öğrenmiş bile.', 'g8_cayci_yol'],
    [N, 'Merdivenin başı sessiz. Yolda kimseye bir şey sormadın; bu kapıyı sizden başka bilen yok. Şimdilik.', 'g8_kendi_yol'],
    ['kirkor', 'Şimdi nereye gideyim? Burası artık bilindi.']],
    next: 'i3x' },

  i3x: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], soru: 'Kirkor nerede kalacak?', lines: [
    [N, 'Kirkor şapkasını çıkarıp ellerinin arasında çeviriyor. On yıl sonra ilk kez gün ışığına çıkacak.']],
    ipucu: 'Karakolda güvende olur ama yalnız. Yokuşta yalnız olmaz ama kapısı herkese açık.',
    choices: [
      { t: '“Karakola. Tanık koruma. Bugün.”', to: 'i4', set: 'kirkor_koru', guven: { zeynep: +1 } },
      { t: '“Nuri Amca’nın evinde kalın. Yokuşta kimse kimsenin kapısını kırmaz artık.”', to: 'i4', set: 'kirkor_nuri', guven: { cemil: +1 } }] },

  i4: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Kirkor karakolun arka odasında bir yatağa yerleşiyor. Nöbetçi memur ona çay getiriyor, o da memura taş kesmeyi anlatıyor.', 'kirkor_koru'],
    [N, 'Kirkor Nuri Amca’nın evinde. İki ihtiyar mutfakta, aralarında bir tavla. Hüsnü kapıda nöbet tutuyor, elinde simit.', 'kirkor_nuri']],
    next: 'i4a' },

  i4a: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Akşam dokuz. Eczanenin önünde Ilgaz bekliyor. Kapının camına bir karton yapıştırılmış: Açığız. Gece de.'],
    ['ilgaz', 'Rumelikavağı’na gidiyorsun, değil mi? Zeynep söyledi. Bunu al.'],
    [N, 'Ilgaz sana yeni bir el feneri uzatıyor. Pilleri yeni, sapına bir kâğıt kayık bantlanmış.'],
    ['ilgaz', 'Gece yarısından önce bir mesaj. Tek kelime. Yeter.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Söz.', y: 1, cevap: 'Söz verme. Mesaj at.' }, { t: '(feneri al)', y: 0 }] }],
    next: 'i4b' },

  i4b: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz', 'zeynep', 'cemil'], lines: [
    ['ilgaz', 'Bir de şu var. Kamera camı kıranı çekti. Bereli bir adam. Taşı kayıkların üstüne koyup gidiyor. Vedat.', 'k7_kamera_acik'],
    [N, 'Ilgaz telefonunu gösteriyor: kırk saniyelik bir görüntü. Bereli adam camı dirseğiyle kırıyor, bir an kameraya bakıyor.', 'k7_kamera_acik'],
    [N, 'Kamera kapalı. Camı kimin kırdığını kimse bilmiyor. Ilgaz rafların arasında, bir şey söylemiyor.', 'k7_kamera_kapat'],
    [N, 'Zeynep’in arabası yokuşun dibinde. Arka koltukta koltuk değnekleriyle Cemil Amir.'],
    ['cemil', 'Raporluyum, biliyorum. Arabada beklerim. Bir amirin arabada beklemesi yasak değil.']],
    next: 'i4c' },

  i4c: { set: 'sariyer_sahil', mood: 'gece', on: ['zeynep', 'cemil'], lines: [
    [N, 'Sahil yolu. Zeynep sürüyor, sen yanında. Arkada Cemil Amir değneklerini dizlerine yatırmış.'],
    ['zeynep', 'Destek istemedim. Müdür duyarsa bu gece biter. Sermet’in sesi telefonda gerçekti. Bu kadarı yeter.'],
    ['cemil', 'Rumelikavağı’nda Rıza Reis’in eski kahvesi vardı. Vedat orada çay taşırdı, on beş yaşında. Kimse ona bir şey öğretmedi, yüzmekten başka.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Yüzmek iyidir amirim.', y: 0, cevap: 'İyi. Ama kaçmak için öğrenilmişse değil.' }, { t: '(denize bak)', y: 0 }] }],
    next: 'i4s' },

  // Mini oyun (sohbet): yolda Ilgaz yazıyor. Söz i7b'de hastane koridorunda karşılık bulur.
  i4s: { set: 'sariyer_sahil', mood: 'gece', on: [], lines: [
    [N, 'Sarıyer’i geçerken telefonun titriyor. Ilgaz. Gece yarısına daha bir saat var; tek kelime istemişti ama önce o yazmış.']],
    ipucu: 'Ilgaz tek kelime istemişti. Ne kadar yazacağın sana kalmış.',
    oyun: { tur: 'sohbet', kim: 'ilgaz', soru: 'Ilgaz yazıyor.', akis: [
      ['ilgaz', 'Fener yanıyor mu?'],
      { secenek: [
        { t: 'Yanıyor. Kayık da sapında.', y: 1, cevap: [['ilgaz', 'İyi. Kâğıt kayık su almaz. Bandı ben sardım.']] },
        { t: 'Yoldayım.', y: 0, cevap: [['ilgaz', 'Biliyorum.']] }] },
      ['ilgaz', 'Eczanede kimse yok. Raflar düzgün. Ben yine de düzeltiyorum.'],
      { secenek: [
        { t: 'Sabah ilk sana uğrarım.', y: 1, sonuc: 'yakin', cevap: [['ilgaz', 'Ihlamur demlerim. Ilık.']] },
        { t: 'Uyu Ilgaz. Bu gece uzun.', y: 0, sonuc: 'kisa', cevap: [['ilgaz', 'Nöbetçiyim. Uyumam.']] }] }],
      sonucMetni: { yakin: 'Ilgaz son bir mesaj yazıyor: “Bekliyorum.” Sonra çevrimdışı.', kisa: 'Ilgaz “Tamam.” yazıyor. Nokta da koymuş.' } },
    choices: [
      { t: 'Ilgaz’a sabahı söz verdin.', to: 'i4d', sonuc: 'yakin', set: 'g8_ilgaz_sabah' },
      { t: 'Ilgaz’a kısa yazdın.', to: 'i4d', set: 'g8_ilgaz_kisa' }] },

  // Ek sahne (komplikasyon): yolda müdür arıyor. Cevap i7x'te müdürün ağzından geri döner.
  i4d: { set: 'sariyer_sahil', mood: 'gece', on: ['zeynep', 'cemil'], soru: 'Telefon açılsın mı?', lines: [
    [N, 'Zeynep’in telefonu torpidoda çalmaya başlıyor. Ekranda: Müdür Hikmet. Saat on bir.'],
    ['zeynep', 'Açarsam yalan söylemem lazım. Açmazsam sabah sorar. İkisini de sevmiyorum.'],
    ['cemil', 'Ben açarım. Raporlu adam ne derse desin, kimse ciddiye almaz. Otuz bir yıldır bunu kullanırım.']],
    ipucu: 'Bu telefon ya şimdi bir yalanla ya sabah bir sessizlikle cevaplanacak.',
    choices: [
      { t: '“Açmayın komiserim. Bu gece telefonunuz yok.”', to: 'i5r', set: 'g8_tel_kapali' },
      { t: '“Cemil Amir açsın. Hoparlörden.”', to: 'i5r', set: 'g8_tel_cemil' }] },

  // Ek sahne (yan karakter): iskelede Rıza Reis. Anahtar i6b'de Vedat'ın kaçışını değiştirir.
  i5r: { set: 'sariyer_sahil', mood: 'gece', on: ['zeynep', 'cemil'], soru: 'Rıza Reis’ten ne isteyeceksin?', lines: [
    [N, 'Cemil Amir telefonu kapatıyor. “Domates suluyorum dedim” diyor. “Gece on birde. İnandı galiba.”', 'g8_tel_cemil'],
    [N, 'Rumelikavağı iskelesinde tek bir lamba yanıyor. Altında Rıza Reis ağ örüyor; gece yarısına az kala, tek başına.'],
    [N, 'Cemil Amir camı indiriyor. “Rıza” diyor. Reis başını kaldırmadan “Cemil” diyor. “Bacağına ne oldu?” “Mendirek.” “Mendirek affetmez.”'],
    [N, 'Reis iğnesiyle iskelenin ucunu gösteriyor. Mavi bir tekne, Deniz Yıldızı; motoru daha soğumamış, anahtarı kontakta.'],
    ['zeynep', 'Vedat burada. Ya da az önce buradaydı. Motor soğumadan da geri gelir.']],
    ipucu: 'Bu adam Vedat’ın eski ustası. Ondan bir iş istersen yapar, ama sonra bu iskelede yaşamak zorunda.',
    choices: [
      { t: '“Reis, şu teknenin anahtarını al, cebine koy. Bu gece kimse denize açılmasın.”', to: 'i5', set: 'g8_riza_anahtar' },
      { t: '“Eve git Reis. Bu gece iskelede olma.”', to: 'i5', set: 'g8_riza_eve' }] },

  i5: { set: 'sariyer_sahil', mood: 'gece', on: ['zeynep', 'cemil'], soru: 'Eve nasıl gireceksin?', lines: [
    [N, 'Gece on bir. Rumelikavağı, iskelenin arkası. Yanık, iki katlı bir ev; pencereleri tahtayla kapatılmış. Kapıda yeni bir asma kilit.'],
    [N, 'Arka tarafta bir pencerenin tahtası gevşek. İçeriden hafif bir ışık; bir inilti.'],
    ['zeynep', 'Destek yarım saatte gelir. Vedat gündüz burada dedi Sermet. Gece de olabilir.'],
    ['cemil', 'Yarım saat çok çaylak. İnilti yarım saat beklemez.']],
    ipucu: 'İçeride biri inliyor. Girersen onu bulursun; beklersen dışarıdan geleni.',
    choices: [
      { t: 'Feneri söndür, arka pencereden sessizce içeri gir', to: 'i5b', set: 'iceri_sessiz', guven: { cemil: +1 }, adim: 'e8_han.ev' },
      { t: 'Zeynep’in yanında bekle: “On dakika. Sayıyorum.”', to: 'i5b', set: 'bekle_ekip', guven: { zeynep: +1 }, adim: 'e8_han.ev' }] },

  i5b: { set: 'sariyer_sahil', mood: 'gece', on: ['sermet', 'zeynep'], lines: [
    [N, 'Tahtanın aralığından içeri süzülüyorsun. Duman ve rutubet kokusu.', 'iceri_sessiz'],
    [N, 'On dakika. İnilti kesiliyor. Zeynep “Gir” diyor; arka pencereden birlikte giriyorsunuz.', 'bekle_ekip']],
    next: 'i5c' },

  i5c: { set: 'sariyer_sahil', mood: 'gece', delil: 'mektuplar', on: ['sermet', 'zeynep'], lines: [
    [N, 'Yanık salonun ortasında bir sandalye. Sandalyede Sermet: elleri bağlı, ağzı bantlı, takımı yırtık. Seni görünce gözleri doluyor.'],
    [N, 'Bandı çekiyorsun. Sermet nefes alıyor, öksürüyor. Başıyla döşemeyi gösteriyor.'],
    ['sermet', 'Tahtanın altında. Kutu. Hepsi orada. Altı yıl.'],
    [N, 'Gevşek tahtanın altında yeşil bir lokum kutusu. İçinde elli dört zarf. Hepsi daktilolu, hepsi lavanta kokuyor. İlkinin tarihi: bir ekim, altı yıl önce.'],
    [N, 'Bir tanesini açıyorsun: “Eksper raporu ‘oturulamaz’ olarak düzenlenecektir.” Ş’ler kayık.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Altı yıl mı?', y: 0, cevap: 'Altı. İlk mektup geldiğinde Kerem Tuna Yapı’ya yeni girmişti. Herkes onu sandı.' }, { t: '(kutuyu aç)', y: 0 }] }],
    next: 'i6' },

  i6: { set: 'sariyer_sahil', mood: 'yangin', on: ['sermet', 'vedat', 'zeynep'], soru: 'Kimi seçeceksin?', lines: [
    [N, 'Kapıda bir ses. Asma kilit düşüyor. Vedat eşikte, elinde yeşil bir bidon. Sizi görünce bir an duruyor.'],
    [N, 'Sonra bidonu deviriyor ve çakmağını çakıyor. Alev eşikten içeri, kuru tahtaların üstünden salona yürüyor.'],
    [N, 'Vedat dönüp iskeleye koşuyor; teknesi orada, motoru çalışıyor. Sermet sandalyede, ipler hâlâ bileklerinde. Zeynep kutuyu kucaklamış.']],
    sure: 8, ipucu: 'Bir adam ateşin içinde bağlı, bir adam iskeleye koşuyor. Bu gece ikisinden birini kurtaracaksın.',
    choices: [
      { t: 'İpi kes, Sermet’i omzuna al, pencere boşluğundan çıkar', to: 'i6b', set: 'k8_sermet_kurtar', varsayilan: true, guven: { cemil: +1 },
        buyuk: 'Yanan evde Sermet’i kurtardın. Vedat’ı deniz polisi aldı.' },
      { t: 'Zeynep’e “Sermet!” diye bağır, alevin içinden atla, Vedat’ın peşine koş', to: 'i6b', set: 'k8_vedat_yakala', guven: { zeynep: +1 },
        buyuk: 'Yanan evden Vedat’ın peşine düştün ve onu iskelede yakaladın.' }] },

  i6b: { set: 'sariyer_sahil', mood: 'yangin', on: ['sermet', 'vedat', 'zeynep', 'cemil'], lines: [
    [N, 'İpi kesip Sermet’i omzuna alıyorsun. Pencere boşluğundan kayalara düşüyorsunuz. Arkada ev bir nefeste turuncuya dönüyor.', 'k8_sermet_kurtar'],
    [N, 'İskelede deniz polisinin projektörü yanıyor. Cemil Amir arabadan telsizle çağırmış. Vedat’ın teknesi iskeleden açılamadan duruyor.', 'k8_sermet_kurtar'],
    [N, 'Alevin içinden atlayıp iskeleye koşuyorsun. Vedat halatı çözüyor; üstüne atlıyorsun. İkiniz de tahtaların üstünde yuvarlanıyorsunuz.', 'k8_vedat_yakala'],
    [N, 'Arkada Zeynep ve koltuk değnekleriyle Cemil Amir Sermet’i sandalyesiyle birlikte kapıdan dışarı sürüklüyor.', 'k8_vedat_yakala'],
    [N, 'İskelenin ucunda Rıza Reis duruyor, Deniz Yıldızı’nın anahtarı avucunda. Vedat kontağa uzandığında elinin boş kaldığını hâlâ anlamamış.', 'g8_riza_anahtar'],
    [N, 'Rıza Reis’in penceresinde perde bir aralanıp kapanıyor. Ev ışığını söndürüyor.', 'g8_riza_eve'],
    ['vedat', 'Ben yalnızca zarfları alırım. Karaköy’de eski bir apartman, üçüncü kat, isimsiz bir posta kutusu. Hanımefendi’yi hiç görmedim.'],
    [N, 'Zeynep lokum kutusunu göğsüne bastırmış. Kutunun bir köşesi kararmış ama kapağı kapalı.']],
    next: 'i6c' },

  i6c: { set: 'sariyer_sahil', mood: 'gece', on: ['sermet', 'zeynep', 'cemil'], lines: [
    [N, 'Kayaların üstünde Sermet öksürüyor, takımı kurum içinde. Ellerine bakıyor; bileklerinde ipin izi.'],
    ['sermet', 'Kömür. Çocukken bana Kömür derlerdi. Bu gece gerçekten kömür oldum.'],
    ['cemil', 'Sana Kömür diyen bendim Sermet. Bir kere. Babana çuval taşırken. Unutmamışsın.'],
    [N, 'Sermet bir şey söylemiyor. Sonra başını Cemil Amir’in alçılı bacağına doğru eğiyor; bir özür gibi, bir selam gibi.'],
    [N, 'Ambulansın sireni sahil yolundan duyuluyor. Ev arkanızda çöküyor; bir çatı kirişi suya düşüyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Yaşıyorsun Sermet.', y: 1, cevap: 'Yaşıyorum. Ne işe yarar bilmiyorum.' }, { t: '(sus)', y: 0 }] }],
    next: 'i7s' },

  // Ek sahne (yan karakter): ambulansta Sermet'in annesi. Karşılığı i7c'de, hastane koridorunda.
  i7s: { set: 'sariyer_sahil', mood: 'gece', on: ['sermet'], soru: 'Sermet’in annesini kim arayacak?', lines: [
    [N, 'Ambulansın arka kapısı açık. Sermet sedyede, oksijen maskesini çenesine indirmiş. Bileklerindeki ip izleri morarmaya başlamış; kurumlu takımının cebinden bir lilyum yaprağı sarkıyor.'],
    ['sermet', 'Annem Çınaraltı’nda, yokuşun altında oturur. Sabah gazeteyi açınca beni ölü sanacak. Haberlerde “kaçak emlakçı” diyorlar.'],
    ['sermet', 'Arar mısın? Benim sesim titrer. Bir polis söylerse inanır.'],
    [N, 'Sağlıkçı kapıyı kapatmak için bekliyor, saatine bakıyor. Telefonunda Sermet’in az önce titreyen bir sesle yazdırdığı bir numara.']],
    ipucu: 'Bu adam altı yıl yaşlıların evlerini sattı. Şimdi kendi annesi için senden bir şey istiyor.',
    choices: [
      { t: 'Numarayı çevir: “Teyze, oğlunuz yaşıyor. Ben yanındayım.”', to: 'i7', set: 'g8_sermet_anne' },
      { t: 'Telefonu Sermet’in eline ver: “Titresin. Sen ara.”', to: 'i7', set: 'g8_sermet_kendin' }] },

  i7: { set: 'hastane', on: ['sermet', 'zeynep'], lines: [
    [N, 'Sabah dört. Hastane. Sermet bir yatakta, bileklerinde ip izleri, yüzü is. Elli dört zarf Zeynep’in kucağında.'],
    ['sermet', 'Bir şey daha söyleyeyim. Zümrüt takım teminat fotoğrafı için iki gece sigortanın stüdyosunda kaldı. Eksperin stüdyosunda. Ben götürdüm, ben aldım.'],
    ['sermet', 'Kutuyu açmadım. Açmam gerekmedi. Takım iki gece başkasının elindeydi.'],
    [N, 'İki gece. Eksperin stüdyosunda. Gerdanlığın yedi taşı.'],
    [N, 'Koridorda ayak sesleri. Müdür Hikmet ve yanında Kerem Kaya. Müdürün kravatı gevşek, yüzü kıpkırmızı.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Eksperin stüdyosu mu?', y: 1, cevap: 'Eksper Hanım’ın. Fotoğraf çekecekti. Çok titizdir.' }, { t: '(Zeynep’e bak)', y: 0 }] }],
    next: 'i7x' },

  i7x: { set: 'hastane', on: ['mudur', 'kerem', 'zeynep', 'ilgaz'], soru: 'Mektup kutusunu kime vereceksin?', lines: [
    ['mudur', 'İzinsiz bir operasyon. Raporlu bir amir. Bir çaylak. Bir yangın. Bu sabah bütün kanallarda olacak.'],
    ['mudur', 'Sana dün söylemiştim. Raporsuz konuşma demiştim. Sen raporsuz bir ev bastın.', 'k4_mudur_karsi'],
    ['mudur', 'Sana güvenmiştim. Kapım açıktı. Sen o kapıdan değil, pencereden girmeyi seçtin.', 'k4_mudur_sus'],
    [N, 'Müdür Zeynep’e dönüyor: “Dün gece sizi üç kere aradım komiser. Açmadınız. Neden açmadığınızı şimdi anlıyorum.”', 'g8_tel_kapali'],
    [N, 'Müdür alçılı bacağa bakıyor: “Cemil Bey dün gece domates suladığını söyledi. Hoparlörden dalga sesi geliyordu.”', 'g8_tel_cemil'],
    ['mudur', 'Kimliğin ve silahın masama. Bugünden itibaren görevden uzaklaştırıldın. Komiser, size de on beş gün zorunlu izin.'],
    [N, 'Kerem bir şey söylemiyor. Gözü Zeynep’in kucağındaki kutuda. Koridorun ucunda bir eczane poşetiyle Ilgaz duruyor.']],
    ipucu: 'Bu kutu bütün dosyanın kalbi. Kime verirsen, sabaha onun elinde olacak.',
    choices: [
      { t: 'Kutuyu Zeynep’in kucağında bırak: “Delil komiserin. Tutanakla.”', to: 'i7b', set: 'k8_kutu_zeynep', guven: { zeynep: +1 }, adim: 'e8_han.kutu',
        buyuk: 'Mektup kutusunu Zeynep’e emanet ettin.' },
      { t: 'Kutuyu Ilgaz’a uzat: “Eczanenin kasasına. Sabaha kadar.”', to: 'i7b', set: 'k8_kutu_ilgaz', guven: { ilgaz: +1 }, adim: 'e8_han.kutu',
        buyuk: 'Mektup kutusunu Ilgaz’ın eczanesine emanet ettin.' },
      { t: 'Kutuyu müdüre ver: “Usulüne uygun müdürüm.” Önce telefonla son bir fotoğraf çek.', to: 'i7b', set: 'k8_kutu_mudur', guven: { cemil: -1 }, adim: 'e8_han.kutu',
        buyuk: 'Mektup kutusunu müdüre verdin. Elinde yalnızca bir fotoğraf var.' }] },

  i7b: { set: 'hastane', on: ['mudur', 'kerem', 'zeynep', 'ilgaz'], lines: [
    [N, 'Zeynep kutuyu bir delil poşetine koyup imzalıyor, müdürün önünde. Müdür bir şey diyemiyor.', 'k8_kutu_zeynep'],
    [N, 'Ilgaz kutuyu iki eliyle alıyor. “Kasada” diyor, “şifresini bir ben bilirim, bir de babaannem.” Koridordan çıkıyor.', 'k8_kutu_ilgaz'],
    [N, 'Müdür kutuyu alıp Kerem’e uzatıyor. “Hukuki inceleme” diyor. Kerem kutuyu alıyor; kaşlarının arasındaki çizgi kayboluyor.', 'k8_kutu_mudur'],
    [N, 'Ilgaz koridorun ucundan yaklaşıyor, elinde bir termos. “Sabah uğrayacaktın” diyor. “Ben getirdim. Ilık.”', 'g8_ilgaz_sabah'],
    [N, 'Ilgaz koridorun ucunda duruyor, yaklaşmıyor. Dün geceki “Tamam.”ın sonundaki nokta aklına geliyor.', 'g8_ilgaz_kisa'],
    [N, 'Kimliğini ve silahını müdürün eline bırakıyorsun. On iki gün önce bu kimliği ilk kez cebine koymuştun.'],
    ['zeynep', 'Bu bitmedi. Sadece rozet gitti.']],
    next: 'i7c' },

  i7c: { set: 'hastane', on: ['zeynep', 'kerem'], lines: [
    [N, 'Müdür koridordan çıkıyor. Kerem kalıyor. Zeynep’le aralarında iki adım; altı yıldır kapanmayan iki adım.'],
    ['kerem', 'Zeynep. Babamızın dosyası. Fenerkapı. Hiç okudun mu?'],
    ['zeynep', 'Okumadım. Okusaydım seninle konuşmak zorunda kalırdım.'],
    [N, 'Kerem bir şey söyleyecek gibi oluyor. Kaşlarının arasındaki çizgi derinleşiyor, sonra yalnızca başını sallayıp gidiyor.'],
    [N, 'Telefonuna bir mesaj düşüyor, bilmediğin bir numaradan: “Allah razı olsun evladım. Oğlum yaşıyormuş. Kapım hep açık.” Sermet’in annesi.', 'g8_sermet_anne'],
    [N, 'Sermet’in odasının kapısı aralık. Telefonda konuşuyor, sesi titriyor: “Anne. Benim. Yaşıyorum. Ağlama.”', 'g8_sermet_kendin']],
    tepki: [{ satir: 2, secenekler: [{ t: '(araya girme)', y: 1 }, { t: 'Konuşun artık.', y: -1, cevap: 'Zeynep sana bakmıyor. “Bu senin işin değil.”' }] }],
    next: 'i8' },

  i8: { set: 'hastane', son: true, on: ['leyla'], lines: [
    [N, 'Sabah altı. Hastanenin asansörü. Kapı kapanmak üzereyken bir el uzanıyor; sargılı bir el. Kapı yeniden açılıyor.'],
    [N, 'Leyla. Taburcu olmuş. Kucağında bir demet beyaz lilyum, yakasında bir broş: küçük, altın bir lale; ortasında yeşil, sisli bir taş.'],
    ['leyla', 'Günaydın çaylak. Duydum. Kimliğini almışlar. Çok yazık.'],
    [N, 'Asansör aşağı iniyor. Leyla düğmelere bakıyor, sana değil. Lavanta kokusu kabinin içini dolduruyor.'],
    ['leyla', 'İnsan bir gün her şeyini kaybeder. Kimi yirmi iki yıllık arşivini, kimi rozetini. Önemli olan ne kaldığıdır.'],
    [N, 'Kapı açılıyor. Leyla çıkarken dönüyor; broşundaki taş floresanın altında bir an parlıyor. İçinde bir bahçe var.'],
    ['leyla', 'İyi geceler çaylak. Kalemini düz tut.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Sizin eliniz nasıl?', y: 0, cevap: 'Elim mi? İyileşir. Her şey iyileşir.' }, { t: '(broşa bak)', y: 0 }] }],
    gelecek: 'Rozet yok, telsiz yok, Zeynep izinde, Cemil Amir alçıda. Ama Liman Kafe’nin arka odası boş ve Tarık bir posta kutusunu hatırladı.' }
  }
};
