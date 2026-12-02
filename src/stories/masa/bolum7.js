import { N } from '../_ortak.js';

// Oturma Planı · Sezon uzatması · Bölüm 7: "Kırmızı Işık"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Çatı gecesinden bir hafta sonra; törene on üç gün. Deniz Madde 4'ü hatırlamıyor, kırk taslak yazmış. Nermin Teyze
// bahaneyle evlendirme dairesine gider; oyuncu bu sefer teyzesinin çöpçatanı olur. Kuzguncuk'ta Toprak'ın ahşap evdeki
// stüdyosu ve karanlık odası: gizli fotoğraftaki yansıma (delil gozluk), otoportre denemesi, babasının şapkadaki öğüdü.
// Deniz Kemeraltı'nın haritasını getirir; iki rakip bir masada. Şükran Hanım gizli fotoğrafçıyı bildiğini söyler.
// Bölüm, Martı Hesabı'nın Nermin Teyze ile Hilmi Bey'in fotoğrafını aile grubuna atması ve teyzenin defterini
// kapatmasıyla biter.
//
// Mekânlar: apartman (oyuncunun apartmanı sabah; Nermin Teyze'nin dairesi gece), resmi_daire (evlendirme dairesi),
//   kuzguncuk (Toprak'ın sokağı), kuzguncuk_oda (Toprak'ın stüdyosu ve karanlık odası).
// Karakterler: hilmi (sahnede), sukran (sahnede).
// Önceki bölümlerden okunan bayraklar: hilmi_adres, hilmi_kese, hilmi_davet, kahve_gercek, kahve_arkadas, kahve_ceren,
//   sergi_evet, sergi_kendin, sergi_sus, yuzuk_sen, yuzuk_deniz, yuzuk_cebe, cati_deniz, cati_toprak, cati_yalniz, oyun_teyze,
//   oyun_toprak, ezgi_affet, bahis_kabul, bahis_karsi, sukran_dinle, sukran_hikaye, gemi_git, gemi_kal.
// Bu bölümün bayrakları:
//   taslak_birlikte / taslak_bekle / taslak_sen  Deniz'in Madde 4 taslakları (10. bölüm okur)
//   daire_bahane / daire_dogru / daire_sen       teyzeyi evlendirme dairesine nasıl götürdün
//   sandalye_cek / sira_numara / kalem_ver       dairede teyzeyle Hilmi Bey'in masası (9. bölüm okur)
//   sahit_teyze / sahit_ikimiz / sahit_hilmi     dairede yabancı bir çiftin şahitleri
//   yansima_bak / yansima_toprak / yansima_sakla gizli karedeki yansıma (yansima_bak, yansima_toprak: delil gozluk)
//   deklansor_sen / kadraja_gir / karanlikta_kal karanlık odada otoportre (8. bölüm okur)
//   ogut_oku / ogut_sor / ogut_birak             şapkadaki öğüt
//   harita_masa / harita_kapi / harita_sen       Deniz Kemeraltı haritasıyla gelir
//   sukran_sor / sukran_bahis / sukran_git       Şükran Hanım bildiğini söyler
//   defter_al / defter_geri / defter_ac2         teyzenin kapattığı defter (9. bölüm okur)

export const cast = {};

