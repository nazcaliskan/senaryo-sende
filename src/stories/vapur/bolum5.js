import { N } from '../_ortak.js';
import { komiser, suat } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 5: "Noktasız Mektup"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: oyuncunun evi, şafak (romanın ilk bölümü) -> Nişantaşı, büronun önü (muhabirler) -> Av. Suat Demirel’in bürosu
// (mühürlü zarf açılır: Cemal’in mektubu; vasiyet taslağı) -> büronun koridoru (Sevim, Bora) -> Teşvikiye sokakları
// (Komiser) -> Karaköy iskelesi, mühürlü vapur (Kemal Usta, Metin; akşam) -> gece telefonu: Kaptan Hayri (bölüm sonu).
// MEKÂNLAR: apartman (Moda’daki ev), sokak (Nişantaşı, Teşvikiye), avukat_burosu (Nişantaşı’nda eski bir apartmanın
//   dördüncü katı: maun masa, yeşil abajur, duvarda deniz manzaralı yağlıboya, pencere kenarında bir kafes kuş),
//   vapur_guverte (Karaköy iskelesinde polis şeridiyle çevrili Nilüfer Hanım’ın güvertesi ve dibindeki iskele babası).
// YENİ KARAKTER: suat (Av. Suat Demirel, Cemal’in yirmi iki yıllık avukatı; altmışlarında, kalın çerçeveli gözlük,
//   sözcüklerini tartarak konuşur, her cümleden önce gözlüğünü siler). komiser 3. bölümden.
//
// Önceki bölümlerden okunan bayraklar: anlasma / yazacagim / pazarlik, bora_soz / bora_ret / bora_kapi_sordun,
//   kapiyi_actin / kapidan_konustun / komiseri_aradin, pano_nazli / pano_vakif / pano_telefon, metinle_yurudun /
//   baba_sordun / eve_kostun, istifa / uc_gun / tarik_soz, feride_anlattin, avukat_istedin, sorgu_kemal / sorgu2_kemal,
//   metinle_gittin, ece_ozur, tanistin.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   cumle_ilk / cumle_baba / cumle_yok        Nazlı’ya romandan hangi cümleyi yazdın
//   basina_sustun / basina_konustun / sevimle_girdin   büronun önündeki muhabirler
//   taslak_gordun / yazi_karsilastir / nazliya_ne_zaman  Suat Bey’e ne sordun
//   sevime_soz / sevime_ret / sevime_defter   koridorda Sevim
//   bora_gercek / bora_yarim / bora_sustun    Bora’ya mektuptan ne söyledin
//   komiserle_yurudun / tek_yurudun           büronun çıkışında
//   kemale_soyledin / metine_soyledin / nazliya_soyledin   mektubu ilk kime söyledin (nazliya_soyledin: Nazlı 2003’ü öğrendi)
//   guvertede_kaldin / metin_anlatti / iskeleden_gittin     akşam mühürlü vapurun güvertesinde
//   hayriye_evet / hayriye_simdi / hayri_komisere          Kaptan Hayri’nin gece telefonu
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk (gece yarısına on kala Kaptan arıyor); görev v5_mektup, yan v5_yan.
//   e2 süreli karar (8 sn, varsayılan basina_sustun).
//   e3 bölündü -> g5kanit (kanıt): Suat Bey’e “vapurdaki gazeteci” olduğunu göster (e-posta, Komiser her yolda doğru) -> g5_suat_inandi / g5_suat_suphe (e3b’de) -> e3m (mektup)
//   e7 bölündü -> g5cay (sıra): Kemal Usta’nın karışık sayılmış demleme kuralları -> g5_cay_dogru / g5_cay_karisik (6. bölüm f5’te) -> e7m
//   e8a/e8b/e8c -> g5metin (sohbet): dönüş vapurunda Metin yazıyor, Kuzguncuk ve babası -> g5_kuzguncuk_soz / g5_kuzguncuk_tedirgin (6. bölüm f2’de) -> e8x
//   e8x: 4. bölümün g4_ece_* sonuçları okunur. Uzun konuşma: e3b (Suat, Komiser, Sevim, Bora). Monologlar anlatıcı satırlarıyla bölündü.

