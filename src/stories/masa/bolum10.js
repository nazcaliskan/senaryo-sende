import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yüzüğü Martı Kaptı · Bölüm 10 (sezon finali): "Herkesin Bir Yeri"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Yüzük töreni akşamı, eski gazino. Kulis (kutuda yüzükler ve martının teyzenin balkonuna bıraktığı Madde 4), salon, teyzenin
// mikrofonu: Martı Hesabı kim? (kanıt). Doğru kanıtla Saadet Hanım'ın itirafı; iki kez yanlış suçlama, bir ay boyunca yalan
// söylemiş biri için karanlık sona gider (e_sahte). Kırk yılın sırası (sıra), Hilmi Bey'in mikrofonsuz sorusu, yüzük anı, martı kutuyu kapar.
// Sonra kapılar: iki defter (e_liste), Masa 12 (e_masa12), Masa 7 (e_tac), teras (e_kare), iskele (e_dans / e_itiraf / e_pusula).
// Son seçim (y9) yalnızca açılmış kapılar arasından; e_kac her zaman açık.
// Kapı kararları gizli bir sayaç da artırır (kp_*): yol testi son bölümü bayraklarla değil ölçerlerle ayıklıyor.
// Mekânlar: oda (kulis), gazino (salon, 'disko' ışığıyla da), bahce (teras, 'yali' ışığı), iskele (gece).
// Okunan önceki bayraklar: bütün k-bayrakları (sonların ep_ düğümlerinde), izmir_git, ayakkabi_yalniz, delil_*, ölçerler
//   (deniz, toprak, nermin, gizli durust).
// Büyük kararlar: k10_teyze_evet / k10_teyze_kendin / k10_teyze_bekle (y3c), k10_son_* (y9).
// Mini oyunlar: g10kanit Martı Hesabı kim (kanıt) · g10sira kırk yılın sırası (sıra).

export const cast = {};

const D = 'disko';

