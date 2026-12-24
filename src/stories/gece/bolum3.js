import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 3: "Bir Haftanın Sonu"
// Beşinci, altıncı ve yedinci gün. Kerem'in kırmızı ringası (Salih'in banka cüzdanı: "kızı esir tutup halılarını satıyor"),
// Feride'nin son hatırası, mahzenin arka duvarındaki taş kaplı kapı (sürgü içeriden), yedinci gece Nermin, şafakta yeni bir kanca.
//
// ÇÖZÜM: 14 Kasım 1996'da Rüştü Bey yalıyı satmak için kızının imzasını taklit eder; satış ancak Nermin tapuda bizzat
// görünürse tamamlanacaktır. Nermin "bir haftalığına" annesinin halı tezgâhının durduğu, kayıkhaneye bitişik eski kiler odasına
// saklanır; Salih (bahçıvanın oğlu) tezgâhı içeri taşır, kapının yüzünü taşla kaplar, kayıkhane kapısını açık bırakıp
// herkesi denize baktırır. Rüştü Bey baharda kalpten ölür; Nermin, babasının kolunu son tuttuğu üçüncü basamağa bir daha
// basamaz ve gün ışığına çıkamaz hâle gelir. Otuz yıl gece dışarı çıkar (kayıkhane, bahçe, mutfak), gündüz halı dokur.
// Salih halıları Kapalıçarşı'da satar, parayı Nermin'in kendi hesabına yatırır. Sesler: kirkitle her sıranın sonunda yirmi bir
// vuruş; piyanoya giden tel (babasına "buradayım" demek için çaldığı nota); üçüncü basamağın altındaki zil teli ve posta kutusu.
// Gaiplik kararı, kişi sağ çıkarsa hükümsüz kalır: Nermin'in gün ışığına çıkması satışı durdurur.
// Kırmızı ringa: Salih'in 1996 ifadesi ve banka cüzdanı (esaret şüphesi) — içeriden sürgü ve hesabın sahibi bunu çürütür.
//
// YENİ KARAKTER (bu bölümün cast'ında): nermin (Nermin Sabuncuzade, 49). Mekânlar: yali, bahce, mahzen, iskele.
// 1. bölümden okunan: soz_verdi, cay_koydu, alay_etti, feride_tanik, kerem_davet, el_salladi.
// 2. bölümden okunan: mektubu_aldi, salihe_guvendi, polis_dedi, davet_yazdi, ikinci_bardak, tepsiye_dokunmadi, adini_yazdi,
//   soru_yazdi, dosyayi_okudu, keremi_sordu, keremle_kaldi, mimari_oyaladi, inandi, feride_suphe, el_ele, feridele_kaldi,
//   gordugunu_sordu, haliya_bakti, salihi_sordu, ucu_birlikte.
// SEZON UZATMASI: eski final kararı ve sonlar 10. bölüme (bolum10.js, sonlar.js) taşındı. Bölüm artık c8 ile biter (`son: true`):
//   şafakta herkes salondayken aşağıda zil çalar; üçüncü basamakta yabancı bir erkek ayakkabısının tuzlu izi (delil yabanci_iz);
//   kapıda Tayfun Sabuncuzade (4. bölümde sahneye çıkar). Bkz. docs/GECE_KANON.md.

export const cast = {
  nermin: { ad: 'Nermin', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] }
};

