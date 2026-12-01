import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yanlış Masa · Sezon uzatması · Bölüm 10 (final): "Yüzük Töreni"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun sonlarıyla (`end`) biter. Sonlar sonlar.js'te; hikâyenin `sonlar`
// sözlüğünde de aynı kimlikle durur. 3. bölümün eski final kararı (d4b'nin "Sen nereye koşacaksın?" sorusu) ve d5a-d5c
// buraya taşındı; metinleri yüzük törenine göre yeniden yazıldı.
// Akış: kulis (Nermin Teyze yüzükleri ve martının balkonuna bıraktığı peçeteyi aynı kutuya koymuş) > salon (yerin, Toprak
// İzmir'den dönüyor) > suçlama (Martı Hesabı kim? Saadet seçeneği delil_bantli_lens ya da delil_zarf_koku ile açılır) >
// Saadet Hanım'ın itirafı > Hilmi Bey'in sorusu > yüzük anı, martı kutuyu kapar > son karar > d5a / d5b / d5c / e_kac.
//
// Mekânlar: oda (gazinonun kulisi), gazino (salon), bahce (gece terası, 'yali' ışığı), iskele (gazinonun iskelesi, gece).
// Önceki bölümlerden okunan bayraklar: masa_yedi, masa_deniz, masa_toprak, izmir_git, izmir_kal, izmir_telefon, oto_ayna,
//   oto_sen, oto_bos, nermin_evet, nermin_bekle, nermin_kendi, hilmi_toren, hilmi_yavas, hilmi_simdi, bora_guvercin,
//   bora_kartsiz, bora_prova, simit_bol, simit_sakla, simit_ver, soz_tahmin, imza_git, imza_kal, imza_sart, taslak_sen,
//   ayakkabi_deniz, ayakkabi_toprak, ayakkabi_yalniz, acik_soz, defter, rulo_al, sukran_dans.
// Bu bölümün bayrakları: ezgi_ayna / ezgi_kutu / ezgi_teyze, selam_deniz / selam_toprak / selam_masa,
//   sucla_saadet / sucla_sukran / sucla_toprak / sucla_yok, saadet_saril / saadet_gul / deniz_saril,
//   sandalye_son / mikrofon_ver / uzaktan, son_deniz / son_toprak / son_nermin / son_kapi,
//   takas_son / itiraf, kadraj / masa7_don, defter_ac / kendi_masam.

export const cast = {};

const T = 'yali'; // gece terası

