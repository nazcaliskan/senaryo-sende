import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 4: "Uykunu Yeme"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: sariyer_sahil (Sarıyer’de plaj, gün doğumu, reklam çekimi), sariyer_sahil (çekim arası, Müjgan’ın çadırı), sokak/gece (dönüş yolu),
//   kuzguncuk/gece (Kuzguncuk sokağı), kuzguncuk_oda/gece (Doruk’un çatı odası), kuzguncuk/gece (sokak, Berk gidiyor).
// KARAKTERLER: necdet, mujgan, doruk, berk, anne (mesajla), gamze (mesajla).
// Okunan önceki bayraklar: reklam_*, ucu_*, mujgan_*, kart_*, sahte_*, izin_*, bahane_*.
// Bu bölümün bayrakları:
//   sahne_necdet / sahne_kendi             reklam cümlesi (8. bölümde reklam yayınlanınca geri döner)
//   anne_destek / anne_sil                 annenin edebiyat hesabı (5, 9. bölüm)
//   mujgan_yuzles / mujgan_sir / mujgan_kullan   Müjgan Hanım’ın sırrı (Hesap Kitap Mizah; 6, 9. bölüm)
//   berk_bastir / berk_dinle               Berk’le yüzleşme (7. bölüm)
//   doruk_destek / doruk_vazgec / doruk_birlikte   Tuna’nın Doruk’a teklifi (5, 6. bölüm)
// Delil: aci (ikinci açı).

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev e4_cekim, yan e4_yan. d8 süreli karar (varsayılan berk_dinle).
  //   d4b -> g4sohbet (sohbet): dönüşte Gamze fırından yazıyor, Ucu üç kere kaçmış -> g4_gamze_yakin / g4_gamze_uzak (d5b’de anılır) -> d5
  //   d6 -> g4ara (ara): Doruk çay koymaya inince çatı odası; sandıkta kablolu bir kulaklık, tabloda kadrajın dışındaki el ->
  //     g4_kulaklik / g4_oda_bos (d7’de videodaki gölgeyle anılır) -> d7
  start: 'g4soguk',
  onceki: [
    ['Necdet Bey bir reklam istedi: bir yatak, bir gün doğumu, Sarıyer.'],
    ['Belediye aracı gelince Ucu’yu sakladın.', 'ucu_sakla'],
    ['Belediyeye Ucu’nun sahibi olduğunu söyledin.', 'ucu_sahip'],
    ['Sahte resmi hesabı bildirdin.', 'sahte_bildir'],
    ['Gamze’nin kaşındaki unu sildin.', 'gamze_un'],
    ['Kuyruğa tek bir fikir sattınız: ucunu da ye.', 'uc_fikir']],
  gorevler: [
    { id: 'e4_cekim', ad: 'Gün doğumu çekimi', alt: 'Sabah beş elli, Sarıyer. Bir yatak, yirmi martı, bir köpek ve bir sır.',
      adimlar: [{ id: 'sahne', ad: 'Reklamda kendi cümleni söyle' }, { id: 'mujgan', ad: 'Müjgan Hanım’ın sırrını taşı' }, { id: 'anne', ad: 'Annenin hesabına destek ol' }, { id: 'oda', ad: 'Doruk’un odasında izi bul' }, { id: 'berk', ad: 'Berk’i dinle' }], gerek: 3,
      odul: { set: 'e4_cekim', guven: { anne: +1 }, not: 'Annen ikinci dersi çekti: “Ekmek almaya çıktım. Özne kim?” Yirmi bin yorum.' } },
    { id: 'e4_yan', ad: 'Dönüş yolu', yan: true, alt: 'Sarıyer’den Kuzguncuk’a bir minibüs, bir vapur, bir yokuş.',
      adimlar: [{ id: 'gamze', ad: 'Gamze’ye fırını sor' }, { id: 'doruk', ad: 'Doruk’u yalnız bırakma' }], gerek: 1,
      odul: { not: 'Gamze fırının camına bir kâğıt asacak: “Ucu bugün tatilde.” Ucu kâğıdın altında uyuyor.' } }],
  nodes: {
    g4soguk: { set: 'sariyer_sahil', soguk: true, lines: [
      [N, 'Kumun ortasında bir yatak. Dört yastık havada. Çarşaf rüzgârda bir yelken gibi.'],
      [N, 'Bir köpek bir martının peşinde. Altmış üç yaşında bir adam şezlongundan fırlıyor.'],
      [N, '“Çekin bunu!” diye bağırıyor. “Bu bir reklam değil, bu bir mucize!”'],
      [N, 'Bu mucizeden önce bir köpek bir ekmeğe bakacak. Sabah beş elli, Sarıyer.']],
      next: 'd0' },

    d0: { set: 'sariyer_sahil', bolum: 'Bölüm 4 · Uykunu Yeme', on: ['necdet', 'mujgan'], lines: [
      [N, 'Sabah beş elli. Sarıyer. Kum soğuk, deniz gri. Gökyüzünün kenarı yavaş yavaş turuncuya dönüyor.'],
      [N, 'Kumun ortasında iki kişilik bir yatak. Beyaz çarşaf, dört yastık. Yatağın etrafında on iki kişi, üç kamera, bir vinç.'],
      [N, 'Necdet Bey bir şezlongda. Uzanmış. Kaşmir bir battaniye, elinde bir termos. Ayakkabılarıyla.'],
      ['necdet', 'Güneş doğmadan çekeceğiz. Güneş doğarken uyanacaksın. Güneş doğduktan sonra kimse uyanmaz, herkes zaten uyanmıştır.'],
      [N, 'Müjgan Hanım bir masanın arkasında. Kamp masası. Üstünde bir hesap makinesi, bir fiş defteri, bir kahve kupası. Bakiye. Kuma bile kupasını getirmiş.'],
      [N, 'Seni bir çadıra çekiyorlar. Makyaj. Ördekli pijama. Altı tane arasından seçilen ördek. Makyözün elinde bir fotoğraf: senin pazartesi sabahki yüzün. Aynısını yapmaya çalışıyor.', 'reklam_evet'],
      [N, '“Uykusuzluk” diyor makyöz. “Gözaltı. Sizde doğal var zaten. Biraz koyulaştırayım.”', 'reklam_evet'],
      [N, 'Yatağın yanında senin yaşlarında biri duruyor. Ördekli pijama, babanın montunun aynısı, banyo terliği. Koltuğunun altında ekmek. Sen. Ama sen değil.', 'reklam_hayir'],
      [N, 'Adı Ufuk. Oyuncu. Daha önce iki dizide cesedi oynamış. “Ucunu da yedim” cümlesini prova ediyor. “Uçunu da yedim.” “Ucunu dayedim.” “Ucunu da yeedim.” Hiçbiri sen değil.', 'reklam_hayir']],
      next: 'd1' },

    d1: { set: 'sariyer_sahil', on: ['necdet', 'mujgan'], tepki: [{ satir: 1, secenekler: [{ t: 'Martılar sanatçı.', y: 1, ifade: 'kahkaha', cevap: 'Sanatçı ama sendikalı.' }, { t: '(kovaya bak)', y: 0 }, { t: 'Bu kaç para?', y: -1, cevap: 'Fişi var. Merak etme.' }] }], lines: [
      [N, 'Bir adam elinde bir kovayla sahile iniyor. Kovada hamsi. Adam kovayı sallıyor, martılar geliyor. Bir, beş, yirmi.'],
      ['mujgan', 'Martı çekici. İki bin beş yüz lira. Fişi var mı?'],
      [N, 'Martı çekicisi cebinden buruşuk bir kâğıt çıkarıyor. El yazısı: “Martı. İki bin beş yüz.” Müjgan Hanım kâğıda uzun uzun bakıyor. İmzalıyor.'],
      [N, 'Bir yardımcı bir köpeği tasmayla getiriyor. Sarı, iri. Ucu’ya benziyor. Ama iki kulağı da dik. Kulağında küpe yok, boynunda deri tasma, tasmada pirinç bir isim: “PAŞA.”'],
      [N, '“Film köpeği” diyor yardımcı. “Üç reklam, bir dizi. Günlüğü altı bin.” Müjgan Hanım fiş defterine yazıyor. Kalemi biraz sert bastırıyor.'],
      [N, 'Ucu şu an fırının bodrumunda, un çuvallarının arasında. Hamdi Usta sabah ona bir sıcak ekmek vermiştir. Paşa’nın altı bin liralık günlüğünü bilmiyor.', 'ucu_sakla'],
      [N, 'Ucu şu an Sarıyer’de, buraya yirmi dakika uzaklıktaki barınakta. Bir kafeste. Paşa’nın altı bin liralık günlüğünü bilmiyor.', 'ucu_git'],
      [N, 'Ucu şu an evin paspasında, annenin koyduğu mama kabının yanında. Annen henüz izin kâğıdını imzalamadı. Paşa’nın altı bin liralık günlüğünü bilmiyor.', 'ucu_sahip'],
      ['necdet', 'Herkes yerine! Güneş geliyor! Bir yatak, bir uykusuz, bir köpek, yirmi martı. Hazır mısınız?']],
      next: 'd2' },

    d2: { set: 'sariyer_sahil', on: ['necdet', 'mujgan'], lines: [
      [N, 'Yatağa yatıyorsun. Kum çarşafın altından bile hissediliyor. Gözlerini kapatıyorsun. “Motor!” Gözlerini açıyorsun. Güneş tam o anda denizden çıkıyor.', 'reklam_evet'],
      [N, 'Ufuk yatağa yatıyor. “Motor!” Ufuk gözlerini açıyor. Bir ceset gibi açıyor. İki dizi deneyimi. Yönetmen “Kes!” diye bağırıyor. Güneş bekliyor. Güneş beklemez.', 'reklam_hayir'],
      [N, 'Paşa’ya bir ekmek veriyorlar. Paşa ekmeği almıyor. Ekmeğe bakıyor. Eğitmenine bakıyor. Paşa ekmek yemez, Paşa sadece somon yer.'],
      [N, 'Necdet Bey şezlongundan doğruluyor. Bir elinde termos, öbüründe bir kâğıt. Kâğıtta yeni bir cümle.'],
      ['necdet', 'Değişiklik! Gece buldum. “Ucunu da yedim. Ama uykumu yemem. Uykum Yatak.” Bunu söyleyeceksin. Daha güçlü. Bir de bir hareket, şöyle, iki el yanakta.'],
      [N, 'Necdet Bey iki elini yanağına koyuyor, gözlerini kapatıyor. Bir bebek gibi. Altmış üç yaşında, kumun üstünde.'],
      [N, 'Ufuk sana bakıyor. Yardım ister gibi. “Hocam, siz söyleyin bir” diyor. “Siz nasıl söylediniz? Ben bu cümlenin ruhunu bulamıyorum.”', 'reklam_hayir'],
      [N, 'Kameralar bekliyor. Martılar bekliyor. Paşa ekmeğe bakmaya devam ediyor. Ne yapacaksın?']],
      ipucu: 'Bir patronun cümlesi, bir de senin cümlen. Hangisinin kameraya girdiği, reklam yayınlanınca insanların kimi duyacağını belirler.',
      choices: [
        { t: 'Necdet Bey’in cümlesi. İki el yanakta. Tamam.', to: 'd2b', set: 'sahne_necdet' },
        { t: '“Ben şunu derdim: Ekmek almaya çıktım. Yatağa döndüm.”', to: 'd2b', set: 'sahne_kendi', guven: { mujgan: +1 }, adim: 'e4_cekim.sahne' }] },

    d2b: { set: 'sariyer_sahil', on: ['necdet', 'mujgan'], lines: [
      [N, '“Ucunu da yedim. Ama uykumu yemem.” İki el yanakta. Gözler kapalı. Necdet Bey alkışlıyor, yatarak. Yönetmen bir şey söylemiyor. Bir şey söylemek istiyor.', 'sahne_necdet'],
      [N, 'Ufuk iki elini yanağına koyuyor. Bir ceset gibi. Yine bir ceset. Necdet Bey yine alkışlıyor. Bu sefer daha az.', 'sahne_necdet'],
      [N, '“Ekmek almaya çıktım. Yatağa döndüm.” Bir sessizlik. Sonra yönetmen gülüyor. Sonra ses teknisyeni. Sonra martı çekicisi. Necdet Bey düşünüyor.', 'sahne_kendi'],
      ['necdet', 'Bu daha iyi. Kim yazdı bunu? Sen mi? Bunu da çekelim. İkisini de çekelim. Pazarlama karar versin. Pazarlama hiçbir şeye karar veremez ama.', 'sahne_kendi'],
      [N, 'Bir martı yatağın üstüne konuyor. Ayaklarıyla yastığa basıyor. Yönetmen bağırıyor: “Kesme! Kesme! Martı da oyunda!”'],
      [N, 'Paşa martıyı görüyor. Paşa’nın film eğitimi martıyı kapsamıyor. Tasmayı çekip koşuyor. Martı kalkıyor. Paşa yatağa atlıyor. Yatak kumun üstünde devriliyor.'],
      [N, 'Dört yastık havada. Çarşaf rüzgârda bir yelken gibi. Necdet Bey şezlongunda doğruluyor, ilk kez ayakta.'],
      ['necdet', 'Çekin bunu! Çekin! Bu bir reklam değil, bu bir mucize!']],
      next: 'd2c' },

    d2c: { set: 'sariyer_sahil', on: ['necdet'], lines: [
      [N, 'Yatağı yeniden kuruyorlar. Necdet Bey kumun üstünde, devrilen yatağın yanında, bağdaş kurmuş oturuyor. Takım elbiseyle. Seni yanına çağırıyor.'],
      ['necdet', 'Sana bir şey söyleyeyim mi? Ben otuz yıldır uyuyamıyorum. Gecede üç saat. Yatak satıyorum, uyuyamıyorum. Terzinin çocuğu çıplak gezer derler. Bu da öyle.'],
      [N, 'Necdet Bey bir avuç kum alıp parmaklarının arasından akıtıyor. Kum rüzgârda savruluyor, bir kısmı Paşa’nın üstüne.'],
      ['necdet', 'Pazartesi gecesi videonu izledim. Saat ikide. Üç kere izledim. Sonra uyudum. Altı saat. Otuz yılda ilk defa. Sabah kalkınca ilk iş seni çağırdım.'],
      ['necdet', 'Bu yüzden reklam istiyorum. Satış için değil sadece. Senin o hâlin, o “neyse ne” hâlin. İnsanı uyutuyor. Bunu satabilirsem huzurla ölürüm.'],
      [N, 'Necdet Bey kalkıyor. Pantolonundaki kumu silkeliyor. “Bunu kimseye söyleme” diyor. “Özellikle Müjgan Hanım’a. O beni hâlâ uyuyor sanıyor.”']],
      next: 'd3' },

    d3: { set: 'sariyer_sahil', on: ['mujgan'], lines: [
      [N, 'Sabah yedi. Çekim arası. Ekip simit dağıtıyor. Paşa’nın eğitmeni Paşa’yla tartışıyor, Paşa dinlemiyor. Necdet Bey arabasında, uyuyor.'],
      [N, 'Müjgan Hanım’ın çadırı. Kamp masası, fiş defteri, bir şişe su. Fişleri sen getiriyorsun. Martı, Paşa, yatak taşıma, iki yüz simit.'],
      [N, 'Müjgan Hanım bir fişe uzanırken telefonu masadan kayıyor. Kuma düşüyor. Ekranı yukarı bakıyor. Bir bildirim parlıyor.'],
      [N, 'Uygulamanın simgesi. Altında bir hesap adı. Hesap Kitap Mizah. Bir milyon yüz bin takipçi. “Yönetici olarak oturum açık.”'],
      [N, 'Bildirim: “Yeni mesaj · Viral Medya Hukuk: Paylaştığınız iskele videosunun bütün hakları müvekkilimize aittir. Kırk sekiz saat içinde kaldırmazsanız…”'],
      [N, 'Müjgan Hanım telefonu alıyor. Ekrana bakıyor. Sana bakıyor. Senin ekrana baktığını görüyor. Kumun üstünde ikiniz ve bir telefon.'],
      [N, 'On bir yıldır gülmeyen kadın. Bir milyon yüz bin kişiyi her gün güldüren kadın. Pazartesi akşamı, saat on dokuz sıfır ikide, senin videonu “Bugün işe gelmeyen arkadaş” yazısıyla paylaşan kadın.'],
      [N, 'Müjgan Hanım telefonu masaya ters koyuyor. Bir şey söylemiyor. Bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir sırrın üstünde duruyorsun. Onunla ne yaptığın, bu kadının bundan sonra senin yanında mı karşında mı duracağını belirler.',
      choices: [
        { t: '“Siz paylaştınız. Pazartesi. Neden?”', to: 'd4', set: 'mujgan_yuzles', adim: 'e4_cekim.mujgan' },
        { t: '“Ben bir şey görmedim. Fişler burada.” Fişleri bırak.', to: 'd4', set: 'mujgan_sir', guven: { mujgan: +1 }, adim: 'e4_cekim.mujgan' },
        { t: '“Kimseye söylemem. Ama o tutanak yırtılır. Bir de Cuma izinliyim.”', to: 'd4', set: 'mujgan_kullan', guven: { mujgan: -1 } }] },

    d4: { set: 'sariyer_sahil', on: ['mujgan'], tepki: [{ satir: 0, secenekler: [{ t: 'Altı yıl mı?', y: 0, cevap: 'Altı yıl, dört ay.' }, { t: 'Sizi okuyorum ben!', y: 1, ifade: 'gulumse', cevap: 'Biliyorum. Her gün beğeniyorsunuz.' }, { t: 'İnanmıyorum.', y: -1, cevap: 'Ben de inanmamıştım.' }] }], lines: [
      ['mujgan', 'Altı yıl önce boşandım. Akşamları eve gidince ses yoktu. Bir sayfa açtım. Fatura şakaları. KDV şakaları. Kimse gülmez sandım. Herkes güldü.'],
      [N, 'Müjgan Hanım konuşurken kumdan bir taş alıp avucunda çeviriyor. Kahve kupasına bakmıyor. İlk defa.'],
      ['mujgan', 'Pazartesi akşamı altıyı kırk geçe bir mesaj geldi. Bir hesaptan. “Kadraj Dışı.” Hiç gönderisi yok. Sadece o dik video. Bir de tek satır: “Sizin çalışanınız.”'],
      ['mujgan', 'Sizin çalışanınız. Biliyordu. Kim olduğunuzu, nerede çalıştığınızı, benim kim olduğumu. Kimse benim kim olduğumu bilmez. Necdet Bey bile.'],
      [N, 'Müjgan Hanım nefes alıyor. Taşı kuma bırakıyor.', 'mujgan_yuzles'],
      ['mujgan', 'Neden mi paylaştım? Çünkü komikti. Bu kadar basit. Sonra neden kaldırmadım? Çünkü bir milyon kişi güldü. Ben de güldüm. On bir yıl sonra ilk defa ofiste güldüm. Arşiv odasında. Gördünüz zaten.', 'mujgan_yuzles'],
      [N, 'Fişleri masaya bırakıp dönüyorsun. Arkandan Müjgan Hanım’ın sesi. Bir rica değil. Bir teşekkür değil. Başka bir şey.', 'mujgan_sir'],
      ['mujgan', 'Bekleyin. Görmediğiniz şeyi anlatayım. Çünkü birinin bilmesi lazım. Birinin, benim dışımda.', 'mujgan_sir'],
      [N, 'Müjgan Hanım sana uzun uzun bakıyor. Sonra fiş defterinden bir sayfa koparıyor. Üstüne yazıyor: “Tutanak iptal. M.” İmzalıyor. Uzatıyor.', 'mujgan_kullan'],
      ['mujgan', 'Pazarlığı iyi yaptınız. Muhasebeci gibi. Ama şunu bilin: ben de muhasebeciyim. Her şeyin bir karşılığı vardır. Bir gün ben de bir şey isteyeceğim.', 'mujgan_kullan'],
      [N, 'Müjgan Hanım telefonu çeviriyor. Viral Medya’nın mesajı. Altında bir sözleşme örneği. İskele videosunun haklarını “ilk çekenden” satın aldıklarını yazıyorlar. İlk çeken kim, yazmıyor.'],
      ['mujgan', 'İlk çeken. Videoyu çeken kişi bunu bir şirkete satmış. Sizden önce. Benden önce. Bu bir fatura gibi okunuyor. Önce satış, sonra teslim.']],
      next: 'd4b' },

    d4b: { set: 'sariyer_sahil', on: ['mujgan'], lines: [
      [N, 'Öğlen. Çekim bitti. Ekip kabloları sarıyor. Necdet Bey arabasında uyuyor, ağzı açık, termos kucağında. Şoför arabanın yanında sigara içiyor, “ilk defa uyuyor” diyor, şaşkın.'],
      [N, 'Müjgan Hanım kumun üstüne oturmuş. Ayakkabılarını çıkarmış. Siyah çoraplar, kumun içinde. Yanına oturuyorsun. Elinde iki simit. Birini sana uzatıyor. Fişsiz.'],
      ['mujgan', 'En sevdiğim gönderi neydi biliyor musunuz? Dört yıl önce. Bir fatura. Bir müşteri “Ruhum için bir yatak” diye not düşmüş. Altına yazdım: “KDV dahil mi?” İki yüz bin beğeni.'],
      ['mujgan', 'Kimseye söyleyemedim. Annem bile bilmiyor. Annem beni hâlâ “ciddi kızım” diye tanıtır. Ciddi kızı bir milyon kişiyi güldürüyor.'],
      [N, 'Müjgan Hanım simidinin ucunu koparıyor. Bakıyor. Yiyor. “Ucunu da yedim” diyor. Kendi kendine. Sonra gülüyor. Sahilde. Ayakkabısız. On bir yıl sonra.'],
      [N, 'Paşa uzaktan koşup geliyor. Müjgan Hanım’ın simidinin kalanına bakıyor. Somon yiyen köpek simide bakıyor. Müjgan Hanım simidi uzatıyor. Paşa alıyor. Eğitmeni uzaktan bağırıyor: “Paşa, gluten!”']],
      next: 'g4sohbet' },


    // Mini oyun (sohbet): dönüş minibüsünde Gamze fırından yazıyor.
    g4sohbet: { set: 'sokak', lines: [
      [N, 'Dönüş minibüsünde telefonun titriyor. Gamze. Fırından. Mesajın yarısı un gibi, yazım hataları beyaz beyaz.']],
      ipucu: 'Gamze sana reklamı değil fırını soruyor. Ona bugün fırını sorarsan, yarın fırın da seni sorar.',
      oyun: { tur: 'sohbet', kim: 'gamze', soru: 'Gamze fırından yazıyor.', akis: [
        ['gamze', 'ucu bugün üç kere kaçtı. üçünde de simitçiye'],
        ['gamze', 'reklamda yatak varmış. hamdi usta duydu. ekmek yatakta yenmez dedi'],
        { secenek: [
          { t: 'Hamdi Usta haklı. Ucu nasıl?', y: 1, cevap: [['gamze', 'ucu iyi. simitçi ona yarım simit verdi. ihanet']] },
          { t: 'Yatak değil, bir mucizeydi. Martılar...', y: 0, cevap: [['gamze', 'martı mucize değil. martı hırsız']] },
          { t: 'Gamze, yoruldum. Sonra.', y: -1, cevap: [['gamze', 'tamam. ünlüler yorulur']] }] },
        ['gamze', 'yarın sabah gelecek misin. hamur seni bekler'],
        { secenek: [
          { t: 'Gelirim. Dörtte. Hamura kızmadan.', y: 1, sonuc: 'yakin', cevap: [['gamze', 'tamam. kaşıma un bulaştırma bu sefer']] },
          { t: 'Yarın Maslak’a gidebilirim. Bilmiyorum.', y: -1, sonuc: 'uzak', cevap: [['gamze', 'maslakta fırın yok ama. neyse']] }] }],
        sonucMetni: { yakin: 'Gamze bir somun fotoğrafı atıyor. Ucu somunun yanında, gözleri yarı kapalı.', uzak: 'Gamze “görüldü”. Fırının ışığı bir yerde sönüyor.' } },
      choices: [
        { t: 'Gamze’ye yarın fırında olacağını söyledin.', to: 'g4sohbet_iyi', sonuc: 'yakin', set: 'g4_gamze_yakin', guven: { gamze: +1 }, adim: 'e4_yan.gamze' },
        { t: 'Gamze’ye bir şey söz vermedin.', to: 'g4sohbet_kotu', set: 'g4_gamze_uzak' }] },

    g4sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Saçında hâlâ kum. Ellerinde hamsi kokusu, martı çekicisinin kovasından.'],
      [N, 'Minibüsün camından Boğaz geçiyor. Yarın sabah dört. Hamur bekler.']],
      next: 'd5' },

    g4sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Maslak. Kat on dört. Bir sözleşme. Fırının unu bir yerde soğuyor.'],
      [N, 'Minibüsün camında kendi yüzün. Bir yatak reklamının yüzü.']],
      next: 'd5' },
    d5: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Akşam yedi. Sarıyer’den dönüş. Ekibin minibüsü seni Beşiktaş’ta bırakıyor. Saçında hâlâ kum, cebinde hâlâ kum, ayakkabında bir avuç Sarıyer.'],
      [N, 'Telefonda annenden bir mesaj: “Ben de hesap açtım. Nurhan Hoca. Edebiyat. İlk dersim: Ucunu da yedim, cümlenin öğeleri. Otuz bin takipçi oldum. Gurur duy.”'],
      [N, 'Altında bir video. Annen, sınıf tahtası gibi bir kartonun önünde, tebeşirle yazıyor: “UCUNU: belirtili nesne. DA: bağlaç. YEDİM: yüklem. ÖZNE: gizli. Gizli özne: benim çocuğum.”'],
      [N, 'Videonun altında on iki bin yorum. Biri yazmış: “Hocam keşke lisede siz olsaydınız.” Annen cevap vermiş: “Ben vardım. Sen gelmedin.”'],
      [N, 'Annen sana özelden bir daha yazıyor: “Ne diyorsun? Devam edeyim mi? Yarın ikinci ders: Ekmek almaya çıkmıştım, zaman kipi. Hazırlandım.”']],
      ipucu: 'Annen ilk kez senin hikâyene kendi sesiyle girdi. Ne cevap verdiğin, bu sesin bir gün kime karşı yükseleceğini belirler.',
      choices: [
        { t: '“Devam et hocam. Gizli özne gurur duyuyor.”', to: 'd5b', set: 'anne_destek', guven: { anne: +1 }, adim: 'e4_cekim.anne' },
        { t: '“Anne sil şunu. Bir ben yeterim bu evde.”', to: 'd5b', set: 'anne_sil', guven: { anne: -1 } }] },

    d5b: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Annen bir kalp gönderiyor. Bir dakika sonra yeni bir video: “İkinci ders. Konu: zaman kipleri. Gizli öznenin izniyle.”', 'anne_destek'],
      [N, 'Annen “görüldü”de bırakıyor. On dakika sonra video hâlâ yerinde. Altına yeni bir yorum eklemiş: “Silmiyorum. Edebiyat kimseden izin almaz.”', 'anne_sil'],
      [N, 'Beşiktaş’tan Üsküdar vapuru. Akşam yedi buçuk. Kapalı salonda bir çocuk seni görüyor, annesinin koluna dokunuyor. Annesi çocuğun elini indiriyor. “Rahat bırak” diyor. “Yorgun.”'],
      [N, 'Gamze’den bir mesaj: “Ucu iyi. Babam ona isim koydu. Ucu değil. Gece Bekçisi.” Altında bir fotoğraf: un çuvallarının üstünde uyuyan bir köpek.', 'ucu_sakla'],
      [N, 'Barınaktan bir otomatik mesaj: “Sahiplendirme başvurusu değerlendirme aşamasındadır. Başvuru sırası: 2.” İki. Hâlâ iki.', 'ucu_git'],
      [N, 'Annenden bir mesaj daha: “Köpek kapıda. İzin kâğıdını okudum. Üç sayfa. Daha düşünüyorum. Bu arada mamasını değiştirdim, eskisi tuzluydu.”', 'ucu_sahip'],
      [N, 'Gamze’den bir mesaj daha: “Ucu kâğıdın altında uyuyor. Sana bir somun ayırdım. Ucu yemesin diye üstüne oturdum.”', 'g4_gamze_yakin'],
      [N, 'Gamze’den mesaj yok. Fırın kapanmıştır. Son görülme: akşam altı.', 'g4_gamze_uzak'],
      [N, 'Sonra Doruk: “Neredesin? Kuzguncuk’a gel. Bir şey buldum. Videoda. Telefonda söylemem.”'],
      [N, 'Üsküdar’da iniyorsun. Kuzguncuk’a sahilden yürüyorsun. Deniz kenarında balık tutan üç adam. Biri dönüp sana bakıyor. Bir şey demiyor. Oltasını çekiyor. Boş.']],
      next: 'd6' },

    d6: { set: 'kuzguncuk', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Akşam sekiz. Kuzguncuk. Ahşap evler, mor salkımın kurumuş dalları, bir kilise, bir cami, bir sinagog, üçü de aynı sokağa bakıyor.'],
      [N, 'Doruk bir evin önünde bekliyor. Üç katlı, ahşap, yan yatmış. En üst katın penceresinde bir ışık. Pencereden bir mikrofon standı görünüyor.'],
      ['doruk', 'Kira on iki bin. Ev sahibi bugün aradı. “Ünlü olmuşsun, kira yirmi.” Bütün İstanbul ünlü olmamızı bekliyormuş, kirayı artırmak için.'],
      [N, 'Merdivenler gıcırdıyor. Her basamak başka bir notadan. Doruk “Bu bir şarkı” diyor. “Ezberledim. Gece eve gelince çalıyorum.”']],
      next: 'g4ara' },

    // Mini oyun (ara): Doruk çay koymaya inince çatı odası.
    g4ara: { set: 'kuzguncuk_oda', mood: 'gece', lines: [
      [N, 'Çatı katına çıkıyorsunuz. Doruk “Çay koyayım, sonra göstereceğim” deyip merdivene dönüyor. Basamaklar onu notalarla indiriyor.'],
      [N, 'Odada bir dakika yalnızsın. Doruk videoda bir şey bulduysa, bu oda da bir şey biliyordur.']],
      ipucu: 'Bir kameramanın eşyası sandıkta durur. Bir arkadaşın yüzü ise duvarda, çoğu zaman kadrajın dışında.',
      oyun: { tur: 'ara', soru: 'Doruk dönmeden odaya bak.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'sandik', ad: 'Sandık', t: 'Sandığın üstünde kablolu bir kulaklık. Ucu ezik, kablosu bantlı. Doruk kablosuz kullanır. Bu başkasının.' },
          { yer: 'tablo', ad: 'Küçük tablo', t: 'Çerçevede üç yıl önce, ilk iskele videosu. Doruk gülüyor. Kadrajın kenarında bir el, kamerayı tutan. Yüz yok.' },
          { yer: 'kiris', ad: 'Tavan kirişi', bos: true, t: 'Kirişe başını vuruyorsun. Doruk aşağıdan sesleniyor: “Kiriş! Kiriş var!” Geç kaldı.' },
          { yer: 'kilim', ad: 'Kilim', bos: true, t: 'Kilimin üstünde Pamuk’un tüyleri. Bembeyaz. Odanın asıl kiracısı belli.' },
          { yer: 'afis', ad: 'Eski afiş', bos: true, t: 'Duvarda eski bir film afişi. Altına biri kalemle yazmış: “Bir gün biz de.” El yazısı Doruk’unki değil.' }],
        sonucMetni: { tamam: 'Kulaklığı sandığa geri koyuyorsun, tam aynı yere. Merdivende çay bardaklarının sesi.', eksik: 'Merdivende çay bardaklarının sesi. Doruk dönüyor. Eline bir şey almadın.' } },
      choices: [
        { t: 'Odada bir kulaklık buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_kulaklik', adim: 'e4_cekim.oda' },
        { t: 'Odada bir şey bulamadın.', to: 'g4ara_kotu', set: 'g4_oda_bos' }] },

    g4ara_iyi: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'Kulaklık mı? Berk’in. Hep burada unutur. Ben kablolu kullanmam, kablo kadraja girer.'],
      [N, 'Doruk çayları masaya bırakıyor. Ekranı açıyor. Elindeki bardağı bırakmıyor.']],
      next: 'd7' },

    g4ara_kotu: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'Kirişe vurdun değil mi? Herkes vurur. Pamuk bile vurdu bir kere.'],
      [N, 'Doruk çayları masaya bırakıyor. Ekranı açıyor.']],
      next: 'd7' },
    d7: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk'], tepki: [{ satir: 1, secenekler: [{ t: 'Göster.', y: 1, cevap: 'Bak. Dikkatli bak.' }, { t: '(ekrana eğil)', y: 0 }, { t: 'Yine mi video?', y: -1, cevap: 'Son video. Söz.' }] }], lines: [
      [N, 'Çatı katı. Eğik tavan, bir yatak, bir masa, masanın üstünde iki ekran. Duvarda yumurta kolisinden ses yalıtımı. Pamuk bir standa takılmış, uyuyor.'],
      ['doruk', 'Bütün gün o dik videoya baktım. Kare kare. Sahte hesabın yayınladığı uzun versiyon dahil. Şimdi bak.'],
      [N, 'Doruk videoyu durduruyor. İskele. Sen, ördekler. Ve kadrajın sağ kenarında, yarım, bir sırt. Kıvırcık bir ense. Doruk’un ensesi.'],
      ['doruk', 'Ben buradayım. Kadrajın içinde. Yani çeken benim solumda. Arkamda. Bir buçuk metre.'],
      [N, 'Bir kare ileri. Yerde, iskelenin taşlarında, bir gölge. Bir insan gölgesi. Bir eli yukarıda, telefonu tutuyor. Öbür eli aşağıda, bir şey tutuyor, büyük, köşeli. Bir kamera.'],
      ['doruk', 'Bir elinde telefon, bir elinde kamera. O sabah iki şey birden tutan tek kişi vardı.'],
      [N, 'Bir kare daha. Gölgenin başından iki ince çizgi sarkıyor, boynuna doğru. Kulaklık. Kablolu kulaklık. Kimse artık kablolu kulaklık takmıyor.'],
      [N, 'Sandıktaki kablolu kulaklık geliyor aklına. Ucu ezik, kablosu bantlı. Az önce elindeydi.', 'g4_kulaklik'],
      [N, 'Az önce bu odada bir şey aramış, bulamamıştın. Şimdi ekranda buluyorsun.', 'g4_oda_bos'],
      [N, 'Doruk ekrandan dönmüyor. Elini ağzına götürüyor. Bıraktığı yarım simit masanın kenarında. Sonra kalkıyor.'],
      ['doruk', 'Berk. Üç yıldır benimle. Kameramı o taşıyor. Adını açıklamaya yazmadım diye mi? Bu yüzden mi?']],
      next: 'd8', delil: 'aci' },

    d8: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk', 'berk'], sure: 10, lines: [
      [N, 'Kapı çalıyor. Doruk açıyor. Berk. Elinde bir poşet. İçinde iki lahmacun, iki ayran. Her perşembe getirir, Doruk sana fısıldıyor. Bugün perşembe.'],
      [N, 'Berk seni görüyor. Poşet elinde duruyor. Ekrana bakıyor. Donmuş kare: yerde bir gölge, iki kablo.'],
      ['berk', 'Ne bu?'],
      ['doruk', 'Sen söyle. Sen çektin. Hesap Kitap’a sen gönderdin. Viral Medya’ya sen sattın. Ben üç gündür kimin yaptığını arıyorum, sen bana lahmacun getiriyorsun.'],
      [N, 'Berk poşeti yere bırakıyor. Ayranlar devriliyor. Kimse kaldırmıyor. Berk’in kulaklıkları boynunda. Kablolu. Aynı iki çizgi.'],
      ['berk', 'Ben… Abi, ben üç yıldır senin arkanda duruyorum. Kadrajın dışında. Üç yıl. Bir kere bile adımı yazmadın. Kamera: Berk. İki kelime.'],
      ['berk', 'O sabah videoyu çektim, tamam. Kendime çektim. Akşam oturdum, kanal on bir bin, ben hiçbir şey. Bir mizah sayfasına gönderdim. Anonim. Ne olur dedim. Bir şey olmaz dedim.'],
      [N, 'Berk duruyor. Bir şey daha söyleyecek. Yutkunuyor. Doruk’a bakmıyor. Sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir itiraf yarıda kaldı. Nasıl dinlediğin, bu çocuğun geri kalanını bir gün sana mı yoksa başkasına mı anlatacağını belirler.',
      choices: [
        { t: '“Viral Medya. Onlara sattın mı? Kaça? Söyle.”', to: 'd8b', set: 'berk_bastir', guven: { doruk: +1 } },
        { t: 'Sus. Yere düşen ayranı kaldır. Berk’e bir tane uzat.', to: 'd8b', set: 'berk_dinle', adim: 'e4_cekim.berk', varsayilan: true }] },

    d8b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk', 'berk'], lines: [
      [N, 'Berk’in yüzü sertleşiyor. “Sana ne?” diyor. “Senin videon değil ki. Senin yüzün sadece.” Kapıya dönüyor. Kulaklığının kablosu kapının koluna takılıyor, çekiyor, kopuyor.', 'berk_bastir'],
      [N, 'Merdivenin notaları aşağı iniyor. Hızlı. Yanlış notalar. Kapı çarpıyor. Yerde kopmuş bir kulaklık kalıyor.', 'berk_bastir'],
      [N, 'Ayranı kaldırıyorsun. Kapağı sağlam. Berk’e uzatıyorsun. Berk alıyor. Bir süre tutuyor. “Üç yıl” diyor bir daha. “Üç yıl kimse bana bir şey uzatmadı.”', 'berk_dinle'],
      [N, 'Berk bir şey söylemek üzere. Telefonu titriyor. Ekrana bakıyor. Yüzü değişiyor. “Gitmem lazım” diyor. “Gitmem lazım, söz vermiştim.” Kime, söylemiyor. Merdivenin notaları aşağı iniyor, yavaş.', 'berk_dinle'],
      [N, 'Doruk pencereden bakıyor. Sokakta Berk koşuyor. Köşede siyah bir araba. Kapısı açılıyor. Berk binmiyor. Duruyor. Arabanın içinden biri bir şey söylüyor. Berk başını sallıyor. Yürüyor. Araba gidiyor.'],
      ['doruk', 'O arabayı tanıyorum. Salı akşamı iskelede bekleyen araba.']],
      next: 'd9' },

    d9: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Doruk yatağın kenarına oturuyor. Lahmacunu açıyor. Soğumuş. Yarısını sana veriyor. Soğuk lahmacun, oda, yumurta kolileri.'],
      ['doruk', 'Sana bir şey söylemedim. Tuna bugün aradı. Bana ayrı bir teklif yaptı. Kanalı istiyor. Altı yüz bin abone. İki yüz elli bin lira. Peşin.'],
      ['doruk', 'Kira yirmi oldu. Babamın emekli maaşı on yedi. Pamuk’un tüyleri dökülüyor, yenisi dört bin. İki yüz elli bin bir yıl demek.'],
      [N, 'Doruk lahmacunun kenarını koparıyor. Ucunu. Yemiyor. Elinde tutuyor.'],
      ['doruk', 'Ama kanal giderse ben de giderim. İskelede soru sormaya devam ederim, ama soruları onlar seçer. Ne diyorsun? Gerçekten. Senin hayatın ama benim de hayatım.']],
      ipucu: 'Bir kira, bir kanal, iki yüz elli bin. Ne söylediğin, yarın sabah Doruk’un hangi kapıdan gireceğini belirler.',
      choices: [
        { t: '“Al. Kiran ödenir. Kimse seni yargılamaz. Ben de.”', to: 'd10', set: 'doruk_destek', adim: 'e4_yan.doruk' },
        { t: '“Alma. Bu adam seni de satın alır, beni de.”', to: 'd10', set: 'doruk_vazgec', guven: { doruk: +1 } },
        { t: '“Yarın ben Maslak’a gidiyorum. Beraber gidelim. Beraber okuyalım.”', to: 'd10', set: 'doruk_birlikte', guven: { doruk: +1 }, adim: 'e4_yan.doruk' }] },

    d10: { set: 'kuzguncuk', mood: 'gece', on: ['doruk'], son: true, lines: [
      [N, 'Doruk bir süre bir şey söylemiyor. Sonra başını sallıyor. “Sağ ol” diyor. Kimsenin onu yargılamayacağına inanmıyor. Ama senin yargılamayacağına inanıyor. Belki.', 'doruk_destek'],
      [N, 'Doruk bir süre sana bakıyor. Sonra lahmacunun ucunu yiyor. “Haklısın” diyor. “Haklısın ama kira haklı değil.” Gülüyorsun. İkiniz de.', 'doruk_vazgec'],
      [N, 'Doruk gülümsüyor. Elini uzatıyor. Tokalaşıyorsunuz. Sonra tokalaşmanın ne kadar resmi olduğunu fark edip gülüyorsunuz. “Beraber” diyor. “Okuyamazsam sen okursun. Sen muhasebecisin.”', 'doruk_birlikte'],
      [N, 'Gece on bir. Kuzguncuk sokağı. Doruk seni kapıya kadar geçiriyor. Yerde kopmuş bir kulaklık kablosu, birinin ayakkabısından düşmüş bir parça.', 'berk_bastir'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numara değil artık. Tuna. Kaydetmediğin halde adı çıkıyor. Bir şekilde.'],
      [N, 'Tuna’dan mesaj: “Sözleşmen hazır. Yarın on bir, Maslak, kat on dört. Gelmezsen bir sonraki videoyu sen değil, ben seçerim.”'],
      [N, 'Bir video eki var. Açıyorsun. Üç saniye. İskele değil. Bir mutfak. Senin mutfağın. Annen ocağın başında, sırtı dönük. Pencereden çekilmiş. Dün akşam.']],
      gelecek: 'Maslak’ta on dördüncü kat, cam bir oda, imzalanmamış bir sözleşme; bir de bir patent ofisinde sabah sekiz on ikiye yazılmış bir tarih.' }
  }
};
