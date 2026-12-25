import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 8: "Tansiyon"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Ambulans, acil serviste bir düğün, kapıda portakallı Cevdet, babanın zarfı, Murat'ın lilyumları, Levent'ten gelen telefon, annenin kapı kapı turu, hastane bahçesinde Oğuz ve Deniz.
// Büyük kararlar: k8_zarf_avukat / k8_zarf_iade (h2), k8_is_git / k8_is_birak (h3).
// Sonraki bölümlerin okuduğu küçük bayraklar: hukuk (k8_zarf_avukat), portakal_iceri, ziyaret_oguz / ziyaret_deniz, cicek_dagit / cicek_iade.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 's8_tansiyon', ad: 'Son hafta', alt: 'Baban hastanede. Kampanya bir hafta onsuz yürüyecek. Kim yürütecek?',
      adimlar: [{ id: 'gece', ad: 'Acil serviste annenin yanında kal' }, { id: 'rota', ad: 'Babanın kapı listesini sırala' }, { id: 'zarf', ad: 'Zarfa bir karar ver' }, { id: 'oguz', ad: 'Oğuz’un gece nöbetine cevap ver' }], gerek: 3,
      odul: { guven: { anne: +1 }, not: 'Annen bir hafta boyunca seksen iki kapı çaldı. Seksen birinde içeri çağrıldı.' } }],
  onceki: [
    ['Murat’ın baklava kutusunu geri ittin.', 'k7_rusvet_red'],
    ['Murat’ın teklifini telefonuna kaydettin.', 'k7_rusvet_kayit'],
    ['Murat’ın baklava kutusunu, altındaki zarfla birlikte aldın.', 'k7_rusvet_al'],
    ['Deniz’in ittifak teklifini kabul ettin.', 'k7_ittifak_evet'],
    ['Deniz’in ittifak teklifini geri çevirdin; üç aday sandığa kadar gidecek.', 'k7_ittifak_hayir'],
    ['Gece yarısı annen aradı: babanı ambulansla götürüyorlar.']],
  nodes: {
    g8soguk: { set: 'hastane', soguk: true, lines: [
      [N, 'Bir hastane koridorunda plastik bir sandalyenin üstünde 1994’ten kalma, bir karış genişliğinde bir kravat duruyor.'],
      [N, 'Sandalyenin yanındaki telefonun ekranında on dört cevapsız arama var. Hepsi Levent’ten.'],
      [N, 'Kampanyanın son haftası. Bir sandalye boş kalacak; hangisi olacağı henüz belli değil.'],
      [N, 'O koridora gelmeden önce ahşap evlerin üstünde mavi ve kırmızı bir ışık dönmeye başlıyor.']],
      next: 'h0' },

    h0: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 8 · Tansiyon', on: ['nuran'], lines: [
      [N, 'Bostandan koşarak geliyorsun. Ambulansın ışıkları ahşap evlerin üstünde dönüyor; pencereler birer birer açılıyor.'],
      [N, 'Hayriye Teyze, Rıza Abi, fırıncı Hamdi pencerelerden bakıyor. Kimse bir şey demiyor; mahalle ilk kez bu kadar sessiz.'],
      [N, 'Sedyede baban var, yüzü gri. Yine de elini kaldırıp pencerelere el sallıyor.'],
      ['nuran', 'Bulaşık yıkıyordu. Birden tabağı bıraktı, “Nuran, kalbim” dedi. Kırk iki yıldır bunu hiç söylemedi.'],
      [N, 'Annen geceliğinin üstüne bir palto almış, ayağında terlik. Ambulansta bir kişilik yer var.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Anne, geçecek.', y: 1, cevap: 'Geçecek. Geçmek zorunda.' }, { t: '(sarıl)', y: 1 }] }],
      ipucu: 'Ambulansta kim babanın yanında olacak?',
      choices: [
        { t: 'Anneni ambulansa bindir. Sen arkadan taksiyle gel.', to: 'h0b', set: 'ambulans_anne', guven: { anne: +1 } },
        { t: 'Ambulansa sen bin. “Anne, sen Semih’le gel.”', to: 'h0c', set: 'ambulans_sen', guven: { baba: +1 } }] },

    h0b: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Taksi ambulansın ışıklarını takip ediyor. Taksici direksiyonu iki eliyle tutmuş; radyoda Semih’in rap’i çalıyor, yerel bir radyo almış.'],
      [N, 'Taksici dikiz aynasından bakıyor. “Tahsin amca mı?” diyor. “Benim askerlik mektubumu o getirmişti. Annem kapıda ağlamıştı.”'],
      [N, 'Hastanenin önünde taksici parayı almıyor. “Geçmiş olsun” diyor ve radyonun sesini kısıyor.']],
      next: 'h1' },

    h0c: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Ambulansın içinde baban oksijen maskesinin altından bir şey söylemeye çalışıyor. Eğiliyorsun.'],
      [N, '“Kravat” diyor. “Kravatımı al.” Kravat cebinde; çıkarırken annen telefonda Semih’le konuşuyor.'],
      [N, 'Sedyenin tekerlekleri hastanenin rampasında takırdarken babanın eli elini buluyor ve bırakmıyor.'],
      [N, 'Ambulansın arka camından mahallenin ışıkları uzaklaşıyor. Hayriye Teyze’nin penceresi en son kararıyor.']],
      next: 'h1' },

    h1: { set: 'hastane', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Acil serviste floresan ışıklar, plastik sandalyeler ve boş bir otomat var. Saat iki.'],
      [N, 'Genç, yorgun bir doktor dışarı çıkıyor. “Tansiyon yirmi iki” diyor. “Kalp ritmi de bozuk. Bir hafta gözlem, sonra tam dinlenme. Kampanya yok.”'],
      ['nuran', 'Doktor bey, bir haftaya seçim var. Ben size gözleme getiririm, her gün. Kısaltın.'],
      [N, 'Doktor gülümsüyor ama başını iki yana sallıyor. Annen gözlerini sana çeviriyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne!', y: 0, cevap: 'Ne var? Rüşvet değil, gözleme.' }, { t: '(gülümse)', y: 1 }] }],
      ipucu: 'Doktorun cevabı aynı kalacak. Senin nerede durduğun değişecek.',
      choices: [
        { t: 'Doktorun yanına git: “Ne kadar ciddi? Bana doğrusunu söyleyin.”', to: 'h1b', set: 'doktor_sor', guven: { baba: +1 } },
        { t: 'Annenin yanına otur, elini tut.', to: 'h1b', set: 'anne_tut', guven: { anne: +1 }, adim: 's8_tansiyon.gece' }] },

    h1b: { set: 'hastane', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Doktor sesini alçaltıyor. “Ciddi ama yönetilebilir” diyor. “Heyecan, stres, megafon olmayacak. Yoksa bir dahaki sefer bu kadar şanslı olmaz.”', 'doktor_sor'],
      [N, 'Annenin eli soğuk ve titriyor. Bir süre konuşmuyor, sonra başını omzuna yaslıyor.', 'anne_tut'],
      [N, 'Koridorun ucundan davul sesi geliyor. Gerçekten davul.']],
      next: 'h1x' },

    h1x: { set: 'hastane', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Gece üçte acil servisin koridoruna gelinlikli bir kadın sedyeyle getiriliyor. Halay çekerken bileğini burkmuş.'],
      [N, 'Arkasından akrabaları geliyor; biri davulu bırakmamış. Hemşire bağırıyor, davul susuyor, sonra yine başlıyor.'],
      [N, 'Gelinin teyzesi anneni görüyor. “Gözlemeci teyze!” diye bağırıyor. “İskeledeki! Oğlum size oy verecek!”'],
      ['nuran', 'Bana değil kızım, kocama. Kocam içeride. Davulu biraz kısın, uyusun.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Haha, anne!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, kalbi var adamın.' }, { t: '(sus)', y: 0 }] }],
      next: 'h1y' },

    h1y: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Sabaha karşı dörtte hastanenin girişine hava almaya çıkıyorsun. Cam kapının önünde elinde bir file portakal tutan bir adam duruyor.'],
      [N, 'Cevdet. Tespihsiz, ceketsiz. Seni görünce bir adım geri çekiliyor, sonra durup fileyi uzatıyor.'],
      [N, '“Tahsin’e” diyor. “Benden olduğunu söyleme. Söylersen yemez.”'],
      [N, '“Babam da bir gece böyle getirilmişti” diyor, sesi alçalıyor. “Sabah olmadan gitti. Baban kapıya bir mektup bırakmıştı, okuyamadı.”', 'cevdet>=4']],
      ipucu: 'Cevdet içeri girmek istemiyor. Ya da girmek istediğini söylemiyor.',
      choices: [
        { t: 'Fileyi al: “Söylemem muhtarım. Sağ olun.”', to: 'h1z', set: 'portakal_al', guven: { cevdet: +1 } },
        { t: '“Kendiniz verin. Oda yüz on iki. Uyuyor, bir şey demez.”', to: 'h1z', set: 'portakal_iceri', guven: { cevdet: +1, baba: +1 } }] },

    h1z: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Cevdet başını sallayıp karanlığa yürüyor. Bir file portakalla girişte kalıyorsun.', 'portakal_al'],
      [N, 'Cevdet bir an duraksıyor, sonra cam kapıdan giriyor. Yüz on ikinin önünde durup kapı aralığından içeri bakıyor.', 'portakal_iceri'],
      [N, 'Fileyi babanın komodinine bırakıp sandalyeye oturuyor. On dakika öyle oturuyor; baban uyuyor, Cevdet tespihsiz ellerine bakıyor.', 'portakal_iceri'],
      [N, 'Şafak sökerken gökyüzü hastanenin otoparkının üstünde griden pembeye dönüyor.']],
      next: 'h2' },

    h2: { set: 'hastane', mood: 'safak', on: ['tahsin'], soru: 'Zarfı ne yapacaksın?', lines: [
      [N, 'Sabah gözlem odasında baban yatakta, kolunda serum. Pencereden Boğaz görünmüyor; bir otopark görünüyor.'],
      ['tahsin', 'Otopark. Kırk sekiz daire, otopark. Hep otopark.'],
      ['tahsin', 'Üç yıl önce Cevdet bir zarf verdi, postaya ver diye. Muhtarlıktan Tapu’ya. Kapıda telefonda konuşuyordu: “Kaşeyi bastım, bostan sizin.” Göndermedim.', 'k5_baba_bilmesin'],
      ['tahsin', 'O zarf bende üç yıl yaşadı. Ben bir hafta burada yatacağım. Zarf beklemez.'],
      [N, 'Zarf gömleğinin iç cebinde. Köşesi göğsüne batıyor.', 'zarf_sende'],
      [N, 'Zarf babanın teslim defterinin arasında, komodinin üstünde.', 'zarf_babada']],
      ipucu: 'Zarfı bir avukata götürmek bir davayı başlatır. Sahibine götürmek bir hesabı.',
      choices: [
        { t: '“Bunu Şükrü Bey’e götürüyorum. Usulüyle. Savcılığa.”', to: 'h2a', set: ['k8_zarf_avukat', 'hukuk'], delil: 'zarf', adim: 's8_tansiyon.zarf',
          buyuk: 'Tapu zarfını kapalı hâliyle bir avukata götürdün.' },
        { t: '“Zarfı Cevdet’e teslim edeceğim. Kapalı. Senin adına.”', to: 'h2a', set: 'k8_zarf_iade', guven: { baba: +2, cevdet: +2 }, adim: 's8_tansiyon.zarf',
          buyuk: 'Babanın üç yıl teslim etmediği zarfı Cevdet’e kendi elinle teslim etmeye karar verdin.' }] },

    h2a: { set: 'hastane', mood: 'safak', on: ['tahsin'], lines: [
      ['tahsin', 'Usulüyle. Postacı da usulü sever. Şükrü Erdem iyi adamdır, annenin kırk yıllık müşterisi.', 'k8_zarf_avukat'],
      ['tahsin', 'Zarf kapalı kalsın ama. Açan avukat olsun, ben değil, sen değil.', 'k8_zarf_avukat'],
      ['tahsin', 'Teslim et. Benim yerime. Yüzüne bak, öyle ver. Ben veremedim.', 'k8_zarf_iade'],
      ['tahsin', 'Cevdet’in annesi bu mahallede ölürken ben kapıdaydım. Oğluna bir zarf borcum var.', 'k8_zarf_iade']],
      next: 'h2b' },

    h2b: { set: 'hastane', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Annen kapıda beliriyor. Elinde bir termos var; çay doktorun yasakladığı şeyler listesinde birinci sırada.'],
      [N, 'Baban termosa bakıyor, annen babana bakıyor. İkisi aynı anda gülüyor.'],
      ['nuran', 'Bir bardak. Doktor görmezse olmamış sayılır.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne!', y: 0, cevap: 'Sus, sen de iç.' }, { t: 'Ben bakarım kapıya.', y: 1, cevap: 'Aferin.' }] }],
      next: 'h2c' },

    h2c: { set: 'hastane', mood: 'safak', on: ['tahsin'], lines: [
      [N, 'Yan yataktan bir öksürük geliyor. Perde aralanıyor: seçim kurulundaki doksan yaşındaki Beylerbeyli amca.'],
      [N, 'Amca grip olmuş. Babanı tanıyınca yatağında doğruluyor.'],
      ['tahsin', 'Siz de mi buradasınız? Kampanya nasıl gidiyor?'],
      [N, 'Amca gülüyor. “Rakibim öldü, ben de neredeyse” diyor. “Ama sandık günü çıkarım buradan. Sekiz yıldır hiç oy vermeden ölmedim.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Baba, dinlen.', y: 0, cevap: 'Dinleniyorum. Konuşarak.' }, { t: '(gül)', y: 1 }] }],
      next: 'h2x' },

    h2x: { set: 'hastane', on: ['tahsin'], lines: [
      [N, 'Amca seni yanına çağırıp sesini alçaltıyor. Torunu Almanya’daymış, hanımı da yok. Pazar günü onu Beylerbeyi’ndeki sandığa götürecek kimse yokmuş.'],
      [N, '“Altı seçim bir kişi bana oy verdi” diyor. “Bu sefer ben ona vereceğim. Ama yürüyemezsem sandık bana gelmez.”'],
      [N, 'Baban perdenin öbür yanından dinliyor; öksürmeyi bırakmış.']],
      ipucu: 'Bir rakibin sandığa gitmesine yardım etmek kampanyaya yazılmaz. Ama birileri görür.',
      choices: [
        { t: '“Pazar sabahı ben götürürüm amca. Sekiz buçukta kapınızdayım.”', to: 'h2w', set: 'amca_soz' },
        { t: '“Afiş ekibi var amca. Sizi sedyeyle bile götürürler.”', to: 'h2w', set: 'amca_cocuklar' },
        { t: '“Rakibinizin hanımına oy mu taşıyacağız?” deyip takıl.', to: 'h2w', set: 'amca_takil' }] },

    h2w: { set: 'hastane', on: ['tahsin'], lines: [
      [N, 'Amca elini uzatıp avucuna vuruyor, anlaşma gibi. “Sekiz buçuk” diyor. “Postacının çocuğu geç kalmaz.”', 'amca_soz'],
      [N, 'Amca gülüyor. “Sedye olmaz, at arabası olsun” diyor. “Gençken hep at arabasıyla giderdik sandığa.”', 'amca_cocuklar'],
      [N, 'Amca yastığını sana fırlatıyor; isabet etmiyor. “Hanımım sana da oy verirdi” diyor. “Sana da kızardı.”', 'amca_takil'],
      [N, 'Perdenin öbür yanında baban gülüyor. Doktorun yasakladığı heyecan buysa, çok az.']],
      next: 'h2d' },

    h2d: { set: 'hastane', on: ['tahsin', 'nuran'], lines: [
      [N, 'Öğleye doğru Semih arıyor, sesi telaşlı. Mahallede bir söylenti dolaşıyormuş: “Tahsin hastalandı, adaylıktan çekiliyor.”'],
      [N, 'Fırında, kahvehanede, iskelede herkes aynı cümleyi söylüyormuş. İlk kimin söylediğini kimse bilmiyor; herkes bakkaldan duymuş.'],
      ['tahsin', 'Çekiliyormuşum. Ben daha yataktan bile çekilemiyorum.'],
      ['tahsin', 'Telefonu ver. Bir video çekelim. Buradan, yataktan. “Buradayım” diyeyim, yeter.'],
      ['nuran', 'Tahsin, doktor heyecan yok dedi. Video heyecandır.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haha, baba.', y: 1, cevap: 'Gülme, doğru söylüyorum.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Bir söylentiye babanın yüzüyle mi cevap verirsin, kendi sesinle mi?',
      choices: [
        { t: 'Telefonu babana tut. Yirmi saniye: “Buradayım.”', to: 'h2e', set: 'hastane_video', guven: { baba: +1, oy: +1 } },
        { t: 'Gruba kendin yaz: “Babam iyi. Çekilmiyor. Pazar sandıkta.”', to: 'h2e', set: 'hastane_yazi', guven: { anne: +1 } }] },

    h2e: { set: 'hastane', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban serumlu koluyla kameraya el sallıyor. “Kuzguncuk, buradayım. Kapınızı pazartesi değil, pazar günü çalacağım.” Video bir saatte yirmi bin kez izleniyor.', 'hastane_video'],
      [N, 'Annen babanın nabzını kendi parmağıyla ölçüyor ve “Normal” diyor, emin olmadan.', 'hastane_video'],
      [N, 'Mesajın altına Hayriye Teyze bir kalp, Hamdi bir simit, Necati amca büyük harflerle “GEÇMİŞ OLSUN TAHSİN” yazıyor.', 'hastane_yazi'],
      [N, 'CevdetMarket hesabından da bir mesaj geliyor: “Geçmiş olsun. Söylenti benden çıkmadı.” Kimse cevap vermiyor.']],
      next: 'h2m' },

    h2m: { set: 'hastane', on: ['murat', 'nuran'], lines: [
      [N, 'Öğleden sonra koridorda bir hışırtı oluyor. Önce çiçek giriyor, sonra adam. Kapıdan sığmayan bir aranjman: beyaz lilyumlar, altın kurdele.'],
      [N, 'Kurdelede yazıyor: “Kuzguncuk Yapı · Geçmiş olsun Tahsin Bey.” Murat Bey arkasında, güneş gözlüğü başında.'],
      ['murat', 'Nuran Hanım, çok geçmiş olsun. Tahsin Bey bizim de değerimiz. Mahallenin değeri.'],
      ['murat', 'Kutuyu beğendiniz mi bu arada? Baklavalar Karaköy’den.', 'k7_rusvet_al'],
      [N, 'Annen önce çiçeklere, sonra sana bakıyor. Lilyumların kokusu bütün koridoru dolduruyor; hemşire hapşırıyor.']],
      ipucu: 'Bir çiçek aranjmanı bir mesajdır. Mesaja bir cevap ver.',
      choices: [
        { t: 'Kurdeleyi sök. Çiçekleri bütün kata dağıt.', to: 'h2n', set: 'cicek_dagit', guven: { oy: +1 } },
        { t: 'Aranjmanı kucakla, arabasına geri taşı.', to: 'h2n', set: 'cicek_iade', guven: { baba: +1 } }] },

    h2n: { set: 'hastane', on: ['murat', 'nuran'], lines: [
      [N, 'Kurdeleyi söküp çöpe atıyorsun. Lilyumları tek tek odalara dağıtıyorsun; gelinin teyzesi bile bir tane alıyor. Murat Bey gülümsüyor ama gözleri gülmüyor.', 'cicek_dagit'],
      [N, 'Aranjmanı kucaklayıp merdivenlerden indiriyorsun. Selçuk arabanın yanında bekliyor; bagajı sessizce açıyor.', 'cicek_iade'],
      ['nuran', 'Kutu ne kutusu? Sonra konuşacağız. Şimdi babanın yanına git.', 'k7_rusvet_al'],
      [N, 'Annen önlüğünün cebinden bir mendil çıkarıp sana uzatıyor; burnunda polen var. “Gözleme sacından daha çok iz bıraktı bu adam” diyor.']],
      next: 'g8sira' },

    g8sira: { set: 'hastane', on: ['tahsin', 'nuran'], lines: [
      ['tahsin', 'Bir hafta yokum. Ama kapılar beklemez. Defteri aç, sırayı söyleyeyim.'],
      [N, 'Baban gözlerini kapatıp kapıları sayıyor. Annen not alıyor; sen sırayı defterden takip ediyorsun.']],
      ipucu: 'Baban kapıları yokuş aşağı sayar, sonra yukarı. Fırın her zaman ortada.',
      oyun: { tur: 'sira', soru: 'Babanın kapı listesini sırala.', hata: 3,
        kartlar: ['On yedi numara, Ayten Hanım', 'Yirmi iki numara, kedi Pul', 'Fırının arka kapısı', 'Necati amca, üçüncü kat', 'Rüştü Bey ve Paşa', 'En son Hayriye Hanım'],
        sonucMetni: { dogru: 'Baban gözlerini açıyor. “Doğru” diyor. “Hayriye en son, yoksa bütün günü orada geçirirsin.”', yanlis: 'Baban kartları kafasında düzeltiyor. “Fırın ortada” diyor. “Her zaman ortada.”' } },
      choices: [
        { t: 'Kapı listesini sıraladın.', to: 'h3', sonuc: 'dogru', adim: 's8_tansiyon.rota', set: 'g8_rota_tam', guven: { baba: +1 } },
        { t: 'Liste birbirine girdi.', to: 'h3', set: 'g8_rota_karisik' }] },

    h3: { set: 'hastane', on: ['nuran'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Akşam baban uyurken telefonun yeniden çalıyor. On beşinci arama. Kaan.'],
      [N, 'Koridora çıkıp açıyorsun. Kaan’ın sesi kibar ve yorgun.'],
      [N, '“Yarın sabah dokuzda müşteri sunumu var” diyor. “Gelmezsen projeyi başkasına veriyorum. Ve açık konuşayım, galiba pozisyonunu da.”'],
      [N, 'Annene iki ay kalacağını söylemiştin. Bir ay doldu.', 'k1_donus_gecici'],
      [N, 'Annene kalmaya geldiğini söylemiştin. Annen perdeleri yıkamıştı.', 'k1_donus_kalici'],
      [N, 'Koridorun ucunda annen sandalyede oturmuş, babanın kravatını dizinde katlıyor.']],
      ipucu: 'Levent’teki masan da Kuzguncuk’taki kapı da seni bekliyor. İkisi aynı anda beklemiyor.',
      choices: [
        { t: '“Gelirim Kaan. Dokuzda oradayım.”', to: 'h3b', set: 'k8_is_git', guven: { sehir: +2, oy: -1 },
          buyuk: 'Babanın hastane yatağından kalkıp Levent’teki sunuma gittin.' },
        { t: '“Gelemem Kaan. Babam hastanede. Bundan sonra da gelmeyeceğim.”', to: 'h3b', set: 'k8_is_birak', guven: { anne: +1, sehir: -2 },
          buyuk: 'Levent’teki işini bıraktın.' }] },

    h3b: { set: 'hastane', on: ['nuran'], lines: [
      [N, 'Ertesi sabah takım elbiseyle Levent’tesin. Sunum iyi geçiyor; Kaan toplantı odasından çıkarken omzuna vuruyor.', 'k8_is_git'],
      [N, 'Yirminci kattan Boğaz görünüyor. Kuzguncuk’u bulmaya çalışıyorsun; bir tepenin arkasında kalıyor.', 'k8_is_git'],
      [N, 'Akşam hastaneye döndüğünde annen “Bugün yirmi bir kapı çaldım” diyor. Yanında olmadığın yirmi bir kapı.', 'k8_is_git'],
      [N, 'Telefonu kapatıyorsun. Bir süre koridorda öylece duruyorsun; elin hafiflemiş gibi.', 'k8_is_birak'],
      [N, 'Annen her şeyi duymuş. Kalkıp yanına geliyor ve hiçbir şey demeden yanağını avucunun içine alıyor.', 'k8_is_birak'],
      ['nuran', 'Baban yatıyor. Ben kapı çalarım. Sen de benimle. Otuz sekiz yıl onun arkasından yürüdüm, şimdi o bizim arkamızdan yürüsün.']],
      next: 'h3e' },

    h3e: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Gece eve dönüyorsun. Mutfağın ışığı yanıyor; annen önünde bir dağ hamurla oturuyor. Yarın için yüz gözleme açacak, kimse istemedi.'],
      ['nuran', 'Gerildiğimde hamur açarım, bilirsin. Bu gece de yüz tane gerginim.'],
      [N, 'Oklavayı bırakıp unlu elleriyle yüzünü siliyor. Yüzüne un bulaşıyor, fark etmiyor.'],
      ['nuran', 'Baban seninle gurur duyuyor. Söylemez. Ben söylüyorum. Bir kere söylerim, iki kere söylemem.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Anne…', y: 1, cevap: 'Tamam, uzatma. Hamur soğuyor.' }, { t: '(sarıl)', y: 1, cevap: 'Unlanacaksın.' }] }],
      ipucu: 'Annen gece yarısı yüz gözleme açıyor. Yanına oturacak mısın?',
      choices: [
        { t: 'Kollarını sıva, oklavayı al: “Elli tane benden.”', to: 'h3f', set: 'hamur_yardim', guven: { anne: +1 } },
        { t: '“Anne, sen de gurur duy kendinle. Bir kere söylerim.”', to: 'h3f', set: 'hamur_soz', guven: { anne: +1 } }] },

    h3f: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran'], lines: [
      [N, 'İlk hamurun ortası yırtılıyor. Annen gülüp yırtığı parmağıyla kapatıyor. “Proje yöneticisi” diyor. “Bir hamuru yönetemedin.” Sabaha kadar elli gözleme açıyorsun, kırkı düzgün.', 'hamur_yardim'],
      [N, 'Annen bir an sana bakıyor, sonra yeniden hamura eğiliyor. Omuzlarının biraz düzeldiğini görüyorsun.', 'hamur_soz'],
      [N, 'Sabah altıda yüz gözleme mutfak masasında soğuyor. Annen önlüğünü çıkarıp kapının yanına asıyor.']],
      next: 'h3w' },

    h3w: { set: 'apartman', on: ['nuran'], lines: [
      [N, 'İlk gün kırk kapı. Otuz birincide kapı açılıyor ve kapıdan bir kucak dolusu ikiz uzanıyor: iki bebek, ikisi de ağlıyor.'],
      [N, 'Genç annenin saçı dağınık, bir eliyle telefonu tutuyor. “Kargo mu? Bir dakika” diyor ve bebeklerden birini düşünmeden annenin kucağına bırakıyor.'],
      [N, 'Annen bebeği alıp sallamaya başlıyor. Öbür bebek sana bakıyor; kadın onu da sana uzatıyor.']],
      ipucu: 'Bir bebeği nasıl tuttuğun, o kapının bir daha nasıl açılacağını belirler.',
      choices: [
        { t: 'Bebeği al, babanın kapı ninnisini söyle: “On yedi numara, Ayten Hanım…”', to: 'h3v', set: 'ikiz_ninni' },
        { t: '“Ben tepsiyi tutayım, siz bebeği.”', to: 'h3v', set: 'ikiz_tepsi' },
        { t: 'Bebeği al ve hiç kıpırdama. Donup kal.', to: 'h3v', set: 'ikiz_don' }] },

    h3v: { set: 'apartman', on: ['nuran'], lines: [
      [N, 'Kapı numaralarını saydıkça bebek susuyor. Annen de susup sana bakıyor; bu ninniyi baban sana söylerdi, yokuş yokuş.', 'ikiz_ninni'],
      [N, 'Tepsiyi tutuyorsun; bir bebeği annen, öbürünü genç anne sallıyor. On dakika sonra ikisi de uyuyor, gözlemelerin yarısı soğumuş.', 'ikiz_tepsi'],
      [N, 'Bebek ağlamayı kesip sana bakıyor, sen de ona. Kadın telefonu kapatınca gülüyor: “İlk kez biri ondan korktu.”', 'ikiz_don'],
      [N, 'Kadın kapıyı kapatırken iki afişi de alıyor. “Kocama da veririm” diyor. “O hangisini asarsa, ben öbürünü.”']],
      next: 'h3c' },

    h3c: { set: 'apartman', on: ['nuran'], lines: [
      [N, 'İki gün kapı kapı dolaşıyorsunuz. Beş katlı, asansörsüz bir apartmanın ikinci katında bir öğrenci evi var.'],
      [N, 'Kapıyı dört genç açıyor. Kapılarında iki afiş yan yana: babanınki ve Deniz’inki. Biri Cevdet’inkini de tuvaletin kapısına asmış.'],
      [N, 'Annen gözleme tabağını uzatıyor. Gençlerden biri “Teyze, biz Deniz’e oy vereceğiz ama” diyor. “Sorun olur mu?”'],
      ['nuran', 'Olmaz. Gözleme oy sormaz.'],
      [N, 'Gençler birbirine bakıyor. İçlerinden biri sana dönüyor: “Sen ikna et bizi. Neden Tahsin amca?”']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Haha, anne.', y: 1, cevap: 'Sormaz. Ama ben sorarım.' }, { t: '(gülümse)', y: 0 }] }],
      ipucu: 'Bir öğrenci evinde verilen cevap.',
      choices: [
        { t: '“Çünkü babam kirası artan herkesin kapısını biliyor. Sizinkini de.”', to: 'h3d', set: 'ogrenci_ikna', guven: { oy: +1 } },
        { t: '“Deniz de iyi aday. Siz bilirsiniz. Gözlemeniz soğumasın.”', to: 'h3d', set: 'ogrenci_durust', guven: { deniz: +1, anne: +1 } }] },

    h3d: { set: 'apartman', on: ['nuran'], lines: [
      [N, 'Gençlerden biri Deniz’in afişinin yanına babanın afişini biraz daha yukarı asıyor. “Kararsızız” diyor. “Ama gözleme iyi.”', 'ogrenci_ikna'],
      [N, 'Gençler gülüyor. Biri “Bu evde ilk kez biri bize oy için baskı yapmadı” diyor ve kapının arkasına “Tahsin?” yazıyor.', 'ogrenci_durust'],
      [N, 'Merdivenden inerken annen soluklanıyor. “Baban bunu otuz sekiz yıl her gün yaptı” diyor. “Ben şimdi anlıyorum.”']],
      next: 'h3k' },

    h3k: { set: 'kafe', on: ['semih'], lines: [
      [N, 'Akşam Rıza Abi’nin kahvehanesinde duvardaki tabela hâlâ asılı: “Siyaset konuşmak yasaktır.” Altındaki altı masada siyaset konuşuluyor.'],
      [N, 'Cevdet’in adamlarından Kemal Bey tavlasını açıp sana el ediyor. “Bir el” diyor. “Kazanırsan benim masa Tahsin’e. Kaybedersen sizinkiler Cevdet’e.”'],
      ['semih', 'Abi bu çok yanlış ama çok iyi içerik.'],
      [N, 'Kemal Bey zarları avucunda sallıyor. Arkasındaki masada Cevdet’in iki adamı daha oturmuş, ikisi de çaylarını unutmuş.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Semih!', y: 0, cevap: 'Abi ben sadece söylüyorum.' }, { t: 'Haha.', y: 1 }] }],
      ipucu: 'Oy bir tavla zarına bağlanır mı?',
      choices: [
        { t: 'Otur. “At bakalım Kemal Bey.”', to: 'h3l', set: 'tavla_oyna', guven: { oy: +1, baba: -1 } },
        { t: '“Oy iddiaya girmez. Çaylar benden.”', to: 'h3l', set: 'tavla_ret', guven: { baba: +1 } }] },

    h3l: { set: 'kafe', on: ['semih'], lines: [
      [N, 'Oynuyorsun. Dü şeş atıp kapıyı alıyorsun; Kemal Bey zarlarını tahtaya fırlatıyor. Masası kahvehanenin önünde “Tahsin” diye bağırıyor, şaka yollu.', 'tavla_oyna'],
      [N, 'Kemal Bey bir süre sana bakıyor, sonra tavlasını kapatıp çayını alıyor. “Babanın oğlusun” diyor, ya da kızısın, fark etmiyor.', 'tavla_ret'],
      [N, 'Çıkarken Rıza Abi arkandan sesleniyor: “Tahsin’e söyle, otuz yıllık tavla borcu hâlâ duruyor. İyileşsin, gelsin ödesin.”']],
      next: 'g8sohbet' },

    g8sohbet: { set: 'kuzguncuk', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Gece yarısı telefonun titriyor. Oğuz bostandan yazıyor.']],
      ipucu: 'Oğuz sabaha kadar bostanda. Yalnız.',
      oyun: { tur: 'sohbet', kim: 'oguz', soru: 'Oğuz bostanda nöbette.', akis: [
        ['oguz', 'baban nasıl?'],
        { secenek: [
          { t: 'İyi. Bir hafta yatacak. Seni sordu.', y: 1, cevap: [['oguz', 'beni mi? iyi. ben de onu soruyorum işte']] },
          { t: 'Bilmiyorum Oğuz. Korkuyorum.', y: 1, cevap: [['oguz', 'korkma. postacılar ölmez. emekli olur sadece']] }] },
        ['oguz', 'sokağın sonuna bir kepçe getirdiler. üstü branda. tırın şoförü selçuk'],
        ['oguz', 'seçimden sonraki pazartesi diye konuşuyorlardı'],
        { secenek: [
          { t: 'Yarın gelirim. Sabah. Kahvaltı getiririm.', y: 1, cevap: [['oguz', 'annenin gözlemesi mi? o zaman tamam']] },
          { t: 'Fotoğrafını çek. Şükrü Bey’e götürürüz.', y: 0, cevap: [['oguz', 'çektim. branda bile çekmiyor ama']] },
          { t: 'Dikkat et kendine.', y: 0, cevap: [['oguz', 'ederim']] }] }],
        sonucMetni: { iyi: 'Oğuz sabah kahvaltı bekliyor. Annenin gözlemesini istiyor.', orta: 'Oğuz brandalı kepçenin fotoğrafını yolladı.', kotu: 'Oğuz “ederim” yazıp çevrimdışı oluyor.' } },
      choices: [
        { t: 'Oğuz’la yazıştın.', to: 'h4', sonuc: 'iyi', adim: 's8_tansiyon.oguz', set: 'g8_oguz_kahvalti', guven: { oguz: +1 } },
        { t: 'Oğuz’la kısa yazıştın.', to: 'h4', set: 'g8_oguz_kisa', adim: 's8_tansiyon.oguz' }] },

    h4: { set: 'hastane', mood: 'bahce', on: ['oguz', 'deniz'], lines: [
      [N, 'İki gün sonra hastanenin bahçesinde baban tekerlekli sandalyede güneşleniyor. Doktor on dakika izin verdi.'],
      [N, 'Bahçenin kapısından iki kişi aynı anda giriyor. Oğuz elinde bir sepet incirle, Deniz kolunun altında bir dizüstü bilgisayarla.'],
      [N, 'İkisi de birbirini görünce duruyor. Sonra ikisi de sana bakıyor.'],
      ['deniz', 'Bugün yarıştan çekildiğimi açıkladım. Tahsin amcayı destekliyorum. Sana söylemeden önce kameraya söyledim, kusura bakma.', 'k7_ittifak_evet'],
      ['oguz', 'İncir. Yorgo’nun incirinden. Ağaç bu yıl erken verdi, inadına.']],
      ipucu: 'Bankın iki ucu var. Ortada baban.',
      choices: [
        { t: 'Oğuz’un sepetinden bir incir al, babana uzat. Oğuz’un yanına otur.', to: 'h4a', set: 'ziyaret_oguz', guven: { oguz: +2 } },
        { t: 'Deniz’in bilgisayarını aç, babana videoları göster. Deniz’in yanında dur.', to: 'h4a', set: 'ziyaret_deniz', guven: { deniz: +2 } }] },

    h4a: { set: 'hastane', mood: 'bahce', on: ['oguz', 'deniz', 'tahsin'], lines: [
      [N, 'Baban inciri ikiye bölüp yarısını Oğuz’a uzatıyor. Oğuz alıyor; ikisi bir şey demeden yiyorlar. Deniz ikisini izleyip gülümsüyor.', 'ziyaret_oguz'],
      [N, 'Baban ekrandaki kendi yüzüne bakıyor. Vapur, düdük, karanlıktaki konuşma. “Bu adam ben miyim?” diyor. Deniz “Sensin amca” diyor.', 'ziyaret_deniz']],
      next: 'h4b' },

    h4b: { set: 'hastane', mood: 'bahce', on: ['oguz', 'deniz', 'tahsin'], lines: [
      ['deniz', 'Oğuz, bostanın tabelasını gördüm. Bin dokuz yüz dört. Çok güzel olmuş.'],
      ['oguz', 'Sağ ol. Kafenin neonu da güzeldi. Söndürdüğünde daha güzeldi.'],
      [N, 'Deniz bir an duraksıyor, sonra kahkahayı basıyor. Oğuz da gülüyor; ilk kez aynı şeye gülüyorlar.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Oğuz!', y: 0, cevap: 'Ne? İltifat ettim.' }, { t: 'Hahaha!', y: 1, ifade: 'kahkaha' }] }],
      next: 'h4c' },

    h4c: { set: 'hastane', mood: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Bahçenin kapısında Hayriye Teyze beliriyor: bastonu ve kapağı kıpırdayan bir hasır sepetle. Sepetten bir kuyruk sarkıyor.'],
      [N, 'Bir hemşire koşarak geliyor. “Hastaneye hayvan giremez” diyor. Hayriye Teyze bastonunu yere vuruyor.'],
      ['hayriye', 'Hayvan değil, seçmen. Kırk bir hayaleti o buldu. Bir de babanın yüzünü görmek istedi.'],
      [N, 'Bülbül sepetten çıkıp babanın kucağına atlıyor ve orada uyuyor. Hemşire bir şey demeden geri dönüyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Seçmen mi?', y: 1, ifade: 'gulumse', cevap: 'Seçmen. Oy vermiyor ama seçiyor.' }, { t: '(gül)', y: 0 }] }],
      next: 'h4d' },

    h4d: { set: 'hastane', mood: 'bahce', on: ['tahsin', 'semih'], lines: [
      [N, 'Bahçenin parmaklıklarının arkasında afiş ekibinin üç çocuğu bir pankart açıyor. Kâğıttan, el yazısıyla: “GEÇMİŞ OLSUN MUHTAR.”'],
      ['semih', 'Ben söylemedim, kendileri buldu. Otobüsle geldiler, biletlerini de gözlemeyle ödediler galiba.'],
      [N, 'Kısa boylu çocuk parmaklığın arasından bir kâğıt uzatıyor: “Rapor. Yüz on iki afiş ayakta. Annen doksan kapı çaldı.”'],
      ['tahsin', 'Muhtar değilim daha. Söyleyin onlara, acele etmesinler.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Olacaksın baba.', y: 1, cevap: 'Olursam önce onlara söylerim.' }, { t: '(el salla)', y: 0 }] }],
      ipucu: 'Üç çocuk bir pankartla bir hastanenin kapısında.',
      choices: [
        { t: 'Hemşireye yalvar: “Beş dakika. Sadece içeri girsinler.”', to: 'h5', set: 'cocuk_iceri', guven: { oy: +1 } },
        { t: 'Çocuklara seslen: “Eve gidin. Pazar sandıkta görüşürüz.”', to: 'h5', set: 'cocuk_eve', guven: { anne: +1 } }] },

    h5: { set: 'hastane', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Hemşire beş dakika veriyor. Çocuklar babanın sandalyesinin etrafında dikiliyor; biri pankartı babanın dizine bırakıyor.', 'cocuk_iceri'],
      [N, 'Çocuklar pankartı parmaklığa bağlayıp gidiyor. Akşama kadar hemşireler pankartın önünde fotoğraf çektiriyor.', 'cocuk_eve'],
      [N, 'Gece taburcu kâğıdı imzalanmış. Yarın sabah eve dönüyorsunuz; seçime dört gün var.'],
      [N, 'Baban yatağında oturmuş, kravatı komodinin üstünde. Cevdet’in portakalları kravatın yanında duruyor.', 'portakal_iceri'],
      ['tahsin', 'Portakal kimden? Bu mahallede bir tek bir adam bu portakalı alır. Fırının yanındaki manavdan, en pahalısını.', 'portakal_iceri'],
      ['tahsin', 'Dört gün. Yasak başlamadan bir gün. Bir kapı daha çalmam lazım.'],
      ['nuran', 'Çalamazsın Tahsin. Doktor dedi. Ben çalarım. Çocuk çalar.'],
      ['tahsin', 'Annen bir haftada seksen iki kapı çalmış. Ben otuz sekiz yılda ilk haftamda kırk çalmıştım.'],
      ['nuran', 'Kırk ikiydi. Sen saymadın.'],
      [N, 'Baban sana bakıyor. Gözlerinde bir şey var; bir postacının son mektubunu birine emanet ederkenki bakışı.'],
      ['tahsin', 'Bir şey soracağım. Kazanamazsam ne yapacaksın? Doğru söyle.']],
      ipucu: 'Babanın sorusu seçimle ilgili değil.',
      choices: [
        { t: '“Kalırım baba. Kazansan da kaybetsen de.”', to: 'h5b', set: 'baba_kalirim', guven: { baba: +1, sehir: -1 } },
        { t: '“Bilmiyorum baba. Gerçekten bilmiyorum.”', to: 'h5b', set: 'baba_bilmiyorum', guven: { sehir: +1 } }] },

    h5b: { set: 'hastane', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Baban başını sallıyor ve gözlerini kapatıyor. Annen kravatı katlayıp komodinin çekmecesine koyuyor; kapatmadan önce bir kez okşuyor.', 'baba_kalirim'],
      ['tahsin', 'Bilmemek iyidir. Bilen adam kapı çalmaz, bekler. Sen çal.', 'baba_bilmiyorum'],
      [N, 'Pencereden otoparkın ışıkları görünüyor. Baban uyurken bir eli yorganın üstünde, avucu açık; bir zarf bekler gibi.'],
      [N, 'Yan yataktaki amca da taburcu oluyor. Komodinine bir kâğıt bırakmış: “Pazar, sekiz buçuk. Beylerbeyi, iskelenin üstü. Unutma.”', 'amca_soz'],
      [N, 'Semih yazmış: “Abi, Beylerbeyli amca için ekip toplantı yaptı. At arabası bulamadık. El arabası buldu en küçükleri.”', 'amca_cocuklar'],
      [N, 'Yan yatak boşalmış. Amca giderken babana bir not bırakmış: “Çocuğuna söyle, şakası iyi. Oyumu yine de vermem.”', 'amca_takil'],
      [N, 'Annen çantasını toplarken kendi kendine kapı numaralarını mırıldanıyor. İkizlerin kapısında söylediğin ninni aklında kalmış.', 'ikiz_ninni'],
      [N, 'Telefonuna Semih’ten bir mesaj düşüyor: “Abi gazinodan haber var. Cevdet yarından sonra için Beylerbeyi’nde zafer kutlaması ayarlamış. Seçimden önce.”']],
      gelecek: 'Yasak başladı: seçimden önceki son gün, bir gazinoda erken bir zafer kutlaması, bir telefonda mahallenin bütün sırları ve sokağın sonunda brandalı bir kepçe.' }
  }
};
