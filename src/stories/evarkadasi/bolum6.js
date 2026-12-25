import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 6: "Otogardan Gelen"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Salı. Annen Harem'de: dört poşet, börek, Ece'ye otobüste örülmüş yeşil hırka (annenin annesi köyde fırıncıydı). Kira zarfı
// (18.000 TL) çekmecede. Kaan bütün gün Umut'la vapurda. Saniye Teyze'nin defteri: "11.05 T. tık tık, sakız, yukarı / 11.38
// aşağı, hızlı, kapıyı açık bıraktı." Zarf yok. Herkes Kaan'a bakıyor. Gece 03.12 Kaan gider.
// Mekânlar: iskele (Harem), ev, sokak (çarşı), apartman.
// Önceki bölümlerden okunanlar: k5_nevzat_anlat / k5_nevzat_sakla, k5_avukat_dogru / k5_avukat_gizle, k4_kaan_sakla / k4_kaan_aile,
//   k4_hulya_yaz, k2_ece_birak.
// Büyük kararlar: k6_anne_dogru / k6_anne_yalan (f1, Kaan kim), k6_kaan_inan / k6_kaan_suphe (f8, "Bana inanıyor musun?").
// Genişletme (2026-12): f1k annenin yeni vişne reçeli (g6_recel_kaan / g6_recel_ortak -> f9) · f3s iskele simitçisi Kaan'ı hatırlıyor
// (g6_simitci_saat / g6_simitci_al -> f8) · f5b Ece'nin kapı kolundaki iz (g6_ece_uyan / g6_kol_foto / g6_kol_sil -> f6) · f7y annen
// nerede yatacak (g6_yatak_yer / g6_yatak_yan -> f9) · f5n Nevzat Bey'i geri ara (g6_nevzat_ara / g6_nevzat_bekle -> f7) · f7u balkonda
// Umut'un sorusu, cumartesi kaydı (g6_umut_evet / g6_umut_sonra2 -> f7k, f9).
// Mini oyunlar: g6umut Umut vapurdan yazıyor (sohbet) · g6ara evde ne değişmiş (ara).

export const cast = {};

