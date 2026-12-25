import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 6: "İskele Kahvesi" (pazar)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: apartman/gece (Moda), kuzguncuk/safak (iskele kahvesi ve yokuş), iskele/iskele (Karaköy, gündüz), iskele/gece
//   (Karaköy, gece), iskele/gergin (Hasköy tersanesi), vapur_guverte/gergin (tersanede vapur).
// KARAKTERLER: nazli (mesajla), metin, yusuf (Yusuf Reis), kemal, bora, hayri, komiser.
// Büyük kararlar: k6_git / k6_gitme / k6_cevapsiz (f1: Nazlı’ya cevap), k6_opus / k6_sor (f4: Kuzguncuk yokuşu).
// Okunan önceki bayraklar: k5_hayri_sakla, k5_hayri_komiser, k5_nazliya_soyle, k5_metine_soyle, k5_sakla, k4_bora_al, k4_bora_ret,
//   bora_gercek, bora_yarim, cemal_mektup (delil).
// Mini oyunlar: g6kanit (Kemal Usta’ya güven ver), g6ara (Karaköy iskelesi). Süreli karar: f1.

export const cast = { komiser, yusuf };

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'v6_kaptan', ad: 'Kaptanın son seferi', alt: 'Kaptan Hayri gece yarısı her şeyi anlatacak. O saate kadar geçmişi öğren.',
      adimlar: [{ id: 'yusuf', ad: 'Yusuf Reis’i dinle' }, { id: 'kemal', ad: 'Kemal Usta’nın zarfını al' }, { id: 'iz', ad: 'İskelede Kaptan’ın izini bul' }], gerek: 2,
      odul: { guven: { komiser: +1 }, not: 'Komiser Feride sana biraz daha güveniyor.' } }],
  onceki: [
    ['Nazlı’ya babasının nasıl öldüğünü sen söyledin.', 'k5_nazliya_soyle'],
    ['Cemal’in itirafını Metin’e anlattın.', 'k5_metine_soyle'],
    ['Cemal’in itirafını kimseye anlatmadın.', 'k5_sakla'],
    ['Kaptan Hayri gece yarısı Karaköy’de buluşmak istedi. Sırrını tuttun.', 'k5_hayri_sakla'],
    ['Kaptan Hayri’nin telefonunu Komiser’e anlattın.', 'k5_hayri_komiser'],
    ['Nazlı yazdı: “Gitmeli miyim; sen olsan gider miydin?”']],
  nodes: {
    g6soguk: { set: 'iskele', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısını yirmi geçiyor. Hasköy tersanesinin projektörleri kara suyu bembeyaz yapıyor.'],
      [N, 'Kalasla vapurun arasında bir örtü, örtünün altından bir çift lastik ayakkabı görünüyor.'],
      [N, 'Kalasın ortasında suya düşmüş bir kasket yüzüyor. Kimse almaya eğilmiyor.'],
      [N, 'Yirmi dört saat önce bir mesaja cevap yazıyordun.']],
      next: 'f1' },

    f1: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 6 · İskele Kahvesi', on: ['nazli'], lines: [
      [N, 'Pazar, gece yarısını on geçiyor. Telefonun ekranında Nazlı’nın mesajı hâlâ açık: “Gitmeli miyim; sen olsan gider miydin?”'],
      [N, 'Kaptan Hayri “Rıza’nın kızına bir şans” demişti. Rıza’nın kızı şimdi sana soruyor.'],
      [N, 'Ona babasının nasıl öldüğünü sen anlattın. Şimdi o adamla yüz yüze gelecek.', 'k5_nazliya_soyle'],
      [N, 'Nazlı mektubu bilmiyor. Kaptan’ın ona ne söyleyeceğini de bilmiyor.', '!k5_nazliya_soyle'],
      [N, 'Ekranın üstünde “yazıyor” beliriyor, kayboluyor. Nazlı cevabını bekliyor.']],
      sure: 14, soru: 'Nazlı’ya ne yazıyorsun?',
      ipucu: 'Cevabın Nazlı’yı bir yere gönderebilir ya da durdurabilir. Ama sonunda karar onun.',
      choices: [
        { t: '“Git. Dinle. Yirmi iki yıldır bunu bekliyorsun.”', to: 'f1b', set: 'k6_git', guven: { nazli: +1 },
          buyuk: 'Nazlı’ya “git” dedin.' },
        { t: '“Gitme. Kimseyle gece yarısı yalnız buluşma.”', to: 'f1b', set: 'k6_gitme',
          buyuk: 'Nazlı’ya “gitme” dedin.' },
        { t: 'Cevap yazma. Telefonu ters çevir.', to: 'f1b', set: 'k6_cevapsiz', guven: { nazli: -1 }, varsayilan: true,
          buyuk: 'Nazlı’nın sorusunu cevapsız bıraktın.' }] },

    f1b: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Cevap hemen geliyor: “Dinlerim. Teşekkür ederim. Bir okurun bana git demesi garip, ama iyi geldi.”', 'k6_git'],
      [N, 'Cevap bir dakika sonra geliyor: “Haklısın. Ama ben hayatımda haklı olanı hiç seçmedim.”', 'k6_gitme'],
      [N, 'Telefon bir kez daha titriyor. Bakmıyorsun. Sabaha kadar bir daha titremiyor.', 'k6_cevapsiz'],
      [N, 'Uyuyamıyorsun. Sabah yedide Metin’den mesaj geliyor: “Babam seni görmek istiyor. Kuzguncuk, iskele kahvesi, dokuz.”']],
      next: 'f2' },

    f2: { set: 'kuzguncuk', mood: 'safak', on: ['metin', 'yusuf'], lines: [
      [N, 'Kuzguncuk iskelesinin dibindeki kahve küçük ve buğulu; içeride on masa, dokuzu boş. Onuncu masada yetmişlerinde, kasketli, beyaz bıyıklı bir adam kendi kendine tavla oynuyor.'],
      ['metin', 'Babam. Yusuf Reis. Sağ kulağı az duyar, soluna otur. Bir de çayına şeker koymaz; tabağa dizer, öyle bakar.'],
      [N, 'Yusuf Reis zarları atıyor, pullarını oynatıyor, karşı tarafın zarlarını da kendisi atıyor. Bastonunun sapı oyma bir çapa.'],
      ['yusuf', 'Gazeteci. Oğlum seni çok anlattı. Fazla anlattı. Otur bakalım.'],
      [N, 'Metin kulağına eğiliyor: “Mektubu babama anlattım. Bütün gece balkonda oturdu, uyumadı.”', 'k5_metine_soyle'],
      [N, 'Metin kızarıp çay ocağına kaçıyor. Yusuf Reis tavlanın karşı tarafını sana doğru çeviriyor.']],
      ipucu: 'Yaşlı bir tayfa yabancıyla konuşmaz. Ama oyun oynayanla konuşabilir.',
      choices: [
        { t: 'Zarları al. “Siyahlar benim.”', to: 'f2a', set: 'tavla_oynadin', guven: { metin: +1 } },
        { t: '“Reis, Cemal Ulubay bir mektup bıraktı. 2003’ü yazmış.”', to: 'f2a', set: 'mektubu_soyledin6' },
        { t: '“Son vapur kimseyi beklemez. Bu sözü siz de bilir misiniz?”', to: 'f2a', set: 'sozu_soyledin' }] },

    f2a: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], adim: 'v6_kaptan.yusuf', lines: [
      [N, 'İlk eli kaybediyorsun. Yusuf Reis bıyığının altından gülüyor. “Kaptanlar kaybetmeyi bilir” diyor, “tayfa bilmez. Sen tayfasın.”', 'tavla_oynadin'],
      [N, 'Yusuf Reis zarları avucunda tutuyor, atmıyor. “Yazmış demek” diyor. “Yirmi iki yıl sonra. Ölmeden önce.”', 'mektubu_soyledin6'],
      [N, 'Yusuf Reis zarı bırakıyor. Kahvede bir an sesler duruyor; çaycının kaşığı bile.', 'sozu_soyledin'],
      ['yusuf', 'O gece bir yapım şirketi vapuru gece çekimi için kiraladı. Rıza Kaptan altmış iki yaşındaydı. Sabahtan beri göğsünü ovuyordu, kimseye söylemedi.'],
      ['yusuf', 'On biri on geçe fırtına bastırdı. Rıza “Seferi keselim” dedi. Genç yapımcı “İki sahne kaldı” dedi. Paltosunun cebinden bir zarf çıkardı.'],
      [N, 'Yusuf Reis tavlanın kapağını yavaşça kapatıyor. Parmakları çapanın oymasında geziniyor.'],
      ['yusuf', 'Zarfı ikinci kaptana verdi. Hayri’ye. Otuz dört yaşındaydı Hayri, evli, iki çocuklu, kirada. Ben merdivenden gördüm.'],
      ['metin', 'Baba, yavaş.']],
      next: 'f3' },

    f3: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Rıza dümeni bırakmadı. “Benim vapurum” dedi. Vapuru Kadıköy’e yanaştırdı, köşkte oturdu ve kalkmadı.'],
      ['yusuf', 'Ben kalasta o yapımcıya bir yumruk attım. Bir ay sonra beni kovdular. Hayri kaptan oldu.'],
      [N, 'Metin çay bardağını babasının önüne koyuyor. Yusuf Reis tek şekeri tabağın kenarına diziyor, atmıyor.'],
      ['metin', 'Ben gördüm o yumruğu. Köşkün merdivenindeydim. Babam bana “unut” dedi.'],
      [N, 'Yusuf Reis oğluna bakıyor. Yirmi iki yıllık bir şey bir an yüzünden geçip gidiyor.'],
      ['yusuf', 'Kıza sen söylemişsin. Metin anlattı. Yirmi iki yıl benim yapamadığımı bir telefonla yapmışsın.', 'k5_nazliya_soyle'],
      ['yusuf', 'Sor bakalım gazeteci. Bir şey daha sorabilirsin. Sonra tavlaya dönerim; ben geçmişe fazla bakamam, gözüm kararıyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Benim vapurum…', y: 1, ifade: 'uzgun', cevap: 'Öyle dedi. Kaptan olan öyle der.' }, { t: '(sus)', y: 0 }, { t: 'Neden sustunuz?', y: -1, cevap: 'Kime? Tayfayı kim dinler?' }] }],
      ipucu: 'Yusuf Reis bir şeyi hiç kimseye söylemedi. Neyi sorduğun, onu kime taşıyacağını belirler.',
      choices: [
        { t: '“Rıza Kaptan ölmeden önce bir şey söyledi mi?”', to: 'f3a', set: 'son_sozler' },
        { t: '“Kaptanın bir defteri var mıydı? Yolcuların hikâyelerini yazdığı?”', to: 'f3b', set: 'defter_sordun' },
        { t: '“Hayri sizi hiç aradı mı?”', to: 'f3c', set: 'hayri_sordun6' }] },

    f3a: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf'], lines: [
      [N, 'Yusuf Reis gözlerini kapatıyor. Sesi alçalıyor; sağ kulağının duymadığını unutup sana doğru eğiliyor.'],
      ['yusuf', 'Köşkte yanındaydım. Elimi tuttu. “Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”'],
      ['yusuf', 'Kızına söyleyecektim. İskelede bekliyordu, on yedi yaşında. Söyleyemedim. Yirmi iki yıldır söyleyemedim.'],
      [N, 'Bitmedi, durdu. Nazlı’nın romanında kaptan her hikâyenin sonuna nokta ile virgülü birlikte koyuyordu. Kız, babasının son sözünü bilmeden yazmış.']],
      next: 'f4' },

    f3b: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf'], lines: [
      ['yusuf', 'Vardı. Kahverengi, deri kaplı, kapağına bir çapa kazınmış. Yolcuların hikâyelerini yazardı; kızının uydurduklarını da.'],
      ['yusuf', 'O gece son sayfayı on biri on beş gibi yazdı, dümenin başında, titreyen eliyle. Öldükten sonra köşkte defter yoktu.'],
      ['yusuf', 'Kalası en son o yapımcı indi. Paltosunun altında bir şey bastırarak. Ben o zaman anlamadım.'],
      [N, 'Kahverengi, kalın, deri kaplı bir defter. Sevim Hanım’ın söylediği defter. Cemal 2003 kasımında eve onu getirmiş.']],
      next: 'f4' },

    f3c: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf'], lines: [
      ['yusuf', 'Dün gece aradı. Yirmi iki yıl sonra. “Yusuf” dedi, “ben o parayı hiç harcamadım. Zarf hâlâ dolapta.”'],
      ['yusuf', '“Ne yapacaksın” dedim. “Rıza’nın kızına söyleyeceğim” dedi. “Sonra herkese.” Kapattı.'],
      [N, 'Yusuf Reis zarları avucunda sallıyor. “Yarın sabah onu arayacağım” diyor. “Yirmi iki yıl sonra ben de bir kere arayayım.”']],
      next: 'f4' },

    f4: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['metin'], lines: [
      [N, 'Kahveden çıkınca Metin seni yokuşa çıkarıyor. Ahşap evlerin arasından dar, taş bir sokak; bir balkondan sepet iniyor, bir kedi merdivende güneşleniyor.'],
      [N, 'Yokuşun ortasında solgun mavi bir ev var. Pencerede elde yapılmış, boyası dökülmüş bir vapur maketi duruyor; bacasına küçük, siyah bir kurdele bağlanmış.'],
      ['metin', 'Burada büyüdüm. Maketi on iki yaşında yaptım. Nilüfer Hanım. Kurdeleyi Rıza Kaptan için taktım, hiç çıkarmadım.'],
      ['metin', 'Sana bir şey söylemem lazım. O gece vapurda olduğumu, babamın o yumruğunu sana ilk günden söyleyebilirdim. Söylemedim.'],
      [N, 'Rüzgâr Metin’in saçını alnına düşürüyor. Elini kaldırıp itecek gibi oluyor; bu sefer elinde gres yok, ama yine de durup sana bakıyor.'],
      ['metin', 'Bu kadar. Söyledim. Şimdi ne yaparsan yap.']],
      soru: 'Metin’e ne yapıyorsun?',
      ipucu: 'Metin bir şey sakladı ve sonra söyledi. Ona yakınlaşmak ya da sorgulamak, sonra kimin yanında duracağını belirler.',
      choices: [
        { t: 'Saçını alnından sen it. Sonra öp.', to: 'f4a', set: 'k6_opus', guven: { metin: +1 },
          buyuk: 'Kuzguncuk yokuşunda Metin’i öptün.' },
        { t: '“Neden söylemedin? Başka ne saklıyorsun?”', to: 'f4b', set: 'k6_sor', guven: { metin: -1 },
          buyuk: 'Metin’e neden sakladığını sordun. Cevabı seni de bağlayacak.' }] },

    f4a: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['metin'], lines: [
      [N, 'Saçını alnından itiyorsun. Metin gözlerini kapatıyor. Öpüşüyorsunuz; yokuşun ortasında, bir vapur maketinin penceresinin önünde.'],
      [N, 'Yukarıdaki balkondan sepet indiren kadın ipi bir an tutuyor, sonra gülümseyip sepeti yeniden indirmeye devam ediyor.'],
      ['metin', 'Bunu da kimseye söylemem. Söz.'],
      [N, 'Gülüyorsun. Metin de gülüyor, ilk kez; dişlerinin arasında küçük bir boşluk var.']],
      next: 'f4c' },

    f4b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['metin'], lines: [
      ['metin', 'Çünkü anlatsaydım bana o adamı ben öldürmüşüm gibi bakacaktın. Her perşembe onun vapurunda çalıştım, sesimi çıkarmadım.'],
      ['metin', 'Başka bir şey saklamıyorum. Ama bir gün bir şey daha olursa, sana yine söylemeyebilirim. Böyleyim. Babamdan.'],
      [N, 'Metin ellerini ceplerine sokup yokuştan iniyor. İki adım sonra durup seni bekliyor, dönmeden.']],
      next: 'f4c' },

    f4c: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['metin'], lines: [
      [N, 'Balkondaki sepet bu kez tam önünde, burnunun hizasında duruyor. İçinde katlanmış bir yüzlük ve bir kâğıt var: “İki ekmek, bir gazete. Bayat getirme.”'],
      [N, 'Yukarıdan başörtülü bir kadın sesleniyor: “Sen kimsen evladım, sen al! Benim dizim tutmuyor, Metin’in de aklı başka yerde.”'],
      ['metin', 'Saliha Teyze. Bütün yokuşun ekmeğini bu sepetle alır. Kimseye hayır dedirtmez.']],
      soru: 'Sepet önünde sallanıyor. Ne yapıyorsun?',
      ipucu: 'Bu yokuşta herkes herkesi tanır. Küçük bir iyilik büyük bir dedikodu olur.',
      choices: [
        { t: 'Bakkala koş, iki ekmek bir gazete al.', to: 'f4d', set: 'v6_sepet_ekmek' },
        { t: 'Çantandaki Kıyı Haber’i sepete koy, parayı bırak.', to: 'f4d', set: 'v6_sepet_gazete' },
        { t: '“Kusura bakmayın teyze, acelemiz var.”', to: 'f4d', set: 'v6_sepet_yok' }] },

    f4d: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['metin'], lines: [
      [N, 'Bakkaldan sıcak iki ekmek ve bir gazete alıp sepete koyuyorsun. Sepet yukarı çıkıyor; bir dakika sonra içinde iki kurabiyeyle geri iniyor.', 'v6_sepet_ekmek'],
      [N, 'Sepet yukarı çıkıyor. Bir süre ses yok. Sonra gazete aşağıya, ayaklarının dibine düşüyor: “Bunda benim bulmacam yok!”', 'v6_sepet_gazete'],
      [N, 'Kadın ipi çekiyor. Sepet yukarı giderken “Gazeteci de acele eder mi” diye söyleniyor. Metin gülmemek için dudağını ısırıyor.', 'v6_sepet_yok'],
      [N, 'Metin bir kurabiyeyi ikiye bölüp yarısını sana veriyor. “Annemin tarifi” diyor. “Saliha Teyze çalmış, kırk yıldır inkâr eder.”', 'v6_sepet_ekmek'],
      [N, 'Yokuşun başında Metin saatine bakıyor. Öğleden sonra Karaköy’de olmanız lazım; vapur tersaneye çekilecek.']],
      next: 'f5' },

    f5: { set: 'iskele', mood: 'iskele', on: ['kemal', 'hayri'], lines: [
      [N, 'Öğleden sonra üç. Karaköy iskelesinde bir römorkör Nilüfer Hanım’ı halatla çekmeye hazırlanıyor. Polis mührü çözülmüş; vapur bakım için Hasköy tersanesine gidiyor.'],
      [N, 'Köşkte Kaptan Hayri var; römorkörün halatı bağlanırken dümenin başında kıpırdamadan duruyor.'],
      [N, 'Kemal Usta iskele babasının dibinde, termosu yanında. Önlüğünün cebine elini sokuyor ama çıkarmıyor.'],
      ['kemal', 'Kaptan sabah bir zarf bıraktı bana. “Gazeteciye. Ben gelmezsem” dedi. Gelmezsem ne demek, ben de bilmiyorum.'],
      ['kemal', 'Vermeden önce bir şey görmem lazım. Sana güvenmem için.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bilmiyorum usta.', y: 0, cevap: 'Ben de bilmiyorum.' }, { t: 'Gelecek.', y: 1, cevap: 'İnşallah. Çayını koydum.' }, { t: 'Ver şunu.', y: -1, cevap: 'Acele etme.' }] }],
      next: 'f5h' },

    f5h: { set: 'vapur_guverte', mood: 'gergin', on: ['hayri'], lines: [
      [N, 'Kemal Usta’ya cevap veremeden römorkörün düdüğü çalıyor. Kaptan Hayri köşkün camını açıp sana el ediyor: “Gazeteci. Bir dakika. Yukarı.”'],
      [N, 'Kalas henüz kalkmamış. Koşup köşke çıkıyorsun. Kaptan dümenin başında; pervazda iki ince belli bardak duruyor, ikisi de boş.'],
      ['hayri', 'Gece yarısı Karaköy demiştim. Değişmedi. Ama önce biriyle konuşacağım. Rıza’nın hatırına.', 'k5_hayri_sakla'],
      ['hayri', 'Komiser’e söylemişsin. Kızmadım. Akşam bir memur gelecekmiş. Gelsin. Ben yine de biriyle konuşacağım.', 'k5_hayri_komiser'],
      ['hayri', 'Kemal’e bir zarf bıraktım. İçinde bir kâğıt var. Yirmi iki yıl önce imzaladığım bir kâğıt. Gelmezsem aç.'],
      [N, 'Kaptan kasketini çıkarıp çerçeveye bakıyor: “Son sefer de bir seferdir. R. Erk.” Sonra kasketini yeniden takıyor.'],
      ['hayri', 'Rıza’nın kızı bana yirmi iki yıldır bakamıyor. Ben de ona. Bu gece biri bakacak.']],
      ipucu: 'Kaptan bu gece biriyle konuşacak. Ona ne söylediğin, o konuşmaya nasıl gideceğini değiştirmeyebilir; ama seni değiştirir.',
      choices: [
        { t: '“Kaptanım, yalnız gitmeyin. Ben de geleyim.”', to: 'g6kanit', set: 'v6_kaptan_gel' },
        { t: '“Gece yarısı. Kalasın başında. Bekleyeceğim.”', to: 'g6kanit', set: 'v6_kaptan_bekle' }] },

    g6kanit: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Kaptan başını iki yana sallıyor. “Bazı konuşmalar iki kişiliktir” diyor ve seni merdivene doğru itiyor.', 'v6_kaptan_gel'],
      [N, 'Kaptan başını sallıyor. “Bekle” diyor. “Rıza da beklerdi.” Kalas kalkarken iskeleye atlıyorsun.', 'v6_kaptan_bekle'],
      [N, 'Vapur iskeleden ayrılırken Kaptan kasketine dokunup kalasın başındakilere selam veriyor; Kemal Usta’ya, sana. Sonra Haliç’e doğru küçülüp gidiyor.'],
      [N, 'Kemal Usta üç parmağını önlüğünün cebinde tutuyor, sana bakıyor.']],
      ipucu: 'Kemal Usta, Kaptan’ın seni gerçekten aradığını ya da Cemal’in onu gerçekten andığını görmek istiyor.',
      oyun: { tur: 'kanit', kim: 'kemal', soru: 'Kemal Usta’ya ne gösteriyorsun?', esyalar: [
        { id: 'telefon', ad: 'Kaptan’ın dünkü araması', t: 'Gece yarısına on kala kayıtlı olmayan bir numara. “Benim. Hayri.”', sonuc: 'dogru', tepki: 'Kemal Usta numaraya bakıyor. “Bu onun” diyor. “Kırk yılda beni bir kere aradı, o da yanlışlıkla.”' },
        { id: 'mektup', delil: 'cemal_mektup', sonuc: 'dogru', tepki: '“İlk adı Kemal Usta.” Kemal Usta kâğıda bakmıyor. “Biliyorum” diyor. “Kaptan da biliyor artık.”' },
        { id: 'kart', ad: 'Kıyı Haber basın kartı', t: 'Plastiği çatlamış, köşesi kalkmış.', sonuc: 'yanlis', tepki: 'Kemal Usta karta bakıyor. “Bundan herkeste var” diyor. Zarf önlüğünün cebinde kalıyor.' },
        { id: 'cay', ad: 'İki şekerli çay', t: 'Kemal Usta’nın az önce doldurduğu ince belli.', sonuc: 'komik', tepki: 'Bardağı kaldırıyorsun. Kemal Usta bakıyor. “Onu ben koydum” diyor. “Kanıt değil, ikram.” Yine de gülümsüyor.' }],
        sonucMetni: { dogru: 'Kemal Usta zarfı uzatıyor. Elinin üç parmağı zarfın üstünde bir an duruyor.', yanlis: 'Kemal Usta bir süre bekliyor. Sonra zarfı yine de çıkarıyor. Ama yavaş.', komik: 'Kemal Usta zarfı çıkarıyor. Ama önce çayını bitirmeni bekliyor.' } },
      choices: [
        { t: 'Kemal Usta’ya güven verdin.', to: 'f5z', sonuc: 'dogru', set: 'g6_zarf_emanet', adim: 'v6_kaptan.kemal' },
        { t: 'Kemal Usta tereddütle zarfı uzattı.', to: 'f5z', set: 'g6_zarf_tereddut' }] },

    f5z: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Zarf eski, köşeleri yumuşamış. Üstünde Kaptan’ın iri, yuvarlak yazısıyla yazılmış: “Gazeteciye. Ben gelmezsem.”'],
      [N, 'Zarfın ağırlığını avucunda tartıyorsun. İçinde birkaç kâğıt var; bir de sert, katlanmış bir şey.'],
      ['kemal', 'Kaptan gelmezsem dedi. Ama gece yarısı seninle buluşacağını da söyledi. Gelirse belki zarfı kendi açmak ister.']],
      ipucu: 'Kaptan bu zarfı “gelmezsem” diye bıraktı. Şimdi açmak, onun gelmeyeceğine inanmak olabilir.',
      choices: [
        { t: 'Zarfı hemen aç.', to: 'f5a', set: 'zarf_actin', delil: 'sozlesme_2004' },
        { t: 'Açma. Kemal Usta’da kalsın, Kaptan gece kendi açsın.', to: 'f5b', set: 'zarf_bekle', guven: { metin: +1 } },
        { t: 'Açma. Komiser’e götür.', to: 'f5c', set: 'zarf_komisere', guven: { komiser: +1 } }] },

    f5a: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'İçinden noterlik kâğıdı çıkıyor: “Beyoğlu 14. Noterliği, 12 Mart 2004.” Nazlı Erk, “Son Vapur” adlı romanının bütün haklarını Cemal Ulubay’a devrediyor.'],
      [N, 'Madde yedi: “Yayın tarihini yapımcı belirler.” Madde dokuz: “Yazarın adının kullanımı yapımcının takdirindedir.” Tanık: Hayri Kaya.'],
      [N, 'Kâğıdın arkasına Kaptan bir not iliştirmiş: “Bu kâğıdı yirmi iki yıl sakladım. Tanık oldum; tanıklık etmedim.”'],
      ['kemal', 'Tanık oldum, tanıklık etmedim. Ben de öyle yaşadım işte.']],
      next: 'f5x' },

    f5b: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Zarfı Kemal Usta’ya geri veriyorsun. Kemal Usta onu önlüğünün cebine koyup cebin düğmesini ilikliyor.'],
      ['kemal', 'Kaptan bunu görse sevinirdi. Kimse onun ne zaman gelip gelmeyeceğine karar vermesin.']],
      next: 'f5x' },

    f5c: { set: 'iskele', mood: 'iskele', on: ['kemal', 'komiser'], lines: [
      [N, 'Zarfı Kemal Usta’nın yanında Komiser’e teslim ediyorsun. Komiser zarfı açmadan şeffaf bir poşete koyup üstüne saat yazıyor.'],
      ['komiser', 'Teşekkür ederim. Bu akşam tersaneye bir memur gönderiyorum, Kaptan istesin istemesin. Siz de evde kalın.']],
      next: 'f5x' },

    f5x: { set: 'iskele', mood: 'iskele', on: ['bora'], lines: [
      [N, 'Kemal Usta’nın yanından ayrılırken iskelenin otoparkına eski, gri bir Alman arabası giriyor. Bora inip kapıyı çarpıyor.'],
      ['bora', 'Babamın arabası. Yirmi yıldır garajdaydı. Bu gece tersaneye gideceğim, Kaptan’la konuşacağım.'],
      ['bora', 'On biri kırkta babamın kapısını çaldığımı Kaptan köşkten görmüş. Tanıklık etsin istiyorum. Ben kapıyı çaldım, içeride kimse cevap vermedi.'],
      [N, 'Bora arabanın anahtarını parmağında çeviriyor. Elleri bugün titremiyor.', 'bora_gercek'],
      [N, 'Bora “Babam beni korumak istemişti, değil mi?” diye soruyor yine. Ona söylediğin yalan yüzüne bakıyor.', 'bora_yarim']],
      ipucu: 'Bora tersaneye gidecek. Ne dediğin, onun gece nerede olacağını belirler.',
      choices: [
        { t: '“Gitme Bora. Kaptan bu gece başka biriyle konuşacak.”', to: 'f5y', set: 'bora_uyardin' },
        { t: '“Kaçta orada olacaksın?”', to: 'f5y', set: 'bora_nerede' },
        { t: '“Sen bilirsin.” Yürüyüp git.', to: 'f5y', set: 'bora_gecistirdin' }] },

    f5y: { set: 'apartman', mood: 'gece', on: ['metin'], lines: [
      [N, 'Bora omuz silkiyor. “Kimse benim nerede olacağıma karar vermiyor artık” diyor ve arabaya biniyor.', 'bora_uyardin'],
      [N, 'Bora “On bir” diyor. “Tersanenin kapısında.” Arabaya binip gidiyor.', 'bora_nerede'],
      [N, 'Akşam dokuz. Eve dönüp panonun önüne oturuyorsun. Yusuf Reis’in anlattıklarını tek tek kâğıda yazıp iğneliyorsun: zarf, iki sahne, “benim vapurum.”'],
      [N, 'Metin’den bir mesaj geliyor: “Vapuru tersaneye bağladım, çıktım. Kaptan köşkte kalacakmış. ‘Biriyle konuşacağım’ dedi. Yüzü iyi değildi.”'],
      [N, 'Bir mesaj daha: “Saliha Teyze anneme telefon etmiş. ‘Gazeteci benim ekmeğimi aldı, evlenin’ diyormuş. Sorumluluk kabul etmiyorum.”', 'v6_sepet_ekmek'],
      [N, 'Bir mesaj daha: “Saliha Teyze sana kızgın. Gazeteyi geri yollamış, bulmacası yokmuş. Ben de ona kızgınım ama korkuyorum.”', 'v6_sepet_gazete'],
      [N, 'Bir mesaj daha: “Yarın sabah çay bahçesinde misin? İki şeker.”', 'k6_opus'],
      [N, 'Bir mesaj daha, çok kısa: “Kızgın mısın hâlâ?”', 'k6_sor'],
      [N, 'Saat dokuzu çeyrek geçiyor. Kaptan gece yarısı demişti. Ondan önce biriyle konuşacak. O biri kim, artık biliyor gibisin.']],
      ipucu: 'Gece yarısından önce bir telefon edebilirsin. Kimi aradığın, kimin nerede olduğunu öğrenmeni sağlar.',
      choices: [
        { t: 'Nazlı’yı ara: “Neredesiniz?”', to: 'f5n', set: 'nazliyi_aradin6' },
        { t: 'Kaptan’ı ara.', to: 'f5n', set: 'hayriyi_aradin' },
        { t: 'Metin’e yaz: “Yarın sabah çay bahçesindeyim.”', to: 'f5n', set: 'v6_metin_yaz', guven: { metin: +1 } }] },

    f5n: { set: 'apartman', mood: 'gece', on: ['nazli', 'hayri'], lines: [
      [N, 'Nazlı üçüncü çalışta açıyor. Arkada hiçbir ses yok; ne daktilo ne televizyon.', 'nazliyi_aradin6'],
      ['nazli', 'Evdeyim. Yazıyorum. Sonra çıkacağım. Kaptan’la buluşacağım; sana söylediğim gibi.', 'nazliyi_aradin6'],
      [N, '“Nerede?” diye soruyorsun. Nazlı bir an susuyor. “Karaköy’de” diyor. “Kalasın başında.” Sonra telefonu kapatıyor.', 'nazliyi_aradin6'],
      [N, 'Kaptan’ın telefonu çalıyor, çalıyor. Sonunda açılıyor; hattın öbür ucunda yalnızca rüzgâr ve bir tekneye vuran dalga sesi var.', 'hayriyi_aradin'],
      ['hayri', 'Gazeteci. Gece yarısı. Söz verdik. Şimdi meşgulüm; bir şans veriyorum.', 'hayriyi_aradin'],
      [N, 'Metin bir kalp gönderiyor, sonra hemen arkasından bir çay bardağı. Gülüyorsun; bu gece ilk kez.', 'v6_metin_yaz']],
      next: 'f6' },

    f6: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Gece on bir buçuk. Karaköy iskelesine geri dönüyorsun. Kaptan’a söz vermiştin: gece yarısı, kalasın başı.', 'k5_hayri_sakla'],
      [N, 'Gece on bir buçuk. Komiser evde kalmanı söyledi ama Karaköy’e geri dönüyorsun. Kaptan gece yarısı demişti.', 'k5_hayri_komiser'],
      [N, 'İskele bomboş. Simitçinin tentesi kapalı, gişenin ışığı sönük. Kalasın durduğu yerde yalnızca su var.'],
      [N, 'Kemal Usta’nın dün gösterdiği banka oturuyorsun. Tahtasında Kaptan’ın yıllar önce çakıyla çizdiği üç çizgi dumanlı vapur var. Saatin on biri kırk gösteriyor.']],
      next: 'g6ara' },

    g6ara: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Kaptan hâlâ yok. Beklerken iskeleye bakıyorsun.']],
      ipucu: 'Kaptan her akşam bu iskeleye geliyordu. Bugün de gelmiş olabilir.',
      oyun: { tur: 'ara', soru: 'Kaptan bugün de buraya geldi mi? İskeleye bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'fener', ad: 'Yelken direği', t: 'Direğin dibinde bugünden bir izmarit. Kaptan bugün de gelmiş, vapur yokken bir saat boş suya bakmış.' },
          { yer: 'gise', ad: 'Kıyıdaki bina', t: 'Binanın camındaki tarifenin köşesine yuvarlak bir el yazısıyla kurşun kalem: “Hasköy. Bakım. Son.” Kaptanın yazısı.' },
          { yer: 'tabure', ad: 'Zincir', t: 'Kemal Usta’nın oturduğu babanın dibinde, zincirin yanında bir kibrit kutusu. Üstünde bir damga: Hasköy Tersanesi.' },
          { yer: 'can', ad: 'Beyaz tekne', bos: true, t: 'Beyaz teknenin kıçında “Nilüfer Hanım” yazıyor. Vapur gitmiş, adı bir teknede kalmış.' },
          { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Suda, kalasın her gece durduğu yerde yosun tutmuş iki kazık var. Kalas yok. Kazıklar bekliyor.' }],
        sonucMetni: { tamam: 'İzmarit, bir kurşun kalem, bir kibrit kutusu. Kaptanın aklı bütün gün Hasköy’deymiş.', eksik: 'İskele bomboş. Balıkçı oltasını bir kez kaldırıp indiriyor.' } },
      choices: [
        { t: 'Kaptan’ın izini buldun.', to: 'f6b', sonuc: 'tamam', set: 'g6_iz_haskoy', adim: 'v6_kaptan.iz' },
        { t: 'İskelede bir şey bulamadın.', to: 'f6b', set: 'g6_iz_yok' }] },

    f6b: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      [N, 'Kaptanın aklı bütün gün Hasköy’deymiş. Belki gece yarısı da oradan gelecek.', 'g6_iz_haskoy'],
      [N, 'Gece yarısı geçiyor. On ikiyi beş, on ikiyi on. İskele hâlâ bomboş; saçağın altında da, bankta da senden başka kimse yok.'],
      [N, 'On ikiyi yirmi geçe telefonun çalıyor. Metin. Arkada bir taksinin radyosu ve korna sesi.'],
      ['metin', 'Tersane bekçisi aradı beni, on ikiyi on yedi geçe. Vapuru akşam ben bağladım, numaram onda.'],
      ['metin', 'Kaptan suya düşmüş. Kalasla vapurun arasına. Ben gidiyorum, taksideyim. Sen de gel. Çabuk.']],
      ipucu: 'Bir kaptan suya düştü. Nereye koştuğun, sabaha kadar kimin yanında olacağını belirler.',
      choices: [
        { t: 'Bir taksi çevir, Hasköy’e koş.', to: 'f6c', set: 'tersaneye_kostun', guven: { metin: +1 } },
        { t: 'Önce Komiser’i ara, sonra yola çık.', to: 'f7', set: 'komisere_tersane', guven: { komiser: +1 } }] },

    f6c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Karaköy’ün köşesinde tek bir taksi bekliyor. Şoför camı indirip dinliyor, sonra başını iki yana sallıyor.'],
      [N, '“Hasköy mü, bu saatte? Kasımpaşa’da kaza var, sahil yolu kilit. Yarım saatte gidemeyiz.”'],
      [N, 'Telefonun ekranında harita kıpkırmızı. Kazanın ötesi açık; Kasımpaşa’ya koşarak on beş dakika.']],
      soru: 'Hasköy’e nasıl gidiyorsun?',
      ipucu: 'Hızlı olan yol her zaman kısa olan yol değil. Ne zaman vardığın, ne göreceğini belirler.',
      choices: [
        { t: 'Kasımpaşa’ya kadar koş, kazanın ötesinde taksi bul.', to: 'f7', set: 'v6_kopru_kostun' },
        { t: '“Tepebaşı’ndan dolan. Ne yazarsa öderim.”', to: 'f7', set: 'v6_taksi_dolan' }] },

    f7: { set: 'iskele', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Kasımpaşa’ya kadar koşuyorsun; kazanın ötesinde bir minibüs şoförü seni tersaneye kadar bırakmayı kabul ediyor. Ciğerlerin yanıyor. Komiser’in arabası kapıdan seninle aynı anda giriyor.', 'v6_kopru_kostun'],
      [N, 'Taksi Tepebaşı’ndan dolanıyor. Taksimetre dört yüzü geçerken şoför “Geçmiş olsun” deyip yarısını alıyor. Polis arabaları senden önce gelmiş.', 'v6_taksi_dolan'],
      [N, 'Komiser ilk çalışta açıyor. “Biliyorum” diyor. “Yoldayım. Siz de gelin; ama hiçbir şeye dokunmayın.”', 'komisere_tersane'],
      [N, 'Hasköy tersanesinin projektörleri kara suyu bembeyaz yapıyor. Kalasla vapurun arasında bir örtü var, örtünün altından bir çift lastik ayakkabı görünüyor.'],
      [N, 'Metin sırılsıklam, kalasın dibinde oturuyor. Avucu kesilmiş, kan parmaklarının arasından damlıyor. Polis dalgıcı beklerken suya kendisi atlamış.'],
      ['komiser', 'Yine siz. Her cesedin başında siz varsınız. Bu sefer benimle yarış etmişsiniz.', 'v6_kopru_kostun'],
      ['komiser', 'Yine siz. Her cesedin başında siz varsınız.', '!v6_kopru_kostun'],
      ['komiser', 'Akşam dokuzda buraya bir memur gönderdim. Kaptan “İyiyim, git” demiş. Memur da gitmiş.', 'k5_hayri_komiser'],
      ['komiser', 'On biri kırkta Kaptan’ın kendi telefonundan 112 aranmış. Bir kadın sesi. On biri beşte de o telefondan bir arama yapılmış; rehberde adı “Rıza’nın kızı.”'],
      [N, 'Örtünün kenarından Kaptan’ın lacivert ceketi görünüyor. Sol göğüs cebinin düğmesi açık, cep bomboş.'],
      ['komiser', 'Beş dakikanız var. Bakın ama dokunmayın. Sonra beni dinleyeceksiniz.']],
      ipucu: 'Bir el, bir masa, bir iz. Hangisine baktığın, neyi kanıtlayabileceğini belirler.',
      choices: [
        { t: 'Örtünün kenarından Kaptan’ın bileğine bak.', to: 'f7a', set: 'bilege_baktin', delil: 'bilek_izi' },
        { t: 'Vapurun köşküne çık, masaya bak.', to: 'f7b', set: 'koske_baktin' },
        { t: 'Kalasın tahtalarına eğil.', to: 'f7c', set: 'kalasa_baktin', delil: 'pecete' }] },

    f7a: { set: 'iskele', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kaptan’ın sağ bileğinde dört küçük oval morluk ve bir büyük morluk var. İnce parmaklı bir el onu sıkıca tutmuş.'],
      ['komiser', 'Biri onu tutmuş. Ya çekmek için, ya bırakmak için. Bunu bize Adli Tıp söyleyecek.']],
      next: 'f8' },

    f7b: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Köşkte pervazın üstünde iki çay bardağı duruyor. Biri içilmiş, öbürü dolu ve soğuk.'],
      [N, 'Seyir defteri açık. Son satırda iri, yuvarlak bir yazı var: “Rıza’nın kızına bir şans.” Sonraki sayfa taze yırtılmış.'],
      ['komiser', 'Alttaki sayfaya kalemin izi geçmiş. Bastırarak yazan bir adammış. Laboratuvar okuyacak, bir iki hafta sürer.']],
      next: 'f8' },

    f7c: { set: 'iskele', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kalasın ıslak tahtalarında küçük, düz tabanlı, topuksuz bir ayak izi kalasın ortasına kadar gidip dönüyor.'],
      [N, 'Tahtaların arasına sıkışmış dört kez katlanmış ıslak bir peçete var. Kenarları tırnakla bastırılmış.'],
      ['komiser', 'Peçete. Herkes dört kere katlamaz. Perşembe gecesi sürgülü kapının rayında da bir tane vardı.']],
      next: 'f8' },

    f8: { set: 'iskele', mood: 'gergin', son: true, on: ['metin', 'komiser'], lines: [
      [N, 'Otoparkın çamurunda geniş lastik izleri var; biri arabasını buraya çekip sonra gitmiş. İzlerin içi çoktan suyla dolmuş.'],
      ['metin', 'Saat on bir buçukta buradaydım deseler inanma. Ben senin… Neyse. Ben başka yerdeydim.'],
      [N, 'Metin cümlesini bitirmeden avucunu sargıya bastırıyor. Gözünü kaçırıyor.'],
      [N, 'Saat biri sekiz var. Telefonun titriyor; ekranda “N” yazıyor.'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar.”'],
      [N, 'Sen o saatte Karaköy’deydin. Kalasın başında, bankta, saçağın altında. İskele bomboştu.'],
      [N, 'Mesajı Komiser’e göstermek için başını kaldırıyorsun. Komiser örtünün başında diz çökmüş, Kaptan’ın kasketini sudan çıkarıyor.'],
      [N, 'Telefonu cebine koyuyorsun. Ekranın ışığı cebinin içinde bir süre daha yanıyor.']],
      gelecek: 'Bir 112 kaydı, bir otopsi ve gözaltına alınan biri. Nazlı neden yalan söylüyor?' }
  }
};
