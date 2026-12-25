import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 8: "Saat Kaç Babaanne?"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: hastane (köy sağlık ocağı), sokak (Edremit yolu, noterin önü), resmi_daire (nöbetçi noter), ev (akşamüstü).
// KARAKTERLER: nebahat, doktor, turan, gonul, husnu, nehir, baris, baba, memur (telefonda).
// Okunan önceki bayraklar: kayit_al, delil_banka / zarf_sakla, delil_tapu / tapu_bak, delil_epikriz / nabiz_bak, delil_kooperatif,
//   kimlik_babada / kimlik_birak, nehir_yakin, gunbatimi_flort, gonul_dost / gonul_soz, muayene_destek, pasa_kacir, sifre_sor.
// Bu bölümün bayrakları:
//   refakat_sen / refakat_gonul / refakat_husnu   muayeneye kim girdi
//   sinan_vicdan / sinan_kayit / sinan_sus        doktorla baş başa (rapor_temiz / rapor_supheli sonucu ayrı kararda)
//   rapor_temiz / rapor_supheli                   raporun yazılışı
//   noter_nehir / noter_baris / noter_ikisi       Edremit'e kiminle
//   katip_nazik / katip_kanit / katip_nebahat     noter kâtibini konuşturmak (hepsi: delil vekalet)
//   rusvet_red / rusvet_oyun / rusvet_kabul       Turan'ın teklifi

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g8soguk (boş kâğıtta bir saat, altında bir vapur); görev r8_saat, yan r8_yan.
//   h0c -> g8ara (ara): saat testinden önce babaannenin gözlüğü, terzi kalemi, mendili bekleme salonunda -> g8_kalem_tam / g8_kalem_yok (h1'de anılır)
//   h1 süreli karar (varsayılan sinan_sus). h3c -> g8kanit (kanıt): Barış'a dedesinin Kozluca'da denizsiz kalmayacağını göster -> g8_deniz_var / g8_deniz_yok (h3d'de anılır)
//   h3d bölündü (h3e: kâtip geliyor). g8sohbet (sohbet): noterin merdiveninde Efe köyden yazıyor -> g8_efe_haber / g8_efe_sessiz (h5b'de anılır)
//   Düzeltmeler: noterin saatleri (12.00 yerine 14.00'te kapanıyor; 12.40'ta öğle arası, 13.30'da kâtip dönüyor) ve kâtibin kimliği (Melek Abla, hırkalı)
//   tutarlı hâle getirildi; h2'deki nikâh memuru ve h4b'deki babaannenin görüntülü araması anlatıcıya alındı, h2'de Nehir sahnede. Yeni delil yok; vekâletname, epikriz ve noter sahnesine dokunulmadı.
export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Bayram sabahı çanta bulundu. Gönül Hala almıştı, Turan Amca istemişti.'],
    ['Çantadan bir banka ihtarnamesi çıktı: zeytinlik ipotekli.', 'delil_banka'],
    ['Kurbanlık koç Paşa kaçtı. Efe onu bir peynir reklamıyla kurtardı.'],
    ['Turan Amca doktor getirdi: “Yarın sabah dokuzda muayene.”']],
  gorevler: [
    { id: 'r8_saat', ad: 'Saat kaç babaanne?', alt: 'Bir muayene, bir saat çizimi, bir noter. Hepsi bayramın ikinci gününe sığacak.',
      adimlar: [{ id: 'refakat', ad: 'Muayeneye kimin gireceğini seç' }, { id: 'kalem', ad: 'Babaannenin terzi kalemini bul' }, { id: 'deniz', ad: 'Barış’a bir cevap göster' }, { id: 'noter', ad: 'Kâtibin kilidini aç' }], gerek: 3,
      odul: { set: 'r8_saat', not: 'Cebinde kâtibin el yazısıyla bir beyan. Kalbinde bir saat: on biri on geçe.' } },
    { id: 'r8_yan', ad: 'Köyden haber', yan: true, alt: 'Edremit’te bekliyorsun. Köyde hayat devam ediyor.',
      adimlar: [{ id: 'efe', ad: 'Efe’nin mesajlarına cevap ver' }, { id: 'turan', ad: 'Turan Amca’nın eline bir cevap ver' }],
      odul: { not: 'Efe’nin yayınının adı değişti: “#BabaanneFirarda” değil, “#BabaanneEvleniyor.”' } }],
  nodes: {
    g8soguk: { set: 'hastane', soguk: true, lines: [
      [N, 'Boş bir kâğıt. Bir kalem, iki parmağın arasında, bir terzi kalemi gibi tutuluyor.'],
      [N, 'Kâğıtta bir saat beliriyor. Rakamlar yerli yerinde. Altında, kimsenin istemediği bir vapur.'],
      [N, 'Doktor kâğıda bakıyor. Uzun uzun. Kapının arkasında bütün bir köy nefesini tutuyor.']],
      next: 'h0' },

    h0: { set: 'hastane', bolum: 'Bölüm 8 · Saat Kaç Babaanne?', on: ['nebahat', 'doktor', 'turan'], lines: [
      [N, 'Sabah dokuza on var. Kozluca Sağlık Ocağı. Tek katlı, beyaz boyalı, kapısında “Bayramda acil hizmet verilir” yazan bir kâğıt. Bekleme salonunda altı plastik sandalye. On iki kişi.'],
      [N, 'Babaannen ortada oturuyor. En iyi elbisesiyle, saçları yapılmış, inci küpeleri takılı. Muayeneye değil, bir davete gelmiş gibi. Elinde lokum kutusu. Bekleme salonundakilere ikram ediyor.'],
      [N, 'Turan Amca kapının yanında, ayakta. Takım elbise, gülümseme, telefon. Arada bir koridorun sonuna, doktorun odasına bakıyor. Doktor Sinan iki kere kapıyı açıp kapattı. Terliyor. Bayram sabahı, klimalı bir odada terliyor.'],
      [N, 'Gönül Hala babaannenin yanında. Dün akşamdan beri yanından ayrılmıyor. Hüsnü Kaptan öbür yanında, kasketi dizinde. Baban ayakta, Turan Amca’nın karşısında. İki kardeş birbirine bakmıyor.'],
      [N, 'Doktor Sinan kapıyı açıyor. “Nebahat Teyze, buyurun” diyor. Sesi titriyor. Sonra ekliyor: “Bir refakatçi girebilir. Bir kişi.”'],
      [N, 'Turan Amca bir adım atıyor. “Ben girerim” diyor. Babaannen elini kaldırıyor. Turan Amca duruyor.'],
      ['nebahat', 'Sen girmezsin Turan. Kimin gireceğini ben seçerim. Ama ben seçmeyeceğim. Torunum seçsin. Facebook’u açan seçsin.'],
      [N, 'Bütün bekleme salonu sana dönüyor. Turan Amca’nın gülümsemesi bir an kayıyor. Gönül Hala doğruluyor. Hüsnü kasketini sıkıyor.']],
      ipucu: 'Odaya kim girerse, doktorun karşısında kimin gözlerinin olacağına karar vermiş olursun. Doktor da o gözlere göre yazacak.',
      choices: [
        { t: '“Ben girerim.”', to: 'h0b', set: 'refakat_sen', guven: { nebahat: +1 }, adim: 'r8_saat.refakat' },
        { t: '“Gönül Hala girsin. Doktora ‘vasi’ diyen kişi, raporu da görsün.”', to: 'h0b', set: 'refakat_gonul', adim: 'r8_saat.refakat' },
        { t: '“Hüsnü Kaptan girsin. Nikâh onun nikâhı.”', to: 'h0b', set: 'refakat_husnu', guven: { baris: +1 }, adim: 'r8_saat.refakat' }] },

    h0b: { set: 'hastane', on: ['nebahat', 'doktor'], lines: [
      [N, 'Muayene odası. Bir masa, bir sedye, bir tansiyon aleti, duvarda bir göz tablosu. Pencereden zeytinlik görünüyor. Doktor Sinan masanın arkasında, önünde bir form. Formun başlığı: “Mini Mental Test.”'],
      [N, 'Sen babaannenin yanındaki sandalyede oturuyorsun. Doktor sana bakmamaya çalışıyor. Babaannen sana bakıyor, göz kırpıyor.', 'refakat_sen'],
      [N, 'Gönül Hala babaannenin yanındaki sandalyede oturuyor, kollarını kavuşturmuş. Kapıdan çıkarken sana bir bakış attı: “Göreceğiz.” Ama elleri titriyor. Dün zeytinlikte okuduğu zarf hâlâ aklında.', 'refakat_gonul'],
      [N, 'Hüsnü Kaptan babaannenin yanındaki sandalyede oturuyor, kasketi dizinde. Doktora bakıyor. Hiç kırpmadan. Bir kaptanın fırtınaya bakışı. Doktor Sinan bu bakıştan rahatsız oluyor.', 'refakat_husnu'],
      [N, 'Kapı aralık kalıyor. Sen bekleme salonundasın ama her şeyi duyuyorsun. Bekleme salonundaki herkes duyuyor. Turan Amca kulağını kapıya yaklaştırmış.', '!refakat_sen'],
      [N, 'Önce tansiyon. Normal. Şeker. Normal. Nabız. Biraz hızlı. Babaannen “Damat yanımda oturuyor, hızlanmasın da ne yapsın” diyor. Doktor gülmemek için öksürüyor.'],
      [N, 'Sonra sorular. Doktor formdan okuyor, sesi resmi.'],
      [N, 'Bugün günlerden ne? Babaannen gülümsüyor: “Bayramın ikinci günü. Perşembe. Yarın cuma, Hüsnü cuma namazına gidecek, ben de ona ütülü gömlek hazırlayacağım. Bir de Necati’nin tansiyon ilacı bitti, eczane bayramda kapalı, nöbetçiye gideceğiz.”'],
      [N, 'Doktor bir an duruyor. Formda sadece “gün” diye bir kutu var. Babaannen ona bir haftalık program vermiş.'],
      [N, 'Üç kelime söyleyeceğim, tekrar edin: elma, masa, kalem. Babaannen tekrar ediyor. Sonra ekliyor: “Elma Amasya, masa ceviz, kalem kurşun. Sonra soracaksın, biliyorum. Hazırım.”'],
      [N, 'Yüzden geriye yedişer sayın. Doksan üç, seksen altı, yetmiş dokuz. Babaannen duruyor. “Yetmiş dokuz” diyor. “Benim yaşım. Devam edeyim mi, yoksa yaşımla mı ilgileniyorsunuz?”'],
      [N, 'Bekleme salonunda biri kıkırdıyor. Efe. Yayında. Sesi kapalı ama ekranda altyazı yazıyor: “Babaanne doktoru yeniyor.”']],
      next: 'h0c' },

    h0c: { set: 'hastane', on: ['gonul', 'husnu', 'efe'], lines: [
      [N, 'Bekleme salonu. Sekiz sandalye, on iki kişi. Bayramın ikinci günü sağlık ocağı köyün en kalabalık yeri. Kurban bıçağıyla parmağını kesen bir amca, bayram şekerinin yanında bozuk para yutan bir çocuk, bir de “Nebahat’ın muayenesini görmeye geldim” diyen dört teyze.'],
      [N, 'Teyzeler sırayla tahmin yürütüyor. Biri “Saati çizer, kesin çizer” diyor. Biri “Doktor Turan’ın arkadaşı, ne yazsa o yazar” diyor. Biri “Ben geçen sene çizemedim, beni de sordular” diyor. Herkes ona dönüyor. “Ne çizdin?” “Bir güneş çizdim. Saat gibi değil miydi?”'],
      [N, 'Rıfat Dede de gelmiş. Bastonuyla, takımıyla. Hemşireye gidip bir şey söylüyor. Hemşire bir kâğıt ve kalem veriyor. Rıfat Dede bir köşeye oturuyor, kâğıda eğiliyor.'],
      ['efe', 'Rıfat Dede, ne yapıyorsun?'],
      [N, 'Rıfat Dede cevap vermiyor. Beş dakika çiziyor. Sonra kâğıdı havaya kaldırıyor. Bir saat. Kusursuz. Rakamlar yerli yerinde, akrep ikide, yelkovan on birde. Altına yazmış: “84 yaşında. Gözlüksüz.”'],
      ['husnu', 'Bu ne demek?'],
      [N, 'Rıfat Dede kâğıdı Hüsnü’ye veriyor. Takma dişlerinin arasından: “Bunu doktora göster. Seksen dört yaşında ben çizerim, Nebahat çizmez mi?” Bekleme salonu alkışlıyor. Parmağı kesik amca bile.'],
      ['gonul', 'Rıfat Dede, siz bu evliliğe karşı değil miydiniz?'],
      [N, 'Rıfat Dede omuz silkiyor. Bastonunu yere vuruyor. Bir şey diyor. Efe tercüme ediyor, artık Rıfat Dede’nin dişlerine alışmış: “Ben kaptana karşıyım. Nebahat’ın aklına değil.”'],
      [N, 'Bozuk para yutan çocuk o anda parayı öksürüyor. Bir drahmi. Hüsnü’nün dünkü harçlığı. Bütün salon bir saniye susuyor. Sonra kahkaha. Muayene odasının kapısının arkasından doktorun sesi geliyor: “Şimdi en önemli soru, Nebahat Hanım.” Bekleme salonu nefesini tutuyor.']],
      next: 'g8ara' },

    // Mini oyun (ara): saat testinden önce babaannenin eşyaları bekleme salonunda.
    g8ara: { set: 'hastane', lines: [
      [N, 'Muayene odasının kapısı aralanıyor. Babaannen başını uzatıyor: “Gözlüğüm, kalemim, mendilim. Salonda bir yerde. Getir.”'],
      [N, 'Doktor bir saat çizdirecek. Babaannen kendi kalemi olmadan saat çizmez. Elli yıl terzilik yapmış.']],
      ipucu: 'Babaannen oturduğu yerin çevresine bırakır: ayağının dibindeki şeride, ıslak levhanın yanına, bir de ilan panosuna iğneyle.',
      oyun: { tur: 'ara', soru: 'Babaannenin üç eşyasını bekleme salonunda bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'serit', ad: 'Yerdeki şeritler', t: 'Sarı şeridin üstünde babaannenin gözlüğü. Camında bir parmak izi, kaptanın olsa gerek.' },
          { yer: 'islak', ad: 'Islak zemin levhası', t: 'Levhanın dibinde bir terzi kalemi, ucu yassı. Elli yıldır aynı marka.' },
          { yer: 'ilan', ad: 'Duvardaki ilan', t: 'İlan panosuna toplu iğneyle tutturulmuş lila bir mendil. Babaannen her yere iğne taşır.' },
          { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Duvar saati dokuzu geçiyor. Babaannen birazdan bunu çizecek. Saatin kendisi bundan habersiz.' },
          { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Zeminde Rıfat Dede’nin bastonunun izleri. Bir de bir drahmi.' }],
        sonucMetni: { tamam: 'Gözlük, kalem, mendil. Babaannen üçünü kapının aralığından alıyor, göz kırpıyor.', eksik: 'Bir şey eksik. Babaannen “Olsun” diyor ama sesi bir terzinin sesi.' } },
      choices: [
        { t: 'Babaannenin eşyaları bulundu.', to: 'g8ara_iyi', sonuc: 'tamam', set: 'g8_kalem_tam', adim: 'r8_saat.kalem' },
        { t: 'Terzi kalemi bulunamadı.', to: 'g8ara_kotu', set: 'g8_kalem_yok' }] },

    g8ara_iyi: { set: 'hastane', on: ['nebahat'], lines: [
      ['nebahat', 'Terzi kalemsiz saat çizmez. Doktor da öğrensin.'],
      [N, 'Kapı kapanıyor. Bekleme salonunda teyzeler sana bakıyor. Biri başparmağını kaldırıyor.']],
      next: 'h1' },

    g8ara_kotu: { set: 'hastane', on: ['nebahat'], lines: [
      ['nebahat', 'Kalem yoksa parmakla çizerim. Elli yıl kumaşa tebeşirsiz de çizdim.'],
      [N, 'Kapı kapanıyor. Teyzelerden biri “Kalem lazım mı?” diye çantasını karıştırmaya başlıyor. Çantadan üç kalem, iki tespih çıkıyor.']],
      next: 'h1' },

    h1: { set: 'hastane', on: ['nebahat', 'doktor'], lines: [
      [N, 'Sonra en önemli soru. Doktor Sinan önüne boş bir kâğıt koyuyor. Bir kalem. Sesi biraz daha titriyor.'],
      ['doktor', 'Nebahat Teyze, bu kâğıda bir saat çizin. Bütün rakamlarıyla. Sonra akrep ve yelkovanla saati on biri on geçe gösterin.'],
      [N, 'Babaannen kalemi alıyor. Terzi kalemi tutar gibi tutuyor, iki parmağının arasında, bileği gevşek. Bir daire çiziyor. Pergelle çizilmiş gibi. Kusursuz.'],
      [N, 'Kalem bekleme salonundan getirdiğin terzi kalemi. Babaannen ucuna bir kere bakıp başlıyor. Gözlüğü burnunun ucunda.', 'g8_kalem_tam'],
      [N, 'Kalem doktorun tükenmezi. Babaannen ona bir terzi kalemiymiş gibi bakıyor, idare etmeye karar veriyor.', 'g8_kalem_yok'],
      [N, 'Rakamları yerleştiriyor. On iki tepede, altı aşağıda, üç ve dokuz yanlarda. Aralar eşit. Sonra akrep ve yelkovan. On biri on geçe. Yelkovan ikide, akrep on birin biraz ötesinde. Doğru.'],
      [N, 'Ama babaannen durmuyor. Saatin altına bir şey daha çiziyor. Küçük, dalgalı çizgiler. Deniz. Denizin üstünde bir vapur. Bacası, güvertesi, pruvasında küçük bir halat. Halatın ucunda bir çocuk.'],
      ['nebahat', 'Saati sordun, çizdim. Vapuru sormadın, ama hediye. Bir de yaz şunu: on biri on geçe, yarın, bu saatte, ben nikâh masasında olacağım.'],
      [N, 'Doktor Sinan kâğıda bakıyor. Uzun uzun. Bir saat ve bir vapur. Sonra başını kaldırıyor, babaanneye bakıyor. Gözleri dolmuş gibi. Ya da sadece klima.'],
      [N, 'Doktor bir şey söylemeden kâğıdı dosyaya koyuyor. “Raporu yazmam on beş dakika sürer” diyor. “Lütfen dışarıda bekleyin.” Babaannen kalkıyor. Çıkarken doktorun kulağına bakıyor, sol kulağına, eski bir dikiş izine.'],
      [N, 'Herkes bekleme salonuna dönüyor. Turan Amca doktorun odasına girmek istiyor, “bir şey soracağım” diye. Baban önüne geçiyor. Kırk yılda ilk defa. Turan Amca durup kardeşine bakıyor.'],
      [N, 'Sonra Turan Amca telefonu çıkarıp bir mesaj yazıyor. Doktor Sinan’ın telefonu odanın içinde titriyor. Duyuyorsun.'],
      [N, 'On beş dakika. Doktor Sinan yalnız. Turan Amca’nın mesajı önünde. Babaannenin saati önünde. Bir saat, bir vapur, yedi yaşında dikilmiş bir kulak.'],
      [N, 'Koridorun sonunda, tuvaletin yanında, doktorun odasının ikinci bir kapısı var. Personel kapısı. Aralık.']],
      sure: 10,
      ipucu: 'Doktor yalnız ve bir karar veriyor. Bu odaya girip girmemek, girersen ne söyleyeceğin, raporun dilini değiştirir.',
      choices: [
        { t: 'Personel kapısından gir. “Doktor Bey, babaannem kulağınızı dikmişti. Siz ona ne dikeceksiniz?”', to: 'h1b', set: 'sinan_vicdan' },
        { t: 'Gir. Telefonunu masaya koy: “Turan Amca’nın sesi kayıtlı. ‘Sinan halleder’ diyor.”', to: 'h1b', set: 'sinan_kayit', if: 'kayit_al', guven: { nehir: +1 } },
        { t: 'Girme. Doktor kendi kararını versin.', to: 'h1b', set: 'sinan_sus', varsayilan: true }] },

    h1b: { set: 'hastane', on: ['doktor'], lines: [
      [N, 'Personel kapısını itiyorsun. Doktor Sinan irkiliyor, telefonu masaya ters çeviriyor. Söylüyorsun. Sesin sakin. Doktor bir süre sana bakıyor.', 'sinan_vicdan'],
      ['doktor', 'Yedi yaşındaydım. Köpek ısırdı. Annem bayıldı. Nebahat Teyze beni kucakladı, evine götürdü, kulağımı dikti. Dikiş iğnesiyle. Sonra lokum verdi. Hiç ağlamadım.', 'sinan_vicdan'],
      ['doktor', 'Turan Bey benim okey arkadaşım. Sağlık ocağının boyasını o yaptırdı, belediyeyle o konuştu. Ama bu başka bir şey.', 'sinan_vicdan'],
      [N, 'Doktor Sinan kalemini alıyor. Bakışları senden kâğıda, kâğıttan pencereye kayıyor. Bir karar veriyor ama ne olduğunu söylemiyor.', 'sinan_vicdan'],
      [N, 'Telefonunu masaya koyuyorsun. Kaydı oynatıyorsun. Turan Amca’nın sesi odayı dolduruyor, net: “Doktor da gelecek. Sinan halleder.” Doktor Sinan’ın yüzü önce kızarıyor, sonra bembeyaz oluyor.', 'sinan_kayit'],
      ['doktor', 'Ben hiçbir şeyi halletmem. Ben doktorum. Turan Bey benden rapor istedi, evet. “Yaşına göre unutkan” yaz dedi. “Bir cümle, kimse bakmaz” dedi. Ben de düşünürüm dedim.', 'sinan_kayit'],
      ['doktor', 'Ama bu kayıt... bu kayıtla ben de suçlu olurum. Kapat şunu. Lütfen.', 'sinan_kayit'],
      [N, 'Kaydı kapatıyorsun. Doktor Sinan derin bir nefes alıyor. Kâğıda dönüyor. Bu sefer kalemi sıkı tutuyor.', 'sinan_kayit'],
      [N, 'Kapıya dokunmuyorsun. Bekleme salonunda oturuyorsun. On beş dakika. Kimse konuşmuyor. Sadece Efe’nin parmakları ekranda tıkırdıyor, babaannen lokum dağıtıyor, Turan Amca saatine bakıyor.', 'sinan_sus'],
      [N, 'Doktor odasından bir ses gelmiyor. Kalem sesi. Kâğıt sesi. Bir kere telefon titriyor, sonra susuyor. Doktor Sinan neye karar veriyor, bilmiyorsun.', 'sinan_sus'],
      [N, 'On dakika sonra doktor kapıyı açıyor. Elinde bir kâğıt. Rapor. Henüz imzalamamış. Masaya koyuyor, kalemi elinde. Herkes nefesini tutmuş.'],
      [N, 'Doktor Sinan son cümleyi yazmak üzere. Turan Amca’ya bakıyor. Sonra babaanneye. Sonra sana.', '!sinan_sus'],
      [N, 'Doktor Sinan son cümleyi yazmak üzere. Turan Amca’ya bakıyor. Sonra babaanneye. Bekleme salonunun ortasında, herkesin gözü önünde.', 'sinan_sus']],
      ipucu: 'Rapor yazılıyor. Bu ana kadar yaptıkların, doktorun kalemini hangi yöne çekeceğini belirledi.',
      choices: [
        { t: 'Doktora başınla hafifçe işaret et: doğruyu yaz.', to: 'h2', set: 'rapor_temiz', if: 'sinan_vicdan' },
        { t: 'Telefonu cebinden yarım çıkar. Doktor görsün, yeter.', to: 'h2', set: 'rapor_temiz', if: 'sinan_kayit' },
        { t: 'Babaannenin elini tut. Doktor ikinizi birlikte görsün.', to: 'h2', set: 'rapor_temiz', if: 'nebahat>=4' },
        { t: 'Turan Amca’ya bak. Bakalım o ne yapacak.', to: 'h2', set: 'rapor_supheli' }] },

    h2: { set: 'hastane', on: ['doktor', 'turan', 'nebahat', 'nehir'], lines: [
      [N, 'Doktor Sinan yazıyor. Sonra yüksek sesle okuyor, herkes duysun diye.', 'rapor_temiz'],
      ['doktor', '“Hasta Nebahat Hanım, yetmiş dokuz yaş. Bilişsel değerlendirmede tam puan. Saat çizme testi kusursuz. Karar verme yetisi tamdır. Evlenmesine tıbbi engel yoktur.” Bir de not düştüm: “Test sırasında hekimine vapur çizmiştir.”', 'rapor_temiz'],
      [N, 'Bekleme salonu alkışa boğuluyor. Efe yayında bağırıyor. Gönül Hala ağlıyor. Hüsnü kasketini havaya atıyor. Turan Amca kıpırdamıyor. Gülümsüyor. Ama bir dişi gıcırdıyor, sen duyuyorsun.', 'rapor_temiz'],
      [N, 'Doktor Sinan yazıyor. Kısa bir cümle. Okumuyor. Raporu katlayıp zarfa koyuyor, zarfı Turan Amca’ya uzatıyor. Turan Amca zarfı açıp okuyor, gülümsüyor.', 'rapor_supheli'],
      ['turan', '“Hasta yaşına göre bilişsel olarak iyi durumda. Ancak son dönemdeki ani karar değişiklikleri nedeniyle uzman görüşü önerilir.” Uzman görüşü. Duydunuz mu? Uzman görüşü!', 'rapor_supheli'],
      [N, 'Babaannen hiçbir şey söylemiyor. Sadece doktora bakıyor. Doktor Sinan gözlerini kaçırıyor. Sol kulağı kıpkırmızı. Eski dikiş izi beyaz bir çizgi gibi duruyor.', 'rapor_supheli'],
      ['nebahat', 'Uzman görüşü. Peki. Ben de kırk yıl uzman terziydim. Kimse bana “uzman görüşü al” demedi. Ama senin kulağını dikerken de kimseye sormadım, Sinan.', 'rapor_supheli'],
      [N, 'Tam o sırada babanın telefonu çalıyor. Nikâh memuru. Edremit’ten Fikret Bey. Baban açıyor, hoparlöre alıyor. Bu ailede artık her şey hoparlörde.'],
      [N, 'Telefondan nikâh memurunun sesi: “Necati Bey, bayramınız mübarek. Bana bir dilekçe geldi, gelinin akli melekeleri hakkında. Kurallar gereği raporu görmem ve dilekçeyi değerlendirmem lazım. Bugün olmaz. Yarın on birde gelirim, raporu orada incelerim.”'],
      [N, 'Yarın. Bir gün daha. Hüsnü Kaptan’ın yüzünden bir şey geçiyor. Elli dokuz yıl beklemiş bir adam için bir gün daha. Ama başını sallıyor. “Bir gün” diyor. “Fazlası değil.”'],
      [N, 'Kim yazdı o dilekçeyi? Herkes Turan Amca’ya bakıyor. Turan Amca omuz silkiyor. “Ben değilim” diyor. “Köyde herkes bir şey yazar.” Sonra Gönül Hala’ya bakıyor. Gönül Hala kızarıyor. Ama başını iki yana sallıyor. Yazmamış. Ya da yazdığını şimdi pişmanlıkla inkâr ediyor.'],
      [N, 'Nehir kapıdan giriyor. Nefes nefese, elinde arabanın anahtarı. Muhtarlığın arabası değil, kendi arabası, eski bir pikap.'],
      ['nehir', 'Nöbetçi noter Edremit’te, saat ikiye kadar açık. Şimdi gidersek yetişiriz. Kim geliyor?']],
      next: 'h2c' },

    h2c: { set: 'sokak', on: ['nebahat', 'turan'], lines: [
      [N, 'Sağlık ocağının önü. Babaannen merdivenden iniyor. Yavaş, bilerek yavaş. Bekleyen teyzeler etrafını sarıyor. “Ne oldu Nebahat? Çizdin mi?” Babaannen bir şey demiyor. Çantasını açıyor, içinden kendi çizdiği saatin fotokopisini çıkarıyor. Doktordan istemiş.'],
      [N, 'Saatin akrebi ikide, yelkovanı on birde. Rakamlar yerinde. Ama bir fazlası var: saatin ortasına küçük bir çapa çizmiş. Kaptan için. Bir de altına yazmış: “On biri on geçe. Nikâh saati.”'],
      [N, 'Teyzeler kahkahayı basıyor. Rıfat Dede kendi saatini babaannenin saatinin yanına tutuyor. İki saat. İkisi de on biri on geçe. Rıfat Dede bir şey demiyor. Kâğıdını katlayıp cebine koyuyor.'],
      [N, 'Turan Amca kapıda. Telefonu kulağında, sesini alçaltmış. Ama sağlık ocağının önü dar, ses taşıyor. “Hayır. Rapor istediğim gibi değil. Pazartesi. Pazartesi bakarız. Bayram, kimse çalışmıyor.”'],
      ['turan', 'Anneciğim, geçmiş olsun. Yorulmadın değil mi? Seni eve götüreyim.'],
      ['nebahat', 'Yorulmadım Turan. Saat çizdim. Yorulacak bir şey değil. Sen yoruldun mu? Bayramda doktor bulmak zor iştir.'],
      [N, 'Turan Amca gülümsüyor. Gülümseme yarım kalıyor. Babaannen arabasına binmiyor. Hüsnü’nün koluna giriyor. İki ihtiyar, köye doğru, yürüyerek. Bir kilometre. Babaannen dönmeden sesleniyor:'],
      ['nebahat', 'Edremit’e git. Notere. Ben bilmiyorum orada ne var. Ama Nehir biliyor. Sen bul.'],
      [N, 'Turan Amca bunu duyuyor. Babaannen bunu duymasını istedi. Yüzü değişiyor. Telefonunu cebine koyuyor, arabasına biniyor. Motoru çalıştırıyor. Ama gitmiyor. Arabanın içinde oturuyor. Bekliyor. Neyi beklediğini bilmiyorsun.']],
      next: 'h2c2' },

    h2c2: { set: 'bahce', on: ['gonul', 'haluk'], lines: [
      [N, 'Sağlık ocağının bahçesinde bir bank. Gönül Hala oturuyor. Haluk Bey ayakta, telefonuyla. Gönül Hala bankın öbür ucunu gösteriyor. Haluk Bey bakıyor. Oturuyor. Bankın en ucuna.'],
      ['gonul', 'Haluk Bey. Siz bu evliliğe hâlâ karşı mısınız?'],
      ['haluk', 'Ben dün gece babama söyledim. Cunda’daki evi. Bankayı. Hepsini.'],
      ['gonul', 'Ne dedi?'],
      ['haluk', 'Bir fıkra anlattı. Martı fıkrası. Sonra “oğlum, ev senin olsun, ben Kozluca’da bir terzinin yanında yaşayacağım” dedi. Sonra uyudu.'],
      [N, 'Gönül Hala gülüyor. Haluk Bey de gülüyor. Bankın ortasına doğru bir karış kayıyor. Fark etmeden. Gönül Hala fark ediyor. Bir karış o da kayıyor.'],
      ['gonul', 'Ben kızgın bir kadınım Haluk Bey. Bilin bunu. Boşandım, kızdım. Annem kaçtı, kızdım. Abim ihanet etti, kızdım. Bir tek size kızamadım. Neden bilmiyorum.'],
      ['haluk', 'Çünkü ben de kızgınım. İki kızgın insan birbirine kızamaz. Matematik.'],
      ['gonul', 'Mali müşavir matematiği mi bu?'],
      ['haluk', 'Evet. Eksi çarpı eksi.'],
      [N, 'Gönül Hala bir şey diyecek, diyemiyor. Haluk Bey cebinden bir kart çıkarıyor. Kartvizit. “Haluk Kaptanoğlu, Mali Müşavir.” Arkasına bir şey yazmış, kalemle: “Bayramdan sonra bir kahve? İzmir’de.”'],
      [N, 'Gönül Hala kartı alıyor. Okuyor. Çantasına koyuyor. Bir şey demiyor. Sonra bir şey diyor: “Kahveyi ben ödeyeceğim.” Haluk Bey “olmaz” diyor. Gönül Hala “o zaman yarı yarıya” diyor. Haluk Bey “hukuken müşterek fiil” diyor. İkisi de gülüyor. Uzaktan Efe çekiyor. Yayında değil. Kendi için.']],
      next: 'h2d' },

    h2d: { set: 'sokak', on: ['nehir', 'baris', 'efe'], lines: [
      [N, 'Muhtarlığın önünde Nehir’in pikabı. Eski, mavi, kasasında bir saman balyası, bir köpek. Köpeğin adı Tapu. Nehir koymuş. Babasının zeytinliği gittikten sonra almış. “Bir tapum olsun” diye.'],
      ['efe', 'Köpeğin adı Tapu mu? Ciddi misin?'],
      ['nehir', 'Ciddiyim. En sadık tapu bu. Bankaya ipotek edilemez.'],
      [N, 'Tapu Efe’ye havlıyor, sonra elini yalıyor. Efe yayına alıyor. “Muhtarın köpeği Tapu” başlığıyla. İki dakikada on bin beğeni. Tapu meşhur oluyor.'],
      [N, 'Barış pikabın yanına geliyor. Elinde bir dosya. Haluk Bey’den almış. Hüsnü’nün kimlik fotokopisi, nüfus kayıt örneği. “Nikâh için lazım olur” diyor. “Babam sonunda verdi. Söylene söylene.”'],
      ['baris', 'Edremit kırk dakika. Noter bayramda açık mı?'],
      ['nehir', 'Nöbetçi noter var. Kâtibi tanırım. Annemin okul arkadaşı. Bulmaca sever.'],
      [N, 'Nehir pikabın kapısını açıyor. Ön koltuk iki kişilik. Üç kişisiniz. Bir de Tapu. Barış ön koltuğa bakıyor, sonra sana, sonra Nehir’e. Nehir sana bakıyor, sonra Barış’a. İkisi de bir şey söylemiyor.'],
      ['efe', 'Ben gelmiyorum. Ben babaannemi yayınlayacağım. Siz üçünüz... hayır, ikiniz... ya da üçünüz... neyse. Karar verin. Ben kaçtım.'],
      [N, 'Efe gidiyor, gülerek. Tapu kasada kuyruğunu sallıyor. Pikabın motoru homurdanarak çalışıyor. Bir karar vermen lazım.']],
      next: 'h3' },

    h3: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Pikabın önünde iki kişi duruyor. Nehir, anahtarı elinde, sabırsız. Barış, kollarını kavuşturmuş, “ben de geliyorum” bakışıyla. Pikap iki kişilik. Ön koltuk üç kişiyi zor alır. Arka kasa var ama arka kasada yolculuk yasak, Nehir muhtar, yasakları sever.'],
      ['nehir', 'Sürücü benim. Bir kişi yanıma. Kim?'],
      ['baris', 'Ben noterden anlarım. Uçakta yolcuların vekâletnamelerini kontrol ederiz bazen. Çocuklu yolcular için.'],
      ['nehir', 'Ben de muhtarım. Noterlerle her hafta yazışırım.'],
      [N, 'İkisi birbirine bakıyor. Sonra ikisi birden sana bakıyor. Bu bir noter yolculuğu, evet. Ama aynı zamanda başka bir şey. Sen de biliyorsun, onlar da biliyor.'],
      [N, 'Babaannen sağlık ocağının kapısından sesleniyor: “Hadi! Saat on! Noter kaçmaz ama Turan kaçar!”']],
      ipucu: 'Edremit yolu kırk dakika. Yanında kim olursa, o kırk dakika onunla geçecek. Kimse unutmayacak.',
      choices: [
        { t: '“Nehir, sen sür. Ben yanına. Barış, sen babaanneme bak.”', to: 'h3b', set: 'noter_nehir', guven: { nehir: +1, baris: -1 } },
        { t: '“Barış benimle gelsin. Nehir, sen köyde kal, Turan Amca’yı izle.”', to: 'h3b', set: 'noter_baris', guven: { baris: +1, nehir: -1 } },
        { t: '“Üçümüz. Sıkışırız. Kimse kasaya binmiyor.”', to: 'h3b', set: 'noter_ikisi' }] },

    h3b: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Pikabın ön koltuğuna oturuyorsun. Nehir vitesi atıyor, pikap homurdanarak çıkıyor. Barış kapının önünde kalıyor, elini kaldırıyor, indiriyor. Dönüp sağlık ocağına giriyor.', 'noter_nehir'],
      [N, 'Yol boyu Nehir konuşuyor. Zeytinlik, kooperatif, köyün okulu, kapanmak üzere olan muhtarlık bütçesi. Sonra bir anda susuyor. “Ben bu köyden hiç gitmedim” diyor. “Üniversite hariç. Herkes gitti. Ben kaldım. Delilik mi?”', 'noter_nehir'],
      ['nehir', 'Nebahat Hanım bana “Kalmak da bir cesarettir” dedi. Ama sonra kalktı, kaçtı, evlenmeye geldi. Hem kalmanın hem kaçmanın cesaret olduğunu gösterdi.', 'noter_nehir'],
      [N, 'Barış’ın yanına geçiyorsun. Nehir anahtarı Barış’a uzatıyor, gözlerini kısarak. “Çizdirirseniz parasını ödersiniz” diyor. Sonra arkasını dönüp muhtarlığa yürüyor.', 'noter_baris'],
      [N, 'Barış pikabı uçak kalkışı gibi kaldırıyor. Bir kere stop ettiriyor, bir kere vitesi kaçırıyor. “Uçakta vites yok” diyor. Gülüyorsunuz. Yol boyu güldüğünüz için Edremit kırk değil, otuz beş dakika sürüyor.', 'noter_baris'],
      ['baris', 'Biliyor musun, dedemin hayatı boyunca beklediği bir iskele vardı. Benim hiç yok. Ama bu pikapta, bu yolda, ilk defa bir yere varmak istiyorum. Garip.', 'noter_baris'],
      [N, 'Üçünüz pikabın ön koltuğuna sıkışıyorsunuz. Nehir sürüyor, sen ortada, Barış kapının dibinde. Her virajda biri ötekinin üstüne düşüyor. Kimse şikâyet etmiyor.', 'noter_ikisi'],
      [N, 'Yol boyu Nehir ile Barış seni ortada bırakıp birbiriyle tartışıyor: noter usulü, vekâletname türleri, hangi yolun daha kısa olduğu. Sonra ikisi aynı anda “Sen ne dersin?” diye sana dönüyor. Bir hakem gibisin.', 'noter_ikisi'],
      ['baris', 'Muhtar Hanım, siz hep böyle hızlı mı sürersiniz?', 'noter_ikisi'],
      ['nehir', 'Kabin Bey, siz hep böyle çok mu soru sorarsınız?', 'noter_ikisi'],
      [N, 'Edremit. Bayram öğleni. Sokaklar boş, dükkânlar kapalı, bir tek fırınlar ve eczaneler açık. Bir apartmanın ikinci katında, camında: “Nöbetçi Noter. Bayram boyunca 09.00-12.00.”'],
      [N, 'Saat on bir buçuk. Noter ikiye kadar açık.']],
      next: 'h3c' },

    h3c: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Edremit yolu. Pikabın radyosu tek bir kanal çekiyor: bir yerel radyo, bayram özel programı, türküler ve istek. Spiker bir isteği okuyor: “Kozluca’dan Rıfat Dede, Nebahat Hanım’a ‘Yüksek yüksek tepelere’yi istiyor.”'],
      ['nehir', 'Rıfat Dede radyoyu aramış. Seksen dört yaşında. Bu adam bu hafta hayatının en hareketli haftasını yaşıyor.'],
      ['baris', 'Bu türkü ne anlatıyor?'],
      ['nehir', 'Kızı uzağa verirler. Kız ağlar. “Ev ev üstüne yapmayın.”'],
      ['baris', 'Rıfat Dede kızı uzağa verdiklerini mi söylüyor?'],
      ['nehir', 'Rıfat Dede elli dokuz yıldır aynı türküyü istiyor. Her bayram. Radyo onu tanıyor. Ama ilk defa Nebahat Hanım’ın adını söyledi.'],
      [N, 'Yol kıvrılıyor. Kaz Dağları sağda. Bir traktör önünüzde, saatte yirmi kilometre. Nehir sollamıyor. “Muhtar sollamaz” diyor. “Bütün köy duyar.” Barış saatine bakıyor. Nehir saatine bakmıyor. Sen ikisinin arasında, bir türkünün içinde.'],
      [N, 'Traktör sonunda sağa çekiyor. Şoför el sallıyor. Nehir’i tanıyor. Herkes Nehir’i tanıyor. Nehir kornaya iki kere basıyor, selam. Pikap hızlanıyor. Tapu kasada havlıyor, rüzgâra.'],
      ['baris', 'Bir şey soracağım. Bu nikâh olursa... dedem ve babaannen nerede yaşayacak?'],
      ['nehir', 'Kozluca’da. Babaannen öyle istiyor. Bir zeytinlik, bir ev, bir deniz yok ama dağ var.'],
      ['baris', 'Dedem denizsiz yaşayamaz.'],
      ['nehir', 'Dedeniz elli dokuz yıl Nebahat Hanım’sız yaşadı. Denizsiz de yaşar. Hem buradan deniz kırk dakika. Pikapla.'],
      [N, 'Barış bir şey demiyor. Pencereden bakıyor. Sonra gülüyor. “Kırk dakika” diyor. “Benim uçuşlarım kırk dakikada kalkar.” Edremit’in tabelası görünüyor.']],
      next: 'g8kanit' },

    // Mini oyun (kanıt): Barış'a dedesinin denizsiz kalmayacağını göster.
    g8kanit: { set: 'sokak', on: ['baris', 'nehir'], lines: [
      [N, 'Pikap Edremit’e girerken Barış’ın sorusu hâlâ havada: dedesi denizsiz yaşayabilir mi?'],
      ['baris', 'Bana bir şey göster. Dedem orada boğulmayacak, desin.']],
      ipucu: 'Kozluca bir yamaçta. Yamaçtan bakan körfezi görür. Bir de babaannen saatin altına neden vapur çizdi?',
      oyun: { tur: 'kanit', kim: 'baris', soru: 'Barış’a ne gösteriyorsun?', esyalar: [
        { id: 'foto', ad: 'Zeytinlikten bir fotoğraf', t: 'Dün Gönül Hala’yla yamaçtayken çektiğin: ağaçların arasından körfezin mavisi.', sonuc: 'dogru', tepki: 'Barış fotoğrafı büyütüyor. Ağaçların arasında bir şerit mavi. “Deniz” diyor. “Uzak ama deniz.”' },
        { id: 'vapur', ad: 'Saatin altındaki vapur', t: 'Muayene odasında, doktor dosyaya koymadan çektiğin fotoğraf.', if: 'refakat_sen', sonuc: 'dogru', tepki: 'Barış uzun uzun bakıyor. “Saatin altına vapur. Dedem bunu görse ağlar. Babaannen denizi yanında taşıyor.”' },
        { id: 'drahmi', ad: 'Kaptanın drahmisi', t: 'Bekleme salonunda bir çocuğun öksürdüğü para. Sende kaldı.', sonuc: 'komik', tepki: 'Barış gülüyor. “Bununla Midilli’ye bilet alınmaz. Ama dedem alırdı.”' },
        { id: 'anahtar', ad: 'Pikabın anahtarı', t: 'Nehir’in. Kontakta takılı değilse cebinde.', sonuc: 'yanlis', tepki: 'Barış anahtara bakıyor. “Bu bir pikap. Deniz değil.” Nehir “Pikap da yüzer” diyor, yalan.' }] },
      choices: [
        { t: 'Barış denizi gördü.', to: 'g8kanit_iyi', sonuc: 'dogru', set: 'g8_deniz_var', adim: 'r8_saat.deniz' },
        { t: 'Barış hâlâ denizi arıyor.', to: 'g8kanit_kotu', set: 'g8_deniz_yok' }] },

    g8kanit_iyi: { set: 'sokak', on: ['baris', 'nehir'], lines: [
      ['baris', 'Tamam. Dedem bunu bilsin. Ben söylerim.'],
      ['nehir', 'Köyün en yüksek ağacından körfez görünür. Muhtarlık olarak garanti ederim.']],
      next: 'h3d' },

    g8kanit_kotu: { set: 'sokak', on: ['baris', 'nehir'], lines: [
      ['baris', 'Bilmiyorum. Dedem kırk yıl dalgaya baktı.'],
      ['nehir', 'Kırk yıl dalgaya baktı, şimdi zeytine baksın. Zeytin de dalgalanır, rüzgâr olunca.']],
      next: 'h3d' },

    h3d: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Edremit. Bayramın ikinci günü, öğle. Sokaklar boş, dükkânlar kapalı. Nöbetçi noterlik bir apartmanın birinci katında. Kapıda bir kâğıt: “Öğle arası. 13.30’da döneceğiz.” Saat on iki kırk.'],
      ['baris', 'Elli dakika. Uçuş rötarı gibi.'],
      [N, 'Apartmanın önünde bir simitçi. Bayramda simit satan tek adam. Nehir üç simit alıyor. Tapu kasadan atlıyor, simitçinin tezgâhının önünde oturuyor, bakıyor. Simitçi Tapu’ya bir simit atıyor. Tapu havada yakalıyor.'],
      ['nehir', 'Tapu simit sever. Babam her sabah ona yarım simit verirdi.'],
      [N, 'Karşıdan bir polis arabası geçiyor. Yavaşlıyor. Camdan bir polis bakıyor, Tapu’ya. Sonra Nehir’e. “Muhtarım!” diyor. “Bayramınız mübarek! Bu köpek dün televizyondaydı!”'],
      ['baris', 'Köpek de mi meşhur?'],
      ['nehir', 'Efe yayınladı. Tapu meşhur. Bir peynir firması Tapu’yu da istemiş.'],
      [N, 'Polis arabası gidiyor. Barış simidini ikiye bölüyor. Yarısını sana uzatıyor. Nehir de kendi simidini ikiye bölüyor. Yarısını sana uzatıyor. İki yarım simit, iki elde. Sen ikisini de alıyorsun. Ne yapacaksın? Simitçi gülüyor.'],
      [N, 'Barış merdivende telefonundaki mavi bir şeye bakıp gülüyor. “Dedem burada da deniz bulur” diyor.', 'g8_deniz_var'],
      [N, 'Barış merdivenden pencereye bakıyor. Deniz yok. “Dedem denizsiz yaşayamaz” diyor bir daha, kendi kendine.', 'g8_deniz_yok'],
      [N, 'Kırk dakika apartmanın merdiveninde oturuyorsunuz. Barış uçuş hikâyeleri anlatıyor: bir yolcu pilot kabinine girmek istemiş, çünkü pilotun annesiymiş. Nehir köy hikâyeleri anlatıyor: bir teyze muhtarlık seçiminde oy pusulasına “Nehir kızım” yazmış, geçersiz sayılmış, teyze bir hafta küsmüş.'],
      [N, 'Barış uykuya dalmak üzere. Nehir Tapu’yu okşuyor. Telefonun titriyor. Köyden.']],
      next: 'g8sohbet' },

    h3e: { set: 'sokak', on: ['nehir', 'baris'], next: 'h4', lines: [
      [N, 'Saat bir buçuk. Merdivenden ayak sesleri. Gözlüklü, hırkalı bir kadın, elinde bir bulmaca dergisi. Kâtip. Nehir ayağa kalkıyor. “Melek Abla!” Kâtip Nehir’i görünce gözlüğünü indiriyor. “Nehir! Bayramda noterde ne arıyorsun?”']] },

    // Mini oyun (sohbet): noterin merdiveninde Efe köyden yazıyor.
    g8sohbet: { set: 'sokak', lines: [
      [N, 'Efe. Yayın açmadan yazıyor, bu yüzden harfleri normal.']],
      ipucu: 'Efe bir şey merak ediyor ama yayına koymak istemiyor. Ona güvenirsen o da sana güvenir.',
      oyun: { tur: 'sohbet', kim: 'efe', soru: 'Efe yazıyor. Cevap ver.', akis: [
        ['efe', 'abi babaannem rıfat dedeyle tavla oynuyor. yeniyor. rıfat dede ağlıyor'],
        ['efe', 'notere niye gittiniz. kimseye söylemem'],
        { secenek: [
          { t: 'Babaannemin bir imzasına bakıyoruz. Kimseye söyleme.', y: 1, cevap: [['efe', 'söylemem. yayına da koymam. söz']] },
          { t: 'Nehir’in işi var.', y: 0, cevap: [['efe', 'tamam. inandım. inanmadım']] },
          { t: 'Senin işin değil.', y: -1, cevap: [['efe', 'peki abi']] }] },
        ['efe', 'akşam kına gecesiymiş. babaannem yayın yok dedi'],
        { secenek: [
          { t: 'Bu sefer dinle. Bir gece de telefonsuz.', y: 1, cevap: [['efe', 'dinleyeceğim. ilk defa. garip his']] },
          { t: 'Gizlice bir tane çek.', y: -1, cevap: [['efe', 'yok abi. babaannem görür. her şeyi görüyor']] },
          { t: 'Sen bilirsin.', y: 0, cevap: [['efe', 'bilmiyorum ki']] }] },
        ['efe', 'tapu da meşhur oldu bu arada. köpek olan']],
      sonucMetni: { iyi: 'Efe bir köpek emojisi gönderiyor. Altına: “tapu selam söylüyor.”', orta: 'Efe “tamam” yazıp çıkıyor.', kotu: 'Efe çevrimdışı. Bir soru işareti bırakmış.' } },
      choices: [
        { t: 'Efe’ye güvendin.', to: 'g8sohbet_iyi', sonuc: 'iyi', set: 'g8_efe_haber', adim: 'r8_yan.efe' },
        { t: 'Efe’yle yazışma kısa kaldı.', to: 'g8sohbet_kotu', set: 'g8_efe_sessiz' }] },

    g8sohbet_iyi: { set: 'sokak', on: ['nehir'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Nehir omzunun üstünden bakmış. “Efe mi? Büyüyor” diyor.'],
      ['nehir', 'Bu bayram herkes biraz büyüdü. Koç bile.']],
      next: 'h3e' },

    g8sohbet_kotu: { set: 'sokak', on: ['nehir'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Nehir bir şey sormuyor. Tapu kuyruğunu merdivene vuruyor.'],
      ['nehir', 'Kâtip geç kalıyor. Bayramda herkes geç kalır. Sen hariç.']],
      next: 'h3e' },

    h4: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Noterlik. Bir bekleme salonu, iki masa, arkada kalın kapılı bir oda. Duvarda bir Atatürk portresi ve “Lütfen sıranızı bekleyiniz” yazısı. Sıra yok. Bayram.'],
      [N, 'Masada kâtip Melek Abla. Altmışlarında, gözlüklü, hırkası omzunda. Çay içiyor, bulmaca çözüyor. Önünde bir kalem, bir silgi. Bulmacanın yarısı dolu.'],
      [N, 'Ona soruyorsun. Bir vekâletname. 2021, mart. Vekil eden Nebahat Hanım. Vekil Turan. Kâtip gözlüğünün üstünden bakıyor.'],
      [N, 'Kâtip kibar ama net. Vekâletname kayıtları gizli. Sadece vekâlet verenin kendisi ya da avukatı isteyebilir. Kimlikle. Bizzat.'],
      [N, 'Nehir bir şey söyleyecek, kâtip elini kaldırıyor. Kurallar kurallar. Bulmacasına dönüyor. Yedi harfli bir kelime arıyor, “denizci” diye. Yazamıyor.'],
      [N, 'Telefonun titriyor. Babaannen: “Ne oldu? Gelmem mi lazım? Hüsnü’nün torununun arabası burada. Hüsnü kullanır. Kırk dakikada gelirim.”', '!noter_baris'],
      [N, 'Telefonun titriyor. Babaannen: “Ne oldu? Gelmem mi lazım? Nehir’in muhtarlık arabası burada, Nehir sürer. Kırk dakikada gelirim.”', 'noter_baris'],
      [N, 'Kırk dakika. Noter ikide kapanıyor. Yarım saat var. Babaannen gelse de yetişemez. Ama belki kâtibi bir şekilde ikna edersen, kayda bir göz atar, en azından bir tarih söyler.'],
      [N, 'Kâtibin bulmacası masada. Yedi harfli, “denizci”. Duvarda bir fotoğraf, kâtibin gençliği, bir vapurun güvertesinde. Kâtip de bir zamanlar denizciymiş.']],
      ipucu: 'Kâtibin kapısı kurallarla kilitli. Ama her kilidin bir anahtarı var: bir nezaket, bir kanıt ya da sahibinin sesi.',
      choices: [
        { t: 'Bulmacaya eğil: “Yedi harf, denizci... Gemici. Ya da lostromo, sekiz olur ama.”', to: 'h4b', set: 'katip_nazik', delil: 'vekalet', adim: 'r8_saat.noter' },
        { t: 'Telefonu çıkar, hastane kaydını göster: “O gün babaannemin iki gözü bantlıydı.”', to: 'h4b', set: 'katip_kanit', delil: 'vekalet', if: 'delil_epikriz', adim: 'r8_saat.noter' },
        { t: 'Babaanneni görüntülü ara, telefonu kâtibe uzat.', to: 'h4b', set: 'katip_nebahat', delil: 'vekalet', guven: { nebahat: +1 }, adim: 'r8_saat.noter' }] },

    h4b: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Kâtip kalemi bırakıyor. Sana bakıyor. “Gemici” yazıyor. Tutuyor. Gülümsüyor. Duvardaki fotoğrafı gösteriyor. “Ayvalık-Midilli hattı” diyor. “Altmışlarda. Tayfaydım.”', 'katip_nazik'],
      [N, 'Hüsnü Kaptan’ın adını söylüyorsun. Kâtibin gözleri büyüyor. “Hüsnü mü? Halatçı Hüsnü mü? Benim lostromomdu!” Kâtip ayağa kalkıyor. Arkadaki odaya gidiyor. Bir dosyayla dönüyor.', 'katip_nazik'],
      [N, 'Telefonunu kâtibe çeviriyorsun. E-Nabız ekranı. On dört Mart 2021, Balıkesir Devlet Hastanesi. “Bilateral katarakt. İki gözü kapalı. Taburcu 18.00.” Kâtip ekrana bakıyor, gözlüğünü düzeltiyor.', 'katip_kanit'],
      [N, 'Kâtip bir süre bir şey söylemiyor. Sonra arkadaki odaya gidiyor. Bir dosyayla dönüyor. “Size gösteremem” diyor. “Ama okuyabilirim. Yüksek sesle. Duyarsanız duyarsınız.”', 'katip_kanit'],
      [N, 'Babaannen görüntülü aramayı ilk çalışta açıyor. Ekranda yüzü, arkasında Hüsnü, Gönül Hala, bir de Efe’nin kapüşonu. Telefonu kâtibe uzatıyorsun.', 'katip_nebahat'],
      [N, 'Ekranda babaannen: “Beyefendi, ben Nebahat. Kimliğim yok yanımda çünkü biri saklıyor. Ama yüzüm burada. Vekâletnamemi okuyun bana. Benim vekâletnamem. Hakkım değil mi?”', 'katip_nebahat'],
      [N, 'Kâtip ekrana bakıyor, yaşlı kadının yüzüne. Bir şey diyecek. Sonra arkadaki odaya gidiyor. Bir dosyayla dönüyor. “Usulen size veremem” diyor. “Ama okuyabilirim. Hanımefendi duysun.”', 'katip_nebahat'],
      [N, 'Kâtip dosyayı açıyor. Okuyor. On dört Mart 2021. Saat on altı kırk. Edremit İkinci Noterliği. Genel vekâletname. Vekil eden Nebahat Hanım. Vekil Turan. Yetkiler: her türlü tapu işlemi, ipotek, satış, kira, banka.'],
      [N, 'Saat on altı kırk. Edremit. Ama babaannen o gün saat on sekize kadar Balıkesir’deydi. Hastanede. İki gözü kapalı. Balıkesir’le Edremit arası bir buçuk saat.'],
      [N, 'Nehir’le göz göze geliyorsunuz. Aynı anda düşünüyorsunuz: babaannen o saatte burada olamazdı.'],
      [N, 'Kâtip bir şey daha okuyor, dosyanın kenarındaki bir notu. Kendi el yazısı. “Vekil eden koyu gözlüklü, konuşmadı. Oğlu konuştu. İmza titrek. Kimlik kontrol edildi.” Kâtip gözlüğünü çıkarıyor.'],
      [N, 'Kâtip o günü hatırlıyor. Bir kadın gelmiş, koyu gözlüklü, başörtülü, hiç konuşmamış. Oğlu her şeyi anlatmış. “Annem ameliyattan çıktı, gözleri hassas” demiş. Kimlik vermiş. Fotoğraf eski, kırk yaşında bir kadın. Kâtip yüze bakmış, bir şey dememiş.'],
      [N, 'Babaannenin kimliği. Turan Amca’nın elinde olan kimlik. O gün de onun elindeymiş. Kırk yıllık bir vesikalık, koyu bir gözlük ve bir başörtüsü. Babaannen o masaya hiç oturmamış. Başka biri oturmuş.'],
      [N, 'Saat ikiye beş var. Kâtip dosyayı kapatıyor. “Bunu söylemedim” diyor. “Ama bir gün bir savcı sorarsa, hatırlarım.”']],
      next: 'h4c' },

    h4c: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Kâtip dosyayı kapatırken bir şey hatırlıyor. Gözlüğünü çıkarıyor. 14 Mart 2021. O gün. Hatırlıyor. Çünkü tuhaf bir gündü.'],
      [N, 'Bir adam gelmiş, güler yüzlü, sırtı sıvazlayan. Yanında bir hanım. Koyu güneş gözlüğü takmış, mart ayında. Hiç konuşmamış. Adam her şeyi okumuş, hanım her şeye başını sallamış. Kâtip imza yerini göstermiş, hanım parmağıyla yoklamış, bulmuş.'],
      ['nehir', 'Parmağıyla mı yokladı? Göremiyor muydu?'],
      [N, 'Kâtip başını sallıyor. O zaman bir şey düşünmemiş. Yaşlı, yorgun, belki migren. Ama şimdi düşünüyor. Gözlüğünü takıyor, sana bakıyor.'],
      [N, 'Kâtip anlatıyor: Hanım çıkarken bir şey demiş. Tek cümle. “Turan, bu kâğıt hastane kâğıdı mı?” Adam “evet anne” demiş. Kâtip bunu unutmamış, çünkü noterde kimse “hastane kâğıdı” demez.'],
      ['nehir', 'Bunu yazılı verir misiniz? Bir tutanak. Bir beyan.'],
      [N, 'Kâtip duraklıyor. Bayram. Nöbet. Patronu yok. Bir beyan riskli. Sonra bulmacaya bakıyor. Yarım kalmış bir kelime. “Sekiz harf, adalet.” Kâtip kalemi alıyor, yazıyor: “HAKKANİYET.” Dokuz harf. Siliyor. Sonra boş bir kâğıt çekiyor.'],
      [N, 'Kâtip beyanı yazıyor. El yazısıyla, yavaş. Hatırladığı kadar. İmzalıyor. Mühür vuramıyor, yetkisi yok. Ama imzası, adı, sicil numarası. Kâğıdı sana uzatıyor.'],
      [N, 'Sonra bulmacaya dönüyor. “Sekiz harf, adalet.” Nehir eğiliyor, kâtibin kulağına fısıldıyor. Kâtip yazıyor. “HAKSEVER.” Tutmuyor. İkisi gülüyor. Bulmaca yarım kalıyor.']],
      next: 'h4d' },

    h4d: { set: 'kafe', on: ['nehir', 'baris'], lines: [
      [N, 'Noterliğin karşısında bir büfe. Tost, ayran, çay. Bayramda açık olan tek yer. Büfeci tostları kesiyor, ortadan, çapraz. Nehir tostunu ikiye bölüp yarısını Tapu’ya veriyor. Tapu kasadan atlayıp gelmiş, büfenin önünde oturuyor.'],
      [N, 'Masada üç kâğıt. Vekâletname kopyası. Epikriz ya da hastane kaydı, telefonda. Kâtibin beyanı. Üç kâğıt, bir terzinin hayatı, bir zeytinliğin yüz kırk ağacı.'],
      ['baris', 'Bunlar yeter mi? Bir mahkemede?'],
      ['nehir', 'Mahkemede bilmiyorum. Ama bir sofrada yeter. Babaannen mahkeme istemiyor. Babaannen Turan’ın yüzüne bakıp “sen bunu yaptın” demek istiyor. Herkesin önünde.'],
      [N, 'Barış tostunu yemeden bırakıyor. Kâğıtlara bakıyor. Sonra sana. “Benim babam da aynısını yaptı” diyor. “Cunda’daki ev. Dedeme sormadan teminat gösterdi. Fark ne biliyor musun? Benim babam dün gece itiraf etti. Dedeye. Sizin amcanız etmeyecek.”'],
      ['nehir', 'Etmez. Turan’ı tanırım. Turan kooperatifte bir kere yanlış tartı yaptı, iki yüz gram. Yakaladık. “Tartı bozuk” dedi. Tartıyı değiştirdik. Yine iki yüz gram. “Bu tartı da bozuk” dedi.'],
      [N, 'Barış gülüyor. Nehir gülüyor. Sen de gülüyorsun, ama bir yerde kırılıyor. Bu senin amcan. Çocukken seni omzunda taşıyan, zeytin ağacına tırmandıran amca. İki yüz gram.'],
      [N, 'Büfeci radyoyu açıyor. Yine o yerel kanal. Spiker: “Kozluca’dan bir istek daha. Nebahat Hanım, Rıfat Dede’ye bir türkü istiyor. ‘Dere boyu kavaklar.’” Nehir kahkahayı basıyor. “Babaannen cevap verdi!”'],
      [N, 'Kâğıtları toplayıp kalkıyorsunuz. Noterliğin önüne yürüyorsunuz, pikaba. Ve noterliğin önünde, gölgede, bir adam duruyor. Siyah cipinin yanında. Güler yüzlü. Sizi bekliyor.']],
      next: 'h5' },

    h5: { set: 'sokak', mood: 'gergin', on: ['turan'], lines: [
      [N, 'Noterliğin önü. Sokak boş, güneş tepede. Bir kedi apartmanın gölgesinde uyuyor. Nehir arabaya gitti, telefonla birini arıyor. Belki bir avukat, belki bir savcı.'],
      [N, 'Arkandan bir ses. Tanıdık. Kolonyalı. Gür.'],
      ['turan', 'Yeğenim. Burada mıydın? Ben de bir arkadaşı ziyarete gelmiştim. Bayram.'],
      [N, 'Turan Amca. Takım elbiseli, gülümseyen, terli. Arabası köşede, Mercedes değil, köyün kamyoneti. Sizi takip etmiş. Köyden çıktığınızdan beri.'],
      [N, 'Yanına geliyor. Kolunu omzuna atıyor. Sıkıca. Sesini alçaltıyor.'],
      ['turan', 'Bak yeğenim. Sen akıllı birisin. Ben de akıllıyım. Akıllı insanlar anlaşır. Zeytinliğin yarısı senin. Tapuyu sana devrederim, bayramdan sonra. Yarısı. Yetmiş ağaç. Her yıl iki ton zeytin.'],
      ['turan', 'Karşılığında hiçbir şey istemiyorum. Annem evlensin, mutlu olsun. Sen de bu noter işini unut. Ben borcu kapatırım, ipotek kalkar, kimse üzülmez. Annem hiçbir şey öğrenmez. Ne güzel.'],
      [N, 'Turan Amca gülümsüyor. Sonra gülüşünü siliyor. Sesi bir ton aşağı iniyor.'],
      ['turan', 'Ama unutmazsan, ben de bir şey unutmam. Facebook’u kim açtı? Annemi kim kaçırdı? Bir vasi davası açılırsa, mahkemede ilk sorulacak soru bu. Babanın yüzüne nasıl bakarsın? Annenin?'],
      [N, 'Kolunu omzundan çekiyor. Bir adım geri atıyor. Elini uzatıyor. Kalın, yüzüklü, zeytinyağı kokan bir el. Anlaşma eli.'],
      [N, 'Nehir arabanın yanında telefonla konuşuyor, sırtı dönük. Duymuyor. Kimse duymuyor. Sadece sen, Turan Amca ve uyuyan kedi.']],
      ipucu: 'Turan Amca bir kapı açıyor, bir kapı kapatıyor. Hangisinden geçeceğin, bu hikâyenin nasıl biteceğini belki de en çok belirleyecek karar.',
      choices: [
        { t: 'Elini sıkma. “Zeytinlik babaannemin, amca. Yarısı bile değil, hepsi.”', to: 'h5b', set: 'rusvet_red', guven: { nebahat: +1, baba: +1 }, adim: 'r8_yan.turan' },
        { t: 'Elini sık. Gülümse. Cebindeki telefon kayıtta.', to: 'h5b', set: 'rusvet_oyun', adim: 'r8_yan.turan' },
        { t: 'Elini sık. Gerçekten. Yetmiş ağaç, iki ton zeytin. Herkes mutlu olur.', to: 'h5b', set: 'rusvet_kabul', guven: { nebahat: -2, baba: -1 }, adim: 'r8_yan.turan' }] },

    h5b: { set: 'sokak', mood: 'gergin', on: ['turan', 'nehir'], son: true, lines: [
      [N, 'Elini sıkmıyorsun. Turan Amca’nın eli havada kalıyor. Bir saniye. İki. Sonra elini indiriyor, cebine sokuyor. Gülüşü geri gelmiyor bu sefer.', 'rusvet_red'],
      ['turan', 'Peki. Sen bilirsin. Ama yarın on birde nikâh memuru gelecek. Bir rapor, bir dilekçe, bir de kimlik. Kimlik bende, unutma. Kimlik olmadan nikâh yok.', 'rusvet_red'],
      [N, 'Turan Amca kamyonetine biniyor. Kapıyı çarparak kapatıyor. Gidiyor. Egzozunun dumanı sokakta asılı kalıyor bir süre.', 'rusvet_red'],
      [N, 'Elini sıkıyorsun. Gülümsüyorsun. Cebindeki telefon her şeyi kaydediyor. Turan Amca’nın teklifini, tehdidini, “annem hiçbir şey öğrenmez” cümlesini.', 'rusvet_oyun'],
      ['turan', 'İşte benim yeğenim! Akıllı! Babana çekmemişsin, bana çekmişsin. Yarın on birden önce noterde kâğıtları hazırlarız. Kimseye söyleme.', 'rusvet_oyun'],
      [N, 'Turan Amca sırtına üç kere vuruyor ve kamyonetine biniyor. Gidiyor. Telefonu çıkarıp kaydı durduruyorsun. İki dakika on yedi saniye. Elin titriyor.', 'rusvet_oyun'],
      [N, 'Elini sıkıyorsun. Turan Amca’nın eli sıcak, sıkı. Yetmiş ağaç. İki ton zeytin. Bir ömür sessizlik.', 'rusvet_kabul'],
      ['turan', 'Akıllısın. Yarın noterde imzalarız. Annem hiçbir şey öğrenmeyecek. Evlenecek, mutlu olacak, hepimiz mutlu olacağız.', 'rusvet_kabul'],
      [N, 'Turan Amca gidiyor. Sen sokakta kalıyorsun. Elinde hâlâ onun elinin sıcaklığı. Ve bir zeytinyağı kokusu. Yıkasan da çıkmayacak gibi.', 'rusvet_kabul'],
      [N, 'Nehir arabadan sesleniyor. Kapatmış telefonu. Yüzü ciddi.'],
      ['nehir', 'Balıkesir’de bir avukat tanıdığım var. Selda Hanım. Gönül Hanım’ın avukatıymış meğer, tesadüfe bak. Vekâletname sahteyse, ipotek de geçersiz olabilir. Ama kanıt lazım. Bir de Turan Bey’in itirafı. Ya da birinin şahitliği.'],
      [N, 'Nehir sana bakıyor. Yüzündeki ifadeyi görüyor. “Ne oldu? Turan Bey mi geldi?” Bir şey söylemiyorsun. Ya da söylüyorsun.', '!rusvet_kabul'],
      [N, 'Nehir sana bakıyor. Yüzündeki ifadeyi görüyor. “Ne oldu? Bembeyazsın.” Bir şey söylemiyorsun. Söyleyemiyorsun.', 'rusvet_kabul'],
      [N, 'Efe’nin öğleden kalma mesajı hâlâ en üstte: “kına gecesi yayın yok. babaannem yasakladı. ilk defa dinliyorum.”', 'g8_efe_haber'],
      [N, 'Efe öğlen bir şey sormuştu, cevap vermedin. Altında tek bir soru işareti.', 'g8_efe_sessiz'],
      [N, 'Telefonun titriyor. Babaannen: “Bu akşam kına gecesi. Köyün bütün kadınları gelecek. Nehir’i de getir. Bir de söyle Barış’a, kına erkeklere de yakılır bu sefer. Hüsnü istiyor.”'],
      [N, 'Ve bir mesaj daha. Bu sefer baban. Hayatında ilk defa sana uzun bir mesaj yazmış.'],
      [N, 'Baban yazıyor: “Abim bana kimliği vermiyor. ‘Yarın on birde veririm’ diyor. Ben ona kırk yıl güvendim. Bu akşam kına gecesinde onunla konuşacağım. Yanımda olur musun?”'],
      [N, 'Bugün bir saat çizildi, bir dosya açıldı, bir el uzatıldı. Cebinde kâtibin el yazısıyla bir beyan.', 'r8_saat'],
      [N, 'Pikap Kozluca’ya dönerken güneş Kaz Dağları’nın arkasına iniyor. Yarın on birde bir nikâh. Bu gece bir kına. Ve arada bir yerde, bir ailenin kırk yıllık bütün sırları bir masaya dökülecek.']],
      gelecek: 'Kına gecesinde köyün bütün kadınları türkü söylüyor, Hüsnü’nün avucuna kına yakılıyor ve kırk yıllık iki kardeş zeytinliğin ortasında karşı karşıya geliyor.' }
  }
};
