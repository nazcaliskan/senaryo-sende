import { N } from '../_ortak.js';
import { komiser, lale, fehime } from './kadro.js';

// Birinci Mevki · 1. Sezon · Bölüm 8: "Kalem İzi"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: oyuncunun evi, salı şafağı (Metin kapıda) -> Tarık Abi’nin telefonu (şehir Kaptanı katil ilan etti) ->
// Karaköy iskelesi (Kemal Usta, Kaptanın zarfı) -> Cihangir, Lodos Sahaf (Lale Sonay; 2004) -> Kadıköy çarşısı, balık
// pazarı (Fehime Teyze) -> Kadıköy Emniyeti (kalem izi) -> oyuncunun evi, gece -> Sevim’in telefonu (bölüm sonu).
// MEKÂNLAR: apartman (Moda’daki ev), sokak (Karaköy iskelesi önü; Kadıköy çarşısı, Güneşlibahçe Sokağı),
//   kafe (Lodos Sahaf: Cihangir’de, bir yokuşun köşesinde, tavana kadar kitap rafları, dört masa, bir semaver;
//   kitapların arasında kahve içilen bir sahaf), resmi_daire (Kadıköy Emniyeti).
// YENİ KARAKTERLER: lale (Lale Sonay, altmış dördünde, Lodos Yayınları’nın eski editörü; 2004’te kovuldu; şimdi sahaf;
//   gümüş saçları kurşun kalemle topuz yapılmış, okurken gözlüğünü başının üstüne iter), fehime (Fehime Teyze; Kadıköy
//   balık pazarında, kızının manav tezgâhında oturur). komiser.
//
// Önceki bölümlerden okunan bayraklar: kamera_izledin / kamera_komisere / kamera_sakla, metine_inandim / metine_sordun /
//   metine_sustun, yokusta_opustun, zarf_actin / zarf_bekle / zarf_komisere, tarik_soz / istifa / uc_gun, doktora_cep,
//   nazli_takip / nazli_yalan_yuz, sevim_oda_evet / sevim_oda_komiser / sevim_oda_hayir, guvertede / izledin,
//   kaydi_dinledin, ece_tanik, cumle_ilk, roman_sordun.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   tebesir_sordun / metin_iceri / metin_kizdin        şafakta kapıda Metin
//   hayri_yazmadin / soru_yazdin / yazmadan_ciktin     şehrin manşetine karşı ne yaptın
//   kemalle_okudun / kemal_hayri / kemal_vakif         Karaköy’de Kemal Usta
//   lale_roman / lale_sozlesme / lale_eposta           Lale Sonay’a nasıl girdin
//   lale_bolum / lale_mektup / lale_cumle              Lale’ye neyi sordun
//   mandalina_anlattin / mandalina_aldin / fehime_dogrudan   Fehime Teyze
//   nazliyi_cagirin / cenazeyi_bekle / savciya_git     kalem izi ortaya çıkınca Komisere ne dedin
//   nazliya_eposta / fehimeyi_soyledin / karanfil_aldin   Kadıköy iskelesinde, karanfil alan Nazlı’ya ne dedin
//   metinle_kaldin / ece_aradin8 / yalniz_yazdin       gece

export const cast = { komiser, lale, fehime };

