import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 8: "Tansiyon"
// Mekânlar: sokak/gece (ambulans), hastane/gece (acil), hastane/safak, kuzguncuk (gözleme tezgâhı, annesiz), hastane/bahce, kafe, hastane/gece.
// KARAKTERLER: tahsin, nuran, oguz, deniz, hayriye, semih.
// Okunan: ittifak_evet / ittifak_hayir, rusvet_al / rusvet_kayit, baba_bilsin, gece_yakin, konusma_baba.
// Bu bölümün bayrakları:
//   zarf_kullan / zarf_iade              tapu zarfı (kullan: delil zarf)
//   meydan_anne / meydan_sen             babasız kampanyanın yüzü
//   ziyaret_oguz / ziyaret_deniz         hastane bahçesinde
//   cicek_dagit / cicek_iade             Murat’ın ‘geçmiş olsun’ lilyumları (h5’te görünür)
//   tavla_oyna / tavla_ret               kahvehanede Kemal Bey’le oy iddiası
// Ek sahneler (Aralık 2026): Murat’ın aranjmanı (h2m-h2m2), Hayriye’nin sabahlıkla gözleme turu (h2x), Rıza Abi’nin kahvehanesi ve tavla (h3k-h3k2).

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
      next: 'h0b' },

    h0b: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Taksi. Ambulansın ışıklarını izliyor. Taksici direksiyonu iki eliyle tutuyor. Radyo açık. Semih’in rap’i çalıyor. Gerçekten. Bir yerel radyo almış.'],
      [N, 'Taksici radyoyu kısıyor. “Kusura bakma” diyor. “Kızım bu şarkıyı istiyor her gece. Kapını bilen adam. Bilmiyordum o adamın baban olduğunu.”'],
      [N, 'Kırmızı ışık. Ambulans geçiyor. Taksi duruyor. Taksici bekliyor. Bir saniye. Sonra kırmızıda geçiyor. “Ceza gelirse” diyor, “Tahsin amcaya yazarım. Muhtar olunca öder.”'],
      [N, 'Telefonun titriyor. Grup. Hayriye Teyze: “Ambulans Tahsin için mi?” Hamdi: “Evet.” Rıza: “Allah korusun.” Kırk mesaj, bir dakikada. Sonra biri: “Bakkalın ışığı yandı.” Sonra kimse yazmıyor.'],
      [N, 'Hastanenin tabelası. Acil. Taksici kapıyı açıyor senin için. İnerken cebine bir şey sıkıştırıyor. Bir sakız. “Uyanık kal” diyor. “Hastanede gece uzun olur.”']],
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
      next: 'h1y' },

    h1y: { set: 'hastane', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Gece dört. Hastanenin girişi. Güvenlik kulübesinde bir görevli uyukluyor. Cam kapının önünde bir gölge. Bir adam. Elinde bir file. Portakal.'],
      [N, 'Adam içeri girmiyor. Cam kapının önünde duruyor. İçeriye bakıyor. Bekleme salonuna. Annene. Sana. Sonra fileyi güvenliğe uzatıyor.'],
      [N, 'Gölge sokak lambasının altına çıkınca tanıyorsun. Takım elbise yok. Bir hırka. Tespih elinde. Cevdet.'],
      [N, 'Güvenlik görevlisi fileyi getiriyor. “Bir bey bıraktı” diyor. “Tahsin Bey’e. Adını söylemedi.” Filenin arasında bir kâğıt. Kurşun kalem. “Geçmiş olsun. C.”'],
      [N, 'Annen kâğıda bakıyor. Uzun. Sonra fileden bir portakal alıyor. Soymaya başlıyor. Tırnağıyla. Kabuk tek parça çıkıyor. Kırk yıllık hareket.'],
      ['nuran', 'Annesi de portakal getirirdi. Sivas’tan. Hasta olan her komşuya. Portakal kokusu hastalığı kaçırır derdi.'],
      [N, 'Dışarı bakıyorsun. Sokak lambası boş. Cevdet gitmiş. Kaldırımda bir portakal kabuğu. Tek parça.']],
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
      [N, 'Baban gözlerini açıyor. Gülümsüyor. “Postacının çocuğu” diyor. “Zarfı sahibine. Ama fotokopisi bizde. Bu bir postacı hilesi değil. Bu bir postacı adaleti.”', 'zarf_iade'],
      [N, 'Annen kapıda. Bir termos çay. Kaçak. Doktor çay yasakladı. Baban termosa bakıyor. Annen bakıyor. İkisi gülüyor.'],
      ['nuran', 'Kampanya ne olacak Tahsin? Bir hafta kaldı. Sen burada.'],
      ['tahsin', 'Kampanya devam edecek. Ben yokum ama kapı kapı biri gidecek. Defterimle.']],
      next: 'h2c' },

    h2c: { set: 'hastane', mood: 'safak', on: ['tahsin'], tepki: [{ satir: 3, secenekler: [{ t: 'İyi soru baba.', y: 1, ifade: 'gulumse', cevap: 'Ben de merak ediyorum.' }, { t: '(amcaya bak)', y: 0 }, { t: 'Baba, ayıp oluyor!', y: -1, ifade: 'utangac', cevap: 'Ayıp değil, merak.' }] }], lines: [
      [N, 'Yan yatakta biri öksürüyor. Perde aralanıyor. Doksan yaşında bir amca. Beylerbeyi’nden. Seçim kurulunun koridorundaki amca. Yedinci adaylığı.'],
      [N, 'Amca babanı tanıyor. Doğruluyor. Serum hortumu gerildiği kadar. “Postacı!” diyor. “Sen de mi? Tansiyon mu? Ben şeker. Kampanya şekeri. Her kapıda lokum.”'],
      [N, 'Amca bir sır verir gibi eğiliyor. “Rakibim öldü demiştim ya. Yeğeni aday olmuş. Daha genç. Daha kötü. Ben yine kaybedeceğim.” Gülüyor. Keyifli.'],
      ['tahsin', 'Neden aday oluyorsun o zaman abi? Yedi kere.'],
      [N, 'Amca omuz silkiyor. “Kampanya güzel” diyor. “Kapı çalıyorsun, çay içiyorsun, insanlar seni dinliyor. Seçimden sonra kimse dinlemiyor. Kazansan da.”'],
      [N, 'Amca yastığına geri yaslanıyor. “Sana bir akıl vereyim” diyor. “Son hafta herkes kapıya gider. Sen pencereye git. Pencerede bekleyen kadınlar oyu evde dağıtır.”'],
      [N, 'Baban sana bakıyor. Amca gözlerini kapatıyor. Uyuyor. Ya da uyuyor gibi yapıyor. Bir eli havada, bir lokum tutuyor.']],
      next: 'h2m' },

    h2m: { set: 'hastane', on: ['murat', 'nuran'], tepki: [{ satir: 2, secenekler: [{ t: 'Çiçek mi orman mı?', y: 1, ifade: 'kahkaha', cevap: 'İkisi de bizden, ikisi de hediye.' }, { t: '(polenden hapşır)', y: 0 }, { t: 'Çıkın buradan.', y: -1, ifade: 'kizgin', cevap: 'Geçmiş olsun demeye geldim sadece.' }] }], lines: [
      [N, 'Öğleden sonra. Koridorda bir hışırtı. Önce çiçek giriyor, sonra adam. Bir aranjman. Beyaz lilyumlar, altın kurdele. Kurdelede: “Kuzguncuk Yapı · Geçmiş Olsun.”'],
      [N, 'Aranjman kapıdan geçmiyor. Murat Bey bir yandan itiyor, lacivert takımlı adamı öbür yandan çekiyor. Bir lilyum kopuyor. Kapının çerçevesi sarı polene bulanıyor.'],
      ['murat', 'Tahsin Bey! Geçmiş olsun. Duyar duymaz koştum. Yani biri söyledi, ben duydum. Stres kötü. Kampanya stres. Yaşınız da var. Bir düşünün derim.'],
      [N, 'Hemşire geliyor. Aranjmana bakıyor. “Gözlem odasına çiçek yasak” diyor. “Polen. Bir de bu çiçek değil. Bu orman.”'],
      [N, 'Yan yataktaki doksanlık amca hapşırıyor. Bir. İki. Üçüncüde serum askısı sallanıyor. “Rakibimin yeğeni yollamıştır” diyor. “Onlar da hep böyle yapar.”'],
      ['nuran', 'Murat Bey, çiçek için sağ olun. Sizi görünce Tahsin’in tansiyonu iki çıktı. Onun için de sağ olun.'],
      [N, 'Murat Bey gülüyor. Kimse gülmüyor. Lacivert takımlı adam aranjmanın arkasında, yüzü lilyumların arasında kaybolmuş. Çiçeklerin kaderi senin elinde. Ne yapacaksın?']],
      ipucu: 'Altın kurdeleli bir orman, bir hemşire, bir rakip. Çiçeklerle ne yaptığın, mahallenin bu ziyareti nasıl konuşacağını değiştirir.',
      choices: [
        { t: 'Kurdeleyi sök. Çiçekleri bütün kata dağıt.', to: 'h2m2', set: 'cicek_dagit', guven: { oy: +1 } },
        { t: 'Aranjmanı kucakla, arabasına geri taşı.', to: 'h2m2', set: 'cicek_iade', guven: { baba: +1 } }] },

    h2m2: { set: 'hastane', on: ['murat', 'nuran'], lines: [
      [N, 'Kurdeleyi söküyorsun. Altın yazıyı katlayıp cebine koyuyorsun. Lilyumları tek tek dağıtıyorsun. Amcaya bir, hemşireye bir, kantindeki teyzeye bir, güvenlikteki uykulu görevliye bir.', 'cicek_dagit'],
      [N, 'Akşama kadar hastanenin her katında bir lilyum. Kimse kimden geldiğini bilmiyor. Hemşire bir dalı kendi masasına koyuyor. “Polen yasak” diyor. “Benim masam hariç.” Murat Bey eli boş, adı yok, asansöre biniyor.', 'cicek_dagit'],
      [N, 'Aranjmanı kucaklıyorsun. Ağır. Lilyumlar yüzüne giriyor, burnun sarı. Koridor, asansör, lobi. Murat Bey arkanda, “Gerek yok, gerek yok” diyor. Gerek var.', 'cicek_iade'],
      [N, 'Siyah arabanın kaputuna bırakıyorsun. “Kendi bostanınıza dikin” diyorsun. “Bizimkinde yer yok.” Lacivert takımlı adam bir an gülümsüyor. Çabuk siliyor. Araba kaputunda bir ormanla yola çıkıyor.', 'cicek_iade'],
      [N, 'Annen pencereden izliyor. Önlüğünün cebinden bir mendil çıkarıp sana uzatıyor. Burnundaki polen için. “Gözleme sacından daha çok iz bıraktı bu adam” diyor.']],
      next: 'h2x' },

    h2x: { set: 'kuzguncuk_oda', on: ['nuran'], tepki: [{ satir: 1, secenekler: [{ t: 'Ben de açarım!', y: 1, ifade: 'kahkaha', cevap: 'Sen yırtarsın, ben açarım.' }, { t: '(un serp)', y: 0 }, { t: 'Anne, uyu biraz.', y: -1, cevap: 'Uyuyamam. Açarım.' }] }], lines: [
      [N, 'Sabah dört. Eve dönüyorsun. Mutfakta ışık. Annen. Önünde bir dağ hamur. Yüz gözleme. Kimse istemedi.'],
      ['nuran', 'Gerildiğimde hamur açarım biliyorsun. Bu gece çok gerildim.'],
      [N, 'Yanına geçiyorsun. Bir oklava. Hamur. Açıyorsun. Yırtılıyor. Annen yırtığı kapatıyor, bir parmakla. Kırk yıllık hareket.'],
      [N, 'Un her yerde. Saçında, kaşında, telefonunda. Annen gülüyor. “Proje yöneticisi” diyor. “Undan proje.”'],
      [N, 'Saat beş. Elli gözleme. Saat altı. Yüz. Mutfak bir fırın. Pencereden ezan. Annen son gözlemeyi tepsiye koyuyor.'],
      ['nuran', 'Bunları hastaneye götüreceğim. Hemşirelere. Doktora. Düğün ailesine. Babanın oda arkadaşına. Bir gözleme bir hastaneyi iyileştirmez ama bir sabahı iyileştirir.'],
      [N, 'Saat altı buçuk. Kapı çalıyor. Hayriye Teyze, sabahlıkla, bastonla. “Gözleme kokusu uyandırdı” diyor. “Beni koku uyandırır, Bülbül’ü ses.” Bülbül ayağının dibinde, burnu çoktan tepside.'],
      [N, 'Hayriye Teyze bir gözlemeyi katlayıp sabahlığının cebine koyuyor. Bir tane daha. “Tahsin’e değil bunlar” diyor. “Hemşirelere. Hemşireyi tok tutarsan hasta iyi bakılır. Kırk yıllık tecrübe.”']],
      route: [['zarf_kullan', 'h2y'], ['', 'h2z']] },

    h2y: { set: 'avukat_burosu', on: [], lines: [
      [N, 'Sabah dokuz. Üsküdar. Bir hanın üçüncü katı. Kapıda pirinç bir tabela, kararmış: “Av. Şükrü Erdem.” Annenin kırk yıllık gözleme müşterisi. Annen “en dürüstü” dedi. “En yavaşı da.”'],
      [N, 'Büro. Tavana kadar dosya. Bir daktilo, bir bilgisayar, ikisi de kapalı. Masanın üstünde bir kedi, bir dosyanın üstünde uyuyor. Şükrü Bey yetmişlerinde. Hırkalı.'],
      [N, 'Zarfı masaya koyuyorsun. Kâğıdı. Şükrü Bey gözlüğünü takıyor. Okuyor. Bir kere. İki kere. Kedinin altından bir kanun kitabı çekiyor. Kedi uyanmıyor.'],
      [N, 'Şükrü Bey kitabı açıyor. Bir sayfa. Parmağıyla bir satır. “Hazine arazisi” diyor. “Muhtarlık görüşü. Kamu yararı. Bu görüş bir dilekçeyle itiraz edilir. Seçim kuruluna da bildiririz. Usulüyle.”'],
      [N, 'Şükrü Bey dilekçeyi daktiloda yazıyor. Bilgisayar dururken. Tık tık tık. Her harf bir karar. Yirmi dakika. Bir sayfa. İmzalıyor. Mühür. Tak.'],
      [N, 'Şükrü Bey dilekçeyi sana uzatıyor. “Pazartesi savcılığa da gideriz” diyor. “Seçimden sonra. Seçimden önce bağırma. Bağıran haklı olsa da gürültü olur.”'],
      [N, 'Kapıdan çıkarken Şükrü Bey sesleniyor. “Ücret yok. Babanız bana yirmi yıl önce bir mektup getirdi. Oğlumun askerden ilk mektubu. Yağmurdaydı. Kuru getirdi.”']],
      next: 'h3' },

    h2z: { set: 'kuzguncuk', on: ['cevdet'], lines: [
      [N, 'Sabah sekiz. Bakkal. Kepenk yeni kalkmış. Cevdet tezgâhta. Gözleri kızarık. Uyumamış.'],
      [N, 'Zarfı tezgâha koyuyorsun. Kapalı. Üç yıllık. Tapu Müdürlüğü. Alıcı: Muhtar Cevdet Bey. Cevdet zarfa bakıyor. Elini uzatmıyor.'],
      [N, 'Zarfın yanına bir fotokopi koyuyorsun. Açık. Yüzü yukarı. Kendi imzası. Cevdet fotokopiye bakıyor. Sonra sana. Sonra yine zarfa.'],
      ['cevdet', 'Tahsin açmadı mı bunu? Üç yıl? Bende olsa...'],
      [N, 'Cümle bitmiyor. Cevdet zarfı alıyor. Açıyor. Okuyor. Kendi imzasını üç yıl sonra okuyor. Kâğıdı katlıyor. Önlüğünün cebine koyuyor. Annesinin mektuplarını koyduğu cebe.'],
      [N, 'Cevdet tezgâhın arkasındaki takvime bakıyor. Kuzguncuk Yapı. Geleceği Birlikte İnşa Ediyoruz. Takvimi duvardan indirmiyor. Ama yüzünü duvara çeviriyor.'],
      ['cevdet', 'Babana söyle. Zarf teslim alındı. Postacı işini yaptı. Bundan sonrası benim işim.']],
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
      next: 'h3e' },

    h3e: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Gece. Odan. Annen kapıda. Elinde bir kutu. Baklava kutusu. Yatağının altından çıkarmış. Kapağı açık. Baklavalar dokunulmamış. Zarf yerinde.', 'rusvet_al'],
      ['nuran', 'Toz alıyordum. Yatağın altında kırk dilim fıstıklı. Bir de bir zarf. Saydım. Saymamam gerekirdi. Saydım.', 'rusvet_al'],
      [N, 'Annen kutuyu masaya koyuyor. Baban hastanede. Kutuyu orada açıklamak zorunda değilsin. Ama annen bekliyor. Bir şey demeden. Kırk iki yıllık bir bekleyiş.', 'rusvet_al'],
      ['nuran', 'Yarın bunu sahibine götür. Kapalı. Babanın çocuğu bir baklavaya satılmaz. Gözleme bile değil bu.', 'rusvet_al'],
      [N, 'Gece. Odan. Annen kapıda. Elinde bir tabak. İki gözleme. Bir bardak ayran. Yatağın kenarına oturuyor. Kampanya Excel’i ekranda.', '!rusvet_al'],
      [N, 'Annen ekrana bakıyor. Sütunlara. “Kim kime küs” sütunu hâlâ en uzunu. Annen birkaç satırı siliyor. “Bunlar barıştı” diyor. “Hastanede. Portakal kokusunda.”', '!rusvet_al'],
      [N, 'Annen kalkıyor. Kapıda duruyor. “Baban seninle gurur duyuyor” diyor. “Söylemez. Ben söylüyorum. Bir kere söylerim, iki kere söylemem.” Kapı kapanıyor.']],
      next: 'h3c' },

    h3c: { set: 'apartman', on: ['nuran'], lines: [
      [N, 'İki gün. Kapı kapı. Bir apartman. Beş kat. Asansör yok.'],
      [N, 'Birinci kat. Bir teyze. “Tahsin’in eşi! Gel, gel, çay koydum.” Çay. Yirmi dakika.', 'meydan_anne'],
      [N, 'Birinci kat. Bir teyze. “Tahsin’in çocuğu! Defter mi o? Ver bakayım, benim sayfam var mı?” Var. Teyze okuyor. “1994. Köpeği ısırdı. Köpek öldü, Tahsin hâlâ yaşıyor.” Kahkaha.', 'meydan_sen'],
      [N, 'İkinci kat. Bir öğrenci evi. Dört genç. Biri Deniz’in afişini kapıya asmış. Biri babanın. Kavga ediyorlar. Bir gözleme getirdiğin için barışıyorlar.'],
      [N, 'Üçüncü kat. Kimse açmıyor. Bir not bırakıyorsun. Babanın el yazısını taklit ederek. “Kapınızı bilen adam geldi. Siz yoktunuz. Yine gelir.”'],
      [N, 'Dördüncü kat. Bir amca. Cevdet’in akrabası. Kapıyı yüzüne kapatıyor. Sonra açıyor. “Tahsin nasıl?” diyor. “Geçmiş olsun.” Kapatıyor.'],
      [N, 'Beşinci kat. Bir kadın. Kucağında bir bebek. “Muhtar kim olursa olsun” diyor, “bostanda çocuğum oynasın.” Bebek elindeki afişi yiyor.']],
      next: 'h3k' },

    h3k: { set: 'kafe', on: ['semih'], tepki: [{ satir: 4, secenekler: [{ t: 'Başlık efsane Semih.', y: 1, ifade: 'kahkaha', cevap: 'Ben başlıkla doğdum abi.' }, { t: '(pullara bak)', y: 0 }, { t: 'Kapat şu telefonu.', y: -1, cevap: 'Kapatırsam tarih kaybolur.' }] }], lines: [
      [N, 'Akşam. Rıza Abi’nin kahvehanesi. Duvarda bir televizyon, bir takvim, bir tabela: “Siyaset konuşmak yasaktır.” Tabelanın altında altı masa siyaset konuşuyor.'],
      [N, 'Rıza Abi seni görünce tabelayı gösteriyor. Sonra televizyonu açıyor. Babanın kravatının videosu. Rıza Abi sesi sonuna kadar açıyor. “Bu siyaset değil” diyor. “Bu haber.”'],
      [N, 'Köşe masada tavla. Bir yanda Cevdet’çi Kemal Bey, kasketli. Öbür yanda emekli vapurcu Selahattin Amca. Pullar şaklıyor. Zarlardan biri tahtadan fırlıyor, senin ayağının dibine.'],
      [N, 'Kemal Bey zarı elinden alıyor. Gözünün içine bakıyor. “Tahsin’in çocuğu” diyor. “Bir el at benimle. Yenersen oyum Tahsin’e. Yenilirsen herkesin önünde Cevdet’e bir çay ısmarlarsın.”'],
      ['semih', 'Abi çekiyorum. Bu altın. “Oyu tavlada kazandı.” Başlık hazır bile.'],
      [N, 'Bütün kahvehane susuyor. Rıza Abi televizyonu kısıyor. Selahattin Amca kalkıp yerini sana veriyor. Pullar dizili. Kemal Bey zarları avucunda sallıyor. Ne yapacaksın?']],
      ipucu: 'Bir zar, bir oy, bütün kahvehane. Ne yaptığın, mahallenin bu akşamı nasıl anlatacağını belirler.',
      choices: [
        { t: 'Otur. “At bakalım Kemal Bey.”', to: 'h3k2', set: 'tavla_oyna' },
        { t: '“Oy iddiaya girmez. Çaylar benden.”', to: 'h3k2', set: 'tavla_ret', guven: { baba: +1 } }] },

    h3k2: { set: 'kafe', on: ['semih'], lines: [
      [N, 'Zar atıyorsun. Dü beş. Kemal Bey düşeş. Sen yek iki. Kemal Bey yine düşeş. Kahvehane inliyor. Üç elde mars oluyorsun. Rekor süre.', 'tavla_oyna'],
      [N, 'Kemal Bey pulları topluyor. Susuyor. Kasketini düzeltiyor. “Çayı Cevdet’e değil, Tahsin’e ısmarla” diyor. “Mars olup kalkmayan adamın babasına oy verilir.” Semih videoyu atıyor: “Mars oldu, oyu aldı.”', 'tavla_oyna'],
      [N, 'Zarı Kemal Bey’in avucuna bırakıyorsun. “Oy iddiaya girmez” diyorsun. “Babam duysa beni taahhütlü geri yollar.” Rıza Abi tabelayı gösteriyor. Bu sefer gururla.', 'tavla_ret'],
      [N, 'Bütün masalara çay söylüyorsun. Kırk üç çay. Cüzdan inliyor. Kemal Bey bardağı kaldırıyor. “Oyum Cevdet’e” diyor. “Ama bu çayı unutmam.” Selahattin Amca kulağına eğiliyor: “Kemal’in hanımı bizden. Merak etme.”', 'tavla_ret'],
      [N, 'Kapıdan çıkarken Rıza Abi arkandan sesleniyor. “Tahsin’e söyle, otuz yıllık tavla borcu hâlâ duruyor. İyileşsin, gelsin ödesin. Muhtar olsa da affetmem.”']],
      next: 'h3g' },

    h3g: { set: 'sokak', on: ['nuran'], tepki: [{ satir: 4, secenekler: [{ t: 'Sepet sistemi çalışıyor!', y: 1, ifade: 'kahkaha', cevap: 'Kuzguncuk’un interneti bu.' }, { t: '(yukarı el salla)', y: 0 }, { t: 'Bu çok yavaş anne.', y: -1, cevap: 'Yavaş olan kalıcıdır.' }] }], lines: [
      [N, 'Ertesi gün. Doksanlık amcanın aklı. Kapı değil pencere. Arka sokak. Balkonlar dip dibe. Pencerelerde perdeler.'],
      [N, 'Aşağıdan sesleniyorsun. Bir perde aralanıyor. Bir sepet iniyor. İple. Sepette bir not: “Tahsin nasıl?” Notun altına cevap yazıyorsun. Bir gözleme koyuyorsun. Sepet çıkıyor.'],
      [N, 'İkinci pencere. Bir sepet daha. Sonra üçüncü. Beşinci pencereden sepet değil bir kova iniyor. Kovanın içinde bir kek. Karşılık.'],
      [N, 'Annen yanında. Elinde tepsi. Her sepete bir gözleme. Pencereler birbirine sesleniyor. “Senin sepete ne geldi?” “Gözleme!” “Bana da!”'],
      ['nuran', 'Kırk yıl kapı çaldı baban. Bunu hiç düşünmedi. Kadınlar pencerede. Oy pencereden iner.'],
      [N, 'Son pencereden bir sepet iniyor. İçinde bir kâğıt. Oy pusulası gibi katlanmış. Açıyorsun. El yazısı: “Kocam Cevdet’çi. Ben değilim. Kocama söyleme.”']],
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
      next: 'h4c' },

    h4c: { set: 'hastane', mood: 'bahce', on: ['hayriye', 'tahsin'], tepki: [{ satir: 3, secenekler: [{ t: 'Bülbül ziyaretçi!', y: 1, ifade: 'kahkaha', cevap: 'Ziyaretçi değil, refakatçi!' }, { t: '(hemşireyi oyala)', y: 0 }, { t: 'Teyze, kedi yasak!', y: -1, ifade: 'kizgin', cevap: 'Kedi değil, sepet!' }] }], lines: [
      [N, 'Bahçenin kapısında Hayriye Teyze. Bastonu, bir de hasır sepet. Sepetin kapağı kıpırdıyor. Sepetten bir kuyruk sarkıyor.'],
      [N, 'Bir hemşire koşarak geliyor. “Teyzeciğim, hastaneye hayvan giremez!” Hayriye Teyze sepeti arkasına saklıyor. Kuyruk saklanmıyor.'],
      [N, 'Bülbül sepetten fırlıyor. Bankın üstüne. Babanın kucağına. Oturuyor. Mırlıyor. Baban kediyi okşuyor. Hemşire duruyor.'],
      ['hayriye', 'Bu kedi kampanyada çalıştı. Kamera taktı, gece nöbet tuttu. Ziyarete gelmek hakkı.'],
      [N, 'Hemşire babanın tansiyon cihazına bakıyor. Kedi kucakta, tansiyon düşmüş. On üç. Hemşire bir şey diyemiyor. Defterine not alıyor. “Kedi: olumlu.”'],
      [N, 'Oğuz ve Deniz aynı anda gülüyor. Sonra birbirlerine bakıp susuyorlar. Bülbül ikisine de bakıyor. Sonra sana. Kediler de anlar.']],
      next: 'h5' },

    h5: { set: 'hastane', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Gece. Taburcu kâğıdı imzalanmış. Yarın sabah. Seçime dört gün.'],
      [N, 'Baban yatağında oturuyor. Kravatı komodinin üstünde. Semih getirmiş. Kravatın fotoğrafı yüz bin kere paylaşılmış.'],
      [N, 'Kravatın yanında bir lilyum, bir su bardağının içinde. Kurdelesi yok. Baban ona bakıyor. “Kimin bu?” “Hastanenin” diyorsun. Baban gülüyor. Tansiyonu gülmüyor, iyi ki.', 'cicek_dagit'],
      [N, 'Semih’ten bir mesaj: “Abi kaputunda lilyumlarla giden siyah araba. Biri çekmiş. Yüz bin izlenme. Murat’ın adı geçmiyor. Herkes biliyor.”', 'cicek_iade'],
      ['tahsin', 'Doktor “stres yok” dedi. Nuran “eve” dedi. Sen ne diyorsun?'],
      [N, 'Annen pencerenin önünde. Otoparka bakıyor. Bir şey söylemiyor. Ama elinde babanın defteri. Lastikli.'],
      ['nuran', 'Tahsin. Ben bir şey söyleyeceğim. Kırk iki yıl sen konuştun. Bu sefer ben. Devam et. Ama yavaş. Bir kapı bir gün. Ben yanındayım. Sacımla.'],
      [N, 'Baban kravatı alıyor. 1994. Genişliği bir karış. Boynuna koyuyor. Bağlamıyor. Sadece koyuyor.'],
      [N, 'Baban dilekçenin fotoğrafına bakıyor. Şükrü Bey’in daktilosu. Mühür. “Usulüyle” diyor. Gözlerini kapatıyor. Bir mektubu teslim etmiş gibi.', 'zarf_kullan'],
      [N, 'Baban zarfın fotokopisine bakıyor. “Teslim aldı mı?” diye soruyor. Aldı diyorsun. Baban başını yastığa koyuyor. “Otuz sekiz yıl, bir zarf eksik” diyor. “Şimdi tamam.”', 'zarf_iade'],
      [N, 'Telefonun titriyor. Bir haber bildirimi. “Kuzguncuk muhtar adayı Cevdet Sarıkaya seçim gecesi için gazino kiraladı: ‘Zafer kutlaması.’”'],
      [N, 'Zafer kutlaması. Dört gün önceden.']],
      gelecek: 'Yasak başladı: seçimden önceki son gece, propaganda yasağı, bir gazinoda erken bir zafer kutlaması ve elinde mahallenin bütün sırları olan bir telefon.' }
  }
};
