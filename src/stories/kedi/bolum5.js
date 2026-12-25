import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 5: "Pire Necmi"
// Mekânlar: sokak/safak (Rumelifeneri), mahzen (Necmi'nin taş evi), iskele (Rumelifeneri balıkçı barınağı), sokak (Kilyos otoparkı), yali/gece.
// KARAKTERLER: necmi, tolga, fikriye, can, lara, begum.
// Okunan: tolga_anlat, kar_yem / kar_hayir, delil_cip, lara_ortak, begum_durust.
// Bu bölümün bayrakları:
//   necmi_anlas / necmi_polis          kedi hırsızıyla
//   tuy_al / tuy_birak                 Can'ın arabası (al: delil tuy)
//   paylasim_kar / paylasim_yok        (kar_yem) sahte Sultan paylaşımı
//   bufe_ode / bufe_numara             Kilyos Kumsal Büfe (3 numaralı şamandıra): Can'ın 14 kokteylini öde (teknesi Şans, geceleri karşıya) / numaranı bırak (büfeci gece arar; 6'da hikâyeyi bildirir)
// İpuçları (yeni): Necmi'nin takvimi 'Y.B. 23.00' (Nihat her gece), N. harfli mendil, soğuk mahzen; fenerci: iki fenerin sis düdüğü (Anadolu Feneri'ninki kalın) — 6'daki eksper kaydına bağlanır.
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk (fermuarda tüy, otuz saniye); görev k5_necmi, yan k5_yan.
//   e0: 4. bölümdeki g4_tolga_plan / g4_tolga_tek okunur (Tolga sabah Rumelifeneri’nde).
//   e1d -> g5sira (sıra): sözleşme, takvim ve teslim saatinden Sultan’ın mahzendeki gecelerini sırala -> g5_sira_dogru / g5_sira_karisik (e4y’de)
//   e2 -> g5ara (ara, iskele plakası): kırmızı teknenin iskelesinde yedi yıllık izler -> g5_iz_tam / g5_iz_eksik (e2y’de Hasan Reis)
//   e2w bölündü -> g5kanit (kanıt): büfeciye ne gösteriyorsun (DM her yolda elde) -> g5_bufe_acik / g5_bufe_kapali (g5bufe ve e2v’de); e2w’nin kararı g5bufe’de
//   e3 süreli karar (10 sn, varsayılan tuy_don: donup kalmak; delil yok)
//   e3c -> g5lara: otoparkta Lara ile Necmi, “kiralık mı, marka mı” (uzun konuşma) -> g5_lara_kayit_yok / g5_fistik_dugun / g5_dondurma (6. bölüm f1’de)

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Begüm Hanım Paris’ten habersiz döndü. İlk sorusu: “Can nerede?”'],
    ['Ona her şeyi anlattın: bot, saat, kasket, iPhone. İnanmadı.', 'begum_durust'],
    ['Ona özür diledin ve bir söz verdin: bulacağım.', 'begum_ozur'],
    ['Tolga’yla sabah altıya sözleştin. Rumelifeneri, mahzenli bir taş ev.', 'g4_tolga_plan'],
    ['Kar’ı yalıya götürdün. Sultan’ın ikizi bir tuzak olacak.', 'kar_yem'],
    ['Kar’ı barınakta bıraktın: “Kar bir oyuncak değil.”', 'kar_hayir'],
    ['Çip sorgusu: Sultan’ı “Gulf Pets” diye bir firma okutmuş.', 'cip_sorgu'],
    ['Gece bir DM: kafesin üstünde bir kargo etiketi. DXB.']],
  gorevler: [
    { id: 'k5_necmi', ad: 'Kiralık kedinin izi', alt: 'Bir kedi hırsızı, bir balıkçı köyü, bir plaj büfesi. Sultan’ın dört gecesini çöz.',
      adimlar: [{ id: 'necmi', ad: 'Necmi’yi konuştur' }, { id: 'sira', ad: 'Mahzendeki geceleri sırala' }, { id: 'iz', ad: 'Kırmızı teknenin izini bul' },
        { id: 'bufe', ad: 'Büfeciyi konuştur' }, { id: 'tuy', ad: 'CAN 1’in arka koltuğu' }], gerek: 3,
      odul: { set: 'k5_necmi', guven: { fikriye: +1 }, not: 'Necmi mahzenin kapısına bir kâğıt astı: “Kiralık değil: Sultan Bey. Eve dönüyor.”' } },
    { id: 'k5_yan', ad: 'Kedi annesi, kedi kiracısı', yan: true, alt: 'Lara ile Necmi aynı otoparkta. Biri kayıtta, biri kaçakta.',
      adimlar: [{ id: 'lara', ad: 'Lara ile Necmi’yi ayır' }, { id: 'video', ad: 'Begüm Hanım’la eski videoları izle' }], gerek: 2,
      odul: { not: 'Lady Fıstık’ın hikâyesine bir kasket emojisi düştü. Altında Necmi’nin üç kalbi.' } }],
  nodes: {
    g5soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Öğle. Bir plaj otoparkı. Üstü açık beyaz bir araba. Plakası tek kelime.'],
      [N, 'Arka koltukta boş bir taşıma çantası. Fermuarın dişlerinde uzun, beyaz bir tüy.'],
      [N, 'Denize doğru yürüyen bir adamın sırtı. Otuz saniye. Belki kırk.'],
      [N, 'Bundan önce bir mahzen dolusu kiralık kedi var. Sabah altı. Rumelifeneri.']],
      next: 'e0' },

    e0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 5 · Pire Necmi', on: ['tolga'], lines: [
      [N, 'Sabah altı. Rumelifeneri. Boğaz’ın Karadeniz’e açıldığı yer. Bir deniz feneri, bir balıkçı köyü, rüzgâr.'],
      [N, 'Tolga direksiyonda. Sivil araba. Burnunda iki mendil. Torpidoda bir kutu antihistaminik. Yarısı bitmiş.', 'tolga_anlat'],
      ['tolga', 'Resmi bir baskın değil. Bir “ziyaret.” Necmi’yi tanırım. Kaçmaz. Kaçacak yeri yok. Kediler var.', 'tolga_anlat'],
      [N, 'Fikriye Teyze’nin gruptan bir teyzesi adresi atmış. Taş bir ev. Mavi kapılı. “Kedi sesi gelir, gece gündüz.”', '!tolga_anlat'],
      [N, 'Tolga sözünü tutmuş. Altıda kapındaydı. Torpidoda iki antihistaminik kabı, ikisi de boş.', 'g4_tolga_plan'],
      [N, 'Dün “tek giderim” demiştin. Tolga yine de geldi. Köyün girişinde motoru kapatıyor. “Ben arabadayım” diyor. “Kedi yoksa ben varım.”', 'g4_tolga_tek'],
      [N, 'Taş ev. Mavi kapı. Kapının önünde bir tabela, el yazısı: “Necmi’nin Kedileri · Kiralık Kedi · Düğün, Fotoğraf, Kedi Kafe.”'],
      [N, 'Kapıyı çalıyorsun. İçeriden yüz kedi sesi. Miyav, miyav, miyav. Bir koro.']],
      next: 'e0x' },

    e0x: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Rumelifeneri’nin kahvesi. Sabah altı buçuk. Balıkçılar. Çay. Bir soba, ağustosta, yanmıyor ama orada.'],
      [N, 'Bir balıkçı seni süzüyor. “Kedi mi arıyorsun?” Herkes biliyor. Fikriye Teyze’nin grubu buraya da ulaşmış.'],
      [N, 'Balıkçı anlatıyor. Bir taş ev. Mavi kapılı. Necmi. Kedi kiralayan adam. Her düğün sezonunda buraya bir minibüs dolusu kedi gelir, gider.'],
      [N, 'Bir başka balıkçı ekliyor: dün gece mavi kapının önünde bir bot yanaşmış. Bir genç inmiş. Sarışın. Bir çanta almış, gitmiş. Bot hızlıymış.'],
      [N, 'Kahveci çay koyuyor. Para almıyor. “Kedi bulunsun” diyor. “Bu köyün kedisiydi o. Herkes bilir. Bir yaşlı bey getirdi, bir yaşlı bey götürdü.”'],
      [N, 'Sobanın yanında bir kedi uyuyor. Sarman. Kahvecinin. Balıkçılardan biri ayağıyla dürtüyor, kedi bir gözünü açıp kapatıyor. “Bu köyde kedi uyanmaz” diyor balıkçı. “Balık gelince uyanır. Bir de Necmi gelince. Necmi’yi görünce saklanır.”'],
      [N, 'Kahvenin televizyonunda sabah haberleri. Altyazı kayıyor: “Ünlü kedi Sultan Mahmut’tan iki gündür haber yok.” Balıkçılar televizyona bakıyor. Sonra sana. Sonra yine çaylarına. Bir köy, bir kedi, bir sır.']],
      next: 'e1' },

    e1: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Kapı açılıyor. Bir adam. Ellilerinde, kasketli, bıyıklı, hırkasında kedi tüyleri. Pire Necmi. Seni süzüyor. Sonra arkana bakıyor.'],
      [N, 'Necmi Tolga’yı görüyor. Yüzü düşüyor. “Tolga Bey” diyor. “Yine mi? Hepsinin sözleşmesi var. Bakın.”', 'tolga_anlat'],
      [N, 'Mahzen. Taş merdiven. Aşağıda kafesler. Temiz, düzenli. Her kafeste bir kedi. İran, Scottish, Bengal, bir Sfenks. Her kafesin üstünde bir kâğıt: “Rezerve: Cumartesi, Nişantaşı düğünü.” “Rezerve: Pazar, kedi kafe açılışı.”'],
      ['necmi', 'Ben hırsız değilim. Kiracıyım. Kedilerin kiracısı. İnsanlar düğünde kedi istiyor, fotoğrafta kedi istiyor. Ben kiralıyorum. Sonra geri veriyorum. Hepsini geri verdim. On dört kedi. Hepsini.'],
      [N, 'Bir kafes boş. Üstünde bir kâğıt. “Rezerve: Can B. · Özel.” Kafesin içinde beyaz tüyler. Uzun. Bir de porselen bir kâse, altın şeritli. Boş.'],
      ['necmi', 'Dün geceye kadar buradaydı. Sultan Bey. Kraliyet kedisi. Mamasını yemezdi, yalnız yemezdi. Bir gece bir yaşlı bey geldi, takım elbiseli. Bir kâse getirdi. Bir mama. Önce bir kâseyi yere döktü. Sultan ikincisini yedi. Yaşlı bey ağladı.'],
      [N, 'Nihat Bey. Burada. Gece.'],
      ['necmi', 'Sonra dün gece Can Bey geldi. Kafesi aldı. “Havalimanı” dedi. Benim işim bitti. Param verilmedi. Can Bey hiç kimseye para vermez.']],
      ipucu: 'Pire Necmi bir hırsız mı, bir kiracı mı, bir tanık mı? Ona nasıl davrandığın, bundan sonra sana ne kadar yardım edeceğini belirler.',
      choices: [
        { t: '“Necmi Bey. Sultan’ı bulmama yardım et. Polis yok. Söz.”', to: 'e1b', set: 'necmi_anlas', guven: { fikriye: +1 }, adim: 'k5_necmi.necmi' },
        { t: 'Tolga’yı ara ya da işaret et. “Bu adamın ifadesi alınmalı.”', to: 'e1b', set: 'necmi_polis', guven: { tolga: +2 }, adim: 'k5_necmi.necmi' }] },

    e1b: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Necmi bir an düşünüyor. Sonra kasketini çıkarıyor. “Söz mü?” diyor. “Bir kedi hırsızına söz mü veriyorsun?” Gülüyor. “Tamam. Yardım ederim. Çünkü Can Bey bana borçlu. Bir de Sultan Bey iyi kediydi. Kraliyet ama iyi.”', 'necmi_anlas'],
      [N, 'Tolga mahzene iniyor. Hapşırıyor. Yüz kedi. Gözleri şişiyor. Ama defterini çıkarıyor. Necmi oturuyor. Kasketini dizine koyuyor. Anlatıyor. Can. Bot. Gulf Pets. Havalimanı. Tolga yazıyor. Necmi her cümlede bir kedi okşuyor.', 'necmi_polis'],
      ['necmi', 'Bir şey daha. Can Bey kediyi satacak. Dubai’ye. Bir şeyh. Saf Van kedisi koleksiyoncusu. Ama önce fidye. Fidyeyi alacak, sonra kediyi satacak. Bir de... sigorta. Sigortadan bahsetti telefonda. “Teyzem hiçbir şey kaybetmeyecek” dedi. “Sigorta öder.”'],
      [N, 'Necmi boş kafese bakıyor. “Sultan Bey bu kafeste dört gece kaldı” diyor. “Her gece pencereye baktı. Denize. Balıkçı teknelerine. Sanki bir şey hatırlıyor gibi.”']],
      next: 'e1c' },

    e1c: { set: 'mahzen', on: ['necmi'], tepki: [{ satir: 3, secenekler: [{ t: 'Nedime kedi mi?!', y: 1, ifade: 'kahkaha', cevap: 'Gelinden çok fotoğrafı çekildi.' }, { t: '(Sfenks’i sev)', y: 0 }, { t: 'Bu iş yasal mı?', y: -1, ifade: 'kizgin', cevap: 'Sözleşmeli. Yasal sayılır.' }] }], lines: [
      [N, 'Necmi seni kafeslerin arasında gezdiriyor. Bir turist rehberi gibi. Her kafesin önünde duruyor. Her kedinin bir dosyası var.'],
      [N, 'Sfenks. Tüysüz, pembe. Üstünde bir kazak. Örgü, el yapımı. Necmi “Üşüyor” diyor. “Bir reklamda çalıştı, soğuk stüdyo, şimdi her gün kazak giyiyor. Prensip.”'],
      [N, 'Scottish Fold. Kulakları katlanmış. Boynunda küçük bir papyon. Necmi “Nedime” diyor. “Düğünlerde gelinin yanında durur. Geçen ay bir gelin onu kendi kedisi sandı, eve götürmek istedi.”'],
      ['necmi', 'Nedime en çok kazanan kedim. Gelinler ağlar, nedime ağlamaz. Profesyonel.'],
      [N, 'Necmi bir çekmeceden bir dosya çıkarıyor. Bir sözleşme. Can’ın imzası. “Kiralayan: Can B. Kedi: Sultan M. Süre: dört gece. Bedel: ödenmedi.” Altında Necmi el yazısıyla eklemiş: “Yine.”'],
      [N, 'Necmi sözleşmeyi sana uzatmıyor. Dosyaya geri koyuyor. “Benim de kurallarım var” diyor. “Kırk madde değil. Bir madde. Kedi geri döner.”']],
      next: 'e1d' },

    e1d: { set: 'mahzen', on: ['necmi'], tepki: [{ satir: 3, secenekler: [{ t: 'Necmi, sen romantiksin.', y: 1, ifade: 'utangac', cevap: 'Söyleme kimseye.' }, { t: '(takvime bak)', y: 0 }, { t: 'Yine de hırsızsın.', y: -1, ifade: 'kizgin', cevap: 'Kiracıyım dedim!' }] }], lines: [
      [N, 'Mahzenin duvarında bir takvim. Bir yem firmasının. Her ayın üstünde bir kedi. Bu ayınki bir Van. Necmi bunu bilerek mi asmış, kimse bilmiyor.'],
      [N, 'Son dört günün altında aynı harfler. Kurşun kalemle. “Y.B. 23.00.” Her gece. Aynı saat. Necmi takvime baktığını görüyor. “Yaşlı bey” diyor. “Saatinden şaşmaz. On bir. Ne kar ne fırtına.”'],
      [N, 'Mahzen soğuk. Taş, nemli. Nefesin görünüyor neredeyse. Kafeslerin hepsinde battaniye. Bir köşede bir ısıtıcı, kapalı. Necmi “Kediler soğuğu sever” diyor. “Mama sevmez. Mama burada iki günde bozulur. O yüzden yaşlı bey her gece taze getirirdi.”'],
      ['necmi', 'Ben bu işte yirmi yıl. Bir sürü sahip gördüm. Kedisini çekime getiren, kedisini unutan, kedisini satan. Ama gece on birde, fırtınada, başkasının kedisine mama getiren adam görmedim.'],
      [N, 'Necmi boş kafesin önünde duruyor. Kafesin tabanında bir mendil. Beyaz, keten, köşesinde işlenmiş tek bir harf. N. Necmi mendili alıyor, sana uzatıyor. “Yaşlı beyin” diyor. “Unuttu. Ben yıkadım. Ütüleyemedim.”']],
      next: 'g5sira' },

    // Mini oyun (sıra): Necmi karışık anlattı; sözleşme, takvim ve teslim saatinden zaman çizelgesini kur.
    g5sira: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Necmi her şeyi anlattı. Ama sırayla değil. Kediler gibi: önce sonu, sonra ortayı, en son başı.'],
      [N, 'Elinde üç şey var. Sözleşme: “Rezerve, dört gece.” Takvim: dört gece üst üste “Y.B. 23.00.” Sözleşmenin altında da Necmi’nin notu: “Teslim alındı, 01.30.”'],
      ['necmi', 'Kâseyi döktüğü gece ilk geceydi. Ondan sonra hiç dökmedi. Sultan Bey öğrendi.']],
      ipucu: 'Rezerve önce yapılır, teslim en son. Arada dört gece var; ilk gece bir kâse döküldü. Saatlere bak: on bir, bir buçuktan önce gelir.',
      oyun: { tur: 'sira', soru: 'Sultan’ın mahzendeki gecelerini sırayla not et.', hata: 3,
        kartlar: ['Can “Özel” kafesi dört geceliğine tutuyor', 'Fırtına gecesi Sultan botla mahzene geliyor', 'Yaşlı bey ilk kâseyi yere döküyor', 'Dördüncü gece, saat on bir: son kâse', 'Gece bir buçuk: Can kafesi alıp çıkıyor'],
        sonucMetni: { dogru: 'Notun tertemiz. Dört gece, dört kâse. Sultan bir gece bile aç kalmamış.', yanlis: 'Not birbirine girdi. Can kafesi almadan önce kediyi mi getirdi, sonra mı? Ekrandaki oklar bir yumak.' } },
      choices: [
        { t: 'Mahzendeki geceleri doğru sıraladın.', to: 'g5sira_iyi', sonuc: 'dogru', set: 'g5_sira_dogru', adim: 'k5_necmi.sira' },
        { t: 'Gecelerin sırası karıştı.', to: 'g5sira_kotu', set: 'g5_sira_karisik' }] },

    g5sira_iyi: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Notu Necmi’ye okuyorsun. Necmi her satırda başını sallıyor. Son satırda kasketini çıkarıyor.'],
      ['necmi', 'Polis gibi yazdın. Polisler bu kadar düzgün yazmaz ama. Tolga Bey bile.']],
      next: 'e2' },

    g5sira_kotu: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Notu Necmi’ye okuyorsun. Necmi ikinci satırda kaşını kaldırıyor, dördüncüde kasketini.'],
      ['necmi', 'Yok, yok. Sen kediyi kafesten önce teslim ettin. Kedi böyle bir şeyi affetmez.']],
      next: 'e2' },

    e2: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Rumelifeneri’nin balıkçı barınağı. Tekneler. Ağlar. Martılar. Necmi önde yürüyor. Bir teknenin önünde duruyor. Eski, kırmızı, adı silinmiş.'],
      ['necmi', 'Yedi yıl önce bu teknenin altında bir yavru buldular. Beyaz. Bir gözü enfeksiyonlu. Bir yaşlı bey aldı götürdü. Ben o zaman da buradaydım. O yavru Sultan Bey. Can Bey bilmiyor. Ben biliyorum. Bu limanın kedisi.'],
      [N, 'Teknenin altında bir kâse. Porselen. Altın şeritli. Dolu. Taze mama. Japon. Bir saat önce konmuş.'],
      [N, 'Necmi kâseye bakıyor. Sonra sana. “Yaşlı bey” diyor. “Her sabah buraya bir kâse bırakıyor. Üç gündür. Sultan Bey kaçarsa buraya gelir diye. Kediler doğdukları yere döner.”'],
      [N, 'Bir martı kâseye iniyor. Necmi kovalıyor. Martı gidiyor. Necmi kâseyi teknenin altına, daha derine itiyor. Martı göremesin.']],
      next: 'g5ara' },

    // Mini oyun (ara): Necmi martılarla uğraşırken iskele.
    g5ara: { set: 'iskele', on: [], lines: [
      [N, 'Necmi martılarla savaşta. Martılar kazanıyor. Sen iskeleye dönüyorsun.'],
      [N, 'Yedi yıl önce bir yavru bu tahtaların üstünde bir gözüyle bakmış. Bir iskele bir şey unutur mu?']],
      ipucu: 'Bir köyde kayıp ilanı en çok bakılan yere asılır. Bir de balıkçılar hiçbir şeyi atmaz, katlayıp bir yere koyar.',
      oyun: { tur: 'ara', soru: 'Kırmızı teknenin iskelesinde yavru Sultan’ın izini ara.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'gise', ad: 'İskele gişesi', t: 'Gişenin camında sararmış bir ilan: “Beyaz yavru bulundu. Bir gözü hasta. Hasan Reis’e sorun.” Yedi yıl önceki bir tarih.' },
          { yer: 'tabure', ad: 'Tabure', t: 'Taburenin üstünde katlanmış eski bir ağ. Gözlerine uzun, beyaz tüyler takılmış. Tuz tutmuş, yedi yıllık.' },
          { yer: 'fener', ad: 'Fener direği', t: 'Direğe paslı bir kedi kabı çivilenmiş. İçinde yağmur suyu. Kimse sökmemiş. Kimse sökmeye kıyamamış.' },
          { yer: 'can', ad: 'Can simidi', bos: true, t: 'Simidin üstünde silik bir yazı: “Can.” Bir an kalbin hızlanıyor. Sonra hatırlıyorsun: can simidi.' },
          { yer: 'paspas', ad: 'İskele tahtaları', bos: true, t: 'Tahtaların arasından deniz görünüyor. Bir yengeç sana el sallıyor. Ya da sallamıyor, yengeç bu.' }],
        sonucMetni: { tamam: 'İlanın fotoğrafını çekiyorsun. Ağdaki tüylerden birini peçeteye alıyorsun. Necmi uzaktan “Martı kazandı” diye bağırıyor.', eksik: 'Martılar iskeleyi senden iyi biliyor. Necmi uzaktan “Martı kazandı” diye bağırıyor.' } },
      choices: [
        { t: 'Yedi yıllık izi buldun.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_iz_tam', adim: 'k5_necmi.iz' },
        { t: 'İskele sana bir şey söylemedi.', to: 'g5ara_kotu', set: 'g5_iz_eksik' }] },

    g5ara_iyi: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Necmi yanına geliyor, elinde martının bıraktığı yarım bir simit. İlanın fotoğrafına bakıyor.'],
      ['necmi', 'Hasan Reis. Bunu ben de unutmuştum. Köyde kimse unutmaz ama ben şehirliyim artık.']],
      next: 'e2u' },

    g5ara_kotu: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Necmi yanına geliyor, elinde martının bıraktığı yarım bir simit. Sana uzatıyor. Almıyorsun.'],
      ['necmi', 'Fenere gidelim. Fenerci her şeyi bilir. Bilmediğini de bilir gibi anlatır.']],
      next: 'e2u' },

    e2u: { set: 'sariyer_sahil', on: ['necmi'], tepki: [{ satir: 3, secenekler: [{ t: 'Düüüt! Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, ciddi iş bu.' }, { t: '(denize bak)', y: 0 }, { t: 'Bu bize ne anlatır?', y: -1, ifade: 'saskin', cevap: 'Her şey bir şey anlatır.' }] }], lines: [
      [N, 'Fenerin dibi. Beyaz bir kule, rüzgârda. Kapısında bir adam. Fenerci. Mavi tulum, beyaz sakal, elinde bir yağdanlık. Necmi’ye el sallıyor. Herkes Necmi’yi tanıyor bu köyde.'],
      [N, 'Fenerci kulenin yanındaki bir kutuyu gösteriyor. Paslı, büyük bir boru. “Sis düdüğü” diyor. “Sis basınca çalar. Gemiler duysun diye. Uzun. Bir de karşı yakada Anadolu Feneri’nin düdüğü var. Onunki daha kalın. Kardeş gibi. Biri öbürüne cevap verir.”'],
      [N, 'Fenerci yağdanlığı boruya tutuyor. Bir damla. İki. “Cuma gecesi fırtınada ikisi de çaldı” diyor. “Bütün gece. Köyde kimse uyumadı. Bir tek kediler uyudu. Kediler düdüğe alışkın.”'],
      ['necmi', 'Benim kediler bu sesi duyunca saklanır. Ama bir tanesi saklanmazdı. Beyaz olan. Sultan Bey. Düdük çalınca pencereye giderdi. Sanki biri onu çağırıyormuş gibi.'],
      [N, 'Fenerci bir şey demiyor. Denize bakıyor. Karşıya. Anadolu Feneri’nin kulesi uzakta, kırmızı beyaz, ufak. “Sis düdüğü bir adres gibidir” diyor sonunda. “Duyan nerede olduğunu bilir. Biraz denizden anlıyorsa.”']],
      next: 'e2y' },

    e2y: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Kırmızı teknenin yanında bir ağ kulübesi. Ahşap, eğri, kapısı bir taşla tutturulmuş. İçinden yaşlı bir balıkçı çıkıyor. Necmi “Hasan Reis” diyor. Hasan Reis seksenlerinde. Bir gözü bulutlu.'],
      [N, 'Gişedeki ilanı hatırlıyorsun: “Hasan Reis’e sorun.” Yedi yıl sonra biri gerçekten soruyor.', 'g5_iz_tam'],
      [N, 'Necmi sana dönüyor. “İskelede adı yazıyordu” diyor. “Gişede. Bakmadın mı?” Bakmadın.', 'g5_iz_eksik'],
      [N, 'Hasan Reis kâseyi görüyor. Gülümsüyor. Dişleri eksik. “Takım elbiseli yine gelmiş” diyor. “Her sabah. Balıkçı için.”'],
      [N, 'Balıkçı. Nihat Bey’in Sultan’a verdiği ilk ad. Hasan Reis de biliyor. “Yavru o kulübede uyurdu” diyor. “Ağların üstünde. Sonra o bey aldı götürdü. Ben ‘Balıkçı’ derdim, o da ‘Balıkçı’ dedi. Sonra zengin oldu, adı değişti.”'],
      [N, 'Hasan Reis kulübenin kapısındaki taşı kaldırıyor. İçeride ağların arasında küçük bir oyuk. Tüylerle dolu. Yedi yıllık tüyler. Beyaz.'],
      [N, 'Hasan Reis “Kedi doğduğu yeri unutmaz” diyor. Fikriye Teyze’nin sözünün aynısı. Bu kıyıda herkes aynı şeyi söylüyor. Sanki herkes bir şeyi bekliyor.'],
      [N, 'Hasan Reis bir de bir şey gösteriyor. Teknenin altında, kumda, minik izler. Taze değil. Eski, rüzgârın silemediği. “Her sabah bakıyorum” diyor. “Bir gün yine olur diye. Kedi bu. Bir gün döner.”']],
      next: 'e2x' },

    e2x: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Necmi’nin eski arabası. Bir kamyonet. Kasasında boş kafesler. Kilyos yolu. Necmi direksiyonda, kasketi geride.'],
      [N, 'Necmi anlatıyor. Kedi kiralamak bir sanatmış. Bir düğüne beyaz kedi, bir boşanmaya siyah kedi, bir kafe açılışına sarman. “Sarman bereket getirir.”'],
      [N, 'Telefonun titriyor. Fikriye Teyze’nin gruptan bir teyze: “CAN 1 plakalı araba Kilyos plajının otoparkında. Beyaz. Üstü açık. Ben şezlongdayım, gözüm onda.”'],
      [N, 'Necmi gülüyor. “Teyzeler” diyor. “MİT’ten iyi.” Kamyoneti Kilyos’a çeviriyor. Bir viraj. Kafesler kasada tıngırdıyor.'],
      [N, 'Otoparkın girişinde bir teyze. Mayolu, şapkalı, elinde bir kedi maması. Sana el sallıyor. Gizlice. Bir casus gibi.']],
      next: 'e2w' },

    e2w: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Otoparkın yanında bir büfe. Hasır şemsiyeler, plastik masalar, bir dondurma dolabı. Tabelası güneşten solmuş: “Kilyos Kumsal Büfe.” Kumda sarı bir şamandıra, üstünde bir numara: 3.'],
      [N, 'Büfeci bir defter tutuyor. Tezgâhın üstünde. Açık. Bir sayfanın başında büyük harflerle: “CAN 1.” Altında çentikler. On dört kokteyl. Hiçbiri ödenmemiş. “Akşam öderim abi” diyor her seferinde, büfeci öyle diyor.'],
      [N, 'Büfeci seni süzüyor. Necmi’yi tanıyor. “Necmi, yine ne kiralıyorsun?” Necmi “Bu sefer ben kiralanmışım” diyor. Büfeci gülüyor. Sonra sana dönüyor. “Bu Can Bey senin neyin?”'],
      [N, 'Büfeci bir şey biliyor. Gözlerinden belli. Ama bir büfeci bedavaya konuşmaz. Kumda Can’ın şezlongu, yirmi metre ötede.']],
      next: 'g5kanit' },

    // Mini oyun (kanıt): büfeciye ne gösteriyorsun? DM her yolda telefonunda.
    g5kanit: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Büfeci kollarını kavuşturuyor. “Bu Can Bey senin neyin?” Soruyu ikinci kez soruyor. Üçüncüde dondurma dolabını kapatır.']],
      ipucu: 'Büfeci Can’ı borcundan tanıyor. Ona bir zenginlik değil, bir yolculuk göster.',
      oyun: { tur: 'kanit', soru: 'Büfeciye ne gösteriyorsun?', esyalar: [
        { id: 'dm', ad: 'Fidyecinin DM’i', t: '“Madam döndü.” Kafesin üstünde bir kargo etiketi: DXB.', sonuc: 'dogru', tepki: 'Büfeci ekrana eğiliyor. “DXB” diye okuyor. “Dubai. Can Bey ‘Dubai’den sana kokteyl getireceğim’ derdi.” Defterini sana çeviriyor.' },
        { id: 'kamera', delil: 'kamera', sonuc: 'dogru', tepki: 'Gece üç on iki. Bot, kucakta çanta, kolda pahalı bir saat. Büfeci saati büyütüyor. “Bu saatle imza atıyor” diyor. “Kokteyl defterime.”' },
        { id: 'kart', ad: 'Begüm Hanım’ın kartı', t: 'Altın yaldızlı, kabartma armalı. Bakıcı olarak cebinde taşıyorsun.', sonuc: 'yanlis', tepki: 'Büfeci karta bakıyor. “Zengin teyze” diyor. “Zengin teyzenin yeğeni borç ödemez.” Kartın üstüne bir bardak koyuyor.' },
        { id: 'necmi', ad: 'Necmi', t: 'Kasketli, bıyıklı, hırkasında kedi tüyü. Arkanda dondurma bekliyor.', sonuc: 'komik', tepki: 'Necmi’yi öne itiyorsun. Büfeci Necmi’ye bakıyor. “Bu adamın kedisi bütün dondurmalarımı yaladı” diyor. Necmi dondurmadan vazgeçiyor.' }],
        sonucMetni: { dogru: 'Büfeci tezgâhı siliyor. Yavaşlıyor. Konuşacak.', yanlis: 'Büfeci dondurma dolabının kapağını kapatıyor. Tık.', komik: 'Büfeci gülüyor ama defterini kapatıyor.' } },
      choices: [
        { t: 'Büfeciye Dubai’yi gösterdin.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_bufe_acik', adim: 'k5_necmi.bufe' },
        { t: 'Büfeci seni tartıp kapandı.', to: 'g5kanit_kotu', set: 'g5_bufe_kapali' }] },

    g5kanit_iyi: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Büfeci defterdeki “CAN 1” sayfasının köşesini kıvırıyor. “Kızım bu kediyi takip ediyor” diyor. “Bir kedi Dubai’ye gitmez. Gitmesin.”'],
      ['necmi', 'Ben de takip ediyorum. Kimse sormuyor ama.']],
      next: 'g5bufe' },

    g5kanit_kotu: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Büfeci tezgâhı siliyor. Aynı yeri dördüncü kez. Gözü hâlâ sende ama ağzı kapalı.'],
      ['necmi', 'Büfeciler kalabalıkta konuşmaz. Bir şey ısmarla. Ya da bir şey bırak.']],
      next: 'g5bufe' },

    g5bufe: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Kumda Can’ın şezlongu, yirmi metre ötede. Şezlongun yanında bir kokteyl, buzu erimiş.']],
      ipucu: 'Bir borç bir dili çözer; bir numara bir gözü açık tutar. Büfeci ya bugün konuşur ya da yarın arar.',
      choices: [
        { t: 'Can’ın on dört kokteylini öde. “Şimdi anlat.”', to: 'e2v', set: 'bufe_ode', guven: { tolga: +1 } },
        { t: 'Numaranı defterin arkasına yaz. “Can bir şey yaparsa ara.”', to: 'e2v', set: 'bufe_numara', guven: { takip: +1 } }] },

    e2v: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'On dört kokteyl. Kartın inliyor. Büfeci çentiklerin üstünü çiziyor. Mutlu. “Can Bey her gece bir tekneyle çıkıyor” diyor. “Gece yarısı. Karşıya. Anadolu tarafına. Teknenin adı Şans. Dönüşte hep kızgın. Bir de üstü başı kedi tüyü.”', 'bufe_ode'],
      [N, 'Necmi sana bakıyor. “Bunu ben de bilmiyordum” diyor. “On dört kokteyl. Benden pahalı çıktın.”', 'bufe_ode'],
      [N, 'Büfeci DM’in ekran görüntüsünü istiyor. “Kızım görsün” diyor. “Bir kedi için on beşinci kokteyli de ben ısmarlarım.”', 'g5_bufe_acik'],
      [N, 'Büfeci konuşurken hep Can’ın şezlonguna bakıyor. Sana değil. Sana hâlâ güvenmiyor.', 'g5_bufe_kapali'],
      [N, 'Numaranı yazıyorsun. Defterin arka sayfasına. Büfeci okuyor. “Sultan’ın bakıcısı mı?” diyor birden. Yüzü değişiyor. “Benim kızım takip ediyor. Ararım. Gece de ararım. Bu adam bana on dört kokteyl borçlu, bir kedi de mi kaçırdı?”', 'bufe_numara'],
      [N, 'Büfeci bir dondurma uzatıyor. Külah. “Büfenin ikramı” diyor. Necmi de bir tane istiyor. Büfeci vermiyor. “Sen geçen yaz kedini kumda bıraktın” diyor. “Fotoğraf çekiminde. Kedi bir saat güneşte kaldı.” Necmi itiraz etmiyor.']],
      next: 'e3' },

    e3: { set: 'sokak', on: ['can'], lines: [
      [N, 'Öğle. Kilyos. Bir plaj otoparkı. Fikriye Teyze’nin gruptan bir teyze yazmış: “Can’ın arabası burada. Beyaz, üstü açık, plakası CAN 1.”'],
      [N, 'Araba orada. Beyaz, üstü açık, plaka gerçekten “CAN 1.” Can yok. Plajda biri. Bir şezlong, bir kokteyl, bir telefon. Can. Güneş gözlüklü. Bir fidyecinin tatili.'],
      [N, 'Arabanın arka koltuğu. Bir taşıma çantası. Boş. Fermuarı açık. Fermuarın dişlerine bir şey takılmış. Uzun, beyaz bir tüy.'],
      [N, 'Can şezlongdan kalkıyor. Denize doğru yürüyor. Sırtı sana dönük. Otuz saniyen var. Belki kırk.']],
      sure: 10,
      ipucu: 'Bir tüy bir delildir. Ama bir arabaya uzanmak da bir şeydir.',
      choices: [
        { t: 'Arabaya eğil. Tüyü bir peçeteye al. Cebine koy.', to: 'e3b', set: 'tuy_al', delil: 'tuy', guven: { takip: +1 }, adim: 'k5_necmi.tuy' },
        { t: 'Fotoğrafını çek. Dokunma. Uzaklaş.', to: 'e3b', set: 'tuy_birak', guven: { tolga: +1 }, adim: 'k5_necmi.tuy' },
        { t: 'Donup kal. Elin cebinde, gözün tüyde.', to: 'e3b', set: 'tuy_don', varsayilan: true }] },

    e3b: { set: 'sokak', on: ['can'], lines: [
      [N, 'Tüy peçetede. Peçete cebinde. Can denize giriyor. Hiç dönmüyor. Bir dalga. Can bağırıyor, soğuk. Kahkaha atıyor. Bir fidyeci, Karadeniz’de, mutlu.', 'tuy_al'],
      [N, 'Kıpırdayamıyorsun. Otuz saniye geçiyor. Kırk. Can denizden çıkıyor, havlusunu omzuna atıyor. Tüy hâlâ fermuarda. Artık çok uzak.', 'tuy_don'],
      [N, 'Fotoğraf. Fermuar, tüy, plaka. Can denizden çıkıyor. Arabaya doğru bakıyor. Sen bir dondurma büfesinin arkasındasın. Can bir şey fark etmiyor. Şezlonga dönüyor. Telefonunu alıyor. Biriyle konuşuyor. Gülüyor.', 'tuy_birak'],
      [N, 'Can’ın telefonu. Sesi rüzgârla geliyor. Parça parça. “...yarın akşam... havalimanı kargo... teyzem öder... sigorta da öder... iki kere...” Kahkaha.'],
      [N, 'Can sana doğru dönüyor. Bir an. Güneş gözlüğünün arkasından. Seni görüyor mu? Gülümsüyor. Bir el sallıyor. Kime, belli değil. Sonra şezlonga uzanıyor.'],
      [N, 'Necmi kamyonette, camı açık, kasketini yüzüne kapatmış. Uyuyormuş gibi. Kasketin altından bir göz sana bakıyor. “Gitti mi?” diyor. “Gitti” diyorsun. “Tamam” diyor. “Kilyos’ta herkes beni tanır. Bir kere bir düğüne yirmi kedi getirdim. Gelin kediye alerjikti.”']],
      next: 'e3c' },

    e3c: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Otoparkın öbür ucu. Pembe bir araba. Kapısı açık. Bir halka ışık, bir tripod, bir şemsiye. Lara. Lady Fıstık bir şezlongda poz veriyor. Bir plaj çekimi.'],
      [N, 'Lara seni görüyor. Gözlüğünü indiriyor. “Ne işin var burada?” diye fısıldıyor. Çekime ara veriyor. Lady Fıstık şezlongdan inip yanına geliyor.'],
      [N, 'Lara’ya CAN 1 plakalı arabayı gösteriyorsun. Lara Fıstık’ı kucağına alıyor. Arabanın yanına yürüyor. Bir fotoğraf çekiyormuş gibi. Fıstık arabanın kapısını kokluyor. Sonra tıslıyor. Sırtı kabarıyor.', 'lara_ortak'],
      ['lara', 'Fıstık bu kokuyu ayakkabında da aldı. Sultan burada oturmuş. Ben sana dedim. Fıstık yanılmaz.', 'lara_ortak'],
      [N, 'Lara seni süzüyor. “Sultan iyi demiştin” diyor. “Sanat demiştin. Sanat Kilyos otoparkında mı?” Telefonunu kaldırıyor. Bir fotoğraf. Senin. Paylaşmıyor. Saklıyor.', 'lara_sus'],
      [N, 'Lara çekimine dönüyor. Işık ayarı. Fıstık yine şezlongda. Ama Lara bir kere daha CAN 1’e bakıyor. Bir influencer bir hikâye sezdi. Hikâye kimseyi beklemez.'],
      [N, 'Lady Fıstık şezlongdan inip otoparkın kumuna patisini koyuyor. Hemen geri çekiyor. Sıcak. Lara onu kucağına alıyor. “Prenses” diyor. “Kum sevmez. Ama kumda güzel çıkar.” Fotoğraf. Fıstık yüzünü buruşturuyor. En güzel karesi bu oluyor.']],
      next: 'g5lara' },

    // Uzun karşılıklı konuşma: otoparkta Lara ile Necmi. Komik yanlış anlaşılma: Necmi Lady Fıstık’ı kiralamak istiyor.
    g5lara: { set: 'sokak', on: ['lara', 'necmi'],
      tepki: [{ satir: 5, secenekler: [{ t: 'Hahaha, sağ profil!', y: 1, ifade: 'kahkaha', cevap: 'Bak, sen anlıyorsun.' }, { t: '(Fıstık’ı sev)', y: 0 }, { t: 'Ciddi ol Necmi.', y: -1, cevap: 'Ciddiyim. Sağ profil.' }] }], lines: [
      [N, 'Necmi kamyonetten iniyor. Kasketini düzeltiyor. Lady Fıstık’ı görünce gözleri bir kumarhane gibi yanıyor.'],
      ['necmi', 'Bu hanım kızım kiralık mı? Cumartesi Nişantaşı’nda düğün var. Gelinin yanına tombul bir kedi lazım.'],
      ['lara', 'Tombul mu? Kemikli! Kiralık da değil! Lady Fıstık bir marka!'],
      ['necmi', 'Marka da kiralanır. Geçen ay bir buzdolabı markasının kedisini kiraladım. Bir haftada üç düğün.'],
      ['lara', 'Sen o adamsın. Pire Necmi. Bütün kedi annelerinin grubunda fotoğrafın var. Kırmızı çarpıyla.'],
      ['necmi', 'O fotoğrafta kötü çıkmışım. Sağ profilim daha iyidir.'],
      [N, 'Lara Fıstık’ı göğsüne bastırıyor. Fıstık Necmi’nin hırkasını kokluyor. Tıslamıyor. Hırkada yüz kedinin kokusu var.'],
      ['lara', 'Fıstık niye tıslamıyor? Fıstık herkese tıslar. Anneme bile.'],
      ['necmi', 'Hırkamda Sultan Bey var. Dört gece aynı mahzen. Hanım kızım rakibini tanıdı.'],
      ['lara', 'Sultan sendeydi? Dört gece? Ve sen kimseye söylemedin?'],
      ['necmi', 'Söyledim ya. Bakıcıya. Bir de şimdi sana. Bugün çok konuşuyorum.'],
      [N, 'İkisi birden sana dönüyor. Lara’nın parmağı telefonda, kayıt tuşunun üstünde. Necmi kasketini çıkarmış, kafasını kaşıyor.']],
      ipucu: 'Bir kedi annesi bir kayıt, bir kedi kiracısı bir iş istiyor. Kimin istediğini tuttuğun, yarın Lara’nın sana neyi anlatacağını belirler.',
      choices: [
        { t: '“Lara, kaydetme. Necmi bize lazım.”', to: 'g5lara2', set: 'g5_lara_kayit_yok', guven: { takip: +1 }, adim: 'k5_yan.lara' },
        { t: '“Fıstık kiralık değil. Ama düğüne fotoğrafı gider.”', to: 'g5lara2', set: 'g5_fistik_dugun', adim: 'k5_yan.lara' },
        { t: '“Siz anlaşın. Ben dondurma alıyorum.”', to: 'g5lara2', set: 'g5_dondurma' }] },

    g5lara2: { set: 'sokak', on: ['lara', 'necmi'], lines: [
      [N, 'Lara parmağını tuştan çekiyor. Telefonu çantasına atıyor. “Bir kere” diyor. “Bir kere susuyorum. Not edin.”', 'g5_lara_kayit_yok'],
      ['necmi', 'Not ettim. Hanım kızım, sen iyi bir insansın. Kedin tombul ama.', 'g5_lara_kayit_yok'],
      [N, 'Lara bir an düşünüyor. “Fotoğraf” diyor. “İmzalı. Gelin Fıstık’ın hayranıysa.” Necmi elini uzatıyor. Lara sıkmıyor. Fıstık sıkıyor, patisiyle.', 'g5_fistik_dugun'],
      [N, 'Dondurma alıp dönüyorsun. Lara ile Necmi aynı şezlonga oturmuş, telefondan kedi fotoğraflarına bakıyor. Biri “Bu kiralık mı?” diyor, öbürü “Bu benim!”', 'g5_dondurma'],
      [N, 'Kumda, otoparkın ucunda, CAN 1 hâlâ duruyor. Üstü açık. Güneşin altında.']],
      route: [['kar_yem', 'e4k'], ['', 'e4']] },

    e4k: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Akşam. Yalı. Kar salonda. Taşıma çantasından çıkmış. Halıyı kokluyor. Avizeye bakıyor. Bir sokak kedisi bir yalıda. Ağzı açık.'],
      [N, 'Begüm Hanım merdivenden iniyor. Kar’ı görüyor. Duruyor. Bir saniye. Kalbi duruyor gibi. “Sultan?” Sonra yaklaşıyor. Eğiliyor. Kar’ın yüzüne bakıyor. “Değil” diyor. “Sen değilsin. Ama çok güzelsin.”'],
      [N, 'Kar Begüm Hanım’ın eline sürünüyor. Sultan hiç sürünmezdi. Begüm Hanım bir an kaskatı. Sonra Kar’ı kucağına alıyor. Paltosuyla.'],
      [N, 'Kar avizenin altında bir tur atıyor. Sonra Sultan’ın kadife yatağını buluyor. Kokluyor. Uzun uzun. Sonra yatağa girmiyor. Yanına yatıyor. Halının üstüne. Bir misafir gibi.'],
      [N, 'Nihat Bey kapıda. Kar’a bakıyor. Bir kâse getiriyor. Japon değil. Sıradan bir mama. Kar’ın önüne koyuyor. Kar yiyor. Nihat Bey bir şey diyor, çok alçak. “Afiyet olsun, misafir hanım.”'],
      [N, 'Plan: Kar’ın fotoğrafı Sultan’ın hesabından paylaşılacak. “Sultan eve döndü! 🐾” Kaçıranlar panik yapacak. Ya da yapmayacak.']],
      ipucu: 'Bir paylaşım, bir yalan, bir tuzak. Bir milyon kişi Kar’ı Sultan sanacak. Bunu yapmaya hazır mısın?',
      choices: [
        { t: 'Paylaş. “Sultan eve döndü! 🐾”', to: 'e4y', set: 'paylasim_kar', guven: { takip: -1 } },
        { t: 'Paylaşma. Kar’ı Begüm Hanım’ın kucağında bırak. Yeter.', to: 'e4y', set: 'paylasim_yok', guven: { begum: +1 } }] },

    e4: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Akşam. Yalı. Begüm Hanım salonda. Sultan’ın yatağının yanında bir sandalyede. Uyumamış. Elinde tasma.'],
      [N, 'Nihat Bey bir tepside çay getiriyor. Begüm Hanım’a. Sonra sana. Bir an göz göze geliyorsunuz. Nihat Bey bakışını kaçırmıyor. Bu sefer.'],
      ['begum', 'Nihat. Kırk yıldır bu evdesin. Bana bir şey söyle. Can kötü bir çocuk mu?'],
      [N, 'Nihat Bey tepsiyi tutuyor. Bir şey diyecek. Diyemiyor. “Can Bey çok yalnız bir çocuktu hanımefendi” diyor sonra. “Yalnız çocuklar bazen kötü şeyler yapar. Kötü oldukları için değil. Yalnız oldukları için.”'],
      [N, 'Begüm Hanım çayını içmiyor. Bardağı iki eliyle tutuyor. Isınmak için. Yalı sıcak. Ama Begüm Hanım üşüyor. Nihat Bey şömineyi yakıyor. Kimse söylemeden.'],
      [N, 'Sultan’ın yatağının yanında bir oyuncak. Tüylü bir fare. Yarısı kopmuş. Begüm Hanım fareye bakıyor. “Bunu hiç sevmedi” diyor. “Ama atmama izin vermedi. Kedi işte. Sevmediğini de sahiplenir.”']],
      next: 'e4y' },

    e4y: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Gece. Yalının iskelesi. Telefonun titriyor. Bir mesaj.'],
      [N, 'Tolga: “Necmi’nin ifadesi tamam. Savcıyla konuştum. Kanunda kedi eşya sayılıyor. Eşya kaçırma. Fidye eşya fidyesi. Savcı güldü. Ben gülmedim. Hapşu.”', 'necmi_polis'],
      [N, 'Tolga: “Gulf Pets diye bir firma var, kayıtlı değil. Havalimanı kargoda bir rezervasyon buldum. Yarın gece. Bir kafes, canlı hayvan. İsim yok, numara var.”', 'necmi_polis'],
      [N, 'Necmi: “Can Bey’in botu Kilyos iskelesinde. Adı ŞANS. Ne şansı, bilmem. Benim adamlarım bakıyor. Benim adamlarım dediğim iki kedi ve bir balıkçı.”', 'necmi_anlas'],
      [N, 'Necmi: “Bir de yaşlı beye söyle. Kâse koymaya devam etsin. Can Bey ne derse desin. Kedi kâseyi bilir.”', 'necmi_anlas'],
      [N, 'Telefonundaki not açık: dört gece, dört kâse, bir buçukta teslim. Sultan bir gece bile aç kalmamış. Biri buna dikkat etmiş.', 'g5_sira_dogru'],
      [N, 'Telefonundaki not açık. Oklar birbirine girmiş. Bir şeyi kaçırıyorsun, ama neyi?', 'g5_sira_karisik'],
      [N, 'İskelenin ucunda Nihat Bey’in sandalı. Bağlı. Küreklerin biri ıslak. Bu gece de çıkmış. Rumelifeneri’ne mi? Bu kadar yol kürekle? Yetmiş yaşında?'],
      [N, 'Sandalın dibinde bir kâse. Porselen. Altın şeritli. Boş. Yalanmış. Kenarında beyaz bir tüy. Martı tüyü mü, kedi tüyü mü? Karanlıkta belli değil.'],
      [N, 'Telefonun bir daha titriyor. Bilinmeyen bir numara. “Ben büfeci. Kilyos. Can Bey şimdi tekneye bindi. Şans. Karşıya gidiyor. Kokteylini yine ödemedi. Kızım sana selam söylüyor.”', 'bufe_numara'],
      [N, 'Büfecinin sözü kulağında. Şans adlı bir tekne. Gece yarısı. Anadolu tarafı. Karanlıkta, karşı yakada bir fener yanıp sönüyor. Kırmızı. Beyaz.', 'bufe_ode']],
      next: 'e4x' },

    e4x: { set: 'yali', mood: 'gece', on: ['begum'], adim: 'k5_yan.video', tepki: [{ satir: 3, secenekler: [{ t: 'Çok tatlıymış!', y: 1, ifade: 'kahkaha', cevap: 'Değil mi? Kraliyet.' }, { t: '(videoyu durdur)', y: 0 }, { t: 'Biraz şımarık ama.', y: -1, ifade: 'kizgin', cevap: 'Şımarık değil. Bilinçli.' }] }], lines: [
      [N, 'Salon. Begüm Hanım telefonunu sana uzatıyor. “Eski videolar” diyor. “Bunları ben hiç izlemedim. Nihat çekerdi. Ben paylaşırdım. Hiç izlemedim.”'],
      [N, 'Video. Sultan yavru. Bir yün kazağın içinde. Bir göz mavi, bir göz sarı. Kameraya tıslıyor. Arkadan Nihat Bey’in sesi: “Balıkçı Bey, bakar mısınız?” Sultan bakmıyor.'],
      [N, 'Video. Sultan bir yaşında. Begüm Hanım’ın şapka kutusuna girmiş. Çıkmıyor. Kutunun içinden bir pati uzanıyor, bir şapkayı içeri çekiyor. Arkadan Nihat Bey kıkırdıyor. Nihat Bey kıkırdamaz. Kıkırdıyor.'],
      ['begum', 'Bu benim Paris şapkam! Yedi yıldır nerede diye arıyorum! Nihat biliyormuş. Nihat biliyormuş ve söylememiş!'],
      [N, 'Begüm Hanım gülüyor. Önce bir kere. Sonra durmadan. Bir kahkaha. Gözlerinden yaş geliyor. Hangi yaş, kimse sormuyor. Nihat Bey kapıda bir tepsiyle. Ihlamur. Tepsiyi bırakıyor, Mozart’ı açmıyor. Gerek yok.']],
      next: 'e5' },

    e5: { set: 'yali', mood: 'gece', on: ['lara', 'begum'], son: true, lines: [
      [N, 'Paylaşım gidiyor. Kar, ipek yastıkta. “Sultan eve döndü! 🐾” Bir dakikada on bin beğeni. On dakikada yüz bin. Yorumlar: “OH ŞÜKÜR”, “ağladım”, “Sultan biraz değişmiş mi?”', 'paylasim_kar'],
      [N, 'Lara’nın yorumu, en üstte: “Bu Sultan değil. Sultan’ın sol kulağında küçük bir çentik var. Lady Fıstık biliyor. Yalan söylemeyin. 💔” Beş bin beğeni.', 'paylasim_kar'],
      [N, 'Ve bir DM. “sultan_bizde_72”: “Güzel deneme. Sol kulak. Yarın akşam sekiz. Artık üç milyon. Bir şaka daha yaparsan kedi Dubai’de uyanır.”', 'paylasim_kar'],
      [N, 'Kar Begüm Hanım’ın kucağında uyuyor. Begüm Hanım kıpırdamıyor. Uyandırmamak için. Kırk madde. Madde 1: uyandırılmaz. Kar için de geçerli artık.', 'paylasim_yok'],
      [N, 'Gece yarısı. Telefonun çalıyor. Bilinmeyen numara. Açıyorsun.'],
      [N, 'Can’ın sesi. Neşeli. Bir müzik arkada. Bir bar.'],
      [N, 'Can konuşuyor: “Selam bakıcı. Kilyos’ta güzel güneşleniyordun. Ben de seni gördüm. Bak, bir teklifim var. Yüzde on. İki milyonun yüzde onu. Teyzem öder, sigorta öder, sen de bir kenarda dur. Kedi de mutlu olur. Dubai’de bir sarayda. Bizim yalıdan büyük.”'],
      [N, 'Arkadaki müzik bir an kısılıyor. Bir kadın sesi: “Can Bey, hesabı kapatalım mı?” Can “Yarın” diyor. Kadın bir şey söylüyor, duyulmuyor. Can sinirli bir kahkaha atıyor. Bu adam her yerde borçlu.'],
      [N, 'Can gülüyor. Kapatmadan önce bir şey daha söylüyor. Ciddi bir sesle. Bir saniyeliğine.'],
      [N, '“Nihat’a söyle. Kâseleri bırakmayı kessin. Rumelifeneri’ne. Sultan oraya gitmeyecek. Ben ona söz verdim, teyzemden önce bulurum diye. Yalan söyledim. Herkese yalan söylerim. Ama Nihat’a söylememeliydim.”']],
      gelecek: 'Beş milyonluk kedi: bir sigorta poliçesi, bir avukat bürosu, bir yeğenin imzası ve Begüm Hanım’ın ilk defa kırk maddeyi yırttığı gece.' }
  }
};
