import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 5: "Yanık Evler"
// Yapı: barınak (şafak, dalgıçlar, müdür Sermet'i "kaçak" ilan eder) -> vapur (Ilgaz'la Sarıyer'e) -> Sarıyer, Yalıboyu 14
//   (Melahat Teyze'nin yanmış evi; kızı Gazeteci Selin, duvarındaki "Yedi Taş" panosu) -> tapu müdürlüğü (Şükran, yedi satış vaadi,
//   noter mührü, kayık ş) -> yokuş, gece (Selin'in fotoğrafı).
// Bitiş (`son: true`, Zeynep'in arabasında): Selin'in yolladığı eski bir fotoğraf: Tuna Yapı'nın baş avukatı Kerem Kaya, Komiser Zeynep'in ağabeyi.
//
// MEKÂNLAR: sariyer_barinak (barınak), vapur (Boğaz vapuru), sariyer_sahil (Sarıyer sahili, Melahat'ın sokağı ve odası),
//   resmi_daire (tapu müdürlüğü; gece sahnesi tapunun önünde, Zeynep'in arabasında).
// YENİ KARAKTERLER (kadro.js): melahat (Melahat Teyze; Ilgaz'ın babaannesinin okul arkadaşı), selin (Gazeteci Selin; Melahat'ın kızı).
// Gizli ipuçları: Melahat'ın ekspertiz raporu L. Aksoy imzalı (isteğe bağlı delil); Şükran'a geçen hafta "sigortadan bir hanım"
//   aynı dosyaları sormuş ve Aksoy Ekspertiz kartı bırakmış; yedi kâğıtta ş harfi kayık (isteğe bağlı delil).
//
// Önceki bölümlerden okunan bayraklar: sermet_cemil / sermet_zeynep / sermet_yalniz, vedat_kovala, cemil_yardim, mudur_karsi,
//   mudur_uyum, leyla_ortak, leyla_zeynep, ilgaz_acik, ilgaz_is, serh, sessiz_tapu, nuri_usta, tekne_ara, operasyon.
// Bu bölümün bayrakları:
//   sermet_kacmadi / sessiz_arama      dalgıçların başında müdüre ne denildi
//   ilgaz_marti / ilgaz_tas            vapurda (martılar ya da cam taş)
//   ilgaz_sir / ilgaz_saka             "Neden polis oldun?"
//   melahat_sigorta / melahat_kuyumcu  Melahat Teyze'ye ne soruldu
//   selin_guven / selin_sert           Selin'le ilk karşılaşma
//   mudur_foto / selin_bekle           Selin'in panosu
//   tekneci_dinle / tekneci_rozet      Sarıyer iskelesinde Rıza Reis ("Hanımefendi" / Rumelikavağı'ndaki yanık ev)
//   kagit_yanyana / noter_sor          tapudaki yedi kâğıt
//   zeynep_sor / cemil_sor / zeynep_sakla   fotoğraf kime soruldu
// Deliller: noter_muhur (otomatik), eksper_imza, egri_s.

