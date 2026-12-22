import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 10 (final): "Kim Ödemedi?"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: apartman (lobi, son toplantı); sonlar: apartman, kafe, resmi_daire, iskele.
// KARAKTERLER: nalan, ferruh, gulseren, remzi, burak, ezgi, kaya, lal.
// Okunan önceki bayraklar: bütün deliller (delil_*), oy_sen, plan_toplanti / plan_karakol, selim_tut, kul_kayit, merdiven_kayit.
// Bu bölümün bayrakları: suc_ferruh / suc_remzi / suc_burak / suc_selim (suçlama), son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j_a',
  nodes: {
    j_a: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 10 · Kim Ödemedi?', on: ['hulusi', 'gulseren', 'remzi'], lines: [
      [N, 'Saat altıya on var. Lobi doluyor. Hulusi ofisinden sandalye getirmiş, deri, tekerlekli, “Hulusi Emlak” yazılı. Plastik sandalyelerin arasında üç tane. “Önemli misafirler için” diyor. Kimse oturmuyor. Hulusi kendisi oturuyor.'],
      [N, 'Gülseren Hanım ön sırada. Kucağında Necdet adlı sarı kedi. Yanında, sandalyenin altında, papyonlu Hâkim. Lal arka tarafta, Faiz’in kafesi dizinde. Faiz sessiz. Bir kalabalıkta papağanlar susar. Sonra bağırır.'],
      [N, 'Remzi Efendi kapının yanında. Çay tepsisi. Bu sefer dağıtıyor. Herkese. Ferruh Bey’in boş sandalyesinin önüne de bir bardak koyuyor. İki şekerli. Kırk yıldır Ferruh Bey çayını iki şekerle içer. Remzi Efendi bunu unutmamış.'],
      ['hulusi', 'Remzi Efendi, Ferruh Bey’e çay mı koydun? Bu akşam?'],
      ['remzi', 'Çay her toplantıda dağıtılır Hulusi Bey. Toplantı toplantıdır. Herkese.'],
      [N, 'Lobinin kapısı açılıyor. Biri giriyor. Ellilerinde bir kadın, elinde bir kutu, kutuda kurabiye. Senin annen. Eskişehir’den. Kimseye haber vermeden. Sabah haberleri görmüş, öğleden sonra otobüse binmiş.'],
      [N, 'Annen lobiye bakıyor. Plastik sandalyeler, kediler, bir papağan, polisler. Sonra seni görüyor. Bir şey diyecek. Diyemiyor. Kurabiye kutusunu Remzi Efendi’nin tepsisinin yanına koyuyor. “Herkes için” diyor.'],
      [N, 'Gülseren Hanım annene bir sandalye gösteriyor, yanındaki. Annen oturuyor. Türkan annenin kucağına geçiyor, kendiliğinden. Kraliçe yeni tebaasını seçmiş. Annen kedilerden korkar. Ama oturuyor. Kediyi okşuyor. Gülseren Hanım’a bakıyor.'],
      ['gulseren', 'Sizin evlat iyi kulaklı. Bütün apartmanı dinledi. Bir haftada kırk yılımı öğrendi.'],
      [N, 'Annen sana bakıyor, lobinin öbür ucundan. Gözlerinde bir şey. Gurur mu, korku mu, “aidatını ödedin mi” mi, belli değil. Belki üçü birden. Bir anne bakışı.']],
      next: 'j_b' },

    j_b: { set: 'apartman', mood: 'gece', on: ['ferruh', 'kaya'], lines: [
      [N, 'Saat altıya beş var. Kaya geliyor. Kravatlı. Kravatı yamuk. Teyzesi telefonunda, görüntülü, ekran Kaya’nın göğüs cebinden yukarı bakıyor. “Kaya, kravatını düzelt” diyor teyze, cepten.'],
      [N, 'Burak ve Ezgi geliyor. Burak’ın takımı dar. Ezgi’nin elinde bir dosya. Komiser Nalan geliyor, savcı yardımcısıyla. Savcı yardımcısı Hâkim’i görüyor, geçen pazarki keşiften tanıyor, bir adım geri atıyor.'],
      [N, 'Sonra merdivende bir ses. Herkes susuyor. Ayak sesleri. Bastonsuz. Ağır. İki kişi. Ferruh Bey ve avukatı. Bir de arkalarında üçüncü biri, topuklu. Defne. Babasının kolunda değil. Bir adım arkasında.'],
      [N, 'Ferruh Bey lobiye giriyor. Herkese bakıyor. Hulusi’nin deri sandalyesine. Remzi Efendi’nin koyduğu çaya. Gülseren Hanım’a. Papyonlu kediye. Bir an papyona bakıyor. Bir şey diyecek. Demiyor.'],
      [N, 'Ferruh Bey çayın önündeki sandalyeye oturuyor. Çaya bakıyor. İki şekerli. Kırk yıldır. Bardağı alıyor. Bir yudum içiyor. Remzi Efendi’ye bakıyor. Remzi Efendi başını eğiyor.'],
      ['ferruh', 'Teşekkür ederim Remzi Efendi.'],
      [N, 'Kırk yılda ilk defa. Remzi Efendi’nin yüzünde bir şey kıpırdıyor. Bir şey söylemiyor. Tepsisini alıp kapının yanına dönüyor.'],
      [N, 'Defne arka sırada, Lal’in yanına oturuyor. Lal ona bakıyor. Defne Lal’e bakıyor. İki torun değil, bir torun ve bir kız. İkisi de bir adamı kaybetti bu hafta. Biri ölümle, biri başka bir şeyle. Faiz kafesinde kıpırdıyor. Lal kafese bir örtü örtüyor.'],
      [N, 'Saat altı. Komiser Nalan masanın arkasına geçiyor. Necdet Bey’in zili önünde. Elini zile uzatıyor.']],
      next: 'j0' },

    j0: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh'], lines: [
      [N, 'Saat altı. Lale Apartmanı’nın lobisi. Plastik sandalyeler iki sıra. Masanın arkasında Komiser Nalan. Önünde Necdet Bey’in zili. Komiser zile bir kere basıyor. Ding. Lobi susuyor.'],
      [N, 'Bütün apartman burada. Gülseren Hanım ön sırada, kucağında bir kedi, Necdet adlı sarı kedi. Bu sefer içeri almış. “O da kat maliki sayılır” diyor. Remzi Efendi kapının yanında, kasketi başında. Burak ve Ezgi el ele. Kaya kravatlı. Lal siyahlar içinde, ikinci sırada.'],
      [N, 'Ve ön sıranın en ucunda Ferruh Bey. Avukatı yanında. Bastonsuz. Takım elbiseli, papyonlu, ama papyon biraz yamuk. Kimse düzeltmemiş. Bir hafta önce bu lobide “usule aykırı” diye bağıran adam.'],
      ['nalan', 'Bu bir mahkeme değil. Bir kat malikleri kurulu. Ama savcılığın bilgisi dahilinde. Yönetici Ferruh Bey bir açıklama yapmak istedi. Buyurun.', '!oy_sen'],
      ['nalan', 'Bu bir mahkeme değil. Bir kat malikleri kurulu. Ama savcılığın bilgisi dahilinde. Ferruh Bey bir açıklama yapmak istedi. Yönetici olarak yedi numaranın izniyle. Buyurun.', 'oy_sen'],
      [N, 'Ferruh Bey ayağa kalkıyor. Avukatının koluna tutunarak. Lobiye dönüyor. Bir hâkim, son kez bir salona dönüyor.'],
      ['ferruh', 'Komşularım. Kırk yıl bu apartmanda yaşadım. Necdet’le birlikte kurduk. Altı yıl denetim kurulu başkanlığı yaptım. Faturaları imzaladım. Kontrol etmeden. Damadıma güvendim. Bu bir hata. Ben bu hatanın bedelini ödeyeceğim. Yöneticilikten istifa ediyorum.'],
      ['ferruh', 'Ama Necdet’in ölümü bir kazadır. O gece merdivendeydim, evet. Uyuyamadım. Bahçe kapısını kontrol ettim. Bir gazeteyle. Necdet’i görmedim. Sığınağa inmedim. Kazan dairesinde söylediklerim bir yaşlı adamın şokuydu, damadını yakalanırken gören bir babanın panikliğiydi.'],
      ['ferruh', 'O gece sığınakta biri vardı. Bunu herkes biliyor. Burak Bey oradaydı, kendisi söyledi. Remzi Efendi aidat parasını yatağının altında saklıyordu. Damadım klasörü yaktı. Herkesin bir sırrı var bu apartmanda. Benimki bir imza. Bir cinayet değil.'],
      [N, 'Ferruh Bey oturuyor. Lobide bir uğultu. Biri Burak’a bakıyor. Biri Remzi Efendi’ye. Bir hâkim, son duruşmasında şüpheyi bir apartmana yaydı. Herkese biraz.'],
      ['nalan', 'Teşekkürler Ferruh Bey. Yedi numara. Bu bir haftada bu apartmanda en çok şey duyan sizsiniz. Söz sizde.']],
      next: 'j0b' },

    j0b: { set: 'apartman', mood: 'gergin', on: ['lal', 'gulseren'], lines: [
      [N, 'Söz sende. Bir an kalkmıyorsun. Lobiye bakıyorsun. Bir hafta önce bu sandalyelerin birinde oturmuştun, arka sırada, annenin kurabiyeleriyle ya da kulaklığınla ya da hiçbir şeyle.'],
      [N, 'Şimdi herkesin yüzünü tanıyorsun. Gülseren Hanım’ın bigudisiz saçı, bu akşam için yapılmış. Remzi Efendi’nin kasketi, başında. Burak’ın dar takımı. Ezgi’nin dosyası. Kaya’nın yamuk kravatı, cebinde bir teyze.'],
      [N, 'Hulusi’nin deri sandalyesi. Lal’in örtülü kafesi. Defne’nin kırmızı gözleri. Annenin kucağındaki Türkan. Annen sana bakıyor. Başını sallıyor. Bir kere. “Kalk” der gibi. Ya da “aidatını ödedin mi” der gibi.'],
      [N, 'Ve Ferruh Bey. Ön sıranın ucunda. Bastonsuz. Elleri dizlerinde. Sana bakmıyor. Çay bardağına bakıyor. İki şekerli. Boş.'],
      [N, 'Kulaklığın boynunda. Telefonun cebinde. Bir hafta önce taşındığın bir apartman. Bir sesli mesaj: “Şahit ol.” Bir tık. Bir pirinç uç. Bir merdiven. On dört basamak.'],
      [N, 'Lal’e bakıyorsun. Lal dedesinin zilini tutuyor. Gözleriyle bir şey söylüyor. Gülseren Hanım’a bakıyorsun. Gülseren Hanım kauçuk uçlu bastonunu yere bastırıyor, sessiz. Halit’in nasihati: “Kafa unutur, kâğıt unutmaz.”']],
      next: 'j1' },

    j1: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'lal'], lines: [
      [N, 'Ayağa kalkıyorsun. Bütün lobi sana dönüyor. Bir hafta önce arka sıraya oturmuştun. Ya da kurabiye getirmiştin. Ya da kulaklığını boynuna asmıştın. Şimdi lobinin ortasındasın.'],
      [N, 'Elinde bir defter. Yeşil değil, senin defterin. Necdet Bey gibi, satır satır. Ve telefonun, bilgisayarın, bir bellek, ne varsa.'],
      [N, 'Lobideki herkes. Bir kapıcı, yatağının altında bir zarfla. Bir elektrik hırsızı, sığınakta bir makineyle. Bir damat, kazanda bir klasörle. Bir hâkim, merdivende bir bastonla.'],
      [N, 'Kırmızı daire. Necdet Bey bir ismin etrafına kırmızı daire çizerdi. Şimdi sen çizeceksin. Bir isim. Yanlış isim, yanlış kapı. Doğru isim, ama eksik zincir, açık kapı.'],
      [N, 'Ferruh Bey sana bakıyor. Gülümsemiyor. Bekliyor. Avukatı bir kalem tutuyor, not almaya hazır.'],
      [N, 'Lal sana bakıyor. Zili sıkıyor. Gülseren Hanım kediyi sıkıyor. Remzi Efendi kasketini sıkıyor. Herkes bir şey sıkıyor.']],
      ipucu: 'Bir isim söyleyeceksin. Delillerin o ismi taşıyabiliyorsa kapı kapanır; taşıyamıyorsa, ya da yanlış isimse, bir başkası o kapıdan içeri girer.',
      choices: [
        { t: '“Necdet Bey’i Ferruh Bey öldürdü. Sığınakta. Klasörle. Sonra ampulü gevşetti.”', to: 'j2', set: 'suc_ferruh' },
        { t: '“O gece sığınakta Burak vardı. Kendisi söyledi. Gerisini Ferruh Bey doğru anlattı.”', to: 'j1y', set: 'suc_burak' },
        { t: '“Remzi Efendi. Para onda. Anahtar panosu onda. Kazan dairesi onda.”', to: 'j1y', set: 'suc_remzi' },
        { t: '“Selim Aksoy. Klasörü o yaktı, kapıyı o zorladı. O gece de oradaydı.”', to: 'j1y', set: 'suc_selim' }] },

    j1y: { set: 'apartman', mood: 'gergin', on: ['nalan', 'lal'], lines: [
      [N, 'Ayağa kalkıyorsun. Konuşmaya başlıyorsun. Kelimeler çıkıyor. Bir hafta. Bir sığınak. Bir zarf, bir makine, bir kazan. Söyledikçe bir şey kayıyor. Kendi sesini duyuyorsun. Bir buçuk ton yüksek. Ferruh Bey asansörde ne demişti? “Yalan söyleyenin sesi bir buçuk ton yükselir.”'],
      [N, 'Yalan söylemiyorsun. Ama emin değilsin. İkisi aynı tonda çıkıyor. Bir ses kurgucusu bunu bilir.'],
      [N, 'Lal sana bakıyor. Gözleri bir soru. Komiser Nalan sakızını çiğnemeyi bırakmış. Annen kurabiye kutusunu sıkıyor. Gülseren Hanım’ın kucağındaki kedi kıpırdıyor.'],
      [N, 'Ve Ferruh Bey. Ön sıranın ucunda. Sana bakmıyor. Çay bardağına bakıyor. Yüzünde bir şey. Bir rahatlama. Bir hâkimin, bir tanığın yanlış yöne döndüğünü gördüğü an. Kırk yılda bin kere görmüş. Bir şey yapmasına gerek yok. Sadece bekliyor.']],
      next: 'j_yanlis' },

    j_yanlis: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'remzi', 'burak'], lines: [
      [N, 'İsmi söylüyorsun. Lobi bir an donuyor. Sonra herkes o kişiye dönüyor.'],
      [N, 'Burak beyaza dönüyor. Ezgi elini bırakmıyor ama bakışı sana kilitlenmiş. “Sen?” diyor. “Sen mi? Sığınakta onu tanık gibi dinleyen sen?”', 'suc_burak'],
      [N, 'Remzi Efendi’nin elinden çay tepsisi düşüyor. Bardaklar mermerde kırılıyor. Bir hafta önce makbuz yazan eller titriyor. “Yedi numara” diyor sadece. “Yedi numara.”', 'suc_remzi'],
      [N, 'Selim burada değil. Karakolda. Ama lobideki herkes Ferruh Bey’e dönüyor, damadın kayınpederine. Ferruh Bey başını eğiyor. Üzgün bir baba gibi. Avukatı not alıyor: “Damat, o gece apartmanda değildi. Kamera kaydı var. Tanık hata yapıyor.”', 'suc_selim'],
      [N, 'Ferruh Bey hiçbir şey söylemiyor. Söylemesine gerek yok. Avukatı ayağa kalkıyor, kibarca, yorgun bir sesle, bir haftalık bir kiracının bir haftalık bir hikâyesinin nasıl bir hikâye olduğunu anlatıyor.'],
      [N, 'Komiser Nalan sana bakıyor. Uzun uzun. Gözlerinde bir şey sönüyor. Bir haftadır yanıp duran bir şey. Sakızını patlatmıyor bile.']],
      ipucu: 'Söylediğin isim artık havada. Geri alamazsın.',
      choices: [
        { t: 'Otur.', to: 'e_yanlis', set: 'son_yanlis' }] },

    j2: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Ferruh Bey’in adını söylüyorsun. Lobi donuyor. Ferruh Bey kıpırdamıyor. Avukatı yarım bir gülümsemeyle ayağa kalkıyor.'],
      ['ferruh', 'Bir isim. Güzel. Şimdi deliller, yedi numara. Bir hikâye değil. Deliller. Sırayla. Usulüne uygun.'],
      [N, 'Defterini açıyorsun. Satır satır. Bir zincir, halka halka. Ama her halka yerinde mi?']],
      route: [['!delil_baston_ses', 'j2z'], ['', 'j2b']] },

    j2b: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Önce ses. Hoparlörü bağlıyorsun. Salı gecesi, on biri elli iki, kapı zili kaydı. Yavaşlatılmış. Tık. Ve on bir milisaniye sonra, ikinci tık. Sonra pazar gecesi, savcılık keşfi. Ferruh Bey’in bastonu. Tık. Ve on bir milisaniye sonra, ikinci tık. Aynı ses. Aynı gevşek pirinç uç.'],
      [N, 'Avukat itiraz edecek. Komiser elini kaldırıyor. “Laboratuvar raporu” diyor. “Ucun içinde sığınağın beton tozu ve bir mavi iplik. Necdet Bey’in ceketinden.” Avukat oturuyor.'],
      [N, 'Ferruh Bey merdivendeydi, bunu kendisi kabul etti. Ama sığınakta mıydı? Bir gazete mi taşıyordu, bir klasör mü?']],
      route: [['delil_klasor', 'j2c'], ['delil_yanik_fatura', 'j2c'], ['', 'j2z']] },

    j2c: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Sonra klasör. Sığınağın dolabında, alt rafta, bir klasör genişliğinde boşluk. Tozda dikdörtgen bir iz. Necdet Bey’in mesajı: “Klasörü alacağım.” Kapı zili kaydında Ferruh Bey’in koltuğunun altında kalın, dikdörtgen bir şey.', 'delil_klasor'],
      [N, 'Sonra kazanın küllüğü. Yarım yanmış bir fatura. Yükselen Asansör, Mart 2022. Altında Ferruh Bey’in el yazısı: “Denetlendi. F.” Bir pazar gazetesi yanmaz bir kazanda. Bir klasör yanar.', 'delil_yanik_fatura'],
      [N, 'Ve otopsi: düz, dikdörtgen, kalın, sert bir şeyle vurulmuş. Bir klasörün sırtı. Komiser başını sallıyor. Avukat bir şey yazıyor, siliyor.'],
      [N, 'Ferruh Bey’in yüzünde bir şey kıpırdıyor. Ama hâlâ son bir kale var. Sığınağın kapısı. Kilidi kırılmamış. Kim açtı?']],
      route: [['delil_anahtar', 'j2d'], ['delil_kamera', 'j2d'], ['', 'j2z']] },

    j2d: { set: 'apartman', mood: 'gergin', on: ['gulseren', 'burak', 'kaya'], lines: [
      [N, 'Ve sonra bir şey oluyor. Sen konuşmayı bitirmeden. Gülseren Hanım ayağa kalkıyor. Kauçuk uçlu bastonuyla. Elinde spiral defterinin fotokopisi. Komiser aslını almıştı.'],
      ['gulseren', 'Salı gecesi. On biri yirmi, bahçe, kedi. On biri kırk beş, sığınak penceresinde ışık. On biri elli iki, merdivende tık tık, aşağıdan yukarı. Kırk yıldır yazarım. Halit öyle dedi. Bu gece de okurum.'],
      [N, 'Gülseren Hanım oturuyor. Burak ayağa kalkıyor. Takımı dar, kravatı Ezgi’nin düzelttiği gibi. Kâğıt yok. Ezberden de değil.'],
      ['burak', 'Ben oradaydım. Makinemin arkasında. Necdet Bey indi. Arkasından biri indi. Bir baston. Bir ses. “Necdet, ver şunu.” Bir de “sen beni bilirsin.” Necdet Bey “bilirim” dedi. Sonra bir gürültü. Ben korktum. Kendimi gizledim. Ezgi öyle söyle dedi. Ama korktum.'],
      [N, 'Lobide bir uğultu. Burak oturuyor. Ezgi elini tutuyor. Kaya ayağa kalkıyor. Telefonu elinde. Teyzesi hâlâ cebinde, görüntülü.'],
      ['kaya', 'Kapı zilinin kaydı. On biri elli iki. Sildiğim kayıt. Bulduğum kayıt. Komiser’de. Ama ben bir şey daha söyleyeceğim. O gece misafirlerim balkondaydı. Vişne kokusu aldılar. Hayalet sandılar. Beş yıldız verdiler.'],
      [N, 'Birkaç kişi gülüyor. Gergin. Sonra Remzi Efendi, kapının yanından, tepsisiyle konuşuyor. Kimse ondan beklemiyor.'],
      ['remzi', 'Küllük. Pazartesi sabahı küllüğü temizledim. Ne bulduysam Komiser Hanım’a verdim. Yirmi iki yıl. Her sabah. Necdet Bey “küllük temiz olmazsa kazan nefes alamaz” derdi. Bu apartman da nefes alamıyordu. Temizledim.'],
      [N, 'Ve sonra, arka sıradan, örtülü bir kafesin içinden bir ses. Lal örtüyü kaldırmamış. Ses örtünün altından geliyor. “Aidat!” Sonra: “Ferruh! Denetim!” Sonra Necdet Bey’in kahkahası. Lobi donuyor.'],
      [N, 'Ferruh Bey kafese bakıyor. Uzun. Bütün lobi Ferruh Bey’e bakıyor. Ferruh Bey çay bardağını bırakıyor. Eli titriyor. Bir hâkim, bir papağanın sesinde bir dostunun kahkahasını duyuyor.']],
      next: 'j2e' },

    j2z: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'nalan'], lines: [
      [N, 'Ferruh Bey’in avukatı ayağa kalkıyor. Sakin. Pahalı takımının düğmesini iliklerken konuşuyor. Usulen.'],
      [N, 'Avukat sayıyor: bir ses benzerliği. Bir koku, iki turistin şakası. Bir kedi. Bir papağan, varsa. Bir kapıcının yatağının altındaki zarf. Bir kiracının bitcoin makinesi. Bir damadın yaktığı kâğıtlar, damadın suçu. “Bunların hiçbiri müvekkilimi merdivenin dibine koymaz.”'],
      [N, 'Komiser Nalan bir şey söylemiyor. Sakız çiğniyor. Yeni paket. Savcı yardımcısı not alıyor, yüzü kararsız.'],
      ['ferruh', 'Kırk yıl hâkimlik yaptım. Bir kural vardır: şüpheden sanık yararlanır. Ben bu kuralı herkese uyguladım. Şimdi bana uygulanmasını istiyorum. Usulen.'],
      [N, 'Gülseren Hanım ön sırada başını iki yana sallıyor. Remzi Efendi kapının yanında gözlerini yere dikmiş. Lal’in elleri yumruk. Defne arka sırada babasına bakıyor. Bakışında bir şey var. Bir soru. Ferruh Bey kızına bakmıyor.']],
      next: 'j2y' },

    j2e: { set: 'apartman', mood: 'gergin', on: ['ferruh'], lines: [
      [N, 'Arka sırada biri ayağa kalkıyor. Topuklar. Defne. Bütün lobi dönüyor. Ferruh Bey de dönüyor. İlk defa bu akşam. Kızına.'],
      [N, 'Defne konuşuyor. Sesi titrek, sonra değil. Salı gecesi. Gece yarısına iki dakika kala. Telefonu çalmış. Ankara’da. Babası. Babası onu gece yarısı hiç aramazmış. Annesi öldüğünden beri bir kere bile.'],
      [N, 'Defne anlatıyor: babası ağlıyormuş. Yetmiş beş yaşında bir adam, bir hâkim, telefonda ağlıyormuş. Bir cümle söylemiş, üç kere: “Necdet düştü. Necdet düştü. Ben tutamadım.” Sonra kapatmış.'],
      [N, 'Defne ertesi gün babasını aramış. Babası açmamış. Sonra Selim aramış, “her şey yolunda” demiş. Defne inanmış. İnanmak istemiş. Bir hafta. Sonra haberleri görmüş.'],
      ['ferruh', 'Defne. Kızım. Otur.'],
      [N, 'Defne oturmuyor. Babasına bakıyor. “Ben tutamadım” dedin baba, diyor. “Tutmak istedin mi? Yoksa itmek mi?” Ferruh Bey cevap vermiyor. Lobi nefesini tutuyor.'],
      [N, 'Ferruh Bey’in elleri dizlerinde titriyor. Avukatı koluna dokunuyor. Ferruh Bey kolunu çekiyor. Kızına bakıyor. Uzun. Bir hâkim. Bir baba. Bir dost. Bir kırk yıllık komşu. Bir şişe rakı borcu.'],
      ['ferruh', 'Klasörü istedim. Vermedi. Altı yıl dedi. Altı yıl imzaladın Ferruh. Elimdeki klasörle... Necdet geri adım attı. Merdiven. Karanlık. Ben ampulü... ben ampulü gevşettim. Sonra. Kaza gibi görünsün diye. Kırk yıl hâkimlik yaptım. Bir kazanın nasıl görüneceğini bilirim.'],
      [N, 'Lobi sessiz. Bir kedi miyavlıyor. Faiz kafesin içinde kıpırdıyor ama bağırmıyor. Defne oturuyor. Yüzünü elleriyle kapatıyor. Lal yanında. Elini Defne’nin sırtına koyuyor.']],
      next: 'j_guclu' },

    j_guclu: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'lal', 'gulseren'], lines: [
      [N, 'Zimmet defteri. Sığınağın ikinci anahtarı. “Denetim Kurulu Başkanı Ferruh. 2019.” İmzalı. Kilit kırılmamış. Necdet Bey kendi anahtarıyla girdi. İkinci kişi ikinci anahtarla.', 'delil_anahtar'],
      [N, 'Kapı zili kaydı. On biri elli iki. Karanlık merdivenden yukarı çıkan biri, koltuğunun altında bir klasör, elinde bir baston. Necdet Bey’in mesajından on dört dakika sonra. Merdiven ışığını yakmadan.', 'delil_kamera'],
      [N, 'Ve bir cümle. Gülseren Hanım ayağa kalkıyor, kauçuk uçlu bastonu sessiz, sesi titrek ama net.', 'gulseren>=3'],
      ['gulseren', 'Ben bahçedeydim. Sığınağın penceresinden duydum. Necdet’in sesi. Bir de öbür ses. “Sen beni bilirsin Necdet.” Ferruh. Kırk yıldır o cümleyi Necdet’e söylerdi. Bu lobide, merdivende, bahçede. Herkes bilir.', 'gulseren>=3'],
      [N, 'Ve kırık bir ağızlık. Sığınakta, dolabın altında. Çarşamba sabahı dokuzda yeni bir pipo. “Eskisi kırıldı.”', 'delil_pipo'],
      [N, 'Zincir tamam. Halka halka. Ses, klasör, kapı, saat. Lobi sessiz. Necdet adlı sarı kedi Gülseren Hanım’ın kucağından iniyor. Ferruh Bey’in önüne yürüyor. Oturuyor. Ona bakıyor. Tıslıyor.'],
      [N, 'Ferruh Bey kediye bakıyor. Uzun uzun. Sonra gözlerini kapatıyor. Avukatı koluna dokunuyor, kulağına bir şey fısıldıyor. Ferruh Bey başını iki yana sallıyor.'],
      ['ferruh', 'Yeter. Yeter. Kırk yıl bu adama “sen beni bilirsin” dedim. O da bildi. Beni bildi. Yazacaktı. Ben de... ben de klasörü istedim.'],
      [N, 'Ferruh Bey ayağa kalkıyor. Bastonsuz. Lobinin ortasına yürüyor. Herkese bakıyor. Sonra sana.'],
      ['ferruh', 'İyi bir kulaksınız. Necdet sizi şahit istemişti. Şahit oldunuz.'],
      [N, 'Komiser Nalan masanın arkasından kalkıyor. Ferruh Bey’in yanına geliyor. Lal zili sıkıyor, ağlıyor. Kaya’nın eli omzunda. Gülseren Hanım kediyi geri alıyor. Remzi Efendi kasketini çıkarıyor, göğsüne bastırıyor.'],
      [N, 'Bir hafta önce bu lobide bir zil çaldı ve bir adam “yarın sabah her şeyi açıklayacağım” dedi. Şimdi her şey açıklandı. Ve sen, bu son anda, nerede duracağına karar veriyorsun.']],
      ipucu: 'Davayı çözdün. Ama bu apartmanda bir hikâye bitti, senin hikâyen başlıyor. Kime döneceğin, son sahneni belirler.',
      choices: [
        { t: 'Komiser’in yanında dur. Ferruh Bey’i kapıya kadar götür. Hüküm okunsun.', to: 'e_hukum', set: 'son_hukum' },
        { t: 'Lal’in yanına git. Zili onun elinden al, birlikte bas: “Toplantı kapanmıştır.”', to: 'e_lal', set: 'son_lal', if: 'lal>=4' },
        { t: 'Kaya’ya dön. Kravatını çöz. “Bitti” de.', to: 'e_kaya', set: 'son_kaya', if: 'kaya>=4' },
        { t: 'Komiser Nalan’a dön: “Bir dahaki dosyada da kulak lazım mı?”', to: 'e_bilirkisi', set: 'son_bilirkisi', if: 'nalan>=4' },
        { t: 'Zile bas. “Gündemin diğer maddesine geçiyoruz: asansör.”', to: 'e_yonetici', set: 'son_yonetici', if: 'oy_sen' }] },

    j2y: { set: 'apartman', mood: 'gergin', on: ['lal', 'gulseren'], lines: [
      [N, 'Defne arka sırada kıpırdıyor. Bir şey söyleyecek gibi. Ağzını açıyor. Babasına bakıyor. Ferruh Bey ona bakmıyor. Defne ağzını kapatıyor. Oturuyor. Ellerini kucağında birleştiriyor. Bir şey biliyor. Söylemeyecek.'],
      [N, 'Lal ayağa kalkıyor. Dedesinin zili elinde. Bir şey söyleyecek. Bir şey söylemiyor. Zili masanın üstüne bırakıyor. Komiser’in önüne. Sonra oturuyor. Bir torun, bir zil, bir sessizlik.'],
      [N, 'Gülseren Hanım spiral defterinin fotokopisini sallıyor. “Halit derdi ki...” diye başlıyor. Avukat “hanımefendi, söz hakkınız yok” diyor. Usulen. Gülseren Hanım susuyor. Kırk yıl yazdığı defter dizinde. Kimse okumuyor.'],
      [N, 'Remzi Efendi kapının yanında tepsisini tutuyor. Bardaklar boş. Kimse çay istemiyor. Burak Ezgi’ye bakıyor. Ezgi dosyasını açıyor, kapatıyor. Kaya’nın cebindeki teyze bir şey söylüyor, duyulmuyor.'],
      [N, 'Bir zincir. Halka halka. Ama bir halka eksik. Bir yüz, bir belge, bir imza. Ses var, koku var, kedi var, papağan var. Ama bir hâkim bütün bunların hiçbirini bir mahkemede delil saymazdı. Kendisi kırk yıl saymadı.']],
      next: 'j_zayif' },

    j_zayif: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Defterinde bir satır boş. Bir halka eksik. Avukat bunu senden önce görüyor.'],
      [N, 'Avukat ayağa kalkıyor. Kibar, yorgun, usulüne uygun. Bir ses benzerliği bir eylem değil, diyor. Bir anahtar kimin elinde olursa olsun, bir kapı açar, bir kafayı değil. Bir merdivende yürümek suç değil. Bir faturayı imzalamak dolandırıcılık olabilir, cinayet değil.'],
      [N, 'Ferruh Bey bir şey söylemiyor. Başını eğiyor, üzgün bir yaşlı adam gibi. Bir hâkim son duruşmasını kazanıyor. Sessizce.'],
      [N, 'Komiser Nalan sana bakıyor. Gözlerinde kızgınlık yok. Bir yorgunluk. “Elimizde bu kadar” der gibi. “Dolandırıcılık. Gerisi... gerisi bir apartmanın sırrı olarak kalır.”'],
      [N, 'Lal ağlıyor. Zil kucağında. Gülseren Hanım kediyi sıkıyor. Remzi Efendi kapının yanında, kasketiyle.']],
      ipucu: 'Zincir eksik kaldı. Bundan sonrası bir apartmanın hafızası.',
      choices: [
        { t: 'Otur. Defterini kapat.', to: 'e_kacti', set: 'son_kacti' },
        { t: 'Zile bas. “Gündemin diğer maddesine geçiyoruz: asansör.” Hayat devam ediyor.', to: 'e_yonetici', set: 'son_yonetici', if: 'oy_sen' }] },

    ...sonlar
  }
};
