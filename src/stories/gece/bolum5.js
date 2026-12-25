import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 5: "Kayıp Senet"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Salı, 9 Kasım: kuru havuzun ızgarası ve taze taş tozu, Mimar Orhan ve planı (havuzun altında "SARNIÇ, KURU KISIM"),
// Kapalıçarşı'da Halıcı Hamdi ve 1973 tarihli L düğümlü halı (getiren: Kuzguncuklu Sevim Hanım), iskele meydanında Tayfun
// ile Orhan, Feride'ye annesinin kim olduğunu söylemek ya da beklemek, dikiş kutusundaki L çizikli anahtar.
// Bitiş: sahte vuruşlar, ışıksız tekne, kutuda tehdit notu, Nermin üçüncü basamağın üstünde ayağı havada (`son: true`).
// Mekânlar: bahce, sokak (Kapalıçarşı, iskele meydanı), kuzguncuk_oda, mahzen, iskele.
// Büyük kararlar: k5_plan_foto / k5_plan_sor / k5_plan_kerem (e2, Orhan'ın planı),
//   k5_feride_soyle / k5_feride_bekle / k5_feride_nermin (e6, Feride'nin annesi).
// Okunanlar: k3_sir_*, k4_tayfun_*, k4_not_*.

export const bolum5 = { start: 'g5soguk',
  onceki: [
    ['Tayfun’un parasını aldın. Artık onun bekçisisin.', 'k4_tayfun_al'],
    ['Tayfun’un parasını geri çevirdin.', 'k4_tayfun_ret'],
    ['Tayfun’un parasını aldın ama ona çalışmayacaksın.', 'k4_tayfun_oyun'],
    ['Basamağın altındaki çift dipte Leman’ın notunu buldun: “Senet sarnıçta.” Notu Nermin’e verdin.', 'k4_not_nermin'],
    ['Basamağın altındaki çift dipte Leman’ın notunu buldun: “Senet sarnıçta.” Notu Salih’e verdin.', 'k4_not_salih'],
    ['Basamağın altındaki çift dipte Leman’ın notunu buldun: “Senet sarnıçta.” Notu kendine sakladın.', 'k4_not_sakla'],
    ['Nermin salondayken bahçenin altından aceleci yirmi bir vuruş ve bir keski sesi geldi.']],
  gorevler: [
    { id: 'g5_senet', ad: 'Kayıp senet', alt: 'Tapudaki şerhin aslı bir yerde olmalı. Başkası bulmadan sen bul.',
      adimlar: [{ id: 'havuz', ad: 'Kuru havuzun altına bak' }, { id: 'orhan', ad: 'Mimarın planını gör' }, { id: 'hamdi', ad: 'Halıcının güvenini kazan' },
        { id: 'sevim', ad: 'Sevim Hanım’ın izini sür' }, { id: 'anahtar', ad: 'Dikiş kutusunu aç' }], gerek: 3,
      odul: { not: 'İpucu: L harfi bu evde iki kadının adı. Biri yalının kızı, biri yan evin annesi.' } }],
  nodes: {
  g5soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısı, mahzen merdiveni. Nermin üçüncü basamağın üstünde, bir ayağı havada duruyor.'],
    [N, 'Otuz yıldır o tahtaya basmadı. Bu gece basmak üzere.'],
    [N, 'Neden olduğunu bu gece öğreneceksin.']],
    next: 'e1' },

  e1: { set: 'bahce', mood: 'safak', bolum: 'Bölüm 5 · Kayıp Senet', on: ['salih'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Ne yemini?', y: 1, cevap: 'Bilmem. Babam derdi, ben dinlerdim.' }, { t: '(ızgaraya bak)', y: 0 }, { t: 'Masal bu.', y: -1, cevap: 'Tayfun Bey de öyle diyor. Masal olan yere keskiyle gelinmez.' }] }],
    lines: [
    [N, 'Sabah Salih seni bahçenin ortasındaki kuru havuza götürüyor. Havuzun dibinde paslı bir ızgara var; yaprak dolu.'],
    [N, 'Izgaranın kenarında ince, beyaz bir toz birikmiş. Taş tozu. Taze.'],
    ['salih', 'Babam “orada bir yemin var” derdi. Bu havuza su koymazdı. Ben de koymadım.'],
    ['salih', 'Babamın defterinde bir sayfa okudum dün gece: “Havuzun altı. Necdet Bey kilitledi.” Gerisini okuyamadım. Gözüm yandı.', 'k4_not_salih'],
    [N, 'Nermin bu sabah gün ağarmadan havuzun kenarına gelmiş. Halasının notunu avucunda tutup bir süre ızgaraya bakmış, Salih söylüyor.', 'k4_not_nermin'],
    [N, 'Cebindeki not aklına geliyor: “Senet sarnıçta.” Havuzun altı. Kimse bilmiyor; sen biliyorsun.', 'k4_not_sakla'],
    [N, 'Izgaranın arasından aşağıya soğuk, rutubetli bir hava çıkıyor.']],
    ipucu: 'Aşağıya bakarsan bir yol, tozu alırsan bir iz, Salih’e sorarsan bir hikâye bulursun.',
    choices: [
      { t: 'Feneri ızgaranın arasından aşağı tut.', to: 'e1b', set: 'havuza_bakti', adim: 'g5_senet.havuz' },
      { t: 'Taş tozundan bir mendile al.', to: 'e1b', set: 'toz_aldi', guven: { sir: +1 } },
      { t: 'Salih’in yanına çömel: “Baban başka ne derdi?”', to: 'e1b', set: 'ismail_sordu', guven: { salih: +1 } }] },

  e1b: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Fener ışığı demir bir merdiveni buluyor. Merdiven yarı yolda bir parmaklıkla kesiliyor; parmaklığın ardında kuru bir sahanlık, sonra kara su.', 'havuza_bakti'],
    [N, 'Parmaklığın iki çubuğu yeni bükülmüş. Biri geçmeye çalışmış.', 'havuza_bakti'],
    [N, 'Tozu mendile alıyorsun. Tozun içinde mavi bir şey parlıyor; tebeşir kırıntısı.', 'toz_aldi'],
    ['salih', 'Her on dört kasım gecesi eve gelmezdi. Sabah gözleri kıpkırmızı dönerdi. Annem sormazdı.', 'ismail_sordu'],
    ['salih', 'Necdet Bey babama alacaklı gibi bakardı. Babam da ona borçlu gibi. Çocukken anlamazdım.', 'ismail_sordu'],
    [N, 'Bahçe kapısından bir motor sesi geliyor. Beyaz bir cip duruyor, içinden uzun boylu bir adam iniyor.']],
    next: 'e2' },

  e2: { set: 'bahce', on: ['orhan', 'salih'], soru: 'Orhan’ın planını ne yapacaksın?',
    tepki: [{ satir: 1, secenekler: [{ t: 'Hoş geldiniz.', y: 1, cevap: 'Hoş bulduk. Harika bir yapı. Harika.' }, { t: '(elini sık)', y: 0 }, { t: 'Neyi ölçüyorsunuz?', y: -1, cevap: 'Her şeyi. Mimarlık bu.' }] }],
    lines: [
    [N, 'Keten gömlekli, lacivert güverte ayakkabılı bir adam. Kulağında bir kalem, ellerinde mavi bir toz var.'],
    ['orhan', 'Orhan Tekin. Alıcının mimarıyım. Röleve için geldim; evin ölçüsünü alacağım.'],
    ['orhan', 'Tayfun Bey her yeri göstereceğinizi söyledi. Teşekkür ederim.', 'k4_tayfun_al'],
    ['orhan', 'Tayfun Bey bekçinin biraz zor biri olduğunu söyledi. Ben zor insanları severim.', 'k4_tayfun_ret'],
    ['orhan', 'Tayfun Bey sizden çok memnun. Her yeri göstereceğinizi söyledi.', 'k4_tayfun_oyun'],
    [N, 'Elindeki planı havuzun kenarına açıyor. Bütün yalı çizilmiş; mahzen, kayıkhane, dehliz.'],
    [N, 'Havuzun altında hiçbir resmî planda olmayan bir oda çizilmiş. Yanına teknik, köşeli büyük harflerle yazmış: “SARNIÇ, KURU KISIM.”'],
    ['orhan', 'Mahzenin dışarıya bakan küçük bir penceresi var, içeriden görünmüyor. İlginç, değil mi?']],
    ipucu: 'Bu adam, kimsenin bilmediği bir odayı biliyor. Bildiğini ona belli edersen o da sana belli eder.',
    choices: [
      { t: 'O bahçeye bakarken planın fotoğrafını çek.', to: 'e2b', set: 'k5_plan_foto', delil: 'plan', adim: 'g5_senet.orhan', guven: { sir: +1 },
        buyuk: 'Orhan’ın planını gizlice fotoğrafladın.' },
      { t: 'Parmağını sarnıca koy: “Bu oda ne, Orhan Bey?”', to: 'e2b', set: 'k5_plan_sor', delil: 'plan', adim: 'g5_senet.orhan',
        buyuk: 'Orhan’a sarnıcı sordun. Artık bildiğini biliyor.' },
      { t: 'Kerem’i ara, Orhan’ı bahçeden çıkarsın.', to: 'e2b', set: 'k5_plan_kerem', guven: { kerem: +1 },
        buyuk: 'Orhan’ı bahçeden Kerem’e çıkarttırdın.' }] },

  e2b: { set: 'bahce', on: ['orhan', 'salih', 'kerem?k5_plan_kerem'], lines: [
    [N, 'Telefonu kalçanın hizasında tutup iki kare çekiyorsun. Orhan dönünce telefonu cebine koyuyorsun; görmedi.', 'k5_plan_foto'],
    ['orhan', 'Sarnıç mı? Eski evlerde olur. Su toplanırmış. Bizim için önemsiz.', 'k5_plan_sor'],
    [N, 'Ama planı katlarken parmakları hızlanıyor. Gözlerini senden ayırmıyor.', 'k5_plan_sor'],
    [N, 'Yirmi dakika sonra Kerem geliyor. “Orhan Bey, tapudan acil aradılar” diyor ve adamı koluna takıp götürüyor.', 'k5_plan_kerem'],
    ['kerem', 'Tapudan arayan yok. Ama bir saat oyalarım. Bana bir simit borçlusun.', 'k5_plan_kerem'],
    [N, 'Orhan bahçe kapısında durup yan eve, Feride’nin ahşap evine bakıyor.'],
    ['orhan', 'Sevim Hanım’ın evi, değil mi? Ne güzel korunmuş.'],
    [N, 'Sevim. Feride’nin annesi. Yıllar önce ölmüş bir kadının adını bir mimar nereden biliyor?']],
    next: 'e2c' },

  e2c: { set: 'iskele', on: ['orhan', 'salih'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Doğru.', y: 1, cevap: 'Doğru tabii.' }, { t: '(Orhan’a bak)', y: 0 }, { t: 'Bıraksana baksın.', y: -1, cevap: 'Bırakmam.' }] }],
    lines: [
    [N, 'Orhan gitmeden önce kayıkhanenin önünde duruyor. Demir kapının menteşelerine bakıyor; yağlı ve parlak.'],
    [N, 'Salih, Orhan daha bir şey demeden kapının önüne geçiyor. Kollarını kavuşturmuyor; yalnızca orada duruyor.'],
    ['salih', 'Kayıkhanede kayık var, Orhan Bey. Başka bir şey yok.'],
    ['orhan', 'Yine de bir göz atmam lazım. Eskiden mahzene açılan bir geçit varmış.', '!k5_plan_kerem'],
    ['orhan', 'Kerem Bey beni bırakınca bir dakika dönüp bakayım dedim. Eskiden mahzene açılan bir geçit varmış.', 'k5_plan_kerem'],
    [N, 'Orhan gülümsüyor, bir adım geri çekiliyor. Islak taşta ayakkabısının izi kalıyor.']],
    ipucu: 'Bu adamı kayıkhaneye sokarsan ne aradığını görürsün. Sokmazsan, aradığı şey biraz daha saklı kalır.',
    choices: [
      { t: 'Islak taştaki ize eğil.', to: 'e2d', set: 'izi_gordu', guven: { sir: +1 } },
      { t: 'Salih’in yanında dur: “Bugün kayıkhane kapalı.”', to: 'e2d', set: 'kayikhane_kapali', guven: { salih: +1 } },
      { t: 'Orhan’a kapıyı aç, yanından ayrılma.', to: 'e2d', set: 'kayikhane_acik', guven: { salih: -1, sir: +1 } }] },

  e2d: { set: 'iskele', on: ['orhan', 'salih'], lines: [
    [N, 'Taşta balık kılçığı desenli bir taban izi. Kırk dört, kırk beş numara. Üçüncü basamaktaki izi hatırlıyorsun.', 'izi_gordu'],
    [N, 'Orhan iz kurumadan uzaklaşıyor. Arkasına bakmıyor.', 'izi_gordu'],
    ['orhan', 'Tabii. Başka zaman. Ev kaçmıyor.', 'kayikhane_kapali'],
    [N, 'Kayıkhaneye giriyorsunuz. Orhan kayığa bakmıyor bile; doğrudan taş duvardaki alçak demir kapıya gidiyor, kilidini parmağıyla yokluyor.', 'kayikhane_acik'],
    ['orhan', 'Bu kapı mahzene çıkıyor, değil mi? Ne güzel. Ne güzel korunmuş.', 'kayikhane_acik'],
    [N, 'Orhan’ın cipi yokuştan iniyor. Salih uzun süre kapının önünde dikiliyor, sonra kayıkhanenin kapısını iki kere kilitliyor.']],
    next: 'g5kalem' },
  // Eklenen sahne (gizem): Orhan'ın düşürdüğü kalem.
  g5kalem: { set: 'bahce', on: [], soru: 'Kalemi ne yapacaksın?', lines: [
    [N, 'Kuru havuzun kenarında, yaprakların arasında bir şey duruyor. Orhan’ın kulağındaki kalem; ucu dişlenmiş bir marangoz kalemi.'],
    [N, 'Kalemin gövdesine ince bir kâğıt sarılmış, lastikle tutturulmuş. Teknik, köşeli büyük harflerle bir liste.'],
    [N, '“BASAMAK 3, TAMAM. DEHLİZ, TAMAM. SARNIÇ, KURU KISIM, ?. SEVİM, ?.” Harfler cetvelle çizilmiş gibi düzgün.'],
    [N, 'Yokuştan bir motor sesi geliyor, geri dönüyor gibi.']],
    ipucu: 'Kalem kaybolursa sahibi aramaya gelir. Bulunduğu yerde durursa, bulunduğunu hiç bilmez.',
    choices: [
      { t: 'Listeyi cebine koy, kalemi havuza at.', to: 'g5kalem2', set: 'g5_liste' },
      { t: 'Listenin fotoğrafını çek, kalemi olduğu yere bırak.', to: 'g5kalem2', set: 'g5_geri' }] },
  g5kalem2: { set: 'bahce', on: [], lines: [
    [N, 'Kalem ızgaranın arasından düşüp aşağıda bir yerde taşa çarpıyor. Liste cebinde, lastiği hâlâ üstünde.', 'g5_liste'],
    [N, 'Cip bahçe kapısında duruyor. Orhan iniyor, yerlere bakıyor, kulağını yokluyor. Bir şey bulamadan geri biniyor.', 'g5_liste'],
    [N, 'Fotoğrafı çekip kalemi yaprakların arasına geri bırakıyorsun. Beş dakika sonra cip kapıda duruyor.', 'g5_geri'],
    [N, 'Orhan doğruca havuza yürüyor, kalemi alıp kulağına takıyor. Sana bakıp gülümsüyor: “Unutkanlık.”', 'g5_geri'],
    [N, 'Sevim. Listede Feride’nin annesinin adı var, yanında bir soru işareti. Bu adam yıllar önce ölmüş bir kadını arıyor.'],
    [N, 'Salih kulübenin kapısından sana bakıyor. Ne bulduğunu sormuyor, ama elindeki küreği bırakmıyor da.']],
    next: 'e3' },

  e3: { set: 'mahzen', mood: 'gergin', bolum: 'Öğle', on: ['salih', 'nermin'], lines: [
    [N, 'Öğlen Salih mahzenden sarılı bir halıyla çıkıyor. Dizleri titriyor.'],
    ['salih', 'Hamdi’ye gidecek bu. Kapalıçarşı. Otuz yıldır ben götürürüm. Bugün dizlerim götürmüyor.'],
    [N, 'Nermin kayıkhane kapısından başını uzatıyor. Halının köşesini gösteriyor.'],
    ['nermin', 'Köşeye bir düğüm attım. Hamdi Bey anlar. Teşekkür düğümü. Salih götürmezse, Hamdi Bey bunu görmeden kimseye güvenmez.'],
    [N, 'Halı ağır, sırtına alınca lavanta kokusu boynuna siniyor.'],
    [N, 'Nermin halının köşesini bir kere daha düzeltiyor. “Vapurda dik tut” diyor. “Yatırırsan deniz akar.”']],
    ipucu: 'Çarşıya kiminle gittiğin, oradan kiminle ne bilerek döneceğini değiştirir.',
    choices: [
      { t: 'Feride’yi çağır. Çarşıyı o bilir.', to: 'e4', set: 'carsi_feride', guven: { feride: +1 } },
      { t: 'Kerem’i çağır. Arabası var.', to: 'e4', set: 'carsi_kerem', guven: { kerem: +1 } },
      { t: 'Tek başına git, vapurla.', to: 'e4', set: 'carsi_yalniz', guven: { salih: +1 } }] },

  e4: { set: 'sokak', bolum: 'Kapalıçarşı', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    [N, 'Kapalıçarşı’nın arka sokaklarından birinde, tabelası solmuş bir dükkân: Hamdi Halı, 1961.'],
    [N, 'İçeride yetmişlik, bastonlu, bıyıklı bir adam. Köşede, tezgâhın yanında boş bir tabure var.'],
    ['hamdi', 'O tabure Salih’in. Otuz yıldır başkası oturmadı.'],
    ['feride', 'Hamdi Bey, ben Feride. Beş yıl önce sizden bir halı almıştım.', 'carsi_feride'],
    ['kerem', 'Merhaba efendim, biz Salih Usta’nın...', 'carsi_kerem'],
    ['hamdi', 'Salih’in yerine gelen bir yabancıya halı almam. Bana bir işaret göster.']],
    ipucu: 'Hamdi otuz yıldır Salih’ten halı alıyor. Halının kendisi bir şey söyleyebilir.',
    oyun: { tur: 'kanit', kim: 'hamdi', soru: 'Hamdi’ye ne gösteriyorsun?', esyalar: [
      { id: 'dugum', ad: 'Halının köşesindeki düğüm', t: 'Nermin’in bu sabah attığı küçük, çift ilmekli düğüm.', sonuc: 'dogru', tepki: 'Hamdi düğümü parmağıyla yokluyor. Gözleri yumuşuyor. “Teşekkür. Otuz yıldır her halıda bir tane.”' },
      { id: 'not', delil: 'l_notu', sonuc: 'yanlis', tepki: 'Hamdi notu okuyup geri veriyor. “Bu Salih’in yazısı değil. Bu çok eski. Bunu bana neden gösteriyorsun?”' },
      { id: 'yaprak', ad: 'Dut yaprağı', t: 'Halıya takılmış kuru bir dut yaprağı.', sonuc: 'komik', tepki: 'Hamdi yaprağı alıp kokluyor. “Salih’in bahçesinden. Ama bu işaret değil, çöp.”' }],
      sonucMetni: { dogru: 'Hamdi tabureyi sana çekiyor.', yanlis: 'Hamdi bastonuna yaslanıyor, bir süre susuyor.', komik: 'Hamdi gülüyor. İlk kez.' } },
    choices: [
      { t: 'Hamdi düğümü tanıdı.', to: 'e4b', sonuc: 'dogru', set: 'hamdi_acik', adim: 'g5_senet.hamdi' },
      { t: 'Hamdi temkinli kaldı.', to: 'e4b', set: 'hamdi_temkin' }] },

  e4b: { set: 'sokak', on: ['hamdi'], delil: 'l_dugumu', lines: [
    ['hamdi', 'Gel, arka odaya. Salih’ten başka kimseye göstermedim.', 'hamdi_acik'],
    ['hamdi', 'Peki. Salih aradı zaten, bir yabancı gelecek dedi. Gel, arka oda.', 'hamdi_temkin'],
    [N, 'Arka oda tavana kadar halı. Hepsinin köşesinde aynı küçük N düğümü var. Hiçbiri satılmamış.'],
    ['hamdi', 'Bunları satamadım. Her birinde bir deniz var. Satılmaz bunlar.'],
    [N, 'En altta, rengi solmuş bir halı daha duruyor. Köşesinde N değil, L düğümü var. Ortasında beyaz bir merdiven; üçüncü basamağı yok.'],
    ['hamdi', '1973. Önce Çengelköylü bir balıkçı getirdi, yedi yıl o getirdi. Seksenden sonra her yıl bir tane, kendi eliyle. Kuzguncuklu Sevim Hanım. Kırmızı kurdeleyle bağlardı.'],
    ['hamdi', 'Bir kere “her halıda bir deniz olsun” demişti. Nermin Hanım’ın halılarında da deniz var. Aynı el gibi. Ama değil.']],
    ipucu: 'Hamdi’nin bildiği her şey bir halıda. Neyi soracağını iyi seç.',
    choices: [
      { t: 'L halısını satın almak iste.', to: 'e4c', set: 'l_hali_aldi', adim: 'g5_senet.sevim', guven: { iz: +1 } },
      { t: '“Sevim Hanım’ı anlatın.”', to: 'e4c', set: 'sevimi_sordu', adim: 'g5_senet.sevim' },
      { t: '“Bu halıyı başka soran oldu mu?”', to: 'e4c', set: 'hamdiye_sordu', guven: { sir: +1 } }] },

  e4c: { set: 'sokak', on: ['hamdi'], lines: [
    ['hamdi', 'Satmam. Ama sana emanet ederim. Salih’e götür. O bilir kime vereceğini.', 'l_hali_aldi'],
    [N, 'Hamdi kurdeleyi çözüyor. Kurdelenin altında, halının kenarında ip izi gibi ezilmiş bir sıra var.', 'l_hali_aldi'],
    ['hamdi', 'Az konuşurdu. Sol bileğine hep bir bez sarardı. Otuz beş yaşında bile genç kız gibi utanırdı. Kızı olunca halı getirmeyi bıraktı.', 'sevimi_sordu'],
    ['hamdi', 'Oldu. Geçen ay bir adam geldi. Kulağında kalem vardı. L düğümlü halıları sordu, kimin getirdiğini sordu. Söylemedim.', 'hamdiye_sordu'],
    ['hamdi', 'Ama Sevim Hanım’ın adını defterden okudu galiba. Ben çay koyarken.', 'hamdiye_sordu'],
    [N, 'Dükkândan çıkmak üzereyken kapıdan bir turist çifti giriyor.']],
    next: 'g5turist' },
  // Eklenen sahne (gündelik komedi): turistler N halısını istiyor.
  g5turist: { set: 'sokak', on: ['hamdi'], soru: 'Turistlere ne diyeceksin?', lines: [
    [N, 'Kadın arka odanın aralık kapısından N düğümlü halılardan birini görmüş. İngilizce, hızlı hızlı soruyor: kaç para?'],
    [N, 'Hamdi bir kelimesini anlamıyor. Bastonuyla sana işaret ediyor: “Sen söyle.”'],
    [N, 'Adam cüzdanını çoktan çıkarmış. Döviz desteleri tezgâhın üstünde.'],
    [N, 'Kadının parmakları halının kenarındaki maviye uzanıyor. Hamdi bastonunu sessizce araya koyuyor.']],
    ipucu: 'Bir halının fiyatını söylemek, onu dokuyanın değerini söylemektir.',
    choices: [
      { t: '“Satılık değil. Hiçbiri.”', to: 'g5turist2', set: 'g5_satilmaz' },
      { t: '“Fiyatı bir deniz. Bir de otuz yıl.”', to: 'g5turist2', set: 'g5_deniz' }] },
  g5turist2: { set: 'sokak', on: ['hamdi'], lines: [
    [N, 'Kadın omuz silkip vitrindeki başka bir kilime yöneliyor. Hamdi başını sallıyor; anlamadığı dilde ne dediğini anlamış.', 'g5_satilmaz'],
    ['hamdi', 'Satılmaz. Doğru. Otuz yıldır bunu yabancı dilde nasıl söyleyeceğimi bilmiyordum.', 'g5_satilmaz'],
    [N, 'Adam gülüyor, sonra gülmesi geçiyor. Halıya bir kere daha bakıp cüzdanını cebine koyuyor. “Anladım” diyor, Türkçe.', 'g5_deniz'],
    ['hamdi', 'Ne dedin bilmiyorum ama doğru dedin. Salih de böyle bakardı onlara.', 'g5_deniz'],
    [N, 'Kapıdan çıkarken Hamdi arkandan sesleniyor: “Salih’e söyle, tabure bekliyor.”']],
    next: 'e5' },

  e5: { set: 'sokak', bolum: 'İskele meydanı', on: ['tayfun', 'orhan'], lines: [
    [N, 'Dönüşte vapurdan iner inmez iskele meydanındaki çay bahçesini görüyorsun. Köşe masada iki adam oturuyor.'],
    [N, 'Tayfun Sabuncuzade ve Mimar Orhan. Alıcının mimarı satıcıyla baş başa.'],
    [N, 'Orhan bir kâğıdın üstüne eğilmiş, parmağıyla bir yeri gösteriyor. Tayfun çakmağını açıp kapatıyor.'],
    ['tayfun', 'Bir hafta. On dördünde noter gelmeden bulunacak. Yoksa beton bulur.'],
    [N, 'Rüzgâr sesi götürüyor. Sonrasını duyamıyorsun.']],
    ipucu: 'Bir fotoğraf her şeyi kanıtlamaz ama unutturmaz da.',
    choices: [
      { t: 'Telefonu çıkar, ikisini aynı karede çek.', to: 'e5b', set: 'ikisini_cekti', guven: { sir: +1 } },
      { t: 'Masaya yürü, selam ver.', to: 'e5b', set: 'ikisine_selam' },
      { t: 'Görülmeden yalıya koş.', to: 'e5b', set: 'eve_kostu', guven: { nermin: +1 } }] },

  e5b: { set: 'sokak', on: ['tayfun', 'orhan'], lines: [
    [N, 'İki kare çekiyorsun. İkincisinde Orhan başını kaldırıp kameraya bakıyor. Gördü mü, bilmiyorsun.', 'ikisini_cekti'],
    ['tayfun', 'Ah, bekçimiz. Orhan Bey’le planları konuşuyorduk. Alıcı da memnun.', 'ikisine_selam'],
    ['orhan', 'Planlar. Evet.', 'ikisine_selam'],
    [N, 'Orhan kâğıdı katlayıp cebine koyuyor. Tayfun sana bir sandalye göstermiyor.', 'ikisine_selam'],
    [N, 'Yokuşu koşarak çıkıyorsun. Yalının bahçesinde her şey yerinde. Nermin’in halısını Salih’in kulübesine bırakıyorsun.', 'eve_kostu'],
    [N, 'Feride’nin penceresinde ışık yanıyor. Bu akşam ona bir şey söylemen gerekiyor; ne kadarını, henüz bilmiyorsun.']],
    next: 'e5c' },

  e5c: { set: 'yali', bolum: 'Akşamüstü', on: ['kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Annen ne dedi?', y: 1, cevap: 'Perdeleri ölçtü. Henüz ev bile yok.' }, { t: '(dinle)', y: 0 }, { t: 'Kapora mı verdin?', y: -1, cevap: 'Verdim. Ne yapayım?' }] }],
    lines: [
    [N, 'Akşamüstü Kerem bahçe kapısında beliriyor. Elinde bir dosya daha, yüzünde garip bir sevinç.'],
    ['kerem', 'Annemi deniz gören eve götürdüm. Balkona çıktı, on dakika hiç konuşmadı.'],
    ['kerem', 'Bir de şu: Orhan Bey bugün belediyeye gitmiş. Kuzguncuk’taki eski evlerin ruhsatlarını istemiş. Feride Hanım’ın evi de dahil.'],
    ['kerem', 'Alıcının mimarı yan evin ruhsatıyla ne yapar? Bilmiyorum. Sormak istemedim.'],
    [N, 'Kerem dosyayı göğsüne bastırıyor. Bu hafta her şeyi o dosyanın arkasına saklıyor.']],
    ipucu: 'Kerem bir şeyi fark etti ama adını koymaya korkuyor.',
    choices: [
      { t: '“Sor, Kerem. Bunu sormak senin işin.”', to: 'e5d', set: 'kerem_sor', guven: { kerem: +1 } },
      { t: '“Feride’ye söyleme. Korkmasın.”', to: 'e5d', set: 'kerem_soyleme' },
      { t: 'Ona çarşıdaki fotoğrafı göster: Tayfun ve Orhan.', to: 'e5d', set: 'kereme_foto', if: 'ikisini_cekti', guven: { kerem: +1, sir: +1 } },
      { t: '“Alıcı kim, Kerem? Hiç gördün mü?”', to: 'e5d', set: 'alici_sordu', guven: { sir: +1 } }] },

  e5d: { set: 'yali', on: ['kerem'], lines: [
    ['kerem', 'Benim işim. Peki. Yarın sorarım. Kekeleyerek sorarım ama sorarım.', 'kerem_sor'],
    ['kerem', 'Söylemem. Ama Feride Hanım her şeyi pencereden zaten görüyor.', 'kerem_soyleme'],
    [N, 'Kerem fotoğrafa bakınca bir süre hiçbir şey söylemiyor. “Alıcının mimarı satıcıyla baş başa” diyor sonunda. “Bu iyi değil.”', 'kereme_foto'],
    ['kerem', 'Alıcıyı hiç görmedim. Her şey Tayfun Bey’in üzerinden. Bir şirket. Adını bile tam hatırlamıyorum.', 'alici_sordu'],
    [N, 'Kerem giderken dönüp Feride’nin evine bakıyor. Sonra arabasına binip uzun süre çalıştırmıyor.']],
    next: 'g5aku' },
  // Eklenen sahne (komplikasyon): Kerem'in arabası çalışmıyor.
  g5aku: { set: 'sokak', on: ['kerem'], soru: 'Kerem’e nasıl yardım edeceksin?', lines: [
    [N, 'Sonunda anahtarı çeviriyor. Motor iki kere öksürüp susuyor. Üçüncüde hiçbir ses çıkmıyor.'],
    ['kerem', 'Akü. Sabah farları açık unuttum. Annemi deniz gören eve götürürken.'],
    [N, 'Yokuş arabanın önünden aşağı, iskeleye kadar iniyor. Kerem direksiyona alnını dayıyor.'],
    [N, 'Arka koltukta lastikle bağlı rulo planlar duruyor. Birinin ucunda, köşeli harflerle: “SABUNCUZADE YALISI, RÖLEVE.”'],
    ['kerem', 'Tayfun Bey’e “bir saat sonra oradayım” dedim. Orhan Bey’in planlarını getirecektim.']],
    ipucu: 'Bir arabayı yokuştan itmek iki kişilik bir iştir. Oturup beklemek de.',
    choices: [
      { t: '“Vitese tak. Ben arkadan iterim.”', to: 'g5aku2', set: 'g5_itti' },
      { t: '“Bırak gitmesin. İçeri gel, çay koyarım.”', to: 'g5aku2', set: 'g5_cay' }] },
  g5aku2: { set: 'sokak', on: ['kerem'], lines: [
    [N, 'Arabayı itiyorsun. Yokuşun yarısında motor homurdanıp çalışıyor. Kerem camdan kolunu çıkarıp sallıyor; ceketin kolu bileğine kadar iniyor.', 'g5_itti'],
    [N, 'Telefonuna bir mesaj düşüyor: “Sağ ol. Planları Tayfun Bey’e götürüyorum. Keşke götürmesem.”', 'g5_itti'],
    [N, 'Kerem salonda çayını iki eliyle tutuyor. Piyanoya bakıyor, dokunmuyor.', 'g5_cay'],
    ['kerem', 'Tayfun Bey bir saat beklesin. Ben de bir saat burada oturayım. Burada korkmuyorum, garip.', 'g5_cay'],
    [N, 'Pencereden yan eve bakıyor. Feride’nin perdesi aralık; o da bakıyor.', 'g5_cay'],
    [N, 'Bir saat sonra Kerem’in telefonu üç kere çalıyor. Üçüncüsünde açmıyor; ekranı ters çevirip çayını yavaşça bitiriyor.', 'g5_cay']],
    next: 'e6' },

  e6: { set: 'kuzguncuk_oda', mood: 'gece', bolum: 'Akşam', on: ['feride'], soru: 'Feride’ye annesinin kim olduğunu söyleyecek misin?',
    tepki: [{ satir: 1, secenekler: [{ t: 'Gördüm.', y: 1, cevap: 'Annemin halısı mı? Söyle.' }, { t: '(otur)', y: 0 }, { t: 'Uzun hikâye.', y: -1, cevap: 'Benim gecelerim uzun.' }] }],
    lines: [
    [N, 'Feride kapıyı açınca yüzüne bakıp bir şey olduğunu anlıyor.'],
    ['feride', 'Çarşıda bir şey gördün. Annemle ilgili.'],
    ['feride', 'Hamdi Bey annemi hatırladı mı? Ben de oradaydım ama ben bir halı gördüm, sen başka bir şey gördün.', 'carsi_feride'],
    [N, 'Sevim Hanım her yıl L düğümlü bir halı getirmiş. Leman’ın düğümü. Feride’nin annesinin sol bileğinde bir ip izi. “Bir kapı kapandı üstüme.”'],
    [N, 'Nermin’in odasındaki demir kapak. Halamın kapısı. Leman denize düşmemiş; gitmiş. Ve yan eve, başka bir adla, geri gelmiş olabilir.'],
    ['feride', 'Söyle. Ne olursa söyle.']],
    ipucu: 'Bu cümle Feride’nin annesini, otuz sekiz yılını ve bu evle bağını değiştirebilir. Ne zaman ve kimin ağzından duyacağını sen seçiyorsun.',
    choices: [
      { t: '“Annen Leman’dı, Feride. Nermin’in halası. Siz kuzensiniz.”', to: 'e6b', set: 'k5_feride_soyle', adim: 'g5_senet.sevim', guven: { feride: +1, kuzen: +1 },
        buyuk: 'Feride’ye annesinin Leman olduğunu söyledin.' },
      { t: '“Emin olmadan söylemem. Bir şey bulunca söyleyeceğim.”', to: 'e6b', set: 'k5_feride_bekle', guven: { feride: -1 },
        buyuk: 'Feride’ye annesini emin olana kadar söylemedin.' },
      { t: '“Bunu sana ben söylememeliyim. Bu gece Nermin’e gidelim.”', to: 'e6b', set: 'k5_feride_nermin', guven: { nermin: +1, kuzen: +1 },
        buyuk: 'Feride’yi gece yarısı Nermin’in kapısına götürdün.' }] },

  e6b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir süre hiçbir şey söylemiyor. Sonra gülmeye başlıyor, sessiz, sonra ağlıyor. İkisi aynı anda.', 'k5_feride_soyle'],
    ['feride', 'Annem “deniz kimseyi almaz, insanlar alır” derdi. Ondan derdi. Her on dört kasımda yirmi bire kadar sayardı. Ondan sayardı.', 'k5_feride_soyle'],
    ['feride', 'Peki. Bekleyeceğim. Otuz yıl bekledim, bir hafta ne ki.', 'k5_feride_bekle'],
    [N, 'Ama sesi kırık. Kapıyı kapatırken bir an duruyor, sonra kapatmıyor; aralık bırakıyor.', 'k5_feride_bekle'],
    [N, 'Feride hırkasını alıyor. Elleri titriyor ama düğmelerini doğru ilikliyor.', 'k5_feride_nermin'],
    ['feride', 'Otuz yıldır bu evden çıkıp o eve girmeyi bekledim. Gece yarısı. Peki.', 'k5_feride_nermin'],
    [N, 'Feride annesinin dikiş kutusunu açıyor. En altta, kumaş bir kesenin içinde yonca başlı pirinç bir anahtar var. Başına L harfi çizilmiş.'],
    [N, 'Yanında söz düğümüyle bağlanmış kırmızı bir ip ve annesinin el yazısıyla bir not: “Açma. Ama atma da.”']],
    ipucu: 'Bu anahtar bir kapıyı açacak. O kapıyı kiminle açacağın, anahtarın kimde durduğuna bağlı.',
    choices: [
      { t: 'Anahtarı al: “Ben saklarım.”', to: 'e6c', set: 'anahtar_aldi', adim: 'g5_senet.anahtar' },
      { t: 'Anahtarı Feride’nin avucuna kapat: “Senin.”', to: 'e6c', set: 'anahtar_feridede', adim: 'g5_senet.anahtar', guven: { feride: +1 } },
      { t: 'Anahtarı basamağın altındaki kutuya koymayı öner.', to: 'e6c', set: 'anahtar_kutuda', adim: 'g5_senet.anahtar', guven: { nermin: +1 } }] },

  e6c: { set: 'mahzen', mood: 'gece', on: ['nermin', 'feride?k5_feride_nermin'], lines: [
    [N, 'Gece yarısından önce Feride’yi kayıkhane yolundan Nermin’in kapısına götürüyorsun. Yirmi bir kere vuruyorsun; sürgü çekiliyor.', 'k5_feride_nermin'],
    [N, 'Nermin kapıda donuyor. Feride de. Sonra Nermin elini kaldırıp Feride’nin yüzüne dokunuyor; Sevim ablanın yüzüne dokunur gibi.', 'k5_feride_nermin'],
    ['nermin', 'Küçük Feride. Şarkıyı unuttun mu?', 'k5_feride_nermin'],
    ['feride', 'Hiç unutmadım. Başka hiçbir şey çalmadım.', 'k5_feride_nermin'],
    [N, 'Gece yarısından önce mahzene iniyorsun. Nermin sürgüyü çekiyor. Bugün çarşıda olanları anlatıyorsun.', '!k5_feride_nermin'],
    ['nermin', 'Sevim abla. Bana dokumayı o öğretti. Yirmi bir vuruşu o. Halam olduğunu bilmeden.'],
    ['nermin', 'Bu anahtar halamın kapısını açar mı? Bilmiyorum. Bilmek de istemiyorum. Bu gece değil.'],
    [N, 'Feride tezgâhın başına oturup kirkiti eline alıyor. Bir sıra vuruyor, yirmi bir kere. Nermin gözlerini kapatıp sayıyor.', 'k5_feride_nermin'],
    [N, 'Nermin tezgâha dönüyor. Bir süre konuşmadan dokuyor. Sonra “Feride biliyor mu?” diye soruyor, sana bakmadan.', '!k5_feride_nermin'],
    ['nermin', 'Biliyorsa iyi. Bilmiyorsa da iyi. Ben artık hangisinin iyi olduğunu bilmiyorum.', 'k5_feride_soyle'],
    ['nermin', 'Bekle. Doğru. Her şeyi bir anda söylersen insan taşıyamaz. Ben taşıyamadım.', 'k5_feride_bekle']],
    next: 'g5mesaj' },

  // Mini oyun (sohbet): Salih büyük harfle yazıyor.
  g5mesaj: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Telefon titriyor. Salih ilk kez sana mesaj yazıyor. Büyük harflerle.']],
    ipucu: 'Salih yazmayı sevmez. Ona nasıl cevap verdiğin bu gece nöbetin nasıl geçeceğini belirler.',
    oyun: { tur: 'sohbet', kim: 'salih', soru: 'Salih yazıyor.', akis: [
      ['salih', 'HAMDİ NE DEDİ'],
      { secenek: [
        { t: 'Tabure seni bekliyor dedi.', y: 1, cevap: [['salih', 'BEKLESİN']] },
        { t: 'Sevim Hanım’ı anlattı.', y: 0, cevap: [['salih', 'BİLİYORDUM. BABAM BİLİYORDU']] },
        { t: 'Yarın anlatırım.', y: -1, cevap: [['salih', 'PEKİ']] }] },
      ['salih', 'BU GECE YATMAM. BAHÇEDEYİM'],
      { secenek: [
        { t: 'Ben de yatmam. Birlikte bekleriz.', y: 1, cevap: [['salih', 'FENERİ SÖNDÜRME']] },
        { t: 'Yat Salih Usta. Kalbin.', y: 0, cevap: [['salih', 'KALBİM İYİ. YATMAM']] }] }],
      sonucMetni: { iyi: 'Salih bir fener fotoğrafı gönderiyor; bulanık, ama yanıyor.', orta: 'Salih bir şey yazmıyor. Kulübenin ışığı yanık.', kotu: 'Salih yazmayı bırakıyor.' } },
    choices: [
      { t: 'Salih’le birlikte nöbet tuttun.', to: 'e7', sonuc: 'iyi', set: 'nobet_birlikte', guven: { salih: +1 } },
      { t: 'Salih’e iyi geceler dedin.', to: 'e7', set: 'nobet_yalniz' }] },

  e7: { set: 'iskele', mood: 'gece', bolum: 'Gece yarısı', on: [], delil: 'tehdit_notu', lines: [
    [N, 'Gece yarısı vuruşlar yine bahçenin altından geliyor. Aceleci, düzensiz. Ardından keski sesi; bu kez daha uzun, daha derin.'],
    [N, 'Salih’le birlikte bahçede, kuru havuzun yanında bekliyorsunuz. Ses ayaklarınızın altından geliyor.', 'nobet_birlikte'],
    [N, 'İskeleye koşuyorsun. Karanlıkta, ışıkları sönük bir tekne Çengelköy’e doğru açılıyor. Motoru kısık.'],
    [N, 'Döndüğünde mahzen kapısının asma kilidi açık. Üçüncü basamağın tahtası yerinden oynamış.'],
    [N, 'Kutuda Nermin’in kâğıtlarının üstünde yeni bir not var. Teknik, köşeli büyük harfler: “KIZI YUKARI ÇIKARIRSANIZ SARNIÇ ONU GERİ ALIR.”'],
    [N, 'Bu harfleri tanıyorsun. Sabah havuzun kenarında bulduğun listedeki harflerin aynısı.', 'g5_liste'],
    [N, 'Telefonundaki fotoğrafı açıyorsun. Listedeki harflerle aynı el, aynı köşeler.', 'g5_geri'],
    [N, 'Kâğıtları sayıyorsun. En eskisi eksik. Hiç okumadığın, sararmış, “Bugün sekizinci gün” diye başlayan kâğıt.']],
    ipucu: 'Bu not Nermin’i korkutmak için yazıldı. Onun görüp görmemesi senin elinde.',
    choices: [
      { t: 'Notu cebine koy. Delil.', to: 'e8', set: 'tehdit_cep', guven: { sir: +1 } },
      { t: 'Notu Salih’e götür.', to: 'e8', set: 'tehdit_salih', guven: { salih: +1 } },
      { t: 'Notu buruştur, at. Nermin görmesin.', to: 'e8', set: 'tehdit_at', guven: { nermin: +1, sir: -1 } }] },

  e8: { set: 'mahzen', mood: 'gece', on: ['nermin'], son: true, lines: [
    [N, 'Notu katlayıp cebine koyuyorsun. Kâğıt ince, pahalı; teknik çizim kâğıdı.', 'tehdit_cep'],
    [N, 'Salih notu okuyunca yüzü kızarıyor. “Bu benim harfim değil” diyor. “Benim harflerim yuvarlak.”', 'tehdit_salih'],
    [N, 'Notu buruşturup cebine tıkıyorsun. Ama Nermin’in gözü kutuda; bir şey eksik, biliyor.', 'tehdit_at'],
    [N, 'Arkanda bir ses. Nermin merdivenin başında, üçüncü basamağın üstünde duruyor. Bir ayağı havada.'],
    ['nermin', 'O kâğıt halamındı. Kutuyu ilk o kullanmış. Ben buldum, saklamıştım.'],
    ['nermin', 'Basarsam zil çalar. Adam geldiğimi anlar. Belki de anlasın artık.'],
    [N, 'Ayağı tahtanın bir parmak üstünde titriyor. Otuz yılın bütün ağırlığı o bir parmakta.']],
    gelecek: 'Nermin otuz yıl sonra üçüncü basamağa basmak üzere. Havuzun altında biri kazmaya devam ediyor.' }
} };
