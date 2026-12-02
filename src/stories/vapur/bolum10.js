import { N } from '../_ortak.js';
import { komiser, yusuf, fehime } from './kadro.js';
import { sonlar } from './sonlar.js';

// Birinci Mevki · 1. Sezon · Bölüm 10: "Son Düdük" (sezon finali)
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve çözüm: docs/VAPUR_KANON.md.
// Sonlar sonlar.js’de; burada aynı kimlikle düğüm olarak duruyor (3. bölümden buraya taşındı).
// Yapı: Karaköy iskelesi, perşembe 23.00 (Nilüfer Hanım’ın son seferi; kalasın başında Nazlı) -> yolcu salonu (son
// hazırlık) -> canlandırma: 23.22 çay, 23.28 fırtına yerine bir düdük; Nazlı “lavaboya” gider (güverte / salon / köşk)
// -> 23.38 motor durur (Metin) -> 23.50 suçlama -> zincir (zaman, noktalama, ilk cümle) ya da yanlış suçlamalar -> sonlar.
// MEKÂNLAR: iskele (Karaköy iskelesi ve sonlar), vapur (Nilüfer Hanım’ın yolcu salonu), vapur_guverte (güverte, köşk),
//   sokak (Kadıköy iskele meydanı, şafak; sonlar).
// Karakterler: komiser, yusuf, fehime (kadro.js).
//
// Önceki bölümlerden okunan bayraklar: nazli_yaninda, defter_nazliya / defter_sende / defter_komisere, mektuplari_soyledin,
//   yusuf_soyledi / sen_soyledin, canlandirma_sen / canlandirma_nazli / canlandirma_komiser, metine_soz / iskelede_opustun,
//   bora_tanik, kemal_yaninda9, komiser_yaninda9, ece_yaninda9, kalasa_baktin, bilege_baktin, nazli_git, kaptan_ne_dedi,
//   bilek_sordun, guvertede, sayfalara_baktin, kapiyi_caldin, fehimeyi_soyledin, son_mektup, karanfil_aldin.
// Kilit deliller: zamanli, noktali_virgul, ilk_cumle (k2’de eksik olanlardan biri son kez alınabilir).
// Bu bölümün bayrakları: nazliyla_bindin / metinle_bindin10 / son_binen; son_hazirlik; guverteye_ciktin10 /
//   salonda_kaldin10 / koske_ciktin10; metinin_elini_tuttun / metin_kapida10 / sonra_metin; suclama_* (kimi suçladın);
//   kanit_telefon / kanit_virgul / kanit_cumle; son_cumle_degistir / son_cumle_kalsin / son_cumle_sen.

export const cast = { komiser, yusuf, fehime };