// GÖREVLER VE MİNİ OYUNLAR: g3soguk soğuk açılış (şafak, iskele, ışığa alışmamış gözler) -> c1
//   c3a -> g3mesaj altıncı gece Kerem yazıyor (sohbet) -> c4
//   c5a / c5b / c5c -> g3sira otuz yılı sırala (sıra) -> c6
//   c6c -> g3salih kayıkhanede Salih ve otuz yıllık tepsi (uzun konuşma) -> g3salih2 -> c7 (süreli karar; varsayılan: Salih’in yanında kal)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g3_salih_kal / g3_salih_soyle / g3_salih_tepsi
export const bolum3 = { start: 'g3soguk',
  onceki: [
    ['Basamağın altındaki kâğıda adını yazdın.', 'adini_yazdi'],
    ['Kâğıda adının yerine bir soru yazdın: “Sen kimsin?”', 'soru_yazdi'],
    ['Salih’in kulübesinden bir mektup aldın. Altında tek harf: N.', 'mektubu_aldi'],
    ['Feride’nin halısında bir N düğümü buldun.', 'haliya_bakti'],
    ['Mahzenin arka duvarına vurdun. Öbür yandan cevap geldi. Sonra bir ses adını söyledi.']],
  gorevler: [
    { id: 'g3_hafta', ad: 'Bir haftanın sonu', alt: 'Pazartesi tapuda imza. Duvarın ardında biri adını biliyor. Bir hafta bitmek üzere.',
      adimlar: [{ id: 'salih', ad: 'Salih’e dürüst ol' }, { id: 'cuzdan', ad: 'Kerem’in getirdiğini oku' }, { id: 'feride', ad: 'Feride’yi yanına çağır' },
        { id: 'kerem', ad: 'Kerem’le yazış' }, { id: 'kapi', ad: 'Kapıyı zorlamadan aç' }, { id: 'yil', ad: 'Otuz yılı sırala' }], gerek: 3,
      odul: { guven: { salih: +1 }, not: 'Salih sana daha çok güveniyor · ipucu: bir kapıyı içeriden kapatan, dışarıdan açılmasını bekler.' } }],
  nodes: {
  g3soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
    [N, 'Saat dört. İskele. Bir halat, bir kayık. Karşı kıyıda şehir uyanıyor.'],
    [N, 'Yanında biri gözlerini kısıyor. Işığa alışmamış gözler.'],
    [N, 'Arkada yalının bütün pencereleri karanlık. Bir tanesi hariç.'],
    [N, 'İki gün önce bu iskele sana yalnızca bir manzaraydı.']],
    next: 'c1' },

  // Mini oyun (sohbet): altıncı gece Kerem yazıyor.
  g3mesaj: { set: 'yali', mood: 'gece', lines: [
    [N, 'Altıncı gece. Mahzene inmeden telefon titriyor. Kerem. Bu saatte uyumayan bir emlakçı.']],
    ipucu: 'Kerem pazartesiyi düşünüyor. Ona ne kadarını söylediğin, imza masasında yanında kimin olacağını değiştirebilir.',
    oyun: { tur: 'sohbet', kim: 'kerem', soru: 'Kerem gece yazıyor.', akis: [
      ['kerem', 'Uyuyamıyorum. Pazartesi tapu. Tayfun Bey yarın İstanbul’a iniyor.'],
      ['kerem', 'Salih Usta bugün beni görünce yolunu değiştirdi. Bir şey mi oldu?'],
      { secenek: [
        { t: 'Bir şey olmadı. Salih öyledir.', y: 0, cevap: [['kerem', 'Öyledir. Ama bugün başka öyleydi.']] },
        { t: 'Kerem, pazartesiyi biraz ertelesek?', y: 1, cevap: [['kerem', 'Ertelemek mi?'], ['kerem', 'Neden? Ne biliyorsun?']] },
        { t: 'Sen işine bak.', y: -1, cevap: [['kerem', 'İşime bakıyorum zaten. İşim sensin. Yani ev.']] }] },
      ['kerem', 'Annem bugün sordu, deniz gören ev ne oldu diye. Ne diyeyim bilmedim.'],
      { secenek: [
        { t: 'Yakında de. Ama doğru yoldan.', y: 1, cevap: [['kerem', 'Doğru yoldan. Tamam. Bunu not ettim.']] },
        { t: 'Annene bir şey deme daha.', y: 0, cevap: [['kerem', 'Hep böyle yapıyorum zaten.']] }] },
      ['kerem', 'Bir şey olursa ara. Gece de. Karanlıktan korkarım ama gelirim.'],
      { secenek: [
        { t: 'Işığı açık bırak.', y: 1, cevap: [['kerem', 'Hep açık zaten.'], ['kerem', 'İyi geceler']] },
        { t: 'Gerek kalmaz.', y: -1, cevap: [['kerem', 'Peki.']] }] }],
      sonucMetni: { iyi: 'Kerem son bir mesaj atıyor: bir lamba resmi. Yanık.', orta: 'Kerem “iyi geceler” yazıyor ve çevrimdışı oluyor.', kotu: 'Kerem yazmayı bırakıyor. Sen merdivene yürüyorsun.' } },
    choices: [
      { t: 'Kerem’le yazıştın.', to: 'c4', sonuc: 'iyi', adim: 'g3_hafta.kerem' },
      { t: 'Telefonu cebine koydun.', to: 'c4' }] },

  // Mini oyun (sıra): Nermin’in odasında otuz yıl.
  g3sira: { set: 'mahzen', mood: 'gece', lines: [
    [N, 'Nermin halının başına dönüyor. Sen odanın ortasında duruyorsun. Feride’nin anlattıkları, Salih’in ifadesi, bu gece duydukların. Otuz yıl kafanda dönüyor.']],
    ipucu: 'Bir bağırış, bir basamak, bir kapı, bir deniz. Sonra her sabah aynı tepsi. Önce ne oldu?',
    oyun: { tur: 'sira', soru: 'Otuz yıl. Sırayla.', hata: 3, kartlar: [
      'Babası Nermin’den imza istiyor',
      'Üçüncü basamakta kolundan tutuyor',
      'Nermin mahzene iniyor, Salih kapıda bekliyor',
      'Sabah kayıkhane kapısı açık bulunuyor',
      'Bir hafta deniz taranıyor, hiçbir şey çıkmıyor',
      'Her sabah bir tepsi, her gece yirmi bir vuruş'],
      sonucMetni: { dogru: 'Bir imza, bir basamak, bir kapı, bir deniz, bir tepsi. Bir hafta otuz yıl olmuş.', yanlis: 'Yıllar birbirine karışıyor. Otuz yıl karışır. Ama tepsi hep aynı.' } },
    choices: [
      { t: 'Otuz yılı sıraladın.', to: 'c6', sonuc: 'dogru', adim: 'g3_hafta.yil' },
      { t: 'Yılları kabaca topladın.', to: 'c6' }] },

  // Uzun, karşılıklı konuşma: kayıkhanede Salih.
  g3salih: { set: 'iskele', mood: 'gece', on: ['salih'], tepki: [
    { satir: 3, secenekler: [{ t: 'Serumla mı?', y: 1, ifade: 'saskin', cevap: 'Serumla. Hemşire peşimden koştu. Yetişemedi.' }, { t: '(sus)', y: 0 }, { t: 'Delilik bu.', y: -1, cevap: 'Delilik. Ama tepsi soğumadı.' }] },
    { satir: 9, secenekler: [{ t: 'Söyle ona.', y: 1, cevap: 'Söylerim belki. Otuz bir yıl olunca.' }, { t: '(halatı tut)', y: 0 }, { t: 'Geç kaldın.', y: -1, cevap: 'Geç kaldım. Biliyorum. Kapı da geç açıldı.' }] }],
    lines: [
    [N, 'Kayıkhanenin taş kemeri. Salih bir halatı çözüyor. Elleri titremiyor, sesi titriyor.'],
    ['salih', 'Otuz yıl. Her sabah bir tepsi. Bir gün bile atlamadım. Hastanedeyken bile.'],
    [N, '“Hastanedeyken kim götürdü?” diyorsun.'],
    ['salih', 'Ben. Kaçtım. Serumla. Doktor kızdı. Tepsi kızmadı.'],
    [N, 'Halatın ucunu iskeleye bağlıyor. Bir düğüm atıyor, çözüyor, yeniden atıyor.'],
    ['salih', 'Bütün mahalle bilirdi. Ben ona âşıktım. Bir o bilmezdi. Feride söylemiştir.'],
    [N, '“Hâlâ mı?” diyorsun. Salih düğümü sıkıyor.'],
    ['salih', 'Otuz yıl bir kapının önünde durdum. Kapı açılmadı. Ben de açmadım. Bu da bir cevap.'],
    [N, 'Arkanızda taşlıkta hafif ayak sesleri. Salih dönmüyor ama sesi duyuyor. Omuzları bir an iniyor.'],
    ['salih', 'Bu sabah gün doğacak. Onun için ilk. Benim için bilmiyorum.'],
    [N, 'Deniz iskelenin direklerine vuruyor. Karşı kıyıda ilk vapurun ışığı.'],
    ['salih', 'Bir şey söyle bana. Ne yapayım? Gideyim mi, kalayım mı?']],
    ipucu: 'Salih otuz yıl sonra ilk kez birine soru soruyor. Cevabın, sabah kimin yanında duracağını değiştirebilir.',
    choices: [
      { t: '“Kal. Bu sefer kapının bu tarafında.”', to: 'g3salih2', set: 'g3_salih_kal', guven: { salih: +1 } },
      { t: '“Ona söyle. Otuz yıl sonra da söylenir.”', to: 'g3salih2', set: 'g3_salih_soyle' },
      { t: '“Yarın sabah yine bir tepsi hazırla. İki bardak.”', to: 'g3salih2', set: 'g3_salih_tepsi', guven: { salih: +1 } }] },

  g3salih2: { set: 'iskele', mood: 'gece', on: ['salih'], lines: [
    ['salih', 'Kapının bu tarafı. Otuz yıldır öbür tarafıydı. Bilmiyorum nasıl durulur burada.', 'g3_salih_kal'],
    [N, 'Salih halatın öbür ucunu sana uzatıyor. Tutuyorsun. Halat ıslak, ağır.', 'g3_salih_kal'],
    ['salih', 'Söylerim. Belki bugün. Belki bir gün. Bugün çok şey oluyor zaten.', 'g3_salih_soyle'],
    ['salih', 'İki bardak. Tamam. Ama bu sefer yukarıda. Salonda. Pencerenin önünde.', 'g3_salih_tepsi'],
    [N, 'Salih’in bıyığının altında bir şey kıpırdıyor. Bu sefer gülümseme olduğu belli.', 'g3_salih_tepsi'],
    [N, 'Salih düğümü son kez sıkıyor ve doğruluyor. Taşlıktan ayak sesleri iskeleye iniyor.']],
    next: 'c7' },

  c1: { set: 'yali', bolum: 'Bölüm 3 · Bir Haftanın Sonu', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Beşinci gün sabahı Salih tepsiyi mahzenden geri getiriyor. Örtüyü kaldırıyorsun: iki bardak. İkisinin de dibinde kök boyası.'],
    [N, 'Yani aşağıdaki biri bu sabah iki bardak çay koymuş. Biri senin için. Bardaklardan biri hâlâ ılık.'],
    [N, 'Bütün gece gözünü kırpmadın. Duvarın ardındaki sesin söylediği üç şey kafanda dönüp duruyor: adın, teşekkür, yedinci gece.'],
    [N, 'Şimdi gün ışığında, mutfakta, Salih’in karşısındasın. Ve o ses hâlâ kulağında.'],
    [N, 'Salih ikinci bardağa bakıp bir şey demiyor. Dün tepsiye onu sen koymuştun; bugün aşağıdan iki bardak dönmüş.', 'ikinci_bardak'],
    [N, 'Salih tepsiyi masaya bırakırken senin yazdığın kâğıt kayıyor; altında bir satır daha var: “Bugün de sordu. İyi.”', 'davet_yazdi'],
    [N, 'Dün tepsiye dokunmamıştın ve Salih bunu unutmamış. Bugün önce sana bir bardak çay koyuyor, sonra bir tane de kendine.', 'tepsiye_dokunmadi'],
    [N, 'Mektup hâlâ gömleğinin cebinde. Salih’in gözü bir an cebine kayıp yere iniyor.', 'mektubu_aldi'],
    [N, 'Kulübede ona “anlat” diyen ilk kişi sendin. Bunu hatırlıyor, bıyığının altında bir şey yumuşuyor.', 'salihe_guvendi'],
    [N, 'Polise gideceğini söylemiştin ama gitmedin. Salih bunu da biliyor. Bakışında bir soru: neden?', 'polis_dedi'],
    ['salih', 'Gece aşağıdaydın. Feneri merdivende unutmuşsun.'],
    [N, 'Feneri unuttuğun yerde değil, tam üçüncü basamağın üstünde bulmuş. Söylemiyor ama yüzünden belli: o basamakta fener görmek onu fena korkutmuş.'],
    [N, 'Salih gidince mutfak büyüyor. Bu evde konuşmaya cesaret eden tek ses buzdolabının vızıltısı.'],
    [N, 'Fener masanın üstünde duruyor; Salih camını silmiş, fitilini düzeltmiş.'],
    [N, 'Salih otuz yıldır her şeyi böyle yapıyor: sessizce, silerek, yağlayarak. Bir evi değil, bir sırrı bakımda tutuyor.'],
    ['salih', 'Üç gün kaldı {kh}. Pazartesi gidiyorsun. Ondan sonra bu ev bir başkasının. Beton, asansör, ne derlerse. Ben de giderim. Benim için burada iş kalmaz.']],
    ipucu: 'Duvarın ardındaki ses Salih’e söylememeni istedi. Söylersen ona güvenmiş olursun, söylemezsen ona; ikisi de bir şeyi değiştirir.',
    choices: [
      { t: 'Söyle: “Onu duydum. Adımı söyledi.”', to: 'c1a', set: 'salihe_soyledi', adim: 'g3_hafta.salih', guven: { salih: +1 } },
      { t: 'Sus. Duvarın ardındaki ses istemedi.', to: 'c1a', set: 'sir_tuttu' },
      { t: 'Mektubu masaya koy: “Bir hafta demiştin.”', to: 'c1a', if: 'mektubu_aldi', set: 'mektubu_verdi', adim: 'g3_hafta.salih', guven: { salih: +2 } }] },

  c1a: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Salih’in eli çaydanlığın kulpunda donup kalıyor. Kaynar su bardaktan taşıp tepsiye yayılıyor, o fark etmiyor bile.', 'salihe_soyledi'],
    ['salih', 'Adını söyledi. Otuz yıldır benden başka kimsenin adını söylemedi.', 'salihe_soyledi'],
    [N, 'Sandalye çekip oturuyor. Koca adam mutfak masasında başını iki elinin arasına alıyor.', 'salihe_soyledi'],
    [N, 'Hiçbir şey söylemiyorsun. Salih bekliyor, sonra anlıyor: sustuğunu ve kimin için sustuğunu.', 'sir_tuttu'],
    ['salih', 'Seni bana söyleme diye mi tembihledi? Tembihler. Benim kalbimi kendininkinden çok korur.', 'sir_tuttu'],
    [N, 'Mektubu masaya koyuyorsun ve Salih’in büyük harfleri yukarı bakıyor: BİR HAFTA DEMİŞTİN.', 'mektubu_verdi'],
    [N, 'Salih mektubu almıyor, yalnızca parmağının ucuyla kendi yazısına dokunuyor. Gözleri doluyor ama dökülmüyor.', 'mektubu_verdi'],
    ['salih', 'Bunu bir gece yazdım. Yirminci yılında. Sarhoştum, bir kere sarhoş oldum hayatımda. Ertesi sabah utancımdan tepsiyi götüremedim. O gün ilk ve son kez aç kaldı.', 'mektubu_verdi'],
    [N, 'Salih bir süre susup çayını içiyor; senin koyduğunu değil, kendi koyduğunu. Ama sana da bir bardak koymayı unutmamış.', 'cay_koydu'],
    [N, 'Bir zamanlar ona gülerek hayalet var mı diye sormuştun. Şimdi gülmüyorsun ve o da bunu fark ediyor.', 'alay_etti'],
    ['salih', 'Sana bir şey söyleyeceğim ve bir daha söylemeyeceğim. O kızı ben saklamadım. O kendini sakladı. Ben yalnızca kapıyı tuttum. Otuz yıl. Bir kapıyı otuz yıl tutmak, onu kilitlemekten zordur.'],
    [N, 'Kalkıp tepsiyi alıyor ve kapıda duruyor.'],
    ['salih', 'Yedinci gece, dedi değil mi? Hep öyle der. Her şeyi yedinci geceye bırakır. Annesinin âdetiymiş.'],
    [N, 'Kapı kapanıyor. Masada iki bardak, bir fener ve bir cümle kalıyor: “Dedi değil mi?” Salih kim olduğunu söylemedi. Gerek de yok.']],
    next: 'c2' },

  c2: { set: 'yali', bolum: 'Beşinci gün', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Gün geçmek bilmiyor. Mahzen kapısına bakmamak için bahane arıyorsun: bardak yıkıyorsun, perde düzeltiyorsun, aynı sayfayı açıp kapatıyorsun.'],
    [N, 'Öğleden sonra Kerem geliyor ama bu kez elinde ne kahve var ne şarap, yalnızca bir zarf. Yüzü gergin, gözleri uykusuz.'],
    [N, 'Kapıdan girer girmez önce piyanoya, sonra mahzen kapısına, sonra sana bakıyor. Bu evin bakış sırasını bir haftada o da ezberlemiş.'],
    ['kerem', 'Dün geceden sonra uyuyamadım. Duvardaki o ses... Sabah Tayfun Bey’in avukatını aradım. Salih Usta’yı araştırmışlar. Satıştan önce “evde hak iddia edecek biri var mı” diye.', 'keremle_kaldi'],
    ['kerem', 'Dün gece ne oldu bilmiyorum. Feride’nin evinde ne bulduğunuzu da bilmiyorum. Ama ben de bir şey buldum.', 'feridele_kaldi'],
    ['kerem', 'O ses. Ben duvarın ardındaki o sesi duydum. Hâlâ duyuyorum. Feride’nin yüzünü gördüm. Ve sabah bunu buldum.', 'ucu_birlikte'],
    [N, 'Zarfı masaya boşaltıyor; içinden sayfaları dolu, eski, mavi kapaklı bir banka cüzdanı çıkıyor.'],
    ['kerem', 'Salih Usta’nın hesabı. Otuz yıldır, her mevsim, Kapalıçarşı’daki bir halıcıdan para yatmış. Halı satıyor. Kimin halılarını? Bir bahçıvan halı dokumaz.'],
    ['kerem', 'Şimdi bir düşün. Kaybolan bir kız. Halı dokuyan bir kız. Her sabah mahzene inen bir tepsi. Ve bir adam, otuz yıldır kızın halılarını satıyor.'],
    [N, 'Kerem’in sesi kısılıyor, söylemek istemediği bir şeyi söylüyor.'],
    ['kerem', 'Ya kız orada kendi isteğiyle değilse? Ya Salih Usta onu otuz yıldır orada tutuyorsa?'],
    [N, 'Kelimeler mutfakta asılı kalıyor. Kerem kendi söylediğinden korkmuş gibi bardağını iki eliyle kavrıyor.'],
    [N, 'İlk sabah geliyor aklına: “kediye gidiyor”, yün yumakları, gazetedeki delikanlı. Yani Salih ya bekçi ya gardiyan.'],
    ['kerem', 'Tapudaki paragrafı biliyorsun. Kız sağsa satış biter. Annemin evi biter. Ama ben bir insanın bir duvarın ardında esir olduğunu bilerek pazartesi imza attıramam.', 'dosyayi_okudu'],
    ['kerem', 'Bana annemin evini anlatırken bana inandın. Şimdi sen bana inan. Bu adam tehlikeli olabilir.', 'keremi_sordu'],
    ['kerem', 'Mimarı oyalamıştın. Su aldı demiştin. Neyi koruduğunu biliyor muydun?', 'mimari_oyaladi'],
    [N, 'Salih gülün dibinde diz çökmüş, toprağı düzeltiyor. Elleri yavaş, yara sarar gibi.']],
    ipucu: 'Kerem bir şey görüyor ve yanlış okuyor olabilir. Cüzdanın içine bakarsan bir rakam, Salih’i savunursan bir dost, Kerem’e hak verirsen bir ortak kazanırsın.',
    choices: [
      { t: 'Cüzdanı al, satır satır oku.', to: 'c2a', set: 'cuzdani_okudu', adim: 'g3_hafta.cuzdan', delil: 'banka' },
      { t: '“Salih bunu yapmaz.”', to: 'c2b', set: 'salihi_savundu', guven: { salih: +1, kerem: -1 } },
      { t: '“Haklı olabilirsin. Gözümüzü ondan ayırmayalım.”', to: 'c2b', set: 'kerem_ortak', guven: { kerem: +1, salih: -1 } }] },

  c2a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Cüzdanın sayfalarını çeviriyorsun ve Kerem haklı: her üç dört ayda bir, hep aynı halıcıdan yatırılan paralar.'],
    [N, 'Ama her yatırımın yanında, aynı gün, bir çıkış var. Bütün para, kuruşu kuruşuna, başka bir hesaba havale edilmiş.'],
    [N, 'Havale satırındaki alıcının adı silik ama okunuyor: Nermin Sabuncuzade. Hesap açılış yılı doksan beş.'],
    ['kerem', 'Ne? Ver bakayım.'],
    [N, 'Hapishane bekçisi ve mahkûm; Kerem’in çizdiği resim yırtılıyor. Altında başka bir resim var ama daha seçemiyorsun.'],
    [N, 'Kerem cüzdanı elinden alıp okuyor, bir daha okuyor ve yüzündeki öfke yavaş yavaş önce utanca, sonra meraka dönüşüyor.'],
    ['kerem', 'Kızın kendi hesabı. Kaybolmadan bir yıl önce açılmış. Otuz yıldır her kuruş oraya gitmiş.'],
    ['kerem', 'Bir gardiyan mahkûmun hesabına para yatırmaz. Bu adam... bu adam onun için çalışıyor.'],
    ['kerem', 'Otuz yıl. Her mevsim. Ben bir ayda bir kere annemi aramayı unutuyorum.'],
    [N, 'Kerem cüzdanı kapatıp bahçedeki adama bakıyor. Bir şey demiyor ama ceketini çıkarıp sandalyeye asıyor. Kalacak.']],
    next: 'c3' },

  c2b: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Kerem sana bakıp bir şey diyecekken yutkunuyor.', 'salihi_savundu'],
    ['kerem', 'Ona güveniyorsun. Peki. Ben de sana güveniyorum. Bu yüzden susuyorum. Ama bu cüzdanı Tayfun Bey’in avukatı da gördü. Pazartesi sabahı tapuda bunu sorarlar.', 'salihi_savundu'],
    [N, 'Bahçede Salih doğruluyor. Duymamış ama sana bakıp başını sallıyor. Arkasında bir avukat, bir kuzen, koca bir mahalle var; önünde bir tek sen.', 'salihi_savundu'],
    [N, 'Kerem rahat bir nefes alıyor; yalnız olmadığını duymak istemiş belli ki.', 'kerem_ortak'],
    ['kerem', 'Tamam. Ben arabada dururum. Bütün gece. Bir şey olursa kornaya basarım. Kahraman değilim ama korna çalabilirim.', 'kerem_ortak'],
    [N, 'Bahçede Salih doğrulup önce Kerem’in arabasına, sonra sana bakıyor ve gözlerinde küçük, eski bir ışık sönüyor.', 'kerem_ortak'],
    [N, 'Kerem cüzdanı zarfa koyup masada bırakıyor; sen ona dokunmuyorsun, mavi kapağı akşam güneşinde parlıyor.'],
    ['kerem', 'Bu evin bana yaptığına bak. Ben eskiden yalnızca metrekare hesaplardım.'],
    [N, 'Gülüyor ama gülüşü yarıda kalıyor. Kapıya kadar yürüyüp elini kapının koluna, sonra senin omzuna koyuyor.', 'kerem>=4'],
    ['kerem', 'Pazartesi ne olursa olsun, sana bir kahve borcum var. Hani ilk sabahki dökülen kahve. Onu ödeyeceğim. Tapudan sonra. Ya da tapu yerine.', 'kerem>=4']],
    next: 'c3' },

  c3: { set: 'bahce', bolum: 'Altıncı gün', on: ['feride'], lines: [
    [N, 'Gece yine uyuyamadın. Korkudan değil; o sesin adını söyleyişi kafanda nakarat gibi dönüp durdu.'],
    [N, 'Altıncı gün sabahı Feride bahçe duvarının üstünde oturuyor, ayakları senin tarafa sarkmış. Elinde fincan, saçında bir gül yaprağı.'],
    [N, 'Ona inandığını söylemiştin ve bunun bir izi yüzünde kalmış; daha az yorgun, daha az ihtiyatlı.', 'inandi'],
    [N, 'Ona rüya gördüğünü söylemiştin ve bu sabah gözlerini senden kaçırıyor. Yine de duvarda, senin tarafında oturuyor.', 'feride_suphe'],
    [N, 'Pervazda elinin yanına koyduğun el şimdi fincanı tutuyor. Fincanı bırakıp sana uzatıyor, duvardan inmesine yardım ediyorsun.', 'el_ele'],
    ['feride', 'Dün gece tekrar düşündüm. O feneri. Sekiz yaşında gördüğüm feneri.'],
    ['feride', 'Fener iki kişinin elindeydi. Şimdi hatırlıyorum. Biri uzun boyluydu, saçları uçuşuyordu. Öbürü feneri tutuyordu, iri bir delikanlı. Denizden eve yürüyorlardı. Kaçmıyorlardı. Dönüyorlardı.', 'gordugunu_sordu'],
    ['feride', 'Fener iki kişinin elindeydi. Bunu hiç söylemedim. Kendime bile. Biri uzun boylu bir kızdı, öbürü feneri tutan iri bir delikanlı. Denizden eve yürüyorlardı.', '!gordugunu_sordu'],
    ['feride', 'Kaybolan bir kız denizden eve yürümez. Saklanan bir kız yürür.'],
    [N, 'Cümle bahçede asılı kalıyor. Gül dalları kıpırdıyor, kulübenin bacasından ince bir duman çıkıyor.'],
    ['feride', 'İlk gece kapıma geldiğinde yüzünü görünce anlamıştım. Sen de o ışığı göreceksin. Ben görmüştüm, kimse inanmamıştı. Sana inanacaklar.', 'feride_tanik'],
    [N, 'Feride gül yaprağını saçından alıp parmaklarının arasında çeviriyor.'],
    ['feride', 'Kerem dün akşam bana geldi. Salih’le ilgili bir şey söyledi. Ben inanmadım. Ama gece boyu kulübenin ışığına baktım. Otuz yıldır baktığım gibi değil. Başka türlü.'],
    [N, 'Ona Kerem’in mavi cüzdanını anlatıyorsun. Feride bir yerde başını iki yana sallıyor, bir yerde sallamıyor.'],
    ['feride', 'Yarın gece yedinci gece. Senin son gecen. Pazartesi gidiyorsun, değil mi? Bavulunu topladın mı?', 'feride>=4'],
    [N, 'Sesi hafifçe kırılıyor. Toparlanıp bir yudum alıyor; sıcak değil ama dudağı yanmış gibi yapıyor.', 'feride>=4']],
    ipucu: 'Feride yedinci gecenin neresinde olacak? Bunu sen söyleyeceksin ve o, söyleyişinden başka bir şey de duyacak.',
    choices: [
      { t: '“Yarın gece yanımda ol.”', to: 'c3a', set: 'feride_davet', adim: 'g3_hafta.feride', guven: { feride: +1 } },
      { t: '“Yarın gece evinde kal. Tehlikeli olabilir.”', to: 'c3a', set: 'feride_uzak', guven: { feride: -1 } },
      { t: 'Bir şey deme. Gül yaprağını parmaklarından al.', to: 'c3a', set: 'gul_yapragi', guven: { feride: +1 } }] },

  c3a: { set: 'bahce', on: ['feride'], lines: [
    ['feride', 'Olurum. Otuz yıldır o evin yanındayım zaten. Bir gece de içinde olayım.', 'feride_davet'],
    ['feride', 'Ama bir şartım var. Bu iş bitince, ne olursa olsun, bir akşam benim evimde yemek yiyeceksin. Mercimek değil. Düzgün bir yemek. Mum da yakmayacağım.', 'feride_davet'],
    [N, 'Bunu söylerken gülümsüyor; sonunda oyuna çağrılmış sekiz yaşında bir kızın gülümsemesi bu.', 'feride_davet'],
    ['feride', 'Tehlikeli mi? Ben otuz yıldır her gece o evin tehlikesini pencereden izliyorum. Beni korumak istiyorsun. Tatlı. Ama gereksiz.', 'feride_uzak'],
    [N, 'Duvardan inerken sandalyesi sallanıyor. Bir an sırtı sana dönük, sonra bakmadan elini kaldırıyor.', 'feride_uzak'],
    [N, 'Yaprağı alıyorsun, Feride kıpırdamıyor. Parmaklarınız yaprağın iki ucunda; kasım güneşinde bütün damarları görünüyor.', 'gul_yapragi'],
    ['feride', 'Annesinin gülü. Nermin’in annesinin. Bu ağaç her yıl bir kez daha açıyor, mevsimi şaşırıyor. Annem buna “bekleyen gül” derdi.', 'gul_yapragi'],
    [N, 'Bahçenin öbür ucunda Salih kulübesinin kapısında durmuş sizi izliyor ve göz göze gelince içeri giriyor.'],
    [N, 'Az sonra elinde makasla çıkıp gül ağacından tek bir goncalı dal kesiyor, sana bakmadan kulübesine dönüyor.'],
    [N, 'Feride duvarın üstünden son bir kez dönüp “Feneri unutma” diyor. “Hep fener unutulur bu hikâyelerde.”'],
    [N, 'Akşam güneşi Boğaz’da bakır bir şerit. Yalının pencereleri tek tek kararıyor. Bu evde gece misafir gibi değil, ev sahibi gibi geliyor.'],
    [N, 'Altıncı gece. Mahzene bugün inmen lazım; yarın gece geç olabilir. Arka duvardaki o düz çizgi aklından çıkmıyor.']],
    next: 'g3mesaj' },

  c4: { set: 'mahzen', bolum: 'Altıncı gece', mood: 'gergin', on: [], lines: [
    [N, 'Merdivenin başında kulak veriyorsun. Ev seni dinliyor, sen evi. Kim önce göz kırpacak?'],
    [N, 'Mahzen, fener, birinci, ikinci, üçüncüyü atla. Ayakların artık saymıyor bile.'],
    [N, 'Yukarıda ev sessiz: Salih kulübede, Feride pencerede, Kerem kim bilir, belki yokuşun başında.'],
    [N, 'Arka duvardaki fıçıları kenara çekiyorsun. Ağırlar ama dipleri yağlı kızakta; bir itişte kayıyorlar.'],
    [N, 'Fener harcın üstünde. Düz çizgi aşağı iniyor, dönüyor, yine çıkıyor. Kapı büyüklüğünde bir dikdörtgen.'],
    [N, 'Taşa vuruyorsun ve tok değil; ardında tahta var. Bu bir duvar değil, yüzüne taş kaplanmış bir kapı.'],
    [N, 'Fotoğraftaki, tezgâhın arkasındaki ahşap duvar işte burada, taşın altında.', 'ucu_birlikte'],
    [N, 'Fotoğraftaki, tezgâhın arkasındaki ahşap duvar işte burada, taşın altında.', 'feridele_kaldi'],
    [N, 'Kapının sağında harca gizlenmiş iki menteşe, solunda bıçak ağzı kadar bir aralık. Aralıktan ılık hava ve lavanta sızıyor.'],
    [N, 'Ne kulp var ne kilit deliği; bu yüzde tutulacak hiçbir şey yok.'],
    [N, 'Kapının dibinde taşta aşınmış bir yarım ay. Otuz yıl açılıp kapanan bir kapının izi. Bu kapı açılıyor, hem de sık sık.'],
    [N, 'Bi dakka. Bir kapının ardında bir kız var. Ama kim kimi kapatmış?'],
    [N, 'Fenerin alevini kısıyorsun. Işık azaldıkça taşların arasındaki ince çizgi daha da belirginleşiyor.'],
    [N, 'Saat on ikiyi geçiyor. Ne vuruş var ne nota; otuz yılda ilk kez. Taşın ardında biri nefesini tutmuş, seni dinliyor.']],
    ipucu: 'Bu kapı senden bir şey istiyor. Ne kadar sabırlı olursan, o kadar çok şey göreceksin; acele edersen kapı da sana kapanır.',
    choices: [
      { t: 'Feneri aralığa tut. İçeriye bak.', to: 'c4a', set: 'araliga_bakti', adim: 'g3_hafta.kapi', delil: 'surgu', guven: { iz: +1 } },
      { t: 'Kapının altından bir not kaydır: “Yarın gece. Söz.”', to: 'c4a', set: 'not_kaydirdi', adim: 'g3_hafta.kapi', guven: { salih: +1 } },
      { t: 'Omzunla yüklen, kapıyı zorla.', to: 'c4a', set: 'zorladi', guven: { salih: -1 } }] },

  c4a: { set: 'mahzen', mood: 'gergin', on: ['salih?zorladi'], lines: [
    [N, 'Diz çöküp gözünü aralığa yaklaştırınca içeriden sıcak bir hava yüzüne çarpıyor; soba, yün ve lavanta.', 'araliga_bakti'],
    [N, 'Feneri aralığa tutuyorsun. Kapının öbür yüzünde, göz hizasında, ardına kadar sürülmüş kalın, parlak bir pirinç sürgü var.', 'araliga_bakti'],
    [N, 'Sürgü bu taraftan ne açılır ne kilitlenir. Bu kapıyı kilitleyen içeride olan.', 'araliga_bakti'],
    [N, 'Kerem’in sorusu geliyor aklına: ya Salih onu orada tutuyorsa? Ama hiçbir gardiyan sürgüyü mahkûmun tarafına takmaz.', 'araliga_bakti'],
    [N, 'Kâğıdı dizinin üstünde yazıp kapının altından kaydırıyorsun. Bir an takılıyor, sonra öbür taraftan biri onu nazikçe çekiyor.', 'not_kaydirdi'],
    [N, 'Kâğıt geri gelmiyor. Bir dakika sonra aralıktan ucunda düğüm olan ince, kırmızı bir yün ipliği uzanıyor. Söz düğümü.', 'not_kaydirdi'],
    [N, 'Omzunla yükleniyorsun, kapı bir milim kıpırdamıyor. İkincide öbür taraftan kısa, keskin, korku dolu bir nefes.', 'zorladi'],
    ['salih', 'Yapma!', 'zorladi'],
    [N, 'Salih merdivenin başında beliriyor, üçüncüyü atlayıp öyle hızlı iniyor ki az kalsın düşüyor. Kolundan tutup seni kapıdan çekiyor.', 'zorladi'],
    ['salih', 'Zorla açılan kapının ardındaki, bir daha hiç açmaz. Otuz yıldır bunu bekliyorum. Senin yüzünden bir otuz yıl daha mı bekleyeyim?', 'zorladi'],
    [N, 'Mahzenden çıkıp salonda oturuyor ve sabahı bekliyorsun. Gece uzun, yarın da yedinci gece.'],
    [N, 'Sabah bir an nerede olduğunu hatırlamıyorsun. Sonra tavandaki çatlakları, avizeyi, yeşil kapıyı tanıyorsun. Bir haftada bu ev kafana yerleşmiş.'],
    [N, 'Pazar günü yalı bütün gün nefesini tutuyor. Kerem mimara bir bahane daha bulmuş, Salih gülün dibini düzeltip duruyor, Feride’nin perdesi bütün gün aralık.'],
    [N, 'Akşam yemeği yok. Saat on bire doğru, neden bilmeden valizini topluyorsun. Gitmek için mi, gitmemek için mi?'],
    [N, 'Feride’den mesaj: “Bu gece ses gelmedi. Otuz yılda ilk kez. Korkuyorum.” Hemen ardından: “Hayır. Korkmuyorum. Bekliyorum.”'],
    [N, 'Sabaha karşı vuruşlar geliyor ama yirmi bir değil. Bir vuruş, uzun bir sessizlik, bir tane daha. Biri tek başına bir halıyı bitirmeye çalışıyor.']],
    next: 'c5' },

  c5: { set: 'mahzen', bolum: 'Yedinci gece', mood: 'gece', on: [], lines: [
    [N, 'Saat on bire doğru mahzen kapısını açıyorsun. Merdiven her zamanki gibi karanlık ama bu gece karanlık da bir şey bekliyor.'],
    [N, 'Yedinci gece, saat on ikiye beş var ve taşla kaplı kapının önündesin. Hava kıpırdamıyor, fenerin alevi dimdik.'],
    [N, 'Feride yukarıda, elinde mumla merdivenin başında. Ona “ben çağırınca in” dedin.', 'feride_davet'],
    [N, 'Kerem arabada; farları kapalı, motoru kapalı, ama korna orada, parmağının altında.', 'kerem_ortak'],
    [N, 'Yalnızsın, istediğin gibi. Belki de duvarın ardındaki sesin istediği gibi.', '!feride_davet'],
    [N, 'Saat on iki. Ne vuruş geliyor ne nota, yalnızca sessizlik.'],
    [N, 'Sessizlikte kendi kalbini sayıyorsun: on, on beş, yirmi, yirmi bir. Kalbin yirmi ikinciyi atıyor. Otuz yıldır bu evde yirmi birden sonrası gelmemişti.'],
    [N, 'Taşa üç kez vurup fısıldıyorsun: kutuya yazdığın, Salih’in söylemediği, Feride’nin otuz yıldır içinden geçirdiği adı.'],
    [N, 'Nermin.'],
    [N, 'Taşın ardında bir sürgü kayıyor, pirinç taşa sürtünüp ince bir çığlık gibi ötüyor. Kapı içeri açılıyor, menteşeler gık demiyor.'],
    [N, 'Lavanta kokusu duvar gibi yüzüne çarpıyor. Arkasında sıcak bir ışık, ışığın içinde eşikte biri.'],
    [N, 'Göz alışana kadar sadece uzun, ince, kıpırtısız bir siluet. Efsanedeki diri diri kapatılan kız.'],
    [N, 'Gözün alıştıkça gölge bir insana dönüşüyor. Valla bir an kaçsan mı selam versen mi, karar veremiyorsun.'],
    [N, 'Uzun boylu, ince bir kadın. Beyaz saçları beline kadar. Yüzü solgun ama hasta değil; güneş görmemiş. Elinde kirkit.'],
    [N, 'Kaç yaşında olduğunu kestiremiyorsun: yüzü elli, elleri yetmiş, gözleri on dokuz.'],
    [N, 'Üstünde kendi dokuduğu kırmızı yün hırka, ayakları çıplak. Bileğine ince kırmızı bir iplik dolanmış.'],
    [N, 'Hayalet bekliyordun. Karşında yorgun, utangaç, burnunun ucu üşümüş bir kadın var. Valla bu hayaletten daha ürkütücü.'],
    ['nermin', 'Yukarıda hava nasıl?'],
    [N, 'Sesi ince, kısık, biraz paslı; duvarın ardındaki ses bu. Ama artık bir yüzü var.'],
    [N, 'Otuz yıldır her sabah Salih’e sorduğu soruyu sana soruyor ve sesi titriyor, çünkü yeni birine ilk kez soruyor.'],
    ['nermin', 'Adını yazmıştın. Ben de seni o adla çağırdım. Kusura bakma. Çok uzun zamandır kimseyi adıyla çağırmadım.', 'adini_yazdi'],
    ['nermin', 'Kim olduğumu sormuştun. İşte. Pek bir şey değil, değil mi?', 'soru_yazdi'],
    ['nermin', 'Notunu aldım. Yarın gece, söz, diye yazmışsın. Sözünü tuttun. Bu evde sözünü tutanlara bir şey olmaz; Salih hep öyle der.', 'not_kaydirdi'],
    ['nermin', 'Dün gece kapımı zorladın. Korktum. Sonra düşündüm. Otuz yılda kapımı zorlayan ilk insan sendin. Kimse beni bu kadar merak etmemişti.', 'zorladi']],
    ipucu: 'Nermin her soruya cevap verecek ama her cevap başka bir kapıyı açacak. Ona ne sorduğun, onun hakkında ne düşündüğünü de söyleyecek.',
    choices: [
      { t: '“Neden? Neden otuz yıl?”', to: 'c5a', set: 'neden_sordu' },
      { t: '“Salih seni burada mı tutuyor?”', to: 'c5b', set: 'esaret_sordu', guven: { salih: -1 } },
      { t: 'Bir şey sorma. Odaya gir, raftaki defterlere bak.', to: 'c5c', set: 'deftere_bakti', delil: 'dugum_defteri', guven: { iz: +1 } }] },

  c5a: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Bir hafta diye girdim. Babam satamasın diye. Bir hafta yetecekti; alıcı vazgeçecekti, babam aklını başına toplayacaktı.'],
    ['nermin', 'Sonra babam hastalandı. Baharda öldü. Ben buradaydım. Duvarın bu tarafında. Cenazesini bu aralıktan dinledim.'],
    [N, 'Kapının bıçak ağzı kadar aralığını gösteriyor. Otuz yıllık bir dünya o aralık.'],
    ['nermin', 'Salih her gün bir şey anlattı. Mahallede kim öldü, kim evlendi, hangi vapur kalktı. Ben buradan dünyayı dinledim. Dünyayı dinlemek, içinde yaşamaktan kolaydır.'],
    [N, 'Nermin tezgâhtaki yarım halıya dokunuyor, bir düğümü parmağıyla yokluyor.'],
    ['nermin', 'Çıkmak istedim. Her gece. Merdivenin dibine kadar geldim. İki basamak çıktım. Üçüncüde durdum.'],
    ['nermin', 'O gece babam beni üçüncü basamakta yakaladı. Kolumu tuttu. “İmzalayacaksın” dedi. Kolumu çektim. Kaçtım. Onun bana dokunduğu son yer o basamak.'],
    [N, 'Sobanın kapağı tıkırdıyor. Nermin sesini alçaltıyor, bir sırrı otuz yıl sonra ilk kez söyler gibi.'],
    ['nermin', 'Her denediğimde orada bir el kolumu tutuyor. Biliyorum, kimse yok. Ama orada bir el var. Basamağın üstündeki çentikler... Her biri bir deneme. Saymadım. Sen saydın mı?'],
    [N, 'Çentikleri saymıştın, otuzda bırakmıştın; yüzlercesi vardı. Yüzlerce gece, iki basamak çıkıp üçüncüde durmuş bir kadın.'],
    ['nermin', 'Gece dışarı çıkabiliyorum ama. Kayıkhaneden. Merdivensiz. Bahçeye, mutfağa, bazen odama. Gün ışığında hiç. İnsanların gözü... Gözler merdivenden daha diktir.']],
    next: 'g3sira' },

  c5b: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin gülüyor. Otuz yıldır sadece kendine gülmüş biri gibi; sessiz, içe dönük.'],
    ['nermin', 'Salih mi? Salih beni tutamaz. Salih kendini bile tutamaz; otuz yıldır ağlamamaya çalışıyor, beceremiyor.'],
    [N, 'Kapının iç yüzündeki pirinç sürgüyü gösterip avucuyla başını okşuyor. Sürgü otuz yılın avuç iziyle parlamış.'],
    ['nermin', 'Bu sürgüyü ben istedim. Salih taktı. İçeriden. Anahtarı yok. Kapının senin tarafında hiçbir şey yok, gördün. Bu kapıyı ben açarım, ben kapatırım.'],
    ['nermin', 'Halıları ben dokurum. Salih götürür, satar, parayı benim hesabıma yatırır. Bir kuruşuna dokunmaz. Ben ona maaş vermeye kalktım, bir hafta küstü.'],
    [N, '“Neden?” diyorsun. “Neden kendi kendini?”'],
    ['nermin', 'Burada kimse kimseyi tutmuyor. Ben kendimi tutuyorum. En sağlam gardiyan odur.'],
    [N, 'Kerem’in mavi cüzdanı, kendi hesabına giden paralar. Her şey yerine oturuyor ve oturan şey beklediğinden çok daha üzücü.', 'cuzdani_okudu'],
    ['nermin', 'Bir hafta diye girmiştim. Babam satamasın diye. Sonra babam öldü. Sonra her gece bir sonraki geceye kaldı. Otuz yıl böyle geçer. Bir gece, bir gece daha.']],
    next: 'g3sira' },

  c5c: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kenara çekilip sana yol veriyor. Kapı bir çocuğun boyunda; eşikten geçerken başını eğmen gerekiyor.'],
    [N, 'Eşikte duruyorsun. Arkanda soğuk mahzen, önünde sıcak bir oda. Otuz yıldır kimsenin geçmediği sınırın üstündesin.'],
    [N, 'Taş duvarlı, alçak tavanlı, sıcak bir oda. Köşede soba, toplanmış bir yatak, tavanda lavanta demetleri.'],
    [N, 'Odanın ortasında fotoğraftaki koca tezgâh. Yarım halının kırmızı zemininde bir merdiven, başında elinde fener tutan bir figür.'],
    [N, 'O figür sensin. Halıda sen varsın ve son sıralar o kadar taze ki yünü daha parlak.'],
    [N, 'Duvar boyunca uzanan raflarda, her birinin sırtında bir yıl yazan onlarca defter var. Birini açıyorsun.'],
    [N, 'Sayfalar düğüm dolu. Her sayfa bir halı, her satır bir gün, her günün sonunda yirmi bir çentik. Kenarlarda hep aynı cümle: “Bir düğüm daha, bir gün daha.”'],
    [N, 'İlk geceki fısıltı, durmadan tekrarlanan o cümle, buymuş.'],
    ['nermin', 'Annem öğretti. Her sıranın sonunda kirkitle yirmi bir kez vur ki sıra otursun. Halı sağlam olsun. Ben de vurdum. Otuz yıl. Her gece yarısı.'],
    ['nermin', 'Sonra yukarıdaki notaya giden teli çekerim. Babama “buradayım” demek için başlamıştım, çocukken. Sonra Salih’e demek için. Sonra kendime.'],
    ['nermin', 'Bir hafta diye girmiştim buraya. Babam satamasın diye. Sonra babam baharda öldü. Ben bu duvarın ardından cenazesini dinledim. Sonra her gece bir sonraki geceye kaldı.'],
    [N, 'Son sayfada bugünün tarihiyle yarım bir satır: “Yeni gelen yedinci gece çağıracak. Çağırırsa açacağım. Açabilirsem.”']],
    next: 'g3sira' },

  c6: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin tezgâhın önündeki tabureye oturup sana da birini gösteriyor. Aranızda yarım halı, merdiven, fenerli figür.'],
    ['nermin', 'Pazartesi sabahı evimi satıyorlar. Kâğıtta ben ölüyüm. Ölüler ev isteyemez.'],
    [N, 'Bunu ağlamadan, bir hava raporu okur gibi söylüyor.'],
    ['nermin', 'Salih bana kâğıtları getirdi. Gaiplik kararı. Okudum. Bir paragraf var, biliyor musun? Kişi sağ çıkarsa...'],
    [N, 'Cümleyi bitirmiyor; gözleri kapıya, oradan merdivene, merdivenden üçüncü basamağa kayıyor.'],
    ['nermin', 'Sağ çıkmak. Ne güzel söylemişler. Çıkmak.'],
    [N, 'Feride’nin halısındaki merdiveni görmüştün. Şimdi anlıyorsun: o halı harita değil, kimsenin okumadığı bir mektuptu.', 'haliya_bakti'],
    [N, 'Gazetedeki ifade: “Ondan sonrasını kimseye söylemem.” Salih otuz yıl önce de doğruyu söylemiş. Sadece yarısını.', 'salihi_sordu'],
    ['nermin', 'Bana ne yapmamı söylersin? Otuz yıldır kimse bana ne yapacağımı söylemedi. Salih yalnızca havayı söyler.'],
    [N, 'Sobada odun çatırdıyor, tezgâhın bir teli titreyip ses veriyor. Bu odada her şey ses veriyor; yıllardır tek bir kişiye.']],
    ipucu: 'Nermin’e ne önerirsen, o öneri bu gecenin sonunda masada duracak. Ama karar, en son, onun ve senin elindekilerle verilecek.',
    choices: [
      { t: '“Pazartesi tapuya benimle gel. Yaşadığını göster.”', to: 'c6a', set: 'plan_tapu' },
      { t: '“Sırrını saklarım. Satışı başka bir yoldan durdururuz.”', to: 'c6a', set: 'plan_sir' },
      { t: '“Bu ev seni otuz yıl tuttu. Salih’le git, merdivensiz bir yere.”', to: 'c6a', set: 'plan_deniz', guven: { salih: +1 } }] },

  c6a: { set: 'mahzen', mood: 'gece', on: ['nermin', 'salih'], lines: [
    ['nermin', 'Tapuya. Gün ışığında. İnsanların arasında. Bir masaya oturup adımı söyleyeceğim. Söyleyebilir miyim? Bilmiyorum. Ama bunu ilk soran sensin.', 'plan_tapu'],
    [N, 'Ellerine bakıyor: düğümden nasırlaşmış, kök boyasından kızarmış eller. Bu ellerle otuz yıl sonra ilk kez kendi adını yazacak.', 'plan_tapu'],
    ['nermin', 'Bir yol daha. Feride’nin anlattığı paşa hikâyesi... Annesi uydurmuştu, biliyor musun? Ben dinledim, çocukken. Belki şimdi işe yarar.', 'plan_sir'],
    [N, 'Nermin bunu söylerken Salih’e bakmıyor, ama Salih’in yüzü fenerin ışığında otuz yıl gençleşiyor.', 'plan_deniz'],
    ['nermin', 'Salih’in köyü. Hep anlatır. Denize bakan bir ev, hiç merdiveni yok. Otuz yıldır anlatıyor. Ben otuz yıldır dinliyorum. Gitmeyi hiç düşünmedim. Neden düşünmedim?', 'plan_deniz'],
    [N, 'Tam o anda merdivenden ince, berrak bir zil sesi geliyor. Tıng. Biri üçüncü basamağa bastı.'],
    [N, 'Nermin’in yüzü bembeyaz kesiliyor, elindeki kirkit yere düşüyor ve sırtını duvara yapıştırıyor.'],
    [N, 'Ağır, yavaş ayak sesleri: dördüncü basamak, beşinci. Ve merdivenin dibinde, fenerin ışığında, Salih.'],
    ['salih', 'Benim. Korkma. Otuz yıldır bu basamağa hiç basmadım. Bu gece bastım. Gelen ben olduğum için. Artık saklanacak bir şey yok.'],
    [N, 'Nermin’in sırtı duvardan ayrılıyor. Otuz yıldır tehlike haberi veren zil bu gece sadece bir kapı zili.'],
    [N, 'Nermin eşikten çıkıp Salih’e iki adım atıyor, duruyor. Salih de duruyor. Aralarında üç adım ve otuz yıl.'],
    [N, 'Salih otuz yılda ilk kez bu merdiveni eli boş inmiş, ellerini ne yapacağını bilmiyor. Cebe sokuyor, çıkarıyor, sonunda şapkasını çıkarıyor.'],
    ['salih', 'Bana söylememesini tembihlemişsin. Söyledi. İyi ki söyledi. Benim otuz yılda sana söyleyemediğimi, bu evde başka biri de var demeyi, o bir sabahta söyledi.', 'salihe_soyledi'],
    ['salih', 'Mektubu masaya koydu bu sabah. Bir hafta demiştin, diye. Kırk yaşında bir adamın sarhoş yazısı. Utandım. Ama iyi ki koydu.', 'mektubu_verdi'],
    ['nermin', 'Salih. Yukarıda hava nasıl?'],
    ['salih', 'Açık. Yıldız var. Yarın güneşli olacak.'],
    [N, 'Nermin başını kaldırıyor, tavanın, salonun, gökyüzünün ardını görmeye çalışır gibi.'],
    [N, 'Salih’e bakıyorsun, o da sana bakıyor; ya otuz yıldır bu cümleyi bekliyor, ya otuz yıldır bu cümleden korkuyor.'],
    ['nermin', 'Yıldızları görmek istiyorum. Şimdi. Gün doğmadan.']],
    next: 'c6b' },

  c6b: { set: 'bahce', bolum: 'Gece 02.00', mood: 'gece', on: ['nermin', 'salih'], lines: [
    [N, 'Nermin kapıda bir an duraksıyor. Otuz yıldır geceleri bu yoldan çıkıyor ama ilk kez yanında biri var.'],
    [N, 'Kayıkhaneden, merdivensiz yoldan çıkıyorsunuz: önde yalınayak Nermin, arkada fenerle Salih, en arkada sen.'],
    [N, 'Nermin’in ayakları ıslak çimde iz bırakıyor. Üçüncü gece gördüğün o küçük izler. Şimdi sahibini görüyorsun; her adımda yeri yokluyor.'],
    [N, 'Gül ağacının önünde durup elini bir dalın üstünde gezdiriyor; dikenlere değmeden, ezbere.'],
    ['nermin', 'Annem bu ağacı ben doğduğum yıl dikti. Her yıl iki kez açar. Bir ilkbaharda, bir de kasımda, kimse beklemezken.'],
    [N, 'Ağaçta kapalı, kıpkırmızı tek bir gonca var. Nermin ona bakıyor ama dokunmuyor.'],
    [N, 'Yukarı bakıyor. Salih haklıymış: gök açık, yıldızlar şehrin ışıklarına inat parlıyor.'],
    ['nermin', 'Otuz yılda kaç gece buraya çıktım, bilmiyorum. Ama hiç yukarı bakmadım. Hep yere baktım. İz bırakmayayım diye.'],
    [N, 'Yan evin üst kat penceresinde bir ışık yanıyor, perde aralık, aralıkta bir yüz var. Bu sefer perde kapanmıyor.'],
    ['nermin', 'Feride. Küçük Feride. Her gece o pencerede. Ben onu otuz yıldır izliyorum, o beni. Hiç el sallamadık.']],
    ipucu: 'Bu bahçede Nermin’e bir kapı daha açabilirsin: bir pencereye, bir piyanoya ya da yalnızca sessizliğe. Hangisini açarsan, birinin sana bakışı değişecek.',
    choices: [
      { t: 'Feride’nin penceresine el salla. Nermin de görsün.', to: 'c6c', set: 'pencereye_el', guven: { feride: +1 } },
      { t: '“Notayı bu gece kendi elinle çal. Yukarıda.”', to: 'c6c', set: 'nota_elle', guven: { salih: +1 } },
      { t: 'Bir şey deme. Yanında dur, yıldızlara bak.', to: 'c6c', set: 'sessiz_yildiz', guven: { salih: +1 } }] },

  c6c: { set: 'bahce', mood: 'gece', on: ['nermin', 'salih'], lines: [
    [N, 'Elini kaldırıyorsun. Pencerede Feride donuyor, sonra o da el kaldırıyor. Yanındaki Nermin de, otuz yılda ilk kez, el sallıyor.', 'pencereye_el'],
    [N, 'Perde kapanıyor, Feride bir dakika sonra bahçe duvarına koşuyor. Ağlıyor mu gülüyor mu, buradan anlaşılmıyor.', 'pencereye_el'],
    [N, 'Nermin salona girip piyanonun önünde duruyor. Parmağını ortadaki tuşa koyup bir nefes alıyor, basıyor.', 'nota_elle'],
    [N, 'Tuş ses vermiyor; tel aşağıya bağlı. Nermin gülüyor: “Doğru ya, bu tuş sadece aşağıdan çalar.” Gülüşü salonda ilk kez yankılanıyor.', 'nota_elle'],
    [N, 'Kimse konuşmuyor. Salih feneri söndürüyor; üçünüz karanlıkta, yıldızların altında, gülün yanında kalıyorsunuz.', 'sessiz_yildiz'],
    [N, 'Bir süre sonra Nermin’in eli koluna kuş konar gibi dokunup çekiliyor. Otuz yıldır kimseye dokunmamış bir el.', 'sessiz_yildiz'],
    ['salih', 'Saat dört olacak. Kayıkhaneye gidelim. Gün doğmadan bir karar vermek lazım. Pazartesi beklemez.']],
    next: 'g3salih' },

  c7: { set: 'iskele', bolum: 'Gece 04.00', mood: 'gece', on: ['salih', 'feride', 'kerem?kerem_ortak'], lines: [
    [N, 'Kimse konuşmuyor. Dalgalar iskele direklerine vuruyor, karşıda şehir uyanmaya başlıyor.'],
    [N, 'Saat dört. Deniz kapkara ve sakin, kayıkhanenin demir kapısı ardına kadar açık.'],
    [N, 'Mahzenden kayıkhaneye inen alçak dehliz Nermin’in otuz yıllık yolu. Tavanı alçak, duvarlar ıslak ama tek basamak yok.'],
    [N, 'Beyaz kayık rıhtımda sallanıyor. Salih halatı tutuyor ama çözmüyor. Nermin gün ışığının ulaşmayacağı gölgede oturuyor.'],
    [N, 'Feride yanında. Nermin’i ilk gördüğü anı kimse konuşmuyor. Feride sadece “Sen bana piyano öğretmiştin” dedi, Nermin de “Hâlâ çalıyor musun?”', 'feride_davet'],
    [N, 'Feride kimse çağırmadan gelmiş. Kayıkhanenin ışığını otuz yıldır pencereden görürdü. Bu sefer pencereden çekilip aşağı inmiş.', '!feride_davet'],
    [N, 'Kerem arabasından inmiş; sana, Nermin’e, cüzdana bakıyor. Anlamaya çalışıyor, anlıyor ve susuyor.', 'kerem_ortak'],
    ['feride', 'Bu gece sana bir şey söyleyeceğim, sonra ne olursa olsun pişman olmayacağım. Pazartesi gitme.', 'feride>=4'],
    [N, 'Kerem’den mesaj: “Arabadayım, yokuşun başında. Ne olduğunu bilmiyorum ama buradayım. Gitmeden bir kahve borcun var.”', 'kerem>=4'],
    [N, 'Doğu ağarmaya başlıyor. Bir saat sonra ilk vapur geçecek, üç saat sonra da tapu dairesinin kapıları açılacak.'],
    [N, 'Nermin gölgeden suya bakıyor; su ağardıkça geri çekiliyor. Bir adım, bir adım daha, yelkovan gibi.'],
    ['salih', 'Bir şey söylemem lazım {kh}. Bu iskelede otuz yıl önce bir gece ben bir kıza fener tuttum. Bir hafta, dedi. Ben de tuttum. Şimdi fener senin elinde.'],
    ['salih', 'O gece kayıkhanenin kapısını ben açık bıraktım. Herkes denize baksın diye. Polise yalan söylemedim. Yalnızca denize bakmalarına izin verdim.'],
    [N, 'Feneri sana uzatıyor; eski, pirinç, otuz yılın elleriyle parlamış bir fener. Avucunda ağır duruyor.']],
    sure: 10, ipucu: 'Şafak yaklaşırken kimin yanında durduğun, son kararında kimin sana güveneceğini belirleyecek.',
    choices: [
      { t: 'Feride’nin yanına geç, omzunu omzuna daya.', to: 'c7a', set: 'yaninda_feride', guven: { feride: +1 } },
      { t: 'Kerem’i ara: “Gel. Bu sabah sana ihtiyacım var.”', to: 'c7a', set: 'yaninda_kerem', guven: { kerem: +1 } },
      { t: 'Salih’in yanında kal. Halatın öbür ucunu tut.', to: 'c7a', set: 'yaninda_salih', varsayilan: true, guven: { salih: +1 } }] },

  c7a: { set: 'iskele', mood: 'gece', on: ['salih', 'feride', 'kerem?yaninda_kerem'], lines: [
    [N, 'Feride’nin omzu omzuna değiyor, ürperiyor ama çekilmiyor. Parmaklarının arasına bir şey bırakıyor: o gül yaprağı.', 'yaninda_feride'],
    ['feride', 'Ne olursa olsun, bu sabah bu iskeleden ayrılırken arkana bak. Ben pencerede olacağım. Bu sefer el sallayacağım.', 'yaninda_feride'],
    [N, 'Kerem yokuştan koşarak iniyor, ayakkabısı çakılda kayıyor, yanına nefes nefese ama gülerek geliyor.', 'yaninda_kerem'],
    [N, 'Kerem kayıkhanede Nermin’i görünce gözleri fal taşı. Sonra emlakçı terbiyesi basıyor, elini uzatıyor: “Memnun oldum. Kerem. Evinizi satıyordum.”', 'yaninda_kerem'],
    ['kerem', 'Geldim. Ne yapıyoruz? Söyleme, tahmin edeyim. Bir satışı mahvediyoruz. Komisyonuma veda ediyorum. İyi. Annem de zaten denizi pek sevmez.', 'yaninda_kerem'],
    [N, 'Halatın öbür ucunu sen tutuyorsun. Salih bir şey diyecek, diyemiyor, eliyle bıyığını siliyor.', 'yaninda_salih'],
    ['salih', 'Babam derdi ki halatı iki kişi tutarsa kayık kaçmaz. Biri tutarsa kayık da kaçar, adam da.', 'yaninda_salih'],
    [N, 'Salih halatı rıhtımdaki demir halkaya bir kez daha dolayıp sıkıyor. Ne olursa olsun kayık bekleyecek, kayık hazır.'],
    [N, 'Yalıya dönüyorsunuz. Nermin bahçe kapısından girip piyanonun önünde duruyor. Tuşa dokunmuyor.'],
    [N, 'Mahzen kapısı açık ve merdivenin başından üçüncü basamak, tebeşir çarpısı ve çentikler görünüyor.'],
    [N, 'Kerem’in mavi cüzdanı masada, Feride’nin fotoğrafı cebinde. Salih’in mektubu, Nermin’in defteri, piyanonun teli. Bir haftanın bütün parçaları bu salonda.'],
    [N, 'Bütün ev o basamağa bakıyor gibi. Bir haftadır her şey girdap gibi ona doğru akıyor.']],
    next: 'c8' },

  c8: { set: 'yali', bolum: 'Şafak', mood: 'gergin', on: ['nermin', 'salih', 'feride', 'kerem?yaninda_kerem'], delil: 'yabanci_iz', son: true, lines: [
    [N, 'Taşlıkta ayak sesleri karışıyor. Bir haftadır burada sadece seninkiler vardı, şimdi dört kişinin.'],
    [N, 'Salona şafak giriyor. Gri ışık halıya yayılıyor, Nermin ışığın bir adım gerisinde, gölgede.'],
    [N, 'İlk gece bu kanepede kitabın aynı satırını beş kere okumuştun. Şimdi kanepenin ucunda otuz yıl önce kaybolmuş bir kız oturuyor ve ışığa bakamıyor.'],
    [N, 'Masada sabaha kadar biriktirdiğin her şey duruyor ve defterine baktıkça liste uzuyor.'],
    [N, 'Piyanodaki tel; notanın kime çaldığını artık biliyorsun.', 'delil_piyano_teli'],
    [N, 'Kerem’in dosyasından tapu, gaiplik kararı ve o taklit imza.', 'delil_tapu'],
    [N, 'Salih’e yazılmış, bir hafta diyen mektup.', 'delil_mektup'],
    [N, 'İçeriden sürgülenen kapı; kimsenin esir olmadığının kanıtı.', 'delil_surgu'],
    [N, 'Düğüm defteri; otuz yılın her gecesi, yirmi bir vuruşla.', 'delil_dugum_defteri'],
    [N, 'Ve Feride’nin halısı; merdiveni, beyaz basamağıyla bir mektup.', 'delil_hali'],
    [N, 'Salih kapının ağzında, şapkası elinde; onu ilk kez başı açık görüyorsun, saçları bembeyaz, seyrek. Feride’nin eli piyanonun kapağında.'],
    ['nermin', 'Bir karar vereceğiz, biliyorum. Ama önce bir kahve. Otuz yıldır yukarıda kahve içmedim.'],
    [N, 'Feride gülerek mutfağa yürüyor, Salih şapkasını sandalyeye asıyor. Bir an bu salon sıradan bir evin salonuna benziyor.'],
    [N, 'Mahzenin dibinde, kimse çekmediği hâlde tel bir kez titriyor; piyanonun çekici yerinden kıpırdıyor ama nota çıkmıyor.'],
    [N, 'Nermin başını kaldırıyor ve yüzündeki renk bir anda çekiliyor; dizlerinin üstündeki elleri kaskatı.'],
    ['nermin', 'O tel benim değil. Ben buradayım. Telin öbür ucunda kimse olmamalı.'],
    [N, 'Kimse kıpırdamıyor. Feride elinde cezveyle mutfağın kapısında, Salih’in şapkasına uzanan eli havada kalmış.'],
    [N, 'Sonra aşağıdan, merdivenin dibinden ince ve berrak bir zil sesi geliyor. Tıng. Biri üçüncü basamağa bastı.'],
    [N, 'Hepiniz buradasınız: Nermin, Salih, Feride. Bu evde o basamağın sırrını bilen herkes şu anda bu salonda nefesini tutuyor.'],
    ['salih', 'Kimse kıpırdamasın.'],
    [N, 'Salih feneri kapıp mahzene koşuyor, sen arkasından. İkiniz de üçüncüyü düşünmeden atlıyorsunuz.'],
    [N, 'Merdivenin dibinde soğuk her zamankinden keskin. Fener fıçıların arasında gezinirken gölgeler uzayıp kısalıyor, her biri bir an birine benziyor.'],
    [N, 'Mahzen boş, fıçılar yerinde, Nermin’in kapısı aralık ve sobası sönmeye yüz tutmuş. Kimse yok.'],
    [N, 'Ama üçüncü basamakta, tebeşir çarpısının ortasında, ıslak, büyük bir erkek ayakkabısı izi. Tabanının çizgileri tuzdan beyaz.'],
    [N, 'Çarpının yanına daha kalın bir tebeşirle yeni bir işaret çizilmiş: bir daire. Rengini seçemiyorsun.'],
    [N, 'İz kayıkhaneye inen dehlize giriyor. Dipte su çalkalanıyor, bir kürek sesi, bir tane daha. Sonra hiç.'],
    ['salih', 'Otuz yıldır bu merdivene ondan ve benden başka kimse inmedi. Kimse.'],
    [N, 'Salih’in sesi titremiyor ama feneri titriyor. Otuz yıl tuttuğu kapı bir yabancının elinde gıcırdamış.'],
    [N, 'Yukarıda Nermin piyanonun başında, parmağı sessiz tuşta. Basmıyor, yara yoklar gibi dokunuyor.'],
    [N, 'Yokuşun başından uzun, sabırsız bir korna geliyor. Kerem’in kornası böyle bağırmaz.'],
    [N, 'Salih perdeyi bir parmak aralıyor. Yüzünde, hiç gelmesini istemediği bir misafiri gören adamın ifadesi.'],
    [N, 'Siyah, uzun bir arabadan kır saçlı, deve tüyü paltolu bir adam iniyor. Yalıya misafir gibi değil, sahip gibi bakıyor.'],
    ['salih', 'Tayfun Bey. Tapu dokuzda. Saat daha altı.'],
    [N, 'Adam bahçe kapısını kendi anahtarıyla açıyor. Salih’in yüzü kül gibi; o kapının ikinci anahtarı olduğunu bilmiyordu.']],
    gelecek: 'Gelecek bölüm: Yabancının İzi. Bir hafta bitti ama kimse gitmiyor. Bu sabah üçüncü basamağa basan yabancı kimdi, ve neden şimdi?' },
} };
