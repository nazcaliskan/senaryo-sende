import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 10 (final): "Kim Ödemedi?"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Mekânlar: apartman (lobi) ya da resmi_daire (karakolun toplantı odası); sonlar: apartman, kafe, resmi_daire, iskele.
// KARAKTERLER: nalan, ferruh, lal, kaya, gulseren, remzi, burak, ezgi.
// Okunan önceki bayraklar: plan_toplanti / plan_karakol, k6_oy_*, k6_mektup_bekle, anne_anlat, bütün deliller, burak_tanik,
//   g9_sira_dogru, k3_kedi_*, ve ep_ düğümlerinde bütün büyük kararlar.
// Büyük kararlar: k10_suc_ferruh / k10_suc_burak / k10_suc_remzi / k10_suc_selim (j1), k10_son_* (j3; yalnızca açılmış sonlar).

export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  gorevler: [
    { id: 'a10_son', ad: 'Kim ödemedi?', alt: 'Son toplantı. Bir isim, bir zincir, bir zil.',
      adimlar: [{ id: 'isim', ad: 'Doğru ismi söyle' }, { id: 'zincir', ad: 'Delilleri avukata göster' }], gerek: 2,
      odul: { guven: { nalan: +1 }, not: 'Komiser Nalan sana daha çok güveniyor.' } }],
  onceki: [
    ['Kazanın ateşinden yarım yanmış bir fatura çektin: “Denetlendi. F.”', 'k9_kul_al'],
    ['Kazan dairesinin kapısını kapattın; Selim içeride kaldı, faturalar yandı.', 'k9_kul_selim'],
    ['Kazanın önünde Selim’i kaydettin: “Kayınpederim yak dedi.”', 'k9_kul_kayit'],
    ['Ferruh Bey kazanda “Necdet düştü, ben itmedim” dedi. Avukatı “şok” diyecek.'],
    ['Son toplantı lobide yapılacak.', 'plan_toplanti'],
    ['Son toplantı karakolda, kapalı kapı yapılacak.', 'plan_karakol']],
  nodes: {
    g10soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Bir el pirinç bir zile uzanıyor. Necdet Bey’in zili yirmi iki yıldır bu kadar ağır gelmemişti.'],
      [N, 'Ding. Bir salon susuyor. Bir adam bastonsuz, ellerini dizlerine koymuş, ön sırada bekliyor.'],
      [N, 'Bu akşam biri ayağa kalkıp bir isim söyleyecek. O isim bir kapıyı ya kapatacak ya da sonsuza kadar açık bırakacak.']],
      route: [['plan_karakol', 'j_a2'], ['', 'j_a1']] },

    j_a1: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 10 · Kim Ödemedi?', on: ['gulseren', 'remzi', 'ferruh'], lines: [
      [N, 'Saat altıya on var. Lobi doluyor. Plastik sandalyeler iki sıra; ön sırada Gülseren Hanım, kucağında Necdet adlı sarı kedi. “O da kat maliki sayılır” diyor.'],
      [N, 'Remzi Efendi çay dağıtıyor. Ferruh Bey’in boş sandalyesinin önüne de bir bardak koyuyor, iki şekerli. Kırk yıldır Ferruh Bey çayını öyle içer.'],
      [N, 'Merdivenden iki kişinin ayak sesi geliyor, bastonsuz ve ağır. Ferruh Bey ve avukatı. Ferruh Bey çayın önündeki sandalyeye oturup bir yudum alıyor.'],
      ['ferruh', 'Teşekkür ederim Remzi Efendi.'],
      [N, 'Kırk yılda ilk kez. Remzi Efendi bir şey demeden başını eğiyor ve kapının yanına dönüyor.'],
      [N, 'Kapı açılıyor ve annen giriyor; elinde bir kurabiye kutusu. Eskişehir’den, kimseye haber vermeden, sabah otobüsüyle gelmiş. Kutuyu tepsinin yanına koyup “Herkes için” diyor.', 'anne_anlat']],
      tepki: [{ satir: 3, secenekler: [{ t: '(Remzi’ye selam ver)', y: 1, guven: { remzi: +1 } }, { t: '(çaya bak)', y: 0 }, { t: '(Gülseren’in yanına geç)', y: 1, guven: { gulseren: +1 } }] }],
      next: 'j_a3' },

    j_a2: { set: 'resmi_daire', bolum: 'Bölüm 10 · Kim Ödemedi?', on: ['nalan', 'gulseren'], lines: [
      [N, 'Saat dört. Karakolun ikinci katındaki toplantı odası. Komiser kapıyı kapatıyor; kurumuş sardunya bu sabah sulanmış.'],
      ['nalan', 'Kötü haber: avukat itiraz etti. Kat malikleri kurulu ancak binada toplanır, kanun öyle diyormuş. Altıda lobideyiz.'],
      ['nalan', 'İyi haber: burada iki saatimiz var. Bana sırayla anlat. Avukatın nereden gireceğini önce ben bulayım.'],
      [N, 'Gülseren Hanım “yalnızca tanıklar” sözüne rağmen gelmiş, kucağında sarı bir kedi. “O da tanık” diyor. Kimse itiraz edemiyor.'],
      [N, 'Komiserle bütün haftayı baştan anlatıyorsun. İki yerde duruyor, iki yerde not alıyor. Kapıyı açarken “Bu sefer hazırsın” diyor.'],
      [N, 'Annen karakolun kapısında, elinde bir kurabiye kutusu. Eskişehir’den gelmiş. “Haberlerde gördüm” diyor, “senin apartmanını.”', 'anne_anlat']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kanun her şeyi biliyor.', y: 0, cevap: 'Kanun bilir. Avukat daha iyi bilir.' }, { t: '(not al)', y: 0, guven: { nalan: +1 } }, { t: 'O zaman neden buradayız?', y: 0, cevap: 'Çünkü burası benim. İki saatliğine.' }] }],
      next: 'j_a2b' },

    j_a2b: { set: 'apartman', mood: 'gece', on: ['remzi', 'ferruh'], lines: [
      [N, 'Saat altıya on var. Lobide Remzi Efendi çay dağıtıyor. Ferruh Bey’in boş sandalyesinin önüne de bir bardak koyuyor, iki şekerli.'],
      [N, 'Ferruh Bey avukatıyla iniyor, bastonsuz. Çayından bir yudum alıp “Teşekkür ederim Remzi Efendi” diyor. Kırk yılda ilk kez.']],
      next: 'j_a3' },

    j_a3: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya', 'nalan'], lines: [
      [N, 'Kaya kravatlı geliyor; kravatı yamuk. Burak ve Ezgi el ele, Burak’ın takımı dar. Lal ikinci sırada, siyahlar içinde, dizinde dedesinin zili.'],
      [N, 'Masanın başında Ferruh Bey değil, sen oturuyorsun; yönetici olarak toplantıyı açman gerekiyor. Zil önünde.', 'k6_oy_sen'],
      [N, 'Masanın başında Lal oturuyor; yönetici olarak toplantıyı o açacak. Dedesinin zili önünde.', 'k6_oy_lal'],
      [N, 'Masanın başı boş. Yönetici Ferruh Bey bu akşam masada değil, ön sırada; komiser onun yerine oturuyor.', 'k6_oy_ferruh'],
      ['nalan', 'Bu bir mahkeme değil, bir kat malikleri toplantısı. Ama savcılığın bilgisi dahilinde. Ferruh Bey bir açıklama yapmak istedi. Buyurun.'],
      [N, 'Zile bir kez basılıyor: ding. Lobi susuyor.']],
      next: 'j_b' },

    j_b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'nalan'], lines: [
      [N, 'Ferruh Bey avukatının koluna tutunarak ayağa kalkıyor ve salona dönüyor. Bir hâkim, son kez bir salona.'],
      ['ferruh', 'Komşularım. Kırk yıl bu apartmanda yaşadım, Necdet’le birlikte kurduk. Altı yıl denetim kurulu başkanlığı yaptım ve faturaları kontrol etmeden imzaladım. Damadıma güvendim.'],
      ['ferruh', 'Bu bir hatadır ve bedelini ödeyeceğim. Ama Necdet’in ölümü bir kazadır. Kazanda söylediklerim yaşlı bir adamın şokuydu.'],
      ['ferruh', 'O gece sığınakta başkaları da vardı. Burak Bey oradaydı, kendisi söyledi. Remzi Efendi aidatları yatağının altında sakladı. Damadım klasörü yaktı. Herkesin bir sırrı var bu binada.'],
      [N, 'Ferruh Bey oturuyor. Lobide bir uğultu kopuyor; biri Burak’a bakıyor, biri Remzi Efendi’ye. Şüpheyi bir apartmana yaydı, herkese biraz.'],
      ['nalan', 'Teşekkürler Ferruh Bey. Yedi numara, bu bir haftada bu binada en çok şeyi duyan sizsiniz. Söz sizde.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(Burak’a bakma)', y: 1 }, { t: '(sesini dinle)', y: 0 }, { t: 'Herkesin değil.', y: 0, cevap: 'Göreceğiz, yedi numara.' }] }],
      route: [['k6_mektup_bekle', 'j_m'], ['', 'j_c']] },

    j_m: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh'], lines: [
      [N, 'Sen kalkmadan önce Lal ayağa kalkıyor. Cebinden günlerdir taşıdığı mektubu çıkarıyor. Senin “sona sakla” dediğin mektup.'],
      ['lal', 'Dedemin son mektubu. Geçen toplantıda okumadım. Şimdi okuyorum, gündemde olsun olmasın.'],
      [N, '“Sayın komşularım. Yedek akçemizden dört yüz bin lira, altı yıl boyunca hiç yapılmamış asansör bakımlarına ödendi. Faturaları kesen şirketin sahibi denetim kurulu başkanımızın damadıdır.”'],
      [N, '“Kimin imzası varsa, ben dahil, hesap vereceğiz.” Lal mektubu katlıyor. Ferruh Bey ilk kez gözlerini yere indiriyor; mektubun yazıldığı geceyi hatırlıyor gibi.']],
      next: 'j_c' },

    j_c: { set: 'apartman', mood: 'gergin', on: ['lal', 'kaya', 'nalan'], lines: [
      [N, 'Ayağa kalkıyorsun. Kulaklığın boynunda, telefonun cebinde. Bir hafta önce bu sandalyelerin birinde, arka sırada oturmuştun.'],
      [N, 'Lal’e bakıyorsun; zili sıkıyor. Kaya’ya bakıyorsun; kravatını düzeltiyor. Komisere bakıyorsun; sakızını çiğnemeyi bırakmış.'],
      [N, 'Annen kurabiye kutusunu dizinde sıkıyor. Başını bir kez sallıyor: “Kalk.”', 'anne_anlat'],
      [N, 'Konuşmaya başlamadan önce gözün bir kişide durmak istiyor. Bir kişinin gözüne bakarak konuşmak işini kolaylaştırır.']],
      ipucu: 'Konuşurken kimin gözünün içine baktığını o kişi unutmaz.',
      choices: [
        { t: 'Lal’in gözüne bak.', to: 'j1', set: 'bakis_lal', guven: { lal: +1 } },
        { t: 'Kaya’nın gözüne bak.', to: 'j1', set: 'bakis_kaya', guven: { kaya: +1 } },
        { t: 'Komiserin gözüne bak.', to: 'j1', set: 'bakis_nalan', guven: { nalan: +1 } }] },

    j1: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'lal'], lines: [
      [N, 'Lobide bir kapıcı var, ceketinin iç cebinde bir zarfla. Bir kriptocu, sığınakta bir makineyle. Bir damat, kazanda bir klasörle. Bir hâkim, merdivende bir bastonla.'],
      [N, 'Necdet Bey önemli bir ismin etrafına kırmızı kalemle daire çizerdi. Şimdi sen çizeceksin.'],
      [N, 'Ferruh Bey sana bakmıyor, boş çay bardağına bakıyor. Avukatı kalemini açmış, not almaya hazır.']],
      ipucu: 'Bir isim söyleyeceksin. Delillerin o ismi taşıyabiliyorsa kapı kapanır. Taşıyamıyorsa ya da isim yanlışsa, kapı açık kalır.',
      choices: [
        { t: '“Necdet Bey’i Ferruh Bey öldürdü. Merdivenin başında, klasör için. Sonra ampulü gevşetti.”', to: 'j2', set: 'k10_suc_ferruh', adim: 'a10_son.isim',
          buyuk: 'Lobide Ferruh Bey’in adını söyledin.' },
        { t: '“O gece sığınakta Burak vardı. Kendisi söyledi. Gerisini Ferruh Bey doğru anlattı.”', to: 'j_yanlis', set: 'k10_suc_burak',
          buyuk: 'Lobide Burak’ın adını söyledin.' },
        { t: '“Remzi Efendi. Para onda, anahtar panosu onda, kazan dairesi onda.”', to: 'j_yanlis', set: 'k10_suc_remzi',
          buyuk: 'Lobide Remzi Efendi’nin adını söyledin.' },
        { t: '“Selim Aksoy. Klasörü o yaktı. O gece de oradaydı.”', to: 'j_yanlis', set: 'k10_suc_selim',
          buyuk: 'Lobide Selim Aksoy’un adını söyledin.' }] },

    j_yanlis: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'remzi', 'burak'], lines: [
      [N, 'İsmi söylüyorsun. Lobi bir an donuyor, sonra herkes o kişiye dönüyor.'],
      [N, 'Burak bembeyaz kesiliyor. Ezgi elini bırakmıyor ama sana kilitlenmiş gözlerle “Sen mi?” diyor. “Onu tanık diye dinleyen sen mi?”', 'k10_suc_burak'],
      [N, 'Remzi Efendi’nin elindeki çay tepsisi düşüyor; bardaklar mermerde kırılıyor. Sana bakıp yalnızca “Yedi numara” diyor.', 'k10_suc_remzi'],
      [N, 'Selim burada değil, karakolda. Avukat sakin bir sesle not alıyor: “Damat o gece apartmanda değildi, kamera kaydı var. Tanık yanılıyor.”', 'k10_suc_selim'],
      [N, 'Ferruh Bey bir şey söylemiyor. Söylemesine gerek yok. Avukatı kibarca ayağa kalkıp bir haftalık bir kiracının bir haftalık hikâyesini anlatmaya başlıyor.'],
      [N, 'Komiser Nalan sana uzun uzun bakıyor. Bir haftadır gözlerinde yanan bir şey sönüyor.']],
      ipucu: 'Söylediğin isim artık havada. Geri alamazsın.',
      choices: [
        { t: 'Otur.', to: 'ep_yanlis', set: 'k10_son_yanlis', buyuk: 'Yanlış bir isim söyleyip oturdun.' }] },

    j2: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Ferruh Bey’in adını söylüyorsun. Lobi donuyor. Ferruh Bey kıpırdamıyor; avukatı yarım bir gülümsemeyle ayağa kalkıyor.'],
      ['ferruh', 'Bir isim. Güzel. Şimdi deliller yedi numara. Bir hikâye değil, deliller. Sırayla. Usulüne uygun.'],
      [N, 'Dün gece Lal’le kurduğun sırayla anlatmaya başlıyorsun: dört yüz bin, mesaj, ampul, raf. Sesin titremiyor.', 'g9_sira_dogru'],
      [N, 'Anlatmaya başlıyorsun ama sıra kafanda karışıyor; önce kazanı, sonra mesajı anlatıyorsun. Avukat gülümseyerek not alıyor.', 'g9_sira_karisik'],
      ['nalan', 'Avukat bey, buyurun. Sorunuzu sorun.'],
      [N, 'Avukat sana dönüyor. “Müvekkilimin o gece sığınağa indiğini söylüyorsunuz” diyor. “Gösterin.”']],
      next: 'g10kanit' },

    g10kanit: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Hoparlörü bağlıyorsun. Elindeki her şey masada.']],
      ipucu: 'Bir ampulü herkes gevşetebilir. Ama bir bastonun sesi, bir anahtarın imzası ve bir kayıt yalnızca bir kişiyi gösterir.',
      oyun: { tur: 'kanit', kim: 'nalan', soru: 'Avukata, Ferruh Bey’in o gece merdivende olduğunu neyle gösteriyorsun?', esyalar: [
        { id: 'baston', delil: 'baston_ses', sonuc: 'dogru', tepki: 'Salı gecesi ile keşif akşamını yan yana çalıyorsun. Tık, on bir milisaniye, tık. Komiser laboratuvar raporunu masaya koyuyor: ucun içinde sığınağın tozu ve mavi bir iplik. Avukat oturuyor.' },
        { id: 'kamera', delil: 'kamera', sonuc: 'dogru', tepki: 'On bir elli iki. Karanlık merdivende koltuğunun altında kalın bir klasörle yukarı çıkan biri. Ve o ikiz tık. Avukat “yüz yok” diyor, ama sesi alçalmış.' },
        { id: 'anahtar', delil: 'anahtar', sonuc: 'dogru', tepki: 'Zimmet defteri: ikinci anahtar 2019’dan beri Ferruh Bey’de, imzalı. Sığınağın kilidi kırılmamıştı. Avukat bir şey yazıp siliyor.' },
        { id: 'ampul', delil: 'ampul', sonuc: 'yanlis', tepki: 'Avukat gülümsüyor. “Bir ampulü bu binada herkes gevşetebilir” diyor. “Kapıcı bile, siz bile.”' },
        { id: 'gulseren', ad: 'Gülseren Hanım’ın bastonu', t: 'Kauçuk uçlu.', sonuc: 'komik', tepki: 'Gülseren Hanım’ın bastonunu masaya vuruyorsun. Hiçbir ses yok. Lobi gülüyor, avukat da gülüyor. Ama bu bir delil değil.' }] },
      choices: [
        { t: 'Avukata doğru delili gösterdin.', to: 'j2b', sonuc: 'dogru', adim: 'a10_son.zincir', guven: { nalan: +1 } },
        { t: 'Avukat bir boşluk buldu.', to: 'j_eksik', set: 'g10_bosluk' }] },

    j2b: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Ferruh Bey o gece merdivendeydi. Bunu artık avukatı da tartışmıyor. Ama klasör ne oldu? Bir ses bir klasörü yakmaz.'],
      ['nalan', 'Merdivende olması bir şey. Klasörü alıp yakması başka bir şey. Yedi numara, klasörün nereye gittiğini gösterebilir misiniz?']],
      route: [['delil_yanik_fatura', 'j2c'], ['delil_pipo', 'j2c'], ['burak_tanik', 'j2c'], ['', 'j_eksik']] },

    j2c: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'gulseren', 'burak'], lines: [
      [N, 'Kazanın küllüğünden çektiğin yarım faturayı masaya koyuyorsun. “Yükselen Asansör, Mart 2022.” Altında mavi mürekkeple “Denetlendi. F.” Parmaklarındaki yanık hâlâ kızarık.', 'delil_yanik_fatura'],
      [N, 'Sığınaktaki kırık pipo ağızlığını ve tütüncünün defterini anlatıyorsun: çarşamba sabahı dokuzda yeni pipo, “eskisi kırıldı.” Ferruh Bey cebindeki yeni pipoya dokunuyor.', 'delil_pipo'],
      ['burak', 'Ben oradaydım. Makinemin arkasında. Necdet Bey indi, arkasından biri indi. Baston. “Necdet, ver şunu.” Necdet Bey “Seni bilirim, o yüzden yazacağım” dedi.', 'burak_tanik'],
      ['gulseren', 'On biri yirmi bahçe. On biri kırk beş sığınakta ışık. On biri elli iki merdivende tık tık, aşağıdan yukarı. Kırk yıldır yazarım, bu akşam da okurum.', 'k3_kedi_koru'],
      ['gulseren', 'On biri yirmi bahçe. On biri kırk beş sığınakta ışık. On biri elli iki tık tık. Defterimi komisere kendim götürdüm, şimdi de kendim okuyorum.', 'k3_kedi_ikna'],
      [N, 'Ferruh Bey avukatının elini kolundan çekiyor. Ayağa kalkıyor, bastonsuz. Lobi nefesini tutuyor.'],
      ['ferruh', 'Yeter. Otuz bir yıl başkalarına hüküm okudum. Necdet merdivenin başında klasörü bırakmadı. Ben de bırakmadım. Sonra o merdivenin dibindeydi ve ben ampulü gevşettim.']],
      next: 'j3' },

    j3: { set: 'apartman', mood: 'gece', on: ['nalan', 'lal', 'kaya'], lines: [
      [N, 'Komiser ayağa kalkıp Ferruh Bey’in koluna giriyor. Kelepçe takmıyor. Lobi susuyor; yalnızca Gülseren Hanım’ın kucağındaki kedi bir kez miyavlıyor.'],
      [N, 'Lal zilin başında oturuyor. Gözleri dolu ama ağlamıyor; sana bakıyor.', 'lal>=4'],
      [N, 'Kaya kravatını gevşetiyor. Seninle göz göze gelince gülümsüyor, bu sefer gözleriyle.', 'kaya>=4'],
      [N, 'Komiser kapıda duruyor, sakızını cebindeki kâğıda sarıyor. “Kulak” diyor, sadece.', 'nalan>=4'],
      [N, 'Necdet Bey’in yönetici zili masada, senin önünde duruyor. Bu apartmanın bir sonraki toplantısı senin elinde.', 'k6_oy_sen'],
      [N, 'Bir hafta önce taşındığın bir binada herkes sana bakıyor. Bu akşamdan sonra nereye gideceğini sen seçeceksin.']],
      ipucu: 'Bu haftanın sonu, bu hafta kimin yanında durduğuna göre açılır.',
      choices: [
        { t: 'Lal’in yanına git. “Pazar sabahı. Dedenin masası.”', to: 'ep_lal', if: 'lal>=4', set: 'k10_son_lal',
          buyuk: 'Son akşam Lal’in yanına gittin.' },
        { t: 'Kaya’nın yamuk kravatını düzelt. “Bunu bir kere daha takarsın.”', to: 'ep_kaya', if: 'kaya>=4', set: 'k10_son_kaya',
          buyuk: 'Son akşam Kaya’nın kravatını düzelttin.' },
        { t: 'Komiserin peşinden çık. “Bir sonraki dosya ne?”', to: 'ep_bilirkisi', if: 'nalan>=4', set: 'k10_son_bilirkisi',
          buyuk: 'Son akşam komiserin peşinden çıktın.' },
        { t: 'Zile bas. “Olağan toplantı ayın beşinde. Herkes aidatını getirsin.”', to: 'ep_yonetici', if: 'k6_oy_sen', set: 'k10_son_yonetici',
          buyuk: 'Yönetici olarak zile bastın.' },
        { t: 'Remzi Efendi’nin çayını al, Gülseren Hanım’ın yanına otur. Bitti.', to: 'ep_hukum', set: 'k10_son_hukum',
          buyuk: 'Son akşam lobide komşularının arasına oturdun.' }] },

    j_eksik: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Avukat ayağa kalkıp zincirdeki boşluğu gösteriyor. “Müvekkilim merdivende olabilir. Ama klasörü aldığını, yaktığını, kim gördü? Bir ses bir eylem değildir.”'],
      [N, 'Ferruh Bey yüzünü bir an rahatlamış gibi siliyor. Kazan dairesindeki itirafı “şok” diye geri alıyor; sesi yükselmiyor.'],
      [N, 'Komiser bir şey diyecek gibi oluyor, demiyor. Elindeki dosyaya bakıyor; bir halka eksik.'],
      [N, 'Lobide herkes sana bakıyor. Söylenecek bir şey daha olsaydı şimdi söylerdin.']],
      ipucu: 'Bir halka eksik kaldı. Şimdi yalnızca oturabilirsin.',
      choices: [
        { t: 'Otur.', to: 'ep_kacti', set: 'k10_son_kacti', buyuk: 'Doğru ismi söyledin ama zincir eksik kaldı.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_hukum: { set: 'apartman', on: ['remzi', 'gulseren'], lines: [
      [N, 'Remzi Efendi elindeki çayı uzatıyor; Gülseren Hanım yanındaki sandalyeye vuruyor, otur diye.'],
      [N, 'İlk toplantıda Necdet Bey’in sesini kayda almıştın. O kayıt bu hafta iki kez lobide çaldı.', 'k1_kayit_ac'],
      [N, 'Necdet Bey’in mesajını ilk sabah yalnızca komisere dinletmiştin. Dosya o gün kapanmadı.', 'k2_mesaj_nalan'],
      [N, 'Necdet Bey’in mesajını ilk sabah bütün lobiye dinletmiştin. O gece biri zimmet sayfasını kopardı.', 'k2_mesaj_herkes'],
      [N, 'Gülseren Hanım’ın sırrını saklamıştın. Bu akşam defterini kendisi okudu.', 'k3_kedi_koru'],
      [N, 'Burak’ı sığınakta komisere karşı savunmuştun. Bu akşam o ses onun ağzından çıktı.', 'k4_burak_savun'],
      [N, 'Remzi Efendi için savcının karşısına oturmuştun. Çayın şekerini o hatırlıyor.', 'k7_remzi_kefil'],
      [N, 'Kazanın ateşinden bir faturayı çekmiştin. Parmaklarındaki iz geçmedi.', 'k9_kul_al']],
      next: 'e_hukum' },

    ep_lal: { set: 'kafe', on: ['lal'], lines: [
      [N, 'Lal zilin yanından kalkıp elini tutuyor.'],
      [N, 'İlk gün merdivende ona “kaza değil” demiştin.', 'k2_lal_dogru'],
      [N, 'İlk gün merdivende yanına oturmuştun, mendil uzatmıştın.', 'k2_lal_teselli'],
      [N, 'Dedesinin koltuğunun yanında elini tutmuştun.', 'k5_lal_yakin'],
      [N, 'Dedesinin koltuğunun yanında ona “onun işini bitirelim” demiştin.', 'k5_lal_is'],
      [N, 'İkinci toplantıda mektubu okuması için ona cesaret vermiştin.', 'k6_mektup_lal'],
      [N, 'Onu dedesinin koltuğuna, yönetici masasına oturtmuştun.', 'k6_oy_lal'],
      [N, 'Keşif gecesi dedesinin kapısının önünde, basamakta yanına oturmuştun.', 'k8_gece_lal'],
      [N, 'Dedesinin masasında kahvaltı için söz vermiştin. Tuttun.', 'pazar_soz']],
      next: 'e_lal' },

    ep_kaya: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Kaya kravatın düğümünü bırakıp sana bakıyor.'],
      [N, 'Kapı zili kaydı için onunla anlaşmıştın. Sözünü tuttun.', 'k3_kaya_anlasma'],
      [N, 'Ona yalan söylerken tatlı olduğunu söylemiştin. Bunu hiç unutmadı.', 'k3_kaya_flort'],
      [N, 'Kaydı onun için kesmiştin. Bir avukat neredeyse bunu bulacaktı.', 'k4_kamera_kes'],
      [N, 'Kaydı bir gece saklamıştın, sesini kendin temizlemiştin.', 'k4_kamera_sakla'],
      [N, 'Kayıt yüzünden teyzesinin evini kaybetti. Yine de bu akşam geldi.', 'k4_kamera_nalan'],
      [N, 'Selim’le gülerek tokalaşırken o kaydediyordu.', 'k7_selim_kayit'],
      [N, 'Keşif gecesi balkonda onun kadehini almıştın.', 'k8_gece_kaya'],
      [N, 'Kazan dairesine onunla birlikte inmiştin. Koşmadı.', 'k9_kazan_kaya']],
      next: 'e_kaya' },

    ep_bilirkisi: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Komiser karakolun merdiveninde duruyor, sana bir sakız uzatıyor.'],
      [N, 'İlk gece sesli mesajın son iki saniyesini büyütmüştün.', 'mesaj_dinle'],
      [N, 'Necdet Bey’in mesajını ilk ona dinletmiştin.', 'k2_mesaj_nalan'],
      [N, 'Kapı zili kaydını olduğu gibi, aynı gece ona yollamıştın.', 'k4_kamera_nalan'],
      [N, 'Gülseren Hanım’ın defterini ona söylemiştin. Kolay değildi.', 'k3_kedi_soyle'],
      [N, 'Selim apartmana geldiğinde ilk ona yazmıştın.', 'k7_selim_nalan'],
      [N, 'Kazana inmeden önce onu aramıştın.', 'k9_kazan_nalan'],
      [N, 'Ferruh Bey’in anahtarını geri çevirmiştin.', 'k5_teklif_red']],
      next: 'e_bilirkisi' },

    ep_yonetici: { set: 'apartman', on: ['gulseren', 'remzi'], lines: [
      [N, 'Zil bir kez çalıyor. Gülseren Hanım “Hah” diyor, “işte yönetici.”'],
      [N, 'İkinci toplantıda bir haftalık bir kiracı olarak elini kaldırmıştın.', 'k6_oy_sen'],
      [N, 'İlk toplantıda kedilere oy vermiştin. Kediler unutmaz.', 'kedi_evet'],
      [N, 'Belediyeyi yönetim adına aramıştın. Şimdi gerçekten yönetimsin.', 'kedi_telefon'],
      [N, 'Remzi Efendi için savcının karşısına oturmuştun.', 'k7_remzi_kefil'],
      [N, 'Hulusi’nin elinden zili almıştın: “Bu zil satılmaz.”', 'zil_al'],
      [N, 'Ferruh Bey’in anahtarını almıştın. Şimdi o anahtar yönetimin.', 'k5_teklif_kabul']],
      next: 'e_yonetici' },

    ep_kacti: { set: 'apartman', on: ['ferruh'], lines: [
      [N, 'Oturuyorsun. Ferruh Bey avukatıyla birlikte kapıya yürüyor.'],
      [N, 'Remzi Efendi’yi nezarette bırakıp tütüncüye koşmuştun. Ama pipo tek başına yetmedi.', 'k7_tutun_git'],
      [N, 'Remzi Efendi için savcının karşısına oturmuştun. O gün tütüncü kapandı.', 'k7_remzi_kefil'],
      [N, 'Kazan dairesinin kapısını kapatmıştın; Selim içerideydi ama faturalar yandı.', 'k9_kul_selim'],
      [N, 'Kazanın önünde Selim’i kaydetmiştin. Gizli bir kayıt bir mahkemede bir hiç.', 'k9_kul_kayit'],
      [N, 'Burak’a “sen yeterince yaşadın” demiştin. Bu akşam konuşmadı.', 'burak_rahat'],
      [N, 'Burak’ı sığınakta komisere teslim etmiştin.', 'k4_burak_teslim'],
      [N, 'İlk gece kulaklığını takmıştın. Belki o gece bir şey görürdün.', 'k1_kapi_kulaklik']],
      next: 'e_kacti' },

    ep_yanlis: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Oturuyorsun. Lobide kimse sana bakmıyor.'],
      [N, 'İlk gece kulaklığını takıp hiçbir şey duymamıştın.', 'k1_kapi_kulaklik'],
      [N, 'Necdet Bey’in mesajını kendine saklamıştın.', 'k2_mesaj_sakla'],
      [N, 'Gülseren Hanım’ın sırrını komisere söylemiştin; bu akşam defterini okumadı.', 'k3_kedi_soyle'],
      [N, 'Burak’ı sığınakta teslim etmiştin. Şimdi bir kez daha.', 'k10_suc_burak'],
      [N, 'Remzi Efendi’yi bir kez nezarette bırakmıştın. Bu sefer kalıcı.', 'k10_suc_remzi'],
      [N, 'Ferruh Bey’in anahtarını almıştın. O anahtar şimdi senin cebinde.', 'k5_teklif_kabul'],
      [N, 'Ferruh Bey’i yönetici seçmiştin. Bu akşam zili o tutuyor.', 'k6_oy_ferruh']],
      next: 'e_yanlis' },

    ...sonlar
  }
};
