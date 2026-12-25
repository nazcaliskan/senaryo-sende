import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Biz de Riskliyiz · Bölüm 10: "Temel Atma" (sezon finali). Sonlar sonlar.js'te, bu dosya nodes'a yayar.
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: sokak, apartman, resmi_daire.
// Büyük kararlar:
//   k10_baran_git (if k6_izmir_git, baran>=4) / k10_baran_kal / k10_baran_sonra   Kaldırımda Baran'a cevap
//   k10_son_*                                                                   Noterde son kalem (yalnızca açılmış sonlar)
// Son seçim (z4 / z3 / z0, komsu'ya göre) yalnızca açılmış sonlar arasından:
//   e_net (yol_sozlesme, komsu>=3) · e_bostan (k8_yol_koop, komsu>=3) · e_oybirligi (k9_aday_ol, komsu>=4)
//   e_donus (k10_baran_git) · e_makine (abla_kapi: pay_bizde ve tulay>=4) · e_ruhsat (ruhsat_kapi) · e_anahtar (her zaman).
// Not: bilet ve kapi gizli sayaçlardır (iliskiler'de yok, ekranda görünmez); yol testi bu iki bölüm-içi kararı
// aynı güven durumundaki öbür yollarla birleştirmesin diye.
// Mini oyunlar: g10ara boş binada son tur (ara) · j6 süreli karar (nikâh şahidi).

export const cast = {};

const zSatirlar = [
  [N, 'Noter Bey kalemi masanın ortasına koyuyor. Önünde iki dosya var; biri Versiyon beş, öbürü İpek’in yazdığı.'],
  [N, 'Teyze iki tapusunu dosyaların arasına bırakıyor. “İkisi de bu çocuğun önerisine” diyor. Bütün masa sana dönüyor.'],
  [N, 'Baran kapının yanında duruyor; cebinden iki bilet görünüyor.', 'k10_baran_git'],
  [N, 'Ablan masanın ucunda, dizinde annenin dantel örtüsü.', 'abla_kapi'],
  [N, 'Cebinde Tuncay Bey’in kâğıdı duruyor. Ağırlığını hissediyorsun.', 'ruhsat_kapi'],
  [N, 'Kalemi alıyorsun. Nereye imza atacaksın?']];
const zIpucu = 'Hangi kapıların açık olduğunu bu sabah değil, bütün sezon boyunca verdiğin kararlar belirledi.';
const zSecenek = (komsu3, komsu4) => [
  ...(komsu3 ? [{ t: 'İpek’in dosyasını imzala: net doksan bir, teminat, ceza, süre yıkımdan.', to: 'x_net', set: 'k10_son_net', if: 'yol_sozlesme',
    buyuk: 'Şartlı sözleşmeyi imzaladın. Bina bir oda kaybetmeden yeniden yükselecek.' }] : []),
  ...(komsu3 ? [{ t: 'Kooperatif sözleşmesini imzala. İlk maddesi: “Bahçede dut kalacak.”', to: 'x_bostan', set: 'k10_son_bostan', if: 'k8_yol_koop',
    buyuk: 'Bina kendi binasını yapacak. İlk imza senin.' }] : []),
  ...(komsu4 ? [{ t: 'İmzala, sonra kalemi Necati Bey’e değil, deftere uzat: “Yönetim kurulu toplanıyor.”', to: 'x_oybirligi', set: 'k10_son_oybirligi', if: 'k9_aday_ol',
    buyuk: 'Yeni binanın ilk yöneticisi olarak ilk imzanı attın.' }] : []),
  { t: 'İmzala, kalemi İpek’e bırak. Baran’ın elinden bir bilet al.', to: 'x_donus', set: 'k10_son_donus', if: 'k10_baran_git',
    buyuk: 'İmzanı attın ve Baran’la gittin. Dönüşün açık.' },
  { t: 'Kalemi ablana uzat. “Önce sen, sonra ben. İki isim.”', to: 'x_makine', set: 'k10_son_makine', if: 'abla_kapi',
    buyuk: 'Annenin evini ablanla birlikte taşıdın. Kapıda iki isim olacak.' },
  { t: 'Versiyon beşi olduğu gibi imzala. Yoruldun.', to: 'x_ruhsat', set: 'k10_son_ruhsat', if: 'ruhsat_kapi',
    buyuk: 'Versiyon beşi olduğu gibi imzaladın.' },
  { t: 'Kalemi bırak. Hisseni sat, anahtarı Necati Bey’e ver.', to: 'x_anahtar', set: 'k10_son_anahtar',
    buyuk: 'Anahtarı teslim ettin. Bina sensiz yükselecek.' }];
