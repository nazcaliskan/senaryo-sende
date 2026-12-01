import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 9: "Kınasız Gece"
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
    i0: { set: 'kuzguncuk', bolum: 'Bölüm 9 · Kınasız Gece', on: ['selin', 'anne', 'baba', 'kemal'], lines: [
      [N, 'İki ay sonra. Düğünden önceki gün, sabah sekiz. Kuzguncuk yokuşunun dibinde bir kamyonet duruyor ve kamyonetin kasasından elli iki tane katlanır masa, bir de dört yüz tane plastik sandalye iniyor. Biri sayıyor. Sen.'],
      [N, 'Buzdolabındaki kâğıt bu sabah son kez değişti. Annen eski sayıların üstünü çizip en alta kocaman yazdı: Bir. Altına: Panik yok. Altına, Selin’in el yazısıyla, bu sabah eklenmiş: Panik var. Ama güzel.'],
      [N, 'Tablo senin elinde. Selin fırında, iki ay önce, onu sana verdi: “Düğün günü sen yönet.” Bugün düğün günü değil ama Selin dün geceden beri telefonunu kapattı. Tablo, telefonun ekranında, bütün renkleriyle seni bekliyor.', 'selin_hediye'],
      [N, 'Selin’in sırrı sende. Hamile. Onur bilmiyor. İki ay boyunca kimse bilmedi; Selin yalnızca ıhlamur yerine artık nane limon içiyor ve annen bunu “düğün stresi” diye not ediyor. Yarın, yokuşta, söyleyecek. Sen bugün masaları sayarken Selin’in nerede duracağını hesaplıyorsun.', 'selin_sir'],
      [N, 'İki ay önce Selin’le fırında bir ekmek yoğurmuştunuz. Kenarı yanık. Bu sabah Selin o ekmeğin bir dilimini kurutup buzdolabına mıknatısla asmış. “Uğur” diyor. Annen dokunmuyor.', 'selin_firin'],
      [N, 'Yokuş uyanıyor. Berber kepengini açıp kapının önüne iki sandalye çıkarıyor. Bakkal gazoz kasalarını dizmeye başlamış; dün geceden beri yüz kasa. Kahvenin emeklileri tavla tahtalarını kapatıp kollarını sıvıyor. Karşı evin teyzesi Hayriye Hanım, penceresinden, bir tencere sarmanın kapağını kaldırıp kokluyor.'],
      [N, 'Anneannenin bahçe parmaklığında hâlâ o kâğıt: SATILIK DEĞİL. Yağmurda iki kez ıslanmış, iki kez yeniden yazılmış. Bu sabah üçüncü kez yazılmış; harflerin hiçbiri ters değil.'],
      [N, 'Erik ağacı meyve vermiş. Küçük, yeşil, ekşi erikler dallardan sarkıyor. Kovadaki yuva boş; yavrular uçmuş. Anneannen sabah kovaya bir avuç erik koymuş. “Kuşlar dönerse” demiş. “Ya da çocuklar.”'],
      [N, 'Rıza Usta yokuşun ortasında, bir masanın başında, beyaz önlüğüyle. Önünde kırk tepsi. Yarının düğün ekmekleri: susamlı, yuvarlak, ortası kalp biçiminde oyulmuş. Defne’nin fikri. Rıza Usta “Ekmek kalp olmaz” demişti. Şimdi kırk tepsi kalp.'],
      [N, 'Baban yokuşun dibinde. Eli iyileşmiş; avucunda pembe, yeni bir deri, bir harita gibi. Yanında Kemal Bey. İkisi kamyonetin kasasının iki ucundan bir masa tutuyor. Masa dengesiz; biri yukarı kaldırıyor, öbürü aşağı. İki adam bir masa yüzünden kavga ediyor. On iki yıllık bir alışkanlık.'],
      [N, 'Kemal Bey ile babanın çayları artık her sabah dörtte, fırında. İki ay. Rıza Usta onlara ayrı bir tabure ayırmış. Bir tabure iki adam.', 'oy_kemal'],
      [N, 'Annen bir masanın üstüne çıkmış, ip ışıklarını erik ağacından yokuşun aşağısındaki ilk elektrik direğine kadar germeye çalışıyor. Sevim Hanım masanın dibinde, ipin öbür ucunu tutuyor. Telefonu cebinde. Çubuk evde. Sevim Hanım iki aydır yayın yapmıyor; yalnızca bakıyor.'],
      [N, 'Annenin çantası masanın kenarında; fermuarı açık. İçinden cam bezi değil, bir rulo bant görünüyor. Annen bugün bir şey silmeyecek. Bugün bir şey yapıştıracak. Işıkları, örtüleri, isim kartlarını. İki aydır annen silmeyi bıraktı; tutturmaya başladı.'],
      [N, 'Arda sandalye yığınının tepesinden aşağı bakıp “Anne, ışık çarpık” diyor. Annen “Çarpık değil, yokuş” diyor. “Yokuşta ışık da yokuş olur.” Defne gülüyor. Sevim Hanım gülüyor. Annen gülmüyor; ama ipi bir parmak daha geriyor.'],
      [N, 'Elli iki masa. Yokuş yüz on dört metre. Muhtar Şükrü Bey’in hesabına göre her iki buçuk metreye bir masa. Masaları yokuşa taşımak için iki aile, bir apartman ve bir mahalle var. Tablonun ilk satırı: Masalar. Kim taşıyacak?'],
      [N, 'Muhtar Şükrü Bey yokuşun başında, kasketiyle, elinde belediyeden aldığı izin kâğıdı. Kâğıdı yüksek sesle okuyor; harf harf değil artık, akıcı. “Yol bir gün süreyle trafiğe kapatılmıştır.” Okuduktan sonra kâğıdı katlayıp kasketinin içine koyuyor. Kursun belgesi orada da duruyor.'],
      [N, 'Herkes sana bakıyor. Baban ile Kemal Bey dengesiz masanın iki ucunda. Onur ile Ege kamyonetin kasasında. Arda ile Defne bir sandalye yığınının tepesinde. Mahallenin emeklileri kollarını sıvamış. Ne diyeceksin?']],
      ipucu: 'Elli iki masanın nasıl taşınacağı bir düğünün nasıl kurulacağını söyler. Aileleri karıştırmak, ayrı tutmak ya da mahalleye bırakmak; yarın akşam bu yokuşta kim kimin yanında oturacak?',
      choices: [
        { t: '“Karışık takımlar. Her masayı bir Karaca ve bir Kaya ya da Aydın taşıyacak.”', to: 'i1', set: 'takim_karisik', guven: { selin: +1 }, toast: 'Baban ile Kemal Bey masayı aynı anda kaldırdı.' },
        { t: '“Dünürler takımı. Babam ve Onur’un babası, annem ve Sevim Hanım.”', to: 'i1', set: 'takim_dunur', toast: 'Sevim Hanım ipi bıraktı. Annen masadan indi.' },
        { t: '“Mahalle taşısın. Biz ışıkları asalım.”', to: 'i1', set: 'takim_mahalle', toast: 'Berber önlüğünü çıkardı. Kahve boşaldı.' }] },

    i1: { set: 'kuzguncuk', on: ['ege'], lines: [
      [N, 'Karışık takımlar. Baban ile Kemal Bey dengesiz masayı aynı anda kaldırıyor; masa dengeleniyor. Arda Onur’la, Defne annenle, Sevim Hanım Necla Abla’yla. Turgut Dayı Rıza Usta’yla; Rıza Usta masayı tek başına taşıyor, Turgut Dayı yanında yürüyor. Yokuşta iki ailenin elleri birbirine karışıyor.', 'takim_karisik'],
      [N, 'Dünürler takımı. Baban ile Onur’un babası bir masayı taşıyor; iki sessiz adam, hiç konuşmadan, aynı adımla. Annen ile Sevim Hanım bir masanın iki ucunda; her on adımda birbirine “Dikkat!” diyor ve her on adımda gülüyorlar. Dünürler iki ayda arkadaş oldu.', 'takim_dunur'],
      [N, 'Mahalle taşıyor. Berber önlüğünü çıkarıyor. Kahvenin emeklileri ikişer ikişer masaları yokuşa diziyor. Bakkal bir sandalye yığınını sırtlanıyor. Hayriye Hanım penceresinden yönetiyor: “Sola! Sola dedim!” Siz ışıkları asıyorsunuz. Kuzguncuk bir düğünü kendi elleriyle kuruyor.', 'takim_mahalle'],
      [N, 'Öğleye doğru masalar yokuşta. Elli iki masa, yüz on dört metre, en tepede anneannenin bahçe kapısı, en dipte iskele. Masaların üstüne Hayriye Hanım’ın kızlarından ödünç alınmış beyaz örtüler; her birinin köşesinde başka bir el işi. Hiçbiri birbirine benzemiyor.'],
      [N, 'Necla Abla yokuşun ortasında bir masanın başına oturmuş, bileziklerini çıkarıp bir tabağa koymuş, masa örtüsünün köşesini dikiyor. “Söküktü” diyor. “Düğünde sökük örtü olmaz.” Gazinosunun tadilatı bitmiş; ama yarın kapalı. “Herkes burada” diyor. “Gazino kime açılsın?”'],
      [N, 'Nebahat Hanım, apartmanın emekli öğretmeni, Moda’dan gelmiş. Elinde bir defter. Tutanak tutacak. Kimse istemedi. Yokuşun başında oturup gelenleri yazıyor: “Saat on iki. Berber geldi. Bakkal gazoz getirdi. Kedi Paşa da burada.” Paşa gerçekten burada; Hasan Efendi getirmiş.'],
      [N, 'Ege yokuşun tepesinde, anneannenin bahçe duvarının üstüne hoparlörleri kuruyor. İki büyük hoparlör, bir ses masası, kablolar. Arda kabloları yokuşun aşağısına doğru seriyor. Ege bir kabloyu bağlarken telefonu cebinde titriyor; ama bakmıyor. İki aydır o telefon her gün aynı saatte titriyor.'],
      [N, 'Ses masasının yanında bir kutu: Kemal Bey’in teybi. Ege onu da bağlamış. “Kaset çalacağım” diyor. “Bir tane. Gece yarısına doğru. Ne olduğunu sorma.” Arda soruyor. Ege söylemiyor.'],
      [N, 'Berlin. Yeni bir stüdyo, kendi albümü. Başlangıç: yarın. Uçak bu gece on biri yirmi geçe. Ege kimseye bir şey söylemedi; ama Sevim Hanım’ın çantası söyledi, bin iki yüz kişiye. Bütün yokuş biliyor. Kimse sormuyor.'],
      [N, 'Ege şimdi anneannenin alt katında yaşıyor. İki aydır. Kirası Turgut Dayı’nın borcuna gidiyor. Gitarı sedirde, kasetleri sandıkta. Berlin’e giderse alt kat yine çarşaflanacak.', 'borc_ege_kira'],
      [N, 'İki ay önce alt katta sedirin öbür ucuna, yanına geçmiştin. Ege başını başına yaslamıştı. O günden beri her akşam alt kattan bir şarkı yükseliyor; anneannen merdivenin başında dinliyor.', 'ege_yakin'],
      [N, 'Ege sana iki ay önce bir duvarda bir soru sormuştu. Sen bir kelime söylemiştin: Kal. Ege kaldı. Şimdi bir uçak, bir stüdyo, bir albüm o kelimenin önünde duruyor.', 'ege_kal_de'],
      [N, 'Ege hoparlörün kablosunu bağlayıp duvardan iniyor. Elinde bir test kaydı. Düğmeye basıyor. Hoparlörden, bütün yokuşa, bir gitar sesi yayılıyor. Görüldü’nün ilk notaları. Yokuştaki herkes bir an duruyor. Ege düğmeye bir daha basıp susturuyor.'],
      ['ege', 'Uçak on biri yirmi geçe. Bu gece. Gidersem yarın akşam Berlin’de bir stüdyonun anahtarını alırım. Kalırsam yarın akşam bu yokuşta bir ablanın düğününde müzik çalarım. İkisi de benim işim. İkisi de benim şarkım.'],
      [N, 'Ege kulaklığını boynundan çıkarıp ses masasının üstüne koyuyor. Kulak yastığındaki kaset çıkartmasının yerinde artık yalnızca bir iz var; yapışkanın bıraktığı ince bir çerçeve. Ege izi başparmağıyla siliyor. Silinmiyor.'],
      [N, 'Sevim Hanım yokuşun ortasından oğluna bakıyor. Bir şey söylemiyor. İki aydır bir şey söylemiyor. Bu sefer kararı annesi değil, bir yokuş verecek. Sevim Hanım bunu kabul etmiş; ama elleri önlüğünde, sıkı sıkı.'],
      [N, 'Ege kablonun ucunu elinde çeviriyor. Sana bakmıyor. Yokuşun dibindeki iskeleye bakıyor. “Bu sefer bir kelime istemiyorum” diyor. “Bu sefer bir fikir istiyorum. Senin fikrin.” Ne diyeceksin?']],
      ipucu: 'Bir uçak bu gece kalkacak. Ege’ye gitmesini, kalmasını söyleyebilir ya da kararı ona bırakabilirsin. Hangisini seçersen, yarın akşam yokuşun tepesinde kimin müzik çalacağı değişir.',
      choices: [
        { t: '“Git. Kendi albümün. Bu sefer biri sana gitme demeyecek. Ben diyeceğim: git.”', to: 'i2', set: 'berlin_git', toast: 'Ege kabloyu bıraktı. Sonra yine aldı.' },
        { t: '“Kal. Yarın burada çal. Albüm de bekler.”', to: 'i2', set: 'berlin_kal', guven: { ege: +1 }, toast: 'Ege test düğmesine bastı. Görüldü bütün yokuşa çaldı.' },
        { t: '“Bu sefer sen karar ver, Ege. Ben her ikisinde de buradayım.”', to: 'i2', set: 'berlin_sen', toast: 'Ege uzun süre iskeleye baktı.' }] },

    i2: { set: 'kuzguncuk', on: ['alaz'], lines: [
      [N, '“Git.” Ege kabloyu bırakıyor. Sonra yine alıyor. “Bu sefer biri bana git diyor” diyor. “Yedi yıl önce kimse bir şey demedi. Şimdi biri dedi.” Gülüyor. Yüzünde bir hafiflik, bir ağırlık, ikisi birden. “Gidersem” diyor, “müziği kim çalacak?” “Bir liste bırak” diyorsun. Ege başını sallıyor.', 'berlin_git'],
      [N, '“Kal.” Ege test düğmesine basıyor. Görüldü bütün yokuşa çalıyor; bu sefer susturmuyor. Berber kepenginin önünde makasını durduruyor. Hayriye Hanım penceresinde tencereyi bırakıyor. Ege telefonunu çıkarıp Berlin’e bir mesaj yazıyor; gönderiyor. Sonra telefonu ters çevirip ses masasının üstüne koyuyor.', 'berlin_kal'],
      [N, '“Sen karar ver.” Ege uzun süre iskeleye bakıyor. “Bu kötü bir cevap” diyor. “Ama doğru bir cevap. Yedi yıl önce de bana bunu söylemen gerekiyordu. Sen karar ver, Ege. Ben oradayım.” Gülüyor. “Akşama kadar karar veririm. Uçak on biri yirmi geçe.”', 'berlin_sen'],
      [N, 'Yokuşun dibinde, iskelenin yanında, Alaz bir merdivenin tepesinde. Elektrik direğine bir ışıldak bağlıyor; gelin yokuşu inerken yüzüne düşecek ışık. Saatine bakıyor. Hesaplıyor. Altıyı on iki geçe güneş yokuşun ucundan batacak. Selin o dakikada yokuşun ortasında olmalı.'],
      [N, 'Merdiveni Fethi Bey tutuyor. Yetmişlerinde, gri takım, elleri titrek ama merdiveni sıkı tutuyor. Alaz onu çağırmış; yardımcı olarak. Fethi Bey yukarıya bağırıyor: “Biraz sola oğlum! Gelinin yüzü sola döner! Annesi de sola dönerdi!”'],
      [N, 'Alaz’ın telefonu da cebinde. Kapadokya. Kapak çekimi. Bir dergi, bir balon, bir gün doğumu. Başlangıç: yarın sabah beş. Uçak bu gece on biri kırk geçe. Ege’nin uçağından yirmi dakika sonra. Bütün yokuş bunu da biliyor. Sevim Hanım’ın çantası.'],
      [N, 'İki ay önce sahilde Alaz’ın taşına oturmuştun. Alaz limonu düşürmüştü. O günden beri Alaz her sabah fırının önünden geçiyor, Rıza Usta’dan bir simit alıyor, bir tane de sana bırakıyor. Simitlerin yanında hep bir limon dilimi.', 'alaz_yakin'],
      [N, 'İki ay önce sahilde ikinizi telefonunla çekmiştin. Alaz’ın ilk kendi fotoğrafı. Şaşkın, ağzı açık. Alaz o fotoğrafı bastırıp cüzdanına koymuş; annesinin bantlı fotoğrafının yanına.', 'alaz_kare'],
      [N, 'Alaz merdivenden iniyor. Ellerini pantolonuna siliyor. Makinesi boynunda; iki makine, büyük ve küçük. Seni görünce küçük makineyi kaldırıp bir kare çekiyor. Kâğıt çıkıyor. Bu sefer sana vermiyor. Kendi cebine koyuyor. Sekizinci.'],
      [N, 'İki ay önce yedi fotoğrafı sana vermişti. Arkalarında birer kelime. Bu sekizincinin arkasına kalemle bir şey yazıyor, sırtını sana dönerek. Ne yazdığını göremiyorsun. Kısa bir kelime.'],
      ['alaz', 'Kapadokya. Bir kapak. Benim adım bir derginin kapağının köşesinde, küçük harflerle. Annem görse bankadan istifa ettiğimi komşulara söylerdi. İlk kez. Ama yarın burada bir gelin yokuşu inecek ve güneş tam arkasından batacak. Bu kareyi yüz yıl ararsın.'],
      [N, 'Alaz cüzdanını çıkarıyor; bantlı fotoğraf hâlâ orada. Annesinin yanındaki bant. Alaz fotoğrafa bakıp “O boşluğa bir düğün koyacaktım” diyor. “Mutlu bir düğün. Benim çektiğim. Bir kapak o boşluğa sığmaz. Bir yokuş sığar mı, bilmiyorum.”'],
      [N, 'Alaz ışıldağın kablosunu sarıyor. “Fethi Abi’yi aradım” diyor. “Benim yerime çekebilir mi diye. Elleri titriyor ama gözü hâlâ iyi. ‘Çekerim’ dedi. ‘Ama bu düğünü sen çekmelisin oğlum. Ben gelinin anne babasını çektim. Sen gelinin kardeşine bakıyorsun.’”'],
      [N, 'Alaz bunu söylerken sana bakmıyor. Işıldağa bakıyor. Sonra bakıyor. “Ne yapayım?” diyor. “Fotoğrafçı olarak değil. Ben olarak soruyorum.” Ne diyeceksin?']],
      ipucu: 'Bir kapak, bir düğün, bir uçak. Alaz’a gitmesini, kalmasını söyleyebilir ya da kararı ona bırakabilirsin. Yarın yokuşun dibindeki ışıldağı kim yakacak, bu karara bağlı.',
      choices: [
        { t: '“Kapağı çek. Annen görsün. Düğünü Fethi Bey çeker.”', to: 'i3', set: 'kapak_git', toast: 'Alaz ışıldağın kablosunu bıraktı. Gülümsedi.' },
        { t: '“Düğünü çek. O kareyi kimse senin gibi çekemez.”', to: 'i3', set: 'kapak_kal', guven: { alaz: +1 }, toast: 'Alaz ışıldağı bir kez yaktı. Sonra söndürdü. Deneme.' },
        { t: '“Sen karar ver. Ama hangisini seçersen seç, ben o kareye bakacağım.”', to: 'i3', set: 'kapak_sen', toast: 'Alaz sekizinci fotoğrafı cebinde bir kez bastırdı.' }] },

    i3: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, '“Kapağı çek.” Alaz ışıldağın kablosunu bırakıp gülümsüyor. “Annem” diyor. “Annem bir dergi alacak. İlk kez. Rize’de bir bakkaldan.” Sonra ciddileşip “Fethi Abi’ye söylerim” diyor. “Ama ışıldağı ben bağladım. Saat altıyı on iki geçe yakın. Benim yerime.”', 'kapak_git'],
      [N, '“Düğünü çek.” Alaz ışıldağı bir kez yakıyor; yokuşun dibi bir an gündüzden parlak. Sonra söndürüyor. “Deneme” diyor. Telefonunu çıkarıp dergiye bir mesaj yazıyor. Gönderiyor. Telefonu ışıldağın direğine yaslayıp bırakıyor. “Bir dahaki kapağa” diyor. “Bir gün bir kapakta bu yokuş olur.”', 'kapak_kal'],
      [N, '“Sen karar ver.” Alaz sekizinci fotoğrafı cebinde bir kez bastırıyor. “Ben ışık beklerim” diyor. “Karar beklemeyi bilmem. Ama öğrenirim. Akşama kadar.” Merdivene yeniden tırmanıyor; ışıldağın açısını bir derece değiştiriyor. Sonra bir derece geri.', 'kapak_sen'],
      [N, 'Öğleden sonra üç. Anneannenin alt katı. Kepenkler açık. Sedir, sandık, dikiş makinesi, soba. Takvim duvarda. Masanın başında anneannen, önünde mavi defter. Defterin yeni bir sayfası. Kalem elinde, kalemtıraş yanında.'],
      [N, 'Anneannen yarın konuşma yapacak. Yokuşun tepesinde, bahçe kapısının önünde, mikrofonla. Ege mikrofonu ayarladı. Selin tabloya yazdı: Anneanne konuşması. Süre: belirsiz. Anneannen yazıyor. Yavaş. İki aydır her gün yazıyor; artık harfleri ezberden değil, okuyarak yazıyor.'],
      [N, 'Sedirin üstünde Ege’nin gitarı ya da yalnızca dedenin çarşafı. Sandığın üstünde kasetler. Dikiş makinesinin tablasında annenin gelinliğinden kalan danteli Melahat Hanım almış, duvağın kenarına dikmiş; tablada şimdi yalnızca ince bir iplik.'],
      [N, 'Kurs bitti. Geçen çarşamba. Anneannen sınıfın en yaşlısı olarak bir belge aldı; üstünde adı yazılı. Belgeyi kendisi okudu, sesli, sınıfın önünde. Şükrü Bey ağladı. Belge şimdi takvimin yanında asılı. Kırk yıllık takvim ve iki haftalık belge.'],
      [N, 'Anneannenin gözünde iki ay önceki bant yok. Gözlüğü yeni. Dünyayı net görüyor. İlk gördüğü şey, ameliyattan sonra, annenin yüzündeki kırışıklar olmuş. “Kızım yaşlanmış” demiş. Annen gülmüş. Sonra ağlamış.', 'ameliyat_simdi'],
      [N, 'Anneannen ameliyatı düğünden sonraya bıraktı. Gözleri hâlâ bulanık. Kalemi kâğıda çok yakın tutuyor; burnunun ucu neredeyse sayfaya değiyor. Ama yazıyor. Harf harf.', 'ameliyat_sonra'],
      [N, 'Nikâh defterine adını yazmıştı. Füsun Hanım beklemişti. O günden beri anneannen her gün bir cümle yazıyor; Turgut Dayı’ya, annene, Arda’ya, sana. Büyük harflerle. Grupta.', 'yaz_bekle'],
      [N, 'Nikâh defterine adını yazmış, yanına parmağını basmıştı. Eski ve yeni yan yana. O günden beri anneannen mürekkep yastığını sandığa kaldırdı. “Emekli” diyor ona.', 'yaz_parmak'],
      [N, 'Defterin sayfasında üç satır var. Sonra bir karalama. Sonra bir satır daha. Sonra yine karalama. Anneannen kalemi bırakıp sana bakıyor; yeni gözlüğünün ya da eski bulanıklığının arkasından.'],
      [N, 'Karalamaların altından okunabilen birkaç kelime: ZAFER. EV. ÇİVİ. KOVA. Bir de GÖRÜLDÜ. Anneannen bu kelimeyi nereden öğrendi, bilmiyorsun. Belki her gece merdivenin başında alt kattan gelen şarkıdan. Belki gruptan.'],
      ['anneanne', 'Yetmiş sekiz yaşındayım ve ilk kez bir şey yazıyorum ki bir kalabalık dinleyecek. Bir sayfa. Ne yazayım? Dedeni mi yazayım, evi mi yazayım, Selin’i mi? Hepsini yazarsam sabaha kadar sürer. Harflerim yavaş.'],
      [N, 'Anneannen defteri sana doğru itiyor. Kalemi de. Ama elini kalemin üstünden çekmiyor. Ne yapacaksın?']],
      ipucu: 'Anneannenin hayatındaki ilk konuşma bir kâğıda yazılıyor. Ona yardım etmek, onu yalnız bırakmak ya da kâğıdı bir kenara koymasını söylemek: yarın yokuşun tepesinde nasıl konuşacağını belirler.',
      choices: [
        { t: 'Yanına otur. “Sen söyle, ben yazayım. Sonra sen temize çek.”', to: 'i4', set: 'konusma_yardim', guven: { selin: +1 }, toast: 'Anneannen konuşmaya başladı. Sen yazdın. Sonra o yazdı.' },
        { t: '“Kendi kelimelerin, kendi harflerin. Ben dokunmuyorum.”', to: 'i4', set: 'konusma_kendi', toast: 'Anneannen kalemi aldı. Bir satır yazdı. Sonra bir tane daha.' },
        { t: '“Kâğıtsız konuş, anneanne. Kırk yıldır sesli mesaj atıyorsun.”', to: 'i4', set: 'konusma_kagitsiz', toast: 'Anneannen güldü. “Sesli mesaj. Doğru.”' }] },

    i4: { set: 'kuzguncuk_oda', on: ['anneanne', 'turgut'], lines: [
      [N, 'Anneannenin yanına oturuyorsun. Anneannen konuşuyor; sen yazıyorsun. Dede. Ev. Erik ağacı. Kova. Bir çivi. Selin’in doğduğu gece. Sonra anneannen kalemi alıp senin yazdıklarını kendi harfleriyle temize çekiyor. Büyük, titrek, ama düz. Sayfa doluyor.', 'konusma_yardim'],
      [N, 'Dokunmuyorsun. Anneannen kalemi alıp bir satır yazıyor. Sonra bir tane daha. Sen yanında oturup erik ağacının penceredeki gölgesine bakıyorsun. Bir saat geçiyor. Anneannen kalemi bırakıyor. Sayfada yedi satır var. Yedi satır, yetmiş sekiz yıl.', 'konusma_kendi'],
      [N, '“Kâğıtsız konuş.” Anneannen gülüyor. “Sesli mesaj” diyor. “Doğru. Ben kırk yıl sesli mesaj attım, hepsini yanlış kişiye. Yarın bir kere doğru kişiye atacağım. Hepsine birden.” Defteri kapatıyor. Ama kalemi elinde tutuyor. “Yine de yazacağım. Cebime koyacağım. Unutursam bakarım.”', 'konusma_kagitsiz'],
      [N, 'Anneannen telefonunu alıyor. İki aydır bir telefonu var; kendi telefonu. Arda kurdu. Ekranda yazılar büyük. Anneannen yazdığı konuşmanın fotoğrafını çekiyor. Sana yollayacak; düzeltmen için. “Torunum düzelt” diye bir not yazıyor altına.'],
      [N, 'Telefonun ekranında anneannenin sohbetleri büyük harflerle sıralı. En üstte Karacalar Resmi. Altında senin adın. İkisi alt alta; aynı büyüklükte, aynı yazı tipinde. Anneannenin parmağı ekranın üstünde bir an duruyor. Sonra basıyor.'],
      [N, 'Gönderiyor. Bir saniye sonra yüzü değişiyor. Ekrana bakıyor, gözlüğünü düzeltiyor, yine bakıyor. Telefonu sana uzatıyor. Ekranda grubun adı: Karacalar Resmi. Otuz dört kişi. Konuşmanın fotoğrafı ve altında: “TORUNUM DÜZELT.”'],
      [N, 'Anneannen kırk yıl isimleri okuyamadığı için yanlış kişiye sesli mesaj attı. İki aydır okuyabiliyor. Bugün okuyarak, gözüyle görerek, yine yanlış gruba attı. Bu sefer okuyamadığından değil. Heyecandan.'],
      [N, 'Mesajın yanında tikler maviye dönüyor. Bir, beş, on, yirmi. Grup okuyor. Anneannenin konuşmasını. Yarın akşam yokuşta, mikrofonda söyleyeceği şeyi. Anneannen ellerini yüzüne kapatıyor. “Ayıp oldu” diyor. “Sürprizdi.”'],
      [N, 'Kapı açılıyor. Turgut Dayı. Elinde bir poşet; içinde yarın için kırk tane mum. Annesinin yüzünü görüyor, telefonu görüyor. Kendi telefonunu çıkarıyor. Grubu açıyor. Okuyor. Okumayı bitiriyor. Gözleri dolu.'],
      [N, 'Fotoğraftaki konuşmanın ilk satırı okunuyor, büyük harflerle: “BU YOKUŞU ZAFER İLE ÇIKTIM. ELLİ İKİ YIL ÖNCE. BİR GELİNLİKLE. AYAĞIMDA TERLİK VARDI.” Sonrası karalama, sonra yine: “SELİN DE BU YOKUŞU İNECEK. AYAĞINDA SPOR AYAKKABI VAR. BEN BUNA GÜLMEDİM. BİRAZ GÜLDÜM.”'],
      [N, 'Anneannen yüzünden ellerini indirmiyor. Grup susuyor. Otuz dört kişi bir konuşmayı okudu ve kimse ne yazacağını bilmiyor. Senin telefonun da titriyor; annen özelden yazıyor: “Ne yapalım?” Ne yapacaksın?']],
      ipucu: 'Anneannenin sürprizi bir grupta açıldı. Herkesin “okumadık” demesini isteyebilir, okunduğunu ve güzel olduğunu söyletebilir ya da yalnızca onun yanında durabilirsin. Yarınki konuşma bu cevabı hatırlayacak.',
      choices: [
        { t: 'Gruba yaz: “Kimse okumadı. Değil mi?” Herkes “Okumadım” yazsın.', to: 'i5', set: 'okumadim', guven: { selin: +1 }, toast: 'Otuz dört kez “Okumadım.”' },
        { t: 'Gruba yaz: “Okuduk. En güzel yanlış mesaj bu.”', to: 'i5', set: 'okudum_guzel', toast: 'Grupta otuz dört kalp.' },
        { t: 'Telefonu bırak. Anneannenin ellerini yüzünden indir.', to: 'i5', set: 'anneanne_teselli', toast: 'Anneannen ellerini bıraktı. Gülüyordu.' }] },

    i5: { set: 'kuzguncuk', on: ['turgut', 'baba', 'kemal', 'arda', 'defne'], lines: [
      [N, 'Gruba yazıyorsun: “Kimse okumadı. Değil mi?” Bir saniye. Sonra annen: “Okumadım.” Sonra baban: “Okumadım.” Sonra Selin, Arda, Nurten Teyze, Turgut Dayı, kuzenler, otuz dört kez “Okumadım.” Anneannen ekrana bakıp kahkaha atıyor. “Yalancılar” diyor. “Hepiniz.” Ama mutlu.', 'okumadim'],
      [N, 'Gruba yazıyorsun: “Okuduk. En güzel yanlış mesaj bu.” Grupta otuz dört kalp. Sonra Nurten Teyze: “Saniye abla, ben ağladım.” Sonra annen: “Ben de.” Sonra baban, tek parmakla: “Ben de.” Anneannen ekrana bakıp “Yarın yine okuyacağım” diyor. “Bir kere daha ağlasınlar.”', 'okudum_guzel'],
      [N, 'Telefonu bırakıyorsun. Anneannenin ellerini yüzünden indiriyorsun. Anneannen gülüyor; ağlamıyormuş. “Ayıp oldu” diyor, gülerek. “Ama iyi oldu. Yarın ağlamazlar. Bugün ağladılar.” Telefonun ekranı titreyip duruyor; anneannen ona bakmıyor bile.', 'anneanne_teselli'],
      [N, 'Turgut Dayı annesinin yanına oturuyor. Poşetteki mumları masaya diziyor. Kırk tane. Sonra sana dönüyor. “Bir şey isteyeceğim” diyor. “Yarın. Konuşmadan sonra. Ben de bir şey söylemek istiyorum. Mikrofonda. Bu evi satmaya çalıştığım için. Herkese.”'],
      [N, 'Turgut Dayı’nın borcu ailece ödeniyor. İki aydır taksit taksit. Babanın fırınının ilk kârı, Kemal Bey’in un parası, annenin altınları. Dayı her ay taksidin dekontunu gruba atıyor. Altına: “Teşekkür ederim.” Her ay.', 'borc_aile'],
      [N, 'Turgut Dayı’nın borcuna Ege’nin kirası gidiyor. İki aydır. Ege kirayı her ayın birinde, sabah dokuzda, anneannenin eline nakit veriyor. Anneannen sayıyor. Artık sayabiliyor.', 'borc_ege_kira'],
      [N, 'Turgut Dayı evini kaybetti. Bir ay önce. Şimdi anneannenin üst katında, Selin’in eskiden yattığı odada yatıyor. Asansörsüz. Her sabah annesine çay demliyor. Elli iki yaşında bir oğul, yetmiş sekiz yaşında bir anneye.', 'borc_dayi'],
      [N, 'Turgut Dayı mumları sayarken eli titriyor. Kırk mum. Neden kırk? “Babam bu bahçede kırk yıl mum yaktı” diyor. “Her bayram. Ben unutmuştum.”'],
      [N, 'Turgut Dayı mumlardan birini alıp çakmağıyla yakıyor. Alt katın penceresinin pervazına koyuyor. Mum titriyor. Kırk yıl önce bu pervazda dedenin mumları yanarmış; Turgut Dayı on yaşındayken. Anneannen mumun ışığını görüyor. Gözlerini kapatıyor.'],
      [N, 'Anneannen oğluna bakıyor. Yeni gözlüğünün arkasından ya da eski bulanıklığın içinden. “Sen benim oğlumsun” diyor. “Evimi satmaya çalıştın. Ben de seni bir kere okul gezisine göndermedim, param yoktu diye. Ödeştik mi?” Turgut Dayı gülüyor; ağlarken.'],
      [N, 'Ne diyeceksin? Turgut Dayı’nın özrü yarın, anneannenin konuşmasından sonra, mikrofonda. Bir düğünde bir özür. Ya da hiç.']],
      ipucu: 'Bir dayı bir mikrofon istiyor. Ona izin vermek, vermemek ya da sözlerini önceden yazdırmak; yarın bir düğünde bir ailenin nasıl barışacağını değiştirir.',
      choices: [
        { t: '“Konuş dayı. Mikrofon senin.”', to: 'i5b', set: 'turgut_konus', toast: 'Turgut Dayı mumları yeniden saydı. Kırk.' },
        { t: '“Yarın değil, dayı. Bu gece. Annene. Baş başa.”', to: 'i5b', set: 'turgut_sus', guven: { selin: +1 }, toast: 'Turgut Dayı annesinin elini tuttu.' },
        { t: '“Konuş ama önce yaz. Anneannemin defterine.”', to: 'i5b', set: 'turgut_yaz', toast: 'Anneannen mavi defteri oğluna uzattı.' }] },

    i5b: { set: 'kuzguncuk', on: ['sevim', 'anne'], lines: [
      [N, '“Konuş dayı.” Turgut Dayı mumları yeniden sayıyor. Kırk. “Yarın” diyor. “Anneannenden sonra. Kısa. Belki uzun.” Kravatını gevşetiyor, bir şey hatırlayıp yeniden sıkıyor.', 'turgut_konus'],
      [N, '“Bu gece. Annene.” Turgut Dayı annesinin elini tutuyor. Sen odadan çıkıyorsun. Kapının ardından bir süre hiçbir ses gelmiyor. Sonra anneannenin sesi: “Turgut.” Sonra dayının. Sonra ikisinin birden; bir ağlama mı, bir gülme mi, merdivende ayırt edemiyorsun.', 'turgut_sus'],
      [N, '“Önce yaz.” Anneannen mavi defteri oğluna uzatıyor. Turgut Dayı kalemi alıyor. Bir satır yazıyor; siliyor. Bir satır daha. Anneannen omzunun üstünden bakıp “Ö’nün noktalarını unutma” diyor. Turgut Dayı gülüyor. “Anne, sen bana yazım mı öğretiyorsun?” “Evet” diyor anneannen. “Sırası geldi.”', 'turgut_yaz'],
      [N, 'Akşamüstü. Yokuşun ortasında bir masanın başında Sevim Hanım. Önünde telefonu, çubuğu, bir de bir bardak nane limon. İki aydır yayın yapmıyor. Telefonunu masaya ekranı aşağı koymuş; ama eli telefonun üstünden hiç kalkmıyor.'],
      [N, 'Annen yanında. İki dünür, bir masa. Annen Sevim Hanım’ın eline bakıyor. Sonra sana el sallıyor. “Gel” diyor. “Sevim Hanım bir şey soracak. Bana sormaya çekiniyor. Sana sorsun.”'],
      [N, 'Sevim Hanım nane limonunu karıştırıyor; kaşık bardağın kenarına iki kez çarpıyor.'],
      ['sevim', 'Yarın. Düğün. Bir yayın yapabilir miyim? Bir tane. Kısa. Ben yüz on dört kişiye söz verdim, iki ay önce, bir oğlum düğünde müzik çalacak, görün diye. Bir de Rize’de bir kadın var; Alaz’ın annesi. Bana yazdı. Oğlunun çektiği bir düğünü görmek istiyormuş. Hiç görmemiş.'],
      [N, 'Sevim Hanım’ın sesi titriyor. Çantasının kırk dakikalık kazası iki ay önce iki adama iki teklif getirmişti. Sevim Hanım o geceden beri kendini suçluyor. Annen bunu biliyor; Sevim Hanım her sabah annene sesli mesaj atıyor, annen dinliyor.'],
      [N, 'Selin’in tablosunda bir satır var: Canlı yayın. Durum: kesinlikle hayır. Satır kırmızı, altı üç kez çizili. Ama tablo artık senin elinde. Ya da Selin bu gece tablosunu kapattı.'],
      ['anne', 'Ben bir şey demiyorum. Ben yöneticiyim ama bu benim grubum değil. Bu Selin’in düğünü. Selin uyuyor. Sen karar ver.'],
      [N, 'Sevim Hanım telefonunu çeviriyor. Ekranda Rize’den bir mesaj: “Sevim Hanım, oğlum hiç kendini çekmez. Başkalarının düğününü çeker. Bir kere de bir düğünün içinde olsun, görmek istiyorum.” Altında bir fotoğraf: bantlı bir gelin fotoğrafı. Ne diyeceksin?']],
      ipucu: 'Bir anne bir yayın istiyor; bir başka anne bir oğlu görmek istiyor. Yayına izin vermek, vermemek ya da yalnızca birkaç kişiye açmak: yarın kimlerin bu yokuşu uzaktan izleyeceğini belirler.',
      choices: [
        { t: '“Yapın, Sevim Hanım. Ama çubuksuz.”', to: 'i6', set: 'yayin_evet', toast: 'Sevim Hanım çubuğu yere bıraktı. Ayağıyla itti.' },
        { t: '“Yarın yayın yok. Bir video çekin, sonra yollayın.”', to: 'i6', set: 'yayin_hayir', guven: { selin: +1 }, toast: 'Sevim Hanım başını salladı. Rahatladı bile.' },
        { t: '“Sadece iki kişiye. Rize’ye ve... gerekirse Berlin’e.”', to: 'i6', set: 'yayin_ozel', guven: { alaz: +1 }, toast: 'Sevim Hanım iki numarayı yeni bir gruba ekledi.' }] },

    i6: { set: 'kuzguncuk', mood: 'gece', on: ['baba', 'kemal', 'arda', 'defne'], lines: [
      [N, 'Akşam. Yokuşun ışıkları yanıyor. Annenin gerdiği ip ışıkları erik ağacından iskeleye kadar. Elli iki masa, beyaz örtüler, kırk mum. Yokuş bir şey bekliyor; bir gelin, bir müzik, bir kalabalık. Bu gece yalnızca hazırlık. Kına yok. Selin istemedi.'],
      [N, 'Sevim Hanım’a çubuksuz izin vermiştin. Sevim Hanım çubuğu bir masanın altına itmiş; kimse almasın diye üstüne bir sandalye koymuş. Telefonunu cebine sokmuş. Yarın elinde tutacak; bir anne gibi, bir yayıncı gibi değil.', 'yayin_evet'],
      [N, 'Yarın yayın yok. Sevim Hanım telefonunun ayarlarına girip canlı yayın düğmesini kapatmış; Arda’dan yardım istemiş. Arda düğmeyi kapatıp üstüne bir şifre koymuş. Şifreyi kimseye söylemiyor.', 'yayin_hayir'],
      [N, 'Sevim Hanım yeni bir grup kurdu: iki kişilik. Rize’deki bir kadın ve Berlin’deki bir patron. Grubun adı: “Uzaktan Düğün.” İlk mesaj: “Yarın altıyı on iki geçe. Kaçırmayın.”', 'yayin_ozel'],
      [N, 'Baban ile Kemal Bey yokuşun ortasında bir masanın başında oturuyor. Önlerinde iki çay, bir tepsi Rıza Usta’nın çöreği. Baban sana el sallıyor. “Gel” diyor. “Bir şey konuşacağız. Kemal ile.”'],
      [N, 'Masanın ortasında bir saksı. Sardunya. Kemal Bey’in balkonundan. Kemal Bey getirmiş; “Bir masa süslü olsun” demiş. Saksının altında bir altlık. Yeni. On iki yılın sonu bir saksı altlığı.'],
      [N, 'Arda ile Defne bir masa ötede. El ele. Kimse saklamıyor artık. Apartman toplantısından beri. Kemal Bey kızının elinin nerede olduğunu biliyor; baban oğlunun. İki baba iki aydır bunu her sabah dörtte, fırında, konuşuyor.'],
      [N, 'Apartman toplantısında Arda’yı ayağa kaldıran sendin. Arda o geceden sonra sana bir hafta konuşmamıştı. Sonra bir sabah kapının önüne bir plak bırakmıştı. Kapağında: “Teşekkürler. Ama bir daha yapma.”', 'gurultu_arda'],
      [N, 'Fırını Arda ile Defne açtı, bir ay. Sonra baban iyileşince de bırakmadılar. Her sabah dörtte üç kişi: baban, Arda, Defne. Kemal Bey dörtte un getiriyor. Rıza Usta beşte geliyor; çay demlemek için.', 'firin_arda'],
      [N, 'Fırını bir ay sen açtın. Sabah dörtte. Baban iyileşince yanına geçti; şimdi her sabah ikiniz. Kemal Bey dörtte un getiriyor. Baban hamura kızmıyor artık. Sen bazen kızıyorsun. Hamur oturuyor. Rıza Usta gülüyor.', 'firin_ac'],
      ['kemal', 'Nihat ile karar verdik. Arda ile Defne’ye bir söz keselim. Yarın. Düğünde. Ama yarın Selin’in günü. Belki bu gece. Burada. Bu masada. Ya da hiç; çocuklar karar versin. Sen ne dersin? Sen bu apartmanın en çok şey bilen insanısın.'],
      ['baba', 'Ben senin annenle bir yanlış mektupla evlendim. Kemal de karısıyla bir kasetle. Biz bu işi hep yan yollardan yaptık. Bu çocuklar en azından kalorifer borusuyla, açık açık. Bu bizden iyi.'],
      [N, 'Kemal Bey çayından bir yudum alıp başını sallıyor. “Kaseti hâlâ saklıyor” diyor. “Karım. Kırk yıl. Bir yaz boyu doldurdum. Bütün kasetler aynı şarkıyla bitiyordu. O şarkıyı bilmiyordu. Ben yazmıştım.” Baban Kemal Bey’e bakıyor; bunu ilk kez duyuyor.'],
      [N, 'Arda masadan sana bakıyor. Gözlerinde bir şey var: Yardım et. Ya da: Karışma. Ya da ikisi birden. Defne Arda’nın elini sıkıyor. Ne diyeceksin?']],
      ipucu: 'İki baba iki gence bir söz kesmek istiyor. Bunun zamanını sen söyleyebilirsin; ama asıl karar kimin, onu da hatırlatabilirsin.',
      choices: [
        { t: '“Bu gece. Burada. Yokuş şahit olsun.”', to: 'i7', set: 'soz_bugece', toast: 'Kemal Bey şapkasını çıkardı. Baban bıyığını sıvazladı.' },
        { t: '“Yarın, düğünün sonunda. Selin’in gününden sonra.”', to: 'i7', set: 'soz_yarin', guven: { selin: +1 }, toast: 'Arda sana başını salladı. Rahatladı.' },
        { t: '“Hiç. Onlar karar versin. Söz bizim değil.”', to: 'i7', set: 'soz_yok', toast: 'Defne sana bir kalp yaptı. Parmaklarıyla.' }] },

    i7: { set: 'kuzguncuk', mood: 'gece', on: ['selin'], lines: [
      [N, '“Bu gece. Burada.” Kemal Bey şapkasını çıkarıyor. Baban bıyığını sıvazlıyor. Rıza Usta bir tepsi çörek getiriyor. Kemal Bey Arda’ya, baban Defne’ye bakıyor; yanlış çocuğa. Fark edip değiştiriyorlar. Yokuş gülüyor. İki baba iki gence birer çörek uzatıyor. Söz bu. Çörek. Yüzük yok. Defne çöreği ısırıp “Söz” diyor. Arda “Söz” diyor. Kalorifer borusu yok burada; ama Arda masaya üç kez vuruyor.', 'soz_bugece'],
      [N, '“Yarın, düğünün sonunda.” Arda sana başını sallıyor. Rahatlıyor. Kemal Bey “Akıllı” diyor. “Bu çocuk akıllı. Karacaların akıllısı.” Baban “Hangisi?” diyor. Kemal Bey sana bakıyor. Baban Arda’ya bakıyor. İkisi de haklı.', 'soz_yarin'],
      [N, '“Hiç. Onlar karar versin.” Defne parmaklarıyla sana bir kalp yapıyor. Arda “Teşekkürler” diyor, bir şey yerine oturmuş gibi. Kemal Bey ile baban birbirine bakıp omuz silkiyor. “Bizim zamanımızda” diye başlıyor Kemal Bey. “Bizim zamanımızda kavga ederdik” diyor baban. İkisi gülüyor.', 'soz_yok'],
      [N, 'Gece on. Selin anneannenin bahçesinde, erik ağacının altında, bir minderin üstünde. Yarın giyeceği gelinlik yukarıda, Turgut Dayı’nın odasında asılı; Melahat Hanım dün getirdi. Selin’in elinde nane limon. Ayaklarında beyaz spor ayakkabılar; yarın giyecekleri, bu gece alışmak için.'],
      [N, 'Onur yokuşun dibinde, Sevim Hanım’ın evine gitmiş; gelin ile damat düğünden önceki gece birbirini görmez. Selin bu kurala tablosunda yer vermemişti. Annen vermiş. Onur her yarım saatte bir Selin’e bir mesaj atıyor. Selin her birini okuyup telefonu göğsüne bastırıyor.'],
      [N, 'Selin’in yanındaki minderde Gizem uyuyor. Elinde bir buket kurdelesi; yarının buketi için. Gizem kurdeleyi bağlarken uyumuş. Kurdele yarım fiyonk.'],
      [N, 'Yukarıdan, Turgut Dayı’nın odasının penceresinden, gelinliğin askısı görünüyor. Rüzgârda hafifçe dönüyor. Duvağın kenarındaki dantel ip ışıklarını yakalayıp bir an parlıyor; otuz iki yıl önceki bir gelinliğin artakalanı, yarın bir başkasının yüzünün kenarında.'],
      [N, 'Selin’e hamile olduğunu söylediği akşamdan beri bir şey sormadın. Selin şimdi bardağını iki eliyle tutuyor ve karnına değil, kovaya bakıyor. Kovadaki yavrular uçmuş. Yuva boş. “Bir yuva boşalınca” diyor Selin, “bir başkası dolar.”', 'selin_sir'],
      [N, 'Selin sana bakıyor. Gözleri yorgun, mutlu, korkmuş. Hepsi birden. “Yarın” diyor. “Yarın her şey bitecek. Ya da başlayacak. Bilmiyorum.” Ihlamuru ya da nane limonu bırakıp dizlerini kucaklıyor.'],
      ['selin', 'Bugün tablo sendeydi. Hiç açmadım. Biliyor musun, hayatımda ilk kez bir günü tablosuz geçirdim. Masalar yine dizildi. Işıklar yine yandı. Kimse ölmedi. Ben bunu otuz bir yıl bilmeden yaşamışım.'],
      [N, 'Selin gözlerini kapatıp erik ağacının dallarının arasından gökyüzüne bakıyor. Yokuştan aşağı, masaların arasından, Hayriye Hanım’ın sesi geliyor: “Sarmalar hazır! Limon az!” Selin gülüyor. “Annem söylemiş” diyor. “Limon az. Annem her şeye karışıyor. İyi ki karışıyor.”'],
      [N, 'Çantanda bir şey var. İki aydır taşıyorsun. Melahat Hanım’ın çekmecesinden çıkan, annenin gelinlik kalıbı. “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Anneannenin parmak izi. Düğün sabahı sürpriz olacaktı. Şimdi bu gece de olabilir.', 'kalip_surpriz'],
      [N, 'Selin yanına yer açıyor minderin üstünde. Ne yapacaksın?']],
      ipucu: 'Düğünden önceki gece bir ablanın yanında son kez kardeş olarak oturuyorsun. Ona bir hatıra, bir kehanet ya da bir çocukluk verebilirsin. Yarın sabah ilk ne hatırlayacağını sen seçiyorsun.',
      choices: [
        { t: 'Çantadan annenin gelinlik kalıbını çıkar, ver', to: 'i8', if: 'kalip_surpriz', set: 'selin_kalip', guven: { selin: +1 }, toast: 'Selin kalıbı açtı. “Bel iki parmak daralt.” Güldü.' },
        { t: '“Yarın her şey ters gidecek, abla. Ve güzel olacak. Bu ailede böyle.”', to: 'i8', set: 'selin_ters', guven: { selin: +1 }, toast: 'Selin bir kahkaha attı. Ağacın dalları titredi.' },
        { t: 'Yanına uzan. Çocukken yaptığınız gibi. Yıldız say.', to: 'i8', set: 'selin_uyku', guven: { selin: +1 }, toast: 'Selin on ikiye kadar saydı. Sonra sustu.' }] },

    i8: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Kalıbı çıkarıp veriyorsun. Selin açıyor. “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Okuyor; gülüyor. “Annem” diyor. “Annem heyecanlanmış.” Kalıbın kenarındaki mavi parmak izine dokunuyor. “Anneannem.” Kalıbı gelinliğin yanına asacak; yukarıda, Turgut Dayı’nın odasında. Yarın sabah üç kuşak aynı askıda.', 'selin_kalip'],
      [N, '“Yarın her şey ters gidecek.” Selin bir kahkaha atıyor; erik ağacının dalları titriyor. “Tabloda ters giden her şeyin yanında bir yedek plan var” diyor. “Ama yedek planlar da ters gidecek. Biliyorum. İlk kez bunu biliyorum ve korkmuyorum.” Nane limonu bitiriyor.', 'selin_ters'],
      [N, 'Minderin üstüne uzanıyorsun. Selin yanına. Çocukken anneannenin bahçesinde yaptığınız gibi yıldız sayıyorsunuz. Selin on ikiye kadar sayıyor, sonra susuyor. Uyumuş. Ayaklarında spor ayakkabılar. Üstüne anneannenin şalını örtüyorsun.', 'selin_uyku'],
      [N, 'Gece on bir. Yokuşun dibi. Kuzguncuk iskelesi. Fener yanıyor. İskelenin tahtaları ip ışıklarının son halkasıyla aydınlanmış; annen ipi buraya kadar germiş. Su sakin. Karşıda Avrupa yakasının ışıkları.'],
      [N, 'Yokuştan iskeleye inerken masaların arasından geçiyorsun. Her masanın üstünde bir ekmek, kalp biçiminde, bir peçeteye sarılı. Her peçetenin üstünde bir ad. Selin’in tablosundan; Arda yazmış. Senin adını gördüğün masada başka bir ad daha var. Kimin olduğunu karanlıkta okuyamıyorsun.'],
      [N, 'On biri yirmi geçe bir uçak kalkacak. On biri kırk geçe bir başkası. İkisi de havalimanından; Kuzguncuk’tan bir saat. Bu saatte burada olan biri o uçaklara binmeyecek demektir. Bu saatte burada olmayan biri binecek demektir.'],
      [N, 'Cebinde bir şey var. Yokuşta, masaların arasında, peçetenin üstünde adınla birlikte yazılı olan öbür adı okuyamamıştın. İskelenin fenerinin altında peçeteyi çıkarıyorsun. Arda’nın yazısı. Senin adının yanında bir boşluk ve bir soru işareti. Arda da bilmiyor; kimin yanında oturacağını sana bırakmış.'],
      [N, 'İskelenin tahtaları ayaklarının altında. Bu ay bu iskelede kaç kez oturdun, sayamazsın. Bayramın ilk akşamı, vedanın sonu, yokuşun dibi. Her seferinde yanında biri vardı. Bu gece kim olacak?'],
      [N, 'Ege’ye “Git” demiştin. Ege on gibi yokuştan aşağı inmişti, sırt çantası omzunda. Ses masasına bir liste bıraktı: yarının bütün şarkıları, sırasıyla. Listenin en altında: “Görüldü. Sona.”', 'berlin_git'],
      [N, 'Ege’ye “Kal” demiştin. Ege Berlin’e bir mesaj yazdı ve telefonunu ses masasının üstüne ters koydu. Telefon hâlâ orada; ters. Ege nerede, bilmiyorsun.', 'berlin_kal'],
      [N, 'Ege’ye “Sen karar ver” demiştin. Ege akşama kadar karar verecekti. Akşam oldu. Karar verdi mi, bilmiyorsun. Ses masasının üstünde bir kâğıt: “Akşam on bir. İskele. Bir şey söyleyeceğim.”', 'berlin_sen'],
      [N, 'Alaz’a “Kapağı çek” demiştin. Alaz ışıldağı Fethi Bey’e emanet edip akşamüstü gitti. Gitmeden önce ışıldağın direğine bir anlık fotoğraf iliştirdi: yokuş, boş, akşam ışığında. Arkasında: “Yarın altıyı on iki geçe. Benim yerime bak.”', 'kapak_git'],
      [N, 'Alaz’a “Düğünü çek” demiştin. Alaz dergiye bir mesaj yazıp telefonunu ışıldağın direğine yasladı. Telefon hâlâ orada. Alaz nerede, bilmiyorsun.', 'kapak_kal'],
      [N, 'Alaz’a “Sen karar ver” demiştin. Alaz akşama kadar karar verecekti. Işıldağın direğinde bir not: “İskele. On bir. Işık orada.”', 'kapak_sen'],
      [N, 'İskelenin ucunda, bir babanın üstünde, biri oturuyor. Kucağında dedenin gitarı. Telleri karanlıkta parlıyor. Suya bakıyor.', '!berlin_git'],
      [N, 'İskelenin ucu boş. Babanın üstünde yalnızca bir martı. Ege şu an bir taksinin arka koltuğunda, havalimanı yolunda olmalı.', 'berlin_git'],
      [N, 'Fenerin altında biri duruyor. Boynunda küçük makine. Elinde bir şey çeviriyor; sarı, yuvarlak. Bir limon.', '!kapak_git'],
      [N, 'Fenerin altı boş. Alaz şu an bir başka taksinin arka koltuğunda olmalı; yirmi dakika arayla, aynı yolda.', 'kapak_git'],
      [N, 'Gece yarısına bir saat var. Ne yapacaksın?']],
      ipucu: 'Gece yarısından önceki son saat. Kimin yanına gidersen, yarın düğünde ilk dans şarkısı çalarken onun nerede duracağını biliyor olacaksın.',
      choices: [
        { t: 'Gitarın olduğu tarafa. Ege’ye.', to: 'i9', if: '!berlin_git', set: 'gece_ege', guven: { ege: +1 }, toast: 'Gitarın teli bir kez titredi.' },
        { t: 'Fenerin altına. Alaz’a.', to: 'i9', if: '!kapak_git', set: 'gece_alaz', guven: { alaz: +1 }, toast: 'Fenerin ışığında bir limon parladı.' },
        { t: 'İskelenin başında dur. Kimseye gitme. Bu gece suya bak.', to: 'i9', set: 'gece_yalniz', toast: 'Su sakindi. Sen de.' }] },

    i9: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'İskelenin ucuna yürüyorsun. Gitarın teli bir kez titriyor. Ege. Uçağa binmemiş. “Berlin’e bir mesaj yazdım” diyor. “Albümü burada kaydedeceğim. Alt katta. Kırk yıllık bir takvimin önünde. Stüdyo kabul etti. Uzaktan.”', 'gece_ege'],
      [N, 'Ege gitara bir akor basıyor. “Görüldü” diyor. “Yarın sona çalacaktım. Ama bu gece başa çalıyorum. Sana.” Çalıyor. Son kıtayı bu sefer sen söylüyorsun; iki aydır biliyorsun. İskelenin ışıkları suyun üstünde titriyor.', 'gece_ege'],
      [N, 'Fenerin altına yürüyorsun. Fenerin ışığında bir limon parlıyor. Alaz. Elinde limon, boynunda yalnızca küçük makine. Uçağa binmemiş. “Dergiye yazdım” diyor. “Kapağı bir sonraki ay çekeceğim. Balonlar bekler. Güneş her sabah doğar. Ama bu yokuştan bir gelin bir kere iner.”', 'gece_alaz'],
      [N, 'Alaz küçük makineyi kaldırıp ikinizi çekiyor; kolunu uzatarak, makineyi ters tutarak. Kâğıt çıkıyor. Dokuzuncu. Bu sefer ikiniz. Alaz kâğıdı ortadan, dikkatle, ikiye bölüyor. Yarısını sana veriyor. “Bunu kimse bantlamasın” diyor. “Yarın birleştiririz.”', 'gece_alaz'],
      [N, 'İskelenin başında duruyorsun. Kimseye gitmiyorsun. Suya bakıyorsun. İskelede kim kaldıysa bir süre seni izliyor, sonra yokuşa doğru yürüyor. Yanından geçerken bir şey demiyor. Yalnızca başını sallıyor.', 'gece_yalniz'],
      [N, 'Su sakin. Bir vapur geçiyor, son vapur. Dalgaları iskelenin altında konuşuyor. Bu ay herkes bir şey söyledi; yanlış gruba, doğru kişiye. Bu gece sen hiçbir şey söylemedin. Belki yarın.', 'gece_yalniz'],
      [N, 'Ege biraz sonra ses masasının başında bir kaset takıyor. Kemal Bey’in teybine. Yokuşun tepesinden, çok kısık, bütün mahalleye bir şarkı yayılıyor; sonra susuyor. Bir deneme. Sana bakmıyor. Ama şarkı Görüldü.', 'gece_ege'],
      [N, 'Ayrılırken Alaz limonu senin cebine koyuyor. “Elinde bir şey olsun” diyor. “Yarın gelin yokuşu inerken ellerin titreyecek. Limonu sık.” Gülüyor. Yokuştan yukarı çıkıyor; ışıldağın direğine kadar, bir kez dönüp bakıyor.', 'gece_alaz'],
      [N, 'Gece yarısı. Saat on ikiyi gösteriyor ve tam o anda telefonun titriyor. Karacalar Resmi. Anneanne. Yazılı. Büyük harflerle: “DÜĞÜN GÜNÜ. HERKES UYUSUN. BEN UYUMAYACAĞIM.”'],
      [N, 'Altında annen: “Ben de.” Baban: “Ben de.” Selin, minderin üstünden ya da yukarıdan: “Ben uyuyorum.” Sonra bir dakika sonra: “Uyuyamıyorum.” Arda: “Defne de uyumuyor.” Kemal Bey, grupta değil ama Defne’nin telefonundan: “Uyusunlar.”'],
      [N, 'Bir dakika sonra grupta bir mesaj daha. Turgut Dayı: “Anne, ben de uyumuyorum.” Altında, Nebahat Hanım, kim eklediyse onu: “Tutanağa geçti.” Grup on dakika kahkaha simgeleriyle doluyor. Sonra yavaş yavaş susuyor.'],
      [N, 'Yokuşun tepesinde anneannenin evinin bütün ışıkları yanıyor. Alt kat da. Erik ağacından iskeleye kadar ip ışıkları. Elli iki masa, kırk mum, dört yüz sandalye. Bir yokuş bir düğünü bekliyor. Sabaha yedi saat var. Düğüne on sekiz.']],
      gelecek: 'Düğün günü. Kuzguncuk yokuşunda bir mahalle düğünü: yanlış gruplardan doğru kişilere ulaşan bütün sırlar aynı yokuşta, bir gelin altıyı on iki geçe yokuşu inerken.' }
  }
};
