import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 6: "Otogardan Gelen"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Salı. Annen Harem'den Kadıköy iskelesine gelir: dört poşet, bir tepsi börek. Evi denetler; ikinci diş fırçasını, yün kazağı bulur.
// Kira zarfı (iki kişilik, 18.000 TL, elden; Nevzat Bey çarşamba alacak) hazırlanır. Annenle çarşı; Burak'ın bankasında cuma günü
// mülakat, otobüs bileti alınmış. Saniye Teyze'nin defteri: "11.05 T. yukarı, 11.38 aşağı, hızlı." Akşam zarf yok. Şüphe Kaan'a döner.
// Annen parayı vermek ister. Gece Kaan "Bana inanıyor musun?" diye sorar. Bölüm, Kaan'ın gidişi ve bıraktığı notla biter.
//
// Mekânlar: iskele (Kadıköy iskelesi, sabah), ev (ev içi), sokak (Kadıköy çarşı, 'bahce' ışığı), apartman (merdiven, gece).
// Önceki bölümlerden okunan bayraklar: anne_yalan, salon_kal, cati_kal, umut_sor, saniye_sir, kuzen_yalan, sardunya, kaan_sahne,
//   tolga_foto, kosul, ege_ret, iz_foto, kayit_iste.
// Bu bölümün bayrakları:
//   anne_ece / anne_kaan / anne_sus          iskelede annene ne anlatırsın
//   esya_sakla / esya_goster / sardunya_oyala   annen evi denetlerken
//   zarf_cekmece / zarf_dolap / zarf_oda     kira zarfı nereye konur (7. bölümde ilandaki fotoğrafta görünür)
//   izmir_evet / izmir_hayir / izmir_belki   Burak'ın bankasında mülakat (10. bölüm okur)
//   anne_umut / anne_ege / anne_yok          "Sevdiğin biri var mı?"
//   saniye_tanik / defter_foto / defter_sonra   Saniye Teyze'nin defteri (saniye_tanik: 10. bölüm okur)
//   kaan_suphe / tolga_suphe / sakin         zarf kaybolunca
//   anne_para_al / anne_para_ret / anne_borc   annenin parası (10. bölüm okur)
//   kaan_inan / kaan_bilmem / kaan_sus       "Bana inanıyor musun?" (7. bölüm okur)
// Delil: defter (f5).

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'iskele', mood: G, bolum: 'Bölüm 6 · Otogardan Gelen', on: ['anne'], lines: [
      [N, 'Annen dolmuştan dört poşet ve bir tepsiyle iniyor; tepsinin üstündeki alüminyum folyo rüzgârda bir sancak gibi dalgalanıyor. Bugün salı ve sefer başladı.'],
      [N, 'Kadıköy iskelesi, sabah dokuz buçuk; martılar simitçinin tezgâhında, vapurlar yanaşıp kalkıyor. Annen bunların hiçbirine bakmıyor, kalabalığın içinde başını bir radar gibi iki yana çevirerek seni arıyor.'],
      [N, 'Seni görünce yüzü bir anda değişiyor; kızgınlık, özlem, yorgunluk ve sevinç, tıpkı dört poşet gibi hepsi aynı anda taşınıyor. Poşetleri yere bırakmadan, poşetlerle birlikte sana sarılıyor.'],
      ['anne', 'Zayıflamışsın. Yok, kilo almışsın. Yok, zayıflamışsın. Saçın uzamış. Kim kesiyor saçını? Kendin mi kesiyorsun? Belli. Ver şu poşeti. Yok, verme, sen tepsiyi tut. Börek.'],
      [N, 'Tepsi ağır ve sıcak, gece yarısı otobüse binmeden pişirmiş olmalı; folyonun altından ıspanak ve peynir kokusu yükseliyor. Başının üstünde bir martı dönmeye başlıyor, annen ona bir bakış atıyor ve martı akıllıca uzaklaşıyor.'],
      ['anne', 'Otobüste hiç uyumadım. Yanımdaki kadın Manisa’dan beri konuştu. Kızı Kadıköy’de okuyormuş, ev arkadaşı gece eve adam getiriyormuş. Ben dinledim, dinledim. Sonra dedim ki benimki tek oturuyor. Değil mi?', 'anne_yalan'],
      [N, '“Benimki tek oturuyor.” Annen bunu söylerken gözlerini kısıyor; bir şey biliyor ya da bilmek istiyor. Telefondaki balıkçı sesini hatırlıyor olabilir mi? Annen hiçbir sesi unutmaz.', 'anne_yalan'],
      ['anne', 'Ev arkadaşın evde mi? Ece mi neydi adı? Gece çalışan. Onun için de börek yaptım. Gece çalışan insan börek yemez, bilirim. Ama yaptım. Yesin. Ne iş yapıyordu?', '!anne_yalan'],
      [N, 'Annen yürürken sana bir kâğıt uzatıyor: “İstanbul’da yapılacaklar.” Bir: evini görmek. İki: ev arkadaşını görmek. Üç: ev sahibini görmek. Dört: seni eve götürmek; dördüncü maddenin altı iki kez çizilmiş, tabii ki.'],
      [N, 'Cebinde telefonun titriyor, Ece: “Kaan Umut’la çıktı. Vapurda ses kaydı yapacaklar, akşama kadar. Ben uyuyacağım. Annene söyle, kusura bakmasın, akşam tanışırız.” Bir saniye sonra: “Zarfı bugün hazırlarız.”'],
      [N, 'Bir ses mesajı da Umut’tan: “Kaan asistanım bugün. Ona bir kulaklık verdim, eski olanı değil, yenisini. Gözleri büyüdü. Merak etme. Kimse bir ses teknisyenine bakmaz, herkes ses teknisyeninin mikrofonuna bakar.”'],
      [N, 'Umut, Kaan’ı bugün evden uzak tutmak için bir plan yapmış: vapur, ses, bütün gün. Kayıp ilanındaki yüz bir vapurun güvertesinde; belki de en iyi saklanma yeri kalabalığın tam ortasıdır.'],
      [N, 'Bu sabah mahalle grubundan biri sana dün gece Arka Oda’da çekilen bir videonun bağlantısını gönderdi: “Kadıköy’de bir bodrum barında kardeşler.” Kırk bin izlenme ve Kaan’ın yüzü, ağzıyla gitar çalarken, net.', 'kaan_sahne'],
      [N, 'Annenin poşetlerine bakıyorsun: birinde yeni reçeller ve salçalar, birinde vakumlanmış bir yorgan, birinde neden getirdiğini bilmediğin çocukluk fotoğrafların. Dördüncüsü kapalı ve annen o poşeti bir an bile elinden bırakmıyor.'],
      [N, 'Annen kalabalığın arasından yürümeye başlıyor, sen arkasından. İskeleden çıkarken sana dönüyor; bir şey soracak ve annenin her sorusu aslında üç sorudur, cevabın da üç cevap olmalı.'],
      ['anne', 'Şimdi bana doğruyu söyle. O evde kim var? Ben gelmeden söyle. Geldikten sonra söylersen kızarım. Önce söylersen yalnızca üzülürüm. Hangisi?']],
      ipucu: 'Annene ne kadarını anlatırsan, kapıdan o kadarıyla girer. Hiçbir şey anlatmazsan kapıdan her şeyi kendisi bulur.',
      choices: [
        { t: '“Ece var. Gece fırında çalışıyor. Tıp okumuştu, bıraktı. İyi biri.”', to: 'f1', set: 'anne_ece', toast: 'Annen poşetlerden birini sana verdi.' },
        { t: '“Ece var. Bir de kardeşi. Evden kaçmış, on yedi yaşında. Saklıyoruz.”', to: 'f1', set: 'anne_kaan' },
        { t: '“Anne, eve gidince görürsün. Poşetleri ver.”', to: 'f1', set: 'anne_sus' }] },

    f1: { set: 'ev', mood: G, on: ['anne'], lines: [
      ['anne', 'Fırında mı? Tıbbı bırakıp fırına mı? Bu kızın annesi biliyor mu? Bilmiyordur. Ben bilsem... Neyse. Ekmek yapmak da iş. İyi ekmek yapıyorsa iyi iş.', 'anne_ece'],
      [N, 'Annen yürürken kendi kendine başını sallıyor: “Tıp. Altı yıl. Fırın.” Sonra durup sana bakıyor: “Sen de bir gün bırakırsan bana söyler misin?” Cevap beklemeden yürümeye devam ediyor.', 'anne_ece'],
      [N, 'Annen iskelenin çıkışında, kalabalığın ortasında duruyor. Bir poşet elinden kayıp yere düşüyor, içinden bir kavanoz yuvarlanıyor ama kırılmıyor; annen kavanozu almıyor, sana bakıyor.', 'anne_kaan'],
      ['anne', 'On yedi mi? Annesi? Annesi ne yapıyor? Annesi deli oluyordur. Ben olurdum. Sen bir gece gelmesen ben polisi, itfaiyeyi, muhtarı ararım. O kadın şu an ne yapıyor, biliyor musun?', 'anne_kaan'],
      [N, 'Annen kavanozu yerden alıp silkeliyor, poşete koyuyor ve tek kelime etmeden yürümeye devam ediyor. Ama adımları değişmiş; daha hızlı, bir yere yetişmeye çalışan biri gibi.', 'anne_kaan'],
      [N, 'Annen başını sallıyor: “Görürüm. Ben her şeyi görürüm.” Poşetleri vermiyor, dördünü birden taşıyarak yürüyor; sana yalnızca börek kalıyor, bir ceza gibi.', 'anne_sus'],
      [N, 'Kadıköy’ün içinden yürürken annen her şeye bir yorum yapıyor. Duvar resimleri: “Kim boyadı bunları, belediye mi?” Kafeler: “Bu kadar kahve içilir mi?” Kediler: “Bunlar kimin? Herkesin mi? Herkesin olan kimsenin olmaz.”'],
      [N, 'Gözleri kapalı kadının resminin önünde annen durup uzun uzun bakıyor. “Bu kadın yorgun” diyor, “uyumuyor, dinleniyor. Fark var.” Yürümeye devam ediyor; sen resme bir kez daha bakıyorsun ve haklı.'],
      [N, 'Gece Fırını’nın kepengi inik; annen tabelayı okuyor: “Gece Fırını. Gece fırını mı olur? Ekmek sabah yenir.” Ama burnunu kaldırıyor, kepengin altından sızan sıcak ekmek kokusunu alıyor ve hiçbir şey demiyor.'],
      [N, 'Annen her köşede babana göndermek için bir fotoğraf çekiyor. Baban cevap vermiyor, annen göndermeye devam ediyor: “Görüyor” diyor, “görmeyen gibi görüyor.”'],
      [N, 'Lale Apartmanı’nın önünde annen mermerdeki kırık laleye ve tükenmez kalemle çizilmiş yenisine bakıyor: “Bunu kim çizdi? Güzel çizmiş.” Sonra kırk iki basamağı yüksek sesle, tek tek sayarak çıkıyor.'],
      [N, 'Sahanlıktaki saksıda iki dondurma çubuğu var; annen eğilip okuyor, “Lütfen koparmayın. Bu bir deney.” ve “Ben de koparmadım.” Hiçbir şey söylemeden çantasından bir paket fesleğen tohumu çıkarıp saksıya ekiyor, sormadan; deneye katkı.'],
      [N, 'Kapıdan girip ayakkabılarını çıkarıyor ve ayakkabılığa bakıyor: seninkiler, Ece’ninkiler topukları hizalı, ve bir çift daha. Eski, beyaz, burnu tutkalla yapıştırılmış spor ayakkabılar.'],
      [N, 'Kaan vapura gitmedi mi? Gitti, ama Umut’un eski botlarıyla; kendi ayakkabıları burada kaldı. Annen ayakkabılara bir terzinin kumaşa baktığı gibi uzun uzun bakıyor ve tek kelime etmiyor.'],
      [N, 'Salona geçiyor; kanepede katlanmış yün kazak ve bir yastık, dibinde de bir poşet ilaç, antibiyotik ve şurup var. Annen eğilip kutuyu alıyor, okuyor ve yerine koyuyor.', 'salon_kal'],
      [N, 'Koridora geçiyor ve prizden tavana doğru çıkan uzatma kablosunu parmağıyla kapıya, oradan merdivene kadar takip ediyor. “Bu ne?” diyor, “yukarıda ne var?”', 'cati_kal'],
      [N, 'Mutfağa geçiyor; buzdolabının kapağında ilaç saatleri, gülen bir kavanoz ve büyük, yuvarlak, eğri harflerle “Reçel yok artık. Söz.” Annen kavanoza bakıyor: “Bunu sen mi çizdin? Sen çizemezsin.”', 'umut_sor'],
      [N, 'Annen banyoya girip bir dakika çıkmıyor; çıktığında elinde sarı, mavi ve senin yeşil fırçan, üçü bir bardakta. Üçünü birden havaya kaldırıyor, bir mahkeme delili gibi.'],
      ['anne', 'Üç. Üç fırça. Sen bir. Ece bir. Bu kim? Bana bir şey söyleyeceksen şimdi söyle. Fırçayla değil, ağzınla.'],
      [N, 'Ece’nin kapısı kapalı, kulak tıkaçlarıyla uyuyor; saat on. Annen elinde üç fırçayla koridorun ortasında dikiliyor, mutfakta börek soğuyor. Ne yapacaksın?']],
      ipucu: 'Bir anneden eşyaları saklamak onu yalnızca daha dikkatli yapar. Göstermek bir hikâye anlatmaktır. Konuyu değiştirmek ise bazen bir çiçekle olur.',
      choices: [
        { t: 'Mavi fırçayı al, çekmeceye koy: “Yedek fırça anne. Misafir için.”', to: 'f2', set: 'esya_sakla', guven: { kaan: -1 } },
        { t: '“Kaan’ın. Ece’nin kardeşi. Otur, anlatayım.”', to: 'f2', set: 'esya_goster', guven: { kaan: +1 } },
        { t: '“Anne, balkona gel. Sana bir şey göstereyim. Melahat Hanım’ın sardunyaları.”', to: 'f2', set: 'sardunya_oyala' }] },

    f2: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      ['anne', 'Misafir için mi? Sen misafir mi ağırlıyorsun? Senin evine misafir gelir mi? Peki. Peki. Ben de misafirim. Benim fırçam nerede o zaman?', 'esya_sakla'],
      [N, 'Annen çekmeceyi açıp mavi fırçayı yeniden çıkarıyor ve ıslak olduğunu, bu sabah kullanıldığını görüyor. Sessizce yerine koyuyor; annenin sessizliği bir bağırıştan daha yüksektir.', 'esya_sakla'],
      [N, 'Annen mutfak sandalyesine oturuyor ve sen kısaca anlatıyorsun: Kaan, çatı, ateş, hastane, kayıp ilanı. Bir kez bile sözünü kesmiyor; bitince yalnızca “Böreği ısıt” diyor, “bu çocuk en son ne zaman yemek yedi?”', 'esya_goster'],
      [N, 'Balkona çıkıyorsunuz; annen bir sardunya yaprağını parmaklarının arasında ovuşturup kokluyor. “Sardunya” diyor, “anneannen de yetiştirirdi, sabah sulanır.” Sen bunu biliyorsun, ama annen senin bildiğini bilmiyor.', 'sardunya_oyala'],
      [N, 'Toprak nemli, çünkü bu sabah annen uyanmadan suladın. Annen önce toprağa, sonra sana bakıyor: “Sen mi suluyorsun bunları?” Başını sallıyorsun; annen bir şey söylemiyor, ama elini sırtına koyuyor.', 'sardunya'],
      [N, 'Ece’nin kapısı açılıyor; uyumamış, konuşmaları duymuş, saçları dağınık, gözleri şiş. Annene bakıyor, annen ona; bir koridorun iki ucunda iki kadın, bir western sahnesi gibi.'],
      ['ece', 'Merhaba teyze. Ben Ece. Hoş geldiniz. Kusura bakmayın, nöbetten... yani işten geldim. Uyuyordum.'],
      [N, 'Annen Ece’ye doğru yürüyor, Ece refleksle bir adım geri çekiliyor ama annen durmuyor. Ece’nin ellerini alıp avuçlarını çeviriyor ve yanıkları, bileğindeki çizgiyi görüyor.'],
      ['anne', 'Fırın yanığı bu. Benim annem de fırıncıydı, biliyor musun? Köyde. Kolları böyleydi. Gel, otur. Börek yaptım. Fırıncıya börek götürülmez derler, ama ben götürdüm.'],
      [N, 'Ece’nin yüzünde bir şey kırılıyor. Annen onu mutfağa götürüp oturtuyor ve önüne bir dilim börek koyuyor; Ece önce böreğe bakıyor, sonra yiyor, hızlı, çok hızlı, sonra yavaşlıyor.'],
      [N, 'Annen Ece’nin evinde, Ece’nin bardağına çay koyuyor ve kimse buna şaşırmıyor; anneler her mutfağı kendi mutfağı sayar. Ece bardağı alırken annene bir yabancıya değil, tanıdık birine bakar gibi bakıyor.'],
      ['anne', 'Annen nerede kızım? Bursa’da mı? Ne iş yapar? Ev hanımı mı? Ben de ev hanımıyım. Ev hanımı dediklerine bakma. Biz evin hem hanımıyız hem uşağı hem bekçisi.'],
      [N, 'Ece “Ev hanımı” diyor, “ve bir eczacının karısı.” Annen başını sallıyor: “Eczacının karısı. O da bir meslek.” Ece ilk kez gülüyor ve annen bunu bir zafer gibi karşılayıp ikinci dilimi tabağa koyuyor.'],
      [N, 'Ece’nin annesi ona “Sen benim doktorumsun” demişti; senin annen Ece’ye “fırıncı” diyor. Ece ikinci dilimi alırken eli hiç titremiyor.'],
      [N, 'Annen fırını soruyor, Ece anlatıyor: hamur, sabah altı, Cemal Abi. Annen her cümlede başını sallıyor ve bir yerde “Mayayı akşamdan mı koyarsınız?” diye soruyor; Ece “Akşamdan” diyor, annen “Doğru” diyor. Sınav geçildi.'],
      [N, 'Öğle olmadan Ece mutfak çekmecesinden boş, beyaz bir zarf çıkarıp içine kendi cüzdanından dokuz bin koyuyor; bir buçuk aylık gece vardiyası, düzgünce sayılmış yüzlükler. Senin bankadan çektiğin dokuz bin de elinde.'],
      ['ece', 'Nevzat Bey yarın sabah gelecek, kirayı almaya. Elden. Bankaya inanmıyor. Bu zarfı bir yere koyalım. Ben uyuyacağım, sen annenle çıkacaksın. Güvenli bir yer.'],
      [N, 'On sekiz bin, tek bir zarfın içinde. Annen rakamı tahmin edip kaşlarını kaldırıyor: “Bu kadar mı? İzmir’de bununla üç ev tutarsın.” Ece zarfı sana uzatıyor.']],
      ipucu: 'Bir zarfı nereye koyduğun önemli değil gibi görünür. Ama bir evin her köşesi başka birinin gözüne de görünür.',
      choices: [
        { t: 'Mutfak çekmecesine, Ev Defteri’nin yanına koy.', to: 'f3', set: 'zarf_cekmece' },
        { t: 'Buzdolabının üstüne, Kuşadası mıknatısının altına.', to: 'f3', set: 'zarf_dolap' },
        { t: 'Kendi odana, kitaplığın arkasına.', to: 'f3', set: 'zarf_oda' }] },

    f3: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Zarfı Ev Defteri’nin yanına koyup çekmeceyi kapatıyorsun; Melahat Hanım’ın defteri ve bir zarf para yan yana. Ece başını sallıyor: “İyi yer. Kimse oraya bakmaz.”', 'zarf_cekmece'],
      [N, 'Zarfı buzdolabının üstüne, Kuşadası 1998 mıknatısının altına koyuyorsun; zarf mıknatısın altından bir parmak taşıyor. Ece “Yüksek” diyor, “kimse yukarı bakmaz.”', 'zarf_dolap'],
      [N, 'Zarfı kitaplığın arkasına, eski telefonun yanına koyuyorsun. Ece “Odan” diyor, “senin odana kimse girmez.” Sonra ikiniz de bir an susuyorsunuz; kapüşonlu, saç teli. Girmişti.', 'zarf_oda'],
      [N, 'Çıkarken annen kapıyı iki kez kilitleyip bir kez daha deniyor. Sana dönüp “Bu kilit eski” diyor, “her anahtar açar bunu, benim evin anahtarı bile açar.” Gülüyor; sen gülmüyorsun.'],
      [N, 'Öğle vakti Kadıköy çarşısında annen bir balıkçının önünde. Balıkçı “Taze, taze, canlı!” diye bağırıyor; annen bir istavritin solungacını kaldırıp “Canlı değil, dünkü” diyor ve balıkçı itiraz etmeye bile cesaret edemiyor.'],
      [N, 'Annen pazarlık yapıyor ve kazanıyor: yarım kilo hamsi, iki limon, bir demet roka. Poşeti sana verip bir kuruyemişçinin önünde duruyor; leblebi, çocukken çok severdin, hâlâ seviyorsun.'],
      [N, 'Umut bir fotoğraf göndermiş: vapurun güvertesinde, Umut’un kulaklığıyla bir mikrofonu martılara tutan, gülen bir Kaan. Kayıp ilanındaki çocuk değil bu. Altında: “Asistanım. Ücretsiz. Simitle çalışıyor.”'],
      [N, 'Kaan’ın arkasında sarı, devasa Haydarpaşa, güvertede de Umut’un uzun, kulaklıklı gölgesi. Bir karede iki kişi; biri kaybolmuş, biri saklıyor, ama ikisi de gülüyor.'],
      [N, 'Annen fotoğrafı omzunun üstünden görüyor, hiçbir şey sormadan, bir şey anlamış gibi başını sallıyor. Leblebi paketini kapatıyor ve çantasından bir zarf çıkarıyor; kira zarfı değil, bir otobüs bileti.'],
      ['anne', 'Cuma. İzmir. Sabah dokuzda. Burak’ın bankasında mülakat, saat ikide. Burak ayarladı. Kadrolu. Sigortalı. Yemek kartı. Ben de geliyorum dönüşte, seninle.'],
      [N, 'Annen bunu söylerken hamsi poşetini bir elinden öbürüne geçiriyor ve poşetten ayakkabının burnuna iki damla tuzlu su düşüyor, tıpkı ilk günkü gibi. Kadıköy her şeyi tekrar ediyor.'],
      ['anne', 'Bak, kızmadan dinle. Bu ev, bu kira, bu ihtarname... Teyzen söyledi, emlakçı oğlu söylemiş, Kadıköy’de herkes evden çıkarılıyormuş. Sen de çıkarılacaksın. Ondan önce gel. Odan hazır. Mavi.'],
      [N, 'Annen ihtarnameyi nereden biliyor? Teyzenin emlakçı oğlundan; bütün Türkiye tek bir apartman. Bilet elinde: tarih, saat ve koltuk on yedi, pencere kenarı. Annen her zaman pencere kenarı alır.'],
      [N, 'Annen sesini alçaltıyor: “Baban da istiyor. Söylemiyor, ama dün gece senin odanın kapısını açtı, baktı, kapattı. Mavi boyaya baktı ve bir şey söylemedi. Ben biliyorum ne demek o.”'],
      [N, 'Annen bileti sana uzatıyor; elleri sabit, ama gözleri bir korkuyu saklıyor. Seni İstanbul’a kaptırmaktan değil, senin İstanbul’da bir şeyi kaptırmandan korkuyor.'],
      [N, 'Ege kafede Eskişehir’e dönmeyeceğini söylemiş, kararını bir bodrum katında vermişti. Senin bodrum katın neresi? Kararın bir balıkçının önünde, bir leblebi paketinin yanında mı verilecek?'],
      [N, 'Bilet havada, annen bekliyor. Balıkçı yine “Taze, taze!” diye bağırıyor ve kimse dönüp bakmıyor.']],
      ipucu: 'Bir bileti almak bir kapıyı açık tutar; reddetmek bir kapıyı kapatır. Düşünmek ise annene bir hafta daha bekleme demek.',
      choices: [
        { t: 'Bileti al: “Tamam anne. Gideceğim. Mülakata.”', to: 'f4', set: 'izmir_evet', toast: 'Annen bileti eline bıraktı. Hiç bırakmayacakmış gibi.' },
        { t: '“Gitmeyeceğim anne. Burada bir hayatım var.”', to: 'f4', set: 'izmir_hayir' },
        { t: '“Bileti sakla. Perşembe akşamı cevap vereceğim.”', to: 'f4', set: 'izmir_belki' }] },

    f4: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Bileti alıyorsun ama annen elini bırakmıyor; bir an ikiniz birden tutuyorsunuz. Sonra annen bırakıp hemen başka bir konuya atlıyor: “Leblebi aldık mı? Aldık. Peynir? Peynir alalım.”', 'izmir_evet'],
      [N, 'Annen bileti yavaşça çantasına geri koyup fermuarı çekiyor. “Burada bir hayatın var” diyor, senin cümleni tartar gibi tekrarlayarak. “Hayat. Peki. Hayatını görelim o zaman. Bu akşam.”', 'izmir_hayir'],
      [N, 'Annen bileti çantanın kolay çıkarılacak ön cebine koyuyor. “Perşembe akşamı ben burada olmayacağım” diyor, “ama telefonum yanımda olacak. Telefonum her zaman yanımda.”', 'izmir_belki'],
      [N, 'Annen bir sokak satıcısından iki mısır alıp birini sana veriyor; çocukken her pazar Kordon’da aynısını yapardı. Mısır sıcak ve tuzlu; annen bakmıyor ama gülümsüyor. Bir kare, otuz yıl.'],
      [N, 'Peynircide annen bir peynirin tadına bakıp beğenmiyor, başkasını tadıp beğeniyor ve peynirci ona bedavadan bir dilim daha veriyor. Annen her yerde bedava bir şey alır; bu bir yetenek.'],
      [N, 'Kalabalıkta annenin koluna giriyorsun ve annen şaşırıyor ama kolunu çekmiyor. Bir süre öyle yürüyorsunuz; Kadıköy çarşısında bir anne ve çocuğu, ellerinde hamsi ve leblebi.'],
      [N, 'Fincan’ın önünden geçerken camdan içerisi görünüyor; Ege tezgâhın arkasında süt köpürtüyor. Seni görünce sürahiyi bırakıp camın önüne geliyor ve el sallıyor, annene de.'],
      [N, 'Ege önlüğü ters bağlı halde dışarı fırlıyor: “Merhaba teyze! Ben Ege. Ortağım bu. Proje ortağı. Akademik.” Annen “akademik” kelimesini pazarda bir meyveyi tartar gibi tartıyor.'],
      [N, 'Ege annene kahve ikram ediyor; annen içerken fincanın kenarındaki patatesi görüp “Bu ne?” diyor. Ege “Kalp” diyor, annen “Değil” diyor, Ege “Değil” diye kabul ediyor ve annen gülüyor. Annen gülmez.'],
      [N, 'Proje artık yalnızca Ege’nin, sen hayır demiştin. Ama Ege annene yine de “ortağım” diyor; annen bunu bilmiyor, Ege de bunu sana göz kırparak söylüyor.', 'ege_ret'],
      [N, 'Ege annene kafenin hikâyesini anlatıyor: Sevim Abla, dede adlı kahve makinesi, patates köpükleri. Annen “Makineye isim mi verdiniz?” diyor; Ege “Her şeye isim veririz” deyince annen “Biz de buzdolabına Ahmet derdik” diyor. Bunu hiç bilmiyordun.'],
      [N, 'Kafeden çıkınca annen birkaç adım sessiz yürüyor, sonra birden, sana bakmadan ve sesini hiç alçaltmadan, çarşının ortasında herkesin duyabileceği bir sesle soruyor.'],
      ['anne', 'Sevdiğin biri var mı? Söyle. Kızmam. Burak’ın nişanlısını gördüm, bankacı. Teyzen her gün gösteriyor fotoğrafını. Ben de bir gün göstermek isterim. Var mı?'],
      [N, 'Annenin sorusu bir vapur düdüğü gibi; herkes susuyor, ya da sana öyle geliyor. Bir duvarın öbür tarafındaki biri, bir kafe tezgâhının arkasındaki biri, ya da hiç kimse.']],
      ipucu: 'Annene bir isim vermek o ismi aileye sokmaktır. “Yok” demek ise bir kapıyı kapatmaz; yalnızca annenin gözünü daha çok açar.',
      choices: [
        { t: '“Belki. Yan komşum. Umut. Ses işi yapıyor.”', to: 'f5', set: 'anne_umut', guven: { umut: +1 } },
        { t: '“Belki. Ege. Az önce gördün.”', to: 'f5', set: 'anne_ege', guven: { ege: +1 } },
        { t: '“Yok anne. Şimdilik yok.”', to: 'f5', set: 'anne_yok' }] },

    f5: { set: 'apartman', mood: G, on: ['anne', 'saniye'], delil: 'defter', lines: [
      ['anne', 'Ses işi mi? Ne demek ses işi? Şarkıcı mı? Değil mi? Montaj mı? Ne montajı? Neyse. Komşu iyi. Yakın. Duvar ortak. Kavga edince kaçacak yer yok. İyi.', 'anne_umut'],
      ['anne', 'O patates çizen çocuk mu? Hıh. Gözleri iyi. Kahvesi kötü. Ama gözleri iyi. Önlüğünü ters bağlamış, gördün mü? Biri ona önlük bağlamayı öğretmeli.', 'anne_ege'],
      ['anne', 'Şimdilik. Peki. Şimdilik iyi bir kelime. İçinde bir kapı var. Ben de babana şimdilik demiştim. Otuz yıl oldu.', 'anne_yok'],
      [N, 'Öğleden sonra bir; apartmana dönüyorsunuz ve kapı aralık, ama bu kez ne kâğıt var ne terlik, yalnızca açık. Annen eşikte durup “Bu kapı hep açık mı?” diye soruyor. Hayır, hiç değil; biri açık bırakmış.'],
      [N, 'İkinci katta Saniye Teyze’nin kapısı ardına kadar açık; Teyze eşikte, bu kez Paşa’yla değil, defteriyle, iki eliyle göğsüne bastırarak duruyor. Seni görünce yüzü değişiyor, sonra annenle göz göze geliyor.'],
      [N, 'Saniye Teyze’nin yüzü bembeyaz, öfkeden titriyor. “Kapıyı açık bıraktı” diyor, “benim apartmanımın kapısını. Kırk yıldır kimse açık bırakmaz, bir o.”'],
      [N, 'İki kadın birbirine bakıyor; Saniye Teyze annenin dört poşetine, annen Saniye Teyze’nin topuzundaki kaleme. Bir saniye sonra annen “Siz terzisiniz” diyor, Teyze “Siz annesiniz” diyor ve anlaşıyorlar; kırk yıllık bir dil bu.'],
      ['saniye', 'Gel buraya, {kh}. Bir şey göstereceğim. Annen de gelsin, anneler bilir. Bugün sabah. Salı. Tolga geldi. Yine. Saat on biri beş geçe.'],
      [N, 'Defterin bugünkü sayfasında Saniye Teyze’nin büyük, dikkatli harfleri: “Salı. 11.05: T. Tık tık. Sakız. Yukarı.” Bir satır boşluk, sonra: “11.38: T. aşağı. Hızlı. Çok hızlı. Kapıyı açık bıraktı.”'],
      [N, 'Altında kurşun kalemle sonradan eklenmiş bir not var: “Ece kızın kapısı? Ses yok. Uyuyor. Altı numaranın ötekisi annesiyle çarşıda. Çocuk yan dairenin adamıyla vapurda. Ev boştu. Ev boş.”'],
      [N, 'Ev boştu; salı, on biri beş geçe. Duvar_1’deki cümle aklına geliyor, “Salı ve perşembe ev boş”; biri o cümleyi bir ders programı gibi uyguluyor.'],
      [N, 'Umut’tan aldığın Duvar_1’in, yani bir sesin yanında şimdi bir defter sayfası var: bir tarih, bir saat. Leyla’nın istediği üç şeyden ikisi elinde.', 'kayit_iste'],
      [N, 'Telefonunda topuğunda çentik olan ıslak bir ayakkabı izinin fotoğrafı, Saniye Teyze’nin defterinde “Tık tık.” Bir iz ve bir ses; aynı ayakkabı.', 'iz_foto'],
      [N, 'Dün gece karşı kaldırımdaki arabanın fotoğrafını çekmiştin, plakası ve yüzüğüyle; plaka Saniye Teyze’ninkiyle aynı. Üç gece, bir araba, bir adam.', 'tolga_foto'],
      [N, 'Saniye Teyze Kaan’ı saklamaya söz vermiş, defterine yazmamıştı; bugün yazıyor ama: “Çocuk yan dairenin adamıyla vapurda.” Sırrı değil, sırrın yerini yazıyor; Kaan’ın burada olmadığını.', 'saniye_sir'],
      [N, 'Saniye Teyze önceki sayfaları da çeviriyor: geçen salı, ondan önceki perşembe, hep aynı satır, “11.05: T.”, bazen “11.10”, bir kez “10.58.” Bir program, bir alışkanlık, bir adamın haftalık mesaisi.'],
      [N, 'Paşa defterin kenarını kokluyor; Saniye Teyze defteri hafifçe çekip “Bu senin mama defterin değil” diyor. Annen dişlerini göstermeden, yalnızca burnundan gülüyor; annenin en samimi gülüşü budur.'],
      [N, 'Annen gözlüğünü takıp sayfayı okuyor, sonra sana bakıyor: “Bu Tolga kim?” Sesi sakin; ama annenin sakin sesi bir fırtınanın ilk rüzgârıdır.'],
      [N, 'Saniye Teyze defteri sana uzatıyor: “Bu sayfa senin. İstersen yırt, al; istersen fotoğrafını çek. İstersen bir gün ben gelirim, kime söylemem gerekiyorsa söylerim. Bir hâkime bile.”']],
      ipucu: 'Bir sayfa bir delildir; bir tanık ise bir ses. Hepsini şimdi istemek, yaşlı birine ağır gelebilir.',
      choices: [
        { t: '“Saniye Teyze, bir gün gelir misiniz? Bir masaya. Söylemeniz gerekebilir.”', to: 'f6', set: 'saniye_tanik', toast: 'Saniye Teyze topuzundaki kalemi düzeltti. “Gelirim.”' },
        { t: 'Sayfanın fotoğrafını çek. Defter onda kalsın.', to: 'f6', set: 'defter_foto' },
        { t: '“Şimdi değil teyze. Önce eve bakayım.”', to: 'f6', set: 'defter_sonra' }] },

    f6: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      ['saniye', 'Gelirim. Kırk yıldır bu merdivende bir şey görüyorum, kimse sormadı. Sen sordun. Gelirim. Bir hâkimin karşısında da yazdığımı okurum. Gözlüğümü de takarım.', 'saniye_tanik'],
      [N, 'Fotoğrafı çekiyorsun. Saniye Teyze defteri kapatıp göğsüne bastırıyor: “Ben bunu saklarım. Kimse almaz benden, Paşa korur.” Paşa, bu görevi üstlendiğini belirtmek için esniyor.', 'defter_foto'],
      [N, 'Saniye Teyze başını sallıyor: “Bak, bak. Bir adam hızlı inerse bir şey olmuştur.” Defteri kapatıyor ama kapısını kapatmıyor, açık bırakıp merdiveni gözlüyor.', 'defter_sonra'],
      [N, 'Merdivenden çıkarken annen Saniye Teyze’ye dönüp bir şey soruyor, Teyze cevap veriyor. Sen duyamıyorsun, ama annen başını sallayıp bir şey ezberliyor; iki kadın bir anda bir ittifak kurmuş.'],
      [N, 'Kapını açıyorsun, kilit iki kez dönüyor; Ece kilitlemiş. İçerisi sessiz, Ece hâlâ kulak tıkaçlarıyla uyuyor. Annen arkandan girip poşetleri mutfağa bırakıyor.'],
      [N, 'Hiçbir şey dağınık, hiçbir şey kırık değil, perdeler kapalı. Ama salonda bir koku var, nane sakızı ve biber; annen burnunu kırıştırıyor: “Bu ne kokusu? Sen bu parfümü sürmezsin.”'],
      [N, 'Balkonda en büyük kırmızı saksı yine bir karış sola çekilmiş ve toprağın eski yerinin dairesi yine boşta. Biri onu fotoğraf için yine oynatmış; sardunya da artık bıkmış olmalı.'],
      [N, 'Mutfak çekmecesini açıyorsun; Melahat Hanım’ın yazısıyla Ev Defteri orada, ama yanı boş, zarf yok. Defterin altına, çekmecenin arkasına bakıyorsun; yok.', 'zarf_cekmece'],
      [N, 'Buzdolabının üstüne uzanıyorsun; Kuşadası 1998 mıknatısı yerinde, ama altında hiçbir şey yok. Düşmüştür diye buzdolabının arkasına bakıyorsun; toz ve eski bir fatura, zarf yok.', 'zarf_dolap'],
      [N, 'Kitaplığa gidip kitapların arkasına elini sokuyorsun: eski telefon, toz, bir kalem, zarf yok. Kitapların sırası da değişmiş; biri hepsini çıkarıp ters dizmiş.', 'zarf_oda'],
      [N, 'Ev Defteri hâlâ çekmecede, ama sayfaları karışmış, çatı zarfının olduğu sayfa ters dönmüş. Biri defteri karıştırmış, belki bir şey aramış, sonra aceleyle kapatmış; Melahat Hanım’ın tarifleri buruşmuş.'],
      [N, 'Annen sen çekmeceleri açarken arkanda sessizce her şeyi izliyor. Bir ara eğilip yerden üçgen katlanmış gümüş bir kâğıt alıyor; nane sakızı kâğıdı. Annen kâğıdı avucunda sıkıyor.'],
      [N, 'On sekiz bin: Ece’nin bir buçuk aylık gece vardiyası, senin bankadan çektiğin dokuz bin, tek bir zarf. Yok.'],
      [N, 'Ece’nin kapısını çalıyorsun; Kural 2 artık yok. Ece kapıyı açıp kulak tıkacını çıkarıyor ve yüzüne bakar bakmaz anlıyor. “Ne?” diyor, sonra arkandaki annene, sonra mutfağa bakıyor. “Zarf mı?”'],
      [N, 'İlk refleksin telefona sarılıp Ece’ye yazmak, ama Ece burada, kapının ardında. Mesaj yerine kapıyı çalmak gerekiyor; bir buçuk ayda ilk kez gerçekten çalmak.'],
      [N, 'Annen elinde hâlâ gümüş sakız kâğıdıyla kapıda duruyor ve Ece’nin kapı kolundaki hafif, yağlı parmak izine bakıyor. Hiçbir şey söylemiyor, ama izin yanına kendi parmağını koymaktan özenle kaçınıyor.'],
      [N, 'Ece mutfağa koşup senin baktığın her yere bir daha, daha hızlı bakıyor. Sonra elleri masanın kenarında duruyor: “Dokuz bin” diyor, “bir buçuk ay. Her gece. Dokuz bin.”'],
      [N, 'Öğleden sonra boyunca bekliyorsunuz; Ece mutfak masasında, sen balkonda, annen salonda, kimse kimseyle konuşmuyor. Saat dörtte Ece kalkıp çekmeceyi bir kez daha açıyor; zarf yine yok, mucize olmadı.'],
      [N, 'Annen bir ara kalkıp sardunya saksısını, sana bakmadan, toprağın dairesinin içine geri itiyor. Bilmeden Melahat Hanım’ın saksısını yerine koyuyor.'],
      [N, 'Akşamüstü beşte kapı açılıyor: Umut ve elinde mikrofon, yüzü rüzgârdan kızarmış Kaan. “Abla! Martıların sesini kaydettim, tam yirmi üç martı!” Kimse gülmüyor ve Kaan’ın gülüşü yavaşça iniyor.'],
      [N, 'Kaan önce Ece’nin yüzüne, sonra sana, sonra tanımadığı bir kadına, annene, sonra da açık ve boş mutfak çekmecesine bakıyor. Gözleri hızlı; ne olduğunu ve ne olacağını anlıyor, ama mikrofonu bırakmıyor.'],
      [N, 'Ece Kaan’a uzun uzun bakıyor. Çatıda kirişe iğnelenmiş o liste aklına geliyor: “Yediklerim, geri ödenecek.” Reçel, yoğurt, peynir; Kaan bu evden şeyler aldı, herkes biliyor, artık annen de biliyor.'],
      [N, 'Umut’un bütün gün vapurda gülmüş yüzü bir saniyede bir montaj masasının yüzüne dönüyor: dikkatli, kesin, bir şeyi kesmeye hazır. Ama neyi?'],
      [N, 'Annen mutfağın kapısında, Kaan’ı ilk kez görüyor: on yedi yaşında, zayıf, kapüşonlu, kayıp ilanındaki çocuk. Ellerini önlüğüne siliyor, önlüğü yok ama siliyor. Herkes sana bakıyor.']],
      ipucu: 'Kime şüpheyle baktığın o odada bir bıçak gibi kalır. Kanıtın gösterdiği yere bakmak zor ama doğru olabilir. Sakin olmak herkese bir nefes verir.',
      choices: [
        { t: '“Kaan... zarfı gördün mü? Sabah evde miydin?”', to: 'f7', set: 'kaan_suphe', guven: { kaan: -2, ece: -1 } },
        { t: '“Saniye Teyze’nin defterine göre Tolga on biri beş geçe buradaydı.”', to: 'f7', set: 'tolga_suphe', guven: { kaan: +1 } },
        { t: '“Herkes otursun. Kimse kimseyi suçlamıyor. Önce çay.”', to: 'f7', set: 'sakin', guven: { ece: +1 } }] },

    f7: { set: 'ev', mood: 'gece', on: ['anne', 'ece', 'kaan', 'umut'], lines: [
      [N, 'Kaan’ın yüzü bir anda boşalıyor ve mikrofon elinden kayıyor, Umut havada yakalıyor. “Ben vapurdaydım” diyor Kaan, sesi çok küçük, “bütün gün. Umut abiyle. Yirmi üç martı.” Kimse ona bakmıyor, o da kimseye.', 'kaan_suphe'],
      [N, 'Umut bir adım öne çıkıyor: “Sabah dokuzdan beri benimleydi, bir saniye bile ayrılmadı. Vapurda tuvalete bile beraber gittik.” Sesi kesin; ama Kaan’ın yüzündeki şey geçmiyor, sorulmuş bir soru geri alınmaz.', 'kaan_suphe'],
      [N, 'Defterin fotoğrafını gösteriyor, saati söylüyorsun: on biri beş, tık tık, sakız, on biri otuz sekizde hızlı bir iniş. Ece’nin yüzü sertleşiyor; annen yine “Tolga kim?” diye soruyor ve bu kez biri, Umut, cevap veriyor.', 'tolga_suphe'],
      [N, 'Kaan bir an sana bakıp başını eğiyor. Teşekkür etmiyor, teşekkür edilecek bir şey değil bu; ama omuzları bir parmak iniyor.', 'tolga_suphe'],
      [N, 'Çay demliyorsun; annen sandalyeleri diziyor, beş kişi, dört sandalye, Umut yine kendi taburesini getiriyor. Çaydanlığın ötüşünden başka ses yok; sonra annen konuşmaya başlıyor, çünkü biri başlamalı.', 'sakin'],
      [N, 'Annen herkese çay, Kaan’a da en büyük dilim böreği koyuyor. Kaan dokunmuyor; annen tabağı biraz itiyor, Kaan yine dokunmuyor, annen tek kelime etmeden bir parmak daha itiyor. Bu savaşı annen kazanacak, herkes biliyor.'],
      [N, 'Umut taburesinde, kulaklığı boynunda, kimse dinlemediği için vapuru kısa anlatıyor: yirmi üç martı, bir simitçi, Kaan’ın bir kadına yol tarif etmesi. Kayıp ilanındaki çocuğa kimse bakmamış; kalabalık bazen en iyi saklanma yeri.'],
      [N, 'Umut cebinden bir USB bellek çıkarıp Kaan’ın önüne koyuyor: “Bugünün kayıtları. Senin. Sen kaydettin, sen sakla.” Kaan belleğe bakıyor ama elini uzatmıyor; Umut onu orada bırakıyor.'],
      [N, 'Nevzat Bey yarın sabah kirayı almaya, elden on sekiz bin almaya gelecek ve 31 Aralık’a üç hafta var. İhtarname, otuz sekiz bin, dördüncü madde ve şimdi de bir zarf.'],
      ['ece', 'Ben Nevzat Bey’e söylerim. Yarın. Zarf kayboldu derim. Bana inanmaz. Kiracı kirayı kaybettim derse kim inanır? Ben inanmazdım.'],
      [N, 'Kaan bir şey söylemek için ağzını açıyor, ama annen önüne bir bardak çay koyunca susuyor. Bardağın sıcağı ellerini biraz kendine getiriyor, gözleri bardağın yaldızlı kenarında.'],
      [N, 'Annen çantasını açıp cüzdanını çıkarıyor; içinden ikiye katlanmış, lastikle tutturulmuş bir tomar yüzlük çıkıyor. Annenin yıllardır biriktirdiği “ne olur ne olmaz” parası.'],
      [N, 'Annen bir şey söylemeden önce Ece’ye uzun uzun, bir annenin başka birinin çocuğuna baktığı gibi bakıyor. Bir buçuk aylık gece vardiyasının ne demek olduğunu biliyor; kendi annesi köyde fırıncıydı.'],
      ['anne', 'Bu on bin. Bende bu kadar var. Gerisini teyzenden alırım, sabaha kadar havale eder. Yarın o adam gelince verirsiniz. Kimse kimseye bir şey söylemez. Zarf kaybolmadı. Zarf burada.'],
      [N, 'Annen parayı masaya koyuyor; lastik paranın ortasını bir kemer gibi sıkıyor, kenarlarında annenin parmak izleri var. Kırk yılın tasarrufu, bir mutfak masasında.'],
      [N, 'Ece önce paraya, sonra annene bakıyor ve gözleri doluyor: “Teyze, ben sizin paranızı...” Annen elini kaldırıyor: “Sus. Sen daha benim böreğime dokunmadın, parama hiç dokunmazsın. Önce börek.”'],
      [N, 'Umut hiçbir şey söylemeden kulaklığını boynundan çıkarıp masaya koyuyor. Bir ses teknisyeni kulaklığını bırakıyorsa ya dinlemeyi bırakmıştır, ya da her şeyi çıplak kulakla duymak istiyordur.'],
      [N, 'Kaan masanın ucunda, elleri dizlerinin arasında, parayı görüyor ve bir şey hesaplıyor: “Yediklerim, geri ödenecek.” Bir yetişkinin parası onun yüzünden bu masada; öyle düşünüyor olmalı.'],
      [N, 'Masada para ile Ev Defteri yan yana duruyor; Melahat Hanım’ın tarifleri, annenin birikimi. Hiç tanışmamış iki ev hanımı, bir mutfak masasında aynı şeyi yapıyor: bir evi ayakta tutmaya çalışıyor.'],
      [N, 'Annen sana bakıyor, para senin önünde. Annenin sözü bir teklif değil, bir karar; ama sen artık annenin evinde değilsin ve bu masa senin masan.']],
      ipucu: 'Bir annenin parasını almak bir yükü kaldırır, bir başkasını koyar. Reddetmek gururdur. Borç demek ise ikisinin ortası; ama annenle borç hesabı tutulur mu?',
      choices: [
        { t: 'Parayı al. “Sağ ol anne.”', to: 'f8', set: 'anne_para_al' },
        { t: 'Parayı annenin çantasına geri koy. “Bunu biz çözeceğiz.”', to: 'f8', set: 'anne_para_ret', guven: { ece: +1 } },
        { t: '“Alırım. Ama borç. Her ay ödeyeceğim. Yazalım.”', to: 'f8', set: 'anne_borc' }] },

    f8: { set: 'apartman', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Parayı alıyorsun ve annen bir iş hallolmuş gibi başını sallıyor. Ece’nin gözünden bir damla masaya düşüyor, annen bir peçete uzatıyor; Kaan parayı izliyor ve tek kelime etmiyor.', 'anne_para_al'],
      [N, 'Parayı annenin çantasına geri koyuyorsun. Annen sana bakıyor; kızgın değil, şaşkın, sonra belki gururlu. “Peki” diyor, “siz çözün. Ama ben burada otururum, çözerken izlerim.”', 'anne_para_ret'],
      [N, 'Ece annene sarılıyor ve annen buna hazırlıksız yakalanıyor, kolları bir an havada kalıyor. Sonra Ece’nin sırtına iniyor ve iki kez vuruyor; annenin sarılma dili budur, ne olursa olsun iki vuruş.', 'anne_para_al'],
      [N, 'Annen çantasının fermuarını çekerken içerideki bileti görüyor: cuma, sabah dokuz, koltuk on yedi. Sana bakıyor ve fermuarı kapatıyor.', 'anne_para_ret'],
      [N, 'Bir kâğıda annene borcunu yazıyorsun: on bin, her ay bin. Annen kâğıda bakıp imzalıyor ve alt köşeye küçük bir kalp çiziyor. “Faiz” diyor.', 'anne_borc'],
      [N, 'Annen yatmadan önce Ece’ye hiç elinden bırakmadığı dördüncü poşeti veriyor; içinde koyu yeşil, el örgüsü bir hırka var. “Senin için ördüm” diyor, “otobüste. Ölçün yoktu, tahmin ettim.” Ece hırkayı giyiyor ve tam oluyor.'],
      [N, 'Ece’nin yüzü hırkanın yakasında kayboluyor ve kimse bir şey söylemiyor. Annen ışığı söndürüp odana giriyor, Ece ise salonda, hırkasıyla, uzun süre öyle oturuyor.'],
      [N, 'Gece annen senin odanda, senin şiltende uyuyor, sen salondaki koltuktasın. Ece işe gitti, Cemal Abi’nin izni bitti; Kaan nerede yatıyorsa orada, ama uyumuyor, bunu biliyorsun. Merdivenden bir ses geliyor.'],
      [N, 'Kapıyı açıp ışığa basmadan karanlık merdivene çıkıyorsun. Kırk iki basamağın en üstünde, çatı arasının dar merdiveninin başında kapüşonlusu ve Saniye Teyze’nin kazağıyla Kaan oturuyor, dizleri çenesinde.'],
      [N, 'Yanına, soğuk basamağa oturuyorsun ve Kaan kıpırdamıyor. Aşağıdan Paşa’nın gece miyavı ve Saniye Teyze’nin gece yarısı çalışan makinesi geliyor; bir perde mi, bir etek mi.'],
      [N, 'Merdiven boşluğu soğuk ve Kaan’ın nefesi buğu yapıyor. Kaan buğuya bakıp elini kaldırıyor, havaya bir şey yazacakmış gibi yapıyor, yazmıyor ve elini indiriyor.'],
      [N, 'Kaan bir süre konuşmuyor, sonra telefonunda bir video açıyor: Arka Oda, kendisi ağzıyla gitar çalarken, ablası yanında. Altında bir yorum: “Bu çocuk Bursa’daki kayıp çocuk değil mi?” Bir başkası: “Babasına haber verdim.”', 'kaan_sahne'],
      [N, 'Kaan bir süre konuşmuyor, sonra telefonunu çıkarıyor; annesinden okunmamış bir mesaj var ve önizlemede yalnızca ilk kelimeler görünüyor: “Kaan, oğlum, neredesin, baban...” Kaan açmadan telefonu kapatıyor.', '!kaan_sahne'],
      [N, 'Kaan’ın yanında kapalı ve dolu küçük bir sırt çantası var; çatıdaki şilte, kitap, kamp lambası, hepsi içinde mi? Sen ona bakmıyorsun, o da bakmıyor; ama ikiniz de çantanın orada olduğunu çok iyi biliyorsunuz.'],
      ['kaan', 'Ben almadım. Zarfı. Bilmem gerek. Sen bana inanıyor musun? Ablam inanmıyor. Ablam bakmadı bana. Annen bakmadı. Umut abi inanıyor. Ama o beni bütün gün gördü, o yüzden. Sen? Sen beni görmedin.'],
      [N, 'Merdiven boşluğunda bir rüzgâr dolaşıyor, çatı arasının kapısı aralık kalmış olmalı. Rüzgâr Kaan’ın kapüşon ipini sallıyor; Kaan ipi yakalayıp parmağına dolaştırıyor, sonra bırakıyor.'],
      [N, 'Kaan’ın yuvarlak, eğri harfleri aklına geliyor: “Yediklerim, geri ödenecek.” Reçel, yoğurt, peynir, iki dilim; her şeyi yazdı ve her şeyi geri ödemeye söz verdi. On sekiz bini yazar mıydı?'],
      [N, 'Kaan’ın kolunda hastanedeki serum bandının izi hâlâ duruyor; bir haftadır yapıştırılıp sökülmüş bir bandın bıraktığı pembe bir kare. On yedi yaşında bir çocuğun kolu, babasının bir ilanında.'],
      [N, 'Ama sen onu görmedin; Umut’a göre bütün gün vapurdaydı. Saniye Teyze’nin defterinde on biri beş geçe bir “tık tık” var, Kaan’ın eski, beyaz, tutkallı ayakkabıları ise tık tık etmez.'],
      [N, 'Kaan sana bakıyor; merdiven ışığı yanmıyor ama gözleri karanlıkta parlıyor. Bir şey bekliyor, bir cümle; belki babasının ona hiç kurmadığı bir cümle.']],
      ipucu: 'Birine inandığını söylemek, kanıtlardan önce gelen bir şeydir. “Bilmiyorum” dürüsttür ama soğuktur. Susmak bazen en çok şey söyler, bazen hiçbir şey.',
      choices: [
        { t: '“İnanıyorum. Senin ayakkabıların tık tık etmez.”', to: 'f9', set: 'kaan_inan', guven: { kaan: +2 } },
        { t: '“Bilmiyorum Kaan. Bilmek istiyorum.”', to: 'f9', set: 'kaan_bilmem' },
        { t: 'Bir şey söyleme. Kolunu onun omzuna koy.', to: 'f9', set: 'kaan_sus', guven: { kaan: +1 } }] },

    f9: { set: 'ev', mood: 'safak', son: true, on: ['anne', 'ece'], lines: [
      [N, 'Kaan bir an kıpırdamıyor, sonra ablasının gülüşüyle, kısa ve burnundan gülüyor. “Tık tık etmez” diyor, “gıcırdar.” Ayağını basamağa vuruyor ve ayakkabısı gerçekten gıcırdıyor; karanlıkta ikiniz birden gülüyorsunuz.', 'kaan_inan'],
      [N, 'Kaan başını sallıyor: “Dürüst. Babam hiç bilmiyorum demezdi, hep bilirdi.” Kalkıp merdiven ışığını yakıyor ve otuz saniyelik ışık sönmeden yukarı çıkıyor.', 'kaan_bilmem'],
      [N, 'Kolunu omzuna koyuyorsun; Kaan önce kıpırdamıyor, sonra bir iki saniyeliğine başını omzuna yaslıyor, ablasının hastanede yaptığı gibi. Sonra doğruluyor ve “Tamam” diyor; neyin tamamı, söylemiyor.', 'kaan_sus'],
      [N, 'Kaan bir süre daha oturuyor, sonra kalkıp basamağın tozunu silkeliyor. “İyi geceler” diyor, duvar dilinde bir tık gibi, ve yukarı çıkıyor ya da yan kapıya ya da salona gidiyor. Sen merdivende yalnız kalıyorsun.'],
      [N, 'Şafakta salondaki koltukta uyuyakalmışsın. Annen mutfakta çay demliyor, çaydanlığı iki kez düşürmesinden belli. Saat altı buçukta Ece elinde ekmeklerle fırından giriyor.'],
      [N, 'Annen Ece’ye bir bardak çay uzatıyor; Ece işe dünkü yeşil hırkayla gitmiş ve hırkanın kolunda un var. Annen unu görüyor ve silmiyor, yalnızca “Yakışmış” diyor.'],
      [N, 'Ece’nin elinde iki poşet ekmek var, biri Saniye Teyze’ye, biri Kaan’a. Kaan’ın kahvaltısını hazırlamak için çıkıyor ya da yan kapıya gidiyor ya da salona bakıyor ve bir dakika sonra geri dönüyor.'],
      [N, 'Yüzü bembeyaz, elinde bir kâğıt; masaya koyuyor. Büyük, yuvarlak, eğri harfler, Kaan’ın yazısı. Annen gözlüğünü takıyor, Ece sesli okuyamıyor, okuyan sen oluyorsun.'],
      [N, '“Abla. Ben almadım. Ama burada kalırsam herkes bana bakacak. Babam videoyu görmüş olabilir. Gidiyorum. Kendi paramı kazanacağım. Yediklerimi geri ödeyeceğim. Parayı değil. Parayı ben almadım.”'],
      [N, '“Kapüşonlu bende. Söz verdiğin için. Ona teşekkür et. Umut abiye de. Paşa’ya ekmek ver. Annemi arama. Ben ararım. Bir gün. Söz. Bu evde verilen ikinci söz bu.”'],
      [N, 'Altında daha küçük harflerle bir satır daha var: “Otuz dokuzuncu basamağa basmayın. Bozuk.”'],
      [N, 'Ece çatıya koşuyor, sen arkasından. Şilte ve battaniyeler katlanmış, kamp lambası şiltenin üstünde; kirişteki nota kâğıtları, “Yediklerim” listesi ve reçel etiketi gitmiş. Yalnızca camda, buğunun içinde silinmeye yüz tutmuş tek bir kelime kalmış: “Eve.”'],
      [N, 'Kirişe yeni bir kâğıt iğnelenmiş, bir şarkının son kıtası: “Kırk iki basamak, birinde bozuk bir nota. Basmadan geçtim, kimse uyanmasın diye.” Ece kâğıdı kirişten almıyor; orada kalsın istiyor.'],
      [N, 'Ece kâğıdı ikinci kez, bu sefer kendi kendine okuyor; dudakları kıpırdıyor ve “Söz” kelimesinde duruyor.'],
      [N, 'Ece kâğıdı alıp göğsüne bastırıyor. Annen elini Ece’nin omzuna koyuyor, Ece o eli tutuyor; bir mutfakta iki kadın ve bir kâğıt.'],
      [N, 'Umut’u arıyorsun ve ilk çalışta açıyor, uyumamış. “Gitti mi?” diyor; nereden biliyor? “Gece üçte çatı kapısı açıldı, kapandı, sonra merdiven. Otuz dokuzuncu basamak gıcırdamadı, basmadan geçti. Ben de o yüzden anladım; biri bizim gibi biliyordu.”'],
      [N, 'Annen telefonunu çıkarıp bir numara arıyor; kimi aradığını sorduğunda cevap vermiyor. Biri açınca “Saniye Hanım” diyor, “Kaan gitmiş. Siz merdiveni dinliyordunuz, değil mi?” Bir sessizlik; annen başını sallayıp not alıyor. Annen not almaz.'],
      [N, 'Saniye Teyze’nin defterinde: “03.12: hafif adım. Aşağı. Kapı. Sokak. Sola.” Sola, yani iskeleye doğru. Annen bunu bir kâğıda yazıp buzdolabının kapağına, Kaan’ın kâğıtlarının yanına yapıştırıyor.'],
      [N, 'Pencereden aşağı bakıyorsun; sokak boş, bakkal kepengini açıyor, saat yedi. Kapının çalınmasına bir saat var: Nevzat Bey, kirayı almaya, elden.']],
      gelecek: 'Nevzat Bey sekizde kapıda, simitle. Kirayı uzatırken telefonuna Ege’den bir mesaj düşüyor: “Bunu gördün mü?” Bir günlük kiralık ev ilanı. Fotoğraflar senin evinin. Ve dördüncü fotoğrafın bir köşesinde, beyaz bir zarf.' }
  }
};
