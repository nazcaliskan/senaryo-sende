import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 5: "Kırmızı Damga"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev e5_damga.
//   g5sohbet (sohbet): avukattan dönerken Kaan evden yazıyor -> g5_kaan_yazdi (e10'da anılır) / g5_kaan_kus
//   g5kanit (kanıt): merdivende Saniye Teyze’ye ne gösteriyorsun -> g5_saniye_ayakkabi (sivri burun, topukta demir, salı sabahları; e4'te anılır,
//     6. bölümde defterdeki "T." ile birleşir) / g5_saniye_bos. e9 süreli karar (varsayılan kaan_icer).
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Kaan ateşler içindeydi. Acilde Ece röntgeni okudu, elleri titremedi.'],
    ['Saniye Teyze Kaan’ı merdivende yakaladı.'],
    ['Kaan Umut’un boş odasında kalıyor. Ses süngerleri, eski bir kanepe.', 'umut_sor'],
    ['Kaan salondaki kanepede yatıyor. Bacakları sarkıyor.', 'salon_kal'],
    ['Kaan çatıda kalıyor. Yeni bir ısıtıcıyla.', 'cati_kal'],
    ['Gece Ece’nin annesi sesli mesaj attı: “Kaan kayıp.” Ece cevap verdi: “Bende değil anne.”']],
  gorevler: [
    { id: 'e5_damga', ad: 'Kim, ne zaman, hangi anahtar', alt: 'Noterden kırmızı damgalı bir zarf geldi. Avukatın üç sorusu var.',
      adimlar: [{ id: 'kanit', ad: 'Avukata her şeyi göster' }, { id: 'saniye', ad: 'Saniye Teyze’ye doğru şeyi göster' }, { id: 'anahtar', ad: 'Nevzat Bey’in anahtarlığına bak' }, { id: 'kaan', ad: 'Kaan’ı evde yalnız bırakma' }], gerek: 3,
      odul: { set: 'e5_damga', guven: { nevzat: +1 }, not: 'Kartvizitin arkasına üç kelime yazdın: kim, ne zaman, hangi anahtar. İkisinin cevabı var artık.' } }],
  nodes: {
    g5soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Karşı kaldırımda siyah bir araba. Motoru çalışıyor, farları kapalı.'],
      [N, 'Camın arkasından bir flaş patlıyor. Bir daha. Kapüşonlu bir çocuk başını eğiyor.'],
      [N, 'Telefonuna bir mesaj düşüyor. Gönderen belli: “Misafiriniz çok yetenekli.”'],
      [N, 'Bu flaştan önce kapının altından kırmızı damgalı bir zarf girecek. Cuma sabahı.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · Kırmızı Damga', on: ['ece', 'kaan'], lines: [
      [N, 'Cuma sabahı. Telefonunda Kaan’ın yüzü, bir kayıp ilanında. Tam o anda kapının altından kalın, beyaz bir zarf kayıyor. Bu evde sabahlar artık hiç sakin başlamıyor.'],
      [N, 'Telefonu göğsüne bastırıyorsun, sonra yine bakıyorsun. Bir okul fotoğrafı, bir kayıp ilanı. İki belge, tek çocuk.'],
      [N, 'Fotoğraf eski: okul önlüğü, kısacık saç. Altında: “Kaan Demir, 17, Bursa. Üç haftadır haber alınamıyor. Görenlerin aramasını rica ederiz.”'],
      [N, 'Numara babasının. Altında yüz on iki yorum: “Allah kavuştursun.” “Kadıköy’de gördüm galiba.” “Bu çocuk iskelede simit alıyordu.”'],
      [N, '“İskelede simit alıyordu.” Profil fotoğrafı kedi olan bir teyze yazmış, sabah beşte. Kadıköy erken kalkar, her şeyi görür, yorum yapmadan da duramaz.'],
      [N, 'Zarfta kırmızı bir damga: “İhtarname.” Noterden. Alıcı sen ve Ece. Gönderen Nevzat Ersoy, vekili Tolga Ersoy.'],
      [N, 'Ece bu sabah fırından eli boş dönmüş. Cemal Abi “Kardeşine bak” deyip izin vermiş. Bir buçuk yılın ilk izni. Ne yapacağını bilmiyor.'],
      [N, 'Kaan salondaki kısa kanepede uyuyor. Ece haklıydı, bacakları sarkıyor ve ayakları senin katlanır sandalyende. Saniye Teyze’nin yün kazağını kapüşonlunun üstüne giymiş, iki kat kat.', 'salon_kal'],
      [N, 'Kaan çatıda. Aldığınız küçük ısıtıcı bütün gece tavandan uğuldadı. Buzdolabının uğultusuna karıştı.', 'cati_kal'],
      [N, 'Kaan duvarın öbür yanında, Umut’ta. Gece duvar hiç tıklamadı. Sadece sabaha karşı biri ağızla gitar çaldı, biri de kaydetti.', 'umut_sor'],
      [N, 'Ece mutfakta, telefonunda aynı ilan. Göz göze geliyorsunuz, sonra ikiniz birden zarfa dönüyorsunuz.'],
      [N, 'Açıyorsun. Ece omzunun üstünden okuyor: “Kiralayan, yeğeninin konut ihtiyacı nedeniyle... 31 Aralık itibarıyla tahliye...”'],
      [N, 'Ece “yeğeninin”de duruyor. Nevzat Bey’in tek yeğeni Tolga. Tolga’nın kendi evi var. Bu ihtiyaç kimin ihtiyacı?'],
      [N, 'Sonra bir paragraf daha geliyor: “Ayrıca kiracıların kiralananı sözleşmenin 4. maddesine aykırı olarak üçüncü bir kişiye kullandırdığı tespit edilmiştir. Bu durumun devamı halinde...”'],
      [N, 'Üçüncü bir kişi. Ece’nin eli omzunda donuyor. Tolga nereden biliyor? Uzatma kablosunu mu gördü? Biri mi söyledi?'],
      ['ece', 'Biri görmüş. Ya da biri söylemiş. Ya da... o adam evimize girip her şeye bakmış.'],
      [N, 'Üçüncü seçenek en korkuncu. Ve en mantıklısı.'],
      [N, 'Saniye Teyze dün kimseye söylemeyeceğine söz verdi. Defterine bile yazmadı. Onun sözü dikiş gibidir, sökülmez.', 'saniye_sir'],
      [N, 'Saniye Teyze’ye “kuzen” demiştin. Defterine “Kuzen. İzmir.” yazdı. O defter bazen merdivende açık durur. Tolga da o merdivenden geçer.', 'kuzen_yalan'],
      [N, 'Kaan uyanıyor. Az sonra telefonunu açıp kendi yüzünü görecek. Ece sana bakıyor. İlk kim söyleyecek?'],
      ['ece', 'Ben söylerim. Ablası benim. Ama sen yanımda dur. Yeter.']],
      ipucu: 'Bir çocuğa kendi kayıp ilanını göstermek bir yüzleşmedir. Saklamak onu bir gün daha korur. Seçimi ona bırakmak ise onu büyütür.',
      choices: [
        { t: '“Kaan annesini kendisi aramalı. Bugün. Biz yanında oluruz.”', to: 'e1', set: 'kaan_ara_teklif' },
        { t: '“Bir süre daha saklayalım. Telefonunu kapatsın, dışarı çıkmasın.”', to: 'e1', set: 'sakla', guven: { kaan: -1 } },
        { t: '“İlanı ona göster. Ne yapacağına o karar versin.”', to: 'e1', set: 'kaan_karar', guven: { kaan: +1, ece: +1 } }] },

    e1: { set: 'ev', mood: G, on: ['ece', 'kaan', 'umut'], lines: [
      [N, 'Cevabın havada asılı kalıyor. Kaan önce ablasına, sonra sana bakıyor.'],
      ['ece', 'Bugün mü? Ateşi daha yeni düştü. Ama... haklısın. Her gün biraz daha zorlaşıyor. Bir buçuk yıl önce ben de “yarın” dedim. Yarın hiç gelmedi.', 'kaan_ara_teklif'],
      [N, 'Kaan annesinin numarasına bakıyor, parmağı ekranda asılı kalıyor. “Akşam ararım.” Ece bir şey demiyor. Akşam, yarının küçük kardeşidir.', 'kaan_ara_teklif'],
      [N, 'Ece Kaan’ın telefonunu alıp kapatıyor, çekmeceye koyuyor. Kaan’ın yüzü kapanıyor: “Yine mi? Babam da telefonumu alıyordu.”', 'sakla'],
      [N, 'Kaan kendi fotoğrafına, babasının numarasına, yorumlara uzun uzun bakıyor. Sonra telefonu geri veriyor: “Sağ olun. Göstermeseydiniz kızardım.”', 'kaan_karar'],
      ['kaan', 'Düşüneceğim. Gerçekten düşüneceğim. Bir gün. Bana bir gün verin. Bir gün sonra ne istediğimi söyleyeceğim. Söz. Yazarım bile.', 'kaan_karar'],
      [N, 'Ece ihtarnameyi hasta dosyası gibi masaya yayıyor. “Üçüncü kişi”nin altına tırnağıyla bir çentik atıyor.'],
      [N, 'Buzdolabındaki ilaç saatlerine Kaan kendi tik atmış. Ateş otuz yedi buçuk. En azından bir şey yolunda.'],
      [N, 'Üç tık, sonra zil. Elinde simit ve çay termosuyla Umut: “Duvardan ‘ihtarname’ kelimesi geçti. İnce duvar, kusura bakmayın.” Telefonunda aynı ilan.'],
      [N, 'Umut ihtarnameyi iki kez okuyor: “Konut ihtiyacı mı? Tolga’nın evi var. Fenerbahçe’de havuzlu sitede. Instagram’ında var.”'],
      [N, 'Profil açık: havuz başında güneş gözlüğü ve kadeh. Son paylaşım bir anahtar demeti: “Yeni portföy yükleniyor.”'],
      [N, 'Kaan fotoğrafa bakıyor: “Bu adamın ayakkabısı tık tık mı yapıyor?” Fotoğrafta ayaklar yok. Ama soru odada asılı kalıyor.'],
      [N, 'Umut simitleri bölüp dağıtıyor. Kaan yarımını cebine koymuyor. Ece görüyor, kendi yarısını da Kaan’ın tabağına itiyor.'],
      [N, 'Avukatınız yok. Ama Umut’un var: “Kuzenim Leyla. Moda’da küçük bir büro. Kira davaları, boşanmalar, bir kere de papağan davası. Kazandı.”'],
      [N, 'Tolga “Yasayı bilen kiracı” diye dalga geçmişti. Şimdi o sözün altını bir avukat masasında doldurmak lazım.', 'yasa'],
      [N, 'Pazarlıkta otuz ikiye inmişti. Şimdi rakam bile yok. Sadece bir tarih var: 31 Aralık.', 'pazarlik'],
      [N, 'Zarfı alıp susmuştun. Şimdi onun daha kalın, daha soğuk kardeşi geldi. Susmak kapıyı aralık tutmamış.', 'sus_kabul'],
      [N, 'Leyla bugün öğleden sonra görebilirmiş. Kim gidecek? Ece uykusuz, Umut kuzeninin kuzeni, ya da sen tek başına.'],
      ['ece', 'Ben gidemem gibi. Uykusuzum, ağzımdan yanlış bir şey kaçar. Ama gitmem de lazım. Adım orada yazıyor.'],
      ['umut', 'Ben de gelebilirim. Leyla beni görünce yumuşar. Çocukken saçımı keserdi, hâlâ vicdan azabı çeker.'],
      [N, 'Herkes sana bakıyor. Yine. Bu evde kararlar hep senin elinde kalıyor nedense.']],
      ipucu: 'Avukatın masasına kiminle oturduğun, o masada kimin hikâyesinin anlatılacağını da belirler.',
      choices: [
        { t: '“Ece, birlikte gidelim. Sözleşmede ikimizin adı var.”', to: 'e2', set: 'avukat_ece', guven: { ece: +1 } },
        { t: '“Umut, sen gel. Kuzenin, sen konuşursun.”', to: 'e2', set: 'avukat_umut', guven: { umut: +1 } },
        { t: '“Ben giderim. Tek başıma. Siz Kaan’la kalın.”', to: 'e2', set: 'avukat_tek', guven: { kaan: +1 } }] },

    e2: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Ne seçtiysen, öğleden sonra üçte Moda’dasın. Yanında kim varsa, kalbin de var. Küt küt.'],
      [N, 'Moda’da eski bir apartmanın birinci katı. Kapıda pirinç levha: “Av. Leyla Aksoy.” Altında bantlı kâğıt: “Kedi dışarı çıkmasın lütfen.”'],
      [N, 'Tek oda, duvarlar baştan aşağı kitap. Masadaki dosyaların üstüne kocaman turuncu bir kedi mühür gibi yayılmış.'],
      [N, 'Leyla kırkına yakın, kısa saçlı. Fincanında “Dünyanın en iyi teyzesi” yazıyor. Bu ailede kupalar hep bir şey söylüyor.'],
      [N, 'Ece hiç uyumadan gelmiş. Leyla unlu tırnaklara bakıp hiçbir şey sormadan önüne su koyuyor.', 'avukat_ece'],
      [N, 'Umut kuzenine sarılıyor. Leyla: “Ses adam! Hâlâ babanın kupasıyla mı kahve içiyorsun?” Umut bir an duruyor, sonra sana bakıp gülüyor.', 'avukat_umut'],
      [N, 'Tek başınasın. Leyla bir taburedeki dosyaları kaldırınca kedi homurdanıyor. “Otur. Umut senden bahsetti. Duvar komşusu.”', 'avukat_tek'],
      [N, 'Pencerede bir kaktüs, üstünde post-it: “Dava: 2019. Sonuç: hâlâ yaşıyor.” Leyla: “Boşanmada kaktüsü kim alacak diye kavga ettiler. Ben aldım.”'],
      [N, 'Leyla ihtarnameyi hızla okuyor. Bir yerde kaşını kaldırıyor, bir yerde kuru kuru gülüyor. Kedi zarfı koklayıp uzaklaşıyor. O da ikna olmadı.'],
      [N, '“Üç şey var. Bir: kira artışı TÜFE ile sınırlı. Otuz sekiz de uçuk, otuz iki de. Mahkemede ayakta kalmaz.”'],
      [N, '“İki: ihtiyaç. Ev sahibi kendisi ya da bakmakla yükümlü olduğu biri için isteyebilir. Ama samimi olmalı. Havuzlu sitede oturan yeğen hiç değil.”'],
      [N, '“Üç: dava açmadan önce arabulucu şart. Yani önce bir masa var. Orada hazırlıklı gelen kazanır.”'],
      [N, 'Leyla gözlüğünü indiriyor: asıl mesele Madde 4. Misafir başka, sürekli oturan başka. Ev sahibi bunu kanıtlarsa iş değişir. Nereden biliyorlar?'],
      [N, 'Leyla imzaya bakıyor, titrek ve eğri: “Bu imza kendi imzasına benziyor mu?” Bilmiyorsun. Kira elden, makbuz yok.'],
      [N, 'Kedi masadan bir kalemi itiyor. Kimse almıyor. Leyla bekliyor. Acele yok ama kaçış da yok.'],
      [N, 'Telefonunda adsız bir klasör: Duvar_1, ıslak ayakkabı izi, sakız kâğıdı, salı sabahları. Hepsini mi gösterirsin, birazını mı?'],
      [N, 'Islak makosen izinin fotoğrafı telefonunda. Topuktaki çentik net.', 'iz_foto'],
      [N, 'Leyla: “Ne var elinizde? Ne varsa söyleyin. Avukattan saklanan şey mahkemede patlar.”']],
      ipucu: 'Bir avukata kanıtlarını göstermek kozlarını masaya sürmektir; saklamak onları sonraya bırakmak. Kaan’ı sormak ise başka bir dosya açar.',
      choices: [
        { t: 'Her şeyi göster: kaydı, izi, kokuyu, salı sabahlarını.', to: 'e3', set: 'kanit_goster', adim: 'e5_damga.kanit' },
        { t: '“Henüz kanıtımız yok. Neye ihtiyacımız var?”', to: 'e3', set: 'kanit_sakla' },
        { t: '“Bir de... evde kaçmış bir çocuk var. On yedi yaşında. Bunun hukuku ne?”', to: 'e3', set: 'kaan_hukuk', guven: { ece: -1 } }] },

    e3: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Leyla telefonunu ya da yüzünü uzun uzun inceliyor. Sonra kalemi alıyor.'],
      [N, 'Leyla Duvar_1’i iki kez dinliyor, üçüncüde gözlerini kapatıyor: “Salı ve perşembe ev boş.” Sonra iz fotoğrafını yakınlaştırıp inceliyor ve gözlüğünü çıkarıyor.', 'kanit_goster'],
      [N, '“İzinsiz eve girmek konut dokunulmazlığının ihlali. Ev sahibi bile giremez, yeğeni hiç giremez. Ama ses kaydı yüz değildir. Kanıtlamanız lazım: kim, ne zaman, hangi anahtarla.”', 'kanit_goster'],
      [N, 'Leyla başını sallıyor: “Dürüstsünüz, iyi. Ama yüzünüzden bir şey okunuyor. Size lazım olan: kim girdi, ne zaman, hangi anahtarla.”', 'kanit_sakla'],
      [N, 'Leyla’nın yüzü değişiyor. Kalemi bırakıyor, kediyi bile indiriyor. “On yedi yaşında, kayıp ilanı verilmiş bir çocuk mu?” Ece masanın altında ellerini kenetliyor.', 'kaan_hukuk'],
      [N, '“Kimseyi suçlamıyorum. Ama reşit olmayan bir çocuğun ailesi bilgilendirilmeli. Bu sizi de korur, onu da. Bu dosyayı ben açmam, siz kapatırsınız. Çabuk.”', 'kaan_hukuk'],
      [N, 'Leyla üç başlık yazıyor. Arabulucu daveti bir iki haftaya gelir. O zamana kadar delil toplayın: tarihli, saatli, tanıklı.'],
      [N, 'Kalemle kâğıda vuruyor: “Bir de anahtar. Ev sahibinin anahtarlığına bakın. Hangisi eksik? Bir anahtar bir yüzden iyi konuşur.”'],
      [N, 'Kırmızı iplikli anahtar aklına geliyor, Nevzat Bey’in anahtarlığı. İlk gün başparmağı o ipin üstünde durmuştu. “Olmaması lazım.”'],
      [N, '“Bir de: yaşlı ev sahibi, vekâletle iş yapan yeğen. Vekâletnameye bakın. Bazen bütün dosya o kâğıdın tek satırında saklıdır.”'],
      [N, 'Leyla ücret açmıyor. Umut’a bakıyor. “Ses adamın hatırına. Bir de kedim seni sevdi.” Kedi gerçekten ayakkabı bağcığını yiyor. Ücret buymuş.'],
      [N, 'Çıkarken Leyla seni kapıda durduruyor: “Ev sahibiyle konuşun. Yeğeniyle değil, ev sahibinin kendisiyle. Bu dosyaların yarısı ev sahibinin hiçbir şey bilmemesiyle başlar.”'],
      [N, 'Bir kartvizit veriyor: “Tarih, saat, kim, nasıl. Defter tut.” Bu binada zaten biri defter tutuyor.'],
      [N, 'Yokuşa çıkar çıkmaz mesaj. Saniye Teyze kısa mesajı yeni öğrenmiş, hep büyük harf: “NEVZAT GELDİ. SİZİN KAPININ ÖNÜNDE BEKLİYOR. ANAHTARI VAR AMA KULLANMIYOR. İYİ ADAM.”'],
      [N, 'Ev sahibinin kendisi kapında. Anahtarı var, kullanmıyor. Yokuştan aşağı koşmaya başlıyorsun.'],
      [N, 'Kartvizit cebinde, kafanda üç kelime: kim, ne zaman, hangi anahtar. Bu sorunun cevabı belki de Nevzat Bey’in cebinde.']],
      next: 'g5sohbet' },

    e3b: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      ['saniye', 'Dur bakayım, {kh}. Nereye böyle koşa koşa?'],
      [N, 'Apartmanın kapısı aralık, bu kez kâğıtla değil, Saniye Teyze’nin terliğiyle. Teyze terliğini kapıya sıkıştırmış, kendisi tek terlikle merdivende seni bekliyor.'],
      ['saniye', 'Yavaş gel, {kh}. Nefesin kesilmiş. Nevzat bir yere kaçmıyor. Kırk yıldır bu apartmandan hiçbir yere kaçamadı. Ben de kaçamadım. Gel, bir dakika dur.'],
      [N, 'Saniye Teyze’nin defteri açık: “23.50: siyah araba, karşıda. Işık yanık. 00.40: gitti.” Önceki gün aynısı. Ondan önceki gün de.'],
      ['saniye', 'Üç gecedir karşıda bir araba bekliyor. İçinde biri oturuyor. Sigara içmiyor, ışığı yanık. Ben uyuyamam zaten, cama otururum. Kimdir, bilmem. Plakasını yazdım. Gözlüğümle yazdım, doğrudur.'],
      [N, 'Plaka iki kez yazılmış. Fotoğrafını çekiyorsun. Defter bir kez daha delil oldu.'],
      [N, 'Teyze sesini alçaltıyor: “Nevzat’a söyleme, yüreği zayıf. Geçen kış hastanede yattı, Tolga bir kez uğramadı. Ben gittim, çorba götürdüm.”'],
      [N, 'Merdivende Paşa bir basamak arkadan koruma gibi seni izliyor. Üçüncü kattan yaşlı bir öksürük geliyor.']],
      next: 'g5kanit' },

    // Mini oyun (sohbet): avukattan dönerken Kaan evden yazıyor.
    g5sohbet: { set: 'sokak', mood: G, lines: [
      [N, 'Moda’dan yokuş aşağı yürürken telefonun titriyor. Kaan. Kaan hiç yazmaz. Ağzıyla ritim tutar, sesli mesaj atar. Bugün yazıyor.']],
      ipucu: 'Kaan kendi ilanını gördü. Ona ne yazarsan, bu akşam kapıyı kime açacağını o belirler.',
      oyun: { tur: 'sohbet', kim: 'kaan', soru: 'Kaan evden yazıyor. Cevap ver.', akis: [
        ['kaan', 'ilanı gördüm. iskelede simit alıyormuşum. doğru. susamlı'],
        ['kaan', 'fotoğraf kötü. dershane fotoğrafı. o çocuk ben değilim artık'],
        { secenek: [
          { t: 'Değilsin. Daha iyisin. Ateşin düştü mü?', y: 1, cevap: [['kaan', 'otuz yedi sekiz. ablam iki saatte bir ölçüyor. doktor değilim diyor, ölçüyor']] },
          { t: 'İlana bakma. Kafana takma.', y: 0, cevap: [['kaan', 'bakmıyorum. ilan bana bakıyor']] },
          { t: 'Annene bir mesaj at artık.', y: -1, cevap: [['kaan', 'atacağım. bugün değil'], ['kaan', 'sen de mi babam gibisin']] }] },
        ['kaan', 'bi şey diycem. sardunyanın yerini değiştirdim. sulamak için. pardon'],
        ['kaan', 'saksının altında toprağın dairesi var. biri hep oynatıyormuş. ben ilk değilim'],
        { secenek: [
          { t: 'Kapıyı kimseye açma. Ben gelene kadar.', y: 1, cevap: [['kaan', 'açmam. söz. tık tık gelirse hiç açmam']] },
          { t: 'Sardunyayı bırak, uyu.', y: 0, cevap: [['kaan', 'uyuyamıyorum. buzdolabı fa diyor']] }] }],
        sonucMetni: { iyi: 'Kaan bir sardunya çiziyor, eğri. Altına: “söz.”', orta: 'Kaan bir başparmak atıyor. Kaan başparmak atmaz.', kotu: 'Kaan çevrimdışı. Sonra çevrimiçi. Sonra yine dışı.' } },
      choices: [
        { t: 'Kaan’a evde yalnız olmadığını hissettirdin.', to: 'e3b', sonuc: 'iyi', set: 'g5_kaan_yazdi', guven: { kaan: +1 }, adim: 'e5_damga.kaan' },
        { t: 'Kaan’a sert yazdın.', to: 'e3b', sonuc: 'kotu', set: 'g5_kaan_kus' },
        { t: 'Kaan’a kısaca yazdın.', to: 'e3b' }] },

    // Mini oyun (kanıt): merdivende Saniye Teyze elindekini görmek istiyor.
    g5kanit: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      ['saniye', 'Elinde ne var öyle sıkı sıkı? Göster bakayım. Kırk yıldır bu merdivende ne geçtiyse bilirim, bir tek ben bilirim.'],
      [N, 'Saniye Teyze gözlüğünü topuzundan indirip burnuna takıyor. Paşa bir basamak yukarıda, oturmuş, bekliyor.']],
      ipucu: 'Saniye Teyze yüzleri değil sesleri hatırlar. Ona bir ses gösterecek bir şey ver.',
      oyun: { tur: 'kanit', kim: 'saniye', soru: 'Saniye Teyze’ye ne gösteriyorsun?',
        esyalar: [
          { id: 'makosen', delil: 'makosen', sonuc: 'dogru', tepki: 'Saniye Teyze fotoğrafa uzun bakıyor. “Sivri burun. Topukta demir. Bu ayakkabı salı sabahları bu merdivende tık tık eder.” Defterine bir şey yazıyor, göstermiyor.' },
          { id: 'koku', delil: 'koku', sonuc: 'dogru', tepki: 'Nane sakızı, biberli parfüm. Saniye Teyze burnunu kırıştırıyor. “Bu koku merdivende kalır. Salı öğlene kadar kalır. Sonra Paşa hapşırır.”' },
          { id: 'kavanoz', delil: 'kavanoz', sonuc: 'yanlis', tepki: '“Reçel mi? Reçeli ben de çaldım bir kere. Kırk yıl önce, bakkaldan. O başka hikâye.”' },
          { id: 'kapusonlu', delil: 'kapusonlu', sonuc: 'yanlis', tepki: '“O çocuk mu? O çocuk tık tık yapmaz. O çocuk pıt pıt yapar. Gece dörtte, yumuşak.”' },
          { id: 'pasa', ad: 'Paşa’nın fotoğrafı', t: 'Geçen hafta çektin. Paşa uyuyor. Bir patisi havada.', sonuc: 'komik', tepki: '“Paşa her şeyi bilir ama konuşmaz” diyor Saniye Teyze. “Benim gibi. Ben de konuşmam. Yazarım.”' }],
        sonucMetni: { dogru: 'Saniye Teyze defterini göğsüne bastırıyor. Bir şey biliyor. Henüz söylemiyor.', yanlis: 'Saniye Teyze başını sallıyor. “O değil. Sen yanlış merdivende arıyorsun.”', komik: 'Paşa fotoğrafına bakıp esniyor. Görev kabul edilmedi.' } },
      choices: [
        { t: 'Saniye Teyze ayakkabıyı tanıdı.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_saniye_ayakkabi', adim: 'e5_damga.saniye' },
        { t: 'Saniye Teyze’ye yanlış şeyi gösterdin.', to: 'g5kanit_kotu', set: 'g5_saniye_bos' }] },

    g5kanit_iyi: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      ['saniye', 'Ben bunu yazarım. Saat saat. Ama sana şimdi okumam. Defter kendi zamanında konuşur.'],
      [N, 'Saniye Teyze kapısını yarım kapatıyor. Aralıktan bir göz kalıyor. Göz sana, sonra üçüncü kata bakıyor.']],
      next: 'e4' },

    g5kanit_kotu: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      ['saniye', 'Koş koş. Üçüncü kat seni bekliyor. Nevzat beklemeyi sever, bekletmeyi sevmez.'],
      [N, 'Saniye Teyze kapısını kapatıyor. Paşa bir basamak daha yukarı çıkıp sana bakıyor. Sen de ona. Paşa bir şey biliyor gibi. Paşa hep öyle bakar.']],
      next: 'e4' },

    e4: { set: 'apartman', mood: G, on: ['nevzat', 'saniye'], lines: [
      [N, 'Merdiveni ikişer ikişer çıkıyorsun. Üçüncü kata vardığında nefes nefesesin.'],
      [N, 'Saniye Teyze’nin “tık tık”ı kulağında. Kapıyı Nevzat Bey açıyor. Ayağında yün terlik. Yün terlik tık tık yapmaz.', 'g5_saniye_ayakkabi'],
      [N, 'Nevzat Bey kapının önünde, Saniye Teyze’nin verdiği katlanır bir taburede oturuyor. Elinde gübre şişesi, kucağında simit torbası, gözleri kapalı. Uyumuyor, bekliyor.'],
      [N, 'Seni görünce bastonuna dayanıp ayağa kalkmaya çalışıyor, dizleri gıcırdıyor. “Evladım, rahatsız etmek istemedim” diyor, “anahtarım var ama girmedim. Kiracının evine girilmez.”'],
      [N, 'Kapının önündeki saksıda iki dondurma çubuğu var: “Lütfen koparmayın. Bu bir deney.” ve “Ben de koparmadım.” Nevzat Bey okuyup bıyığının altından gülümsüyor.'],
      [N, 'Ihtarnameyi görünce yüzü buruşuyor. Zarf onu ısırmış gibi. “Onu gördün demek. Ben... imzaladım mı bilmiyorum.”'],
      ['nevzat', 'Tolga geçen hafta bir sürü kâğıt getirdi. “Amca, emlak vergisi, aidat, sigorta” dedi. Gözlüğüm yanımda değildi. İmzaladım. Hepsini. Bu da aralarında mıymış? Yeğen evlenecekmiş. Hangi yeğen? Tolga’dan başka yeğenim yok ki.'],
      [N, 'Saniye Teyze elinde iki fincan kahveyle çıkıyor: “Nevzat, kahveni iç, sonra konuş. Kırk yıldır aç karnına konuşursun, hep yanlış konuşursun.”'],
      [N, 'Fincan tabağı şıngırdıyor. Nevzat Bey’in elleri titriyor. Saniye Teyze bu sefer defter çıkarmıyor.'],
      ['saniye', 'Melahat sağken Tolga bu merdivenden ayakkabısını çıkarmadan geçmezdi. Melahat öldü, Tolga ayakkabısıyla geçmeye başladı. Hem de nasıl ayakkabı. Tık tık. Bütün apartman duyuyor.'],
      [N, 'Tık tık. Kaan’ın gündüz duyduğu ses. Saniye Teyze’nin defterindeki makosen. Nevzat Bey “Tolga iyi çocuktur” diyor ama kendi cümlesine inanmıyor.'],
      [N, 'Sardunyaları her sabah suluyorsun, Nevzat Bey biliyor. Saniye Teyze söylemiş. Duyunca ağlamış mı? Teyze söylemedi.', 'sardunya'],
      [N, 'Melahat’in sardunyaları nasıl suladığını anlatmıştı. Fincan aynı değil ama korkuluk aynı. Gözü yine balkona kayıyor.', 'nevzat_sardunya'],
      [N, 'Kapıda Tolga’ya “Kiracının evine girilmez” demiştin. Nevzat Bey bugün o cümleyi sana, kapının önünde, anahtarı cebindeyken geri veriyor.', 'kapi_hakki'],
      [N, 'Salı sabahı evde olduğunu Tolga’nın yüzüne söylediğinde Tolga gülmüş, Nevzat Bey yere bakmıştı. Bugün yere bakmıyor, sana bakıyor. Bir şey soracak.', 'tolga_yuzles'],
      [N, 'Yeleğinin cebinden ağır anahtarlık sarkıyor. Kırmızı ipin ucu görünüyor. Ucunda bir şey var mı? Buradan göremiyorsun.'],
      ['nevzat', 'Tolga her ay kiranın çoğunu alıyor, evladım. “Vergi” diyor. “Amca, sen anlamazsın, ben öderim.” Ben de veriyorum. Ne vergisi bu kadar, hiç sormadım.'],
      [N, 'Kiranın çoğu “vergi” diye Tolga’ya gidiyor. Bunu da bir kenara yaz. Leyla bunu sevecek.']],
      ipucu: 'Yaşlı bir adamın anahtarlığına bakmak onun hafızasına bakmaktır. Yeğenini söylemek bir yarayı açar. Bir fincan çay ise önce kalbi açar.',
      choices: [
        { t: '“Nevzat Bey, anahtarlığınıza bakabilir miyim?”', to: 'e5', set: 'anahtar_bak', adim: 'e5_damga.anahtar' },
        { t: '“Tolga evime izinsiz giriyor. Kaydım var.”', to: 'e5', set: 'tolga_ifsa', guven: { nevzat: -1 } },
        { t: '“İçeri gelin. Bir çay demleyeyim. Melahat Hanım’ı anlatın.”', to: 'e5', set: 'melahat_cay', guven: { nevzat: +1 }, toast: 'Nevzat Bey bastonunu kapının yanına yasladı.' }] },

    e5: { set: 'ev', mood: G, on: ['nevzat'], delil: 'anahtar', lines: [
      [N, 'Daire. Masa. Bir ev sahibi, bir kiracı ve arada koca bir soru.'],
      [N, 'Nevzat Bey anahtarlığı masaya koyuyor. Parmağıyla anahtarları tek tek ayırmaya başlıyor. Bir sayım.', 'anahtar_bak'],
      [N, 'Nevzat Bey kızarıyor: “Kayıt mı? Ne kaydı? Tolga mı?” Sonra anahtarlığı çıkarıp masaya koyuyor ve saymaya başlıyor.', 'tolga_ifsa'],
      [N, 'Çayı Melahat’in yaldızlı bardaklarına koyuyorsun. Nevzat Bey duruyor: “Bunlar bizim bardaklar. Düğün hediyesi.” Ağır anahtarlığı cebinden çıkarıp masaya koyuyor.', 'melahat_cay'],
      ['nevzat', 'Melahat her anahtara bir renk verirdi. Kırmızı ip: altı numara, yedek. Mavi ip: beş numara. Yeşil: bodrum. Sarı: posta kutusu. Bir de çatı vardı, onu Melahat saklardı, bana vermezdi. “Kaybedersin” derdi.'],
      [N, 'Anahtarları renklerine göre diziyor. Melahat’in sistemi. Elleri ezbere biliyor.'],
      [N, 'Mavi ip, yeşil ip, sarı ip, Kozyatağı anahtarları. Bir de kırmızı ip. İp orada. Ucunda anahtar yok.'],
      [N, 'İp boş bir halkada bitiyor. Halkanın ağzı hafifçe aralık. Biri anahtarı çıkarmış ve halkayı kapatmayı unutmuş, ya da hiç uğraşmamış.'],
      [N, 'Boş halkaya bir dakika bakıyor. Sonra sıkıca kapatıyor, kapatırsa anahtar geri gelecekmiş gibi.'],
      ['nevzat', 'İlk gün sen sordun bana. “Başka kimde anahtar var?” Ben “Olmaması lazım” dedim. Olmaması lazımdı. O gün kırmızı ipe baktım. Anahtar vardı. Eminim. Vardı. Ne zaman gitti bu?'],
      [N, 'İlk gün başparmağı ipin üstündeydi. Demek o gün anahtar vardı. Ya da öyle sanıyor. Bir buçuk aydır kimse saymamış.'],
      ['nevzat', 'Tolga anahtarlığımı her hafta alır. “Amca, posta kutusuna bakayım, faturaları getireyim.” Sarı ipli anahtar. Getirir de. Faturaları masama koyar. Çok yardımcı olur. Çok.'],
      [N, '“Çok yardımcı” derken sesi düzleşiyor. Bir sözün anlamı sesin içinde değişiyor. Bardağı tabağa değil, masaya bırakıyor.'],
      [N, 'Yukarıdan ya da yan daireden ağızla yapılmış bir gitar: “Kırk İki Basamak.” Nevzat Bey: “Bu ne?” Cevap vermiyorsun. Dinliyor.'],
      [N, '“Melahat de şarkı söylerdi. Bulaşık yıkarken, hep aynı şarkı. Uydurdum derdi. Otuz yıl söyledi, adını bile bilmiyorum.”'],
      [N, 'Balkonda kırmızı sardunya. Tolga’nın fotoğraf için oynattığı. Sen eski yerine koymuştun.'],
      ['nevzat', 'Ben ne yapayım evladım? Yaşlandım. Gözüm görmüyor. İmzaladığımı bilmiyorum. Yeğenimden başka kimsem yok, kızım Kozyatağı’nda, kendi derdinde. Tolga olmasa faturaları kim getirir?'],
      [N, 'Soruyor. Gerçekten soruyor. Altmış sekiz yaşında bir adam, yirmili yaşlarda birine. Cevabın bu adamla yeğeni arasındaki ipi ya gerecek ya gevşetecek.'],
      [N, 'Nevzat Bey bekliyor. Sardunyalar bekliyor. Kırmızı ip, boş halkasıyla, masada bekliyor.']],
      ipucu: 'Yaşlı bir adamı korumak bazen ona hiçbir şey yaptırmamaktır. Bazen bir şeyi geri istetmektir. Bazen de karısının yazısını göstermektir.',
      choices: [
        { t: '“Hiçbir şey yapmayın. Tolga’ya bir şey sormayın. Bize bırakın.”', to: 'e6', set: 'sessiz_takip', guven: { nevzat: +1 } },
        { t: '“Anahtarı geri isteyin. Bugün. Telefonla.”', to: 'e6', set: 'anahtar_iste' },
        { t: 'Ev Defteri’ni çekmeceden çıkar, “Çatı” zarfını göster: “Melahat Hanım sizi biliyordu.”', to: 'e6', set: 'defter_goster', guven: { nevzat: +1 }, toast: 'Nevzat Bey yazıya dokundu. Bir kez.' }] },

    e6: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Nevzat Bey cevabını dinliyor. Bıyığı kıpırdıyor. Kararı tartıyor.'],
      ['nevzat', 'Size bırakayım. Peki. Ben bir şey sormam. Sormam. Sardunyalara bakarım yalnızca. Bir de... dikkat edin. Tolga küçükken de oyunu kaybedince topu alıp giderdi.', 'sessiz_takip'],
      [N, 'Nevzat Bey Tolga’yı arıyor: meşgul. Bir daha: meşgul. “Hep meşgul. Bana hep meşgul.”', 'anahtar_iste'],
      [N, 'Sesli mesaj bırakıyor: “Oğlum, altı numaranın yedeği sende mi? Getir. Bugün. Amcan istiyor.” Sesi bir an güçleniyor. Gümrükte otuz yıl çalışmış adamın sesi.', 'anahtar_iste'],
      [N, 'Sonra Nevzat Bey’i merdivenden indiriyorsun. Kapıda dönüp “Sağ ol evladım” diyor. Hiç bu kadar yaşlı görünmemişti.'],
      [N, 'Ev Defteri’nde çatı zarfını gösteriyorsun: “Nevzat’a verme, kaybeder.” Nevzat Bey bu yazıyı gözsüz de okur. Parmağı harflerin üstünde geziyor.', 'defter_goster'],
      ['nevzat', 'Haklıymış. Kaybettim. Anahtarı değil. Her şeyi. Ama bu defteri kaybetmedim. Sen buldun. Sağ ol evladım. Bunu saklayın. Benden de saklayın. Kaybederim.', 'defter_goster'],
      [N, 'Öğleden sonra Fincan. Ege tezgâhta laptopla oturuyor. Seni görünce kulaklığı çıkarıyor.'],
      [N, 'Ön jüri dün yapıldı. Ege “Ben hallederim” demişti, halletmiş. Nuran Hanım gözlüğünü takmamış. Ege anlatırken bir kez bile abartmıyor. Mucize.', 'ege_ara'],
      [N, 'Ön jüri dün yapıldı, sen gelmedin. Ege tek başına sunmuş. Nuran Hanım “Ortağınız?” demiş, Ege “Acil durum” demiş. Gözlük takılmış.', '!ege_ara'],
      [N, 'Projeyi Lale Apartmanı’na daraltmıştınız. Ege bir harita açıyor: kırk iki basamak, altı daire, renkli çizgiler.', 'proje_ev'],
      [N, 'Ege artık kendi projesini yapıyor. Ama dosyanın köşesinde senin adın yazılmış, silinmiş, yine yazılmış.', 'ege_ret'],
      ['ege', 'Bir şey oldu sende. Gözünden belli. Hastane mi, kira mı, ev arkadaşın mı? Hepsi mi? Hepsi. Tamam. Ben sormam. Ben kahve yaparım. Patates biçiminde.'],
      [N, 'Köşedeki iki kızdan birinin telefonunda Kaan’ın ilanı. “Yazık.” Öbürü: “Kaçmıştır. Ben de on yedimde kaçmak isterdim.”'],
      [N, 'Latte bu sefer gerçekten kalbe benziyor. Neredeyse. Ege elini fincanın bir parmak ötesinde bırakıyor.'],
      ['ege', 'Bu akşam ne yapıyorsun? Cuma akşamı. Bir yerde müzik var mı? Kadıköy’de her bar aynı, hepsinde aynı şarkı.'],
      [N, 'Ece normalde perşembeleri Arka Oda’da söyler. Dün hastane yüzünden gidemedi, bar sahibi onu bu akşama almış. Ege’yi oraya götürmek, Ece’nin sırrını büyütmek demek.'],
      [N, 'Ece’nin şarkısını hiç duymadın. Fırından gelen bir mırıltı, bir de Umut’un duşta duyduğu. Bu akşam gerçeğini duyabilirsin.'],
      [N, 'Ege bekliyor. Sevim Abla mutfaktan başını uzatıp “Ege, fincanlar!” diye sesleniyor. Ege duymuyor, ya da duymamazlıktan geliyor. Gözleri sende.'],
      ['ege', 'Bu arada dün Nuran Hanım bir şey dedi. “Ortağınız iyi biri mi?” Ben de “Çok” dedim. Sonra kızardım. Neyse.'],
      [N, 'Ege fincanın kenarını parmağıyla siliyor. Cevap bekliyor. Bu akşam için.']],
      ipucu: 'Ege’yi bir geceye davet etmek ona kapı açar. Kaan’ı anlatmak ona bir sırrı emanet eder. Projeye dönmek ise güvenli, ama biraz yalnız.',
      choices: [
        { t: '“Bu akşam benimle gel. Bir arkadaşım şarkı söylüyor.”', to: 'e7', set: 'ege_davet', guven: { ege: +1 } },
        { t: 'Ege’ye Kaan’ı anlat. Kayıp ilanını, çatıyı.', to: 'e7', set: 'ege_kaan' },
        { t: '“Bu akşam çalışalım. Proje. Kayıtları dinleyelim.”', to: 'e7', set: 'proje_odak' }] },

    e7: { set: 'kafe', mood: 'gece', on: ['ece', 'kaan', 'ege?ege_davet', 'umut'], lines: [
      [N, 'Ege’nin yüzü bir an değişiyor. Sonra karar veriyor.'],
      [N, 'Ege fincanı bırakıyor: “Şarkı mı? Arkadaşın mı? Ev arkadaşın mı?” Kendi kendine gülümsüyor. “Gelirim. Saat kaçta? Ben hiçbir şeye zamanında gelmem ama bu sefer erken gelirim.”', 'ege_davet'],
      [N, 'Ege bir kez bile sözünü kesmeden dinliyor, sonunda telefonundan ilanı açıp uzun uzun bakıyor. “Bu çocuğu iskelede gördüm” diyor, “martıya simit verirken. İkiye bölmüştü, yarısını cebine koydu.”', 'ege_kaan'],
      [N, 'Ege “Kimseye söylemem” diyor ve ekliyor: “Ama bu akşam bir yere gideceksen ben de geleyim. Bir çocuk saklıyorsan bir yetişkin daha işinize yarar. Ben yetişkin sayılırım, belgem var.”', 'ege_kaan'],
      [N, 'Ege laptopu açıp kulaklığın bir tekini veriyor. Bir saat çalışıyorsunuz. Sonra “Gitmem lazım” diyorsun. Ege “Biliyorum” diyor. Bilmiyor ama bırakıyor.', 'proje_odak'],
      [N, 'Arka Oda, bir bodrum. On iki basamak iniyorsun. Kapıda dövmeli bir adam: “Bugün akustik.” Loş, tuğla duvarlar, tavandan sarkan ampuller.'],
      [N, 'On iki masa, hepsi dolu değil. Bara yakın Umut oturuyor. Kulaklıksız. İlk kez. Kulakları çıplak, savunmasız.'],
      [N, 'Kapının yanındaki gölgede Saniye Teyze’nin yün kazağını giymiş Kaan. Ece gelme demiş olmalı. Gelmiş. İçeri almamışlar, son basamakta oturuyor.'],
      [N, 'Barmen kadın kendine kokteyl karıştırıyor. Buzlar ritim tutuyor. Kaan’ın başı bu ritimle sallanıyor.'],
      [N, 'Duvardaki kara tahtada “Perşembe: E.” yazıyor. Tek bir harf, soyadı yok, hikâye yok. Ece burada da saklanıyor, ama burada saklanırken görünüyor.'],
      [N, 'Sahne küçük: tabure, mikrofon, sakallı bir gitarist. Ece çıkıyor. Siyah elbise, açık saç, unsuz eller, çıplak ayaklar. Hiç görmediğin bir Ece.'],
      [N, 'Mikrofonu tutuyor ve elleri hiç titremiyor, hastanede söylediği gibi. Gözlerini kapatıyor, gitarist bir akor basıyor ve Ece söylemeye başlıyor.'],
      [N, '“Gece yoğurduğum her şey sabah ekmek olur. Bir tek ben hamur kalırım, kimse beni fırına koymaz.” Sesi alçak, temiz, biraz kısık.'],
      [N, '“Annem bana doktor der, ben ona yorgunum derim. İkimiz de doğruyu söyleriz, ikimiz de yalan.” Bar susuyor. Umut gözlerini kapatmış.'],
      [N, 'Kapıdan ağızla bir ritim geliyor: tıs, tık, tıs. Kaan eşikten eşlik ediyor. Gitarist gülümseyip temposunu ona uyduruyor.'],
      [N, 'Ece ritmi duyup kardeşini görüyor. Sesi bir an kırılıyor. Sonra daha yüksek devam ediyor.'],
      [N, '“Kırk iki basamak, birinde bozuk bir nota. Sen o notaya basma, ben basarım, ben alışığım.” Son akor. Sessizlik. Sonra on iki masa için kocaman bir alkış.'],
      [N, 'Ece sahnenin kenarında, gözü Kaan’da. Gitarist fısıldıyor: “Bir tane daha, ikiniz?” Ece sana bakıyor. Kaan’a en yakın sensin.'],
      [N, 'Ne yapacaksın? Kaan’ı mı sahneye iteceksin, eve mi götüreceksin, yoksa dikkati kendine mi çekeceksin?']],
      ipucu: 'Bir sahne görünür olmaktır; kayıp ilanı verilmiş biri için de. Gizlemek korur ama susturur. Sen çıkarsan, herkes sana bakar.',
      choices: [
        { t: 'Kaan’ın elinden tut, sahneye götür.', to: 'e8', set: 'kaan_sahne', guven: { kaan: +1, ece: +1 }, toast: 'Bar ayağa kalktı. Biri telefonunu kaldırdı.' },
        { t: 'Kaan’ın yanına git: “Burada görünme. Eve gidelim.”', to: 'e8', set: 'kaan_gizle', guven: { kaan: -1 } },
        { t: 'Kendin kalk, sahneye çık: “Ben def çalarım. Kötü çalarım.”', to: 'e8', set: 'sen_sahne', guven: { ece: +1 } }] },

    e8: { set: 'kafe', mood: 'gece', on: ['ece', 'kaan', 'umut', 'ege?ege_davet', 'ege?ege_kaan'], lines: [
      [N, 'Ne yaptıysan yaptın. Bar bir an nefesini tutuyor.'],
      [N, 'Kaan’ın eli soğuk. Kalkıyor, sahneye on adım. Ece mikrofonu uzatıyor. Kaan ağzıyla “Kırk İki Basamak”ı çalıyor, Ece üstüne söylüyor.', 'kaan_sahne'],
      [N, 'Bar ayağa kalkıyor. Biri telefonla çekiyor, sonra bir başkası, bir üçüncüsü. Kırmızı kayıt ışıkları. Ece görüyor. Kaan görmüyor.', 'kaan_sahne'],
      [N, 'Şarkının sonunda Ece mikrofona “Kaan” diyor. Bir kayıp ilanındaki isim, barda ilk kez söylendi. Ece fark etmiyor.', 'kaan_sahne'],
      [N, 'Kaan’ın yanına çömelip “Eve gidelim” diyorsun. Kaan: “Bir kere görünmek istedim.” Kalkıp merdivenden çıkıyor. Ece şarkıyı yalnız bitiriyor.', 'kaan_gizle'],
      [N, 'Sahneye çıkıyorsun, gitarist sana tef veriyor. Felaket çalıyorsun. Bar gülüyor, Ece gülüyor, Kaan ritmini senin tefine uyduruyor. Artık herkes sana bakıyor, Kaan’a değil. Kahramanlık bazen böyle görünür.', 'sen_sahne'],
      [N, 'Yaşlı bir kadın çıkarken Ece’nin koluna dokunuyor: “Annen gurur duyardı.” Ece donuyor. “Teşekkür ederim.” Sesi çatallanıyor.'],
      [N, 'Gece yarısı bar boşalıyor. Gitarist Ece’ye alkış parası olan bir zarf veriyor. Ece zarfı Kaan’ın cebine sokuyor.'],
      [N, 'Umut kulaklığını yine takmış ama müzik yok. “Ece’nin sesini kaydetmek isterdim. Kaydetmedim. Bazı sesler kaydedilmez, dinlenir.”'],
      [N, 'Ege kapıda montunu giyiyor. Umut’la baş selamı. Sonra ikisi aynı anda sana: “Eve beraber yürüyelim mi?” Prova yapmışlar gibi. İkisi de hiç memnun değil.', 'ege_davet'],
      [N, 'Ege bir yetişkin daha olarak gelmiş. Umut’la Kaan’ın iki yanında nöbet tutuyorlar. Ece Kaan’ı alınca üçünüz kalıyorsunuz.', 'ege_kaan'],
      [N, 'Ege projeyle kaldı, gelmedi. Umut: “Yürüyelim mi?” Telefonun titriyor, Ege: “Kayıtları dinledim, merdiven harika. Seni düşündüm. Yani projeyi.”', 'proje_odak'],
      [N, 'Gitarist: “Kardeşin mi? O ritim nereden?” Ece: “Çatıdan.” Gitarist anlamayıp gülüyor: “Gelecek perşembe gelsin, ona bir kahon bulurum.”'],
      [N, 'Kahon: üstüne oturulup çalınan kutu davul. Kaan’ın gözleri parlıyor, sonra sönüyor. Gelecek perşembe nerede olacak? Kimse bilmiyor.'],
      [N, 'Ece Kaan’la önden çıkıyor: “Biz yavaş yürürüz.” Sana göz kırpıyor. Beceremiyor, iki gözünü birden kırpıyor. Ama niyet okunuyor.'],
      [N, 'Kapının önü, gece yarısı Yeldeğirmeni. Duvar resmindeki kadının gözleri kapalı ve rüzgâr esiyor. Eve on dakika var. Kiminle yürüyeceksin?'],
      [N, 'Kapıda soğuk bir rüzgâr var. Gece uzun. Ve eve kadar yürünecek yol daha da uzun.']],
      ipucu: 'Gece yarısı yürüyüşü kısa ama uzun hatırlanır. Kiminle yürüdüğün, sabah ilk kime mesaj atacağını da belirler.',
      choices: [
        { t: 'Umut’la yürü. Yan yana. Yavaş.', to: 'e9', set: 'umut_el', guven: { umut: +1 } },
        { t: 'Ege’yle yürü. Ona Arka Oda’yı anlat.', to: 'e9', set: 'ege_el', guven: { ege: +1 } },
        { t: 'Ece’yle Kaan’ın arkasından yürü. Yalnız.', to: 'e9', set: 'yalniz_don', guven: { ece: +1 } }] },

    e9: { set: 'apartman', mood: 'gece', on: ['umut?umut_el', 'ege?ege_el', 'ece?yalniz_don', 'kaan?yalniz_don'], lines: [
      [N, 'Arka Oda’dan çıkınca soğuk yüzüne çarpıyor. Kadıköy gece yarısı sessiz. Ya da öyle sanıyorsun.'],
      [N, 'Umut’la yürüyorsunuz. Bir köşede gözlerini kapatıyor: “Duyuyor musun?” Uzakta vapur, yakında köpek, ikinizin aynı ritimdeki adımları. “Bunu kaydetmezdim. Saklardım.”', 'umut_el'],
      [N, 'Elleriniz iki kez değiyor. Üçüncüde Umut çekmiyor. Sen de çekmiyorsun.', 'umut_el'],
      [N, 'Ege hiç susmuyor: Ece’nin sesi, gitaristin sakalı, senin tefin. Tefini taklit ediyor, senden bile kötü. Sen gülünce susup sana bakıyor.', 'ege_el'],
      ['ege', 'Biliyor musun, Eskişehir’e dönmeyeceğim. Bu akşam karar verdim. Bir bodrum katında, bir şarkı dinlerken. Bir buzdolabı dükkânının köşesinde çizim yapılmaz. Burada yapılır. Senin olduğun yerde.', 'ege_el'],
      [N, 'Ece’yle Kaan’ın birkaç adım gerisindesin. Kaan mırıldanıyor, Ece ekliyor. Bir kez ikisi birden dönüp sana bakıyor.', 'yalniz_don'],
      [N, 'Fırının vitrini yanık. Cemal Abi iki kişilik hamurun başında yalnız. Unlu elini sallıyor, Ece de sallıyor.'],
      [N, 'Lale Apartmanı’nın önünde sokak lambası yanıp sönüyor. Kapıda durduğun anda bir şey dikkatini çekiyor: karşıda, bakkalın önüne park edilmiş bir araba.'],
      [N, 'Siyah, yeni, parlak bir araba. Motor kapalı ama içinde bir telefon ekranı yanıyor. Yarı açık camdan gece havasına bir koku karışıyor: nane sakızı.'],
      [N, 'Telefonun ışığı yükseliyor ve bir flaş patlıyor. Apartmanın kapısına doğru, size doğru, Kaan’a doğru. Kaan kapının eşiğinde, kapüşonu başında değil.'],
      [N, 'İzi bırakan ayakkabının sahibi şimdi gece yarısı arabadan seni çekiyor. Roller değişmiş. Hiç hoşuna gitmiyor.', 'iz_foto'],
      [N, 'O araba Kaan’ın nereye gireceğini görmek istiyor. Kapı açık kalırsa her şeyi görecek.'],
      [N, 'Yanındaki bir adım öne çıkıyor, Kaan’ın önüne. Arabanın ışığı onun sırtına vuruyor, Kaan arkasında kayboluyor.'],
      [N, 'Kimse inmiyor. Araba sadece bekliyor. Kaan elini kapüşonuna götürüyor, Ece önüne geçiyor. Hepsi sana bakıyor.'],
      ['ece', 'Kim bu? Tolga mı? Bu saatte burada ne arıyor?'],
      ['kaan', 'Abla, beni çekiyor. Beni çekiyor, değil mi?'],
      [N, 'Ece cevap vermiyor. Elini Kaan’ın kapüşonuna koyup başını aşağı bastırıyor.']],
      sure: 8,
      ipucu: 'Bir arabaya yürümek bir kavgayı başlatır. Bir fotoğraf ona fotoğrafla cevap verir. Kaan’ı içeri sokmak ise yalnızca bir şeyi korur.',
      choices: [
        { t: 'Sokağın karşısına yürü. Arabanın camını tıklat.', to: 'e10', set: 'tolga_gece' },
        { t: 'Telefonunu kaldır. Arabayı, plakayı, içindekini çek.', to: 'e10', set: 'tolga_foto' },
        { t: '“Kaan, içeri. Hemen.” Kapıyı arkanızdan kapat.', to: 'e10', set: 'kaan_icer', guven: { kaan: +1, ece: +1 }, varsayilan: true }] },

    e10: { set: 'ev', mood: 'gece', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'O an bir karar veriyorsun. Ve sonucunu hemen görüyorsun.'],
      [N, 'Kaan’ın öğlen attığı mesaj hâlâ ekranında: “kapıyı kimseye açmadım. söz.” Altında kendi çizdiği eğri bir sardunya.', 'g5_kaan_yazdi'],
      [N, 'Karşıya geçiyorsun. Farlar gözünü alıyor. Camı tıklatıyorsun, cam iki parmak iniyor. Tolga gülümsüyor: “Gece yürüyüşü, sağlıklı.” Cam kalkıyor, araba gidiyor.', 'tolga_gece'],
      [N, 'Flaşı açıp çekiyorsun: araba, plaka, ön koltuk. Adam elini yüzüne kaldırıyor ama geç. Lacivert ceket, anahtar kabartmalı gümüş yüzük. Araba hızla gidiyor.', 'tolga_foto'],
      [N, 'Kaan’ı içeri itiyorsun, kapı kilitleniyor. Farlar buzlu camda bir an parlayıp kayboluyor. Kaan merdivene çöküyor.', 'kaan_icer'],
      [N, 'Saniye Teyze’nin kapısı aralanıyor, sabahlıklı: “Yine geldi. Siyah araba. Bu sefer biri fotoğraf çekti, flaşı gördüm. Yazdım.”'],
      [N, 'Paşa Kaan’ın ayaklarının dibinde. Kaan kediyi okşuyor, elleri titriyor. Kedi başını eline daha çok bastırıyor.'],
      [N, 'Gece bir, kimse uyumuyor. Bir bildirim. Bu numara artık bilinmeyen değil: Tolga Ersoy.'],
      [N, 'Mesajı açıyorsun. Ece omzunun üstünden okuyor. Kaan da.'],
      [N, '“İyi akşamlar. Misafiriniz çok yetenekli. Bir ses yeteneği. Kayıp ilanındaki çocuğa ne kadar da benziyor. Tesadüfler. 4. maddeyi tekrar okumanızı tavsiye ederim. Saygılarımla.”'],
      [N, 'Altında bir fotoğraf var: gece, sokak lambası ve apartmanın kapısı. Eşikte Kaan, kapüşonu başında değil, yüzü tamamen görünüyor. Bir dakika önce çekilmiş.'],
      [N, 'Bir fotoğraf daha, içeriden: senin salonun, gün ışığında, kanepede katlı yün kazak ve yastık. Kanepe boş. Bugün öğlen çekilmiş, siz Leyla’dayken, Kaan da Saniye Teyze’nin mutfağındayken.', 'salon_kal'],
      [N, 'Bir fotoğraf daha, içeriden: koridorda prize takılı, tavana çıkan uzatma kablosu. Bugün öğlen çekilmiş, siz Leyla’dayken.', 'cati_kal'],
      [N, 'Bir fotoğraf daha, içeriden: buzdolabında ilaç saatleri, gülen kavanoz, yuvarlak eğri harfler. Bugün öğlen çekilmiş, siz Leyla’dayken.', 'umut_sor'],
      [N, 'Hepsi geniş açı, ilan fotoğrafı gibi. Kırmızı ipteki anahtar işte burada çalışmış. Biri evini vitrine koyuyor. Ve vitrinde görünmesini istemediğin şeyler var.'],
      [N, 'Telefonu Ece’ye gösteriyorsun. Okuyup fotoğraflara bakıyor ve eli ağzına gidiyor. “Bu bizim evimiz” diyor, “bu bizim evimizin içi.”'],
      [N, 'Ece’nin sesi titremiyor ama tutuluyor. Fırın, çatı, kardeş. Bir buçuk yıllık gizli hayat bir yabancının telefon galerisinde.'],
      [N, 'Kaan kapının eşiğinde kendi yüzüne bakıyor. Cebinden katlanmış bir kâğıt çıkarıyor: annesinin telefon numarası, kendi el yazısıyla.'],
      [N, 'Ece numaraya bakıyor. Kaan bir gün daha istemişti. Bu kâğıt o günün cevabı mı? Kaan bir şey demiyor.'],
      [N, 'Kâğıdı buzdolabına yapıştırıyor. Kuralların, ilaç saatlerinin, gülen kavanozun yanına. Bir karar gibi asılı.'],
      [N, 'Telefonun bir daha titriyor. Annen, gece birde, yazıyla. Annen gece yazmaz. “Uyuyamadım. Bilet aldım. Pazartesi gece otobüsü, salı sabah sekizde Harem’deyim. Adresin bende. Börek yapacağım.”'],
      [N, 'Annen geliyor. Börekle. Tam da bu haftaya. Valla bu evin bir eksiği kalmıştı, o da tamam.'],
      [N, 'Telefonu bırakıyorsun. Ece mutfakta, Kaan kapıda, sen ortada. Kimse uyumuyor. Ve hafta sonu, sanki hiçbir şey olmamış gibi, gelip geçecek.']],
      gelecek: 'Sabah sekizde annen Harem otogarından çıkıyor, elinde dört poşet ve bir tepsi börek. Saat on birde Lale Apartmanı’nın kapısında. Ve bugün salı.' }
  }
};