export const bolum8 = {
  start: 'h1',
  nodes: {
    // ---------- Ev, şafak ----------
    h1: { set: 'apartman', bolum: 'Bölüm 8 · Kalem İzi', mood: 'safak', on: ['metin'], lines: [
      [N, 'Şehir bu sabah bir ölüyü katil ilan etti. İyi bir hikâyenin her zaman doğru hikâye olmadığını yalnızca sen ve bir sahafta oturan yaşlı bir kadın biliyorsunuz.'],
      [N, 'Salı, sabah altı ve hiç uyumadın; Komiserin “Bu gece uyumayın” sözüne uydun, zaten uyuyamazdın da.'],
      [N, 'Kapı çalıyor; iki kez değil, bir kez, kısa ve utangaç.'],
      [N, 'Gözetleme deliğinden bakıyorsun; merdiven ışığı yanık, lacivert bir tulum, bir elde beyaz bir sargı, öbüründe bir poşet.'],
      [N, 'Açıyorsun ve eşikte Metin duruyor; yüzü uykusuz, saçı dağınık, sakalı iki günlük, gözleri kıpkırmızı.'],
      ['metin', 'Simit. Yine. Biliyorum.'],
      ['metin', 'Bu sefer sıcak. Fırının önünde bekledim, ilk tepsi çıkınca aldım.'],
      [N, 'Poşeti uzatıyor; elinin sargısının kenarında kurumuş bir kan lekesi var.'],
      [N, 'Kapıcının oğlunun kaydını izledin: basamakta simidine gülen bir adam. Şimdi aynı adam, aynı basamağın üç kat yukarısında, aynı poşetle.', 'kamera_izledin'],
      [N, 'Kaydı Komisere sen haber vermiştin ve Metin bunu biliyor olmalı; gözlerinde bir teşekkür ve bir utanç yan yana duruyor.', 'kamera_komisere'],
      [N, 'Kapıcıdan kimseye söylememesini rica etmiştin, ama kapıcı çoktan söylemişti; Metin bunu da biliyor.', 'kamera_sakla'],
      [N, 'Kelepçenin önünde ona inandığını ve sormayacağını söylemiştin; şimdi sormana gerek kalmadan cevap kapında duruyor.', 'metine_inandim'],
      [N, 'Kelepçenin önünde ona sormuştun ve sana söyleyemem demişti; şimdi söylemesine gerek yok.', 'metine_sordun'],
      [N, 'Kelepçenin önünde hiçbir şey söylememiştin ve o “Sen de mi?” demişti; şimdi elinde bir simit poşetiyle kapında, o soruyu geri alıyormuş gibi duruyor.', 'metine_sustun'],
      ['metin', 'Kapıcı amca anlattı herhalde. Rezil oldum. Bütün emniyet izledi. Bir polis bana “afiyet olsun” dedi.'],
      ['metin', 'Söyleyemedim, çünkü... çünkü bir adam ölmüştü ve ben senin kapının önünde simit yiyordum. Bunu nasıl söylerim?'],
      [N, 'Elinin sargısına bakıyorsun. Pazar gecesi bir rıhtımda, ıslak taşların üstünde o eli sen bir mendille sarmıştın; bu sargı yeni, biri onu emniyette değiştirmiş.'],
      [N, 'Merdivenden çıkan bir kedi Metin’in bacaklarına sürtünüp geçiyor; Metin sana bakmamak için kediye bakıyor. Kedi bu işten memnun.']],
      ipucu: 'Bu kapı eşiğinde ne dersen, Metin’in bundan sonra sana neyi söyleyip neyi söylemeyeceği değişir. Gülebilirsin, kızabilirsin ya da yalnızca kapıyı açık tutabilirsin.',
      choices: [
        { t: '“Basamağa tebeşirle ne çizdin?”', to: 'h1a', set: 'tebesir_sordun', guven: { metin: +1 }, toast: 'Metin kulaklarına kadar kızardı.' },
        { t: 'Bir şey deme. Kenara çekil, içeri al.', to: 'h1b', set: 'metin_iceri', guven: { metin: +1 } },
        { t: '“Hapse giriyordun! Bir simit için mi sustun?”', to: 'h1c', set: 'metin_kizdin' }] },

    h1a: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Metin kulaklarına kadar kızarıyor ve gözünü kediden ayırmıyor.'],
      ['metin', 'Tebeşir. Kapıcı amca onu da mı söyledi?'],
      ['metin', 'Bir vapur. Kötü bir vapur. Bacası eğri. Bir de iki düdük çizgisi. Kısa, kısa.'],
      [N, 'İki düdük, kısa kısa, bir onun için. Romanın ilk bölümünü ona anlatmamıştın; bunu başka bir yerden biliyor.'],
      ['metin', 'Rıza Kaptan kızına öyle çalardı. Babam anlatırdı. Ben de... saçma. Biliyorum.'],
      [N, 'Saçma değil, diyorsun; Metin ilk kez kediyi bırakıp sana bakıyor.'],
      [N, 'Simit poşetini alıyorsun ve elleriniz poşetin üstünde bir an kalıyor; sıcak.']],
      next: 'h1x' },

    h1b: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Hiçbir şey demeden kenara çekilip kapıyı ardına kadar açık tutuyorsun.'],
      [N, 'Metin bir an duraksıyor, sonra eşiği geçiyor; kitap yığınlarının, panonun ve balkonun arasında, bir makine dairesine ilk kez inen biri kadar dikkatli.'],
      [N, 'Panonun önünde durup iplere, iğnelere, kâğıtlara bakıyor ve kendi adını bir iğnenin ucunda, Fikret’in yanında görüyor.'],
      ['metin', 'Fikret’in yanına koymuşsun beni.'],
      [N, 'Bu hafta ilk kez gerçekten, omuzları sarsılarak gülüyor; sonra yorgunluk bastırıyor ve gülüş bir iç çekişe dönüşüyor.'],
      [N, 'Mutfağa geçip çay koyuyorsun; Metin balkon kapısının önünde Haydarpaşa’nın açığından geçen bir vapura bakıyor.'],
      [N, 'Çayı getirirken iki şeker koymuşsun, birini kendi bardağına, birini onunkine. Bakıyor: “Ben şekersiz içerim.” Sonra yine de içiyor.']],
      next: 'h1x' },

    h1c: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Sesin yüksek çıkıyor ve merdiven boşluğunda yankılanıyor; kedi kaçıyor.'],
      [N, 'Metin bir adım geri atıp duruyor, ama poşeti indirmiyor.'],
      ['metin', 'Evet. Bir simit için. Bir simit ve... bir basamak için.'],
      ['metin', 'Bir de şunun için: söyleseydim, sen bunu bir haber yapacaktın. “Makinist gazetecinin kapısında bekledi.” Herkes okuyacaktı.'],
      ['metin', 'Bazı şeyler haber olmasın istedim. Bu kadar.'],
      [N, 'Sesi kızgın değil, kırgın; bir halatın gerilip kopmadan bir yerde durması gibi.'],
      [N, 'Poşeti sana uzatıyor ve alıyorsun; bir şey söylemek istiyorsun, ama özür mü teşekkür mü, karar veremiyorsun.'],
      [N, 'Metin merdivenin başında durup dönüyor: “Haklısın ama. Bir dahaki sefere basarım zile.”']],
      next: 'h1x' },

    h1x: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Televizyon sesi kısık, açık kalmış; sabah haberlerinde önce Nilüfer Hanım’ın eski bir fotoğrafı, sonra Hayri’nin, sonra Cemal’in.'],
      [N, 'Altta kayan yazı: “Yapımcı cinayetinde sır perdesi aralandı: Katil son vapurun kaptanı. Kaptan itiraf edip denize atladı.”'],
      [N, 'Metin ekrana bakıyor; yüzü taş gibi.'],
      ['metin', 'Kaptan. Katil. Atladı.'],
      ['metin', 'Kaptan perşembe gecesi motor durduğunda köşkteydi. Telsizle bağırıyordu. Ben aşağıdan gördüm, camın arkasında.'],
      [N, 'Sen de gördün; halatı tutarken başını kaldırmış, köşkün camında ahizeyi ağzına dayamış Kaptanı görmüştün.', 'guvertede'],
      [N, 'Sen salondaydın, ama Metin gördü; Kemal Usta da görmüş olabilir. Başka gören var mı?', 'izledin'],
      ['metin', 'Ama motor yirmi üçü otuz sekizde durdu. Adam yirmi üçü otuzda ölmüş. O sekiz dakikada Kaptan nerede, kimse bilmiyor.'],
      ['metin', 'Kimse. Ben makine dairesindeydim. Kaptan köşkte yalnızdı.'],
      [N, 'Telefonun titriyor; Tarık Abi.'],
      [N, 'Açıyorsun ve selam bile vermiyor: “Gördün mü? Kaptan katil. Herkes yazıyor. Senin dosyan, senin vapurun, senin hikâyen. Biz yazmıyoruz.”'],
      [N, '“Bize kimse inanmaz ama bunu yazsak okunuruz. Bir saat içinde bir şey yolla.”', 'tarik_soz'],
      [N, '“Üç günün bugün bitiyor. Ya bu haber ya istifa.”', 'uc_gun'],
      [N, '“İstifa ettin, biliyorum. Ama masan duruyor. Bir şey yollarsan koyarım.”', 'istifa']],
      ipucu: 'Bütün şehir aynı cümleyi yazıyor. Sen o cümleyi yazarsan kalabalığa katılırsın; yazmazsan yalnız kalırsın; bir soru yazarsan, kalabalığın içinde bir delik açarsın.',
      choices: [
        { t: '“Yazmayacağım. Kaptan yapmadı.”', to: 'h2', set: 'hayri_yazmadin', guven: { metin: +1 }, toast: 'Tarık Abi uzun bir süre sustu.' },
        { t: 'Tek bir soru yaz: “Kaptan Hayri yirmi üçü otuzda neredeydi?”', to: 'h2', set: 'soru_yazdin', guven: { komiser: +1 }, toast: 'Soru bir saat içinde paylaşıldı. Sonra bir saat daha.' },
        { t: 'Bir şey yazma. Telefonu kapat, çık.', to: 'h2', set: 'yazmadan_ciktin' }] },

    h2: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Tarık Abi bir şey diyecek, demiyor, sonra “Peki” diyor; “peki ama yanılırsan bu sitenin son yazısı olur.”', 'hayri_yazmadin'],
      [N, 'Soru yayında: kısa, çıplak, bir başlık ve bir paragraf, altında senin adın. Yorumlar hemen başlıyor; çoğu kızgın, birkaçı meraklı.', 'soru_yazdin'],
      [N, 'Bir yorum ötekilerden farklı, adsız: “Ben o gece güvertedeydim. Kaptan köşkten hiç inmedi.” Hemen altına bir başkası yazıyor: “Yalan.”', 'soru_yazdin'],
      [N, 'Telefonu kapatıyorsun ve Tarık Abi’nin sesi yarıda kesiliyor; bu da bir cevap.', 'yazmadan_ciktin'],
      [N, 'Metin işe gidiyor; şirket onu Nilüfer Hanım’ın son seferinin hazırlığı için tersaneye çağırmış. Kapıda sana bakıp bir şey diyecek gibi oluyor, ama yalnızca “Akşam” diyor.'],
      [N, 'Karaköy’de vapurdan iniyorsun; iskelenin önü işe giden insanlar, simitçiler ve martılarla kalabalık. Nilüfer Hanım’ın boş yerinde, babanın dibinde Kemal Usta oturuyor.'],
      [N, 'Termosu yanında ve bu sabah iki değil, üç bardak dizmiş: biri senin, biri onun, biri kimsenin.'],
      ['kemal', 'Televizyonu açmadım. Kızım açtı, ben kapattım. Kaptan katilmiş.'],
      ['kemal', 'Kırk yıl dümen tutan adam bir ödülle bir adamın kafasına vuracak. Sonra telefonda noktalı virgül koyacak. Kaptan virgülü bile bilmezdi.'],
      [N, 'Kemal Usta’nın sesinde ilk kez öfke var; on yedi yılın, üç parmaklı bir elin, bir tutam tuzun öfkesi değil, bir başkası için duyulan öfke.'],
      [N, 'Önlüğünün cebini yokluyor; Kaptanın zarfı hâlâ orada, ben gelmezsem gazeteciye. Kaptan gelmedi.', 'zarf_bekle'],
      [N, 'Kaptanın zarfını iki gün önce sen açmıştın; noter kâğıdı hâlâ montunun iç cebinde.', 'zarf_actin'],
      [N, 'Kaptanın zarfını polis almıştı. Kemal Usta bunu bir eksiklik gibi taşıyor, arada bir elini önlüğünün boş cebine götürüyor.', 'zarf_komisere'],
      ['kemal', 'Cenaze yarın. Vapurla Kadıköy’e. Ben de bineceğim. Çay ocağı yok o vapurda; termosla bineceğim.'],
      [N, 'Babanın üstüne iki ayaklı bir martı konuyor; Kemal Usta ona bir parça simit atıyor, martı almıyor, yalnızca bakıyor.'],
      ['kemal', 'Fikret’i görmedim pazardan beri. Tersaneye gitmiş olmalı; vapurun peşinden. O da bir şey taşıyor herhalde.']],
      ipucu: 'Kemal Usta’nın elinde bir zarf, bir hafıza ve bir vakfın adı var. Hangisini açarsan, gün sana o yönden başlar.',
      choices: [
        { t: '“Kaptanın zarfını birlikte okuyalım.”', to: 'h2a', if: '!zarf_komisere', set: 'kemalle_okudun', delil: 'sozlesme_2004' },
        { t: '“Kaptanı anlat bana. Kimsenin bilmediği bir şey.”', to: 'h2b', set: 'kemal_hayri' },
        { t: '“Vakıf. İlk adı sizsiniz. Ne yapacaksınız?”', to: 'h2c', set: 'kemal_vakif' }] },

    h2a: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Zarfı Kemal Usta çıkarıyor ya da sen montundan çıkarıyorsun; noter kâğıdı babanın üstünde, ikinizin arasında açılıyor.'],
      [N, 'Beyoğlu 14. Noterliği, 12 Mart 2004. Eser: Son Vapur, roman. Bütün haklar Cemal Ulubay’a; yayın tarihini yapımcı belirler.'],
      [N, 'Tanık: Hayri Kaya.'],
      [N, 'Kemal Usta cebinden bir sapı bantlı, eski bir gözlük çıkarıp takıyor ve dudakları kıpırdayarak okuyor.'],
      ['kemal', 'Tanık oldum; tanıklık etmedim. Kaptan bunu yazmış.'],
      ['kemal', 'Yirmi iki yıl. Ben on yedi yıl tuz attım; o yirmi iki yıl bu kâğıdı taşıdı. İkimiz de bir şey taşıyormuşuz.'],
      [N, 'Kâğıdı katlıyorsun; Kemal Usta parmağını bir an kâğıdın kenarına değdiriyor, Kaptanın elini sıkar gibi.'],
      [N, 'Sonra gözlüğünü çıkarıp önlüğünün cebine koyuyor; gözlük cebin içinde zarfın yokluğuna yerleşiyor.'],
      [N, 'Romanı kim yayımlayacaktı, diye soruyorsun kendine. Kâğıtta bir yayınevinin adı yok; ama Nazlı bir yarışmadan söz etmemiş miydi?', 'roman_sordun'],
      [N, 'Kâğıdın altında küçük harflerle bir not: “Lodos Yayınları’nın ilk roman yarışmasına gönderilen nüsha geri çekilmiştir.” Bir ad, bir ipucu.']],
      next: 'h3' },

    h2b: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Kemal Usta bir süre düşünüp termosun kapağını açıp kapatıyor.'],
      ['kemal', 'Kaptan perşembe geceleri hiç köşkten inmezdi. Cemal Bey’in salonunu açar, köşke çıkar, Kadıköy’e kadar inmezdi.'],
      ['kemal', 'Ben ona köşke çay götürürdüm. Yirmi üçü yirmi beşte. Her perşembe. Perşembe gecesi de götürdüm.'],
      [N, 'Kemal Usta’nın sesi değişiyor; bir şeyi ilk kez hatırlamış biri gibi.'],
      ['kemal', 'Yirmi üçü yirmi beşte köşkteydi. Dümende. Çayını aldı. Sonra fırtına vurdu, ben aşağı koştum, bardaklar kırıldı ya.'],
      ['kemal', 'Polise bunu söylemedim. Kimse sormadı. Herkes Cemal Bey’in çayını sordu.'],
      [N, 'Yirmi üçü yirmi beş, köşk; yirmi üçü otuz sekiz, köşk. Arada on üç dakika var: fırtınanın içinde köşkten salona inip bir adamı öldürmek, telefon kurmak ve geri çıkmak.'],
      [N, 'Mümkün mü? Belki. Ama bir şey daha lazım: biri onu yirmi üçü otuzda da köşkte görmüş olmalı; ya da o, birini görmüş olmalı.'],
      [N, 'Kemal Usta bunu söyledikten sonra bir süre kendi eline bakıyor. Üç parmak, on üç dakika; bir adamın kırk yıllık hayatı bir çaycının hatırladığı bir bardağa bağlı.'],
      ['kemal', 'Bir şey daha. Kaptan perşembe gecesi köşke çay bardağımı geri getirmedi. Hep getirirdi. Bu sefer getirmedi; bir şeye bakıyordu herhalde.']],
      next: 'h3' },

    h2c: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Kemal Usta utangaç, kısa bir kahkaha atıyor.'],
      ['kemal', 'Vakıf kurulmadı ki. İmzalanmadı. Sevim Hanım’la oğlu her şeyi alacak. Ben de çay ocağımı.'],
      ['kemal', 'Ama dün avukat aradı. Suat Bey. Sevim Hanım bir şey söylemiş ona.'],
      [N, 'Sesini alçaltıyor.'],
      ['kemal', '“Cemal’in istediği vakıf kurulsun” demiş. “Kendi payımdan. Başkanı da o kadın olsun, bilmem kim olursa.” Sonra kapatmış.'],
      [N, 'Sevim. Bir vasiyetin yapamadığını bir dul kadın kendi eliyle yapıyor; kocasının otuz iki yıl boyunca yapmadığı bir şeyi.'],
      ['kemal', 'Ben bu yaşta vakıf mı yöneteceğim? Bir çay ocağı yönetirim. Ona da bak, vapur yok.'],
      [N, 'Gülüyor ama gözleri dolmuş; bardağını kimsenin olmayan üçüncü bardağa doğru, bir selam gibi kaldırıyor.'],
      [N, 'Romanı kim yayımlayacaktı? Bu vakıf bir romanı da kurtarabilir mi? Nazlı bir yarışmadan söz etmişti; Lodos diye bir yayınevi.']],
      next: 'h3' },

    // ---------- Cihangir: Lodos Sahaf ----------
    h3: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lodos Yayınları yıllar önce kapanmış. İnternet bir adres ve bir ad veriyor: eski editörü, şimdi Cihangir’de bir sahaf.'],
      [N, 'Cihangir’de bir yokuşun köşesinde dar, uzun bir dükkân; camında elle yazılmış bir tabela: “Lodos Sahaf. Kahve vardır. Kitap da.” Öncelik sırası belli.'],
      [N, 'İçerisi tavana kadar kitap; raflar eğilmiş, ortada dört masa, bir semaver ve bir kedi. Toz ve kahve kokuyor.'],
      [N, 'Tezgâhın arkasında, gümüş saçlarını bir kurşun kalemle topuz yapmış, gözlüğünü başının üstüne itmiş altmışlarında bir kadın bir kitabın sırtını yapıştırıyor.'],
      ['lale', 'Kitap mı, kahve mi? İkisi birden de olur; ama kitabı kahveye dökme.'],
      [N, 'Kendini tanıtıyorsun: gazeteci, Lale Sonay’ı arıyorsun.'],
      [N, 'Kadın tutkal fırçasını bırakıp gözlüğünü indiriyor ve seni bir süre süzüyor.'],
      ['lale', 'Gazeteci. Televizyonda gördüm seni. Telefon cebinden çıkan.'],
      ['lale', 'Bu sabah da bir ölü kaptanı katil yaptılar. Senin yüzünden değil umarım.'],
      [N, 'Kapının üstündeki çıngırak bir kez çalıyor, biri girmek üzereyken vazgeçmiş; Lale başını kaldırmıyor bile.'],
      [N, 'Raflardaki kitapların sırtlarında adlar, adlar, adlar; bir kısmı büyük harflerle, bir kısmı küçük, bir kısmında hiç ad yok.'],
      [N, 'Bir şey söylemiyorsun ve Lale Sonay bunu bir cevap olarak alıyor; semavere dönüp sormadan iki fincan kahve koyuyor.'],
      ['lale', 'Otur. Yirmi iki yıldır biri bu kapıdan girip o adı sormasını bekliyorum. Hangi adı soracaksın, onu da biliyorum.'],
      [N, 'Raflardan birinde, cam bir kapağın ardında sırtı bomboş tek bir kitap duruyor; ne ad ne yazar. Lale Sonay gözünün oraya kaydığını görüyor.'],
      ['lale', 'O mu? Boş bir cilt. Yirmi iki yıl önce bir romanın kapağı için ciltletmiştim. Roman hiç gelmedi. Cildi sakladım.'],
      [N, 'Elinde ne var? Bir roman, bir sözleşme, bir e-posta.']],
      ipucu: 'Bir editörün kapısı üç anahtarla açılır: bir metin, bir kâğıt, bir adres. Hangisini önüne koyarsan, o da sana o kapıdan bir şey verir.',
      choices: [
        { t: 'Nazlı’nın sana verdiği daktilo sayfalarını masaya koy.', to: 'h3a', set: 'lale_roman', guven: { nazli: +1 } },
        { t: 'Noter sözleşmesini anlat: 12 Mart 2004.', to: 'h3b', set: 'lale_sozlesme' },
        { t: 'Telefonunu uzat: seni vapura çağıran isimsiz e-posta. Gönderen adresine bak.', to: 'h3c', set: 'lale_eposta', delil: 'eposta_2004' }] },

    h3a: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Sayfaları masaya koyuyorsun; zarfın üstünde dik, düzenli bir el yazısı: Okuyucuya.'],
      [N, 'Lale Sonay sayfalara dokunmuyor; önce bakıyor, sonra gözlüğünü takıp eğiliyor ve parmağının ucuyla, bir yaralıya dokunur gibi, ilk sayfanın kenarına dokunuyor.'],
      ['lale', 'Bu kâğıdı tanırım. Bu daktiloyu da. E harfi yukarıda. Babasının daktilosu.'],
      ['lale', 'İlk geldiğinde elinde bu sayfalar vardı. Yirmi beş yaşında, sırılsıklam, babasının ölümünün üstünden dört ay geçmiş.'],
      ['lale', 'Yarışmaya e-postayla yollamıştı. Ama sonra kalkıp geldi. “Kâğıdını görmek istersiniz diye düşündüm” dedi. Kâğıdını. Romanını değil.'],
      [N, 'Lale Sonay gülümsüyor; gözleri dolu.'],
      ['lale', 'Sana verdi demek. Okuyucuya. Yirmi iki yıl kimseye vermedi; sana verdi.'],
      ['lale', 'Ya seni çok sevdi ya da senden çok korktu. O kızda ikisi hep bir aradaydı.']],
      next: 'h4' },

    h3b: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Sözleşmeyi anlatıyorsun: Beyoğlu 14. Noterliği, 12 Mart, madde yedi, madde dokuz, tanık Hayri Kaya.'],
      [N, 'Lale Sonay fincanını masaya bırakırken fincan tabağa çarpıyor ve kahve taşıyor.'],
      ['lale', 'Ben de oradaydım. Noterliğin koridorunda. İçeri almadılar.'],
      ['lale', 'Cemal Ulubay bir avukat getirmişti. Genç, gözlüklü. Bir de bir kaptan. Apoletli, bıyıklı. Sesini hiç çıkarmadı. Gözü hep yerdeydi.'],
      ['lale', 'Nazlı’ya “imzalama” dedim. “Bir hafta bekle.” O bana baktı; “Dizi olacak” dedi. “Babamın vapuru televizyonda yüzecek. Adım en başta.”'],
      ['lale', 'İmzaladı. Bir ay sonra yayınevinin sahibi beni çağırdı. Cemal Ulubay onun eski arkadaşıymış. Beni kovdular.'],
      [N, 'Avukat genç ve gözlüklüymüş; Suat Demirel, her cümleden önce gözlüğünü silen adam. Yirmi iki yıl önce de oradaymış.'],
      ['lale', 'Yayınevi iki yıl sonra kapandı. Ben bu dükkânı açtım. Her kitabı bir gün biri okur, diye. Yazılmış her şey bir gün okunur.']],
      next: 'h4' },

    h3c: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Telefonu uzatıyorsun: isimsiz e-posta. Gönderen adının yeri boş, ama adresin kendisi küçük, gri harflerle duruyor.'],
      [N, 'sonvapur2004.'],
      [N, 'Lale Sonay gözlüğünü indirip ekrana bakıyor ve bir süre hiçbir şey demiyor; sonra tezgâhın altına eğilip eski, kalın bir klasör çıkarıyor.'],
      [N, 'Klasörün sırtında solmuş bir etiket: “İlk Roman Yarışması 2004. Başvurular.”'],
      [N, 'Sayfaları çeviriyor; bir e-postanın kâğıda basılmış bir çıktısı. Tarih 2004, ocak; konu: Son Vapur, roman, başvuru.'],
      [N, 'Gönderen: sonvapur2004.'],
      ['lale', 'Yirmi iki yıl önce bu adresten bir roman geldi. Yirmi iki yıl sonra bu adresten sana bir davetiye gelmiş.'],
      ['lale', 'Bu adresi bir kişi açtı. Bir kişi kullandı. Bir kişi şifresini biliyor.'],
      [N, 'Seni bu vapura çağıran el, yirmi iki yıl önce bu romanı bir yayınevine yollayan elmiş; aynı kapıdan, aynı anahtarla.'],
      [N, 'Lale çıktıyı klasörden ayırıp sana uzatıyor: “Al. Bunu bir gün biri isteyecekti.”']],
      next: 'h4' },

    h4: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Sonay semaverden yeni kahve koyuyor; kedi kucağına atlıyor ve o kediyi okşarken anlatıyor.'],
      ['lale', 'Romanı okuduğumda gece üçtü. Bitirdiğimde sabah yedi. Son bölümde ağladım; yirmi yıllık editördüm, ağlamazdım.'],
      ['lale', 'Son bölüm kaptanın son gecesi. Nazlı orada değildi; iskelede bekliyordu. Hepsini hayal etmişti. Fırtınayı, dümeni, babasının elini.'],
      ['lale', 'Bir de bir defter. Kaptanın yolcu defteri. Romanda kaptan son gecesinde defterine son bir hikâye yazıyor. Nazlı defteri hiç bulamamıştı; ne yazdığını hayal etmişti.'],
      ['lale', 'Sonra Cemal Ulubay yayınevine geldi. Romanı bizden istedi; Nazlı ona da bir kopya vermiş, iş için. Son bölümü benim odamda okudu.'],
      ['lale', 'Bembeyaz oldu. Gerçekten; bir duvar gibi. Sonra Nazlı’ya döndü: “Bu defter kısmını kim anlattı sana?”'],
      ['lale', 'Nazlı “Kimse” dedi. “Hayal ettim.” Cemal bir süre ona baktı. Sonra “Bu romanı ben alıyorum” dedi.'],
      [N, 'Kahverengi, kalın, deri kaplı bir defter; kalası en son inen, paltosunun altına bir şey bastıran bir adam; ve bir romanda hayal edilmiş bir son sayfa.'],
      [N, 'Cemal o romanı yayımlamak için almadı, gömdü. Çünkü bir kız, babasının son gecesini hayal ederken bilmeden gerçeğin kıyısına değmişti.'],
      [N, 'Romanı okuyup ilk cümlesini Nazlı’ya yazdığını hatırlıyorsun: son vapur kimseyi beklemez.', 'cumle_ilk'],
      [N, 'Kedi Lale’nin kucağından atlayıp raflardan birine tırmanıyor ve boş cildin önündeki camın üstüne bir nöbetçi gibi kıvrılıyor.'],
      ['lale', 'Cemal o gün romanı aldı, gitti. Kapıdan çıkarken bana döndü. “Bu kız iyi yazıyor” dedi. “Çok iyi. Bu yüzden yayımlanamaz.”'],
      ['lale', 'Yirmi iki yıl o cümleyi düşündüm. Ancak bu sabah anladım; televizyonda bir kaptanın fotoğrafını görünce.'],
      ['lale', 'Sana sorayım: elinde ne eksik? Bir şey arıyorsun. Yüzünden belli.']],
      ipucu: 'Lale’nin hafızasında üç şey duruyor: romanın son bölümü, Nazlı’nın yazdığı bir mektup, romanın ilk cümlesi. Birini isteyebilirsin.',
      choices: [
        { t: '“Son bölüm. Kaptanın defterine yazdığı son hikâye. Romanda ne yazıyor?”', to: 'h4a', set: 'lale_bolum', guven: { nazli: +1 } },
        { t: '“Nazlı size yazdı mı hiç? Bir mektup, bir not?”', to: 'h4b', set: 'lale_mektup' },
        { t: '“Romanın ilk cümlesini kimler bilir? O zaman kimler okudu?”', to: 'h4c', set: 'lale_cumle', delil: 'ilk_cumle' }] },

    h4a: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Sonay gözlerini kapatıyor; yirmi iki yıl önce okuduğu bir sayfayı ezbere biliyor.'],
      ['lale', '“Kaptan defterini açtı. Son sayfaya, titreyen elle, bir yolcuyu yazdı. Bu gece bir genç adam vapuru satın aldı, diye yazdı. Fırtınayı da satın aldığını sanıyor.”'],
      ['lale', '“Sonra bir satır daha: Kızım iskelede bekliyor. Ona söyleyin; bitmedi, durdu.”'],
      [N, 'Bitmedi, durdu. Yusuf Reis’in kahvede sana söylediği son sözler; Nazlı bunları duymadı, yirmi iki yıl önce hayal etti.', 'son_sozler'],
      [N, 'Bitmedi, durdu. Bir babanın bir romanda hayal edilmiş son sözleri; bir noktalı virgülün tarifi gibi.', '!son_sozler'],
      ['lale', 'Bir genç adam vapuru satın aldı. Nazlı bunu bir metafor diye yazmıştı. Kaptanın son gecesinde bir yolcu, bir tip, bir sembol.'],
      ['lale', 'Cemal bunu okuyunca bembeyaz oldu. Çünkü o bir metafor değildi. O, oydu.'],
      [N, 'Lale Sonay gözlerini açıp senin yüzünde bir onay görüyor ve başını yavaşça sallıyor.'],
      ['lale', 'Biliyordum. Yirmi iki yıl. Bilmeden biliyordum.']],
      next: 'h5' },

    h4b: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Sonay tezgâhın arkasındaki bir çekmeceden eski bir fotoğrafla basılmış bir kartpostal çıkarıyor: Kadıköy iskelesi ve yanaşan bir vapur.'],
      [N, 'Arkasında küçük, dik, düzenli bir el yazısı; tarih Nisan 2004, sözleşmeden bir ay sonra.'],
      [N, '“Lale Hanım, beni kovdukları için özür dilerim; sizi değil, beni kovdular aslında. Son vapur kimseyi beklemez; ben bekleyeceğim, kitabım çıkana kadar. Nazlı.”'],
      [N, 'Noktalı virgül, cümlenin tam ortasında; babasının sözünü kendi sözüne bağlayan o minicik işaret.'],
      ['lale', 'Hep böyle yazardı. Her mektubunda, her notunda. Bir kere sordum; “Babam öyle yazardı” dedi.'],
      ['lale', '“Hikâyelerin sonuna nokta koymazdı; nokta ile virgülü birlikte koyardı. Bitmez, derdi. Durur.”'],
      [N, 'Kartpostalın köşesi kıvrılmış; yirmi iki yıl boyunca bir çekmeceden tekrar tekrar çıkarılıp konmuş bir kâğıt.'],
      [N, 'Kartpostalı sana uzatıyor: “Bir kopyasını çek. Aslı bende kalsın. Ben de bekliyorum; yirmi iki yıldır.”'],
      [N, 'Fotoğrafını çekip ekranda büyütüyorsun: noktalı virgül. Bir e-postada, bir mesajda, bir kapının altında, bir ifade tutanağında ve burada.']],
      next: 'h5' },

    h4c: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      ['lale', 'İlk cümle. Son vapur kimseyi beklemez; babam her akşam böyle derdi ve her akşam herkesi beklerdi.'],
      [N, 'Noktalı virgülde bir an durarak, ezbere söylüyor.'],
      ['lale', 'Kim bilir? Ben. Yarışma jürisinde üç kişi vardı; ikisi öldü, biri Almanya’da. Cemal Ulubay. Bir de Nazlı.'],
      ['lale', 'Romanın başka kopyası yok. Bir Cemal’in çekmecesinde, bir Nazlı’nın yatağının altında. Bir de benim kafamda.'],
      ['lale', 'O cümleyi bilmek için ya o romanı okumuş olman lazım ya da o vapurda, Rıza Kaptan’ın kalasında, bir akşam durmuş olman.'],
      [N, 'Kaptan Hayri de bu sözü bilirdi, Yusuf Reis de, Metin de; vapurun sözü. Ama onu bir e-postanın başına, aynı noktalı virgülle, bir romanın cümlesi olarak yazmak?'],
      [N, 'Bir kaptan bir sözü söyler, bir yazar bir cümleyi kurar. Seni vapura çağıran şey bir söz değil, bir cümleydi.'],
      ['lale', 'Ve Kaptan Hayri noktalı virgül koymazdı. Noterde imzasının yanına tarihi bile yazamadı; avukat yazdı.']],
      next: 'h5' },

    // ---------- Kadıköy çarşısı: Fehime Teyze ----------
    h5: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Öğleden sonra Kadıköy çarşısında balık tezgâhlarının buzu eriyor, martılar çatıların kenarına sıra sıra dizilmiş; bir manav avazı çıktığı kadar “Mandalina!” diye bağırıyor.'],
      [N, 'Güneşlibahçe Sokağı’nın ortasında küçük bir manav tezgâhı var ve arkasındaki taburede Fehime Teyze oturuyor.'],
      [N, 'Kucağında mandalinalı filesi var; tezgâh kızının. Fehime Teyze her öğleden sonra burada oturup gelen geçene bakıyor, bir nevi mahalle güvenlik kamerası.'],
      [N, 'Seni tanıyıp gülümsüyor ve emniyette olduğu gibi bir mandalina uzatıyor.'],
      ['fehime', 'Gazeteci evladım. Gel otur. Kızım bir tabure daha verir.'],
      ['fehime', 'Kaptanı duydum. Allah rahmet eylesin. Kırk yıl o vapura bindim; kırk yıl o adam beni Kadıköy’e götürdü.'],
      ['fehime', 'Televizyon katil diyor. Televizyon her şeyi der.'],
      [N, 'Ölen kaptanın cebinden kurumuş bir mandalina çıktı; perşembe gecesi Fehime Teyze’nin filesinden kaçan ve dört gün taşınan mandalina.', 'doktora_cep'],
      [N, 'Kadın emniyette sana uyuduğunu söylemişti, ama bunu söylerken çok uyanık bir gözle bakmıştı: kırk yıldır o vapurda uyurum, kimse inanmaz.'],
      [N, 'Şimdi tezgâhın arkasında mandalinalarını sayarken sana yine aynı uyanık gözle bakıyor.']],
      ipucu: 'Fehime Teyze bir şey biliyor. Bir yaşlı kadını konuşturmanın yolu ona bir şey sormak değil, ona bir şey vermektir.',
      choices: [
        { t: 'Kaptanın cebinden çıkan mandalinayı anlat.', to: 'h5a', set: 'mandalina_anlattin', delil: 'fehime_tanik' },
        { t: 'Bir kilo mandalina al. Oturup soymaya başla. Bir şey sorma.', to: 'h5b', set: 'mandalina_aldin', delil: 'fehime_tanik' },
        { t: '“Perşembe gecesi uyumuyordunuz. Ne gördünüz?”', to: 'h5c', set: 'fehime_dogrudan' }] },

    h5a: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Anlatıyorsun: perşembe gecesi filesinden kaçıp Kaptanın ayakkabısına çarpan mandalinayı, Kaptanın onu alıp bakmasını ve cebine koymasını.'],
      [N, 'Dört gün taşımış; öldüğünde cebindeymiş, kurumuş, kabuğu sertleşmiş.'],
      [N, 'Fehime Teyze elindeki mandalinayı soymayı bırakıyor; kabuğun yarısı elinde kalıyor.'],
      ['fehime', 'Taşımış mı?'],
      [N, 'Gözleri doluyor; burnunu çekip başörtüsünün ucuyla gözlerini siliyor.'],
      ['fehime', 'O adam bana kırk yılda bir kere “teyze” dedi. Bir kere. Bir de mandalinamı taşımış.'],
      ['fehime', 'Sana bir şey söyleyeceğim evladım. Kimseye söylemedim. Polise “uyuyordum” dedim. Uyuyordum da; ama bir göz açık uyurum. Kırk yıldır.'],
      ['fehime', 'Fırtına vurduğunda o yazar kadın kalktı. Lavaboya gidiyorum dedi. Gitmedi.'],
      ['fehime', 'Arka kapıdan çıktı. Güverteye. Yağmura. Ben gördüm; mandalinam yuvarlanırken, sıranın altından.'],
      ['fehime', 'Sonra altı yedi dakika sonra geri geldi. Saçı sırılsıklam. Bir peçeteyle sildi. Dört kere katladı.'],
      [N, 'Dört kez katladı. Fehime Teyze bunu söylerken farkında olmadan, bir taklit gibi elindeki mandalina kabuğunu dört kez katlıyor.']],
      next: 'h5x' },

    h5b: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Kızından bir kilo mandalina isteyip taburenin yanına oturuyor ve birini soymaya başlıyorsun.'],
      [N, 'Ne sen bir şey soruyorsun ne de Fehime Teyze bir şey söylüyor; çarşının gürültüsü, martılar ve bir yerde bir radyo.'],
      [N, 'Üçüncü mandalinada Fehime Teyze konuşmaya başlıyor; sana değil, çarşıya, martılara, mandalinalara.'],
      ['fehime', 'Kırk yıldır o vapurda uyurum. Bir gözüm açık. Kimse inanmaz.'],
      ['fehime', 'Perşembe gecesi o yazar kadın, lavaboya dedi, arka kapıdan güverteye çıktı. Fırtınada. Şemsiyesiz.'],
      ['fehime', 'Altı yedi dakika sonra döndü. Saçı ıslak. Peçeteyle sildi. Ben gördüm; mandalinam sıranın altında yuvarlanırken.'],
      ['fehime', 'Polise söylemedim. Kızım “karışma anne” dedi. Kırk yıldır karışmam. Ama Kaptan öldü.'],
      [N, 'Dördüncü mandalinayı soyulmuş, dilimlenmiş, beyaz iplikleri temizlenmiş halde sana uzatıyor; bir torununa verir gibi.'],
      ['fehime', 'Ye. İnce düşmüşsün. Bu hafta kimse sana bir şey yedirmemiş.'],
      [N, 'Bu hafta herkesin sana simit verdiğini söylüyorsun; Fehime Teyze öyle bir kahkaha atıyor ki çarşıdaki martılar havalanıyor.']],
      next: 'h5x' },

    h5c: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Soruyorsun ve Fehime Teyze’nin yüzü bir dükkânın kepengi gibi, yavaşça ama sonuna kadar iniyor.'],
      ['fehime', 'Uyuyordum evladım. Söyledim polise. Uyuyordum.'],
      ['fehime', 'Yaşlı kadın uyur. Kimse yaşlı bir kadına bir şey sormaz zaten; sorunca da cevabı beğenmez.'],
      [N, 'Mandalinasını soymaya devam edip kabuğu filesine koyuyor; bir şey daha söyleyecek gibi duruyor, ama söylemiyor.'],
      [N, 'Kızı tezgâhın öbür ucundan sana bakıyor, annemi yormayın der gibi.'],
      [N, 'Kalkıyorsun ve Fehime Teyze arkandan sesleniyor: “Cenazeye geleceğim. Vapurla. Belki uyanık olurum o gün.” Göz mü kırpıyor, yoksa güneşten mi kısıyor, anlamıyorsun.']],
      next: 'h5x' },

    // ---------- Kadıköy iskelesi: karanfiller ----------
    h5x: { set: 'sokak', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Çarşıdan iskeleye iniyorsun; Komiser henüz aramadı, emniyete yürüyerek gideceksin. Rıhtımda sıra sıra çiçekçiler, kovalarda kasımpatı, karanfil, okaliptüs.'],
      [N, 'Bir çiçekçinin önünde koyu, uzun bir palto, kalkık bir yaka, topuksuz ayakkabılar; biri bir kucak beyaz karanfili tek tek, sapından tutarak seçiyor.'],
      [N, 'Nazlı. Seni görüyor ve bu sefer görmemiş gibi yapmıyor.'],
      ['nazli', 'Yarın için. Kaptanın tabutuna. Babamın cenazesinde de beyaz karanfil vardı; Kaptan getirmişti. Bir kucak. Kimseye bakmadan.'],
      ['nazli', 'Yirmi iki yıl sonra ben ona götürüyorum. Kimseye bakmadan.'],
      [N, 'Çiçekçi karanfilleri gazete kâğıdına sarıyor; Nazlı parayı uzatırken eli bir an titriyor, sonra duruluyor.'],
      [N, 'İfadesinde Kaptanı katil yaptı ve şimdi onun tabutuna bir kucak beyaz karanfil götürüyor.'],
      ['nazli', 'Bana kızgınsın. Yüzünden okunuyor. Kaptanı savundum, dedim; sen başka bir şey duydun.'],
      ['nazli', 'Yarın vapurda sana romanın son bölümünü getireceğim. Yirmi iki yıldır kimse okumadı; Lale dışında.'],
      [N, 'Lale’nin adını söylüyor. Bugün nerede olduğunu biliyor mu? Bir sahafın camından mı gördü, bir taksinin camından mı?', 'lale_eposta'],
      [N, 'Lale’nin adını sabah sahafta oturduğun masayı biliyormuş gibi söylüyor.', '!lale_eposta'],
      [N, 'Karanfillerin kokusu bergamotu bastırıyor ve bir an, yalnızca bir an, onu bir cenazeye giden herhangi bir kadın sanıyorsun.']],
      ipucu: 'Elinde bir adres, bir tanık ve bir sessizlik var. Birini ona söylersen yarın vapurda başka bir kadınla karşılaşırsın.',
      choices: [
        { t: '“Sonvapur2004. Bu adresi hâlâ kullanıyor musun?”', to: 'h5y', set: 'nazliya_eposta', guven: { nazli: -1 } },
        { t: '“Fehime Teyze uyumuyordu. Perşembe gecesi.”', to: 'h5y', set: 'fehimeyi_soyledin', guven: { nazli: -1, komiser: -1 } },
        { t: 'Bir şey söyleme. Sen de bir karanfil al.', to: 'h5y', set: 'karanfil_aldin', guven: { nazli: +1 } }] },

    h5y: { set: 'sokak', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı bir süre sana bakıyor, sonra bir yazarın okurunun bir ayrıntıyı yakaladığını gördüğündeki gülümsemesiyle gülümsüyor.', 'nazliya_eposta'],
      ['nazli', 'Lale’ye gittin demek. İyi. Lale iyi bir okurdur.', 'nazliya_eposta'],
      ['nazli', 'O adresin şifresi babamın vapurunun adı ve doğduğum yıl. Yirmi iki yıl sonra hâlâ hatırlıyorum. İnsan bazı şifreleri unutmaz.', 'nazliya_eposta'],
      [N, 'Bu bir itiraf mı? Bir şifreyi hatırlamak bir e-postayı yollamak değildir; bunu ikiniz de biliyorsunuz, ve o senin bildiğini de biliyor.', 'nazliya_eposta'],
      [N, 'Nazlı’nın yüzü bir an kımıldamıyor, sonra karanfillerin sapını biraz daha sıkıyor.', 'fehimeyi_soyledin'],
      ['nazli', 'Fehime Hanım. Kırk yıl o vapura bindi. Bir kere babama “kaptan oğlum” dedi; babam güldü, kırk yaşındaydı.', 'fehimeyi_soyledin'],
      ['nazli', 'Yaşlı insanlar çok şey görür. Bazen gördüklerini rüyalarıyla karıştırırlar. Yarın vapurda ona da bir karanfil veririm.', 'fehimeyi_soyledin'],
      [N, 'Sesi yumuşak, ama bu cümleden sonra içinde bir şey üşüyor; yaşlı bir kadının adını yanlış birine söylemiş olmanın duygusu.', 'fehimeyi_soyledin'],
      [N, 'Çiçekçiden tek, beyaz bir karanfil alıyorsun ve gazete kâğıdına sardırmıyorsun.', 'karanfil_aldin'],
      [N, 'Nazlı karanfiline bakıyor, sonra kucağındakilerden birini çekip seninkinin yanına uzatıyor; bir elde iki karanfil.', 'karanfil_aldin'],
      ['nazli', 'Babam bir kucak getirirdi, ben bir tane. Kaptan hep bir kucak, derdi. Ben hep bir tane derdim. İkisi de doğru.', 'karanfil_aldin'],
      [N, 'Vapura doğru yürüyor, kalasın başında bir an durup denize bakıyor ve biniyor; Karaköy’e, ya da başka bir yere.'],
      [N, 'Telefonun titriyor; Komiser: “Gelin. Bir şey okuyacağım.”']],
      next: 'h6' },

    // ---------- Emniyet: kalem izi ----------
    h6: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], delil: 'kalem_izi', lines: [
      [N, 'Akşam beş, Kadıköy Emniyeti; Komiserin sesi telefonda bu hafta hiç duymadığın kadar canlıydı.'],
      [N, 'Masada siyah beyaz, yüksek çözünürlüklü bir fotoğraf var: yandan ışıkla çekilmiş bir defter sayfası ve yüzeyinde gölgeler.'],
      ['komiser', 'Kaptanın seyir defteri. Perşembe gecesinden sonraki sayfa yırtılmıştı; o yırtık sayfanın altındaki sayfa bu.'],
      ['komiser', 'Kaptan bastırarak yazardı. Üstteki sayfaya yazdığı her şey buraya geçmiş. Laboratuvara bir haftalık işi bir günde yaptırdım. Kimseye borçlanmadım deme; borçlandım.'],
      [N, 'Fotoğrafın üstünde, gölgelerin arasından iri, yuvarlak harfler okunuyor; Komiser parmağıyla izlerini sürüyor.'],
      [N, '“Perşembe. 23.29. Fırtına. Güvertede bir kadın. Şemsiyesiz. Arka kapıdan çıktı, sürgülü kapıya yürüdü. Girdi.”'],
      [N, '“23.34. Aynı kadın çıktı. Arka kapıya. Islak.”'],
      [N, '“Rıza’nın kızı.”'],
      [N, 'Son satır bir kez yazılmış, sonra üstünden bir kez daha, bastırılarak geçilmiş; tıpkı telsiz arızalı satırı gibi, iki kez.'],
      ['komiser', 'Yirmi üçü yirmi dokuzda Kaptan köşkteydi. Defterine yazıyordu. Bir kadını izliyordu. Bir kadını, bir salona girip çıkarken.'],
      ['komiser', 'Bir adam aynı anda hem köşkte bir defter yazıp hem salonda bir adamın başına vuramaz.'],
      [N, 'Fehime Teyze’nin anlattığı arka kapı, güverte, altı yedi dakika ve ıslak saç; şimdi bir ölünün kalemiyle, dakika dakika.', 'delil_fehime_tanik'],
      [N, 'Tarık Abi’nin sitesinde bir soru yayımlamıştın: Kaptan yirmi üçü otuzda neredeydi? Cevap bu fotoğrafta.', 'soru_yazdin'],
      [N, 'Kaptan bu sayfayı yırtmıştı, korkmuştu. Sonra pazar gecesi onu göğüs cebine koyup, Rıza’nın kızına bir şans vermek için bir kalasa çıkmıştı.'],
      [N, 'Moda sahilinde bir kadının dört kez katlayıp göğsüne bastırdığı mavi çizgili kâğıt; artık neyin kâğıdı olduğunu biliyorsun.', 'nazli_takip'],
      ['komiser', 'Savcı bunu görünce ne der, biliyorum. “Kalem izi kanıt değil; bir ölünün karalaması.” Ama ben artık memnun değilim. Bunu bir kâğıda yazdım.']],
      ipucu: 'Bir kalem izi bir ölüyü aklıyor ama bir yaşayanı henüz suçlamıyor. Komisere ne önerdiğin, son bir haftanın nasıl geçeceğini belirler.',
      choices: [
        { t: '“Nazlı Erk’i yeniden çağırın. Bu fotoğrafla.”', to: 'h6a', set: 'nazliyi_cagirin', guven: { komiser: -1 } },
        { t: '“Bekleyin. Yarın cenaze var; herkes o vapurda olacak.”', to: 'h6b', set: 'cenazeyi_bekle', guven: { komiser: +1 } },
        { t: '“Savcıya gidin. Kaptanın adını bu akşam temizleyin.”', to: 'h6c', set: 'savciya_git', guven: { metin: +1 } }] },

    h6a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser başını iki yana sallıyor.'],
      ['komiser', 'Çağırırım. Gelir. Bir saat yirmi dakika daha konuşur. Bu sefer Kaptanın gözlerinin bozuk olduğunu söyler. Fırtınadaydı, karanlıktı, yanılmış.'],
      ['komiser', 'Ya da Kaptanın onu kıskandırmak için yazdığını. Ya da bilmediğimiz bir şey. O kadın bir sahnede delik görünce anında yamar; siz söylemiştiniz.'],
      ['komiser', 'Bir fotoğraf yetmez. Ona bir romanın son sayfasını göstermeden konuşmaz.'],
      [N, 'Bunu söylerken defterine bir şey yazıp sayfayı çevirerek sana gösteriyor: saatlerden, delillerden oluşan bir liste ve altında boş bir satır.'],
      ['komiser', 'Bu satır dolunca çağırırım. Doldurun.'],
      [N, 'Listeye bakıyorsun: zamanlanmış mesaj, noktalı virgül, ilk cümle; ve altında bir sebep için ayrılmış gibi duran bir boşluk.']],
      next: 'h7' },

    h6b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser bir an sana bakıp başını yavaşça sallıyor.'],
      ['komiser', 'Cenaze vapuru. Herkes binecek. Sevim, Bora, Ece, Kemal Usta, Metin. O da.'],
      ['komiser', 'Bir vapurda kimse bir yere kaçamaz. Bunu siz de biliyorsunuz; perşembe gecesi öğrendiniz.'],
      [N, 'Fotoğrafı bir dosyaya, dosyayı çantasına koyup çantanın kilidini iki kez kapatıyor.'],
      ['komiser', 'Bekleriz. Bir gün. Bir vapur. Kaptanın son yolculuğu; ona yakışır.'],
      [N, 'Bunu söylerken sesi kırılmıyor, ama elini bir an çantanın üstünde tutuyor; bir tabutun kenarına dokunur gibi.'],
      ['komiser', 'Bir şey daha. Yarın vapurda yanımda durmayın. İnsanlar sizi benimle görünce susuyor. Sizi yalnız görünce konuşuyor.']],
      next: 'h7' },

    h6c: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser saatine bakıyor; akşam beşi kırk geçiyor ve savcılık kapanmak üzere.'],
      ['komiser', 'Gidiyorum. Kaptanın adını temizletemem belki. Ama savcıya bu fotoğrafı göstermeden uyumam.'],
      [N, 'Paltosunu alıp kapıda duruyor.'],
      ['komiser', 'Bir şey söyleyeyim mi? Siz “Kaptanın adını temizleyin” dediniz. “Katili yakalayın” demediniz.'],
      ['komiser', 'Bu hafta önce ölüleri düşünen ilk gazeteci sizsiniz. Bunu da not ettim.'],
      [N, 'Çıkıyor ve masada fotoğrafın bir kopyası kalıyor; bilerek mi bıraktı, unuttu mu, sormuyorsun.'],
      [N, 'Fotoğrafı alıp bakıyorsun: Rıza’nın kızı, iki kez, bastırılarak yazılmış. Bir adam yirmi iki yıl söyleyemediği bir adı ancak kalemiyle bastırarak yazabilmiş.']],
      next: 'h7' },

    // ---------- Gece ----------
    h7: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Moda, gece on. Pano duvarda ve ortası artık kalabalık: bir kalem izinin fotoğrafı, bir kartpostalın ya da bir e-postanın çıktısı, bir noter kâğıdı.'],
      [N, 'Kaptanın adının yanına yeni bir kâğıt iğneliyorsun: 23.29, köşk, bir kadını izliyor.'],
      [N, 'Sonra kırmızı ipi alıp Kaptanın adından ortadaki isme çekiyorsun; bu sefer ip bir yere bağlanıyor.'],
      [N, 'Elindekiler: zamanlanmış bir mesaj, bir noktalı virgül, bir romanın ilk cümlesi; ıslak bir saç, boş bir lavabo, bir bergamot; bir peçete.'],
      [N, 'Bir bilek, bir ses, bir kalem izi ve yaşlı bir kadının mandalina kabuğunu dört kez katlayışı.'],
      [N, 'Ve hâlâ bir soru: neden? Bir ad için mi? Bir vakfı bilmeyen, babasının ölümünü bilmeyen bir kadın, neden?'],
      [N, 'Telefon titriyor: Ece. Komiserin yanından yeni çıkmış, ifadesini vermiş.', 'ece_tanik'],
      [N, 'Telefon titriyor: Metin, tersaneden. “Nilüfer Hanım’ın son seferinin tarihi belli oldu. Gelecek perşembe. Saat 23.15.”'],
      [N, 'Kapı çalıyor ve bu sefer zile basılıyor, bir kez, uzun. Metin; bir dahaki sefere zile basacağını söylemişti ve sözünü tutuyor.', 'metin_kizdin'],
      [N, 'Gece daha bitmedi; ama bu gece kimin yanında biteceğine sen karar vereceksin.']],
      ipucu: 'Bu gece yalnız kalırsan yazarsın. Metin’le kalırsan bir şey yumuşar. Ece’yi ararsan yarın vapurda yanında biri olur.',
      choices: [
        { t: 'Metin’e yaz: “Gel.”', to: 'h7a', set: 'metinle_kaldin', guven: { metin: +1 } },
        { t: 'Ece’yi ara: “Yarın vapurda yanımda dur.”', to: 'h7b', set: 'ece_aradin8', guven: { ece: +1 } },
        { t: 'Kimseyi arama. Masaya otur, yaz.', to: 'h7c', set: 'yalniz_yazdin', guven: { komiser: +1 } }] },

    h7a: { set: 'apartman', mood: 'gece', on: ['metin'], lines: [
      [N, 'Yirmi dakika sonra kapı çalıyor; zile bir kez, kısa basılıyor.'],
      [N, 'Metin; tulum yok, bir kazak ve bir mont. Elinde bu sefer simit yok, bir şişe gazoz ve iki bardak var.'],
      ['metin', 'Simitten bıkmışsındır diye düşündüm.'],
      [N, 'Balkona çıkıp battaniyeyi omuzlarınıza alıyorsunuz; Haydarpaşa’nın açığında bir vapur geçiyor, son vapur.'],
      [N, 'Metin vapurun bir kez, uzun çalan düdüğünü dinliyor; sonra hiçbir şey söylemeden battaniyenin altında elini seninkine uzatıyor.'],
      ['metin', 'Gelecek perşembe son sefer. Ben makinede olacağım. Bir kere daha. Sonra sökücü.'],
      ['metin', 'Bin. Lütfen. Salonda otur. Ben aşağıda olacağım ama... bilirim orada olduğunu.'],
      [N, 'Başını omzuna yaslıyorsun; bu sefer bir merdivende değil, kendi balkonunda.'],
      [N, 'Pano içeride, karanlıkta: kırmızı ipler, iğneler, saatler. Bu gece onlara bakmıyorsun.'],
      ['metin', 'Bir şey diyeceğim. Sonra gülme.'],
      ['metin', 'Tebeşirle bir vapur çizdim ya basamağa. Kapıcı amca sildi. İyi ki sildi. Kötü çizmiştim.'],
      [N, 'Gülme dedi ve gülüyorsun; o da gülüyor ve battaniyenin altında elleriniz sarsılıyor.']],
      next: 'h8' },

    h7b: { set: 'apartman', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece ilk çalışta açıyor; sesi yorgun ama dik.'],
      ['ece', 'Yanında dururum. Yarın da, gelecek perşembe de. Son seferi duydum; Metin herkese yazmış.'],
      ['ece', 'Bir şey söyleyeyim mi? Bu hafta bir oyuncu olarak değil, bir tanık olarak var olmayı öğrendim. Daha zor. Daha iyi.', 'ece_tanik'],
      ['ece', 'Bir şey söyleyeyim mi? Bu hafta bir sandaldan çıktım. Bir daha girmeyeceğim.', '!ece_tanik'],
      ['ece', 'Nazlı Abla bu akşam bana bir mesaj attı. “Yarın vapurda yanıma otur” dedi. Ben de “Otururum” dedim.'],
      ['ece', 'Yalan söylemedim. Oturacağım. Ama gözüm sende olacak.'],
      [N, 'Telefonu kapatıyorsun. Bir oyuncu bir sahnede iki yere birden bakabilir mi? Ece bakar; bunu bu hafta öğrendin.'],
      [N, 'Bir dakika sonra Ece’den bir fotoğraf geliyor: kutusunda yeni alınmış bir çift siyah, topuksuz ayakkabı.'],
      [N, 'Altında tek satır: “Yarın vapurda ses çıkarmadan yürüyeceğim. Ondan öğrendim; ona karşı kullanacağım.”']],
      next: 'h8' },

    h7c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Masaya oturup boş bir sayfa açıyorsun; başlık yazmıyorsun, başlık en son gelir.'],
      [N, 'İlk cümleyi yazıyorsun, siliyorsun, bir daha yazıyorsun.'],
      [N, 'Bu gece son vapura yedi yolcu binecek. Kadıköy’e altı kişi inecek.'],
      [N, 'Kendi cümlen; bir hafta önce yaşadığın gecenin ilk cümlesi. Sonuna bir nokta koyup bakıyorsun.'],
      [N, 'Noktayı siliyorsun ve yerine ne koyacağını bilmiyorsun; imleç bir süre cümlenin sonunda yanıp sönüyor.'],
      [N, 'Bitirmeden durdurmak; bir kadının, bir babanın işareti. Senin cümlende henüz yeri yok.'],
      [N, 'Sabaha kadar yazıyorsun: saatler, kokular, işaretler, ama kimsenin adı yok.'],
      [N, 'Bir ara balkona çıkıyorsun; deniz karanlık ve Haydarpaşa’nın açığında hiçbir vapur yok, son vapur çoktan geçmiş.'],
      [N, 'İçeri dönüp yazmaya devam ediyorsun; sayfanın kenarına kendi kendine bir not düşüyorsun: bir hikâyeyi bitirmek, onu durdurmaktan zordur.']],
      next: 'h8' },

    h8: { set: 'apartman', mood: 'gergin', on: [], son: true, lines: [
      [N, 'Gece yarısını kırk geçe telefon çalıyor; ekranda bir ad: Sevim Ulubay.'],
      [N, 'Sevim bu saatte kimseyi aramaz; otuz iki yıl bir yapımcının karısı olmuş, gece yarısı telefonlarının ne getirdiğini bilir.'],
      ['sevim', 'Uyandırdım mı? Uyandırmadım. Sesin uyanık.'],
      [N, 'Sesi tuhaf, düz değil; onu bir şey titretiyor, soğuk değil, başka bir şey.'],
      [N, 'Arkasında büyük, eski bir duvar saati tıkırdıyor, bir köşkün salonunda olması gereken türden; her tıkırtıda Sevim’in nefesi bir an duruyor.'],
      ['sevim', 'Yarın öğleden sonra seninle açacaktık. Bekleyemedim. Bu gece açtım. Yalnız.', 'sevim_oda_evet'],
      ['sevim', 'Komiser yarın gelecekti. Bekleyemedim. Bu gece açtım. Yalnız. Kızar, biliyorum.', 'sevim_oda_komiser'],
      ['sevim', 'Bir hafta bekle demiştin. Bekleyemedim. Bu gece açtım. Yalnız.', 'sevim_oda_hayir'],
      ['sevim', 'Cemal’in odası. Yirmi yıl. Toz. Ödüller. Bir koltuk. Bir masa.'],
      ['sevim', 'Masanın çekmecesinde bir defter. Kahverengi, kalın, deri kaplı. Kapağında kazınmış bir çapa.'],
      [N, 'Elin telefonu sıkıyor. Kahverengi bir defter; kalası en son inen bir adamın paltosunun altında.'],
      ['sevim', 'Açmadım. Açamadım. Bir başkasının defteri. Bir ölünün. Kapağına dokununca elim yandı sanki; soğuktu ama.'],
      ['sevim', 'Ama defterin altında bir şey daha var.'],
      [N, 'Bir hışırtı; kâğıt, bir yığın kâğıt.'],
      ['sevim', 'Zarflar. Yirmi iki tane. Bir lastikle bağlanmış. Her birinin üstünde bir yıl yazıyor. 2004. 2005. 2006.'],
      ['sevim', 'Hepsinin üstünde aynı ad. Büyük harflerle. NAZLI ERK.'],
      ['sevim', 'Hiçbiri gönderilmemiş. Pul bile yok. Bazılarının kenarı sararmış, bazıları dün yazılmış gibi beyaz.'],
      [N, 'Hattın öbür ucunda Sevim bir an susuyor, sonra bir zarfın lastiğinin kayışı: tık.'],
      ['sevim', 'Sonuncusunun tarihi geçen perşembe. Üstünde bir şey daha yazıyor. Okuyorum.'],
      ['sevim', '“BU AKŞAM VAPURDA YÜZÜNE SÖYLEYECEĞİM”'],
      [N, 'Bu akşam, perşembe. Yirmi üçü yirmi ikide Cemal Ulubay bir numarayı aradı, tek harf, N, ve güverteden gel, dedi.'],
      [N, 'Ona bir şey söyleyecekti, yüzüne, yirmi iki yıl sonra. Söyleyebildi mi?'],
      ['sevim', 'Otuz iki yıl bu evde yaşadım. Bu odanın kapısının önünden her gün geçtim. Yirmi iki mektup. Bir duvarın arkasında.'],
      ['sevim', 'Bana bir kartpostal yazmadı, biliyorsun. Ona yirmi iki mektup yazmış. Göndermemiş. Hangisi daha kötü, bilmiyorum.'],
      ['sevim', 'Gel. Şimdi. Bebek. Bu gece bu odada yalnız kalamam.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Cenaze Vapuru. Kahverengi bir defterin son sayfası, yirmi iki gönderilmemiş mektup ve Karaköy’den Kadıköy’e bir cenaze vapuru.' }
  }
};
