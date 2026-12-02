import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 1: "Taşınma Günü"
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
    a00: { set: 'apartman', mood: G, bolum: 'Bölüm 1 · Taşınma Günü', on: [], lines: [
      [N, 'Kadıköy’de bir ev arkadaşı ilanına cevap yazan herkes aynı şeyi bilir. İlandaki fotoğraflar her zaman sabah ışığında çekilmiştir. Sen evi akşam görmedin.'],
      [N, 'Kamyonet Yeldeğirmeni’nde, dar bir sokağın ortasında duruyor. Şoför motoru kapatmıyor. “Burada beş dakikadan fazla duramam” diyor. “Arkadan belediye otobüsü gelir, beni yer.”'],
      [N, 'Kutuları kaldırıma indiriyorsun. On iki kutu, bir valiz, sarı bir lamba, bir de katlanır sandalye. Dört yılın hepsi bu. Şoför son kutuyu indirirken lambanın abajurunu eziyor. Özür dilemiyor.'],
      [N, 'Kamyonet gidiyor. Kaldırımda, eşyalarının ortasında duruyorsun. Karşı bakkalın önündeki iki adam tavla oynamayı bırakıp sana bakıyor. Biri zarı elinde tutuyor; atmıyor.'],
      [N, 'Apartmanın kapısının üstünde, eski mermerde, yarısı silinmiş harfler: “Lale Apartmanı, 1958.” Lalenin biri kırılmış. Kırık yere biri tükenmez kalemle bir lale çizmiş. Çizim yeni.'],
      [N, 'Kapının yanında zil paneli. Altı zil. Birinin üstünde hiç isim yok. İkincinin üstünde “S. Erkan, terzi” yazıyor ama terzi kelimesinin üstü çizilmiş. Beşincinin üstünde yalnızca bir kulaklık çizimi.'],
      [N, 'Altıncı zil senin. Üstünde bir kâğıt şerit; daha önce kimin adı yazılıysa, üstüne bant yapıştırıp “Ece” yazılmış. Bandın kenarı kalkmış. Altından başka harfler görünüyor. Okuyamıyorsun.'],
      [N, 'Zile basıyorsun. Ses yok. Ece sabah mesaj atmıştı: “Ben uyuyor olacağım, zil çalışmıyor zaten. Anahtarı Nevzat Bey getirecek, üçte.” Saat iki buçuk. Kutular kaldırımda.'],
      [N, 'Bakkal dükkânından çıkıp bir sandalye uzatıyor. “Otur, yorulma. Nevzat Bey hep geç gelir. Geç gelir ama simitle gelir.” Sonra içeri girip bir bardak çay getiriyor. Sormadan.'],
      [N, 'Çayı içerken apartmana bakıyorsun. Üçüncü katın balkonunda dört saksı çiçek. Kırmızı, pembe, beyaz. Balkonun yanındaki balkonda ise yalnızca bir mikrofon standı ve kurumaya asılmış tek bir çorap.'],
      [N, 'Üçüncü katın penceresinde, perdenin arkasında bir gölge kıpırdıyor. Ece uyuyor değil miydi? Gölge bir an duruyor. Sonra perde kapanıyor.'],
      [N, 'Saat üçü on geçiyor. Nevzat Bey hâlâ yok. Apartmanın kapısı bir kâğıt parçasıyla aralık tutulmuş. Kutulardan birini kucaklıyorsun ve içeri giriyorsun. İlk basamak.']],
      next: 'a0' },

    a0: { set: 'apartman', on: ['umut'], lines: [
      [N, 'Lale Apartmanı’nın merdiveni tam kırk iki basamak. Bunu üçüncü kutuda öğreniyorsun. Üçüncü kutunun dibi, otuz dokuzuncu basamakta açılıyor.'],
      [N, 'Kutudan önce bir tava düşüyor. Sonra iki kitap. Sonra çoraplara sarılmış altı kavanoz, birbiri ardına, basamaklardan aşağı yuvarlanmaya başlıyor.'],
      [N, 'Kavanozların hepsinin kapağında annenin el yazısı var. Vişne. Vişne. Ayva. Biber salçası. Vişne. Ve kocaman harflerle, iki kez altı çizilmiş: “Bunu tek başına yeme.”'],
      [N, 'Merdiven boşluğu serin. Duvarlar yeşile boyanmış, yeşilin altından eski bir sarı görünüyor. Bir yerden kızarmış soğan kokusu geliyor. Bir yerden de radyo.'],
      [N, 'Kavanozlardan biri ikinci kata doğru yuvarlanırken bir ayak onu durduruyor. Spor ayakkabı, eski, bağcığı çözük. Ayağın sahibi eğilip kavanozu alıyor ve çorabını açmadan etiketi okuyor.'],
      [N, 'Boynunda kocaman bir kulaklık asılı. Elinde bir file; filede iki ekmek, bir paket çay, bir de koca bir kablo yumağı. Saçları dün akşamdan kalma gibi.'],
      ['umut', 'Vişne. Tek başına yeme diyor. Kural koyan bir kavanoz. Saygı duydum.'],
      [N, 'Kavanozu sana uzatıyor ama bırakmıyor. Bir an ikiniz de aynı kavanozu tutuyorsunuz. Sonra bırakıyor ve öbür kavanozları toplamaya başlıyor; tek tek, çorapları düzelterek.'],
      ['umut', 'Altı numaraya mı taşınıyorsun? Ben beşteyim. Yan kapı. Aramızda bir duvar var. İnce bir duvar. Bunu ilk gün söylemem lazım, sonra ayıp oluyor.'],
      [N, 'Üçüncü katın sahanlığına kadar kutuyu birlikte taşıyorsunuz. O alttan tutuyor, sen üstten. Her basamakta bir kavanoz şıngırdıyor. Her şıngırtıda ikiniz de aynı anda duruyorsunuz.'],
      [N, 'Sahanlıkta iki kapı karşı karşıya. Beş ve altı. Aralarında bir metre. Kapıların ortasında, duvarın dibinde, kimsenin almadığı bir saksı duruyor. İçinde yalnızca toprak ve bir dondurma çubuğu.'],
      ['umut', 'O saksı kimsenin değil. Ben geldiğimde de buradaydı. Bir kere içine fesleğen ektim, biri kopardı. Bir kere nane ektim, biri kopardı. Şimdi dondurma çubuğu ektim. Bakalım.'],
      [N, 'Dondurma çubuğunun üstünde tükenmez kalemle yazılmış küçük harfler: “Lütfen koparmayın. Bu bir deney.” Kendi kendine gülüyorsun. Umut gülüşünü duyuyor ve bir an seninle birlikte gülüyor.'],
      [N, 'Kapısının önünde paspas yok. Kapısının üstünde, bantla yapıştırılmış bir kâğıt var: “Kayıt var. Lütfen zile basmayın, kapıyı tıklatın.”'],
      ['umut', 'Ben ses işi yapıyorum. Podcast kurgusu. İnsanlar konuşur, ben öksürüklerini keserim. Evde çalışıyorum. Yani gündüzleri ne yaptığını duyabilirim. Gece de.'],
      [N, 'Son kavanozu kutunun içine yerleştiriyor. Kutunun açılan dibini dizinle tutup, öbür eliyle bir bant çıkarıyor cebinden. Ses teknisyenlerinin cebinde her zaman bant olurmuş.'],
      [N, 'Bandı yırtarken başını kaldırıyor. Gözleri yorgun ama meraklı. Kulaklığının kablosu boynunda bir kez dolanmış. Senin bir şey söylemeni bekliyor.']],
      ipucu: 'Bir duvarı paylaşacağın insana ilk cümle, o duvarın ne kadar ince olacağını belirler.',
      choices: [
        { t: '“O zaman şarkı söylediğimde alkışlamanı bekliyorum.”', to: 'a1', set: 'umut_saka', guven: { umut: +1 }, toast: 'Umut güldü. Bandı yanlış yere yapıştırdı.' },
        { t: '“Teşekkür ederim. Sessiz olmaya çalışırım.”', to: 'a1', set: 'umut_tesekkur' },
        { t: '“Ne kadar ince? Bir fısıltı geçer mi?”', to: 'a1', set: 'duvar_sor', guven: { umut: +1 } }] },

    a1: { set: 'ev', on: ['nevzat'], lines: [
      ['umut', 'Alkışlarım. Ama notaya göre. Yanlış notada duvara vururum.', 'umut_saka'],
      ['umut', 'Rica ederim. Ama sessiz olma. Sessiz evler tuhaf olur. İnsan kendi kalbini duyar.', 'umut_tesekkur'],
      ['umut', 'Fısıltı geçer. Kahkaha geçer. Telefonda yalan söylerken sesinin incelmesi bile geçer. Hoş geldin.', 'duvar_sor'],
      [N, 'Altı numaranın kapısı açık. Eşikte Nevzat Bey bekliyor; gri bir yelek, cebinden sarkan bir anahtarlık, elinde bir kâğıt torba. Torbada simit var. Taşınana simit getirilirmiş.'],
      [N, 'Daire eski ama aydınlık. Yüksek tavanlar, tavanın köşelerinde alçıdan yapraklar. Parke her adımda başka bir nota basıyor. Salonun penceresinden karşı apartmanın çamaşırları görünüyor.'],
      [N, 'Balkonda dört saksı sardunya var. Kırmızı, pembe, bir de neredeyse beyaz. Toprakları kuru. Yaprakların kenarları sararmış ama hâlâ çiçek açıyorlar. İnatçı bir şey bu sardunyalar.'],
      ['nevzat', 'Bunlar Melahat’in. Rahmetli eşim. Otuz bir yıl bu evde oturduk. Sonra ben kızımın yanına, Kozyatağı’na taşındım. Sardunyaları götüremedim. Bu balkonu seviyorlar.'],
      [N, 'Nevzat Bey bir saksının kenarına parmağını değdiriyor. Toprağın kuruluğunu ölçüyor. Bir şey söylemiyor, yalnızca parmağını yeleğine siliyor.'],
      [N, 'Salonun duvarında, bir zamanlar bir tablonun asılı olduğu yerde, daha açık renkli bir dikdörtgen kalmış. Çivisi hâlâ duvarda. Nevzat Bey o dikdörtgene bakmıyor. Bakmamaya özen gösteriyor.'],
      [N, 'Pencerelerde mavi kadife perdeler var. Eski ama temiz. Kenarlarında el dikişi, küçük, eşit, sabırlı ilmekler. Bir perdenin eteğine minicik bir lale işlenmiş.'],
      ['nevzat', 'Perdeleri alt kattaki Saniye dikti. Kırk yıl oldu. Hâlâ sağlam. O zamanlar şeyler sağlam yapılırdı. Kiralar da insan gibiydi.'],
      [N, 'Banyonun kapısı gıcırdıyor. İçeride eski bir küvet, ayaklı. Lavabonun üstünde tek bir diş fırçası duruyor, bir bardakta. Ece’nin olmalı. Fırça sarı. Bardakta bir yer daha var; boş.'],
      [N, 'Koridorun sonunda iki kapı. Biri senin odan, kapısı açık, boş, güneşli. Öbürü kapalı. Kapının koluna bir havlu asılmış; sanki kolu saklamak için.'],
      ['nevzat', 'Ece kızımın odası. Uyuyordur. Gündüz uyur o. Bir buçuk yıldır burada. Kirasını hiç geciktirmedi. Ama hiç misafiri de olmadı. Hiç. Bir genç kız için tuhaf.'],
      [N, 'Kapalı kapının arkasından hiçbir ses gelmiyor. Uyuyan birinin nefesi bile. Nevzat Bey de dinliyor bir an. Sonra omuz silkiyor ve mutfağı gösteriyor.'],
      [N, 'Mutfağa geçiyorsunuz. Buzdolabı eski, kocaman, krem rengi. Kapağının üstünde bir mıknatıs: “Kuşadası 1998.” Mıknatısın altında, bir A4 kâğıdına el yazısıyla yazılmış bir liste.'],
      ['nevzat', 'Kira ayın beşinde. Elden. Ben bankaya inanmam, evladım. Gümrükte otuz yıl çalıştım; kâğıda inanırım, ele inanırım, ekrana inanmam.'],
      [N, 'Cebinde telefonu titriyor. Ekrana bakıyor, yüzünü buruşturuyor, kapatıyor. Telefon yeniden titriyor. Ekranda tek bir isim: “Tolga.”'],
      ['nevzat', 'Yeğenim. Emlakçı. Sözleşme yıl sonunda bitiyormuş, o zaman konuşurmuşuz, yeni rakamlar varmış. Rakamları o konuşur, ben konuşmam. Ben simit getiririm.'],
      [N, 'Simit torbasını mutfak tezgâhına koyuyor. Torbanın yanına, anahtarlıktan iki anahtar çıkarıp bırakıyor. Anahtarlıkta hâlâ bir sürü anahtar kalıyor. Biri kırmızı bir iple bağlanmış.'],
      [N, 'Tezgâhın üstündeki çekmeceyi açıyor. İçinde bir defter var: “Ev Defteri.” Melahat Hanım’ın yazısıyla, yıllar öncesinden. Doğalgaz faturaları, bir börek tarifi, bir de telefon numaraları listesi.'],
      ['nevzat', 'Bunu da Melahat tutardı. Ben atamadım. Siz de atmayın. Tarifler iyidir. İrmik helvasını deneyin. Ben deneyemedim. Yalnız insan helva yapmaz.'],
      [N, 'Defteri çekmeceye geri koyuyor. Çekmeceyi kapatırken eli bir an kapağın üstünde kalıyor. Sonra çekiyor. Kalkıyor. Belinden bir ses geliyor, eski bir menteşe gibi.'],
      [N, 'Kapıya doğru yürüyor, eşikte duruyor. Balkona doğru bir kez daha bakıyor. Ağzını açıyor, sonra kapatıyor. Sanki bir şey isteyecek de istemekten utanıyor.']],
      ipucu: 'Yaşlı bir adamın gözünün balkonda kalması bir şey ister. Kâğıda inanan birine kâğıt sormak da bir şeydir.',
      choices: [
        { t: '“Sardunyaları ben sularım, Nevzat Bey. Söz.”', to: 'a2', set: 'sardunya', guven: { nevzat: +1 }, toast: 'Nevzat Bey’in bıyığı kıpırdadı.' },
        { t: '“Yeni rakamları yazılı alabilir miyim? Ben de kâğıda inanırım.”', to: 'a2', set: 'yazili' },
        { t: '“Bu evin başka kimde anahtarı var?”', to: 'a2', set: 'anahtar_sor' }] },

    a2: { set: 'ev', on: ['ece'], lines: [
      ['nevzat', 'Sabah suyu sever. Akşam değil. Melahat sabah sulardı, kahvesini içerken. Sen de öyle yap.', 'sardunya'],
      [N, 'Nevzat Bey bunu söylerken kapının kolunu bırakmıyor. Sonra bırakıyor ve merdivenden yavaş yavaş iniyor. Her basamakta bir kez duruyor.', 'sardunya'],
      ['nevzat', 'Yazılı. Tabii. Tolga’ya söylerim. Tolga her şeyi yazar zaten. Bazen ben söylemeden yazar.', 'yazili'],
      ['nevzat', 'Bende bir takım var. Ece kızımda bir takım. Şimdi sende bir takım. Başka kimse yok. Olmaması lazım.', 'anahtar_sor'],
      [N, 'Kırmızı iplinin üstünde başparmağı bir an duruyor. “Olmaması lazım” derken neden duraksadı? Sormana kalmadan kapı kapanıyor.', 'anahtar_sor'],
      [N, 'Akşam yedi. Kutuların yarısı açık, yarısı kapalı. Yatağın henüz yok; şiltenin üstünde oturuyorsun. Ece’yi daha hiç görmedin. Yalnızca mesajlarını gördün.'],
      [N, 'İlandan tanıştınız. “Sigara içmeyen, sessiz, düzenli ev arkadaşı arıyorum. Gece çalışıyorum. Evcil hayvan yok. Bitki olabilir.” Sesli görüşmede on dört dakika konuştunuz. On ikisinde o soru sordu.'],
      [N, 'Ece’nin ilk sorusu şuydu: “Gece dörtte kapı sesi seni uyandırır mı?” Sen “Hayır” dedin. Bilmiyordun. Şimdi kutuların arasında oturmuş, kapıyı dinliyorsun.'],
      [N, 'Ece’nin odasının kapısı hâlâ kapalı. Kolundaki havlu hâlâ orada. Öğleden beri hiç açılmadı. Saat beşte kapının önünden geçerken içeriden bir ses duydun. Bir öksürük mü? Sonra sessizlik.'],
      [N, 'Ama Ece altıda dışarıdan geliyor. Demek içeride değilmiş. Demek öksürük başka bir şeymiş. Eski evler öksürür. Borular, parkeler, pencereler. Öyle diyorsun kendine.'],
      [N, 'Kapıda anahtar dönüyor. Bir kez değil, iki kez. Ece kapıyı içeriden de iki kez kilitliyor. Sonra ayakkabılarını çıkarıp ayakkabılığa yan yana diziyor. Topuklar aynı hizada.'],
      [N, 'Uzun boylu, saçları arkada sıkıca toplanmış. Hardal renkli bir mont, montun cebinde bir kulaklık kablosu. Üstünden hafif, sıcak bir koku geliyor. Ekmek mi? Bir an öyle sanıyorsun.'],
      ['ece', 'Merhaba. Ben Ece. Hoş geldin. Kutuların için üzgünüm, yardım edemedim. Vardiya.'],
      [N, 'Elini uzatıyor. Elleri kuru, parmak uçları hafif çatlak. Tırnakları kısacık kesilmiş. Sıkıyor ve hemen bırakıyor.'],
      ['ece', 'Çağrı merkezi. Gece vardiyası. Bir bankanın kayıp kart hattı. İnsanlar gece üçte kartlarını kaybeder, bilmezsin. Ben de gündüz uyurum.'],
      [N, 'Mutfağa geçiyor, bir bardak su dolduruyor, ayakta içiyor. Bardağı yıkıyor, kuruluyor, yerine koyuyor. Bütün bunlar on beş saniye sürüyor. Bir saatin içinde yaşayan biri gibi.'],
      ['ece', 'Kutuların kaç tane? On iki mi? Ben buraya iki valizle geldim. Bir buçuk yıl oldu, hâlâ iki valiz. Eşyalar insanı bir yere bağlar. Ben bağlanmayı sevmem.'],
      [N, 'Kutularından birinin kapağı açık. İçinde fakülteden kalma bir maket, kartondan bir apartman. Ece eğilip bakıyor. Maketteki minicik balkona, minicik bir saksı yapıştırmışsın.'],
      ['ece', 'Bunu sen mi yaptın? Saksısı bile var. Ben de bir şey yapardım eskiden. Elimle. Neyse. Önemli değil.'],
      [N, 'Ne yapardı? Sormana fırsat kalmıyor. Doğruluyor, montunun cebini yokluyor; bir şey arar gibi. Bulamıyor. Elini cebinden boş çıkarıyor.'],
      [N, 'Buzdolabına yürüyor ve Nevzat Bey’in listesinin hemen yanına, kendi listesini yapıştırıyor. Hazırlamış. Bilgisayarda yazılmış, çıktısı alınmış, kenarları düzgün kesilmiş.'],
      [N, '“Kural 1: Dolabın üst rafı benim, alt rafı senin. Kural 2: Kapım kapalıysa çalma. Kural 3: Gece dörtte gelirsem bir şey sorma. Kural 4: Bulaşık aynı gün.”'],
      [N, 'Kendi odasının kapısını açıyor, içeri giriyor ve kapıyı kapatıyor. Sonra içeriden bir kilit sesi. Bir dakika sonra kapı yeniden açılıyor. Başını uzatıyor.'],
      ['ece', 'Bir şey eklemek istersen, listenin altında yer var. Kalem buzdolabının üstünde. Bir de... kusura bakma, ben kapıyı kilitlerim. Alışkanlık. Seninle ilgili değil.'],
      [N, 'Buzdolabının üstünde bir kalem var gerçekten. Kurşun kalem. Ucu yeni açılmış. Listenin altında beş satır boşluk bırakılmış. Ne yazacaksın?']],
      ipucu: 'Kuralları yazan kişiye kendi kuralını yazmak bir ortaklıktır. Kural 3’ü sormak ise bir kapıyı zorlamak.',
      choices: [
        { t: 'Altına yaz: “Kural 5: Pazar kahvaltısı ortak.”', to: 'a3', set: 'kural_ekle', guven: { ece: +1 }, toast: 'Ece listeye uzun uzun baktı.' },
        { t: 'Hiçbir şey yazma. “Tamam, anlaştık” de.', to: 'a3', set: 'kural_kabul' },
        { t: '“Kural 3 neden var? Dörtte ne oluyor?”', to: 'a3', set: 'kural_soru', guven: { ece: -1 } }] },

    a3: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      ['ece', 'Pazar kahvaltısı. Ben pazar sabahı altıda gelirim. Yedide uyurum. Kahvaltıyı sekizde yaparsak... uyumam. Olur. Bir kere olur.', 'kural_ekle'],
      [N, 'Kalemi senden alıyor ve senin cümlenin yanına küçük bir yıldız çiziyor. Yıldızın bir ucu biraz uzun. Kendisi de fark ediyor ve bırakıyor.', 'kural_ekle'],
      ['ece', 'Teşekkür ederim. Kurallar bitince insanlar rahat eder. Ben rahat insanları severim.', 'kural_kabul'],
      ['ece', 'Dörtte vardiya biter. Eve gelirim. Yorgunumdur. Konuşmak istemem. Bu kadar. Başka bir şey yok.', 'kural_soru'],
      [N, '“Başka bir şey yok” derken gözleri kapıya kayıyor. Kendi kapısına. Sonra yeniden sana. Gülümsüyor ama gülümsemesi bir saniye geç geliyor.', 'kural_soru'],
      [N, 'Ece biraz sonra odasından çıkıyor. Üstünü değiştirmiş; siyah bir pantolon, siyah bir tişört, saçları yine sıkı. Kulaklığını takıyor ama müzik açmıyor. Kapıda bir an sana dönüyor.'],
      ['ece', 'Buzdolabında ne varsa ye. Alt raf senin ama üst raftan da alabilirsin. Yalnızca söyle. Söylersen sorun olmaz. Söylemezsen... kimse bilmez zaten. Neyse. İyi geceler.'],
      [N, 'Gece on bir. Ece çıkmış; montunu, çantasını alıp, kapıyı dışarıdan iki kez kilitleyip. Ev senin. İlk gece.'],
      [N, 'Şiltenin üstünde, kulaklıksız müzik dinliyorsun. Telefonun hoparlörü küçük ama oda yankılı. Şarkının nakaratında sen de söylemeye başlıyorsun. Kimse yok nasılsa.'],
      [N, 'Duvara bir şey vuruyor. Bir kez. Hafif. Parmak eklemiyle. Müziği durduruyorsun. Duvar susuyor. Müziği açıyorsun. Duvar yeniden vuruyor; bu kez iki kez, ritimle.'],
      [N, 'Duvarın öbür tarafında Umut’un odası var. Ses geçiyor; bu kez sen de duyuyorsun. Biri yavaşça, alçak sesle konuşuyor: “Bölüm on iki. Baştan alıyorum. Konuğumuz bugün...”'],
      [N, 'Kayıt yapıyor. Senin şarkın onun kaydına girmiş olmalı. Konuğun cümlesinin tam ortasına bir nakarat.'],
      [N, 'Bir an hiçbir şey olmuyor. Sonra Umut’un sesi yeniden başlıyor, yine baştan: “Bölüm on iki.” Sesi sabırlı. Bunu kaç kez baştan aldığını düşünüyorsun. Kaç kez senin yüzünden.'],
      [N, 'Telefonu elinde, duvara bakıyorsun. Duvar eski bir sıvayla kaplı; bir yerinde ince bir çatlak, tavandan yere doğru iniyor. Çatlağın öbür ucunda bir mikrofon, bir masa, bir insan var.'],
      [N, 'Telefonuna bakıyorsun. Ece’den bir mesaj var, on biri beş geçe: “Ocağı kapattın mı? Ben kapattım ama sen de bak. Eski ocak.” Ocağa bakıyorsun. Kapalı. İki kez kapalı.'],
      [N, 'Duvar yeniden susuyor. Sonra çok hafif, neredeyse duyulmayacak kadar hafif, bir tık. Bir soru gibi. Duvarın öbür tarafındaki kişi cevap bekliyor.']],
      ipucu: 'Bir duvar bir dil olabilir. İlk kelimeyi kim söylerse o dilin kurallarını da o koyar.',
      choices: [
        { t: 'Duvara bir kez tıkla. Özür gibi.', to: 'a3b', set: 'duvar_tik', guven: { umut: +1 }, toast: 'Duvar iki kez tıkladı. Sanki “tamam” dedi.' },
        { t: 'Müziği biraz daha aç. Burası senin evin de.', to: 'a3b', set: 'duvar_inat', guven: { umut: -1 } },
        { t: 'Bir kâğıda “Pardon. Saat kaça kadar kayıt?” yaz, kapısının altından at.', to: 'a3b', set: 'duvar_not', guven: { umut: +1 } }] },

    a3b: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı. Uyuyamıyorsun. Yeni evlerde ilk gece kimse uyuyamaz; tavanın lekelerini ezberlemek gerekir. Seninkinde bir leke var, köşede. İtalya’ya benziyor. Çizmenin ucu kırık.'],
      [N, 'Kalkıp evi dolaşıyorsun. Çıplak ayakla. Parke her adımda başka bir şey söylüyor. Koridorun ortasındaki tahta en yüksek sesle konuşan. Onu aklına yazıyorsun. Gece dörtte lazım olabilir.'],
      [N, 'Mutfakta buzdolabı uğulduyor. Kendi kendine, bir kedi gibi. Arada bir titriyor ve susuyor, sonra yeniden başlıyor. Kapağındaki iki liste, Nevzat Bey’inki ve Ece’ninki, yan yana. Biri el yazısı, biri bilgisayar.'],
      [N, 'Ece’nin listesinin altına bakıyorsun. Boşluğun bir yerinde, silgiyle silinmiş bir satırın izi var. Işığa tutuyorsun. Kalemin bastırdığı çukurlar okunuyor: “Kural 5: Çatı kapısını aç”'],
      [N, 'Cümle orada bitiyor. Açma mı? Açık bırakma mı? Silgi geri kalanını yemiş. Çatı kapısı hangi kapı? Bu apartmanın bir çatısı var mı?'],
      [N, 'Balkona çıkıyorsun. Gece serin. Sardunyaların yaprakları parmaklarına sürtünüyor, yeşil, keskin bir koku bırakıyor. Karşı apartmanda yalnızca bir pencere yanık. İçeride biri ütü yapıyor.'],
      [N, 'Yan balkonda, bir karış ötede, Umut’un mikrofon standı duruyor. Üstüne bir çorap geçirilmiş; rüzgâr sesi girmesin diye. Balkonların arasında bir karış boşluk ve altında üç katlık bir karanlık.'],
      [N, 'Yan balkonun kapısı aralık. İçeriden ekran ışığı geliyor, mavi. Bir klavye tıkırtısı. Sonra Umut’un sesi, kendi kendine, çok alçak: “Burada öksürmüş. Burada da. Adam her cümlede öksürüyor.”'],
      [N, 'Gülümsüyorsun. Sesini çıkarmadan. Sonra yukarı bakıyorsun. Apartmanın çatısında, saçağın hemen altında, küçük bir pencere var. Çatı arası penceresi. Karanlık.'],
      [N, 'Ya da tam karanlık değil. Bir saniyeliğine, pencerenin camında küçük bir ışık kıpırdıyor. Bir telefon ekranı gibi. Sonra sönüyor. Gözlerini kırpıyorsun. Pencere yine karanlık.'],
      [N, 'Yorgunsun. Göz yanılsaması. Karşı apartmanın ütüsünün yansıması. İçeri giriyorsun, balkon kapısını kapatıyorsun. Kapıyı kilitlemeden önce bir an duruyorsun. Kilitliyorsun. İki kez.']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['ege'], lines: [
      [N, 'Sabah duvarın üstünde, senin tarafında, bantla yapıştırılmış küçük bir kâğıt buluyorsun. Gece Umut kapını çalmamış; balkondan uzanıp camına yapıştırmış.', 'duvar_tik'],
      [N, 'Kâğıtta tek satır: “Tık iki kez: tamam. Tık üç kez: kayıttayım. Tık bir kez: iyi geceler.” Altında küçük bir kulaklık çizimi.', 'duvar_tik'],
      [N, 'Sabah kapının altında bir kâğıt var. Senin kâğıdın değil; onun cevabı. “Kayıt gece birde biter. Sabah onda başlar. Aradaki saatler senin. U.”', 'duvar_not'],
      [N, 'Sabah kapının önünde bir şey yok. Merdivende Umut’la karşılaşıyorsun. Kulaklığı kulağında. Başıyla selam veriyor, durmuyor.', 'duvar_inat'],
      [N, 'Fincan, Moda’da bir yokuşun ortasında küçük bir kafe. Altı masa, bir tezgâh, bir de kapının önünde iki tabure. Kahve makinesi hırıldar. Sahibi Sevim Abla ona “dede” der.'],
      [N, 'Önlüğünü bağlıyorsun. Saat dokuz. Vardiyayı Ege’yle paylaşıyorsun. Ege yok. Ege hiçbir vardiyaya zamanında gelmedi. Bu kafede çalışan herkes bunu biliyor.'],
      [N, 'Dokuzu on yedi geçe kapı açılıyor. Ege, bir elinde bisiklet kaskı, öbüründe yarım bir poğaça, içeri koşarak giriyor. Önlüğünü ters bağlıyor. Fark ediyor. Düzeltmiyor.'],
      ['ege', 'Vapur! Vapur kaçtı, sonra bir martı poğaçamı istedi, sonra bisikletin zinciri... Neyse. Sen buradasın. Sen her zaman buradasın. Seni seviyorum. Kahve yapar mısın?'],
      [N, 'İlk müşteri bir latte istiyor. Ege süt köpürtüyor ve fincanın üstüne bir kalp çizmeye çalışıyor. Ortaya çıkan şey bir kalp değil. Bir patates. Ege bunu da gururla servis ediyor.'],
      [N, 'Saat onda bir kadın giriyor, kucağında bebek. Bebek ağlıyor. Ege tezgâhın arkasından bir kaşık ve bir kavanoz kapağıyla ritim tutmaya başlıyor. Bebek susuyor. Kadın gülüyor. Ege eğilip selam veriyor.'],
      [N, 'Kadın çıkınca Ege sana dönüyor. “Gördün mü? Ses haritası. Her sesin bir işi var. Kapak sesi bebek susturur. Vapur düdüğü insanları acele ettirir. Kapı zili de insanı korkutur.”'],
      [N, 'Ege’yle aynı fakültedesiniz. İletişim tasarımı, son sınıf. Ege seninle aynı derste, hep arka sırada, hep çizim yapıyor. Hocaların çoğu onun adını hatırlamıyor ama çizimlerini hatırlıyor.'],
      [N, 'Saat on bir. Kafe doluyor. Bir masada iki kız ders çalışıyor, arada bir telefonlarına bakıp çığlık atıyorlar. Bir masada yaşlı bir adam gazete okuyor; gazeteyi her sayfada sertçe silkeliyor.'],
      [N, 'Kapıdan bir adam giriyor. Takım elbiseli, telefonu kulağında. Kahve sipariş etmiyor; yalnızca sesli konuşuyor. “Moda’ya beş dakika diyeceğiz. Tarihi bina. Yüksek tavan. Günlüğü iki bin beş yüzden açarız.”'],
      [N, 'Telefondaki kişi bir şey diyor. Adam gülüyor. “Kiracı mı? Kiracı sorun değil. Kiracı gider. Amca yaşlı, ben hallederim.” Sonra ceketini düzeltiyor, kapıdan çıkıyor. Bir nane sakızı kokusu bırakıyor arkasında.'],
      [N, 'Ege kapının arkasından bakıyor. “Emlakçılar” diyor. “Hepsi aynı parfümü sıkıyor. Toptan alıyorlar herhalde.” Sonra tezgâhı siliyor; yalnızca bir yerini, aynı yerini, üç kez.'],
      ['ege', 'Bir şey soracağım. Bitirme projesi. Grup arkadaşım Erasmus’a gitti. Portekiz. Beni bir mesajla bıraktı. “Bol şans.” Bol şans! Benim bir ortağa ihtiyacım var. Düzenli birine.'],
      [N, 'Ege tezgâha yaslanıyor, kaskını tezgâhın altına itiyor. Proje konusu bir defterin arkasına karalanmış: “Bir semtin sesleri: Kadıköy’ün haritası, kulakla çizilmiş.”'],
      ['ege', 'Sesleri kaydedeceğiz, sonra onları çizeceğiz. Vapurun düdüğü, çarşıdaki balıkçı, eski apartmanların merdivenleri. Sen düzenlersin, ben çizerim. Mükemmel bir evlilik.'],
      [N, 'Sevim Abla mutfaktan başını uzatıp “Evlilik mi?” diye soruyor. Ege “Akademik” diye cevap veriyor. Sevim Abla gözlerini deviriyor ve geri giriyor.'],
      [N, 'Ege sana bakıyor. Yarım poğaçası elinde. Kahverengi gözleri, bir şey istediğinde iki beden büyüyor. Patates biçimli bir latte köpüğü gibi; kusurlu ve tatlı.']],
      ipucu: 'Dağınık birine ortak olmak, onun dağınıklığına da ortak olmak demek. Şart koymak da bir ortaklık biçimidir.',
      choices: [
        { t: '“Tamam, ortağız. Ama kayıtları ben saklarım.”', to: 'a5', set: 'ege_ortak', guven: { ege: +1 }, toast: 'Ege poğaçasını sana uzattı. Yarısını.' },
        { t: '“Kusura bakma. Bu dönem kendi projemi yapacağım.”', to: 'a5', set: 'ege_ret', guven: { ege: -1 } },
        { t: '“Bir şartla: bir hafta boyunca vardiyaya zamanında gel.”', to: 'a5', set: 'ege_sart' }] },

    a5: { set: 'sokak', mood: G, on: ['anne?anne_durust'], lines: [
      ['ege', 'Kayıtlar senin, çizimler benim, kahve Sevim Abla’nın. Anlaştık. Bunu bir peçeteye yazalım mı? Yok, yazmayalım. Peçeteler kaybolur.', 'ege_ortak'],
      ['ege', 'Anlıyorum. Gerçekten. Düzenli insanlar düzenli projeler yapar. Ben Portekiz’e bir kartpostal yazarım. “Bol şans” yazarım.', 'ege_ret'],
      [N, 'Ege gülümsüyor ama süt sürahisini biraz sert bırakıyor. Sonraki latteye kalp bile çizmeye çalışmıyor.', 'ege_ret'],
      ['ege', 'Bir hafta mı? Bir hafta! Bu bir hapis cezası. Kabul. Yarın sekiz elli dokuzda buradayım. Dokuzda değil. Sekiz elli dokuzda.', 'ege_sart'],
      [N, 'Öğle arası. Kadıköy çarşısında, balıkçıların önünden geçiyorsun. Tezgâhlarda istavritler gümüş gibi. Balıkçı biri bir kova suyu yere döküyor; su ayakkabının burnuna kadar geliyor.'],
      [N, 'Telefonun çalıyor. Ekranda “Annem.” Telefonu açmadan önce derin bir nefes alıyorsun. Annenle konuşmak, merdivenden kutu taşımak gibi. Nefesini ayarlamalısın.'],
      ['anne', 'Yerleştin mi? Ev temiz mi? Kız mı erkek mi o ev arkadaşı, söylemedin. Ne iş yapıyor? Ailesi kim? Annesinin telefonunu al bana.'],
      [N, 'Sesi telefonun hoparlöründen taşıyor; yanındaki balıkçı bile başını kaldırıyor. Annenin arkasında televizyon açık. Bir yarışma programı. Biri bir şeyi yanlış biliyor.'],
      ['anne', 'Bak, kuzenin Burak bankaya girdi. Kadrolu. Teyzen dün aradı, iki saat anlattı. Sen hâlâ kafede kahve yapıyorsun. Dört yıl okudun, kahve yapıyorsun.'],
      [N, 'Annenin sesi bir an yumuşuyor. Arkadaki televizyonun sesini kısıyor. “Baban da soruyor” diyor. “Söylemiyor ama soruyor. Akşam yemeğinde senin sandalyene bakıyor.”'],
      [N, 'Babanın sandalyeye bakışını biliyorsun. Gazetesinin üstünden, gözlüğünü indirmeden. Hiçbir şey söylemeden. Bir şey söylemeyi sizin evde annen üstlenmiştir; baban yalnızca bakar.'],
      ['anne', 'Reçelleri yedin mi? Vişneyi kendim topladım. Tek başına yeme dedim. Paylaş, insanlar reçelden tanır birbirini. Ev arkadaşına ver.'],
      [N, 'Annen bunu her telefonda söyler. Reçel bir dil, ona göre. Komşuya reçel götürülür, yeni gelin reçelle karşılanır, küsler reçelle barışır. Annenin dünyasında bir kavanoz reçel bir anlaşmadır.'],
      [N, 'Bir balıkçı bağırıyor: “Taze, taze, canlı!” Annen “Neredesin sen? Balık mı alıyorsun? Kadıköy’de balık pahalı, sakın alma” diyor.'],
      [N, 'Ece hakkında ne biliyorsun ki? Yirmi yedi yaşında. Gece çalışıyor. Kapısını kilitliyor. Ekmek kokuyor. Annen bir cevap bekliyor ve annenin beklemesi uzun sürmez.']],
      ipucu: 'Annene anlattığın şey, annenin ilk ziyaretinde kapıdan girecek şeydir.',
      choices: [
        { t: '“Adı Ece. Gece çalışıyor. Kapısını kilitliyor ama iyi biri galiba.”', to: 'a6', set: 'anne_durust', toast: 'Annen “galiba” kelimesini not etti.' },
        { t: '“Anne, tek başıma yaşıyorum aslında. Ev arkadaşı sonra gelecek.”', to: 'a6', set: 'anne_yalan' },
        { t: '“Anne, Burak’a tebrikler. Hattım çekmiyor, sonra ararım.”', to: 'a6', set: 'anne_kacir' }] },

    a6: { set: 'sokak', mood: 'gece', on: [], lines: [
      ['anne', 'Gece mi? Gece çalışan kızdan hayır gelmez. Kapı kilitleyen kızdan hiç gelmez. Ben ona bir börek yaparım, anlarım kim olduğunu.', 'anne_durust'],
      ['anne', 'Tek başına mı? İstanbul’da tek başına? Aman. Kapını iki kez kilitle. Yoğurdu açık bırakma. Bana her akşam mesaj at.', 'anne_yalan'],
      [N, 'Yalanın ağzından çıkarken balıkçı yine bağırıyor: “Canlı, canlı!” Annen bir şey sezmiş gibi susuyor. Sonra kapatıyor.', 'anne_yalan'],
      [N, 'Telefonu kapatıyorsun. On saniye sonra mesaj: “Hat çekiyordu. Ben duydum balıkçıyı. Burak’a sen ara.” Annen hattı değil, seni dinliyor.', 'anne_kacir'],
      [N, 'Vardiyadan sonra eve yürüyorsun. Moda’dan Yeldeğirmeni’ne yirmi dakika. Akşam serin. Sokak lambaları yanmaya başlıyor; biri yanıyor, biri yanmıyor, biri yanıp sönüyor.'],
      [N, 'Yeldeğirmeni’nin dar sokaklarında duvarlar resimli. Bir duvarda kocaman bir kadın yüzü, gözleri kapalı. Bir duvarda bir balina, gökyüzünde yüzüyor. Bir duvarda yalnızca bir cümle: “Burada da biri yaşıyor.”'],
      [N, 'Köşeyi dönünce bir fırın var. Gece Fırını. Vitrini buğulu, içerisi sarı ışıklı. Kapısının önünde tahta kasalar. Kasalarda sıcak ekmek, dumanı soğuk havaya karışıyor.'],
      [N, 'Fırının arka kapısı açık. İçeride biri hamur yoğuruyor; sırtı sana dönük. Saçları arkada sıkıca toplanmış, bir bone altında. Kolları omzuna kadar una bulanmış. Radyoda eski bir şarkı.'],
      [N, 'Hamuru yoğuran kişi şarkıya eşlik ediyor. Sesi alçak, temiz, biraz kısık. Bir an duruyorsun. Ses tanıdık mı? Bugün o kadar çok yeni ses duydun ki hepsi birbirine karışıyor.'],
      [N, 'Bir adam fırının içinden “Kızım, ekmekler yanıyor!” diye bağırıyor. Hamurcu dönmeden “Yanmıyor, Cemal Abi, kızarıyor” diye cevap veriyor. İkisi de gülüyor. Sen yürümeye devam ediyorsun.'],
      [N, 'Fırından iki sokak sonra Lale Apartmanı. Bakkal kapanmış. Apartmanın kapısı yine bir kâğıtla aralık tutulmuş. Kim tutuyor bu kapıyı açık? Neden? Kâğıdı çekiyorsun. Kapı kapanıyor. Kilitleniyor.'],
      [N, 'Merdivenden çıkarken üstünde bir ses duyuyorsun. Yukarıda, senin katının da üstünde. Bir kapı mı? Bir adım mı? Merdiven ışığı sönüyor. Düğmeyi arıyorsun. Bulduğunda ses de bitmiş.']],
      next: 'a6r' },

    a6r: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Akşam dokuz. Vardiyadan döndün. Ayakların ağrıyor; Sevim Abla’nın kahve makinesi bugün üç kez arıza verdi. Aklında yalnızca bir şey var: ekmek, peynir ve annenin vişne reçeli.'],
      [N, 'Buzdolabını açıyorsun. Işık titreyerek yanıyor. Alt raf senin. Peynir yerinde. Yoğurt yerinde. Altı kavanozdan beşi yerinde. Vişne reçeli yok.'],
      [N, '“Bunu tek başına yeme” yazan kavanoz. Sabah buradaydı. Kahvaltıda kapağını açmadın bile; akşama sakladın. İlk akşam yemeği için.'],
      [N, 'Üst rafa bakıyorsun. Ece’nin rafı. Düzgün dizilmiş üç şey var: bir paket tereyağı, bir kutu yumurta, bir de üstünde Ece’nin adı yazılı bir kap. Kap boş.'],
      [N, 'Tezgâhta bir kaşık var. Yıkanmış, kurulanmış, yerine konmamış. Kaşığın yanında bir ekmek kırıntısı. Kırıntı taze.'],
      [N, 'Ece’nin kapısı kapalı. Kilitli. Içeriden ses gelmiyor. Montu askıda yok, ayakkabıları ayakkabılıkta yok. Çıkmış. Saat dokuz. Vardiyası on birde başlamıyor muydu?'],
      [N, 'Ekmek kırıntısını parmağının ucuyla alıyorsun. Bu evde ekmek yok. Sabah sen almadın; bakkala uğramayı unuttun. Ece’nin rafında ekmek yok. Kırıntı nereden geldi?'],
      [N, 'Kırıntıyı kokluyorsun. Kendini aptal hissediyorsun ama kokluyorsun. Sıcak bir koku. Fırından yeni çıkmış bir şeyin kokusu. Ece’nin üstündeki koku gibi.'],
      [N, 'Belki bir yanlış anlama. Belki reçeli sen başka bir yere koydun. Dolapları açıyorsun. Kutuları açıyorsun. Hayır. Reçel yok. Kaşık var, kırıntı var, kavanoz yok.'],
      [N, 'Telefonunu elinde tutuyorsun. Ekranda Ece’nin adı. İlk gece. İlk kavanoz. Kural 1: Dolabın üst rafı benim, alt rafı senin. Alt raf senindi.']],
      ipucu: 'Bir ev arkadaşına ilk suçlama nasıl söylenirse, sonrakiler de öyle söylenir. Sessizlik de bir yöntemdir.',
      choices: [
        { t: 'Ece’ye yaz: “Vişne reçelimi gördün mü?”', to: 'a7', set: 'recel_mesaj', guven: { ece: -1 } },
        { t: 'Buzdolabına bir post-it: “Reçel nerede? Kendisi çok üzgün.”', to: 'a7', set: 'recel_postit', guven: { ece: +1 } },
        { t: 'Hiçbir şey söyleme. Kalan kavanozlarına kâğıt bant yapıştır, üstüne tarih yaz.', to: 'a7', set: 'etiket' }] },

    a7: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Mesaj iletildi. Okundu. İki mavi tik. Üç nokta beliriyor, kayboluyor, yeniden beliriyor. Sonra hiçbir şey. Ece okudu ve cevap vermedi.', 'recel_mesaj'],
      [N, 'Post-it’i yapıştırıyorsun. Altına üzgün bir kavanoz çiziyorsun; gözleri, damla gibi bir gözyaşı. Çizimin kötü. Ama kavanoz gerçekten üzgün görünüyor.', 'recel_postit'],
      [N, 'Beş kavanozun her birine bant yapıştırıyorsun. Tarih, saat. Kendini dedektif gibi hissetmiyorsun. Kendini annen gibi hissediyorsun. Bu daha kötü.', 'etiket'],
      [N, 'Çöpü indirmek için merdivene çıkıyorsun. Merdiven ışığı otomatik; otuz saniye yanıyor, sonra sönüyor. İkinci katta sönüyor. Karanlıkta bir çift göz yanıp sönüyor.'],
      [N, 'Kedi. Kocaman, gri, tombul bir kedi. İkinci katın sahanlığında, bir paspasın üstünde, bir firavun gibi oturuyor. Paspasta “Hoş geldiniz” yazıyor. Kedinin yüzünde yazmıyor.'],
      [N, 'İki numaranın kapısı aralık. Kapıdan bir kadın başı uzanıyor. Beyaz saçlar topuz, topuzda bir tığ. Gözlükleri burnunun ucunda, gözlükten değil gözlüğün üstünden bakıyor.'],
      ['saniye', 'Işığı yeniden yak, {kh}. Düğmesi orada, duvarda, kedinin kafasının hizasında. Paşa karanlığı sever, ben sevmem. Sen altı numarasın, değil mi? Yeni gelen.'],
      [N, 'Işığı yakıyorsun. Saniye Teyze kapıyı biraz daha açıyor. İçeride bir dikiş makinesi, makinenin üstünde yarım kalmış bir perde. Duvarlarda fotoğraflar, fotoğraflarda düğünler.'],
      ['saniye', 'Kırk yıl terzilik yaptım. Bu apartmanın bütün perdelerini ben diktim. Melahat’inkiler dahil. Sizin salonda mavi kadife var mı hâlâ? Var mı? Ben diktim.'],
      ['saniye', 'Ben bu merdivende her sesi bilirim, {kh}. Nevzat’ın bastonu üç vuruş. Umut’un ayakkabısı sürür. Ece kızın adımları hızlı, hep hızlı. Senin adımın daha yok bende. Yazacağım.'],
      [N, 'Elinde küçük, kareli bir defter var. Kalemini topuzundan çıkarıyor. Tığ değilmiş, kalemmiş. Defterin bir sayfasına bir şey yazıyor. Tarihi görüyorsun. Bugünün tarihi.'],
      [N, 'Defterin önceki sayfalarını hızla çeviriyor. Her sayfada saatler, oklar, kısaltmalar. “N. 3 vuruş, 14.10.” “Ü. sürüyor, 23.40.” “E. hızlı, 04.15.” Bir apartmanın kalp atışları gibi.'],
      ['saniye', 'Bunu kimse bilmez. Sen de bilme. Ama bir gün bir şey kaybolursa, bir gün biri bir şey sorarsa, ben bilirim. Otuz yıl önce Paşa’nın annesinin mamasını çalan çocuğu ben buldum.'],
      [N, 'Paşa adını duyunca başını kaldırıyor. Sonra sıkılıyor ve yeniden indiriyor. Bu kedi bütün hikâyeleri dinlemiş; hiçbiri onu artık şaşırtmıyor.'],
      [N, 'Saniye Teyze çöp torbanı işaret ediyor. “Çöpü kapının önüne bırakma. Sabah yedide Recep gelir, toplar. Recep kapıcı değil, kapıcının oğlu. Kapıcı öldü. Apartmanın kapıcısı yok artık. Benim defterim var.”'],
      [N, 'Merdivenin yukarısına bakıyor. Senin katının da yukarısına. Orada bir kat daha var mı? Bir sahanlık, küçük, bir de demir bir kapı. Demir kapının üstünde paslı bir asma kilit.'],
      ['saniye', 'Orası çatı arası. Eskiden çamaşır asardık. Sonra Nevzat kilitledi; çocuklar çıkıp sigara içiyormuş. Anahtarı Nevzat’ta. Bir de... neyse. Kimse çıkmaz oraya artık.'],
      ['saniye', 'Dün gece de biri çıktı yukarı. Dörde doğru. Hafif adım. Ece’nin adımı değildi. Belki de oydu, yorgundu. Yaşlandım. Kulaklarım artık eskisi gibi dikiş tutmuyor.'],
      [N, 'Paşa paspasın üstünden kalkıp senin ayağına sürtünüyor. Çöp torbanı kokluyor. Saniye Teyze sana bakıyor; bir soruyu tartıyor gibi. Senin de sorabileceğin bir sürü şey var.']],
      ipucu: 'Bir apartmanın hafızası bazen ikinci katta oturur. Neyi sorduğun, onun defterine ne yazacağını belirler.',
      choices: [
        { t: '“Benden önce bu evde kim oturuyordu?”', to: 'a8', set: 'saniye_eski' },
        { t: '“Ece’yi tanıyor musunuz? Nasıl biri?”', to: 'a8', set: 'saniye_ece' },
        { t: '“Yarın pazara gidiyorsanız çantanızı ben taşıyayım.”', to: 'a8', set: 'saniye_canta', toast: 'Saniye Teyze defterine bir yıldız çizdi.' }] },

    a8: { tel: { ad: 'Ece', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      ['saniye', 'Melahat öldükten sonra iki yıl boş kaldı. Sonra bir çift geldi, altı ay durdu. Sonra bir öğrenci, üç ay. Sonra Ece. Bu ev kimseyi tutmaz, {kh}. Ya da kimse bu evi tutmaz.', 'saniye_eski'],
      ['saniye', 'Ece kız iyidir. Kibar. Bana ekmek getirir, sabahları. Sıcak ekmek. Hangi çağrı merkezi sıcak ekmek verir, bilmem. Sormam. Ben sormam. Yazarım.', 'saniye_ece'],
      ['saniye', 'Pazartesi pazarı. Sekizde. Çantam tekerlekli ama tekerleği yamuk. Gelirsen sana kurabiye yaparım. Ve sana bir sır söylerim. Küçük bir sır. Apartman sırrı.', 'saniye_canta'],
      [N, 'Gece. Şiltenin üstünde uyumaya çalışıyorsun. Duvardan ses gelmiyor; Umut’un kaydı bitmiş. Sokaktan bir motosiklet geçiyor. Uzaktan bir vapurun düdüğü.'],
      [N, 'Telefonunda annenden bir mesaj: “Uyudun mu? Kapıyı kilitledin mi? İki kez kilitle.” Bir dakika sonra: “Reçeli ev arkadaşınla paylaştın mı?” Cevap yazmıyorsun. Reçel bir yarayı kaşıyor.'],
      [N, 'Bir mesaj daha geliyor, bu kez Ege’den. Bir fotoğraf: kafenin kapısının önünde, sabah ışığında, bir saat. Saat sekiz elli sekizi gösteriyor. Altında: “Provası. Yarın gerçeği.”', 'ege_sart'],
      [N, 'Bir mesaj daha geliyor, bu kez Ege’den. Bir çizim: kulaklı küçük bir kalp, bir vapurun bacasından çıkıyor. Altında: “Proje logosu. Ortağımın onayına sunulur.”', 'ege_ortak'],
      [N, 'Duvarın öbür tarafından çok hafif bir tık geliyor. Bir kez. İyi geceler.', 'duvar_tik'],
      [N, 'Uyuyorsun. Ne kadar? Bilmiyorsun. Bir ses seni uyandırıyor. Telefonun ekranı: 04.07. Ses mutfaktan geliyor. Buzdolabı kapağının o tanıdık emme sesi. Açılıyor.'],
      [N, 'Kapının altından ince bir ışık şeridi giriyor. Buzdolabının ışığı. Titrek, sarı. Birisi buzdolabının önünde duruyor. Bir kavanoz kapağı dönüyor. Bir şey tezgâha bırakılıyor.'],
      [N, 'Bir ses daha. Çok hafif, çok dikkatli. Bir kaşığın kavanozun cam kenarına değmesi. Sonra bir musluk. Su akıyor. Kısa, sonra uzun. Biri bir şeyi yıkıyor.'],
      [N, 'Yorganı üstünden atıyorsun. Kalbin kulaklarında. Kapıya doğru eğiliyorsun. Musluk kapanıyor. Biri bir bezle bir şeyi kuruluyor. Biri, gece dörtte, senin mutfağında, bulaşık yıkıyor.'],
      [N, 'Ece mi? Kural 3: Gece dörtte gelirsem bir şey sorma. Ama kapı sesi duymadın. İki kez dönen anahtar sesini duymadın. Ece kapıyı hep iki kez kilitler.'],
      [N, 'Telefonunu alıyorsun. Ece’ye yazıyorsun, parmakların titrek: “Evde misin?” Gönder. İki gri tik. Sonra iki mavi tik. Cevap hemen geliyor: “Hayır, işteyim. Neden?”'],
      [N, 'Mutfaktaki ışık hâlâ yanıyor. Buzdolabının kapağı hâlâ açık. Biri orada. Ve o biri Ece değil. Ya da Ece yalan söylüyor.'],
      [N, 'Duvarın öbür tarafında Umut uyuyor mu? Saniye Teyze’nin defterine bu adım hangi isimle yazılacak? Kalbin göğsünde, kayıt yapan bir mikrofonun önünde gibi atıyor.'],
      [N, 'Ayaklarını yere koyuyorsun. Parke, ilk gün öğrendiğin gibi, bir nota basıyor. Mutfaktaki ses duruyor. Buzdolabının kapağı yavaşça kapanıyor. Işık sönüyor. Ne yapacaksın?']],
      ipucu: 'Gece dörtte bir kapıyı açmak cesarettir; birini yardıma çağırmak güven, kanıt toplamak ise sabır.',
      choices: [
        { t: 'Kapıyı aç ve mutfağa yürü.', to: 'a9', set: 'kapi_ac' },
        { t: 'Duvara üç kez vur. Umut’u uyandır.', to: 'a9', set: 'umut_cagir', guven: { umut: +1 } },
        { t: 'Telefonun ses kaydını aç, kapına dayan ve dinle.', to: 'a9', set: 'kayit' }] },

    a9: { set: 'ev', mood: 'gece', son: true, delil: 'kavanoz', on: ['umut?umut_cagir'], lines: [
      [N, 'Kapıyı açıyorsun. Koridor karanlık. Mutfağa üç adım. Işığı yakıyorsun. Kimse yok. Buzdolabı kapalı. Pencere kapalı. Kapı içeriden kilitli değil. Dışarıdan bir kez kilitli.', 'kapi_ac'],
      [N, 'Duvara üç kez vuruyorsun. Bir saniye. İki. Sonra duvarın öbür tarafından üç vuruş. Bir dakika sonra telefonuna mesaj: “Ne oldu? Kapındayım.” Kapıyı açıyorsun. Umut, pijamayla, elinde bir el feneri.', 'umut_cagir'],
      ['umut', 'Kapının önünden kimse geçmedi. Ben yarım saattir uyanığım; montaj. Merdiven ışığı da yanmadı. Merdivenden kimse inmedi. Ya da karanlıkta indi.', 'umut_cagir'],
      [N, 'Kayıt tuşuna basıyorsun. Kapına yaslanıyorsun. Dört dakika. Hiçbir ses yok. Sonra çok hafif, uzakta, bir kapı. Senin kapın mı? Merdiven kapısı mı? Kayıt her şeyi saklıyor. Sabah dinleyeceksin.', 'kayit'],
      [N, 'Mutfağa giriyorsun. Tezgâh boş. Bulaşıklık boş. Yalnızca bir şey var, bulaşıklığın tam ortasında, ters çevrilmiş, damlaları süzülürken.'],
      [N, 'Annenin vişne reçelinin kavanozu. Boş. Yıkanmış. Durulanmış. Etiketi bile silinmemiş: “Bunu tek başına yeme.” Kapağı yanında, o da ters, o da yıkanmış.'],
      [N, 'Birisi kavanozu aldı. Reçeli yedi. Ya da yedirdi. Sonra kavanozu yıkadı ve gecenin dördünde, kimseye görünmeden, geri getirdi. Bir hırsız bunu yapmaz. Peki kim yapar?'],
      [N, 'Pencereye gidiyorsun. Sokak boş. Bakkalın kepengi inik. Köşede bir sokak lambası yanıp sönüyor. Lambanın altında kimse yok. Bir kedi bile yok. Paşa bu saatte uyur.'],
      [N, 'Sonra sokağın ucundan biri geçiyor. Koşar adım, başında kapüşon, elleri cebinde. Köşeyi dönüyor ve kayboluyor. Yeldeğirmeni’nde gece dörtte koşan biri. Fırına mı gidiyor? Fırından mı geliyor?'],
      [N, 'Saat dördü on beş geçiyor. Bir kez daha kapıyı yokluyorsun. Bir kez daha pencereye bakıyorsun. Ev sessiz. Bir yeni ev, ilk gecenin sonunda, sana bir soru bırakıyor ve susuyor.'],
      [N, 'Telefonun titriyor. Ece’den ikinci mesaj: “Bir şey mi oldu? Sesin bir tuhaf yazıyor.” Yazının sesi olur mu? Ece’nin mesajında olmuş.'],
      [N, 'Kavanozu eline alıyorsun. Hâlâ ılık. Sıcak suyla yıkanmış. Bu evde sıcak su gelmesi için kombinin üç dakika çalışması gerekiyor. Birisi üç dakika beklemiş. Acelesi olan biri bunu yapmaz.'],
      [N, 'Kapıya gidiyorsun. Kilide bakıyorsun. Kilit dışarıdan bir kez çevrilmiş. Ece kapıyı her zaman iki kez kilitler. Bunu ilk akşam gördün. Alışkanlık dedi. Seninle ilgili değil dedi.'],
      [N, 'Merdivene açılan kapı deliğinden bakıyorsun. Merdiven karanlık. Sonra bir yerde, yukarıda, ışık bir an yanıyor ve sönüyor. Merdiven ışığı mı? Saniye Teyze otuz saniye yanar demişti.'],
      [N, 'Kavanozu ışığa tutuyorsun. Dibinde, tam ortada, küçük bir parmak izi kalmış. Un. Beyaz, ince bir un parmak izi.'],
      [N, 'Un. Bu evde un yok. Mutfak dolabında bir paket makarna, iki kutu çay, bir kavanoz tuz var. Un yok. Kim, gece dörtte, parmağında unla senin kavanozunu yıkar?'],
      [N, 'Ve kavanozun kapağının içinde, sabah orada olmayan bir şey: kurşun kalemle, minicik harflerle yazılmış iki kelime. “Teşekkür ederim.”']],
      gelecek: 'Ertesi sabah buzdolabında bir post-it var. Ece’nin yazısı değil. Ve sabah on bir sularında, ikiniz de evde yokken, Umut’un mikrofonu duvarın öbür tarafında bir erkeğin sesini kaydediyor.' }
  }
};
