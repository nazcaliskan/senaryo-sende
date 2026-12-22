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
  start: 'd0',
  nodes: {
    d0: { set: 'kuzguncuk_oda', bolum: 'Bölüm 4 · Kahvehane Münazarası', on: ['tahsin', 'nuran'], lines: [
      [N, 'Cuma sabahı. Salonda baban. Ayakta. Elinde dört sayfa. Kendi el yazısı. Konuşma.'],
      ['tahsin', '“Değerli Kuzguncuklular. Ben Tahsin. Otuz sekiz yıl...”'],
      [N, 'Annen koltukta, örgü örüyor. Her “otuz sekiz yıl”da bir ilmek kaçırıyor. Sayıyor. On iki.'],
      ['nuran', 'Tahsin, dört sayfada on iki kere otuz sekiz yıl dedin. İnsanlar senin yaşını biliyor.'],
      [N, 'Baban kâğıtlara bakıyor. Sonra sana. Bir kampanya müdürü kararı.']],
      ipucu: 'Hayriye Teyze kâğıttan okuyana oy vermez. Babanın kalbini mi, kâğıdını mı sahneye çıkaracaksın?',
      choices: [
        { t: '“Kâğıttan oku baba. Ama yarısını sil.”', to: 'd0b', set: 'prova_kagit', guven: { baba: +1 } },
        { t: '“Kâğıdı bırak. Postacıyken kapıda ne konuşuyorsan onu konuş.”', to: 'd0b', set: 'prova_kalp', guven: { oy: +1 } }] },

    d0b: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban kalemi alıyor. Siliyor. Siliyor. İki sayfa kalıyor. Altı tane otuz sekiz yıl. Annen “ilerleme” diyor.', 'prova_kagit'],
      [N, 'Baban kâğıtları katlıyor. Cebine koyuyor. Kapıya yürüyor, geri dönüyor, kapıyı çalıyor, kendi evinin kapısını. Annen açıyor. Baban: “Günaydın Nuran Hanım, mektubunuz var. Bir de oyunuzu isteyecektim.” Annen kahkahayı basıyor.', 'prova_kalp'],
      [N, 'Telefonun titriyor. Hayriye Teyze. “Babanı bana gönder. Konuşmadan önce benimle tavla oynasın. Bütün adaylar oynar. On sekiz yıldır.”']],
      next: 'd1' },

    d1: { set: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Hayriye Teyze’nin bahçesi. İki erik ağacı, bir çardak, bir tavla. Tahtası 1961’den. Kocasının.'],
      [N, 'Kedi masanın üstünde. Adı Bülbül. Hiç ötmez.'],
      ['hayriye', 'Cevdet her seçimden önce gelir. Oynar. Hep kaybeder. Bilerek. Ben de bilirim bilerek kaybettiğini. Yine de oyumu ona veririm. Çünkü kaybetmeyi biliyor.'],
      [N, 'Zarlar. Baban altı-beş atıyor. Hayriye Teyze dü-şeş. Baban terliyor.'],
      [N, 'Yirmi dakika. Taşlar ortada. Son hamle babanda. Baban sana bakıyor. Gözüyle soruyor. Kazanırsa Hayriye Teyze’yi yenmiş olacak. Kaybederse Cevdet gibi.']],
      ipucu: 'Hayriye Teyze bir oy değil, bir sokak. Ona karşı nasıl oynadığın, sokağın sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Başınla işaret et: kazan.', to: 'd1b', set: 'tavla_yen', guven: { baba: +1 } },
        { t: 'Gözünü kaçır: kaybet.', to: 'd1b', set: 'tavla_yenil' }] },

    d1b: { set: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Baban taşı oynuyor. Kapı kapanıyor. Mars. Hayriye Teyze tahtaya bakıyor. Uzun. Sonra kahkahayı basıyor. Bülbül masadan atlıyor.', 'tavla_yen'],
      ['hayriye', 'On sekiz yıl. İlk defa biri beni yendi. Tahsin, sen ya çok aptalsın ya çok dürüst. İkisi de muhtara yakışır.', 'tavla_yen'],
      [N, 'Baban yanlış taşı oynuyor. Bilerek. Hayriye Teyze bakıyor. Gözlerini kısıyor. “Sen de mi?” diyor. “Sen de mi bilerek?” Baban kızarıyor. Hayriye Teyze iç çekiyor. “Bu mahallede bir kişi de beni gerçekten yenmeyecek mi?”', 'tavla_yenil'],
      [N, 'Hayriye Teyze tahtayı kapatıyor. Bir şey söylüyor, bakmadan.'],
      ['hayriye', 'Bu akşam bir soru soracağım. Üçünüze de. Hazırlıklı gel. Ama cevabı kâğıttan okuma. Kâğıttan okuyana oy vermem. Kırk yıl kocamın mektuplarını okudum, yalanı kâğıttan tanırım.']],
      next: 'd1x' },

    d1x: { set: 'sokak', on: ['tahsin'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok yakışıklısın!', y: 1, ifade: 'kahkaha', cevap: 'Biliyorum. Otuz sekiz yıldır.' }, { t: '(fotoğraf çek)', y: 0 }, { t: 'Bıyık kalsın baba!', y: -1, ifade: 'saskin', cevap: 'Bıyığa dokunan olmaz!' }] }], lines: [
      [N, 'Öğleden sonra. Berber Nihat’ın dükkânı. Kuzguncuk’un tek berberi. Bir koltuk, bir ayna, bir radyo, kırk yıllık bir kolonya şişesi.'],
      [N, 'Baban koltukta. Berber makası şaklatıyor. “Münazara mı?” diyor. “O zaman kısa. Kısa saç dürüst görünür. Uzun saç vaat eder.”'],
      ['tahsin', 'Nihat, sadece ensem. Bir de kulak. Bıyığa dokunma. Annen bıyığı sever.'],
      [N, 'Berber radyonun sesini kısıyor. Fısıldıyor. Sabah Cevdet gelmiş. Saçını boyatmış. Siyaha. On yaş genç görünmek için. Boya biraz fazla kaçmış. Alnında bir leke.'],
      [N, 'Kapıdan bir müşteri giriyor. Sakal tıraşı. Babanı aynada görüyor. “Kepçe amca!” Baban aynadan el sallıyor. Berber makası bırakıyor. “Kıpırdama” diyor. “Kulağını keserim.”'],
      [N, 'Berber kolonyayı babanın ensesine döküyor. Limon. Baban yanıyor. Bağırmıyor. Gözleri yaşarıyor. “Münazara gözyaşı” diyor berber. “İyi gelir. Samimi görünürsün.”'],
      [N, 'Baban aynada kendine bakıyor. Ensesi kısa, kulakları açık, bıyık yerinde. Altmış dört yaşında bir aday. “Fena değil” diyor. Berber para almıyor. “Kazanırsan” diyor. “Bir afişini camıma as.”']],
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
      next: 'd3' },

    d3: { set: 'kafe', mood: 'gergin', on: ['tahsin', 'hayriye', 'cevdet'], lines: [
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
        { t: 'Fısılda: “Bilmiyorum de. Ama öğreneceğim de.”', to: 'd3b', set: 'mun_durust', guven: { oy: +1, baba: +1 } },
        { t: 'Fısılda: “Cevdet’e sor. Tel örgüyü kim imzaladı?”', to: 'd3b', set: 'mun_saldiri', guven: { oy: +1 } },
        { t: 'Fısılda: “İnciri anlat. Saklambacı.”', to: 'd3b', set: 'mun_espri', guven: { oguz: +1, oy: +1 } }] },

    d3b: { set: 'kafe', mood: 'gergin', on: ['tahsin', 'cevdet', 'oguz'], lines: [
      ['tahsin', 'Bilmiyorum. Doğrusu bu. Ama bir postacı bilmediği adresi bulur. Ben bu tel örgünün adresini bulacağım.', 'mun_durust'],
      [N, 'Hayriye Teyze başını sallıyor. Bir kere. Oturuyor.', 'mun_durust'],
      ['tahsin', 'Cevdet. Tel örgü çekilirken muhtarlık kaşesi lazım. Sen bastın mı o kaşeyi?', 'mun_saldiri'],
      [N, 'Kahvehane donuyor. Cevdet’in gülüşü bir derece düşüyor. “Tahsin” diyor. “Postacılık bitti. Mektup mu soruyorsun?” Ama cevap vermiyor. Herkes bunu fark ediyor.', 'mun_saldiri'],
      ['tahsin', 'O incirin arkasında bu mahallenin bütün çocukları saklandı. Bizimki de. Hep bulurduk. İncir çok ince. Şimdi incirin arkasına bir rezidans saklanıyorsa onu da buluruz.', 'mun_espri'],
      [N, 'Kahkaha, sonra sessizlik. Rezidans kelimesi kahvehanede dolaşıyor. Kimse söylememişti. Baban da bilmeden söyledi. Cevdet’in tespihi düşüyor. Yere. Eğilip alıyor.', 'mun_espri'],
      [N, 'Oğuz kapıda. Sana bakıyor. Bir başparmak kaldırıyor. Sonra kayboluyor.']],
      next: 'd3x' },

    d3x: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Münazara bitiyor. Ama kahvehane bitmiyor. Herkes ayağa kalkmış. Herkes konuşuyor. Bir okey masası devriliyor. Taşlar yere saçılıyor.'],
      [N, 'İki amca taşları topluyor. Kavga ediyorlar. “Bu benim on üçüm!” “Senin on üçün dün bitti!”'],
      [N, 'Semih telefonunu kaldırıyor. Yorumlar akıyor. “QR kodlu çöp kutusu” şimdiden bir çıkartma olmuş. Biri çizmiş: bir çöp kutusu, gözlüklü, telefonla kendini okutuyor.'],
      ['semih', 'Beş bin kişi izledi. Cevdet abinin cevap vermediği yerde yorumlar ikiye katlandı. İnsanlar susanı fark eder.'],
      [N, 'Hayriye Teyze çantasından bir kutu çıkarıyor. Kurabiye. Kedi şeklinde. Bülbül şeklinde aslında. Kahvehanede dağıtıyor. Herkese. Cevdet’e de.'],
      ['hayriye', 'Münazaradan sonra kurabiye yenir. Kocam öyle derdi. Kavga eden şekerle barışır.'],
      [N, 'Cevdet kurabiyeyi alıyor. Bakıyor. Bir kedi. Isırıyor. Bir şey demiyor. Kahvehaneden çıkıyor. Kapıda tespihi elinden düşüyor. Kimse görmüyor. Sen görüyorsun. Tespihi alıp masaya koyuyorsun. Bekliyor. Sahibini.']],
      next: 'd4' },

    d4: { set: 'kuzguncuk', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece. Kahvehanenin önü. Kalabalık dağılıyor. Semih yorumları okuyor: “Tahsin amca kral”, “Cevdet niye cevap vermedi”, “QR çöp kutusu lol.”'],
      [N, 'Deniz yanına geliyor. Tableti koltuğunun altında. Yorgun.'],
      ['deniz', 'Bostanı ben de merak ediyordum. Belediyeye üç dilekçe verdim. Cevap yok. Cevdet her seferinde “yenileme” diyor.'],
      ['deniz', 'Bir şey söyleyeyim mi? Benim kafemin sahibi... Rota Coffee’nin yatırımcısı... bir inşaat şirketi. Kuzguncuk Yapı. Kampanyamı onlar desteklemek istedi. Reddettim. Belki de reddetmemeliydim. Belki içeriden bilseydim.'],
      [N, 'Kuzguncuk Yapı. Babanın defterinden düşen zarf. Tapu Müdürlüğü. Bir şirket adı yoktu üstünde. Ama aklında bir şey kıpırdıyor.'],
      [N, 'Deniz bir kartvizit uzatıyor. Arkasına bir adres yazmış. “Murat Bey’in ofisi. Kuzguncuk Yapı. Ben gidemem, tanırlar. Sen gidebilirsin. Belki.”']],
      next: 'd4x' },

    d4x: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz’le bir büfe. Gece on bir. Kokoreç kokusu. Bir tezgâh, iki tabure, bir televizyon, sesi kapalı, bir maç tekrarı.'],
      [N, 'Deniz yarım kokoreç söylüyor. Vegan değil mi? “Kampanyada veganım” diyor. “Gece yarısı kokoreççiyim.”'],
      [N, 'Deniz çantasından bir dosya çıkarıyor. İnce. Kafesinin kira sözleşmesi. Kiracı: Rota Coffee Ltd. Kefil: Kuzguncuk Yapı A.Ş. İmza: Murat K.'],
      ['deniz', 'Bunu kimseye göstermedim. Ben sloganımı yazarken onlar sloganımın altına rezidans çiziyormuş.'],
      [N, 'Büfeci televizyonun sesini açıyor. Bir reklam. “Kuzguncuk Rezidans · Boğaz’ın kalbinde yeni bir yaşam.” Maket. Palmiye. Deniz kokoreçini bırakıyor.'],
      [N, 'Büfeci televizyona bakıyor. “Bu nerede?” diyor. “Kuzguncuk’ta rezidans mı yapılır? Benim babaannem orada doğdu.” Kanalı değiştiriyor. Bir dizi. Biri ağlıyor. Büfeci de iç çekiyor.']],
      next: 'd5' },

    d5: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Eve yürüyorsunuz. Baban önde. Kravatı gevşek. Annen yanında, koluna girmiş.'],
      ['nuran', 'İyiydin Tahsin. Otuz sekiz yılı dört kere söyledin. Rekor.'],
      [N, 'Baban gülüyor. Sonra duruyor. Bostanın önünde. Tel örgü. Karanlık. İncir ağacı ay ışığında.'],
      [N, 'İçeride bir ışık. Bir fener. İki gölge. Biri bir ölçüm aleti tutuyor. Tripod. Biri bir tespih sallıyor. Şıkır şıkır.'],
      [N, 'Baban sana dönüyor. Fısıldıyor.'],
      ['tahsin', 'Gece yarısı bostanda ölçüm. Bir postacı bilir: gece gelen mektup iyi haber getirmez.'],
      [N, 'Fener sönüyor. Gölgeler kayboluyor. Bir araba çalışıyor, uzakta. Siyah. Plakası görünmüyor.'],
      [N, 'Hayriye Teyze’nin penceresi aralık. Bülbül pencerede. Bülbülün tasmasında küçük, kırmızı bir ışık yanıp sönüyor. Hayriye Teyze’nin torunu takmış. “Kedi kayboluyor” diye.']],
      gelecek: 'Bostan gecesi: bir tel örgü deliği, bir marangozun feneri, bir kedinin tasma kamerası ve bir müteahhidin ofisinde masada unutulmuş bir imar taslağı.' }
  }
};
