import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 4: "Kahvehane Münazarası"
// Mekânlar: kuzguncuk_oda (prova), bahce (Hayriye'nin bahçesi, tavla), kafe (kahvehane, münazara), kafe/gergin, kuzguncuk/gece.
// KARAKTERLER: tahsin, nuran, hayriye, deniz, cevdet, oguz, semih.
// Okunan: intikam_var / intikam_yok, deniz_tebrik / deniz_igne, iskele_yardim, oguz_yardim / oguz_laf.
// Bu bölümün bayrakları:
//   prova_kagit / prova_kalp             babanın konuşması
//   tavla_yen / tavla_yenil              Hayriye Teyze'yle tavla
//   mun_durust / mun_saldiri / mun_espri münazarada babana fısıldadığın

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev s4_munazara, yan s4_yan. d1 süreli karar (varsayılan tavla_yenil).
  //   d3w -> g4sira (sıra): ışıklar gelince Semih canlı yayını kurguluyor, münazaranın anları sırayla -> g4_kurgu_dogru / g4_kurgu_karisik (d5’te) -> d3x
  //   d3z -> g4sohbet (sohbet): Oğuz bostandan yazıyor, telin köşesi açık -> g4_oguz_gel / g4_oguz_uzak (5. bölüm e2’de) -> d4
  start: 'g4soguk',
  onceki: [
    ['Afiş gecesi bitti. Babanın yüzü Kuzguncuk’un duvarlarında.'],
    ['Matbaadan yüzlerce afiş aldınız.', 'afis_cok'],
    ['Matbaadan az afiş aldınız. Her biri değerli.', 'afis_az'],
    ['Gece iskelede Deniz’e yardım ettin.', 'iskele_yardim'],
    ['Gece iskelede Deniz’le yarıştın.', 'iskele_rekabet'],
    ['Yırtılan afişlerin cevabını verdiniz.', 'intikam_var'],
    ['Yırtılan afişlere cevap vermediniz.', 'intikam_yok']],
  gorevler: [
    { id: 's4_munazara', ad: 'Kahvehane münazarası', alt: 'Üç aday, üç sandalye, bir çay kaşığı. Beş bin kişi canlı izliyor.',
      adimlar: [{ id: 'prova', ad: 'Babana kâğıtsız konuşmayı öğret' }, { id: 'minibus', ad: 'Minibüsü birlikte it' }, { id: 'cevap', ad: 'Bostan sorusuna babanı hazırla' },
        { id: 'kurgu', ad: 'Semih’le münazarayı kurgula' }, { id: 'tane', ad: 'Kehribar taneyi geri ver' }], gerek: 3,
      odul: { set: 's4_munazara', guven: { oy: +1 }, not: 'Rıza Abi kahvehanenin camına babanın afişini yapıştırdı. Cevdet’inkinin hemen yanına. Bir santim yukarı.' } },
    { id: 's4_yan', ad: 'Bostanın feneri', yan: true, alt: 'Münazaradan sonra bir marangoz, bir tel örgü, bir açık köşe.',
      adimlar: [{ id: 'oguz', ad: 'Oğuz’a bostana geleceğini yaz' }], gerek: 1,
      odul: { not: 'Oğuz telin açık köşesine bir domates fidesi dikti. “Bekçi” dedi. “Domates kimseyi geçirmez.”' } }],
  nodes: {
    g4soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Bir çay kaşığı bir bardağa vuruyor. Tın tın. Kırk yıllık bir kahvehane susuyor.'],
      [N, 'Bir sehpaya dikilmiş bir telefon. Ekranda bir sayı büyüyor: beş bin.'],
      [N, 'Sonra elektrik kesiliyor. Kırk telefonun ışığı aynı anda yanıyor, kırk küçük fener.'],
      [N, 'Bu karanlıktan önce bir adam dört sayfalık konuşmasında on iki kere aynı şeyi söyleyecek. Cuma sabahı. Kuzguncuk.']],
      next: 'd0' },

    d0: { set: 'kuzguncuk_oda', bolum: 'Bölüm 4 · Kahvehane Münazarası', on: ['tahsin', 'nuran'], lines: [
      [N, 'Cuma sabahı. Salonda baban. Ayakta. Elinde dört sayfa. Kendi el yazısı. Konuşma.'],
      ['tahsin', '“Değerli Kuzguncuklular. Ben Tahsin. Otuz sekiz yıl...”'],
      [N, 'Annen koltukta, örgü örüyor. Her “otuz sekiz yıl”da bir ilmek kaçırıyor. Sayıyor. On iki.'],
      ['nuran', 'Tahsin, dört sayfada on iki kere otuz sekiz yıl dedin. İnsanlar senin yaşını biliyor.'],
      [N, 'Baban kâğıtlara bakıyor. Sonra sana. Bir kampanya müdürü kararı.']],
      ipucu: 'Hayriye Teyze kâğıttan okuyana oy vermez. Babanın kalbini mi, kâğıdını mı sahneye çıkaracaksın?',
      choices: [
        { t: '“Kâğıttan oku baba. Ama yarısını sil.”', to: 'd0b', set: 'prova_kagit', guven: { baba: +1 } },
        { t: '“Kâğıdı bırak. Postacıyken kapıda ne konuşuyorsan onu konuş.”', to: 'd0b', set: 'prova_kalp', adim: 's4_munazara.prova', guven: { oy: +1 } }] },

    d0b: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban kalemi alıyor. Siliyor. Siliyor. İki sayfa kalıyor. Altı tane otuz sekiz yıl. Annen “ilerleme” diyor.', 'prova_kagit'],
      [N, 'Baban kâğıtları katlıyor. Cebine koyuyor. Kapıya yürüyor, geri dönüyor, kapıyı çalıyor, kendi evinin kapısını. Annen açıyor. Baban: “Günaydın Nuran Hanım, mektubunuz var. Bir de oyunuzu isteyecektim.” Annen kahkahayı basıyor.', 'prova_kalp'],
      [N, 'Telefonun titriyor. Hayriye Teyze. “Babanı bana gönder. Konuşmadan önce benimle tavla oynasın. Bütün adaylar oynar. On sekiz yıldır.”']],
      next: 'd0c' },

    d0c: { set: 'kuzguncuk_oda', on: ['tahsin', 'semih', 'nuran'], tepki: [{ satir: 3, secenekler: [{ t: 'Aynı Cevdet, Semih!', y: 1, ifade: 'kahkaha', cevap: 'Hizmet süreklidir kardeşim!' }, { t: '(süreyi tut)', y: 0 }, { t: 'Abartma Semih.', y: -1, cevap: 'Abartmıyorum, gözlemliyorum.' }] }], lines: [
      [N, 'Semih pencereden giriyor. Kapı varken. Elinde bir tespih. Plastik. Pazardan. Bir de bir kâğıt bıyık.'],
      [N, 'Semih bıyığı yapıştırıyor. Tespihi sallıyor. Koltuğa oturuyor. Bacak bacak üstüne. Gülümsüyor. On sekiz yıllık gülüş. Kusursuz bir taklit.'],
      [N, 'Annen örgüyü bırakıyor. Bir tablet yerine bir tepsi alıyor. Saçını omzuna atıyor. “QR kod!” diyor. “Uygulama! Yulaf!” Annen Deniz oldu.'],
      ['semih', 'Tahsin Bey, on sekiz yıldır bu mahalleye hizmet ediyorum. Siz ne yaptınız? Mektup mu getirdiniz?'],
      [N, 'Baban bir an kalakalıyor. Semih’e bakıyor, bıyığa, tespihe. Sonra gülmemek için dudağını ısırıyor. Isırıyor. Patlıyor. Kahkaha. Antrenman bitiyor.'],
      ['tahsin', 'Bir daha. Ciddi. Ciddi olacağım. Semih, bıyığını düzelt, yamuk.']],
      next: 'd1' },

    d1: { sure: 10, set: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Hayriye Teyze’nin bahçesi. İki erik ağacı, bir çardak, bir tavla. Tahtası 1961’den. Kocasının.'],
      [N, 'Kedi masanın üstünde. Adı Bülbül. Hiç ötmez.'],
      ['hayriye', 'Cevdet her seçimden önce gelir. Oynar. Hep kaybeder. Bilerek. Ben de bilirim bilerek kaybettiğini. Yine de oyumu ona veririm. Çünkü kaybetmeyi biliyor.'],
      [N, 'Zarlar. Baban altı-beş atıyor. Hayriye Teyze dü-şeş. Baban terliyor.'],
      [N, 'Yirmi dakika. Taşlar ortada. Son hamle babanda. Baban sana bakıyor. Gözüyle soruyor. Kazanırsa Hayriye Teyze’yi yenmiş olacak. Kaybederse Cevdet gibi.']],
      ipucu: 'Hayriye Teyze bir oy değil, bir sokak. Ona karşı nasıl oynadığın, sokağın sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Başınla işaret et: kazan.', to: 'd1b', set: 'tavla_yen', guven: { baba: +1 } },
        { t: 'Gözünü kaçır: kaybet.', to: 'd1b', set: 'tavla_yenil', varsayilan: true }] },

    d1b: { set: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Baban taşı oynuyor. Kapı kapanıyor. Mars. Hayriye Teyze tahtaya bakıyor. Uzun. Sonra kahkahayı basıyor. Bülbül masadan atlıyor.', 'tavla_yen'],
      ['hayriye', 'On sekiz yıl. İlk defa biri beni yendi. Tahsin, sen ya çok aptalsın ya çok dürüst. İkisi de muhtara yakışır.', 'tavla_yen'],
      [N, 'Baban yanlış taşı oynuyor. Bilerek. Hayriye Teyze bakıyor. Gözlerini kısıyor. “Sen de mi?” diyor. “Sen de mi bilerek?” Baban kızarıyor. Hayriye Teyze iç çekiyor. “Bu mahallede bir kişi de beni gerçekten yenmeyecek mi?”', 'tavla_yenil'],
      [N, 'Hayriye Teyze tahtayı kapatıyor. Bir şey söylüyor, bakmadan.'],
      ['hayriye', 'Bu akşam bir soru soracağım. Üçünüze de. Hazırlıklı gel. Ama cevabı kâğıttan okuma. Kâğıttan okuyana oy vermem. Kırk yıl kocamın mektuplarını okudum, yalanı kâğıttan tanırım.']],
      next: 'd1d' },

    d1d: { set: 'kuzguncuk', on: ['tahsin', 'semih'], lines: [
      [N, 'Hayriye Teyze’nin kapısından çıkıyorsunuz. Sokağın başından bir müzik. Davul, zurna, bir de bir erkek sesi. Hoparlörden.'],
      [N, '“Cevdet yine Cevdet! Hizmet süreklidir! Cevdet yine Cevdet!” Beyaz bir minibüs. Üstünde iki hoparlör, yanında Cevdet’in on sekiz yıllık gülüşü.'],
      [N, 'Minibüs dar sokağa giriyor. Şoför direksiyonu kırıyor. Ayna bir saksıya değiyor. Saksı düşmüyor. Minibüs ilerliyor. Sonra duruyor. Sıkıştı.'],
      [N, 'Şoför geri vitese takıyor. Tekerlek dönüyor, minibüs dönmüyor. Hoparlör çalmaya devam ediyor. “Hizmet süreklidir!” Minibüs kıpırdamıyor.'],
      ['semih', 'Amca. Bu tarihi bir an. Çekiyorum. Rakip minibüs çamurda. Yorumları düşünemiyorum bile.'],
      [N, 'Baban minibüse bakıyor. Sonra kendi ellerine. Otuz sekiz yıl, sıkışan her kamyoneti itti. Postacının işi değildi. Yine de itti.']],
      ipucu: 'Rakibin minibüsü sıkıştı. İtersen bir şey olur, çekersen başka bir şey. İkisini de bütün sokak görür.',
      choices: [
        { t: 'Babanla minibüsün arkasına geç. “Üç deyince!”', to: 'd1e', set: 'minibus_it', adim: 's4_munazara.minibus', guven: { baba: +1, oy: +1 } },
        { t: '“Çek Semih. Hizmet süreklidir, minibüs değil.”', to: 'd1e', set: 'minibus_cek', guven: { oy: +1 } }] },

    d1e: { set: 'kuzguncuk', on: ['tahsin', 'semih'], lines: [
      [N, 'Üç. İtiyorsunuz. Minibüs inliyor. Bir milim. İki. Fırıncı Hamdi koşup geliyor. Papaz süpürgesini bırakıp geliyor. Minibüs kurtuluyor.', 'minibus_it'],
      [N, 'Hoparlör hâlâ çalıyor. “Cevdet yine Cevdet!” Baban minibüsün arkasında, elleri tozlu, Cevdet’in şarkısıyla nefes nefese. Şoför camdan sarkıyor. “Sağ ol abi” diyor. Kime oy vereceğini söylemiyor. Ama korna çalıyor. İki kere.', 'minibus_it'],
      [N, 'Semih çekiyor. Minibüs sıkışık, hoparlör çalıyor. Bir çocuk minibüsün yanına geçip dans etmeye başlıyor. Sonra iki çocuk. Bir halay.', 'minibus_cek'],
      [N, 'Video on dakikada mahalle grubunda. Başlık: “Hizmet süreklidir ama minibüs değil.” Cevdet’in şoförü minibüsten inip yürüyerek gidiyor.', 'minibus_cek'],
      [N, 'Baban saatine bakıyor. “Berber” diyor. “Münazaraya kulakla çıkılmaz. Kulak kısa olacak.”']],
      next: 'd1x' },

    d1x: { set: 'sokak', on: ['tahsin'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok yakışıklısın!', y: 1, ifade: 'kahkaha', cevap: 'Biliyorum. Otuz sekiz yıldır.' }, { t: '(fotoğraf çek)', y: 0 }, { t: 'Bıyık kalsın baba!', y: -1, ifade: 'saskin', cevap: 'Bıyığa dokunan olmaz!' }] }], lines: [
      [N, 'Öğleden sonra. Berber Nihat’ın dükkânı. Kuzguncuk’un tek berberi. Bir koltuk, bir ayna, bir radyo, kırk yıllık bir kolonya şişesi.'],
      [N, 'Baban koltukta. Berber makası şaklatıyor. “Münazara mı?” diyor. “O zaman kısa. Kısa saç dürüst görünür. Uzun saç vaat eder.”'],
      ['tahsin', 'Nihat, sadece ensem. Bir de kulak. Bıyığa dokunma. Annen bıyığı sever.'],
      [N, 'Berber radyonun sesini kısıyor. Fısıldıyor. Sabah Cevdet gelmiş. Saçını boyatmış. Siyaha. On yaş genç görünmek için. Boya biraz fazla kaçmış. Alnında bir leke.'],
      [N, 'Kapıdan bir müşteri giriyor. Sakal tıraşı. Babanı aynada görüyor. “Kepçe amca!” Baban aynadan el sallıyor. Berber makası bırakıyor. “Kıpırdama” diyor. “Kulağını keserim.”'],
      [N, 'Berber kolonyayı babanın ensesine döküyor. Limon. Baban yanıyor. Bağırmıyor. Gözleri yaşarıyor. “Münazara gözyaşı” diyor berber. “İyi gelir. Samimi görünürsün.”'],
      [N, 'Baban aynada kendine bakıyor. Ensesi kısa, kulakları açık, bıyık yerinde. Altmış dört yaşında bir aday. “Fena değil” diyor. Berber para almıyor. “Kazanırsan” diyor. “Bir afişini camıma as.”']],
      next: 'd1y' },

    d1y: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], tepki: [{ satir: 4, secenekler: [{ t: 'Yakışıklısın yine de.', y: 1, ifade: 'utangac', cevap: 'Yakışıklılık okumaya yetmiyor.' }, { t: '(çekmeceye bak)', y: 0 }, { t: 'Her gün kaybediyorsun!', y: -1, ifade: 'kizgin', cevap: 'Her gün bulurum ama!' }] }], lines: [
      [N, 'Akşam altı. Annen ütü masasında. 1994’ün kravatı. Bir karış. Annen buharı basıyor. Kravat bir karış yarım oluyor.'],
      [N, 'Baban odadan odaya yürüyor. Bir çekmece. Bir çekmece daha. Koltuğun minderini kaldırıyor. Altında üç kumanda, bir tarak, bir eski bayram harçlığı.'],
      [N, 'Baban gözlüğünü arıyor. Okuma gözlüğünü. Her akşam arar. Her akşam bulur. Genelde alnında.'],
      [N, 'Annen alnına bakıyor. Alnında yok. Annen bir an duruyor. Ütüyü bırakıyor. Bu sefer gerçekten kayıp.'],
      ['tahsin', 'Gözlüğüm! Gözlüksüz kâğıt okunmaz! Münazara iki saat sonra!'],
      ['nuran', 'Gözlük yoksa kâğıt da yok. Belki hayırlısı budur.'],
      [N, 'Gözlük bulunmuyor. Kapıdan çıkarken baban montunun cebini yokluyor. Bir gözlük kılıfı. Boş. Kılıfı cebine geri koyuyor. Umudu da.']],
      next: 'd1c' },

    d1c: { set: 'sokak', mood: 'gece', on: ['tahsin', 'semih'], lines: [
      [N, 'Akşam yedi. Kahvehaneye yürüyüş. Baban önde. Kravat. Semih arkada, telefonla. Sen ortada, babanın kâğıtlarını tutuyorsun.'],
      [N, 'Yokuşta bir çocuk babanı görüyor. “Kepçe amca!” diye bağırıyor. Baban duruyor. Çocuğa el sallıyor. Çocuk koşup kaçıyor.'],
      [N, 'Bir balkondan bir teyze: “Tahsin! Kolay gelsin! Cevdet’i rezil et!” Bir başka balkondan bir amca: “Tahsin! Cevdet’e laf atma, ayıp!” İki balkon birbirine bağırmaya başlıyor.'],
      [N, 'Baban bir sokak lambasının altında duruyor. Kâğıtlarını senden alıyor. Bakıyor. Sonra katlayıp cebine koyuyor.', 'prova_kagit'],
      [N, 'Kahvehanenin ışıkları görünüyor. Kapıda kalabalık. Bir sigara dumanı bulutu. Bir televizyon kapanıyor, içeriden “ohh” sesleri. Maç vardı.']],
      next: 'd2' },

    d2: { set: 'kafe', mood: 'gece', on: ['cevdet', 'deniz', 'tahsin'], tepki: [{ satir: 5, secenekler: [{ t: 'Çöp de mi akıllı?', y: -1, ifade: 'kahkaha', cevap: 'Akıllı olan sizden fazlası.' }, { t: '(gülme)', y: 0 }, { t: 'Fikir güzel aslında.', y: 1, ifade: 'gulumse', cevap: 'Teşekkürler. Biri anladı sonunda.' }] }], lines: [
      [N, 'Akşam sekiz. Kahvehane. Okey masaları yan yana dizilmiş. Bir sahne. Üç sandalye. Televizyon kapalı. Kırk yılda ilk defa.'],
      [N, 'Kahvehane dolu. Ayakta kalanlar kapıda. Semih telefonu bir sehpaya dikmiş. Canlı. Beş bin kişi.'],
      [N, 'Ortada Cevdet. Takım elbise, tespih, gülüş. Solda Deniz. Keten ceket, tablet. Sağda baban. 1994’ün kravatı.'],
      [N, 'Moderatör kahveci Rıza Abi. Elinde bir çay kaşığı. Bardağa vuruyor. Tın tın. Herkes susuyor.'],
      ['cevdet', 'On sekiz yıl. Yollar, kaldırımlar, çöp. Ben buradayım. Kapım açık. Bakkalım açık. Veresiye defterim açık.'],
      ['deniz', 'Kuzguncuk dijitalleşmeli. Uygulama. Şikâyetler on dakikada çözülsün. QR kodlu çöp kutusu.'],
      [N, 'Kahvehanenin arkasından bir ses. “QR kodlu çöp mü? Çöp kutusu telefona mı bakacak?” Kahkaha.'],
      [N, 'Sıra babanda. Baban ayağa kalkıyor. Ağzını açıyor. Kahvehane bekliyor.']],
      next: 'd2b' },

    d2b: { set: 'kafe', mood: 'gece', on: ['cevdet', 'deniz', 'tahsin'], lines: [
      [N, 'Rıza Abi kaşığı bardağa vuruyor. Tın tın. “Babanın konuşmasından önce halk soruları” diyor. “Kısa. Okey masası başına bir soru.”'],
      [N, 'Birinci masa. Bir kadın. “Kedilerin mama kabı her gece kayboluyor. Kim alıyor?” Cevdet: “Belediyeyle görüşeceğim.” Deniz: “Uygulamada kedi haritası olacak.” Kadın oturuyor. Memnun değil.'],
      [N, 'İkinci masa. Necati amca ayağa kalkıyor. Gözlüğü alnında. Telefonunu havaya kaldırıyor. Yazılar kocaman.', 'telefon_tamir'],
      [N, 'İkinci masa. Necati amca ayağa kalkıyor. Telefonunu havaya kaldırıyor. Ekran hâlâ karınca. “Bunu kim büyütecek?” diyor. Kahvehane sana bakıyor.', 'telefon_ret'],
      ['tahsin', 'Necati abi, sorunu söyle. Biz büyütürüz.'],
      [N, 'Necati amca boğazını temizliyor. “Benim sorum şu. Muhtarlığa gidiyorum, kâğıt veriyorlar, yazılar küçük. Kimse okumuyor. Kim büyütecek?”'],
      [N, 'Cevdet gülümsüyor: “Necati abi, ben okurum sana.” Deniz: “Dijital olunca büyütürsün.” Necati amca babana dönüyor. Bekliyor.'],
      ['tahsin', 'Ben her kâğıdı kapına getiririm. Okurum. Yüksek sesle. Otuz sekiz yıl başkalarının mektubunu okudum, muhtarlığın kâğıdını da okurum.'],
      [N, 'Necati amca oturuyor. Başını sallıyor. Arkasındaki masada iki amca birbirine bakıyor. Biri ötekine bir şey fısıldıyor. Öteki başını sallıyor.']],
      next: 'd3' },

    d3: { set: 'kafe', mood: 'gergin', on: ['tahsin', 'hayriye', 'cevdet', 'deniz'], lines: [
      [N, 'Baban konuşuyor. İki sayfa. Ama kâğıda bakmıyor. Bakmaya çalışıyor, gözlüğü evde kalmış. Kâğıt elinde boş bir yaprak gibi.', 'prova_kagit'],
      [N, 'Baban konuşuyor. Kâğıtsız. Kapıları anlatıyor. Kimin kapısı kaçta açılır. Kimin köpeği postacıyı ısırır. Gülüşmeler.', 'prova_kalp'],
      [N, 'Sonra Hayriye Teyze ayağa kalkıyor. Bastonuyla. Kahvehane susuyor. Bülbül kucağında.'],
      ['hayriye', 'Benim sorum bir tane. Bostan. Tel örgü çekildi. Kim çekti? Neden? Bu bostan benim kocamın gençliği. Üçünüz de söyleyin. Bostan ne olacak?'],
      [N, 'Cevdet’in tespihi duruyor. Bir saniye. Sonra gülümsüyor. “Belediyenin işi Hayriye abla. Ben sadece muhtarım. Yenileme. Güzelleşecek.”'],
      ['deniz', 'Bostan kamusal alan olarak kalmalı. Bir kafe, bir oyun alanı, bir...'],
      [N, '“Kafe mi?” Kahvehanenin kapısından bir ses. Oğuz. Elleri toprak. Ayakta. “Bir kafe daha mı? Bir incir ağacının dibine?”'],
      [N, 'Sıra yine babanda. Baban sana bakıyor. Kalabalığın arasından. Bir şey fısıldaman lazım. Bir saniyen var.']],
      ipucu: 'Babanın bostan hakkında bildiği bir şey yok, ama hissettiği var. Ona ne fısıldadığın, bu mahallenin babanı neyle hatırlayacağını belirler.',
      choices: [
        { t: 'Fısılda: “Bilmiyorum de. Ama öğreneceğim de.”', to: 'd3b', set: 'mun_durust', adim: 's4_munazara.cevap', guven: { oy: +1, baba: +1 } },
        { t: 'Fısılda: “Cevdet’e sor. Tel örgüyü kim imzaladı?”', to: 'd3b', set: 'mun_saldiri', adim: 's4_munazara.cevap', guven: { oy: +1 } },
        { t: 'Fısılda: “İnciri anlat. Saklambacı.”', to: 'd3b', set: 'mun_espri', adim: 's4_munazara.cevap', guven: { oguz: +1, oy: +1 } }] },

    d3b: { set: 'kafe', mood: 'gergin', on: ['tahsin', 'cevdet', 'oguz'], lines: [
      ['tahsin', 'Bilmiyorum. Doğrusu bu. Ama bir postacı bilmediği adresi bulur. Ben bu tel örgünün adresini bulacağım.', 'mun_durust'],
      [N, 'Hayriye Teyze başını sallıyor. Bir kere. Oturuyor.', 'mun_durust'],
      ['tahsin', 'Cevdet. Tel örgü çekilirken muhtarlık kaşesi lazım. Sen bastın mı o kaşeyi?', 'mun_saldiri'],
      [N, 'Kahvehane donuyor. Cevdet’in gülüşü bir derece düşüyor. “Tahsin” diyor. “Postacılık bitti. Mektup mu soruyorsun?” Ama cevap vermiyor. Herkes bunu fark ediyor.', 'mun_saldiri'],
      ['tahsin', 'O incirin arkasında bu mahallenin bütün çocukları saklandı. Bizimki de. Hep bulurduk. İncir çok ince. Şimdi incirin arkasına bir rezidans saklanıyorsa onu da buluruz.', 'mun_espri'],
      [N, 'Kahkaha, sonra sessizlik. Rezidans kelimesi kahvehanede dolaşıyor. Kimse söylememişti. Baban da bilmeden söyledi. Cevdet’in tespihi düşüyor. Yere. Eğilip alıyor.', 'mun_espri'],
      [N, 'Oğuz kapıda. Sana bakıyor. Bir başparmak kaldırıyor. Sonra kayboluyor.']],
      next: 'd3w' },

    d3w: { set: 'kafe', mood: 'gece', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Elektrik kesildi. Bir anda. Kahvehane karanlık. Bir çay bardağı düşüyor. Kırk telefonun ışığı aynı anda yanıyor, kırk küçük fener.'],
      [N, 'Karanlıkta bir ses. Kapının yanından. Alçak. Telefonla konuşan biri. “Şimdi değil Murat Bey. Sonra. Kalabalık.” Cevdet’in sesi. Kısa ve sert.'],
      [N, 'Telefon ışıkları kapıya dönüyor. Cevdet telefonunu cebine koyuyor. Gülümsüyor. “Sigortaya bakın” diyor. “On sekiz yıldır bu sigorta atar.”'],
      [N, 'Rıza Abi sigortayı kaldırıyor. Işıklar geliyor. Televizyon kendiliğinden açılıyor. Maç. Gol tekrarı. Kahvehanenin yarısı bir an seçimi unutuyor.'],
      [N, 'Baban sana bakıyor. O da duydu. Murat Bey. Postacının hafızasında bir isim daha. Bir adres daha.']],
      next: 'g4sira' },

    // Mini oyun (sıra): Semih münazarayı kurguluyor.
    g4sira: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], lines: [
      ['semih', 'Yayın bitmeden kısa bir kurgu atacağım. En iyi anlar. Sırayla söyle, ben keseyim.'],
      ['tahsin', 'Benim on iki kere otuz sekiz yıl dediğim yerleri kes.'],
      ['semih', 'Tahsin amca, onlar en çok beğenilen yerler.'],
      ['tahsin', 'Beğenilen ne demek? Kim beğendi?'],
      ['semih', 'Beş bin kişi. Kalp atıyorlar.'],
      ['tahsin', 'Kalp mi atıyorlar? Mektup atsınlar. Kalp kaybolur, mektup kalır.'],
      ['semih', 'Yorumlarda biri yazmış: “Bu adam benim mektubumu getirirdi.”'],
      ['tahsin', 'Kim yazmış? Adı ne? Hangi sokak?'],
      [N, 'Semih telefonunu sana uzatıyor. Baban adres soruyor, Semih sıra soruyor. Ekranda kırk dakikalık bir yayın, bir sürü yorum.']],
      ipucu: 'Önce çay kaşığı, sonra adaylar sırayla. Hayriye Teyze’nin sorusu adaylardan sonra geldi. Karanlık en sonda.',
      oyun: { tur: 'sira', soru: 'Münazaranın anlarını Semih’e sırayla söyle.', hata: 3, kartlar: [
        'Rıza Abi bardağa vuruyor: tın tın.',
        'Cevdet: “Veresiye defterim açık.”',
        'Deniz: “QR kodlu çöp kutusu.”',
        'Hayriye Teyze: “Bostan ne olacak?”',
        'Oğuz kapıda: “Bir kafe daha mı?”',
        'Karanlıkta bir ses: “Şimdi değil Murat Bey.”'] },
      choices: [
        { t: 'Münazarayı Semih’e sırayla söyledin.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_kurgu_dogru', guven: { oy: +1 }, adim: 's4_munazara.kurgu' },
        { t: 'Kurgu birbirine girdi.', to: 'g4sira_kotu', set: 'g4_kurgu_karisik' }] },

    g4sira_iyi: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], lines: [
      ['semih', 'Son kareyi karanlıkta bırakıyorum. “Şimdi değil Murat Bey.” Siyah ekran. Altına bir soru işareti.'],
      ['tahsin', 'Soru işareti iyi. Postacı soru işaretli mektubu hep önce dağıtır.']],
      next: 'd3x' },

    g4sira_kotu: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], lines: [
      ['semih', 'Oğuz abi Hayriye Teyze’den önce mi girdi? Yorumlarda biri düzeltti bile. Kuzguncuk her şeyi izliyor.'],
      [N, 'Semih kurguyu baştan açıyor. Baban omzunun üstünden bakıyor, gözlüksüz, ekrana burnunu sokarak.']],
      next: 'd3x' },
    d3x: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Münazara bitiyor. Ama kahvehane bitmiyor. Herkes ayağa kalkmış. Herkes konuşuyor. Bir okey masası devriliyor. Taşlar yere saçılıyor.'],
      [N, 'İki amca taşları topluyor. Kavga ediyorlar. “Bu benim on üçüm!” “Senin on üçün dün bitti!”'],
      [N, 'Semih telefonunu kaldırıyor. Yorumlar akıyor. “QR kodlu çöp kutusu” şimdiden bir çıkartma olmuş. Biri çizmiş: bir çöp kutusu, gözlüklü, telefonla kendini okutuyor.'],
      ['semih', 'Beş bin kişi izledi. Cevdet abinin cevap vermediği yerde yorumlar ikiye katlandı. İnsanlar susanı fark eder.'],
      [N, 'Hayriye Teyze çantasından bir kutu çıkarıyor. Kurabiye. Kedi şeklinde. Bülbül şeklinde aslında. Kahvehanede dağıtıyor. Herkese. Cevdet’e de.'],
      ['hayriye', 'Münazaradan sonra kurabiye yenir. Kocam öyle derdi. Kavga eden şekerle barışır.'],
      [N, 'Cevdet kurabiyeyi alıyor. Bakıyor. Bir kedi. Isırıyor. Bir şey demiyor. Kahvehaneden çıkıyor. Kapıda tespihi elinden düşüyor. Kimse görmüyor. Sen görüyorsun. Tespihi alıp masaya koyuyorsun. Bekliyor. Sahibini.']],
      next: 'd3y' },

    d3y: { set: 'kafe', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Kahvehane boşalıyor. Masada tespih. Kehribar. Bekliyor. Kapı açılıyor. Cevdet geri gelmiş. Gözleri masada.'],
      [N, 'Cevdet tespihi alıyor. Taneleri parmaklarıyla sayıyor. Alışkanlık. Bir yerde duruyor. Bir boşluk. İp görünüyor.'],
      [N, 'Elin cebinde. Kehribar tane parmaklarının arasında. Bostanda, fenerin söndüğü yerde bulduğun tane. Aynı renk. Aynı delik.'],
      ['cevdet', 'Kırk yıllık tespih. Babamdan. Bir tanesi geçen hafta düştü. Bir yerde. Bulamadım. Tespih eksik tane ile çekilmez.']],
      ipucu: 'Cebinde bir tane, karşında tespihin sahibi. Bir tane bir kapıdır; açarsan içeri bir şey girer, kapalı tutarsan dışarıda bir şey bekler.',
      choices: [
        { t: 'Taneyi masaya koy. “Bostanda buldum. Fenerin söndüğü yerde.”', to: 'd3z', set: 'tane_ver', adim: 's4_munazara.tane', guven: { oy: +1 } },
        { t: 'Elini cebinden çıkarma. “Bulunur muhtarım. Kayıp olan bulunur.”', to: 'd3z', set: 'tane_sakla', guven: { baba: +1 } }] },

    d3z: { set: 'kafe', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Tane masada. Cevdet bakıyor. Gülüşü yerinde. Ama elleri değil. Tespih elinden kayıp masaya düşüyor.', 'tane_ver'],
      ['cevdet', 'Bostanda mı? Ben akşamları yürürüm. Sağlık için. Doktor yürü dedi.', 'tane_ver'],
      [N, 'Cevdet taneyi alıyor. Cebine koyuyor. Tespihe takmıyor. Kapıda durup sana dönüyor. “Babana söyle” diyor. “Gece bostanda yürümek yasak değil. Bilmediği işlere girmesin.”', 'tane_ver'],
      [N, 'Cevdet başını sallıyor. Tespihi eksik haliyle cebine koyuyor. Çıkıyor. Kapıda bir kere daha sayıyor. Otuz üç. Bir eksik.', 'tane_sakla'],
      [N, 'Elini cebinden çıkarıyorsun. Tane hâlâ orada. Parmakların ıslak. Bir kehribar tanesi bir delil olur mu? Bir postacı defteri olur mu? Bir kedi olur mu?', 'tane_sakla'],
      [N, 'Rıza Abi masaları siliyor. Sana bir çay uzatıyor. “Muhtarlar gelir geçer” diyor. “Çay kalır.”']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): Oğuz bostandan yazıyor.
    g4sohbet: { set: 'kuzguncuk', mood: 'gece', on: [], lines: [
      [N, 'Kahvehanenin önünde kalabalık dağılıyor. Telefonun titriyor. Oğuz. Kahvehanenin kapısından kaybolduktan yarım saat sonra.']],
      ipucu: 'Oğuz yardım istemez, bir şey haber verir. Haberi nasıl aldığın, yarın gece bostanda yalnız olup olmayacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'oguz', soru: 'Oğuz bostandan yazıyor.', akis: [
        ['oguz', 'babana söyle iyi konuştu. incir kısmı. ağlayan oldu'],
        ['oguz', 'ben bostandayım. telin köşesi açık. biri kesmiş. ben değil'],
        { secenek: [
          { t: 'Kim kesmiş? Gördün mü?', y: 0, cevap: [['oguz', 'görmedim. ama kesen pense kullanmış. ben testere kullanırım']] },
          { t: 'Dikkat et Oğuz. Gece tek başına durma.', y: 1, cevap: [['oguz', 'tek değilim. incir var']] },
          { t: 'Yarın bakarız, yoruldum.', y: -1, cevap: [['oguz', 'tamam']] }] },
        ['oguz', 'yarın gece buradayım. fener getirme, ay yeter'],
        { secenek: [
          { t: 'Gelirim. Çay da getiririm.', y: 1, sonuc: 'gel', cevap: [['oguz', 'çay benden. sen bardak getir. bardağım bir tane']] },
          { t: 'Bilmiyorum. Kampanya var.', y: -1, sonuc: 'uzak', cevap: [['oguz', 'kampanya. tamam. incir bekler']] }] }],
        sonucMetni: { gel: 'Oğuz bir incir yaprağı fotoğrafı atıyor. Ay ışığında. Altında hiçbir şey yazmıyor.', uzak: 'Oğuz “görüldü”. Bostanın tarafında bir ışık bir kere yanıp sönüyor.' } },
      choices: [
        { t: 'Oğuz’a yarın gece geleceğini yazdın.', to: 'g4sohbet_iyi', sonuc: 'gel', set: 'g4_oguz_gel', guven: { oguz: +1 }, adim: 's4_yan.oguz' },
        { t: 'Oğuz’a söz vermedin.', to: 'g4sohbet_kotu', set: 'g4_oguz_uzak' }] },

    g4sohbet_iyi: { set: 'kuzguncuk', mood: 'gece', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Bir bardak. Evde annenin çeyiz bardakları var. Birini eksik ederse annen sayar.']],
      next: 'd4' },

    g4sohbet_kotu: { set: 'kuzguncuk', mood: 'gece', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Bostanın tarafına bakıyorsun. Karanlık. Bir yerde bir telin ucu rüzgârda tıngırdıyor.']],
      next: 'd4' },
    d4: { set: 'kuzguncuk', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece. Kahvehanenin önü. Kalabalık dağılıyor. Semih yorumları okuyor: “Tahsin amca kral”, “Cevdet niye cevap vermedi”, “QR çöp kutusu lol.”'],
      [N, 'Deniz yanına geliyor. Tableti koltuğunun altında. Yorgun.'],
      ['deniz', 'Bostanı ben de merak ediyordum. Belediyeye üç dilekçe verdim. Cevap yok. Cevdet her seferinde “yenileme” diyor.'],
      ['deniz', 'Bir şey söyleyeyim mi? Benim kafemin sahibi... Rota Coffee’nin yatırımcısı... bir inşaat şirketi. Kuzguncuk Yapı. Kampanyamı onlar desteklemek istedi. Reddettim. Belki de reddetmemeliydim. Belki içeriden bilseydim.'],
      [N, 'Kuzguncuk Yapı. Babanın defterinden düşen zarf. Tapu Müdürlüğü. Bir şirket adı yoktu üstünde. Ama aklında bir şey kıpırdıyor.'],
      [N, 'Deniz bir kartvizit uzatıyor. Arkasına bir adres yazmış. “Murat Bey’in ofisi. Kuzguncuk Yapı. Ben gidemem, tanırlar. Sen gidebilirsin. Belki.”']],
      next: 'd4w' },

    d4w: { set: 'kuzguncuk', mood: 'gece', on: ['deniz', 'oguz'], lines: [
      [N, 'Kahvehanenin köşesinde bir fener yanıyor. Oğuz. Duvara yaslanmış. Bekliyor. Kimi beklediğini söylemiyor. Ama sana bakıyor.'],
      [N, 'Kartvizit hâlâ elinde. Oğuz kartvizite bakıyor. Sonra Deniz’e. Sonra yine kartvizite.'],
      ['oguz', 'Kafe sahibi aday. Bostana kafe isteyen aday. İyi akşamlar.'],
      ['deniz', 'Ben bostana kafe istemedim. Ben bir alan dedim. Kafe sözü senden çıktı.'],
      [N, 'İkisi birbirine bakıyor. Bir fener ışığı, bir tablet ışığı. Ortada sen. Bir sokak lambası yanıp sönüyor. Kararsız.'],
      ['oguz', 'Yarın gece bostanda nöbet tutuyorum. Fener işini çözeceğim. Gelmek isteyen gelir. Kahve getirmesin.'],
      [N, 'Oğuz gidiyor. Deniz arkasından bakıyor. “Hep böyle mi?” diyor. “Hep böyle” diyorsun. Deniz başını sallıyor. “Gel. Kokoreç ısmarlıyorum. Rakibe kokoreç bedava.”']],
      next: 'd4x' },

    d4x: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz’le bir büfe. Gece on bir. Kokoreç kokusu. Bir tezgâh, iki tabure, bir televizyon, sesi kapalı, bir maç tekrarı.'],
      [N, 'Deniz yarım kokoreç söylüyor. Vegan değil mi? “Kampanyada veganım” diyor. “Gece yarısı kokoreççiyim.”'],
      [N, 'Deniz çantasından bir dosya çıkarıyor. İnce. Kafesinin kira sözleşmesi. Kiracı: Rota Coffee Ltd. Kefil: Kuzguncuk Yapı A.Ş. İmza: Murat K.'],
      ['deniz', 'Bunu kimseye göstermedim. Ben sloganımı yazarken onlar sloganımın altına rezidans çiziyormuş.'],
      [N, 'Büfeci televizyonun sesini açıyor. Bir reklam. “Kuzguncuk Rezidans · Boğaz’ın kalbinde yeni bir yaşam.” Maket. Palmiye. Deniz kokoreçini bırakıyor.'],
      [N, 'Büfeci televizyona bakıyor. “Bu nerede?” diyor. “Kuzguncuk’ta rezidans mı yapılır? Benim babaannem orada doğdu.” Kanalı değiştiriyor. Bir dizi. Biri ağlıyor. Büfeci de iç çekiyor.']],
      next: 'd4y' },

    d4y: { set: 'iskele', mood: 'gece', on: ['deniz'], tepki: [{ satir: 3, secenekler: [{ t: 'Kira yüzünden.', y: 1, ifade: 'gulumse', cevap: 'Kira herkesi bir yere getiriyor.' }, { t: '(denize bak)', y: 0 }, { t: 'Sana ne?', y: -1, ifade: 'utangac', cevap: 'Haklısın. Sormadım say.' }] }], lines: [
      [N, 'Büfeden iskeleye. Gece yarısı. Deniz evine dönüyor. Yolun bir kısmı aynı. Aynı yol, iki rakip.'],
      [N, 'İskelenin ucunda Deniz duruyor. Bir martı tırabzanda uyuyor. Uzakta bir şilep, ışıkları bir apartman gibi.'],
      [N, 'Deniz kenara oturuyor. Ayaklarını sarkıtıyor. Su, ayakkabısının bir karış altında. Sen de oturuyorsun. Aranda bir tablet kadar mesafe.'],
      ['deniz', 'Sorayım mı? Neden döndün? Otuz bir yaşında, babanın evine. Yazılımcı. Herkes kaçıyor buradan.'],
      [N, 'Cevap veriyorsun. Kısa. Kira. Lale emojisi. Deniz gülüyor. Bir lale emojisi ona da gelmiş. İki yıl önce.'],
      ['deniz', 'Benim ev sahibim papatya kullanıyor. Her zammında bir papatya. Bu sene üç papatya.'],
      [N, 'Deniz kalkıyor. Tabletini koltuğunun altına sıkıştırıyor. Giderken dönüyor. “Rakibiz” diyor. “Unutma.” Ama gülümsüyor.', 'deniz_tebrik'],
      [N, 'Deniz kalkıyor. Giderken dönüyor. “QR kodu Hayriye Teyze’ye okuttum bu akşam” diyor. “Kurabiye verdi. Oyu vermedi.” Gülüyor. Kayboluyor.', 'deniz_igne']],
      next: 'd5' },

    d5: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Eve yürüyorsunuz. Baban önde. Kravatı gevşek. Annen yanında, koluna girmiş.'],
      ['nuran', 'İyiydin Tahsin. Otuz sekiz yılı dört kere söyledin. Rekor.'],
      [N, 'Semih’in kurgusu yolda bile izleniyor. Son karesi siyah: “Şimdi değil Murat Bey.” Altında bir soru işareti. Yüz bin.', 'g4_kurgu_dogru'],
      [N, 'Semih’in kurgusu yolda bile izleniyor. Yorumların yarısı sırayı düzeltiyor. Kuzguncuk kendi münazarasını ezbere biliyor.', 'g4_kurgu_karisik'],
      [N, 'Baban gülüyor. Sonra duruyor. Bostanın önünde. Tel örgü. Karanlık. İncir ağacı ay ışığında.'],
      [N, 'İçeride bir ışık. Bir fener. İki gölge. Biri bir ölçüm aleti tutuyor. Tripod. Biri bir tespih sallıyor. Şıkır şıkır.'],
      [N, 'Baban sana dönüyor. Fısıldıyor.'],
      ['tahsin', 'Gece yarısı bostanda ölçüm. Bir postacı bilir: gece gelen mektup iyi haber getirmez.'],
      [N, 'Fener sönüyor. Gölgeler kayboluyor. Bir araba çalışıyor, uzakta. Siyah. Plakası görünmüyor.'],
      [N, 'Elin cebine gidiyor. Kehribar tane hâlâ orada. Şıkırtı aynı şıkırtı. Bir eksikle.', 'tane_sakla'],
      [N, 'Şıkırtı bir an kesiliyor. Bir tanesi eksik bir tespih. Cebine koyduğu tane mi şimdi ipte?', 'tane_ver'],
      [N, 'Hayriye Teyze’nin penceresi aralık. Bülbül pencerede. Bülbülün tasmasında küçük, kırmızı bir ışık yanıp sönüyor. Hayriye Teyze’nin torunu takmış. “Kedi kayboluyor” diye.']],
      gelecek: 'Bostan gecesi: bir tel örgü deliği, bir marangozun feneri, bir kedinin tasma kamerası ve bir müteahhidin ofisinde masada unutulmuş bir imar taslağı.' }
  }
};
