import { N } from '../_ortak.js';

// Yirmi Bir Vuruş · Bölüm 6: "Havuzun Altında"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/GECE_KANON.md.
// Onuncu gün. Salih babası İsmail'in bahçe defterini bulur (14-21 Kasım 1971: Leman sarnıçta, Necdet'in kilidi, yedinci gece kayıkla
// Çengelköy). Orhan işçilerle havuzu açtırmaya gelir; Salih ızgaranın üstünde durur ve yığılır. Hastane: kriz değil uyarı; Salih tepsiyi
// sana bırakır. Tayfun çiçekle gelir, kolunun ağzında mavi toz. Gece Nermin'le (kayıkla ya da odasında); basamakta mavi tebeşir dairesi;
// dehlizde yabancıyla karşılaşma.
// Bitiş: yabancının oyduğu delikten sarnıca bakılır; suyun öbür yanında kuru oda, kilitli küçük bir kapı ve duvarda beyaz harflerle
// "LEMAN BURADA KALDI" (`son: true`).
// Mekânlar: bahce, hastane, mahzen, iskele.
// Önceki bölümlerden okunan bayraklar: notu_saliha, notu_nermine, notu_sakladi, sarnici_sordu, havuza_bakti, tas_atti, plani_gordu,
//   ayakkabiyi_sordu, hamdiye_sordu, ikisini_cekti, ikisine_selam, kayikhaneye_kostu, anahtar_aldi, anahtar_feridede, anahtar_kutuda,
//   feride_soyledi, feride_bekledi, birlikte_aradi, izi_cekti, tayfun_anahtar, kilide_hayir, kerem_sozlesme, nermine_soz, kereme_iz,
//   cay_koydu, salihe_guvendi, mektubu_verdi, kerem_disarida.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   defteri_okudu / salih_okudu / defteri_cekti   İsmail'in defteri
//   salihle_gitti / orhani_durdurdu / feride_hastane   Salih yığılınca
//   tepsi_sozu / ismaili_sordu / saliha_feride    hastanede Salih'le (saliha_feride: Salih, Feride'nin Leman'ın kızı olduğunu öğrendi)
//   tayfuna_defter / tayfuna_sus / tayfunu_kovdu  Tayfun hastanede (tayfuna_defter: Tayfun defterden haberdar)
//   kerem_arastir / kerem_nobet / kerem_eve       Kerem hastanede (kerem_arastir: Teras Mimarlık'ı araştıracak)
//   nermin_kayik / telefon_salih / dokudu         gece Nermin'le
//   yaklasti / nermin_icin_dondu                  (yalnızca kayıkta) sur dibindeki ışık
//   tebesir_aldi / pusu / tanik_cagirdi           basamaktaki mavi daire
//   kovaladi / kapiyi_tuttu / adini_seslendi      dehlizde yabancı (adini_seslendi: "Orhan Bey?" deyince bir an durdu)
// Gizli sayaçlar: iz (defteri_okudu, ismaili_sordu, dokudu), sir (orhani_durdurdu, tayfuna_sus, yaklasti, tebesir_aldi, kovaladi, adini_seslendi).