export const bolum10 = {
  start: 'y0',
  nodes: {
    y0: { set: 'oda', bolum: 'Bölüm 10 · Yüzük Töreni', on: ['ezgi', 'nermin'], lines: [
      [N, 'Tören akşamı. Gazinonun kulisi. Aynanın çevresindeki ampullerden biri hâlâ yanıp sönüyor; bir ay önce de öyleydi. Kimse değiştirmemiş. Bazı şeyler bir düğünden ötekine aynı kalır.'],
      [N, 'Ezgi aynanın önünde. Gelinlik değil bu sefer; açık mavi bir elbise, sade. Saçında yine o küçük taç. Parmağında hiçbir şey yok. Bu gece orası dolacak. Martı izin verirse.'],
      [N, 'Kulisin duvarında bir ay önceki afişler. Kabarık saçlı şarkıcı, mikrofonu kalbine bastırmış. Birisi afişin köşesine küçük bir kâğıt iliştirmiş: “Ağlamayı bitirdim. Şarkıya geçiyorum. C.” Ceren’in el yazısı.'],
      [N, 'Aynanın kenarına bir şey sıkıştırılmış. Bir vapur bileti. Teyzenin el yazısıyla “Şahit.” Adada Ezgi’ye verdiğin bilet ya da onun ikizi. Ezgi saklamış. Bir aydır aynanın kenarında.'],
      ['ezgi', 'Bir ay önce bu aynaya bakıp kalbim küt küt atıyordu. Bugün de atıyor. Ama başka. Bir ayda evlendim, balayına gittim, kocamdan kaçtım, kocama döndüm. Annem nişanlandı galiba. Sırada ne var?'],
      [N, 'Ezgi bunu söylerken sana aynadan bakıyor. Sırada ne var sorusu senin için. Bir ay önce bir peçeteye bir sözleşme yazmıştın. Bu gece o peçetenin bir maddesi bir kutuda.'],
      [N, 'Ezgi seni aynada görüyor. Dönmüyor. Önemli şeyleri hep aynadan söyler. Ama bu sefer bir şey söylemiyor; yalnızca gülüyor. Bir aydır ilk kez aynaya gülen bir Ezgi.'],
      [N, 'Kapı açılıyor. Çalınmadan. Nermin Teyze. Topuz yerinde, ruj yerinde, yakasında gümüş bir kuğu. Elinde kırmızı kadife bir kese. Kesenin ağzı sıkıca bağlanmış.'],
      ['nermin', 'Yüzükler. Söz verdiğim gibi. Yerlerinde. Dün gece kimse uyumadı, biliyorum. Ben de uyumadım. Kırk yıl önce de uyumamıştım.'],
      [N, 'Teyzen keseyi açıyor. İçinden kadife, lacivert kutu çıkıyor. Martının gagasının izleri hâlâ kadifenin üstünde. Kutuyu açıyor. İki yüzük. Ve yüzüklerin altında katlanmış, yıpranmış, bir kenarında diş izi olan bir peçete.'],
      ['nermin', 'Dün gece yarısı martı balkonuma geldi. Çamaşır ipimin üstüne kondu. Gagasında bu vardı. Ben de ona bir simit verdim. Pazarlık. Kırk yıllık çöpçatanım; martıyla da anlaşırım.'],
      ['nermin', 'Okumadım. Yemin ederim. Biraz okudum. Bir kelime. Gerisini okumadım. Onu okuyacak olan belli.'],
      [N, 'Teyzen bunu söylerken yanakları kızarıyor. Hangi kelimeyi okuduğunu söylemiyor. Ezgi aynadan annesine bakıyor; kırk yıllık bir kadının bir kelimeyle kızarmasına.'],
      ['ezgi', 'Anne. Hangi kelime?'],
      ['nermin', 'Ben karışmam.'],
      [N, 'Deniz’in peçetesi. Madde 4. Bir aydır kayıp, bir haftadır bir yuvada, bir gecedir bir kesede. Şimdi bir yüzük kutusunda, iki altın halkanın altında.'],
      [N, 'Peçetenin boş yerine sen bir cümle yazmıştın; Deniz onu göğüs cebinde taşıyor. Şimdi iki peçete aynı salonda. Birinin ne dediğini sen biliyorsun, öbürünün ne dediğini o.', 'taslak_sen'],
      [N, 'Ayakkabının altını hatırlıyorsun. Bir ay önce Ezgi’nin gelinlik ayakkabısına adını Deniz’in adının yanına yazmıştın. Ezgi bu gece aynı ayakkabıları giymiş. Tabanında isimler hâlâ duruyor; biraz silik.', 'ayakkabi_deniz'],
      [N, 'Ayakkabının altını hatırlıyorsun. Bir ay önce adını Toprak’ın adının yanına yazmıştın. Ezgi bu gece aynı ayakkabıları giymiş. “Plan B” diye fısıldıyor annesine. Teyzen gülmüyor ama kaşı kalkıyor.', 'ayakkabi_toprak'],
      [N, 'Ayakkabının altını hatırlıyorsun. Bir ay önce adını kalbin ortasına, tek başına yazmıştın. Ezgi bu gece aynı ayakkabıları giymiş. “Hâlâ silinmedi” diyor. “Çok dans etmem lazım.”', 'ayakkabi_yalniz'],
      [N, 'Kulisin kapısının altından salonun sesleri sızıyor. Garsonların tabak sesi, bir çocuğun koşuşu, bir mikrofonun denenmesi. Bir ay önceki gibi. Düğünlerin de törenlerin de sabahı hep aynı sesle başlar.'],
      [N, 'Teyzen kutuyu kapatıyor. Sana uzatıyor. Ezgi aynadan bakıyor. Kutu iki kadının arasında, havada. Ne yapacaksın?']],
      ipucu: 'Kutunun içinde iki yüzük ve bir söz var. Onu kime verirsen, bu gecenin ilk kapısını o açacak.',
      choices: [
        { t: 'Kutuyu Ezgi’ye ver: “Senin törenin. Senin yüzüklerin.”', to: 'y1', set: 'ezgi_kutu', guven: { nermin: +1 } },
        { t: 'Kutuyu teyzene geri ver: “Sen kurdun bu masayı teyze. Sen taşı.”', to: 'y1', set: 'ezgi_teyze', guven: { nermin: +1 } },
        { t: 'Kutuyu cebine koy: “Martıya karşı benim cebim. Bu gece ben taşırım.”', to: 'y1', set: 'ezgi_ayna', guven: { deniz: +1 } }] },

    y1: { set: 'gazino', on: ['deniz', 'toprak', 'nermin'], lines: [
      [N, 'Ezgi kutuyu alıyor, aynaya bakıyor, kutuyu göğsüne bastırıyor. “Benim” diyor. Sonra annesine dönüyor. Yüzüne. Aynadan değil. Teyzen bir an ne yapacağını bilemiyor. Sonra kızına sarılıyor. Topuzundan bir toka düşüyor.', 'ezgi_kutu'],
      [N, 'Teyzen kutuyu alıyor. Rugan çantasına değil; elinde tutuyor. “Kırk yıl herkesin yüzüğünü taşıdım” diyor. “Bir kez daha taşırım.” Ezgi annesine gülümsüyor. Aynadan değil, yüzüne.', 'ezgi_teyze'],
      [N, 'Kutuyu cebine koyuyorsun. Teyzen bakıyor, sonra başını sallıyor. “Organizatör” diyor. “Sonunda gerçekten.” Ezgi aynadan göz kırpıyor. Cebinin üstüne iki kez hafifçe vuruyorsun.', 'ezgi_ayna'],
      [N, 'Salon. Aynı gazino, aynı avize, aynı kristaller. Ama bu gece başka. Masalarda beyaz örtüler, her masada bir kuğu, her kuğunun yanında bir simit. Teyzenin “Simit yasak” notu bir gecede fikir değiştirmiş.'],
      [N, 'Kuğuların hepsi aynı elden. Boyun kıvrımları aynı, gagaları düzeltilmiş. Kaç tane olduklarını saymıyorsun. Ama bir garson sayıyor; nişandaki börek garsonu. “Yüz on iki” diyor. “Yine bir tane fazla.”'],
      [N, 'Girişte bir şövale. Bir oturma planı. Bu sefer kartonda değil; Toprak’ın sergideki fotoğraflarının arkasına yazılmış. Her masa bir fotoğraf. Masa 7’nin fotoğrafı: bir sağdıç, masaların altında, iki dizinin üstünde.'],
      [N, 'Nikâh masasının yerinde yüzük masası. Üstünde kadife bir yastık, boş. Yanında bir kürsü ve bir mikrofon. Teras kapısı kapalı. Ama kapının ardında, dışarıda, numarasız küçük bir masa ve üstünde bir tabak simit.'],
      [N, 'Masa 7 yine aynı yerde. Kalp biçimli aranjman, üçüncü kez aynı çiçekçiden. Mimar ile Ceren yan yana; Ceren’in bileği çıplak. Dişçi ile Melis el ele. Bebek bu sefer yürüyor; masanın etrafında daireler çiziyor.'],
      [N, 'Dayı oğlu böreklerin başında. Teyzenin kırk tepsisinden ilkine el atmış. Dişçi ona bir diş ipi uzatıyor; dayı oğlu ipe bakıp böreğe devam ediyor. Mimar ikisini izleyip “Yük dağılımı” diyor. Kimse anlamıyor.'],
      [N, 'Ezgi ile Bora girişte misafirleri karşılıyor. Bora’nın takımı gerçek; kravatı düz, ayakkabıları boyalı. Bir hala Bora’ya “Damat bey, işler nasıl?” diye soruyor. Bora “Yedinci kat” diyor. “Martı çıkmıyor.”'],
      [N, 'Kartın Masa 7’de. Kendi seçtiğin yer. Mimar sana sandalye çekiyor. Dişçi bir kartvizit uzatıyor; bu sefer yeni bir adresle, Melis’in çizdiği bir harita arkasında.', 'masa_yedi'],
      [N, 'Kartın yüzük masasının yanında, sağdıcın sandalyesinin yanında. Deniz sandalyesinin arkasında duruyor. Seni görünce sandalyeni çekiyor. Eli titremiyor.', 'masa_deniz'],
      [N, 'Kartın teras kapısının yanında, fotoğrafçının yerinde. Toprak’ın makine çantası sandalyenin altında. Kartın yanına kalemle küçük bir yıldız çizilmiş. Teyzenin yıldızı.', 'masa_toprak'],
      [N, 'Deniz yüzük masasının yanında. Lacivert takım, yeşil çorap, yeni ayakkabılar. Kravatı yok; o hâlâ bir yuvada. Göğüs cebine dokunuyor. Bir alışkanlık; ama bu gece cebinde peçete yok. Peçete kutuda.'],
      [N, 'Deniz peçetenin kutuda olduğunu bilmiyor. Teyzen ona söylememiş. Kimse söylememiş. Deniz yalnızca yüzüklerin bulunduğunu biliyor. Yüzükler bulununca okuyacağım demişti. Bir ay önce. Bu salonda.'],
      [N, 'Deniz’in cebinde imzalı bir sözleşme var. Pazartesi bir gemi. Bir yıl. Deniz bunu bu gece hiç söylemiyor; ama ara sıra pencereye, denize bakıyor.', 'imza_git'],
      [N, 'Deniz’in cebinde imza yok. Gemi başka bir haritacıyla gidecek. Deniz bu gece pencereye hiç bakmıyor. Yalnızca salona; masalara, sana.', 'imza_kal'],
      [N, 'Kaptanın verdiği bir ay bu gece doluyor. Deniz saatine bakıyor; bir aydır ilk kez bir şeyin bitmesini beklemiyor, başlamasını bekliyor.', 'imza_sart'],
      [N, 'Kapı açılıyor. Toprak. Fötr yamuk, ceket omzunda, gözleri yorgun ama parlak. İzmir’den gelmiş. Altı uçağı. Bir elinde makine, öbüründe bir kâğıt.', 'izmir_git'],
      ['toprak', 'Ev sahibi imzaladı. Galericinin parası ve Deniz’in haritası. Hanın koruma kararını görünce fiyatı yarıya indirdi. Vitrin benim. Babamın gelini hâlâ vitrinde gülüyor.', 'izmir_git'],
      [N, 'Kapı açılıyor. Toprak. Fötr düz, ceket ütülü. İzmir’e gitmedi. Ev sahibine bir mektup yazdı. Bu sabah ev sahibi aradı. Toprak telefonu sana gösteriyor: “Mektubunuzu okudum. Babanızı tanırdım. Vitrin sizindir.”', 'izmir_kal'],
      [N, 'Kapı açılıyor. Toprak. Arkasından Deniz’in kahkahası. İkisi bütün sabah telefonda ev sahibiyle konuşmuşlar; biri tapu okumuş, biri fotoğraf anlatmış. Ev sahibi sonunda “Peki” demiş. “Bir haritacıya ve bir fotoğrafçıya hayır denmez.”', 'izmir_telefon'],
      [N, 'Toprak’ın göğüs cebinde bir film rulosu kutusu. Siyah, küçük, etiketi sararmış. Babasının. Toprak cebine dokunuyor; Deniz’in göğüs cebine dokunuşunun aynısı. Bir ayda birbirlerinden bunu da öğrenmişler.'],
      [N, 'Toprak salonu bir kez süzüyor; masaları, ışığı, kalabalığı. Sonra seni buluyor. Deniz de seni buluyor. Salonun iki ucundan, aynı anda. Kime ilk gideceksin?']],
      ipucu: 'Bu gece herkesin bir yeri var. İlk kime gittiğin, gecenin sonunda kimin yanında olacağını değiştirebilir.',
      choices: [
        { t: 'Deniz’in yanına git', to: 'y2', set: 'selam_deniz', guven: { deniz: +1 } },
        { t: 'Toprak’ın yanına git', to: 'y2', set: 'selam_toprak', guven: { toprak: +1 } },
        { t: 'Masa 7’de otur, ikisine de el salla', to: 'y2', set: 'selam_masa', guven: { nermin: +1 } }] },

    y2: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Deniz’in yanına gidiyorsun. Deniz bir şey söylemiyor. Elini cebinden çıkarıp bir an havada tutuyor. Sonra elinin üstüne koyuyor. Kınanın olduğu yere. İz yok artık. Ama yer aynı.', 'selam_deniz'],
      [N, 'Toprak’ın yanına gidiyorsun. Toprak fötrünü çıkarıyor. “Döndüm” diyor. Sonra makinesini sana uzatıyor. “Bu gece sen tut. Ben bakarım.”', 'selam_toprak'],
      [N, 'Masa 7’de oturuyorsun. İkisine de el sallıyorsun. İkisi de aynı anda el sallıyor; sonra birbirlerine bakıp gülüyorlar. Mimar “Statik denge” diyor. Ceren “Sus” diyor.', 'selam_masa'],
      [N, 'Mikrofon cızırdıyor. Salon irkilmiyor; artık alıştı. Nermin Teyze kürsüde. İki eliyle mikrofonu tutuyor; bir ödül gecesinin sunucusu gibi. Ama bu sefer sesi alçak değil. Sesi yerinde.'],
      [N, 'Teyzen konuşmaya başlamadan önce salonu bir kez süzüyor. Kırk yıllık bakış. Her masada kimin kimin yanında oturduğunu, kimin kime baktığını, kimin bakmadığını. Bu sefer hiçbirini deftere yazmıyor.'],
      ['nermin', 'Sevgili misafirler. Bir ay önce bu salonda bir martı yüzükleri kaçırdı. Bu gece yüzükleri takacağız. Ama önce bir hesap kapanacak. Kırk yıllık bir hesap.'],
      ['nermin', 'Bir aydır aile grubuna bir martı fotoğraf atıyor. Herkes merak etti. Ben de. Artık biliyorum. Söz verdim, söylemeyeceğim. Ama bu gece biri söyleyecek.'],
      [N, 'Salonda bir uğultu. Bir hala “Ben biliyorum, fotoğrafçıdır!” diye fısıldıyor. Bir dayı “Damat” diyor. Bora “Ben değilim!” diye bağırıyor; masadaki herkes ona dönüyor. Ezgi kolunu sıkıyor.'],
      [N, 'Şükran Hanım masasında, inci zincirini parmaklarının arasında çeviriyor. Yanında Saadet Hanım, gözlüğünü takıp çıkarıyor. İkisi birbirine bakmıyor ama dizleri masanın altında değiyor.'],
      [N, 'Teyzen sana dönüyor. Bütün salon sana dönüyor. Masa 7, Ezgi, Bora, Hilmi Bey, Şükran Hanım, Saadet Hanım. Teyzen gülümsüyor.'],
      ['nermin', 'Bir ay önce bir peçeteyle masamı ters çevirdin. Bu ay benim dedektifimdin. Söyle bakalım yavrum. Martı Hesabı kim?'],
      [N, 'Bütün telefonlar aynı anda titriyor. Aile grubu. Martı Hesabı. Bir fotoğraf: bu salon, bu an, kürsünün önünde duran teyzen, sana bakan iki yüz kişi. Sol üst köşede ince bir çizgi. Altında: “Söyle.”'],
      [N, 'Fotoğraf bu salonun içinden çekilmiş. Masaların arasından, oturan birinin hizasından. Salonda oturan birinin elinde bir telefon. Kimin? Kimse kıpırdamıyor.'],
      [N, 'İskelede teyzenin kulağına bir isim fısıldamıştın. Teyzen ne evet demişti ne hayır. Şimdi sana bakarken o fısıltıyı hatırlıyor; gözleri parlıyor.', 'soz_tahmin'],
      [N, 'Aklında deliller dönüyor. Bir vapurun üst güvertesi; Toprak, Bora ve simit atan biri. Her karenin sol üst köşesinde aynı ince çizgi; çatlak bir cam. Bir çatıda nemli bir kuğu. Bir durağın camında metal bir zincir.'],
      [N, 'Bir zarfın kokusu; naftalin ve lavanta. Bir örgü çantanın kokusu.', 'delil_zarf_koku'],
      [N, 'Bir sergide yere düşen kapaklı bir telefon. Kamerasında sol üstten başlayan bir çatlak. Üstünde sararmış bir bant.', 'delil_bantli_lens'],
      [N, 'Şükran Hanım masasında. İnci zincir. Saadet Hanım yanında. Gözlüğü boynunda, metal zincirinde. İkisi de sana bakıyor. Toprak teras kapısının yanında, makinesi elinde. Herkes bekliyor.']],
      route: [['delil_bantli_lens', 'y2a'], ['delil_zarf_koku', 'y2a'], ['', 'y2b']] },

    y2a: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Delilleri bir bir diziyorsun aklında; bir haritacının kıyı çizgisini çizdiği gibi. Üst güvertede simit atan biri. Çatlak bir cam. Bir çatıda bir kuğu. Metal bir zincir. Bir çantanın kokusu.'],
      [N, 'Şükran Hanım’ın zinciri inci; ışığı yutar. Toprak’ın camları temiz; sen gördün ya da o gösterdi. Ezgi’nin telefonunun ekranı çatlak ama kamerası sağlam. Geriye bir isim kalıyor.'],
      [N, 'O isim bu salonda bir masada oturuyor. Önünde bir kuğu, yanında bir kuzen, kucağında bir örgü çanta. Bir aydır her şeyi görmüş ama hiçbir şey söylememiş biri.'],
      [N, 'İsim dilinin ucunda. Bir annenin çantası, bir annenin telefonu, bir annenin kuğuları. Saadet Hanım gözlüğünü takıyor. Çıkarıyor. Takıyor. Kimi söyleyeceksin?']],
      ipucu: 'Doğru isim, delillerin hepsinin baktığı yerdedir. Yanlış isim de bir şey anlatır; ama gecenin sahibine değil.',
      choices: [
        { t: '“Saadet Hanım.”', to: 'y3', set: 'sucla_saadet', guven: { nermin: +1, deniz: +1 } },
        { t: '“Şükran Hanım.”', to: 'y3', set: 'sucla_sukran', toast: 'Şükran Hanım kahkahayı bastı.' },
        { t: '“Toprak.”', to: 'y3', set: 'sucla_toprak', guven: { toprak: -1 } },
        { t: '“Ben söylemeyeceğim teyze. Kendisi söylesin.”', to: 'y3', set: 'sucla_yok', guven: { toprak: +1 } }] },

    y2b: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Delilleri aklında diziyorsun ama bir parçası eksik. Bir çizgi, bir güverte, bir zincir. Zincir iki kadının boynunda; ikisi de bu salonda, yan yana, aynı masada.'],
      [N, 'Bir fotoğrafçı da var. Kendi kamerasıyla çekmediğini söyledi. İnanmak bir fiildir; Toprak öyle demişti. Teyzen sana bakıyor. Bir isim bekliyor.'],
      [N, 'Deliller bir yere bakıyor ama sen o yeri göremiyorsun. Bir zincir, bir çizgi, bir kuğu. Zincirli gözlük takan iki kadın var bu salonda. Bir fotoğrafçı var. Kimi söyleyeceksin?']],
      ipucu: 'Eksik delille bir isim söylemek bir tahmindir. Bazen tahmin de bir cevaptır; ama gecenin sahibi onu düzeltecek.',
      choices: [
        { t: '“Şükran Hanım.”', to: 'y3', set: 'sucla_sukran', toast: 'Şükran Hanım kahkahayı bastı.' },
        { t: '“Toprak.”', to: 'y3', set: 'sucla_toprak', guven: { toprak: -1 } },
        { t: '“Bilmiyorum teyze. Kendisi söylesin.”', to: 'y3', set: 'sucla_yok', guven: { deniz: +1 } }] },

    y3: { set: 'gazino', on: ['saadet', 'deniz', 'nermin'], lines: [
      [N, 'Salon susuyor. Saadet Hanım masasından kalkıyor. Örgü çantasını koluna takıyor. Kürsüye yürüyor. Teyzen ona mikrofonu uzatıyor. Saadet Hanım gözlüğünü takıyor. Bu sefer çıkarmıyor.', 'sucla_saadet'],
      [N, 'Şükran Hanım kahkahayı basıyor. “İnci yavrum” diyor. “Işığı yutar.” Sonra yanındaki kadının elini tutup kaldırıyor. “Kuzenim söyleyecek.” Saadet Hanım kalkıyor. Kürsüye yürüyor.', 'sucla_sukran'],
      [N, 'Toprak gülüyor. Makinesini kaldırıp gösteriyor. “Telefonla çekmem” diyor. “Ama keşke ben çekseydim. Çok iyi kareler.” Sonra başıyla bir masayı gösteriyor. Saadet Hanım kalkıyor. Kürsüye yürüyor.', 'sucla_toprak'],
      [N, 'Teyzen başını sallıyor. “Kendisi söylesin” diye tekrarlıyor. Salonda bir masa gıcırdıyor. Saadet Hanım kalkıyor. Örgü çantası kolunda. Kürsüye yürüyor.', 'sucla_yok'],
      [N, 'Deniz yüzük masasının yanında donup kalıyor. Annesi. Mikrofonun önünde. Örgü çantasından kapaklı telefonu çıkarıyor. Açıyor. Ekranı salona çeviriyor. Aile grubu. Martı Hesabı.'],
      ['saadet', 'Bin dokuz yüz seksen dokuz. Bir düğün. Masa 12. Kuzenim Şükran beni oraya oturtacaktı. İkinci sandalyeye. Peçetesiyle baş edemeyen bir adamın yanına.'],
      [N, 'Teyzen gözlerini kapatıyor. Bin dokuz yüz seksen dokuz. Masa 4’ü bırakıp Masa 12’ye oturduğu gece. Kendi boş bıraktığı sandalyeye kimin oturduğunu kırk yıl hiç sormamıştı.'],
      ['saadet', 'Bir kız o sandalyeye benden önce oturdu. Yanlış masaya. Peçeteyi çatalla tabağa tutturdu. Ben de onun boş bıraktığı yere oturdum. Masa 4. Yanımda bir adam vardı. Bir haritacı. Deniz’in babası.'],
      [N, 'Salon nefesini tutuyor. Teyzen kürsünün yanında, kıpırdamıyor. Şükran Hanım masasında, mendilini gözüne bastırıyor. Hilmi Bey teyzenin arkasında, bir adım geride.'],
      ['saadet', 'Nermin Hanım o gece Masa 12’de bir peçeteyi tabağa tuttururken ben Masa 4’te bir peçeteyi katlıyordum. Bir kuğu. İlk kuğum. Yanımdaki haritacı onu aldı, cebine koydu. Otuz bir yıl cebinde taşıdı.'],
      [N, 'Deniz’in eli göğüs cebine gidiyor. Babasından kalan bir alışkanlık. Bir şeyi cebinde taşımak. Saadet Hanım oğlunun elini görüyor ve gülümsüyor.'],
      ['saadet', 'O gece fotoğraf makinem vardı. Bir fotoğraf çektim. Masa 12. Bir kız, bir adam, bir peçete. Sonra bütün ömrüm boyunca o kızın fotoğraflarını çektim. Uzaktan. Hiç söylemeden. Bana bir masa verdi çünkü. Ben de ona kareler verdim.'],
      ['saadet', 'Bu telefonun kamerası nişan sabahı çatladı. Oğlumu masaların altında çekerken düşürdüm. Bantladım. Bir aydır o bantla çektim. Oğlumun mutluluğunu. Nermin Hanım’ın mutluluğunu. Bir de bir martıyı.'],
      [N, 'Telefonun kamerasındaki bandı salona gösteriyor. Sararmış, köşeleri kalkmış. Sol üst köşeden başlayan ince çatlak avizenin ışığını kırıyor; salonun duvarına küçük, beyaz, çapraz bir çizgi düşüyor.'],
      ['saadet', 'Oğlum, kızma. Sana kızma dedim. Annen bir aydır bir martıydı.'],
      ['saadet', 'Bir de şu var. O martı. Gerçek olan. Benim değil. Ama onu ben besledim. Bir ay boyunca. Simitle. Gazinonun çatısına çıkıp. Bekçi biliyor. Yuvanın fotoğrafını ben çektim. Kuğumu orada düşürdüm.'],
      [N, 'Bekçi salonun kapısında terlikleriyle duruyor. Başını sallıyor. “Bir hanımefendi” diyor kimseye. “Her gece. Terlikle çıkardı çatıya. Ben de terlikle çıkarım. Anlaştık.”'],
      ['saadet', 'Bu gece de bir kare çektim. Az önce. Sen bir isim söylemeden önce. O kareyi aile grubuna atmayacağım. Sana vereceğim. Senin karen.'],
      [N, 'Doğru ismi söylemiştin. Saadet Hanım sana bakıyor; bir dedektife değil, bir kuğuyu sonunda doğru katlayan birine bakar gibi. Başıyla küçük bir selam veriyor.', 'sucla_saadet'],
      [N, 'Başka bir ismi söylemiştin. Saadet Hanım sana bakıp gülümsüyor; kızgın değil. “Çok iyi saklandım” diyor. “Kırk yıldır.”', '!sucla_saadet'],
      [N, 'Deniz annesine bakıyor. Uzun. Sonra gülmeye başlıyor; kısa, burnundan. Annesinin gülüşü. Sonra gülüşü titriyor. Salon bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir sırrın sonu bir sarılmayla, bir kahkahayla ya da bir sessizlikle kapanır. Hangisini seçersen, bu salon onu hatırlayacak.',
      choices: [
        { t: 'Kürsüye yürü, Saadet Hanım’a sarıl', to: 'y4', set: 'saadet_saril', guven: { deniz: +1, nermin: +1 } },
        { t: 'Ayağa kalk, alkışla: “Kırk yılın en iyi fotoğrafçısı!”', to: 'y4', set: 'saadet_gul', guven: { toprak: +1, nermin: +1 } },
        { t: 'Deniz’in yanına git, elini tut', to: 'y4', set: 'deniz_saril', guven: { deniz: +2 } }] },

    y4: { set: 'gazino', on: ['nermin', 'saadet'], lines: [
      [N, 'Saadet Hanım’a sarılıyorsun. Kürsünün önünde. Saadet Hanım bir an şaşırıyor, sonra sana sarılıyor; ince kollarıyla, sıkı. Kulağına fısıldıyor: “Kuğuyu öğrendin mi?” Öğrenmedin. “Öğrenirsin” diyor.', 'saadet_saril'],
      [N, 'Ayağa kalkıp alkışlıyorsun. Toprak da kalkıyor. Sonra Masa 7. Sonra bütün salon. Saadet Hanım alkışın içinde kıpkırmızı. Toprak ona şapkasını çıkarıp eğiliyor. Bir ustaya eğilir gibi.', 'saadet_gul'],
      [N, 'Deniz’in yanına gidiyorsun. Elini tutuyorsun. Deniz’in eli titriyor, sonra duruyor. Annesine bakıyor. “Bir aydır” diyor. “Hep sen.” Saadet Hanım başını sallıyor. Deniz gülüyor; bu sefer titremeden.', 'deniz_saril'],
      [N, 'Saadet Hanım mikrofonu teyzene geri veriyor. Teyzen alıyor ama konuşmuyor. Çünkü Hilmi Bey bir adım öne çıkıyor. Elinde kırmızı kadife küçük bir kutu.'],
      [N, 'Şükran Hanım masasından kalkıyor. Saadet Hanım’ın yanına, kürsünün dibine geliyor. İki kuzen yan yana. Kırk yıl önce bir masa planını birlikte çizen iki kız. Şükran Hanım kuzeninin elini tutuyor ve teyzene bakıyor.'],
      ['sukran', 'Nermin. Kırk yıl sustum. Kuzenim konuştu. Şimdi sıra sende. Ama bu sefer sen değil, o soracak. Dinle. Bir kere de dinle.'],
      [N, 'Hilmi Bey mikrofonu istemiyor. Mikrofonsuz konuşuyor. Salonun yarısı onu duymuyor. Teyzen duyuyor.'],
      [N, 'Gözlüğünün sapı artık bantlı değil. Yenisini almış. Bıyığı taranmış. Gri ceketin cebinde bir peçete; katlanmış. Bir kuğu. Bu sefer kuğuya benziyor. Kırk birinci deneme.'],
      ['hilmi', 'Nermin Hanım. Otuz dokuz yıl başkalarına sordum. Kabul ediyor musunuz. Emekli oldum. Bu sabah. Şimdi bir kere kendim için soruyorum. Bir sandalye. Sağ tarafınız. Kabul ediyor musunuz?'],
      [N, 'Kutuyu açıyor. İçinde yüzük yok. Bir toka var. Siyah, sedefli. Teyzenin tokasının eşi. Rahmetli eniştenin aldığı çiftin öbür teki; Hilmi Bey nikâh masasının altında iki toka bulmuş, birini bir ay saklamış.'],
      [N, 'Teyzenin eli topuzuna gidiyor. Bir ay önce bir toka geri gelmişti. Şimdi öbürü. Kırk yıllık bir çift, bir martının ve bir nikâh memurunun elinden geçip yeniden bir araya geliyor.'],
      [N, 'Ezgi annesinin arkasında duruyor. Bir şey söylemiyor. Elini annesinin omzuna koyuyor. Aynadan değil. Yüzüne bakarak.'],
      [N, 'Teyzene evet de demiştin. Teyzen tokaya bakıyor. Dudakları kıpırdıyor; bir kelime deniyor.', 'nermin_evet'],
      [N, 'Teyzene bekle demiştin. Teyzen tokaya bakıyor. Elleri kıpırdamıyor; bekliyor. Ama gözleri beklemiyor.', 'nermin_bekle'],
      [N, 'Teyzene cevabın onun olduğunu söylemiştin. Teyzen tokaya bakıyor, sonra sana. Bir sandalye bekliyor.', 'nermin_kendi'],
      [N, 'Teyzenin arkasında bir sandalye var. Boş. Kırk yıldır teyzen başkalarının sandalyesini çekti. Ne yapacaksın?']],
      ipucu: 'Teyzenin cevabı onun. Ama bir sandalye, bir mikrofon ya da bir mesafe; bu cevabın nasıl duyulacağını sen belirleyebilirsin.',
      choices: [
        { t: 'Teyzenin sandalyesini çek', to: 'y5', set: 'sandalye_son', guven: { nermin: +1 } },
        { t: 'Mikrofonu teyzenin elinden alıp kürsüye koy: “Bu sefer mikrofonsuz teyze.”', to: 'y5', set: 'mikrofon_ver', guven: { nermin: +1, deniz: +1 } },
        { t: 'Masa 7’ye dön, uzaktan izle', to: 'y5', set: 'uzaktan', guven: { toprak: +1 } }] },

    y5: { set: 'gazino', on: ['ezgi', 'deniz', 'nermin', 'toprak'], lines: [
      [N, 'Sandalyeyi çekiyorsun. Teyzen oturuyor. Hilmi Bey tokayı topuzuna takıyor; eski tokanın yanına. Teyzen “Evet” diyor. Mikrofonsuz. Salonun yarısı duymuyor. Duyanlar alkışlıyor; duymayanlar onları görünce.', 'sandalye_son'],
      [N, 'Mikrofonu kürsüye koyuyorsun. Teyzen bir an elleri boş kalıyor. Sonra Hilmi Bey’in elini tutuyor. “Evet” diyor. Kırk yılın en kısa konuşması. Salon ayağa kalkıyor.', 'mikrofon_ver'],
      [N, 'Masa 7’ye dönüyorsun. Uzaktan teyzenin dudaklarının kıpırdadığını görüyorsun. Bir kelime. Hilmi Bey gözlüğünü çıkarıp siliyor. Bir daha siliyor. Masa 7 alkışlıyor; ne olduğunu sen anlatmadan.', 'uzaktan'],
      [N, 'Sonra orkestra susuyor. Işıklar kısılıyor. Ezgi ile Bora yüzük masasına yürüyor. Kutu masada, kadife yastığın üstünde. Deniz yanında; sağdıç.'],
      [N, 'Avizenin bütün kristalleri aynı anda parlıyor. Bir ay önceki gibi. Ezgi’nin elbisesinin eteği parkenin üstünde hışırdıyor. Bora’nın eli titriyor; Ezgi onu sıkıca tutuyor.'],
      [N, 'Bora yüzüğü almadan önce Ezgi’ye dönüyor. Kartsız. “Bir parkta üç hafta güvercinlerle konuştum” diyor. “Hepsine senden bahsettim.” Ezgi ağlıyor. Salon gülüyor ve ağlıyor.', 'bora_guvercin'],
      [N, 'Bora yüzüğü almadan önce Ezgi’ye dönüyor. Kartsız. Ağzını açıyor. Hiçbir şey çıkmıyor. Sonra cebinden bir misket çıkarıp Ezgi’nin avucuna koyuyor; mavi, burgulu. “Söyleyemedim” diyor. “Ama sakladım.”', 'bora_kartsiz'],
      [N, 'Bora yüzüğü almadan önce Ezgi’ye dönüyor. Provada söyledi zaten; şimdi yalnızca “Güvercinler” diyor. Ezgi gülüyor. İkisi için bir kelime yetiyor.', 'bora_prova'],
      [N, 'Deniz kutuyu açıyor. Yüzükler orada. Peçete orada. Deniz peçeteyi görüyor ve bir an kıpırdamıyor.'],
      [N, 'Peçetenin köşesinde kendi diş izi. Bir ay önceki düğün gecesinden. Deniz başparmağını o izin üstüne koyuyor. Sonra sana bakıyor; salonun öbür ucundan. Bir cümle ağzına geliyor.'],
      [N, 'Deniz kutuyu yastığın üstüne geri koyuyor. Önce yüzükler. Bora’ya. Sonra Madde 4. Haritacı sözü. Sırası belli.'],
      [N, 'Ve teras kapısı açılıyor. Kendiliğinden. Akşam rüzgârı tülleri şişiriyor. Kapının ardında, numarasız küçük masanın üstünde, simit tabağının yanında, gri sırtlı, sarı gözlü bir martı.'],
      ['deniz', 'Necdet.', 'necdet'],
      [N, 'Martı içeri süzülüyor. Avizenin çevresinde bir tur. Yüzük masasına iniyor. Kutuyu gagasıyla kapatıp alıyor; yüzüklerle, peçeteyle. Sonra terastan dışarı. Bir ay önceki gibi.'],
      [N, 'Deniz’in elleri havada kalıyor. Bir aydır, iki kez, aynı yerde, aynı kuş. Yüzü kravatın olmayan renginin rengini alıyor. Sonra bir şey değişiyor. Deniz gülüyor. Bir ay önce gülmezdi.'],
      [N, 'Salon bir an susuyor. Sonra herkes aynı anda gülmeye başlıyor. Teyzen bile. Teyzen en çok.'],
      [N, 'Hilmi Bey gözlüğünü çıkarıp siliyor. “Kırk yıl” diyor, “yüzük kayboldu, damat bayıldı, gelin kaçtı. Martı ilk. Martı ikinci de oldu.” Salonun bir köşesinden bastırılmış bir kahkaha yükseliyor.'],
      [N, 'Saadet Hanım kapaklı telefonunu açıyor, bantlı kamerasını terasa çeviriyor. Bir kare. Alışkanlık. Sonra telefonu kapatıp oğluna bakıyor. Koş, diyor bakışı.'],
      ['nermin', 'Bu sefer ben değilim! Bu sefer gerçekten ben değilim! Simidi masasına koydum! Pazarlık bitmişti!'],
      [N, 'Deniz yüzük masasının üstünden atlıyor; kadife yastık havalanıyor. Merdivenlere, iskeleye doğru koşuyor. Toprak makinesini kaldırmış, terasa doğru koşuyor. Teyzen defterini çantasından çıkarıp göğsüne bastırıyor. Salonun çıkış kapısı ise açık ve kimse ona bakmıyor.'],
      [N, 'Ezgi elbisesinin eteğini toplamış, Bora’ya bakıyor. Bora omuz silkiyor. “Yüzük olmadan da evliyiz” diyor. Hilmi Bey “Kanunen evet” diyor, “annesine göre hayır.” Teyzen başını sallıyor; Hilmi Bey’le hemfikir. Kırk yılda ilk kez birine katılıyor.'],
      [N, 'Masa 7 ayakta. Mimar terasın yüksekliğini hesaplıyor, dişçi martının gagasının kapanma kuvvetini tahmin ediyor, Melis martının uçuş rotasını bir peçeteye çiziyor. Bebek alkışlıyor.'],
      [N, 'Herkes bir yöne koşuyor. Sen nereye koşacaksın?']],
      ipucu: 'Gecenin sonunda kimin yanında olacağını bu koşu belirler. Bazı kapılar ancak kalbin yeterince açıksa görünür.',
      choices: [
        { t: 'İskeleye koş, Deniz’in peşinden', to: 'd5a', set: 'son_deniz' },
        { t: 'Toprak’la terasa çık: “Flaşın hazır mı?”', to: 'd5b', if: 'toprak>=3', set: 'son_toprak' },
        { t: 'Nermin Teyze’nin yanında kal: “Teyze, o defterde martılar da var mı?”', to: 'd5c', set: 'son_nermin' },
        { t: 'Kalabalığın arasından sessizce çıkış kapısına yürü', to: 'e_kac', set: 'son_kapi' }] },

    d5a: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'İskele salonun tam altında. Tahtaları eski ve ıslak. Bir ay önce de buradaydın. Martı iskelenin ucundaki demir babada. Tabii ki. Kutu gagasında.'],
      [N, 'Deniz babaya üç adım kala durmuş. Nefes nefese. Kravatı yok. Seni görünce omuzları bir karış iniyor.'],
      [N, 'Yukarıdan merdivenlerden inen ayak sesleri. Birileri peşinizden geliyor ama yavaşlıyor, duruyor. Galiba Ezgi onları durdurdu. Ya da Saadet Hanım. İskelede yalnızca ikiniz ve bir martı varsınız.'],
      [N, 'Martı ikinize bakıyor. Kutu gagasında sallanıyor. Hiç acelesi yok. Bir aydır bu iskelenin, bu çatının, bu salonun efendisi.'],
      ['deniz', 'Geldin. Bir ay önce de geldin. Hep geliyorsun.'],
      [N, 'Rüzgâr ikinizin arasından geçiyor. Salondan bekleme müziği geliyor; kimse ne yapacağını bilmiyor. Martı bile bekliyor. Tahtalar ayaklarınızın altında hafifçe sallanıyor.'],
      [N, 'Deniz’in gömleğinin kolları sıvalı. Bileğinde adanın dilek ağacından bir kurdele parçası; beyaz, yıpranmış. Bir ay önce bileklerinde kına vardı. Şimdi bir kurdele.'],
      [N, 'Cebinde yarım bir simit var; dün gece ikiye böldüğünüz simidin yarısı. Öbür yarısı Deniz’in cebinde.', 'simit_bol'],
      [N, 'Cebinde bir bütün simit var; dün gece Deniz’in verdiği. Bölmeden duruyor.', 'simit_sakla'],
      [N, 'Simit Deniz’in cebinde; dün gece ona geri vermiştin. Deniz cebine dokunuyor.', 'simit_ver'],
      [N, 'Ezgi’nin ayakkabısının altında, kalbin içinde, adın Deniz’in adının yanında. Bu gece dans pistinde silinmeye başlamış mıdır?', 'ayakkabi_deniz'],
      [N, 'Cebinde bir de Deniz’in kuğusu var; düğün gecesinden. Kanadı yamuk. Parmakların ona değiyor.', 'acik_soz'],
      ['deniz', 'Kutunun içinde Madde 4 var. Okuyacaktım. Martı Madde 4’ü ikinci kez aldı. Benden. Ama bu sefer haritası belli. Bu iskele. Sen. Ben. Bir martı.'],
      [N, 'Martı tüylerini kabartıyor. Kutu bir sağa, bir sola. Yukarıda teras korkuluğuna bütün tören dizilmiş. Teyzen, Hilmi Bey, Saadet Hanım, Şükran Hanım. Ezgi’nin elbisesi rüzgârda bir bayrak gibi.'],
      [N, 'Uzaktan, salonun açık pencerelerinden orkestranın beklerken çaldığı eski bir şarkı geliyor. Nişandaki şarkı. Saadet Hanım’ın mırıldandığı şarkı. Kim istedi bunu? Herhalde biri istedi.'],
      [N, 'Deniz’in gözleri seninkilerde. Simit cebinizde. Cümle ağzında. Hangisi önce?']],
      ipucu: 'Martılar pazarlığa açıktır, ama yalnızca güvenen iki kişinin uzattığı ele. Gerçeğin ise martıyla işi yoktur.',
      choices: [
        { t: 'İki yarım simidi birlikte martıya uzat', to: 'e_dans', if: 'deniz>=4', set: 'takas_son' },
        { t: '“Önce ben söyleyeceğim, Deniz.” De ve ona dön.', to: 'e_itiraf', set: 'itiraf' }] },

    d5b: { set: 'bahce', mood: T, on: ['toprak'], lines: [
      [N, 'Teras. Fenerler, saksılar, bir köşede yedek pasta. Martı korkuluğun ucunda, pastanın tam üstünde. Kutu gagasında.'],
      [N, 'Teras kapısının yanındaki numarasız masada simit tabağı yarıya inmiş. Martı pazarlığın yarısını almış, yarısını bırakmış. Bir çöpçatanın masasında kendi payını almış bir kuş.'],
      [N, 'Ezgi’nin ayakkabısının altında adın Toprak’ın adının yanında. Bunu ona hiç söylemedin. Toprak her şeyi zaten bir kare olarak görüyor.', 'ayakkabi_toprak'],
      [N, 'Toprak flaşı takıyor. Elleri hızlı ama sakin. Fötrü uçmasın diye bir elini başına bastırıyor.'],
      ['toprak', 'Martı pastanın üstünde. Flaş patlarsa kutu pastaya düşer. Bir ay önce de aynı sorun vardı. Bu sefer bir fark var. Bu sefer ben de kadraja girebiliyorum.'],
      [N, 'Terasın taşları gün boyu güneşi emmiş, hâlâ ılık. Fenerlerin ışığı Toprak’ın yüzünün bir yarısını turuncuya boyamış; öbür yarısı denizin karanlığında.'],
      [N, 'Aşağıda, iskelede, Deniz’in lacivert ceketi görünüyor. Martıya doğru bir şey söylüyor. Martı ona bakmıyor bile. Toprak aşağıya bakıyor, sonra sana. “İyi adam” diyor. “Haritası iyi.”'],
      [N, 'Sergide duvarda asılı olan kare aklına geliyor. Kendine değil, kendine bakana bakan bir adam.', 'oto_ayna'],
      [N, 'Sergide duvarda asılı olan kare aklına geliyor. Boş bir çerçeve, iki kişi, Kuzguncuk’un sabah ışığı.', 'oto_sen'],
      [N, 'Sergide duvarda asılı olan boş çerçeve aklına geliyor. Kadrajın arkası.', 'oto_bos'],
      [N, 'Cebinde babasının rulosu var. “Vitrin.” Toprak cebine bakıyor ve gülümsüyor.', 'rulo_al'],
      [N, 'Makineyi sana uzatıyor. “Sen çek” diyor. “Martıyı. Ben kutuyu yakalarım.” Kayışında “Kemeraltı, 1987.” Vizörden bakıyorsun. Martı. Pasta. Kadrajın kenarında, kollarını açmış, fötrü yamulmuş Toprak. Kimi çekeceksin?']],
      ipucu: 'Bir fotoğrafçıyı kadraja almak ona bir kapı açmaktır. Makineyi geri vermek de bir cevaptır.',
      choices: [
        { t: 'Makineyi çevir ve Toprak’ı çek', to: 'e_kare', set: 'kadraj', guven: { toprak: +1 } },
        { t: 'Makineyi geri ver: “Teşekkür ederim, Toprak. Ben Masa 7’ye dönüyorum.”', to: 'e_tac', set: 'masa7_don' }] },

    d5c: { set: 'gazino', on: ['nermin'], lines: [
      [N, 'Salon boşalmış; herkes teras kapısına ya da iskeleye koşmuş. Ön masada yalnızca Nermin Teyze kalmış; topuzunda iki toka, kucağında defter. Hilmi Bey teyzenin sandalyesinin arkasında; bir adım geride.'],
      [N, 'Teyzenin yanında beyaz saten bir ayakkabı duruyor; Ezgi koşmak için çıkarıp annesine emanet etmiş. Tabanda, kalbin ortasında, tek başına senin adın.', 'ayakkabi_yalniz'],
      [N, 'Teyzenin ruju hafif taşmış; aynaya bakmadan sürmüş olmalı. Topuzundan bir toka sarkıyor. Nermin Teyze’yi ilk kez bu kadar dağınık ve bu kadar mutlu görüyorsun.'],
      ['nermin', 'Bu sefer ben yapmadım. Gerçekten. Simidi masasına koydum. Pazarlık bitmişti. Martılar sözünü tutmaz yavrum. İnsanlar tutar. Bazen.'],
      [N, 'Teyzenin topuzunda iki toka; biri eski, biri yeni. Eniştenin aldığı çift, bir ay ayrı kaldıktan sonra yeniden yan yana. Teyzen bir elini tokalara götürüyor, dokunuyor, bırakıyor.'],
      [N, 'Hilmi Bey teyzenin omzuna bir el koyuyor. Teyzen o eli tutuyor. Sonra sana dönüyor. Salonun öbür ucundan martının çığlığı geliyor. Teyzen başını bile kaldırmıyor.'],
      [N, 'Defterin kurdelesi yok artık. Kapağı açık. Şükran Hanım’ın yeşil defteri yanında; Şükran Hanım koşarken bırakmış. İki defter, bir masada.', 'sukran_dans'],
      [N, 'Defterin arka kapağını açıyor. Üç kuşak martı. Son sayfada yeni bir mürekkep: “Gazino çatısı. Gri sırtlı. Simit pazarlığına sadık değil. Yüzük kutusu sever. Peçete de.”'],
      [N, 'Defterin kenarında, Masa 12 fotoğrafının yanında, yeni bir fotoğraf iliştirilmiş. Renkli. Bir iskele, bir bank, iki yaşlı kadın, arada bir çanta mesafesi. Şükran Hanım’ın bankından çekilmiş. Arkasında: “Doğru masa. Kırk yıl sonra.”'],
      [N, 'Defteri okumuştun. Teyzen bunu biliyor. “Sen benim defterimin ilk okuru oldun” diyor. “Annemden sonra. Saadet’ten sonra.”', 'defter'],
      [N, 'Defteri hiç okumadın. Teyzen bunu da biliyor. “Sen benim defterime hiç bakmadın” diyor. “Bunu sevdim. Ama bakmayan, içinde ne olduğunu bilmez.”', '!defter'],
      ['nermin', 'Şimdi söyle. Açayım mı? Martının adresi burada yazıyor. Ya da kapatayım, biz de herkes gibi kendi masamıza dönelim.'],
      [N, 'Teras kapısından martının çığlığı geliyor. Uzaktan Deniz’in sesi. Salonun ortasında Masa 7, kalp biçimli aranjmanıyla, boş. Teyzenin parmağı sayfaların arasında. Ne diyeceksin?']],
      ipucu: 'Bir defteri açtırmak için önce onu bir kez okumuş olmak gerekir. Masa 7 ise herkese her zaman açık.',
      choices: [
        { t: '“Aç teyze. Bu defter bir hazine.”', to: 'e_liste', if: 'defter', set: 'defter_ac', guven: { nermin: +1 } },
        { t: '“Kapat teyze. Bu gece kendi masama döneceğim.”', to: 'e_tac', set: 'kendi_masam' }] },

    ...sonlar
  }
};
