import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 10: "Gül Ağacına Dilek" (5 Mayıs, Hıdrellez, sezon finali)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman/safak, bahce/sihir (gül ağacı), kafe/gergin (son toplantı), kafe/kafe, apartman/gece, bahce/disko.
// KARAKTERLER: aras, deniz, ege, nermin, husnu, bayram, muammer, anne, defne, kamil.
// Büyük kararlar: k10_bayram / k10_nermin / k10_kimse (k3s: başvuruyu kim yaptı; Bayram Bey kendi anlatırsa k10_gercek),
//   k10_son_* (k8: yalnızca açılmış sonlar). Kapılar bu bölümde bayrağa çevrilir: gercek, bina_guclendir / bina_kayip,
//   aras_acik, deniz_acik, ege_acik, nermin_acik, cop_acik.
// Mini oyunlar: g10ara (gül ağacının dibi), g10kanit (Kâmil Bey’e gerçeği göster).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] },
  kamil: { ad: 'Kâmil Bey', renk: 0x3a4a3a, sac: 0xb8b4ac, ek: ['sapka', 'ceket', 'biyik'] }
};

const KARAR = {
  ege: [
    [N, 'Ege’yi tanıdığını ilk sabah söylemiştin.', 'k1_ege_soyle'],
    [N, 'Ege’ye Moda sahilinde bir saat vermiştin.', 'k2_ege_dinle'],
    [N, 'Ege’nin on iki mektubunu açmıştın.', 'k4_mektup_ac'],
    [N, 'Mektupları açmadan Ege’ye geri vermiştin.', 'k4_mektup_ege']],
  bina: [
    [N, 'Toplantıda “hayır” demiştin.', 'k2_oy_hayir'],
    [N, 'Mühre itirazı sen başlatmıştın.', 'k4_itiraz'],
    [N, 'İtiraz etmemiştin.', 'k4_itiraz_yok'],
    [N, 'Bütün sokağa bir kumbara açmıştın.', 'k9_kumbara'],
    [N, 'Defne’yi ikna etmiştin.', 'k9_defne_ikna']]
};

