import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Çınaraltı Nöbeti · Bölüm 7: "Kül Olan Arşiv"
// Yapı: Aksoy Ekspertiz'in yanan bürosu (gece; Leyla merdivende, itfaiye çavuşu) -> aynı büro sabah (raftaki temiz iz, sekreter
//   Nesrin Hanım, camlar dışarıda) -> hastane (Leyla'nın sargılı eli, Behram'dan geldiği söylenen tehdit mesajı; Ilgaz'ın yanık
//   yorumu) -> Tuna Yapı'nın örnek dairesi (Behram; "Hanımefendi" mektubu) -> Çınaraltı, eczane (gece; camda cam taş ve daktilolu
//   not; nöbet).
// Bitiş (`son: true`): 03.33'te Sermet arar. Yaşıyor. Rumelikavağı, İskele Arkası üç, yanık ev. "Mektupları sakladım."
//
// MEKÂNLAR: avukat_burosu (Aksoy Ekspertiz'in bürosu; gece 'yangin', sabah 'safak'), hastane, apartman (Tuna Yapı örnek daire),
//   sokak (Çınaraltı, nöbetçi eczane).
// YENİ KARAKTER: yok (Nesrin Hanım, itfaiye çavuşu: yalnızca anlatıcıda).
// Gizli gerçek: Leyla bürosunu kendisi yaktı (arşivi yok etmek için); daktiloyu önceden kaldırdı. Ayakkabıları kuru, temiz, boyalı.
//   Avucunun ortasındaki yanık, sıcak bir şeyi bilerek tutan elin yanığı. Tehdit mesajı ön ödemeli bir hattan. Camlar dışarıda.
//
// Önceki bölümlerden okunan bayraklar: cemil_izledi, cami_inceledi, leyla_bilgi, leyla_yalan, leyla_ortak, zarf_kokla, zarf_harf,
//   noter_yakaladi, noter_takip, ilgaz_cift, ilgaz_bar, ilgaz_selin_acik, ilgaz_selin_kac, kerem_konus, behram_kayit,
//   zeynep_guven, zeynep_test, cemil_yardim, melahat_sigorta, kagit_yanyana, ilgaz_tas.
// Bu bölümün bayrakları:
//   ayakkabi_bakti / dosya_kurtardi / leyla_teselli   yangın gecesi ne yapıldı
//   cam_rapor / sekreter_sor                          sabah büroda kime soruldu
//   leyla_supheli / leyla_bekle                       Zeynep'e Leyla hakkında ne denildi
//   behram_hedef / leyla_soru                         hastanede Leyla'ya karşı
//   ilgaz_yanik / ilgaz_koru                          hastane koridorunda Ilgaz
//   behram_baski / behram_anlasma / behram_tehdit     örnek dairede
//   ilgaz_nobet / nota_zeynep                         eczanedeki not
//   leyla_anlatti / ilgaz_sustu                       gece nöbetinde Ilgaz'a ne anlatıldı
// Deliller: ayakkabi (isteğe bağlı), daktilo_izi (otomatik), egri_s (Behram'ın mektubu, otomatik).

export const cast = { leyla: kadro.leyla, behram: kadro.behram, mudur: kadro.mudur, kerem: kadro.kerem, selin: kadro.selin };

