import { N } from '../_ortak.js';

// Hırsız Simit Bıraktı · Bölüm 1: "Yarım Simit"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/EKIP_KANON.md
// Gece üçe doğru Çınaraltı'nda kuyumcu vitrini içeriden kırılır; hırsız arkasında yarım bir simit bırakır. Bankta Nuri Amca,
// avucunda karısının rehindeki bileziği. Sabaha karşı yokuşun başındaki mavi evin kapısı benzinle yakılır.
// Mekânlar: sokak (olay yeri, simitçi, çıkmaz), resmi_daire (karakol), kuzguncuk (yokuştaki mavi ev).
// Seslendirilmiş eski satırların cümleleri olabildiğince aynen korundu (ses arşivi cümle cümle çalar).
// Büyük kararlar (sonraki bölümler okur):
//   k1_nuri_kelepce / k1_nuri_emanet / k1_nuri_birak      bankta Nuri Amca'ya ne yapıldı (n1x)
//   k1_yangin_ic / k1_yangin_motor / k1_yangin_kalabalik   yanan kapının önünde ne yapıldı (y1)
// Sonraki bölümlerin okuduğu deliller: cam_disarida, toz_izi, alarm, anahtar, motor, rehin_kopya, kask.
// Küçük bayraklar yalnızca bu bölümde okunur.
// Mini oyunlar: e1ara sokağı tara (ara) · e1sira geceyi sırala (sıra) · a1b süreli karar.