const G = 'bahce';

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Noterden ihtar geldi: 31 Aralık’ta tahliye, dördüncü madde. Avukat Leyla’nın soruları: kim, ne zaman, hangi anahtarla?'],
    ['Leyla’ya Kaan’ı anlattın.', 'k5_avukat_dogru'],
    ['Leyla’dan Kaan’ı sakladın.', 'k5_avukat_gizle'],
    ['Nevzat Bey’e kırmızı ipin boş olduğunu söyledin. Tolga telefonlarını açmıyor.', 'k5_nevzat_anlat'],
    ['Kırmızı ipin boş olduğunu Nevzat Bey’e söylemedin. Fotoğrafı sende.', 'k5_nevzat_sakla'],
    ['Tolga, Kaan’ın ve salonunun fotoğraflarını yolladı. Annen İzmir’den yola çıktı.']],
  gorevler: [
    { id: 'e6_zarf', ad: 'Zarfın peşinde', alt: 'Kira zarfı çekmecedeydi. Akşam yok. Herkes aynı çocuğa bakıyor.',
      adimlar: [{ id: 'defter', ad: 'Saniye Teyze’nin defterini oku' }, { id: 'iz', ad: 'Evdeki izi bul' }, { id: 'umut', ad: 'Umut’a yaz' },
        { id: 'sakin', ad: 'Kaan’ı suçlamadan dinle' }], gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor.' } }],
  nodes: {
    g6soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam altı. Mutfak çekmecesi açık duruyor. İçinde kalemler, faturalar, bir pil.'],
      [N, 'Sabah oraya koyduğun beyaz zarf yok. On sekiz bin lira, iki kişinin bir aylık kirası.'],
      [N, 'Çekmecenin dibinde yalnızca üçgen katlanmış gümüş bir sakız kâğıdı kalmış.']],
      next: 'f0' },

    f0: { set: 'iskele', mood: 'safak', bolum: 'Bölüm 6 · Otogardan Gelen', on: ['anne'], lines: [
      [N, 'Salı sabahı, saat sekiz. Harem otogarı. Annen otobüsten dört poşetle iniyor; poşetlerin biri börek kokuyor.'],
      ['anne', 'Zayıflamışsın. Yemek yemiyorsun. Ben biliyordum. Al şunu, ağır değil. Ağır. Al.'],
      [N, 'Sana sarılıyor, sonra geri çekilip yüzüne bakıyor. Bir şey arıyor; ne aradığını bulamayınca yine sarılıyor.'],
      ['anne', 'Ev arkadaşın evde mi? Annesinin numarasını aldın mı? Aldın mı? Almadın.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Hoş geldin anne.', y: 1, cevap: 'Hoş buldum. Poşeti düşürme.' }, { t: '(poşeti al)', y: 0 }] }],
      next: 'f0b' },

    f0b: { set: 'iskele', mood: 'safak', on: ['anne'], soru: 'Annen soruyor: “Biri var mı?”', lines: [
      [N, 'Kadıköy’e giden vapurda annen cam kenarına oturuyor. Martılara simit atan bir çocuğa uzun uzun bakıyor.'],
      ['anne', 'Baban selam söyledi. Söylemedi aslında, ben söylüyorum. Ama yüzünden belliydi.'],
      [N, 'Sonra sana dönüp sesini alçaltıyor. Vapurun motoru bütün sözleri yutacak kadar gürültülü değil.'],
      ['anne', 'Bir şey soracağım, kızma. Biri var mı? Yani... seni arayan, soran biri. Sesin değişmiş telefonda.']],
      ipucu: 'Annen kalbini soruyor. Verdiğin isim, onun bu şehre bakışını değiştirebilir.',
      choices: [
        { t: '“Yan komşu. Umut. Ses işi yapıyor.”', to: 'f0c', set: 'anne_umut', guven: { umut: +1 } },
        { t: '“Kafede biri var. Ege. Önlüğünü hep ters bağlıyor.”', to: 'f0c', set: 'anne_ege', guven: { ege: +1 } },
        { t: '“Şimdilik yok anne.”', to: 'f0c', set: 'anne_yok' }] },

    f0c: { set: 'iskele', mood: 'safak', on: ['anne'], lines: [
      ['anne', 'Ses işi mi? Ne demek ses işi? Şarkıcı mı? Değil mi? Neyse. Komşu iyi. Yakın. Kavga edince kaçacak yer yok. İyi.', 'anne_umut'],
      ['anne', 'Önlüğünü ters bağlayan çocuk mu? Biri ona önlük bağlamayı öğretmeli. Sen öğret.', 'anne_ege'],
      ['anne', 'Şimdilik. Peki. Şimdilik iyi bir kelime. İçinde bir kapı var.', 'anne_yok'],
      [N, 'Vapur Kadıköy’e yanaşıyor. Annen poşetlerden ikisini sana, ikisini kendine alıyor. Yokuşu dinlenmeden çıkıyor.']],
      next: 'f1' },

    f1: { set: 'ev', mood: G, on: ['anne', 'ece', 'kaan'], lines: [
      [N, 'Kapıyı açınca Ece mutfakta, fırından yeni gelmiş. Saçları bonenin altından çıkmış, kollarında un.'],
      [N, 'Annen Ece’nin ellerine bakıyor. Yanıklara, una. Sonra gözlerine. “Sen fırıncısın” diyor. Soru değil.'],
      ['ece', 'Ben... evet. Gece Fırını. Hamurcuyum.'],
      ['anne', 'Benim annem de fırıncıydı. Köyde. Taş fırın. Elleri tam böyleydi. Gel buraya.'],
      [N, 'Annen Ece’yi bağrına basıyor. Ece’nin kolları bir an havada kalıyor, sonra yavaşça annenin sırtına iniyor.'],
      [N, 'Annen dördüncü poşetten yeşil bir hırka çıkarıyor. “Otobüste ördüm” diyor. “Senin için. Ölçünü bilmiyordum, tahmin ettim.” Ece’nin sesi çıkmıyor.'],
      [N, 'Sonra annen salona dönüyor. Kanepede battaniyenin altında gri kapüşonlu biri yatıyor. Annen kaşlarını çatıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(gülümse)', y: 1 }, { t: 'Anne...', y: 0, cevap: 'Sus. Sarılıyorum.' }] }],
      next: 'f1b' },

    f1b: { set: 'ev', mood: G, on: ['anne', 'ece', 'kaan'], soru: 'Annen soruyor: “Bu çocuk kim?”', lines: [
      ['anne', 'Bu kim? Bu evde iki kişi oturuyor demiştin. Banyoda üç diş fırçası var, gördüm.'],
      [N, 'Kaan doğruluyor, battaniyeyi omzunda tutuyor. Ece’ye bakıyor. Ece sana bakıyor.'],
      [N, 'Annen kayıp ilanını görmemiştir. Ama Saniye Teyze’yle telefonda konuşuyor. Ne dersen, İzmir’de de aynı gün bilinecek.']],
      ipucu: 'Annen bu evin güvenli olup olmadığına bu cevapla karar verecek. Ece’nin sırrı da senin ağzında.',
      choices: [
        { t: '“Ece’nin kardeşi, Kaan. Evden kaçtı, hastalandı, burada iyileşiyor. Ailesi bilmiyor.”', to: 'f1r', set: 'k6_anne_dogru', guven: { kaan: +1 },
          buyuk: 'Annene Kaan’ı olduğu gibi anlattın. Bu evde artık annenden saklanan bir şey yok.' },
        { t: '“Ece’nin kuzeni. Birkaç günlüğüne misafir.”', to: 'f1r', set: 'k6_anne_yalan', guven: { ece: +1 },
          buyuk: 'Annene Kaan’ın misafir bir kuzen olduğunu söyledin.' }] },

    f1r: { set: 'ev', mood: G, on: ['anne', 'ece', 'kaan'], lines: [
      [N, 'Annen bir süre susuyor. Sonra Kaan’ın alnına elini koyuyor, ateşine bakıyor.', 'k6_anne_dogru'],
      ['anne', 'Kaçmak. Ben de kaçtım bir kere, on altı yaşında. Bir gece. Sabah döndüm. Babam kapıda bekliyordu. Bir şey demedi. Ömür boyu demedi.', 'k6_anne_dogru'],
      ['anne', 'Annen biliyor mu, oğlum? Bilmiyor. Bilmeli. Ama önce börek. Hasta çocuk aç kalmaz.', 'k6_anne_dogru'],
      [N, 'Annen Kaan’a bir baştan bir daha bakıyor. “Kuzen” diyor, kelimeyi tartar gibi. Sonra börek tepsisini açıp ona en büyük dilimi uzatıyor.', 'k6_anne_yalan'],
      ['anne', 'Kuzensen ye. Kuzenler aç gezmez.', 'k6_anne_yalan'],
      [N, 'Ece Kaan’ın yanına oturup omzuna yaslanıyor. Bir buçuk yıldır kimseye bu kadar yakın oturmamış gibi.', 'k2_ece_birak'],
      [N, 'Annen üçüncü poşetten bir kavanoz çıkarıyor. Vişne reçeli. Kapağına kendi el yazısıyla “İstanbul’a” diye bir etiket yapıştırmış.']],
      next: 'f1k' },

    // Ek sahne (önceki olay): annenin yeni vişne reçeli. Karşılığı f9'da, Kaan'ın notunun yanında.
    f1k: { set: 'ev', mood: G, on: ['anne', 'kaan'], soru: 'Reçeli ne yapacaksın?', lines: [
      ['anne', 'Geçen sefer gönderdiğim iki günde bitmiş. Saniye söyledi. Demek ki sevilmiş.'],
      [N, 'Kaan kanepeden kavanoza bakıyor, sonra hemen başka yere. İlk kavanozu kimin bitirdiğini bu odada en iyi o biliyor.'],
      [N, 'Annen kavanozu sana uzatıyor. Kahvaltıdan sonra kira zarfını hazırlayacaksınız; Nevzat Bey yarın alacak.']],
      ipucu: 'Bu evde ilk reçel bir sırdı. İkincisinin kime ait olduğunu sen söyleyeceksin.',
      choices: [
        { t: 'Kavanozu Kaan’a uzat: “Bu seferki senin.”', to: 'f2', set: 'g6_recel_kaan' },
        { t: 'Buzdolabına koy, üstüne yaz: “Ortak.”', to: 'f2', set: 'g6_recel_ortak' }] },

    f2: { set: 'ev', mood: G, on: ['ece', 'kaan'], soru: 'Kira zarfını nereye koyacaksın?', lines: [
      [N, 'Kaan kavanozu iki eliyle alıyor, etiketine bakıyor. “Bunu yemem” diyor. “Saklarım.” Kavanozu kanepenin yanına, battaniyesinin dibine koyuyor.', 'g6_recel_kaan'],
      [N, 'Kavanozun kapağına keçeli kalemle “Ortak” yazıp buzdolabına koyuyorsun. Kaan yazıya uzun uzun bakıyor, sonra başını sallıyor.', 'g6_recel_ortak'],
      [N, 'Zarfı kapatıp üstüne “Kira, Ekim” yazıyorsun. On sekiz bin lira. İçin rahat değil; bu evin anahtarı başka birinde de var.'],
      [N, 'Umut kapıyı tıklatıyor. Kaan’ı bütün gün vapurla gezdirecek; ev boş kalmasın, Kaan da bir gün güneş görsün diye.'],
      ['kaan', 'Vapur! Bir aydır çatının penceresinden vapurlara bakıyorum. Sonunda bineceğim.'],
      ['ece', 'Ben uyuyacağım. Gece vardiyası. Kimse kapıyı çalmasın.']],
      ipucu: 'Bu evde bir yabancının anahtarı var. Zarfı sakladığın yer, onu kimin bulacağını değiştirmez belki, ama nasıl bulduğunu değiştirir.',
      choices: [
        { t: 'Mutfak çekmecesine koy. Her zamanki yerine.', to: 'f2b', set: 'zarf_cekmece' },
        { t: 'Buzdolabının üstüne, mıknatısın altına.', to: 'f2b', set: 'zarf_dolap' },
        { t: 'Kendi odanda, kitaplığın arkasına.', to: 'f2b', set: 'zarf_oda' }] },

    f2b: { set: 'apartman', mood: G, on: ['kaan', 'umut'], soru: 'Kaan kapıda. Ne vereceksin?', lines: [
      [N, 'Kaan Umut’un arkasından sahanlığa çıkıyor. Kapüşonunu iki kez takıp çıkarıyor; dışarı çıkmaya alışık değil.'],
      ['umut', 'Akşam beşte buradayız. İskeleler, vapur, martılar. Bir de... bir şey soracağım sana. Sonra. Yüz yüze.'],
      ['kaan', 'Simit alırım. Kendi parama. Seksen lira biriktirdim, çatıda, bir çorabın içinde.'],
      [N, 'Kaan çorabı cebinden çıkarıp gösteriyor. İçinde bozuk paralar şıngırdıyor. Umut gülmemek için dudağını ısırıyor.']],
      ipucu: 'Kaan haftalardır ilk kez gün ışığında gezmeye çıkıyor. Ona verdiğin şey küçük ama akşama kadar cebinde kalacak.',
      choices: [
        { t: 'Atkını Kaan’ın boynuna dola: “Vapurda rüzgâr olur.”', to: 'f2c', set: 'kaan_atki', guven: { kaan: +1 } },
        { t: 'Umut’a göz kırp: “Ona göz kulak ol.”', to: 'f2c', set: 'umut_goz', guven: { umut: +1 } }] },

    f2c: { set: 'apartman', mood: G, on: ['kaan', 'umut'], lines: [
      [N, 'Kaan atkıyı iki kez dolayıp burnuna kadar çekiyor. “Seninki kokuyor” diyor. “Kahve.” Sonra koşarak merdiveni iniyor.', 'kaan_atki'],
      [N, 'Umut başparmağını kaldırıyor. Kaan önden, o arkadan; otuz dokuzuncu basamağı ikisi de atlıyor.', 'umut_goz']],
      next: 'f3' },

    f3: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Saat on bire doğru annenle Kadıköy çarşısına iniyorsun. Ece odasında uyuyor. Kaan Umut’la vapurda.'],
      [N, 'Annen her tezgâhta duruyor, her fiyatı tek tek İzmir’dekiyle karşılaştırıyor. Balıkçının önünde fiyatı duyunca yüksek sesle “Hıh” diyor.'],
      ['anne', 'Bak, söyleyecektim. Burak’ın bankasında bir yer açılmış. Mülakat perşembe. Online da olurmuş. Cuma sabah dokuzda dönüş biletim var. Koltuk on yedi, yanı boş.'],
      [N, 'Çantasından bir bilet çıkarıp gösteriyor. İkinci bir bilet. Senin adına.'],
      ['anne', 'Zorla değil. Ama düşün. Kira artıyor, ev sahibi seni atıyor, ev arkadaşın fırında gece çalışıyor. Ben anneyim, düşünürüm.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne, olmaz.', y: 0, cevap: 'Olmaz deme. Düşünürüm de.' }, { t: '(bilete bak)', y: 0 }, { t: 'Düşünürüm.', y: 1, cevap: 'Düşün. Ben de dua ederim.' }] }],
      next: 'f3s' },

    // Ek sahne (gizem): iskele simitçisi Kaan'ı hatırlıyor. Karşılığı f8'de, balkonda.
    f3s: { set: 'iskele', mood: G, on: ['anne'], soru: 'Simitçiye ne soracaksın?', lines: [
      [N, 'Çarşıdan sonra iskelenin önünden geçiyorsunuz. Simitçi seni görünce tezgâhının arkasından el sallıyor.'],
      [N, '“Kapüşonlu çocuğun arkadaşı değil misin?” diyor. “Bugün geldi. Bir çorap dolusu bozuk parayla bütün veresiyesini ödedi. Yanında kulaklıklı bir delikanlı vardı.”'],
      [N, 'Annen sana bakıyor, simitçiye bakıyor. “Ne çocuğu?” diye sormuyor; simidin fiyatını soruyor. İzmir’le karşılaştırıp burnunu kırıştırıyor.']],
      ipucu: 'Bu adam bugün Kaan’ı gördü. Saatini sorarsan elinde bir sözden fazlası olabilir.',
      choices: [
        { t: '“Saat kaçtı usta? Hatırlıyor musun?”', to: 'f3b', set: 'g6_simitci_saat' },
        { t: 'Annene iki simit al. Bir şey sorma.', to: 'f3b', set: 'g6_simitci_al' }] },

    f3b: { set: 'kafe', mood: G, on: ['anne', 'ege'], lines: [
      [N, 'Dönüşte annen Fincan’ı görmek istiyor. Ege tezgâhta, önlüğü yine ters. Anneni görünce düzeltmeye çalışıyor, beceremiyor.'],
      ['ege', 'Hoş geldiniz teyze! Size bir kahve yapayım. Kalpli. Yani kalp gibi bir şey.'],
      [N, 'Köpükte yine bir patates çıkıyor. Annen fincanı çevirip bakıyor, bir şey demiyor, içiyor.'],
      ['anne', 'Bizim evde bir buzdolabı vardı, otuz yıl çalıştı. Ona Ahmet derdik. Senin makinen de öyle homurdanıyor. Adı ne?'],
      ['ege', 'Dede. Sevim Abla koydu. Ama ben artık Ahmet diyeceğim. Sizin hatırınıza.'],
      [N, 'Annen bütün gün ilk kez gülüyor. Ege bunu görüyor ve sana göz kırpıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Ciddiyim ama. Ahmet.' }, { t: '(annene bak)', y: 0 }] }],
      next: 'g6umut' },

    // Mini oyun (sohbet): Umut vapurdan yazıyor, annen yanında.
    g6umut: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Tam o anda telefonun titriyor. Ekranda “Umut.” Annen ekrana bakıyor, sonra sana. Kaşı bir milim kalkıyor.']],
      ipucu: 'Umut bütün gün Kaan’ı vapurda gezdiriyor. Ona ne yazarsan, akşam kapıda o yüzle duracak.',
      oyun: { tur: 'sohbet', kim: 'umut', soru: 'Umut vapurdan yazıyor. Annen yanında.', akis: [
        ['umut', 'yirmi bir martı. kaan sayıyor. her birine nota veriyor'],
        ['umut', 'biri fa diyez. biri mi bemol. biri simitimi aldı, ona not vermedi'],
        { secenek: [
          { t: 'Haha. Kaan’a söyle, simit hırsızına sıfır.', y: 1, cevap: [['umut', 'söyledim. kaan dedi ki sıfır da bir nota. sessizlik']] },
          { t: 'Güzel. Annem geldi bu arada.', y: 0, cevap: [['umut', 'annen mi? hoş geldi. börek var mı. şaka. var mı']] },
          { t: 'Şu an meşgulüm.', y: -1, cevap: [['umut', 'tamam']] }] },
        ['umut', 'akşam beşte getiririm onu. bir de bişey soracağım ama yüz yüze'],
        { secenek: [
          { t: 'Beşte kapıdayım.', y: 1, cevap: [['umut', 'iyi. ben de kapıdayım. hep yan kapıdayım zaten']] },
          { t: 'Ne soracaksın?', y: 0, cevap: [['umut', 'yüz yüze dedim. duvardan sorulmaz bazı şeyler']] }] }],
        sonucMetni: { iyi: 'Umut bir martı fotoğrafı atıyor. Martının ağzında bir simit. Annen fotoğrafa bakıp gülümsüyor.', orta: 'Umut bir başparmak atıyor. Annen hiçbir şey sormuyor.', kotu: 'Umut görüldü bırakıyor. Annen “Kim o?” diyor. Sen “Komşu” diyorsun.' } },
      choices: [
        { t: 'Umut’a sıcak yazdın.', to: 'f4_r', sonuc: 'iyi', set: 'g6_umut_sicak', guven: { umut: +1 }, adim: 'e6_zarf.umut' },
        { t: 'Umut’a kısa kestin.', to: 'f4_r', sonuc: 'kotu', set: 'g6_umut_soguk' },
        { t: 'Umut’a sonra yazarım dedin.', to: 'f4_r', set: 'g6_umut_sonra' }] },

    f4_r: { set: 'apartman', mood: G, on: ['anne', 'saniye'], lines: [
      ['anne', 'Komşu mu? Ses işi yapan komşu. Duvar ortak. Hıh. Gözlerin parlıyor ama, söyleyeyim.', 'g6_umut_sicak']],
      next: 'f4' },

    f4: { set: 'apartman', mood: G, on: ['anne', 'saniye'], delil: 'defter', adim: 'e6_zarf.defter', lines: [
      [N, 'Öğlen bire doğru apartmana dönüyorsunuz. Merdivende yine o koku var. Nane sakızı, biberli parfüm.'],
      [N, 'Saniye Teyze ikinci katta, kapısında. Elinde kareli defter. Annenle birbirlerine sarılıyorlar; telefonda o kadar konuşmuşlar ki ilk kez görüşmüyorlar gibi.'],
      ['saniye', 'Bugün yine geldi. Sen çıktıktan sonra. Okuyayım mı? Okuyorum.'],
      [N, 'Defterde iki satır: “11.05: T. Tık tık. Sakız. Yukarı.” Altında: “11.38: T. aşağı. Hızlı. Çok hızlı. Kapıyı açık bıraktı.”'],
      ['saniye', 'Otuz üç dakika. Hiç bu kadar uzun kalmamıştı. Kız uyuyordu, biliyorum; kızın odasından ses gelmedi.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Okuyun.', y: 1, cevap: 'Okuyorum ya, sabırsız.' }, { t: '(deftere bak)', y: 0 }] }],
      next: 'g6ara' },

    // Mini oyun (ara): evde ne değişmiş.
    g6ara: { set: 'ev', mood: G, on: ['anne'], lines: [
      [N, 'Kapıyı açıyorsun. Ev sessiz. Ama bir şey yerinde değil.'],
      ['anne', 'Ne oldu? Neye bakıyorsun öyle? Ben de bakayım.']],
      ipucu: 'Fotoğraf çeken biri eşyayı ışığa çeker. Aceleyle çıkan biri yere bir şey düşürür.',
      oyun: { tur: 'ara', soru: 'Evde ne değişmiş? Bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Saksı', t: 'Saksı yine bir karış sola çekilmiş. Toprağın dairesi açıkta. Biri yine ışığa çekip fotoğraf çekmiş.' },
          { yer: 'hali', ad: 'Mutfak adası', t: 'Adanın kenarında üçgen katlanmış gümüş bir kâğıt. Nane sakızı. Bu evde kimse nane sakızı çiğnemez.' },
          { yer: 'balkon_kapi', ad: 'Davlumbaz', bos: true, t: 'Davlumbazın çeliğinde iz yok. Mutfak penceresi de içeriden kilitli; giren kapıdan girmiş, anahtarla.' },
          { yer: 'perde', ad: 'Tuğla duvar', bos: true, t: 'Duvarın önündeki kavanozlar yerinde. Bu sefer onlara dokunulmamış.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Ocakta Ece’nin sabah süt ısıttığı tencere duruyor, dibi kabuk bağlamış. İz değil, kahvaltı.' }],
        sonucMetni: { tamam: 'Gümüş kâğıdı avucuna alıyorsun. Annen arkandan bakıyor, bir şey demiyor.', eksik: 'Annen eğilip adanın kenarından bir şey alıyor. Senden önce.' } },
      choices: [
        { t: 'Evdeki izleri buldun.', to: 'f5_r', sonuc: 'tamam', set: 'g6_iz_sen', adim: 'e6_zarf.iz' },
        { t: 'Annen izi senden önce buldu.', to: 'f5_r', set: 'g6_iz_anne' }] },

    f5_r: { set: 'ev', mood: G, on: ['anne'], lines: [
      ['anne', 'O kâğıdı atma. Hastanede öğrendim, yerde ne bulursan sakla. Bazen hikâyeyi o anlatır.', 'g6_iz_sen'],
      [N, 'Annen adanın kenarından aldığı gümüş kâğıdı avucunda sıkıyor, sana göstermiyor. “Çöp” diyor. “Sen bak, ben bakmadım.”', 'g6_iz_anne'],
      [N, 'Mutfak çekmecesini açıyorsun. Kalemler, faturalar, bir pil. Zarf yok.', 'zarf_cekmece'],
      [N, 'Buzdolabının üstüne uzanıyorsun. Kuşadası mıknatısı yere düşmüş. Zarf yok.', 'zarf_dolap'],
      [N, 'Kitaplığın arkasına bakıyorsun. Kitaplar çekilmiş, sonra yerine itilmiş; biri bakmış. Zarf yok.', 'zarf_oda']],
      next: 'f5' },

    f5: { set: 'ev', mood: G, on: ['anne'], lines: [
      [N, 'Melahat Hanım’ın Ev Defteri tezgâhta açık duruyor; biri sayfalarını da karıştırmış.'],
      ['anne', 'Para mı? Ne kadar? On sekiz bin mi? Allah’ım. O çocuk. Kanepedeki. O almıştır.'],
      [N, 'Telefonun çalıyor. Nevzat Bey: “Yarın öğleden sonra kira için uğrarım, evladım. Simit de getiririm.” Bir şey diyemeden kapatıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Anne, dur.', y: 0, cevap: 'Durmam. Para bu.' }, { t: '(çekmeceye bak)', y: 0 }] }],
      next: 'f5b' },

    // Ek sahne (karışıklık): Ece'nin kapı kolundaki kremli iz. Karşılığı f6'da, Ece uyanınca.
    f5b: { set: 'ev', mood: G, on: ['anne'], soru: 'Kapı kolundaki izi ne yapacaksın?', lines: [
      [N, 'Annen mutfakta söylene söylene çay demlerken Ece’nin kapısının önünde duruyorsun. Kolun üstünde parlak, kremli bir parmak izi var.'],
      [N, 'İçeriden Ece’nin düzenli nefesi geliyor. Gece vardiyasından sonra akşamüstüne kadar uyur. Biri bu sabah o kolu, o uyurken indirmiş.']],
      ipucu: 'Ece’nin uykusu onun tek güvenli yeri. Bu izi ona göstermek de saklamak da bir şey değiştirir.',
      choices: [
        { t: 'Kapıyı çal, Ece’yi uyandır. İzi kendisi görsün.', to: 'f5n', set: 'g6_ece_uyan' },
        { t: 'İzin fotoğrafını çek. Ece uyusun.', to: 'f5n', set: 'g6_kol_foto' },
        { t: 'Islak mendille sil. Ece bunu hiç bilmesin.', to: 'f5n', set: 'g6_kol_sil' }] },

    // Ek sahne (yan karakter): Nevzat Bey'i geri aramak. Karşılığı f7'de, annenin parasından sonra.
    f5n: { set: 'ev', mood: G, on: ['anne'], soru: 'Nevzat Bey’i geri arayacak mısın?', lines: [
      [N, 'Telefon hâlâ elinde. Nevzat Bey yarın kira için gelecek, simitle. Zarf yok.'],
      ['anne', 'Arama. Yarına kadar bir şey bulunur. Ev sahibine para kayboldu denmez, {evlat}, bilmez misin?'],
      [N, 'Annenin kuralı eski: ev sahibine kötü haber verilmez. Ama bu ev sahibi, anahtarının kimde olduğunu belki senden iyi biliyor.']],
      ipucu: 'Nevzat Bey’e bugün söylersen yarın kapıda başka bir adam olur. Söylemezsen yarın ilk sen konuşursun.',
      choices: [
        { t: 'Nevzat Bey’i ara: “Kira zarfı kayboldu. Yarın yüz yüze anlatırım.”', to: 'f6', set: 'g6_nevzat_ara' },
        { t: 'Arama. Yarın kendin söylersin.', to: 'f6', set: 'g6_nevzat_bekle' }] },

    f6: { set: 'ev', mood: 'gece', on: ['anne', 'ece', 'kaan', 'umut?g6_umut_sicak'], soru: 'Annen parasını uzatıyor. Ne yapacaksın?', lines: [
      [N, 'Akşam beşte Kaan Umut’la dönüyor. Yanakları rüzgârdan kızarmış, elinde martı sayımının yazılı olduğu bir kâğıt.'],
      [N, 'Umut kapıda duruyor. Yüz yüze soracağı şeyi sormuyor; evin havasını görünce kulaklığını boynuna indirip bekliyor.', 'g6_umut_sicak'],
      [N, 'Ece bütün öğleden sonra uyumadı. Kapı kolunu üç kez sabunla yıkadı; elleri hâlâ kıpkırmızı.', 'g6_ece_uyan'],
      [N, 'Telefonundaki kremli izin fotoğrafı aklında. Ece kapısından çıkarken koluna bakmıyor; daha bilmiyor.', 'g6_kol_foto'],
      [N, 'Ece kapısından çıkarken kola bakmıyor bile. Sildiğin iz yok artık. Yalnızca sen biliyorsun.', 'g6_kol_sil'],
      [N, 'Ece uyanmış. Çekmeceye, sana, annene, Kaan’a bakıyor. Kaan’ın elindeki kâğıt yere düşüyor.'],
      ['ece', 'Kaan. Bir şey mi aldın? Söyle. Kızmayacağım.'],
      ['kaan', 'Ben bütün gün vapurdaydım! Umut abiye sor! Ben hiçbir şey almadım!'],
      [N, 'Annen çantasını açıp bir zarf çıkarıyor. Kendi zarfı. On bin lira. “Kirayı ben tamamlarım” diyor. “Mesele büyümesin.”']],
      ipucu: 'Annenin parası bugünü kurtarır. Ama kurtarılan şey Kaan’ın adı mı, yoksa yalnızca kira mı?',
      choices: [
        { t: 'Parayı al: “Sağ ol anne. Ama borç olarak.”', to: 'f7', set: 'anne_borc' },
        { t: '“Anne, koy onu. Parayı o almadı.”', to: 'f7', set: 'anne_para_ret', guven: { kaan: +1 } },
        { t: 'Parayı al, bir şey deme.', to: 'f7', set: 'anne_para_al' }] },

    f7: { set: 'ev', mood: 'gece', on: ['anne', 'ece', 'kaan'], lines: [
      [N, 'Annen başını sallıyor. “Borç” diyor. “Annene borç olur mu?” Ama zarfı senin eline sıkıca kapatıyor.', 'anne_borc'],
      [N, 'Annen zarfı çantasına geri koyuyor. Sana, sonra Kaan’a uzun uzun bakıyor. Bir şey demiyor.', 'anne_para_ret'],
      [N, 'Zarfı alıp cebine koyuyorsun. Kaan bunu görüyor. Kimsenin ona bir şey söylemesine gerek kalmıyor.', 'anne_para_al'],
      [N, 'Nevzat Bey’den bir mesaj geliyor, harfleri iri iri: “Para mühim değil evladım. Siz iyi olun. Yarın konuşuruz.” Annen mesajı okuyup ilk kez susuyor.', 'g6_nevzat_ara'],
      [N, 'Nevzat Bey’e yarın kapıda ne diyeceğini kafanda kuruyorsun. Her cümle “zarf kayboldu” diye bitiyor, hiçbiri iyi bitmiyor.', 'g6_nevzat_bekle'],
      [N, 'Leyla’yı arıyorsun. Kaan’ı biliyor. “Polise gitmeyin” diyor hemen. “Çocuk polisi işin içine girer. Bana Saniye Hanım’ın defterinin fotoğrafını yollayın, yeter.”', 'k5_avukat_dogru'],
      [N, 'Leyla’yı arıyorsun. “Hemen polise gidin, tutanak tutturun” diyor. Polis Kaan’ı sorar. Telefonu kapatıp bir şey yapmıyorsun.', 'k5_avukat_gizle'],
      [N, 'Ece fırına gitmiyor; Cemal Abi’yi arayıp hasta olduğunu söylüyor. Bir buçuk yılda ilk kez.']],
      next: 'f7y' },

    // Ek sahne (gündelik): annen nerede yatacak? Karşılığı f9'da, gece üçte.
    f7y: { set: 'ev', mood: 'gece', on: ['anne'], soru: 'Annen nerede yatacak?', lines: [
      [N, 'Annen koridorda, kolunun altında İzmir’den getirdiği kendi yastığıyla duruyor. Kanepede Kaan var, Ece’nin odası Ece’nin, banyoda üç diş fırçası.'],
      ['anne', 'Ben yerde yatarım. Yer iyi gelir belime. Doktor söyledi.'],
      [N, 'Hiçbir doktor annene yerde yat demedi. Annen yalnızca kimseyi rahatsız etmek istemiyor.']],
      ipucu: 'Bu gece evde dört kişi var ve bir çocuk uyumuyor. Kimin nerede yattığı, gece neyin duyulacağını değiştirir.',
      choices: [
        { t: '“Sen benim yatağımda yat. Ben yere yatarım.”', to: 'f7e', set: 'g6_yatak_yer' },
        { t: '“Yatak ikimize yeter anne. Yanımda yat.”', to: 'f7e', set: 'g6_yatak_yan' }] },

    f7e: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Gece on bir. Ece mutfakta, temiz bardakları bir daha yıkıyor. Musluğu kapatıp tezgâha yaslanıyor.'],
      ['ece', 'Bir saniye düşündüm. Kendi kardeşimden şüphelendim. Bir saniye. Ama düşündüm.'],
      ['ece', 'Annem de babam da hep böyle yaptı bana. Bir şey kaybolsa önce bana bakarlardı. Şimdi ben de aynısını yaptım.'],
      [N, 'Elinin tersiyle gözünü siliyor. Unlu bir iz kalıyor yanağında.']],
      ipucu: 'Ece kendine kızıyor. Ona bir suçlu gösterebilir, ya da yalnızca yanında durabilirsin.',
      choices: [
        { t: '“Bir saniye düşündün, sonra durdun. Bu fark eder.”', to: 'f7f', set: 'ece_teselli', guven: { ece: +1 } },
        { t: '“Zarfı Kaan almadı. Saniye Teyze’nin defteri on biri beş diyor. Tolga.”', to: 'f7f', set: 'ece_tolga' }] },

    f7f: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece başını sallıyor. “Fark eder” diyor, kendi kendine. “Fark etmeli.”', 'ece_teselli'],
      [N, 'Ece’nin yüzü sertleşiyor. “Tolga” diyor. “Benim kapımın koluna da dokunmuş. Uyurken.” Bardağı öyle sıkıyor ki parmakları bembeyaz.', 'ece_tolga'],
      [N, 'Ece odasına gidiyor. Kapıyı kapatmadan önce “Kaan’a bak” diyor. “Benim yerime.”'],
      [N, 'Gece yarısına doğru balkona çıkıyorsun. Yan balkonda Umut, elinde bir bardak ıhlamur.']],
      next: 'f7u' },

    // Ek sahne (flört): Umut'un bütün gün yüz yüze soramadığı soru. Karşılığı f9'da, sabah kapıda.
    f7u: { set: 'ev', mood: 'gece', on: ['umut'], soru: 'Umut’a ne diyeceksin?', lines: [
      [N, 'Balkonlar yan yana; arada bir karış boşluk. Umut bardağı o boşluğun üstünden sana uzatıyor.'],
      ['umut', 'Bugün soracaktım. Yüz yüze. Sonra zarf oldu, olmadı. Yine de soruyorum.'],
      ['umut', 'Cumartesi Moda’da bir konser kaydım var. Kayıt odasında bir sandalye boş. Gelir misin? Kablo taşırsın, o kadar. Yani o kadar değil.'],
      [N, 'İçeriden Kaan’ın kanepede dönüp durduğunu duyuyorsun. Umut da duyuyor; ama soruyu geri almıyor.']],
      ipucu: 'Umut doğru zamanı beklemedi. Cevabın, bu evde zor bir günden sonra ne kaldığını söyleyecek.',
      choices: [
        { t: '“Gelirim. Kablo da taşırım.”', to: 'f7k', set: 'g6_umut_evet', guven: { umut: +1 } },
        { t: '“Bu hafta değil Umut. Evde işler karışık.”', to: 'f7k', set: 'g6_umut_sonra2' }] },

    f7k: { set: 'ev', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Umut gülümsüyor, bardağı geri almıyor. “Kablo ağırdır” diyor. “Uyarmadı deme.”', 'g6_umut_evet'],
      [N, 'Umut başını sallıyor. “Haklısın” diyor. “Soru bekler.” Bardağı alıp içeri giriyor; ışığı kapatmıyor.', 'g6_umut_sonra2'],
      [N, 'Kaan balkonun öbür ucuna çıkıyor. Sardunyaların yanında, dizlerini karnına çekip oturuyor. Yanına gidiyorsun.']],
      next: 'f8' },

    f8: { set: 'ev', mood: 'gece', on: ['kaan'], soru: 'Kaan soruyor: “Bana inanıyor musun?”', lines: [
      ['kaan', 'Ben almadım. Biliyorum, herkes ben aldım sanıyor. Ablam bile bir saniye düşündü. Gördüm.'],
      ['kaan', 'Ben yediklerimi yazıyorum. Reçeli, yoğurdu, peyniri. Hepsini ödeyeceğim. Para almam. Paradan korkarım ben.'],
      [N, 'Saniye Teyze’nin defteri on biri beş diyor. Kaan o saatte Umut’la vapurdaydı. Ama sende yalnızca bir defter ve bir çocuğun sözü var.'],
      [N, 'Bir de simitçinin sözü var: “On bir buçuk gibiydi. Vapurdan yeni inmişlerdi.” Ama simitçi mahkemeye gelmez.', 'g6_simitci_saat'],
      ['kaan', 'Bana inanıyor musun? Sadece onu söyle.']],
      sure: 12,
      ipucu: 'Kaan senden bir kanıt istemiyor. Bir cümle istiyor. O cümle onun bu evde kalıp kalmayacağını belirleyecek.',
      choices: [
        { t: '“İnanıyorum. Sen almadın.”', to: 'f9', set: 'k6_kaan_inan', guven: { kaan: +2 }, adim: 'e6_zarf.sakin',
          buyuk: 'Kaan’a inandığını söyledin. Herkes ona bakarken sen yanında durdun.' },
        { t: '“Bilmiyorum, Kaan. Para kayıp ve sen buradaydın.”', to: 'f9', set: 'k6_kaan_suphe', guven: { kaan: -2 }, varsayilan: true,
          buyuk: 'Kaan’a inanamadın. Bu gece bunu yüzüne söyledin.' }] },

    f9: { set: 'ev', mood: 'gece', son: true, on: [], lines: [
      [N, 'Kaan bir süre sardunyalara bakıyor. Sonra başını sallıyor. “Tamam” diyor. “Bu yeter.” Gözleri doluyor ama ağlamıyor.', 'k6_kaan_inan'],
      [N, 'Kaan başını eğiyor. “Tamam” diyor. Sesi çok sakin. Kalkıp içeri giriyor, battaniyeyi başına çekiyor.', 'k6_kaan_suphe'],
      [N, 'Gece üçü on iki geçe merdivenden hafif adımlar iniyor. Pıt pıt. Saniye Teyze ertesi sabah defterine bakıp “Sokak, sola” diyecek.'],
      [N, 'Annen yatağında horluyor, sen yerdesin. Horultu bütün evi dolduruyor; pıt pıt seslerini duymuyorsun. Sabah annen “Hiç uyumadım” diyecek.', 'g6_yatak_yer'],
      [N, 'Annen bir an doğruluyor. “Kapı mı çarptı?” diye fısıldıyor. “Rüzgârdır” diyorsun yarı uykuda. İkiniz de yeniden uyuyorsunuz.', 'g6_yatak_yan'],
      [N, 'Sabah kanepe boş. Battaniye katlanmış. Üstünde yuvarlak, eğri harflerle bir not var.'],
      [N, 'Kaan’ın notunda şöyle yazıyor: “Ben almadım. Sen inandın, o yüzden gidiyorum; ev benim yüzümden gitmesin. Kendi paramı kazanacağım. Yediklerimi geri ödeyeceğim.”', 'k6_kaan_inan'],
      [N, 'Kaan’ın notunda şöyle yazıyor: “Ben almadım. İnanmazsan da almadım. Kendi paramı kazanacağım. Yediklerimi geri ödeyeceğim. Parayı değil.”', 'k6_kaan_suphe'],
      [N, 'Notun en altında bir satır daha: “Otuz dokuzuncu basamağa basmayın.”'],
      [N, 'Notun yanında açılmamış vişne reçeli duruyor. Kapağına yuvarlak harflerle yazılmış: “Hediyeyi götürmek ayıp. Geri gelince yerim.”', 'g6_recel_kaan'],
      [N, 'Buzdolabındaki “Ortak” yazılı kavanozdan bir kaşık eksik. Kaşık yıkanmış, kavanozun yanına konmuş.', 'g6_recel_ortak'],
      [N, 'Ece notu okurken yere oturuyor. Annen mutfaktan çıkıp sessizce yanına çömeliyor ve yeşil hırkayı Ece’nin omzuna atıyor.'],
      [N, 'Ece Kaan’ı arıyor. Telefon kapalı. Bir daha arıyor. Kapalı.'],
      [N, 'Annen mutfakta, çaydanlığın altını yakıp söndürüyor, yine yakıyor. “Ben o çocuğa kötü baktım” diyor kendi kendine. “Akşam. Gördü.”'],
      [N, 'Duvardan üç tık geliyor. Bir dakika sonra Umut kapıda, montu sırtında. “Arayalım” diyor. “Ben iskeleleri bilirim.”'],
      [N, 'Elinde kayıt cihazının taşıma çantası var. “Cumartesi kaydı için aldım” diyor. “Şimdi Kaan’ı bulmak için.”', 'g6_umut_evet']],
      gelecek: 'Kaan yok. Telefonu kapalı. Nevzat Bey kirayı almaya geliyor. Ve Ege bir ilan buluyor: “Moda’ya beş dakika, tarihi Lale Apartmanı, gecelik iki bin beş yüz.”' }
  }
};
