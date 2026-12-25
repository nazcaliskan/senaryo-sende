import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 4: "Beyaz Vapur"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: iskele, gazino, gazino_ust. KARAKTERLER: kadir, sahin, leyla, halit, ferit, saniye, nejat, rustem, tahsin.
// Gün 1 (yangın sabahı). Okunan önceki bayraklar: k3_ezan_isim / _bekle, k3_zarf_al, k2_nejat_koru / _ver, k2_rustem_evet, k1_kefil_kadir.
// Büyük kararlar: k4_ambar_gir / k4_kova (d1), k4_tespih_sende / _sahin / _saniye (d6).

export const cast = {};

export const bolum4 = {
  start: 'd0',
  gorevler: [
    { id: 'r4_ambar', ad: 'Küllerin arasında', alt: 'Ambar yandı. Yangını kimin, neden çıkardığını öğren. Yedi günün ilk günü bu.',
      adimlar: [{ id: 'yangin', ad: 'Yangında bir şey kurtar' }, { id: 'iskele', ad: 'İskeledeki izlere bak' }, { id: 'ferit', ad: 'Ferit’i tanı' },
        { id: 'saniye', ad: 'Eksik şişeleri sor' }, { id: 'rustem', ad: 'Rüstem’i konuştur' }], gerek: 3,
      odul: { guven: { kadir: +1 }, not: 'Kadir Baba sana daha çok güveniyor · ipucu: o vapur tarifede yoktu, kaptan da kendi kendine yanaşmaz.' } }],
  onceki: [
    ['Ezan okundu, tespih masaya döndü. Sonra Eski Ambar yanmaya başladı.'],
    ['Ezanda Tahsin ile Rüstem’in adlarını herkesin önünde söyledin.', 'k3_ezan_isim'],
    ['Ezanda adları söylemedin; hesap ertelendi.', 'k3_ezan_bekle'],
    ['Tahsin’in zarfını aldın.', 'k3_zarf_al'],
    ['Tahsin’in zarfını geri çevirdin.', 'k3_zarf_ret']],
  nodes: {
    d0: { set: 'gazino_ust', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam dokuz. Üst kattaki odanın kapısı kilitli ama penceresi ardına kadar açık.'],
      [N, 'İçeride kimse yok. Yeşil çuhalı oyun masasının ortasında yüzü yukarı dönük tek bir iskambil kâğıdı duruyor.'],
      [N, 'Kenarları yanmış bir maça kızı.'],
      [N, 'Sabah beşte ise her yer alevdi.']],
      next: 'd1' },

    d1: { set: 'iskele', mood: 'yangin', bolum: 'Bölüm 4 · Beyaz Vapur', on: ['leyla', 'kadir', 'sahin'], soru: 'Ne yapıyorsun?', tepki: [{ satir: 4, secenekler: [{ t: 'Ben tutarım onu!', y: 1 }, { t: '(kovayı bırak)', y: 0 }, { t: 'Duymaz ki!', y: -1 }] }], lines: [
      [N, 'Eski Ambar’ın çatısı alev alev yanıyor. Kiremitler bir bir çatlayıp denize düşüyor; iskelede herkes bağırıyor.'],
      [N, 'İki ailenin adamları kovalarla koşuşturuyor, ama herkes kendi başına koşturduğu için su yangına yetişmiyor.'],
      [N, 'Leyla birden kalabalığın arasından fırlayıp ambarın kapısına doğru koşuyor.'],
      ['leyla', 'Dedemin kasası! İçeride dedemin kasası var!'],
      ['sahin', 'Leyla! Dur!'],
      [N, 'Kapının içi duman dolu. Bir yanda Leyla ve yanan kapı, öbür yanda iki ailenin dağınık adamları ve kovaları var.']],
      ipucu: 'İçeri girersen içeride ne olduğunu görürsün ama canın yanabilir. Dışarıda kalırsan iki aileyi aynı işe koşarsın.',
      choices: [
        { t: 'Leyla’nın peşinden dumanın içine dal.', to: 'd1b', set: 'k4_ambar_gir', adim: 'r4_ambar.yangin', delil: 'yag_sisesi', guven: { leyla: +1 },
          buyuk: 'Yanan ambara girdin. Elindeki yanık birkaç gün geçmeyecek.' },
        { t: 'Leyla’yı kapıda yakala, sonra iki ailenin adamlarını tek sıraya diz.', to: 'd1b', set: 'k4_kova', adim: 'r4_ambar.yangin', guven: { sahin: +1, kadir: +1 },
          buyuk: 'İki ailenin adamları yangında aynı kova zincirinde durdu. Bunu kimse unutmayacak.' }] },

    d1b: { set: 'iskele', mood: 'yangin', on: ['leyla', 'kadir', 'sahin'], lines: [
      [N, 'İçerisi cehennem gibi sıcak. Leyla yerdeki demir kasanın kapağına uzanmış, iki eliyle kaldırmaya çalışıyor.', 'k4_ambar_gir'],
      [N, 'Onu belinden tutup çekerken ayağın bir şeye takılıyor: ağzı bezle tıkanmış, yarısı erimiş bir şişe. Etiketinde Yakamoz yazıyor.', 'k4_ambar_gir'],
      [N, 'Şişeyi kapıp Leyla’yla birlikte dışarı fırlıyorsun. Sağ avucun yanmış, deri kızarıp kabarmış.', 'k4_ambar_gir'],
      [N, 'Leyla’yı kapıda yakalıyorsun. Çırpınıyor, sonra omzuna yaslanıp öksürmeye başlıyor.', 'k4_kova'],
      [N, 'İki ailenin adamlarını denizden kapıya kadar tek sıraya diziyorsun. Kova elden ele geçiyor: bir Kadir Baba’nın adamı, bir Şahin Reis’in.', 'k4_kova'],
      [N, 'Bir ara bakıyorsun; zincirin en başında, denize en yakın yerde Kadir Baba ile Şahin Reis yan yana kova taşıyor.', 'k4_kova'],
      [N, 'Saat yediye doğru çatı içine çöküyor. Alevler sönüyor, geriye siyah taş duvarlar ve dumanı tüten bir enkaz kalıyor.'],
      ['kadir', 'Kırk yıl bu ambarın önünden geçtim. Bir gün böyle biteceğini hiç düşünmezdim.'],
      [N, 'İskelenin ucunda, bir halat yığınının üstünde ambarın gece bekçisi İlyas oturuyor. Yetmişine yakın, elleri titriyor. Ceketi kupkuru; yangında bir damla su değmemiş.'],
      [N, 'Seni görünce yerinden kalkmak istiyor, beceremiyor. “Ben yoktum” diyor, sormadan. “Biri bana para verdi, ‘kahvede otur’ dedi. Ben de oturdum.”'],
      [N, 'Avucunu sıkı sıkı kapatmış, içinde bir şey var. Kadir Baba’nın adamlarından ikisi şimdiden ona doğru yürüyor.']],
      ipucu: 'İlyas’ı kim önce bulursa, avucundakini de o görür.',
      choices: [
        { t: 'Adamların önüne geç: “Ona kimse dokunmayacak. Anlat İlyas Amca.”', to: 'd1c', set: 'bekci_koru' },
        { t: '“Komiser gelince ona anlatacaksın. Ben yanında olacağım.”', to: 'd1c', set: 'bekci_halit' },
        { t: 'Adamlara bırak. Sen Leyla’nın yanına dön.', to: 'd1c', set: 'bekci_birak' }] },

    d1c: { set: 'iskele', mood: 'safak', on: ['kadir'], lines: [
      [N, 'İlyas avucunu açıyor: buruşmuş beş yüz lira ve bir şeker kâğıdı. “Parayı veren topallıyordu” diyor. “Bir de bunu verdi, çay yanına.” Kâğıtta mavi bir dümen var.', 'bekci_koru'],
      [N, 'İlyas başını sallıyor, avucunu açmıyor. “Komisere” diyor. “Polise anlatırım. Bu adamlara anlatırsam beni de yakarlar.”', 'bekci_halit'],
      [N, 'Adamlar İlyas’ı kolundan tutup yokuşa çıkarıyor. Arkandan yaşlı bir adamın “Ben yoktum!” diye bağırdığını duyuyorsun.', 'bekci_birak'],
      [N, 'Denizden ilk martılar dönüyor. Dumanın rengi artık beyaza dönmüş.']],
      next: 'd2' },

    d2: { set: 'iskele', mood: 'safak', on: ['halit', 'kadir'], tepki: [{ satir: 5, secenekler: [{ t: 'Buradaydım Komiserim.', y: 1, cevap: 'Burası geniş bir yer evladım.' }, { t: '(Kadir Baba’ya bak)', y: 0 }, { t: 'Siz neredeydiniz?', y: -1, cevap: 'Yatağımdaydım. Onu da yazdım.' }] }], lines: [
      [N, 'Sabahın ilk ışığında iskeleye eski bir polis arabası yanaşıyor. İnen adam altmışlarında, başında fötr şapka, kulağının arkasında bir kurşun kalem var.'],
      [N, 'Elindeki termostan bir kapağa çay dolduruyor ve yanmış ambara bir süre bakıyor.'],
      ['halit', 'Komiser Halit. Yirmi yıl önce Yakamoz’da bir masa devrildiğinde tutanağı ben yazmıştım. Genç polistim o zaman.'],
      ['halit', 'Yazmak ucuz, kanıtlamak pahalı. Emekliliğime bir yıl kala pahalı işlerle uğraşmak istemem. Ama bu yangın kendi kendine çıkmamış.'],
      [N, 'Kalemini kulağından alıp ucunu diliyle ıslatıyor ve sana dönüyor.'],
      ['halit', 'Gece neredeydin evladım?']],
      ipucu: 'Komiser her cevabı yazacak. Ona verdiğin ilk cevap, bundan sonra sana nasıl bakacağını belirler.',
      choices: [
        { t: '“Gazinodaydım. Bütün gece. Bir tespih kayboldu, onu arıyordum.”', to: 'd2b', set: 'halite_dogru', guven: { sahin: +1 } },
        { t: '“Bir şey görmedim Komiserim.”', to: 'd2b', set: 'halite_sus', guven: { kadir: +1 } },
        { t: 'Kadir Baba’ya bak, cevabı o versin.', to: 'd2b', set: 'halite_kadir' }] },

    d2b: { set: 'iskele', mood: 'safak', on: ['halit', 'kadir'], lines: [
      ['halit', 'Tespih. Yazdım. Bir tespih için bir gece uyunmaz, bir ambar için de uyunmaz. İkisi aynı gecede olunca ben merak ederim.', 'halite_dogru'],
      ['halit', 'Görmedin. Yazdım. Bu semtte kimse bir şey görmez zaten. Ben de bu yüzden hâlâ emekli olamadım.', 'halite_sus'],
      ['kadir', '{Kh} benimleydi Halit. Bütün gece. Ben kefilim.', 'halite_kadir'],
      [N, 'İlyas Komiser’in yanına gelip avucunu açıyor: beş yüz lira, bir şeker kâğıdı. “Parayı veren topallıyordu” diyor. Komiser kâğıdı bir zarfa koyuyor.', 'bekci_halit'],
      ['halit', 'Topal bir adam, mavi bir şeker kâğıdı. Yazdım. Bir bekçiyi beş yüze satın alan, ambarı kaça yakar?', 'bekci_halit'],
      ['halit', 'Sen kefilsin. Yirmi yıl önce de kefildin. Yazdım.', 'halite_kadir'],
      [N, 'Komiser’in adamlarından biri enkazdan ağzı bezli, yarısı erimiş bir şişe çıkarıp ona uzatıyor.', 'k4_kova'],
      [N, 'Komiser senin elinden aldığı yarısı erimiş şişeye bakıyor. Yanık avucuna da bir göz atıyor.', 'k4_ambar_gir'],
      ['halit', 'Yakamoz. Gazinonun şişesi. Gaz yağı. Bulduklarıma bakılırsa bir tane değil, en az üç.'],
      [N, 'Şişeyi bir naylon torbaya koyuyor. Sonra başını kaldırıp denize bakıyor.']],
      next: 'd3', delil: 'yag_sisesi' },

    d3: { set: 'iskele', mood: 'safak', on: ['ferit', 'halit', 'leyla'], lines: [
      [N, 'Denizden bir düdük sesi geliyor. Beyaz, eski ama pırıl pırıl bir vapur, yanmış iskelenin dibine yanaşıyor. Bordasında “Beyaz Körfez” yazıyor.'],
      [N, 'İskele tahtası atılıyor ve krem rengi takım elbiseli bir adam iniyor. Kırklarında, saçları özenle taranmış, elinde bir şemsiye var.'],
      ['ferit', 'Günaydın. Ben Ferit. Mavi Körfez’in sahibiyim. Kâğıtta bu ambarın sahibi de benim.'],
      [N, 'Kimse bir şey söylemiyor. Ferit cebinden bir makbuz çıkarıp parmaklarıyla küçük bir kâğıt kayık katlamaya başlıyor.'],
      ['ferit', 'Yazık olmuş. Sigortalıydı, merak etmeyin. Kimse zarar görmeyecek.'],
      [N, 'Sonra Leyla’yı görüyor ve kayığı katlamayı bırakıyor.'],
      ['ferit', 'Leyla. Floransa’dan beri görmedim seni. Atölyene getirdiğim saat hâlâ çalışıyor.'],
      ['leyla', 'O saati bana bahane olsun diye getirmiştin. Biliyordum.']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Floransa mı?', y: 1, cevap: 'Leyla’ya sorun. O daha iyi anlatır.' }, { t: '(Leyla’ya bak)', y: 0 }, { t: 'Saatini kendin onar.', y: -1, ifade: 'kizgin', cevap: 'Onarmayı bilen birine götürmek daha keyifli.' }] }],
      next: 'd4' },

    d4: { set: 'iskele', mood: 'safak', on: ['ferit', 'halit'], lines: [
      [N, 'Ferit kâğıt kayığı bitirip yanmış iskelenin kenarından suya bırakıyor. Kayık bir süre dönüyor, sonra akıntıya kapılıyor.'],
      ['ferit', 'Siz Kadir Bey’in sağ kolusunuz, değil mi? Adınızı duydum. Bu semtte her şey duyuluyor.'],
      [N, 'Gişenin tezgâhından bir kesme şeker alıp kâğıdıyla birlikte cebine atıyor. Kâğıtta mavi bir dümen var.'],
      [N, 'İlyas’ın avucundaki kâğıt da aynıydı. Mavi dümen.', 'bekci_koru'],
      [N, 'Komiser’in zarfındaki şeker kâğıdı da aynı. Halit cebindeki zarfa dokunuyor, bir şey demiyor.', 'bekci_halit'],
      [N, 'Gece ışıksız geçen vapurun bu vapur olduğunu biliyorsun. Ama elinde bunun kâğıdı yok.']],
      ipucu: 'Ferit konuşmayı seviyor. Ona soru sorarsan cevap verir, ama her cevabı bir hamledir.',
      choices: [
        { t: '“Gece saat beş buçukta bu vapur neredeydi Ferit Bey?”', to: 'd4b', set: 'ferite_soru', adim: 'r4_ambar.ferit' },
        { t: 'Bir şey söyleme. Ellerini, kayığı, şekeri izle.', to: 'd4b', set: 'ferit_izle', adim: 'r4_ambar.ferit' },
        { t: 'Komiser’e dön: “Komiserim, bu vapurun gece seyrini yazar mısınız?”', to: 'd4b', set: 'ferit_polise', adim: 'r4_ambar.ferit', guven: { sahin: +1 } }] },

    d4b: { set: 'iskele', mood: 'safak', on: ['ferit', 'halit'], lines: [
      ['ferit', 'Benim vapurum geceleri uyur. Kaptanı da uyur. Babamın bu şehirde kırk yıllık bir hesabı vardı. Ben hesapları gece değil, gündüz kapatırım.', 'ferite_soru'],
      [N, 'Ferit kayığı katlarken parmakları hiç acele etmiyor. Şekeri kâğıdıyla cebine koyuyor, kâğıdı atmıyor. Sigara içmiyor ama ceketinden tütün kokusu geliyor.', 'ferit_izle'],
      ['halit', 'Yazarım evladım. Seyir defteri diye bir şey var. Kaptanlar her yanaşmayı yazar.', 'ferit_polise'],
      ['ferit', 'Defterimiz tadilatta Komiserim. Vapur da tadilattaydı. Sabah çıktık.', 'ferit_polise'],
      [N, 'Ferit şapkasını hafifçe kaldırıp vapuruna dönüyor. Komiser kalemini kulağına geri takıyor.'],
      ['halit', 'Bu iskelede kimse bir şey görmez. Ama iskele görür. Bir bak bakalım evladım, ben bakmaya üşeniyorum.']],
      next: 'g4ara' },

    g4ara: { set: 'iskele', mood: 'safak', lines: [
      [N, 'Komiser termosundan bir kapak daha çay dolduruyor. Sen de yanmış iskelenin tahtalarına, gişeye, direklere bakıyorsun.']],
      ipucu: 'Bir vapur bir iskeleye yanaşınca halat bağlar. Kıyıdaki gişe de tarifeyi yazar.',
      oyun: { tur: 'ara', soru: 'Gece bu iskeleye kim yanaştı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'gise', ad: 'Kıyıdaki gişe', t: 'Kıyıdaki binanın camındaki tarifede sabah beşle yedi arası bomboş. Bu iskeleye o saatte hiçbir vapur yanaşmaz.' },
          { yer: 'fener', ad: 'Yelken direği', t: 'Direğin dibinde taze bir halat sürtüğü var. Boya yeni sıyrılmış, tahta hâlâ ıslak.' },
          { yer: 'tabure', ad: 'Zincir', t: 'Zincirin halkasına Komiser’in defterinden kopmuş bir yaprak takılmış: büyük harflerle “VAPUR? SAAT?” yazıyor.' },
          { yer: 'kova', ad: 'Yüzer iskele', bos: true, t: 'Yüzer iskelede gece yangında kullanılan kovalardan biri. İçinde yarım kova deniz suyu ve bir yengeç var.' },
          { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Suyun üstünde kömür lekeleri yüzüyor. Herkes yangından sonra elini burada yıkamış.' }],
        sonucMetni: { tamam: 'Boş bir tarife, taze bir halat izi. Gece bu iskeleye tarifede olmayan bir vapur yanaşmış.', eksik: 'Komiser çayını bitirdi. İskelenin her yerine bakamadın.' } },
      choices: [
        { t: 'İskeledeki izleri buldun.', to: 'd5', sonuc: 'tamam', adim: 'r4_ambar.iskele', set: 'g4_iz_tam' },
        { t: 'İskeleye yarım baktın.', to: 'd5', set: 'g4_iz_eksik' }] },

    d5: { set: 'iskele', mood: 'safak', on: ['halit', 'leyla', 'ferit'], lines: [
      ['halit', 'Halat izi. Boş tarife. Yazdım. Bunu bir hâkime anlatmak için bir kâğıt daha lazım, ama yazdım.', 'g4_iz_tam'],
      [N, 'Komiser bir şey bulup bulmadığını sormuyor. Yalnızca “Göz yorgun, yarın yine bakarsın” diyor.', 'g4_iz_eksik'],
      [N, 'Ferit vapurunun basamağında durmuş, Leyla’ya yeni katladığı bir kâğıt kayık uzatıyor.'],
      ['ferit', 'Hatıra olsun. Yanmış bir ambarın önünde insan hatıra ister.'],
      [N, 'Leyla kayığı almıyor ama elini de geri çekmiyor. Ferit kayığı onun parmaklarının ucunda tutuyor.']],
      ipucu: 'Leyla’nın Ferit’le bir geçmişi var. Araya girersen ona sahip çıkmış olursun, ya da onun yerine karar vermiş.',
      choices: [
        { t: 'Aralarına gir: “Hatıraya ihtiyacı yok Ferit Bey.”', to: 'd5b', set: 'ferit_kiskanc', guven: { leyla: -1 } },
        { t: 'Bekle. Leyla kendi cevabını versin.', to: 'd5b', set: 'leyla_cevap', guven: { leyla: +1 } },
        { t: 'Leyla’nın koluna gir: “Baban seni bekliyor.”', to: 'd5b', set: 'leylayi_aldi' }] },

    d5b: { set: 'iskele', mood: 'safak', on: ['leyla', 'ferit'], lines: [
      ['leyla', 'Ben kendi adıma konuşurum. Ama sağ ol.', 'ferit_kiskanc'],
      [N, 'Ferit gülümseyip kayığı kendi cebine koyuyor. Leyla’nın yüzü kızarıyor; kime kızdığını anlamıyorsun.', 'ferit_kiskanc'],
      [N, 'Leyla kayığı alıyor ve hiçbir şey demeden suya bırakıyor. Ferit kayığın batışını izliyor, sonra kahkaha atıyor.', 'leyla_cevap'],
      ['leyla', 'Floransa’da da böyle yapardım. Hâlâ öğrenemedin.', 'leyla_cevap'],
      [N, 'Leyla kolunu bırakmıyor. Birlikte yokuşa doğru yürürken Ferit’in arkanızdan baktığını hissediyorsun.', 'leylayi_aldi'],
      ['leyla', 'Babam beni beklemiyor. Ama sağ ol. Bunu söylediğin için.', 'leylayi_aldi'],
      [N, 'Vapur iskeleye bağlı kalıyor. Şahin Reis iki aileyi öğlen gazinoya çağırıyor.']],
      next: 'd5c' },

    d5c: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Gazinonun salonu duman kokuyor. Masa kurulmadan önce papağan Cevdet kafesinde bir aşağı bir yukarı yürüyor, durmadan aynı sesi çıkarıyor.'],
      [N, 'Sesi tanıyorsun, Komiser’in sesi bu: “Yazdım! Yazdım!” Komiser sabah gazinoya da uğramış olmalı; Cevdet onu dinlemiş. Garsonlar gülmemek için tepsileri yüzlerine kaldırıyor.'],
      [N, 'Şahin Reis’in adamları kapıda görünüyor. Birazdan iki aile bu salonda yedi günün racon’unu konuşacak.']],
      ipucu: 'Cevdet her şeyi tekrar eder. Bugün masada ne tekrar edileceğini sen seçebilirsin.',
      choices: [
        { t: 'Kafesin üstüne Saniye Hanım’ın bir örtüsünü at.', to: 'd5d', set: 'cevdet4_ort' },
        { t: 'Cevdet’e cebindeki bir cevizi ver, susarsa diye.', to: 'd5d', set: 'cevdet4_ceviz' },
        { t: 'Bırak konuşsun. Belki herkes biraz güler.', to: 'd5d', set: 'cevdet4_birak' }] },

    d5d: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Örtünün altından bir süre “Yazdım” sesi geliyor, sonra kesiliyor. Saniye Hanım vestiyerden bakıp başını sallıyor.', 'cevdet4_ort'],
      [N, 'Cevdet cevizi gagasıyla çevirip duruyor; kırmaya uğraşırken susuyor. Bu, ilk gece Kadir Baba’nın avucuna bıraktığı cevizdi.', 'cevdet4_ceviz'],
      [N, 'Cevdet konuşmaya devam ediyor. Bir garson dayanamayıp kıkırdıyor, Nejat ona bir bakış atıyor.', 'cevdet4_birak']],
      next: 'd6' },

    d6: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'tahsin?k3_ezan_bekle'], soru: 'Tespihi kim saklayacak?', lines: [
      [N, 'Öğlen. Masa yeniden kurulmuş ama örtüsü yok. Ortada mendile sarılı tespih duruyor.'],
      [N, 'Tahsin bu masada yok. Şahin Reis kardeşini konağa kapatmış, kapısına iki adam koymuş.', 'k3_ezan_isim'],
      [N, 'Rüstem’i sabaha karşı otogarda Kadir Baba’nın adamları yakalamış. Şimdi üst kattaki odada kilitli.', 'k3_ezan_isim'],
      [N, 'Tahsin her zamanki gibi ağabeyinin arkasında ayakta duruyor. Rüstem’i Kadir Baba üst kattaki odaya kilitlemiş, “Masa kurulana kadar” demiş.', 'k3_ezan_bekle'],
      ['sahin', 'Yedi gün. Yedi gün sonra aynı saatte bu masaya yeniden oturacağız. O zamana kadar kim ne yaptıysa ortaya çıkacak.'],
      [N, 'Köşedeki kafesten tek bir ses: “Yazdım!” Şahin Reis kafese bakıyor; masadakilerden biri öksürüp gülmesini saklıyor. Şahin Reis yüzüğünü çevirip devam ediyor.', 'cevdet4_birak'],
      [N, 'Kadir Baba kafese bakıyor; Cevdet onun cevizini gagasında çeviriyor. Sonra sana bakıyor, bıyığının altında bir şey kıpırdıyor.', 'cevdet4_ceviz'],
      ['sahin', 'Sen bu gazinoda kalacaksın. Kadir’in kefaleti seninle. Tespihi de biri yedi gün saklayacak.', 'k1_kefil_kadir'],
      ['sahin', 'Sen bu gazinoda kalacaksın. Kefil istemedin, kefaletin sensin. Tespihi de biri yedi gün saklayacak.', 'k1_kefil_kendin'],
      [N, 'Kadir Baba bir şey demiyor. İki reis de sana bakıyor; tespihi masadan kaldıracak eli sen seçeceksin.']],
      ipucu: 'Tespihi kim saklarsa yedi gün boyunca herkes onun peşinde olur.',
      choices: [
        { t: 'Tespihi kendi boynuna as: “Yedi gün bende.”', to: 'd6b', set: 'k4_tespih_sende', guven: { kadir: +1 },
          buyuk: 'Tespih yedi gün senin boynunda. Bunu herkes bilecek.' },
        { t: 'Tespihi Şahin Reis’e uzat: “Babanızın tespihi. Sizde kalsın.”', to: 'd6b', set: 'k4_tespih_sahin', guven: { sahin: +1 },
          buyuk: 'Tespihi Şahin Reis’e teslim ettin. Şahin Reis bunu unutmayacak.' },
        { t: '“Saniye Hanım’ın vestiyerinde dursun. Numarası deftere yazılsın.”', to: 'd6b', set: 'k4_tespih_saniye',
          buyuk: 'Tespihi Saniye Hanım’ın vestiyerine emanet ettin. Saniye Hanım bunu unutmayacak.' }] },

    d6b: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'saniye?k4_tespih_saniye'], lines: [
      [N, 'Tespihi boynuna asıyorsun. Kehribar taneler gömleğinin altında soğuk soğuk duruyor.', 'k4_tespih_sende'],
      ['kadir', 'Boynuna bir hedef astın {evlat}. Ama doğru boyuna.', 'k4_tespih_sende'],
      [N, 'Şahin Reis tespihi alıp bir süre avucunda tutuyor. Sonra paltosunun iç cebine koyuyor.', 'k4_tespih_sahin'],
      ['sahin', 'Babam bunu bana hiç vermedi. Hep masada dursun istedi. İlk kez bende.', 'k4_tespih_sahin'],
      [N, 'Saniye Hanım tespihi on bir numaralı askıya, eski kürkün yanına asıyor. Defterine yazıyor: “11. Hüsnü Reis’in tespihi. Emanet.”', 'k4_tespih_saniye'],
      ['saniye', 'Kırk yıldır bu askıdan bir şey kaybolmadı. Bu da kaybolmaz.', 'k4_tespih_saniye'],
      [N, 'Masa dağılıyor. Vestiyerin önünden geçerken Saniye Hanım seni yanına çağırıyor; yüzü bembeyaz.']],
      next: 'd7' },

    d7: { set: 'gazino', mood: 'gergin', on: ['saniye'], tepki: [{ satir: 4, secenekler: [{ t: 'Kırk bir yıl mı?', y: 1, cevap: 'Sen doğmamıştın evladım.' }, { t: '(defterine bak)', y: 0 }, { t: 'Yine mi kırk bir yıl?', y: -1, cevap: 'Yine. Çünkü bitmedi.' }] }], lines: [
      ['saniye', 'Komiser buraya da geldi. Mahzendeki gaz yağı şişelerini saydırdı. Üç şişe eksik.'],
      ['saniye', 'Mahzenin anahtarı iki kişide var. Biri Nejat’ta, biri bende. Ben bir hafta önce birine verdim. Vapur lambaları için dedi, sonra geri getirdi.'],
      [N, 'Kalemi parmaklarının arasında dönüyor ama hiçbir şey yazmıyor.'],
      [N, '“Kime verdin?” diye soruyorsun. Saniye Hanım defterini kapatıyor.'],
      ['saniye', 'Kırk bir yıl önce o salonun üst katında üç adam kâğıt oynadı. Üçüncü adamın adını o günden beri ağzıma almadım. Bunu da alamam.']],
      ipucu: 'Saniye Hanım bir şeyi saklıyor ama yalan söylemiyor. Ne sorduğun, ne kadar anlatacağını belirler.',
      choices: [
        { t: '“Üçüncü adam kimdi Saniye Hanım?”', to: 'd7b', set: 'saniye_ucuncu', adim: 'r4_ambar.saniye' },
        { t: '“Anahtarı kime verdiğini söylemek zorunda değilsin. Ama bir daha kimseye verme.”', to: 'd7b', set: 'saniye_anahtar', adim: 'r4_ambar.saniye', guven: { kadir: +1 } },
        { t: 'Bir şey sorma. Elini tezgâhın üstündeki eline koy.', to: 'd7b', set: 'saniye_birak', adim: 'r4_ambar.saniye' }] },

    d7b: { set: 'gazino', mood: 'gergin', on: ['saniye', 'nejat'], lines: [
      ['saniye', 'Kim olduğunu bilirsen o masada bir sandalyenin neden boş kaldığını da bilirsin. Daha değil evladım.', 'saniye_ucuncu'],
      [N, 'Saniye Hanım başını sallıyor. Anahtarı zincirinden çıkarıp sana uzatıyor: “Sende dursun.”', 'saniye_anahtar'],
      [N, 'Saniye Hanım elini çekmiyor. Bir süre öyle duruyorsunuz. Sonra burnunu çekip defterine dönüyor.', 'saniye_birak'],
      [N, 'Mutfak kapısında Nejat seni bekliyor. Elinde bir tepsi, tepside bir bardak çay.'],
      ['nejat', 'Senin için. Gece boyunca bir şey yemedin. Mahzene kim girdi, kim çıktı, bir kâğıda yazdım. Al.', 'k2_nejat_koru'],
      ['nejat', 'Çay. Benim mekânımda çaya hayır denmez. Başka bir şey isteme benden.', 'k2_nejat_ver'],
      [N, 'Nejat’ın kâğıdında tek bir satırın altı çizilmiş: “Geçen salı. Vapurdan bir tayfa. Saniye Hanım’ın anahtarıyla.”', 'k2_nejat_koru'],
      [N, 'Arka kapıdan biri Nejat’ın adını sesleniyor. Kapıda deri ceketli bir tahsildar, elinde küçük bir defter. Nejat tepsiyi bırakıp ellerini önlüğüne siliyor; elleri titriyor.'],
      [N, '“Haftalık” diyor tahsildar. “Ama bu hafta parayı ben almayacağım. Senedin sahibi değişti. Yeni sahibi kendisi gelecek.” Nejat “Kim?” diye soruyor, cevap gelmiyor.']],
      ipucu: 'Nejat’ın senetleri birinin elinden ötekine geçiyor. Kimin eline geçtiği, bütün yedi günü değiştirebilir.',
      choices: [
        { t: 'Tahsildarın önüne geç: “Kimin adına geldin? Adını söyle.”', to: 'd7c', set: 'tahsildar_sor' },
        { t: '“Kadir Baba’nın gazinosu bu. Yedi gün kimse kapı çalmayacak.”', to: 'd7c', set: 'tahsildar_kadir' },
        { t: 'Karışma. Nejat’ın borcu Nejat’ın.', to: 'd7c', set: 'tahsildar_birak' }] },

    d7c: { set: 'gazino', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Tahsildar defterini kapatıp cebine koyuyor. “Ben adını bilmem” diyor. “Ama parayı vapurda sayıyorlar. Beyaz vapurda.” Nejat duvara yaslanıyor.', 'tahsildar_sor'],
      [N, 'Tahsildar seni baştan aşağı süzüyor. “Yedi gün” diyor. “Ben söylerim. Ama yeni sahibi Kadir Baba’yı tanımaz.” Kapıyı çekip gidiyor.', 'tahsildar_kadir'],
      [N, 'Nejat cebinden buruşuk bir tomar çıkarıp sayıyor, eksik. Tahsildar sayılanı alıp “Eksiğini yeni sahibi sayar” diyor.', 'tahsildar_birak'],
      ['nejat', 'Benim halam bu sahnede şarkı söylerdi. Şimdi ben kendi mutfağımın kapısında borç sayıyorum.'],
      [N, 'Üst kattan bir yumruk sesi geliyor. Rüstem kilitli kapıyı dövüyor.']],
      next: 'd8' },

    d8: { set: 'gazino_ust', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Kapının kilidini açıp içeri giriyorsun. Rüstem yeşil çuhalı masanın kenarına oturmuş; gömleği is içinde, gözleri kan çanağı.'],
      ['rustem', 'Ortak, çıkar beni buradan. Dayım beni yedi gün burada tutarsa delireceğim.', 'k2_rustem_evet'],
      ['rustem', 'Gel bakalım. Elimi havada bırakan geldi. Bu sefer ne istiyorsun?', 'k2_rustem_hayir'],
      ['rustem', 'Ben yakmadım. Yemin ederim yakmadım. Ambarı sattık, evet, ama yakmak yoktu.'],
      [N, 'Ellerini yüzüne kapatıyor. Konuştukça sesi küçülüyor.'],
      ['rustem', 'Ambarda bir kasa vardı, iki anahtarla açılır. Bir hafta önce dayımın anahtarını gece halkadan aldım, sabah geri taktım. Öbürünü de Tahsin, ağabeyinin çekmecesinden almış.'],
      [N, 'Masanın yeşil çuhasına parmağıyla bir çizgi çekiyor.'],
      ['rustem', 'Kasayı birlikte açtık. İçinde kâğıtlar vardı. Tahsin aldı, bana göstermedi. “Bunlar Ferit’e gitmeyecek” dedi. O kadar.']],
      ipucu: 'Rüstem konuştu. Ona şimdi ne verdiğin, bir dahaki sefere konuşup konuşmayacağını belirler.',
      choices: [
        { t: 'Cebindeki son nane şekerini ona uzat.', to: 'd8b', set: 'rustem_seker', adim: 'r4_ambar.rustem' },
        { t: '“Bunu dayına sen anlatacaksın. Ben yanında olacağım.”', to: 'd8b', set: 'rustem_teslim', adim: 'r4_ambar.rustem', guven: { kadir: +1 } },
        { t: 'Bir şey söyleme. Kapıyı kilitle ve çık.', to: 'd8b', set: 'rustem_yalniz', adim: 'r4_ambar.rustem' }] },

    d8b: { set: 'gazino_ust', mood: 'gergin', on: ['rustem', 'kadir'], lines: [
      [N, 'Rüstem şekeri alıyor, kâğıdını açmadan avucunda sıkıyor. “Sağ ol kuzum” diyor, sesi çatlıyor.', 'rustem_seker'],
      [N, 'Rüstem başını kaldırıyor. Bir şey diyecek gibi oluyor, sonra yalnızca başını sallıyor.', 'rustem_teslim'],
      [N, 'Kapıyı kilitlerken arkandan Rüstem’in yeniden kapıyı yumrukladığını duyuyorsun.', 'rustem_yalniz'],
      [N, 'Koridorda Kadir Baba duruyor; seni bekliyormuş.'],
      ['kadir', 'Vapurun adı ne demiştin? Mavi Körfez mi?'],
      [N, '“Şirketin adı” diyorsun. Kadir Baba bir an duvara yaslanıyor.'],
      ['kadir', 'O bir şarkının adı. Kırk bir yıl önce o gece bu salonda çalan şarkının. Biri bunu bilerek seçmiş.']],
      next: 'd9' },

    d9: { set: 'gazino', mood: 'gece', on: ['leyla', 'saniye?k4_tespih_saniye'], lines: [
      [N, 'Akşam oluyor. Gazino kapalı, salon loş. Leyla sahnenin kenarına oturmuş, yanık avucuna merhem sürmek için seni bekliyor.', 'k4_ambar_gir'],
      [N, 'Akşam oluyor. Gazino kapalı, salon loş. Leyla sahnenin kenarına oturmuş, iki bardak çayla seni bekliyor.', 'k4_kova'],
      ['leyla', 'Dedemin kasasını bütün çocukluğum boyunca merak ettim. Babam “açılmayacak” derdi. Şimdi de yandı.'],
      ['leyla', 'Ferit’i Floransa’da tanıdım. Bir yıl boyunca her hafta atölyeme bozuk bir şey getirdi. Bir gün bir yüzük getirdi, onu almadım.'],
      [N, 'Tespihin taneleri gömleğinin altında birbirine sürtünüyor. Leyla sesi duyup boynuna bakıyor.', 'k4_tespih_sende'],
      ['saniye', 'Tespih yerinde evladım. Bir baktım, iki kez baktım.', 'k4_tespih_saniye'],
      ['leyla', 'Sana bir şey sorayım mı? Sen bu işin sonunda kimin tarafında olacaksın?']],
      ipucu: 'Leyla bir cevap istiyor. Yalan söylersen anlar.',
      choices: [
        { t: '“Gerçeğin tarafında. Sonra kim kalırsa.”', to: 'd10', set: 'leyla_gercek', guven: { leyla: +1 } },
        { t: '“Kadir Baba’nın. On iki yıldır öyle.”', to: 'd10', set: 'leyla_kadir', guven: { kadir: +1, leyla: -1 } },
        { t: '“Senin.” Sonra çayından bir yudum al.', to: 'd10', set: 'leyla_senin', guven: { leyla: +1 } }] },

    d10: { set: 'gazino', mood: 'gece', on: ['leyla', 'kadir'], lines: [
      ['leyla', 'İyi cevap. Babam da böyle derdi. Sonra kimse kalmazdı.', 'leyla_gercek'],
      [N, 'Leyla başını sallıyor. “Dürüstsün en azından” diyor ve çayını bitiriyor.', 'leyla_kadir'],
      [N, 'Leyla bir şey demiyor. Çay bardağını tabağına bırakırken eli eline değiyor ve çekmiyor.', 'leyla_senin'],
      [N, 'Saat dokuz. Üst kattan bir pencere çarpması geliyor, sonra derin bir sessizlik.'],
      [N, 'Kadir Baba merdivenin başında beliriyor. Cebinden Rüstem’in odasının anahtarını çıkarıp sana uzatıyor.'],
      ['kadir', 'Çocuğa yemek götür. Kapıyı da kilitle. Ben bakamıyorum ona.'],
      ['kadir', 'Bir de. Nejat’ın kapısına benim adımı koymuşsun. Koydun, tamam. Yedi gün taşıyacaksın.', 'tahsildar_kadir'],
      ['kadir', 'Nejat’ın senedi beyaz vapurda sayılıyormuş, duydum. O vapur bu sabahtan beri çok şey sayıyor.', 'tahsildar_sor']],
      next: 'd11' },

    d11: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], son: true, tepki: [{ satir: 5, secenekler: [{ t: 'Neden Baba?', y: 1, cevap: 'Yarın. Bu gece değil.' }, { t: '(kartı ona uzat)', y: 0 }, { t: 'Hile mi yaptın?', y: -1, cevap: 'Yaptım. Sebebini yarın söylerim.' }] }], lines: [
      [N, 'Odanın kapısı kilitli. Anahtarı çevirip içeri giriyorsun ve pencerenin ardına kadar açık olduğunu görüyorsun.'],
      [N, 'Rüstem yok. Pervazda bir nane şekeri kâğıdı, aşağıda yağmur borusu ve karanlık bir sokak var.'],
      [N, 'Yeşil çuhalı masanın ortasında yüzü yukarı dönük tek bir iskambil kâğıdı duruyor. Kenarları yanmış bir maça kızı.'],
      [N, 'Sağ alt köşesinde tırnakla açılmış küçük bir çentik var. Arkasını çeviriyorsun: “Kırk bir yıl. Hesap ortada.”'],
      [N, 'Arkandan Kadir Baba’nın ayak seslerini duyuyorsun. Kâğıdı görünce eşikte kalakalıyor; cevizler elinden yere düşüyor.'],
      ['kadir', 'Bu kâğıdı ben işaretledim.']],
      delil: 'isaretli_kart',
      gelecek: 'Kırk bir yıl önce bir gece bir maça kızı işaretlendi. Kadir Baba ilk kez anlatmaya hazır.' }
  }
};
