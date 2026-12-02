import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 5: "Kırmızı Damga"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Mahalle gruplarında Kaan'ın kayıp ilanı; kapının altında noter ihtarnamesi: ihtiyaç nedeniyle tahliye ve "kiralananın üçüncü
// kişiye kullandırılması". Moda'da Av. Leyla Aksoy: zorunlu arabuluculuk, TÜFE, konut dokunulmazlığı. Nevzat Bey sardunyalara
// gelir; anahtarlığındaki kırmızı iplikli yedek "6" anahtarı yok. Fincan'da Ege. Perşembe gecesi Arka Oda'da Ece şarkı söyler;
// Kaan kapıda. Gece eve dönüşte sokağın karşısında Tolga'nın arabası. Bölüm, Tolga'nın mesajıyla ve annenin "Otobüsteyim"iyle biter.
//
// Mekânlar: ev (ev içi), avukat_burosu (Moda), kafe (Fincan gündüz; Arka Oda bar gece, 'gece' ışığı), apartman (kapı önü, sahanlık).
// Av. Leyla Aksoy ve Cemal Abi yalnızca anlatıcı ağzından.
// Önceki bölümlerden okunan bayraklar: salon_kal, cati_kal, umut_sor, saniye_sir, kuzen_yalan, pasa_arkadas, aile_masa, balkon_umut,
//   ege_ara, iz_foto, yasa, pazarlik, sus_kabul, kosul, sir_tut, ece_soyle, sardunya, nevzat_sardunya, kapi_hakki, tolga_yuzles,
//   proje_ev, ege_ret, kural_ekle.
// Bu bölümün bayrakları:
//   kaan_ara_teklif / sakla / kaan_karar     kayıp ilanı karşısında (kaan_karar: 8. bölüm okur)
//   avukat_ece / avukat_umut / avukat_tek     avukata kiminle
//   kanit_goster / kanit_sakla / kaan_hukuk   Av. Leyla'ya ne anlatılır
//   anahtar_bak / tolga_ifsa / melahat_cay   Nevzat Bey gelince
//   sessiz_takip / anahtar_iste / defter_goster   eksik anahtar karşısında (defter_goster: 9. bölüm okur)
//   ege_davet / ege_kaan / proje_odak         Fincan'da Ege
//   kaan_sahne / kaan_gizle / sen_sahne       Arka Oda'da Kaan (kaan_sahne: 6. bölümde video dolaşır)
//   umut_el / ege_el / yalniz_don             eve dönüş
//   tolga_gece / tolga_foto / kaan_icer       sokakta Tolga'nın arabası (tolga_foto: 7. bölüm okur)
// Delil: anahtar (e5).

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · Kırmızı Damga', on: ['ece', 'kaan'], lines: [
      [N, 'Telefonunun ekranında Kaan’ın yüzü var, bir kayıp ilanında. Tam o anda kapının altından beyaz, kalın bir zarf içeri kayıyor; sabahlar artık hiç sakin başlamıyor.'],
      [N, 'Telefonu bir an göğsüne bastırıyorsun, ekranı saklar gibi, sonra yeniden bakıyorsun. Yüz hâlâ orada: bir okul fotoğrafı, bir kayıp ilanında. İki belge, tek bir çocuk.'],
      [N, 'İlandaki fotoğraf eski; Kaan okul önlüğüyle, saçları kısacık, kameraya gülümsemeden bakıyor. Altında: “Kaan Demir, 17 yaşında, Bursa. Üç haftadır haber alınamıyor. Görenlerin aşağıdaki numarayı araması rica olunur.”'],
      [N, 'Numara Bursa’dan, babasının. Paylaşımın altında yüz on iki yorum var: “Allah kavuştursun.” “Kadıköy’de böyle bir çocuk gördüm galiba.” “Bu çocuk iskelede simit alıyordu.”'],
      [N, '“İskelede simit alıyordu.” Yorumu profil fotoğrafı kedi olan bir kadın yazmış, sabahın beşinde. Kadıköy erken uyanır ve her şeyi görür, üstelik yorum yapmadan duramaz.'],
      [N, 'Zarf noterden geliyor ve üstünde kırmızı bir damga var: “İhtarname.” Altında senin ve Ece’nin adları; gönderen Nevzat Ersoy, vekili Tolga Ersoy. Kâğıdı pahalı, elinde ağır.'],
      [N, 'Ece’nin rafında bu sabah ekmek yok, fırından eli boş dönmüş. Cemal Abi “Kardeşine bak” deyip ona izin vermiş; bir buçuk yılın ilk izin günü ve Ece bu izinle ne yapacağını bilmiyor.'],
      [N, 'Kaan salondaki kısa kanepede uyuyor; Ece haklıydı, bacakları sarkıyor ve ayakları senin katlanır sandalyende. Saniye Teyze’nin yün kazağını kapüşonlunun üstüne giymiş, iki kat kat.', 'salon_kal'],
      [N, 'Kaan çatıda. Dün akşam hırdavatçıdan aldığınız küçük ısıtıcı bütün gece tavandan ince bir uğultuyla çalıştı ve buzdolabının uğultusuna karıştı; iki uğultu, iki ev.', 'cati_kal'],
      [N, 'Kaan duvarın öbür yanında, Umut’un boş odasında. Gece duvar bir kez bile tıklamadı; yalnızca sabaha karşı biri ağızla çok alçak bir gitar çaldı ve biri de onu kaydetti.', 'umut_sor'],
      [N, 'Ece bu sabah fırından erken dönmüş, mutfakta elinde telefonla duruyor ve ekranında aynı ilan var. Bakışlarınız buluşuyor, sonra ikiniz birden kapının önündeki zarfa dönüyorsunuz.'],
      [N, 'Zarfı açıp okuyorsun, Ece de omzunun üstünden. Cümleler uzun, kelimeler eski: “Kiralayan, yeğeninin konut ihtiyacı nedeniyle...” “Kira döneminin sonunda, 31 Aralık itibarıyla tahliye...”'],
      [N, 'Ece “yeğeninin” kelimesinde duruyor. Nevzat Bey’in tek yeğeni Tolga ve Tolga’nın kendi evi var; bu ihtiyaç kimin ihtiyacı? Ece kâğıdı bir doktorun tahlil okuduğu gibi okuyor ve bir değer tutmuyor.'],
      [N, 'Sonra bir paragraf daha geliyor: “Ayrıca kiracıların kiralananı sözleşmenin 4. maddesine aykırı olarak üçüncü bir kişiye kullandırdığı tespit edilmiştir. Bu durumun devamı halinde...”'],
      [N, 'Üçüncü bir kişi. Ece’nin eli omzunda donup kalıyor. Tolga nereden biliyor? Çatıdaki uzatma kablosunu mu gördü, salı sabahı fotoğraf çekerken bir şey mi yakaladı, yoksa biri mi söyledi?'],
      [N, 'Saniye Teyze dün kimseye söylemeyeceğine söz verdi, defterine bile yazmadı; bunu biliyorsun. Saniye Teyze’nin sözü bir dikiş gibidir, sökülmez.', 'saniye_sir'],
      [N, 'Saniye Teyze’ye Kaan’ın kuzenin olduğunu söyledin, o da defterine “Kuzen. İzmir.” yazıp yanına bir soru işareti koydu. O defter bazen merdivende açık durur ve Tolga o merdivenden geçer.', 'kuzen_yalan'],
      [N, 'Kaan uyanmış; kanepede gözlerini açıyor, ya da duvarın öbür yanından bir öksürük, ya da tavandan bir gıcırtı geliyor. Az sonra telefonunu açıp kendi yüzünü görecek. Ece sana bakıyor; ilk kim söyleyecek?']],
      ipucu: 'Bir çocuğa kendi kayıp ilanını göstermek bir yüzleşmedir. Saklamak onu bir gün daha korur. Seçimi ona bırakmak ise onu büyütür.',
      choices: [
        { t: '“Kaan annesini kendisi aramalı. Bugün. Biz yanında oluruz.”', to: 'e1', set: 'kaan_ara_teklif' },
        { t: '“Bir süre daha saklayalım. Telefonunu kapatsın, dışarı çıkmasın.”', to: 'e1', set: 'sakla', guven: { kaan: -1 } },
        { t: '“İlanı ona göster. Ne yapacağına o karar versin.”', to: 'e1', set: 'kaan_karar', guven: { kaan: +1, ece: +1 } }] },

    e1: { set: 'ev', mood: G, on: ['ece', 'kaan', 'umut'], lines: [
      ['ece', 'Bugün mü? Ateşi daha yeni düştü. Ama... haklısın. Her gün biraz daha zorlaşıyor. Bir buçuk yıl önce ben de “yarın” dedim. Yarın hiç gelmedi.', 'kaan_ara_teklif'],
      [N, 'Kaan telefonunu alıp annesinin numarasına bakıyor, parmağı ekranın üstünde asılı kalıyor, sonra bırakıyor. “Akşam” diyor, “akşam ararım.” Ece bir şey demiyor; akşam, yarının küçük kardeşidir.', 'kaan_ara_teklif'],
      [N, 'Ece başını sallıyor, ama tam sallamıyor da; Kaan’ın telefonunu alıp kapatıyor ve çekmeceye koyuyor. Kaan’ın yüzü bir anda kapanıyor: “Yine mi? Babam da telefonumu alıyordu.”', 'sakla'],
      [N, 'Ece telefonunu Kaan’a uzatıyor; Kaan kendi fotoğrafına, babasının numarasına, yorumlara uzun uzun bakıyor, “Bu çocuk iskelede simit alıyordu.” Sonra telefonu geri verip “Teşekkür ederim” diyor, “göstermeseydiniz kızardım.”', 'kaan_karar'],
      ['kaan', 'Düşüneceğim. Gerçekten düşüneceğim. Bir gün. Bana bir gün verin. Bir gün sonra ne istediğimi söyleyeceğim. Söz. Yazarım bile.', 'kaan_karar'],
      [N, 'Ece mutfak masasına oturup ihtarnameyi bir hasta dosyası gibi önüne yayıyor ve satırları parmağıyla takip ediyor. “Üçüncü kişi” kelimesinin altında durup tırnağıyla kâğıda küçük bir çentik atıyor.'],
      [N, 'Buzdolabındaki ilaç saatlerinde, sekizin yanına Kaan bu sabah kendi kendine bir tik atmış; antibiyotiğini içmiş ve ateşi otuz yedi buçuk. En azından bir şey yolunda.'],
      [N, 'Kapı önce üç kez tıklanıyor, sonra zil çalıyor: elinde iki simit ve bir çay termosuyla Umut. “Duvardan bir ihtarname kelimesi geçti” diyor, “ince duvar, kusura bakmayın. Bir de bu.” Telefonunda aynı ilan.'],
      [N, 'Umut ihtarnameyi bir montaj yapar gibi, her cümleyi iki kez okuyarak inceliyor. “Konut ihtiyacı” diyor, “hangi yeğen? Tolga’nın kendi evi var, Fenerbahçe’de, havuzlu bir sitede. Instagram’ında var.”'],
      [N, 'Umut’un telefonunda Tolga’nın profili açık: havuz başında güneş gözlüğü ve bir kadeh; duvarında “Ersoy Gayrimenkul” yazan bir ofis. En son paylaşım bir anahtar demeti, üstünde “Yeni portföy yükleniyor.”'],
      [N, 'Kaan havuz fotoğrafına bakıyor: “Bu adam... Bu adamın ayakkabısı tık tık mı yapıyor?” Fotoğrafta Tolga’nın ayakları görünmüyor, ama Kaan’ın sorusu odada asılı kalıyor.'],
      [N, 'Umut simitleri ikiye bölüp herkese bir yarım veriyor. Kaan kendi yarısını alıyor ve cebine koymuyor; Ece bunu görüyor ve hiçbir şey söylemeden kendi yarısını da Kaan’ın tabağına itiyor.'],
      [N, 'Ece’nin de senin de avukatın yok, ama Umut’un var. “Kuzenim Leyla” diyor, “Moda’da küçük bir büro. Kira davaları, boşanmalar, bir de bir kere bir papağan davası. Kazandı.” Papağan ne düşündü, bilinmiyor.'],
      [N, 'Tolga “Yasayı bilen kiracı” demişti, alayla; TÜFE’yi sen söylemiştin. Şimdi o sözün altını bir avukatın masasında, kâğıtla, Nevzat Bey’in dilinde doldurmak gerekiyor.', 'yasa'],
      [N, 'Pazarlıkta otuz ikiye inmişti, tek cümlede altı bin. Şimdi ortada bir rakam bile yok, yalnızca bir tarih var, 31 Aralık; pazarlık edilecek bir şey kalmamış gibi.', 'pazarlik'],
      [N, 'Zarfı alıp hiçbir şey söylememiştin; şimdi o zarfın daha kalın, daha soğuk bir kardeşi geldi. Susmak kapıyı aralık tutmamış, kapı kendiliğinden kapanmaya başlamış.', 'sus_kabul'],
      [N, 'Umut, Leyla’yı bugün öğleden sonra görebileceğinizi söylüyor. Ama kim gidecek? Sözleşmede iki ad var, ikisi de gidebilir; Ece fırından uykusuz, Umut kuzeninin kuzeni, ya da sen yalnız, kendi sesinle.']],
      ipucu: 'Avukatın masasına kiminle oturduğun, o masada kimin hikâyesinin anlatılacağını da belirler.',
      choices: [
        { t: '“Ece, birlikte gidelim. Sözleşmede ikimizin adı var.”', to: 'e2', set: 'avukat_ece', guven: { ece: +1 } },
        { t: '“Umut, sen gel. Kuzenin, sen konuşursun.”', to: 'e2', set: 'avukat_umut', guven: { umut: +1 } },
        { t: '“Ben giderim. Tek başıma. Siz Kaan’la kalın.”', to: 'e2', set: 'avukat_tek', guven: { kaan: +1 } }] },

    e2: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Moda’da bir yokuşun ortasındaki eski bir apartmanın birinci katında, kapıda pirinç bir levha: “Av. Leyla Aksoy.” Altına bantla bir kâğıt yapıştırılmış: “Kedi dışarı çıkmasın lütfen.”'],
      [N, 'Büro tek oda ve duvarlar baştan aşağı kitap. Pencerenin önündeki masada dosyalar, dosyaların üstünde de kocaman turuncu bir kedi var; bir dosyanın tam ortasına bir mühür gibi yayılmış.'],
      [N, 'Leyla kırkına yakın, kısa saçlı, gözlüğü kafasının üstünde; elindeki fincanda “Dünyanın en iyi teyzesi” yazıyor. Umut’un kupası aklına geliyor; bu ailede kupalar hep bir şey söylüyor.'],
      [N, 'Ece fırından çıkıp hiç uyumadan gelmiş, montunu çıkarmadan yanında oturuyor. Leyla onun unlu tırnaklarına ve gözaltlarına bakıyor, hiçbir şey sormadan önüne bir bardak su koyuyor.', 'avukat_ece'],
      [N, 'Umut kuzenine sarılıyor, Leyla da saçını karıştırıyor: “Ses adam! Hâlâ annenin kupasıyla mı kahve içiyorsun? Babanın kupası, pardon.” Umut bir an duruyor, sonra sana bakarak gülüyor.', 'avukat_umut'],
      [N, 'Tek başınasın ve bekleme sandalyesi yok, kitapların arasında bir tabure var. Leyla taburedeki dosyaları kaldırınca kedi homurdanıyor. “Otur” diyor, “Umut senden bahsetti. Duvar komşusu. Kibar biriymişsin.”', 'avukat_tek'],
      [N, 'Pencerenin önündeki saksıda bir kaktüs var ve üstüne bir post-it yapıştırılmış: “Dava: 2019. Sonuç: hâlâ yaşıyor.” Leyla bakışını görüyor: “Müvekkilimdi. Boşanmada kaktüsü kim alacak diye tartıştılar, kaktüsü ben aldım.”'],
      [N, 'Leyla ihtarnameyi hızla okuyor; bir yerde kaşını kaldırıyor, bir yerde kısa ve kuru bir kahkaha atıyor. Sonra zarfı kedinin yanına bırakıyor ve kedi zarfı koklayıp ondan uzaklaşıyor; kedi de ikna olmadı.'],
      [N, '“Üç şey var” diyor, parmaklarıyla sayarak. “Bir: kira artışı. Konut kiralarında yenileme döneminde artış, bir önceki yılın TÜFE ortalamasıyla sınırlı. Otuz sekiz bin uçuk, otuz iki de uçuk; mahkemede bu rakam ayakta kalmaz.”'],
      [N, '“İki: ihtiyaç. Ev sahibi kendisi ya da bakmakla yükümlü olduğu biri için konut ihtiyacı varsa tahliye isteyebilir, ama ihtiyaç gerçek ve samimi olmalı. Yeğen, kural olarak, bakmakla yükümlü olunan kişi değil; havuzlu sitede oturan yeğen hiç değil.”'],
      [N, '“Üç: dava açmadan önce arabulucuya gitmek zorunlu; kira uyuşmazlıklarında arabuluculuk dava şartı. Yani önce bir masa var, bir arabulucu ve iki taraf. Orada her şey konuşulur ve hazırlıklı gelen kazanır.”'],
      [N, 'Leyla gözlüğünü kafasından indiriyor: asıl mesele 4. madde, diyor, üçüncü kişiye kullandırma. Misafir başka, sürekli oturan başka; ev sahibi bunu kanıtlarsa iş değişir. Nereden biliyorlar?'],
      [N, 'Leyla ihtarnamenin altındaki titrek, eğri imzaya bakıyor: “Bu imza kendi imzasına benziyor mu?” Bilmiyorsun; Nevzat Bey’in imzasını hiç görmedin, kira elden ödeniyor ve makbuz yok.'],
      [N, 'Bir an sessizlik oluyor; kedi masadan bir kalemi aşağı itiyor, kalem yerde yuvarlanıyor ve kimse almıyor. Leyla bekliyor, bir avukatın bekleyişiyle: acele yok, ama kaçış da yok.'],
      [N, 'Telefonunda adı olmayan bir klasör var: Duvar_1, ıslak bir ayakkabı izinin fotoğrafı, bir sakız kâğıdı, salı sabahları. Leyla’ya hepsini ya da bir kısmını gösterebilirsin; ya da bambaşka bir şey sorabilirsin.'],
      [N, 'Islak makosen izinin fotoğrafı telefonunda, topuğundaki çentik net. Kombi bakımı günü banyonun önünde çekmiştin ve Şükrü Usta’nın terliği izi silmişti, ama fotoğraf duruyor.', 'iz_foto']],
      ipucu: 'Bir avukata kanıtlarını göstermek kozlarını masaya sürmektir; saklamak onları sonraya bırakmak. Kaan’ı sormak ise başka bir dosya açar.',
      choices: [
        { t: 'Her şeyi göster: kaydı, izi, kokuyu, salı sabahlarını.', to: 'e3', set: 'kanit_goster' },
        { t: '“Henüz kanıtımız yok. Neye ihtiyacımız var?”', to: 'e3', set: 'kanit_sakla' },
        { t: '“Bir de... evde kaçmış bir çocuk var. On yedi yaşında. Bunun hukuku ne?”', to: 'e3', set: 'kaan_hukuk', guven: { ece: -1 } }] },

    e3: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Leyla Duvar_1’i iki kez dinliyor, üçüncüde gözlerini kapatıyor: “Salı ve perşembe ev boş.” Sonra iz fotoğrafını yakınlaştırıp inceliyor ve gözlüğünü çıkarıyor.', 'kanit_goster'],
      [N, '“Kiracının izni olmadan eve girmek konut dokunulmazlığını ihlaldir” diyor, “ev sahibi bile giremez, yeğeni hiç giremez; bu bir suç. Ama bir ses kaydı bir yüz değildir. Kim olduğunu kanıtlamanız gerek: kim, ne zaman, hangi anahtarla.”', 'kanit_goster'],
      [N, 'Leyla başını sallıyor: “Dürüstsünüz, iyi. Ama yüzünüzden bir şeyler okunuyor. İhtiyacınız olan şu: kim girdi, ne zaman girdi, hangi anahtarla girdi. Bu üçü olursa arabulucu masasında elinizde bir şey olur.”', 'kanit_sakla'],
      [N, 'Leyla’nın yüzü değişiyor, kalemini bırakıyor, kediyi bile kucağından indiriyor. “On yedi yaşında, kayıp ilanı verilmiş bir çocuk mu?” Ece masanın altında ellerini birbirine kenetliyor.', 'kaan_hukuk'],
      [N, '“Kimseyi suçlamayacağım” diyor Leyla, “ama şunu bilin: reşit olmayan bir çocuğun ailesi, gerekirse çocuk birimleri bilgilendirilmeli, bir abla için bile. Bu sizi de korur, çocuğu da. Bu dosyayı ben açmam, siz kapatırsınız; en kısa sürede.”', 'kaan_hukuk'],
      [N, 'Leyla bir sayfaya üç başlık ve altlarına maddeler yazıyor. Arabuluculuk tarihi bir iki hafta içinde gelir, diyor, bir davet mektubuyla; o zamana kadar delil toplayın, tarihli, saatli, tanıklı.'],
      [N, 'Kalemin ucuyla kâğıda vurarak ekliyor: “Bir de anahtar. Eski binalarda yedek anahtarlar kaybolur. Ev sahibinin anahtarlığına bakın; kaç anahtar var, hangileri eksik. Bir anahtar, bir yüzden daha iyi konuşur.”'],
      [N, 'Kırmızı iplikli anahtar aklına geliyor, Nevzat Bey’in anahtarlığı; ilk gün başparmağı o ipin üstünde durmuştu. “Olmaması lazım.”'],
      [N, 'Dosyayı kapatırken bir şey daha söylüyor: ev sahibi yaşlıysa ve yeğeni vekâletle iş yapıyorsa, vekâletnameye bakın. Ne kadar geniş, satış yetkisi var mı, kira yetkisi? Bazen bütün dosya bir vekâletnamenin tek satırında saklıdır.'],
      [N, 'Leyla ücret konusunu açmıyor; Umut’a bakıyor, Umut başını sallıyor. “Bu ses adamın hatırına” diyor Leyla, “bir de kedim seni sevdi.” Kedi gerçekten ayağının dibinde, ayakkabı bağcığını iştahla yiyor; ücret buymuş demek, bir bağcık.'],
      [N, 'Çıkarken Leyla seni kapıda durduruyor: “Ev sahibiyle konuşun. Yeğeniyle değil, ev sahibinin kendisiyle. Bu dosyaların yarısı ev sahibinin hiçbir şey bilmemesiyle başlar.”'],
      [N, 'Leyla arkasına elle not düştüğü bir kartvizit uzatıyor: “Tarih, saat, kim, nasıl. Her şeyi yaz. Defter tut.” Defter tut; bu apartmanda biri zaten defter tutuyor, ikinci kattaki bir terzi.'],
      [N, 'Moda’nın yokuşuna çıkar çıkmaz telefonun titriyor: Saniye Teyze kısa mesajı yeni öğrenmiş, büyük harflerle yazıyor. “NEVZAT GELDİ. SARDUNYALARA. SİZİN KAPININ ÖNÜNDE BEKLİYOR. ANAHTARI VAR AMA KULLANMIYOR. İYİ ADAM.”'],
      [N, 'Ev sahibinin kendisi kapının önünde, anahtarı var ama kullanmıyor; kırmızı iplikli bir anahtarlık bir adamın cebinde seni bekliyor. Yokuştan aşağı koşmaya başlıyorsun.']],
      next: 'e3b' },

    e3b: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      [N, 'Apartmanın kapısı aralık, bu kez kâğıtla değil, Saniye Teyze’nin terliğiyle. Teyze terliğini kapıya sıkıştırmış, kendisi tek terlikle merdivende seni bekliyor.'],
      ['saniye', 'Yavaş gel, {kh}. Nefesin kesilmiş. Nevzat bir yere kaçmıyor. Kırk yıldır bu apartmandan hiçbir yere kaçamadı. Ben de kaçamadım. Gel, bir dakika dur.'],
      [N, 'Saniye Teyze’nin elindeki defter bu kez açık ve bir sayfayı gösteriyor. Dün: “23.50: siyah araba, karşıda. Işık yanık. 00.40: gitti.” Önceki gün de aynısı, ondan önceki gün de.'],
      ['saniye', 'Üç gecedir karşıda bir araba bekliyor. İçinde biri oturuyor. Sigara içmiyor, ışığı yanık. Ben uyuyamam zaten, cama otururum. Kimdir, bilmem. Plakasını yazdım. Gözlüğümle yazdım, doğrudur.'],
      [N, 'Plaka defterde büyük harflerle iki kez yazılmış. Saniye Teyze sayfayı yırtmıyor, telefonunla fotoğrafını çekmeni bekliyor; çekiyorsun ve defter bir kez daha delil oluyor.'],
      [N, 'Teyze sesini alçaltıyor: Nevzat’a bir şey söyleme, diyor, yüreği zayıf. Geçen kış hastanede yattı, Tolga bir kez bile uğramadı; ben gittim, çorba götürdüm, Melahat olsa o da götürürdü.'],
      [N, 'Merdivenden çıkarken Saniye Teyze terliğini kapıdan alıp ayağına geçiriyor, Paşa da bir basamak geriden bir koruma gibi seni izliyor. Üçüncü katın sahanlığından yaşlı bir öksürük geliyor.']],
      next: 'e4' },

    e4: { set: 'apartman', mood: G, on: ['nevzat', 'saniye'], lines: [
      [N, 'Nevzat Bey kapının önünde, Saniye Teyze’nin verdiği katlanır bir taburede oturuyor; elinde gübre şişesi, kucağında simit torbası, gözleri kapalı. Uyumuyor, bekliyor.'],
      [N, 'Seni görünce bastonuna dayanıp ayağa kalkmaya çalışıyor, dizleri gıcırdıyor. “Evladım, rahatsız etmek istemedim” diyor, “anahtarım var ama girmedim. Kiracının evine girilmez.”'],
      [N, 'Kapının önündeki saksıda iki dondurma çubuğu var: “Lütfen koparmayın. Bu bir deney.” ve “Ben de koparmadım.” Nevzat Bey okuyup bıyığının altından gülümsüyor.'],
      [N, 'Çantanda kalın zarfıyla ihtarname duruyor ve Nevzat Bey onu görünce yüzü, zarf onu ısırmış gibi buruşuyor. “Onu gördün demek” diyor, “ben... ben imzaladım mı bilmiyorum.”'],
      ['nevzat', 'Tolga geçen hafta bir sürü kâğıt getirdi. “Amca, emlak vergisi, aidat, sigorta” dedi. Gözlüğüm yanımda değildi. İmzaladım. Hepsini. Bu da aralarında mıymış? Yeğen evlenecekmiş. Hangi yeğen? Tolga’dan başka yeğenim yok ki.'],
      [N, 'Saniye Teyze ikinci kattan elinde iki fincan kahve olan bir tepsiyle çıkıyor. “Nevzat” diyor, “kahveni iç, sonra konuş. Kırk yıldır aç karnına konuşursun, her seferinde de yanlış konuşursun.”'],
      [N, 'Nevzat Bey kahveyi alıyor ve ellerinin titrediğini fincan tabağının şıngırtısından anlıyorsun. Saniye Teyze bu sefer defterini cebinden çıkarmıyor; bu konuşma deftere yazılmayacak.'],
      ['saniye', 'Melahat sağken Tolga bu merdivenden ayakkabısını çıkarmadan geçmezdi. Melahat öldü, Tolga ayakkabısıyla geçmeye başladı. Hem de nasıl ayakkabı. Tık tık. Bütün apartman duyuyor.'],
      [N, 'Tık tık; Kaan’ın gündüz duyduğu ses, Saniye Teyze’nin defterindeki makosen. Nevzat Bey “Tolga iyi çocuktur” diyor, ama sesi kendi cümlesine hiç inanmıyor.'],
      [N, 'Sardunyaları sabah sulamışsın, Nevzat Bey’e verdiğin söz gereği, ve o da biliyor; Saniye Teyze dün gece telefonda söylemiş, sabah suluyor, kahvesini içerken. Nevzat Bey bunu duyunca ağlamış mı? Saniye Teyze söylemedi.', 'sardunya'],
      [N, 'Kombi bakımı günü Nevzat Bey sana Melahat’in sardunyaları nasıl suladığını, fincanı korkuluğa nasıl koyduğunu anlatmıştı. Şimdi fincan aynı değil ama korkuluk aynı; gözü yine balkona kayıyor.', 'nevzat_sardunya'],
      [N, 'Kapıda Tolga’ya “Kiracının evine girilmez” demiştin; Nevzat Bey bugün o cümleyi sana, kapının önünde, anahtarı cebindeyken geri veriyor.', 'kapi_hakki'],
      [N, 'Salı sabahı evde olduğunu Tolga’nın yüzüne söylediğinde Tolga gülmüş, Nevzat Bey yere bakmıştı. Bugün yere bakmıyor, sana bakıyor; bir şey soracak.', 'tolga_yuzles'],
      [N, 'Yeleğinin cebinden kalabalık, eski, ağır anahtarlığı sarkıyor; bir sürü anahtar, bir sürü renk. Kırmızı ipin ucu görünüyor. Ucunda bir şey var mı? Buradan göremiyorsun.']],
      ipucu: 'Yaşlı bir adamın anahtarlığına bakmak onun hafızasına bakmaktır. Yeğenini söylemek bir yarayı açar. Bir fincan çay ise önce kalbi açar.',
      choices: [
        { t: '“Nevzat Bey, anahtarlığınıza bakabilir miyim?”', to: 'e5', set: 'anahtar_bak' },
        { t: '“Tolga evime izinsiz giriyor. Kaydım var.”', to: 'e5', set: 'tolga_ifsa', guven: { nevzat: -1 } },
        { t: '“İçeri gelin. Bir çay demleyeyim. Melahat Hanım’ı anlatın.”', to: 'e5', set: 'melahat_cay', guven: { nevzat: +1 }, toast: 'Nevzat Bey bastonunu kapının yanına yasladı.' }] },

    e5: { set: 'ev', mood: G, on: ['nevzat'], delil: 'anahtar', lines: [
      [N, 'Nevzat Bey ağır anahtarlığı cebinden çıkarıp masaya koyuyor. Bir şey diyecek gibi olup vazgeçiyor ve parmağıyla anahtarları tek tek ayırmaya başlıyor; bir sayım.', 'anahtar_bak'],
      [N, 'Nevzat Bey’in yüzü bir an kızarıyor: “Kayıt mı? Ne kaydı? Tolga mı?” Sonra bir şey hatırlamış gibi yeleğinin cebine uzanıp anahtarlığı çıkarıyor, masaya koyuyor ve saymaya başlıyor.', 'tolga_ifsa'],
      [N, 'Çayı demleyip ince belli, yaldızlı bardaklara dolduruyorsun. Nevzat Bey bardağı görünce bir an duruyor: “Bunlar bizim bardaklar. Düğün hediyesi, Saniye getirmişti.” Çay içerken cebine ağır gelen anahtarlığı çıkarıp masaya koyuyor.', 'melahat_cay'],
      ['nevzat', 'Melahat her anahtara bir renk verirdi. Kırmızı ip: altı numara, yedek. Mavi ip: beş numara. Yeşil: bodrum. Sarı: posta kutusu. Bir de çatı vardı, onu Melahat saklardı, bana vermezdi. “Kaybedersin” derdi.'],
      [N, 'Nevzat Bey anahtarları renklerine göre tek tek masaya diziyor; Melahat’in sistemi. Otuz bir yıl boyunca ona ait olmayan bir düzen, ama elleri şimdi o düzeni ezbere biliyor.'],
      [N, 'Masada mavi ipli, yeşil ipli, sarı ipli anahtarlar ve Kozyatağı’ndaki dairenin anahtarları var. Bir de kırmızı ip; kırmızı ip orada, ama ucunda anahtar yok.'],
      [N, 'İp boş bir halkada bitiyor. Halkanın ağzı hafifçe aralık; biri anahtarı çıkarmış ve halkayı kapatmayı unutmuş, ya da hiç uğraşmamış.'],
      [N, 'Nevzat Bey boş halkaya bir dakika boyunca hiçbir şey söylemeden bakıyor. Sonra parmağıyla sıkıca kapatıyor, sanki şimdi kapatırsa anahtar geri gelecekmiş gibi.'],
      ['nevzat', 'İlk gün sen sordun bana. “Başka kimde anahtar var?” Ben “Olmaması lazım” dedim. Olmaması lazımdı. O gün kırmızı ipe baktım. Anahtar vardı. Eminim. Vardı. Ne zaman gitti bu?'],
      [N, 'İlk gün başparmağının ipin üstünde durduğunu görmüştün; demek o gün anahtar oradaydı, ya da Nevzat Bey öyle sanıyor. Bir buçuk aydır kimse saymamış.'],
      ['nevzat', 'Tolga anahtarlığımı her hafta alır. “Amca, posta kutusuna bakayım, faturaları getireyim.” Sarı ipli anahtar. Getirir de. Faturaları masama koyar. Çok yardımcı olur. Çok.'],
      [N, '“Çok yardımcı” derken Nevzat Bey’in sesi incelmiyor, düzleşiyor; bir sözün anlamı sesin içinde yavaş yavaş değişiyor. Çay bardağını tabağına değil, doğrudan masaya bırakıyor.'],
      [N, 'Kaan’ın sesi geliyor, çatıdan ya da salondan ya da duvarın öbür yanından; ağızla yapılmış bir gitar, “Kırk İki Basamak.” Nevzat Bey başını kaldırıp “Bu ne?” diyor; cevap vermiyorsun, o da üstelemeyip dinliyor.'],
      [N, '“Melahat de şarkı söylerdi” diyor sonunda, “bulaşık yıkarken, hep aynı şarkıyı. Bir kere bu ne şarkı dedim, uydurdum dedi. Otuz yıl uydurduğu şarkıyı söyledi, ben adını bile bilmiyorum.”'],
      [N, 'Balkon kapısından sardunyalar görünüyor; en büyüğü, kırmızı olanı, Tolga’nın fotoğraf için yerinden oynattığı saksı. Sen onu toprağın dairesinin tam içine, eski yerine geri koymuştun.'],
      ['nevzat', 'Ben ne yapayım evladım? Yaşlandım. Gözüm görmüyor. İmzaladığımı bilmiyorum. Yeğenimden başka kimsem yok, kızım Kozyatağı’nda, kendi derdinde. Tolga olmasa faturaları kim getirir?'],
      [N, 'Soruyor, gerçekten soruyor: bir ev sahibi kiracısına, altmış sekiz yaşında bir adam yirmili yaşlarındaki birine. Cevap vermelisin ve cevabın bu adamla yeğeni arasındaki ipi ya gerecek ya gevşetecek.']],
      ipucu: 'Yaşlı bir adamı korumak bazen ona hiçbir şey yaptırmamaktır. Bazen bir şeyi geri istetmektir. Bazen de karısının yazısını göstermektir.',
      choices: [
        { t: '“Hiçbir şey yapmayın. Tolga’ya bir şey sormayın. Bize bırakın.”', to: 'e6', set: 'sessiz_takip', guven: { nevzat: +1 } },
        { t: '“Anahtarı geri isteyin. Bugün. Telefonla.”', to: 'e6', set: 'anahtar_iste' },
        { t: 'Ev Defteri’ni çekmeceden çıkar, “Çatı” zarfını göster: “Melahat Hanım sizi biliyordu.”', to: 'e6', set: 'defter_goster', guven: { nevzat: +1 }, toast: 'Nevzat Bey yazıya dokundu. Bir kez.' }] },

    e6: { set: 'kafe', mood: G, on: ['ege'], lines: [
      ['nevzat', 'Size bırakayım. Peki. Ben bir şey sormam. Sormam. Sardunyalara bakarım yalnızca. Bir de... dikkat edin. Tolga küçükken de oyunu kaybedince topu alıp giderdi.', 'sessiz_takip'],
      [N, 'Nevzat Bey telefonunu çıkarıp tuşlara uzun uzun bakıyor ve Tolga’yı arıyor: meşgul. Bir daha: meşgul. Telefonu masaya koyuyor. “Meşgul” diyor, “hep meşgul. Bana hep meşgul.”', 'anahtar_iste'],
      [N, 'Sonra Tolga’ya bir sesli mesaj bırakıyor: “Oğlum, altı numaranın yedeği sende mi? Getir. Bugün. Amcan istiyor.” Konuşurken sesi bir an güçleniyor; gümrükte otuz yıl çalışmış bir adamın sesi bu.', 'anahtar_iste'],
      [N, 'Ev Defteri’ni açıp çatı zarfını gösteriyorsun: “Çamaşırlar için. Nevzat’a verme, kaybeder.” Nevzat Bey gözlüğü yokken bile okuyor; bu yazıyı gözsüz de okur. Parmağı harflerin üstünde geziniyor.', 'defter_goster'],
      ['nevzat', 'Haklıymış. Kaybettim. Anahtarı değil. Her şeyi. Ama bu defteri kaybetmedim. Sen buldun. Sağ ol evladım. Bunu saklayın. Benden de saklayın. Kaybederim.', 'defter_goster'],
      [N, 'Öğleden sonra Fincan’da Sevim Abla’nın makinesi hırıldıyor. Ege tezgâhın arkasında ama kahve yapmıyor; tezgâha bir laptop koymuş, kulaklığını takmış. Seni görünce kulaklığı çıkarıyor.'],
      [N, 'Ön jüri dün yapıldı. Ege seni aradığında “Ben hallederim” demişti ve halletmiş: Nuran Hanım gözlüğünü takmamış, bir kez başını sallamış. Ege bunu anlatırken bir kez bile abartmıyor, ki bu da bir mucize.', 'ege_ara'],
      [N, 'Ön jüri dün yapıldı ve sen gelmedin; Ege tek başına sunmuş. Nuran Hanım “Ortağınız?” diye sormuş, Ege “Acil durum” demiş ve Nuran Hanım gözlüğünü takmış.', '!ege_ara'],
      [N, 'Projenizi tek bir apartmana, Lale Apartmanı’na daraltmıştınız. Ege laptopta bir harita açıyor: kırk iki basamak, altı daire, her birinin yanında renkli çizgiler; bir buzdolabı, bir terzi makinesi, bir duvar.', 'proje_ev'],
      [N, 'Ege artık kendi projesini yapıyor, ortağı yok. Ama laptopunda “Kadıköy, ses haritası, taslak” adlı bir dosya açık ve bir köşesinde senin adın yazılmış, silinmiş, sonra yeniden yazılmış.', 'ege_ret'],
      ['ege', 'Bir şey oldu sende. Gözünden belli. Hastane mi, kira mı, ev arkadaşın mı? Hepsi mi? Hepsi. Tamam. Ben sormam. Ben kahve yaparım. Patates biçiminde.'],
      [N, 'Köşedeki masada iki kız yine ders çalışıyor ve birinin telefonunda Kaan’ın ilanı açık. “Yazık” diyor; arkadaşı “Kaçmıştır, ben de on yedimde kaçmak isterdim” diyor ve ikisi de derslerine dönüyor.'],
      [N, 'Patates latte bu sefer gerçekten bir kalbe benziyor, neredeyse. Ege fincanı önüne koyup elini yanında, bir parmak ötede bırakıyor; tıpkı Umut’un balkon korkuluğundaki eli gibi.'],
      ['ege', 'Bu akşam ne yapıyorsun? Perşembe. Bir yerde müzik var mı? Ben yeni bir yere gitmek istiyorum. Kadıköy’de her bar aynı. Hepsinde aynı şarkı çalıyor.'],
      [N, 'Perşembe ve Ece bu akşam Arka Oda’da şarkı söyleyecek. Cemal Abi “Para için değil, alkış için” demişti; Ece’nin hayatının kimsenin görmediği kısmı. Ege’yi oraya götürmek, Ece’nin sırrını büyütmek gibi bir şey.'],
      [N, 'Ece’nin şarkısını hiç duymadın; yalnızca fırının arka kapısından radyoya eşlik eden bir mırıltı, bir de Umut’un duşta duyduğu. Bu akşam gerçeğini duyabilirsin; ama yalnız gitmek de bir seçenek.'],
      [N, 'Ege bekliyor. Sevim Abla mutfaktan başını uzatıp “Ege, fincanlar!” diye sesleniyor; Ege duymuyor, ya da duymamazlıktan geliyor. Gözleri sende.']],
      ipucu: 'Ege’yi bir geceye davet etmek ona kapı açar. Kaan’ı anlatmak ona bir sırrı emanet eder. Projeye dönmek ise güvenli, ama biraz yalnız.',
      choices: [
        { t: '“Bu akşam benimle gel. Bir arkadaşım şarkı söylüyor.”', to: 'e7', set: 'ege_davet', guven: { ege: +1 } },
        { t: 'Ege’ye Kaan’ı anlat. Kayıp ilanını, çatıyı.', to: 'e7', set: 'ege_kaan' },
        { t: '“Bu akşam çalışalım. Proje. Kayıtları dinleyelim.”', to: 'e7', set: 'proje_odak' }] },

    e7: { set: 'kafe', mood: 'gece', on: ['ece', 'kaan', 'ege?ege_davet', 'umut'], lines: [
      [N, 'Ege fincanı bırakıyor: “Şarkı mı? Arkadaşın mı? Ev arkadaşın mı?” Kendi kendine gülümsüyor. “Gelirim. Saat kaçta? Ben hiçbir şeye zamanında gelmem ama bu sefer erken gelirim.”', 'ege_davet'],
      [N, 'Ege bir kez bile sözünü kesmeden dinliyor, sonunda telefonundan ilanı açıp uzun uzun bakıyor. “Bu çocuğu iskelede gördüm” diyor, “martıya simit verirken. İkiye bölmüştü, yarısını cebine koydu.”', 'ege_kaan'],
      [N, 'Ege “Kimseye söylemem” diyor ve ekliyor: “Ama bu akşam bir yere gideceksen ben de geleyim. Bir çocuk saklıyorsan bir yetişkin daha işinize yarar. Ben yetişkin sayılırım, belgem var.”', 'ege_kaan'],
      [N, 'Ege başını sallayıp laptopunu açıyor ve kulaklığın bir tekini sana uzatıyor: vapur düdüğü, merdiven, buzdolabı. Bir saat çalışıyorsunuz, sonra sen “Gitmem lazım” diyorsun; Ege “Biliyorum” diyor, bilmiyor, ama bırakıyor.', 'proje_odak'],
      [N, 'Arka Oda, Yeldeğirmeni’nde bir bodrum katı; on iki basamak iniyorsun. Kapıda kolu dövmeli bir adam “Bugün akustik” diyor; içerisi loş, duvarlar tuğla, ampuller tavandan sarkıyor.'],
      [N, 'On iki masa var ve hepsi dolu değil; bir köşede iki üniversiteli, öbüründe el ele yaşlı bir çift. Bara yakın bir masada Umut oturuyor, kulaklıksız; onu ilk kez kulaklıksız görüyorsun ve kulakları çıplak, savunmasız duruyor.'],
      [N, 'Kapının yanındaki gölgede kapüşonlusunun üstüne Saniye Teyze’nin yün kazağını geçirmiş biri var: Kaan. Ece ona gelme demiş olmalı, ama gelmiş; kapıdaki adam içeri almamış, merdivenin son basamağında oturuyor.'],
      [N, 'Barın arkasında bir kadın kokteyl karıştırıyor, gerçi herkes bira içiyor; kadın yine de kendine karıştırıyor. Bardaktaki buz bir ritim tutuyor ve kapıdaki Kaan’ın başı bu ritimle hafifçe sallanıyor.'],
      [N, 'Duvardaki kara tahtada “Perşembe: E.” yazıyor; tek bir harf, soyadı yok, hikâye yok. Ece burada da saklanıyor, ama burada saklanırken görünüyor.'],
      [N, 'Sahne küçük: bir tabure, bir mikrofon ve gözleri kapalı, sakallı bir gitarist. Ece sahneye çıkıyor; siyah bir elbise, açık saçlar, unsuz eller, çıplak ayaklar. Bir buçuk aydır hiç görmediğin bir Ece bu.'],
      [N, 'Mikrofonu tutuyor ve elleri hiç titremiyor, hastanede söylediği gibi. Gözlerini kapatıyor, gitarist bir akor basıyor ve Ece söylemeye başlıyor.'],
      [N, '“Gece yoğurduğum her şey sabah ekmek olur. Bir tek ben hamur kalırım, kimse beni fırına koymaz.” Sesi alçak, temiz, biraz kısık; Cemal Abi’nin radyosuyla söylediği, buzdolabının uğultusunu bastıran o ses.'],
      [N, '“Annem bana doktor der, ben ona yorgunum derim. İkimiz de doğruyu söyleriz, ikimiz de yalan.” Bar susuyor; yaşlı çift el ele tutuşmayı bırakıp dinliyor, Umut gözlerini kapatmış.'],
      [N, 'Kapıdan çok alçak, ağızla yapılmış bir ritim geliyor: tıs, tık, tıs. Kaan eşikten ablasına eşlik ediyor; gitarist gözlerini açıp kapıya bakıyor, gülümsüyor ve temposunu Kaan’a uyduruyor.'],
      [N, 'Ece ritmi duyup gözlerini açıyor, kapıya bakıyor ve kardeşini görüyor. Sesi bir an, yalnızca bir an kırılıyor; sonra daha yüksek sesle devam ediyor ve son kıtaya geliyor.'],
      [N, '“Kırk iki basamak, birinde bozuk bir nota. Sen o notaya basma, ben basarım, ben alışığım.” Son akor, sessizlik, sonra alkış; on iki masa için çok büyük bir alkış.'],
      [N, 'Ece mikrofon hâlâ elinde sahnenin kenarında duruyor, gözleri kapıda, Kaan’da. Gitarist bir şey fısıldıyor, “Bir tane daha, ikiniz?” Ece sana bakıyor; kapı tarafındaki masadasın ve Kaan’a en yakın olan sensin.']],
      ipucu: 'Bir sahne görünür olmaktır; kayıp ilanı verilmiş biri için de. Gizlemek korur ama susturur. Sen çıkarsan, herkes sana bakar.',
      choices: [
        { t: 'Kaan’ın elinden tut, sahneye götür.', to: 'e8', set: 'kaan_sahne', guven: { kaan: +1, ece: +1 }, toast: 'Bar ayağa kalktı. Biri telefonunu kaldırdı.' },
        { t: 'Kaan’ın yanına git: “Burada görünme. Eve gidelim.”', to: 'e8', set: 'kaan_gizle', guven: { kaan: -1 } },
        { t: 'Kendin kalk, sahneye çık: “Ben def çalarım. Kötü çalarım.”', to: 'e8', set: 'sen_sahne', guven: { ece: +1 } }] },

    e8: { set: 'kafe', mood: 'gece', on: ['ece', 'kaan', 'umut', 'ege?ege_davet', 'ege?ege_kaan'], lines: [
      [N, 'Kaan’ın eli soğuk; kalkmak istemiyor, sonra kalkıyor ve sahneye on adım yürüyor. Ece mikrofonu uzatıyor; Kaan tek kelime söylemeden ağzıyla “Kırk İki Basamak”ı çalıyor, Ece de üstüne söylüyor.', 'kaan_sahne'],
      [N, 'Bar ayağa kalkıyor; biri telefonunu kaldırmış çekiyor, sonra bir başkası, sonra üçüncüsü, kırmızı kayıt ışıkları karanlıkta küçük yıldızlar gibi. Ece görüyor, Kaan görmüyor; gözlerini kapatmış, çalıyor.', 'kaan_sahne'],
      [N, 'Şarkının sonunda Ece kardeşine eğilip mikrofonu ağzına yaklaştırıyor ve alçak sesle “Kaan” diyor. Barda ilk kez bir isim söyleniyor, bir kayıp ilanındaki isim; Ece bunu fark etmiyor.', 'kaan_sahne'],
      [N, 'Kaan’ın yanına çömelip “Eve gidelim” diyorsun. Kaan önce sana, sonra sahnedeki ablasına bakıyor: “Bir kere” diyor, “bir kere görünmek istedim.” Kalkıp merdivenden çıkıyor ve Ece şarkıyı yalnız bitiriyor.', 'kaan_gizle'],
      [N, 'Sahneye çıkıyorsun ve gitarist sana bir tef uzatıyor. Kötü çalıyorsun, gerçekten çok kötü; bar gülüyor, Ece mikrofona gülüyor, Kaan kapıda gülüp ritmi senin felaket tefine uyduruyor. Artık kimse Kaan’a bakmıyor, herkes sana bakıyor; kahramanlık bazen böyle görünür.', 'sen_sahne'],
      [N, 'Yaşlı çift çıkarken Ece’nin yanından geçiyor ve kadın Ece’nin koluna dokunuyor: “Annen gurur duyardı.” Ece bir an donuyor; kadın onu tanımıyor, herkese söyleyeceği gibi söyledi. Ece “Teşekkür ederim” diyor, sesi çatallanarak.'],
      [N, 'Gece yarısı Arka Oda boşalıyor. Ece sahne arkasında Kaan’la; gitarist ona bira ve alkış parası olan bir zarf veriyor, Ece de zarfı Kaan’ın cebine sokuyor.'],
      [N, 'Umut barın önünde, kulaklığını yeniden takmış ama müzik çalmıyor; boynunda bir kalkan gibi duruyor. “Ece’nin sesini kaydetmek isterdim” diyor, “ama kaydetmedim. Bazı sesler kaydedilmez, dinlenir.”'],
      [N, 'Ege kapının yanında montunu giyiyor. Umut’la göz göze gelip birbirlerine baş selamı veriyorlar, sonra ikisi birden sana dönüp aynı anda “Eve beraber yürüyelim mi?” diyor; prova yapmışlar gibi, ama ikisi de bundan hiç memnun değil.', 'ege_davet'],
      [N, 'Ege çocuğu korumaya gelmiş, bir yetişkin daha olarak. Umut’la birlikte Kaan’ın iki yanında nöbet tutuyorlar; sonra Ece Kaan’ı alıyor ve üçünüz kalıyorsunuz, ikisi de sana bakıyor.', 'ege_kaan'],
      [N, 'Ege projeyle meşgul olduğu için gelmedi, Umut tek başına bekliyor: “Yürüyelim mi?” Tam o anda telefonun titriyor, Ege: “Eve döndün mü? Kayıtları dinledim, merdiven harika. Seni düşündüm. Yani projeyi.”', 'proje_odak'],
      [N, 'Gitarist Ece’ye yaklaşıp Kaan’ı soruyor: “Kardeşin mi? O ritim nereden?” Ece “Çatıdan” diyor; gitarist anlamayıp gülüyor: “Gelecek perşembe yine gelsin, ben ona bir kahon bulurum. Bende eski bir tane var.”'],
      [N, 'Kaan bunu duyuyor: kahon, üstüne oturulup çalınan bir kutu davul. Gözleri bir an parlıyor, sonra sönüyor; gelecek perşembe nerede olacağını bilmiyor, kimse bilmiyor.'],
      [N, 'Ece Kaan’la önden çıkıyor: “Biz yavaş yürürüz, siz nasıl isterseniz.” Sana göz kırpıyor; Ece’nin göz kırptığını ilk kez görüyorsun ve beceremiyor, iki gözünü birden kırpıyor, ama niyet okunuyor.'],
      [N, 'Kapının önü, gece yarısı Yeldeğirmeni; duvar resmindeki kadının gözleri kapalı ve rüzgâr esiyor. Eve on dakika var. Kiminle yürüyeceksin?']],
      ipucu: 'Gece yarısı yürüyüşü kısa ama uzun hatırlanır. Kiminle yürüdüğün, sabah ilk kime mesaj atacağını da belirler.',
      choices: [
        { t: 'Umut’la yürü. Yan yana. Yavaş.', to: 'e9', set: 'umut_el', guven: { umut: +1 } },
        { t: 'Ege’yle yürü. Ona Arka Oda’yı anlat.', to: 'e9', set: 'ege_el', guven: { ege: +1 } },
        { t: 'Ece’yle Kaan’ın arkasından yürü. Yalnız.', to: 'e9', set: 'yalniz_don', guven: { ece: +1 } }] },

    e9: { set: 'apartman', mood: 'gece', on: ['umut?umut_el', 'ege?ege_el', 'ece?yalniz_don', 'kaan?yalniz_don'], lines: [
      [N, 'Umut’la konuşmadan yürüyorsun. Bir köşede durup gözlerini kapatıyor: “Şu sesi duyuyor musun?” Uzakta bir vapur, yakında bir köpek ve ikinizin aynı ritimdeki adımları. “Bu” diyor, “bu sesi kaydetmezdim. Saklardım.”', 'umut_el'],
      [N, 'Yürürken elleriniz iki kez birbirine değiyor; üçüncüsünde Umut elini çekmiyor, sen de çekmiyorsun. Apartmanın kapısına kadar parmaklarınız bir karışlık bir boşluğun üstünden birbirine uzanıyor.', 'umut_el'],
      [N, 'Ege’yle yürüyorsun ve Ege hiç susmuyor: Ece’nin sesi, gitaristin sakalı, Kaan’ın ritmi ve senin tefin. Tefini taklit ediyor, kötü, senden bile kötü; sen gülünce susup sana bakıyor.', 'ege_el'],
      ['ege', 'Biliyor musun, Eskişehir’e dönmeyeceğim. Bu akşam karar verdim. Bir bodrum katında, bir şarkı dinlerken. Bir buzdolabı dükkânının köşesinde çizim yapılmaz. Burada yapılır. Senin olduğun yerde.', 'ege_el'],
      [N, 'Ece’yle Kaan’ın birkaç adım gerisinden yürüyorsun; Ece Kaan’ın koluna girmiş, Kaan bir şarkı mırıldanıyor, Ece arada bir ekliyor. Seni arkalarında bildiklerini, bir kez aynı anda dönüp bakmalarından anlıyorsun.', 'yalniz_don'],
      [N, 'Yeldeğirmeni gece yarısı bambaşka. Fırının vitrini yanık ve Cemal Abi içeride, iki kişilik hamurun başında tek başına. Ece durup vitrine bakıyor; Cemal Abi başını kaldırıp unlu elini sallıyor, Ece de sallıyor.'],
      [N, 'Lale Apartmanı’nın önünde sokak lambası yanıp sönüyor. Kapıda durduğun anda bir şey dikkatini çekiyor: karşıda, bakkalın önüne park edilmiş bir araba.'],
      [N, 'Siyah, yeni, parlak; motoru çalışmıyor ama içinde bir telefon ekranının ışığı var. Ön koltukta biri oturuyor, camlar yarı açık ve gece havasına bir koku karışıyor: nane sakızı.'],
      [N, 'Telefonun ışığı yükseliyor ve bir flaş patlıyor; apartmanın kapısına doğru, size doğru, Kaan’a doğru. Kaan kapının eşiğinde, kapüşonu başında değil.'],
      [N, 'Kombi bakımı günü bir izin fotoğrafını çekmiştin; şimdi o izi bırakan ayakkabının sahibi, gece yarısı bir arabanın içinden seni çekiyor. Roller değişmiş ve bu yeni dağılım hiç hoşuna gitmiyor.', 'iz_foto'],
      [N, 'O araba Kaan’ın bu gece nerede uyuyacağını biliyor mu, salona mı, çatıya mı, yan kapıya mı gireceğini? Kapı açık kalırsa her şeyi görecek, kapanırsa yalnızca bir kapıyı.'],
      [N, 'Yanındaki kim olursa, Ege ya da Umut, bir adım öne çıkıyor; senin değil, Kaan’ın önüne, bir duvar gibi. Arabanın ışığı onun sırtına vuruyor ve Kaan arkasında kayboluyor.'],
      [N, 'Arabanın kapısı açılmıyor, kimse inmiyor, araba yalnızca bekliyor ve telefonun ışığı yeniden yükseliyor. Kaan arabayı görüp elini kapüşonuna götürüyor, Ece onun önüne geçiyor ve hepiniz sana bakıyorsunuz.']],
      ipucu: 'Bir arabaya yürümek bir kavgayı başlatır. Bir fotoğraf ona fotoğrafla cevap verir. Kaan’ı içeri sokmak ise yalnızca bir şeyi korur.',
      choices: [
        { t: 'Sokağın karşısına yürü. Arabanın camını tıklat.', to: 'e10', set: 'tolga_gece' },
        { t: 'Telefonunu kaldır. Arabayı, plakayı, içindekini çek.', to: 'e10', set: 'tolga_foto' },
        { t: '“Kaan, içeri. Hemen.” Kapıyı arkanızdan kapat.', to: 'e10', set: 'kaan_icer', guven: { kaan: +1, ece: +1 } }] },

    e10: { set: 'ev', mood: 'gece', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Karşıya geçiyorsun; araba motoru çalıştırıyor ve farlar gözünü alıyor. Camı tıklatınca cam iki parmak iniyor ve Tolga gülümsüyor: “Gece yürüyüşü, sağlıklı.” Sonra cam kalkıyor ve araba gidiyor.', 'tolga_gece'],
      [N, 'Telefonu kaldırıp flaşı açıyorsun: araba, plaka, ön koltuk. Ön koltuktaki adam elini yüzüne kaldırıyor ama geç; fotoğraf net, lacivert ceket, anahtar kabartmalı gümüş yüzük. Araba hızla uzaklaşıyor.', 'tolga_foto'],
      [N, 'Kaan’ı içeri itiyorsun, Ece de arkasından giriyor ve kapı kilitleniyor. Arabanın farları kapının buzlu camında bir an parlayıp kayboluyor; Kaan merdivene oturup nefesini toparlıyor, Ece de yanına oturuyor.', 'kaan_icer'],
      [N, 'Merdivenden çıkarken gece yarısı Saniye Teyze’nin kapısı aralanıyor; sabahlığı üstünde, gözlüğü burnunda. “Yine geldi” diyor, “siyah araba. Bu sefer biri fotoğraf çekti, flaşı gördüm. Defterime yazdım.”'],
      [N, 'Paşa merdivende Kaan’ın ayaklarının dibinde. Kaan eğilip kediyi okşuyor ve elleri titriyor; kedi titremeyi fark edip başını Kaan’ın eline daha da bastırıyor.'],
      [N, 'Gece bir ve kimse uyumuyor: Ece mutfakta, Kaan kanepede ya da yukarıda ya da yan dairede, sen telefonunun başında. Bir bildirim geliyor ve bu numara artık bilinmeyen değil: Tolga Ersoy.'],
      [N, '“İyi akşamlar. Misafiriniz çok yetenekli. Bir ses yeteneği. Kayıp ilanındaki çocuğa ne kadar da benziyor. Tesadüfler. 4. maddeyi tekrar okumanızı tavsiye ederim. Saygılarımla.”'],
      [N, 'Altında bir fotoğraf var: gece, sokak lambası ve apartmanın kapısı; eşikte Kaan, kapüşonu başında değil, yüzü tamamen görünüyor. Bir dakika önce çekilmiş.'],
      [N, 'Bir fotoğraf daha, bu sefer içeriden: senin salonun, gündüz ışığında, kanepenin üstünde katlanmış bir yün kazak ve bir yastık. Bu fotoğraf bir salı sabahı, senin evinin içinde çekilmiş.', 'salon_kal'],
      [N, 'Bir fotoğraf daha, bu sefer içeriden: senin koridorun, gündüz ışığında, merdivene açılan kapının yanında prize takılı, yukarıya, tavana doğru çıkan bir uzatma kablosu. Bu fotoğraf bir salı sabahı çekilmiş.', 'cati_kal'],
      [N, 'Bir fotoğraf daha, bu sefer içeriden: senin mutfağın, gündüz ışığında, buzdolabının kapağında ilaç saatleri, gülen bir kavanoz ve büyük, yuvarlak, eğri harfler. Bu fotoğraf bir salı sabahı çekilmiş.', 'umut_sor'],
      [N, 'Fotoğraflara tek tek bakıyorsun; hepsi geniş açı, hepsi ilan fotoğrafı gibi, ışık iyi, açı iyi, dağınıklık az. Biri evini bir vitrine koymaya hazırlıyor ve vitrinde, kimse görmesin istediğin şeyler var.'],
      [N, 'Telefonu Ece’ye gösteriyorsun; okuyup fotoğraflara bakıyor ve eli ağzına gidiyor. “Bu bizim evimiz” diyor, “bu bizim evimizin içi.”'],
      [N, 'Ece’nin sesi titremiyor, ama tutuluyor. Bir buçuk yıldır kimsenin girmediği bir hayat, fırın, çatı, kardeş, şimdi bir yabancının telefon galerisinde, tek bir dosyada.'],
      [N, 'Kaan kalkıp yanınıza geliyor ve kapının eşiğinde, gece çekilmiş kendi yüzüne bakıyor. Hiçbir şey söylemeden elini kapüşonlunun cebine sokup katlanmış bir kâğıt çıkarıyor: annesinin telefon numarası, kendi el yazısıyla.'],
      [N, 'Ece numaraya bakıyor; kendi annesinin numarası, Kaan’ın yuvarlak, eğri harfleriyle. Kaan bir gün daha istemişti; bu kâğıt o bir günün cevabı mı? Kaan hiçbir şey söylemiyor.'],
      [N, 'Kâğıdı buzdolabının kapağına, ilaç saatlerinin, kuralların ve gülen kavanozun yanına yapıştırıyor. Bir telefon numarası, bir buzdolabı kapağında, bir karar gibi asılı duruyor.'],
      [N, 'Telefonun bir daha titriyor, bu sefer annen, gece biri buçukta ve yazıyla; annen gece yazı yazmaz. “Uyuyamadım. Otobüse bindim. Sabah sekizde Harem’deyim. Beni almana gerek yok. Adresin bende. Börek yaptım.”']],
      gelecek: 'Sabah sekizde annen Harem otogarından çıkıyor, elinde dört poşet ve bir tepsi börek. Saat on birde Lale Apartmanı’nın kapısında. Ve bugün salı.' }
  }
};
