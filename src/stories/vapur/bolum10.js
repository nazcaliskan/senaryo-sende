import { N } from '../_ortak.js';
import { komiser, yusuf, fehime } from './kadro.js';
import { sonlar } from './sonlar.js';

// Son Vapur · 1. Sezon · Bölüm 10: "Son Sefer" (sezon finali)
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
    k1: { set: 'iskele', bolum: 'Bölüm 10 · Son Sefer', mood: 'gece', on: ['nazli', 'metin', 'komiser'], lines: [
      [N, 'Bu gece son vapura on bir yolcu binecek. Kadıköy’e on kişi inecek. Hangisinin inmeyeceğini sen söyleyeceksin.'],
      [N, 'Karaköy iskelesi. Perşembe. Saat on bire on var. Yağmur yok bu gece; yalnızca ince, soğuk bir rüzgâr ve suyun üstünde titreyen ışıklar.'],
      [N, 'Nilüfer Hanım iskelenin ucunda. Gövdesinde eski harflerle adı. Bacasından ince bir duman. Bu gece bacasında bir de siyah bir kurdele.'],
      [N, 'İskelede bir afiş: “Nilüfer Hanım. 1961 ile bu gece. Son sefer.” Altında şirketin logosu. Kimse afişe bakmıyor.'],
      [N, 'Kalasın başında Metin halatı babaya sarıyor. Elleri gres içinde; bu sefer ellerine bakmıyor, sana bakıyor.'],
      ['metin', 'Son vapur bu. Binecek misin, bakacak mısın?'],
      [N, 'Bir hafta önce aynı cümle. Aynı halat. Bu sefer Metin gülümsüyor; ikiniz de cümlenin nereden geldiğini biliyorsunuz.'],
      [N, 'Dün akşam çay bahçesinde ona söz vermiştin. Her sabah altı. Şimdi elindeki halatı biraz daha sıkı sarıyor; bir sözü tutar gibi.', 'metine_soz'],
      [N, 'Dün akşam çay bahçesinde onu öpmüştün. Şimdi halatı sararken kulakları kızarıyor. Bir hafta önce yoktu bu kızarıklık.', 'iskelede_opustun'],
      [N, 'Kalasın yanında, rıhtımın kenarında, koyu uzun bir palto. Yaka kalkık. Elinde bir dosya, dosyanın üstünde bir defter. Topuksuz ayakkabılar.'],
      [N, 'Nazlı. Kalasın başında bekliyor. Bu sefer gerçekten.'],
      [N, 'Elindeki defter kahverengi. Kapağında bir çapa. Babasının defteri; çarşamba günü ona sen verdin.', 'defter_nazliya'],
      [N, 'Komiser Feride iskelenin girişinde, iki polisle. Şapkası başında. Elinde bir kronometre.'],
      [N, 'Arkasında yolcular geliyor; bir aile, bir maiyet, bir mahkeme heyeti gibi değil bu sefer. Teker teker. Sevim. Bora. Ece. Kemal Usta, termosuyla. Fehime Teyze, filesiyle. Yusuf Reis, bastonuyla.'],
      [N, 'Ve bir kişi eksik. Cemal Ulubay’ın yeri boş kalacak. Kaptan Hayri’nin yeri de. Köşkte bu gece başka bir kaptan; genç, şirketten, hiçbir şey bilmeyen.'],
      [N, 'Kalası kimle geçeceksin?']],
      ipucu: 'Bu kalası kimle geçersen, o gece boyunca senin yanında o duracak. Bir katil adayı, bir sevgili ya da yalnızlığın kendisi.',
      choices: [
        { t: 'Nazlı’nın yanına git. Kalası birlikte geçin.', to: 'k1a', set: 'nazliyla_bindin', guven: { nazli: +1 } },
        { t: 'Metin’in halatı bitirmesini bekle; onunla bin.', to: 'k1b', set: 'metinle_bindin10', guven: { metin: +1 } },
        { t: 'Herkesin binmesini bekle. En son sen bin.', to: 'k1c', set: 'son_binen', guven: { komiser: +1 } }] },

    k1a: { set: 'iskele', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı’nın yanına gidiyorsun. Seni görünce dosyasını göğsüne biraz daha bastırıyor. Bir hafta önce yağmurdan sakladığı gibi.'],
      ['nazli', 'Geldin. Okuyucu geldi.'],
      [N, 'Kalasın başında bir an duruyor. Vapurun adına bakıyor. Dudakları kıpırdıyor; okuyor mu, dua mı ediyor, bir hafta önce anlayamamıştın.'],
      [N, 'Bu sefer duyuyorsun. Çok alçak bir sesle: “Bitmedi. Durdu.”'],
      [N, 'Kalası birlikte geçiyorsunuz. Güvertenin tahtası ayaklarının altında hafifçe kalkıp iniyor. Nazlı’nın adımları ses çıkarmıyor; seninkiler çıkarıyor.']],
      next: 'k2' },

    k1b: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      [N, 'Metin halatı son kez çekiştirip doğruluyor. Elini tulumuna siliyor; gres gitmiyor. Yine de elini sana uzatıyor.'],
      [N, 'Tutuyorsun. Gresli, sıcak, nasırlı. Bu sefer kimse vazgeçmiyor.'],
      ['metin', 'Ben aşağıda olacağım. Motor yirmi üçü otuz sekizde duracak; ben durduracağım.'],
      ['metin', 'Sonra yukarı çıkarım. Kapıda dururum. Sen ne söylersen söyle, kapıda olacağım.'],
      [N, 'Kalası birlikte geçiyorsunuz. Güvertede ayrılıyorsunuz; o makine dairesine, sen salona. Ayrılmadan önce bir an elini sıkıyor.']],
      next: 'k2' },

    k1c: { set: 'iskele', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Bekliyorsun. Herkes biniyor. Sevim kolunu Bora’ya vermiş. Ece topuksuz, sessiz. Kemal Usta termosunu bir bebek gibi taşıyor.'],
      [N, 'Fehime Teyze kalasın ortasında duruyor, filesinden bir mandalina çıkarıp kalasın başına, babanın üstüne bırakıyor. “Kaptana” diyor. Sonra biniyor.'],
      [N, 'Nazlı en son binecekti; seni görünce vazgeçiyor, önden biniyor. En sona sen kalıyorsun. Bir de Komiser.'],
      ['komiser', 'En son binen her şeyi görür. Ama kimse onu görmez. Bir hafta önce Kaptan Hayri da en son binerdi.'],
      [N, 'Kalası geçiyorsun. Komiser arkandan. Kalas kalkıyor. Vapur düdüğünü çalıyor; uzun, kalın, son.']],
      next: 'k2' },

    // ---------- Salon: son hazırlık ----------
    k2: { set: 'vapur', mood: 'gece', on: ['komiser', 'nazli', 'ece', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Yolcu salonu. Aynı ahşap sıralar, aynı buğulu pencereler. Floresanların yarısı yine yanmıyor; yanan yarısı yine titriyor. Şirket bu vapura bir ampul bile harcamamış.'],
      [N, 'Kemal Usta çay ocağını kurmuş. Şirket izin vermemiş; kurmuş. Semaver fokurduyor. Tezgâhın arkasında, duvarda, küçük pirinç çivi. Boş.'],
      [N, 'Herkes geçen perşembeki yerine oturuyor. Sevim en önde. Bora en arkada; bu sefer matarası yok. Ece cam kenarında; pencerede biri parmağıyla bir kalp çizmiş, kimse silmemiş.'],
      [N, 'Nazlı sobanın yanında. Soba bu sefer yanmıyor. Dosyası dizinde, defteri dosyanın üstünde, dolma kalemi defterin üstünde.'],
      [N, 'Fehime Teyze arka sırada. Yusuf Reis onun yanında; bir hafta önce orada kimse yoktu. İkisi bir şey konuşuyor, mandalina soyuyorlar.'],
      [N, 'Komiser salonun ortasında. Kronometresi elinde. Sesi salonun her köşesine ulaşıyor ama yükselmiyor.'],
      ['komiser', 'Saat yirmi üçü on beş. Kapı kilitlenir. Kimse çıkmaz. Aynı saatte aynı şeyi yaparsınız; ben size söyleyeceğim.'],
      [N, 'Kartvizitinin arkasında bir saat ve bir kelime yazmıştı: 23.15. Sıra. Şimdi sıra.', 'komiser_yaninda9'],
      [N, 'Elinde ne var? Defterinde saatler, cebinde kâğıtlar, telefonunda bir e-posta. Bir zincir, halka halka. Bir halkası eksik mi?'],
      [N, 'Komiserin canlandırması başlamadan önce bir şey isteyebilirsin. Bir son şey.']],
      ipucu: 'Kilit bir halkan eksikse onu şimdi tamamlayabilirsin; ama yalnızca birini. Hepsi elindeyse, elini boş tut.',
      choices: [
        { t: 'Komisere: “Telefon raporunu bir kere daha görebilir miyim?”', to: 'k2a', if: '!delil_zamanli', set: 'son_hazirlik', delil: 'zamanli' },
        { t: 'Sevim’e: “Cemal Bey’in mesajlarını bir kere daha gösterir misiniz?”', to: 'k2b', if: '!delil_noktali_virgul', set: 'son_hazirlik', delil: 'noktali_virgul' },
        { t: 'Nazlı’ya: “Romanın ilk sayfasını görebilir miyim?”', to: 'k2c', if: '!delil_ilk_cumle', set: 'son_hazirlik', delil: 'ilk_cumle' },
        { t: 'Hiçbir şey. Hazırsın.', to: 'k3', set: 'hazir', guven: { komiser: +1 } }] },

    k2a: { set: 'vapur', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser cebinden katlanmış bir kâğıt çıkarıyor. Telefon raporunun bir sayfası.'],
      [N, 'Yirmi üçü otuz bir: bir mesaj yazılmış, bir zaman seçilmiş. Planlandı: 23.31. Gönderildi: 23.50.'],
      [N, 'On dokuz dakika. Bir ölüyü yaşatmak için yeter. Kâğıdı defterinin arasına koyuyorsun.']],
      next: 'k3' },

    k2b: { set: 'vapur', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim çantasını açıyor; bu sefer hiç duraksamadan. Telefonu uzatıyor.'],
      [N, 'Otuz iki yıl, hepsi büyük harf. Tek bir nokta yok, tek bir virgül yok. En altta yirmi üçü elli: kilitledim kelimesinin yanında minicik, kıvrık bir işaret.'],
      ['sevim', 'Ölmeden önce noktalı virgül koymaz. Söylemiştim.']],
      next: 'k3' },

    k2c: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı dosyasını açıyor. Sararmış bir sayfa çıkarıp uzatıyor; sormadan, merak etmeden.'],
      [N, '“Son vapur kimseyi beklemez; babam her akşam böyle derdi ve her akşam herkesi beklerdi.”'],
      [N, 'Telefonunu çıkarıp isimsiz e-postayı açıyorsun. Aynı cümle, aynı noktalı virgül. Nazlı ekranına bakmıyor; yüzüne bakıyor.']],
      next: 'k3' },

    // ---------- Canlandırma ----------
    k3: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'kemal', 'ece'], lines: [
      [N, 'Vapur iskeleden ayrılıyor. Galata’nın ışıkları, Sarayburnu, Topkapı’nın surları. Bir hafta önce yağmurun arkasındaydılar; bu gece net, çok net.'],
      [N, 'Canlandırmayı sen anlatıyorsun. Ayakta, salonun ortasında. Herkes sana bakıyor; bir hafta önce Kaptan Hayri’nin herkesi baktırdığı gibi.', 'canlandirma_sen'],
      [N, 'Canlandırmayı Nazlı anlatıyor. Sesi alçak, düz, bir seyir defterinin satırları gibi. Bir sahnenin en ağır yerinde sesini kısıyor; herkes susuyor.', 'canlandirma_nazli'],
      [N, 'Canlandırmayı Komiser anlatıyor. Herkes ona bakıyor. Sen herkese bakıyorsun; bir hafta önce floresan titrerken yaptığın gibi.', 'canlandirma_komiser'],
      [N, 'Yirmi üçü on beş. Kapı kilitlenir. Birinci Mevki’nin kapısı kilitli, mühürlü; içeride kimse yok, yalnızca bir halı ve bir leke.'],
      [N, 'Yirmi üçü yirmi iki. Kemal Usta tepsiye bir bardak koyuyor, üç şeker. Koridora gidiyor, iki dakika sonra dönüyor. Bardak hâlâ tepside.'],
      ['kemal', 'Bu sefer kimse almadı. Ben de içmedim. Masaya bıraktım. Üç şekeriyle.'],
      [N, 'Yirmi üçü yirmi iki. Nazlı’nın telefonu titriyor. Komiser aramış; canlandırma. Nazlı ekrana bakıyor, açıyor, iki dakika dinliyor; “Tamam” diyor.'],
      [N, 'Bir hafta önce yanında oturuyordun. Aynı “Tamam”ı duydun. Aynı sesle.', 'nazli_yaninda'],
      [N, 'Yirmi üçü yirmi sekiz. Fırtına yok bu gece. Komiser bir işaret veriyor; köşkten düdük çalıyor. Bir kere, kısa. Fırtınanın yerine.'],
      ['komiser', 'Nazlı Hanım. Geçen perşembe bu saatte ne yaptınız?'],
      [N, 'Nazlı ayağa kalkıyor. Dosyasını sıraya bırakıyor. Paltosunu çıkarmıyor.'],
      ['nazli', 'Lavaboya gittim. Midem.'],
      [N, 'Salonun arka kapısına yürüyor. Bir an duruyor; sonra koridora dönüyor. Ya da sana öyle geliyor. Bir hafta önce de öyle gelmişti.'],
      [N, 'Komiser kronometreye basıyor. Sana bakıyor. Bir hafta önce bu anda sen salondaydın. Bu sefer nerede olacaksın?']],
      ipucu: 'Bu dakikayı üç yerden izleyebilirsin: güverteden, bir kadının izinden; salondan, uyuyormuş gibi yapan bir gözden; köşkten, bir ölünün baktığı camdan.',
      choices: [
        { t: 'Arka kapıdan güverteye çık.', to: 'k3a', set: 'guverteye_ciktin10' },
        { t: 'Salonda kal. Fehime Teyze’nin yanına otur.', to: 'k3b', set: 'salonda_kaldin10' },
        { t: 'Köşke çık. Kaptan Hayri’nin camından bak.', to: 'k3c', set: 'koske_ciktin10', guven: { komiser: +1 } }] },

    k3a: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Arka kapıdan çıkıyorsun. Güverte karanlık. Rüzgâr hafif ama soğuk; yüzüne bir tokat gibi.'],
      [N, 'Koridorun sonundaki kapı açılıyor. Nazlı güverteye çıkıyor. Lavaboya değil.'],
      [N, 'Seni görüyor. Durmuyor. Korkuluk boyunca, köşkün dibine doğru yürüyor. Sürgülü kapının önünde duruyor.'],
      [N, 'Sürgülü kapı mühürlü; bir polis bandı çarpı şeklinde gerilmiş. Nazlı elini bandın üstüne koyuyor. Bir süre öyle duruyor.'],
      ['nazli', 'Bu kapı. Bir parmak aralıktı. Perdesi dışarı taşmıştı.'],
      ['nazli', 'Güverteden gel dedi. Koridorda Sevim görür.'],
      [N, 'Bunu sana söylüyor. Bir canlandırmanın içinde, bir oyuncunun değil, bir tanığın sesiyle.'],
      [N, 'Kapının ardından duyduğun cümle buydu. Güverteden gel dedim. Koridorda Sevim görür. Bir hafta önce, yirmi üçü yirmi dörtte.', 'kapiyi_caldin'],
      [N, 'Saçları ıslanmıyor bu gece. Yağmur yok. Ama Nazlı bir eliyle saçını yokluyor; ıslak mı diye. Bir alışkanlık gibi.']],
      next: 'k4' },

    k3b: { set: 'vapur', mood: 'gece', on: ['fehime', 'yusuf'], lines: [
      [N, 'Fehime Teyze’nin yanına oturuyorsun. Kadın gözlerini kapatmış; başı hafifçe yana düşmüş. Uyuyor.'],
      [N, 'Sonra bir göz açılıyor. Yalnızca biri. Sana bakıyor; çok uyanık.'],
      ['fehime', 'Arka kapı, evladım. Lavabo değil.'],
      ['fehime', 'Geçen perşembe de böyle oturdum. Mandalinam yuvarlandı. Ben sıranın altından baktım; o, kapıdan çıktı.'],
      [N, 'Yusuf Reis yanında başını sallıyor. “Ben de bu vapurda yirmi yıl bir gözü açık uyudum” diyor. “Tayfalar öyle uyur.”'],
      [N, 'Fehime Teyze filesinden bir mandalina çıkarıp sana uzatıyor. Kabuğunu soyarken dört kere katlıyor; bu sefer bilerek, sana bakarak.'],
      [N, 'Kemal Usta’nın on biri otuzda lavaboya kova doldurmaya gittiğini, içeride kimseyi bulmadığını hatırlıyorsun. Kova bu gece de tezgâhın dibinde.']],
      next: 'k4' },

    k3c: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Köşkün merdivenini çıkıyorsun. Genç kaptan dümende; seni görünce kenara çekiliyor. Komiser ona bir şey söylemiş olmalı.'],
      [N, 'Köşk. Dümen. Pusulanın camındaki çatlak. Duvarda Rıza Kaptan’ın çerçevesi: Son sefer de bir seferdir.'],
      [N, 'Pervazda bir termos. Kemal Usta bırakmış. Yanında tek bir bardak.'],
      [N, 'Camdan aşağı bakıyorsun. Güverte. Korkuluk. Köşkün tam dibinde, Birinci Mevki’nin sürgülü kapısı.'],
      [N, 'Salonun arka kapısı açılıyor. Bir kadın güverteye çıkıyor. Şemsiyesiz. Korkuluk boyunca yürüyor. Sürgülü kapının önünde duruyor.'],
      [N, 'Yirmi üçü yirmi dokuz. Kaptan Hayri buradan, bu camdan, aynı şeyi gördü. Defterine yazdı. Bastırarak.'],
      [N, 'Güvertede bir kadın. Şemsiyesiz. Arka kapıdan çıktı, sürgülü kapıya yürüdü. Girdi. Kalem izinin fotoğrafını hatırlıyorsun; harfi harfine, şimdi gözünün önünde.', 'delil_kalem_izi'],
      [N, 'Kadın bir an başını kaldırıp köşke bakıyor. Seni görüyor. Camın arkasında, bir ölünün yerinde.'],
      [N, 'Başını eğiyor. Bir selam gibi. Ya da bir itiraf gibi. Yirmi iki yıl sonra köşkteki birinin ona baktığını ilk kez görmüş gibi.']],
      next: 'k4' },

    // ---------- 23.38: motor durur ----------
    k4: { set: 'vapur', mood: 'gergin', on: ['metin', 'komiser', 'bora'], lines: [
      [N, 'Yirmi üçü otuz dört. Nazlı salona dönüyor. Saçı kuru. Sobanın yanına oturuyor; dosyasını alıyor.'],
      [N, 'Komiser kronometreye bakıyor. Altı dakika. Lavabo koridorun ortasında; oraya gidip gelmek bir dakika.'],
      [N, 'Yirmi üçü otuz sekiz. Ayaklarının altındaki o tanıdık titreşim, vapurun kalbi, bir öksürük gibi takılıyor. Bir kere.'],
      [N, 'İki kere. Duruyor. Metin durdurdu.'],
      [N, 'Sessizlik. Bir hafta önce fırtınanın sesi iki katına çıkmıştı. Bu gece yalnızca suyun gövdeye vuruşu; yavaş, düzenli, bir nabız gibi.'],
      [N, 'Metin salonun kapısında beliriyor. Tulumunun kolları sıvalı, elinde büyük bir fener. Bir hafta önceki gibi; ama bu sefer koşmuyor.'],
      [N, 'Kapıda duruyor. Gözü seni buluyor. Bu sefer ne diyeceğini biliyor.'],
      ['metin', 'Motor durdu. Ben durdurdum. Bir hafta önce durduğu gibi.'],
      ['metin', 'Kaptan Hayri o saatte köşkteydi. Telsizle bağırıyordu. Ben aşağıdan gördüm. Bunu söylemek için yukarı çıktım.'],
      [N, 'Bora en arkadan kalkıyor. Matarası yok; elleri boş.', 'bora_tanik'],
      ['bora', 'Yirmi üçü kırkta babamın kapısını çaldım. Bağırdım. Ses yoktu. Sürgülü kapıya gittim. Ses yoktu.', 'bora_tanik'],
      ['bora', 'O saatte babam yoktu artık. Ben bilmiyordum. Şimdi biliyorum.', 'bora_tanik'],
      [N, 'Bora oturuyor. Sevim elini oğlunun dizine koyuyor; bir hafta önce elini kaldırıp onu susturmuştu. Şimdi bir dize konmuş bir el.', 'bora_tanik'],
      [N, 'Metin hâlâ kapıda. Bir adım daha atsa salonun içinde olacak. Atmıyor; bekliyor. Sana bir şey sormuyor ama bir şey bekliyor.']],
      ipucu: 'Az sonra bir isim söyleyeceksin. Metin’in o anda nerede duracağını, elini tutup tutmayacağını şimdi seçersin.',
      choices: [
        { t: 'Kapıya git, elini tut. Bir saniye. Sonra salonun ortasına dön.', to: 'k4a', set: 'metinin_elini_tuttun', guven: { metin: +1 } },
        { t: 'Başınla kapıyı göster: “Orada kal. Kimse çıkmasın.”', to: 'k4b', set: 'metin_kapida10', guven: { komiser: +1 } },
        { t: 'Gözlerinle “sonra” de. Şimdi değil.', to: 'k4c', set: 'sonra_metin' }] },

    k4a: { set: 'vapur', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Kapıya yürüyorsun. Herkesin gözü önünde. Metin’in gresli elini tutuyorsun.'],
      [N, 'Bir saniye. Avucu sıcak. Parmakları senin parmaklarını bir kere sıkıyor.'],
      [N, 'Fehime Teyze arka sıradan bir ses çıkarıyor; bir “hı” mı, bir gülüş mü. Kemal Usta semaverin musluğunu açıp kapatıyor; boşuna.'],
      [N, 'Elini bırakıp salonun ortasına dönüyorsun. Avucunda gres kalıyor. Silmiyorsun.']],
      next: 'k5' },

    k4b: { set: 'vapur', mood: 'gergin', on: ['metin', 'komiser'], lines: [
      [N, 'Başınla kapıyı gösteriyorsun. Metin anlıyor. Kapının pervazına yaslanıyor, kollarını kavuşturuyor; kapı artık onun omuzları.'],
      [N, 'Bir hafta önce Kaptan Hayri kapının önüne bir sandalye çekip bacaklarını uzatmıştı. Şimdi bir makinist, ayakta.'],
      [N, 'Komiser sana bakıyor. Başını hafifçe sallıyor. İki kişinin arasında, bir kapı ve bir anlaşma.']],
      next: 'k5' },

    k4c: { set: 'vapur', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Gözlerinle sonra diyorsun. Metin anlıyor. Gözlerinde bir şey bir an sönüyor, sonra yanıyor; bir floresan gibi.'],
      [N, 'Kapının pervazına yaslanıyor. Bekliyor. Bekleyebilir; bir basamakta bir saat bekledi.'],
      [N, 'Salonun ortasına dönüyorsun. Sırtında onun bakışı; ılık, sabırlı.']],
      next: 'k5' },

    // ---------- 23.50: suçlama ----------
    k5: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'ece', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Yirmi üçü elli. Komiser bir işaret veriyor. İki telefon aynı anda titriyor; Sevim’in ve Nazlı’nın. Komiser kendi telefonundan yollamış: “Kapıyı kilitledim; kimse gelmesin.”'],
      [N, 'Sevim ekrana bakıyor. Bu sefer sesli okumuyor. Nazlı ekrana bakmıyor; saatine bakıyor.'],
      [N, 'Bir hafta önce de saatine bakmıştı. Bir şeyin olması gereken saatte olduğunu gören biri gibi. Bu gece aynı hareket; ama bu sefer biliyor ki sen görüyorsun.'],
      [N, 'Herkes oturuyor. Fehime Teyze uyanık, filesi kucağında. Yusuf Reis bastonuna dayanmış. Kemal Usta’nın üç parmaklı eli tezgâhın üstünde.'],
      [N, 'Sobanın yanında Nazlı. Defteri kapalı; dosyası kapalı. Elleri babasının defterinin üstünde. Sana bakıyor, merakla, bir okurun bir romanın son sayfasına bakması gibi.'],
      [N, 'Herkesin bir sırrı vardı bu hafta. Ece’nin bir sözleşmesi ve bir küpesi. Sevim’in bir avukatı ve bir anahtarı. Bora’nın bir borcu ve bir kapısı.'],
      [N, 'Kemal Usta’nın iki parmağı ve bir tutam tuzu. Metin’in bir basamağı ve bir simidi. Kaptan Hayri’nin bir zarfı ve bir yırtık sayfası.'],
      [N, 'Ve birinin bir romanı. Bir babası. Bir noktalı virgülü.'],
      [N, 'Kafanın içinde saatler son kez diziliyor. Yirmi üçü yirmi iki, tek harfli bir arama. Yirmi üçü yirmi sekiz, lavaboya giden biri. Yirmi üçü yirmi dokuz, köşkten görülen bir kadın.'],
      [N, 'Yirmi üçü otuz bir, zamanlanmış bir mesaj. Yirmi üçü kırk, cevapsız bir kapı. Ve pazar gecesi, yirmi üçü kırkta, Hasköy’de bir 112.'],
      [N, 'Ve bütün bunların başında, bir hafta önce akşam dokuzu on iki geçe, sana gelen tek bir cümle. Son vapur kimseyi beklemez.'],
      [N, 'Ece cam kenarında, dimdik. Gözü Nazlı’da. Elleri dizlerinin üstünde yumruk.', 'ece>=3'],
      [N, 'Nazlı’nın elindeki defter. Babasının. Kapağında bir çapa. Ona sen verdin; şimdi o defteri iki eliyle tutuyor, bir kalkan gibi değil, bir çocuk gibi.', 'defter_nazliya'],
      [N, 'Komiser defterini açıyor. Kalemini hazırlıyor. Kronometreyi durduruyor.'],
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
      [N, 'İsmi söylüyorsun. Salonda kimse kımıldamıyor. Ece ellerini ağzına götürüyor.'],
      [N, 'Sevim gözlerini kapatıyor. Bora “ne” diyor, sesi çıkmadan. Yusuf Reis bastonunu iki eliyle kavrıyor.'],
      [N, 'Nazlı gülümsüyor. Defterini açmıyor. Yalnızca başını hafifçe yana eğiyor.'],
      ['nazli', 'Ben. Sobanın yanında oturan, herkesin gözü önünde mesaj alan ben. Yirmi üçü ellide bu salondaydım.'],
      ['nazli', 'Kaptan Hayri itiraf etti. İfademde var. Bir ölünün itirafını bir yaşayanın sözüyle mi bozacaksın?'],
      ['nazli', 'Bir motif buldun, biliyorum. Romanım. Babam. Bir vakıf. Bir defter. Ama motif kanıt değildir. Komiser Hanım, bunu bana siz söyleyin.'],
      [N, 'Sesi sakin. Neredeyse şefkatli. Salondaki herkes bir an ona hak veriyor; hava bir yöne doğru eğiliyor.'],
      [N, 'Ama Kemal Usta tezgâhın arkasında başını iki yana sallıyor. Yavaşça. Bir hafta önce hiçbir şeye başını sallamayan adam.'],
      ['komiser', 'Haklı. Yirmi üçü ellide mesaj yazan biri vardı ve bu hanım o saatte buradaydı. Bunu nasıl açıklıyorsunuz?']],
      ipucu: 'Önce zaman. Ölü bir adam yirmi üçü ellide nasıl yazar?',
      choices: [
        { t: 'Mesajın ayrıntısını göster: “Planlandı: 23.31.”', to: 'n2', if: 'delil_zamanli', set: 'kanit_telefon' },
        { t: '“Lavaboya gittiğini söyledi ama saçı sırılsıklamdı.”', to: 'n_bos', if: 'delil_islak_sac', set: 'kanit_sac' },
        { t: '“Kanıtım yok. Ama biliyorum.”', to: 'n_bos', set: 'kanit_yok' }] },

    n2: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'sevim'], lines: [
      [N, 'Telefondaki satırı söylüyorsun. Planlandı: 23.31. Komiser raporun sayfasını salona çeviriyor.'],
      [N, 'Bir mırıltı geçiyor. Bora ayağa kalkıyor; Metin kapıdan bir bakış atıyor, Bora oturuyor.'],
      [N, 'Yirmi üçü yirmi ikide karıştırılmayan çay. Yirmi üçü kırkta cevapsız bir kapı.', 'delil_soguk_cay'],
      [N, 'Cemal Ulubay yirmi üçü ellide yaşamıyordu. Kimse onu yaşatmıyordu; bir telefon yaşatıyordu.'],
      ['nazli', 'Zamanlanmış. Peki. Cemal de zamanlayabilirdi.'],
      ['nazli', 'Ya da Kaptan. İfademde söyledim: motor durunca köşkten indi, telefonu kurdu.'],
      [N, 'İyi bir cevap. Hızlı. Ama dikişi görünüyor: motor yirmi üçü otuz sekizde durdu, mesaj yirmi üçü otuz birde kuruldu.'],
      [N, 'Ve yirmi üçü yirmi dokuzda Kaptan köşkteydi; bir kalem izi bunu söylüyor. Yirmi üçü otuz dörtte de; aynı kalem.', 'delil_kalem_izi'],
      [N, 'Ve yirmi üçü yirmi beşte Kemal Usta ona köşkte çay götürmüştü. Dümendeydi.', 'kemal_hayri'],
      ['komiser', 'Kaptan yirmi üçü otuz birde köşkteydi. Bunu biliyorum artık. Ama mesajı kimin kurduğunu bilmiyorum. Başka?']],
      ipucu: 'Mesajı kim yazdı? Bir adamın elini, karısından iyi kimse tanımaz.',
      choices: [
        { t: '“Cemal Ulubay ömründe noktalama kullanmadı. Bu mesajda noktalı virgül var.”', to: 'n3', if: 'delil_noktali_virgul', set: 'kanit_virgul' },
        { t: '“Başka bir şeyim yok.”', to: 'n_bos', set: 'kanit_eksik' }] },

    n3: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'sevim'], lines: [
      [N, 'Sevim Ulubay’a dönüyorsun. Sevim bu sefer tereddüt etmiyor. Telefonunu Komisere uzatıyor.'],
      [N, 'Otuz iki yılın bağıran büyük harfleri. Tek bir virgül yok.'],
      ['sevim', 'Yirmi yıldır virgül koymadı. Benim yüzümden. İnadından. Bu mesajı o yazmadı.'],
      [N, 'Bora telefonunu çıkarıp uzatıyor; babasından gelen son mesaj. BİNMEDİYSEN BİNME BORA. Bir baba, oğluna bile bağırarak.'],
      [N, 'Avukatın çekmecesindeki notları biliyorsun. Yirmi iki yıl, yüzlerce satır, tek bir noktalama işareti yok. Ya bitir ya bitirme; ortası yok.', 'yazi_karsilastir'],
      [N, 'Yirmi iki gönderilmemiş mektup. Hepsi büyük harf. Hiçbirinde bir nokta bile yok.', 'son_mektup'],
      [N, 'Komiser ekranları yan yana tutuyor. Yazı kimin?'],
      ['nazli', 'Noktalı virgül. Güzel. Bu salonda kaç kişi kullanır, bilmiyorum.'],
      ['nazli', 'Ben kullanırım, evet. Ece de kullanır; senaryolarımdan öğrendi. Bir noktalama işaretiyle kimseyi asamazsınız.'],
      ['komiser', 'Bunda haklı. Bir işaret bir el yazısı değil. Bu hanımı bu mesaja, bu geceye bağlayan bir şey var mı?']],
      ipucu: 'Seni bu vapura kim çağırdı? Bir cümle bazen bir imzadır.',
      choices: [
        { t: 'İsimsiz e-postayı göster: “Son vapur kimseyi beklemez; ...” Romanının ilk cümlesi.', to: 'n4', if: 'delil_ilk_cumle', set: 'kanit_cumle' },
        { t: '“Başka bir şeyim yok.”', to: 'n_bos', set: 'kanit_eksik2' }] },

    n4: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'ece', 'yusuf'], lines: [
      [N, 'Telefonunu Komisere uzatıyorsun. İsimsiz e-posta. Saat 21.12. Seni bu vapura çağıran cümle.'],
      [N, '“Son vapur kimseyi beklemez; bu gece Cemal Ulubay her şeyi anlatacak.”'],
      [N, 'Bu cümleyi kim bilir? Rıza Kaptan’ın her akşam iskelede söylediği söz. Yirmi iki yıldır bir çekmecede bekleyen romanın ilk satırı. Aynı noktalı virgül, aynı yerde.'],
      [N, 'Ve gönderen adres. sonvapur2004. Yirmi iki yıl önce bir romanın bir yayınevine yollandığı adres.', 'delil_eposta_2004'],
      ['yusuf', 'Rıza Kaptan’ın sözü. Ama Rıza Kaptan noktalı virgül koymazdı söylerken. Onu yalnızca yazarken koyardı. Bir de kızı.'],
      [N, 'Komiser e-postayı okuyor. Sonra mesajı. Sonra kapının altından gelen kâğıdı, senin elinden alıp.'],
      [N, 'Sonra Nazlı’ya bakıyor. Uzun uzun.'],
      [N, 'Nazlı defterini kapatıyor. Kalemini kapatıyor. Kalemi babasının defterinin üstüne, tam ortaya, dikkatle yerleştiriyor.'],
      ['nazli', 'Bitirmeden durdurmak. Ne güzel bir işaret.'],
      [N, 'Sesi değişmiyor. Yalnızca yavaşlıyor. Bir romanın son bölümünü okuyan biri gibi; acele etmeden, çünkü bitmesini istemiyor.'],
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
      [N, 'Kemal Usta tezgâhın arkasında gözlerini kapatıyor. Fehime Teyze filesini göğsüne bastırıyor. Ece ağlamıyor; yalnızca bakıyor.'],
      [N, 'Ve sonra Nazlı bir şey daha söylüyor. Kimsenin sormadığı bir şey.'],
      ['nazli', 'Pazar gecesi. Tersane. Kaptan beni çağırdı. Bir sayfa uzattı: Rıza’nın kızı. “Git, kendin söyle” dedi. “Söylemezsen ben söylerim.”'],
      ['nazli', 'Sonra kalbini tuttu. Kalas kaygandı. Kaydı. Bileğini tuttum. Bir dakika.'],
      ['nazli', 'Bıraktım mı, kaydı mı, bilmiyorum. Bir dakika uzundur. Sonra 112’yi aradım, onun telefonundan. Sayfayı cebinden aldım. Kaçtım.'],
      ['nazli', 'Sonra ifademde onu katil yaptım. Ölüler kendilerini savunamaz. En kötüsü buydu. İlkinden de kötü.'],
      [N, 'Paltosunun iç cebinden dört kere katlanmış, mavi çizgili bir kâğıt çıkarıyor. Kenarı tırtıklı. Komisere uzatıyor.'],
      [N, 'Komiser kâğıdı açıyor. İri, yuvarlak bir yazı. Bastırarak. Rıza’nın kızı. İki kere.'],
      [N, 'Yusuf Reis bastonunu bırakıyor. Nazlı ona bakıyor. Rıza Kaptan’ın son sözlerini ona bu yaşlı adam söylemişti; şimdi ikisi de bunu hatırlıyor.', 'yusuf_soyledi'],
      [N, 'Rıza Kaptan’ın son sözlerini ona sen söylemiştin. Bitmedi, durdu. Nazlı sana bakıyor; o cümleyi şimdi kendi hayatına söylüyor gibi.', 'sen_soyledin'],
      [N, 'Bir hafta önce, pazar gecesi, ona git demiştin. Bir insanın sana anlatacak bir şeyi varsa dinle. Gitti. Dinledi. Sonra bileğini tuttu.', 'nazli_git'],
      [N, 'Komiser kelepçeyi çıkarıyor. Nazlı ellerini kendisi uzatıyor. Bilekleri ince, serin, kuru. Bir dakika boyunca bir başka bileği tutmuş bilekler.']],
      next: 'n5' },

    n5: { set: 'vapur', mood: 'safak', on: ['nazli', 'komiser'], lines: [
      [N, 'Vapur yeniden çalışıyor. Metin motoru çalıştırmış; kimse söylemeden. Kadıköy’e dönüyor.'],
      ['nazli', 'Bir şey soracağım. Romanın son cümlesini okudun.'],
      ['nazli', 'Kızı köşkün kapısını açtı ve babasının elini dümenden aldı; vapur bekledi.'],
      ['nazli', 'Yirmi iki yıldır değiştirmek istiyorum. Bu gece değiştireceğim, demiştim. Okuyucu orada olsun, demiştim.'],
      ['nazli', 'Okuyucu burada. Sen söyle. Ne yapayım son cümleyle?'],
      [N, 'Elinde bir kelepçe, dizinde bir defter. Kadıköy’ün ışıkları pencerelerde büyüyor. Bir kadın, bir romanın sonunu sana soruyor.']],
      ipucu: 'Bu son kararla hikâyenin sonu değişmez; yalnızca bir kadının o sonu nasıl taşıyacağı değişir.',
      choices: [
        { t: '“Değiştir. Kızı kalası iniyor, kimseyi beklemeden.”', to: 'n6', set: 'son_cumle_degistir', guven: { nazli: +1 } },
        { t: '“Değiştirme. Bitmedi, durdu. Babanın işareti kalsın.”', to: 'n6', set: 'son_cumle_kalsin' },
        { t: '“Son cümleyi ben yazacağım. Haberimin ilk cümlesi olarak.”', to: 'n6', set: 'son_cumle_sen', guven: { komiser: +1 } }] },

    n6: { set: 'vapur', mood: 'safak', on: ['nazli', 'komiser', 'metin'], lines: [
      ['nazli', 'Kalası iniyor. Kimseyi beklemeden. Peki. Babam kızardı; ama ben artık bekleyemem.', 'son_cumle_degistir'],
      ['nazli', 'Kalsın. Peki. Bitmedi, durdu. Ben de öyle; bitmedim, durdum.', 'son_cumle_kalsin'],
      ['nazli', 'Sen yaz. Peki. Babamın adını doğru yaz. Kaptan Hayri’nin adını da. İkisini de büyük harfle; ama bağırmadan.', 'son_cumle_sen'],
      [N, 'Kalemini sana uzatıyor. Dolma kalem, ağır, siyah. Komiser bir an itiraz edecek gibi oluyor; etmiyor.'],
      [N, 'Kalemi alıyorsun. Nazlı gülümsüyor; bu gece ilk kez gözleri de, ağzı da aynı anda.'],
      [N, 'Kemal Usta tezgâhtan bir bardak çay getiriyor. Nazlı’nın önüne koyuyor. Yanına iki şeker.'],
      ['kemal', 'On yedi yılda bana en çok teşekkür eden yolcuydun. Bu çay benden. Teşekkür etme bu sefer.'],
      [N, 'Nazlı çaya bakıyor. Kelepçeli elleriyle bardağı alıyor. Teşekkür etmiyor. Bir yudum içiyor.'],
      [N, 'Metin makine dairesinin kapısından sana bakıyor. Yüzü is içinde. Gülümsüyor.', 'metin>=3'],
      [N, 'Sen de. Bir haftanın bütün yorgunluğu o tek gülümsemede çözülüyor.', 'metin>=3'],
      [N, 'Vapur Kadıköy’e yanaşıyor. Gökyüzü ağarmaya başlamış. Köşkün korkuluğunda bir martı konuyor.'],
      [N, 'Tek ayaklı. Bir haftadır kimse görmemişti. Fikret döndü.']],
      next: 'v_tam' },

    n_bos: { set: 'vapur', mood: 'gece', on: ['nazli', 'komiser'], lines: [
      [N, 'Elinde ne varsa söylüyorsun. Saatler. Bir his.'],
      [N, 'Bir koku. Bir saç. Bir kalem izi, bir ses, bir bilek. Söyledikçe sesin inceliyor; her cümle bir öncekinden daha az şey taşıyor.'],
      [N, 'Komiser defterine yazıyor. Yazdığı satırlar kısa. Altını çizdiği tek şey Kaptanın adı; bir ölünün aklanması, bir yaşayanın suçlanmasından kolay.'],
      ['komiser', 'Anladım. Bunlar bir hikâye. İyi bir hikâye.'],
      ['komiser', 'Ama ben bir hikâyeyle kimseyi götüremem. Hele telefonu kendi cebinden çıkan birinin anlattığı hikâyeyle.'],
      [N, 'Bir şey eksik. Biliyorsun. Bu on günde bir yerde bir kapı vardı ve sen o kapıyı açmadın.'],
      [N, 'Bir soru vardı ve sormadın. Bir satır vardı ve okumadın.'],
      ['nazli', 'Gençtir. Çok yorgun. Hepimiz yorgunuz.'],
      ['nazli', 'Ben ifademi veririm, Komiser Hanım. Bir kere daha. Her şeyi. İstediğiniz kadar.'],
      [N, 'Nazlı sana bakıyor. Gülümsemiyor artık. Yalnızca bakıyor; bir yazarın, bir sahneyi yanlış oynayan bir oyuncuya bakışı. Ya da sahneyi tam istediği gibi oynayan birine.'],
      [N, 'Vapur Kadıköy’e yanaşıyor. Komiser herkese kalası inmelerini söylüyor. Teker teker. Nazlı en son iniyor.'],
      [N, 'Kalasın ortasında bir an durup denize bakıyor. Elinde babasının defteri. Sonra yürüyor. Arkasına bakmıyor.']],
      next: 'v_kanitsiz' },

    // ---------- Yanlış suçlamalar ----------
    w_ece: { set: 'vapur', mood: 'gece', on: ['ece', 'komiser', 'nazli'], lines: [
      [N, 'Ece’nin adını söylüyorsun. Topuk izleri. Küpe. Yirmi üçü yirmi. İki milyon. Kaçış.'],
      [N, 'Her şey yerli yerinde, bir senaryo gibi. Ece ağlamıyor. Yalnızca sana bakıyor; topuksuz ayakkabılarına, sonra sana.'],
      [N, 'Komiser delilleri soruyor. Sayıyorsun. Her biri doğru. Her biri bir yere gidiyor; ama hepsi yirmi üçü yirmide bitiyor, hiçbiri yirmi üçü otuza ulaşmıyor.'],
      ['ece', 'Ben sana anlattım. Sandalda. Her şeyi anlattım.', 'ece_sakladin'],
      ['ece', 'Pazar gecesi set çekimindeydim. Kırk kişi gördü. Kaptanı da mı ben öldürdüm?'],
      [N, 'Komiser kelepçeyi Ece’nin bileğine takıyor; yüzü taş gibi. Nazlı ayağa kalkıp Ece’nin omzuna paltosunu örtüyor. Çok şefkatli. Çok sakin.']],
      next: 'v_yanlis' },

    w_sevim: { set: 'vapur', mood: 'gece', on: ['sevim', 'komiser'], lines: [
      [N, 'Sevim Ulubay’ın adını söylüyorsun. Vasiyet. Avukat. Yirmi yıl açılmamış bir oda. Bir karının otuz yıllık nefreti.'],
      [N, 'Komiser soruyor: yirmi üçü yirmi sekizden otuz dörde kadar Sevim Hanım neredeydi? Salondaydı, diyorsun. Herkesin gözü önünde.'],
      [N, 'Komiser kalemini bir an havada tutuyor. Sevim eldivenlerini çıkarmıyor. Kalkıyor. Kendi ayağıyla Komisere doğru yürüyor.'],
      ['sevim', 'Avukatımı aramama izin verirsiniz herhalde. Bu hafta üçüncü kez arayacağım onu.'],
      ['sevim', 'İlkinde boşanmak için. İkincisinde bir vakıf için. Şimdi bunun için.'],
      [N, 'Salondan çıkarken sana dönüyor. “Defteri sana ben verdim” diyor. Sonra çıkıyor. Bora arkasından koşuyor.']],
      next: 'v_yanlis' },

    w_bora: { set: 'vapur', mood: 'gece', on: ['bora', 'komiser'], lines: [
      [N, 'Bora’nın adını söylüyorsun. Borç. Vasiyet. Islak ayakkabılar. Yirmi üçü kırkta bir kapı. Pazar gecesi tersanede bir araba.'],
      [N, 'Komiser soruyor: yirmi üçü kırkta kapıyı çaldıysa ve içeriden ses gelmediyse, o saatte babası zaten ölü değil miydi? Cevabın gecikiyor. Gecikmesi yeterli bir cevap.'],
      [N, 'Bora gülmeye başlıyor. Kısa, kuru, sonra uzun. Komiser kelepçeyi takarken bile gülüyor.'],
      ['bora', 'Tabii. Tabii ki ben. Kapısını çalan oğul. Bahis uygulamalarını sildim, biliyor musun? Boşuna.'],
      [N, 'Kalası inerken bir an duruyor, denize bakıyor. Sevim arkasından bakıyor; elini kaldırıyor, ne için kaldırdığını unutuyor.']],
      next: 'v_yanlis' },

    w_kemal: { set: 'vapur', mood: 'gece', on: ['kemal', 'komiser'], lines: [
      [N, 'Kemal Usta’nın adını söylüyorsun. 2009. Işık direği. İki parmak. On altı yıllık çay. Bir tutam tuz. Bir vakfın ilk adı.'],
      [N, 'Komiser yedek anahtarı soruyor. Gece yarısına kadar çividen hiç inmediğini herkes görmüş. Kemal Usta’nın yirmi üçü yirmi beşte köşkte Kaptana çay götürdüğünü de.'],
      [N, 'Kemal Usta bezini katlıyor. Semaverin musluğunu kapatıyor. Sonra üç parmaklı elini Komisere uzatıyor.'],
      ['kemal', 'Onu listene ben yazdırmıştım, değil mi? Yazmasaydın kimse bilmezdi. Adımı bile bilmezdi. Şimdi herkes bilecek; başka bir şey için.'],
      [N, 'Salondan çıkarken sana bakmıyor. Kemal Usta’nın son seferdeki çay ocağı soğuk kalıyor.']],
      next: 'v_yanlis' },

    w_metin: { set: 'vapur', mood: 'gece', on: ['metin', 'komiser'], lines: [
      [N, 'Metin’in adını söylüyorsun. Sesin kendi kulağına yabancı geliyor.'],
      [N, 'Kaptanın telefonundaki parmak izleri. Babasının kovulması. On altı yıl bir adamın salonunun kaloriferini yakmak. Motoru durduran el.'],
      [N, 'Metin kapının pervazında kımıldamıyor. Yüzü bembeyaz. Bir şey söylemiyor; söyleyemiyor.'],
      [N, 'Komiser kalemini bırakıyor. “Yirmi üçü kırkta bir basamakta simit yiyordu” diyor. “Pazar gecesi. Kaydı var. Perşembe gecesi makine dairesindeydi; siz yanındaydınız belki.”'],
      [N, 'Yine de bir şey söylemen gerekiyor; söylediğini geri alamıyorsun. Bir isim bir kere söylenir.'],
      ['metin', 'Simit için. Bir basamak için. Sen de.'],
      [N, 'Makine dairesine iniyor. Motor bir daha çalışmıyor; vapuru Kadıköy’e bir römorkör çekiyor. Metin kalası en son iniyor ve sana bakmıyor.']],
      next: 'v_yanlis' },

    w_hayri: { set: 'vapur', mood: 'gece', on: ['komiser', 'yusuf'], lines: [
      [N, 'Kaptan Hayri’nin adını söylüyorsun. Şehrin söylediği gibi. Bir itiraf, bir kalas, bir atlayış.'],
      [N, 'Kolay bir isim. Bir ölü itiraz etmez. Savcı memnun, basın memnun, herkes memnun.'],
      [N, 'Komiser bir an hiçbir şey söylemiyor. Sonra defterini kapatıyor. Yavaşça. Bir tabutun kapağını kapatır gibi.'],
      ['komiser', 'Kalem izini gördünüz. Yirmi üçü yirmi dokuzda köşkteydi.', 'delil_kalem_izi'],
      ['komiser', 'Siz de mi? Peki. Ben de bir kere kolay olanı seçerim belki. Bu gece değil ama; bu gece sizin geceniz.'],
      [N, 'Yusuf Reis bastonunu yere vuruyor. Bir kere. Sesi salonun her köşesine ulaşıyor. Sonra kalkıp güverteye çıkıyor; arkasına bakmadan.'],
      [N, 'Kemal Usta bir bardak çayı tezgâhın kenarına, kimsenin olmadığı yere koyuyor. Şekersiz.']],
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
