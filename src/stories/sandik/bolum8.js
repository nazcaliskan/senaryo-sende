import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 8: "Tansiyon"
// Mekânlar: sokak/gece (ambulans), hastane/gece (acil), hastane/safak, kuzguncuk (gözleme tezgâhı, annesiz), hastane/bahce, kafe, hastane/gece.
// KARAKTERLER: tahsin, nuran, oguz, deniz, hayriye, semih.
// Okunan: ittifak_evet / ittifak_hayir, rusvet_al / rusvet_kayit, baba_bilsin, gece_yakin, konusma_baba.
// Bu bölümün bayrakları:
//   zarf_kullan / zarf_iade              tapu zarfı (kullan: delil zarf)
//   meydan_anne / meydan_sen             babasız kampanyanın yüzü
//   ziyaret_oguz / ziyaret_deniz         hastane bahçesinde

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 8 · Tansiyon', on: ['nuran'], lines: [
      [N, 'Gece. Ambulansın ışıkları ahşap evlerin üstünde dönüyor. Mavi, kırmızı, mavi.'],
      [N, 'Pencereler açılıyor. Hayriye Teyze. Kahveci Rıza Abi. Fırıncı Hamdi pijamasıyla. Bütün sokak.'],
      [N, 'Sedyede baban. Gözleri açık. Bir maske. Eli annenin elinde.'],
      [N, 'Sokağın başında bakkal. Kepenk kapalı. Ama üst katın kartonlu penceresinden bir ışık sızıyor. Bir perde kıpırdıyor.'],
      [N, 'Ambulans kalkıyor. Annen içeride. Sen arkadan, bir taksiyle. Taksici seni tanıyor. “Tahsin amca mı?” diyor. Para almıyor.']],
      next: 'h1' },

    h1: { set: 'hastane', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Acil servis. Floresan. Plastik sandalyeler. Bir otomat, boş. Saat iki.'],
      [N, 'Doktor çıkıyor. Genç, yorgun. “Tansiyon” diyor. “Yirmi iki. Bir de kalp biraz yorulmuş. İnme yok. Şanslı. Gözlem. Bir hafta dinlenme. Stres yok.”'],
      ['nuran', 'Stres yok. Bir seçim kampanyasının ortasında. Stres yok.'],
      [N, 'Annen sandalyeye çöküyor. Kırk iki yıllık evlilik. Elleri dizlerinde. Önlüğü hâlâ üstünde. Unlu.'],
      ['nuran', 'Benim suçum. Zarfı ben açtım. Ya da ben ısrar ettim. Otuz sekiz yıl bir zarf açmayan adama zarf açtırdım.'],
      [N, 'Otomatın önüne gidiyorsun. Boş. Bozuk paran var. Otomat yine de bir şey düşürmüyor. Bir tekme. Bir paket bisküvi düşüyor. Annene uzatıyorsun. Annen bisküviye bakıyor. Sonra gülüyor. Ağlarken.']],
      next: 'h1x' },

    h1x: { set: 'hastane', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Gece üç. Acil servisin koridoru. Yanınızda bir düğün. Gerçekten. Gelinlikli bir kadın sedyede. Bileği burkulmuş. Halay çekerken.'],
      [N, 'Gelinin akrabaları koridoru doldurmuş. Takım elbiseler, pullu elbiseler, bir davul. Davulcu davulunu kucağında tutuyor, çalmıyor. Hemşire bakıyor.'],
      [N, 'Damadın annesi annene bir lokum uzatıyor. “Düğün lokumu” diyor. “Hastanede de düğün düğündür.” Annen alıyor. Yiyor. İlk defa gece boyunca bir şey yiyor.'],
      ['nuran', 'Kırk iki yıl önce bizim düğünde de biri bayıldı. Babanın annesi. Gelinliğimin eteğine bastı, düştü. Tahsin onu taşıdı, hastaneye. Düğün gecesi hastanedeydik. Böyle bir koridorda.'],
      [N, 'Gelinin annesi duyuyor. Gülüyor. “Hayırlı bir başlangıç” diyor. “Hastanede başlayan evlilik uzun sürer.”'],
      [N, 'Doktor çıkıyor. Gelinin bileği sarılmış. Gelin topallayarak çıkıyor. Akrabalar alkışlıyor. Davulcu bir kere vuruyor. Hemşire bakıyor. Davulcu duruyor. Düğün koridordan çıkıyor. Annen arkalarından bakıyor. Gülümsüyor.']],
      next: 'h2' },

    h2: { set: 'hastane', mood: 'safak', on: ['tahsin'], lines: [
      [N, 'Sabah. Gözlem odası. Baban yatakta. Bir serum. Pencereden Boğaz görünmüyor, bir otopark görünüyor.'],
      ['tahsin', 'Otopark. Kırk sekiz daire, otopark. Hep otopark.'],
      [N, 'Baban gülüyor. Zayıf. Sonra ciddileşiyor. Komodinin üstünde o kâğıt. Tapu bildirimi. Annen getirmiş, nedense.'],
      ['tahsin', 'Üç yıl önce bu zarfı bakkala götürdüm. Cevdet yoktu. Kapı kilitliydi. “Yarın getiririm” dedim. Unuttum. Sonra emekli oldum. Defterde kaldı.'],
      ['tahsin', 'Eğer o gün kapı açık olsaydı... Cevdet zarfı alırdı. Kimse görmezdi. Bostan çoktan giderdi.'],
      [N, 'Baban kâğıda bakıyor. Sonra sana.'],
      ['tahsin', 'Bir postacı bir zarfı sahibine vermezse suç işler. Bu zarf Cevdet’in. Ama içindeki mahallenin. Hangisi doğru, bilmiyorum. Sen karar ver. Ben yoruldum.']],
      ipucu: 'Bir zarf iki kişiye ait: adresindeki adama ve içindeki mahalleye. Hangisine teslim ettiğin, babanın vicdanını ve bostanın kaderini belirler.',
      choices: [
        { t: '“Bunu seçim kuruluna götürüyorum. Bir avukatla. Usulüyle.”', to: 'h2b', set: 'zarf_kullan', delil: 'zarf', guven: { oy: +1 } },
        { t: '“Zarfı Cevdet’e teslim edeceğim. Kapalı. Bir fotokopisiyle.”', to: 'h2b', set: 'zarf_iade', guven: { baba: +2 } }] },

    h2b: { set: 'hastane', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban başını sallıyor. Gözlerini kapatıyor. “Usulüyle” diyor. “Otuz sekiz yıl usulle yaşadım. Bari usulle kazanalım. Ya da kaybedelim.”', 'zarf_kullan'],
      [N, 'Baban gözlerini açıyor. Gülümsüyor. “Postacının oğlu/kızı” diyor. “Zarfı sahibine. Ama fotokopisi bizde. Bu bir postacı hilesi değil. Bu bir postacı adaleti.”', 'zarf_iade'],
      [N, 'Annen kapıda. Bir termos çay. Kaçak. Doktor çay yasakladı. Baban termosa bakıyor. Annen bakıyor. İkisi gülüyor.'],
      ['nuran', 'Kampanya ne olacak Tahsin? Bir hafta kaldı. Sen burada.'],
      ['tahsin', 'Kampanya devam edecek. Ben yokum ama kapı kapı biri gidecek. Defterimle.']],
      next: 'h2x' },

    h2x: { set: 'kuzguncuk_oda', on: ['nuran'], tepki: [{ satir: 1, secenekler: [{ t: 'Ben de açarım!', y: 1, ifade: 'kahkaha', cevap: 'Sen yırtarsın, ben açarım.' }, { t: '(un serp)', y: 0 }, { t: 'Anne, uyu biraz.', y: -1, cevap: 'Uyuyamam. Açarım.' }] }], lines: [
      [N, 'Sabah dört. Eve dönüyorsun. Mutfakta ışık. Annen. Önünde bir dağ hamur. Yüz gözleme. Kimse istemedi.'],
      ['nuran', 'Gerildiğimde hamur açarım biliyorsun. Bu gece çok gerildim.'],
      [N, 'Yanına geçiyorsun. Bir oklava. Hamur. Açıyorsun. Yırtılıyor. Annen yırtığı kapatıyor, bir parmakla. Kırk yıllık hareket.'],
      [N, 'Un her yerde. Saçında, kaşında, telefonunda. Annen gülüyor. “Proje yöneticisi” diyor. “Undan proje.”'],
      [N, 'Saat beş. Elli gözleme. Saat altı. Yüz. Mutfak bir fırın. Pencereden ezan. Annen son gözlemeyi tepsiye koyuyor.'],
      ['nuran', 'Bunları hastaneye götüreceğim. Hemşirelere. Doktora. Düğün ailesine. Babanın oda arkadaşına. Bir gözleme bir hastaneyi iyileştirmez ama bir sabahı iyileştirir.']],
      next: 'h3' },

    h3: { set: 'kuzguncuk', on: ['nuran', 'semih', 'hayriye'], lines: [
      [N, 'Öğlen. İskelenin önü. Gözleme tezgâhı. Ama kimse açmıyor. Sac soğuk. Annen hastanede.'],
      [N, 'Semih tezgâhın yanında. Telefonu elinde. Yorumlar: “Tahsin amcaya geçmiş olsun”, “Cevdet’in işi bu stres”, “seçim ertelensin”.'],
      [N, 'Hayriye Teyze bastonuyla geliyor. Tezgâhın arkasına geçiyor. Sacı yakıyor. Hamur açmaya başlıyor. Yetmiş beş yaşında.'],
      ['hayriye', 'Nuran’ın tarifi. Kırk yıldır izliyorum. Yapamam belki. Ama sac soğuk durmasın.'],
      [N, 'Kuyruk oluşuyor. Vapur bekleyenler. Hayriye Teyze’nin gözlemesi Nuran’ınki gibi değil. Kalın, yamuk. Ama herkes alıyor.'],
      [N, 'Semih sana dönüyor. “Abi” diyor. “Bu hafta kampanyanın yüzü kim olacak? Tahsin amca yok. Biri lazım. Videolar, kapılar, son miting.”']],
      ipucu: 'Bir kampanyanın son haftası bir yüz ister. Kimin yüzü olacağı, babanın yokluğunda mahallenin kime güveneceğini belirler.',
      choices: [
        { t: '“Annem. Kırk yıl gözleme sattı. Mahalle ona güvenir.”', to: 'h3b', set: 'meydan_anne', guven: { anne: +2, oy: +1 } },
        { t: '“Ben. Defteri alırım. Kapı kapı.”', to: 'h3b', set: 'meydan_sen', guven: { baba: +1, oy: +1 } }] },

    h3b: { set: 'kuzguncuk', on: ['nuran', 'semih'], lines: [
      [N, 'Akşam annen hastaneden dönüyor. Semih ona söylüyor. Annen bir süre bir şey demiyor. Sonra önlüğünü bağlıyor. Sacın başına geçiyor. Bir gözleme. Sonra kameraya dönüyor. “Ben Nuran” diyor. “Kocam hastanede. Oyunu ona verin. Gözlemesi benden.” Video bir gecede yarım milyon.', 'meydan_anne'],
      [N, 'Babanın defterini alıyorsun. Lastikli. Ağır. İlk sayfa: “1986. Kuzguncuk. Sokak sokak.” Kapı kapı. İlk kapı: fırıncı Hamdi. “Tahsin’in çocuğu” diyor. “Gel. Defter mi? Babanın defteri mi? Ver bakayım.” Kendi sayfasını buluyor. Ağlıyor.', 'meydan_sen'],
      [N, 'Gece. Semih bir video daha atıyor. Boş bir hastane sandalyesi, yanında 1994’ün kravatı. Başlık: “Tahsin amcanın kravatı kampanyada.”']],
      next: 'h3c' },

    h3c: { set: 'apartman', on: ['nuran'], lines: [
      [N, 'İki gün. Kapı kapı. Bir apartman. Beş kat. Asansör yok.'],
      [N, 'Birinci kat. Bir teyze. “Tahsin’in eşi! Gel, gel, çay koydum.” Çay. Yirmi dakika.', 'meydan_anne'],
      [N, 'Birinci kat. Bir teyze. “Tahsin’in çocuğu! Defter mi o? Ver bakayım, benim sayfam var mı?” Var. Teyze okuyor. “1994. Köpeği ısırdı. Köpek öldü, Tahsin hâlâ yaşıyor.” Kahkaha.', 'meydan_sen'],
      [N, 'İkinci kat. Bir öğrenci evi. Dört genç. Biri Deniz’in afişini kapıya asmış. Biri babanın. Kavga ediyorlar. Bir gözleme getirdiğin için barışıyorlar.'],
      [N, 'Üçüncü kat. Kimse açmıyor. Bir not bırakıyorsun. Babanın el yazısını taklit ederek. “Kapınızı bilen adam geldi. Siz yoktunuz. Yine gelir.”'],
      [N, 'Dördüncü kat. Bir amca. Cevdet’in akrabası. Kapıyı yüzüne kapatıyor. Sonra açıyor. “Tahsin nasıl?” diyor. “Geçmiş olsun.” Kapatıyor.'],
      [N, 'Beşinci kat. Bir kadın. Kucağında bir bebek. “Muhtar kim olursa olsun” diyor, “bostanda çocuğum oynasın.” Bebek elindeki afişi yiyor.']],
      next: 'h4' },

    h4: { set: 'hastane', mood: 'bahce', on: ['oguz', 'deniz'], lines: [
      [N, 'İki gün sonra. Hastanenin bahçesi. Bir bank. Baban tekerlekli sandalyede, güneşte. Doktor “on dakika” dedi.'],
      [N, 'Bahçenin kapısından iki kişi giriyor. Aynı anda. Farklı yönlerden.'],
      [N, 'Biri Oğuz. Elinde bir sepet. İncir. Bostandan. Erken olmuş, küçük ama tatlı.'],
      [N, 'Biri Deniz. Elinde bir kutu. Bir laptop. Babana bir video izletecek: gençlerin desteği, yüzlerce mesaj.'],
      [N, 'İkisi birbirini görüyor. Bir an duruyorlar. Sonra ikisi de babana doğru yürüyor. Bankın iki ucuna oturuyorlar.'],
      ['tahsin', 'Bir incir, bir bilgisayar. Hangisini önce açayım?']],
      ipucu: 'İki ziyaretçi, bir bank. Kime yer açtığın, kime ilk teşekkür ettiğin bir şey söyler.',
      choices: [
        { t: 'Oğuz’un sepetinden bir incir al, babana uzat. Oğuz’un yanına otur.', to: 'h4b', set: 'ziyaret_oguz', guven: { oguz: +2 } },
        { t: 'Deniz’in laptopunu aç. Babana videoları göster. Deniz’in yanında dur.', to: 'h4b', set: 'ziyaret_deniz', guven: { deniz: +2 } }] },

    h4b: { set: 'hastane', mood: 'bahce', on: ['oguz', 'deniz', 'tahsin'], lines: [
      [N, 'Baban inciri yiyor. Gözlerini kapatıyor. “Yorgo’nun inciri” diyor. “Erken olmuş. İncir de bekleyemedi.” Oğuz gülümsüyor. Sana bakıyor. Bir şey diyor, sessizce: “Teşekkür ederim.”', 'ziyaret_oguz'],
      [N, 'Baban videoları izliyor. Yüzlerce genç. “Tahsin amca dayan.” “Kapımızı çal.” Bir kız bir şarkı söylemiş. Baban ağlıyor. Deniz omzuna dokunuyor. Sana bakıyor. Bir şey diyor, sessizce: “Teşekkür ederim.”', 'ziyaret_deniz'],
      [N, 'Oğuz ve Deniz bankın iki ucunda. Ortada baban. Bir incir, bir laptop, bir tekerlekli sandalye.'],
      ['deniz', 'Oğuz. Bostanın tabelasını gördüm. 1904. Çok güzel.'],
      ['oguz', 'Senin kafenin menüsünü gördüm. İncirli latte. Benim incirimden mi?'],
      [N, 'Kısa bir sessizlik. Sonra Deniz kahkahayı basıyor. Oğuz da. Baban ikisine bakıyor. Sonra sana. Kaşlarını kaldırıyor. Bir baba bakışı. Her şeyi anlamış bir bakış.']],
      next: 'h5' },

    h5: { set: 'hastane', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Gece. Taburcu kâğıdı imzalanmış. Yarın sabah. Seçime dört gün.'],
      [N, 'Baban yatağında oturuyor. Kravatı komodinin üstünde. Semih getirmiş. Kravatın fotoğrafı yüz bin kere paylaşılmış.'],
      ['tahsin', 'Doktor “stres yok” dedi. Nuran “eve” dedi. Sen ne diyorsun?'],
      [N, 'Annen pencerenin önünde. Otoparka bakıyor. Bir şey söylemiyor. Ama elinde babanın defteri. Lastikli.'],
      ['nuran', 'Tahsin. Ben bir şey söyleyeceğim. Kırk iki yıl sen konuştun. Bu sefer ben. Devam et. Ama yavaş. Bir kapı bir gün. Ben yanındayım. Sacımla.'],
      [N, 'Baban kravatı alıyor. 1994. Genişliği bir karış. Boynuna koyuyor. Bağlamıyor. Sadece koyuyor.'],
      [N, 'Telefonun titriyor. Bir haber bildirimi. “Kuzguncuk muhtar adayı Cevdet Sarıkaya seçim gecesi için gazino kiraladı: ‘Zafer kutlaması.’”'],
      [N, 'Zafer kutlaması. Dört gün önceden.']],
      gelecek: 'Yasak başladı: seçimden önceki son gece, propaganda yasağı, bir gazinoda erken bir zafer kutlaması ve elinde mahallenin bütün sırları olan bir telefon.' }
  }
};
