import { N } from '../_ortak.js';

// Barış Masası · Bölüm 2: "Racon"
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
    b1: { set: 'gazino', bolum: 'Bölüm 2 · Racon', mood: 'gergin', on: ['kadir', 'sahin', 'tahsin', 'rustem'], lines: [
      [N, 'Bir kehribar tanesi kaç gram gelir? Bu gece, senin hayatın kadar.'],
      [N, 'Saat biri beş geçiyor. Yakamoz Gazinosu’nun duvar saati yirmi yıldır beş dakika ileri. Kimse düzeltmedi. Bu gece herkes o beş dakikayı geri istiyor.'],
      [N, 'Tane hâlâ Şahin Reis’in iki parmağının arasında. Avizenin ışığında içi yanıyor. Bütün salon ona bakıyor; sen bile.'],
      [N, 'Kadir Baba ayakta. Ağzını açıyor. Ve herkesin beklediğinden çok daha alçak bir sesle konuşuyor.'],
      ['kadir', 'Bu benim evladım Şahin. Cebine ne girdiğini o bilmiyorsa, ben de bilmiyorum. Ben bilmiyorsam, sen hiç bilemezsin.'],
      ['sahin', 'Racon belli Kadir. Barış masasından bir şey kaybolursa hırsız, malı çalınan aileye teslim edilir. Malı çalınan benim. Hırsızın cebinden mal çıktı.'],
      [N, 'Şahin Reis’in iki adamı iki yanına geliyor. Kollarından tutmuyorlar. Henüz. Yalnızca yanında duruyorlar, omuzları omzuna değecek kadar yakın.'],
      [N, 'Leyla babasının arkasında, bir elini sandalyenin arkalığına koymuş. Parmak boğumları beyazlamış. Sana bakıyor, sonra taneye, sonra yine sana. Gözündeki soruyu hâlâ sormuyor.'],
      [N, 'Cevdet’in kafesinin örtüsü yarıya kadar kaymış. Papağan tek gözüyle salonu izliyor. Bu sefer hiçbir şey söylemiyor. Kırk yılda öğrendiği bütün sözleri unutmuş gibi.'],
      [N, 'Kadir Baba’nın adamları da kıpırdıyor. Masanın kenarına dizilen tabancalara kimse uzanmıyor, ama herkes tabancaların nerede olduğunu biliyor.'],
      ['sahin', 'Emanet aldım demiştin. Emanet buymuş demek. Bir tane. Gerisi nerede?', 'blofcu'],
      [N, 'Blöfün şimdi bir itiraf gibi duruyor. Salonda herkes bir saat önce senin ağzından çıkan cümleyi hatırlıyor. Sen bile.', 'blofcu'],
      ['sahin', 'Tespihi ben bulacağım dedin. Buldun. Kendi cebinde.', 'arayan'],
      ['sahin', 'Kapıları sen kilitledin. Anahtarı ver. Hırsızın elinde anahtar durmaz.', 'kapilar'],
      [N, 'Ağır anahtarı cebinden çıkarıp masaya bırakıyorsun. Şahin Reis’in adamı alıp kendi cebine koyuyor. Kendi kilitlediğin kapının ardında, şimdi sen kilitlisin.', 'kapilar'],
      [N, 'Şahin Reis bir an duraksıyor. Gözü önündeki gümüş imameye gidiyor; onu ona sen getirmiştin.', 'imame_sahinde'],
      ['sahin', 'İmameyi bana sen getirdin. Hırsız, çaldığı şeyin şahidini sahibine teslim eder mi? Etmez. Bunu da düşünüyorum. Ama tane senden çıktı.', 'imame_sahinde'],
      [N, 'İç cebinde, Kadir Baba’nın cevizinin yanında, gümüş imame duruyor. Şimdi seni arasalar onu da bulacaklar. Kesik ipiyle birlikte.', 'imame_sende'],
      [N, 'Kafese baktığını herkes gördü. Şimdi herkes, senin tespihi kafeste sakladığını, sonra taneyi kaçırdığını düşünüyor. Bir kuşun yem kabında ne arıyordun?', 'kafese_bakti'],
      [N, 'Rüstem’e “kuzum” diye sormuştun. Şimdi o soru salonda bir yerde asılı duruyor; kimse cevaplamadı. Rüstem sana bakarken gülümsüyor.', 'rustem_sordu'],
      ['tahsin', 'Ağabey. Kimse kimseye el kaldırmasın. Racon kâğıtta yazılı değil ama hepimizin aklında yazılı. Bir yolu vardır.'],
      [N, 'Tahsin gözlüğünü çıkarıp siliyor. Sesi yumuşak, aklı başında, herkesi sakinleştiren bir ses. Bu salonda en sakin adam o.'],
      [N, 'Rüstem kapının yanında, kollarını kavuşturmuş. Sana bakıyor. Gözlerinde acıma var. Ya da acımaya benzeyen başka bir şey.'],
      [N, 'Herkes susuyor. Sözü sana bırakıyorlar. Ne diyeceksin?']],
      ipucu: 'Bu masada söylediğin ilk cümle, iki aileden hangisinin sana sabaha kadar zaman tanıyacağını belirler.',
      choices: [
        { t: '“Bana sabah ezanına kadar süre verin. Gerçek hırsızı bu masaya getireceğim.”', to: 'b2', set: 'mehil', guven: { sahin: +1 } },
        { t: 'Hiçbir şey söyleme. Kadir Baba’ya bak; sözü ona bırak', to: 'b2', set: 'kadire_birakti', guven: { kadir: +1 } },
        { t: '“Tane benden çıktıysa, ceketim de bende değildi. Vestiyere sorun.”', to: 'b2', set: 'vestiyer_dedi', guven: { leyla: +1 } }] },

    b2: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin', 'leyla', 'rustem', 'tahsin'], lines: [
      [N, 'Şahin Reis seni süzüyor. Sonra yüzüğünü bir kere çeviriyor. Bu gece ilk kez.', 'mehil'],
      ['sahin', 'Ezana kadar. Ezan okunduğunda bu masada ya tespih olur ya sen. İkisi birden olursa daha iyi.', 'mehil'],
      [N, 'Kadir Baba sana bakmıyor ama cevizini bir kere döndürüyor. Yalnızca bir kere. Sesi duyuyorsun.', 'kadire_birakti'],
      ['kadir', 'Şahin. Racon dediğin şey, ezanı bekler. Sabaha kadar bu masadan ben kalkmıyorum. Ezana kadar ben senin rehinin olayım. Evladım da gitsin, hırsızını bulsun.', 'kadire_birakti'],
      [N, 'Salonda bir uğultu. Kadir Baba kendi kendini rehin veriyor. Yirmi yılda kimse onun böyle bir şey yaptığını görmedi.', 'kadire_birakti'],
      [N, 'Vestiyerin önünde Saniye Hanım’ın eli defterinin üstünde duruyor. Herkes ona dönüyor. Saniye Hanım bir adım geri çekiliyor.', 'vestiyer_dedi'],
      ['sahin', 'Vestiyer mi? Akıllıca. Ama vestiyere de sen gideceksin. Biz seni izleyeceğiz.', 'vestiyer_dedi'],
      [N, 'Şahin Reis bir süre Kadir Baba’ya bakıyor. Sonra elindeki taneyi kadife mendilin üstüne, imamenin yanına bırakıyor. Masada şimdi tespihin üç parçası var: imame, tane, bir de boşluk.'],
      [N, 'Pazarlık uzun sürmüyor. İki aile yirmi yıl konuşmadı ama nasıl pazarlık edeceklerini unutmamışlar.'],
      ['kadir', 'Ezana kadar ben bu masadayım. Rehin benim. Evladım hırsızı arar. Bulamazsa, ezanda kendisi gelir, kendi ayağıyla.'],
      ['sahin', 'Kabul. Ama yalnız gezemez. Yanında bizden biri olacak. Gözümüz.'],
      ['leyla', 'Ben giderim.'],
      [N, 'Bütün başlar Leyla’ya dönüyor. Leyla paltosunun yakasını kaldırmış, ellerini ceplerine sokmuş. Babasına değil, sana bakıyor.'],
      ['tahsin', 'Leyla, olmaz. Sen bu işe karışmazsın. Ağabey, söyle şuna. Kızını hırsızın yanına mı vereceksin?'],
      [N, 'Tahsin’in sesi ilk kez yükseliyor. Hemen kendini toparlıyor, purosunu ağzına götürüyor. Ama bir kere yükseldi. Herkes duydu.'],
      ['rustem', 'Ben de giderim dayı. Kuzum yalnız kalmasın. Hem bizden biri de yanında olsun, değil mi? Karşı taraf tek başına göz olmaz.'],
      [N, 'Rüstem sana göz kırpıyor. Yine. Ama bu sefer göz kırpması bir saat önceki gibi değil.'],
      [N, 'Kadir Baba’ya bakıyorsun. Gözünü kırpmıyor. Kimi seçeceğine karışmayacak. Ama seçimini ezana kadar unutmayacak.'],
      [N, 'Leyla’nın gözü sende. Rüstem’in gözü sende. Tahsin’in gözü Leyla’da. Bu salonda herkes birine bakıyor; kimse kendine.'],
      ['sahin', 'Seç. Ezana dört buçuk saat var. Kiminle yürüyeceksin?']],
      ipucu: 'Ezana kadar yanında yürüyen, gördüğün her şeyi görecek. Kimin gözüne güvendiğini, iki aile de not alacak.',
      choices: [
        { t: 'Leyla’ya başınla işaret et: “Hanımefendi gelsin.”', to: 'b2b', set: 'kefil_leyla', guven: { leyla: +1, kadir: -1 }, if: 'leyla>=2' },
        { t: '“Rüstem gelsin. Kendi ailemden biri.”', to: 'b2b', set: 'rustem_yaninda', guven: { kadir: +1 } },
        { t: '“Kimse gelmesin. Adamlarınız uzaktan izlesin. Ben kaçmam.”', to: 'b2b', set: 'yalniz', guven: { sahin: +1 } }] },

    b2b: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin'], lines: [
      [N, 'Şahin Reis başını sallıyor. Seçimin kabul edildi. Ama salondaki herkes, seçimini bir kenara yazdı.'],
      [N, 'Kadir Baba sandalyesini masaya biraz daha yaklaştırıyor. Rehin olacak adam rahat oturmalı. Şahin Reis’in adamlarından biri onun arkasına geçiyor, senin on iki yıldır durduğun yere.'],
      [N, 'O yerde başka birinin durduğunu görmek, cebinden tane düşmesinden daha çok acıtıyor. Kadir Baba arkasındaki adama dönüp bakmıyor bile.'],
      ['kadir', 'Bir şey söyleyeyim {evlat}. Bu gece hırsızı bulursan, kim olursa olsun, buraya getir. Kim olursa olsun. Anladın mı?'],
      [N, '“Kim olursa olsun” derken sesi bir an çatallanıyor. Kadir Baba bir şeyi biliyor mu? Yoksa bilmekten mi korkuyor?'],
      ['sahin', 'Saat ikiye çeyrek var. Ezan altıya yirmi kala okunur. O ezan bitmeden buraya döneceksin.'],
      [N, 'Şahin Reis kadife mendili katlayıp imameyle taneyi içine sarıyor. Paketi kendi önüne koyuyor. Bir eli üstünde.'],
      [N, 'Cevdet’in kafesinden bir ses geliyor; bir kanat çırpışı, bir çıtırtı. Kimse dönüp bakmıyor. Sen bakıyorsun.'],
      [N, 'Rehin bir yanda, mal sahibi öbür yanda. Arada ezana dört saat. Nereden başlayacaksın? Şalteri indiren adamdan başlamak en doğrusu. Merdivene yürüyorsun.']],
      next: 'b3' },

    // ---------- Üst kat: Nejat ----------
    b3: { set: 'gazino_ust', on: ['nejat', 'leyla?kefil_leyla', 'rustem?rustem_yaninda'], lines: [
      [N, 'Leyla yanına geliyor. Tahsin arkanızdan bir şey söylüyor; duymuyorsun. Leyla da duymuyor. Ya da duymamayı seçiyor.', 'kefil_leyla'],
      ['leyla', 'Beni seçtin. Amcam bunu sevmedi. Babam da sevmedi ama belli etmedi. Senin baban da sevmedi. Neyse, çok kişiyi üzdük. Nereden başlıyoruz?', 'kefil_leyla'],
      [N, 'Rüstem kolunu omzuna atıyor. “Akıllı seçim kuzum” diyor. “Aile ailedir.” Nane kokusu yüzüne çarpıyor.', 'rustem_yaninda'],
      [N, 'Merdivenden çıkarken Leyla’nın gözlerini sırtında hissediyorsun. Arkana dönmüyorsun. Dönsen ne görecektin?', 'rustem_yaninda'],
      [N, 'Şahin Reis’in adamlarından biri on adım arkanda yürüyor. Durunca duruyor, yürüyünce yürüyor. Bir gölge gibi, ama sesli bir gölge: ayakkabıları gıcırdıyor.', 'yalniz'],
      [N, 'Üst kat. Nejat’ın odası. Lamba yine sallanıyor. Yeşil çuhanın üstünde hâlâ o iskambil destesi var; en üstteki kâğıt kapalı.'],
      [N, 'Nejat masanın arkasında, kendi koltuğunda oturuyor. Ama kendi koltuğunda değil gibi; misafir gibi, ucuna ilişmiş. Önünde bir bardak su, dokunmamış.'],
      [N, 'Masanın köşesinde bir plak kabı duruyor; mahzende göğsüne bastırdığı plak kabı. Mualla Hanım’ın gülümseyen yüzü yukarı bakıyor.'],
      ['nejat', 'Biliyordum geleceğini. Beni de mi teslim edeceksin? Edeceksen hemen et. Bekletme. Beklemek daha kötü.'],
      [N, 'Mahzende yakasına yapışmıştın. Nejat yakasını düzeltiyor, oysa yakası düzgün. Gözü kapıda.', 'nejat_sikisti'],
      [N, 'Mahzende ona bir sigara vermiştin. Nejat masanın çekmecesinden bir paket çıkarıp sana uzatıyor. Borç ödüyor gibi.', 'nejat_yumusak'],
      [N, 'Mahzendeki sandıkları gördüğünü biliyor. Gözü durmadan pencereye, iskeleye, Eski Ambar’ın karanlık çatısına gidiyor.', 'mavi_korfez_gordu'],
      [N, 'Duvarda, kumar masasının üstünde, eski bir fotoğraf asılı. Sahnede Mualla Hanım, beyaz bir kürkle. Ön masada genç bir Hüsnü Reis, elinde kehribar tespih. Arka masada genç bir Kadir. İkisi de alkışlıyor.'],
      ['nejat', 'O gece ben on dört yaşındaydım. Halamın kürkünü vestiyere ben taşıdım. Bu gazinonun son güzel gecesiydi. Ertesi yıl masa devrildi, müşteri çekildi, her şey bitti.'],
      ['nejat', 'Ben bu gece o geceyi geri getirmek istedim, anlıyor musun? Plak, karanlık, şarkı. Herkesin içi yumuşasın, iki aile el sıkışsın, gazino yeniden dolsun. Aptal gibi.'],
      ['nejat', 'Ben şalteri indirdim, evet. Bir sürpriz için. Ama tespihe dokunmadım. Yemin ederim, karanlıkta masaya yaklaşmadım bile. Ben pikabın başındaydım.'],
      [N, 'Mahzende yakasına yapışmıştın; şimdi Nejat masanın arkasında senden olabildiğince uzak duruyor. Korkusu bir duvar gibi. Duvarın ardında ne var?', 'nejat_sikisti'],
      [N, 'Mahzende onu dinlemiştin. Şimdi Nejat seni sanki eski bir müşteriymiş gibi karşılıyor; yorgun, minnettar, utanmış.', 'nejat_yumusak'],
      [N, 'Masanın sağ çekmecesi tam kapanmamış. Arasından mavi mühürlü kâğıtların köşesi görünüyor. Nejat elini çekmecenin üstüne koyuyor, çok doğal bir şekilde. Fazla doğal.'],
      [N, 'Nejat sana bir şey söylemek istiyor. Ağzı açılıyor, kapanıyor. Sonra gözü odanın köşesindeki boş askıya gidiyor; kendi ceketi orada değil, aşağıda, vestiyerde. Herkesinki gibi.'],
      [N, 'Pencerenin dışında deniz kararmış. İskeledeki tek lamba rüzgârda sallanıyor. Ezana dört saatten biraz fazla var.'],
      [N, 'Nejat’a bakmıyor. Odaya bakıyor; Nejat’ın her konuştuğunda yaptığı gibi tavana, sallanan lambaya. Leyla bir yalanı nasıl dinlersin, onu biliyor.', 'kefil_leyla'],
      [N, 'Rüstem kapının pervazına yaslanmış, Nejat’a bakıyor. Nejat da ona bakıyor. Uzun bir bakış. Sonra Nejat gözlerini indiriyor.', 'rustem_yaninda'],
      [N, 'Nejat’ın parmakları çekmecenin kenarında tıkırdıyor. Nasıl konuşturacaksın?']],
      ipucu: 'Bu adamın korkusu bir kapı. O kapıyı kırarsan arkasındakini görürsün; anahtarla açarsan, arkasındaki sana kendisi gelir.',
      choices: [
        { t: 'Çekmeceyi açıp kâğıtları masaya dök', to: 'b3r', set: 'nejat_acti', delil: 'nejat_borc', guven: { sahin: +1 } },
        { t: 'Blöf: “Şalteri indirdiğini gören var. Kimin için yaptığını da söyledi.”', to: 'b3r', set: 'nejat_blof', delil: 'nejat_borc', guven: { kadir: +1 } },
        { t: '“Sen bu işin aleti oldun Nejat. Seni kimseye vermeyeceğim.”', to: 'b3r', set: 'nejat_korundu', guven: { sahin: -1, kadir: +1 } }] },

    // ---------- Vestiyer ----------
    b3r: { set: 'gazino_ust', on: ['nejat'], lines: [
      [N, 'Kâğıtlar yeşil çuhanın üstüne yayılıyor. Senetler. Altı tane. Her birinin altında Nejat’ın titrek imzası, her birinin üstünde aynı alacaklı: Tahsin.', 'nejat_acti'],
      [N, 'En altta gazinonun tapusu. Köşesinde mavi bir mühür. Rehin. Bu bina artık Nejat’ın değil; Nejat yalnızca içinde oturuyor.', 'nejat_acti'],
      ['nejat', 'Tahsin Bey dedi ki, ben öksürünce indir, plak çalsın. Borcundan düşerim dedi. Bir şalter, bir plak. Bu kadar dedi. Bu kadar sandım.', 'nejat_acti'],
      [N, 'Nejat’ın yüzü bembeyaz oluyor. “Kim gördü?” diye fısıldıyor. Cevap vermiyorsun. Susmak, söylemekten daha çok korkutuyor.', 'nejat_blof'],
      ['nejat', 'Tahsin Bey! Tahsin Bey istedi. Borcum var ona, gazino rehin, ne yapacaktım? Çekmecede senetler. Bak, al, bak. Ama benim adımı verme.', 'nejat_blof'],
      [N, 'Nejat çekmeceyi kendi eliyle açıyor. Senetler, tapunun rehin kâğıdı, hepsinin üstünde Tahsin’in adı. Eli titriyor ama gözü artık kapıda değil, sende.', 'nejat_blof'],
      [N, 'Nejat bir süre sana bakıyor. Sonra ağlamaya başlıyor. Sessizce, omuzları sarsılmadan; yalnızca gözlerinden.', 'nejat_korundu'],
      ['nejat', 'Kimin aleti olduğumu sormadın. Sormadığın için söyleyeyim mi? Söylemeyeyim. Ama sana bir şey söyleyeyim: Saniye’ye git. Saniye her şeyi yazar. Kırk yıldır.', 'nejat_korundu']],
      next: 'b4' },

    b4: { set: 'gazino', on: ['saniye', 'leyla?kefil_leyla', 'rustem?rustem_yaninda'], lines: [
      [N, 'Vestiyere iniyorsun. Dar tezgâh, numaralı askılar, kareli defter. Saniye Hanım hâlâ orada. Gözlüğünü ipinden tutmuş, camlarını hırkasının ucuyla siliyor.'],
      [N, 'Çekmece kilitli. Anahtar yakasının içinde, zincirde. Seni görünce hırkasının yakasını kapatıyor.'],
      [N, 'Tezgâhın üstünde bir fincan çay, yanında bir kesme şeker. Saniye Hanım çayını hiç şekersiz içmez; şekeri her zaman yanında tutar, hiç atmaz. Kırk bir yıldır aynı şeker belki.'],
      ['saniye', 'Biliyordum geleceğini evladım. Herkes buraya gelir sonunda. Paltosunu almaya, şapkasını almaya. Sen de ceketini almaya gelmedin ama.'],
      ['saniye', 'Kırk bir yıl. Bu tezgâhta kırk bir yıl. Bir askı karışmadı. Mualla Hanım’ın kürkü on bir numarada dururdu, kırk bir yıl on bir numarada durdu. Bu gece benim askılarım karıştı.'],
      [N, 'Rüstem arkanda öksürüyor. Saniye Hanım’ın gözü bir an ona kayıyor, sonra çabucak tezgâha iniyor. Ağzı bir çizgiye dönüyor.', 'rustem_yaninda'],
      [N, 'Leyla tezgâha yaslanıyor. Saniye Hanım’ın gözü Leyla’nın kulağına, oradaki tek küpeye gidiyor. Bir şey hatırlıyor gibi; söylemiyor.', 'kefil_leyla'],
      [N, 'Tezgâhın arkasındaki askılara bakıyorsun. On dört numara boş. Ceketin şimdi salonda, masanın üstünde, iki ailenin ortasında yatıyor.'],
      [N, 'On bir numarada eski, sararmış bir kâğıt etiket var. Üstünde silik bir kurşun kalem yazısı: “M. H.” Askı boş ama kimse oraya bir şey asmamış. Kırk bir yıldır.'],
      ['saniye', 'Defterime yazdığım her şey doğrudur. Ama defterimi herkese açmam. Defter bir vestiyerin namusudur.'],
      [N, 'Yakasının içindeki zincire dokunuyor. Anahtar orada. Nasıl isteyeceksin?']],
      ipucu: 'Kırk bir yıldır tek bir askıyı karıştırmamış biri, neye değer verir? Para mı, saygı mı, yoksa doğru mu?',
      choices: [
        { t: 'Tezgâhın önüne bir tabure çek, otur: “Mualla Hanım’ın kürkünü anlatın bana.”', to: 'b4r', set: 'saniye_nazik', delil: 'vestiyer_defteri', guven: { kadir: -1 } },
        { t: 'Cüzdanını çıkar, tezgâhın üstüne bir tomar para bırak', to: 'b4r', set: 'saniye_para', guven: { sahin: +1 } },
        { t: '“Saniye Hanım, ezanda beni teslim edecekler. Ceketimi kim aldı?”', to: 'b4r', set: 'saniye_dert', delil: 'vestiyer_defteri', guven: { leyla: +1 } }] },

    // ---------- Arka sokak: Rüstem'in teklifi ----------
    b4r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Tabureyi çekip oturuyorsun. Tezgâhın önünde, bir müşteri gibi değil, bir torun gibi. Saniye Hanım gözlüğünü takıyor, seni ilk kez iyice görüyor.', 'saniye_nazik'],
      [N, 'Saniye Hanım bir an sana bakıyor. Sonra gözlerinin içi gülüyor. Kırk yıldır kimse ona kürkü sormamış.', 'saniye_nazik'],
      ['saniye', 'Kar beyazdı. Tilki değil, kakım. Yakası kendi kendine kalkardı. Mualla Hanım her gece askıya kendi asardı, bana bırakmazdı. Bir tek o gece bıraktı, son gece.', 'saniye_nazik'],
      [N, 'Konuşurken yakasından zinciri çıkarıyor, çekmeceyi açıyor. Defteri önüne koyuyor. Parmağıyla bir satırı gösteriyor, anlatmaya devam ederken. Sanki kürkü anlatıyor da defteri tesadüfen açmış gibi.', 'saniye_nazik'],
      [N, 'Saniye Hanım paraya bakıyor. Sonra sana. Sonra yeniden paraya. Parmağının ucuyla tomarı tezgâhın kenarına, sana doğru itiyor.', 'saniye_para'],
      ['saniye', 'Kırk bir yıldır bu tezgâha para bırakan çok oldu evladım. Bahşiş başka, bu başka. Defterim satılık değil. On dört numarayı biri aldı. Adını yazdım. Sana göstermem.', 'saniye_para'],
      [N, 'Çekmece kilitli kalıyor. Para cebine geri dönüyor; sanki her zamankinden ağır.', 'saniye_para'],
      [N, 'Saniye Hanım’ın eli zincire gidiyor. Bir an duruyor. Sonra çekmeceyi açıyor. “Teslim mi?” diyor. “Kırk bir yıl önce Mualla Hanım’ı da böyle bir gece kapıdan götürdüler. Bir daha gelmedi.”', 'saniye_dert'],
      [N, 'Defter açık. Kareli sayfa, kurşun kalem, dümdüz bir yazı. “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı, cebinden sigara alacakmış. 00.25: geri astı. Yakasını içe kıvırmış.”', 'delil_vestiyer_defteri'],
      [N, 'Yakasını içe kıvırmış. Masaya getirdiklerinde ceketinin yakası içe kıvrılmıştı. Sen sigara içmezsin. Ceketinde hiç sigara olmadı.', 'delil_vestiyer_defteri'],
      [N, 'Saniye Hanım defteri kapatıyor. “Bunu ben söylemedim” diyor. “Defter söyledi. Defter yalan söylemez. Ben söylesem belki söylerdim.”', 'delil_vestiyer_defteri']],
      next: 'b5' },

    b5: { set: 'sokak', mood: 'gece', on: ['rustem'], lines: [
      [N, 'Arka kapıdan sokağa çıkıyorsun. Islak taşlar, sarı lamba, yokuşun dibinde iskelenin ışıkları. Bir saat önce burada iki gölge görmüştün. Şimdi tek gölge var: kendi gölgen.'],
      [N, 'Sonra ikinci gölge geliyor. Rüstem kapıyı arkasından kapatıyor. Sırtını kapıya yaslıyor. Kimse içeri giremez, kimse dışarı çıkamaz.'],
      [N, 'Leyla içeride kaldı. Rüstem “Hanımefendi biraz dinlensin” dedi, kapıyı onun yüzüne nazikçe kapattı. Şimdi ikiniz yalnızsınız.', 'kefil_leyla'],
      [N, 'Rüstem’in yanında yürüdüğün her dakika onun saatinin tik taklarını duydun. Şimdi kapıyı arkanızdan kapatıyor ve saat duruyor gibi. Bu gece sana kefil olan, şimdi seninle pazarlık ediyor.', 'rustem_yaninda'],
      [N, 'Peşindeki adam köşede, bir duvarın dibinde sigara yakıyor. Rüstem ona bir şey fısıldamış; adam sırtını size dönmüş.', 'yalniz'],
      ['rustem', 'Kuzum. Konuşalım. Sen ve ben. Akıllı iki insan gibi.'],
      [N, 'Sesi bu sefer gülmüyor. Gözleri sokağın iki ucunu tarıyor, sonra sana dönüyor. Rüstem’in şakası bittiğinde yüzü dayısının yüzüne benziyor; bunu ilk kez fark ediyorsun.'],
      [N, 'Rüstem bir nane şekeri açıyor. Sana uzatıyor. Almıyorsun. Kendi ağzına atıyor.'],
      ['rustem', 'Defteri gördün. Biliyorum. Saniye kadın kırk yıldır her şeyi yazar; ben de aptal değilim. Evet, ceketini aldım. Taneyi ben koydum.', 'delil_vestiyer_defteri'],
      ['rustem', 'Saniye kadın sana bir şey göstermedi, biliyorum. Göstermez. Ama sen de aptal değilsin. Ne düşündüğünü biliyorum.', '!delil_vestiyer_defteri'],
      [N, 'Rüstem sokak lambasının altına geçiyor. Yüzü sarı ışıkta daha genç, daha yorgun görünüyor. Küçükken ikiniz bu sokakta top oynardınız. O zaman da kaybedince kuralları değiştirirdi.'],
      ['rustem', 'Bu iş tespihten büyük kuzum. Bir tespih için kimse barış bozmaz. Bunun arkasında para var. Senin hayatın boyunca görmediğin kadar para.'],
      ['rustem', 'Mahzene inen merdivenin başında sana sormuştum, hatırlıyor musun? Dayımdan sonra kim? Sen mi, ben mi? Cevap vermedin. Şimdi veriyorsun.', 'rustem_kapi'],
      ['rustem', 'Dayıma beni sordun. Bu salonda en çok kim kuzum der diye. Akıllıca. Ama akıllı insanlar yalnız kalır kuzum. Ben yalnız kalmanı istemiyorum.', 'rustem_sordu'],
      ['rustem', 'Dayım bitti. Ceviz çeviriyor, eski şarkıları dinliyor. Bu gece rehin kaldı, yarın emekli olur. Sonra ne olacak? Biri bu yokuşu tutmalı.'],
      [N, 'Ceketini açıyor. Belinde, kemerin üstünde, bir tabancanın kabzası. Çekmiyor. Yalnızca görmeni istiyor. Sonra ceketini kapatıyor.'],
      [N, 'Sesi yumuşuyor. Bir kardeş sesi. On iki yıldır aynı masanın iki ucunda yemek yediniz. Bayramlarda aynı ele öptünüz. O el şimdi rehin.'],
      ['rustem', 'Bak, sana kötülük yapmak istemedim. Tane senin cebine girdi çünkü senin cebin en güvenli yerdi. Kimse sağ kolun cebinde hırsızlık aramaz sandım. Aradılar. Kader.'],
      ['rustem', 'Benimle ol. Ezanda Nejat’ı veririz. Borcu var, şalteri o indirdi, herkes inanır. Barış imzalanmaz, ama kimse de ölmez. Sen sağ kol kalırsın. Benim sağ kolum.'],
      [N, 'Rüstem elini uzatıyor. Saati bileğinde parlıyor; altın kasalı, eski. Arka sokakta, alevin ışığında parlayan saat.', 'golge_takip'],
      [N, 'Yokuşun dibinde bir martı bağırıyor. İskelenin ucunda bir motorun ışığı yanıp sönüyor; biri biriyle haberleşiyor gibi. Rüstem dönüp bakmıyor. Bakmasına gerek yok, biliyor.'],
      [N, 'Eli havada bekliyor. Ne yapacaksın?']],
      ipucu: 'Bu el sıkışmanın üç anlamı olabilir. Ama hangi anlamı taşıdığını yalnızca sen bileceksin; ezan okunana kadar.',
      choices: [
        { t: 'Elini sık: “Peki. Ezanda Nejat.”', to: 'b6', set: 'rustem_teklif', guven: { kadir: -2 }, toast: 'Bunu Kadir Baba bilmiyor. Henüz.' },
        { t: 'Elini havada bırak: “Ben Kadir Baba’nın sağ koluyum. Seninki değil.”', to: 'b6', set: 'rustem_ret', guven: { kadir: +1 } },
        { t: 'Elini sık ama gözünü ondan ayırma: “Düşüneyim. Ezana kadar.”', to: 'b6', set: 'rustem_oyun', guven: { sahin: -1 } }] },

    // ---------- Salon: Tahsin'in masası ----------
    b6: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'sahin', 'kadir', 'leyla'], lines: [
      [N, 'Rüstem’in eli sıcak ve kuru. Sıkıyor, bırakmıyor. “Akıllı kuzum” diyor. “Akıllı.” Sonra kapıyı açıp içeri giriyor. Arkasından bakıyorsun. Ne yaptın?', 'rustem_teklif'],
      [N, 'Rüstem’in eli havada bir süre daha kalıyor. Sonra iniyor. Gülümsemesi yüzünde donuyor, sonra yavaşça eriyor. “Yazık kuzum” diyor. “Çok yazık.” İçeri giriyor.', 'rustem_ret'],
      [N, 'Elini sıkıyorsun. Rüstem gözlerinin içine bakıyor, bir şey arıyor. Bulamıyor. Ya da bulduğunu sanıyor. “Ezana kadar” diyor. “Bir dakika bile geçme.”', 'rustem_oyun'],
      [N, 'Sokakta bir süre yalnız kalıyorsun. Elin cebinde, Kadir Baba’nın cevizinde. Cevizi çevirmeyi deniyorsun; tek ceviz dönmüyor. Kadir Baba haklıymış.'],
      [N, 'Kapının kolunu tutuyorsun. İçeride iki aile, bir rehin, bir boş mendil. Dışarıda deniz. Hangisi daha soğuk?'],
      [N, 'Salona dönüyorsun. Saat ikiye on var. Masa bir mahkeme salonu gibi. Kadir Baba bir uçta, Şahin Reis öbür uçta. Aralarında boş lacivert mendil, gümüş imame, bir kehribar tane.'],
      [N, 'Kadir Baba’nın önünde bir bardak çay soğumuş. Tek cevizi avucunda dönmüyor. Rehin olmak ona yakışmıyor; o yine de yakıştırmaya çalışıyor.'],
      [N, 'Tahsin bir hesap defteri açmış, bir şeyler yazıyor. Belki barışın hesabını, belki savaşın. Purosu ağzında, ısırılmış ucu ıslak.'],
      [N, 'Leyla masanın kenarında, babasının arkasında. Seni görünce bir an doğruluyor. Sonra gözünü amcasının yeleğine, yeleğin zincirine, zincirdeki gümüş makasa çeviriyor. Sonra yine sana.'],
      [N, 'Leyla bu gece masanın altında ipin ucuna bakıp “makas” demişti. Şimdi bakışıyla bir daha söylüyor.', 'leyla_ortak'],
      [N, 'Rüstem masaya yaklaşıp dayısının omzunun üstünden bir şey fısıldıyor. Kadir Baba başını hafifçe sallıyor. Rüstem doğrulurken sana bir bakış atıyor: anlaştık, değil mi?', 'rustem_teklif'],
      [N, 'Rüstem salonun öbür ucunda, kapının yanında. Sana bakmıyor. Bir daha hiç bakmayacak gibi.', 'rustem_ret'],
      [N, 'Rüstem Tahsin’in arkasından geçerken eğilip kalemini yerden alıyor, ona uzatıyor. Tahsin almadan önce bir an duraksıyor. İki aileden iki adam. Bu kadar küçük bir nezaket.', 'rustem_oyun'],
      [N, 'Masada senedin sayfaları hâlâ duruyor. Yedinci madde. “Ertesi sabah” kelimesinin üstündeki o küçük mürekkep lekesi. Kâtibin eli orada titremişti. Neden orada?', 'senet_okudu'],
      [N, 'Ambarın kâğıtlarını sormuştun. “Hesap ortada” demişti Tahsin. Şimdi defterine bir şeyler yazıyor. Hesap gerçekten ortada mı?', 'ambar_soru'],
      [N, 'Kadir Baba’ya Tahsin’in adını vermiştin. Kadir Baba kanıtsız ağzına alma demişti. Şimdi Tahsin karşında, sen hâlâ kanıtsızsın.', 'supheli_tahsin'],
      [N, 'Tahsin’in purosu yirmi yıldır hiç yanmadı. Peki o puro makası yirmi yılda kaç puro kesti?'],
      ['tahsin', 'Döndün. Hırsızı buldun mu evladım? Yoksa hırsız seni mi buldu?'],
      ['sahin', 'Tahsin. Sus. Bırak konuşsun.'],
      [N, 'Tahsin susuyor. Gözlüğünü çıkarıp siliyor. Gözlüksüz yüzü bir an çok yorgun, çok yaşlı görünüyor. Sonra gözlüğü yeniden takıyor ve yüzü yeniden kâtip yüzü oluyor.'],
      [N, 'Masanın üstünde, Nejat’ın senetleri yok; onlar senin cebinde. Ama Tahsin’in adı o senetlerin hepsinin üstünde. Şimdi Tahsin’in yüzüne bakarken o adı düşünüyorsun.', 'delil_nejat_borc'],
      [N, 'Makas zincirde, Tahsin’in yeleğinin ön cebinde sallanıyor. Gümüş, küçük, parlak. Nasıl bakacaksın?']],
      ipucu: 'Bir şeyi görmek için onu istemek gerekir. Ama kimin istediği, kimin kızacağını belirler.',
      choices: [
        { t: 'Tahsin’e dön: “Purunuzu ben keseyim mi Tahsin Bey? Makasınızı verin.”', to: 'b7', set: 'makas_acik', delil: 'puro_makasi', guven: { sahin: -1 } },
        { t: 'Leyla’ya fısılda: “Amcandan makasını iste. Sana hayır demez.”', to: 'b7', set: 'makas_leyla', delil: 'puro_makasi', guven: { leyla: +1 }, if: 'leyla>=3' },
        { t: 'Makası bırak. Şahin Reis’e dön: “Nejat’ın borcu çok. Şalteri o indirdi.”', to: 'b7', set: 'nejat_suclandi', guven: { sahin: +1 } }] },

    // ---------- Sahne önü: boş kafes, Leyla ----------
    b7: { set: 'gazino', on: ['leyla', 'tahsin'], lines: [
      [N, 'Tahsin bir an donuyor. Sonra gülümsüyor; yavaşça, kibarca. Zincirden makası çözüp sana uzatıyor.', 'makas_acik'],
      ['tahsin', 'Buyur. Yirmi yıldır kimse benden bunu istemedi. Kes bakalım puromu. Yakmayacağım ama kes.', 'makas_acik'],
      [N, 'Şahin Reis’in yüzü kararıyor. Kardeşinin makasını istemek, kardeşinin cebini aramak gibi. Herkesin önünde.', 'makas_acik'],
      [N, 'Leyla yavaşça amcasının yanına geçiyor. Elini omzuna koyuyor. “Amca, makasını bir verir misin? Tırnağım kırıldı.” Tahsin gözlüğünün üstünden yeğenine bakıyor. Hayır diyemiyor.', 'makas_leyla'],
      [N, 'Leyla makası alıyor, tırnağının kenarına götürüyor, sonra durup ağzına bakıyor. Gözleri sana kalkıyor. Avucunu açıyor; makas şimdi senin avucunda.', 'makas_leyla'],
      [N, 'Makası avucunda çeviriyorsun. Ağzı jilet gibi keskin. Ve iki bıçağın birleştiği yerde, metalin içine sıkışmış, saç kadar ince, bal rengi bir lif. İpek.', 'delil_puro_makasi'],
      [N, 'Tahsin’in elleri masanın üstünde duruyor. Kıpırdamıyor. Gözlüğünün arkasındaki gözler makasta. Bir şey söylemiyor. Hiç söylemediği kadar susuyor.', 'delil_puro_makasi'],
      [N, 'Makası geri veriyorsun. Tahsin zincire takıyor, ellerinin titremesi neredeyse görünmüyor. Neredeyse.', 'delil_puro_makasi'],
      [N, 'Şahin Reis başını sallıyor. “Nejat” diyor yavaşça, adı ağzında tartar gibi. Tahsin bir şey demiyor; yalnızca deftere bir satır daha yazıyor. Leyla sana bakıyor. Bakışında hayal kırıklığı var.', 'nejat_suclandi'],
      [N, 'Kadir Baba sana bakıyor. Makas isteyen sağ koluna. Gözünde bir şey parlıyor; korku mu, gurur mu, ayırt edemiyorsun.', 'makas_acik'],
      [N, 'Kadir Baba ne olduğunu görmedi. Leyla’nın kırık tırnağı dışında hiçbir şey olmadı bu masada. Ama Şahin Reis kızına uzun uzun bakıyor.', 'makas_leyla'],
      [N, 'Sahnenin önüne yürüyorsun. Cevdet’in kafesi hâlâ örtülü. Örtünün altından kanat sesleri geliyor.'],
      [N, 'Örtüyü kaldırıyorsun. Cevdet tünekte, tüyleri kabarık. Yem kabı devrilmiş; tohumlar kafesin tabanına saçılmış. İçinde ne tane var ne ip.'],
      [N, 'Cevdet’in tüneğinin altında, tohumların arasında, bir şey yok. Ama tüneğin üstünde, kafesin tavanında, bir tel eğilmiş. Bir şey o telin arasından zorla geçirilmiş gibi.'],
      [N, 'Bir saat önce dipte kehribar kırıntıları vardı. Şimdi yok. Biri kabı boşaltmış. Ya da biri kabın içindekini almış.', 'kafese_bakti'],
      [N, 'Kafesin kapısının mandalı yukarıda, açık. Cevdet istese çıkar. Belki çıktı da. Belki geri döndü.'],
      [N, 'Cevdet seni görünce başını sallıyor. “Hoş geldin” diyor. Sonra bir pençesiyle kafesin üstünü, karanlık sahne tavanını gösterir gibi kanadını açıyor.', 'cevdet_dost'],
      [N, 'Salonun arkasında Rüstem duruyor. Kafese bakıyor. Senin baktığın yere. Yüzünde bir şey var; hesabı tutmayan bir adamın yüzü. Sonra dönüp gidiyor.'],
      [N, 'Leyla yanına geliyor. Kafesin önünde duruyor. Cevdet onu görünce tüylerini indiriyor, bir notayı ıslıkla çalıyor. Kehribar gecesi. Plağın şarkısı.'],
      ['leyla', 'Dedem bu şarkıyı sabahlara kadar dinlerdi. Annem ölünce ben de dinledim. Cevdet’e ben öğretmedim ama, o zaten biliyordu. Kırk yıldır biliyor.'],
      [N, 'Leyla paltosunun cebinden senin gümüş çakmağını çıkarıyor. Avucunda çeviriyor. “Hâlâ yakmadım” diyor. “Yakmayacağım galiba. Geri vermeyeceğim de.”', 'cakmak_leylada'],
      [N, 'Leyla çakmağı yakmayı deniyor. Bir kere. Kıvılcım çıkıyor ama alev çıkmıyor. Gülüyor. “Senin gibi” diyor. “Kolay yanmıyor.”', 'cakmak_leylada'],
      [N, 'Leyla kafesin parmaklıklarına uzanıp Cevdet’in başını kaşıyor. Papağan gözlerini kapatıyor. Sonra Leyla’nın tek küpesine uzanıyor; Leyla başını geri çekiyor, gülüyor. “Öbürünü de mi istiyorsun hırsız?”'],
      [N, 'Leyla kafese doğru eğilip şarkının ikinci dizesini mırıldanıyor. Sonra duruyor, sana dönüyor.'],
      [N, 'Leyla’nın sesi bir çocuğun sesi gibi inceliyor şarkının en yüksek yerinde. Salonun öbür ucunda Şahin Reis başını kaldırıyor. Kızının sesini tanıyor. Bir şey demiyor.'],
      ['leyla', 'Sen biliyor musun devamını? Kehribar gecelerde, bir tane düştü yere. Sonrası?'],
      [N, 'Aranızda yalnızca bir adım var. Salonun öbür ucunda iki aile, iki masa, bir rehin. Ne yapacaksın?']],
      ipucu: 'Bu kadın sana bir şarkının devamını soruyor; aslında başka bir şeyin devamını soruyor. Ona ne verirsen, ezanda o sana geri döner.',
      choices: [
        { t: 'Şarkının devamını alçak sesle söyle: “...kimse eğilip almadı, kaldı orada sabaha.”', to: 'b8', set: 'leyla_sarki', guven: { leyla: +1 } },
        { t: '“Leyla, ceketimi Rüstem almış. Taneyi o koymuş. Sana söylemem gerek.”', to: 'b8', set: 'leyla_biliyor', guven: { leyla: +1, kadir: -1 } },
        { t: 'Bir adım geri çekil: “Şarkı bilmem. Ezana kadar işim var.”', to: 'b8', set: 'leyla_geri', guven: { kadir: +1, leyla: -1 } }] },

    // ---------- Üst kat: Kadir Baba'nın sınavı ----------
    b8: { set: 'gazino_ust', on: ['kadir'], lines: [
      [N, 'Cevdet ikinizin arasında başını bir o yana bir bu yana çeviriyor, şarkının yeni dizesini dinliyor. Sonra tek bir kelimeyi tekrarlıyor, çok yumuşak: “Sabaha.”', 'leyla_sarki'],
      [N, 'Leyla gülümsüyor. İlk kez, gerçekten. “Bunu uydurdun” diyor. “Ama güzel uydurdun.” Elini bir an senin elinin üstüne koyuyor, kafesin parmaklıklarının üstünde. Cevdet ikinizi izliyor.', 'leyla_sarki'],
      [N, 'Leyla’nın yüzündeki renk gidiyor. “Rüstem” diyor yalnızca. Sonra gözleri salona, amcasına kayıyor. Aklından geçeni okuyamıyorsun. Ama korkuyor; senin için mi, kendisi için mi?', 'leyla_biliyor'],
      ['leyla', 'Bunu bana söylemen... Kadir Baba bilse seni... Neyse. Söyledin. Ben de duydum. Şimdi ikimiz biliyoruz.', 'leyla_biliyor'],
      [N, 'Leyla başını sallıyor. Kafesin örtüsünü yeniden çekiyor. “Haklısın” diyor. “İşin var.” Sesinde hiçbir şey yok. Hiçbir şey olmaması her şeyden kötü.', 'leyla_geri'],
      [N, 'Merdivenin başından biri sesleniyor. Kadir Baba seni istiyor. Şahin Reis on dakika izin vermiş; rehinin bile on dakikası olur.'],
      [N, 'Üst kat. Kadir Baba bu sefer pencerenin önünde değil. Yeşil çuhalı masaya oturmuş. Önünde kapalı iskambil destesi. Elinde tek ceviz.'],
      ['kadir', 'Otur {evlat}.'],
      [N, 'Oturuyorsun. On iki yılda Kadir Baba’nın karşısında ilk kez oturuyorsun. Hep arkasında durdun.'],
      [N, 'Masanın üstünde senin bıraktığın cevizin eşi duruyor. Kadir Baba ona dokunmuyor. Tek ceviz dönmez; Kadir Baba’nın elleri bu gece ilk kez boş.'],
      ['kadir', 'Bir saattir orada oturuyorum. Rehin olmak neymiş, öğrendim. İnsan kendi masasında misafir oluyor. Kendi çayı soğuyor, kendi sözü dinlenmiyor.'],
      ['kadir', 'Rüstem bana geldi. Dedi ki, sağ kolum karşı tarafın kızıyla fısıldaşıyor. Dedi ki, ezan okunmadan o kızla bu şehirden gidecek. Tane de o yüzden cebindeymiş. Kaçmadan önce bir hatıra.'],
      [N, 'Kadir Baba bunu söylerken sesi değişmiyor. Cevizi çevirmiyor. Gözlerini senin gözlerinden ayırmıyor.'],
      [N, 'Kadir Baba bir an susup kapalı destenin üstüne parmağını koyuyor. Çevirmiyor.'],
      ['kadir', 'Rüstem yedi yaşındayken babası öldü. Annesi bana getirdi, eşikte bıraktı. “Bu senin” dedi. O gün bugündür benim. Sen on iki yıl önce geldin. Sen de benimsin. Ama başka türlü.'],
      ['kadir', 'Ben Rüstem’e inanmadım. Ama inanmadığımı ona söylemedim. Sana da söylemeyeceğim. Sen bana söyleyeceksin.'],
      [N, 'Kadir Baba elini yeleğinin cebine sokuyor, bir anahtarlık çıkarıp masanın üstüne koyuyor. Yirmi anahtar. Her biri bir kapı, bir kasa, bir hatıra.'],
      [N, 'Halkadaki anahtarları tek tek çeviriyor. Evin, yazıhanenin, arabanın, bir kasanın. Her birinde parmağı bir an duruyor. Bir tanesinin yerinde boşluk var; halkanın bir kısmı parlak, aşınmamış.'],
      ['kadir', 'Bir şey daha. Ambarın anahtarı burada değil. Yirmi yıldır bu halkada taşıdım. Akşam evden çıkarken vardı. Şimdi yok. Bu gece benim cebime kim girebilir {evlat}? Sen. Bir de...'],
      [N, 'Cümleyi bitirmiyor. Bitirmesine gerek yok. Bu gece Kadir Baba’nın ceketine en çok yaklaşan iki kişi var. Biri sensin. Öbürü merdivenleri onunla birlikte çıkan, kolunu omzuna atan, ona “dayı” diyen.'],
      [N, 'Kadir Baba tek cevizi masanın üstüne, senin önüne koyuyor. Sende bir tane var, şimdi iki tane. İkisi de senin önünde.'],
      [N, 'Masanın altında dizin titriyor. Kadir Baba görmüyor. Ya da görüyor ve görmemiş gibi yapıyor; on iki yıldır ikinizin de iyi bildiği bir oyun.'],
      ['kadir', 'Bana ne söyleyeceksin?']],
      ipucu: 'Kadir Baba sana bir soru soruyor ama asıl sınadığı şey cevabın değil. Doğruyu söylemek ile sadık kalmak bu gece aynı şey olmayabilir.',
      choices: [
        { t: '“Baba. Ceketimi Rüstem aldı. Ambarın anahtarı da onda.”', to: 'b8r', set: 'kadire_rustem', guven: { kadir: -1 }, toast: 'Kadir Baba’nın yüzü taşa döndü.' },
        { t: 'Cevizleri ona geri it: “Ben senin sağ kolunum. Gerisini ezanda görürsün.”', to: 'b8r', set: 'yemin', guven: { kadir: +1 } },
        { t: '“Leyla bu işte yok Baba. Onun adını kimse ağzına almasın.”', to: 'b8r', set: 'leyla_savundu', guven: { leyla: +1, kadir: -1 } }] },

    // ---------- Eski Ambar ----------
    // ---------- Yokuş: Kadir Baba'nın cevabı, Leyla ----------
    b8r: { set: 'gazino_ust', on: ['kadir'], lines: [
      [N, 'Kadir Baba bir süre hiçbir şey demiyor. Sonra gözlerini kapatıyor. “Kendi kanım” diyor. “Kendi kız kardeşimin oğlu.” Gözlerini açtığında başka bir adam bakıyor.', 'kadire_rustem'],
      ['kadir', 'Kanıtın varsa getir. Kanıtın yoksa bir daha onun adını ağzına alma. Rüstem benim kanım. Sen benim seçimim. Kanla seçim arasında kalırsam, hangisini seçerim, ben de bilmiyorum.', 'kadire_rustem'],
      [N, 'Kadir Baba cevizlerden birini geri alıyor. Öbürünü senin önünde bırakıyor. Bir şey demeden.', 'yemin'],
      ['kadir', 'İyi. Ezanda görürüm. Ama bil ki ezanda göreceğim şey ya bir hırsız olacak ya bir evlat. Arası yok.', 'yemin'],
      [N, 'Kadir Baba uzun uzun sana bakıyor. “Demek öyle” diyor. “Bir kızın adı için kendi babana yüz çevirdin.” Cevizlerini alıp kalkıyor. Biri hâlâ sende; onu istemiyor.', 'leyla_savundu']],
      next: 'b8b' },

    b8b: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Merdivenden inerken saat üçe çeyrek var. Ezana üç saat. Arka kapının önünde soğuk bir rüzgâr. Denizden geliyor; yosun ve mazot kokuyor.'],
      [N, 'Merdivenden iniyorsun. Arka kapıdan çıkıyorsun. Yokuştan aşağı, iskeleye. Eski Ambar’a.'],
      [N, 'Leyla arka kapının önünde bekliyor. Kefilin o; seni bırakmıyor. Paltosunun yakası kalkık, elleri ceplerinde.', 'kefil_leyla'],
      [N, 'Yokuşun ortasında arkandan topuk sesleri geliyor. Leyla. Yalnız. “Rüstem seni izliyor” diyor nefes nefese. “Ben de seni izliyorum. Benimki daha iyi niyetli.”', '!kefil_leyla'],
      [N, 'Yokuş dik ve ıslak. Sokak lambaları birer birer arkanızda kalıyor. Aşağıda deniz siyah, ambarın çatısı denizden daha siyah.'],
      [N, 'Leyla bir süre hiçbir şey söylemeden yanında yürüyor. Adımlarınız aynı anda düşüyor. Fark edince ikiniz de adımınızı değiştiriyorsunuz; yine aynı anda.'],
      ['leyla', 'Yirmi yıl önce o masa neden devrildi, biliyor musun? Babam hiç anlatmaz. Annem anlatırdı. Ambar yüzünden. İki dede ambarı birlikte almış. Sonra kâğıtta yalnızca birinin adı çıkmış.'],
      ['leyla', 'Hangisinin adı çıktığını kimse söylemez. Belki ikisinin de çıkmadı. Belki kâğıt hiç olmadı. Ama iki aile yirmi yıl bunun için konuşmadı.'],
      [N, 'Leyla durup bir duvarın dibine eğiliyor. Bir kedi yavrusu, ıslak, titreyen. Paltosunun cebinden bir mendil çıkarıp yavrunun üstüne örtüyor. Sonra kalkıp yürümeye devam ediyor. Arkasına bakmıyor.'],
      [N, 'Leyla’nın tek küpesi sokak lambasının ışığında bir an parlıyor. Kaybolan öbür küpe, bu gece kaybolan tespihle aynı salonda kayboldu. Aynı salonda kaybolan şeyler nereye gider?'],
      ['leyla', 'Bu gece bittiğinde, hangimiz hangi tarafta olursak olalım, bir şey söyleyeyim mi? Bu yokuşu seninle inmek, yirmi yılın en uzun yokuşu.'],
      [N, 'Cevap vermeye kalmadan iskelenin ışıkları önünüze çıkıyor. Ambarın kapısında bir şey parlıyor. Zincir mi, kilit mi?']],
      next: 'b9' },

    b9: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Mahzende gördüğün sandıklar aklına geliyor. Mavi Körfez. Ambara teslim. Bu yokuşu onlar da indiler mi?', 'mavi_korfez_gordu'],
      [N, 'Arka sokakta bileğinde saat parlayan bir gölge görmüştün. O gölge bu yokuştan aşağı inmişti. Şimdi sen aynı yolu iniyorsun.', 'golge_takip'],
      [N, 'Eski Ambar denizin kenarında, iskelenin dibinde. Taş duvarlar, demir pencereler, çatısı yer yer çökmüş. Kapısında yirmi yıldır paslı bir zincir, zincirde iki asma kilit.'],
      [N, 'İki kilit de açık. Zincirin halkalarında taze bir yağ parlıyor. Yirmi yıldır açılmayan kapı, bu gece yağlanmış.'],
      [N, 'Zincirin yanında, yerde, ince bir yağ şişesi. Şişenin etiketinde gazinonun adı yazıyor. Yakamoz. Mahzenden mi geldi?'],
      [N, 'İçeri giriyorsun. Yosun, tuz, ıslak tahta. Ve yeni bir şeyin kokusu: talaş, boya. Fenerin ışığında üst üste dizilmiş sandıklar. Mavi harfler: MAVİ KÖRFEZ.'],
      [N, 'Mahzende gördüğün sandıkların aynısı. Şimdiden buraya taşınmışlar. Kimin izniyle?', 'mavi_korfez_gordu'],
      [N, 'Ambarın köşesinde bir masa, üstünde bir gaz lambası. Lambanın camı hâlâ sıcak. Birileri bir saat önce buradaydı.'],
      [N, 'Masanın yanında yere atılmış bir izmarit. Ucu ezilmiş, filtresinde nane yeşili bir iz. Bir de ıslak bir puro ucu; ısırılmış, yakılmamış.'],
      [N, 'Leyla gaz lambasının fitilini biraz açıyor. Işık büyüyor; duvarlarda sandıkların gölgeleri uzuyor. Bir köşede eski bir balıkçı ağı, bir köşede çürümüş bir kayık. Ambarın yirmi yıl önceki hâlinden kalan tek şeyler.'],
      [N, 'Masanın üstünde bir dosya. Leyla açıyor. Sayfaları çevirdikçe yüzü değişiyor.'],
      ['leyla', 'Satış sözleşmesi. Eski Ambar ve iskele. Alıcı Mavi Körfez. Satıcılar iki aile. Babamın imzası var. Bu babamın imzası değil. Babam S harfini böyle yazmaz.'],
      [N, 'Sayfanın altında ikinci imza. Büyük bir K harfi. Gaz lambasının ışığına tutuyorsun. K’nin içi boş. Nokta yok.'],
      [N, 'Kadir Baba K harfinin içine her zaman bir nokta koyar. Bu gece masada da koymak için kalemi kaldırmıştı; ışıklar o an söndü.'],
      [N, 'Şahitler hanesinde iki imza daha var. Birini Leyla okuyor: Tahsin. Öbürünü sen okuyorsun. Rüstem.'],
      [N, 'Sözleşmenin tarihi üç hafta önce. Barış masasının konuşulmaya başladığı hafta. Biri, barışın geleceğini duyar duymaz ambarı satmış. Barış gelirse satış ortaya çıkacaktı.'],
      [N, 'Son sayfada bir rakam. Leyla parmağını rakamın altında gezdiriyor, sıfırları sayıyor. Bir kere sayıyor. Bir daha sayıyor. Sonra saymayı bırakıyor.'],
      [N, 'Leyla dosyayı masaya bırakıyor. Elleri titriyor. “Amcam” diyor. “Amcam ve senin Rüstem’in. İki aile birbirini yerken, onlar ambarı satmış.”'],
      [N, 'Barış imzalansaydı ambarın kâğıtları sabah açılacaktı. Yedinci madde. Tespih kayboldu, masa dağıldı. Barış imzalanmadı. Kâğıtlar açılmadı.'],
      [N, 'Dışarıda, iskelenin ucunda bir motor sesi. Uzakta, yokuşun başında araba farları. Zaman az. Dosya masada. Ne yapacaksın?']],
      ipucu: 'Bu kâğıt bir silah. Kimin elinde durduğu, ezanda kimin tetiği çekeceğini belirler.',
      choices: [
        { t: 'Sözleşmeyi katlayıp ceketinin iç cebine koy', to: 'b10', set: 'sozlesme_sende', delil: ['ambar_sozlesmesi', 'imza_noktasi'], guven: { kadir: +1 } },
        { t: 'Dosyayı Leyla’nın ellerine bırak: “Senin babanın imzası. Sen tut.”', to: 'b10', set: 'sozlesme_leylada', delil: 'ambar_sozlesmesi', guven: { leyla: +1 } },
        { t: 'Her satırı ezberle, dosyayı yerinde bırak; tuzak bozulmasın', to: 'b10', set: 'sozlesme_yerinde', delil: ['ambar_sozlesmesi', 'imza_noktasi'], guven: { sahin: +1 } }] },

    // ---------- İskele: iki aile ----------
    b10: { set: 'iskele', mood: 'gece', on: ['leyla', 'kadir', 'sahin', 'rustem', 'tahsin'], son: true, lines: [
      [N, 'Kâğıt göğsüne yapışıyor. Kalbinin üstünde bir yerde, Kadir Baba’nın cevizinin yanında.', 'sozlesme_sende'],
      [N, 'Leyla dosyayı göğsüne bastırıyor. Annesinin küpesi tek kulağında, babasının sahte imzası kollarının arasında.', 'sozlesme_leylada'],
      [N, 'Dosyayı kapatıp tam bulduğun gibi masaya bırakıyorsun. Gaz lambasının camına bile dokunmuyorsun. Tuzak yerinde. Kim gelirse bulacak.', 'sozlesme_yerinde'],
      [N, 'Leyla kapıda bir an duruyor. Elini senin elinin içine koyuyor; soğuk, ince parmaklar. “Ne olursa olsun” diyor, “bunu ikimiz gördük. Biri inkâr ederse, öbürü hatırlar.”'],
      [N, 'Elini bırakmıyorsun. O da bırakmıyor. Kapının eşiğinde, ambarın karanlığı ile iskelenin karanlığı arasında, iki aileden iki kişi el ele duruyor. Yirmi yıldır bu ilk kez oluyor olabilir.'],
      [N, 'Ambardan çıkıyorsunuz. Ve ışık yüzüne çarpıyor.'],
      [N, 'İki araba. İskelenin iki ucunda. Farları ortada, sizin üstünüzde birleşiyor. Gözlerini kısıyorsun. Gölgen arkanda, ambarın duvarında dev gibi.'],
      [N, 'Soldaki arabadan Kadir Baba iniyor. Rehin değil artık; Şahin Reis bırakmış. Ya da Kadir Baba izin istememiş. Arkasında Rüstem.'],
      [N, 'Sağdaki arabadan Şahin Reis iniyor. Arkasında Tahsin. Gözlüğü farların ışığında bembeyaz, gözleri görünmüyor.'],
      ['rustem', 'Dayı, ben sana söyledim! Kaçıyor! Karşı tarafın kızıyla, ambardan bir şeyler alıp kaçıyor!'],
      ['tahsin', 'Ağabey, kızını kaçırıyor! Ambara girmişler. Sekizinci madde, ağabey. Ambarın kapısını tek başına açan barışı bozmuş sayılır.'],
      [N, 'Kapıyı sen açmadın. Kapı açıktı. Ama şimdi kapının önünde sen duruyorsun.'],
      [N, 'Rüstem kolunu dayısının önüne uzatıyor, onu korur gibi. Tahsin ağabeyinin bir adım arkasında, onun gölgesinde. İki aileden iki adam, iki farın içinde, birbirine hiç bakmıyor. Bu gece hiç bakmadılar.'],
      [N, 'İki taraftan da adamlar iniyor. Kimse silah çekmiyor. Kimse silahından elini de çekmiyor.'],
      [N, 'Rüstem’in gözü sende. Sokakta elini sıkmıştın. Şimdi seni gösteriyor. Hangi sözünü tutacak? Hangi sözünü sen tutacaksın?', 'rustem_teklif'],
      [N, 'Rüstem’in gözü sende. Sokakta elini havada bırakmıştın. Şimdi onun eli ceketinin içinde.', 'rustem_ret'],
      [N, 'Rüstem’in gözü sende. “Düşüneyim” demiştin. Gözleri soruyor: düşündün mü kuzum?', 'rustem_oyun'],
      [N, 'Cebinde iki ceviz var. Kadir Baba’nın elleri boş.', 'yemin'],
      [N, 'Cebinde bir ceviz var. Kadir Baba’nın avucunda bir tane daha. İki ceviz ayrı düştü.', '!yemin'],
      [N, 'Ceketinin iç cebinde sözleşme. Kâğıt rüzgârda hışırdıyor gibi; oysa cebin kapalı. Kimse görmüyor. Herkes görecek.', 'sozlesme_sende'],
      [N, 'Leyla dosyayı paltosunun içine saklamış. Tahsin’in gözü bir an paltoya gidiyor. Bir şey anlıyor mu?', 'sozlesme_leylada'],
      [N, 'Sözleşme arkandaki ambarda, masanın üstünde. Tahsin’in gözü ambarın aralık kapısına kayıyor. Gidip bakmak istiyor. Gidemiyor; herkes orada.', 'sozlesme_yerinde'],
      ['kadir', '{evlat}. Gel. Yanıma gel.'],
      ['sahin', 'Leyla, kızım, buraya gel. Sen de, Kadir’in sağ kolu. Olduğun yerde kal. Bir adım atma.'],
      [N, 'Şahin Reis’in gözü kızında. Kızının kefil olduğu kişinin yanında durduğunu görüyor. Kefil, kefil olduğu kişinin yanından ayrılmaz. Ama baba kızını yanında ister.', 'kefil_leyla'],
      [N, 'Leyla’yı buraya kimse göndermedi. Kendi geldi, kendi yokuşu indi. Şahin Reis bunu biliyor ve bunu en çok sana affetmeyecek.', '!kefil_leyla'],
      [N, 'Leyla yanında. Kolunun koluna değdiğini hissediyorsun. Kıpırdamıyor. Babasına da gitmiyor.'],
      [N, 'Solunda Kadir Baba. Sağında Şahin Reis. Önünde deniz, arkanda ambar. Yokuşun başında, minarenin şerefesinde bir ışık yanıyor. Müezzin ezana hazırlanıyor.'],
      [N, 'Deniz iskelenin ayaklarını dövüyor. Bir dalga, bir dalga daha. Kimse konuşmuyor. Herkes birinin ilk konuşmasını bekliyor; ilk konuşan, ilk ateş eden olacak.'],
      [N, 'Cebinde bir şey ağırlaşıyor. İmame. Kesik ipiyle birlikte. Bu gece bir şahit olarak masanın altından aldığın şey hâlâ cebinde.', 'imame_sende'],
      [N, 'İki aile de sana bakıyor. Bir adım atman lazım. Hangi tarafa?']],
      gelecek: 'Gelecek bölümde, sezon finalinde: ezana kırk dakika var. Tespih hâlâ kayıp, sözleşme senin elinde ya da değil, ve iki aileden biri bu sabah iskeleden eksik dönecek. Barış masası son kez kuruluyor.' }
  }
};
