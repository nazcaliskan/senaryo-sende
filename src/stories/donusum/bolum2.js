import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 2: "Numune Daire"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: apartman, ev, ofis, kafe.
// Büyük kararlar (sonraki bölümler okur):
//   k2_abla_serbest / k2_abla_bekle    Tülay'ın payını Tuncer Yapı'ya satma isteği
//   k2_kayit_sildir / k2_kayit_birak   Gece 02.14'te Hayriye Teyze'nin cebinden gruba düşen ses kaydı
// Önceki bölümden okunanlar: k1_niyet_imza / k1_niyet_ret, k1_gece_dinle / k1_gece_cik.
// Mini oyunlar: g2kanit sözleşme özetinde eksik olan (kanıt) · b7 süreli karar (merdivende ışık sönünce).

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Nilüfer Apartmanı’na riskli yapı kararı geldi. Müteahhit Tuncay Bey yedi daireden beş imza istiyor.'],
    ['Niyet kâğıdını imzaladın. O gece Haldun’un gizli imzası da gruba düştü: “Gülşen bilmiyor.”', 'k1_niyet_imza'],
    ['Niyet kâğıdını imzasız geri verdin. O gece Haldun’un gizli imzası gruba düştü: “Gülşen bilmiyor.”', 'k1_niyet_ret'],
    ['Gece yarısı konteynerin arkasından Tuncay Bey’i dinledin: “Yaşlı kadın imzalamazsa başka yolları var.”', 'k1_gece_dinle'],
    ['Gece yarısı Tuncay Bey ile Baran’ın arasına girdin. Baran “Bir gün ben anlatırım” dedi.', 'k1_gece_cik']],
  gorevler: [
    { id: 'd2_numune', ad: 'Numune daire', alt: 'Ablan geliyor, müteahhit ev gösteriyor, sözleşme tek sayfa. Gözünü dört aç.',
      adimlar: [{ id: 'gulsen', ad: 'Gülşen’i yalnız bırakma' }, { id: 'abla', ad: 'Ablanla konuş' }, { id: 'ozet', ad: 'Özette eksik olanı bul' }, { id: 'baran', ad: 'Baran’ı dinle' }], gerek: 3,
      odul: { guven: { tulay: +1 }, not: 'Ablan sana biraz daha güveniyor.' } }],
  nodes: {
    g2soguk: { set: 'apartman', mood: 'apartman', soguk: true, lines: [
      [N, 'Gözünde bir sanal gerçeklik gözlüğü var. İçinde bembeyaz bir mutfak, ada tezgâh ve pencereden görünen Boğaz.'],
      [N, 'Pencereye doğru yürüyüp elini uzatıyorsun. Parmakların gerçek bir duvara değiyor; duvar nemli.'],
      [N, 'Gözlüğün dışından bir erkek sesi geliyor: “Suya dayanıklı.” Arkadan bir kedi bir şey deviriyor.']],
      next: 'b0' },

    b0: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 2 · Numune Daire', on: ['gulsen'], lines: [
      [N, 'Sabah yedi. Kapını açıp merdivenden aşağı baktığında birinci katın sahanlığında bir valiz görüyorsun; Gülşen üstüne oturmuş, telefonuna bakıyor.'],
      [N, 'Saçının yarısı bordo, yarısı kahverengi kalmış. Boyamayı yarıda bırakmış.'],
      ['gulsen', 'Annemin yanına gidiyorum. Bahçelievler’de, dokuz metrekare bir oda. Yirmi iki sene evli kaldığın adam bir imzayı senden saklıyorsa, dokuz metrekare de yeter.'],
      ['gulsen', 'Sen de imzaladın, biliyorum. Sana kızmıyorum. Ona kızıyorum.', 'k1_niyet_imza'],
      ['gulsen', 'Sen imzalamadın. Ben de imzalamadım. Bir o imzaladı, bir de benden sakladı.', 'k1_niyet_ret'],
      [N, '4 numaranın kapısı aralık. İçeride Haldun var ama dışarı çıkmıyor; televizyonun sesi sonuna kadar açık, sabah haberlerinde hava durumu okunuyor.'],
      ['gulsen', 'Taksi çağırdım. Haldun’un taksisi değil, başka taksi. Bunu da ilk defa yapıyorum.']],
      ipucu: 'Gülşen gitmek üzere. Ona ne teklif ettiğin, bu binadaki yerini değiştirebilir.',
      choices: [
        { t: '“Gitme abla. Bu gece bende kal, sonra düşünürsün.”', to: 'b0b', set: 'gulsen_misafir', guven: { komsu: +1 }, adim: 'd2_numune.gulsen' },
        { t: '“Hayriye Teyze’nin yanına in, bir çay iç. Taksi beklesin.”', to: 'b0b', set: 'gulsen_hayriye', adim: 'd2_numune.gulsen' },
        { t: 'Aralık kapıyı it: “Haldun Abi, çık bir konuş.”', to: 'b0b', set: 'haldun_cagir' }] },

    b0b: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun?haldun_cagir'], lines: [
      [N, 'Gülşen valizi bir süre bırakmıyor, sonra kolunu sana veriyor. “Bir gece” diyor. “Yalnızca bir gece.”', 'gulsen_misafir'],
      [N, 'Gülşen gülüyor, ilk kez. Valizi orada bırakıp teyzenin kapısını çalıyor; kapı daha o çalmadan açılıyor.', 'gulsen_hayriye'],
      [N, 'Haldun kapıda beliriyor, atletinin üstüne ceketini giymiş. Gülşen’e bakıyor, bir şey söylemiyor.', 'haldun_cagir'],
      ['haldun', 'Gülşen. Taksiyi ben götürürüm. Bari onu yapayım.', 'haldun_cagir'],
      [N, 'O sırada telefonun titriyor. Ablan Ankara’dan ilk uçakla gelmiş: “Kapıdayım. Hakan da yanımda. Sürpriz.”']],
      next: 'b1' },

    b1: { set: 'ev', mood: 'ev', on: ['tulay', 'hakan'], lines: [
      [N, 'Ablan lacivert bir tayyör giymiş, saçını sıkıca toplamış; elinde havalimanından aldığı bir kutu simit var. Hakan arkasında, elinde küçük, kırmızı bir lazer metre.'],
      ['hakan', 'Merhaba. Bir ölçü alacağım, beş dakika sürmez. Rakamı bilmeden konuşulmaz.'],
      [N, 'Ablan ayakkabılarını çıkarıyor, salona girmeden önce bir an duruyor. Annenin gözlüğü hâlâ mutfak masasında.'],
      ['tulay', 'Hiçbir şeyi kaldırmamışsın.'],
      [N, 'Hakan kırmızı noktayı duvardan duvara gezdiriyor. Annenin odasına yöneldiği anda ablan sana bakıyor.']],
      ipucu: 'Hakan her şeyi rakama çeviriyor. Annenin odasına kimin gireceğine sen karar veriyorsun.',
      choices: [
        { t: 'Ölçsün. Her rakamı sen de not et.', to: 'b1b', set: 'hakan_olc' },
        { t: '“Annemin odası ölçülmez. Gerisini ölç.”', to: 'b1b', set: 'hakan_dur', guven: { tulay: +1 } },
        { t: '“Hakan Abi, önce bir çay için. Acelemiz yok.”', to: 'b1b', set: 'hakan_cay' }] },

    b1b: { set: 'ev', mood: 'ev', on: ['tulay', 'hakan'], lines: [
      [N, 'Hakan her odayı ölçüp telefonuna yazıyor. Sen de buzdolabının üstündeki not kâğıdına yazıyorsun: net doksan bir.', 'hakan_olc'],
      [N, 'Hakan annenin odasının eşiğinde duruyor, metreyi cebine koyuyor. Ablan bir şey demiyor, yalnızca odanın kapısını kapatıyor.', 'hakan_dur'],
      [N, 'Çay demleniyor. Hakan bardağı alıp balkona çıkıyor, ölçmeye oradan devam ediyor.', 'hakan_cay'],
      ['hakan', 'Net doksan bir, brüt yüz beş civarı. Bu bina eski ama geniş yapmışlar.'],
      [N, 'Hakan telefonla konuşmak için merdivene çıkıyor. Ablanla mutfakta yalnız kalıyorsunuz; ablan annenin çaydanlığının kulpundaki beze dokunuyor.'],
      ['tulay', 'Tuncay Bey peşin para veriyor. Yarı payım için. Ben burada oturmuyorum, sen oturuyorsun. Satarsam sen de rahat edersin.'],
      ['tulay', 'Sana sormak zorunda değilim, biliyorsun. Ama soruyorum.'],
      [N, 'Balkondan Hakan’ın sesi geliyor: “Tamam, tamam, bugün konuşuyoruz.” Ablan çaydanlığı bırakıyor.']],
      ipucu: 'Ablan senden izin istemiyor, fikrini soruyor. Ona ne dediğin, notere kadar kafasında kalacak.',
      choices: [
        { t: '“Senin payın, senin kararın abla. Ne yaparsan arkandayım.”', to: 'b2', set: 'k2_abla_serbest', guven: { tulay: +1 }, adim: 'd2_numune.abla',
          buyuk: 'Ablana “Senin payın, senin kararın” dedin. Tülay bunu unutmayacak.' },
        { t: '“Sözleşmeyi görmeden satma. Bir ay bekle, birlikte okuyalım.”', to: 'b2', set: 'k2_abla_bekle', adim: 'd2_numune.abla',
          buyuk: 'Ablandan beklemesini istedin. Tülay bekleyecek, ama hesabını tutacak.' }] },

    b2: { set: 'apartman', mood: 'apartman', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, 'Ablan bir süre yüzüne bakıyor. “Sağ ol” diyor. Bu kelimeyi ondan en son ne zaman duyduğunu hatırlamıyorsun.', 'k2_abla_serbest'],
      [N, 'Ablan dudağını ısırıyor. “Bir ay” diyor. “Hakan’a sen anlatırsın o zaman.” Gülmüyor.', 'k2_abla_bekle'],
      [N, 'Öğlen Tuncay Bey sizi 6 numaradaki numune daireye çağırıyor. Daire boş kalmış; duvarlar yeni boyanmış, köşelerde hâlâ boya kokusu var. Kapının yanında bir kova dolusu parke numunesi, mutfak tezgâhında prizi takılı bir kahve makinesi duruyor.'],
      ['tuncay', 'Ortağım geldi. Buyurun, buyurun.', 'k1_niyet_imza'],
      ['tuncay', 'Hoş geldiniz. Bu sefer gece yarısı sokakta değil, gündüz gözüyle görüşüyoruz.', 'k1_gece_cik'],
      ['tuncay', 'Gözlüğü takın Tülay Hanım. Yeni mutfağınızı görün.'],
      [N, 'Ablan gözlüğü takıp ellerini havada gezdiriyor, sonra çıkarıp sana uzatıyor. Hakan yere dizilmiş parke numunelerini ölçüyor.']],
      ipucu: 'Numune daire, gösterilmek için hazırlanmış bir daire. Neye baktığın, neyi göreceğini belirler.',
      choices: [
        { t: 'Gözlüğü tak, yeni mutfağa bak.', to: 'b2a', set: 'vr_dene' },
        { t: 'Gözlüğü alma. Gerçek duvara dokun.', to: 'b2a', set: 'duvar_bak' },
        { t: '“Gözlük güzel de, bu dairenin planı nerede?”', to: 'b2a', set: 'plan_iste', guven: { tulay: +1 } }] },

    b2a: { set: 'apartman', mood: 'apartman', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, 'Gözlüğün içinde bembeyaz bir mutfak açılıyor, pencereden Boğaz görünüyor. Elini uzatınca parmakların gerçek duvara değiyor; duvar nemli.', 'vr_dene'],
      [N, 'Duvara dokunuyorsun. Yeni boyanın altında sıva kabarmış; parmağının ucu ıslanıyor. Bu dairenin dış duvarı rutubetli.', 'duvar_bak'],
      ['tuncay', 'Plan mimarda. Siz önce bir hayal edin. Plan kâğıttır, hayal evdir.', 'plan_iste'],
      [N, 'Ablan Tuncay Bey’e değil, sana bakıyor. Kaşlarının arasında küçükken ödev kontrol ederken çıkan çizgi beliriyor.', 'plan_iste'],
      [N, 'Tam o sırada açık kalan kapıdan Muhtar giriyor. Parke numunelerinin en parlağının üstüne çömeliyor.'],
      ['tuncay', 'Hayır! Hayır! O numune İtalya’dan geldi!'],
      [N, 'Sesi boş dairede yankılanıyor. Hakan metreyi düşürüyor; ablan bir adım geri çekiliyor.']],
      ipucu: 'Tuncay Bey ilk kez sesini yükseltti. Bu anda kimin yanında durduğun, ona dair ilk sözün olacak.',
      choices: [
        { t: 'Muhtar’ı kucağına al: “Kedi bile anladı, numune numunedir.”', to: 'b2b', set: 'muhtar_savun', guven: { komsu: +1 } },
        { t: 'Gülmeni tutamıyorsun.', to: 'b2b', set: 'muhtar_gul' },
        { t: '“Kusura bakmayın, ben silerim.”', to: 'b2b', set: 'muhtar_ozur' }] },

    b2b: { set: 'apartman', mood: 'apartman', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, 'Tuncay Bey bir an sana bakıyor, sonra gülümsüyor. Gülümsemesi yine bir saniye gecikiyor. “Hayvan sever misiniz?” diye soruyor.', 'muhtar_savun'],
      [N, 'Gülüyorsun. Ablan da gülüyor, gözlük hâlâ başında, Boğaz’a bakarak. Tuncay Bey gülmüyor.', 'muhtar_gul'],
      [N, 'Peçeteyle parkeyi siliyorsun. Tuncay Bey “Önemli değil” diyor, ama numuneyi kendi eliyle çöpe atıyor.', 'muhtar_ozur'],
      [N, 'Tuncay Bey kahve makinesinin fişini çekiyor. “Sonra ofise buyurun” diyor. “Sözleşmeyi orada, masa başında konuşuruz.”']],
      next: 'b2c' },

    b2c: { set: 'ofis', mood: 'ofis', on: ['tulay'], lines: [
      [N, 'Öğleden sonra Mecidiyeköy’e gidiyorsunuz. Tuncer Yapı bir plazanın on dördüncü katında; kapının üstünde altın harflerle “Güvenin Adresi” yazıyor.'],
      [N, 'Sekreter Pınar Hanım sizi bekleme salonuna alıyor. Duvarda proje fotoğrafları asılı; birinin yeri boş kalmış, çivi izinden belli.'],
      [N, 'Köşede eski bir çerçeve var: genç bir Tuncay Bey, yanında baretli on yaşlarında bir çocuk. Çocuğun elinde yara bandı var.'],
      [N, 'Baran’ın elindeki yanık izini düşünüyorsun. Dün gece Tuncay Bey ona “Annen olsa” demişti.', 'k1_gece_dinle']],
      ipucu: 'Bu salondaki bir boşluk, bir fotoğraftan çok şey anlatıyor.',
      choices: [
        { t: 'Pınar Hanım’a sor: “Şu boş çerçevede ne vardı?”', to: 'b3', set: 'sekreter_sor', delil: 'bahcelievler' },
        { t: 'Çocuğun fotoğrafına yaklaş.', to: 'b3', set: 'foto_yakin' },
        { t: 'Kimse bakmazken iki fotoğrafı da telefonuna çek.', to: 'b3', set: 'foto_cek', delil: 'bahcelievler' }] },

    b3: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, 'Pınar Hanım sesini alçaltıyor: “Bahçelievler’di. Geçen ay kaldırdık.” Sonra telefonu çalıyor, konuşmanın ortasında gidiyor.', 'sekreter_sor'],
      [N, 'Çocuk objektife değil, yanındaki adama bakıyor. Yara bandının altından kızarık bir iz görünüyor.', 'foto_yakin'],
      [N, 'İki fotoğrafı da çekiyorsun. Boş çerçevenin altında küçük bir etiket kalmış: “Bahçelievler Konakları, 2021.”', 'foto_cek'],
      [N, 'Tam o sırada içeri giren Pınar Hanım, telefonu cebine koyduğunu görüyor. Bir şey demiyor; yalnızca boş çerçevenin önüne bir saksı çekiyor.', 'foto_cek'],
      [N, 'Pınar Hanım geri gelip size su veriyor. Bardağı uzatırken fısıldıyor: “Orada oturanlar hâlâ arıyor. Ben açmıyorum artık.”', 'sekreter_sor'],
      [N, 'Toplantı odasında kristal bir sürahi ve kimsenin dokunmadığı bir tabak kurabiye var. Tuncay Bey ablana bir zarf uzatıyor. İçinde yarı payın için bir rakam var; ablan rakamı görünce kâğıdı hemen çeviriyor.'],
      ['tuncay', 'Peşin, Tülay Hanım. Bankada beklemez. Siz de beklemeyin.'],
      [N, 'Hakan kâğıdı ablanın elinden alıp çeviriyor, rakamı okuyunca ıslık çalıyor. Ablan kâğıdı geri alıyor.'],
      ['tuncay', 'Ama acele yok. Siz bir düşünün. Ben bu arada size sözleşmenin özetini vereyim.']],
      ipucu: 'Tuncay Bey ablanın önüne bir rakam koydu. Bu masada senin ne dediğin ablanın aklında kalacak.',
      choices: [
        { t: '“Teklifinizi yazılı verin. Ablam okusun, düşünsün.”', to: 'b3b', set: 'teklif_yazili', guven: { tulay: +1 } },
        { t: 'Bir şey söyleme. Ablanın yüzüne bak.', to: 'b3b', set: 'teklif_sus' },
        { t: '“Rakamı Hakan Abi’yle konuşun, ölçen o.”', to: 'b3b', set: 'teklif_hakan', guven: { tulay: -1 } }] },

    b3b: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'tulay', 'hakan'], lines: [
      ['tuncay', 'Tabii, tabii. Pınar Hanım yazar, imzalarım. Biz her şeyi yazılı yaparız.', 'teklif_yazili'],
      [N, 'Ablanın yüzü kıpırdamıyor. Yalnızca masanın altında ayakkabısının ucu yere vuruyor; küçükken de sınav sabahları böyle yapardı.', 'teklif_sus'],
      [N, 'Hakan hemen öne eğiliyor: “Peşin dediniz, değil mi?” Ablan ona dönüp bakıyor; Hakan geri yaslanıyor.', 'teklif_hakan'],
      ['tuncay', 'Bu da sözleşmenin özeti. Tek sayfa, sade. Avukatlar kırk sayfa yazar, kimse okumaz.'],
      [N, 'Önünüze yeşil tikli tek bir sayfa koyuyor: “Aynı metrekare. Asansör. Otopark. On sekiz ay kira yardımı. Otuz ayda teslim.”'],
      [N, 'Tuncay Bey telefonla konuşmak için dışarı çıkıyor. Ablan kâğıdı sana itiyor: “Sen bak. Ben rakama bakarım, sen kelimeye.”']],
      next: 'g2kanit' },

    g2kanit: { set: 'ofis', mood: 'ofis', on: ['tulay'], lines: [
      [N, 'Kâğıtta on iki madde var, hepsinin yanında yeşil bir tik. Bir sözleşmede asıl önemli olan, yazmayan şeydir.']],
      ipucu: 'Otuz ay. Peki neyin otuz ayı? Saat hangi gün işlemeye başlıyor?',
      oyun: { tur: 'kanit', kim: 'tulay', soru: 'Özette eksik olanı ablana göster.',
        esyalar: [
          { id: 'sure', ad: '“Otuz ayda teslim”', t: 'Özetin son satırı. Otuz ay, ama neyden itibaren?', sonuc: 'dogru',
            tepki: 'Ablan satırı iki kez okuyor. “Otuz ay… nereden başlıyor?” Kâğıtta yazmıyor.' },
          { id: 'tik', ad: 'Yeşil tikler', t: 'On iki maddenin yanında on iki yeşil tik.', sonuc: 'yanlis',
            tepki: 'Ablan tikleri sayıyor. “Hepsi yeşil” diyor. “Bu iyi bir şey değil mi?”' },
          { id: 'vr', ad: 'Sanal gerçeklik gözlüğü', t: 'Numune daireden çantana koydun, geri vermeyi unuttun.', sonuc: 'komik',
            tepki: 'Ablan gözlüğü takıp bir süre Boğaz’a bakıyor. Sonra çıkarıyor. “Keşke gerçek olsa” diyor.' }],
        sonucMetni: { dogru: 'Ablan özeti katlayıp cebine koyuyor. “Tam metni isteyeceğiz” diyor.', yanlis: 'Ablan rahatlıyor. Sen rahatlamıyorsun.', komik: 'Ablan gözlüğü sana geri veriyor. Bir an hayal kurdu, sonra uyandı.' } },
      choices: [
        { t: 'Özette eksik olanı ablana gösterdin.', to: 'b4', sonuc: 'dogru', set: 'g2_sure', guven: { tulay: +1 }, adim: 'd2_numune.ozet' },
        { t: 'Özetin yeşil tiklerine kandın.', to: 'b4', set: 'g2_tik' }] },

    b4: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      [N, 'Tuncay Bey içeri dönünce ablan tam metni istiyor. “Tabii, tabii” diyor Tuncay Bey, “avukatlar hazırlıyor.” Sonra hiçbir şey vermeden sizi kapıya kadar geçiriyor.', 'g2_sure'],
      [N, 'Ablan zarfı çantasına koyuyor, özeti katlayıp sana veriyor. Tuncay Bey sizi asansöre kadar geçiriyor.', 'g2_tik'],
      [N, 'Plazanın altındaki kafede oturuyorsunuz. Hakan arabayı park etmeye gitti; ablan her zamanki gibi sade bir Türk kahvesi söylüyor. Garson yanına bir lokum bırakıyor; ablan lokumu sana itiyor.'],
      ['tulay', 'Hakan’ın galerisi kapandı. Altı ay oldu. Borç var, bankaya, birkaç kişiye.'],
      ['tulay', 'Ben satarsam Hakan’ın borcu kapanır. Benim değil. Bunu kimseye söylemedim.'],
      [N, 'Ablan kahvesini karıştırıyor, şeker koymadığı hâlde. Baban evden gittiğinde sen yedi yaşındaydın, o on beş; o günden beri bütün hesapları ablan tutar.'],
      ['tulay', 'Babam giderken annemize bir zarf bırakmıştı. İçinde üç aylık kira vardı. Ben o gün rakamlara güvenmeyi öğrendim. İnsanlara değil.'],
      [N, 'Masadaki telefonu titriyor. Ekranda bir isim beliriyor: “Avukat Sezin Hanım.” Ablan telefonu hemen ters çeviriyor.'],
      ['tulay', 'Bekle dedin. Bekliyorum. Ama Hakan beklemez, bunu bil.', 'k2_abla_bekle']],
      ipucu: 'Ablan sana ilk kez bir şey anlattı. Şimdi soracağın soru, ondan sonra ne anlatacağını belirler.',
      choices: [
        { t: '“Sezin Hanım kim abla?”', to: 'b4c', set: 'abla_sor' },
        { t: 'Bir şey sorma. Masanın üstünden elini tut.', to: 'b4c', set: 'abla_saril', guven: { tulay: +1 } },
        { t: '“Hakan Abi’nin borcu seni neden bağlıyor?”', to: 'b4c', set: 'abla_borc' }] },

    b4c: { set: 'sokak', mood: 'sokak', on: ['hakan', 'tulay'], lines: [
      ['tulay', 'Bir avukat. Başka bir iş için. Sonra anlatırım.', 'abla_sor'],
      [N, 'Ablan bir an elini çekmiyor. Sonra “Kahve soğudu” deyip garsonu çağırıyor.', 'abla_saril'],
      [N, 'Ablan bardağını masaya biraz sert bırakıyor. “Bağlamıyor” diyor. “Bağlamamalı.” Cümleyi kendine söylüyor gibi.', 'abla_borc'],
      [N, 'Akşamüstü Hakan, havalimanına giderken seni Feriköy’e bırakmayı teklif ediyor. Ablan arka koltukta, telefonla bir müşterisine fatura anlatıyor.'],
      [N, 'Kırmızı ışıkta Hakan dikiz aynasından ablana bakıyor, sonra sesini alçaltıp sana dönüyor.'],
      ['hakan', 'Bak, sen akıllısın. Ablan seni dinler. Bu rakam bir daha gelmez. Bina zaten yıkılacak, değil mi?'],
      ['hakan', 'Sen bir “sat” de, gerisi kolay. Herkes rahat eder.'],
      [N, 'Işık yeşile dönüyor ama Hakan gaza basmıyor; arkadan biri korna çalıyor.']],
      ipucu: 'Hakan senden bir kelime istiyor. Ablan arkada, duyuyor olabilir.',
      choices: [
        { t: '“Bu ablamla benim aramda Hakan Abi.”', to: 'b5', set: 'hakan_ret', guven: { tulay: +1 } },
        { t: '“Ablam ne derse o.”', to: 'b5', set: 'hakan_abla' },
        { t: 'Cevap verme. Camdan dışarı bak.', to: 'b5', set: 'hakan_sus' }] },

    b5: { set: 'apartman', mood: 'gece', on: ['haldun'], lines: [
      [N, 'Arka koltukta ablanın konuşması kesiliyor. Telefonu kulağından indirmeden “Hakan, ışık yandı” diyor.', 'hakan_ret'],
      [N, 'Hakan omuz silkip gaza basıyor. “O da ‘sen ne dersen’ diyor zaten” diye mırıldanıyor.', 'hakan_abla'],
      [N, 'Camdan Şişli’nin ışıklarına bakıyorsun. Hakan bir süre bekliyor, sonra radyoyu açıyor.', 'hakan_sus'],
      [N, 'Feriköy’e döndüğünde saat dokuz. Normalde bu saatte 4 numarada kavga başlar; bu akşam hiç ses gelmiyor.'],
      [N, 'Posta kutularının önünde duruyorsun. 4 numaranın kutusunda iki ayrı etiket var: “Haldun Kaya” ve “Gülşen Yılmaz.”'],
      [N, 'Yılmaz, Gülşen’in kızlık soyadı. Etiketin kenarları sararmış; en az bir yıllık.'],
      [N, 'Birinci kat sahanlığında Haldun oturuyor, ayağında Gülşen’in pembe terlikleri. Yanında iki çay bardağı var; biri dolu, biri boş.'],
      ['haldun', 'Her akşam dokuzda kavga ederdik. Bugün kimle kavga edeyim? Otur, çay soğumadan.']],
      ipucu: 'Haldun bir şey anlatmak istiyor ama nereden başlayacağını bilmiyor.',
      choices: [
        { t: 'Otur, dolu bardağı al. “Anlat abi.”', to: 'b5b', set: 'haldun_otur', guven: { komsu: +1 } },
        { t: '“Posta kutusundaki etiket ne abi?”', to: 'b5b', set: 'haldun_etiket' },
        { t: '“Gülşen Abla’ya yazık ettin.” Yukarı çık.', to: 'b5b', set: 'haldun_kiz' }] },

    b5b: { set: 'apartman', mood: 'gece', on: ['haldun'], lines: [
      ['haldun', 'Anlatacağım. Ama bu akşam değil. Bu akşam yalnızca çay.', 'haldun_otur'],
      [N, 'Haldun bir süre çay içiyor. “Gülşen o çayı benden iyi demler” diyor. Başka bir şey söylemiyor.', 'haldun_otur'],
      [N, 'Haldun etikete bakmıyor bile. “Gözün keskin” diyor. “Annen gibi. O da daha ilk hafta fark etmişti.”', 'haldun_etiket'],
      [N, 'Haldun başını kaldırmıyor. “Biliyorum” diyor arkandan. “Herkesten iyi ben biliyorum.”', 'haldun_kiz'],
      [N, 'Merdivenin başında Hayriye Teyze’nin kapısı aralık. İçeriden ıhlamur kokusu geliyor, bir de teyzenin sesi: “Yavrum, bir dakika gel.”']],
      next: 'b5c' },

    b5c: { set: 'apartman', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Teyze kapının eşiğinde, düğmeleri yanlış iliklenmiş yün hırkasıyla telefonunu sana uzatıyor. Muhtar ayaklarının dibinde, kuyruğu kapıya dolanmış.'],
      ['hayriye', 'Bu sesli mesaj nasıl kapanıyor? Cebimde kendi kendine açılıyor. Geçen gün Bot Mehmet’e dört dakika konuşmuşum.'],
      ['hayriye', 'Torunum yok ki bana göstersin. Annen gösterirdi.'],
      [N, 'Ekrana bakıyorsun. Mikrofon tuşu kilitli kalmış; teyze her cebine koyduğunda kayıt başlıyor.']],
      ipucu: 'Teyzenin telefonu bir şeyleri kendi kendine kaydediyor. Bu gece ne yaptığın, sabah ne olacağını değiştirmeyebilir de.',
      choices: [
        { t: 'Kilidi kapatmayı göstermeye çalış.', to: 'b5d', set: 'tel_goster' },
        { t: '“Takılırsa beni ara teyze, gece de olsa.”', to: 'b5d', set: 'tel_ara', guven: { komsu: +1 } },
        { t: '“Bot Mehmet de bir şeyler öğrensin teyze.”', to: 'b5d', set: 'tel_espri' }] },

    b5d: { set: 'apartman', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Üç kez gösteriyorsun. Teyze her seferinde başka bir tuşa basıyor. Sonunda telefonu önlüğünün cebine koyup “Tamam, öğrendim” diyor.', 'tel_goster'],
      ['hayriye', 'Ararım. Seni de annen gibi uyandırırım, bilesin.', 'tel_ara'],
      ['hayriye', 'Öğrenmez o. Öğrenseydi taş saklamazdı.', 'tel_espri'],
      [N, 'Teyze kapıyı kapatmadan önce bir an duruyor, merdivenden aşağı, zemin kata bakıyor. “Necati bu gece yine birini bekliyor, ışığı yanık” diyor. “Bana ne.”'],
      [N, 'Yukarı çıkarken merdivenden Baran iniyor. Önlüğü kolunun altında, vardiyaya geç kalmış.']],
      next: 'b6' },

    b6: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      ['baran', 'Numune daireye gitmişsiniz. Muhtar parkeyi yıkamış diyorlar.'],
      [N, 'Gülüyor ama gözü elindeki kâğıtta: plazadan getirdiğin özet sayfası, dört kat katlanmış.'],
      ['baran', 'Bak, bir şey diyeceğim. Tuncay’a güvenme. O sözleşmeyi kendi avukatına okut. Kendi avukatına.'],
      [N, '“Tuncay Bey” demiyor, yalnızca “Tuncay” diyor. Sonra bunu kendisi de fark ediyor, gözünü kaçırıyor.'],
      ['baran', 'Bunu nereden bildiğimi sorma. Henüz sorma.']],
      ipucu: 'Baran bir şey biliyor ve söyleyemiyor. Ona ne kadar yaklaştığın, ne zaman anlatacağını değiştirir.',
      choices: [
        { t: '“Soruyorum ama. Nereden biliyorsun?”', to: 'b7', set: 'baran_sor', guven: { baran: -1 } },
        { t: '“Peki. Bir gün anlatırsın. Ama poğaçalar devam.”', to: 'b7', set: 'baran_flort', guven: { baran: +1 }, adim: 'd2_numune.baran' },
        { t: 'Bir şey söyleme. Yalnızca başını salla.', to: 'b7', set: 'baran_sus', adim: 'd2_numune.baran' }] },

    b7: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      ['baran', 'Haklısın. Ben de sorardım. Ama bugün değil.', 'baran_sor'],
      ['baran', 'Devam. Peynirli. Bazen zeytinli, usta keyifliyse.', 'baran_flort'],
      [N, 'Baran da başını sallıyor. İkiniz de bir süre bir şey söylemiyorsunuz.', 'baran_sus'],
      [N, 'Merdivenin otomatiği o anda kapanıyor ve her yer kararıyor. Baran’ın eli korkulukta, seninkinin birkaç santim ötesinde.'],
      [N, 'Karanlıkta yalnızca birbirinizin nefesini ve aşağıda bir kapıyı tırmalayan Muhtar’ı duyuyorsunuz.']],
      sure: 6,
      ipucu: 'Işık birkaç saniye sonra yanacak. O saniyelerde ne yaptığını ikiniz de hatırlayacaksınız.',
      choices: [
        { t: 'Elini korkulukta biraz kaydır.', to: 'b7b', set: 'isik_el', guven: { baran: +1 } },
        { t: 'Duvarda düğmeyi bul, ışığı yak.', to: 'b7b', set: 'isik_yak' },
        { t: 'Kıpırdama.', to: 'b7b', set: 'isik_dur', varsayilan: true }] },

    b7b: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Elin onun eline değiyor. Baran elini çekmiyor. Işık yandığında ikiniz de korkuluğa bakıyorsunuz, birbirinize değil.', 'isik_el'],
      [N, 'Düğmeyi buluyorsun, ışık yanıyor. Baran gözlerini kırpıştırıyor, sonra gülüyor: “Pratiksin.”', 'isik_yak'],
      [N, 'Işık kendi kendine yanıyor. Baran bir basamak aşağıda, sana bakıyor.', 'isik_dur'],
      ['baran', 'Bazen zile basmak istiyorum. Sabah altı buçukta. Sonra uyuyorsun diye basmıyorum.'],
      [N, 'Bunu söyledikten sonra kendi sözüne şaşırmış gibi bir an duruyor. Önlüğünü bir kolundan öbürüne alıyor.'],
      [N, 'Sonra arkasını dönüp hızlı hızlı iniyor. Sokak kapısı arkasından kapanıyor.']],
      next: 'b7c' },

    b7c: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Eve girince mutfakta annenin takvimine bakıyorsun. Dünün kutusunda onun yazısı var; yarınınki boş. Annen hiçbir kutuyu boş bırakmazdı.'],
      [N, 'Bu gece Gülşen salondaki çekyatta uyuyor; kapıyı aralık bırakmış.', 'gulsen_misafir'],
      [N, 'Masada annenin kalemi duruyor; ucu çiğnenmiş, kapağı kayıp. On dört aydır o takvime kimse bir şey yazmadı.']],
      ipucu: 'Annenin takvimine yazdığın ilk satır, yarın neye öncelik verdiğini gösterecek.',
      choices: [
        { t: 'Yarının kutusuna yaz: “Necati — tansiyon.”', to: 'b8', set: 'takvim_necati', guven: { komsu: +1 } },
        { t: 'Yaz: “Tülay’ı ara.”', to: 'b8', set: 'takvim_tulay', guven: { tulay: +1 } },
        { t: 'Bir şey yazma. Kalemi geri koy.', to: 'b8', set: 'takvim_bos' }] },

    b8: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Annenin el yazısının altına seninki giriyor. Harfler birbirine benziyor.', 'takvim_necati'],
      [N, 'Annenin el yazısının altına seninki giriyor. Harfler birbirine benziyor.', 'takvim_tulay'],
      [N, 'Gece 02.14. Ekranda bir Kore dizisinin yarım kalmış sahnesi donmuş, altyazı çevirirken telefonun titriyor. Grupta Hayriye Teyze’den bir sesli mesaj var: dört dakika.'],
      [N, 'Açıyorsun. Teyze konuşmuyor; kayıt cebinde yanlışlıkla açılmış. Önce ayak sesleri, sonra merdivende iki erkek sesi.'],
      [N, 'Tuncay Bey’in sesi: “Yeni binada zemindeki dükkân senin, Necati Abi. Söz. Sen bana beş imzayı getir.”'],
      [N, 'Sonra Necati Bey, titrek bir sesle: “Oğlan icrada. Evime haciz gelir. Bana başka yol bırakmadınız.”'],
      [N, 'Kayıt bir kapı sesiyle bitiyor. Teyze uyuyamayınca sahanlıktaki taburesine oturur; yine oradaymış, telefon da cebinde kayda girmiş.'],
      [N, 'Grupta kimse daha dinlememiş. Yalnızca iki kişi çevrimiçi: sen ve Necati Bey. Necati Bey yazıyor, siliyor, yine yazıyor.']],
      ipucu: 'Sabaha kadar bu kaydı dokuz kişi dinleyebilir. Ya da hiç kimse.',
      choices: [
        { t: 'Hayriye Teyze’yi ara, uyandır, kaydı herkesten sildir.', to: 'b9', set: 'k2_kayit_sildir',
          buyuk: 'Kaydı sildirdin. Necati Bey’in sırrı şimdilik ikinizin arasında.' },
        { t: 'Bırak. Sabah herkes dinlesin.', to: 'b9', set: 'k2_kayit_birak', guven: { komsu: +1 },
          buyuk: 'Kaydı olduğu yerde bıraktın. Sabah bütün bina dinleyecek.' }] },

    b9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Teyze telefonu altıncı çalışta açıyor: “Kim öldü?” Kaydı anlatıyorsun. Bir süre susuyor, sonra seninle birlikte “herkesten sil”e basıyor.', 'k2_kayit_sildir'],
      [N, 'Mesajın yerinde artık “Bu mesaj silindi” yazıyor. Necati Bey’in “yazıyor…” yazısı da kayboluyor.', 'k2_kayit_sildir'],
      [N, 'Telefonu bırakıyorsun. Kayıt grupta duruyor, dört dakika, dinlenmeyi bekliyor.', 'k2_kayit_birak'],
      [N, 'Necati Bey’in “yazıyor…” yazısı bir kez daha beliriyor, sonra kayboluyor. Grupta hiçbir şey yazmıyor.', 'k2_kayit_birak'],
      [N, 'Bir dakika sonra sana özelden bir mesaj geliyor. Necati Bey: “Sabah konuşalım. Lütfen. Grupta değil.”'],
      [N, 'Salondan Gülşen’in sesi geliyor, uykulu: “Kim yazıyor bu saatte?” “Kimse” diyorsun. Gülşen bir süre susuyor, sonra yine uyuyor.', 'gulsen_misafir'],
      [N, 'Yukarıdan, çatı katından ayak sesi gelmiyor; Baran fırında. Aşağıda Hayriye Teyze’nin ışığı yanıyor; perdenin arkasında bir gölge bir oturup bir kalkıyor.'],
      [N, 'Pencereden karşıdaki vincin kırmızı ışığına bakıyorsun. Annen ona “Horoz” derdi; sabah yedide öter diye.']],
      gelecek: 'Sabah dokuzda köşedeki kafede Necati Bey seni bekliyor. Kravatsız.' }
  }
};
