import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 5: "Kırk Bir Yıl Önce"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: gazino_ust, sokak, gazino, iskele. KARAKTERLER: kadir, saniye, nejat, tahsin, sahin, leyla, halit.
// Gün 2. Okunan önceki bayraklar: k4_tespih_*, k4_ambar_gir / k4_kova, k3_zarf_al, k3_ezan_isim, k2_nejat_koru / _ver.
// Büyük kararlar: k5_kadir_bastir / k5_kadir_birak (f1b), k5_halit_ver / k5_halit_sakla (f6, süreli).
// Maça kızı Kadir Baba'nın cüzdanında (ac11b87c düzeltmesi korundu).

export const cast = {};

export const bolum5 = {
  start: 'e0',
  gorevler: [
    { id: 'r5_kart', ad: 'Kırk bir yıllık kâğıt', alt: 'Bir maça kızı, bir şarkı, bir kürk. Kırk bir yıl önceki gecenin izini sür.',
      adimlar: [{ id: 'yol', ad: 'Rüstem’in gecesini sırala' }, { id: 'saniye', ad: 'Saniye Hanım’ın şekerine bak' }, { id: 'nejat', ad: 'Senetlerin kime geçtiğini öğren' },
        { id: 'tahsin', ad: 'Tahsin’i konuştur' }, { id: 'pusula', ad: 'Rüstem’in notunu bul' }], gerek: 3,
      odul: { guven: { kadir: +1 }, not: 'Kadir Baba sana daha çok güveniyor · ipucu: kâtip her belgenin suretini saklar.' } }],
  onceki: [
    ['Rüstem kilitli odadan kayboldu. Masada yanık kenarlı bir maça kızı kaldı.'],
    ['Yanan ambara girdin; avucun hâlâ yanık.', 'k4_ambar_gir'],
    ['İki ailenin adamlarını aynı kova zincirine dizdin.', 'k4_kova'],
    ['Tespih yedi gün senin boynunda.', 'k4_tespih_sende'],
    ['Tespihi Şahin Reis’e teslim ettin.', 'k4_tespih_sahin'],
    ['Tespihi Saniye Hanım’ın on bir numaralı askısına emanet ettin.', 'k4_tespih_saniye']],
  nodes: {
    e0: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Gece ikide vestiyerin ışığı yanıyor. Saniye Hanım on bir numaralı askıdaki eski kürkü omuzlarına almış.'],
      [N, 'Bir elinde yıllardır bozuk sanılan siyah telefonun ahizesi var. Sesi kısık ama kararlı.'],
      [N, '“Yeter” diyor. Ahizeyi yerine koyuyor; küçük bir çıt sesi geliyor.'],
      [N, 'Bunu görmeden önce bütün günün geçmesi gerekiyor.']],
      next: 'f1' },

    f1: { set: 'gazino_ust', mood: 'gergin', bolum: 'Bölüm 5 · Kırk Bir Yıl Önce', on: ['kadir'], lines: [
      [N, 'Sabah sekiz. Kadir Baba yeşil çuhalı masanın başında oturuyor; maça kızı önünde, iki cevizi kâğıdın iki yanında.'],
      ['kadir', 'Otuz yaşındaydım. Hamaldım. İskelede sandık taşırdım, akşamları da bu gazinonun arka masasında bir çay içerdim. Param bir çaya yeterdi.'],
      ['kadir', 'Ön masada Hüsnü Reis otururdu. Bir gece Mualla Hanım bir şarkının son dizesini söylerken ikimiz de ağladık. Hüsnü dönüp bana baktı, “Aynı şarkıda ağlıyoruz, gel otur” dedi.'],
      [N, 'Cevizlerden birini kâğıdın üstüne koyuyor, sonra geri alıyor.'],
      ['kadir', 'Mualla’nın sözleşmesi Kara Cemil’deydi. Borcu da. Bu gazino, iskele, Eski Ambar, hepsi onundu. Cemil bu semtin sahibiydi.'],
      ['kadir', 'Bir gece Cemil üst kata çıktı, bu masaya oturdu ve Hüsnü’ye kâğıt oynamayı teklif etti.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Mualla Hanım kimdi?', y: 1, cevap: 'Bu gazinonun sesiydi. Nejat’ın halası.' }, { t: '(dinle)', y: 0 }, { t: 'Ağladın mı sen?', y: -1, cevap: 'Otuz yaşındaydım. Ağlardım o zaman.' }] }],
      next: 'f1b' },

    f1b: { set: 'gazino_ust', mood: 'gergin', on: ['kadir'], soru: 'Kadir Baba’yı sıkıştıracak mısın?', lines: [
      ['kadir', 'Hüsnü masaya tespihini koydu. Cemil “Senin yanındaki ne koyuyor?” dedi. Ben elimi koydum. Kaybedersek elimi verecektim.'],
      [N, 'Kadir Baba sağ elini çuhanın üstüne açıyor. Parmakları kalın, boğumları şişkin.'],
      ['kadir', 'Kazandık. Cemil o gece ambarı da Mualla’nın senedini de kaybetti. Maça kızını ben işaretlemiştim. Tırnağımla, şu köşeden.'],
      [N, '“Neden?” diye soruyorsun. Kadir Baba kâğıdı cüzdanına koyup cüzdanı kapatıyor.'],
      ['kadir', 'Nedenini söylemesi gereken biri var. O ben değilim.']],
      ipucu: 'Kadir Baba kırk bir yıldır bir sır taşıyor. Bastırırsan bir şey öğrenirsin ama bir şey de kaybedersin.',
      choices: [
        { t: '“Nedenini bilmeden yedi gün sonra o masaya senin arkanda oturamam Baba.”', to: 'f1c', set: 'k5_kadir_bastir', guven: { kadir: -1 },
          buyuk: 'Kadir Baba’yı sırrı için sıkıştırdın. Kadir Baba bunu unutmayacak.' },
        { t: 'Sus. Cevizlerden birini alıp ona geri ver.', to: 'f1c', set: 'k5_kadir_birak', guven: { kadir: +1 },
          buyuk: 'Kadir Baba’nın sırrına dokunmadın. Kadir Baba bunu unutmayacak.' }] },

    f1c: { set: 'gazino_ust', mood: 'gergin', on: ['kadir'], lines: [
      [N, 'Kadir Baba bir süre sana bakıyor. Sonra cevizleri avucunda sıkıyor, kırılacak gibi çatırdıyorlar.', 'k5_kadir_bastir'],
      ['kadir', 'On iki yıldır ilk kez bana böyle konuşuyorsun. Peki. Saniye’ye sor. O gece vestiyerde o vardı. Ama sorarsan bir daha eskisi gibi bakmaz sana.', 'k5_kadir_bastir'],
      [N, 'Kadir Baba cevizi avucuna alıp bir süre tartıyor. Sonra sana geri veriyor.', 'k5_kadir_birak'],
      ['kadir', 'Bunu sende tut. Yedi gün sonra o masaya ben oturamazsam sen oturacaksın. Cevizin biri bende, biri sende.', 'k5_kadir_birak'],
      [N, 'Aşağıdan Kadir Baba’nın yaşlı şoförü Hilmi’nin sesi geliyor; Rüstem’in izini bulmuş.']],
      next: 'f2' },

    f2: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Gazinonun arka sokağında yağmur borusunun dibinde ezilmiş nane şekeri kâğıtları var. Hilmi bunları birer birer toplamış, mendiline dizmiş.'],
      [N, 'Rüstem nereye gitse arkasında bir şeker kâğıdı bırakır. Bu gece de bırakmış.'],
      [N, 'Hilmi kâğıtların yolunu sabah fırının önünden iskeleye kadar izlemiş. İskele merdiveninde de bir bilet bulmuş: “Körfez Vapurları. 03.10. Eski Ambar İskelesi. Özel sefer.”'],
      [N, 'Hilmi fırıncının söylediğini de aktarıyor: gece üçe doğru biri fırının önünden ıslık çalarak geçmiş, elinde hiçbir şey yokmuş.']],
      ipucu: 'Odadan iskeleye kadar her şey bir sırayla oldu. Önce pencere, en son vapur.',
      oyun: { tur: 'sira', soru: 'Rüstem’in gecesini Hilmi’nin defterine sırayla yaz.', hata: 3, kartlar: [
        'Pencereden çıkıp yağmur borusundan iniyor',
        'Sokağa ilk şeker kâğıdını atıyor',
        'Fırının önünden ıslık çalarak geçiyor',
        'İskelenin merdiveninde biletini düşürüyor',
        'Saat üç onda özel bir vapura biniyor'],
        sonucMetni: { dogru: 'Rüstem kaçırılmadı. Kendi yürüdü, ıslık çalarak. Biri onu iskelede bekliyordu.', yanlis: 'Sıra karışıyor ama iki şey kesin: bir şeker kâğıdı izi ve bir vapur bileti.' } },
      choices: [
        { t: 'Rüstem’in gecesini sıraladın.', to: 'f2b', sonuc: 'dogru', adim: 'r5_kart.yol', set: 'g5_iz_sirali' },
        { t: 'Gecenin sırası karıştı.', to: 'f2b', set: 'g5_iz_karisik' }] },

    f2b: { set: 'iskele', mood: 'safak', lines: [
      [N, 'Hilmi seni Körfez Vapurları’nın gişesine götürüyor. Gişede gözlüklü, genç bir memur bileti evirip çeviriyor.'],
      [N, '“Bu bizim biletimiz ama ben kesmedim” diyor. “Özel seferlerin biletini kaptan keser. Kaptanın yanında da hep aynı çarkçı olur, topal Yusuf.”'],
      [N, 'Memur bileti geri vermek istemiyor; sefer defterini açmamak için de bahane arıyor.']],
      ipucu: 'Memur ya bir ada ya bir paraya yumuşar. Ya da hiçbir şeye.',
      choices: [
        { t: 'Kadir Baba’nın adını söyle.', to: 'f2c', set: 'gise_kadir', guven: { kadir: +1 } },
        { t: 'Camın altından katlanmış bir banknot it.', to: 'f2c', set: 'gise_para' },
        { t: 'Bileti al ve teşekkür edip çık.', to: 'f2c', set: 'gise_cik' }] },

    f2c: { set: 'iskele', mood: 'safak', lines: [
      [N, 'Memur adı duyunca yutkunuyor ve defteri açıyor. O gece yazılmış tek bir satır var: “03.10. Özel. Armatör.”', 'gise_kadir'],
      [N, 'Memur banknotu cebine koyup defteri çeviriyor. “03.10. Özel. Armatör.” Sonra defteri hemen kapatıyor.', 'gise_para'],
      [N, 'Kapıdan çıkarken memurun telefonu çevirdiğini görüyorsun. Kimi aradığını bilmiyorsun.', 'gise_cik'],
      [N, 'Armatör, yani vapurun sahibi. Ferit Rüstem’i gece kendi vapuruyla almış.'],
      [N, 'Hilmi arabayı çalıştırırken dikiz aynasından sana bakıyor. “Kadir Bey bu çocuğu çok sever” diyor. “Bilmezden gelir ama sever.”'],
      [N, 'Araba yokuşun ortasında öksürüp duruyor. Hilmi kontağı üç kez çeviriyor, motor her seferinde biraz daha az ses çıkarıyor. Arkada bir minibüs korna çalmaya başlıyor.'],
      [N, 'Hilmi torpidoya üç kez vuruyor. “Kırk yıldır böyle çalışır” diyor. “Bir de dua lazım. Ama Kadir Bey’in duası, benimki tutmuyor.”']],
      ipucu: 'Yokuşta bir araba, arkada bir minibüs, önünde bir gazino.',
      choices: [
        { t: 'İn, arabayı arkadan it.', to: 'f2d', set: 'araba_it' },
        { t: 'Kadir Baba gibi kaşlarını çat, torpidoya bir kez vur.', to: 'f2d', set: 'araba_dua' },
        { t: 'Arkadaki minibüse bin. Hilmi arabasıyla kalsın.', to: 'f2d', set: 'araba_dolmus' }] },

    f2d: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Arabayı itiyorsun. Yokuş aşağı kayınca motor bir kez hırlıyor ve çalışıyor; arka tekerin çamuru pantolonuna sıçrıyor. Hilmi camdan elini sallıyor.', 'araba_it'],
      [N, 'Torpidoya bir kez vuruyorsun. Motor çalışıyor. Hilmi sana bakıp gülsün mü, dua mı etsin bilemiyor. “Sende de var o el” diyor.', 'araba_dua'],
      [N, 'Minibüsçü seni tanıyor, para almıyor. Aynadan “Dün gece beyaz vapur yine çıktı” diyor. “Işıksız. Balıkçılar gördü. Söylemedim deme.”', 'araba_dolmus'],
      [N, 'Gazinonun önünde Hilmi arabadan inmeden konuşuyor, gözü yolda.', '!araba_dolmus'],
      [N, 'Gazinonun önünde Hilmi arabasını yanaştırıyor; sana yetişmiş, nefes nefese.', 'araba_dolmus'],
      [N, '“Bir şey diyeceğim” diyor. “Dün Ferit Bey’in adamı geldi. Bana iş teklif etti. Şoförlük, iki katı maaş. Kırk yıldır Kadir Bey’in arabasını sürüyorum.”']],
      ipucu: 'Ferit Kadir Baba’nın etrafındaki insanları tek tek satın alıyor. Hilmi’yi kim tutacak?',
      choices: [
        { t: '“Kadir Baba’ya söyle Hilmi Abi. Bugün.”', to: 'f2e', set: 'hilmi_soyle' },
        { t: '“Kabul et. Ama ne duyarsan bana getir.”', to: 'f2e', set: 'hilmi_goz' },
        { t: '“Sen bilirsin abi. Kırk yıl az değil.”', to: 'f2e', set: 'hilmi_sen' }] },

    f2e: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Hilmi başını sallıyor ama elleri direksiyonu bırakmıyor. “Söylerim” diyor. “Kadir Bey kızmaz. Üzülür. O daha kötü.”', 'hilmi_soyle'],
      [N, 'Hilmi uzun uzun yüzüne bakıyor. “Göz” diyor. “Kırk yıl şoförlük yaptım, bir kere göz olmadım. Peki.”', 'hilmi_goz'],
      [N, 'Hilmi bir şey demiyor. Kontağı kapatıp anahtarı avucunda tutuyor.', 'hilmi_sen'],
      [N, 'Gazinonun kapısında Cevdet’in kafesi güneşe çıkarılmış. Papağan arabanın sesini duyunca Hilmi’nin kornasını taklit ediyor; Hilmi ona kırk yıldır aynı küfrü ediyor.']],
      next: 'f3' },

    f3: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      [N, 'Saniye Hanım pantolonundaki çamura bakıyor, bir şey demeden tezgâhın altından bir fırça çıkarıp uzatıyor.', 'araba_it'],
      [N, 'Rüstem kendi yürüyerek gitmiş. Kimse onu sürüklememiş.', 'g5_iz_sirali'],
      [N, 'Vestiyerde Saniye Hanım’ın defteri açık. Bir sayfa yerinden kopmuş, kenarı dümdüz; cetvelle kesilmiş gibi.'],
      [N, 'Tezgâhta yine bir çay ve yine dokunulmamış bir kesme şeker var. Kâğıdındaki mavi dümen Ferit’in vapurunun bacasındaki dümenin aynısı.'],
      ['saniye', 'O kürkü ağabeyim bir kere omzuna almıştı. Sonra yere attı. Ben aldım, astım. Bir daha kimse dokunmadı.'],
      [N, 'Ağzından kaçtığını anlayınca kalemi bırakıyor. Kırk yıldır ağabeyinden hiç söz etmemiş.']],
      ipucu: 'Saniye Hanım bir şey söyledi ve pişman oldu. Neyin üstüne gideceğin, ona ne kadar yaklaşacağını belirler.',
      choices: [
        { t: '“Ağabeyin kim Saniye Hanım?”', to: 'f3b', set: 'saniye_agabey', adim: 'r5_kart.saniye', delil: 'seker_kagidi' },
        { t: 'Şekeri kâğıdıyla birlikte al: “Bunu bana verir misin?”', to: 'f3b', set: 'seker_alindi', adim: 'r5_kart.saniye', delil: 'seker_kagidi' },
        { t: '“Defterinden kopan sayfa nerede?”', to: 'f3b', set: 'defter_sayfasi', adim: 'r5_kart.saniye', delil: 'seker_kagidi' }] },

    f3b: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      ['saniye', 'Bir ağabeyim vardı. Öldü. Gerisini sorma evladım.', 'saniye_agabey'],
      [N, 'Saniye Hanım şekeri sana doğru itiyor. Kâğıdın üstünde mavi dümen var, altında küçük harflerle “Körfez Vapurları” yazıyor.', 'seker_alindi'],
      ['saniye', 'Koparmadım. Biri kopardı. Benim defterimden kimse sayfa koparmaz, ama biri kopardı.', 'defter_sayfasi'],
      [N, 'Şekerin kâğıdındaki dümen gözünün önünden gitmiyor. Saniye Hanım Ferit’in vapurlarının şekerini kırk yıldır neden saklıyor?']],
      next: 'f4' },

    f4: { set: 'gazino_ust', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Nejat odasında, önünde noterden gelmiş tek sayfalık bir kâğıt var.'],
      ['nejat', 'Senetlerim bir ay önce Tahsin Bey’den Mavi Körfez’e devredilmiş. Bana sormadan. Gazinonun rehni artık Ferit’te.', 'k2_nejat_koru'],
      ['nejat', 'Bu kâğıdı sana verirsem ne olacak? Beni verdin bir kere. Gazinomu bana geri kazandıracak mısın?', 'k2_nejat_ver'],
      [N, 'Kâğıdın altında Mavi Körfez’in mührü var. Yanına bir not iliştirilmiş: mahzendeki taş sandıkların sigorta etiketi, yangından altı gün önce.'],
      ['nejat', 'Komiser o etiketin numarasını sormadı. Kimse sormadı. Bir tek ben gördüm.']],
      ipucu: 'Nejat bu kâğıdı sana karşılıksız da verebilir, bir söz karşılığında da.',
      choices: [
        { t: '“Gazinonu sana geri vereceğim. Söz.”', to: 'f4b', set: 'nejat_soz', adim: 'r5_kart.nejat', delil: 'senet_devri' },
        { t: 'Kâğıdı al: “Sağ ol Nejat.”', to: 'f4b', set: 'senet_alindi', adim: 'r5_kart.nejat', delil: 'senet_devri', if: 'k2_nejat_koru' },
        { t: '“Sende kalsın. Ezanda masaya sen koyacaksın.”', to: 'f4b', set: 'nejat_rahat', adim: 'r5_kart.nejat', delil: 'senet_devri' }] },

    f4b: { set: 'gazino_ust', mood: 'gergin', on: ['nejat', 'tahsin'], lines: [
      ['nejat', 'Söz mü? Peki. Bir kere de birine inanayım.', 'nejat_soz'],
      [N, 'Nejat kâğıdı iki eliyle uzatıyor, sonra elleri boşta kalınca önlüğünü düzeltiyor.', 'senet_alindi'],
      [N, 'Nejat kâğıdı katlayıp yeleğinin cebine koyuyor ve cebinin üstüne elini bastırıyor.', 'nejat_rahat'],
      [N, 'Nejat kâğıdı uzatırken pantolonundaki çamura bakıyor, gülümsemesini tutamıyor. “Hilmi’nin arabası yine mi?” diyor. “Kırk yıldır aynı yokuşta durur.”', 'araba_it'],
      [N, 'Kapı çalıyor. Şahin Reis’in iki adamı Tahsin’i getirmiş; gazinonun envanterini o tutacakmış.', 'k3_ezan_isim'],
      [N, 'Kapı çalıyor. Tahsin içeri giriyor; Şahin Reis onu gazinonun envanterini tutmaya yollamış.', 'k3_ezan_bekle'],
      [N, 'Tahsin’in gözlüğü yerinde, kravatı sıkı. Ama ceketinin düğmeleri yanlış iliklenmiş.']],
      next: 'g5kanit' },

    g5kanit: { set: 'gazino_ust', mood: 'gergin', on: ['tahsin'], lines: [
      ['tahsin', 'Zarfı aldın. Şimdi bir de soru soracaksın. İkisi birden olmaz evladım.', 'k3_zarf_al'],
      ['tahsin', 'Ağabeyim herkesin önünde yakama yapıştı. Kırk yıl bu aileye hizmet ettim, kırk saniyede düşman oldum.', 'k3_ezan_isim'],
      [N, 'Tahsin defterini açıp kalemi eline alıyor, ama yazmıyor. Gözü kapıda.'],
      [N, 'Tahsin eli boş gelene konuşmaz. Bir şey göstermen gerek.']],
      ipucu: 'Tahsin korkuyor. Neden korktuğunu bulursan konuşur.',
      oyun: { tur: 'kanit', kim: 'tahsin', soru: 'Tahsin’e ne gösteriyorsun?', esyalar: [
        { id: 'seker', ad: 'Rüstem’in şeker kâğıtları', t: 'Arka sokaktan iskeleye kadar dökülmüş nane şekeri kâğıtları.', sonuc: 'dogru', tepki: 'Tahsin kâğıtlara bakınca rengi atıyor. “Vapura mı bindi? Kendi mi?” Kalemini bırakıyor. “O çocuk Ferit’in vapurunda ne arıyor?”' },
        { id: 'devir', delil: 'senet_devri', sonuc: 'dogru', tepki: 'Tahsin kendi imzasına uzun uzun bakıyor. “Senetleri devretmem gerekiyordu. Ferit istedi. Bir kâtip ne yapar? Her belgenin suretini saklar.”' },
        { id: 'sise', delil: 'yag_sisesi', sonuc: 'yanlis', tepki: '“Ben yangın çıkarmam” diyor Tahsin. “Ben kâğıt yazarım. Bu şişeyi kime göstereceksen ona göster.”' },
        { id: 'puro', ad: 'Hiç yanmamış puro', t: 'Tahsin’in ceketinden sarkan, yirmi yıldır yanmamış puro.', sonuc: 'komik', tepki: 'Tahsin purosunu alıp burnuna götürüyor. “Bunu ağabeyim ilk çocuğu olunca yakacağım diye aldı. Leyla otuz yaşında. Hâlâ bekliyoruz.”' }] },
      choices: [
        { t: 'Tahsin’i korkusundan yakaladın.', to: 'f5', sonuc: 'dogru', adim: 'r5_kart.tahsin', set: 'tahsin_konustu' },
        { t: 'Tahsin’i güldürdün.', to: 'f5', sonuc: 'komik', set: 'tahsin_guldu' },
        { t: 'Tahsin sustu.', to: 'f5', set: 'tahsin_sustu' }] },

    f5: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'sahin', 'leyla'], lines: [
      ['tahsin', 'Kasadaki kâğıtlar artık bende değil. Birine emanet ettim. Kime, sorma. Ferit onları istiyor ama alamayacak.', 'tahsin_konustu'],
      [N, 'Tahsin ilk kez gülüyor. Sonra gülüşü yarıda kalıyor ve purosunu cebine geri koyuyor.', 'tahsin_guldu'],
      [N, 'Tahsin defterini kapatıp kapıya yürüyor. Bir şey söylemeyecek.', 'tahsin_sustu'],
      [N, 'Aşağıda Şahin Reis salona girmiş. Leyla’yı almaya gelmiş; kızı iki gündür konağa uğramıyor.'],
      ['sahin', 'Ferit beni aradı. Babamın hesabını kapatmak istiyormuş. Ne hesabıysa. Leyla, eve gidiyoruz.'],
      ['leyla', 'Ben burada kalıyorum baba. Ambar da bizimdi, kasa da.']],
      ipucu: 'Şahin Reis kızını almaya geldi. Araya girersen bir reisle kızının arasına girmiş olursun.',
      choices: [
        { t: '“Reis, Ferit’in vapuru yangın sabahı ambarın iskelesindeydi.”', to: 'f5b', set: 'sahine_vapur', guven: { sahin: +1 } },
        { t: '“Leyla burada güvende Reis. Ben bakarım.”', to: 'f5b', set: 'sahine_soz', guven: { leyla: +1, sahin: -1 } },
        { t: 'Bir şey söyleme. Bu baba kız meselesi.', to: 'f5b', set: 'sahine_sus' }] },

    f5b: { set: 'gazino', mood: 'gergin', on: ['sahin', 'leyla'], lines: [
      [N, 'Şahin Reis yüzüğünü durduruyor. “Kim gördü?” diye soruyor. İskeledeki izleri, mavi dümenli şeker kâğıtlarını anlatıyorsun.', 'sahine_vapur'],
      ['sahin', 'Yani bir adam babamın hesabını kapatmak için önce babamın ambarını yaktı. Peki. Aklımda.', 'sahine_vapur'],
      ['sahin', 'Sen bakarsın. Peki. Kızımı sana emanet ediyorum ama bu emanet tespihten ağır.', 'sahine_soz'],
      [N, 'Şahin Reis kızına bakıyor, sonra kapıya dönüyor. Leyla kalıyor.', 'sahine_sus'],
      [N, 'Şahin Reis çıkarken kapıda Komiser Halit’le karşılaşıyor. İki adam birbirine başıyla selam veriyor, ikisi de bir şey söylemiyor.'],
      [N, 'Leyla babasının arkasından bakarken paltosunu giyiyor. “Ambara gidiyorum” diyor. “Dedemin kasası küllerin altında. Komiser’in adamları gelmeden bakmak istiyorum.”']],
      ipucu: 'Leyla tek başına bir enkaza gidiyor. Komiser de kapıda.',
      choices: [
        { t: '“Önce Komiser’i dinleyelim. Sonra beraber gideriz.”', to: 'f5c', set: 'enkaz_sonra' },
        { t: '“Git. Ben Komiser’i oyalarım.”', to: 'f5c', set: 'enkaz_leyla' }] },

    f5c: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Leyla paltosunu çıkarıp sandalyenin arkasına asıyor. “Peki” diyor. “Ama akşam gidiyoruz. Söz.”', 'enkaz_sonra'],
      [N, 'Leyla arka kapıdan çıkıyor. Kapı kapanmadan dönüp sana bakıyor; bir şey söyleyecek gibi oluyor, söylemiyor.', 'enkaz_leyla']],
      next: 'f6' },

    f6: { set: 'gazino', mood: 'gergin', on: ['halit'], sure: 12, soru: 'Komiser’e ne vereceksin?', lines: [
      [N, 'Komiser sahnenin kenarına oturup termosunu açıyor.'],
      ['halit', 'Arka kapıdan bir kız çıktı, ambara doğru. Reis’in kızı. Adamlarım oraya varmadan. Yazdım, evladım. Oyalandığımı da yazdım.', 'enkaz_leyla'],
      [N, 'Komiser’in ayakkabılarında kurum yok. Sabahtan beri ambara hiç gitmemiş.', 'enkaz_sonra'],
      ['halit', 'Yangın üç ayrı yerden başlamış. Üç şişe, üç yer. Bunu kazayla yapamazsın.'],
      ['halit', 'Yirmi yıl önce bu salonda bir tutanak yazdım. Masa devrildi, bir adam yaralandı, kimse şikâyetçi olmadı. Yerde bir iskambil kâğıdı vardı. Kupa ikilisi.'],
      [N, 'Kalemini diliyle ıslatıyor.'],
      ['halit', 'Bir şey biliyorsun. Söylemek zorunda değilsin. Ama emekliliğime bir yıl var ve bu semtte bir dosyayı yarım bırakıp gitmek istemiyorum.'],
      [N, 'Maça kızı Kadir Baba’nın cüzdanında. Senin aklında ise taş sandıkların sigorta etiketi var: yangından altı gün önce.']],
      ipucu: 'Polise verdiğin şey bir daha senin olmaz. Ama bir kapı açar. Vermezsen hesabı yalnızca racon görür.',
      choices: [
        { t: '“Taşa sigorta yapılmış Komiserim. Yangından altı gün önce. Etiketin numarası şu.”', to: 'f6b', set: 'k5_halit_ver', guven: { sahin: +1, kadir: -1 },
          buyuk: 'Sigorta etiketini Komiser Halit’e verdin. Komiser bu dosyayı artık bırakmayacak.' },
        { t: 'Bir şey söyleme. Bu hesap racona kalsın.', to: 'f6b', set: 'k5_halit_sakla', guven: { kadir: +1 }, varsayilan: true,
          buyuk: 'Komiser’e bir şey vermedin. Bu hesabı yalnızca racon görecek.' }] },

    f6b: { set: 'gazino', mood: 'gergin', on: ['halit'], lines: [
      [N, 'Komiser numarayı defterine büyük harflerle yazıyor. Sonra kalemini kulağının arkasına sıkıştırıp ayağa kalkıyor.', 'k5_halit_ver'],
      ['halit', 'Sigortacılar ödemeden önce dosya açar. Ben de o dosyanın bir suretini isterim. Bir iki güne kâğıt elimde olur.', 'k5_halit_ver'],
      [N, 'Komiser bir süre sana bakıyor, sonra termosunun kapağını kapatıyor.', 'k5_halit_sakla'],
      ['halit', 'Racon. Yirmi yıl önce de racon demişlerdi. Sonra bir masa devrildi. Kapım açık evladım.', 'k5_halit_sakla'],
      [N, 'Komiser kapıdan çıkarken içeri Ferit’in iki adamı giriyor. Ellerinde mühürlü bir kâğıt ve bir çekiç var.']],
      next: 'f6c' },

    f6c: { set: 'gazino', mood: 'gergin', on: ['nejat?k2_nejat_koru'], lines: [
      [N, 'Adamlardan biri kâğıdı gazinonun tezgâhına çivilemeye başlıyor: “Mavi Körfez Gayrimenkul. Rehin ihbarnamesi.”'],
      ['nejat', 'Bu benim tezgâhım! Kırk yıllık!', 'k2_nejat_koru'],
      [N, 'Nejat ortalıkta yok. Tezgâhın arkasında yalnızca bir önlük asılı duruyor.', 'k2_nejat_ver'],
      [N, 'Çekiç ikinci çiviyi çakıyor. Adamlar sana bakıyor; ne yapacağını görmek istiyorlar.']],
      ipucu: 'Ferit’in adamlarını kapı dışarı edersen bir kavga başlar. Bırakırsan Ferit gazinoyu çoktan almış gibi davranır.',
      choices: [
        { t: 'Çekici adamın elinden al ve kapıyı göster.', to: 'f6d', set: 'ferit_adam_kovdu', guven: { kadir: +1 } },
        { t: 'Kâğıdı okumak için iste, sonra katlayıp cebine koy.', to: 'f6d', set: 'ihbar_alindi' },
        { t: 'Bir şey yapma. Çivilesinler.', to: 'f6d', set: 'ihbar_kaldi' }] },

    f6d: { set: 'gazino', mood: 'gergin', on: [], lines: [
      [N, 'Adam çekici bırakıyor. “Ev sahibi bunu duyacak” diyor ve arkadaşıyla çıkıp gidiyor.', 'ferit_adam_kovdu'],
      [N, 'Kâğıtta gazinonun yedi gün içinde boşaltılması isteniyor. Altında Ferit’in imzası ve bir tarih var: masanın kurulacağı gün.', 'ihbar_alindi'],
      [N, 'Kâğıt tezgâhta kalıyor. Gazinoya kim girse önce onu görüyor.', 'ihbar_kaldi'],
      [N, 'Adamlardan biri kapıdan çıkmadan dönüyor. “Bir de tespih varmış” diyor. “Ev sahibi onu da merak ediyor.”'],
      [N, 'Gözü gömleğinin yakasında. Tanelerin şekli kumaşın altından belli oluyor.', 'k4_tespih_sende'],
      [N, 'Gözü vestiyerde, on bir numaralı askıda. Saniye Hanım tezgâhın arkasında kıpırdamıyor.', 'k4_tespih_saniye'],
      [N, '“Reis’te mi?” diye soruyor, gülümseyerek. “Reis de bir gün yorulur.”', 'k4_tespih_sahin']],
      ipucu: 'Tespihin yerini Ferit zaten biliyor. Bilmediği şey senin ne yapacağın.',
      choices: [
        { t: 'Adamın önüne geç: “Ev sahibine söyle, tespih masaya ait.”', to: 'f6e', set: 'tespih_onune' },
        { t: 'Yalan söyle: “Tespih dün akşam Komiser’e verildi. Git ondan iste.”', to: 'f6e', set: 'tespih_yalan' }] },

    f6e: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Adam bir adım yaklaşıyor, omzunla omzu çarpışıyor. Sonra geri çekiliyor. “Söylerim” diyor. Çıkarken kapının pervazına omzuyla bir kez daha vuruyor.', 'tespih_onune'],
      [N, 'Adam gülüyor. “Komiser mi?” diyor. “Komiser kendi kalemini bile kaybeder.” Ama kapıdan çıkarken telefonunu kulağına götürüyor.', 'tespih_yalan'],
      [N, 'Pikabın yanından geçerken plak kabının yere düştüğünü görüyorsun. Eğilip alıyorsun; arkasındaki şarkı adı yine gözüne çarpıyor: “Mavi Körfez.”']],
      next: 'f7' },

    f7: { set: 'gazino', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla ambardan dönmüş; elleri kurum içinde, bir yanağında is. Masaya erimiş bir kilit bırakıyor. İki anahtar deliği var, ikisi de aynı boyda.', 'enkaz_leyla'],
      ['leyla', 'Kasa boştu. Ama kilidi buldum. Dedem iki anahtarlı kilit taktırmış. Neden iki?', 'enkaz_leyla'],
      [N, 'Akşam ambara gitmek için kalkıyorsunuz, ama Leyla kapıda vazgeçiyor. “Yarın” diyor. “Bu gece şarkı lazım.”', 'enkaz_sonra'],
      [N, 'Akşam salon boş. Leyla plağı pikaba koyuyor; iğne cızırdıyor, sonra eski bir kadın sesi başlıyor.'],
      [N, 'Leyla omzuna bakıyor; gömleğin omzundan yırtılmış. “Kavga mı ettin?” diyor. “Omuz omuza” diyorsun. Leyla gülümsemiyor.', 'tespih_onune'],
      ['leyla', 'Annem bu şarkının ilk dörtlüğünü mutfakta söylerdi. Babam duyunca susturur, kapıyı kapatırdı. Nedenini hiç söylemedi.'],
      [N, 'Leyla dörtlüğü plağın sesine karışarak alçak sesle söylüyor. Son dizede sesi titriyor.'],
      ['leyla', 'Mualla Hanım bu şarkıyı son kez bu sahnede söylemiş. Son dizede ağlamış, diyorlar. Sonra kimse onu bir daha görmemiş.']],
      ipucu: 'Şarkı çalarken Leyla seni izliyor. Kapıyı da biri izliyor olabilir.',
      choices: [
        { t: 'Elini uzat: “Dans eder misin?”', to: 'f7b', set: 'dans', guven: { leyla: +1 } },
        { t: 'İkinci dörtlüğü sen söylemeye çalış; sözleri bilmiyorsun ama ezgiyi tutturuyorsun.', to: 'f7b', set: 'sarki_soyledi', guven: { leyla: +1 } },
        { t: 'Gözünü kapıdan ayırma.', to: 'f7b', set: 'kapiyi_izledi' }] },

    f7b: { set: 'gazino', mood: 'gece', on: ['leyla', 'saniye'], lines: [
      [N, 'Leyla bir an duraksıyor, sonra elini eline koyuyor. Boş salonda, masalara ters çevrilmiş sandalyelerin arasında ağır ağır dönüyorsunuz.', 'dans'],
      [N, 'Sözleri uydurduğunu anlayınca Leyla gülmeye başlıyor. Sonra o da uyduruyor ve ikiniz, plaktaki kadının sesini bastıracak kadar kötü bir şarkı tutturuyorsunuz.', 'sarki_soyledi'],
      [N, 'Kapının camında bir gölge beliriyor, sonra kayboluyor. Leyla şarkıyı yarıda bırakıp senin baktığın yere bakıyor.', 'kapiyi_izledi'],
      [N, 'Şarkı bitince vestiyerden bir hıçkırık duyuluyor. Saniye Hanım tezgâhın arkasında, yüzünü defterine gömmüş.'],
      ['saniye', 'Bir şey yok evladım. Bu şarkı her çaldığında böyle olurum. Kırk bir yıldır.'],
      [N, 'Tezgâhın üstünde, defterin arasından kareli bir kâğıdın köşesi taşmış. Sayfanın kenarı dümdüz; kopan sayfa bu.']],
      next: 'f8' },

    f8: { set: 'gazino', mood: 'gece', on: ['saniye', 'leyla'], tepki: [{ satir: 3, secenekler: [{ t: 'Neden bana söylemedin?', y: 1, cevap: 'Kime söyleyeceğimi bilemedim evladım.' }, { t: '(kâğıdı katla)', y: 0 }, { t: 'Sen mi sakladın bunu?', y: -1, cevap: 'Sakladım. Kırk yıldır her şeyi saklarım.' }] }], lines: [
      [N, 'Kâğıdı çekip açıyorsun. Rüstem’in yazısı; aceleyle, kurşun kalemle yazılmış.'],
      [N, '“Kasadan çıkan kâğıtlar Tahsin’de değil. Tahsin birine emanet etti. Halaya sor.”'],
      [N, 'Saniye Hanım kâğıdı görünce elini uzatıyor, sonra vazgeçip geri çekiyor.'],
      ['saniye', 'O çocuk bunu gece bıraktı. Pencereden çıkmadan önce. Ben ne yapacağımı bilemedim.'],
      [N, 'Kimin halası? Rüstem’in halası yok. Leyla’nın da yok.']],
      ipucu: 'Bu kâğıdı kime gösterdiğin, bu soruyu kimin soracağını belirler.',
      choices: [
        { t: 'Kâğıdı Kadir Baba’ya götür.', to: 'f9', set: 'pusula_kadir', adim: 'r5_kart.pusula', guven: { kadir: +1 } },
        { t: 'Kâğıdı Leyla’ya göster.', to: 'f9', set: 'pusula_leyla', adim: 'r5_kart.pusula', guven: { leyla: +1 } },
        { t: 'Kâğıdı katlayıp cebine koy. Kimseye gösterme.', to: 'f9', set: 'pusula_sakli', adim: 'r5_kart.pusula' }] },

    f9: { set: 'gazino', mood: 'gece', on: ['saniye', 'kadir?pusula_kadir', 'leyla?pusula_leyla'], son: true, lines: [
      ['kadir', 'Hala. Bu semtte halası olan bir tek kişi var, o da çocukken öksüz kaldı. Bir dakika.', 'pusula_kadir'],
      ['kadir', 'Bir de. Hilmi bana geldi. Ferit onu da istemiş. Kırk yıllık adamımı. Söylediğin iyi oldu.', 'hilmi_soyle'],
      ['kadir', 'Tespihi Komiser’e vermişsin, bütün iskele bunu konuşuyor. Kim yaydıysa iyi yaymış.', 'tespih_yalan'],
      [N, 'Kadir Baba bir şey söyleyecekken vazgeçip vestiyere bakıyor.', 'pusula_kadir'],
      ['leyla', 'Hala mı? Kimin halası? Bu gazinoda kimin bir yeğeni var ki?', 'pusula_leyla'],
      [N, 'Kâğıt cebinde, göğsünün üstünde duruyor. Saniye Hanım sana bakmıyor.', 'pusula_sakli'],
      [N, 'Gece ikide salondan çıkarken vestiyerin ışığının hâlâ yandığını görüyorsun. Saniye Hanım on bir numaralı kürkü omuzlarına almış.'],
      [N, 'Yıllardır bozuk sanılan telefonun ahizesi elinde. “Yeter” diyor. “Kırk bir yıl yetti. O çocuğu bırak.”'],
      [N, 'Ahizeyi yerine koyuyor. Tezgâhın üstünde, şekerin yanında beyaz, kabartma yazılı bir kart duruyor.'],
      [N, '“Beyaz Körfez’de akşam yemeği. Yarın, saat sekiz. Ferit.” Kartın köşesinde senin adın yazılı.'],
      [N, 'Kapıdan çıkarken telefonuna Hilmi’den bir mesaj düşüyor: “Kabul ettim. Yarın yedide Ferit Bey’i vapura ben götüreceğim. Yemekte ben de aşağıda olacağım.”', 'hilmi_goz']],
      gelecek: 'Ferit seni vapuruna yemeğe çağırıyor. Masada bir sandalye babası için boş.' }
  }
};
