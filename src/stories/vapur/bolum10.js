import { N } from '../_ortak.js';
import { komiser, yusuf, fehime } from './kadro.js';
import { sonlar } from './sonlar.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 10: "Son Düdük" (perşembe, sezon finali)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: iskele/gece (Karaköy), vapur/gece ve vapur/gergin (salon), vapur_guverte/gece, vapur/safak.
// KARAKTERLER: komiser, nazli, metin, kemal, ece, sevim, bora, yusuf, fehime.
// Büyük kararlar: k10_nazli / k10_metin / k10_son (k1: kalası kiminle geçiyorsun), k10_son_* (k6: suçlama; yalnızca açılmış sonlar).
// Hangi sonun açıldığı: sonlar.js’in başındaki tablo. Kapılar bu bölümde bayrağa çevrilir:
//   zincir_tam / zincir_eksik (k2z), okuyucu_acik (k1n), sahne_acik (k3s), metin_acik (k4m); komiser<=3 iken 7. bölümde Nazlı’nın mesajını sakladıysan ve ayrıca Komiser’den bir şey daha esirgediysen
//   (k3_sus, k4_yaz ya da k5_hayri_sakla) z_kendin zorunlu.
// Mini oyunlar: k2sira (Komiser’le geceyi baştan kur), n1 (kanıt: Nazlı’ya ilk neyi gösteriyorsun).

export const cast = { komiser, yusuf, fehime };

const ANIM = {
  dosya: [
    [N, 'İlk gece Nazlı’nın dosyasını açmış, romanın ilk cümlesini okumuştun.', 'k1_dosya_bak'],
    [N, 'İlk gece Nazlı’nın dosyasına dokunmamıştın. Emanet emanetti.', 'k1_dosya_kapali']],
  telefon: [
    [N, 'Cebinden çıkan telefonu açmış, 23.31’i kendi gözünle görmüştün.', 'k2_telefon_bak'],
    [N, 'Cebinden çıkan telefona dokunmadan teslim etmiştin.', 'k2_telefon_teslim']],
  komiser: [
    [N, 'Kadıköy’de Komiser’e Nazlı’dan şüphelendiğini söylemiştin.', 'k3_hepsi'],
    [N, 'Kadıköy’de Komiser’e yalnızca saatleri anlatmıştın.', 'k3_saat'],
    [N, 'Kadıköy’de Komiser’e hiçbir şey anlatmamış, avukat istemiştin.', 'k3_sus']]
};

