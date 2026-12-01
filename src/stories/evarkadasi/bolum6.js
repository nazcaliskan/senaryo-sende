import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 6: "Annem Geliyor"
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
    f0: { set: 'iskele', mood: G, bolum: 'Bölüm 6 · Annem Geliyor', on: ['anne'], lines: [
      [N, 'Annen dolmuştan dört poşet ve bir tepsiyle iniyor. Tepsinin üstündeki alüminyum folyo rüzgârda bir bayrak gibi dalgalanıyor. Bugün salı.'],
      [N, 'Kadıköy iskelesi, sabah dokuz buçuk. Martılar simitçinin tezgâhında, vapurlar yanaşıp kalkıyor. Annen bunların hiçbirine bakmıyor. Kalabalığın içinde seni arıyor; başını iki yana çeviriyor, bir radar gibi.'],
      [N, 'Seni görüyor. Yüzü bir anda değişiyor. Kızgınlık, özlem, yorgunluk, sevinç; dört poşet gibi, hepsi aynı anda taşınıyor. Poşetleri yere bırakmıyor. Seninle birlikte kucaklıyor.'],
      ['anne', 'Zayıflamışsın. Yok, kilo almışsın. Yok, zayıflamışsın. Saçın uzamış. Kim kesiyor saçını? Kendin mi kesiyorsun? Belli. Ver şu poşeti. Yok, verme, sen tepsiyi tut. Börek.'],
      [N, 'Tepsi ağır ve sıcak. Gece yarısı otobüse binmeden pişirmiş olmalı. Folyonun altından ıspanak ve peynir kokusu yükseliyor. Bir martı başının üstünde dönmeye başlıyor. Annen martıya bakıyor. Martı uzaklaşıyor.'],
      ['anne', 'Otobüste hiç uyumadım. Yanımdaki kadın Manisa’dan beri konuştu. Kızı Kadıköy’de okuyormuş, ev arkadaşı gece eve adam getiriyormuş. Ben dinledim, dinledim. Sonra dedim ki benimki tek oturuyor. Değil mi?', 'anne_yalan'],
      [N, '“Benimki tek oturuyor.” Annen bunu söylerken gözlerini kısıyor. Bir şey biliyor. Ya da bilmek istiyor. Telefondaki balıkçı sesini hatırlıyor olabilir mi? Annen hiçbir sesi unutmaz.', 'anne_yalan'],
      ['anne', 'Ev arkadaşın evde mi? Ece mi neydi adı? Gece çalışan. Onun için de börek yaptım. Gece çalışan insan börek yemez, bilirim. Ama yaptım. Yesin. Ne iş yapıyordu?', '!anne_yalan'],
      [N, 'Annen yürürken sana bir kâğıt uzatıyor. İçinde bir liste. “İstanbul’da yapılacaklar.” Bir: Evini görmek. İki: Ev arkadaşını görmek. Üç: Ev sahibini görmek. Dört: Seni eve götürmek. Dördüncü maddenin altı iki kez çizilmiş.'],
      [N, 'Telefonun cebinde titriyor. Ece: “Kaan Umut’la çıktı. Vapurda ses kaydı yapacaklar, akşama kadar. Ben uyuyacağım. Annene söyle, kusura bakmasın, akşam tanışırız.” Bir saniye sonra: “Zarfı bugün hazırlarız.”'],
      [N, 'Bir ses mesajı daha: Umut. “Kaan asistanım bugün. Ona bir kulaklık verdim, eski olanı değil, yenisini. Gözleri büyüdü. Merak etme. Kimse bir ses teknisyenine bakmaz. Herkes ses teknisyeninin mikrofonuna bakar.”'],
      [N, 'Kaan’ı bugün evden uzak tutmak için Umut bir plan yapmış. Vapur, ses, bütün gün. Kaan’ın kayıp ilanındaki yüzü bir vapurun güvertesinde. Belki de en iyi saklanma yeri kalabalığın içidir.'],
      [N, 'Dün gece Arka Oda’da çekilen videolar. Bu sabah biri sana bir bağlantı gönderdi; mahalle grubundan. “Kadıköy’de bir bodrum barında kardeşler.” Kırk bin izlenme. Kaan’ın yüzü, net, ağzıyla bir gitar çalarken.', 'kaan_sahne'],
      [N, 'Annenin poşetlerine bakıyorsun. Birinde kavanozlar; yeni reçeller, yeni salçalar. Birinde bir yorgan, vakumlanmış. Birinde senin çocukluk fotoğrafların; neden getirdi, bilmiyorsun. Dördüncüsü kapalı. Annen o poşeti hiç bırakmıyor.'],
      [N, 'Annen kalabalığın arasından yürümeye başlıyor, sen arkasından. İskeleden çıkarken sana dönüyor. Bir şey soracak. Annenin her sorusu aslında üç soru. Cevabın da üç cevap olmalı.'],
      ['anne', 'Şimdi bana doğruyu söyle. O evde kim var? Ben gelmeden söyle. Geldikten sonra söylersen kızarım. Önce söylersen yalnızca üzülürüm. Hangisi?']],
      ipucu: 'Annene ne kadarını anlatırsan, kapıdan o kadarıyla girer. Hiçbir şey anlatmazsan kapıdan her şeyi kendisi bulur.',
      choices: [
        { t: '“Ece var. Gece fırında çalışıyor. Tıp okumuştu, bıraktı. İyi biri.”', to: 'f1', set: 'anne_ece', toast: 'Annen poşetlerden birini sana verdi.' },
        { t: '“Ece var. Bir de kardeşi. Evden kaçmış, on yedi yaşında. Saklıyoruz.”', to: 'f1', set: 'anne_kaan' },
        { t: '“Anne, eve gidince görürsün. Poşetleri ver.”', to: 'f1', set: 'anne_sus' }] },

    f1: { set: 'ev', mood: G, on: ['anne'], lines: [
      ['anne', 'Fırında mı? Tıbbı bırakıp fırına mı? Bu kızın annesi biliyor mu? Bilmiyordur. Ben bilsem... Neyse. Ekmek yapmak da iş. İyi ekmek yapıyorsa iyi iş.', 'anne_ece'],
      [N, 'Annen yürürken başını sallıyor; kendi kendine konuşuyor. “Tıp. Altı yıl. Fırın.” Sonra durup sana bakıyor. “Sen de bir gün bırakırsan bana söyler misin?” Cevap beklemiyor. Yürümeye devam ediyor.', 'anne_ece'],
      [N, 'Annen duruyor. İskelenin çıkışında, kalabalığın ortasında. Poşetlerden biri elinden kayıyor, yere düşüyor, içinden bir kavanoz yuvarlanıyor. Kırılmıyor. Annen almıyor. Sana bakıyor.', 'anne_kaan'],
      ['anne', 'On yedi mi? Annesi? Annesi ne yapıyor? Annesi deli oluyordur. Ben olurdum. Sen bir gece gelmesen ben polisi, itfaiyeyi, muhtarı ararım. O kadın şu an ne yapıyor, biliyor musun?', 'anne_kaan'],
      [N, 'Annen kavanozu yerden alıyor. Silkeliyor. Poşete koyuyor. Sonra bir şey söylemeden yürümeye devam ediyor. Ama adımları değişmiş. Daha hızlı. Bir yere yetişmeye çalışan biri gibi.', 'anne_kaan'],
      [N, 'Annen başını sallıyor. “Görürüm” diyor. “Ben her şeyi görürüm.” Poşetleri vermiyor. Dördünü birden taşıyarak yürümeye devam ediyor. Sen yalnızca böreği taşıyorsun. Bir ceza gibi.', 'anne_sus'],
      [N, 'Kadıköy’ün içinden yürüyorsunuz. Annen her şeye bir yorum yapıyor. Duvar resimleri: “Kim boyadı bunları, belediye mi?” Kafeler: “Bu kadar kahve içilir mi?” Kediler: “Bunlar kimin? Herkesin mi? Herkesin olan kimsenin olmaz.”'],
      [N, 'Bir köşede annen duruyor. Gözleri kapalı kadının resmi. Uzun uzun bakıyor. “Bu kadın yorgun” diyor. “Uyumuyor. Dinleniyor. Fark var.” Sonra yürümeye devam ediyor. Sen resme bir kez daha bakıyorsun. Haklı.'],
      [N, 'Gece Fırını’nın önünden geçiyorsunuz. Kepenk inik. Annen kepengin üstündeki tabelayı okuyor. “Gece Fırını. Gece fırını mı olur? Ekmek sabah yenir.” Burnunu kaldırıyor; kepengin altından hâlâ sıcak ekmek kokusu sızıyor. Bir şey demiyor.'],
      [N, 'Annen her köşede telefonunu çıkarıp bir fotoğraf çekiyor. Babana göndermek için. Baban cevap vermiyor ama annen göndermeye devam ediyor. “Görüyor” diyor. “Görmeyen gibi görüyor.”'],
      [N, 'Lale Apartmanı. Annen kapının üstündeki mermere bakıyor. Kırık lale, tükenmez kalemle çizilmiş yeni lale. “Bunu kim çizdi?” diyor. “Güzel çizmiş.” Kırk iki basamak. Annen sayıyor. Yüksek sesle.'],
      [N, 'Sahanlıkta boş saksı, iki dondurma çubuğu. Annen eğilip okuyor. “Lütfen koparmayın. Bu bir deney.” “Ben de koparmadım.” Annen bir şey söylemiyor. Çantasından küçük bir poşet çıkarıyor. Fesleğen tohumu. Saksıya ekiyor. Sormadan.'],
      [N, 'Kapıdan giriyor. Ayakkabılarını çıkarıyor. Ayakkabılığa bakıyor. Senin ayakkabıların. Ece’nin ayakkabıları, topukları hizalı. Ve bir çift daha. Eski, beyaz, burnu tutkalla yapıştırılmış spor ayakkabılar.'],
      [N, 'Kaan vapura gitmedi mi? Gitti. Ama Umut’un eski botlarıyla. Kendi ayakkabıları burada kaldı. Annen ayakkabılara uzun uzun bakıyor. Hiçbir şey söylemiyor. Bir terzinin kumaşa baktığı gibi.'],
      [N, 'Salona geçiyor. Kanepenin üstünde Saniye Teyze’nin yün kazağı, katlanmış. Bir yastık. Kanepenin dibinde bir poşet ilaç; antibiyotik, şurup. Annen eğilip kutuyu alıyor. Okuyor. Yerine koyuyor.', 'salon_kal'],
      [N, 'Salona geçiyor. Koridorun prizinden yukarı, tavana doğru çıkan bir uzatma kablosu. Annen kabloyu parmağıyla takip ediyor, kapıya kadar, merdivene kadar. “Bu ne?” diyor. “Yukarıda ne var?”', 'cati_kal'],
      [N, 'Salona geçiyor. Buzdolabının kapağında ilaç saatleri, gülen bir kavanoz, büyük yuvarlak eğri harflerle “Reçel yok artık. Söz.” Annen kavanoz çizimine bakıyor. “Bunu sen mi çizdin? Sen çizemezsin.”', 'umut_sor'],
      [N, 'Banyo. Annen banyoya giriyor ve bir dakika çıkmıyor. Çıktığında elinde iki diş fırçası var. Sarı ve mavi. Bir de senin yeşilin. Üç fırça. Bir bardakta. Annen üçünü birden havaya kaldırıyor.'],
      ['anne', 'Üç. Üç fırça. Sen bir. Ece bir. Bu kim? Bana bir şey söyleyeceksen şimdi söyle. Fırçayla değil, ağzınla.'],
      [N, 'Ece’nin kapısı kapalı. Uyuyor. Kulak tıkaçlarıyla. Saat on. Annen elinde üç fırçayla koridorun ortasında. Mutfakta börek soğuyor. Ne yapacaksın?']],
      ipucu: 'Bir anneden eşyaları saklamak onu yalnızca daha dikkatli yapar. Göstermek bir hikâye anlatmaktır. Konuyu değiştirmek ise bazen bir çiçekle olur.',
      choices: [
        { t: 'Mavi fırçayı al, çekmeceye koy: “Yedek fırça anne. Misafir için.”', to: 'f2', set: 'esya_sakla', guven: { kaan: -1 } },
        { t: '“Kaan’ın. Ece’nin kardeşi. Otur, anlatayım.”', to: 'f2', set: 'esya_goster', guven: { kaan: +1 } },
        { t: '“Anne, balkona gel. Sana bir şey göstereyim. Melahat Hanım’ın sardunyaları.”', to: 'f2', set: 'sardunya_oyala' }] },

    f2: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      ['anne', 'Misafir için mi? Sen misafir mi ağırlıyorsun? Senin evine misafir gelir mi? Peki. Peki. Ben de misafirim. Benim fırçam nerede o zaman?', 'esya_sakla'],
      [N, 'Annen çekmeceyi açıp mavi fırçayı yeniden çıkarıyor. Islak olduğunu görüyor. Bu sabah kullanılmış. Yerine koyuyor. Sessizce. Annenin sessizliği bir bağırıştan daha yüksek.', 'esya_sakla'],
      [N, 'Annen mutfak sandalyesine oturuyor. Anlatıyorsun. Kısa. Kaan, çatı, ateş, hastane, kayıp ilanı. Annen bir kez bile sözünü kesmiyor. Bitince yalnızca “Böreği ısıt” diyor. “Bu çocuk ne zaman yemek yedi en son?”', 'esya_goster'],
      [N, 'Balkona çıkıyorsunuz. Sardunyalar sabah ışığında. Annen bir yaprağı parmaklarının arasında ovuşturuyor, kokluyor. “Sardunya” diyor. “Anneannen de yetiştirirdi. Sabah sulanır.” Sen bunu biliyorsun. Annen bilmiyor ki sen biliyorsun.', 'sardunya_oyala'],
      [N, 'Toprak nemli. Bu sabah suladın, annen uyanmadan önce. Annen toprağa bakıyor, sonra sana. “Sen mi suluyorsun bunları?” diyor. Başını sallıyorsun. Annen bir şey söylemiyor. Ama elini sırtına koyuyor.', 'sardunya'],
      [N, 'Ece’nin kapısı açılıyor. Uyumamış; konuşmaları duymuş. Saçları dağınık, gözleri şiş. Annene bakıyor. Annen Ece’ye bakıyor. İki kadın bir koridorun iki ucunda.'],
      ['ece', 'Merhaba teyze. Ben Ece. Hoş geldiniz. Kusura bakmayın, nöbetten... yani işten geldim. Uyuyordum.'],
      [N, 'Annen Ece’ye doğru yürüyor. Ece bir adım geri çekiliyor; refleks. Annen durmuyor. Ece’nin ellerini alıyor. Avuçlarını çeviriyor. Yanıkları görüyor. Bileğindeki çizgiyi.'],
      ['anne', 'Fırın yanığı bu. Benim annem de fırıncıydı, biliyor musun? Köyde. Kolları böyleydi. Gel, otur. Börek yaptım. Fırıncıya börek götürülmez derler, ama ben götürdüm.'],
      [N, 'Ece’nin yüzünde bir şey kırılıyor. Annen onu mutfağa götürüyor, bir sandalyeye oturtuyor, önüne bir dilim börek koyuyor. Ece böreğe bakıyor. Yemiyor. Sonra yiyor. Hızlı. Çok hızlı. Sonra yavaşlıyor.'],
      [N, 'Annen Ece’ye çay koyuyor, Ece’nin evinde, Ece’nin bardağına. Kimse buna şaşırmıyor. Anneler her mutfağı kendi mutfağı sayar. Ece bardağı alırken annene bakıyor; bir yabancıya değil, tanıdık birine bakar gibi.'],
      ['anne', 'Annen nerede kızım? Bursa’da mı? Ne iş yapar? Ev hanımı mı? Ben de ev hanımıyım. Ev hanımı dediklerine bakma. Biz evin hem hanımıyız hem uşağı hem bekçisi.'],
      [N, 'Ece “Ev hanımı” diyor, “ve bir eczacının karısı.” Annen başını sallıyor. “Eczacının karısı” diyor. “O da bir meslek.” Ece ilk kez gülüyor. Annen bunu bir zafer gibi karşılıyor; bir dilim daha börek koyuyor.'],
      [N, 'Ece’nin annesi “Sen benim doktorumsun” demişti. Senin annen Ece’ye “fırıncı” diyor. Ece ikinci dilimi alırken eli titremiyor.'],
      [N, 'Annen Ece’ye fırını soruyor. Ece anlatıyor. Hamur, sabah altı, Cemal Abi. Annen her cümlede başını sallıyor. Bir yerde “Mayayı akşamdan mı koyarsınız?” diye soruyor. Ece “Akşamdan” diyor. Annen “Doğru” diyor. Bir sınav geçilmiş.'],
      [N, 'Öğle olmadan Ece mutfak çekmecesinden bir zarf çıkarıyor. Boş, beyaz. Kendi cüzdanından dokuz bin. Bir buçuk aylık gece vardiyası, yüzlük banknotlar, düzgünce sayılmış. Senin dokuz binin bankadan çekilmiş, elinde.'],
      ['ece', 'Nevzat Bey yarın sabah gelecek, kirayı almaya. Elden. Bankaya inanmıyor. Bu zarfı bir yere koyalım. Ben uyuyacağım, sen annenle çıkacaksın. Güvenli bir yer.'],
      [N, 'On sekiz bin. Bir zarfın içinde. Annen zarfa bakıyor, rakamı tahmin ediyor, kaşlarını kaldırıyor. “Bu kadar mı?” diyor. “İzmir’de bununla üç ev tutarsın.” Ece zarfı uzatıyor. Sana.']],
      ipucu: 'Bir zarfı nereye koyduğun önemli değil gibi görünür. Ama bir evin her köşesi başka birinin gözüne de görünür.',
      choices: [
        { t: 'Mutfak çekmecesine, Ev Defteri’nin yanına koy.', to: 'f3', set: 'zarf_cekmece' },
        { t: 'Buzdolabının üstüne, Kuşadası mıknatısının altına.', to: 'f3', set: 'zarf_dolap' },
        { t: 'Kendi odana, kitaplığın arkasına.', to: 'f3', set: 'zarf_oda' }] },

    f3: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Zarfı Ev Defteri’nin yanına koyuyorsun. Çekmece kapanıyor. Melahat Hanım’ın defteri ve bir zarf para. Ece başını sallıyor. “İyi yer” diyor. “Kimse oraya bakmaz.”', 'zarf_cekmece'],
      [N, 'Zarfı buzdolabının üstüne, mıknatısın altına koyuyorsun. Kuşadası 1998. Zarf mıknatısın altından bir parmak taşıyor. Ece “Yüksek” diyor. “Kimse yukarı bakmaz.”', 'zarf_dolap'],
      [N, 'Zarfı kitaplığın arkasına koyuyorsun. Kitapların arasında, eski telefonun yanında. Ece “Odan” diyor. “Senin odana kimse girmez.” Sonra ikiniz de bir an susuyorsunuz. Kapüşonlu. Saç teli. Girmişti.', 'zarf_oda'],
      [N, 'Çıkarken annen kapıyı kilitliyor. İki kez. Sonra bir kez daha deniyor. Kilitli. Sana dönüp “Bu kilit eski” diyor. “Her anahtar açar bunu. Benim evin anahtarı bile açar.” Gülüyor. Sen gülmüyorsun.'],
      [N, 'Kadıköy çarşısı, öğle. Annen bir balıkçı tezgâhının önünde. Balıkçı “Taze, taze, canlı!” diyor. Annen bir istavritin solungacını kaldırıp bakıyor. “Canlı değil” diyor. “Dünkü.” Balıkçı itiraz etmiyor.'],
      [N, 'Annen pazarlık yapıyor. Kazanıyor. Yarım kilo hamsi, iki limon, bir demet roka. Poşeti sana veriyor. Sonra bir kuruyemişçinin önünde duruyor. Leblebi. Sen leblebiyi çocukken çok severdin. Hâlâ seviyorsun.'],
      [N, 'Telefonun titriyor. Umut bir fotoğraf göndermiş. Vapurun güvertesi. Kaan, Umut’un kulaklığıyla, bir mikrofonu martılara tutuyor. Gülüyor. Kayıp ilanındaki çocuk değil bu. Altında: “Asistanım. Ücretsiz. Simitle çalışıyor.”'],
      [N, 'Fotoğrafta Kaan’ın arkasında Haydarpaşa, sarı, devasa. Umut’un gölgesi güvertede, uzun, kulaklıklı. İkisi bir kare içinde; biri kaybolmuş, biri saklıyor. Ama ikisi de gülüyor.'],
      [N, 'Annen fotoğrafı omzunun üstünden görüyor. Bir şey sormuyor. Bir şey anlamış gibi başını sallıyor. Leblebi paketini kapatıyor. Sonra çantasından bir zarf çıkarıyor. Bu zarf kira zarfı değil. Bir otobüs bileti.'],
      ['anne', 'Cuma. İzmir. Sabah dokuzda. Burak’ın bankasında mülakat, saat ikide. Burak ayarladı. Kadrolu. Sigortalı. Yemek kartı. Ben de geliyorum dönüşte, seninle.'],
      [N, 'Annen bunu söylerken bir hamsi poşetini bir elinden öbürüne geçiriyor. Poşet damlıyor. Ayakkabının burnuna iki damla tuzlu su. İlk günkü gibi. Kadıköy her şeyi tekrar ediyor.'],
      ['anne', 'Bak, kızmadan dinle. Bu ev, bu kira, bu ihtarname... Teyzen söyledi, emlakçı oğlu söylemiş, Kadıköy’de herkes evden çıkarılıyormuş. Sen de çıkarılacaksın. Ondan önce gel. Odan hazır. Mavi.'],
      [N, 'Annen ihtarnameyi nereden biliyor? Teyzenin emlakçı oğlu. Bütün Türkiye bir apartman. Bilet elinde. Tarih, saat, koltuk numarası. Koltuk on yedi. Pencere kenarı. Annen her zaman pencere kenarı alır.'],
      [N, 'Annen sesini alçaltıyor. “Baban da istiyor” diyor. “Söylemiyor. Ama dün gece senin odanın kapısını açtı, baktı, kapattı. Mavi boyaya baktı. Bir şey söylemedi. Ben biliyorum ne demek o.”'],
      [N, 'Annen bileti sana uzatıyor. Elleri sabit. Ama gözleri bir şey saklıyor; bir korku. Seni İstanbul’a kaybetmekten değil. Senin İstanbul’da bir şeyi kaybetmenden korkuyor.'],
      [N, 'Kafede Ege “Eskişehir’e dönmeyeceğim” demişti. Bir bodrum katında karar vermişti. Senin bodrum katın neresi? Senin kararın nerede verilecek? Bir balıkçının önünde, bir leblebi paketinin yanında mı?'],
      [N, 'Bilet havada. Annen bekliyor. Balıkçı yine bağırıyor: “Taze, taze!” Kimse dönüp bakmıyor.']],
      ipucu: 'Bir bileti almak bir kapıyı açık tutar; reddetmek bir kapıyı kapatır. Düşünmek ise annene bir hafta daha bekleme demek.',
      choices: [
        { t: 'Bileti al: “Tamam anne. Gideceğim. Mülakata.”', to: 'f4', set: 'izmir_evet', toast: 'Annen bileti eline bıraktı. Hiç bırakmayacakmış gibi.' },
        { t: '“Gitmeyeceğim anne. Burada bir hayatım var.”', to: 'f4', set: 'izmir_hayir' },
        { t: '“Bileti sakla. Perşembe akşamı cevap vereceğim.”', to: 'f4', set: 'izmir_belki' }] },

    f4: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Bileti alıyorsun. Annen elini bırakmıyor. Bileti ikiniz birden tutuyorsunuz bir an. Sonra annen bırakıyor ve hemen başka bir şeye dönüyor: “Leblebi aldık mı? Aldık. Peynir? Peynir alalım.”', 'izmir_evet'],
      [N, 'Annen bileti çantasına geri koyuyor. Yavaşça. Fermuarı çekiyor. “Burada bir hayatın var” diyor. Senin cümleni. Tekrarlıyor, tartar gibi. “Hayat. Peki. Hayatını görelim o zaman. Bu akşam.”', 'izmir_hayir'],
      [N, 'Annen bileti çantasının ön cebine koyuyor, kolayca çıkarılacak bir yere. “Perşembe” diyor. “Perşembe akşamı ben burada olmayacağım ama telefonum yanımda olacak. Telefonum her zaman yanımda.”', 'izmir_belki'],
      [N, 'Annen bir sokak satıcısından iki mısır alıyor. Birini sana veriyor. Çocukken her pazar Kordon’da aynısını yapardı. Mısırı ısırıyorsun. Sıcak, tuzlu. Annen bakmıyor ama gülümsüyor. Bir kare, otuz yıl.'],
      [N, 'Peynirci. Annen tadına bakıyor, beğenmiyor, bir başkasının tadına bakıyor, beğeniyor. Peynirci annene bir dilim daha veriyor; bedava. Annen her yerde bedava bir şey alır. Bir yetenek bu.'],
      [N, 'Kalabalığın içinde annenin kolunu tutuyorsun. Annen buna şaşırıyor. Kolunu çekmiyor. Bir süre öyle yürüyorsunuz; anne ve çocuk, Kadıköy çarşısında, ellerinde hamsi ve leblebi.'],
      [N, 'Sevim Abla’nın kafesinin önünden geçiyorsunuz; Fincan. Camdan içerisi görünüyor. Ege tezgâhın arkasında, süt köpürtüyor. Seni görüyor. Elindeki sürahiyi bırakıp camın önüne geliyor. El sallıyor. Annene de.'],
      [N, 'Annen el sallayan Ege’ye bakıyor. Ege dışarı çıkıyor, önlüğü ters bağlı. “Merhaba teyze!” diyor. “Ben Ege. Ortağım bu. Proje ortağı. Akademik.” Annen “Akademik” kelimesini bir meyve gibi tartıyor.'],
      [N, 'Ege annene bir kahve ikram ediyor. Annen kahveyi içiyor, fincanın kenarındaki patatesi görüyor. “Bu ne?” diyor. Ege “Kalp” diyor. Annen “Değil” diyor. Ege “Değil” diye kabul ediyor. Annen gülüyor. Annen gülmez.'],
      [N, 'Proje yalnızca Ege’nin artık. Sen hayır demiştin. Ama Ege annene “ortağım” diyor yine de. Annen bunu bilmiyor. Ege bunu sana göz kırparak söylüyor.', 'ege_ret'],
      [N, 'Ege annene kafenin hikâyesini anlatıyor. Sevim Abla, kahve makinesi “dede”, patates köpükleri. Annen dinliyor, bir yerde “Makineye isim mi verdiniz?” diyor. Ege “Her şeye isim veririz” diyor. Annen “Biz de buzdolabına Ahmet derdik” diyor. Bunu hiç bilmiyordun.'],
      [N, 'Kafeden çıkıyorsunuz. Annen birkaç adım sessiz yürüyor. Sonra aniden, bakmadan, sana soruyor. Sesini alçaltmadan. Çarşının ortasında, herkesin duyabileceği bir sesle.'],
      ['anne', 'Sevdiğin biri var mı? Söyle. Kızmam. Burak’ın nişanlısını gördüm, bankacı. Teyzen her gün gösteriyor fotoğrafını. Ben de bir gün göstermek isterim. Var mı?'],
      [N, 'Annenin sorusu bir vapur düdüğü gibi: herkes susuyor. Ya da öyle geliyor sana. Bir duvarın öbür tarafındaki biri. Bir kafenin tezgâhının arkasındaki biri. Ya da hiç kimse.']],
      ipucu: 'Annene bir isim vermek o ismi aileye sokmaktır. “Yok” demek ise bir kapıyı kapatmaz; yalnızca annenin gözünü daha çok açar.',
      choices: [
        { t: '“Belki. Yan komşum. Umut. Ses işi yapıyor.”', to: 'f5', set: 'anne_umut', guven: { umut: +1 } },
        { t: '“Belki. Ege. Az önce gördün.”', to: 'f5', set: 'anne_ege', guven: { ege: +1 } },
        { t: '“Yok anne. Şimdilik yok.”', to: 'f5', set: 'anne_yok' }] },

    f5: { set: 'apartman', mood: G, on: ['anne', 'saniye'], delil: 'defter', lines: [
      ['anne', 'Ses işi mi? Ne demek ses işi? Şarkıcı mı? Değil mi? Montaj mı? Ne montajı? Neyse. Komşu iyi. Yakın. Duvar ortak. Kavga edince kaçacak yer yok. İyi.', 'anne_umut'],
      ['anne', 'O patates çizen çocuk mu? Hıh. Gözleri iyi. Kahvesi kötü. Ama gözleri iyi. Önlüğünü ters bağlamış, gördün mü? Biri ona önlük bağlamayı öğretmeli.', 'anne_ege'],
      ['anne', 'Şimdilik. Peki. Şimdilik iyi bir kelime. İçinde bir kapı var. Ben de babana şimdilik demiştim. Otuz yıl oldu.', 'anne_yok'],
      [N, 'Öğleden sonra bir. Apartmana dönüyorsunuz. Kapı aralık; bu kez kâğıt yok, terlik yok. Yalnızca açık. Annen eşikte duruyor. “Bu kapı hep açık mı?” Hayır. Hiç değil. Kilitlenir. Biri açık bırakmış.'],
      [N, 'İkinci katta Saniye Teyze’nin kapısı ardına kadar açık. Teyze eşikte, ama bu kez Paşa’yla değil, defteriyle. Defteri iki eliyle tutuyor, göğsüne bastırarak. Seni görünce yüzü değişiyor. Sonra annenle karşılaşıyor.'],
      [N, 'Saniye Teyze’nin yüzü bembeyaz. Yaşlı kadın titriyor; kızgınlıktan. “Kapıyı açık bıraktı” diyor. “Benim apartmanımın kapısını. Kırk yıldır kimse açık bırakmaz. Bir o.”'],
      [N, 'İki kadın birbirine bakıyor. Saniye Teyze annenin dört poşetine, annen Saniye Teyze’nin topuzundaki kaleme. Bir saniye. Sonra annen “Siz terzisiniz” diyor. Teyze “Siz annesiniz” diyor. Anlaşıyorlar. Kırk yıllık bir dil.'],
      ['saniye', 'Gel buraya, {kh}. Bir şey göstereceğim. Annen de gelsin, anneler bilir. Bugün sabah. Salı. Tolga geldi. Yine. Saat on biri beş geçe.'],
      [N, 'Defterin bugünkü sayfası. Saniye Teyze’nin büyük, dikkatli harfleri. “Salı. 11.05: T. Tık tık. Sakız. Yukarı.” Bir satır boşluk. “11.38: T. aşağı. Hızlı. Çok hızlı. Kapıyı açık bıraktı.”'],
      [N, 'Altında bir not, kurşun kalemle, sonradan eklenmiş: “Ece kızın kapısı? Ses yok. Uyuyor. Altı numaranın ötekisi annesiyle çarşıda. Çocuk yan dairenin adamıyla vapurda. Ev boştu. Ev boş.”'],
      [N, 'Ev boştu. Salı. On biri beş geçe. Duvar_1’deki ses aklına geliyor: “Salı ve perşembe ev boş.” Biri o cümleyi bir program gibi uyguluyor.'],
      [N, 'Duvar_1’i Umut’tan almıştın. Bir dosya, bir ses. Şimdi yanında bir defter sayfası var. Bir ses, bir tarih, bir saat. Leyla’nın istediği üç şeyden ikisi.', 'kayit_iste'],
      [N, 'Telefonunda ıslak bir ayakkabı izinin fotoğrafı. Topuğunda bir çentik. Saniye Teyze’nin defterinde “Tık tık.” Bir iz, bir ses. Aynı ayakkabı.', 'iz_foto'],
      [N, 'Dün gece karşı kaldırımdaki arabanın fotoğrafını çekmiştin. Plaka, yüzük. Saniye Teyze’nin plakasıyla aynı. Üç gece, bir araba, bir adam.', 'tolga_foto'],
      [N, 'Saniye Teyze Kaan’ı saklamaya söz vermişti; defterine yazmamıştı. Bugün yazıyor ama. “Çocuk yan dairenin adamıyla vapurda.” Sırrı değil, sırrın yerini yazıyor; Kaan’ın burada olmadığını.', 'saniye_sir'],
      [N, 'Saniye Teyze defterin önceki sayfalarını da çeviriyor. Geçen salı. Ondan önceki perşembe. Hep aynı satır: “11.05: T.” Bazen “11.10”, bir kez “10.58.” Bir program. Bir alışkanlık. Bir adamın haftalık işi.'],
      [N, 'Paşa defterin kenarını kokluyor. Saniye Teyze defteri hafifçe çekiyor. “Bu senin mama defterin değil” diyor kediye. Annen gülüyor; dişlerini göstermeden, yalnızca burnundan. Annenin en samimi gülüşü budur.'],
      [N, 'Annen defterin sayfasına bakıyor. Gözlüğünü takıyor. Okuyor. Sonra sana bakıyor. “Bu Tolga kim?” diyor. Sesi sakin. Annenin sakin sesi bir fırtınanın ilk rüzgârıdır.'],
      [N, 'Saniye Teyze defteri sana uzatıyor. “Bu sayfa senin” diyor. “İstersen yırt, al. İstersen fotoğrafını çek. İstersen bir gün ben gelirim, söylerim. Kime söylemem gerekiyorsa. Bir hâkime bile.”']],
      ipucu: 'Bir sayfa bir delildir; bir tanık ise bir ses. Hepsini şimdi istemek, yaşlı birine ağır gelebilir.',
      choices: [
        { t: '“Saniye Teyze, bir gün gelir misiniz? Bir masaya. Söylemeniz gerekebilir.”', to: 'f6', set: 'saniye_tanik', toast: 'Saniye Teyze topuzundaki kalemi düzeltti. “Gelirim.”' },
        { t: 'Sayfanın fotoğrafını çek. Defter onda kalsın.', to: 'f6', set: 'defter_foto' },
        { t: '“Şimdi değil teyze. Önce eve bakayım.”', to: 'f6', set: 'defter_sonra' }] },

    f6: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      ['saniye', 'Gelirim. Kırk yıldır bu merdivende bir şey görüyorum, kimse sormadı. Sen sordun. Gelirim. Bir hâkimin karşısında da yazdığımı okurum. Gözlüğümü de takarım.', 'saniye_tanik'],
      [N, 'Fotoğrafı çekiyorsun. Saniye Teyze defteri kapatıyor, göğsüne bastırıyor. “Ben bunu saklarım” diyor. “Kimse almaz benden. Paşa korur.” Paşa esniyor.', 'defter_foto'],
      [N, 'Saniye Teyze başını sallıyor. “Bak, bak” diyor. “Bir şey olmuştur. Bir adam hızlı inerse bir şey olmuştur.” Defteri kapatıyor. Ama kapısını kapatmıyor. Açık bırakıyor. Merdiveni izliyor.', 'defter_sonra'],
      [N, 'Merdivenden çıkarken annen Saniye Teyze’ye dönüp bir şey soruyor. Teyze cevap veriyor. Sen duymuyorsun; ama annen başını sallıyor ve bir şey ezberliyor. İki kadın bir anda bir ittifak kurmuş.'],
      [N, 'Kapını açıyorsun. Kilit dönüyor; iki kez. Ece kilitlemiş. İçerisi sessiz. Ece hâlâ uyuyor, kulak tıkaçlarıyla. Annen arkandan giriyor. Poşetleri mutfağa bırakıyor.'],
      [N, 'Hiçbir şey dağınık değil. Hiçbir şey kırık değil. Perdeler kapalı. Ama salonda bir koku. Nane sakızı. Biber. Annen burnunu kırıştırıyor. “Bu ne kokusu?” diyor. “Sen bu parfümü sürmezsin.”'],
      [N, 'Balkon kapısı. Sardunyalar. En büyük saksı, kırmızı olanı. Bir karış sola çekilmiş. Yine. Toprağın eski yerinin dairesi yine boşta. Biri onu fotoğraf için yine oynatmış.'],
      [N, 'Mutfak çekmecesini açıyorsun. Ev Defteri. Melahat Hanım’ın yazısı. Defterin yanı boş. Zarf yok. Defterin altına bakıyorsun. Çekmecenin arkasına. Yok.', 'zarf_cekmece'],
      [N, 'Buzdolabının üstüne uzanıyorsun. Kuşadası 1998. Mıknatıs yerinde. Altında hiçbir şey yok. Buzdolabının arkasına bakıyorsun; düşmüş olabilir. Toz, bir eski fatura. Zarf yok.', 'zarf_dolap'],
      [N, 'Kitaplığına gidiyorsun. Kitapların arkasına elini sokuyorsun. Eski telefon. Toz. Bir kalem. Zarf yok. Kitapların sırası değişmiş. Biri hepsini çıkarıp geri koymuş. Ters.', 'zarf_oda'],
      [N, 'Ev Defteri hâlâ çekmecede. Ama sayfaları karışmış. Çatı zarfının olduğu sayfa ters dönmüş. Biri defteri karıştırmış, belki bir şey aramış, sonra aceleyle kapatmış. Melahat Hanım’ın tarifleri buruşmuş.'],
      [N, 'Annen her şeyi izliyor. Sen çekmeceleri açarken o arkanda, sessiz. Bir kez eğilip yerden bir şey alıyor. Gümüş bir kâğıt, üçgen katlanmış. Nane sakızı kâğıdı. Annen kâğıdı avucunda sıkıyor.'],
      [N, 'On sekiz bin. Ece’nin bir buçuk aylık gece vardiyası. Senin bankadan çektiğin dokuz bin. Bir zarfın içinde. Yok.'],
      [N, 'Ece’nin kapısını çalıyorsun. Kural 2 yok artık. Ece kapıyı açıyor, kulak tıkacını çıkarıyor. Yüzüne bakıp anlıyor. “Ne?” diyor. Sonra arkasındaki annene bakıyor. Sonra mutfağa. “Zarf mı?”'],
      [N, 'Telefonunu çıkarıp Ece’ye yazmak istiyorsun, ama Ece burada, kapının ardında. Mesaj yerine kapıyı çalmak gerekiyor. Bir buçuk ayda ilk kez gerçekten çalmak.'],
      [N, 'Annen kapıda duruyor. Elinde hâlâ gümüş sakız kâğıdı. Ece’nin kapısının koluna bakıyor; kolda hafif, yağlı bir parmak izi. Annen bir şey söylemiyor ama izin yanına kendi parmağını koymuyor.'],
      [N, 'Ece mutfağa koşuyor. Her yere bakıyor; senin baktığın her yere bir daha. Daha hızlı. Sonra duruyor. Elleri masanın kenarında. “Dokuz bin” diyor. “Bir buçuk ay. Her gece. Dokuz bin.”'],
      [N, 'Öğleden sonra boyunca bekliyorsunuz. Ece mutfak masasında, sen balkonda, annen salonda. Kimse kimseyle konuşmuyor. Saat dörtte Ece bir kez kalkıp çekmeceyi bir daha açıyor. Zarf yine yok.'],
      [N, 'Annen bir ara kalkıp sardunyaların saksısını eski yerine itiyor. Toprağın dairesinin içine. Sana bakmadan. Annen bilmiyor ama Melahat Hanım’ın saksısını yerine koyuyor.'],
      [N, 'Akşamüstü beş. Kapı açılıyor. Umut ve Kaan. Kaan’ın elinde bir mikrofon, yüzünde rüzgârdan bir kırmızılık. Gülüyor. “Abla! Martıların sesini kaydettim, tam yirmi üç martı!” Kimse gülmüyor. Kaan’ın gülüşü yavaşça iniyor.'],
      [N, 'Kaan Ece’nin yüzüne bakıyor. Sonra sana. Sonra annene; tanımadığı bir kadına. Sonra mutfak çekmecesine, açık, boş. Gözleri hızlı. Bir şey anlıyor; ne olduğunu, ne olacağını. Mikrofonu bırakmıyor.'],
      [N, 'Ece Kaan’a bakıyor. Uzun. Kaan’ın “Yediklerim, geri ödenecek” listesi. Çatıda, kirişe iğnelenmiş. Reçel, yoğurt, peynir. Kaan bu evden şeyler aldı. Herkes bunu biliyor. Annen de biliyor artık.'],
      [N, 'Umut’un yüzü değişiyor. Vapurda bütün gün gülmüş bir yüz, bir saniyede bir montaj masasının yüzüne dönüyor; dikkatli, kesin. Bir şey kesmeye hazır. Ama neyi?'],
      [N, 'Annen mutfağın kapısında. Kaan’ı ilk kez görüyor. On yedi yaşında, zayıf, kapüşonlu. Kayıp ilanındaki çocuk. Annen ellerini önlüğüne siliyor; önlüğü yok, ama siliyor. Herkes sana bakıyor.']],
      ipucu: 'Kime şüpheyle baktığın o odada bir bıçak gibi kalır. Kanıtın gösterdiği yere bakmak zor ama doğru olabilir. Sakin olmak herkese bir nefes verir.',
      choices: [
        { t: '“Kaan... zarfı gördün mü? Sabah evde miydin?”', to: 'f7', set: 'kaan_suphe', guven: { kaan: -2, ece: -1 } },
        { t: '“Saniye Teyze’nin defterine göre Tolga on biri beş geçe buradaydı.”', to: 'f7', set: 'tolga_suphe', guven: { kaan: +1 } },
        { t: '“Herkes otursun. Kimse kimseyi suçlamıyor. Önce çay.”', to: 'f7', set: 'sakin', guven: { ece: +1 } }] },

    f7: { set: 'ev', mood: 'gece', on: ['anne', 'ece', 'kaan', 'umut'], lines: [
      [N, 'Kaan’ın yüzü bir anda boşalıyor. Mikrofon elinden kayıyor, Umut yakalıyor. “Ben vapurdaydım” diyor Kaan. Sesi çok küçük. “Bütün gün. Umut abiyle. Yirmi üç martı.” Kimse ona bakmıyor. O da kimseye bakmıyor.', 'kaan_suphe'],
      [N, 'Umut bir adım öne çıkıyor. “Sabah dokuzdan beri benimleydi” diyor. “Bir saniye bile ayrılmadı. Tuvalete bile beraber gittik, vapurda.” Sesi kesin. Ama Kaan’ın yüzündeki şey geçmiyor. Bir kere sorulmuş bir soru geri alınmaz.', 'kaan_suphe'],
      [N, 'Defterin fotoğrafını gösteriyorsun. Ya da yalnızca saati söylüyorsun. On biri beş. Tık tık. Sakız. On biri otuz sekizde hızlı iniş. Ece’nin yüzü sertleşiyor. Annen “Tolga kim?” diye soruyor yine. Bu sefer biri cevap veriyor. Umut.', 'tolga_suphe'],
      [N, 'Kaan bir an sana bakıyor. Sonra başını eğiyor. Teşekkür etmiyor; teşekkür edilecek bir şey değil bu. Ama omuzları bir parmak iniyor.', 'tolga_suphe'],
      [N, 'Çay demliyorsun. Annen sandalyeleri diziyor; beş kişi, dört sandalye. Umut kendi taburesini getiriyor yine. Kimse bir şey söylemiyor. Çaydanlığın sesi. Sonra annen konuşuyor; ilk kim konuşacaksa.', 'sakin'],
      [N, 'Annen herkese bir bardak çay koyuyor. Kaan’a en büyük dilim böreği. Kaan böreğe dokunmuyor. Annen tabağı biraz daha itiyor. Kaan yine dokunmuyor. Annen bir şey söylemiyor, tabağı bir parmak daha itiyor.'],
      [N, 'Umut kendi taburesinde oturuyor, kulaklığı boynunda. Vapurdan anlatıyor; kısa, çünkü kimse dinlemiyor. Yirmi üç martı. Bir simitçi. Kaan’ın bir kadına yol tarif etmesi. Kayıp ilanındaki çocuğa kimse bakmamış. Kalabalık bazen en iyi saklanma yeri.'],
      [N, 'Umut cebinden bir şey çıkarıp Kaan’ın önüne koyuyor. Bir USB bellek. “Bugünün kayıtları” diyor. “Senin. Sen kaydettin, sen sakla.” Kaan belleğe bakıyor. Elini uzatmıyor. Umut belleği orada bırakıyor.'],
      [N, 'Nevzat Bey yarın sabah gelecek. Kirayı almaya. Elden. On sekiz bin. Ve 31 Aralık’a üç hafta var. İhtarname, otuz sekiz bin, dördüncü madde, şimdi de bir zarf.'],
      ['ece', 'Ben Nevzat Bey’e söylerim. Yarın. Zarf kayboldu derim. Bana inanmaz. Kiracı kirayı kaybettim derse kim inanır? Ben inanmazdım.'],
      [N, 'Kaan bir şey söylemek için ağzını açıyor. Annen onun önüne bir bardak çay koyuyor. Kaan susuyor. Bardağın sıcağı ellerini biraz kendine getiriyor. Gözleri bardağın yaldızlı kenarında.'],
      [N, 'Annen çantasını açıyor. Cüzdanını çıkarıyor. İçinden bir tomar para; yüzlükler, ikiye katlanmış, bir lastikle tutturulmuş. Annenin “ne olur ne olmaz” parası. Yıllardır biriktirdiği.'],
      [N, 'Annen bir şey söylemeden önce Ece’ye bakıyor. Uzun. Bir annenin başka birinin çocuğuna baktığı gibi. Bir buçuk aylık gece vardiyası. Annen bunun ne demek olduğunu biliyor; kendi annesi köyde fırıncıydı.'],
      ['anne', 'Bu on bin. Bende bu kadar var. Gerisini teyzenden alırım, sabaha kadar havale eder. Yarın o adam gelince verirsiniz. Kimse kimseye bir şey söylemez. Zarf kaybolmadı. Zarf burada.'],
      [N, 'Annen parayı masaya koyuyor. Lastik paranın ortasını bir kemer gibi sıkıyor. Kenarlarında annenin parmak izleri. Kırk yılın tasarrufu, bir mutfak masasında.'],
      [N, 'Ece paraya bakıyor. Sonra annene. Gözleri doluyor. “Teyze” diyor, “ben sizin paranızı...” Annen elini kaldırıyor. “Sus” diyor. “Sen benim parama değil, benim böreğime dokunmadın daha. Önce o.”'],
      [N, 'Umut bir şey söylemiyor. Ama kulaklığını boynundan çıkarıp masaya koyuyor. Bir ses teknisyeni kulaklığını bırakırsa, dinlemeyi bırakmış demektir. Ya da her şeyi çıplak kulakla duymak istiyordur.'],
      [N, 'Kaan masanın ucunda. Parayı görüyor. Elleri dizlerinin arasında. Bir şey hesaplıyor; “Yediklerim, geri ödenecek.” Bir yetişkinin parası, onun yüzünden bu masada. Öyle düşünüyor olmalı.'],
      [N, 'Masanın üstünde parayla Ev Defteri yan yana duruyor. Melahat Hanım’ın tarifleri, annenin biriktirdiği para. İki kadın, hiç tanışmamış iki ev hanımı, bir mutfak masasında aynı şeyi yapıyor. Bir evi ayakta tutmaya çalışıyor.'],
      [N, 'Annen sana bakıyor. Para senin önünde. Annenin sözü bir teklif değil; bir karar. Ama sen artık annenin evinde değilsin. Bu masa senin masan.']],
      ipucu: 'Bir annenin parasını almak bir yükü kaldırır, bir başkasını koyar. Reddetmek gururdur. Borç demek ise ikisinin ortası; ama annenle borç hesabı tutulur mu?',
      choices: [
        { t: 'Parayı al. “Sağ ol anne.”', to: 'f8', set: 'anne_para_al' },
        { t: 'Parayı annenin çantasına geri koy. “Bunu biz çözeceğiz.”', to: 'f8', set: 'anne_para_ret', guven: { ece: +1 } },
        { t: '“Alırım. Ama borç. Her ay ödeyeceğim. Yazalım.”', to: 'f8', set: 'anne_borc' }] },

    f8: { set: 'apartman', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Parayı alıyorsun. Annen başını sallıyor; bir şey hallolmuş gibi. Ece’nin gözlerinden bir damla düşüyor, masaya. Annen bir peçete uzatıyor. Kaan parayı izliyor. Hiçbir şey söylemiyor.', 'anne_para_al'],
      [N, 'Parayı annenin çantasına geri koyuyorsun. Annen sana bakıyor. Kızgın değil. Şaşkın. Sonra gururlu mu? Belki. “Peki” diyor. “Peki. Siz çözün. Ama ben burada otururum, çözerken izlerim.”', 'anne_para_ret'],
      [N, 'Ece annene sarılıyor. Annen buna hazırlıksız; kolları bir an havada kalıyor. Sonra Ece’nin sırtına iniyor. İki kez vuruyor. Annenin sarılma dili budur. İki vuruş. Ne olursa olsun.', 'anne_para_al'],
      [N, 'Annen çantasının fermuarını çekerken bir an duruyor. İçeride bilet var. Cuma, sabah dokuz, koltuk on yedi. Annen bileti görüyor. Sonra sana bakıyor. Fermuarı kapatıyor.', 'anne_para_ret'],
      [N, 'Bir kâğıt çıkarıyorsun. Annene borcunu yazıyorsun. On bin. Her ay bin. Annen kâğıda bakıyor, sonra imzalıyor. Alt köşeye küçük bir kalp çiziyor. “Faiz” diyor.', 'anne_borc'],
      [N, 'Annen yatmadan önce Ece’ye bir şey veriyor. Dördüncü poşet. Hiç bırakmadığı. İçinde el örgüsü bir hırka, koyu yeşil. “Senin için ördüm” diyor. “Otobüste. Ölçün yoktu, tahmin ettim.” Ece hırkayı giyiyor. Tam oluyor.'],
      [N, 'Ece’nin yüzü hırkanın yakasında kayboluyor. Kimse bir şey söylemiyor. Annen ışığı söndürüp odana giriyor. Ece salonda, hırkayla, uzun süre öyle oturuyor.'],
      [N, 'Gece. Annen senin odanda, senin şiltende uyuyor; sen salondaki koltukta. Ece işe gitmiş; Cemal Abi’nin izni bitti. Kaan nerede yatıyorsa orada, ama uyumuyor. Bunu biliyorsun. Merdivende bir ses.'],
      [N, 'Kapıyı açıyorsun. Merdiven karanlık. Işığa basmıyorsun. Kırk iki basamağın en üstünde, çatı arasının dar merdiveninin başında, Kaan oturuyor. Kapüşonlu. Saniye Teyze’nin kazağı. Dizleri çenesinde.'],
      [N, 'Yanına oturuyorsun. Basamak soğuk. Kaan kıpırdamıyor. Aşağıdan Paşa’nın gece miyavı geliyor. Saniye Teyze’nin makinesi; gece yarısı, bir perde mi, bir etek mi.'],
      [N, 'Kaan’ın nefesi buğu yapıyor; merdiven boşluğu soğuk. Kaan buğuya bakıyor. Elini kaldırıp havada bir şey yazar gibi yapıyor. Yazmıyor. Elini indiriyor.'],
      [N, 'Kaan bir süre bir şey söylemiyor. Sonra telefonunu çıkarıyor. Bir video. Arka Oda. Kendisi, ağzıyla bir gitar, ablası yanında. Altında bir yorum: “Bu çocuk Bursa’daki kayıp çocuk değil mi?” Altında başka biri: “Babasına haber verdim.”', 'kaan_sahne'],
      [N, 'Kaan bir süre bir şey söylemiyor. Sonra telefonunu çıkarıyor. Annesinden bir mesaj, okunmamış. Önizlemede yalnızca ilk kelimeler: “Kaan, oğlum, neredesin, baban...” Kaan açmıyor. Telefonu kapatıyor.', '!kaan_sahne'],
      [N, 'Kaan’ın yanında küçük bir sırt çantası var. Kapalı. İçi dolu. Çatıdaki şilte, kitap, kamp lambası; hepsi mi? Ona bakmıyorsun. O da çantaya bakmıyor. İkiniz de çantanın orada olduğunu biliyorsunuz.'],
      ['kaan', 'Ben almadım. Zarfı. Bilmem gerek. Sen bana inanıyor musun? Ablam inanmıyor. Ablam bakmadı bana. Annen bakmadı. Umut abi inanıyor. Ama o beni bütün gün gördü, o yüzden. Sen? Sen beni görmedin.'],
      [N, 'Merdiven boşluğunda bir rüzgâr var. Çatı arasının kapısı aralık kalmış olmalı. Rüzgâr Kaan’ın kapüşonunun ipini sallıyor. Kaan ipi yakalıyor, parmağına dolaştırıyor, bırakıyor.'],
      [N, 'Kaan’ın yuvarlak, eğri harfleri. “Yediklerim, geri ödenecek.” Reçel, yoğurt, peynir, iki dilim. Her şeyi yazdı. Her şeyi geri ödemeye söz verdi. On sekiz bini yazar mıydı?'],
      [N, 'Kaan’ın kolunda hâlâ hastanedeki serumun bandının izi var. Pembe bir kare. Bir haftadır yapıştırılıp çıkarılmış bir bant. Bir çocuğun kolu. On yedi. Babasının bir ilanında.'],
      [N, 'Ama sen onu görmedin. Bugün bütün gün vapurdaydı; Umut öyle diyor. Saniye Teyze’nin defterinde on biri beş geçe bir “tık tık” var. Kaan’ın ayakkabıları tık tık etmez. Eski, beyaz, tutkallı.'],
      [N, 'Kaan sana bakıyor. Merdiven ışığı yanmıyor ama gözleri karanlıkta parlıyor. Bir şey bekliyor. Bir cümle. Babası ona hiç kurmamış bir cümle belki.']],
      ipucu: 'Birine inandığını söylemek, kanıtlardan önce gelen bir şeydir. “Bilmiyorum” dürüsttür ama soğuktur. Susmak bazen en çok şey söyler, bazen hiçbir şey.',
      choices: [
        { t: '“İnanıyorum. Senin ayakkabıların tık tık etmez.”', to: 'f9', set: 'kaan_inan', guven: { kaan: +2 } },
        { t: '“Bilmiyorum Kaan. Bilmek istiyorum.”', to: 'f9', set: 'kaan_bilmem' },
        { t: 'Bir şey söyleme. Kolunu onun omzuna koy.', to: 'f9', set: 'kaan_sus', guven: { kaan: +1 } }] },

    f9: { set: 'ev', mood: 'safak', son: true, on: ['anne', 'ece'], lines: [
      [N, 'Kaan bir an kıpırdamıyor. Sonra gülüyor; kısa, burnundan, ablasının gülüşü. “Tık tık etmez” diyor. “Gıcırdar.” Ayağını basamağa vuruyor; ayakkabısı gerçekten gıcırdıyor. İkiniz de gülüyorsunuz. Karanlıkta.', 'kaan_inan'],
      [N, 'Kaan başını sallıyor. “Dürüst” diyor. “Babam hiç bilmiyorum demezdi. Hep bilirdi.” Kalkıyor. Merdivenin ışığını yakıyor. Otuz saniye. Işık sönmeden yukarı çıkıyor.', 'kaan_bilmem'],
      [N, 'Kolunu omzuna koyuyorsun. Kaan kıpırdamıyor. Sonra başını omzuna yaslıyor; bir saniye, iki. Ablasının hastane bekleme salonunda yaptığı gibi. Sonra doğruluyor. “Tamam” diyor. Neyin tamamı, söylemiyor.', 'kaan_sus'],
      [N, 'Kaan bir süre daha oturuyor. Sonra kalkıyor. Basamağın tozunu silkeliyor. “İyi geceler” diyor. Duvar dilinde bir tık. Sonra yukarı çıkıyor, ya da yan kapıya gidiyor, ya da salona. Sen merdivende yalnız kalıyorsun.'],
      [N, 'Şafak. Salondaki koltukta uyuyakalmışsın. Annen mutfakta, çay demliyor; sesinden belli, çaydanlığı iki kez düşürüyor. Saat altı buçuk. Ece kapıdan giriyor, fırından, ekmekli.'],
      [N, 'Annen Ece’ye bir bardak çay uzatıyor. Ece’nin üstünde dünkü yeşil hırka; işe de onunla gitmiş. Hırkanın kolunda un. Annen unu görüyor ve silmiyor. “Yakışmış” diyor yalnızca.'],
      [N, 'Ece’nin elinde iki poşet ekmek. Biri Saniye Teyze için. Biri Kaan için. Kaan’ın kahvaltısını hazırlamak için yukarı çıkıyor ya da yan kapıya gidiyor ya da salona bakıyor. Bir dakika sonra geri geliyor.'],
      [N, 'Elinde bir kâğıt. Yüzü bembeyaz. Kâğıdı masaya koyuyor. Büyük, yuvarlak, eğri harfler. Kaan’ın yazısı. Annen gözlüğünü takıyor. Ece okuyamıyor; sesli okuyamıyor. Sen okuyorsun.'],
      [N, '“Abla. Ben almadım. Ama burada kalırsam herkes bana bakacak. Babam videoyu görmüş olabilir. Gidiyorum. Kendi paramı kazanacağım. Yediklerimi geri ödeyeceğim. Parayı değil. Parayı ben almadım.”'],
      [N, '“Kapüşonlu bende. Söz verdiğin için. Ona teşekkür et. Umut abiye de. Paşa’ya ekmek ver. Annemi arama. Ben ararım. Bir gün. Söz. Bu evde verilen ikinci söz bu.”'],
      [N, 'Altında bir şey daha, daha küçük harflerle: “Otuz dokuzuncu basamağa basmayın. Bozuk.”'],
      [N, 'Ece çatıya koşuyor. Sen arkasından. Şilte katlanmış, battaniyeler katlanmış, kamp lambası şiltenin üstünde. Kirişteki nota kâğıtları yok. “Yediklerim” listesi yok. Reçel etiketi yok. Yalnızca camda, buğunun içinde, silinmeye yüz tutmuş bir kelime: “Eve.”'],
      [N, 'Kirişe yeni bir kâğıt iğnelenmiş. Bir şarkının son kıtası. “Kırk iki basamak, birinde bozuk bir nota. Basmadan geçtim, kimse uyanmasın diye.” Ece kâğıdı kirişten almıyor. Orada kalsın istiyor.'],
      [N, 'Ece kâğıdı ikinci kez okuyor, bu sefer kendi kendine. Dudakları kıpırdıyor. “Söz” kelimesinde duruyor.'],
      [N, 'Ece kâğıdı alıyor, göğsüne bastırıyor. Annen Ece’nin omzuna bir el koyuyor. Ece o eli tutuyor. İki kadın, bir mutfakta, bir kâğıt.'],
      [N, 'Umut’u arıyorsun. İlk çalışta açıyor. Uyumamış. “Gitti mi?” diyor. Nereden biliyor? “Gece üçte çatı kapısı açıldı, kapandı. Sonra merdiven. Otuz dokuzuncu basamak gıcırdamadı. Basmadan geçti. Ben de o yüzden anladım. Biri bizim gibi biliyordu.”'],
      [N, 'Annen telefonunu çıkarıyor. Bir numara arıyor. “Kimi arıyorsun anne?” Cevap vermiyor. Biri açıyor. Annen “Saniye Hanım” diyor. “Kaan gitmiş. Siz merdiveni dinliyordunuz, değil mi?” Bir sessizlik. Annen başını sallıyor. Not alıyor. Annen not almaz.'],
      [N, 'Saniye Teyze’nin defterinde: “03.12: hafif adım. Aşağı. Kapı. Sokak. Sola.” Sola. İskeleye doğru. Annen bunu bir kâğıda yazıp buzdolabının kapağına yapıştırıyor. Kaan’ın kâğıtlarının yanına.'],
      [N, 'Pencereden aşağı bakıyorsun. Sokak boş. Bakkal kepengini açıyor. Saat yedi. Ve kapının çalınmasına bir saat var. Nevzat Bey. Kirayı almaya geliyor. Elden.']],
      gelecek: 'Nevzat Bey sekizde kapıda, simitle. Kirayı uzatırken telefonuna Ege’den bir mesaj düşüyor: “Bunu gördün mü?” Bir günlük kiralık ev ilanı. Fotoğraflar senin evinin. Ve dördüncü fotoğrafın bir köşesinde, beyaz bir zarf.' }
  }
};