const zDugum = (k3, k4) => ({ set: 'resmi_daire', mood: 'resmi_daire', on: ['hayriye', 'necati', 'gulsen', 'haldun'], lines: zSatirlar, ipucu: zIpucu, choices: zSecenek(k3, k4) });

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Tuncay Bey son gece yedi zarf getirdi. Hepsini ona geri verdin.', 'k9_zarf_ret'],
    ['Tuncay Bey son gece yedi zarf getirdi. Herkesi kendi zarfıyla baş başa bıraktın.', 'k9_zarf_serbest'],
    ['Tuncay Bey son gece yedi zarf getirdi. Seninkini aldın.', 'k9_zarf_al'],
    ['Yeni binanın yöneticiliğine aday oldun.', 'k9_aday_ol'],
    ['Yöneticiliğe Gülşen’i önerdin.', 'k9_aday_gulsen'],
    ['Necati Bey yönetici kalacak; defteri herkesin önünde açık.', 'k9_aday_necati']],
  gorevler: [
    { id: 'd10_temel', ad: 'Temel atma', alt: 'Kamyonlar kapıda, noter öğlen. Bu sabah her şey bir kalemde bitiyor.',
      adimlar: [{ id: 'kaldirim', ad: 'Kaldırımda ilk sözü söyle' }, { id: 'tur', ad: 'Boş binada son tur' }, { id: 'noter', ad: 'Noter masasına otur' }], gerek: 2,
      odul: { guven: { komsu: +1 }, not: 'Bütün bina seninle.' } }],
  nodes: {
    g10soguk: { set: 'resmi_daire', mood: 'resmi_daire', soguk: true, lines: [
      [N, 'Bir noterlik odasında uzun bir masa. Masanın başına biri tahta bir tabure koymuş; noter bile itiraz etmemiş.'],
      [N, 'Masada iki dosya, bir kalem, bir de üstüne kurşun kalemle “Biz de riskliyiz” yazılmış bir belediye kâğıdı var.'],
      [N, 'Kalem birinin parmaklarının arasında dönüyor. Daha imza atılmadı.']],
      next: 'j0' },

    j0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 10 · Temel Atma', on: ['tuncay', 'baran', 'hayriye'], lines: [
      [N, 'Sabah sekiz. Kaldırımda iki kamyon, siyah bir araba ve Haldun’un taksisi var. Nilüfer Apartmanı’nın önünde yedi dairenin insanları yan yana duruyor.'],
      [N, 'İpek bir taksiden iniyor; yanında kasketli, elinde termos olan bir adam var. Ayaz Bey.', 'k8_yol_ayaz'],
      [N, 'İpek bir taksiden iniyor; yanında Serkan, kooperatifin dosyası koltuğunun altında. Eksik belge tamamlanmış.', 'k8_yol_koop'],
      [N, 'İpek bir taksiden iniyor; elinde Versiyon altı, imzasız. Tuncay Bey’in kırk sekiz saati çoktan doldu.', 'k8_yol_tuncay'],
      [N, 'Zarfların yedisi de Tuncay Bey’in dosyasında, açılmamış.', 'k9_zarf_ret'],
      [N, 'Sabah iki zarf eksik çıktı. Kimin aldığını kimse sormuyor.', 'k9_zarf_serbest'],
      [N, 'Beş numaranın zarfı cebinde. Tuncay Bey bunu biliyor; sana bakıp başını sallıyor.', 'k9_zarf_al'],
      ['tuncay', 'Bugün imza ya da hiç. Kamyonlar saat başı para.'],
      [N, 'Herkes bir an sana bakıyor. İlk sözü kimin söyleyeceği belli.']],
      ipucu: 'Kaldırımda ilk cümle senden çıkacak. O cümle, günün kimin günü olacağını belirler.',
      choices: [
        { t: '“Kamyonlar beklesin. Önce noter, sonra taşınma.”', to: 'j1', set: 'kaldirim_noter', guven: { komsu: +1 }, adim: 'd10_temel.kaldirim' },
        { t: '“Taşınalım. Kâğıtları öğlen hallederiz.”', to: 'j1', set: 'kaldirim_tasin', adim: 'd10_temel.kaldirim' },
        { t: 'Bir şey söyleme. Baran’a bak.', to: 'j1', set: 'kaldirim_baran', guven: { baran: +1 }, adim: 'd10_temel.kaldirim' }] },

    j1: { set: 'sokak', mood: 'safak', on: ['tuncay', 'baran'], lines: [
      [N, 'Kamyoncular sigara yakıp kaldırıma oturuyor. Necati Bey defterine “Taşınma: öğleden sonra” yazıyor.', 'kaldirim_noter'],
      [N, 'Haldun ilk koliyi omzuna alıyor. Gülşen arkasından bağırıyor: “Önce benim aynam!”', 'kaldirim_tasin'],
      [N, 'Baran bakışını yakalıyor, bir adım öne çıkıyor. Babasına dönüyor.', 'kaldirim_baran'],
      ['baran', 'Baba.'],
      [N, 'Tuncay Bey bu kelimeyi on yıldır yüz yüze duymamış. Yüzü bir an çocuklaşıyor.'],
      ['baran', 'Melek Teyzemin binasını bitireceğiz. Seninle. Ama bu binaya karışma.', 'k8_baba_konus'],
      ['baran', 'Fotoğrafı aldım. Annemin yazısını da. Bu bana yeter. Sen kendi binanı kurtar.', 'k8_baba_birak'],
      ['tuncay', 'Bir bina yapıyorum sanıyordum. Bir borç yapıyormuşum. Annenin yazısını on yıl sakladım, biliyor musun? Kıskandım.']],
      ipucu: 'Bir baba ile bir oğul kaldırımda. Senin yapacağın küçük bir şey, aralarındaki mesafeyi değiştirebilir.',
      choices: [
        { t: 'Baran’ın sırtına elini koy, hafifçe babasına doğru it.', to: 'j2', set: 'baba_sar', guven: { baran: +1 } },
        { t: 'Baran’ın yanına geç. Ne derse yanında ol.', to: 'j2', set: 'baba_mesafe', guven: { baran: +1 } },
        { t: '“Tuncay Bey, Ayaz Bey’le konuşun. Siz de bir şey kurtarın.”', to: 'j2', set: 'baba_is', guven: { komsu: +1 } }] },

    j2: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Baran bir adım daha atıyor. Tuncay Bey oğluna sarılıyor; Baran kollarını hemen kaldırmıyor, sonra kaldırıyor.', 'baba_sar'],
      [N, 'Baran sana bakıp başını sallıyor. Tuncay Bey de sallıyor. İkisi arasındaki iki adım bugün iki adım kalıyor, ama kimse geri çekilmiyor.', 'baba_mesafe'],
      [N, 'Tuncay Bey kaldırımın kenarına çekilip Ayaz Bey’le konuşmaya başlıyor. Sesini alçaltıyor; ilk kez birinden bir şey rica ediyor.', 'baba_is'],
      [N, 'Hayriye Teyze kolundan tutuyor. “Gel” diyor. “Son bir kez yukarı çıkalım. Kimse yokken.”'],
      [N, 'Bina boş. Merdivenin üçüncü basamağındaki oyuk, girişteki belediye kâğıdı, 4 numaranın önündeki çatlak; hepsi yerinde.']],
      next: 'g10ara' },

    g10ara: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Teyze taburesini sahanlığa koyup oturuyor. “Sen dolaş” diyor. “Ben buradan bakarım.”']],
      ipucu: 'Bir bina boşalınca insanlar arkalarında küçük işaretler bırakır. Şömine, pervaz, kabartma.',
      oyun: { tur: 'ara', soru: 'Boş binada son tur.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin önünde lacivert ceket katlanmış; iki kolu da takılmış. Yakasında iğneli bir not: “Tuncay’a. Ölçün artık doğru. H.”' },
          { yer: 'pencere', ad: 'Pervaz', t: 'Pervazda kurşun kalemle bir boy çizgisi ve bir yazı: “Emre, 12 yaş.” 6 numaranın eski sahiplerinin torunu.' },
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının ağzına bir kâğıt sıkıştırılmış, Gülşen’in yazısıyla: “Kaya. Yakında.”' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halı kenara itilmiş. Altındaki zemin daha koyu kalmış.' },
          { yer: 'fincan', ad: 'Şöminedeki mumlar', bos: true, t: 'Şöminedeki mumların arasında unutulmuş bir çay fincanı. Dibinde kurumuş bir yaprak.' }],
        sonucMetni: { tamam: 'Ceketi koluna alıyorsun, notu cebine koyuyorsun. Teyze merdivenden sesleniyor: “Son kapı kaldı.”', eksik: 'Teyze merdivenden sesleniyor: “Son kapı kaldı. Çabuk.”' } },
      choices: [
        { t: 'Boş binada son turu attın.', to: 'j3', sonuc: 'tamam', set: 'g10_tur', adim: 'd10_temel.tur' },
        { t: 'Teyzenin yanına döndün.', to: 'j3', set: 'g10_tur_yarim' }] },

    j3: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Merdivenin başında teyzeyle duruyorsunuz. Üç kapı var: annenin kapısı, teyzenin kapısı, çatı katının kapısı.'],
      ['hayriye', 'Ben her sabah kapıda dururdum. Kim geçti, kim gitmedi, bilirdim. Bugün kapıda durmayacağım.'],
      [N, 'Elinde annenin takvimi var. Arkasındaki yazı hâlâ orada: “Komşular aile değildir. Ama bazen olur.”', 'esya_takvim'],
      [N, 'Elinde annenin çaydanlığı var. Bezi düzgün, çiçeği dışarıda.', 'esya_caydanlik'],
      [N, 'Cebinde annenin gözlüğü var. Kılıfı ılık.', 'esya_gozluk'],
      ['hayriye', 'Hangisini son kez kapatacaksın?']],
      ipucu: 'Son kapı. Hangisini kapattığın, bu binadan aklında ne kalacağını belirler.',
      choices: [
        { t: 'Annenin kapısını kapat.', to: 'j4', set: 'kapi_anne', guven: { tulay: +1 } },
        { t: 'Teyzenin kapısını kapat, sonra teyzenin elini tut.', to: 'j4', set: 'kapi_teyze', guven: { komsu: +1 } },
        { t: 'Çatı katının kapısını kapat.', to: 'j4', set: 'kapi_cati', guven: { baran: +1 } }] },

    j4: { set: 'sokak', mood: 'safak', on: ['baran'], lines: [
      [N, 'Kapı kapanıyor. Anahtar kilitte bir kez dönüyor, sonra yine açılıyor; kilit eski.', 'kapi_anne'],
      [N, 'Teyze elini sıkıyor. “Annen de böyle tutardı” diyor. “Biraz fazla sıkı.”', 'kapi_teyze'],
      [N, 'Çatı katının kapısında bir çivi kalmış. Baran’ın önlüğünü astığı çivi.', 'kapi_cati'],
      [N, 'Kaldırıma indiğinde Baran seni bekliyor. Tuncay Bey arabasının yanında, telefonla konuşuyor.'],
      ['baran', 'Pazartesi trenim var. İki bilet: biri benim, biri açık. Bir hafta da olur, bir yıl da. Sen istersen.', 'k6_izmir_git'],
      ['baran', 'Ben kalıyorum. Ama bu binanın mühendisi mi olayım, Melek Teyzemin binasının mı, ikisi birden mi? Sen ne dersen.', 'k6_izmir_kal'],
      [N, 'Elini cebine sokuyor, sonra çıkarıyor. Bekliyor.']],
      route: [['baran>=4', 'j4a'], ['', 'j4b']] },

    j4a: { set: 'sokak', mood: 'safak', on: ['baran'], lines: [
      [N, 'Merdivende geçen iki yıl, poğaça poşetleri, karanlıkta bir mum. Baran bunların hepsini hatırlıyor; yüzünden belli.']],
      ipucu: 'Baran bir soru sordu. Bu cevap, bundan sonra hangi şehirde uyanacağını belirleyebilir.',
      choices: [
        { t: 'Açık bileti al. “Bir hafta değil. Gidelim.”', to: 'j5', set: 'k10_baran_git', if: 'k6_izmir_git', guven: { baran: +1, bilet: +1 },
          buyuk: 'Baran’la gitmeye karar verdin. Dönüşün açık.' },
        { t: '“Burada kal Baran. Bu binayı birlikte yapalım.”', to: 'j5', set: 'k10_baran_kal',
          buyuk: 'Baran’dan burada, seninle kalmasını istedin.' },
        { t: '“Önce imza. Sonra konuşuruz.”', to: 'j5', set: 'k10_baran_sonra', guven: { baran: -1 },
          buyuk: 'Baran’ın sorusunu imzadan sonraya bıraktın.' }] },

    j4b: { set: 'sokak', mood: 'safak', on: ['baran'], lines: [
      [N, 'Baran gülümsüyor ama gözleri seninkinden kaçıyor. Aranızda hâlâ söylenmemiş bir şey var.']],
      ipucu: 'Baran bir soru sordu. Aranızdaki mesafe kısa değil; ama cevap yine senin.',
      choices: [
        { t: '“Burada kal Baran. Bu binayı birlikte yapalım.”', to: 'j5', set: 'k10_baran_kal',
          buyuk: 'Baran’dan burada kalmasını istedin.' },
        { t: '“Önce imza. Sonra konuşuruz.”', to: 'j5', set: 'k10_baran_sonra', guven: { baran: -1 },
          buyuk: 'Baran’ın sorusunu imzadan sonraya bıraktın.' }] },

    j5: { set: 'sokak', mood: 'safak', on: ['tulay'], lines: [
      [N, 'Baran bileti avucuna bırakıyor. “Pazartesi” diyor. “Yedi kırk. Geç kalırsan beklerim.”', 'k10_baran_git'],
      [N, 'Baran başını sallıyor. “Kalırım” diyor. “Mühendis olarak. Yarım bıraktığım okulu da bitiririm.”', 'k10_baran_kal'],
      [N, 'Baran gülüyor. “İmza” diyor. “Senin işin hep imza.” Ama elini bırakmıyor.', 'k10_baran_sonra'],
      [N, 'Ablan bir taksiden iniyor, elinde koli. Dikiş makinesi arabada, dantel örtüsüyle.'],
      ['tulay', 'Noterle işim yok aslında. Ama öğlen geleceğim. Sen ne imzalarsan, ben de yanında olacağım.'],
      ['tulay', 'Bir şey soracağım. Gülme. Yeni binada kapıda benim adım da yazsın mı?', 'pay_bizde'],
      ['tulay', 'Payımı sattım. Yeni binada bir kapım yok. Ama senin kapın var, biliyorum.', 'k6_tulay_sat']],
      route: [['tulay>=4', 'j5a'], ['', 'j5b']] },

    j5a: { set: 'sokak', mood: 'safak', on: ['tulay'], lines: [
      [N, 'Ablan cevabını bekliyor. Kolinin köşesini sıkıyor; parmak boğumları beyazlamış.']],
      ipucu: 'Ablan bir isim istiyor. Ona yer açarsan bu ev ikinizin olur.',
      choices: [
        { t: '“Yazsın abla. İki isim. Seninki önce.”', to: 'j6', set: 'abla_kapi', if: 'pay_bizde', guven: { tulay: +1, kapi: +1 } },
        { t: '“Benim kapım senin kapın abla. Her zaman.”', to: 'j6', set: 'abla_misafir' },
        { t: '“Önce bir imzalayalım abla.”', to: 'j6', set: 'abla_sonra', guven: { tulay: -1 } }] },

    j5b: { set: 'sokak', mood: 'safak', on: ['tulay'], lines: [
      [N, 'Ablan sorusunu sorup yine koliye dönüyor. Sanki cevabı duymaktan korkuyor.']],
      ipucu: 'Ablan bir şey bekliyor. Ama aranızdaki güven henüz bir kapıya isim yazacak kadar değil.',
      choices: [
        { t: '“Benim kapım senin kapın abla. Her zaman.”', to: 'j6', set: 'abla_misafir' },
        { t: '“Önce bir imzalayalım abla.”', to: 'j6', set: 'abla_sonra', guven: { tulay: -1 } }] },

    j6: { set: 'resmi_daire', mood: 'resmi_daire', on: ['gulsen', 'haldun', 'hayriye', 'ipek'], lines: [
      [N, 'Ablan kolinin üstüne kalemle iki isim yazıyor, alt alta. Gülüyor; bu sefer ağlamadan.', 'abla_kapi'],
      [N, 'Ablan sana sarılıyor, koliyle birlikte. Koli ezilmiyor; makine sağlam.', 'abla_misafir'],
      [N, 'Ablan başını sallıyor. “Önce imza” diyor. “Hep önce imza. Annemiz gibi.”', 'abla_sonra'],
      [N, 'Öğlen. Şişli On Dördüncü Noterliği. Bütün bina bir odada; teyze taburesini masanın başına koyuyor, Noter Bey bir şey demiyor.'],
      [N, 'İpek dosyaları masaya diziyor. Gülşen’in saçı bembeyaz, Haldun’un bıyığı bu sabah tamamen kesilmiş.'],
      ['gulsen', 'Noter Bey, bir şey daha soracağız. Nikâh niyeti de tasdik ediyor musunuz? Yeniden evleneceğiz. Bir şahit lazım.'],
      [N, 'Noter Bey gözlüğünü çıkarıp siliyor. “Ediyorum” diyor. “Ama şahit hemen lazım.”'],
      ['haldun', 'Sen ol. Başka kimse olmaz.']],
      sure: 8,
      ipucu: 'Gülşen ile Haldun ikinci kez başlıyor. Şahitlik etmek de bir söz vermek.',
      choices: [
        { t: 'Kalemi al, şahit satırını imzala.', to: 'j7', set: 'nikah_sahit', guven: { komsu: +1 }, adim: 'd10_temel.noter' },
        { t: '“Kavga etmeyeceğinize söz verirseniz.”', to: 'j7', set: 'nikah_espri', guven: { komsu: +1 }, adim: 'd10_temel.noter' },
        { t: '“Önce binanın imzası, sonra sizin.”', to: 'j7', set: 'nikah_sonra', varsayilan: true, adim: 'd10_temel.noter' }] },

    j7: { set: 'resmi_daire', mood: 'resmi_daire', on: ['gulsen', 'haldun', 'hayriye', 'necati'], lines: [
      [N, 'İmzanı atıyorsun. Gülşen sana sarılıyor, Haldun ikinize birden. Noter Bey mührü basıyor.', 'nikah_sahit'],
      [N, 'Gülşen “Söz” diyor, Haldun “Söz” diyor; ikisi aynı anda “Ama dokuzda değil” diye ekliyor. Herkes gülüyor.', 'nikah_espri'],
      [N, 'Gülşen gözlerini deviriyor ama gülüyor. “Tamam, tamam” diyor. “Önce bina.”', 'nikah_sonra'],
      [N, 'Necati Bey kırmızı defteri açıyor, yeni bir sayfaya tarihi yazıyor.'],
      [N, 'Masanın etrafında herkes yerini alıyor. Teyze iki tapusunu çantasından çıkarıyor.']],
      route: [['komsu>=4', 'z4'], ['komsu>=3', 'z3'], ['', 'z0']] },

    z4: zDugum(true, true),
    z3: zDugum(true, false),
    z0: zDugum(false, false),

    x_net: { set: 'apartman', mood: 'safak', on: ['baran', 'hayriye'], lines: [
      [N, 'İlk toplantıda niyet kâğıdını imzasız geri vermiştin. Bugün imzaladığın kâğıtta her şey yazılı.', 'k1_niyet_ret'],
      [N, 'İlk toplantıda niyet kâğıdını imzalamıştın. Bugünkü imzan o günkünü siliyor.', 'k1_niyet_imza'],
      [N, 'Bahçede şartları senin ağzından duymuşlardı: teminat, ceza, net metrekare. Hepsi yedinci ve on dördüncü maddede.', 'k5_fikir_sart'],
      [N, 'Bahçede kooperatif demiştin. Bina şartlı sözleşmeyi seçti, ama kooperatif fikri sayesinde pazarlık güçlendi.', 'k5_fikir_koop'],
      [N, 'Ayaz Yapı’yı seçmiştiniz. Ayaz Bey imzadan sonra termosunu ilk kez birine uzatıyor: sana.', 'k8_yol_ayaz'],
      [N, 'Tuncay Bey’e bir şans daha vermiştiniz. Ayaz’la ortaklığı son anda imzalandı; Tuncay Bey kenarda, kendi kalemiyle.', 'k8_yol_tuncay'],
      [N, 'Tuncay Bey’in kapıdaki teklifini geri çevirmiştin. Güneye bakan daire kurayla birine çıkacak.', 'k4_rusvet_ret'],
      [N, 'Kapıdaki kaydı hiç kullanmadın. Telefonunda duruyor; artık gerek yok.', 'k4_rusvet_kayit'],
      [N, 'Kapıdaki kâğıdı almıştın. Bugün onu herkesin önünde yırtıp çöpe atıyorsun.', 'k4_rusvet_kabul'],
      [N, 'Baran kalemi senden alıyor, imzanın altına küçük bir merdiven çiziyor. Yedi basamak.']],
      next: 'e_net' },

    x_bostan: { set: 'bahce', mood: 'bahce', on: ['hayriye', 'baran'], lines: [
      [N, 'Kooperatif kelimesini bahçede ilk sen söylemiştin. Teyze bugün o kelimeye bir isim veriyor: Bostan.'],
      [N, 'Doğan Bey dairesini kooperatife bırakmıştı. Bina kendi dairesini ilk o gün almıştı.', 'k7_dogan_koop'],
      [N, 'Doğan Bey dairesini satmamıştı. Kooperatifin ilk üyesi o; büyük harfle imza atıyor.', 'k7_dogan_kal'],
      [N, 'Doğan Bey dairesini Tuncer Yapı’ya satmıştı. Kooperatif o daireyi de geri alıyor, taksitle.', 'k7_dogan_sat'],
      [N, 'Necati Bey protokolü yırtmıştı. Parçaları defterin arasında; kooperatifin ilk sayfasına yapıştırıyor.', 'k7_protokol_yirt'],
      [N, 'Dükkân binanın olmuştu. Kirası kooperatifin ilk geliri.', 'k7_protokol_ortak'],
      [N, 'Necati Bey protokolü saklamıştı. Bugün onu kooperatifin kasasına koyuyor; bir daha kimse kullanmasın diye.', 'k7_protokol_koz'],
      [N, 'Baran’a babasını dinlemesini söylemiştin. Tuncay Bey altı numarayı maliyetine satıyor; şartı oğlunun mühendis olması.', 'k8_baba_konus'],
      [N, 'Baran’a babasının borcunu taşımak zorunda olmadığını söylemiştin. Mühendis olmayı kendisi seçiyor.', 'k8_baba_birak'],
      [N, 'Teyze kalemi bırakıp dut ağacının fotoğrafını masaya koyuyor.']],
      next: 'e_bostan' },

    x_oybirligi: { set: 'apartman', mood: 'apartman', on: ['necati', 'gulsen', 'haldun'], lines: [
      [N, 'Yeni defterin ilk sayfasına ilk cümleyi sen yazıyorsun: “Kimse kimsenin yerine imza vermiş sayılmaz.”'],
      [N, 'Necati Bey’e el uzatmıştın. Bugün “Yardımcı: N.A.” satırını kendi eliyle yazıyor.', 'k3_necati_yardim'],
      [N, 'Necati Bey’i borcuyla baş başa bırakmıştın. Bugün sana oy veren ilk kişi o.', 'k3_necati_birak'],
      [N, 'Haldun’a Gülşen’le konuşmasını söylemiştin. İkisi tek el kaldırıyor, iki kapılı tek daire gibi.', 'k3_haldun_soyle'],
      [N, 'Haldun’un sırrını saklamıştın. Gülşen o gün bürodan çıkıp gitmişti; bugün yine de sana oy veriyor.', 'k3_haldun_sakla'],
      [N, 'Tuncay Bey’in zarflarını geri vermiştin. Bu salonda kimse zarf beklemiyor artık.', 'k9_zarf_ret'],
      [N, 'Son gece zarfları herkese bırakmıştın. Eksik iki zarf sabah kapının altından açılmadan geri geldi; ilk kararın onları Tuncay Bey’e postalamak oluyor.', 'k9_zarf_serbest'],
      [N, 'Son gece zarfını almıştın. Bina sana yine de oy verdi; ilk iş zarfı herkesin önünde iade ediyorsun.', 'k9_zarf_al'],
      [N, 'Necati Bey kırmızı kaplı defteri sana uzatıyor.']],
      next: 'e_oybirligi' },

    x_donus: { set: 'iskele', mood: 'safak', on: ['baran'], lines: [
      [N, 'Baran’a İzmir için “Git, dönüş biletini de al” demiştin. Dönüş bileti şimdi senin cebinde.'],
      [N, 'Grupta onu herkesin önünde savunmuştun. Baran bunu hâlâ anlatıyor.', 'k5_baran_savun'],
      [N, 'Grupta onu savunmadan önce sormuştun. Baran o soruyu sevdiğini sonradan söyledi.', 'k5_baran_sor'],
      [N, 'Baran’a babasını dinlemesini söylemiştin. Tuncay Bey istasyonda, elinde bir kutu poğaçayla bekliyor.', 'k8_baba_konus'],
      [N, 'Baran’a babasının borcunu taşımak zorunda olmadığını söylemiştin. İstasyonda kimse yok; Baran hafiflemiş.', 'k8_baba_birak'],
      [N, 'O gece sokakta aralarına girmiştin. Baran ilk o gece seni görmüştü.', 'k1_gece_cik'],
      [N, 'O gece konteynerin arkasından dinlemiştin. Bunu Baran’a trende anlatıyorsun; gülüyor.', 'k1_gece_dinle'],
      [N, 'Tren hareket ediyor.']],
      next: 'e_donus' },

    x_makine: { set: 'ev', mood: 'ev', on: ['tulay', 'hayriye'], lines: [
      [N, 'Ablana ilk gün “Senin payın, senin kararın” demiştin. Karar verdi: payı burada, seninle.', 'k2_abla_serbest'],
      [N, 'Ablandan beklemesini istemiştin. Bekledi. Bugün beklemeyi sana borçlu olduğunu söylüyor.', 'k2_abla_bekle'],
      [N, 'Noterde payını sen almıştın, yirmi dört taksitle. Ablan bugün senetlerin yarısını yırtıyor: “Gerisini makineyle ödersin.”', 'k6_tulay_sana'],
      [N, 'Noterde ablan imza atmamıştı. Pay yarı yarıya kaldı; kapıda iki isim de bu yüzden.', 'k6_tulay_bekle'],
      [N, 'Baran’dan kalmasını istemiştin; makineyi Kuzguncuk’a o taşıyor, sırtında.', 'k10_baran_kal'],
      [N, 'Baran’ın sorusunu imzadan sonraya bırakmıştın. Makineyi taşırken soruyor, bu sefer cevap veriyorsun.', 'k10_baran_sonra'],
      [N, 'Baran trende. Makineyi ablanla ikiniz taşıyorsunuz; üçüncü basamakta duruyorsunuz, Necati’nin bütçesi.', 'k10_baran_git'],
      [N, 'Teyze makinenin dantel örtüsünü düzeltiyor. “Kızım” diyor ablana. Ablan artık şaşırmıyor.']],
      next: 'e_makine' },

    x_anahtar: { set: 'bahce', mood: 'bahce', on: [], lines: [
      [N, 'Niyet kâğıdına ilk akşam imza atmıştın. Son imza da senin değil.', 'k1_niyet_imza'],
      [N, 'Niyet kâğıdını ilk akşam geri vermiştin. Bugün kâğıdın kendisini geri veriyorsun.', 'k1_niyet_ret'],
      [N, 'Ablan payını Tuncer Yapı’ya satmıştı. Beş numaranın yarısı zaten gitmişti; şimdi öbür yarısı da gidiyor.', 'k6_tulay_sat'],
      [N, 'Ablanın payını sen almıştın. Satınca ilk iş senetlerin kalanını kapatıyorsun.', 'k6_tulay_sana'],
      [N, 'Ablan payını satmamıştı. İkiniz aynı gün, aynı noterde, aynı kalemle satıyorsunuz.', 'k6_tulay_bekle'],
      [N, 'Doğan Bey dairesini satmıştı. Bugün sen de satıyorsun.', 'k7_dogan_sat'],
      [N, 'Doğan Bey’e kalmasını söylemiştin. Bugün kalan o, giden sen.', 'k7_dogan_kal'],
      [N, 'Doğan Bey dairesini kooperatife bırakmıştı. Senin payın oraya gitmiyor.', 'k7_dogan_koop'],
      [N, 'Baran’ın sorusunu imzadan sonraya bırakmıştın. İmzadan sonra cevap vermek için ortada bir şey kalmadı.', 'k10_baran_sonra'],
      [N, 'Baran’dan kalmasını istemiştin. O kalıyor; sen gidiyorsun.', 'k10_baran_kal'],
      [N, 'Baran’la gitmeyi seçmiştin, ama anahtarı da bırakıyorsun. Dönüş biletin açık, dönüş evin yok.', 'k10_baran_git'],
      [N, 'Necati Bey anahtarı alıyor ve defterine son satırı yazıyor.']],
      next: 'e_anahtar' },

    x_ruhsat: { set: 'sokak', mood: 'yagmur', on: [], lines: [
      [N, 'Tuncay Bey’in kapıdaki kâğıdını almıştın. O kâğıt bugün bir imzaya dönüştü.', 'k4_rusvet_kabul'],
      [N, 'Kapıdaki teklifi geri çevirmiştin. Ama sonunda aynı yere imza attın.', 'k4_rusvet_ret'],
      [N, 'Kapıdaki teklifi kaydetmiştin. Kayıt telefonunda; hiç kimseye dinletmedin.', 'k4_rusvet_kayit'],
      [N, 'Son gece beş numaranın zarfını almıştın. Zarfın içinde ne olduğuna hiç bakmadın.', 'k9_zarf_al'],
      [N, 'Son gece zarfları geri vermiştin. Bugün zarfsız imzaladın; fark etmedi.', 'k9_zarf_ret'],
      [N, 'Son gece zarfları herkese bırakmıştın. Sabah iki zarf eksikti; bugün hiç kimse sormuyor.', 'k9_zarf_serbest'],
      [N, 'İlk toplantıda niyet kâğıdını imzalamıştın. Her şey o kâğıtla başlamıştı.', 'k1_niyet_imza'],
      [N, 'İlk toplantıda niyet kâğıdını geri vermiştin. O gün verdiğin cevap bugün aklına geliyor.', 'k1_niyet_ret'],
      [N, 'Yağmur başlıyor. Kamyonlar hareket ediyor.']],
      next: 'e_ruhsat' },

    ...sonlar
  }
};
