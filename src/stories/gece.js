import { N } from './_ortak.js';

export default { id: 'gece', ad: 'Üçüncü Basamak', tur: 'Gerilim', sure: 'kısa bölüm · 3 dk', renk: '#7ad0c0', set: 'yali',
  ozet: 'Bir haftalığına boş bir yalıya göz kulak olacaksın. Bekçinin tek kuralı var: mahzene inme, inersen üçüncü basamağa basma.',
  cast: { salih: { ad: 'Bekçi Salih', renk: 0x4a4032, sac: 0x9a948c, ek: ['biyik', 'sapka'] }, feride: { ad: 'Komşu Feride', renk: 0x3a5a7a, sac: 0x5a2d16, ek: ['uzun'] } },
  start: 'n1', nodes: {
    n1: { mood: 'gece', on: ['salih'], lines: [
      [N, 'Bir haftalığına, yıllardır boş duran eski bir yalıya göz kulak olacaksın. Bekçi anahtarları verirken gözlerini kaçırıyor.'],
      ['salih', 'Her odaya girebilirsin. Yalnız mahzene inme. İnecek olursan da üçüncü basamağa basma.'],
      [N, 'Nedenini soramadan gidiyor. Gece yarısı salonda otururken aşağıdan bir ses geliyor. Ritmik, boğuk. Biri bir şeye vuruyor.'],
      [N, 'Sonra ses kesiliyor ve piyanonun bir tuşu kendi kendine basılıyor.']],
      ipucu: 'Yalnız inersen sesi, komşuya gidersen hikâyeyi öğrenirsin.',
      choices: [['Feneri al, mahzene in', 'in'], ['Yan yalıdaki komşunun kapısını çal', 'komsu']] },
    in: { set: 'mahzen', on: [], lines: [
      [N, 'Merdivenin başındasın. Fenerin ışığı titriyor. Birinci basamak. İkinci basamak. Üçüncü basamağın tahtası ötekilerden daha yeni; üstünde tebeşirle çizilmiş bir çarpı var.'],
      [N, 'Aşağıdan soğuk bir hava ve çok hafif bir ses geliyor. Biri fısıltıyla konuşuyor. Kelimeleri seçemiyorsun ama aynı cümle durmadan tekrarlanıyor.']],
      ipucu: 'Bekçi neden özellikle üçüncü basamak dedi?',
      choices: [['Üçüncü basamağı atla, sese doğru yürü', 'e_misafir'], ['Üçüncü basamağa bilerek bas', 'e_basamak']] },
    komsu: { mood: 'gece', on: ['feride'], lines: [
      ['feride', 'O yalıda mı kalıyorsun? Tek başına mı? İçeri gel. Kapıyı kapat.'],
      ['feride', 'Otuz yıl önce o evin kızı bir gece mahzene indi ve bir daha çıkmadı. O günden beri her gece yarısı aynı ses gelir. Bekçi Salih de her sabah mahzene bir tepsi yemek indirir. Kime, diye hiç sormadım.'],
      [N, 'Feride pencereden yalıya bakıyor. Salonun ışığı yanıyor. Sen çıkarken söndürmüştün.']],
      ipucu: 'Kaçmak da bir sondur, ama en karanlığı.',
      choices: [['Geri dön: tepsinin kime gittiğini öğren', 'e_misafir'], ['Bu gece burada kal, sabah ilk vapurla git', 'e_vapur']] },
    e_misafir: { end: 'klasik', ad: 'Mahzendeki Misafir', set: 'mahzen', on: ['salih'], odul: { ad: 'Yarım Kalmış Halı' }, t: 'Mahzenin dibinde, mum ışığında yaşlı bir kadın oturuyor. Elinde bir kirkit, önünde yarım kalmış bir halı tezgâhı var; gece yarısı duyduğun ses buymuş. Otuz yıl önce kaybolan kız o: dünyaya küsmüş, aşağı inmiş ve bir daha çıkmak istememiş. Bekçi Salih merdivende beliriyor: “Sırrını sakladım, çünkü o böyle istedi.” Kadın sana bakıyor ve otuz yıl sonra ilk kez yeni birine gülümsüyor: “Yukarıda hava nasıl?”' },
    e_basamak: { end: 'sapma', ad: 'Canlı Yayın', set: 'mahzen', mood: 'disko', on: ['salih'], odul: { ad: 'Altın Basamak' }, t: 'Basamak bir düğme gibi çöküyor. Işıklar yanıyor, duvarlar iki yana açılıyor ve kendini bir televizyon stüdyosunda buluyorsun. Seyirciler alkışlıyor. Bekçi Salih smokin giymiş, elinde mikrofon: “Tebrikler! Yedi yıldır hiçbir yarışmacı üçüncü basamağa basmaya cesaret edememişti!” Gerilim dizisi bitti. Büyük ödülün: yalının bir yıllık doğal gaz faturası.' },
    e_vapur: { end: 'karanlik', ad: 'İlk Vapur', set: 'iskele', mood: 'gece', on: ['salih'], odul: { ad: 'Paslı Anahtarlık' }, t: 'Sabah ilk vapuru beklerken yalıya son kez bakıyorsun: üst kat penceresinde biri duruyor ve sana el sallıyor. Bekçi Salih değil; o iskelede, tam yanında. “Anahtarları geri getirdiğin iyi oldu” diyor. “Yalnız bir şey soracağım: mahzen kapısını sen mi açık bıraktın?” Hayır. Sen o kapıya hiç dokunmadın.' } } };
