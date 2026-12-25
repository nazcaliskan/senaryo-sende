import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 3: "Madde Dört"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Düğün günü, kınadaki perdenin ertesi. Nermin Teyze küs, Deniz iki gündür peçete yollamıyor, Toprak özür diler, Ceren
// dördüncü maddenin iki kelimesini biliyor. Nikâhta martı yüzük kutusunu yine kapar; nikâh yüzüksüz kıyılır. Nermin Teyze
// mikrofonda yüzük törenini ve pazartesi sabahı Büyükada balayını ilan eder. Aile grubuna bilinmeyen bir numaradan fotoğraf düşer.
// Mekânlar: gazino (eski düğün salonu), oda (gelin odası), bahce (gazinonun bahçesi).
// Okunan önceki bayraklar: k1_yalan_evet, k2_ceren_gercek / k2_ceren_inkar / k2_ceren_soru, k2_kina_*, kahve_sozu, defter_yazdi.
// Büyük kararlar: k3_teyze_ozur / k3_teyze_koz / k3_teyze_ertele (d0x), k3_soz_devam / k3_soz_saka / k3_soz_bitir (d2).
// Sonraki bölümlerin okuduğu küçük bayrak: ayakkabi_yalniz (10. bölüm, Masa 7 kapısı).
// Mini oyunlar: m3ara boş salonda bir tur (ara) · d4 süreli karar (şahit sandalyesi).
// Genişletme (2026-12): g3plan girişteki oturma planı, kartın Masa 1'e taşınmış (g3_plan_birak / _masa7 / _takas -> d3, d5c)
//   · g3hilmi nikâh memurunun gözlüğü ve kalemi (g3_hilmi_bant / _kalem / _teyze -> d4).

export const cast = {};

