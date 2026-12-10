import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 7: "Kül Olan Arşiv"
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
    [N, 'Eksper Leyla Aksoy’un bürosu yanıyor. Merdivenden kara bir su akıyor, sokağa varınca dereye dönüyor.'],
    [N, 'Saat on bir kırk. Karaköy’de eski bir apartmanın üçüncü katı. Pencerelerden hâlâ duman çıkıyor, alev yok artık. Sokak hortum, kamyon ve meraklı dolu. Biri canlı yayın yapıyor.'],
    [N, 'Havada odun, plastik ve kâğıt kokusu var; altında da inatla tanıdık bir şey: keskin, ağır, benzinden de ağır. Yanmış mürekkep.'],
    [N, 'Girişte, mermer merdivenin ilk basamağında Leyla oturuyor. Omzunda itfaiye battaniyesi, sağ avucu yukarı dönük, göğsüne bastırılmış. Topuzu yerinde, bir tel bile kaymamış. Yüzünde tek bir is lekesi.'],
    [N, 'Seni görünce ayağa kalkmaya çalışıyor ama kalkamıyor; battaniye omzundan kayıyor.'],
    ['leyla', 'Geldin. Geldin çaylak. Kimse gelmedi. Komiserine de haber verdim, o da geliyor dedi.'],
    ['leyla', 'Yirmi iki yıl. Yirmi iki yılın dosyaları. Her poliçe, her ekspertiz, her fotoğraf. Hepsi.'],
    [N, 'Ilgaz yanından geçip Leyla’nın önüne diz çöküyor ve lokantadan getirdiği ilk yardım çantasını açıyor.'],
    ['ilgaz', 'Elinizi açın. Yavaş. Bakayım.'],
    [N, 'Leyla Ilgaz’ı tanıyor ama belli etmiyor. Sonra avucunu açıyor: ortasında kırmızı, para büyüklüğünde, kenarları kabarmış bir yanık.'],
    ['leyla', 'Camı kırıp içeri bir şişe attılar. Ben arka odadaydım, dosya okuyordum. Ses duydum, koştum. Kapının kolu sıcaktı. Tuttum.'],
    ['leyla', 'Dumanın içinden çıktım. Merdivenden indim. Nasıl indim, bilmiyorum.'],
    [N, 'İtfaiye çavuşu kaskını çıkarıp merdivenin başında beliriyor. İlk gece Nuri Amca’nın kapısında “Acemi işi” diyen çavuş bu. Seni tanıyor, bir şey demeden yukarıyı gösteriyor.'],
    [N, 'Merdivenin basamaklarında is ve su var; duvarlarda, korkulukta, kapı pervazlarında kara bir tabaka. Senin botların iki basamakta kararıyor.'],
    [N, 'Cemil Amir’in sesi kulağının arkasında, ilk gecenin çay ocağında, penceresi simsiyah denize bakan o köşede: Saffet’in ayakkabısına baktın mı?'],
    [N, 'İlk gece o soruya cevap verememiştin; Cemil Amir senin yerine söylemişti: pijamanın altında boyalı, pırıl pırıl bir ayakkabı.', 'cemil_izledi'],
    [N, 'İlk gece camın dışarı düştüğünü kendin bulmuştun, ayakkabıyı ise Cemil Amir. “Sen de ayakkabıya bakmayı öğren” demişti.', 'cami_inceledi'],
    [N, 'Dün sabah Leyla’ya noterin adını söylemiştin. Yarım saat sonra noterin çekmecesi boşaltıldı. Bu gece Leyla’nın kendi arşivi yanıyor. İki olay kafanda yan yana duruyor, birbirine bakmıyor.', 'leyla_bilgi'],
    [N, 'Dün sabah Leyla’ya Sarıyer’de bir şey olmadığını söylemiştin ve “İnandım” demişti. Bu gece sesinde o sabahki inanç yok; yalnızca duman.', 'leyla_yalan'],
    [N, 'Leyla, eli Ilgaz’ın avucunda, sana bakıyor. Gözlerinde yaş var; ya dumandan ya başka bir şeyden.']],
    ipucu: 'Bir yangın gecesinde üç şey birden ister: yanan kâğıtlar, ağlayan bir kadın, bir amirin eski dersi. Hangisine eğilirsen sabah onu konuşacaksın.',
    choices: [
      { t: 'Gözünü Leyla’nın yüzünden indir: ayakkabılarına bak', to: 'h1b', set: 'ayakkabi_bakti', delil: 'ayakkabi', guven: { cemil: +1 } },
      { t: 'Çavuşun yanından geç, dumanlı merdivenden üçüncü kata çık: belki bir dosya kurtulur', to: 'h1b', set: 'dosya_kurtardi', guven: { zeynep: -1 } },
      { t: 'Leyla’nın yanına otur, battaniyeyi omzuna geri koy: “Anlatın. Baştan.”', to: 'h1b', set: 'leyla_teselli', guven: { zeynep: +1 } }] },

  h1b: { set: 'avukat_burosu', mood: 'yangin', on: ['leyla', 'ilgaz'], lines: [
    [N, 'Bakışın Leyla’nın ayaklarına kayıyor: ütülü lacivert pantolon, siyah, kısa topuklu deri ayakkabı. Projektörün altında yeni boyanmış gibi parlıyor. Bağcıklar bağlı, iki fiyonk eşit.', 'ayakkabi_bakti'],
    [N, 'Tabanda tek is lekesi, tek su damlası yok. Senin botların iki basamakta karardı. Leyla ise dumanın içinden bu merdivenden indiğini söylüyor.', 'ayakkabi_bakti'],
    [N, 'Bir şey demiyorsun. Yangının fotoğrafını çeker gibi yapıyorsun, kadrajın altında bir çift temiz ayakkabı. Cemil Amir’in sesi kulağında: gece üçte uykudan fırlayan adam ayakkabısını boyamaz. Bu sefer saat gece yarısı ve bu sefer bir kadın.', 'ayakkabi_bakti'],
    [N, 'Çavuş “dur” diyene kadar merdivene atılıyorsun. Duman ikinci katta boğazını yakalıyor. Üçüncü katta kapı yerinden çıkmış, raflar çökmüş, her yer ıslak kül.', 'dosya_kurtardi'],
    [N, 'Bir rafın dibinde köşesi yanmış bir dosya: Teminat. Saffet Ilgın. Zümrüt Takım. İçinde yapışmış tek bir fotoğraf: stüdyo ışığında gerdanlık, kenarında cetvel. Arkasında yarım bir mor damga.', 'dosya_kurtardi'],
    [N, 'Öksürerek iniyorsun. Çavuş seni oturtup kafana bir şişe su boşaltıyor. “İkinci kere yangına daldın.” İtfaiyenin de bir çaylak defteri var anlaşılan.', 'dosya_kurtardi'],
    [N, 'Leyla dosyayı görüyor, yüzü kıpırdıyor, sonra gülümsüyor. “Kurtardın mı? Bir tane bile olsa...” Elini uzatıyor. Vermiyorsun. “Delil.” Elini çekiyor. “Tabii. Tabii.”', 'dosya_kurtardi'],
    [N, 'Battaniyeyi Leyla’nın omzuna koyup yanına oturuyorsun; merdivenin mermeri ıslak ve soğuk.', 'leyla_teselli'],
    ['leyla', 'Saat dokuzda çıktım. Evde uyuyamadım. Bir dosya aklıma takıldı, Melahat Hanım’ın dosyası. Geri geldim. Onbirde.', 'leyla_teselli'],
    ['leyla', 'Arka odadaydım. Önce cam sesi. Sonra bir patlama. Koştum. Kol sıcaktı, tuttum. Sonra merdiven. Sonra burası.', 'leyla_teselli'],
    ['leyla', 'Bugün öğlen bir mesaj gelmişti. “Fazla konuşuyorsun eksper hanım.” Ciddiye almadım. Behram Tuna’nın üslubu bu. Yıllardır tanırım.', 'leyla_teselli'],
    [N, 'Leyla başını omzuna yaslıyor. Dumanın içinden lavanta kokusu geliyor. Bu kadar dumandan kolonya kokusu sağ çıkar mı? Düşünüyorsun ve utanıyorsun.', 'leyla_teselli'],
    [N, 'Ilgaz yanığa jel sürüp sarıyor. Leyla’nın parmak uçları sargının dışında: temiz, pembe, tek kızarıklık yok. Ilgaz bir süre daha o ele bakıyor, bir şey demiyor, gözlüğünü siliyor.'],
    [N, 'Sokağın başında bir ekip arabası, Zeynep iniyor: montsuz, kollar sıvalı, saç bozuk. Önce sana, sonra Leyla’ya bakıyor.'],
    ['zeynep', 'Leyla Hanım. Geçmiş olsun. Hastaneye gidiyorsunuz. Bir polis eşlik edecek.'],
    ['leyla', 'Hastane mi? Bir yanık için mi? Ben buradan bir yere gitmem komiserim. Dosyalarım...'],
    ['zeynep', 'Dosyalarınız yandı Leyla Hanım. Siz yanmayın. Hastaneye.'],
    [N, 'Leyla ilk defa itiraz etmiyor. Ambulansa yürürken üçüncü kata bir kere dönüp bakıyor. Yüzünde okunamayan bir şey. Kapı kapanınca Zeynep sesini alçaltıyor.'],
    ['zeynep', 'Bugün kartvizit hakkında tek kelime etmedi. Ben de sormadım. Bu gece yangın çıktı. Sabah burada olacağım. Sen de ol.'],
    [N, 'Zeynep dün sabah dilekçesini yırtmana izin vermişti. Bu gece sana bakışında o yırtılan kâğıdın sesi hâlâ var: bir güven, ağır bir güven.', 'zeynep_guven'],
    [N, 'Zeynep dün sabah ağabeyiyle görüşme sözü vermişti. Bu gece telefonunu iki kez çıkarıp ekrana bakıyor, iki kez de geri koyuyor.', 'zeynep_test']], next: 'h2' },

  h2: { set: 'avukat_burosu', bolum: 'Aksoy Ekspertiz · 08.30', mood: 'safak', on: ['zeynep'], lines: [
    [N, 'Sabah. Aynı merdiven, aynı is; ama gün ışığında her şey daha çirkin, daha dürüst. Duvarlardaki kara tabaka gece görünmeyen yerlere de sızmış.'],
    [N, 'Üçüncü katta kapının yerinde bir boşluk. Ceviz masa kömür olmuş, yeşil lambanın camı masaya akıp donmuş. Yerde ayak bileği boyu ıslak kül.'],
    [N, 'Duvarda o çerçeve hâlâ asılı: “Eksper, kundaklanan depodaki sahte faturayı ortaya çıkardı.” Camı patlamış, fotoğraftaki genç kadının yüzü görünmüyor. Kaderin mizahı var ama ince değil.'],
    [N, 'Köşede suyun içinde kulpu kopmuş, yarısı erimiş bir fincan ve kırılmamış tabağı. Biri bu fincanı her sabah aynı yere koyarmış.'],
    [N, 'Külde tek bir çift iz var: büyük, ağır, itfaiye botu. Dumanın içinden merdivene koşan birinin izi yok. Belki su silmiştir. Belki.'],
    [N, 'İtfaiye çavuşu pencerenin önünde, elinde bir defterle; Zeynep yanında. Pencerenin yerinde yalnızca çerçeve kalmış, cam yok.'],
    [N, 'Pencerenin önüne eğiliyorsun. İçeride tek cam parçası yok. Aşağıda, kaldırımda kırıklar parlıyor.'],
    [N, 'İlk gecenin kuyumcu vitrini, kaldırımdaki cam ve akademideki hocanın sesi: dışarıdan vurulan cam içeri düşer, içeriden vurulan cam dışarı.'],
    ['zeynep', 'Leyla Hanım biri camı kırıp içeri bir şişe attı dedi. Doğru mu çavuşum?'],
    [N, 'Çavuş defterini kapatıp başını kaşıyor, sonra sana bakıyor; ilk gece kapının eşiğinde konuştuğu gibi, yavaş, kelime kelime.'],
    [N, '“Yangın arşiv rafından başlamış” diyor. “Hızlandırıcı dökülmüş. Cam en son patlamış, ısıdan, dışarı doğru. Biri camdan şişe atsaydı cam içeri düşerdi. Bu sefer usta işi komiserim. Ama usta camı unutmuş.”'],
    [N, 'Arşiv rafına yürüyorsun. Ortadaki rafın üst gözü sağlam. Tabanında, isin ortasında, keskin kenarlı temiz bir dikdörtgen. Ayakkabı kutusundan biraz büyük.'],
    [N, 'Yani yangından önce orada ağır, dikdörtgen bir şey duruyormuş ve biri onu kaldırmış. İsin değmediği tek yer orası.'],
    [N, 'Kapıda gri hırkalı, elinde poşet, gözleri kıpkırmızı bir kadın: büronun yirmi yıllık sekreteri Nesrin Hanım. Eşikte ağlıyor. Sonra gözü rafa, o temiz dikdörtgene takılıyor.'],
    [N, '“Hanımefendinin babasının daktilosu orada dururdu. Eski, ağır, yeşil bir Olympia. Kimse dokunmazdı, her sabah kendisi silerdi. Yanmış olmalı, değil mi?”'],
    [N, 'Çavuş başını iki yana sallıyor. “Daktilo yanmaz hanımefendi. Demirdir. Eriyip bükülür ama kalır. Burada yok.”'],
    [N, 'Sessizlik. Nesrin Hanım anlamamış gibi rafa bakıyor. Zeynep defterine yeşil kalemle bir şey yazıp iki kere altını çiziyor.']],
    ipucu: 'Bir çavuş camı resmî rapora yazabilir. Bir sekreter ise bir kadının saatlerini bilir. Hangisini sorarsan, mahkemede onun sesi duyulur.',
    choices: [
      { t: 'Çavuşa dön: “Camın yönünü raporunuza yazar mısınız? Kelimesi kelimesine.”', to: 'h2b', set: 'cam_rapor', guven: { zeynep: +1 } },
      { t: 'Nesrin Hanım’ın yanına git: “Dün akşam Leyla Hanım kaçta çıktı, kaçta döndü?”', to: 'h2b', set: 'sekreter_sor', guven: { cemil: +1 } }] },

  h2b: { set: 'avukat_burosu', mood: 'safak', on: ['zeynep'], delil: 'daktilo_izi', lines: [
    [N, 'Çavuş defterini açıp sesli yazıyor: “Pencere camı ısıl etkiyle dışa doğru kırılmıştır. Oda içinde dışarıdan atılmış bir cisme ait kalıntı bulunmamıştır.” İmzalıyor. “Otuz yılda ikinci defa bir çaylak bana camı soruyor. Birincisi de sendin.”', 'cam_rapor'],
    [N, 'Leyla’nın sekreteri Nesrin Hanım’ın yanına çömeliyorsun. Dizinde bir poşet, içinde termos ve poğaça. Alışkanlık, hanımefendiye kahvaltı getirmiş. “Akşam dokuzda birlikte çıktık. Kapıyı ben kilitledim. O taksiye bindi, ben otobüse.”', 'sekreter_sor'],
    [N, '“Yirmi yılda bir kere bile akşam geri dönmedi. Dün dönmüş. Ne unuttuysa...” Bitirmiyor. Gözü o boş dikdörtgene gidiyor. Bir şey anlıyor gibi. Ya da anlamak istemiyor.', 'sekreter_sor'],
    [N, '“Bir de dün öğlen bir adam geldi” diyor. “Bereli. Bir paket bıraktı. Hanımefendi paketi açmadan arka odaya götürdü.”', 'sekreter_sor'],
    [N, 'Rafın fotoğrafını çekiyorsun: temiz dikdörtgen, etrafında is. Sonra cetvelle bir daha: otuz iki santim, yirmi sekiz santim.'],
    [N, 'Zeynep pencerenin boşluğunda durup aşağıdaki kırıklara bakıyor, sonra sana dönüyor; sesi sakin, yavaş, her kelimenin ağırlığını tartan bir ses.'],
    ['zeynep', 'İki gün önce bana “bu kadını sevmiştim” dedim. Sevdiğin şeyi yavaş sorgularsın dedim.'],
    ['zeynep', 'Şimdi sana soruyorum. Sen yavaş mı gidiyorsun, hızlı mı? Bu kadından şüpheleniyor musun?'],
    [N, 'Kafanda diziyorsun: tapuda bir kartvizit, bir dolap, bir koku, bir yanık, boş bir raf, bir cam. Öbür yanda Behram’ın zarfı, müdürün spreyi, Kerem’in arabası. Herkes bir şey saklıyor.'],
    [N, 'Kafedeki tabağın kulpu saat üçü gösteriyordu. Bunu neden hatırladığını bilmiyorsun.']],
    ipucu: 'Bir şüpheyi söylemek onu gerçek yapmaz, ama Zeynep artık onunla yürür. Susmak seni korur; ama Zeynep yolu yalnız yürür.',
    choices: [
      { t: '“Evet komiserim. Şüpheleniyorum. Henüz kanıtım yok.”', to: 'h3', set: 'leyla_supheli', guven: { zeynep: +1 } },
      { t: '“Henüz değil. Önce Behram’ı görmek istiyorum.”', to: 'h3', set: 'leyla_bekle', guven: { cemil: +1 } }] },

  h3: { set: 'hastane', bolum: 'Hastane · 11.00', on: ['leyla', 'zeynep?leyla_supheli'], lines: [
    [N, 'Zeynep defterini kapatıyor. “Ben de.” O kadar. Hastaneye birlikte gidiyorsunuz, yol boyunca susuyorsunuz. Anlaşma gibi bir sessizlik.', 'leyla_supheli'],
    [N, 'Zeynep başını sallıyor. “Peki” diyor. “Behram’ı gör. Ama hastaneye önce sen git. Ben arkadan gelirim; ikimizi birden görürse konuşmaz.”', 'leyla_bekle'],
    [N, 'Hastanenin girişinde bir simitçi, bir çiçekçi ve bir otopark görevlisi aynı radyoyu dinliyor; haberlerde yine yangın.'],
    [N, 'Hastanenin üçüncü katı: uzun, beyaz, cilalı koridor. Burada her şey yerli yerinde ve sessiz. Yaşlı bir adam serum askısını yürüteç gibi kullanıp tur atıyor.'],
    [N, 'Leyla’nın odası koridorun sonunda, deniz manzaralı. Komodinde beyaz lilyumlar. Sermet’in arabasındaki çiçek. Kartında: Tuna Yapı. Acil şifalar.'],
    [N, 'Leyla yatakta oturuyor, sağ eli sargılı, sol elinde telefon. Topuzu yine yerinde. Dezenfektan kokusunun üstünde inatla lavanta.'],
    [N, 'Noterin çekmecesindeki zarfın kokusu; aynısı. Gözlerini kapatsan aynı odada olduğunu sanırsın.', 'zarf_kokla'],
    [N, 'Bir şey takılıyor: dün Leyla’ya noterin adını söyledin, yarım saat sonra çekmece boşaltıldı. Dün gece de Leyla’nın arşivi yandı.', 'leyla_bilgi'],
    [N, 'Melahat Teyze’nin dolabındaki rapor: Eksper L. Aksoy, “oturulamaz.” Leyla’nın listesinde Melahat Teyze’nin evi var. Eksperin adı yok.', 'melahat_sigorta'],
    ['leyla', 'Çaylak. Gel. Bak, Behram çiçek göndermiş. Lilyum. Bu adamın mizahı yoktur, ama zalimliği vardır. Bu bir mesaj.'],
    ['leyla', 'Şuna bak.'],
    [N, 'Telefonu uzatıyor; dün öğlen bilinmeyen bir numaradan gelmiş bir mesaj: Fazla konuşuyorsun eksper hanım. Kapını kapat.'],
    ['leyla', 'Behram’ın adamlarından biri. Ya da kendisi. Sermet’in işi bitti, sıra bende. Çünkü ben biliyorum. Benim dosyalarımda Behram’ın aldığı her evin ekspertizi vardı.'],
    ['leyla', 'Artık yok. Yaktılar. Ama ben hatırlıyorum.'],
    [N, 'Leyla komodinin çekmecesinden bir kâğıt çıkarıyor: sol eliyle yazılmış gibi eğri bir el yazısıyla tarihler, semtler, rakamlar.'],
    ['leyla', 'Hafızamdan yazdım. Behram’ın son iki yılda aldığı evler, ödediği paralar. Müdür Hikmet’in payları. Bu listeyle bir arama kararı alırsınız. Bugün. Behram bugün kaçabilir.'],
    [N, 'Listeye bakıyorsun: Vedat’ın defterindeki yedi semtin aynısı. Ama tarihler bir iki ay kayık. Behram’ın adı her satırda, müdürünki üç satırda. Hiçbir satırda eksper yok. Tabii, listeyi eksper yazdı.'],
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
    [N, 'Leyla’nın yüzünden bir şey geçiyor, bir kapı açılıp kapanır gibi. Sonra gülümsüyor, sargılı elini kaldıramıyor, sol eliyle gözlüğünü düzeltiyor.', 'leyla_soru'],
    ['leyla', 'Babamın daktilosu mu? Nesrin söyledi değil mi? Nesrin her şeyi söyler. Daktiloyu geçen ay tamire verdim. Ş tuşu takılıyordu, yıllardır.', 'leyla_soru'],
    ['leyla', 'Beyoğlu’nda yaşlı bir usta var. Adını hatırlamam. Kartı büroda kaldı, o da yandı. Ne tuhaf, değil mi? Her şey yanıyor.', 'leyla_soru'],
    [N, 'Ş tuşu takılıyordu. Leyla bunu söylüyor ve kendi söylediğini duymuyor. Ya da duyuyor ama senin duymadığını sanıyor. Tuşun takılması suç değil. Ama aklına yazdın.', 'leyla_soru'],
    [N, 'Kapı çalınıyor, bir hemşire seruma bakıyor. Leyla ona adıyla teşekkür ediyor. İki saatte herkesin adını öğrenmiş.'],
    [N, 'Odadan çıkarken kapının eşiğinde duruyorsun. Leyla telefonuna eğilmiş, sol eliyle bir şey yazıyor; başını kaldırmıyor.'],
    [N, 'Koridorda Ilgaz bekliyor, elinde ilaç poşeti. Hiç uyumamış, gözleri kıpkırmızı.'],
    ['ilgaz', 'Yanık kremi getirdim. Hastanenin kremi kötüdür. Bir de sana poğaça. Ver bakalım ceketini, isten kapkara olmuş.']], next: 'h4' },

  h4: { set: 'hastane', on: ['ilgaz'], lines: [
    [N, 'Kantinin plastik masası. Ilgaz poğaçayı ikiye bölüyor. Çay makineden, açık renk, kokusuz. Hastane çayı, çayın hastalanmış hâli.'],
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
    [N, 'Kantinin camından Leyla’nın penceresi görünüyor. Radyoda haber: Karaköy’de bir sigorta eksperinin bürosu kundaklandı. Çay yıkayan kadın radyoyu kapatıyor. “Her gün yangın.”'],
    [N, 'Ilgaz’ın elleri titriyor. Gece yangına koştu, bir yanık sardı, sabah krem getirdi. Eczacının nöbeti hiç bitmiyor.']],
    ipucu: 'Ilgaz sana bir delil değil bir gözlem verdi. Onu kullanırsan Ilgaz bu dosyanın içine girer. Onu korursan dosyanın dışında kalır, ama yalnız.',
    choices: [
      { t: '“Bunu bir kâğıda yaz Ilgaz. İmzala. Bilirkişi gibi.”', to: 'h4b', set: 'ilgaz_yanik', guven: { zeynep: +1 } },
      { t: 'Elini titreyen elinin üstüne koy: “Eve git. Uyu. Bugün bu dosyadan uzak dur.”', to: 'h4b', set: 'ilgaz_koru', guven: { ilgaz: +1 } }] },

  h4b: { set: 'hastane', on: ['ilgaz'], lines: [
    [N, 'Ilgaz bir peçeteye reçete gibi, maddeler halinde, küçük harflerle yazıyor. Altına imza atıyor. Kaşesi yanında olmadığı için onu da yazıyor.', 'ilgaz_yanik'],
    ['ilgaz', 'Bu reçetesiz ilk raporum. Saklarsan bir gün çerçevelerim.', 'ilgaz_yanik'],
    [N, 'Peçeteyi katlayıp sana veriyor. Parmakları parmaklarına değiyor ve ikiniz de iki saniye çekmiyorsunuz.', 'ilgaz_yanik'],
    [N, 'Elin onun elinin üstünde. Titreme bir süre devam ediyor, sonra yavaşlıyor, sonra duruyor.', 'ilgaz_koru'],
    ['ilgaz', 'Benim işim insanlara “uyu” demek. Bana söyleyen ilk kişi sensin. Tuhaf geliyor.', 'ilgaz_koru'],
    ['ilgaz', 'Giderim. Ama akşam nöbetim var. Eczane bu gece nöbetçi. Gelirsen çay var. Gelmezsen de çay var.', 'ilgaz_koru'],
    [N, 'Ilgaz kalkarken ceketini uzatıyor: kuru, temiz. Isten kapkara olmuştu, yıkayıp kurutmuş, bir cebini de dikmiş. Cebi yokluyorsun. Kâğıt kayık hâlâ içinde. Yamulmuş ama batmamış.'],
    [N, 'Telefonun titriyor: Cemil Amir.'],
    ['cemil', 'Behram Tuna bugün öğleden sonra yeni kulenin örnek dairesinde olacakmış. Bir gazeteciye röportaj veriyormuş. Hangi gazeteci, bil bakalım.'],
    ['cemil', 'Selin Doğan. Kız bizden önce davranmış. Örnek daire sahilde, Çınaraltı’nın tam karşısında. Kulenin otuz ikinci katı. Ben aşağıda beklerim. Asansör var, merak etme.']], next: 'h5' },

  h5: { set: 'apartman', bolum: 'Tuna Yapı · Örnek Daire · 15.00', on: ['behram', 'selin'], lines: [
    [N, 'Otuz ikinci kat. Asansör açılınca yüzüne ışık çarpıyor: tavandan tabana cam, ardında bütün Boğaz. Örnek dairede beyaz deri koltuklar, renklerine göre dizilmiş okunmayacak kitaplar.'],
    [N, 'Hava taze boya ve yeni halı kokuyor; bir de pahalı bir oda kokusu, sedir ağacı belki. Lavanta değil.'],
    [N, 'Salonun ortasında dev bir maket: sahil boyu kuleler, havuzlar. Çınaraltı yokuşunun yerinde üç kule. Ortada bir parsel boş, üstünde minik beyaz bir tabela: Rezerve. Nuri Amca’nın evi.'],
    [N, 'Camın önünde Behram Tuna, elinde kahve. Karşısında Gazeteci Selin, kayıt cihazının kırmızı ışığı yanıyor. Selin kaşını kaldırıyor. Behram lokantadaki gülümsemesiyle dönüyor.'],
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
    [N, 'Kayıt odada yankılanıyor: Behram’ın sesi, kahkahası. Behram dinliyor, yüzü değişmiyor. Ama fincanı bırakırken tabak bir kere tıkırdıyor.', 'behram_baski'],
    ['behram', 'Kapat şunu. Selin Hanım, röportaj bitti. Lütfen.', 'behram_baski'],
    [N, 'Behram güldüğü yerde duruyor, sonra gerçekten gülüyor; ilk kez kahkahası boş değil, yorgun.', 'behram_anlasma'],
    ['behram', 'Tanık. Ben. Otuz yıldır bu şehirde bina dikiyorum, bir kere bile tanık olmadım. Herkes bana tanıklık eder.', 'behram_anlasma'],
    ['behram', 'Ama biliyor musun? Yoruldum. Selin Hanım, kapatın şunu. Bu kısmı yazmayın.', 'behram_anlasma'],
    [N, 'Behram kahkahayı basıyor; uzun, gür, maketteki kulelerin arasında yankılanan bir kahkaha.', 'behram_tehdit'],
    ['behram', 'Zarf! Müdür Hikmet’e bir zarf! Polis, o zarfta Hikmet’in torununun okul taksidi vardı. Ben vaftiz babasıyım. Yaz bunu Selin Hanım, yaz.', 'behram_tehdit'],
    ['behram', 'Ama seni sevdim. Cesur bir aptallık bu. Gel, bir şey göstereyim.', 'behram_tehdit'],
    [N, 'Selin kayıt cihazını kapatıyor, ama gözünü Behram’dan ayırmıyor.'],
    [N, 'Behram mutfağa yürüyor, tezgâhtaki deri çantadan kahverengi bir zarf çıkarıyor. Bir an tereddüt edip kendisi açıyor, içindeki tek kâğıdı tezgâha seriyor.'],
    ['behram', 'Hanımefendi. Hiç görmedim. Sesini hiç duymadım. Yıllardır bana mektup yazar. Hangi parsel, ne zaman, kaça. Ben de alırım. Ucuz alırım. Her alışta bir taş isterler. Para değil. Taş.'],
    ['behram', 'Sermet kaybolmadan bir gün önce bu geldi. Okuyunca bir haftadır uyumadım. Ben inşaatçıyım polis. Ben insan kaybetmem.'],
    [N, 'Daktiloyla tek paragraf: “Çınaraltı parselinin işlemi askıya alınmıştır. Sermet Karan’ın kapısı kapanacaktır. Başka bir aracı bildirilecektir. Teşekkürler.” İmza yok. En altta küçük, yeşil bir nokta. Vedat’ın defterindeki gibi.'],
    [N, 'Işığa tutuyorsun: kapanacaktır, teşekkürler, başka. Ş harfleri yine bir saç teli yukarıda. Tapudaki yedi kâğıt, noterin taslağı, teknedeki not. Hepsi aynı daktilodan.'],
    [N, 'Kâğıdı burnuna yaklaştırıyorsun. Behram bunu görünce yüzünü buruşturuyor; bilen birinin yüzü.'],
    ['behram', 'Kokluyorsun. Ben de koklarım. Her mektup aynı kokar. Karım ilk mektubu görünce bana bir metres tuttuğumu sandı. Keşke.'],
    [N, 'Lavanta; hafif, ama orada.'],
    [N, 'Fotoğrafını yakından, uzaktan, ışığa karşı çekiyorsun. Behram kâğıdı katlayıp yeniden zarfına koyuyor ve zarfı sana uzatıyor.'],
    ['behram', 'Al. Benden çıktığını kimse bilmesin. Bilirse bir sabah benim de kapım kapanır. Otuz ikinci kattan kapı kapanınca nereye düşülür, bilirsin.'],
    [N, 'Şükran Hanım’ın lambasının altında yan yana dizdiğin yedi kâğıt aklında: aynı ş, aynı tökezleme. Artık sekiz kâğıt.', 'kagit_yanyana'],
    [N, 'Selin sana bakıyor ve gözleri parlıyor; bir yılın duvarı bir anda tek bir kâğıda sığmış gibi.'],
    ['selin', 'Hanımefendi. Duvarımda bir isim yok. Bir yüz yok. Bir kâğıt var. Yeter mi bu?'],
    [N, 'Yetmez, biliyorsun. Mektup kimin elinden değil, hangi makineden çıktığını söyler. Makineyi bulman lazım. Ve o makine bir rafta, isin ortasında temiz bir iz bıraktı.']], next: 'h5c' },

  h5c: { set: 'apartman', bolum: 'Kulenin Lobisi · 16.10', on: ['selin', 'cemil'], lines: [
    [N, 'Asansör otuz iki kat duraksız iniyor, aynalarda otuz iki yorgun polis. Selin kayıt cihazını çantaya koyuyor, çıkarıyor, yine koyuyor.'],
    [N, 'Lobi mermer ve cam. Duvardaki dev ekranda kulelerin animasyonu dönüp duruyor: güneş batıyor, kuleler ışıklanıyor, havuzda çocuk yüzüyor. Yokuşta incir ağacı yok.'],
    [N, 'Cemil Amir lobide deri koltuğa gömülmüş, bacağı uzatılmış. Güvenlik iki kere kalkmasını istemiş. İkisinde de kimliğini gösterip gözlerini kapatmış.'],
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
    [N, 'Noter Cengiz sabah savcılığa ifade vermiş. Zeynep yazmış: “Gerçek taş bilirkişide. Noter isim vermiyor. Bilmiyor. Hanımefendi diyor, ağlıyor.”', 'noter_yakaladi'],
    [N, 'Noter Cengiz dün akşam vapurdan inip ortadan kaybolmuş. Zeynep mesaj atmış: “Evinde yok, ofisinde yok. Ağabeyimi aradım. Açmadı.”', 'noter_takip'],
    [N, 'Cam kapılar açılıyor: deniz ve karşıda Çınaraltı. Mavi evin olduğu yer buradan görünmüyor bile. O kadar küçük.'],
    [N, 'Cemil Amir bastonuna dayanıp kalkıyor. Güvenlik yardım etmeye koşuyor, Cemil Amir eliyle durduruyor. Kendi ayağıyla kalkıyor. Arkasında animasyon yine başlıyor. Bir yokuş yok oluyor.']], next: 'h6' },

  h6: { set: 'sokak', bolum: 'Çınaraltı · Nöbetçi Eczane · 22.30', mood: 'gece', on: ['ilgaz', 'husnu'], lines: [
    [N, 'Çınaraltı, gece. Hüsnü’nün tezgâhında son simitler, gaz lambası titriyor; kuyumcunun tahtasındaki tebeşir kedi yağmurdan yarı silinmiş.'],
    [N, 'Nöbetçi eczanenin kapı camında yumruk büyüklüğünde bir delik, etrafı örümcek ağı gibi çatlak. Kırıklar içeride, paspasta. Biri dışarıdan vurmuş.'],
    [N, 'İçeride Ilgaz önlüğüyle tezgâhın arkasında ayakta, elleri tezgâhın kenarını tutuyor; seni görünce bırakıyor.'],
    ['ilgaz', 'Bir şey yok. Kimse yaralanmadı. Ben arka odadaydım. Ses duydum, çıktım. Kimse yoktu.'],
    [N, 'Bir zamanlar vapurda Ilgaz bir lupla cam taşın dibindeki çentiğe bakmıştı. Şimdi tezgâhın üstünde başka bir taş var ve Ilgaz ona yaklaşmıyor bile.', 'ilgaz_tas'],
    [N, 'Tezgâhta, kâğıt kayıkların ortasında yeşil, temiz bir taş. Altında katlanmış bir kâğıt, daktiloyla, büyük harfler.'],
    [N, 'KAMERAYI KAPAT. TAŞ GİBİ SUS.'],
    [N, 'Taş, sus. İki ş, ikisi de satırdan bir saç teli yukarıda. Taş bir kâğıt kayığın tam üstüne, ezilsin diye bırakılmış.'],
    ['husnu', 'Ben gördüm evlat! Yarım saat önce! Bereli bir adam. Kapıya bir şey fırlattı, koştu. Ben arkasından koştum, yetişemedim. Ben artık koşamıyorum.'],
    ['husnu', 'Kendi sokağımda, kendi tezgâhımın önünde. Otuz yıl. Kimse bu sokakta kimsenin camını kırmazdı.'],
    [N, 'Hüsnü önlüğüyle alnını siliyor; elleri titriyor. İlk gece Nuri Amca’nın kapısı yanarken de aynı cümleyi kurmuştu; kimseye değil, kendine.'],
    [N, 'Ilgaz eğilip camın kırıklarını bir faraşa süpürmeye başlıyor. Elleri titremiyor; titremesin diye süpürüyor.'],
    ['ilgaz', 'Kameramı istiyorlar. Bu sokağa bakan tek kamera. İlk gece de bu kameraydı. Dün gece de.'],
    ['ilgaz', 'Kapatmayacağım. Babaannem yirmi yıl önce bu kamerayı taktırdığında ne dedi biliyor musun? Gece kapıyı çalan kim, görmek lazım.'],
    [N, 'Ilgaz faraştaki cam kırıklarını çöpe dökmüyor, bir kutuya koyup üstüne tarih yazıyor. Eczacı alışkanlığı. Ya da delil. Gözleri kuru, çenesi sıkılmış.'],
    ['ilgaz', 'Ama korkuyorum. Bunu da söyleyeyim, sonra söylemedim derim.'],
    [N, 'Eczanenin içi ilaç, alkol ve kâğıt kokuyor, raflar düzgün. Saat on bir buçuk; nöbet sabah sekize kadar.']],
    ipucu: 'Not bir korkutma. Taş bir imza. Ilgaz bu gece ya yalnız kalmayacak ya da notun bir delil poşetinde, kendisinin bir devriye arabasının gözü önünde olduğunu bilecek.',
    choices: [
      { t: 'Ceketini çıkar, tezgâhın arkasındaki tabureye otur: “Bu gece nöbet ikimizin.”', to: 'h7', set: 'ilgaz_nobet', guven: { ilgaz: +1 } },
      { t: 'Notu ve taşı poşetle, Zeynep’i ara, kapıya bir devriye diktir', to: 'h7', set: 'nota_zeynep', guven: { zeynep: +1 } }] },

  h7: { set: 'sokak', bolum: 'Nöbet · 02.10', mood: 'gece', on: ['ilgaz', 'nuri?ilgaz_nobet'], lines: [
    [N, 'Hüsnü kırık cama bir karton bantlayıp kalın harflerle yazıyor: Açığız. Gece de. Ilgaz kendi taburesinin yanına bir tabure daha çekiyor. Termos, iki bardak.', 'ilgaz_nobet'],
    [N, 'Saat birde bir taksici baş ağrısıyla, bir buçukta ateşli bebeğiyle bir anne geliyor. Saat ikiye doğru zil: pijamasının üstüne palto geçirmiş Nuri Amca.', 'ilgaz_nobet'],
    ['nuri', 'Uyuyamadım. Tansiyon değil. Kafa. Bir de Hüsnü’nün kapısından ışığınızı gördüm.', 'ilgaz_nobet'],
    [N, 'Nuri Amca ikinize bakıyor: bir tezgâh, iki tabure, iki bardak. Gözleri gülüyor.', 'ilgaz_nobet'],
    ['nuri', 'Ben gideyim. Ben bir şey görmedim. Saniye de görmedi. Görse bir aşure yapardı.', 'ilgaz_nobet'],
    [N, 'Zeynep yirmi dakikada geliyor, notu, taşı, kırık camın fotoğraflarını alıyor. Eczanenin önüne bir ekip arabası park ediyor.', 'nota_zeynep'],
    ['zeynep', 'Sabaha kadar buradalar. Sen de eve git. Ilgaz da güvende. Bu gece kimse kimsenin camını kırmayacak.', 'nota_zeynep'],
    [N, 'Ilgaz kibarca teşekkür ediyor. Ama eve gitmiyorsun, Hüsnü’nün tezgâhının yanında eczaneyi görebileceğin bir tabureye oturuyorsun. Ilgaz camdan görüyor, bir kâğıt kayık yapıp camın kenarına koyuyor.', 'nota_zeynep'],
    [N, 'Saat iki on. Sokak sessiz, martılar bile uyuyor. Eczanenin yeşil ışığı kaldırıma, simitçinin tezgâhına, kuyumcunun tahtasına vuruyor.'],
    [N, 'Ilgaz kayıkları tek tek düzeltiyor, ezileni açıp yeniden katlıyor. Yeniden katlanan kayık biraz daha küçük oluyor.', 'ilgaz_nobet'],
    ['ilgaz', 'Bu taşı bırakan kim? Sen biliyorsun. Yüzünden belli. Söyleme istersen. Ama bir şeyi bilmek istiyorum.', 'ilgaz_nobet'],
    ['ilgaz', 'Kafedeki o kadın mı?', 'ilgaz_nobet'],
    [N, 'Telefonuna bir mesaj düşüyor; Ilgaz, camın öbür yanından, iki metre öteden yazmış: “Bu taşı bırakan kim? Kafedeki kadın mı?”', 'nota_zeynep'],
    [N, 'Ilgaz camın arkasında cevap bekliyor. Söylersen dosyaya bir adım daha girer. Söylemezsen tahmin etmeye devam eder. Tahmin eden de korkar.']],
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
    [N, 'Saat 03.33. Telefon titriyor, kayıtlı olmayan numara. Bu numaralar sana hiç iyi bir şey getirmedi: bodrum, küpe, mendirek, lilyum. Yine de açıyorsun. Merak, polisliğin hem en iyi hem en kötü huyu.'],
    [N, 'Önce rüzgâr sesi, dalga ve bir kapının ya da bir tahtanın gıcırtısı geliyor. Sonra bir nefes; ağır, ıslak, bir öksürükle bölünen.'],
    ['sermet', 'Çaylak.'],
    [N, 'Ses kısık, kırık, kurumuş bir boğazdan çıkıyor; ama tanıyorsun. Jöleli, kibirli, ince belli bir çay bardağına teşekkür eden ses.'],
    ['sermet', 'Ölmedim. Söyle Cemil Abi’ye. Ölmedim.'],
    ['sermet', 'Rumelikavağı. İskele Arkası, üç. Yanık ev. Vedat beni burada tutuyor, gündüzleri burada. Gece teknesine gidiyor.'],
    ['sermet', 'Mektupları sakladım. Hepsini. Yıllardır gelen mektupları. Onu bulursan her şeyi bulursun. Gel. Yarın gece.'],
    ['sermet', 'Bir de... Taşları sor. Taşları kim ister, sor. Her işin sonunda kim bir taş ister...'],
    [N, 'Hattın öbür ucunda bir motor sesi yaklaşıyor, Sermet’in nefesi hızlanıyor. Bir şey devriliyor. Sonra hat kesiliyor. Cızırtı, rüzgâr, sessizlik.'],
    [N, 'Yeniden arıyorsun, kapalı. Bir daha, kapalı. Numarayı Zeynep’e yolluyorsun. Bir dakikada cevap: “Uyanığım. Sabah yedide karakolda.”'],
    [N, 'Ilgaz başını kaldırmış, sana bakıyor. Her şeyi duymuş ya da hiçbir şey duymayıp her şeyi anlamış. Kırık camın kartonunda Hüsnü’nün kalın harfleri: Açığız. Gece de.'],
    [N, 'Yarın gece Rumelikavağı: bir yanık ev, bereli bir adam, bir kutu mektup. Ve bir sorunun cevabı: her işin sonunda kim bir taş ister?']],
    gelecek: 'Gelecek bölümde: Nuri Amca seni Kapalıçarşı’nın altına, ölmüş sanılan bir taşçının atölyesine götürüyor. Gece ise Rumelikavağı’nda yanık bir ev, bir kutu mektup ve bir bidon benzin.' }
} };
