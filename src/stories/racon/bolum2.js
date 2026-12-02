import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 2: "Ezana Kadar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: salon, gece 01.05 (tane ceketinden düştü; racon: hırsız teslim edilir) -> pazarlık: Kadir Baba ezana kadar rehin
//   kalır, oyuncuya bir kefil verilir -> üst kat, Nejat'ın sorgusu (senetler) -> vestiyer, Saniye'nin defteri ->
//   arka sokak, Rüstem'in teklifi -> salon, Tahsin'in puro makası -> sahne önü, Cevdet'in kafesi boş, Leyla ->
//   üst kat, Kadir Baba'nın sınavı (ambar anahtarı kayıp) -> Eski Ambar'ın iskelesi, sözleşme ->
//   iskele: iki ailenin farları arasında kalırsın.
// Bölüm sonu: iki aile de iskelede; Kadir Baba "yanıma gel" diyor, Şahin Reis "olduğun yerde kal". Ortada sen.
//
// Mekânlar: gazino, gazino_ust, sokak, iskele. YENİ MEKÂN YOK (Eski Ambar'ın içi 'iskele' + 'gece' ile anlatılır).
// YENİ KARAKTER: saniye (Vestiyerci Saniye; 1. bölümde anlatıcı ağzından tanıtıldı).
// 1. bölümden okunan bayraklar: blofcu / arayan / kapilar, cakmak_leylada / leyla_espri / leyla_mesafe, cevdet_dost,
//   imame_sende / imame_sahinde / leyla_ortak, nejat_sikisti / nejat_yumusak / mavi_korfez_gordu, golge_takip,
//   supheli_nejat / supheli_tahsin / supheli_yok, kafese_bakti / rustem_sordu, senet_okudu, ambar_soru, rustem_kapi.
// Bu bölümün bayrakları (3. bölüm kullanır):
//   mehil / kadire_birakti / vestiyer_dedi        ilk savunman
//   kefil_leyla / rustem_yaninda / yalniz          ezana kadar yanında kim var
//   nejat_acti / nejat_blof / nejat_korundu        Nejat'ın sorgusu
//   saniye_nazik / saniye_para / saniye_dert       vestiyer
//   rustem_teklif / rustem_ret / rustem_oyun       Rüstem'in teklifi
//   makas_acik / makas_leyla / nejat_suclandi      Tahsin'in masası
//   leyla_sarki / leyla_biliyor / leyla_geri       sahne önünde Leyla
//   kadire_rustem / yemin / leyla_savundu          Kadir Baba'nın sınavı
//   sozlesme_sende / sozlesme_leylada / sozlesme_yerinde   ambardaki sözleşme
// Ölçerler: kadir, sahin, leyla.

export const cast = {
  saniye: { ad: 'Vestiyerci Saniye', renk: 0x5a2a36, sac: 0xa8a29a, ek: ['topuz'] }
};