export const bolum10 = {
  start: 't0soguk',
  onceki: [
    ['Saadet Hanım’ın eski telefonunun kamerası çatlak ve bantlı.'],
    ['Toprak’ın otoportresinde onunla birlikte çerçevenin içine girdin.', 'k9_oto_sen'],
    ['Toprak’a kendini karşı evin camındaki yansımasından çektirdin.', 'k9_oto_ayna'],
    ['Toprak’ın otoportresini boş bir çerçeve olarak bıraktın.', 'k9_oto_bos'],
    ['Saadet Hanım’a telefonun ne zaman çatladığını sordun. “Yarın” dedi.', 'k9_tel_sor'],
    ['Saadet Hanım’ın telefonunu bir şey sormadan geri verdin.', 'k9_tel_sus'],
    ['Saadet Hanım’ın çatlak telefonunu Deniz’e gösterdin.', 'k9_tel_deniz']],
  gorevler: [
    { id: 'e10_toren', ad: 'Herkesin bir yeri', alt: 'Bu gece yüzükler takılacak, Martı Hesabı açıklanacak, Madde 4 okunacak. Herkes kendi masasına oturacak.',
      adimlar: [{ id: 'kulis', ad: 'Kulisteki kutu' }, { id: 'marti', ad: 'Martı Hesabı’nı göster' }, { id: 'sira', ad: 'Kırk yılı sırala' },
        { id: 'teyze', ad: 'Teyzenin cevabı' }, { id: 'son', ad: 'Kendi masanı seç' }], gerek: 3,
      odul: { not: 'Bu gece kimin yanında durduysan, son kapı onun kapısı.' } }],
  nodes: {
    t0soguk: { set: 'gazino', mood: D, soguk: true, lines: [
      [N, 'Bir salon, otuz masa, bir kürsü. Avizenin kristalleri bu gece pembe.'],
      [N, 'Teras kapısı açık; dışarıdaki numarasız masada bir tabak simit duruyor, yarısı eksik.'],
      [N, 'Yüzük masasının üstünde lacivert bir kutu. Teras kapısının pervazında gri bir kanat.']],
      next: 'y0' },

    y0: { set: 'oda', bolum: 'Bölüm 10 · Herkesin Bir Yeri', on: ['ezgi', 'nermin'], tepki: [{ satir: 3, secenekler: [{ t: 'Hangi kelime?', y: 0, cevap: 'Söylemem. Sahibi söyleyecek.' }, { t: '(kutuya bak)', y: 0 }] }], lines: [
      [N, 'Yüzük töreni akşamı. Gazinonun kulisindeki aynanın çevresindeki ampullerden biri hâlâ yanıp sönüyor; kimse değiştirmemiş.'],
      [N, 'Ezgi açık mavi bir elbiseyle aynanın karşısında. Saçında bu sefer tel toka yok; yalnızca annesinin siyah sedefli tokası.'],
      [N, 'Teyzen kadife kutuyu kucağında tutuyor. Açıyor: iki altın yüzük ve yanlarında katlanmış, yıpranmış bir peçete.'],
      ['nermin', 'Martı dün gece balkonuma bıraktı. Sabah çayımı içerken buldum. Madde 4. Bir kelime okudum. Sadece bir kelime, yemin ederim.'],
      [N, 'Teyzen kutuyu kapatıp sana uzatıyor. “Bu gece kim taşıyacak?” diyor. Kırk yılda ilk kez soruyor.']],
      next: 'y0a' },

    y0a: { set: 'oda', on: ['ezgi', 'nermin'], soru: 'Kutuyu bu gece kim taşıyacak?', lines: [
      ['nermin', 'Kırk yıl önce de yüzükleri ben saklamıştım. Bir düğünde, yanlış bir masada. Ondan sonra bütün yüzükleri hep ben taşıdım.'],
      [N, 'Ezgi aynadan dönüp annesinin yüzüne bakıyor. Kulisin kapısının ardında orkestra akort ediyor.']],
      ipucu: 'Kutu bu gece bir martının da hedefi. Kimin elinde olursa olsun.',
      choices: [
        { t: 'Kutuyu Ezgi’ye ver: “Senin törenin. Senin yüzüklerin.”', to: 'y0b', set: 'kutu_ezgi', adim: 'e10_toren.kulis', guven: { nermin: +1 } },
        { t: 'Kutuyu teyzene geri ver: “Sen kurdun bu masayı teyze. Sen taşı.”', to: 'y0b', set: 'kutu_teyze', adim: 'e10_toren.kulis', guven: { nermin: +1 } },
        { t: 'Kutuyu cebine koy: “Martıya karşı benim cebim. Bu gece ben taşırım.”', to: 'y0b', set: 'kutu_sen', adim: 'e10_toren.kulis', guven: { deniz: +1 } }] },

    y0b: { set: 'gazino', on: ['deniz', 'toprak'], soru: 'Önce kimin yanına gideceksin?', lines: [
      [N, 'Ezgi kutuyu alıp göğsüne bastırıyor: “Benim.” Teyzen bir an ne yapacağını bilmiyor, sonra kızına sarılıyor.', 'kutu_ezgi'],
      [N, 'Teyzen kutuyu alıp rugan çantasına değil, eline koyuyor. “Bir kez daha taşırım” diyor. “Son kez.”', 'kutu_teyze'],
      [N, 'Kutuyu cebine koyup fermuarı çekiyorsun. Teyzen fermuara bakıyor, başını sallıyor. “Martı seni tanıyor” diyor. “İyi.”', 'kutu_sen'],
      [N, 'Salona çıkıyorsun. Masaların üstünde isim kartı yok; oturma planı Toprak’ın üç yüz düğün fotoğrafının arkasına yazılmış, her masada bir fotoğraf.'],
      [N, 'Deniz Masa 7’nin yanında, lacivert takımı, yeşil çorapları. Cebinde katlanmış bir kâğıt var; gemi sözleşmesi.', 'k8_gemi_git'],
      [N, 'Deniz Masa 7’nin yanında, lacivert takımı, yeşil çorapları. Kulağının arkasında bir kalem; cebinde hiçbir sözleşme yok.', 'k8_gemi_kal'],
      [N, 'Deniz Masa 7’nin yanında. Cebinde şartlı bir sözleşme var; son karar bu geceden sonra.', 'k8_gemi_sart'],
      [N, 'Toprak sekize beş kala kapıdan giriyor; fötrü elinde, ceketinde havaalanının kokusu. İzmir’den dönmüş; vitrin onun.', 'izmir_git'],
      [N, 'Toprak salonun bir köşesinde makinesini kuruyor; bu gece makine sehpada, kendisi sehpanın önünde.', '!izmir_git']],
      ipucu: 'Bu gece herkes bir yerde duracak. İlk kimin yanında durduğun görülecek.',
      choices: [
        { t: 'Deniz’in yanına git', to: 'y1', set: 'selam_deniz', guven: { deniz: +1 } },
        { t: 'Toprak’ın yanına git', to: 'y1', set: 'selam_toprak', guven: { toprak: +1 } },
        { t: 'Masa 7’ye otur, ikisine de el salla', to: 'y1', set: 'selam_masa', guven: { nermin: +1 } }] },

    y1: { set: 'gazino', on: ['deniz', 'toprak', 'nermin'], lines: [
      [N, 'Deniz’in yanına gidiyorsun. Bir şey demiyor; elini bir an havada tutup senin elinin üstüne, kınanın olduğu yere koyuyor. İz geçmiş ama yer aynı.', 'selam_deniz'],
      [N, 'Toprak’ın yanına gidiyorsun. Toprak fötrünü çıkarıyor: “Buradayım.” Sonra makinesini sana uzatıyor: “Bu gece sen tut. Ben bakarım.”', 'selam_toprak'],
      [N, 'Masa 7’ye oturuyorsun. Mimar sana ayran dolduruyor, dişçi gülüşünü puanlıyor: dokuz buçuk. İkisi de el sallıyor; Deniz de, Toprak da.', 'selam_masa'],
      [N, 'Saadet Hanım ile Şükran Hanım yan yana oturuyor; Şükran’ın şemsiyesi ikisinin sandalyesinin arasına dayanmış. Hilmi Bey Masa 12’de, tek başına.'],
      [N, 'Teyzen kürsüye çıkıyor ve mikrofonu iki eliyle, bir ödül gecesinin sunucusu gibi tutuyor.'],
      ['nermin', 'Sevgili misafirler. Bu gece iki şey olacak. Biri yüzükler. Öbürü, bir aydır hepimizin fotoğrafını çeken o hesap. Kim olduğunu söylemeyeceğim. Söz verdim.'],
      ['nermin', 'Ama yeğenim biliyor. Söyle yavrum. Martı Hesabı kim?']],
      next: 'g10kanit' },

    // Mini oyun (kanıt): Martı Hesabı kim?
    g10kanit: { set: 'gazino', on: ['nermin', 'saadet', 'sukran'], lines: [
      [N, 'Salonun bütün başları sana dönüyor. Elinde bir ayda topladıkların var: kareler, kokular, çatlaklar, zincirler.']],
      ipucu: 'Zincir iki kadının boynunda. Çizgi bir çatlaktan. Kimin çatlağı olduğunu gösteren tek bir şey var.',
      oyun: { tur: 'kanit', kim: 'nermin', soru: 'Teyzene ne gösteriyorsun?', esyalar: [
        { id: 'bant', delil: 'bantli_lens', sonuc: 'dogru', tepki: 'Kapaklı telefonun fotoğrafı: kameranın camı sol üstten çapraz çatlamış, üstünde sararmış bir bant. Bütün karelerin köşesindeki çizgi bu. Saadet Hanım gözlüğünü çıkarıyor.' },
        { id: 'koku', delil: 'zarf_koku', sonuc: 'dogru', tepki: 'Adadaki zarf naftalin ve kuru lavanta kokuyordu; bir annenin dolabı. Saadet Hanım örgü çantasını kucağına alıyor ve bırakmıyor.' },
        { id: 'zincir', delil: 'gozluk', sonuc: 'yanlis', tepki: 'Durak camındaki yansıma: gözlük zinciri. Salon Şükran Hanım’a dönüyor. Şükran Hanım incisini parmağıyla kaldırıp gülümsüyor: “İnci yavrum. Işığı yutar.”' },
        { id: 'cizgi', delil: 'parlama', sonuc: 'yanlis', tepki: 'Köşedeki çizgi bir çatlak mercekten. Ama kimin merceği? Salon fotoğrafçıya bakıyor; Toprak bütün objektiflerini masaya diziyor, hepsi temiz.' },
        { id: 'makine', ad: 'Toprak’ın makinesi', t: 'Filmli, babasından kalma.', sonuc: 'yanlis', tepki: 'Toprak makinesini kaldırıp gösteriyor. “Ben çekseydim” diyor, “bu kadar güzel çekemezdim.” Salon gülüyor; teyzen gülmüyor.' },
        { id: 'simit', ad: 'Martı masasındaki simit', t: 'Yarısı eksik.', sonuc: 'komik', tepki: 'Simidi kaldırıyorsun. Teras kapısında bir martı başını uzatıyor. Salon kahkahaya boğuluyor.' }],
        sonucMetni: { dogru: 'Salon susuyor. Saadet Hanım kalkıyor.', yanlis: 'Salonda bir uğultu. Teyzen sana bakıyor; bir şans daha veriyor.', komik: 'Salon gülüyor. Teyzen gülmüyor; bekliyor.' } },
      choices: [
        { t: 'Martı Hesabı’nı gösterdin.', to: 'y3', sonuc: 'dogru', set: 'k10_suc_dogru', adim: 'e10_toren.marti', guven: { nermin: +1 } },
        { t: 'Salon bir an yanlış yöne döndü.', to: 'y2b', set: 'k10_suc_ilk' }] },

    y2b: { set: 'gazino', mood: 'gece', on: ['nermin', 'saadet', 'sukran'], soru: 'Kimin adını söyleyeceksin?', lines: [
      [N, 'Teyzen mikrofonu indirip sana bakıyor. “Bir daha” diyor. “Bu sefer düşün.”'],
      [N, 'İki kadın yan yana oturuyor; ikisinin de gözlüğü boynunda bir zincirde. Birinin zinciri inci, öbürününki ince bir metal; avizenin ışığında parlıyor.'],
      [N, 'Metal zincirli kadının örgü çantası kucağında. Çantanın ağzından kapaklı bir telefonun köşesi görünüyor.']],
      ipucu: 'İnci ışığı yutar. Metal yansıtır. Durak camında parlayan zincir hangisiydi?',
      choices: [
        { t: '“Saadet Hanım.”', to: 'y3', set: 'k10_suc_dogru', adim: 'e10_toren.marti' },
        { t: '“Şükran Hanım. Bahsi kazanmak için.”', to: 'y2s', set: 'k10_suc_yanlis', guven: { kp_sahte: +1 } },
        { t: '“Bilmiyorum teyze. Kendisi söylesin.”', to: 'y3', set: 'k10_suc_yok' }] },

    // Yanlış suçlama: kınada Ceren'e yalan söylediysen ya da hem nişanda organizatör yalanını söyleyip hem Bora'nın sırrını
    // sakladıysan karanlık son (e_sahte); yoksa Saadet Hanım kendisi kalkar.
    y2s: { route: [['k2_ceren_inkar', 'y_sahte'], ['k1_yalan_evet', 'y2t'], ['', 'y2x']] },
    y2t: { route: [['k4_bora_sakla', 'y_sahte'], ['', 'y2x']] },

    y2x: { set: 'gazino', mood: 'gece', on: ['sukran', 'saadet'], lines: [
      [N, 'Şükran Hanım yerinden kalkmıyor. “Ben mi?” diyor. Salonda bir uğultu.'],
      [N, 'Sonra yanındaki kadın kalkıyor. Saadet Hanım. “Şükran değil” diyor, mikrofonsuz. “Ben.”'],
      [N, 'Şükran Hanım sana bakıyor; kızgın değil, yorgun. Bu ailede herkes bir aydır bir şeyi yanlış biliyor; sen de.']],
      next: 'y3' },

    y_sahte: { set: 'gazino', mood: 'gece', on: ['sukran', 'nermin', 'saadet'], lines: [
      [N, 'Şükran Hanım yerinden kalkıyor. Yüzü bembeyaz; bütün salon ona bakıyor. “Kırk yıl” diyor. “Kırk yıl sonra bir çocuk beni herkesin önünde hırsız yaptı.”'],
      [N, 'Saadet Hanım kalkmıyor. Başını önüne eğiyor, çantasını kucağına bastırıyor. Kalkacak gücü yok.'],
      [N, 'Teyzen mikrofonu kürsüye bırakıyor. Sana değil, Şükran’a yürüyor. Bir aydır bu ailede söylediğin her şey teyzenin yüzünden bir kere daha geçiyor.']],
      next: 'ep_sahte' },

    y3: { set: 'gazino', on: ['saadet', 'nermin', 'deniz'], tepki: [{ satir: 1, secenekler: [{ t: 'Anlatın.', y: 1, cevap: 'Anlatıyorum yavrum. Kırk yıl sonra.' }, { t: '(Deniz’e bak)', y: 0 }] }], lines: [
      [N, 'Saadet Hanım masasından kalkıp örgü çantasını koluna takıyor ve kürsüye yürüyor. Teyzen mikrofonu ona uzatıyor; Saadet Hanım gözlüğünü takıyor.'],
      ['saadet', 'Bin dokuz yüz seksen dokuz. Bir düğün. Şükran beni Masa 12’nin ikinci sandalyesine oturtacaktı. Karşımda bir adam oturacaktı.'],
      ['saadet', 'Geç kaldım. Geldiğimde o sandalyede Nermin oturuyordu. Ben de boş kalan Masa 4’e oturdum. Karşımda Deniz’in babası vardı.'],
      [N, 'Salon susuyor. Teyzen mikrofonu tutan elini indirmiş, Saadet Hanım’a bakıyor; kırk yıllık bir masa planı gözünün önünde yeniden diziliyor.'],
      ['saadet', 'O gece ilk kuğumu katladım. O aldı, cebine koydu. Masa 12’nin fotoğrafını da ben çektim: Nermin’in eşine ilk bakışını.'],
      ['saadet', 'Kırk yıl Nermin’in mutluluğunun fotoğrafını çektim. Kimse bilmedi. Nişan sabahı oğlumu masaların altında çekerken telefonum düştü, kamera çatladı. Bantladım.'],
      [N, 'Deniz Masa 7’nin yanında kıpırdamadan duruyor. Annesine bakıyor; annesi ona.']],
      next: 'y3b' },

    y3b: { set: 'gazino', on: ['saadet', 'deniz', 'nermin'], tepki: [{ satir: 0, secenekler: [{ t: 'Necdet’i siz mi?', y: 1, cevap: 'Necdet mi? Oğlum ad koymuş. Ben ona Bey derdim.' }, { t: '(sus)', y: 0 }] }], lines: [
      ['saadet', 'Martıyı bir ay simitle besledim. Yuvayı ben buldum; kuğumu çatıda düşürdüm. Martı Hesabı’nı oğlum için açtım. Bir de Nermin için.'],
      ['saadet', 'Dün senden bir gün istedim. Verdin. Teşekkür ederim.', 'k9_tel_sor'],
      ['saadet', 'Dün telefonumu hiçbir şey sormadan geri verdin. Kırk yıl kimse bana bir şey sormadı; sen de sormadın. Belki de en iyisi buydu.', 'k9_tel_sus'],
      ['saadet', 'Oğlum dün telefonu gördü. Bana kızmadı. Hâlâ kızmıyor; daha kötü.', 'k9_tel_deniz'],
      [N, 'Teyzen iskelede seni görmüştü; şimdi Saadet Hanım’a bakarken bir an sana da bakıyor. Bu sırrı bir gün erken öğrenmek istemiştin.', 'k8_iskele_izle'],
      [N, 'Teyzen sözünü tutmuş. Bir gün önce bilmesine rağmen kimseye söylememiş; sana bile.', 'k8_iskele_saygi'],
      ['deniz', 'Anne. Kırk yıl mı?'],
      ['saadet', 'Kırk yıl oğlum. Babanla tanıştığım geceden beri. Kızma bana.']],
      next: 'g10sira' },

    // Mini oyun (sıra): kırk yılın sırası.
    g10sira: { set: 'gazino', on: ['saadet', 'nermin'], lines: [
      [N, 'Teyzen mikrofonu geri alıyor ve sana uzatıyor. “Sırayla anlat” diyor. “Bu salon kırk yılı sırasıyla duysun.”']],
      ipucu: 'Önce bir yanlış sandalye, sonra bir kuğu. Çatlak en son; martı ondan da sonra.',
      oyun: { tur: 'sira', soru: 'Kırk yılı sırayla anlat.', hata: 3,
        kartlar: ['Nermin Masa 12’de yanlış sandalyeye oturuyor', 'Saadet Masa 4’te ilk kuğusunu katlıyor', 'Nişan sabahı telefonun kamerası çatlıyor', 'Martı bir ay simitle besleniyor', 'Martı Hesabı aile grubuna katılıyor'] },
      choices: [
        { t: 'Kırk yılı sırasıyla anlattın.', to: 'y3c', sonuc: 'dogru', set: 'sira_dogru', adim: 'e10_toren.sira', guven: { nermin: +1 } },
        { t: 'Sıra biraz karıştı; Saadet Hanım düzeltti.', to: 'y3c', set: 'sira_karisik' }] },

    y3c: { set: 'gazino', on: ['nermin', 'hilmi'], soru: 'Teyzen soruyor: “Ne diyeyim?”', lines: [
      [N, 'Salon alkışlıyor; önce Masa 7, sonra herkes. Saadet Hanım yerine dönüyor ve Şükran Hanım elini tutuyor.'],
      [N, 'Teyzen mikrofonu kürsüye koyarken Masa 12’den biri kalkıyor. Hilmi Bey. Elinde kırmızı kadife, küçük bir kutu.'],
      [N, 'Teyzen bunu görünce sana dönüyor. Yüzünde kırk yılda hiç görmediğin bir şey var: bir soru.'],
      ['nermin', 'Yeğenim. Bir şey soracak. Biliyorum ne soracağını. Ne diyeyim?']],
      ipucu: 'Teyzen kırk yıl herkesin yerine karar verdi. Bu sefer senin cevabın onun cevabı olabilir; ya da olmayabilir.',
      choices: [
        { t: '“Evet de teyze. Bu sefer doğru zaman.”', to: 'y4', set: 'k10_teyze_evet', adim: 'e10_toren.teyze', guven: { nermin: +1, kp_teyze: +1 },
          buyuk: 'Teyzene Hilmi Bey’e “evet” demesini söyledin.' },
        { t: '“Bunu ben söyleyemem. Kendi kalbine sor.”', to: 'y4', set: 'k10_teyze_kendin', adim: 'e10_toren.teyze', guven: { nermin: +1, kp_teyze: +2 },
          buyuk: 'Teyzene cevabı kendi kalbine sormasını söyledin.' },
        { t: '“Acele etme teyze. Bir dans iste, sonra cevap ver.”', to: 'y4', set: 'k10_teyze_bekle', adim: 'e10_toren.teyze',
          buyuk: 'Teyzene Hilmi Bey’e cevap vermeden önce beklemesini söyledin.' }] },

    y4: { set: 'gazino', on: ['nermin', 'hilmi'], lines: [
      [N, 'Hilmi Bey teyzenin masasına geliyor. Mikrofon yok; sesini yükseltmiyor. Salonun yarısı duymuyor, yarısı nefesini tutuyor.'],
      ['hilmi', 'Nermin Hanım. Masanızın sağ tarafı kırk yıldır boş. Oturabilir miyim?'],
      [N, 'Kutuyu açıyor: içinde siyah sedefli bir toka. Teyzenin saçındakinin eşi. Enişten kırk yıl önce bir çift almış; biri kaybolmuş.'],
      [N, 'Hilmi Bey “Formda okudum” diyor, sana bakmadan. “Solda oturur, sağı boş.”', 'k7_hilmi_yardim'],
      [N, 'Teyzen bir an sana bakıyor. Sonra Hilmi Bey’e. “Otur” diyor. Bu kadar. Salon ayağa kalkıyor.', 'k10_teyze_evet'],
      [N, 'Teyzen uzun süre susuyor. Sonra “Otur” diyor. “Ama bunu ben söyledim. Kimse bana söyletmedi.” Salon ayağa kalkıyor.', 'k10_teyze_kendin'],
      [N, 'Teyzen gülümsüyor. “Önce bir dans” diyor. “Sonra sorun. Kırk yıl bekledim, bir şarkı da siz bekleyin.” Hilmi Bey elini uzatıyor.', 'k10_teyze_bekle']],
      route: [['k10_teyze_bekle', 'y5'], ['k7_hilmi_yardim', 'y4m'], ['', 'y5']] },

    // Kapı: Masa 12 (e_masa12). Hilmi Bey'e formu sen doldurduysan ve teyzen bu gece cevap verdiyse.
    y4m: { set: 'gazino', on: ['nermin', 'hilmi'], soru: 'Teyzenin defterini ne yapacaksın?', lines: [
      [N, 'Hilmi Bey teyzenin sağına oturuyor. Teyzen tokayı topuzuna, eskisinin yanına takıyor. Kırk yıldır ilk kez iki toka yan yana.'],
      [N, 'Teyzen sana dönüyor. “Formu sen doldurdun” diyor. “Benim yeğenim beni evlendirdi. Kırk yılın sonunda.”'],
      ['nermin', 'Bu defter artık senin elinde mi olmalı, bilmiyorum. Ama bu sayfayı ben yazamam. Kendi sayfamı kimse yazamaz.']],
      ipucu: 'Bir çöpçatanın sayfasını ancak başka bir çöpçatan yazar.',
      choices: [
        { t: 'Kalemi al: “Ben yazarım teyze. Senin sayfanı.”', to: 'y5', set: 'kapi_masa12', guven: { nermin: +1, kp_masa12: +1 } },
        { t: '“Sonra teyze. Bu gece dans et.”', to: 'y5', set: 'masa12_sonra' }] },

    y5: { set: 'gazino', on: ['ezgi', 'bora', 'deniz', 'nermin'], tepki: [{ satir: 2, secenekler: [{ t: 'Ah Bora.', y: 1, cevap: 'Biliyorum. Güvercinler de öyle dedi.' }, { t: '(Ezgi’ye bak)', y: 0 }] }], lines: [
      [N, 'Sonra sıra yüzüklerde. Ezgi ile Bora yüzük masasının önünde. Bora cebinden mavi burgulu bir misket çıkarıp masaya, kutunun yanına koyuyor.'],
      [N, 'Bora boğazını temizliyor; Deniz’in nişanda yazdığı konuşmanın kartları elinde, ama kartlara bakmıyor.'],
      ['bora', 'Bir parkta üç hafta güvercinlerle konuştum. Hepsine senden bahsettim. Bir tanesi her sabah geldi; adını Ezgi koydum.'],
      [N, 'Ezgi gülüyor, ağlıyor, ikisi birden. Teyzen kutuyu açıyor: iki yüzük ve yanlarında katlanmış peçete.'],
      [N, 'Teras kapısından bir rüzgâr. Gri bir kanat alçaktan, masaların üstünden geçiyor. Kutu masadan kalkıyor.'],
      [N, 'Martı kutuyu gagasında, yüzükler ve Madde 4 içinde, teras kapısından çıkıp karanlığa doğru uçuyor. Salon bir anda ayakta.'],
      ['deniz', 'Üçüncü kez! Üçüncü kez! Necdet!']],
      route: [['nermin>=4', 'r_liste'], ['', 'r_masa7']] },

    // ---- Kapılar (her biri yalnızca belli büyük kararlar ve ölçerlerle açılır; seçilince gizli sayaç kp_* artar)
    r_liste: { route: [['k5_bahis_kabul', 'g_liste'], ['k7_defter_al', 'g_liste'], ['', 'r_masa7']] },

    g_liste: { set: 'gazino', on: ['nermin', 'sukran'], soru: 'İki defteri ne yapacaksın?', lines: [
      [N, 'Salon teras kapısına koşarken teyzen ile Şükran Hanım yerlerinden kalkmıyor. Masada iki defter yan yana: bordo ve yeşil.'],
      ['sukran', 'Martı yine kazandı, Nermin. Kırk yıldır her düğünde bir şey kazanıyor.'],
      ['nermin', 'Yeğenim. Bu iki defter kırk yıldır aynı masaya gelmedi. Açayım mı? Üç kuşağın bütün yanlış masaları içinde.']],
      ipucu: 'İki defter bir masada açılırsa bir şey başlar. Ama martı kaçıyor.',
      choices: [
        { t: 'İki defteri yan yana aç: “Aç teyze. Bu bir hazine.”', to: 'r_masa7', set: 'kapi_liste', guven: { nermin: +1, kp_liste: +1 } },
        { t: '“Sonra teyze. Martı kaçıyor!”', to: 'r_masa7', set: 'liste_sonra' }] },

    r_masa7: { route: [['k2_kina_kendin', 'g_tac'], ['ayakkabi_yalniz', 'g_tac'], ['k5_bahis_ret', 'g_tac'], ['', 'r_toprak']] },

    g_tac: { set: 'gazino', mood: D, on: ['ezgi'], soru: 'Masa 7’de kalacak mısın?', lines: [
      [N, 'Masa 7 bomboş; herkes teras kapısında. Kalp biçimli aranjmanın önünde senin isim kartın duruyor, altın yaldızlı kalbiyle.'],
      [N, 'Nişan sabahı bu kartı ne yapacağını bilmiyordun. Bu ayın bütün kararlarını kendi başına verdin; kendi kınanı, kendi masanı.'],
      ['ezgi', 'Gelmiyor musun? Martı terasta!']],
      ipucu: 'Bazen bir martının peşinden koşmazsın. Kendi masana oturursun ve martı gelir.',
      choices: [
        { t: 'Masa 7’ye otur: “Kutu gelecekse buraya gelir.”', to: 'r_toprak', set: 'kapi_tac', guven: { kp_tac: +1 } },
        { t: 'Kartı bırak, teras kapısına koş.', to: 'r_toprak', set: 'tac_kos' }] },

    r_toprak: { route: [['toprak>=4', 'r_toprak2'], ['', 'r_iskele']] },
    r_toprak2: { route: [['k9_oto_sen', 'g_kare'], ['k6_toprak_acik', 'g_kare'], ['', 'r_iskele']] },

    g_kare: { set: 'bahce', mood: 'yali', on: ['toprak'], soru: 'Toprak’la terasa çıkacak mısın?', lines: [
      [N, 'Teras kapısında Toprak, makinesi göğsünde. Martı terasın korkuluğunda, yedek pastanın tam üstünde, kutu gagasında.'],
      ['toprak', 'Flaşım hazır. Nişanda bir kere işe yaramıştı. Gel. Bir kare daha.'],
      [N, 'Toprak makineyi sana uzatıyor. Kadrajda martı var, pasta var; bir de kadrajın kenarında Toprak.']],
      ipucu: 'Toprak bir kare için bütün düğünü bekler. Bu gece beklemiyor; seni çağırıyor.',
      choices: [
        { t: 'Makineyi al, Toprak’la terasa çık.', to: 'r_iskele', set: 'kapi_kare', guven: { toprak: +1, kp_kare: +1 } },
        { t: '“Sen çek, Toprak. Ben iskeleye bakacağım.”', to: 'r_iskele', set: 'kare_sonra' }] },

    r_iskele: { route: [['k8_gemi_git', 'g_gemi'], ['', 'g_iskele']] },

    g_iskele: { set: 'iskele', mood: 'gece', on: ['deniz'], soru: 'İskelede Deniz’e ne yapacaksın?', lines: [
      [N, 'Martı teras kapısından aşağı, iskeleye süzülüyor. Deniz merdivenlerden koşarak iniyor; kravatı yine yamuk.'],
      [N, 'İskele bir ay önceki gibi: eski tahtalar, demir baba, babanın üstünde martı, gagasında kutu. Deniz babaya üç adım kala duruyor.'],
      ['deniz', 'Bu kutuyu üç kere kaybettim. Üç kere buldun. Bu sefer ne yapacağımı bilmiyorum.']],
      ipucu: 'İskelede yalnızca iki kişi ve bir martı var. Ne yaparsan sonun o olur.',
      choices: [
        { t: 'Yanına koş, elini tut. Cebindeki iki yarım simidi çıkar.', to: 'y9', if: 'deniz>=4', set: 'kapi_dans', guven: { kp_dans: +1 } },
        { t: '“Önce ben söyleyeceğim, Deniz.”', to: 'y9', if: 'durust>=4', set: 'kapi_itiraf', guven: { kp_itiraf: +1 } },
        { t: 'Merdivenin başında dur. Ona bak; yanına inme.', to: 'y9', set: 'iskele_bak' }] },

    g_gemi: { set: 'iskele', mood: 'gece', on: ['deniz'], soru: 'Gemiye giden Deniz’e ne diyeceksin?', lines: [
      [N, 'Martı teras kapısından aşağı, iskeleye süzülüyor. Deniz merdivenlerden koşarak iniyor; cebinden imzalı gemi sözleşmesinin köşesi görünüyor.'],
      [N, 'Martı demir babada, kutu gagasında. Deniz babaya üç adım kala duruyor ve sana dönüyor.'],
      ['deniz', 'Pazartesi gidiyorum. Bir yıl. Bu kutuyu bu gece bulursak, bir yıl boyunca seni düşüneceğim. Bulamazsak da düşüneceğim.']],
      ipucu: 'Deniz bir yıl gidecek. Bir yıl kısa mı uzun mu, iskelede belli olacak.',
      choices: [
        { t: '“Gemide bir kişilik daha yer var mı?”', to: 'y9', if: 'deniz>=4', set: 'kapi_pusula', guven: { kp_pusula: +1 } },
        { t: '“Önce ben söyleyeceğim, Deniz.”', to: 'y9', if: 'durust>=4', set: 'kapi_itiraf', guven: { kp_itiraf: +1 } },
        { t: 'Merdivenin başında dur. Ona bak; yanına inme.', to: 'y9', set: 'iskele_bak' }] },

    y9: { set: 'iskele', mood: 'gece', on: [], soru: 'Bu gece nerede olacaksın?', adim: 'e10_toren.son', lines: [
      [N, 'İskelede Deniz’in eli senin elinde; martı simitlere bakıyor.', 'kapi_dans'],
      [N, 'Deniz sana bakıyor; cümlenin ortasında olduğunu biliyor.', 'kapi_itiraf'],
      [N, 'Deniz sözleşmeyi cebinden çıkarıp sana uzatıyor; ikinci bir imza için boş bir satır var.', 'kapi_pusula'],
      [N, 'Terasta Toprak bekliyor; flaşı hazır.', 'kapi_kare'],
      [N, 'Salonda iki defter açık; teyzen ile Şükran Hanım seni bekliyor.', 'kapi_liste'],
      [N, 'Masa 12’de teyzenin defteri açık, kalem sende.', 'kapi_masa12'],
      [N, 'Masa 7’de kartın duruyor; altın yaldızlı kalbiyle.', 'kapi_tac'],
      [N, 'Salonun öbür ucunda çıkış kapısı açık. Kimse oraya bakmıyor.']],
      ipucu: 'Bu gece yalnızca açtığın kapılar arasından seçebilirsin.',
      choices: [
        { t: 'İki yarım simidi martıya uzat.', to: 'ep_dans', if: 'kapi_dans', set: 'k10_son_dans', buyuk: 'Yüzük töreni gecesi iskelede Deniz’le kaldın.' },
        { t: 'Deniz’e dön ve söyle.', to: 'ep_itiraf', if: 'kapi_itiraf', set: 'k10_son_itiraf', buyuk: 'İskelede Deniz’e her şeyi kendin söyledin.' },
        { t: 'Sözleşmenin boş satırına adını yaz.', to: 'ep_pusula', if: 'kapi_pusula', set: 'k10_son_pusula', buyuk: 'Deniz’le Pusula’ya binmeye karar verdin.' },
        { t: 'Terasa çık, makineyi çevir.', to: 'ep_kare', if: 'kapi_kare', set: 'k10_son_kare', buyuk: 'Terasta Toprak’ı kadraja aldın.' },
        { t: 'İki defterin başına otur.', to: 'ep_liste', if: 'kapi_liste', set: 'k10_son_liste', buyuk: 'İki çöpçatanın defterini yan yana açtın.' },
        { t: 'Teyzenin sayfasına ilk satırı yaz.', to: 'ep_masa12', if: 'kapi_masa12', set: 'k10_son_masa12', buyuk: 'Teyzenin çöpçatanı oldun.' },
        { t: 'Masa 7’de kal.', to: 'ep_tac', if: 'kapi_tac', set: 'k10_son_tac', buyuk: 'Yüzük töreni gecesi Masa 7’de kaldın.' },
        { t: 'Kalabalığın arasından çıkış kapısına yürü.', to: 'ep_kac', set: 'k10_son_kac', buyuk: 'Yüzük töreninden sessizce ayrıldın.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_dans: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Nişan sabahı cebine attığın yarım simit, bu sefer iki tane.'],
      [N, 'Nişanda Deniz’e organizatör olduğunu söylemiştin. Sonunda gerçekten organizatör oldun.', 'k1_yalan_evet'],
      [N, 'Nişanda Deniz’e en baştan doğruyu söylemiştin; sen de davetliydin.', 'k1_yalan_hayir'],
      [N, 'Kınada avucunu ona uzatmıştın; bir “buradasınız” işareti çizmişti.', 'k2_kina_deniz'],
      [N, 'Düğünde “Sözleşme bitti ama ben bitmedim” demiştin.', 'k3_soz_devam'],
      [N, 'Düğünde cezai şart olarak bir dans istemiştin. Bu, ikinci taksit.', 'k3_soz_saka'],
      [N, 'Vapurda fotoğrafın peşine düşmemiş, güvertede onun yanında kalmıştın.', 'k4_guverte_kal'],
      [N, 'Fırtınada adada onunla kalmıştın; ıslak bir peçete yüzük erimişti.', 'k5_ezgi_kal'],
      [N, 'Ona “Kal” demiştin. Kaldı.', 'k8_gemi_kal'],
      [N, 'Sözleşmeye bir şart koymuştun. Şart bu geceydi.', 'k8_gemi_sart']],
      next: 'e_dans' },

    ep_itiraf: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Bir aydır her şeyi biri senin yerine söyledi: bir mikrofon, bir perde, bir martı.'],
      [N, 'Nişanda Deniz’e doğruyu söylemiştin: davetliydin, organizatör değil.', 'k1_yalan_hayir'],
      [N, 'Peçeteyi imzalamamıştın: “Ben yalan söyleyemem” demiştin.', 'k1_madde_ret'],
      [N, 'Kınada Ceren’e ilişkinin sahte başladığını söylemiştin.', 'k2_ceren_gercek'],
      [N, 'Düğün sabahı teyzenden özür dilemiştin.', 'k3_teyze_ozur'],
      [N, 'Vapurda Bora’yı Ezgi’ye söylemeye ikna etmiştin.', 'k4_bora_soyle'],
      [N, 'İskelede teyzeni yalnız bırakmıştın.', 'k8_iskele_saygi'],
      [N, 'Sergide Saadet Hanım’a telefonu sormuştun.', 'k9_tel_sor']],
      next: 'e_itiraf' },

    ep_pusula: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Sözleşmenin en altında, Deniz’in imzasının yanında boş bir satır.'],
      [N, 'Adada, dilek ağacının yanında sana sormadan karar vermeyeceğini söylemişti. Sordu.'],
      [N, 'Cumartesi sabahı ona “İmzala, git” demiştin. Bir yıl kısa, demiştin.', 'k8_gemi_git'],
      [N, 'Kınada avucunu ona uzatmıştın.', 'k2_kina_deniz'],
      [N, 'Vapurda güvertede onun yanında kalmıştın.', 'k4_guverte_kal'],
      [N, 'Vapurda fotoğrafın peşinden koşmuştun; Deniz güvertede yalnız kalmıştı. Bu sefer kalmayacak.', 'k4_guverte_kos'],
      [N, 'Yüzükleri çatıda ona geri vermiştin: “Bu sefer kaybetmeyeceksin.”', 'k6_yuzuk_deniz'],
      [N, 'Yüzükleri çatıda sen almıştın; yirmi gün boyunca her sabah cebine baktın.', 'k6_yuzuk_sen'],
      [N, 'Annesinin telefonunu ona göstermiştin. Bu gece annesi her şeyi anlattı.', 'k9_tel_deniz']],
      next: 'e_pusula' },

    ep_kare: { set: 'bahce', mood: 'yali', on: ['toprak'], lines: [
      [N, 'Terasta fenerler, saksılar ve bir köşede yedek pasta.'],
      [N, 'Kınada avucunu Toprak’a uzatmıştın; tek bir çizgi, bir ufuk.', 'k2_kina_toprak'],
      [N, 'Sahil yolundaki kafede ona kahvenin gerçek olduğunu söylemiştin.', 'k6_toprak_acik'],
      [N, 'Otoportresinde yanında olacağına söz vermiştin; sözünü tuttun.', 'k6_toprak_sergi'],
      [N, 'Sergide onunla birlikte çerçevenin içine girmiştin. Dokuzuncu saniyede kalkmadı.', 'k9_oto_sen'],
      [N, 'Sergide yansımasını çektirmiştin; kendini ilk kez bir camda gördü.', 'k9_oto_ayna'],
      [N, 'Vapurda fotoğrafın peşinden koşmuştun; üst güvertede onun kahve bardağını bulmuştun.', 'k4_guverte_kos']],
      next: 'e_kare' },

    ep_liste: { set: 'gazino', mood: D, on: ['nermin', 'sukran'], lines: [
      [N, 'Masada iki defter açık; bordo ve yeşil.'],
      [N, 'Adada teyzenin bahsine girmiştin.', 'k5_bahis_kabul'],
      [N, 'Teyzen defterini kapattığı gece onu sen almıştın.', 'k7_defter_al'],
      [N, 'Teyzenin defterini kapattığı gece kendi eline geri vermiştin.', 'k7_defter_geri'],
      [N, 'İskelede teyzeni yalnız bırakmış, Şükran Hanım’la bankta beklemiştin.', 'k8_iskele_saygi'],
      [N, 'İskelede teyzeni gizlice izlemiştin. Teyzen kızmıştı; bu gece kızmıyor.', 'k8_iskele_izle'],
      [N, 'Düğün sabahı teyzenden özür dilemiştin.', 'k3_teyze_ozur'],
      [N, 'Düğün sabahı teyzene martıyı hatırlatmıştın; teyzen onu da defterine yazdı.', 'k3_teyze_koz']],
      next: 'e_liste' },

    ep_masa12: { set: 'gazino', on: ['nermin', 'hilmi'], lines: [
      [N, 'Masa 12’de teyzen ile Hilmi Bey yan yana; teyzenin sağı ilk kez dolu.'],
      [N, 'Evlendirme dairesinde teyzenin formunu Hilmi Bey için sen doldurmuştun.', 'k7_hilmi_yardim'],
      [N, 'Bu gece teyzene “Evet de” demiştin.', 'k10_teyze_evet'],
      [N, 'Bu gece teyzene cevabı kendi kalbine sormasını söylemiştin.', 'k10_teyze_kendin'],
      [N, 'Teyzenin kapattığı defteri o gece sen almıştın.', 'k7_defter_al'],
      [N, 'Teyzenin defterini o gece kendi eline geri vermiştin.', 'k7_defter_geri'],
      [N, 'Adada iki çöpçatanın bahsine girmiştin.', 'k5_bahis_kabul'],
      [N, 'Adada iki çöpçatanın bahsine girmeyi reddetmiştin.', 'k5_bahis_ret']],
      next: 'e_masa12' },

    ep_tac: { set: 'gazino', mood: D, on: ['ezgi'], lines: [
      [N, 'Masa 7, denize en yakın masa, bomboş.'],
      [N, 'Kınada kınanı kendin yakmıştın.', 'k2_kina_kendin'],
      [N, 'Ezgi’nin ayakkabısına adını tek başına, kalbin ortasına yazmıştın.', 'ayakkabi_yalniz'],
      [N, 'Adada iki çöpçatanın bahsine girmeyi reddetmiştin: “Beni bahse koymayın.”', 'k5_bahis_ret'],
      [N, 'Fırtınada Ezgi’yle son vapura binmiştin.', 'k5_ezgi_git'],
      [N, 'Nişanda peçeteye ilk maddeyi sen yazmıştın: kimse kimseye âşık olmayacak.', 'k1_madde_ask'],
      [N, 'Toprak’a arkadaş olduğunuzu söylemiştin.', 'k6_toprak_arkadas']],
      next: 'e_tac' },

    ep_kac: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Kalabalığın arasından geçip salondan çıkıyorsun. Kimse fark etmiyor; herkes teras kapısında, herkes martıda.'],
      [N, 'Nişanda peçeteyi imzalamamıştın; teyzenin mikrofonu senden hızlıydı.', 'k1_madde_ret'],
      [N, 'Düğünde Deniz’e sözleşmenin bittiğini söylemiştin. Pazartesi ayrılık.', 'k3_soz_bitir'],
      [N, 'Vapurda fotoğrafın peşinden koşmuştun.', 'k4_guverte_kos'],
      [N, 'Vapurda Bora’nın sırrını saklamaya söz vermiştin.', 'k4_bora_sakla'],
      [N, 'Fırtınada Ezgi’yle son vapura binmiş, Deniz’i iskelede bırakmıştın.', 'k5_ezgi_git'],
      [N, 'Deniz’e gemiye binmesini söylemiştin.', 'k8_gemi_git'],
      [N, 'Toprak’a arkadaş olduğunuzu söylemiştin.', 'k6_toprak_arkadas'],
      [N, 'Toprak’ın çerçevesini boş bırakmıştın.', 'k9_oto_bos']],
      next: 'e_kac' },

    ep_sahte: { set: 'gazino', mood: 'gece', on: ['nermin', 'sukran'], lines: [
      [N, 'Bir ay boyunca söylenen bütün yalanlar bir masada.'],
      [N, 'Nişanda Deniz’e organizatör olduğunu söylemiştin.', 'k1_yalan_evet'],
      [N, 'Kınada Ceren’e “Biz gerçekten birlikteyiz” demiştin.', 'k2_ceren_inkar'],
      [N, 'Vapurda Bora’nın sırrını Ezgi’den saklamaya söz vermiştin.', 'k4_bora_sakla'],
      [N, 'Düğün sabahı teyzene martıyı hatırlatmıştın; özür dilememiştin.', 'k3_teyze_koz'],
      [N, 'İskelede teyzeni gizlice izlemiştin.', 'k8_iskele_izle'],
      [N, 'Sergide Saadet Hanım’ın telefonunu Deniz’e göstermiştin; bu gece ise onu değil, Şükran Hanım’ı gösterdin.', 'k9_tel_deniz'],
      [N, 'Bu gece herkesin önünde yanlış kişiyi gösterdin.']],
      next: 'e_sahte' },

    ...sonlar
  }
};
