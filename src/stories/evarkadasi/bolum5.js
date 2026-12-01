import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 5: "İhtarname"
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
    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · İhtarname', on: ['ece', 'kaan'], lines: [
      [N, 'Telefonunun ekranında Kaan’ın yüzü var. Kayıp ilanı. Ve aynı anda kapının altından, beyaz, kalın bir zarf içeri kayıyor.'],
      [N, 'Telefonu bir an göğsüne bastırıyorsun, ekranı gizler gibi. Sonra yeniden bakıyorsun. Yüz hâlâ orada. Bir okul fotoğrafı, bir kayıp ilanında. İki belge, bir çocuk.'],
      [N, 'İlandaki fotoğraf eski. Kaan bir okul önlüğüyle, saçları kısacık, kameraya gülümsemeden bakıyor. Altında: “Kaan Demir, 17 yaşında, Bursa. Üç haftadır haber alınamıyor. Görenlerin aşağıdaki numarayı araması rica olunur.”'],
      [N, 'Numara bir Bursa numarası. Babası. Paylaşımın altında yüz on iki yorum. “Allah kavuştursun.” “Kadıköy’de böyle bir çocuk gördüm galiba.” “Bu çocuk iskelede simit alıyordu.”'],
      [N, '“İskelede simit alıyordu.” Yorumu yazan bir kadın, profil fotoğrafında bir kedi. Saat sabahın beşi. Kadıköy erken uyanır ve her şeyi görür.'],
      [N, 'Zarfa bakıyorsun. Noterden. Üstünde kırmızı bir damga: “İhtarname.” Altında senin ve Ece’nin adları. Gönderen: Nevzat Ersoy, vekili Tolga Ersoy. Zarfın kâğıdı pahalı. Elinde ağır.'],
      [N, 'Ece’nin rafında bu sabah ekmek yok. Fırından eli boş gelmiş. Cemal Abi ona izin vermiş, “Kardeşine bak” demiş. Bir buçuk yılda ilk izin günü. Ece bu izni nasıl kullanacağını bilmiyor.'],
      [N, 'Kaan salondaki kanepede uyuyor. Kanepe kısa; Ece haklıydı, bacakları sarkıyor. Ayakları senin katlanır sandalyenin üstünde. Saniye Teyze’nin verdiği yün kazak üstünde, kapüşonlunun üstüne giyilmiş.', 'salon_kal'],
      [N, 'Kaan çatıda. Dün akşam hırdavatçıdan aldığınız küçük ısıtıcı bütün gece çalıştı; tavandan, ince bir uğultuyla, buzdolabının uğultusuna karıştı. İki uğultu. İki ev.', 'cati_kal'],
      [N, 'Kaan duvarın öbür tarafında, Umut’un boş odasında. Gece duvar bir kez bile tıklamadı. Sabaha karşı yalnızca bir ses geldi: biri ağızla bir gitar çalıyordu, çok alçak, ve biri onu kaydediyordu.', 'umut_sor'],
      [N, 'Ece mutfakta. Bu sabah fırından erken gelmiş. Elinde telefonu, ekranda aynı ilan. Bakışın onunkiyle buluşuyor. Sonra ikiniz de aynı anda kapının önündeki zarfa bakıyorsunuz.'],
      [N, 'Zarfı açıyorsun. Okuyorsun. Ece omzunun üstünden okuyor. Cümleler uzun, kelimeler eski. “Kiralayan, yeğeninin konut ihtiyacı nedeniyle...” “Kira döneminin sonunda, 31 Aralık itibarıyla tahliye...”'],
      [N, 'Ece bir kelimenin üstünde duruyor: “yeğeninin.” Nevzat Bey’in tek yeğeni var; Tolga. Tolga’nın kendi evi var. Bu ihtiyaç kimin ihtiyacı? Ece kâğıdı bir doktorun bir tahlile baktığı gibi okuyor; bir şey tutmuyor.'],
      [N, 'Ve sonra bir paragraf daha. “Ayrıca kiracıların kiralananı sözleşmenin 4. maddesine aykırı olarak üçüncü bir kişiye kullandırdığı tespit edilmiştir. Bu durumun devamı halinde...”'],
      [N, 'Üçüncü bir kişi. Ece’nin eli omzunda donuyor. Tolga nereden biliyor? Çatıdaki uzatma kablosunu mu gördü? Salı sabahı fotoğraf çekerken bir şey mi yakaladı? Biri mi söyledi?'],
      [N, 'Saniye Teyze dün kimseye söylemeyeceğine söz verdi. Defterine bile yazmadı. Bunu biliyorsun. Saniye Teyze’nin sözü bir dikiş gibi; sökülmez.', 'saniye_sir'],
      [N, 'Saniye Teyze’ye Kaan’ın senin kuzenin olduğunu söyledin. Teyze defterine yazdı: “Kuzen. İzmir.” Ve bir soru işareti. Defter merdivende açık durur bazen. Tolga merdivenden geçer.', 'kuzen_yalan'],
      [N, 'Kaan kanepede gözlerini açıyor; ya da duvarın öbür tarafında bir öksürük; ya da tavandan bir gıcırtı. Uyanmış. Az sonra telefonunu açacak ve kendi yüzünü görecek. Ece sana bakıyor. İlk kim söyleyecek?']],
      ipucu: 'Bir çocuğa kendi kayıp ilanını göstermek bir yüzleşmedir. Saklamak onu bir gün daha korur. Seçimi ona bırakmak ise onu büyütür.',
      choices: [
        { t: '“Kaan annesini kendisi aramalı. Bugün. Biz yanında oluruz.”', to: 'e1', set: 'kaan_ara_teklif' },
        { t: '“Bir süre daha saklayalım. Telefonunu kapatsın, dışarı çıkmasın.”', to: 'e1', set: 'sakla', guven: { kaan: -1 } },
        { t: '“İlanı ona göster. Ne yapacağına o karar versin.”', to: 'e1', set: 'kaan_karar', guven: { kaan: +1, ece: +1 } }] },

    e1: { set: 'ev', mood: G, on: ['ece', 'kaan', 'umut'], lines: [
      ['ece', 'Bugün mü? Ateşi daha yeni düştü. Ama... haklısın. Her gün biraz daha zorlaşıyor. Bir buçuk yıl önce ben de “yarın” dedim. Yarın hiç gelmedi.', 'kaan_ara_teklif'],
      [N, 'Kaan telefonunu alıyor. Annesinin numarasına bakıyor. Parmağı ekranın üstünde. Sonra bırakıyor. “Akşam” diyor. “Akşam ararım.” Ece bir şey söylemiyor. Akşam, yarının küçük kardeşi.', 'kaan_ara_teklif'],
      [N, 'Ece başını sallıyor; ama sallamıyor da. Kaan’ın telefonunu alıp kapatıyor, çekmeceye koyuyor. Kaan bunu görüyor ve yüzü bir anda kapanıyor. “Yine mi?” diyor. “Babam da telefonumu alıyordu.”', 'sakla'],
      [N, 'Ece telefonunu Kaan’a uzatıyor. Ekranda ilan. Kaan uzun uzun bakıyor. Kendi fotoğrafına. Babasının numarasına. Yorumlara. “Bu çocuk iskelede simit alıyordu.” Sonra telefonu geri veriyor. “Teşekkür ederim” diyor. “Göstermeseydiniz kızardım.”', 'kaan_karar'],
      ['kaan', 'Düşüneceğim. Gerçekten düşüneceğim. Bir gün. Bana bir gün verin. Bir gün sonra ne istediğimi söyleyeceğim. Söz. Yazarım bile.', 'kaan_karar'],
      [N, 'Ece mutfak masasına oturuyor. İhtarnameyi önüne koyuyor, düzlüyor; bir hasta dosyası gibi. Parmağıyla satırları takip ediyor. “Üçüncü kişi” kelimesinin altında duruyor. Tırnağıyla kâğıda küçük bir çentik atıyor.'],
      [N, 'Buzdolabının kapağında ilaç saatleri. Sekiz, on altı, gece yarısı. Sekizin yanına Kaan bir tik atmış bu sabah, kendi kendine. Antibiyotiğini içmiş. Ateşi otuz yedi buçuk. Bir şey yolunda.'],
      [N, 'Kapı çalıyor. Üç tık, sonra zil. Umut. Elinde iki simit ve bir çay termosu. “Duvardan bir ‘ihtarname’ kelimesi geçti” diyor. “İnce duvar. Kusura bakmayın. Bir de bu.” Telefonunu gösteriyor. Aynı ilan.'],
      [N, 'Umut ihtarnameyi okuyor. Yavaşça, bir montaj gibi; her cümleyi ikinci kez. Sonra “Konut ihtiyacı” diyor. “Hangi yeğen? Tolga’nın kendi evi var. Fenerbahçe’de. Sitede. Havuzlu. Instagram’ında var.”'],
      [N, 'Umut’un telefonunda Tolga’nın profili. Bir havuz başı, güneş gözlüğü, bir kadeh. Bir ofis, duvarda “Ersoy Gayrimenkul.” Ve en son paylaşım: bir anahtar demeti, üstünde “Yeni portföy yükleniyor.”'],
      [N, 'Kaan Umut’un telefonundaki havuz fotoğrafına bakıyor. “Bu adam” diyor. “Bu adamın ayakkabısı tık tık mı yapıyor?” Fotoğrafta Tolga’nın ayakları görünmüyor. Ama Kaan’ın sorusu odada kalıyor.'],
      [N, 'Umut simitleri ikiye bölüyor, herkese bir yarım. Kaan yarısını alıyor ve cebine koymuyor. Bunu Ece görüyor. Bir şey söylemiyor. Yalnızca kendi yarısını da Kaan’ın tabağına itiyor.'],
      [N, 'Ece’nin bir avukatı yok. Senin bir avukatın yok. Umut’un var. “Kuzenim Leyla” diyor. “Moda’da küçük bir büro. Kira davaları, boşanmalar, bir de bir kere bir papağan davası. Kazandı.”'],
      [N, 'Yasayı bilen kiracı. Tolga öyle demişti, alayla. TÜFE’yi sen söylemiştin. Şimdi o sözün altını doldurmak gerekiyor. Bir avukatın masasında, kâğıtla. Nevzat Bey’in dilinde.', 'yasa'],
      [N, 'Otuz ikiye inmişti pazarlıkta. Bir cümlede altı bin. Şimdi rakam yok; yalnızca bir tarih var. 31 Aralık. Pazarlık edilecek bir şey kalmamış gibi.', 'pazarlik'],
      [N, 'Zarfı almış, hiçbir şey söylememiştin. Şimdi o zarfın kardeşi geldi; daha kalın, daha soğuk. Susmak bir kapıyı aralık tutmamış. Kapı kendiliğinden kapanmaya başlamış.', 'sus_kabul'],
      [N, 'Leyla’yı bugün öğleden sonra görebiliriz, diyor Umut. Ama kim gidecek? Sözleşmede iki ad var; ikisi de gidebilir. Ece fırından uykusuz. Umut’un kuzeni. Ya da yalnız gidersin, kendi sesinle.']],
      ipucu: 'Avukatın masasına kiminle oturduğun, o masada kimin hikâyesinin anlatılacağını da belirler.',
      choices: [
        { t: '“Ece, birlikte gidelim. Sözleşmede ikimizin adı var.”', to: 'e2', set: 'avukat_ece', guven: { ece: +1 } },
        { t: '“Umut, sen gel. Kuzenin, sen konuşursun.”', to: 'e2', set: 'avukat_umut', guven: { umut: +1 } },
        { t: '“Ben giderim. Tek başıma. Siz Kaan’la kalın.”', to: 'e2', set: 'avukat_tek', guven: { kaan: +1 } }] },

    e2: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Moda. Bir yokuşun ortasında eski bir apartmanın birinci katı. Kapıda pirinç bir levha: “Av. Leyla Aksoy.” Levhanın altında, bantla yapıştırılmış bir kâğıt: “Kedi dışarı çıkmasın lütfen.”'],
      [N, 'Büro tek oda. Duvarlar kitap. Pencerenin önünde bir masa, masanın üstünde dosyalar, dosyaların üstünde bir kedi. Turuncu, kocaman. Bir dosyanın tam ortasına yatmış, bir mühür gibi.'],
      [N, 'Leyla kırkına yakın, kısa saçlı, gözlüğü kafasının üstünde. Elinde bir fincan; fincanın üstünde “Dünyanın en iyi teyzesi.” Umut’un kupası aklına geliyor. Bu ailede kupalar hep bir şey söylüyor.'],
      [N, 'Ece yanında, montunu çıkarmadan oturuyor. Fırından çıkıp hiç uyumadan gelmiş. Leyla ona bakıyor, unlu tırnaklarına, gözlerinin altına. Bir şey sormuyor. Bir bardak su koyuyor önüne.', 'avukat_ece'],
      [N, 'Umut kuzenine sarılıyor. Leyla onun saçını karıştırıyor. “Ses adam” diyor. “Hâlâ annenin kupasıyla mı kahve içiyorsun? Babanın kupası. Pardon.” Umut bir an duruyor. Sonra gülüyor. Sana bakarak.', 'avukat_umut'],
      [N, 'Tek başınasın. Bekleme sandalyesi yok; kitapların arasında bir tabure. Leyla taburenin üstündeki dosyaları kaldırıyor, kedi homurdanıyor. “Otur” diyor. “Umut senden bahsetti. Duvar komşusu. Kibar biriymişsin.”', 'avukat_tek'],
      [N, 'Pencerenin önünde bir saksı. İçinde bir kaktüs, kaktüsün üstüne bir post-it yapıştırılmış: “Dava: 2019. Sonuç: hâlâ yaşıyor.” Leyla bakışını görüyor. “Müvekkilimdi” diyor. “Boşanmada kaktüsü kim alacak diye tartıştılar. Kaktüsü ben aldım.”'],
      [N, 'Leyla ihtarnameyi okuyor. Hızlı. Bir yerde duruyor, bir kaşını kaldırıyor. Bir yerde gülüyor, kısa ve kuru. Sonra zarfı masaya bırakıyor, kedinin yanına. Kedi zarfı kokluyor ve ondan uzaklaşıyor.'],
      [N, '“Üç şey var” diyor, parmaklarıyla sayarak. “Bir: kira artışı. Konut kiralarında yenileme döneminde artış, bir önceki yılın TÜFE ortalamasıyla sınırlı. Otuz sekiz bin uçuk. Otuz iki de uçuk. Mahkemede bu rakam ayakta kalmaz.”'],
      [N, '“İki: ihtiyaç. Ev sahibi, kendisi ya da bakmakla yükümlü olduğu biri için konut ihtiyacı varsa tahliye isteyebilir. Ama ihtiyaç gerçek ve samimi olmalı. Yeğen, bakmakla yükümlü olunan kişi değil, kural olarak. Havuzlu sitede oturan yeğen hiç değil.”'],
      [N, '“Üç: dava açmadan önce arabulucuya gitmek zorunlu. Kira uyuşmazlıklarında arabuluculuk dava şartı. Yani önce bir masa var. Bir arabulucu, iki taraf. Orada her şey konuşulur. Hazırlıklı gelen kazanır.”'],
      [N, 'Leyla gözlüğünü kafasının üstünden indiriyor. Ama asıl mesele 4. madde, diyor. Üçüncü kişiye kullandırma. Misafir başka, sürekli oturan başka. Ev sahibi bunu kanıtlarsa iş değişir. Nereden biliyorlar?'],
      [N, 'Leyla ihtarnamenin altındaki imzaya bakıyor. Titrek, eğri bir imza. “Bu imza kendi imzasına benziyor mu?” diye soruyor. Bilmiyorsun. Nevzat Bey’in imzasını hiç görmedin. Kira elden ödeniyor; makbuz yok.'],
      [N, 'Bir an sessizlik. Kedi bir kalemi masadan aşağı itiyor. Kalem yerde yuvarlanıyor. Kimse almıyor. Leyla bekliyor. Bir avukatın bekleyişi; acele yok, ama kaçış da yok.'],
      [N, 'Telefonunda bir klasör var. Adı yok; içinde Duvar_1, ıslak bir ayakkabı izinin fotoğrafı, bir sakız kâğıdı. Salı sabahları. Leyla’ya hepsini gösterebilirsin. Ya da bir kısmını. Ya da başka bir şey sorabilirsin.'],
      [N, 'Islak makosen izi telefonunda. Topuğundaki çentik net. Kombi bakımı günü, banyonun önünde. Çektiğin an Şükrü Usta’nın terliği izi silmişti. Ama fotoğraf duruyor.', 'iz_foto']],
      ipucu: 'Bir avukata kanıtlarını göstermek kozlarını masaya sürmektir; saklamak onları sonraya bırakmak. Kaan’ı sormak ise başka bir dosya açar.',
      choices: [
        { t: 'Her şeyi göster: kaydı, izi, kokuyu, salı sabahlarını.', to: 'e3', set: 'kanit_goster' },
        { t: '“Henüz kanıtımız yok. Neye ihtiyacımız var?”', to: 'e3', set: 'kanit_sakla' },
        { t: '“Bir de... evde kaçmış bir çocuk var. On yedi yaşında. Bunun hukuku ne?”', to: 'e3', set: 'kaan_hukuk', guven: { ece: -1 } }] },

    e3: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Leyla Duvar_1’i dinliyor. İki kez. Üçüncüde gözlerini kapatıyor. “Salı ve perşembe ev boş.” Sonra izin fotoğrafına bakıyor, yakınlaştırıyor. Sonra gözlüğünü çıkarıyor.', 'kanit_goster'],
      [N, '“Kiracının izni olmadan eve girmek konut dokunulmazlığını ihlal” diyor. “Ev sahibi bile giremez, yeğeni hiç giremez. Bu bir suç. Ama bir ses kaydı bir yüz değildir. Kim olduğunu kanıtlamanız gerek. Kim, ne zaman, hangi anahtarla.”', 'kanit_goster'],
      [N, 'Leyla başını sallıyor. “Dürüstsünüz, iyi” diyor. “Ama bir şeyler var, yüzünüzden okunuyor. İhtiyacınız olan şu: kim girdi, ne zaman girdi, hangi anahtarla girdi. Bu üçü olursa arabulucu masasında elinizde bir şey olur.”', 'kanit_sakla'],
      [N, 'Leyla’nın yüzü değişiyor. Kalemini bırakıyor. Kediyi bile kucağından indiriyor. “On yedi yaşında, kayıp ilanı verilmiş bir çocuk mu?” diyor. Ece masanın altında ellerini birbirine kenetliyor.', 'kaan_hukuk'],
      [N, '“Kimseyi suçlamayacağım” diyor Leyla. “Ama şunu bilin: reşit olmayan bir çocuğun ailesi ve gerekirse çocuk birimleri bilgilendirilmeli. Bir abla için bile. Bu sizi korur. Çocuğu da korur. Bu dosyayı ben açmam. Siz kapatırsınız. En kısa sürede.”', 'kaan_hukuk'],
      [N, 'Leyla bir sayfaya bir şeyler yazıyor. Üç başlık, altlarında maddeler. Arabuluculuk tarihi gelir, diyor; bir iki hafta içinde. Davet mektubu. O zamana kadar delil toplayın. Tarihli, saatli, tanıklı.'],
      [N, '“Anahtar” diyor bir de, kalemin ucuyla kâğıda vurarak. “Eski binalarda yedek anahtarlar kaybolur. Ev sahibinin anahtarlığına bakın. Kaç anahtar var, hangileri eksik. Bir anahtar bir yüzden daha iyi konuşur.”'],
      [N, 'Kırmızı iplikli anahtar aklına geliyor. Nevzat Bey’in anahtarlığı. İlk gün başparmağı o ipin üstünde durmuştu. “Olmaması lazım.”'],
      [N, 'Bir şey daha söylüyor Leyla, dosyayı kapatırken: Ev sahibi yaşlıysa ve yeğeni vekâletle iş yapıyorsa, vekâletnameye bakın. Ne kadar geniş? Satış yetkisi var mı? Kira yetkisi? Bazen bütün dosya bir vekâletnamenin bir satırında saklıdır.'],
      [N, 'Leyla ücret konuşmuyor. Umut’a bakıyor, Umut başını sallıyor. Leyla “Bu ses adamın hatırına” diyor. “Bir de kedim seni sevdi.” Kedi gerçekten senin ayağının dibinde, ayakkabı bağcığını yiyor.'],
      [N, 'Çıkarken Leyla kapıda seni durduruyor. “Ev sahibiyle konuşun” diyor. “Yeğeniyle değil. Ev sahibinin kendisiyle. Bu dosyaların yarısı ev sahibinin hiçbir şey bilmemesiyle başlar.”'],
      [N, 'Leyla bir kartvizit uzatıyor. Arkasına elle bir şey yazmış: “Tarih, saat, kim, nasıl. Her şeyi yaz. Defter tut.” Defter tut. Bu apartmanda zaten biri defter tutuyor. İkinci kattaki bir terzi.'],
      [N, 'Sokağa çıkıyorsun. Moda’nın yokuşu. Telefonun titriyor. Saniye Teyze; kısa mesajı öğrenmiş, büyük harflerle yazıyor: “NEVZAT GELDİ. SARDUNYALARA. SİZİN KAPININ ÖNÜNDE BEKLİYOR. ANAHTARI VAR AMA KULLANMIYOR. İYİ ADAM.”'],
      [N, 'Ev sahibinin kendisi. Kapının önünde. Anahtarı var ama kullanmıyor. Kırmızı iplikli bir anahtarlık bir adamın cebinde, bir apartmanın kapısında, seni bekliyor. Yokuştan aşağı koşmaya başlıyorsun.']],
      next: 'e3b' },

    e3b: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      [N, 'Apartmanın kapısı aralık; bu kez kâğıtla değil, Saniye Teyze’nin terliğiyle. Teyze terliğini kapıya sıkıştırmış, kendisi tek terlikle merdivende duruyor. Seni bekliyor.'],
      ['saniye', 'Yavaş gel, {kh}. Nefesin kesilmiş. Nevzat bir yere kaçmıyor. Kırk yıldır bu apartmandan hiçbir yere kaçamadı. Ben de kaçamadım. Gel, bir dakika dur.'],
      [N, 'Saniye Teyze’nin elinde defter. Bu kez açık. Bir sayfayı gösteriyor. Dün. “23.50: siyah araba, karşıda. Işık yanık. 00.40: gitti.” Önceki gün. Aynısı. Ondan önceki gün. Aynısı.'],
      ['saniye', 'Üç gecedir karşıda bir araba bekliyor. İçinde biri oturuyor. Sigara içmiyor, ışığı yanık. Ben uyuyamam zaten, cama otururum. Kimdir, bilmem. Plakasını yazdım. Gözlüğümle yazdım, doğrudur.'],
      [N, 'Plaka defterde, büyük harflerle, iki kez yazılmış. Saniye Teyze sayfayı yırtmıyor; telefonunla fotoğrafını çekmeni bekliyor. Çekiyorsun. Defter bir kez daha kanıt oluyor.'],
      [N, 'Teyze sesini alçaltıyor. Nevzat’a bir şey söyleme, diyor. Yüreği zayıf. Geçen kış hastanede yattı, Tolga bir kez bile gelmedi. Ben gittim. Çorba götürdüm. Melahat olsa o da götürürdü.'],
      [N, 'Merdivenden yukarı çıkıyorsun. Saniye Teyze terliğini kapıdan alıp ayağına geçiriyor. Paşa arkandan geliyor, bir basamak geride, bir koruma gibi. Üçüncü katın sahanlığından bir öksürük geliyor. Yaşlı bir öksürük.']],
      next: 'e4' },

    e4: { set: 'apartman', mood: G, on: ['nevzat', 'saniye'], lines: [
      [N, 'Nevzat Bey senin kapının önünde, katlanır bir taburede oturuyor. Taburesini Saniye Teyze vermiş. Elinde gübre şişesi, kucağında simit torbası. Gözleri kapalı. Uyumuyor; bekliyor.'],
      [N, 'Seni görünce ayağa kalkmaya çalışıyor. Dizleri gıcırdıyor. Bastonuna dayanıyor. “Evladım” diyor. “Rahatsız etmek istemedim. Anahtarım var ama girmedim. Kiracının evine girilmez.”'],
      [N, 'Kapının önündeki boş saksıda iki dondurma çubuğu. Biri “Lütfen koparmayın. Bu bir deney.” Öbürü “Ben de koparmadım.” Nevzat Bey çubuklara bakıyor, okuyor, gülümsüyor; bıyığının altında.'],
      [N, 'İhtarname. Senin çantanda, kalın zarfıyla. Nevzat Bey zarfı görüyor. Yüzü buruşuyor. Sanki zarf onu ısırmış gibi. “Onu gördün demek” diyor. “Ben... ben imzaladım mı bilmiyorum.”'],
      ['nevzat', 'Tolga geçen hafta bir sürü kâğıt getirdi. “Amca, emlak vergisi, aidat, sigorta” dedi. Gözlüğüm yanımda değildi. İmzaladım. Hepsini. Bu da aralarında mıymış? Yeğen evlenecekmiş. Hangi yeğen? Tolga’dan başka yeğenim yok ki.'],
      [N, 'Saniye Teyze ikinci kattan çıkıyor; elinde iki fincan kahve, bir tepside. “Nevzat” diyor. “Kahveni iç. Sonra konuş. Kırk yıldır aç karnına konuşursun, her seferinde yanlış konuşursun.”'],
      [N, 'Nevzat Bey kahveyi alıyor. Ellerinin titremesini fincan tabağının şıngırtısından anlıyorsun. Saniye Teyze ona bakıyor, sonra sana. Defterini cebinden çıkarmıyor bu sefer. Bu konuşma deftere yazılmayacak.'],
      ['saniye', 'Melahat sağken Tolga bu merdivenden ayakkabısını çıkarmadan geçmezdi. Melahat öldü, Tolga ayakkabısıyla geçmeye başladı. Hem de nasıl ayakkabı. Tık tık. Bütün apartman duyuyor.'],
      [N, 'Tık tık. Kaan’ın gündüz duyduğu ses. Saniye Teyze’nin defterindeki makosen. Nevzat Bey “Tolga iyi çocuktur” diyor; ama sesi kendi cümlesine inanmıyor.'],
      [N, 'Sardunyaları sabah sulamışsın. Nevzat Bey’e söz vermiştin. O da bunu biliyor; dün gece Saniye Teyze ona telefonda söylemiş. “Sabah suluyor, kahvesini içerken.” Nevzat Bey bunu duyunca ağlamış mı? Saniye Teyze söylemedi.', 'sardunya'],
      [N, 'Kombi bakımı günü Nevzat Bey sana Melahat’in sardunyaları nasıl suladığını anlatmıştı. Fincanı korkuluğa koyardı. Şimdi aynı fincan değil ama aynı korkuluk. Gözü yine balkona kayıyor.', 'nevzat_sardunya'],
      [N, 'Kapıda Tolga’ya “Kiracının evine girilmez” demiştin. Nevzat Bey o cümleyi sana bugün geri veriyor. Kapının önünde oturmuş, anahtarı cebinde.', 'kapi_hakki'],
      [N, 'Salı sabahı evinde olduğunu Tolga’nın yüzüne söylemiştin. Tolga gülmüştü. Nevzat Bey o gün yere bakmıştı. Bugün yere bakmıyor. Sana bakıyor. Bir şey soracak.', 'tolga_yuzles'],
      [N, 'Yeleğinin cebinden anahtarlık sarkıyor. Kalabalık, eski, ağır. Bir sürü anahtar, bir sürü renk. Kırmızı ip görünüyor. İpin ucu. İpin ucunda bir şey var mı? Buradan göremiyorsun.']],
      ipucu: 'Yaşlı bir adamın anahtarlığına bakmak onun hafızasına bakmaktır. Yeğenini söylemek bir yarayı açar. Bir fincan çay ise önce kalbi açar.',
      choices: [
        { t: '“Nevzat Bey, anahtarlığınıza bakabilir miyim?”', to: 'e5', set: 'anahtar_bak' },
        { t: '“Tolga evime izinsiz giriyor. Kaydım var.”', to: 'e5', set: 'tolga_ifsa', guven: { nevzat: -1 } },
        { t: '“İçeri gelin. Bir çay demleyeyim. Melahat Hanım’ı anlatın.”', to: 'e5', set: 'melahat_cay', guven: { nevzat: +1 }, toast: 'Nevzat Bey bastonunu kapının yanına yasladı.' }] },

    e5: { set: 'ev', mood: G, on: ['nevzat'], delil: 'anahtar', lines: [
      [N, 'Nevzat Bey anahtarlığı cebinden çıkarıyor. Ağır. Masaya koyuyor. Bir şey diyecek, demiyor; yalnızca parmağıyla anahtarları birer birer ayırıyor. Bir sayım.', 'anahtar_bak'],
      [N, 'Nevzat Bey’in yüzü bir an kırmızıya dönüyor. “Kayıt mı?” diyor. “Ne kaydı? Tolga mı?” Sonra bir şey hatırlıyormuş gibi yeleğinin cebine uzanıyor. Anahtarlığı çıkarıyor. Masaya koyuyor. Sayıyor.', 'tolga_ifsa'],
      [N, 'Çayı demliyorsun. İnce belli, yaldızlı bardaklar. Nevzat Bey bardağı görünce bir an duruyor. “Bunlar bizim bardaklar” diyor. “Düğün hediyesi. Saniye getirmişti.” Çay içerken anahtarlığı çıkarıp masaya koyuyor; ağır geliyor cebine.', 'melahat_cay'],
      ['nevzat', 'Melahat her anahtara bir renk verirdi. Kırmızı ip: altı numara, yedek. Mavi ip: beş numara. Yeşil: bodrum. Sarı: posta kutusu. Bir de çatı vardı, onu Melahat saklardı, bana vermezdi. “Kaybedersin” derdi.'],
      [N, 'Nevzat Bey anahtarları masaya tek tek diziyor, renklerine göre. Melahat’in sistemi. Otuz bir yıl boyunca ona ait olmayan bir düzen; şimdi elleri o düzeni ezbere biliyor.'],
      [N, 'Masanın üstünde anahtarlar. Mavi ipli bir anahtar. Yeşil ipli. Sarı ipli. Kendi dairesinin, Kozyatağı’nın anahtarları. Ve kırmızı ip. Kırmızı ip var. Ucunda anahtar yok.'],
      [N, 'İp boş bir halkada bitiyor. Halka açık, ağzı hafif aralanmış; biri anahtarı halkadan çıkarmış ve halkayı kapatmayı unutmuş. Ya da kapatmaya uğraşmamış.'],
      [N, 'Nevzat Bey boş halkaya bakıyor. Bir dakika. Hiçbir şey söylemiyor. Sonra halkayı parmağıyla kapatıyor. Sıkıca. Sanki şimdi kapatırsa anahtar geri gelecekmiş gibi.'],
      ['nevzat', 'İlk gün sen sordun bana. “Başka kimde anahtar var?” Ben “Olmaması lazım” dedim. Olmaması lazımdı. O gün kırmızı ipe baktım. Anahtar vardı. Eminim. Vardı. Ne zaman gitti bu?'],
      [N, 'İlk gün başparmağının ipin üstünde durduğunu görmüştün. Demek o gün anahtar oradaydı. Ya da Nevzat Bey öyle sanıyor. Bir buçuk aydır kimse saymamış.'],
      ['nevzat', 'Tolga anahtarlığımı her hafta alır. “Amca, posta kutusuna bakayım, faturaları getireyim.” Sarı ipli anahtar. Getirir de. Faturaları masama koyar. Çok yardımcı olur. Çok.'],
      [N, '“Çok yardımcı” derken Nevzat Bey’in sesi incelmiyor; düzleşiyor. Bir şeyin anlamı sesin içinde yavaş yavaş değişiyor. Çay bardağını masaya bırakıyor. Tabağına değil, masaya.'],
      [N, 'Kaan’ın sesi. Çatıdan, ya da salondan, ya da duvarın öbür tarafından; ağızla yapılmış bir gitar. “Kırk İki Basamak.” Nevzat Bey başını kaldırıyor. “Bu ne?” diyor. Cevap vermiyorsun. Nevzat Bey de üstelemiyor. Dinliyor.'],
      [N, '“Melahat de şarkı söylerdi” diyor sonunda. “Bulaşık yıkarken. Hep aynı şarkıyı. Bir kere sordum, ‘Bu ne şarkı’ dedim. ‘Uydurdum’ dedi. Otuz yıl uydurduğu şarkıyı söyledi. Ben adını bile bilmiyorum.”'],
      [N, 'Balkon kapısından sardunyalar görünüyor. Kırmızı olanı, en büyüğü. Tolga’nın fotoğraf için yerinden oynattığı saksı. Sen eski yerine geri koymuştun. Toprağın dairesinin içine.'],
      ['nevzat', 'Ben ne yapayım evladım? Yaşlandım. Gözüm görmüyor. İmzaladığımı bilmiyorum. Yeğenimden başka kimsem yok, kızım Kozyatağı’nda, kendi derdinde. Tolga olmasa faturaları kim getirir?'],
      [N, 'Soruyor. Gerçekten soruyor. Bir ev sahibi kiracısına. Altmış sekiz yaşında bir adam yirmili yaşlarındaki birine. Cevap vermelisin ve cevabın bu adamın yeğeniyle arasındaki ipi ya gerer ya gevşetir.']],
      ipucu: 'Yaşlı bir adamı korumak bazen ona hiçbir şey yaptırmamaktır. Bazen bir şeyi geri istetmektir. Bazen de karısının yazısını göstermektir.',
      choices: [
        { t: '“Hiçbir şey yapmayın. Tolga’ya bir şey sormayın. Bize bırakın.”', to: 'e6', set: 'sessiz_takip', guven: { nevzat: +1 } },
        { t: '“Anahtarı geri isteyin. Bugün. Telefonla.”', to: 'e6', set: 'anahtar_iste' },
        { t: 'Ev Defteri’ni çekmeceden çıkar, “Çatı” zarfını göster: “Melahat Hanım sizi biliyordu.”', to: 'e6', set: 'defter_goster', guven: { nevzat: +1 }, toast: 'Nevzat Bey yazıya dokundu. Bir kez.' }] },

    e6: { set: 'kafe', mood: G, on: ['ege'], lines: [
      ['nevzat', 'Size bırakayım. Peki. Ben bir şey sormam. Sormam. Sardunyalara bakarım yalnızca. Bir de... dikkat edin. Tolga küçükken de oyunu kaybedince topu alıp giderdi.', 'sessiz_takip'],
      [N, 'Nevzat Bey telefonu çıkarıyor. Tuşlara uzun uzun bakıyor. Tolga’yı arıyor. Meşgul. Bir daha. Meşgul. Telefonu masaya koyuyor. “Meşgul” diyor. “Hep meşgul. Bana hep meşgul.”', 'anahtar_iste'],
      [N, 'Sonra Tolga’ya bir sesli mesaj bırakıyor. “Oğlum, altı numaranın yedeği sende mi? Getir. Bugün. Amcan istiyor.” Bırakırken sesi bir an güçleniyor. Gümrükte otuz yıl çalışmış bir adamın sesi.', 'anahtar_iste'],
      [N, 'Ev Defteri’ni açıyorsun. Çatı zarfını. “Çamaşırlar için. Nevzat’a verme, kaybeder.” Nevzat Bey yazıya bakıyor. Gözlüğü yok ama okuyor; bu yazıyı gözsüz de okur. Parmağı harflerin üstünde.', 'defter_goster'],
      ['nevzat', 'Haklıymış. Kaybettim. Anahtarı değil. Her şeyi. Ama bu defteri kaybetmedim. Sen buldun. Sağ ol evladım. Bunu saklayın. Benden de saklayın. Kaybederim.', 'defter_goster'],
      [N, 'Öğleden sonra. Fincan. Sevim Abla’nın makinesi hırıldıyor. Ege tezgâhın arkasında, ama bugün kahve yapmıyor; tezgâhın üstüne bir laptop koymuş, kulaklığı takmış. Seni görünce kulaklığı çıkarıyor.'],
      [N, 'Ön jüri dün yapıldı. Ege seni aradığında “Ben hallederim” demişti. Halletmiş. Nuran Hanım gözlüğünü takmamış. Bir kez başını sallamış. Ege bunu anlatırken bir kez bile abartmıyor.', 'ege_ara'],
      [N, 'Ön jüri dün yapıldı. Sen gelmedin. Ege tek başına sunmuş. Nuran Hanım “Ortağınız?” diye sormuş. Ege “Acil durum” demiş. Nuran Hanım gözlüğünü takmış.', '!ege_ara'],
      [N, 'Projenizi tek bir apartmana daraltmıştınız. Lale Apartmanı’na. Ege laptopta bir harita açıyor: kırk iki basamak, altı daire, her birinin yanında renkli çizgiler. Bir buzdolabı, bir terzi makinesi, bir duvar.', 'proje_ev'],
      [N, 'Ege kendi projesini yapıyor artık. Ortağı yok. Ama laptopunda bir dosya açık: “Kadıköy, ses haritası, taslak.” Dosyanın bir köşesinde senin adın yazılı, sonra silinmiş, sonra yeniden yazılmış.', 'ege_ret'],
      ['ege', 'Bir şey oldu sende. Gözünden belli. Hastane mi, kira mı, ev arkadaşın mı? Hepsi mi? Hepsi. Tamam. Ben sormam. Ben kahve yaparım. Patates biçiminde.'],
      [N, 'Kafenin köşesindeki masada iki kız yine ders çalışıyor. Birinin telefonunda Kaan’ın kayıp ilanı açık. Arkadaşına gösteriyor. “Yazık” diyor. Arkadaşı “Kaçmıştır” diyor. “Ben de kaçmak isterdim on yedimde.” Sonra ikisi de derslerine dönüyor.'],
      [N, 'Patates latte. Bu sefer gerçekten bir kalbe benziyor; neredeyse. Ege fincanı önüne koyuyor ve elini fincanın yanında bırakıyor. Bir parmak ötede. Umut’un balkon korkuluğundaki eli gibi.'],
      ['ege', 'Bu akşam ne yapıyorsun? Perşembe. Bir yerde müzik var mı? Ben yeni bir yere gitmek istiyorum. Kadıköy’de her bar aynı. Hepsinde aynı şarkı çalıyor.'],
      [N, 'Perşembe. Arka Oda. Ece bu akşam şarkı söyleyecek. Cemal Abi “Para için değil, alkış için” demişti. Ece’nin hayatının kimsenin görmediği kısmı. Ege’yi oraya götürmek bir şey; Ece’nin sırrını büyütmek gibi.'],
      [N, 'Ece’nin şarkısını hiç duymadın. Yalnızca fırının arka kapısından, radyoya eşlik eden bir mırıltı. Ve duşta, Umut’un duyduğu. Bu akşam gerçeğini duyabilirsin. Ama yalnız gitmek de bir seçenek.'],
      [N, 'Ege bekliyor. Sevim Abla mutfaktan başını uzatıyor, “Ege, fincanlar!” diyor. Ege duymuyor. Ya da duymazdan geliyor. Gözleri sende.']],
      ipucu: 'Ege’yi bir geceye davet etmek ona kapı açar. Kaan’ı anlatmak ona bir sırrı emanet eder. Projeye dönmek ise güvenli, ama biraz yalnız.',
      choices: [
        { t: '“Bu akşam benimle gel. Bir arkadaşım şarkı söylüyor.”', to: 'e7', set: 'ege_davet', guven: { ege: +1 } },
        { t: 'Ege’ye Kaan’ı anlat. Kayıp ilanını, çatıyı.', to: 'e7', set: 'ege_kaan' },
        { t: '“Bu akşam çalışalım. Proje. Kayıtları dinleyelim.”', to: 'e7', set: 'proje_odak' }] },

    e7: { set: 'kafe', mood: 'gece', on: ['ece', 'kaan', 'ege?ege_davet', 'umut'], lines: [
      [N, 'Ege kahve fincanını bırakıyor. “Şarkı mı?” diyor. “Arkadaşın mı? Ev arkadaşın mı?” Kendi kendine gülümsüyor. “Gelirim. Saat kaçta? Ben hiçbir şeye zamanında gelmem ama bu sefer erken gelirim.”', 'ege_davet'],
      [N, 'Ege dinliyor. Bir kez bile sözünü kesmiyor. Sonunda telefonunu çıkarıyor, ilanı açıyor, uzun uzun bakıyor. “Bu çocuğu iskelede gördüm” diyor. “Martıya simit verirken. İkiye bölmüştü. Yarısını cebine koydu.”', 'ege_kaan'],
      [N, 'Ege “Kimseye söylemem” diyor. Sonra bir şey daha ekliyor: “Ama bu akşam bir yere gideceksen, ben de geleyim. Bir çocuk saklıyorsan bir yetişkin daha işinize yarar. Ben yetişkin sayılırım. Belgem var.”', 'ege_kaan'],
      [N, 'Ege başını sallıyor. Laptopunu açıyor. Kulaklığın bir tekini sana uzatıyor. Kayıtlar. Vapur düdüğü, merdiven, buzdolabı. Bir saat çalışıyorsunuz. Sonra sen “Gitmem lazım” diyorsun. Ege “Biliyorum” diyor. Bilmiyor. Ama bırakıyor.', 'proje_odak'],
      [N, 'Arka Oda. Yeldeğirmeni’nde, bir bodrum katı. Merdivenden iniyorsun; on iki basamak. Kapıda bir adam, kolunda bir dövme, “Bugün akustik” diyor. İçerisi loş, duvarlar tuğla, tavandan sarkan ampuller.'],
      [N, 'On iki masa. Hepsi dolu değil. Bir köşede iki üniversiteli, bir köşede yaşlı bir çift el ele. Bara yakın bir masada Umut. Kulaklıksız. Onu kulaklıksız ilk kez görüyorsun. Kulakları çıplak, savunmasız gibi.'],
      [N, 'Kapının yanındaki gölgede biri. Kapüşonlu. Saniye Teyze’nin yün kazağı kapüşonlunun üstünde. Kaan. Ece ona “gelme” demiş olmalı. Gelmiş. Kapıdaki adam onu içeri almamış; eşikte, merdivenin son basamağında oturuyor.'],
      [N, 'Barın arkasında bir kadın kokteyl karıştırıyor; ama kimse kokteyl içmiyor, herkes bira içiyor. Kadın yine de karıştırıyor. Kendine. Bardağın içindeki buz bir ritim tutuyor. Kaan kapıda o ritmi duyuyor; başı hafifçe sallanıyor.'],
      [N, 'Ece’nin adı duvardaki karatahtada yazılı. “Perşembe: E.” Yalnızca bir harf. Soyadı yok, hikâye yok. Bir harf ve bir saat. Ece burada da saklanıyor; ama burada saklanırken görünüyor.'],
      [N, 'Sahne küçük. Bir tabure, bir mikrofon, bir gitarist; gözleri kapalı, sakallı. Ece sahneye çıkıyor. Siyah bir elbise; bir buçuk aydır hiç görmediğin bir Ece. Saçları açık. Unsuz. Ayakları çıplak.'],
      [N, 'Mikrofonu tutuyor. Elleri titremiyor. Hiç. Hastanede söylediği gibi. Gözlerini kapatıyor. Gitarist bir akor basıyor. Ece söylemeye başlıyor.'],
      [N, '“Gece yoğurduğum her şey sabah ekmek olur. Bir tek ben hamur kalırım, kimse beni fırına koymaz.” Sesi alçak, temiz, biraz kısık. Fırında Cemal Abi’nin radyosuyla söylediği ses. Buzdolabının uğultusunu bastıran ses.'],
      [N, '“Annem bana doktor der, ben ona yorgunum derim. İkimiz de doğruyu söyleriz, ikimiz de yalan.” Bar susuyor. Yaşlı çift el ele tutuşmayı bırakmış, dinliyor. Umut gözlerini kapatmış.'],
      [N, 'Kapıdan bir ses geliyor. Çok alçak. Ağızla yapılmış bir ritim. Tıs, tık, tıs. Kaan, eşikte, ablasına eşlik ediyor. Gitarist gözlerini açıyor, kapıya bakıyor, gülümsüyor ve temposunu Kaan’ın ritmine uyduruyor.'],
      [N, 'Ece ritmi duyuyor. Gözlerini açıyor. Kapıya bakıyor. Kardeşini görüyor. Bir an sesi kırılıyor; bir an. Sonra devam ediyor. Daha yüksek. Şarkının son kıtası:'],
      [N, '“Kırk iki basamak, birinde bozuk bir nota. Sen o notaya basma, ben basarım, ben alışığım.” Son akor. Sessizlik. Sonra alkış. On iki masa için çok büyük bir alkış.'],
      [N, 'Ece sahnenin kenarında duruyor. Mikrofon hâlâ elinde. Gözleri kapıda, Kaan’da. Gitarist ona bir şey fısıldıyor; “Bir tane daha, ikiniz?” Ece sana bakıyor. Kapı tarafındaki masada oturuyorsun. Kaan’a en yakın olan sensin.']],
      ipucu: 'Bir sahne görünür olmaktır; kayıp ilanı verilmiş biri için de. Gizlemek korur ama susturur. Sen çıkarsan, herkes sana bakar.',
      choices: [
        { t: 'Kaan’ın elinden tut, sahneye götür.', to: 'e8', set: 'kaan_sahne', guven: { kaan: +1, ece: +1 }, toast: 'Bar ayağa kalktı. Biri telefonunu kaldırdı.' },
        { t: 'Kaan’ın yanına git: “Burada görünme. Eve gidelim.”', to: 'e8', set: 'kaan_gizle', guven: { kaan: -1 } },
        { t: 'Kendin kalk, sahneye çık: “Ben def çalarım. Kötü çalarım.”', to: 'e8', set: 'sen_sahne', guven: { ece: +1 } }] },

    e8: { set: 'kafe', mood: 'gece', on: ['ece', 'kaan', 'umut', 'ege?ege_davet', 'ege?ege_kaan'], lines: [
      [N, 'Kaan’ın eli soğuk. Kalkmak istemiyor; sonra kalkıyor. Sahneye kadar on adım. Ece mikrofonu ona uzatıyor. Kaan mikrofona bir şey söylemiyor; yalnızca ağzıyla bir gitar çalıyor. “Kırk İki Basamak.” Ece üstüne söylüyor.', 'kaan_sahne'],
      [N, 'Bar ayağa kalkıyor. Biri telefonunu kaldırmış, çekiyor. Bir başkası. Üçüncüsü. Kırmızı kayıt ışıkları, karanlıkta, küçük yıldızlar gibi. Ece görüyor. Kaan görmüyor. Kaan gözlerini kapatmış, çalıyor.', 'kaan_sahne'],
      [N, 'Ece şarkının sonunda kardeşine doğru eğiliyor ve mikrofonu ağzına yaklaştırıyor. “Kaan” diyor, alçak sesle. Barda ilk kez bir isim söyleniyor. Bir kayıp ilanındaki isim. Ece bunu fark etmiyor.', 'kaan_sahne'],
      [N, 'Kaan’ın yanına çömeliyorsun. “Eve gidelim” diyorsun. Kaan sana bakıyor. Sonra sahneye, ablasına. “Bir kere” diyor. “Bir kere görünmek istedim.” Kalkıyor. Merdivenden çıkıyor. Ece şarkıyı yalnız bitiriyor.', 'kaan_gizle'],
      [N, 'Sahneye çıkıyorsun. Gitarist sana bir tef uzatıyor. Kötü çalıyorsun. Gerçekten kötü. Bar gülüyor. Ece gülüyor, mikrofona. Kaan kapıda gülüyor, ritmi senin kötü tefine uyduruyor. Kimse kimseye bakmıyor; herkes sana bakıyor.', 'sen_sahne'],
      [N, 'Yaşlı çift kalkarken Ece’nin yanından geçiyor. Kadın Ece’nin koluna dokunuyor. “Annen gurur duyardı” diyor. Ece bir an donuyor. Kadın onu tanımıyor; yalnızca söylüyor, herkese söyleyeceği gibi. Ece “Teşekkür ederim” diyor. Sesi çatallanıyor.'],
      [N, 'Gece yarısı. Arka Oda boşalıyor. Ece sahne arkasında, Kaan’la. Gitarist Ece’ye bir zarf veriyor; bira parası, alkış parası. Ece zarfı Kaan’ın cebine sokuyor.'],
      [N, 'Umut barın önünde. Kulaklığını yeniden takmış ama müzik çalmıyor; yalnızca boynunda bir kalkan gibi. Sana bakıyor. “Ece’nin sesini kaydetmek isterdim” diyor. “Ama kaydetmedim. Bazı sesler kaydedilmez. Dinlenir.”'],
      [N, 'Ege kapının yanında, montunu giyiyor. Umut’u görüyor. Umut Ege’yi görüyor. İkisi de başıyla selam veriyor. İkisi de sana dönüyor. İkisi de aynı anda “Eve beraber yürüyelim mi?” diyor.', 'ege_davet'],
      [N, 'Ege kapının yanında. Çocuğu korumaya gelmiş; bir yetişkin daha. Umut’la birlikte Kaan’ın iki yanında duruyorlar. Sonra ikisi de sana bakıyor. Ece Kaan’ı alıyor. Siz üç kişi kalıyorsunuz.', 'ege_kaan'],
      [N, 'Ege projeyle meşgul, gelmedi. Umut tek başına bekliyor. “Yürüyelim mi?” diyor. Sonra telefonun titriyor. Ege: “Eve döndün mü? Kayıtları dinledim, merdiven harika. Seni düşündüm. Yani projeyi.”', 'proje_odak'],
      [N, 'Gitarist Ece’ye yaklaşıyor. Kaan’ı soruyor. “Kardeşin mi? O ritim nereden?” Ece “Çatıdan” diyor. Gitarist anlamıyor, gülüyor. “Gelecek perşembe yine gelsin. Ben ona bir kahon bulurum. Eski bir tane var bende.”'],
      [N, 'Kaan bunu duyuyor. Kahon. Bir kutu, bir davul, üstüne oturulup çalınan. Gözleri bir an parlıyor, sonra sönüyor. Gelecek perşembe nerede olacağını bilmiyor. Kimse bilmiyor.'],
      [N, 'Ece Kaan’la önden çıkıyor. Bir şey söylüyor: “Biz yavaş yürürüz. Siz... siz nasıl isterseniz.” Sana göz kırpıyor. Ece’nin göz kırpmasını ilk kez görüyorsun. Beceremiyor; iki gözünü birden kırpıyor.'],
      [N, 'Kapının önü. Yeldeğirmeni gece yarısı. Duvar resmindeki kadının gözleri kapalı. Rüzgâr. Eve on dakika. Kiminle yürüyeceksin?']],
      ipucu: 'Gece yarısı yürüyüşü kısa ama uzun hatırlanır. Kiminle yürüdüğün, sabah ilk kime mesaj atacağını da belirler.',
      choices: [
        { t: 'Umut’la yürü. Yan yana. Yavaş.', to: 'e9', set: 'umut_el', guven: { umut: +1 } },
        { t: 'Ege’yle yürü. Ona Arka Oda’yı anlat.', to: 'e9', set: 'ege_el', guven: { ege: +1 } },
        { t: 'Ece’yle Kaan’ın arkasından yürü. Yalnız.', to: 'e9', set: 'yalniz_don', guven: { ece: +1 } }] },

    e9: { set: 'apartman', mood: 'gece', on: ['umut?umut_el', 'ege?ege_el', 'ece?yalniz_don', 'kaan?yalniz_don'], lines: [
      [N, 'Umut’la yürüyorsun. Konuşmuyorsunuz. Bir köşede Umut duruyor, gözlerini kapatıyor. “Şu sesi duyuyor musun?” diyor. Uzakta bir vapur. Yakında bir köpek. Ve ikinizin adımları; aynı ritimde. “Bu” diyor. “Bu sesi kaydetmezdim. Saklardım.”', 'umut_el'],
      [N, 'Elleriniz yürürken iki kez birbirine değiyor. Üçüncüsünde Umut elini çekmiyor. Sen de çekmiyorsun. Apartmanın kapısına kadar parmaklarınız birbirine bir karışlık bir boşluğun üstünden uzanıyor.', 'umut_el'],
      [N, 'Ege’yle yürüyorsun. Ege durmadan konuşuyor; Ece’nin sesi, gitaristin sakalı, Kaan’ın ritmi, senin tefin. Tefini taklit ediyor. Kötü. Senden de kötü. Gülüyorsun. Gülerken Ege susuyor, sana bakıyor.', 'ege_el'],
      ['ege', 'Biliyor musun, Eskişehir’e dönmeyeceğim. Bu akşam karar verdim. Bir bodrum katında, bir şarkı dinlerken. Bir buzdolabı dükkânının köşesinde çizim yapılmaz. Burada yapılır. Senin olduğun yerde.', 'ege_el'],
      [N, 'Ece’yle Kaan’ın birkaç adım arkasından yürüyorsun. Ece Kaan’ın koluna girmiş. Kaan bir şarkı mırıldanıyor; Ece arada bir ekliyor. İkisi de seni arkalarında biliyor. Bir kez dönüp bakıyorlar. Aynı anda.', 'yalniz_don'],
      [N, 'Yeldeğirmeni’nin sokakları gece yarısı bir başka. Fırının vitrini yanık; Cemal Abi içeride, iki kişilik hamurun başında, tek başına. Ece bir an duruyor, vitrine bakıyor. Cemal Abi başını kaldırıyor, unlu elini sallıyor. Ece de sallıyor.'],
      [N, 'Lale Apartmanı’nın önü. Sokak lambası yanıp sönüyor. Kapının önünde durduğun anda bir şey dikkatini çekiyor. Sokağın karşısında, bakkalın önünde, park edilmiş bir araba.'],
      [N, 'Siyah, yeni, parlak. Motoru çalışmıyor ama içinde bir ışık var; bir telefon ekranı. Ön koltukta biri oturuyor. Camlar yarı açık. Arabadan bir koku geliyor, gece havasına karışarak. Nane sakızı.'],
      [N, 'Telefonun ışığı bir an yükseliyor. Bir flaş. Bir fotoğraf. Apartmanın kapısına doğru. Size doğru. Kaan’a doğru. Kaan kapının eşiğinde duruyor, kapüşonu başında değil.'],
      [N, 'Kombi bakımı günü bir izin fotoğrafını çekmiştin. Şimdi o izi bırakan ayakkabının sahibi, sokağın karşısında, seni çekiyor. Gece yarısı. Bir arabanın içinden.', 'iz_foto'],
      [N, 'Kaan’ın bu gece nerede uyuyacağını o araba biliyor mu? Salona mı girdiğini, çatıya mı çıktığını, yan kapıya mı? Kapı açık kalırsa her şeyi görecek. Kapı kapanırsa yalnızca bir kapıyı.'],
      [N, 'Ege ya da Umut, kim yanındaysa, bir adım öne çıkıyor. Senin önüne değil; Kaan’ın önüne. Bir duvar gibi. Arabanın ışığı onun sırtında. Kaan arkasında kayboluyor.'],
      [N, 'Arabanın kapısı açılmıyor. Kimse inmiyor. Yalnızca bekliyor. Telefonun ışığı yeniden yükseliyor. Kaan arabayı görüyor. Elini kapüşonuna götürüyor. Ece onun önüne geçiyor. Hepiniz sana bakıyorsunuz.']],
      ipucu: 'Bir arabaya yürümek bir kavgayı başlatır. Bir fotoğraf ona fotoğrafla cevap verir. Kaan’ı içeri sokmak ise yalnızca bir şeyi korur.',
      choices: [
        { t: 'Sokağın karşısına yürü. Arabanın camını tıklat.', to: 'e10', set: 'tolga_gece' },
        { t: 'Telefonunu kaldır. Arabayı, plakayı, içindekini çek.', to: 'e10', set: 'tolga_foto' },
        { t: '“Kaan, içeri. Hemen.” Kapıyı arkanızdan kapat.', to: 'e10', set: 'kaan_icer', guven: { kaan: +1, ece: +1 } }] },

    e10: { set: 'ev', mood: 'gece', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Karşıya geçiyorsun. Araba motorunu çalıştırıyor. Farlar yanıyor, gözünü alıyor. Camı tıklatıyorsun. Cam iniyor, iki parmak. Tolga gülümsüyor. “Gece yürüyüşü” diyor. “Sağlıklı.” Sonra cam kalkıyor, araba gidiyor.', 'tolga_gece'],
      [N, 'Telefonu kaldırıyorsun. Flaşı açıyorsun. Araba, plaka, ön koltuk. Ön koltuktaki adam elini yüzüne kaldırıyor, ama geç. Fotoğraf net: lacivert ceket, gümüş yüzük, anahtar kabartması. Araba hızla gidiyor.', 'tolga_foto'],
      [N, 'Kaan’ı içeri itiyorsun. Ece arkasından. Kapı kapanıyor. Kilit. Arabanın farları kapının buzlu camında bir an parlıyor, sonra kayboluyor. Kaan merdivende oturup nefes alıyor. Ece yanına oturuyor.', 'kaan_icer'],
      [N, 'Merdivenden çıkarken Saniye Teyze’nin kapısı aralanıyor. Gece yarısı. Teyze sabahlığıyla, gözlüğü burnunda. “Yine geldi” diyor. “Siyah araba. Bu sefer biri fotoğraf çekti. Flaşı gördüm. Defterime yazdım.”'],
      [N, 'Paşa merdivende, Kaan’ın ayağının dibinde. Kaan eğilip kediyi okşuyor. Elleri titriyor. Kedi titremeyi fark ediyor; Kaan’ın eline başını daha çok bastırıyor.'],
      [N, 'Ev. Gece biri. Kimse uyumuyor. Ece mutfakta, Kaan kanepede ya da yukarıda ya da yan dairede. Sen telefonunun başında. Bir bildirim. Bilinmeyen değil artık bu numara. Tolga Ersoy.'],
      [N, '“İyi akşamlar. Misafiriniz çok yetenekli. Bir ses yeteneği. Kayıp ilanındaki çocuğa ne kadar da benziyor. Tesadüfler. 4. maddeyi tekrar okumanızı tavsiye ederim. Saygılarımla.”'],
      [N, 'Altında bir fotoğraf. Apartmanın kapısı, gece, sokak lambası. Kapının eşiğinde Kaan, kapüşonu başında değil, yüzü tamamen görünüyor. Bir dakika önce çekilmiş.'],
      [N, 'Ve bir fotoğraf daha. Bu sefer içeriden. Senin salonun. Gündüz ışığı. Kanepe. Kanepenin üstünde katlanmış bir yün kazak ve bir yastık. Bu fotoğraf bir salı sabahı çekilmiş. Senin evinin içinde.', 'salon_kal'],
      [N, 'Ve bir fotoğraf daha. Bu sefer içeriden. Senin koridorun. Gündüz ışığı. Merdivene açılan kapının yanında, prize takılı bir uzatma kablosu; yukarı, tavana doğru çıkıyor. Bu fotoğraf bir salı sabahı çekilmiş.', 'cati_kal'],
      [N, 'Ve bir fotoğraf daha. Bu sefer içeriden. Senin mutfağın. Gündüz ışığı. Buzdolabının kapağı: ilaç saatleri, gülen bir kavanoz, büyük, yuvarlak, eğri harfler. Bu fotoğraf bir salı sabahı çekilmiş.', 'umut_sor'],
      [N, 'Fotoğraflara tek tek bakıyorsun. Hepsi geniş açı, hepsi ilan fotoğrafı gibi; ışık iyi, açı iyi, dağınıklık az. Biri senin evini bir vitrine koymaya hazırlıyor. Ve vitrinin içinde, kimse görmesin istediğin şeyler var.'],
      [N, 'Telefonu Ece’ye gösteriyorsun. Ece okuyor. Fotoğraflara bakıyor. Eli ağzına gidiyor. “Bu bizim evimiz” diyor. “Bu bizim evimizin içi.”'],
      [N, 'Ece’nin sesi titremiyor. Ama tutuyor. Bir buçuk yıldır kimsenin girmediği bir hayat, şimdi bir yabancının telefon galerisinde. Fırın, çatı, kardeş. Hepsi bir dosyada.'],
      [N, 'Kaan kalkıyor, yanınıza geliyor. Fotoğrafa bakıyor; kendi yüzüne, gece, kapının eşiğinde. Bir şey söylemiyor. Ama elini kapüşonlunun cebine sokuyor ve oradan bir kâğıt çıkarıyor. Katlanmış. Annesinin telefon numarası. Kendi el yazısıyla.'],
      [N, 'Ece numaraya bakıyor. Kendi annesinin numarası; Kaan’ın elinden, Kaan’ın yuvarlak eğri harfleriyle. “Bir gün” demişti Kaan. Bir gün daha istemişti. Bu kâğıt o bir günün cevabı mı? Kaan bir şey söylemiyor.'],
      [N, 'Kâğıdı buzdolabının kapağına yapıştırıyor. İlaç saatlerinin yanına. Kuralların yanına. Gülen kavanozun yanına. Bir telefon numarası, bir buzdolabı kapağında, bir karar gibi asılı.'],
      [N, 'Telefon bir daha titriyor. Bu sefer annen. Gece biri buçukta. Sesli mesaj değil, yazı. Annen gece yazı yazmaz. “Uyuyamadım. Otobüse bindim. Sabah sekizde Harem’deyim. Beni almana gerek yok. Adresin bende. Börek yaptım.”']],
      gelecek: 'Sabah sekizde annen Harem otogarından çıkıyor, elinde dört poşet ve bir tepsi börek. Saat on birde Lale Apartmanı’nın kapısında. Ve bugün salı.' }
  }
};