export const bolum2 = {
  start: 'b1',
  nodes: {
    // ---------- Salon, 01.05: racon ----------
    b1: { set: 'gazino', bolum: 'Bölüm 2 · Ezana Kadar', mood: 'gergin', on: ['kadir', 'sahin', 'tahsin', 'rustem'], lines: [
      [N, 'Bir kehribar tanesi kaç gram gelir? Bu gece tam olarak senin hayatın kadar.'],
      [N, 'Saat biri beş geçiyor; Yakamoz Gazinosu’nun duvar saati yirmi yıldır beş dakika ileri ve kimse düzeltmeye üşenmedi. Bu gece ise salondaki herkes o beş dakikayı geri istiyor.'],
      [N, 'Tane hâlâ Şahin Reis’in iki parmağının arasında, avizenin ışığında içi yanıyor. Bütün salon ona bakıyor; sen bile, sanki o küçük şey birazdan konuşup kendini savunacakmış gibi.'],
      [N, 'Kadir Baba ayakta, ağzını açıyor ve herkesin beklediğinden çok daha alçak bir sesle konuşuyor. Bağırmayan adam, bu salonda en çok korkulan adamdır.'],
      ['kadir', 'Bu benim evladım Şahin. Cebine ne girdiğini o bilmiyorsa, ben de bilmiyorum. Ben bilmiyorsam, sen hiç bilemezsin.'],
      ['sahin', 'Racon belli Kadir. Barış masasından bir şey kaybolursa hırsız, malı çalınan aileye teslim edilir. Malı çalınan benim. Hırsızın cebinden mal çıktı.'],
      [N, 'Şahin Reis’in iki adamı iki yanına geliyor; henüz kollarından tutmuyorlar, yalnızca omuzları omzuna değecek kadar yakın duruyorlar. Bu yakınlığın adı nezaket değil, sabırsızlık.'],
      [N, 'Leyla babasının arkasında, bir elini sandalyenin arkalığına koymuş, parmak boğumları bembeyaz. Gözü önce sana, sonra taneye, sonra yine sana gidiyor ve gözündeki soruyu hâlâ sormuyor.'],
      [N, 'Cevdet’in kafesinin örtüsü yarıya kadar kaymış, papağan tek gözüyle salonu izliyor. Bu sefer tek kelime etmiyor; kırk yılda öğrendiği bütün sözleri bir anda unutmuş gibi.'],
      [N, 'Kadir Baba’nın adamları da kıpırdanıyor. Masanın kenarındaki tabancalara kimse uzanmıyor, ama herkes hangisinin nerede durduğunu ezbere biliyor.'],
      ['sahin', 'Emanet aldım demiştin. Emanet buymuş demek. Bir tane. Gerisi nerede?', 'blofcu'],
      [N, 'Bir saat önce attığın blöf şimdi bir itiraf gibi duruyor. Salondaki herkes o cümleyi hatırlıyor; en iyi de sen.', 'blofcu'],
      ['sahin', 'Tespihi ben bulacağım dedin. Buldun. Kendi cebinde.', 'arayan'],
      ['sahin', 'Kapıları sen kilitledin. Anahtarı ver. Hırsızın elinde anahtar durmaz.', 'kapilar'],
      [N, 'Ağır anahtarı cebinden çıkarıp masaya bırakıyorsun ve Şahin Reis’in adamı onu kendi cebine koyuyor. Kendi kilitlediğin kapının ardında artık sen kilitlisin; ironi, bu gece de mesaisini aksatmıyor.', 'kapilar'],
      [N, 'Şahin Reis bir an duraksıyor, gözü önündeki gümüş imameye gidiyor. Onu ona sen getirmiştin ve bunu ikiniz de unutmuyorsunuz.', 'imame_sahinde'],
      ['sahin', 'İmameyi bana sen getirdin. Hırsız, çaldığı şeyin şahidini sahibine teslim eder mi? Etmez. Bunu da düşünüyorum. Ama tane senden çıktı.', 'imame_sahinde'],
      [N, 'İç cebinde, Kadir Baba’nın cevizinin yanında gümüş imame duruyor. Şimdi seni arasalar onu da kesik ipiyle birlikte bulacaklar; ceplerin, bu gece seni ele vermeye pek hevesli.', 'imame_sende'],
      [N, 'Kafese baktığını herkes gördü. Şimdi herkes senin tespihi kafeste saklayıp taneyi kaçırdığını düşünüyor; bir kuşun yem kabında ne aradığını sorarlarsa ne diyeceksin?', 'kafese_bakti'],
      [N, 'Rüstem’e “kuzum” sorusunu sormuştun ve o soru hâlâ salonda bir yerde, cevapsız asılı duruyor. Rüstem sana bakarken gülümsüyor.', 'rustem_sordu'],
      ['tahsin', 'Ağabey. Kimse kimseye el kaldırmasın. Racon kâğıtta yazılı değil ama hepimizin aklında yazılı. Bir yolu vardır.'],
      [N, 'Tahsin gözlüğünü çıkarıp siliyor; sesi yumuşak, aklı başında, herkesi yatıştıran bir ses. Bu salondaki en sakin adam o ve bu sakinlik insanın ensesini ürpertiyor.'],
      [N, 'Rüstem kapının yanında kollarını kavuşturmuş sana bakıyor. Gözlerinde acıma var; ya da acımanın kostümünü giymiş başka bir şey.'],
      [N, 'Herkes susuyor ve sözü sana bırakıyor. Bu kadar dinleyiciyi bir daha zor bulursun; ne diyeceksin?']],
      ipucu: 'Bu masada söylediğin ilk cümle, iki aileden hangisinin sana sabaha kadar zaman tanıyacağını belirler.',
      choices: [
        { t: '“Bana sabah ezanına kadar süre verin. Gerçek hırsızı bu masaya getireceğim.”', to: 'b2', set: 'mehil', guven: { sahin: +1 } },
        { t: 'Hiçbir şey söyleme. Kadir Baba’ya bak; sözü ona bırak', to: 'b2', set: 'kadire_birakti', guven: { kadir: +1 } },
        { t: '“Tane benden çıktıysa, ceketim de bende değildi. Vestiyere sorun.”', to: 'b2', set: 'vestiyer_dedi', guven: { leyla: +1 } }] },

    b2: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin', 'leyla', 'rustem', 'tahsin'], lines: [
      [N, 'Şahin Reis seni süzüyor, sonra yüzüğünü bir kere çeviriyor; bu gece ilk kez. Bu küçük hareket, salonda bir kapının aralanması gibi duyuluyor.', 'mehil'],
      ['sahin', 'Ezana kadar. Ezan okunduğunda bu masada ya tespih olur ya sen. İkisi birden olursa daha iyi.', 'mehil'],
      [N, 'Kadir Baba sana bakmıyor ama cevizini bir kere döndürüyor, yalnızca bir kere. Sesi duyuyorsun ve anlıyorsun: söz artık onda.', 'kadire_birakti'],
      ['kadir', 'Şahin. Racon dediğin şey, ezanı bekler. Sabaha kadar bu masadan ben kalkmıyorum. Ezana kadar ben senin rehinin olayım. Evladım da gitsin, hırsızını bulsun.', 'kadire_birakti'],
      [N, 'Salonda bir uğultu yükseliyor; Kadir Baba kendini rehin veriyor. Yirmi yılda kimse onun böyle bir şey yaptığını görmedi, görenler de kendi gözlerine inanmakta zorlanıyor.', 'kadire_birakti'],
      [N, 'Vestiyerin önünde Saniye Hanım’ın eli defterinin üstünde duruyor ve herkes ona dönüyor. Saniye Hanım bir adım geri çekiliyor, sanki bakışlar da birer askıymış ve üstüne bir şey asacaklarmış gibi.', 'vestiyer_dedi'],
      ['sahin', 'Vestiyer mi? Akıllıca. Ama vestiyere de sen gideceksin. Biz seni izleyeceğiz.', 'vestiyer_dedi'],
      [N, 'Şahin Reis bir süre Kadir Baba’ya bakıp elindeki taneyi kadife mendilin üstüne, imamenin yanına bırakıyor. Masada şimdi tespihin üç parçası var: imame, tane ve kocaman bir boşluk.'],
      [N, 'Pazarlık uzun sürmüyor. İki aile yirmi yıl konuşmadı ama nasıl pazarlık edileceğini unutmamışlar; bazı diller hiç paslanmaz.'],
      ['kadir', 'Ezana kadar ben bu masadayım. Rehin benim. Evladım hırsızı arar. Bulamazsa, ezanda kendisi gelir, kendi ayağıyla.'],
      ['sahin', 'Kabul. Ama yalnız gezemez. Yanında bizden biri olacak. Gözümüz.'],
      ['leyla', 'Ben giderim.'],
      [N, 'Bütün başlar Leyla’ya dönüyor. Paltosunun yakasını kaldırmış, ellerini ceplerine sokmuş; babasına değil, sana bakıyor.'],
      ['tahsin', 'Leyla, olmaz. Sen bu işe karışmazsın. Ağabey, söyle şuna. Kızını hırsızın yanına mı vereceksin?'],
      [N, 'Tahsin’in sesi ilk kez yükseliyor, sonra hemen kendini toparlayıp purosunu ağzına götürüyor. Ama bir kere yükseldi ve herkes duydu; kâtiplerin sesi yükselince hesapta bir yanlış vardır.'],
      ['rustem', 'Ben de giderim dayı. Kuzum yalnız kalmasın. Hem bizden biri de yanında olsun, değil mi? Karşı taraf tek başına göz olmaz.'],
      [N, 'Rüstem sana yine göz kırpıyor. Ama bu sefer göz kırpması bir saat önceki gibi değil; içinde bir hesap kitap var.'],
      [N, 'Kadir Baba’ya bakıyorsun, gözünü kırpmıyor. Kimi seçeceğine karışmayacak, ama seçimini ezana kadar unutmayacak da.'],
      [N, 'Leyla’nın gözü sende, Rüstem’in gözü sende, Tahsin’in gözü Leyla’da. Bu salonda herkes birine bakıyor; kendine bakmaya cesaret eden yok.'],
      ['sahin', 'Seç. Ezana dört buçuk saat var. Kiminle yürüyeceksin?']],
      ipucu: 'Ezana kadar yanında yürüyen, gördüğün her şeyi görecek. Kimin gözüne güvendiğini, iki aile de not alacak.',
      choices: [
        { t: 'Leyla’ya başınla işaret et: “Hanımefendi gelsin.”', to: 'b2b', set: 'kefil_leyla', guven: { leyla: +1, kadir: -1 }, if: 'leyla>=2' },
        { t: '“Rüstem gelsin. Kendi ailemden biri.”', to: 'b2b', set: 'rustem_yaninda', guven: { kadir: +1 } },
        { t: '“Kimse gelmesin. Adamlarınız uzaktan izlesin. Ben kaçmam.”', to: 'b2b', set: 'yalniz', guven: { sahin: +1 } }] },

    b2b: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin'], lines: [
      [N, 'Şahin Reis başını sallıyor ve seçimin kabul ediliyor. Ama salondaki herkes, seçimini aklının bir kenarına not ediyor.'],
      [N, 'Kadir Baba sandalyesini masaya biraz daha yaklaştırıyor; rehin olacak adam rahat oturmalı. Şahin Reis’in adamlarından biri onun arkasına geçiyor, senin on iki yıldır durduğun yere.'],
      [N, 'O yerde başka birinin durduğunu görmek, cebinden tane düşmesinden de çok acıtıyor. Kadir Baba arkasındaki adama dönüp bakmıyor bile; bakmamak, onun en ağır hakaretidir.'],
      ['kadir', 'Bir şey söyleyeyim {evlat}. Bu gece hırsızı bulursan, kim olursa olsun, buraya getir. Kim olursa olsun. Anladın mı?'],
      [N, '“Kim olursa olsun” derken sesi bir an çatallanıyor. Kadir Baba bir şey mi biliyor, yoksa bilmekten mi korkuyor?'],
      ['sahin', 'Saat ikiye çeyrek var. Ezan altıya yirmi kala okunur. O ezan bitmeden buraya döneceksin.'],
      [N, 'Şahin Reis kadife mendili katlayıp imameyle taneyi içine sarıyor. Paketi kendi önüne koyup bir elini üstüne bırakıyor, sanki bir kuş yavrusunu tutuyormuş gibi.'],
      [N, 'Cevdet’in kafesinden bir kanat çırpışı, bir çıtırtı geliyor. Kimse dönüp bakmıyor; bir sen bakıyorsun.'],
      [N, 'Rehin bir yanda, mal sahibi öbür yanda, arada ezana dört saat. Nereden başlayacağın belli: şalteri indiren adamdan; merdivene yürüyorsun.']],
      next: 'b3' },

    // ---------- Üst kat: Nejat ----------
    b3: { set: 'gazino_ust', on: ['nejat', 'leyla?kefil_leyla', 'rustem?rustem_yaninda'], lines: [
      [N, 'Leyla yanına geliyor. Tahsin arkanızdan bir şey söylüyor, sen duymuyorsun; Leyla da duymuyor, ya da duymamayı çok iyi beceriyor.', 'kefil_leyla'],
      ['leyla', 'Beni seçtin. Amcam bunu sevmedi. Babam da sevmedi ama belli etmedi. Senin baban da sevmedi. Neyse, çok kişiyi üzdük. Nereden başlıyoruz?', 'kefil_leyla'],
      [N, 'Rüstem kolunu omzuna atıyor: “Akıllı seçim kuzum. Aile ailedir.” Nane kokusu yüzüne çarpıyor; bu gece o kokuyu fazla sık duyduğunu düşünmeden edemiyorsun.', 'rustem_yaninda'],
      [N, 'Merdivenden çıkarken Leyla’nın gözlerini sırtında hissediyorsun. Arkana dönmüyorsun; dönsen ne görecektin, bir hayal kırıklığı mı, bir anlayış mı?', 'rustem_yaninda'],
      [N, 'Şahin Reis’in adamlarından biri on adım arkanda yürüyor; durunca duruyor, yürüyünce yürüyor. Bir gölge gibi, ama ayakkabıları gıcırdayan, gizliliği pek beceremeyen bir gölge.', 'yalniz'],
      [N, 'Üst kattaki Nejat’ın odasında lamba yine sallanıyor. Yeşil çuhanın üstünde o iskambil destesi hâlâ duruyor, en üstteki kâğıt kapalı.'],
      [N, 'Nejat masanın arkasında, kendi koltuğunda oturuyor ama kendi koltuğunda değil gibi; misafir gibi ucuna ilişmiş. Önündeki bardak suya hiç dokunmamış.'],
      [N, 'Masanın köşesinde mahzende göğsüne bastırdığı plak kabı duruyor. Mualla Hanım’ın gülümseyen yüzü tavana bakıyor, olan bitenden habersiz.'],
      ['nejat', 'Biliyordum geleceğini. Beni de mi teslim edeceksin? Edeceksen hemen et. Bekletme. Beklemek daha kötü.'],
      [N, 'Mahzende yakasına yapışmıştın; Nejat şimdi düzgün olan yakasını yeniden düzeltiyor. Gözü kapıda, kaçış yolunu ezberler gibi.', 'nejat_sikisti'],
      [N, 'Mahzende ona bir sigara vermiştin. Nejat çekmeceden bir paket çıkarıp sana uzatıyor; bir borç ödüyormuş gibi, faiziyle.', 'nejat_yumusak'],
      [N, 'Mahzendeki sandıkları gördüğünü biliyor. Gözü durmadan pencereye, iskeleye, Eski Ambar’ın karanlık çatısına kaçıyor.', 'mavi_korfez_gordu'],
      [N, 'Kumar masasının üstündeki duvarda eski bir fotoğraf asılı: sahnede beyaz bir kürkle Mualla Hanım, ön masada elinde kehribar tespihle genç bir Hüsnü Reis, arka masada genç bir Kadir. İkisi de alkışlıyor; o günlerde aynı şeye alkış tutabiliyorlarmış.'],
      ['nejat', 'O gece ben on dört yaşındaydım. Halamın kürkünü vestiyere ben taşıdım. Bu gazinonun son güzel gecesiydi. Ertesi yıl masa devrildi, müşteri çekildi, her şey bitti.'],
      ['nejat', 'Ben bu gece o geceyi geri getirmek istedim, anlıyor musun? Plak, karanlık, şarkı. Herkesin içi yumuşasın, iki aile el sıkışsın, gazino yeniden dolsun. Aptal gibi.'],
      ['nejat', 'Ben şalteri indirdim, evet. Bir sürpriz için. Ama tespihe dokunmadım. Yemin ederim, karanlıkta masaya yaklaşmadım bile. Ben pikabın başındaydım.'],
      [N, 'Mahzende yakasına yapışmıştın ve şimdi Nejat, masanın arkasında senden olabildiğince uzak duruyor. Korkusu bir duvar gibi aranızda; peki duvarın ardında ne var?', 'nejat_sikisti'],
      [N, 'Mahzende onu dinlemiştin. Nejat şimdi seni eski bir müşteriymiş gibi karşılıyor; yorgun, minnettar ve biraz da utanmış.', 'nejat_yumusak'],
      [N, 'Masanın sağ çekmecesi tam kapanmamış, arasından mavi mühürlü kâğıtların köşesi görünüyor. Nejat çok doğal bir şekilde elini çekmecenin üstüne koyuyor; fazla doğal, tıpkı kötü bir oyuncunun doğallığı gibi.'],
      [N, 'Nejat sana bir şey söylemek istiyor; ağzı açılıp kapanıyor. Sonra gözü odanın köşesindeki boş askıya gidiyor, kendi ceketi orada değil, aşağıda, herkesinki gibi vestiyerde.'],
      [N, 'Pencerenin dışında deniz kararmış, iskeledeki tek lamba rüzgârda sallanıyor. Ezana dört saatten biraz fazla var ve o “biraz” her dakika biraz daha eriyor.'],
      [N, 'Leyla Nejat’a değil odaya bakıyor; Nejat her konuştuğunda tavana, sallanan lambaya kayan gözlerini izliyor. Bir yalanın nasıl dinleneceğini biliyor, belli ki evde bolca pratik yapmış.', 'kefil_leyla'],
      [N, 'Rüstem kapının pervazına yaslanmış, Nejat’a bakıyor, Nejat da ona. Uzun bir bakış bu; sonunda gözlerini indiren Nejat oluyor.', 'rustem_yaninda'],
      [N, 'Nejat’ın parmakları çekmecenin kenarında tıkırdıyor, sanki kendi içinden bir mors alfabesiyle yardım istiyor. Onu nasıl konuşturacaksın?']],
      ipucu: 'Bu adamın korkusu bir kapı. O kapıyı kırarsan arkasındakini görürsün; anahtarla açarsan, arkasındaki sana kendisi gelir.',
      choices: [
        { t: 'Çekmeceyi açıp kâğıtları masaya dök', to: 'b3r', set: 'nejat_acti', delil: 'nejat_borc', guven: { sahin: +1 } },
        { t: 'Blöf: “Şalteri indirdiğini gören var. Kimin için yaptığını da söyledi.”', to: 'b3r', set: 'nejat_blof', delil: 'nejat_borc', guven: { kadir: +1 } },
        { t: '“Sen bu işin aleti oldun Nejat. Seni kimseye vermeyeceğim.”', to: 'b3r', set: 'nejat_korundu', guven: { sahin: -1, kadir: +1 } }] },

    // ---------- Vestiyer ----------
    b3r: { set: 'gazino_ust', on: ['nejat'], lines: [
      [N, 'Kâğıtlar yeşil çuhanın üstüne yayılıyor: altı senet. Her birinin altında Nejat’ın titrek imzası, her birinin üstünde aynı alacaklının adı var: Tahsin.', 'nejat_acti'],
      [N, 'En altta gazinonun tapusu duruyor, köşesinde mavi bir rehin mührüyle. Bu bina artık Nejat’ın değil; Nejat yalnızca içinde oturan bir kiracı gibi.', 'nejat_acti'],
      ['nejat', 'Tahsin Bey dedi ki, ben öksürünce indir, plak çalsın. Borcundan düşerim dedi. Bir şalter, bir plak. Bu kadar dedi. Bu kadar sandım.', 'nejat_acti'],
      [N, 'Nejat’ın yüzü bembeyaz oluyor ve “Kim gördü?” diye fısıldıyor. Cevap vermiyorsun; bu odada susmak, söylemekten daha çok korkutuyor.', 'nejat_blof'],
      ['nejat', 'Tahsin Bey! Tahsin Bey istedi. Borcum var ona, gazino rehin, ne yapacaktım? Çekmecede senetler. Bak, al, bak. Ama benim adımı verme.', 'nejat_blof'],
      [N, 'Nejat çekmeceyi kendi eliyle açıyor: senetler, tapunun rehin kâğıdı ve hepsinin üstünde Tahsin’in adı. Eli titriyor ama gözü artık kapıda değil, sende.', 'nejat_blof'],
      [N, 'Nejat bir süre sana bakıyor, sonra ağlamaya başlıyor; sessizce, omuzları sarsılmadan, yalnızca gözlerinden. Kırk yıllık bir gazinonun son sahibi, kendi mekânında bir misafir gibi ağlıyor.', 'nejat_korundu'],
      ['nejat', 'Kimin aleti olduğumu sormadın. Sormadığın için söyleyeyim mi? Söylemeyeyim. Ama sana bir şey söyleyeyim: Saniye’ye git. Saniye her şeyi yazar. Kırk yıldır.', 'nejat_korundu']],
      next: 'b4' },

    b4: { set: 'gazino', on: ['saniye', 'leyla?kefil_leyla', 'rustem?rustem_yaninda'], lines: [
      [N, 'Vestiyere iniyorsun: dar tezgâh, numaralı askılar, kareli defter. Saniye Hanım hâlâ orada, gözlüğünü ipinden tutmuş, camlarını hırkasının ucuyla siliyor.'],
      [N, 'Çekmece kilitli, anahtar yakasının içinde, zincirde. Seni görünce hırkasının yakasını kapatıyor; anahtarın kendisinden önce yakası savunmaya geçiyor.'],
      [N, 'Tezgâhın üstünde bir fincan çay, yanında bir kesme şeker duruyor. Saniye Hanım çayını şekersiz içer ama şekeri hep yanında tutar ve hiç atmaz; belki kırk bir yıldır aynı şekerdir.'],
      ['saniye', 'Biliyordum geleceğini evladım. Herkes buraya gelir sonunda. Paltosunu almaya, şapkasını almaya. Sen de ceketini almaya gelmedin ama.'],
      ['saniye', 'Kırk bir yıl. Bu tezgâhta kırk bir yıl. Bir askı karışmadı. Mualla Hanım’ın kürkü on bir numarada dururdu, kırk bir yıl on bir numarada durdu. Bu gece benim askılarım karıştı.'],
      [N, 'Rüstem arkanda öksürüyor. Saniye Hanım’ın gözü bir an ona kayıp çabucak tezgâha iniyor ve ağzı ince bir çizgiye dönüyor.', 'rustem_yaninda'],
      [N, 'Leyla tezgâha yaslanıyor. Saniye Hanım’ın gözü Leyla’nın kulağındaki tek küpeye gidiyor; bir şey hatırlıyor gibi, ama hatırladığını söylemiyor.', 'kefil_leyla'],
      [N, 'Tezgâhın arkasındaki askılara bakıyorsun; on dört numara boş. Ceketin şimdi salonda, masanın üstünde, iki ailenin ortasında bir delil gibi yatıyor.'],
      [N, 'On bir numarada eski, sararmış bir kâğıt etiket var, üstünde silik bir kurşun kalemle “M. H.” yazıyor. Askı boş ama kırk bir yıldır kimse oraya tek bir şey asmamış.'],
      ['saniye', 'Defterime yazdığım her şey doğrudur. Ama defterimi herkese açmam. Defter bir vestiyerin namusudur.'],
      [N, 'Yakasının içindeki zincire dokunuyor; anahtar orada, o da biliyor senin bildiğini. Nasıl isteyeceksin?']],
      ipucu: 'Kırk bir yıldır tek bir askıyı karıştırmamış biri, neye değer verir? Para mı, saygı mı, yoksa doğru mu?',
      choices: [
        { t: 'Tezgâhın önüne bir tabure çek, otur: “Mualla Hanım’ın kürkünü anlatın bana.”', to: 'b4r', set: 'saniye_nazik', delil: 'vestiyer_defteri', guven: { kadir: -1 } },
        { t: 'Cüzdanını çıkar, tezgâhın üstüne bir tomar para bırak', to: 'b4r', set: 'saniye_para', guven: { sahin: +1 } },
        { t: '“Saniye Hanım, ezanda beni teslim edecekler. Ceketimi kim aldı?”', to: 'b4r', set: 'saniye_dert', delil: 'vestiyer_defteri', guven: { leyla: +1 } }] },

    // ---------- Arka sokak: Rüstem'in teklifi ----------
    b4r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Tabureyi çekip tezgâhın önüne oturuyorsun; bir müşteri gibi değil, bir torun gibi. Saniye Hanım gözlüğünü takıp seni ilk kez iyice görüyor.', 'saniye_nazik'],
      [N, 'Saniye Hanım bir an sana bakıyor ve gözlerinin içi gülüyor. Kırk yıldır kimse ona kürkü sormamış; demek ki doğru kapıyı çaldın.', 'saniye_nazik'],
      ['saniye', 'Kar beyazdı. Tilki değil, kakım. Yakası kendi kendine kalkardı. Mualla Hanım her gece askıya kendi asardı, bana bırakmazdı. Bir tek o gece bıraktı, son gece.', 'saniye_nazik'],
      [N, 'Konuşurken yakasından zinciri çıkarıp çekmeceyi açıyor ve defteri önüne koyuyor. Anlatmaya devam ederken parmağıyla bir satırı gösteriyor; sanki kürkü anlatıyor da defter tesadüfen açılmış gibi.', 'saniye_nazik'],
      [N, 'Saniye Hanım paraya, sonra sana, sonra yeniden paraya bakıyor. Parmağının ucuyla tomarı tezgâhın kenarına, sana doğru geri itiyor.', 'saniye_para'],
      ['saniye', 'Kırk bir yıldır bu tezgâha para bırakan çok oldu evladım. Bahşiş başka, bu başka. Defterim satılık değil. On dört numarayı biri aldı. Adını yazdım. Sana göstermem.', 'saniye_para'],
      [N, 'Çekmece kilitli kalıyor, para cebine geri dönüyor. Ve nedense her zamankinden ağır geliyor.', 'saniye_para'],
      [N, 'Saniye Hanım’ın eli zincire gidip bir an duruyor, sonra çekmeceyi açıyor. “Teslim mi?” diyor. “Kırk bir yıl önce Mualla Hanım’ı da böyle bir gece kapıdan götürdüler. Bir daha gelmedi.”', 'saniye_dert'],
      [N, 'Defter açık: kareli sayfa, kurşun kalem, dümdüz bir yazı. “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı, cebinden sigara alacakmış. 00.25: geri astı. Yakasını içe kıvırmış.”', 'delil_vestiyer_defteri'],
      [N, 'Yakasını içe kıvırmış; masaya getirdiklerinde ceketinin yakası tam da öyleydi. Üstelik sen sigara içmezsin ve o cepte hiç sigara olmadı.', 'delil_vestiyer_defteri'],
      [N, 'Saniye Hanım defteri kapatıyor. “Bunu ben söylemedim” diyor, “defter söyledi. Defter yalan söylemez; ben söylesem belki söylerdim.”', 'delil_vestiyer_defteri']],
      next: 'b5' },

    b5: { set: 'sokak', mood: 'gece', on: ['rustem'], lines: [
      [N, 'Arka kapıdan sokağa çıkıyorsun: ıslak taşlar, sarı lamba, yokuşun dibinde iskelenin ışıkları. Bir saat önce burada iki gölge görmüştün; şimdi yalnızca kendi gölgen var ve o da pek konuşkan değil.'],
      [N, 'Sonra ikinci gölge geliyor. Rüstem kapıyı arkasından kapatıp sırtını kapıya yaslıyor; artık kimse içeri giremez, kimse dışarı çıkamaz.'],
      [N, 'Leyla içeride kaldı; Rüstem “Hanımefendi biraz dinlensin” deyip kapıyı nazikçe yüzüne kapattı. Şimdi ikiniz yalnızsınız ve bu yalnızlığın kimin işine yaradığı belli.', 'kefil_leyla'],
      [N, 'Rüstem’in yanında yürüdüğün her dakika saatinin tik taklarını duydun. Şimdi kapıyı arkanızdan kapatıyor ve saat bir anlığına duruyor gibi; bu gece sana kefil olan, şimdi seninle pazarlık ediyor.', 'rustem_yaninda'],
      [N, 'Peşindeki adam köşede, bir duvarın dibinde sigara yakıyor. Rüstem ona bir şey fısıldamış olmalı, çünkü adam sırtını size dönmüş, birden manzaraya meraklı olmuş.', 'yalniz'],
      ['rustem', 'Kuzum. Konuşalım. Sen ve ben. Akıllı iki insan gibi.'],
      [N, 'Sesi bu sefer gülmüyor; gözleri sokağın iki ucunu tarayıp sana dönüyor. Şakası bittiğinde Rüstem’in yüzü dayısının yüzüne benziyor ve bunu ilk kez fark ediyorsun.'],
      [N, 'Bir nane şekeri açıp sana uzatıyor; almıyorsun, o da omuz silkip kendi ağzına atıyor. Reddedilmek Rüstem’in iştahını hiç kesmez.'],
      ['rustem', 'Defteri gördün. Biliyorum. Saniye kadın kırk yıldır her şeyi yazar; ben de aptal değilim. Evet, ceketini aldım. Taneyi ben koydum.', 'delil_vestiyer_defteri'],
      ['rustem', 'Saniye kadın sana bir şey göstermedi, biliyorum. Göstermez. Ama sen de aptal değilsin. Ne düşündüğünü biliyorum.', '!delil_vestiyer_defteri'],
      [N, 'Rüstem sokak lambasının altına geçiyor ve sarı ışıkta yüzü hem daha genç hem daha yorgun görünüyor. Küçükken bu sokakta top oynardınız; o zaman da kaybedince kuralları değiştirirdi.'],
      ['rustem', 'Bu iş tespihten büyük kuzum. Bir tespih için kimse barış bozmaz. Bunun arkasında para var. Senin hayatın boyunca görmediğin kadar para.'],
      ['rustem', 'Mahzene inen merdivenin başında sana sormuştum, hatırlıyor musun? Dayımdan sonra kim? Sen mi, ben mi? Cevap vermedin. Şimdi veriyorsun.', 'rustem_kapi'],
      ['rustem', 'Dayıma beni sordun. Bu salonda en çok kim kuzum der diye. Akıllıca. Ama akıllı insanlar yalnız kalır kuzum. Ben yalnız kalmanı istemiyorum.', 'rustem_sordu'],
      ['rustem', 'Dayım bitti. Ceviz çeviriyor, eski şarkıları dinliyor. Bu gece rehin kaldı, yarın emekli olur. Sonra ne olacak? Biri bu yokuşu tutmalı.'],
      [N, 'Ceketini açıyor ve belinde, kemerin üstünde bir tabancanın kabzası görünüyor. Çekmiyor, yalnızca görmeni istiyor; sonra ceketini kibarca kapatıyor.'],
      [N, 'Sesi yumuşuyor, bir kardeş sesine dönüyor. On iki yıldır aynı masanın iki ucunda yemek yediniz, bayramlarda aynı eli öptünüz; o el şimdi aşağıda rehin.'],
      ['rustem', 'Bak, sana kötülük yapmak istemedim. Tane senin cebine girdi çünkü senin cebin en güvenli yerdi. Kimse sağ kolun cebinde hırsızlık aramaz sandım. Aradılar. Kader.'],
      ['rustem', 'Benimle ol. Ezanda Nejat’ı veririz. Borcu var, şalteri o indirdi, herkes inanır. Barış imzalanmaz, ama kimse de ölmez. Sen sağ kol kalırsın. Benim sağ kolum.'],
      [N, 'Rüstem elini uzatıyor ve bileğinde altın kasalı eski saat parlıyor. Arka sokakta, alevin ışığında parlayan saat buydu.', 'golge_takip'],
      [N, 'Yokuşun dibinde bir martı bağırıyor, iskelenin ucunda bir motorun ışığı yanıp sönüyor; biri biriyle haberleşiyor gibi. Rüstem dönüp bakmıyor; bakmasına gerek yok, biliyor.'],
      [N, 'Eli havada bekliyor, sabırlı ve sıcak. Ne yapacaksın?']],
      ipucu: 'Bu el sıkışmanın üç anlamı olabilir. Ama hangi anlamı taşıdığını yalnızca sen bileceksin; ezan okunana kadar.',
      choices: [
        { t: 'Elini sık: “Peki. Ezanda Nejat.”', to: 'b6', set: 'rustem_teklif', guven: { kadir: -2 }, toast: 'Bunu Kadir Baba bilmiyor. Henüz.' },
        { t: 'Elini havada bırak: “Ben Kadir Baba’nın sağ koluyum. Seninki değil.”', to: 'b6', set: 'rustem_ret', guven: { kadir: +1 } },
        { t: 'Elini sık ama gözünü ondan ayırma: “Düşüneyim. Ezana kadar.”', to: 'b6', set: 'rustem_oyun', guven: { sahin: -1 } }] },

    // ---------- Salon: Tahsin'in masası ----------
    b6: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'sahin', 'kadir', 'leyla'], lines: [
      [N, 'Rüstem’in eli sıcak ve kuru; sıkıyor ve bırakmıyor. “Akıllı kuzum” diyor, “akıllı”; sonra kapıyı açıp içeri giriyor ve sen arkasından bakarken ne yaptığını düşünüyorsun.', 'rustem_teklif'],
      [N, 'Rüstem’in eli havada bir süre daha kalıp iniyor; gülümsemesi yüzünde donuyor, sonra yavaşça eriyor. “Yazık kuzum” diyor, “çok yazık” ve içeri giriyor.', 'rustem_ret'],
      [N, 'Elini sıkıyorsun. Rüstem gözlerinin içinde bir şey arıyor ve bulamıyor; ya da bulduğunu sanıyor. “Ezana kadar” diyor, “bir dakika bile geçme.”', 'rustem_oyun'],
      [N, 'Sokakta bir süre yalnız kalıyorsun, elin cebinde Kadir Baba’nın cevizinde. Çevirmeyi deniyorsun ama tek ceviz dönmüyor; Kadir Baba bu konuda da haklıymış.'],
      [N, 'Kapının kolunu tutuyorsun. İçeride iki aile, bir rehin ve boş bir mendil, dışarıda deniz; hangisi daha soğuk, karar veremiyorsun.'],
      [N, 'Salona dönüyorsun; saat ikiye on var ve masa bir mahkeme salonuna dönmüş. Kadir Baba bir uçta, Şahin Reis öbür uçta, aralarında boş lacivert mendil, gümüş imame ve bir kehribar tane.'],
      [N, 'Kadir Baba’nın önündeki çay soğumuş, tek cevizi avucunda dönmüyor. Rehin olmak ona hiç yakışmıyor, ama o yine de inatla yakıştırmaya çalışıyor.'],
      [N, 'Tahsin bir hesap defteri açmış, bir şeyler yazıyor; belki barışın hesabını, belki savaşın. Purosu ağzında, ısırılmış ucu ıslak.'],
      [N, 'Leyla masanın kenarında, babasının arkasında; seni görünce bir an doğruluyor. Sonra gözünü amcasının yeleğine, yeleğin zincirine, zincirdeki gümüş makasa çeviriyor ve yine sana dönüyor.'],
      [N, 'Leyla bu gece masanın altında ipin ucuna bakıp “makas” demişti. Şimdi aynı kelimeyi bakışıyla bir daha söylüyor.', 'leyla_ortak'],
      [N, 'Rüstem masaya yaklaşıp dayısının omzunun üstünden bir şey fısıldıyor ve Kadir Baba başını hafifçe sallıyor. Rüstem doğrulurken sana bir bakış atıyor: anlaştık, değil mi?', 'rustem_teklif'],
      [N, 'Rüstem salonun öbür ucunda, kapının yanında duruyor ve sana bakmıyor. Bir daha hiç bakmayacakmış gibi bakmıyor.', 'rustem_ret'],
      [N, 'Rüstem Tahsin’in arkasından geçerken eğilip yere düşen kalemini alıyor ve ona uzatıyor; Tahsin almadan önce bir an duraksıyor. İki aileden iki adam arasında bu kadar küçük bir nezaket, bu gece fazla büyük görünüyor.', 'rustem_oyun'],
      [N, 'Senedin sayfaları hâlâ masada. Yedinci maddedeki “ertesi sabah” kelimesinin üstünde o küçük mürekkep lekesi duruyor; kâtibin eli tam orada titremişti, peki neden orada?', 'senet_okudu'],
      [N, 'Ambarın kâğıtlarını sormuştun ve Tahsin “Hesap ortada” demişti. Şimdi defterine bir şeyler yazıyor; hesap gerçekten ortada mı, yoksa onun defterinde mi?', 'ambar_soru'],
      [N, 'Kadir Baba’ya Tahsin’in adını vermiştin, o da kanıtsız ağzına alma demişti. Şimdi Tahsin karşında ve sen hâlâ kanıtsızsın.', 'supheli_tahsin'],
      [N, 'Tahsin’in purosu yirmi yıldır bir kere bile yanmadı. Peki o puro makası yirmi yılda kaç puro kesti, ve puro dışında başka neler?'],
      ['tahsin', 'Döndün. Hırsızı buldun mu evladım? Yoksa hırsız seni mi buldu?'],
      ['sahin', 'Tahsin. Sus. Bırak konuşsun.'],
      [N, 'Tahsin susuyor, gözlüğünü çıkarıp siliyor. Gözlüksüz yüzü bir an çok yorgun, çok yaşlı görünüyor; sonra gözlüğü yeniden takıyor ve yüzü yine kâtip yüzüne dönüyor.'],
      [N, 'Nejat’ın senetleri masada değil, senin cebinde. Ama Tahsin’in adı hepsinin üstünde ve şimdi yüzüne bakarken o adı aklından çıkaramıyorsun.', 'delil_nejat_borc'],
      [N, 'Makas zincirinde, Tahsin’in yeleğinin ön cebinde sallanıyor; gümüş, küçük, parlak. Ona nasıl yaklaşacaksın?']],
      ipucu: 'Bir şeyi görmek için onu istemek gerekir. Ama kimin istediği, kimin kızacağını belirler.',
      choices: [
        { t: 'Tahsin’e dön: “Purunuzu ben keseyim mi Tahsin Bey? Makasınızı verin.”', to: 'b7', set: 'makas_acik', delil: 'puro_makasi', guven: { sahin: -1 } },
        { t: 'Leyla’ya fısılda: “Amcandan makasını iste. Sana hayır demez.”', to: 'b7', set: 'makas_leyla', delil: 'puro_makasi', guven: { leyla: +1 }, if: 'leyla>=3' },
        { t: 'Makası bırak. Şahin Reis’e dön: “Nejat’ın borcu çok. Şalteri o indirdi.”', to: 'b7', set: 'nejat_suclandi', guven: { sahin: +1 } }] },

    // ---------- Sahne önü: boş kafes, Leyla ----------
    b7: { set: 'gazino', on: ['leyla', 'tahsin'], lines: [
      [N, 'Tahsin bir an donuyor, sonra yavaşça ve kibarca gülümsüyor. Zincirden makası çözüp sana uzatıyor.', 'makas_acik'],
      ['tahsin', 'Buyur. Yirmi yıldır kimse benden bunu istemedi. Kes bakalım puromu. Yakmayacağım ama kes.', 'makas_acik'],
      [N, 'Şahin Reis’in yüzü kararıyor. Kardeşinin makasını istemek, herkesin önünde kardeşinin cebini aramak gibi bir şey.', 'makas_acik'],
      [N, 'Leyla yavaşça amcasının yanına geçip elini omzuna koyuyor: “Amca, makasını bir verir misin? Tırnağım kırıldı.” Tahsin gözlüğünün üstünden yeğenine bakıyor ve hayır diyemiyor; dünyanın en sert kâtibi de yeğenine yenik düşer.', 'makas_leyla'],
      [N, 'Leyla makası alıp tırnağının kenarına götürüyor, sonra durup ağzına bakıyor. Gözleri sana kalkıyor, avucunu açıyor ve makas şimdi senin avucunda.', 'makas_leyla'],
      [N, 'Makası avucunda çeviriyorsun; ağzı jilet gibi keskin. İki bıçağın birleştiği yerde, metalin içine sıkışmış, saç kadar ince, bal rengi bir lif var: ipek.', 'delil_puro_makasi'],
      [N, 'Tahsin’in elleri masanın üstünde kıpırdamıyor, gözlüğünün arkasındaki gözleri makasta. Hiçbir şey söylemiyor; ömründe hiç susmadığı kadar susuyor.', 'delil_puro_makasi'],
      [N, 'Makası geri veriyorsun. Tahsin onu zincirine takarken ellerinin titremesi neredeyse görünmüyor; neredeyse.', 'delil_puro_makasi'],
      [N, 'Şahin Reis “Nejat” diyor yavaşça, adı ağzında tartar gibi. Tahsin bir şey demiyor, defterine bir satır daha yazıyor; Leyla ise sana hayal kırıklığıyla bakıyor.', 'nejat_suclandi'],
      [N, 'Kadir Baba, makas isteyen sağ koluna bakıyor. Gözünde bir şey parlıyor; korku mu, gurur mu, ayırt edemiyorsun.', 'makas_acik'],
      [N, 'Kadir Baba ne olduğunu görmedi; bu masada Leyla’nın kırık tırnağı dışında hiçbir şey olmadı. Ama Şahin Reis kızına uzun, çok uzun bakıyor.', 'makas_leyla'],
      [N, 'Sahnenin önüne yürüyorsun. Cevdet’in kafesi hâlâ örtülü, örtünün altından kanat sesleri geliyor.'],
      [N, 'Örtüyü kaldırdığında Cevdet’i tünekte, tüyleri kabarık buluyorsun. Yem kabı devrilmiş, tohumlar kafesin tabanına saçılmış ve içinde ne tane var ne ip.'],
      [N, 'Tüneğin altında, tohumların arasında hiçbir şey yok. Ama kafesin tavanında bir tel eğilmiş; sanki bir şey o telin arasından zorla geçirilmiş gibi.'],
      [N, 'Bir saat önce kabın dibinde kehribar kırıntıları vardı, şimdi yoklar. Ya biri kabı boşaltmış, ya da biri içindekini almış.', 'kafese_bakti'],
      [N, 'Kafes kapısının mandalı yukarıda, açık. Cevdet isterse çıkar; belki çıktı da, belki işini bitirip geri döndü.'],
      [N, 'Cevdet seni görünce başını sallayıp “Hoş geldin” diyor. Sonra kanadını açıyor, sanki kafesin üstünü, karanlık sahne tavanını gösteriyormuş gibi.', 'cevdet_dost'],
      [N, 'Salonun arkasında Rüstem duruyor ve senin baktığın yere, kafese bakıyor. Yüzünde hesabı tutmayan bir adamın ifadesi var; sonra dönüp gidiyor.'],
      [N, 'Leyla yanına gelip kafesin önünde duruyor. Cevdet onu görünce tüylerini indiriyor ve bir notayı ıslıkla çalıyor; kehribar gecesinin, plağın şarkısını.'],
      ['leyla', 'Dedem bu şarkıyı sabahlara kadar dinlerdi. Annem ölünce ben de dinledim. Cevdet’e ben öğretmedim ama, o zaten biliyordu. Kırk yıldır biliyor.'],
      [N, 'Leyla paltosunun cebinden senin gümüş çakmağını çıkarıp avucunda çeviriyor. “Hâlâ yakmadım” diyor. “Yakmayacağım galiba. Geri vermeyeceğim de.”', 'cakmak_leylada'],
      [N, 'Leyla çakmağı yakmayı bir kere deniyor; kıvılcım çıkıyor ama alev çıkmıyor. Gülüyor: “Senin gibi. Kolay yanmıyor.”', 'cakmak_leylada'],
      [N, 'Leyla parmaklıklara uzanıp Cevdet’in başını kaşıyor ve papağan gözlerini kapatıyor. Sonra Cevdet gagasını Leyla’nın tek küpesine uzatıyor; Leyla başını geri çekip gülüyor: “Öbürünü de mi istiyorsun hırsız?”'],
      [N, 'Leyla kafese doğru eğilip şarkının ikinci dizesini mırıldanıyor, sonra durup sana dönüyor.'],
      [N, 'Şarkının en yüksek yerinde Leyla’nın sesi bir çocuğun sesi gibi inceliyor. Salonun öbür ucunda Şahin Reis başını kaldırıyor; kızının sesini tanıyor ama bir şey demiyor.'],
      ['leyla', 'Sen biliyor musun devamını? Kehribar gecelerde, bir tane düştü yere. Sonrası?'],
      [N, 'Aranızda yalnızca bir adım var; salonun öbür ucunda ise iki aile, iki masa ve bir rehin. Ne yapacaksın?']],
      ipucu: 'Bu kadın sana bir şarkının devamını soruyor; aslında başka bir şeyin devamını soruyor. Ona ne verirsen, ezanda o sana geri döner.',
      choices: [
        { t: 'Şarkının devamını alçak sesle söyle: “...kimse eğilip almadı, kaldı orada sabaha.”', to: 'b8', set: 'leyla_sarki', guven: { leyla: +1 } },
        { t: '“Leyla, ceketimi Rüstem almış. Taneyi o koymuş. Sana söylemem gerek.”', to: 'b8', set: 'leyla_biliyor', guven: { leyla: +1, kadir: -1 } },
        { t: 'Bir adım geri çekil: “Şarkı bilmem. Ezana kadar işim var.”', to: 'b8', set: 'leyla_geri', guven: { kadir: +1, leyla: -1 } }] },

    // ---------- Üst kat: Kadir Baba'nın sınavı ----------
    b8: { set: 'gazino_ust', on: ['kadir'], lines: [
      [N, 'Cevdet ikinizin arasında başını bir o yana bir bu yana çevirip şarkının yeni dizesini dinliyor. Sonra tek bir kelimeyi, çok yumuşak bir sesle tekrarlıyor: “Sabaha.”', 'leyla_sarki'],
      [N, 'Leyla ilk kez gerçekten gülümsüyor: “Bunu uydurdun. Ama güzel uydurdun.” Kafesin parmaklıklarının üstünde elini bir an senin elinin üstüne koyuyor ve Cevdet ikinizi bir şaperon ciddiyetiyle izliyor.', 'leyla_sarki'],
      [N, 'Leyla’nın yüzündeki renk çekiliyor ve yalnızca “Rüstem” diyor. Gözleri salona, amcasına kayıyor; aklından geçeni okuyamıyorsun ama korktuğu belli, senin için mi kendisi için mi, orası belli değil.', 'leyla_biliyor'],
      ['leyla', 'Bunu bana söylemen... Kadir Baba bilse seni... Neyse. Söyledin. Ben de duydum. Şimdi ikimiz biliyoruz.', 'leyla_biliyor'],
      [N, 'Leyla başını sallayıp kafesin örtüsünü yeniden çekiyor: “Haklısın. İşin var.” Sesinde hiçbir şey yok ve bu hiçbir şey, her şeyden daha kötü.', 'leyla_geri'],
      [N, 'Merdivenin başından biri sesleniyor; Kadir Baba seni istiyor. Şahin Reis on dakika izin vermiş, ne de olsa rehinin bile on dakikası olur.'],
      [N, 'Kadir Baba bu sefer pencerenin önünde değil, yeşil çuhalı masaya oturmuş. Önünde kapalı bir iskambil destesi, elinde tek bir ceviz.'],
      ['kadir', 'Otur {evlat}.'],
      [N, 'Oturuyorsun. On iki yılda Kadir Baba’nın karşısında ilk kez oturuyorsun; hep arkasında durdun ve şimdi sandalye bile sana yabancı geliyor.'],
      [N, 'Masanın üstünde senin bıraktığın cevizin eşi duruyor ve Kadir Baba ona dokunmuyor. Tek ceviz dönmez; Kadir Baba’nın elleri bu gece ilk kez boş.'],
      ['kadir', 'Bir saattir orada oturuyorum. Rehin olmak neymiş, öğrendim. İnsan kendi masasında misafir oluyor. Kendi çayı soğuyor, kendi sözü dinlenmiyor.'],
      ['kadir', 'Rüstem bana geldi. Dedi ki, sağ kolum karşı tarafın kızıyla fısıldaşıyor. Dedi ki, ezan okunmadan o kızla bu şehirden gidecek. Tane de o yüzden cebindeymiş. Kaçmadan önce bir hatıra.'],
      [N, 'Kadir Baba bunu söylerken sesi değişmiyor, cevizi çevirmiyor. Gözlerini senin gözlerinden bir an bile ayırmıyor.'],
      [N, 'Bir an susup parmağını kapalı destenin üstüne koyuyor, ama kâğıdı çevirmiyor.'],
      ['kadir', 'Rüstem yedi yaşındayken babası öldü. Annesi bana getirdi, eşikte bıraktı. “Bu senin” dedi. O gün bugündür benim. Sen on iki yıl önce geldin. Sen de benimsin. Ama başka türlü.'],
      ['kadir', 'Ben Rüstem’e inanmadım. Ama inanmadığımı ona söylemedim. Sana da söylemeyeceğim. Sen bana söyleyeceksin.'],
      [N, 'Kadir Baba elini yeleğinin cebine sokup bir anahtarlık çıkarıyor ve masaya koyuyor. Yirmi anahtar; her biri bir kapı, bir kasa, bir hatıra.'],
      [N, 'Halkadaki anahtarları tek tek çeviriyor: evin, yazıhanenin, arabanın, bir kasanın. Her birinde parmağı bir an duruyor ve bir tanesinin yerinde boşluk var; halkanın o kısmı parlak, aşınmamış.'],
      ['kadir', 'Bir şey daha. Ambarın anahtarı burada değil. Yirmi yıldır bu halkada taşıdım. Akşam evden çıkarken vardı. Şimdi yok. Bu gece benim cebime kim girebilir {evlat}? Sen. Bir de...'],
      [N, 'Cümleyi bitirmiyor; bitirmesine gerek yok. Bu gece Kadir Baba’nın ceketine en çok yaklaşan iki kişi var: biri sensin, öbürü merdivenleri onunla çıkan, kolunu omzuna atan, ona “dayı” diyen.'],
      [N, 'Kadir Baba tek cevizi masanın üstüne, senin önüne koyuyor. Sende bir tane vardı, şimdi iki tane oldu ve ikisi de senin önünde duruyor.'],
      [N, 'Masanın altında dizin titriyor. Kadir Baba görmüyor; ya da görüyor ve görmemiş gibi yapıyor, on iki yıldır ikinizin de çok iyi bildiği bir oyunla.'],
      ['kadir', 'Bana ne söyleyeceksin?']],
      ipucu: 'Kadir Baba sana bir soru soruyor ama asıl sınadığı şey cevabın değil. Doğruyu söylemek ile sadık kalmak bu gece aynı şey olmayabilir.',
      choices: [
        { t: '“Baba. Ceketimi Rüstem aldı. Ambarın anahtarı da onda.”', to: 'b8r', set: 'kadire_rustem', guven: { kadir: -1 }, toast: 'Kadir Baba’nın yüzü taşa döndü.' },
        { t: 'Cevizleri ona geri it: “Ben senin sağ kolunum. Gerisini ezanda görürsün.”', to: 'b8r', set: 'yemin', guven: { kadir: +1 } },
        { t: '“Leyla bu işte yok Baba. Onun adını kimse ağzına almasın.”', to: 'b8r', set: 'leyla_savundu', guven: { leyla: +1, kadir: -1 } }] },

    // ---------- Eski Ambar ----------
    // ---------- Yokuş: Kadir Baba'nın cevabı, Leyla ----------
    b8r: { set: 'gazino_ust', on: ['kadir'], lines: [
      [N, 'Kadir Baba bir süre hiçbir şey demiyor, sonra gözlerini kapatıyor. “Kendi kanım” diyor, “kendi kız kardeşimin oğlu”; gözlerini açtığında karşında başka bir adam oturuyor.', 'kadire_rustem'],
      ['kadir', 'Kanıtın varsa getir. Kanıtın yoksa bir daha onun adını ağzına alma. Rüstem benim kanım. Sen benim seçimim. Kanla seçim arasında kalırsam, hangisini seçerim, ben de bilmiyorum.', 'kadire_rustem'],
      [N, 'Kadir Baba cevizlerden birini geri alıyor, öbürünü senin önünde bırakıyor. Tek kelime etmeden.', 'yemin'],
      ['kadir', 'İyi. Ezanda görürüm. Ama bil ki ezanda göreceğim şey ya bir hırsız olacak ya bir evlat. Arası yok.', 'yemin'],
      [N, 'Kadir Baba uzun uzun sana bakıyor: “Demek öyle. Bir kızın adı için kendi babana yüz çevirdin.” Cevizlerini alıp kalkıyor, biri hâlâ sende ama onu istemiyor.', 'leyla_savundu']],
      next: 'b8b' },

    b8b: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Merdivenden inerken saat üçe çeyrek var; ezana üç saat. Arka kapının önünde denizden gelen soğuk, yosun ve mazot kokulu bir rüzgâr esiyor.'],
      [N, 'Arka kapıdan çıkıp yokuştan aşağı, iskeleye, Eski Ambar’a iniyorsun. Bu yokuşu binlerce kez indin ama hiç bu kadar uzun gelmemişti.'],
      [N, 'Leyla arka kapının önünde bekliyor; kefilin o ve seni bırakmıyor. Paltosunun yakası kalkık, elleri ceplerinde, sanki sabaha kadar beklemeye hazırmış gibi.', 'kefil_leyla'],
      [N, 'Yokuşun ortasında arkandan topuk sesleri geliyor; Leyla, yapayalnız. “Rüstem seni izliyor” diyor nefes nefese, “ben de seni izliyorum. Benimki daha iyi niyetli.”', '!kefil_leyla'],
      [N, 'Yokuş dik ve ıslak, sokak lambaları birer birer arkanızda kalıyor. Aşağıda deniz siyah, ambarın çatısı ise denizden de siyah.'],
      [N, 'Leyla bir süre hiçbir şey söylemeden yanında yürüyor ve adımlarınız aynı anda düşüyor. Bunu fark edince ikiniz de adımınızı değiştiriyorsunuz; yine aynı anda, çünkü inat da bazen bulaşıcıdır.'],
      ['leyla', 'Yirmi yıl önce o masa neden devrildi, biliyor musun? Babam hiç anlatmaz. Annem anlatırdı. Ambar yüzünden. İki dede ambarı birlikte almış. Sonra kâğıtta yalnızca birinin adı çıkmış.'],
      ['leyla', 'Hangisinin adı çıktığını kimse söylemez. Belki ikisinin de çıkmadı. Belki kâğıt hiç olmadı. Ama iki aile yirmi yıl bunun için konuşmadı.'],
      [N, 'Leyla bir duvarın dibine eğiliyor: ıslak, titreyen bir kedi yavrusu. Paltosunun cebinden bir mendil çıkarıp yavrunun üstüne örtüyor, sonra kalkıp yürümeye devam ediyor ve arkasına bakmıyor.'],
      [N, 'Leyla’nın tek küpesi sokak lambasının ışığında bir an parlıyor. Öbür küpe, bu gece kaybolan tespihle aynı salonda kayboldu; aynı salonda kaybolan şeyler acaba aynı yere mi gider?'],
      ['leyla', 'Bu gece bittiğinde, hangimiz hangi tarafta olursak olalım, bir şey söyleyeyim mi? Bu yokuşu seninle inmek, yirmi yılın en uzun yokuşu.'],
      [N, 'Cevap vermene kalmadan iskelenin ışıkları önünüze çıkıyor. Ambarın kapısında bir şey parlıyor; zincir mi, kilit mi?']],
      next: 'b9' },

    b9: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Mahzende gördüğün sandıklar aklına geliyor: Mavi Körfez, ambara teslim. Bu yokuşu onlar da senden önce indiler mi?', 'mavi_korfez_gordu'],
      [N, 'Arka sokakta bileğinde saat parlayan bir gölge görmüştün ve o gölge bu yokuştan aşağı inmişti. Şimdi sen de aynı yolu, aynı karanlıkta iniyorsun.', 'golge_takip'],
      [N, 'Eski Ambar denizin kenarında, iskelenin dibinde: taş duvarlar, demir pencereler, yer yer çökmüş bir çatı. Kapısında yirmi yıldır paslı bir zincir ve zincirde iki asma kilit.'],
      [N, 'İki kilit de açık. Zincirin halkalarında taze bir yağ parlıyor; yirmi yıldır açılmayan kapı bu gece birileri tarafından özenle yağlanmış.'],
      [N, 'Zincirin yanında, yerde ince bir yağ şişesi duruyor, etiketinde gazinonun adı yazıyor: Yakamoz. Mahzenden mi geldi?'],
      [N, 'İçeri giriyorsun; yosun, tuz, ıslak tahta ve yeni bir şeyin, talaşın ve boyanın kokusu. Fenerin ışığında üst üste dizilmiş sandıklar beliriyor, üstlerinde mavi harfler: MAVİ KÖRFEZ.'],
      [N, 'Mahzende gördüğün sandıkların aynısı bunlar ve şimdiden buraya taşınmışlar. Kimin izniyle?', 'mavi_korfez_gordu'],
      [N, 'Ambarın köşesinde bir masa, üstünde bir gaz lambası var ve lambanın camı hâlâ sıcak. Birileri bir saat önce buradaydı ve pek de acele etmemiş.'],
      [N, 'Masanın yanında yere atılmış bir izmarit duruyor; ucu ezilmiş, filtresinde nane yeşili bir iz. Yanında da ıslak bir puro ucu; ısırılmış ama yakılmamış.'],
      [N, 'Leyla gaz lambasının fitilini biraz açıyor ve ışık büyüyüp sandıkların gölgelerini duvarlarda uzatıyor. Bir köşede eski bir balıkçı ağı, öbüründe çürümüş bir kayık; ambarın yirmi yıl önceki hâlinden kalan tek şeyler.'],
      [N, 'Masanın üstünde bir dosya var. Leyla açıyor ve sayfaları çevirdikçe yüzü değişiyor.'],
      ['leyla', 'Satış sözleşmesi. Eski Ambar ve iskele. Alıcı Mavi Körfez. Satıcılar iki aile. Babamın imzası var. Bu babamın imzası değil. Babam S harfini böyle yazmaz.'],
      [N, 'Sayfanın altında ikinci imza var: büyük bir K harfi. Gaz lambasının ışığına tutuyorsun; K’nin içi boş, nokta yok.'],
      [N, 'Kadir Baba K harfinin içine her zaman bir nokta koyar. Bu gece masada da koymak için kalemi kaldırmıştı ve ışıklar tam o an sönmüştü.'],
      [N, 'Şahitler hanesinde iki imza daha var. Birini Leyla okuyor, Tahsin; öbürünü sen, Rüstem.'],
      [N, 'Sözleşmenin tarihi üç hafta önce, barış masasının konuşulmaya başladığı hafta. Biri barışın geleceğini duyar duymaz ambarı satmış, çünkü barış gelirse satış ortaya çıkacaktı.'],
      [N, 'Son sayfada bir rakam var. Leyla parmağını rakamın altında gezdirip sıfırları sayıyor, bir kere, bir daha, sonra saymayı bırakıyor; bazı sayılar insanı yorar.'],
      [N, 'Leyla dosyayı masaya bırakırken elleri titriyor. “Amcam” diyor, “amcam ve senin Rüstem’in. İki aile birbirini yerken, onlar ambarı satmış.”'],
      [N, 'Barış imzalansaydı ambarın kâğıtları sabah açılacaktı; yedinci madde. Tespih kayboldu, masa dağıldı, barış imzalanmadı ve kâğıtlar da açılmadı; ne tesadüf.'],
      [N, 'Dışarıda, iskelenin ucunda bir motor sesi, uzakta yokuşun başında araba farları. Zaman az, dosya masada; ne yapacaksın?']],
      ipucu: 'Bu kâğıt bir silah. Kimin elinde durduğu, ezanda kimin tetiği çekeceğini belirler.',
      choices: [
        { t: 'Sözleşmeyi katlayıp ceketinin iç cebine koy', to: 'b10', set: 'sozlesme_sende', delil: ['ambar_sozlesmesi', 'imza_noktasi'], guven: { kadir: +1 } },
        { t: 'Dosyayı Leyla’nın ellerine bırak: “Senin babanın imzası. Sen tut.”', to: 'b10', set: 'sozlesme_leylada', delil: 'ambar_sozlesmesi', guven: { leyla: +1 } },
        { t: 'Her satırı ezberle, dosyayı yerinde bırak; tuzak bozulmasın', to: 'b10', set: 'sozlesme_yerinde', delil: ['ambar_sozlesmesi', 'imza_noktasi'], guven: { sahin: +1 } }] },

    // ---------- İskele: iki aile ----------
    b10: { set: 'iskele', mood: 'gece', on: ['leyla', 'kadir', 'sahin', 'rustem', 'tahsin'], son: true, lines: [
      [N, 'Kâğıt göğsüne yapışıyor; kalbinin üstünde bir yerde, Kadir Baba’nın cevizinin yanında duruyor.', 'sozlesme_sende'],
      [N, 'Leyla dosyayı göğsüne bastırıyor. Tek kulağında annesinin küpesi, kollarının arasında babasının sahte imzası.', 'sozlesme_leylada'],
      [N, 'Dosyayı kapatıp tam bulduğun gibi masaya bırakıyorsun, gaz lambasının camına bile dokunmuyorsun. Tuzak yerinde; kim gelirse bulacak.', 'sozlesme_yerinde'],
      [N, 'Leyla kapıda bir an durup elini senin elinin içine koyuyor; soğuk, ince parmaklar. “Ne olursa olsun” diyor, “bunu ikimiz gördük. Biri inkâr ederse, öbürü hatırlar.”'],
      [N, 'Elini bırakmıyorsun, o da bırakmıyor. Kapının eşiğinde, ambarın karanlığıyla iskelenin karanlığı arasında, iki aileden iki kişi el ele duruyor; belki de yirmi yılda ilk kez.'],
      [N, 'Ambardan çıkıyorsunuz ve ışık yüzüne çarpıyor.'],
      [N, 'İskelenin iki ucunda iki araba var ve farları tam ortada, sizin üstünüzde birleşiyor. Gözlerini kısıyorsun; gölgen arkanda, ambarın duvarında dev gibi uzanıyor.'],
      [N, 'Soldaki arabadan Kadir Baba iniyor; artık rehin değil, ya Şahin Reis bırakmış ya da Kadir Baba izin istemeye gerek görmemiş. Arkasında Rüstem var.'],
      [N, 'Sağdaki arabadan Şahin Reis iniyor, arkasında Tahsin. Gözlüğü farların ışığında bembeyaz, gözleri hiç görünmüyor.'],
      ['rustem', 'Dayı, ben sana söyledim! Kaçıyor! Karşı tarafın kızıyla, ambardan bir şeyler alıp kaçıyor!'],
      ['tahsin', 'Ağabey, kızını kaçırıyor! Ambara girmişler. Sekizinci madde, ağabey. Ambarın kapısını tek başına açan barışı bozmuş sayılır.'],
      [N, 'Kapıyı sen açmadın, kapı açıktı. Ama şimdi kapının önünde duran sensin ve bu semtte kimin nerede durduğu, ne yaptığından daha çok konuşulur.'],
      [N, 'Rüstem kolunu dayısının önüne uzatıyor, onu korur gibi; Tahsin ağabeyinin bir adım arkasında, onun gölgesinde. İki aileden iki adam iki farın içinde duruyor ve birbirlerine hiç bakmıyorlar; bu gece hiç bakmadılar.'],
      [N, 'İki taraftan da adamlar iniyor. Kimse silah çekmiyor, ama kimse elini silahından da çekmiyor.'],
      [N, 'Rüstem’in gözü sende. Sokakta elini sıkmıştın, şimdi seni parmağıyla gösteriyor; hangi sözünü tutacak, sen hangisini tutacaksın?', 'rustem_teklif'],
      [N, 'Rüstem’in gözü sende. Sokakta elini havada bırakmıştın; şimdi onun eli ceketinin içinde duruyor.', 'rustem_ret'],
      [N, 'Rüstem’in gözü sende. “Düşüneyim” demiştin ve şimdi gözleri soruyor: düşündün mü kuzum?', 'rustem_oyun'],
      [N, 'Cebinde iki ceviz var, Kadir Baba’nın elleri ise bomboş.', 'yemin'],
      [N, 'Cebinde bir ceviz var, Kadir Baba’nın avucunda da öbürü. İki ceviz ayrı düştü ve ikisi de dönmüyor.', '!yemin'],
      [N, 'Ceketinin iç cebinde sözleşme duruyor ve kâğıt rüzgârda hışırdıyor gibi geliyor, oysa cebin kapalı. Şimdilik kimse görmüyor; ama herkes görecek.', 'sozlesme_sende'],
      [N, 'Leyla dosyayı paltosunun içine saklamış. Tahsin’in gözü bir an paltoya gidiyor; bir şey mi anladı?', 'sozlesme_leylada'],
      [N, 'Sözleşme arkandaki ambarda, masanın üstünde duruyor. Tahsin’in gözü ambarın aralık kapısına kayıyor; gidip bakmak istiyor ama gidemiyor, çünkü herkes burada.', 'sozlesme_yerinde'],
      ['kadir', '{evlat}. Gel. Yanıma gel.'],
      ['sahin', 'Leyla, kızım, buraya gel. Sen de, Kadir’in sağ kolu. Olduğun yerde kal. Bir adım atma.'],
      [N, 'Şahin Reis’in gözü kızında. Kızının kefil olduğu kişinin yanında durduğunu görüyor; kefil kefil olduğu kişinin yanından ayrılmaz, ama baba da kızını yanında ister.', 'kefil_leyla'],
      [N, 'Leyla’yı buraya kimse göndermedi; kendi geldi, yokuşu kendi indi. Şahin Reis bunu biliyor ve en çok sana affetmeyecek.', '!kefil_leyla'],
      [N, 'Leyla yanında, kolunun koluna değdiğini hissediyorsun. Kıpırdamıyor ve babasına da gitmiyor.'],
      [N, 'Solunda Kadir Baba, sağında Şahin Reis, önünde deniz, arkanda ambar. Yokuşun başında, minarenin şerefesinde bir ışık yanıyor; müezzin ezana hazırlanıyor.'],
      [N, 'Deniz iskelenin ayaklarını dövüyor, bir dalga, bir dalga daha. Kimse konuşmuyor, herkes birinin önce konuşmasını bekliyor; çünkü burada ilk konuşan, ilk ateş eden olacak.'],
      [N, 'Cebinde bir şey ağırlaşıyor: kesik ipiyle birlikte imame. Bu gece masanın altından bir şahit gibi aldığın şey hâlâ seninle.', 'imame_sende'],
      [N, 'İki aile de sana bakıyor ve bir adım atman gerekiyor. Hangi tarafa?']],
      gelecek: 'Gelecek bölümde, sezon finalinde: ezana kırk dakika var. Tespih hâlâ kayıp, sözleşme senin elinde ya da değil, ve iki aileden biri bu sabah iskeleden eksik dönecek. Barış masası son kez kuruluyor.' }
  }
};
