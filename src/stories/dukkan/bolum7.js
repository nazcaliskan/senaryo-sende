import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 7: "Emekli Tostu Günü"
// 2026-12 yeniden yazım; bu bölüme ilk kez görev ve mini oyunlar eklendi (g7ara, g7sohbet). Kanon: docs/DUKKAN_KANON.md
// Mekânlar: hastane, sokak (festival), kafe.
// KARAKTERLER: riza, anne, tuncay, emre, sevgul, cansu, melis, kerem, ozan.
// Okunan önceki bayraklar: k6_yardim_kabul / k6_yardim_red, k6_plan_hisse / k6_plan_kredi / k6_plan_cansu, ozan_af, k2_emre_al,
//   k1_emekli_soz / k1_emekli_zam, k4_melis_git.
// Büyük kararlar: k7_kavanoz_ortak / k7_kavanoz_borc / k7_kavanoz_red (g1), k7_cansu_dinle / k7_cansu_red (g3).
// Sonraki bölümlerin okuduğu küçük bayraklar: koridor_melis / koridor_kerem / koridor_riza.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'd7_gun', ad: 'Emekli Tostu Günü', alt: 'Rıza Dayı ameliyatta. Sokak bir festivale dönüyor ve her tost bir hisse demek.',
      adimlar: [{ id: 'hazirlik', ad: 'Festival hazırlığını tamamla' }, { id: 'anne', ad: 'Ameliyat boyunca annenle bağı koparma' }, { id: 'kasa', ad: 'Günün kasasını doldur' }], gerek: 2,
      odul: { guven: { mahalle: +1 }, not: 'Mahalle sana daha çok güveniyor · sezon ipucu: festival günü elektrik panosunun fotoğrafını biri çekti.' } }],
  onceki: [
    ['Rıza Dayı’nın 1998 kontratında yedinci madde: satış olursa önce kiracı alabilir.'],
    ['Mahallenin zarfını kabul ettin. Kırk iki bin.', 'k6_yardim_kabul'],
    ['Mahallenin zarfını geri çevirdin.', 'k6_yardim_red'],
    ['Dükkânı mahalle hissesiyle almaya karar verdin.', 'k6_plan_hisse'],
    ['Yirmi yıllık bir kredi planı yaptın.', 'k6_plan_kredi'],
    ['Cansu’yu aradın. TostLab ortaklık konuşmaya hazır.', 'k6_plan_cansu'],
    ['Annen bileziğini masaya koydu: “İlk hisse.”']],
  nodes: {
    g7soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Bir tezgâhın üstünde beş kiloluk bir turşu kavanozu duruyor. İçinde turşu yok.'],
      [N, 'Kavanozun içi lastikle bağlanmış rulo rulo paralarla dolu. En alttaki banknotlar o kadar eski ki artık tedavülde bile değil.'],
      [N, 'Kavanozun sahibi önlüğünü çıkarmış, ütülü bir gömlek giymiş ve kavanozu iki eliyle sana doğru itiyor.']],
      next: 'g0' },

    g0: { set: 'hastane', mood: 'safak', bolum: 'Bölüm 7 · Emekli Tostu Günü', on: ['riza', 'anne'], lines: [
      [N, 'Sabah yedi. Rıza Dayı ameliyathanenin kapısının önünde bir sedyede yatıyor; başında mavi bir bone, bıyığı her zamanki gibi özenle taranmış.'],
      ['riza', 'Altı saat sürecekmiş. Altı saat ne ki? Kırk yıl göz açıp kapayana kadar geçti.'],
      [N, 'Annen sedyenin kenarını tutuyor, bırakmıyor. Bir hemşire kibarca “Vakit geldi” diyor.'],
      ['riza', 'Bana bir şey söyle yeğenim. İçeride düşüneyim.']],
      ipucu: 'Rıza Dayı bu sözü ameliyathaneye götürecek.',
      choices: [
        { t: '“Dükkânı alacağım dayı. Yedinci madde. Kepenk hiç inmeyecek.”', to: 'g0b', set: 'soz_dukkan', guven: { riza: +2 } },
        { t: '“Ne olursa olsun yanındayım. Dükkân olsun, olmasın.”', to: 'g0b', set: 'soz_yaninda', guven: { riza: +1 } },
        { t: '“Uyanınca avokadolu tost yiyeceksin. Söz.”', to: 'g0b', set: 'soz_saka', guven: { riza: +1, mahalle: +1 } }] },

    g0b: { set: 'hastane', mood: 'safak', on: ['riza', 'anne'], lines: [
      [N, 'Rıza Dayı gülümsüyor. “Kemal’in maddesi” diyor. “Kemal derdi ki bir gün bu madde birini kurtarır. Ben kendimi sandım.”', 'soz_dukkan'],
      [N, 'Rıza Dayı elini uzatıp yanağına dokunuyor. “Dükkân bir bahane” diyor. “Asıl iş sen gel diye.”', 'soz_yaninda'],
      [N, 'Rıza Dayı kahkaha atıyor, hemşire telaşlanıyor. “Avokado ne lan?” diyor ve sedye kapıdan içeri giriyor.', 'soz_saka'],
      [N, 'Kapı kapanıyor. Annen plastik bir sandalyeye çöküyor, sen de yanına oturuyorsun.'],
      [N, 'Koridorun ucundan İsmet Amca serumunu sürükleyerek geliyor. “Rıza’ya söyle” diyor, “tostu hâlâ ağzımda.” Annen ilk kez gülümsüyor.', 'oda_tost'],
      [N, 'Koridorun ucundan İsmet Amca serumunu sürükleyerek geliyor. Hiçbir şey söylemeden annenin yanına oturup ameliyathanenin kapısına bakıyor.', 'oda_sohbet'],
      [N, 'Telefonun titriyor. Tuncay yazmış: “Dükkânın önüne gel. Bir şey göstereceğim. Rıza abi ameliyattayken göstermem lazım.”'],
      ['anne', 'Git. Ben buradayım. Bir şey olursa yazarım, sen de bana yaz. Sürekli yaz.']],
      next: 'g1' },

    g1: { set: 'sokak', on: ['tuncay', 'sevgul'], soru: 'Tuncay’ın kavanozunu ne yapacaksın?', lines: [
      [N, 'Feriköy, sabah dokuz. Tuncay dükkânının önünde bekliyor; önlüğü yok, ütülü bir gömlek giymiş ve tezgâhında soğuk açılıştaki kavanoz duruyor.'],
      ['tuncay', 'Yirmi beş yıl biriktirdim. Kızımın düğünü için. Kız hukuk okuyor, düğün yakın değil. Para burada duracağına senin dükkânında dursun.'],
      [N, 'Kavanozda yüz seksen bin lira var. Tuncay sayıyı kendisi söylüyor, sesi titremiyor.'],
      ['tuncay', 'Ama bir şartım var. Bana “abi, sağ ol” deyip geçme. Bu para ne olacak, onu söyle.'],
      [N, 'Sevgül Teyze taburesinden izliyor, ağzını açmıyor. Bu kez haberi kimseden duymayacak, kendi gözüyle görüyor.']],
      ipucu: 'Bu kavanozu kabul edersen Tuncay’la aranda yeni bir bağ kurulur. Nasıl bir bağ olacağı senin cevabına bağlı.',
      choices: [
        { t: '“Ortak. Tabelaya senin adın da yazılır: ‘Rıza’nın Yeri ve Tuncay.’”', to: 'g1b', set: 'k7_kavanoz_ortak', guven: { mahalle: +1, kasa: +1 },
          buyuk: 'Tuncay artık ortağın. Kokoreç ve tost aynı tabelada.' },
        { t: '“Borç. Faiziyle öderim. Kızının düğününe yetişir.”', to: 'g1b', set: 'k7_kavanoz_borc', guven: { kasa: +1 },
          buyuk: 'Tuncay’a borçlandın. Her kuruşunu hatırlayacak.' },
        { t: '“Abi, alamam. Bu kızının parası. Ben başka yerden bulurum.”', to: 'g1b', set: 'k7_kavanoz_red', guven: { mahalle: +1, kasa: -1 },
          buyuk: 'Tuncay’ın kavanozunu geri verdin. Kavanoz rafına döndü.' }] },

    g1b: { set: 'sokak', on: ['tuncay', 'emre', 'sevgul'], lines: [
      [N, 'Tuncay bir an susuyor, sonra bıyığını sıvazlayıp gülüyor. “Rıza abi beni öldürür” diyor. “Ama önce ameliyattan çıksın.”', 'k7_kavanoz_ortak'],
      [N, 'Tuncay kavanozu sana uzatıp elini sıkıyor. “Faizi kokoreç olarak ödersin” diyor. “Her cuma bir porsiyon, ömür boyu.”', 'k7_kavanoz_borc'],
      [N, 'Tuncay kavanozu geri alıyor ama kapağını kapatmıyor. “Peki” diyor. “Ama kavanoz burada, rafta duracak. Fikrini değiştirirsen kapak açık.”', 'k7_kavanoz_red'],
      [N, 'Emre koşarak geliyor. Elinde kocaman bir pankart var, boyası daha kurumamış: “EMEKLİ TOSTU GÜNÜ. Bir tost, bir hisse.”'],
      ['emre', 'Sevgül Teyze’nin fikri! Bugün bütün emekliler buraya gelecek. Her tostun parası hisseye gidecek. Albay bir plan yazdı bile.'],
      ['sevgul', 'Rıza ameliyattayken burada oturup ağlayacak değiliz ya. Tost yapacağız.'],
      [N, 'Albay, yani emekli albay Necdet Bey, elinde bir tahta ve tebeşirle geliyor. Dükkânın önünü bir askerî harekât planı gibi çiziyor.']],
      next: 'g1c' },

    g1c: { set: 'sokak', on: ['emre', 'sevgul', 'ozan?ozan_af'], lines: [
      [N, 'Albay tahtaya iki ok, bir daire ve bir çarpı çiziyor. Daire semaver, çarpı Sevgül Teyze’nin taburesi; oklar kuyruğun gideceği yön.'],
      ['emre', 'Albayım, bu çarpı neden Sevgül Teyze?'],
      [N, 'Albay tebeşiri tahtaya vurup “Merkez komuta” diyor. Sevgül Teyze taburesinden başını sallıyor; rütbeyi kabul etmiş.'],
      [N, 'Kaldırımın kenarında, bir ağacın gölgesinde Ozan duruyor. Elinde bir poşet var, yaklaşmaya cesaret edemiyor.', 'ozan_af'],
      [N, 'Yanına gidiyorsun. Ozan poşeti uzatıyor: içinde iki kilo Kars kaşarı. “Dün gece hastaneye gittim” diyor. “İçeri almadılar. Ben de bunu aldım.”', 'ozan_af'],
      [N, 'Emre tezgâhı kurarken bir yandan yayına hazırlanıyor; halka ışığını bir sandalyeye bantlıyor.', 'k2_emre_al'],
      [N, 'Emre kuyruğun başında; dükkânda çalışmıyor ama bugün önlüğünü kendisi getirmiş. “Gönüllüyüm” diyor. “Bugün herkes gönüllü.”', 'k2_emre_yok'],
      ['sevgul', 'Hadi bakalım. Rıza ameliyattan çıkana kadar bu sokakta bir tek boş masa kalmayacak.']],
      next: 'g1d' },

    g1d: { set: 'sokak', on: ['kerem', 'sevgul'], lines: [
      [N, 'Saat on birde Kerem geliyor. Bugün üniformalı; elinde koçan değil, bir form var.'],
      ['kerem', 'Sokağı kapatmak için etkinlik izni lazım. Belediyeye dilekçe verilir, iki gün sürer.'],
      ['kerem', 'Bugün yapabileceğim tek şey şu: kaldırımlar masa, yol açık. Yol kapanırsa ben yazmasam başkası yazar.'],
      [N, 'Albay’ın planında masalar yolun ortasına kadar uzanıyor. Sevgül Teyze kollarını kavuşturmuş, Kerem’e bakıyor.']],
      ipucu: 'Kerem kuralı esnetmez. Ama kuralın içinde sana yer açabilir.',
      choices: [
        { t: '“Yol açık kalsın. Albay planı kaldırıma göre yeniden çizsin.”', to: 'g1e', set: 'izin_kaldirim', guven: { kerem: +1 } },
        { t: '“Dilekçeyi şimdi yazalım. Sen götür, belki öğlene çıkar.”', to: 'g1e', set: 'izin_dilekce', guven: { kerem: +1, mahalle: +1 } },
        { t: '“Bir günlüğüne görmezden gel Kerem. Rıza Dayı ameliyatta.”', to: 'g1e', set: 'izin_rica', guven: { kerem: -1, mahalle: +1 } }] },

    g1e: { set: 'sokak', on: ['kerem', 'sevgul'], lines: [
      [N, 'Albay planına bakıp iç çekiyor, sonra tebeşirle yolu siliyor. “Dar cephe” diyor. “Zor ama olur.”', 'izin_kaldirim'],
      [N, 'Kerem dilekçeyi arabasının kaputunda, senin ağzından yazıyor. Yarım saat sonra mesaj atıyor: “Onaylandı. Saat ikiden gece ona kadar.”', 'izin_dilekce'],
      [N, 'Kerem kasketini çıkarıp bir süre elinde tutuyor. “Ben görmezden gelirim” diyor. “Ama müdürüm görmezden gelmez.”', 'izin_rica'],
      [N, 'Sevgül Teyze Kerem’in arkasından bakıp “Bu çocuk iyi” diyor. “Bıyık bıraksa daha iyi.”'],
      [N, 'Albay tahtasını koltuğunun altına alıp Kerem’e asker selamı veriyor. Kerem ne yapacağını bilemeyip kasketine dokunuyor.']],
      next: 'g7ara' },

    g7ara: { set: 'sokak', on: ['sevgul'], lines: [
      [N, 'Festivale iki saat var. Albay’ın planına göre üç şey eksik: hoparlörün kablosu, Sevgül Teyze’nin davet listesi ve hisse makbuzlarının koçanı.'],
      ['sevgul', 'Liste bende değil, ben ezbere bilirim. Ama Albay kâğıt istiyor. Bir yere koydum, hatırlamıyorum.']],
      ipucu: 'Sevgül Teyze listeyi göz önünde bir yere koyar. Tuncay kablosunu güneşte bırakmaz.',
      oyun: { tur: 'ara', soru: 'Festival hazırlığı: eksikleri bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'araba', ad: 'Park etmiş araba', t: 'Arabanın bagajında Tuncay’ın kırmızı uzatma kablosu, kangal kangal. Üstünde “Tuncay’ındır, dokunma” yazan bir etiket.' },
          { yer: 'pencere', ad: 'Karşı balkon', t: 'Sevgül Teyze’nin balkonunda, demire sıkıştırılmış katlanmış bir kâğıt: davet listesi. Yüz kırk isim, hepsi el yazısı.' },
          { yer: 'kaldirim', ad: 'Kaldırım', t: 'Kaldırımın kenarında Melis’in bıraktığı bir koli. İçinde annenin bankasından kalma eski bir makbuz koçanı var.' },
          { yer: 'rogar', ad: 'Yerdeki gazete', bos: true, t: 'Yere serilmiş gazetenin üstünde sokağın kedisi uyuyor. Festival onu ilgilendirmiyor.' },
          { yer: 'golge', ad: 'Kepenkler', bos: true, t: 'İnik kepengin önünde biri kepçe unutmuş. Tuncay’ın ikinci kepçesi. Ona söylemiyorsun.' }],
        sonucMetni: { tamam: 'Kablo, liste, koçan. Albay tahtaya üç tik atıyor: “Harekât hazır.”', eksik: 'Albay eksikleri kendi bulup söyleniyor: “Sivil.”' } },
      choices: [
        { t: 'Festival hazırlığını tamamladın.', to: 'g2', sonuc: 'tamam', adim: 'd7_gun.hazirlik', guven: { mahalle: +1 } },
        { t: 'Hazırlıkta eksik kaldı ama Albay hallediyor.', to: 'g2', set: 'g7_hazirlik_eksik' }] },

    g2: { set: 'sokak', on: ['sevgul', 'tuncay', 'emre', 'melis'], lines: [
      [N, 'Öğlen sokak bir festival alanına dönüşüyor. İki kaldırım da masalarla dolu; Kerem gelip ölçüyor, yüzde otuzu biraz aşmış ama metreyi cebine koyuyor.'],
      [N, 'Hayri Amca’nın köpeği Paşa masaların arasında dolaşıyor. Birisi boynuna “Hissedar” yazılı bir kurdele bağlamış.', 'kopek_ekmek'],
      [N, 'Sokağın iki ucuna belediyenin bariyerleri konmuş. Bariyerdeki kâğıdın altında Kerem’in imzası var.', 'izin_dilekce'],
      [N, 'Masalar kaldırımlara sıkışmış, yol açık. Geçen arabalar yavaşlayıp camlarını açıyor; bir taksici kornaya basıp tost istiyor.', 'izin_kaldirim'],
      [N, 'Saat ikide köşede başka bir zabıta arabası duruyor. Kerem onunla uzun uzun konuşuyor, sonra araba gidiyor; Kerem’in yüzü gergin.', 'izin_rica'],
      [N, 'Sevgül Teyze sokağın ortasında bir sandalyenin üstünde, elinde Tuncay’ın megafonu. Emekliler kuyrukta, ellerinde ilaç kutuları ve emekli kartları.'],
      ['sevgul', 'Kırk yıl bu dükkândan tost yedik! Şimdi sıra bizde, bu dükkânı biz ayakta tutacağız!'],
      [N, 'Kuyruk alkışlıyor. Tostlar çıkmaya başladığında Melis sana dönüyor; bir fiyat belirlemen gerekiyor.'],
      ['melis', 'Ne kadar alacağız? Bugünün parası doğrudan hisse hesabına gidecek. Ne dersen tabloya o yazılır.']],
      ipucu: 'Bugün kasaya giren her kuruş bir hisse. Ama bugünü kim hatırlayacak?',
      choices: [
        { t: '“Bugün bütün emeklilere tost bedava! Diğerleri istediği kadar ödesin!”', to: 'g2b', set: 'festival_bedava', guven: { mahalle: +2, kasa: -1 } },
        { t: '“Gönlünden ne koparsa! Bir tost, bir fiyat yok. Herkes kalbine göre.”', to: 'g2b', set: 'festival_gonul', guven: { mahalle: +1, kasa: +1 }, adim: 'd7_gun.kasa' },
        { t: '“Tost yarışması! Rıza’nın Yeri’ne karşı Tuncay Kokoreç! Bilet yüz lira!”', to: 'g2b', set: 'festival_yaris', guven: { kasa: +1 }, adim: 'd7_gun.kasa' }] },

    g2b: { set: 'sokak', on: ['sevgul', 'tuncay', 'emre'], lines: [
      [N, 'Emekliler tostlarını alıp masalara oturuyor. Bir rezidans sakini tostu için iki yüz lira bırakıp “Bu bir hisse mi?” diye soruyor, Sevgül Teyze “Evet kızım” diyor.', 'festival_bedava'],
      [N, 'Kasaya on lira da giriyor, bin lira da. Bir taksici bütün bahşişini bırakıyor. Bir çocuk kumbarasını getiriyor.', 'festival_gonul'],
      [N, 'Tuncay önlüğünü bağlayıp ızgaranın başına geçiyor. “Kokoreç-tost!” diye bağırıyor. Jüri Sevgül Teyze; ikisinden de bir ısırık alıp “Berabere” diyor.', 'festival_yaris'],
      [N, 'Öğleden sonra üçte Emre’nin yayınında elli bin kişi var. Sevgül Teyze telefonu Emre’nin elinden alıp burnunu kameraya yaklaştırıyor.'],
      ['sevgul', 'Bakın evlatlarım. Bu dükkân kırk yıl bizi doyurdu. Şimdi bir şirket gelip alacakmış. Almasın. Herkes bir tost alsın. Bir tost, bir hisse.'],
      [N, 'Yayının altına yorumlar akıyor. Almanya’dan biri “Annem Feriköylüydü, bir hisse benden” yazıp bağış linkine tıklıyor; ardından Hollanda’dan, İzmir’den, Kars’tan.'],
      ['emre', 'Bayram Usta yazdı! Kars’tan! “Kırk yıllık müşterimin dükkânına bir teker kaşar benden” diyor!'],
      [N, 'Emre’nin geceki bağış yayınından gelenler de tahtaya ekleniyor: yüz otuz bin. Gönderenlerin yarısı adını yazmamış.', 'emre_bagis'],
      [N, 'Kerem kalabalığın içinden geçip metresini bir kez daha açıyor, sonra kapatıyor. Yanına gelip “Bugün metrem bozuk” diyor, yüzü ciddi.'],
      [N, 'Yayının sayacı fırlıyor. Kalabalığın arasında turuncu askılı bir sırt çantası taşıyan yabancı biri dükkânın yan duvarındaki elektrik panosunun fotoğrafını çekiyor.']],
      next: 'g2c' },

    g2c: { set: 'sokak', on: ['kerem'], lines: [
      [N, 'Adam bir fotoğraf daha çekiyor; bu kez panonun kapağını açıp içini. Sonra telefonunu cebine koyup kuyruğa giriyor, tost için gelmiş gibi.'],
      [N, 'Kimse ona bakmıyor; herkes Sevgül Teyze’nin yayınında. Kerem kalabalığın öbür ucunda, sırtı size dönük.']],
      ipucu: 'Bu adam yüzünü göstermek istemiyor. Ne kadarını göreceğine sen karar ver.',
      choices: [
        { t: 'Kuyruğa sen de gir, iki kişi arkasında dur.', to: 'g2d', set: 'askili_takip' },
        { t: 'Tezgâhın arkasından onun fotoğrafını çek.', to: 'g2d', set: 'askili_foto' },
        { t: 'Kerem’e işaret et: “Şu adam panoyu açtı.”', to: 'g2d', set: 'askili_kerem', guven: { kerem: +1 } }] },

    g2d: { set: 'sokak', on: ['kerem'], lines: [
      [N, 'Adam kuyrukta iki kez arkasına bakıyor. Sıra ona gelince tost almadan çıkıp kalabalığa karışıyor; çantasının askısı bir an ışıkta parlıyor.', 'askili_takip'],
      [N, 'Fotoğrafta yüzü yarım çıkıyor: sakallı, otuzlarında, kulağında kablosuz kulaklık. Fotoğrafı telefonunda ayrı bir klasöre koyuyorsun.', 'askili_foto'],
      [N, 'Kerem kalabalığı yararak panoya yürüyor. Adam onu görünce yön değiştiriyor; Kerem panonun kapağını kapatıp not defterine bir şey yazıyor.', 'askili_kerem'],
      [N, 'Kuyrukta rezidanstaki genç adam var; tostunu iade etmek isteyen. Bu kez yanında altı arkadaşı var ve hepsi hisse makbuzu istiyor.', 'iade_anlat'],
      [N, 'Japon rehber yayına yazıyor: “Avokado ne!” Altında kırk kişilik grubun fotoğrafı, hepsi elinde bir tostla.', 'turist_hep'],
      [N, 'Hoparlörden Sevgül Teyze’nin sesi geliyor: “Kırk tost daha!” Panonun kapağı rüzgârda hafifçe tıkırdıyor.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'sokak', on: ['emre'], lines: [
      [N, 'Telefonun titriyor. Annen hastaneden yazıyor; ameliyat başlayalı dört saat oldu.']],
      ipucu: 'Annen bir koridorda tek başına. Senin bir cümlen onun dört saatini değiştirebilir.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen ameliyathanenin önünden yazıyor.', akis: [
        ['anne', 'dört saat oldu. doktor çıkmadı'],
        ['anne', 'orada ses var. ne yapıyorsunuz'],
        { secenek: [
          { t: 'Bütün mahalle burada anne. Rıza Dayı için tost yapıyoruz.', y: 1, cevap: [['anne', 'gördüm. sevgül megafonla. abim görse utanır. ama sevinir']] },
          { t: 'İş var anne, sonra yazarım.', y: -1, cevap: [['anne', 'tamam']] }] },
        ['anne', 'bileziği melis’e verdim. tabloya yazmamış. ona söyle yazsın'],
        { secenek: [
          { t: 'Yazdırırım. İlk satıra.', y: 1, cevap: [['anne', 'iyi. kapı açıldı. doktor çıkıyor']] },
          { t: 'Bilezik sende kalsın anne.', y: 0, cevap: [['anne', 'kalmaz. kapı açıldı. doktor çıkıyor']] }] }] },
      choices: [
        { t: 'Annenle bağı koparmadın.', to: 'g3', sonuc: 'iyi', adim: 'd7_gun.anne', set: 'g7_anne_yaninda' },
        { t: 'Annene kısa yazdın.', to: 'g3', set: 'g7_anne_kisa' }] },

    g3: { set: 'kafe', on: ['cansu', 'melis'], soru: 'Cansu’nun sözleşmesini dinleyecek misin?', lines: [
      [N, 'Annenin son mesajını okuyamadan dükkânın kapısında bir siyah takım elbise, beyaz spor ayakkabılar ve sıkı bir at kuyruğu beliriyor.'],
      ['cansu', 'Muhteşem. Gerçekten. Bir ajansa bu festivali yaptırmak bir milyon tutardı. Siz bedavaya yaptınız.'],
      ['cansu', 'Ortaklık konuşmuştuk. Hazırladım: dokuz milyonun dördünü biz koyarız. Yüzde kırk dokuz hisse, logolar yan yana. Rıza Bey’in yüzü bizde.', 'k6_plan_cansu'],
      ['cansu', 'Size bir teklifim var. Dokuz milyonun dördünü biz koyarız. Karşılığında yüzde kırk dokuz hisse. Logolar yan yana.', '!k6_plan_cansu'],
      [N, 'Melis Cansu’nun önüne geçiyor, kollarını kavuşturuyor. “Yüzde kırk dokuz bugün” diyor. “Yarın yüzde elli bir olur.”'],
      [N, 'Cansu gülümsüyor ve bir dosyayı tezgâha bırakıyor. Dosyanın kapağında turuncu bir tost dilimi var.']],
      ipucu: 'Bu dosyayı açarsan içindeki rakamlar aklından çıkmayacak.',
      choices: [
        { t: '“Sözleşmeyi bırakın. Melis okusun, sonra konuşuruz.”', to: 'g3b', set: 'k7_cansu_dinle', guven: { kasa: +1, turuncu: +1 },
          buyuk: 'TostLab’in sözleşmesi tezgâhında duruyor.' },
        { t: '“Hayır Cansu. Ne yüzde kırk dokuz, ne yüzde bir. Turuncu yok.”', to: 'g3b', set: 'k7_cansu_red', guven: { mahalle: +1, riza: +1, turuncu: -1 },
          buyuk: 'Cansu’ya kapıyı kapattın. TostLab bunu kişisel algılayacak.' }] },

    g3b: { set: 'kafe', on: ['cansu', 'melis'], lines: [
      [N, 'Cansu başını sallayıp dosyayı Melis’in eline tutuşturuyor. “Bir hafta” diyor. “Sonra fiyat değişir.” Melis dosyayı tezgâhın altına, kasanın yanına koyuyor.', 'k7_cansu_dinle'],
      [N, 'Cansu dosyayı geri alıyor. Kapıda durup dönüyor; yüzündeki gülümseme ilk kez kayboluyor. “Ben bunu kişisel almam” diyor. “Ama Maslak’ta kimse unutmaz.”', 'k7_cansu_red'],
      [N, 'Telefonun çalıyor. Annen. Sesi titriyor ama bu kez başka türlü.'],
      [N, '“Çıktı” diyor annen. “Doktor iyi dedi. Uyandı. İlk sorduğu şey dükkân.”'],
      [N, 'Sokakta bir alkış kopuyor. Biri duymuş, biri söylemiş; Sevgül Teyze megafonu kapıp “Rıza çıktı!” diye bağırıyor.']],
      next: 'g3e' },

    g3e: { set: 'sokak', on: ['tuncay'], lines: [
      [N, 'Akşam yedide kalabalığın arasından sırtında kitap dolu bir çantayla genç bir kız Tuncay’ın tezgâhına yürüyor. Tuncay’ın kızı Elif, hukuk dördüncü sınıf.'],
      [N, 'Elif babasının boş tezgâhına, sonra kavanozun durduğu yere bakıyor. “Babam ortak olmuş” diyor. “Bana sormadan.”', 'k7_kavanoz_ortak'],
      [N, 'Elif kavanozun durduğu yere bakıyor. “Babam borç vermiş” diyor. “Senedi var mı?”', 'k7_kavanoz_borc'],
      [N, 'Elif tezgâhtaki kavanozu görüp gülümsüyor. “Babam bunu size vermek istemiş” diyor. “Siz almamışsınız.”', 'k7_kavanoz_red'],
      [N, 'Elif’in elinde yedinci maddenin fotokopisi var; babası göstermiş. Kenarına kurşun kalemle notlar almış.']],
      ipucu: 'Elif hukuk okuyor ve babasının parasını herkesten iyi biliyor. Onu nasıl karşıladığın ileride bir masada önemli olabilir.',
      choices: [
        { t: '“Elif, şu notlarını bize anlatır mısın? Avukatımız emekli, sen tazesin.”', to: 'g3f', set: 'elif_oku', guven: { mahalle: +1 } },
        { t: '“Senet yazalım Elif. Ne istiyorsan yazalım.”', to: 'g3f', set: 'elif_senet', guven: { kasa: -1, mahalle: +1 } },
        { t: '“Elif, bu baban ile benim aramda.”', to: 'g3f', set: 'elif_ters', guven: { mahalle: -1 } }] },

    g3f: { set: 'sokak', on: ['tuncay'], lines: [
      [N, 'Elif bir masanın kenarına oturup notlarını okuyor: önalımda bedel şişirilirse itiraz edilebilir, bağımsız ekspertiz istenebilir. Melis bunu tablosuna kırmızıyla yazıyor.', 'elif_oku'],
      [N, 'Elif bir peçeteye iki satır yazıp ikinize imzalatıyor. Tuncay peçeteyi katlayıp gömleğinin cebine koyuyor: “Bu benim en değerli senedim.”', 'elif_senet'],
      [N, 'Elif omuz silkip babasının yanına gidiyor. Tuncay kızına bir şey söylüyor; Elif bir daha bu tarafa bakmıyor.', 'elif_ters'],
      [N, 'Sokağın ampulleri yanıyor. Tuncay kızının çantasını omzuna alıp kalabalığa bakıyor.']],
      next: 'g3c' },

    g3c: { set: 'sokak', mood: 'gece', on: ['tuncay', 'melis', 'kerem'], lines: [
      [N, 'Gece on. Festival bitiyor. Elli metre boyunca masalar dağınık: peçeteler, bardaklar, unutulmuş bir şemsiye, bir de kumbara.'],
      [N, 'Tuncay masaları topluyor; kendi masalarını kendi kaldırımına, seninkileri seninkine. Yirmi beş yıldır ilk kez hiçbirini karıştırmıyor.'],
      ['melis', 'Bugün iki milyon dört yüz bin. Hisse olarak. Tek günde.', 'k6_yardim_kabul'],
      ['melis', 'Bugün bir milyon dokuz yüz bin. Hisse olarak. Zarfı almasaydın da mahalle geldi.', 'k6_yardim_red'],
      ['tuncay', 'Bugün kokoreç satmadım biliyor musun? Bir porsiyon bile. Bütün gün tost yaptım. Rıza abi duyarsa beni evlat edinir.'],
      [N, 'Melis’e festivalde çektiğin fotoğrafı gösteriyorsun. Yüzü büyütüp kaşlarını çatıyor: “Bunu Maslak’ta gördüm. TostLab’in güvenlik danışmanı.”', 'askili_foto'],
      [N, 'Tuncay boş kavanozu kendi tezgâhına ters çevirip koymuş. Kapağının üstüne keçeli kalemle “Ortak” yazmış.', 'k7_kavanoz_ortak'],
      [N, 'Sevgül Teyze taburesinde uyuyakalmış. Megafon kucağında, bir eli hâlâ çay bardağında. Kimse onu uyandırmaya kıyamıyor.'],
      [N, 'Kerem sokağın başında duruyor. Nöbeti bitmiş ama gitmemiş; elinde iki simit var.'],
      [N, 'Simitlerin altında katlanmış bir kâğıt görüyorsun: müdürlükten yazılı uyarı. Kerem fark ettiğini görünce kâğıdı cebine sokuyor.', 'izin_rica'],
      [N, 'Belediyenin bariyerlerini Kerem tek başına toplamış, kaldırımın kenarına dizmiş. Sabah depoya kendisi götürecek.', 'izin_dilekce'],
      [N, 'Melis’in elinde iki karton bardak kahve var. Birini sana uzatırken Kerem’in simitlerine bakıyor.']],
      next: 'g3g' },

    g3g: { set: 'sokak', mood: 'gece', on: ['melis'], lines: [
      [N, 'Masadaki kumbarayı kaldırıyorsun. Pembe, plastik, bir domuz; altında yapıştırma bir etiket var: “Defne, 3-B.”'],
      [N, 'Öğlen bir çocuk kumbarasını getirmişti ama kimse adını sormamıştı. Kumbara ağır; içinde bozukluklar şıngırdıyor.'],
      ['melis', 'Hisse hesabına mı yazalım? Yoksa bu bir çocuğun bütün parası mı, bilmiyorum.']],
      ipucu: 'Defne bu kumbarayı sana kendi eliyle getirdi. Ona ne döneceği, bir kapıyı açabilir.',
      choices: [
        { t: 'Kumbarayı aç, say, hisseye yaz.', to: 'g3h', set: 'kumbara_say', guven: { kasa: +1 } },
        { t: '“Yarın Defne’yi buluruz. Kumbarası da makbuzu da kendisine.”', to: 'g3h', set: 'kumbara_iade', guven: { mahalle: +1 } },
        { t: 'Uyuyan Sevgül Teyze’nin kucağına bırak: “Teyze bulur.”', to: 'g3h', set: 'kumbara_sevgul', guven: { mahalle: +1 } }] },

    g3h: { set: 'sokak', mood: 'gece', on: ['melis', 'kerem'], lines: [
      [N, 'Kumbaradan tam iki yüz on dört lira ve bir düğme çıkıyor. Melis tahtaya yazarken “Defne” adını ayrı bir satıra koyuyor.', 'kumbara_say'],
      [N, 'Melis bir makbuz kesiyor, üstüne “Rıza’nın Yeri hissedarı Defne” yazıyor. Kumbarayla birlikte çantana koyuyorsun.', 'kumbara_iade'],
      [N, 'Sevgül Teyze uykusunda kumbaraya sarılıyor. Kerem gülmemek için dudağını ısırıyor.', 'kumbara_sevgul'],
      [N, 'Telefonun titriyor. Annen yazmış: “Uyandı yine. Seni soruyor.”']],
      next: 'g3d' },

    g3d: { set: 'hastane', mood: 'gece', on: ['melis', 'kerem'], lines: [
      [N, 'Gece on bir. Hastanenin koridorunda bekliyorsun; elinde folyoya sarılı bir tost var.'],
      [N, 'Doktor kapıda kısa bir konuşma yapıyor: iki damar, üç saat fazladan, ama kalp güçlü. “İnatçı bir kalp” diyor. “Bu yaşta pek görmem.”'],
      [N, 'Annen Rıza Dayı’nın elini öpüp odadan çıkıyor, kimse görmesin diye koridorun sonundaki pencerenin önünde bir süre ağlıyor.'],
      [N, 'Sonra eve gidiyor, sabah gelecek. Koridorda yalnız değilsin; Melis de Kerem de peşinden gelmiş, ikisi de ötekinin orada olacağını bilmiyormuş.'],
      [N, 'Kapının camından Rıza Dayı’yı görüyorsun. Gözleri kapalı, bıyığı yastığın üstünde; bir eli battaniyenin dışında, avucu açık.'],
      [N, 'Hemşire içeri girmene bir dakika izin veriyor. Folyolu tostu komodinin üstüne bırakıyorsun. Rıza Dayı gözünü açmadan burnunu kıpırdatıp “Yarın yerim” diye mırıldanıyor.'],
      [N, 'Melis kahvesini, Kerem simidini uzatıyor. İkisi de bir an birbirine bakıyor, sonra sana.']],
      ipucu: 'Bu koridorda kimi yanında tuttuğun, ilerde kimin yanında kalacağını söyleyecek.',
      choices: [
        { t: 'Melis’in kahvesini al: “Kal Melis. Sözleşmeyi birlikte okuyalım.”', to: 'g4b', set: 'koridor_melis', guven: { melis: +2 } },
        { t: 'Kerem’in simidini al: “Kal Kerem. Kural dışı bir gece.”', to: 'g4b', set: 'koridor_kerem', guven: { kerem: +2 } },
        { t: '“İkiniz de gidin, dinlenin. Ben Rıza Dayı’yla kalacağım.”', to: 'g4b', set: 'koridor_riza', guven: { riza: +1 } }] },

    g4b: { set: 'hastane', mood: 'gece', on: ['melis?koridor_melis', 'kerem?koridor_kerem'], son: true, lines: [
      [N, 'Kerem kibarca başını sallayıp gidiyor. Melis yanına oturup başını omzuna dayıyor; bir süre sonra uyuyakalıyor.', 'koridor_melis'],
      [N, 'Melis gülümseyerek kahvesini bırakıp gidiyor. Kerem yanına oturuyor, simidi ikiye bölüyor. Bir saat boyunca yönetmelikten değil, babasından bahsediyor.', 'koridor_kerem'],
      [N, 'İkisi de gidiyor. Koridorda sen ve Rıza Dayı’nın odasından gelen monitör sesi kalıyor. Bir ara kapıdan bakıyorsun; Rıza Dayı uykusunda tost makinesinin kapağını kapatır gibi elini oynatıyor.', 'koridor_riza'],
      [N, 'Gece yarısı telefonuna bir e-posta düşüyor. Gönderen Hikmet Bey’in avukatı, konu: “Satış Bildirimi.”'],
      [N, 'TostLab teklifini güncellemiş. Yeni fiyat on milyon beş yüz bin. Otuz günlük süre bugünden başlıyor.'],
      [N, 'Melis’in tablosundaki hedef bir gecede bir milyon üç yüz bin büyüdü. Yirmi dokuz gün kaldı.']],
      gelecek: 'Hedef on buçuk milyon, Feriköy her kapıdan bir hisse topluyor ve elektrikler tam gece festivalinin ortasında kesiliyor.' }
  }
};
