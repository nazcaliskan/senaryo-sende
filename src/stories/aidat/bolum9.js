import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 9: "Kazandaki Kül"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: apartman (merdiven, gece), mahzen (kazan dairesi), resmi_daire (karakol, sabah), ev (akşam).
// KARAKTERLER: kaya, nalan, lal, remzi, ferruh, gulseren, ezgi.
// Okunan önceki bayraklar: gece_lal / gece_kaya2, delil_baston_ses, delil_klasor, delil_kamera, delil_fatura, delil_pipo, delil_anahtar,
//   merdiven_sus / merdiven_sor / merdiven_kayit, remzi_sus, oy_lal / oy_sen / oy_ferruh, lal_yakin, kaya_flort.
// Bu bölümün bayrakları:
//   kazan_nalan / kazan_yalniz / kazan_kaya       gece ikide kazan dairesi
//   kul_al / kul_selim / kul_kayit                 kazanın başında ilk hamle (kul_al: delil yanik_fatura)
//   selim_tut / selim_birak                        Selim'i
//   plan_toplanti / plan_karakol                   son yüzleşme nerede olsun
//   son_lal / son_kaya / son_kendin                son geceden önce

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 9 · Kazandaki Kül', on: [], lines: [
      [N, 'Gece iki. Merdivenin başındasın. Terlikler, pijama, telefonun feneri. Merdiven karanlık. Işık düğmesi parmağının altında. Basmıyorsun.'],
      [N, 'Aşağıdan bir ses. Metal bir kapak açılıyor, kapanıyor. Kazanın kapağı. Sonra bir hışırtı. Kâğıt. Bir sayfa çevrilir gibi değil, bir sayfa koparılır gibi.'],
      [N, 'Yanık kokusu merdiven boşluğunu dolduruyor. Kalın, kuru, burnu yakan. Ağustosta bir apartmanın kazanı yakılmış. Biri bir şeyleri kül ediyor.'],
      [N, 'Telefonunda Komiser’in numarası. Aradığında yirmi dakikada gelir, belki on beş. Ama küllük yirmi dakikada temizlenir.'],
      [N, 'Kaya birinci katta, kapı zili kamerasının başında. Bir mesajla yanına iner. İki kişi bir kişiden iyidir. Ama iki kişi daha çok ses çıkarır.'],
      [N, 'Ya da tek başına inersin. Şimdi. Sessizce. Ne bulacağını bilmeden.']],
      ipucu: 'Kazan dairesinde biri bir delili yakıyor. Ne zaman ve kiminle ineceğin, küllükten ne kurtarabileceğini belirler.',
      choices: [
        { t: 'Komiser’i ara. Merdivenin başında bekle, kim çıkarsa gör.', to: 'i0b', set: 'kazan_nalan', guven: { nalan: +1 } },
        { t: 'Tek başına in. Feneri kapat.', to: 'i0b', set: 'kazan_yalniz' },
        { t: 'Kaya’ya yaz: “Bodrum. Şimdi.” Birlikte inin.', to: 'i0b', set: 'kazan_kaya', guven: { kaya: +1 } }] },

    i0b: { set: 'mahzen', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Komiser’i arıyorsun. İkinci çalışta açıyor. Sesi uykulu, sonra bir saniyede uyanık. “Kazan mı? Hiçbir yere inme. On beş dakika.” Merdivenin başında, karanlıkta bekliyorsun. Aşağıdan sesler. Kâğıt. Kapak. Bir küfür, boğuk.', 'kazan_nalan'],
      [N, 'On iki dakika sonra bodrumda bir kapı açılıyor. Biri hızla merdivenden çıkıyor. Senin katına değil, lobiye. Kapüşonlu. Apartmanın ana kapısı açılıyor, kapanıyor. Gitti. Bir dakika sonra sokakta siren. Komiser geliyor.', 'kazan_nalan'],
      [N, 'Feneri kapatıyorsun. Merdivenden iniyorsun, duvara yaslanarak. Bodrum kat. Remzi Efendi’nin kapısı kapalı. Sığınağın kapısı mühürlü. Kazan dairesinin kapısı aralık. İçeriden turuncu bir ışık.', 'kazan_yalniz'],
      [N, 'Kaya yirmi saniyede kapının önünde. Kapüşonlu, terlikli, elinde telefonu. İkiniz merdivenden iniyorsunuz. Kaya önde, sen arkada. Bir basamak gıcırdıyor. İkiniz duruyorsunuz. Aşağıdaki ses de duruyor. Sonra devam ediyor.', 'kazan_kaya'],
      [N, 'Kazan dairesi. Küçük, beton, alçak tavanlı. Ortada eski, kocaman, siyah bir kazan. Kapağı açık. İçinde ateş. Turuncu, titrek. Yerde kâğıtlar. Bir klasörün yırtılmış sayfaları. Bir klasörün kendisi, boş, sırtında bir etiket: “Asansör Bakım 2019-2024.”', '!kazan_nalan'],
      [N, 'Ve kazanın önünde, sırtı kapıya dönük, biri. Kapüşonlu. Bir sayfayı yırtıp ateşe atıyor. Sonra bir sayfa daha. Hızlı, panik içinde.', '!kazan_nalan'],
      [N, 'Kapı gıcırdıyor. Kapüşonlu dönüyor. Ateşin ışığında bir yüz. Otuzlarında, jöleli saç, ter içinde. Selim Aksoy.', '!kazan_nalan'],
      [N, 'Komiser Nalan kazan dairesine dalıyor, iki memurla. Kazanın kapağı açık, içinde ateş sönmek üzere. Yerde yırtık kâğıtlar. Boş bir klasör, sırtında “Asansör Bakım 2019-2024.” Komiser eldivenlerini takıyor, küllüğü çekiyor.', 'kazan_nalan'],
      [N, 'Küllükte kül. Gri, siyah, kıvrılmış kâğıt parçaları. Ve bir köşede, yanmamış, kenarı kahverengileşmiş bir kâğıt parçası. Bir faturanın alt yarısı.', 'kazan_nalan']],
      route: [['kazan_nalan', 'i1n'], ['', 'i1']] },

    i1n: { set: 'mahzen', mood: 'gece', on: ['nalan'], delil: 'yanik_fatura', lines: [
      [N, 'Komiser kâğıdı cımbızla kaldırıyor. Fenerinin ışığında. Yükselen Asansör Limited Şirketi. Tarih: Mart 2022. Açıklama: Aylık bakım. Tutar: altı bin lira. Ve altında, mavi mürekkeple, eğik, düzgün bir el yazısı: “Denetlendi. F.”'],
      ['nalan', 'Yarım yanmış. Ama imza yanmamış. Biri aceleyle yakmış, küllüğü kontrol etmemiş. Bu bir hata. Hâkimler bu hatayı yapmaz. Damatlar yapar.'],
      [N, 'Komiser kâğıdı bir poşete koyuyor. Mühürlüyor. Sana dönüyor.'],
      ['nalan', 'Kaçan kim? Gördün mü?'],
      [N, 'Kaya’nın kamerası görmüş olmalı. Lobiden, ana kapıdan çıkan biri. Kapüşonlu, genç, hızlı. Kaya’ya yazıyorsun. Kaya bir dakikada bir kare gönderiyor. Yüz yarım ama yeter. Selim.'],
      ['nalan', 'Selim. Damat. Kazan dairesinin anahtarını nereden buldu? Remzi’nin panosundan. Perşembe de buradaydı. Bu gece işi bitirmeye gelmiş. Yarın tapudan önce.'],
      [N, 'Komiser telefonla savcıyı arıyor. Gece ikide. Savcı açıyor. Komiser kısa konuşuyor: yanmış fatura, imza, damat, kaçış. Telefonu kapatıyor.'],
      ['nalan', 'Selim için yakalama kararı çıkacak. Ferruh Bey için yurt dışı çıkış yasağı. Tapu yarın olmaz. Ama Ferruh Bey hâlâ “sığınağa hiç inmedim” diyor. Bir fatura dolandırıcılığı gösterir. Bir cinayeti değil.']],
      next: 'i2' },

    i1: { set: 'mahzen', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Selim seni görüyor. Bir an donuyor. Elindeki sayfa ateşin kenarında, kıvrılmaya başlamış.', 'kazan_yalniz'],
      [N, 'Selim ikinizi görüyor. Bir an donuyor. Kaya kapının önünde, kollarını açmış, kapıyı kapatmış. Selim’in elindeki sayfa ateşin kenarında kıvrılıyor.', 'kazan_kaya'],
      ['ferruh', 'Selim! Selim, neredesin?'],
      [N, 'Yukarıdan bir ses. Merdivenden. Yaşlı, boğuk, nefes nefese. Ferruh Bey. Bastonsuz. Merdivenden iniyor, duvara tutunarak, yavaş yavaş. Damadını arıyor.'],
      [N, 'Selim panikliyor. Sayfayı ateşe atıyor. Küllüğe bir şey düşüyor, ateşin altından, yarım yanmış bir kâğıt parçası. Selim fark etmiyor. Kapıya, sana doğru bir adım atıyor.'],
      [N, 'Üç şey birden oluyor. Selim kaçmaya çalışıyor. Küllükte yarım yanmış bir kâğıt, ateşin hemen altında, kenarları tutuşmak üzere. Ve telefonun cebinde, kayıt tuşu bir dokunuş uzakta.']],
      ipucu: 'Bir saniyen var. Bir delili kurtar, bir şüpheliyi durdur ya da bir anı kaydet. Üçünü birden yapamazsın.',
      choices: [
        { t: 'Küllüğe atıl. Yarım yanmış kâğıdı ateşin altından çek.', to: 'i1b', set: 'kul_al', delil: 'yanik_fatura', guven: { nalan: +1 } },
        { t: 'Selim’in önüne geç. Kapıyı kapat.', to: 'i1b', set: 'kul_selim' },
        { t: 'Kaydı başlat. “Selim Bey, kayınpederiniz geliyor. Ona ne söyleyeceksiniz?”', to: 'i1b', set: 'kul_kayit' }] },

    i1b: { set: 'mahzen', mood: 'gece', on: ['ferruh', 'kaya'], lines: [
      [N, 'Küllüğe atılıyorsun. Ateşin sıcaklığı yüzüne vuruyor. Parmakların kâğıdın kenarına değiyor, yanıyor. Çekiyorsun. Kâğıt elinde. Kenarları kömür, ortası sağlam. Bir faturanın alt yarısı.', 'kul_al'],
      [N, 'Yükselen Asansör Limited Şirketi. Mart 2022. Aylık bakım. Altı bin lira. Ve altında, mavi mürekkeple: “Denetlendi. F.” Parmakların yanıyor. Kâğıdı bırakmıyorsun.', 'kul_al'],
      [N, 'Selim yanından geçip kapıya koşuyor. Kaya’nın yanından da, ya da sen tek başınaysan hiç kimseden. Merdivene. Ama merdivende biri var.', 'kul_al'],
      [N, 'Selim’in önüne geçiyorsun. Kapıyı arkandan kapatıyorsun. Selim duruyor. İri biri değil. Bir masa başı adamı. Bir sigortacı, bir şirket sahibi. Kavga etmeyi bilmiyor. Ellerini kaldırıyor.', 'kul_selim'],
      [N, 'Ama arkanda ateş. Küllükteki kâğıt tutuşuyor. Bir alev, kısa, sarı. Kâğıt kıvrılıyor, kararıyor. Kül oluyor. Sen Selim’i tuttun. Kâğıdı kaybettin.', 'kul_selim'],
      [N, 'Kaydı başlatıyorsun. Soruyu soruyorsun. Selim donuyor. Yukarıdan kayınpederinin sesi. “Selim!” Selim’in yüzü çöküyor.', 'kul_kayit'],
      ['kaya', 'Söyle Selim Bey. Kayınpederin geliyor. Bu gece bitecek bu.', 'kazan_kaya'],
      [N, 'Selim kazana yaslanıyor, sıcaklığa aldırmadan. Ellerini yüzüne kapatıyor. Konuşmaya başlıyor, hıçkırıklar arasında.', 'kul_kayit'],
      ['kaya', 'Selim Bey, bir yere gitmiyorsunuz.', 'kazan_kaya'],
      [N, 'Ferruh Bey kazan dairesinin kapısında beliriyor. Duvara tutunmuş. Pijamalı. İlk defa takım elbisesiz. Ateşin ışığında yüzü turuncu, yaşlı, buruşuk. Damadına bakıyor. Sana bakıyor. Ateşe bakıyor.'],
      ['ferruh', 'Selim. Ne yapıyorsun? Sana bunları yakma demedim mi? Bırak dedim. Bırak bunları.'],
      [N, 'Selim ağlıyor. Konuşuyor. Bir dolandırıcılık itirafı, dört yüz bin lira, yarısı ona yarısı kayınpederine, “emekli maaşı yetmiyor” diye. Sonra durup kayınpederine bakıyor.'],
      [N, 'Selim anlatıyor: salı gecesi saat on ikide Ferruh Bey onu aramış. Ağlıyormuş. “Necdet düştü” demiş. “Klasör bende. Gel al.” Selim perşembe gelip almış, yakmak için. Bitirememiş. Bu gece bitirmeye gelmiş.'],
      [N, 'Ferruh Bey kapının çerçevesinde. Damadını dinliyor. Kıpırdamıyor. Sonra yavaşça yere çöküyor. Kapının eşiğine. Yetmiş beş yaşında bir adam, bir kazan dairesinin beton eşiğinde.']],
      next: 'i1c' },

    i1c: { set: 'mahzen', mood: 'gece', on: ['ferruh'], lines: [
      ['ferruh', 'Necdet düştü. Düştü. Ben itmedim. Klasörü istedim. Vermedi. Altı yıl, dedi. Altı yıl imzaladın. Ben de dedim, sen beni bilirsin Necdet. Kırk yıl. Sen beni bilirsin.'],
      ['ferruh', 'Klasörü kaptım. Elinden. Çektim. O da çekti. Sonra... sonra klasör onun başına geldi. Ben vurmadım. Klasör geldi. O sendeledi. Merdiven. On dört basamak.'],
      [N, 'Ferruh Bey anlatırken sesi bir hâkimin sesi değil. Bir sanığın sesi. Kendi kendini savunan, cümleleri kendi kendine düzelten. “Vurmadım. Klasör geldi.”'],
      ['ferruh', 'Sonra ampulü gevşettim. Karanlık olsun diye. Kaza gibi olsun diye. Klasörü aldım. Merdivenden çıktım. Işığı yakmadım. Bastonum tıkırdıyordu. Hiç bu kadar yüksek tıkırdamamıştı.'],
      [N, 'Ampul. Gevşetilmiş. Senin sandalyeye çıkıp sıkıştırdığın, ya da Remzi Efendi’nin yarım turda söktüğü ampul. Ferruh Bey şimdi kendi ağzıyla söylüyor.'],
      [N, 'Merdivenden ayak sesleri. Hızlı. Siren sesi sokakta. Komiser Nalan geliyor. Kaya aramış ya da sen aramıştın, ya da Gülseren Hanım dürbünüyle dumanı görüp aramış.'],
      [N, 'Ferruh Bey sana bakıyor. Eşikte. Gözleri yaşlı. Ama hâlâ bir hâkimin bakışı. Bir şey biliyor.'],
      ['ferruh', 'Bunu bir kazan dairesinde, gece ikide, bir yaşlı adamın ağzından duydunuz. Ben yarın avukatımla başka bir şey söylerim. “Şok”. “Yorgunluk.” “Baskı.” Bir mahkeme bunu dinlemez. Delil ister. Bunu bilirsiniz artık.'],
      [N, 'Komiser kapıda beliriyor. Fenerini Ferruh Bey’in yüzüne tutuyor. Sonra Selim’e. Sonra sana. Sonra yerdeki küllere.']],
      ipucu: 'Selim kaçmaya çalışıyor, Ferruh bir itiraf etti ve Komiser kapıda. Selim’i nasıl teslim ettiğin, Komiser’in yarın elinde ne tutacağını belirler.',
      choices: [
        { t: '“Komiserim, Selim Bey her şeyi anlattı. Klasörü yaktı. Kayınpederi de anlattı. Hepsini duydum.”', to: 'i2', set: 'selim_tut', guven: { nalan: +1 } },
        { t: 'Bir şey söyleme. Komiser kendi görsün. Sen yalnızca kenara çekil.', to: 'i2', set: 'selim_birak' }] },

    i2: { set: 'resmi_daire', mood: 'safak', on: ['nalan'], lines: [
      [N, 'Sabah yedi. Karakol. Hiç uyumadın. Parmakların sargılı, küllüğe uzandığın için.', 'kul_al'],
      [N, 'Sabah yedi. Karakol. Hiç uyumadın. Gözlerin kum dolu.', '!kul_al'],
      [N, 'Komiser Nalan karşında. Bir gecede on yaş yaşlanmış. Sakız yok. Paket bitmiş. Bir bardak çay, üçüncüsü.'],
      ['nalan', 'Selim her şeyi anlattı. Avukatı gelmeden. Ağlayarak. Dolandırıcılık, klasör, kazan. Bir de salı gecesi kayınpederinin telefonu. “Necdet düştü.” Bunu bir avukat sonradan değiştirse de, saat on ikide yapılan bir telefon kaydı var. Operatörden aldık.'],
      ['nalan', 'Ferruh Bey avukatını bekliyor. Kazan dairesinde söylediklerini “şok” diye geri alacak. Biliyorum. Otuz bir yıl hâkimlik. Ama bastonun ucunda bir şey bulundu. Laboratuvar sabah aradı. Pirinç ucun içinde, gevşek vidanın etrafında, sığınağın beton tozu. Ve bir parça mavi iplik. Necdet Bey’in ceketinden.'],
      [N, 'Mavi iplik. Necdet Bey’in ceketi lacivertti. Cebinde üç kalem vardı.'],
      ['nalan', 'Remzi Efendi serbest. Bu sabah çıkardım. Kasketiyle. Çayını bile içmedi, apartmana koştu. Kedileri beslemeye, Gülseren Hanım’ın yerine. Gülseren Hanım dün gece dürbünle dumanı görüp 155’i aramış, biliyor musun? Yetmiş bir yaşında.'],
      [N, 'Komiser çayını bitiriyor. Sana bakıyor. Bir şey soracak.'],
      ['nalan', 'Ferruh Bey bir şey istedi. Avukatı aracılığıyla. Bu akşam altıda, Lale Apartmanı’nın lobisinde, olağanüstü kat malikleri kurulu. Son kez. “Komşularıma bir açıklama borçluyum” diyor. Bir hâkim, kendi son duruşmasını kendi kurmak istiyor.'],
      ['nalan', 'Savcı buna izin verirse, ben de orada olurum. Sen de olursun. Bütün deliller masada olur. Ya da ben bunu reddederim, Ferruh Bey’i karakolda sorgularım, avukatıyla, kapalı kapılar ardında.']],
      ipucu: 'Son yüzleşme bir lobide mi olacak, bir karakol odasında mı? Komşular tanık olursa her şey açılır; ama bir hâkim kalabalığı da iyi kullanır.',
      choices: [
        { t: '“Lobide olsun. Necdet Bey son sözünü o lobide söyledi. Ferruh Bey de orada söylesin.”', to: 'i2b', set: 'plan_toplanti', guven: { lal: +1, gulseren: +1 } },
        { t: '“Karakolda olsun. Bir hâkime sahne vermeyelim.”', to: 'i2b', set: 'plan_karakol', guven: { nalan: +1 } }] },

    i2b: { set: 'resmi_daire', mood: 'safak', on: ['nalan'], lines: [
      [N, 'Komiser bir süre düşünüyor. Sonra başını sallıyor. “Peki” diyor. “Lobide. Ama ben yönetirim. Ferruh Bey değil. Zil bende.”', 'plan_toplanti'],
      [N, 'Komiser başını sallıyor. “Akıllıca” diyor. Sonra omuz silkiyor. “Ama savcı izin verdi bile. Ferruh Bey avukatıyla savcıyı aramış, gece. Lobide olacak. Ben de olacağım. Sen de. Elimizden gelen bu.”', 'plan_karakol'],
      ['nalan', 'Akşam altıda. Bütün delilleri getir. Ne varsa. Hangisini, hangi sırayla, kime göstereceğine sen karar vereceksin. Ben hukuku konuşurum, sen sesleri. Bir de... bir de dikkatli ol. Bir hâkim son duruşmasında her şeyi yapar.'],
      [N, 'Karakoldan çıkıyorsun. Moda, pazartesi sabahı. Güneş. Simitçi. Bir köpek. Herkes yaşıyor. Bir hafta önce bir apartmana taşındın. Bugün akşam altıda o apartmanın lobisinde bir hâkimi yargılayacaksın.']],
      next: 'i2c' },

    i2c: { set: 'apartman', mood: 'safak', on: ['remzi', 'gulseren'], lines: [
      [N, 'Apartmanın önü. Remzi Efendi bahçe kapısının önünde. Elinde bir poşet kedi maması, öbür elinde bir hortum. Bahçeyi suluyor. Sabahın sekizinde. Karakoldan çıkalı bir saat olmuş, ilk işi bahçeyi sulamak.', 'remzi_sus'],
      [N, 'Apartmanın önü. Remzi Efendi bahçe kapısının önünde. Elinde bir poşet kedi maması, öbür elinde bir hortum. Bahçeyi suluyor. Gece kazan dairesinin önünde bekleyen polislere çay taşımış, sabaha kadar.', '!remzi_sus'],
      [N, 'Seni görünce hortumu bırakıyor. Su toprağa akıyor, kimse kapatmıyor. Remzi Efendi kasketini çıkarıyor, iki eliyle tutuyor.'],
      ['remzi', 'Yirmi iki yıl. Bu bahçeyi yirmi iki yıl suladım. Necdet Bey her sabah pencereden bakardı, “Remzi, çamlara az ver, kökleri çürür” derdi. Bu sabah sularken pencereye baktım. Kimse yoktu.'],
      [N, 'Gülseren Hanım giriş katının penceresinden sesleniyor. Dürbünü boynunda. “Remzi! Hortumu kapat! Kedileri boğacaksın!” Remzi Efendi hortumu kapatıyor. Gülseren Hanım pencereden sana bakıyor.'],
      ['gulseren', 'Dün gece dumanı ben gördüm. Dürbünle. Gece ikide. Uyuyamıyordum, kediler huzursuzdu. 155’i aradım. İlk defa. Yetmiş bir yaşında ilk defa polis aradım. Telefondaki çocuk “teyzeciğim sakin olun” dedi. Ben de “sen sakin ol, kazan yanıyor” dedim.'],
      [N, 'Gülseren Hanım gülüyor. Sonra ciddileşiyor. Pencereden eğiliyor, sesini alçaltıyor.'],
      ['gulseren', 'Akşam toplantıya geleceğim. Ön sıraya oturacağım. Necdet’in kedisini de getireceğim. Bir kedi bir katile bakarsa katil bilir. Hayvanlar bilir. Necdet de bilirdi.'],
      [N, 'Remzi Efendi hortumu sararken bir şey hatırlıyor. Cebinden bir anahtar çıkarıyor. Kazan dairesinin anahtarı. Soldan ikinci çiviye asmak için. “Bu sefer kilitli bir kutuya koyacağım” diyor. “Yirmi iki yıl çiviye astım. Bundan sonra kutu.”']],
      next: 'i3' },

    i3: { set: 'ev', mood: 'gece', on: ['lal', 'kaya', 'remzi'], lines: [
      [N, 'Öğleden sonra. Dairende. Masada her şey. Bir hafta. Bir apartman. Bir zincir.'],
      [N, 'Remzi Efendi kapıyı çalıyor. Elinde bir tepsi çay. Kasketi yerinde. Gözleri yaşlı. Bir şey söylemiyor. Çayı masaya bırakıyor, eğilip elini öpmeye çalışıyor. Sen elini çekiyorsun. Remzi Efendi gülüyor. “Kapıcı da teşekkür eder” diyor. “Yirmi iki yılda ilk defa ben teşekkür ediyorum.”'],
      [N, 'Lal geliyor. Dedesinin zili koltuğunun altında. Bir de siyah bir elbise. Akşam için. Yas elbisesi. Ya da bir mahkeme elbisesi.'],
      [N, 'Kaya geliyor. Kapı zili kamerasının bütün kayıtları bir bellekte. Bir de kravat. Hayatında ilk defa kravat takmış. Yamuk. Lal düzeltiyor.'],
      [N, 'Masada bir liste yapıyorsun. Necdet Bey gibi. Satır satır. Bir deftere.'],
      [N, 'Bir ampul. Gevşetilmiş.', 'delil_ampul'],
      [N, 'Bir boş raf. Bir klasör genişliğinde.', 'delil_klasor'],
      [N, 'Bir sesli mesaj. On biri otuz sekiz. “Klasörü alacağım.” Arkada iki tık.', 'delil_sesli_mesaj'],
      [N, 'Bir kapı zili kaydı. On biri elli iki. Bir klasör, bir baston.', 'delil_kamera'],
      [N, 'Bir ses analizi. Çift tık. On bir milisaniye. Pirinç uç.', 'delil_baston_ses'],
      [N, 'Bir zimmet defteri. İkinci anahtar. Ferruh. 2019.', 'delil_anahtar'],
      [N, 'Bir şirket. Bir damat. Yükselen Asansör. Selim Aksoy.', 'delil_fatura'],
      [N, 'Bir yarım yanmış fatura. “Denetlendi. F.”', 'delil_yanik_fatura'],
      [N, 'Bir kırık ağızlık. Bir yeni pipo. Çarşamba sabahı dokuz.', 'delil_pipo'],
      [N, 'Bir toplantı kaydı. Denetim kurulu başkanı Ferruh. “İmzası olan herkes hesap verecek.”', 'delil_tutanak'],
      [N, 'Liste bitiyor. Bazı satırlar boş. Bazı halkalar eksik. Ama bir zincir. Lal bakıyor. Kaya bakıyor. İkisi de sana bakıyor.'],
      [N, 'Akşam altıya üç saat var. Bu üç saati nasıl geçireceksin?']],
      ipucu: 'Son yüzleşmeden önce kimin yanında olacağın, yarın sabah kimin yanında uyanacağını belirleyebilir.',
      choices: [
        { t: 'Lal’le balkona çık. Dedesinden konuşun.', to: 'i3b', set: 'son_lal', guven: { lal: +1 } },
        { t: 'Kaya’nın kravatını bir daha düzelt. Biraz uzun sürsün.', to: 'i3b', set: 'son_kaya', guven: { kaya: +1 } },
        { t: 'Kulaklığı tak. Herkesi kibarca çıkar. Delillerle yalnız kal.', to: 'i3b', set: 'son_kendin', guven: { nalan: +1 } }] },

    i3b: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], son: true, lines: [
      [N, 'Balkon. Lal yanında. Moda’nın çatıları. Lal dedesinin zilini dizine koymuş. “Bu zil” diyor. “Babaannem almış dedeme. Yöneticiliğinin ilk yılında. ‘Herkes susmuyor, sen de zile bas’ demiş.” Gülüyor. Sonra başını omzuna koyuyor. “Bu akşam bitince” diyor. “Bir pazar kahvaltısına gidelim mi? Kafeye. Para üstünü iki kere sayarım.”', 'son_lal'],
      [N, 'Kaya’nın kravatını düzeltiyorsun. Kaya kıpırdamıyor. Gözleri seninkilerde. “Bu kravatı teyzemin kocası bırakmış” diyor. “Hiç takmadım. Bugün taktım. Bir mahkemeye gidiyormuş gibi. Senin için.” Kravat düzgün. Ama elini çekmiyorsun. O da çekilmiyor.', 'son_kaya'],
      [N, 'Kulaklığı takıyorsun. Lal ve Kaya anlıyor, kapıdan çıkıyorlar. Yalnızsın. Ses programı. Necdet Bey’in mesajı. Kırk iki saniye. Bir kere daha dinliyorsun. “Şahit ol.” Şahit olacaksın.', 'son_kendin'],
      [N, 'Saat beş buçuk. Telefonun titriyor. Apartman grubu. Ferruh Bey son bir mesaj atmış.'],
      [N, 'Ferruh Bey yazmış: “Olağanüstü Kat Malikleri Kurulu. Bugün 18.00. Lobi. Gündem: 1. Yöneticinin açıklaması. 2. Diğer. Katılmayan, alınan kararları kabul etmiş sayılır. F.”'],
      [N, '“Diğer.” Necdet Bey’in son toplantısının beşinci maddesi gibi. Bir hâkim, kendi son duruşmasının gündemine aynı kelimeyi koymuş.'],
      [N, 'Merdivenden aşağı iniyorsun. Her sahanlıkta bir kapı açılıyor. Gülseren Hanım, bastonu sessiz. Burak ve Ezgi, el ele. Remzi Efendi, çay tepsisiyle. Kaya, kravatlı. Lal, zil koltuğunun altında. Bütün apartman lobiye iniyor.'],
      [N, 'Ve en üstte, beşinci kattan, bir kapı açılıyor. Bastonsuz, yavaş, ağır ayak sesleri. Avukatının koluna girmiş. Ferruh Bey. Son kez lobiye iniyor.']],
      gelecek: 'Final: son olağanüstü toplantı. Kim ödedi, kim ödemedi, kim kimi bilir; ve kırmızı dairenin içine hangi ismi yazacağına sen karar vereceksin.' }
  }
};
