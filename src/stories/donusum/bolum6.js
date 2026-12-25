import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 6: "Noterde Saat On"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: resmi_daire (noter), kafe, kuzguncuk, iskele, apartman.
// Büyük kararlar (sonraki bölümler okur):
//   k6_tulay_sana / k6_tulay_bekle / k6_tulay_sat   Noter masasında ablanın yarı payı (sana ya da bekle: pay_bizde da konur)
//   k6_izmir_git / k6_izmir_kal                     Baran'ın İzmir teklifi
// Önceki bölümlerden okunanlar: k2_abla_serbest / k2_abla_bekle, k4_rusvet_kabul / k4_rusvet_kayit, k1_niyet_imza,
//   k3_necati_yardim, k5_baran_savun.
// Mini oyunlar: g6kanit Tuncay Bey'in "beş eder" hesabı (kanıt) · f3 süreli karar · g6ara Kuzguncuk'ta evin dışı (ara).

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Bahçede Hayriye Teyze 1971 zarfını açtı: üç daire sözü, iki daire.'],
    ['Teyzeye kooperatifi önerdin: bina kendi binasını yapsın.', 'k5_fikir_koop'],
    ['Teyzeye İpek’in üç şartını önerdin: teminat, ceza, net metrekare.', 'k5_fikir_sart'],
    ['Grupta Baran’ı savundun.', 'k5_baran_savun'],
    ['Kapının altından Versiyon 5 geldi: net yazılmış, gerisi aynı.']],
  gorevler: [
    { id: 'd6_noter', ad: 'Noterde saat on', alt: 'Ablanın yarı payı bugün bir masaya konacak. Yanında kim oturacak?',
      adimlar: [{ id: 'yan', ad: 'Ablanın yanına otur' }, { id: 'oneri', ad: 'Masada sözünü söyle' }, { id: 'hesap', ad: 'Tuncay Bey’in hesabını boz' }, { id: 'form', ad: 'Kira yardımı formlarını dağıt' }], gerek: 3,
      odul: { guven: { tulay: +1 }, not: 'Ablan sana biraz daha güveniyor.' } }],
  nodes: {
    g6soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Yedi kapının yedisinde de sarı bir kâğıt var. Her biri aynı bantla, aynı yükseklikte yapıştırılmış.'],
      [N, 'Kâğıdın en altında kalın harflerle bir sayı yazıyor: altmış gün.'],
      [N, 'Birinci kattaki kapılardan birinde kâğıt yok; biri katlayıp cebine koymuş.']],
      next: 'f00' },

    f00: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 6 · Noterde Saat On', on: ['hayriye', 'gulsen'], lines: [
      [N, 'Pazartesi sabahı, saat sekiz. Merdivende Hayriye Teyze ile Gülşen seni bekliyor; ikisi de sabahlıklı.'],
      ['gulsen', 'Notere öyle mi gidilir? Otur şuraya. Saçına iki dakika.'],
      ['hayriye', 'Kooperatif dedin ya. Bütün gece düşündüm. Babam bostanı da böyle, kimseye sormadan ekmişti.', 'k5_fikir_koop'],
      ['hayriye', 'Şart dedin ya. Bütün gece İpek Hanım’ın üç şartını sayıp uyudum. Koyun sayar gibi.', 'k5_fikir_sart'],
      [N, 'Gülşen basamağa oturtup saçını tarıyor. Teyze önlüğünün cebinden küçük, eski bir broş çıkarıyor; mavi taşlı, bir köşesi eğik.'],
      ['hayriye', 'Annenin. Bayramlık ceketine ben takmıştım, ölmeden önce bana geri verdi. “Bir gün lazım olur” dedi. Bugün lazım.'],
      [N, 'Broşun iğnesi biraz paslanmış. Teyze onu yakana takmak için elini uzatıyor.']],
      ipucu: 'Bu sabah binanın iki kadını seni notere hazırlıyor. Neyi kabul ettiğin, kimin yanında olduğunu gösterir.',
      choices: [
        { t: 'Broşu yakana taktır. Gülşen saçını bitirsin.', to: 'f0t', set: 'bros_tak', guven: { komsu: +1 } },
        { t: 'Broşu al, cebine koy. “Ablama vereyim.”', to: 'f0t', set: 'bros_abla', guven: { tulay: +1 } },
        { t: '“Geç kalıyorum!” Saçının yarısı taranmış hâlde koş.', to: 'f0t', set: 'bros_kos' }] },

    f0t: { set: 'sokak', mood: 'sokak', on: ['haldun'], lines: [
      [N, 'Teyze broşu takıyor, Gülşen son bir kez tarağı geçiriyor. İkisi merdivenin başından el sallıyor; Muhtar da kuyruğunu.', 'bros_tak'],
      [N, 'Teyze başını sallıyor: “Doğru. Ablanın hakkı.” Broş cebinde, avucunun içinde ısınıyor.', 'bros_abla'],
      [N, 'Merdivenden koşarak iniyorsun. Arkandan Gülşen bağırıyor: “Yarısı güzel oldu en azından!”', 'bros_kos'],
      [N, 'Kapının önünde Haldun’un taksisi motoru çalışır hâlde bekliyor. Haldun camı indiriyor: “Noter mi? Atla. Gülşen söyledi.”'],
      [N, 'Halaskargazi Caddesi daha Pangaltı’da kilitlenmiş. Taksimetre kapalı; Haldun direksiyona parmaklarıyla vurup duruyor.'],
      ['haldun', 'On beş dakika kaldı. Ara sokaklardan dolanırım, ama çevirme olursa beni sen kurtaracaksın.']],
      soru: 'Trafik kilit. Noter on beş dakika sonra. Ne yapıyorsun?',
      ipucu: 'Bir sabahın nasıl başladığı, o gün kime ne söyleyeceğini değiştirir.',
      choices: [
        { t: '“Dolan abi. Ne olursa olsun.”', to: 'f0', set: 'v6_taksi_dolan' },
        { t: 'İn, Osmanbey’e kadar koş.', to: 'f0', set: 'v6_taksi_kos' },
        { t: 'Ablanı ara: “Beş dakika geç kalacağım.”', to: 'f0', set: 'v6_taksi_ara' }] },

    f0: { set: 'resmi_daire', mood: 'resmi_daire', on: ['tulay', 'hakan', 'tuncay'], lines: [
      [N, 'Haldun üç ara sokaktan ve bir pazar yerinin arasından geçip seni noterin kapısına iki dakika kala bırakıyor. Para almıyor. “Ruhsat zaten bende değil” deyip gülüyor.', 'v6_taksi_dolan'],
      [N, 'Osmanbey’e kadar koşuyorsun. Noterin kapısına vardığında nefes nefesesin; saçın yine dağılmış.', 'v6_taksi_kos'],
      [N, 'Ablan ilk çalışta açıyor. “Tamam” diyor, hiç kızmadan. Sesinde bir şaşkınlık var; biri ona geç kalacağını ilk kez haber vermiş gibi.', 'v6_taksi_ara'],
      [N, 'Pazartesi, saat dokuzu kırk beş geçiyor. Şişli On Dördüncü Noterliği’nin bekleme salonunda plastik bir çiçek ve bir su sebili var.'],
      [N, 'Ablan lacivert tayyörünü giymiş. Çantasının ağzından bir zarfın köşesi görünüyor: “Avukat Sezin Ateş.”'],
      [N, 'Hakan sebilin yanında hesap makinesine bir şeyler yazıyor. Tuncay Bey kapıdan giriyor, elinde bir dosya.'],
      ['tuncay', 'Ortağım da gelmiş! Ailece bir sabah.', 'k1_niyet_imza'],
      ['tuncay', 'Tülay Hanım, kardeşiniz de buradaymış. Güzel. Aile toplantısı olsun dedim zaten.', 'k1_niyet_ret'],
      ['tulay', 'Benim kararım dedin. Bugün o kararı vereceğim.', 'k2_abla_serbest'],
      ['tulay', 'Bekle dedin. Bekledim. Bugün beklemeyeceğim belki.', 'k2_abla_bekle'],
      [N, 'Salonda üç sandalye boş: biri ablanın yanında, biri Tuncay Bey’in, biri sebilin önünde Hakan’ın.']],
      ipucu: 'Bu salonda nereye oturduğun, masaya kimin tarafında gireceğini gösterir.',
      choices: [
        { t: 'Ablanın yanına otur.', to: 'f1', set: 'noter_abla_yan', guven: { tulay: +1 }, adim: 'd6_noter.yan' },
        { t: 'Tuncay Bey’le tokalaş: “Hoş geldiniz.”', to: 'f1', set: 'noter_tuncay' },
        { t: 'Hakan’ın yanına git: “Hesap ne diyor enişte?”', to: 'f1', set: 'noter_hakan' }] },

    f1: { set: 'resmi_daire', mood: 'gergin', on: ['tulay'], lines: [
      [N, 'Ablan bir şey demiyor ama çantasını sandalyeyle senin arana değil, öbür yanına koyuyor.', 'noter_abla_yan'],
      [N, 'Tuncay Bey’in eli sıcak. “İyi bir gün” diyor. Ablan bu tokalaşmayı görüyor ve başını çeviriyor.', 'noter_tuncay'],
      [N, 'Hakan ekranı sana gösteriyor: bir rakam ve altında “borç” yazan bir satır. Sonra ekranı hemen kapatıyor.', 'noter_hakan']],
      next: 'f1_t' },

    f1_t: { set: 'resmi_daire', mood: 'gergin', on: ['tulay'], lines: [
      [N, 'Ablan kalkıyor, “Bir dakika” deyip seni koridora çekiyor. Koridorun ucunda bir pencere var; aşağıda trafik.'],
      ['tulay', 'Üç aydır bir boşanma avukatıyla görüşüyorum. Sezin Hanım. Hakan bilmiyor.'],
      ['tulay', 'Annemin sigortasından gelen parayla kendi adıma bir hesap açtım. Kaçış biletim, diyorum ona.'],
      ['tulay', 'Dün öğrendim: Hakan, Tuncay Bey’e ödeme için kendi hesap numarasını vermiş. Benim payımın parası onun hesabına yatacakmış.'],
      [N, 'Ablanın elinde bir peçete var; iki kez katlıyor, sonra açıyor. Ağlamıyor. Ablan ağlamaz.']],
      ipucu: 'Ablan ilk kez sana bir şey itiraf etti. Şimdi söyleyeceğin, onu masaya nasıl gönderdiğini belirler.',
      tepki: [{ satir: 1, secenekler: [{ t: 'Abla…', y: 1, cevap: 'Sus. Bitirmeme izin ver.' }, { t: '(elini tut)', y: 1 }] }],
      choices: [
        { t: '“Sen ne karar verirsen, para senin hesabına yatacak. Bunu birlikte sağlarız.”', to: 'f2', set: 'koridor_destek', guven: { tulay: +1 } },
        { t: '“Neden bana daha önce söylemedin abla?”', to: 'f2', set: 'koridor_sitem' },
        { t: '“İpek’i arayalım. Şimdi.”', to: 'f2', set: 'koridor_ipek' }] },

    f2: { set: 'resmi_daire', mood: 'resmi_daire', on: ['tulay', 'tuncay', 'hakan'], lines: [
      ['tulay', 'Söylemek kolay değildi. Bizim evde rakam konuşulur, böyle şeyler konuşulmaz.', 'koridor_sitem'],
      [N, 'İpek telefonu ikinci çalışta açıyor. Hızlı konuşuyor: kardeşler arasında vadeli satış olur, para kimin hesabına yatacaksa sözleşmeye o yazılır.', 'koridor_ipek'],
      [N, 'Ablan gözünü kırpmadan dinliyor. Sonra başını sallıyor: “Tamam. Girelim.”', 'koridor_destek'],
      [N, 'Noter Bey altmışlarında; masasında bir ataş kutusu ve plastik bir çiçek daha var. Önünde Tuncer Yapı’nın hazırladığı satış sözleşmesi duruyor.'],
      ['tuncay', 'Peşin, Tülay Hanım. Bugün imzalarsanız yarın hesapta.'],
      [N, 'Hakan sandalyesinde öne eğiliyor. Ablan kalemi alıyor, bırakıyor, sana dönüyor.'],
      ['tulay', 'Üç yol var. Sana satarım, taksitle; para benim hesabıma yatar. Ya da bugün hiçbir şey imzalamam. Ya da Tuncay Bey’e satarım, ama para benim hesabıma.'],
      ['tulay', 'Sen söyle. Annemin evi. Bu sefer sen söyle.']],
      ipucu: 'Ablan kararı sana bıraktı. Bugün bu masada seçtiğin, beş numaranın kimde kalacağını ve ablanın nereye gideceğini değiştirecek.',
      choices: [
        { t: '“Payını ben alayım abla. Taksitle. Para senin hesabına.”', to: 'f2b', set: ['k6_tulay_sana', 'pay_bizde'], guven: { tulay: +1 }, adim: 'd6_noter.oneri',
          buyuk: 'Ablanın payını sen aldın, yirmi dört taksitle. Beş numara artık tamamen senin, borcuyla birlikte.' },
        { t: '“Bugün hiçbir şey imzalama. Önce boşanman bitsin.”', to: 'f2b', set: ['k6_tulay_bekle', 'pay_bizde'], adim: 'd6_noter.oneri',
          buyuk: 'Ablan bugün imza atmadı. Pay hâlâ ikinizin.' },
        { t: '“Sat abla. Para senin hesabına yatsın. Özgür ol.”', to: 'f2b', set: 'k6_tulay_sat', guven: { tulay: +1 }, adim: 'd6_noter.oneri',
          buyuk: 'Ablan payını Tuncer Yapı’ya sattı. Beş numaranın yarısı artık onların.' }] },

    f2b: { set: 'resmi_daire', mood: 'gergin', on: ['tulay', 'hakan', 'tuncay'], lines: [
      ['hakan', 'Taksit mi? Yirmi dört ay mı? Biz bugün para bekliyorduk Tülay!', 'k6_tulay_sana'],
      ['tulay', 'Biz değil Hakan. Ben. Ve ben bekleyebilirim.', 'k6_tulay_sana'],
      ['hakan', 'İmzalamıyor musun? Bu adam buraya kadar geldi. Ben randevu aldım!', 'k6_tulay_bekle'],
      ['tulay', 'Sen aldın. Ben gelmedim. Ben sadece buradayım.', 'k6_tulay_bekle'],
      ['hakan', 'Hesap numarası yanlış yazılmış. Noter Bey, bir düzeltme yapalım.', 'k6_tulay_sat'],
      ['tulay', 'Yanlış değil. Benim numaram. Noter Bey, devam edelim.', 'k6_tulay_sat']],
      next: 'f2b_t' },

    f2b_t: { set: 'resmi_daire', mood: 'gergin', on: ['tulay', 'hakan', 'tuncay'], lines: [
      [N, 'Noter Bey gözlüğünün üstünden ikisine bakıyor. Uzun bir meslek hayatında bu konuşmayı çok duymuş gibi, bir ataşı düzeltiyor.'],
      ['tuncay', 'Tülay Hanım, aile meselelerine karışmam. Ama bu masada bir karar verildi, biliyorsunuz.']],
      tepki: [{ satir: 1, secenekler: [{ t: '(ablanın yanında dur)', y: 0 }, { t: 'Biliyoruz.', y: 0, cevap: 'Güzel. O zaman yazalım.' }] }],
      next: 'f3' },

    f3: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, 'Noter Bey kardeşler arası vadeli satış sözleşmesini yazdırıyor: yirmi dört senet, para ablanın kendi hesabına. Tuncay Bey dosyasını yavaşça kapatıyor.', 'k6_tulay_sana'],
      [N, 'Ablan kalemi masaya koyuyor. “İmzalamıyorum” diyor. Tuncay Bey “Tabii, tabii” diyor; bu sefer gülümsemesi hiç gelmiyor.', 'k6_tulay_bekle'],
      [N, 'Ablan imzalıyor. Hesap numarasının yerine kendi numarasını yazıyor. Hakan ekrana bakıp donup kalıyor.', 'k6_tulay_sat'],
      [N, 'Koridorda ablan Hakan’ın karşısına geçiyor. Sesini hiç yükseltmeden söylüyor: “Boşanıyoruz, Hakan. Avukatım seni arayacak.”'],
      [N, 'Hakan bir şey söylemeye çalışıyor; ağzı açılıp kapanıyor. Sonra hesap makinesini cebine koyup asansöre yürüyor.'],
      [N, 'Tuncay Bey yanına geliyor. Sesi hâlâ kibar, cümleleri değil.'],
      ['tuncay', 'Üçte iki tamamlanınca imza vermeyenin payına teklif yapılır. Kabul etmezse Bakanlık açık artırmaya çıkarır. Doğan Bey’in dairesini de peşin alıyorum.'],
      ['tuncay', 'Hesap yap: altı benim, iki benim, Necati Abi imzalı, Haldun imzalı. Bir de beşin yarısı. Beş eder.', 'k6_tulay_sat'],
      ['tuncay', 'Hesap yap: altı benim, iki benim, Necati Abi imzalı, Haldun imzalı. Bir tane daha bulurum. Beş eder.', 'pay_bizde'],
      ['tuncay', 'Senin kâğıdın da duruyor bende. Unutma, sen de bu hesabın içindesin.', 'k4_rusvet_kabul']],
      sure: 10,
      ipucu: 'Tuncay Bey bir hesap yaptı. Onu şimdi bozarsan koridordan başı dik çıkarsın.',
      choices: [
        { t: '“Hesabınızda bir eksik var.” Telefonundaki belgeleri aç.', to: 'g6kanit', set: 'tehdit_hesap' },
        { t: '“Kapıdaki teklifinizin kaydı bende.”', to: 'g6kanit', set: 'tehdit_kayit', if: 'k4_rusvet_kayit' },
        { t: 'Bir şey söyleme. Ablanın yanına dön.', to: 'fH', set: 'tehdit_sus', varsayilan: true }] },

    g6kanit: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay'], lines: [
      [N, 'Tuncay Bey kaşlarını kaldırıyor. “Peki, kayıt” diyor. “Sen de bir kayıt dinle: bu şehirde herkes bir şey kaydediyor.” Sonra bekliyor.', 'tehdit_kayit'],
      [N, 'Tuncay Bey kollarını kavuşturup bekliyor. Telefonunda ne gösterirsen onu tartacak.']],
      ipucu: 'Beş etmeyen bir hesap ya eski bir sözleşmede ya da yarım kalmış bir binada saklıdır.',
      oyun: { tur: 'kanit', kim: 'tuncay', soru: 'Tuncay Bey’e ne gösteriyorsun?',
        esyalar: [
          { id: 's1971', delil: 's1971', sonuc: 'dogru', tepki: '“Hayriye Teyze bu binayı bir kere eksik teslim aldı” diyorsun. “İki oyunu size vermeyecek.” Tuncay Bey’in yüzü bir an kararıyor.' },
          { id: 'bahce', delil: 'bahcelievler', sonuc: 'dogru', tepki: '“Yenibosna’da kırk iki kişi beş yıldır kirada. Doğan Bey bunu duyunca dairesini size satar mı?” Tuncay Bey cevap vermiyor.' },
          { id: 'tapu', delil: 'tapu7', sonuc: 'yanlis', tepki: 'Tapuyu gösteriyorsun. Tuncay Bey gülüyor: “Biliyorum. Teyzenin iki oyu var. Ben de onu hesaba kattım zaten.”' },
          { id: 'pogaca', ad: 'Cebindeki poğaça', t: 'Sabah Baran’ın bıraktığı poşetten kalmış.', sonuc: 'komik', tepki: 'Poğaçayı uzatıyorsun. Tuncay Bey bir an bakıyor. “Fazla tereyağı koyuyor” diyor. “Annesi de öyle yapardı.”' }],
        sonucMetni: { dogru: 'Tuncay Bey telefonunu çıkarıp bir numarayı arıyor, koridorun öbür ucuna yürüyor. Hesabı yeniden yapıyor.', yanlis: 'Tuncay Bey omzuna hafifçe dokunup gidiyor. Hesabı hâlâ tutuyor.', komik: 'Tuncay Bey poğaçayı almıyor ama yüzü bir saniye yumuşuyor.' } },
      choices: [
        { t: 'Tuncay Bey’in hesabını bozdun.', to: 'fH', sonuc: 'dogru', set: 'g6_hesap_bozuk', guven: { komsu: +1 }, adim: 'd6_noter.hesap' },
        { t: 'Tuncay Bey’in hesabı tuttu.', to: 'fH', set: 'g6_hesap_tam' }] },

    fH: { set: 'resmi_daire', mood: 'resmi_daire', on: ['hakan'], lines: [
      [N, 'Asansörün önünde Hakan bekliyor. Asansör gelmiş, kapısı açılmış, kapanmış; Hakan binmemiş.'],
      ['hakan', 'On beş yıl. Galeri battı diye on beş yıl bitiyor mu? Sen söyle, sen bilirsin. Ablan seni dinler.'],
      ['hakan', 'Borcum var, evet. Ama kimseye kötülüğüm yok. Hesap yaptım, o kadar. Benim işim hesap.'],
      [N, 'Hesap makinesi elinde, ekranı kapalı. İlk kez rakamsız konuşuyor.']],
      ipucu: 'Hakan senden bir şey istiyor. Ona verdiğin cevap, ablanın yanında kimin kalacağını değiştirmez ama ablan duyacak.',
      choices: [
        { t: '“Ablamın kararı enişte. Ben yanında olacağım, o kadar.”', to: 'f4', set: 'hakan_net', guven: { tulay: +1 } },
        { t: '“Bir avukat tut. Ablamı rahat bırak.”', to: 'f4', set: 'hakan_sert' },
        { t: '“Kendine iyi bak Hakan Abi.”', to: 'f4', set: 'hakan_yumusak' }] },

    f4: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      [N, 'Hakan başını sallıyor, asansöre biniyor. Ablan koridorun ucundan her şeyi duymuş; bir şey demiyor, yalnızca koluna giriyor.', 'hakan_net'],
      [N, 'Hakan bir an sana bakıp merdivenlere yürüyor. Topuk sesleri katlar boyunca iniyor.', 'hakan_sert'],
      [N, 'Hakan şaşırıyor. “Sen de” diyor. Asansörün kapısı aralarında kapanıyor.', 'hakan_yumusak'],
      [N, 'Noterin karşısındaki kafede ablan menüye uzun uzun bakıyor. Sonra garsona dönüyor: “Latte.” Hayatında ilk kez.'],
      ['tulay', 'Hakan latteyi şımarıklık sayardı. Bugün şımaracağım.'],
      [N, 'Fincanı iki eliyle tutuyor. Bir süre pencereden dışarı bakıyor, sonra yeniden sana dönüyor.'],
      ['tulay', 'Annemle son pazar ne konuştuğumuzu hiç sormadın. Kırk dakika.'],
      ['tulay', 'Dedi ki: “Evi satma demeyeceğim ama kardeşine sor.” Bir de dedi ki: “Dikiş makinesini Tülay alsın. Sökemiyorsa dikmek ister.”'],
      [N, 'Ablan gülüyor, gözleri doluyor. Annen hep böyle konuşurdu; sana değil, senin hakkında, sanki sen yokmuşsun gibi.'],
      ['tulay', 'Söküyorum işte. Hakan’ı söküyorum. Sonra belki bir şey dikerim.']],
      ipucu: 'Ablan annenizin son sözünü sana verdi. Ona ne verdiğin, aranızdaki şeyi değiştirecek.',
      choices: [
        { t: '“Makine senin abla. Bu hafta sonu gel, birlikte paketleyelim.”', to: 'f5', set: 'abla_makine', guven: { tulay: +1 } },
        { t: '“Bir süre İstanbul’da kal. Bende kal.”', to: 'f5', set: 'abla_kal', guven: { tulay: +1 } },
        { t: '“Bir tablo yap abla. Boşanmayı da tabloya dök, ben yanında olurum.”', to: 'f5', set: 'abla_tablo' }] },

    f5: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['baran?baran>=3'], lines: [
      ['tulay', 'Cumartesi. Ama dantel örtüsüyle gelecek. Örtüsüz kabul etmem.', 'abla_makine'],
      [N, 'Ablan bir süre bir şey demiyor. Sonra “Çekyatın rahat mı?” diye soruyor. Bu bir evet.', 'abla_kal'],
      [N, 'Ablan peçetenin arkasına iki sütun çiziyor: “Önce” ve “Sonra.” “Sonra” sütunu boş kalıyor, ama çizgiyi silmiyor.', 'abla_tablo'],
      [N, 'Öğleden sonra İpek’in bulduğu bir ilana bakmaya Kuzguncuk’a gidiyorsun. İnşaat sürerken kirada kalabileceğin, iki odalı ahşap bir ev.'],
      [N, 'Ev sahibi Sabahattin Hoca emekli bir öğretmen. Beş yıl önce kendi binası yıkılmış; elinde on iki tane eski anahtar var, hiçbirini atamamış.'],
      [N, 'Baran da uyanıp peşinden gelmiş. Arka bahçedeki eski fırının kapağını açıp içine bakıyor, “Hâlâ çeker bu” diyor.', 'baran>=3'],
      [N, 'Sabahattin Hoca sana evin içini gösterirken “Kedi olabilir” diyor. “Önceki kiracının kedisi vardı, bahçe ona alıştı.”']],
      ipucu: 'Hoca bu evi kime vereceğini tartıyor. Ona ne dediğin, otuz ayı nerede geçireceğini belirleyebilir.',
      choices: [
        { t: '“On iki anahtarı neden atmadınız hocam?”', to: 'f5b', set: 'hoca_anahtar' },
        { t: '“Bizim binanın bir kedisi var. Muhtar. Belki o da gelir.”', to: 'f5b', set: 'hoca_kedi', guven: { komsu: +1 } },
        { t: '“Kira yardımı ne kadar sürer bilmiyorum hocam, açık konuşayım.”', to: 'f5b', set: 'hoca_acik' }] },

    f5b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: [], lines: [
      [N, 'Hoca anahtarlardan birini alıp sana gösteriyor. “Bu benim dairemin” diyor. “Bina yok ama anahtar duruyor. Bazı kapılar böyle açılır.”', 'hoca_anahtar'],
      [N, 'Hoca gülüyor. “Muhtar mı? Gelsin. Bu bahçenin de bir muhtarı olsun.”', 'hoca_kedi'],
      [N, 'Hoca başını sallıyor. “Benimki de bilinmiyordu” diyor. “Otuz ay dediler, kırk iki oldu. Siz rahat olun, ben sizi sokağa atmam.”', 'hoca_acik'],
      [N, 'Hoca mutfağa çay koymaya gidiyor. Bahçede bir incir ağacı var; dalları evin çatısına uzanıyor.']],
      next: 'g6ara' },

    g6ara: { set: 'kuzguncuk', mood: 'kuzguncuk', lines: [
      [N, 'Hoca içeride çay koyarken evin dışını dolaşıyorsun. İnşaat otuz ay sürerse burası evin olacak.']],
      ipucu: 'Akan bir ev balkonunun oluğundan, güvensiz bir ev kilidinden belli olur. Bir de kediye kapı açan ev, kediyi önceden bekler.',
      oyun: { tur: 'ara', soru: 'Hoca çayla dönmeden evin dışına bak.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'sacak', ad: 'Balkon', t: 'Balkonun oluğu tertemiz. Biri her sonbahar yaprakları elle almış.' },
          { yer: 'kapi', ad: 'Kemerli kapı', t: 'Kilit yepyeni. Eski anahtar deliği macunla kapatılmış.' },
          { yer: 'duvar', ad: 'Saksıların dibi', t: 'Duvar dibindeki saksıların arasında ağzına kadar su dolu bir kedi kabı var.' },
          { yer: 'pencere', ad: 'Pencere kepengi', bos: true, t: 'Kepenk kapalı. Arkanda deniz yok, ama sesi geliyor.' },
          { yer: 'zemin', ad: 'Taş döşeme', bos: true, t: 'Taşların arasında ezilmiş bir incir. Ayakkabın artık Kuzguncuk kokuyor.' }],
        sonucMetni: { tamam: 'Oluk temiz, kilit yeni, kedinin suyu hazır. Hoca kapıdan sesleniyor: “Çay demlendi.”', eksik: 'Hoca kapıdan sesleniyor: “Çay demlendi.” Ayakkabındaki inciri siliyorsun.' } },
      choices: [
        { t: 'Evin dışını da gördün.', to: 'f6', sonuc: 'tamam', set: 'g6_ev_saglam' },
        { t: 'Evin dışına doğru dürüst bakamadın.', to: 'f6', set: 'g6_ev_bakilmadi' }] },

    f6: { set: 'iskele', mood: 'iskele', on: ['baran'], lines: [
      [N, 'Hoca anahtarı veriyor: “Ne zaman isterseniz.” Evin sağlam olduğunu artık biliyorsun. İçin tam rahat değil, ama bu da bir şey.', 'g6_ev_saglam'],
      [N, 'Hoca anahtarı veriyor. Bir dahaki sefere evin dışına da bakacaksın; bugün aklın başka yerdeydi.', 'g6_ev_bakilmadi'],
      [N, 'Grupta onu savunduğun günden beri Baran her şeyi önce sana söylüyor. Bunu da önce sana söyleyecek; yüzünden belli.', 'k5_baran_savun'],
      [N, 'Pastanenin kapısında ona soru sorduğun günden beri Baran cevaplarını hazırlayıp geliyor. Bugün de bir kâğıda not almış, cebinden ucu görünüyor.', 'k5_baran_sor']],
      next: 'f6_t' },

    f6_t: { set: 'iskele', mood: 'iskele', on: ['baran'], lines: [
      [N, 'Akşamüstü Kuzguncuk iskelesindesiniz. Baran elinde iki simitle geliyor; birini sana uzatıyor, öbürünü martılarla bölüşüyor.'],
      ['baran', 'İzmir’de büyük bir otel pasta şefi arıyor. Ustamın arkadaşı aradı. Maaş şimdikinin üç katı.'],
      ['baran', 'Ay sonuna kadar cevap vermem lazım. Babamdan uzak, binadan uzak, her şeyden uzak.'],
      [N, 'Vapur yanaşıyor. Motorlar geri çalışıyor, iskele titriyor. Baran korkuluğa yaslanmış, sana bakmıyor.'],
      ['baran', 'Bir şey söylersen onu yaparım. Ne söylersen. Bu yüzden belki hiçbir şey söylememelisin.']],
      ipucu: 'Baran kararını sana bırakıyor. Bugün söylediğin, sezonun sonunda onun hangi şehirde uyanacağını belirleyebilir.',
      tepki: [{ satir: 2, secenekler: [{ t: 'Üç katı mı?', y: 0, cevap: 'Üç katı. Ama orada merdiven yok.' }, { t: '(simidi bırak)', y: 0 }] }],
      choices: [
        { t: '“Git. Bu senin şansın. Ama dönüş biletini de al.”', to: 'f6b', set: 'k6_izmir_git', guven: { baran: +1 },
          buyuk: 'Baran’a “Git” dedin. Dönüş biletini de alacak.' },
        { t: '“Kalma demeyeceğim. Ama kalırsan çok sevinirim.”', to: 'f6b', set: 'k6_izmir_kal', guven: { baran: +1 },
          buyuk: 'Baran’a kalmasını istediğini söyledin. Kalacak.' }] },

    f6b: { set: 'iskele', mood: 'gece', on: ['baran'], lines: [
      ['baran', 'Gideceğim o zaman. Ama gitmeden önce bu binanın temeline bakacağım. Söz.', 'k6_izmir_git'],
      [N, 'Baran simidin son lokmasını martıya atıyor. “Kalıyorum” diyor. “Ustama yarın söylerim.” Sesi hafiflemiş.', 'k6_izmir_kal'],
      [N, 'Karaköy’e dönen vapurun güvertesindesiniz. Rüzgâr saçındaki unu dağıtıyor, hava kararmış.'],
      ['baran', 'Annem vapuru çok severdi. Hayriye Teyze’nin yanında çırakken pazarları bir tur atarmış. Hep en arkada otururmuş, martılara bakmak için.'],
      [N, 'Baran cebinden Melek Teyze’nin verdiği kırmızı düğmeyi çıkarıp avucunda çeviriyor.'],
      ['baran', 'Bunu sana versem saçma mı olur?']],
      ipucu: 'Baran sana küçük bir şey uzatıyor. Ne yaptığın, aranızdaki şeyin adını koyabilir.',
      choices: [
        { t: 'Avucunu aç.', to: 'f7', set: 'dugme_al', guven: { baran: +1 } },
        { t: '“Sende kalsın. Annenden kalan tek düğme o.”', to: 'f7', set: 'dugme_ver' },
        { t: 'Düğmeyi değil, elini tut.', to: 'f7', set: 'dugme_el', guven: { baran: +1 } }] },

    f7: { set: 'apartman', mood: 'gece', on: ['gulsen', 'haldun'], lines: [
      [N, 'Baran düğmeyi avucuna bırakıyor, parmaklarını kapatıyor. Vapur Karaköy’e yanaşana kadar elini bırakmıyor.', 'dugme_al'],
      [N, 'Baran düğmeyi cebine koyuyor. “Haklısın” diyor. “Ama bir gün yine soracağım.”', 'dugme_ver'],
      [N, 'Baran şaşırıyor, sonra gülüyor. Düğme avucunda kalıyor, senin elin de onun elinde.', 'dugme_el'],
      [N, 'Feriköy’e döndüğünde yedi kapının yedisinde de sarı bir kâğıt var: tahliye tebligatı. Altmış gün sonra elektrik, su ve doğalgaz kesilecek.'],
      [N, 'Gülşen kendi kapısının önünde, tebligatı okuyor. Saçı bugün hiç boyanmamış; diplerindeki beyazları ilk kez görüyorsun.'],
      ['gulsen', 'Boyamadım. Neyi boyayayım? Altmış gün sonra ayna bile kalmayacak.'],
      [N, 'Haldun kendi tebligatını katlayıp cebine koyuyor. Kapıda kâğıt kalmıyor.'],
      ['haldun', 'Görmezsem olmamış sayılır. Taksicilik böyle öğretti bana.']],
      ipucu: 'Bina ilk kez bir tarihle yüz yüze. Bu gece kimi aradığın, altmış günü kimle geçireceğini belirler.',
      choices: [
        { t: 'Hayriye Teyze’ye in. Tebligatı birlikte okuyun.', to: 'f7h', set: 'tebligat_teyze', guven: { komsu: +1 } },
        { t: 'Gruba yaz: “Altmış gün. Yarın akşam bahçede, herkes.”', to: 'f7h', set: 'tebligat_grup', guven: { komsu: +1 } },
        { t: 'İpek’i ara: “Tebligata itiraz edebilir miyiz?”', to: 'f7h', set: 'tebligat_ipek' }] },

    f7h: { set: 'apartman', mood: 'gece', on: ['haldun'], lines: [
      [N, 'Sen aşağı inmeden Haldun seni merdivende durduruyor. Cebindeki katlanmış tebligatı bir an dışarı çıkarıp yine sokuyor.'],
      ['haldun', 'Sabah “ruhsat bende değil” dedim ya. Şaka değildi.', 'v6_taksi_dolan'],
      ['haldun', 'Sana bir şey söyleyeyim, kimse bilmiyor. Taksi benim değil. Plaka Cevdet Bey’in. Yirmi yıldır onun plakasında çalışıyorum.'],
      ['haldun', 'Tuncay Bey yarı hisseme para teklif etti. O parayla plaka alırım. Yirmi yıl sonra ilk kez kendi taksimi sürerim.'],
      [N, 'Boynundaki anahtar sallanıyor. Taksinin değil, evin anahtarı olduğunu ilk kez fark ediyorsun.']],
      ipucu: 'Haldun bir hayalini söyledi. Ona ne dediğin, oyunu nereye koyacağını etkileyebilir.',
      choices: [
        { t: '“Plaka için başka bir yol bulalım abi. Evin yarısını verme.”', to: 'f8', set: 'haldun_plaka_ret', guven: { komsu: +1 } },
        { t: '“Senin hayalin abi. Gülşen Abla’yla konuş ama.”', to: 'f8', set: 'haldun_plaka_gulsen' },
        { t: 'Bir şey deme. Omzuna vur.', to: 'f8', set: 'haldun_plaka_sus' }] },

    f8: { set: 'apartman', mood: 'gece', on: ['hayriye', 'necati?k3_necati_yardim'], lines: [
      [N, 'Haldun derin bir nefes alıyor. “Başka yol” diyor. “Hep başka yol. Peki, bakalım.”', 'haldun_plaka_ret'],
      [N, 'Haldun 4 numaranın kapısına bakıyor. “Konuşurum” diyor. “Bu sefer önce ona.”', 'haldun_plaka_gulsen'],
      [N, 'Haldun omzundaki elinin üstüne kendi elini koyuyor, sonra kapısına giriyor.', 'haldun_plaka_sus'],
      [N, 'Teyze tebligatı gözlüğünü takmadan okuyor, sonra taburesine oturuyor. “Altmış gün” diyor. “Cevat bize kırk gün vermişti. Gelişme var.”', 'tebligat_teyze'],
      [N, 'Grup bir dakika içinde dolup taşıyor. Doğan Bey bile “GELİYORUM” yazıyor; neye geldiğini kimse anlamıyor.', 'tebligat_grup'],
      [N, 'İpek hemen cevap veriyor: “Tebligata değil, sözleşmeye itiraz edilir. Altmış gün kanunun süresi. Ama imza zorunlu değil.”', 'tebligat_ipek'],
      [N, 'Merdivende kira yardımı formları dağıtılıyor. Necati Bey her kapıya bir form koymuş, kiracılara da iki tane.', 'k3_necati_yardim'],
      [N, 'Merdivende kira yardımı formları dağıtılıyor. Gülşen her kapıya bir form koymuş; Necati Bey’in kapısına koymamış.', 'k3_necati_birak'],
      ['hayriye', 'Çatı katının kirası için de form lazım. Baran’la el yazısıyla bir kâğıt yapmıştık. “Kira: Nevin’in hatırına.” Bunu belediye kabul eder mi?']],
      ipucu: 'Formlar herkese yetmeyebilir. Hangisini nereye götürdüğün, kimin eli boş kalacağını belirler.',
      choices: [
        { t: 'Teyzenin kâğıdıyla Baran’ın formunu birlikte doldur, herkesinkini de kontrol et.', to: 'f9', set: 'form_herkes', guven: { komsu: +1 }, adim: 'd6_noter.form' },
        { t: '2 numaranın öğrencilerine ve Baran’a, kiracılara öncelik ver.', to: 'f9', set: 'form_kiraci', guven: { baran: +1 }, adim: 'd6_noter.form' },
        { t: 'Önce kendi formunu doldur.', to: 'f9', set: 'form_kendin' }] },

    f9: { set: 'apartman', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Gece yarısına kadar mutfak masasında formları dolduruyorsun. Teyze yanına bir tabak kurabiye bırakıyor.', 'form_herkes'],
      [N, 'Öğrenciler formları alıp üçü birden sarılıyor. Baran’ın formunu kapısının altından itiyorsun.', 'form_kiraci'],
      [N, 'Kendi formunu bitiriyorsun. Yukarıdan, aşağıdan, yan daireden kalem sesleri geliyor; herkes kendi formunu dolduruyor.', 'form_kendin'],
      [N, 'Gece bire doğru kapın çalıyor. Hayriye Teyze sabahlığıyla eşikte; arkasında kendi kapısı ardına kadar açık.'],
      ['hayriye', 'Muhtar yok. Tebligatı okurken kapıyı açık bırakmışım. Kendi başına bu binadan hiç çıkmamıştı, yavrum. On iki yıl.']],
      soru: 'Muhtar kayıp. Nereye bakıyorsun?',
      ipucu: 'Kediler saklanır. Asıl mesele, o gece kimin teyzenin yanında olduğu.',
      choices: [
        { t: 'Çatıya çık, Baran’ın kapısına bak.', to: 'f9m', set: 'v6_muhtar_cati' },
        { t: 'Bodruma in, kömürlüğe bak.', to: 'f9m', set: 'v6_muhtar_bodrum' },
        { t: 'Teyzenin yanına otur: “Kediler döner teyze.”', to: 'f9m', set: 'v6_muhtar_bekle' }] },

    f9m: { set: 'apartman', mood: 'gece', on: ['dogan', 'hayriye'], lines: [
      [N, 'Çatı katının önünde Muhtar yok. Baran’ın paspasında yalnızca birkaç tekir tüyü var; aşağı inerken her kapıya “pisi pisi” diye fısıldıyorsun.', 'v6_muhtar_cati'],
      [N, 'Kömürlükte örümcek ağı, eski bir bisiklet ve yarım çuval kömür var; kedi yok. Elin yüzün kararmış hâlde yukarı çıkıyorsun.', 'v6_muhtar_bodrum'],
      [N, 'Teyzenin yanına, basamağa oturuyorsun. İkiniz de merdiven boşluğuna bakıyorsunuz. Teyze “Annen de böyle derdi” diyor, başını omzuna yaslıyor.', 'v6_muhtar_bekle'],
      [N, 'Gece 02.10. Sokak kapısı açılıyor, bir valizin tekerlekleri merdivenin ilk basamağına çarpıyor.'],
      [N, 'Merdivenin başında Doğan Bey duruyor: şapkası başında, bir elinde valiz, öbüründe file dolusu portakal.'],
      ['dogan', 'BEN GELDİM ARKADAŞLAR! SÜRPRİZ!'],
      [N, 'Kapılar birer birer açılıyor. Doğan Bey valizi açıyor; portakalların altında çerçeveli bir fotoğraf var: 1972, binanın önü, genç bir Doğan, siyah saçlı bir Necati, elinde makasla Hayriye.'],
      [N, 'Portakalların arasından tekir bir kafa uzanıyor. Muhtar. Valiz merdivende açılırken içine atlamış; Doğan Bey “Bunu Antalya’dan getirmedim” diyor.'],
      ['dogan', 'Dairemi Tuncay Bey’e satıyorum. Yarın. Size kendim söylemek istedim. Asansörlü bir yer lazım bana.']],
      ipucu: 'Doğan Bey kararını söyledi ama daha imzalamadı. Bu gece kimin ne dediği sabaha kalacak.',
      choices: [
        { t: '“Hoş geldiniz Doğan Bey. Yarını yarın konuşuruz. Bu gece bizde kalın.”', to: 'f10', set: 'dogan_misafir', guven: { komsu: +1 } },
        { t: '“Satmadan önce bir sabah bekleyin. Bir kişiyle konuşun.”', to: 'f10', set: 'dogan_bekle' },
        { t: 'Fotoğrafı al, ışığa tut. Bir şey söyleme.', to: 'f10', set: 'dogan_foto' }] },

    f10: { set: 'apartman', mood: 'gece', on: ['dogan', 'hayriye'], son: true, lines: [
      [N, 'Doğan Bey şapkasını çıkarıyor. Necati Bey kendi kapısından sesleniyor: “Bende kalır, kanepe hazır.” İki adam portakal filesini birlikte taşıyor.', 'dogan_misafir'],
      [N, 'Doğan Bey kaşlarını kaldırıyor. “Kiminle?” diye soruyor. Sen birinci kattaki kapıya bakıyorsun. Doğan Bey de bakıyor.', 'dogan_bekle'],
      [N, 'Fotoğraftaki Hayriye Teyze gülüyor; elindeki makas güneşte parlıyor. Doğan Bey’in genç yüzü ona dönük, objektife değil.', 'dogan_foto'],
      [N, 'Hayriye Teyze kapısının eşiğinde, kucağında Muhtar, sabahlığıyla Doğan Bey’e bakıyor.'],
      ['hayriye', 'Yedi yıl sonra gece yarısı mı gelinir Doğan?'],
      [N, 'Doğan Bey ilk kez büyük harfle konuşmuyor. “Geldim işte Hayriye” diyor, alçak sesle.']],
      gelecek: 'Sabah dokuzda Doğan Bey Hayriye Teyze’nin kapısını çalıyor. Elinde 1972’den kalma bir pantolon var.' }
  }
};