export const cast = { mudur: kadro.mudur, selin: kadro.selin, melahat: kadro.melahat, sukran: kadro.sukran, leyla: kadro.leyla };

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk (Yalıboyu’nda teneke çit, sardunya); görev e5_yanik, yan e5_yan.
//   f2b’de 4. bölümün g4_tas_* sonuçları okunur.
//   f2c -> g5ara (ara, vapur plakası): yanaşırken Ilgaz’ın eczane poşeti saçılıyor -> g5_ilac_tam / g5_ilac_eksik (f3’te Melahat Teyze) -> f3
//   f4d -> g5cemil (sohbet): Cemil Amir yedek bastonla yazıyor, Şükran Hanım’a eli boş gitme -> g5_seker / g5_seker_yok (f5’te) -> f5
//   f5b -> g5sira (sıra, ipuçlarından zaman çizelgesi): tapu merdiveninde yedi dosyanın tarihlerinden zincir -> g5_zincir_dogru / g5_zincir_karisik (f6’da Zeynep) -> f6
//   f6 süreli karar (10 sn, varsayılan zeynep_sakla). Telefondaki Ilgaz, Şükran Hanım ve Cemil satırları anlatıcıya alındı.
export const bolum5 = { set: 'sariyer_barinak', start: 'g5soguk',
  onceki: [
    ['Mendireğin ucunda Sermet’in arabası: motor çalışıyor, kapı açık, koltukta bir lilyum ve bir cam taş. Sermet yok.'],
    ['Sermet’e payının cam olduğunu gösterdin.', 'g4_sermet_cam'],
    ['Deniz Yıldızı’nın kamarasına girdin: seyir defterinde yedi adres.', 'tekne_ara'],
    ['Mendirekte Vedat’ın peşinden koştun.', 'vedat_kovala'],
    ['Mendirekte Cemil Amir’in yanına diz çöktün.', 'cemil_yardim'],
    ['Liman Kafe’de Ilgaz’la çay, bir kâğıt kayık.']],
  gorevler: [
    { id: 'e5_yanik', ad: 'Yanık evler', alt: 'Yedi adresten altısı yanmış. Bir yaşlı kadın, bir tapu memuru ve yedi kâğıt. Zinciri halka halka çöz.',
      adimlar: [{ id: 'ilac', ad: 'Melahat Teyze’nin ilaçlarını topla' }, { id: 'melahat', ad: 'Melahat Teyze’ye bir şey sor' }, { id: 'tekneci', ad: 'İskeledeki balıkçıyla konuş' },
        { id: 'kagit', ad: 'Tapuda yedi kâğıda bak' }, { id: 'zincir', ad: 'Zinciri sırala' }], gerek: 3,
      odul: { set: 'e5_yanik', guven: { zeynep: +1 }, not: 'Zeynep defterine beş kutu çizdi, okları sana çizdirdi. Altına yeşil kalemle: “Çaylak değil.”' } },
    { id: 'e5_yan', ad: 'Vapur ve baston', yan: true, alt: 'Bir eczacı, bir amir, bir kutu kesme şeker. Herkes bir şey taşıyor.',
      adimlar: [{ id: 'ilgaz', ad: 'Vapurda Ilgaz’a cevap ver' }, { id: 'cemil', ad: 'Cemil Amir’e cevap ver' }], gerek: 2,
      odul: { not: 'Cemil Amir yedek bastonun kılıfına bir not iliştirdi: “Saniye ördü. Çaylak taşıdı.”' } }],
  nodes: {

  g5soguk: { set: 'sariyer_sahil', soguk: true, lines: [
    [N, 'Bir sokak, on dört numara. Ev yok. Teneke bir çit, yabani ot, kararmış bir ocak taşı.'],
    [N, 'Çitin dibinde biri kırmızı sardunyalı bir saksıyı sulamış.'],
    [N, 'Yetmiş sekiz yaşında bir kadının duvarında tek çerçeve: önünde sardunyalar olan beyaz bir ev.'],
    [N, 'Bundan önce bir mendirek, bir müdür ve bir vapur var. Şafak. Balıkçı barınağı.']],
    next: 'f1' },

  f1: { set: 'sariyer_barinak', bolum: 'Bölüm 5 · Yanık Evler', mood: 'safak', on: ['zeynep', 'cemil', 'mudur'], lines: [
    [N, 'Emlakçı Sermet dün gece kayboldu, arabası barınakta boş bulundu. Dalgıçlar üçüncü kez suya iniyor, üçünde de eli boş çıkıyor. Deniz Sermet’i geri vermeye niyetli değil.'],
    [N, 'Saat altı kırk. Gökyüzü sütlü pembe. Mendirekte deniz polisinin botu rölantide, mazot kokusu sabahın tuzuna karışıyor.'],
    [N, 'Sermet’in arabası şimdi sarı şeridin içinde. Bütün gece o kapı uyarısının bip sesini sen dinledin, ama olay yeri memuru sana kızgın bakıyor. Neyse.'],
    [N, 'Bir dalgıç botun kenarına tutunup nefesleniyor. Bottaki adam ona başparmağını aşağı çeviriyor: hiçbir şey.'],
    [N, 'Lilyum delil poşetinde, bir sedyenin üstünde. Gece boyu poşetin içinde solmuş; yapraklarının kenarı kahverengiye dönmüş.'],
    [N, 'Hiç uyumadın; gece ikiden beri bu betonun üstündesin. Ayakkabıların ıslak ve sayısız kez açıp kapadığın avucun hâlâ o cam taşın soğukluğunu taşıyor.'],
    [N, 'Cemil Amir kulübenin önündeki tahta sandalyede, bacağını bir kasanın üstüne uzatmış. Gece yanındaydı ve bir kere bile gitmedi.', 'sermet_cemil'],
    [N, 'Zeynep gece ikiden beri telsizin başında. Barınağın ağzındaki ekip arabasının kaputunda soğumuş üç karton bardak kahve dizili; içilmemiş üç umut.', 'sermet_zeynep'],
    [N, 'Gece yalnızdın. Sabah beşte Zeynep’i aradığında sesinde kızgınlık değil, korku duydun. Yine de geldi; ama seninle konuşmuyor.', 'sermet_yalniz'],
    [N, 'Cemil Amir bir bastona dayanıyor: Nuri Amca’nın yedek bastonu, sapında Saniye’nin ördüğü yünden bir kılıf. Sabah Hüsnü getirmiş.', 'cemil_yardim'],
    ['cemil', 'Bana yakışıyor, değil mi? Nuri’ye söyleme, geri ister.', 'cemil_yardim'],
    [N, 'Siyah araba geliyor, Müdür Hikmet iniyor: ütülü takım, yeni kravat, cebinde mendil. Islak yere basmamak için iki kere adım değiştiriyor. Olay yerinde dans eden ilk müdür.'],
    ['mudur', 'Masa başı dedim. Masa başı mendirekte mi oluyor şimdi?', 'mudur_karsi'],
    ['mudur', 'Dün kameraların önünde güzel durdun. Bugün de güzel dur. Bir şey söyleme.', 'mudur_uyum'],
    ['mudur', 'Durum şu. Sermet Karan dün akşam altıda adli kontrolle serbest bırakıldı. Gece ikide arabasını burada bırakıp kayıplara karıştı.'],
    ['mudur', 'Adli kontrolü ihlal etti. Kaçtı. Yurt dışı çıkış yasağı var, sınır kapılarına bildirildi. Basına da bu şekilde bildirilecek.'],
    ['zeynep', 'Müdürüm, kaçan adam motoru çalışır bırakmaz. Kapısını açık bırakmaz. Koltuğuna çiçek bırakmaz.'],
    ['mudur', 'Komiserim, ben otuz yıllık polisim. Kaçan adam her şeyi yapar. Bir de lilyum bırakmış diye bir cinayet dosyası açmam.'],
    [N, 'Müdür sedyedeki çiçeğe bakıp mendilini burnuna götürüyor; lilyumun ağır kokusu ona dokunmuş gibi.'],
    [N, 'Gece Vedat’ın beresinden çıkan kafe fişi cebinde: 17.50. Zeynep’e göstermeye çalıştın, telsiz cızırdadı, laf yarıda kaldı.', 'vedat_kovala'],
    [N, 'Cebinde iki kâğıt daha: Vedat’ın defterinden fotoğrafını çektiğin yedi satır. Zeynep defterin aslını poşetleyip imzaladı. Yasal mı, ikiniz de sormadınız.', 'tekne_ara'],
    [N, 'Bir dalgıç sudan çıkıp maskesini alnına itiyor; elinde bir şey yok ve başını iki yana sallıyor.'],
    ['mudur', 'Tamam. Arama bitti. Herkes işine. Dosya kaçak şüpheli olarak devam ediyor.'],
    [N, 'Avucunu açıyorsun. Cam taş sabah güneşinde yeşil bir damla gibi parlıyor. Müdür onu görmüyor; Zeynep görüyor.']],
    ipucu: 'Bir kaçağı aramak kolaydır, bir kayıp için kimse kaynak ayırmaz. Ne söylersen müdürün dosyası da öyle yazılacak.',
    choices: [
      { t: 'Taşı müdüre uzat: “Sermet kaçmadı müdürüm. Ona bunu bırakan biri var.”', to: 'f1b', set: 'sermet_kacmadi', guven: { zeynep: +1 } },
      { t: 'Taşı cebine koy, müdürün gitmesini bekle, sonra Zeynep’e ver', to: 'f1b', set: 'sessiz_arama', guven: { cemil: +1 } }] },

  f1b: { set: 'sariyer_barinak', mood: 'safak', on: ['zeynep', 'cemil', 'mudur?sermet_kacmadi'], lines: [
    [N, 'Müdür taşa uzun uzun bakıyor, sonra mendilini cebine koyup sana bakıyor.', 'sermet_kacmadi'],
    ['mudur', 'Cam bir taş. Arabada bir cam taş bulmuşsun. Bu mahallede her şey cam zaten, çaylak. Vitrinler, taşlar, hikâyeler.', 'sermet_kacmadi'],
    ['mudur', 'Delil poşetine koy, yaz, imzala. Sonra da masana dön. Bir daha bu barınakta seni görmeyeyim.', 'sermet_kacmadi'],
    [N, 'Müdür arabasına dönerken telefonunu çıkarıyor. Kiminle konuştuğunu duymuyorsun; rüzgârla yalnızca tek bir kelime geliyor: “Halledildi.”', 'sermet_kacmadi'],
    [N, 'Müdürün arabası gidince balıkçılar işine dönüyor, biri ağ silkeliyor, biri kayığından su boşaltıyor. Hayat kaybolan bir adam için durmuyor.', 'sessiz_arama'],
    [N, 'Müdür gidiyor. Taşı Zeynep’in avucuna bırakıyorsun. Bir şey demiyor, güneşe tutup eğik kenarını parmağıyla yokluyor.', 'sessiz_arama'],
    ['zeynep', 'Müdür görmedi. İyi. Görse “cam” derdi, sonra unuturdu. Ben unutmayacağım.', 'sessiz_arama'],
    [N, 'Zeynep taşı bir zarfa koyup üstüne yeşil kalemle bir saat yazıyor. Sonra defterini açıp Vedat’ın yedi adresinin fotoğrafına bakıyor.'],
    ['zeynep', 'Altı ev. Altısı da son iki yılda el değiştirmiş, altısının da sahibi yaşlı. Gece listeyi itfaiyenin kayıtlarıyla karşılaştırdım.'],
    ['zeynep', 'Altısında da yangın çıkmış. Biri tamamen yanmış, ikisi yarı, üçünde kapı. Çınaraltı’ndaki gibi.'],
    ['cemil', 'Her ev bir yangınla başlıyor. Her yangın bir kâğıtla bitiyor.'],
    ['zeynep', 'Müdür bu dosyayı kapatmak istiyor. Ben açık tutacağım. Ama resmî bir ekip gönderemem. Sana resmî bir görev de veremem.'],
    ['zeynep', 'Listenin ilk adresi Sarıyer. Yalıboyu Sokak, on dört. Melahat Doğan, yetmiş sekiz yaşında. Ev geçen kış yandı.'],
    ['zeynep', 'Git. Bak. Bir şey sorma, bir şey yazma. Bugün izinlisin. Bir yaşlı teyzeye çay içmeye gidiyorsun.'],
    [N, 'Cemil Amir bacağına bakıp homurdanıyor; bugün gelemeyeceği belli.'],
    ['cemil', 'Ben savcılığa giderim, oturarak çalışırım. Sen vapura bin. Arabayla gidersen müdürün adamları görür. Vapurda kimse kimseyi görmez.'],
    [N, 'Telefonun titriyor; Ilgaz. Gece nöbetini bitirmiş olmalı.'],
    [N, 'Ilgaz: “Uyumadın. Biliyorum, sorma nereden. Bugün izinliyim. Sarıyer’e gidiyorum, babaannemin okul arkadaşına ilaç götürüyorum. Her ayın on dördü.”'],
    [N, '“Adı Melahat. Yalıboyu’nda oturur, daha doğrusu otururdu. Evi yandı. Neden sustun?”'],
    [N, 'Bir süre bir şey söyleyemiyorsun. Mendireğin üstünde bir martı ayaklarının dibine konup seni inceliyor ve uçup gidiyor; o da kararsız.'],
    [N, '“Dokuz buçuk vapuru. Ben iskeledeyim. Simidi ben alırım, sen kendini getir.”']], next: 'f2' },

  f2: { set: 'vapur', bolum: 'Vapur · 09.30', on: ['ilgaz'], lines: [
    [N, 'Vapur iskeleden ayrılıyor, bir uzun bir kısa düdük. İçeride ahşap sıralar, çay ocağından demlik sesi, simit kokusu. Yolcuların yarısı uyukluyor, yarısı denize bakıyor.'],
    [N, 'Ilgaz arka güvertede, bir elinde simit poşeti, öbüründe eczane poşeti. Seni görünce ikisini birden uzatıyor, sonra hangisini vereceğine karar veremeyip ikisini de geri çekiyor.'],
    ['ilgaz', 'Bu Melahat Teyze’nin. Tansiyon, kalp, bir de uyku. Bu da senin. Simit. Hangisi daha acil, bilemedim.'],
    [N, 'Simidi alıyorsun; ılık, Hüsnü’nün tezgâhından yeni çıkmış, susamları parmaklarına yapışıyor.'],
    ['ilgaz', 'Hüsnü Abi senin için ayırmış. “Çaylak yine yemek yemedi” diyor. Bütün mahalle senin midenle uğraşıyor, farkında mısın?'],
    [N, 'Vapur Boğaz’ın ortasına açılıyor; sağda yalılar, solda yalılar. Suyun rengi sabah güneşinde koyu laciverte dönüyor.'],
    [N, 'Dün kafede bunun bir randevu olduğunu söylemişti; yan etkileri bilinmiyor. Bugün Ilgaz bu kelimeyi tekrar etmiyor, ama omzu omzuna yakın duruyor.', 'ilgaz_acik'],
    [N, 'Dün kafede ona kameranın kayıt süresini sormuştun. Bugün Ilgaz soru sormuyor. Sadece simidinin yarısını izin almadan koparıyor.', 'ilgaz_is'],
    ['ilgaz', 'Lavantalı ortağın aradı mı bu sabah? Mahallede herkes duydu, kafede el sıkışmışsınız. Garson kız Hüsnü’nün karısının yeğeni.', 'leyla_ortak'],
    [N, 'Telefona bakıyorsun. Gece dörtte Leyla yazmış: “Duydum. Sermet mi? Ararsan uyanığım.” Kimse ona haber vermemişti. Bunu düşünürken bir martı simidini kapıyor, düşünceni de alıp gidiyor.', 'leyla_ortak'],
    ['ilgaz', 'Komiserine gitmişsin. Lavantalı kadına “ne bulursam Zeynep’e götürürüm” demişsin. Garson kız anlattı. Çok beğendim.', 'leyla_zeynep'],
    [N, 'Martılar vapurun peşinde. Garson geçiyor: ince belli bardaklar, kırmızı tabaklar. Ilgaz iki çay alıp birini sana uzatıyor, kendi şekerini de senin bardağına atıyor.'],
    ['ilgaz', 'Şekersiz içmeyi bırak. Zeynep’in alışkanlığı o. Sen kendi alışkanlığını bul.'],
    [N, 'Çay fazla tatlı, yine de içiyorsun. Ilgaz kendi şekersiz çayını içip yüzünü buruşturuyor, saklamaya çalışıyor. Başaramıyor.'],
    [N, 'Cebinde cam taş, Ilgaz’ın kâğıt kayığı, bir defter fotoğrafı ve yedi adres var; hepsi aynı cepte birbirine sürtünüyor.']],
    ipucu: 'Martılar da cam taş da senden bir şey istiyor. Ilgaz ikisinde de yanında; birinde gülecek, öbüründe bakacak.',
    choices: [
      { t: 'Simidin kalanını ikiye böl, yarısını Ilgaz’a ver: “Martılara birlikte atalım.”', to: 'f2b', set: 'ilgaz_marti', adim: 'e5_yan.ilgaz', guven: { ilgaz: +1 } },
      { t: 'Cam taşı çıkar: “Sen ilaç kutularındaki küçük yazıları okursun. Şuna bir bak.”', to: 'f2b', set: 'ilgaz_tas', adim: 'e5_yan.ilgaz', guven: { zeynep: +1 } }] },

  f2b: { set: 'vapur', on: ['ilgaz'], lines: [
    [N, 'Cebindeki cam taş vapurun ışığında yeşil yeşil parlıyor. Nuri Amca’nın dersi aklında: önce ışık, sonra kenar, sonra nefes, lup en son.', 'g4_tas_dersi'],
    [N, 'Cebindeki cam taş vapurun ışığında yeşil yeşil parlıyor. Nuri Amca’nın dersi aklında karışık: lup mu önce, nefes mi?', 'g4_tas_karisik'],
    [N, 'Simit parçalarını havaya atıyorsunuz, martılar kapıyor. Biri direkt Ilgaz’ın elinden alıyor. Ilgaz küçük bir çığlık atıp kahkahayı basıyor.', 'ilgaz_marti'],
    ['ilgaz', 'Isırdı! Bir eczacıyı ısırdı! Kuduz aşısı kimde, bende!', 'ilgaz_marti'],
    [N, 'Parmağında küçük, kırmızı bir iz kalmış, gözlüğü kaymış. Gülerken eli koluna dayanıyor ve bir süre orada kalıyor; gülme bittikten sonra da kalıyor.', 'ilgaz_marti'],
    [N, 'Yanınızdaki teyze ikinize bakıp gülümsüyor, sonra örgüsüne eğiliyor; bu vapurda herkes her şeyi görüyor.', 'ilgaz_marti'],
    [N, 'Ilgaz taşı avucuna alıyor. Önlüğünün olmayan cebini arıyor, sonra eczane poşetinden küçük, siyah bir lup çıkarıyor.', 'ilgaz_tas'],
    ['ilgaz', 'Seri numaraları, son kullanma tarihleri. Bazen sahte ilaç gelir, ambalajın kenarından anlarsın. Bir harf kalın basılmıştır, bir çizgi eğiktir.', 'ilgaz_tas'],
    [N, 'Lupu gözüne yerleştirip taşı güneşe tutuyor, çeviriyor, bir daha çeviriyor; rüzgâr bile onu bozamıyor.', 'ilgaz_tas'],
    ['ilgaz', 'Kenarlardan biri eğik. Bilerek. Diğer kenarların hepsi kusursuz, bu biri değil. Bunu yapan biri, yanlışlıkla yanlış yapacak biri değil.', 'ilgaz_tas'],
    ['ilgaz', 'Bir de altında, kesimin dibinde, çok küçük bir çentik var. Bir harf gibi. Ka mı, yoksa ben mi görüyorum?', 'ilgaz_tas'],
    [N, 'Lupu sana veriyor. Taşın dibinde saç teli inceliğinde iki çizgi var: biri dik, biri eğri. Gerçekten bir harf olabilir; ya da bir çizik.', 'ilgaz_tas'],
    [N, 'Kirkor. Nuri Amca’nın dün söylediği isim aklının kıyısında bir an parlıyor.', 'nuri_usta'],
    [N, 'Vapur Kandilli’ye yanaşıyor. İskelede biri gazete okuyor, manşette Sermet’in fotoğrafı: Kaçak emlakçı.'],
    [N, 'Ilgaz gazeteye bakıp başını çeviriyor, sonra sana bakıyor; bu sefer gözlüğünün arkasından değil, üstünden.'],
    ['ilgaz', 'Sana bir şey soracağım. Cevap vermek zorunda değilsin. Neden polis oldun?'],
    ['ilgaz', 'Bu mahallede herkes bir şeyden kaçıyor ya da bir şeye koşuyor. Sen hangisisin?'],
    [N, 'Vapur iskeleden ayrılıyor; düdük bir kez uzun, bir kez kısa. Boğaz’ın akıntısı geminin burnunda beyaz bir bıyık çiziyor.']],
    ipucu: 'Bir sır bir sırrı çağırır. Bir şaka bir kapıyı açık tutar ama içeri kimseyi almaz.',
    choices: [
      { t: 'Korkuluğa yaslan, gerçeği söyle: bekleyen değil, gelen olmak istediğini', to: 'f2c', set: 'ilgaz_sir', guven: { ilgaz: +1 } },
      { t: 'Gülümse: “Üniforma yakışıyor diye. Yalan mı?”', to: 'f2c', set: 'ilgaz_saka' }] },

  f2c: { set: 'vapur', on: ['ilgaz'], lines: [
    [N, 'Anlatıyorsun. Çocukken komşuya hırsız girmişti, polis sabah gelmişti. Bütün gece kapıda terlikle bekleyen yaşlı bir kadın vardı. Biri gece gelseydi, diye düşünmüştün.', 'ilgaz_sir'],
    [N, 'Ilgaz hiçbir şey söylemiyor; yalnızca korkuluğun üstünde elini senin elinin yanına koyuyor. Değmiyor; arada bir parmak kalıyor.', 'ilgaz_sir'],
    ['ilgaz', 'Ben de bu yüzden gece nöbetini seviyorum. Gece biri kapıyı çalarsa, kapı açılsın diye.', 'ilgaz_sir'],
    ['ilgaz', 'Yakışıyor. Yalan değil. Ama sen bunun için olmadın, belli. Söylemek istemiyorsun, peki.', 'ilgaz_saka'],
    [N, 'Ilgaz gülüyor ama gözü bir an denize kayıyor; bir kapı aralanmış, sonra yeniden yaslanmış gibi.', 'ilgaz_saka'],
    ['ilgaz', 'Ben söyleyeyim o zaman. Ben eczacı oldum çünkü babaannem bana başka bir şey olmayı hiç teklif etmedi. Bazen iş seni seçer.', 'ilgaz_saka'],
    [N, 'Vapur Sarıyer’e yaklaşıyor. Kıyıda eski ahşap evler, aralarında çekilmiş diş gibi boşluklar. Birinin önünde kocaman beyaz tabela: Tuna Yapı. Sahil Dönüşüm Projesi. Yakında.'],
    [N, 'Ilgaz tabelaya bakıyor ve bir şey söylemiyor; eczane poşetini göğsüne bastırıyor. Melahat Teyze’nin bir haftalık uykusu, kalbi, tansiyonu o poşette.'],
    ['ilgaz', 'Babaannem öldüğünde Melahat Teyze bir hafta bizim eczanede oturdu. Hiçbir şey satmadı, hiçbir şey almadı. Yalnızca oturdu. Ben de o günden beri her ayın on dördünde gelirim.'],
    [N, 'Vapur yanaşıyor, halatçı çocuk ipi fırlatıyor. Ilgaz önce sen in diye kenara çekiliyor. Bu kıyıda herkes birine yol veriyor.'],
    [N, 'İskelede bir an lacivert bir mont, bir bere görür gibi oluyorsun. Dönüyorsun: bir balıkçı, bir kova, bir kedi. Bere yok. Uykusuzluk.']], next: 'g5ara' },

  // Mini oyun (ara): vapur yanaşırken eczane poşeti saçılıyor.
  g5ara: { set: 'vapur', on: [], lines: [
    [N, 'Vapur Sarıyer’e yanaşırken bir dalga iskeleyi oynatıyor. Ilgaz’ın eczane poşeti elinden kayıyor; kutular salona saçılıyor.'],
    [N, '“Tansiyon, kalp, uyku” diyor Ilgaz, yere eğilirken. “Üçü de lazım.” Kalas atılmadan topla.']],
    ipucu: 'Kutular sallanan bir salonda hep aşağı kayar: sıraların altına, ayaklarının dibine ve koridorun ortasına.',
    oyun: { tur: 'ara', soru: 'Kalas atılmadan Melahat Teyze’nin ilaçlarını topla.', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sol_sira', ad: 'Ahşap sıra', t: 'Sıranın altında tansiyon ilacı. Kutunun üstünde Ilgaz’ın yazısı: “Melahat Doğan, her ayın on dördü.”' },
        { yer: 'sag_sira', ad: 'Sağdaki sıra', t: 'Sıranın ayağının dibinde kalp ilacı, simit susamına bulanmış. Susamı üfleyip cebine koyuyorsun.' },
        { yer: 'koridor', ad: 'Kırmızı halı', t: 'Halının ortasında uyku ilacı. Bir yolcu üstüne basmamak için ayağını havada tutmuş, bekliyor.' },
        { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Saat beş dakika geri. Vapurda zaman da biraz sallanıyor.' },
        { yer: 'can', ad: 'Can simidi', bos: true, t: 'Can simidinin üstünde bir martı tüyü. Martılar her yerde, bir de buraya uğramış.' }],
      sonucMetni: { tamam: 'Kutuları Ilgaz’ın poşetine geri koyuyorsun. Kalas tam o an atılıyor. Ilgaz poşeti göğsüne bastırıyor.', eksik: 'Kalas atılıyor, yolcular iniyor. Bir kutu hâlâ bir yerlerde. Ilgaz arkasına bakarak iniyor.' } },
    choices: [
      { t: 'İlaçların hepsini topladın.', to: 'f3', sonuc: 'tamam', set: 'g5_ilac_tam', adim: 'e5_yanik.ilac' },
      { t: 'Bir kutu vapurda kaldı.', to: 'f3', set: 'g5_ilac_eksik' }] },

  f3: { set: 'sariyer_sahil', bolum: 'Sarıyer · Yalıboyu Sokak · 11.00', on: ['melahat', 'ilgaz'], lines: [
    [N, 'Yalıboyu Sokak, on dört numara. Ev yok. Teneke çit, yabani ot, ortada kararmış bir ocak taşı. Çitte Tuna Yapı’nın tabelası: kuleler, havuz, gülen bir aile. Çocuk tam ocak taşının hizasında gülüyor.'],
    [N, 'Çitin dibinde, kaldırımın kenarında, birinin dikip suladığı kırmızı sardunyalı bir saksı duruyor; bu boşlukta yaşayan tek şey.'],
    [N, 'Melahat Teyze balıkçı kahvesinin üst katında kiralık bir odada kalıyor. Merdiven dik, korkuluk yok. Ilgaz poşeti başının üstünde tutup önden çıkıyor.'],
    [N, 'Oda küçük ve tertemiz. Duvarda tek çerçeve: önünde sardunyalar olan cumbalı beyaz bir ev. Yanan ev.'],
    [N, 'Melahat Teyze sandalyede: minyon, gümüş topuz, baston, kucağında örgü. Yetmiş sekiz yaşında, gözleri her şeyi sayıyor. Seni çoktan saydı.'],
    [N, 'Ilgaz poşeti masaya koyuyor: tansiyon, kalp, uyku. Üçü de tamam. Melahat Teyze kutuları tek tek okşuyor, sonra Ilgaz’ın elini.', 'g5_ilac_tam'],
    [N, 'Ilgaz poşeti masaya koyuyor. Kalp ilacı eksik; vapurda bir yerde kaldı. Ilgaz yarın yenisini getireceğini söylüyor. Melahat Teyze “Kalbim bekler” diyor.', 'g5_ilac_eksik'],
    ['melahat', 'Ilgaz! Geldin mi kuzum? Babaannen gibi tam saatinde. Bu kim? Bu da yeni bir eczacı mı?'],
    ['ilgaz', 'Polis teyzeciğim. Ama bugün izinli. Çay içmeye geldi.'],
    ['melahat', 'İzinli polis çay içmeye gelmez kızım, oğlum, ne dersen. Gel otur polis. Ayakta durana evde laf söylenmez.'],
    [N, 'Ilgaz tansiyonunu ölçüyor. Kolu dal gibi ince, Nuri Amca’nınki gibi.'],
    [N, 'Melahat Teyze ölçüm sürerken bir senin ellerine, bir Ilgaz’ın ellerine bakıyor; sonra kaşlarını kaldırıp gülümsüyor.'],
    ['melahat', 'Siz evli misiniz?'],
    [N, 'Ilgaz’ın elindeki tansiyon aleti fısıldayarak sönüyor; Ilgaz rakamı okumayı unutuyor, sen pencereye bakıyorsun. İkinizin de nabzı ölçülmeye değer.'],
    ['melahat', 'Yok, değilsiniz. Daha değilsiniz. Peki. Ben de Halil’le evlenmeden önce iki yıl “değiliz” dedik. Kimse inanmadı.'],
    ['ilgaz', 'On dört bir dokuz, teyzeciğim. İlacını aksatmışsın.'],
    ['melahat', 'Aksatmadım, sakladım. İlacı da saklarım artık, her şeyi saklarım. Ev yandıktan sonra elimde ne kaldıysa saklıyorum.'],
    [N, 'Melahat Teyze dolabın kapağını gösteriyor. Kapağın içine bir sürü kâğıt iğnelenmiş: faturalar, mektuplar, bir kuyumcu makbuzu, resmî kâğıtlar.'],
    ['melahat', 'Halil öldü, emekli maaşı yetmedi. Küpelerimi Fikret’e rehin verdim, köşedeki kuyumcu. Yüzünü bildiğim çocuk. Annesiyle okula giderdim.'],
    ['melahat', 'İki kâğıt imzalattı. “Teyze, formalite.” Ben de imzaladım. Bir ay sonra bir gece kapımın önü yandı. Yanan kapı değildi, bütün ev oldu.'],
    ['melahat', 'Sonra sigortadan bir hanım geldi. Topuzlu, kibar. Elimi tuttu. “Teyzeciğim, burası oturulamaz” dedi. Bir hafta sonra bir emlakçı geldi, çiçekle.'],
    [N, 'Çiçekle. Beyaz lilyum mu diye sormak istiyorsun; sormana gerek kalmıyor.'],
    ['melahat', 'Beyaz zambak getirdi. Ben zambak sevmem. Cenaze çiçeği. Getirdi işte.'],
    [N, 'Melahat Teyze bunu söylerken örgüsünün şişlerini birbirine vuruyor: tık, tık, bir saat gibi. Kırk yıl aynı ritimle örmüş bir kadının elleri.'],
    [N, 'Ilgaz tansiyon aletini poşete koyup Melahat Teyze’nin elini tutuyor ve bir şey söylemiyor. Melahat Teyze de elini çekmiyor.'],
    ['melahat', 'Halil bu evi kendi elleriyle boyardı her bahar. Beyaz. Ben “bir kere de mavi yap” derdim. Yapmadı. Şimdi o boşluğa bakıp mavi diyorum. Kimse duymuyor.'],
    [N, 'Pervaza kömürleşmiş ahşap parçaları dizilmiş, birinin üstünde beyaz boya. Nuri Amca’nın kapısındaki not geliyor aklına: ev de bilezik gibi gider. Bu kıyıda o cümle kaç kapıya çakıldı acaba?'],
    [N, 'Kahvenin aşağısından tavla zarlarının sesi geliyor. Pencereden deniz, denizin üstünde bir martı ve martının altında tabeladaki gülen çocuk görünüyor.']],
    ipucu: 'Dolabın kapağında iki ayrı kâğıt yığını var. Biri bir yangının, öbürü bir rehinin. Hangisini sorarsan o kâğıt konuşur.',
    choices: [
      { t: '“Sigortadan gelen hanımın kâğıdı duruyor mu teyze?”', to: 'f3b', set: 'melahat_sigorta', adim: 'e5_yanik.melahat', delil: 'eksper_imza' },
      { t: '“Kuyumcu Fikret şimdi nerede teyze?”', to: 'f3b', set: 'melahat_kuyumcu', adim: 'e5_yanik.melahat', guven: { cemil: +1 } }] },

  f3b: { set: 'sariyer_sahil', on: ['melahat', 'ilgaz', 'selin'], lines: [
    [N, 'Melahat Teyze dolabın kapağından bir kâğıt çekiyor: Hasar Tespit ve Ekspertiz. “Yapı ağır hasarlı, oturulamaz durumda.” Altında kaşe: Eksper L. Aksoy.', 'melahat_sigorta'],
    [N, 'Leyla. Sigortanın eksperi, Saffet dosyasını size veren kadın. Bu bölgenin eksperi o, evi “oturulamaz” yazmak onun işi. Bunu kendine söylüyorsun. Ve söylemek zorunda kaldığını fark ediyorsun.', 'melahat_sigorta'],
    ['melahat', 'Fikret mi? Fikret yandı. Kendi dükkânında, sekiz ay önce, bir gece. Elektrik kontağı dediler.', 'melahat_kuyumcu'],
    ['melahat', 'Cenazesinde bir tek ben ağladım. Bana o iki kâğıdı imzalatan çocuğa ağladım. Ne tuhaf, değil mi?', 'melahat_kuyumcu'],
    [N, 'Bir kuyumcu, bir rehin, bir yangın. Saffet’in dükkânı da içinde Saffet’le yansa kim ne derdi? Enseni soğuk bir şey geziyor.', 'melahat_kuyumcu'],
    ['melahat', 'Fikret ölmeden bir hafta önce bana geldi. “Teyze, ben bir şey yaptım” dedi. Ne yaptığını söylemedi. Ağladı. Gitti.', 'melahat_kuyumcu'],
    [N, 'Merdivenden hızlı ayak sesleri, kapı vurulmadan açılıyor. Otuzlarında bir kadın: kızıla çalan saçlar, omzunda bez çanta, elinde ses kayıt cihazı. Melahat Teyze’nin kırk yıl önceki yüzü.'],
    ['selin', 'Anne! Kimle konuşuyorsun? Bu kim?'],
    ['melahat', 'Polis kızım. Ilgaz’ın arkadaşı. Çay içmeye geldi.'],
    ['selin', 'Polis. Çay içmeye. Geçen kış ev yanarken polis gelmedi anne. Üç gün sonra bir tutanak geldi: elektrik kontağı. Şimdi mi çay içmeye geliyor?'],
    [N, 'Selin kayıt cihazını tam karşına koyuyor, kırmızı ışık yanıyor. Ilgaz gözlüğünü siliyor. Yüzü kızarınca hep bunu yapar.'],
    ['selin', 'Selin Doğan. Gazeteciyim. Bir yıldır bu kıyıdaki yangınları yazıyorum. Kimse yayınlamıyor. Sen kimsin? Sermet’i kaybeden çaylak mı?'],
    [N, 'Sermet’in adı odanın içine bir taş gibi düşüyor ve Melahat Teyze örgüsünü bırakıyor.'],
    ['melahat', 'Çiçekli emlakçı mı? O kayboldu mu? İyi olmuş.'],
    ['selin', 'İyi olmamış anne. O adam konuşacaktı. Konuşacak olan herkes yanıyor ya da kayboluyor bu kıyıda.']],
    ipucu: 'Selin bir yıldır yalnız yürüyor. Ona bir şey verirsen yürüdüğü yolu görürsün. Vermezsen, yolunu sana kapatabilir.',
    choices: [
      { t: 'Kayıt cihazını kapatma. Defterin fotoğrafını göster: “Bunlar senin yangınların mı?”', to: 'f4', set: 'selin_guven', guven: { zeynep: -1 } },
      { t: 'Cihazı kapat: “Bu bir soruşturma Selin Hanım. Haber değil. Henüz.”', to: 'f4', set: 'selin_sert', guven: { zeynep: +1 } }] },

  f4: { set: 'sariyer_sahil', on: ['selin', 'ilgaz'], lines: [
    [N, 'Selin telefonundaki fotoğrafa eğiliyor; yedi satırı okurken dudakları kıpırdıyor. Altıncı satırda duruyor ve parmağıyla kendi sokağına dokunuyor.', 'selin_guven'],
    ['selin', 'Altısı benim listemde var. Yedincisi yok. Çınaraltı. Nuri Uysal. Demek sırada o vardı.', 'selin_guven'],
    ['selin', 'Peki. Bir polise ilk kez bir şey göstereceğim. Gel.', 'selin_guven'],
    [N, 'Selin bir süre sana bakıyor, sonra kayıt cihazını kendisi kapatıp cebine koyuyor.', 'selin_sert'],
    ['selin', 'Henüz, dedin. Bunu yazıyorum, kafama. Henüz. Peki polis. Ama bir şeyi senden önce bildiğimi kabul et. Gel.', 'selin_sert'],
    [N, 'Selin’in odası yan tarafta, daha da küçük. Duvar kâğıt dolu: kupürler, haritalar, iplerle bağlanmış kartlar. Ortada kırmızı harflerle: Yedi Taş. Dizi setçisi görse kıskanırdı.'],
    ['selin', 'Balıkçı kahvesinde bir söylenti duydum. Yaşlı bir tekneci, sarhoşken. “Bu kıyıda evler zümrütle satılır” dedi. Kimse ciddiye almadı.'],
    ['selin', 'Ben aldım. Yedi Taş. Bir ağ. Kuyumcular, bir noter, bir emlakçı, bir müteahhit. Herkes bir halka. Halkaları tutan eli kimse görmemiş.'],
    [N, 'Sağ köşede fotoğraflar: maketin önünde Sermet, şantiyede Behram Tuna, dükkânının kapısında Saffet, bir noterlik tabelası: Cengiz Aydemir. Bir de golf sahasında Behram ve yanında gülen Müdür Hikmet.'],
    ['selin', 'Emniyet müdürü ile müteahhit. Her pazar. Benim tahminim, halkaları tutan el bu ikisinden biri. Ya da ikisi birden.'],
    [N, 'Ilgaz kapıda durup duvara bakıyor; gözü “sigortacılar” yazan küçük bir karta takılıyor. Kartın üstüne çarpı çizilmiş.'],
    ['ilgaz', 'Sigortacıları neden çizdin?'],
    ['selin', 'Baktım. Eksperleri, acenteleri. Hepsi temiz. Hatta bir tanesi geçmişte bir depo yangınındaki sahtekârlığı ortaya çıkarmış, gazetelere çıkmış. Sigortacılar bu işte kaybeden taraf.'],
    [N, 'Ilgaz bir şey söylemiyor; gözlüğünü çıkarıyor, siliyor, takıyor. Bugün o gözlük çok mesai yaptı.'],
    [N, 'Melahat Teyze yan odadan sesleniyor: “Selin! Misafire çay koydun mu?” Selin gözlerini devirip gülüyor; bir an yalnızca birinin kızı oluyor.'],
    ['selin', 'Bu duvar bir yılımı aldı. Fotoğrafını çekersen bir şart: Ne bulursan ilk ben bilirim. Çekmezsen de bir şart: Üç gün beklerim, sonra yazarım. Kimse yayınlamazsa internete koyarım.']],
    ipucu: 'Duvarı alırsan elinde bir harita olur ama bir gazeteciye borçlanırsın. Zaman alırsan bir gazeteciyi beklettiğin kadar beklersin.',
    choices: [
      { t: 'Duvarın, özellikle golf fotoğrafının fotoğrafını çek', to: 'f4b', set: 'mudur_foto', guven: { cemil: +1 } },
      { t: '“Üç gün ver Selin. Üç gün sonra ilk sen bileceksin.”', to: 'f4b', set: 'selin_bekle', guven: { zeynep: +1 } }] },

  f4b: { set: 'sariyer_sahil', on: ['selin', 'ilgaz', 'melahat'], lines: [
    [N, 'Telefonunu kaldırıyorsun ve duvar parça parça ekrana giriyor: ipler, kartlar, kırmızı harfler; en son golf sahası.', 'mudur_foto'],
    [N, 'Müdür gülüyor, Behram gülüyor. Arka planda, bulanık, golf arabasının direksiyonunda bir kadın var; yüzü görünmüyor, yalnızca topuzu.', 'mudur_foto'],
    ['selin', 'Anlaştık. İlk ben bilirim. Sözünü tutmazsan bu fotoğrafı da yazarım.', 'mudur_foto'],
    ['selin', 'Üç gün. Saat saat sayacağım. Dördüncü gün sabah yediye kadar bir haber gelmezse duvarı internete koyarım, adını da altına yazarım.', 'selin_bekle'],
    [N, 'Selin elini uzatıyor ve sıkıyorsun; elleri mürekkep lekeli, tırnakları kısa, avucu sıcak.', 'selin_bekle'],
    [N, 'Ilgaz el sıkışmanıza bakıyor ve gözünü kapıdaki takvime kaydırıyor. Takvimde bugünün tarihi bir daire içine alınmış, altına yazılmış: Ilgaz, ilaç.'],
    [N, 'Melahat Teyze’nin yanına dönüyorsunuz. Ilgaz ilaçları haftalık kutuya diziyor: pazartesi, salı, çarşamba.'],
    ['melahat', 'Polis, sana bir şey vereyim. Kimseye vermedim. Selin’e bile.'],
    [N, 'Melahat Teyze örgünün altından bir zarfın arka yüzünü çıkarıyor. Titrek yazıyla bir isim, Fikret, bir numara ve tek kelime: Noter.'],
    ['melahat', 'Fikret ölmeden önce bunu bıraktı kapıma. “Teyze, başına bir şey gelirse bunu polise ver, ama doğru polise” dedi.'],
    ['melahat', 'Doğru polis hangisi, bilemedim. Bir yıl bekledim. Sen Ilgaz’la geldin. Ilgaz yanlış insanla gezmez.'],
    [N, 'Ilgaz kutunun kapağını kapatıyor: çıt. Başını kaldırıp sana bakmıyor, ama kulakları yine kızarıyor.'],
    [N, 'Vedat’ın defterine, cam taşa ve şimdi bu zarfa bakıyorsun. Noter. Selin’in duvarındaki tabela: Beşinci Noterlik.'],
    [N, 'Telefonun titriyor; Şükran Hanım, Tapu Müdürlüğü.'],
    [N, 'Şükran Hanım: “Evladım, istediğin dosyaları çıkardım. Yedi tane. Yedisini yan yana koydum. Sana bir şey göstermem lazım ama telefonda olmaz.”'],
    [N, '“Bir de... Neyse. Gel. Saat dörtte mesaim bitiyor ama bekleyeceğim. Kesme şekeri de aldım.”']], next: 'f4c' },

  f4c: { set: 'sariyer_sahil', bolum: 'Sarıyer İskelesi · 13.40', on: ['ilgaz'], lines: [
    [N, 'Sarıyer iskelesi, dönüş vapuruna yirmi dakika. Tahta bankta oturuyorsunuz. Ilgaz boş poşeti katlıyor, açıyor, yine katlıyor. Deniz burada daha koyu, daha huysuz.'],
    [N, 'İskelenin ucunda ters kovaya oturmuş yaşlı bir balıkçı olta sallıyor. Yanında yarım ekmek, yarım gazoz, sıfır balık. Her parmağında bir yara izi. Ilgaz onu görünce gülümsüyor.'],
    ['ilgaz', 'Rıza Reis. Melahat Teyze’nin kahvesinin müdavimi. Selin’e Yedi Taş’ı anlatan sarhoş tekneci o. Ayıkken hiçbir şey anlatmaz.'],
    ['ilgaz', 'Ayıkken de tansiyonu on sekiz. İlacını ben getiriyorum ona da, Melahat Teyze’ninkinin yanında. Kimseye söyleme, reçetesi yok.'],
    [N, 'Rıza Reis boş iğneye bakıp omzunun üstünden size dönüyor. Gözleri sulu, mavi, hiçbir şey kaçırmayan cinsten. Üniforman yok ama yaşlı balıkçı polisi üniformasız da tanır.'],
    [N, 'Vedat’ın beresi Zeynep’in delil dolabında. Ama beresiz bir adamı, kulağındaki küpeyi, mendireğe dalışını anlatabilirsin.', 'vedat_kovala'],
    [N, 'Vedat’ı gece yalnızca bir gölge olarak gördün; bereli, iri, hızlı. Cemil Amir’i yerden kaldırırken o gölge denize karışıp gitti.', 'cemil_yardim'],
    [N, 'Rıza Reis yeniden denize dönüp oltayı atıyor ve kurşun suya düşüp kayboluyor. Vapurun düdüğü uzaktan bir kez duyuluyor; on beş dakika.']],
    ipucu: 'Bir balıkçı ya ayaküstü bir sohbete ya da bir rozete cevap verir. Biri ona yalnızca hikâye anlattırır, öbürü bir adres.',
    choices: [
      { t: 'Yanına çömel, ekmeğinden bir parça iste: “Bu iskelede balık var mı Reis?”', to: 'f4d', set: 'tekneci_dinle', adim: 'e5_yanik.tekneci', guven: { cemil: +1 } },
      { t: 'Kimliğini göster: “Vedat’ı tanıyorsun. Nerede kalıyor?”', to: 'f4d', set: 'tekneci_rozet', adim: 'e5_yanik.tekneci', guven: { zeynep: +1 } }] },

  f4d: { set: 'sariyer_sahil', on: ['ilgaz'], lines: [
    [N, 'Rıza Reis ekmeğinden bir parça uzatıyor. Yarısını iğneye takıp yarısını ağzına atıyorsun. Dişsiz bir kahkaha atıyor. “Bu iskelede balık yok. Kırk yıldır yok. Ben vapurları saymaya gelirim.”', 'tekneci_dinle'],
    [N, 'Bir süre susuyor, sonra kendi kendine anlatır gibi başlıyor: Vedat diye bir çocuk varmış, iyi denizciymiş. Sonra bir hanımefendiye çalışmaya başlamış.', 'tekneci_dinle'],
    [N, '“Hanımefendi” diyor Rıza Reis, alay edip kasketini çıkarıyor. “Vedat öyle derdi. Hanımefendi’nin zarfları. Adını söylemezdi. Yüzünü kimse görmedi. Zarfı açınca hep aynı koku, çamaşır dolabı gibi.”', 'tekneci_dinle'],
    [N, 'Rıza Reis kimliğe bakmıyor bile, oltasını sarıp kalkıyor. “Vedat mı? Tanımam. Polise kimseyi tanımam.” İki adım gidip geri dönüyor.', 'tekneci_rozet'],
    [N, '“Rumelikavağı’nda, iskelenin arkasında yanık bir ev var. Vedat’ın teknesi gece oraya yanaşır. Ben bilmem.” Yürüyüp gidiyor. Rumelikavağı, İskele Arkası 3: Vedat’ın defterindeki ikinci adres.', 'tekneci_rozet'],
    [N, 'Hanımefendi. Bir kadın; ya da bir kadın gibi saygı gören biri. Kafanda kendiliğinden bir liste yazılıyor ve sen o listeyi okumak istemiyorsun.', 'tekneci_dinle'],
    [N, 'Vapur yanaşıyor; halatlar atılıyor, iskele inliyor. Ilgaz poşeti katlamayı bırakıp sana bakıyor.'],
    ['ilgaz', 'Biliyor musun, bugün ilk kez eczanenin dışında birinin ilacını verdim ve kimse bana reçete sormadı. Senin yanında herkes konuşuyor. Bu iyi bir şey mi, korkutucu mu?'],
    [N, 'Cevap vermiyorsun. Vapurun basamağında Ilgaz elini uzatıyor, dalga iskeleyi oynatıyor, tutuyorsun. İçeri girince bırakmıyorsun. Bir adım daha. Sonra bırakıyorsun.']], next: 'g5cemil' },

  // Mini oyun (sohbet): Cemil Amir yedek bastonla yazıyor.
  g5cemil: { set: 'sariyer_sahil', on: [], lines: [
    [N, 'İskeleden dönerken telefonun titriyor. Cemil Amir. Harfler kocaman; ekranı büyütmüş.']],
    ipucu: 'Cemil Amir hal hatır soruyor ama bir şey tembihliyor. Ona kulak verip vermediğin, tapu memurunun kapısını nasıl açacağını belirler.',
    oyun: { tur: 'sohbet', kim: 'cemil', soru: 'Cemil Amir yazıyor.', akis: [
      ['cemil', 'ÇAYLAK. NEREDESİN. EKRANI BÜYÜTTÜM GÖZLÜĞE GEREK YOK'],
      ['cemil', 'nuri’nin yedek bastonunu aldım. saniye’nin ördüğü kılıf var. bacak sızlıyor ama kılıf güzel'],
      { secenek: [
        { t: 'Sarıyer’deyim amirim. Yanık evlerin yanında.', y: 1, cevap: [['cemil', 'altısı da mı. zeynep söyledi. altısı da']] },
        { t: 'Bastonla yürüyebiliyor musunuz?', y: 0, cevap: [['cemil', 'yürümüyorum. oturuyorum. baston dekor']] },
        { t: 'Amirim, raporlusunuz ama.', y: -1, cevap: [['cemil', 'polisin raporu kapı çalınınca biter']] }] },
      ['cemil', 'tapuya gideceksen şükran hanım’a selam söyle. kesme şeker sever. ona eli boş gidilmez'],
      { secenek: [
        { t: 'Kesme şeker alırım amirim.', y: 1, sonuc: 'seker', cevap: [['cemil', 'iki kutu al. biri onun, biri dosyaların']] },
        { t: 'Eli boş giderim, acelem var.', y: -1, sonuc: 'bos', cevap: [['cemil', 'sen bilirsin çaylak. şükran hanım da bilir']] }] }],
      sonucMetni: { seker: 'Cemil Amir bir çay bardağı emojisi atıyor. Boş bir bardak.', bos: 'Cemil Amir “tamam” yazıyor. Büyük harflerle değil.' } },
    choices: [
      { t: 'Şükran Hanım’a kesme şeker alacaksın.', to: 'f5', sonuc: 'seker', set: 'g5_seker', guven: { cemil: +1 }, adim: 'e5_yan.cemil' },
      { t: 'Tapuya eli boş gideceksin.', to: 'f5', set: 'g5_seker_yok', adim: 'e5_yan.cemil' }] },

  f5: { set: 'resmi_daire', bolum: 'Tapu Müdürlüğü · 15.30', on: ['sukran'], lines: [
    [N, 'Masaya bir kutu kesme şeker bırakıyorsun. Şükran Hanım onu kendi kutusunun yanına koyuyor. “Cemil söyledi, değil mi?” diyor.', 'g5_seker'],
    [N, 'Şükran Hanım kendi kesme şeker kutusunu açıp sana uzatıyor. “Cemil sana söylememiş” diyor. “Neyse. Ben getiririm, siz yersiniz.”', 'g5_seker_yok'],
    [N, 'Vapur Çınaraltı’na yanaşıyor, Ilgaz eczaneye yürüyor. Köşede durup “Ye bir şey” diye sesleniyor, gidiyor. Yanındaki boşluk birden soğuyor.'],
    [N, 'Tapu müdürlüğü. Numaratörde dört yüz altmış iki. Tapu memuru Şükran Hanım’ın camlı bölmesinde menekşe ve kesme şeker yerinde. Masada yan yana yedi dosya, yedi semt.'],
    ['sukran', 'Çınaraltı’nın dosyası durduruldu, kırmızı etiket hâlâ üstünde. Sermet kaybolunca biri gelip “işlem ne durumda” diye sormadı. İlk kez sormadılar.', 'serh'],
    ['sukran', 'Çınaraltı’nın dosyası açık kaldı. Sermet o sabah gelmedi, gelemedi zaten. Ama dün öğleden sonra bir avukat gelip tescil için yeni randevu istedi. Tuna Yapı’dan.', 'sessiz_tapu'],
    ['sukran', 'Yeni randevu verdim. Yirmi gün sonraya. Benim takvimim doluymuş, öyle dedim.', 'sessiz_tapu'],
    [N, 'Şükran Hanım dosyaları açıyor, hepsinde aynı şey: önde daktiloyla satış vaadi, arkada bir kuyumcunun rehin formu.'],
    [N, 'Fikret Kuyumculuk, Sarıyer. Altın Köşe, Beykoz. Saffet Kuyumculuk, Çınaraltı. Ayrı dükkânlar, aynı kâğıt oyunu. Hepsinde aynı mor mühür: Beşinci Noterlik, Noter Cengiz Aydemir.'],
    ['sukran', 'Satış vaadi noterde yapılır evladım. Noterin önünde, iki tarafın önünde, okunarak. Bu yedi kâğıdın sahiplerinden üçünü aradım bugün. Melahat Hanım’ı aramadım, sen oradaydın.'],
    ['sukran', 'Üçü de noter görmediğini söyledi. Ömürlerinde bir noterliğin kapısından girmemişler. Biri seksen dört yaşında, evden bile çıkmıyor.'],
    [N, 'Noter. Melahat Teyze’nin kâğıdındaki tek kelime; Fikret ölmeden önce bunu yazmış.'],
    [N, 'Şükran Hanım menekşesinin yaprağını parmağıyla siliyor; bir yaprağa toz konmasına bile dayanamayan bir kadın.'],
    [N, 'Bir dosyaya fotoğraf iliştirilmiş: Beykoz, asma çardaklı iki katlı bir ev. Arkasında kurşun kalemle: Yandı, mart. Bir başkasında Kandilli, salıncağın ipinde bir çocuk ayakkabısı: Yandı, ekim.'],
    ['sukran', 'Bu notları ben yazmadım. Dosyaya kim iliştirdiyse onun işi. Belki bir eksper, belki bir avukat. Dosyalar çok el değiştiriyor evladım.'],
    [N, 'Kurşun kalemin yazısı düzgün, eğik, okul defteri gibi. Bir kadının mı bir erkeğin mi, söyleyemiyorsun; yalnızca soğuk. Yandı, mart. Yandı, ekim.'],
    ['sukran', 'Bir şey daha var. Geçen hafta biri bu dosyaları sordu. Hepsini. Sigorta şirketinden bir hanım. Hasar dosyaları için lazımmış. Kartını bıraktı.'],
    [N, 'Şükran Hanım çekmecesinden krem rengi bir kartvizit çıkarıyor: Aksoy Ekspertiz, Leyla Aksoy. Kartı burnuna yaklaştırmıyorsun. Ne bulacağını biliyor gibisin.'],
    [N, 'Leyla dün kafede bulduğu her şeyi sana vereceğini söylemişti. Bunu söylememişti.', 'leyla_ortak'],
    [N, 'Leyla dün kafede “komiserinle de konuşurum” demişti. Zeynep’e bunu söyleyip söylemediğini bilmiyorsun.', 'leyla_zeynep'],
    ['sukran', 'Bunu tesadüf mü sayalım evladım? Ben artık hiçbir şeyi tesadüf saymıyorum. Otuz dört yıl saydım, yeter.'],
    [N, 'Yedi sözleşme yan yana, daktilo harfleri lambanın altında dimdik. Bir şey var bu kâğıtlarda. Vedat’ın teknesindeki kâğıtta da vardı.']],
    ipucu: 'Kâğıtlar ya harf harf okunur ya da kimin önünde imzalandığına bakılır. İkisi de bir kapıyı gösterir; biri daha uzak bir kapıyı.',
    choices: [
      { t: 'Yedi kâğıdı birbirinin üstüne, ışığa tut; harf harf karşılaştır', to: 'f5b', set: 'kagit_yanyana', adim: 'e5_yanik.kagit', delil: 'egri_s', guven: { zeynep: +1 } },
      { t: '“Noter Cengiz Aydemir’i tanıyor musunuz Şükran Hanım?”', to: 'f5b', set: 'noter_sor', adim: 'e5_yanik.kagit', guven: { cemil: +1 } }] },

  f5b: { set: 'resmi_daire', on: ['sukran'], delil: 'noter_muhur', lines: [
    [N, 'Kâğıtları ışığa tutup üst üste koyuyorsun. Ve görüyorsun: ş harfi. Satış, şerh, işbu. Her ş satırdan bir saç teli yukarıda. Yedi kâğıt, yedi semt, yedi kuyumcu. Aynı tökezleyen ş. Aynı daktilo. Teknedeki kâğıt da onunla yazılmış.', 'kagit_yanyana'],
    ['sukran', 'Aman Allah’ım. Ben otuz dört yıl bu kâğıtlara bakıp bunu görmedim. Harfe bakılmaz ki, imzaya bakılır.', 'kagit_yanyana'],
    [N, 'Bir ş’nin yakın fotoğrafını çekip teknedeki kâğıdın fotoğrafını açıyorsun: “İş bitince haber ver.” İş’in ş’si de aynı yerden yukarıda.', 'kagit_yanyana'],
    ['sukran', 'Cengiz Bey mi? Tanımam olur mu evladım. Otuz yıllık noter. Bir zamanlar çok titizdi. Bir virgül eksik diye kâğıt geri gönderirdi.', 'noter_sor'],
    ['sukran', 'Sonra oğlu kumara düştü dediler. Borç, haciz, bilmem ne. O günden sonra Cengiz Bey’in mührü biraz hızlandı.', 'noter_sor'],
    ['sukran', 'Ofisi Karaköy’de, eski bir hanın ikinci katında. Kapısında hâlâ pirinç tabela. Cumartesi de açık. Parası olan için her gün açık.', 'noter_sor'],
    [N, 'Defterine Karaköy, han, ikinci kat yazıp altını iki kez çiziyorsun; tıpkı Zeynep gibi.', 'noter_sor'],
    [N, 'Şükran Hanım dosyaların kopyasını bir zarfa koyuyor, üstüne yazmış: “Çaylağa. Kesme şeker de ilave.” İçinde gerçekten iki kesme şeker. Devletin en tatlı yazışması.'],
    ['sukran', 'Ben emekliliğime üç ay kala bu işe karıştım evladım. Karışmasam rahat ederdim. Ama o menekşeye her sabah bakarken utanırdım.'],
    [N, 'Koridora çıkıyorsun. Numaratör dört yüz altmış üç. Dışarıda akşam iniyor. Merdivene oturup zarfı dizlerine koyuyorsun.']], next: 'g5sira' },

  // Mini oyun (sıra, ipuçlarından zaman çizelgesi): tapu merdiveninde yedi dosya.
  g5sira: { set: 'resmi_daire', on: [], lines: [
    [N, 'Merdivende zarfı açıyorsun. Yedi dosya, her birinde aynı kâğıtlar. Tarihler karışık, ama kâğıtlar konuşuyor.'],
    [N, 'Rehin makbuzuyla boş formdaki imza aynı gün, aynı mavi kalem. Formun arkasındaki daktilo yazısı daha koyu; imzanın mürekkebi solmuş, yazı solmamış.'],
    [N, 'Noter onayı makbuzdan üç hafta sonra. Tapudaki şerh noterden iki gün sonra. Hepsinde aynı sıra; yedisinde de.']],
    ipucu: 'Solmuş mürekkep önce yazılmıştır, koyu daktilo sonra. Makbuzla imza aynı gün; noter ve şerh en son, aralarında iki gün.',
    oyun: { tur: 'sira', soru: 'Bir evin el değiştirme zincirini sırala.', hata: 3,
      kartlar: ['Yaşlı ev sahibi kuyumcuya bir şey rehin bırakıyor', 'Kuyumcu boş bir forma imza attırıyor', 'Formun arkasına satış vaadi yazılıyor', 'Noter, kimseyi görmeden onaylıyor', 'Tapuya şerh düşülüyor, ev Sermet’e geçiyor'],
      sonucMetni: { dogru: 'Zarfın arkasına beş kutu çiziyorsun, aralarına oklar. Yedi ev, aynı beş kutu.', yanlis: 'Oklar birbirine giriyor. Bir ev noterden önce satılmış gibi duruyor. Öyle olamaz.' } },
    choices: [
      { t: 'Zinciri doğru kurdun.', to: 'g5sira_iyi', sonuc: 'dogru', set: 'g5_zincir_dogru', adim: 'e5_yanik.zincir' },
      { t: 'Zincir karıştı.', to: 'g5sira_kotu', set: 'g5_zincir_karisik' }] },

  g5sira_iyi: { set: 'resmi_daire', on: [], lines: [
    [N, 'Beş kutuya bakıyorsun. Ortadaki kutu, “satış vaadi yazılıyor”, öbürlerinden boş. Kim yazıyor? Kutuya bir soru işareti koyuyorsun.']], next: 'f6' },

  g5sira_kotu: { set: 'resmi_daire', on: [], lines: [
    [N, 'Zarfı kapatıyorsun. Kâğıtlar konuşuyordu ama aynı anda. Zeynep’e götürmeden önce bir kere daha bakman lazım.']], next: 'f6' },

  f6: { set: 'resmi_daire', bolum: 'Tapunun Önü · 21.30', mood: 'gece', on: ['zeynep'], sure: 10, lines: [
    [N, 'Zeynep’e zinciri anlatıyorsun: rehin, imza, daktilo, noter, şerh. Zeynep yeşil kalemle beş kutu çiziyor, okları sana çizdiriyor.', 'g5_zincir_dogru'],
    [N, 'Zeynep’e zinciri anlatmaya çalışıyorsun. İki kere başa dönüyorsun. Zeynep kalemi bırakıp “Kâğıtları ver” diyor.', 'g5_zincir_karisik'],
    [N, 'Saat dokuz buçuk, meydan boş. Zeynep’in arabası köşede, seni almaya kendisi gelmiş. Yolcu koltuğundaki dosyaları arkaya itiyor.'],
    [N, 'Arabanın içi soğuk kahve ve yeşil mürekkep kokuyor; torpidonun üstünde yarısı yenmiş bir paket bisküvi var. Zeynep’in günü de seninki gibi geçmiş.'],
    ['zeynep', 'Anlat. Hepsini. Melahat Hanım, gazeteci, Şükran Hanım. Yolda anlatırsın, yokuşta Nuri Amca bekliyor; Hüsnü bize de yemek koymuş.'],
    [N, 'Anlatıyorsun. Zeynep direksiyonu iki eliyle tutuyor, hiç hızlanmıyor. Ş’yi anlatınca bir an sana dönüyor, sonra yine yola.', 'kagit_yanyana'],
    [N, 'Noterin adresini söylediğinde Zeynep başını sallıyor. “Cengiz Aydemir” diyor kendi kendine, adı ağzında tartar gibi.', 'noter_sor'],
    [N, 'Selin’in golf fotoğrafını gösteriyorsun. Arabanın hızı bir an düşüyor, sonra Zeynep tek kelime etmeden yine hızlanıyor.', 'mudur_foto'],
    [N, 'Leyla’nın kartvizitini, Şükran Hanım’ın çekmecesindeki krem rengi kartı anlatıyorsun.'],
    ['zeynep', 'Eksper sigorta dosyası için tapuya gidebilir. Gitmesi gerekir bile. Ama bize söylemesi de gerekirdi.'],
    ['zeynep', 'Ben bu kadını iki gün önce sevmiştim. İnsan sevdiği şeyi yavaş sorgular. Not al bunu.'],
    [N, 'Rıza Reis’in hanımefendisini anlatıyorsun: zarflar, kasket, çamaşır dolabı kokusu. Zeynep’in parmakları direksiyonda beyazlaşıyor.', 'tekneci_dinle'],
    [N, 'Rumelikavağı’ndaki yanık evi, Vedat’ın teknesinin gece yanaştığı iskeleyi anlatıyorsun. Zeynep adresi ezberden tekrar ediyor: İskele Arkası, üç.', 'tekneci_rozet'],
    ['zeynep', 'Oraya bu gece gitmeyeceğiz. Önce kâğıt. Bir kere bir bodruma kâğıtsız indik, yetti.'],
    [N, 'Camdan deniz ve kızarmış balık kokusu. Zeynep radyoyu açıyor, eski bir aşk şarkısı. Hemen kapatmıyor, bir nakarat dinliyor. Onu tanıdığın üç günde gördüğün en kişisel şey bu.'],
    [N, 'Arabanın telsizinden bir ses geliyor: “Çınaraltı ekibi, yokuşta herkes yerinde mi?” Zeynep mikrofonu alıp “Yerinde” diyor; sesi ilk kez yumuşak.'],
    [N, 'Sahil yolunun ışıkları camda akıyor. Kırmızıda Zeynep elini vitesin üstünde unutuyor. Parmaklarında yeşil mürekkep.'],
    ['zeynep', 'Hüsnü yokuşta sofra kurmuş. Nuri Amca, Cemil Amir, Gani. Bizi bekliyorlar. Bir saat oturacağız, bir saat hiçbir şey konuşmayacağız. Emir bu.'],
    [N, 'Tarık da sofrada olacak; Nuri Amca’nın tabağına çorbayı o koyacak, Hüsnü’nün karısı öyle istemiş. Zeynep bunu söylerken gülümsüyor.', 'tarik_husnu'],
    [N, 'Tarık karakolda, nöbetçinin gözünün önünde. Zeynep ona bir tabak çorba ayırtmış; nöbetçi memur götürecek.', 'tarik_karakol'],
    [N, 'Telefon titriyor, Selin bir fotoğraf atmış: “Bunu bugün buldum. Tuna Yapı’nın baş avukatı. Altı yıl önce bir dernek yemeği. Yanındaki kadını tanıyor musun?”'],
    [N, 'Fotoğrafı açıyorsun: bir otel salonu. Lacivert takımlı Avukat Kerem ve koluna girmiş, saçları açık, gülen bir kadın. Daha genç, daha az yorgun. Altında: Avukat Kerem Kaya ve kız kardeşi Zeynep Kaya.'],
    [N, 'Başını kaldırıyorsun. Zeynep kalemin kapağını dişlemiş, ışığın yeşile dönmesini bekliyor. Hiçbir şeyden haberi yok. Ya da her şeyden.']],
    ipucu: 'Bir soru bir sofrayı dağıtabilir. Bir sır da bir ekibi. Fotoğrafı kime gösterirsen, ondan sonraki her bakışı o kişiyle paylaşacaksın.',
    choices: [
      { t: 'Telefonu Zeynep’e uzat: “Bu sizsiniz, değil mi?”', to: 'f6b', set: 'zeynep_sor', guven: { zeynep: +1 } },
      { t: 'Fotoğrafı sessizce Cemil Amir’e gönder: “Amirim, bu kim?”', to: 'f6b', set: 'cemil_sor', guven: { cemil: +1 } },
      { t: 'Telefonu cebine koy. Zeynep’i bu gece izle; bir şey söyleme', to: 'f6b', set: 'zeynep_sakla', varsayilan: true, guven: { zeynep: -1 } }] },

  f6b: { set: 'resmi_daire', mood: 'gece', on: ['zeynep'], son: true, lines: [
    [N, 'Zeynep telefonu alıyor. Işık yeşil, arkadan korna. Zeynep kıpırdamıyor, sadece bakıyor. Korna bir daha, sonra araba sollayıp geçiyor.', 'zeynep_sor'],
    ['zeynep', 'Evet. Ağabeyim. Altı yıldır konuşmuyoruz. Bunu sana anlatacağım. Bu gece değil.', 'zeynep_sor'],
    [N, 'Zeynep telefonu ters çevirip geri veriyor. Arabayı bir otobüs durağının önüne çekip motoru kapatıyor, alnını direksiyondaki ellerine dayıyor.', 'zeynep_sor'],
    [N, 'Fotoğrafı gönderiyorsun ve bir dakika geçmeden telefonun titriyor: Cemil Amir. Sesini hiç yükseltmeden konuşuyor.', 'cemil_sor'],
    [N, 'Cemil Amir: “Biliyordum çaylak. Otuz bir yıldır bu karakoldayım. Zeynep buraya ağabeyiyle aynı yakada yaşamamak için tayin istedi. Kader işte.”', 'cemil_sor'],
    [N, '“Ona bunu sormak senin hakkın. Ama bu gece değil. Bu gece çorbasını içsin. Yanındaysa, yüzüne bakma.”', 'cemil_sor'],
    [N, 'Telefonu cebine koyuyorsun. Zeynep’in her hareketi birden başka bir şey anlatıyor: vites, ayna, karşı şerit. Hiçbirinin anlamı yok. Belki hepsinin var. En çok bu korkutuyor.', 'zeynep_sakla'],
    [N, 'Konsoldaki telefon titriyor. Ekranda bir isim: Kerem. Soyadı yok, fotoğraf yok. Altı yıldır silinmemiş, hiç aranmamış bir isim.'],
    [N, 'Sokak lambaları Zeynep’in yüzünden birer birer geçiyor. Arabada sadece motor ve sinyal sesi. Zeynep sinyali kapatmayı unutmuş. Tık, tık, tık.'],
    [N, 'Telefon bir kez, iki kez çalıyor. Zeynep’in eli uzanıp telefonun bir parmak üstünde duruyor ve ekran sönüyor.'],
    [N, 'Bir mesaj düşüyor, okunacak kadar büyük, Zeynep saklamıyor: “Ne olur bu sefer dinle. O çaylağı dosyadan çek. Kimin için çalıştığımı bilmiyorsun.”'],
    [N, 'Zeynep mesajı okuyup sana bakıyor. İlk kez onun yüzünde, ilk gece Nuri Amca’nın yüzünde gördüğün şeyi görüyorsun: korku.'],
    [N, 'Kimin için çalıştığımı bilmiyorsun. Bir ağabeyden bir kız kardeşe; bir avukattan bir komisere.'],
    [N, 'Çok uzakta, yokuşun başında Hüsnü’nün sofrasındaki lamba yanıyor; herkes bekliyor ve çorba soğuyor.'],
    [N, 'Yedi taş, yedi ev, yedi kâğıt. Ve şimdi bu arabanın içinde, ikinizin arasındaki konsolun üstünde, sekizinci bir halka titreyip duruyor.']],
    gelecek: 'Gelecek bölümde: Zeynep sana ağabeyini anlatıyor; ya da anlatmıyor. Karaköy’de bir noter kapısını kapatıyor. Akşam ise Ilgaz’la ilk kez bir masada sevgili rolü yapıyorsun; karşı masada müdür, müteahhit ve bir avukat var.' }
} };
