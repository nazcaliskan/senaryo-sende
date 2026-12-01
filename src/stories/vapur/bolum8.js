import { N } from '../_ortak.js';
import { komiser, lale, fehime } from './kadro.js';

// Son Vapur · 1. Sezon · Bölüm 8: "2004"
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
    h1: { set: 'apartman', bolum: 'Bölüm 8 · 2004', mood: 'safak', on: ['metin'], lines: [
      [N, 'Şehir bu sabah bir ölüyü katil ilan etti. Yalnızca sen ve bir sahafta oturan yaşlı bir kadın, iyi bir hikâyenin her zaman doğru hikâye olmadığını biliyorsunuz.'],
      [N, 'Salı. Sabah altı. Uyumadın. Komiserin “bu gece uyumayın” sözüne uydun; zaten uyuyamazdın.'],
      [N, 'Kapı çalıyor. İki kere değil, bir kere. Kısa, utangaç.'],
      [N, 'Gözetleme deliği. Merdiven ışığı yanık. Lacivert tulum. Bir elinde beyaz bir sargı. Öbür elinde bir poşet.'],
      [N, 'Açıyorsun. Metin eşikte. Yüzü uykusuz, saçı dağınık, sakalı iki günlük. Gözleri kırmızı.'],
      ['metin', 'Simit. Yine. Biliyorum.'],
      ['metin', 'Bu sefer sıcak. Fırının önünde bekledim, ilk tepsi çıkınca aldım.'],
      [N, 'Poşeti uzatıyor. Elinin sargısının kenarında kurumuş bir kan lekesi.'],
      [N, 'Kapıcının oğlunun kaydını izledin. Basamakta simidine gülen bir adam. Şimdi aynı adam aynı basamağın üç kat yukarısında, aynı poşetle.', 'kamera_izledin'],
      [N, 'Kaydı Komisere sen haber vermiştin. Metin bunu biliyor olmalı; gözlerinde bir teşekkür ve bir utanç, yan yana.', 'kamera_komisere'],
      [N, 'Kapıcıya kimseye söylememesini rica etmiştin. Kapıcı çoktan söylemişti. Metin bunu da biliyor.', 'kamera_sakla'],
      [N, 'Kelepçenin önünde ona inandığını söylemiştin. Sormayacağını. Şimdi sormana gerek kalmadan cevap kapında duruyor.', 'metine_inandim'],
      [N, 'Kelepçenin önünde ona sormuştun. Sana söyleyemem, demişti. Şimdi söylemesine gerek yok.', 'metine_sordun'],
      [N, 'Kelepçenin önünde hiçbir şey söylememiştin. Sen de mi, demişti. Şimdi kapında, bir simit poşetiyle, o soruyu geri alıyor gibi duruyor.', 'metine_sustun'],
      ['metin', 'Kapıcı amca anlattı herhalde. Rezil oldum. Bütün emniyet izledi. Bir polis bana “afiyet olsun” dedi.'],
      ['metin', 'Söyleyemedim, çünkü... çünkü bir adam ölmüştü ve ben senin kapının önünde simit yiyordum. Bunu nasıl söylerim?'],
      [N, 'Elinin sargısına bakıyorsun. Pazar gecesi bir rıhtımda, ıslak taşların üstünde, o eli bir mendille sen sarmıştın. Bu sargı yeni; biri onu emniyette değiştirmiş.'],
      [N, 'Merdivenden yukarı bir kedi çıkıyor. Metin’in bacaklarına sürtünüp geçiyor. Metin kediye bakıyor, sana bakmamak için.']],
      ipucu: 'Bu kapı eşiğinde ne dersen, Metin’in bundan sonra sana neyi söyleyip neyi söylemeyeceği değişir. Gülebilirsin, kızabilirsin ya da yalnızca kapıyı açık tutabilirsin.',
      choices: [
        { t: '“Basamağa tebeşirle ne çizdin?”', to: 'h1a', set: 'tebesir_sordun', guven: { metin: +1 }, toast: 'Metin kulaklarına kadar kızardı.' },
        { t: 'Bir şey deme. Kenara çekil, içeri al.', to: 'h1b', set: 'metin_iceri', guven: { metin: +1 } },
        { t: '“Hapse giriyordun! Bir simit için mi sustun?”', to: 'h1c', set: 'metin_kizdin' }] },

    h1a: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Metin kulaklarına kadar kızarıyor. Gözünü kediden ayırmıyor.'],
      ['metin', 'Tebeşir. Kapıcı amca onu da mı söyledi?'],
      ['metin', 'Bir vapur. Kötü bir vapur. Bacası eğri. Bir de iki düdük çizgisi. Kısa, kısa.'],
      [N, 'İki düdük. Kısa, kısa. Bir onun için. Romanın ilk bölümünü ona anlatmamıştın. Bunu bir başka yerden biliyor.'],
      ['metin', 'Rıza Kaptan kızına öyle çalardı. Babam anlatırdı. Ben de... saçma. Biliyorum.'],
      [N, 'Saçma değil, diyorsun. Metin sana bakıyor; ilk kez kediyi bırakıp sana.'],
      [N, 'Simit poşetini alıyorsun. Elleriniz poşetin üstünde bir an kalıyor. Sıcak.']],
      next: 'h1x' },

    h1b: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Bir şey demiyorsun. Kenara çekiliyorsun. Kapıyı ardına kadar açık tutuyorsun.'],
      [N, 'Metin bir an duraksıyor. Sonra eşiği geçiyor. Evinin içinde, kitap yığınlarının, panonun, balkonun arasında; bir makine dairesine ilk inen biri gibi dikkatli.'],
      [N, 'Panonun önünde duruyor. İplere, iğnelere, kâğıtlara bakıyor. Kendi adını görüyor; bir iğnenin ucunda, Fikret’in yanında.'],
      ['metin', 'Fikret’in yanına koymuşsun beni.'],
      [N, 'Gülüyor. Bu hafta ilk kez gerçekten gülüyor; omuzları sarsılarak. Sonra yorgunluk bastırıyor, gülüş bir iç çekişe dönüyor.'],
      [N, 'Mutfağa geçip çay koyuyorsun. Metin balkon kapısının önünde, denize bakıyor. Haydarpaşa’nın açığı. Bir vapur geçiyor.'],
      [N, 'Çayı getirdiğinde iki şeker koymuşsun; birini kendi bardağına, birini onunkine. Bakıyor. “Ben şekersiz içerim” diyor. Sonra içiyor yine de.']],
      next: 'h1x' },

    h1c: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Sesin yüksek çıkıyor. Merdiven boşluğunda yankılanıyor. Kedi kaçıyor.'],
      [N, 'Metin bir adım geri atıyor. Sonra duruyor. Poşeti indirmiyor.'],
      ['metin', 'Evet. Bir simit için. Bir simit ve... bir basamak için.'],
      ['metin', 'Bir de şunun için: söyleseydim, sen bunu bir haber yapacaktın. “Makinist gazetecinin kapısında bekledi.” Herkes okuyacaktı.'],
      ['metin', 'Bazı şeyler haber olmasın istedim. Bu kadar.'],
      [N, 'Sesi kızgın değil. Kırgın. Bir halatın gerilip kopmadan bir yerde durması gibi.'],
      [N, 'Poşeti sana uzatıyor. Alıyorsun. Bir şey söylemek istiyorsun; özür mü, teşekkür mü, karar veremiyorsun.'],
      [N, 'Metin merdivenin başında durup dönüyor. “Haklısın ama” diyor. “Bir dahaki sefere basarım zile.”']],
      next: 'h1x' },

    h1x: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Televizyon açık kalmış; sesi kısık. Sabah haberleri. Ekranda Nilüfer Hanım’ın eski bir fotoğrafı, sonra Hayri’nin, sonra Cemal’in.'],
      [N, 'Altta kayan yazı: “Yapımcı cinayetinde sır perdesi aralandı: Katil son vapurun kaptanı. Kaptan itiraf edip denize atladı.”'],
      [N, 'Metin ekrana bakıyor. Yüzü taş gibi.'],
      ['metin', 'Kaptan. Katil. Atladı.'],
      ['metin', 'Kaptan perşembe gecesi motor durduğunda köşkteydi. Telsizle bağırıyordu. Ben aşağıdan gördüm, camın arkasında.'],
      [N, 'Sen de gördün. Halatı tutarken başını kaldırdın; köşkün camında Kaptan, ahizeyi ağzına dayamış.', 'guvertede'],
      [N, 'Sen salondaydın. Ama Metin gördü. Kemal Usta da gördü belki. Biri daha gördü mü?', 'izledin'],
      ['metin', 'Ama motor yirmi üçü otuz sekizde durdu. Adam yirmi üçü otuzda ölmüş. O sekiz dakikada Kaptan nerede, kimse bilmiyor.'],
      ['metin', 'Kimse. Ben makine dairesindeydim. Kaptan köşkte yalnızdı.'],
      [N, 'Telefonun titriyor. Tarık Abi.'],
      [N, 'Açıyorsun. Selam bile vermiyor. “Gördün mü? Kaptan katil. Herkes yazıyor. Senin dosyan, senin vapurun, senin hikâyen. Biz yazmıyoruz.”'],
      [N, '“Bize kimse inanmaz ama bunu yazsak okunuruz. Bir saat içinde bir şey yolla.”', 'tarik_soz'],
      [N, '“Üç günün bugün bitiyor. Ya bu haber ya istifa.”', 'uc_gun'],
      [N, '“İstifa ettin, biliyorum. Ama masan duruyor. Bir şey yollarsan koyarım.”', 'istifa']],
      ipucu: 'Bütün şehir aynı cümleyi yazıyor. Sen o cümleyi yazarsan kalabalığa katılırsın; yazmazsan yalnız kalırsın; bir soru yazarsan, kalabalığın içinde bir delik açarsın.',
      choices: [
        { t: '“Yazmayacağım. Kaptan yapmadı.”', to: 'h2', set: 'hayri_yazmadin', guven: { metin: +1 }, toast: 'Tarık Abi uzun bir süre sustu.' },
        { t: 'Tek bir soru yaz: “Kaptan Hayri yirmi üçü otuzda neredeydi?”', to: 'h2', set: 'soru_yazdin', guven: { komiser: +1 }, toast: 'Soru bir saat içinde paylaşıldı. Sonra bir saat daha.' },
        { t: 'Bir şey yazma. Telefonu kapat, çık.', to: 'h2', set: 'yazmadan_ciktin' }] },

    h2: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Tarık Abi bir şey diyecek, demiyor. Sonra “Peki” diyor. “Peki ama yanılırsan, bu sitenin son yazısı olur.”', 'hayri_yazmadin'],
      [N, 'Soru yayında. Kısa, çıplak, bir başlık ve bir paragraf. Altına senin adın. Yorumlar hemen başlıyor; çoğu kızgın, birkaçı meraklı.', 'soru_yazdin'],
      [N, 'Bir yorum diğerlerinden farklı. Adsız. “Ben o gece güvertedeydim. Kaptan köşkten hiç inmedi.” Altına hemen başkası yazıyor: “Yalan.”', 'soru_yazdin'],
      [N, 'Telefonu kapatıyorsun. Tarık Abi’nin sesi yarıda kesiliyor. Bu da bir cevap.', 'yazmadan_ciktin'],
      [N, 'Metin işe gidiyor; şirket onu tersaneye çağırmış, Nilüfer Hanım’ın son seferi için hazırlık. Kapıda sana bakıp bir şey diyecekmiş gibi duruyor. “Akşam” diyor yalnızca.'],
      [N, 'Karaköy. Vapurdan iniyorsun. İskelenin önü kalabalık; işe giden insanlar, simitçiler, martılar. Nilüfer Hanım’ın boş yerinde, babanın dibinde, Kemal Usta.'],
      [N, 'Termosu yanında. Bu sabah iki bardak değil, üç bardak dizmiş. Biri senin, biri onun, biri kimsenin.'],
      ['kemal', 'Televizyonu açmadım. Kızım açtı, ben kapattım. Kaptan katilmiş.'],
      ['kemal', 'Kırk yıl dümen tutan adam bir ödülle bir adamın kafasına vuracak. Sonra telefonda noktalı virgül koyacak. Kaptan virgülü bile bilmezdi.'],
      [N, 'Kemal Usta’nın sesinde öfke var. İlk kez. On yedi yılın, üç parmaklı bir elin, bir tutam tuzun öfkesi değil; bir başkası için duyulan öfke.'],
      [N, 'Önlüğünün cebini yokluyor. Kaptanın zarfı hâlâ orada. Ben gelmezsem gazeteciye. Kaptan gelmedi.', 'zarf_bekle'],
      [N, 'Kaptanın zarfını iki gün önce sen açmıştın. Noter kâğıdı hâlâ montunun iç cebinde.', 'zarf_actin'],
      [N, 'Kaptanın zarfını polis almıştı. Kemal Usta bunu bir eksiklik gibi taşıyor; önlüğünün boş cebine arada bir elini götürüyor.', 'zarf_komisere'],
      ['kemal', 'Cenaze yarın. Vapurla Kadıköy’e. Ben de bineceğim. Çay ocağı yok o vapurda; termosla bineceğim.'],
      [N, 'Bir martı babanın üstüne konuyor. İki ayaklı. Kemal Usta ona bir parça simit atıyor; martı almıyor, bakıyor.'],
      ['kemal', 'Fikret’i görmedim pazardan beri. Tersaneye gitmiş olmalı; vapurun peşinden. O da bir şey taşıyor herhalde.']],
      ipucu: 'Kemal Usta’nın elinde bir zarf, bir hafıza ve bir vakfın adı var. Hangisini açarsan, gün sana o yönden başlar.',
      choices: [
        { t: '“Kaptanın zarfını birlikte okuyalım.”', to: 'h2a', if: '!zarf_komisere', set: 'kemalle_okudun', delil: 'sozlesme_2004' },
        { t: '“Kaptanı anlat bana. Kimsenin bilmediği bir şey.”', to: 'h2b', set: 'kemal_hayri' },
        { t: '“Vakıf. İlk adı sizsiniz. Ne yapacaksınız?”', to: 'h2c', set: 'kemal_vakif' }] },

    h2a: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Kemal Usta zarfı çıkarıyor ya da sen montundan çıkarıyorsun; noter kâğıdı babanın üstünde, ikinizin arasında açılıyor.'],
      [N, 'Beyoğlu 14. Noterliği. 12 Mart 2004. Eser: Son Vapur, roman. Bütün haklar Cemal Ulubay’a. Yayın tarihini yapımcı belirler.'],
      [N, 'Tanık: Hayri Kaya.'],
      [N, 'Kemal Usta gözlüğünü takıyor; cebinden çıkardığı, bir sapı bantlı, eski bir gözlük. Okuyor. Dudakları kıpırdıyor.'],
      ['kemal', 'Tanık oldum; tanıklık etmedim. Kaptan bunu yazmış.'],
      ['kemal', 'Yirmi iki yıl. Ben on yedi yıl tuz attım; o yirmi iki yıl bu kâğıdı taşıdı. İkimiz de bir şey taşıyormuşuz.'],
      [N, 'Kâğıdı katlıyorsun. Kemal Usta kâğıdın kenarına bir an parmağını değdiriyor, sanki Kaptanın elini sıkar gibi.'],
      [N, 'Sonra gözlüğünü çıkarıp önlüğünün cebine koyuyor. Cebin içinde gözlük, zarfın yokluğuna yerleşiyor.'],
      [N, 'Romanı kim yayımlayacaktı, diye soruyorsun kendine. Kâğıdın üstünde bir yayınevinin adı yok. Ama Nazlı bir yarışmadan söz etmemiş miydi?', 'roman_sordun'],
      [N, 'Kâğıdın altında, küçük harflerle, bir not: “Lodos Yayınları’nın ilk roman yarışmasına gönderilen nüsha geri çekilmiştir.” Bir ad, bir ipucu.']],
      next: 'h3' },

    h2b: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Kemal Usta bir süre düşünüyor. Termosun kapağını açıp kapatıyor.'],
      ['kemal', 'Kaptan perşembe geceleri hiç köşkten inmezdi. Cemal Bey’in salonunu açar, köşke çıkar, Kadıköy’e kadar inmezdi.'],
      ['kemal', 'Ben ona köşke çay götürürdüm. Yirmi üçü yirmi beşte. Her perşembe. Perşembe gecesi de götürdüm.'],
      [N, 'Kemal Usta’nın sesi değişiyor. Bir şeyi ilk kez hatırlamış biri gibi.'],
      ['kemal', 'Yirmi üçü yirmi beşte köşkteydi. Dümende. Çayını aldı. Sonra fırtına vurdu, ben aşağı koştum, bardaklar kırıldı ya.'],
      ['kemal', 'Polise bunu söylemedim. Kimse sormadı. Herkes Cemal Bey’in çayını sordu.'],
      [N, 'Yirmi üçü yirmi beş, köşk. Yirmi üçü otuz sekiz, köşk. Arada on üç dakika. Fırtınanın içinde, bir köşkten bir salona inip bir adamı öldürüp telefon kurup geri çıkmak.'],
      [N, 'Mümkün mü? Belki. Ama bir şey daha lazım. Biri onun köşkte olduğunu yirmi üçü otuzda da görmüş olmalı. Ya da o biri görmüş olmalı.'],
      [N, 'Kemal Usta bunu söyledikten sonra bir süre kendi eline bakıyor. Üç parmak. On üç dakika. Bir adamın kırk yıllık hayatı, bir çaycının hatırladığı bir bardağa bağlı.'],
      ['kemal', 'Bir şey daha. Kaptan perşembe gecesi köşke çay bardağımı geri getirmedi. Hep getirirdi. Bu sefer getirmedi; bir şeye bakıyordu herhalde.']],
      next: 'h3' },

    h2c: { set: 'sokak', mood: 'safak', on: ['kemal'], lines: [
      [N, 'Kemal Usta gülüyor. Utangaç, kısa.'],
      ['kemal', 'Vakıf kurulmadı ki. İmzalanmadı. Sevim Hanım’la oğlu her şeyi alacak. Ben de çay ocağımı.'],
      ['kemal', 'Ama dün avukat aradı. Suat Bey. Sevim Hanım bir şey söylemiş ona.'],
      [N, 'Sesini alçaltıyor.'],
      ['kemal', '“Cemal’in istediği vakıf kurulsun” demiş. “Kendi payımdan. Başkanı da o kadın olsun, bilmem kim olursa.” Sonra kapatmış.'],
      [N, 'Sevim. Bir vasiyetin yapamadığını bir dul kadın kendi eliyle yapıyor. Kocasının otuz iki yıl yapmadığı bir şeyi.'],
      ['kemal', 'Ben bu yaşta vakıf mı yöneteceğim? Bir çay ocağı yönetirim. Ona da bak, vapur yok.'],
      [N, 'Gülüyor ama gözleri dolmuş. Bardağını kaldırıyor; kimsenin olmayan üçüncü bardağa doğru, bir selam gibi.'],
      [N, 'Romanı kim yayımlayacaktı? Bu vakıf bir romanı da kurtarabilir mi? Nazlı bir yarışmadan söz etmişti; Lodos diye bir yayınevi.']],
      next: 'h3' },

    // ---------- Cihangir: Lodos Sahaf ----------
    h3: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lodos Yayınları yıllar önce kapanmış. İnternet bir adres veriyor, bir de bir ad: eski editörü, şimdi Cihangir’de bir sahaf.'],
      [N, 'Cihangir. Bir yokuşun köşesinde dar, uzun bir dükkân. Camında elle yazılmış bir tabela: Lodos Sahaf. Kahve vardır. Kitap da.'],
      [N, 'İçerisi tavana kadar kitap. Raflar eğilmiş; ortada dört masa, bir semaver, bir kedi. Toz ve kahve kokusu.'],
      [N, 'Tezgâhın arkasında altmışlarında bir kadın. Gümüş saçları bir kurşun kalemle topuz yapılmış. Gözlüğünü başının üstüne itmiş, bir kitabın sırtını yapıştırıyor.'],
      ['lale', 'Kitap mı, kahve mi? İkisi birden de olur; ama kitabı kahveye dökme.'],
      [N, 'Kendini tanıtıyorsun. Gazeteci. Lale Sonay’ı arıyorsun.'],
      [N, 'Kadın tutkal fırçasını bırakıyor. Gözlüğünü indiriyor. Seni bir süre süzüyor.'],
      ['lale', 'Gazeteci. Televizyonda gördüm seni. Telefon cebinden çıkan.'],
      ['lale', 'Bu sabah da bir ölü kaptanı katil yaptılar. Senin yüzünden değil umarım.'],
      [N, 'Kapının üstündeki çıngırak bir kere çalıyor; biri girmek üzereyken vazgeçmiş. Lale başını kaldırmıyor bile.'],
      [N, 'Raflardaki kitapların sırtlarında adlar, adlar, adlar. Bir kısmı büyük harflerle, bir kısmı küçük. Bir kısmında hiç ad yok.'],
      [N, 'Bir şey söylemiyorsun. Lale Sonay bunu bir cevap olarak alıyor. Semavere dönüp iki fincan kahve koyuyor; sormadan.'],
      ['lale', 'Otur. Yirmi iki yıldır biri bu kapıdan girip o adı sormasını bekliyorum. Hangi adı soracaksın, onu da biliyorum.'],
      [N, 'Raflardan birinde, cam bir kapağın arkasında, tek bir kitap duruyor. Sırtı boş. Ne ad, ne yazar. Lale Sonay gözünün oraya kaydığını görüyor.'],
      ['lale', 'O mu? Boş bir cilt. Yirmi iki yıl önce bir romanın kapağı için ciltletmiştim. Roman hiç gelmedi. Cildi sakladım.'],
      [N, 'Elinde ne var? Bir roman, bir sözleşme, bir e-posta.']],
      ipucu: 'Bir editörün kapısı üç anahtarla açılır: bir metin, bir kâğıt, bir adres. Hangisini önüne koyarsan, o da sana o kapıdan bir şey verir.',
      choices: [
        { t: 'Nazlı’nın sana verdiği daktilo sayfalarını masaya koy.', to: 'h3a', set: 'lale_roman', guven: { nazli: +1 } },
        { t: 'Noter sözleşmesini anlat: 12 Mart 2004.', to: 'h3b', set: 'lale_sozlesme' },
        { t: 'Telefonunu uzat: seni vapura çağıran isimsiz e-posta. Gönderen adresine bak.', to: 'h3c', set: 'lale_eposta', delil: 'eposta_2004' }] },

    h3a: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Sayfaları masaya koyuyorsun. Zarfın üstünde dik, düzenli bir el yazısı: Okuyucuya.'],
      [N, 'Lale Sonay sayfalara dokunmuyor. Önce bakıyor. Sonra gözlüğünü takıp eğiliyor. Sonra parmağının ucuyla, bir yaralıya dokunur gibi, ilk sayfanın kenarına.'],
      ['lale', 'Bu kâğıdı tanırım. Bu daktiloyu da. E harfi yukarıda. Babasının daktilosu.'],
      ['lale', 'İlk geldiğinde elinde bu sayfalar vardı. Yirmi beş yaşında, sırılsıklam, babasının ölümünün üstünden dört ay geçmiş.'],
      ['lale', 'Yarışmaya e-postayla yollamıştı. Ama sonra kalkıp geldi. “Kâğıdını görmek istersiniz diye düşündüm” dedi. Kâğıdını. Romanını değil.'],
      [N, 'Lale Sonay gülümsüyor. Gözleri dolu.'],
      ['lale', 'Sana verdi demek. Okuyucuya. Yirmi iki yıl kimseye vermedi; sana verdi.'],
      ['lale', 'Ya seni çok sevdi ya da senden çok korktu. O kızda ikisi hep bir aradaydı.']],
      next: 'h4' },

    h3b: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Sözleşmeyi anlatıyorsun. Beyoğlu 14. Noterliği. 12 Mart. Madde yedi. Madde dokuz. Tanık: Hayri Kaya.'],
      [N, 'Lale Sonay fincanını masaya bırakıyor. Fincan tabağa çarpıyor; kahve taşıyor.'],
      ['lale', 'Ben de oradaydım. Noterliğin koridorunda. İçeri almadılar.'],
      ['lale', 'Cemal Ulubay bir avukat getirmişti. Genç, gözlüklü. Bir de bir kaptan. Apoletli, bıyıklı. Sesini hiç çıkarmadı. Gözü hep yerdeydi.'],
      ['lale', 'Nazlı’ya “imzalama” dedim. “Bir hafta bekle.” O bana baktı; “Dizi olacak” dedi. “Babamın vapuru televizyonda yüzecek. Adım en başta.”'],
      ['lale', 'İmzaladı. Bir ay sonra yayınevinin sahibi beni çağırdı. Cemal Ulubay onun eski arkadaşıymış. Beni kovdular.'],
      [N, 'Avukat genç ve gözlüklüymüş. Suat Demirel. Her cümleden önce gözlüğünü silen adam. Yirmi iki yıl önce de oradaymış.'],
      ['lale', 'Yayınevi iki yıl sonra kapandı. Ben bu dükkânı açtım. Her kitabı bir gün biri okur, diye. Yazılmış her şey bir gün okunur.']],
      next: 'h4' },

    h3c: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Telefonu uzatıyorsun. İsimsiz e-posta. Gönderen adının yerinde boşluk; ama adresin kendisi duruyor, küçük, gri harflerle.'],
      [N, 'sonvapur2004.'],
      [N, 'Lale Sonay gözlüğünü indirip ekrana bakıyor. Bir süre hiçbir şey demiyor. Sonra tezgâhın altına eğiliyor, eski, kalın bir klasör çıkarıyor.'],
      [N, 'Klasörün sırtında solmuş bir etiket: “İlk Roman Yarışması 2004. Başvurular.”'],
      [N, 'Sayfaları çeviriyor. Bir çıktı. Bir e-postanın kâğıda basılmış hali. Tarih: 2004, ocak. Konu: Son Vapur, roman, başvuru.'],
      [N, 'Gönderen: sonvapur2004.'],
      ['lale', 'Yirmi iki yıl önce bu adresten bir roman geldi. Yirmi iki yıl sonra bu adresten sana bir davetiye gelmiş.'],
      ['lale', 'Bu adresi bir kişi açtı. Bir kişi kullandı. Bir kişi şifresini biliyor.'],
      [N, 'Seni bu vapura çağıran el, yirmi iki yıl önce bu romanı bir yayınevine yollayan el. Aynı kapıdan. Aynı anahtarla.'],
      [N, 'Lale çıktıyı klasörden ayırıp sana uzatıyor. “Al” diyor. “Bunu bir gün biri isteyecekti.”']],
      next: 'h4' },

    h4: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Sonay semaverden yeni kahve koyuyor. Kedi kucağına atlıyor; o kediyi okşarken anlatıyor.'],
      ['lale', 'Romanı okuduğumda gece üçtü. Bitirdiğimde sabah yedi. Son bölümde ağladım; yirmi yıllık editördüm, ağlamazdım.'],
      ['lale', 'Son bölüm kaptanın son gecesi. Nazlı orada değildi; iskelede bekliyordu. Hepsini hayal etmişti. Fırtınayı, dümeni, babasının elini.'],
      ['lale', 'Bir de bir defter. Kaptanın yolcu defteri. Romanda kaptan son gecesinde defterine son bir hikâye yazıyor. Nazlı defteri hiç bulamamıştı; ne yazdığını hayal etmişti.'],
      ['lale', 'Sonra Cemal Ulubay yayınevine geldi. Romanı bizden istedi; Nazlı ona da bir kopya vermiş, iş için. Son bölümü benim odamda okudu.'],
      ['lale', 'Bembeyaz oldu. Gerçekten; bir duvar gibi. Sonra Nazlı’ya döndü: “Bu defter kısmını kim anlattı sana?”'],
      ['lale', 'Nazlı “Kimse” dedi. “Hayal ettim.” Cemal bir süre ona baktı. Sonra “Bu romanı ben alıyorum” dedi.'],
      [N, 'Kahverengi, kalın, deri kaplı bir defter. Kalası en son inen, paltosunun altında bir şey bastıran bir adam. Bir romanda, hayal edilmiş bir son sayfa.'],
      [N, 'Cemal o romanı satın almadı. Gömdü. Çünkü bir kız, babasının son gecesini hayal ederken, bilmeden, gerçeğin kıyısına değmişti.'],
      [N, 'Romanı okuyup ilk cümlesini Nazlı’ya yazdığını hatırlıyorsun. Son vapur kimseyi beklemez.', 'cumle_ilk'],
      [N, 'Kedi Lale’nin kucağından atlıyor, raflardan birine tırmanıyor, boş cildin önündeki camın üstüne kıvrılıyor. Bir nöbetçi gibi.'],
      ['lale', 'Cemal o gün romanı aldı, gitti. Kapıdan çıkarken bana döndü. “Bu kız iyi yazıyor” dedi. “Çok iyi. Bu yüzden yayımlanamaz.”'],
      ['lale', 'Yirmi iki yıl o cümleyi düşündüm. Ancak bu sabah anladım; televizyonda bir kaptanın fotoğrafını görünce.'],
      ['lale', 'Sana sorayım: elinde ne eksik? Bir şey arıyorsun. Yüzünden belli.']],
      ipucu: 'Lale’nin hafızasında üç şey duruyor: romanın son bölümü, Nazlı’nın yazdığı bir mektup, romanın ilk cümlesi. Birini isteyebilirsin.',
      choices: [
        { t: '“Son bölüm. Kaptanın defterine yazdığı son hikâye. Romanda ne yazıyor?”', to: 'h4a', set: 'lale_bolum', guven: { nazli: +1 } },
        { t: '“Nazlı size yazdı mı hiç? Bir mektup, bir not?”', to: 'h4b', set: 'lale_mektup' },
        { t: '“Romanın ilk cümlesini kimler bilir? O zaman kimler okudu?”', to: 'h4c', set: 'lale_cumle', delil: 'ilk_cumle' }] },

    h4a: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Sonay gözlerini kapatıyor. Ezbere biliyor; yirmi iki yıl önce okuduğu bir sayfayı.'],
      ['lale', '“Kaptan defterini açtı. Son sayfaya, titreyen elle, bir yolcuyu yazdı. Bu gece bir genç adam vapuru satın aldı, diye yazdı. Fırtınayı da satın aldığını sanıyor.”'],
      ['lale', '“Sonra bir satır daha: Kızım iskelede bekliyor. Ona söyleyin; bitmedi, durdu.”'],
      [N, 'Bitmedi, durdu. Yusuf Reis’in sana kahvede söylediği son sözler. Nazlı bunları duymadı; yirmi iki yıl önce hayal etti.', 'son_sozler'],
      [N, 'Bitmedi, durdu. Bir babanın, bir romanda, hayal edilmiş son sözleri. Bir noktalı virgülün tarifi gibi.', '!son_sozler'],
      ['lale', 'Bir genç adam vapuru satın aldı. Nazlı bunu bir metafor diye yazmıştı. Kaptanın son gecesinde bir yolcu, bir tip, bir sembol.'],
      ['lale', 'Cemal bunu okuyunca bembeyaz oldu. Çünkü o bir metafor değildi. O, oydu.'],
      [N, 'Lale Sonay gözlerini açıyor. Senin yüzünde bir şey görüyor; bir onay. Başını yavaşça sallıyor.'],
      ['lale', 'Biliyordum. Yirmi iki yıl. Bilmeden biliyordum.']],
      next: 'h5' },

    h4b: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Sonay tezgâhın arkasındaki bir çekmeceyi açıyor. Bir kartpostal çıkarıyor. Kadıköy iskelesi, eski bir fotoğraf; bir vapur yanaşıyor.'],
      [N, 'Arkasında küçük, dik, düzenli bir el yazısı. Tarih: Nisan 2004. Sözleşmeden bir ay sonra.'],
      [N, '“Lale Hanım, beni kovdukları için özür dilerim; sizi değil, beni kovdular aslında. Son vapur kimseyi beklemez; ben bekleyeceğim, kitabım çıkana kadar. Nazlı.”'],
      [N, 'Noktalı virgül. Cümlenin tam ortasında; babasının sözünü kendi sözüne bağlayan o minicik işaret.'],
      ['lale', 'Hep böyle yazardı. Her mektubunda, her notunda. Bir kere sordum; “Babam öyle yazardı” dedi.'],
      ['lale', '“Hikâyelerin sonuna nokta koymazdı; nokta ile virgülü birlikte koyardı. Bitmez, derdi. Durur.”'],
      [N, 'Kartpostalın köşesi kıvrılmış; yirmi iki yıl bir çekmecede, bir elin tekrar tekrar çıkarıp koyduğu bir kâğıt.'],
      [N, 'Kartpostalı sana uzatıyor. “Bir kopyasını çek” diyor. “Aslı bende kalsın. Ben de bekliyorum; yirmi iki yıldır.”'],
      [N, 'Kartpostalın fotoğrafını çekiyorsun. Ekranda, büyütüyorsun: noktalı virgül. Bir e-postada, bir mesajda, bir kapının altında, bir ifade tutanağında. Ve burada.']],
      next: 'h5' },

    h4c: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      ['lale', 'İlk cümle. Son vapur kimseyi beklemez; babam her akşam böyle derdi ve her akşam herkesi beklerdi.'],
      [N, 'Ezbere söylüyor. Noktalı virgülde bir an durarak.'],
      ['lale', 'Kim bilir? Ben. Yarışma jürisinde üç kişi vardı; ikisi öldü, biri Almanya’da. Cemal Ulubay. Bir de Nazlı.'],
      ['lale', 'Romanın başka kopyası yok. Bir Cemal’in çekmecesinde, bir Nazlı’nın yatağının altında. Bir de benim kafamda.'],
      ['lale', 'O cümleyi bilmek için ya o romanı okumuş olman lazım ya da o vapurda, Rıza Kaptan’ın kalasında, bir akşam durmuş olman.'],
      [N, 'Kaptan Hayri de bilirdi. Yusuf Reis de. Metin de. Vapurun sözü. Ama bir e-postanın başına, aynı noktalı virgülle, bir romanın cümlesi olarak yazmak?'],
      [N, 'Bir kaptan sözü söyler. Bir yazar cümleyi kurar. Seni vapura çağıran şey bir söz değil, bir cümleydi.'],
      ['lale', 'Ve Kaptan Hayri noktalı virgül koymazdı. Noterde imzasının yanına tarihi bile yazamadı; avukat yazdı.']],
      next: 'h5' },

    // ---------- Kadıköy çarşısı: Fehime Teyze ----------
    h5: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Öğleden sonra. Kadıköy çarşısı. Balık tezgâhlarının buzu eriyor, martılar çatıların kenarında sıra sıra. Bir manav bağırıyor: mandalina, mandalina.'],
      [N, 'Güneşlibahçe Sokağı’nın ortasında küçük bir manav tezgâhı. Tezgâhın arkasında bir tabure; taburede Fehime Teyze.'],
      [N, 'Kucağında bir file. Filede mandalinalar. Kızının tezgâhı; Fehime Teyze her öğleden sonra burada oturuyor, gelen geçene bakıyor.'],
      [N, 'Seni görünce gülümsüyor. Tanıyor. Bir mandalina uzatıyor; emniyette olduğu gibi.'],
      ['fehime', 'Gazeteci evladım. Gel otur. Kızım bir tabure daha verir.'],
      ['fehime', 'Kaptanı duydum. Allah rahmet eylesin. Kırk yıl o vapura bindim; kırk yıl o adam beni Kadıköy’e götürdü.'],
      ['fehime', 'Televizyon katil diyor. Televizyon her şeyi der.'],
      [N, 'Ölen kaptanın cebinden kurumuş bir mandalina çıktı. Perşembe gecesi Fehime Teyze’nin filesinden kaçan mandalina. Dört gün taşımış.', 'doktora_cep'],
      [N, 'Kadın emniyette sana “uyuyordum” demişti. Bunu söylerken çok uyanık bir gözle bakmıştı. Kırk yıldır o vapurda uyurum, kimse inanmaz.'],
      [N, 'Şimdi tezgâhın arkasında, mandalinalarını sayarken, yine aynı uyanık gözle sana bakıyor.']],
      ipucu: 'Fehime Teyze bir şey biliyor. Bir yaşlı kadını konuşturmanın yolu ona bir şey sormak değil, ona bir şey vermektir.',
      choices: [
        { t: 'Kaptanın cebinden çıkan mandalinayı anlat.', to: 'h5a', set: 'mandalina_anlattin', delil: 'fehime_tanik' },
        { t: 'Bir kilo mandalina al. Oturup soymaya başla. Bir şey sorma.', to: 'h5b', set: 'mandalina_aldin', delil: 'fehime_tanik' },
        { t: '“Perşembe gecesi uyumuyordunuz. Ne gördünüz?”', to: 'h5c', set: 'fehime_dogrudan' }] },

    h5a: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Anlatıyorsun. Perşembe gecesi filesinden kaçan, Kaptanın ayakkabısına çarpan mandalina. Kaptan onu almış, bakmış, cebine koymuştu.'],
      [N, 'Dört gün taşımış. Öldüğünde cebindeymiş. Kurumuş, kabuğu sertleşmiş.'],
      [N, 'Fehime Teyze elindeki mandalinayı soymayı bırakıyor. Kabuğun yarısı elinde kalıyor.'],
      ['fehime', 'Taşımış mı?'],
      [N, 'Gözleri doluyor. Burnunu çekiyor; başörtüsünün ucuyla gözlerini siliyor.'],
      ['fehime', 'O adam bana kırk yılda bir kere “teyze” dedi. Bir kere. Bir de mandalinamı taşımış.'],
      ['fehime', 'Sana bir şey söyleyeceğim evladım. Kimseye söylemedim. Polise “uyuyordum” dedim. Uyuyordum da; ama bir göz açık uyurum. Kırk yıldır.'],
      ['fehime', 'Fırtına vurduğunda o yazar kadın kalktı. Lavaboya gidiyorum dedi. Gitmedi.'],
      ['fehime', 'Arka kapıdan çıktı. Güverteye. Yağmura. Ben gördüm; mandalinam yuvarlanırken, sıranın altından.'],
      ['fehime', 'Sonra altı yedi dakika sonra geri geldi. Saçı sırılsıklam. Bir peçeteyle sildi. Dört kere katladı.'],
      [N, 'Dört kere katladı. Fehime Teyze bunu söylerken kendi elindeki mandalina kabuğunu dört kere katlıyor; farkında olmadan, bir taklit gibi.']],
      next: 'h5x' },

    h5b: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Kızından bir kilo mandalina istiyorsun. Taburenin yanına oturuyorsun. Birini soymaya başlıyorsun.'],
      [N, 'Bir şey sormuyorsun. Fehime Teyze de bir şey söylemiyor. Çarşının gürültüsü, martılar, bir yerde bir radyo.'],
      [N, 'Üçüncü mandalinada Fehime Teyze konuşmaya başlıyor. Sana değil; çarşıya, martılara, mandalinalara.'],
      ['fehime', 'Kırk yıldır o vapurda uyurum. Bir gözüm açık. Kimse inanmaz.'],
      ['fehime', 'Perşembe gecesi o yazar kadın, lavaboya dedi, arka kapıdan güverteye çıktı. Fırtınada. Şemsiyesiz.'],
      ['fehime', 'Altı yedi dakika sonra döndü. Saçı ıslak. Peçeteyle sildi. Ben gördüm; mandalinam sıranın altında yuvarlanırken.'],
      ['fehime', 'Polise söylemedim. Kızım “karışma anne” dedi. Kırk yıldır karışmam. Ama Kaptan öldü.'],
      [N, 'Dördüncü mandalinayı sana uzatıyor. Soyulmuş, dilimlenmiş, beyaz iplikleri temizlenmiş. Bir torununa verir gibi.'],
      ['fehime', 'Ye. İnce düşmüşsün. Bu hafta kimse sana bir şey yedirmemiş.'],
      [N, 'Bu hafta herkes sana simit verdi, diyorsun. Fehime Teyze kahkaha atıyor; çarşıdaki martılar havalanıyor.']],
      next: 'h5x' },

    h5c: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Soruyorsun. Fehime Teyze’nin yüzü kapanıyor; bir dükkânın kepengi gibi, yavaşça ama sonuna kadar.'],
      ['fehime', 'Uyuyordum evladım. Söyledim polise. Uyuyordum.'],
      ['fehime', 'Yaşlı kadın uyur. Kimse yaşlı bir kadına bir şey sormaz zaten; sorunca da cevabı beğenmez.'],
      [N, 'Mandalinasını soymaya devam ediyor. Kabuğu filesine koyuyor. Bir şey daha söyleyecekmiş gibi duruyor; söylemiyor.'],
      [N, 'Kızı tezgâhın öbür ucundan sana bakıyor. “Annemi yormayın” der gibi.'],
      [N, 'Kalkıyorsun. Fehime Teyze arkandan sesleniyor: “Cenazeye geleceğim. Vapurla. Belki uyanık olurum o gün.” Bir göz kırpıyor mu, yoksa güneşten mi kısıyor, anlamıyorsun.']],
      next: 'h5x' },

    // ---------- Kadıköy iskelesi: karanfiller ----------
    h5x: { set: 'sokak', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Çarşıdan iskeleye iniyorsun. Emniyete yürüyerek gideceksin; Komiser henüz aramadı. Rıhtımda çiçekçiler sıra sıra; kovalarda kasımpatı, karanfil, okaliptüs.'],
      [N, 'Bir çiçekçinin önünde koyu, uzun bir palto. Yaka kalkık. Topuksuz ayakkabılar. Bir kucak beyaz karanfil seçiyor; her birini tek tek, sapından tutarak.'],
      [N, 'Nazlı. Seni görüyor. Bu sefer görmemiş gibi yapmıyor.'],
      ['nazli', 'Yarın için. Kaptanın tabutuna. Babamın cenazesinde de beyaz karanfil vardı; Kaptan getirmişti. Bir kucak. Kimseye bakmadan.'],
      ['nazli', 'Yirmi iki yıl sonra ben ona götürüyorum. Kimseye bakmadan.'],
      [N, 'Çiçekçi karanfilleri gazete kâğıdına sarıyor. Nazlı parayı uzatırken eli bir an titriyor; sonra durgunlaşıyor.'],
      [N, 'İfadesinde Kaptanı katil yaptı. Şimdi onun tabutuna karanfil götürüyor. Bir kucak. Beyaz.'],
      ['nazli', 'Bana kızgınsın. Yüzünden okunuyor. Kaptanı savundum, dedim; sen başka bir şey duydun.'],
      ['nazli', 'Yarın vapurda sana romanın son bölümünü getireceğim. Yirmi iki yıldır kimse okumadı; Lale dışında.'],
      [N, 'Lale’nin adını söylüyor. Bugün nerede olduğunu biliyor mu? Bir sahafın camından mı gördü, bir taksinin camından mı?', 'lale_eposta'],
      [N, 'Lale’nin adını söylüyor. Sabah sahafta oturduğun masayı biliyormuş gibi.', '!lale_eposta'],
      [N, 'Karanfillerin kokusu bergamotu bastırıyor. Bir an, yalnızca bir an, onu bir cenazeye giden herhangi bir kadın sanıyorsun.']],
      ipucu: 'Elinde bir adres, bir tanık ve bir sessizlik var. Birini ona söylersen yarın vapurda başka bir kadınla karşılaşırsın.',
      choices: [
        { t: '“Sonvapur2004. Bu adresi hâlâ kullanıyor musun?”', to: 'h5y', set: 'nazliya_eposta', guven: { nazli: -1 } },
        { t: '“Fehime Teyze uyumuyordu. Perşembe gecesi.”', to: 'h5y', set: 'fehimeyi_soyledin', guven: { nazli: -1, komiser: -1 } },
        { t: 'Bir şey söyleme. Sen de bir karanfil al.', to: 'h5y', set: 'karanfil_aldin', guven: { nazli: +1 } }] },

    h5y: { set: 'sokak', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı bir süre sana bakıyor. Sonra gülümsüyor; bir yazarın, okurunun bir ayrıntıyı yakaladığını gördüğündeki gülümsemesi.', 'nazliya_eposta'],
      ['nazli', 'Lale’ye gittin demek. İyi. Lale iyi bir okurdur.', 'nazliya_eposta'],
      ['nazli', 'O adresin şifresi babamın vapurunun adı ve doğduğum yıl. Yirmi iki yıl sonra hâlâ hatırlıyorum. İnsan bazı şifreleri unutmaz.', 'nazliya_eposta'],
      [N, 'İtiraf mı bu? Bir şifreyi hatırlamak bir e-postayı yollamak değil. Bunu ikiniz de biliyorsunuz; o, bildiğini senin bildiğini de biliyor.', 'nazliya_eposta'],
      [N, 'Nazlı’nın yüzü bir an kımıldamıyor. Sonra karanfillerin sapını biraz daha sıkıyor.', 'fehimeyi_soyledin'],
      ['nazli', 'Fehime Hanım. Kırk yıl o vapura bindi. Bir kere babama “kaptan oğlum” dedi; babam güldü, kırk yaşındaydı.', 'fehimeyi_soyledin'],
      ['nazli', 'Yaşlı insanlar çok şey görür. Bazen gördüklerini rüyalarıyla karıştırırlar. Yarın vapurda ona da bir karanfil veririm.', 'fehimeyi_soyledin'],
      [N, 'Sesi yumuşak. Ama bu cümleden sonra bir an içinde bir şey üşüyor. Yaşlı bir kadının adını, yanlış birine söylediğin duygusu.', 'fehimeyi_soyledin'],
      [N, 'Çiçekçiden bir karanfil alıyorsun. Tek, beyaz. Gazete kâğıdına sardırmıyorsun.', 'karanfil_aldin'],
      [N, 'Nazlı karanfiline bakıyor. Sonra kendi kucağındakilerden birini çekip seninkinin yanına uzatıyor. İki karanfil, bir elde.', 'karanfil_aldin'],
      ['nazli', 'Babam bir kucak getirirdi, ben bir tane. Kaptan hep bir kucak, derdi. Ben hep bir tane derdim. İkisi de doğru.', 'karanfil_aldin'],
      [N, 'Vapura doğru yürüyor. Kalasın başında bir an duruyor, denize bakıyor. Sonra biniyor; Karaköy’e, ya da başka bir yere.'],
      [N, 'Telefonun titriyor. Komiser. “Gelin. Bir şey okuyacağım.”']],
      next: 'h6' },

    // ---------- Emniyet: kalem izi ----------
    h6: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], delil: 'kalem_izi', lines: [
      [N, 'Akşam beş. Kadıköy Emniyeti. Komiserin sesi telefonda bu hafta hiç duymadığın kadar canlıydı.'],
      [N, 'Masada bir fotoğraf. Siyah beyaz, yüksek çözünürlüklü. Bir defter sayfası, yandan ışıkla çekilmiş; sayfanın yüzeyinde gölgeler.'],
      ['komiser', 'Kaptanın seyir defteri. Perşembe gecesinden sonraki sayfa yırtılmıştı; o yırtık sayfanın altındaki sayfa bu.'],
      ['komiser', 'Kaptan bastırarak yazardı. Üstteki sayfaya yazdığı her şey buraya geçmiş. Laboratuvara bir haftalık işi bir günde yaptırdım. Kimseye borçlanmadım deme; borçlandım.'],
      [N, 'Fotoğrafın üstünde, gölgelerin arasından, iri, yuvarlak harfler okunuyor. Komiser parmağıyla izini sürüyor.'],
      [N, '“Perşembe. 23.29. Fırtına. Güvertede bir kadın. Şemsiyesiz. Arka kapıdan çıktı, sürgülü kapıya yürüdü. Girdi.”'],
      [N, '“23.34. Aynı kadın çıktı. Arka kapıya. Islak.”'],
      [N, '“Rıza’nın kızı.”'],
      [N, 'Son satır bir kere yazılmış, sonra üstünden bir daha geçilmiş. Telsiz arızalı satırı gibi. Bastırarak. İki kere.'],
      ['komiser', 'Yirmi üçü yirmi dokuzda Kaptan köşkteydi. Defterine yazıyordu. Bir kadını izliyordu. Bir kadını, bir salona girip çıkarken.'],
      ['komiser', 'Bir adam aynı anda hem köşkte bir defter yazıp hem salonda bir adamın başına vuramaz.'],
      [N, 'Fehime Teyze’nin anlattığı: arka kapı, güverte, altı yedi dakika, ıslak saç. Şimdi bir ölünün kalemiyle, dakika dakika.', 'delil_fehime_tanik'],
      [N, 'Tarık Abi’nin sitesinde bir soru yayımlamıştın: Kaptan yirmi üçü otuzda neredeydi? Cevap bu fotoğrafta.', 'soru_yazdin'],
      [N, 'Kaptan bu sayfayı yırtmıştı. Korkmuştu. Sonra pazar gecesi göğüs cebine koyup bir kalasa çıkmıştı. Rıza’nın kızına bir şans vermek için.'],
      [N, 'Moda sahilinde, bir kadının dört kere katlayıp göğsüne bastırdığı mavi çizgili kâğıt. Şimdi neyin kâğıdı olduğunu biliyorsun.', 'nazli_takip'],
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
      [N, 'Bunu söylerken defterine bir şey yazıyor. Sonra sayfayı çevirip sana gösteriyor: bir liste. Saatler. Deliller. Altında boş bir satır.'],
      ['komiser', 'Bu satır dolunca çağırırım. Doldurun.'],
      [N, 'Listeye bakıyorsun. Zamanlanmış mesaj. Noktalı virgül. İlk cümle. Ve altında, bir boşluk; bir sebep için ayrılmış gibi.']],
      next: 'h7' },

    h6b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser bir an sana bakıyor. Sonra başını sallıyor; yavaşça.'],
      ['komiser', 'Cenaze vapuru. Herkes binecek. Sevim, Bora, Ece, Kemal Usta, Metin. O da.'],
      ['komiser', 'Bir vapurda kimse bir yere kaçamaz. Bunu siz de biliyorsunuz; perşembe gecesi öğrendiniz.'],
      [N, 'Fotoğrafı bir dosyaya koyuyor. Dosyayı çantasına. Çantanın kilidini kapatıyor; iki kere.'],
      ['komiser', 'Bekleriz. Bir gün. Bir vapur. Kaptanın son yolculuğu; ona yakışır.'],
      [N, 'Bunu söylerken sesi kırılmıyor. Ama elini bir an çantanın üstünde tutuyor. Bir tabutun kenarına dokunur gibi.'],
      ['komiser', 'Bir şey daha. Yarın vapurda yanımda durmayın. İnsanlar sizi benimle görünce susuyor. Sizi yalnız görünce konuşuyor.']],
      next: 'h7' },

    h6c: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser saatine bakıyor. Akşam beşi kırk geçiyor. Savcılık kapanmak üzere.'],
      ['komiser', 'Gidiyorum. Kaptanın adını temizletemem belki. Ama savcıya bu fotoğrafı göstermeden uyumam.'],
      [N, 'Paltosunu alıyor. Kapıda duruyor.'],
      ['komiser', 'Bir şey söyleyeyim mi? Siz “Kaptanın adını temizleyin” dediniz. “Katili yakalayın” demediniz.'],
      ['komiser', 'Bu hafta önce ölüleri düşünen ilk gazeteci sizsiniz. Bunu da not ettim.'],
      [N, 'Çıkıyor. Masada fotoğrafın bir kopyası kalıyor. Bilerek mi bıraktı, unuttu mu, sormuyorsun.'],
      [N, 'Fotoğrafı alıp bakıyorsun. Rıza’nın kızı. İki kere yazılmış, bastırılarak. Bir adamın yirmi iki yıl söyleyemediği bir adı ancak kalemiyle bastırarak yazabilmesi.']],
      next: 'h7' },

    // ---------- Gece ----------
    h7: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Moda. Gece on. Pano duvarda. Ortası artık kalabalık: bir kalem izinin fotoğrafı, bir kartpostalın ya da bir e-postanın çıktısı, bir noter kâğıdı.'],
      [N, 'Kaptanın adının yanına yeni bir kâğıt iğneliyorsun: 23.29. Köşk. Bir kadını izliyor.'],
      [N, 'Sonra kırmızı ipi alıp Kaptanın adından ortadaki isme çekiyorsun. Bu sefer ip bir yere bağlanıyor.'],
      [N, 'Elinde olanlar: bir zamanlanmış mesaj, bir noktalı virgül, bir romanın ilk cümlesi. Bir ıslak saç, bir boş lavabo, bir bergamot. Bir peçete.'],
      [N, 'Bir bilek, bir ses, bir kalem izi. Bir yaşlı kadının mandalina kabuğunu dört kere katlayışı.'],
      [N, 'Ve hâlâ bir soru: Neden? Bir ad için mi? Bir vakfı bilmeyen bir kadın, bir babanın ölümünü bilmeyen bir kadın, neden?'],
      [N, 'Telefon titriyor. Ece. Komiserin yanından yeni çıkmış; ifadesini vermiş.', 'ece_tanik'],
      [N, 'Telefon titriyor. Metin. Tersaneden. “Nilüfer Hanım’ın son seferinin tarihi belli oldu” diye yazmış. “Gelecek perşembe. Saat 23.15.”'],
      [N, 'Kapı çalıyor. Bu sefer zile basılıyor; bir kere, uzun. Metin. Bir dahaki sefere basarım zile, demişti.', 'metin_kizdin'],
      [N, 'Gece daha bitmedi. Ama bu gece kimin yanında biteceğine sen karar vereceksin.']],
      ipucu: 'Bu gece yalnız kalırsan yazarsın. Metin’le kalırsan bir şey yumuşar. Ece’yi ararsan yarın vapurda yanında biri olur.',
      choices: [
        { t: 'Metin’e yaz: “Gel.”', to: 'h7a', set: 'metinle_kaldin', guven: { metin: +1 } },
        { t: 'Ece’yi ara: “Yarın vapurda yanımda dur.”', to: 'h7b', set: 'ece_aradin8', guven: { ece: +1 } },
        { t: 'Kimseyi arama. Masaya otur, yaz.', to: 'h7c', set: 'yalniz_yazdin', guven: { komiser: +1 } }] },

    h7a: { set: 'apartman', mood: 'gece', on: ['metin'], lines: [
      [N, 'Yirmi dakika sonra kapı çalıyor. Zile basılıyor; bir kere, kısa.'],
      [N, 'Metin. Tulum yok; bir kazak, bir mont. Elinde bu sefer simit yok. Bir şişe gazoz ve iki bardak.'],
      ['metin', 'Simitten bıkmışsındır diye düşündüm.'],
      [N, 'Balkona çıkıyorsunuz. Battaniyeyi omuzlarınıza alıyorsunuz. Haydarpaşa’nın açığında bir vapur geçiyor; son vapur.'],
      [N, 'Metin vapurun düdüğünü dinliyor. Bir kere, uzun. Sonra bir şey söylemeden elini battaniyenin altında seninkine uzatıyor.'],
      ['metin', 'Gelecek perşembe son sefer. Ben makinede olacağım. Bir kere daha. Sonra sökücü.'],
      ['metin', 'Bin. Lütfen. Salonda otur. Ben aşağıda olacağım ama... bilirim orada olduğunu.'],
      [N, 'Başını omzuna yaslıyorsun. Bu sefer bir merdivende değil; kendi balkonunda.'],
      [N, 'Pano içeride, karanlıkta. Kırmızı ipler, iğneler, saatler. Bu gece onlara bakmıyorsun.'],
      ['metin', 'Bir şey diyeceğim. Sonra gülme.'],
      ['metin', 'Tebeşirle bir vapur çizdim ya basamağa. Kapıcı amca sildi. İyi ki sildi. Kötü çizmiştim.'],
      [N, 'Gülüyorsun. Gülme dedi; gülüyorsun. O da gülüyor. Battaniyenin altında elleriniz sarsılıyor.']],
      next: 'h8' },

    h7b: { set: 'apartman', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece ilk çalışta açıyor. Sesi yorgun ama dik.'],
      ['ece', 'Yanında dururum. Yarın da, gelecek perşembe de. Son seferi duydum; Metin herkese yazmış.'],
      ['ece', 'Bir şey söyleyeyim mi? Bu hafta bir oyuncu olarak değil, bir tanık olarak var olmayı öğrendim. Daha zor. Daha iyi.', 'ece_tanik'],
      ['ece', 'Bir şey söyleyeyim mi? Bu hafta bir sandaldan çıktım. Bir daha girmeyeceğim.', '!ece_tanik'],
      ['ece', 'Nazlı Abla bu akşam bana bir mesaj attı. “Yarın vapurda yanıma otur” dedi. Ben de “Otururum” dedim.'],
      ['ece', 'Yalan söylemedim. Oturacağım. Ama gözüm sende olacak.'],
      [N, 'Telefonu kapatıyorsun. Bir oyuncu bir sahnede iki yere birden bakabilir mi? Ece bakar. Bunu öğrendin bu hafta.'],
      [N, 'Bir dakika sonra Ece’den bir mesaj geliyor. Bir fotoğraf: bir çift siyah, topuksuz ayakkabı, yeni alınmış, kutusunda.'],
      [N, 'Altında tek satır: “Yarın vapurda ses çıkarmadan yürüyeceğim. Ondan öğrendim; ona karşı kullanacağım.”']],
      next: 'h8' },

    h7c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Masaya oturuyorsun. Boş bir sayfa açıyorsun. Bir başlık yazmıyorsun; başlık en son gelir.'],
      [N, 'İlk cümleyi yazıyorsun. Siliyorsun. Bir daha yazıyorsun.'],
      [N, 'Bu gece son vapura yedi yolcu binecek. Kadıköy’e altı kişi inecek.'],
      [N, 'Kendi cümlen. Bir hafta önce yaşadığın gecenin ilk cümlesi. Sonuna bir nokta koyuyorsun. Sonra bakıyorsun.'],
      [N, 'Noktayı siliyorsun. Yerine ne koyacağını bilmiyorsun. Bir süre imleç orada, cümlenin sonunda, yanıp sönüyor.'],
      [N, 'Bitirmeden durdurmak. Bir kadının, bir babanın işareti. Senin cümlende henüz bir yeri yok.'],
      [N, 'Sabaha kadar yazıyorsun. Saatler, kokular, işaretler. Kimsenin adını yazmadan.'],
      [N, 'Bir ara durup balkona çıkıyorsun. Deniz karanlık. Haydarpaşa’nın açığında hiçbir vapur yok; son vapur çoktan geçmiş.'],
      [N, 'İçeri dönüp yazmaya devam ediyorsun. Sayfanın kenarında bir satır, kendi kendine yazdığın bir not: Bir hikâyeyi bitirmek, onu durdurmaktan zordur.']],
      next: 'h8' },

    h8: { set: 'apartman', mood: 'gergin', on: [], son: true, lines: [
      [N, 'Gece yarısını kırk geçiyor. Telefon çalıyor. Ekranda bir ad: Sevim Ulubay.'],
      [N, 'Sevim bu saatte kimseyi aramaz. Otuz iki yıl bir yapımcının karısı olmuş; gece yarısı telefonlarının ne getirdiğini bilir.'],
      ['sevim', 'Uyandırdım mı? Uyandırmadım. Sesin uyanık.'],
      [N, 'Sesi tuhaf. Düz değil. Bir şey onu titretiyor; soğuk değil, başka bir şey.'],
      [N, 'Arkasında bir saat tıkırdıyor. Büyük, eski bir duvar saati; bir köşkün salonunda olması gereken bir saat. Her tıkırtıda Sevim’in nefesi bir an duruyor.'],
      ['sevim', 'Yarın öğleden sonra seninle açacaktık. Bekleyemedim. Bu gece açtım. Yalnız.', 'sevim_oda_evet'],
      ['sevim', 'Komiser yarın gelecekti. Bekleyemedim. Bu gece açtım. Yalnız. Kızar, biliyorum.', 'sevim_oda_komiser'],
      ['sevim', 'Bir hafta bekle demiştin. Bekleyemedim. Bu gece açtım. Yalnız.', 'sevim_oda_hayir'],
      ['sevim', 'Cemal’in odası. Yirmi yıl. Toz. Ödüller. Bir koltuk. Bir masa.'],
      ['sevim', 'Masanın çekmecesinde bir defter. Kahverengi, kalın, deri kaplı. Kapağında kazınmış bir çapa.'],
      [N, 'Elin telefonu sıkıyor. Kahverengi bir defter. Kalası en son inen bir adamın paltosunun altında.'],
      ['sevim', 'Açmadım. Açamadım. Bir başkasının defteri. Bir ölünün. Kapağına dokununca elim yandı sanki; soğuktu ama.'],
      ['sevim', 'Ama defterin altında bir şey daha var.'],
      [N, 'Bir hışırtı. Kâğıt. Bir yığın kâğıt.'],
      ['sevim', 'Zarflar. Yirmi iki tane. Bir lastikle bağlanmış. Her birinin üstünde bir yıl yazıyor. 2004. 2005. 2006.'],
      ['sevim', 'Hepsinin üstünde aynı ad. Büyük harflerle. NAZLI ERK.'],
      ['sevim', 'Hiçbiri gönderilmemiş. Pul bile yok. Bazılarının kenarı sararmış, bazıları dün yazılmış gibi beyaz.'],
      [N, 'Hattın öbür ucunda Sevim bir an susuyor. Sonra bir zarfın lastiğinin kayışı; tık.'],
      ['sevim', 'Sonuncusunun tarihi geçen perşembe. Üstünde bir şey daha yazıyor. Okuyorum.'],
      ['sevim', '“BU AKŞAM VAPURDA YÜZÜNE SÖYLEYECEĞİM”'],
      [N, 'Bu akşam. Perşembe. Yirmi üçü yirmi ikide Cemal Ulubay bir numarayı aradı. Tek harf: N. Güverteden gel, dedi.'],
      [N, 'Ona bir şey söyleyecekti. Yüzüne. Yirmi iki yıl sonra. Söyleyebildi mi?'],
      ['sevim', 'Otuz iki yıl bu evde yaşadım. Bu odanın kapısının önünden her gün geçtim. Yirmi iki mektup. Bir duvarın arkasında.'],
      ['sevim', 'Bana bir kartpostal yazmadı, biliyorsun. Ona yirmi iki mektup yazmış. Göndermemiş. Hangisi daha kötü, bilmiyorum.'],
      ['sevim', 'Gel. Şimdi. Bebek. Bu gece bu odada yalnız kalamam.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Rıza. Kahverengi bir defterin son sayfası, yirmi iki gönderilmemiş mektup ve Karaköy’den Kadıköy’e bir cenaze vapuru.' }
  }
};