export const bolum10 = {
  start: 'k0',
  gorevler: [
    { id: 'p10_hidrellez', ad: 'Hıdrellez', alt: 'Son toplantı, bir gerçek, bir oy ve bir dilek.',
      adimlar: [{ id: 'agac', ad: 'Gül ağacının dibine bak' }, { id: 'kamil', ad: 'Kâmil Bey’e gerçeği göster' }, { id: 'dilek', ad: 'Bir dilek as' }], gerek: 2,
      odul: { guven: { nermin: +1 }, not: 'Nermin Hanım sana gülümsedi.' } }],
  onceki: [
    ['Bayram Bey’den gerçeği kendisinin anlatmasını istedin.', 'k9_bayram_anlatsin'],
    ['Bayram Bey’in sırrını saklamaya söz verdin.', 'k9_bayram_sir'],
    ['Defne dört oyunu güçlendirmeye verecek.', 'k9_defne_ikna'],
    ['Bütün sokak şirketin dairelerini almak için bir kumbaraya para atıyor.', 'k9_kumbara'],
    ['Şirketin oylarını Ege’ye bıraktın.', 'k9_ege_halletsin'],
    ['Mandalda üç kâğıt: “Yarın gece, gül ağacının altında.”']],
  nodes: {
    k0: { set: 'bahce', mood: 'sihir', soguk: true, lines: [
      [N, 'Gece yarısı. Bir gül ağacının dallarında kırmızı kurdeleler ve katlanmış kâğıtlar sallanıyor.'],
      [N, 'Ağacın dibinde biri toprağı eşeliyor. Sarı bir şey parlıyor.'],
      [N, 'Kâğıtlardan birinin üstünde senin el yazın var.'],
      [N, 'Dört saat önce bir binanın kaderi oylanıyordu.']],
      next: 'k1' },

    k1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 10 · Gül Ağacına Dilek', on: ['bayram'], lines: [
      [N, '5 Mayıs, sabah beş. Merdiven boşluğunda düdük sesi yok. Kapını açtığında Bayram Bey karşında; elinde pirinç düdüğü.'],
      ['bayram', 'Bugün çalamam. Nefesim yetmiyor. Sen çal, tayfa. Kırk yıldır bu bina sabah beşte uyanır.'],
      [N, 'Düdüğü avucuna bırakıyor. Kenarına kazınmış küçük bir çapa parmağının altında.'],
      [N, 'Merdivenin camından yokuş görünüyor. Erguvanlar açmış; fırının ışığı yanıyor, Saadet Hanım ilk tepsiyi çıkarıyor.']],
      ipucu: 'Bir kaptan düdüğünü sana verdi. Ne yaptığın, bu sabahın nasıl başlayacağını belirler.',
      choices: [
        { t: 'Düdüğü çal. Uzun ve kısa.', to: 'k2', set: 'sabah_bayram', guven: { nermin: +1 } },
        { t: '“Siz çalın. Ben tutarım.” Düdüğü dudaklarına götür.', to: 'k2', set: 'sabah_birlikte' }] },

    k2: { set: 'bahce', mood: 'sihir', on: ['husnu', 'anne'], lines: [
      [N, 'Düdüğün sesi yokuşa yayılıyor. Pencereler tek tek açılıyor; ikizler, Nermin Hanım, karşıda Aras.', 'sabah_bayram'],
      [N, 'Düdüğü birlikte tutuyorsunuz. Bayram Bey üflüyor; ses kısa ve titrek çıkıyor. Yine de yokuşta bir pencere açılıyor, sonra bir tane daha.', 'sabah_birlikte'],
      [N, 'İkindi vakti fırının yanındaki bahçede gül ağacının dibindesin. Hüsnü Efendi kurdeleleri düzeltiyor, annen bir sepet dolusu kâğıt kesiyor.'],
      ['husnu', 'Saniye Hanım’ın mandalı bu toprağın bir yerinde. Yerini hiç söylemedi; bulana sevinirdi.'],
      ['anne', 'Saniye’nin adına sen bir şey göm. Ben de bir şey gömeceğim; baban için değil. Kendim için.']],
      next: 'g10ara' },

    g10ara: { set: 'bahce', mood: 'sihir', lines: [
      [N, 'Ağacın dibi yumuşak toprak. Bir yerde Saniye Hanım’ın gömdüğü bir şey olmalı.']],
      ipucu: 'Bir bahçenin sırları çiçeklerin ve yolun kenarında saklanır.',
      oyun: { tur: 'ara', soru: 'Gül ağacının dibinde Saniye’nin gömdüğünü bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', t: 'Toprağın altında paslı bir teneke. İçinde sarı bir ahşap mandal; senin anahtarlığındakinin ikizi.' },
          { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', t: 'Kırmızı çiçeklerin dibinde katlanmış bir kâğıt. Saniye’nin yazısı: “Geri döndün. Biliyordum.”' },
          { yer: 'kapi', ad: 'Taş duvar', t: 'Taş duvarın demir halkasına kırmızı bir kurdele bağlanmış. Hüsnü Efendi’nin düğümü.' },
          { yer: 'yol', ad: 'Toprak yol', bos: true, t: 'Toprak yolun kenarından bir kedi çıkıyor. Paşa, diyete rağmen bir simit parçasıyla.' },
          { yer: 'sacak', ad: 'Ağaç', bos: true, t: 'Ağacın dalında bir kırlangıç yuvası. Boş, ama bekliyor.' }],
        sonucMetni: { tamam: 'Bir mandal, bir not, bir kurdele. Saniye seni burada da beklemiş.', eksik: 'Hüsnü Efendi “Toplantı” diyor. Elini topraktan çekiyorsun.' } },
      choices: [
        { t: 'Saniye’nin gömdüğünü buldun.', to: 'k2b', sonuc: 'tamam', set: 'emanet_kutu', adim: 'p10_hidrellez.agac' },
        { t: 'Ağacın dibine yaldızlı bir bardak gömdün.', to: 'k2b', set: 'emanet_bardak' }] },

    k2b: { set: 'bahce', mood: 'sihir', on: ['anne'], lines: [
      [N, 'İki sarı mandalı avucunda yan yana tutuyorsun. İkisi aynı ağaçtan oyulmuş; biri yıllarca ipteydi, biri toprakta.', 'emanet_kutu'],
      [N, 'Annen de toprağa bir şey gömüyor: babanın tek kelimelik son mektubu. “Geliyorum.” Üstünü kapatıp elini toprağa bastırıyor.'],
      [N, 'Toprağın kokusu ellerine siniyor. Bahçenin duvarında Paşa uyukluyor, kuyruğunun ucu bir sağa bir sola gidiyor.'],
      ['anne', 'Bu sefer ben gidiyorum. Bir yere değil; bu mektuptan.']],
      next: 'k3' },

    k3: { set: 'kafe', mood: 'gergin', on: ['nermin', 'ege', 'kamil', 'defne'], lines: [
      [N, 'Akşam sekiz. Telve’de son toplantı. Masalar birleştirilmiş; bu sefer bütün sandalyeler dolu. Bayram Bey kapının yanında, şapkası elinde.'],
      [N, 'Masanın ortasında Deniz’in demlediği çaydanlık, yanında annenin son tepsi böreği duruyor. İkizler bu sefer en ön sırada; ellerinde birer not defteri.'],
      [N, 'Kapının zili çalıyor. Yeşil fötr şapkalı, şapkasında küçük bir tüy olan yaşlı bir adam giriyor: Kâmil Bey. Almanya’dan gelmiş; yedi numaranın sahibi.'],
      ['kamil', 'Kiracım ne derse o. Ama önce bu binada biri gerçeği söylesin. Başvuruyu kim yaptı? Nermin Hanım dedi, inanmadım. Kırk yıldır tanırım onu; yalanı beceremez.'],
      [N, 'Herkes Nermin Hanım’a bakıyor. Nermin Hanım ise Bayram Bey’e.']],
      route: [['k9_bayram_anlatsin', 'k3b'], ['', 'k3s']] },

    k3b: { set: 'kafe', mood: 'gergin', on: ['bayram', 'nermin'], lines: [
      [N, 'Bayram Bey kapının yanından masanın başına yürüyor. Yavaş, ama dimdik. Şapkasını masaya koyuyor.'],
      ['bayram', 'Ben yaptım. Fırtına gecesi bodrum su aldı. Kolonda çatlak gördüm. Tebeşirle işaretledim. Sabah yedi kırkta belediyeye gittim. Elden. Bütün bina için.'],
      ['bayram', '1999’da Gölcük’te bir bina ayakta kalmadı. Karım içindeydi. Bu sefer söylemezsem bir daha kaptan olamazdım.'],
      ['bayram', 'Nermin benim için yalan söyledi. Ondan özür dilerim. Hepinizden.'],
      [N, 'Telve’de kimse kıpırdamıyor. Sonra Nermin Hanım kalkıp Bayram Bey’in şapkasını masadan alıyor ve başına geri koyuyor.']],
      ipucu: 'Bayram Bey gerçeği söyledi. Şimdi ona nasıl karşılık verdiğin, bu odanın ona nasıl bakacağını belirler.',
      choices: [
        { t: 'Kalk, Bayram Bey’in yanına geç.', to: 'k4r', set: ['k10_gercek', 'gercek'], adim: 'p10_hidrellez.kamil',
          buyuk: 'Bayram Bey gerçeği herkesin önünde söyledi; sen yanındaydın.' }] },

    k3s: { set: 'kafe', mood: 'gergin', on: ['kamil'], lines: [
      ['kamil', 'Kimse mi? O zaman siz söyleyin, kiracım. Bir bildiğiniz varsa.'],
      [N, 'Bayram Bey’in seyir defteri ceketinin iç cebinde. Bayram Bey kapının yanında, gözü yerde. Nermin Hanım’ın yalanı masada.'],
      [N, 'Bodrumdaki tebeşirli çatlak, başvuru formundaki “daire bir.” Bir de yaşlı bir kaptanın bankta söyledikleri.']],
      soru: 'Başvuruyu kim yaptı?',
      ipucu: 'Gerçeği söylersen bir kaptan bir yükten kurtulur, belki bir sözünü bozarsın. Yanlış kişiyi söylersen bir yalan masada kalır.',
      choices: [
        { t: '“Bayram Bey. Fırtına gecesi bodrumu gördü, sabah başvurdu.”', to: 'g10kanit', set: ['k10_bayram', 'gercek'], if: 'delil_seyir_defteri',
          buyuk: 'Başvuruyu Bayram Bey’in yaptığını herkesin önünde söyledin.' },
        { t: '“Bayram Bey. Bodrumun anahtarı ve formdaki daire numarası.”', to: 'g10kanit', set: ['k10_bayram', 'gercek'], if: 'delil_basvuru_no',
          buyuk: 'Başvuruyu Bayram Bey’in yaptığını herkesin önünde söyledin.' },
        { t: '“Nermin Hanım. Kendisi söyledi.”', to: 'k3n', set: 'k10_nermin', guven: { nermin: -2 },
          buyuk: 'Başvuruyu Nermin Hanım’ın yaptığını söyledin.' },
        { t: '“Bilmiyorum. Kimse bilmiyor.”', to: 'k3k', set: 'k10_kimse',
          buyuk: 'Başvuruyu kimin yaptığını söylemedin.' }] },

    g10kanit: { set: 'kafe', mood: 'gergin', on: ['kamil'], lines: [
      ['kamil', 'Kanıt? Ben bir Alman bürokrasisinde kırk yıl çalıştım. Bana bir kâğıt göster.']],
      ipucu: 'Kâmil Bey bir kâğıt istiyor. Senin elinde birden fazla var.',
      oyun: { tur: 'kanit', kim: 'kamil', soru: 'Kâmil Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'defter', delil: 'seyir_defteri', sonuc: 'dogru', tepki: 'Kâmil Bey defterin son sayfasını okuyor: “Yedi kırk. Belediye. Yapıldı.” Şapkasını çıkarıyor.' },
        { id: 'form', delil: 'basvuru_no', sonuc: 'dogru', tepki: 'Kâmil Bey formun kayan bandına bakıyor. “Daire bir” diyor. “Bayram.”' },
        { id: 'catlak', delil: 'catlak', sonuc: 'dogru', tepki: 'Kâmil Bey fotoğraftaki çapayı görüyor. “Bunu bir kaptan çizer” diyor.' },
        { id: 'mandal', ad: 'Sarı mandal', t: 'Anahtarlığındaki ahşap mandal.', sonuc: 'komik', tepki: 'Kâmil Bey mandala bakıyor. “Bu bir kanıt değil” diyor. “Ama güzel bir mandal.”' }],
        sonucMetni: { dogru: 'Kâmil Bey başını sallıyor. “Gerçek bu” diyor.', komik: 'Kâmil Bey mandalı geri veriyor. Bayram Bey ise kalkmış bile.' } },
      choices: [
        { t: 'Kâmil Bey’e gerçeği gösterdin.', to: 'k3g', sonuc: 'dogru', set: 'k10_kanit', adim: 'p10_hidrellez.kamil' },
        { t: 'Bayram Bey kendisi kalktı.', to: 'k3g', set: 'k10_kendi_kalkti' }] },

    k3g: { set: 'kafe', mood: 'gergin', on: ['bayram', 'nermin'], lines: [
      [N, 'Bayram Bey masanın başına yürüyor. Sana bakıyor; sözünü bozmuşsun, ama bakışında öfke yok.', 'k9_bayram_sir'],
      ['bayram', 'Doğru. Ben yaptım. Fırtına gecesi bodrum su aldı, kolonu gördüm, sabah yedi kırkta belediyeye gittim. Nermin benim için yalan söyledi.'],
      ['bayram', '1999’da bir bina ayakta kalmadı. Bu sefer söylemeliydim. Söyleyemedim; bu tayfa söyledi.'],
      [N, 'Nermin Hanım ayağa kalkıp Bayram Bey’in şapkasını masadan alıyor ve başına geri koyuyor. Kimse bir şey demiyor.']],
      next: 'k4r' },

    k3n: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram'], lines: [
      [N, 'Nermin Hanım başını kaldırıyor. Gözlüğünü çıkarmıyor. “Evet” diyor. “Ben.”'],
      [N, 'Kapının yanında Bayram Bey şapkasını iki eliyle sıkıyor. Bir şey diyecek oluyor; Nermin Hanım ona bir bakış atıyor ve Bayram Bey susuyor.'],
      ['kamil', 'Peki. Yalan bu masada kaldı. Ben de yalan bir masaya oy vermem. Oyum satıştan yana.']],
      next: 'k4r' },

    k3k: { set: 'kafe', mood: 'gergin', on: ['kamil'], lines: [
      ['kamil', 'Kimse bilmiyor. Bir binada kırk yıl kimse bir şey bilmiyor. Peki.'],
      [N, 'Bayram Bey kapının yanında şapkasını sıkıyor ve yere bakıyor. Nermin Hanım ona bakmıyor.'],
      ['kamil', 'Oyumu kiracıma bırakıyorum. Kiracım bir şey söylemedi. Ben de bir şey söylemeyeceğim. Çekimser.']],
      next: 'k4r' },

    k4r: { route: [['gercek', 'k4g'], ['k4_itiraz', 'k4g'], ['', 'k4y']] },

    k4g: { set: 'kafe', mood: 'kafe', on: ['ege', 'defne', 'deniz'], lines: [
      [N, 'Oylama. Ege güçlendirme projesini masaya açıyor; çelik kuşaklar, yeni kolonlar, pencerendeki makara olduğu gibi duruyor.'],
      [N, 'Defne elini kaldırıyor; şirketin dört oyu birden. “Güçlendirme” diyor. “Hesapsız.”', 'k9_defne_ikna'],
      [N, 'Deniz kumbarayı masaya koyuyor. Dolmuş. Sokak şirketin dairelerini taksitle alıyor; Defne başını sallıyor.', 'k9_kumbara'],
      [N, 'Ege şirketteki hissesinden vazgeçmiş; Defne bu yüzden dört oyu güçlendirmeye veriyor. İkisi birbirine bakmıyor ama biliyorlar.', 'k9_ege_halletsin'],
      [N, 'Kâmil Bey de elini kaldırıyor. “Gerçek söylendi” diyor. “Bina yaşasın.”', 'gercek'],
      [N, 'Kâmil Bey çekimser kalıyor. Ama itiraz sayesinde bilirkişinin süresi uzamış; belediye güçlendirmeyi kabul ediyor.', '!gercek'],
      [N, 'Telve’de alkış. Hüsnü Efendi tahmin defterine kocaman harflerle bir şey yazıyor: “Kalıyoruz.” İkizler sandalyelerin üstüne çıkıp alkışlıyor.']],
      ipucu: 'Bina yaşayacak. Şimdi bu gecenin geri kalanı senin.',
      choices: [
        { t: 'Deniz’in tezgâhına yaslan, bir kahve iste.', to: 'k5', set: ['bina_guclendir', 'cik_deniz'], guven: { deniz: +1 } },
        { t: 'Aras’ın yanına geç; sokağa çık.', to: 'k5', set: ['bina_guclendir', 'cik_aras'], guven: { aras: +1 } },
        { t: 'Ege’ye teşekkür et.', to: 'k5', set: ['bina_guclendir', 'cik_ege'], guven: { ege: +1 } }] },

    k4y: { set: 'kafe', mood: 'gergin', on: ['ege', 'nermin'], lines: [
      [N, 'Oylama dörde dört bitiyor. Kâmil Bey şapkasını çıkarıp dizine koyuyor; şapkanın tüyü titriyor, kendisi kıpırdamıyor. Belediye yasaya göre kararı kendisi verecek; riskli bir bina için karar hep aynıdır. Yıkım.'],
      ['ege', 'Yeniden yapım bizim kararımız olur. Ama yeni bina aynı bina olmaz. Ben bunu biliyorum, siz de.'],
      [N, 'Nermin Hanım Paşa’yı kucağına alıp kalkıyor. Kapıda duruyor ve bir şey söylemeden çıkıyor. Kırk bir yıl.'],
      [N, 'Telve’de kimse konuşmuyor. Deniz tahtayı silip tek bir kelime yazıyor: “Son.”']],
      ipucu: 'Bina gidiyor. Bu gece yine de bir dilek asılacak.',
      choices: [
        { t: 'Deniz’in yanında kal.', to: 'k5', set: ['bina_kayip', 'cik_deniz'], guven: { deniz: +1 } },
        { t: 'Aras’ın peşinden sokağa çık.', to: 'k5', set: ['bina_kayip', 'cik_aras'], guven: { aras: +1 } },
        { t: 'Ege’nin yanına git.', to: 'k5', set: ['bina_kayip', 'cik_ege'], guven: { ege: +1 } }] },

    k5: { set: 'bahce', mood: 'sihir', on: ['nermin', 'muammer', 'aras'], lines: [
      [N, 'Gece yarısına doğru gül ağacının altında bütün sokak toplanmış. Aras dedesinin piyanosunu bakımevinden Hüsnü Efendi’nin halatıyla getirmiş.', 'dugun_plan'],
      [N, 'Gece yarısına doğru gül ağacının altında bütün sokak toplanmış. Muammer Bey tekerlekli sandalyesinde, fötrü dizinde.', '!dugun_plan'],
      [N, 'Muammer Bey avucunda küçük bir yüzük tutuyor. Nermin Hanım karşısında duruyor.', '!k10_nermin'],
      [N, 'Nermin Hanım ağacın altına gelmemiş. Muammer Bey yüzüğü avucunda tutuyor ve bekliyor.', 'k10_nermin'],
      [N, 'Dallarda kâğıtlar sallanıyor. Senin dileğin hâlâ cebinde; boş. Kimin adını yazacağına karar vermedin.']],
      route: [['aras<=3', 'g_deniz'], ['k8_davet_aras', 'ga'], ['k6_yb_aras', 'ga'], ['', 'g_deniz']] },

    ga: { set: 'bahce', mood: 'sihir', on: ['aras'], lines: [
      [N, 'Aras yanına geliyor. Elinde bir nota kâğıdı: dört nota ve altında boş bir satır.'],
      ['aras', 'Bunu dala asacağım. Altına bir ad yazmam lazım. Sen yaz.']],
      ipucu: 'Aras bir satırı sana bıraktı.',
      choices: [
        { t: 'Kâğıdı al, cebine koy.', to: 'g_deniz', set: 'aras_acik' }] },

    g_deniz: { route: [['deniz<=3', 'g_ege'], ['k8_davet_deniz', 'gd'], ['k6_yb_deniz', 'gd'], ['', 'g_ege']] },

    gd: { set: 'bahce', mood: 'sihir', on: ['deniz'], lines: [
      [N, 'Deniz çentikli bakır cezveden iki fincan doldurmuş. Birini sana uzatıyor.'],
      ['deniz', 'Bir dilek yazdım. Göstermeyeceğim. Ama içinde sabah altı var.']],
      ipucu: 'Deniz bir fincan uzattı.',
      choices: [
        { t: 'Fincanı al.', to: 'g_ege', set: 'deniz_acik' }] },

    g_ege: { route: [['ege<=3', 'g_nermin'], ['k8_davet_ege', 'ge'], ['k6_yb_ege', 'ge'], ['k3_ege_git', 'ge'], ['', 'g_nermin']] },

    ge: { set: 'bahce', mood: 'sihir', on: ['ege'], lines: [
      [N, 'Ege ağacın gölgesinde duruyor. Elinde iki bilet; biri senin adına.'],
      ['ege', 'Sabah dörtte ilk motor. Soracağım şeyi biliyorsun. Dört yıl önce sormalıydım.']],
      ipucu: 'Ege iki bilet tutuyor.',
      choices: [
        { t: 'Biletlerden birine bak.', to: 'g_nermin', set: 'ege_acik' }] },

    g_nermin: { route: [['nermin<=3', 'g_cop'], ['k10_nermin', 'g_cop'], ['k7_zarf_nermin', 'gn'], ['k7_zarf_muammer', 'gn'], ['', 'g_cop']] },

    gn: { set: 'bahce', mood: 'sihir', on: ['nermin', 'muammer'], lines: [
      [N, 'Nermin Hanım sana dönüyor. Elinde altmış iki yıllık, pullu ama damgasız zarf.'],
      ['nermin', 'Bunu açıp okuyacağım. Yüksek sesle. Yanımda dur.']],
      ipucu: 'Nermin Hanım altmış bir yıl bekledi.',
      choices: [
        { t: 'Yanında dur.', to: 'g_cop', set: 'nermin_acik' }] },

    g_cop: { route: [['!k8_davet_yok', 'k8'], ['aras<=2', 'k8'], ['deniz<=2', 'k8'], ['', 'gc']] },

    gc: { set: 'bahce', mood: 'sihir', on: ['husnu'], lines: [
      [N, 'Hüsnü Efendi yanına sokulup fötr şapkasını düzeltiyor. Gözü Aras’la Deniz’de; ikisi ağacın iki yanında, birbirine bakmadan duruyor.'],
      ['husnu', 'Bu ikisi altı yaşından beri böyle. Biri bir şey yapmazsa ölünceye kadar böyle kalırlar.']],
      ipucu: 'Hüsnü Efendi bir şey ima ediyor.',
      choices: [
        { t: 'Cebinden iki boş kâğıt çıkar.', to: 'k8', set: 'cop_acik' }] },

    k8: { set: 'bahce', mood: 'sihir', soru: 'Gül ağacına kimin adını asacaksın?', adim: 'p10_hidrellez.dilek', lines: [
      [N, 'Gece yarısı. Herkes dileğini dala asıyor. Kurdeleler rüzgârda sallanıyor; yokuşun başında bir vapur düdüğü yankılanıyor.'],
      [N, 'Kâğıt elinde, kalem elinde. Bu sokağa sekiz ay önce kimseyi tanımadan gelmiştin.'],
      [N, 'Fırının önünde Saadet Hanım’la Hüsnü Efendi yan yana duruyor. Hüsnü Efendi’nin kravatı bu gece düzgün; kimse ona dokunmamış.']],
      ipucu: 'Bir yıl boyunca verdiğin her karar bu ağacın altında bir kapı açtı ya da kapattı.',
      choices: [
        { t: 'Kâğıda dört nota çiz, altına Aras’ın adını yaz.', to: 'ep_aras', if: 'aras_acik', set: 'k10_son_aras',
          buyuk: 'Dileğine Aras’ın adını yazdın.' },
        { t: '“Sabah altıda biri tahtayı yamuk yazsın.” Altına Deniz’in adını yaz.', to: 'ep_deniz', if: 'deniz_acik', set: 'k10_son_deniz',
          buyuk: 'Dileğine Deniz’in adını yazdın.' },
        { t: 'Kâğıdı katla, Ege’nin biletinin yanına koy.', to: 'ep_ege', if: 'ege_acik', set: 'k10_son_ege',
          buyuk: 'Ege’yle gitmeye karar verdin.' },
        { t: 'Kendi dileğini asma. Nermin Hanım’ın zarfını açmasını bekle.', to: 'ep_nermin', if: 'nermin_acik', set: 'k10_son_nermin',
          buyuk: 'Bu geceyi Nermin Hanım’la Muammer Bey’e bıraktın.' },
        { t: 'İki dilek yaz; birini Aras’a, birini Deniz’e. Hüsnü Efendi’ye ver.', to: 'ep_copcatan', if: 'cop_acik', set: 'k10_son_copcatan',
          buyuk: 'Çöpçatanlık yaptın.' },
        { t: 'Kâğıdı dala as. Üstüne yalnızca “Leylak” yaz.', to: 'ep_lobi', if: 'bina_kayip', set: 'k10_son_lobi',
          buyuk: 'Dileğine bir binanın adını yazdın.' },
        { t: 'Kâğıda kimsenin adını yazma. Yalnızca “Buradasın.”', to: 'ep_kendin', set: 'k10_son_kendin',
          buyuk: 'Dileğine kimsenin adını yazmadın.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_aras: { set: 'bahce', mood: 'sihir', on: ['aras'], lines: [
      [N, 'Aras kâğıdı senin elinden alıp dala asıyor. Elleri titremiyor.'],
      [N, 'İlk gece eski notu ipe takmıştın.', 'k1_not_eski'],
      [N, 'İlk gece ona yeni bir not yollamıştın.', 'k1_not_yeni'],
      [N, 'Şarkının sonunu ona sen göndermiştin. Sinemada ilk kez bitti.', 'k3_nota_ver'],
      [N, 'Şarkıyı satmamasını söylemiştin. Şarkı ikinizin kaldı.', 'k5_sarki_tut'],
      [N, 'Yılbaşı gece yarısında yanındaydın.', 'k6_yb_aras'],
      [N, 'On dört şubatta bakımevinde onu dinlemiştin.', 'k8_davet_aras'],
      [N, 'Piyanodaki zarfı açıp şarkının tamamını çaldırmıştın.', 'k7_zarf_acik']],
      next: 'p_aras' },

    ep_deniz: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Deniz dileğini okuyor ve fincanını seninkine vuruyor.'],
      [N, 'İlk sabah tahtasını sen yazmıştın; R’yi yamuk yapmıştın.', 'tabela_sende'],
      [N, 'Kasımda ondan kalmasını istemiştin.', 'k5_deniz_kal'],
      [N, 'Gece vapurunda onu durdurmuştun.', 'k7_deniz_dur'],
      [N, 'Gece vapuruna onunla binmiştin.', 'k7_deniz_vapur'],
      [N, 'Yılbaşı gece yarısında tezgâhın arkasındaydın.', 'k6_yb_deniz'],
      [N, 'On dört şubatta çatıda onunla oturmuştun.', 'k8_davet_deniz'],
      [N, 'Teneke kutuyu ilk gece kapatmıştın.', 'k1_kutu_kapali']],
      next: 'p_deniz' },

    ep_ege: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Ege biletlerden birini sana uzatıyor. Sabah dört.'],
      ...KARAR.ege,
      [N, 'Konser yerine onunla son vapura binmiştin.', 'k3_ege_git'],
      [N, 'Yılbaşı gece yarısında çizimi göğsüne bastırmıştın.', 'k6_yb_ege'],
      [N, 'On dört şubatta iki numarada makarnasını yemiştin.', 'k8_davet_ege']],
      next: 'p_ege' },

    ep_nermin: { set: 'bahce', mood: 'sihir', on: ['nermin', 'muammer'], lines: [
      [N, 'Nermin Hanım zarfı açıyor. Muammer Bey piyanonun başında bekliyor.'],
      [N, 'Piyanodaki zarfı Nermin Hanım’a sen götürmüştün.', 'k7_zarf_nermin'],
      [N, 'Zarfın Muammer Bey’e gitmesini sen istemiştin.', 'k7_zarf_muammer'],
      [N, 'Vekâlet dosyasını kimseye göstermemiştin.', 'k6_vekalet_sakla'],
      [N, 'Muammer Bey’e Hıdrellez için söz vermiştin.', 'soz_muammer'],
      [N, 'Düğünün hazırlığını sen yapmıştın.', 'dugun_plan'],
      [N, 'Bayram Bey’in defterini Nermin Hanım’a götürmüştün.', 'k8_defter_nermin'],
      [N, 'İlk sabah kurallarını ezberlemiştin.', 'p1_nermin_kural']],
      next: 'p_nermin' },

    ep_copcatan: { set: 'bahce', mood: 'disko', on: ['husnu'], lines: [
      [N, 'Hüsnü Efendi iki kâğıdı alıp fötrünün içinde karıştırıyor.'],
      [N, 'On dört şubatta üç davete de gitmemiş, onun çayına gelmiştin.', 'k8_davet_yok'],
      [N, 'İlk akşam sepeti Hüsnü Efendi’nin merdiveniyle kurtarmıştın.', 'sepet_merdiven'],
      [N, 'Deniz’e Aras’a zarfını vermesini söylemiştin.', 'p2_zarf_ver'],
      [N, 'Erguvan gecesi ikisine de haklı demiştin.', 'kavga_aras'],
      [N, 'Şarkının sonunu Aras’a göndermiştin.', 'k3_nota_ver'],
      [N, 'Deniz’in kavanozunun başında bütün gün durmuştun.', 'kafe_kampanya']],
      next: 'p_copcatan' },

    ep_lobi: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Kâğıt dalda sallanıyor. Üstünde bir binanın adı.'],
      ...KARAR.bina,
      [N, 'Başvuruyu Nermin Hanım’ın yaptığını söylemiştin.', 'k10_nermin'],
      [N, 'Başvuruyu kimin yaptığını söylememiştin.', 'k10_kimse'],
      [N, 'Bayram Bey’in sırrını saklamaya söz vermiştin; tuttun.', 'k9_bayram_sir']],
      next: 'p_lobi' },

    ep_kendin: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Kâğıdı dala asıyorsun. “Buradasın.” Başka bir şey yazmıyorsun.'],
      ...KARAR.ege, ...KARAR.bina,
      [N, 'Bayram Bey’in yanında durmuştun. Bina bu yüzden yaşıyor.', 'gercek']],
      next: 'p_kendin' },

    ...sonlar
  }
};