export const cast = { komiser, suat };

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Gece yarısı Nazlı kapına romanının ilk bölümünü bıraktı. Daktilo yazısı.'],
    ['Kapıyı açtın. Nazlı panonun ortasını gördü.', 'kapiyi_actin'],
    ['Kapıyı açmadın. Zarf eşikte kaldı, nefesi kapının ardında.', 'kapidan_konustun'],
    ['Önce Komiser’i aradın, sonra kapıyı açtın.', 'komiseri_aradin'],
    ['Komiser’e söz verdin: zarf birlikte açılacak, izinsiz tek kelime yok.', 'anlasma'],
    ['Komiser’le pazarlık ettin: zarfın bir kopyası sende kalacak.', 'pazarlik'],
    ['Bora anlattı: babasının kapısının önünde dört kez katlanmış bir peçete.', 'bora_kapi_sordun']],
  gorevler: [
    { id: 'v5_mektup', ad: 'Noktasız mektup', alt: 'Bir ölünün sana yazdığı mektup bugün açılıyor. Okumak yetmez; kimin ne bildiğini bul.',
      adimlar: [{ id: 'suat', ad: 'Avukata muhatap olduğunu göster' }, { id: 'soru', ad: 'Avukata bir şey sor' }, { id: 'cay', ad: 'Kemal Usta’nın çayını demle' },
        { id: 'haber', ad: 'Mektubu birine söyle' }, { id: 'metin', ad: 'Metin’e cevap ver' }], gerek: 3,
      odul: { set: 'v5_mektup', guven: { komiser: +1 }, not: 'Suat Bey kopyanın köşesine kurşun kalemle yazdı: “Muhatap. Gerçekten.”' } },
    { id: 'v5_yan', ad: 'Ulubaylar', yan: true, alt: 'Bir dul, bir oğul, bir mektup. İkisi de senden bir şey istiyor.',
      adimlar: [{ id: 'sevim', ad: 'Sevim’e cevap ver' }, { id: 'bora', ad: 'Bora’ya mektubu söyle' }], gerek: 2,
      odul: { not: 'Bora gece bir mesaj attı: “Annem seni sevmiyor. Ama kahve ısmarlamak istiyor. Bu bizde sevmek demek.”' } }],
  nodes: {
    g5soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısına on var. Kayıtlı olmayan bir numara arıyor.'],
      [N, 'Önce rüzgâr, sonra bir öksürük. Hattın öbür ucunda biri suya bakıyor olmalı.'],
      [N, 'Duvardaki panoda yeni bir kâğıt: 2003.'],
      [N, 'Bundan önce bir mühürlü zarf, büyük harfler ve tek bir nokta bile olmayan iki sayfa var. Cumartesi sabahı.']],
      next: 'e1' },

    // ---------- Ev, şafak ----------
    e1: { set: 'apartman', bolum: 'Bölüm 5 · Noktasız Mektup', mood: 'safak', on: [], lines: [
      [N, 'Bütün gece bir katilin romanını okudun. Ya da bir kızın babasına yazdığı bir mektubu. Sabah oldu, hâlâ hangisi bilmiyorsun.'],
      [N, 'Balkon kapısı açık. Gökyüzü kül rengi, deniz kurşun gibi. İlk vapur Kadıköy’den uykulu bir düdükle kalkıyor.'],
      [N, 'Masada kenarları yumuşamış, köşeleri parmak izinden koyulaşmış daktilo sayfaları duruyor. Yirmi iki yıl boyunca biri bu sayfaları defalarca okumuş.'],
      [N, 'İlk bölüm, her perşembe akşamı Kadıköy iskelesinde elinde büyük bir defterle son vapuru bekleyen bir kız çocuğunu anlatıyor.'],
      [N, 'Kız iskeleye yanaşan vapurun köşkünde babasını arıyor. Babası onu görünce düdüğü iki kez, kısa kısa çalıyor. Bir onun için.'],
      [N, 'Babası kalası en son iniyor ve kızının defterini alıp okuyor. Kız bütün hafta vapurdan inen yolcuların hikâyelerini uydurmuş.'],
      [N, 'Kaptan her hikâyenin sonuna bir işaret koyuyor. Nokta değil, bir nokta ile bir virgül. “Bitmedi” diyor kızına, “bunlar bitmez, yalnızca durur.”'],
      [N, 'Gece yarısı, farkında olmadan bir cümlenin altını kurşun kalemle çizmişsin, bir başkasını da iki kez okumuşsun.'],
      [N, 'Nazlı kapıda bir şey istemişti: “Okuduğun zaman bana bir cümle söyle. Hangisini sevdiğini.”'],
      [N, 'Telefon elinde. Numarası sende yok, ama zarfın arkasında dik ve düzenli bir yazıyla bir numara var. Bırakırken yazmış.'],
      [N, 'Kapıyı açmıştın ve eşikte gözü panona kaymıştı. Şimdi sen onun romanının içine bakıyorsun. Karşılıklı ziyaret.', 'kapiyi_actin'],
      [N, 'Kapıyı açmamıştın ve zarf eşikte beklemişti. Yine de numarasını bırakmış, açmayacağını biliyormuş gibi.', 'kapidan_konustun'],
      [N, 'Komiser hattı kapatmadan önce “Romanı okuyun” demişti, “bir şüphelinin romanı ifadesinden çok şey anlatır.”', 'komiseri_aradin']],
      ipucu: 'Nazlı’ya hangi cümleyi yollarsan, o da sana kendisinin bir parçasını yollayacak. Hiç yazmamak da bir cümledir.',
      choices: [
        { t: 'İlk cümleyi yaz: “Son vapur kimseyi beklemez; ...”', to: 'e1a', set: 'cumle_ilk', delil: 'ilk_cumle' },
        { t: 'Babanın düdüğünü yaz: “Kısa, kısa. Bir onun için.”', to: 'e1b', set: 'cumle_baba', guven: { nazli: +1 }, toast: 'Bir dakika sonra telefonun titredi.' },
        { t: 'Hiçbir şey yazma. Sayfaları zarfa geri koy.', to: 'e1c', set: 'cumle_yok', guven: { nazli: -1 } }] },

    e1a: { set: 'apartman', mood: 'safak', on: [], lines: [
      [N, 'Yazıyorsun: Son vapur kimseyi beklemez. Babam her akşam böyle derdi ve her akşam herkesi beklerdi.'],
      [N, 'Noktalı virgülü koyarken parmağın bir an duruyor. Bu işareti bu hafta kaç kez gördün? Bir e-postada, bir mesajda, bir kapının altında.'],
      [N, 'Şimdi kendi parmağınla yazıyorsun ve gönderiyorsun.'],
      [N, 'İsimsiz e-postanın da romanın da ilk yarısı bu cümle. Seni vapura çağıran cümle hem bir babanın sözü hem bir kızın kitabı.'],
      [N, 'Cevap dört dakika sonra geliyor: “Herkes onu seçer; ben de onu seçerdim. Ama ilk cümle bir kapıdır, bir oda değil.”'],
      [N, 'Bir noktalı virgül, bir de son satırda: “Sen kapıdan girdin. Odaya bakalım.”']],
      next: 'e2' },

    e1b: { set: 'apartman', mood: 'safak', on: [], lines: [
      [N, 'Yazıyorsun: Babası onu görünce düdüğü iki kez, kısa kısa çalıyor. Bir onun için.'],
      [N, 'Gönderiyorsun ve bir dakika sonra telefonun titriyor.'],
      [N, '“Bunu kimse seçmez. Herkes ilk cümleyi seçer.”'],
      [N, 'Bir dakika daha geçiyor ve yeni bir mesaj geliyor.'],
      [N, '“İki düdük. On beş yaşına kadar herkesin duyduğunu sanırdım; sonra anladım ki kimse duymuyordu, yalnızca ben. Teşekkür ederim.”'],
      [N, 'Teşekkür. Kemal Usta’nın sözü aklına geliyor: on yedi yılda bana en çok teşekkür eden yolcu.'],
      [N, 'Ekrana bakıyorsun: mesajda iki nokta ve bir virgül var, noktalı virgül yok. Bir an buna şaşırıyorsun, sonra şaşırdığına şaşırıyorsun.']],
      next: 'e2' },

    e1c: { set: 'apartman', mood: 'safak', on: [], lines: [
      [N, 'Sayfaları toplayıp kenarlarını masaya vurarak hizalıyor ve zarfa geri koyuyorsun.'],
      [N, 'Bir cümle istemişti ve hiçbir cümle vermiyorsun. Bu da bir cevap, belki en yüksek sesli olanı.'],
      [N, 'Telefonu ters çevirip masaya bırakıyor ve duşa giriyorsun. Su önce soğuk akıyor, sonra ısınıyor.'],
      [N, 'Çıktığında ekranda bilmediğin bir numaradan tek satırlık bir mesaj var.'],
      [N, '“Susmak da bir noktalama işaretidir; ama hangisi olduğunu okuyan seçer.”'],
      [N, 'Ve o işaret. Minicik, kıvrık, bir gece boyunca seni izleyen işaret.']],
      next: 'e2' },

    // ---------- Nişantaşı ----------
    e2: { set: 'sokak', mood: 'gergin', on: ['komiser', 'sevim', 'bora'], sure: 8, lines: [
      [N, 'Nişantaşı, cumartesi sabahı. Vitrinler daha açılmamış, kaldırımlar ıslak, bir kafenin sandalyeleri hâlâ masaların üstünde ters duruyor.'],
      [N, 'Eski bir apartmanın önünde kameralar, mikrofonlar ve kapı aralığından çekilmiş fotoğraflarla bir kalabalık var.'],
      [N, 'Dün senin fotoğrafını kullanan site de orada ve muhabiri seni tanıyor. Bir an göz göze geliyorsunuz. O önce bakışını kaçırıyor, sonra mikrofonunu kaldırıyor. Meslek ahlakı, sırasıyla.'],
      [N, 'Kapının önünde siyah palto, siyah eldiven ve siyah gözlükle Sevim Ulubay. Yanında uykusuz, tıraşsız Bora.'],
      [N, 'Sevim muhabirlere tek kelime etmiyor. Yalnızca kapının açılmasını bekliyor, sanki beklemek de bir cevapmış gibi.'],
      [N, 'Komiser Feride kalabalığın kenarında bir elektrik direğine yaslanmış. Seni görünce kısa ve net bir baş selamı veriyor. Bir anlaşma selamı.', 'anlasma'],
      [N, 'Komiser Feride kalabalığın kenarında. Seni görüyor ve görmemiş gibi yapıyor. Dün söylediğin cümle ikinizin arasında asılı duruyor.', 'yazacagim'],
      [N, 'Komiser Feride kalabalığın kenarında. Seni görünce cebinden imzaladığın katlanmış sayfayı çıkarıp sallıyor, sonra geri koyuyor.', 'pazarlik'],
      [N, 'Muhabirler seni fark ediyor ve kalabalık bir kuş sürüsü gibi yön değiştiriyor.'],
      [N, '“Cemal Ulubay size ne bıraktı? Siz mi öldürdünüz? Telefon neden sizin cebinizdeydi?”'],
      [N, 'İzindesin. Kıyı Haber artık arkanda değil. Kendi adınla konuşursan söylediğin her şey yalnızca senin olur.', 'istifa'],
      [N, 'Üç günün var ve birincisi bugün. Tarık Abi bu kameraların birinden seni izliyor olabilir.', 'uc_gun'],
      [N, 'Tarık Abi’ye gerçek haberi senin yazacağına söz vermiştin. Ama bu kalabalığın içinde gerçek haber nerede, bilmiyorsun.', 'tarik_soz'],
      [N, 'Bir kadın muhabir kameramanına bir şey fısıldıyor ve kameraman objektifi sana çeviriyor. Kırmızı ışık yanıyor.'],
      [N, 'Mikrofonlar yüzüne bir metre kalana kadar yaklaşıyor.']],
      ipucu: 'Konuşursan hikâyenin bir parçası seninle kalır, bir parçası onlarla gider. Susarsan Komiser hatırlar. Sevim’in koluna girersen bir yabancı olmaktan çıkarsın.',
      choices: [
        { t: 'Hiçbir şey söyleme. Başını eğ, kapıya yürü.', to: 'e2a', set: 'basina_sustun', varsayilan: true, guven: { komiser: +1 } },
        { t: 'Dur ve tek cümle söyle: “Ben yapmadım. Kimin yaptığını da yazacağım.”', to: 'e2b', set: 'basina_konustun', guven: { komiser: -1 }, toast: 'Bu cümle bir saat içinde her yerdeydi.' },
        { t: 'Sevim Hanım’ın yanına geç; kalabalığı birlikte yarın.', to: 'e2c', set: 'sevimle_girdin' }] },

    e2a: { set: 'sokak', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Başını eğip mikrofonların arasından geçiyorsun. Biri omzuna çarpıyor, özür dilemiyor, sen de beklemiyorsun.'],
      [N, 'Kapının önünde Komiser yanına geliyor ve hiçbir şey demeden seninle kalabalık arasında yarım adım duruyor.'],
      [N, 'Bir duvar gibi. Küçük, kısa saçlı, uzun paltolu bir duvar.']],
      next: 'e3' },

    e2b: { set: 'sokak', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Durup mikrofonlara bakıyorsun ve sesin titremiyor.'],
      [N, '“Ben yapmadım. Kimin yaptığını da yazacağım.”'],
      [N, 'Bir an sessizlik, sonra deklanşörler yağmur gibi. Muhabir bir soru daha soruyor ama duymuyorsun.'],
      [N, 'Kapının önünde Komiser’le göz göze geliyorsunuz. Yüzü kıpırdamıyor, ama kalemini defterinin sırtından çıkarıp bir şey yazıyor.']],
      next: 'e3' },

    e2c: { set: 'sokak', mood: 'gergin', on: ['sevim'], lines: [
      [N, 'Sevim’in yanına geçip kalabalığın önünde onunla birlikte duruyorsun ve kendini bir anda başka bir fotoğrafın içinde buluyorsun.'],
      [N, 'Sevim sana bakmıyor, ama eldivenli eli bir an koluna dokunuyor. Destek mi itiş mi, kalabalıkta ayırt edemiyorsun.'],
      ['sevim', 'Yürü. Başını dik tut. Otuz iki yıl bunu yaptım; öğrenirsin.'],
      [N, 'Kalabalığı birlikte yarıyorsunuz ve kameralar ikinizi tek bir kareye alıyor: dul kadın ve şüpheli gazeteci.'],
      [N, 'Kapıdan girerken Sevim alçak sesle bir şey söylüyor: “Cemal seni tanımıyordu. Ama mektup yazdı. Bana yirmi yıldır bir kartpostal bile yazmadı.”']],
      next: 'e3' },

    // ---------- Avukat bürosu ----------
    e3: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['suat', 'komiser', 'sevim', 'bora'], delil: 'cemal_mektup', lines: [
      [N, 'Dördüncü kata kafesli, kapısı elle kapatılan eski bir asansörle çıkıyorsunuz. Büronun kapısında pirinç bir tabela: Av. Suat Demirel.'],
      [N, 'Duvarda bir yağlıboya: fırtınalı bir deniz ve dalgaların arasında, uzakta ışıkları yanan küçük bir vapur. Ne ince bir zevk.'],
      [N, 'Masanın arkasında kalın çerçeveli gözlüklü, gri yelekli, altmışlarında bir adam kalkıp seninle tokalaşıyor. Eli soğuk ve kuru.'],
      ['suat', 'Suat Demirel. Cemal Bey’in yirmi iki yıldır avukatıyım. Siz de... muhatabımızsınız.'],
      [N, 'Gözlüğünü çıkarıp siliyor ve yeniden takıyor. Her cümleden önce bunu yapacağını sonradan anlayacaksın.'],
      [N, 'Masada bir savcılık memuru, bir tutanak ve kremrengi, kalın, arkasında kırmızı mühür mumu olan bir zarf var. Üstünde Cemal’in o bağıran harfleri.'],
      [N, '“KIYI HABER GAZETECİ ELDEN”'],
      ['suat', 'Perşembe öğleden sonra getirdi. Bana bir şey olursa, dedi, perşembe gecesi vapurdaki gazeteciye. Kim olduğunu sordum. “O bilir” dedi.'],
      ['suat', 'Ben de bilmiyordum. Şimdi biliyorum.']],
      next: 'g5kanit' },

    // Mini oyun (kanıt): Suat Bey mühürü kırmadan önce muhatabı tartar. E-posta ve Komiser her yolda elde.
    g5kanit: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['suat', 'komiser', 'sevim', 'bora'], lines: [
      ['suat', 'Yine de. Bir kimlik herkeste var. “Vapurdaki gazeteci” bir kişi. O gece o vapurda olduğunuzu bana gösterin.'],
      [N, 'Gözlüğünü siliyor. Bora koltuğunda kıpırdanıyor. Sevim pencereye dönmüş, dinliyor.']],
      ipucu: 'Bir kart herkesin cebinde olur. Seni o vapura çağıran şey ya da seni orada gören biri, bir karttan çok şey söyler.',
      oyun: { tur: 'kanit', kim: 'suat', soru: 'Suat Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'eposta', ad: '21.12’deki e-posta', t: 'Perşembe akşamı seni son vapura çağıran isimsiz e-posta.', sonuc: 'dogru', tepki: 'Suat Bey ekrana eğiliyor. “Davet” diyor. “Size gelmiş. Demek muhatap sizsiniz.” Gözlüğünü bir kez daha siliyor.' },
        { id: 'komiser', ad: 'Komiser Feride', t: 'Pencerenin önünde, kollarını kavuşturmuş. Seni vapurdan beri tanıyor.', sonuc: 'dogru', tepki: 'Komiser başını bir kere sallıyor. “Benim şüphelim” diyor. “Vapurdaydı. Maalesef.” Suat Bey ilk kez gülümsüyor.' },
        { id: 'kart', ad: 'Kıyı Haber basın kartı', t: 'Plastiği çatlamış. Fotoğrafın manşettekinden iyi.', sonuc: 'yanlis', tepki: 'Suat Bey kartı ışığa tutuyor. “Bu bir gazete gösteriyor” diyor. “Bir vapur göstermiyor.”' },
        { id: 'manset', ad: 'Gazetedeki manşetin', t: '“Gazeteci gözaltında.” Altında fotoğrafın.', if: 'g4_gazete_toplandi', sonuc: 'komik', tepki: 'Suat Bey manşete bakıyor, sonra sana. “Şüpheli” diyor. “Buna inanırım.” Bora ilk kez gülüyor.' }],
        sonucMetni: { dogru: 'Suat Bey zarfı memura uzatıyor. “Açın” diyor.', yanlis: 'Suat Bey bir süre bekliyor. Sonra omuz silkip zarfı memura uzatıyor. “Tutanağa yazarız” diyor. “Şüpheyle.”', komik: 'Suat Bey zarfı memura uzatıyor. Gülümsemesi hemen kayboluyor.' } },
      choices: [
        { t: 'Suat Bey muhatabın sen olduğuna inandı.', to: 'e3m', sonuc: 'dogru', set: 'g5_suat_inandi', adim: 'v5_mektup.suat' },
        { t: 'Suat Bey seni şüpheyle tartıyor.', to: 'e3m', set: 'g5_suat_suphe' }] },

    e3m: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['suat', 'komiser', 'sevim', 'bora'], lines: [
      [N, 'Memur mührü kırıyor ve zarftan iki sayfa çıkıyor: otel antetli kâğıt, mürekkep kalemle büyük harfler, eğri satırlar.'],
      [N, 'Savcılık memuru kâğıdı sana uzatıyor: “Sesli okuyun. Tutanağa geçecek.”'],
      [N, 'Okuyorsun ve sesin odada tuhaf çınlıyor. Bir ölünün cümlelerini senin sesinle duymak herkesi bir an kımıldatıyor.'],
      [N, '“GAZETECİ ALTI AYDIR BANA YAZIYORSUN IŞIKÇILAR İÇİN HAKLISIN CEVAP VERMEDİM ÇÜNKÜ HAKLISIN”'],
      [N, '“CUMA BİR VAKIF KURUYORUM ADI RIZA ERK VAKFI YARALANAN DENİZCİLER VE SET İŞÇİLERİ İÇİN İLK ADI KEMAL USTA”'],
      [N, '“ADINI BİLMİYORDUM SENİN DOSYANDA OKUDUM ON ALTI YIL ÇAYIMI KOYDU ADINI BİLMİYORDUM”'],
      [N, 'Sesin burada bir an takılıyor. Sevim pencereye dönüyor, Bora yere bakıyor.'],
      [N, '“2003 KASIM RIZA KAPTANIN ÖLDÜĞÜ GECE O VAPURDA BEN DE VARDIM ÇEKİM VARDI VAPURU BEN KİRALAMIŞTIM FIRTINA ÇIKTI KAPTAN KALKMASIN DEDİ PARA VERDİM KALKTI”'],
      [N, '“KİMSE HATIRLAMIYOR YİRMİ YIL OLDU BEN HATIRLIYORUM HER PERŞEMBE”'],
      [N, '“CUMA BASIN TOPLANTISINDA SÖYLEYECEĞİM DİZİYİ YİNE BEN YAPACAĞIM BU BENİM HİKAYEM DE AMA HERKES BİLECEK”'],
      [N, '“NAZLIYA SÖYLEME ONA BEN SÖYLEYECEĞİM YÜZÜNE BU MEKTUBU SANA VERİYORUM ÇÜNKÜ BİRİ YAZMALI SEN YAZ”'],
      [N, 'İmza yok. Yalnızca en altta kocaman, eğri bir C.'],
      [N, 'Odada kimse konuşmuyor. Kanarya kafesinde bir kez kanat çırpıyor, duvardaki vapur yağlıboyadaki fırtınanın içinde yerinde duruyor.'],
      [N, 'İki sayfa, tek bir nokta yok, tek bir virgül yok. Bir adam ölmeden bir gün önce hayatının en önemli mektubunu bile bağırarak yazmış.']],
      next: 'e3b' },

    e3b: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['suat', 'komiser', 'sevim', 'bora'], lines: [
      [N, 'Savcılık memuru mektubu bir poşete koyup fotokopisini çekmek için odadan çıkıyor.'],
      [N, 'Suat Bey mektubun kopyasını sana bakarak katlıyor. Artık bir muhataba bakar gibi bakıyor, bir şüpheliye değil.', 'g5_suat_inandi'],
      [N, 'Suat Bey memura bir işaret yapıyor: “Kopyayı imzasız vermeyin.” Sana hâlâ bir şüpheliye bakar gibi bakıyor.', 'g5_suat_suphe'],
      [N, 'Bir kopya sana verilecek. Komiserle pazarlığının bedeli, kasaya koyacağın bir kâğıt.', 'pazarlik'],
      [N, 'Komiser pencerenin önünde önce kanaryaya, sonra sana bakıyor.'],
      ['komiser', 'Rıza Kaptan’ın ölümünden sorumlu. Bunu bir mahkeme söylemedi; kendisi söylüyor.'],
      ['komiser', 'Bir vakıf. Bir itiraf. Ve ertesi gün ölü. Bu mektubu kim bilseydi, kim okusaydı, kime ne kazandırırdı?'],
      [N, 'Sana soruyor, ama gözü önce Sevim’de, sonra Bora’da, sonra kapıda. Kapının ötesinde, burada olmayan birinde.'],
      ['suat', 'Kimse bilmiyordu. Ben bile içeriğini bilmiyordum. Vasiyet taslağını biliyordum; mektubu değil.'],
      [N, 'Avukat gözlüğünü siliyor, bu sefer biraz uzun siliyor.'],
      [N, 'Bora koltuğun kenarına ilişmiş, ellerini kenetlemiş, parmaklarını çıtlatıyor. Bir, iki, üç, on parmak, sonra baştan.'],
      [N, 'Sevim pencerenin önünde, kanaryanın kafesinin yanında. Bir eldiveni çıkarmış, öbürü elinde, kafesin telini parmağıyla okşuyor.'],
      ['sevim', 'Otuz iki yıl. Bir kere “yanlış yaptım” dediğini duymadım. Bir otel kâğıdına, bir gazeteciye yazmış.'],
      ['bora', 'Annem kıskanıyor. Gazeteciyi. Ben de. Garip bir aile.'],
      [N, 'Kimse cevap vermiyor. Kanarya bir kez kısa, tiz ve yersiz ötüyor, sonra yeniden susuyor.'],
      ['suat', 'Bir şey sormak isterseniz, şimdi. Savcılık birazdan her şeyi alacak.']],
      ipucu: 'Avukatın masasında üç şey var: bir taslak, bir el yazısı, bir sessizlik. Hangisini sorarsan o seninle odadan çıkar.',
      choices: [
        { t: '“Vasiyet taslağını görebilir miyim?”', to: 'e3c', set: 'taslak_gordun', adim: 'v5_mektup.soru', delil: 'vakif' },
        { t: '“Cemal Bey’in başka el yazısı notları var mı? Karşılaştırmak istiyorum.”', to: 'e3d', set: 'yazi_karsilastir', adim: 'v5_mektup.soru', delil: 'noktali_virgul' },
        { t: '“Nazlı Hanım’a bunu kim, ne zaman söyleyecek?”', to: 'e3e', set: 'nazliya_ne_zaman', adim: 'v5_mektup.soru', guven: { nazli: +1 } }] },

    e3c: { set: 'avukat_burosu', mood: 'gece', on: ['suat'], lines: [
      [N, 'Avukat bir klasör açıyor. Bilgisayarda yazılmış temiz, resmi, noktalı virgülleri yerli yerinde bir taslak. Bir avukatın dili.'],
      [N, 'Madde üç: bütün mal varlığı Rıza Erk Vakfı’na. Madde dört: mütevelli heyeti başkanı Nazlı Erk. Madde beş: eşim ve oğluma, oturdukları evler.'],
      [N, 'Oturdukları evler. Başka hiçbir şey.'],
      [N, 'Taslağın kenarında büyük harflerle kurşun kalem bir not: “NAZLI KABUL ETMEZ ISRAR ET”.'],
      ['suat', 'Cemal Bey Nazlı Hanım’ın reddedeceğini düşünüyordu. Para istemez, derdi. Ad ister.'],
      ['suat', 'Ad. Ona ad vermeyecekti. Para verecekti. Yirmi yıl sonra bile aynı adam.'],
      [N, 'Bunu söylerken sesinde ilk kez bir şey var: yorgunluk, yirmi iki yılın yorgunluğu.'],
      [N, 'Taslağın son sayfasında tarih cuma, imza yeri boş. Bir adamın bir günlük gecikmesi iki insanı zengin, bir vakfı yoksul bırakmış.'],
      [N, 'Bunu panona yazmıştın. Şimdi kâğıt elinde. Soru işaretlerinden biri siliniyor, öbürü büyüyor.', 'pano_vakif']],
      next: 'e4' },

    e3d: { set: 'avukat_burosu', mood: 'gece', on: ['suat'], lines: [
      [N, 'Avukat bir çekmece açıyor. İçinde Cemal’in yıllar boyunca peçetelere, zarflara, menülere yazıp bıraktığı notlar var.'],
      ['suat', 'Bana hep böyle yazardı. Avukatına bile. Yirmi iki yıl.'],
      [N, 'Hepsi büyük harf: “SÖZLEŞMEYİ YIRT.” “ECEYE İKİ MİLYON DE.” “BORAYA PARA YOK.” “KEMAL KİM.”'],
      [N, 'Sonuncusu geçen haftanın tarihini taşıyor: Kemal kim. Senin dosyanı okumuş ve adını sormuş.'],
      [N, 'Tek bir nokta, tek bir virgül yok. Yirmi iki yıl boyunca bir avukata yazılmış yüzlerce satırda bir tane bile.'],
      [N, 'Yirmi üçü elli mesajını hatırlıyorsun: “Kapıyı kilitledim; kimse gelmesin.” Noktalı virgül.'],
      ['suat', 'Siz bir şey düşünüyorsunuz. Yüzünüzden belli.'],
      [N, 'Avukat gözlüğünü silip takıyor. Notlardan birini çekmeceye geri koyarken eli bir an duruyor.'],
      ['suat', 'Cemal Bey noktalı virgül görse sinirlenirdi. “Ya bitir ya bitirme” derdi. “Ortası yok.”']],
      next: 'e4' },

    e3e: { set: 'avukat_burosu', mood: 'gece', on: ['suat', 'komiser'], lines: [
      [N, 'Avukat gözlüğünü siliyor ve bu sefer takmıyor, elinde tutuyor.'],
      ['suat', 'Mektup size yazıldı. Ne yapacağınıza siz karar verirsiniz. Ama Cemal Bey bir şey yazmış: ona ben söyleyeceğim.'],
      ['suat', 'Artık söyleyemeyecek.'],
      [N, 'Komiser pencerenin önünden dönüyor.'],
      ['komiser', 'Soruşturma sürerken bu mektubun içeriğini kimse kimseye söylemeyecek. Bu bir rica değil.'],
      ['komiser', 'Ama bir gün birinin o kadına bunu söylemesi gerekecek. Babasının neden öldüğünü.'],
      [N, 'Bunu söylerken sana bakıyor. Bir görev verir gibi değil, bir yük gösterir gibi.'],
      [N, 'Kapıda Nazlı’nın kırılan sesini hatırlıyorsun: vakfı bilmiyordum. Şimdi vakıftan çok daha ağır bir şeyi bilmiyor.', 'kapiyi_actin'],
      [N, 'Kapının ardından gelen sesini hatırlıyorsun: ben de açmazdım. Şimdi onun bilmediği bir kapının anahtarı sende.', '!kapiyi_actin']],
      next: 'e4' },

    // ---------- Koridor: Sevim ----------
    e4: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['sevim'], lines: [
      [N, 'Koridorda Sevim seni bekliyor. Siyah gözlüğünü çıkarmış, gözlerinin altında bu sefer ne rimel var ne başka bir makyaj.'],
      ['sevim', 'Yirmi yıl önce bir kasım gecesi Cemal eve sabaha karşı geldi. Sırılsıklam. Ayakkabılarını kapıda çıkarmadı; çıkarmayı unuttu.'],
      ['sevim', 'Bir hafta konuşmadı. Ne bana, ne Bora’ya. Bora on bir yaşındaydı. Babasının sustuğunu ilk kez gördü.'],
      ['sevim', 'Sonra bir sabah kalktı, yeni bir dizi başlattı. Bir daha o geceden söz etmedi. Ben de sormadım.'],
      [N, 'Eldivenlerini çıkarıyor. Yüzüğün izi parmağında hâlâ beyaz.'],
      ['sevim', 'Sormadım çünkü bilmek istemedim. Otuz iki yıl boyunca bilmek istemediğim çok şey oldu.'],
      ['sevim', 'Bu mektup. Yazma onu. Ben yalvarmam; bu da yalvarmak değil. Ama yazma.'],
      [N, 'Kalabalığı birlikte yarmıştınız. Şimdi aynı kadın senden bir şey istiyor, o kalabalığın faturası gibi.', 'sevimle_girdin'],
      ['sevim', 'Bir şey daha. O gece eve bir defter getirdi. Kahverengi, kalın, deri kaplı. Kendi defteri değildi; Cemal defter tutmazdı.'],
      [N, 'Sevim bir an pencereye bakıyor. Kafesteki kuş kanat çırpıp susuyor.'],
      ['sevim', 'Bir hafta sonra kayboldu. Ben de unuttum. Bu sabah hatırladım.'],
      [N, 'Kahverengi bir defter. Mürettebat odasının duvarındaki fotoğrafta, bir kız çocuğunun elinde, babasının elinden büyük bir defter vardı.', 'odayi_aradin']],
      ipucu: 'Sevim’e söz verirsen bir dul kadının güvenini kazanırsın ve kalemini bir yere bağlarsın. Defteri sorarsan bir kapı aralanır.',
      choices: [
        { t: '“Söz veriyorum. Bu mektubu ben yayımlamayacağım.”', to: 'e4a', set: 'sevime_soz', adim: 'v5_yan.sevim', toast: 'Sevim eldivenlerini yeniden giydi. Bir teşekkür gibi.' },
        { t: '“Yapamam. Bu mektup bana yazıldı; birinin yazması gerekiyor.”', to: 'e4b', set: 'sevime_ret', adim: 'v5_yan.sevim' },
        { t: '“O defter. Rıza Kaptan’ın olabilir mi? Nerede olabilir?”', to: 'e4c', set: 'sevime_defter', adim: 'v5_yan.sevim', toast: 'Sevim’in kaşları kalktı.' }] },

    e4a: { set: 'avukat_burosu', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Söz veriyorsun. Sevim bir süre yüzüne bakıyor, sonra eldivenlerini parmak parmak yeniden giyiyor.'],
      ['sevim', 'Gazeteciler söz verir. Biliyorum.'],
      ['sevim', 'Ama sen bir şeyi farklı yaptın. Telefonu kocamın masasından almadın. Biri senin cebine koydu ve sen bunu bütün gece taşıdın.'],
      ['sevim', 'Taşımayı bilen birinin sözüne inanırım.'],
      [N, 'Asansöre yürüyüp kafesli kapıyı kendisi kapatıyor. Aşağı inerken bir an yukarı bakıyor, gözleri hâlâ çıplak.']],
      next: 'e5' },

    e4b: { set: 'avukat_burosu', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yapamayacağını söylüyorsun. Sesin sert değil, ama geri adım da atmıyor.'],
      [N, 'Sevim başını sallıyor. Kızgın değil, bir tahmin yapmış ve tahmininin doğru çıktığını görmüş gibi.'],
      ['sevim', 'Cemal de böyleydi. Birinin yazması gerekiyor derdi. Sonra hep kendisi yazardı.'],
      ['sevim', 'Sen en azından mektubu okuyunca titredin. O hiç titremezdi.'],
      [N, 'Kapıya yürüyor ve dönmeden ekliyor: “Yazarken Bora’nın adını koyma. O gece on bir yaşındaydı.” Sonra gidiyor.']],
      next: 'e5' },

    e4c: { set: 'avukat_burosu', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim’in kaşları kalkıyor, sonra yavaşça iniyor. Bir şeyi kendisi de ilk kez düşünüyormuş gibi.'],
      ['sevim', 'Rıza Kaptan’ın mı? Neden bir kaptanın defterini...'],
      [N, 'Cümlesini bitirmiyor. Bitirmesi gerekmiyor.'],
      ['sevim', 'Cemal hiçbir şey atmazdı. Her şeyi saklardı. Ödülleri, sözleşmeleri, kırgınlıkları.'],
      ['sevim', 'Evde bir oda var, yalnızca onun girdiği. Yirmi yıldır kapısını açmadım. Anahtarı bende değil.'],
      ['sevim', 'Olsa da açmazdım. Şimdi... şimdi bilmiyorum.'],
      [N, 'Telefonunu çıkarıp senin numaranı kaydediyor. Adının yerine ne yazdığını göremiyorsun.'],
      ['sevim', 'Arayabilirim. Belki. Bir gün.']],
      next: 'e5' },

    // ---------- Bora ----------
    e5: { set: 'avukat_burosu', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Asansörün önünde Bora alnını kafesli kapıya dayamış. Seni görünce doğruluyor.'],
      ['bora', 'Okudun. Duydum. Herkes duydu. Babam bir kaptanı öldürmüş.'],
      ['bora', 'Yani öldürmemiş. Para vermiş. Bizim ailede öldürmek ile para vermek arasındaki fark hep biraz bulanıktı.'],
      [N, 'Dün çay bahçesinde ona zarfta onu ilgilendiren bir şey varsa haber vereceğine söz vermiştin. Şimdi bekliyor.', 'bora_soz'],
      [N, 'Dün çay bahçesinde parasını geri itmiştin. Şimdi parası yok, yalnızca sorusu var.', 'bora_ret'],
      [N, 'Dün çay bahçesinde sana dört kez katlanmış bir peçete anlatmıştı. Bir peçete karşılığı, demişti.', 'bora_kapi_sordun'],
      ['bora', 'Benim için bir şey yazmış mı? Bir satır? Adım geçiyor mu?'],
      [N, 'Avukatın çekmecesindeki notlardan biri aklına geliyor: “BORAYA PARA YOK.”', 'yazi_karsilastir'],
      [N, 'Mektupta Bora’nın adı yok, hiç geçmiyor. Bir babanın son mektubunda bir oğlun adının olmaması.'],
      [N, 'Bora bunu yüzünden okumak üzere.']],
      ipucu: 'Bora’ya gerçeği söylersen bir yarayı açarsın ama bir yalanı kapatırsın. Yarısını söylersen onu korursun; ne kadar süre?',
      choices: [
        { t: 'Gerçeği söyle: “Mektupta adın yok. 2003’ü yazmış; bir de vakfı.”', to: 'e5a', set: 'bora_gercek', adim: 'v5_yan.bora', toast: 'Bora başını salladı. Bir kere.' },
        { t: '“Seni korumak istediğini yazmış.” Bir yalan, yumuşak.', to: 'e5b', set: 'bora_yarim', adim: 'v5_yan.bora', toast: 'Bora’nın gözleri doldu. Sen bakamadın.' },
        { t: '“Soruşturma bitene kadar söyleyemem.”', to: 'e5c', set: 'bora_sustun', guven: { komiser: +1 } }] },

    e5a: { set: 'avukat_burosu', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Söylüyorsun: mektupta adının olmadığını, 2003’ü, vakfı, Kemal Usta’nın adını.'],
      [N, 'Bora bir kez başını sallıyor, sonra bir kez daha, sonra duramıyor. Başı küçük, mekanik bir hareketle sallanıp duruyor.'],
      ['bora', 'Kemal Usta. Çaycı. Adı var.'],
      ['bora', 'Benim yok. Tamam. Mantıklı.'],
      [N, 'Kafesli kapıyı açıp asansöre biniyor ve kapıyı kapatmadan önce sana bakıyor.'],
      ['bora', 'Teşekkür ederim. Ciddiyim. Bütün hayatım boyunca bana yalan söylediler, iyi olsun diye.'],
      ['bora', 'Kimse kötü olsun diye doğru söylemedi. Sen söyledin. Garip bir his.'],
      [N, 'Asansör iniyor ve kafesin arasından Bora’nın başı aşağıya doğru kayboluyor. Son gördüğün şey ellerinin titremesi.']],
      next: 'e6' },

    e5b: { set: 'avukat_burosu', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Seni korumak istediğini yazmış, diyorsun. Cümle ağzından çıkarken bir yerin acıyor.'],
      [N, 'Bora’nın gözleri doluyor ve silmiyor. Otuz bir yaşında bir adam bir asansör kapısının önünde bir yalanla ağlıyor.'],
      ['bora', 'Öyle mi yazmış? Gerçekten mi?'],
      [N, 'Başını sallıyorsun. Bir yalanı ikinci kez söylemek birincisinden kolaymış ve bunu bilmek seni ürpertiyor.'],
      ['bora', 'Biliyordum. Yani bilmiyordum. Ama biliyordum.'],
      [N, 'Asansöre biniyor ve kafesin arkasından sana bir çocuk gibi el sallıyor.']],
      next: 'e6' },

    e5c: { set: 'avukat_burosu', mood: 'gergin', on: ['bora', 'komiser'], lines: [
      [N, 'Söyleyemeyeceğini söylüyorsun: soruşturma, savcılık, bir kural.'],
      [N, 'Bora gülüyor. Bu sefer gülüşü geliyor, kuru ve kısa.'],
      ['bora', 'Kural. Babam da kurallarla konuşurdu. Saat on ikiye kadar kimse.'],
      [N, 'Arkanızda, koridorun ucunda Komiser duruyor. Duymuş, ama bir şey demiyor.'],
      [N, 'Bora asansöre binip kapıyı sertçe kapatıyor ve kafes sarsılıyor.'],
      [N, 'Komiser yanına geliyor: “Doğru yaptınız. Bazen doğru yapmak, birine kötü davranmak gibi görünür.”']],
      next: 'e6' },

    // ---------- Teşvikiye ----------
    e6: { set: 'sokak', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Sokağa çıkıyorsun. Muhabirler dağılmış, birkaçı karşı kaldırımda sigara içip telefonlarına bakıyor.'],
      [N, 'Komiser Feride kapının önünde paltosunun düğmelerini ilikleyip sana bakıyor.'],
      ['komiser', 'Yürüyecek misiniz? Ben Maçka’ya iniyorum. Arabayı orada bıraktım.'],
      [N, 'Dün gece kapını Nazlı çaldığında onu sen aramıştın ve hattı açık tutmuştu. Şimdi aynı kadın gün ışığında sana yürüyüş teklif ediyor.', 'komiseri_aradin'],
      [N, 'Sorguda ona bir isim vermiştin. O ismi şimdi ikiniz de söylemeden aklınızda taşıyorsunuz.', 'feride_anlattin'],
      [N, 'Sorguda avukat istemiştin, şimdi bir avukatın kapısından çıkıyorsun. Komiser bunun tuhaflığını yüzünden okuyor ve bunu çok eğlenceli bulduğu belli.', 'avukat_istedin'],
      [N, 'Mektup elinde değil ama aklında. Bir kopyası, ya da kopyası olmayan hafızası.'],
      [N, 'Kemal Usta bir vakfın ilk adı olduğunu bilmiyor, Metin’in babası o gece o vapurdaydı, Nazlı babasının neden öldüğünü bilmiyor.']],
      ipucu: 'Komiserle yürürsen bir şey öğrenirsin; o da senden bir şey öğrenir. Yalnız yürürsen kimseye bir şey borçlanmazsın.',
      choices: [
        { t: '“Yürüyelim.”', to: 'e6a', set: 'komiserle_yurudun', guven: { komiser: +1 }, toast: 'Komiser Feride adımlarını seninkine uydurdu.' },
        { t: '“Ben Karaköy’e gidiyorum. Yalnız.”', to: 'e6b', set: 'tek_yurudun' }] },

    e6a: { set: 'sokak', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Maçka’ya doğru yürüyorsunuz. Yokuş aşağı, ıslak yapraklar ve ağaçların arasından bir anda beliren Boğaz.'],
      ['komiser', 'Size bir şey söyleyeceğim; bir şey soracağım. Önce hangisini istersiniz?'],
      [N, 'Önce söylemesini istiyorsun. O çok kısa gülümsemesiyle gülümsüyor.'],
      ['komiser', 'Kaptan Hayri. Bu sabah ifadesini değiştirmek istedi. Sonra vazgeçti. Telefonu kapattı.'],
      ['komiser', 'Bir saat sonra yeniden aradı. “Bir şeyi önce birine söylemem lazım” dedi. Kime, söylemedi.'],
      [N, 'Kaptan bir sayfayı “çay döktüm, attım” diye yırtmıştı. Komiser bunu sana dün söylemişti.', 'anlasma'],
      ['komiser', 'Şimdi soru. Mektupta Rıza Kaptan’ın öldüğü gece Cemal’in “para verdim” dediği kişi. Kaptan değildi; ölen adam rüşvet almaz. Kime verdi?'],
      [N, 'Bilmiyorsun, ama o gece vapurda kimlerin olduğunu biliyorsun: Rıza Kaptan, bir ikinci kaptan, bir tayfa ve tayfanın on yaşındaki oğlu.'],
      [N, 'Komiser bunu yüzünden okuyor ve bir şey demiyor. Maçka Parkı’nın kapısındaki bir simitçiden iki simit alıp birini sana uzatıyor.'],
      [N, 'Arabasının kapısını açıyor.'],
      ['komiser', 'Kaptan size bir şey söylerse, bana da söyleyin. Önce bana değil; o kadarını bekleyecek kadar akıllıyım. Ama sonra.']],
      next: 'e7' },

    e6b: { set: 'sokak', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Karaköy’e gittiğini, yalnız gideceğini söylüyorsun ve Komiser başını sallıyor.'],
      ['komiser', 'Yalnız gidenler genelde bir yere varır. Ama yanlarında kimse olmadığı için, vardıklarını kimse bilmez.'],
      [N, 'Arabasına doğru yürüyor, sonra durup dönüyor.'],
      ['komiser', 'Kaptan Hayri. Bu sabah ifadesini değiştirmek istedi, sonra vazgeçti. Size bir şey söylerse, beni arayın.'],
      [N, 'Paltosunun cebinden arkasına elle bir numara yazılmış bir kartvizit çıkarıp uzatıyor. Büro numarası değil, kendi numarası.'],
      [N, 'Bunu söyleyip gidiyor. Bir şey verdi, karşılığında hiçbir şey istemedi. Bu bir hediye mi, bir yem mi, düşünüyorsun.']],
      next: 'e7' },

    // ---------- Karaköy, mühürlü vapur ----------
    e7: { set: 'vapur_guverte', mood: 'vapur_guverte', on: ['kemal', 'metin'], lines: [
      [N, 'Karaköy iskelesi, öğleden sonra dört. Güneş Galata’nın arkasına inmeye hazırlanıyor ve su bakır rengine bürünmüş.'],
      [N, 'Nilüfer Hanım iskelenin en ucunda, öbür vapurlardan ayrı, sarı bir polis şeridiyle çevrili duruyor. Kalası kaldırılmış.'],
      [N, 'Bacası soğuk, köşkün camları kararmış. Korkuluğunda tek ayaklı bir martı kımıldamadan oturuyor.'],
      [N, 'İskelenin babasının dibinde, bir tabureye oturmuş Kemal Usta, elinde bir termos ve yanında iki bardakla vapura bakıyor.'],
      [N, 'Seni görünce sormadan ikinci bardağı dolduruyor. İki şeker.'],
      ['kemal', 'Her gün geliyorum. Vapur burada, ben burada. Nereye gideyim?'],
      ['kemal', 'On yedi yıl her akşam bu saatte çay ocağını yakardım. Elim alışmış. Termosla geliyorum.'],
      [N, 'Polis şeridinin içinde, vapurun güvertesinde lacivert tulumlu biri gündüz olmasına rağmen elinde bir fenerle dolaşıyor.'],
      [N, 'Metin. Seni görünce feneri kaldırıp sallıyor, sonra ne yaptığını fark edip indiriyor.'],
      ['kemal', 'Polis ona izin verdi. Sintineler su alıyormuş. Her gün pompaları çalıştırıyor; yoksa vapur burada batar.'],
      ['kemal', 'Batsa da kimse ağlamaz ya. Bir ben, bir o, bir de şu martı.']],
      next: 'g5cay' },

    // Mini oyun (sıra): Kemal Usta demleme kurallarını karışık sayar; oyuncu sıraya koyar.
    g5cay: { set: 'vapur_guverte', mood: 'vapur_guverte', on: ['kemal', 'metin'], lines: [
      [N, 'Kemal Usta termosun kapağını açıp kokluyor ve yüzünü buruşturuyor. “Bunu Kaptan doldurdu sabah” diyor. “Berbat.”'],
      ['kemal', 'Sen demle bundan sonrakini. Ben söyleyeyim, sen sıraya koy. Karışırsa kalasın başında sen beklersin.'],
      ['kemal', 'Bardağa önce dem, sonra su. Tersini yapan çaycı değil, muslukçudur. Demlenmeden bardağa gelen çay da çay değil.'],
      ['kemal', 'Kuru çay soğuk demliğe girmez; demlik önce kaynar suyla ısınır. Su da çayın üstüne dökülür, çay suyun üstüne değil.']],
      ipucu: 'Kemal Usta sondan başladı. Isınmamış demlik, kuru çay, kaynar su, bekleme, bardak. Her “önce” bir sıra söylüyor.',
      oyun: { tur: 'sira', soru: 'Kemal Usta’nın çayını sırayla demle.', hata: 3,
        kartlar: ['Demliği kaynar suyla ısıt', 'Kuru çayı demliğe koy', 'Üstüne kaynar su dök', 'Altını kıs, on beş dakika bekle', 'Bardağa önce demi koy', 'Üstünü sudan tamamla'],
        sonucMetni: { dogru: 'Kemal Usta ince belliyi ışığa tutuyor. Tavşan kanı. Bir şey demiyor; ikinci bardağı da sana dolduruyor.', yanlis: 'Kemal Usta bardağa bakıyor. “Muslukçu” diyor, ama gülümseyerek. Bardağı yine de içiyor.' } },
      choices: [
        { t: 'Kemal Usta’nın çayını doğru demledin.', to: 'g5cay_iyi', sonuc: 'dogru', set: 'g5_cay_dogru', adim: 'v5_mektup.cay' },
        { t: 'Çay biraz muslukçu oldu.', to: 'g5cay_kotu', set: 'g5_cay_karisik' }] },

    g5cay_iyi: { set: 'vapur_guverte', mood: 'vapur_guverte', on: ['kemal', 'metin'], lines: [
      ['kemal', 'Otuz yılda iki çırak yetiştirdim. Biri gitti, biri öldü. Sen üçüncüsün. Ölme.'],
      [N, 'Güvertede Metin fenerini sallıyor. Uzaktan bile çayın rengini görmüş gibi.']],
      next: 'e7m' },

    g5cay_kotu: { set: 'vapur_guverte', mood: 'vapur_guverte', on: ['kemal', 'metin'], lines: [
      ['kemal', 'Neyse. Kaptanınkinden iyi. Kaptan çayı da dümen gibi tutar; sert.'],
      [N, 'Güvertede Metin fenerini sallıyor. Bardağını havaya kaldırıyorsun, o da fenerini.']],
      next: 'e7m' },

    e7m: { set: 'vapur_guverte', mood: 'vapur_guverte', on: ['kemal', 'metin'], lines: [
      [N, 'Avucunda görünmez bir mektup var. Büyük harflerle bir adın yazıldığı bir mektup.'],
      [N, 'İskelenin öbür ucunda Kadıköy vapuru yanaşıyor. İnsanlar kalası koşarak iniyor, biri simit alıyor, biri birine sarılıyor. Hayat bu iskelede hiç durmamış.'],
      ['kemal', 'Kaptan da geliyor. Her akşam. Yanıma oturmaz; şurada, iskelenin direğinin dibinde durur. Bir saat vapura bakar, sonra gider.'],
      ['kemal', 'Konuşmuyoruz. Kırk yıllık kaptan, on yedi yıllık çaycı. Konuşacak ne var?'],
      [N, 'Kemal Usta bunu söylerken gözü iskelenin direğinde. Direğin dibinde bir izmarit ve bir ayakkabı izi var, bugün de gelmiş.'],
      [N, 'Kemal Usta’nın çayı her zamanki gibi tam kıvamında: sıcak, koyu, iki şeker. Tuz yok, sen bu ayrıcalığı kazandın.'],
      [N, 'Önce kime söyleyeceksin? Kemal Usta yanında, Metin güvertede, Nazlı’nın numarası telefonunda.']],
      ipucu: 'Bir haber önce kime ulaşırsa, onun yüzünde biçimlenir. Bir yaşlı adamın adı, bir oğulun babası, bir kızın babası.',
      choices: [
        { t: 'Kemal Usta’ya söyle: “Cemal Bey adınızı biliyordu. Bir mektupta yazmış.”', to: 'e7a', set: 'kemale_soyledin', adim: 'v5_mektup.haber' },
        { t: 'Şeridin altından geç, güverteye çık; Metin’e söyle.', to: 'e7b', set: 'metine_soyledin', adim: 'v5_mektup.haber', guven: { metin: +1 } },
        { t: 'Nazlı’yı ara. Babasının o gecesini ona sen söyle.', to: 'e7c', set: 'nazliya_soyledin', adim: 'v5_mektup.haber', guven: { nazli: +1, komiser: -1 }, toast: 'Telefon üçüncü çalışta açıldı.' }] },

    e7a: { set: 'vapur_guverte', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Söylüyorsun: mektubu, vakfı, “İlk adı Kemal Usta”, “Adını bilmiyordum. Senin dosyanda okudum.”'],
      [N, 'Kemal Usta’nın elindeki bardak kımıldamıyor. Çay buhar çıkarmaya devam ediyor ve buhar yüzüne yükseliyor, gözlüğü olsa buğulanacak.'],
      ['kemal', 'Adımı mı yazmış?'],
      ['kemal', 'On altı yıl. Bir kere “Kemal” demedi. Ölmeden önce yazmış.'],
      [N, 'Bardağı babanın dibine bırakıp üç parmaklı elini dizinin üstüne koyuyor ve bir süre o ele bakıyor.'],
      ['kemal', 'Senin dosyanda okumuş. Sen yazmışsın, o okumuş.'],
      ['kemal', 'Yani adımı ona sen söylemişsin. On altı yıl ben söyleyemedim; sen söylemişsin.'],
      [N, 'Utangaç, kısa, yaşlı bir gülüşle gülüyor. Gözleri gülmüyor, doluyor.'],
      [N, 'Kemal Usta’nın çayına üç yıl boyunca tuz attığını itiraf ettiği gece aklına geliyor. Bir tutam tuz, bir intikam.', 'sorgu2_kemal'],
      ['kemal', 'Tuz attım ona. Üç yıl. O da bana vakıf kurmuş. Hangimiz daha kötü adam?', 'sorgu2_kemal'],
      [N, 'Martı korkuluktan kalkıp iskelenin babasına, Kemal Usta’nın yanına konuyor ve tek ayağının üstünde ona bakıyor.'],
      [N, 'Kemal Usta cebinden bir simit parçası çıkarıp ona atıyor: “Fikret, duydun mu? Adım varmış.”']],
      next: 'e8' },

    e7b: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Şeridin altından geçiyorsun. Metin korkuluktan elini uzatıyor. Kalas yok, iskelenin kenarıyla vapur arasında bir adımlık boşluk var.'],
      [N, 'Elini tutuyorsun. Bu sefer gres yok, temiz, soğuk, nasırlı bir el. Seni tek çekişte güverteye alıyor.'],
      [N, 'Ona mektubu anlatıyorsun: 2003, çekim, para verdim, kalktı.'],
      [N, 'Metin bir şey demeden korkuluğa yaslanıp suya bakıyor.'],
      ['metin', 'Biliyordum.'],
      [N, 'Tek kelime. Bir taş gibi suya düşüyor.'],
      ['metin', 'Yani... hep biliyordum. On yaşındaydım. Bir adam vardı o gece, genç, uzun paltolu. Kaptanın odasına girip çıktı.'],
      ['metin', 'Babam onunla kavga etti. Sonra kaptan düştü. Babam o gece bana “unut” dedi. Ben de unuttum.'],
      ['metin', 'Sonra on altı yıl her perşembe o adam bu vapura bindi. Yüzünü hiç hatırlamadım. Hatırlamak istemedim.'],
      [N, 'Dün çay bahçesine giderken babasını sormuştun. Bu konuyu orada kapatırız demişti, ama kapatamamış.', 'baba_sordun'],
      [N, 'Yüzünü sana çeviriyor. Gözleri kızarık, rüzgârdan değil.'],
      ['metin', 'Sana söylemedim. Vapurda, makine dairesinde, kapının arkasında. Hiç söylemedim. Özür dilerim.'],
      [N, 'Elini tutmaya devam ediyorsun, bırakmayı unutmuşsun. O da hatırlatmıyor.'],
      ['metin', 'Bir şey daha. Babam o geceden sonra denize bir daha çıkmadı. Kuzguncuk’ta bir kahvede tavla oynar. Kimseyle konuşmaz.'],
      ['metin', 'Ama bazen gece yarısı uyanıp pencereye gider. Vapur düdüğü duyunca. Son vapurun düdüğünü.']],
      next: 'e8' },

    e7c: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Telefon üçüncü çalışta açılıyor. Nazlı bir şey söylemiyor, yalnızca nefesini duyuyorsun. Bekliyor.'],
      [N, 'Komiser “Bu bir rica değil” demişti, biliyorsun. Yine de anlatıyorsun.'],
      [N, 'Mektubu, 2003’ü, çekimi, fırtınayı: “Kaptan kalkmasın dedi. Para verdim. Kalktı.”'],
      [N, 'Hattın öbür ucunda ne bir nefes ne bir hışırtı var. Telefonu kulağından çekip ekrana bakıyorsun. Hat açık.'],
      [N, 'Sonra bir ses: bir kalemin kapağı. Tık.'],
      ['nazli', 'Bir şey soracağım. Para kime verilmiş?'],
      [N, 'Bilmediğini söylüyorsun. Mektupta yazmıyor.'],
      ['nazli', 'Ben biliyorum. Bilmeden biliyormuşum. Yirmi yıldır bana bakamayan bir adam var.'],
      [N, 'Sesi bir hastane koridoru kadar düz. Sonra bir kez, çok kısa, cam gibi kırılıyor.'],
      ['nazli', 'Yirmi yıl. Ben onun dizilerini yazdım. Her perşembe arkasından vapura bindim. Babamı öldürdüğü vapura.'],
      ['nazli', 'Teşekkür ederim. Söylediğin için. Kimse söylemezdi.'],
      [N, 'Hat kapanıyor ve telefonu indiriyorsun. Kemal Usta sana bakıyor. Ne konuştuğunu anlamış gibi.'],
      [N, 'Bir kadına babasının neden öldüğünü söyledin. Şimdi o kadın bu bilgiyle bu şehrin bir yerinde. Ne yapacak?']],
      next: 'e8' },

    // ---------- Akşam, mühürlü vapur ----------
    e8: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Akşam iniyor ve iskelenin ışıkları yanıyor. Kemal Usta termosunu toplayıp gidiyor, giderken dönüp vapura bir el sallıyor.'],
      [N, 'Metin seni güverteye çağırıyor. Pompalar çalışıyor ve ayaklarının altında ince bir uğultu var. Vapurun nabzı değil, ama nabza benziyor.'],
      [N, 'Birinci Mevki’nin kapısı mühürlü, sürgülü kapının önünde polis bandı çarpı şeklinde gerilmiş. Perde içeride, kımıldamıyor.'],
      [N, 'Metin köşkün merdiveninin dibine oturup seni yanına çağırıyor. Basamak dar ve omuzlarınız değiyor.'],
      ['metin', 'Burası benim yerimdi. Çocukken. Babam köşkte, ben burada. Kaptan aşağı inince başımı okşardı.'],
      ['metin', '“Makinist olacaksın” derdi. “Kaptanı herkes görür; makinisti kimse görmez. Vapuru yüzdüren makinisttir.”'],
      [N, 'Karanlıkta, yanında, yumuşak bir gülüşle güldüğünü duyuyorsun.'],
      [N, 'Bir gece önce bu güvertede halat tutmuş, avuçların yanmıştı. Şimdi aynı yerde oturuyorsun ve avuçların sıcak.', 'guvertede'],
      [N, 'Metin cebinden bir simit poşeti çıkarıyor. İçinde iki simit var ve bu sefer sıcak.', 'metinle_yurudun'],
      ['metin', 'Bu sefer soğumadı. Bekletmedim.', 'metinle_yurudun'],
      [N, 'Kaptan köşkünün camı arkanızda, karanlık. İçeride Rıza Kaptan’ın çerçevesi duvarda duruyor olmalı. Son sefer de bir seferdir.'],
      [N, 'Yukarıda Fikret kanatlarını bir kez açıp kapatıyor. Bir şey diyecekmiş de vazgeçmiş gibi.']],
      ipucu: 'Bu merdivende kalırsan bir şey yumuşar. Babasını sorarsan bir şey açılır. Gidersen her şey olduğu yerde, sana bekler.',
      choices: [
        { t: 'Kal. Bir şey sorma. Başını omzuna yasla.', to: 'e8a', set: 'guvertede_kaldin', guven: { metin: +1 }, toast: 'Metin nefesini tuttu. Sonra bıraktı.' },
        { t: '“Baban o gece ne gördü? Her şeyi anlat.”', to: 'e8b', set: 'metin_anlatti' },
        { t: '“Gitmem lazım. Yarın erken.”', to: 'e8c', set: 'iskeleden_gittin', guven: { metin: -1 } }] },

    e8a: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Başını omzuna yaslıyorsun. Tulumun kumaşı kaba, mazot ve sabun kokuyor, kazağının kokusu.'],
      [N, 'Metin kıpırdamıyor ve nefesini tutuyor. Sonra bırakıyor ve bırakışını yüzünde hissediyorsun.'],
      [N, 'Bir süre sonra elini senin elinin üstüne koyuyor. Basamağın tahtasında iki el.'],
      ['metin', 'Bu vapur emekliye ayrılacakmış. Şirket söyledi. Bir son sefer, sonra hurdaya.'],
      ['metin', 'Ben bir son sefer daha yapmak istemiyorum. Ama sen binersen yaparım.'],
      [N, 'Cevap vermiyorsun, elini çevirip avucunu onunkine kapatıyorsun. Cevap bu.'],
      [N, 'Fikret korkuluktan inip köşkün merdiveninin en üst basamağına konuyor ve ikinize tepeden bakıyor. Ayıplar gibi değil, nöbet tutar gibi.']],
      next: 'g5metin' },

    e8b: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      ['metin', 'Babam mı? Her şeyi mi?'],
      [N, 'Yorgun bir gülümsemeyle gülümsüyor, sonra gülümseme gidiyor.'],
      ['metin', 'Babam bana hiçbir şey anlatmadı. Yirmi iki yıl. “Unut” dedi, unuttum, o da bir daha açmadı.'],
      ['metin', 'Ama bildiğim bir şey var. O gece köşkte bir defter vardı. Kaptanın defteri. Yolcuların hikâyelerini yazardı.'],
      ['metin', 'Bana da okurdu bazen. “Bu adam her gün aynı yerde iner ama hiç aynı yere gitmez” gibi şeyler.'],
      [N, 'Metin halatın ucunu parmağına doluyor, sonra çözüyor.'],
      ['metin', 'Kaptan düştükten sonra o defter yoktu. Babam her yere baktı. Sonra aramayı bıraktı.'],
      [N, 'Kahverengi, kalın, deri kaplı bir defter. Sevim bu sabah kocasının o gece eve getirdiği bir defterden söz etmişti.', 'sevime_defter'],
      ['metin', 'Babam Kuzguncuk’ta oturuyor. Yusuf Reis. Konuşmaz kimseyle. Ama belki seninle konuşur.'],
      ['metin', 'Seninle herkes konuşuyor. Fark ettin mi? Kemal Abi, Kaptan, ben. Herkes sana bir şey anlatıyor.'],
      [N, 'Bunu söylerken sana bakıyor. Bir iltifat mı, bir uyarı mı, anlayamıyorsun. Galiba ikisi.']],
      next: 'g5metin' },

    e8c: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Kalkıyorsun ve yarın erken, diyorsun. Neyin erken olduğunu bilmiyorsun.'],
      [N, 'Metin başını sallayıp seni iskelenin kenarına kadar götürüyor ve elini uzatıyor. Tutup iskeleye geçiyorsun.'],
      [N, 'Bıraktığında elinde bir şey kalıyor. Bu kez simit poşeti değil, ucunda tahtadan bir martı olan küçük, pirinç bir anahtarlık.'],
      ['metin', 'Makine dairesinin anahtarı. Yedeği. Bir gün lazım olursa.'],
      [N, 'Neden lazım olsun, diye soruyorsun. Omuz silkiyor.'],
      ['metin', 'Bilmem. Bu vapurda herkes bir anahtar taşıyor. Sen de taşı.']],
      next: 'g5metin' },

    // ---------- Eve dönüş: Ece ----------
    // Mini oyun (sohbet): Moda vapurunda Metin yazıyor.
    g5metin: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Karaköy’den kalkan vapurun alt salonu. Telefonun titriyor. Metin. On dakika önce güvertede yanındaydı.']],
      ipucu: 'Metin babasından söz ediyor ama aslında bir kapı aralıyor. Ona nasıl cevap verdiğin, yarın sabah o kapıdan nasıl gireceğini belirler.',
      oyun: { tur: 'sohbet', kim: 'metin', soru: 'Metin yazıyor.', akis: [
        ['metin', 'vapura bindin mi. hangi vapur. kaptanı kim'],
        ['metin', 'şaka. ama bilmek istiyorum yine de'],
        { secenek: [
          { t: 'Kadıköy vapuru. Kaptanı bıyıklı.', y: 0, cevap: [['metin', 'bıyıklıysa iyidir. bıyıklı kaptan batırmaz']] },
          { t: 'Bindim. Senin vapurun daha güzeldi.', y: 1, cevap: [['metin', 'daha güzel değil. daha yaşlı. ama sağ ol']] },
          { t: 'Metin, kaptanları boş ver.', y: -1, cevap: [['metin', 'boş veremem. babam da kaptan olacaktı']] }] },
        ['metin', 'yarın babam kuzguncuk’ta. kahvede tavla oynar. konuşmaz ama'],
        ['metin', 'gelmek istersen ben de gelirim. o konuşmazsa ben konuşurum'],
        { secenek: [
          { t: 'Gelirim. Dokuzda. Simit benden.', y: 1, sonuc: 'gel', cevap: [['metin', 'simit senden. soru da senden. ben çayı söylerim']] },
          { t: 'Babana ne soracağımı bilmiyorum Metin.', y: 0, sonuc: 'tedirgin', cevap: [['metin', 'ben de bilmiyorum. yirmi iki yıldır']] }] }],
        sonucMetni: { gel: 'Metin bir vapur emojisi atıyor. Sonra bir tavla zarı. İkisi de altı.', tedirgin: 'Metin “dokuz” yazıyor. Sonra hiçbir şey.' } },
      choices: [
        { t: 'Metin’e sabah Kuzguncuk’ta olacağını yazdın.', to: 'g5metin_iyi', sonuc: 'gel', set: 'g5_kuzguncuk_soz', guven: { metin: +1 }, adim: 'v5_mektup.metin' },
        { t: 'Metin’e ne soracağını bilmediğini yazdın.', to: 'g5metin_kotu', set: 'g5_kuzguncuk_tedirgin' }] },

    g5metin_iyi: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Vapurun camında Haydarpaşa’nın kulesi geçiyor. Yarın bir yaşlı adama bir soru götüreceksin. Bir de simit.']],
      next: 'e8x' },

    g5metin_kotu: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Vapurun camında Haydarpaşa’nın kulesi geçiyor. Dokuz. Bir saat, bir masa, bir yaşlı adam. Soru yok.']],
      next: 'e8x' },

    e8x: { set: 'apartman', mood: 'gece', on: ['ece'], lines: [
      [N, 'Moda’ya başka bir vapurla, başka bir kaptanla dönüyorsun. Salonda çay ocağı yok. Bir otomat, bir kahve makinesi ve bir televizyon var.'],
      [N, 'Televizyondaki haberlerde ödül töreninde elinde bronz vapurla Cemal Ulubay’ın eski bir fotoğrafı var. Kimse başını kaldırıp bakmıyor.'],
      [N, 'Pencereden Haydarpaşa’nın açığına bakıyorsun. Perşembe gecesi motorun durduğu yer burası olmalı. Deniz bu akşam düz ve kaygısız, sanki hiçbir şey olmamış.'],
      [N, 'Karaköy’de dörtte iskeleye bakmıştın. Ece söz verdiği bankta oturuyordu. Uzaktan el salladı, yanına gelmedi.', 'g4_ece_iskele'],
      [N, 'Dün gece Ece’ye doğruyu yazmıştın. Bütün gün ondan tek mesaj gelmedi. Doğru bazen böyle susar.', 'g4_ece_durust'],
      [N, 'Dün geceki “unut gitsin” hâlâ telefonunda. Unutmadın. O da unutmamış olmalı.', 'g4_ece_uzak'],
      [N, 'Eve girer girmez telefon çalıyor. Ekranda bir yıldız.', '!ece_sakladin'],
      [N, 'Eve girer girmez telefon çalıyor. Ekranda tek kelime: Sandal.', 'ece_sakladin'],
      [N, 'Eve girer girmez telefon çalıyor: Ece. Numarasını vermemişti, bir yerden bulmuş.', 'ece_gectin'],
      ['ece', 'Haberleri gördüm. Bir mektup açılmış. Herkes bir şey söylüyor, kimse bir şey bilmiyor.'],
      ['ece', 'Sana bir şey söyleyeceğim, sonra kapatacağım. Bu gece Nazlı Abla beni aradı.'],
      ['ece', 'Yıllardır her pazartesi prova okumaları yapardık; ben, o ve birkaç oyuncu. Bu pazartesiyi iptal etti. Hiç iptal etmezdi.'],
      [N, 'Hattın öbür ucunda bir kapı kapanıyor. Ece sesini alçaltıyor.'],
      ['ece', 'Sesi tuhaftı. Prova okurken bir sahnenin en ağır yerinde sesini kısar, fısıltıya indirir; herkes susar. Telefonda öyle konuştu.'],
      ['ece', 'Bütün konuşma boyunca. Sanki en ağır sahnedeymiş gibi.'],
      [N, 'Polise vermediği adı, bergamotu, Ece senden başka kimseye söylememişti. Şimdi bir sesi anlatıyor.', 'ece_sordun4'],
      [N, 'Koridorda ona özür dilemiştin. Bu telefon o özrün karşılığı gibi, kısa, beceriksiz ve sıcak.', 'ece_ozur'],
      ['ece', 'Bir şey daha sordu. “Gazeteci seninle konuşuyor mu?” dedi. Ben de “Hayır” dedim.'],
      [N, 'Ece bir an susuyor. Arkasından bir otobüs geçiyor, kapıları tıslayarak açılıyor.'],
      ['ece', 'Yalan söyledim. Nazlı Abla’ya ömrümde ilk kez yalan söyledim. Kalbim hâlâ çarpıyor.'],
      [N, 'Telefonu kulağına bastırıyorsun. Ece’nin nefesi hızlı, bir sahneden yeni inmiş biri gibi.', 'ece>=3'],
      ['ece', 'Dikkat et, olur mu? Sen dikkat et. Ben çok dikkat ettim, bak ne oldu.', 'ece>=3'],
      ['ece', 'Neyse. Sana bunu borçluydum galiba. Ya da borçlu değildim. Bilmiyorum. İyi geceler.', 'ece<3'],
      [N, 'Hat kapanıyor ve telefonu masaya bırakıyorsun. Sesini kısan bir kadın. En ağır sahnedeymiş gibi.']],
      next: 'e9' },

    // ---------- Gece telefonu ----------
    e9: { set: 'apartman', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Moda, gece yarısına on var. Pano duvarda ve ortasındaki kâğıdın yanına yeni bir kâğıt iğneledin: 2003.'],
      [N, 'Telefon kayıtlı olmayan bir numaradan çalıyor. Bir an duraksayıp açıyorsun.'],
      [N, 'Önce rüzgâr sesi, sonra bir öksürük, sonra o boğuk, yorgun ses. Hoparlörden “Sayın yolcularımız” diyen ses.'],
      ['hayri', 'Gazeteci. Ben Hayri.'],
      ['hayri', 'Numaranı Metin’den aldım. Kızma ona; ben zorla aldım.'],
      [N, 'Arkasından bir martı çığlığı ve suyun bir yere vuruşu geliyor. İskelede mi, bir vapurda mı?'],
      ['hayri', 'Perşembe gecesi köşkten bir şey gördüm. Yirmi yıldır bakmadığım bir şeye o gece baktım.'],
      ['hayri', 'Defterime yazdım. Sonra korktum. Sayfayı yırttım. Çay döktüm dedim; yalan.'],
      ['hayri', 'Bir şey daha var. 2003. Mektupta ne yazıyor, biliyorum; Komiser söylemedi ama biliyorum. Para verdim, kalktı.'],
      [N, 'Rüzgâr bir an hattı kesiyor. Sonra sesi geri geliyor, daha yakından.'],
      ['hayri', 'Parayı ben aldım.'],
      [N, 'Bunu söyledikten sonra bir süre susuyor ve rüzgâr hattın içinden geçiyor.'],
      [N, 'Mektubu ona sen anlatmadın. Kemal Usta’ya anlattın, ve Kemal Usta iskelede her akşam Kaptanla aynı havayı soluyor.', 'kemale_soyledin'],
      [N, 'Mektubu Nazlı’ya anlattın. Nazlı bu akşam ne yaptı? Hayri bunu nereden öğrendi?', 'nazliya_soyledin'],
      ['hayri', 'Sana anlatacağım. Hepsini. Yarın gece. Gece yarısı, Karaköy, Nilüfer Hanım’ın kalasının başında.'],
      ['hayri', 'Ama önce bir kişiye bir şans vereceğim. Rıza Kaptan’ın hatırına. Ona bir şans borçluyum.'],
      [N, 'Sesi bir an uzaklaşıyor. Telefonu ağzından çekmiş, başka bir yere bakıyor olmalı. Sonra yeniden yaklaşıyor.'],
      ['hayri', 'Vapuru yarın akşam tersaneye çekecekler. Hasköy’e. Polis izin vermiş. Bakım, diyorlar; ben biliyorum ne olduğunu.'],
      ['hayri', 'Son bakım. Sonra bir son sefer, sonra sökücü. Kırk yıl bu vapurun köşkünde durdum; sökülmesine bakmam.'],
      [N, 'Bunu söylerken sesi titremiyor, yalnızca çok yavaşlıyor. İskeleye yanaşan bir vapur gibi.'],
      [N, 'Metin bu akşam vapurun emekliye ayrılacağını söylemişti: bir son sefer, sonra hurda.', 'guvertede_kaldin'],
      [N, 'Kaptanı aslında tanımıyorsun. İki gece, bir köşk, bir termos çay. Yine de sesinden, bir şeyi bitirmeye karar vermiş bir adamın sesi olduğunu anlıyorsun.']],
      ipucu: 'Kaptan bir şeyi bir gün daha beklemek istiyor. Ona inanırsan bir sabah kazanırsın; inanmazsan bir gece. Komisere söylersen ikisini de.',
      choices: [
        { t: '“Tamam. Yarın gece yarısı. Oradayım.”', to: 'e10', set: 'hayriye_evet', toast: 'Kaptan bir şey diyecekti. Demedi.' },
        { t: '“Şimdi anlatın. Yarın çok uzak.”', to: 'e10', set: 'hayriye_simdi' },
        { t: '“Kaptanım, Komiser Feride’ye söyleyin. Benden önce.”', to: 'e10', set: 'hayri_komisere', guven: { komiser: +1 } }] },

    e10: { set: 'apartman', mood: 'gergin', on: ['hayri'], son: true, lines: [
      [N, 'Kaptanın nefesi hattın içinde ağır, bir merdiven çıkmış gibi.'],
      ['hayri', 'Yarın. Gece yarısı. Daha erken olmaz; önce o şansı vermem lazım.', 'hayriye_evet'],
      ['hayri', 'Şimdi olmaz. Telefonda anlatılacak şey değil. Bir de... önce o şansı vermem lazım.', 'hayriye_simdi'],
      ['hayri', 'Komiser. Evet. Ona da söyleyeceğim. Ama önce sana, sonra ona. Bir de ondan önce...', 'hayri_komisere'],
      [N, 'Kime şans vereceğini soruyorsun ve Kaptan kısa, boğuk bir kahkaha atıyor.'],
      ['hayri', 'Sen biliyorsun. Hepiniz biliyorsunuz. Bir ben bilmiyormuş gibi yaptım yirmi yıl.'],
      ['hayri', 'Bir şey daha söyleyeyim, gazeteci. Ben o gece Rıza Kaptan’ın yanındaydım. Kalbi tuttu. Bana “sür” dedi.'],
      ['hayri', 'Ben de sürdüm. Ama para cebimdeydi. Kırk yıllık kaptanlığın ilk parası. Son sefer de bir seferdir.'],
      [N, 'Hat cızırdıyor ve uzakta bir düdük çalıyor. Bir vapur mu, bir gemi mi, bir römorkör mü?'],
      ['hayri', 'Yarın. Gece yarısı. Kalasın başı. Geç kalma.'],
      ['hayri', 'Son vapur kimseyi beklemez.'],
      [N, 'Hat kapanıyor. Ekrana bakıyorsun: arama süresi dört dakika on bir saniye.'],
      [N, 'Telefonu bırakıp panonun önünde duruyorsun. 2003 kâğıdının altına bir ad yazıyorsun, Hayri, ve bir ok çiziyorsun. Okun ucunu nereye çevireceğini bilmiyorsun.'],
      [N, 'Telefon bir kez daha titriyor. Nazlı’dan bir mesaj.'],
      [N, '“Kaptan Hayri bu gece beni aradı. Yarın görüşmek istiyor. Gitmeli miyim; sen olsan gider miydin?”'],
      [N, 'Noktalı virgül ve bir soru işareti. Bu hafta ilk kez Nazlı Erk birine bir şey soruyor.'],
      [N, 'Kaptan ona bir şans vermek istiyor, Nazlı sana soruyor. Ve sen iki kişinin arasında, iki saatin arasında, gece yarısına on dakika kala bir mesajın başında duruyorsun.'],
      [N, 'Ne yazacaksın?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: İskele Kahvesi. Rıza Kaptan’ın son seferi, Kuzguncuk’ta bir yaşlı tayfa ve gece yarısı bir kalasın başında gelmeyen bir adam.' }
  }
};
