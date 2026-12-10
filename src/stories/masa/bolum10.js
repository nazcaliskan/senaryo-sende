import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yüzüğü Martı Kaptı · Sezon uzatması · Bölüm 10 (final): "Herkesin Bir Yeri"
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
    y0: { set: 'oda', bolum: 'Bölüm 10 · Herkesin Bir Yeri', on: ['ezgi', 'nermin'], lines: [
      [N, 'Yüzük töreni akşamı. Bu gece üç şey olacak: yüzükler parmaklara takılacak, Martı Hesabı kim, açıklanacak, ve Madde 4 sonunda okunacak.'],
      [N, 'Yer yine düğünün yapıldığı eski gazino, yine o kulis. Aynanın çevresindeki ampullerden biri hâlâ yanıp sönüyor. Kimse değiştirmemiş.'],
      [N, 'Ezgi aynanın önünde. Bu sefer gelinlik değil, açık mavi sade bir elbise. Saçında yine o küçük taç. Parmağı boş; bu gece dolacak, martı izin verirse.'],
      [N, 'Afişin köşesine Ceren’in el yazısıyla bir not iliştirilmiş: “Ağlamayı bitirdim. Şarkıya geçiyorum. C.”'],
      [N, 'Aynanın kenarında teyzenin el yazısıyla “Şahit” yazan bir vapur bileti. Ezgi onu adadan beri orada saklıyor.'],
      ['ezgi', 'Düğün günü bu aynaya bakıp kalbim küt küt atıyordu. Bugün de atıyor. Ama başka. Bir ayda evlendim, balayına gittim, kocamdan kaçtım, kocama döndüm. Annem nişanlandı galiba. Sırada ne var?'],
      [N, 'Bunu aynadan sana bakarak söylüyor. “Sırada ne var?” sorusu senin için. Sonra bir şey demiyor, yalnızca gülüyor. Haftalardır ilk kez aynaya gülen bir Ezgi.'],
      [N, 'Kapı çalınmadan açılıyor. Nermin Teyze: topuz yerinde, ruj yerinde, yakasında gümüş bir kuğu broş. Elinde ağzı sıkıca bağlı kırmızı kadife bir kese.'],
      ['nermin', 'Yüzükler. Söz verdiğim gibi. Yerlerinde. Dün gece kimse uyumadı, biliyorum. Ben de uyumadım. Kırk yıl önce de uyumamıştım.'],
      [N, 'Hatırlatayım: yüzükler dün gece kaybolmuştu, yerinde teyzenin imzalı peçetesi vardı. Demek ki alan teyzenmiş.'],
      [N, 'Keseden lacivert kadife kutuyu çıkarıp açıyor. Üstünde hâlâ martının gaga izleri. İçinde iki yüzük ve altlarında katlanmış, yıpranmış, kenarında diş izi olan bir peçete.'],
      ['nermin', 'Dün gece yarısı martı balkonuma geldi. Çamaşır ipime kondu. Gagasında bu vardı. Ben de ona bir simit verdim. Pazarlık. Kırk yıllık çöpçatanım; martıyla da anlaşırım.'],
      ['nermin', 'Okumadım. Yemin ederim. Biraz okudum. Bir kelime. Gerisini okumadım. Onu okuyacak olan belli.'],
      [N, 'Yanakları kızarıyor ve hangi kelimeyi okuduğunu söylemiyor.'],
      ['ezgi', 'Anne. Hangi kelime?'],
      ['nermin', 'Ben karışmam.'],
      [N, 'Deniz’in Madde 4’ü. Yirmi gündür kayıp, bir haftadır bir yuvada, bir gecedir bir kesede. Şimdi iki altın halkanın altında. Dünyanın en iyi korunan peçetesi, valla.'],
      [N, 'Boş peçeteye sen bir cümle yazmıştın, Deniz onu göğüs cebinde taşıyor. Şimdi iki peçete aynı salonda. Birinin ne dediğini sen biliyorsun, öbürününkini o.', 'taslak_sen'],
      [N, 'Ezgi düğündeki ayakkabılarını giymiş. Tabanında senin adın, Deniz’in adının yanında. Biraz silik ama duruyor.', 'ayakkabi_deniz'],
      [N, 'Ezgi düğündeki ayakkabılarını giymiş. Tabanında senin adın, Toprak’ın adının yanında. Ezgi annesine “Plan B” diye fısıldıyor; teyzenin kaşı kalkıyor.', 'ayakkabi_toprak'],
      [N, 'Ezgi düğündeki ayakkabılarını giymiş. Tabanında senin adın, kalbin ortasında tek başına. “Hâlâ silinmedi. Çok dans etmem lazım.”', 'ayakkabi_yalniz'],
      [N, 'Kapının altından salonun sesi sızıyor: tabak sesi, koşan bir çocuk, denenen bir mikrofon. Düğün akşamındaki sesin aynısı.'],
      [N, 'Teyzen kutuyu kapatıp sana uzatıyor, Ezgi aynadan bakıyor. Kutu iki kadının arasında havada. Ne yapıyorsun?']],
      ipucu: 'Kutunun içinde iki yüzük ve bir söz var. Onu kime verirsen, bu gecenin ilk kapısını o açacak.',
      choices: [
        { t: 'Kutuyu Ezgi’ye ver: “Senin törenin. Senin yüzüklerin.”', to: 'y1', set: 'ezgi_kutu', guven: { nermin: +1 } },
        { t: 'Kutuyu teyzene geri ver: “Sen kurdun bu masayı teyze. Sen taşı.”', to: 'y1', set: 'ezgi_teyze', guven: { nermin: +1 } },
        { t: 'Kutuyu cebine koy: “Martıya karşı benim cebim. Bu gece ben taşırım.”', to: 'y1', set: 'ezgi_ayna', guven: { deniz: +1 } }] },

    y1: { set: 'gazino', on: ['deniz', 'toprak', 'nermin'], lines: [
      [N, 'Ezgi kutuyu alıp göğsüne bastırıyor: “Benim.” Sonra annesine aynadan değil, yüzüne dönüyor. Teyzen bir an ne yapacağını bilmiyor, sonra kızına sarılıyor. Topuzundan bir toka düşüyor.', 'ezgi_kutu'],
      [N, 'Teyzen kutuyu alıp rugan çantasına değil, elinde tutuyor. “Kırk yıl herkesin yüzüğünü taşıdım” diyor, “bir kez daha taşırım.” Ezgi annesine aynadan değil, yüzüne bakarak gülümsüyor.', 'ezgi_teyze'],
      [N, 'Kutuyu cebine koyuyorsun. Teyzen bakıp başını sallıyor: “Organizatör. Sonunda gerçekten.” Ezgi aynadan göz kırpıyor ve sen cebinin üstüne iki kez hafifçe vuruyorsun.', 'ezgi_ayna'],
      [N, 'Aynı gazino, aynı avize. Ama bu gece başka. Her masada bir kuğu ve yanında bir simit. Teyzenin “Simit yasak” notu bir gecede fikir değiştirmiş.'],
      [N, 'Kuğuların hepsi aynı elden; boyun kıvrımları aynı, gagaları düzeltilmiş. Kaç tane olduklarını saymıyorsun, ama nişandaki börek garsonu sayıyor: “Yüz on iki. Yine bir tane fazla.”'],
      [N, 'Girişte bir oturma planı; bu sefer Toprak’ın fotoğraflarının arkasına yazılmış, her masa bir fotoğraf. Masa 7’ninki: masaların altında, dizlerinin üstünde bir sağdıç.'],
      [N, 'Nikâh masasının yerinde kadife yastıklı bir yüzük masası, yanında kürsü ve mikrofon. Teras kapısının dışında numarasız küçük bir masa, üstünde bir tabak simit.'],
      [N, 'Masa 7 yine aynı yerde, aynı çiçekçinin kalp aranjmanıyla. Mimar ile bileği çıplak Ceren yan yana, dişçi ile Melis el ele. Bebek masanın etrafında daireler çiziyor.'],
      [N, 'Dayı oğlu kırk tepsi böreğin ilkine dalmış. Dişçi ona diş ipi uzatıyor, dayı oğlu böreğe devam ediyor. Mimar: “Yük dağılımı.” Kimse anlamıyor.'],
      [N, 'Ezgi ile Bora girişte. Bora’nın takımı gerçek, kravatı düz. Bir hala: “Damat bey, işler nasıl?” Bora: “Yedinci kat. Martı çıkmıyor.”'],
      [N, 'Kartın kendi seçtiğin yerde, Masa 7’de. Mimar sana sandalye çekiyor, dişçi bu sefer Melis’in çizdiği bir haritanın arkasında yeni bir adres olan bir kartvizit uzatıyor.', 'masa_yedi'],
      [N, 'Kartın yüzük masasının yanında, sağdıcın sandalyesinin yanında. Deniz sandalyesinin arkasında duruyor ve seni görünce sandalyeni çekiyor; eli titremiyor.', 'masa_deniz'],
      [N, 'Kartın teras kapısının yanında, fotoğrafçının yerinde; Toprak’ın makine çantası sandalyenin altında. Kartın yanına kalemle küçük bir yıldız çizilmiş; teyzenin yıldızı.', 'masa_toprak'],
      [N, 'Deniz yüzük masasının yanında: lacivert takım, yeşil çorap, yeni ayakkabılar. Kravat yok; o hâlâ bir yuvada. Göğüs cebine dokunuyor ama peçete orada değil; kutuda.'],
      [N, 'Deniz peçetenin kutuda olduğunu bilmiyor; teyzen de, kimse de ona söylememiş. Yalnızca yüzüklerin bulunduğunu biliyor; bir ay önce bu salonda, yüzükler bulununca okuyacağım demişti.'],
      [N, 'Deniz’in cebinde imzalı bir sözleşme var: pazartesi bir gemi, bir yıl. Bu gece bunu hiç söylemiyor, ama ara sıra pencereye, denize bakıyor.', 'imza_git'],
      [N, 'Deniz’in cebinde imza yok; gemi başka bir haritacıyla gidecek. Deniz bu gece pencereye hiç bakmıyor, yalnızca salona, masalara ve sana bakıyor.', 'imza_kal'],
      [N, 'Kaptanın verdiği bir ay bu gece doluyor. Deniz saatine bakıyor ve bir aydır ilk kez bir şeyin bitmesini değil, başlamasını bekliyor.', 'imza_sart'],
      [N, 'Kapı açılıyor ve Toprak giriyor; fötr yamuk, ceket omzunda, gözleri yorgun ama parlak. İzmir’den altı uçağıyla gelmiş; bir elinde makine, öbüründe bir kâğıt.', 'izmir_git'],
      ['toprak', 'Ev sahibi imzaladı. Galericinin parası ve Deniz’in haritası. Hanın koruma kararını görünce fiyatı yarıya indirdi. Vitrin benim. Babamın gelini hâlâ vitrinde gülüyor.', 'izmir_git'],
      [N, 'Kapıdan Toprak giriyor, fötrü düz. İzmir’e gitmemiş, ev sahibine mektup yazmış. Bu sabah adam aramış. Toprak telefonu gösteriyor: “Mektubunuzu okudum. Babanızı tanırdım. Vitrin sizindir.”', 'izmir_kal'],
      [N, 'Kapıdan Toprak giriyor, arkasından Deniz’in kahkahası. Bütün sabah ev sahibiyle telefonda: biri tapu okumuş, biri fotoğraf anlatmış. Adam sonunda “Peki. Bir haritacıya ve bir fotoğrafçıya hayır denmez” demiş.', 'izmir_telefon'],
      [N, 'Toprak’ın göğüs cebinde babasının “Vitrin” etiketli film kutusu. Deniz’in yaptığı gibi cebine dokunuyor. Bir ayda bunu da birbirlerinden öğrenmişler.'],
      [N, 'Toprak salonu bir kez süzüp seni buluyor; Deniz de seni buluyor, salonun iki ucundan, aynı anda. Kime ilk gideceksin?']],
      ipucu: 'Bu gece herkesin bir yeri var. İlk kime gittiğin, gecenin sonunda kimin yanında olacağını değiştirebilir.',
      choices: [
        { t: 'Deniz’in yanına git', to: 'y2', set: 'selam_deniz', guven: { deniz: +1 } },
        { t: 'Toprak’ın yanına git', to: 'y2', set: 'selam_toprak', guven: { toprak: +1 } },
        { t: 'Masa 7’de otur, ikisine de el salla', to: 'y2', set: 'selam_masa', guven: { nermin: +1 } }] },

    y2: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Deniz’in yanına gidiyorsun. Bir şey demiyor. Elini bir an havada tutup senin elinin üstüne, kınanın olduğu yere koyuyor. İz yok artık ama yer aynı.', 'selam_deniz'],
      [N, 'Toprak’ın yanına gidiyorsun ve Toprak fötrünü çıkarıyor: “Döndüm.” Sonra makinesini sana uzatıyor: “Bu gece sen tut. Ben bakarım.”', 'selam_toprak'],
      [N, 'Masa 7’de oturup ikisine de el sallıyorsun. İkisi de aynı anda el sallıyor, sonra birbirlerine bakıp gülüyorlar; mimar “Statik denge” diyor, Ceren “Sus” diyor.', 'selam_masa'],
      [N, 'Mikrofon cızırdıyor ve salon artık irkilmiyor; alıştı. Nermin Teyze kürsüde, mikrofonu iki eliyle bir ödül gecesinin sunucusu gibi tutuyor; ama bu sefer sesi alçak değil, yerinde.'],
      [N, 'Teyzen konuşmadan önce salonu kırk yıllık bakışıyla süzüyor: kim kimin yanında, kim kime bakıyor. Bu sefer hiçbirini deftere yazmıyor.'],
      ['nermin', 'Sevgili misafirler. Bir ay önce bu salonda bir martı yüzükleri kaçırdı. Bu gece yüzükleri takacağız. Ama önce bir hesap kapanacak. Kırk yıllık bir hesap.'],
      ['nermin', 'Bir aydır aile grubuna bir martı fotoğraf atıyor. Herkes merak etti. Ben de. Artık biliyorum. Söz verdim, söylemeyeceğim. Ama bu gece biri söyleyecek.'],
      [N, 'Salonda uğultu. Bir hala: “Fotoğrafçıdır!” Bir dayı: “Damat!” Bora: “Ben değilim!” Herkes ona dönüyor, Ezgi kolunu sıkıyor.'],
      [N, 'Şükran Hanım masasında inci zincirini parmaklarının arasında çeviriyor; yanında Saadet Hanım gözlüğünü takıp çıkarıyor. İkisi birbirine bakmıyor, ama dizleri masanın altında değiyor.'],
      [N, 'Teyzen sana dönüyor ve bütün salon sana dönüyor: Masa 7, Ezgi, Bora, Hilmi Bey, Şükran Hanım, Saadet Hanım. Teyzen gülümsüyor.'],
      ['nermin', 'Bir ay önce bir peçeteyle masamı ters çevirdin. Bu ay benim dedektifimdin. Söyle bakalım yavrum. Martı Hesabı kim?'],
      [N, 'Bütün telefonlar aynı anda titriyor. Martı Hesabı. Bir fotoğraf: bu salon, bu an, kürsüdeki teyzen ve sana bakan iki yüz kişi. Sol üst köşede ince bir çizgi. Altında: “Söyle.”'],
      [N, 'Fotoğraf bu salonun içinden, masaların arasından, oturan birinin hizasından çekilmiş. Salonda oturan birinin elinde bir telefon var; kimin? Kimse kıpırdamıyor.'],
      [N, 'İskelede teyzenin kulağına bir isim fısıldamıştın ve teyzen ne evet ne hayır demişti. Şimdi sana bakarken o fısıltıyı hatırlıyor ve gözleri parlıyor.', 'soz_tahmin'],
      [N, 'Aklında deliller: üst güvertede Toprak, Bora ve simit atan biri. Her karenin sol üst köşesinde çatlak bir camın çizgisi. Çatıda nemli bir kuğu. Durağın camında metal bir zincir.'],
      [N, 'Bir zarfın kokusu: naftalin ve lavanta. Bir örgü çantanın kokusu.', 'delil_zarf_koku'],
      [N, 'Bir sergide yere düşen kapaklı bir telefon; kamerasında sol üstten başlayan bir çatlak ve üstünde sararmış bir bant.', 'delil_bantli_lens'],
      [N, 'Şükran Hanım masasında, inci zinciriyle; Saadet Hanım yanında, gözlüğü boynundaki metal zincirde. İkisi de sana bakıyor; Toprak teras kapısının yanında, makinesi elinde, ve herkes bekliyor.']],
      route: [['delil_bantli_lens', 'y2a'], ['delil_zarf_koku', 'y2a'], ['', 'y2b']] },

    y2a: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Delilleri sırayla diziyorsun: üst güvertede simit atan biri, çatlak bir cam, çatıda bir kuğu, metal bir zincir, bir çantanın kokusu.'],
      [N, 'Eleyelim: Şükran Hanım’ın zinciri inci, ışığı yutar. Toprak’ın objektifleri temiz. Ezgi’nin ekranı çatlak ama kamerası sağlam. Geriye bir isim kalıyor.'],
      [N, 'O isim bu salonda bir masada oturuyor. Önünde bir kuğu, yanında bir kuzen, kucağında bir örgü çanta. Bir aydır her şeyi görmüş, hiçbir şey söylememiş biri.'],
      [N, 'İsim dilinin ucunda: bir annenin çantası, bir annenin telefonu, bir annenin kuğuları. Saadet Hanım gözlüğünü takıyor, çıkarıyor, takıyor; kimi söyleyeceksin?']],
      ipucu: 'Doğru isim, delillerin hepsinin baktığı yerdedir. Yanlış isim de bir şey anlatır; ama gecenin sahibine değil.',
      choices: [
        { t: '“Saadet Hanım.”', to: 'y3', set: 'sucla_saadet', guven: { nermin: +1, deniz: +1 } },
        { t: '“Şükran Hanım.”', to: 'y3', set: 'sucla_sukran', toast: 'Şükran Hanım kahkahayı bastı.' },
        { t: '“Toprak.”', to: 'y3', set: 'sucla_toprak', guven: { toprak: -1 } },
        { t: '“Ben söylemeyeceğim teyze. Kendisi söylesin.”', to: 'y3', set: 'sucla_yok', guven: { toprak: +1 } }] },

    y2b: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Delilleri diziyorsun ama bir parça eksik. Zincir iki kadının boynunda ve ikisi de bu salonda, aynı masada, yan yana.'],
      [N, 'Bir de fotoğrafçı var; kendi kamerasıyla çekmediğini söyledi. İnanmak bir fiildir, Toprak öyle demişti; teyzen sana bakıp bir isim bekliyor.'],
      [N, 'Deliller bir yeri gösteriyor ama sen o yeri seçemiyorsun. Salonda zincirli gözlük takan iki kadın ve bir fotoğrafçı var. Kimi söyleyeceksin?']],
      ipucu: 'Eksik delille bir isim söylemek bir tahmindir. Bazen tahmin de bir cevaptır; ama gecenin sahibi onu düzeltecek.',
      choices: [
        { t: '“Şükran Hanım.”', to: 'y3', set: 'sucla_sukran', toast: 'Şükran Hanım kahkahayı bastı.' },
        { t: '“Toprak.”', to: 'y3', set: 'sucla_toprak', guven: { toprak: -1 } },
        { t: '“Bilmiyorum teyze. Kendisi söylesin.”', to: 'y3', set: 'sucla_yok', guven: { deniz: +1 } }] },

    y3: { set: 'gazino', on: ['saadet', 'deniz', 'nermin'], lines: [
      [N, 'Salon susuyor. Saadet Hanım masasından kalkıp örgü çantasını koluna takıyor ve kürsüye yürüyor; teyzen ona mikrofonu uzatıyor. Saadet Hanım gözlüğünü takıyor ve bu sefer çıkarmıyor.', 'sucla_saadet'],
      [N, 'Şükran Hanım kahkahayı basıyor: “İnci yavrum. Işığı yutar.” Sonra yanındaki kadının elini tutup kaldırıyor: “Kuzenim söyleyecek.” Saadet Hanım kalkıp kürsüye yürüyor.', 'sucla_sukran'],
      [N, 'Toprak gülüp makinesini kaldırıyor: “Telefonla çekmem. Ama keşke ben çekseydim; çok iyi kareler.” Sonra başıyla bir masayı gösteriyor; Saadet Hanım kalkıp kürsüye yürüyor.', 'sucla_toprak'],
      [N, 'Teyzen başını sallayıp “Kendisi söylesin” diye tekrarlıyor ve salonda bir sandalye gıcırdıyor. Saadet Hanım örgü çantası kolunda, kalkıp kürsüye yürüyor.', 'sucla_yok'],
      [N, 'Deniz yüzük masasının yanında donup kalıyor; mikrofonun önündeki kişi annesi. Saadet Hanım örgü çantasından kapaklı telefonu çıkarıp açıyor ve ekranı salona çeviriyor: aile grubu, Martı Hesabı.'],
      ['saadet', 'Bin dokuz yüz seksen dokuz. Bir düğün. Masa 12. Kuzenim Şükran beni oraya oturtacaktı. İkinci sandalyeye. Peçetesiyle baş edemeyen bir adamın yanına.'],
      [N, 'Teyzen gözlerini kapatıyor. Bin dokuz yüz seksen dokuz; Masa 4’ü bırakıp Masa 12’ye oturduğu gece. Kendi boş bıraktığı sandalyeye kimin oturduğunu kırk yıl boyunca hiç sormamıştı.'],
      ['saadet', 'Bir kız o sandalyeye benden önce oturdu. Yanlış masaya. Peçeteyi çatalla tabağa tutturdu. Ben de onun boş bıraktığı yere oturdum. Masa 4. Yanımda bir adam vardı. Bir haritacı. Deniz’in babası.'],
      [N, 'Salon nefesini tutuyor. Teyzen kürsünün yanında kıpırdamıyor, Şükran Hanım masasında mendilini gözüne bastırıyor; Hilmi Bey teyzenin arkasında, bir adım geride.'],
      ['saadet', 'Nermin Hanım o gece Masa 12’de bir peçeteyi tabağa tuttururken ben Masa 4’te bir peçeteyi katlıyordum. Bir kuğu. İlk kuğum. Yanımdaki haritacı onu aldı, cebine koydu. Otuz bir yıl cebinde taşıdı.'],
      [N, 'Deniz’in eli babasından kalma bir alışkanlıkla göğüs cebine gidiyor; bir şeyi cebinde taşımak. Saadet Hanım oğlunun elini görüp gülümsüyor.'],
      ['saadet', 'O gece fotoğraf makinem vardı. Bir fotoğraf çektim. Masa 12. Bir kız, bir adam, bir peçete. Sonra bütün ömrüm boyunca o kızın fotoğraflarını çektim. Uzaktan. Hiç söylemeden. Bana bir masa verdi çünkü. Ben de ona kareler verdim.'],
      ['saadet', 'Bu telefonun kamerası nişan sabahı çatladı. Sergide oğluma düğün sabahı dedim; yalandı. Oğlumu masaların altında çekerken düşürdüm. Bantladım. O günden beri o bantla çektim. Oğlumun mutluluğunu. Nermin Hanım’ın mutluluğunu. Bir de bir martıyı.'],
      [N, 'Telefonun kamerasındaki sararmış bandı salona gösteriyor. Sol üstten başlayan çatlak avizenin ışığını kırıyor; duvara küçük, beyaz, çapraz bir çizgi düşüyor. Bir ayın imzası.'],
      ['saadet', 'Oğlum, kızma. Sana kızma dedim. Annen bir aydır bir martıydı.'],
      ['saadet', 'Bir de şu var. O martı. Gerçek olan. Benim değil. Ama onu ben besledim. Bir ay boyunca. Simitle. Gazinonun çatısına çıkıp. Bekçi biliyor. Yuvanın fotoğrafını ben çektim. Kuğumu orada düşürdüm.'],
      [N, 'Bekçi salonun kapısında, terlikleriyle duruyor ve başını sallıyor. “Bir hanımefendi” diyor kimseye, “her gece terlikle çıkardı çatıya. Ben de terlikle çıkarım; anlaştık.”'],
      ['saadet', 'Bu gece de bir kare çektim. Az önce. Sen bir isim söylemeden önce. O kareyi aile grubuna atmayacağım. Sana vereceğim. Senin karen.'],
      [N, 'Doğru ismi söylemiştin. Saadet Hanım sana bir dedektife değil, bir kuğuyu sonunda doğru katlayan birine bakar gibi bakıyor ve başıyla küçük bir selam veriyor.', 'sucla_saadet'],
      [N, 'Başka bir ismi söylemiştin. Saadet Hanım sana kızgınlıkla değil, gülümseyerek bakıyor: “Çok iyi saklandım. Kırk yıldır.”', '!sucla_saadet'],
      [N, 'Deniz annesine uzun uzun bakıyor, sonra annesinin gülüşüyle, kısa ve burnundan gülmeye başlıyor; sonra gülüşü titriyor. Salon bekliyor; ne yapacaksın?']],
      ipucu: 'Bir sırrın sonu bir sarılmayla, bir kahkahayla ya da bir sessizlikle kapanır. Hangisini seçersen, bu salon onu hatırlayacak.',
      choices: [
        { t: 'Kürsüye yürü, Saadet Hanım’a sarıl', to: 'y4', set: 'saadet_saril', guven: { deniz: +1, nermin: +1 } },
        { t: 'Ayağa kalk, alkışla: “Kırk yılın en iyi fotoğrafçısı!”', to: 'y4', set: 'saadet_gul', guven: { toprak: +1, nermin: +1 } },
        { t: 'Deniz’in yanına git, elini tut', to: 'y4', set: 'deniz_saril', guven: { deniz: +2 } }] },

    y4: { set: 'gazino', on: ['nermin', 'saadet'], lines: [
      [N, 'Kürsünün önünde Saadet Hanım’a sarılıyorsun; bir an şaşırıyor, sonra ince kollarıyla sıkıca sana sarılıyor ve kulağına fısıldıyor: “Kuğuyu öğrendin mi?” Öğrenmedin. “Öğrenirsin” diyor.', 'saadet_saril'],
      [N, 'Ayağa kalkıp alkışlıyorsun; Toprak da kalkıyor, sonra Masa 7, sonra bütün salon. Saadet Hanım alkışın içinde kıpkırmızı; Toprak şapkasını çıkarıp ona bir ustaya eğilir gibi eğiliyor.', 'saadet_gul'],
      [N, 'Deniz’in yanına gidip elini tutuyorsun; Deniz’in eli titriyor, sonra duruyor. Annesine bakıyor: “Bir aydır. Hep sen.” Saadet Hanım başını sallıyor ve Deniz bu sefer titremeden gülüyor.', 'deniz_saril'],
      [N, 'Saadet Hanım mikrofonu teyzene geri veriyor; teyzen alıyor ama konuşmuyor, çünkü Hilmi Bey elinde kırmızı kadife küçük bir kutuyla bir adım öne çıkıyor.'],
      [N, 'Şükran Hanım kalkıp Saadet Hanım’ın yanına, kürsünün dibine geliyor. Kırk yıl önce bir masa planını birlikte çizen iki kuzen yan yana. Kuzeninin elini tutuyor.'],
      ['sukran', 'Nermin. Kırk yıl sustum. Kuzenim konuştu. Şimdi sıra sende. Ama bu sefer sen değil, o soracak. Dinle. Bir kere de dinle.'],
      [N, 'Hilmi Bey mikrofonu istemiyor, mikrofonsuz konuşuyor. Salonun yarısı onu duymuyor; teyzen duyuyor.'],
      [N, 'Gözlüğünün sapı artık bantlı değil, yenisini almış. Ceketinin cebinde bir peçete kuğu; bu sefer gerçekten kuğuya benziyor. Kırk birinci deneme.'],
      ['hilmi', 'Nermin Hanım. Otuz dokuz yıl başkalarına sordum. Kabul ediyor musunuz. Emekli oldum. Bu sabah. Şimdi bir kere kendim için soruyorum. Bir sandalye. Sağ tarafınız. Kabul ediyor musunuz?'],
      [N, 'Kutuyu açıyor. Yüzük değil: siyah, sedefli bir toka. Teyzenin tokasının eşi. Rahmetli eniştenin aldığı çiftin öbür teki. Hilmi Bey nikâh masasının altında iki toka bulmuş, birini bir ay saklamış.'],
      [N, 'Teyzenin eli topuzuna gidiyor. Bir ay önce bir toka geri gelmişti, şimdi öbürü. Kırk yıllık bir çift, bir martının ve bir nikâh memurunun elinden geçip yine bir araya geliyor.'],
      [N, 'Ezgi annesinin arkasında, bir şey söylemeden duruyor ve elini annesinin omzuna koyuyor; aynadan değil, yüzüne bakarak.'],
      [N, 'Teyzene evet de demiştin. Teyzen tokaya bakıyor ve dudakları bir kelimeyi deneyerek kıpırdıyor.', 'nermin_evet'],
      [N, 'Teyzene bekle demiştin. Teyzen tokaya bakıyor; elleri kıpırdamadan bekliyor, ama gözleri beklemiyor.', 'nermin_bekle'],
      [N, 'Teyzene cevabın onun olduğunu söylemiştin. Teyzen önce tokaya, sonra sana bakıyor; bir sandalye bekliyor.', 'nermin_kendi'],
      [N, 'Teyzenin arkasında boş bir sandalye var; kırk yıldır teyzen başkalarının sandalyesini çekti. Ne yapacaksın?']],
      ipucu: 'Teyzenin cevabı onun. Ama bir sandalye, bir mikrofon ya da bir mesafe; bu cevabın nasıl duyulacağını sen belirleyebilirsin.',
      choices: [
        { t: 'Teyzenin sandalyesini çek', to: 'y5', set: 'sandalye_son', guven: { nermin: +1 } },
        { t: 'Mikrofonu teyzenin elinden alıp kürsüye koy: “Bu sefer mikrofonsuz teyze.”', to: 'y5', set: 'mikrofon_ver', guven: { nermin: +1, deniz: +1 } },
        { t: 'Masa 7’ye dön, uzaktan izle', to: 'y5', set: 'uzaktan', guven: { toprak: +1 } }] },

    y5: { set: 'gazino', on: ['ezgi', 'deniz', 'nermin', 'toprak'], lines: [
      [N, 'Sandalyeyi çekiyorsun ve teyzen oturuyor; Hilmi Bey tokayı topuzuna, eski tokanın yanına takıyor. Teyzen mikrofonsuz “Evet” diyor; salonun yarısı duymuyor, duyanlar alkışlıyor, duymayanlar da onları görünce.', 'sandalye_son'],
      [N, 'Mikrofonu kürsüye koyuyorsun ve teyzenin elleri bir an boş kalıyor; sonra Hilmi Bey’in elini tutup “Evet” diyor. Kırk yılın en kısa konuşması; salon ayağa kalkıyor.', 'mikrofon_ver'],
      [N, 'Masa 7’ye dönüyorsun ve uzaktan teyzenin dudaklarının bir kelimeyle kıpırdadığını görüyorsun. Hilmi Bey gözlüğünü çıkarıp siliyor, bir daha siliyor; Masa 7 sen ne olduğunu anlatmadan alkışlıyor.', 'uzaktan'],
      [N, 'Sonra orkestra susuyor, ışıklar kısılıyor ve Ezgi ile Bora yüzük masasına yürüyor. Kutu kadife yastığın üstünde, masada; yanında sağdıç olarak Deniz duruyor.'],
      [N, 'Avizenin bütün kristalleri bir ay önceki gibi aynı anda parlıyor. Ezgi’nin elbisesinin eteği parkenin üstünde hışırdıyor, Bora’nın eli titriyor ve Ezgi onu sıkıca tutuyor.'],
      [N, 'Bora yüzüğü almadan önce Ezgi’ye dönüp kartsız konuşuyor: “Bir parkta üç hafta güvercinlerle konuştum. Hepsine senden bahsettim.” Ezgi ağlıyor; salon hem gülüyor hem ağlıyor.', 'bora_guvercin'],
      [N, 'Bora kartsız konuşmak için ağzını açıyor, hiçbir şey çıkmıyor. Cebinden mavi, burgulu bir misket çıkarıp Ezgi’nin avucuna koyuyor: “Söyleyemedim. Ama sakladım.”', 'bora_kartsiz'],
      [N, 'Bora yüzüğü almadan önce Ezgi’ye dönüyor; provada zaten söylemişti, şimdi yalnızca “Güvercinler” diyor. Ezgi gülüyor; ikisi için tek bir kelime yetiyor.', 'bora_prova'],
      [N, 'Deniz kutuyu açıyor: yüzükler orada, peçete orada. Deniz peçeteyi görünce bir an kıpırdamıyor.'],
      [N, 'Peçetenin köşesinde düğün gecesinden kalma diş izi. Deniz başparmağını o izin üstüne koyup salonun öbür ucundan sana bakıyor. Bir cümle ağzına geliyor.'],
      [N, 'Deniz kutuyu yastığın üstüne geri koyuyor: önce yüzükler, Bora’ya; sonra Madde 4. Haritacı sözü; sırası belli.'],
      [N, 'Ve teras kapısı kendiliğinden açılıyor; akşam rüzgârı tülleri şişiriyor. Kapının ardında, numarasız küçük masanın üstünde, simit tabağının yanında gri sırtlı, sarı gözlü bir martı duruyor.'],
      ['deniz', 'Necdet.', 'necdet'],
      [N, 'Martı içeri süzülüyor, avizenin etrafında bir tur atıp yüzük masasına iniyor. Kutuyu gagasıyla kapatıp yüzüklerle, peçeteyle birlikte alıyor ve terastan çıkıyor. Tekrar gösterimde.'],
      [N, 'Deniz’in elleri havada kalıyor. Bir ayda iki kez, aynı yerde, aynı kuş. Sonra bir şey değişiyor ve Deniz gülüyor. Bir ay önce gülmezdi.'],
      [N, 'Salon bir an susuyor, sonra herkes aynı anda gülmeye başlıyor; teyzen bile. Teyzen en çok.'],
      [N, 'Hilmi Bey gözlüğünü siliyor. “Kırk yıl. Yüzük kayboldu, damat bayıldı, gelin kaçtı. Martı ilk. Martı ikinci de oldu.” Bir köşeden bastırılmış bir kahkaha.'],
      [N, 'Saadet Hanım alışkanlıkla kapaklı telefonunu açıp bantlı kamerasını terasa çeviriyor ve bir kare çekiyor. Sonra telefonu kapatıp oğluna bakıyor; bakışı “Koş” diyor.'],
      ['nermin', 'Bu sefer ben değilim! Bu sefer gerçekten ben değilim! Simidi masasına koydum! Pazarlık bitmişti!'],
      [N, 'Deniz yüzük masasından atlıyor, kadife yastık havalanıyor; iskeleye koşuyor. Toprak makinesini kapıp terasa. Teyzen defterini göğsüne bastırıyor. Çıkış kapısı açık; kimse ona bakmıyor.'],
      [N, 'Ezgi Bora’ya bakıyor. Bora: “Yüzük olmadan da evliyiz.” Hilmi Bey: “Kanunen evet, annesine göre hayır.” Teyzen başını sallıyor. Kırk yılda ilk kez birine katılıyor.'],
      [N, 'Masa 7 ayakta. Mimar terasın yüksekliğini hesaplıyor, dişçi martının gagasının kapanma kuvvetini tahmin ediyor, Melis martının uçuş rotasını bir peçeteye çiziyor; bebek alkışlıyor.'],
      [N, 'Herkes bir yöne koşuyor; sen nereye koşacaksın?']],
      ipucu: 'Gecenin sonunda kimin yanında olacağını bu koşu belirler. Bazı kapılar ancak kalbin yeterince açıksa görünür.',
      choices: [
        { t: 'İskeleye koş, Deniz’in peşinden', to: 'd5a', set: 'son_deniz' },
        { t: 'Toprak’la terasa çık: “Flaşın hazır mı?”', to: 'd5b', if: 'toprak>=3', set: 'son_toprak' },
        { t: 'Nermin Teyze’nin yanında kal: “Teyze, o defterde martılar da var mı?”', to: 'd5c', set: 'son_nermin' },
        { t: 'Kalabalığın arasından sessizce çıkış kapısına yürü', to: 'e_kac', set: 'son_kapi' }] },

    d5a: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'İskele salonun tam altında; tahtaları eski ve ıslak, bir ay önce de buradaydın. Martı iskelenin ucundaki demir babada, tabii ki, kutu gagasında.'],
      [N, 'Deniz babaya üç adım kala nefes nefese durmuş, kravatsız. Seni görünce omuzları bir karış iniyor.'],
      [N, 'Yukarıdan merdivenlerden inen ayak sesleri geliyor, sonra yavaşlıyor ve duruyor; galiba Ezgi onları durdurdu, ya da Saadet Hanım. İskelede yalnızca ikiniz ve bir martı varsınız.'],
      [N, 'Martı kutu gagasında sallanırken ikinize bakıyor ve hiç acelesi yok. Bir aydır bu iskelenin, bu çatının, bu salonun efendisi; ve bunu çok iyi biliyor.'],
      ['deniz', 'Geldin. Bir ay önce de geldin. Hep geliyorsun.'],
      [N, 'Rüzgâr ikinizin arasından geçiyor; salondan kimsenin ne yapacağını bilemediği bir bekleme müziği geliyor. Martı bile bekliyor, tahtalar ayaklarınızın altında hafifçe sallanıyor.'],
      [N, 'Deniz’in gömleğinin kolları sıvalı ve bileğinde adanın dilek ağacından beyaz, yıpranmış bir kurdele parçası var. Bir ay önce bileklerinde kına vardı; şimdi bir kurdele.'],
      [N, 'Cebinde dün gece ikiye böldüğünüz simidin yarısı var; öbür yarısı Deniz’in cebinde.', 'simit_bol'],
      [N, 'Cebinde dün gece Deniz’in verdiği, bölmeden duran bir bütün simit var.', 'simit_sakla'],
      [N, 'Simit Deniz’in cebinde; dün gece ona geri vermiştin ve Deniz cebine dokunuyor.', 'simit_ver'],
      [N, 'Ezgi’nin ayakkabısının altında, kalbin içinde adın Deniz’in adının yanında. Bu gece dans pistinde silinmeye başlamış mıdır?', 'ayakkabi_deniz'],
      [N, 'Cebinde düğün gecesinden kalma, kanadı yamuk bir de Deniz’in kuğusu var; parmakların ona değiyor.', 'acik_soz'],
      ['deniz', 'Kutunun içinde Madde 4 var. Okuyacaktım. Martı Madde 4’ü ikinci kez aldı. Benden. Ama bu sefer haritası belli. Bu iskele. Sen. Ben. Bir martı.'],
      [N, 'Martı tüylerini kabartıyor, kutu sallanıyor. Yukarıda terasın korkuluğunda bütün tören: teyzen, Hilmi Bey, Saadet Hanım, Şükran Hanım. Ezgi’nin elbisesi rüzgârda bayrak gibi.'],
      [N, 'Uzaktan, salonun açık pencerelerinden orkestranın beklerken çaldığı eski bir şarkı geliyor; nişandaki şarkı, Saadet Hanım’ın mırıldandığı şarkı. Kim istedi bunu? Herhalde biri istedi.'],
      [N, 'Deniz’in gözleri seninkilerde; simit cebinizde, cümle ağzında. Hangisi önce?']],
      ipucu: 'Martılar pazarlığa açıktır, ama yalnızca güvenen iki kişinin uzattığı ele. Gerçeğin ise martıyla işi yoktur.',
      choices: [
        { t: 'İki yarım simidi birlikte martıya uzat', to: 'e_dans', if: 'deniz>=4', set: 'takas_son' },
        { t: '“Önce ben söyleyeceğim, Deniz.” De ve ona dön.', to: 'e_itiraf', set: 'itiraf' }] },

    d5b: { set: 'bahce', mood: T, on: ['toprak'], lines: [
      [N, 'Terasta fenerler, saksılar ve bir köşede yedek pasta var. Martı korkuluğun ucunda, pastanın tam üstünde, kutu gagasında; tatlıya karşı bir zaafı da var.'],
      [N, 'Teras kapısının yanındaki numarasız masada simit tabağı yarıya inmiş. Martı pazarlığın yarısını almış, yarısını bırakmış; bir çöpçatanın masasında kendi payını almış bir kuş.'],
      [N, 'Ezgi’nin ayakkabısının altında adın Toprak’ın adının yanında ve bunu ona hiç söylemedin. Toprak zaten her şeyi bir kare olarak görüyor.', 'ayakkabi_toprak'],
      [N, 'Toprak hızlı ama sakin ellerle flaşı takıyor; fötrü uçmasın diye bir elini başına bastırıyor.'],
      ['toprak', 'Martı pastanın üstünde. Flaş patlarsa kutu pastaya düşer. Bir ay önce de aynı sorun vardı. Bu sefer bir fark var. Bu sefer ben de kadraja girebiliyorum.'],
      [N, 'Terasın taşları gün boyu güneşi emmiş, hâlâ ılık. Fenerlerin ışığı Toprak’ın yüzünün bir yarısını turuncuya boyamış; öbür yarısı denizin karanlığında.'],
      [N, 'Aşağıda, iskelede Deniz’in lacivert ceketi görünüyor; martıya bir şey söylüyor, martı ona bakmıyor bile. Toprak önce aşağıya, sonra sana bakıyor: “İyi adam. Haritası iyi.”'],
      [N, 'Sergide duvarda asılı olan kare aklına geliyor: kendine değil, kendine bakana bakan bir adam.', 'oto_ayna'],
      [N, 'Sergide duvarda asılı olan kare aklına geliyor: boş bir çerçeve, iki kişi ve Kuzguncuk’un sabah ışığı.', 'oto_sen'],
      [N, 'Sergide duvarda asılı olan boş çerçeve aklına geliyor: kadrajın arkası.', 'oto_bos'],
      [N, 'Cebinde babasının “Vitrin” etiketli rulosu var; Toprak cebine bakıp gülümsüyor.', 'rulo_al'],
      [N, 'Toprak babasının makinesini sana uzatıyor: “Sen çek. Martıyı. Ben kutuyu yakalarım.” Vizörden martıyı, pastayı ve kadrajın kenarında kollarını açmış, fötrü yamulmuş Toprak’ı görüyorsun. Kimi çekeceksin?']],
      ipucu: 'Bir fotoğrafçıyı kadraja almak ona bir kapı açmaktır. Makineyi geri vermek de bir cevaptır.',
      choices: [
        { t: 'Makineyi çevir ve Toprak’ı çek', to: 'e_kare', set: 'kadraj', guven: { toprak: +1 } },
        { t: 'Makineyi geri ver: “Teşekkür ederim, Toprak. Ben Masa 7’ye dönüyorum.”', to: 'e_tac', set: 'masa7_don' }] },

    d5c: { set: 'gazino', on: ['nermin'], lines: [
      [N, 'Salon boşalmış. Ön masada yalnızca topuzunda iki toka, kucağında defteriyle Nermin Teyze. Hilmi Bey bir adım geride.'],
      [N, 'Teyzenin yanında, Ezgi’nin koşmak için çıkarıp annesine emanet ettiği beyaz saten bir ayakkabı duruyor. Tabanında, kalbin ortasında, tek başına senin adın.', 'ayakkabi_yalniz'],
      [N, 'Teyzenin ruju hafif taşmış, aynaya bakmadan sürmüş olmalı; topuzundan bir toka sarkıyor. Nermin Teyze’yi ilk kez bu kadar dağınık ve bu kadar mutlu görüyorsun.'],
      ['nermin', 'Bu sefer ben yapmadım. Gerçekten. Simidi masasına koydum. Pazarlık bitmişti. Martılar sözünü tutmaz yavrum. İnsanlar tutar. Bazen.'],
      [N, 'Topuzunda iki toka: biri eski, biri yeni. Eniştenin aldığı çift, bir ay ayrı kaldıktan sonra yan yana. Teyzen dokunup bırakıyor.'],
      [N, 'Hilmi Bey teyzenin omzuna bir el koyuyor ve teyzen o eli tutup sana dönüyor. Salonun öbür ucundan martının çığlığı geliyor; teyzen başını bile kaldırmıyor.'],
      [N, 'Defterin kurdelesi artık yok, kapağı açık. Yanında Şükran Hanım’ın koşarken bıraktığı yeşil defter duruyor; iki defter, bir masada.', 'sukran_dans'],
      [N, 'Teyzen defterin arka kapağını açıyor: üç kuşak martı. Son sayfada yeni mürekkep: “Gazino çatısı. Gri sırtlı. Simit pazarlığına sadık değil. Yüzük kutusu sever. Peçete de.”'],
      [N, 'Masa 12 fotoğrafının yanına yeni, renkli bir fotoğraf iliştirilmiş: bir iskele, bir bank, aralarında bir çanta mesafesi olan iki yaşlı kadın. Arkasında: “Doğru masa. Kırk yıl sonra.”'],
      [N, 'Defteri okumuştun ve teyzen bunu biliyor. “Sen benim defterimin ilk okuru oldun” diyor, “annemden sonra. Saadet’ten sonra.”', 'defter'],
      [N, 'Defteri hiç okumadın ve teyzen bunu da biliyor. “Sen benim defterime hiç bakmadın” diyor, “bunu sevdim. Ama bakmayan, içinde ne olduğunu bilmez.”', '!defter'],
      ['nermin', 'Şimdi söyle. Açayım mı? Martının adresi burada yazıyor. Ya da kapatayım, biz de herkes gibi kendi masamıza dönelim.'],
      [N, 'Teras kapısından martının çığlığı, uzaktan Deniz’in sesi geliyor; salonun ortasında Masa 7 kalp biçimli aranjmanıyla bomboş. Teyzenin parmağı sayfaların arasında; ne diyeceksin?']],
      ipucu: 'Bir defteri açtırmak için önce onu bir kez okumuş olmak gerekir. Masa 7 ise herkese her zaman açık.',
      choices: [
        { t: '“Aç teyze. Bu defter bir hazine.”', to: 'e_liste', if: 'defter', set: 'defter_ac', guven: { nermin: +1 } },
        { t: '“Kapat teyze. Bu gece kendi masama döneceğim.”', to: 'e_tac', set: 'kendi_masam' }] },

    ...sonlar
  }
};