export const bolum7 = {
  start: 'r0',
  nodes: {
    r0: { set: 'apartman', bolum: 'Bölüm 7 · Kırmızı Işık', on: ['deniz'], lines: [
      [N, 'Kırk peçete. Bir pazar sabahı kapının önünde, bir alışveriş poşetinin içinde kırk peçete duruyor; her birinin üstünde aynı iki kelime ve sonra bir çizgi.'],
      [N, '“Madde 4.” Çizgi. “Madde 4: Eğer.” Çizgi. “Madde 4: Eğer biri bu.” Çizgi. Kırk kez; bazılarında mürekkep kâğıdı delmiş, bazılarında bir kayık çizilip sonra o da karalanmış.'],
      [N, 'Poşetin sahibi merdivenin basamağında oturuyor ve kapıyı açtığında ayağa kalkarken basamağa takılıyor. Bu sefer lacivert değil, gri bir kazak giymiş; gözlerinin altı Toprak’ınkiler kadar mor.'],
      ['deniz', 'Hatırlamıyorum. Bir ay cebimde taşıdım ve hatırlamıyorum. İlk yarısını biliyorum. Eğer biri bu sözleşmeyi bozarsa. Gerisi gitti. Martıyla.'],
      [N, 'Poşetin dibinde haritacıların kullandığı türden spiralli, kareli bir defter var; sayfaları kurşun kalemle tarihler, saatler ve rüzgârın yönüyle dolu. Deniz bir hafta boyunca martının yuvaya dönüş saatlerini not etmiş; bir kuş için tutulmuş ilk vardiya çizelgesi.'],
      ['deniz', 'Her gece çatıya baktım. Dürbünle. Karşıdaki apartmanın çatısından. Kapıcı beni hırsız sandı, polisi aradı. Polise haritacı olduğumu söyledim. Polis bir kahve ısmarladı. Martı gelmedi.'],
      [N, 'Çatıdan beri bir hafta oldu ve bir hafta boyunca Deniz her akşam saat dokuzda bir fotoğraf yolladı. Kayık değil, kuğu değil, hep aynı şey: peçeteden katlanmış, kanatları açık, gagası boş bir martı.'],
      [N, 'Kutuyu çatıda sen almıştın; yüzükler bir haftadır komodininin çekmecesinde, bir çorabın içinde. Deniz bunu biliyor; gözleri bir an çekmeceye kayıyor, sonra peçetelere dönüyor.', 'yuzuk_sen'],
      [N, 'Kutuyu çatıda ona vermiştin ve Deniz göğüs cebine dokunuyor; kutu orada. Bir haftadır her ceketten her cebe taşınıyor; peçetenin bıraktığı boşlukta şimdi bir kutu var.', 'yuzuk_deniz'],
      [N, 'Yüzükleri iki ayrı cebe koymuştun; biri hâlâ sende, biri Deniz’de, boş kutu ise yem olarak Toprak’ta. Bir haftadır üç kişi birer parça taşıyorsunuz; bir yap boz gibi.', 'yuzuk_cebe'],
      ['deniz', 'Ezberimden yazmaya çalıştım. Her seferinde başka çıkıyor. Bir keresinde “ilk bozan sen ol” yazdım. Bir keresinde “ilk bozan martı olsun.” Bir keresinde sadece senin adını yazdım ve kalemi bıraktım.'],
      [N, 'Poşetten diğerlerinden temiz bir peçete çıkarıyor; üstünde yalnızca “Madde 4:” yazıyor ve bir boşluk var. Bir haritanın beyaz bıraktığı bir bölge gibi.'],
      ['deniz', 'Eski haritacılar bilmedikleri yerleri boş bırakmazdı. Oraya bir canavar çizerlerdi. Bir deniz yılanı, bir dev. Ben buraya bir şey çizmeye korkuyorum. Ya canavar çıkarsa?'],
      ['deniz', 'Bir de şu var. Pusula. Gemi. Kaptan bir hafta süre verdi. Sözleşme masamda. İmzalamadım. Önce bunu bitirmem lazım. Bir haritacı yarım haritayla denize açılmaz.'],
      [N, 'Adada ona git demiştin ve kaptanın sözleşmesi şimdi o sözle birlikte masasında duruyor. İmza yerinde Deniz’in kalemi bir hafta boyunca bekledi.', 'gemi_git'],
      [N, 'Adada ona gitme demiştin; tek bir kelime. Deniz sözleşmeyi bir çekmeceye koymuş, kilitlememiş ama anahtarını da aramamış.', 'gemi_kal'],
      [N, 'Kapının eşiğinde ikiniz duruyorsunuz; merdivenden komşunun radyosundan pazar sabahı şarkıları geliyor. Deniz boş peçeteyi ve kalemi sana uzatıyor; ne yapacaksın?']],
      ipucu: 'Deniz’in sözü bir martıda. Onu yeniden yazmak, beklemek ya da kendi sözünü yazmak; her biri bu yazın sonunu başka yere çizecek.',
      choices: [
        { t: 'İçeri al, mutfak masasına otur: “Birlikte hatırlayalım.”', to: 'r0b', set: 'taslak_birlikte', guven: { deniz: +1 } },
        { t: 'Peçeteyi katla, cebine koy: “Martı getirene kadar boş kalsın.”', to: 'r0b', set: 'taslak_bekle', guven: { nermin: +1 } },
        { t: 'Kalemi al, boşluğa kendi cümleni yaz ve göstermeden katla', to: 'r0b', set: 'taslak_sen', guven: { deniz: +2 }, toast: 'Deniz katlanmış peçeteye baktı. Okumadı.' }] },

    r0b: { set: 'apartman', on: ['deniz', 'nermin'], lines: [
      [N, 'Mutfak masasına oturup kırk peçeteyi bir harita gibi yan yana diziyorsunuz; her taslağın bir kelimesi doğru, bir kelimesi yanlış. Bir saat sonra Deniz bir cümle kuruyor, “İlk bozan ben olayım”, duruyor ve “Galiba buydu” diyor; emin değil.', 'taslak_birlikte'],
      [N, 'Peçeteyi katlayıp cebine koyuyorsun. Deniz cebine, boş bir peçetenin taşınabileceğini ilk kez görüyormuş gibi bakıyor: “Beklemek. Benim en kötü yaptığım şey. Bunu da senden öğrenirim.”', 'taslak_bekle'],
      [N, 'Boşluğa kısa bir şey yazıyorsun; Deniz bakmamak için gözlerini tavana dikiyor. Peçeteyi katlayıp ona veriyorsun, o da bir ay önceki peçetenin yerine, göğüs cebine koyup elini üstüne bastırıyor.', 'taslak_sen'],
      [N, 'Kapı üç kez, kısa kısa, mors alfabesiyle çalınıyor. Deniz’in yüzünden bir kaçış planı geçiyor ve mutfağın penceresine bakıyor; üçüncü kat, plan iptal.'],
      [N, 'Kırk peçeteyi aceleyle poşete dolduruyor ve birkaçı yere düşüyor. Birini sen yakalıyorsun; üstünde yalnızca bir kelime var, üstü çizilmemiş: “Pazartesi.” Deniz onu senin elinden almıyor.'],
      [N, 'Gelen Nermin Teyze, ama bu teyzen değil gibi: topuzu yerinde ama bir milim yana kaymış, ruj yok, rugan çanta yerine bez bir alışveriş çantası. Gözleri her zamankinden hızlı kırpışıyor.'],
      ['nermin', 'Yavrum, bir iş var. Evlendirme dairesine gitmem lazım. Bir belge. Yüzük töreni için. Onaylı bir suret. Evlilik cüzdanının. Gerekiyor. Herhalde.'],
      [N, 'Yüzük töreni için bir belge gerekmiyor ve bunu teyzen de biliyor; kırk yılda kırk yüzük töreni düzenlemiş bir kadın bunu bilir. Bahaneler de bazen yorgun düşer.'],
      [N, 'Hilmi Bey’e adresini vermiştin. Bir hafta önce, bir pazar akşamı teyzenin kapısı çalmış, teyzen açmış ve kapıda kimse yokmuş; paspasın üstünde içinde bir toka ve bir kâğıt olan kırmızı kadife bir kese duruyormuş.', 'hilmi_adres'],
      [N, 'Keseyi teyzene sen vermiştin. Teyzen keseyi açıp tokayı görünce hiçbir şey dememiş, kâğıdı okumuş, sonra onu defterinin arasına koyup defteri kapatmıştı; bir hafta önce.', 'hilmi_kese'],
      [N, 'Hilmi Bey’i Masa 7 Kulübü’ne davet etmiştin ve gelmemişti. Ama ertesi sabah teyzenin kapısının önünde, içinde bir toka ve bir kâğıt olan bir kese bulunmuş; teyzen tabaklardan birinin neden fazla kaldığını o zaman anlamış.', 'hilmi_davet'],
      ['nermin', 'Bir de şu nikâh memuru var, hani. Hilmi Bey. Tokamı bulmuş. Teşekkür etmem lazım. Görgü. Bir de belge. İkisi aynı yerde. Tesadüf.'],
      [N, 'Deniz arkandan bir öksürük bastırıyor ve teyzen ona, burada olduğunu yeni fark ederek bakıyor. Normalde bunu ilk saniyede fark eder, ilk saniyede deftere yazardı.'],
      [N, 'Teyzen Deniz’e, masadaki kırk peçeteye ve sana bakıyor ama bir şey söylemiyor. Nermin Teyze ilk kez bir şeyi görüp deftere yazmıyor; yalnızca çantasının sapını iki eliyle tutuyor.'],
      [N, 'Teyzen sana bakıyor ve ağzıyla değil, çantasının sapını büküşüyle bir şey istiyor. Ona nasıl eşlik edeceksin?']],
      ipucu: 'Teyzen ilk kez bir bahaneyle geldi. Bahaneye uyarsan onu korursun; adını koyarsan onu zorlarsın.',
      choices: [
        { t: '“Tabii teyze. Onaylı suret. Çok önemli. Hemen gidelim.”', to: 'r1', set: 'daire_bahane', guven: { nermin: +1 } },
        { t: '“Teyze, belge yok. Hilmi Bey var. Gidelim.”', to: 'r1', set: 'daire_dogru', toast: 'Nermin Teyze çantasının sapını bıraktı.' },
        { t: '“Sen kal teyze. Ben giderim, belgeyi alırım. Teşekkürünü de iletirim.”', to: 'r1', set: 'daire_sen', guven: { nermin: -1 } }] },

    r1: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Teyzen başını çok hızlı sallıyor ve “Çok önemli” diye tekrarlıyor. Bir bahane bir kez daha söylenince gerçeğe dönüşmeye başlar; teyzen bunu bilir, kırk yıldır başkalarına uyguladığı yöntem.', 'daire_bahane'],
      [N, 'Teyzen sapı bırakıp bir süre sana bakıyor. Sonra çantasından ruj çıkarıp aynasız, kapı camına bakarak sürüyor: “Peki. Hilmi Bey var. Gidelim. Ama ben karışmam.”', 'daire_dogru'],
      [N, 'Teyzen sana bir an kızgın bakıyor, sonra kızgınlığı korkuya benzer bir şeye dönüşüyor. “Olmaz” diyor, “ben gelirim, sen yanımda gel. Teşekkür bizzat edilir.”', 'daire_sen'],
      [N, 'Evlendirme dairesinde mermer merdivenler, uzun bir koridor ve iki yanında ahşap sıralar var. Sıralarda bekleyen çiftler: biri gelinlikli, biri kot pantolonlu, biri birbirine hiç bakmayan.'],
      [N, 'Duvardaki panoda bugünün nikâhları yazılı: saat on, on buçuk, on bir ve her saatin yanında iki isim. Bir isim çizilmiş, yanına başka bir isim yazılmış; biri son anda gelmemiş olmalı.'],
      [N, 'Teyzen panonun önünde durup mesleki bir alışkanlıkla isimleri tarıyor ve dudakları kıpırdıyor: “Bu ikisi olmaz” diye fısıldıyor bir çift için, “bu ikisi yıllarca sürer.” Sonra kendini toparlayıp yürüyor.'],
      [N, 'Bekleme salonunun sonundaki masanın arkasında Hilmi Bey oturuyor; gözlüğü burnunun ucunda, bıyığı taranmış, önünde siyah kapaklı kalın bir defter. Bu düğünde herkesin bir defteri vardı; bu dairede de.'],
      [N, 'Hilmi Bey başını kaldırıp teyzeni görüyor ve kalem elinden kayıp defterin üstüne düşüyor; sayfada küçük, mavi bir leke kalıyor.'],
      [N, 'Teyzen yerinde duruyor. Kırk yıldır her salona ilk giren, her masaya ilk oturan, her mikrofonu ilk alan kadın, bir koridorun ortasında, iki sıranın arasında kıpırdamadan duruyor.'],
      [N, 'Elindeki bez çanta yere değiyor ve içinden bir şey, bir kuğu, kayıp düşecek gibi oluyor. Teyzen onu son anda yakalayıp çantanın dibine itiyor; kimin kuğusu olduğunu sormuyorsun.'],
      ['hilmi', 'Nermin Hanım. Hoş geldiniz. Bir nikâh mı? Kimin? Yani... buyurun.'],
      ['nermin', 'Bir belge, Hilmi Bey. Onaylı suret. Yüzük töreni için.'],
      [N, 'Hilmi Bey bir an duruyor ve otuz dokuz yıllık memurluğunun bütün bilgisi yüzünden geçiyor; yüzük töreni için onaylı suret gerekmez, biliyor. Sonra kalemini alıyor.'],
      ['hilmi', 'Tabii. Onaylı suret. Çok önemli. Oturun lütfen. Biraz sürer. Formu doldurmak lazım. Uzun bir form.'],
      [N, 'Masanın üstünde, kalemliğin yanında arkası dönük küçük bir çerçeve var. Hilmi Bey teyzenin baktığını görünce çerçeveyi çevirmiyor, ama elini de üstünden çekiyor; bir kapıyı aralık bırakır gibi.'],
      [N, 'Masanın önünde ahşap, sırtı yüksek tek bir sandalye var. Teyzen ona, Hilmi Bey de ona bakıyor; sandalyeyi çekmesi gereken kişinin kim olduğunu ikisi de bilmiyor.'],
      [N, 'Teyzen sana dönüyor. Kırk yıldır sandalye çeken kadın, ilk kez birinin onun için sandalye çekmesini bekliyor; ya da kaçmak için bir kapı arıyor. Ne yapacaksın?']],
      ipucu: 'Teyzen ömrü boyunca başkalarının sandalyesini çekti. Onun sandalyesini kim çekerse, bu masanın sahibi o olacak.',
      choices: [
        { t: 'Sandalyeyi teyzene çek: “Otur teyze. Form uzunmuş.”', to: 'r1b', set: 'sandalye_cek', guven: { nermin: +1 } },
        { t: 'Bekleme salonundan bir sıra numarası al, teyzenin eline tutuştur', to: 'r1b', set: 'sira_numara', toast: 'Numara: 12.' },
        { t: 'Hilmi Bey’in kalemini al, teyzene ver: “Formu sen doldur teyze. El yazın güzel.”', to: 'r1b', set: 'kalem_ver', guven: { nermin: +1, deniz: +1 } }] },

    r1b: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Sandalyeyi çekiyorsun ve teyzen sırtı dik, çantası dizinde oturuyor. Hilmi Bey bir an sana bir nikâh memurunun bir şahide baktığı gibi, minnettar ve resmi bakıyor.', 'sandalye_cek'],
      [N, 'Sıra makinesinden üstünde kocaman bir sayı yazan bir kâğıt çıkıyor: 12. Teyzen kâğıda bakıp bir şey diyecek gibi oluyor, Masa 12, ama hiçbir şey demiyor; kâğıdı avucunda sıkıp oturuyor.', 'sira_numara'],
      [N, 'Kalemi teyzene uzatıyorsun; Hilmi Bey’in kalemi, ucu hâlâ ıslak. Teyzen alıp formun ilk satırına adını süslü, yuvarlak harflerle yazıyor ve Hilmi Bey harflere bir yazıya hayran kalmış gibi bakıyor.', 'kalem_ver'],
      [N, 'Form gerçekten uzun: ad, soyad, doğum yeri, anne adı, baba adı. Sonra Hilmi Bey’in kendi uydurduğu, işe yaramayan sorular geliyor: en sevdiğiniz mevsim, bir masada sağda mı oturursunuz, solda mı.'],
      [N, 'Teyzen soruları okuyup Hilmi Bey’e bakıyor; Hilmi Bey gözlüğünü düzeltip bıyığının altına bir gülümseme saklıyor. Teyzen “Sonbahar” yazıyor, “Solda” yazıyor, sonra kalemi bir an bekletiyor.'],
      ['nermin', 'Sağ tarafı hep boş bırakırım. Biri gelir diye. Kırk yıldır öyle. Kimse gelmedi. Peçeteler gelir, bardaklar gelir, insan gelmez.'],
      [N, 'Hilmi Bey defterini kapatıp bir sonraki nikâhın dosyasını kenara itiyor. Kapının önünde bekleyen bir çifte “Beş dakika” diye işaret ediyor; otuz dokuz yılda ilk kez.'],
      [N, 'Masadan bir adım, sonra bir adım daha geri çekiliyorsun ve bekleme sıralarından birine oturup telefonuna bakıyormuş gibi yapıyorsun. Teyzenin kırk yıldır yaptığı şeyi ilk kez sen yapıyorsun: bir masayı kurup uzaklaşmak.'],
      ['hilmi', 'Ben de rahmetliyi on iki yıl önce kaybettim. Sağımda oturdu kırk yıl. Bir masada ben solda otururum, o sağda otururdu. Şimdi sağ tarafta bir dosya oturuyor.'],
      [N, 'Teyzen başını kaldırıp Hilmi Bey’e ilk kez dikkatle bakıyor; bir aday gibi, bir defterin sayfası gibi değil, bir insan gibi. Elindeki kalem durmuş.'],
      [N, 'Hilmi Bey cebinden bir peçete çıkarıp teyzenin önüne, formun yanına koyuyor. Peçete katlanmış ama kötü katlanmış, köşeleri uymuyor; bir kuğu olmaya çalışmış ama bir ördeğe benziyor.'],
      ['hilmi', 'Düğünde bir hanımefendi bütün masalara kuğu koymuştu. Ben de denedim. Kırk denemeden sonra bu oldu. Size. Tokanız için bir teşekkür. Ya da bir özür. Tokanızı bir hafta tuttuğum için.'],
      [N, 'Teyzen kuğuya uzun uzun bakıyor. Sonra çok yavaş, bir zarfın mührünü açar gibi, tek bir parmak hareketiyle kuğunun yamuk boynunu düzeltiyor ve kuğu artık kuğuya benziyor.'],
      [N, 'Koridordaki çift kapıyı çalıyor; Hilmi Bey de teyzen de kalkıyor. İkisi aynı anda “Peki” diyor, ikisi aynı anda susuyor; teyzen kuğuyu çantasına koyuyor, atmak için değil.'],
      [N, 'Daireden çıkarken teyzen merdivenin başında duruyor. “Onaylı sureti almadık” diyor, “bir daha gelmem gerekecek.” Yüzünde bir gülümseme var mı? Belki de sadece ışık.']],
      next: 'r1c' },

    r1c: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Merdivenin başında kot pantolonlu çift duruyor; kızın elinde bir buket papatya, oğlanın elinde bir dosya var. İkisi de telefonlarına bakıyor ve ikisi de aynı anda başını kaldırıyor.'],
      [N, 'Kız teyzene yaklaşıyor: “Affedersiniz. Şahitlerimiz gelmedi; biri Kadıköy’de, biri vapurda trafikte kalmış. Nikâhımız on dakika sonra. Siz şahit olur musunuz?”'],
      [N, 'Teyzen önce kıza, sonra papatyalara, sonra oğlanın dosyasına bakıyor. Oğlanın gömleğinin bir düğmesi yanlış iliklenmiş; teyzenin eli onu düzeltmek için bir an kalkıyor, sonra iniyor.'],
      ['nermin', 'Nasıl tanıştınız?'],
      [N, 'Kız önce şaşırıyor, sonra gülüyor. “Bir düğünde” diyor, “yanlış masaya oturmuşum. Kartımda Masa 3 yazıyordu, ben 8’i okudum; sekiz ters dönünce üç gibi.” Oğlan gülüyor: “Ben 8’deydim.” Teyzenin yüzünde evrenin bir göz kırpması beliriyor.'],
      [N, 'Teyzen önce sana, sonra kapının arkasında dosyalarını toplayan Hilmi Bey’e bakıyor. Hilmi Bey bu konuşmayı kapının aralığından duymuş olmalı; gözlüğünü çıkarıp silmeye başlıyor.'],
      ['hilmi', 'Nermin Hanım, onaylı suretinizi bekletebilirim. Bu çifti bekletemem. Şahit lazım. İki şahit. Kanunen.'],
      [N, 'Teyzen çantasını koluna takıp rujsuz dudaklarını bir kez birbirine bastırıyor. Kırk yıldır hiçbir nikâhta şahit olmamış bir kadın bu; hep ön masada, hep elinde mendil, hep sahnenin kenarında.'],
      [N, 'Nikâh salonu küçük: sekiz sandalye, bir masa, bir bayrak, bir vazo yapma çiçek. Hilmi Bey masanın arkasına geçip gözlüğünü takıyor, bıyığını düzeltiyor ve bu sefer elleri hiç titremiyor; burası onun salonu.'],
      [N, 'Kız ile oğlan masaya oturuyor; biri gelinin, biri damadın tarafında iki şahit sandalyesi boş. Teyzen ikisine birden bakıyor; sen de.'],
      [N, 'Hilmi Bey düğün gecesi okuduğu uzun, eski, güzel cümlelerin aynısını okumaya başlıyor. Bu sefer martı yok; bu sefer cam kapı kapalı, kilitli ve gözetim altında.'],
      [N, 'Kızın elindeki papatyalar titriyor. Teyzen hiç düşünmeden, kırk yıllık bir refleksle, çantasından bir mendil çıkarıp kızın avucuna sıkıştırıyor.'],
      [N, '“Şahitler” diyor Hilmi Bey, gözleri teyzende; kalem masanın üstünde. Kim oturacak?']],
      ipucu: 'Teyzen ilk kez bir nikâh masasının içinde. Kalemi kim alırsa, bu salonda kimin masasının kurulduğu belli olacak.',
      choices: [
        { t: 'Teyzeni şahit sandalyesine oturt, kendin öbürüne geç', to: 'r2', set: 'sahit_teyze', guven: { nermin: +1 } },
        { t: 'Kendin otur, teyzene işaret et: “Gelinin tarafı senin teyze.”', to: 'r2', set: 'sahit_ikimiz', guven: { nermin: +1, deniz: +1 } },
        { t: 'Bir adım geri çekil: “Benim şahitliğim yetti teyze. Bu sefer sen ve Hilmi Bey.”', to: 'r2', set: 'sahit_hilmi', toast: 'Hilmi Bey kalemi teyzene uzattı.' }] },

    r2: { set: 'kuzguncuk', on: ['toprak', 'ceren'], lines: [
      [N, 'Teyzen şahit imzasını atarken kalemi iki kez silkeliyor. Kız ağlıyor, oğlan gülüyor, Hilmi Bey “Hayırlı olsun” deyip teyzene bakıyor; teyzen imzasının altına, kimse istemeden, küçük bir kuğu çiziyor.', 'sahit_teyze'],
      [N, 'İkiniz şahit oluyorsunuz; sen damadın, teyzen gelinin tarafında. İmzalar atılıyor ve teyzen kalemi bırakırken Hilmi Bey’in eli kalemin öbür ucunda; kalem bir an ikisinin arasında asılı kalıyor.', 'sahit_ikimiz'],
      [N, 'Geri çekiliyorsun ve Hilmi Bey bir an duruyor. Sonra kanunu biraz büküyor; memur kendisi şahit olamaz ama bir mübaşiri çağırıyor ve teyzen gelinin şahidi oluyor. İmzadan sonra teyzen kalemi Hilmi Bey’e geri vermiyor; çantasına koyuyor.', 'sahit_hilmi'],
      [N, 'Kuzguncuk: iki yanında mavi, sarı, pembe ahşap evler olan dar, eğimli bir sokak; pencerelerde dantel perdeler, saksılarda sardunyalar. Bir kedi bir cumbanın altında uyuyor, bir başka kedi onu izliyor.'],
      [N, 'Evlendirme dairesinden buraya bir vapur ve bir yokuş var. Teyzeni evine bıraktın; kapıda sana sarılmadı, yalnızca yanağını uzattı, ama yanağı kırk yılın en sıcak yanağıydı.'],
      [N, 'Toprak’ın stüdyosu sokağın ortasında, yeşil boyalı, iki katlı ahşap bir evde. Kapısındaki pirinç tabelada “Toprak. Fotoğraf.” yazıyor; babasının stüdyosunun tabelasının küçük bir kopyası olmalı.'],
      [N, 'Kapı açık; içeriden bir radyo sesi ve ıslak kâğıt kokusu geliyor. Eşikte elinde bir rulo bant, kolunun altında bir sürü çerçeveyle Ceren duruyor.'],
      ['ceren', 'Hoş geldin. Sergiye on iki gün var. Her şey hazır. Bir şey hariç. Tahmin et.'],
      [N, 'Ceren’in bileği çıplak, altın bilezik yok; fark ettiğini görünce kolunu kaldırıp gösteriyor. “Çıkardım” diyor, “mimar bir gün bu bilezik kimden diye sordu. Cevap verirken sesim titremedi; o gün çıkardım.”'],
      [N, 'Masa 7 Kulübü’nde onu mimarın yanına oturtmuştun ve Ceren sana göz kırpıyor. “Statiği öğrendim” diyor, “yük dağılımı; bir yükü tek bir sütun taşımamalı. Çok romantik, değil mi?”', 'plan_ceren'],
      [N, 'Ceren başıyla içeriyi gösteriyor ve duvarların iğneyle tutturulmuş yüzlerce kareyle dolu olduğunu görüyorsun: bir gelinin annesinin gözyaşı, bir damadın çözülmüş ayakkabı bağı, masanın altında uyuyan bir çocuk.'],
      [N, 'Bir duvar ise boş; ortasında yalnızca “Otoportre” yazan bir kâğıt ve altında bir soru işareti var. Soru işaretinin altına Ceren’in el yazısıyla küçük bir not eklenmiş: “On iki gün.”'],
      [N, 'Kafede karada ilk kahveyi bir buluşma saymıştın ve Ceren bunu hatırlıyor. Seni görünce kaşını kaldırıp içeriye, Toprak’ın sırtına bakıyor: “Buluşmanın ikinci bölümü.”', 'kahve_gercek'],
      [N, 'Kafede bir arkadaş kahvesi demiştin ve Ceren bunu hatırlıyor; sana bir rulo bant uzatıyor. “Arkadaşlar asar” diyor, “fotoğrafları.”', 'kahve_arkadas'],
      [N, 'Kafede bu sergiyi üçünüz kuracaktınız. Ceren sana bir rulo bant ve bir çerçeve uzatıyor: “Üçgenin bir köşesi eksikti; geldin.”', 'kahve_ceren'],
      [N, 'Toprak odanın ortasında, büyütülmüş fotoğrafların durduğu bir masanın üstüne eğilmiş: Martı Hesabı’nın kareleri. Nikâh masası, vapur, iskele, yuva, çatı; hepsini basmış ve yan yana dizmiş.'],
      [N, 'Her karenin sol üst köşesine kırmızı kalemle bir halka çizmiş ve halkaların içinde aynı ince çizgi var. Altı kare, altı halka, altı çizgi; bir imza koleksiyonu gibi.'],
      ['toprak', 'Gel. Bir şey buldum. Ya da bir şey beni buldu. Çatı gecesinin karesi. Aşağıdan, sahil yolundan çekilmiş. Bu köşeye bak. Otobüs durağının camı.'],
      [N, 'Büyüteci sana uzatıyor. Fotoğrafın sağ alt köşesinde bir otobüs durağı var, cam panosu karanlık; camın içinde, çok soluk, çekenin yansıması.'],
      [N, 'Durağın tabelasındaki otobüs numarası okunuyor; gece yarısına doğru o duraktan geçen son otobüs. Biri fotoğrafı çekip o otobüse binmiş olabilir, ya da yürüyüp gitmiş.'],
      [N, 'Büyüteç yaklaştıkça yansıma büyüyor ama netleşmiyor: kısa boylu bir siluet, bir el, bir telefon. Ve boynun hizasında, sokak lambasını yakalayan ince, parlak bir çizgi; bir zincir.'],
      [N, 'Boyundan sarkan, ucunda bir şey olan bir zincir; bir gözlük zinciri. Saadet Hanım’ın gözlüğü boynunda zincirde; Şükran Hanım’ınki de.'],
      [N, 'Ceren arkandan bakıyor. “Bu şehirde zincirli gözlük takan kaç kadın var?” diye soruyor, “yüz bin? İki yüz bin?” Ama sesi alay etmiyor; bir şey düşünüyor.'],
      [N, 'Toprak büyüteci bırakıp bir parmağıyla yansımaya, çekenin yerine dokunuyor. “Ben buldum” diyor, “ama ne yapacağını sen söyle. Sen dedektifsin; teyzen öyle demiş.” Ne yapacaksın?']],
      ipucu: 'Bir yansıma bir yüz değildir. Ama iki yüzden birine işaret edebilir. Onu nasıl tuttuğun, gizemin ucunu kimin tutacağını belirleyecek.',
      choices: [
        { t: 'Büyüteci al, yansımaya bir daha, uzun uzun bak', to: 'r3', set: 'yansima_bak', delil: 'gozluk' },
        { t: '“Bunu bir daha bas Toprak. Daha büyük. Daha karanlık. Ben de geleyim.”', to: 'r3', set: 'yansima_toprak', delil: 'gozluk', guven: { toprak: +1 } },
        { t: 'Fotoğrafı ters çevir: “Bunu kimse görmesin. Henüz.”', to: 'r3', set: 'yansima_sakla', guven: { deniz: +1 } }] },

    r3: { set: 'kuzguncuk_oda', on: ['toprak'], lines: [
      [N, 'Büyüteci alıp yansımaya bakıyorsun: kısa boylu, dar omuzlu; bir eli telefonda, öbürü göğsünde katlanmış bir şeyi tutuyor. Ama netlik o kadar değil; zincir parlıyor, o kadar.', 'yansima_bak'],
      [N, 'Toprak başını sallayıp bir tarif gibi “Daha büyük, daha karanlık” diye tekrarlıyor. Fotoğrafı alıp merdivenin altındaki, üstünde kırmızı bir ampul olan küçük kapıya yürüyor: “Gel.”', 'yansima_toprak'],
      [N, 'Fotoğrafı ters çeviriyorsun ve Toprak bir an itiraz edecek gibi olup vazgeçiyor. “Henüz” diye tekrarlıyor, “fotoğrafçılar bu kelimeyi sever. Her şey henüz çekilmemiştir.”', 'yansima_sakla'],
      [N, 'Karanlık oda merdivenin altında, bir dolap kadar küçük. Kırmızı ampul yanıyor ve her şey kırmızı: Toprak’ın elleri, senin ellerin, havada asılı ıslak kâğıtlar ve Toprak’ın yüzü.'],
      [N, 'Kapı kapanınca dünya kayboluyor; ne sokağın, ne radyonun, ne Ceren’in bandının sesi kalıyor. Yalnızca bir musluğun damlaması ve Toprak’ın nefesi; bir fotoğrafçı bu odada kaç yıl geçirmiş olabilir?'],
      [N, 'Havada kimyasalların keskin kokusu var ve leğenlerde sıvı duruyor. Toprak bir kâğıdı sıvıya bırakıyor ve kâğıt yavaşça önce griye, sonra gölgelere, sonra bir yüze dönüşüyor.'],
      ['toprak', 'Babam derdi ki fotoğraf iki kere çekilir. Bir kere makinede, bir kere burada. Makinede ne gördüğünü çekersin. Burada ne hissettiğini.'],
      [N, 'Bir yüz değil, bir duvar: Toprak’ın stüdyosunun “Otoportre” yazan boş duvarı. Toprak onu çekmiş; kendini değil, kendi yokluğunu.'],
      ['toprak', 'Dün gece denedim. Makineyi zamanlayıcıya kurdum. On saniye. Duvarın önüne geçtim. Dokuzuncu saniyede kadrajdan çıktım. Çıktığımı fark etmedim bile. Bacaklarım kendi kendine.'],
      [N, 'Kâğıdı leğenden alıp bir mandalla ipe asıyor ve boş duvar damlıyor; kırmızı ışıkta damlalar simsiyah. Odada ikinizden başka bir de bu boş duvar var.'],
      [N, 'Oda dar ve Toprak dönünce omzun omzuna değiyor. Çekilmiyor, sen de çekilmiyorsun; kırmızı ışıkta yüzü banyo edilmeyi bekleyen bir fotoğraf gibi.'],
      [N, 'Limon kolonyasının kokusu kimyasalların arasından sızıyor. Toprak’ın nefesi bir pozlamanın süresi kadar duruyor, sonra devam ediyor; ikiniz de musluğun damlamasını sayıyorsunuz.'],
      [N, 'Kafede birlikte girelim kadraja demiştin ve Toprak bunu unutmamış. İpte asılı boş duvarın yanında bir mandal daha boş bekliyor; iki kişilik bir yer.', 'sergi_kendin'],
      [N, 'Kafede o duvar seni bekliyor demiştin. Toprak boş duvara bakıyor: “Bekliyor. Ben de onu bekliyorum. Birimiz yanılıyoruz.”', 'sergi_evet'],
      [N, 'Kafede duvar boş kalsın demiştin. Toprak ipteki boş duvara bakıyor: “Belki haklıydın. Ama galeri haklı olmanı istemiyor.”', 'sergi_sus'],
      [N, 'Masada babasının eski makinesi duruyor; kayışında “Kemeraltı, 1987” yazıyor, zamanlayıcı kolu yukarıda. Toprak önce makineye, sonra sana bakıyor.'],
      ['toprak', 'Bir kez daha deneyeceğim. Şimdi. Burada. Kırmızı ışıkta. Film hassas, ışık az; çıkar mı bilmiyorum. Ama denemem lazım. Sen ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçıyı kadraja sokmanın üç yolu var: deklanşöre sen basarsın, onunla birlikte girersin ya da onu kendi karanlığıyla baş başa bırakırsın.',
      choices: [
        { t: 'Makineyi al: “Sen dur. Ben basarım. Kaçarsan seni de çekerim.”', to: 'r3b', set: 'deklansor_sen', guven: { toprak: +1 } },
        { t: 'Zamanlayıcıyı kur, onun yanına geç: “On saniye. Birlikte duralım.”', to: 'r3b', set: 'kadraja_gir', guven: { toprak: +2, deniz: -1 }, toast: 'Toprak kıpırdamadı. On saniye boyunca.' },
        { t: 'Kapıyı arala: “Bunu yalnız yapman lazım. Dışarıdayım.”', to: 'r3b', set: 'karanlikta_kal', guven: { nermin: +1 } }] },

    r3b: { set: 'kuzguncuk_oda', on: ['toprak'], lines: [
      [N, 'Makineyi alıyorsun. Toprak kırmızı ışıkta, kolları iki yanında, ne yapacağını bilemeden duvarın önünde duruyor; deklanşöre basıyorsun, bir tık. Toprak kaçmıyor, gözlerini bile kırpmıyor.', 'deklansor_sen'],
      [N, '“Kaçmadım” diyor, şaşkın; sesi ilk kez bisiklete binip düşmemiş bir çocuğun sesi gibi. “Kaçmadım, çünkü makinenin arkasında sen vardın.”', 'deklansor_sen'],
      [N, 'Zamanlayıcıyı kurup yanına geçiyorsun: on, dokuz, omzun omzunda; sekiz, Toprak nefesini tutuyor; yedi, bacakları kıpırdıyor; altı, elini tutuyorsun; beş, artık kıpırdamıyor.', 'kadraja_gir'],
      [N, 'Dört, üç, iki, bir; tık. Toprak hâlâ orada ve elin hâlâ elinde; ikiniz kırmızı ışığın içinde, bir kâğıdın üstünde, sonsuza kadar. Toprak omuzları sarsılarak, sessizce gülmeye başlıyor.', 'kadraja_gir'],
      [N, 'Kapıyı aralayıp çıkıyor ve merdivenin dibinde oturup bekliyorsun. İçeriden hiçbir ses gelmiyor; bir dakika, iki. Sonra bir tık, bir sessizlik ve Toprak’ın gülüşü.', 'karanlikta_kal'],
      [N, 'Toprak elinde makineyle kapıyı açıp çıkıyor. “Kaçmadım” diyor, “çünkü kaçacak yer yoktu. Kapının önünde sen vardın.”', 'karanlikta_kal'],
      [N, 'Fötrü masanın üstünde ters duruyor ve astarındaki kâğıt kırmızı ışıkta görünüyor; babasının eğik el yazısı. Toprak fötrü alıp kâğıda bakıyor, bir an sonra fötrü sana uzatıyor.'],
      ['toprak', 'Babamın öğüdü. Adada okurum demiştim. Bugün değil demiştim. Bugün. Ama ben okumayacağım. Sesli okursam ağlarım. Fotoğrafçılar ağlamaz, mercek buğulanır.'],
      [N, 'Kâğıdın kenarı sararmış, bir köşesinde kahverengi, kimyasal bir leke, bir parmak izi var. Babasının parmağı, ya da Toprak’ın, yıllar önce, ilk okuduğu gün.'],
      [N, 'Fötr elinde, kâğıt astarın içinde iğneyle tutturulmuş; babasının ölümünden beri, belki daha önceden beri orada. Toprak gözlerini leğendeki sıvıya dikmiş; okuyacak mısın?']],
      ipucu: 'Bir babanın öğüdü bir oğlun en eski fotoğrafıdır. Onu okumak, sormak ya da yerinde bırakmak; hepsi Toprak’a başka bir şey söyler.',
      choices: [
        { t: 'Kâğıdı yüksek sesle oku', to: 'r4', set: 'ogut_oku', guven: { toprak: +1 } },
        { t: '“Ne yazıyor, Toprak? Senin ağzından duymak isterim.”', to: 'r4', set: 'ogut_sor', guven: { toprak: +1 } },
        { t: 'Fötrü kapatıp başına koy: “Babanın sözü başının üstünde kalsın.”', to: 'r4', set: 'ogut_birak', guven: { nermin: +1 } }] },

    r4: { set: 'kuzguncuk_oda', on: ['toprak', 'deniz'], lines: [
      [N, 'Okuyorsun: “Oğlum. Kadraja bak. Ama kadrajda kalma. Arada bir makineyi indir ve kimin sana baktığına bak. Annene böyle baktım. Kırk yıl. Bir kere bile çekmedim onu. Hep gördüm.” Toprak gözlerini kapatıyor.', 'ogut_oku'],
      [N, 'Toprak gözlerini açmadan, ezbere söylüyor: “Kadraja bak ama kadrajda kalma. Arada bir makineyi indir ve kimin sana baktığına bak.” Sesi titremiyor, mercek buğulanmıyor; ama bir şey buğulanıyor.', 'ogut_sor'],
      [N, 'Fötrü başına koyuyorsun; kocaman, kulaklarına kadar iniyor ve Toprak gülüyor. Fötrü başından alıp kendi başına koyuyor: “Başımın üstünde. Yirmi yıldır orada zaten; hiç fark etmemişim.”', 'ogut_birak'],
      [N, 'Stüdyonun kapısı iki kez, aralıklı ve kibarca çalınıyor; bir haritacının kapı çalışı. Toprak bunu bilmiyor; sen biliyorsun.'],
      [N, 'Deniz eşikte; gri kazağıyla, elinde rulo yapılmış büyük bir kâğıtla. Toprak’ın stüdyosunu daha önce hiç görmemiş; içeriye, duvarlara, yüzlere, boş duvara, sonra sana bakıyor.'],
      ['deniz', 'Ceren söyledi burada olduğunu. Yani Toprak’ın burada olduğunu. Yani ikinizin. Neyse. Ben Toprak’a geldim.'],
      [N, 'Kâğıdı masanın üstüne açıyor: ince kurşun kalemle elle çizilmiş bir harita. İzmir, Kemeraltı; daracık sokaklar, pasajlar, hanlar ve bir pasajın içinde küçük bir kare ile bir yıldız.'],
      ['deniz', 'Kemeraltı’nın tapu kayıtlarına baktım. Babanın stüdyosunun olduğu pasaj. Bina eski bir han. Koruma altında. Ev sahibi dükkânı başka bir şeye çeviremez. Satmak zorunda. Fiyat düşer. Bir sergi yeter belki.'],
      [N, 'Toprak parmağı yıldızın üstünde, haritaya uzun uzun bakıyor, sonra Deniz’e. Bir masanın iki yanında iki adam: biri kadrajın, öbürü haritanın adamı.'],
      [N, 'Haritanın kenarına Deniz kurşun kalemle küçük notlar düşmüş: “Burada simitçi var.” “Bu pasajın çatısı akıyor.” “Bu köşede bir saatçi, babanı tanıyor olabilir.” Bir haritacının yazdığı bir mektup gibi.'],
      ['toprak', 'Bunu neden yaptın?'],
      [N, 'Toprak’ın sesi düz, ama bu sefer bir ışığı tarif eder gibi değil; bir sorunun cevabını gerçekten bilmeyen birinin sesi. Fötrünün kenarını parmaklarının arasında çeviriyor.'],
      ['deniz', 'Bilmiyorum. Bir haritacı başka ne yapar? Biri kaybolmak üzereyse ona yolu gösterir. Sonra yoluna gider.'],
      [N, '“Sonra yoluna gider.” Deniz bunu söylerken masanın kenarındaki gemi kartına bakmıyor, ama cebinde bir şey hışırdıyor: Pusula, bir hafta süre. Bunu üçünüz de biliyorsunuz.'],
      ['toprak', 'Sen de gidiyor musun? Gemiyle?'],
      ['deniz', 'Bilmiyorum. Henüz. Haritacılar da her şeyi bilmez. Sadece nerede olduklarını bilirler. Şu an buradayım. Senin stüdyonda. Tuhaf bir yer.'],
      [N, 'Çatıda Toprak Deniz’in düşmesin diye bileğini tutmuştu ve Deniz o gece bunu fark etmemişti. Şimdi fark ettiğini gösteriyor; harita bir teşekkür.', 'cati_toprak'],
      [N, 'Çatıya Deniz’le çıkmıştın ve Toprak aşağıda kalmıştı; ama son anda o da yukarı çıkıp Deniz’in bileğini tutmuştu. Deniz bunu sonradan öğrendi ve bu harita o bileğin karşılığı.', 'cati_deniz'],
      [N, 'Çatıya yalnız çıkmıştın ve ikisi de aşağıdan sana aynı anda, iki ayrı yön tarif etmişti. Şimdi ikisi aynı haritanın üstüne eğilmiş, aynı yöne bakıyor.', 'cati_yalniz'],
      [N, 'Toprak elini uzatıyor ve Deniz sıkıyor; bir an. Sonra ikisi birden, aynı anda sana bakıyor; bir ay önce bunu hiç yapamıyorlardı. Ne yapacaksın?']],
      ipucu: 'İki rakip bir masada el sıkıştı. Senin bir sonraki hamlen bu masayı ya genişletecek ya da birinin tarafında bir kapı açacak.',
      choices: [
        { t: 'Masaya bir sandalye daha çek, oturun: “Bu haritayı üçümüz okuyalım.”', to: 'r5', set: 'harita_masa', guven: { deniz: +1, toprak: +1 } },
        { t: 'Deniz’i kapıya kadar geçir: “Bunu yaptığın için teşekkür ederim.”', to: 'r5', set: 'harita_kapi', guven: { deniz: +1 } },
        { t: 'Haritayı rulo yap, Toprak’a ver: “Senin yolun. Deniz çizdi, sen yürüyeceksin.”', to: 'r5', set: 'harita_sen', guven: { toprak: +1 } }] },

    r5: { set: 'kuzguncuk', mood: 'gece', on: ['sukran'], lines: [
      [N, 'Masaya bir sandalye çekiyorsun ve üçünüz haritanın üstüne eğiliyorsunuz. Deniz pasajların adlarını okuyor, Toprak her birinin içindeki dükkânları hatırlıyor ve bir saat geçiyor; Ceren kapıdan bakıp sessizce çekiliyor.', 'harita_masa'],
      [N, 'Deniz’i kapıya kadar geçiriyorsun ve eşikte duruyor. “Teşekkür” diyor, “bir haritacıya söylenen en tuhaf şey. Biz yolu gösteririz, kimse teşekkür etmez; varırlar, unuturlar.” Gülüp gidiyor ve bir kez dönüp bakıyor.', 'harita_kapi'],
      [N, 'Haritayı rulo yapıp Toprak’a veriyorsun ve Toprak onu fötrünün yanına, masanın en güvenli köşesine koyuyor. Deniz bunu görüp bir sınırı onaylar gibi başını sallıyor.', 'harita_sen'],
      [N, 'Akşam Kuzguncuk’un sokak lambaları yanıyor, ahşap evlerin pencereleri sapsarı. Bir yerden kızarmış balık kokusu, bir yerden bir piyano geliyor; stüdyodan çıkıp yokuştan aşağı yürüyorsun.'],
      [N, 'Cebinde çatıda bulduğun kuğu duruyor; bir haftada kurumuş, kenarları sertleşmiş. Ara sıra çıkarıp boyun kıvrımına, gagasına, katların sırasına bakıyorsun; Saadet Hanım bir kuğunun bir el yazısı gibi olduğunu söylemişti.'],
      [N, 'Köşedeki bakkalın önündeki sandalyede, dizlerine yaslanmış kapalı, açık yeşil bir şemsiyeyle biri iki eliyle bir çay bardağını tutuyor: Şükran Hanım.'],
      [N, 'Melis yanında yok; yeğensiz bir Şükran Hanım, bir çöpçatan için silahsız bir asker gibi. Ama yüzünde yenilmiş birinin değil, rakibinin hamlesini bekleyen bir satranççının sabrı var.'],
      [N, 'Seni görünce bir selam gibi bardağı kaldırıyor. Boynunda bir zincir, ucunda sallanan gözlük; sokak lambası zinciri yakalıyor ve ince, parlak bir çizgi beliriyor.'],
      ['sukran', 'Otur yavrum. Bakkal benim eski bir müşterim. Kızını everdim. Bu sandalye bana ayrılmıştır, çay da bedava.'],
      [N, 'Yanındaki tabureye oturup Şükran Hanım’ın zincirine, yansımadaki zincire bakıyorsun. Gözünün önünde bir otobüs durağının camında kısa boylu bir siluet var.'],
      ['sukran', 'Zincirime bakıyorsun. Bakma. İnci bunlar. Yansıma yapmaz. İnci ışığı yutar, geri vermez. Çatı gecesi fotoğrafındaki zincir metal. Ben metali takmam. Boynumu karartır.'],
      [N, 'Ağzın açık kalıyor; yansımayı nereden biliyor? Şükran Hanım hiç acele etmeden çayından bir yudum alıyor; kırk yıllık bir çöpçatanın acelesi olmaz.'],
      ['sukran', 'Ben de baktım o fotoğraflara yavrum. Herkes gibi. Ama ben herkes gibi bakmam. Ben bir çifte bakarken kimin onları izlediğine bakarım. Bu benim işim.'],
      ['sukran', 'Biliyorum kim olduğunu. Yaklaşık. Yüzde doksan. Kalan yüzde on bir yanlış masa ihtimali. Söylemeyeceğim. Bahis bitmeden olmaz.'],
      [N, 'Bakkal içeriden bir çay daha getiriyor; Şükran Hanım almıyor, sana uzatıyor. Tavşan kanı, ince belli bir bardak; bakkal göz kırpıyor: “Şükran Hanım kimseye çay ısmarlamaz. Sen bir şeysin demek.”'],
      [N, 'Adada bahsi kabul etmiştin ve Şükran Hanım bunu biliyor. “Senin teyzen kazanmak istiyorsa” diyor, “kendi fotoğrafçısını kendi bulsun.”', 'bahis_kabul'],
      [N, 'Adada bahse karşı çıkmıştın ve Şükran Hanım bunu da biliyor. “Sen bahis sevmiyorsun” diyor, “ama bahis seni seviyor. Bak, hâlâ ortasındasın.”', 'bahis_karsi'],
      [N, 'Adada Toprak’ı neden seçtiğini anlatmıştı. Şimdi Toprak’ın stüdyosundan geldiğini görüp “Gördün mü” diyor, “doğru masa.”', 'sukran_dinle'],
      [N, 'Masa 12’nin hikâyesini teyzene anlatıp anlatmadığını soruyor; anlatmadıysan bile “Ne dedi?” diye soruyor. Gözleri bir an kırk yıllık bir rakibin değil, bir çocuğun gözleri gibi.', 'sukran_hikaye'],
      [N, 'Bakkalın vitrinindeki radyoda bir şarkı başlıyor; Şükran Hanım çayını bitirip bardağı tabağına koyuyor. “Bir ipucu vereyim” diyor, “bedava, çay gibi: kuğulara dikkat et.” Ne diyeceksin?']],
      ipucu: 'Rakip çöpçatan bir ipucu verdi ve bir kapı kapattı. Onu zorlayabilirsin, pazarlık edebilirsin ya da ipucuyla yetinirsin.',
      choices: [
        { t: '“Kuğular mı? Saadet Hanım mı, Şükran Hanım?”', to: 'r6', set: 'sukran_sor', toast: 'Şükran Hanım gülümsedi. Hiçbir şey söylemedi.' },
        { t: '“Bahsi bitirelim. Defterler kapansın. Sonra söylersiniz.”', to: 'r6', set: 'sukran_bahis', guven: { nermin: -1, toprak: +1 } },
        { t: 'Kalk, teşekkür et ve yokuştan in. İpucu yeter.', to: 'r6', set: 'sukran_git', guven: { nermin: +1 } }] },

    r6: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Şükran Hanım gülümsüyor ve hiçbir şey söylemiyor; şemsiyesini alıp kalkıyor. Giderken omzunun üstünden sesleniyor: “Ben söylemedim. Sen söyledin. Not et.”', 'sukran_sor'],
      [N, 'Şükran Hanım bir an sana bakıyor: “Kırk yıllık bahis bu yavrum; bir gecede kapanmaz.” Ama yeşil defterini çantasından çıkarıp kapağını bir kez okşuyor; kapağın köşesi çok tutulmaktan yıpranmış.', 'sukran_bahis'],
      [N, 'Teşekkür edip kalkıyorsun ve Şükran Hanım arkandan bir şey söylemiyor. Yokuşun dibine gelince dönüp bakıyorsun; bakkalın önündeki sandalye boş, şemsiye de yok.', 'sukran_git'],
      [N, 'Gece, teyzenin dairesinin kapısı aralık. İçeride ışık yanmıyor, yalnızca sessiz bir televizyonun mavi ışığı var; teyzen bacakları altında, elinde telefonla koltukta oturuyor.'],
      [N, 'Masa 7 Kulübü’nün masası hâlâ salonda, uzatmaları toplanmamış: on dört sandalye, on dört tabak yeri ve ortada kurumuş bir kalp aranjmanı. Teyzen bir haftadır bu masayı toplamamış.'],
      [N, 'Ezgi’nin ve Bora’nın fotoğrafları duvarda, rahmetli eniştenin Masa 12 fotoğrafı büfenin üstünde. Fotoğrafın önüne yamuk boyunlu, sonradan düzeltilmiş bir peçete kuğu bırakılmış.'],
      [N, 'Teyzen seni görünce bir şey söylemeden, söyleyemeden ekranı sana çeviriyor.'],
      [N, 'Aile grubunda Martı Hesabı’ndan bir fotoğraf: bu sabah, evlendirme dairesi, bir masa, bir sandalye, teyzen ve Hilmi Bey. Hilmi Bey’in eli teyzenin elinin üstünde; formun üstünde, kalemin yanında.'],
      [N, 'Sol üst köşede ince, beyaz, çapraz bir çizgi ve altında bir cümle var: “Yanlış masa. Doğru zaman.”'],
      [N, 'Fotoğrafın altında üç yüz yorum var: halalar kalp atmış, dayılar “Hayırlı olsun” yazmış, komşular, kuzenler, garson. Biri “Nermin Teyze’ye de mi masa kuruldu?” diye sormuş; Ceren bir çiçek bırakmış.'],
      [N, 'Teyzene dairede sandalyeyi sen çekmiştin ve fotoğrafta o sandalye, teyzenin oturduğu yer, kadrajın tam ortasında.', 'sandalye_cek'],
      [N, 'Teyzenin avucunda sıkıştırdığı sıra numarası fotoğrafta da var; masanın kenarında, buruşuk: 12. Kim gördüyse onu da kadraja almış.', 'sira_numara'],
      [N, 'Teyzenin eline kalemi sen vermiştin ve fotoğrafta o kalem var, Hilmi Bey’in eli hemen yanında. Formda teyzenin süslü harfleriyle: “Sonbahar. Solda.”', 'kalem_ver'],
      ['nermin', 'Kırk yıl. Kırk yıl ben herkesin fotoğrafını o gruba attım. Kim kiminle el ele, kim kiminle dans etti, kim kime baktı. Hepsini ben attım. İlk kez benimki atıldı.'],
      ['nermin', 'Şimdi anlıyorum yavrum. Kına gecesinde perde açıldığında sen ne hissettin. Ben o gün çok sevinmiştim. Ne ayıp. Ne büyük ayıp.'],
      [N, 'Teyzen telefonu ters çeviriyor, ekran halıya bakıyor; sonra yeniden çeviriyor, sonra yeniden. Kırk yıldır her mesajı ilk okuyan kadın şimdi tek bir fotoğrafı okumaktan korkuyor.'],
      ['nermin', 'Ezgi aradı. Açmadım. Saadet Hanım aradı. Açmadım. Şükran bile aradı. Kırk yıldır ilk kez. Açmadım. Hilmi Bey aramadı. Hilmi Bey aramadı yavrum.'],
      [N, 'Teyzen telefonu bırakıp çantasından bordo defteri çıkarıyor; kırk yıllık, üç kuşak. Bir de kırmızı, saten bir kurdele çıkarıp defterin çevresine iki kez dolayıyor ve sıkı bir fiyonk atıyor.'],
      [N, 'Kurdele düğünden kalma; Ezgi’nin buketinin kurdelesi. Teyzen onu düğünün ertesi günü çöpten çıkarıp ütülemiş olmalı; kırk yıllık bir defteri bir gecelik bir kurdeleyle bağlıyor.'],
      [N, 'Deniz’in boş peçetesini bu sabah cebine koymuştun. Teyzen fiyonku atarken o peçete aklına geliyor; bazı şeyler kapalı durmayı bekler.', 'taslak_bekle'],
      ['nermin', 'Bitti. Defter kapandı. Kimseyi kimseyle oturtmuyorum artık. Yüzük töreni de iptal. Şükran kazandı. Bahsi o alsın. Defterini de alsın. Ben karışmam. Bu sefer gerçekten.'],
      [N, 'Fiyonklu, ağır, kırk yıllık defteri sana uzatıyor ve elleri titriyor; teyzenin ellerinin titrediğini ilk kez görüyorsun. Defteri alacak mısın?']],
      ipucu: 'Teyzen kırk yıllık defterini sana uzatıyor. Onu almak, geri vermek ya da açmak; her biri onun masasını başka türlü kurar.',
      choices: [
        { t: 'Defteri al, göğsüne bastır: “Ben saklarım teyze. Sen isteyene kadar.”', to: 'r7', set: 'defter_al', guven: { nermin: +1 } },
        { t: 'Defteri teyzenin kucağına geri koy: “Bu senin. Kapalı da olsa senin.”', to: 'r7', set: 'defter_geri', guven: { nermin: +1 } },
        { t: 'Fiyonku çöz: “Kapatma teyze. Son sayfayı birlikte yazalım.”', to: 'r7', set: 'defter_ac2', guven: { deniz: +1 }, toast: 'Nermin Teyze kurdelenin ucunu tuttu. Bırakmadı.' }] },

    r7: { set: 'apartman', son: true, on: ['nermin'], lines: [
      [N, 'Defteri alıp göğsüne bastırıyorsun. Teyzen başını bir kere sallıyor ve ağladığını görmeyesin diye yüzünü televizyonun mavi ışığına çeviriyor; görüyorsun.', 'defter_al'],
      [N, 'Defteri kucağına geri koyuyorsun. Teyzen kapalı, fiyonklu deftere bakıp ellerini üstüne koyuyor: “Benim. Kapalı da olsa.” Ama fiyonku çözmüyor.', 'defter_geri'],
      [N, 'Fiyonkun ucunu çekiyorsun ve teyzen kurdelenin öbür ucunu tutuyor, bırakmıyor. Kurdele ikinizin arasında bir halat gibi gergin; kimse çekmiyor, kimse bırakmıyor.', 'defter_ac2'],
      [N, 'Telefonun titriyor: saat dokuz, Deniz’den bir fotoğraf. Peçeteden katlanmış, kanatları açık bir martı; ama bu sefer gagası boş değil, gagasına küçük bir kâğıt parçası iliştirilmiş.'],
      [N, 'Kâğıt parçasında Deniz’in haritacı harfleriyle tek kelime yazıyor: “Henüz.”'],
      [N, 'Henüz; Toprak’ın bu sabah söylediği, fotoğrafçıların sevdiği kelime. Deniz onu bilmeden yazmış, ya da bilerek; bu şehirde artık kimin neyi bildiğini kimse bilmiyor.', 'yansima_sakla'],
      [N, 'Henüz; bir haritacının en sevmediği kelime. Deniz onu bir sözün yerine, bir sözü geri almak yerine bir martının gagasına iliştirmiş.', '!yansima_sakla'],
      [N, 'Bir mesaj daha geliyor; Toprak’tan bir fotoğraf. Karanlık odanın ipinde iki kâğıt asılı: biri boş duvar, öbürü simsiyah, kırmızı ışıkta çekilip banyo edilmiş ama karanlık çıkmış bir kare.'],
      [N, 'Altında şu yazıyor: “Çıkmadı. Işık azdı. Ama ben oradaydım. Bu bir başlangıç.”'],
      [N, 'Bir mesaj daha, Ezgi’den: “Annemin yanında mısın? Annem telefonu açmıyor. Annem hayatında ilk kez telefonu açmıyor.”'],
      [N, 'Ezgi’ye “Yanındayım” yazıyorsun. Bir saniye sonra cevap geliyor, “Bora da yanımda. Bulaşık yıkıyoruz. Taksit”, bir saniye sonra da “Annem iyi mi?” Teyzene bakıyorsun ve cevap yazamıyorsun.', 'ezgi_affet'],
      [N, 'Ezgi’ye “Yanındayım” yazıyorsun. Ezgi hemen “Geliyorum” diye cevap veriyor, sonra ekliyor: “Bora da geliyor. Ayrı arabalarla. Henüz.”', '!ezgi_affet'],
      [N, 'Teyzen koltukta, gözleri kapalı, elleri kucağında, boş ya da defterin üstünde. Büfenin üstünde eniştenin fotoğrafı ve önünde Hilmi Bey’in kuğusu duruyor.'],
      [N, 'Dışarıda akşamın son vapurlarından birinin düdüğü duyuluyor. Teyzenin penceresinden Boğaz görünmüyor ama düdük geliyor; teyzen düdüğü duyunca gözlerini açıyor, sonra yine kapatıyor.'],
      [N, 'Televizyonun mavi ışığında kuğunun büyük, uzun boyunlu gölgesi duvara düşüyor. Bir an duvarda bir martıya dönüşüyor, sonra yeniden kuğu oluyor.'],
      [N, 'Ve bir mesaj daha geliyor; aile grubu, Martı Hesabı. Bu sefer fotoğraf yok, yalnızca bir cümle.'],
      [N, '“Nermin Hanım, özür dilerim. Bu fotoğrafı atmamalıydım. Yarın akşam dokuzda gazinonun iskelesinde olacağım. Yalnız gelin.”'],
      [N, 'Mesajın altında tek bir kalp yok; grubun iki yüz on dört kişisi ilk kez susuyor. Bir dakika, iki dakika; sonra bir hala “Kim bu?” yazıyor ve kimse cevap vermiyor.'],
      [N, 'Teyzen gözlerini açıp önce telefonuna, sonra sana bakıyor. Kırk yıllık bir çöpçatanın gözleri, ilk kez bir masaya davet edilmiş; gidecek mi?']],
      gelecek: 'Gelecek bölüm: Martının Yuvası. Nermin Teyze akşam dokuzda gazinonun iskelesinde Martı Hesabı’nı bekliyor. Deniz’in masasında imzasız bir gemi sözleşmesi, Bora’nın cebinde yeni bir iş, Ezgi’nin aklında bir yüzük.' }
  }
};