export const bolum7 = { set: 'avukat_burosu', start: 'h1', nodes: {

  h1: { set: 'avukat_burosu', bolum: 'Bölüm 7 · Kül Olan Arşiv', mood: 'yangin', on: ['leyla', 'ilgaz'], lines: [
    [N, 'Merdivenden kara bir su akıyor; her basamakta biraz daha kararıyor ve sokağa varınca bir dereye dönüşüyor.'],
    [N, 'Saat on bir kırk. Karaköy’ün yokuşlarından birinde eski bir apartmanın üçüncü katı; pencerelerden hâlâ duman çıkıyor ama alev yok artık, turuncu ışığın yerini itfaiyenin beyaz projektörü almış. Sokak hortumlarla, kamyonlarla, meraklılarla dolu; biri telefonla canlı yayın yapıyor, babasının omzundaki bir çocuk ağzı açık dumanı izliyor.'],
    [N, 'Havada odun, plastik ve kâğıt kokusu var; altında da inatla tanıdık bir şey: keskin, ağır, benzinden de ağır. Yanmış mürekkep.'],
    [N, 'Apartmanın girişinde, mermer merdivenin ilk basamağında Leyla Aksoy oturuyor; omzunda bir itfaiye battaniyesi, sağ eli avucu yukarı dönük biçimde göğsüne bastırılmış. Topuzu yerinde, bir tel bile kaymamış; gözlüğü burnunun ucunda. Gözlerinin altında, bir parmak izi gibi tek bir is lekesi var.'],
    [N, 'Seni görünce ayağa kalkmaya çalışıyor ama kalkamıyor; battaniye omzundan kayıyor.'],
    ['leyla', 'Geldin. Geldin çaylak. Kimse gelmedi. Komiserine de haber verdim, o da geliyor dedi.'],
    ['leyla', 'Yirmi iki yıl. Yirmi iki yılın dosyaları. Her poliçe, her ekspertiz, her fotoğraf. Hepsi.'],
    [N, 'Ilgaz yanından geçip Leyla’nın önüne diz çöküyor ve lokantadan getirdiği ilk yardım çantasını açıyor.'],
    ['ilgaz', 'Elinizi açın. Yavaş. Bakayım.'],
    [N, 'Leyla bir an Ilgaz’a bakıyor; kafede gördüğü kişiyi tanıyor, ama tanıdığını belli etmiyor. Sonra elini açıyor: avucunun ortasında kırmızı, parlak, para büyüklüğünde, kenarları kabarmış bir yanık.'],
    ['leyla', 'Camı kırıp içeri bir şişe attılar. Ben arka odadaydım, dosya okuyordum. Ses duydum, koştum. Kapının kolu sıcaktı. Tuttum.'],
    ['leyla', 'Dumanın içinden çıktım. Merdivenden indim. Nasıl indim, bilmiyorum.'],
    [N, 'İtfaiye çavuşu kaskını çıkarmış, alnı terden parlarken merdivenin başında beliriyor ve seni görünce kaşlarını kaldırıyor. İlk gece Nuri Amca’nın kapısının eşiğine eğilip burnunu çeken çavuş bu; “Kendiliğinden yanmamış” demişti, “Acemi işi.” Çavuş da seni tanıyor; başını sallıyor, bir şey söylemiyor ve yukarıyı gösteriyor.'],
    [N, 'Merdivenin basamaklarında is ve su var; duvarlarda, korkulukta, kapı pervazlarında kara bir tabaka. Senin botların iki basamakta kararıyor.'],
    [N, 'Cemil Amir’in sesi kulağının arkasında, ilk gecenin çay ocağında, penceresi simsiyah denize bakan o köşede: Saffet’in ayakkabısına baktın mı?'],
    [N, 'İlk gece o soruya cevap verememiştin; Cemil Amir senin yerine söylemişti: pijamanın altında boyalı, pırıl pırıl bir ayakkabı.', 'cemil_izledi'],
    [N, 'İlk gece camın dışarı düştüğünü kendin bulmuştun, ayakkabıyı ise Cemil Amir. “Sen de ayakkabıya bakmayı öğren” demişti.', 'cami_inceledi'],
    [N, 'Dün sabah Leyla’ya telefonda noterin adını söylemiştin; öğlen noterin çekmecesi boşaltılmıştı. Bu gece de Leyla’nın kendi arşivi yanıyor. Kafanda iki olay yan yana duruyor ve birbirine bakmıyor.', 'leyla_bilgi'],
    [N, 'Dün sabah Leyla’ya Sarıyer’de bir şey olmadığını söylemiştin ve “İnandım” demişti. Bu gece sesinde o sabahki inanç yok; yalnızca duman.', 'leyla_yalan'],
    [N, 'Leyla, eli Ilgaz’ın avucunda, sana bakıyor. Gözlerinde yaş var; ya dumandan ya başka bir şeyden.']],
    ipucu: 'Bir yangın gecesinde üç şey birden ister: yanan kâğıtlar, ağlayan bir kadın, bir amirin eski dersi. Hangisine eğilirsen sabah onu konuşacaksın.',
    choices: [
      { t: 'Gözünü Leyla’nın yüzünden indir: ayakkabılarına bak', to: 'h1b', set: 'ayakkabi_bakti', delil: 'ayakkabi', guven: { cemil: +1 } },
      { t: 'Çavuşun yanından geç, dumanlı merdivenden üçüncü kata çık: belki bir dosya kurtulur', to: 'h1b', set: 'dosya_kurtardi', guven: { zeynep: -1 } },
      { t: 'Leyla’nın yanına otur, battaniyeyi omzuna geri koy: “Anlatın. Baştan.”', to: 'h1b', set: 'leyla_teselli', guven: { zeynep: +1 } }] },

  h1b: { set: 'avukat_burosu', mood: 'yangin', on: ['leyla', 'ilgaz'], lines: [
    [N, 'Bakışın Leyla’nın dizlerinden aşağı kayıyor: lacivert, paçaları ütülü bir pantolon ve altında siyah, kısa topuklu, deri bir ayakkabı. Ayakkabı itfaiyenin projektöründe, boyası yeni sürülmüş gibi parlıyor; bağcıkları bağlı, iki fiyonk eşit.', 'ayakkabi_bakti'],
    [N, 'Tabanının kenarında tek bir is lekesi, tek bir su damlası yok. Senin botların iki basamakta karardı; Leyla ise bu merdivenden dumanın içinden indiğini söylüyor.', 'ayakkabi_bakti'],
    [N, 'Bir şey söylemiyorsun. Telefonunu çıkarıp yangının fotoğrafını çeker gibi yapıyorsun; kadrajın altında merdiven, basamak ve bir çift temiz ayakkabı. Cemil Amir’in sesi yine geliyor: gece üçte uykudan fırlayan adam ayakkabısını boyamaz. Bu sefer saat gece yarısı ve bu sefer bir adam değil.', 'ayakkabi_bakti'],
    [N, 'Çavuşun “dur” demesine kalmadan merdivenlere atılıyorsun. Duman ikinci katta bir el gibi boğazını, gözlerini, ciğerini yakalıyor. Üçüncü katta kapı yerinden çıkmış, içerisi kapkara; projektörün ışığı dumanın içinde bir sis gibi dağılıyor. Raflar çökmüş, klasörler yere akmış, her yer ıslak kül.', 'dosya_kurtardi'],
    [N, 'Bir rafın dibinde, suyun ve külün altında köşesi yanmış bir dosya var. Elini uzatıp çekiyorsun; kapağında yarısı kararmış bir etiket: Teminat. Saffet Ilgın. Zümrüt Takım. Dosyanın içi boş, yalnızca yapışmış tek bir fotoğraf kalmış: stüdyo ışığında gerdanlık, kenarında santim santim bir cetvel. Fotoğrafın arka köşesinde mor bir damganın yarısı var; gerisi yanmış.', 'dosya_kurtardi'],
    [N, 'Öksürerek iniyorsun. Çavuş seni kolundan yakalayıp merdivenin başına oturtuyor ve kafana bir şişe su boşaltıyor. “İkinci kere” diyor. “İkinci kere bir yangına daldın.” Belli ki bu mahallede itfaiyenin de bir çaylak defteri var.', 'dosya_kurtardi'],
    [N, 'Leyla elindeki dosyayı görüyor; yüzünde bir şey kıpırdıyor, sonra gülümsemeye dönüşüyor. “Kurtardın mı? Bir tane bile olsa...” diyerek elini dosyaya uzatıyor. Dosyayı vermiyorsun. “Delil” diyorsun. Leyla elini geri çekiyor. “Tabii” diyor. “Tabii.”', 'dosya_kurtardi'],
    [N, 'Battaniyeyi Leyla’nın omzuna koyup yanına oturuyorsun; merdivenin mermeri ıslak ve soğuk.', 'leyla_teselli'],
    ['leyla', 'Saat dokuzda çıktım. Evde uyuyamadım. Bir dosya aklıma takıldı, Melahat Hanım’ın dosyası. Geri geldim. Onbirde.', 'leyla_teselli'],
    ['leyla', 'Arka odadaydım. Önce cam sesi. Sonra bir patlama. Koştum. Kol sıcaktı, tuttum. Sonra merdiven. Sonra burası.', 'leyla_teselli'],
    ['leyla', 'Bugün öğlen bir mesaj gelmişti. “Fazla konuşuyorsun eksper hanım.” Ciddiye almadım. Behram Tuna’nın üslubu bu. Yıllardır tanırım.', 'leyla_teselli'],
    [N, 'Leyla başını omzuna yaslıyor ve lavanta kokusu dumanın içinden sızıp burnuna geliyor. Bu kadar dumanın içinden bir kolonya kokusunun sağ çıkması tuhaf; bunu düşünüyorsun ve düşüncenden utanıyorsun.', 'leyla_teselli'],
    [N, 'Ilgaz yanığa jel sürüp sargıyı bağlıyor; sıkı değil. Leyla’nın parmak uçları sargının dışında kalıyor: temiz, pembe, tek bir kızarıklık yok. Ilgaz sargıyı bitirince Leyla’nın eline bir süre daha bakıyor; bir şey söylemiyor, gözlüğünü çıkarıp siliyor.'],
    [N, 'Sokağın başında bir ekip arabası duruyor ve Zeynep iniyor; montunu giymemiş, gömleğinin kolları sıvalı, saçı bozuk. Merdivene geldiğinde önce sana, sonra Leyla’ya bakıyor.'],
    ['zeynep', 'Leyla Hanım. Geçmiş olsun. Hastaneye gidiyorsunuz. Bir polis eşlik edecek.'],
    ['leyla', 'Hastane mi? Bir yanık için mi? Ben buradan bir yere gitmem komiserim. Dosyalarım...'],
    ['zeynep', 'Dosyalarınız yandı Leyla Hanım. Siz yanmayın. Hastaneye.'],
    [N, 'Leyla ilk kez itiraz etmiyor. Ambulansa yürürken bir kez dönüp apartmanın üçüncü katına bakıyor; duman inceliyor ve yüzünde, projektörün ışığında okunamayan bir şey var. Ambulansın kapısı kapanınca Zeynep yanına gelip sesini alçaltıyor.'],
    ['zeynep', 'Bugün kartvizit hakkında tek kelime etmedi. Ben de sormadım. Bu gece yangın çıktı. Sabah burada olacağım. Sen de ol.'],
    [N, 'Zeynep dün sabah dilekçesini yırtmana izin vermişti. Bu gece sana bakışında o yırtılan kâğıdın sesi hâlâ var: bir güven, ağır bir güven.', 'zeynep_guven'],
    [N, 'Zeynep dün sabah ağabeyiyle görüşme sözü vermişti. Bu gece telefonunu iki kez çıkarıp ekrana bakıyor, iki kez de geri koyuyor.', 'zeynep_test']], next: 'h2' },

  h2: { set: 'avukat_burosu', bolum: 'Aksoy Ekspertiz · 08.30', mood: 'safak', on: ['zeynep'], lines: [
    [N, 'Sabah. Aynı merdiven, aynı is; ama gün ışığında her şey daha çirkin, daha dürüst. Duvarlardaki kara tabaka gece görünmeyen yerlere de sızmış.'],
    [N, 'Üçüncü katta kapının yerinde bir boşluk var; bir zamanlar yeşil şapkalı bir lambanın, ceviz bir masanın ve tavana kadar dosyanın durduğu oda. Ceviz masa kömür olmuş; lamba erimiş, yeşil camı masanın üstüne bir göl gibi akıp donmuş. Raflar çökmüş, yerde ayak bileği boyu ıslak kül.'],
    [N, 'Kapının yanındaki duvarda o çerçeve hâlâ asılı: “Eksper, kundaklanan depodaki sahte faturayı ortaya çıkardı.” Camı patlamış, kâğıt kararmış; fotoğraftaki genç kadının yüzü artık görünmüyor. Kaderin de bir mizah anlayışı var, ama pek ince değil.'],
    [N, 'Bir köşede, suyun içinde kulpu kopmuş, yarısı erimiş bir kahve fincanı ve yanında kırılmamış tabağı duruyor. Biri bu fincanı her sabah aynı yere, aynı açıyla koyarmış.'],
    [N, 'Külün üstünde bir çift ayakkabı izi var: büyük, ağır, itfaiye botu. Başka iz yok. Gece buradan dumanın içinden geçip merdivene koşan birinin izi de yok; belki su silmiştir. Belki.'],
    [N, 'İtfaiye çavuşu pencerenin önünde, elinde bir defterle; Zeynep yanında. Pencerenin yerinde yalnızca çerçeve kalmış, cam yok.'],
    [N, 'Pencerenin önüne eğiliyorsun. İçeride, pencerenin dibinde tek bir cam parçası yok; kül var, su var, çökmüş bir rafın tahtaları var, cam yok. Sokağa bakıyorsun; aşağıda, kaldırımın gece süpürülmemiş bir köşesinde güneşte parlayan kırıklar var.'],
    [N, 'İlk gecenin kuyumcu vitrini, kaldırımdaki cam ve akademideki hocanın sesi: dışarıdan vurulan cam içeri düşer, içeriden vurulan cam dışarı.'],
    ['zeynep', 'Leyla Hanım biri camı kırıp içeri bir şişe attı dedi. Doğru mu çavuşum?'],
    [N, 'Çavuş defterini kapatıp başını kaşıyor, sonra sana bakıyor; ilk gece kapının eşiğinde konuştuğu gibi, yavaş, kelime kelime.'],
    [N, '“Yangın arka odadan, arşiv rafından başlamış” diyor. “Hızlandırıcı kullanılmış, raf boyunca dökülmüş. Cam en son patlamış, ısıdan. Dışarı doğru. Biri camdan şişe atsaydı cam içeri düşerdi. Bu sefer acemi işi değil komiserim. Bu sefer usta işi. Ama usta da camı unutmuş.”'],
    [N, 'Arşiv rafının olduğu duvara yürüyorsun. Raflar yerinde, kararmış, bazıları çökmüş; ama ortadaki rafın üst gözü sağlam. O gözün tabanında, isin ortasında, kenarları keskin, temiz bir dikdörtgen var; bir ayakkabı kutusundan biraz büyük. Etrafı simsiyah, içi rafın tahtasının kendi rengi.'],
    [N, 'Yangından önce orada ağır, dikdörtgen bir şey duruyormuş ve yangından önce kaldırılmış; isin değmediği tek yer orası. İlk gece Saffet’in arka odasındaki masayı hatırlıyorsun: Karan Gayrimenkul’ün zarfı gitmişti ve yerinde masanın tozunda dikdörtgen bir iz kalmıştı. Biri o zarfı o gün almıştı.'],
    [N, 'Kapıda elli yaşlarında, gri hırkalı, elinde bir poşet tutan, gözleri kıpkırmızı bir kadın beliriyor: büronun yirmi yıllık sekreteri Nesrin Hanım. Odaya giremiyor; eşikte durup ağlıyor. Sonra gözü rafa, o temiz dikdörtgene takılıyor.'],
    [N, '“Hanımefendinin babasının daktilosu orada dururdu” diyor. “Eski, ağır, yeşil bir Olympia. Kimse dokunmazdı. Hanımefendi kendisi silerdi her sabah. Yanmış olmalı, değil mi?”'],
    [N, 'Çavuş başını iki yana sallıyor. “Daktilo yanmaz hanımefendi. Demirdir. Eriyip bükülür ama kalır. Burada yok.”'],
    [N, 'Odaya bir sessizlik çöküyor. Nesrin Hanım bir şey anlamamış gibi rafa bakıyor; Zeynep defterini çıkarıp yeşil kalemle bir şey yazıyor ve iki kez çiziyor.']],
    ipucu: 'Bir çavuş camı resmî rapora yazabilir. Bir sekreter ise bir kadının saatlerini bilir. Hangisini sorarsan, mahkemede onun sesi duyulur.',
    choices: [
      { t: 'Çavuşa dön: “Camın yönünü raporunuza yazar mısınız? Kelimesi kelimesine.”', to: 'h2b', set: 'cam_rapor', guven: { zeynep: +1 } },
      { t: 'Nesrin Hanım’ın yanına git: “Dün akşam Leyla Hanım kaçta çıktı, kaçta döndü?”', to: 'h2b', set: 'sekreter_sor', guven: { cemil: +1 } }] },

  h2b: { set: 'avukat_burosu', mood: 'safak', on: ['zeynep'], delil: 'daktilo_izi', lines: [
    [N, 'Çavuş defterini yeniden açıyor, kalemi kulağının arkasından alıp yavaş, kelime kelime, sesli yazıyor: “Pencere camı ısıl etkiyle dışa doğru kırılmıştır. Oda içinde dışarıdan atılmış bir cisme ait kırık, kalıntı ya da cam parçası bulunmamıştır.” Sonra imzalıyor. “Otuz yıldır yangın söndürürüm” diyor. “Bu ikinci defa bir çaylak bana camı soruyor. Birincisi de sendin.”', 'cam_rapor'],
    [N, 'Nesrin Hanım’ın yanına çömeliyorsun. Poşetini dizine koymuş; içinde bir termos ve iki poğaça var, alışkanlıktan hanımefendiye kahvaltı getirmiş. “Akşam dokuzda çıktık” diyor. “Birlikte. Kapıyı ben kilitledim. Hanımefendi taksiye bindi. Ben otobüse.”', 'sekreter_sor'],
    [N, '“Yirmi yılda bir kere bile akşam geri dönmedi. Hiç. Unuttuğu bir şey olursa sabah gelir, söylenirdi. Dün geri dönmüş. Ne unuttuysa...” Nesrin Hanım cümleyi bitirmiyor. Gözü yeniden rafa, o boş dikdörtgene gidiyor; bu sefer bir şey anlıyor gibi, ya da anlamak istemiyor.', 'sekreter_sor'],
    [N, '“Bir de dün öğlen bir adam geldi” diyor. “Bereli. Bir paket bıraktı. Hanımefendi paketi açmadan arka odaya götürdü.”', 'sekreter_sor'],
    [N, 'Telefonunla rafın fotoğrafını çekiyorsun: temiz dikdörtgen, etrafındaki is, kenarların keskinliği. Sonra bir cetvel koyup bir daha çekiyorsun; otuz iki santim, yirmi sekiz santim.'],
    [N, 'Zeynep pencerenin boşluğunda durup aşağıdaki kırıklara bakıyor, sonra sana dönüyor; sesi sakin, yavaş, her kelimenin ağırlığını tartan bir ses.'],
    ['zeynep', 'İki gün önce bana “bu kadını sevmiştim” dedim. Sevdiğin şeyi yavaş sorgularsın dedim.'],
    ['zeynep', 'Şimdi sana soruyorum. Sen yavaş mı gidiyorsun, hızlı mı? Bu kadından şüpheleniyor musun?'],
    [N, 'Bir cevap vermeden önce bildiklerini kafanda diziyorsun: tapuda bir kartvizit, bir dolap, bir koku, bir yanık, boş bir raf, bir cam. Öbür yanda ise Behram’ın masasındaki zarf, müdürün pervazındaki mor sprey, Kerem’in arabası; herkesin bir şey sakladığı bir şehir.'],
    [N, 'Kafedeki tabağın kulpu saat üçü gösteriyordu. Bunu neden hatırladığını bilmiyorsun.']],
    ipucu: 'Bir şüpheyi söylemek onu gerçek yapmaz, ama Zeynep artık onunla yürür. Susmak seni korur; ama Zeynep yolu yalnız yürür.',
    choices: [
      { t: '“Evet komiserim. Şüpheleniyorum. Henüz kanıtım yok.”', to: 'h3', set: 'leyla_supheli', guven: { zeynep: +1 } },
      { t: '“Henüz değil. Önce Behram’ı görmek istiyorum.”', to: 'h3', set: 'leyla_bekle', guven: { cemil: +1 } }] },

  h3: { set: 'hastane', bolum: 'Hastane · 11.00', on: ['leyla', 'zeynep?leyla_supheli'], lines: [
    [N, 'Zeynep defterini kapatıyor. “Ben de” diyor; yalnızca bu. Sonra hastaneye birlikte gidiyorsunuz; yol boyunca ikiniz de konuşmuyorsunuz ve bu sessizlik bir anlaşma gibi.', 'leyla_supheli'],
    [N, 'Zeynep başını sallıyor. “Peki” diyor. “Behram’ı gör. Ama hastaneye önce sen git. Ben arkadan gelirim; ikimizi birden görürse konuşmaz.”', 'leyla_bekle'],
    [N, 'Hastanenin girişinde bir simitçi, bir çiçekçi ve bir otopark görevlisi aynı radyoyu dinliyor; haberlerde yine yangın.'],
    [N, 'Hastanenin üçüncü katında uzun, beyaz, cilalı bir koridor var. Floresanlar karakolunkiler gibi titremiyor; burada her şey yerli yerinde, kokusuz ve sessiz. Hemşire bankosunun önünde elinde bir demet çiçekle bir kadın bekliyor, yaşlı bir adam serum askısını yürüteç gibi kullanarak koridorda tur atıyor, bir çocuk ağlıyor, sonra susuyor.'],
    [N, 'Leyla’nın odası koridorun sonunda; tek kişilik, penceresinden deniz görünüyor. Komodinin üstündeki vazoda beyaz lilyumlar var. Lilyum: Melahat Teyze’nin cenaze çiçeği, Sermet’in arabasındaki dal. Kartında yazıyor: Tuna Yapı. Acil şifalar.'],
    [N, 'Leyla yatakta oturuyor; sağ eli sargılı, sol elinde telefon. Hastane önlüğünün üstüne kendi hırkasını giymiş, topuzu yine yerinde, birinin yeniden topladığı belli. Odada, hastanenin dezenfektan kokusunun üstünde inatla lavanta kokuyor.'],
    [N, 'Noterin çekmecesindeki zarfın kokusu; aynısı. Gözlerini kapatsan aynı odada olduğunu sanırsın.', 'zarf_kokla'],
    [N, 'Bu sabah aklına bir şey takılıyor: dün Leyla’ya noterin adını söylemiştin, yarım saat sonra noterin çekmecesi boşaltılmıştı ve dün gece Leyla’nın arşivi yandı.', 'leyla_bilgi'],
    [N, 'Melahat Teyze’nin dolabındaki rapor: kaşede Eksper L. Aksoy, “yapı oturulamaz durumda.” Leyla’nın listesinde Melahat Teyze’nin evi var; eksperin adı yok.', 'melahat_sigorta'],
    ['leyla', 'Çaylak. Gel. Bak, Behram çiçek göndermiş. Lilyum. Bu adamın mizahı yoktur, ama zalimliği vardır. Bu bir mesaj.'],
    ['leyla', 'Şuna bak.'],
    [N, 'Telefonu uzatıyor; dün öğlen bilinmeyen bir numaradan gelmiş bir mesaj: Fazla konuşuyorsun eksper hanım. Kapını kapat.'],
    ['leyla', 'Behram’ın adamlarından biri. Ya da kendisi. Sermet’in işi bitti, sıra bende. Çünkü ben biliyorum. Benim dosyalarımda Behram’ın aldığı her evin ekspertizi vardı.'],
    ['leyla', 'Artık yok. Yaktılar. Ama ben hatırlıyorum.'],
    [N, 'Leyla komodinin çekmecesinden bir kâğıt çıkarıyor: sol eliyle yazılmış gibi eğri bir el yazısıyla tarihler, semtler, rakamlar.'],
    ['leyla', 'Hafızamdan yazdım. Behram’ın son iki yılda aldığı evler, ödediği paralar. Müdür Hikmet’in payları. Bu listeyle bir arama kararı alırsınız. Bugün. Behram bugün kaçabilir.'],
    [N, 'Listeye bakıyorsun: yedi semt, Vedat’ın defterindeki yedi semtin aynısı. Ama tarihler kayık; defterdekinden bir ay, iki ay sonra. Bir hafızanın kayması gibi; ya da bir aceleciliğin. Behram’ın adı listenin her satırında, müdürün adı üç satırda. Hiçbir satırda bir eksperin adı yok.'],
    ['leyla', 'Çaylak, sana ilk gün demiştim. Sermet borç verir, ev alır, hiç kaybetmez. Behram da öyle. Ama bu sefer kaybedecek. Senin sayende.'],
    [N, 'Leyla sargılı elini kaldırıp koluna koyuyor; elinin ağırlığı hafif, gözleri yaşlı, sıcak, sabırlı.'],
    [N, 'Nesrin Hanım’ın sesi kulağında: yirmi yılda bir kere bile akşam geri dönmedi. Çavuşun sesi: daktilo yanmaz.', 'sekreter_sor'],
    [N, 'Çavuşun defterine yazdığı cümle aklında: oda içinde dışarıdan atılmış bir cisme ait kırık bulunmamıştır.', 'cam_rapor']],
    ipucu: 'Bir liste sana bugün bir arama kararı verir. Bir soru ise bir kadının yüzünü bir saniyeliğine çıplak bırakır. İkisini birden isteyemezsin.',
    choices: [
      { t: 'Listeyi katla, cebine koy: “Behram’ı bugün göreceğim Leyla Hanım.”', to: 'h3b', set: 'behram_hedef', guven: { cemil: +1 } },
      { t: 'Listeyi bırak: “Babanızın daktilosu nerede Leyla Hanım?”', to: 'h3b', set: 'leyla_soru', guven: { zeynep: +1 } }] },

  h3b: { set: 'hastane', on: ['leyla'], lines: [
    [N, 'Leyla gülümsüyor; rahatlamış, minnettar, geniş bir gülümseme. Sargılı elini yatağın üstüne indiriyor.', 'behram_hedef'],
    ['leyla', 'Biliyordum. Usulcü değilsin aslında, hızlısın. Hızlı olan kazanır. Komiserin bunu öğrenemedi.', 'behram_hedef'],
    ['leyla', 'Bir şey bulursan beni ara. Hastanede sıkılırım. Bir de... Dikkat et. Behram köşeye sıkışınca ne yapacağını kimse bilmez.', 'behram_hedef'],
    [N, 'Leyla’nın yüzünden bir şey geçiyor; bir saniye, belki daha az, bir kapının açılıp kapanması kadar. Sonra gülümsüyor; sağ elini kaldırmaya çalışıyor, sargı izin vermiyor, sol eliyle gözlüğünü düzeltiyor.', 'leyla_soru'],
    ['leyla', 'Babamın daktilosu mu? Nesrin söyledi değil mi? Nesrin her şeyi söyler. Daktiloyu geçen ay tamire verdim. Ş tuşu takılıyordu, yıllardır.', 'leyla_soru'],
    ['leyla', 'Beyoğlu’nda yaşlı bir usta var. Adını hatırlamam. Kartı büroda kaldı, o da yandı. Ne tuhaf, değil mi? Her şey yanıyor.', 'leyla_soru'],
    [N, 'Ş tuşu takılıyordu. Leyla bunu söylüyor ve kendi söylediğini duymuyor; ya da duyuyor, ama senin duymadığını sanıyor. Ya da duyduğunu biliyor ve hiçbir şeyin değişmeyeceğini de biliyor, çünkü bir tuşun takılması bir suç değil. Bir avukat buna güler.', 'leyla_soru'],
    [N, 'Kapı çalınıyor; bir hemşire içeri girip serum şişesine bakıyor. Leyla hemşireye adını söyleyerek teşekkür ediyor ve hemşire gülümsüyor; Leyla burada iki saatte herkesin adını öğrenmiş.'],
    [N, 'Odadan çıkarken kapının eşiğinde duruyorsun. Leyla telefonuna eğilmiş, sol eliyle bir şey yazıyor; başını kaldırmıyor.'],
    [N, 'Koridorda, hemşire bankosunun önünde Ilgaz bekliyor; elinde bir poşet ilaç, kolunda önlüğü. Gece hiç uyumamış; gözlüğünün arkasında gözleri kıpkırmızı.'],
    ['ilgaz', 'Yanık kremi getirdim. Hastanenin kremi kötüdür. Bir de sana poğaça. Ver bakalım ceketini, isten kapkara olmuş.']], next: 'h4' },

  h4: { set: 'hastane', on: ['ilgaz'], lines: [
    [N, 'Hastane kantininin önündeki plastik masalardan birine oturuyorsunuz. Ilgaz poğaçayı ikiye bölüyor; çay makineden, plastik bardakta, açık renk ve kokusuz. Hastane çayı, çayın hastalanmış hâli.'],
    [N, 'Lokantadaki kazandibinin üstünde çarpışan kaşıklar aklına geliyor: çın. Ilgaz da hatırlıyor gibi; poğaçanın büyük yarısını sana veriyor.', 'ilgaz_cift'],
    [N, 'Lokantada sevgili rolündeyken bile başka bir masaya bakmıştın. Ilgaz bu sabah bunu söylemiyor; ama poğaçanın küçük yarısını sana veriyor.', 'ilgaz_bar'],
    [N, 'Lokantada “Selin kim?” diye sormuştu ve sen sormadan cevap vermiştin. Ilgaz bu sabah sana o cevabı hâlâ cebinde taşıyormuş gibi bakıyor.', 'ilgaz_selin_acik'],
    [N, 'Lokantada “hepsi iş” demiştin. Ilgaz bu sabah her cümlesine “iş icabı” diye başlıyor; şaka gibi. Değil.', 'ilgaz_selin_kac'],
    ['ilgaz', 'İş icabı bir şey söyleyeceğim. Ya da eczacı icabı. Sen karar ver.'],
    ['ilgaz', 'O kadının eli. Avucunun ortası yanmış. Parmak uçları tertemiz. Gördün mü?'],
    ['ilgaz', 'Kaçan biri sıcak bir kapı koluna parmaklarıyla dokunur. Sıcağı hisseder, çeker. Yanık parmak uçlarında olur. Ben yüzlerce yanık sardım.'],
    ['ilgaz', 'Avucun ortası yanıyorsa, o el sıcak bir şeyi bilerek, sıkıca tutmuş demektir. Bir şişe. Bir çakmak. Bir kol değil.'],
    [N, 'Ilgaz bunu söyledikten sonra çayına bakıyor ve plastik bardağın kenarını parmağıyla eziyor; bardak çıtlıyor.'],
    ['ilgaz', 'Bunu bir mahkemede söylesem bana gülerler. Bir eczacı. Bir kafedeki kıskanç sevgili rolü. Ama sana söylüyorum.'],
    [N, 'Kantinin camından otoparkı ve Leyla’nın odasının o tarafa bakan, perdesi aralık penceresini görüyorsun. Tezgâhta çay bardaklarını yıkayan bir kadın var; radyoda sabah haberleri okunuyor: Karaköy’de bir sigorta eksperinin bürosu kundaklandı, polis olayı inceliyor. Kadın radyoyu kapatıyor. “Her gün yangın” diyor.'],
    [N, 'Ilgaz’ın elleri titriyor; uykusuzluktan, ya da başka bir şeyden. Gece bir yangına koştu, bir yanık sardı, sabah bir krem getirdi. Bir eczacının nöbeti hiç bitmiyor.']],
    ipucu: 'Ilgaz sana bir delil değil bir gözlem verdi. Onu kullanırsan Ilgaz bu dosyanın içine girer. Onu korursan dosyanın dışında kalır, ama yalnız.',
    choices: [
      { t: '“Bunu bir kâğıda yaz Ilgaz. İmzala. Bilirkişi gibi.”', to: 'h4b', set: 'ilgaz_yanik', guven: { zeynep: +1 } },
      { t: 'Elini titreyen elinin üstüne koy: “Eve git. Uyu. Bugün bu dosyadan uzak dur.”', to: 'h4b', set: 'ilgaz_koru', guven: { ilgaz: +1 } }] },

  h4b: { set: 'hastane', on: ['ilgaz'], lines: [
    [N, 'Ilgaz bir peçete çekip kalemini çıkarıyor ve bir eczane reçetesi gibi, maddeler hâlinde, düzgün, küçük harflerle yazıyor. Sonra altına imza atıyor; kaşesi yanında olmadığı için onu da yazıyor.', 'ilgaz_yanik'],
    ['ilgaz', 'Bu reçetesiz ilk raporum. Saklarsan bir gün çerçevelerim.', 'ilgaz_yanik'],
    [N, 'Peçeteyi katlayıp sana veriyor. Parmakları parmaklarına değiyor ve ikiniz de iki saniye çekmiyorsunuz.', 'ilgaz_yanik'],
    [N, 'Elin onun elinin üstünde. Titreme bir süre devam ediyor, sonra yavaşlıyor, sonra duruyor.', 'ilgaz_koru'],
    ['ilgaz', 'Benim işim insanlara “uyu” demek. Bana söyleyen ilk kişi sensin. Tuhaf geliyor.', 'ilgaz_koru'],
    ['ilgaz', 'Giderim. Ama akşam nöbetim var. Eczane bu gece nöbetçi. Gelirsen çay var. Gelmezsen de çay var.', 'ilgaz_koru'],
    [N, 'Ilgaz kalkarken ceketini sana uzatıyor: kuru, temiz. Isten kapkara olan ceketini lavaboda yıkayıp kurutma makinesinde kurutmuş, bir cebini de dikmiş. Cebi yokluyorsun; kâğıt kayık hâlâ içinde. Islanmış, kurumuş, biraz yamulmuş; ama batmamış.'],
    [N, 'Telefonun titriyor: Cemil Amir.'],
    ['cemil', 'Behram Tuna bugün öğleden sonra yeni kulenin örnek dairesinde olacakmış. Bir gazeteciye röportaj veriyormuş. Hangi gazeteci, bil bakalım.'],
    ['cemil', 'Selin Doğan. Kız bizden önce davranmış. Örnek daire sahilde, Çınaraltı’nın tam karşısında. Kulenin otuz ikinci katı. Ben aşağıda beklerim. Asansör var, merak etme.']], next: 'h5' },

  h5: { set: 'apartman', bolum: 'Tuna Yapı · Örnek Daire · 15.00', on: ['behram', 'selin'], lines: [
    [N, 'Otuz ikinci kat. Asansörün kapısı açılınca önce ışık çarpıyor yüzüne; tavandan tabana camlar ve camın ötesinde bütün Boğaz, bir kartpostal gibi. Örnek dairede beyaz deri koltuklar, cam sehpalar, kimsenin okumayacağı, renklerine göre dizilmiş kitaplar var; mutfakta kimsenin pişirmeyeceği bir tencere ocağın üstünde süs gibi duruyor. Burada yemek yapmak yasak gibi.'],
    [N, 'Hava taze boya ve yeni halı kokuyor; bir de pahalı bir oda kokusu, sedir ağacı belki. Lavanta değil.'],
    [N, 'Salonun ortasında büyük bir maket var: sahil boyunca kuleler, havuzlar, minik yeşil ağaçlar; Sermet’in vitrinindeki maketin büyüğü. Çınaraltı yokuşunun yerinde üç kule yükseliyor. Yokuşun başında, maketin tam ortasında bir parsel boş, ama bu maketin boşluğunda mavi bir ev yok; yerine minik, beyaz bir tabela dikilmiş: Rezerve.'],
    [N, 'Camın önünde Behram Tuna duruyor; yakası açık, kolları sıvalı, elinde bir fincan kahve. Karşısında, deri koltuğun ucunda Selin oturuyor; kayıt cihazı sehpada, kırmızı ışığı yanıyor. Selin seni görünce kaşını kaldırıyor ama bir şey söylemiyor. Behram dönüp gülümsüyor; lokantadaki gülümseme.'],
    ['behram', 'Ah. Kıyı Lokantası’ndaki genç çift. Eczacı nasıl? Levrek güzeldi, değil mi? Ben her salı orada yerim.'],
    [N, 'Seni görmüş, lokantada. Bunu şimdi, burada söylemesi bir şaka değil.'],
    ['behram', 'Selin Hanım bana Yedi Taş diye bir şey soruyor. Bir masal. Sen de mi masala inanıyorsun polis?'],
    ['selin', 'Behram Bey, soruma cevap vermediniz. Yedi evin yedisi de yanıp size satıldı. Bu bir masal mı?'],
    ['behram', 'Bu bir kentsel dönüşüm Selin Hanım. Eski evler yanar. Elektrik tesisatı, soba, mangal. Ben yanan evi alıp yerine yanmayan bir şey dikerim. Bunun neresi masal?'],
    [N, 'Behram camın önüne yürüyor. Karşı kıyıda Çınaraltı görünüyor: yokuş, incir ağacı ve bir nokta kadar küçük mavi bir ev. Behram parmağıyla gösteriyor.'],
    ['behram', 'Şu mavi ev. Yetmiş yıllık. Bir yangın daha görürse üstündeki adamla birlikte çöker. Ben o adama sahilde sıcak bir ev veriyorum. Kim kötü burada?'],
    [N, 'Behram kahvesinden bir yudum alıp fincanı tabağına koyuyor; kulp ona göre nerede kalıyorsa orada kalıyor, hiç bakmıyor bile.'],
    ['behram', 'Bir eksper hanımın bürosu yanmış, duydum. Bana bir mesaj atmışım. Ben kimseye mesaj atmam polis. Ben adam gönderirim. Şaka. Şaka yapıyorum.'],
    [N, 'Selin kayıt cihazını Behram’a doğru bir santim itiyor. Behram cihaza bakıp gülüyor, sonra sana dönüyor.'],
    [N, 'Lokantada peçetenin altına koyduğun telefon; Behram’ın müdüre zarf uzattığı an, “Hanımefendi’nin selamı var.” Hepsi telefonunda.', 'behram_kayit'],
    [N, 'Lokantada Kerem’in koridorda söyledikleri kulağında: Behram yalnızca alıcı. Mektuplar gelir. Mektuplar kokar.', 'kerem_konus'],
    [N, 'Behram kollarını kavuşturmuş, camın önünde bekliyor. Bu adam pazarlıktan anlıyor; kozu olmayanı dinlemiyor.']],
    ipucu: 'Bir kayıt bir adamı korkutur, bir teklif onu düşündürür, bir tehdit onu güldürür. Behram üçüne de alışık. Hangisine alışık olmadığını bul.',
    choices: [
      { t: 'Telefonu çıkar, lokantadaki kaydı aç: “Hanımefendi’nin selamı var.”', to: 'h5b', if: 'behram_kayit', set: 'behram_baski', guven: { cemil: +1 } },
      { t: '“Tanık olun Behram Bey. Alıcı olduğunuzu söyleyin; satıcıyı bize verin.”', to: 'h5b', set: 'behram_anlasma', guven: { zeynep: +1 } },
      { t: '“Müdüre verdiğiniz kahverengi zarfı biliyorum. Selin Hanım da biliyor.”', to: 'h5b', set: 'behram_tehdit', guven: { zeynep: -1 } }] },

  h5b: { set: 'apartman', on: ['behram', 'selin'], delil: 'egri_s', lines: [
    [N, 'Kayıt odada yankılanıyor: Behram’ın kendi sesi, kendi kahkahası; müdürün mendiliyle ağzını silişinin sesi bile duyuluyor sanki. Behram dinliyor; yüzü değişmiyor, ama fincanı tabağına bıraktığında tabak bir kez tıkırdıyor.', 'behram_baski'],
    ['behram', 'Kapat şunu. Selin Hanım, röportaj bitti. Lütfen.', 'behram_baski'],
    [N, 'Behram güldüğü yerde duruyor, sonra gerçekten gülüyor; ilk kez kahkahası boş değil, yorgun.', 'behram_anlasma'],
    ['behram', 'Tanık. Ben. Otuz yıldır bu şehirde bina dikiyorum, bir kere bile tanık olmadım. Herkes bana tanıklık eder.', 'behram_anlasma'],
    ['behram', 'Ama biliyor musun? Yoruldum. Selin Hanım, kapatın şunu. Bu kısmı yazmayın.', 'behram_anlasma'],
    [N, 'Behram kahkahayı basıyor; uzun, gür, maketteki kulelerin arasında yankılanan bir kahkaha.', 'behram_tehdit'],
    ['behram', 'Zarf! Müdür Hikmet’e bir zarf! Polis, o zarfta Hikmet’in torununun okul taksidi vardı. Ben vaftiz babasıyım. Yaz bunu Selin Hanım, yaz.', 'behram_tehdit'],
    ['behram', 'Ama seni sevdim. Cesur bir aptallık bu. Gel, bir şey göstereyim.', 'behram_tehdit'],
    [N, 'Selin kayıt cihazını kapatıyor, ama gözünü Behram’dan ayırmıyor.'],
    [N, 'Behram mutfağa yürüyor. Kimsenin pişirmeyeceği tencerenin yanında, tezgâhın üstünde ince, deri bir evrak çantası duruyor; açıp içinden kahverengi bir zarf çıkarıyor. Zarfı açmadan sana uzatıyor, sonra bir an tereddüt edip kendisi açıyor ve içindeki tek kâğıdı tezgâhın üstüne seriyor.'],
    ['behram', 'Hanımefendi. Hiç görmedim. Sesini hiç duymadım. Yıllardır bana mektup yazar. Hangi parsel, ne zaman, kaça. Ben de alırım. Ucuz alırım. Her alışta bir taş isterler. Para değil. Taş.'],
    ['behram', 'Sermet kaybolmadan bir gün önce bu geldi. Okuyunca bir haftadır uyumadım. Ben inşaatçıyım polis. Ben insan kaybetmem.'],
    [N, 'Daktiloyla yazılmış tek paragraflık bir kâğıt: “Çınaraltı parselinin işlemi askıya alınmıştır. Sermet Karan’ın kapısı kapanacaktır. Başka bir aracı bildirilecektir. Teşekkürler.” İmza yok; kâğıdın en altında mürekkeple çizilmiş küçük, yeşil bir nokta var, Vedat’ın defterindeki noktalar gibi.'],
    [N, 'Kâğıdı ışığa tutuyorsun: kapanacaktır, teşekkürler, başka. Ş harfleri satırdan bir saç teli yukarıda; tökezleyen aynı tuş. Şükran Hanım’ın masasındaki yedi kâğıt, noterin çekmecesindeki taslak, Vedat’ın defterinin arka kapağı; hepsi aynı ağızdan konuşuyor.'],
    [N, 'Kâğıdı burnuna yaklaştırıyorsun. Behram bunu görünce yüzünü buruşturuyor; bilen birinin yüzü.'],
    ['behram', 'Kokluyorsun. Ben de koklarım. Her mektup aynı kokar. Karım ilk mektubu görünce bana bir metres tuttuğumu sandı. Keşke.'],
    [N, 'Lavanta; hafif, ama orada.'],
    [N, 'Fotoğrafını yakından, uzaktan, ışığa karşı çekiyorsun. Behram kâğıdı katlayıp yeniden zarfına koyuyor ve zarfı sana uzatıyor.'],
    ['behram', 'Al. Benden çıktığını kimse bilmesin. Bilirse bir sabah benim de kapım kapanır. Otuz ikinci kattan kapı kapanınca nereye düşülür, bilirsin.'],
    [N, 'Şükran Hanım’ın lambasının altında yan yana dizdiğin yedi kâğıt aklında: aynı ş, aynı tökezleme. Artık sekiz kâğıt.', 'kagit_yanyana'],
    [N, 'Selin sana bakıyor ve gözleri parlıyor; bir yılın duvarı bir anda tek bir kâğıda sığmış gibi.'],
    ['selin', 'Hanımefendi. Duvarımda bir isim yok. Bir yüz yok. Bir kâğıt var. Yeter mi bu?'],
    [N, 'Yetmez; biliyorsun. Bir mektup kimin elinden çıktığını değil, nasıl bir makineden çıktığını söyler. Makineyi bulman lazım; ve o makinenin bir rafta, isin ortasında temiz bir iz bıraktığını düşünüyorsun.']], next: 'h5c' },

  h5c: { set: 'apartman', bolum: 'Kulenin Lobisi · 16.10', on: ['selin', 'cemil'], lines: [
    [N, 'Asansör otuz iki kat boyunca hiç durmadan iniyor ve aynalı duvarlarda yüzün otuz iki kez çoğalıyor; otuz iki tane yorgun polis. Selin yanında kayıt cihazını çantasına koyuyor, çıkarıyor, yeniden koyuyor.'],
    [N, 'Lobi mermer ve cam: arkasında kimsenin olmadığı bir resepsiyon masası ve duvarda dev bir ekran. Ekranda Çınaraltı yokuşunun yerine yükselecek kulelerin animasyonu sonsuz bir döngüde dönüyor: güneş batıyor, kuleler ışıklanıyor, havuzda bir çocuk yüzüyor; sonra güneş yeniden doğuyor ve her şey baştan başlıyor. Yokuşta incir ağacı yok.'],
    [N, 'Cemil Amir lobinin deri koltuklarından birine gömülmüş, bacağı uzatılmış, bastonu dizinde. Bir güvenlik görevlisi ona iki kez kalkmasını söylemiş; ikisinde de Cemil Amir kimliğini gösterip gözlerini yeniden kapatmış.'],
    ['cemil', 'Otuz iki kat. Ben o yükseklikte ancak uçakta olurum, onda da gözümü kapatırım. Ne dedi kömürcünün çırağının patronu?'],
    [N, 'Anlatıyorsun ve mektubu gösteriyorsun. Cemil Amir zarfı burnuna götürmüyor, uzaktan bakıyor; bıyığı bir kez kıpırdıyor.'],
    ['cemil', 'Her işin sonunda bir taş. Para değil. Para iz bırakır çaylak, banka bırakır, vergi bırakır. Taş bir avuçta kaybolur.'],
    ['cemil', 'Bir de şunu düşün. Birine taş veriyorsun. O taşı satamaz, çünkü bir taşın da bir hikâyesi vardır. Bir kuyumcu sorar. Taş bir sus payı. Hem ödül hem kelepçe.'],
    [N, 'Selin bir köşede telefonla konuşup kapatıyor ve yanınıza geliyor.'],
    ['selin', 'Üç gün dolmadı daha. Ama bugün ben de bir şey öğrendim. Yazmayacağım. Henüz.', 'selin_bekle'],
    ['selin', 'Duvarımın fotoğrafını çekmiştin. Şimdi o duvara bir kâğıt daha asacağım. Bir isimsiz mektup. Ortasına.', 'mudur_foto'],
    ['selin', 'Annem bu sabah aradı. Senin için bir şey söyledi. “O polis Ilgaz’la geliyor, Ilgaz yanlış insanla gezmez.” Ben de şimdi biraz inanıyorum.'],
    [N, 'Selin bir an duraksıyor, sonra sesini alçaltıyor.'],
    ['selin', 'Sigortacıları çizmiştim duvarımda. Hepsi temiz dedim. Bugün otuz ikinci katta bir an aklımdan bir şey geçti. Söylemeyeceğim. Ben de yavaş gidiyorum.'],
    [N, 'Noter Cengiz bu sabah savcılıkta ifade vermiş. Zeynep mesaj atmış: “Gerçek taşı bilirkişiye yolladık. Noter bir isim vermiyor. Bilmiyor. Hanımefendi diyor, ağlıyor.”', 'noter_yakaladi'],
    [N, 'Noter Cengiz dün akşam vapurdan inip ortadan kaybolmuş. Zeynep mesaj atmış: “Evinde yok, ofisinde yok. Ağabeyimi aradım. Açmadı.”', 'noter_takip'],
    [N, 'Lobinin cam kapıları açılıyor: dışarıda deniz, sahil yolu ve karşı kıyıda Çınaraltı. Mavi evin bulunduğu nokta güneşte görünmüyor bile; o kadar küçük.'],
    [N, 'Cemil Amir bastonuna dayanıp kalkıyor. Güvenlik görevlisi yardım etmek için koşuyor, ama Cemil Amir elini kaldırıp durduruyor; kendi ayağıyla kalkmak istiyor. Kalkıyor. Arkasında ekranda animasyon yeniden başlıyor: güneş doğuyor, kuleler yükseliyor, bir yokuş yok oluyor. Sonsuza kadar.']], next: 'h6' },

  h6: { set: 'sokak', bolum: 'Çınaraltı · Nöbetçi Eczane · 22.30', mood: 'gece', on: ['ilgaz', 'husnu'], lines: [
    [N, 'Çınaraltı, gece. Hüsnü’nün tezgâhında son simitler, gaz lambası titriyor; kuyumcunun tahtasındaki tebeşir kedi yağmurdan yarı silinmiş.'],
    [N, 'Nöbetçi eczanenin yeşil ışığı yanıyor ve kapının camında yumruk büyüklüğünde bir delik var; etrafında bir örümcek ağı gibi çatlaklar. Kırıklar içeride, kapının dibinde, paspasın üstünde parlıyor. İçeri düşmüş; biri dışarıdan vurmuş.'],
    [N, 'İçeride Ilgaz önlüğüyle tezgâhın arkasında ayakta, elleri tezgâhın kenarını tutuyor; seni görünce bırakıyor.'],
    ['ilgaz', 'Bir şey yok. Kimse yaralanmadı. Ben arka odadaydım. Ses duydum, çıktım. Kimse yoktu.'],
    [N, 'Bir zamanlar vapurda Ilgaz bir lupla cam taşın dibindeki çentiğe bakmıştı. Şimdi tezgâhın üstünde başka bir taş var ve Ilgaz ona yaklaşmıyor bile.', 'ilgaz_tas'],
    [N, 'Tezgâhın üstünde, kasanın yanında, kâğıt kayık filosunun ortasında bir şey duruyor: yeşil, temiz, pırıl pırıl bir taş. Altında katlanmış bir kâğıt; daktilo, büyük harfler.'],
    [N, 'KAMERAYI KAPAT. TAŞ GİBİ SUS.'],
    [N, 'Taş, sus; iki kelimenin ortasında iki ş harfi, satırdan bir saç teli yukarıda. Kâğıt kayıklardan biri ezilmiş; taş tam onun üstüne, bilerek bırakılmış.'],
    ['husnu', 'Ben gördüm evlat! Yarım saat önce! Bereli bir adam. Kapıya bir şey fırlattı, koştu. Ben arkasından koştum, yetişemedim. Ben artık koşamıyorum.'],
    ['husnu', 'Kendi sokağımda, kendi tezgâhımın önünde. Otuz yıl. Kimse bu sokakta kimsenin camını kırmazdı.'],
    [N, 'Hüsnü önlüğüyle alnını siliyor; elleri titriyor. İlk gece Nuri Amca’nın kapısı yanarken de aynı cümleyi kurmuştu; kimseye değil, kendine.'],
    [N, 'Ilgaz eğilip camın kırıklarını bir faraşa süpürmeye başlıyor. Elleri titremiyor; titremesin diye süpürüyor.'],
    ['ilgaz', 'Kameramı istiyorlar. Bu sokağa bakan tek kamera. İlk gece de bu kameraydı. Dün gece de.'],
    ['ilgaz', 'Kapatmayacağım. Babaannem yirmi yıl önce bu kamerayı taktırdığında ne dedi biliyor musun? Gece kapıyı çalan kim, görmek lazım.'],
    [N, 'Faraştaki cam kırıkları ışıkta parlıyor. Ilgaz onları çöpe dökmüyor; bir kutuya koyup üstüne tarih yazıyor. Bir eczacının alışkanlığı; ya da bir delilin. Sonra faraşı bırakıp sana bakıyor; gözlüğünün arkasında gözleri kuru, çenesi sıkılmış.'],
    ['ilgaz', 'Ama korkuyorum. Bunu da söyleyeyim, sonra söylemedim derim.'],
    [N, 'Eczanenin içi ilaç, alkol ve kâğıt kokuyor, raflar düzgün. Saat on bir buçuk; nöbet sabah sekize kadar.']],
    ipucu: 'Not bir korkutma. Taş bir imza. Ilgaz bu gece ya yalnız kalmayacak ya da notun bir delil poşetinde, kendisinin bir devriye arabasının gözü önünde olduğunu bilecek.',
    choices: [
      { t: 'Ceketini çıkar, tezgâhın arkasındaki tabureye otur: “Bu gece nöbet ikimizin.”', to: 'h7', set: 'ilgaz_nobet', guven: { ilgaz: +1 } },
      { t: 'Notu ve taşı poşetle, Zeynep’i ara, kapıya bir devriye diktir', to: 'h7', set: 'nota_zeynep', guven: { zeynep: +1 } }] },

  h7: { set: 'sokak', bolum: 'Nöbet · 02.10', mood: 'gece', on: ['ilgaz', 'nuri?ilgaz_nobet'], lines: [
    [N, 'Hüsnü kırık cama bir karton bantlayıp üstüne kalın harflerle yazıyor: Açığız. Gece de. Ilgaz tabureyi tezgâhın arkasına, kendi taburesinin yanına çekiyor; bir termos çay ve iki bardak, biri ince belli, Hüsnü’nün.', 'ilgaz_nobet'],
    [N, 'Saat birde bir taksi şoförü baş ağrısı için, bir buçukta genç bir anne ateşli bebeği için geliyor; Ilgaz ikisine de reçetesiz çay, birine de reçeteli şurup veriyor. Saat ikiye doğru kapının zili çınlıyor: pijamasının üstüne paltosunu geçirmiş, elinde bastonuyla Nuri Amca.', 'ilgaz_nobet'],
    ['nuri', 'Uyuyamadım. Tansiyon değil. Kafa. Bir de Hüsnü’nün kapısından ışığınızı gördüm.', 'ilgaz_nobet'],
    [N, 'Nuri Amca ikinize bakıyor: bir tezgâh, iki tabure, iki bardak. Gözleri gülüyor.', 'ilgaz_nobet'],
    ['nuri', 'Ben gideyim. Ben bir şey görmedim. Saniye de görmedi. Görse bir aşure yapardı.', 'ilgaz_nobet'],
    [N, 'Zeynep yirmi dakikada geliyor; notu, taşı ve kırık camın fotoğraflarını alıyor. Eczanenin önüne bir ekip arabası park ediyor; içinde termoslarıyla iki genç polis.', 'nota_zeynep'],
    ['zeynep', 'Sabaha kadar buradalar. Sen de eve git. Ilgaz da güvende. Bu gece kimse kimsenin camını kırmayacak.', 'nota_zeynep'],
    [N, 'Ilgaz devriye arabasına, sonra sana bakıyor ve teşekkür ediyor; kibar, düzgün, bir eczacının teşekkürü. Kapının zili seni arkandan uğurluyor. Ama eve gitmiyorsun; köşedeki Hüsnü’nün tezgâhının yanında, eczanenin yeşil ışığını görebileceğin bir tabureye oturuyorsun. Ilgaz camın arkasından seni görüyor ve bir şey demiyor; bir kâğıt kayık yapıp camın kenarına koyuyor.', 'nota_zeynep'],
    [N, 'Saat iki on. Sokak sessiz, martılar bile uyuyor. Eczanenin yeşil ışığı kaldırıma, simitçinin tezgâhına, kuyumcunun tahtasına vuruyor.'],
    [N, 'Ilgaz tezgâhın üstündeki kayıkları tek tek düzeltiyor; ezilen kayığı açıp yeniden katlıyor. Yeniden katlanmış bir kayık eskisinden biraz daha küçük oluyor.', 'ilgaz_nobet'],
    ['ilgaz', 'Bu taşı bırakan kim? Sen biliyorsun. Yüzünden belli. Söyleme istersen. Ama bir şeyi bilmek istiyorum.', 'ilgaz_nobet'],
    ['ilgaz', 'Kafedeki o kadın mı?', 'ilgaz_nobet'],
    [N, 'Telefonuna bir mesaj düşüyor; Ilgaz, camın öbür yanından, iki metre öteden yazmış: “Bu taşı bırakan kim? Kafedeki kadın mı?”', 'nota_zeynep'],
    [N, 'Ilgaz’a bakıyorsun; camın arkasında, yeşil ışığın altında, gözlüğü burnunun ucunda cevap bekliyor. Bir sırrı söylemek onu paylaşmak demek ve Ilgaz bu dosyanın içine bir adım daha girer. Söylemezsen Ilgaz tahmin etmeye devam eder; tahmin eden insan da korkar.']],
    ipucu: 'Bir şüphe paylaşılınca hafifler ama yayılır. Ilgaz’ın gözü sende. Ne söylersen, o da o kadarını taşıyacak.',
    choices: [
      { t: 'Her şeyi anlat: kartvizit, dolap, ayakkabı, raftaki iz, ş harfi', to: 'h8', set: 'leyla_anlatti', guven: { ilgaz: +1 } },
      { t: '“Henüz bilmiyorum Ilgaz. Bildiğim gün ilk sana söyleyeceğim.”', to: 'h8', set: 'ilgaz_sustu', guven: { zeynep: +1 } }] },

  h8: { set: 'sokak', mood: 'gece', on: ['ilgaz'], son: true, lines: [
    [N, 'Anlatıyorsun; kartvizitten başlayıp rafın tozundaki ize kadar. Ilgaz bir kez bile sözünü kesmiyor.', 'leyla_anlatti'],
    [N, 'Ayakkabıyı anlattığında Ilgaz gözlerini kapatıyor. Bir eczacı yanıkların, bir polis ayakkabıların dilini bilir.', 'ayakkabi_bakti'],
    [N, 'Sonunda Ilgaz bir süre sessiz kalıyor, sonra tezgâhın çekmecesini açıp küçük, mor etiketli bir şişe çıkarıyor: lavanta kolonyası.', 'leyla_anlatti'],
    ['ilgaz', 'Bu mahallede bunu iki kişi alır demiştim. Emekli öğretmen hanım ayda bir alır. O kadın ise her hafta. İki şişe. Ödemesini hep nakit yapar.', 'leyla_anlatti'],
    ['ilgaz', 'Bir insan haftada iki şişe kolonyayı ne yapar? Sürünmez. Bir şeyin kokusunu kapatır. Ya da bir şeyi kokutur.', 'leyla_anlatti'],
    [N, 'Ilgaz başını sallıyor; cevabı kabul ediyor, ama gözü taşın durduğu yerde, kayıkların ortasında boş kalmış yerde.', 'ilgaz_sustu'],
    ['ilgaz', 'İlk bana. Söz. Not ediyorum. Reçeteye.', 'ilgaz_sustu'],
    [N, 'Saat üç. Sokak lambası bir sönüp bir yanıyor. Hüsnü tezgâhını çoktan kapatmış; brandanın altından gaz lambasının ışığı artık sızmıyor.'],
    [N, 'Saat üç otuz. Ilgaz başını tezgâhın üstüne koymuş, gözleri kapalı; uyumuyor, ya da uyuyor.', 'ilgaz_nobet'],
    [N, 'Saat üç otuz. Ekip arabasındaki gençlerden biri uyuklamış, öbürü radyoda maç özetini dinliyor; Ilgaz camın arkasında kitap okuyor.', 'nota_zeynep'],
    [N, 'Saat üç otuz üç. Telefonun titriyor; kayıtlı olmayan bir numara. Kayıtlı olmayan numaralar sana hiçbir zaman iyi bir şey getirmedi: bir bodrum, bir küpe, bir mendirek, bir lilyum. Yine de açıyorsun; merak, polisliğin hem en iyi hem en kötü huyu.'],
    [N, 'Önce rüzgâr sesi, dalga ve bir kapının ya da bir tahtanın gıcırtısı geliyor. Sonra bir nefes; ağır, ıslak, bir öksürükle bölünen.'],
    ['sermet', 'Çaylak.'],
    [N, 'Ses kısık, kırık, kurumuş bir boğazdan çıkıyor; ama tanıyorsun. Jöleli, kibirli, ince belli bir çay bardağına teşekkür eden ses.'],
    ['sermet', 'Ölmedim. Söyle Cemil Abi’ye. Ölmedim.'],
    ['sermet', 'Rumelikavağı. İskele Arkası, üç. Yanık ev. Vedat beni burada tutuyor, gündüzleri burada. Gece teknesine gidiyor.'],
    ['sermet', 'Mektupları sakladım. Hepsini. Yıllardır gelen mektupları. Onu bulursan her şeyi bulursun. Gel. Yarın gece.'],
    ['sermet', 'Bir de... Taşları sor. Taşları kim ister, sor. Her işin sonunda kim bir taş ister...'],
    [N, 'Arkada, hattın öbür ucunda bir motorun sesi yaklaşıyor ve Sermet’in nefesi hızlanıyor; bir şey devriliyor, bir şey tahtaya çarpıyor. Sonra hat kesiliyor: bir cızırtı, bir rüzgâr sesi ve sessizlik.'],
    [N, 'Numarayı yeniden arıyorsun; kapalı. Bir kez daha; kapalı. Numarayı Zeynep’e yolluyorsun; saat üç otuz beşte yazıyorsun ve cevap bir dakika sonra geliyor: “Uyanığım. Sabah yedide karakolda.”'],
    [N, 'Ilgaz başını kaldırmış, sana bakıyor; her şeyi duymuş olduğu yüzünden belli, ya da hiçbir şey duymamış ama her şeyi anlamış. Eczanenin yeşil ışığı kaldırıma vuruyor; tezgâhın üstünde kâğıt kayıklar, kırık camın kartonunda Hüsnü’nün kalın harfleri: Açığız. Gece de.'],
    [N, 'Yarın gece Rumelikavağı: bir yanık ev, bereli bir adam, bir kutu mektup. Ve bir sorunun cevabı: her işin sonunda kim bir taş ister?']],
    gelecek: 'Gelecek bölümde: Nuri Amca seni Kapalıçarşı’nın altına, ölmüş sanılan bir taşçının atölyesine götürüyor. Gece ise Rumelikavağı’nda yanık bir ev, bir kutu mektup ve bir bidon benzin.' }
} };
