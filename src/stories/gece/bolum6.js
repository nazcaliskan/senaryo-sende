import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 6: "Havuzun Altında"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Çarşamba, 10 Kasım: Bahçıvan İsmail'in 1971 defteri, Orhan'ın işçilerle havuzu açma girişimi, ızgaranın üstünde yığılan
// Salih, hastanede Salih'in büyük harfli notu ve krizantemli Tayfun, Kerem'in araştırması, hastane bahçesinde Feride,
// gece tepsi ve Nermin'in istediği işaret, deniz duvarındaki delik, dehlizdeki kapüşonlu yabancı.
// Bitiş: dehlizde oyulmuş delikten sarnıç kubbesi; öbür yanda kilitli küçük demir kapı, kireçle "LEMAN BURADA KALDI" (`son: true`).
// Mekânlar: mahzen, bahce, hastane, iskele.
// Büyük kararlar: k6_tayfun_tehdit / k6_tayfun_dinle / k6_tayfun_kov (f3b, hastanede Tayfun),
//   k6_dehliz_kovala / k6_dehliz_seslen / k6_dehliz_kapi (f8, dehlizdeki yabancı).
// Okunanlar: k4_not_*, k5_plan_*, k5_feride_*, k4_tayfun_al.

export const bolum6 = { start: 'g6soguk',
  onceki: [
    ['Orhan’ın planını gizlice fotoğrafladın: havuzun altında bir sarnıç.', 'k5_plan_foto'],
    ['Orhan’a sarnıcı sordun. Artık bildiğini biliyor.', 'k5_plan_sor'],
    ['Orhan’ı bahçeden Kerem’e çıkarttırdın.', 'k5_plan_kerem'],
    ['Feride’ye annesinin Leman olduğunu söyledin.', 'k5_feride_soyle'],
    ['Feride’ye annesini emin olana kadar söylemedin.', 'k5_feride_bekle'],
    ['Feride’yi gece yarısı Nermin’in kapısına götürdün.', 'k5_feride_nermin'],
    ['Kutuda bir tehdit notu vardı. Nermin üçüncü basamağın üstünde, ayağı havada duruyordu.']],
  gorevler: [
    { id: 'g6_havuz', ad: 'Havuzun altında', alt: 'Biri havuzun altına inmeye çalışıyor. 1971’de orada ne olduğunu öğren ve önce sen var.',
      adimlar: [{ id: 'defter', ad: 'Bahçıvanın defterini oku' }, { id: 'havuz', ad: 'Havuzu açtırma' }, { id: 'salih', ad: 'Salih’in yanında ol' },
        { id: 'isaret', ad: 'Nermin’e Salih’ten haber götür' }, { id: 'dehliz', ad: 'Dehlizdeki yabancıyla yüzleş' }], gerek: 3,
      odul: { not: 'İpucu: Leman yedi gün havuzun altında kaldı. Senet hâlâ orada olmalı. Ya da değil.' } }],
  nodes: {
  g6soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Gecenin üçü, dehlizin ortası. Taşın içinde taze oyulmuş bir delik var.'],
    [N, 'Deliğin ardında kubbeli bir karanlık ve kara su. Suyun üstünde kırmızı bir kurdele yüzüyor.'],
    [N, 'Bu delik bir gün önce yoktu.']],
    next: 'f1' },

  f1: { set: 'mahzen', mood: 'gergin', bolum: 'Bölüm 6 · Havuzun Altında', on: ['nermin', 'salih'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Basmadın. İyi.', y: 1, cevap: 'İyi mi? Bilmiyorum.' }, { t: '(yanına otur)', y: 0 }, { t: 'Neden basmadın?', y: -1, cevap: 'Babam geldi gözümün önüne. Yine.' }] }],
    lines: [
    [N, 'Nermin dün gece ayağını üçüncüye değil, ikinciye indirdi. Sabaha kadar merdivenin başında oturdu.'],
    ['nermin', 'Basamadım. Yine.'],
    [N, 'Sabah yedide Salih elinde kahverengi, kalın bir defterle iniyor. Kapağı halı ipliğiyle dikilmiş, sırtı çözülmüş.'],
    ['salih', 'Babamın defteri. Bahçe defteri. Dün gece sonuna kadar okudum.', 'k4_not_salih'],
    ['salih', 'Nermin Hanım istedi. Babamın defterini. Kulübede sandığın dibindeydi.', 'k4_not_nermin'],
    ['salih', 'Babamın defterini sormuştun. Sandığın dibinden çıkardım.', 'k4_not_sakla'],
    [N, 'Defteri açınca dikişler bırakıyor, sayfalar dağılıyor. 1971 kasımının bir haftası yere saçılıyor.']],
    next: 'g6sira' },

  // Mini oyun (sıra): 1971'in yedi günü.
  g6sira: { set: 'mahzen', mood: 'gergin', on: ['nermin', 'salih'], lines: [
    [N, 'Sayfaları toplarken İsmail’in yuvarlak, sabırlı yazısını okuyorsun. Sırayı sen kuracaksın.']],
    ipucu: 'Önce kız kayboluyor, en son kayık geliyor. Arada bir kâğıt, bir kilit, bir yolculuk var.',
    oyun: { tur: 'sira', soru: 'İsmail’in defterindeki 1971 haftasını sırala.', hata: 3, kartlar: [
      '“Küçük hanım yok. Havuz kilitli, anahtar Necdet Bey’de.”',
      '“Havuzun altından yirmi bir vuruş. Ekmek attım.”',
      '“Necdet Bey elinde bir kâğıtla indi.”',
      '“Necdet Bey Ankara’ya gitti. İki gün yok.”',
      '“Yedinci gece. Kayıkla Çengelköy’e, Rıza’nın evine.”'] },
    choices: [
      { t: 'Haftayı sıraladın.', to: 'f1b', sonuc: 'dogru', set: 'defter_sirali', delil: 'bahcivan_defteri', adim: 'g6_havuz.defter', guven: { iz: +1 } },
      { t: 'Sayfaları kabaca topladın.', to: 'f1b', set: 'defter_karisik', delil: 'bahcivan_defteri' }] },

  f1b: { set: 'mahzen', mood: 'gergin', on: ['nermin', 'salih'], lines: [
    [N, 'Sayfalar yerine oturunca İsmail’in bir haftası bir hikâyeye dönüşüyor.', 'defter_sirali'],
    ['salih', 'Sıra önemli değil. Babam yedi gün bir kızı havuzun altında besledi. Yedinci gece çıkardı.', 'defter_karisik'],
    [N, 'Son sayfanın kenarında, başka bir mürekkeple: “Anahtarı küçük hanıma verdim. Bir gün dönerse.”'],
    [N, 'Arka kapağa kurşun kalemle bir kroki çizilmiş: kubbeli bir oda, köşesinde L harfli küçük bir kare.'],
    ['salih', 'Bir de bu. Kayıkta küçük hanım babama demiş ki: “Bir gün bu eve bir kız daha kapanırsa ona sen yardım et İsmail. Sen yoksan oğlun.”'],
    [N, 'Salih defteri kapatıyor. Elleri titriyor. Otuz yıl tepsi taşıyan eller.'],
    ['salih', 'Ben bunu bilmiyordum. Bilmeden yaptım.']],
    ipucu: 'Salih ilk kez kendi otuz yılının nedenini öğrendi. Ona ne dersen, bunu nasıl taşıyacağını etkiler.',
    choices: [
      { t: '“Bilmeden yaptın ve doğrusunu yaptın.”', to: 'f2', set: 'salih_dogru', guven: { salih: +1 } },
      { t: '“Leman’ın anahtarı Feride’nin dikiş kutusundaydı.”', to: 'f2', set: 'anahtar_soyle', guven: { iz: +1 } },
      { t: 'Bir şey söyleme. Elini Salih’in omzuna koy.', to: 'f2', set: 'omuz6', guven: { salih: +1 } }] },

  f2: { set: 'bahce', bolum: 'Öğle', on: ['orhan', 'salih', 'kerem?k5_plan_kerem'], lines: [
    ['salih', 'Babam yalan söylemezdi. Ben de söylemem. Ama susarım.', 'salih_dogru'],
    ['salih', 'Anahtar. Babam vermiş. Dönmüş, anahtarı kızına bırakmış. Allahım.', 'anahtar_soyle'],
    [N, 'Öğlen bahçe kapısından bir kamyonet giriyor. Arkasında bir kompresör, iki işçi, bir hilti.'],
    [N, 'Orhan önden yürüyor. Elinde katlanmış bir kâğıt: Tayfun’un imzalı talimatı. Kâğıdın köşesinde mavi bir parmak izi var.'],
    ['orhan', 'Bekçi sarnıcı sordu. Demek ki bir şey biliyor. Bugün açıyoruz.', 'k5_plan_sor'],
    ['orhan', 'Havuzun altını açacağız. Zemin etüdü. Alıcı istiyor.', '!k5_plan_sor'],
    ['kerem', 'Orhan Bey, durun. Tapuda şerh var, dava var, bu bahçeye kazma vuramazsınız.', 'k5_plan_kerem'],
    [N, 'Salih bir şey söylemeden yürüyor, havuza iniyor ve ızgaranın tam ortasında duruyor.']],
    ipucu: 'Salih ızgaranın üstünde, kalbi zayıf. Ne yaparsan yap, kompresör çalışmak üzere.',
    choices: [
      { t: 'Havuza in, Salih’in yanına, ızgaranın üstüne çık.', to: 'f2b', set: 'izgara_yanina', adim: 'g6_havuz.havuz', guven: { salih: +1 } },
      { t: 'Kerem’i ara, avukat gibi konuşsun.', to: 'f2b', set: 'izgara_kerem', adim: 'g6_havuz.havuz', guven: { kerem: +1 } },
      { t: 'Orhan’ın elinden talimatı al, oku.', to: 'f2b', set: 'talimat_oku', guven: { sir: +1 } }] },

  f2b: { set: 'bahce', on: ['orhan', 'salih'], lines: [
    [N, 'Izgaranın üstünde Salih’in yanında duruyorsun. İşçiler birbirine bakıyor, hiltiyi indiriyor.', 'izgara_yanina'],
    [N, 'Kerem telefonda bağırmıyor ama sesi titriyor: “Bu bir tedbir talebidir.” İşçiler duraksıyor.', 'izgara_kerem'],
    [N, 'Talimatta Tayfun’un imzası var. Ama imzanın altındaki mavi parmak izi Orhan’ın ellerindeki tozla aynı renk.', 'talimat_oku'],
    [N, 'O an Salih’in yüzü değişiyor. Bir eli göğsüne gidiyor, öbürü ızgaraya tutunuyor.'],
    [N, 'Dizlerinin üstüne çöküyor. Orhan bir adım geri atıyor; işçilerden biri ambulansı arıyor.'],
    ['salih', 'Açmayın. Açmayın, Orhan Bey.']],
    next: 'f2c' },

  f2c: { set: 'mahzen', mood: 'gergin', on: ['nermin'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Salih iyi olacak.', y: 1, cevap: 'Söz mü? Söz ver.' }, { t: '(elini tut)', y: 0 }, { t: 'Bilmiyorum.', y: -1, cevap: 'Bilmiyorsan söyleme.' }] }],
    lines: [
    [N, 'Ambulans Salih’i götürürken kompresör susuyor. İşçiler kamyonete biniyor; Orhan telefonla konuşarak bahçeden çıkıyor.'],
    ['nermin', 'Ne oldu? Yukarıda bir motor vardı. Sonra siren. Salih mi?'],
    [N, 'Kayıkhane yolundan Nermin’in kapısına koşuyorsun. Nermin demir kapağın önünde, sırtı duvarda; ellerini kulaklarına bastırmış.'],
    ['nermin', 'Havuzun altından ses geldi. Matkap. Halamın kapısının öbür yanından.'],
    [N, 'Gözleri ilk kez senin yüzünde bir cevap arıyor.']],
    ipucu: 'Nermin’e ne kadarını söylersen, o kadarını taşıyacak.',
    choices: [
      { t: '“Salih yoruldu. Hastaneye götürdüler. Ben gidiyorum.”', to: 'f2d', set: 'nermine_yarim', guven: { nermin: +1 } },
      { t: '“Salih ızgaranın üstünde yığıldı. Seni korumak için.”', to: 'f2d', set: 'nermine_tam', guven: { nermin: +1, salih: -1 } },
      { t: '“Kapını kilitle. Ben gelene kadar açma.”', to: 'f2d', set: 'nermine_kilit' }] },

  f2d: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    ['nermin', 'Yoruldu. Salih yorulmaz. Ama peki. Git. Ona bir şey götür benden.', 'nermine_yarim'],
    [N, 'Nermin bir süre hiç kıpırdamıyor. Sonra tezgâhtaki yarım halıdan bir sıra yün koparıp avucuna bırakıyor.', 'nermine_tam'],
    ['nermin', 'Benim için. Otuz yıldır benim için. Götür bunu ona. Bir şey deme, yalnızca götür.', 'nermine_tam'],
    [N, 'Sürgünün kapanma sesini duyuyorsun. Sonra ikinci bir ses: Nermin tezgâhı kapının önüne çekiyor.', 'nermine_kilit'],
    [N, 'Kayıkhaneden çıkarken havuza bakıyorsun. Izgaranın kenarında bir hilti ucu kalmış, ucu mavi tozlu.']],
    next: 'g6isci' },
  // Eklenen sahne (yan karakter): geri dönen genç işçi.
  g6isci: { set: 'bahce', on: [], soru: 'İşçiye ne yapacaksın?', lines: [
    [N, 'Bahçe kapısında işçilerden biri, en genci, geri dönmüş. Telefonunu havuzun kenarında unutmuş.'],
    [N, 'Elleri titriyor. Bugünkü yevmiyeyi alamayacakmış; Orhan Bey iş bitmeden para vermezmiş.'],
    [N, 'Salih’in yığıldığı yere bakıyor, sonra sana. Bir şey söylemek istiyor gibi.'],
    [N, 'Elindeki telefonun ekranı yanıp sönüyor. Arayanın adı “Patron”; genç ekrana bakıyor ama açmıyor.']],
    ipucu: 'Korkan biri, ona su veren birine çok şey söyler.',
    choices: [
      { t: 'Bir bardak su ver: “Otur biraz. Orhan Bey ne dedi size?”', to: 'g6isci2', set: 'g6_isci_soru' },
      { t: '“Telefonunu al ve git. Bir daha bu bahçeye girme.”', to: 'g6isci2', set: 'g6_isci_git' }] },
  g6isci2: { set: 'bahce', on: [], lines: [
    [N, 'Genç suyu bir dikişte içiyor. Orhan Bey parayı elden vermiş, kâğıtsız. Bir de tembih etmiş: Tayfun Bey sorarsa “zemin etüdü” diyecekler.', 'g6_isci_soru'],
    [N, '“Aşağıda kuru bir oda var” demiş Orhan Bey. “Bir kâğıt çıkacak. Kâğıdı bana verin, başka bir şeye dokunmayın.”', 'g6_isci_soru'],
    [N, 'Genç başını sallayıp telefonunu alıyor. Kapıda dönüp bir kere daha havuza bakıyor, sonra koşar adım yokuştan iniyor.', 'g6_isci_git'],
    [N, 'Arkasından bakarken bir şeyi soramadığını fark ediyorsun. Ama artık yokuşun dibinde.', 'g6_isci_git'],
    [N, 'Hastaneye giden taksi kapıda bekliyor. Şoför kornaya ikinci kez basıyor; Salih’in ambulansı çoktan yokuşu dönmüş.']],
    next: 'f3' },

  f3: { set: 'hastane', mood: 'hastane', bolum: 'Hastane', on: ['salih'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Uyarı yeter.', y: 1, cevap: 'Yeter. Bir daha uyarmasın.' }, { t: '(elini tut)', y: 0 }, { t: 'Korkuttun bizi.', y: -1, cevap: 'Korkmayın. Ölmem. Daha tepsi var.' }] }],
    lines: [
    [N, 'Üsküdar’da bir hastane odası. Salih yatakta, burnunda oksijen, bıyığı her zamankinden sarı görünüyor.'],
    [N, 'Doktor kapıdan “kriz değil, uyarı” diyor. “Merdiven yok, heyecan yok.”'],
    ['salih', 'Merdiven yok. Bu doktor beni hiç tanımıyor.'],
    [N, 'Salih yan sehpadaki reçete kâğıdını istiyor. Arkasına büyük harflerle yazıp sana uzatıyor: “NERMİN. İYİYİM. BASMA.”'],
    ['salih', 'Bu gece tepsiyi sen indireceksin. Çorba buzdolabında. Üçüncüyü atla.'],
    ['salih', 'Bir de... Ona söyleme ben düştüm diye. Düştüm deme. Yoruldum de.']],
    ipucu: 'Salih yükünü sana veriyor. Nasıl taşıyacağın Nermin’in seni nasıl tanıyacağını değiştirir.',
    choices: [
      { t: '“Söz. Tepsi her gece iner.”', to: 'f3b', set: 'tepsi_sozu', adim: 'g6_havuz.salih', guven: { salih: +1, nermin: +1 } },
      { t: '“Nermin’e doğruyu söyleyeceğim.”', to: 'f3b', set: 'dogru_soyle6', guven: { nermin: +1, salih: -1 } },
      { t: '“Feride indirsin. O da artık biliyor.”', to: 'f3b', set: 'feride_tepsi', if: 'k5_feride_soyle', guven: { feride: +1 } },
      { t: '“Feride indirsin. Nermin’i gördü artık.”', to: 'f3b', set: 'feride_tepsi', if: 'k5_feride_nermin', guven: { feride: +1 } }] },

  f3b: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], soru: 'Tayfun’a ne diyeceksin?', lines: [
    [N, 'Salih başını yastığa bırakıyor. “Söz” kelimesini kendi kendine tekrarlıyor.', 'tepsi_sozu'],
    [N, 'Salih gözlerini kapatıyor. “Sen bilirsin” diyor. Sesinde ne kızgınlık var ne izin.', 'dogru_soyle6'],
    [N, 'Salih bir an düşünüyor. “Feride Hanım” diyor. “Leman Hanım’ın kızı. Doğru. Babam da öyle isterdi.”', 'feride_tepsi'],
    [N, 'Kapı tıklanıyor. Tayfun Sabuncuzade, elinde bir demet sarı krizantemle içeri giriyor.'],
    ['tayfun', 'Geçmiş olsun, Salih Usta. Köydeki evinizi biliyorum; merdiveni yok. Orada iyileşirsiniz.'],
    [N, 'Paltosunun kolunda mavi bir toz var. Fark edince eliyle silkeliyor.'],
    ['tayfun', 'Bazılarımız gece bile çalıştı, Salih Usta. Siz de çok çalıştınız. Artık dinlenin.']],
    ipucu: 'Tayfun’a elindeki kartı göstermek onu korkutur ama hızlandırır. Susmak bir şey öğretir. Kovmak Salih’i korur.',
    choices: [
      { t: '“Babanız 1971’de bir kızı havuzun altına kilitledi. Defter bizde.”', to: 'f3c', set: 'k6_tayfun_tehdit', guven: { salih: -1 },
        buyuk: 'Tayfun’a İsmail’in defterinden söz ettin. Artık o da biliyor.' },
      { t: 'Bir şey söyleme. Tayfun’u dinle.', to: 'f3c', set: 'k6_tayfun_dinle', guven: { sir: +1 },
        buyuk: 'Hastanede Tayfun’a hiçbir şey söylemedin, yalnızca dinledin.' },
      { t: '“Hasta odası, Tayfun Bey. Çıkın.”', to: 'f3c', set: 'k6_tayfun_kov', guven: { salih: +1 },
        buyuk: 'Tayfun’u Salih’in odasından kovdun.' }] },

  f3c: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Tayfun’un yüzünde bir şey kıpırdıyor. Çakmağını çıkarıyor, açıyor, kapatıyor.', 'k6_tayfun_tehdit'],
    ['tayfun', 'Defter mi? Defterler yanar. Eski kâğıt çabuk tutuşur. Dikkat edin.', 'k6_tayfun_tehdit'],
    [N, 'Tayfun krizantemleri sehpaya bırakıp pencereye yürüyor.', 'k6_tayfun_dinle'],
    ['tayfun', 'Babam bu evin bir kâğıdını aradı durdu. Ben bulacağım. On dördünde noter geldiğinde ya kâğıt benim elimde olur ya da hiç olmaz.', 'k6_tayfun_dinle'],
    [N, 'Ağzından kaçtığını anlıyor. Gülümsüyor, “masal” diyor. Ama bu kez “masal” demesi gecikti.', 'k6_tayfun_dinle'],
    [N, 'Tayfun bir an kımıldamıyor. Sonra krizantemleri kapının yanındaki çöp kutusuna bırakıp çıkıyor.', 'k6_tayfun_kov'],
    ['salih', 'Sarı krizantem cenazeye götürülür. Bilir bunu. Bile bile getirdi.', 'k6_tayfun_kov'],
    [N, 'Kapı kapanınca Salih yüzünü duvara çeviriyor.']],
    next: 'g6balikci' },
  // Eklenen sahne (gündelik ve gizem): yan yataktaki balıkçı.
  g6balikci: { set: 'hastane', mood: 'hastane', on: ['salih'], soru: 'Yan yataktaki adamı dinleyecek misin?', lines: [
    [N, 'Yan yataktaki yaşlı adam perdeyi aralıyor. Çengelköylü bir balıkçı; kırk yıldır aynı kıyıda ağ atmış.'],
    [N, 'Konuşmadan duramıyor. Sabuncuzade yalısını duyunca gözleri parlıyor: o evin her kuşakta bir kızını denize verdiğini herkes bilirmiş.'],
    [N, 'Komodinin üstünde torununun getirdiği bir kutu lokum var. Hikâyeye başlamadan önce bir tane sana uzatıyor.'],
    [N, 'Salih gözlerini açmadan iç çekiyor. Uyumak istiyor.']],
    ipucu: 'Bir masal bazen yanlış anlatılmış bir tanıklıktır.',
    choices: [
      { t: '“Anlatın. Siz ne gördünüz?”', to: 'g6balikci2', set: 'g6_balikci' },
      { t: '“Amca, Salih Usta uyusun biraz.”', to: 'g6balikci2', set: 'g6_sus' }] },
  g6balikci2: { set: 'hastane', mood: 'hastane', on: ['salih'], lines: [
    [N, 'Balıkçı sesini alçaltıyor. Yetmişlerin başında bir kasım gecesi, ışıksız bir kayık görmüş. Kürekte bıyıklı bir adam, burnunda bir kız.', 'g6_balikci'],
    [N, 'Kız denize düşmemiş. Çengelköy’de, iskelenin dibinde kayıktan inmiş; adam kayığı geri çevirmiş. Kimse ona inanmamış.', 'g6_balikci'],
    [N, 'Kızın elinde bir şey varmış, kırmızı bir şey. Kurdele mi, ip mi, bilmiyor. Bileğine sarılıymış.', 'g6_balikci'],
    [N, 'Salih’in gözleri açık. Tavana bakıyor. “Babam” diyor, yalnızca dudaklarıyla.', 'g6_balikci'],
    [N, 'Balıkçı alınmış gibi perdeyi çekiyor. Biraz sonra perdenin arkasından horultusu geliyor.', 'g6_sus'],
    [N, 'Salih gözünü açmadan elini yorganın üstünde bir kere kaldırıp indiriyor. Teşekkür bu.', 'g6_sus'],
    [N, 'Lokum hâlâ avucunda. Balıkçının hikâyesi perdenin öbür yanında, yarım kaldı.', 'g6_sus']],
    next: 'f3d' },

  f3d: { set: 'hastane', mood: 'safak', bolum: 'Otopark', on: ['tayfun'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Güzel araba.', y: 1, cevap: 'Babamındı. Ben bakımını yaptırırım.' }, { t: '(sus)', y: 0 }, { t: 'Ne arıyorsunuz?', y: -1, cevap: 'Anahtarımı. Siz?' }] }],
    lines: [
    [N, 'Salih uyuyunca hastanenin otoparkına iniyorsun. Tayfun siyah arabasının yanında, bagajı açık, telefonla konuşuyor.'],
    [N, 'Bagajda bir şerit metre, katlanmış bir lacivert yağmurluk ve mavi tozlu bir bez var. Seni görünce bagajı kapatıyor.'],
    ['tayfun', 'Bekçimiz. Salih Usta’yı yalnız bıraktınız mı? Ayıp.'],
    ['tayfun', 'Defterin bir kopyası var mı? Merak ettim sadece.', 'k6_tayfun_tehdit'],
    ['tayfun', 'Bugün çok konuştum. Yaşlanınca insan konuşkan oluyor.', 'k6_tayfun_dinle'],
    ['tayfun', 'Odadan kovulmak hoş değildi. Ama hak ettim galiba. Krizantem yanlıştı.', 'k6_tayfun_kov'],
    [N, 'Arabanın anahtarlığında küçük, mavi bir yelken figürü sallanıyor. Üstünde dört harf: TRS.']],
    ipucu: 'Tayfun’la yalnızsın. Ona soru sormak, susmak ya da ondan bir şey almak; her biri ona başka bir şey söyler.',
    choices: [
      { t: '“Anahtarlığınız güzelmiş. TRS ne demek?”', to: 'f4', set: 'trs_sordu', guven: { sir: +1 } },
      { t: 'Bir şey söyleme. Plakasını aklına yaz.', to: 'f4', set: 'plaka_yazdi', guven: { sir: +1 } },
      { t: '“Salih Usta’ya bir daha gelmeyin.”', to: 'f4', set: 'gelmeyin', guven: { salih: +1 } }] },

  f4: { set: 'hastane', mood: 'safak', bolum: 'Koridor', on: ['kerem'],
    lines: [
    [N, 'Tayfun gülüyor. “Teras” diyor. “Bir hobi. Tekne.” Sonra arabaya binip kapıyı kapatıyor.', 'trs_sordu'],
    [N, 'Tayfun çıkarken plakayı aklına yazıyorsun. Araba otoparkın kapısında bir an duruyor; ayna sana dönük.', 'plaka_yazdi'],
    [N, 'Tayfun kapıyı açık tutup sana bakıyor. “Gelmem” diyor. “Bir dahaki sefere noterle gelirim.”', 'gelmeyin'],
    [N, 'Koridorda Kerem iki karton bardak kahveyle bekliyor. Ceketi bu kez kolunda.'],
    ['kerem', 'Salih Usta nasıl? Ben... Ben bütün gün tapudaydım.'],
    ['kerem', 'Şerh davası on üç kasımda. Hâkim vasiyetin aslını isteyecek. Aslı yoksa şerh kalkar, on dördünde satış olur.'],
    [N, 'Kerem kahvesinden bir yudum alıyor, yüzünü buruşturuyor. Hastane kahvesi.'],
    ['kerem', 'Bir de Orhan Bey’in şirketini aradım internette. Teras Mimarlık. İki yıllık. Ortaklarını bulamadım.'],
    ['kerem', 'Okuldan bir arkadaşım var, Zeynep. Avukat. Ödevlerini ben yapardım, o bana simit alırdı. Belki bakar.']],
    ipucu: 'Kerem tek başına bir şey bulamaz ama yanında biri olursa bulabilir.',
    choices: [
      { t: '“Zeynep’i ara. Şimdi.”', to: 'f4b', set: 'kerem_arastir', guven: { kerem: +1, sir: +1 } },
      { t: '“Bu gece Salih’in yanında sen kal.”', to: 'f4b', set: 'kerem_nobet', guven: { kerem: +1, salih: +1 } },
      { t: '“Eve git Kerem. Annene bak.”', to: 'f4b', set: 'kerem_eve' }] },

  f4b: { set: 'hastane', mood: 'safak', on: ['kerem', 'feride'], lines: [
    [N, 'Kerem telefonu çıkarıyor, iki kere numarayı yanlış çeviriyor. Üçüncüde biri açıyor. “Zeynep? Benim. Simitçi Kerem.”', 'kerem_arastir'],
    [N, 'Kerem başını sallıyor, ceketini sandalyenin arkasına asıyor. “Kalırım” diyor. “Hastaneler karanlık değildir.”', 'kerem_nobet'],
    [N, 'Kerem bir an rahatlıyor, sonra suçluluk duyuyor; ikisi de yüzünden geçiyor. “Yarın sabah gelirim” diyor.', 'kerem_eve'],
    [N, 'Hastane bahçesinde Feride bir bankta oturuyor. Elinde bir kese kâğıdı, içinde Salih için ayva.'],
    ['feride', 'Annem hastaneye ayva götürürdü. Kimse yemez ama götürürdü.'],
    ['feride', 'Annemi düşünüp duruyorum. Leman. On yedi yaşında, havuzun altında, yedi gün.', 'k5_feride_soyle'],
    ['feride', 'Nermin’in elleri annemin elleri gibi. Dün gece fark ettim.', 'k5_feride_nermin'],
    ['feride', 'Annem hakkında bir şey bulduysan söyle artık. Bu hafta her şey çok hızlı.', 'k5_feride_bekle'],
    ['feride', 'Sen gidecek misin? On dördünden sonra?']],
    ipucu: 'Feride bir şey sormadan önce çok bekler. Şimdi sordu.',
    choices: [
      { t: '“Gitmeyeceğim. Henüz.”', to: 'f5', set: 'feride_henuz', guven: { feride: +1 } },
      { t: '“Bilmiyorum, Feride.”', to: 'f5', set: 'feride_bilmem' },
      { t: 'Ayvayı al, bir tane de ona uzat.', to: 'f5', set: 'feride_ayva', guven: { feride: +1 } }] },

  f5: { set: 'hastane', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Henüz. Güzel kelime. Ben de sana gitme demiyorum. Henüz.', 'feride_henuz'],
    ['feride', 'Bilmiyorsun. Ben de bilmiyorum. Bu evde kimse bir şey bilmiyor.', 'feride_bilmem'],
    [N, 'Feride ayvayı alıyor, kokluyor, gülüyor. “Kimse yemez” diyor, “ama kokusu iyi.”', 'feride_ayva'],
    [N, 'Akşam karanlığı bahçeye iniyor. Feride ayağa kalkıp hırkasını düzeltiyor.'],
    ['feride', 'Tepsiyi bu gece kim indirecek?'],
    [N, 'Cebindeki reçeteyi düşünüyorsun. Büyük harfler. NERMİN. İYİYİM. BASMA.']],
    next: 'g6mesaj2' },
  // Eklenen sahne (4. bölümün kararı): Tayfun mahzenin anahtarını istiyor.
  g6mesaj2: { set: 'hastane', mood: 'gece', on: [], soru: 'Tayfun’a ne yazacaksın?', lines: [
    [N, 'Taksiye binerken telefonun titriyor. Tayfun Sabuncuzade.'],
    [N, '“Zarfımı aldınız. Bu gece mahzene inmeyin. Kilidin anahtarını kapının önündeki saksının altına bırakın. Orhan Bey bakacak.”', 'k4_tayfun_al'],
    [N, '“Zarfımı aldınız. Bu gece mahzene inmeyin. Kilidin anahtarını kapının önündeki saksının altına bırakın. Orhan Bey bakacak.”', 'k4_tayfun_oyun'],
    [N, '“Zarfımı almadınız, biliyorum. Yine de rica ediyorum: bu gece mahzene inmeyin. Orhan Bey bakacak.”', 'k4_tayfun_ret'],
    [N, 'Orhan bu gece mahzene inmek istiyor. Salih hastanede. Nermin aşağıda yalnız, sürgüsünün arkasında.']],
    ipucu: 'Bir yalan bu gece kapıyı açık tutar. Bir ret kapıyı kilitler ama karşı tarafı uyarır.',
    choices: [
      { t: '“Tabii, Tayfun Bey.” Ama anahtarı bırakma.', to: 'g6mesaj3', set: 'g6_yalan' },
      { t: '“Bu gece bekçi benim. Mahzene kimse inmeyecek.”', to: 'g6mesaj3', set: 'g6_ret' }] },
  g6mesaj3: { set: 'hastane', mood: 'gece', on: [], lines: [
    [N, 'Tayfun bir başparmak gönderiyor. Saksının altı bu gece boş kalacak; Orhan saksıya bakıp ne düşünecek, bilmiyorsun.', 'g6_yalan'],
    [N, 'Cevap bir dakika sonra geliyor: “Anlaşıldı.” Başka bir şey yok. Bir dakika, bu adam için uzun bir süre.', 'g6_ret'],
    [N, 'Feride yanında oturuyor. Mesajı okumadı ama yüzünden her şeyi okudu; ayva kesesini dizlerine bastırıyor.', 'g6_ret'],
    [N, 'Ekranı kapatıyorsun. Yalan söylemek kolaydı; bu kadar kolay olması canını sıkıyor. Feride bir şey sormuyor.', 'g6_yalan'],
    [N, 'Taksi yalının önünde duruyor. Feride arka koltuktan inip ayva kesesini göğsüne bastırıyor.'],
    [N, 'Yalının bütün pencereleri karanlık. Salih’in kulübesinde de ışık yok; otuz yılda ilk gece bu kulübe boş.']],
    next: 'f5b' },

  f5b: { set: 'yali', mood: 'gece', bolum: 'Akşam', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Sen de gel.', y: 1, cevap: 'Merdivenin başına kadar.' }, { t: '(çorbayı ısıt)', y: 0 }, { t: 'Gerek yok.', y: -1, cevap: 'Biliyorum. Yine de buradayım.' }] }],
    lines: [
    [N, 'Yalının mutfağında çorbayı ısıtıyorsun. Feride kapıda, elinde ayva kesesi; eve gitmemiş.'],
    ['feride', 'Tepsiyi birlikte hazırlayalım. Ben otuz yıldır bu tepsiyi pencereden gördüm, bir kere dokunmadım.'],
    ['feride', 'Annem de bu tepsiyi görürdü. Her sabah. Şimdi anlıyorum neden pencereden ayrılmadığını.', 'k5_feride_soyle'],
    ['feride', 'Dün gece onun kapısındaydım. Bugün tepsisini hazırlıyorum. Bir haftada bir ömür.', 'k5_feride_nermin'],
    ['feride', 'Sen bana bir şey söylemiyorsun. Ben de sormuyorum. Ama bu tepsiyi birlikte hazırlayalım.', 'k5_feride_bekle'],
    [N, 'Feride örtüyü katlıyor, bir kaşık daha koyuyor, sonra geri alıyor. Ekmeği iki dilim kesiyor.']],
    ipucu: 'Tepsiye ne koyduğun Nermin’e bu gece yalnız olmadığını söyler.',
    choices: [
      { t: 'Ayvalardan birini tepsiye koy.', to: 'g6kanit', set: 'tepsi_ayva', guven: { feride: +1 } },
      { t: 'Feride’ye bir not yazdır.', to: 'g6kanit', set: 'tepsi_feride_not', guven: { feride: +1, nermin: +1 } },
      { t: 'Tepsiyi her zamanki gibi bırak.', to: 'g6kanit', set: 'tepsi_ayni', guven: { salih: +1 } }] },

  // Mini oyun (kanıt): Nermin Salih'ten bir işaret istiyor.
  g6kanit: { set: 'mahzen', mood: 'gece', bolum: 'Gece', on: ['nermin'], lines: [
    [N, 'Gece yarısından önce tepsiyle iniyorsun. Üçüncüyü atlıyorsun; çorba dökülmüyor.'],
    [N, 'Nermin kapıda, tepsiye değil sana bakıyor. Salih’in gelmediğini anlamış.'],
    [N, 'Tepsideki ayvayı görünce bir an duruyor. “Ayva” diyor. “Sevim abla getirirdi.”', 'tepsi_ayva'],
    [N, 'Tepsideki kâğıtta Feride’nin el yazısı: “Şarkıyı her gece çalıyorum. F.” Nermin kâğıdı hemen cebine koyuyor.', 'tepsi_feride_not'],
    ['nermin', 'Salih nerede? Bana ondan bir şey getir. Bir işaret. Yoksa inanmam.']],
    ipucu: 'Salih kendi işaretini sana verdi.',
    oyun: { tur: 'kanit', kim: 'nermin', soru: 'Nermin’e ne gösteriyorsun?', esyalar: [
      { id: 'recete', ad: 'Salih’in notu', t: 'Reçetenin arkasına büyük harflerle: “NERMİN. İYİYİM. BASMA.”', sonuc: 'dogru', tepki: 'Nermin notu iki eliyle tutuyor. “Onun harfleri” diyor. “Yuvarlak. Hep yuvarlak.”' },
      { id: 'foto', ad: 'Hastane fotoğrafı', t: 'Telefonundaki fotoğraf: Salih oksijen maskesiyle yatıyor.', sonuc: 'yanlis', tepki: 'Nermin fotoğrafa bakıp yüzünü çeviriyor. “Bunu bana neden gösterdin?”' },
      { id: 'lavanta', ad: 'Bir dal lavanta', t: 'Bahçeden kopardığın bir dal lavanta.', sonuc: 'komik', tepki: 'Nermin lavantayı alıp kokluyor. “Bu benim lavantam. Salih’in değil. Ama sağ ol.”' }],
      sonucMetni: { dogru: 'Nermin notu tezgâhın üstüne, mumun yanına koyuyor.', yanlis: 'Nermin kapıyı yarı kapatıyor.', komik: 'Nermin ilk kez gülümsüyor.' } },
    choices: [
      { t: 'Nermin Salih’in notuna inandı.', to: 'f6', sonuc: 'dogru', set: 'nermin_inandi', adim: 'g6_havuz.isaret', guven: { nermin: +1 } },
      { t: 'Nermin kaygılı kaldı.', to: 'f6', set: 'nermin_kaygili' }] },

  f6: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Yoruldum demiş. Salih otuz yılda bir kere yoruldum demedi. Düştü, değil mi?', 'nermin_inandi'],
    ['nermin', 'Bir şey oldu. Salih tepsiyi kimseye vermez. Bir şey oldu.', 'nermin_kaygili'],
    [N, 'Doğruyu söylüyorsun: ızgara, kompresör, Salih’in dizleri. Nermin dinlerken kirkiti sıkıyor.', 'dogru_soyle6'],
    ['nermin', 'Onu görmek istiyorum. Uzaktan. Pencereden. Bir kere.'],
    [N, 'Kayıkhanedeki beyaz kayığı düşünüyorsun. Hastane denize bakıyor.']],
    ipucu: 'Nermin otuz yıldır yalnızca geceleri, ışıksız kıyılar boyunca açıldı. Onu nereye götüreceğin senin kararın.',
    choices: [
      { t: 'Kayıkla hastanenin önüne götür.', to: 'f7', set: 'nermin_kayik', guven: { nermin: +1 } },
      { t: 'Telefonu aç, Salih’i ara, Nermin’e ver.', to: 'f7', set: 'telefon_salih', guven: { salih: +1 } },
      { t: '“Gitmeyelim. Yanında dokuyayım.”', to: 'f7', set: 'dokudu' }] },

  f7: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Kürekleri sen çekiyorsun. Nermin kayığın burnunda, kapüşonunu indirmiş, hastanenin pencerelerini tek tek sayıyor.', 'nermin_kayik'],
    [N, 'Hangi pencere olduğunu bilmiyor. Hepsine bakıyor. Hepsine aynı uzunlukta.', 'nermin_kayik'],
    [N, 'Telefonu açıyorsun, Salih açıyor. Nermin telefonu kulağına koyup hiçbir şey söylemiyor. Salih de söylemiyor. Bir dakika böyle geçiyor.', 'telefon_salih'],
    ['nermin', 'Nefesini duydum. Yeter.', 'telefon_salih'],
    [N, 'Tezgâhın başına oturuyorsun. Nermin sana kirkiti nasıl tutacağını gösteriyor. Yirmi bir vuruşun beşincisinde şaşırıyorsun, ikiniz de gülüyorsunuz.', 'dokudu'],
    [N, 'Gecenin üçünde yalıya, mahzene dönüyorsun. Üçüncü basamakta mavi tebeşirle yeni bir daire var. Tam ortada.'],
    [N, 'Ve dehlizin içinden, eski fıçıların arkasından, taşa vurulan bir keski sesi geliyor.']],
    next: 'f8' },

  f8: { set: 'mahzen', mood: 'gergin', on: [], soru: 'Dehlizdeki yabancıya ne yapacaksın?', delil: 'mavi_tebesir', lines: [
    [N, 'Dehlizin ağzındasın. Fenerin ışığı ıslak taşları yalıyor.'],
    [N, 'Saksıya bakmadan gelmiş. Anahtar beklememiş; dehlizden girmiş.', 'g6_yalan'],
    [N, 'Yirmi adım ileride, kapüşonlu bir adam diz çökmüş, duvarı oyuyor. Elinde bir keski, yanında bir çanta.'],
    [N, 'Deniz duvarının dibinden bir motorun rölanti sesi geliyor. Işıksız bir tekne; burnunda beyaz harflerle TERAS yazıyor.'],
    [N, 'Adam seni duymadı. Henüz.']],
    sure: 10, ipucu: 'Kovalarsan bir iz, adıyla seslenirsen bir yüz, kapıyı tutarsan Nermin’in güvenliğini kazanırsın.',
    choices: [
      { t: 'Feneri söndür, üstüne koş.', to: 'f8b', set: 'k6_dehliz_kovala', adim: 'g6_havuz.dehliz', guven: { sir: +1 },
        buyuk: 'Dehlizdeki yabancının peşine düştün.' },
      { t: 'Feneri yüzüne tut: “Orhan Bey?”', to: 'f8b', set: 'k6_dehliz_seslen', adim: 'g6_havuz.dehliz', guven: { sir: +1 },
        buyuk: 'Dehlizdeki yabancıya adıyla seslendin. Döndü.' },
      { t: 'Geri dön, Nermin’in sürgülü kapısının önünde dur.', to: 'f8b', set: 'k6_dehliz_kapi', varsayilan: true, guven: { nermin: +1 },
        buyuk: 'Yabancıyı bırakıp Nermin’in kapısını korudun.' }] },

  f8b: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Karanlıkta koşuyorsun. Adam keskiyi bırakıp denize atlıyor. Çamurda balık kılçığı desenli bir taban izi kalıyor; sen de suya kadar gidiyorsun.', 'k6_dehliz_kovala'],
    [N, 'Tekne motoru açıp karanlığa karışıyor. Dizlerine kadar ıslaksın, elinde adamın bıraktığı keski var.', 'k6_dehliz_kovala'],
    [N, 'Adam doğruluyor ve dönüyor. Kapüşonun altında bir an yüzünü görüyorsun; sonra fener elinden düşüyor.', 'k6_dehliz_seslen'],
    [N, 'Karanlıkta bir sıçrama, bir motor sesi. “Orhan Bey” dedin. Döndü. Bu, adının o olduğunu söylemeye yetiyor mu?', 'k6_dehliz_seslen'],
    [N, 'Geri dönüp sürgülü kapının önüne oturuyorsun. Sırtın taşa dayalı. Dehlizden keski sesi bir süre daha geliyor, sonra bir motor uzaklaşıyor.', 'k6_dehliz_kapi'],
    [N, 'Öbür yanda Nermin’in nefesi. Bütün gece ikiniz de uyumuyorsunuz.', 'k6_dehliz_kapi'],
    [N, 'Ses kesildikten sonra dehlize giriyorsun. Adamın oyduğu yere.']],
    next: 'f9' },

  f9: { set: 'mahzen', mood: 'sualti', on: [], son: true, lines: [
    [N, 'Dehlizin ortasında taş bir kemer oyulmuş. Kemerin ardında kubbeli, karanlık bir oda var: sarnıç.'],
    [N, 'Kubbenin altı kara su. Suyun öbür yanında kuru bir taş sahanlık, sahanlıkta da küçük, kilitli bir demir kapı.'],
    [N, 'Nermin’in odasındaki demir kapağın öbür yüzü bu. Halamın kapısı.'],
    [N, 'Sahanlığın üstündeki duvarda kireçle yazılmış üç kelime var: “LEMAN BURADA KALDI.” Yanında yedi çentik.'],
    [N, 'Suyun üstünde kırmızı bir kurdele yüzüyor. Sahanlığa giden taş yol çökmüş; arada bir kulaç su var. Adam karşıya geçememiş.']],
    gelecek: 'Leman’ın yedi günü bir kulaç suyun ötesinde. Ve senet orada bir yerde.' }
} };
