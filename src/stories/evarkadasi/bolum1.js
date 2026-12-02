import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 1: "Yeni Anahtar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// {ad} Kadıköy Yeldeğirmeni'nde Lale Apartmanı'nın üçüncü katına, Ece'nin yanına taşınır. Yan dairede Umut, ev sahibi Nevzat Bey,
// kafede Ege, telefonda annen. Annenin vişne reçeli dolaptan kaybolur; gece dörtte mutfakta biri vardır.
//
// Mekânlar: apartman (merdiven, sahanlık), ev (ev içi), kafe (Fincan, Moda), sokak (Kadıköy çarşı, gündüz 'bahce' ışığı).
// Ölçerler: ece (güven), umut, ege (kalp), nevzat (güven).
// Bu bölümün bayrakları (sonraki bölümler okur):
//   umut_saka / umut_tesekkur / duvar_sor     Umut'la ilk karşılaşma
//   sardunya / yazili / anahtar_sor           Nevzat Bey'e söz ya da soru (anahtar_sor: yedek anahtarlar)
//   kural_ekle / kural_kabul / kural_soru     Ece'nin buzdolabı kuralları
//   duvar_tik / duvar_inat / duvar_not        duvara vuran Umut'a cevap
//   ege_ortak / ege_ret / ege_sart            bitirme projesi ortaklığı
//   anne_durust / anne_yalan / anne_kacir     annene ev arkadaşını anlatış
//   recel_mesaj / recel_postit / etiket       reçel kaybolunca
//   saniye_eski / saniye_ece / saniye_canta   Saniye Teyze'ye soru
//   kapi_ac / umut_cagir / kayit              gece dörtteki ses (kayit: telefon kaydı açık)
// Delil: kavanoz (son düğümde).

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum1 = {
  start: 'a00',
  nodes: {
    a00: { set: 'apartman', mood: G, bolum: 'Bölüm 1 · Yeni Anahtar', on: [], lines: [
      [N, 'Kadıköy’de bir ev arkadaşı ilanına cevap yazan herkes şunu bilir: ilandaki fotoğraflar her zaman sabah ışığında çekilmiştir. Sen evi hiç akşam görmedin, ne yalan söyleyeyim, aklına da gelmedi.'],
      [N, 'Kamyonet Yeldeğirmeni’nde, dar bir sokağın tam ortasında duruyor ve şoför motoru kapatmaya hiç niyetli değil. “Burada beş dakikadan fazla duramam” diyor, “arkadan belediye otobüsü gelir, beni yer.”'],
      [N, 'Kutuları kaldırıma indiriyorsun: on iki kutu, bir valiz, sarı bir lamba ve katlanır bir sandalye. Dört yılın bütün özeti bu kadar; şoför son kutuyu indirirken lambanın abajurunu eziyor ve özür dilemeyi hiç düşünmüyor.'],
      [N, 'Kamyonet gidince eşyalarının ortasında, kaldırımda bir heykel gibi kalıyorsun. Karşı bakkalın önündeki iki adam tavlayı bırakıp seni izlemeye başlıyor; biri zarı havada tutuyor, sanki senin hikâyen daha ilginçmiş gibi.'],
      [N, 'Kapının üstündeki eski mermerde yarısı silinmiş harfler okunuyor: “Lale Apartmanı, 1958.” Lalelerden biri kırılmış, kırık yere de biri tükenmez kalemle yeni bir lale çizmiş; çizim taptaze.'],
      [N, 'Kapının yanında altı zilli bir panel var ve her biri ayrı bir hikâye anlatıyor. Birinin üstünde isim yok, ikincisinde “S. Erkan, terzi” yazıyor ama terzi kelimesi çizilmiş, beşincisinde ise yalnızca küçük bir kulaklık resmi var.'],
      [N, 'Altıncı zil senin; üstündeki kâğıt şeride bant yapıştırılıp “Ece” yazılmış. Bandın kenarı kalkmış ve altından eski bir ismin harfleri göz kırpıyor, ama ne kadar kısarsan kıs gözlerini, okuyamıyorsun.'],
      [N, 'Zile basıyorsun, ses yok, tabii ki. Ece sabah yazmıştı zaten: “Ben uyuyor olacağım, zil çalışmıyor. Anahtarı Nevzat Bey getirecek, üçte.” Saat iki buçuk, kutuların kaldırımda güneşleniyor.'],
      [N, 'Bakkal dükkânından çıkıp sana bir sandalye uzatıyor: “Otur, yorulma. Nevzat Bey hep geç gelir, ama simitle gelir.” Sonra sormadan içeri girip bir bardak çay getiriyor; Kadıköy’de hoş geldin böyle deniyor demek.'],
      [N, 'Çayını yudumlarken apartmanı süzüyorsun. Üçüncü katın balkonunda kırmızı, pembe ve beyaz çiçekli dört saksı var; hemen yanındaki balkonda ise yalnızca bir mikrofon standı ve kurumaya asılmış tek bir çorap duruyor, tek başına ve biraz hüzünlü.'],
      [N, 'Üçüncü katın penceresinde, perdenin arkasında bir gölge kıpırdıyor. Ece uyumuyor muydu? Gölge bir an seninle bakışıyor, sonra perde kapanıyor.'],
      [N, 'Saat üçü on geçiyor ve Nevzat Bey hâlâ ortada yok. Apartmanın kapısı katlanmış bir kâğıtla aralık tutulmuş; bir kutuyu kucaklayıp içeri giriyorsun, ilk basamağa ilk adımın.']],
      next: 'a0' },

    a0: { set: 'apartman', on: ['umut'], lines: [
      [N, 'Lale Apartmanı’nın merdiveni tam kırk iki basamak, bunu üçüncü kutuda öğreniyorsun. Çünkü üçüncü kutunun dibi, otuz dokuzuncu basamakta pes ediyor.'],
      [N, 'Önce bir tava düşüyor, ardından iki kitap, ardından da çoraplara sarılmış altı kavanoz, bir bando takımı gibi sırayla basamaklardan aşağı yuvarlanmaya başlıyor.'],
      [N, 'Kavanozların kapağında annenin el yazısı var: vişne, vişne, ayva, biber salçası, yine vişne. Birinin üstünde de kocaman harflerle, iki kez altı çizilmiş bir emir: “Bunu tek başına yeme.”'],
      [N, 'Merdiven boşluğu serin; duvarlar yeşile boyanmış ama yeşilin altından inatçı bir sarı sırıtıyor. Bir daireden kızarmış soğan kokusu, ötekinden cızırtılı bir radyo sesi geliyor.'],
      [N, 'Kavanozlardan biri ikinci kata doğru kaçarken eski, bağcığı çözük bir spor ayakkabı onu durduruyor. Ayakkabının sahibi eğilip kavanozu alıyor ve çorabını açmadan etiketi okuyor, sanki gizli bir belgeyi inceliyormuş gibi.'],
      [N, 'Boynunda kocaman bir kulaklık asılı, elindeki filede iki ekmek, bir paket çay ve bir yumak kablo var. Saçları dün akşamdan kalma; uyandığını kimse ona haber vermemiş belli ki.'],
      ['umut', 'Vişne. Tek başına yeme diyor. Kural koyan bir kavanoz. Saygı duydum.'],
      [N, 'Kavanozu sana uzatıyor ama bir an bırakmıyor, ikiniz aynı kavanoza tutunup kalıyorsunuz. Sonra bırakıp ötekileri toplamaya koyuluyor, her birinin çorabını tek tek düzelterek.'],
      ['umut', 'Altı numaraya mı taşınıyorsun? Ben beşteyim. Yan kapı. Aramızda bir duvar var. İnce bir duvar. Bunu ilk gün söylemem lazım, sonra ayıp oluyor.'],
      [N, 'Kutuyu üçüncü katın sahanlığına kadar birlikte taşıyorsunuz, o alttan, sen üstten. Her basamakta bir kavanoz şıngırdıyor ve her şıngırtıda ikiniz aynı anda donup kalıyorsunuz, bomba imha ekibi gibi.'],
      [N, 'Sahanlıkta beş ve altı numara karşı karşıya, aralarında bir metre var. Kapıların ortasında, duvarın dibinde sahipsiz bir saksı duruyor; içinde yalnızca toprak ve bir dondurma çubuğu.'],
      ['umut', 'O saksı kimsenin değil. Ben geldiğimde de buradaydı. Bir kere içine fesleğen ektim, biri kopardı. Bir kere nane ektim, biri kopardı. Şimdi dondurma çubuğu ektim. Bakalım.'],
      [N, 'Dondurma çubuğunun üstüne minicik harflerle yazılmış: “Lütfen koparmayın. Bu bir deney.” Kendini tutamayıp gülüyorsun, Umut da gülüşünü duyup bir an sana katılıyor.'],
      [N, 'Kapısının önünde paspas yok, ama kapıya bantla yapıştırılmış bir uyarı var: “Kayıt var. Lütfen zile basmayın, kapıyı tıklatın.” Zilin zaten çalışmadığı bir apartmanda bu ayrıca incelik.'],
      ['umut', 'Ben ses işi yapıyorum. Podcast kurgusu. İnsanlar konuşur, ben öksürüklerini keserim. Evde çalışıyorum. Yani gündüzleri ne yaptığını duyabilirim. Gece de.'],
      [N, 'Son kavanozu kutuya yerleştirip açılan dibi dizine dayıyor, öbür eliyle cebinden bir bant çıkarıyor. Ses teknisyenlerinin cebinde bant her zaman bulunurmuş; tıpkı annelerin çantasındaki kolonya gibi.'],
      [N, 'Bandı dişiyle yırtarken başını kaldırıyor; gözleri yorgun ama meraklı, kulaklığının kablosu boynuna bir kez dolanmış. Senden bir cümle bekliyor ve bu cümle, belli ki, kayda geçecek.']],
      ipucu: 'Bir duvarı paylaşacağın insana ilk cümle, o duvarın ne kadar ince olacağını belirler.',
      choices: [
        { t: '“O zaman şarkı söylediğimde alkışlamanı bekliyorum.”', to: 'a1', set: 'umut_saka', guven: { umut: +1 }, toast: 'Umut güldü. Bandı yanlış yere yapıştırdı.' },
        { t: '“Teşekkür ederim. Sessiz olmaya çalışırım.”', to: 'a1', set: 'umut_tesekkur' },
        { t: '“Ne kadar ince? Bir fısıltı geçer mi?”', to: 'a1', set: 'duvar_sor', guven: { umut: +1 } }] },

    a1: { set: 'ev', on: ['nevzat'], lines: [
      ['umut', 'Alkışlarım. Ama notaya göre. Yanlış notada duvara vururum.', 'umut_saka'],
      ['umut', 'Rica ederim. Ama sessiz olma. Sessiz evler tuhaf olur. İnsan kendi kalbini duyar.', 'umut_tesekkur'],
      ['umut', 'Fısıltı geçer. Kahkaha geçer. Telefonda yalan söylerken sesinin incelmesi bile geçer. Hoş geldin.', 'duvar_sor'],
      [N, 'Altı numaranın kapısı açık, eşikte Nevzat Bey bekliyor: gri yelek, cebinden sarkan bir anahtarlık, elinde bir kâğıt torba. Torbada simit var, çünkü taşınana simit getirilirmiş; bakkal yalan söylememiş.'],
      [N, 'Daire eski ama aydınlık; yüksek tavanların köşelerinde alçıdan yapraklar kıvrılıyor. Parke her adımda başka bir nota basıyor, salonun penceresinden de karşı apartmanın çamaşırları el sallıyor.'],
      [N, 'Balkonda dört saksı sardunya var: kırmızı, pembe ve neredeyse beyaz. Toprakları kuru, yaprak kenarları sararmış ama hâlâ çiçek açıyorlar; inatçı şeyler bu sardunyalar, ev sahiplerine benziyorlar galiba.'],
      ['nevzat', 'Bunlar Melahat’in. Rahmetli eşim. Otuz bir yıl bu evde oturduk. Sonra ben kızımın yanına, Kozyatağı’na taşındım. Sardunyaları götüremedim. Bu balkonu seviyorlar.'],
      [N, 'Nevzat Bey parmağını bir saksının toprağına değdirip kuruluğunu ölçüyor. Hiçbir şey söylemiyor, yalnızca parmağını yeleğine siliyor.'],
      [N, 'Salonun duvarında, bir zamanlar bir tablonun asılı olduğu yerde, daha açık renkli bir dikdörtgen kalmış ve çivisi hâlâ yerinde. Nevzat Bey o dikdörtgene bakmamak için büyük bir çaba harcıyor.'],
      [N, 'Pencerelerde eski ama tertemiz mavi kadife perdeler var; kenarlarında küçük, eşit, sabırlı el ilmekleri. Bir perdenin eteğine de minicik bir lale işlenmiş, apartmanın imzası gibi.'],
      ['nevzat', 'Perdeleri alt kattaki Saniye dikti. Kırk yıl oldu. Hâlâ sağlam. O zamanlar şeyler sağlam yapılırdı. Kiralar da insan gibiydi.'],
      [N, 'Banyonun kapısı gıcırdayarak açılıyor; içeride ayaklı, eski bir küvet var. Lavabodaki bardakta tek bir sarı diş fırçası duruyor, Ece’nin olmalı, yanında da bir fırçalık boş yer.'],
      [N, 'Koridorun sonunda iki kapı var. Biri senin odan, boş ve güneşli; öbürü kapalı ve kolunun üstüne bir havlu asılmış, sanki kolu saklamak istiyormuş gibi.'],
      ['nevzat', 'Ece kızımın odası. Uyuyordur. Gündüz uyur o. Bir buçuk yıldır burada. Kirasını hiç geciktirmedi. Ama hiç misafiri de olmadı. Hiç. Bir genç kız için tuhaf.'],
      [N, 'Kapalı kapının ardından tek bir ses gelmiyor, uyuyan birinin nefesi bile. Nevzat Bey de bir an kulak kabartıyor, sonra omuz silkip mutfağı gösteriyor.'],
      [N, 'Mutfaktaki buzdolabı eski, kocaman ve krem rengi; kapağında “Kuşadası 1998” yazılı bir mıknatıs var. Mıknatısın altında, A4 kâğıdına el yazısıyla yazılmış bir liste bekliyor.'],
      ['nevzat', 'Kira ayın beşinde. Elden. Ben bankaya inanmam, evladım. Gümrükte otuz yıl çalıştım; kâğıda inanırım, ele inanırım, ekrana inanmam.'],
      [N, 'Cebinde telefonu titriyor; ekrana bakıp yüzünü buruşturuyor ve kapatıyor. Telefon inatla yeniden titriyor, ekranda tek bir isim: “Tolga.”'],
      ['nevzat', 'Yeğenim. Emlakçı. Sözleşme yıl sonunda bitiyormuş, o zaman konuşurmuşuz, yeni rakamlar varmış. Rakamları o konuşur, ben konuşmam. Ben simit getiririm.'],
      [N, 'Simit torbasını tezgâha bırakıp anahtarlıktan iki anahtar çıkarıyor. Anahtarlıkta hâlâ bir orkestra kadar anahtar kalıyor ve onlardan biri kırmızı bir iple bağlanmış.'],
      [N, 'Tezgâhın üstündeki çekmeceyi açıyor; içinde Melahat Hanım’ın yazısıyla tutulmuş bir “Ev Defteri” var. Doğalgaz faturaları, bir börek tarifi ve uzun bir telefon listesi, yıllar öncesinden.'],
      ['nevzat', 'Bunu da Melahat tutardı. Ben atamadım. Siz de atmayın. Tarifler iyidir. İrmik helvasını deneyin. Ben deneyemedim. Yalnız insan helva yapmaz.'],
      [N, 'Defteri çekmeceye geri koyarken eli bir an kapağın üstünde kalıyor, sonra çekiyor. Ayağa kalkarken belinden eski bir menteşe sesi geliyor.'],
      [N, 'Kapıya yürüyüp eşikte duruyor ve balkona bir kez daha bakıyor. Ağzını açıp kapatıyor; bir şey isteyecek de istemekten utanıyor gibi.']],
      ipucu: 'Yaşlı bir adamın gözünün balkonda kalması bir şey ister. Kâğıda inanan birine kâğıt sormak da bir şeydir.',
      choices: [
        { t: '“Sardunyaları ben sularım, Nevzat Bey. Söz.”', to: 'a2', set: 'sardunya', guven: { nevzat: +1 }, toast: 'Nevzat Bey’in bıyığı kıpırdadı.' },
        { t: '“Yeni rakamları yazılı alabilir miyim? Ben de kâğıda inanırım.”', to: 'a2', set: 'yazili' },
        { t: '“Bu evin başka kimde anahtarı var?”', to: 'a2', set: 'anahtar_sor' }] },

    a2: { set: 'ev', on: ['ece'], lines: [
      ['nevzat', 'Sabah suyu sever. Akşam değil. Melahat sabah sulardı, kahvesini içerken. Sen de öyle yap.', 'sardunya'],
      [N, 'Bunu söylerken kapının kolunu bir süre bırakmıyor, sonra bırakıp merdivenden yavaş yavaş iniyor, her basamakta bir nefeslik mola vererek.', 'sardunya'],
      ['nevzat', 'Yazılı. Tabii. Tolga’ya söylerim. Tolga her şeyi yazar zaten. Bazen ben söylemeden yazar.', 'yazili'],
      ['nevzat', 'Bende bir takım var. Ece kızımda bir takım. Şimdi sende bir takım. Başka kimse yok. Olmaması lazım.', 'anahtar_sor'],
      [N, 'Başparmağı kırmızı ipin üstünde bir an duruyor. “Olmaması lazım” derken neden duraksadı? Soruyu sormana kalmadan kapı kapanıyor.', 'anahtar_sor'],
      [N, 'Akşam yedi; kutuların yarısı açık, yarısı hâlâ seninle küs. Yatağın henüz gelmedi, şiltenin üstünde oturuyorsun ve ev arkadaşını daha bir kez bile görmedin, yalnızca mesajlarını.'],
      [N, 'İlanda tanıştınız: “Sigara içmeyen, sessiz, düzenli ev arkadaşı arıyorum. Gece çalışıyorum. Evcil hayvan yok, bitki olabilir.” Sesli görüşmeniz on dört dakika sürdü ve on iki dakikasını o soru sormakla geçirdi.'],
      [N, 'İlk sorusu şuydu: “Gece dörtte kapı sesi seni uyandırır mı?” Sen gönül rahatlığıyla hayır dedin, hiç bilmeden; şimdi kutuların arasında oturmuş, kapıyı dinliyorsun.'],
      [N, 'Ece’nin kapısı öğleden beri kapalı, havlu hâlâ kolunda. Saat beşte önünden geçerken içeriden bir ses duymuştun, bir öksürük gibi, sonra uzun bir sessizlik.'],
      [N, 'Ama Ece altıda dışarıdan geliyor, yani içeride değilmiş. Öksürük başka bir şeymiş o zaman; eski evler öksürür, borular, parkeler, pencereler. Kendine öyle söylüyorsun ve neredeyse inanıyorsun.'],
      [N, 'Kapıda anahtar bir değil iki kez dönüyor; Ece kapıyı içeriden de iki kez kilitliyor. Ardından ayakkabılarını ayakkabılığa topukları aynı hizada olacak biçimde diziyor, cetvelle ölçmüş gibi.'],
      [N, 'Uzun boylu, saçları arkada sıkıca toplanmış, hardal renkli montunun cebinden bir kulaklık kablosu sarkıyor. Üstünden hafif, sıcak bir koku yayılıyor; ekmek mi bu? Bir an öyle sanıyorsun.'],
      ['ece', 'Merhaba. Ben Ece. Hoş geldin. Kutuların için üzgünüm, yardım edemedim. Vardiya.'],
      [N, 'Elini uzatıyor; elleri kuru, parmak uçları hafifçe çatlak, tırnakları kısacık kesilmiş. Sıkıp hemen bırakıyor, tokalaşmayı aceleyle bitirilmesi gereken bir iş gibi yapıyor.'],
      ['ece', 'Çağrı merkezi. Gece vardiyası. Bir bankanın kayıp kart hattı. İnsanlar gece üçte kartlarını kaybeder, bilmezsin. Ben de gündüz uyurum.'],
      [N, 'Mutfağa geçip bir bardak su dolduruyor, ayakta içiyor, bardağı yıkayıp kuruluyor ve yerine koyuyor. Bütün bu tören on beş saniye sürüyor; bir saatin içinde yaşayan biri gibi.'],
      ['ece', 'Kutuların kaç tane? On iki mi? Ben buraya iki valizle geldim. Bir buçuk yıl oldu, hâlâ iki valiz. Eşyalar insanı bir yere bağlar. Ben bağlanmayı sevmem.'],
      [N, 'Kutulardan birinin kapağı açık ve içinde fakülteden kalma kartondan bir apartman maketi duruyor. Ece eğilip bakıyor; maketteki minicik balkona minicik bir saksı yapıştırmışsın.'],
      ['ece', 'Bunu sen mi yaptın? Saksısı bile var. Ben de bir şey yapardım eskiden. Elimle. Neyse. Önemli değil.'],
      [N, 'Ne yapardı? Sormana fırsat kalmadan doğruluyor ve montunun cebini bir şey arar gibi yokluyor. Elini cebinden boş çıkarıyor.'],
      [N, 'Buzdolabına yürüyüp Nevzat Bey’in listesinin hemen yanına kendi listesini yapıştırıyor. Önceden hazırlamış: bilgisayarda yazılmış, çıktısı alınmış, kenarları cetvelle kesilmiş gibi düzgün.'],
      [N, 'Listede şöyle yazıyor: “Kural 1: Dolabın üst rafı benim, alt rafı senin. Kural 2: Kapım kapalıysa çalma. Kural 3: Gece dörtte gelirsem bir şey sorma. Kural 4: Bulaşık aynı gün.”'],
      [N, 'Odasına girip kapıyı kapatıyor, içeriden bir kilit sesi geliyor. Bir dakika sonra kapı yeniden aralanıyor ve başını uzatıyor.'],
      ['ece', 'Bir şey eklemek istersen, listenin altında yer var. Kalem buzdolabının üstünde. Bir de... kusura bakma, ben kapıyı kilitlerim. Alışkanlık. Seninle ilgili değil.'],
      [N, 'Buzdolabının üstünde gerçekten de ucu yeni açılmış bir kurşun kalem duruyor. Listenin altında beş satırlık boşluk var ve sana bakıyor. Ne yazacaksın?']],
      ipucu: 'Kuralları yazan kişiye kendi kuralını yazmak bir ortaklıktır. Kural 3’ü sormak ise bir kapıyı zorlamak.',
      choices: [
        { t: 'Altına yaz: “Kural 5: Pazar kahvaltısı ortak.”', to: 'a3', set: 'kural_ekle', guven: { ece: +1 }, toast: 'Ece listeye uzun uzun baktı.' },
        { t: 'Hiçbir şey yazma. “Tamam, anlaştık” de.', to: 'a3', set: 'kural_kabul' },
        { t: '“Kural 3 neden var? Dörtte ne oluyor?”', to: 'a3', set: 'kural_soru', guven: { ece: -1 } }] },

    a3: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      ['ece', 'Pazar kahvaltısı. Ben pazar sabahı altıda gelirim. Yedide uyurum. Kahvaltıyı sekizde yaparsak... uyumam. Olur. Bir kere olur.', 'kural_ekle'],
      [N, 'Kalemi senden alıp cümlenin yanına küçük bir yıldız çiziyor. Yıldızın bir ucu biraz uzun kalıyor; kendisi de fark ediyor, ama bu kez bırakıyor.', 'kural_ekle'],
      ['ece', 'Teşekkür ederim. Kurallar bitince insanlar rahat eder. Ben rahat insanları severim.', 'kural_kabul'],
      ['ece', 'Dörtte vardiya biter. Eve gelirim. Yorgunumdur. Konuşmak istemem. Bu kadar. Başka bir şey yok.', 'kural_soru'],
      [N, '“Başka bir şey yok” derken gözleri kendi kapısına kayıyor, sonra yeniden sana dönüyor. Gülümsüyor ama gülümsemesi bir saniye geç geliyor, rötarlı bir vapur gibi.', 'kural_soru'],
      [N, 'Biraz sonra odasından çıkıyor; siyah pantolon, siyah tişört, saçlar yine sımsıkı. Kulaklığını takıyor ama müzik açmıyor, kapıda bir an sana dönüyor.'],
      ['ece', 'Buzdolabında ne varsa ye. Alt raf senin ama üst raftan da alabilirsin. Yalnızca söyle. Söylersen sorun olmaz. Söylemezsen... kimse bilmez zaten. Neyse. İyi geceler.'],
      [N, 'Gece on bir; Ece montunu ve çantasını alıp çıkmış, kapıyı dışarıdan iki kez kilitlemiş. Ev, ilk gecesinde, bütünüyle senin.'],
      [N, 'Şiltenin üstünde telefonun hoparlöründen müzik dinliyorsun; hoparlör küçük ama oda yankılı. Nakarata gelince sen de katılıyorsun, nasılsa kimse yok, değil mi?'],
      [N, 'Duvar bir kez, hafifçe, bir parmak eklemiyle vuruyor. Müziği durdurunca duvar susuyor, açınca yeniden vuruyor, bu sefer iki kez ve ritimle; duvarın da müzik zevki varmış demek.'],
      [N, 'Duvarın öbür yanı Umut’un odası ve ses bu sefer senin tarafına da geçiyor. Biri alçak sesle, sabırla konuşuyor: “Bölüm on iki. Baştan alıyorum. Konuğumuz bugün...”'],
      [N, 'Kayıt yapıyor ve senin nakaratın, konuğun cümlesinin tam ortasına konuk olmuş olmalı. Tebrikler, ilk gecenden podcast’e çıktın.'],
      [N, 'Bir an hiçbir şey olmuyor, sonra Umut’un sesi yine baştan başlıyor: “Bölüm on iki.” Sesi öyle sabırlı ki, bunu kaç kez baştan aldığını, kaçının senin yüzünden olduğunu düşünmeden edemiyorsun.'],
      [N, 'Telefon elinde, duvara bakıyorsun. Eski sıvanın bir yerinde tavandan yere inen ince bir çatlak var; çatlağın öbür ucunda bir mikrofon, bir masa ve bir insan.'],
      [N, 'Ece’den on biri beş geçe gelmiş bir mesaj var: “Ocağı kapattın mı? Ben kapattım ama sen de bak. Eski ocak.” Ocağa bakıyorsun; kapalı, hem de iki kez kapalı.'],
      [N, 'Duvar bir süre susuyor, sonra neredeyse duyulmayacak kadar hafif bir tık geliyor. Bir soru gibi; duvarın öbür tarafındaki kişi cevap bekliyor.']],
      ipucu: 'Bir duvar bir dil olabilir. İlk kelimeyi kim söylerse o dilin kurallarını da o koyar.',
      choices: [
        { t: 'Duvara bir kez tıkla. Özür gibi.', to: 'a3b', set: 'duvar_tik', guven: { umut: +1 }, toast: 'Duvar iki kez tıkladı. Sanki “tamam” dedi.' },
        { t: 'Müziği biraz daha aç. Burası senin evin de.', to: 'a3b', set: 'duvar_inat', guven: { umut: -1 } },
        { t: 'Bir kâğıda “Pardon. Saat kaça kadar kayıt?” yaz, kapısının altından at.', to: 'a3b', set: 'duvar_not', guven: { umut: +1 } }] },

    a3b: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı ve uykun yok; yeni evlerde ilk gece kimse uyuyamaz, önce tavandaki lekeleri ezberlemek gerekir. Seninkinin köşesinde İtalya’ya benzeyen bir leke var, çizmenin ucu kırık.'],
      [N, 'Kalkıp çıplak ayakla evi dolaşıyorsun ve parke her adımda başka bir dedikodu yapıyor. Koridorun ortasındaki tahta en geveze olanı; onu aklına yazıyorsun, gece dörtte lazım olabilir.'],
      [N, 'Mutfakta buzdolabı kendi kendine bir kedi gibi uğulduyor, arada bir titreyip susuyor, sonra yeniden başlıyor. Kapağında iki liste yan yana: biri el yazısı, öbürü bilgisayar çıktısı, iki ayrı kuşak.'],
      [N, 'Ece’nin listesinin altındaki boşlukta silgiyle silinmiş bir satırın izi var. Kâğıdı ışığa tutunca kalemin bastırdığı çukurlar okunuyor: “Kural 5: Çatı kapısını aç”'],
      [N, 'Cümle orada bitiyor ve gerisini silgi yemiş. Açma mı, açık bırakma mı? Hem çatı kapısı hangi kapı, bu apartmanın bir çatısı mı var?'],
      [N, 'Balkona çıkıyorsun; gece serin, sardunya yaprakları parmaklarına sürtünüp keskin, yeşil bir koku bırakıyor. Karşı apartmanda yalnızca bir pencere yanık ve içeride biri gece yarısı ütü yapıyor, Allah sabır versin.'],
      [N, 'Bir karış ötede, yan balkonda, Umut’un mikrofon standı duruyor; rüzgâr girmesin diye üstüne bir çorap geçirilmiş. İki balkonun arasında bir karış boşluk ve altında üç katlık bir karanlık var.'],
      [N, 'Yan balkonun kapısı aralık, içeriden mavi bir ekran ışığı ve klavye tıkırtısı sızıyor. Ardından Umut’un kendi kendine mırıltısı: “Burada öksürmüş. Burada da. Adam her cümlede öksürüyor.”'],
      [N, 'Ses çıkarmadan gülümsüyor, sonra başını kaldırıyorsun. Çatının saçağının hemen altında küçük bir çatı arası penceresi var, karanlık.'],
      [N, 'Ya da tam karanlık değil; bir saniyeliğine camda küçük bir ışık kıpırdıyor, bir telefon ekranı gibi, sonra sönüyor. Gözlerini kırpıyorsun ve pencere yine karanlık.'],
      [N, 'Yorgunsun, göz yanılsamasıdır, karşının ütüsünden yansımıştır. İçeri girip balkon kapısını kilitlemeden önce bir an duraksıyorsun, sonra kilitliyorsun, iki kez.']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['ege'], lines: [
      [N, 'Sabah duvarın senin tarafında, bantla yapıştırılmış küçük bir kâğıt buluyorsun. Umut gece kapını çalmamış, balkondan uzanıp camına yapıştırmış; komşuluk akrobasiyle başlıyor.', 'duvar_tik'],
      [N, 'Kâğıtta tek satır var: “Tık iki kez: tamam. Tık üç kez: kayıttayım. Tık bir kez: iyi geceler.” Altında da küçük bir kulaklık çizimi; artık resmen bir duvar dilin var.', 'duvar_tik'],
      [N, 'Sabah kapının altından bir kâğıt sızmış; senin notun değil, onun cevabı. “Kayıt gece birde biter. Sabah onda başlar. Aradaki saatler senin. U.”', 'duvar_not'],
      [N, 'Sabah kapının önünde hiçbir şey yok. Merdivende Umut’la karşılaşıyorsun, kulaklığı kulağında, başıyla selam verip durmadan geçiyor; duvar da, komşu da ince ama soğuk.', 'duvar_inat'],
      [N, 'Fincan, Moda’da bir yokuşun ortasında, altı masalı küçük bir kafe; kapının önünde iki tabure, içeride hırıldayan bir kahve makinesi. Sahibi Sevim Abla makineye “dede” der, çünkü onun gibi her sabah homurdanarak uyanır.'],
      [N, 'Saat dokuz, önlüğünü bağlıyorsun ve vardiyayı Ege’yle paylaşıyorsun. Ege yok, tabii ki; Ege hiçbir vardiyaya zamanında gelmedi ve bu kafede çalışan herkes bunu ezbere biliyor.'],
      [N, 'Dokuzu on yedi geçe kapı açılıyor ve Ege, bir elinde bisiklet kaskı, öbüründe yarım poğaça, içeri koşarak giriyor. Önlüğünü ters bağlıyor, fark ediyor ve düzeltmemeye karar veriyor.'],
      ['ege', 'Vapur! Vapur kaçtı, sonra bir martı poğaçamı istedi, sonra bisikletin zinciri... Neyse. Sen buradasın. Sen her zaman buradasın. Seni seviyorum. Kahve yapar mısın?'],
      [N, 'İlk müşteri bir latte istiyor ve Ege köpüğün üstüne kalp çizmeye girişiyor. Ortaya çıkan şey bir kalp değil, düpedüz bir patates, ama Ege onu bir sanat eseri gururuyla servis ediyor.'],
      [N, 'Saat onda kucağında ağlayan bir bebekle bir kadın giriyor. Ege tezgâhın arkasından bir kaşık ve bir kavanoz kapağıyla ritim tutmaya başlıyor; bebek susuyor, kadın gülüyor, Ege de selam verir gibi eğiliyor.'],
      [N, 'Kadın çıkınca Ege sana dönüyor: “Gördün mü? Ses haritası. Her sesin bir işi var. Kapak sesi bebek susturur, vapur düdüğü insanları acele ettirir, kapı zili de insanı korkutur.”'],
      [N, 'Ege’yle aynı fakültedesiniz, iletişim tasarımı son sınıf; o hep arka sırada oturup çizim yapar. Hocaların çoğu adını hatırlamaz ama çizimlerini hiç unutmaz.'],
      [N, 'Saat on birde kafe doluyor. Bir masada iki kız ders çalışıyor, arada telefonlarına bakıp çığlık atıyor; öbür masada yaşlı bir adam gazetesini her sayfada, bir düşmanı silkeler gibi silkeliyor.'],
      [N, 'Kapıdan takım elbiseli bir adam giriyor, telefonu kulağında, sipariş vermeden yüksek sesle konuşuyor: “Moda’ya beş dakika diyeceğiz. Tarihi bina. Yüksek tavan. Günlüğü iki bin beş yüzden açarız.”'],
      [N, 'Telefondakine gülüyor: “Kiracı mı? Kiracı sorun değil. Kiracı gider. Amca yaşlı, ben hallederim.” Sonra ceketini düzeltip çıkıyor ve arkasında keskin bir nane sakızı kokusu bırakıyor.'],
      [N, 'Ege kapının arkasından bakıyor: “Emlakçılar” diyor, “hepsi aynı parfümü sıkıyor, toptan alıyorlar herhalde.” Sonra tezgâhın yalnızca bir yerini, aynı yerini, üç kez siliyor.'],
      ['ege', 'Bir şey soracağım. Bitirme projesi. Grup arkadaşım Erasmus’a gitti. Portekiz. Beni bir mesajla bıraktı. “Bol şans.” Bol şans! Benim bir ortağa ihtiyacım var. Düzenli birine.'],
      [N, 'Ege tezgâha yaslanıp kaskını ayağıyla tezgâhın altına itiyor. Proje konusu bir defterin arkasına karalanmış: “Bir semtin sesleri: Kadıköy’ün haritası, kulakla çizilmiş.”'],
      ['ege', 'Sesleri kaydedeceğiz, sonra onları çizeceğiz. Vapurun düdüğü, çarşıdaki balıkçı, eski apartmanların merdivenleri. Sen düzenlersin, ben çizerim. Mükemmel bir evlilik.'],
      [N, 'Sevim Abla mutfaktan başını uzatıp “Evlilik mi?” diye soruyor. Ege “Akademik” diye cevap veriyor; Sevim Abla gözlerini tavana dikip geri giriyor.'],
      [N, 'Ege elinde yarım poğaçasıyla sana bakıyor; kahverengi gözleri bir şey istediğinde iki beden büyüyor. Tıpkı patates biçimli latte köpüğü gibi, kusurlu ve tatlı.']],
      ipucu: 'Dağınık birine ortak olmak, onun dağınıklığına da ortak olmak demek. Şart koymak da bir ortaklık biçimidir.',
      choices: [
        { t: '“Tamam, ortağız. Ama kayıtları ben saklarım.”', to: 'a5', set: 'ege_ortak', guven: { ege: +1 }, toast: 'Ege poğaçasını sana uzattı. Yarısını.' },
        { t: '“Kusura bakma. Bu dönem kendi projemi yapacağım.”', to: 'a5', set: 'ege_ret', guven: { ege: -1 } },
        { t: '“Bir şartla: bir hafta boyunca vardiyaya zamanında gel.”', to: 'a5', set: 'ege_sart' }] },

    a5: { set: 'sokak', mood: G, on: ['anne?anne_durust'], lines: [
      ['ege', 'Kayıtlar senin, çizimler benim, kahve Sevim Abla’nın. Anlaştık. Bunu bir peçeteye yazalım mı? Yok, yazmayalım. Peçeteler kaybolur.', 'ege_ortak'],
      ['ege', 'Anlıyorum. Gerçekten. Düzenli insanlar düzenli projeler yapar. Ben Portekiz’e bir kartpostal yazarım. “Bol şans” yazarım.', 'ege_ret'],
      [N, 'Ege gülümsüyor ama süt sürahisini biraz sert bırakıyor. Sonraki latteye kalp çizmeyi denemiyor bile; patatesler de küstü.', 'ege_ret'],
      ['ege', 'Bir hafta mı? Bir hafta! Bu bir hapis cezası. Kabul. Yarın sekiz elli dokuzda buradayım. Dokuzda değil. Sekiz elli dokuzda.', 'ege_sart'],
      [N, 'Öğle arasında Kadıköy çarşısında, balıkçıların önünden geçiyorsun; tezgâhlarda istavritler gümüş gibi parlıyor. Bir balıkçı yere bir kova su döküyor ve su, kibarca, ayakkabının burnuna kadar geliyor.'],
      [N, 'Telefonun çalıyor, ekranda “Annem.” Açmadan önce derin bir nefes alıyorsun, çünkü annenle konuşmak merdivenden kutu taşımaya benzer; nefesini baştan ayarlaman gerekir.'],
      ['anne', 'Yerleştin mi? Ev temiz mi? Kız mı erkek mi o ev arkadaşı, söylemedin. Ne iş yapıyor? Ailesi kim? Annesinin telefonunu al bana.'],
      [N, 'Sesi hoparlörden öyle taşıyor ki yandaki balıkçı bile başını kaldırıyor. Annenin arkasında televizyonda bir yarışma programı var ve biri bir şeyi yanlış biliyor.'],
      ['anne', 'Bak, kuzenin Burak bankaya girdi. Kadrolu. Teyzen dün aradı, iki saat anlattı. Sen hâlâ kafede kahve yapıyorsun. Dört yıl okudun, kahve yapıyorsun.'],
      [N, 'Annenin sesi bir an yumuşuyor, televizyonun sesini kısıyor. “Baban da soruyor” diyor, “söylemiyor ama soruyor; akşam yemeğinde senin sandalyene bakıyor.”'],
      [N, 'Babanın o bakışını biliyorsun: gazetenin üstünden, gözlüğünü indirmeden, tek kelime etmeden. Sizin evde konuşmayı annen üstlenmiştir; baban yalnızca bakar ve bakışı da az şey söylemez.'],
      ['anne', 'Reçelleri yedin mi? Vişneyi kendim topladım. Tek başına yeme dedim. Paylaş, insanlar reçelden tanır birbirini. Ev arkadaşına ver.'],
      [N, 'Annen bunu her telefonda söyler, çünkü ona göre reçel bir dildir. Komşuya reçel götürülür, yeni gelin reçelle karşılanır, küsler reçelle barışır; annenin dünyasında bir kavanoz reçel imzalı bir anlaşmadır.'],
      [N, 'Bir balıkçı avazı çıktığı kadar bağırıyor: “Taze, taze, canlı!” Annen hemen yakalıyor: “Neredesin sen? Balık mı alıyorsun? Kadıköy’de balık pahalı, sakın alma.”'],
      [N, 'Ece hakkında ne biliyorsun ki? Yirmi yedi yaşında, gece çalışıyor, kapısını kilitliyor ve ekmek kokuyor. Annen bir cevap bekliyor ve annenin beklemesi hiçbir zaman uzun sürmez.']],
      ipucu: 'Annene anlattığın şey, annenin ilk ziyaretinde kapıdan girecek şeydir.',
      choices: [
        { t: '“Adı Ece. Gece çalışıyor. Kapısını kilitliyor ama iyi biri galiba.”', to: 'a6', set: 'anne_durust', toast: 'Annen “galiba” kelimesini not etti.' },
        { t: '“Anne, tek başıma yaşıyorum aslında. Ev arkadaşı sonra gelecek.”', to: 'a6', set: 'anne_yalan' },
        { t: '“Anne, Burak’a tebrikler. Hattım çekmiyor, sonra ararım.”', to: 'a6', set: 'anne_kacir' }] },

    a6: { set: 'sokak', mood: 'gece', on: [], lines: [
      ['anne', 'Gece mi? Gece çalışan kızdan hayır gelmez. Kapı kilitleyen kızdan hiç gelmez. Ben ona bir börek yaparım, anlarım kim olduğunu.', 'anne_durust'],
      ['anne', 'Tek başına mı? İstanbul’da tek başına? Aman. Kapını iki kez kilitle. Yoğurdu açık bırakma. Bana her akşam mesaj at.', 'anne_yalan'],
      [N, 'Yalan ağzından çıkarken balıkçı yine bağırıyor: “Canlı, canlı!” Annen bir şey sezmiş gibi bir an susuyor, sonra kapatıyor.', 'anne_yalan'],
      [N, 'Telefonu kapatıyorsun ve on saniye sonra mesaj geliyor: “Hat çekiyordu. Ben duydum balıkçıyı. Burak’ı sen ara.” Annen hattı değil, seni dinliyor; her zaman da öyle yapar.', 'anne_kacir'],
      [N, 'Vardiyadan sonra Moda’dan Yeldeğirmeni’ne yirmi dakikalık yolu yürüyorsun. Akşam serin, sokak lambaları kararsız; biri yanıyor, biri yanmıyor, biri de yanıp sönüp fikrini bir türlü belirleyemiyor.'],
      [N, 'Yeldeğirmeni’nin dar sokaklarında duvarlar konuşuyor. Bir duvarda gözleri kapalı kocaman bir kadın yüzü, öbüründe gökyüzünde yüzen bir balina, bir başkasında yalnızca bir cümle: “Burada da biri yaşıyor.”'],
      [N, 'Köşeyi dönünce bir fırın çıkıyor karşına: Gece Fırını. Vitrini buğulu, içi sarı ışıklı; kapının önündeki tahta kasalarda sıcak ekmekler duruyor ve buharları soğuk havaya karışıyor.'],
      [N, 'Fırının arka kapısı açık; içeride sırtı sana dönük biri hamur yoğuruyor. Saçları bir bonenin altında sıkıca toplanmış, kolları omzuna kadar una bulanmış, radyoda eski bir şarkı çalıyor.'],
      [N, 'Hamuru yoğuran kişi şarkıya alçak, temiz, biraz kısık bir sesle eşlik ediyor. Bir an duruyorsun; bu ses tanıdık mı? Bugün o kadar çok yeni ses duydun ki hepsi birbirine karışmış.'],
      [N, 'İçeriden bir adam “Kızım, ekmekler yanıyor!” diye bağırıyor; hamurcu dönmeden “Yanmıyor, Cemal Abi, kızarıyor” diye cevap veriyor. İkisi birden gülüyor, sen de yürümeye devam ediyorsun.'],
      [N, 'Fırından iki sokak sonra Lale Apartmanı; bakkal kapanmış, apartmanın kapısı yine bir kâğıtla aralık tutulmuş. Kim tutuyor bu kapıyı açık, neden? Kâğıdı çekiyorsun ve kapı kapanıp kilitleniyor.'],
      [N, 'Merdivenden çıkarken yukarıdan, senin katının da üstünden bir ses geliyor; bir kapı mı, bir adım mı? Tam o anda merdiven ışığı sönüyor ve düğmeyi bulduğunda ses de çoktan bitmiş oluyor.']],
      next: 'a6r' },

    a6r: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Akşam dokuz, vardiyadan döndün ve ayakların isyan halinde; Sevim Abla’nın kahve makinesi bugün üç kez grev yaptı. Aklında tek bir şey var: ekmek, peynir ve annenin vişne reçeli.'],
      [N, 'Buzdolabının ışığı titreyerek yanıyor. Alt raf senin; peynir yerinde, yoğurt yerinde, altı kavanozdan beşi yerinde, ama vişne reçeli yok.'],
      [N, 'Hem de “Bunu tek başına yeme” yazan kavanoz. Sabah buradaydı, kahvaltıda kapağını bile açmadın, ilk akşam yemeğine sakladın.'],
      [N, 'Üst rafa, Ece’nin rafına bakıyorsun; özenle dizilmiş üç şey var: bir paket tereyağı, bir kutu yumurta ve üstünde Ece’nin adı yazılı bir kap. Kap boş.'],
      [N, 'Tezgâhta bir kaşık duruyor; yıkanmış, kurulanmış ama yerine konmamış. Yanında taze bir ekmek kırıntısı var.'],
      [N, 'Ece’nin kapısı kapalı ve kilitli, içeriden çıt çıkmıyor. Montu askıda değil, ayakkabıları ayakkabılıkta yok; çıkmış. Saat dokuz, vardiyası on birde başlamıyor muydu?'],
      [N, 'Kırıntıyı parmağının ucuyla alıyorsun. Bu evde ekmek yok; sen bakkala uğramayı unuttun, Ece’nin rafında da yok. Öyleyse bu kırıntı nereden düştü?'],
      [N, 'Kırıntıyı kokluyorsun; kendini aptal hissediyorsun ama kokluyorsun. Fırından yeni çıkmış bir şeyin sıcak kokusu bu, tıpkı Ece’nin üstündeki koku gibi.'],
      [N, 'Belki bir yanlış anlamadır, belki reçeli sen başka yere koydun. Dolapları açıyorsun, kutuları açıyorsun, hayır; kaşık var, kırıntı var, kavanoz yok.'],
      [N, 'Telefon elinde, ekranda Ece’nin adı. İlk gece, ilk kavanoz ve Kural 1: Dolabın üst rafı benim, alt rafı senin. Alt raf, kâğıt üstünde, senindi.']],
      ipucu: 'Bir ev arkadaşına ilk suçlama nasıl söylenirse, sonrakiler de öyle söylenir. Sessizlik de bir yöntemdir.',
      choices: [
        { t: 'Ece’ye yaz: “Vişne reçelimi gördün mü?”', to: 'a7', set: 'recel_mesaj', guven: { ece: -1 } },
        { t: 'Buzdolabına bir post-it: “Reçel nerede? Kendisi çok üzgün.”', to: 'a7', set: 'recel_postit', guven: { ece: +1 } },
        { t: 'Hiçbir şey söyleme. Kalan kavanozlarına kâğıt bant yapıştır, üstüne tarih yaz.', to: 'a7', set: 'etiket' }] },

    a7: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Mesaj iletildi, okundu, iki mavi tik. Üç nokta beliriyor, kayboluyor, yeniden beliriyor, sonra hiçbir şey; Ece okudu ve cevap vermedi.', 'recel_mesaj'],
      [N, 'Post-it’i yapıştırıp altına üzgün bir kavanoz çiziyorsun, gözleri ve damla gibi bir gözyaşıyla. Çizimin kötü, ama kabul etmek lazım, kavanoz gerçekten çok üzgün görünüyor.', 'recel_postit'],
      [N, 'Kalan beş kavanozun her birine tarih ve saat yazılı bir bant yapıştırıyorsun. Kendini dedektif gibi hissetmeyi umuyordun, ama kendini annen gibi hissediyorsun ve bu çok daha korkutucu.', 'etiket'],
      [N, 'Çöpü indirmek için merdivene çıkıyorsun; otomatik ışık otuz saniye yanıyor ve tam ikinci katta sönüyor. Karanlıkta bir çift göz yanıp sönüyor.'],
      [N, 'Bir kedi bu: kocaman, gri ve tombul, ikinci katın sahanlığındaki paspasa bir firavun gibi kurulmuş. Paspasta “Hoş geldiniz” yazıyor, kedinin yüzünde hiç de öyle yazmıyor.'],
      [N, 'İki numaranın kapısı aralanıyor ve bir kadın başı uzanıyor. Beyaz saçları topuz, topuzunda bir tığ; burnunun ucundaki gözlüğün içinden değil, üstünden bakıyor.'],
      ['saniye', 'Işığı yeniden yak, {kh}. Düğmesi orada, duvarda, kedinin kafasının hizasında. Paşa karanlığı sever, ben sevmem. Sen altı numarasın, değil mi? Yeni gelen.'],
      [N, 'Işığı yakınca Saniye Teyze kapıyı biraz daha açıyor. İçeride bir dikiş makinesi, üstünde yarım kalmış bir perde, duvarlarda da düğün fotoğrafları, kırk yılın gelinleri.'],
      ['saniye', 'Kırk yıl terzilik yaptım. Bu apartmanın bütün perdelerini ben diktim. Melahat’inkiler dahil. Sizin salonda mavi kadife var mı hâlâ? Var mı? Ben diktim.'],
      ['saniye', 'Ben bu merdivende her sesi bilirim, {kh}. Nevzat’ın bastonu üç vuruş. Umut’un ayakkabısı sürür. Ece kızın adımları hızlı, hep hızlı. Senin adımın daha yok bende. Yazacağım.'],
      [N, 'Elinde kareli, küçük bir defter var ve topuzundaki tığı çekip çıkarıyor; tığ değilmiş, kalemmiş. Defterin bir sayfasına bugünün tarihiyle bir şey yazıyor.'],
      [N, 'Önceki sayfaları hızla çeviriyor; her sayfa saatlerle, oklarla, kısaltmalarla dolu: “N. 3 vuruş, 14.10.” “Ü. sürüyor, 23.40.” “E. hızlı, 04.15.” Bir apartmanın kalp atışları kayıt altında.'],
      ['saniye', 'Bunu kimse bilmez. Sen de bilme. Ama bir gün bir şey kaybolursa, bir gün biri bir şey sorarsa, ben bilirim. Otuz yıl önce Paşa’nın annesinin mamasını çalan çocuğu ben buldum.'],
      [N, 'Paşa adını duyunca başını kaldırıyor, sonra sıkılıp yeniden indiriyor. Bu kedi bütün hikâyeleri dinlemiş, artık hiçbiri onu şaşırtmıyor.'],
      [N, 'Saniye Teyze çöp torbanı işaret ediyor: “Kapının önüne bırakma. Sabah yedide Recep gelir. Recep kapıcı değil, kapıcının oğlu; kapıcı öldü. Apartmanın kapıcısı yok artık, benim defterim var.”'],
      [N, 'Merdivenin yukarısına, senin katının da üstüne bakıyor. Orada küçük bir sahanlık ve üstünde paslı bir asma kilit asılı demir bir kapı var.'],
      ['saniye', 'Orası çatı arası. Eskiden çamaşır asardık. Sonra Nevzat kilitledi; çocuklar çıkıp sigara içiyormuş. Anahtarı Nevzat’ta. Bir de... neyse. Kimse çıkmaz oraya artık.'],
      ['saniye', 'Dün gece de biri çıktı yukarı. Dörde doğru. Hafif adım. Ece’nin adımı değildi. Belki de oydu, yorgundu. Yaşlandım. Kulaklarım artık eskisi gibi dikiş tutmuyor.'],
      [N, 'Paşa paspastan kalkıp ayağına sürtünüyor ve çöp torbanı ciddi bir müfettiş edasıyla kokluyor. Saniye Teyze ise sanki bir soruyu tartar gibi sana bakıyor; senin de sorabileceğin bir sürü şey var.']],
      ipucu: 'Bir apartmanın hafızası bazen ikinci katta oturur. Neyi sorduğun, onun defterine ne yazacağını belirler.',
      choices: [
        { t: '“Benden önce bu evde kim oturuyordu?”', to: 'a8', set: 'saniye_eski' },
        { t: '“Ece’yi tanıyor musunuz? Nasıl biri?”', to: 'a8', set: 'saniye_ece' },
        { t: '“Yarın pazara gidiyorsanız çantanızı ben taşıyayım.”', to: 'a8', set: 'saniye_canta', toast: 'Saniye Teyze defterine bir yıldız çizdi.' }] },

    a8: { tel: { ad: 'Ece', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      ['saniye', 'Melahat öldükten sonra iki yıl boş kaldı. Sonra bir çift geldi, altı ay durdu. Sonra bir öğrenci, üç ay. Sonra Ece. Bu ev kimseyi tutmaz, {kh}. Ya da kimse bu evi tutmaz.', 'saniye_eski'],
      ['saniye', 'Ece kız iyidir. Kibar. Bana ekmek getirir, sabahları. Sıcak ekmek. Hangi çağrı merkezi sıcak ekmek verir, bilmem. Sormam. Ben sormam. Yazarım.', 'saniye_ece'],
      ['saniye', 'Pazartesi pazarı. Sekizde. Çantam tekerlekli ama tekerleği yamuk. Gelirsen sana kurabiye yaparım. Ve sana bir sır söylerim. Küçük bir sır. Apartman sırrı.', 'saniye_canta'],
      [N, 'Gece, şiltenin üstünde uyumaya çalışıyorsun. Duvar sessiz, Umut’un kaydı bitmiş; sokaktan bir motosiklet geçiyor, uzaktan da bir vapur düdüğü geliyor.'],
      [N, 'Annenden mesaj: “Uyudun mu? Kapıyı kilitledin mi? İki kez kilitle.” Bir dakika sonra ikincisi: “Reçeli ev arkadaşınla paylaştın mı?” Cevap yazmıyorsun; reçel tam yarayı kaşıyor.'],
      [N, 'Bir mesaj da Ege’den geliyor: sabah ışığında kafenin kapısının önünde çekilmiş, sekiz elli sekizi gösteren bir saat fotoğrafı. Altında: “Provası. Yarın gerçeği.”', 'ege_sart'],
      [N, 'Bir mesaj da Ege’den geliyor: bir vapurun bacasından çıkan, kulaklıklı küçük bir kalp çizimi. Altında: “Proje logosu. Ortağımın onayına sunulur.”', 'ege_ortak'],
      [N, 'Duvarın öbür tarafından çok hafif bir tık geliyor, tek bir kez. İyi geceler.', 'duvar_tik'],
      [N, 'Uyumuşsun, ne kadar bilmiyorsun, ama bir ses seni uyandırıyor ve telefonun ekranı 04.07’yi gösteriyor. Mutfaktan buzdolabı kapağının o tanıdık emme sesi geliyor; kapak açılıyor.'],
      [N, 'Kapının altından titrek, sarı bir ışık şeridi sızıyor, buzdolabının ışığı. Biri dolabın önünde duruyor; bir kavanoz kapağı dönüyor, tezgâha bir şey bırakılıyor.'],
      [N, 'Bir ses daha geliyor, çok hafif ve çok dikkatli: bir kaşığın cam kavanozun kenarına değmesi. Sonra musluk açılıyor, önce kısa, sonra uzun; biri bir şey yıkıyor.'],
      [N, 'Yorganı üstünden atıyorsun, kalbin kulaklarında atıyor. Musluk kapanıyor, biri bir bezle bir şeyi kuruluyor; gece dörtte, senin mutfağında, biri bulaşık yıkıyor ve bu, hırsızlık için tuhaf derecede kibar.'],
      [N, 'Ece mi? Kural 3: Gece dörtte gelirsem bir şey sorma. Ama kapı sesi duymadın, iki kez dönen o anahtarı duymadın; Ece kapıyı hep iki kez kilitler.'],
      [N, 'Titreyen parmaklarla Ece’ye yazıyorsun: “Evde misin?” İki gri tik, sonra iki mavi, ve cevap hemen geliyor: “Hayır, işteyim. Neden?”'],
      [N, 'Mutfaktaki ışık hâlâ yanıyor, buzdolabının kapağı hâlâ açık. Orada biri var ve o biri Ece değil; ya da Ece yalan söylüyor.'],
      [N, 'Duvarın öbür yanında Umut uyuyor mu? Saniye Teyze’nin defterine bu adım hangi harfle yazılacak? Kalbin göğsünde, kayıt yapan bir mikrofonun önündeymiş gibi gümbürdüyor.'],
      [N, 'Ayaklarını yere koyuyorsun ve parke, ilk gün öğrendiğin gibi, ihanet edip bir nota basıyor. Mutfaktaki ses kesiliyor, buzdolabının kapağı yavaşça kapanıyor ve ışık sönüyor. Ne yapacaksın?']],
      ipucu: 'Gece dörtte bir kapıyı açmak cesarettir; birini yardıma çağırmak güven, kanıt toplamak ise sabır.',
      choices: [
        { t: 'Kapıyı aç ve mutfağa yürü.', to: 'a9', set: 'kapi_ac' },
        { t: 'Duvara üç kez vur. Umut’u uyandır.', to: 'a9', set: 'umut_cagir', guven: { umut: +1 } },
        { t: 'Telefonun ses kaydını aç, kapına dayan ve dinle.', to: 'a9', set: 'kayit' }] },

    a9: { set: 'ev', mood: 'gece', son: true, delil: 'kavanoz', on: ['umut?umut_cagir'], lines: [
      [N, 'Kapıyı açıp karanlık koridordan mutfağa üç adımda varıyor, ışığı yakıyorsun; kimse yok. Buzdolabı ve pencere kapalı, kapı içeriden kilitli değil, dışarıdan yalnızca bir kez kilitlenmiş.', 'kapi_ac'],
      [N, 'Duvara üç kez vuruyorsun; bir saniye, iki, sonra öbür taraftan üç vuruş. Bir dakika sonra mesaj geliyor, “Ne oldu? Kapındayım”, kapıyı açınca karşında pijamalı ve el fenerli Umut duruyor.', 'umut_cagir'],
      ['umut', 'Kapının önünden kimse geçmedi. Ben yarım saattir uyanığım; montaj. Merdiven ışığı da yanmadı. Merdivenden kimse inmedi. Ya da karanlıkta indi.', 'umut_cagir'],
      [N, 'Kayıt tuşuna basıp kapına yaslanıyorsun; dört dakika boyunca hiçbir ses yok. Sonra çok hafif, uzaktan bir kapı sesi geliyor, seninki mi, merdiven kapısı mı? Kayıt her şeyi saklıyor, sabah dinleyeceksin.', 'kayit'],
      [N, 'Mutfağa giriyorsun; tezgâh boş, bulaşıklık da boş, yalnızca tam ortasında ters çevrilmiş bir şey var ve damlaları hâlâ süzülüyor.'],
      [N, 'Annenin vişne reçelinin kavanozu bu: boş, yıkanmış, durulanmış. Etiketi bile silinmemiş, “Bunu tek başına yeme”, kapağı da yanında, o da ters ve yıkanmış.'],
      [N, 'Biri kavanozu aldı, reçeli yedi ya da yedirdi, sonra kavanozu yıkayıp gecenin dördünde kimseye görünmeden geri getirdi. Hiçbir hırsız bunu yapmaz; peki kim yapar?'],
      [N, 'Pencereye gidiyorsun; sokak boş, bakkalın kepengi inik, köşedeki lamba yanıp sönüyor. Lambanın altında kimse yok, bir kedi bile; Paşa bu saatte uyur.'],
      [N, 'Sonra sokağın ucundan başında kapüşon, elleri cebinde biri koşar adım geçip köşeyi dönüyor ve kayboluyor. Yeldeğirmeni’nde gece dörtte koşan biri; fırına mı gidiyor, fırından mı geliyor?'],
      [N, 'Saat dördü on beş geçiyor. Kapıyı bir kez daha yokluyor, pencereye bir kez daha bakıyorsun; yeni ev, ilk gecesinin sonunda sana bir soru bırakıp susuyor.'],
      [N, 'Telefonun titriyor, Ece’den ikinci mesaj: “Bir şey mi oldu? Sesin bir tuhaf yazıyor.” Yazının sesi olur mu? Ece’nin mesajında olmuş işte.'],
      [N, 'Kavanozu eline alıyorsun, hâlâ ılık; sıcak suyla yıkanmış. Bu evde sıcak su gelmesi için kombinin üç dakika çalışması gerekir, yani biri üç dakika sabırla beklemiş; acelesi olan biri bunu yapmaz.'],
      [N, 'Kapıya gidip kilide bakıyorsun; kilit dışarıdan bir kez çevrilmiş. Oysa Ece kapıyı her zaman iki kez kilitler, ilk akşam gördün, alışkanlık dedi, seninle ilgili değil dedi.'],
      [N, 'Kapı deliğinden karanlık merdivene bakıyorsun. Yukarıda bir yerde ışık bir an yanıp sönüyor; merdiven ışığı mı bu? Saniye Teyze otuz saniye yanar demişti.'],
      [N, 'Kavanozu ışığa tutuyorsun ve dibinin tam ortasında küçük bir parmak izi görüyorsun: beyaz, ince, un.'],
      [N, 'Un, ama bu evde un yok; mutfak dolabında bir paket makarna, iki kutu çay ve bir kavanoz tuz var, o kadar. Kim, gece dörtte, parmağında unla senin kavanozunu yıkar?'],
      [N, 'Ve kapağın içinde, sabah orada olmayan iki kelime, minicik harflerle kurşun kalemle yazılmış: “Teşekkür ederim.”']],
      gelecek: 'Ertesi sabah buzdolabında bir post-it var. Ece’nin yazısı değil. Ve sabah on bir sularında, ikiniz de evde yokken, Umut’un mikrofonu duvarın öbür tarafında bir erkeğin sesini kaydediyor.' }
  }
};