export const bolum6 = { start: 'f1', nodes: {
  f1: { set: 'bahce', bolum: 'Bölüm 6 · Havuzun Altında', mood: 'safak', on: ['salih'], delil: 'bahcivan_defteri', lines: [
    [N, 'Nermin’in ayağı bütün gece üçüncü basamağın üstünde kalmadı; bir dakika sonra indi, geri çekildi. Ama sabah Salih kulübesinin kapısında, elinde kırk yıllık bir defterle seni bekliyor.'],
    [N, 'Defter kalın, yeşil bez kaplı ve köşeleri yosun gibi yumuşamış. Kapağında solmuş bir yazı var: Bahçe. İsmail.'],
    ['salih', 'Babamın sandığında. Kırk yıldır açmadım o sandığı. Dün gece açtım. Kalbim izin verdi. Belki de son kez verdi.'],
    [N, 'Salih’in elleri titriyor. Defteri sana uzatıyor ama bırakmıyor; parmağıyla bir sayfayı, bir tarihin üstünü açık tutuyor.'],
    [N, 'Sayfalar düzenli, her gün tek satır: “Gül budandı.” “Erik aşılandı.” “Lodos. Kayık çekildi.” Bir bahçenin kırk yılı, bir adamın kısa, sakin el yazısıyla.'],
    [N, 'Sonra on dört kasım bin dokuz yüz yetmiş bir geliyor ve el yazısı değişiyor; satır eğri, kalem bastırılmış.'],
    [N, '“Gece. Küçük hanım yok. Necdet Bey iskeleden düştü diyor. Yalan. Havuzun kapağı kilitli. Anahtar Necdet Bey’de.”'],
    [N, 'Ertesi gün: “Deniz taranıyor. Ben havuzun başında oturdum. Aşağıdan ses geldi. Yirmi bir vuruş. Küçük hanım tezgâhı oraya taşıtmıştı geçen yaz, serin diye. Dokuyor. Kendini dokuyor.”'],
    [N, 'Bir hafta boyunca her gün tek satır: “Yemek indiremiyorum.” “Izgaradan ekmek attım.” “Necdet Bey kâğıt istiyor. İmza. Küçük hanım vermiyor.”'],
    [N, 'Ve yirmi bir kasım: “Yedinci gece. Kapağın menteşesini söktüm. Çıkardım. Kayıkla Çengelköy’e. Rıza’nın evine. Kimse bilmeyecek. Ben de unutacağım. Unutamazsam yazmayacağım.”'],
    [N, 'O günden sonra defterde bir ay boyunca hiçbir şey yok, sonra yine: “Gül budandı.”'],
    [N, 'Arka kapağın içine ince bir kâğıt sıkıştırılmış: titrek bir elle kurşun kalemle çizilmiş bir kroki. Bahçe, havuz, havuzun altında bir kubbe ve kubbenin köşesinde içinde L yazan küçük bir kare.'],
    [N, 'Kutudaki not geliyor aklına: İsmail, gidiyorum. Senet sarnıçta. Kızlara basamağı öğret. Bir kâğıdın iki yüzü bunlar, elli beş yıl arayla, biri bir basamağın altında, öbürü bir sandığın dibinde.', 'notu_saliha'],
    [N, 'Kimseye göstermediğin not hâlâ cebinde. Bu defterin yanına koysan iki parça bir kapının iki kanadı gibi birbirine geçer.', 'notu_sakladi'],
    [N, 'Rıza. Feride’nin babasının adı: Çengelköylü balıkçı Rıza.']],
    ipucu: 'Bu defter bir adamın kırk yıl sakladığı tek gece. Sen okursan bilgi, Salih okursa bir baba, fotoğraflarsan bir belge kazanırsın.',
    choices: [
      { t: 'Defteri al, o haftanın her satırını tek tek oku.', to: 'f1a', set: 'defteri_okudu', guven: { iz: +1 } },
      { t: '“Sen oku Salih Usta. Babanın sesiyle.”', to: 'f1a', set: 'salih_okudu', guven: { salih: +1 } },
      { t: 'Sayfaları telefonla tek tek fotoğrafla. Bir avukata lazım olacak.', to: 'f1a', set: 'defteri_cekti' }] },

  f1a: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Satır satır okuyorsun; bir kızın yedi günü, bir bahçıvanın elinden. Yedinci günün altında, sayfanın kenarına sonradan çok küçük bir not eklenmiş: “Anahtarı küçük hanıma verdim. Bir gün dönerse.”', 'defteri_okudu'],
    [N, 'Anahtar. Feride’nin annesinin dikiş kutusundaki, yonca başlı, L çizikli anahtar. İsmail vermiş, Leman saklamış ve kızına bırakmış: Açma. Ama atma da.', 'defteri_okudu'],
    [N, 'Salih defteri açıp kalın, yavaş bir sesle okumaya başlıyor. Babasının sesine benzetmeye çalışmıyor, ama benziyor.', 'salih_okudu'],
    [N, '“Kendini dokuyor” cümlesinde durup bir daha okuyor ve üçüncüde sesi kırılıyor. Defteri dizine bırakıp elinin sırtıyla gözlerini siliyor.', 'salih_okudu'],
    ['salih', 'Babam bunu yaşadı, sonra beni bu bahçeye bıraktı. Ben de aynısını yaşadım. Bir kız, bir mahzen, bir tepsi. Babamın yaşadığını bilseydim belki bu kadar yalnız olmazdım. Belki daha yalnız olurdum.', 'salih_okudu'],
    [N, 'Telefonun flaşı sabah ışığında sönük kalıyor. Her sayfayı, kenar notlarını, mürekkep lekelerini ve arasına sıkışmış kurumuş bir gül yaprağını ikişer kez çekiyorsun.', 'defteri_cekti'],
    ['salih', 'Fotoğraf mı? Babamın defteri telefonda. Garip. Ama iyi. Benim ömrüm yetmezse o fotoğraflar yeter.', 'defteri_cekti'],
    [N, 'Feride’ye annesinin adını sen söylemiştin. Şimdi bu defter o cümlenin altına bir imza atıyor: Rıza’nın evi, Çengelköy.', 'feride_soyledi'],
    [N, 'Feride dün gece annesinin adını kendisi söylemişti. Bu defter, onun sesli söylediği o adın yanında sessizce duruyor.', 'feride_bekledi'],
    [N, 'Salih defteri kapatıp avucunu kapağın üstüne koyuyor, sonra gözlerini kısarak havuza bakıyor.'],
    ['salih', 'Havuzun kapağı. Babam menteşesini sökmüş. Sonra kapatmış, demirle, harçla. Kimse açmasın diye. Ben elli yıldır üstünden geçiyorum.'],
    [N, 'Bahçenin üstünde martılar dönüyor ve gül ağacının tek goncası hâlâ kapalı. Salih bir dalı eğip goncaya bakıyor, bırakıyor; dal sallanıyor ama gonca açılmıyor. Bekleyen gül, demişti Feride’nin annesi.'],
    [N, 'Gün yükseldikçe bahçe tuhaf bir sükûnete bürünüyor; martılar bile alçaktan uçuyor, sanki onlar da bir şeyin geleceğini biliyor.'],
    [N, 'Bahçe kapısından bir değil, iki motor sesi geliyor: bir kamyonet ve arka camında yelken çıkartması olan küçük, beyaz bir araba.']],
    next: 'f2' },

  f2: { set: 'bahce', bolum: 'Sabah, saat 09.30', mood: 'gergin', on: ['orhan', 'salih'], lines: [
    [N, 'Önde Orhan, arkada iki işçi. Biri omzunda bir kırıcı taşıyor, öbürü bir kompresörü bahçe yolunda tekerlekleri üstünde sürüklüyor ve çakıllar inliyor.'],
    ['orhan', 'Günaydın! Erken geldik, kusura bakmayın. Temel etüdü. Havuzun altını görmemiz lazım. Tayfun Bey’in yazılı talimatı var, işte.'],
    [N, 'Uzattığı kâğıtta Tayfun’un imzası ve “Teslimden önce zemin araştırması yapılacaktır” cümlesi var. Köşesinde de mavi bir parmak izi.'],
    [N, 'Orhan’ın ayakkabıları bu sabah başka: kahverengi, deri, bağcıklı. Lacivert güverte ayakkabılarından eser yok, ama paçalarında kurumuş çamur var.', 'ayakkabiyi_sordu'],
    [N, 'Dün iskele meydanında Orhan’ın göğsüne iki kez vuran Tayfun’un eli geliyor aklına. Bu kâğıt o elin imzası.', 'ikisini_cekti'],
    [N, 'Dün akşam Tayfun birlikte kahve içtiklerini, mimarların meraklı olduğunu söylemişti. Bu sabahki merak, yanında bir kırıcıyla gelmiş.', 'ikisine_selam'],
    [N, 'Salih defteri sana bırakıp kalkıyor. Bir eli göğsünde, yavaşça havuzun ortasına yürüyüp ızgaranın tam üstüne çıkıyor; ayakları demirin üstünde.'],
    ['salih', 'Bu bahçede kırk yıl babam, otuz yıl ben toprak kazdım. Bu havuzu kimse kazmadı. Kimse kazmayacak.'],
    ['orhan', 'Salih Usta, rica ederim. İki saat. Ölçüp kapatacağız. Bir taşınıza zarar gelmez.'],
    ['salih', 'Taşlarımı biliyorum. Altını da biliyorum. Sen de biliyorsun, mimar. Bilmesen bu kadar acele etmezdin.'],
    [N, 'İşçilerin yaşlı olanı kırıcıyı yere bırakıp önce Salih’e, sonra Orhan’a bakıyor. Bir ihtiyarın üstünde durduğu toprağı kırmak, bildiği işlerden değil.'],
    [N, 'Orhan’ın gülümsemesi bir saniye kayıp yerine dönüyor. İşçilerden birine işaret ediyor, kırıcının kablosu kompresöre takılıyor ve motor öksürerek çalışıyor.'],
    [N, 'Salih kımıldamıyor. Kompresörün gürültüsü bahçeyi dolduruyor; Feride’nin penceresi açılıyor, yokuşun başında Kerem’in arabası duruyor, o da duymuş.'],
    [N, 'Sonra Salih’in yüzü önce sararıyor, sonra griye dönüyor. Eli göğsünden sol koluna kayıyor ve dizleri yavaşça bükülüyor.'],
    [N, 'Izgaranın üstüne çöküyor, sırtı havuzun taş kenarına dayanıyor. Ağzı açık, nefes almaya çalışıyor ve şapkası yuvarlanıp yaprakların arasına düşüyor.'],
    ['orhan', 'Kapatın şunu! Kapatın!'],
    [N, 'Kompresör susuyor ve bahçeye öyle büyük bir sessizlik çöküyor ki Salih’in hırıltılı nefesini duyabiliyorsun.']],
    ipucu: 'Herkes Salih’e koşuyor. Sen de koşacaksın. Ama birinin de bu havuzun başında kalması lazım. Kimin nerede olacağına sen karar ver.',
    choices: [
      { t: 'Ambulansı ara, Salih’le birlikte hastaneye git.', to: 'f2a', set: 'salihle_gitti', guven: { salih: +1 } },
      { t: 'Feride’yi Salih’in yanına gönder. Sen kal, havuzu Orhan’dan koru.', to: 'f2a', set: 'orhani_durdurdu', guven: { sir: +1 } },
      { t: 'Feride’ye bağır: “Sen git onunla!” Sonra Kerem’i ara.', to: 'f2a', set: 'feride_hastane', guven: { feride: +1 } }] },

  f2a: { set: 'bahce', mood: 'gergin', on: ['orhan', 'feride'], lines: [
    [N, 'Ambulans on iki dakikada geliyor ve o on iki dakika boyunca Salih’in kocaman, nasırlı, soğuk elini tutuyorsun. Konuşamıyor ama parmakları bir ara elini sıkıyor.', 'salihle_gitti'],
    [N, 'Sedyeye kaldırılırken Salih gözlerini açıp önce havuza, sonra Orhan’a, sonra sana bakıyor. Dudakları ses çıkarmadan kıpırdıyor: Tepsi.', 'salihle_gitti'],
    [N, 'Ambulansın arka kapısı kapanırken Orhan’ın işçilerine bir şey dediğini, onların kompresörü kamyonete yüklediğini görüyorsun. Bugünlük vazgeçtiler.', 'salihle_gitti'],
    [N, 'Feride ambulansa biniyor, yerden aldığı şapkayı göğsüne bastırıyor ve kapı kapanırken sana bakıyor. Kal, diyor gözleri, kal ve koru.', 'orhani_durdurdu'],
    [N, 'Ambulans gidince havuzun ortasına, Salih’in yerine, ızgaranın üstüne sen çıkıyorsun. Orhan kırıcının sapını tutmuş, sana bakıyor.', 'orhani_durdurdu'],
    ['orhan', 'Bu kadar inat neden? Bir havuz. Bir delik. Bir ölçü. Siz bekçisiniz. Size ne?', 'orhani_durdurdu'],
    [N, 'Ona Salih’in sözünü söylüyorsun: bilmesen bu kadar acele etmezdin. Orhan bir an susup kırıcıyı bırakıyor ve kamyonet gidiyor; en son giderken havuzun kenarına kurşun kalemini bırakıyor. Unutmuş, ya da bırakmış.', 'orhani_durdurdu'],
    [N, 'Kalemin ucunda kurşun değil, mavi bir toz var; tıpkı bir marangoz tebeşiri gibi. Kalemle tebeşiri aynı cepte taşıyan biri bu.', 'orhani_durdurdu'],
    [N, 'Feride saçları dağınık, terlikleriyle koşarak geliyor ve Salih’in başını kucağına alıyor. Sen bağırıyorsun, o başını sallıyor; ambulansla gidecek.', 'feride_hastane'],
    [N, 'Kerem’i arıyorsun ve ikinci çalışta açıyor. Sesini duyunca hiçbir şey sormadan “Geliyorum” diyor ve on dakika sonra yokuştan inip ambulansın arkasına takılıyor.', 'feride_hastane'],
    [N, 'Orhan kamyonetin yanında, sırtı sana dönük, telefonla konuşuyor: “Olmadı. Bir şey oldu. Yaşlı adam. Hayır. Hayır, hiçbir şey açılmadı.” Sonra kapatıyor.', 'feride_hastane'],
    [N, 'Bahçe boşalıyor. Kuru havuzun ızgarasının üstünde, yaprakların arasında tersine dönmüş, bir kuş yuvası gibi duran Salih’in şapkası kalıyor.', '!orhani_durdurdu']],
    next: 'f2b' },

  f2b: { set: 'bahce', bolum: 'Öğle', on: ['nermin'], lines: [
    [N, 'Hastaneye gitmeden önce kayıkhaneye uğruyorsun. Nermin demir kapının hemen içinde, gölgenin sınırında, sırtını taşa yapıştırmış duruyor.'],
    [N, 'Kompresörü, bağırışları, ambulansın sirenini, her şeyi duymuş ama görememiş. Kapının aralığından bakmak için bir adım atması gerekirdi ve güneş vardı; atamamış.'],
    ['nermin', 'Ölmedi. Yüzünden okuyorum. Ölseydi yüzün başka olurdu. Söyle yine de. Sesli söyle.'],
    [N, 'Söylüyorsun: ölmedi, hastanede, bir uyarı. Nermin gözlerini kapatıyor ve dudakları bir şey sayıyor; yirmi bire kadar mı, daha fazlasına mı, bilmiyorsun.'],
    ['nermin', 'Otuz yıl. Bir kere hasta olmadı. Bir kere grip bile. Ben hasta oldum, o tepsiye ıhlamur koydu, sonra kendisi de içti ki ben yalnız içmeyeyim. Hasta olmadı ama. Bir kere.'],
    ['nermin', 'Ben yüzünden. Otuz yıl her sabah o merdiveni. Dizleri. Kalbi. Benim bir haftam onun ömrünü yedi.'],
    [N, 'Bir şey söylemek için ağzını açıyorsun ama Nermin elini kaldırıyor. Söyleme, diyor eli; teselliyi otuz yıldır kendime söylüyorum, bir de senden duymayayım.'],
    [N, 'Rıhtımın kenarında, yabancının dün gece bıraktığı kesik halat hâlâ sallanıyor ve Nermin ona bakıyor.'],
    ['nermin', 'Bu adam Salih’in kalbini durdurmaya geldi. Bilmeden. Ya da bilerek. Fark etmez. Ben bir hafta dedim. O adamın bir haftası benimkinden kısa olacak. Söz.'],
    [N, 'Nermin bileğindeki kırmızı ipliğe dokunup gölgenin içinden kayıkhanenin dibine yürüyor. İlk kez öfkeyle yürüdüğünü görüyorsun; adımları yere sert değiyor, iz bırakmaktan korkmuyor.']],
    next: 'f3' },

  f3: { set: 'hastane', bolum: 'Öğleden sonra', mood: 'hastane', on: ['salih'], lines: [
    [N, 'Kerem ambulansın arkasından gelmiş, arabayı otoparka yamuk bırakmış ve şimdi koridorda bozuk bir çay makinesini ikna etmeye çalışır gibi onunla konuşuyor.', 'feride_hastane'],
    [N, 'Hastane koridoru dezenfektan ve soğumuş çay kokuyor; yeşil sandalyeler, sesi kısık bir haber bülteni. Bir haftadır yalının sesinden başka ses duymayan kulakların burada sağırlaşıyor.'],
    [N, 'Koridorun ucunda bir çocuk oyuncak arabasını durmadan duvara çarptırıyor, tak, tak. Saymaya başladığını fark edip kendine kızıyorsun; bu ev seni bir metronoma çevirmiş.'],
    [N, 'Genç ve yorgun doktor cümlelerini kısa tutuyor: kriz değil, bir uyarı. Kalp yorulmuş, dinlenmesi lazım; merdiven yok, heyecan yok, kimse ona üzücü bir şey söylemesin.'],
    [N, 'Merdiven yok. Doktor bunu söylerken senin neden yüzünün kıpırdadığını anlamıyor; sen gülmüyorsun, ama bir şey kıpırdıyor.'],
    [N, 'Salih iki yastığa yaslanmış yatıyor; burnunda ince bir hortum, kolunda serum, şapkası yok ve beyaz saçları yastığa dağılmış. Bir anda on yaş küçülmüş gibi, ya da yirmi yaş büyümüş.', 'salihle_gitti'],
    [N, 'Salih iki yastığa yaslanmış yatıyor. Feride yanındaki sandalyede şapkayı dizinde tutuyor; seni görünce kalkıp yer veriyor ama odadan çıkmıyor.', '!salihle_gitti'],
    ['salih', 'Geldin. Bahçe nasıl? Havuz?'],
    [N, 'Havuzun kapalı olduğunu söylüyorsun. Salih gözlerini kapatıp bir nefes alıyor ve yüzüne biraz renk geliyor.'],
    ['salih', 'Yarın sabah tepsiyi sen indir. Mercimek. Ekmek. Lokum. Bir de kâğıt. Ne yazacağını sen bil. Ama havayı yaz. Mutlaka havayı yaz. Otuz yıldır bir sabah bile aksatmadım.'],
    ['salih', 'Bir de... üçüncüye basma. Ben yokken o basamak senin. Benim yerime atlayacaksın. Dizlerin iyi mi? İyi. Benimkiler kırk yaşında bitti.'],
    [N, 'İlk sabah Salih’e çay koymuştun. Bugün hemşire bakmıyorken hastanenin plastik bardağında bir çay uzatıyorsun ve Salih bıyığının altında gülümsüyor.', 'cay_koydu'],
    [N, 'Bir zamanlar ona itiraf et değil, anlat demiştin. Bu sabah yatağında, kolunda serumla, anlatmaya hazır bir adamın yüzüyle bakıyor sana.', 'salihe_guvendi'],
    [N, 'Mektubu ona geri vermiştin. Salih şimdi onu yorganın altından çıkarıyor; hastaneye bile getirmiş ve göğsünün üstünde tutuyor.', 'mektubu_verdi']],
    ipucu: 'Salih yorgun ve kalbi kırılmaya hazır. Ona ne söylersen, bu yatakta düşünecek; ne sorarsan, son gücüyle cevaplayacak.',
    choices: [
      { t: 'Söz ver: “Her sabah. Havayı yazacağım. Üçüncüye basmayacağım.”', to: 'f3a', set: 'tepsi_sozu', guven: { salih: +1 } },
      { t: 'Sor: “Baban Leman’ı nasıl çıkardı? Her şeyi anlat.”', to: 'f3a', set: 'ismaili_sordu', guven: { iz: +1 } },
      { t: 'Söyle: “Feride’nin annesi Leman’dı. Babanın kurtardığı kız.”', to: 'f3a', set: 'saliha_feride', guven: { feride: +1 } }] },

  f3a: { set: 'hastane', mood: 'hastane', on: ['salih'], lines: [
    [N, 'Salih’in uzattığı eli tutuyorsun ve bu sefer güçlü sıkıyor; doktorun yasakladığı heyecan parmaklarında.', 'tepsi_sozu'],
    ['salih', 'Söz. Bu evde sözünü tutanlara bir şey olmaz. Babam söylerdi, ben söylerim. Sen de söyleyeceksin bir gün. Birine.', 'tepsi_sozu'],
    ['salih', 'Babam? Çok az anlattı. Bir kere, ölmeden bir yıl önce, rakı içtik. Hayatında bir kere içti. Dedi ki: “Yedi gece ızgaranın başında oturdum. Yedinci gece cesaretim geldi.”', 'ismaili_sordu'],
    ['salih', 'Necdet Bey her gece sarnıca inermiş. Anahtar ondaymış. Kâğıt götürürmüş. Kız imzalamazmış. Kız dokurmuş. Babam derdi ki, “Kız halı dokumuyordu, oğlum, zaman dokuyordu. Necdet Bey’den uzun yaşamak için.”', 'ismaili_sordu'],
    ['salih', 'Yedinci gece Necdet Bey Ankara’ya gitmiş. Bir işi varmış. Babam menteşeyi bir eğeyle bütün gece kesmiş. Sabaha karşı kızı kayığa bindirmiş. Kız kayıkta bir şey söylemiş. Babam onu hiç unutmamış.', 'ismaili_sordu'],
    ['salih', 'Ne söylemiş? “Bir gün bu eve bir kız daha kapanırsa, ona sen yardım et İsmail. Sen yoksan oğlun.” Ben o zaman doğmamıştım bile.', 'ismaili_sordu'],
    [N, 'Salih’in gözleri bir anda kocaman açılıyor ve monitördeki sayılar yükseliyor. Bir, iki, üç saniye, sonra yavaşça düşüyor.', 'saliha_feride'],
    ['salih', 'Feride Hanım. Leman’ın kızı. Babamın her bayram gül bıraktığı kapı. Ben otuz yıl o kapının önünden geçtim. Bir kere başımı kaldırıp bakmadım.', 'saliha_feride'],
    [N, 'Salih kapının yanında duran Feride’ye uzun uzun, bir şeyi tanır gibi bakıyor ve elini kaldırıp onu yanına çağırıyor.', 'saliha_feride'],
    ['salih', 'Annenin burnu. Gülerken kırışan. Babamın defterinde bir yerde yazıyor, “küçük hanım gülünce burnu kırışır”. Ben okudum, sana bakmadım. Kör müymüşüm?', 'saliha_feride'],
    [N, 'Pencerenin dışında otopark, onun ötesinde bir dilim Boğaz var. Salih yalının bu taraftan görünmediğini bildiği hâlde başını çevirip o dilime bakıyor.'],
    [N, 'Hemşire kapıyı tıklatıyor; ziyaret saati bitti demek için değil, elinde çiçekle kibar bir beyin geldiğini söylemek için.']],
    next: 'f4' },

  f4: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Kapıda deve tüyü paltosuyla Tayfun duruyor, elinde beyaz bir krizantem buketi var. Kasımda hastaneye krizantem getiren biri; ne zarif, ne de uğursuz.'],
    ['tayfun', 'Salih Usta. Geçmiş olsun. Orhan Bey haber verdi, çok üzüldüm. Bir haftadır bu evle uğraşıyorsunuz, kalbiniz yorulmuş. Biraz dinlenin.'],
    [N, 'Buketi hemşireye vermeden kendi eliyle yatağın ayak ucuna bırakıyor ve Salih’in monitöründeki sayılara bir mühendisin bir makineye baktığı gibi bakıyor.'],
    [N, 'Salih konuşmuyor; gözleri Tayfun’un yüzünde değil, ellerinde. Palto kolunun ağzında, kaşmirin üstünde, bir el sıkışmadan kalıp silinmemiş ince, mavi bir toz var.'],
    ['tayfun', 'Babam derdi ki bahçıvanlar fazla şey bilir. Toprağı kazarlar, ne bulduklarını kimseye söylemezler. Babam bunu bir iltifat olarak söylerdi. Sanırım.'],
    [N, 'Salih’in eli yorganın üstünde yumruk oluyor ve monitördeki çizgi bir kez sıçrıyor.'],
    ['tayfun', 'On beşinde noter yalıda. Sonra her şey bitecek. Salih Usta da emekli olur, köyüne gider. Denize bakan bir ev, hiç merdiveni yok. Öyle anlatıyormuş herkese, değil mi?'],
    [N, 'Salih’in köyünü, merdivensiz evini bu odada bilen kimse yok; yalnızca Nermin, sen ve ilk hafta arabada o hikâyeyi dinleyen Kerem.'],
    [N, 'Tayfun bir kalp hastasının başında çakmağını çıkarıp açıyor, kapatıyor, tık. Hemşire kapıdan kaşlarını çatınca gülümseyip cebine koyuyor.'],
    [N, 'Mahzen kapısının anahtarlarından biri Tayfun’da, biri sende ve çilingir üçüncüsünü yedek diye cebine atmıştı. O yedek şimdi kimin cebinde?', 'tayfun_anahtar'],
    [N, 'Mahzene kilit takılmasını sen istememiştin ve Tayfun bunu unutmamış. Sana bakarken gözlerinde açık bırakılan bir kapının küçük hesabı var.', 'kilide_hayir'],
    ['tayfun', 'Siz de iyi dinlenin, bekçi. Bu hafta hepimiz çok yorulduk. Bazılarımız gece bile çalıştı.'],
    [N, 'Gece bile. Bu iki kelimeyi kimseye bakmadan, perdeye bakarak söylüyor.'],
    [N, 'Kerem’e yabancının izini anlatmıştın ve o sabah arabada Kerem’in telefonu titremişti. Tayfun bu cümleyi kimden duydu?', 'kereme_iz']],
    ipucu: 'Tayfun bir şey biliyor ve bunu sana göstermekten çekinmiyor. Ona elindekini göstermek de bir hamle, susmak da.',
    choices: [
      { t: 'Söyle: “İsmail’in defterini bulduk. Bin dokuz yüz yetmiş bir. Babanız.”', to: 'f4a', set: 'tayfuna_defter' },
      { t: 'Sus. Kolundaki mavi tozu, ellerini, ayakkabılarını izle.', to: 'f4a', set: 'tayfuna_sus', guven: { sir: +1 } },
      { t: 'Kapıyı aç: “Salih Usta’nın dinlenmesi lazım. Lütfen.”', to: 'f4a', set: 'tayfunu_kovdu', guven: { salih: +1 } }] },

  f4a: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Tayfun’un yüzü kımıldamıyor, ama cebindeki çakmağı tutan eli kaskatı. Bir saniye, iki.', 'tayfuna_defter'],
    ['tayfun', 'Bir bahçıvanın defteri. Gül budandı, erik aşılandı. Ne romantik. Babam yetmiş birde Ankara’daydı, biliyor musunuz? Hiç inmezdi o havuza. Kimse inmezdi.', 'tayfuna_defter'],
    [N, 'Ankara. İsmail’in defterinde yedinci gece Necdet Bey Ankara’ya gitmişti. Tayfun hangi geceyi sorduğunu bilmeden o geceyi biliyor.', 'tayfuna_defter'],
    [N, 'Tayfun kapıya yürüyüp eşikte duruyor ve sana dönüyor. İlk kez yüzünde hiç gülümseme yok.', 'tayfuna_defter'],
    ['tayfun', 'Defterler yanar, bekçi. Eski kâğıt çabuk tutuşur. Dikkat edin. O yalının tesisatı çok eski.', 'tayfuna_defter'],
    [N, 'Hiçbir şey söylemeden Tayfun’un siyah, parlak, ince tabanlı ayakkabılarına bakıyorsun. Bunlar bir merdiveni ezbere inen ayakkabılar değil; bu adam karanlıkta yürümez, yürütür.', 'tayfuna_sus'],
    [N, 'Kolunun ağzındaki mavi tozu bir kez daha görüyorsun. Tayfun Salih’in yorganını düzeltirken toz yorgana geçiyor; ince, mavi bir çizgi, bir imza gibi.', 'tayfuna_sus'],
    [N, 'Orhan’ın kartvizitindeki leke, Hamdi’nin attığı karttaki leke ve şimdi Tayfun’un kolundaki. Alıcının mimarı ile satıcı aynı tozu taşıyor.', 'tayfuna_sus'],
    [N, 'Kapıyı açıp eşikte duruyorsun. Tayfun bir an bakıyor, sonra gülümseyip buketi düzeltiyor ve paltosunun önünü ilikliyor.', 'tayfunu_kovdu'],
    ['tayfun', 'Haklısınız. Hasta dinlenmeli. Ben zaten çıkıyordum.', 'tayfunu_kovdu'],
    [N, 'Kapı kapanınca Salih derin bir nefes veriyor ve monitördeki sayılar yavaş yavaş iniyor. Sana titreyen bir başparmakla yukarı işareti yapıyor; otuz yıldır kimseye yapmadığı belli.', 'tayfunu_kovdu'],
    [N, 'Tayfun gidince Salih gözleriyle buketi gösteriyor: atın. Feride krizantemleri koridordaki çöp kutusuna götürürken aralarından üstünde yazı olmayan küçük bir kart düşüyor; yalnızca mavi bir parmak izi.']],
    next: 'f5' },

  f5: { set: 'hastane', mood: 'hastane', on: ['kerem'], lines: [
    [N, 'Koridorda Kerem, elinde iki karton bardak çay ve kolunun altında evden getirdiği bir yastıkla bekliyor; hastanenin yastıkları sertmiş.'],
    ['kerem', 'Merdivende Tayfun Bey’le karşılaştım. Beni görünce gülümsedi. Hiç böyle gülümsememişti. Bana “Aferin” dedi. Neye aferin, bilmiyorum.'],
    [N, 'Kerem bu akşam yine ilk günkü bir beden büyük ceketini giymiş; kolları ellerinin yarısını örtüyor, tıpkı babasının ceketini giymiş bir çocuk gibi.'],
    [N, 'Kerem’in yüzü asılıyor; aferini hiç sevmemiş. Bir aferinin kaç anlama gelebileceğini bilen bir yüz bu.'],
    ['kerem', 'Bir de... Tayfun Bey’in avukatı mahkemeye başvurmuş. Şerhi kaldırmak için. Duruşma on üç kasımda. Yani üç gün sonra. Bir yargıç “aslı yok” derse şerh kalkar, on beşinde imza.'],
    ['kerem', 'Sözleşmeni getirmiştim, hatırlıyor musun? Bekçilik. Bir maddesi var: “Bekçi taşınmazın aleyhine sonuç doğuracak bir durumu emlakçıya bildirir.” Ben de şimdi bildiriyorum: bu satışın aleyhine çok şey var.', 'kerem_sozlesme'],
    [N, 'Pencerenin önünde duruyorsunuz; aşağıda otopark, ilerde Boğaz’ın bir parçası. Kerem çayını içmiyor, bardağı avuçlarında çevirip duruyor.'],
    ['kerem', 'Orhan Bey’i tanıyor musun? Ben tanımıyorum. Alıcının mimarı diye geldi, ama alıcının temsilcisi onu hiç anmıyor. Garip değil mi? Ben de garip olan her şeyi bir dosyaya koyarım. Dosyam kalınlaşıyor.'],
    [N, 'Bir gece kapının önünde konuşmuştunuz ve Kerem kıskançlığını söylemişti. Bu akşam yüzünde kıskançlık değil, bir şeyi düzeltmek isteyen birinin ifadesi var.', 'kerem_disarida']],
    ipucu: 'Kerem bir şey yapmak istiyor. Ona bir iş verirsen bir ortak, bir nöbet verirsen bir dost kazanırsın; onu dinlenmeye gönderirsen, kendi başına ne yapacağını bilmezsin.',
    choices: [
      { t: '“Teras Mimarlık’ı araştır. Kimin şirketi, kimin ortağı.”', to: 'f5a', set: 'kerem_arastir', guven: { kerem: +1 } },
      { t: '“Bu gece Salih’in yanında sen kal. Ben yalıya döneyim.”', to: 'f5a', set: 'kerem_nobet', guven: { salih: +1 } },
      { t: '“Eve git, dinlen. Yarın konuşuruz.”', to: 'f5a', set: 'kerem_eve' }] },

  f5a: { set: 'hastane', mood: 'hastane', on: ['kerem'], lines: [
    ['kerem', 'Teras. Kartviziti bende de var. Ticaret sicilini çekerim. Bir avukat arkadaşım var, Zeynep. Okuldan. Bana bir iyilik borçlu. Yani ben ona borçluyum ama o bunu bilmiyor.', 'kerem_arastir'],
    [N, 'Kerem ilk kez bir işe bu kadar hızlı sarılıyor; telefonunu çıkarıp not alırken parmakları ekranın üstünde uçuyor. Yüzünde bir emlakçının değil, bir dedektifin ateşi yanıyor.', 'kerem_arastir'],
    ['kerem', 'Ben mi? Gece? Hastanede? Tamam. Olur. Karanlıktan korkarım ama hastaneler hiç kararmaz. En aydınlık yerler. Burada korkmam.', 'kerem_nobet'],
    [N, 'Kerem yastığı Salih’in odasına götürüyor. Başının altına yerleştirirken Salih bir şey mırıldanıyor ve Kerem kızarıyor; ne dediğini sana söylemiyor.', 'kerem_nobet'],
    [N, 'Kerem başını sallıyor, yastığı Feride’ye veriyor ve çayını içmeden bırakıyor. Asansöre yürürken bir kez dönüp bakıyor; el sallamıyor, yalnızca bakıyor.', 'kerem_eve'],
    [N, 'Asansörün kapısı kapanmadan Kerem’in telefonu çalıyor. Ekrana bakınca yüzü değişiyor, açmıyor ve kapı kapanıyor.', 'kerem_eve'],
    [N, 'Taksinin camından akan şehir ışıkları bir an Nermin’in odasındaki lavanta demetleri gibi dönüp duruyor gözünde; yorgunluk, ne yalan söyleyeyim, insanı şaire çeviriyor.'],
    [N, 'Akşam iniyor ve hastanenin önünden taksiye biniyorsun. Taksi yalının yokuşunu çıkarken bahçe karanlık; kulübenin ışığı otuz yılda ilk kez yanmıyor.'],
    [N, 'Mahzende biri bekliyor. Bugün tepsisi inmedi, bugün kimse ona havayı yazmadı.']],
    next: 'f5b' },

  f5b: { set: 'hastane', bolum: 'Hastane bahçesi', mood: 'gece', on: ['feride'], lines: [
    [N, 'Taksiye binmeden Feride kolundan tutup seni hastanenin bahçesinde, yaprakları çoktan dökülmüş bir ıhlamurun altındaki soğuk, demir bir banka oturtuyor.'],
    ['feride', 'Bir dakika. Yalnızca bir dakika. Yukarıda konuşamadım. Salih Usta’nın yanında ağlamak istemedim. Doktor heyecan yok dedi.'],
    [N, 'Ağlamıyor. Ellerini dizlerinin arasına sıkıştırmış ve nefesi buhar olup çıkıyor; bir süre yalnızca o nefesi izliyorsun.'],
    ['feride', 'Annem bir bahçıvanın kayığıyla kaçmış. On yedi yaşında. Bir sarnıçtan. Sonra yan eve gelip oturmuş ve kırk yıl bir şey söylememiş. Bana bile. En çok bana.'],
    ['feride', 'Ben ona hep kızardım, biliyor musun? Neden hiç bir yere gitmiyoruz, neden dedem yok, neden bayramlar bu kadar sessiz. O da hep susardı. Şimdi o susmaların hepsi bir cümle oluyor. Kulağımda.'],
    [N, 'Annesinin adını ona sen söylemiştin, bir akşam, bir çırpıda. Şimdi omzunu omzuna dayıyor; kızgınlık geçmiş, geriye yorgunluk ve sana yaslanma isteği kalmış.', 'feride_soyledi'],
    [N, 'Kutuları birlikte açmıştınız. Şimdi Feride o gece fotoğrafları tutan elini iki elinin arasına alıp ısıtır gibi tutuyor.', 'birlikte_aradi'],
    [N, 'O adı ilk kez sen beklediğin için kendi ağzından söylemişti. Şimdi bir şey daha söylemek istiyor ve yine bekliyorsun; bekleyişin ona iyi geliyor.', 'feride_bekledi'],
    ['feride', 'Bu hafta bitince ne yapacaksın? Bekçilik bitince. Bir yere gideceksin, değil mi? Başka bir evin başka bir mahzeni.'],
    [N, 'Cevap vermeni beklemeden başını omzuna bırakıyor. Saçında hastane koridorunun kokusu, altında lavanta var; annesinin, halasının lavantası.'],
    ['feride', 'Gitme demiyorum. Henüz. Bir hafta önce tanımıyordum seni. İnsan bir hafta tanıdığı birine gitme demez. Değil mi? Demez.'],
    [N, 'Ihlamurun dallarında bir kuş kıpırdıyor, taksi korna çalıyor. Feride saçını düzeltip kalkıyor, kalkman için elini uzatıyor ve kalktıktan sonra da bırakmıyor.']],
    next: 'f6' },

  f6: { set: 'mahzen', bolum: 'Akşam', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Mutfakta tepsiyi hazırlıyorsun: mercimek yok, ama bir kâse yoğurt, ekmek, iki zeytin ve Salih’in dolabın arkasına sakladığı kutudan lokum var. Kenara da Salih’in yaptığı gibi bir dal lavanta.'],
    [N, 'Kâğıda havayı Salih gibi büyük harflerle yazmaya çalışıyorsun, beceremiyorsun ve kendi harflerinle yazıyorsun: “Bugün açık. Akşam serin. Salih hastanede ama iyi.”'],
    [N, 'Mahzen kapısı, birinci, ikinci, üçüncüyü atla. Elinde tepsiyle atlamak zor; çorba değil ama yoğurt tasın kenarından taşıyor.'],
    [N, 'Salih’in yokluğunda seni Tayfun’un kilidi karşılıyor. Anahtar dönerken ses çıkarıyor; bu evdeki tek yağlanmamış şey.', 'tayfun_anahtar'],
    [N, 'Nermin kapının eşiğinde seni bekliyormuş. Tepsiye değil yüzüne bakıyor, sonra kâğıdı okuyor: Salih hastanede ama iyi.'],
    ['nermin', 'Ama iyi. Otuz yıldır her kâğıtta bir “ama” arardım. Salih hiç “ama” yazmazdı. Sen yazdın.'],
    [N, 'Kâğıdı göğsüne bastırıyor, sonra tepsiyi alıp tezgâhın yanına bırakıyor ama dokunmuyor; elleri titriyor.'],
    ['nermin', 'Kompresörü duydum. Sabah. Tezgâhın telleri titredi. Sonra sustu. Sonra ambulans. Ambulansın sesini otuz yılda üç kez duydum. Her seferinde birinin öldüğünü öğrendim.'],
    ['nermin', 'Gitmek istiyorum. Onu görmek. Bir hastaneye. Işık, insanlar, koridorlar. Gidemem. Biliyorum gidemem. Ama bir yolu olmalı. Otuz yıldır her şeyin bir yolunu buldum. Bunun da olmalı.'],
    [N, 'Senin ve Nermin’in bileğindeki söz düğümlerine ikiniz de bakıyorsunuz. Bir hafta, demişti; bugün üçüncü gün.', 'nermine_soz'],
    [N, 'Tepsinin kenarındaki lavantayı alıp kokluyor. Salih her sabah bunu getirirdi, diyor, kokusundan bahçeden mi pazardan mı aldığını anlardım. Bu bahçeden, gül ağacının dibinden.'],
    [N, 'Tezgâhtaki yarım halıda, merdivenin başındaki fenerli figürün yanına son iki günde iri, şapkalı, bir bastona dayanmış bir gölge eklenmiş.']],
    ipucu: 'Nermin Salih’e ulaşmak istiyor. Gece onu denize çıkarabilir, sesini getirebilir ya da onunla kalıp bekleyebilirsin.',
    choices: [
      { t: '“Kayıkla çıkalım. Hastaneyi denizden görürsün.”', to: 'f6a', set: 'nermin_kayik' },
      { t: 'Telefonu çıkar, Salih’i ara, Nermin’e uzat.', to: 'f6a', set: 'telefon_salih', guven: { salih: +1 } },
      { t: '“Bu gece seninle dokuyayım. Yirmi bir vuruşu bana da öğret.”', to: 'f6a', set: 'dokudu', guven: { iz: +1 } }] },

  f6a: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kayıkhanenin karanlığında küreklere bakıyor. Otuz yıldır yalnızca bu kıyıda, ışıkları sönük yalıların önünde dolaştı, burnu hiç dönmedi; hastane ise burnun ötesinde.', 'nermin_kayik'],
    [N, 'Nermin bir an susuyor, sonra hırkasını göğsünde toplayıp dehlize yürüyor. Dönüp bakmıyor, çünkü arkasından geleceğini biliyor.', 'nermin_kayik'],
    ['nermin', 'Salih her gece kayığı yağlar. Bilmezsin. Her gece. Benim için. Bu gece ben onun için kürek çekeceğim.', 'nermin_kayik'],
    [N, 'Telefon üç kez çalıyor, dördüncüde Salih’in boğuk sesi geliyor. Telefonu uzatınca Nermin ona bir yılana bakar gibi bakıyor, sonra alıyor ama kulağına götürmeden önünde tutuyor.', 'telefon_salih'],
    ['nermin', 'Salih? Benim. Evet. Yukarıda hava... Hayır. Sen söyle. Sen söyle bana havayı.', 'telefon_salih'],
    [N, 'Hoparlörden, hastane odasının sessizliğinde bir makinenin bip seslerinin arasından Salih’in sesi geliyor: “Açık. Yıldız var. Yarın güneşli.” Nermin gözlerini kapatıyor.', 'telefon_salih'],
    [N, 'Otuz yıldır kâğıtla konuşan iki insan ilk kez telefonla konuşuyor ve bir süre kimse bir şey söylemiyor. Hat açık; iki nefes.', 'telefon_salih'],
    [N, 'Nermin tezgâhın başına oturup yanındaki tabureyi gösteriyor ve kirkiti eline veriyor; ağır, ahşap, ucu otuz yılın elleriyle parlamış.', 'dokudu'],
    ['nermin', 'Bir düğüm. Bir daha. Sıra bitince kirkiti al. Yirmi bir. Ama sayma. Say ama sayma. Nefes gibi. Eşit. Annem derdi ki acele eden halının deseni kayar.', 'dokudu'],
    [N, 'İlk vuruşun aceleci, ikincisi daha da. Nermin elini elinin üstüne koyuyor ve üçüncü vuruşu birlikte vuruyorsunuz; dördüncü, beşinci, ve bir ritim oturuyor, nefes gibi.', 'dokudu'],
    [N, 'Yirmi bir vuruşun sonunda Nermin kirkiti bırakıp sana bakıyor. “Şimdi farkı duyacaksın” diyor. “Bir daha o aceleci sesi duyunca benim olmadığını bileceksin.”', 'dokudu']],
    route: [['nermin_kayik', 'f7k'], ['', 'f7p']] },

  f7k: { set: 'iskele', bolum: 'Gece, denizde', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Beyaz kayık kayıkhanenin karanlığından süzülüyor; Nermin küreklerde, sen elinde sönük bir fenerle kıçta. Su kapkara, ağır ve ılık bir yorgan gibi.'],
    [N, 'Nermin kürekleri otuz yılın ustalığıyla sessizce çekiyor ve küreğin her inişinde su yalnızca iç çekiyor.'],
    [N, 'Kıyı boyunca ışığı sönük yalıların önünden geçiyorsunuz; karşı kıyının ışıkları suyun üstünde titriyor. Nermin başını hiç kaldırmıyor, hep suya bakıyor.'],
    [N, 'Burnu dönünce yamaçta pencereleri yanık beyaz bir bina beliriyor: hastane. Bir sürü pencere var ve hangisinin Salih’inki olduğunu bilmiyorsunuz.'],
    [N, 'Nermin kürekleri bırakıyor ve kayık yavaşça sallanıyor. Otuz yıldır gün ışığına bakamayan biri, bir binanın bütün ışıklarına tek tek bakıyor.'],
    ['nermin', 'Hangisi olursa olsun. Hepsine bakarsam birine bakmış olurum.'],
    [N, 'Dönüşte yalının önüne yaklaşırken Nermin kürekleri yeniden bırakıp parmağını dudağına götürüyor. Deniz duvarında, kayıkhanenin yanında, suyun hemen üstünde küçük, beyaz bir el feneri ışığı var.'],
    [N, 'Işık duvarın dibinde, kayaların arasında kıpırdayıp duvarın içine girmiş gibi kayboluyor. Yanında, suyun üstünde ışıksız bir tekne bağlı.'],
    ['nermin', 'Orada bir delik yok. Otuz yıldır o duvarın önünden geçiyorum. Orada delik yoktu.'],
    [N, 'Ne sen feneri yakıyorsun ne Nermin kürekleri suya indiriyor; kayık akıntıyla duvara doğru yavaşça kayıyor. Ay ışığında gri bir gölge olan teknenin kıçında, bir kancada lacivert bir yağmurluk asılı.'],
    [N, 'Teknenin adı kıç aynasına beyaz, köşeli, cetvelle çizilmiş gibi eşit aralıklı harflerle yazılmış: TERAS.']],
    ipucu: 'Işık bir deliğe girdi. Yaklaşırsan ne olduğunu görürsün; ama Nermin’i de oraya götürmüş olursun.',
    choices: [
      { t: 'Kürekleri al. Sessizce yaklaş.', to: 'f8', set: 'yaklasti', guven: { sir: +1 } },
      { t: 'Nermin’in yüzüne bak. Geri dön, onu odasına götür.', to: 'f8', set: 'nermin_icin_dondu', guven: { salih: +1 } }] },

  f7p: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Mahzenin taş duvarları yukarıdaki dünyanın bütün seslerini yutmuş; burada yalnızca sobanın nefesi ve uzaklarda, çok uzaklarda, denizin duvara vuruşu duyuluyor.'],
    [N, 'Gece yarısına bir saat var. Nermin’in odası sıcak, soba çıtırdıyor ve lavanta demetleri tavanda dönüyor.'],
    [N, 'Telefon konuşmasının üstünden bir saat geçti ve Nermin hâlâ telefonun karanlık ekranına bakıyor. Bir kere daha aramak istiyor ama sormuyor; sen de önermiyorsun, Salih’in uyuması lazım.', 'telefon_salih'],
    [N, 'Ellerin kirkitin ağırlığını hâlâ hissediyor, parmak boğumların sızlıyor. Nermin gülümsüyor: “Otuz yıl önce benimkiler de öyle sızlardı. Sonra sızlamayı unuttular.”', 'dokudu'],
    [N, 'Nermin demir kapağa, halasının kapısına, kenarındaki küçük kilit deliğine bakıyor.'],
    ['nermin', 'Bu kapağın öbür yüzü sarnıç. Annem öyle derdi. Elli beş yıldır kimse açmadı. Ben açmak istemedim. Şimdi bir yabancı öbür taraftan açmaya çalışıyor ve ben, garip, kıskanıyorum. Halamın kapısı. Benim açmam lazımdı.'],
    [N, 'Kulağını kapağa dayıyorsun. Öbür taraftan ses gelmiyor ama demir ılık; sobanın değil, başka bir şeyin ılıklığı.'],
    [N, 'Yonca başlı, L çizikli anahtar cebinde. Kilit deliğine bakıyorsun; boyu tutuyor, tutuyor gibi.', 'anahtar_aldi'],
    [N, 'Yonca başlı, L çizikli anahtar Feride’nin boynunda ve kilit deliğine bakınca boyu tutacak gibi geliyor. Feride’yi aramak için telefona uzanıyorsun, sonra saatin geç olduğunu fark ediyorsun.', 'anahtar_feridede'],
    [N, 'Anahtar Feride’nin kitaplığında, sözlüklerin arkasındaki dikiş kutusunda; yerini ikiniz biliyorsunuz. Ama o kutu bir yokuş ötede, bu kilit deliği ise burada.', 'anahtar_kutuda'],
    [N, 'Saat on bir buçuk ve Nermin tezgâha dönüyor; bu gece vuracak. “Onun sesini bu gece benim sesim örtsün” diyor. Sen üçüncü basamağı kontrol etmek için merdivene çıkıyorsun.']],
    next: 'f8' },

  f8: { set: 'mahzen', bolum: 'Gece yarısı', mood: 'gergin', on: [], delil: 'mavi_tebesir', lines: [
    [N, 'Dönüş yolunda Nermin bir kez bile konuşmuyor ve kürekleri senin elinden almıyor. Ellerini dizlerinin üstünde birleştirmiş, kayığın dibine bakarak kafasında bir şeyi ölçüp biçiyor.', 'nermin_kayik'],
    [N, 'Kayık kayıkhaneye sessizce giriyor ve Nermin odasına dönüyor. Sen mahzenin merdivenine çıkarken üçüncü basamağın önünde duruyorsun.', 'nermin_kayik'],
    [N, 'Fenerin ışığında tebeşir çarpısı ve yanında o daire var. Daire bu akşam kalın, kesin, tek bir hareketle yeniden çizilmiş.'],
    [N, 'Feneri yaklaştırınca bu sefer rengini seçiyorsun: beyaz değil, soluk ama açık seçik bir mavi. Marangozların ip çırptığı tebeşir bu; Salih’in kutusunda yalnızca beyaz tebeşir var.'],
    [N, 'Orhan’ın kalemindeki mavi toz, kartvizitindeki leke, Tayfun’un kolundaki iz ve şimdi burada, bu basamakta, bir daire.', 'orhani_durdurdu'],
    [N, 'Orhan’ın güverte ayakkabısının ökçesinde de mavi toz vardı. Bugün o ayakkabıları giymedi; neden?', 'ayakkabiyi_sordu'],
    [N, 'Hamdi’nin attığı kartvizitin köşesinde de mavi bir leke vardı; boya mı tebeşir mi, demişti.', 'hamdiye_sordu'],
    [N, 'Telefonundaki ilk sabahın fotoğrafını açıyorsun. Fenerin sarı ışığında beyaz gibi görünen daireyi büyütüyorsun ve kenarları mavi.', 'izi_cekti'],
    [N, 'Daire bir işaret, bir ölçü noktası. Biri bu basamağı ölçmüş, hesaplamış, bir planın üstüne işlemiş; onun için bu basamak bir kural değil, bir koordinat.'],
    [N, 'Aşağıdan, dehlizin ağzından taşın üstünde kayan bir ayakkabının sesi geliyor, sonra duruyor. Biri seni duymuş.']],
    ipucu: 'Basamakta bir kanıt, dehlizde bir insan. Kanıtı alırsan elinde kalır; beklersen yüzünü görebilirsin; birini çağırırsan yalnız olmazsın.',
    choices: [
      { t: 'Bıçağın ucuyla tebeşirden kazı, bir zarfa koy.', to: 'f9', set: 'tebesir_aldi', guven: { sir: +1 } },
      { t: 'Feneri söndür. Karanlıkta, merdivende bekle.', to: 'f9', set: 'pusu' },
      { t: 'Kerem’e mesaj at: “Gel. Hemen. Mahzen.”', to: 'f9', set: 'tanik_cagirdi', guven: { kerem: +1 } }] },

  f9: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Bıçağın ucuyla tebeşiri tahtadan kazıyorsun ve mavi toz avucuna dökülüyor. Onu cebindeki zarfa, Orhan’ın kartvizitinin yanına koyuyorsun; zarf yalnızca biraz ağırlaşıyor, ama ağırlaşıyor.', 'tebesir_aldi'],
    [N, 'Feneri söndürünce karanlık bir anda üstüne çöküyor. Sırtını merdivenin soğuk taşına dayayıp nefesini tutuyorsun; kalbinin sesi kulağında bir kirkit gibi.', 'pusu'],
    [N, 'Mesaj iletiliyor, okunuyor, üç nokta ve cevap: “Geliyorum. Işık tut.” Bir dakika sonra bir tane daha: “Korkuyorum ama geliyorum.”', 'tanik_cagirdi'],
    [N, 'Dehlizin ağzında yere tutulmuş bir el feneri beliriyor ve arkasında, alçak tavan yüzünden iki büklüm olmuş iri, kapüşonlu bir gölge var.'],
    [N, 'Bir yağmurluğun hışırtısı, ıslak kumaşın taşa sürtünmesi. Mahzene önce deniz kokusu doluyor, arkasından o tanıdık yabancı koku: tıraş losyonu.'],
    [N, 'Gölge mahzene doğru bir adım atıp duruyor ve feneri kaldırıyor; ışık merdivene, üçüncü basamağa, oradan sana çarpıyor.'],
    [N, 'Gözlerin kamaşıyor. Işığın arkasında yüz yok, yalnızca bir kapüşon ve iki el var; ellerden birinde uzun, ince, ucu beyaz tozlu bir keski.'],
    [N, 'Bir saniye ikiniz de kımıldamıyorsunuz. Arkada, Nermin’in kapısının ardında kirkit susmuş; Nermin de duymuş, o da bekliyor.']],
    ipucu: 'Bu saniye uzun sürmeyecek. Peşine düşersen bir iz, kapıyı tutarsan bir insan, adını söylersen bir yüz kazanabilirsin.',
    choices: [
      { t: 'Üstüne yürü. Dehlize kadar kovala.', to: 'f9a', set: 'kovaladi', guven: { sir: +1 } },
      { t: 'Nermin’in kapısının önüne geç. Sırtını kapıya daya.', to: 'f9a', set: 'kapiyi_tuttu', guven: { salih: +1 } },
      { t: 'Sakin sesle seslen: “Orhan Bey?”', to: 'f9a', set: 'adini_seslendi', guven: { sir: +1 } }] },

  f9a: { set: 'mahzen', mood: 'gergin', on: ['kerem?tanik_cagirdi'], lines: [
    [N, 'Merdivenden atlıyorsun, üçüncüyü atlamayı unutmadan. Gölge dönüp dehlize dalıyor ve feneri sallanıp duvarlara çarparak sönüyor.', 'kovaladi'],
    [N, 'Dehlizde zifiri karanlık, önünde ayak sesleri ve su. Bir yerde başını tavana çarpıp yıldızlar görüyorsun; önündeki adam da çarpıyor ve kısık bir erkek sesiyle küfrediyor.', 'kovaladi'],
    [N, 'Rıhtıma çıktığında tekne çoktan uzaklaşmış. Ama kenardaki çamurda derin ve net bir ayakkabı izi var: balık kılçığı taban, ökçesinde mavi toz.', 'kovaladi'],
    [N, 'Bu sabah kahverengi deri ayakkabılarla gelmişti; gece işi için güverte ayakkabılarını giymiş.', 'kovaladi'],
    [N, 'Nermin’in kapısının önüne geçip sırtını kapıya dayıyorsun ve öbür yüzde Nermin’in sırtını hissediyorsun; ikiniz bir kapının iki yüzündesiniz.', 'kapiyi_tuttu'],
    [N, 'Gölge bir adım daha atıp duruyor. Bir kapıyı tutan birini görüp bir şey hesaplıyor, sonra geri çekiliyor ve dehliz onu yutuyor.', 'kapiyi_tuttu'],
    [N, 'Kapının öbür yüzünden Nermin’in fısıltısı geliyor: “Salih de böyle dururdu. Ama hiç kimse gelmedi. Otuz yıl, hiç kimse.”', 'kapiyi_tuttu'],
    [N, 'Ad ağzından çıkınca gölge donuyor ve kapüşonun altındaki baş bir an, yalnızca bir an sana doğru dönüyor; adıyla çağrılan bir adamın o küçük, kaçınılmaz hareketi.', 'adini_seslendi'],
    [N, 'Sonra fener sönüyor; koşan adımlar, su, uzakta bir motor. Ama o an yeterliydi, çünkü bir yabancı kendi adını duyunca dönmez.', 'adini_seslendi'],
    [N, 'Kerem merdivenin başında telefonunun ışığını tutuyor; elleri titriyor, ışık titriyor, ama tutuyor. İlk gün “Işık tutmak benim yeteneğim” demişti.', 'tanik_cagirdi'],
    ['kerem', 'Kimdi? Gördün mü? Ben bir gölge gördüm. Kapüşonlu. Yemin ederim gördüm. Bir kişi değil miydi? Bir kişiydi.', 'tanik_cagirdi'],
    [N, 'Mahzen yeniden sessiz, ama fıçıların arkasından, yabancının geldiği yerden, daha önce hiç esmeyen soğuk bir hava esiyor.'],
    [N, 'Denizde, duvarın dibinde, kayaların arasında gördüğün ışık geliyor aklına. Bu esintinin geldiği delik orası olmalı; bir ucu denizde, bir ucu bu evin altında.', 'yaklasti'],
    [N, 'Kayıkta Nermin’in yüzüne bakıp geri dönmüştün ve yabancı bu gece o ışığın içinden buraya kadar gelmiş. Belki orada beklemen gerekirdi, belki de Nermin’in yüzü o bekleyişten daha önemliydi.', 'nermin_icin_dondu']],
    next: 'f10' },

  f10: { set: 'mahzen', mood: 'gece', on: ['nermin', 'kerem?tanik_cagirdi'], son: true, lines: [
    [N, 'Dehlizin ortasında, kayıkhaneye varmadan, sağdaki duvarda bir delik açılmış; sökülen taşlar yerde yığılı, harç tozu çamurun üstüne kar gibi yağmış.'],
    [N, 'Delik bir insanın eğilerek geçebileceği büyüklükte ve içinden serin, durgun, yosun kokulu bir hava geliyor. Bir de ses: damla, damla, bir sarnıcın kalbi.'],
    [N, 'Nermin arkanda, odasından çıkmış; yalınayak, kirkiti bir silah gibi tutuyor ve deliğe bakan yüzü bembeyaz.'],
    ['nermin', 'Halamın odası. Elli beş yıl. Ve bir yabancı duvarı yıkarak girdi.'],
    [N, 'Feneri deliğe tutuyorsun. Önce yalnızca karanlık, sonra ışık aşağı inen dar bir taş merdivene ve dibindeki kapkara, kımıltısız suya düşüyor.'],
    [N, 'Dün sabah ızgaranın arasından baktığın merdiven, parmaklık ve sahanlık işte burada, bu kez öbür taraftan. Parmaklık sökülmüş, yerde yatıyor.', 'havuza_bakti'],
    [N, 'Dün gece attığın taş, bir, iki, merdiven, su; şimdi o basamaklardan birinin dibinde, suyun kıyısında, yosunun içinde parlıyor olmalı.', 'tas_atti'],
    [N, 'Planın kenarındaki yazı geliyor aklına: SARNIÇ, KURU KISIM. Orhan bu odayı girmeden çizmişti ve bu gece girmeye çalıştı.', 'plani_gordu'],
    [N, 'Su eski, sütunlu, taş bir kubbenin altını dolduruyor. Sütunların arasında ışığın varamadığı köşeler var ve su fenerin ışığını yutup geri vermiyor.'],
    [N, 'Suyun öbür yanında, bir sütunun ardında, sudan bir metre yüksekte kuru bir sahanlık ve üstünde bir çocuk boyunda küçük, demir bir kapı var. Asma kilidi eski, pas tutmuş, ama yerinde.'],
    [N, 'Yabancı o kapıya ulaşamamış, ya da bu gece yetişememiş; sahanlığa giden taş yolun bir parçası çökmüş ve arada bir kulaç su kalmış.'],
    [N, 'Bu kapı, Nermin’in odasındaki demir kapağın öbür yüzü olmalı: halamın kapısı. Kilidi Feride’nin annesinin anahtarını bekliyor.', 'anahtar_kutuda'],
    [N, 'Cebindeki anahtarı avucuna alıyorsun; yonca başı soğuk, bu kilide yetecek kadar küçük, yetecek kadar eski.', 'anahtar_aldi'],
    [N, 'Feride’nin boynundaki anahtar bir yokuş ötede, bir kadının göğsünde bu kilidi bekliyor.', 'anahtar_feridede'],
    [N, 'Feneri kaldırınca ışık sahanlığın üstündeki duvara tırmanıyor ve kubbenin eğrisinde, taşın üstünde büyük, beyaz harfler beliriyor.'],
    [N, 'Boya değil, kireç; bir parmakla, bir avuçla, bir bezle sürülmüş. Harfler eğri ve düzensiz ama okunuyor, elli beş yıldır karanlıkta okunmayı bekliyor.'],
    [N, '“LEMAN BURADA KALDI.”'],
    [N, 'Harflerin altında daha küçük, daha silik yedi çentik var: yedi gün. Üçüncü basamaktaki yüzlerce çentiğin ilk ataları; bu evde gün saymayı ilk öğrenen kız.'],
    [N, 'Nermin’in elinden kirkit düşüyor, taşın üstünde yuvarlanıp deliğin ağzında duruyor.'],
    [N, 'Kaldı; yaşadı mı demek, öldü mü? Elli beş yıl önce bir kızın duvara yazdığı üç kelime bu gece iki anlama birden geliyor: İsmail’in defteri birini söylüyor, bu duvar, bu su, bu soğuk öbürünü.'],
    [N, 'Kerem arkanda bir şey fısıldıyor, dua mı küfür mü anlamıyorsun. Telefonunun ışığı harflerin üstünde titreyip iniyor; okumak istemiyor, ama okudu.', 'tanik_cagirdi'],
    [N, 'Ve suyun üstünde, sahanlığın dibinde, fenerin ışığının ucunda küçük, kırmızı, yarı batmış bir şey yüzüyor. Bir kurdele.']],
    gelecek: 'Gelecek bölüm: Kilitli Oda. Kilitli kapının ardında elli beş yıllık bir oda var. Yabancı bir kez geç kaldı. İkinci kez kalmayacak.' }
} };
