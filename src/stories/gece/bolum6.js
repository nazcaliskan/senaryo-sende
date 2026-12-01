import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 6: "Sarnıç"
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
  f1: { set: 'bahce', bolum: 'Bölüm 6 · Sarnıç', mood: 'safak', on: ['salih'], delil: 'bahcivan_defteri', lines: [
    [N, 'Nermin’in ayağı bütün gece üçüncü basamağın üstünde kalmadı. Bir dakika sonra indi, geri çekildi. Ama sabah Salih kulübesinin kapısında, elinde kırk yıllık bir defterle seni bekliyor.'],
    [N, 'Defter kalın, yeşil bez kaplı, köşeleri yosun gibi yumuşamış. Kapağında solmuş bir yazı: Bahçe. İsmail.'],
    ['salih', 'Babamın sandığında. Kırk yıldır açmadım o sandığı. Dün gece açtım. Kalbim izin verdi. Belki de son kez verdi.'],
    [N, 'Salih’in elleri titriyor. Defteri sana uzatıyor ama bırakmıyor. Bir sayfayı açık tutuyor. Parmağı bir tarihin üstünde.'],
    [N, 'Sayfalar düzenli. Her gün bir satır. “Gül budandı.” “Erik aşılandı.” “Lodos. Kayık çekildi.” Bir bahçenin kırk yılı, bir adamın kısa, sakin el yazısıyla.'],
    [N, 'Sonra on dört kasım bin dokuz yüz yetmiş bir. El yazısı değişiyor. Satır eğri. Kalem bastırılmış.'],
    [N, '“Gece. Küçük hanım yok. Necdet Bey iskeleden düştü diyor. Yalan. Havuzun kapağı kilitli. Anahtar Necdet Bey’de.”'],
    [N, 'Ertesi gün: “Deniz taranıyor. Ben havuzun başında oturdum. Aşağıdan ses geldi. Yirmi bir vuruş. Küçük hanım tezgâhı oraya taşıtmıştı geçen yaz, serin diye. Dokuyor. Kendini dokuyor.”'],
    [N, 'Bir hafta boyunca her gün tek satır. “Yemek indiremiyorum.” “Izgaradan ekmek attım.” “Necdet Bey kâğıt istiyor. İmza. Küçük hanım vermiyor.”'],
    [N, 'Ve yirmi bir kasım: “Yedinci gece. Kapağın menteşesini söktüm. Çıkardım. Kayıkla Çengelköy’e. Rıza’nın evine. Kimse bilmeyecek. Ben de unutacağım. Unutamazsam yazmayacağım.”'],
    [N, 'O günden sonra defterde bir ay hiçbir şey yok. Sonra yine: “Gül budandı.”'],
    [N, 'Defterin arka kapağının içine bir şey daha sıkıştırılmış. İnce bir kâğıt, bir kroki. Bahçe, havuz, havuzun altında bir kubbe, kubbenin bir köşesinde küçük bir kare. Karenin içinde bir L. Kurşun kalemle, titrek bir elle.'],
    [N, 'Kutudaki not geliyor aklına. İsmail, gidiyorum. Senet sarnıçta. Kızlara basamağı öğret. Bir kâğıdın iki yüzü. Elli beş yıl arayla, bir basamağın altında ve bir sandığın dibinde.', 'notu_saliha'],
    [N, 'Cebindeki not. Kimseye göstermediğin. Şimdi bu deftere yan yana koysan, iki parça birbirine geçer. Bir kapının iki kanadı gibi.', 'notu_sakladi'],
    [N, 'Rıza. Feride’nin babasının adı. Balıkçı Rıza. Çengelköy.']],
    ipucu: 'Bu defter bir adamın kırk yıl sakladığı tek gece. Sen okursan bilgi, Salih okursa bir baba, fotoğraflarsan bir belge kazanırsın.',
    choices: [
      { t: 'Defteri al, o haftanın her satırını tek tek oku.', to: 'f1a', set: 'defteri_okudu', guven: { iz: +1 } },
      { t: '“Sen oku Salih Usta. Babanın sesiyle.”', to: 'f1a', set: 'salih_okudu', guven: { salih: +1 } },
      { t: 'Sayfaları telefonla tek tek fotoğrafla. Bir avukata lazım olacak.', to: 'f1a', set: 'defteri_cekti' }] },

  f1a: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Satır satır okuyorsun. Her satırda bir gün. Bir kızın yedi günü, bir bahçıvanın elinden. Yedinci günün altında, sayfanın kenarında, çok küçük, sonradan eklenmiş bir not var: “Anahtarı küçük hanıma verdim. Bir gün dönerse.”', 'defteri_okudu'],
    [N, 'Anahtar. Feride’nin annesinin dikiş kutusundaki yonca başlı anahtar. L çizikli. İsmail vermiş, Leman saklamış, kızına bırakmış. Açma. Ama atma da.', 'defteri_okudu'],
    [N, 'Salih defteri açıyor. Okumaya başlıyor. Sesi kalın, yavaş. Babasının cümlelerini babasının sesine benzetmeye çalışmıyor; ama benziyor.', 'salih_okudu'],
    [N, '“Kendini dokuyor” cümlesinde duruyor. Bir daha okuyor. Üçüncüde sesi kırılıyor. Defteri dizinin üstüne bırakıp elinin sırtıyla gözlerini siliyor.', 'salih_okudu'],
    ['salih', 'Babam bunu yaşadı, sonra beni bu bahçeye bıraktı. Ben de aynısını yaşadım. Bir kız, bir mahzen, bir tepsi. Babamın yaşadığını bilseydim belki bu kadar yalnız olmazdım. Belki daha yalnız olurdum.', 'salih_okudu'],
    [N, 'Telefonun flaşı sabah ışığında sönük kalıyor. Her sayfayı iki kez çekiyorsun. Kenar notlarını, mürekkep lekelerini, sayfanın arasına sıkışmış kurumuş bir gül yaprağını.', 'defteri_cekti'],
    ['salih', 'Fotoğraf mı? Babamın defteri telefonda. Garip. Ama iyi. Benim ömrüm yetmezse o fotoğraflar yeter.', 'defteri_cekti'],
    [N, 'Feride’ye annesinin adını söylemiştin. Şimdi bu defter, o cümlenin altına bir imza atıyor. Rıza’nın evi. Çengelköy.', 'feride_soyledi'],
    [N, 'Feride dün gece kendi söyledi annesinin adını. Bu defter, onun sesli söylediği o adın yanında sessizce duruyor.', 'feride_bekledi'],
    [N, 'Salih defteri kapatıyor. Kapağın üstüne avucunu koyuyor. Sonra havuza bakıyor. Gözleri kısılıyor.'],
    ['salih', 'Havuzun kapağı. Babam menteşesini sökmüş. Sonra kapatmış, demirle, harçla. Kimse açmasın diye. Ben elli yıldır üstünden geçiyorum.'],
    [N, 'Bahçenin üstünde martılar dönüyor. Gül ağacının tek goncası hâlâ kapalı. Salih bir dalını eğip goncaya bakıyor, sonra bırakıyor. Dal sallanıyor, gonca açılmıyor. Bekleyen gül, demişti Feride’nin annesi.'],
    [N, 'Bahçe kapısında bir motor sesi. Bir değil, iki. Bir kamyonet, bir de küçük beyaz bir araba. Arka camında yelken çıkartması.']],
    next: 'f2' },

  f2: { set: 'bahce', bolum: 'Sabah, saat 09.30', mood: 'gergin', on: ['orhan', 'salih'], lines: [
    [N, 'Orhan önde, iki işçi arkada. İşçilerden biri omzunda bir kırıcı taşıyor, öbürü bir kompresörü bahçe yolunda tekerlekleri üstünde sürüklüyor. Çakıllar inliyor.'],
    ['orhan', 'Günaydın! Erken geldik, kusura bakmayın. Temel etüdü. Havuzun altını görmemiz lazım. Tayfun Bey’in yazılı talimatı var, işte.'],
    [N, 'Bir kâğıt uzatıyor. Tayfun’un imzası. Altında “Teslimden önce zemin araştırması yapılacaktır” yazıyor. Kâğıdın köşesinde mavi bir parmak izi.'],
    [N, 'Orhan’ın ayakkabıları bu sabah başka. Kahverengi, deri, bağcıklı. Lacivert güverte ayakkabıları yok. Paçalarında kurumuş çamur var ama.', 'ayakkabiyi_sordu'],
    [N, 'Dün iskele meydanında Tayfun’un onun göğsüne iki kez vurduğu el. Bu kâğıt o elin imzası.', 'ikisini_cekti'],
    [N, 'Dün akşam Tayfun ona kahve içtiklerini söylemişti. Mimarlar meraklıdır, demişti. Bu sabah bir kırıcıyla gelen merak.', 'ikisine_selam'],
    [N, 'Salih yerinden kalkıyor. Defteri sana bırakıyor. Yavaşça, bir eli göğsünde, havuzun ortasına yürüyor. Izgaranın tam üstüne çıkıyor. Ayakları demirin üstünde.'],
    ['salih', 'Bu bahçede kırk yıl babam, otuz yıl ben toprak kazdım. Bu havuzu kimse kazmadı. Kimse kazmayacak.'],
    ['orhan', 'Salih Usta, rica ederim. İki saat. Ölçüp kapatacağız. Bir taşınıza zarar gelmez.'],
    ['salih', 'Taşlarımı biliyorum. Altını da biliyorum. Sen de biliyorsun, mimar. Bilmesen bu kadar acele etmezdin.'],
    [N, 'İşçilerden biri, yaşlı olanı, kırıcıyı yere bırakıyor. Salih’e bakıyor, sonra Orhan’a. Bu işi sevmediği belli. Bir ihtiyarın üstünde durduğu toprağı kırmak, onun bildiği işlerden değil.'],
    [N, 'Orhan’ın yüzündeki gülümseme bir saniye kayıyor. Sonra geri geliyor. İşçilerden birine bir işaret yapıyor. Kırıcının kablosu kompresöre takılıyor. Motor öksürüp çalışıyor.'],
    [N, 'Salih kımıldamıyor. Kompresörün gürültüsü bahçeyi dolduruyor. Feride’nin penceresi açılıyor. Kerem’in arabası yokuşun başında duruyor; o da duymuş.'],
    [N, 'Sonra Salih’in yüzü değişiyor. Önce sararıyor, sonra griye dönüyor. Eli göğsünden kayıyor, sol koluna. Dizleri yavaşça bükülüyor.'],
    [N, 'Izgaranın üstüne çöküyor. Sırtı havuzun taş kenarına dayalı. Ağzı açık, nefes almaya çalışıyor. Şapkası yuvarlanıp yaprakların arasına düşüyor.'],
    ['orhan', 'Kapatın şunu! Kapatın!'],
    [N, 'Kompresör susuyor. Bahçede bir anda o kadar büyük bir sessizlik oluyor ki Salih’in hırıltılı nefesini duyabiliyorsun.']],
    ipucu: 'Herkes Salih’e koşuyor. Sen de koşacaksın. Ama birinin de bu havuzun başında kalması lazım. Kimin nerede olacağına sen karar ver.',
    choices: [
      { t: 'Ambulansı ara, Salih’le birlikte hastaneye git.', to: 'f2a', set: 'salihle_gitti', guven: { salih: +1 } },
      { t: 'Feride’yi Salih’in yanına gönder. Sen kal, havuzu Orhan’dan koru.', to: 'f2a', set: 'orhani_durdurdu', guven: { sir: +1 } },
      { t: 'Feride’ye bağır: “Sen git onunla!” Sonra Kerem’i ara.', to: 'f2a', set: 'feride_hastane', guven: { feride: +1 } }] },

  f2a: { set: 'bahce', mood: 'gergin', on: ['orhan', 'feride'], lines: [
    [N, 'Ambulans on iki dakikada geliyor. On iki dakika boyunca Salih’in elini tutuyorsun. Eli soğuk, kocaman, nasırlı. Parmakları bir ara elini sıkıyor. Konuşamıyor ama sıkıyor.', 'salihle_gitti'],
    [N, 'Sedyeye kaldırırlarken Salih gözlerini açıyor. Havuza bakıyor, sonra Orhan’a, sonra sana. Dudakları kıpırdıyor. Tepsi, diyor. Ses çıkmıyor. Tepsi.', 'salihle_gitti'],
    [N, 'Ambulansın arka kapısı kapanırken Orhan’ın işçilerine bir şey dediğini görüyorsun. İşçiler kompresörü kamyonete yüklüyor. Bugünlük. Bugünlük vazgeçtiler.', 'salihle_gitti'],
    [N, 'Feride ambulansa biniyor. Salih’in şapkasını yerden alıp göğsüne bastırıyor. Kapı kapanırken sana bakıyor. Kal, diyor gözleri. Kal ve koru.', 'orhani_durdurdu'],
    [N, 'Ambulans gidince havuzun ortasına, Salih’in yerine, sen çıkıyorsun. Izgaranın üstüne. Orhan kırıcının sapını tutmuş, sana bakıyor.', 'orhani_durdurdu'],
    ['orhan', 'Bu kadar inat neden? Bir havuz. Bir delik. Bir ölçü. Siz bekçisiniz. Size ne?', 'orhani_durdurdu'],
    [N, 'Ona Salih’in sözünü söylüyorsun: bilmesen bu kadar acele etmezdin. Orhan bir an susuyor. Sonra kırıcıyı bırakıyor. İşçilerine bir işaret. Kamyonet gidiyor. Orhan en son gidiyor; giderken havuzun kenarına bir şey bırakıyor. Kurşun kalemini. Unutmuş. Ya da bırakmış.', 'orhani_durdurdu'],
    [N, 'Kalemin ucunda kurşun değil, mavi bir toz var. Bir marangoz tebeşiri gibi. Kalemle tebeşiri aynı cepte taşıyan biri.', 'orhani_durdurdu'],
    [N, 'Feride koşarak geliyor. Saçları dağınık, terlikleri ayağında. Salih’in başını kucağına alıyor. Sen ona bağırıyorsun; o da başını sallıyor, ambulansla gidecek.', 'feride_hastane'],
    [N, 'Kerem’i arıyorsun. Kerem ikinci çalışta açıyor. Sesini duyunca hiçbir şey sormuyor. “Geliyorum” diyor. On dakika sonra yokuştan arabasıyla iniyor, ambulansın arkasına takılıyor.', 'feride_hastane'],
    [N, 'Orhan’la işçiler kamyonetin yanında. Orhan telefonda konuşuyor, sırtı sana dönük. “Olmadı” diyor. “Bir şey oldu. Yaşlı adam. Hayır. Hayır, hiçbir şey açılmadı.” Kapatıyor.', 'feride_hastane'],
    [N, 'Bahçe boşalıyor. Kuru havuzun ızgarasının üstünde Salih’in şapkası duruyor. Yaprakların arasında, tersine dönmüş, bir kuş yuvası gibi.', '!orhani_durdurdu']],
    next: 'f2b' },

  f2b: { set: 'bahce', bolum: 'Öğle', on: ['nermin'], lines: [
    [N, 'Hastaneye gitmeden önce kayıkhaneye uğruyorsun. Nermin orada. Demir kapının hemen içinde, gölgenin sınırında, sırtı taşa yapışmış.'],
    [N, 'Her şeyi duymuş. Kompresörü, bağırışları, ambulansın sirenini. Görememiş. Kapının aralığından bahçeye bakmak için bir adım atması gerekirdi. Güneş vardı. Atamamış.'],
    ['nermin', 'Ölmedi. Yüzünden okuyorum. Ölseydi yüzün başka olurdu. Söyle yine de. Sesli söyle.'],
    [N, 'Söylüyorsun. Ölmedi. Hastanede. Bir uyarı. Nermin gözlerini kapatıyor. Dudakları kıpırdıyor. Bir şey sayıyor. Yirmi bire kadar mı, daha fazlasına mı, bilmiyorsun.'],
    ['nermin', 'Otuz yıl. Bir kere hasta olmadı. Bir kere grip bile. Ben hasta oldum, o tepsiye ıhlamur koydu, sonra kendisi de içti ki ben yalnız içmeyeyim. Hasta olmadı ama. Bir kere.'],
    ['nermin', 'Ben yüzünden. Otuz yıl her sabah o merdiveni. Dizleri. Kalbi. Benim bir haftam onun ömrünü yedi.'],
    [N, 'Ona bir şey söylemek istiyorsun. Ağzını açıyorsun. Nermin elini kaldırıyor. Söyleme, diyor eli. Teselliyi otuz yıldır kendine söylüyorum, bir de senden duymayayım.'],
    [N, 'Kayıkhanenin içinde, rıhtımın kenarında, dün gece yabancının bıraktığı kesik halat hâlâ sallanıyor. Nermin ona bakıyor.'],
    ['nermin', 'Bu adam Salih’in kalbini durdurmaya geldi. Bilmeden. Ya da bilerek. Fark etmez. Ben bir hafta dedim. O adamın bir haftası benimkinden kısa olacak. Söz.'],
    [N, 'Nermin bileğindeki kırmızı ipliğe dokunuyor. Sonra gölgenin içinde, kayıkhanenin dibine doğru yürüyor. Arkasından bakarken onun ilk kez öfkeyle yürüdüğünü görüyorsun. Adımları yere sertçe değiyor. İz bırakmaktan korkmuyor.']],
    next: 'f3' },

  f3: { set: 'hastane', bolum: 'Öğleden sonra', mood: 'hastane', on: ['salih'], lines: [
    [N, 'Kerem’i aramıştın. Kerem ambulansın arkasından gelmiş, otoparka arabayı yamuk bırakmış, şimdi koridorda bir makineden çay almaya çalışıyor. Makine bozuk. Kerem makineye bir şey anlatıyor; ikna etmeye çalışır gibi.', 'feride_hastane'],
    [N, 'Hastane koridoru dezenfektan ve soğumuş çay kokuyor. Yeşil sandalyeler, bir televizyon, sesi kısık bir haber bülteni. Bir haftadır yalının sesinden başka ses duymayan kulakların burada sağırlaşıyor.'],
    [N, 'Bir çocuk koridorun ucunda bir oyuncak arabayı duvara çarptırıp duruyor. Tak. Tak. Saymaya başladığını fark edip kendine kızıyorsun.'],
    [N, 'Doktor genç, yorgun, cümlelerini kısa tutuyor. Kriz değil, diyor. Bir uyarı. Kalp yoruldu. Dinlenmesi lazım. Merdiven yok. Heyecan yok. Kimse ona üzücü bir şey söylemesin.'],
    [N, 'Merdiven yok. Bunu söylerken doktor neden güldüğünü anlamıyor; sen gülmüyorsun ama yüzünde bir şey kıpırdıyor.'],
    [N, 'Salih yatakta, iki yastığa yaslanmış. Burnunda ince bir hortum, kolunda serum. Şapkası yok. Beyaz saçları yastığın üstünde dağılmış. Bir anda on yaş küçülmüş gibi. Ya da yirmi yaş büyümüş.', 'salihle_gitti'],
    [N, 'Salih yatakta, iki yastığa yaslanmış. Feride yanındaki sandalyede, Salih’in şapkasını dizinde tutuyor. Seni görünce kalkıyor, sana yer veriyor, ama odadan çıkmıyor.', '!salihle_gitti'],
    ['salih', 'Geldin. Bahçe nasıl? Havuz?'],
    [N, 'Havuzun kapalı olduğunu söylüyorsun. Salih gözlerini kapatıyor. Bir nefes. Yüzüne biraz renk geliyor.'],
    ['salih', 'Yarın sabah tepsiyi sen indir. Mercimek. Ekmek. Lokum. Bir de kâğıt. Ne yazacağını sen bil. Ama havayı yaz. Mutlaka havayı yaz. Otuz yıldır bir sabah bile aksatmadım.'],
    ['salih', 'Bir de... üçüncüye basma. Ben yokken o basamak senin. Benim yerime atlayacaksın. Dizlerin iyi mi? İyi. Benimkiler kırk yaşında bitti.'],
    [N, 'Salih’e çay koymuştun ilk sabah. Bugün hastanenin plastik bardağında bir çay ona uzatıyorsun. Hemşire bakmıyorken. Salih bıyığının altında gülümsüyor.', 'cay_koydu'],
    [N, 'Bir zamanlar ona anlat demiştin, itiraf et değil. Bu sabah yatağında, elinde serumla, anlatmaya hazır bir adamın yüzüyle bakıyor sana.', 'salihe_guvendi'],
    [N, 'Mektubu ona geri vermiştin. Salih şimdi yorganın altından o mektubu çıkarıyor. Hastaneye bile getirmiş. Göğsünün üstünde, yorganın üstünde tutuyor.', 'mektubu_verdi']],
    ipucu: 'Salih yorgun ve kalbi kırılmaya hazır. Ona ne söylersen, bu yatakta düşünecek; ne sorarsan, son gücüyle cevaplayacak.',
    choices: [
      { t: 'Söz ver: “Her sabah. Havayı yazacağım. Üçüncüye basmayacağım.”', to: 'f3a', set: 'tepsi_sozu', guven: { salih: +1 } },
      { t: 'Sor: “Baban Leman’ı nasıl çıkardı? Her şeyi anlat.”', to: 'f3a', set: 'ismaili_sordu', guven: { iz: +1 } },
      { t: 'Söyle: “Feride’nin annesi Leman’dı. Babanın kurtardığı kız.”', to: 'f3a', set: 'saliha_feride', guven: { feride: +1 } }] },

  f3a: { set: 'hastane', mood: 'hastane', on: ['salih'], lines: [
    [N, 'Salih elini uzatıyor. Elini tutuyorsun. Sıkıyor. Bu sefer güçlü. Doktorun yasakladığı heyecan elinde, parmaklarında.', 'tepsi_sozu'],
    ['salih', 'Söz. Bu evde sözünü tutanlara bir şey olmaz. Babam söylerdi, ben söylerim. Sen de söyleyeceksin bir gün. Birine.', 'tepsi_sozu'],
    ['salih', 'Babam? Çok az anlattı. Bir kere, ölmeden bir yıl önce, rakı içtik. Hayatında bir kere içti. Dedi ki: “Yedi gece ızgaranın başında oturdum. Yedinci gece cesaretim geldi.”', 'ismaili_sordu'],
    ['salih', 'Necdet Bey her gece sarnıca inermiş. Anahtar ondaymış. Kâğıt götürürmüş. Kız imzalamazmış. Kız dokurmuş. Babam derdi ki, “Kız halı dokumuyordu, oğlum, zaman dokuyordu. Necdet Bey’den uzun yaşamak için.”', 'ismaili_sordu'],
    ['salih', 'Yedinci gece Necdet Bey Ankara’ya gitmiş. Bir işi varmış. Babam menteşeyi bir eğeyle bütün gece kesmiş. Sabaha karşı kızı kayığa bindirmiş. Kız kayıkta bir şey söylemiş. Babam onu hiç unutmamış.', 'ismaili_sordu'],
    ['salih', 'Ne söylemiş? “Bir gün bu eve bir kız daha kapanırsa, ona sen yardım et İsmail. Sen yoksan oğlun.” Ben o zaman doğmamıştım bile.', 'ismaili_sordu'],
    [N, 'Salih’in gözleri bir anda kocaman açılıyor. Monitördeki sayılar yükseliyor. Bir, iki, üç saniye. Sonra yavaşça düşüyor.', 'saliha_feride'],
    ['salih', 'Feride Hanım. Leman’ın kızı. Babamın her bayram gül bıraktığı kapı. Ben otuz yıl o kapının önünden geçtim. Bir kere başımı kaldırıp bakmadım.', 'saliha_feride'],
    [N, 'Feride kapının yanında duruyor. Salih ona bakıyor. Uzun uzun. Bir şeyi tanır gibi. Sonra elini kaldırıp onu yanına çağırıyor.', 'saliha_feride'],
    ['salih', 'Annenin burnu. Gülerken kırışan. Babamın defterinde bir yerde yazıyor, “küçük hanım gülünce burnu kırışır”. Ben okudum, sana bakmadım. Kör müymüşüm?', 'saliha_feride'],
    [N, 'Pencerenin dışında hastanenin otoparkı, otoparkın ötesinde bir dilim Boğaz. Salih başını çevirip o dilime bakıyor. Yalının bu taraftan görünmediğini biliyor. Yine de bakıyor.'],
    [N, 'Hemşire kapıyı tıklatıyor. Ziyaret saati bitiyor demek için değil. Bir ziyaretçi daha var, diyor. Elinde çiçek. Kibar bir bey.']],
    next: 'f4' },

  f4: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Tayfun kapıda. Deve tüyü palto, elinde beyaz bir buket. Krizantem. Kasımda hastaneye krizantem getiren biri.'],
    ['tayfun', 'Salih Usta. Geçmiş olsun. Orhan Bey haber verdi, çok üzüldüm. Bir haftadır bu evle uğraşıyorsunuz, kalbiniz yorulmuş. Biraz dinlenin.'],
    [N, 'Buketi yatağın ayak ucuna bırakıyor. Kendi eliyle. Hemşireye vermiyor. Salih’in monitörüne bakıyor. Sayılara. Bir mühendisin bir makineye bakışı.'],
    [N, 'Salih konuşmuyor. Gözleri Tayfun’un yüzünde değil, ellerinde. Tayfun’un palto kolunun ağzında, kaşmirin üstünde, ince bir mavi toz. Bir el sıkışmadan kalmış, silinmemiş.'],
    ['tayfun', 'Babam derdi ki bahçıvanlar fazla şey bilir. Toprağı kazarlar, ne bulduklarını kimseye söylemezler. Babam bunu bir iltifat olarak söylerdi. Sanırım.'],
    [N, 'Salih’in eli yorganın üstünde yumruk oluyor. Monitördeki çizgi bir kez sıçrıyor.'],
    ['tayfun', 'On beşinde noter yalıda. Sonra her şey bitecek. Salih Usta da emekli olur, köyüne gider. Denize bakan bir ev, hiç merdiveni yok. Öyle anlatıyormuş herkese, değil mi?'],
    [N, 'Salih’in köyünü, merdivensiz evini bilen kimse yok bu odada. Nermin ve sen. Bir de ilk hafta Kerem’in arabada dinlediği bir hikâye.'],
    [N, 'Tayfun çakmağını çıkarıyor. Hastanede, bir kalp hastasının başında. Açıyor, kapatıyor. Tık. Hemşire kapıdan kaşlarını çatınca gülümseyip cebine koyuyor.'],
    [N, 'Mahzen kapısının anahtarının bir tanesi Tayfun’da. Bir tanesi sende. Çilingir üçüncüsünü yedek diye cebine atmıştı. Kimin cebinde şimdi o yedek?', 'tayfun_anahtar'],
    [N, 'Mahzene kilit takılmasını sen istememiştin. Tayfun bunu unutmamış. Sana bakarken gözlerinde küçük bir hesap var; açık bırakılan bir kapının hesabı.', 'kilide_hayir'],
    ['tayfun', 'Siz de iyi dinlenin, bekçi. Bu hafta hepimiz çok yorulduk. Bazılarımız gece bile çalıştı.'],
    [N, 'Gece bile. Bu iki kelimeyi kimseye bakmadan, perdeye bakarak söylüyor.'],
    [N, 'Kerem’e yabancının izini anlatmıştın. Kerem’in telefonu o sabah arabada titremişti. Tayfun bu cümleyi kimden duydu?', 'kereme_iz']],
    ipucu: 'Tayfun bir şey biliyor ve bunu sana göstermekten çekinmiyor. Ona elindekini göstermek de bir hamle, susmak da.',
    choices: [
      { t: 'Söyle: “İsmail’in defterini bulduk. Bin dokuz yüz yetmiş bir. Babanız.”', to: 'f4a', set: 'tayfuna_defter' },
      { t: 'Sus. Kolundaki mavi tozu, ellerini, ayakkabılarını izle.', to: 'f4a', set: 'tayfuna_sus', guven: { sir: +1 } },
      { t: 'Kapıyı aç: “Salih Usta’nın dinlenmesi lazım. Lütfen.”', to: 'f4a', set: 'tayfunu_kovdu', guven: { salih: +1 } }] },

  f4a: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Tayfun’un yüzü kımıldamıyor. Ama çakmağı tutan eli cebinin içinde kaskatı. Bir saniye. İki.', 'tayfuna_defter'],
    ['tayfun', 'Bir bahçıvanın defteri. Gül budandı, erik aşılandı. Ne romantik. Babam yetmiş birde Ankara’daydı, biliyor musunuz? Hiç inmezdi o havuza. Kimse inmezdi.', 'tayfuna_defter'],
    [N, 'Ankara. İsmail’in defterinde, yedinci gece: Necdet Bey Ankara’ya gitmiş. Tayfun o geceyi biliyor. Hangi geceyi sorduğunu bilmeden biliyor.', 'tayfuna_defter'],
    [N, 'Tayfun kapıya yürüyor. Eşikte duruyor. Sana dönüyor. Gülümsemesi yok artık. İlk kez.', 'tayfuna_defter'],
    ['tayfun', 'Defterler yanar, bekçi. Eski kâğıt çabuk tutuşur. Dikkat edin. O yalının tesisatı çok eski.', 'tayfuna_defter'],
    [N, 'Hiçbir şey söylemiyorsun. Tayfun’un ayakkabılarına bakıyorsun. Siyah, parlak, ince tabanlı. Bunlar bir merdiveni ezbere inen ayakkabılar değil. Bu adam karanlıkta yürümez. Yürütür.', 'tayfuna_sus'],
    [N, 'Kolunun ağzındaki mavi tozu bir kez daha görüyorsun. Tayfun elini kaldırıp Salih’in yorganını düzeltiyor; toz yorgana geçiyor. İnce, mavi bir çizgi. Bir imza gibi.', 'tayfuna_sus'],
    [N, 'Orhan’ın kartvizitindeki leke. Hamdi’nin attığı karttaki leke. Şimdi Tayfun’un kolunda. Bir el sıkışmanın izi. Alıcının mimarı ile satıcı aynı tozu taşıyor.', 'tayfuna_sus'],
    [N, 'Kapıyı açıp eşikte duruyorsun. Tayfun bir an bakıyor. Sonra gülümsüyor, buketi düzeltiyor, paltosunun önünü ilikliyor.', 'tayfunu_kovdu'],
    ['tayfun', 'Haklısınız. Hasta dinlenmeli. Ben zaten çıkıyordum.', 'tayfunu_kovdu'],
    [N, 'Kapı kapanınca Salih derin bir nefes veriyor. Monitördeki sayılar yavaş yavaş iniyor. Elini kaldırıp sana bir işaret yapıyor: başparmak, yukarı. Otuz yıldır kimseye yapmadığı bir işaret belli ki; parmağı titriyor.', 'tayfunu_kovdu'],
    [N, 'Tayfun gidince Salih buketi işaret ediyor. Atın, diyor gözleri. Feride buketi alıp koridordaki çöp kutusuna götürüyor. Krizantemlerin arasından küçük bir kart düşüyor. Üstünde yazı yok. Yalnızca mavi bir parmak izi.']],
    next: 'f5' },

  f5: { set: 'hastane', mood: 'hastane', on: ['kerem'], lines: [
    [N, 'Koridorda Kerem. Elinde iki karton bardak çay, kolunun altında bir yastık. Hastanenin yastıkları sertmiş, evden getirmiş.'],
    ['kerem', 'Merdivende Tayfun Bey’le karşılaştım. Beni görünce gülümsedi. Hiç böyle gülümsememişti. Bana “Aferin” dedi. Neye aferin, bilmiyorum.'],
    [N, 'Kerem bir haftada üç kez ceketini değiştirmiş gibi. Bu akşam üstünde ilk günkü bir beden büyük ceket. Kolları ellerinin yarısını örtüyor. Bir çocuğun babasının ceketini giymesi gibi.'],
    [N, 'Kerem’in yüzü asılıyor. Aferini sevmemiş. Bir aferinin kaç anlama gelebileceğini bilen bir yüz.'],
    ['kerem', 'Bir de... Tayfun Bey’in avukatı mahkemeye başvurmuş. Şerhi kaldırmak için. Duruşma on üç kasımda. Yani üç gün sonra. Bir yargıç “aslı yok” derse şerh kalkar, on beşinde imza.'],
    ['kerem', 'Sözleşmeni getirmiştim, hatırlıyor musun? Bekçilik. Bir maddesi var: “Bekçi taşınmazın aleyhine sonuç doğuracak bir durumu emlakçıya bildirir.” Ben de şimdi bildiriyorum: bu satışın aleyhine çok şey var.', 'kerem_sozlesme'],
    [N, 'Pencerenin önünde duruyorsunuz. Aşağıda otopark, ilerde Boğaz’ın bir parçası. Kerem çayını içmiyor; bardağı avuçlarında çeviriyor.'],
    ['kerem', 'Orhan Bey’i tanıyor musun? Ben tanımıyorum. Alıcının mimarı diye geldi, ama alıcının temsilcisi onu hiç anmıyor. Garip değil mi? Ben de garip olan her şeyi bir dosyaya koyarım. Dosyam kalınlaşıyor.'],
    [N, 'Kapının önünde konuşmuştunuz bir gece. Kerem kıskançlığını söylemişti. Bu akşam yüzünde kıskançlık yok. Bir şeyi düzeltmek isteyen birinin yüzü var.', 'kerem_disarida']],
    ipucu: 'Kerem bir şey yapmak istiyor. Ona bir iş verirsen bir ortak, bir nöbet verirsen bir dost kazanırsın; onu dinlenmeye gönderirsen, kendi başına ne yapacağını bilmezsin.',
    choices: [
      { t: '“Teras Mimarlık’ı araştır. Kimin şirketi, kimin ortağı.”', to: 'f5a', set: 'kerem_arastir', guven: { kerem: +1 } },
      { t: '“Bu gece Salih’in yanında sen kal. Ben yalıya döneyim.”', to: 'f5a', set: 'kerem_nobet', guven: { salih: +1 } },
      { t: '“Eve git, dinlen. Yarın konuşuruz.”', to: 'f5a', set: 'kerem_eve' }] },

  f5a: { set: 'hastane', mood: 'hastane', on: ['kerem'], lines: [
    ['kerem', 'Teras. Kartviziti bende de var. Ticaret sicilini çekerim. Bir avukat arkadaşım var, Zeynep. Okuldan. Bana bir iyilik borçlu. Yani ben ona borçluyum ama o bunu bilmiyor.', 'kerem_arastir'],
    [N, 'Kerem ilk kez bir işe bu kadar hızlı sarılıyor. Telefonunu çıkarıp not alıyor. Parmakları ekranın üstünde uçuyor. Yüzünde bir şey yanıyor; bir emlakçının değil, bir dedektifin yüzü.', 'kerem_arastir'],
    ['kerem', 'Ben mi? Gece? Hastanede? Tamam. Olur. Karanlıktan korkarım ama hastaneler hiç kararmaz. En aydınlık yerler. Burada korkmam.', 'kerem_nobet'],
    [N, 'Kerem yastığı Salih’in odasına götürüyor. Salih uyanık. Kerem’e bakıyor. Kerem yastığı başının altına yerleştirirken Salih bir şey mırıldanıyor. Kerem kızarıyor. Ne dediğini sana söylemiyor.', 'kerem_nobet'],
    [N, 'Kerem başını sallıyor. Yastığı Feride’ye veriyor. Çayını içmeden bırakıyor. Asansöre yürürken bir kez dönüp bakıyor. El sallamıyor. Bakıyor yalnızca.', 'kerem_eve'],
    [N, 'Asansörün kapısı kapanmadan önce Kerem’in telefonu çalıyor. Ekrana bakıyor, yüzü değişiyor. Açmıyor. Kapı kapanıyor.', 'kerem_eve'],
    [N, 'Akşam iniyor. Hastanenin önünden taksiye biniyorsun. Taksi yalının yokuşunu çıkarken güneş batmış, bahçe karanlık. Kulübenin ışığı yanmıyor. Otuz yılda ilk kez.'],
    [N, 'Mahzende biri bekliyor. Bugün tepsisi inmedi. Bugün kimse ona havayı yazmadı.']],
    next: 'f5b' },

  f5b: { set: 'hastane', bolum: 'Hastane bahçesi', mood: 'gece', on: ['feride'], lines: [
    [N, 'Taksiye binmeden önce Feride kolundan tutuyor. Hastanenin bahçesinde, bir ıhlamur ağacının altında, demir bir bank. Oturuyorsunuz. Bank soğuk, ağacın yaprakları çoktan dökülmüş.'],
    ['feride', 'Bir dakika. Yalnızca bir dakika. Yukarıda konuşamadım. Salih Usta’nın yanında ağlamak istemedim. Doktor heyecan yok dedi.'],
    [N, 'Ağlamıyor. Ellerini dizlerinin arasına sıkıştırmış. Nefesi buhar olup çıkıyor. Bir süre yalnızca nefesini izliyorsun.'],
    ['feride', 'Annem bir bahçıvanın kayığıyla kaçmış. On yedi yaşında. Bir sarnıçtan. Sonra yan eve gelip oturmuş ve kırk yıl bir şey söylememiş. Bana bile. En çok bana.'],
    ['feride', 'Ben ona hep kızardım, biliyor musun? Neden hiç bir yere gitmiyoruz, neden dedem yok, neden bayramlar bu kadar sessiz. O da hep susardı. Şimdi o susmaların hepsi bir cümle oluyor. Kulağımda.'],
    [N, 'Annesinin adını ona sen söylemiştin, bir akşam, bir çırpıda. Feride şimdi omzunu omzuna dayıyor. Kızgınlık geçmiş. Geriye yorgunluk kalmış, bir de sana yaslanma isteği.', 'feride_soyledi'],
    [N, 'Kutuları birlikte açmıştınız. Şimdi Feride senin elini, o gece fotoğrafları tutan elini, iki elinin arasına alıyor. Isıtır gibi.', 'birlikte_aradi'],
    [N, 'O adı ilk kez kendi ağzından söylemişti, sen bekledin diye. Şimdi bir şey daha söylemek istiyor. Yine bekliyorsun. Bekleyişin ona iyi geliyor.', 'feride_bekledi'],
    ['feride', 'Bu hafta bitince ne yapacaksın? Bekçilik bitince. Bir yere gideceksin, değil mi? Başka bir evin başka bir mahzeni.'],
    [N, 'Cevap vermeni beklemiyor. Başını omzuna bırakıyor. Saçında hastane koridorunun kokusu, altında lavanta. Annesinin lavantası. Halasının.'],
    ['feride', 'Gitme demiyorum. Henüz. Bir hafta önce tanımıyordum seni. İnsan bir hafta tanıdığı birine gitme demez. Değil mi? Demez.'],
    [N, 'Ihlamurun dallarında bir kuş kıpırdıyor. Taksinin kornası çalıyor. Feride başını kaldırıyor, saçını düzeltiyor, kalkıyor. Elini uzatıyor; kalkmana yardım etmek için. Kalktıktan sonra da bırakmıyor.']],
    next: 'f6' },

  f6: { set: 'mahzen', bolum: 'Akşam', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Mutfakta tepsiyi hazırlıyorsun. Mercimek yok; bir kâse yoğurt, ekmek, iki zeytin. Lokum var, Salih’in dolabın arkasına sakladığı kutudan. Kenara bir dal lavanta. Salih’in yaptığı gibi.'],
    [N, 'Kâğıda havayı yazıyorsun. Büyük harflerle. Salih gibi yazmaya çalışıyorsun. Beceremiyorsun. Kendi harflerinle yazıyorsun: “Bugün açık. Akşam serin. Salih hastanede ama iyi.”'],
    [N, 'Mahzen kapısı. Birinci, ikinci, üçüncüyü atla. Tepsi elinde atlamak zor. Çorba değil ama yoğurt tasın kenarından taşıyor.'],
    [N, 'Yeni kilidi açıyorsun. Salih’in yokluğunda Tayfun’un kilidi seni karşılıyor. Anahtar kilitte dönerken ses çıkarıyor. Bu evdeki tek yağlanmamış şey.', 'tayfun_anahtar'],
    [N, 'Nermin kapının eşiğinde. Seni bekliyormuş. Tepsiye bakmıyor. Yüzüne bakıyor. Kâğıdı okuyor. Salih hastanede ama iyi.'],
    ['nermin', 'Ama iyi. Otuz yıldır her kâğıtta bir “ama” arardım. Salih hiç “ama” yazmazdı. Sen yazdın.'],
    [N, 'Kâğıdı göğsüne bastırıyor. Sonra tepsiyi alıp tezgâhın yanına bırakıyor. Dokunmuyor. Elleri titriyor.'],
    ['nermin', 'Kompresörü duydum. Sabah. Tezgâhın telleri titredi. Sonra sustu. Sonra ambulans. Ambulansın sesini otuz yılda üç kez duydum. Her seferinde birinin öldüğünü öğrendim.'],
    ['nermin', 'Gitmek istiyorum. Onu görmek. Bir hastaneye. Işık, insanlar, koridorlar. Gidemem. Biliyorum gidemem. Ama bir yolu olmalı. Otuz yıldır her şeyin bir yolunu buldum. Bunun da olmalı.'],
    [N, 'Bileğindeki söz düğümü. Senin bileğindeki. Nermin ikisine bakıyor. Bir hafta, demişti. Bugün üçüncü gün.', 'nermine_soz'],
    [N, 'Tepsinin kenarına iliştirdiğin lavantayı alıp kokluyor. Salih her sabah bunu yapardı, diyor. Ben de her sabah koklardım. Kokusundan onun bahçeden mi pazardan mı aldığını anlardım. Bu bahçeden. Gül ağacının dibinden.'],
    [N, 'Tezgâhın üstünde yarım halı. Merdivenin başındaki fenerli figür. Figürün yanına, son iki günde, iri bir gölge eklenmiş. Şapkalı. Bir bastona dayanmış.']],
    ipucu: 'Nermin Salih’e ulaşmak istiyor. Gece onu denize çıkarabilir, sesini getirebilir ya da onunla kalıp bekleyebilirsin.',
    choices: [
      { t: '“Kayıkla çıkalım. Hastaneyi denizden görürsün.”', to: 'f6a', set: 'nermin_kayik' },
      { t: 'Telefonu çıkar, Salih’i ara, Nermin’e uzat.', to: 'f6a', set: 'telefon_salih', guven: { salih: +1 } },
      { t: '“Bu gece seninle dokuyayım. Yirmi bir vuruşu bana da öğret.”', to: 'f6a', set: 'dokudu', guven: { iz: +1 } }] },

  f6a: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kayıkhanenin karanlığında küreklere bakıyor. Otuz yıldır yalnızca bu kıyıda, ışıkları sönük yalıların önünde dolaştı. Hiç burnu dönmedi. Hastane burnun ötesinde.', 'nermin_kayik'],
    [N, 'Nermin bir an hiçbir şey söylemiyor. Sonra hırkasını göğsünde topluyor. Dehlize yürüyor. Dönüp bakmıyor. Arkasından gelmeni biliyor.', 'nermin_kayik'],
    ['nermin', 'Salih her gece kayığı yağlar. Bilmezsin. Her gece. Benim için. Bu gece ben onun için kürek çekeceğim.', 'nermin_kayik'],
    [N, 'Telefon üç kez çalıyor. Dördüncüde Salih’in boğuk sesi. Telefonu Nermin’e uzatıyorsun. Nermin telefona bir yılana bakar gibi bakıyor. Sonra alıyor. Kulağına götürmüyor. Önünde tutuyor.', 'telefon_salih'],
    ['nermin', 'Salih? Benim. Evet. Yukarıda hava... Hayır. Sen söyle. Sen söyle bana havayı.', 'telefon_salih'],
    [N, 'Telefonun hoparlöründen Salih’in sesi geliyor. Hastane odasının sessizliğinde, bir makinenin bip seslerinin arasından. “Açık. Yıldız var. Yarın güneşli.” Nermin gözlerini kapatıyor.', 'telefon_salih'],
    [N, 'Otuz yıldır kâğıtla konuşan iki insan, ilk kez bir telefonla konuşuyor. Kimse bir şey söylemiyor bir süre. Hat açık. İki nefes.', 'telefon_salih'],
    [N, 'Nermin tezgâhın başına oturuyor. Yanındaki tabureyi gösteriyor. Kirkiti eline veriyor. Ağır, ahşap, ucu otuz yılın elleriyle parlamış.', 'dokudu'],
    ['nermin', 'Bir düğüm. Bir daha. Sıra bitince kirkiti al. Yirmi bir. Ama sayma. Say ama sayma. Nefes gibi. Eşit. Annem derdi ki acele eden halının deseni kayar.', 'dokudu'],
    [N, 'İlk vuruşun aceleci. İkincisi daha da. Nermin elini elinin üstüne koyuyor. Üçüncü vuruş onunla birlikte. Dördüncü. Beşinci. Bir ritim oturuyor. Nefes gibi.', 'dokudu'],
    [N, 'Yirmi bir vuruşun sonunda Nermin kirkiti bırakıp sana bakıyor. “Şimdi farkı duyacaksın” diyor. “Bir daha o aceleci sesi duyunca, benim olmadığını bileceksin.”', 'dokudu']],
    route: [['nermin_kayik', 'f7k'], ['', 'f7p']] },

  f7k: { set: 'iskele', bolum: 'Gece, denizde', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Beyaz kayık kayıkhanenin karanlığından süzülüyor. Nermin küreklerde. Sen kıçta, elinde sönük bir fener. Su kapkara, ağır, ılık bir yorgan gibi.'],
    [N, 'Nermin kürekleri sessiz çekiyor. Otuz yılın ustalığıyla. Küreğin her inişinde su yalnızca iç çekiyor.'],
    [N, 'Kıyı boyunca, ışığı sönük yalıların önünden geçiyorsunuz. Karşı kıyının ışıkları suyun üstünde titriyor. Nermin başını kaldırmıyor. Hep suya bakıyor.'],
    [N, 'Burnu döndüğünüzde yamaçta hastane görünüyor. Beyaz bir bina, pencereleri yanık. Bir sürü pencere. Hangisi Salih’in, bilmiyorsunuz.'],
    [N, 'Nermin kürekleri bırakıyor. Kayık yavaşça sallanıyor. Nermin binaya bakıyor. Bütün pencerelere tek tek. Otuz yıldır gün ışığına bakamayan biri, bir binanın bütün ışıklarına bakıyor.'],
    ['nermin', 'Hangisi olursa olsun. Hepsine bakarsam birine bakmış olurum.'],
    [N, 'Dönüşte yalının önüne yaklaştığınızda Nermin kürekleri yeniden bırakıyor. Parmağını dudağına götürüyor. Yalının deniz duvarında, kayıkhanenin yanında, suyun hemen üstünde bir ışık var. Küçük, beyaz, bir el feneri.'],
    [N, 'Işık duvarın dibinde, kayalıkların arasında kıpırdıyor. Sonra kayboluyor. Duvarın içine girmiş gibi. Yanında, suyun üstünde, ışıksız bir tekne bağlı.'],
    ['nermin', 'Orada bir delik yok. Otuz yıldır o duvarın önünden geçiyorum. Orada delik yoktu.'],
    [N, 'Feneri yakmıyorsun. Nermin de kürekleri suya indirmiyor. Kayık akıntıyla duvara doğru yavaşça kayıyor. Işıksız tekne ay ışığında gri bir gölge. Teknenin kıçında, bir kancaya asılı, lacivert bir yağmurluk.'],
    [N, 'Teknenin adı kıç aynasına beyaz harflerle yazılmış. Harfler köşeli, eşit aralıklı, bir cetvelle çizilmiş gibi. TERAS.']],
    ipucu: 'Işık bir deliğe girdi. Yaklaşırsan ne olduğunu görürsün; ama Nermin’i de oraya götürmüş olursun.',
    choices: [
      { t: 'Kürekleri al. Sessizce yaklaş.', to: 'f8', set: 'yaklasti', guven: { sir: +1 } },
      { t: 'Nermin’in yüzüne bak. Geri dön, onu odasına götür.', to: 'f8', set: 'nermin_icin_dondu', guven: { salih: +1 } }] },

  f7p: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Gece yarısına bir saat var. Nermin’in odası sıcak. Soba çıtırdıyor. Lavanta demetleri tavanda dönüyor.'],
    [N, 'Telefonla konuşmanın üstünden bir saat geçti. Nermin hâlâ telefonun karanlık ekranına bakıyor. Bir kere daha aramak istiyor. Sormuyor. Sen de önermiyorsun. Salih’in uyuması lazım.', 'telefon_salih'],
    [N, 'Ellerin kirkitin ağırlığını hâlâ hissediyor. Parmak boğumların sızlıyor. Nermin gülümsüyor. “Otuz yıl önce benimkiler de öyle sızlardı” diyor. “Sonra sızlamayı unuttular.”', 'dokudu'],
    [N, 'Nermin demir kapağa bakıyor. Halasının kapısı. Kenarındaki küçük kilit deliğine.'],
    ['nermin', 'Bu kapağın öbür yüzü sarnıç. Annem öyle derdi. Elli beş yıldır kimse açmadı. Ben açmak istemedim. Şimdi bir yabancı öbür taraftan açmaya çalışıyor ve ben, garip, kıskanıyorum. Halamın kapısı. Benim açmam lazımdı.'],
    [N, 'Kapağa kulağını dayıyorsun. Öbür taraftan ses gelmiyor. Ama demir ılık. Sobanın değil. Başka bir şeyin ılıklığı.'],
    [N, 'Anahtar cebinde. Yonca başlı, L çizikli. Kilit deliğine bakıyorsun. Boyu tutuyor. Tutuyor gibi.', 'anahtar_aldi'],
    [N, 'Anahtar Feride’nin boynunda. Yonca başlı, L çizikli. Kilit deliğine bakıyorsun. Boyu tutuyor gibi. Feride’yi aramak için telefona uzanıyorsun; sonra saatin geç olduğunu fark ediyorsun.', 'anahtar_feridede'],
    [N, 'Anahtar Feride’nin kitaplığında, sözlüklerin arkasında, bir dikiş kutusunda. Yerini ikiniz biliyorsunuz. Şimdi o kutu bir yokuş ötede ve bu kilit deliği burada.', 'anahtar_kutuda'],
    [N, 'Saat on bir buçuk. Nermin tezgâha dönüyor. Bu gece vuracak. “Onun sesini bu gece benim sesim örtsün” diyor. Sen merdivene çıkıyorsun; üçüncü basamağı kontrol etmek için.']],
    next: 'f8' },

  f8: { set: 'mahzen', bolum: 'Gece yarısı', mood: 'gergin', on: [], delil: 'mavi_tebesir', lines: [
    [N, 'Dönüş yolunda Nermin bir kez bile konuşmuyor. Kürekleri senin elinden almıyor. Ellerini dizlerinin üstünde birleştirmiş, kayığın dibine bakıyor. Bir şeyi kafasında ölçüp biçiyor.', 'nermin_kayik'],
    [N, 'Kayık kayıkhaneye sessizce giriyor. Nermin odasına dönüyor. Sen mahzenin merdivenine çıkıyorsun; üçüncü basamağın önünden geçerken duruyorsun.', 'nermin_kayik'],
    [N, 'Üçüncü basamak. Fenerin ışığında tebeşir çarpısı. Yanında o daire. Daire bu akşam yeniden çizilmiş. Kalın, kesin, tek bir hareketle.'],
    [N, 'Feneri yaklaştırıyorsun. Bu sefer rengi seçiyorsun. Beyaz değil. Mavi. Soluk ama açık seçik mavi. Marangozların ip çırptığı tebeşir. Salih’in kutusunda yalnızca beyaz tebeşir var.'],
    [N, 'Orhan’ın kalemindeki mavi toz. Kartvizitindeki leke. Tayfun’un kolundaki iz. Şimdi burada, bu basamakta, bir daire olarak.', 'orhani_durdurdu'],
    [N, 'Orhan’ın güverte ayakkabısının ökçesindeki mavi toz. Bugün o ayakkabıları giymedi. Neden?', 'ayakkabiyi_sordu'],
    [N, 'Hamdi’nin attığı kartvizit. Köşesinde mavi bir leke. Boya mı, tebeşir mi, demişti.', 'hamdiye_sordu'],
    [N, 'Telefonundaki ilk sabahın fotoğrafını açıyorsun. Ekranda daire. Fenerin sarı ışığında beyaz gibi görünmüştü. Şimdi büyütüyorsun. Kenarlarında mavi.', 'izi_cekti'],
    [N, 'Daire bir işaret. Bir ölçü noktası. Birinin bu basamağı hesapladığını, ölçtüğünü, bir planın üstüne işlediğini söylüyor. Bu basamak bir kural değil onun için. Bir koordinat.'],
    [N, 'Aşağıdan, dehlizin ağzından, bir ses. Taşın üstünde bir ayakkabının kayması. Sonra durma. Biri seni duymuş.']],
    ipucu: 'Basamakta bir kanıt, dehlizde bir insan. Kanıtı alırsan elinde kalır; beklersen yüzünü görebilirsin; birini çağırırsan yalnız olmazsın.',
    choices: [
      { t: 'Bıçağın ucuyla tebeşirden kazı, bir zarfa koy.', to: 'f9', set: 'tebesir_aldi', guven: { sir: +1 } },
      { t: 'Feneri söndür. Karanlıkta, merdivende bekle.', to: 'f9', set: 'pusu' },
      { t: 'Kerem’e mesaj at: “Gel. Hemen. Mahzen.”', to: 'f9', set: 'tanik_cagirdi', guven: { kerem: +1 } }] },

  f9: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Bıçağın ucu tebeşiri tahtadan kazıyor. Mavi toz avucuna dökülüyor. Cebindeki bir zarfa, Orhan’ın kartvizitinin yanına koyuyorsun. Zarf yalnızca biraz ağırlaşıyor. Ama ağırlaşıyor.', 'tebesir_aldi'],
    [N, 'Feneri söndürüyorsun. Karanlık bir anda üstüne çöküyor. Merdivenin soğuk taşına sırtını dayıyorsun. Nefesini tutuyorsun. Kendi kalbinin sesi kulağında, bir kirkit gibi.', 'pusu'],
    [N, 'Mesaj iletiliyor. Okunuyor. Üç nokta. Sonra cevap: “Geliyorum. Işık tut.” Bir dakika sonra bir daha: “Korkuyorum ama geliyorum.”', 'tanik_cagirdi'],
    [N, 'Dehlizin ağzında bir ışık beliriyor. Bir el feneri. Yere tutulmuş. Işığın arkasında bir gölge. İri, kapüşonlu, eğilmiş. Dehlizin alçak tavanı yüzünden iki büklüm.'],
    [N, 'Bir yağmurluğun hışırtısı. Islak bir kumaşın taşa sürtünmesi. Deniz kokusu mahzene doluyor, arkasından o tanıdık, yabancı koku: tıraş losyonu.'],
    [N, 'Gölge mahzene doğru bir adım atıyor. Sonra duruyor. Feneri kaldırıyor. Işık merdivene, üçüncü basamağa, oradan sana çarpıyor.'],
    [N, 'Gözlerin kamaşıyor. Işığın arkasında yüz yok. Yalnızca bir kapüşon ve iki el. Ellerden birinde bir keski. Uzun, ince, ucu beyaz tozlu.'],
    [N, 'Bir saniye ikiniz de kımıldamıyorsunuz. Arkada, Nermin’in kapısının ardında, kirkit duruyor. Nermin de duymuş. Nermin de bekliyor.']],
    ipucu: 'Bu saniye uzun sürmeyecek. Peşine düşersen bir iz, kapıyı tutarsan bir insan, adını söylersen bir yüz kazanabilirsin.',
    choices: [
      { t: 'Üstüne yürü. Dehlize kadar kovala.', to: 'f9a', set: 'kovaladi', guven: { sir: +1 } },
      { t: 'Nermin’in kapısının önüne geç. Sırtını kapıya daya.', to: 'f9a', set: 'kapiyi_tuttu', guven: { salih: +1 } },
      { t: 'Sakin sesle seslen: “Orhan Bey?”', to: 'f9a', set: 'adini_seslendi', guven: { sir: +1 } }] },

  f9a: { set: 'mahzen', mood: 'gergin', on: ['kerem?tanik_cagirdi'], lines: [
    [N, 'Merdivenden atlıyorsun. Üçüncüyü atlamayı unutmadan. Gölge dönüyor, dehlize dalıyor. Fener sallanıyor, duvarlara vuruyor, sönüyor.', 'kovaladi'],
    [N, 'Dehlizde karanlık. Önünde ayak sesleri. Su. Bir yerde başını tavana çarpıyorsun; yıldızlar görüyorsun. Önündeki adam da çarpıyor; bir küfür, kısık, erkek sesi.', 'kovaladi'],
    [N, 'Kayıkhanenin rıhtımına çıktığında tekne çoktan uzaklaşmış. Ama rıhtımın kenarında, çamurun içinde, bir ayakkabı izi. Bu sefer derin, net. Balık kılçığı taban. Ökçesinde mavi bir toz.', 'kovaladi'],
    [N, 'Bu sabah kahverengi deri ayakkabılarla gelmişti. Gece güverte ayakkabılarını giymiş. Gece işi için.', 'kovaladi'],
    [N, 'Nermin’in kapısının önüne geçiyorsun. Sırtını kapıya dayıyorsun. Kapının öbür yüzünden Nermin’in sırtını hissediyorsun. İkiniz bir kapının iki yüzünde.', 'kapiyi_tuttu'],
    [N, 'Gölge bir adım daha atıyor. Sonra duruyor. Seni bir insanın önünde dururken görüyor; bir kapıyı tutarken. Bir şey hesaplıyor. Sonra geri çekiliyor. Dehliz onu yutuyor.', 'kapiyi_tuttu'],
    [N, 'Kapının öbür yüzünden Nermin’in fısıltısı: “Salih de böyle dururdu. Ama hiç kimse gelmedi. Otuz yıl, hiç kimse.”', 'kapiyi_tuttu'],
    [N, 'Adı ağzından çıkınca gölge donuyor. Kapüşonun altında baş, bir an, yalnızca bir an, sana doğru dönüyor. Bir adamın adıyla çağrılınca yaptığı o küçük, kaçınılmaz hareket.', 'adini_seslendi'],
    [N, 'Sonra fener sönüyor. Koşan adımlar. Su. Uzakta bir motor. Ama o bir an yeterliydi. Bir yabancı kendi adını duyunca dönmez.', 'adini_seslendi'],
    [N, 'Kerem merdivenin başında, telefonunun ışığını tutuyor. Elleri titriyor, ışık titriyor. Ama tutuyor. “Işık tutmak benim yeteneğim” demişti ilk gün.', 'tanik_cagirdi'],
    ['kerem', 'Kimdi? Gördün mü? Ben bir gölge gördüm. Kapüşonlu. Yemin ederim gördüm. Bir kişi değil miydi? Bir kişiydi.', 'tanik_cagirdi'],
    [N, 'Mahzen yeniden sessiz. Fıçıların arkasından, yabancının geldiği yerden, soğuk bir hava esiyor. Daha önce oradan hava esmiyordu.'],
    [N, 'Denizden bir ışık gördüğünü hatırlıyorsun. Duvarın dibinde, kayalıkların arasında. Bu esintinin geldiği delik orası olmalı. Bir ucu denizde, bir ucu bu evin altında.', 'yaklasti'],
    [N, 'Kayıkta Nermin’in yüzüne bakıp geri dönmüştün. Yabancı da bu gece o ışığın içinden çıkıp buraya kadar gelmiş. Belki onu orada beklemen gerekirdi. Belki de Nermin’in yüzü o bekleyişten daha önemliydi.', 'nermin_icin_dondu']],
    next: 'f10' },

  f10: { set: 'mahzen', mood: 'gece', on: ['nermin', 'kerem?tanik_cagirdi'], son: true, lines: [
    [N, 'Dehlizin ortasında, kayıkhaneye varmadan, duvarın sağında bir delik açılmış. Taşlar sökülmüş, yerde yığılı. Harç tozu çamurun üstünde beyaz bir kar gibi.'],
    [N, 'Delik bir insanın eğilerek geçebileceği büyüklükte. İçinden serin, durgun, yosun kokulu bir hava geliyor. Ve bir ses. Damla. Damla. Bir sarnıcın kalbi.'],
    [N, 'Nermin arkanda. Odasından çıkmış. Yalınayak, elinde kirkit, bir silah gibi tutuyor. Deliğe bakıyor. Yüzü bembeyaz.'],
    ['nermin', 'Halamın odası. Elli beş yıl. Ve bir yabancı duvarı yıkarak girdi.'],
    [N, 'Feneri deliğe tutuyorsun. Önce yalnızca karanlık. Sonra ışık bir taş merdivene düşüyor. Aşağı inen dar basamaklar. Basamakların dibinde su. Kapkara, kımıltısız.'],
    [N, 'Dün sabah ızgaranın arasından aşağı bakmıştın. Merdiven, parmaklık, sahanlık. Şimdi aynı yeri öbür taraftan görüyorsun. Parmaklık sökülmüş, yerde yatıyor.', 'havuza_bakti'],
    [N, 'Dün gece attığın taş. Bir, iki, merdiven, su. Taş şimdi o basamaklardan birinin dibinde, suyun kıyısında, yosunun içinde parlıyor olmalı.', 'tas_atti'],
    [N, 'Planın kenarındaki yazı geliyor aklına. SARNIÇ, KURU KISIM. Orhan bu odayı çizmişti. Girmeden. Bu gece girmeye çalıştı.', 'plani_gordu'],
    [N, 'Su geniş bir kubbenin altını dolduruyor. Kubbe taş, eski, sütunlu. Sütunların arasında ışığın gidemediği köşeler. Su, fenerin ışığını yutuyor, geri vermiyor.'],
    [N, 'Suyun öbür yanında, bir sütunun ardında, sudan bir metre yüksekte kuru bir sahanlık. Sahanlığın üstünde küçük, demir bir kapı. Bir çocuğun boyunda. Asma kilitli. Kilit eski, pas tutmuş, ama yerinde.'],
    [N, 'Yabancı o kapıya ulaşamamış. Ulaşamamış ya da bu gece yetişememiş. Sahanlığa giden taş yolun bir parçası çökmüş; arada bir kulaç su.'],
    [N, 'Bu kapı Nermin’in odasındaki demir kapağın öbür yüzü olmalı. Halamın kapısı. Kilidi Feride’nin annesinin anahtarını bekliyor.', 'anahtar_kutuda'],
    [N, 'Cebindeki anahtarı avucuna alıyorsun. Yonca başı avucunda soğuk. Bu kilide yetecek kadar küçük, yetecek kadar eski.', 'anahtar_aldi'],
    [N, 'Feride’nin boynundaki anahtar. Bir yokuş ötede, bir kadının göğsünde, bu kilidi bekliyor.', 'anahtar_feridede'],
    [N, 'Feneri yukarı kaldırıyorsun. Işık sahanlığın üstündeki duvara tırmanıyor. Kubbenin eğrisinde, taşın üstünde, büyük, beyaz harfler.'],
    [N, 'Boya değil. Kireç. Bir parmakla, bir avuçla, bir bezle sürülmüş. Harfler eğri, düzensiz, ama okunuyor. Elli beş yıldır karanlıkta okunmayı bekliyor.'],
    [N, '“LEMAN BURADA KALDI.”'],
    [N, 'Harflerin altında, daha küçük, daha silik, bir sıra çentik. Yedi tane. Yedi gün. Üçüncü basamaktaki yüzlerce çentiğin ilk ataları. Bu evde gün saymayı ilk öğrenen kız.'],
    [N, 'Nermin’in elinden kirkit düşüyor. Taşın üstünde yuvarlanıp deliğin ağzında duruyor.'],
    [N, 'Kaldı. Yaşadı mı demek, öldü mü demek? Elli beş yıl önce bir kızın bir duvara yazdığı üç kelime, bu gece iki ayrı anlama birden geliyor. İsmail’in defteri birini söylüyor. Bu duvar, bu su, bu soğuk öbürünü.'],
    [N, 'Kerem arkanda bir şey fısıldıyor. Bir dua mı, bir küfür mü, anlamıyorsun. Telefonunun ışığı harflerin üstünde titriyor. Sonra ışığı indiriyor. Okumak istemiyor. Okumuş.', 'tanik_cagirdi'],
    [N, 'Ve suyun üstünde, sahanlığın dibinde, fenerin ışığının ucunda, bir şey yüzüyor. Küçük, kırmızı, yarı batmış. Bir kurdele.']],
    gelecek: 'Gelecek bölüm: Leman’ın Defteri. Kilitli kapının ardında elli beş yıllık bir oda var. Yabancı bir kez geç kaldı. İkinci kez kalmayacak.' }
} };
