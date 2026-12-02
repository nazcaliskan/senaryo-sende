import { N } from '../_ortak.js';

// Sessize Al · Bölüm 9: "Kararsız Gece"
// İki ay sonra. Düğünden önceki gün ve gece, Kuzguncuk yokuşu. İki aile, bir apartman, bir mahalle masaları yokuşa
// diziyor. Ege'nin Berlin teklifi ve Alaz'ın Kapadokya teklifi, ikisi de yarın başlıyor. Anneanne düğün konuşmasını
// mavi deftere yazar ve taslağı yanlışlıkla aile grubuna atar; bütün aile tek tek "Okumadım" yazar. Kemal Bey ile baban
// yokuşta Arda ile Defne için yarım bir söz keser. Gece yarısı iskelede biri bekliyor.
// Kına gecesi yok; Selin istemedi ("kınasız gece").
//
// EV SAHNESİ NOTU: anneannenin alt katı 'kuzguncuk_oda'.
// Mekânlar: kuzguncuk (yokuş), kuzguncuk_oda, iskele.
// Anlatıcı ağzından: Muhtar Şükrü Bey, Rıza Usta, Necla Abla, karşı evin sarmacı teyzesi Hayriye Hanım, Gizem.
// Önceki bölümlerden okunan bayraklar: selin_hediye, selin_sir, selin_firin, aksam_ege, aksam_alaz, aksam_selin, ege_yakin,
//   alaz_kare, alaz_yakin, borc_ege_kira, borc_aile, borc_dayi, firin_ac, firin_arda, firin_kapat, kalip_surpriz,
//   yaz_bekle, yaz_parmak, okuma_ders, ameliyat_sonra, ameliyat_simdi, oy_kemal, gurultu_arda, mektup_ac, ege_kal_de.
// Bu bölümün bayrakları:
//   takim_karisik / takim_dunur / takim_mahalle  masaları kim taşıdı
//   berlin_git / berlin_kal / berlin_sen         Ege'nin Berlin teklifi (10. bölüm okur)
//   kapak_git / kapak_kal / kapak_sen            Alaz'ın Kapadokya teklifi (10. bölüm okur)
//   konusma_yardim / konusma_kendi / konusma_kagitsiz   anneannenin konuşması (10. bölüm okur)
//   okumadim / okudum_guzel / anneanne_teselli   anneannenin yanlış mesajına cevap
//   turgut_konus / turgut_sus / turgut_yaz       Turgut Dayı'nın özrü (10. bölüm okur)
//   yayin_evet / yayin_hayir / yayin_ozel        Sevim Hanım'ın düğün yayını (10. bölüm okur)
//   soz_bugece / soz_yarin / soz_yok             Arda ile Defne için söz
//   selin_kalip / selin_ters / selin_uyku        düğünden önceki gece Selin'le
//   gece_ege / gece_alaz / gece_yalniz           gece yarısı iskelede (10. bölüm okur)

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'kuzguncuk', bolum: 'Bölüm 9 · Kararsız Gece', on: ['selin', 'anne', 'baba', 'kemal'], lines: [
      [N, 'İki ay sonra, düğünden önceki gün, sabah sekiz. Kuzguncuk yokuşunun dibinde bir kamyonet duruyor ve kasasından elli iki katlanır masayla dört yüz plastik sandalye iniyor. Biri sayıyor: sen. Tablo artık sende ve tablonun ilk kuralı saymak.'],
      [N, 'Buzdolabındaki kâğıt bu sabah son kez değişti. Annen eski sayıların üstünü çizip en alta kocaman bir “Bir” yazdı, altına “Panik yok.” Altına da bu sabah Selin’in el yazısıyla eklenmiş: “Panik var. Ama güzel.”'],
      [N, 'Tablo senin elinde; Selin iki ay önce fırında vermişti: “Düğün günü sen yönet.” Bugün düğün günü değil, ama Selin dün geceden beri telefonunu kapattı. Tablo telefonunun ekranında bütün renkleriyle seni bekliyor, biraz da tehditkâr.', 'selin_hediye'],
      [N, 'Selin’in sırrı sende: hamile ve Onur bilmiyor. İki ay boyunca kimse bilmedi; Selin yalnızca ıhlamur yerine nane limon içmeye başladı ve annen bunu “düğün stresi” diye not etti. Yarın yokuşta söyleyecek. Sen bugün masaları sayarken Selin’in nerede duracağını da hesaplıyorsun.', 'selin_sir'],
      [N, 'İki ay önce Selin’le fırında bir ekmek yoğurmuştunuz; kenarı yanıktı. Selin bu sabah o ekmeğin bir dilimini kurutup buzdolabına mıknatısla asmış: “Uğur.” Annen ona dokunmuyor; bu evde artık uğurlar da tarihli.', 'selin_firin'],
      [N, 'Yokuş uyanıyor. Berber kepengini açıp kapının önüne iki sandalye çıkarıyor, bakkal dün geceden beri yüzüncü gazoz kasasını diziyor, kahvenin emeklileri tavla tahtalarını kapatıp kollarını sıvıyor. Karşı evin teyzesi Hayriye Hanım penceresinden bir tencere sarmanın kapağını kaldırıp kokluyor.'],
      [N, 'Anneannenin bahçe parmaklığında hâlâ o kâğıt asılı: SATILIK DEĞİL. Yağmurda iki kez ıslanmış, iki kez yeniden yazılmış. Bu sabah üçüncü kez yazılmış ve harflerin hiçbiri ters değil; ilerleme bu.'],
      [N, 'Erik ağacı meyve vermiş; küçük, yeşil, ekşi erikler dallardan sarkıyor. Kovadaki yuva boşalmış, yavrular uçmuş. Anneannen sabah kovaya bir avuç erik koymuş: “Kuşlar dönerse. Ya da çocuklar.”'],
      [N, 'Rıza Usta yokuşun ortasında, beyaz önlüğüyle bir masanın başında, önünde kırk tepsi: yarının düğün ekmekleri, susamlı, yuvarlak, ortası kalp biçiminde oyulmuş. Defne’nin fikri. Rıza Usta bir zamanlar “Ekmek kalp olmaz” demişti; şimdi kırk tepsi kalp yapıyor ve şikâyet etmiyor.'],
      [N, 'Baban yokuşun dibinde; eli iyileşmiş, avucunda bir harita gibi pembe, yeni bir deri var. Kemal Bey’le kamyonetin kasasının iki ucundan bir masa tutuyorlar. Masa dengesiz; biri yukarı kaldırıyor, öbürü aşağı, ve iki adam bir masa yüzünden atışıyor. On iki yıllık alışkanlık kolay ölmez.'],
      [N, 'Kemal Bey ile babanın çayı artık her sabah dörtte, fırında içiliyor; iki aydır. Rıza Usta onlara ayrı bir tabure ayırmış. Tek tabure, iki adam; sırayla oturuyorlar.', 'oy_kemal'],
      [N, 'Annen bir masanın üstüne çıkmış, ip ışıklarını erik ağacından yokuşun aşağısındaki ilk elektrik direğine kadar germeye uğraşıyor. Sevim Hanım masanın dibinde ipin öbür ucunu tutuyor; telefonu cebinde, çubuğu evde. Sevim Hanım iki aydır yayın yapmıyor, yalnızca bakıyor; yoksunluk belirtileri hafif.'],
      [N, 'Annenin çantası masanın kenarında, fermuarı açık, içinden cam bezi değil bir rulo bant görünüyor. Annen bugün bir şey silmeyecek; ışıkları, örtüleri, isim kartlarını yapıştıracak. İki aydır annen silmeyi bıraktı, tutturmaya başladı.'],
      [N, 'Arda sandalye yığınının tepesinden “Anne, ışık çarpık” diye sesleniyor. Annen “Çarpık değil, yokuş” diyor. “Yokuşta ışık da yokuş olur.” Defne gülüyor, Sevim Hanım gülüyor. Annen gülmüyor, ama ipi bir parmak daha geriyor.'],
      [N, 'Elli iki masa, yüz on dört metre yokuş; Muhtar Şükrü Bey’in hesabına göre iki buçuk metrede bir masa. Taşımak için iki aile, bir apartman ve koca bir mahalle var. Tablonun ilk satırı: Masalar. Kim taşıyacak?'],
      [N, 'Muhtar Şükrü Bey yokuşun başında, kasketiyle, belediyeden aldığı izin kâğıdını yüksek sesle okuyor; artık harf harf değil, akıcı: “Yol bir gün süreyle trafiğe kapatılmıştır.” Sonra kâğıdı katlayıp kasketinin içine koyuyor; kursun belgesi de orada duruyor. Kasket, Şükrü Bey’in arşivi.'],
      [N, 'Herkes sana bakıyor: dengesiz masanın iki ucunda baban ile Kemal Bey, kamyonetin kasasında Onur ile Ege, bir sandalye yığınının tepesinde Arda ile Defne ve kollarını sıvamış mahalle emeklileri. Bir ordu, bir general bekliyor. Ne diyeceksin?']],
      ipucu: 'Elli iki masanın nasıl taşınacağı bir düğünün nasıl kurulacağını söyler. Aileleri karıştırmak, ayrı tutmak ya da mahalleye bırakmak; yarın akşam bu yokuşta kim kimin yanında oturacak?',
      choices: [
        { t: '“Karışık takımlar. Her masayı bir Karaca ve bir Kaya ya da Aydın taşıyacak.”', to: 'i1', set: 'takim_karisik', guven: { selin: +1 }, toast: 'Baban ile Kemal Bey masayı aynı anda kaldırdı.' },
        { t: '“Dünürler takımı. Babam ve Onur’un babası, annem ve Sevim Hanım.”', to: 'i1', set: 'takim_dunur', toast: 'Sevim Hanım ipi bıraktı. Annen masadan indi.' },
        { t: '“Mahalle taşısın. Biz ışıkları asalım.”', to: 'i1', set: 'takim_mahalle', toast: 'Berber önlüğünü çıkardı. Kahve boşaldı.' }] },

    i1: { set: 'kuzguncuk', on: ['ege'], lines: [
      [N, 'Karışık takımlar. Baban ile Kemal Bey dengesiz masayı aynı anda kaldırınca masa dengeleniyor. Arda Onur’la, Defne annenle, Sevim Hanım Necla Abla’yla eşleşiyor. Turgut Dayı Rıza Usta’yla; Rıza Usta masayı tek başına taşıyor, Turgut Dayı yanında yürüyor. Yokuşta iki ailenin elleri birbirine karışıyor.', 'takim_karisik'],
      [N, 'Dünürler takımı. Baban ile Onur’un babası bir masayı hiç konuşmadan, aynı adımla taşıyor; iki sessiz adam, bir mükemmel uyum. Annen ile Sevim Hanım bir masanın iki ucunda; her on adımda birbirine “Dikkat!” diyor ve her on adımda gülüyorlar. Dünürler iki ayda arkadaş oldu.', 'takim_dunur'],
      [N, 'Mahalle taşıyor. Berber önlüğünü çıkarıyor, kahvenin emeklileri masaları ikişer ikişer yokuşa diziyor, bakkal bir sandalye yığınını sırtlanıyor. Hayriye Hanım penceresinden yönetiyor: “Sola! Sola dedim!” Siz ışıkları asıyorsunuz. Kuzguncuk bir düğünü kendi elleriyle kuruyor.', 'takim_mahalle'],
      [N, 'Öğleye doğru masalar yerinde: elli iki masa, yüz on dört metre, en tepede anneannenin bahçe kapısı, en dipte iskele. Masalarda Hayriye Hanım’ın kızlarından ödünç alınmış beyaz örtüler var; her birinin köşesinde başka bir el işi, hiçbiri birbirine benzemiyor.'],
      [N, 'Necla Abla bileziklerini çıkarıp bir tabağa koymuş, yokuşun ortasında bir masa örtüsünün köşesini dikiyor: “Söküktü. Düğünde sökük örtü olmaz.” Gazinonun tadilatı bitmiş, ama yarın kapalı olacak: “Herkes burada. Gazino kime açılsın?”'],
      [N, 'Apartmanın emekli öğretmeni Nebahat Hanım Moda’dan gelmiş, elinde bir defter; tutanak tutacak. Kimse istemedi, tabii ki. Yokuşun başında oturup gelenleri yazıyor: “Saat on iki. Berber geldi. Bakkal gazoz getirdi. Kedi Paşa da burada.” Paşa gerçekten burada; Hasan Efendi getirmiş.'],
      [N, 'Ege yokuşun tepesinde, anneannenin bahçe duvarına iki büyük hoparlör, bir ses masası ve kablolar kuruyor. Arda kabloları yokuşun aşağısına seriyor. Ege bir kabloyu bağlarken telefonu cebinde titriyor, ama bakmıyor; iki aydır o telefon her gün aynı saatte titriyor.'],
      [N, 'Ses masasının yanında Kemal Bey’in teybi duruyor; Ege onu da bağlamış. “Kaset çalacağım” diyor. “Bir tane. Gece yarısına doğru. Ne olduğunu sorma.” Arda tabii ki soruyor; Ege tabii ki söylemiyor.'],
      [N, 'Berlin: yeni bir stüdyo, kendi albümü, başlangıcı yarın. Uçak bu gece on biri yirmi geçe. Ege kimseye bir şey söylemedi, ama Sevim Hanım’ın çantası bin iki yüz kişiye söyledi. Bütün yokuş biliyor ve kimse sormuyor; Kuzguncuk ne zaman susacağını bilir.'],
      [N, 'Ege iki aydır anneannenin alt katında yaşıyor; kirası Turgut Dayı’nın borcuna gidiyor. Gitarı sedirde, kasetleri sandıkta. Berlin’e giderse alt kat yeniden çarşaflanacak.', 'borc_ege_kira'],
      [N, 'İki ay önce alt katta sedirin öbür ucuna, yanına geçmiştin ve Ege başını başına yaslamıştı. O günden beri her akşam alt kattan bir şarkı yükseliyor ve anneannen merdivenin başında dinliyor.', 'ege_yakin'],
      [N, 'İki ay önce Ege bir duvarın üstünde sana bir soru sormuştu ve sen tek kelime söylemiştin: kal. Ege kaldı. Şimdi bir uçak, bir stüdyo ve bir albüm o kelimenin önünde duruyor.', 'ege_kal_de'],
      [N, 'Ege kabloyu bağlayıp duvardan iniyor ve elindeki test kaydının düğmesine basıyor. Hoparlörden bütün yokuşa bir gitar sesi yayılıyor: Görüldü’nün ilk notaları. Yokuştaki herkes bir an duruyor. Ege düğmeye bir daha basıp susturuyor.'],
      ['ege', 'Uçak on biri yirmi geçe. Bu gece. Gidersem yarın akşam Berlin’de bir stüdyonun anahtarını alırım. Kalırsam yarın akşam bu yokuşta bir ablanın düğününde müzik çalarım. İkisi de benim işim. İkisi de benim şarkım.'],
      [N, 'Ege kulaklığını çıkarıp ses masasının üstüne koyuyor. Kulak yastığında kaset çıkartmasının yerinde artık yalnızca yapışkanın bıraktığı ince bir çerçeve var. Ege izi başparmağıyla siliyor; silinmiyor. Bazı izler inatçıdır.'],
      [N, 'Sevim Hanım yokuşun ortasından oğluna bakıyor ve hiçbir şey söylemiyor; iki aydır bir şey söylemiyor. Bu sefer kararı annesi değil, bir yokuş verecek. Sevim Hanım bunu kabul etmiş, ama elleri önlüğünde, sıkı sıkı.'],
      [N, 'Ege kablonun ucunu elinde çeviriyor ve sana değil, yokuşun dibindeki iskeleye bakıyor: “Bu sefer bir kelime istemiyorum. Bu sefer bir fikir istiyorum. Senin fikrin.” Ne diyeceksin?']],
      ipucu: 'Bir uçak bu gece kalkacak. Ege’ye gitmesini, kalmasını söyleyebilir ya da kararı ona bırakabilirsin. Hangisini seçersen, yarın akşam yokuşun tepesinde kimin müzik çalacağı değişir.',
      choices: [
        { t: '“Git. Kendi albümün. Bu sefer biri sana gitme demeyecek. Ben diyeceğim: git.”', to: 'i2', set: 'berlin_git', toast: 'Ege kabloyu bıraktı. Sonra yine aldı.' },
        { t: '“Kal. Yarın burada çal. Albüm de bekler.”', to: 'i2', set: 'berlin_kal', guven: { ege: +1 }, toast: 'Ege test düğmesine bastı. Görüldü bütün yokuşa çaldı.' },
        { t: '“Bu sefer sen karar ver, Ege. Ben her ikisinde de buradayım.”', to: 'i2', set: 'berlin_sen', toast: 'Ege uzun süre iskeleye baktı.' }] },

    i2: { set: 'kuzguncuk', on: ['alaz'], lines: [
      [N, '“Git.” Ege kabloyu bırakıp yine alıyor: “Bu sefer biri bana git diyor. Yedi yıl önce kimse bir şey demedi. Şimdi biri dedi.” Gülüyor; yüzünde bir hafiflik ve bir ağırlık, ikisi birden. “Gidersem müziği kim çalacak?” “Bir liste bırak” diyorsun. Ege başını sallıyor.', 'berlin_git'],
      [N, '“Kal.” Ege test düğmesine basıyor ve Görüldü bütün yokuşa çalıyor; bu sefer susturmuyor. Berber makasını havada durduruyor, Hayriye Hanım penceresinde tencereyi bırakıyor. Ege Berlin’e bir mesaj yazıp gönderiyor, sonra telefonu ters çevirip ses masasının üstüne bırakıyor.', 'berlin_kal'],
      [N, '“Sen karar ver.” Ege uzun süre iskeleye bakıyor: “Bu kötü bir cevap. Ama doğru bir cevap. Yedi yıl önce de bana bunu söylemen gerekiyordu: sen karar ver, Ege, ben oradayım.” Gülüyor: “Akşama kadar karar veririm. Uçak on biri yirmi geçe.”', 'berlin_sen'],
      [N, 'Yokuşun dibinde, iskelenin yanında, Alaz bir merdivenin tepesinde bir elektrik direğine ışıldak bağlıyor; gelin yokuşu inerken yüzüne düşecek ışık. Saatine bakıp hesaplıyor: altıyı on iki geçe güneş yokuşun ucundan batacak ve Selin tam o dakikada yokuşun ortasında olmalı.'],
      [N, 'Merdiveni Fethi Bey tutuyor; yetmişlerinde, gri takımıyla, elleri titrek ama merdiveni sıkı tutuyor. Alaz onu yardımcı olarak çağırmış. Fethi Bey yukarı bağırıyor: “Biraz sola oğlum! Gelinin yüzü sola döner! Annesi de sola dönerdi!”'],
      [N, 'Alaz’ın telefonu da cebinde: Kapadokya, bir kapak çekimi, bir dergi, bir balon, bir gün doğumu. Başlangıç yarın sabah beşte, uçak bu gece on biri kırk geçe; Ege’ninkinden yirmi dakika sonra. Bütün yokuş bunu da biliyor. Teşekkürler, Sevim Hanım’ın çantası.'],
      [N, 'İki ay önce sahilde Alaz’ın taşına oturmuştun ve Alaz limonu düşürmüştü. O günden beri her sabah fırının önünden geçip Rıza Usta’dan iki simit alıyor ve birini sana bırakıyor; simitlerin yanında her seferinde bir limon dilimi.', 'alaz_yakin'],
      [N, 'İki ay önce sahilde ikinizi telefonunla çekmiştin; Alaz’ın ilk kendi fotoğrafı, şaşkın ve ağzı açık. Alaz o fotoğrafı bastırıp cüzdanına, annesinin bantlı fotoğrafının yanına koymuş.', 'alaz_kare'],
      [N, 'Alaz merdivenden inip ellerini pantolonuna siliyor; boynunda iki makine, büyüğü ve küçüğü. Seni görünce küçük makineyle bir kare çekiyor, kâğıt çıkıyor ve bu sefer sana vermiyor, kendi cebine koyuyor. Sekizinci.'],
      [N, 'İki ay önce yedi fotoğrafı arkalarında birer kelimeyle sana vermişti. Şimdi sırtını sana dönüp bu sekizincinin arkasına kalemle bir şey yazıyor. Ne yazdığını göremiyorsun; kısa bir kelime.'],
      ['alaz', 'Kapadokya. Bir kapak. Benim adım bir derginin kapağının köşesinde, küçük harflerle. Annem görse bankadan istifa ettiğimi komşulara söylerdi. İlk kez. Ama yarın burada bir gelin yokuşu inecek ve güneş tam arkasından batacak. Bu kareyi yüz yıl ararsın.'],
      [N, 'Alaz cüzdanını çıkarıyor; bantlı fotoğraf hâlâ orada, annesinin yanındaki bantla. “O boşluğa bir düğün koyacaktım” diyor. “Mutlu bir düğün. Benim çektiğim. Bir kapak o boşluğa sığmaz. Bir yokuş sığar mı, bilmiyorum.”'],
      [N, 'Alaz ışıldağın kablosunu sarıyor: “Fethi Abi’yi aradım, benim yerime çekebilir mi diye. Elleri titriyor ama gözü hâlâ iyi. ‘Çekerim’ dedi. ‘Ama bu düğünü sen çekmelisin oğlum. Ben gelinin anne babasını çektim. Sen gelinin kardeşine bakıyorsun.’”'],
      [N, 'Alaz bunu söylerken önce ışıldağa, sonra sana bakıyor: “Ne yapayım? Fotoğrafçı olarak değil. Ben olarak soruyorum.” Ne diyeceksin?']],
      ipucu: 'Bir kapak, bir düğün, bir uçak. Alaz’a gitmesini, kalmasını söyleyebilir ya da kararı ona bırakabilirsin. Yarın yokuşun dibindeki ışıldağı kim yakacak, bu karara bağlı.',
      choices: [
        { t: '“Kapağı çek. Annen görsün. Düğünü Fethi Bey çeker.”', to: 'i3', set: 'kapak_git', toast: 'Alaz ışıldağın kablosunu bıraktı. Gülümsedi.' },
        { t: '“Düğünü çek. O kareyi kimse senin gibi çekemez.”', to: 'i3', set: 'kapak_kal', guven: { alaz: +1 }, toast: 'Alaz ışıldağı bir kez yaktı. Sonra söndürdü. Deneme.' },
        { t: '“Sen karar ver. Ama hangisini seçersen seç, ben o kareye bakacağım.”', to: 'i3', set: 'kapak_sen', toast: 'Alaz sekizinci fotoğrafı cebinde bir kez bastırdı.' }] },

    i3: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, '“Kapağı çek.” Alaz ışıldağın kablosunu bırakıp gülümsüyor: “Annem bir dergi alacak. İlk kez. Rize’de bir bakkaldan.” Sonra ciddileşiyor: “Fethi Abi’ye söylerim. Ama ışıldağı ben bağladım. Saat altıyı on iki geçe yakın. Benim yerime.”', 'kapak_git'],
      [N, '“Düğünü çek.” Alaz ışıldağı bir kez yakıyor ve yokuşun dibi bir an gündüzden parlak oluyor; sonra söndürüyor: “Deneme.” Dergiye bir mesaj yazıp gönderiyor ve telefonu ışıldağın direğine yaslayıp bırakıyor: “Bir dahaki kapağa. Bir gün bir kapakta bu yokuş olur.”', 'kapak_kal'],
      [N, '“Sen karar ver.” Alaz cebindeki sekizinci fotoğrafa bir kez bastırıyor: “Ben ışık beklerim. Karar beklemeyi bilmem. Ama öğrenirim. Akşama kadar.” Merdivene yeniden tırmanıp ışıldağın açısını bir derece değiştiriyor, sonra bir derece geri alıyor.', 'kapak_sen'],
      [N, 'Öğleden sonra üç, anneannenin alt katı. Kepenkler açık: sedir, sandık, dikiş makinesi, soba, duvarda takvim. Masanın başında anneannen oturuyor; önünde mavi defterin yeni bir sayfası, elinde kalem, yanında kalemtıraş.'],
      [N, 'Anneannen yarın yokuşun tepesinde, bahçe kapısının önünde, mikrofonla konuşma yapacak. Ege mikrofonu ayarladı, Selin tabloya yazdı: “Anneanne konuşması. Süre: belirsiz.” Anneannen yavaş yavaş yazıyor; iki aydır her gün yazıyor ve artık harfleri ezberden değil, okuyarak yazıyor.'],
      [N, 'Sedirin üstünde Ege’nin gitarı, ya da yalnızca dedenin çarşafı; sandığın üstünde kasetler. Annenin gelinliğinden kalan danteli Melahat Hanım alıp duvağın kenarına dikmiş; dikiş makinesinin tablasında şimdi yalnızca ince bir iplik kalmış.'],
      [N, 'Kurs geçen çarşamba bitti. Anneannen sınıfın en yaşlısı olarak üstünde adı yazılı bir belge aldı ve onu sınıfın önünde, sesli, kendisi okudu. Şükrü Bey ağladı. Belge şimdi takvimin yanında asılı: kırk yıllık bir takvim ve iki haftalık bir belge, yan yana.'],
      [N, 'Anneannenin gözünde iki ay önceki bant yok, gözlüğü yeni ve dünyayı net görüyor. Ameliyattan sonra ilk gördüğü şey annenin yüzündeki kırışıklar olmuş. “Kızım yaşlanmış” demiş; annen önce gülmüş, sonra ağlamış.', 'ameliyat_simdi'],
      [N, 'Anneannen ameliyatı düğünden sonraya bıraktı, gözleri hâlâ bulanık. Kalemi kâğıda o kadar yakın tutuyor ki burnunun ucu neredeyse sayfaya değiyor. Ama yazıyor; harf harf.', 'ameliyat_sonra'],
      [N, 'Nikâh defterine adını yazdığı günden beri, Füsun Hanım beklemişti hani, anneannen her gün gruba büyük harflerle bir cümle yazıyor; Turgut Dayı’ya, annene, Arda’ya, sana.', 'yaz_bekle'],
      [N, 'Nikâh defterine adını yazıp yanına parmağını basmıştı; eski ve yeni yan yana. O günden beri mürekkep yastığını sandığa kaldırdı. “Emekli” diyor ona.', 'yaz_parmak'],
      [N, 'Defterin sayfasında üç satır, bir karalama, bir satır daha, yine bir karalama var. Anneannen kalemi bırakıp yeni gözlüğünün ya da eski bulanıklığının arkasından sana bakıyor.'],
      [N, 'Karalamaların altından birkaç kelime okunuyor: ZAFER. EV. ÇİVİ. KOVA. Bir de GÖRÜLDÜ. Anneannen bu kelimeyi nereden öğrendi, bilmiyorsun; belki her gece merdivenin başında dinlediği şarkıdan, belki de gruptan.'],
      ['anneanne', 'Yetmiş sekiz yaşındayım ve ilk kez bir şey yazıyorum ki bir kalabalık dinleyecek. Bir sayfa. Ne yazayım? Dedeni mi yazayım, evi mi yazayım, Selin’i mi? Hepsini yazarsam sabaha kadar sürer. Harflerim yavaş.'],
      [N, 'Anneannen defteri ve kalemi sana doğru itiyor, ama elini kalemin üstünden çekmiyor. Ne yapacaksın?']],
      ipucu: 'Anneannenin hayatındaki ilk konuşma bir kâğıda yazılıyor. Ona yardım etmek, onu yalnız bırakmak ya da kâğıdı bir kenara koymasını söylemek: yarın yokuşun tepesinde nasıl konuşacağını belirler.',
      choices: [
        { t: 'Yanına otur. “Sen söyle, ben yazayım. Sonra sen temize çek.”', to: 'i4', set: 'konusma_yardim', guven: { selin: +1 }, toast: 'Anneannen konuşmaya başladı. Sen yazdın. Sonra o yazdı.' },
        { t: '“Kendi kelimelerin, kendi harflerin. Ben dokunmuyorum.”', to: 'i4', set: 'konusma_kendi', toast: 'Anneannen kalemi aldı. Bir satır yazdı. Sonra bir tane daha.' },
        { t: '“Kâğıtsız konuş, anneanne. Kırk yıldır sesli mesaj atıyorsun.”', to: 'i4', set: 'konusma_kagitsiz', toast: 'Anneannen güldü. “Sesli mesaj. Doğru.”' }] },

    i4: { set: 'kuzguncuk_oda', on: ['anneanne', 'turgut'], lines: [
      [N, 'Anneannenin yanına oturuyorsun; anneannen konuşuyor, sen yazıyorsun: dede, ev, erik ağacı, kova, bir çivi, Selin’in doğduğu gece. Sonra anneannen kalemi alıp senin yazdıklarını kendi büyük, titrek ama düz harfleriyle temize çekiyor. Sayfa doluyor.', 'konusma_yardim'],
      [N, 'Dokunmuyorsun. Anneannen kalemi alıp bir satır, sonra bir satır daha yazıyor; sen yanında oturup erik ağacının penceredeki gölgesine bakıyorsun. Bir saat geçiyor ve anneannen kalemi bırakıyor. Sayfada yedi satır var; yedi satır, yetmiş sekiz yıl.', 'konusma_kendi'],
      [N, '“Kâğıtsız konuş.” Anneannen gülüyor: “Sesli mesaj. Doğru. Ben kırk yıl sesli mesaj attım, hepsini yanlış kişiye. Yarın bir kere doğru kişiye atacağım. Hepsine birden.” Defteri kapatıyor ama kalemi elinde tutuyor: “Yine de yazacağım. Cebime koyacağım. Unutursam bakarım.”', 'konusma_kagitsiz'],
      [N, 'Anneannen telefonunu alıyor; iki aydır kendine ait, Arda’nın kurduğu, yazıları kocaman bir telefonu var. Konuşmasının fotoğrafını çekip düzeltmen için sana yollayacak ve altına bir not yazıyor: “Torunum düzelt.”'],
      [N, 'Ekranda anneannenin sohbetleri büyük harflerle sıralı: en üstte Karacalar Resmi, hemen altında senin adın. İkisi alt alta, aynı büyüklükte, aynı yazı tipinde. Anneannenin parmağı ekranın üstünde bir an duruyor, sonra basıyor.'],
      [N, 'Gönderiyor ve bir saniye sonra yüzü değişiyor. Ekrana bakıyor, gözlüğünü düzeltiyor, yine bakıyor ve telefonu sana uzatıyor. Ekranda grubun adı: Karacalar Resmi, otuz dört kişi. Konuşmanın fotoğrafı ve altında: “TORUNUM DÜZELT.”'],
      [N, 'Anneannen kırk yıl isimleri okuyamadığı için yanlış kişiye sesli mesaj attı. İki aydır okuyabiliyor ve bugün, okuyarak, gözüyle görerek, yine yanlış gruba attı. Bu sefer okuyamadığından değil; heyecandan. Gelenek, okuma yazmadan güçlü çıktı.'],
      [N, 'Tikler maviye dönüyor: bir, beş, on, yirmi. Grup anneannenin konuşmasını, yarın akşam mikrofonda söyleyeceği şeyi okuyor. Anneannen ellerini yüzüne kapatıyor: “Ayıp oldu. Sürprizdi.”'],
      [N, 'Kapı açılıyor; elinde yarın için kırk mumun bulunduğu bir poşetle Turgut Dayı giriyor. Annesinin yüzünü, sonra telefonu görüyor, kendi telefonunu çıkarıp grubu açıyor ve okuyor. Okumayı bitirdiğinde gözleri dolu.'],
      [N, 'Fotoğraftaki konuşmanın ilk satırı büyük harflerle okunuyor: “BU YOKUŞU ZAFER İLE ÇIKTIM. ELLİ İKİ YIL ÖNCE. BİR GELİNLİKLE. AYAĞIMDA TERLİK VARDI.” Sonra bir karalama, sonra yine: “SELİN DE BU YOKUŞU İNECEK. AYAĞINDA SPOR AYAKKABI VAR. BEN BUNA GÜLMEDİM. BİRAZ GÜLDÜM.”'],
      [N, 'Anneannen ellerini yüzünden indirmiyor. Grup susuyor; otuz dört kişi bir konuşmayı okudu ve kimse ne yazacağını bilmiyor. Senin telefonun titriyor; annen özelden yazıyor: “Ne yapalım?” Ne yapacaksın?']],
      ipucu: 'Anneannenin sürprizi bir grupta açıldı. Herkesin “okumadık” demesini isteyebilir, okunduğunu ve güzel olduğunu söyletebilir ya da yalnızca onun yanında durabilirsin. Yarınki konuşma bu cevabı hatırlayacak.',
      choices: [
        { t: 'Gruba yaz: “Kimse okumadı. Değil mi?” Herkes “Okumadım” yazsın.', to: 'i5', set: 'okumadim', guven: { selin: +1 }, toast: 'Otuz dört kez “Okumadım.”' },
        { t: 'Gruba yaz: “Okuduk. En güzel yanlış mesaj bu.”', to: 'i5', set: 'okudum_guzel', toast: 'Grupta otuz dört kalp.' },
        { t: 'Telefonu bırak. Anneannenin ellerini yüzünden indir.', to: 'i5', set: 'anneanne_teselli', toast: 'Anneannen ellerini bıraktı. Gülüyordu.' }] },

    i5: { set: 'kuzguncuk', on: ['turgut', 'baba', 'kemal', 'arda', 'defne'], lines: [
      [N, 'Gruba yazıyorsun: “Kimse okumadı. Değil mi?” Bir saniye sonra annen: “Okumadım.” Baban: “Okumadım.” Sonra Selin, Arda, Nurten Teyze, Turgut Dayı, kuzenler; otuz dört kez “Okumadım.” Anneannen ekrana bakıp kahkahayı basıyor: “Yalancılar. Hepiniz.” Ama mutlu; bu, ailenin tarihindeki en organize yalan.', 'okumadim'],
      [N, 'Gruba yazıyorsun: “Okuduk. En güzel yanlış mesaj bu.” Grup otuz dört kalple doluyor. Nurten Teyze: “Saniye abla, ben ağladım.” Annen: “Ben de.” Baban tek parmakla: “Ben de.” Anneannen ekrana bakıp “Yarın yine okuyacağım” diyor. “Bir kere daha ağlasınlar.”', 'okudum_guzel'],
      [N, 'Telefonu bırakıp anneannenin ellerini yüzünden indiriyorsun; meğer ağlamıyormuş, gülüyormuş. “Ayıp oldu” diyor gülerek, “ama iyi oldu. Yarın ağlamazlar. Bugün ağladılar.” Telefonun ekranı titreyip duruyor; anneannen ona bakmıyor bile.', 'anneanne_teselli'],
      [N, 'Turgut Dayı annesinin yanına oturup poşetteki kırk mumu masaya diziyor. Sonra sana dönüyor: “Bir şey isteyeceğim. Yarın, konuşmadan sonra, ben de mikrofonda bir şey söylemek istiyorum. Bu evi satmaya çalıştığım için. Herkese.”'],
      [N, 'Turgut Dayı’nın borcu iki aydır ailece, taksit taksit ödeniyor: babanın fırınının ilk kârı, Kemal Bey’in un parası, annenin altınları. Dayı her ay taksidin dekontunu gruba atıyor ve altına yazıyor: “Teşekkür ederim.” Her ay, hiç atlamadan.', 'borc_aile'],
      [N, 'Turgut Dayı’nın borcuna iki aydır Ege’nin kirası gidiyor. Ege kirayı her ayın birinde, sabah dokuzda, nakit olarak anneannenin eline veriyor; anneannen de sayıyor. Artık sayabiliyor.', 'borc_ege_kira'],
      [N, 'Turgut Dayı bir ay önce evini kaybetti. Şimdi anneannenin üst katında, Selin’in eskiden yattığı odada, asansörsüz yaşıyor. Her sabah annesine çay demliyor: elli iki yaşında bir oğul, yetmiş sekiz yaşında bir anneye.', 'borc_dayi'],
      [N, 'Turgut Dayı mumları sayarken eli titriyor. Neden kırk? “Babam bu bahçede kırk yıl mum yaktı” diyor. “Her bayram. Ben unutmuştum.”'],
      [N, 'Turgut Dayı mumlardan birini çakmağıyla yakıp alt katın pencere pervazına koyuyor. Mum titriyor. Kırk yıl önce bu pervazda dedenin mumları yanarmış, Turgut Dayı on yaşındayken. Anneannen mumun ışığını görüp gözlerini kapatıyor.'],
      [N, 'Anneannen oğluna bakıyor: “Sen benim oğlumsun. Evimi satmaya çalıştın. Ben de seni bir kere okul gezisine göndermedim, param yoktu diye. Ödeştik mi?” Turgut Dayı ağlarken gülüyor.'],
      [N, 'Turgut Dayı’nın özrü yarın, anneannenin konuşmasından sonra, mikrofonda olacak; bir düğünde bir özür. Ya da hiç. Ne diyeceksin?']],
      ipucu: 'Bir dayı bir mikrofon istiyor. Ona izin vermek, vermemek ya da sözlerini önceden yazdırmak; yarın bir düğünde bir ailenin nasıl barışacağını değiştirir.',
      choices: [
        { t: '“Konuş dayı. Mikrofon senin.”', to: 'i5b', set: 'turgut_konus', toast: 'Turgut Dayı mumları yeniden saydı. Kırk.' },
        { t: '“Yarın değil, dayı. Bu gece. Annene. Baş başa.”', to: 'i5b', set: 'turgut_sus', guven: { selin: +1 }, toast: 'Turgut Dayı annesinin elini tuttu.' },
        { t: '“Konuş ama önce yaz. Anneannemin defterine.”', to: 'i5b', set: 'turgut_yaz', toast: 'Anneannen mavi defteri oğluna uzattı.' }] },

    i5b: { set: 'kuzguncuk', on: ['sevim', 'anne'], lines: [
      [N, '“Konuş dayı.” Turgut Dayı mumları yeniden sayıyor; kırk. “Yarın” diyor. “Anneannenden sonra. Kısa. Belki uzun.” Kravatını gevşetiyor, bir şey hatırlayıp yeniden sıkıyor.', 'turgut_konus'],
      [N, '“Bu gece. Annene.” Turgut Dayı annesinin elini tutuyor ve sen odadan çıkıyorsun. Kapının ardından bir süre ses gelmiyor. Sonra anneannenin sesi, “Turgut,” sonra dayının sesi, sonra ikisinin birden; ağlama mı gülme mi, merdivende ayırt edemiyorsun.', 'turgut_sus'],
      [N, '“Önce yaz.” Anneannen mavi defteri oğluna uzatıyor. Turgut Dayı bir satır yazıp siliyor, bir satır daha yazıyor. Anneannen omzunun üstünden bakıyor: “Ö’nün noktalarını unutma.” Turgut Dayı gülüyor: “Anne, sen bana yazım mı öğretiyorsun?” “Evet. Sırası geldi.”', 'turgut_yaz'],
      [N, 'Akşamüstü yokuşun ortasında bir masanın başında Sevim Hanım oturuyor; önünde telefonu, çubuğu ve bir bardak nane limon. İki aydır yayın yapmıyor. Telefonu ekranı aşağı bakacak şekilde masaya koymuş, ama eli telefonun üstünden bir an bile kalkmıyor.'],
      [N, 'Annen yanında: iki dünür, tek masa. Annen Sevim Hanım’ın eline bakıyor, sonra sana el sallıyor: “Gel. Sevim Hanım bir şey soracak. Bana sormaya çekiniyor. Sana sorsun.”'],
      [N, 'Sevim Hanım nane limonunu karıştırıyor; kaşık bardağın kenarına iki kez, cesaret toplar gibi çarpıyor.'],
      ['sevim', 'Yarın. Düğün. Bir yayın yapabilir miyim? Bir tane. Kısa. Ben yüz on dört kişiye söz verdim, iki ay önce, bir oğlum düğünde müzik çalacak, görün diye. Bir de Rize’de bir kadın var; Alaz’ın annesi. Bana yazdı. Oğlunun çektiği bir düğünü görmek istiyormuş. Hiç görmemiş.'],
      [N, 'Sevim Hanım’ın sesi titriyor. Çantasının kırk dakikalık kazası iki ay önce iki adama iki teklif getirmişti ve Sevim Hanım o geceden beri kendini suçluyor. Annen bunu biliyor; Sevim Hanım her sabah annene sesli mesaj atıyor ve annen hepsini dinliyor.'],
      [N, 'Selin’in tablosunda bir satır var: “Canlı yayın. Durum: kesinlikle hayır.” Satır kırmızı, altı üç kez çizili. Ama tablo artık senin elinde; ya da Selin bu gece tablosunu kapattı.'],
      ['anne', 'Ben bir şey demiyorum. Ben yöneticiyim ama bu benim grubum değil. Bu Selin’in düğünü. Selin uyuyor. Sen karar ver.'],
      [N, 'Sevim Hanım telefonunu çeviriyor. Ekranda Rize’den bir mesaj var: “Sevim Hanım, oğlum hiç kendini çekmez. Başkalarının düğününü çeker. Bir kere de bir düğünün içinde olsun, görmek istiyorum.” Altında bir fotoğraf: bantlı bir gelin fotoğrafı. Ne diyeceksin?']],
      ipucu: 'Bir anne bir yayın istiyor; bir başka anne bir oğlu görmek istiyor. Yayına izin vermek, vermemek ya da yalnızca birkaç kişiye açmak: yarın kimlerin bu yokuşu uzaktan izleyeceğini belirler.',
      choices: [
        { t: '“Yapın, Sevim Hanım. Ama çubuksuz.”', to: 'i6', set: 'yayin_evet', toast: 'Sevim Hanım çubuğu yere bıraktı. Ayağıyla itti.' },
        { t: '“Yarın yayın yok. Bir video çekin, sonra yollayın.”', to: 'i6', set: 'yayin_hayir', guven: { selin: +1 }, toast: 'Sevim Hanım başını salladı. Rahatladı bile.' },
        { t: '“Sadece iki kişiye. Rize’ye ve... gerekirse Berlin’e.”', to: 'i6', set: 'yayin_ozel', guven: { alaz: +1 }, toast: 'Sevim Hanım iki numarayı yeni bir gruba ekledi.' }] },

    i6: { set: 'kuzguncuk', mood: 'gece', on: ['baba', 'kemal', 'arda', 'defne'], lines: [
      [N, 'Akşam olunca yokuşun ışıkları yanıyor; annenin gerdiği ip ışıkları erik ağacından iskeleye kadar uzanıyor. Elli iki masa, beyaz örtüler, kırk mum. Yokuş bir gelin, bir müzik, bir kalabalık bekliyor. Bu gece yalnızca hazırlık; kına yok, Selin istemedi.'],
      [N, 'Sevim Hanım’a çubuksuz izin vermiştin. Sevim Hanım çubuğu bir masanın altına itmiş, kimse almasın diye üstüne bir sandalye koymuş. Telefonu cebinde; yarın onu bir yayıncı gibi değil, bir anne gibi tutacak.', 'yayin_evet'],
      [N, 'Yarın yayın yok. Sevim Hanım Arda’dan yardım isteyip telefonundaki canlı yayın düğmesini kapattırmış; Arda düğmeyi kapatıp üstüne bir şifre koymuş ve şifreyi kimseye söylemiyor. Arda artık ailenin siber güvenlik birimi.', 'yayin_hayir'],
      [N, 'Sevim Hanım iki kişilik yeni bir grup kurdu: Rize’deki bir kadın ve Berlin’deki bir patron. Grubun adı “Uzaktan Düğün.” İlk mesaj: “Yarın altıyı on iki geçe. Kaçırmayın.”', 'yayin_ozel'],
      [N, 'Baban ile Kemal Bey yokuşun ortasında bir masada oturuyor; önlerinde iki çay ve bir tepsi Rıza Usta çöreği. Baban sana el sallıyor: “Gel. Bir şey konuşacağız. Kemal ile.”'],
      [N, 'Masanın ortasında Kemal Bey’in balkonundan getirdiği bir sardunya saksısı var; “Bir masa süslü olsun” demiş. Saksının altında yepyeni bir altlık duruyor. On iki yıllık savaşın sonu bir saksı altlığı; tarih kitapları bunu yazmaz.'],
      [N, 'Bir masa ötede Arda ile Defne el ele oturuyor; apartman toplantısından beri kimse saklamıyor. Kemal Bey kızının elinin nerede olduğunu biliyor, baban da oğlununkinin. İki baba iki aydır bunu her sabah dörtte, fırında konuşuyor.'],
      [N, 'Apartman toplantısında Arda’yı ayağa kaldıran sendin. Arda o geceden sonra sana bir hafta konuşmadı, sonra bir sabah kapının önüne bir plak bıraktı. Kapağında: “Teşekkürler. Ama bir daha yapma.”', 'gurultu_arda'],
      [N, 'Fırını bir ay Arda ile Defne açtı ve baban iyileşince de bırakmadılar. Şimdi her sabah dörtte üç kişi: baban, Arda ve Defne. Kemal Bey dörtte un getiriyor, Rıza Usta beşte çay demlemeye geliyor.', 'firin_arda'],
      [N, 'Fırını bir ay sen açtın, her sabah dörtte. Baban iyileşince yanına geçti; şimdi ikiniz açıyorsunuz. Kemal Bey dörtte un getiriyor. Baban artık hamura kızmıyor; sen bazen kızıyorsun ve hamur oturuyor. Rıza Usta gülüyor.', 'firin_ac'],
      ['kemal', 'Nihat ile karar verdik. Arda ile Defne’ye bir söz keselim. Yarın. Düğünde. Ama yarın Selin’in günü. Belki bu gece. Burada. Bu masada. Ya da hiç; çocuklar karar versin. Sen ne dersin? Sen bu apartmanın en çok şey bilen insanısın.'],
      ['baba', 'Ben senin annenle bir yanlış mektupla evlendim. Kemal de karısıyla bir kasetle. Biz bu işi hep yan yollardan yaptık. Bu çocuklar en azından kalorifer borusuyla, açık açık. Bu bizden iyi.'],
      [N, 'Kemal Bey çayından bir yudum alıp başını sallıyor: “Kaseti hâlâ saklıyor. Karım. Kırk yıl. Bir yaz boyu doldurdum. Bütün kasetler aynı şarkıyla bitiyordu. O şarkıyı bilmiyordu. Ben yazmıştım.” Baban Kemal Bey’e bakıyor; bunu ilk kez duyuyor.'],
      [N, 'Arda masadan sana bakıyor ve gözleri bir şey söylüyor: yardım et. Ya da: karışma. Ya da ikisi birden. Defne Arda’nın elini sıkıyor. Ne diyeceksin?']],
      ipucu: 'İki baba iki gence bir söz kesmek istiyor. Bunun zamanını sen söyleyebilirsin; ama asıl karar kimin, onu da hatırlatabilirsin.',
      choices: [
        { t: '“Bu gece. Burada. Yokuş şahit olsun.”', to: 'i7', set: 'soz_bugece', toast: 'Kemal Bey şapkasını çıkardı. Baban bıyığını sıvazladı.' },
        { t: '“Yarın, düğünün sonunda. Selin’in gününden sonra.”', to: 'i7', set: 'soz_yarin', guven: { selin: +1 }, toast: 'Arda sana başını salladı. Rahatladı.' },
        { t: '“Hiç. Onlar karar versin. Söz bizim değil.”', to: 'i7', set: 'soz_yok', toast: 'Defne sana bir kalp yaptı. Parmaklarıyla.' }] },

    i7: { set: 'kuzguncuk', mood: 'gece', on: ['selin'], lines: [
      [N, '“Bu gece. Burada.” Kemal Bey şapkasını çıkarıyor, baban bıyığını sıvazlıyor, Rıza Usta bir tepsi çörek getiriyor. Kemal Bey Arda’ya, baban Defne’ye bakıyor; yanlış çocuğa. Fark edip yer değiştiriyorlar ve yokuş gülüyor. İki baba iki gence birer çörek uzatıyor; söz bu, yüzük yok. Defne çöreği ısırıp “Söz” diyor, Arda “Söz” diyor ve masaya üç kez vuruyor.', 'soz_bugece'],
      [N, '“Yarın, düğünün sonunda.” Arda başını sallayıp rahatlıyor. Kemal Bey “Akıllı” diyor. “Bu çocuk akıllı. Karacaların akıllısı.” Baban “Hangisi?” diye soruyor. Kemal Bey sana, baban Arda’ya bakıyor; ikisi de haklı.', 'soz_yarin'],
      [N, '“Hiç. Onlar karar versin.” Defne parmaklarıyla sana bir kalp yapıyor, Arda bir şey yerine oturmuş gibi “Teşekkürler” diyor. Kemal Bey ile baban birbirine bakıp omuz silkiyor. “Bizim zamanımızda” diye başlıyor Kemal Bey. “Bizim zamanımızda kavga ederdik” diye bitiriyor baban. İkisi de gülüyor.', 'soz_yok'],
      [N, 'Gece on. Selin anneannenin bahçesinde, erik ağacının altında bir minderde oturuyor. Yarın giyeceği gelinlik yukarıda, Turgut Dayı’nın odasında asılı; Melahat Hanım dün getirdi. Selin’in elinde nane limon, ayaklarında yarın giyeceği beyaz spor ayakkabılar; alışmak için.'],
      [N, 'Onur yokuşun dibinde, Sevim Hanım’ın evine gitti; gelin ile damat düğünden önceki gece birbirini görmez. Selin bu kurala tablosunda yer vermemişti, annen vermiş. Onur her yarım saatte bir Selin’e mesaj atıyor ve Selin her birini okuyup telefonu göğsüne bastırıyor.'],
      [N, 'Selin’in yanındaki minderde Gizem uyuyor; elinde yarının buketi için bir kurdele. Gizem kurdeleyi bağlarken uyuyakalmış ve kurdele yarım fiyonk olarak kalmış.'],
      [N, 'Yukarıda, Turgut Dayı’nın penceresinden gelinliğin askısı görünüyor; rüzgârda hafifçe dönüyor. Duvağın kenarındaki dantel ip ışıklarını yakalayıp bir an parlıyor; otuz iki yıl önceki bir gelinliğin artakalanı, yarın bir başkasının yüzünün kenarında olacak.'],
      [N, 'Selin hamile olduğunu söylediği akşamdan beri ona bir şey sormadın. Selin şimdi bardağını iki eliyle tutuyor ve karnına değil, kovaya bakıyor; yavrular uçmuş, yuva boş. “Bir yuva boşalınca” diyor, “bir başkası dolar.”', 'selin_sir'],
      [N, 'Selin sana bakıyor; gözleri yorgun, mutlu ve korkmuş, hepsi birden. “Yarın her şey bitecek” diyor. “Ya da başlayacak. Bilmiyorum.” Bardağını bırakıp dizlerini kucaklıyor.'],
      ['selin', 'Bugün tablo sendeydi. Hiç açmadım. Biliyor musun, hayatımda ilk kez bir günü tablosuz geçirdim. Masalar yine dizildi. Işıklar yine yandı. Kimse ölmedi. Ben bunu otuz bir yıl bilmeden yaşamışım.'],
      [N, 'Selin gözlerini kapatıp erik dallarının arasından gökyüzüne bakıyor. Yokuştan aşağıdan, masaların arasından, Hayriye Hanım’ın sesi geliyor: “Sarmalar hazır! Limon az!” Selin gülüyor: “Annem söylemiş. Limon az. Annem her şeye karışıyor. İyi ki karışıyor.”'],
      [N, 'Çantanda iki aydır taşıdığın bir şey var: Melahat Hanım’ın çekmecesinden çıkan, annenin gelinlik kalıbı. “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Bir de anneannenin parmak izi. Düğün sabahı sürpriz olacaktı; ama bu gece de olabilir.', 'kalip_surpriz'],
      [N, 'Selin minderin üstünde sana yer açıyor. Ne yapacaksın?']],
      ipucu: 'Düğünden önceki gece bir ablanın yanında son kez kardeş olarak oturuyorsun. Ona bir hatıra, bir kehanet ya da bir çocukluk verebilirsin. Yarın sabah ilk ne hatırlayacağını sen seçiyorsun.',
      choices: [
        { t: 'Çantadan annenin gelinlik kalıbını çıkar, ver', to: 'i8', if: 'kalip_surpriz', set: 'selin_kalip', guven: { selin: +1 }, toast: 'Selin kalıbı açtı. “Bel iki parmak daralt.” Güldü.' },
        { t: '“Yarın her şey ters gidecek, abla. Ve güzel olacak. Bu ailede böyle.”', to: 'i8', set: 'selin_ters', guven: { selin: +1 }, toast: 'Selin bir kahkaha attı. Ağacın dalları titredi.' },
        { t: 'Yanına uzan. Çocukken yaptığınız gibi. Yıldız say.', to: 'i8', set: 'selin_uyku', guven: { selin: +1 }, toast: 'Selin on ikiye kadar saydı. Sonra sustu.' }] },

    i8: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Kalıbı çıkarıp veriyorsun. Selin açıp okuyor: “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Gülüyor: “Annem heyecanlanmış.” Kenardaki mavi parmak izine dokunuyor: “Anneannem.” Kalıbı yukarıda gelinliğin yanına asacak; yarın sabah üç kuşak aynı askıda olacak.', 'selin_kalip'],
      [N, '“Yarın her şey ters gidecek.” Selin öyle bir kahkaha atıyor ki erik dalları titriyor: “Tabloda ters giden her şeyin yanında bir yedek plan var. Ama yedek planlar da ters gidecek. Biliyorum. İlk kez bunu biliyorum ve korkmuyorum.” Nane limonu bitiriyor.', 'selin_ters'],
      [N, 'Minderin üstüne uzanıyorsun, Selin de yanına. Çocukken anneannenin bahçesinde yaptığınız gibi yıldız sayıyorsunuz. Selin on ikiye kadar sayıp susuyor; uyumuş, ayaklarında spor ayakkabılarla. Üstüne anneannenin şalını örtüyorsun.', 'selin_uyku'],
      [N, 'Gece on bir, yokuşun dibi, Kuzguncuk iskelesi. Fener yanıyor; iskelenin tahtaları, annenin buraya kadar gerdiği ip ışıklarının son halkasıyla aydınlanmış. Su sakin, karşıda Avrupa yakasının ışıkları.'],
      [N, 'Yokuştan iskeleye inerken masaların arasından geçiyorsun. Her masada peçeteye sarılı, kalp biçiminde bir ekmek ve her peçetenin üstünde bir ad var; Selin’in tablosundan, Arda yazmış. Senin adını gördüğün masada bir ad daha var, ama karanlıkta okuyamıyorsun.'],
      [N, 'On biri yirmi geçe bir uçak kalkacak, on biri kırk geçe bir başkası; ikisi de Kuzguncuk’tan bir saat uzaktaki havalimanından. Bu saatte burada olan biri o uçaklara binmeyecek demektir; burada olmayan biri binecek demektir.'],
      [N, 'Cebinde, yokuşta peçetenin üstünde adınla birlikte yazılan ve okuyamadığın o öbür ad var. Fenerin altında peçeteyi çıkarıyorsun: Arda’nın yazısı. Senin adının yanında bir boşluk ve bir soru işareti. Arda da bilmiyor; kimin yanında oturacağını sana bırakmış.'],
      [N, 'İskelenin tahtaları ayaklarının altında. Bu ay bu iskelede kaç kez oturduğunu sayamazsın: bayramın ilk akşamı, vedanın sonu, yokuşun dibi. Her seferinde yanında biri vardı. Bu gece kim olacak?'],
      [N, 'Ege’ye “Git” demiştin. Ege saat on gibi sırt çantası omzunda yokuştan aşağı indi ve ses masasına yarının bütün şarkılarının sıralı bir listesini bıraktı. Listenin en altında: “Görüldü. Sona.”', 'berlin_git'],
      [N, 'Ege’ye “Kal” demiştin. Ege Berlin’e bir mesaj yazdı ve telefonunu ses masasının üstüne ters koydu. Telefon hâlâ orada, ters; Ege ise nerede, bilmiyorsun.', 'berlin_kal'],
      [N, 'Ege’ye “Sen karar ver” demiştin ve akşama kadar karar verecekti. Akşam oldu; karar verdi mi, bilmiyorsun. Ses masasının üstünde bir kâğıt duruyor: “Akşam on bir. İskele. Bir şey söyleyeceğim.”', 'berlin_sen'],
      [N, 'Alaz’a “Kapağı çek” demiştin. Alaz ışıldağı Fethi Bey’e emanet edip akşamüstü gitti. Gitmeden ışıldağın direğine bir anlık fotoğraf iliştirdi: yokuş, boş, akşam ışığında. Arkasında: “Yarın altıyı on iki geçe. Benim yerime bak.”', 'kapak_git'],
      [N, 'Alaz’a “Düğünü çek” demiştin. Alaz dergiye bir mesaj yazıp telefonunu ışıldağın direğine yasladı; telefon hâlâ orada. Alaz ise nerede, bilmiyorsun.', 'kapak_kal'],
      [N, 'Alaz’a “Sen karar ver” demiştin ve akşama kadar karar verecekti. Işıldağın direğinde bir not duruyor: “İskele. On bir. Işık orada.”', 'kapak_sen'],
      [N, 'İskelenin ucunda, bir babanın üstünde biri oturuyor; kucağında dedenin gitarı, telleri karanlıkta parlıyor. Suya bakıyor.', '!berlin_git'],
      [N, 'İskelenin ucu boş; babanın üstünde yalnızca bir martı var. Ege şu an bir taksinin arka koltuğunda, havalimanı yolunda olmalı.', 'berlin_git'],
      [N, 'Fenerin altında biri duruyor; boynunda küçük makine, elinde sarı, yuvarlak bir şey çeviriyor. Bir limon.', '!kapak_git'],
      [N, 'Fenerin altı boş. Alaz şu an başka bir taksinin arka koltuğunda olmalı; yirmi dakika arayla, aynı yolda.', 'kapak_git'],
      [N, 'Gece yarısına bir saat var ve iskele seni bekliyor. Ne yapacaksın?']],
      ipucu: 'Gece yarısından önceki son saat. Kimin yanına gidersen, yarın düğünde ilk dans şarkısı çalarken onun nerede duracağını biliyor olacaksın.',
      choices: [
        { t: 'Gitarın olduğu tarafa. Ege’ye.', to: 'i9', if: '!berlin_git', set: 'gece_ege', guven: { ege: +1 }, toast: 'Gitarın teli bir kez titredi.' },
        { t: 'Fenerin altına. Alaz’a.', to: 'i9', if: '!kapak_git', set: 'gece_alaz', guven: { alaz: +1 }, toast: 'Fenerin ışığında bir limon parladı.' },
        { t: 'İskelenin başında dur. Kimseye gitme. Bu gece suya bak.', to: 'i9', set: 'gece_yalniz', toast: 'Su sakindi. Sen de.' }] },

    i9: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'İskelenin ucuna yürüyorsun ve gitarın bir teli titriyor: Ege. Uçağa binmemiş. “Berlin’e bir mesaj yazdım” diyor. “Albümü burada kaydedeceğim. Alt katta. Kırk yıllık bir takvimin önünde. Stüdyo kabul etti. Uzaktan.”', 'gece_ege'],
      [N, 'Ege gitara bir akor basıyor: “Görüldü. Yarın sona çalacaktım. Ama bu gece başa çalıyorum. Sana.” Çalıyor ve son kıtayı bu sefer sen söylüyorsun; iki aydır ezbere biliyorsun. İskelenin ışıkları suyun üstünde titriyor.', 'gece_ege'],
      [N, 'Fenerin altına yürüyorsun; ışığında bir limon parlıyor. Alaz, boynunda yalnızca küçük makine; uçağa binmemiş. “Dergiye yazdım” diyor. “Kapağı bir sonraki ay çekeceğim. Balonlar bekler. Güneş her sabah doğar. Ama bu yokuştan bir gelin bir kere iner.”', 'gece_alaz'],
      [N, 'Alaz küçük makineyi ters tutup kolunu uzatarak ikinizi çekiyor; dokuzuncu kare, bu sefer ikiniz birden. Kâğıdı dikkatle ortadan ikiye bölüp yarısını sana veriyor: “Bunu kimse bantlamasın. Yarın birleştiririz.”', 'gece_alaz'],
      [N, 'İskelenin başında duruyorsun ve kimseye gitmiyorsun; suya bakıyorsun. İskelede kim kaldıysa seni bir süre izliyor, sonra yokuşa doğru yürüyor. Yanından geçerken bir şey demiyor; yalnızca başını sallıyor.', 'gece_yalniz'],
      [N, 'Su sakin. Son vapur geçiyor ve dalgaları iskelenin altında konuşuyor. Bu ay herkes bir şey söyledi; yanlış gruba, doğru kişiye. Bu gece sen hiçbir şey söylemedin. Belki yarın.', 'gece_yalniz'],
      [N, 'Ege biraz sonra ses masasının başında Kemal Bey’in teybine bir kaset takıyor. Yokuşun tepesinden bütün mahalleye çok kısık bir şarkı yayılıyor, sonra susuyor; bir deneme. Ege sana bakmıyor. Ama şarkı Görüldü.', 'gece_ege'],
      [N, 'Ayrılırken Alaz limonu senin cebine koyuyor: “Elinde bir şey olsun. Yarın gelin yokuşu inerken ellerin titreyecek. Limonu sık.” Gülüp yokuştan yukarı çıkıyor ve ışıldağın direğine kadar bir kez dönüp bakıyor.', 'gece_alaz'],
      [N, 'Saat gece yarısını gösterdiği anda telefonun titriyor: Karacalar Resmi, anneanne, yazılı ve büyük harflerle: “DÜĞÜN GÜNÜ. HERKES UYUSUN. BEN UYUMAYACAĞIM.”'],
      [N, 'Altına annen “Ben de” yazıyor, baban “Ben de.” Selin, minderin üstünden ya da yukarıdan: “Ben uyuyorum.” Bir dakika sonra: “Uyuyamıyorum.” Arda: “Defne de uyumuyor.” Kemal Bey, grupta olmadığı hâlde Defne’nin telefonundan: “Uyusunlar.”'],
      [N, 'Bir dakika sonra Turgut Dayı yazıyor: “Anne, ben de uyumuyorum.” Altına, onu kim eklediyse, Nebahat Hanım: “Tutanağa geçti.” Grup on dakika boyunca kahkaha simgeleriyle doluyor, sonra yavaş yavaş susuyor.'],
      [N, 'Yokuşun tepesinde anneannenin evinin bütün ışıkları yanıyor, alt katınki de. Erik ağacından iskeleye kadar ip ışıkları, elli iki masa, kırk mum, dört yüz sandalye. Bir yokuş bir düğünü bekliyor. Sabaha yedi saat, düğüne on sekiz saat var ve kimse uyumayacak.']],
      gelecek: 'Düğün günü. Kuzguncuk yokuşunda bir mahalle düğünü: yanlış gruplardan doğru kişilere ulaşan bütün sırlar aynı yokuşta, bir gelin altıyı on iki geçe yokuşu inerken.' }
  }
};
