import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 8: "Metal Uç"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: kafe (Moda kahvecisi), ev (Gülseren Hanım’ın dairesi, 7 numara), apartman (lobi, merdiven, gece).
// KARAKTERLER: lal, gulseren, kaya, nalan, ferruh, burak, ezgi, remzi.
// Okunan önceki bayraklar: pazar_soz / pazar_herkes / pazar_yok, k3_kedi_koru / k3_kedi_soyle / k3_kedi_ikna, burak_tanik, k7_remzi_kefil / k7_tutun_git,
//   k5_teklif_kabul, k1_kapi_ac / k1_kapi_delik, k6_oy_*, k7_selim_yuz.
// Büyük kararlar: k8_merdiven_sus / k8_merdiven_sor / k8_merdiven_kayit (h3), k8_gece_lal / k8_gece_kaya / k8_gece_yalniz (h4).
// Küçük bayraklar: deney_kaya / deney_iki / deney_merdiven, yuru_sen / yuru_polis / yuru_burak, g8_prova_tamam / g8_prova_yarim,
//   g8_goster_kayit / g8_goster_bos.
// Delil: baston_ses (h2 kanıt oyununun her sonucunda).

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 'a8_kesif', ad: 'Metal uç', alt: 'Savcılık keşfi: aynı merdiven, aynı baston, aynı on bir milisaniye.',
      adimlar: [{ id: 'prova', ad: 'Keşiften önce prova yap' }, { id: 'yuru', ad: 'Bastonu yürüt' }, { id: 'goster', ad: 'Avukata sesi göster' }], gerek: 2,
      odul: { guven: { nalan: +1 }, not: 'Komiser Nalan sana daha çok güveniyor · sezon ipucu: bir kazan ekim ayında yanmaz. Yanıyorsa biri bir şey yakıyordur.' } }],
  onceki: [
    ['Remzi Efendi için savcının karşısına oturdun. O akşam evine döndü.', 'k7_remzi_kefil'],
    ['Remzi Efendi’yi nezarette bırakıp tütüncüye koştun. Ferruh Bey çarşamba sabahı yeni pipo almış.', 'k7_tutun_git'],
    ['Selim Aksoy’a herkesin önünde Yükselen Asansör’ü sordun. Selim kaçtı.', 'k7_selim_yuz'],
    ['Selim’le gülümseyerek tokalaştın; Kaya her şeyi kaydetti.', 'k7_selim_kayit'],
    ['Selim’in geldiğini sessizce komisere bildirdin.', 'k7_selim_nalan'],
    ['Ferruh Bey on bir numarayı satışa çıkardı. Bodrum’a gidecekmiş.']],
  nodes: {
    g8soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Bir masanın üstüne ceviz saplı bir baston konuyor. Bir avukatın eli bastonun pirinç ucunu iki parmağıyla çeviriyor.'],
      [N, 'Uç yerinde biraz oynuyor. Avukat bunu fark etmiyor, ya da fark etmemiş gibi yapıyor.'],
      [N, 'Bu akşam o uç aynı merdivende, aynı mermere vuracak. Ve bir ses kurgucusu, aynı sesi bir kez daha duyacak.']],
      route: [['pazar_soz', 'h_a1'], ['pazar_herkes', 'h_a2'], ['', 'h_a3']] },

    h_a1: { set: 'kafe', bolum: 'Bölüm 8 · Metal Uç', on: ['lal'], lines: [
      [N, 'Salı sabahı Moda’daki kahvecide Necdet Bey’in masasındasınız. Lal sade kahve istiyor, dedesi gibi; garson menüdeki yıldıza bakıp gülümsüyor.'],
      ['lal', 'Söz vermiştin. Tuttun. Dedem söz tutanları ayrı bir sayfaya yazardı, biliyor musun? Kırmızı kalemle değil, mavi.'],
      [N, 'Hesap gelince Lal para üstünü iki kez sayıyor ve kahkahayı basıyor. Kahvecideki emekliler dönüp bakıyor, sonra onlar da gülümsüyor.'],
      ['lal', 'Bu akşam keşif. Ferruh Bey’in bastonu. Ben de geleceğim. Dedemin merdiveninde olacak her şeyi görmek istiyorum.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Mavi sayfa olsun.', y: 1, cevap: 'Yazıldın bile.' }, { t: '(kahveni iç)', y: 0 }, { t: 'Sözler kolay.', y: -1, cevap: 'Değil. Bu hafta hiç kolay değil.' }] }],
      next: 'h_b' },

    h_a2: { set: 'ev', bolum: 'Bölüm 8 · Metal Uç', on: ['gulseren', 'burak', 'ezgi'], lines: [
      [N, 'Salı sabahı Gülseren Hanım bütün apartmanı kahvaltıya çağırmış. İki numaranın salonunda üç masa birleştirilmiş, her köşede bir kedi var.'],
      ['gulseren', 'Necdet’in masası boş kalmasın dedin. Ben de dedim ki bütün apartman benim masama gelsin. Necdet de kalabalık kahvaltıyı severdi.'],
      [N, 'Burak börek getirmiş, Ezgi zeytin. Remzi Efendi çay demliyor, Lal kedileri tek tek sayıyor. Ferruh Bey’in sandalyesi boş; davet edilmemiş.'],
      ['burak', 'Ben ilk kez bu apartmanda bir kahvaltıya çağrıldım. Dört yıldır burada oturuyorum.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Necdet Bey sevinirdi.', y: 1, cevap: 'Sevinirdi. Bir de hesabını tutardı.' }, { t: '(peynir al)', y: 0 }, { t: 'Ferruh Bey nerede?', y: -1, cevap: 'Çağırdım mı ki? Unuttum.' }] }],
      next: 'h_b' },

    h_a3: { set: 'kafe', bolum: 'Bölüm 8 · Metal Uç', on: ['kaya'], lines: [
      [N, 'Salı sabahı Moda’daki kahvecide tek başına oturuyorsun. Necdet Bey’in masası boş kalıyor; garson ona bir bardak su koyup geçiyor.'],
      [N, 'Kapıdan Kaya giriyor, saçları dağınık, montunun altında dünkü tişört. Masana oturup senin çayından bir yudum alıyor.'],
      ['kaya', 'Lal bu masaya gelmek istemiş ama yalnız gelmeye cesaret edememiş. Gülseren Hanım söyledi. Sen niye kimseyi çağırmadın?'],
      ['kaya', 'Neyse, ben geldim. Ben her yere davetsiz giderim, alışkınım.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haklısın, çağırmalıydım.', y: 1, cevap: 'Akşam çağırırsın. Keşfe.' }, { t: '(çayını uzat)', y: 0 }, { t: 'Yalnız kalmak istedim.', y: -1, cevap: 'Bu binada mı? Kolay gelsin.' }] }],
      next: 'h_b' },

    h_b: { set: 'apartman', on: ['gulseren', 'lal'], lines: [
      [N, 'Öğleden sonra merdiven boşluğunda bir prova yapıyorsun. Ses işinde böyledir; kayıttan önce oda dinlenir.'],
      [N, 'Gülseren Hanım kauçuk uçlu bastonuyla merdivenden iniyor ve çıkıyor. Kulaklığında hiçbir şey yok; yalnızca terliklerinin sürtünmesi.'],
      ['gulseren', 'Bak işte. Benimki ses etmez. Kediler ürkmesin diye. Halit derdi ki, iyi kadının bastonu sessiz olur.'],
      ['gulseren', 'Defterimi bu akşam getireceğim. Okumamı isterlerse okurum. Kimseden korkmuyorum artık.', 'k3_kedi_koru'],
      ['gulseren', 'Defterim zaten komiserde. Okusunlar. Ben bu akşam bir şey söylemem.', 'k3_kedi_soyle'],
      ['gulseren', 'Karakola kendim gittim, defteri kendim okudum. Bu akşam da kendim okurum.', 'k3_kedi_ikna'],
      [N, 'Merdivenin akustiği tuhaf; ses aşağıdan yukarı tırmanırken her sahanlıkta bir kez daha yankılanıyor. Mikrofonun yerini iyi seçmen lazım.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Halit Bey bilge adammış.', y: 1, cevap: 'Bilge değil, vapur kaptanı. Aynı şey.' }, { t: '(bastonu dinle)', y: 0 }, { t: 'Sessizi ürkütücü.', y: -1, cevap: 'Asıl ürkütücü sesli olanı.' }] }],
      next: 'h_d' },

    g8ara: { set: 'apartman', lines: [
      [N, 'Lal merdivenden bir anahtar düşürüyor, sen her sahanlıkta sesi dinliyorsun. Akşam mikrofonu koyacağın yeri bulman lazım.']],
      ipucu: 'Metal titrer, ampul uğuldar, cam yansıtır. En temiz ses taşın yakınında.',
      oyun: { tur: 'ara', soru: 'Merdivende sesin en temiz olduğu yeri bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'pencere', ad: 'Duvar pervazı', t: 'Kalın pervazın hemen altı. Mermer sesi buraya doğru yansıtıyor; tık sesi burada en net.' },
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının ağzı. Mikrofon içine gizlenebilir, basamağa bir buçuk metre. Yankı yok.' },
          { yer: 'kalorifer', ad: 'Şömine', bos: true, t: 'Şöminenin yanı. Ocak her sesi içine çekip uğultuya çeviriyor; bir tık üç tık gibi geliyor. Burası olmaz.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Süslemenin arkasındaki aplik hafifçe uğulduyor. Bu uğultu her şeyi kirletir.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halı her sesi yutuyor. Gülseren Hanım’ın bastonu burada bile duyulmuyor, doğal olarak.' },
          { yer: 'telefon', ad: 'Raftaki telefon', bos: true, t: 'Lal’in şömine rafına bıraktığı telefon titriyor. Klinikten mesaj: “Papağan yine küfretti.”' }] },
      choices: [
        { t: 'Sesin en temiz olduğu yeri buldun.', to: 'h_c', sonuc: 'tamam', set: 'g8_prova_tamam', adim: 'a8_kesif.prova', guven: { lal: +1 } },
        { t: 'Prova yarım kaldı.', to: 'h_c', set: 'g8_prova_yarim' }] },

    h_c: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh'], lines: [
      [N, 'Akşam dokuza on var. Lale Apartmanı’nın lobisi bir duruşma salonu gibi. Komiser Nalan, genç bir savcı yardımcısı ve Ferruh Bey’in avukatı masanın başında.'],
      [N, 'Ferruh Bey ön sırada, takım elbisesiyle. Bastonu avukatının elinde; ilk kez onu bastonsuz görüyorsun, iki eli dizlerinin üstünde.'],
      ['nalan', 'Bu bir savcılık keşfidir. Salı gecesi on bir elli ikide merdivendeki sesi yeniden oluşturacağız. Kayıt yedi numaradan. Avukat bey, buyurun.'],
      [N, 'Avukat altmışlarında, gümüş saçlı, kibar bir adam. Gülümsüyor ama gözleri gülmüyor.'],
      [N, 'Apartmanın bütün kapıları aralık. Gülseren Hanım ikinci basamakta, Kaya merdivenin başında, Burak ve Ezgi sahanlıkta duruyor.', 'g7_nalan_herkes'],
      [N, 'Apartmanın kapıları kapalı ama hepsinin ardında birinin nefesi var. Kapı aralığından bakan gözleri hissediyorsun.', '!g7_nalan_herkes']],
      tepki: [{ satir: 2, secenekler: [{ t: '(ayağa kalk)', y: 1 }, { t: '(avukata bak)', y: 0 }, { t: 'Hazır değilim aslında.', y: -1, cevap: 'Kimse hazır değil. Başla.' }] }],
      next: 'h_c2' },

    h_c2: { set: 'apartman', mood: 'gece', on: ['gulseren', 'lal'], lines: [
      [N, 'Keşif başlamadan Gülseren Hanım yanına gelip telefonundan eski bir fotoğraf gösteriyor: kahvecinin duvarındaki 1974 fotoğrafının aslı.'],
      ['gulseren', 'Bu Necdet, bu Ferruh. Apartmanın temeli atılırken. Halit çekmişti. İkisi o gün kardeş gibiydi. Ferruh’un bastonu yoktu daha, Necdet’in de saçı simsiyahtı.'],
      ['gulseren', 'Ferruh hâkim olunca biraz uzaklaştı. Necdet bankacı kaldı, burada kaldı. Kırk yıl aynı merdiveni çıktılar ama aynı yere değil.'],
      ['lal', 'Dedem bu fotoğrafı hiç göstermedi. Bir kere sordum, “eski bir arkadaş” dedi. Ferruh Bey olduğunu söylemedi.'],
      [N, 'Fotoğraftaki iki genç adam inşaat iskelesinin önünde gülüyor. Biri ince ve gözlüklü, öteki bastonsuz ama dimdik. Aralarında yedi yaş var; ikisi de gencecik.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Aynı yere değil, evet.', y: 1, cevap: 'Sen anlarsın. Kulaklısın.' }, { t: '(fotoğrafa bak)', y: 0 }, { t: 'Bu her şeyi değiştirmez.', y: 0, cevap: 'Değiştirmez. Ama bil.' }] }],
      next: 'h0' },

    h0: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh'], lines: [
      ['nalan', 'Önce mikrofonlar. İki tane getirmişsin. Nereye koyuyorsun?'],
      [N, 'Kaya kapı zilinin kamerasını sahanlığa çevirmiş; kırmızı ışığı bu akşam kimseden saklanmıyor.'],
      [N, 'Kapı zili kamerası salı gecesi ikinci kat sahanlığından kaydetmişti. Aynı yerden kaydedersen iki ses birebir karşılaştırılabilir.'],
      [N, 'Aslan kabartması da aklında. Öğleden sonra en temiz sesi oradan almıştın.', 'g8_prova_tamam']],
      ipucu: 'Bir sesi bir sesle karşılaştırmak için ikisini de aynı kulakla, aynı yerden dinlemek gerekir.',
      choices: [
        { t: 'Birini Kaya’nın kapı zilinin yanına, ikincisini aslanın ağzına.', to: 'h0k', set: 'deney_kaya', guven: { nalan: +1, kaya: +1 } },
        { t: 'Biri birinci katta, biri giriş katında. İki noktadan karşılaştır.', to: 'h0k', set: 'deney_iki' },
        { t: 'İkisini de dokuzuncu basamağa. Sesin en net olduğu yer.', to: 'h0k', set: 'deney_merdiven' }] },

    h1: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh', 'burak'], lines: [
      [N, 'İkinci denemede saat tutanağa yazılıyor: yirmi bir on dört. Avukat bir şey diyemiyor.', 'kedi_bastan'],
      [N, 'Kayıtta Paşa’nın tırnakları duruyor. Kulaklıkta onları bir kenara ayırıyorsun; avukat seni izliyor.', 'kedi_ayir'],
      [N, 'Gülseren Hanım iki kediyi koltuğunun altına alıp kapısına götürüyor, sonra geri gelip ikinci basamağa oturuyor.', 'kedi_iceri'],
      [N, 'Mikrofonlar yerinde. Önce Gülseren Hanım yürüyor; kauçuk uç basamaklarda sessiz, kayıtta düz bir çizgi.'],
      ['nalan', 'İkinci baston. Ferruh Bey’in bastonu. Kim yürüyecek?'],
      [N, 'Lobinin köşesinde Hulusi bile susmuş; dosyasını göğsüne bastırmış, bir kez bile “komisyon” demiyor.'],
      [N, 'Avukatın kol saatinin tiktakı bile kayda giriyor; sonradan onu da ayıklayacaksın.'],
      [N, 'Avukat bastonu masaya bırakıyor. Ferruh Bey bastonuna bakıyor; yüzünde hiçbir şey kıpırdamıyor.'],
      [N, 'Burak sahanlıkta, Ezgi’nin elini tutuyor. O gece bu sesi bir duvarın arkasından duymuştu.', 'burak_tanik']],
      ipucu: 'Bastonu kimin yürüttüğü, avukatın neye itiraz edeceğini belirler.',
      choices: [
        { t: 'Bastonu sen al. Salı gecesinin ritmini sen biliyorsun.', to: 'h1b', set: 'yuru_sen', adim: 'a8_kesif.yuru' },
        { t: '“Bir polis memuru yürüsün. Ben ritmi söylerim.”', to: 'h1b', set: 'yuru_polis', adim: 'a8_kesif.yuru', guven: { nalan: +1 } },
        { t: '“Burak yürüsün. O gece o sesi duyan o.”', to: 'h1b', set: 'yuru_burak', adim: 'a8_kesif.yuru', if: 'burak_tanik', guven: { nalan: +1 } }] },

    h1b: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh', 'burak'], lines: [
      [N, 'Bastonu alıyorsun. Ağır; ceviz sap avucunda sıcak, pirinç uç soğuk. Beş basamak inip yukarı çıkıyorsun, salı gecesinin hızında.', 'yuru_sen'],
      [N, 'Genç bir memur bastonu alıyor. “Daha yavaş” diyorsun, “acele etmeyen biri gibi.” Memur yavaşlıyor, ritim oturuyor.', 'yuru_polis'],
      [N, 'Burak bastonu titreyen elleriyle alıyor. İlk basamakta duruyor, gözlerini kapatıyor. Sonra çıkmaya başlıyor; tam o gecenin ritmiyle.', 'yuru_burak'],
      ['burak', 'Bu. Bu ses. Duvarın arkasından aynen böyleydi.', 'yuru_burak'],
      [N, 'Lobide kimse nefes almıyor gibi; mikrofonlar yalnızca bastonu duyuyor.'],
      [N, 'Tık, ve on bir milisaniye sonra ikinci tık. Kulaklığında salı gecesi yeniden yaşıyor.'],
      ['ferruh', 'Bir ses benzerliği. Benim bastonum bu merdivende kırk yıldır yürür. Elbette aynı ses çıkar.']],
      next: 'h2' },

    h2: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      ['nalan', 'Avukat bey haklı. Bir sesin benzemesi aynı olması değildir. Yedi numara, elinde başka bir şey var mı?'],
      [N, 'Avukat sana dönüp kibarca soruyor: “Mesleğiniz nedir?” Söylüyorsun. Avukat gülümsüyor. “Ses kurgucusu. Yani sesleri değiştiren biri.”'],
      [N, 'Savcı yardımcısı not defterine “ses kurgucusu” yazıp altını çiziyor, yanına bir soru işareti koyuyor.'],
      [N, 'Lobi bir an susuyor. Avukat iyi bir hamle yaptı. Şimdi sıra sende; savcı yardımcısına bir şey göstermen lazım.']],
      next: 'g8kanit' },

    g8kanit: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Dizüstünü masaya koyup hoparlörü bağlıyorsun.']],
      ipucu: 'Bir ses kurgucusuna güvenmeyen bir savcı, değiştirilmemiş bir kayda güvenir.',
      oyun: { tur: 'kanit', kim: 'nalan', soru: 'Savcı yardımcısına hangi sesi yanındaki sesle karşılaştırıyorsun?', esyalar: [
        { id: 'kamera', delil: 'kamera', sonuc: 'dogru', tepki: 'Salı gecesinin kapı zili kaydını, bu akşamın kaydıyla yan yana, yüzde yirmi beş hızda çalıyorsun. Tık, on bir milisaniye, tık. İki kez. Aynı.' },
        { id: 'mesaj', delil: 'sesli_mesaj', sonuc: 'dogru', tepki: 'Necdet Bey’in mesajının son iki saniyesini bastonun sesiyle üst üste koyuyorsun. Aynı ikiz tıkırtı. Savcı yardımcısı kulaklığı çıkarmıyor.' },
        { id: 'toplanti', ad: 'Toplantı akşamının kaydı', t: 'Ferruh Bey merdivenden çıkarken.', sonuc: 'dogru', tepki: 'Toplantı akşamının kaydında Ferruh Bey merdivenden çıkıyor. Kimse kaydı düzenlemedi; dosya tarihleri yerinde. Ses yine aynı.' },
        { id: 'gulseren', ad: 'Gülseren Hanım’ın bastonu', t: 'Kauçuk uçlu.', sonuc: 'komik', tepki: 'Gülseren Hanım’ın bastonunu masaya vuruyorsun. Hiçbir ses çıkmıyor. Gülseren Hanım “Ben size söylemiştim” diyor ve lobi gülüyor.' }] },
      choices: [
        { t: 'Savcı yardımcısı iki sesi aynı buldu.', to: 'h2b', sonuc: 'dogru', set: 'g8_goster_kayit', delil: 'baston_ses', adim: 'a8_kesif.goster', guven: { nalan: +1 } },
        { t: 'Lobi Gülseren Hanım’ın bastonuna güldü.', to: 'h2b', sonuc: 'komik', set: 'g8_goster_gulseren', delil: 'baston_ses', guven: { gulseren: +1 } },
        { t: 'Avukat itiraz etti, ama ses kayda geçti.', to: 'h2b', set: 'g8_goster_bos', delil: 'baston_ses' }] },

    h2b: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'gulseren'], lines: [
      [N, 'Savcı yardımcısı bir süre ekrana bakıyor, sonra komisere başını sallıyor. “Bastona el konulsun” diyor. “Laboratuvar ucun içine baksın.”'],
      [N, 'Komiser cebinden şeffaf bir delil torbası çıkarıp ağzını açıyor, bekliyor.'],
      [N, 'Avukat itiraz edecek gibi oluyor ama Ferruh Bey elini kaldırıp onu durduruyor. Bastonu kendi eliyle komisere uzatıyor.'],
      ['ferruh', 'Alın. Otuz bir yıl başkalarının eşyalarına el koydum. Bir kere de benimkine konsun.'],
      ['gulseren', 'Salı gecesi on biri yirmide bahçedeydim. On biri kırk beşte sığınağın penceresinde ışık vardı. On biri elli ikide merdivende tık tık, aşağıdan yukarı.', 'k3_kedi_koru'],
      ['gulseren', 'Salı gecesi on biri yirmide bahçedeydim. On biri kırk beşte sığınakta ışık. On biri elli ikide tık tık. Kırk yıldır yazarım, bu gece de okurum.', 'k3_kedi_ikna'],
      [N, 'Komiser dosyadan Gülseren Hanım’ın defterinin fotokopisini çıkarıp yüksek sesle okuyor. Gülseren Hanım yere bakıyor, tek kelime etmiyor.', 'k3_kedi_soyle'],
      [N, 'Merdivenin başında Defne duruyor. Babasının bastonunu komiserin elinde görünce elini ağzına götürüyor.', 'defne_dogru'],
      [N, 'Ferruh Bey bastonsuz kalkıyor. Avukatının koluna girmeden, duvara tutunarak merdivene yürüyor.']],
      next: 'h2c' },

    h2c: { set: 'apartman', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Keşfe kısa bir ara veriliyor. Savcı yardımcısı telefonla konuşmak için dışarı çıkıyor. Merdivenin başında Kaya yanına geliyor.'],
      ['kaya', 'Avukat seni “sesleri değiştiren biri” diye anlattı. Ben de dedim ki bu adam sesleri değiştirmiyor, temizliyor. Kimse duymadı ama dedim.'],
      [N, 'Kaya elini uzatıp yakanı düzeltiyor; gömleğinin yakası bütün akşam yamukmuş. Parmakları bir an boynunda kalıyor.'],
      ['kaya', 'Bir de şu var. Bu apartmanda birinin benim için doğruyu söylediğini ilk kez gördüm. Necdet Bey bile söylemezdi. O yazardı.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sağ ol Kaya.', y: 1, cevap: 'Sağ olma. Devam et.' }, { t: '(gülümse)', y: 1 }, { t: 'Avukat haklı biraz.', y: -1, cevap: 'Haklı olabilir. Sevmedim.' }] }],
      next: 'h3' },

    h3: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Keşif bitiyor, savcı yardımcısı ve avukat gidiyor. Komiser lobide telefonla konuşuyor. Sen dairene çıkarken merdiven ışığı otuz saniye dolunca sönüyor.'],
      [N, 'Karanlıkta, ikinci katla üçüncü kat arasındaki basamakta biri oturuyor. Bastonsuz. Ferruh Bey.'],
      ['ferruh', 'Işığı yakmayın lütfen. Kırk yıl bu merdiveni bastonla çıktım. Bastonsuz çıkamıyorum. Oturdum.'],
      ['ferruh', 'Size bir anahtar vermiştim. Siz de aldınız. Demek ki boşunaymış.', 'k5_teklif_kabul'],
      ['ferruh', 'O gece kapınız açıldı, ışık yandı. Siz beni gördünüz, ben de sizi gördüm. Yalnızca bir hırka, değil mi? Bir hırka bir insanı asmaya yetmez.', 'k1_kapi_ac'],
      [N, 'Işık düğmesinin turuncu lambası karanlıkta yanıp sönüyor; tam Ferruh Bey’in omzunun hizasında.'],
      [N, 'Ferruh Bey’in nefesi karanlıkta duyuluyor. Cebinde telefonun var. Işık düğmesi elinin altında.']],
      ipucu: 'Bir hâkim karanlıkta konuşmak istiyor. Onu ne kadar konuşturacağın, ne kadarını kanıta çevireceğin senin elinde.',
      choices: [
        { t: 'Işığı yakma. Bir şey söyleme. Bekle, o konuşsun.', to: 'h3b', set: 'k8_merdiven_sus', guven: { gulseren: +1 },
          buyuk: 'Karanlık merdivende Ferruh Bey’i dinledin.' },
        { t: 'Işığı yak: “Sığınakta Necdet Bey size ‘Seni bilirim’ demişti, değil mi?”', to: 'h3b', set: 'k8_merdiven_sor', guven: { nalan: +1 },
          buyuk: 'Ferruh Bey’in yüzüne, ışığın altında, sığınaktaki cümleyi söyledin.' },
        { t: 'Cebindeki kaydı başlat. Sonra yanına otur.', to: 'h3b', set: 'k8_merdiven_kayit',
          buyuk: 'Karanlık merdivende Ferruh Bey’i gizlice kaydettin.' }] },

    h3b: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      ['ferruh', 'Necdet’e “ver şunu” dedim. Vermedi. Klasörü göğsüne bastırdı. “Seni bilirim Ferruh, o yüzden yazacağım” dedi. Ben de klasörü tuttum.', 'k8_merdiven_sus'],
      [N, 'Ferruh Bey cümlenin ortasında duruyor. Bir süre hiçbir ses yok. Sonra “Sonrası yok” diyor. “Sonrasını hatırlamıyorum.”', 'k8_merdiven_sus'],
      [N, 'Işık yanınca Ferruh Bey gözlerini kısıyor. Yüzü bir an bembeyaz, sonra yeniden düzleşiyor. “Sığınak mı?” diyor. “Ben sığınağa inmem.”', 'k8_merdiven_sor'],
      [N, 'Ayağa kalkıyor, duvara tutunarak yukarı çıkıyor. Kapısı sertçe kapanıyor. Bir şey yapmak üzere olan bir adamın kapanışı bu.', 'k8_merdiven_sor'],
      ['ferruh', 'Necdet’e bir şey olmasını istemedim. Kırk yıl. Kırk yıl aynı merdiveni çıktık. Ben yalnızca o klasörü istedim. Bir de kızımın adının bir yerde geçmemesini.', 'k8_merdiven_kayit'],
      [N, 'Kayıt dönüyor. Ferruh Bey bir şey daha söyleyecek gibi oluyor, sonra kalkıp yukarı çıkıyor. Telefonunda iki dakika on yedi saniyelik bir dosya var.', 'k8_merdiven_kayit']],
      next: 'h3c' },

    h3c: { set: 'apartman', mood: 'gece', on: ['nalan'], lines: [
      [N, 'Lobide komisere anlatıyorsun. Sakızını çiğnemeyi bırakıp dinliyor.'],
      ['nalan', 'Laboratuvar yarın öğlen. Ucun içinde ne varsa onu bulacaklar. Git uyu kulak. Bu gece bir şey olmayacak.'],
      ['nalan', 'Karanlıkta, tanıksız, kayıtsız bir cümle. Mahkemede bir hiç. Ama benim için bir şey. Yarın baston laboratuvardan dönünce konuşuruz.', 'k8_merdiven_sus'],
      ['nalan', 'Yüzüne mi söyledin? Cesur. Ya da aptalca. Bu gece apartmanın önünde bir ekip bekletiyorum, bir şey yaparsa görürüz.', 'k8_merdiven_sor'],
      ['nalan', 'Gizli kayıt. Mahkemede kullanılmaz, biliyorsun. Ama bir savcı dinler ve aklına yazar. Bana yolla, kimseye söyleme.', 'k8_merdiven_kayit'],
      [N, 'Komiser arabasına dönüyor. Kapıyı açmadan dönüp sana el sallıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Umarım.', y: 0, cevap: 'Umut etme. Bekle.' }, { t: '(başını salla)', y: 0 }, { t: 'Siz uyuyacak mısınız?', y: 1, cevap: 'Ben arabada uyurum. Alıştım.' }] }],
      next: 'h3p' },

    h3d: { set: 'apartman', mood: 'gece', on: ['remzi'], lines: [
      [N, 'Gece yarısı. Bodrum katında Remzi Efendi’nin dairesinin ışığı yanıyor. Merdivenden inerken kapısını açıp seni çağırıyor.', 'k7_remzi_kefil'],
      ['remzi', 'Ferruh Bey akşam kazan dairesinin anahtarını istedi. “Üşüyorum Remzi” dedi. Ekimde kalorifer yanmaz. Verdim, ama sana söylüyorum.', 'k7_remzi_kefil'],
      [N, 'Bodrum katında Remzi Efendi’nin dairesinin ışığı yanıyor ama kapı kapalı. İçeriden komiserle telefonda konuşan sesini duyuyorsun. Sana bir şey söylemiyor.', 'k7_tutun_git'],
      [N, 'Ferruh Bey’in kapısının önünde Defne’nin siyah gözlüğü duruyor, katlanmış, paspasın üstünde. Kızı gitmiş, babası kapıyı açmamış.', 'defne_dogru'],
      [N, 'Kapıcı dairesinin önünde Hatice Hanım’ın terlikleri yan yana duruyor, burunları kapıya dönük.'],
      [N, 'Merdivenden yukarı çıkarken pipo kokusu yok. Ferruh Bey’in kapısının altından ışık sızmıyor. Bina sessiz, fazla sessiz.']],
      next: 'h4' },

    h4: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Saat bir. Uyuyamıyorsun. Telefonun titriyor: Lal yukarıdan yazıyor, “Dedemin evinde uyuyamıyorum. Merdivende misin?”'],
      [N, 'Aynı anda balkondan bir ses: Kaya bir kat aşağıdaki balkonunda, elinde iki kadeh. “Uyumuyorsun, biliyorum” diyor. “Işığın yanıyor.”'],
      [N, 'Bir yanda Lal’in boş merdiveni, öbür yanda Kaya’nın balkonu. Bir de kulaklığın ve iki dalga formu.'],
      [N, 'Kulaklıkta salı gecesinin kaydı durdurulmuş duruyor; imleç dalganın üstünde yanıp sönüyor.'],
      [N, 'Aşağıda bahçede Paşa bir çamın dibinde oturmuş, kulakları dik, yukarı, senin balkonuna doğru bakıyor.'],
      [N, 'Balkonun demirinde gece nemi var; elini çekince avucun ıslanıyor.'],
      [N, 'Masada kendi el yazınla bir not: “Laboratuvar yarın öğlen. Uç.”'],
      [N, 'Bu gece kiminle olduğun, bir sonraki sabahı kiminle karşılayacağın demek.']],
      ipucu: 'Bu gece kimin yanında olduğun, bu hikâyenin sonunda kimin yanında kalacağını belirleyebilir.',
      choices: [
        { t: 'Lal’in yanına çık. Merdivende, dedesinin kapısının önünde otur.', to: 'h4b', set: 'k8_gece_lal', guven: { lal: +2 },
          buyuk: 'O gece Lal’in yanına, dedesinin kapısının önüne oturdun.' },
        { t: 'Balkona çık, Kaya’nın uzattığı kadehi al.', to: 'h4b', set: 'k8_gece_kaya', guven: { kaya: +2 },
          buyuk: 'O gece balkonda Kaya’nın kadehini aldın.' },
        { t: 'İkisine de “yarın” yaz. Kulaklığı tak, kayıtlara dön.', to: 'h4b', set: 'k8_gece_yalniz', guven: { nalan: +1 },
          buyuk: 'O gece yalnız kaldın, kayıtların başında.' }] },

    h4b: { set: 'apartman', mood: 'gece', son: true, on: ['lal', 'kaya'], lines: [
      [N, 'Lal basamakta oturuyor, dizlerini karnına çekmiş. Yanına oturuyorsun. Bir süre konuşmuyorsunuz. Sonra Lal başını omzuna koyuyor.', 'k8_gece_lal'],
      ['lal', 'Dedem bu merdivende hep ıslık çalardı. Bir tek o gece çalmamış. Gülseren Hanım söyledi.', 'k8_gece_lal'],
      [N, 'Kaya’nın balkonu seninkinden bir kat aşağıda. Kadehi uzanıp alıyorsun, parmakların bir an değiyor. Kaya gülmüyor bu sefer.', 'k8_gece_kaya'],
      ['kaya', 'Ay sonunda bu binadan gidiyorum belki. Gitmeden bir kere doğru dürüst konuşmak istedim seninle. Yalan söylemeden.', 'k8_gece_kaya'],
      [N, 'Kulaklığında iki ses üst üste biniyor. Bir şey daha buluyorsun: salı gecesinin kaydında, tıkırtıların arasında, kâğıt hışırtısı. Kalın bir klasörün sayfaları.', 'k8_gece_yalniz'],
      [N, 'Telefonun titriyor. Burak’ın uygulamasından yönlendirilen bildirim: “Kazan dairesi prizi: tüketim başladı. 02.04.”', 'priz_acik'],
      [N, 'Komiserin cevabı sabaha karşı geliyor: “gördüm. sabah konuşuruz. kazana yaklaşma.”', 'priz_nalan'],
      [N, 'Saat ikiyi geçiyor. Aşağıdan, bahçeden bir koku yükseliyor; yanan kâğıt ve ıslak kül. Ekim ayında kazan dairesinin bacasından duman çıkıyor.']],
      gelecek: 'Ekim ayında kazan yanmaz. Biri bodrumda bir şey yakıyor. Ve bu gece komiser apartmanın önünde uyuyor.' },

    // ---- genişletme (2026-12): Defne'nin sorusu, keşifte merdivene fırlayan kedi
    h_d: { set: 'apartman', on: ['lal'], soru: 'Defne’ye ne diyorsun?', lines: [
      [N, 'Provadan sonra lobinin kapısı açılıyor. Siyah gözlüklü, otuzlarında bir kadın giriyor: Defne, Ferruh Bey’in kızı. Cenazede bir adım geride duran.'],
      [N, 'Seni posta kutularının önünde buluyor. “Babam telefonlarımı açmıyor,” diyor. “Selim de dün akşamdan beri eve gelmedi. Bu akşam burada bir keşif varmış.”'],
      [N, 'Gözlüğünü çıkarıyor; gözleri babasınınkiler gibi açık renk ve uykusuz. “Siz yedi numarasınız,” diyor. “Herkes sizi söylüyor. Babamın başı belada mı?”'],
      [N, 'Lal merdivenin başında duruyor, Defne’yi tanıyor. Bir şey söylemiyor.']],
      ipucu: 'Defne’nin kocası da babası da bu işin içinde. Ona ne söylediğin, bu akşam kimin lobide oturacağını değiştirmez; ama Defne’nin geceyi nasıl geçireceğini değiştirir.',
      choices: [
        { t: '“Evet. Bu akşam bastonunu inceleyecekler.”', to: 'h_d2', set: 'defne_dogru' },
        { t: '“Bunu babanıza sormanız lazım Defne Hanım.”', to: 'h_d2', set: 'defne_kacin' },
        { t: '“Selim Bey’in şirketini biliyor muydunuz?”', to: 'h_d2', set: 'defne_selim', guven: { nalan: +1 } }] },

    h_d2: { set: 'apartman', on: ['lal'], lines: [
      [N, 'Defne bir an gözlerini kapatıyor. “Biliyordum,” diyor. “Bir şey olacağını. Babam düğünümüzde bile kimseye gülmedi, Selim’e güldü.” Gözlüğünü takıp merdivene yürüyor.', 'defne_dogru'],
      [N, 'Defne başını sallıyor. “Sordum,” diyor. “Bana ‘Usulen her şey yolunda’ dedi. Babam usulen konuşunca korkarım.”', 'defne_kacin'],
      [N, 'Defne’nin yüzü bir anda değişiyor. “Asansör mü?” diyor. “Selim sigortacıydı. Babam ‘bir iş kurdum ona’ dedi. Ne işi olduğunu hiç sormadım.” Elleri titriyor.', 'defne_selim'],
      [N, 'Defne’nin parfümü lobide bir süre kalıyor; vişne değil, yasemin.'],
      [N, 'Lal Defne’nin arkasından bakıyor. “Onun da dedesi bu merdiveni çıkardı,” diyor sonra. “Çocukken burada oynardık.”']],
      next: 'g8ara' },

    h0k: { set: 'apartman', mood: 'gece', on: ['gulseren', 'nalan'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'İlk deneme kaydı başlıyor. Gülseren Hanım ikinci basamağa varmadan merdivenin yukarısından sarı bir şey fırlıyor: Paşa.'],
      [N, 'Kedi basamaklardan iniyor, avukatın ayakkabısının üstünden atlıyor ve lobinin ortasında durup herkese bakıyor. Kayıtta tırnak sesleri, bir de avukatın “Aman!” diye bağırışı var.'],
      [N, 'Gülseren Hanım bastonunu kaldırıp “Paşa!” diyor; kedi umursamıyor, kuyruğunu sallayıp yalanıyor.'],
      [N, 'Avukat gülümsemeden kravatını düzeltiyor. “Kayıt bozuldu,” diyor. “Keşfin geçerliliğini tartışırız.”']],
      ipucu: 'Bir kedi bir keşfi bozmaz. Ama bozulan kaydı nasıl düzelttiğin, avukatın elinde bir koz olur ya da olmaz.',
      choices: [
        { t: '“Baştan alıyoruz. Kayıt yeniden, saat de tutanağa.”', to: 'h1', set: 'kedi_bastan', guven: { nalan: +1 } },
        { t: '“Kediyi kayıtta bırakın. Ben sesini ayırırım.”', to: 'h1', set: 'kedi_ayir' },
        { t: 'Gülseren Hanım’a dön: “Kedileri bu akşam içeri alabilir misiniz?”', to: 'h1', set: 'kedi_iceri', guven: { gulseren: +1 } }] },

    h3p: { set: 'apartman', mood: 'gece', on: ['burak'], soru: 'Burak’a ne diyorsun?', lines: [
      [N, 'Komiserin arabası köşeyi dönerken Burak merdivenden iniyor, eşofmanının üstüne Ezgi’nin hırkasını geçirmiş. Elinde telefonu.'],
      ['burak', 'Akıllı priz uygulamam hâlâ açık. Makineleri söktüler ama prizler duruyor. Kazan dairesindeki eski prizi de ben bağlamıştım.'],
      ['burak', 'Az önce bir bildirim geldi. Kazan dairesinde biri bir şey taktı, iki dakika, sonra çıkardı. Gece yarısı.'],
      [N, 'Ezgi yukarıdan, kapının aralığından sesleniyor: “Burak, gel yat.” Burak duymuyor.'],
      [N, 'Ekranda küçük bir sıçrama var: yirmi üç elli sekiz. Sonra yine düz çizgi.']],
      ipucu: 'Burak’ın prizi bu binada kimsenin bilmediği bir göz. Açık kalırsa her şeyi görür.',
      choices: [
        { t: '“Uygulamayı kapatma. Bildirimleri bana da yönlendir.”', to: 'h3d', set: 'priz_acik', guven: { nalan: +1 } },
        { t: 'Ekranın görüntüsünü al, komisere yolla.', to: 'h3d', set: 'priz_nalan' },
        { t: '“Remzi Efendi’dir Burak. Yat uyu.”', to: 'h3d', set: 'priz_kapat' }] }
  }
};