export const bolum10 = {
  start: 'k1',
  nodes: {
    // ---------- Karaköy, son sefer ----------
    k1: { set: 'iskele', bolum: 'Bölüm 10 · Son Düdük', mood: 'gece', on: ['nazli', 'metin', 'komiser'], lines: [
      [N, 'Bu gece son vapura on bir yolcu binecek ve Kadıköy’e on kişi inecek. Hangisinin inmeyeceğini sen söyleyeceksin.'],
      [N, 'Karaköy iskelesi, perşembe, saat on bire on var. Bu gece yağmur yok; yalnızca ince, soğuk bir rüzgâr ve suyun üstünde titreyen ışıklar.'],
      [N, 'Nilüfer Hanım iskelenin ucunda, gövdesinde eski harflerle adı; bacasından ince bir duman yükseliyor ve bu gece bacasına bir de siyah kurdele bağlanmış.'],
      [N, 'İskelede bir afiş asılı, altında şirketin logosu: “Nilüfer Hanım. 1961 ile bu gece. Son sefer.” Kimse afişe bakmıyor.'],
      [N, 'Kalasın başında Metin halatı babaya sarıyor; elleri gres içinde, ama bu sefer ellerine değil, sana bakıyor.'],
      ['metin', 'Son vapur bu. Binecek misin, bakacak mısın?'],
      [N, 'Bir hafta önceki cümle, aynı halat; ama bu sefer Metin gülümsüyor, çünkü ikiniz de cümlenin nereden geldiğini biliyorsunuz.'],
      [N, 'Dün akşam çay bahçesinde ona söz vermiştin, her sabah altı; şimdi halatı bir sözü tutar gibi biraz daha sıkı sarıyor.', 'metine_soz'],
      [N, 'Dün akşam çay bahçesinde onu öpmüştün; şimdi halatı sararken kulakları kızarıyor. Bir hafta önce bu kızarıklık yoktu.', 'iskelede_opustun'],
      [N, 'Kalasın yanında, rıhtımın kenarında koyu, uzun bir palto, kalkık bir yaka, elde bir dosya ve dosyanın üstünde bir defter; ayaklarda topuksuz ayakkabılar.'],
      [N, 'Nazlı. Kalasın başında bekliyor; bu sefer gerçekten.'],
      [N, 'Elindeki defter kahverengi, kapağında bir çapa; babasının defteri, çarşamba günü ona sen vermiştin.', 'defter_nazliya'],
      [N, 'Komiser Feride iskelenin girişinde iki polisle duruyor; şapkası başında, elinde bir kronometre.'],
      [N, 'Arkasından yolcular geliyor; bu sefer bir aile, bir maiyet ya da bir mahkeme heyeti gibi değil, teker teker: Sevim, Bora, Ece, termosuyla Kemal Usta, filesiyle Fehime Teyze, bastonuyla Yusuf Reis.'],
      [N, 'Ve bir kişi eksik; Cemal Ulubay’ın yeri boş kalacak, Kaptan Hayri’ninki de. Köşkte bu gece şirketten gelmiş, genç ve hiçbir şey bilmeyen başka bir kaptan var.'],
      [N, 'Kalası kimle geçeceksin?']],
      ipucu: 'Bu kalası kimle geçersen, o gece boyunca senin yanında o duracak. Bir katil adayı, bir sevgili ya da yalnızlığın kendisi.',
      choices: [
        { t: 'Nazlı’nın yanına git. Kalası birlikte geçin.', to: 'k1a', set: 'nazliyla_bindin', guven: { nazli: +1 } },
        { t: 'Metin’in halatı bitirmesini bekle; onunla bin.', to: 'k1b', set: 'metinle_bindin10', guven: { metin: +1 } },
        { t: 'Herkesin binmesini bekle. En son sen bin.', to: 'k1c', set: 'son_binen', guven: { komiser: +1 } }] },

    k1a: { set: 'iskele', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı’nın yanına gidiyorsun; seni görünce dosyasını bir hafta önce yağmurdan sakladığı gibi göğsüne biraz daha bastırıyor.'],
      ['nazli', 'Geldin. Okuyucu geldi.'],
      [N, 'Kalasın başında bir an durup vapurun adına bakıyor ve dudakları kıpırdıyor; bir hafta önce okuyor mu, dua mı ediyor anlayamamıştın.'],
      [N, 'Bu sefer duyuyorsun; çok alçak bir sesle: “Bitmedi. Durdu.”'],
      [N, 'Kalası birlikte geçiyorsunuz ve güvertenin tahtası ayaklarınızın altında hafifçe kalkıp iniyor; Nazlı’nın adımları ses çıkarmıyor, seninkiler çıkarıyor.']],
      next: 'k2' },

    k1b: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      [N, 'Metin halatı son kez çekiştirip doğruluyor ve elini tulumuna siliyor; gres gitmiyor, yine de elini sana uzatıyor.'],
      [N, 'Tutuyorsun; gresli, sıcak, nasırlı. Bu sefer kimse vazgeçmiyor.'],
      ['metin', 'Ben aşağıda olacağım. Motor yirmi üçü otuz sekizde duracak; ben durduracağım.'],
      ['metin', 'Sonra yukarı çıkarım. Kapıda dururum. Sen ne söylersen söyle, kapıda olacağım.'],
      [N, 'Kalası birlikte geçip güvertede ayrılıyorsunuz; o makine dairesine, sen salona. Ayrılmadan önce elini bir an sıkıyor.']],
      next: 'k2' },

    k1c: { set: 'iskele', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Bekliyorsun ve herkes biniyor: Sevim kolunu Bora’ya vermiş, Ece topuksuz ve sessiz, Kemal Usta termosunu bir bebek gibi taşıyor.'],
      [N, 'Fehime Teyze kalasın ortasında durup filesinden bir mandalina çıkarıyor ve kalasın başına, babanın üstüne bırakıyor: “Kaptana.” Sonra biniyor.'],
      [N, 'Nazlı en son binecekti, ama seni görünce vazgeçip önden biniyor; en sona sen kalıyorsun, bir de Komiser.'],
      ['komiser', 'En son binen her şeyi görür. Ama kimse onu görmez. Bir hafta önce Kaptan Hayri da en son binerdi.'],
      [N, 'Kalası geçiyorsun, Komiser arkandan; kalas kalkıyor ve vapur uzun, kalın, son düdüğünü çalıyor.']],
      next: 'k2' },

    // ---------- Salon: son hazırlık ----------
    k2: { set: 'vapur', mood: 'gece', on: ['komiser', 'nazli', 'ece', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Yolcu salonunda aynı ahşap sıralar, aynı buğulu pencereler; floresanların yarısı yine yanmıyor, yanan yarısı yine titriyor. Şirket bu vapura bir ampul bile harcamamış, veda edenin cimrisi.'],
      [N, 'Kemal Usta şirket izin vermediği halde çay ocağını kurmuş ve semaver fokurduyor. Tezgâhın arkasında, duvarda küçük pirinç çivi boş duruyor.'],
      [N, 'Herkes geçen perşembeki yerine oturuyor: Sevim en önde, Bora en arkada, bu sefer matarasız, Ece cam kenarında. Penceredeki parmakla çizilmiş kalbi kimse silmemiş.'],
      [N, 'Nazlı sobanın yanında, ama soba bu sefer yanmıyor; dosyası dizinde, defteri dosyanın üstünde, dolma kalemi defterin üstünde.'],
      [N, 'Fehime Teyze arka sırada ve yanında, bir hafta önce kimsenin olmadığı yerde Yusuf Reis var; ikisi bir şey konuşarak mandalina soyuyor.'],
      [N, 'Komiser elinde kronometresiyle salonun ortasında duruyor; sesi yükselmiyor ama salonun her köşesine ulaşıyor.'],
      ['komiser', 'Saat yirmi üçü on beş. Kapı kilitlenir. Kimse çıkmaz. Aynı saatte aynı şeyi yaparsınız; ben size söyleyeceğim.'],
      [N, 'Kartvizitinin arkasına bir saat ve bir kelime yazmıştı: 23.15, sıra. Şimdi sıra.', 'komiser_yaninda9'],
      [N, 'Elinde ne var? Defterinde saatler, cebinde kâğıtlar, telefonunda bir e-posta; halka halka bir zincir. Bir halkası eksik mi?'],
      [N, 'Komiserin canlandırması başlamadan önce son bir şey isteyebilirsin.']],
      ipucu: 'Kilit bir halkan eksikse onu şimdi tamamlayabilirsin; ama yalnızca birini. Hepsi elindeyse, elini boş tut.',
      choices: [
        { t: 'Komisere: “Telefon raporunu bir kere daha görebilir miyim?”', to: 'k2a', if: '!delil_zamanli', set: 'son_hazirlik', delil: 'zamanli' },
        { t: 'Sevim’e: “Cemal Bey’in mesajlarını bir kere daha gösterir misiniz?”', to: 'k2b', if: '!delil_noktali_virgul', set: 'son_hazirlik', delil: 'noktali_virgul' },
        { t: 'Nazlı’ya: “Romanın ilk sayfasını görebilir miyim?”', to: 'k2c', if: '!delil_ilk_cumle', set: 'son_hazirlik', delil: 'ilk_cumle' },
        { t: 'Hiçbir şey. Hazırsın.', to: 'k3', set: 'hazir', guven: { komiser: +1 } }] },

    k2a: { set: 'vapur', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser cebinden telefon raporunun katlanmış bir sayfasını çıkarıyor.'],
      [N, 'Yirmi üçü otuz bir: bir mesaj yazılmış, bir zaman seçilmiş. Planlandı: 23.31. Gönderildi: 23.50.'],
      [N, 'On dokuz dakika; bir ölüyü yaşatmak için yeter. Kâğıdı defterinin arasına koyuyorsun.']],
      next: 'k3' },

    k2b: { set: 'vapur', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim bu sefer hiç duraksamadan çantasını açıp telefonu uzatıyor.'],
      [N, 'Otuz iki yıl, hepsi büyük harf, ne bir nokta ne bir virgül; ve en altta, yirmi üçü ellide, “kilitledim” kelimesinin yanında o minicik, kıvrık işaret.'],
      ['sevim', 'Ölmeden önce noktalı virgül koymaz. Söylemiştim.']],
      next: 'k3' },

    k2c: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı dosyasını açıp sararmış bir sayfayı sormadan, merak etmeden sana uzatıyor.'],
      [N, '“Son vapur kimseyi beklemez; babam her akşam böyle derdi ve her akşam herkesi beklerdi.”'],
      [N, 'Telefonunu çıkarıp isimsiz e-postayı açıyorsun: aynı cümle, aynı noktalı virgül. Nazlı ekrana değil, yüzüne bakıyor.']],
      next: 'k3' },

    // ---------- Canlandırma ----------
    k3: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'kemal', 'ece'], lines: [
      [N, 'Vapur iskeleden ayrılıyor: Galata’nın ışıkları, Sarayburnu, Topkapı’nın surları. Bir hafta önce yağmurun ardındaydılar; bu gece net, çok net.'],
      [N, 'Canlandırmayı sen anlatıyorsun, ayakta, salonun ortasında; herkes sana bakıyor, bir hafta önce Kaptan Hayri’nin herkesi kendine baktırdığı gibi.', 'canlandirma_sen'],
      [N, 'Canlandırmayı Nazlı anlatıyor; sesi alçak ve düz, bir seyir defterinin satırları gibi. Bir sahnenin en ağır yerinde sesini kısıyor ve herkes susuyor.', 'canlandirma_nazli'],
      [N, 'Canlandırmayı Komiser anlatıyor ve herkes ona bakıyor; sen ise bir hafta önce floresan titrerken yaptığın gibi herkese bakıyorsun.', 'canlandirma_komiser'],
      [N, 'Yirmi üçü on beş: kapı kilitlenir. Birinci Mevki’nin kapısı kilitli ve mühürlü; içeride kimse yok, yalnızca bir halı ve bir leke.'],
      [N, 'Yirmi üçü yirmi iki: Kemal Usta tepsiye bir bardak ve üç şeker koyup koridora gidiyor, iki dakika sonra dönüyor; bardak hâlâ tepside.'],
      ['kemal', 'Bu sefer kimse almadı. Ben de içmedim. Masaya bıraktım. Üç şekeriyle.'],
      [N, 'Yirmi üçü yirmi iki: Nazlı’nın telefonu titriyor; Komiser aramış, canlandırma. Nazlı ekrana bakıp açıyor, iki dakika dinliyor ve “Tamam” diyor.'],
      [N, 'Bir hafta önce yanında oturuyordun ve aynı “Tamam”ı aynı sesle duymuştun.', 'nazli_yaninda'],
      [N, 'Yirmi üçü yirmi sekiz: bu gece fırtına yok. Komiserin işaretiyle köşkten fırtınanın yerine bir kez, kısa bir düdük çalıyor.'],
      ['komiser', 'Nazlı Hanım. Geçen perşembe bu saatte ne yaptınız?'],
      [N, 'Nazlı ayağa kalkıp dosyasını sıraya bırakıyor; paltosunu çıkarmıyor.'],
      ['nazli', 'Lavaboya gittim. Midem.'],
      [N, 'Salonun arka kapısına yürüyor, bir an durup koridora dönüyor; ya da sana öyle geliyor. Bir hafta önce de öyle gelmişti.'],
      [N, 'Komiser kronometreye basıp sana bakıyor. Bir hafta önce bu anda sen salondaydın; bu sefer nerede olacaksın?']],
      ipucu: 'Bu dakikayı üç yerden izleyebilirsin: güverteden, bir kadının izinden; salondan, uyuyormuş gibi yapan bir gözden; köşkten, bir ölünün baktığı camdan.',
      choices: [
        { t: 'Arka kapıdan güverteye çık.', to: 'k3a', set: 'guverteye_ciktin10' },
        { t: 'Salonda kal. Fehime Teyze’nin yanına otur.', to: 'k3b', set: 'salonda_kaldin10' },
        { t: 'Köşke çık. Kaptan Hayri’nin camından bak.', to: 'k3c', set: 'koske_ciktin10', guven: { komiser: +1 } }] },

    k3a: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Arka kapıdan çıkıyorsun; güverte karanlık ve rüzgâr hafif ama soğuk, yüzüne bir tokat gibi çarpıyor.'],
      [N, 'Koridorun sonundaki kapı açılıyor ve Nazlı güverteye çıkıyor; lavaboya değil.'],
      [N, 'Seni görüyor ama durmuyor; korkuluk boyunca köşkün dibine yürüyüp sürgülü kapının önünde duruyor.'],
      [N, 'Sürgülü kapı mühürlü, üstünde çarpı şeklinde gerilmiş bir polis bandı var. Nazlı elini bandın üstüne koyup bir süre öyle duruyor.'],
      ['nazli', 'Bu kapı. Bir parmak aralıktı. Perdesi dışarı taşmıştı.'],
      ['nazli', 'Güverteden gel dedi. Koridorda Sevim görür.'],
      [N, 'Bunu sana söylüyor; bir canlandırmanın içinde, bir oyuncunun değil, bir tanığın sesiyle.'],
      [N, 'Kapının ardından duyduğun cümle buydu: güverteden gel dedim, koridorda Sevim görür. Bir hafta önce, yirmi üçü yirmi dörtte.', 'kapiyi_caldin'],
      [N, 'Bu gece yağmur yok ve saçı ıslanmıyor; ama Nazlı bir alışkanlıkla, ıslak mı diye eliyle saçını yokluyor.']],
      next: 'k4' },

    k3b: { set: 'vapur', mood: 'gece', on: ['fehime', 'yusuf'], lines: [
      [N, 'Fehime Teyze’nin yanına oturuyorsun; gözleri kapalı, başı hafifçe yana düşmüş, uyuyor.'],
      [N, 'Sonra bir gözü açılıyor, yalnızca biri, ve sana çok uyanık bir şekilde bakıyor.'],
      ['fehime', 'Arka kapı, evladım. Lavabo değil.'],
      ['fehime', 'Geçen perşembe de böyle oturdum. Mandalinam yuvarlandı. Ben sıranın altından baktım; o, kapıdan çıktı.'],
      [N, 'Yanındaki Yusuf Reis başını sallıyor: “Ben de bu vapurda yirmi yıl bir gözü açık uyudum. Tayfalar öyle uyur.”'],
      [N, 'Fehime Teyze filesinden bir mandalina çıkarıp sana uzatıyor ve soyarken kabuğunu dört kez katlıyor; bu sefer bilerek, sana bakarak.'],
      [N, 'Kemal Usta’nın on biri otuzda lavaboya kova doldurmaya gittiğini ve içeride kimseyi bulmadığını hatırlıyorsun; kova bu gece de tezgâhın dibinde duruyor.']],
      next: 'k4' },

    k3c: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Köşkün merdivenini çıkıyorsun; dümendeki genç kaptan seni görünce kenara çekiliyor, Komiser ona bir şey söylemiş olmalı.'],
      [N, 'Köşk, dümen, pusulanın camındaki çatlak ve duvarda Rıza Kaptan’ın çerçevesi: son sefer de bir seferdir.'],
      [N, 'Pervazda Kemal Usta’nın bıraktığı bir termos ve yanında tek bir bardak var.'],
      [N, 'Camdan aşağı bakıyorsun: güverte, korkuluk ve köşkün tam dibinde Birinci Mevki’nin sürgülü kapısı.'],
      [N, 'Salonun arka kapısı açılıyor ve şemsiyesiz bir kadın güverteye çıkıyor; korkuluk boyunca yürüyüp sürgülü kapının önünde duruyor.'],
      [N, 'Yirmi üçü yirmi dokuz. Kaptan Hayri buradan, bu camdan aynı şeyi görmüş ve defterine bastırarak yazmıştı.'],
      [N, 'Güvertede bir kadın, şemsiyesiz; arka kapıdan çıktı, sürgülü kapıya yürüdü, girdi. Kalem izinin fotoğrafını hatırlıyorsun; harfi harfine, şimdi gözünün önünde.', 'delil_kalem_izi'],
      [N, 'Kadın bir an başını kaldırıp köşke bakıyor ve seni, camın ardında, bir ölünün yerinde görüyor.'],
      [N, 'Başını eğiyor; bir selam gibi ya da bir itiraf gibi, yirmi iki yıl sonra köşkteki birinin ona baktığını ilk kez görmüş gibi.']],
      next: 'k4' },

    // ---------- 23.38: motor durur ----------
    k4: { set: 'vapur', mood: 'gergin', on: ['metin', 'komiser', 'bora'], lines: [
      [N, 'Yirmi üçü otuz dört: Nazlı saçı kuru, salona dönüyor ve sobanın yanına oturup dosyasını alıyor.'],
      [N, 'Komiser kronometreye bakıyor: altı dakika. Lavabo koridorun ortasında; oraya gidip gelmek bir dakika sürer.'],
      [N, 'Yirmi üçü otuz sekiz: ayaklarının altındaki o tanıdık titreşim, vapurun kalbi, bir öksürük gibi bir kez takılıyor.'],
      [N, 'İki kez; ve duruyor. Metin durdurdu.'],
      [N, 'Sessizlik. Bir hafta önce fırtınanın sesi iki katına çıkmıştı; bu gece yalnızca suyun gövdeye vuruşu var, yavaş ve düzenli, bir nabız gibi.'],
      [N, 'Metin tulumunun kolları sıvalı, elinde büyük bir fenerle salonun kapısında beliriyor; bir hafta önceki gibi, ama bu sefer koşmuyor.'],
      [N, 'Kapıda durup gözüyle seni buluyor; bu sefer ne diyeceğini biliyor.'],
      ['metin', 'Motor durdu. Ben durdurdum. Bir hafta önce durduğu gibi.'],
      ['metin', 'Kaptan Hayri o saatte köşkteydi. Telsizle bağırıyordu. Ben aşağıdan gördüm. Bunu söylemek için yukarı çıktım.'],
      [N, 'Bora matarasız, elleri boş, en arkadan kalkıyor.', 'bora_tanik'],
      ['bora', 'Yirmi üçü kırkta babamın kapısını çaldım. Bağırdım. Ses yoktu. Sürgülü kapıya gittim. Ses yoktu.', 'bora_tanik'],
      ['bora', 'O saatte babam yoktu artık. Ben bilmiyordum. Şimdi biliyorum.', 'bora_tanik'],
      [N, 'Bora oturuyor ve Sevim elini oğlunun dizine koyuyor; bir hafta önce elini kaldırıp onu susturmuştu, şimdi bir dizin üstünde duran bir el.', 'bora_tanik'],
      [N, 'Metin hâlâ kapıda; bir adım daha atsa salonun içinde olacak, ama atmıyor. Sana bir şey sormuyor, ama bir şey bekliyor.']],
      ipucu: 'Az sonra bir isim söyleyeceksin. Metin’in o anda nerede duracağını, elini tutup tutmayacağını şimdi seçersin.',
      choices: [
        { t: 'Kapıya git, elini tut. Bir saniye. Sonra salonun ortasına dön.', to: 'k4a', set: 'metinin_elini_tuttun', guven: { metin: +1 } },
        { t: 'Başınla kapıyı göster: “Orada kal. Kimse çıkmasın.”', to: 'k4b', set: 'metin_kapida10', guven: { komiser: +1 } },
        { t: 'Gözlerinle “sonra” de. Şimdi değil.', to: 'k4c', set: 'sonra_metin' }] },

    k4a: { set: 'vapur', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Herkesin gözü önünde kapıya yürüyüp Metin’in gresli elini tutuyorsun.'],
      [N, 'Bir saniye; avucu sıcak ve parmakları parmaklarını bir kez sıkıyor.'],
      [N, 'Arka sıradan Fehime Teyze bir ses çıkarıyor, bir “hı” mı, bir gülüş mü; Kemal Usta semaverin musluğunu boş yere açıp kapatıyor.'],
      [N, 'Elini bırakıp salonun ortasına dönüyorsun; avucunda gres kalıyor ve silmiyorsun.']],
      next: 'k5' },

    k4b: { set: 'vapur', mood: 'gergin', on: ['metin', 'komiser'], lines: [
      [N, 'Başınla kapıyı gösteriyorsun ve Metin anlıyor; kapının pervazına yaslanıp kollarını kavuşturuyor, kapı artık onun omuzları.'],
      [N, 'Bir hafta önce Kaptan Hayri kapının önüne bir sandalye çekip bacaklarını uzatmıştı; şimdi bir makinist ayakta duruyor.'],
      [N, 'Komiser sana bakıp başını hafifçe sallıyor; iki kişi arasında bir kapı ve bir anlaşma.']],
      next: 'k5' },

    k4c: { set: 'vapur', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Gözlerinle sonra diyorsun ve Metin anlıyor; gözlerinde bir şey bir floresan gibi bir an sönüp yeniden yanıyor.'],
      [N, 'Kapının pervazına yaslanıp bekliyor; bekleyebilir, bir basamakta bir saat bekledi.'],
      [N, 'Salonun ortasına dönüyorsun ve sırtında onun ılık, sabırlı bakışını hissediyorsun.']],
      next: 'k5' },

    // ---------- 23.50: suçlama ----------
    k5: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'ece', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Yirmi üçü elli: Komiserin işaretiyle iki telefon aynı anda titriyor, Sevim’in ve Nazlı’nın. Komiser kendi telefonundan yollamış: “Kapıyı kilitledim; kimse gelmesin.”'],
      [N, 'Sevim ekrana bakıyor ama bu sefer sesli okumuyor; Nazlı ise ekrana değil, saatine bakıyor.'],
      [N, 'Bir hafta önce de saatine bakmıştı, bir şeyin olması gereken saatte olduğunu gören biri gibi. Bu gece aynı hareket; ama bu sefer senin gördüğünü biliyor.'],
      [N, 'Herkes oturuyor: Fehime Teyze uyanık, filesi kucağında; Yusuf Reis bastonuna dayanmış; Kemal Usta’nın üç parmaklı eli tezgâhın üstünde.'],
      [N, 'Sobanın yanında Nazlı oturuyor; defteri ve dosyası kapalı, elleri babasının defterinin üstünde. Sana bir okurun bir romanın son sayfasına baktığı merakla bakıyor.'],
      [N, 'Bu hafta herkesin bir sırrı vardı: Ece’nin bir sözleşmesi ve bir küpesi, Sevim’in bir avukatı ve bir anahtarı, Bora’nın bir borcu ve bir kapısı.'],
      [N, 'Kemal Usta’nın iki parmağı ve bir tutam tuzu, Metin’in bir basamağı ve bir simidi, Kaptan Hayri’nin bir zarfı ve yırtık bir sayfası.'],
      [N, 'Ve birinin bir romanı, bir babası ve bir noktalı virgülü.'],
      [N, 'Kafanın içinde saatler son kez diziliyor: yirmi üçü yirmi iki, tek harfli bir arama; yirmi üçü yirmi sekiz, lavaboya giden biri; yirmi üçü yirmi dokuz, köşkten görülen bir kadın.'],
      [N, 'Yirmi üçü otuz bir, zamanlanmış bir mesaj; yirmi üçü kırk, cevapsız bir kapı; ve pazar gecesi, yirmi üçü kırkta, Hasköy’de bir 112.'],
      [N, 'Ve bütün bunların başında, bir hafta önce akşam dokuzu on iki geçe sana gelen tek bir cümle: son vapur kimseyi beklemez.'],
      [N, 'Ece cam kenarında dimdik oturuyor; gözü Nazlı’da, elleri dizlerinin üstünde yumruk.', 'ece>=3'],
      [N, 'Nazlı’nın elinde babasının kapağı çapalı defteri var; ona sen verdin. Şimdi defteri bir kalkan gibi değil, bir çocuk gibi iki eliyle tutuyor.', 'defter_nazliya'],
      [N, 'Komiser defterini açıp kalemini hazırlıyor ve kronometreyi durduruyor.'],
      ['komiser', 'Bir isim. Ve neden. Gerisini ben sorarım.']],
      ipucu: 'Bir isim söyleyeceksin. Doğru isim yetmez; kanıtın da sırayla elinde olmalı. Yanlış isim ise birinin hayatını alır; bir ölününkini bile.',
      choices: [
        { t: 'Nazlı Erk.', to: 'n1', set: 'suclama_nazli' },
        { t: 'Ece Dalgıç.', to: 'w_ece', set: 'suclama_ece', guven: { ece: -2 } },
        { t: 'Sevim Ulubay.', to: 'w_sevim', set: 'suclama_sevim' },
        { t: 'Bora Ulubay.', to: 'w_bora', set: 'suclama_bora' },
        { t: 'Kemal Usta.', to: 'w_kemal', set: 'suclama_kemal' },
        { t: 'Metin.', to: 'w_metin', set: 'suclama_metin', guven: { metin: -3 } },
        { t: 'Kaptan Hayri. Şehrin dediği gibi; sonra atladı.', to: 'w_hayri', set: 'suclama_hayri' },
        { t: '“Kimse. Cemal Ulubay ölmedi; Sahne 41’i oynuyor.”', to: 'v_sapma', if: 'delil_sahne41', set: 'suclama_cemal' },
        { t: '“Martı. Fikret. Bütün gece oradaydı.”', to: 'v_komik', set: 'suclama_marti' },
        { t: '“Kimseyi suçlamıyorum.”', to: 'v_kendin', set: 'suclama_yok' }] },

    n1: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser'], lines: [
      [N, 'İsmi söylüyorsun ve salonda kimse kımıldamıyor; Ece ellerini ağzına götürüyor.'],
      [N, 'Sevim gözlerini kapatıyor, Bora ses çıkarmadan “Ne?” diyor, Yusuf Reis bastonunu iki eliyle kavrıyor.'],
      [N, 'Nazlı gülümsüyor; defterini açmıyor, yalnızca başını hafifçe yana eğiyor.'],
      ['nazli', 'Ben. Sobanın yanında oturan, herkesin gözü önünde mesaj alan ben. Yirmi üçü ellide bu salondaydım.'],
      ['nazli', 'Kaptan Hayri itiraf etti. İfademde var. Bir ölünün itirafını bir yaşayanın sözüyle mi bozacaksın?'],
      ['nazli', 'Bir motif buldun, biliyorum. Romanım. Babam. Bir vakıf. Bir defter. Ama motif kanıt değildir. Komiser Hanım, bunu bana siz söyleyin.'],
      [N, 'Sesi sakin, neredeyse şefkatli; salondaki herkes bir an ona hak veriyor ve hava bir yöne doğru eğiliyor.'],
      [N, 'Ama tezgâhın arkasında Kemal Usta başını yavaşça iki yana sallıyor; bir hafta önce hiçbir şeye başını sallamayan adam.'],
      ['komiser', 'Haklı. Yirmi üçü ellide mesaj yazan biri vardı ve bu hanım o saatte buradaydı. Bunu nasıl açıklıyorsunuz?']],
      ipucu: 'Önce zaman. Ölü bir adam yirmi üçü ellide nasıl yazar?',
      choices: [
        { t: 'Mesajın ayrıntısını göster: “Planlandı: 23.31.”', to: 'n2', if: 'delil_zamanli', set: 'kanit_telefon' },
        { t: '“Lavaboya gittiğini söyledi ama saçı sırılsıklamdı.”', to: 'n_bos', if: 'delil_islak_sac', set: 'kanit_sac' },
        { t: '“Kanıtım yok. Ama biliyorum.”', to: 'n_bos', set: 'kanit_yok' }] },

    n2: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'sevim'], lines: [
      [N, 'Telefondaki satırı söylüyorsun: Planlandı: 23.31. Komiser raporun sayfasını salona çeviriyor.'],
      [N, 'Salondan bir mırıltı geçiyor; Bora ayağa kalkıyor, Metin kapıdan bir bakış atınca yeniden oturuyor.'],
      [N, 'Yirmi üçü yirmi ikide karıştırılmayan bir çay, yirmi üçü kırkta cevapsız kalan bir kapı.', 'delil_soguk_cay'],
      [N, 'Cemal Ulubay yirmi üçü ellide yaşamıyordu; onu kimse yaşatmıyordu, bir telefon yaşatıyordu.'],
      ['nazli', 'Zamanlanmış. Peki. Cemal de zamanlayabilirdi.'],
      ['nazli', 'Ya da Kaptan. İfademde söyledim: motor durunca köşkten indi, telefonu kurdu.'],
      [N, 'İyi bir cevap, hem de hızlı; ama dikişi görünüyor: motor yirmi üçü otuz sekizde durdu, mesaj ise yirmi üçü otuz birde kuruldu.'],
      [N, 'Ve yirmi üçü yirmi dokuzda Kaptan köşkteydi, bunu bir kalem izi söylüyor; yirmi üçü otuz dörtte de, aynı kalem.', 'delil_kalem_izi'],
      [N, 'Ve yirmi üçü yirmi beşte Kemal Usta ona köşkte çay götürmüştü; dümendeydi.', 'kemal_hayri'],
      ['komiser', 'Kaptan yirmi üçü otuz birde köşkteydi. Bunu biliyorum artık. Ama mesajı kimin kurduğunu bilmiyorum. Başka?']],
      ipucu: 'Mesajı kim yazdı? Bir adamın elini, karısından iyi kimse tanımaz.',
      choices: [
        { t: '“Cemal Ulubay ömründe noktalama kullanmadı. Bu mesajda noktalı virgül var.”', to: 'n3', if: 'delil_noktali_virgul', set: 'kanit_virgul' },
        { t: '“Başka bir şeyim yok.”', to: 'n_bos', set: 'kanit_eksik' }] },

    n3: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'sevim'], lines: [
      [N, 'Sevim Ulubay’a dönüyorsun ve Sevim bu sefer hiç tereddüt etmeden telefonunu Komisere uzatıyor.'],
      [N, 'Otuz iki yılın bağıran büyük harfleri; tek bir virgül yok.'],
      ['sevim', 'Yirmi yıldır virgül koymadı. Benim yüzümden. İnadından. Bu mesajı o yazmadı.'],
      [N, 'Bora da telefonunu çıkarıp babasından gelen son mesajı uzatıyor: “BİNMEDİYSEN BİNME BORA.” Bir baba, oğluna bile bağırarak.'],
      [N, 'Avukatın çekmecesindeki notları biliyorsun: yirmi iki yıl, yüzlerce satır ve tek bir noktalama işareti yok. Ya bitir ya bitirme; ortası yok.', 'yazi_karsilastir'],
      [N, 'Yirmi iki gönderilmemiş mektup, hepsi büyük harf; hiçbirinde bir nokta bile yok.', 'son_mektup'],
      [N, 'Komiser ekranları yan yana tutuyor; yazı kimin?'],
      ['nazli', 'Noktalı virgül. Güzel. Bu salonda kaç kişi kullanır, bilmiyorum.'],
      ['nazli', 'Ben kullanırım, evet. Ece de kullanır; senaryolarımdan öğrendi. Bir noktalama işaretiyle kimseyi asamazsınız.'],
      ['komiser', 'Bunda haklı. Bir işaret bir el yazısı değil. Bu hanımı bu mesaja, bu geceye bağlayan bir şey var mı?']],
      ipucu: 'Seni bu vapura kim çağırdı? Bir cümle bazen bir imzadır.',
      choices: [
        { t: 'İsimsiz e-postayı göster: “Son vapur kimseyi beklemez; ...” Romanının ilk cümlesi.', to: 'n4', if: 'delil_ilk_cumle', set: 'kanit_cumle' },
        { t: '“Başka bir şeyim yok.”', to: 'n_bos', set: 'kanit_eksik2' }] },

    n4: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'ece', 'yusuf'], lines: [
      [N, 'Telefonunu Komisere uzatıyorsun: isimsiz e-posta, saat 21.12, seni bu vapura çağıran cümle.'],
      [N, '“Son vapur kimseyi beklemez; bu gece Cemal Ulubay her şeyi anlatacak.”'],
      [N, 'Bu cümleyi kim bilir? Rıza Kaptan’ın her akşam iskelede söylediği söz, yirmi iki yıldır bir çekmecede bekleyen bir romanın ilk satırı; aynı noktalı virgül, aynı yerde.'],
      [N, 'Ve gönderen adres: sonvapur2004. Yirmi iki yıl önce bir romanın bir yayınevine yollandığı adres.', 'delil_eposta_2004'],
      ['yusuf', 'Rıza Kaptan’ın sözü. Ama Rıza Kaptan noktalı virgül koymazdı söylerken. Onu yalnızca yazarken koyardı. Bir de kızı.'],
      [N, 'Komiser önce e-postayı, sonra mesajı, sonra elinden aldığı, kapının altından gelen kâğıdı okuyor.'],
      [N, 'Sonra Nazlı’ya uzun uzun bakıyor.'],
      [N, 'Nazlı defterini ve kalemini kapatıyor; kalemi babasının defterinin üstüne, tam ortaya, özenle yerleştiriyor.'],
      ['nazli', 'Bitirmeden durdurmak. Ne güzel bir işaret.'],
      [N, 'Sesi değişmiyor, yalnızca yavaşlıyor; bir romanın son bölümünü acele etmeden okuyan biri gibi, çünkü bitmesini istemiyor.'],
      ['nazli', 'Yirmi üçü yirmi ikide aradı. “Güverteden gel” dedi. “Sana bir şey söyleyeceğim.” Gittim.'],
      ['nazli', 'Ödülü masaya koymuştu. “Bak” dedi, “senin hikâyen, benim ödülüm.” Sonra yarın jenerikte adımın nerede olacağını söyledi.'],
      ['nazli', 'Işıkçıdan sonra.'],
      ['nazli', 'Bir şey daha söyleyecekti. Biliyorum artık; yirmi iki mektup. Ama önce adımı söyledi. Ben de ikincisini dinlemedim.', 'mektuplari_soyledin'],
      ['nazli', 'Bir şey daha söyleyecekti. Ağzını açtı. Ama önce adımı söylemişti. Ben de ikincisini dinlemedim.', '!mektuplari_soyledin'],
      ['nazli', 'Ödülü aldım. Ağırdı. Babamın vapuru. Bronzdan. Bir kere vurdum.'],
      ['nazli', 'Hiçbir şey düşünmedim. Sonra çok şey düşündüm. Hepsini çok hızlı.'],
      ['nazli', 'Telefonunun şifresi yoktu; yirmi yıldır yoktu. Mesajı kurdum. Ödülü peçeteyle sildim. Peçeteyi dört kere katladım; elim alışkın. Çıktım.'],
      ['nazli', 'Yağmur. Saçım ıslandı; bunu düşünmemiştim. Romanlarda her şeyi düşünürsün. Hayatta saçını unutursun.'],
      ['nazli', 'Seni ben çağırdım. Bu hikâyeyi birinin yazmasını istedim. Sonra korktum ve hikâyeye seni de yazdım. Telefonu cebine ben koydum.'],
      [N, 'Kemal Usta tezgâhın arkasında gözlerini kapatıyor, Fehime Teyze filesini göğsüne bastırıyor; Ece ağlamıyor, yalnızca bakıyor.'],
      [N, 'Ve sonra Nazlı kimsenin sormadığı bir şey daha söylüyor.'],
      ['nazli', 'Pazar gecesi. Tersane. Kaptan beni çağırdı. Bir sayfa uzattı: Rıza’nın kızı. “Git, kendin söyle” dedi. “Söylemezsen ben söylerim.”'],
      ['nazli', 'Sonra kalbini tuttu. Kalas kaygandı. Kaydı. Bileğini tuttum. Bir dakika.'],
      ['nazli', 'Bıraktım mı, kaydı mı, bilmiyorum. Bir dakika uzundur. Sonra 112’yi aradım, onun telefonundan. Sayfayı cebinden aldım. Kaçtım.'],
      ['nazli', 'Sonra ifademde onu katil yaptım. Ölüler kendilerini savunamaz. En kötüsü buydu. İlkinden de kötü.'],
      [N, 'Paltosunun iç cebinden dört kez katlanmış, kenarı tırtıklı, mavi çizgili bir kâğıt çıkarıp Komisere uzatıyor.'],
      [N, 'Komiser kâğıdı açıyor: iri, yuvarlak, bastırılarak yazılmış bir yazı. Rıza’nın kızı. İki kez.'],
      [N, 'Yusuf Reis bastonunu bırakıyor ve Nazlı ona bakıyor; Rıza Kaptan’ın son sözlerini ona bu yaşlı adam söylemişti ve şimdi ikisi de bunu hatırlıyor.', 'yusuf_soyledi'],
      [N, 'Rıza Kaptan’ın son sözlerini ona sen söylemiştin: bitmedi, durdu. Nazlı sana bakıyor; o cümleyi şimdi kendi hayatına söylüyor gibi.', 'sen_soyledin'],
      [N, 'Pazar gecesi ona git demiştin, bir insanın sana anlatacak bir şeyi varsa dinle. Gitti, dinledi; sonra bir bileği tuttu.', 'nazli_git'],
      [N, 'Komiser kelepçeyi çıkarıyor ve Nazlı ellerini kendisi uzatıyor; bilekleri ince, serin ve kuru. Bir dakika boyunca bir başka bileği tutmuş bilekler.']],
      next: 'n5' },

    n5: { set: 'vapur', mood: 'safak', on: ['nazli', 'komiser'], lines: [
      [N, 'Vapur yeniden çalışıyor; Metin kimse söylemeden motoru çalıştırmış ve vapur Kadıköy’e dönüyor.'],
      ['nazli', 'Bir şey soracağım. Romanın son cümlesini okudun.'],
      ['nazli', 'Kızı köşkün kapısını açtı ve babasının elini dümenden aldı; vapur bekledi.'],
      ['nazli', 'Yirmi iki yıldır değiştirmek istiyorum. Bu gece değiştireceğim, demiştim. Okuyucu orada olsun, demiştim.'],
      ['nazli', 'Okuyucu burada. Sen söyle. Ne yapayım son cümleyle?'],
      [N, 'Ellerinde bir kelepçe, dizinde bir defter, Kadıköy’ün ışıkları pencerelerde büyüyor; ve bir kadın bir romanın sonunu sana soruyor.']],
      ipucu: 'Bu son kararla hikâyenin sonu değişmez; yalnızca bir kadının o sonu nasıl taşıyacağı değişir.',
      choices: [
        { t: '“Değiştir. Kızı kalası iniyor, kimseyi beklemeden.”', to: 'n6', set: 'son_cumle_degistir', guven: { nazli: +1 } },
        { t: '“Değiştirme. Bitmedi, durdu. Babanın işareti kalsın.”', to: 'n6', set: 'son_cumle_kalsin' },
        { t: '“Son cümleyi ben yazacağım. Haberimin ilk cümlesi olarak.”', to: 'n6', set: 'son_cumle_sen', guven: { komiser: +1 } }] },

    n6: { set: 'vapur', mood: 'safak', on: ['nazli', 'komiser', 'metin'], lines: [
      ['nazli', 'Kalası iniyor. Kimseyi beklemeden. Peki. Babam kızardı; ama ben artık bekleyemem.', 'son_cumle_degistir'],
      ['nazli', 'Kalsın. Peki. Bitmedi, durdu. Ben de öyle; bitmedim, durdum.', 'son_cumle_kalsin'],
      ['nazli', 'Sen yaz. Peki. Babamın adını doğru yaz. Kaptan Hayri’nin adını da. İkisini de büyük harfle; ama bağırmadan.', 'son_cumle_sen'],
      [N, 'Kalemini sana uzatıyor; ağır, siyah bir dolma kalem. Komiser bir an itiraz edecek gibi oluyor, ama etmiyor.'],
      [N, 'Kalemi alıyorsun ve Nazlı bu gece ilk kez gözleri ve ağzıyla aynı anda gülümsüyor.'],
      [N, 'Kemal Usta tezgâhtan bir bardak çay getirip Nazlı’nın önüne koyuyor; yanına iki şeker.'],
      ['kemal', 'On yedi yılda bana en çok teşekkür eden yolcuydun. Bu çay benden. Teşekkür etme bu sefer.'],
      [N, 'Nazlı çaya bakıyor, kelepçeli elleriyle bardağı alıyor ve teşekkür etmeden bir yudum içiyor.'],
      [N, 'Metin makine dairesinin kapısından, yüzü is içinde, sana bakıp gülümsüyor.', 'metin>=3'],
      [N, 'Sen de gülümsüyorsun ve bir haftanın bütün yorgunluğu o tek gülümsemede çözülüyor.', 'metin>=3'],
      [N, 'Vapur Kadıköy’e yanaşıyor; gökyüzü ağarmaya başlamış ve köşkün korkuluğuna bir martı konuyor.'],
      [N, 'Tek ayaklı; bir haftadır kimse görmemişti. Fikret döndü, tam zamanında, sanki finali kaçırmak istememiş.']],
      next: 'v_tam' },

    n_bos: { set: 'vapur', mood: 'gece', on: ['nazli', 'komiser'], lines: [
      [N, 'Elinde ne varsa söylüyorsun: saatler, bir his.'],
      [N, 'Bir koku, bir saç, bir kalem izi, bir ses, bir bilek; söyledikçe sesin inceliyor ve her cümle bir öncekinden daha az şey taşıyor.'],
      [N, 'Komiser defterine kısa satırlar yazıyor; altını çizdiği tek şey Kaptanın adı. Bir ölüyü aklamak, bir yaşayanı suçlamaktan kolaydır.'],
      ['komiser', 'Anladım. Bunlar bir hikâye. İyi bir hikâye.'],
      ['komiser', 'Ama ben bir hikâyeyle kimseyi götüremem. Hele telefonu kendi cebinden çıkan birinin anlattığı hikâyeyle.'],
      [N, 'Bir şey eksik ve biliyorsun; bu on günde bir yerde bir kapı vardı ve sen o kapıyı açmadın.'],
      [N, 'Bir soru vardı ve sormadın; bir satır vardı ve okumadın.'],
      ['nazli', 'Gençtir. Çok yorgun. Hepimiz yorgunuz.'],
      ['nazli', 'Ben ifademi veririm, Komiser Hanım. Bir kere daha. Her şeyi. İstediğiniz kadar.'],
      [N, 'Nazlı sana bakıyor; artık gülümsemiyor, yalnızca bakıyor. Bir yazarın sahneyi yanlış oynayan bir oyuncuya bakışı; ya da sahneyi tam istediği gibi oynayan birine.'],
      [N, 'Vapur Kadıköy’e yanaşıyor ve Komiser herkese teker teker kalası inmelerini söylüyor; Nazlı en son iniyor.'],
      [N, 'Kalasın ortasında bir an durup elinde babasının defteriyle denize bakıyor; sonra yürüyor ve arkasına bakmıyor.']],
      next: 'v_kanitsiz' },

    // ---------- Yanlış suçlamalar ----------
    w_ece: { set: 'vapur', mood: 'gece', on: ['ece', 'komiser', 'nazli'], lines: [
      [N, 'Ece’nin adını söylüyorsun: topuk izleri, küpe, yirmi üçü yirmi, iki milyon, kaçış.'],
      [N, 'Her şey bir senaryo gibi yerli yerinde. Ece ağlamıyor; önce topuksuz ayakkabılarına, sonra sana bakıyor.'],
      [N, 'Komiser delilleri soruyor ve sayıyorsun; her biri doğru ve her biri bir yere gidiyor, ama hepsi yirmi üçü yirmide bitiyor ve hiçbiri yirmi üçü otuza ulaşmıyor.'],
      ['ece', 'Ben sana anlattım. Sandalda. Her şeyi anlattım.', 'ece_sakladin'],
      ['ece', 'Pazar gecesi set çekimindeydim. Kırk kişi gördü. Kaptanı da mı ben öldürdüm?'],
      [N, 'Komiser yüzü taş gibi, kelepçeyi Ece’nin bileğine takıyor. Nazlı ayağa kalkıp paltosunu Ece’nin omzuna örtüyor; çok şefkatli, çok sakin.']],
      next: 'v_yanlis' },

    w_sevim: { set: 'vapur', mood: 'gece', on: ['sevim', 'komiser'], lines: [
      [N, 'Sevim Ulubay’ın adını söylüyorsun: vasiyet, avukat, yirmi yıl açılmamış bir oda, bir karının otuz yıllık nefreti.'],
      [N, 'Komiser yirmi üçü yirmi sekizden otuz dörde kadar Sevim Hanım’ın nerede olduğunu soruyor; salondaydı, diyorsun, herkesin gözü önünde.'],
      [N, 'Komiser kalemini bir an havada tutuyor. Sevim eldivenlerini çıkarmadan kalkıp kendi ayağıyla Komisere doğru yürüyor.'],
      ['sevim', 'Avukatımı aramama izin verirsiniz herhalde. Bu hafta üçüncü kez arayacağım onu.'],
      ['sevim', 'İlkinde boşanmak için. İkincisinde bir vakıf için. Şimdi bunun için.'],
      [N, 'Salondan çıkarken sana dönüyor: “Defteri sana ben verdim.” Sonra çıkıyor ve Bora arkasından koşuyor.']],
      next: 'v_yanlis' },

    w_bora: { set: 'vapur', mood: 'gece', on: ['bora', 'komiser'], lines: [
      [N, 'Bora’nın adını söylüyorsun: borç, vasiyet, ıslak ayakkabılar, yirmi üçü kırkta bir kapı ve pazar gecesi tersanede bir araba.'],
      [N, 'Komiser soruyor: yirmi üçü kırkta kapıyı çaldıysa ve içeriden ses gelmediyse, babası o saatte zaten ölü değil miydi? Cevabın gecikiyor ve gecikmesi yeterli bir cevap.'],
      [N, 'Bora önce kısa ve kuru, sonra uzun uzun gülmeye başlıyor; Komiser kelepçeyi takarken bile gülüyor.'],
      ['bora', 'Tabii. Tabii ki ben. Kapısını çalan oğul. Bahis uygulamalarını sildim, biliyor musun? Boşuna.'],
      [N, 'Kalası inerken bir an durup denize bakıyor; Sevim arkasından elini kaldırıyor, ne için kaldırdığını unutuyor.']],
      next: 'v_yanlis' },

    w_kemal: { set: 'vapur', mood: 'gece', on: ['kemal', 'komiser'], lines: [
      [N, 'Kemal Usta’nın adını söylüyorsun: 2009, ışık direği, iki parmak, on altı yıllık çay, bir tutam tuz, bir vakfın ilk adı.'],
      [N, 'Komiser yedek anahtarı soruyor; anahtarın gece yarısına kadar çividen hiç inmediğini herkes görmüş, Kemal Usta’nın yirmi üçü yirmi beşte köşkte Kaptana çay götürdüğünü de.'],
      [N, 'Kemal Usta bezini katlıyor, semaverin musluğunu kapatıyor ve üç parmaklı elini Komisere uzatıyor.'],
      ['kemal', 'Onu listene ben yazdırmıştım, değil mi? Yazmasaydın kimse bilmezdi. Adımı bile bilmezdi. Şimdi herkes bilecek; başka bir şey için.'],
      [N, 'Salondan çıkarken sana bakmıyor; son seferdeki çay ocağı soğuk kalıyor.']],
      next: 'v_yanlis' },

    w_metin: { set: 'vapur', mood: 'gece', on: ['metin', 'komiser'], lines: [
      [N, 'Metin’in adını söylüyorsun ve sesin kendi kulağına yabancı geliyor.'],
      [N, 'Kaptanın telefonundaki parmak izleri, babasının kovulması, on altı yıl bir adamın salonunun kaloriferini yakmak, motoru durduran el.'],
      [N, 'Metin kapının pervazında kımıldamıyor; yüzü bembeyaz, bir şey söylemiyor, söyleyemiyor.'],
      [N, 'Komiser kalemini bırakıyor: “Pazar gecesi yirmi üçü kırkta bir basamakta simit yiyordu, kaydı var. Perşembe gecesi de makine dairesindeydi; siz belki yanındaydınız.”'],
      [N, 'Yine de bir şey söylemen gerekiyordu ve söylediğini geri alamıyorsun; bir isim bir kez söylenir.'],
      ['metin', 'Simit için. Bir basamak için. Sen de.'],
      [N, 'Makine dairesine iniyor ve motor bir daha çalışmıyor; vapuru Kadıköy’e bir römorkör çekiyor. Metin kalası en son iniyor ve sana bakmıyor.']],
      next: 'v_yanlis' },

    w_hayri: { set: 'vapur', mood: 'gece', on: ['komiser', 'yusuf'], lines: [
      [N, 'Kaptan Hayri’nin adını söylüyorsun, şehrin söylediği gibi: bir itiraf, bir kalas, bir atlayış.'],
      [N, 'Kolay bir isim; bir ölü itiraz etmez. Savcı memnun, basın memnun, herkes memnun.'],
      [N, 'Komiser bir an hiçbir şey söylemiyor, sonra defterini yavaşça, bir tabutun kapağını kapatır gibi kapatıyor.'],
      ['komiser', 'Kalem izini gördünüz. Yirmi üçü yirmi dokuzda köşkteydi.', 'delil_kalem_izi'],
      ['komiser', 'Siz de mi? Peki. Ben de bir kere kolay olanı seçerim belki. Bu gece değil ama; bu gece sizin geceniz.'],
      [N, 'Yusuf Reis bastonunu yere bir kez vuruyor ve sesi salonun her köşesine ulaşıyor; sonra kalkıp arkasına bakmadan güverteye çıkıyor.'],
      [N, 'Kemal Usta bir bardak çayı, şekersiz, tezgâhın kenarına, kimsenin olmadığı yere koyuyor.']],
      next: 'v_yanlis' },

    // ---------- Sonlar (metinleri sonlar.js’de) ----------
    v_tam: sonlar.v_tam,
    v_kanitsiz: sonlar.v_kanitsiz,
    v_yanlis: sonlar.v_yanlis,
    v_kendin: sonlar.v_kendin,
    v_sapma: sonlar.v_sapma,
    v_komik: sonlar.v_komik
  }
};