export const bolum3 = {
  start: 'm3soguk',
  onceki: [
    ['Kına gecesi Ceren’in gösterisinde peçete sözleşmesi perdeye yansıdı. Herkes öğrendi.'],
    ['Ceren’e doğruyu söylemiştin; gösteriyi durdurmaya koştu, yetişemedi.', 'k2_ceren_gercek'],
    ['Ceren’e “Biz gerçekten birlikteyiz” dedin. Gösteriyi durdurmadı.', 'k2_ceren_inkar'],
    ['Ceren’e Deniz’i hâlâ sevip sevmediğini sordun.', 'k2_ceren_soru'],
    ['Kına gecesi avucunu Deniz’e uzattın.', 'k2_kina_deniz'],
    ['Kına gecesi avucunu Toprak’a uzattın.', 'k2_kina_toprak'],
    ['Kına gecesi kınanı kendin yaktın.', 'k2_kina_kendin']],
  gorevler: [
    { id: 'm3_dugun', ad: 'Düğünü kurtar', alt: 'Herkes sözleşmeyi biliyor. Bugün Ezgi’nin günü; bir de okunmamış bir dördüncü madde var.',
      adimlar: [{ id: 'ezgi', ad: 'Geline sahip çık' }, { id: 'salon', ad: 'Salonu dolaş' }, { id: 'deniz', ad: 'Deniz’le konuş' },
        { id: 'sahit', ad: 'Şahit sandalyesine karar ver' }], gerek: 3,
      odul: { guven: { nermin: +1 }, not: 'Nermin Teyze bunu gördü · ipucu: o martı bu sahilde bir kere değil, her cumartesi çalıyor.' } }],
  nodes: {
    m3soguk: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Nikâh masası. Kadife bir yastık, kalın bir defter, iki kalem.'],
      [N, 'Şahit sandalyesi boş. Salonda yüz kişi, hepsi aynı yere bakıyor: sana.'],
      [N, 'Masanın öbür ucunda biri ceketinin iç cebine dokunuyor. Orada bir peçete var.']],
      next: 'd0' },

    d0: { set: 'oda', bolum: 'Bölüm 3 · Madde Dört', on: ['ezgi'], soru: 'Bugün ne istiyorsun?', lines: [
      [N, 'Düğün sabahı. Kına gecesinden beri Deniz’den tek bir peçete gelmedi; akşam dokuz iki kere geldi, geçti.'],
      [N, 'Gazinonun üst katındaki gelin odasında Ezgi aynanın karşısında. Gelinliğin eteği odanın yarısını kaplıyor, saçında tel tokalar kalmış.'],
      ['ezgi', 'Kısa konuşacağız. Saçım bitmeden. Deniz sana yazdı mı?'],
      [N, '“Yazmadı” diyorsun. “İki gündür tek peçete yok.”'],
      ['ezgi', 'Bora’ya yazmış. Gece üçte. “Uçak katlıyorum” demiş. Bora bunun ne demek olduğunu bilmiyor, ben de bilmiyorum, ama iyi bir şey değil.'],
      ['ezgi', 'Bir şey daha var. Perdedeki peçetenin dördüncü maddesini kimse okuyamadı. Bir başparmak kapatıyordu. Sen ne istiyorsun bugün?']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Uçak mı?', y: 0, ifade: 'saskin', cevap: 'Uçak. Kuğudan iyi, değil mi? Değil mi?' }, { t: '(iç çek)', y: 0 }] }],
      ipucu: 'Ezgi bugün gelin. Ama senin cevabın onun da gününü değiştirir.',
      choices: [
        { t: '“O dördüncü maddeyi okumak istiyorum.”', to: 'd0a', set: 'm3_ezgi_madde', guven: { deniz: +1 } },
        { t: '“Bugün senin günün. Ben bir şey istemiyorum.”', to: 'd0a', set: 'm3_ezgi_gunu', adim: 'm3_dugun.ezgi', guven: { nermin: +1 } },
        { t: '“Deniz’in gelmesini. Kayıkla, uçakla, nasıl olursa.”', to: 'd0a', set: 'm3_ezgi_deniz', adim: 'm3_dugun.ezgi', guven: { deniz: +1 } }] },

    d0a: { set: 'oda', on: ['ezgi'], lines: [
      ['ezgi', 'Okursun. Bu gece. Ama onun ağzından. Perdeden değil.', 'm3_ezgi_madde'],
      ['ezgi', 'Yalancı. Ama bugün yalanına izin veriyorum. Düğün hediyem bu olsun.', 'm3_ezgi_gunu'],
      ['ezgi', 'Gelecek. Bora’nın sağdıcı o. Gelmezse Bora yürüyemez, ben de evlenemem.', 'm3_ezgi_deniz'],
      [N, 'Telefonunda Ceren’in dün geceki mesajı duruyor: “Durdurmaya çalıştım. Yetişemedim. Özür dilerim.” Henüz cevap vermedin.', '!k2_ceren_inkar'],
      [N, 'Ceren’den hiçbir şey yok. Aile grubunda gösterinin altına yalnızca bir kalp bırakmış.', 'k2_ceren_inkar'],
      [N, 'Kapı çalınmadan açılıyor. Teyzen kapı çalmaz, açar.']],
      next: 'd0x' },

    d0x: { set: 'oda', on: ['ezgi', 'nermin'], soru: 'Teyzene ne diyeceksin?', lines: [
      [N, 'Nermin Teyze giriyor; topuzu alçak, rugan çanta kolunda değil elinde. İki gündür ilk kez seninle aynı odada.'],
      ['nermin', 'Yüz on iki kişi aradı beni. Yüz on iki. Hepsi aynı şeyi sordu: “Nermin, sen de mi bilmiyordun?”'],
      ['nermin', 'Kırk yıldır bu ailede kim kiminle evlendi, ben bilirim. Bir tek kendi yeğenimi bilmemişim.'],
      [N, 'Teyzen bordo defteri çıkarıp senin sayfanı açıyor. En altta senin el yazın: “Plan B: Gerek yok.” “Bunu da bilmiyordum” diyor.', 'defter_yazdi'],
      [N, 'Ezgi aynadan dönüp annesine bakıyor. Teyzen kızının duvağını düzeltiyor, sonra sana dönüyor ve bekliyor.']],
      ipucu: 'Teyzen bir özür, bir koz ya da bir sessizlik bekliyor. Hangisini seçersen, bütün yaz onu hatırlayacak.',
      choices: [
        { t: '“Özür dilerim teyze. Seni kandırdık.”', to: 'd0b', set: 'k3_teyze_ozur', guven: { nermin: +1, durust: +1 },
          buyuk: 'Düğün sabahı teyzenden özür diledin.' },
        { t: '“Sen de yüzükleri sakladın teyze. Martıyı hesaba katmadan.”', to: 'd0b', set: 'k3_teyze_koz', guven: { nermin: -1, deniz: +1 },
          buyuk: 'Teyzene kendi yüzük oyununu hatırlattın.' },
        { t: 'Ezgi’nin duvağını düzelt: “Bugün Ezgi’nin günü. Biz sonra konuşuruz.”', to: 'd0b', set: 'k3_teyze_ertele', adim: 'm3_dugun.ezgi',
          buyuk: 'Teyzenle konuşmayı düğünden sonraya bıraktın.' }] },

    d0b: { set: 'oda', on: ['ezgi', 'nermin'], soru: 'Adını ayakkabının neresine yazacaksın?', lines: [
      [N, 'Teyzen bir süre sana bakıp defteri çantasına koyuyor. “Kandırdığınız için değil, söylemediğiniz için kızdım” diyor. “Ben söylenen yalanı severim; en azından bilirim.”', 'k3_teyze_ozur'],
      [N, 'Ezgi kahkahayı basıyor. Teyzen önce kızarıyor, sonra kaşlarını kaldırıyor. “Martı” diyor. “Kırk yılda ilk kez bir kuş planımı bozdu. Bunu bir daha yüzüme vurma.”', 'k3_teyze_koz'],
      [N, 'Duvağı düzeltiyorsun, Ezgi elini sıkıyor. Teyzen bir şey demeden çıkıp kapıyı çarpıyor. Ezgi gülüyor: “İyiye işaret. Çarpmasaydı korkacaktın.”', 'k3_teyze_ertele'],
      [N, 'Teyzen çıkmadan önce Ezgi’nin saten ayakkabısını ve bir kalemi sana uzatıyor.', '!k3_teyze_ertele'],
      ['ezgi', 'Bekârlar gelinin ayakkabısına adını yazar. Hangisininki gece sonunda silinmezse sıradaki o olurmuş.'],
      [N, 'Tabanda bir kalp çizilmiş; içinde şimdiden Deniz’in ve Toprak’ın adları var. Teyzen yazmış, belli; kızgınken bile.']],
      ipucu: 'Bir ayakkabının tabanı kimsenin göremeyeceği bir yer. Ezgi bütün gece onun üstünde dans edecek.',
      choices: [
        { t: 'Adını kalbin içine, Deniz’in adına yakın yaz', to: 'd1', set: 'ayakkabi_deniz', guven: { deniz: +1 } },
        { t: 'Adını kalbin içine, Toprak’ın adına yakın yaz', to: 'd1', set: 'ayakkabi_toprak', guven: { toprak: +1 } },
        { t: 'Adını kalbin tam ortasına, tek başına yaz', to: 'd1', set: 'ayakkabi_yalniz' }] },

    d1: { set: 'gazino', mood: 'normal', on: [], lines: [
      [N, 'Adını Deniz’in adının hemen yanına yazıyorsun ve mürekkep kalbin çizgisine değiyor. Ezgi ayakkabıya bakıp tek kelime söylüyor: “Nihayet.”', 'ayakkabi_deniz'],
      [N, 'Adını Toprak’ın adının yanına yazıyorsun. Ezgi kaşlarını kaldırıp gülümsüyor: “Fotoğrafçı. Annem bunu görünce Plan B’si tuttu sanacak.”', 'ayakkabi_toprak'],
      [N, 'Adını kalbin tam ortasına, tek başına, büyük harflerle yazıyorsun. Ezgi uzun uzun bakıyor: “Bu en zoru. Bunu silmek için çok dans etmem lazım.”', 'ayakkabi_yalniz'],
      [N, 'Merdivende Saadet Hanım’la karşılaşıyorsun. Elinde eski, kapaklı bir telefon var; seni görünce kapağını kapatıp örgü çantasına atıyor.']],
      next: 'd1s' },

    d1s: { set: 'gazino', mood: 'normal', on: ['saadet'], tepki: [{ satir: 0, secenekler: [{ t: 'Hâlâ kapaklı mı?', y: 0, cevap: 'Kapaklı. Kapanınca susar. Ben de öyle.' }, { t: '(gülümse)', y: 1 }] }], lines: [
      ['saadet', 'Oğlum bu sabah kahvaltı etmedi. Bir tek peçete katladı, onu da açıp yeniden katladı. Ben anlarım.'],
      [N, 'Saadet Hanım gözlüğünü zincirinden tutup takıyor ve sana uzun uzun bakıyor. Bir şey soracak gibi; sormuyor.'],
      ['saadet', 'Kızma ona. Babası da böyleydi. Söyleyeceği şeyi bir kâğıda yazar, kâğıdı da cebinde unuturdu.'],
      [N, 'Öğleden sonra gazinoya iniyorsun. Elli yıllık bir salon: kadife duvarlar, kristal bir avize, cilalı bir dans pisti. Garsonlar mutfakta, orkestra daha gelmemiş.']],
      next: 'g3plan' },

    // Mini oyun (ara): boş salonda bir tur.
    // Ek sahne (komik): girişteki oturma planı; biri kartını Masa 1'e taşımış. Karşılığı d3'te.
    g3plan: { set: 'gazino', soru: 'Kartını ne yapacaksın?', lines: [
      [N, 'Salonun girişinde oturma planı asılı: köpük bir pano, yirmi masa, her isim toplu iğneyle tutturulmuş küçük bir kartta.'],
      [N, 'Senin kartın Masa 7’de değil. Biri onu Masa 1’e, gelinle damadın masasına, Deniz’in kartının yanına iğnelemiş. Kartın köşesinden menekşe parfümü kokusu geliyor.'],
      [N, 'Masa 7’de senin yerinde başka bir kart var: Ceren. Arkanda bir garson tepsiyle bekliyor, “Pardon, geçebilir miyim?”']],
      ipucu: 'Teyzen hâlâ plan yapıyor. Kartını nereye koyduğun, bu akşam kimin yanında oturacağını belirler.',
      choices: [
        { t: 'Kartına dokunma. Teyzenin planı.', to: 'm3ara', set: 'g3_plan_birak' },
        { t: 'Kartını Masa 7’ye geri taşı.', to: 'm3ara', set: 'g3_plan_masa7' },
        { t: 'Ceren’in kartını Deniz’in yanına, seninkini Masa 7’ye iğnele.', to: 'm3ara', set: 'g3_plan_takas' }] },

    m3ara: { set: 'gazino', mood: 'normal', lines: [
      [N, 'Nikâha saatler var. Salonda bir tur atıyorsun; bu akşam burada her şey olabilir.']],
      ipucu: 'Bu salonu bu sabah senden önce birileri dolaştı. Her biri bir şey bıraktı.',
      oyun: { tur: 'ara', soru: 'Salonda kim ne bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'mum', ad: 'Masadaki mum', t: 'Mumun dibinde bir peçete kuğu. Saadet Hanım’ın. Kanadının içinde kurşun kalemle tek kelime: “Bugün.”' },
          { yer: 'sandalye', ad: 'Sandalye', t: 'Oymalı sandalyenin oturağında bir kese pirinç ve bir not: “Gelin geçerken. Nermin.” Teyzen küs ama her şeyi düşünmüş.' },
          { yer: 'ortu', ad: 'Masa örtüsü', t: 'Örtünün altında katlanmış bir uçak. Peçeteden. Kanadında küçük, dümdüz, haritacı harfleriyle: “4.”' },
          { yer: 'duvar', ad: 'Kadife duvar', bos: true, t: 'Kadife duvarda avizenin gölgesi. Elli yıllık bir gazino, elli yıldır aynı gölge.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parke yeni cilalanmış. Kayarsan nikâh masasına kadar gidersin.' }],
        sonucMetni: { tamam: 'Bir kuğu, bir kese, bir uçak. Deniz bu sabah buradaymış.', eksik: 'Garsonlar masaları kurmaya geliyor. Salondan çıkıyorsun.' } },
      choices: [
        { t: 'Deniz’in uçağını buldun.', to: 'd1x', sonuc: 'tamam', set: 'ucak_buldu', adim: 'm3_dugun.salon', guven: { deniz: +1 } },
        { t: 'Salona şöyle bir göz attın.', to: 'd1x', set: 'ucak_yok' }] },

    d1x: { set: 'gazino', on: ['toprak'], soru: 'Toprak’ın fotoğrafını ne yapacaksın?', lines: [
      [N, 'Uçağı cebine koyuyorsun. Kanadındaki dört rakamı avucunun içinde.', 'ucak_buldu'],
      [N, 'Arkandan tanıdık bir deklanşör sesi geliyor. Toprak: fötr, iki makine, elinde kahverengi bir zarf.'],
      ['toprak', 'Kınadan sonra uyumadım. Karanlık odada sabahladım. Sana bir şey getirdim. Bir de bir özür.'],
      ['toprak', 'Ceren’e bütün dosyayı ben verdim. Filmden taradıklarımı ayırmadım. Peçeteyi perdede görünce midem düştü.'],
      [N, 'Zarfın içinde tek bir fotoğraf var: nişan sabahı, Masa 7, sen. Gülüyorsun ve poz vermiyorsun.'],
      ['toprak', 'Bir kahve sözü vardı. Hâlâ geçerli mi, bilmiyorum. Bu fotoğraf da sende kalsın, ne yapacağını sen bilirsin.', 'kahve_sozu'],
      ['toprak', 'Bu fotoğraf sende kalsın. Ne yapacağını sen bilirsin.', '!kahve_sozu']],
      ipucu: 'Toprak üç yüz düğünde hiçbir kareyi kimseye vermedi. Bunu verdi.',
      choices: [
        { t: 'Fotoğrafı cüzdanına koy: “Kahve hâlâ geçerli.”', to: 'd2', set: 'foto_cuzdan', guven: { toprak: +1 } },
        { t: 'Fotoğrafı ona geri ver: “Bunu sen sakla. Albümüne koy.”', to: 'd2', set: 'foto_geri' },
        { t: '“Teşekkür ederim. Deniz’i gördün mü?”', to: 'd2', set: 'deniz_sordu', guven: { deniz: +1, toprak: -1 } }] },

    d2: { set: 'bahce', on: ['deniz'], soru: 'Sözleşme bitti mi?', lines: [
      [N, 'Toprak gülümsüyor; ilk kez makinesini kaldırmadan. “Bu sefer ben de kadraja girerim” diyor. “Sonra.”', 'foto_cuzdan'],
      [N, 'Toprak fotoğrafı alıp göğüs cebine, kalbinin üstüne koyuyor. “Albüm kalın olacak demiştim” diyor. “Bu sayfa boş kalsın.”', 'foto_geri'],
      [N, 'Toprak başıyla bahçeyi gösteriyor. “Orada” diyor. “Yarım saattir aynı üç kartı okuyor.” Sesinde kırgınlık yok; yorgunluk var.', 'deniz_sordu'],
      [N, 'Gazinonun bahçesinde, zakkumların dibinde Deniz. Elinde üç küçük kart; birini bir ağaca okuyor.'],
      [N, 'Seni görünce susuyor. Kartları cebine koymaya çalışıyor, biri yere düşüyor. Kartta tek kelime var: “Söyle.” Kartı almıyor; sen de almıyorsun.'],
      ['deniz', 'İki gündür yazmadım. Her akşam dokuzda bir peçete aldım, katlayamadım. Elimde kuğu oldu hepsi.'],
      ['deniz', 'Perdedeki dördüncü maddeyi başparmağımla ben kapattım. Herkes okurken bir tek onu okumasınlar istedim.'],
      [N, 'Bir an susuyor. Gözü cebindeki kartta, kartın üstündeki tek kelimede.'],
      ['deniz', 'Sözleşme bitti mi sence? Herkes öğrendi. Teyzen biliyor, Ceren biliyor. Bir sebebi kalmadı.'],
      [N, 'Bir de organizatör meselesi var: Deniz perdeden sonra Ezgi’ye sormuş. “Organizasyondan değilmişsin” diyor, gülmeye çalışarak. “Onu da bilmiyordum.”', 'k1_yalan_evet']],
      ipucu: 'Sözleşmenin bütün sebepleri ortadan kalktı. Geriye bir tek siz kaldınız.',
      choices: [
        { t: '“Sözleşme bitti, Deniz. Ama ben bitmedim.”', to: 'd2b', set: 'k3_soz_devam', adim: 'm3_dugun.deniz', guven: { deniz: +1, durust: +1 },
          buyuk: 'Deniz’e “Sözleşme bitti ama ben bitmedim” dedin.' },
        { t: '“Sözleşmenin cezai şartı vardı, unuttun mu? Bir dans.”', to: 'd2b', set: 'k3_soz_saka', adim: 'm3_dugun.deniz', guven: { deniz: +1 },
          buyuk: 'Deniz’den cezai şart olarak bir dans istedin.' },
        { t: '“Bitti. Düğün bitsin, pazartesi ayrılırız. Madde 3.”', to: 'd2b', set: 'k3_soz_bitir', guven: { deniz: -1 },
          buyuk: 'Deniz’e sözleşmenin bittiğini söyledin: pazartesi ayrılık.' }] },

    d2b: { set: 'bahce', on: ['deniz', 'saadet'], soru: 'Yamuk kuğuyu nereye koyacaksın?', lines: [
      [N, 'Deniz bir an hiçbir şey söylemiyor, sonra yerdeki kartı alıp senin cebine koyuyor. “Madde 4’ü bu gece duyacaksın” diyor. “Benim ağzımdan.”', 'k3_soz_devam'],
      [N, 'Deniz gülüyor; bir ayın gülüşü bir anda. “Cezai şart mı? Tamam. Bir dans. Ama ben dans bilmem, ayağına basarım.”', 'k3_soz_saka'],
      [N, 'Deniz başını sallayıp “Tamam” diyor ve kartı yerden almıyor. Rüzgâr kartı zakkumların arasına sürüklüyor. “Pazartesi” diyor. “Olgun ve medeni.”', 'k3_soz_bitir'],
      [N, 'Saadet Hanım bahçeden geçiyor, kolunda kocaman bir örgü çanta. Masalara kuğu dağıtıyor; sabahtan beri yüz on bir tane katlamış.'],
      ['saadet', 'Yüz on iki olacaktı. Biri yamuk oldu. Ben yamuğu atmam, birine veririm.'],
      [N, 'Yamuk kuğuyu sana uzatıp oğluna bakıyor. Deniz annesinin bakışından kaçıyor; bu ikisi birbirini iyi tanıyor.']],
      ipucu: 'Fazla olan kuğu kimin cebinde kalırsa bu gece onun.',
      choices: [
        { t: 'Kuğuyu Deniz’in tabağına bıraktır.', to: 'd3', set: 'kugu_deniz', guven: { deniz: +1 } },
        { t: 'Kuğuyu Toprak’ın makine çantasına sıkıştır.', to: 'd3', set: 'kugu_toprak', guven: { toprak: +1 } },
        { t: 'Kuğuyu teyzenin rugan çantasına gizlice koy.', to: 'd3', set: 'kugu_teyze', guven: { nermin: +1 } }] },

    d3: { set: 'gazino', on: ['ceren'], soru: 'Ceren dördüncü maddeyi okusun mu?', lines: [
      [N, 'Akşam iniyor ve salon doluyor. Avizenin ampulleri yanıyor; orkestra sahnede saz akort ediyor. Garsonlar masaların arasında tepsilerle dolaşıyor, her masada Saadet Hanım’ın bir kuğusu.'],
      [N, 'Masa 7 yine denize en yakın masa. Mimar, dişçi, dayı oğlu, bir de artık yürümeye başlamış bebek. Mimar seni görünce elini kaldırıyor; dişçi gülüşünü bir kere daha puanlıyor.'],
      [N, 'Sen Masa 1’desin, Deniz’in boş sandalyesinin yanında. Masa 7 sana uzaktan el sallıyor; bebek bile.', 'g3_plan_birak'],
      [N, 'Kartın yine Masa 7’de. Mimar “Yapı sağlam” diyor; dişçi kartvizitini ikinci kez uzatıyor.', 'g3_plan_masa7'],
      [N, 'Masa 1’de Ceren’in kartı Deniz’inkinin yanında. Teyzen panonun önünden geçerken duruyor, kaşlarını kaldırıyor, bir şey demiyor.', 'g3_plan_takas'],
      [N, 'Ceren masanın yanına geliyor. Bileziğini çevirip duruyor. “Durduramadım” diyor. “Gerçekten denedim.”', '!k2_ceren_inkar'],
      [N, 'Ceren masanın yanında duruyor. “Şaka güzeldi” diyor, yüzüne bakmadan. “Bütün aile güldü.”', 'k2_ceren_inkar'],
      ['ceren', 'Telefonumda perdenin fotoğrafı var. Başparmak dördüncü maddeyi kapatmış ama kenarından iki kelime okunuyor.'],
      ['ceren', 'İstersen okurum. Bir tek sana. Deniz bana iki yılda bir madde bile yazmadı; sana dört tane yazmış.']],
      ipucu: 'Ceren iki kelime biliyor. Gerisini bilen tek kişi bahçede kart ezberliyor.',
      choices: [
        { t: '“Oku.”', to: 'd3b', set: 'madde4_ceren' },
        { t: '“Hayır. Onun ağzından duymak istiyorum.”', to: 'd3b', set: 'madde4_bekle', guven: { deniz: +1 } },
        { t: 'Telefonu nazikçe kapat: “Gel, Masa 7’ye otur. İkimiz de bu düğünde fazlayız.”', to: 'd3b', set: 'ceren_masa', guven: { durust: +1 } }] },

    d3b: { set: 'gazino', on: ['ceren', 'hilmi'], lines: [
      [N, 'Ceren ekranı açıp sadece senin duyacağın kadar okuyor: “Madde 4: Eğer biri...” Duruyor. “Gerisini o söylesin. Bu kadarı benim borcum.”', 'madde4_ceren'],
      [N, 'Ceren telefonu yavaşça kapatıyor. “Doğru” diyor. “Ben de onun ağzından duymak isterdim. Ama bana hiç böyle bir şey yazmadı.”', 'madde4_bekle'],
      [N, 'Ceren bir an şaşırıyor ama telefonu çantasına koyup Masa 7’ye oturuyor. Mimar ona bir limonata dolduruyor; dişçi gülüşünü puanlıyor.', 'ceren_masa'],
      [N, 'Nikâh memuru erken gelmiş: gri ceketli, beyaz bıyıklı, gözlüğünün sapı bantlı bir adam. Masasını hazırlarken gözü bir kere değil, üç kere Nermin Teyze’ye kayıyor. Defterini açıp kapatıyor.'],
      [N, 'Teyzen bunu görmüyor; ya da görmüyormuş gibi yapıyor.'],
      [N, 'Salonun öbür ucundan Toprak sana el sallıyor; bir eliyle değil, iki makinesiyle birden.']],
      next: 'g3hilmi' },

    // Ek sahne (yan karakter): nikâh memurunun gözlüğü ve kalemi. Karşılığı d4'te, nikâh masasında.
    g3hilmi: { set: 'gazino', on: ['hilmi'], soru: 'Memur beye nasıl yardım edeceksin?', lines: [
      [N, 'Koridorda nikâh memuru seni durduruyor. Gözlüğünün bir sapı elinde kalmış; bant yine açılmış.'],
      ['hilmi', 'Kusura bakmayın. Otuz yıldır bu gözlükle nikâh kıyarım, ilk kez ihanet ediyor. Bir de kalemim yazmıyor.'],
      [N, 'Salonun kapısında Nermin Teyze bir an duruyor. Memuru görünce topuzunu düzeltip geri dönüyor.']],
      ipucu: 'Bu adam teyzeni görünce sustu, teyzen de onu görünce döndü. Yardım edersen bu akşam ona yakın olursun.',
      choices: [
        { t: 'Toprak’ın çantasından bant al, sapı sar.', to: 'd3c', set: 'g3_hilmi_bant' },
        { t: 'Kendi kalemini uzat: “Bu yazar.”', to: 'd3c', set: 'g3_hilmi_kalem' },
        { t: '“Teyzeme sorun. Onun çantasında her şey var.”', to: 'd3c', set: 'g3_hilmi_teyze' }] },

    d3c: { set: 'gazino', on: ['toprak'], soru: 'Toprak’ın ışık denemesine ne diyeceksin?', lines: [
      [N, 'Toprak nikâh masasının önünde, fötrü geride, ışık ölçeri avizeye kalkık. Avizenin bir yanı turuncu, bir yanı mavi yanıyor.'],
      ['toprak', 'Nikâha on beş dakika var ve bu avize benden nefret ediyor. Işığı denemem lazım. Masanın arkasında birinin durması lazım. Bir yüz.'],
      [N, 'Sana bakıyor, sonra hemen ışık ölçerine. Bir yüz lazım diyor ama kimin yüzü olduğunu biliyor.'],
      ['toprak', 'Üç yüz düğün çektim. Hiçbirinde ben yokum. Bir kere bile. Ama bu senin sorunun değil. Masanın arkasına geçer misin?']],
      ipucu: 'Toprak ışığı deniyor. Belki de başka bir şeyi.',
      choices: [
        { t: 'Masanın arkasına geç, ışığa poz ver.', to: 'd3d', set: 'isik_poz', guven: { toprak: +1 } },
        { t: 'Makineyi elinden al: “Bu sefer sen gir kadraja.”', to: 'd3d', set: 'toprak_kadraj', guven: { toprak: +1 } },
        { t: '“Deniz’i çağırayım. Işık iki kişiyle daha iyi ölçülür.”', to: 'd3d', set: 'isik_deniz', guven: { deniz: +1, toprak: -1 } }] },

    d3d: { set: 'bahce', on: ['bora'], soru: 'Bora’ya ne diyeceksin?', lines: [
      [N, 'Masanın arkasına geçiyorsun, Toprak üç kare çekiyor. Ekrana uzun uzun bakıyor. “Işık iyi” diyor. “Işık çok iyi.” Ekranı sana göstermiyor.', 'isik_poz'],
      [N, 'Makineyi elinden alıyorsun. Toprak bir saniyede iki adım geri kaçıyor, kadrajda yalnızca fötrünün kenarı kalıyor. “Bugün de olmadı” diyor, gülerek.', 'toprak_kadraj'],
      [N, 'Deniz’i çağırıyorsun, kravatını düzelterek koşuyor. Toprak ikinizi masanın arkasına diziyor. “Mükemmel” diyor; sesinde mükemmel bir şey yok.', 'isik_deniz'],
      [N, 'Nikâhtan önce bahçeye nefes almaya çıkıyorsun. Damat Bora bir fıskiyenin kenarında oturmuş, elinde antetli beyaz bir zarf.'],
      ['bora', 'Bunu kimseye gösterme dedim kendime. Sonra sana gösteriyorum. Neden sana gösteriyorum, bilmiyorum.'],
      [N, 'Zarfın içini göstermiyor; yalnızca antetini. Bir şirketin adı ve altında “İnsan Kaynakları.”'],
      ['bora', 'Ezgi’ye bir şey söylemem lazım. Bugün değil. Bugün söylersem her şey mahvolur. Ama söylemezsem de evet dediğim şey yalan olur mu?']],
      ipucu: 'Bora’nın zarfında ne yazdığını bilmiyorsun. Bildiğin tek şey, Ezgi’nin bilmediği.',
      choices: [
        { t: '“Bugün yalnızca evet de. Gerisini pazartesi konuşursunuz.”', to: 'd3e', set: 'bora_pazartesi' },
        { t: '“Ne söyleyeceksen Ezgi’ye söyle. Bana değil, ona.”', to: 'd3e', set: 'bora_ezgiye', guven: { durust: +1 } }] },

    d3e: { set: 'gazino', on: ['bora', 'ezgi', 'nermin'], lines: [
      [N, 'Bora derin bir nefes alıp kravatını sıkıyor. “Pazartesi” diyor. “Pazartesi iyi gün. Herkesin her şeyi pazartesiye kalıyor zaten.”', 'bora_pazartesi'],
      [N, 'Bora kulisin kapısını tıklatıyor. İçeriden Ezgi: “Bora, gelinliği görürsen uğursuzluk!” Bora geri çekiliyor. “Adada” diyor sana. “Kendim.”', 'bora_ezgiye'],
      [N, 'Orkestra susuyor, ışıklar kısılıyor ve kapı açılıyor. Ezgi, Bora’nın koluna girmiş, salona giriyor ve salon ayağa kalkıyor.']],
      next: 'd4' },

    d4: { set: 'gazino', on: ['ezgi', 'nermin', 'deniz'], soru: 'Şahit sandalyesine oturacak mısın?', sure: 10, lines: [
      [N, 'Ezgi’nin şahidi sen olacaktın. Üç hafta önce, kına daha olmadan, Ezgi seni seçmişti.'],
      [N, 'Şimdi teyzen şahit sandalyesinin yanında duruyor ve Ceren’e işaret ediyor. Salonda yüz kişi, hepsi aynı yere bakıyor: sana.'],
      [N, 'Damadın şahidi olarak Deniz karşı sandalyede oturuyor. Sana bakmıyor; ellerine bakıyor.'],
      [N, 'Nikâh memuru gözlüğünün bantlı sapını düzeltip öksürüyor. “Gelinin şahidi?” diye soruyor, sesini yükseltmeden.'],
      [N, 'Sapındaki bandı sen sardın; biraz yamuk. Memur bey sana bakıp hafifçe başını eğiyor.', 'g3_hilmi_bant'],
      [N, 'Defterin yanında senin kalemin duruyor. Ezgi imzasını onunla atacak.', 'g3_hilmi_kalem'],
      [N, 'Defterin yanında teyzenin kalemi duruyor. Teyzen kalemi memur beye uzatırken ikisi de başka yere bakıyordu.', 'g3_hilmi_teyze'],
      ['ezgi', 'Gel. Sen benim şahidimsin. Annem ne derse desin.']],
      ipucu: 'Bir sandalye bir imzadır. Bu imza da bir defterde kalacak.',
      choices: [
        { t: 'Masaya yürü ve gelinin şahidi ol', to: 'd4a', set: 'sahit', adim: 'm3_dugun.sahit', guven: { deniz: +1, nermin: -1 } },
        { t: '“Ceren gelsin. Bu onun yeri.”', to: 'd4a', set: 'ceren_sahit', adim: 'm3_dugun.sahit', guven: { nermin: +1 } },
        { t: 'Olduğun yerde donup kal.', to: 'd4a', set: 'sahit_donup', varsayilan: true }] },

    d4a: { set: 'gazino', on: ['deniz', 'nermin'], lines: [
      [N, 'Masaya yürüyüp kalemi alıyorsun ve Deniz’in karşısına oturuyorsun. Masa dar, dizleriniz neredeyse değiyor. Deniz bir an gözlerini kapatıp açıyor.', 'sahit'],
      [N, 'Ceren kulisten çıkıyor, seni görünce duruyor ve boş sandalyeye bakıyor: “Benim yerim mi?” Başınla evet diyorsun ve oturuyor.', 'ceren_sahit'],
      [N, 'Bir an kıpırdayamıyorsun. Ezgi sabırsızlanıp Ceren’in kolundan tutuyor ve sandalyeye oturtuyor; sana kızgın değil, şaşkın bakıyor.', 'sahit_donup']],
      next: 'd4b' },

    d4b: { set: 'gazino', on: ['deniz', 'nermin', 'hilmi'], tepki: [{ satir: 4, secenekler: [{ t: 'Necdet!', y: 1, cevap: 'Necdet mi? Adını koyduk diye geri getirmiyor ki!' }, { t: '(teras kapısına koş)', y: 0 }] }], lines: [
      [N, 'Nikâh memuru gözlüğünü düzeltip soruyu soruyor. Ezgi “Evet” diyor, salon alkışlıyor. Bora “Evet” diyor, sesi çatallanıyor.'],
      [N, 'Sıra yüzüklerde. Deniz kadife kutuyu cebinden çıkarıp masaya koyuyor; bu sefer elleri titremiyor.'],
      [N, 'Teras kapısı açık. Bir rüzgâr, bir kanat sesi. Gri sırtlı, sarı gözlü bir martı salonun içinden alçaktan geçiyor.'],
      [N, 'Kutu masadan kalkıyor. Martı teras kapısından çıkıp sahil yoluna doğru uçuyor.'],
      ['deniz', 'Hayır. Hayır, hayır, hayır. Yine mi?']],
      next: 'd5' },

    d5: { set: 'gazino', on: ['deniz', 'nermin', 'toprak', 'ezgi'], soru: 'Kimin yanına gideceksin?', lines: [
      [N, 'Nikâh memuru bir an susuyor, sonra defteri kapatıyor. “Kanunen evet” diyor. “Yüzük kanunda yok.” Salon kahkahaya boğuluyor.'],
      [N, 'Ezgi gülüyor, Bora gülüyor; Nermin Teyze gülmüyor ama yüzü yumuşuyor. Kızı evlendi; yüzüklü ya da yüzüksüz. Saadet Hanım masasında bir kuğunun kanadını düzeltiyor.'],
      [N, 'Deniz terasa koşmuş, korkuluğa yaslanmış, martının gittiği yöne bakıyor. Toprak teras kapısında, makinesi göğe dönük.'],
      [N, 'Ezgi gelinliğinin eteğini toplamış, sana el sallıyor: “Gel, fotoğraf çektireceğiz. Yüzüksüz gelin fotoğrafı.”']],
      ipucu: 'Martı gitti. Bu salonda üç kişi şu an senin gelmeni bekliyor.',
      choices: [
        { t: 'Terasa, Deniz’in yanına git', to: 'd5b', set: 'teras_deniz', guven: { deniz: +1 } },
        { t: 'Toprak’ın yanına git, martıyı birlikte izleyin', to: 'd5b', set: 'teras_toprak', guven: { toprak: +1 } },
        { t: 'Ezgi’nin yanına git. Bugün onun günü.', to: 'd5b', set: 'teras_ezgi', guven: { nermin: +1 } }] },

    d5b: { set: 'gazino', on: ['deniz', 'toprak?teras_toprak', 'ezgi?teras_ezgi'], lines: [
      [N, 'Korkuluğa Deniz’in yanına yaslanıyorsun. Deniz sana dönmeden konuşuyor.', 'teras_deniz'],
      ['deniz', 'Madde 4’ü yüzükler bulununca okuyacağım. Söz. Bu sefer kaybetmeyeceğim; sözü kaybetmem, yalnızca yüzükleri kaybederim.', 'teras_deniz'],
      [N, 'Toprak makinesini sana uzatıyor. Vizörde, sahil yolunun ışıklarının üstünde küçük, beyaz bir nokta: martı.', 'teras_toprak'],
      ['toprak', 'Gazinonun çatısına doğru gitti. Eski tuğla bacaya. Kimse bana inanmayacak ama kuş evine gidiyor.', 'teras_toprak'],
      [N, 'Ezgi’nin yanında fotoğrafçının önüne geçiyorsun. Ezgi parmaklarını havaya kaldırıyor: yüzüksüz. “Böyle daha komik” diyor. “Torunlarıma anlatırım.”', 'teras_ezgi'],
      [N, 'Orkestra ilk dansı çalmaya başlıyor. Ezgi ile Bora pistin ortasında, yüzüksüz parmaklar birbirine geçmiş.']],
      next: 'd5c' },

    d5c: { set: 'gazino', on: ['deniz', 'nermin', 'hilmi'], lines: [
      [N, 'Şarkının ortasında Deniz yanına geliyor. Kravatı gevşek, gözü pistte.', '!k3_soz_bitir'],
      ['deniz', 'Cezai şart. Bir dans. Ayağına basarsam şikâyet etme.', 'k3_soz_saka'],
      ['deniz', 'Dans bilmem. Ama bugün her şeyi kaybettim, bunu da kaybetmek istemiyorum.', 'k3_soz_devam'],
      [N, 'Pistte iki tur dönüyorsunuz. Deniz bir kere ayağına basıyor, özür dileyip bir daha basıyor. Gülüyorsunuz.', '!k3_soz_bitir'],
      [N, 'Deniz pistin kenarında Bora’yla dans ediyor; sana bakmamaya çalışıyor, beceremiyor.', 'k3_soz_bitir'],
      [N, 'Masa 7’den dişçi pisti puanlıyor, parmaklarıyla: sekiz buçuk. Mimar “Statik olarak dokuz” diye itiraz ediyor.', 'g3_plan_masa7'],
      [N, 'Masa 1’e döndüğünde Deniz’in tabağında bir peçete duruyor; bu sefer kuğu değil, kayık.', 'g3_plan_birak'],
      [N, 'Masa 1’de Ceren, Deniz’in boş sandalyesinin yanında tek başına oturuyor. Kartı hâlâ önünde.', 'g3_plan_takas'],
      [N, 'Pistin kenarında Nermin Teyze ellerini çırpıyor ama gözü bir an dans edenlerde değil, nikâh masasında.']],
      next: 'd5d' },

    d5d: { set: 'gazino', on: ['nermin', 'hilmi'], tepki: [{ satir: 0, secenekler: [{ t: 'Bakıyor, teyze.', y: 1, cevap: 'Baksın. Bakmak bedava.' }, { t: '(gülümse)', y: 0 }] }], lines: [
      ['nermin', 'Bu memur bey bana neden öyle bakıyor? Yüzümde bir şey mi var? Rujum mu taştı?'],
      [N, 'Teyzen elini topuzuna götürüyor. Topuzundan siyah sedefli bir toka düşüyor ve nikâh masasının altına kayıyor.'],
      [N, 'Teyzen fark etmiyor. Nikâh memuru fark ediyor. Eğilip tokayı alıyor, avucunda bir süre tutuyor ve kendi cebine koyuyor.'],
      [N, 'Tam o sırada mikrofon cızırdıyor.']],
      next: 'd6' },

    d6: { set: 'gazino', son: true, on: ['nermin', 'deniz', 'ezgi', 'saadet'], tepki: [{ satir: 0, secenekler: [{ t: 'Ne müjdesi?', y: 0, cevap: 'Sabret yavrum. Müjde sabredene verilir.' }, { t: '(Deniz’e bak)', y: 0 }] }], lines: [
      ['nermin', 'Sevgili misafirler! Yüzüklerimizi bir martı aldı. Ama ben pes etmem. İki müjdem var.'],
      ['nermin', 'Bir: yüzükler bulununca bu salonda bir yüzük töreni yapacağız. Aynı salon, aynı masalar, aynı martı yoksa.'],
      ['nermin', 'İki: pazartesi sabahı hepinize Büyükada’ya balayı bileti aldım. Gelin, damat, sağdıç, şahit, fotoğrafçı. Bir de ben.'],
      [N, 'Teyzen bunu söylerken sana bakıyor. Gözünde kırgınlık var ama altında bir plan da var.', 'k3_teyze_ozur'],
      [N, 'Teyzen bunu söylerken sana bakmıyor. Martı lafını hâlâ unutmadı.', 'k3_teyze_koz'],
      [N, 'Teyzen bunu söylerken sana bakıyor; sonra konuşacağınız şeyin bir parçası bu bilet.', 'k3_teyze_ertele'],
      [N, 'Telefonun titriyor. Aile grubuna bilinmeyen bir numaradan bir fotoğraf düşmüş: nikâh masası, havada bir martı kanadı. Profil fotoğrafı da bir martı.'],
      [N, 'Fotoğraf salonun içinden çekilmiş. Ama salondaki herkesin elinde ya bir bardak ya bir mendil vardı; kimsenin elinde telefon görmedin.'],
      [N, 'Teyzen telefonuna bakıyor, sonra salona. Kaşları çatılıyor. Kırk yıldır bu ailenin bütün fotoğraflarını o bilirdi.']],
      gelecek: 'Gelecek bölüm: Ada Vapuru. Sabah altı kırkta teyzen kapında, valizin hazır. Aile grubunda adı olmayan bir numara var: Martı Hesabı.' }
  }
};
