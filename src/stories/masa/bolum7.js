import { N } from '../_ortak.js';

// Yanlış Masa · Sezon uzatması · Bölüm 7: "Karanlık Oda"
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
    r0: { set: 'apartman', bolum: 'Bölüm 7 · Karanlık Oda', on: ['deniz'], lines: [
      [N, 'Kırk peçete. Kapının önünde, bir pazar sabahı, bir alışveriş poşetinin içinde kırk peçete. Her birinin üstünde aynı iki kelime, sonra bir çizgi.'],
      [N, '“Madde 4.” Çizgi. “Madde 4: Eğer.” Çizgi. “Madde 4: Eğer biri bu.” Çizgi. Kırk kez. Bazılarında mürekkep kâğıdı delmiş. Bazılarında bir kayık çizilmiş, sonra o da karalanmış.'],
      [N, 'Poşetin sahibi merdivenin basamağında oturuyor. Kapıyı açtığında ayağa kalkıyor; kalkarken basamağa takılıyor. Lacivert değil bu sefer. Gri bir kazak. Gözlerinin altı Toprak’ınkiler kadar mor.'],
      ['deniz', 'Hatırlamıyorum. Bir ay cebimde taşıdım ve hatırlamıyorum. İlk yarısını biliyorum. Eğer biri bu sözleşmeyi bozarsa. Gerisi gitti. Martıyla.'],
      [N, 'Poşetin dibinde bir de defter var. Spiralli, kareli. Haritacıların kullandığı türden. Sayfaları kurşun kalemle dolu: tarihler, saatler, rüzgârın yönü. Deniz bir hafta boyunca martının yuvaya dönüş saatlerini not etmiş.'],
      ['deniz', 'Her gece çatıya baktım. Dürbünle. Karşıdaki apartmanın çatısından. Kapıcı beni hırsız sandı, polisi aradı. Polise haritacı olduğumu söyledim. Polis bir kahve ısmarladı. Martı gelmedi.'],
      [N, 'Bir hafta oldu çatıdan beri. Bir hafta boyunca Deniz her akşam saat dokuzda bir fotoğraf yolladı. Kayık değil, kuğu değil. Hep aynı şey: bir martı. Peçeteden katlanmış, kanatları açık, gagası boş.'],
      [N, 'Kutuyu çatıda sen almıştın. Yüzükler bir haftadır komodininin çekmecesinde, bir çorabın içinde. Deniz bunu biliyor. Gözleri bir an çekmeceye kayıyor; sonra peçetelere dönüyor.', 'yuzuk_sen'],
      [N, 'Kutuyu çatıda ona vermiştin. Deniz göğüs cebine dokunuyor. Kutu orada. Bir haftadır her ceketten her cebe. Peçetenin bıraktığı boşlukta şimdi bir kutu var.', 'yuzuk_deniz'],
      [N, 'Yüzükleri iki ayrı cebe koymuştun. Biri hâlâ sende, biri Deniz’de. Boş kutu Toprak’ta, yem olarak. Bir haftadır üç kişi birer parça taşıyorsunuz.', 'yuzuk_cebe'],
      ['deniz', 'Ezberimden yazmaya çalıştım. Her seferinde başka çıkıyor. Bir keresinde “ilk bozan sen ol” yazdım. Bir keresinde “ilk bozan martı olsun.” Bir keresinde sadece senin adını yazdım ve kalemi bıraktım.'],
      [N, 'Poşetten bir peçete çıkarıyor. Diğerlerinden temiz. Üstünde yalnızca “Madde 4:” yazıyor ve bir boşluk. Bir haritanın beyaz bıraktığı bir bölge gibi.'],
      ['deniz', 'Eski haritacılar bilmedikleri yerleri boş bırakmazdı. Oraya bir canavar çizerlerdi. Bir deniz yılanı, bir dev. Ben buraya bir şey çizmeye korkuyorum. Ya canavar çıkarsa?'],
      ['deniz', 'Bir de şu var. Pusula. Gemi. Kaptan bir hafta süre verdi. Sözleşme masamda. İmzalamadım. Önce bunu bitirmem lazım. Bir haritacı yarım haritayla denize açılmaz.'],
      [N, 'Adada ona git demiştin. Kaptanın sözleşmesi şimdi o sözle masasında duruyor. İmza yerinde Deniz’in kalemi bir hafta boyunca bekledi.', 'gemi_git'],
      [N, 'Adada ona gitme demiştin. Tek bir kelime. Deniz sözleşmeyi bir çekmeceye koymuş; kilitlememiş ama anahtarını da aramamış.', 'gemi_kal'],
      [N, 'Kapının eşiğinde ikiniz. Merdivenden komşunun radyosu geliyor; pazar sabahı şarkıları. Deniz boş peçeteyi sana uzatıyor. Kalem de elinde. Ne yapacaksın?']],
      ipucu: 'Deniz’in sözü bir martıda. Onu yeniden yazmak, beklemek ya da kendi sözünü yazmak; her biri bu yazın sonunu başka yere çizecek.',
      choices: [
        { t: 'İçeri al, mutfak masasına otur: “Birlikte hatırlayalım.”', to: 'r0b', set: 'taslak_birlikte', guven: { deniz: +1 } },
        { t: 'Peçeteyi katla, cebine koy: “Martı getirene kadar boş kalsın.”', to: 'r0b', set: 'taslak_bekle', guven: { nermin: +1 } },
        { t: 'Kalemi al, boşluğa kendi cümleni yaz ve göstermeden katla', to: 'r0b', set: 'taslak_sen', guven: { deniz: +2 }, toast: 'Deniz katlanmış peçeteye baktı. Okumadı.' }] },

    r0b: { set: 'apartman', on: ['deniz', 'nermin'], lines: [
      [N, 'Mutfak masasına oturuyorsunuz. Kırk peçeteyi yan yana diziyorsunuz; bir harita gibi. Her taslağın bir kelimesi doğru, bir kelimesi yanlış. Deniz bir saat sonra bir cümle kuruyor: “İlk bozan ben olayım.” Duruyor. “Galiba buydu.” Emin değil.', 'taslak_birlikte'],
      [N, 'Peçeteyi katlayıp cebine koyuyorsun. Deniz cebine bakıyor; boş bir peçetenin taşınabileceğini ilk kez görüyor. “Beklemek” diyor. “Benim en kötü yaptığım şey. Bunu da senden öğrenirim.”', 'taslak_bekle'],
      [N, 'Boşluğa bir şey yazıyorsun. Kısa. Deniz bakmıyor; bakmamak için gözlerini tavana dikiyor. Peçeteyi katlayıp ona veriyorsun. Deniz onu göğüs cebine koyuyor. Bir ay önceki peçetenin yerine. Elini üstüne bastırıyor.', 'taslak_sen'],
      [N, 'Kapı üç kez, kısa kısa çalınıyor. Mors alfabesi. Deniz’in yüzünden bir şey geçiyor; bir kaçış planı. Mutfağın penceresine bakıyor. Üçüncü kat.'],
      [N, 'Kırk peçeteyi aceleyle poşete dolduruyor. Birkaçı yere düşüyor. Birini sen yakalıyorsun; üstünde yalnızca bir kelime yazıyor, üstü çizilmemiş: “Pazartesi.” Deniz onu senin elinden almıyor.'],
      [N, 'Nermin Teyze. Ama bu teyzen değil. Topuz yerinde ama bir milim yana kaymış. Ruj yok. Rugan çanta yerine bez bir alışveriş çantası. Gözleri her zamankinden hızlı kırpışıyor.'],
      ['nermin', 'Yavrum, bir iş var. Evlendirme dairesine gitmem lazım. Bir belge. Yüzük töreni için. Onaylı bir suret. Evlilik cüzdanının. Gerekiyor. Herhalde.'],
      [N, 'Yüzük töreni için bir belge gerekmiyor. Bunu teyzen de biliyor. Kırk yılda kırk yüzük töreni düzenlemiş bir kadın bunu bilir.'],
      [N, 'Hilmi Bey’e adresini vermiştin. Bir hafta önce bir pazar akşamı teyzenin kapısı çalmış. Teyzen açmış. Kapıda kimse yokmuş. Paspasın üstünde kırmızı kadife bir kese. İçinde bir toka ve bir kâğıt.', 'hilmi_adres'],
      [N, 'Keseyi teyzene sen vermiştin. Teyzen keseyi açıp tokayı görünce hiçbir şey dememişti. Kâğıdı okumuştu. Sonra kâğıdı defterinin arasına koymuş, defteri kapatmıştı. Bir hafta önce.', 'hilmi_kese'],
      [N, 'Hilmi Bey’i Masa 7 Kulübü’ne davet etmiştin. Gelmemişti. Ama ertesi sabah teyzenin kapısının önünde bir kese bulunmuş. İçinde bir toka ve bir kâğıt. Teyzen tabaklardan birinin fazla kaldığını o zaman anlamış.', 'hilmi_davet'],
      ['nermin', 'Bir de şu nikâh memuru var, hani. Hilmi Bey. Tokamı bulmuş. Teşekkür etmem lazım. Görgü. Bir de belge. İkisi aynı yerde. Tesadüf.'],
      [N, 'Deniz arkandan bir öksürük bastırıyor. Teyzen ona bakıyor; Deniz’in burada olduğunu yeni fark ediyor. Normalde bunu ilk saniyede fark ederdi. Normalde bunu ilk saniyede deftere yazardı.'],
      [N, 'Teyzen Deniz’e bakıyor, masadaki kırk peçeteye bakıyor, sana bakıyor. Bir şey söylemiyor. Nermin Teyze ilk kez bir şeyi görüp deftere yazmıyor. Sadece çantasının sapını iki eliyle tutuyor.'],
      [N, 'Teyzen sana bakıyor. Bir şey istiyor. Ağzıyla değil; çantasının sapını büküşüyle. Ona nasıl eşlik edeceksin?']],
      ipucu: 'Teyzen ilk kez bir bahaneyle geldi. Bahaneye uyarsan onu korursun; adını koyarsan onu zorlarsın.',
      choices: [
        { t: '“Tabii teyze. Onaylı suret. Çok önemli. Hemen gidelim.”', to: 'r1', set: 'daire_bahane', guven: { nermin: +1 } },
        { t: '“Teyze, belge yok. Hilmi Bey var. Gidelim.”', to: 'r1', set: 'daire_dogru', toast: 'Nermin Teyze çantasının sapını bıraktı.' },
        { t: '“Sen kal teyze. Ben giderim, belgeyi alırım. Teşekkürünü de iletirim.”', to: 'r1', set: 'daire_sen', guven: { nermin: -1 } }] },

    r1: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Teyzen başını sallıyor. Çok hızlı. “Çok önemli” diye tekrarlıyor. Bir bahane bir kez daha söylenince gerçeğe dönüşmeye başlar. Teyzen bunu bilir. Kırk yıldır başkalarına uyguladığı yöntem.', 'daire_bahane'],
      [N, 'Teyzen sapı bırakıyor. Bir süre sana bakıyor. Sonra çantasından ruj çıkarıp aynasız, kapı camına bakarak sürüyor. “Peki” diyor. “Hilmi Bey var. Gidelim. Ama ben karışmam.”', 'daire_dogru'],
      [N, 'Teyzen sana bakıyor. Bir an kızgın. Sonra kızgınlığı başka bir şeye dönüşüyor; korkuya benziyor. “Olmaz” diyor. “Ben gelirim. Sen yanımda gel. Teşekkür bizzat edilir.”', 'daire_sen'],
      [N, 'Evlendirme dairesi. Mermer merdivenler, uzun bir koridor, koridorun iki yanında ahşap sıralar. Sıralarda bekleyen çiftler; biri gelinlikli, biri kot pantolonlu, biri birbirine hiç bakmayan.'],
      [N, 'Duvarda bir pano. Panoda bugünün nikâhları: saat on, on buçuk, on bir. Her saatin yanında iki isim. Bir isim çizilmiş, yanına başka bir isim yazılmış. Biri son anda gelmemiş olmalı.'],
      [N, 'Teyzen panonun önünde duruyor. Gözleri isimlerin üstünde geziyor; mesleki bir alışkanlıkla. Dudakları kıpırdıyor. “Bu ikisi olmaz” diye fısıldıyor bir çift için. “Bu ikisi yıllarca sürer.” Sonra kendini toparlayıp yürüyor.'],
      [N, 'Bekleme salonunun sonunda bir masa. Masanın arkasında Hilmi Bey. Gözlüğü burnunun ucunda, bıyığı taranmış, önünde siyah kapaklı kalın bir defter. Bu düğünde herkesin bir defteri vardı. Bu dairede de.'],
      [N, 'Hilmi Bey başını kaldırıyor. Teyzeni görüyor. Kalem elinden kayıp defterin üstüne düşüyor. Defterin sayfasında küçük, mavi bir leke bırakıyor.'],
      [N, 'Teyzen yerinde duruyor. Kırk yıldır her salona ilk giren, her masaya ilk oturan, her mikrofonu ilk alan kadın, bir koridorun ortasında, iki sıranın arasında duruyor ve kıpırdamıyor.'],
      [N, 'Elindeki bez çanta yere değiyor. İçinden bir şey kayıp düşecek gibi oluyor; bir kuğu. Teyzen onu son anda yakalayıp çantanın dibine itiyor. Kimin kuğusu olduğunu sormuyorsun.'],
      ['hilmi', 'Nermin Hanım. Hoş geldiniz. Bir nikâh mı? Kimin? Yani... buyurun.'],
      ['nermin', 'Bir belge, Hilmi Bey. Onaylı suret. Yüzük töreni için.'],
      [N, 'Hilmi Bey bir an duruyor. Otuz dokuz yıllık memurluğunun bütün bilgisi yüzünden geçiyor. Yüzük töreni için onaylı suret gerekmez. Biliyor. Sonra kalemini alıyor.'],
      ['hilmi', 'Tabii. Onaylı suret. Çok önemli. Oturun lütfen. Biraz sürer. Formu doldurmak lazım. Uzun bir form.'],
      [N, 'Masanın üstünde, kalemliğin yanında küçük bir çerçeve var. Arkası dönük. Hilmi Bey teyzenin baktığını görünce çerçeveyi çevirmiyor. Ama elini de üstünden çekiyor; bir kapıyı aralık bırakır gibi.'],
      [N, 'Masanın önünde tek bir sandalye var. Ahşap, sırtı yüksek. Teyzen ona bakıyor. Hilmi Bey ona bakıyor. Sandalyeyi çekmesi gereken kişinin kim olduğunu ikisi de bilmiyor.'],
      [N, 'Teyzen sana dönüyor. Kırk yıldır sandalye çeken kadın, ilk kez birinin onun için sandalye çekmesini bekliyor. Ya da kaçmak için bir kapı arıyor. Ne yapacaksın?']],
      ipucu: 'Teyzen ömrü boyunca başkalarının sandalyesini çekti. Onun sandalyesini kim çekerse, bu masanın sahibi o olacak.',
      choices: [
        { t: 'Sandalyeyi teyzene çek: “Otur teyze. Form uzunmuş.”', to: 'r1b', set: 'sandalye_cek', guven: { nermin: +1 } },
        { t: 'Bekleme salonundan bir sıra numarası al, teyzenin eline tutuştur', to: 'r1b', set: 'sira_numara', toast: 'Numara: 12.' },
        { t: 'Hilmi Bey’in kalemini al, teyzene ver: “Formu sen doldur teyze. El yazın güzel.”', to: 'r1b', set: 'kalem_ver', guven: { nermin: +1, deniz: +1 } }] },

    r1b: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Sandalyeyi çekiyorsun. Teyzen oturuyor. Sırtı dik, çantası dizinde. Hilmi Bey bir an sana bakıyor; bir nikâh memurunun bir şahide baktığı gibi. Minnettar ve resmi.', 'sandalye_cek'],
      [N, 'Sıra makinesinden bir kâğıt çıkıyor. Üstünde kocaman bir sayı: 12. Teyzen kâğıda bakıyor. Bir şey diyecek gibi oluyor. Masa 12. Hiçbir şey demiyor. Kâğıdı avucunda sıkıyor ve oturuyor.', 'sira_numara'],
      [N, 'Kalemi teyzene uzatıyorsun. Teyzen kaleme bakıyor; Hilmi Bey’in kalemi, ucu hâlâ ıslak. Alıyor. Formun ilk satırına adını yazıyor. Süslü, yuvarlak harflerle. Hilmi Bey harflere bakıyor; bir yazıya hayran kalmış gibi.', 'kalem_ver'],
      [N, 'Form gerçekten uzun. Ad, soyad, doğum yeri, anne adı, baba adı. Sonra işe yaramayan sorular; Hilmi Bey onları kendi uyduruyor olmalı. En sevdiğiniz mevsim. Bir masada sağda mı oturursunuz, solda mı.'],
      [N, 'Teyzen soruları okuyup Hilmi Bey’e bakıyor. Hilmi Bey gözlüğünü düzeltiyor, bıyığının altında bir gülümseme saklıyor. Teyzen yazıyor: “Sonbahar.” “Solda.” Sonra kalemi bir an bekletiyor.'],
      ['nermin', 'Sağ tarafı hep boş bırakırım. Biri gelir diye. Kırk yıldır öyle. Kimse gelmedi. Peçeteler gelir, bardaklar gelir, insan gelmez.'],
      [N, 'Hilmi Bey defterini kapatıyor. Önündeki bir sonraki nikâhın dosyasını kenara itiyor. Bir çift kapının önünde bekliyor; Hilmi Bey onlara “Beş dakika” diye işaret ediyor. Otuz dokuz yılda ilk kez.'],
      [N, 'Sen masadan bir adım geri çekiliyorsun. Sonra bir adım daha. Bekleme sıralarından birine oturup telefonuna bakıyormuş gibi yapıyorsun. Teyzenin kırk yıldır yaptığı şeyi ilk kez sen yapıyorsun: bir masayı kurup uzaklaşmak.'],
      ['hilmi', 'Ben de rahmetliyi on iki yıl önce kaybettim. Sağımda oturdu kırk yıl. Bir masada ben solda otururum, o sağda otururdu. Şimdi sağ tarafta bir dosya oturuyor.'],
      [N, 'Teyzen başını kaldırıyor. Hilmi Bey’e ilk kez dikkatle bakıyor; bir aday gibi değil, bir defterin sayfası gibi değil. Bir insan gibi. Elindeki kalem durmuş.'],
      [N, 'Hilmi Bey cebinden bir peçete çıkarıyor. Teyzenin önüne, formun yanına koyuyor. Peçete katlanmış ama kötü; köşeleri uymuyor. Bir kuğu olmaya çalışmış ama bir ördeğe benziyor.'],
      ['hilmi', 'Düğünde bir hanımefendi bütün masalara kuğu koymuştu. Ben de denedim. Kırk denemeden sonra bu oldu. Size. Tokanız için bir teşekkür. Ya da bir özür. Tokanızı bir hafta tuttuğum için.'],
      [N, 'Teyzen kuğuya bakıyor. Uzun. Sonra çok yavaş, bir zarfın mührünü açar gibi, kuğunun yamuk boynunu düzeltiyor. Bir parmak hareketiyle. Kuğu kuğuya benziyor artık.'],
      [N, 'Koridordaki çift kapıyı çalıyor. Hilmi Bey kalkıyor. Teyzen kalkıyor. İkisi aynı anda “Peki” diyor. İkisi aynı anda susuyor. Teyzen kuğuyu çantasına koyuyor; atmak için değil.'],
      [N, 'Daireden çıkarken teyzen merdivenin başında duruyor. “Onaylı sureti almadık” diyor. “Bir daha gelmem gerekecek.” Yüzünde bir gülümseme var mı? Belki de sadece ışık.']],
      next: 'r1c' },

    r1c: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Merdivenin başında bir çift duruyor. Kot pantolonlu olanlar. Kız bir buket papatya tutuyor, oğlan bir dosya. İkisi de telefonlarına bakıyor, ikisi de aynı anda başını kaldırıyor.'],
      [N, 'Kız teyzene yaklaşıyor. “Affedersiniz” diyor. “Şahitlerimiz gelmedi. Trafikte kalmışlar. Biri Kadıköy’de, biri vapurda. Nikâhımız on dakika sonra. Siz... şahit olur musunuz?”'],
      [N, 'Teyzen kıza bakıyor. Papatyaya. Oğlanın dosyasına. Oğlanın gömleğinin bir düğmesi yanlış iliklenmiş. Teyzenin eli bir an kalkıyor, o düğmeyi düzeltmek için; sonra iniyor.'],
      ['nermin', 'Nasıl tanıştınız?'],
      [N, 'Kız şaşırıyor. Sonra gülüyor. “Bir düğünde” diyor. “Yanlış masaya oturmuşum. Kartımda Masa 3 yazıyordu, ben 8’i okudum. Sekiz ters dönünce üç gibi.” Oğlan gülüyor. “Ben 8’deydim.”'],
      [N, 'Teyzen sana bakıyor. Sonra kapının arkasında dosyalarını toplayan Hilmi Bey’e. Hilmi Bey kapının aralığından bu konuşmayı duymuş olmalı; gözlüğünü çıkarıp silmeye başlıyor.'],
      ['hilmi', 'Nermin Hanım, onaylı suretinizi bekletebilirim. Bu çifti bekletemem. Şahit lazım. İki şahit. Kanunen.'],
      [N, 'Teyzen çantasını koluna takıyor. Ruju olmayan dudaklarını bir kez birbirine bastırıyor. Kırk yıldır hiçbir nikâhta şahit olmamış bir kadın; hep ön masada, hep mendil elinde, hep sahnenin kenarında.'],
      [N, 'Nikâh salonu küçük. Sekiz sandalye, bir masa, bir bayrak, bir vazo yapma çiçek. Hilmi Bey masanın arkasına geçiyor; gözlüğünü takıyor, bıyığını düzeltiyor. Bu sefer elleri hiç titremiyor. Burası onun salonu.'],
      [N, 'Kız ile oğlan masaya oturuyor. İki şahit sandalyesi boş. Biri gelinin tarafında, biri damadın. Teyzen ikisine birden bakıyor. Sen de.'],
      [N, 'Hilmi Bey okumaya başlıyor. Uzun, eski, güzel cümleler. Düğün gecesi okuduğu cümlelerin aynısı. Bu sefer martı yok. Bu sefer cam kapı kapalı.'],
      [N, 'Kızın elindeki papatyalar titriyor. Teyzen çantasından bir mendil çıkarıp kızın avucuna sıkıştırıyor. Bunu düşünmeden yapıyor. Kırk yıllık bir refleks.'],
      [N, '“Şahitler” diyor Hilmi Bey. Gözleri teyzende. Kalem masanın üstünde. Kim oturacak?']],
      ipucu: 'Teyzen ilk kez bir nikâh masasının içinde. Kalemi kim alırsa, bu salonda kimin masasının kurulduğu belli olacak.',
      choices: [
        { t: 'Teyzeni şahit sandalyesine oturt, kendin öbürüne geç', to: 'r2', set: 'sahit_teyze', guven: { nermin: +1 } },
        { t: 'Kendin otur, teyzene işaret et: “Gelinin tarafı senin teyze.”', to: 'r2', set: 'sahit_ikimiz', guven: { nermin: +1, deniz: +1 } },
        { t: 'Bir adım geri çekil: “Benim şahitliğim yetti teyze. Bu sefer sen ve Hilmi Bey.”', to: 'r2', set: 'sahit_hilmi', toast: 'Hilmi Bey kalemi teyzene uzattı.' }] },

    r2: { set: 'kuzguncuk', on: ['toprak', 'ceren'], lines: [
      [N, 'Teyzen şahit imzasını atarken kalemi iki kez silkeliyor. Kız ağlıyor, oğlan gülüyor, Hilmi Bey “Hayırlı olsun” diyor ve teyzene bakıyor. Teyzen imzasının altına, kimse istemeden, küçük bir kuğu çiziyor.', 'sahit_teyze'],
      [N, 'İkiniz şahit oluyorsunuz. Sen damadın, teyzen gelinin tarafında. İmzalar atılıyor. Teyzen kalemi bırakırken Hilmi Bey’in eli kalemin öbür ucunda. Bir an kalem ikisinin arasında asılı kalıyor.', 'sahit_ikimiz'],
      [N, 'Geri çekiliyorsun. Hilmi Bey bir an duruyor. Sonra kanunu biraz büküyor; memur kendisi şahit olamaz ama bir mübaşiri çağırıyor, teyzen gelinin şahidi oluyor. İmzadan sonra teyzen kalemi Hilmi Bey’e geri vermiyor. Çantasına koyuyor.', 'sahit_hilmi'],
      [N, 'Kuzguncuk. Dar, eğimli bir sokak; iki yanında ahşap evler, mavi, sarı, pembe. Pencerelerinde dantel perdeler, saksılarda sardunyalar. Bir kedi bir cumbanın altında uyuyor; bir başka kedi onu izliyor.'],
      [N, 'Evlendirme dairesinden buraya bir vapur, bir yokuş. Teyzeni evine bıraktın. Kapıda sana sarılmadı; yalnızca yanağını uzattı. Ama yanağı sıcaktı. Kırk yılın en sıcak yanağı.'],
      [N, 'Toprak’ın stüdyosu sokağın ortasında, yeşil boyalı, iki katlı ahşap bir evde. Kapısında pirinçten küçük bir tabela: “Toprak. Fotoğraf.” Babasının stüdyosunun tabelasının küçük bir kopyası olmalı.'],
      [N, 'Kapı açık. İçeriden bir radyo sesi ve ıslak kâğıt kokusu geliyor. Ceren eşikte, elinde bir rulo bant, kolunun altında bir sürü çerçeve.'],
      ['ceren', 'Hoş geldin. Sergiye on iki gün var. Her şey hazır. Bir şey hariç. Tahmin et.'],
      [N, 'Ceren’in bileği çıplak. Altın bilezik yok. Bunu fark ettiğini görüyor ve kolunu kaldırıp gösteriyor. “Çıkardım” diyor. “Mimar sordu bir gün. Bu bilezik kimden diye. Cevap verirken sesim titremedi. O gün çıkardım.”'],
      [N, 'Masa 7 Kulübü’nde onu mimarın yanına oturtmuştun. Ceren sana göz kırpıyor. “Statiği öğrendim” diyor. “Yük dağılımı. Bir yükü tek bir sütun taşımamalı. Çok romantik, değil mi?”', 'plan_ceren'],
      [N, 'Ceren başıyla içeriyi gösteriyor. Duvarlar fotoğraflarla dolu. İğneyle tutturulmuş, yüzlerce kare. Bir gelinin annesinin gözyaşı. Bir damadın çözülmüş ayakkabı bağı. Bir çocuk masanın altında uyuyor.'],
      [N, 'Ve bir duvar boş. Ortasında yalnızca bir kâğıt: “Otoportre.” Altında bir soru işareti. Soru işaretinin altına biri, Ceren’in el yazısıyla, küçük bir not eklemiş: “On iki gün.”'],
      [N, 'Kafede karada ilk kahveyi bir buluşma saymıştın. Ceren bunu hatırlıyor; seni görünce kaşını kaldırıp içeriye, Toprak’ın sırtına bakıyor. “Buluşmanın ikinci bölümü” diye fısıldıyor.', 'kahve_gercek'],
      [N, 'Kafede bir arkadaş kahvesi demiştin. Ceren bunu hatırlıyor; sana bir rulo bant uzatıyor. “Arkadaşlar asar” diyor. “Fotoğrafları.”', 'kahve_arkadas'],
      [N, 'Kafede üçünüz kuracaktınız bu sergiyi. Ceren sana bir rulo bant, bir de çerçeve uzatıyor. “Üçgenin bir köşesi eksikti” diyor. “Geldin.”', 'kahve_ceren'],
      [N, 'Toprak odanın ortasında, bir masanın üstüne eğilmiş. Önünde büyütülmüş fotoğraflar. Martı Hesabı’nın kareleri. Nikâh masası, vapur, iskele, yuva, çatı. Hepsini basmış, hepsini yan yana dizmiş.'],
      [N, 'Her karenin sol üst köşesine kırmızı kalemle bir halka çizmiş. Halkaların içinde aynı ince çizgi. Altı kare, altı halka, altı çizgi. Bir imza koleksiyonu gibi.'],
      ['toprak', 'Gel. Bir şey buldum. Ya da bir şey beni buldu. Çatı gecesinin karesi. Aşağıdan, sahil yolundan çekilmiş. Bu köşeye bak. Otobüs durağının camı.'],
      [N, 'Büyüteci sana uzatıyor. Fotoğrafın sağ alt köşesinde bir otobüs durağı. Durağın cam panosu karanlık. Camın içinde, çok soluk, bir yansıma. Çekenin yansıması.'],
      [N, 'Durağın üstündeki tabelada bir otobüs numarası okunuyor. Gece yarısına doğru o duraktan geçen son otobüs. Biri fotoğrafı çekip o otobüse binmiş olabilir. Ya da yürüyüp gitmiş.'],
      [N, 'Büyüteç yaklaşınca yansıma büyüyor ama netleşmiyor. Bir siluet. Kısa boylu. Bir el, bir telefon. Ve boynun hizasında, sokak lambasını yakalayan ince, parlak bir çizgi. Bir zincir.'],
      [N, 'Bir zincir. Boyundan sarkan, ucunda bir şey olan. Bir gözlük zinciri. Saadet Hanım’ın gözlüğü boynunda zincirde. Şükran Hanım’ınki de.'],
      [N, 'Ceren arkandan bakıyor. “Bu şehirde zincirli gözlük takan kaç kadın var?” diye soruyor. “Yüz bin? İki yüz bin?” Ama sesi alay etmiyor. Bir şey düşünüyor.'],
      [N, 'Toprak büyüteci bırakıyor. Yansımaya bir parmağıyla dokunuyor; çekenin yerine. “Ben buldum” diyor. “Ama ne yapacağını sen söyle. Sen dedektifsin. Teyzen öyle demiş.” Ne yapacaksın?']],
      ipucu: 'Bir yansıma bir yüz değildir. Ama iki yüzden birine işaret edebilir. Onu nasıl tuttuğun, gizemin ucunu kimin tutacağını belirleyecek.',
      choices: [
        { t: 'Büyüteci al, yansımaya bir daha, uzun uzun bak', to: 'r3', set: 'yansima_bak', delil: 'gozluk' },
        { t: '“Bunu bir daha bas Toprak. Daha büyük. Daha karanlık. Ben de geleyim.”', to: 'r3', set: 'yansima_toprak', delil: 'gozluk', guven: { toprak: +1 } },
        { t: 'Fotoğrafı ters çevir: “Bunu kimse görmesin. Henüz.”', to: 'r3', set: 'yansima_sakla', guven: { deniz: +1 } }] },

    r3: { set: 'kuzguncuk_oda', on: ['toprak'], lines: [
      [N, 'Büyüteci alıp yansımaya bakıyorsun. Kısa boylu. Omuzları dar. Bir eli telefonda, öbür eli göğsünde bir şeyi tutuyor. Katlanmış bir şeyi. Ama netlik o kadar değil. Zincir parlıyor. O kadar.', 'yansima_bak'],
      [N, 'Toprak başını sallıyor. “Daha büyük, daha karanlık” diye tekrarlıyor; bir tarif gibi. Fotoğrafı alıp merdivenin altındaki küçük kapıya yürüyor. Kapının üstünde kırmızı bir ampul. “Gel.”', 'yansima_toprak'],
      [N, 'Fotoğrafı ters çeviriyorsun. Toprak bir an itiraz edecek gibi oluyor, sonra vazgeçiyor. “Henüz” diye tekrarlıyor. “Fotoğrafçılar bu kelimeyi sever. Her şey henüz çekilmemiştir.”', 'yansima_sakla'],
      [N, 'Karanlık oda. Merdivenin altında, bir dolap kadar küçük. Kırmızı ampul yanıyor ve her şey kırmızı. Toprak’ın elleri, senin ellerin, havada asılı ıslak kâğıtlar, Toprak’ın yüzü.'],
      [N, 'Kapı kapanınca dünya kayboluyor. Sokağın sesi, radyonun sesi, Ceren’in bant sesi. Kalıyor yalnızca bir musluğun damlaması ve Toprak’ın nefesi. Bir fotoğrafçı bu odada kaç yıl geçirmiş olabilir?'],
      [N, 'Kimyasalların keskin kokusu. Leğenlerde sıvı. Toprak bir kâğıdı sıvının içine bırakıyor ve kâğıt yavaşça bir şeye dönüşüyor. Önce gri, sonra gölgeler, sonra bir yüz.'],
      ['toprak', 'Babam derdi ki fotoğraf iki kere çekilir. Bir kere makinede, bir kere burada. Makinede ne gördüğünü çekersin. Burada ne hissettiğini.'],
      [N, 'Bir yüz değil. Bir duvar. Boş bir duvar. Toprak’ın stüdyosunun boş duvarı. “Otoportre” yazan kâğıt. Toprak onu çekmiş. Kendini değil, kendi yokluğunu.'],
      ['toprak', 'Dün gece denedim. Makineyi zamanlayıcıya kurdum. On saniye. Duvarın önüne geçtim. Dokuzuncu saniyede kadrajdan çıktım. Çıktığımı fark etmedim bile. Bacaklarım kendi kendine.'],
      [N, 'Kâğıdı leğenden alıp bir mandalla ipe asıyor. Boş duvar damlıyor. Kırmızı ışıkta damlalar siyah. Odanın içinde ikinizden başka bir de bu boş duvar var.'],
      [N, 'Oda dar. Toprak dönünce omzun omzuna değiyor. Çekilmiyor. Sen de çekilmiyorsun. Kırmızı ışıkta onun yüzü bir fotoğraf gibi; banyo edilmeyi bekleyen.'],
      [N, 'Limon kolonyasının kokusu kimyasalların arasından sızıyor. Toprak’ın nefesi bir an duruyor; bir pozlamanın süresi kadar. Sonra devam ediyor. İkiniz de musluğun damlamasını sayıyorsunuz.'],
      [N, 'Kafede birlikte girelim kadraja demiştin. Toprak bunu unutmamış. İpte asılı boş duvarın yanında bir mandal daha boş bekliyor; iki kişilik bir yer.', 'sergi_kendin'],
      [N, 'Kafede o duvar seni bekliyor demiştin. Toprak boş duvara bakıyor. “Bekliyor” diyor. “Ben de onu bekliyorum. Birimiz yanılıyoruz.”', 'sergi_evet'],
      [N, 'Kafede duvar boş kalsın demiştin. Toprak ipteki boş duvara bakıyor. “Belki haklıydın” diyor. “Ama galeri haklı olmanı istemiyor.”', 'sergi_sus'],
      [N, 'Masada eski makine duruyor. Babasının makinesi. Kayışında “Kemeraltı, 1987.” Zamanlayıcı kolu yukarıda. Toprak makineye bakıyor, sonra sana.'],
      ['toprak', 'Bir kez daha deneyeceğim. Şimdi. Burada. Kırmızı ışıkta. Film hassas, ışık az; çıkar mı bilmiyorum. Ama denemem lazım. Sen ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçıyı kadraja sokmanın üç yolu var: deklanşöre sen basarsın, onunla birlikte girersin ya da onu kendi karanlığıyla baş başa bırakırsın.',
      choices: [
        { t: 'Makineyi al: “Sen dur. Ben basarım. Kaçarsan seni de çekerim.”', to: 'r3b', set: 'deklansor_sen', guven: { toprak: +1 } },
        { t: 'Zamanlayıcıyı kur, onun yanına geç: “On saniye. Birlikte duralım.”', to: 'r3b', set: 'kadraja_gir', guven: { toprak: +2, deniz: -1 }, toast: 'Toprak kıpırdamadı. On saniye boyunca.' },
        { t: 'Kapıyı arala: “Bunu yalnız yapman lazım. Dışarıdayım.”', to: 'r3b', set: 'karanlikta_kal', guven: { nermin: +1 } }] },

    r3b: { set: 'kuzguncuk_oda', on: ['toprak'], lines: [
      [N, 'Makineyi alıyorsun. Toprak duvarın önünde duruyor. Kırmızı ışıkta. Kolları iki yanında, ne yapacağını bilmiyor. Deklanşöre basıyorsun. Bir tık. Toprak kaçmıyor. Gözlerini bile kırpmıyor.', 'deklansor_sen'],
      [N, '“Kaçmadım” diyor. Şaşkın. Sesi bir çocuğun sesi gibi; ilk kez bisiklete binip düşmemiş bir çocuğun. “Kaçmadım, çünkü makinenin arkasında sen vardın.”', 'deklansor_sen'],
      [N, 'Zamanlayıcıyı kuruyorsun. On. Yanına geçiyorsun. Dokuz. Omzun omzunda. Sekiz. Toprak nefesini tutuyor. Yedi. Bacakları kıpırdıyor. Altı. Elini tutuyorsun. Beş. Kıpırdamıyor artık.', 'kadraja_gir'],
      [N, 'Dört, üç, iki, bir. Tık. Toprak hâlâ orada. Elin hâlâ elinde. İkiniz de kırmızı ışığın içinde, bir kâğıdın üstünde, sonsuza kadar. Toprak gülmeye başlıyor; sessizce, omuzları sarsılarak.', 'kadraja_gir'],
      [N, 'Kapıyı aralayıp çıkıyorsun. Kapının önünde, merdivenin dibinde oturup bekliyorsun. İçeriden hiçbir ses gelmiyor. Bir dakika. İki. Sonra bir tık. Sonra bir sessizlik. Sonra Toprak’ın gülüşü.', 'karanlikta_kal'],
      [N, 'Toprak kapıyı açıp çıkıyor. Elinde makine. “Kaçmadım” diyor. “Çünkü kaçacak yer yoktu. Kapının önünde sen vardın.”', 'karanlikta_kal'],
      [N, 'Fötrü masanın üstünde. Ters. Astarındaki kâğıt kırmızı ışıkta görünüyor. Babasının eğik el yazısı. Toprak fötrü alıyor, kâğıda bakıyor; bir an sonra fötrü sana uzatıyor.'],
      ['toprak', 'Babamın öğüdü. Adada okurum demiştim. Bugün değil demiştim. Bugün. Ama ben okumayacağım. Sesli okursam ağlarım. Fotoğrafçılar ağlamaz, mercek buğulanır.'],
      [N, 'Kâğıdın kenarı sararmış. Bir köşesinde bir parmak izi var; kimyasal bir leke, kahverengi. Babasının parmağı. Ya da Toprak’ın, yıllar önce, ilk okuduğu gün.'],
      [N, 'Fötr elinde. Kâğıt astarın içinde, iğneyle tutturulmuş. Babasının ölümünden beri orada olmalı. Belki daha önceden. Toprak gözlerini leğendeki sıvıya dikmiş. Okuyacak mısın?']],
      ipucu: 'Bir babanın öğüdü bir oğlun en eski fotoğrafıdır. Onu okumak, sormak ya da yerinde bırakmak; hepsi Toprak’a başka bir şey söyler.',
      choices: [
        { t: 'Kâğıdı yüksek sesle oku', to: 'r4', set: 'ogut_oku', guven: { toprak: +1 } },
        { t: '“Ne yazıyor, Toprak? Senin ağzından duymak isterim.”', to: 'r4', set: 'ogut_sor', guven: { toprak: +1 } },
        { t: 'Fötrü kapatıp başına koy: “Babanın sözü başının üstünde kalsın.”', to: 'r4', set: 'ogut_birak', guven: { nermin: +1 } }] },

    r4: { set: 'kuzguncuk_oda', on: ['toprak', 'deniz'], lines: [
      [N, 'Okuyorsun: “Oğlum. Kadraja bak. Ama kadrajda kalma. Arada bir makineyi indir ve kimin sana baktığına bak. Annene böyle baktım. Kırk yıl. Bir kere bile çekmedim onu. Hep gördüm.” Toprak gözlerini kapatıyor.', 'ogut_oku'],
      [N, 'Toprak gözlerini açmadan söylüyor, ezbere: “Kadraja bak ama kadrajda kalma. Arada bir makineyi indir ve kimin sana baktığına bak.” Sesi titremiyor. Mercek buğulanmıyor. Ama bir şey buğulanıyor.', 'ogut_sor'],
      [N, 'Fötrü başına koyuyorsun. Kocaman; kulaklarına kadar iniyor. Toprak gülüyor. Fötrü başından alıp kendi başına koyuyor. “Başımın üstünde” diyor. “Yirmi yıldır orada zaten. Hiç fark etmemişim.”', 'ogut_birak'],
      [N, 'Stüdyonun kapısı çalınıyor. İki kez, aralıklı, kibarca. Bir haritacının kapı çalışı. Toprak bunu bilmiyor; sen biliyorsun.'],
      [N, 'Deniz eşikte. Gri kazak, elinde rulo yapılmış büyük bir kâğıt. Toprak’ın stüdyosunu daha önce hiç görmemiş. İçeri bakıyor; duvarlara, yüzlere, boş duvara. Sonra sana.'],
      ['deniz', 'Ceren söyledi burada olduğunu. Yani Toprak’ın burada olduğunu. Yani ikinizin. Neyse. Ben Toprak’a geldim.'],
      [N, 'Kâğıdı masanın üstüne açıyor. Bir harita. Elle çizilmiş, ince kurşun kalemle. İzmir. Kemeraltı. Daracık sokaklar, pasajlar, hanlar. Bir pasajın içinde küçük bir kare ve bir yıldız.'],
      ['deniz', 'Kemeraltı’nın tapu kayıtlarına baktım. Babanın stüdyosunun olduğu pasaj. Bina eski bir han. Koruma altında. Ev sahibi dükkânı başka bir şeye çeviremez. Satmak zorunda. Fiyat düşer. Bir sergi yeter belki.'],
      [N, 'Toprak haritaya bakıyor. Uzun. Parmağı yıldızın üstünde. Sonra Deniz’e bakıyor. İki adam, bir masanın iki yanında. Biri kadrajın, biri haritanın adamı.'],
      [N, 'Haritanın kenarına Deniz kurşun kalemle küçük notlar düşmüş: “Burada simitçi var.” “Bu pasajın çatısı akıyor.” “Bu köşede bir saatçi, babanı tanıyor olabilir.” Bir haritacının yazdığı bir mektup gibi.'],
      ['toprak', 'Bunu neden yaptın?'],
      [N, 'Toprak’ın sesi düz. Bir ışığı tarif eder gibi değil bu sefer. Bir sorunun cevabını gerçekten bilmeyen birinin sesi. Fötrünün kenarını parmaklarının arasında çeviriyor.'],
      ['deniz', 'Bilmiyorum. Bir haritacı başka ne yapar? Biri kaybolmak üzereyse ona yolu gösterir. Sonra yoluna gider.'],
      [N, 'Sonra yoluna gider. Deniz bunu söylerken masanın kenarındaki gemi kartına bakmıyor ama cebinde bir şey hışırdıyor. Pusula. Bir hafta süre. Bunu üçünüz de biliyorsunuz.'],
      ['toprak', 'Sen de gidiyor musun? Gemiyle?'],
      ['deniz', 'Bilmiyorum. Henüz. Haritacılar da her şeyi bilmez. Sadece nerede olduklarını bilirler. Şu an buradayım. Senin stüdyonda. Tuhaf bir yer.'],
      [N, 'Çatıda Toprak Deniz’in bileğini tutmuştu. Düşmesin diye. Deniz bunu fark etmemişti o gece. Şimdi fark ettiğini gösteriyor; harita bir teşekkür.', 'cati_toprak'],
      [N, 'Çatıya Deniz’le çıkmıştın. Toprak aşağıda kalmıştı. Ama son anda o da yukarı çıkmış, Deniz’in bileğini tutmuştu. Deniz bunu sonradan öğrendi. Bu harita o bileğin karşılığı.', 'cati_deniz'],
      [N, 'Çatıya yalnız çıkmıştın. İkisi de aşağıdan sana yol tarif etmişti; aynı anda, iki ayrı yön. Şimdi ikisi aynı haritanın üstüne eğilmiş, aynı yöne bakıyor.', 'cati_yalniz'],
      [N, 'Toprak elini uzatıyor. Deniz sıkıyor. Bir an. Sonra ikisi birden sana bakıyor; aynı anda. Bir ay önce bunu hiç yapamıyorlardı. Ne yapacaksın?']],
      ipucu: 'İki rakip bir masada el sıkıştı. Senin bir sonraki hamlen bu masayı ya genişletecek ya da birinin tarafında bir kapı açacak.',
      choices: [
        { t: 'Masaya bir sandalye daha çek, oturun: “Bu haritayı üçümüz okuyalım.”', to: 'r5', set: 'harita_masa', guven: { deniz: +1, toprak: +1 } },
        { t: 'Deniz’i kapıya kadar geçir: “Bunu yaptığın için teşekkür ederim.”', to: 'r5', set: 'harita_kapi', guven: { deniz: +1 } },
        { t: 'Haritayı rulo yap, Toprak’a ver: “Senin yolun. Deniz çizdi, sen yürüyeceksin.”', to: 'r5', set: 'harita_sen', guven: { toprak: +1 } }] },

    r5: { set: 'kuzguncuk', mood: 'gece', on: ['sukran'], lines: [
      [N, 'Masaya bir sandalye çekiyorsun. Üçünüz haritanın üstüne eğiliyorsunuz. Deniz pasajların adlarını okuyor, Toprak her birinin içindeki dükkânları hatırlıyor. Bir saat geçiyor. Ceren kapıdan bakıp sessizce çekiliyor.', 'harita_masa'],
      [N, 'Deniz’i kapıya kadar geçiriyorsun. Eşikte duruyor. “Teşekkür” diyor, “bir haritacıya söylenen en tuhaf şey. Biz yolu gösteririz, kimse teşekkür etmez. Varırlar, unuturlar.” Gülüyor. Gidiyor. Bir kez dönüp bakıyor.', 'harita_kapi'],
      [N, 'Haritayı rulo yapıp Toprak’a veriyorsun. Toprak onu fötrünün yanına, masanın en güvenli köşesine koyuyor. Deniz bunu görüyor ve başını sallıyor; bir sınırı onaylar gibi.', 'harita_sen'],
      [N, 'Akşam. Kuzguncuk’un sokak lambaları yanıyor. Ahşap evlerin pencereleri sarı. Bir yerden kızarmış balık kokusu, bir yerden bir piyano. Stüdyodan çıkıp yokuştan aşağı yürüyorsun.'],
      [N, 'Cebinde çatıda bulduğun kuğu duruyor. Bir haftadır kurumuş, kenarları sertleşmiş. Ara sıra çıkarıp bakıyorsun; boyun kıvrımı, gaga, katların sırası. Bir kuğu bir el yazısı gibidir; Saadet Hanım öyle demişti.'],
      [N, 'Köşedeki bakkalın önünde bir sandalye. Sandalyede açık yeşil bir şemsiye, kapalı, dizlere yaslanmış. Sahibi bir çay bardağını iki eliyle tutuyor. Şükran Hanım.'],
      [N, 'Melis yok yanında. Yeğensiz bir Şükran Hanım; bir çöpçatan için silahsız bir asker gibi. Ama yüzünde yenilmiş birinin ifadesi yok. Bir satranççının, rakibinin hamlesini beklerkenki sabrı var.'],
      [N, 'Seni görünce bardağı kaldırıyor; bir selam gibi. Boynunda zincir. Gözlük zincirin ucunda sallanıyor. Sokak lambası zinciri yakalıyor; ince, parlak bir çizgi.'],
      ['sukran', 'Otur yavrum. Bakkal benim eski bir müşterim. Kızını everdim. Bu sandalye bana ayrılmıştır, çay da bedava.'],
      [N, 'Yanındaki taburede oturuyorsun. Şükran Hanım’ın zincirine bakıyorsun. Yansımadaki zincire. Gözünün önünde, bir otobüs durağının camında, kısa boylu bir siluet.'],
      ['sukran', 'Zincirime bakıyorsun. Bakma. İnci bunlar. Yansıma yapmaz. İnci ışığı yutar, geri vermez. Çatı gecesi fotoğrafındaki zincir metal. Ben metali takmam. Boynumu karartır.'],
      [N, 'Ağzın açık kalıyor. Yansımayı nasıl biliyor? Şükran Hanım çayından bir yudum alıyor; acelesi yok. Kırk yıllık bir çöpçatanın acelesi olmaz.'],
      ['sukran', 'Ben de baktım o fotoğraflara yavrum. Herkes gibi. Ama ben herkes gibi bakmam. Ben bir çifte bakarken kimin onları izlediğine bakarım. Bu benim işim.'],
      ['sukran', 'Biliyorum kim olduğunu. Yaklaşık. Yüzde doksan. Kalan yüzde on bir yanlış masa ihtimali. Söylemeyeceğim. Bahis bitmeden olmaz.'],
      [N, 'Bakkal içeriden bir çay daha getiriyor. Şükran Hanım almıyor; sana uzatıyor. Çay tavşan kanı, ince belli bardakta. Bakkal sana göz kırpıyor. “Şükran Hanım kimseye çay ısmarlamaz” diyor. “Sen bir şeysin demek.”'],
      [N, 'Adada bahsi kabul etmiştin. Şükran Hanım bunu biliyor. “Senin teyzen kazanmak istiyorsa” diyor, “kendi fotoğrafçısını kendi bulsun.”', 'bahis_kabul'],
      [N, 'Adada bahse karşı çıkmıştın. Şükran Hanım bunu da biliyor. “Sen bahis sevmiyorsun” diyor. “Ama bahis seni seviyor. Bak, hâlâ ortasındasın.”', 'bahis_karsi'],
      [N, 'Adada Toprak’ı neden seçtiğini anlatmıştı. Şimdi Toprak’ın stüdyosundan geldiğini görüyor. “Gördün mü” diyor. “Doğru masa.”', 'sukran_dinle'],
      [N, 'Masa 12’nin hikâyesini teyzene anlatıp anlatmadığını soruyor. Anlatmadıysan bile soruyor. “Ne dedi?” Gözleri bir an çocuk gözü gibi. Kırk yıllık bir rakibin değil.', 'sukran_hikaye'],
      [N, 'Bakkalın vitrinindeki radyoda bir şarkı başlıyor. Şükran Hanım çayını bitiriyor ve bardağı tabağına koyuyor. “Bir ipucu vereyim” diyor. “Bedava, çay gibi. Kuğulara dikkat et.” Ne diyeceksin?']],
      ipucu: 'Rakip çöpçatan bir ipucu verdi ve bir kapı kapattı. Onu zorlayabilirsin, pazarlık edebilirsin ya da ipucuyla yetinirsin.',
      choices: [
        { t: '“Kuğular mı? Saadet Hanım mı, Şükran Hanım?”', to: 'r6', set: 'sukran_sor', toast: 'Şükran Hanım gülümsedi. Hiçbir şey söylemedi.' },
        { t: '“Bahsi bitirelim. Defterler kapansın. Sonra söylersiniz.”', to: 'r6', set: 'sukran_bahis', guven: { nermin: -1, toprak: +1 } },
        { t: 'Kalk, teşekkür et ve yokuştan in. İpucu yeter.', to: 'r6', set: 'sukran_git', guven: { nermin: +1 } }] },

    r6: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Şükran Hanım gülümsüyor. Hiçbir şey söylemiyor. Şemsiyesini alıp kalkıyor. Giderken omzunun üstünden sesleniyor: “Ben söylemedim. Sen söyledin. Not et.”', 'sukran_sor'],
      [N, 'Şükran Hanım bir an sana bakıyor. “Kırk yıllık bahis bu yavrum” diyor. “Bir gecede kapanmaz.” Ama yeşil defterini çantasından çıkarıp kapağını bir kez okşuyor. Kapağın köşesi yıpranmış; çok tutulmuş.', 'sukran_bahis'],
      [N, 'Teşekkür edip kalkıyorsun. Şükran Hanım arkandan bir şey söylemiyor. Yokuşun dibine geldiğinde dönüp bakıyorsun; bakkalın önündeki sandalye boş. Şemsiye de yok.', 'sukran_git'],
      [N, 'Gece. Teyzenin dairesi. Kapı aralık. İçeride ışık yanmıyor; yalnızca televizyonun mavi ışığı, sessiz. Teyzen koltukta, bacakları altında, elinde telefon.'],
      [N, 'Masa 7 Kulübü’nün masası hâlâ salonda. Uzatmaları toplanmamış. On dört sandalye, on dört tabak yeri, ortada kurumuş bir kalp aranjmanı. Teyzen bir haftadır bu masayı toplamamış.'],
      [N, 'Ezgi’nin ve Bora’nın fotoğrafları duvarda. Rahmetli eniştenin fotoğrafı büfenin üstünde. Masa 12. Fotoğrafın önüne bir peçete kuğu bırakılmış. Yamuk boyunlu, sonradan düzeltilmiş bir kuğu.'],
      [N, 'Teyzen seni görünce ekranı sana çeviriyor. Bir şey söylemiyor. Bir şey söyleyemiyor.'],
      [N, 'Aile grubu. Martı Hesabı. Bir fotoğraf. Evlendirme dairesi, bu sabah. Bir masa. Bir sandalye. Teyzen ve Hilmi Bey. Hilmi Bey’in eli teyzenin elinin üstünde; formun üstünde, kalemin yanında.'],
      [N, 'Sol üst köşede ince, beyaz, çapraz bir çizgi. Altında bir cümle: “Yanlış masa. Doğru zaman.”'],
      [N, 'Fotoğrafın altında üç yüz yorum. Halalar kalp atmış. Dayılar “Hayırlı olsun” yazmış. Komşular, kuzenler, garson. Biri “Nermin Teyze’ye de mi masa kuruldu?” diye sormuş. Ceren bir çiçek bırakmış.'],
      [N, 'Teyzen sandalyeyi çekmiştin dairede. Fotoğrafta o sandalye. Teyzenin oturduğu yer. Kadrajın tam ortasında.', 'sandalye_cek'],
      [N, 'Teyzenin avucunda sıkıştırdığı sıra numarası fotoğrafta da var. Masanın kenarında, buruşuk: 12. Kim gördüyse onu da kadraja almış.', 'sira_numara'],
      [N, 'Teyzenin eline kalemi sen vermiştin. Fotoğrafta o kalem. Hilmi Bey’in eli kalemin hemen yanında. Formda teyzenin süslü harfleriyle: “Sonbahar. Solda.”', 'kalem_ver'],
      ['nermin', 'Kırk yıl. Kırk yıl ben herkesin fotoğrafını o gruba attım. Kim kiminle el ele, kim kiminle dans etti, kim kime baktı. Hepsini ben attım. İlk kez benimki atıldı.'],
      ['nermin', 'Şimdi anlıyorum yavrum. Kına gecesinde perde açıldığında sen ne hissettin. Ben o gün çok sevinmiştim. Ne ayıp. Ne büyük ayıp.'],
      [N, 'Teyzen telefonu ters çeviriyor. Ekran halıya bakıyor. Sonra yeniden çeviriyor. Sonra yeniden. Kırk yıldır her mesajı ilk okuyan kadın, şimdi tek bir fotoğrafı okumaktan korkuyor.'],
      ['nermin', 'Ezgi aradı. Açmadım. Saadet Hanım aradı. Açmadım. Şükran bile aradı. Kırk yıldır ilk kez. Açmadım. Hilmi Bey aramadı. Hilmi Bey aramadı yavrum.'],
      [N, 'Teyzen telefonu bırakıyor. Çantasından bordo defteri çıkarıyor. Kırk yıllık, üç kuşak. Bir kurdele de çıkarıyor; kırmızı, saten. Defterin çevresine iki kez dolayıp sıkı bir fiyonk atıyor.'],
      [N, 'Kurdele düğünden kalma. Ezgi’nin buketinin kurdelesi. Teyzen onu düğünün ertesi günü çöpten çıkarıp ütülemiş olmalı. Kırk yıllık bir defteri bir gecelik bir kurdeleyle bağlıyor.'],
      [N, 'Deniz’in boş peçetesini çantana koymuştun bu sabah. Teyzen fiyonku atarken o peçete aklına geliyor; bazı şeyler kapalı durmayı bekler.', 'taslak_bekle'],
      ['nermin', 'Bitti. Defter kapandı. Kimseyi kimseyle oturtmuyorum artık. Yüzük töreni de iptal. Şükran kazandı. Bahsi o alsın. Defterini de alsın. Ben karışmam. Bu sefer gerçekten.'],
      [N, 'Defteri sana uzatıyor. Fiyonklu, ağır, kırk yıllık. Elleri titriyor. İlk kez teyzenin ellerinin titrediğini görüyorsun. Defteri alacak mısın?']],
      ipucu: 'Teyzen kırk yıllık defterini sana uzatıyor. Onu almak, geri vermek ya da açmak; her biri onun masasını başka türlü kurar.',
      choices: [
        { t: 'Defteri al, göğsüne bastır: “Ben saklarım teyze. Sen isteyene kadar.”', to: 'r7', set: 'defter_al', guven: { nermin: +1 } },
        { t: 'Defteri teyzenin kucağına geri koy: “Bu senin. Kapalı da olsa senin.”', to: 'r7', set: 'defter_geri', guven: { nermin: +1 } },
        { t: 'Fiyonku çöz: “Kapatma teyze. Son sayfayı birlikte yazalım.”', to: 'r7', set: 'defter_ac2', guven: { deniz: +1 }, toast: 'Nermin Teyze kurdelenin ucunu tuttu. Bırakmadı.' }] },

    r7: { set: 'apartman', son: true, on: ['nermin'], lines: [
      [N, 'Defteri alıyorsun. Göğsüne bastırıyorsun. Teyzen başını sallıyor. Bir kere. Sonra yüzünü televizyonun mavi ışığına çeviriyor; ağladığını görmeyesin diye. Görüyorsun.', 'defter_al'],
      [N, 'Defteri kucağına geri koyuyorsun. Teyzen ona bakıyor; kapalı, fiyonklu. Ellerini üstüne koyuyor. “Benim” diyor. “Kapalı da olsa.” Ama fiyonku çözmüyor.', 'defter_geri'],
      [N, 'Fiyonkun ucunu çekiyorsun. Teyzen kurdelenin öbür ucunu tutuyor. Bırakmıyor. Kurdele ikinizin arasında gergin. Bir halat gibi. Kimse çekmiyor, kimse bırakmıyor.', 'defter_ac2'],
      [N, 'Telefonun titriyor. Bir mesaj. Deniz. Saat dokuz. Bir fotoğraf. Peçeteden katlanmış bir martı. Kanatları açık. Ama bu sefer gagası boş değil. Gagasına küçük bir kâğıt parçası iliştirilmiş.'],
      [N, 'Kâğıt parçasında Deniz’in haritacı harfleriyle tek kelime: “Henüz.”'],
      [N, 'Henüz. Toprak’ın bu sabah söylediği kelime. Fotoğrafçıların sevdiği kelime. Deniz onu bilmeden yazmış. Ya da bilerek. Bu şehirde artık kimin neyi bildiğini kimse bilmiyor.', 'yansima_sakla'],
      [N, 'Henüz. Bir haritacının en sevmediği kelime. Deniz onu bir martının gagasına iliştirmiş; bir sözün yerine. Bir sözü geri almak yerine.', '!yansima_sakla'],
      [N, 'Bir mesaj daha. Toprak. Bir fotoğraf. Karanlık odanın ipi. İpte iki kâğıt asılı. Biri boş duvar. Öbürü siyah; hiçbir şey görünmüyor. Kırmızı ışıkta çekilmiş bir kare. Banyo edilmiş ama karanlık.'],
      [N, 'Altında: “Çıkmadı. Işık azdı. Ama ben oradaydım. Bu bir başlangıç.”'],
      [N, 'Bir mesaj daha. Ezgi. “Annemin yanında mısın? Annem telefonu açmıyor. Annem hayatında ilk kez telefonu açmıyor.”'],
      [N, 'Ezgi’ye cevap yazıyorsun: “Yanındayım.” Bir saniye sonra Ezgi’den: “Bora da yanımda. Bulaşık yıkıyoruz. Taksit.” Bir saniye sonra: “Annem iyi mi?” Teyzene bakıyorsun. Cevap yazamıyorsun.', 'ezgi_affet'],
      [N, 'Ezgi’ye cevap yazıyorsun: “Yanındayım.” Ezgi hemen yazıyor: “Geliyorum.” Sonra: “Bora da geliyor. Ayrı arabalarla. Henüz.”', '!ezgi_affet'],
      [N, 'Teyzen koltukta. Gözleri kapalı. Elleri kucağında, boş. Ya da defterin üstünde. Büfenin üstünde eniştenin fotoğrafı; önünde Hilmi Bey’in kuğusu.'],
      [N, 'Dışarıda bir vapur düdüğü. Akşamın son vapurlarından biri. Teyzenin penceresinden Boğaz görünmüyor ama düdük duyuluyor. Teyzen düdüğü duyunca gözlerini açıyor, sonra yine kapatıyor.'],
      [N, 'Televizyonun mavi ışığında kuğunun gölgesi duvara düşüyor. Büyük, uzun boyunlu. Bir an duvarda bir martıya dönüşüyor. Sonra yeniden kuğu.'],
      [N, 'Ve bir mesaj daha. Aile grubu. Martı Hesabı. Bu sefer fotoğraf yok. Yalnızca bir cümle.'],
      [N, '“Nermin Hanım, özür dilerim. Bu fotoğrafı atmamalıydım. Yarın akşam dokuzda gazinonun iskelesinde olacağım. Yalnız gelin.”'],
      [N, 'Mesajın altında hiçbir kalp yok. Grubun iki yüz on dört kişisi ilk kez susuyor. Bir dakika, iki dakika. Sonra bir hala yazıyor: “Kim bu?” Kimse cevap vermiyor.'],
      [N, 'Teyzen gözlerini açıyor. Telefonuna bakıyor. Sonra sana. Kırk yıllık bir çöpçatanın gözleri; ilk kez bir masaya davet edilmiş. Gidecek mi?']],
      gelecek: 'Gelecek bölüm: İskele. Nermin Teyze akşam dokuzda gazinonun iskelesinde Martı Hesabı’nı bekliyor. Deniz’in masasında imzasız bir gemi sözleşmesi, Bora’nın cebinde yeni bir iş, Ezgi’nin aklında bir yüzük.' }
  }
};
