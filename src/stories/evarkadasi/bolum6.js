import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 6: "Otogardan Gelen"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev e6_zarf.
//   f4'ün kararlarından sonra g6umut (sohbet: Umut vapurdan Kaan’ın martı sayımını yolluyor) -> f5. g6_umut_sicak / g6_umut_soguk (f6b'de Umut kapıda)
//   f6 bölündü: kapı açılınca g6ara (ara: evdeki izler; eskiden anlatıcının saydığı saksı ve sakız kâğıdı) -> f6b.
//     g6_iz_sen (sakız kâğıdını sen buldun) / g6_iz_anne (annen buldu); f9'da anılır. f8 süreli karar (varsayılan kaan_sus).
//   f5'te Saniye Teyze 5. bölümdeki ayakkabıyı (g5_saniye_ayakkabi) anar.
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Noterden ihtarname geldi: 31 Aralık’ta tahliye, “Madde 4’e aykırı kullanım.”'],
    ['Nevzat Bey’in anahtarlığında altı numaranın kırmızı ipi boştu.', 'delil_anahtar'],
    ['Arka Oda’da Ece şarkı söyledi. Kaan kapıda ağzıyla ritim tuttu.'],
    ['Gece karşı kaldırımdan bir flaş patladı. Tolga yazdı: “Misafiriniz çok yetenekli.”'],
    ['Annen otobüste. Salı sabahı İstanbul’da.']],
  gorevler: [
    { id: 'e6_zarf', ad: 'Zarfın peşinde', alt: 'Annen geliyor, kira zarfı masada. Akşama kadar her şey yerinde kalsın. Kalmazsa iz kalsın.',
      adimlar: [{ id: 'defter', ad: 'Saniye Teyze’nin defterini kayda geçir' }, { id: 'iz', ad: 'Evdeki izleri bul' }, { id: 'sakin', ad: 'Kimseyi suçlamadan önce dur' }, { id: 'umut', ad: 'Umut’a sıcak yaz' }], gerek: 3,
      odul: { set: 'e6_zarf', guven: { ece: +1 }, not: 'Ece buzdolabına küçük bir not yapıştırdı: “Suçlu kim değilse, o burada.”' } }],
  nodes: {
    g6soguk: { set: 'ev', mood: G, soguk: true, lines: [
      [N, 'Bir mutfak çekmecesi açılıyor. Eski bir defter, el yazısı tarifler. Yanında bir boşluk.'],
      [N, 'Boşluğun yerinde on sekiz bin lira olmalıydı. Yok.'],
      [N, 'Salonda nane sakızı kokusu. Bir annenin avucunda üçgen katlı gümüş bir kâğıt, sıkılmış.'],
      [N, 'O avuç bu sabah dört poşet taşıyacak. Salı, sabah dokuz.']],
      next: 'f0' },

    f0: { set: 'iskele', mood: G, bolum: 'Bölüm 6 · Otogardan Gelen', on: ['anne'], lines: [
      [N, 'Salı sabahı. Annen dolmuştan dört poşet ve bir börek tepsisiyle iniyor. Folyo rüzgârda bayrak gibi dalgalanıyor. Hafta sonu bitti, sefer başladı.'],
      [N, 'Kadıköy iskelesi, dokuz buçuk. Martılar, vapurlar, simitçi. Annen hiçbirine bakmıyor. Başını radar gibi çevirip seni arıyor.'],
      [N, 'Seni görünce yüzünde kızgınlık, özlem, yorgunluk, sevinç. Hepsi aynı anda, dört poşet gibi. Poşetleri bırakmadan, poşetlerle birlikte sarılıyor.'],
      ['anne', 'Zayıflamışsın. Yok, kilo almışsın. Yok, zayıflamışsın. Saçın uzamış. Kim kesiyor saçını? Kendin mi kesiyorsun? Belli. Ver şu poşeti. Yok, verme, sen tepsiyi tut. Börek.'],
      [N, 'Tepsi sıcak, gece pişirmiş. Ispanak ve peynir kokusu. Bir martı dönmeye başlıyor. Annen bir bakış atıyor, martı akıllılık edip uzaklaşıyor.'],
      ['anne', 'Otobüste hiç uyumadım. Yanımdaki kadın Manisa’dan beri konuştu. Kızı Kadıköy’de okuyormuş, ev arkadaşı gece eve adam getiriyormuş. Ben dinledim, dinledim. Sonra dedim ki benimki tek oturuyor. Değil mi?', 'anne_yalan'],
      [N, '“Benimki tek oturuyor.” Annen gözlerini kısıyor. Bir şey biliyor ya da bilmek istiyor. Annen hiçbir sesi unutmaz. Balıkçıyı da.', 'anne_yalan'],
      ['anne', 'Ev arkadaşın evde mi? Ece mi neydi adı? Gece çalışan. Onun için de börek yaptım. Gece çalışan insan börek yemez, bilirim. Ama yaptım. Yesin. Ne iş yapıyordu?', '!anne_yalan'],
      [N, 'Annen bir kâğıt uzatıyor: “İstanbul’da yapılacaklar.” Bir: evini görmek. İki: ev arkadaşını görmek. Üç: ev sahibini görmek. Dört: seni eve götürmek. Dördüncünün altı iki kez çizili. Tabii ki.'],
      [N, 'Telefon titriyor, Ece: “Kaan Umut’la çıktı. Vapurda kayıt yapacaklar, akşama kadar. Ben uyuyacağım. Annene söyle, akşam tanışırız.” Bir saniye sonra: “Kira zarfını bugün hazırlarız.”'],
      [N, 'Umut’tan sesli mesaj: “Kaan bugün asistanım. Yeni kulaklığımı verdim, gözleri büyüdü. Merak etme. Kimse ses teknisyenine bakmaz, herkes mikrofona bakar.”'],
      [N, 'Umut plan yapmış: Kaan’ı bütün gün evden ve gözden uzak tut. Kayıp ilanındaki yüz bir vapurun güvertesinde. En iyi saklanma yeri kalabalığın ortası.'],
      [N, 'Mahalle grubundan biri sana bir video atmış: “Kadıköy’de bir bodrum barında kardeşler.” Kırk bin izlenme. Kaan’ın yüzü net.', 'kaan_sahne'],
      [N, 'Poşetlerde: reçeller, salçalar, vakumlu bir yorgan, çocukluk fotoğrafların. Dördüncü poşet kapalı ve annen onu bir an bile bırakmıyor.'],
      [N, 'İskeleden çıkarken annen dönüyor. Bir şey soracak. Annenin her sorusu aslında üç sorudur.'],
      ['anne', 'Şimdi bana doğruyu söyle. O evde kim var? Ben gelmeden söyle. Geldikten sonra söylersen kızarım. Önce söylersen yalnızca üzülürüm. Hangisi?'],
      [N, 'Ne diyeceksin? Ece’yi mi anlatacaksın, Kaan’ı mı, yoksa hiçbir şey demeden yürüyecek misin?']],
      ipucu: 'Annene ne kadarını anlatırsan, kapıdan o kadarıyla girer. Hiçbir şey anlatmazsan kapıdan her şeyi kendisi bulur.',
      choices: [
        { t: '“Ece var. Gece fırında çalışıyor. Tıp okumuştu, bıraktı. İyi biri.”', to: 'f1', set: 'anne_ece', toast: 'Annen poşetlerden birini sana verdi.' },
        { t: '“Ece var. Bir de kardeşi. Evden kaçmış, on yedi yaşında. Saklıyoruz.”', to: 'f1', set: 'anne_kaan' },
        { t: '“Anne, eve gidince görürsün. Poşetleri ver.”', to: 'f1', set: 'anne_sus' }] },

    f1: { set: 'ev', mood: G, on: ['anne'], lines: [
      [N, 'Annen cevabını dinliyor. Kaşları bir milim kalkıyor. Bu, annede büyük bir tepki.'],
      ['anne', 'Fırında mı? Tıbbı bırakıp fırına mı? Bu kızın annesi biliyor mu? Bilmiyordur. Ben bilsem... Neyse. Ekmek yapmak da iş. İyi ekmek yapıyorsa iyi iş.', 'anne_ece'],
      [N, 'Annen kendi kendine başını sallıyor: “Tıp. Altı yıl. Fırın.” Sonra durup sana bakıyor: “Sen de bir gün bırakırsan bana söyler misin?” Cevap beklemeden yürüyor.', 'anne_ece'],
      [N, 'Annen kalabalığın ortasında duruyor. Bir poşet kayıp düşüyor, kavanoz yuvarlanıyor, kırılmıyor. Annen kavanozu almıyor. Sana bakıyor.', 'anne_kaan'],
      ['anne', 'On yedi mi? Annesi? Annesi ne yapıyor? Annesi deli oluyordur. Ben olurdum. Sen bir gece gelmesen ben polisi, itfaiyeyi, muhtarı ararım. O kadın şu an ne yapıyor, biliyor musun?', 'anne_kaan'],
      [N, 'Kavanozu alıp poşete koyuyor, yürüyor. Ama adımları değişmiş. Bir yere yetişmeye çalışan biri gibi.', 'anne_kaan'],
      [N, 'Annen başını sallıyor: “Görürüm. Ben her şeyi görürüm.” Poşetleri vermiyor, dördünü birden taşıyarak yürüyor. Sana yalnızca börek kalıyor, bir ceza gibi.', 'anne_sus'],
      [N, 'Annen her şeye yorum yapıyor. Duvar resimleri: “Belediye mi boyadı?” Kafeler: “Bu kadar kahve içilir mi?” Kediler: “Herkesin olan kimsenin olmaz.”'],
      [N, 'Gözleri kapalı kadının resminde duruyor: “Bu kadın yorgun. Uyumuyor, dinleniyor. Fark var.” Bir daha bakıyorsun. Haklı.'],
      [N, 'Gece Fırını’nın kepengi inik. Annen: “Gece fırını mı olur? Ekmek sabah yenir.” Ama kepengin altından gelen kokuyu alıyor ve susuyor.'],
      [N, 'Annen her köşede babana göndermek için bir fotoğraf çekiyor. Baban cevap vermiyor, annen göndermeye devam ediyor: “Görüyor” diyor, “görmeyen gibi görüyor.”'],
      [N, 'Annen mermerdeki çizilmiş laleye bakıyor: “Kim çizdi? Güzel çizmiş.” Sonra kırk iki basamağı yüksek sesle sayarak çıkıyor.'],
      [N, 'Saksıdaki iki dondurma çubuğunu okuyor. Hiçbir şey demeden çantasından bir paket fesleğen tohumu çıkarıp saksıya ekiyor. Deneye katkı.'],
      [N, 'Ayakkabılığa bakıyor: seninkiler, Ece’ninkiler, bir çift daha. Eski, beyaz, burnu tutkallı spor ayakkabılar.'],
      [N, 'Kaan Umut’un eski botlarıyla gitmiş, kendi ayakkabıları burada. Annen onlara terzinin kumaşa baktığı gibi bakıyor. Tek kelime yok.'],
      [N, 'Salonda kanepede katlı yün kazak, yastık, bir poşet ilaç. Annen kutuyu alıp okuyor, yerine koyuyor.', 'salon_kal'],
      [N, 'Koridordaki uzatma kablosunu parmağıyla merdivene kadar takip ediyor: “Bu ne? Yukarıda ne var?”', 'cati_kal'],
      [N, 'Buzdolabında ilaç saatleri ve “Reçel yok artık. Söz.” Annen gülen kavanoza bakıyor: “Bunu sen çizmedin. Sen çizemezsin.”', 'umut_sor'],
      [N, 'Annen banyodan elinde üç diş fırçasıyla çıkıyor: sarı, mavi, senin yeşilin. Mahkeme delili gibi havaya kaldırıyor.'],
      ['anne', 'Üç fırça. İki kişi. Bana bir açıklama borçlusun.'],
      [N, 'Ne yapacaksın? Saklayacak mısın, anlatacak mısın, yoksa annenin dikkatini başka yere mi çekeceksin?'],
      ['anne', 'Üç. Üç fırça. Sen bir. Ece bir. Bu kim? Bana bir şey söyleyeceksen şimdi söyle. Fırçayla değil, ağzınla.'],
      [N, 'Ece’nin kapısı kapalı, kulak tıkaçlarıyla uyuyor. Saat on. Annen elinde üç fırçayla koridorun ortasında dikiliyor, mutfakta börek soğuyor. Ne yapacaksın?']],
      ipucu: 'Bir anneden eşyaları saklamak onu yalnızca daha dikkatli yapar. Göstermek bir hikâye anlatmaktır. Konuyu değiştirmek ise bazen bir çiçekle olur.',
      choices: [
        { t: 'Mavi fırçayı al, çekmeceye koy: “Yedek fırça anne. Misafir için.”', to: 'f2', set: 'esya_sakla', guven: { kaan: -1 } },
        { t: '“Kaan’ın. Ece’nin kardeşi. Otur, anlatayım.”', to: 'f2', set: 'esya_goster', guven: { kaan: +1 } },
        { t: '“Anne, balkona gel. Sana bir şey göstereyim. Melahat Hanım’ın sardunyaları.”', to: 'f2', set: 'sardunya_oyala' }] },

    f2: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      [N, 'Annen bu cevabı da cebine koyuyor. Annenin cebi derin.'],
      ['anne', 'Misafir için mi? Sen misafir mi ağırlıyorsun? Senin evine misafir gelir mi? Peki. Peki. Ben de misafirim. Benim fırçam nerede o zaman?', 'esya_sakla'],
      [N, 'Annen çekmeceden mavi fırçayı çıkarıyor, ıslak olduğunu görüyor, yerine koyuyor. Annenin sessizliği bağırışından yüksektir.', 'esya_sakla'],
      [N, 'Annen oturuyor, sen anlatıyorsun: Kaan, çatı, ateş, hastane, ilan. Sözünü hiç kesmiyor. Bitince: “Böreği ısıt. Bu çocuk en son ne zaman yemek yedi?”', 'esya_goster'],
      [N, 'Balkonda annen bir sardunya yaprağını ovuşturup kokluyor: “Anneannen de yetiştirirdi. Sabah sulanır.”', 'sardunya_oyala'],
      [N, 'Toprak nemli, sabah suladın. Annen: “Sen mi suluyorsun?” Başını sallıyorsun. Annen elini sırtına koyuyor.', 'sardunya'],
      [N, 'Ece’nin kapısı açılıyor. Uyumamış, her şeyi duymuş, gözleri şiş. Annen ve Ece, koridorun iki ucunda. Western sahnesi gibi.'],
      ['ece', 'Merhaba teyze. Ben Ece. Hoş geldiniz. Kusura bakmayın, nöbetten... yani işten geldim. Uyuyordum.'],
      [N, 'Annen Ece’ye yürüyor. Ece geri çekiliyor ama annen durmuyor. Ece’nin ellerini alıp avuçlarını çeviriyor. Yanıkları görüyor.'],
      ['anne', 'Fırın yanığı bu. Benim annem de fırıncıydı, biliyor musun? Köyde. Kolları böyleydi. Gel, otur. Börek yaptım. Fırıncıya börek götürülmez derler, ama ben götürdüm.'],
      [N, 'Ece’nin yüzünde bir şey kırılıyor. Annen onu oturtup önüne börek koyuyor. Ece hızlı, çok hızlı yiyor. Sonra yavaşlıyor.'],
      [N, 'Annen Ece’nin bardağına çay koyuyor. Anneler her mutfağı kendi mutfağı sayar. Ece ona yabancıya değil, tanıdığa bakar gibi bakıyor.'],
      ['anne', 'Annen nerede kızım? Bursa’da mı? Ne iş yapar? Ev hanımı mı? Ben de ev hanımıyım. Ev hanımı dediklerine bakma. Biz evin hem hanımıyız hem uşağı hem bekçisi.'],
      [N, 'Ece: “Ev hanımı. Bir de eczacının karısı.” Annen: “O da bir meslek.” Ece ilk kez gülüyor. Annen ikinci dilimi koyuyor. Zafer.'],
      [N, 'Ece’nin annesi ona “Sen benim doktorumsun” demişti. Senin annen Ece’ye “fırıncı” diyor. Ece ikinci dilimi alırken eli hiç titremiyor.'],
      [N, 'Annen fırını soruyor. Bir yerde: “Mayayı akşamdan mı koyarsınız?” Ece: “Akşamdan.” Annen: “Doğru.” Sınav geçildi.'],
      [N, 'Ece çekmeceden beyaz bir zarf çıkarıp cüzdanından dokuz bin koyuyor. Bir buçuk aylık gece vardiyası, düzgün sayılmış. Senin dokuz bin de elinde.'],
      ['ece', 'Nevzat Bey yarın sabah gelecek, kirayı almaya. Elden. Bankaya inanmıyor. Bu zarfı bir yere koyalım. Ben uyuyacağım, sen annenle çıkacaksın. Güvenli bir yer.'],
      [N, 'On sekiz bin, tek zarfta. Annen: “Bu kadar mı? İzmir’de bununla üç ev tutarsın.” Ece zarfı sana uzatıyor.'],
      ['ece', 'Nereye koyalım? Sen seç. Ben uykusuzum, ben seçersem yanlış seçerim.']],
      ipucu: 'Bir zarfı nereye koyduğun önemli değil gibi görünür. Ama bir evin her köşesi başka birinin gözüne de görünür.',
      choices: [
        { t: 'Mutfak çekmecesine, Ev Defteri’nin yanına koy.', to: 'f3', set: 'zarf_cekmece' },
        { t: 'Buzdolabının üstüne, Kuşadası mıknatısının altına.', to: 'f3', set: 'zarf_dolap' },
        { t: 'Kendi odana, kitaplığın arkasına.', to: 'f3', set: 'zarf_oda' }] },

    f3: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Ece zarfı uzatıyor. Annen de sana bakıyor. Nereye koyacaksın?'],
      [N, 'Zarfı Ev Defteri’nin yanına koyup çekmeceyi kapatıyorsun. Ece: “İyi yer. Kimse bakmaz oraya.”', 'zarf_cekmece'],
      [N, 'Zarfı buzdolabının üstüne, Kuşadası 1998 mıknatısının altına koyuyorsun. Zarf mıknatısın altından bir parmak taşıyor. Ece “Yüksek” diyor, “kimse yukarı bakmaz.”', 'zarf_dolap'],
      [N, 'Zarfı kitaplığın arkasına koyuyorsun. Ece: “Senin odana kimse girmez.” Sonra ikiniz de susuyorsunuz. Kapüşonlu. Girmişti.', 'zarf_oda'],
      [N, 'Çıkarken annen kapıyı iki kez kilitleyip bir daha deniyor: “Bu kilit eski. Her anahtar açar bunu.” Gülüyor. Sen gülmüyorsun.'],
      [N, 'Öğlen çarşı. Balıkçı “Taze, canlı!” diye bağırıyor. Annen bir istavritin solungacını kaldırıyor: “Canlı değil, dünkü.” Balıkçı itiraz bile edemiyor.'],
      [N, 'Annen pazarlıkla hamsi, limon, roka alıyor. Sonra bir kuruyemişçinin önünde duruyor: leblebi. Çocukken severdin. Hâlâ seviyorsun.'],
      [N, 'Umut’tan fotoğraf: vapurda, kulaklıkla martılara mikrofon tutan, gülen bir Kaan. Kayıp ilanındaki çocuk değil bu. “Asistanım. Simitle çalışıyor.”'],
      [N, 'Arkada sarı, kocaman Haydarpaşa. Bir karede iki kişi. Biri kayıp, biri saklıyor. İkisi de gülüyor.'],
      [N, 'Annen omzunun üstünden görüyor, bir şey anlamış gibi başını sallıyor. Sonra çantasından bir zarf çıkarıyor. Kira zarfı değil. Otobüs bileti.'],
      ['anne', 'Cuma. İzmir. Sabah dokuzda. Burak’ın bankasında mülakat, saat ikide. Burak ayarladı. Kadrolu. Sigortalı. Yemek kartı. Ben de geliyorum dönüşte, seninle.'],
      [N, 'Hamsi poşetinden ayakkabına iki damla tuzlu su düşüyor. Tıpkı ilk günkü gibi. Kadıköy her şeyi tekrar ediyor.'],
      ['anne', 'Bak, kızmadan dinle. Bu ev, bu kira, bu ihtarname... Teyzen söyledi, emlakçı oğlu söylemiş, Kadıköy’de herkes evden çıkarılıyormuş. Sen de çıkarılacaksın. Ondan önce gel. Odan hazır. Mavi.'],
      [N, 'Annen ihtarnameyi nereden biliyor? Teyzenin emlakçı oğlundan. Bilette tarih, saat, koltuk on yedi, pencere kenarı. Annen hep pencere kenarı alır.'],
      [N, 'Sesini alçaltıyor: “Baban da istiyor. Dün gece senin odanın kapısını açtı, baktı, kapattı. Bir şey demedi. Ben biliyorum ne demek o.”'],
      [N, 'Annen bileti sana uzatıyor. Elleri sabit, ama gözleri bir korkuyu saklıyor. Seni İstanbul’a kaptırmaktan değil, senin İstanbul’da bir şeyi kaptırmandan korkuyor.'],
      [N, 'Ege Eskişehir’e dönmeme kararını bir bodrum katında verdi. Seninki bir balıkçının önünde, leblebi paketinin yanında mı verilecek?'],
      ['anne', 'Ee? Bileti alıyor musun? Cuma sabahı dokuzda. Burak’ın bankasında öğleden sonra mülakat ayarladım bile.'],
      [N, 'Annen her şeyi ayarlamış. Senden sadece bir “evet” bekliyor.'],
      [N, 'Bilet havada, annen bekliyor. Balıkçı yine “Taze, taze!” diye bağırıyor ve kimse dönüp bakmıyor.']],
      ipucu: 'Bir bileti almak bir kapıyı açık tutar; reddetmek bir kapıyı kapatır. Düşünmek ise annene bir hafta daha bekleme demek.',
      choices: [
        { t: 'Bileti al: “Tamam anne. Gideceğim. Mülakata.”', to: 'f4', set: 'izmir_evet', toast: 'Annen bileti eline bıraktı. Hiç bırakmayacakmış gibi.' },
        { t: '“Gitmeyeceğim anne. Burada bir hayatım var.”', to: 'f4', set: 'izmir_hayir' },
        { t: '“Bileti sakla. Perşembe akşamı cevap vereceğim.”', to: 'f4', set: 'izmir_belki' }] },

    f4: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Annen cevabını duyuyor. Bir an hiçbir şey demiyor. Sonra derin bir nefes alıyor.'],
      [N, 'Bileti alıyorsun ama annen bir an bırakmıyor. Sonra hemen konu değiştiriyor: “Leblebi aldık mı? Aldık. Peynir alalım.”', 'izmir_evet'],
      [N, 'Annen bileti çantasına koyuyor: “Burada bir hayatın var. Hayat. Peki. Görelim o zaman o hayatı. Bu akşam.”', 'izmir_hayir'],
      [N, 'Annen bileti çantanın ön cebine koyuyor: “Kararını verince ara. Telefonum her zaman yanımda.”', 'izmir_belki'],
      [N, 'Annen iki mısır alıp birini sana veriyor. Çocukken her pazar Kordon’da yapardı. Bakmıyor ama gülümsüyor.'],
      [N, 'Peynircide birini beğenmiyor, ötekini beğeniyor, bedava bir dilim de koparıyor. Annen her yerde bedava bir şey alır. Yetenek.'],
      [N, 'Annenin koluna giriyorsun. Şaşırıyor ama kolunu çekmiyor. Çarşıda bir anne ve çocuğu, ellerinde hamsi ve leblebi.'],
      [N, 'Fincan’ın camından Ege görünüyor. Seni görünce sürahiyi bırakıp el sallıyor, annene de.'],
      [N, 'Ege önlük ters, dışarı fırlıyor: “Merhaba teyze! Ben Ege. Ortağım bu. Proje ortağı. Akademik.” Annen “akademik”i meyve tartar gibi tartıyor.'],
      [N, 'Fincandaki patatesi görüp “Bu ne?” diyor. Ege: “Kalp.” Annen: “Değil.” Ege: “Değil.” Annen gülüyor. Annen gülmez.'],
      [N, 'Sen hayır demiştin ama Ege annene yine “ortağım” diyor ve sana göz kırpıyor.', 'ege_ret'],
      [N, 'Ege dede adlı kahve makinesini anlatıyor. Annen: “Makineye isim mi verdiniz?” Sonra: “Biz de buzdolabına Ahmet derdik.” Bunu hiç bilmiyordun.'],
      [N, 'Kafeden çıkınca annen birkaç adım susuyor. Sonra çarşının ortasında, herkesin duyacağı sesle soruyor.'],
      ['anne', 'Sevdiğin biri var mı? Söyle. Kızmam. Burak’ın nişanlısını gördüm, bankacı. Teyzen her gün gösteriyor fotoğrafını. Ben de bir gün göstermek isterim. Var mı?'],
      [N, 'Annenin sorusu vapur düdüğü gibi. Herkes susuyor sanki. Duvarın öbür tarafındaki biri, kafe tezgâhındaki biri, ya da hiç kimse.'],
      [N, 'Kafanda iki yüz beliriyor. Belki üç. Belki hiçbiri. Annen cevap bekliyor ve annenin beklemesi uzun sürmez.']],
      ipucu: 'Annene bir isim vermek o ismi aileye sokmaktır. “Yok” demek ise bir kapıyı kapatmaz; yalnızca annenin gözünü daha çok açar.',
      choices: [
        { t: '“Belki. Yan komşum. Umut. Ses işi yapıyor.”', to: 'g6umut', set: 'anne_umut', guven: { umut: +1 } },
        { t: '“Belki. Ege. Az önce gördün.”', to: 'g6umut', set: 'anne_ege', guven: { ege: +1 } },
        { t: '“Yok anne. Şimdilik yok.”', to: 'g6umut', set: 'anne_yok' }] },

    // Mini oyun (sohbet): anneye "biri var mı" cevabını verdiğin anda Umut vapurdan yazıyor.
    g6umut: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Tam o anda telefonun titriyor. Ekranda “Umut.” Annen ekrana bakıyor. Sonra sana. Kaşı bir milim daha kalkıyor.']],
      ipucu: 'Umut bütün gün Kaan’ı vapurda gezdiriyor. Ona ne yazarsan, akşam kapıda o yüzle duracak.',
      oyun: { tur: 'sohbet', kim: 'umut', soru: 'Umut vapurdan yazıyor. Annen yanında.', akis: [
        ['umut', 'yirmi bir martı. kaan sayıyor. her birine nota veriyor'],
        ['umut', 'biri fa diyesi. biri mi bemol. biri simitimi aldı, ona not vermedi'],
        { secenek: [
          { t: 'Haha. Kaan’a söyle, simit hırsızına sıfır.', y: 1, cevap: [['umut', 'söyledim. kaan dedi ki sıfır da bir nota. sessizlik']] },
          { t: 'Güzel. Annem geldi bu arada.', y: 0, cevap: [['umut', 'annen mi? hoş geldi. börek var mı. şaka. var mı']] },
          { t: 'Şu an meşgulüm.', y: -1, cevap: [['umut', 'tamam']] }] },
        ['umut', 'akşam beşte getiririm onu. bir de bişey soracağım ama yüz yüze'],
        { secenek: [
          { t: 'Beşte kapıdayım.', y: 1, cevap: [['umut', 'iyi. ben de kapıdayım. hep yan kapıdayım zaten']] },
          { t: 'Ne soracaksın?', y: 0, cevap: [['umut', 'yüz yüze dedim. duvardan sorulmaz bazı şeyler']] }] }],
        sonucMetni: { iyi: 'Umut bir martı fotoğrafı atıyor. Martının ağzında bir simit. Annen fotoğrafa bakıp gülümsüyor.', orta: 'Umut bir başparmak atıyor. Annen hiçbir şey sormuyor. Sormaması bir soru.', kotu: 'Umut görüldü bırakıyor. Annen “kim o” diyor. Sen “komşu” diyorsun.' } },
      choices: [
        { t: 'Umut’a sıcak yazdın.', to: 'f5', sonuc: 'iyi', set: 'g6_umut_sicak', guven: { umut: +1 }, adim: 'e6_zarf.umut' },
        { t: 'Umut’a kısa kestin.', to: 'f5', sonuc: 'kotu', set: 'g6_umut_soguk' },
        { t: 'Umut’a sonra yazarım dedin.', to: 'f5' }] },

    f5: { set: 'apartman', mood: G, on: ['anne', 'saniye'], delil: 'defter', lines: [
      [N, 'Annen sorusunun cevabını aldı. Ya da almadı. Ama bir şey öğrendi, yüzünden belli.'],
      ['anne', 'Ses işi mi? Ne demek ses işi? Şarkıcı mı? Değil mi? Montaj mı? Ne montajı? Neyse. Komşu iyi. Yakın. Duvar ortak. Kavga edince kaçacak yer yok. İyi.', 'anne_umut'],
      ['anne', 'O patates çizen çocuk mu? Hıh. Gözleri iyi. Kahvesi kötü. Ama gözleri iyi. Önlüğünü ters bağlamış, gördün mü? Biri ona önlük bağlamayı öğretmeli.', 'anne_ege'],
      ['anne', 'Şimdilik. Peki. Şimdilik iyi bir kelime. İçinde bir kapı var. Ben de babana şimdilik demiştim. Otuz yıl oldu.', 'anne_yok'],
      [N, 'Öğleden sonra bir. Apartman kapısı aralık. Kâğıt yok, terlik yok, sadece açık. Annen: “Bu kapı hep açık mı?” Hayır. Biri açık bırakmış.'],
      [N, 'İkinci katta Saniye Teyze eşikte, defterini göğsüne bastırmış. Seni görünce yüzü değişiyor. Sonra annenle göz göze geliyor.'],
      [N, 'Saniye Teyze’nin yüzü bembeyaz, öfkeden titriyor. “Kapıyı açık bıraktı” diyor, “benim apartmanımın kapısını. Kırk yıldır kimse açık bırakmaz, bir o.”'],
      [N, 'Annen: “Siz terzisiniz.” Teyze: “Siz annesiniz.” Anlaşıyorlar. Kırk yıllık bir dil bu.'],
      ['saniye', 'Gel buraya, {kh}. Bir şey göstereceğim. Annen de gelsin, anneler bilir. Bugün sabah. Salı. Tolga geldi. Yine. Saat on biri beş geçe.'],
      ['saniye', 'Geçen gün bana bir ayakkabı fotoğrafı göstermiştin. Sivri burun. Bak bakalım defterde ne yazıyor.', 'g5_saniye_ayakkabi'],
      [N, 'Defterde bugünün sayfası: “Salı. 11.05: T. Tık tık. Sakız. Yukarı.” Bir satır boşluk. “11.38: T. aşağı. Hızlı. Çok hızlı. Kapıyı açık bıraktı.”'],
      [N, 'Altında kurşun kalemle: “Ece kız evde ama uyuyor, ses yok. Altı numaranın ötekisi annesiyle çarşıda. Çocuk yan dairenin adamıyla vapurda. Ev boş sayılır.”'],
      [N, 'Salı, on biri beş. Duvar_1’deki cümle: “Salı ve perşembe ev boş.” Biri bunu ders programı gibi uyguluyor.'],
      [N, 'Duvar_1’in yanına şimdi bir defter sayfası eklendi: tarih ve saat. Leyla’nın istediği üç şeyden ikisi elinde.', 'kayit_iste'],
      [N, 'Telefonunda topuğunda çentik olan ıslak bir ayakkabı izinin fotoğrafı, Saniye Teyze’nin defterinde “Tık tık.” Bir iz ve bir ses. Aynı ayakkabı.', 'iz_foto'],
      [N, 'Dün gece karşı kaldırımdaki arabanın fotoğrafını çekmiştin, plakası ve yüzüğüyle. Plaka Saniye Teyze’ninkiyle aynı. Üç gece, bir araba, bir adam.', 'tolga_foto'],
      [N, 'Saniye Teyze Kaan’ı defterine yazmamıştı. Bugün yazıyor ama sırrı değil, yerini: “Çocuk vapurda.” Yani Kaan burada değildi.', 'saniye_sir'],
      [N, 'Önceki sayfalar: geçen salı, ondan önceki perşembe, hep aynı: “11.05: T.” Bazen 11.10. Bir adamın haftalık mesaisi.'],
      [N, 'Paşa defteri kokluyor. Teyze çekiyor: “Bu senin mama defterin değil.” Annen burnundan gülüyor. En samimi gülüşü.'],
      [N, 'Annen gözlüğünü takıp sayfayı okuyor, sonra sana bakıyor: “Bu Tolga kim?” Sesi sakin. Ama annenin sakin sesi bir fırtınanın ilk rüzgârıdır.'],
      [N, 'Defteri sana uzatıyor: “Bu sayfa senin. İstersen fotoğrafını çek. İstersen bir gün gelirim, kime söylemem lazımsa söylerim. Hâkime bile.”'],
      ['anne', 'Bu kadın altın, {kh}. Her apartmana bir tane lazım.'],
      [N, 'Annen ve Saniye Teyze aynı anda başını sallıyor. Sana bakıyorlar. Karar senin.']],
      ipucu: 'Bir sayfa bir delildir; bir tanık ise bir ses. Hepsini şimdi istemek, yaşlı birine ağır gelebilir.',
      choices: [
        { t: '“Saniye Teyze, bir gün gelir misiniz? Bir masaya. Söylemeniz gerekebilir.”', to: 'f6', set: 'saniye_tanik', adim: 'e6_zarf.defter', toast: 'Saniye Teyze topuzundaki kalemi düzeltti. “Gelirim.”' },
        { t: 'Sayfanın fotoğrafını çek. Defter onda kalsın.', to: 'f6', set: 'defter_foto', adim: 'e6_zarf.defter' },
        { t: '“Şimdi değil teyze. Önce eve bakayım.”', to: 'f6', set: 'defter_sonra' }] },

    f6: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      ['saniye', 'Gelirim. Kırk yıldır bu merdivende bir şey görüyorum, kimse sormadı. Sen sordun. Gelirim. Bir hâkimin karşısında da yazdığımı okurum. Gözlüğümü de takarım.', 'saniye_tanik'],
      [N, 'Fotoğrafı çekiyorsun. Teyze defteri göğsüne bastırıyor: “Kimse almaz benden. Paşa korur.” Paşa esniyor. Görev kabul.', 'defter_foto'],
      [N, '“Bak, bak. Bir adam hızlı inerse bir şey olmuştur.” Kapısını açık bırakıp merdiveni gözlüyor.', 'defter_sonra'],
      [N, 'Merdivende annen Saniye Teyze’ye bir şey soruyor, cevap alıyor, ezberliyor. İki kadın bir anda ittifak kurmuş.'],
      [N, 'Üçüncü kat. Saksıda annenin fesleğen tohumları toprağın altında. Dışarıdan bakınca her şey normal. Dışarıdan.'],
      [N, 'Kapını açıyorsun, kilit iki kez dönüyor. Ece kilitlemiş. İçerisi sessiz, Ece hâlâ kulak tıkaçlarıyla uyuyor. Annen arkandan girip poşetleri mutfağa bırakıyor.']],
      next: 'g6ara' },

    // Mini oyun (ara): kapı açıldı; ev sessiz ama bir şey değişmiş.
    g6ara: { set: 'ev', mood: G, on: ['anne'], lines: [
      [N, 'Ev sessiz. Ama ev sana bakıyor. Altı ayda her köşesini ezberledin. Bir şey yerinde değil.'],
      ['anne', 'Ne oldu? Neye bakıyorsun öyle? Ben de bakayım.']],
      ipucu: 'Fotoğraf çeken biri eşyayı ışığa çeker. Aceleyle çıkan biri yere bir şey düşürür.',
      oyun: { tur: 'ara', soru: 'Evde ne değişmiş? Bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Kırmızı saksı', t: 'Saksı yine bir karış sola çekilmiş. Toprağın dairesi açıkta. Biri yine ışığa çekip fotoğraf çekmiş. Sardunya da bıktı artık.' },
          { yer: 'hali', ad: 'Halı', t: 'Halının kenarında üçgen katlı gümüş bir kâğıt. Nane sakızı. Bu evde kimse nane sakızı çiğnemez.' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', bos: true, t: 'Balkon kapısı içeriden kilitli. Kimse balkondan girmemiş. Giren kapıdan girmiş. Anahtarla.' },
          { yer: 'perde', ad: 'Tül perde', bos: true, t: 'Tül perde kımıldıyor. Pencere kapalı. Kalorifer. Bazen bir perde yalnızca bir perdedir.' },
          { yer: 'gunes', ad: 'Güneşli parke', bos: true, t: 'Parkede bir terlik izi. Senin. Bir tane daha. O da senin. Sabah iki kere mutfağa gitmişsin.' }],
        sonucMetni: { tamam: 'Gümüş kâğıdı avucuna alıyorsun. Annen arkandan bakıyor, bir şey demiyor. Annen bir şey demeyince çok şey der.', eksik: 'Annen eğiliyor, halının kenarından bir şey alıyor. Senden önce.' } },
      choices: [
        { t: 'Evdeki izleri buldun.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_iz_sen', adim: 'e6_zarf.iz' },
        { t: 'Annen izi senden önce buldu.', to: 'g6ara_kotu', set: 'g6_iz_anne' }] },

    g6ara_iyi: { set: 'ev', mood: G, on: ['anne'], lines: [
      ['anne', 'O kâğıdı atma. Hastanede öğrendim, yerde ne bulursan sakla. Bazen hikâyeyi o anlatır.'],
      [N, 'Kâğıdı cüzdanının fotoğraf gözüne koyuyorsun. Ece’nin kapısı hâlâ kapalı.']],
      next: 'f6b' },

    g6ara_kotu: { set: 'ev', mood: G, on: ['anne'], lines: [
      [N, 'Annen yerden üçgen katlı gümüş bir kâğıt alıyor. Nane sakızı. Avucunda sıkıyor, sana göstermiyor.'],
      ['anne', 'Bir şey yok. Çöp. Sen bak, ben bakmadım.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Anne, göster.', y: 1, cevap: 'Sonra. Şimdi önce senin yüzüne bakayım.' }, { t: '(bekle)', y: 0 }, { t: 'Peki.', y: -1, cevap: 'Peki deme. Peki diyen çocuk bir şey saklar.' }] }],
      next: 'f6b' },

    f6b: { set: 'ev', mood: G, on: ['anne', 'ece'], lines: [
      [N, 'Hiçbir şey kırık değil. Ama salonda nane sakızı ve biber kokusu. Annen burnunu kırıştırıyor: “Bu ne koku? Sen bu parfümü sürmezsin.”'],
      [N, 'Mutfak çekmecesini açıyorsun. Melahat Hanım’ın yazısıyla Ev Defteri orada, ama yanı boş, zarf yok. Defterin altına, çekmecenin arkasına bakıyorsun. Yok.', 'zarf_cekmece'],
      [N, 'Buzdolabının üstüne uzanıyorsun. Mıknatıs yerinde, altında hiçbir şey yok. Arkaya bakıyorsun: toz, eski fatura. Zarf yok.', 'zarf_dolap'],
      [N, 'Kitaplığın arkası: eski telefon, toz, kalem. Zarf yok. Kitapların sırası da değişmiş. Biri hepsini çıkarıp ters dizmiş.', 'zarf_oda'],
      [N, 'Ev Defteri çekmecede ama sayfalar karışmış. Biri bir şey aramış, aceleyle kapatmış. Melahat Hanım’ın tarifleri buruşmuş.'],
      [N, 'On sekiz bin: Ece’nin bir buçuk aylık gece vardiyası, senin bankadan çektiğin dokuz bin, tek bir zarf. Yok.'],
      [N, 'Ece’nin kapısını çalıyorsun. Kural 2 artık yok. Ece kulak tıkacını çıkarıyor, yüzüne bakar bakmaz anlıyor: “Zarf mı?”'],
      [N, 'Annen Ece’nin kapı kolundaki yağlı parmak izine bakıyor. Bir şey demiyor ama kendi parmağını oraya değdirmemeye özen gösteriyor.'],
      [N, 'Ece mutfakta senin baktığın her yere bir daha bakıyor. Sonra elleri masanın kenarında kalıyor: “Dokuz bin. Bir buçuk ay. Her gece. Dokuz bin.”'],
      [N, 'Öğleden sonra bekliyorsunuz. Kimse konuşmuyor. Dörtte Ece çekmeceyi bir daha açıyor. Mucize yok.'],
      [N, 'Annen bir ara kalkıp sardunya saksısını, sana bakmadan, toprağın dairesinin içine geri itiyor. Bilmeden Melahat Hanım’ın saksısını yerine koyuyor.'],
      [N, 'Akşam beş. Kapı açılıyor: Umut ve rüzgârdan kızarmış Kaan. “Abla! Yirmi üç martı kaydettim!” Kimse gülmüyor. Kaan’ın gülüşü yavaşça iniyor.'],
      [N, 'Umut göz ucuyla sana bakıyor. Öğlen yazdığın cevabı hâlâ cebinde taşıyor gibi.', 'g6_umut_sicak'],
      [N, 'Umut kapıda duruyor, içeri adım atmadan. Öğlen yazdıklarına iki kelimeyle cevap vermiştin.', 'g6_umut_soguk'],
      [N, 'Kaan Ece’nin yüzüne, sana, tanımadığı bir kadına, sonra boş çekmeceye bakıyor. Gözleri hızlı. Ne olacağını anlıyor.'],
      [N, 'Ece Kaan’a bakıyor. Kirişteki liste aklına geliyor: “Yediklerim, geri ödenecek.” Kaan bu evden şeyler aldı. Herkes biliyor. Artık annen de.'],
      [N, 'Umut’un bütün gün vapurda gülmüş yüzü bir saniyede bir montaj masasının yüzüne dönüyor: dikkatli, kesin, bir şeyi kesmeye hazır. Ama neyi?'],
      [N, 'Annen Kaan’ı ilk kez görüyor: on yedi, zayıf, kapüşonlu, kayıp ilanındaki çocuk. Önlüğü yok ama ellerini önlüğüne siliyor. Herkes sana bakıyor.'],
      ['kaan', 'Ben... merhaba teyze. Ben Kaan.'],
      ['anne', 'Bu çocuk kim? Kim bu çocuk, {kh}?'],
      [N, 'Annenin sesi yüksek değil. Ama mutfaktaki herkes susuyor. Kaan mikrofonu sıkıyor.']],
      ipucu: 'Kime şüpheyle baktığın o odada bir bıçak gibi kalır. Kanıtın gösterdiği yere bakmak zor ama doğru olabilir. Sakin olmak herkese bir nefes verir.',
      choices: [
        { t: '“Kaan... zarfı gördün mü? Sabah evde miydin?”', to: 'f7', set: 'kaan_suphe', guven: { kaan: -2, ece: -1 } },
        { t: '“Saniye Teyze’nin defterine göre Tolga on biri beş geçe buradaydı.”', to: 'f7', set: 'tolga_suphe', guven: { kaan: +1 } },
        { t: '“Herkes otursun. Kimse kimseyi suçlamıyor. Önce çay.”', to: 'f7', set: 'sakin', adim: 'e6_zarf.sakin', guven: { ece: +1 } }] },

    f7: { set: 'ev', mood: 'gece', on: ['anne', 'ece', 'kaan', 'umut'], lines: [
      [N, 'Ne dedin, ne demedin, artık önemli değil. Mutfakta beş kişi var ve bir zarf eksik.'],
      [N, 'Kaan’ın yüzü boşalıyor, mikrofon elinden kayıyor, Umut havada yakalıyor. “Ben vapurdaydım. Bütün gün. Umut abiyle. Yirmi üç martı.” Sesi çok küçük.', 'kaan_suphe'],
      [N, 'Umut öne çıkıyor: “Sabah dokuzdan beri benimleydi. Bir saniye ayrılmadı.” Kesin konuşuyor. Ama sorulmuş bir soru geri alınmaz.', 'kaan_suphe'],
      [N, 'Defterin fotoğrafını gösteriyorsun: on biri beş, tık tık, sakız, on biri otuz sekizde hızlı iniş. Ece’nin yüzü sertleşiyor. Annen “Tolga kim?” diyor. Umut cevap veriyor.', 'tolga_suphe'],
      [N, 'Kaan bir an sana bakıp başını eğiyor. Teşekkür etmiyor, teşekkür edilecek bir şey değil bu. Ama omuzları bir parmak iniyor.', 'tolga_suphe'],
      [N, 'Çay demliyorsun. Beş kişi, dört sandalye, Umut yine taburesini getiriyor. Annen konuşmaya başlıyor. Biri başlamalı.', 'sakin'],
      [N, 'Annen Kaan’a en büyük dilim böreği koyuyor. Kaan dokunmuyor. Annen tabağı bir parmak itiyor. Yine. Bu savaşı annen kazanacak.'],
      [N, 'Umut vapuru kısa anlatıyor: yirmi üç martı, bir simitçi, Kaan bir kadına yol tarif etmiş. Kimse ona bakmamış.'],
      [N, 'Umut cebinden bir bellek çıkarıp Kaan’ın önüne koyuyor: “Bugünün kayıtları. Sen kaydettin, sen sakla.” Kaan elini uzatmıyor.'],
      [N, 'Nevzat Bey yarın kirayı almaya gelecek. Elden, on sekiz bin. İhtarname, otuz sekiz bin, Madde 4. Ve şimdi de bir zarf.'],
      ['ece', 'Ben Nevzat Bey’e söylerim. Yarın. Zarf kayboldu derim. Bana inanmaz. Kiracı kirayı kaybettim derse kim inanır? Ben inanmazdım.'],
      [N, 'Kaan bir şey diyecek, annen önüne çay koyunca susuyor. Gözleri bardağın yaldızlı kenarında.'],
      [N, 'Annen cüzdanından lastikle tutturulmuş bir tomar yüzlük çıkarıyor. Yıllardır biriktirdiği “ne olur ne olmaz” parası.'],
      [N, 'Annen Ece’ye, bir annenin başkasının çocuğuna baktığı gibi bakıyor. Kendi annesi köyde fırıncıydı. Gece vardiyası ne demek, biliyor.'],
      ['anne', 'Bu on bin. Bende bu kadar var. Gerisini teyzenden alırım, sabaha kadar havale eder. Yarın o adam gelince verirsiniz. Kimse kimseye bir şey söylemez. Zarf kaybolmadı. Zarf burada.'],
      [N, 'Parayı masaya koyuyor. Lastik ortasını kemer gibi sıkıyor. Yılların tasarrufu, bir mutfak masasında.'],
      [N, 'Ece’nin gözleri doluyor: “Teyze, ben sizin paranızı...” Annen elini kaldırıyor: “Sus. Sen daha benim böreğime dokunmadın. Önce börek.”'],
      [N, 'Umut kulaklığını boynundan çıkarıp masaya koyuyor. Bir ses teknisyeni kulaklığını bırakıyorsa her şeyi çıplak kulakla duymak istiyordur.'],
      [N, 'Kaan masanın ucunda, parayı görüyor ve bir şey hesaplıyor. Bir yetişkinin parası onun yüzünden bu masada. Öyle düşünüyor olmalı.'],
      [N, 'Para ve Ev Defteri yan yana. Hiç tanışmamış iki ev hanımı aynı şeyi yapıyor: bir evi ayakta tutmaya çalışıyor.'],
      [N, 'Annen sana bakıyor. Bu bir teklif değil, karar. Ama sen artık annenin evinde değilsin. Bu masa senin masan.'],
      ['ece', 'Teyze, gerçekten... bu çok fazla.'],
      ['anne', 'Fazlası yok. Az var, çok var. Bu az.']],
      ipucu: 'Bir annenin parasını almak bir yükü kaldırır, bir başkasını koyar. Reddetmek gururdur. Borç demek ise ikisinin ortası; ama annenle borç hesabı tutulur mu?',
      choices: [
        { t: 'Parayı al. “Sağ ol anne.”', to: 'f8', set: 'anne_para_al' },
        { t: 'Parayı annenin çantasına geri koy. “Bunu biz çözeceğiz.”', to: 'f8', set: 'anne_para_ret', guven: { ece: +1 } },
        { t: '“Alırım. Ama borç. Her ay ödeyeceğim. Yazalım.”', to: 'f8', set: 'anne_borc' }] },

    f8: { set: 'apartman', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Annen bekliyor. Ece bekliyor. Para masada, lastikle sıkılmış.'],
      [N, 'Parayı alıyorsun. Annen iş halloldu der gibi başını sallıyor. Ece’nin gözünden bir damla düşüyor. Kaan parayı izliyor.', 'anne_para_al'],
      [N, 'Parayı annenin çantasına geri koyuyorsun. Annen kızgın değil, şaşkın, sonra belki gururlu: “Peki. Siz çözün. Ben izlerim.”', 'anne_para_ret'],
      [N, 'Ece annene sarılıyor. Annen hazırlıksız yakalanıyor, kolları havada kalıyor. Sonra sırtına iki kez vuruyor. Annenin sarılma dili budur.', 'anne_para_al'],
      [N, 'Annen çantasının fermuarını çekerken içerideki bileti görüyor: cuma, sabah dokuz, koltuk on yedi. Sana bakıyor ve fermuarı kapatıyor.', 'anne_para_ret'],
      [N, 'Bir kâğıda yazıyorsun: on bin, her ay bin. Annen imzalayıp köşeye küçük bir kalp çiziyor: “Faiz.”', 'anne_borc'],
      [N, 'Yatmadan önce annen Ece’ye o dördüncü poşeti veriyor: koyu yeşil, el örgüsü bir hırka. “Otobüste ördüm. Ölçün yoktu, tahmin ettim.” Ece giyiyor. Tam oluyor.'],
      [N, 'Ece’nin yüzü hırkanın yakasında kayboluyor. Kimse bir şey demiyor. Annen ışığı söndürüyor. Ece hırkasıyla uzun süre salonda oturuyor.'],
      [N, 'Gece annen senin şiltende, sen koltuktasın. Ece işe gitti, Cemal Abi’nin izni bitti. Kaan uyumuyor, biliyorsun. Merdivenden bir ses.'],
      [N, 'Işığa basmadan merdivene çıkıyorsun. En üstte, çatı arasının dar merdiveninin başında, kapüşonlu ve yün kazakla Kaan oturuyor. Dizleri çenesinde.'],
      [N, 'Yanına oturuyorsun. Aşağıdan Paşa’nın gece miyavı ve Saniye Teyze’nin makinesi geliyor.'],
      [N, 'Kaan’ın nefesi buğu yapıyor. Elini kaldırıyor, havaya bir şey yazacak gibi. Yazmıyor.'],
      [N, 'Kaan telefonunda Arka Oda videosunu açıyor. Altında bir yorum: “Bu Bursa’daki kayıp çocuk değil mi?” Bir başkası: “Babasına haber verdim.”', 'kaan_sahne'],
      [N, 'Annesinden okunmamış bir mesaj: “Kaan, oğlum, neredesin, baban...” Kaan açmadan kapatıyor.', '!kaan_sahne'],
      [N, 'Kaan’ın yanında dolu, kapalı küçük bir sırt çantası. Sen bakmıyorsun, o da bakmıyor. Ama ikiniz de orada olduğunu biliyorsunuz.'],
      ['kaan', 'Ben almadım. Zarfı. Bilmem gerek. Sen bana inanıyor musun? Ablam inanmıyor. Ablam bakmadı bana. Annen bakmadı. Umut abi inanıyor. Ama o beni bütün gün gördü, o yüzden. Sen? Sen beni görmedin.'],
      [N, 'Merdivende rüzgâr dolaşıyor. Kaan kapüşon ipini parmağına dolayıp bırakıyor.'],
      [N, '“Yediklerim, geri ödenecek.” Reçel, yoğurt, peynir iki dilim. Her şeyi yazdı. On sekiz bini yazar mıydı?'],
      [N, 'Kolunda hastanedeki bandın pembe izi. On yedi yaşında bir çocuğun kolu, babasının bir ilanında.'],
      [N, 'Umut’a göre bütün gün vapurdaydı. Defterde on biri beş geçe bir “tık tık” var. Kaan’ın tutkallı spor ayakkabıları tık tık etmez.'],
      [N, 'Kaan sana bakıyor. Karanlıkta gözleri parlıyor. Bir cümle bekliyor. Belki babasının ona hiç kurmadığı bir cümle.'],
      [N, 'Ne diyeceksin? İnanıyorum mu? Bilmiyorum mu? Yoksa hiçbir şey demeyip yanında mı oturacaksın?']],
      sure: 10,
      ipucu: 'Birine inandığını söylemek, kanıtlardan önce gelen bir şeydir. “Bilmiyorum” dürüsttür ama soğuktur. Susmak bazen en çok şey söyler, bazen hiçbir şey.',
      choices: [
        { t: '“İnanıyorum. Senin ayakkabıların tık tık etmez.”', to: 'f9', set: 'kaan_inan', guven: { kaan: +2 } },
        { t: '“Bilmiyorum Kaan. Bilmek istiyorum.”', to: 'f9', set: 'kaan_bilmem' },
        { t: 'Bir şey söyleme. Kolunu onun omzuna koy.', to: 'f9', set: 'kaan_sus', guven: { kaan: +1 }, varsayilan: true }] },

    f9: { set: 'ev', mood: 'safak', son: true, on: ['anne', 'ece'], lines: [
      [N, 'Merdiven boşluğu sessiz. Kaan cevabını bekliyor, nefesini tutmuş.'],
      [N, 'Cebinde o gümüş kâğıdın hışırtısı. Sen buldun. Nane sakızı Kaan’ın değil, Kaan sakız çiğnemez. Kaan ritim tutar.', 'g6_iz_sen'],
      [N, 'Annenin çantasında o gümüş kâğıt. Senden önce buldu, senden çok sustu. Kaan sakız çiğnemez. Annen bunu bilmiyor. Sen biliyorsun.', 'g6_iz_anne'],
      [N, 'Ne dediysen dedin. Kaan sana bakıyor. Sonra merdiven boşluğuna bakıyor.'],
      [N, 'Kaan ablasının gülüşüyle, burnundan gülüyor: “Tık tık etmez. Gıcırdar.” Ayağını basamağa vuruyor, ayakkabı gerçekten gıcırdıyor. Karanlıkta ikiniz birden gülüyorsunuz.', 'kaan_inan'],
      [N, 'Kaan başını sallıyor: “Dürüst. Babam hiç bilmiyorum demezdi, hep bilirdi.” Kalkıp merdiven ışığını yakıyor ve otuz saniyelik ışık sönmeden yukarı çıkıyor.', 'kaan_bilmem'],
      [N, 'Kolunu omzuna koyuyorsun. Kaan bir iki saniye başını omzuna yaslıyor. Sonra doğruluyor: “Tamam.” Neyin tamamı, söylemiyor.', 'kaan_sus'],
      [N, 'Kaan kalkıp tozunu silkeliyor: “İyi geceler.” Yatağına dönüyor. Sen merdivende yalnız kalıyorsun.'],
      [N, 'Şafakta salondaki koltukta uyuyakalmışsın. Annen mutfakta çay demliyor, çaydanlığı iki kez düşürmesinden belli. Saat altı buçukta Ece elinde ekmeklerle fırından giriyor.'],
      [N, 'Sabah. Annen Ece’ye çay uzatıyor. Ece işe yeşil hırkayla gitmiş, kolunda un var. Annen silmiyor: “Yakışmış.”'],
      [N, 'Ece’nin elinde iki poşet ekmek: biri Saniye Teyze’ye, biri Kaan’a. Kahvaltısını götürmeye gidiyor. Bir dakika sonra geri dönüyor.'],
      [N, 'Yüzü bembeyaz, elinde bir kâğıt. Yuvarlak, eğri harfler. Ece okuyamıyor. Sen okuyorsun.'],
      [N, '“Abla. Ben almadım. Ama burada kalırsam herkes bana bakacak. Babam videoyu görmüş olabilir. Gidiyorum. Kendi paramı kazanacağım. Yediklerimi geri ödeyeceğim. Parayı değil. Parayı ben almadım.”'],
      [N, '“Kapüşonlu bende. Söz verdiğin için. Ona teşekkür et. Umut abiye de. Paşa’ya ekmek ver. Annemi arama. Ben ararım. Bir gün. Söz. Bu evde verilen ikinci söz bu.”'],
      [N, 'Altında daha küçük harflerle bir satır daha var: “Otuz dokuzuncu basamağa basmayın. Bozuk.”'],
      [N, 'Ece çatıya koşuyor, sen arkasından. Battaniyeler katlı, kamp lambası şiltede. Nota kâğıtları, “Yediklerim” listesi, reçel etiketi gitmiş. Camda tek kelime kalmış: “Eve.”'],
      [N, 'Kirişe yeni bir kâğıt iğnelenmiş: “Kırk iki basamak, birinde bozuk bir nota. Basmadan geçtim, kimse uyanmasın diye.” Ece kâğıdı almıyor. Orada kalsın istiyor.'],
      [N, 'Ece kâğıdı ikinci kez, bu sefer kendi kendine okuyor. Dudakları kıpırdıyor ve “Söz” kelimesinde duruyor.'],
      [N, 'Ece kâğıdı alıp göğsüne bastırıyor. Annen elini Ece’nin omzuna koyuyor, Ece o eli tutuyor. Bir mutfakta iki kadın ve bir kâğıt.'],
      [N, 'Umut ilk çalışta açıyor: “Gitti mi? Gece üçte çatı kapısı açıldı, kapandı. Otuz dokuzuncu basamak gıcırdamadı. Basmadan geçti. Biri bizim gibi biliyordu.”'],
      [N, 'Annen bir numara arıyor: “Saniye Hanım, Kaan gitmiş. Siz merdiveni dinliyordunuz, değil mi?” Sessizlik. Annen not alıyor. Annen not almaz.'],
      [N, 'Saniye Teyze’nin defterinde: “03.12: hafif adım. Aşağı. Kapı. Sokak. Sola.” Sola, iskeleye doğru. Annen bunu buzdolabına, Kaan’ın kâğıtlarının yanına yapıştırıyor.'],
      ['ece', 'Gitti. Benim yüzümden. Ona bakmadım. Bir saniye baktım ama yanlış baktım.'],
      [N, 'Kaan gitti. Zarf gitti. Ama Saniye Teyze’nin defteri burada. Duvar_1 burada. Ve bir adam her salı on biri beş geçe bu merdivenden çıkıyor.'],
      [N, 'Bu iş Kaan’la bitmedi abi. Bu iş daha yeni başlıyor.'],
      ['anne', 'Kimsenin yüzünden değil, kızım. Çocuklar gider. Sonra dönerler. Biz de kapıyı açık tutarız.'],
      [N, 'Annen bunu söylerken sana bakıyor. Neden sana baktığını ikiniz de biliyorsunuz.'],
      [N, 'Pencereden aşağı bakıyorsun. Sokak boş, bakkal kepengini açıyor, saat yedi. Kapının çalınmasına bir saat var: Nevzat Bey, kirayı almaya, elden.']],
      gelecek: 'Nevzat Bey sekizde kapıda, simitle. Kirayı uzatırken telefonuna Ege’den bir mesaj düşüyor: “Bunu gördün mü?” Bir günlük kiralık ev ilanı. Fotoğraflar senin evinin. Ve dördüncü fotoğrafın bir köşesinde, beyaz bir zarf.' }
  }
};
