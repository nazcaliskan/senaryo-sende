import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Çınaraltı Nöbeti · Bölüm 5: "Yanık Evler"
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

export const bolum5 = { set: 'sariyer_barinak', start: 'f1', nodes: {

  f1: { set: 'sariyer_barinak', bolum: 'Bölüm 5 · Yanık Evler', mood: 'safak', on: ['zeynep', 'cemil', 'mudur'], lines: [
    [N, 'Dalgıçlar üçüncü kez suya iniyor ve üçünde de elleri boş çıkıyor. Deniz, Sermet’i iade etmeye hiç niyetli görünmüyor.'],
    [N, 'Saat altı kırk. Barınağın üstünde gökyüzü sütlü bir pembe. Mendireğin ucunda bir deniz polisi botu motorunu rölantide tutuyor ve mazot kokusu sabahın tuzuna karışıyor.'],
    [N, 'Sermet’in arabası hâlâ orada, şimdi sarı bir şeridin içinde. Kapı uyarısı susmuş; biri sonunda kapıyı kapatmış ve kapattığı için sana kızgın bakan olay yeri memuru eldivenlerini çıkarıyor. Bütün gece o bip sesini dinleyen sendin, ama suçlu da sen oldun.'],
    [N, 'Bir dalgıç botun kenarına tutunup nefesleniyor; maskesinin camında sabahın pembesi var. Botun üstündeki adam ona başparmağını aşağı çeviriyor: hiçbir şey.'],
    [N, 'Lilyum delil poşetinde, bir sedyenin üstünde. Gece boyu poşetin içinde solmuş; yapraklarının kenarı kahverengiye dönmüş.'],
    [N, 'Hiç uyumadın; gece ikiden beri bu betonun üstündesin. Ayakkabıların ıslak ve sayısız kez açıp kapadığın avucun hâlâ o cam taşın soğukluğunu taşıyor.'],
    [N, 'Cemil Amir kulübenin önündeki tahta sandalyede, bacağını bir kasanın üstüne uzatmış. Gece yanındaydı ve bir kere bile gitmedi.', 'sermet_cemil'],
    [N, 'Zeynep gece ikiden beri telsizin başında. Barınağın ağzındaki ekip arabasının kaputunda soğumuş üç karton bardak kahve dizili; içilmemiş üç umut.', 'sermet_zeynep'],
    [N, 'Gece yalnızdın. Sabah beşte Zeynep’i aradığında sesinde kızgınlık değil, korku duydun. Yine de geldi; ama seninle konuşmuyor.', 'sermet_yalniz'],
    [N, 'Cemil Amir bir bastona dayanıyor: Nuri Amca’nın yedek bastonu, sapında Saniye’nin ördüğü yünden bir kılıf. Sabah Hüsnü getirmiş.', 'cemil_yardim'],
    ['cemil', 'Bana yakışıyor, değil mi? Nuri’ye söyleme, geri ister.', 'cemil_yardim'],
    [N, 'Siyah araba barınağın ağzında duruyor ve Müdür Hikmet iniyor; takım elbisesi ütülü, kravatı yeni, mendili cebinde, sabahın altısında bile. Betonun üstünde yürürken ıslak bir yere basmamak için iki kez adımını değiştiriyor; bir olay yerinde dans eden ilk müdür.'],
    ['mudur', 'Masa başı dedim. Masa başı mendirekte mi oluyor şimdi?', 'mudur_karsi'],
    ['mudur', 'Dün kameraların önünde güzel durdun. Bugün de güzel dur. Bir şey söyleme.', 'mudur_uyum'],
    ['mudur', 'Durum şu. Sermet Karan dün akşam altıda adli kontrolle serbest bırakıldı. Gece ikide arabasını burada bırakıp kayıplara karıştı.'],
    ['mudur', 'Adli kontrolü ihlal etti. Kaçtı. Yurt dışı çıkış yasağı var, sınır kapılarına bildirildi. Basına da bu şekilde bildirilecek.'],
    ['zeynep', 'Müdürüm, kaçan adam motoru çalışır bırakmaz. Kapısını açık bırakmaz. Koltuğuna çiçek bırakmaz.'],
    ['mudur', 'Komiserim, ben otuz yıllık polisim. Kaçan adam her şeyi yapar. Bir de lilyum bırakmış diye bir cinayet dosyası açmam.'],
    [N, 'Müdür sedyedeki çiçeğe bakıp mendilini burnuna götürüyor; lilyumun ağır kokusu ona dokunmuş gibi.'],
    [N, 'Gece Vedat’ın beresinden çıkan kafe fişi cebinde: on yedi elli. Sabah dörtte Zeynep’e göstermeye çalıştın, ama telsiz cızırdadı ve sözün yarıda kaldı.', 'vedat_kovala'],
    [N, 'Cebinde iki kâğıt daha var: Vedat’ın mavi defterinden fotoğrafını çektiğin yedi satır. Sabah Zeynep defterin aslını delil poşetine koyup imzaladı; yasal mı değil mi, ikiniz de sormadınız.', 'tekne_ara'],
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
    [N, 'Müdürün arabası sahil yolunda kaybolurken balıkçılar birer birer işlerine dönüyor; biri ağını silkeliyor, biri kayığının suyunu boşaltıyor. Hayat, kaybolmuş bir adam için durmuyor.', 'sessiz_arama'],
    [N, 'Müdür arabasına binip gidiyor. Zeynep sana dönünce taşı onun avucuna bırakıyorsun. Bir şey demiyor; taşı güneşe tutup kenarındaki eğikliği parmağıyla yokluyor.', 'sessiz_arama'],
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
    ['ilgaz', 'Uyumadın. Biliyorum, sorma nereden. Bugün izinliyim. Sarıyer’e gidiyorum, babaannemin okul arkadaşına ilaç götürüyorum. Her ayın on dördü.'],
    ['ilgaz', 'Adı Melahat. Yalıboyu’nda oturur, daha doğrusu otururdu. Evi yandı. Neden sustun?'],
    [N, 'Bir süre bir şey söyleyemiyorsun. Mendireğin üstünde bir martı ayaklarının dibine konup seni inceliyor ve uçup gidiyor; o da kararsız.'],
    ['ilgaz', 'Dokuz buçuk vapuru. Ben iskeledeyim. Simidi ben alırım, sen kendini getir.']], next: 'f2' },

  f2: { set: 'vapur', bolum: 'Vapur · 09.30', on: ['ilgaz'], lines: [
    [N, 'Vapur iskeleden ayrılırken düdüğünü bir kez uzun, bir kez kısa çalıyor; iskelenin tahtaları titriyor, martılar havalanıyor. İçeride ahşap sıralar, cilalı korkuluklar, tavanda pirinç lambalar; çay ocağından demlik sesleri ve simit kokusu geliyor. Yolcuların yarısı uyukluyor, yarısı denize bakıyor.'],
    [N, 'Ilgaz arka güvertede, korkuluğun yanında duruyor; bir elinde simit poşeti, ötekinde bir eczane poşeti. Rüzgâr saçlarını gözlüğünün üstüne savuruyor ve eliyle değil, başını sallayarak düzeltiyor. Seni görünce iki poşeti birden uzatıyor, sonra hangisini vereceğine karar veremeyip ikisini de geri çekiyor.'],
    ['ilgaz', 'Bu Melahat Teyze’nin. Tansiyon, kalp, bir de uyku. Bu da senin. Simit. Hangisi daha acil, bilemedim.'],
    [N, 'Simidi alıyorsun; ılık, Hüsnü’nün tezgâhından yeni çıkmış, susamları parmaklarına yapışıyor.'],
    ['ilgaz', 'Hüsnü Abi senin için ayırmış. “Çaylak yine yemek yemedi” diyor. Bütün mahalle senin midenle uğraşıyor, farkında mısın?'],
    [N, 'Vapur Boğaz’ın ortasına açılıyor; sağda yalılar, solda yalılar. Suyun rengi sabah güneşinde koyu laciverte dönüyor.'],
    [N, 'Dün kafede bunun bir randevu olduğunu söylemişti; yan etkileri bilinmiyor. Bugün Ilgaz bu kelimeyi tekrar etmiyor, ama omzu omzuna yakın duruyor.', 'ilgaz_acik'],
    [N, 'Dün kafede ona kameranın kayıt süresini sormuştun. Bugün Ilgaz sana fazla soru sormuyor; yalnızca simidin yarısını izin almadan senin elinden koparıyor.', 'ilgaz_is'],
    ['ilgaz', 'Lavantalı ortağın aradı mı bu sabah? Mahallede herkes duydu, kafede el sıkışmışsınız. Garson kız Hüsnü’nün karısının yeğeni.', 'leyla_ortak'],
    [N, 'Telefonuna bakıyorsun. Gece dörtte Leyla’dan bir mesaj gelmiş: “Duydum. Sermet mi? Ararsan uyanığım.” Kimse ona haber vermemişti. Bunu düşünürken bir martı simidin kenarını kapıyor ve düşünceni de alıp götürüyor.', 'leyla_ortak'],
    ['ilgaz', 'Komiserine gitmişsin. Lavantalı kadına “ne bulursam Zeynep’e götürürüm” demişsin. Garson kız anlattı. Çok beğendim.', 'leyla_zeynep'],
    [N, 'Martılar vapurun peşinde; biri korkuluğa konup başını yana yatırarak simide bakıyor, bir çocuk babasının elinden ekmek koparıp havaya atıyor. Çay ocağından tepsisiyle bir garson geçiyor: ince belli bardaklar, kırmızı tabaklar. Ilgaz iki tane alıp birini sana uzatıyor ve kendi şekerini senin bardağına atıyor.'],
    ['ilgaz', 'Şekersiz içmeyi bırak. Zeynep’in alışkanlığı o. Sen kendi alışkanlığını bul.'],
    [N, 'Çay tatlı; fazla tatlı. Yine de içiyorsun. Ilgaz kendi şekersiz çayından bir yudum alıp yüzünü buruşturuyor ve bunu hiç belli etmemeye çalışıyor; başarısız.'],
    [N, 'Cebinde cam taş, Ilgaz’ın kâğıt kayığı, bir defter fotoğrafı ve yedi adres var; hepsi aynı cepte birbirine sürtünüyor.']],
    ipucu: 'Martılar da cam taş da senden bir şey istiyor. Ilgaz ikisinde de yanında; birinde gülecek, öbüründe bakacak.',
    choices: [
      { t: 'Simidin kalanını ikiye böl, yarısını Ilgaz’a ver: “Martılara birlikte atalım.”', to: 'f2b', set: 'ilgaz_marti', guven: { ilgaz: +1 } },
      { t: 'Cam taşı çıkar: “Sen ilaç kutularındaki küçük yazıları okursun. Şuna bir bak.”', to: 'f2b', set: 'ilgaz_tas', guven: { zeynep: +1 } }] },

  f2b: { set: 'vapur', on: ['ilgaz'], lines: [
    [N, 'Simit parçalarını havaya atıyorsunuz ve martılar havada kapıyor. Biri doğrudan Ilgaz’ın elinden alıyor; Ilgaz küçük bir çığlık atıp kahkahayı basıyor.', 'ilgaz_marti'],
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
    [N, 'Vapur Kandilli’ye yanaşıyor; birkaç yolcu iniyor, birkaçı biniyor. İskelede bir adam gazete okuyor ve manşette Sermet’in fotoğrafı var: Kaçak emlakçı.'],
    [N, 'Ilgaz gazeteye bakıp başını çeviriyor, sonra sana bakıyor; bu sefer gözlüğünün arkasından değil, üstünden.'],
    ['ilgaz', 'Sana bir şey soracağım. Cevap vermek zorunda değilsin. Neden polis oldun?'],
    ['ilgaz', 'Bu mahallede herkes bir şeyden kaçıyor ya da bir şeye koşuyor. Sen hangisisin?'],
    [N, 'Vapur iskeleden ayrılıyor; düdük bir kez uzun, bir kez kısa. Boğaz’ın akıntısı geminin burnunda beyaz bir bıyık çiziyor.']],
    ipucu: 'Bir sır bir sırrı çağırır. Bir şaka bir kapıyı açık tutar ama içeri kimseyi almaz.',
    choices: [
      { t: 'Korkuluğa yaslan, gerçeği söyle: bekleyen değil, gelen olmak istediğini', to: 'f2c', set: 'ilgaz_sir', guven: { ilgaz: +1 } },
      { t: 'Gülümse: “Üniforma yakışıyor diye. Yalan mı?”', to: 'f2c', set: 'ilgaz_saka' }] },

  f2c: { set: 'vapur', on: ['ilgaz'], lines: [
    [N, 'Anlatıyorsun. Çocukken bir gece komşunuzun evine hırsız girmişti ve polis sabah gelmişti. Bütün gece pencerede, kapının önünde terlikle bekleyen yaşlı bir kadın vardı. O gece, biri gelseydi diye düşünmüştün; sabah değil, gece.', 'ilgaz_sir'],
    [N, 'Ilgaz hiçbir şey söylemiyor; yalnızca korkuluğun üstünde elini senin elinin yanına koyuyor. Değmiyor; arada bir parmak kalıyor.', 'ilgaz_sir'],
    ['ilgaz', 'Ben de bu yüzden gece nöbetini seviyorum. Gece biri kapıyı çalarsa, kapı açılsın diye.', 'ilgaz_sir'],
    ['ilgaz', 'Yakışıyor. Yalan değil. Ama sen bunun için olmadın, belli. Söylemek istemiyorsun, peki.', 'ilgaz_saka'],
    [N, 'Ilgaz gülüyor ama gözü bir an denize kayıyor; bir kapı aralanmış, sonra yeniden yaslanmış gibi.', 'ilgaz_saka'],
    ['ilgaz', 'Ben söyleyeyim o zaman. Ben eczacı oldum çünkü babaannem bana başka bir şey olmayı hiç teklif etmedi. Bazen iş seni seçer.', 'ilgaz_saka'],
    [N, 'Vapur Sarıyer’e yaklaşıyor. Kıyıda balıkçı kayıkları ve bir sıra eski ahşap ev var; aralarında diş çekilmiş bir ağız gibi boşluklar. Boşluklardan birinin önünde büyük, beyaz bir tabela uzaktan bile okunuyor: Tuna Yapı. Sahil Dönüşüm Projesi. Yakında.'],
    [N, 'Ilgaz tabelaya bakıyor ve bir şey söylemiyor; eczane poşetini göğsüne bastırıyor. Melahat Teyze’nin bir haftalık uykusu, kalbi, tansiyonu o poşette.'],
    ['ilgaz', 'Babaannem öldüğünde Melahat Teyze bir hafta bizim eczanede oturdu. Hiçbir şey satmadı, hiçbir şey almadı. Yalnızca oturdu. Ben de o günden beri her ayın on dördünde gelirim.'],
    [N, 'Vapur iskeleye yanaşırken halatçı çocuk ipi fırlatıyor ve ip babaya dolanıyor. Ilgaz basamağa ilk sen in diye kenara çekiliyor; bu kıyıda herkes birine yol veriyor.'],
    [N, 'İskelede, kalabalığın arasında bir an lacivert bir mont, bir bere görür gibi oluyorsun. Dönüp bakıyorsun: bir balıkçı, bir kova, bir kedi. Bere yok; uykusuzluk göz bandı gibi bir şey.']], next: 'f3' },

  f3: { set: 'sariyer_sahil', bolum: 'Sarıyer · Yalıboyu Sokak · 11.00', on: ['melahat', 'ilgaz'], lines: [
    [N, 'Yalıboyu Sokak, on dört numara. Yerinde ev yok; teneke bir çit, arkasında yabani otlar ve ortada kararmış bir ocak taşı. Çitin üstünde Tuna Yapı’nın tabelası asılı: kulelerin resmi, havuzun resmi, gülen bir aile. Ailenin çocuğu tam ocak taşının hizasında gülüyor.'],
    [N, 'Çitin dibinde, kaldırımın kenarında, birinin dikip suladığı kırmızı sardunyalı bir saksı duruyor; bu boşlukta yaşayan tek şey.'],
    [N, 'Melahat Teyze sokağın sonundaki balıkçı kahvesinin üst katında, kiralık bir odada kalıyor. Merdiveni dik, korkuluğu yok; Ilgaz poşeti kafasının üstünde tutarak önden çıkıyor.'],
    [N, 'Oda küçük ve tertemiz: bir yatak, bir dolap, pencerenin önünde bir sandalye. Duvarda tek bir çerçeve var; beyaz ahşap, cumbalı, önünde sardunyalar olan bir evin fotoğrafı.'],
    [N, 'Melahat Teyze sandalyede oturuyor: kısa, minyon, gümüş saçları küçük bir topuz, elinde bir baston, kucağında bir örgü. Yetmiş sekiz yaşında ve gözleri her şeyi sayıyor; seni de çoktan saydı.'],
    ['melahat', 'Ilgaz! Geldin mi kuzum? Babaannen gibi tam saatinde. Bu kim? Bu da yeni bir eczacı mı?'],
    ['ilgaz', 'Polis teyzeciğim. Ama bugün izinli. Çay içmeye geldi.'],
    ['melahat', 'İzinli polis çay içmeye gelmez kızım, oğlum, ne dersen. Gel otur polis. Ayakta durana evde laf söylenmez.'],
    [N, 'Ilgaz Melahat Teyze’nin tansiyonunu ölçüyor. Kolunu sararken kolu bir dal kadar ince, tıpkı Nuri Amca’nınki gibi; bu kıyıda bütün yaşlıların kolları aynı inceliğe varmış.'],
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
    [N, 'Pencerenin pervazına bir avuç kömürleşmiş ahşap parçası dizilmiş; biri onları yangın yerinden toplayıp getirmiş ve birinin üstünde hâlâ bir parça beyaz boya duruyor. Nuri Amca’nın yanık kapısını, çivideki notu düşünüyorsun: ev de bilezik gibi gider. Bu kıyıda o cümleyi daha önce kaç kapıya çaktılar, merak ediyorsun.'],
    [N, 'Kahvenin aşağısından tavla zarlarının sesi geliyor. Pencereden deniz, denizin üstünde bir martı ve martının altında tabeladaki gülen çocuk görünüyor.']],
    ipucu: 'Dolabın kapağında iki ayrı kâğıt yığını var. Biri bir yangının, öbürü bir rehinin. Hangisini sorarsan o kâğıt konuşur.',
    choices: [
      { t: '“Sigortadan gelen hanımın kâğıdı duruyor mu teyze?”', to: 'f3b', set: 'melahat_sigorta', delil: 'eksper_imza' },
      { t: '“Kuyumcu Fikret şimdi nerede teyze?”', to: 'f3b', set: 'melahat_kuyumcu', guven: { cemil: +1 } }] },

  f3b: { set: 'sariyer_sahil', on: ['melahat', 'ilgaz', 'selin'], lines: [
    [N, 'Melahat Teyze dolabın kapağından bir kâğıt çekip iğnesini dikkatle yastığa saplıyor: mavi antetli bir rapor, Hasar Tespit ve Ekspertiz. “Yapı ağır hasarlı, oturulamaz durumda. Onarım bedeli bina değerini aşmaktadır.” Altında bir imza ve bir kaşe; kaşede Eksper L. Aksoy, sicil numarası, tarih.', 'melahat_sigorta'],
    [N, 'Leyla. Tozlu kadifeye bakınca dudakları ince bir çizgiye dönen Leyla; kendi dükkânını soyan altı kuyumcu tanıdığını söyleyen Leyla. Bu bölgenin eksperi o ve bir evi “oturulamaz” yazmak onun işi; bunu kendine söylüyorsun ve kendine söylemek zorunda kaldığını fark ediyorsun.', 'melahat_sigorta'],
    ['melahat', 'Fikret mi? Fikret yandı. Kendi dükkânında, sekiz ay önce, bir gece. Elektrik kontağı dediler.', 'melahat_kuyumcu'],
    ['melahat', 'Cenazesinde bir tek ben ağladım. Bana o iki kâğıdı imzalatan çocuğa ağladım. Ne tuhaf, değil mi?', 'melahat_kuyumcu'],
    [N, 'Bir kuyumcu, bir rehin, bir yangın. Saffet’in dükkânı da yansa ve Saffet de içinde olsa kim ne derdi, diye düşünüyorsun; ensende soğuk bir şey geziniyor.', 'melahat_kuyumcu'],
    ['melahat', 'Fikret ölmeden bir hafta önce bana geldi. “Teyze, ben bir şey yaptım” dedi. Ne yaptığını söylemedi. Ağladı. Gitti.', 'melahat_kuyumcu'],
    [N, 'Merdivenden hızlı ayak sesleri geliyor ve kapı vurulmadan açılıyor. Otuzlarında bir kadın giriyor: uzun, kızıla çalan saçlar, omzunda bir bez çanta, elinde bir ses kayıt cihazı. Yüzü Melahat Teyze’nin yüzü, yalnızca kırk yıl önceki hâli.'],
    ['selin', 'Anne! Kimle konuşuyorsun? Bu kim?'],
    ['melahat', 'Polis kızım. Ilgaz’ın arkadaşı. Çay içmeye geldi.'],
    ['selin', 'Polis. Çay içmeye. Geçen kış ev yanarken polis gelmedi anne. Üç gün sonra bir tutanak geldi: elektrik kontağı. Şimdi mi çay içmeye geliyor?'],
    [N, 'Selin kayıt cihazını masanın üstüne, tam karşına koyuyor ve kırmızı ışığı yanıyor. Ilgaz gözlüğünü çıkarıp siliyor; yüzü kızardığında hep bunu yapıyor.'],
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
    [N, 'Selin’in odası yan tarafta, aynı kahvenin üstünde ve daha da küçük: bir yatak, bir masa ve bir duvar. Duvar kâğıtla kaplı; gazete kupürleri, haritalar, fotoğraflar, iplerle birbirine bağlanmış kartlar. Ortada büyük, kırmızı harflerle iki kelime: Yedi Taş. Bir dedektif dizisinin set tasarımcısı bu odayı görse kıskanırdı.'],
    ['selin', 'Balıkçı kahvesinde bir söylenti duydum. Yaşlı bir tekneci, sarhoşken. “Bu kıyıda evler zümrütle satılır” dedi. Kimse ciddiye almadı.'],
    ['selin', 'Ben aldım. Yedi Taş. Bir ağ. Kuyumcular, bir noter, bir emlakçı, bir müteahhit. Herkes bir halka. Halkaları tutan eli kimse görmemiş.'],
    [N, 'Duvarın sağ köşesinde fotoğraflar var: Sermet maketinin önünde, Behram Tuna bir şantiyede baretle, Saffet dükkânının kapısında ve bir noterlik tabelası: Beşinci Noterlik, Cengiz Aydemir. Bir fotoğraf daha: bir golf sahasında Behram Tuna ve yanında, gülerek sopasını sallayan Müdür Hikmet Sezer; müdürün odasındaki fotoğrafın başka bir açısı.'],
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
    [N, 'Melahat Teyze’nin yanına dönüyorsunuz. Ilgaz ilaçları haftalık bir kutuya tek tek diziyor: pazartesi, salı, çarşamba; her bölmeye bir tansiyon, bir kalp, bir uyku.'],
    ['melahat', 'Polis, sana bir şey vereyim. Kimseye vermedim. Selin’e bile.'],
    [N, 'Melahat Teyze örgüsünün altından küçük bir kâğıt çıkarıyor: bir zarfın arka yüzü. Üstünde titrek bir el yazısıyla bir isim, Fikret; bir telefon numarası ve tek bir kelime: Noter.'],
    ['melahat', 'Fikret ölmeden önce bunu bıraktı kapıma. “Teyze, başına bir şey gelirse bunu polise ver, ama doğru polise” dedi.'],
    ['melahat', 'Doğru polis hangisi, bilemedim. Bir yıl bekledim. Sen Ilgaz’la geldin. Ilgaz yanlış insanla gezmez.'],
    [N, 'Ilgaz kutunun kapağını kapatıyor: çıt. Başını kaldırıp sana bakmıyor, ama kulakları yine kızarıyor.'],
    [N, 'Vedat’ın defterine, cam taşa ve şimdi bu zarfa bakıyorsun. Noter. Selin’in duvarındaki tabela: Beşinci Noterlik.'],
    [N, 'Telefonun titriyor; Şükran Hanım, Tapu Müdürlüğü.'],
    ['sukran', 'Evladım, istediğin dosyaları çıkardım. Yedi tane. Yedisini yan yana koydum. Sana bir şey göstermem lazım ama telefonda olmaz.'],
    ['sukran', 'Bir de... Neyse. Gel. Saat dörtte mesaim bitiyor ama bekleyeceğim. Kesme şekeri de aldım.']], next: 'f4c' },

  f4c: { set: 'sariyer_sahil', bolum: 'Sarıyer İskelesi · 13.40', on: ['ilgaz'], lines: [
    [N, 'Sarıyer iskelesi; dönüş vapurunun kalkmasına yirmi dakika var. İskelenin tahta bankında oturuyorsunuz; Ilgaz elindeki boş ilaç poşetini katlıyor, açıyor, yeniden katlıyor. Deniz burada başka: Karadeniz’in ağzına yakın, daha koyu, daha huysuz. Dalgalar iskelenin direklerine çarpıp köpük bırakıyor.'],
    [N, 'İskelenin ucunda yaşlı bir adam, ters çevrilmiş bir kovanın üstüne oturmuş olta sallıyor; yanında yarım bir ekmek, yarım bir şişe gazoz ve hiç balık yok. Kasketi yağlı, montu yamalı, her parmağında bir yara izi var: halat izi, olta izi, deniz izi. Ilgaz onu görünce gülümsüyor.'],
    ['ilgaz', 'Rıza Reis. Melahat Teyze’nin kahvesinin müdavimi. Selin’e Yedi Taş’ı anlatan sarhoş tekneci o. Ayıkken hiçbir şey anlatmaz.'],
    ['ilgaz', 'Ayıkken de tansiyonu on sekiz. İlacını ben getiriyorum ona da, Melahat Teyze’ninkinin yanında. Kimseye söyleme, reçetesi yok.'],
    [N, 'Rıza Reis oltasını çekip boş iğneye bakıyor, sonra omzunun üstünden size bakıyor; gözleri sulu, mavi ve hiçbir şeyi kaçırmayan cinsten. Bugün üniforman yok, ama yaşlı bir balıkçı bir polisi üniformasız da tanır; bunu adamın kaşlarından anlıyorsun.'],
    [N, 'Vedat’ın beresi Zeynep’in delil dolabında. Ama beresiz bir adamı, kulağındaki küpeyi, mendireğe dalışını anlatabilirsin.', 'vedat_kovala'],
    [N, 'Vedat’ı gece yalnızca bir gölge olarak gördün; bereli, iri, hızlı. Cemil Amir’i yerden kaldırırken o gölge denize karışıp gitti.', 'cemil_yardim'],
    [N, 'Rıza Reis yeniden denize dönüp oltayı atıyor ve kurşun suya düşüp kayboluyor. Vapurun düdüğü uzaktan bir kez duyuluyor; on beş dakika.']],
    ipucu: 'Bir balıkçı ya ayaküstü bir sohbete ya da bir rozete cevap verir. Biri ona yalnızca hikâye anlattırır, öbürü bir adres.',
    choices: [
      { t: 'Yanına çömel, ekmeğinden bir parça iste: “Bu iskelede balık var mı Reis?”', to: 'f4d', set: 'tekneci_dinle', guven: { cemil: +1 } },
      { t: 'Kimliğini göster: “Vedat’ı tanıyorsun. Nerede kalıyor?”', to: 'f4d', set: 'tekneci_rozet', guven: { zeynep: +1 } }] },

  f4d: { set: 'sariyer_sahil', on: ['ilgaz'], lines: [
    [N, 'Rıza Reis ekmeğinden bir parça koparıp sana uzatıyor; sen yarısını iğneye takıyor, yarısını ağzına atıyorsun. Adam bunu görünce dişsiz bir kahkaha atıyor. “Bu iskelede balık yok” diyor. “Kırk yıldır yok. Ben balığa gelmem buraya. Vapurları sayarım.”', 'tekneci_dinle'],
    [N, 'Bir süre konuşmuyor, sonra kendi kendine anlatır gibi başlıyor: Vedat diye bir çocuk varmış, eskiden iyi denizciymiş. Sonra bir hanımefendiye çalışmaya başlamış.', 'tekneci_dinle'],
    [N, '“Hanımefendi” diyor Rıza Reis ve alay ederek kasketini çıkarıyor. “Vedat öyle derdi. Hanımefendi’nin zarfları. Hanımefendi’nin işi. Adını söylemezdi. Söylerken kasketini çıkarırdı. Yüzünü gören yok. Vedat bile görmedi bence. Zarf gelir, zarf gider. Zarfı açınca hep aynı koku, çamaşır dolabı gibi.”', 'tekneci_dinle'],
    [N, 'Rıza Reis kimliğine bakmıyor bile; oltasını sarıp kovasını kaldırıyor ve kalkıyor. “Vedat mı? Bilmem. Tanımam. Polise kimseyi tanımam” diyor. Sonra iki adım gidip geri dönüyor.', 'tekneci_rozet'],
    [N, '“Rumelikavağı’nda, iskelenin arkasında yanık bir ev var. Ben bilmem. Ama Vedat’ın teknesi gece oraya yanaşır. Ben bilmem.” Sonra yürüyüp gidiyor. Rumelikavağı, İskele Arkası, üç: Vedat’ın defterindeki ikinci adres; yeşil noktalı, yanmış.', 'tekneci_rozet'],
    [N, 'Hanımefendi. Bir kadın; ya da bir kadın gibi saygı gören biri. Kafanda kendiliğinden bir liste yazılıyor ve sen o listeyi okumak istemiyorsun.', 'tekneci_dinle'],
    [N, 'Vapur yanaşıyor; halatlar atılıyor, iskele inliyor. Ilgaz poşeti katlamayı bırakıp sana bakıyor.'],
    ['ilgaz', 'Biliyor musun, bugün ilk kez eczanenin dışında birinin ilacını verdim ve kimse bana reçete sormadı. Senin yanında herkes konuşuyor. Bu iyi bir şey mi, korkutucu mu?'],
    [N, 'Cevap vermiyorsun, Ilgaz da beklemiyor. Vapurun basamağında elini uzatıyor; dalga iskeleyi oynatıyor ve tutuyorsun. İçeri adım atınca bırakmıyorsun; bir adım daha. Sonra bırakıyorsun ve ikiniz de vapurun penceresinden kıyıya bakıyorsunuz. Tabeladaki gülen çocuk küçülerek kayboluyor.']], next: 'f5' },

  f5: { set: 'resmi_daire', bolum: 'Tapu Müdürlüğü · 15.30', on: ['sukran'], lines: [
    [N, 'Vapur Çınaraltı iskelesine yanaşıyor ve Ilgaz eczaneye yürüyor. Köşede bir an duraklıyor, sonra yalnızca “Ye bir şey” diye seslenip gidiyor; yanındaki boşluk birden soğuyor.'],
    [N, 'Tapu müdürlüğünün koridoru; numaratör bugün de çalışıyor, ekranda dört yüz altmış iki var. Şükran Hanım’ın camlı bölmesinde menekşe de, kesme şeker kutusu da yerinde. Masada, yan yana, kapaklarında yedi semtin adı yazılı yedi dosya duruyor.'],
    ['sukran', 'Çınaraltı’nın dosyası durduruldu, kırmızı etiket hâlâ üstünde. Sermet kaybolunca biri gelip “işlem ne durumda” diye sormadı. İlk kez sormadılar.', 'serh'],
    ['sukran', 'Çınaraltı’nın dosyası açık kaldı. Sermet o sabah gelmedi, gelemedi zaten. Ama dün öğleden sonra bir avukat gelip tescil için yeni randevu istedi. Tuna Yapı’dan.', 'sessiz_tapu'],
    ['sukran', 'Yeni randevu verdim. Yirmi gün sonraya. Benim takvimim doluymuş, öyle dedim.', 'sessiz_tapu'],
    [N, 'Şükran Hanım dosyaları birer birer açıyor ve her birinde aynı şey var: önde daktiloyla doldurulmuş bir satış vaadi sözleşmesi, arkada bir kuyumcunun rehin formu.'],
    [N, 'Fikret Kuyumculuk, Sarıyer. Altın Köşe, Beykoz. Saffet Kuyumculuk, Çınaraltı. Başka başka dükkânlar, aynı kâğıt oyunu. Her sözleşmenin altında aynı mühür: mor, yuvarlak, hafif kaymış. Beşinci Noterlik, Noter Cengiz Aydemir.'],
    ['sukran', 'Satış vaadi noterde yapılır evladım. Noterin önünde, iki tarafın önünde, okunarak. Bu yedi kâğıdın sahiplerinden üçünü aradım bugün. Melahat Hanım’ı aramadım, sen oradaydın.'],
    ['sukran', 'Üçü de noter görmediğini söyledi. Ömürlerinde bir noterliğin kapısından girmemişler. Biri seksen dört yaşında, evden bile çıkmıyor.'],
    [N, 'Noter. Melahat Teyze’nin kâğıdındaki tek kelime; Fikret ölmeden önce bunu yazmış.'],
    [N, 'Şükran Hanım menekşesinin yaprağını parmağıyla siliyor; bir yaprağa toz konmasına bile dayanamayan bir kadın.'],
    [N, 'Dosyalardan birinin kapağına bir fotoğraf iliştirilmiş: Beykoz, Paşabahçe, yirmi bir; önünde asma çardağı olan iki katlı bir ev. Arkasına biri kurşun kalemle yazmış: Yandı, mart. Bir başkasında Kandilli’deki ev; bahçesinde bir salıncak, salıncağın ipinde bir çocuk ayakkabısı. Altında aynı el yazısı: Yandı, ekim.'],
    ['sukran', 'Bu notları ben yazmadım. Dosyaya kim iliştirdiyse onun işi. Belki bir eksper, belki bir avukat. Dosyalar çok el değiştiriyor evladım.'],
    [N, 'Kurşun kalemin yazısı düzgün, eğik, okul defteri gibi. Bir kadının mı bir erkeğin mi, söyleyemiyorsun; yalnızca soğuk. Yandı, mart. Yandı, ekim.'],
    ['sukran', 'Bir şey daha var. Geçen hafta biri bu dosyaları sordu. Hepsini. Sigorta şirketinden bir hanım. Hasar dosyaları için lazımmış. Kartını bıraktı.'],
    [N, 'Şükran Hanım çekmecesinden krem rengi, kabartmalı bir kartvizit çıkarıyor: Aksoy Ekspertiz, Leyla Aksoy, altında bir telefon numarası. Kartın bir köşesi ıslanıp kurumuş gibi dalgalı. Kartı burnuna yaklaştırmıyorsun; yaklaştırsan ne bulacağını biliyor gibisin.'],
    [N, 'Leyla dün kafede bulduğu her şeyi sana vereceğini söylemişti. Bunu söylememişti.', 'leyla_ortak'],
    [N, 'Leyla dün kafede “komiserinle de konuşurum” demişti. Zeynep’e bunu söyleyip söylemediğini bilmiyorsun.', 'leyla_zeynep'],
    ['sukran', 'Bunu tesadüf mü sayalım evladım? Ben artık hiçbir şeyi tesadüf saymıyorum. Otuz dört yıl saydım, yeter.'],
    [N, 'Yedi sözleşme masada yan yana; daktilonun harfleri sayfaların üstünde eski bir alay gibi dimdik diziliyor ve Şükran Hanım’ın lambası üstlerine sarı bir ışık düşürüyor. Bu kâğıtlarda bir şey var; Vedat’ın defterinin arka kapağındaki kâğıtta da vardı ve fenerin ışığında yakalayamamıştın.']],
    ipucu: 'Kâğıtlar ya harf harf okunur ya da kimin önünde imzalandığına bakılır. İkisi de bir kapıyı gösterir; biri daha uzak bir kapıyı.',
    choices: [
      { t: 'Yedi kâğıdı birbirinin üstüne, ışığa tut; harf harf karşılaştır', to: 'f5b', set: 'kagit_yanyana', delil: 'egri_s', guven: { zeynep: +1 } },
      { t: '“Noter Cengiz Aydemir’i tanıyor musunuz Şükran Hanım?”', to: 'f5b', set: 'noter_sor', guven: { cemil: +1 } }] },

  f5b: { set: 'resmi_daire', on: ['sukran'], delil: 'noter_muhur', lines: [
    [N, 'Kâğıtları ışığa tutup birini öbürünün üstüne koyuyorsun; harfler birbirinin üstüne biniyor, bazıları tam oturuyor, bazıları kayıyor. Sonra görüyorsun: ş harfi. Satış, şerh, işbu; her ş satırın geri kalanından bir saç teli yukarıda duruyor, sanki tuşa basılırken bir an tökezlemiş. Yedi kâğıt, yedi farklı semt, yedi farklı kuyumcu, yedi farklı yıl; ama aynı tökezleyen ş. Aynı daktilo.', 'kagit_yanyana'],
    ['sukran', 'Aman Allah’ım. Ben otuz dört yıl bu kâğıtlara bakıp bunu görmedim. Harfe bakılmaz ki, imzaya bakılır.', 'kagit_yanyana'],
    [N, 'Telefonunla bir ş harfinin yakın fotoğrafını çekiyorsun, sonra Vedat’ın defterinin arkasındaki kâğıdın fotoğrafını açıyorsun: Sıradaki: Çınaraltı. Sıradaki’nin ş’si de yukarıda.', 'kagit_yanyana'],
    ['sukran', 'Cengiz Bey mi? Tanımam olur mu evladım. Otuz yıllık noter. Bir zamanlar çok titizdi. Bir virgül eksik diye kâğıt geri gönderirdi.', 'noter_sor'],
    ['sukran', 'Sonra oğlu kumara düştü dediler. Borç, haciz, bilmem ne. O günden sonra Cengiz Bey’in mührü biraz hızlandı.', 'noter_sor'],
    ['sukran', 'Ofisi Karaköy’de, eski bir hanın ikinci katında. Kapısında hâlâ pirinç tabela. Cumartesi de açık. Parası olan için her gün açık.', 'noter_sor'],
    [N, 'Defterine Karaköy, han, ikinci kat yazıp altını iki kez çiziyorsun; tıpkı Zeynep gibi.', 'noter_sor'],
    [N, 'Şükran Hanım yedi dosyanın kopyasını bir zarfa koyup sana uzatıyor. Zarfın üstüne kendi el yazısıyla yazmış: Çaylağa. Kesme şeker de ilave. Ve zarfın içinde gerçekten kâğıda sarılı iki kesme şeker var; devletin en tatlı yazışması.'],
    ['sukran', 'Ben emekliliğime üç ay kala bu işe karıştım evladım. Karışmasam rahat ederdim. Ama o menekşeye her sabah bakarken utanırdım.'],
    [N, 'Koridora çıkıyorsun; numaratör dört yüz altmış üç diyor, bekleme sıralarında kimse yok, bir temizlik görevlisi paspası koridorun ucundan ucuna sürüyor. Dışarıda akşam iniyor. Tapu müdürlüğünün merdivenlerine oturup zarfı dizlerine koyuyorsun ve bir süre öyle kalıyorsun.']], next: 'f6' },

  f6: { set: 'resmi_daire', bolum: 'Tapunun Önü · 21.30', mood: 'gece', on: ['zeynep'], lines: [
    [N, 'Saat dokuz buçuk ve tapu müdürlüğünün önündeki küçük meydan boş; bir simitçi tezgâhını topluyor, bir kedi çöp kutusunun üstünde uyukluyor. Zeynep’in arabası köşede; seni almaya kendisi gelmiş. Kapıyı açıp yolcu koltuğundaki dosyaları arka koltuğa itiyor.'],
    [N, 'Arabanın içi soğuk kahve ve yeşil mürekkep kokuyor; torpidonun üstünde yarısı yenmiş bir paket bisküvi var. Zeynep’in günü de seninki gibi geçmiş.'],
    ['zeynep', 'Anlat. Hepsini. Melahat Hanım, gazeteci, Şükran Hanım. Yolda anlatırsın, yokuşta Nuri Amca bekliyor; Hüsnü bize de yemek koymuş.'],
    [N, 'Anlatıyorsun. Zeynep dinlerken direksiyonu iki eliyle tutuyor ve sahil yolunda hiç hızlanmıyor. Ş harfini anlattığında bir an sana dönüp bakıyor, sonra yeniden yola.', 'kagit_yanyana'],
    [N, 'Noterin adresini söylediğinde Zeynep başını sallıyor. “Cengiz Aydemir” diyor kendi kendine, adı ağzında tartar gibi.', 'noter_sor'],
    [N, 'Selin’in duvarındaki golf fotoğrafını gösteriyorsun. Zeynep fotoğrafa bakarken arabanın hızı bir an düşüyor, sonra hiçbir şey söylemeden yeniden hızlanıyor.', 'mudur_foto'],
    [N, 'Leyla’nın kartvizitini, Şükran Hanım’ın çekmecesindeki krem rengi kartı anlatıyorsun.'],
    ['zeynep', 'Eksper sigorta dosyası için tapuya gidebilir. Gitmesi gerekir bile. Ama bize söylemesi de gerekirdi.'],
    ['zeynep', 'Ben bu kadını iki gün önce sevmiştim. İnsan sevdiği şeyi yavaş sorgular. Not al bunu.'],
    [N, 'Rıza Reis’in hanımefendisini anlatıyorsun: zarflar, kasket, çamaşır dolabı kokusu. Zeynep bir şey söylemiyor, ama direksiyonu tutan parmakları beyazlaşıyor.', 'tekneci_dinle'],
    [N, 'Rumelikavağı’ndaki yanık evi, Vedat’ın teknesinin gece yanaştığı iskeleyi anlatıyorsun. Zeynep adresi ezberden tekrar ediyor: İskele Arkası, üç.', 'tekneci_rozet'],
    ['zeynep', 'Oraya bu gece gitmeyeceğiz. Önce kâğıt. Bir kere bir bodruma kâğıtsız indik, yetti.'],
    [N, 'Arabanın camı hafif aralık; deniz kokusu, egzoz ve bir yerlerden kızarmış balık kokusu giriyor. Zeynep radyoyu açıyor: eski bir şarkı, bir aşk mektubu okur gibi söyleyen bir kadın sesi. Hemen kapatmıyor; bir nakarat boyunca dinliyor, sonra kapatıyor. Bu kısa nakarat, onu tanıdığın üç günde gördüğün en kişisel şey.'],
    [N, 'Arabanın telsizinden bir ses geliyor: “Çınaraltı ekibi, yokuşta herkes yerinde mi?” Zeynep mikrofonu alıp “Yerinde” diyor; sesi ilk kez yumuşak.'],
    [N, 'Sahil yolunun ışıkları ön camda birer birer akıyor. Zeynep kırmızı ışıkta duruyor ve elini vites kolunda unutuyor; parmaklarında yeşil mürekkep lekesi var.'],
    ['zeynep', 'Hüsnü yokuşta sofra kurmuş. Nuri Amca, Cemil Amir, Gani. Bizi bekliyorlar. Bir saat oturacağız, bir saat hiçbir şey konuşmayacağız. Emir bu.'],
    [N, 'Tarık da sofrada olacak; Nuri Amca’nın tabağına çorbayı o koyacak, Hüsnü’nün karısı öyle istemiş. Zeynep bunu söylerken gülümsüyor.', 'tarik_husnu'],
    [N, 'Tarık karakolda, nöbetçinin gözünün önünde. Zeynep ona bir tabak çorba ayırtmış; nöbetçi memur götürecek.', 'tarik_karakol'],
    [N, 'Telefonun titriyor; Selin’den bir mesaj ve bir fotoğraf: “Duvarı bir yıldır kuruyorum ama bunu bugün buldum. Tuna Yapı’nın baş avukatı. Bir derneğin yemeğinden, altı yıl önce. Yanındaki kadını tanıyor musun?”'],
    [N, 'Fotoğrafı açıyorsun: bir otel salonu, yuvarlak masalar, beyaz örtüler. Lacivert takım elbisesi ve kaşlarının arasındaki o çizgiyle Avukat Kerem. Yanında kolunu onun koluna geçirmiş, gülen bir kadın; saçları açık, omuzlarına dökülmüş. Yüzü daha genç, daha az yorgun; gözleri aynı. Fotoğrafın altında bir dernek bülteninden alınmış bir satır var: Avukat Kerem Kaya ve kız kardeşi Zeynep Kaya.'],
    [N, 'Başını kaldırıyorsun. Zeynep direksiyonda, kalemin kapağını dişlerinin arasında tutarak kırmızı ışığın yeşile dönmesini bekliyor. Hiçbir şeyden haberi yok; ya da her şeyden.']],
    ipucu: 'Bir soru bir sofrayı dağıtabilir. Bir sır da bir ekibi. Fotoğrafı kime gösterirsen, ondan sonraki her bakışı o kişiyle paylaşacaksın.',
    choices: [
      { t: 'Telefonu Zeynep’e uzat: “Bu sizsiniz, değil mi?”', to: 'f6b', set: 'zeynep_sor', guven: { zeynep: +1 } },
      { t: 'Fotoğrafı sessizce Cemil Amir’e gönder: “Amirim, bu kim?”', to: 'f6b', set: 'cemil_sor', guven: { cemil: +1 } },
      { t: 'Telefonu cebine koy. Zeynep’i bu gece izle; bir şey söyleme', to: 'f6b', set: 'zeynep_sakla', guven: { zeynep: -1 } }] },

  f6b: { set: 'resmi_daire', mood: 'gece', on: ['zeynep'], son: true, lines: [
    [N, 'Zeynep telefonu alıyor. Işık yeşile dönüyor ve arkadaki araba korna çalıyor; Zeynep kıpırdamıyor. Fotoğrafa bakıyor, ekranı ne büyütüyor ne küçültüyor; yalnızca bakıyor. Korna bir kez daha çalıyor, sonra araba sollayıp geçiyor.', 'zeynep_sor'],
    ['zeynep', 'Evet. Ağabeyim. Altı yıldır konuşmuyoruz. Bunu sana anlatacağım. Bu gece değil.', 'zeynep_sor'],
    [N, 'Zeynep telefonu ekranı ters biçimde sana geri veriyor. Sonra arabayı sağa çekip motoru kapatıyor; sahil yolunun ortasında, bir otobüs durağının önünde, iki elini direksiyona koyup alnını ellerine dayıyor.', 'zeynep_sor'],
    [N, 'Fotoğrafı gönderiyorsun ve bir dakika geçmeden telefonun titriyor: Cemil Amir. Sesini hiç yükseltmeden konuşuyor.', 'cemil_sor'],
    ['cemil', 'Biliyordum çaylak. Otuz bir yıldır bu karakoldayım. Zeynep buraya ağabeyiyle aynı yakada yaşamamak için tayin istedi. Kader işte.', 'cemil_sor'],
    ['cemil', 'Ona bunu sormak senin hakkın. Ama bu gece değil. Bu gece çorbasını içsin. Yanındaysa, yüzüne bakma.', 'cemil_sor'],
    [N, 'Telefonu cebine koyuyorsun; ekran göğsünün üstünde ılık. Zeynep’in her hareketi birden başka bir şey anlatıyor: vitesi değiştirişi, aynaya bir kez fazla bakması, sahil yolunda kimseyi beklemiyormuş gibi karşı şeride göz atması. Hiçbirinin bir anlamı yok; belki hepsinin var. Seni en çok korkutan bu.', 'zeynep_sakla'],
    [N, 'Konsolun üstünde Zeynep’in telefonu ekranı yukarı bakarak titriyor. Ekranda bir isim var: Kerem. Soyadı yok, fotoğraf yok; altı yıldır silinmemiş ama hiç aranmamış bir isim gibi.'],
    [N, 'Zeynep’in yüzü ön camda yansıyor; sokak lambalarının ışığı yansımanın üstünden birer birer geçiyor, her geçişte yüzünün yarısı aydınlanıyor, yarısı kararıyor. Arabanın içinde yalnızca motorun sesi ve sinyalin tıkırtısı var; Zeynep sinyali kapatmayı unutmuş. Tık, tık, tık.'],
    [N, 'Telefon bir kez, iki kez çalıyor. Zeynep’in eli uzanıp telefonun bir parmak üstünde duruyor ve ekran sönüyor.'],
    [N, 'Ekrana bir mesaj düşüyor; ön izlemesi senin de okuyabileceğin kadar büyük ve Zeynep onu gizlemiyor: “Ne olur bu sefer dinle. O çaylağı dosyadan çek. Kimin için çalıştığımı bilmiyorsun.”'],
    [N, 'Zeynep mesajı okuyup sana bakıyor. İlk kez onun yüzünde, ilk gece Nuri Amca’nın yüzünde gördüğün şeyi görüyorsun: korku.'],
    [N, 'Kimin için çalıştığımı bilmiyorsun. Bir ağabeyden bir kız kardeşe; bir avukattan bir komisere.'],
    [N, 'Çok uzakta, yokuşun başında Hüsnü’nün sofrasındaki lamba yanıyor; herkes bekliyor ve çorba soğuyor.'],
    [N, 'Yedi taş, yedi ev, yedi kâğıt. Ve şimdi bu arabanın içinde, ikinizin arasındaki konsolun üstünde, sekizinci bir halka titreyip duruyor.']],
    gelecek: 'Gelecek bölümde: Zeynep sana ağabeyini anlatıyor; ya da anlatmıyor. Karaköy’de bir noter kapısını kapatıyor. Akşam ise Ilgaz’la ilk kez bir masada sevgili rolü yapıyorsun; karşı masada müdür, müteahhit ve bir avukat var.' }
} };