export const bolum10 = {
  start: 'k0',
  gorevler: [
    { id: 'v10_son', ad: 'Son sefer', alt: 'Aynı saat, aynı salon, aynı çay. Bu sefer herkes geçen perşembeki yerinde.',
      adimlar: [{ id: 'kalas', ad: 'Kalası geç' }, { id: 'saat', ad: 'Geceyi baştan kur' }, { id: 'suclama', ad: 'Bir ad söyle' }], gerek: 2,
      odul: { guven: { komiser: +1 }, not: 'Komiser Feride kasketine dokunup sana selam verdi.' } }],
  onceki: [
    ['Rıza Kaptan’ın defterini Komiser’e verdin.', 'k9_defter_komiser'],
    ['Rıza Kaptan’ın defterini Nazlı’ya verdin.', 'k9_defter_nazli'],
    ['Rıza Kaptan’ın defteri montunun iç cebinde.', 'k9_defter_sende'],
    ['Yusuf Reis, Rıza Kaptan’ın son sözünü kızına söyledi.', 'k9_yusuf_soyle'],
    ['Rıza Kaptan’ın son sözünü Nazlı’ya sen söyledin.', 'k9_sen_soyle'],
    ['Rıza Kaptan’ın son sözünü son sefere sakladın.', 'k9_soyleme']],
  nodes: {
    k0: { set: 'vapur', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısına on var. Kemal Usta tepsiye ince belli bir bardak ve üç kesme şeker koyuyor.'],
      [N, 'Bu sefer bardağı Birinci Mevki’ye kimse götürmüyor. Tepsi salonun ortasındaki masada bekliyor.'],
      [N, 'Herkes bir ad bekliyor. Herkes sana bakıyor.'],
      [N, 'Elli dakika önce kalasın başındaydın.']],
      next: 'k1' },

    k1: { set: 'iskele', mood: 'gece', bolum: 'Bölüm 10 · Son Düdük', on: ['nazli', 'metin', 'komiser'], lines: [
      [N, 'Perşembe, saat on bir. Karaköy iskelesinde Nilüfer Hanım son seferine hazırlanıyor. Bacasına siyah bir kurdele bağlanmış, gişenin camında bir afiş var: “1961’den bu geceye.”'],
      [N, 'Köşkte şirketten gelen genç bir kaptan duruyor; Kaptan Hayri’nin yerinde, kasketi fazla yeni.'],
      [N, 'Kalasın başında Metin halatı babaya sarıyor. Elleri yine gres içinde; avucundaki sargı kararmış.'],
      [N, 'Nazlı şemsiyesiz, koyu paltosuyla kalasın başında bekliyor. Yanında bir memur var.', 'k8_cagir'],
      [N, 'Nazlı şemsiyesiz, koyu paltosuyla kalasın başında bekliyor. Söz verdiği gibi.', '!k8_cagir'],
      ['komiser', 'Herkes geçen perşembe nasıl bindiyse öyle binecek. Siz de. Ama bu sefer kiminle bineceğinizi siz seçin.']],
      soru: 'Kalası kiminle geçiyorsun?',
      ipucu: 'Kiminle bindiğin, salonda kimin gözünün sende olacağını belirler.',
      choices: [
        { t: 'Nazlı’nın yanına git. Kalası birlikte geçin.', to: 'k1a', set: ['k10_nazli', 'nazliyla_bindin'], adim: 'v10_son.kalas',
          buyuk: 'Son seferde kalası Nazlı’yla geçtin.' },
        { t: 'Metin’in halatı bitirmesini bekle; onunla bin.', to: 'k1b', set: ['k10_metin', 'metinle_bindin10'], guven: { metin: +1 }, adim: 'v10_son.kalas',
          buyuk: 'Son seferde kalası Metin’le geçtin.' },
        { t: 'Herkesin binmesini bekle. En son sen bin.', to: 'k1c', set: ['k10_son', 'son_binen'], guven: { komiser: +1 }, adim: 'v10_son.kalas',
          buyuk: 'Son seferde kalası en son sen geçtin.' }] },

    k1a: { set: 'iskele', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı yanına geldiğini görünce koluna girmiyor ama adımını sana uyduruyor. Düz tabanlı ayakkabıları kalasta hiç ses çıkarmıyor.'],
      ['nazli', 'Geçen perşembe bu kalası tek başıma geçtim. Dosyamı göğsüme bastırarak. Bu gece elim boş.'],
      ['nazli', 'Kalasın başında bekleyeceğim demiştim. Bekledim.']],
      next: 'k1g' },

    k1b: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      ['metin', 'Son vapur bu. Binecek misin, bakacak mısın?'],
      [N, 'Gülüyorsun; ilk gece de böyle sormuştu. Metin halatın son düğümünü atıp elini sana uzatıyor, gresi görüp vazgeçmiyor bu sefer.'],
      ['metin', 'On biri otuz sekizde motoru durduracağım. Korkma. Bu sefer durduran benim.']],
      next: 'k1g' },

    k1c: { set: 'iskele', mood: 'gece', on: ['komiser', 'fehime'], lines: [
      [N, 'Herkes biniyor. Fehime Teyze kalası geçerken iskele babasının üstüne bir mandalina bırakıyor; üstüne kurşun kalemle “Kaptana” yazmış.'],
      ['komiser', 'En son siz. Kaptan gibi. Kaptan en son iner, en son biner.'],
      [N, 'Kalası geçerken arkana bakıyorsun. İskele bomboş; bankın tahtasında üç çizgi dumanlı bir vapur.']],
      next: 'k1g' },

    k1g: { route: [['!k9_defter_nazli', 'k2'], ['nazli<=3', 'k2'], ['', 'k1n']] },

    k1n: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Salona girmeden önce Nazlı seni kolundan tutuyor. Paltosunun iç cebinden Rıza Kaptan’ın defterini çıkarıyor; kapağındaki çapa ışıkta parlıyor.'],
      ['nazli', 'Dün gece bütün yolcuları okudum. Babamın hepsini. Benim uydurduklarımı da yazmış, adımın baş harfiyle.'],
      ['nazli', 'Bu gece ne olursa olsun, bir şeyi bil. Bana bu defteri sen verdin. Kimse vermedi; sen verdin.']],
      ipucu: 'Nazlı bir şeyi kabul etmeye hazırlanıyor. Ama yalnızca güvendiği birinin önünde.',
      choices: [
        { t: 'Elini defterin kapağına koy. Bir şey söyleme.', to: 'k2', set: 'okuyucu_acik', guven: { nazli: +1 } }] },

    k2: { set: 'vapur', mood: 'gece', on: ['komiser', 'nazli', 'ece', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Yolcu salonu geçen perşembeki gibi yarı karanlık. Floresanların yarısı titriyor; bunu da Komiser istemiş.'],
      [N, 'Sevim Hanım en önde, Bora en arkada, Ece cam kenarında. Nazlı sobanın yanına oturup dosyasını dizine koyuyor. Kemal Usta semaverin başında.'],
      [N, 'Fehime Teyze arka sırada, filesi kucağında. Yanında Yusuf Reis, bastonu dizlerinin arasında.'],
      ['komiser', 'Vapur kalkmadan beş dakikanız var. Bir şeye bir kere daha bakmak istiyorsanız şimdi.']],
      ipucu: 'Bir işaret eksikse şimdi tamamlayabilirsin. Ama yalnızca bir tanesini.',
      choices: [
        { t: 'Komiser’e: “Telefon raporunu bir kere daha görebilir miyim?”', to: 'k2a', set: 'son_hazirlik', if: '!delil_zamanli', delil: 'zamanli' },
        { t: 'Sevim’e: “Cemal Bey’in mesajlarını bir kere daha gösterir misiniz?”', to: 'k2b', set: 'son_hazirlik', if: '!delil_noktali_virgul', delil: 'noktali_virgul' },
        { t: 'Nazlı’ya: “Romanın ilk sayfasını görebilir miyim?”', to: 'k2c', set: 'son_hazirlik', if: '!delil_ilk_cumle', delil: 'ilk_cumle' },
        { t: 'Hiçbir şey. Hazırsın.', to: 'k2sira', set: 'hazir' }] },

    k2a: { set: 'vapur', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser raporu açıp üçüncü sayfayı gösteriyor: “23.50 mesajı, zamanlanmış gönderim. Oluşturulma: 23.31.” 23.31’den sonra ekran hiç açılmamış.']],
      next: 'k2sira' },

    k2b: { set: 'vapur', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim telefonunu uzatıyor. Yıllar boyunca hep büyük harf, tek bir noktalama yok. Geçen perşembenin mesajında ise “kilitledim”den sonra küçük, kıvrık bir noktalı virgül.']],
      next: 'k2sira' },

    k2c: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı bir an duraksıyor, sonra dosyasını açıp ilk sayfayı uzatıyor. “Son vapur kimseyi beklemez.” Sana gelen e-postanın ilk cümlesi, harfi harfine.']],
      next: 'k2sira' },

    k2sira: { set: 'vapur', mood: 'gece', on: ['komiser'], lines: [
      ['komiser', 'Vapur kalkınca her şey geçen perşembe nasılsa öyle olacak. Önce siz bana sırayı söyleyin. Kimse şaşırmasın.']],
      ipucu: 'Bu geceyi bir kere yaşadın. Şimdi sırayı sen kuruyorsun.',
      oyun: { tur: 'sira', soru: 'Geçen perşembe gecesini Komiser’e sırayla kur.', hata: 3,
        kartlar: ['Cemal salona girip kapıyı içeriden kilitliyor', 'Kemal Usta ilk çayı götürüyor', 'Fırtına çıkıyor, senarist lavaboya gidiyor', 'Motor duruyor', 'İki telefona aynı mesaj düşüyor', 'Kemal Usta yedek anahtarla kapıyı açıyor'],
        sonucMetni: { dogru: 'Komiser defterini kapatıyor. “Tamam” diyor. “Başlayalım.”', yanlis: 'Komiser iki kartın yerini değiştiriyor. “Böyle” diyor. “Başlayalım.”' } },
      choices: [
        { t: 'Sırayı doğru kurdun.', to: 'k2z', sonuc: 'dogru', set: 'k10_sira_dogru', adim: 'v10_son.saat' },
        { t: 'Komiser sırayı düzeltti.', to: 'k2z', set: 'k10_sira_duzelt' }] },

    k2z: { route: [['!delil_zamanli', 'k2x'], ['!delil_noktali_virgul', 'k2x'], ['!delil_ilk_cumle', 'k2x'], ['', 'k2t']] },

    k2t: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Defterinin son sayfasına üç şey yazıyorsun: 23.31, noktalı virgül, ilk cümle. Üçünün altını çiziyorsun. Elin titremiyor.']],
      ipucu: 'Üç işaret sende. Sırayla göstermek senin elinde.',
      choices: [
        { t: 'Defteri kapat, kalemi cebine koy.', to: 'k3', set: 'zincir_tam' }] },

    k2x: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Defterinin son sayfasına bildiklerini yazıyorsun. Bir yerinde boşluk var; bir işaret eksik ve onu bu gece kimse sana vermeyecek.']],
      ipucu: 'Bir işaret eksik. Bunu bilmek de bir şey.',
      choices: [
        { t: 'Defteri kapat. Elindekiyle gideceksin.', to: 'k3', set: 'zincir_eksik' }] },

    k3: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'kemal'], lines: [
      [N, 'Vapur düdüğünü çalıp iskeleden ayrılıyor. Birinci Mevki’nin kapısını Komiser’in memuru kilitliyor; içeride kimse yok.'],
      [N, 'On biri yirmi iki. Kemal Usta tepsiye ince belli bir bardak ve üç kesme şeker koyup koridora dönüyor, iki dakika sonra boş tepsiyle geri geliyor.'],
      [N, 'Aynı dakikada Komiser telefonundan bir numara arıyor. Sobanın yanında Nazlı’nın telefonu titriyor. Nazlı iki dakika dinliyor, sonra yalnızca “Tamam” diyor.'],
      [N, 'On biri yirmi sekiz. Fırtına yok; onun yerine köşkten tek, uzun bir düdük geliyor.'],
      ['komiser', 'Nazlı Hanım. Geçen perşembe bu saatte ne yaptıysanız onu yapın.'],
      ['nazli', 'Midem. Bu vapurlar her seferinde. Lavaboya gidiyorum.'],
      [N, 'Nazlı kalkıyor. Lavabo koridoruna değil, salonun arka kapısına yürüyor. Kimse onu durdurmuyor.']],
      ipucu: 'Geçen perşembe bu anı kaçırdın. Bu gece nereden baktığın, ne göreceğini belirler.',
      choices: [
        { t: 'Arka kapıdan güverteye çık, peşinden git.', to: 'k3a', set: 'guverteye_ciktin10' },
        { t: 'Salonda kal. Fehime Teyze’nin yanına otur.', to: 'k3b', set: 'salonda_kaldin10' },
        { t: 'Köşke çık. Kaptan Hayri’nin camından bak.', to: 'k3c', set: 'koske_ciktin10' }] },

    k3a: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Güverte ıslak ama yağmur yok. Nazlı şemsiyesiz, sürgülü kapıya yürüyor ve bir parmak aralık duran kapının kenarına elini koyuyor.'],
      ['nazli', 'Telefonda “Güverteden gel” dedi. “Koridorda Sevim görür.” Ben de güverteden geldim.'],
      [N, 'Nazlı kapıyı itip içeri bakıyor. Birinci Mevki boş; masada yeşil abajur yanıyor. Bir süre kıpırdamadan duruyor.']],
      next: 'k3g' },

    k3b: { set: 'vapur', mood: 'gece', on: ['fehime', 'yusuf'], lines: [
      [N, 'Fehime Teyze’nin yanına oturuyorsun. Kadın gözlerini kapatmış; ama Nazlı arka kapıdan çıkarken bir gözünü açıyor.'],
      ['fehime', 'Arka kapı, evladım. Geçen perşembe de oradan çıktı. Ben söyledim Komiser’e, bu gece de söylerim.', 'k8_fehime_tanik'],
      ['fehime', 'Arka kapı, evladım. Bir göz açık uyurum ben.', 'k8_fehime_birak'],
      ['yusuf', 'Rıza da öyle uyurdu köşkte. Bir gözü denizde.']],
      next: 'k3g' },

    k3c: { set: 'vapur_guverte', mood: 'gece', lines: [
      [N, 'Köşkün dar merdivenini çıkıyorsun. Genç kaptan sana yer açıyor. Camdan aşağıda güverte, sürgülü kapı ve şemsiyesiz bir kadın görünüyor.'],
      [N, 'Kaptan Hayri geçen perşembe tam burada durmuş, bunu görmüş ve seyir defterine yazmıştı: “23.29. Güvertede bir kadın.”'],
      [N, 'Nazlı aşağıda başını kaldırıp köşke bakıyor. Seni görünce başını hafifçe eğiyor; kaptana selam verir gibi.']],
      next: 'k3g' },

    k3g: { route: [['!delil_sahne41', 'k4'], ['ece<=2', 'k4'], ['', 'k3s']] },

    k3s: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      [N, 'Salona dönerken Ece cam kenarından kolunu tutuyor. Sesini kısmış.'],
      ['ece', 'Bu gece her şey Sahne 41 gibi, fark ettin mi? Yapımcı yere yığılır, herkes ölü sanır. Cemal Bey bunu gerçekten oynamak istiyordu. “Bir gün gerçek olacak” derdi.'],
      ['ece', 'Belki deliriyorum. Ama ben bu gece hâlâ o kapının açılıp onun içeri gireceğini bekliyorum.']],
      ipucu: 'Ece bir sahneye inanıyor. Senin de içinde bir yerde bir şüphe var.',
      choices: [
        { t: '“Ben de bekliyorum, Ece.”', to: 'k4', set: 'sahne_acik', guven: { ece: +1 } }] },

    k4: { set: 'vapur', mood: 'gergin', on: ['metin', 'komiser', 'nazli'], lines: [
      [N, 'On biri otuz dört. Nazlı arka kapıdan dönüyor. Saçları bu gece kuru; yağmur yok. Peçeteyle boynunu siliyor, peçeteyi dört kez katlayıp cebine koyuyor.'],
      [N, 'On biri otuz sekiz. Ayağının altındaki titreşim bir kez takılıyor, iki kez takılıyor ve duruyor. Metin makine dairesinin kapısında beliriyor.'],
      ['metin', 'Motoru ben durdurdum. Geçen perşembe de bu saatte durdu. Ve bu saatte Kaptan Hayri köşkteydi, telsizin başında bağırıyordu. Ben duydum.'],
      [N, 'Bora en arka sıradan kalkıyor. “On biri kırkta babamın sürgülü kapısını çaldım” diyor herkesin önünde. “Kimse açmadı. Pervazda dört kere katlanmış ıslak bir peçete vardı.”', 'bora_tanik'],
      [N, 'Metin makine dairesinin kapısında duruyor, gözüyle seni buluyor.']],
      ipucu: 'Metin sana bakıyor. Bu gece ona nasıl karşılık verdiğin, bu hikâye bittiğinde nerede olacağını belirleyebilir.',
      choices: [
        { t: 'Kapıya git, elini bir saniye tut. Sonra salonun ortasına dön.', to: 'k4r', set: 'metinin_elini_tuttun', guven: { metin: +1 } },
        { t: 'Başınla kapıyı göster: “Orada kal. Kimse çıkmasın.”', to: 'k4r', set: 'metin_kapida10', guven: { komiser: +1 } },
        { t: 'Gözlerinle “sonra” de. Şimdi değil.', to: 'k4r', set: 'sonra_metin' }] },

    k4r: { route: [['metin<=3', 'k5'], ['k6_opus', 'k4m'], ['iskelede_opustun', 'k4m'], ['', 'k5']] },

    k4m: { set: 'vapur', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Metin kapıdan çekilirken fısıldıyor; yalnızca sen duyuyorsun.'],
      ['metin', 'Bu bittiğinde bir şey yazmak zorunda değilsin. Bunu bil. Ben seni yazdığın için sevmedim.']],
      ipucu: 'Metin sana bir kapı gösteriyor. Kapıdan geçmek bir haberi bırakmak demek olabilir.',
      choices: [
        { t: 'Avucundaki sargıya bir an dokun.', to: 'k5', set: 'metin_acik', guven: { metin: +1 } }] },

    k5: { set: 'vapur', mood: 'gergin', on: ['sevim', 'nazli', 'komiser', 'kemal'], lines: [
      [N, 'On biri elli. Komiser kendi telefonundan bir mesaj gönderiyor. Sevim’in ve Nazlı’nın telefonları aynı anda titriyor.'],
      ['sevim', '“Kapıyı kilitledim; kimse gelmesin.” Aynısı. Aynı noktalı virgül.'],
      [N, 'Nazlı telefonuna bakmıyor. Gözü saatte.'],
      [N, 'Gece yarısını beş geçe Kemal Usta ikinci çayı alıp koridora yürüyor, kapının önünde durup tepsiyi yere bırakıyor. Bu sefer düşürmüyor.'],
      ['kemal', 'Ben buradan ötesini yapamam. Geçen perşembe bu kapıyı ben açtım. Bu gece biri bir ad söylesin.']],
      route: [['komiser>=4', 'k6'], ['!k7_sakla', 'k6'], ['k3_sus', 'z_kendin'], ['k4_yaz', 'z_kendin'], ['k5_hayri_sakla', 'z_kendin'], ['', 'k6']] },

    z_kendin: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli'], lines: [
      [N, 'Salonun kapısında iki adam beliriyor; savcılıktan. Komiser’e bir kâğıt uzatıyorlar. Komiser okuyup gözlerini kapatıyor.'],
      ['komiser', 'Canlandırmayı onlar devralıyor. Size bu gece söz hakkı vermediler. Bunu ben istemedim; ama size bir kere bile tam güvenemedim, siz de bana.'],
      [N, 'Adamlardan biri defterini açıyor. Her saatin yanına bir ad yazıyor: senin adını. Telefon senin cebinden çıktı. Kaptan’ı sen bekledin.'],
      [N, 'Sobanın yanında Nazlı başını kaldırıp sana bakıyor. Bakışında acıma var.']],
      ipucu: 'Bu kapıyı on gün boyunca sen kapattın.',
      choices: [
        { t: 'Ellerini kaldır.', to: 'ep_kendin', set: 'k10_son_kendin', adim: 'v10_son.suclama',
          buyuk: 'Son seferde bir ad söyleyemedin.' }] },

    k6: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'ece', 'sevim', 'bora', 'kemal'], soru: 'Cemal Ulubay’ı kim öldürdü?', adim: 'v10_son.suclama', lines: [
      [N, 'Saat biri geçiyor. Vapur Kadıköy’e yanaşmadı; Komiser’in isteğiyle kaptan makineleri yavaşa almış, Moda açıklarında daire çiziyor.'],
      [N, 'Salondaki herkes sana dönüyor. Komiser kasketini çıkarıp masaya koyuyor; bu gece ilk kez.'],
      ['komiser', 'Söyleyin. Bir ad. Sonra kanıtlayın ya da susun.'],
      [N, 'Ece cam kenarında nefesini tutuyor. Sevim eldivenini çıkarmış. Bora başını ellerinden kaldırmış. Kemal Usta’nın üç parmağı tepsinin kenarında.'],
      [N, 'Nazlı sobanın yanında, defterini dizinde tutuyor. Kalemi elinde, bir cümlenin sonunda bekler gibi.']],
      ipucu: 'On gün boyunca verdiğin kararlar bu salonda bazı kapıları açtı, bazılarını kapattı.',
      choices: [
        { t: '“Nazlı Erk.” Sırayla göster.', to: 'n1', if: 'zincir_tam', set: 'k10_son_tam',
          buyuk: 'Son seferde Nazlı Erk’in adını söyledin ve kanıtlarını sırayla dizdin.' },
        { t: '“Nazlı Erk.”', to: 'n_bos', if: 'zincir_eksik', set: 'k10_son_kanitsiz',
          buyuk: 'Son seferde Nazlı Erk’in adını söyledin, ama bir işaretin eksikti.' },
        { t: '“Kaptan Hayri. Şehrin dediği gibi. Manşetimin arkasındayım.”', to: 'ep_yanlis', if: 'k7_haber_hayri', set: 'k10_son_yanlis',
          buyuk: 'Son seferde manşetinin arkasında durdun.' },
        { t: 'Kimseyi suçlama. Dolma kalemini Nazlı’ya uzat.', to: 'ep_okuyucu', if: 'okuyucu_acik', set: 'k10_son_okuyucu',
          buyuk: 'Son seferde adı Nazlı’nın kendisinin söylemesini bekledin.' },
        { t: 'Defterini Komiser’e ver. “Gerisi sizin.” Metin’in yanına git.', to: 'ep_metin', if: 'metin_acik', set: 'k10_son_metin',
          buyuk: 'Son seferde haberi bırakıp Metin’in yanına gittin.' },
        { t: '“Kimse. Cemal Ulubay ölmedi; Sahne 41’i oynuyor.”', to: 'ep_sapma', if: 'sahne_acik', set: 'k10_son_sapma',
          buyuk: 'Son seferde Sahne 41’e inandın.' },
        { t: '“Martı. Fikret. Bütün gece oradaydı.”', to: 'ep_komik', if: 'fikret>=4', set: 'k10_son_komik',
          buyuk: 'Son seferde bir martıyı suçladın.' }] },

    n1: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser'], lines: [
      [N, 'Nazlı kalemini dosyasının üstüne bırakıyor. “Göster” diyor. “Okuyucular hep kanıt ister.”']],
      ipucu: 'Bir zincirin ilk halkası saat, ikincisi bir işaret, üçüncüsü bir cümle.',
      oyun: { tur: 'kanit', kim: 'nazli', soru: 'Nazlı’ya ilk neyi gösteriyorsun?', esyalar: [
        { id: 'zaman', delil: 'zamanli', sonuc: 'dogru', tepki: '“Planlandı: 23.31.” Komiser telefonu masaya koyuyor. “Cemal o saatte ölmüştü” diyor. “Ve biri onun yerine bir mesaj kurdu.”' },
        { id: 'virgul', delil: 'noktali_virgul', sonuc: 'dogru', tepki: 'Sevim telefonunu kaldırıyor. “Ömründe noktalama kullanmadı” diyor. “Bu mesajda bir noktalı virgül var.” Nazlı’nın kalemi kıpırdamıyor.' },
        { id: 'cumle', delil: 'ilk_cumle', sonuc: 'dogru', tepki: '“Son vapur kimseyi beklemez.” E-postanın, romanın ve Rıza Kaptan’ın cümlesi. Nazlı gözlerini kapatıyor.' },
        { id: 'kalem', ad: 'Kendi kalemin', t: 'Mavi, ucu çiğnenmiş bir gazeteci kalemi.', sonuc: 'komik', tepki: 'Nazlı kalemine bakıyor. “Benimki daha iyi yazar” diyor. Kimse gülmüyor.' }] },
      choices: [
        { t: 'Üç işareti sırayla gösterdin.', to: 'n3', sonuc: 'dogru', set: 'k10_zincir_gosterdi' },
        { t: 'Önce kalemini gösterdin, sonra üçünü.', to: 'n3', set: 'k10_zincir_kalem' }] },

    n3: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser', 'yusuf'], lines: [
      [N, 'Üç işareti yan yana koyuyorsun: 23.31, noktalı virgül, ilk cümle. Nazlı’nın parmakları dosyasının lastiğinde duruyor.'],
      [N, 'Komiser kalem izinin fotoğrafını masaya koyuyor: “23.29. Güvertede bir kadın. Rıza’nın kızı.” İki kere üstünden geçilmiş.', 'delil_kalem_izi'],
      ['fehime', 'Arka kapıdan çıktın, kızım. Ben gördüm. Sırılsıklam döndün.', 'k8_fehime_tanik'],
      [N, 'Yusuf Reis’e bakıyorsun. Yaşlı tayfa başını sallıyor.', 'k9_soyleme'],
      ['yusuf', 'Kızım. Baban köşkte elimi tuttu. “Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”', 'k9_soyleme'],
      [N, 'Nazlı’nın yüzü ilk kez bütünüyle kırılıyor. Kalemi elinden kayıp yere düşüyor ve kimse almıyor.', 'k9_soyleme'],
      [N, 'Nazlı uzun bir süre sobanın camına bakıyor. Sonra dosyasını kapatıp dizinden indiriyor.'],
      [N, 'Lombozların dışı griye dönmeye başlamış. Saat beşe geliyor; saatlerdir Moda açıklarında dönen vapurun çayları çoktan soğudu. Komiser kaptana haber yolluyor: “Kadıköy.”']],
      next: 'n4' },

    n4: { set: 'vapur', mood: 'gergin', on: ['nazli', 'komiser'], lines: [
      ['nazli', 'On biri yirmi ikide aradı. “Güverteden gel, sana bir şey söyleyeceğim” dedi. Adımı söyleyecek sandım. Yirmi yıl sonra, jenerikte, en başta.'],
      ['nazli', 'Ödülü gösterdi. “Senin hikâyen, benim ödülüm” dedi. “Jenerikte ışıkçıdan sonra yazarız.” Bir şey daha söyleyecekti. Dinlemedim. Bir kere vurdum.'],
      [N, 'Salonda kimse kıpırdamıyor. Kemal Usta’nın tepsisindeki bardak hafifçe titriyor.'],
      ['nazli', 'Telefonu aldım. Mesajı kurdum. Ödülü peçeteyle sildim, peçeteyi dört kere katladım. Karanlıkta telefonu senin montuna koydum. Bir gazeteci lazımdı bana; hem yazacak hem şüphelenilecek.'],
      ['nazli', 'Pazar gecesi Kaptan “Git, kendin söyle” dedi. “Ben arkandan gelirim. Söylemezsen ben söylerim.” Sonra kalbini tuttu, kalastan kaydı. Bileğini bir dakika tuttum. Bıraktım mı, kaydı mı, bilmiyorum.'],
      [N, 'Paltosunun iç cebinden dört kez katlanmış, mavi çizgili bir sayfa çıkarıp Komiser’e uzatıyor. Kaptan’ın yırtık sayfası.'],
      ['nazli', 'Sonra ifademde onu katil yaptım. Bunların içinde en kötüsü buydu.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Devam et.', y: 0, cevap: 'Ediyorum.' }, { t: 'Yeter, Nazlı.', y: 1, cevap: 'Yetmez. Sonuna kadar.' }, { t: 'Yalan.', y: -1, cevap: 'Bu gece değil.' }] }],
      next: 'n5' },

    n5: { set: 'vapur', mood: 'safak', on: ['nazli', 'komiser'], lines: [
      [N, 'Kadıköy’e yaklaşırken gün ağarıyor. Nazlı ellerini Komiser’e uzatmış bekliyor ama gözü sende.'],
      ['nazli', 'Romanın son cümlesini değiştireceğimi söylemiştim. “Kızı köşkün kapısını açtı ve babasının elini dümenden aldı; vapur bekledi;” Söyle. Değiştireyim mi?']],
      ipucu: 'Bir romanın son cümlesi, onu yazan kadının nasıl hatırlanacağını değiştirir.',
      choices: [
        { t: '“Değiştir. Kızı kalası iniyor, kimseyi beklemeden.”', to: 'ep_tam', set: 'son_cumle_degistir' },
        { t: '“Değiştirme. Bitmedi, durdu. Babanın işareti kalsın.”', to: 'ep_tam', set: 'son_cumle_kalsin' },
        { t: '“Son cümleyi ben yazacağım. Haberimin ilk cümlesi olarak.”', to: 'ep_tam', set: 'son_cumle_sen' }] },

    n_bos: { set: 'vapur', mood: 'gece', on: ['nazli', 'komiser'], lines: [
      [N, 'Nazlı’nın adını söylüyorsun. Elindekileri bir bir diziyorsun; ıslak saç, peçete, bergamot. Ama zincirin bir halkası eksik.'],
      ['nazli', 'Islak saç. Peçete. Bir koku. Bunlar bir romanın malzemesi, bir davanın değil.'],
      ['komiser', 'Haklı. Bunlarla onu bir gece tutarım, bir mahkemede tutamam.'],
      [N, 'Nazlı sobanın yanında, dimdik oturuyor. Kalemini kaldırıyor ve defterine bir şey yazıyor; cümlenin sonuna nokta ile virgülü birlikte koyuyor.']],
      next: 'ep_kanitsiz' },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_tam: { set: 'vapur', mood: 'safak', on: ['nazli', 'komiser'], lines: [
      [N, 'Nazlı kalemini kaldırıp cümleyi yazıyor. Komiser kelepçeyi masaya koyuyor ama takmıyor; önce cümlenin bitmesini bekliyor.'],
      ...ANIM.dosya, ...ANIM.telefon, ...ANIM.komiser,
      [N, 'Bora’nın parasını geri itmiştin; babasının masalarından biri olmamıştın.', 'k4_bora_ret'],
      [N, 'Kaptan’ın sırrını tutmuştun. Komiser bunu biliyor; bu gece yine de yanında durdu.', 'k5_hayri_sakla'],
      [N, 'Şehir Kaptan Hayri’yi katil diye yazarken sen bir soru sormuştun.', 'k7_haber_soru'],
      [N, 'Fehime Teyze’yi konuşturmuştun. Kaptan’ın hatırına, herkesin önünde konuştu.', 'k8_fehime_tanik']],
      next: 'v_tam' },

    ep_kanitsiz: { set: 'vapur', mood: 'gece', on: ['nazli', 'komiser'], lines: [
      [N, 'Kadıköy’e yanaşırken Komiser defterini kapatıyor. Nazlı kalası tek başına iniyor.'],
      ...ANIM.dosya, ...ANIM.telefon,
      [N, 'Nazlı’nın yalanını Komiser’den saklamıştın. O mesaj bu gece masada olsaydı belki yeterdi.', 'k7_sakla'],
      [N, 'Fehime Teyze’yi davanın dışında tutmuştun. Bu gece gözlerini hiç açmadı.', 'k8_fehime_birak'],
      [N, 'Rıza Kaptan’ın defterini kendine saklamıştın. Cebinde ağır duruyor.', 'k9_defter_sende'],
      [N, 'Nazlı’yı erken çağırtmıştın. Bu gece her kelimesini ezberlemiş geldi.', 'k8_cagir']],
      next: 'v_kanitsiz' },

    ep_yanlis: { set: 'vapur', mood: 'gece', on: ['komiser', 'kemal'], lines: [
      [N, 'Kemal Usta tepsiyi yere bırakıp salondan çıkıyor. Yusuf Reis bastonunu iki eliyle tutuyor ve yere bakıyor.'],
      [N, 'Pazartesi gecesi Tarık Abi’ye “Katil son vapurun kaptanı” demiştin. Bu gece o cümleyi bir kez daha söyledin.', 'k7_haber_hayri'],
      [N, 'Kaptan sana bir kere güvenip sırrını vermişti. Sen de tutmuştun.', 'k5_hayri_sakla'],
      [N, 'Kaptan’ın köşküne çıkıp yirmi iki yıl önceki geceyi ondan dinlemiştin.', 'k3_hayri'],
      [N, 'Kalem izini okumuştun: “23.29. Güvertede bir kadın.” Yine de manşetinin arkasında durdun.', 'delil_kalem_izi'],
      ...ANIM.komiser],
      next: 'v_yanlis' },

    ep_kendin: { set: 'iskele', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kadıköy iskelesinin mavi ışıkları kalasın üstünde dönüyor.'],
      ...ANIM.telefon, ...ANIM.komiser,
      [N, 'Komiser’in şartını reddedip kendi hikâyeni yazmıştın.', 'k4_yaz'],
      [N, 'Kaptan’ın telefonunu Komiser’den saklamıştın.', 'k5_hayri_sakla'],
      [N, 'Nazlı’nın yalanını Komiser’den saklamıştın.', 'k7_sakla'],
      [N, 'Bora’nın parasını almıştın. Zarf hâlâ çekmecende.', 'k4_bora_al']],
      next: 'v_kendin' },

    ep_okuyucu: { set: 'vapur', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı dolma kalemi avucunda tartıyor. Sonra Rıza Kaptan’ın defterini dizine koyup Komiser’e dönüyor.'],
      [N, 'Cenaze vapurunda babasının defterini ona kendi elinle vermiştin.', 'k9_defter_nazli'],
      [N, 'Yusuf Reis’in, babasının son sözünü yirmi iki yıl sonra ona söylemesine izin vermiştin.', 'k9_yusuf_soyle'],
      [N, 'Babasının son sözünü ona sen söylemiştin.', 'k9_sen_soyle'],
      [N, 'Ona babasının nasıl öldüğünü ilk sen anlatmıştın.', 'k5_nazliya_soyle'],
      [N, '“Git, dinle” demiştin. Gitti; dinlemedi.', 'k6_git'],
      [N, 'Kadıköy’de adını kimseye söylememiştin.', 'k3_saat'],
      ...ANIM.dosya],
      next: 'v_okuyucu' },

    ep_metin: { set: 'vapur', mood: 'gece', on: ['metin'], lines: [
      [N, 'Makine dairesinin kapısında Metin feneri indiriyor. Yanına geldiğini görünce bir şey demiyor; yalnızca kenara çekilip sana yer açıyor.'],
      [N, 'İlk gece karanlıkta elini tutmuş, merdiveni onunla inmiştin.', 'k1_metinle'],
      [N, 'Kuzguncuk yokuşunda, bir vapur maketinin penceresinin önünde onu öpmüştün.', 'k6_opus'],
      [N, 'Cenazeden sonra iskelede onu öpmüştün.', 'iskelede_opustun'],
      [N, 'Cemal’in itirafını ilk ona anlatmıştın.', 'k5_metine_soyle'],
      [N, 'Pazar gecesi senin kapında oturduğunu kanıtlayıp onu karakoldan çıkarmıştın.', 'metine_inandim'],
      [N, 'Kalası son seferde onunla geçmiştin.', 'k10_metin']],
      next: 'v_metin' },

    ep_sapma: { set: 'vapur', mood: 'gergin', on: ['ece'], lines: [
      [N, 'Ece cam kenarından ayağa kalkıyor. Gözleri Birinci Mevki’nin kapısında.'],
      [N, 'İlk gece cesedin yanında Sahne 41’in sayfasını okumuştun.', 'sayfalara_baktin'],
      [N, 'Cankurtaran sandalında Ece’ye “Sahne miydi bu?” diye sormuştun.', 'v2_sahne_sordun'],
      [N, 'Ece için yalan söylemiş, anahtarı güvertede bulduğunu söylemiştin.', 'k2_ece_sakla'],
      [N, 'Komiser’e “Bir yapımcı, bir sahne; belki hiç ölmedi” demiştin.', 'v5_komiser_sahne'],
      [N, 'Ece’nin anahtarı aldığını Kaptan’a söylemiştin. Yine de bu gece yanında o oturuyor.', 'k2_ece_teslim']],
      next: 'v_sapma' },

    ep_komik: { set: 'vapur', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Köşkün korkuluğunda Fikret tek ayağının üstünde duruyor ve kanadını bir kez açıp kapatıyor.'],
      [N, 'İlk gece büfede simidinin yarısını ona uzatmıştın.', 'v1_fikret'],
      [N, 'Sıraların altında Fehime Teyze’nin mandalinalarını aramıştın.', 'v2_mandalina'],
      [N, 'Kadıköy iskelesinde şafakta ona bir simit atmıştın.', 'v3_fikret'],
      [N, 'Fehime Teyze’yi davanın dışında tutmuş, ondan bir mandalina almıştın.', 'k8_fehime_birak'],
      [N, 'Cenazeden sonra rıhtımda ona simit ufalamıştın.', 'v9_fikret'],
      ...ANIM.komiser],
      next: 'v_komik' },

    ...sonlar
  }
};
