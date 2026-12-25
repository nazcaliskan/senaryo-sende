import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 6: "Bağımsız İş Ortağı"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: k2_anne_dogru / k2_anne_yalan, k5_kaza_paylas / k5_kaza_sus, k4_sozcu_*, k1_dilekce_*,
//   k3_kaptan_*, k3_volkan_uyar / k3_volkan_sus, k2_savci_cengiz, k5_ankara_oyna.
// Büyük kararlar:
//   k6_fon_imza / k6_fon_ret             Burak'ın fonu karşılığında "kusur bende" imzası
//   k6_volkan_polis / k6_volkan_icerde   gece merdivende Volkan
// Mini oyunlar: g6kanit Burak'a ne gösteriyorsun (kanıt) · f6 süreli karar (kapı).

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Saadet Hanım’a gerçeği söyledin. Parayı ve bilezikleri gardırobun üst rafına sakladınız.', 'k5_ankara_soyle'],
    ['Saadet Hanım’ın parasını ona söylemeden Nazmi Usta’nın kasasına koydun.', 'k5_ankara_oyna'],
    ['Kazadan sonra Kapıda’nın bandajlı Kapıcık’lı bildirimini herkesle paylaştın.', 'k5_kaza_paylas'],
    ['Kazadan sonra Kapıda’nın bildirimini sildin, sustun.', 'k5_kaza_sus'],
    ['Saadet Hanım’ın kapısına gelen kırmızı ceketli kuryenin motorunda mavi bir “biberon” çıkartması vardı.']],
  gorevler: [
    { id: 'k6_hak', ad: 'Hakkını ara', alt: 'Sigortan yok, motorun yok, bileğin alçıda. Kâğıtlar ne diyor, kim ne saklıyor?',
      adimlar: [{ id: 'sgk', ad: 'SGK’da sıranı bekle' }, { id: 'burak', ad: 'Burak’ın karşısında dur' }, { id: 'liste', ad: 'Annenin bulduğu kâğıda bak' }], gerek: 2,
      odul: { not: 'Kâğıtlar artık senin de elinde.' } }],
  nodes: {
    g6soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Cam bir masanın üstünde beş bin liralık bir çek ve bir kalem duruyor. Çekin altındaki kâğıtta tek bir cümle yazılı.'],
      [N, '“Kaza tamamen benim dikkatsizliğimden kaynaklanmıştır.”'],
      [N, 'İmza yeri boş. Kalemin kapağı açık.']],
      next: 'f0' },

    f0: { set: 'hastane', bolum: 'Bölüm 6 · Bağımsız İş Ortağı', on: ['anne'], lines: [
      [N, 'Cuma sabahı, taburcu masası. Görevli kadın ekrana bakıp kaşlarını kaldırıyor. “Öğrenci belgeniz geçersiz görünüyor. Kaydınız dondurulmuş. Annenizin sigortasından düşmüşsünüz.”'],
      [N, '“Fatura bin sekiz yüz elli lira.” Kadın kâğıdı annene uzatıyor, çünkü annen bu hastanede çalışıyor ve herkes onu tanıyor.'],
      [N, 'Annen kâğıdı alıyor, başını sallıyor. Sana dönüp “Biliyorum zaten” diyor, sesi sakin. “Hallederiz.”', 'k2_anne_dogru'],
      [N, 'Annen kâğıdı alıyor ve “kaydınız dondurulmuş” cümlesinde donup kalıyor. Görevli kadın bir şey yanlış söylediğini anlayıp ekranına gömülüyor.', 'k2_anne_yalan'],
      ['anne', 'Dört ay mı? Dört ay boyunca sabahları nereye gidiyordun?', 'k2_anne_yalan'],
      ['anne', 'Harç kâğıdı dedin bana. Ben o zarfı sana kendi elimle verdim.', 'k2_anne_yalan'],
      [N, 'Kuyruktaki herkes bakıyor. Alçılı bileğin kaşınıyor, dizinde dikişler çekiyor.']],
      ipucu: 'Bu masada parayı kimin ödediği değil, kimin önce konuştuğu önemli.',
      choices: [
        { t: '“Ben öderim anne. Kenarda biraz param var.”', to: 'f0b', set: 'fatura_ben' },
        { t: 'Annenin elini tut. “Özür dilerim. Her şeyi anlatacağım.”', to: 'f0b', set: 'fatura_ozur', guven: { anne: +1 } },
        { t: '“Taksit yapar mısınız? Kurye sayılırım, taksit severim.”', to: 'f0b', set: 'fatura_saka' }] },

    f0b: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Annen başını iki yana sallıyor. “Senin o kenardaki paran Fıstık’ın taksiti” diyor. Faturayı kendi kartıyla ödüyor; makineye şifreyi girerken parmağı bir kere yanlış tuşa basıyor.', 'fatura_ben'],
      [N, 'Annen elini çekmiyor. Gözleri doluyor ama ağlamıyor; hastanede ağlamaz, bunu bilirsin.', 'fatura_ozur'],
      [N, 'Görevli kadın gülmemek için dudağını ısırıyor. Annen bile bir an gülümsüyor, sonra kartını uzatıyor.', 'fatura_saka'],
      ['anne', 'Baban Ergenekon’daki fırında otuz yıl ekmek çıkardı. Her sabah Nazmi’ye ekmek götürürdü, lokantanın kedisine de bir tane fazladan.', 'k2_anne_yalan'],
      ['anne', '“Benim çocuk köprü yapacak” derdi. Köprü yapmasan da olur. Ama bana yalan söyleme bir daha.', 'k2_anne_yalan'],
      [N, 'Annen nöbetini arayıp “Bu gece gelemem” diyor. Yirmi yılda ilk kez.'],
      [N, 'Koridora çıkıyorsunuz.']],
      next: 'f0c' },

    f0c: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Bahçeye çıkmadan koridorda takım elbiseli genç bir adam yolunu kesiyor. Elinde bir buket çiçek ve turuncu, kanatlı bir Kapıcık balonu var. Yaka kartında “Kapıda · İş Ortağı Deneyimi” yazıyor.'],
      [N, '“Şampiyonumuza geçmiş olsun!” diyor, balonu sana uzatıyor. “Burak Bey selamlarını gönderdi. Bir de şu anketi doldurursanız: kaza sonrası deneyiminizi bir ile beş arasında puanlar mısınız?”'],
      [N, 'Annen önce balona, sonra adamın elindeki tablete bakıyor. Hemşireler istasyonun arkasından izliyor.']],
      ipucu: 'Bir şirket sana puan verdirmek istiyorsa, verdiğin puan da bir cevap olur.',
      choices: [
        { t: 'Tablete bir yıldız ver, açıklamaya yaz: “Çorba sıcaktı.”', to: 'f0d', set: 'anket_bir', guven: { cemo: +1 } },
        { t: 'Balonu al, anketi doldurmadan geri ver.', to: 'f0d', set: 'anket_bos' },
        { t: 'Balonu annene ver: “Anne, bunu çocuk servisine götürürsün.”', to: 'f0d', set: 'anket_cocuk', guven: { anne: +1 } }] },

    f0d: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Adam ekrana bakıp gülümsemeye çalışıyor. “Geri bildiriminiz için teşekkürler” diyor; cümleyi ezberden söylediği belli.', 'anket_bir'],
      [N, 'Adam tableti alıp bir an bekliyor, sonra “Sistem bunu üç olarak kaydeder” diyor ve gidiyor. Balon tavana yapışıyor.', 'anket_bos'],
      [N, 'Annen balonu alıp çocuk servisine götürüyor. On dakika sonra bir çocuk bandajlı Kapıcık’ı koridorda sürükleyerek koşuyor; annen arkasından gülüyor.', 'anket_cocuk'],
      [N, 'Hastane bahçesine çıkıyorsunuz. Banklardan birinde seni bekleyen biri var.']],
      next: 'f1' },

    f1: { set: 'hastane', on: ['mert?mert>=3', 'selin?selin>=3', 'tuba'], lines: [
      [N, 'Mert elinde bir poşetle bekliyor. Poşetten yedi limon ve bir kavanoz bal çıkıyor. “Mercimeği yasakladılar” diyor, “ben de çorbanın geri kalanını getirdim.”', 'mert>=3'],
      [N, 'Selin nöbet önlüğüyle gelmiş, elinde bir kahve. Alçına bakıp “Kedilerinki daha güzel oluyor” diyor. Sonra alçının üstüne küçük bir kedi çiziyor.', 'selin>=3'],
      [N, 'Tuba görüntülü arıyor, arkada Lezzet Durağı’nın mutfağı. Ekranı Nazmi Usta’ya çeviriyor, Usta kepçeyi kameraya üç kere vuruyor.'],
      ['tuba', 'Dükkâna bir kumbara koyduk! Üstüne “Fıstık” yazdık. Hamza ilk yirmi lirayı attı, sonra ağladı.'],
      [N, 'Annen Tuba’yı ekranda görüp “Bu kız arkadaşın mı?” diye fısıldıyor. Tuba duyuyor. “Teyze, benim burcum akrep, ben kimsenin kız arkadaşı olmam” diyor.'],
      [N, 'Bahçenin kapısında Cemo beliriyor. “Fıstık sanayide” diyor. “Usta altı bin istiyor. Ön çatal, ayna, far.”']],
      ipucu: 'Seni ziyarete gelenlere ne dediğin, bir dahakine kimin geleceğini belirler.',
      choices: [
        { t: 'Mert’e: “Kayıt cihazını getirmedin mi? Bu bahçe çok sessiz.”', to: 'f1b', set: 'ziyaret_mert', guven: { mert: +1 }, if: 'mert>=3' },
        { t: 'Selin’e: “Kediyi kendine de çiz. Yanına.”', to: 'f1b', set: 'ziyaret_selin', guven: { selin: +1 }, if: 'selin>=3' },
        { t: 'Cemo’ya: “Abi, kumbarayı durdurun. Kimseden para almam.”', to: 'f1b', set: 'kumbara_dur' },
        { t: 'Cemo’ya: “Sağ olun abi. Sağ olsun mahalle.”', to: 'f1b', set: 'kumbara_sagol', guven: { cemo: +1 } }] },

    f1b: { set: 'hastane', on: ['cemo', 'anne'], lines: [
      [N, 'Mert cebinden küçük bir kayıt cihazı çıkarıyor. “Getirdim tabii” diyor. “Bahçe sessiz değil. Dinle.” Bir serçe, bir ambulans, annenin derin bir nefesi.', 'ziyaret_mert'],
      [N, 'Selin kedinin yanına küçük bir kedi daha çiziyor, sonra ikisinin arasına bir kalp. Sonra kalbin üstünü karalayıp “Yanlışlıkla” diyor.', 'ziyaret_selin'],
      ['cemo', 'Kimseden para almazsan mahalle sana küser kardeşim. Mahalleye küsülmez.', 'kumbara_dur'],
      ['cemo', 'Mahalle sağ olsun. Ama sen de bugün SGK’ya git. Kâğıtlarını iste. Kâğıtsız adam yoktur bu memlekette.', 'kumbara_sagol'],
      [N, 'Cemo annene dönüyor. “SGK’ya ben götürürüm teyze” diyor. “Ama önce sanayiye uğrayalım, Fıstık’ı görsün.” Annen “Ben de gelirim” diyor. Kimse annene hayır demiyor.']],
      next: 'f1c' },

    f1c: { set: 'sokak', on: ['cemo', 'anne'], lines: [
      [N, 'Kâğıthane sanayisi öğlen saatinde gürültülü; kaynak makinesi, kompresör, bir radyoda arabesk. Fıstık bir dükkânın önünde, ön çatalı eğri, aynası kırık, farı yerinde yok.'],
      [N, 'Usta ellerini bir beze silerek geliyor. “Altı bin” diyor. “Çatal, ayna, far, bir de fren hortumu. Parça bulursam beş bine iner, bulamazsam yedi.”'],
      [N, 'Annen Fıstık’ın selesine dokunuyor. Babanın ölümünden üç ay sonra bu motoru eve getirdiğin gün annen pencereden bakıp ağlamıştı; bunu sana hiç söylemedi, sen aşağıdan, sokaktan görmüştün.'],
      [N, 'Usta sana bakıyor. “Ne yapalım? Bekletirsem yer kirası işler. Satarsan parçasına üç bin veririm.”']],
      ipucu: 'Bir motor bir araç. Ama bazı araçların adı vardır.',
      choices: [
        { t: '“Bekletin usta. Parasını bulacağım.”', to: 'f1d', set: 'fistik_bekle' },
        { t: '“Parçalarını kendim bulurum usta. Cemo abiyle.”', to: 'f1d', set: 'fistik_parca', guven: { cemo: +1 } },
        { t: '“Satarsam ne olur anne?”', to: 'f1d', set: 'fistik_sor', guven: { anne: +1 } }] },

    f1d: { set: 'sokak', on: ['cemo', 'anne'], lines: [
      [N, 'Usta Fıstık’ın üstüne bir branda örtüyor. “Yer kirası yok” diyor. “Kurye çocuktan kira alınmaz.”', 'fistik_bekle'],
      [N, 'Cemo telefonunu çıkarıyor, bir grup açıyor: “Kırmızı 125’lik ön çatal arıyorum.” İki dakikada üç cevap geliyor.', 'fistik_parca'],
      [N, 'Annen motora bakıyor. “Satarsan bir motor gider” diyor. “Satmazsan bir taksit kalır. Baban olsa satmazdı. Ama baban yok, karar senin.”', 'fistik_sor'],
      [N, 'Sanayiden çıkarken Cemo annene kendi kaskını uzatıyor. Annen kaskı takıp Cemo’nun motorunun arkasına biniyor; SGK’ya böyle gidiyorsunuz. Sen ise bir taksinin arka koltuğunda, alçılı kolunla.']],
      next: 'f2' },

    f2: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Şişli SGK binası, öğleden sonra. Sıra numaran üç yüz kırk yedi, ekranda iki yüz doksan bir yazıyor. Annen yanında, elinde bir dosya.'],
      [N, 'Yanındaki sandalyede seksenlik bir amca oturuyor. Elleri kocaman, nasırlı; dizinde naylon bir dosya.'],
      [N, 'Amca kırk yıl inşaatta çalışmış. Son on iki yılını bir taşeron firmada geçirmiş, sigortası hiç yatmamış. Galata’daki büyük oteli o yapmış. “Merdivenlerini ben döktüm” diyor.'],
      [N, 'Saat dört buçukta sıra sana geliyor. Memur dosyana bakıp dudak büküyor.'],
      [N, '“Motokuryeler esnaf muafiyetli sayılıyor. Kapıda sizi işçi olarak bildirmemiş. Bu bir iş kazası değil, kendi kazanız.”'],
      [N, 'Annen memura bir şey söyleyecek gibi oluyor. Amca da arkandan sana bakıyor.']],
      ipucu: 'Bu gişede kazanılacak bir şey yok. Ama bir şey öğrenmek kaybedilmez.',
      choices: [
        { t: '“Bunu yazılı verir misiniz? Hangi maddeye göre?”', to: 'f2b', set: 'sgk_yazili', adim: 'k6_hak.sgk' },
        { t: 'Amcaya dön: “Siz ne yaptınız, on iki yıl?”', to: 'f2b', set: 'sgk_amca', adim: 'k6_hak.sgk' },
        { t: 'Kâğıdı al, bir şey deme.', to: 'f2b', set: 'sgk_sus' }] },

    f2b: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Memur bir süre sana bakıyor, sonra yazıcıdan bir kâğıt çıkarıp kaşeliyor. “Kayıtlara göre” diye başlayan üç satır. Kâğıdı katlayıp cebine koyuyorsun.', 'sgk_yazili'],
      [N, 'Amca dosyasını açıp sana gösteriyor: on iki yıllık bordro fotokopileri, her birinin köşesinde tarihler. “Kâğıdını sakla” diyor. “Kâğıdı saklayan kazanır. Geç kazanır ama kazanır.”', 'sgk_amca'],
      [N, 'Kâğıdı alıyorsun. Kapıdan çıkarken annen kâğıdı elinden alıp okuyor, sonra katlayıp kendi çantasına koyuyor.', 'sgk_sus'],
      [N, 'Telefonun titriyor. Burak: “Saat altıda ofisteyim. Seni bekliyorum. Konuşacağımız şey önemli.” Altında bir ek: “Kapıda Dayanışma Fonu.”']],
      next: 'f2x' },

    f2x: { set: 'sokak', lines: [
      [N, 'Maslak’a metrobüsle gidiyorsun. Alçılı kolla tutunmak zor; bir genç kalkıp sana yer veriyor.'],
      [N, 'Yanındaki koltukta yetmişlerinde bir teyze telefonla konuşuyor. Sesi titrek ama saygılı: “Evet Savcı Bey. Kimseye söylemiyorum. Yarın bankaya gideceğim.”'],
      [N, 'Teyze telefonu kapatınca camdan dışarı bakıyor. Kucağındaki çantanın sapını iki eliyle sıkıyor.'],
      [N, 'Hoparlörden anons geliyor: “Sıradaki durak Zincirlikuyu.” Teyze inmek için doğrulmaya başlıyor.']],
      ipucu: 'Saadet Hanım’a söylemen bir haftanı aldı. Bu teyze için tek bir durağın var.',
      choices: [
        { t: 'Yanına eğil: “Teyze, savcı telefonla para istemez. Benim de bir tanıdığımı aradılar.”', to: 'f2y', set: 'metro_konus' },
        { t: 'Alçının üstüne kocaman yaz, teyzeye göster: “SAVCI TELEFONLA PARA İSTEMEZ.”', to: 'f2y', set: 'metro_alci' },
        { t: 'Bir şey deme. Kendi derdin sana yetiyor.', to: 'f2y', set: 'metro_sus' }] },

    f2y: { set: 'sokak', lines: [
      [N, 'Teyze sana bakıyor, sonra telefonuna. “Nereden bildin?” diyor. Zincirlikuyu’da inmiyor. Kızını arayıp “Gel beni al” diyor; numaranı da bir kâğıda yazdırıyor.', 'metro_konus'],
      [N, 'Teyze yazıyı iki kere okuyor. Dudakları kıpırdıyor. Kapı açılınca yine de iniyor, ama inerken dönüp alçına bir daha bakıyor.', 'metro_alci'],
      [N, 'Teyze Zincirlikuyu’da iniyor. Kapı kapanırken çantasını göğsüne bastırdığını görüyorsun.', 'metro_sus'],
      [N, 'Maslak’ta indiğinde plazanın camları akşam güneşini yansıtıyor. Saat altıya beş var.']],
      next: 'f3' },

    f3: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Yirmi ikinci kat, akşam altı. Lobide yapay bir şelale akıyor. Burak bu sefer seni toplantı köşesine değil, kendi odasına alıyor; masada bir dosya, bir çek, bir kalem.'],
      ['burak', 'Geçmiş olsun. Gerçekten. Bandajlı Kapıcık işi bizi çok zor durumda bıraktı. Üç gazete yazdı. Bir milletvekili soru önergesi verecekmiş.', 'k5_kaza_paylas'],
      ['burak', 'Geçmiş olsun. Çok olgun davrandın. Bu tip durumlarda bazı arkadaşlar sosyal medyaya koşuyor, sen koşmadın.', 'k5_kaza_sus'],
      ['burak', 'Sözleşmenin on dördüncü maddesi açık: iş kazası riski iş ortağına aittir. Ama biz bir aileyiz. O yüzden bir dayanışma fonu kurduk.'],
      [N, 'Çeki sana doğru itiyor. Beş bin lira. Altındaki kâğıtta tek bir cümle: “Kaza tamamen benim dikkatsizliğimden kaynaklanmıştır.”'],
      ['burak', 'Bir de şu paylaşımı kaldırırsan iyi olur tabii. Hepimiz için.', 'k5_kaza_paylas'],
      ['burak', 'Cuma günkü mikrofonu da başkasına bırakırsan, Kaptan teklifini masa başı bir işe çevirebilirim.', 'k4_sozcu_evet'],
      [N, 'Fıstık’ın tamiri altı bin. Beş bin lira burada, masanın üstünde.']],
      next: 'g6kanit' },

    g6kanit: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak bir cevap bekliyor. Önce sen ona bir şey göstermek istiyorsun.']],
      ipucu: 'Burak her şeyi bir tablo gibi görüyor. Ona tabloya sığmayan bir şey göster.',
      oyun: { tur: 'kanit', kim: 'burak', soru: 'Burak’a ne gösteriyorsun?', esyalar: [
        { id: 'bilek', ad: 'Alçılı bileğin', t: 'Altı hafta. Üstünde Tuba’nın, Cemo’nun ve hemşirelerin imzaları.', sonuc: 'dogru', tepki: 'Burak alçıya bakıyor, gözünü kaçırıyor. “Altı hafta mı?” diyor, sanki ilk kez duyuyormuş gibi.' },
        { id: 'toplanti', delil: 'toplanti', sonuc: 'dogru', tepki: 'Telefonundan Burak’ın kendi sesi çıkıyor: “Kim konuşuyor, kim örgütlüyor.” Burak bir an kıpırdamadan duruyor, sonra telefonuna uzanıp elini geri çekiyor.' },
        { id: 'sgk', ad: 'SGK’nın kâğıdı', t: '“Esnaf muafiyetli. İş kazası değil.”', sonuc: 'yanlis', tepki: 'Burak kâğıdı okuyup başını sallıyor. “İşte, devlet de aynı şeyi söylüyor.”' },
        { id: 'kask', ad: 'Çatlak kaskın', t: 'Camı çatlamış, arkasında “Yavaş, Fıstık.”', sonuc: 'komik', tepki: 'Burak etikete bakıp gülümsüyor. “Fıstık mı? Motorunun adı mı?” Bir an gerçekten insan gibi bakıyor.' }] },
      choices: [
        { t: 'Burak’ın sesi bir an titredi.', to: 'f4', sonuc: 'dogru', set: 'g6_burak_sarsildi', adim: 'k6_hak.burak' },
        { t: 'Burak kendinden emin kaldı.', to: 'f4', set: 'g6_burak_emin', adim: 'k6_hak.burak' }] },

    f4: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak sandalyesinde geriye yaslanıyor. Bir süre konuşmuyor. Sonra çeki biraz daha sana yaklaştırıyor, bu sefer daha yavaş.', 'g6_burak_sarsildi'],
      ['burak', 'Benim babam taksiciydi biliyor musun? Ben bu sistemi babam gibiler için daha iyi yapmaya çalışıyorum. Ama sistem büyük.', 'g6_burak_sarsildi'],
      ['burak', 'Bak, kimse seni zorlamıyor. İmzala ya da imzalama. Ama fon bu ay için.', 'g6_burak_emin'],
      [N, 'Kalem önünde. Annen bugün nöbetini bıraktı, kumbarada belki üç yüz lira var, Fıstık sanayide yağmur yiyor.'],
      [N, 'İmzalarsan bu kâğıt bir dosyaya girer ve bir gün biri o dosyayı açar: Cemo, bir avukat, bir milletvekili, belki de sen.']],
      ipucu: 'Beş bin lira bir motoru tamir eder. Bir imza ise bir hikâyeyi bitirir.',
      choices: [
        { t: 'Kalemi al, imzala. Fıstık beklemesin.', to: 'f4b', set: 'k6_fon_imza', guven: { cemo: -1, anne: -1, puan: +1 },
          buyuk: 'Kâğıtta senin imzan var: kusur sendeymiş. Fıstık erken dönecek, ama bu imza da bir yerde duracak.' },
        { t: 'Çeki geri it. “Kusur bende değildi Burak Bey. Siz de biliyorsunuz.”', to: 'f4b', set: 'k6_fon_ret', guven: { cemo: +1 },
          buyuk: 'İmzalamadın. Fıstık sanayide bekleyecek, ama kâğıtta adın yok.' }] },

    f4b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'İmzanı atıyorsun. Alçılı elinle yazdığın için harfler eğri çıkıyor. Burak kâğıdı alıp dosyaya koyuyor, çeki uzatıyor.', 'k6_fon_imza'],
      ['burak', 'Akıllıca. Ailemizde akıllı insanlara her zaman yer var.', 'k6_fon_imza'],
      [N, 'Burak çeki geri alıp çekmecesine koyuyor. Kalemin kapağını kapatırken “Kapı her zaman açık” diyor. Kapı ise arkandan kendiliğinden kapanıyor.', 'k6_fon_ret'],
      [N, 'Asansörde aşağı inerken kendi yansımana bakıyorsun. Alçı, çatlak kask, turuncu çanta.'],
      [N, 'Lobideki şelalenin sesi asansöre kadar geliyor. Dışarıda akşam oluyor.']],
      next: 'f4c' },

    f4c: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Eve dönmeden Lezzet Durağı’na uğruyorsun. Kasanın yanında bir kavanoz duruyor; üstüne Tuba kalın kalemle “FISTIK” yazmış, yanına küçük bir kanat çizmiş.'],
      [N, 'Kavanozun içinde bozuk paralar, birkaç yüzlük, bir de katlanmış bir kâğıt var. Tuba kâğıdı açıp okuyor: “Bulaşıkçı Hamza. Yirmi lira. Benim motorum yok ama olsun.”'],
      [N, 'Nazmi Usta günün hesabını yaparken kavanozu da sayıyor. Üç yüz kırk lira. Fıstık’ın altı binine çok var.'],
      ['tuba', 'Bir de etiket koyalım mı? “Kurye kardeşimiz için” mi yazalım, “Fıstık’ın tedavisi” mi?'],
      [N, 'Nazmi Usta sana dönüyor. “Sen söyle” diyor. “Kavanoz senin adına.”']],
      ipucu: 'Bir kavanozun üstüne yazılan şey, içine kimin para atacağını belirler.',
      choices: [
        { t: '“Kaza sandığı yazın. Bir dahaki düşen kim olursa onun.”', to: 'f4d', set: 'kumbara_sandik', guven: { cemo: +1, saadet: +1 } },
        { t: '“Fıstık’ın tedavisi. Tuba’nın kanadı da kalsın.”', to: 'f4d', set: 'kumbara_fistik' },
        { t: '“Hiçbir şey yazmayın usta. Kimse acısın istemem.”', to: 'f4d', set: 'kumbara_bos' }] },

    f4d: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Tuba “FISTIK” yazısının altına “Kaza sandığı” diye ekliyor. Nazmi Usta kâğıda bakıp uzun süre bir şey demiyor. Sonra cebinden bir iki yüzlük çıkarıp atıyor.', 'kumbara_sandik'],
      [N, 'Tuba kanadın yanına bir de bandaj çiziyor. “Bandajlı Fıstık” diyor. “Kapıcık’tan daha tatlı.”', 'kumbara_fistik'],
      [N, 'Nazmi Usta kavanozu tezgâhın altına koyuyor. “Kimse görmesin o zaman” diyor. “Ama ben görürüm.”', 'kumbara_bos'],
      [N, 'Telefonun çalıyor. Annen. Sesi değişik.']],
      next: 'f4e' },

    f4e: { set: 'kafe', on: ['tuba'], lines: [
      [N, 'Çıkarken Tuba seni kapıda durduruyor, sesini alçaltıyor: “Cemo abinin kardeşi Dilan’ın dershane taksiti bugün yatacakmış. Yatmamış. Abi kimseye söylemiyor.”'],
      [N, 'Hesabı kapandığından beri Cemo tek kuruş kazanmadı. Yine de bugün sanayide Fıstık’ın parçalarını o soruyordu.'],
      [N, 'Burak’ın çeki cebinde, katlı duruyor.', 'k6_fon_imza'],
      [N, 'Cebinde kenara koyduğun üç bin lira var. Fıstık’ın taksiti de o paradan çıkacak.', 'k6_fon_ret']],
      ipucu: 'Cemo yardım istemez. Ama kimin yardım ettiğini her zaman bilir.',
      choices: [
        { t: 'Dershaneyi ara, taksiti kendi paranla yatır. Cemo’ya söyleme.', to: 'f5', set: 'dilan_ode', guven: { cemo: +1 } },
        { t: '“Kavanozun yarısını Dilan’a ayıralım Tuba.”', to: 'f5', set: 'dilan_kavanoz' },
        { t: '“Cemo abi istemez Tuba. Gururuna dokunur.”', to: 'f5', set: 'dilan_birak' }] },

    f5: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen mutfak masasında, önünde buruşmuş bir kâğıt. Temizlik şirketi bu öğleden sonra onu işten çıkarmış: kamerada çöp kutusunu karıştırırken görülmüş.'],
      ['anne', 'Bunu çöpte buldum. Yirmi ikinci kat. Masasında burk yazan bardak olan adamın çöpü.'],
      [N, 'Kâğıdın başlığı: “Topluluk Katılımı Yüksek Kuryeler. Devre Dışı Bırakma Önceliği.” İlk satırda Cemal D., üstü çizili. Dördüncü satırda Ali.'],
      [N, 'Annen kâğıdı sana uzatıyor. Parmağı bir satırın üstünde duruyor.']],
      delil: 'liste', adim: 'k6_hak.liste',
      route: [['k3_kaptan_evet', 'f5k'], ['k4_sozcu_evet', 'f5s'], ['k1_dilekce_imza', 'f5d'], ['', 'f5y']] },

    f5k: { set: 'ev', on: ['anne'], lines: [
      [N, 'Senin adın listede yok. En altta, el yazısıyla ayrı bir satır: “Kaptan adayı: {ad}. Listeden çıkar.”'],
      ['anne', 'Kaptan ne demek? Seni neden listeden çıkarıyorlar, ötekileri neden yazıyorlar?']],
      next: 'f5e' },
    f5s: { set: 'ev', on: ['anne'], lines: [
      [N, 'Sekizinci satırda senin adın var. Yanında iki not: “İskele sözcüsü. Cuma eylemi: yüz.”'],
      ['anne', 'Yüz ne demek? Senin yüzünü mü istiyorlar?']],
      next: 'f5e' },
    f5d: { set: 'ev', on: ['anne'], lines: [
      [N, 'On birinci satırda senin adın var. Yanında tek bir not: “Dilekçe imzalı.”'],
      ['anne', 'Bir kâğıda imza attın diye mi? Bizim zamanımızda imza atana aferin derlerdi.']],
      next: 'f5e' },
    f5y: { set: 'ev', on: ['anne'], lines: [
      [N, 'Senin adın listede yok. En altta kurşun kalemle bir soru işareti var, yanında senin baş harflerin.'],
      ['anne', 'Seni de yazmışlar ama karar verememişler. Bu iyi bir şey mi yavrum?']],
      next: 'f5e' },

    f5e: { set: 'ev', on: ['anne', 'cemo', 'nazmi', 'tuba'], lines: [
      [N, 'Akşam evde kalabalık oluyor. Cemo, Nazmi Usta ve Tuba geliyor. Nazmi Usta bir tencere çorba getirmiş, kapıda ayakkabılarını çıkarırken üç kere “Kolay gelsin” diyor.'],
      [N, 'Cemo kapıdan girerken sana uzun uzun bakıyor. “Dilan aradı, dershaneden” diyor. “Kim yatırdı, biliyorum.” Başka bir şey demiyor, omzunu sıkıyor.', 'dilan_ode'],
      [N, 'Tuba kavanozun yarısını bir zarfa koyup Cemo’nun cebine sokmuş. Cemo zarfı masaya bırakıyor, sonra yine cebine koyuyor.', 'dilan_kavanoz'],
      [N, 'Cemo yemekte iki kere balkona çıkıp telefonla konuşuyor. Her dönüşünde yüzü biraz daha çökmüş.', 'dilan_birak'],
      [N, 'Telefonun titriyor. Metrobüsteki teyzenin kızı yazmış: “Annem bankaya gitmedi. Savcı yine aradı, açmadık. Sağ olun.”', 'metro_konus'],
      [N, 'Metrobüsteki teyzenin alçına son bakışı aklına geliyor. Bankaya gitti mi, bilmiyorsun.', 'metro_alci'],
      [N, 'Metrobüsteki teyzenin “Kimseye söylemiyorum Savcı Bey” deyişi kulağından gitmiyor. Adını bile sormadın.', 'metro_sus'],
      [N, 'Cemo listeyi alıp uzun uzun okuyor. Kendi adının üstündeki çizgiye parmağıyla dokunuyor.']],
      next: 'f5b' },

    f5b: { set: 'ev', on: ['anne', 'cemo', 'nazmi', 'tuba'], lines: [
      ['cemo', 'Eylemi gelecek cumaya erteledik. Bandajlı Kapıcık her yerde. Beş yüz kişi gelecek diyorlar, bu kalabalığa bir hafta lazım.', 'k5_kaza_paylas'],
      ['cemo', 'Eylemi gelecek cumaya erteledik. Kaza yüzünden herkes korktu. Bir hafta toparlanırız.', 'k5_kaza_sus'],
      [N, 'Tuba ağzını açıyor, Nazmi Usta ona bakınca kapatıyor. Sonra yine açıyor: “Biberonlu motoru Kasımpaşa’da gördüm. Volkan’ın kapısının önünde.”'],
      [N, 'Cengiz bugün İstanbul’a gelmiş. Halasının yanında kalıyor, pazar akşamı Ankara’ya dönecek. Saadet Hanım ona “Kurye çocuk” diye seni anlatmış.', 'k2_savci_cengiz'],
      [N, 'Herkes gittikten sonra annen babanın sandalyesini masanın başına çekiyor. Babanın ölümünden beri bu sandalyeye kimse oturmadı.'],
      ['anne', 'Otur. Babanın yeri artık senin. Ama bana bir şey söyle. Sen ne istiyorsun? Benim için değil, baban için değil.'],
      [N, 'Annen gençken terzi olmak istemiş; bunu sana yıllar önce teyzen söylemişti. Mutfağın köşesindeki eski dikiş makinesinin üstünde hâlâ bir örtü duruyor.']],
      ipucu: 'Bu soruya bu gece verdiğin cevap kesin değil. Ama annen onu hatırlayacak.',
      choices: [
        { t: '“Okula dönmek istiyorum anne. Ama yolu da bırakmak istemiyorum.”', to: 'f6', set: 'okul_don', guven: { anne: +1 } },
        { t: '“Çalışmak istiyorum. Yolda iyiyim, inan.”', to: 'f6', set: 'okul_calis' },
        { t: '“Bilmiyorum anne. İlk defa bilmiyorum.”', to: 'f6', set: 'okul_bilmiyorum', guven: { anne: +1 } }] },

    f6: { set: 'apartman', mood: 'gece', lines: [
      ['anne', 'İkisi de olur. Ben de hem hasta baktım hem dikiş diktim bir zamanlar.', 'okul_don'],
      ['anne', 'Yolda iyisin. Bileğin hariç.', 'okul_calis'],
      [N, 'Annen başını sallıyor. “Bilmemek de bir cevap” diyor. “En dürüstü.”', 'okul_bilmiyorum'],
      [N, 'Gece biri buçuk. Kapı çalınıyor. Bir kere, sonra iki kere, sonra yine bir kere.'],
      [N, 'Delikten bakıyorsun. Merdivenin başında kırmızı ceketli biri oturuyor, kaskı kucağında. Volkan.']],
      sure: 8,
      ipucu: 'Bu saatte kapını çalan biri ya korkuyordur ya da korkutmaya gelmiştir.',
      choices: [
        { t: 'Kapıyı aç.', to: 'f7', set: 'kapi_ac' },
        { t: 'Kapının arkasından konuş.', to: 'f7', set: 'kapi_arka' },
        { t: 'Sessiz kal.', to: 'f7', set: 'kapi_sus', varsayilan: true }] },

    f7: { set: 'apartman', mood: 'gece', on: ['volkan'], lines: [
      [N, 'Kapıyı açınca Volkan ayağa kalkıyor. Gözleri kızarmış.', 'kapi_ac'],
      [N, 'Kapının arkasından “Ne istiyorsun abi?” diyorsun. Volkan sesini duyunca başını kaldırıyor.', 'kapi_arka'],
      [N, 'Sessiz kalıyorsun. Bir dakika sonra kapının altından bir telefon ekranının ışığı görünüyor. Volkan “Biliyorum içeridesin” diyor. Kapıyı açıyorsun.', 'kapi_sus'],
      ['volkan', 'Sen haklıydın galiba. O lahmacun gecesi söylediğin şey. Ben evrak taşıyorum, değil mi? Söyle bana evrak taşıyorum de.', 'k3_volkan_uyar'],
      [N, 'Volkan telefonunu uzatıyor. Ekranda bir Telegram kanalı, “VIP Özel Teslimat.” Son mesajda senin fotoğrafın var; banka şubesinin önünde, Saadet Hanım’ın koluna girmişsin.', 'k3_volkan_sus'],
      [N, 'Fotoğrafın altında yazıyor: “Bu kurye operasyonu bozuyor. Kimse yaklaşmasın. Adresini biliyoruz.”', 'k3_volkan_sus'],
      ['volkan', 'Bu sensin. Bunlar kim lan? Ben bunlara evrak taşıyorum sanıyordum.', 'k3_volkan_sus'],
      ['volkan', 'Esra’nın doğumuna bir ay var. Ben ne yapacağım şimdi?']],
      ipucu: 'Volkan’ı bu gece polise götürürsen zincir kopar, ama ucunu kaybedersin. İçeride kalırsa ucu elinde olur, Volkan da tehlikede.',
      choices: [
        { t: '“Montunu giy abi. Şimdi karakola gidiyoruz. İfade verirsen bu iş senin için biter.”', to: 'f8', set: 'k6_volkan_polis', guven: { cemo: +1 },
          buyuk: 'Volkan’ı bu gece polise götürdün. Kanal ondan bir daha haber alamayacak.' },
        { t: '“Kanaldan çıkma abi. Ne yazarlarsa bana göster. Bir sonraki işi biz öğrenelim.”', to: 'f8', set: 'k6_volkan_icerde',
          buyuk: 'Volkan kanalda kaldı, artık senin gözün. Bunun bir bedeli olabilir.' }] },

    f8: { set: 'sokak', mood: 'gece', son: true, on: ['volkan'], lines: [
      [N, 'Şişli Emniyeti’nin önünde Volkan bir sigara yakıyor, içmiyor. Nöbetçi memur ifadesini alırken sabah oluyor. Volkan telefonunu masaya bırakıyor, bir daha almıyor.', 'k6_volkan_polis'],
      [N, 'Çıkışta memur Volkan’a bir kâğıt uzatıyor: “Dolandırıcılık bürosu sizi pazartesi çağıracak. Hülya Komiser.”', 'k6_volkan_polis'],
      [N, 'Volkan telefonuna bakıp başını sallıyor. “Tamam” diyor. “Gözün olurum. Ama Esra bilmeyecek.” Merdivenleri inerken kanaldan yeni bir mesaj düşüyor; ekranı sana çeviriyor.', 'k6_volkan_icerde'],
      [N, 'Mesajda tek satır var: “Kurtuluş işi ertelendi. Yeni tarih gelecek hafta. Yeni bir eleman alıyoruz.”', 'k6_volkan_icerde'],
      [N, 'Sabah olurken Volkan motoruna biniyor. Siyah motoru değil, eski kırmızısını almış. “Biberonlu motoru kanal vermişti” diyor. “Geri verdim.”'],
      [N, 'Saadet Hanım’dan bir mesaj geliyor, yine büyük harflerle: “SAVCI BEY ARADI. OPERASYON BİR HAFTA ERTELENDİ DEDİ.”']],
      gelecek: 'Dolandırıcılar Saadet Hanım’dan vazgeçmedi. Yeni bir görevli arıyorlar.' }
  }
};
