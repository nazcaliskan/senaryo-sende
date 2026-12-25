import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 6: "Havuzun Altında"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış f0soguk (dehlizde delik, kubbe, kırmızı kurdele); görev g6_havuz, yan g6_yan.
//   f1a bölündü (son satır f1b’de) -> g6sira (sıra, belgeden zaman çizelgesi): dikişi çözülen bahçe defterinin yedi gecesini sırala
//     -> g6sira_iyi / g6sira_kotu -> f1b; g6_defter_sirali / g6_defter_karisik f3a’da Salih.
//   f2a -> g6ara (ara, bahçe plakası): hastaneye dönmeden Salih’in eşyaları (gözlük, şapka, anahtar destesi) -> g6ara_iyi / _kotu -> f2b;
//     g6_esya_tam / g6_esya_eksik f3’te Salih.
//   f3a’ya Salih’in büyük harfli notu eklendi (“NERMİN. İYİYİM. BASMA.”; her yolda).
//   f5 süreli karar (10 sn, varsayılan kerem_eve).
//   f6 bölündü (ilk kısım f6’da) -> g6kanit (kanıt): Nermin “ondan bir şey getirdin mi?”: Salih’in notu her yolda doğru, hastane
//     fotoğrafı yanlış, lavanta komik -> g6kanit_iyi / _kotu -> f6k; g6_nermin_inandi / g6_nermin_kaygili f6a’da.
//   Bayraklar bölüm içinde kalır; Orhan’ın izlerine dokunulmaz, gizemin ipuçları değişmez.
export const bolum6 = { start: 'f0soguk',
  onceki: [
    ['Gece yarısı ızgaranın altından sahte vuruşlar ve bir keski sesi geldi.'],
    ['Feride’ye söyledin: annesi Leman’dı.', 'feride_soyledi'],
    ['Feride annesinin adını kendi söyledi: Leman.', 'feride_bekledi'],
    ['Dikiş kutusundaki yonca başlı pirinç anahtarı sen aldın.', 'anahtar_aldi'],
    ['Nermin üçüncü basamağın üstünde durdu. Ayağı havada.']],
  gorevler: [
    { id: 'g6_havuz', ad: 'Havuzun altında', alt: 'Elli yıllık bir defter, bir kompresör, bir hastane odası. Bugün bahçenin altını kim açacak?',
      adimlar: [{ id: 'defter', ad: 'İsmail’in defterini aç' }, { id: 'sira', ad: 'Defterin yedi gecesini sırala' }, { id: 'esya', ad: 'Salih’in eşyalarını topla' },
        { id: 'tayfun', ad: 'Hastanede Tayfun’a bir şey yap' }, { id: 'kerem', ad: 'Kerem’e bir iş ver' }, { id: 'gece', ad: 'Nermin’le gece bir şey yap' },
        { id: 'tebesir', ad: 'Basamaktaki tebeşire bir şey yap' }, { id: 'golge', ad: 'Dehlizdeki gölgeye bir şey yap' }], gerek: 5,
      odul: { not: 'Sabah İsmail’in defterinin son sayfasına kurşun kalemle bir satır eklenmişti. Büyük harflerle: “BUGÜN DE BASMADIK.”' } },
    { id: 'g6_yan', ad: 'Bahçıvanın oğlu', yan: true, alt: 'Salih yatakta. Onun yerine kim tepsi taşıyacak, kim kayık çekecek?',
      adimlar: [{ id: 'ambulans', ad: 'Salih yere düşünce bir şey yap' }, { id: 'soz', ad: 'Salih’e bir söz ver ya da sor' }, { id: 'nermin', ad: 'Nermin’e Salih’ten bir şey götür' },
        { id: 'kayik', ad: 'Denizde bir karar ver' }], gerek: 2,
      odul: { not: 'Hastanede Salih gece hemşireden bir kâğıt istedi. Sabah tepside o kâğıt vardı: “HAVA AÇIK. BEN İYİYİM. SEN DE BASMA.”' } }],
  nodes: {
  f0soguk: { set: 'mahzen', mood: 'gergin', soguk: true, lines: [
    [N, 'Gece yarısı. Dehlizin ortasında taze bir delik. Ötesinde bir kubbe ve kapkara su.'],
    [N, 'Duvarda kireçle yazılmış bir cümle. Yanında yedi çentik.'],
    [N, 'Suyun üstünde küçük, kırmızı bir şey yüzüyor.'],
    [N, 'Bundan önce bir sabah var. Kulübenin kapısında elli yıllık bir defter.']],
    next: 'f1' },
  f1: { set: 'bahce', bolum: 'Bölüm 6 · Havuzun Altında', mood: 'safak', on: ['salih'], delil: 'bahcivan_defteri', lines: [
    [N, 'Sabah Salih kulübesinin kapısında, elinde elli yıllık bir defterle seni bekliyor. Gece Nermin’in ayağı üçüncü basamağa inmedi; son anda geri çekildi.'],
    [N, 'Defter kalın, yeşil bez kaplı, köşeleri yumuşamış. Kapakta solmuş bir yazı: Bahçe. İsmail. Yani Salih’in babası, bu bahçenin eski bahçıvanı.'],
    ['salih', 'Babamın sandığında. Kırk yıldır açmadım o sandığı. Dün gece açtım. Kalbim izin verdi. Belki de son kez verdi.'],
    [N, 'Elleri titriyor. Defteri uzatıyor ama bırakmıyor; parmağı bir tarihin üstünde.'],
    [N, 'Her gün tek satır: “Gül budandı.” “Erik aşılandı.” “Lodos. Kayık çekildi.” Bir bahçenin yılları, sakin bir el yazısıyla.'],
    [N, 'Sonra on dört kasım bin dokuz yüz yetmiş bir. El yazısı değişiyor; satır eğri, kalem bastırılmış.'],
    [N, '“Gece. Küçük hanım yok. Necdet Bey iskeleden düştü diyor. Yalan. Havuzun kapağı kilitli. Anahtar Necdet Bey’de.”'],
    [N, 'Ertesi gün: “Deniz taranıyor. Havuzun başında oturdum. Aşağıdan ses geldi. Yirmi bir vuruş. Küçük hanım tezgâhı geçen yaz oraya taşıtmıştı, serin diye. Dokuyor.”'],
    [N, 'Bir hafta boyunca her gün tek satır: “Yemek indiremiyorum.” “Izgaradan ekmek attım.” “Necdet Bey kâğıt istiyor. İmza. Küçük hanım vermiyor.”'],
    [N, 'Yirmi bir kasım: “Yedinci gece. Kapağın menteşesini söktüm. Çıkardım. Kayıkla Çengelköy’e, Rıza’nın evine. Kimse bilmeyecek. Unutamazsam yazmayacağım.”'],
    [N, 'O günden sonra defterde bir ay boyunca hiçbir şey yok, sonra yine: “Gül budandı.”'],
    [N, 'Arka kapağa sıkıştırılmış bir kroki: bahçe, havuz, havuzun altında bir kubbe ve kubbenin köşesinde içinde L yazan küçük bir kare.'],
    [N, 'Basamağın altındaki not geliyor aklına: İsmail, gidiyorum. Senet sarnıçta. Bir kâğıdın iki yüzü bunlar, elli beş yıl arayla. Biri basamağın altında, öbürü sandığın dibinde.', 'notu_saliha'],
    [N, 'Kimseye göstermediğin not hâlâ cebinde. Bu defterin yanına koysan iki parça bir kapının iki kanadı gibi birbirine geçer.', 'notu_sakladi'],
    [N, 'Rıza. Feride’nin babasının adı. Çengelköylü balıkçı Rıza. Bi dakka. Yani küçük hanım Leman, Feride’nin annesi mi?']],
    ipucu: 'Bu defter bir adamın kırk yıl sakladığı tek gece. Sen okursan bilgi, Salih okursa bir baba, fotoğraflarsan bir belge kazanırsın.',
    choices: [
      { t: 'Defteri al, o haftanın her satırını tek tek oku.', to: 'f1a', set: 'defteri_okudu', adim: 'g6_havuz.defter', guven: { iz: +1 } },
      { t: '“Sen oku Salih Usta. Babanın sesiyle.”', to: 'f1a', set: 'salih_okudu', adim: 'g6_havuz.defter', guven: { salih: +1 } },
      { t: 'Sayfaları telefonla tek tek fotoğrafla. Bir avukata lazım olacak.', to: 'f1a', set: 'defteri_cekti', adim: 'g6_havuz.defter' }] },

  f1a: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Bir kızın yedi günü, bir bahçıvanın elinden. Yedinci günün kenarına sonradan minicik bir not eklenmiş: “Anahtarı küçük hanıma verdim. Bir gün dönerse.”', 'defteri_okudu'],
    [N, 'Anahtar. Feride’nin annesinin dikiş kutusundaki yonca başlı, L çizikli anahtar. İsmail vermiş, Leman saklamış, kızına bırakmış: Açma. Ama atma da.', 'defteri_okudu'],
    [N, 'Salih defteri açıp kalın, yavaş bir sesle okumaya başlıyor. Babasının sesine benzetmeye çalışmıyor, ama benziyor.', 'salih_okudu'],
    [N, '“Kendini dokuyor”da durup bir daha okuyor, üçüncüde sesi kırılıyor. Defteri dizine bırakıp gözünü siliyor.', 'salih_okudu'],
    ['salih', 'Babam bunu yaşadı, sonra beni bu bahçeye bıraktı. Ben de aynısını yaşadım. Bir kız, bir mahzen, bir tepsi. Babamın yaşadığını bilseydim belki bu kadar yalnız olmazdım. Belki daha yalnız olurdum.', 'salih_okudu'],
    [N, 'Her sayfayı, kenar notlarını, arasına sıkışmış kuru gül yaprağını ikişer kere çekiyorsun.', 'defteri_cekti'],
    ['salih', 'Fotoğraf mı? Babamın defteri telefonda. Garip. Ama iyi. Benim ömrüm yetmezse o fotoğraflar yeter.', 'defteri_cekti'],
    [N, 'Feride’ye annesinin adını sen söylemiştin. Şimdi bu defter o cümlenin altına bir imza atıyor: Rıza’nın evi, Çengelköy.', 'feride_soyledi'],
    [N, 'Feride dün gece annesinin adını kendisi söylemişti. Bu defter, onun sesli söylediği o adın yanında sessizce duruyor.', 'feride_bekledi'],
    [N, 'Salih defteri kapatıp avucunu kapağın üstüne koyuyor, sonra gözlerini kısarak havuza bakıyor.'],
    ['salih', 'Havuzun kapağı. Babam menteşesini sökmüş. Sonra kapatmış, demirle, harçla. Kimse açmasın diye. Ben elli yıldır üstünden geçiyorum.'],
    [N, 'Gül ağacının tek goncası hâlâ kapalı. Salih dalı eğip bakıyor, bırakıyor. Gonca açılmıyor. Bekleyen gül, derdi Feride’nin annesi.'],
    [N, 'Gün yükseldikçe bahçe tuhaf bir sükûnete bürünüyor; martılar bile alçaktan uçuyor, sanki onlar da bir şeyin geleceğini biliyor.'],
    [N, 'Salih defteri kapatırken dikişi çözülüyor. Sararmış yapraklar çakıla dağılıyor, rüzgâr birini havuzun kenarına kadar götürüyor.']],
    next: 'g6sira' },

  // Mini oyun (sıra, belgeden zaman çizelgesi): İsmail’in 1971 sayfaları. Hepsi f1a’da okunan satırlardan.
  g6sira: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    ['salih', 'Topla. Topla şunları. Babam bunları kırk yıl dikişli tuttu, ben bir sabahta dağıttım.'],
    [N, 'Yaprakları tek tek kaldırıyorsun. Tarihlerin çoğu silinmiş; kalan satırlar bir haftanın parçaları gibi.'],
    ['salih', 'Babam her şeyi olduğu sırayla yazardı. Önce gördüğünü, sonra yaptığını. Ankara’yı en son duydu, ama ondan önce yazdı. Çünkü önce oldu.'],
    [N, 'Salih nefesini topluyor. Göğsünü ovmuyor; ovmamak için ellerini dizlerine bastırıyor.']],
    ipucu: 'Kız önce kayboluyor, sonra ızgaradan ekmek iniyor. Necdet Bey kâğıtla iniyor, sonra şehirden gidiyor. Kayık en son, yedinci gece.',
    oyun: { tur: 'sira', soru: 'Bahçe defterinin 1971 sayfalarını sırala.', hata: 3,
      kartlar: ['On dört kasım: “Küçük hanım yok. Havuzun kapağı kilitli.”', 'Izgaradan aşağıya ekmek iniyor', 'Necdet Bey kâğıtla iniyor, kız imzalamıyor', 'Necdet Bey Ankara’ya gidiyor', 'Yedinci gece: menteşe kesiliyor, kayık Çengelköy’e'],
      sonucMetni: { dogru: 'Yapraklar sırayla Salih’in dizinde. Salih üstlerine şapkasını koyuyor, rüzgâr almasın diye.', yanlis: 'Kayık ekmekten önce gitmiş, Ankara kızdan önce. Salih yaprakları alıp kendi diziyor, elleri titreyerek.' } },
    choices: [
      { t: 'Defterin haftasını sıraladın.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_defter_sirali', adim: 'g6_havuz.sira' },
      { t: 'Yapraklar karıştı.', to: 'g6sira_kotu', set: 'g6_defter_karisik' }] },

  g6sira_iyi: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    ['salih', 'Yedi gece. Ben otuz yıl bir tepsiyle saydım. Babam yedi geceyle. Aynı hesap.'],
    [N, 'Salih defteri bir ip parçasıyla bağlıyor; düğümü Nermin’inkine benziyor.']],
    next: 'f1b' },

  g6sira_kotu: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Salih yaprakları alıp kendi sıralıyor, dudakları kıpırdıyor. Bir yaprağı iki kere yerine koyuyor.'],
    ['salih', 'Babam da kızardı. Defter karışırsa gün karışır, derdi.']],
    next: 'f1b' },

  f1b: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Bahçe kapısından bir değil, iki motor sesi geliyor: bir kamyonet ve arka camında yelken çıkartması olan küçük, beyaz bir araba.']],
    next: 'f2' },

  f2: { set: 'bahce', bolum: 'Sabah, saat 09.30', mood: 'gergin', on: ['orhan', 'salih'], lines: [
    [N, 'Önde Orhan, arkada iki işçi: biri omzunda kırıcı, öbürü kompresörü çakılda sürüklüyor.'],
    ['orhan', 'Günaydın! Erken geldik, kusura bakmayın. Temel etüdü. Havuzun altını görmemiz lazım. Tayfun Bey’in yazılı talimatı var, işte.'],
    [N, 'Uzattığı kâğıtta Tayfun’un imzası ve “Teslimden önce zemin araştırması yapılacaktır” cümlesi var. Köşesinde de mavi bir parmak izi.'],
    [N, 'Orhan’ın ayakkabıları bu sabah başka: kahverengi, deri, bağcıklı. Güverte ayakkabısı yok. Ama paçalarında kurumuş çamur var.', 'ayakkabiyi_sordu'],
    [N, 'Dün iskele meydanında Orhan’ın göğsüne iki kez vuran Tayfun’un eli geliyor aklına. Bu kâğıt o elin imzası.', 'ikisini_cekti'],
    [N, 'Dün Tayfun mimarların meraklı olduğunu söylemişti. Bu sabahki merak yanında kırıcıyla gelmiş.', 'ikisine_selam'],
    [N, 'Salih defteri sana bırakıp kalkıyor. Eli göğsünde, havuzun ortasına yürüyüp ızgaranın tam üstüne çıkıyor.'],
    ['salih', 'Bu bahçede kırk yıl babam, otuz yıl ben toprak kazdım. Bu havuzu kimse kazmadı. Kimse kazmayacak.'],
    ['orhan', 'Salih Usta, rica ederim. İki saat. Ölçüp kapatacağız. Bir taşınıza zarar gelmez.'],
    ['salih', 'Taşlarımı biliyorum. Altını da biliyorum. Sen de biliyorsun, mimar. Bilmesen bu kadar acele etmezdin.'],
    [N, 'İşçilerin yaşlısı kırıcıyı bırakıp Salih’e, sonra Orhan’a bakıyor. Kalbi zayıf bir adamın durduğu yeri kırmak onun işi değil.'],
    [N, 'Orhan’ın gülümsemesi bir saniye kayıyor. İşaret ediyor; kablo kompresöre takılıyor, motor öksürerek çalışıyor.'],
    [N, 'Salih kıpırdamıyor. Gürültü bahçeyi dolduruyor; Feride’nin penceresi açılıyor, yokuşun başında Kerem’in arabası duruyor.'],
    [N, 'Sonra Salih’in yüzü önce sararıyor, sonra griye dönüyor. Eli göğsünden sol koluna kayıyor ve dizleri yavaşça bükülüyor.'],
    [N, 'Izgaranın üstüne çöküyor, sırtı taş kenara dayanıyor. Ağzı açık, nefes almaya çalışıyor. Şapkası yaprakların arasına yuvarlanıyor.'],
    ['orhan', 'Kapatın şunu! Kapatın!'],
    [N, 'Kompresör susuyor ve bahçeye öyle büyük bir sessizlik çöküyor ki Salih’in hırıltılı nefesini duyabiliyorsun.']],
    ipucu: 'Herkes Salih’e koşuyor. Sen de koşacaksın. Ama birinin de bu havuzun başında kalması lazım. Kimin nerede olacağına sen karar ver.',
    choices: [
      { t: 'Ambulansı ara, Salih’le birlikte hastaneye git.', to: 'f2a', set: 'salihle_gitti', adim: 'g6_yan.ambulans', guven: { salih: +1 } },
      { t: 'Feride’yi Salih’in yanına gönder. Sen kal, havuzu Orhan’dan koru.', to: 'f2a', set: 'orhani_durdurdu', adim: 'g6_yan.ambulans', guven: { sir: +1 } },
      { t: 'Feride’ye bağır: “Sen git onunla!” Sonra Kerem’i ara.', to: 'f2a', set: 'feride_hastane', adim: 'g6_yan.ambulans', guven: { feride: +1 } }] },

  f2a: { set: 'bahce', mood: 'gergin', on: ['orhan', 'feride'], lines: [
    [N, 'Ambulans on iki dakikada geliyor. On iki dakika Salih’in kocaman, nasırlı, soğuk elini tutuyorsun. Konuşamıyor ama bir ara elini sıkıyor.', 'salihle_gitti'],
    [N, 'Sedyeye kaldırılırken gözlerini açıp havuza, Orhan’a, sana bakıyor. Dudakları sessiz kıpırdıyor: Tepsi.', 'salihle_gitti'],
    [N, 'Kapı kapanırken Orhan işçilerine bir şey diyor; kompresör kamyonete yükleniyor. Bugünlük vazgeçtiler.', 'salihle_gitti'],
    [N, 'Feride Salih’in şapkasını göğsüne bastırıp ambulansa biniyor. Kapı kapanırken sana bakıyor. Kal, diyor gözleri. Kal ve koru.', 'orhani_durdurdu'],
    [N, 'Ambulans gidince ızgaranın üstüne, Salih’in yerine sen çıkıyorsun. Orhan kırıcının sapını tutmuş, sana bakıyor.', 'orhani_durdurdu'],
    ['orhan', 'Bu kadar inat neden? Bir havuz. Bir delik. Bir ölçü. Siz bekçisiniz. Size ne?', 'orhani_durdurdu'],
    [N, 'Salih’in lafını söylüyorsun: bilmesen bu kadar acele etmezdin. Orhan susup kırıcıyı bırakıyor. Giderken havuzun kenarına kurşun kalemini bırakıyor. Unuttu mu, bıraktı mı?', 'orhani_durdurdu'],
    [N, 'Kalemin ucunda kurşun değil, mavi bir toz var; tıpkı bir marangoz tebeşiri gibi. Kalemle tebeşiri aynı cepte taşıyan biri bu.', 'orhani_durdurdu'],
    [N, 'Feride terlikleriyle koşarak geliyor, Salih’in başını kucağına alıyor. Sen bağırıyorsun, o başını sallıyor: ambulansla gidecek.', 'feride_hastane'],
    [N, 'Kerem’i arıyorsun, ikinci çalışta açıyor. Hiçbir şey sormadan “Geliyorum” diyor, on dakika sonra ambulansın peşinde.', 'feride_hastane'],
    [N, 'Orhan kamyonetin yanında, sırtı dönük, telefonda: “Olmadı. Bir şey oldu. Yaşlı adam. Hayır, hiçbir şey açılmadı.” Kapatıyor.', 'feride_hastane'],
    [N, 'Bahçe boşalıyor. Izgaranın üstünde, yaprakların arasında, kuş yuvası gibi ters dönmüş Salih’in şapkası kalıyor.', '!orhani_durdurdu']],
    next: 'g6ara' },

  // Mini oyun (ara): hastaneye dönmeden önce bahçede Salih’in eşyaları.
  g6ara: { set: 'bahce', on: [], lines: [
    [N, 'Bahçe boş. İşçiler kompresörü bırakıp gitmiş. Salih hastanede eşyasız yatıyor; gözlüğü bile yok.']],
    ipucu: 'Salih gözlüğünü hep saksının kenarına koyar, şapkasını düştüğü yerde bırakır, anahtarlarını kapının çivisine asar.',
    oyun: { tur: 'ara', soru: 'Hastaneye dönmeden Salih’in eşyalarını topla.', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sol_saksi', ad: 'Sol saksı', t: 'Saksının kenarında Salih’in gözlüğü. Bir sapı bantlı, camında toprak.' },
        { yer: 'yol', ad: 'Bahçe yolu', t: 'Yolun ortasında Salih’in şapkası, ters dönmüş. İçinde bir dut yaprağı.' },
        { yer: 'kapi', ad: 'Bahçe kapısı', t: 'Kapının iç tarafındaki çivide Salih’in anahtar destesi. Otuz anahtar. Hangisi neyi açar, bir o bilir.' },
        { yer: 'sacak', ad: 'Saçak', bos: true, t: 'Saçakta bir serçe. Salih her sabah ona ekmek kırıntısı bırakırmış. Bugün kırıntı yok; serçe sana bakıyor.' },
        { yer: 'sag_tarh', ad: 'Sağdaki tarh', bos: true, t: 'Gül fidanları. Salih’in dün budadığı yerde taze bir kesik. Gül bir şey söylemiyor.' }],
      sonucMetni: { tamam: 'Gözlük cebinde, şapka elinde, anahtarlar avucunda şıkırdıyor. Bekçilik ağırmış.', eksik: 'Elinde yalnızca bir şapka. Gerisini Salih’in kendisi bilir.' } },
    choices: [
      { t: 'Salih’in eşyalarını topladın.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_esya_tam', adim: 'g6_havuz.esya' },
      { t: 'Eşyaların yarısı bahçede kaldı.', to: 'g6ara_kotu', set: 'g6_esya_eksik' }] },

  g6ara_iyi: { set: 'bahce', on: [], lines: [
    [N, 'Anahtarları cebine koyarken biri ötekine çarpıp çınlıyor. Otuz yılın sesi bir avuçta.']],
    next: 'f2b' },

  g6ara_kotu: { set: 'bahce', on: [], lines: [
    [N, 'Şapkayı koltuğunun altına alıyorsun. Gerisini aramaya vakit yok; kayıkhanede biri bekliyor.']],
    next: 'f2b' },

  f2b: { set: 'bahce', bolum: 'Öğle', on: ['nermin'], lines: [
    [N, 'Hastaneden önce kayıkhaneye uğruyorsun. Nermin demir kapının hemen içinde, gölgenin sınırında, sırtı taşa yapışık.'],
    [N, 'Kompresörü, bağırışları, sireni duymuş ama görememiş. Bakmak için bir adım atması gerekirdi; güneş vardı. Atamamış.'],
    ['nermin', 'Ölmedi. Yüzünden okuyorum. Ölseydi yüzün başka olurdu. Söyle yine de. Sesli söyle.'],
    [N, 'Söylüyorsun: ölmedi, hastanede, bir uyarı. Nermin gözlerini kapatıyor, dudakları bir şey sayıyor.'],
    ['nermin', 'Otuz yıl. Bir kere hasta olmadı. Bir kere grip bile. Ben hasta oldum, o tepsiye ıhlamur koydu, sonra kendisi de içti ki ben yalnız içmeyeyim. Hasta olmadı ama. Bir kere.'],
    ['nermin', 'Ben yüzünden. Otuz yıl her sabah o merdiveni. Dizleri. Kalbi. Benim bir haftam onun ömrünü yedi.'],
    [N, 'Bir şey diyeceksin, Nermin elini kaldırıyor. Söyleme. Teselliyi otuz yıldır kendime söylüyorum, bir de senden duymayayım.'],
    [N, 'Rıhtımın kenarında, yabancının dün gece bıraktığı kesik halat hâlâ sallanıyor ve Nermin ona bakıyor.'],
    ['nermin', 'Bu adam Salih’in kalbini durdurmaya geldi. Bilmeden. Ya da bilerek. Fark etmez. Ben bir hafta dedim. O adamın bir haftası benimkinden kısa olacak. Söz.'],
    [N, 'Nermin bileğindeki ipliğe dokunup kayıkhanenin dibine yürüyor. İlk kez öfkeyle yürüyor; adımları sert, iz bırakmaktan korkmuyor.']],
    next: 'f3' },

  f3: { set: 'hastane', bolum: 'Öğleden sonra', mood: 'hastane', on: ['salih'], lines: [
    [N, 'Kerem ambulansın peşinden gelmiş, arabayı yamuk bırakmış, şimdi koridorda bozuk bir çay makinesiyle pazarlık ediyor.', 'feride_hastane'],
    [N, 'Hastane koridoru dezenfektan ve soğuk çay kokuyor. Yeşil sandalyeler, sesi kısık bir haber bülteni.'],
    [N, 'Koridorun ucunda bir çocuk oyuncak arabasını duvara çarptırıyor, tak, tak. Saydığını fark edip kendine kızıyorsun. Bu ev seni metronoma çevirmiş.'],
    [N, 'Genç, yorgun doktor kısa kesiyor: kriz değil, uyarı. Kalp yorulmuş. Merdiven yok, heyecan yok, üzücü haber yok.'],
    [N, 'Merdiven yok. Doktor bunu söylerken senin neden yüzünün kıpırdadığını anlamıyor; sen gülmüyorsun, ama bir şey kıpırdıyor.'],
    [N, 'Salih iki yastığa yaslanmış; burnunda hortum, kolunda serum, şapkası yok, beyaz saçları yastığa dağılmış. Bir anda hem küçülmüş hem yaşlanmış.', 'salihle_gitti'],
    [N, 'Salih iki yastığa yaslanmış. Feride yanında, şapka dizinde; seni görünce kalkıp yer veriyor ama çıkmıyor.', '!salihle_gitti'],
    ['salih', 'Geldin. Bahçe nasıl? Havuz?'],
    ['salih', 'Gözlüğümü getirmişsin. Şapkamı da. Anahtarlar? Onlar da. Bekçi böyle olur.', 'g6_esya_tam'],
    ['salih', 'Gözlüğüm yok. Doktoru bulanık görüyorum. İyi; öyle daha az korkutucu.', 'g6_esya_eksik'],
    [N, 'Havuzun kapalı olduğunu söylüyorsun. Salih gözlerini kapatıp bir nefes alıyor ve yüzüne biraz renk geliyor.'],
    ['salih', 'Yarın sabah tepsiyi sen indir. Mercimek. Ekmek. Lokum. Bir de kâğıt. Ne yazacağını sen bil. Ama havayı yaz. Mutlaka havayı yaz. Otuz yıldır bir sabah bile aksatmadım.'],
    ['salih', 'Bir de... üçüncüye basma. Ben yokken o basamak senin. Benim yerime atlayacaksın. Dizlerin iyi mi? İyi. Benimkiler kırk yaşında bitti.'],
    [N, 'Hemşire bakmıyorken plastik bardakta bir çay uzatıyorsun. Salih bıyığının altında gülümsüyor.', 'cay_koydu'],
    [N, 'Bir zamanlar ona “itiraf et” değil “anlat” demiştin. Bu sabah kolunda serumla, anlatmaya hazır bir adamın yüzüyle bakıyor.', 'salihe_guvendi'],
    [N, 'Mektubu ona geri vermiştin. Şimdi yorganın altından çıkarıyor; hastaneye bile getirmiş, göğsünde tutuyor.', 'mektubu_verdi']],
    ipucu: 'Salih yorgun ve kalbi kırılmaya hazır. Ona ne söylersen, bu yatakta düşünecek; ne sorarsan, son gücüyle cevaplayacak.',
    choices: [
      { t: 'Söz ver: “Her sabah. Havayı yazacağım. Üçüncüye basmayacağım.”', to: 'f3a', set: 'tepsi_sozu', adim: 'g6_yan.soz', guven: { salih: +1 } },
      { t: 'Sor: “Baban Leman’ı nasıl çıkardı? Her şeyi anlat.”', to: 'f3a', set: 'ismaili_sordu', adim: 'g6_yan.soz', guven: { iz: +1 } },
      { t: 'Söyle: “Feride’nin annesi Leman’dı. Babanın kurtardığı kız.”', to: 'f3a', set: 'saliha_feride', adim: 'g6_yan.soz', guven: { feride: +1 } }] },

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
    ['salih', 'Babamın yedi gecesini sabah sen sıraya koydun. Ben otuz yılda koyamamıştım.', 'g6_defter_sirali'],
    [N, 'Salih yastığın altından bağladığı defteri çıkarıp bir yaprağın yerini değiştiriyor. Sabah karışmıştı; hâlâ düzeltiyor.', 'g6_defter_karisik'],
    [N, 'Salih yastığının altından katlanmış bir kâğıt çıkarıp sana uzatıyor. Büyük, titrek harfler: “NERMİN. İYİYİM. BASMA.” “Tepsiye koy” diyor.'],
    [N, 'Pencerenin dışında otopark, ötesinde bir dilim Boğaz. Salih yalının buradan görünmediğini biliyor ama yine de o dilime bakıyor.'],
    [N, 'Hemşire kapıyı tıklatıyor; ziyaret saati bitti demek için değil, elinde çiçekle kibar bir beyin geldiğini söylemek için.']],
    next: 'f4' },

  f4: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Kapıda deve tüyü paltosuyla Tayfun, elinde beyaz krizantem. Kasımda hastaneye krizantem. Zarif mi, uğursuz mu?'],
    ['tayfun', 'Salih Usta. Geçmiş olsun. Orhan Bey haber verdi, çok üzüldüm. Bir haftadır bu evle uğraşıyorsunuz, kalbiniz yorulmuş. Biraz dinlenin.'],
    [N, 'Buketi yatağın ayak ucuna bırakıyor, monitördeki sayılara mühendisin makineye baktığı gibi bakıyor.'],
    [N, 'Salih’in gözü Tayfun’un yüzünde değil, ellerinde. Palto kolunun ağzında, kaşmirin üstünde ince, mavi bir toz var.'],
    ['tayfun', 'Babam derdi ki bahçıvanlar fazla şey bilir. Toprağı kazarlar, ne bulduklarını kimseye söylemezler. Babam bunu bir iltifat olarak söylerdi. Sanırım.'],
    [N, 'Salih’in eli yorganın üstünde yumruk oluyor ve monitördeki çizgi bir kez sıçrıyor.'],
    ['tayfun', 'On beşinde noter yalıda. Sonra her şey bitecek. Salih Usta da emekli olur, köyüne gider. Denize bakan bir ev, hiç merdiveni yok. Öyle anlatıyormuş herkese, değil mi?'],
    [N, 'Salih’in köyünü, merdivensiz evini bu odada bilen kimse yok; yalnızca Nermin, sen ve ilk hafta arabada o hikâyeyi dinleyen Kerem.'],
    [N, 'Tayfun kalp hastasının başında çakmağını açıp kapatıyor, tık. Hemşire kaş çatınca gülümseyip cebine koyuyor.'],
    [N, 'Mahzen anahtarlarından biri Tayfun’da, biri sende, üçüncüsü çilingirde “yedek”. O yedek şimdi kimin cebinde?', 'tayfun_anahtar'],
    [N, 'Kilit takılmasını sen istememiştin. Tayfun unutmamış; gözünde açık bırakılmış bir kapının küçük hesabı.', 'kilide_hayir'],
    ['tayfun', 'Siz de iyi dinlenin, bekçi. Bu hafta hepimiz çok yorulduk. Bazılarımız gece bile çalıştı.'],
    [N, 'Gece bile. Bu iki kelimeyi kimseye bakmadan, perdeye bakarak söylüyor.'],
    [N, 'Kerem’e yabancının izini anlatmıştın ve o sabah arabada Kerem’in telefonu titremişti. Tayfun bu cümleyi kimden duydu?', 'kereme_iz']],
    ipucu: 'Tayfun bir şey biliyor ve bunu sana göstermekten çekinmiyor. Ona elindekini göstermek de bir hamle, susmak da.',
    choices: [
      { t: 'Söyle: “İsmail’in defterini bulduk. Bin dokuz yüz yetmiş bir. Babanız.”', to: 'f4a', set: 'tayfuna_defter', adim: 'g6_havuz.tayfun' },
      { t: 'Sus. Kolundaki mavi tozu, ellerini, ayakkabılarını izle.', to: 'f4a', set: 'tayfuna_sus', adim: 'g6_havuz.tayfun', guven: { sir: +1 } },
      { t: 'Kapıyı aç: “Salih Usta’nın dinlenmesi lazım. Lütfen.”', to: 'f4a', set: 'tayfunu_kovdu', adim: 'g6_havuz.tayfun', guven: { salih: +1 } }] },

  f4a: { set: 'hastane', mood: 'hastane', on: ['salih', 'tayfun'], lines: [
    [N, 'Tayfun’un yüzü kımıldamıyor, ama cebindeki çakmağı tutan eli kaskatı. Bir saniye, iki.', 'tayfuna_defter'],
    ['tayfun', 'Bir bahçıvanın defteri. Gül budandı, erik aşılandı. Ne romantik. Babam yetmiş birde Ankara’daydı, biliyor musunuz? Hiç inmezdi o havuza. Kimse inmezdi.', 'tayfuna_defter'],
    [N, 'Ankara. İsmail’in defterinde yedinci gece Necdet Bey Ankara’ya gitmişti. Tayfun hangi geceyi sorduğunu bilmeden o geceyi biliyor.', 'tayfuna_defter'],
    [N, 'Tayfun kapıya yürüyüp eşikte duruyor ve sana dönüyor. İlk kez yüzünde hiç gülümseme yok.', 'tayfuna_defter'],
    ['tayfun', 'Defterler yanar, bekçi. Eski kâğıt çabuk tutuşur. Dikkat edin. O yalının tesisatı çok eski.', 'tayfuna_defter'],
    [N, 'Tayfun’un ince tabanlı, parlak siyah ayakkabılarına bakıyorsun. Bunlar karanlık merdiven inen ayakkabılar değil. Bu adam karanlıkta yürümez, yürütür.', 'tayfuna_sus'],
    [N, 'Kolundaki mavi tozu bir daha görüyorsun. Salih’in yorganını düzeltirken toz yorgana geçiyor: ince, mavi bir çizgi. İmza gibi.', 'tayfuna_sus'],
    [N, 'Orhan’ın kartvizitindeki leke, Hamdi’nin karttaki leke, şimdi Tayfun’un kolundaki. Alıcının mimarı ile satıcı aynı tozu taşıyor. Ne alaka?', 'tayfuna_sus'],
    [N, 'Kapıyı açıp eşikte duruyorsun. Tayfun bir an bakıyor, sonra gülümseyip buketi düzeltiyor ve paltosunun önünü ilikliyor.', 'tayfunu_kovdu'],
    ['tayfun', 'Haklısınız. Hasta dinlenmeli. Ben zaten çıkıyordum.', 'tayfunu_kovdu'],
    [N, 'Kapı kapanınca monitördeki sayılar iniyor. Salih titreyen başparmağıyla sana yukarı işareti yapıyor. Otuz yıldır kimseye yapmadığı belli.', 'tayfunu_kovdu'],
    [N, 'Salih gözüyle buketi gösteriyor: atın. Feride krizantemleri çöpe götürürken aralarından boş bir kart düşüyor. Üstünde sadece mavi bir parmak izi.']],
    next: 'f5' },

  f5: { set: 'hastane', mood: 'hastane', on: ['kerem'], sure: 10, lines: [
    [N, 'Koridorda Kerem, elinde iki karton bardak çay ve kolunun altında evden getirdiği bir yastıkla bekliyor; hastanenin yastıkları sertmiş.'],
    ['kerem', 'Merdivende Tayfun Bey’le karşılaştım. Beni görünce gülümsedi. Hiç böyle gülümsememişti. Bana “Aferin” dedi. Neye aferin, bilmiyorum.'],
    [N, 'Kerem yine ilk günkü bol ceketinde; kolları ellerinin yarısını örtüyor. Babasının ceketini giymiş çocuk gibi.'],
    [N, 'Kerem’in yüzü asılıyor; aferini hiç sevmemiş. Bir aferinin kaç anlama gelebileceğini bilen bir yüz bu.'],
    ['kerem', 'Bir de... Tayfun Bey’in avukatı mahkemeye başvurmuş. Şerhi kaldırmak için. Duruşma on üç kasımda. Yani üç gün sonra. Bir yargıç “aslı yok” derse şerh kalkar, on beşinde imza.'],
    ['kerem', 'Sözleşmeni getirmiştim, hatırlıyor musun? Bekçilik. Bir maddesi var: “Bekçi taşınmazın aleyhine sonuç doğuracak bir durumu emlakçıya bildirir.” Ben de şimdi bildiriyorum: bu satışın aleyhine çok şey var.', 'kerem_sozlesme'],
    [N, 'Pencerenin önündesiniz. Kerem çayını içmiyor, bardağı avuçlarında çevirip duruyor.'],
    ['kerem', 'Orhan Bey’i tanıyor musun? Ben tanımıyorum. Alıcının mimarı diye geldi, ama alıcının temsilcisi onu hiç anmıyor. Garip değil mi? Ben de garip olan her şeyi bir dosyaya koyarım. Dosyam kalınlaşıyor.'],
    [N, 'Kerem bir gece kıskandığını söylemişti. Bu akşam yüzünde kıskançlık yok; bir şeyi düzeltmek isteyen birinin yüzü var.', 'kerem_disarida']],
    ipucu: 'Kerem bir şey yapmak istiyor. Ona bir iş verirsen bir ortak, bir nöbet verirsen bir dost kazanırsın; onu dinlenmeye gönderirsen, kendi başına ne yapacağını bilmezsin.',
    choices: [
      { t: '“Teras Mimarlık’ı araştır. Kimin şirketi, kimin ortağı.”', to: 'f5a', set: 'kerem_arastir', adim: 'g6_havuz.kerem', guven: { kerem: +1 } },
      { t: '“Bu gece Salih’in yanında sen kal. Ben yalıya döneyim.”', to: 'f5a', set: 'kerem_nobet', adim: 'g6_havuz.kerem', guven: { salih: +1 } },
      { t: '“Eve git, dinlen. Yarın konuşuruz.”', to: 'f5a', set: 'kerem_eve', adim: 'g6_havuz.kerem', varsayilan: true }] },

  f5a: { set: 'hastane', mood: 'hastane', on: ['kerem'], lines: [
    ['kerem', 'Teras. Kartviziti bende de var. Ticaret sicilini çekerim. Bir avukat arkadaşım var, Zeynep. Okuldan. Bana bir iyilik borçlu. Yani ben ona borçluyum ama o bunu bilmiyor.', 'kerem_arastir'],
    [N, 'Kerem bir işe ilk kez bu kadar hızlı sarılıyor. Parmakları ekranda uçuyor; yüzünde emlakçı değil, dedektif ateşi.', 'kerem_arastir'],
    ['kerem', 'Ben mi? Gece? Hastanede? Tamam. Olur. Karanlıktan korkarım ama hastaneler hiç kararmaz. En aydınlık yerler. Burada korkmam.', 'kerem_nobet'],
    [N, 'Kerem yastığı Salih’in başının altına yerleştirirken Salih bir şey mırıldanıyor, Kerem kızarıyor. Ne dediğini söylemiyor.', 'kerem_nobet'],
    [N, 'Kerem yastığı Feride’ye verip asansöre yürüyor. Bir kere dönüp bakıyor. El sallamıyor; sadece bakıyor.', 'kerem_eve'],
    [N, 'Asansörün kapısı kapanmadan Kerem’in telefonu çalıyor. Ekrana bakınca yüzü değişiyor, açmıyor ve kapı kapanıyor.', 'kerem_eve'],
    [N, 'Taksinin camından şehir ışıkları akıyor, Nermin’in odasındaki lavanta demetleri gibi dönüyor. Yorgunluk insanı şair yapıyor valla.'],
    [N, 'Akşam hastanenin önünden taksiye biniyorsun. Yalının bahçesi karanlık; kulübenin ışığı otuz yılda ilk kez yanmıyor.'],
    [N, 'Mahzende biri bekliyor. Bugün tepsisi inmedi, bugün kimse ona havayı yazmadı.']],
    next: 'f5b' },

  f5b: { set: 'hastane', bolum: 'Hastane bahçesi', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride kolundan tutup seni hastane bahçesinde, yaprakları dökülmüş bir ıhlamurun altındaki soğuk, demir banka oturtuyor.'],
    ['feride', 'Bir dakika. Yalnızca bir dakika. Yukarıda konuşamadım. Salih Usta’nın yanında ağlamak istemedim. Doktor heyecan yok dedi.'],
    [N, 'Ağlamıyor. Ellerini dizlerinin arasına sıkıştırmış ve nefesi buhar olup çıkıyor; bir süre yalnızca o nefesi izliyorsun.'],
    ['feride', 'Annem bir bahçıvanın kayığıyla kaçmış. On yedi yaşında. Bir sarnıçtan. Sonra yan eve gelip oturmuş ve kırk yıl bir şey söylememiş. Bana bile. En çok bana.'],
    ['feride', 'Ben ona hep kızardım, biliyor musun? Neden hiç bir yere gitmiyoruz, neden dedem yok, neden bayramlar bu kadar sessiz. O da hep susardı. Şimdi o susmaların hepsi bir cümle oluyor. Kulağımda.'],
    [N, 'Annesinin adını ona sen söylemiştin, bir çırpıda. Şimdi omzunu omzuna dayıyor. Kızgınlık geçmiş, yorgunluk kalmış.', 'feride_soyledi'],
    [N, 'Kutuları birlikte açmıştınız. Şimdi Feride o gece fotoğrafları tutan elini iki elinin arasına alıp ısıtır gibi tutuyor.', 'birlikte_aradi'],
    [N, 'O adı kendi ağzından söylemesini beklemiştin. Şimdi bir şey daha söyleyecek, yine bekliyorsun. Beklemen ona iyi geliyor.', 'feride_bekledi'],
    ['feride', 'Bu hafta bitince ne yapacaksın? Bekçilik bitince. Bir yere gideceksin, değil mi? Başka bir evin başka bir mahzeni.'],
    [N, 'Cevap vermeni beklemeden başını omzuna bırakıyor. Saçında hastane koridorunun kokusu, altında lavanta var; annesinin, halasının lavantası.'],
    ['feride', 'Gitme demiyorum. Henüz. Bir hafta önce tanımıyordum seni. İnsan bir hafta tanıdığı birine gitme demez. Değil mi? Demez.'],
    [N, 'Ihlamurda bir kuş kıpırdıyor, taksi korna çalıyor. Feride kalkıyor, elini uzatıyor; sen kalktıktan sonra da bırakmıyor.']],
    next: 'f6' },

  f6: { set: 'mahzen', bolum: 'Akşam', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Mutfakta tepsiyi sen hazırlıyorsun: yoğurt, ekmek, iki zeytin, Salih’in sakladığı lokumdan biraz. Kenara da Salih gibi bir dal lavanta.'],
    [N, 'Havayı Salih gibi büyük harflerle yazmaya çalışıyorsun, beceremiyorsun. Kendi harflerinle: “Bugün açık. Akşam serin. Salih hastanede ama iyi.”'],
    [N, 'Mahzen kapısı, birinci, ikinci, üçüncüyü atla. Elinde tepsiyle atlamak zor; çorba değil ama yoğurt tasın kenarından taşıyor.'],
    [N, 'Salih’in yokluğunda seni Tayfun’un kilidi karşılıyor. Anahtar dönerken ses çıkarıyor; bu evdeki tek yağlanmamış şey.', 'tayfun_anahtar'],
    [N, 'Nermin kapının eşiğinde seni bekliyormuş. Tepsiye değil yüzüne bakıyor, sonra kâğıdı okuyor: Salih hastanede ama iyi.'],
    ['nermin', 'Ama iyi. Otuz yıldır her kâğıtta bir “ama” arardım. Salih hiç “ama” yazmazdı. Sen yazdın.'],
    [N, 'Kâğıdı göğsüne bastırıyor, sonra tepsiyi alıp tezgâhın yanına bırakıyor ama dokunmuyor; elleri titriyor.'],
    ['nermin', 'Kompresörü duydum. Sabah. Tezgâhın telleri titredi. Sonra sustu. Sonra ambulans. Ambulansın sesini otuz yılda üç kez duydum. Her seferinde birinin öldüğünü öğrendim.'],
    ['nermin', 'Gitmek istiyorum. Onu görmek. Bir hastaneye. Işık, insanlar, koridorlar. Gidemem. Biliyorum gidemem. Ama bir yolu olmalı. Otuz yıldır her şeyin bir yolunu buldum. Bunun da olmalı.'],
    [N, 'Nermin bir adım yaklaşıyor. Eşiğin çizgisine kadar, bir adım ötesine değil.']],
    next: 'g6kanit' },

  // Mini oyun (kanıt): Nermin Salih’ten bir işaret istiyor. Salih’in notu f3a’da her yolda verildi.
  g6kanit: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Ondan bir şey getirdin mi? Kâğıdını değil, senin kâğıdın bu. Onun bir şeyini. İyi olduğunu ben göreyim.']],
    ipucu: 'Nermin otuz yıldır Salih’in iyi olup olmadığını yazısından okur.',
    oyun: { tur: 'kanit', kim: 'nermin', soru: 'Nermin’e ne gösteriyorsun?', esyalar: [
      { id: 'not', ad: 'Salih’in notu', t: 'Hastanede yastığının altından çıkardı. Büyük, titrek harfler: “NERMİN. İYİYİM. BASMA.”', sonuc: 'dogru', tepki: 'Nermin kâğıdı ışığa tutuyor. Harflerin üstünde parmağını gezdiriyor. “Titrek” diyor. “Ama büyük. Büyük yazıyorsa iyidir.”' },
      { id: 'foto', ad: 'Salih’in hastane fotoğrafı', t: 'Telefonunda. Salih yastıklara yaslanmış, burnunda hortum, kolunda serum.', sonuc: 'yanlis', tepki: 'Nermin ekrana bakıp gözünü kapatıyor. “Kapat” diyor. “Görmek istediğim bu değildi.”' },
      { id: 'lavanta', ad: 'Tepsideki lavanta', t: 'Salih gibi koydun. Gülün dibinden kopardın.', sonuc: 'komik', tepki: 'Nermin lavantayı kokluyor. “Bahçeden” diyor. “Ama lavanta Salih’in iyi olduğunu söylemez. Lavanta hep iyidir.”' }],
      sonucMetni: { dogru: 'Nermin kâğıdı tezgâhın kenarına, kirkitin yanına koyuyor. Elleri titremiyor artık.', yanlis: 'Nermin sırtını dönüyor. Tezgâhın tellerine dokunuyor, çalmıyor.', komik: 'Nermin gülüyor; kısa, burnundan. Ama gözü hâlâ soru soruyor.' } },
    choices: [
      { t: 'Nermin Salih’in iyi olduğuna inandı.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_nermin_inandi', adim: 'g6_yan.nermin' },
      { t: 'Nermin’in içi rahatlamadı.', to: 'g6kanit_kotu', set: 'g6_nermin_kaygili' }] },

  g6kanit_iyi: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Basma. Otuz yıldır bana bunu yazan tek kişi. Hastaneden bile yazmış.'],
    [N, 'Kâğıdı katlayıp göğsüne değil, bileğindeki düğümün altına sıkıştırıyor.']],
    next: 'f6k' },

  g6kanit_kotu: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin tezgâhın başına dönüyor, kirkiti alıyor, bırakıyor. Bir kere, bir kere daha.'],
    ['nermin', 'Bir hortum, bir serum. Ambulansın sesi gibi. Bunu da üç kere gördüm.']],
    next: 'f6k' },

  f6k: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Senin ve Nermin’in bileğindeki söz düğümlerine ikiniz de bakıyorsunuz. Bir hafta, demişti; bugün üçüncü gün.', 'nermine_soz'],
    [N, 'Nermin tepsideki lavantayı kokluyor. “Salih her sabah getirirdi. Kokusundan bahçeden mi pazardan mı anlardım. Bu bahçeden, gülün dibinden.”'],
    [N, 'Tezgâhtaki yarım halıda, merdivenin başındaki fenerli figürün yanına son iki günde iri, şapkalı, bir bastona dayanmış bir gölge eklenmiş.']],
    ipucu: 'Nermin Salih’e ulaşmak istiyor. Gece onu denize çıkarabilir, sesini getirebilir ya da onunla kalıp bekleyebilirsin.',
    choices: [
      { t: '“Kayıkla çıkalım. Hastaneyi denizden görürsün.”', to: 'f6a', set: 'nermin_kayik', adim: 'g6_havuz.gece' },
      { t: 'Telefonu çıkar, Salih’i ara, Nermin’e uzat.', to: 'f6a', set: 'telefon_salih', adim: 'g6_havuz.gece', guven: { salih: +1 } },
      { t: '“Bu gece seninle dokuyayım. Yirmi bir vuruşu bana da öğret.”', to: 'f6a', set: 'dokudu', adim: 'g6_havuz.gece', guven: { iz: +1 } }] },

  f6a: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kayıkhanenin karanlığında küreklere bakıyor. Otuz yıl bu kıyıdan öteye geçmedi. Hastane ise burnun ötesinde.', 'nermin_kayik'],
    [N, 'Nermin bir an susup hırkasını toplayıp dehlize yürüyor. Dönüp bakmıyor; geleceğini biliyor.', 'nermin_kayik'],
    ['nermin', 'Salih her gece kayığı yağlar. Bilmezsin. Her gece. Benim için. Bu gece ben onun için kürek çekeceğim.', 'nermin_kayik'],
    [N, 'Telefon üç kere çalıyor, dördüncüde Salih’in boğuk sesi. Nermin telefona yılana bakar gibi bakıyor; alıyor ama kulağına götürmüyor.', 'telefon_salih'],
    ['nermin', 'Salih? Benim. Evet. Yukarıda hava... Hayır. Sen söyle. Sen söyle bana havayı.', 'telefon_salih'],
    [N, 'Hoparlörden, makinelerin bip sesleri arasından Salih: “Açık. Yıldız var. Yarın güneşli.” Nermin gözlerini kapatıyor.', 'telefon_salih'],
    [N, 'Otuz yıldır kâğıtla konuşan iki insan ilk kez telefonla konuşuyor ve bir süre kimse bir şey söylemiyor. Hat açık; iki nefes.', 'telefon_salih'],
    [N, 'Nermin tezgâha oturup yanındaki tabureyi gösteriyor, kirkiti eline veriyor. Ağır, ahşap, ucu otuz yılın elleriyle parlamış.', 'dokudu'],
    ['nermin', 'Bir düğüm. Bir daha. Sıra bitince kirkiti al. Yirmi bir. Ama sayma. Say ama sayma. Nefes gibi. Eşit. Annem derdi ki acele eden halının deseni kayar.', 'dokudu'],
    [N, 'İlk vuruşun aceleci, ikincisi daha da. Nermin elini elinin üstüne koyuyor; üçüncüyü birlikte vuruyorsunuz. Dördüncü, beşinci, ritim oturuyor.', 'dokudu'],
    [N, 'Yirmi birin sonunda Nermin kirkiti bırakıyor. “Şimdi farkı duyacaksın. O aceleci sesi bir daha duyunca benim olmadığını bileceksin.”', 'dokudu'],
    ['nermin', 'Salih’in notu tezgâhta. Basma. Bu gece o kâğıda bakarak dokuyacağım.', 'g6_nermin_inandi'],
    [N, 'Nermin bir an telefonuna, sonra kapıya bakıyor. Hastane fotoğrafı aklından çıkmıyor; yüzünden belli.', 'g6_nermin_kaygili']],
    route: [['nermin_kayik', 'f7k'], ['', 'f7p']] },

  f7k: { set: 'iskele', bolum: 'Gece, denizde', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Beyaz kayık kayıkhaneden süzülüyor; Nermin küreklerde, sen kıçta, elinde sönük fener. Su kapkara, ağır, ılık.'],
    [N, 'Nermin kürekleri otuz yılın ustalığıyla sessizce çekiyor ve küreğin her inişinde su yalnızca iç çekiyor.'],
    [N, 'Işıkları sönük yalıların önünden geçiyorsunuz. Nermin başını hiç kaldırmıyor, hep suya bakıyor.'],
    [N, 'Burnu dönünce yamaçta pencereleri yanık beyaz bir bina beliriyor: hastane. Bir sürü pencere var ve hangisinin Salih’inki olduğunu bilmiyorsunuz.'],
    [N, 'Nermin kürekleri bırakıyor, kayık sallanıyor. Otuz yıldır gün ışığına bakamayan biri bir binanın bütün ışıklarına tek tek bakıyor.'],
    ['nermin', 'Hangisi olursa olsun. Hepsine bakarsam birine bakmış olurum.'],
    [N, 'Dönüşte Nermin kürekleri bırakıp parmağını dudağına götürüyor. Deniz duvarında, suyun hemen üstünde küçük, beyaz bir fener ışığı.'],
    [N, 'Işık kayaların arasında kıpırdayıp duvarın içine girer gibi kayboluyor. Yanında suyun üstünde ışıksız bir tekne bağlı.'],
    ['nermin', 'Orada bir delik yok. Otuz yıldır o duvarın önünden geçiyorum. Orada delik yoktu.'],
    [N, 'Kayık akıntıyla duvara kayıyor. Ay ışığında gri bir teknenin kıçında, kancada lacivert bir yağmurluk asılı.'],
    [N, 'Teknenin adı kıç aynasına beyaz, köşeli, cetvelle çizilmiş gibi eşit aralıklı harflerle yazılmış: TERAS.']],
    ipucu: 'Işık bir deliğe girdi. Yaklaşırsan ne olduğunu görürsün; ama Nermin’i de oraya götürmüş olursun.',
    choices: [
      { t: 'Kürekleri al. Sessizce yaklaş.', to: 'f8', set: 'yaklasti', adim: 'g6_yan.kayik', guven: { sir: +1 } },
      { t: 'Nermin’in yüzüne bak. Geri dön, onu odasına götür.', to: 'f8', set: 'nermin_icin_dondu', adim: 'g6_yan.kayik', guven: { salih: +1 } }] },

  f7p: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Taş duvarlar dünyanın seslerini yutmuş. Sadece sobanın nefesi ve çok uzakta denizin duvara vuruşu.'],
    [N, 'Gece yarısına bir saat var. Nermin’in odası sıcak, soba çıtırdıyor ve lavanta demetleri tavanda dönüyor.'],
    [N, 'Bir saat geçti, Nermin hâlâ telefonun kara ekranına bakıyor. Bir daha aramak istiyor ama sormuyor. Salih’in uyuması lazım.', 'telefon_salih'],
    [N, 'Parmak boğumların kirkitten sızlıyor. Nermin gülümsüyor: “Benimkiler de öyle sızlardı. Sonra sızlamayı unuttular.”', 'dokudu'],
    [N, 'Nermin demir kapağa, halasının kapısına, kenarındaki küçük kilit deliğine bakıyor.'],
    ['nermin', 'Bu kapağın öbür yüzü sarnıç. Annem öyle derdi. Elli beş yıldır kimse açmadı. Ben açmak istemedim. Şimdi bir yabancı öbür taraftan açmaya çalışıyor ve ben, garip, kıskanıyorum. Halamın kapısı. Benim açmam lazımdı.'],
    [N, 'Kulağını kapağa dayıyorsun. Öbür taraftan ses gelmiyor ama demir ılık; sobanın değil, başka bir şeyin ılıklığı.'],
    [N, 'Yonca başlı, L çizikli anahtar cebinde. Kilit deliğine bakıyorsun; boyu tutuyor, tutuyor gibi.', 'anahtar_aldi'],
    [N, 'L çizikli anahtar Feride’nin boynunda ve bu kilide uyacak gibi duruyor. Telefona uzanıyorsun, saatin geç olduğunu fark ediyorsun.', 'anahtar_feridede'],
    [N, 'Anahtar Feride’nin dikiş kutusunda, sözlüklerin arkasında. Kutu bir yokuş ötede, bu kilit burada.', 'anahtar_kutuda'],
    [N, 'Saat on bir buçuk. Nermin tezgâha dönüyor: “Onun sesini bu gece benim sesim örtsün.” Sen üçüncü basamağı kontrole çıkıyorsun.']],
    next: 'f8' },

  f8: { set: 'mahzen', bolum: 'Gece yarısı', mood: 'gergin', on: [], delil: 'mavi_tebesir', lines: [
    [N, 'Dönüşte Nermin hiç konuşmuyor. Ellerini dizlerinde birleştirmiş, kayığın dibine bakıp bir şeyi ölçüp biçiyor.', 'nermin_kayik'],
    [N, 'Kayık sessizce dönüyor, Nermin odasına geçiyor. Sen merdivenin üçüncü basamağının önünde duruyorsun.', 'nermin_kayik'],
    [N, 'Fenerin ışığında tebeşir çarpısı ve yanında o daire var. Daire bu akşam kalın, kesin, tek bir hareketle yeniden çizilmiş.'],
    [N, 'Feneri yaklaştırınca rengini seçiyorsun: beyaz değil, açık bir mavi. Marangoz tebeşiri. Salih’in kutusunda sadece beyaz tebeşir var.'],
    [N, 'Orhan’ın kalemindeki mavi toz, kartvizitindeki leke, Tayfun’un kolundaki iz ve şimdi burada, bu basamakta, bir daire.', 'orhani_durdurdu'],
    [N, 'Orhan’ın güverte ayakkabısının ökçesinde de mavi toz vardı. Bugün o ayakkabıları giymedi; neden?', 'ayakkabiyi_sordu'],
    [N, 'Hamdi’nin attığı kartvizitin köşesinde de mavi bir leke vardı; boya mı tebeşir mi, demişti.', 'hamdiye_sordu'],
    [N, 'İlk sabahın fotoğrafını açıyorsun. Fenerde beyaz görünen daireyi büyütüyorsun. Kenarları mavi.', 'izi_cekti'],
    [N, 'Daire bir ölçü noktası. Biri bu basamağı ölçmüş, plana işlemiş. Onun için bu basamak kural değil, koordinat.'],
    [N, 'Aşağıdan, dehlizin ağzından taşın üstünde kayan bir ayakkabının sesi geliyor, sonra duruyor. Biri seni duymuş.']],
    ipucu: 'Basamakta bir kanıt, dehlizde bir insan. Kanıtı alırsan elinde kalır; beklersen yüzünü görebilirsin; birini çağırırsan yalnız olmazsın.',
    choices: [
      { t: 'Bıçağın ucuyla tebeşirden kazı, bir zarfa koy.', to: 'f9', set: 'tebesir_aldi', adim: 'g6_havuz.tebesir', guven: { sir: +1 } },
      { t: 'Feneri söndür. Karanlıkta, merdivende bekle.', to: 'f9', set: 'pusu', adim: 'g6_havuz.tebesir' },
      { t: 'Kerem’e mesaj at: “Gel. Hemen. Mahzen.”', to: 'f9', set: 'tanik_cagirdi', adim: 'g6_havuz.tebesir', guven: { kerem: +1 } }] },

  f9: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Mavi tozu bıçakla kazıyıp zarfa, Orhan’ın kartvizitinin yanına koyuyorsun. Zarf biraz ağırlaşıyor.', 'tebesir_aldi'],
    [N, 'Feneri söndürüyorsun, karanlık üstüne çöküyor. Sırtın merdivenin soğuk taşında. Kalbin kulağında kirkit gibi.', 'pusu'],
    [N, 'Mesaj okunuyor, üç nokta, cevap: “Geliyorum. Işık tut.” Bir dakika sonra: “Korkuyorum ama geliyorum.”', 'tanik_cagirdi'],
    [N, 'Dehlizin ağzında yere tutulmuş bir el feneri beliriyor ve arkasında, alçak tavan yüzünden iki büklüm olmuş iri, kapüşonlu bir gölge var.'],
    [N, 'Bir yağmurluk hışırtısı, ıslak kumaşın taşa sürtünmesi. Önce deniz kokusu, sonra o tanıdık yabancı koku: tıraş losyonu.'],
    [N, 'Gölge mahzene doğru bir adım atıp duruyor ve feneri kaldırıyor; ışık merdivene, üçüncü basamağa, oradan sana çarpıyor.'],
    [N, 'Gözlerin kamaşıyor. Işığın arkasında yüz yok, yalnızca bir kapüşon ve iki el var; ellerden birinde uzun, ince, ucu beyaz tozlu bir keski.'],
    [N, 'Bir saniye ikiniz de kımıldamıyorsunuz. Arkada, Nermin’in kapısının ardında kirkit susmuş; Nermin de duymuş, o da bekliyor.']],
    ipucu: 'Bu saniye uzun sürmeyecek. Peşine düşersen bir iz, kapıyı tutarsan bir insan, adını söylersen bir yüz kazanabilirsin.',
    choices: [
      { t: 'Üstüne yürü. Dehlize kadar kovala.', to: 'f9a', set: 'kovaladi', adim: 'g6_havuz.golge', guven: { sir: +1 } },
      { t: 'Nermin’in kapısının önüne geç. Sırtını kapıya daya.', to: 'f9a', set: 'kapiyi_tuttu', adim: 'g6_havuz.golge', guven: { salih: +1 } },
      { t: 'Sakin sesle seslen: “Orhan Bey?”', to: 'f9a', set: 'adini_seslendi', adim: 'g6_havuz.golge', guven: { sir: +1 } }] },

  f9a: { set: 'mahzen', mood: 'gergin', on: ['kerem?tanik_cagirdi'], lines: [
    [N, 'Merdivenden atlıyorsun, üçüncüyü atlamayı unutmadan. Gölge dönüp dehlize dalıyor ve feneri sallanıp duvarlara çarparak sönüyor.', 'kovaladi'],
    [N, 'Dehliz zifiri karanlık; önünde ayak sesleri ve su. Başını tavana çarpıyorsun. Öndeki adam da çarpıp kısık bir erkek sesiyle söyleniyor.', 'kovaladi'],
    [N, 'Rıhtıma çıktığında tekne uzaklaşmış. Ama çamurda net bir iz: balık kılçığı taban, ökçesinde mavi toz.', 'kovaladi'],
    [N, 'Bu sabah kahverengi deri ayakkabılarla gelmişti; gece işi için güverte ayakkabılarını giymiş.', 'kovaladi'],
    [N, 'Nermin’in kapısının önüne geçip sırtını dayıyorsun. Öbür yüzde onun sırtını hissediyorsun. Bir kapının iki yüzündesiniz.', 'kapiyi_tuttu'],
    [N, 'Gölge bir adım daha atıp duruyor. Bir kapıyı tutan birini görüp bir şey hesaplıyor, sonra geri çekiliyor ve dehliz onu yutuyor.', 'kapiyi_tuttu'],
    [N, 'Kapının öbür yüzünden Nermin’in fısıltısı geliyor: “Salih de böyle dururdu. Ama hiç kimse gelmedi. Otuz yıl, hiç kimse.”', 'kapiyi_tuttu'],
    [N, 'Adı duyunca gölge donuyor, kapüşonlu baş bir an sana dönüyor. Adıyla çağrılan adamın o küçük, kaçınılmaz hareketi.', 'adini_seslendi'],
    [N, 'Sonra fener sönüyor; koşan adımlar, su, uzakta bir motor. Ama o an yeterliydi, çünkü bir yabancı kendi adını duyunca dönmez.', 'adini_seslendi'],
    [N, 'Kerem merdivenin başında telefonun ışığını tutuyor; eli titriyor, ışık titriyor, ama tutuyor. “Işık tutmak benim yeteneğim” demişti.', 'tanik_cagirdi'],
    ['kerem', 'Kimdi? Gördün mü? Ben bir gölge gördüm. Kapüşonlu. Yemin ederim gördüm. Bir kişi değil miydi? Bir kişiydi.', 'tanik_cagirdi'],
    [N, 'Mahzen yeniden sessiz, ama fıçıların arkasından, yabancının geldiği yerden, daha önce hiç esmeyen soğuk bir hava esiyor.'],
    [N, 'Denizde, duvarın dibinde gördüğün ışık geliyor aklına. Esinti oradan geliyor: bir ucu denizde, bir ucu bu evin altında bir delik.', 'yaklasti'],
    [N, 'Nermin’in yüzü için geri dönmüştün ve yabancı bu gece buraya kadar gelmiş. Belki beklemen gerekirdi. Belki Nermin’in yüzü daha önemliydi.', 'nermin_icin_dondu']],
    next: 'f10' },

  f10: { set: 'mahzen', mood: 'gece', on: ['nermin', 'kerem?tanik_cagirdi'], son: true, lines: [
    [N, 'Dehlizin ortasında, sağ duvarda bir delik açılmış. Sökülen taşlar yerde, harç tozu çamura kar gibi yağmış.'],
    [N, 'Delik eğilerek geçilecek kadar büyük. İçeriden serin, yosun kokulu hava ve bir ses: damla, damla. Bir sarnıcın kalbi.'],
    [N, 'Nermin arkanda, odasından çıkmış; yalınayak, kirkiti bir silah gibi tutuyor ve deliğe bakan yüzü bembeyaz.'],
    ['nermin', 'Halamın odası. Elli beş yıl. Ve bir yabancı duvarı yıkarak girdi.'],
    [N, 'Feneri deliğe tutuyorsun. Önce karanlık, sonra aşağı inen dar bir taş merdiven ve dibinde kımıltısız, kapkara su.'],
    [N, 'Dün ızgaradan baktığın merdiven, parmaklık, sahanlık işte; bu sefer öbür taraftan. Parmaklık sökülmüş, yerde yatıyor.', 'havuza_bakti'],
    [N, 'Dün gece attığın taş, şimdi o basamaklardan birinin dibinde, yosunun içinde olmalı.', 'tas_atti'],
    [N, 'Planın kenarındaki yazı geliyor aklına: SARNIÇ, KURU KISIM. Orhan bu odayı girmeden çizmişti ve bu gece girmeye çalıştı.', 'plani_gordu'],
    [N, 'Su sütunlu, taş bir kubbenin altını dolduruyor. Işığın varamadığı köşeler var; su feneri yutuyor, geri vermiyor.'],
    [N, 'Suyun öbür yanında, sudan bir metre yüksekte kuru bir sahanlık. Üstünde çocuk boyunda küçük, demir bir kapı. Asma kilidi paslı ama yerinde.'],
    [N, 'Yabancı o kapıya ulaşamamış, ya da bu gece yetişememiş; sahanlığa giden taş yolun bir parçası çökmüş ve arada bir kulaç su kalmış.'],
    [N, 'Bu kapı Nermin’in odasındaki demir kapağın öbür yüzü olmalı: halamın kapısı. Kilidi Feride’nin annesinin anahtarını bekliyor.', 'anahtar_kutuda'],
    [N, 'Cebindeki anahtarı avucuna alıyorsun; yonca başı soğuk, bu kilide yetecek kadar küçük, yetecek kadar eski.', 'anahtar_aldi'],
    [N, 'Feride’nin boynundaki anahtar bir yokuş ötede, bir kadının göğsünde bu kilidi bekliyor.', 'anahtar_feridede'],
    [N, 'Feneri kaldırınca ışık sahanlığın üstündeki duvara tırmanıyor ve kubbenin eğrisinde, taşın üstünde büyük, beyaz harfler beliriyor.'],
    [N, 'Boya değil, kireç; parmakla, avuçla sürülmüş. Harfler eğri ama okunuyor. Elli beş yıldır karanlıkta okunmayı bekliyor.'],
    [N, '“LEMAN BURADA KALDI.”'],
    [N, 'Altında daha silik yedi çentik: yedi gün. Üçüncü basamaktaki yüzlerce çentiğin ilk atası. Bu evde gün saymayı ilk öğrenen kız.'],
    [N, 'Nermin’in elinden kirkit düşüyor, taşın üstünde yuvarlanıp deliğin ağzında duruyor.'],
    [N, 'Kaldı. Yaşadı mı demek, öldü mü? Defter birini söylüyor; bu duvar, bu su, bu soğuk öbürünü.'],
    [N, 'Kerem arkanda bir şey fısıldıyor, dua mı küfür mü belli değil. Işığı harflerin üstünde titreyip iniyor. Okumak istemedi ama okudu.', 'tanik_cagirdi'],
    [N, 'Ve suyun üstünde, sahanlığın dibinde, fenerin ışığının ucunda küçük, kırmızı, yarı batmış bir şey yüzüyor. Bir kurdele.']],
    gelecek: 'Gelecek bölüm: Kilitli Oda. Kilitli kapının ardında elli beş yıllık bir oda var. Yabancı bir kez geç kaldı. İkinci kez kalmayacak.' }
} };