export const bolum1 = { ad: 'Yarım Simit', set: 'sokak', start: 'e1soguk',
  gorevler: [
    { id: 'e1_vaka', ad: 'İlk vaka', alt: 'On bir günlük çaylaksın. Bir vitrin kırık, bir simit yarım. Sabah tutanak müdüre gidecek.',
      adimlar: [{ id: 'cam', ad: 'Kırık camı incele' }, { id: 'sokak', ad: 'Sokağı tara' }, { id: 'tanik', ad: 'Bir tanığı dinle' },
        { id: 'saat', ad: 'Geceyi sırala' }, { id: 'rapor', ad: 'Gördüğünü yaz' }], gerek: 3,
      odul: { guven: { zeynep: +1 }, not: 'Zeynep sana daha çok güveniyor · ipucu: kırık cam nereye düştüyse, vuran öbür taraftaydı.' } }],
  nodes: {

  e1soguk: { set: 'kuzguncuk', mood: 'yangin', soguk: true, lines: [
    [N, 'Saat beşi yirmi geçiyor. Yokuşun başında mavi, ahşap, yorgun bir ev.'],
    [N, 'Kapısından turuncu bir ışık tırmanıyor. Havada odun değil, benzin kokusu.'],
    [N, 'Kapıya çakılmış bir kâğıt alevin önünde kıvrılıyor. Okuyabilecek misin, yanmadan önce?'],
    [N, 'İki buçuk saat önce bu mahallede yalnızca bir vitrin kırıktı. Ve sen on bir günlük bir polistin.']],
    next: 'a1' },

  a1: { set: 'sokak', bolum: 'Bölüm 1 · Yarım Simit', mood: 'gece', on: ['cemil', 'zeynep'], lines: [
    [N, 'Saat iki kırk yedi. Telsiz cızırdıyor ve ilk defa senin sicil numaran okunuyor: Çınaraltı, kuyumcu, vitrin kırık. Hayatının ilk vakası.'],
    [N, 'Akademiden çıkalı on bir gün oldu. Çınaraltı karakolunun çaylağısın ve tek derdin bu gece rezil olmamak.'],
    [N, 'Ekip minibüsü dar sokağa giriyor. Tepe lambası ıslak duvarlara mavi, kırmızı vuruyor. Köşedeki kuyumcunun vitrini paramparça.'],
    ['cemil', 'İn bakalım çaylak. Eldivenin cebinde mi? Cebinde.'],
    [N, 'Amirin Cemil Amir minibüsten belini tutarak iniyor. Otuz bir yıllık polis. Bıyık kır, şapka her zamanki gibi yana kaymış.'],
    [N, 'İç cebinden ince belli, boş bir çay bardağı çıkarıp kaputa koyuyor. Niye taşıdığını sormuyorsun. Birazdan öğrenirsin.'],
    ['cemil', 'Bu bardak dolmadan vaka çözülmez, aklında olsun. Hüsnü’nün çayı gelir, biz de çözeriz.']],
    tepki: [{ satir: 6, secenekler: [{ t: 'Peki amirim.', y: 1, cevap: 'Peki de geç. Sokağa bak.' }, { t: '(bardağa bak)', y: 0 }, { t: 'Çayla mı çözülür?', y: -1, cevap: 'Her şey çayla çözülür. Sen daha gençsin.' }] }],
    next: 'a1b' },

  a1b: { set: 'sokak', mood: 'gece', delil: 'simit', on: ['cemil', 'zeynep'], soru: 'Önce neye bakacaksın?', lines: [
    [N, 'Ekibin komiseri Zeynep vitrinin önünde diz çökmüş, saçı ensede sıkı toplu. Her şeyin fotoğrafını çekiyor.'],
    ['zeynep', 'Bekçi söylüyor: tek bir bilezik eksik. Kasaya dokunulmamış.'],
    ['zeynep', 'Hırsız arkasında tek bir şey bırakmış. Şuna bakın.'],
    ['zeynep', 'Yarısı yenmiş bir simit. Hâlâ sıcak.'],
    [N, 'Simit kırık camın önünde, kaldırımın kenarında. Isırık izi tertemiz, yarım ay şeklinde.'],
    ['zeynep', 'Akademide olay yeri incelemeden en yüksek notu almışsın. Göster bakalım.'],
    [N, 'Cemil Amir ise vitrine hiç bakmıyor. Elleri arkada, sokağın pencerelerini, kapılarını tek tek süzüyor. Sanki asıl olay yukarıda.']],
    sure: 10, ipucu: 'Gözlerin mi, amirin mi? Hangisine güvenirsen bu gece sana o konuşacak.',
    choices: [
      { t: 'Eldivenleri tak, kırık camın başına diz çök', to: 'a1cam', set: 'cami_inceledi', adim: 'e1_vaka.cam', guven: { zeynep: +1 }, delil: 'cam_disarida' },
      { t: 'Cemil Amir’in yanında dur, onun neye baktığını izle', to: 'a1cemil', set: 'cemil_izledi', varsayilan: true, guven: { cemil: +1 } }] },

  a1cam: { set: 'sokak', mood: 'gece', on: ['zeynep', 'cemil'], lines: [
    [N, 'Eldivenler parmaklarına yapışıyor. Kırıklara tek tek bakıyorsun: büyük parçalar, küçük parçalar, toz gibi incecik kırıntılar.'],
    [N, 'Hepsi kaldırımda; hepsi sokağa doğru saçılmış.'],
    [N, 'Vitrinin içine eğiliyorsun. Kadife rafların üstünde tek bir cam parçası yok. Yüzükler yerinde, küpeler kartonlarında dimdik.'],
    [N, 'Zeynep omzunun üstünden bakıyor, defterine bir şey yazıp altını iki kez çiziyor.'],
    ['zeynep', 'Bunu şimdilik kimseye söyleme. Dükkân sahibine hiç söyleme.']],
    next: 'e1ara' },

  a1cemil: { set: 'sokak', mood: 'gece', on: ['cemil', 'zeynep'], lines: [
    ['cemil', 'Olay yerine herkes bakar çaylak. Sen olay yerine bakanlara bak. Bu sokakta şu an kaç kişi uyanık, say bakalım.'],
    [N, 'Sayıyorsun. Karşıda nöbetçi eczanenin yeşil ışığı yanıyor, köşede simitçinin camlı tezgâhında küçük bir gaz lambası titriyor.'],
    [N, 'Kuyumcunun üst katında bir perde aralanıp hızla kapanıyor. Sokağın sonundaki bankta bir karaltı oturuyor; kıpırdamıyor.'],
    ['cemil', 'Bir de şuna bak. Alarm ötmemiş.'],
    ['cemil', 'Cam kırılmış, mahalle uyanmış, alarm uyumuş. Bu sana bir şey söylüyor mu?']],
    next: 'e1ara' },

  // Mini oyun (ara): Saffet gelmeden sokağı tara.
  e1ara: { set: 'sokak', mood: 'gece', lines: [
    [N, 'Zeynep fotoğraf çekiyor, Cemil Amir telsizde. Kuyumcu daha gelmedi. Sokak bir dakikalığına senin.']],
    ipucu: 'Bir hırsız kaçarken iz bırakır. Ama bu sokakta gece üçte hırsızdan başka kim vardı?',
    oyun: { tur: 'ara', soru: 'Kuyumcu gelmeden sokakta ne var?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'golge', ad: 'Kepenklerin önü', t: 'Kepenklerin önündeki basamağın ortası kuru. Etrafı ıslak. Biri yağmur başladığından beri orada oturuyormuş.' },
        { yer: 'rogar', ad: 'Yerdeki gazete', t: 'Yerdeki ıslak gazetenin üstünde ince bir lastik izi. Arka sokağa dönüyor. Bir motor, ışıksız gitmiş.' },
        { yer: 'araba', ad: 'Park etmiş araba', t: 'Arabanın altından kıvrık bir kuyruk görünüyor. Bir tekir. Seni görünce tekerleğin arkasına kayboluyor.' },
        { yer: 'pencere', ad: 'Karşı balkon', bos: true, t: 'Karşı balkonda bir teyze, elinde çay, seni izliyor. Bu mahallede tanık sıkıntısı yok.' },
        { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Kaldırımda bir terlik teki. Bu mahallede gece üçte terlik kaybolur, kimse aramaz.' }],
      sonucMetni: { tamam: 'Kuru bir bank, ışıksız bir motor, kıvrık kuyruklu bir kedi. Bu sokakta gece üçte kalabalık varmış.', eksik: 'Sokağın başında bir taksi duruyor. Tur yarım kalıyor.' } },
    choices: [
      { t: 'Sokağı taradın.', to: 'a2', sonuc: 'tamam', set: 'e1_sokak', adim: 'e1_vaka.sokak' },
      { t: 'Sokağa şöyle bir baktın.', to: 'a2', set: 'e1_sokak_yarim' }] },

  a2: { set: 'sokak', mood: 'gece', on: ['saffet', 'zeynep', 'cemil'], soru: 'Saffet’e ne soracaksın?', lines: [
    [N, 'Sokağın başında bir taksi duruyor, pijamasının üstüne palto geçirmiş iri bir adam iniyor, elinde anahtarlar şıngırdıyor.'],
    [N, 'Dükkânın sahibi Kuyumcu Saffet: ellisini geçmiş, saçlar özenle yana taralı, parmakta kalın altın yüzük. Koşarak geliyor ama vitrinin önünde durmuyor.'],
    [N, 'Gözü önce içerideki kasaya kayıyor. Kasa kapalı. Omuzları iniyor. Ancak ondan sonra vitrine dönüp ellerini yüzüne kapatıyor.'],
    ['saffet', 'Mahvoldum komiserim. Otuz yıllık dükkân.'],
    ['saffet', 'Bir burma bilezik. Yirmi iki ayar, otuz bir gram. Başka bir şey yok.'],
    ['saffet', 'Sigorta için tutanak ne zaman çıkar? Sabah lazım olacak. Erken lazım olacak.'],
    [N, 'Vitrinin ortasında ötekilerden büyük, koyu yeşil kadifeden bir boyunluk duruyor; boş. Önünde pirinç bir levha var: Zümrüt Gerdanlık Takımı. Satılık değildir.'],
    [N, 'Saffet konuşurken gözü iki kere o boyunluğa kayıyor, ikisinde de hemen çekiyor.']],
    ipucu: 'İki soru da bir yalana çıkıyor. Biri bu gecenin, biri çok daha eskinin yalanına.',
    choices: [
      { t: 'Boş boyunluğu göster: “Burada ne duruyordu?”', to: 'a2b', set: 'boyunluk_sordu', guven: { zeynep: +1 }, delil: 'toz_izi' },
      { t: 'Alarmı sor: “Tamirciyi tam olarak ne zaman aradınız?”', to: 'a2c', set: 'alarm_sordu', guven: { cemil: +1 }, delil: 'alarm' }] },

  a2b: { set: 'sokak', mood: 'gece', on: ['saffet', 'zeynep'], lines: [
    ['saffet', 'Akşam kasaya kaldırdım. Her akşam kaldırırım. Öyle bir şeyi vitrinde bırakacak kadar deli miyim?'],
    [N, 'Kadifenin üstünde, gerdanlığın oturacağı yerde bile ince, eşit bir toz. Ortasında yeni, tek bir parmak izi.'],
    [N, 'Her akşam kaldırılıp her sabah konan bir takımın yatağı bu kadar tozlu olmaz. Bu takım haftalardır burada değil.']],
    next: 'a2d' },

  a2c: { set: 'sokak', mood: 'gece', on: ['saffet', 'cemil'], lines: [
    ['saffet', 'Arızalı. İki haftadır. Tamirciye söyledim, gelmedi.'],
    [N, 'Cemil Amir başını sallıyor ve hiç acele etmeden alarm kutusunun altına yürüyüp parmağının ucuyla kutunun kapağını kaldırıyor. İçeride kablolar düzgün, pil yerinde; yalnızca ince, kırmızı bir kablo yuvasından çıkarılıp kenara kıvrılmış.'],
    ['cemil', 'Usta gelmemiş, belli. Ama biri bu kutuyu açmış. Benim bildiğim, bozulan alarm kablosunu kendi kendine sökmez.']],
    next: 'a2d' },

  a2d: { set: 'sokak', mood: 'gece', on: ['zeynep', 'saffet'], lines: [
    [N, 'Zeynep dükkânın kapısını itip başıyla seni çağırıyor. İçerisi dar ve sıcak; halının üstünde tek bir ayak izi yok.'],
    [N, 'Tezgâhın arkasındaki perdenin ardında küçük bir oda: masa, terazi, lamba. Masada fatura koçanları ve mühürlü, kalın bir zarf. Zarfın köşesinde altın kabartmalı bir logo var: Karan Gayrimenkul.'],
    [N, 'Odanın dibinde arka kapı var. Kilidin etrafında tek bir çizik yok; pervaz sağlam, menteşeler yağlı.'],
    ['zeynep', 'Kimse bu kapıyı zorlamamış. Biri bu kapıyı açmışsa anahtarla açmış. Ya da hiç açmamış.'],
    [N, 'Kapıyı itiyor ve kapı gıcırdıyor. Uzun, ince, yaşlı bir gıcırtı.'],
    [N, 'Saffet dışarıdan sesleniyor: “O kapı hep öyledir komiserim. Otuz yıldır gıcırdar.”']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Anahtarla, demek.', y: 1, cevap: 'Anahtarla. Ya da kapıyı içeriden açan biriyle.' }, { t: '(kapıya bak)', y: 0 }] }],
    next: 'a3' },

  a3: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'zeynep', 'cemil'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Karşıdaki nöbetçi eczanenin kapısı çınlıyor. Beyaz önlüklü, gözlüklü biri elinde karton tepsiyle sokağa çıkıyor.'],
    ['ilgaz', 'Gece üçte çay yok ama ıhlamur var. Eczanede bundan başka sıcak bir şey bulamadım. Ben Ilgaz, karşıdaki nöbetçi eczane.'],
    ['zeynep', 'Camın kırıldığını duydunuz mu?'],
    ['ilgaz', 'Duydum. Raf düzeltiyordum, kapıya çıktım. Sokak boştu.'],
    ['ilgaz', 'Yalnızca o bankta Nuri Amca vardı, her gece olduğu gibi. Bir de arkadan bir motor sesi geldi, çabuk kesildi.'],
    ['ilgaz', 'Eczanenin kamerası sokağa bakıyor, bunu da söyleyeyim. Kayıt cihazının şifresi patronda. Sabah sekizde gelir.'],
    [N, 'Ilgaz bir bardağı sana uzatıyor, parmaklarınız bir an değiyor. Sonra bardağa değil, eline bakıyor.'],
    ['ilgaz', 'İlk geceniz mi? Belli oluyor. Kalemi ters tutuyorsunuz.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ihlamur iyi olur.', y: 1, cevap: 'Değil mi? Kırık cam kokusunu da bastırıyor.' }, { t: '(bardağı al)', y: 0 }] }],
    ipucu: 'Bu sokakta gece uyanık kalan biri daha var. Ona nasıl baktığın, onun sana nasıl bakacağını belirler.',
    choices: [
      { t: 'Kalemi düzelt, gülümse: “Siz de her şeye bu kadar dikkatli mi bakarsınız?”', to: 'a3b', set: 'ilgaz_gulus', guven: { ilgaz: +1 } },
      { t: 'Ciddi kal: “Kamerayı sabah ilk iş açtırın. Kayda kimse dokunmasın.”', to: 'a3b', set: 'ilgaz_resmi', guven: { zeynep: +1 } }] },

  a3b: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'zeynep', 'cemil'], soru: 'Hangi işi alıyorsun?', lines: [
    ['ilgaz', 'Gece nöbetinde başka işim yok. Herkes bir şey alıp gider. Ben de bakarım. Kimin uykusu kaçmış, kimin elleri titriyor.', 'ilgaz_gulus'],
    ['ilgaz', 'Tamam. Patronu yedide arayıp uyandırırım. Kayıt sizin.', 'ilgaz_resmi'],
    [N, 'Ilgaz eczaneye dönüyor. Kapıda bir an duraklayıp omzunun üstünden sana bakıyor, sonra zil çınlıyor ve kapı kapanıyor.'],
    [N, 'Sokağın ucundaki çıkmazda, çöp konteynerlerinin arasında bir gölge kıpırdıyor.'],
    ['zeynep', 'İki iş var. Biri simidin sahibini bulmak. Öteki o çıkmazda ne kıpırdadığını görmek.'],
    ['zeynep', '{ad}, sen seç. Ben dükkânı alıyorum.']],
    ipucu: 'Simit bir insana, gölge bir izin sahibine götürür. İkisini birden kovalayamazsın.',
    choices: [
      { t: 'Simidin izini sür: köşedeki simitçiyle konuş', to: 's1', set: 'simit_yolu' },
      { t: 'Gölgenin peşinden çıkmaz sokağa koş', to: 'g1', set: 'golge_yolu' }] },

  s1: { set: 'sokak', mood: 'gece', on: ['husnu', 'zeynep'], soru: 'Hüsnü’yle nasıl konuşacaksın?', lines: [
    [N, 'Simitçinin tezgâhı köşede, camlı bir el arabası: simit, poğaça, köşede bir kalıp peynir. Yanında tüpün üstünde demlik kaynıyor.'],
    [N, 'Otuz yıllık köşenin simitçisi Hüsnü önlüğünü silkeleyip dönüyor, bıyıkları un içinde.'],
    ['husnu', 'Hoş geldin evlat. Hoş geldin komiserim. Bu saatte polis gelince ya kavga vardır ya hırsız.'],
    [N, 'Zeynep poşetteki yarım simidi tezgâhın camına koyuyor. Hüsnü bir bakıyor ve hiç düşünmüyor; simitlerini tanıyan bir adam.'],
    ['husnu', 'Vallahi komiserim, o simidi yarım saat önce Nuri Amca’ya sattım. Her gece gelir, vitrine bakar bakar gider.'],
    ['zeynep', 'Nuri Amca seksen yaşında. Kuyumcu soyacak adam değil.'],
    ['husnu', 'Soymaz, soymaz. Ama bakar. Altı aydır her gece bakar.'],
    [N, 'Hüsnü soru sormadan bir bardağa çay doldurup sana uzatıyor. İnce belli bir bardak; Cemil Amir’in kaputta bekleyen bardağının ikizi.']],
    ipucu: 'Bu adam her şeyi görür, ama görmediğini de anlatır. Ona zaman mı vereceksin, baskı mı?',
    choices: [
      { t: 'Bardağı al, tabureye otur: “Anlat Hüsnü Abi, acelemiz yok.”', to: 's1b', set: 'husnu_dinledi', delil: 'motor', adim: 'e1_vaka.tanik' },
      { t: 'Sıkıştır: “Gece üçte simit satıyorsun. Her şeyi görüyorsun. Ne gördün?”', to: 's1b', set: 'husnu_sikisti', guven: { zeynep: +1 } }] },

  s1b: { set: 'sokak', mood: 'gece', on: ['husnu', 'zeynep'], lines: [
    ['husnu', 'Saat üçü beş geçiyordu. Ezan değil, fırının kepengi değil. Bir motor sesi.', 'husnu_dinledi'],
    ['husnu', 'Arka sokaktan, fırının arkasından. Işığı kapalı. Gece ışıksız motor süren adam ya kaçıyordur ya utanıyordur.', 'husnu_dinledi'],
    ['husnu', 'Bu mahallede üç motor var. Hurdacı Gani’ninki, kargocu çocuğunki, bir de... Neyse. Sabah sorun bana.', 'husnu_dinledi'],
    ['husnu', 'Ben otuz yıldır bu köşedeyim evlat. Gördüğümü söylerim, sormana gerek yok. Nuri Amca’nın elinde bir mendil vardı.', 'husnu_sikisti'],
    ['husnu', 'Mendil kırmızıydı. Önceden beyazdı. Ama camı o kırmadı. Onu da yazın.', 'husnu_sikisti'],
    [N, 'Hüsnü sokağın sonundaki bankı gösteriyor; karaltı hâlâ orada. Yanında, ayakta, Cemil Amir’in şapkası seçiliyor.']],
    next: 'n1' },

  g1: { set: 'sokak', mood: 'gergin', on: [], soru: 'Kediye ne yapacaksın?', lines: [
    [N, 'Çıkmaz sokağa dalıyorsun. Botlarının sesi duvarlarda yankılanıyor; lamba buraya kadar gelmiyor.'],
    [N, 'Gölge konteynerlerin arasından alçak ve hızlı süzülüyor. Bir kutu devriliyor, bir şişe yuvarlanıyor.'],
    [N, 'Gölge duvarın dibinde, eski fırının arka penceresinin tam altında duruyor. Fenerini kaldırıyorsun: iki yeşil göz.'],
    [N, 'Bir tekir kedi. Zayıf, kuyruğunun ucu kıvrık. Ağzında kırmızı bir şeye bağlı küçük, metal bir şey parlıyor.'],
    [N, 'Sana bakıyor ve kaçmıyor; bekliyor. Arkasındaki kırık pencereden incecik bir miyavlama geliyor, sonra bir tane daha.']],
    ipucu: 'Bu sokakta herkes konuşur, bir o konuşmaz. Ama ağzındakini kime bırakacağını o seçer.',
    choices: [
      { t: 'Feneri indir, diz çök, yavaşça elini uzat', to: 'g1b', set: 'kedi_dost', delil: 'anahtar', adim: 'e1_vaka.tanik' },
      { t: 'Telsizle destek iste, çıkmazı kuşattır', to: 'g1c', set: 'telsiz_panik', guven: { cemil: -1 } }] },

  g1b: { set: 'sokak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Feneri yere bırakıyorsun. Diz çöküp avucun yukarı bakacak şekilde elini uzatıyorsun.'],
    [N, 'Kedi bir adım geliyor, bir adım daha. Sonra ağzındaki şeyi avucuna bırakıyor: ıslak, küçük bir anahtar.'],
    [N, 'Anahtarlıkta kırmızı plastik bir etiket var ve etikette tükenmez kalemle tek bir kelime yazıyor: ARKA.'],
    ['cemil', 'Ben bu etiketleri bilirim. Saffet bütün anahtarlarına kırmızı etiket takar. Kimse sokakta anahtar bulmaz çaylak. Birisi düşürür. Kaçarken düşürür.'],
    ['cemil', 'Gel. Zeynep bankta birini bulmuş. Daha doğrusu, ben bulmuşum, o fotoğrafını çekiyor.']],
    next: 'n1' },

  g1c: { set: 'sokak', mood: 'gergin', on: ['cemil'], lines: [
    [N, 'Telsizin düğmesine basıyorsun ve sesin olduğundan yüksek çıkıyor: “Merkez, Çınaraltı çıkmaz sokak, şüpheli hareket, destek istiyorum.”'],
    [N, 'Gölge fırlıyor: konteynere, duvara, fırının kırık penceresine. Ağzındaki şey bir an parlayıp kayboluyor.'],
    [N, 'Telsize eğiliyorsun. “Tekir” diyorsun. “Orta boy. Kuyruğu kıvrık.” Merkezde biri kahkahasını bastıramıyor.'],
    ['cemil', 'Bu sabah karakolda herkes bunu anlatacak. Hayırlı olsun. Artık bir lakabın var. Zeynep bankta birini bulmuş.']],
    next: 'n1' },

  n1: { set: 'sokak', mood: 'gece', on: ['nuri', 'zeynep', 'cemil'], lines: [
    [N, 'Sokağın sonundaki bankta yaşlı bir adam oturuyor; avucunda bir bilezik parlıyor. Seni görünce kaçmıyor.'],
    [N, 'Nuri Amca: kırık bir şapka, düğmeleri eksik bir palto, dizlerinin üstünde bir baston. Sağ eli beyaz bir mendile sarılı; mendil artık beyaz değil.'],
    ['nuri', 'Gel {evlat}, otur. Korkma, kaçmam.'],
    ['nuri', 'Kaçacak yaşta değilim. Zaten bunu sakladığım da yok.'],
    [N, 'Bileziği avucunda çeviriyor: ince, eskimiş bir burma. İç yüzünde, sokak lambasının ışığında, kazınmış iki harf seçiliyor: N ve S.'],
    ['nuri', 'Saniye’nin bileziği bu. Kırk iki yıl kolundan çıkmadı. Ameliyatı için Saffet’e rehin bıraktım.'],
    ['nuri', 'Bir hafta önce bir baktım ki vitrinde. Satılık etiketi takmış. Benim karımın bileziğine fiyat yazmış.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Kaçmanızı beklemiyorum.', y: 1, cevap: 'Biliyorum evlat. Yüzünden belli.' }, { t: '(yanına otur)', y: 0 }] },
      { satir: 6, secenekler: [{ t: 'Başınız sağ olsun.', y: 1, cevap: 'Sağ ol evlat. Kırk iki yıl az değil.' }, { t: '(sus)', y: 0 }, { t: 'Yine de alamazdınız.', y: -1, cevap: 'Bilirim. Bildiğim için bankta oturuyorum.' }] }],
    next: 'n1x' },

  n1x: { set: 'sokak', mood: 'gece', on: ['nuri', 'zeynep', 'cemil'], soru: 'Nuri Amca’ya ne yapacaksın?', lines: [
    ['zeynep', 'Camı kim kırdı Nuri Amca?'],
    ['nuri', 'Ben kırmadım. Ben oradaydım, bankta. Simidimi yiyordum.'],
    ['nuri', 'Kasklı bir çocuk içeriden çıktı, arkaya kaçtı. Ben bağırdım. Ne bağırdığımı bilmiyorum.'],
    ['nuri', 'Simidim elimden düştü. Cam yerdeydi, bilezik önümdeydi. Elimi uzattım.'],
    [N, 'Nuri Amca bileziği sana uzatıyor. Avucu titriyor ama bileziği bırakmıyor; parmakların bileziğe değiyor ve metal onun elinden ılık.'],
    ['nuri', 'Al bakalım. Ne yapacaksan yap. Yalnız Saniye’nin bileziğini o vitrine bir daha koydurma.'],
    [N, 'Cemil Amir yere, Zeynep sana bakıyor. Kelepçe kemerinde; ağırlığını ilk kez hissediyorsun.']],
    ipucu: 'Kanun bir yaşlı adamın elinde kırık camdan alınmış bir bilezik görüyor. Mahalle başka bir şey görüyor. Sen ne göreceksin?',
    choices: [
      { t: 'Kelepçeyi tak: “Kanun kanundur Nuri Amca.”', to: 'n1b', set: 'k1_nuri_kelepce', guven: { cemil: -1, zeynep: +1 },
        buyuk: 'Nuri Amca’yı kelepçeyle götürdün. Bunu ne o unutacak ne mahalle.' },
      { t: 'Bileziği emanete al, Nuri Amca’nın koluna gir, kelepçesiz karakola götür', to: 'n1b', set: 'k1_nuri_emanet', guven: { cemil: +1, zeynep: +1 },
        buyuk: 'Nuri Amca’yı kelepçesiz, kolunda götürdün. Bileziği usulüyle emanete aldın.' },
      { t: 'Bilezik onda kalsın. Saffet’i ara, şikâyetçi olup olmadığını sor', to: 'n1b', set: 'k1_nuri_birak', guven: { cemil: +1, zeynep: -1 },
        buyuk: 'Bileziği Nuri Amca’ya bıraktın. Gece onu evine yolladın.' }] },

  n1b: { set: 'sokak', mood: 'gece', on: ['nuri', 'cemil', 'saffet?k1_nuri_birak'], lines: [
    [N, 'Kelepçenin sesi sokakta olduğundan yüksek çınlıyor. Nuri Amca bileklerini kendisi uzatıyor ve sağ bileğindeki mendil kelepçenin altında kalıyor.', 'k1_nuri_kelepce'],
    ['nuri', 'Zor iş yapıyorsun {evlat}. Zor iş yapanı herkes kızdırır.', 'k1_nuri_kelepce'],
    [N, 'Cemil Amir başını çeviriyor. Minibüsün kapısını açıp Nuri Amca’nın başını eğerek oturmasına yardım ediyor; sana bakmıyor.', 'k1_nuri_kelepce'],
    [N, 'Bileziği bir poşete koyuyorsun. Nuri Amca bastonuna dayanıp ayağa kalkıyor. Koluna giriyorsun; kolu bir dal kadar ince.', 'k1_nuri_emanet'],
    ['nuri', 'Kelepçe takmadın. Sağ ol. Saniye senin gibilere “içi temiz” derdi.', 'k1_nuri_emanet'],
    ['zeynep', 'Bilezik emanette, ifadesi karakolda alınacak. Usulüne uygun. Böyle yap hep.', 'k1_nuri_emanet'],
    [N, 'Telefonu açıyorsun. Saffet dükkânın önünden, telefonunu kulağından indirerek sana doğru yürüyor; Nuri Amca’yı görünce yüzünde bir şey kapanıyor.', 'k1_nuri_birak'],
    ['saffet', 'Şikâyetçi değilim. Bilezik kalsın. Yaşlı adam, Allah rızası için. Siz de bu işi büyütmeyin, yeter.', 'k1_nuri_birak'],
    ['cemil', 'Aferin çaylak. Ama aklında olsun: bu kadar kolay vazgeçen adam başka bir şeyden korkar.', 'k1_nuri_birak']],
    next: 'n2' },

  n2: { set: 'sokak', mood: 'gece', on: ['cemil', 'zeynep'], lines: [
    [N, 'Minibüs yokuşun dibinden sahil yoluna dönüyor. Sahil yolunun köşesinde camları ışıl ışıl yeni bir dükkân. Gece yarısını geçmiş ama ışık yanıyor.'],
    [N, 'Tabelada altın harfler: Karan Gayrimenkul. Altında: Çınaraltı yeniden doğuyor. Vitrinde cam kuleler, havuzlar, büyük bir maket.'],
    ['cemil', 'Sermet Karan’ın dükkânı. Bir yıldır bu mahallede kapı kapı dolaşıyor. Eski evleri alıyor, yerine o maketi dikecekmiş.'],
    ['zeynep', 'Gece dörtte emlakçı dükkânında ne işi var?'],
    ['cemil', 'Emlakçı uyumaz komiserim. Ev sahipleri uyurken çalışır.'],
    [N, 'Maketin ortasında, kulelerin arasında küçük bir boşluk var; üstüne kimsenin bir şey dikmediği tek bir parsel. Boşluğun kenarına maketçi minik, mavi bir ev bırakmış; unutmuş gibi.'],
    [N, 'Dükkânın içindeki adam telefonla konuşuyor; takım elbiseli, saçları jöleli, sırtı size dönük. Minibüsün farları camına vurunca dönüp bakmıyor; yalnızca perdeyi çekiyor.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Nuri Amca’nın evi de mi?', y: 1, cevap: 'Bakarsın. Bu yokuşta satmayan bir o kaldı.' }, { t: '(maketi izle)', y: 0 }] }],
    next: 'e1sira' },

  // Mini oyun (sıra): tutanaktan önce geceyi sırala.
  e1sira: { set: 'sokak', mood: 'gece', lines: [
    [N, 'Minibüs karakolun önünde rölantide. Tutanak boş bir sayfa olarak seni bekliyor. Önce kafanda sırala.']],
    ipucu: 'Tutanak saatle yazılır. Kim ne zaman geldi, kim ne zaman göründü?',
    oyun: { tur: 'sira', soru: 'Tutanaktan önce: bu gece ne zaman ne oldu?', hata: 3, kartlar: [
      'Hüsnü, Nuri Amca’ya bir simit satıyor',
      'Dükkânın arka odasında bir ışık yanıyor',
      'Vitrin içeriden patlıyor, kasklı biri arkaya kaçıyor',
      'Telsiz: Çınaraltı, kuyumcu, vitrin kırık',
      'Kuyumcu Saffet taksiyle geliyor'],
      sonucMetni: { dogru: 'Saat saat. Tutanağın ilk sayfası kafanda yazıldı bile.', yanlis: 'Saatler karışıyor. On bir günlük polis için normal, diyor Cemil Amir. Yine de yaz.' } },
    choices: [
      { t: 'Geceyi sıraladın.', to: 'k0', sonuc: 'dogru', set: 'e1_sira_dogru', adim: 'e1_vaka.saat' },
      { t: 'Saatleri kabaca hatırladın.', to: 'k0', set: 'e1_sira_karisik' }] },

  k0: { set: 'resmi_daire', on: ['saffet', 'zeynep'], lines: [
    [N, 'Karakolun koridorunda bir floresan vızıldıyor. Metal sıralarda bir sarhoş uyuyor, yanında elinde tek ayakkabıyla bir kadın.'],
    [N, 'Nuri Amca ifade odasında; masanın karşısında, şapkası dizinde. Kara bir kask diyor, ortasında beyaz bir şerit, yanında sarı bir şimşek.', '!k1_nuri_birak'],
    [N, 'Nuri Amca evinde, ifadesini sabaha bırakıyorsunuz. Zeynep bankta söylediklerini sana yazdırıyor: kara kask, beyaz şerit, arka kapı.', 'k1_nuri_birak']],
    next: 'k0b' },

  k0b: { set: 'resmi_daire', on: ['saffet', 'zeynep'], lines: [
    [N, 'Koridordan önce bir öksürük, sonra tanıdık bir anahtar şıngırtısı geliyor. Saffet karakola gelmiş; bu sefer pijamasını değiştirmiş, kravat bile takmış.'],
    [N, 'Elindeki telefon titriyor ve ekranda bir isim yanıp sönüyor: Sermet Bey. Saffet aramayı reddediyor; telefon hemen yeniden titriyor.'],
    ['zeynep', 'Açın isterseniz Saffet Bey. Biz bekleriz.'],
    ['saffet', 'Yok, yok. İş. Sabah ararım.'],
    ['saffet', 'Ben yalnızca tutanağı soracaktım. Sigortaya sabah dokuzda vermem lazım. Ekspere.']],
    tepki: [{ satir: 4, secenekler: [{ t: 'Sermet Bey kim?', y: 0, cevap: 'Bir dost. Mahallenin emlakçısı. Önemli değil.' }, { t: '(telefona bak)', y: 0 }, { t: 'Bekleyin.', y: 1, cevap: 'Bekliyorum zaten.' }] }],
    next: 'k1' },

  k1: { set: 'resmi_daire', on: ['zeynep', 'cemil'], soru: 'Tutanağın ilk satırına ne yazıyorsun?', lines: [
    [N, 'Zeynep önüne bir form koyuyor: olay yeri tutanağı. Boş satırlar ve sağ alt köşede senin adının yazılacağı kutu.'],
    ['zeynep', 'İlk tutanağın. Bunu yıllar sonra biri açıp okuyacak.'],
    ['zeynep', 'Belki bir hâkim, belki bir müfettiş, belki sen. İyi yaz.'],
    ['cemil', 'Ve kısa yaz. Kimse roman okumaz.'],
    [N, 'Kalemi bu sefer doğru tutuyorsun. Kaldırımdaki cam, Nuri Amca’nın kasklı çocuğu, Saffet’in tek bilezik dediği soygun. Üçünü birden en başa yazamazsın.']],
    ipucu: 'İlk satır, sabah bu dosyayı okuyan herkesin ilk düşüncesi olacak.',
    choices: [
      { t: 'En başa camı yaz: “Kırıklar dışarıda. Vitrin içeriden kırılmış.”', to: 'k2', if: 'delil_cam_disarida', set: 'rapor_cam', guven: { zeynep: +1 }, adim: 'e1_vaka.rapor' },
      { t: 'Nuri Amca’nın anlattığını kelimesi kelimesine yaz', to: 'k2', set: 'rapor_nuri', guven: { cemil: +1 }, adim: 'e1_vaka.rapor' },
      { t: 'Saffet Bey’in ifadesini esas al: tek bilezik, şüpheli yaşlı adam', to: 'k2', set: 'rapor_saffet', guven: { zeynep: -1 } }] },

  k2: { set: 'resmi_daire', on: ['zeynep', 'cemil', 'ilgaz', 'husnu'], lines: [
    ['zeynep', 'İçeriden kırılmış bir vitrin, içeriden çıkan bir hırsız demek. Ya anahtarı vardı ya da biri kapıyı açtı.', 'rapor_cam'],
    ['cemil', 'Tanığın sözü tanığın sözüdür. Çaylak dinlemeyi biliyor. Bu az bulunur.', 'rapor_nuri'],
    ['zeynep', 'Bunu Saffet de yazabilirdi. Hem de daha güzel yazardı. Sen gördüğünü yaz, sana söyleneni değil.', 'rapor_saffet'],
    [N, 'Kapı açılıyor ve Hüsnü elinde bir tepsiyle giriyor. Arkasından, önlüğünü çıkarmadan, elinde küçük bir ilk yardım çantasıyla Ilgaz giriyor.'],
    ['ilgaz', 'Nuri Amca’nın eli kesikmiş, duydum. Pansuman yapmazsanız sabaha mikrop kapar. İzin verirseniz bakayım.', '!k1_nuri_birak'],
    ['ilgaz', 'Nuri Amca’ya evinde pansuman yaptım. Eli kesikti; derin, düz bir kesik. Camın kenarı kadar düz.', 'k1_nuri_birak'],
    [N, 'Hüsnü tepsiyi bırakıyor. Cemil Amir kendi ince belli bardağını ceketinden çıkarıyor ve Hüsnü bardağı ağzına kadar dolduruyor.'],
    [N, 'Cemil Amir dolu bardağını alıp çay ocağına yürüyor, başıyla seni çağırıyor. Pencereden sahil görünüyor, gökyüzü hâlâ simsiyah.']],
    next: 'k3' },

  k3: { set: 'resmi_daire', on: ['cemil'], soru: 'Saffet’in ayakkabısına baktın mı?', lines: [
    ['cemil', 'Benim ilk gecem otuz bir yıl önceydi çaylak. Bir bakkal soyulmuştu. Ben bütün gece bakkalın oğlunu sorguladım.'],
    ['cemil', 'Sabah öğrendik ki bakkal kendi dükkânını kendisi soymuş. Sigorta için.'],
    ['cemil', 'O gün bugündür, bir dükkân soyulunca önce dükkân sahibinin ayakkabısına bakarım. Saffet’in ayakkabısına baktın mı?']],
    ipucu: 'Cemil Amir doğru cevabı biliyor. Senin ne cevap vereceğini merak ediyor.',
    choices: [
      { t: '“Bakmadım amirim.”', to: 'k3b', set: 'ayakkabi_bakmadi', guven: { cemil: +1 } },
      { t: '“Pijamasına baktım. Ütülüydü.”', to: 'k3b', set: 'ayakkabi_pijama', guven: { zeynep: +1 } }] },

  k3b: { set: 'resmi_daire', on: ['cemil', 'nuri?k1_nuri_emanet', 'ilgaz'], lines: [
    ['cemil', 'Dürüst cevap. Bakmayı öğrenirsin, dürüstlüğü öğretemem.', 'ayakkabi_bakmadi'],
    ['cemil', 'Pijama mı? Komiser seni boşuna sevmedi. Ama aşağı da bak.', 'ayakkabi_pijama'],
    ['cemil', 'Pijamanın altında bağcıkları bağlı, boyalı, pırıl pırıl bir ayakkabı. Gece üçte uykudan fırlayan adam ayakkabısını boyamaz. Bağcığını bile bağlamaz.'],
    [N, 'Tam o anda telsiz cızırdıyor: “Çınaraltı yokuşu, başta mavi ahşap ev. Duman ihbarı. Ekipler intikal etsin.”'],
    ['ilgaz', 'Yokuşun başındaki mavi ev... O Nuri Amca’nın evi.']],
    next: 'y1' },

  y1: { set: 'kuzguncuk', mood: 'yangin', on: ['zeynep', 'cemil', 'husnu', 'nuri?k1_nuri_emanet', 'nuri?k1_nuri_birak'], soru: 'Önce ne yapacaksın?', lines: [
    [N, 'Yokuşu koşarak çıkıyorsun, kaldırım ayağının altında kayıyor. Mavi ahşap evin alt kattaki kapısı yanıyor; alevler pervazdan pencereye tırmanıyor.'],
    [N, 'Hüsnü senden önce varmış, çeşmeden kovayla su taşıyıp alevlere atıyor. Havada tanıdık, keskin bir koku var; odun değil. Benzin.'],
    ['cemil', 'Hüsnü! Bırak o kovayı, kendini yakacaksın!'],
    [N, 'Yokuşun tepesinde bir motor çalışıyor; farı kapalı. Yalnızca kırmızı bir stop lambası yanıp sönüyor.'],
    ['nuri', 'Çekmece! Kapının yanındaki dolapta, çekmecede! Saffet’in kâğıdı orada! Saniye’nin fotoğrafı orada!', '!k1_nuri_kelepce'],
    [N, 'Nuri Amca bu gece karakolda; kendi evinin yandığını bir demirin arkasından duyacak. Çekmecedeki kâğıdı aklına getiren yalnızca sensin.', 'k1_nuri_kelepce'],
    [N, 'Kalabalık kapıya doğru itiyor, motor yokuşun öbür yanına inmeye başlıyor. Üç şey aynı anda oluyor ve senin yalnızca iki ayağın var.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Hüsnü Abi, çekil!', y: 1, cevap: 'Çekilemem evlat, Nuri’nin evi bu!' }, { t: '(koş)', y: 0 }] }],
    ipucu: 'Bu gece ya bir kâğıdı ya bir izi ya da birkaç kişiyi kurtaracaksın. Hepsini birden değil.',
    choices: [
      { t: 'Montunu başına geçir, içeri dal: çekmecedeki kâğıdı kurtar', to: 'y2', set: 'k1_yangin_ic', delil: 'rehin_kopya', guven: { zeynep: -1 },
        buyuk: 'Yanan eve daldın ve Nuri Amca’nın çekmecesini kurtardın.' },
      { t: 'Yokuşun tepesine koş: ışıksız motorun peşine düş', to: 'y2', set: 'k1_yangin_motor', delil: 'kask',
        buyuk: 'Yangını bırakıp ışıksız motorun peşine düştün.' },
      { t: 'Kalabalığı geri çek, itfaiyeye yol aç, Hüsnü’ye kovayı bıraktır', to: 'y2', set: 'k1_yangin_kalabalik', guven: { cemil: +1 },
        buyuk: 'Yangında kalabalığı geri çektin. Yokuşta kimse yanmadı.' }] },

  y2: { set: 'kuzguncuk', mood: 'gece', on: ['zeynep', 'cemil', 'husnu'], lines: [
    [N, 'Duman gözünü, boğazını bıçak gibi kesiyor. Çekmeceyi el yordamıyla buluyorsun; içinde bir fotoğraf ve katlanmış sarı bir kâğıt.', 'k1_yangin_ic'],
    [N, 'Sarı kâğıt bir rehin senedinin nüshası: Saffet Kuyumculuk, rehin numarası sıfır dört yüz on yedi. Tarih on iki mayıs; altında Nuri Amca’nın titrek imzası.', 'k1_yangin_ic'],
    ['zeynep', 'Bir daha bunu yaparsan seni kendim gözaltına alırım. Yaşıyor musun? İyi. O kâğıdı sakla, kimseye verme.', 'k1_yangin_ic'],
    [N, 'Tepeye vardığında motor çoktan aşağıda, sahil yolunun ışıklarına karışmış. Ama köşedeki duvarın sıvasında taze bir sürtünme izi var: yeni, parlak, kırmızı boya.', 'k1_yangin_motor'],
    [N, 'Yerde, kaldırımın kenarında, koyu renkli, kırık bir plastik parçası duruyor; bir kask vizörünün köşesi. Plastiği eldivenle kaldırıyorsun; üstünde beyaz bir şeridin yarısı ve bir yıldırım çıkartmasının ucu var.', 'k1_yangin_motor'],
    ['cemil', 'Bir daha telsizsiz koşarsan seni ben kovalarım çaylak. Ama iyi koştun. Ne buldun?', 'k1_yangin_motor'],
    [N, 'Kalabalığı kollarınla geri itiyor, Hüsnü’nün kovasını bıraktırıyorsun. İtfaiyeciler senin açtığın yoldan hortumla koşuyor.', 'k1_yangin_kalabalik'],
    ['cemil', 'Aferin. Kahraman olmak kolay çaylak. Kalabalığı çekmek zor. Bu gece kimse yanmadı, senin sayende.', 'k1_yangin_kalabalik'],
    ['husnu', 'Kovayı elimden alan ilk polissin evlat. Bunu unutmam.', 'k1_yangin_kalabalik'],
    [N, 'İtfaiye hortumu alevleri bir dakikada bastırıyor. Geriye kömürleşmiş bir kapı, kararmış bir pervaz ve suyla karışmış is kokusu kalıyor.']],
    next: 'y3' },

  y3: { set: 'kuzguncuk', mood: 'gece', son: true, on: ['zeynep', 'cemil'], lines: [
    [N, 'İtfaiye çavuşu kapının eşiğine eğilip burnunu çekiyor. “Kendiliğinden yanmamış” diyor. “Biri kapıya benzin dökmüş, bir de çakmak atmış.”'],
    [N, 'Zeynep fenerini kapının ortasına, yanmamış tek yere tutuyor. Kapıya bir çivi çakılmış, çiviye katlanmış bir kâğıt asılmış.'],
    [N, 'Kâğıdı eldivenle açıyorsun; bir bilgisayar çıktısı. Tek satır, büyük harflerle. EV DE BİLEZİK GİBİ GİDER.'],
    ['zeynep', 'Bu artık bir bilezik vakası değil.'],
    ['cemil', 'Hiç olmadı zaten. Bilezik, bu sokakta konuşulan tek şeydi, o kadar.'],
    [N, 'Nuri Amca kömürleşmiş kapının önünde, bastonuna iki eliyle dayanmış duruyor. Hiçbir şey söylemiyor; yalnızca kapıya bakıyor.', '!k1_nuri_kelepce'],
    [N, 'Cemil Amir kâğıdı senin elinden alıp ışığa tutuyor, sonra sana geri uzatıyor. “Delil senin” diyor. “İlk gecen bitti çaylak. Asıl vaka şimdi başlıyor.”'],
    [N, 'Yokuşun dibinde, sahilde, bir arabanın farları yanıp sönüyor. Biri seni izliyor.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Kim yapar bunu?', y: 0, cevap: 'Evi isteyen. Bilezik bahane.' }, { t: '(kâğıdı poşetle)', y: 1 }] }],
    gelecek: 'Sabah mahalle bir isim fısıldıyor: Hurdacı Gani. Kuyumcu da ifadesini değiştirmek istiyor; bu sefer kayıp bir bilezik değil, dört milyonluk bir takım.' }
  }
};
