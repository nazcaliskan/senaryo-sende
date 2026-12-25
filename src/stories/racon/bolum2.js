import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 2: "Ezana Kadar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: salon, gece 01.05 (tane ceketinden düştü; racon: hırsız teslim edilir) -> pazarlık: Kadir Baba ezana kadar rehin
//   kalır, oyuncuya bir kefil verilir -> üst kat, Nejat'ın sorgusu (senetler) -> vestiyer, Saniye'nin defteri ->
//   arka sokak, Rüstem'in teklifi -> salon, Tahsin'in puro makası -> sahne önü, Cevdet'in kafesi boş, Leyla ->
//   üst kat, Kadir Baba'nın sınavı (ambar anahtarı kayıp) -> Eski Ambar'ın iskelesi, sözleşme ->
//   iskele: iki ailenin farları arasında kalırsın.
// Bölüm sonu: iki aile de iskelede; Kadir Baba "yanıma gel" diyor, Şahin Reis "olduğun yerde kal". Ortada sen.
//
// Mekânlar: gazino, gazino_ust, sokak, iskele. YENİ MEKÂN YOK (Eski Ambar'ın içi 'iskele' + 'gece' ile anlatılır).
// YENİ KARAKTER: saniye (Vestiyerci Saniye; 1. bölümde anlatıcı ağzından tanıtıldı).
// 1. bölümden okunan bayraklar: blofcu / arayan / kapilar, cakmak_leylada / leyla_espri / leyla_mesafe, cevdet_dost,
//   imame_sende / imame_sahinde / leyla_ortak, nejat_sikisti / nejat_yumusak / mavi_korfez_gordu, golge_takip,
//   supheli_nejat / supheli_tahsin / supheli_yok, kafese_bakti / rustem_sordu, senet_okudu, ambar_soru, rustem_kapi.
// Bu bölümün bayrakları (3. bölüm kullanır):
//   mehil / kadire_birakti / vestiyer_dedi        ilk savunman
//   kefil_leyla / rustem_yaninda / yalniz          ezana kadar yanında kim var
//   nejat_acti / nejat_blof / nejat_korundu        Nejat'ın sorgusu
//   saniye_nazik / saniye_para / saniye_dert       vestiyer
//   rustem_teklif / rustem_ret / rustem_oyun       Rüstem'in teklifi
//   makas_acik / makas_leyla / nejat_suclandi      Tahsin'in masası
//   leyla_sarki / leyla_biliyor / leyla_geri       sahne önünde Leyla
//   kadire_rustem / yemin / leyla_savundu          Kadir Baba'nın sınavı
//   sozlesme_sende / sozlesme_leylada / sozlesme_yerinde   ambardaki sözleşme
// Ölçerler: kadir, sahin, leyla.

export const cast = {
  saniye: { ad: 'Vestiyerci Saniye', renk: 0x5a2a36, sac: 0xa8a29a, ek: ['topuz'] }
};

// GÖREVLER VE MİNİ OYUNLAR: t2soguk soğuk açılış (iskelede iki far, cebinde bir kâğıt) -> b1
//   b2b -> t2sahin tezgâhın ucunda Şahin Reis ve “Sabır” tanesi (uzun konuşma) -> t2sahin2 -> b3
//   b4r -> t2mesaj Nejat üst kattan yazıyor (sohbet) -> b5
//   b8b bölündü: b8b -> t2kanit yokuşta Leyla’ya ne bulduğunu göster (kanıt) -> b8c -> b9 (süreli karar; varsayılan: ezberle, yerinde bırak)
//   Yeni bayraklar (sonraki bölümler kullanmaz): t2_sahin_kadir / t2_sahin_tane / t2_sahin_su
export const bolum2 = {
  start: 't2soguk',
  onceki: [
    ['Barış masasında ışıklar söndü. Hüsnü Reis’in kehribar tespihi kayboldu.'],
    ['Gümüş çakmağın Leyla’nın paltosunun cebinde kaldı.', 'cakmak_leylada'],
    ['Kesik ipin ucundaki imameyi avucunda sakladın.', 'imame_sende'],
    ['Nejat şalteri indirdiğini söyledi: “Sürpriz içindi.”', 'nejat_sikisti'],
    ['Kadir Baba’ya Tahsin’in adını verdin.', 'supheli_tahsin'],
    ['Şahin Reis’in adamı ceketini silkeledi. Cebinden kehribar bir tane düştü.']],
  gorevler: [
    { id: 't2_ezan', ad: 'Ezana kadar', alt: 'Racon belli: ezana kadar hırsızı bul, yoksa hırsız sensin. Saat bir. Ezana beş saat.',
      adimlar: [{ id: 'mehil', ad: 'Süre iste' }, { id: 'senet', ad: 'Nejat’ın senetlerini bul' }, { id: 'defter', ad: 'Vestiyerin defterine ulaş' },
        { id: 'makas', ad: 'Tahsin’in makasına bak' }, { id: 'nejat', ad: 'Nejat’tan haber al' }, { id: 'leyla', ad: 'Leyla’ya bir delil göster' }], gerek: 3,
      odul: { guven: { leyla: +1 }, not: 'Leyla bunu beğendi · ipucu: senetler kimin adına yazılıysa, şalteri indirten de odur.' } }],
  nodes: {
    t2soguk: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dörde geliyor. İskele. İki araba, iki çift far, ortada sen.'],
      [N, 'Cebinde katlanmış bir kâğıt, kalbinin üstünde. Kâğıdın bir köşesinde noktasız bir K.'],
      [N, 'Farlardan biri bir kez yanıp sönüyor. Öbürü bekliyor.'],
      [N, 'Üç saat önce bir kehribar tane senin cebinden düşmüştü. Ve ezana beş saat vardı.']],
      next: 'b1' },

    // Uzun, karşılıklı konuşma: tezgâhın ucunda Şahin Reis.
    t2sahin: { set: 'gazino', mood: 'gergin', on: ['sahin'], tepki: [
      { satir: 3, secenekler: [{ t: 'Akıllı adammış.', y: 1, cevap: 'Akıllıydı. Ben yarısı kadar. Kadir çeyreği kadar.' }, { t: '(bardağa bak)', y: 0 }, { t: 'Ben içerim ama.', y: -1, ifade: 'kizgin', cevap: 'İç. Kaybedersin. Benim masamda değil ama.' }] },
      { satir: 9, secenekler: [{ t: 'Bulacağım.', y: 1, cevap: 'Göreceğiz. Ezan uzak değil.' }, { t: '(sus)', y: 0 }, { t: 'Tane tanedir.', y: -1, cevap: 'Senin için. Babam için değil.' }] }],
      lines: [
      [N, 'Şahin Reis seni tezgâhın ucuna çağırıyor. Önünde bir bardak su. Bu gece masada içki yok, tezgâhta da yok.'],
      ['sahin', 'Otur. Ezana kadar düşmanımsın. Ezandan sonra belki değilsin. Arada bir su içebiliriz.'],
      [N, '“Su mu?” diyorsun. “Gazinoda?”'],
      ['sahin', 'Babam masada içki içmezdi. Ben de içmem. Masada içen, masada kaybeder. Babamın sözü.'],
      [N, 'Yüzüğünü bir kere çeviriyor. Taşı lambanın altında bir an kızıl parlıyor.'],
      ['sahin', 'O tespihin otuz üç tanesi var. Babam her birine bir ad vermişti. Senin cebinden düşen hangisiydi, biliyor musun?'],
      [N, 'Bilmiyorsun. Şahin Reis avucunu açıyor, taneyi lambaya tutuyor. İçinde küçük, kurumuş bir hava kabarcığı.'],
      ['sahin', 'Yirmi ikinci. Adı Sabır. Babam derdi ki, Sabır düşerse tespih dağılır.'],
      [N, 'Bir garson su doldurmaya geliyor. Şahin Reis tek bakışla onu geri gönderiyor.'],
      ['sahin', 'Ezanda biri bir hesap verecek. Kadir yaşlandı, ben de yaşlandım. Senin hesabın ne?'],
      [N, 'Salonun öbür ucunda Kadir Baba’nın cevizleri dönüyor. Bu tarafa bakmıyor ama duyuyor.'],
      ['sahin', 'Söyle bakalım. Bu gece kime sadıksın? Yirmi yıla mı, ezana mı?']],
      ipucu: 'Şahin Reis senin hesabını soruyor. Cevabın, ezanda masanın hangi ucunda duracağını değiştirebilir.',
      choices: [
        { t: '“Kadir Baba’ya. Ama doğruya da. İkisi aynı yere çıkar.”', to: 't2sahin2', set: 't2_sahin_kadir', guven: { kadir: +1 } },
        { t: '“Sabır tanesine. Ezana kadar sabredin, gerisini bulacağım.”', to: 't2sahin2', set: 't2_sahin_tane', guven: { sahin: +1 } },
        { t: 'Bir şey söyleme. Suyunu iç, bardağı tezgâha ters kapat.', to: 't2sahin2', set: 't2_sahin_su' }] },

    t2sahin2: { set: 'gazino', mood: 'gergin', on: ['sahin'], lines: [
      ['sahin', 'İkisi aynı yere çıkar mı? Çıkarsa iyi. Çıkmazsa ezanda göreceğiz hangisini seçtiğini.', 't2_sahin_kadir'],
      [N, 'Şahin Reis taneyi avucunda kapatıyor. Kapatırken neredeyse gülümsüyor.', 't2_sahin_tane'],
      ['sahin', 'Sabır. Kendi tanemle mi yakaladın beni? Peki. Ezana kadar.', 't2_sahin_tane'],
      [N, 'Bardak tezgâhta ters duruyor. Şahin Reis ona uzun uzun bakıyor. Babası da böyle yaparmış belki.', 't2_sahin_su'],
      ['sahin', 'Konuşmayan adamdan korkarım. Kadir de konuşmaz. Sen ondan öğrenmişsin.', 't2_sahin_su'],
      [N, 'Şahin Reis kalkıyor, yüzüğünü bir kere daha çeviriyor ve masasına dönüyor. Su bardağı tezgâhta kalıyor.']],
      next: 'b3' },

    // Mini oyun (sohbet): üst kattan Nejat yazıyor.
    t2mesaj: { set: 'gazino', mood: 'gece', lines: [
      [N, 'Vestiyerden çıkarken telefon titriyor. Nejat. Aynı binada, bir kat yukarıda. Yine de yazıyor.']],
      ipucu: 'Nejat korkunca konuşur, konuşunca bir şey kaçırır. Ona nasıl yazdığın, neyi söyleyeceğini değiştirir.',
      oyun: { tur: 'sohbet', kim: 'nejat', soru: 'Nejat üst kattan yazıyor.', akis: [
        ['nejat', 'abi şahin reisin adamları mutfakta. hamdinin böreğini yiyorlar'],
        ['nejat', 'börek yarın içindi. barış böreği'],
        { secenek: [
          { t: 'Barış olursa yenisini yaparız.', y: 1, cevap: [['nejat', 'inşallah abi'], ['nejat', 'hamdi ağlıyor ama']] },
          { t: 'Nejat, börek umrumda değil.', y: -1, cevap: [['nejat', 'tamam abi pardon']] },
          { t: 'Bana da bir dilim ayır.', y: 0, cevap: [['nejat', 'ayırdım. çekmecede. senetlerin yanında'], ['nejat', 'yani başka çekmecede. boş ver']] }] },
        ['nejat', 'tahsin bey az önce senetleri sordu. kimde diye'],
        ['nejat', 'ben bilmiyorum dedim. çünkü bilmiyorum. yani biliyorum ama'],
        { secenek: [
          { t: 'Senetler kimin adına, Nejat?', y: 1, cevap: [['nejat', 'yazamam abi'], ['nejat', 'puro içen birinin. çok puro içen']] },
          { t: 'Sakin ol, kimseye bir şey deme.', y: 0, cevap: [['nejat', 'demem. dedim ama. yani demem']] },
          { t: 'Bilmiyorsan sus.', y: -1, cevap: [['nejat', 'susuyorum']] }] },
        ['nejat', 'abi bir şey daha. rüstem abi vestiyerin orda dolaşıyordu. saat yarımdı galiba'],
        { secenek: [
          { t: 'Yarım mı? Emin misin?', y: 1, cevap: [['nejat', 'saatime baktım çünkü. börek fırına yarımda girdi']] },
          { t: 'Rüstem her yerde dolaşır.', y: 0, cevap: [['nejat', 'doğru abi. rüstem abi her yerdedir']] }] }],
      sonucMetni: { iyi: 'Nejat son bir mesaj atıyor: bir börek fotoğrafı. Altında: “sana ayırdım abi.”', orta: 'Nejat yazıyor… yazmıyor… yine yazıyor. Sonra çevrimdışı.', kotu: 'Nejat susuyor. Bu gece ilk kez.' } },
      choices: [
        { t: 'Nejat’tan haber aldın.', to: 'b5', sonuc: 'iyi', adim: 't2_ezan.nejat' },
        { t: 'Telefonu cebine koydun.', to: 'b5' }] },

    // Mini oyun (kanıt): yokuşta Leyla.
    t2kanit: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      ['leyla', 'Bu gece bir şey buldun. Yüzünden belli. Göster bana. Ne olursa olsun, kimin aleyhine olursa olsun.']],
      ipucu: 'Leyla’nın ailesi de bu masada. Göstereceğin şey, onun bu gece kimin yanında duracağını değiştirebilir.',
      oyun: { tur: 'kanit', kim: 'leyla', soru: 'Leyla’ya ne gösteriyorsun?', esyalar: [
        { id: 'senet', delil: 'nejat_borc', sonuc: 'dogru', tepki: 'Leyla senetlerin altındaki adı okuyor ve gözlerini kapatıyor. “Amcam. Altı kere amcam.”' },
        { id: 'defter', delil: 'vestiyer_defteri', sonuc: 'dogru', tepki: '“Sıfır sıfır yirmi, Rüstem” diye okuyor Leyla. “Senin ceketin. Senin ailen.” Sesi titremiyor. Yazık ki titremiyor.' },
        { id: 'makas', delil: 'puro_makasi', sonuc: 'dogru', tepki: 'Leyla ipek lifine bakıyor, sonra bir daha. “Amcamın makası. Amcam bu makasla yalnızca puro keser derdi.”' },
        { id: 'sigorta', delil: 'sigorta', sonuc: 'yanlis', tepki: '“Şalteri Nejat indirdi” diyor Leyla. “Bunu herkes biliyor. Kim indirtti, onu göster.”' },
        { id: 'ip', ad: 'Kesik ip', t: 'Tespihin ipi koparılmamış, makasla kesilmiş.', sonuc: 'dogru', tepki: 'Leyla ipin ucunu parmaklarının arasında çeviriyor. “Koparılmamış, kesilmiş. Bunu yapan makasını yanında taşıyor.” Sana bakıyor. “Sende makas yok.”' },
        { id: 'leblebi', ad: 'Cebindeki leblebi', t: 'Cevdet için aldığın leblebinin son ikisi.', sonuc: 'komik', tepki: 'Leyla bir leblebiyi alıp ağzına atıyor. “Delil buysa ben de suçluyum artık.” İlk kez gülüyor.' }] },
      choices: [
        { t: 'Leyla’ya bir delil gösterdin.', to: 'b8c', sonuc: 'dogru', adim: 't2_ezan.leyla', guven: { leyla: +1 } },
        { t: 'Leyla ikna olmadı ama yanında yürüdü.', to: 'b8c' }] },

    // ---------- Salon, 01.05: racon ----------
    b1: { set: 'gazino', bolum: 'Bölüm 2 · Ezana Kadar', mood: 'gergin', on: ['kadir', 'sahin', 'tahsin', 'rustem'], lines: [
      [N, 'Kehribar tane Şahin Reis’in iki parmağının arasında. Senin cebinden düştü. Herkes sana bakıyor.'],
      [N, 'Saat biri beş geçiyor. Tespih kayıp, ip makasla kesilmiş, ve elde tek bir delil var: senin ceketinden çıkan o tane.'],
      [N, 'Kadir Baba ayağa kalkıyor. Bağırmıyor. Bu salonda en çok korkulan adam, bağırmayan adamdır.'],
      ['kadir', 'Bu benim evladım Şahin. Cebine ne girdiğini o bilmiyorsa, ben de bilmiyorum. Ben bilmiyorsam, sen hiç bilemezsin.'],
      ['sahin', 'Racon belli Kadir. Barış masasından bir şey kaybolursa hırsız, malı çalınan aileye teslim edilir. Malı çalınan benim. Hırsızın cebinden mal çıktı.'],
      [N, 'Şahin Reis’in iki adamı iki yanına geliyor. Daha tutmuyorlar, ama omuzları omzuna değiyor.'],
      [N, 'Leyla babasının arkasında, eli sandalyenin arkalığında, parmak boğumları bembeyaz. Gözü sende, sonra tanede, sonra yine sende.'],
      [N, 'Cevdet’in kafesinin örtüsü yarıya kaymış. Papağan bu sefer tek kelime etmiyor.'],
      ['sahin', 'Emanet aldım demiştin. Emanet buymuş demek. Bir tane. Gerisi nerede?', 'blofcu'],
      [N, 'Bir saat önceki blöfün şimdi itiraf gibi duruyor. Ne alaka, diyemiyorsun bile.', 'blofcu'],
      ['sahin', 'Tespihi ben bulacağım dedin. Buldun. Kendi cebinde.', 'arayan'],
      ['sahin', 'Kapıları sen kilitledin. Anahtarı ver. Hırsızın elinde anahtar durmaz.', 'kapilar'],
      [N, 'Anahtarı masaya bırakıyorsun, Şahin Reis’in adamı cebine atıyor. Kendi kilitlediğin kapının arkasında şimdi kilitli olan sensin.', 'kapilar'],
      [N, 'Şahin Reis’in gözü önündeki gümüş imameye gidiyor. Onu ona sen getirmiştin.', 'imame_sahinde'],
      ['sahin', 'İmameyi bana sen getirdin. Hırsız çaldığı şeyin parçasını sahibine geri getirir mi? Getirmez. Bunu da düşünüyorum. Ama tane senden çıktı.', 'imame_sahinde'],
      [N, 'İç cebinde, cevizin yanında, gümüş imame duruyor. Seni ararlarsa onu da bulacaklar. Valla bu gece ceplerin seni satmaya pek hevesli.', 'imame_sende'],
      [N, 'Kafese baktığını herkes gördü. Şimdi herkes tespihi kafeste sakladığını düşünüyor.', 'kafese_bakti'],
      [N, 'Rüstem’e sorduğun soru hâlâ cevapsız. Rüstem sana bakıp gülümsüyor.', 'rustem_sordu'],
      ['tahsin', 'Ağabey. Kimse kimseye el kaldırmasın. Racon kâğıtta yazılı değil ama hepimizin aklında yazılı. Bir yolu vardır.'],
      [N, 'Tahsin gözlüğünü siliyor. Sesi yumuşak, herkesi yatıştıran bir ses. Salondaki en sakin adam o, ve bu sakinlik insanın ensesini ürpertiyor.'],
      [N, 'Rüstem kapının yanında kollarını kavuşturmuş. Gözünde acıma var. Ya da acıma kılığına girmiş başka bir şey.'],
      [N, 'Herkes susuyor. Söz sende. Ne diyorsun?']],
      ipucu: 'Bu masada söylediğin ilk cümle, iki aileden hangisinin sana sabaha kadar zaman tanıyacağını belirler.',
      choices: [
        { t: '“Bana sabah ezanına kadar süre verin. Gerçek hırsızı bu masaya getireceğim.”', to: 'b2', set: 'mehil', adim: 't2_ezan.mehil', guven: { sahin: +1 } },
        { t: 'Hiçbir şey söyleme. Kadir Baba’ya bak; sözü ona bırak', to: 'b2', set: 'kadire_birakti', guven: { kadir: +1 } },
        { t: '“Tane benden çıktıysa, ceketim de bende değildi. Vestiyere sorun.”', to: 'b2', set: 'vestiyer_dedi', guven: { leyla: +1 } }] },

    b2: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin', 'leyla', 'rustem', 'tahsin'], lines: [
      [N, 'Şahin Reis seni süzüyor, yüzüğünü bir kere çeviriyor. Bu gece ilk kez.', 'mehil'],
      ['sahin', 'Ezana kadar. Ezan okunduğunda bu masada ya tespih olur ya sen. İkisi birden olursa daha iyi.', 'mehil'],
      [N, 'Kadir Baba sana bakmıyor ama cevizini bir kere döndürüyor. Anladın: söz artık onda.', 'kadire_birakti'],
      ['kadir', 'Şahin. Racon dediğin şey, ezanı bekler. Sabaha kadar bu masadan ben kalkmıyorum. Ezana kadar ben senin rehinin olayım. Evladım da gitsin, hırsızını bulsun.', 'kadire_birakti'],
      [N, 'Salonda bir uğultu. Kadir Baba kendini rehin veriyor. Yirmi yılda kimse böyle bir şey görmedi.', 'kadire_birakti'],
      [N, 'Herkes vestiyere, Saniye Hanım’a dönüyor. Saniye Hanım bir adım geri çekiliyor, eli defterinin üstünde.', 'vestiyer_dedi'],
      ['sahin', 'Vestiyer mi? Akıllıca. Ama vestiyere de sen gideceksin. Biz seni izleyeceğiz.', 'vestiyer_dedi'],
      [N, 'Şahin Reis taneyi mendilin üstüne, imamenin yanına bırakıyor. Masada şimdi tespihin üç parçası var: imame, tane ve kocaman bir boşluk.'],
      [N, 'Pazarlık uzun sürmüyor. Yirmi yıl konuşmamışlar ama pazarlığı unutmamışlar.'],
      ['kadir', 'Ezana kadar ben bu masadayım. Rehin benim. Evladım hırsızı arar. Bulamazsa, ezanda kendisi gelir, kendi ayağıyla.'],
      ['sahin', 'Kabul. Ama yalnız gezemez. Yanında bizden biri olacak. Gözümüz.'],
      ['leyla', 'Ben giderim.'],
      [N, 'Bütün başlar Leyla’ya dönüyor. Elleri ceplerinde, babasına değil sana bakıyor.'],
      ['tahsin', 'Leyla, olmaz. Sen bu işe karışmazsın. Ağabey, söyle şuna. Kızını hırsızın yanına mı vereceksin?'],
      [N, 'Tahsin’in sesi ilk kez yükseliyor, sonra hemen toparlanıp purosunu ağzına götürüyor. Ama herkes duydu. Kâtibin sesi yükseldiyse hesapta bir yanlış var.'],
      ['rustem', 'Ben de giderim dayı. Kuzum yalnız kalmasın. Hem bizden biri de yanında olsun, değil mi? Karşı taraf tek başına göz olmaz.'],
      [N, 'Rüstem sana yine göz kırpıyor. Ama bu sefer içinde bir hesap var.'],
      [N, 'Kadir Baba’ya bakıyorsun. Kimi seçeceğine karışmayacak. Ama ezana kadar unutmayacak da.'],
      [N, 'Leyla’nın gözü sende, Rüstem’in gözü sende, Tahsin’in gözü Leyla’da.'],
      ['sahin', 'Seç. Ezana dört buçuk saat var. Kiminle yürüyeceksin?']],
      ipucu: 'Ezana kadar yanında yürüyen, gördüğün her şeyi görecek. Kimin gözüne güvendiğini, iki aile de not alacak.',
      choices: [
        { t: 'Leyla’ya başınla işaret et: “Hanımefendi gelsin.”', to: 'b2b', set: 'kefil_leyla', guven: { leyla: +1, kadir: -1 }, if: 'leyla>=2' },
        { t: '“Rüstem gelsin. Kendi ailemden biri.”', to: 'b2b', set: 'rustem_yaninda', guven: { kadir: +1 } },
        { t: '“Kimse gelmesin. Adamlarınız uzaktan izlesin. Ben kaçmam.”', to: 'b2b', set: 'yalniz', guven: { sahin: +1 } }] },

    b2b: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin'], lines: [
      [N, 'Şahin Reis başını sallıyor, seçimin kabul. Ama salondaki herkes bunu bir kenara yazdı.'],
      [N, 'Kadir Baba sandalyesini masaya çekiyor. Şahin Reis’in adamlarından biri arkasına geçiyor; senin on iki yıldır durduğun yere.'],
      [N, 'O yerde başkasını görmek, cebinden tane düşmesinden de çok acıtıyor. Kadir Baba arkasındaki adama dönüp bakmıyor bile.'],
      ['kadir', 'Bir şey söyleyeyim {evlat}. Bu gece hırsızı bulursan, kim olursa olsun, buraya getir. Kim olursa olsun. Anladın mı?'],
      [N, '“Kim olursa olsun” derken sesi bir an çatallanıyor. Bir şey mi biliyor, bilmekten mi korkuyor?'],
      ['sahin', 'Saat ikiye çeyrek var. Ezan altıya yirmi kala okunur. O ezan bitmeden buraya döneceksin.'],
      [N, 'Şahin Reis mendili katlayıp imameyle taneyi içine sarıyor, elini üstüne koyuyor. Kuş yavrusu tutar gibi.'],
      [N, 'Cevdet’in kafesinden bir kanat çırpışı. Bir tek sen dönüp bakıyorsun.'],
      [N, 'Ezana dört saat. Nereden başlayacağın belli: şalteri indiren adamdan. Merdivene yürüyorsun.']],
      next: 't2sahin' },

    // ---------- Üst kat: Nejat ----------
    b3: { set: 'gazino_ust', on: ['nejat', 'leyla?kefil_leyla', 'rustem?rustem_yaninda'], lines: [
      [N, 'Leyla yanına geliyor. Tahsin arkanızdan bir şey söylüyor, ikiniz de duymazdan geliyorsunuz.', 'kefil_leyla'],
      ['leyla', 'Beni seçtin. Amcam bunu sevmedi. Babam da sevmedi ama belli etmedi. Senin baban da sevmedi. Neyse, çok kişiyi üzdük. Nereden başlıyoruz?', 'kefil_leyla'],
      [N, 'Rüstem kolunu omzuna atıyor: “Akıllı seçim kuzum. Aile ailedir.” Yine nane kokusu. Bu gece o kokuyu fazla sık duyuyorsun.', 'rustem_yaninda'],
      [N, 'Merdivende Leyla’nın gözünü sırtında hissediyorsun. Dönmüyorsun.', 'rustem_yaninda'],
      [N, 'Şahin Reis’in adamlarından biri on adım arkanda. Durunca duruyor, yürüyünce yürüyor. Ayakkabıları gıcırdayan bir gölge.', 'yalniz'],
      [N, 'Üst katta, Nejat’ın odasında lamba sallanıyor. Çuhada iskambil destesi hâlâ duruyor.'],
      [N, 'Nejat masanın arkasında, kendi koltuğunun ucuna misafir gibi ilişmiş. Suyuna hiç dokunmamış.'],
      [N, 'Masanın köşesinde plak kabı. Mualla Hanım’ın gülen yüzü tavana bakıyor.'],
      ['nejat', 'Biliyordum geleceğini. Beni de mi teslim edeceksin? Edeceksen hemen et. Bekletme. Beklemek daha kötü.'],
      [N, 'Mahzende yakasına yapışmıştın. Nejat düzgün yakasını yine düzeltiyor, gözü kapıda.', 'nejat_sikisti'],
      [N, 'Mahzende ona sigara vermiştin. Nejat çekmeceden bir paket çıkarıp sana uzatıyor. Borç ödüyor gibi.', 'nejat_yumusak'],
      [N, 'Sandıkları gördüğünü biliyor. Gözü durmadan pencereye, Eski Ambar’ın karanlık çatısına kaçıyor.', 'mavi_korfez_gordu'],
      [N, 'Duvarda eski bir fotoğraf: sahnede beyaz kürküyle Mualla Hanım, ön masada elinde tespihle genç Hüsnü Reis, arka masada genç Kadir. İkisi de alkışlıyor.'],
      ['nejat', 'O gece ben on dört yaşındaydım. Halamın kürkünü vestiyere ben taşıdım. Bu gazinonun son güzel gecesiydi. Ertesi yıl masa devrildi, müşteri çekildi, her şey bitti.'],
      ['nejat', 'Ben bu gece o geceyi geri getirmek istedim, anlıyor musun? Plak, karanlık, şarkı. Herkesin içi yumuşasın, iki aile el sıkışsın, gazino yeniden dolsun. Aptal gibi.'],
      ['nejat', 'Ben şalteri indirdim, evet. Bir sürpriz için. Ama tespihe dokunmadım. Yemin ederim, karanlıkta masaya yaklaşmadım bile. Ben pikabın başındaydım.'],
      [N, 'Nejat senden olabildiğince uzak duruyor. Korkusu aranızda duvar gibi.', 'nejat_sikisti'],
      [N, 'Mahzende onu dinlemiştin. Nejat seni eski müşteri gibi karşılıyor; yorgun, minnettar, biraz utanmış.', 'nejat_yumusak'],
      [N, 'Sağ çekmece tam kapanmamış, aradan mavi mühürlü kâğıtların köşesi görünüyor. Nejat elini çekmecenin üstüne koyuyor. Fazla doğal.'],
      [N, 'Nejat bir şey demek istiyor; ağzı açılıp kapanıyor.'],
      [N, 'Pencerede deniz kapkara. Ezana dört saatten biraz fazla var. O “biraz” eriyor.'],
      [N, 'Leyla Nejat’ı değil gözlerini izliyor. Nejat konuştukça gözü tavana kaçıyor. Leyla yalan dinlemeyi biliyor.', 'kefil_leyla'],
      [N, 'Rüstem kapıya yaslanmış, Nejat’a bakıyor. Uzun bir bakış. Gözünü indiren Nejat oluyor.', 'rustem_yaninda'],
      [N, 'Nejat’ın parmakları çekmecenin kenarında tıkırdıyor. Nasıl konuşturacaksın?']],
      ipucu: 'Bu adamın korkusu bir kapı. O kapıyı kırarsan arkasındakini görürsün; anahtarla açarsan, arkasındaki sana kendisi gelir.',
      choices: [
        { t: 'Çekmeceyi açıp kâğıtları masaya dök', to: 'b3r', set: 'nejat_acti', adim: 't2_ezan.senet', delil: 'nejat_borc', guven: { sahin: +1 } },
        { t: 'Blöf: “Şalteri indirdiğini gören var. Kimin için yaptığını da söyledi.”', to: 'b3r', set: 'nejat_blof', adim: 't2_ezan.senet', delil: 'nejat_borc', guven: { kadir: +1 } },
        { t: '“Sen bu işin aleti oldun Nejat. Seni kimseye vermeyeceğim.”', to: 'b3r', set: 'nejat_korundu', guven: { sahin: -1, kadir: +1 } }] },

    // ---------- Vestiyer ----------
    b3r: { set: 'gazino_ust', on: ['nejat'], lines: [
      [N, 'Kâğıtlar çuhaya yayılıyor: altı senet. Altlarında Nejat’ın titrek imzası. Hepsinde aynı alacaklı: Tahsin.', 'nejat_acti'],
      [N, 'En altta gazinonun tapusu, köşesinde mavi bir rehin mührü. Yani bina artık Nejat’ın değil. Adam kendi mekânında kiracı.', 'nejat_acti'],
      ['nejat', 'Tahsin Bey dedi ki, ben öksürünce indir, plak çalsın. Borcundan düşerim dedi. Bir şalter, bir plak. Bu kadar dedi. Bu kadar sandım.', 'nejat_acti'],
      [N, 'Nejat bembeyaz oluyor: “Kim gördü?” Cevap vermiyorsun. Bu odada susmak daha çok korkutuyor.', 'nejat_blof'],
      ['nejat', 'Tahsin Bey! Tahsin Bey istedi. Borcum var ona, gazino rehin, ne yapacaktım? Çekmecede senetler. Bak, al, bak. Ama benim adımı verme.', 'nejat_blof'],
      [N, 'Nejat çekmeceyi kendi açıyor: senetler, rehin kâğıdı, hepsinde Tahsin’in adı. Eli titriyor ama gözü artık sende.', 'nejat_blof'],
      [N, 'Nejat sana bakıyor, sonra sessizce ağlamaya başlıyor. Kırk yıllık gazinonun son sahibi, kendi mekânında misafir gibi ağlıyor.', 'nejat_korundu'],
      ['nejat', 'Kimin aleti olduğumu sormadın. Sormadığın için söyleyeyim mi? Söylemeyeyim. Ama sana bir şey söyleyeyim: Saniye’ye git. Saniye her şeyi yazar. Kırk yıldır.', 'nejat_korundu']],
      next: 'b4' },

    b4: { set: 'gazino', on: ['saniye', 'leyla?kefil_leyla', 'rustem?rustem_yaninda'], lines: [
      [N, 'Vestiyere iniyorsun. Saniye Hanım gözlüğünün camlarını hırkasının ucuyla siliyor.'],
      [N, 'Çekmece kilitli, anahtar yakasının içindeki zincirde. Seni görünce yakasını kapatıyor.'],
      [N, 'Tezgâhta bir çay, yanında bir kesme şeker. Saniye Hanım çayı şekersiz içer ama şekeri hiç atmaz.'],
      ['saniye', 'Biliyordum geleceğini evladım. Herkes buraya gelir sonunda. Paltosunu almaya, şapkasını almaya. Sen de ceketini almaya gelmedin ama.'],
      ['saniye', 'Kırk bir yıl. Bu tezgâhta kırk bir yıl. Bir askı karışmadı. Mualla Hanım’ın kürkü on bir numarada dururdu, kırk bir yıl on bir numarada durdu. Bu gece benim askılarım karıştı.'],
      [N, 'Rüstem arkanda öksürüyor. Saniye Hanım’ın gözü bir an ona kayıp tezgâha iniyor, ağzı ince bir çizgi oluyor.', 'rustem_yaninda'],
      [N, 'Leyla tezgâha yaslanıyor. Saniye Hanım’ın gözü Leyla’nın tek küpesine gidiyor. Bir şey hatırlıyor, söylemiyor.', 'kefil_leyla'],
      [N, 'On dört numara boş. Ceketin şimdi salonda, masanın üstünde, delil gibi yatıyor.'],
      [N, 'On bir numarada sararmış bir etiket: “M. H.” Askı boş. Kırk bir yıldır kimse oraya bir şey asmamış.'],
      ['saniye', 'Defterime yazdığım her şey doğrudur. Ama defterimi herkese açmam. Defter bir vestiyerin namusudur.'],
      [N, 'Eli yakasındaki zincirde. Anahtar orada, biliyorsun. Nasıl isteyeceksin?']],
      ipucu: 'Kırk bir yıldır tek bir askıyı karıştırmamış biri, neye değer verir? Para mı, saygı mı, yoksa doğru mu?',
      choices: [
        { t: 'Tezgâhın önüne bir tabure çek, otur: “Mualla Hanım’ın kürkünü anlatın bana.”', to: 'b4r', set: 'saniye_nazik', adim: 't2_ezan.defter', delil: 'vestiyer_defteri', guven: { kadir: -1 } },
        { t: 'Cüzdanını çıkar, tezgâhın üstüne bir tomar para bırak', to: 'b4r', set: 'saniye_para', guven: { sahin: +1 } },
        { t: '“Saniye Hanım, ezanda beni teslim edecekler. Ceketimi kim aldı?”', to: 'b4r', set: 'saniye_dert', adim: 't2_ezan.defter', delil: 'vestiyer_defteri', guven: { leyla: +1 } }] },

    // ---------- Arka sokak: Rüstem'in teklifi ----------
    b4r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Tabureyi çekip tezgâhın önüne oturuyorsun; müşteri gibi değil, torun gibi. Saniye Hanım gözlüğünü takıp seni ilk kez iyice görüyor.', 'saniye_nazik'],
      [N, 'Gözlerinin içi gülüyor. Kırk yıldır kimse ona kürkü sormamış.', 'saniye_nazik'],
      ['saniye', 'Kar beyazdı. Tilki değil, kakım. Yakası kendi kendine kalkardı. Mualla Hanım her gece askıya kendi asardı, bana bırakmazdı. Bir tek o gece bıraktı, son gece.', 'saniye_nazik'],
      [N, 'Konuşurken zinciri çıkarıp çekmeceyi açıyor, defteri önüne koyuyor. Anlatmaya devam ederken parmağıyla bir satırı gösteriyor. Tesadüf gibi.', 'saniye_nazik'],
      [N, 'Saniye Hanım paraya, sana, yine paraya bakıyor. Tomarı parmağının ucuyla sana geri itiyor.', 'saniye_para'],
      ['saniye', 'Kırk bir yıldır bu tezgâha para bırakan çok oldu evladım. Bahşiş başka, bu başka. Defterim satılık değil. On dört numarayı biri aldı. Adını yazdım. Sana göstermem.', 'saniye_para'],
      [N, 'Çekmece kilitli kalıyor. Para cebine dönüyor ve nedense ağır geliyor.', 'saniye_para'],
      [N, 'Saniye Hanım’ın eli zincire gidiyor, duruyor, sonra çekmeceyi açıyor. “Teslim mi? Kırk bir yıl önce Mualla Hanım’ı da böyle bir gece kapıdan götürdüler. Bir daha gelmedi.”', 'saniye_dert'],
      [N, 'Defter açık. Kareli sayfa, dümdüz yazı: “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı, cebinden sigara alacakmış. 00.25: geri astı. Yakasını içe kıvırmış.”', 'delil_vestiyer_defteri'],
      [N, 'Yakasını içe kıvırmış. Masaya gelen ceketin yakası tam öyleydi. Üstelik sen sigara içmezsin.', 'delil_vestiyer_defteri'],
      [N, 'Saniye Hanım defteri kapatıyor. “Bunu ben söylemedim, defter söyledi. Defter yalan söylemez. Ben söylesem belki söylerdim.”', 'delil_vestiyer_defteri']],
      next: 't2mesaj' },

    b5: { set: 'sokak', mood: 'gece', on: ['rustem'], lines: [
      [N, 'Arka kapıdan sokağa çıkıyorsun. Islak taşlar, sarı lamba, aşağıda iskelenin ışıkları.'],
      [N, 'Sonra Rüstem geliyor. Kapıyı arkasından kapatıp sırtını yaslıyor. Artık kimse giremez, kimse çıkamaz.'],
      [N, 'Leyla içeride kaldı. Rüstem “Hanımefendi biraz dinlensin” deyip kapıyı kibarca yüzüne kapattı. Şimdi baş başasınız.', 'kefil_leyla'],
      [N, 'Bu gece sana kefil olan adam, şimdi seninle pazarlık edecek.', 'rustem_yaninda'],
      [N, 'Peşindeki adam köşede sigara yakıyor. Rüstem ona bir şey fısıldamış olmalı; adam birden manzaraya meraklı olmuş.', 'yalniz'],
      ['rustem', 'Kuzum. Konuşalım. Sen ve ben. Akıllı iki insan gibi.'],
      [N, 'Sesi gülmüyor artık. Şakası bitince Rüstem’in yüzü dayısınınkine benziyor. Bunu ilk kez fark ediyorsun.'],
      [N, 'Bir nane şekeri uzatıyor. Almıyorsun. Omuz silkip kendi ağzına atıyor.'],
      ['rustem', 'Defteri gördün. Biliyorum. Saniye kadın kırk yıldır her şeyi yazar; ben de aptal değilim. Evet, ceketini aldım. Taneyi ben koydum.', 'delil_vestiyer_defteri'],
      ['rustem', 'Saniye kadın sana bir şey göstermedi, biliyorum. Göstermez. Ama sen de aptal değilsin. Ne düşündüğünü biliyorum.', '!delil_vestiyer_defteri'],
      [N, 'Lambanın altına geçiyor. Küçükken bu sokakta top oynardınız. Kaybedince kuralları değiştirirdi.'],
      ['rustem', 'Bu iş tespihten büyük kuzum. Bir tespih için kimse barış bozmaz. Bunun arkasında para var. Senin hayatın boyunca görmediğin kadar para.'],
      ['rustem', 'Mahzene inen merdivenin başında sana sormuştum, hatırlıyor musun? Dayımdan sonra kim? Sen mi, ben mi? Cevap vermedin. Şimdi veriyorsun.', 'rustem_kapi'],
      ['rustem', 'Dayıma beni sordun. Bu salonda en çok kim kuzum der diye. Akıllıca. Ama akıllı insanlar yalnız kalır kuzum. Ben yalnız kalmanı istemiyorum.', 'rustem_sordu'],
      ['rustem', 'Dayım bitti. Ceviz çeviriyor, eski şarkıları dinliyor. Bu gece rehin kaldı, yarın emekli olur. Sonra ne olacak? Biri bu yokuşu tutmalı.'],
      [N, 'Ceketini açıyor; belinde bir tabancanın kabzası. Çekmiyor, yalnızca görmeni istiyor. Sonra ceketini kapatıyor.'],
      [N, 'Sesi yumuşuyor, kardeş sesine dönüyor. On iki yıl aynı sofrada yediniz, bayramlarda aynı eli öptünüz. O el şimdi aşağıda rehin.'],
      ['rustem', 'Bak, sana kötülük yapmak istemedim. Tane senin cebine girdi çünkü senin cebin en güvenli yerdi. Kimse sağ kolun cebinde hırsızlık aramaz sandım. Aradılar. Kader.'],
      ['rustem', 'Benimle ol. Ezanda Nejat’ı veririz. Borcu var, şalteri o indirdi, herkes inanır. Barış imzalanmaz, ama kimse de ölmez. Sen sağ kol kalırsın. Benim sağ kolum.'],
      [N, 'Rüstem elini uzatıyor, bileğinde altın kasalı eski saat parlıyor. Arka sokakta alevin ışığında parlayan saat bu.', 'golge_takip'],
      [N, 'Aşağıda bir martı bağırıyor, iskelenin ucunda bir motorun ışığı yanıp sönüyor. Rüstem dönüp bakmıyor. Gerek yok, biliyor.'],
      [N, 'Eli havada bekliyor. Ne yapıyorsun?']],
      ipucu: 'Bu el sıkışmanın üç anlamı olabilir. Ama hangi anlamı taşıdığını yalnızca sen bileceksin; ezan okunana kadar.',
      choices: [
        { t: 'Elini sık: “Peki. Ezanda Nejat.”', to: 'b6', set: 'rustem_teklif', guven: { kadir: -2 }, toast: 'Bunu Kadir Baba bilmiyor. Henüz.' },
        { t: 'Elini havada bırak: “Ben Kadir Baba’nın sağ koluyum. Seninki değil.”', to: 'b6', set: 'rustem_ret', guven: { kadir: +1 } },
        { t: 'Elini sık ama gözünü ondan ayırma: “Düşüneyim. Ezana kadar.”', to: 'b6', set: 'rustem_oyun', guven: { sahin: -1 } }] },

    // ---------- Salon: Tahsin'in masası ----------
    b6: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'sahin', 'kadir', 'leyla'], lines: [
      [N, 'Rüstem’in eli sıcak, kuru. Sıkıyor, bırakmıyor. “Akıllı kuzum, akıllı.” Sonra içeri giriyor. Sen arkasından ne yaptığını düşünüyorsun.', 'rustem_teklif'],
      [N, 'Rüstem’in eli bir süre havada kalıp iniyor. Gülümsemesi donuyor, sonra eriyor. “Yazık kuzum. Çok yazık.” İçeri giriyor.', 'rustem_ret'],
      [N, 'Elini sıkıyorsun. Rüstem gözlerinde bir şey arıyor. Bulduğunu sanıyor. “Ezana kadar. Bir dakika bile geçme.”', 'rustem_oyun'],
      [N, 'Sokakta yalnız kalıyorsun, elin cebindeki cevizde. Çevirmeyi deniyorsun. Tek ceviz dönmüyor.'],
      [N, 'Salona dönüyorsun. Saat ikiye on var, masa mahkemeye dönmüş. Bir uçta Kadir Baba, öbüründe Şahin Reis, ortada boş mendil, imame ve tek tane.'],
      [N, 'Kadir Baba’nın çayı soğumuş, tek cevizi dönmüyor. Rehinlik ona hiç yakışmıyor.'],
      [N, 'Tahsin bir hesap defterine bir şeyler yazıyor. Purosunun ısırılmış ucu ıslak.'],
      [N, 'Leyla babasının arkasında. Seni görünce doğruluyor. Sonra gözünü amcasının yelek zincirine, gümüş makasa çeviriyor, yine sana dönüyor.'],
      [N, 'Masanın altında “makas” demişti. Şimdi aynı kelimeyi gözüyle söylüyor.', 'leyla_ortak'],
      [N, 'Rüstem dayısının kulağına bir şey fısıldıyor, Kadir Baba başını sallıyor. Rüstem doğrulurken sana bakıyor: anlaştık, değil mi?', 'rustem_teklif'],
      [N, 'Rüstem kapının yanında, sana hiç bakmıyor.', 'rustem_ret'],
      [N, 'Rüstem Tahsin’in yere düşen kalemini alıp uzatıyor. Tahsin almadan önce bir an duraksıyor. Bu gece böyle küçük bir nezaket fazla büyük görünüyor.', 'rustem_oyun'],
      [N, 'Senet hâlâ masada. Yedinci maddedeki o küçük mürekkep lekesi. Kâtibin eli tam orada titremişti. Niye orada?', 'senet_okudu'],
      [N, 'Ambarın kâğıtlarını sormuştun, Tahsin “Hesap ortada” demişti. Hesap ortada mı, onun defterinde mi?', 'ambar_soru'],
      [N, 'Kadir Baba’ya Tahsin’in adını vermiştin. Kanıtsız ağzına alma demişti. Tahsin karşında, sen hâlâ kanıtsızsın.', 'supheli_tahsin'],
      [N, 'Tahsin’in purosu yirmi yıldır hiç yanmadı. Peki o makas yirmi yılda kaç puro kesti? Puro dışında neler?'],
      ['tahsin', 'Döndün. Hırsızı buldun mu evladım? Yoksa hırsız seni mi buldu?'],
      ['sahin', 'Tahsin. Sus. Bırak konuşsun.'],
      [N, 'Tahsin susuyor, gözlüğünü siliyor. Gözlüksüz yüzü bir an çok yaşlı. Sonra gözlüğü takıyor, yine kâtip.'],
      [N, 'Nejat’ın senetleri senin cebinde. Hepsinde Tahsin’in adı. O adı aklından çıkaramıyorsun.', 'delil_nejat_borc'],
      [N, 'Makas Tahsin’in yelek zincirinde sallanıyor. Gümüş, küçük, parlak. Nasıl yaklaşacaksın?']],
      ipucu: 'Bir şeyi görmek için onu istemek gerekir. Ama kimin istediği, kimin kızacağını belirler.',
      choices: [
        { t: 'Tahsin’e dön: “Purunuzu ben keseyim mi Tahsin Bey? Makasınızı verin.”', to: 'b7', set: 'makas_acik', adim: 't2_ezan.makas', delil: 'puro_makasi', guven: { sahin: -1 } },
        { t: 'Leyla’ya fısılda: “Amcandan makasını iste. Sana hayır demez.”', to: 'b7', set: 'makas_leyla', adim: 't2_ezan.makas', delil: 'puro_makasi', guven: { leyla: +1 }, if: 'leyla>=3' },
        { t: 'Makası bırak. Şahin Reis’e dön: “Nejat’ın borcu çok. Şalteri o indirdi.”', to: 'b7', set: 'nejat_suclandi', guven: { sahin: +1 } }] },

    // ---------- Sahne önü: boş kafes, Leyla ----------
    b7: { set: 'gazino', on: ['leyla', 'tahsin'], lines: [
      [N, 'Tahsin bir an donuyor, sonra kibarca gülümsüyor. Makası zincirden çözüp sana uzatıyor.', 'makas_acik'],
      ['tahsin', 'Buyur. Yirmi yıldır kimse benden bunu istemedi. Kes bakalım puromu. Yakmayacağım ama kes.', 'makas_acik'],
      [N, 'Şahin Reis’in yüzü kararıyor. Kardeşinin makasını istemek, herkesin önünde cebini aramak gibi bir şey.', 'makas_acik'],
      [N, 'Leyla amcasının yanına geçip elini omzuna koyuyor: “Amca, makasını verir misin? Tırnağım kırıldı.” Tahsin yeğenine hayır diyemiyor.', 'makas_leyla'],
      [N, 'Leyla makası tırnağına götürüyor, duruyor, ağzına bakıyor. Sonra avucunu açıyor. Makas şimdi senin avucunda.', 'makas_leyla'],
      [N, 'Makası çeviriyorsun. Ağzı jilet gibi. İki bıçağın birleştiği yerde saç kadar ince, bal rengi bir lif sıkışmış: ipek.', 'delil_puro_makasi'],
      [N, 'Tahsin’in elleri masada kıpırdamıyor, gözü makasta. Ömründe hiç susmadığı kadar susuyor.', 'delil_puro_makasi'],
      [N, 'Makası geri veriyorsun. Tahsin zincirine takarken elleri neredeyse hiç titremiyor. Neredeyse.', 'delil_puro_makasi'],
      [N, 'Şahin Reis “Nejat” diyor, adı ağzında tartarak. Tahsin defterine bir satır daha yazıyor. Leyla sana hayal kırıklığıyla bakıyor.', 'nejat_suclandi'],
      [N, 'Kadir Baba makas isteyen sağ koluna bakıyor. Gözünde bir şey parlıyor. Korku mu, gurur mu?', 'makas_acik'],
      [N, 'Kadir Baba bir şey görmedi; masada Leyla’nın kırık tırnağından başka bir şey olmadı. Ama Şahin Reis kızına uzun uzun bakıyor.', 'makas_leyla'],
      [N, 'Sahnenin önüne yürüyorsun. Cevdet’in kafesi örtülü, altından kanat sesleri geliyor.'],
      [N, 'Örtüyü kaldırıyorsun. Cevdet tünekte, tüyleri kabarık. Yem kabı devrilmiş, ne tane var ne ip.'],
      [N, 'Ama kafesin tavanında bir tel eğilmiş. Bir şey oradan zorla geçirilmiş gibi.'],
      [N, 'Bir saat önce kabın dibinde kehribar kırıntıları vardı. Şimdi yok. Biri kabı boşaltmış.', 'kafese_bakti'],
      [N, 'Kafesin mandalı yukarıda, açık. Cevdet isterse çıkar. Belki çıktı da, işini bitirip döndü.'],
      [N, 'Cevdet seni görünce “Hoş geldin” diyor. Sonra kanadını açıyor, sanki kafesin üstünü, karanlık sahne tavanını gösteriyor.', 'cevdet_dost'],
      [N, 'Salonun arkasında Rüstem de kafese bakıyor. Hesabı tutmayan adam yüzü. Sonra dönüp gidiyor.'],
      [N, 'Leyla kafesin önüne geliyor. Cevdet tüylerini indirip plaktaki şarkının notasını ıslıkla çalıyor.'],
      ['leyla', 'Dedem bu şarkıyı sabahlara kadar dinlerdi. Annem ölünce ben de dinledim. Cevdet’e ben öğretmedim ama, o zaten biliyordu. Kırk yıldır biliyor.'],
      [N, 'Leyla cebinden senin çakmağını çıkarıp avucunda çeviriyor. “Hâlâ yakmadım. Yakmayacağım galiba. Geri vermeyeceğim de.”', 'cakmak_leylada'],
      [N, 'Bir kere yakmayı deniyor; kıvılcım var, alev yok. Gülüyor: “Senin gibi. Kolay yanmıyor.”', 'cakmak_leylada'],
      [N, 'Leyla Cevdet’in başını kaşıyor. Papağan gagasını Leyla’nın tek küpesine uzatıyor. Leyla geri çekilip gülüyor: “Öbürünü de mi istiyorsun hırsız?”'],
      [N, 'Leyla eğilip şarkının ikinci dizesini mırıldanıyor, sonra sana dönüyor.'],
      [N, 'Salonun öbür ucunda Şahin Reis başını kaldırıyor. Kızının sesini tanıyor, bir şey demiyor.'],
      ['leyla', 'Sen biliyor musun devamını? Kehribar gecelerde, bir tane düştü yere. Sonrası?'],
      [N, 'Aranızda bir adım var. Salonun öbür ucunda iki aile ve bir rehin. Ne yapıyorsun?']],
      ipucu: 'Bu kadın sana bir şarkının devamını soruyor; aslında başka bir şeyin devamını soruyor. Ona ne verirsen, ezanda o sana geri döner.',
      choices: [
        { t: 'Şarkının devamını alçak sesle söyle: “...kimse eğilip almadı, kaldı orada sabaha.”', to: 'b8', set: 'leyla_sarki', guven: { leyla: +1 } },
        { t: '“Leyla, ceketimi Rüstem almış. Taneyi o koymuş. Sana söylemem gerek.”', to: 'b8', set: 'leyla_biliyor', guven: { leyla: +1, kadir: -1 } },
        { t: 'Bir adım geri çekil: “Şarkı bilmem. Ezana kadar işim var.”', to: 'b8', set: 'leyla_geri', guven: { kadir: +1, leyla: -1 } }] },

    // ---------- Üst kat: Kadir Baba'nın sınavı ----------
    b8: { set: 'gazino_ust', on: ['kadir'], lines: [
      [N, 'Cevdet başını bir o yana bir bu yana çevirip dinliyor. Sonra tek kelimeyi yumuşacık tekrarlıyor: “Sabaha.”', 'leyla_sarki'],
      [N, 'Leyla ilk kez gerçekten gülüyor: “Bunu uydurdun. Ama güzel uydurdun.” Eli bir an parmaklıkların üstünde senin elinin üstünde. Cevdet ikinizi şaperon ciddiyetiyle izliyor.', 'leyla_sarki'],
      [N, 'Leyla’nın yüzünden renk çekiliyor. “Rüstem” diyor sadece. Gözü amcasına kayıyor. Korktuğu belli.', 'leyla_biliyor'],
      ['leyla', 'Bunu bana söylemen... Kadir Baba bilse seni... Neyse. Söyledin. Ben de duydum. Şimdi ikimiz biliyoruz.', 'leyla_biliyor'],
      [N, 'Leyla örtüyü kafese geri çekiyor: “Haklısın. İşin var.” Sesinde hiçbir şey yok. Bu hiçbir şey her şeyden kötü.', 'leyla_geri'],
      [N, 'Merdivenden biri sesleniyor: Kadir Baba seni istiyor. Şahin Reis on dakika izin vermiş.'],
      [N, 'Kadir Baba yeşil çuhalı masaya oturmuş. Önünde kapalı bir deste, elinde tek ceviz.'],
      ['kadir', 'Otur {evlat}.'],
      [N, 'Oturuyorsun. On iki yılda ilk kez karşısında. Hep arkasında durdun, sandalye bile yabancı geliyor.'],
      [N, 'Masada senin cebindeki cevizin eşi duruyor. Kadir Baba ona dokunmuyor. Elleri bu gece ilk kez boş.'],
      ['kadir', 'Bir saattir orada oturuyorum. Rehin olmak neymiş, öğrendim. İnsan kendi masasında misafir oluyor. Kendi çayı soğuyor, kendi sözü dinlenmiyor.'],
      ['kadir', 'Rüstem bana geldi. Dedi ki, sağ kolum karşı tarafın kızıyla fısıldaşıyor. Dedi ki, ezan okunmadan o kızla bu şehirden gidecek. Tane de o yüzden cebindeymiş. Kaçmadan önce bir hatıra.'],
      [N, 'Bunu söylerken sesi değişmiyor. Gözü bir an bile gözünden ayrılmıyor.'],
      [N, 'Parmağını destenin üstüne koyuyor ama kâğıdı çevirmiyor.'],
      ['kadir', 'Rüstem yedi yaşındayken babası öldü. Annesi bana getirdi, eşikte bıraktı. “Bu senin” dedi. O gün bugündür benim. Sen on iki yıl önce geldin. Sen de benimsin. Ama başka türlü.'],
      ['kadir', 'Ben Rüstem’e inanmadım. Ama inanmadığımı ona söylemedim. Sana da söylemeyeceğim. Sen bana söyleyeceksin.'],
      [N, 'Yeleğinin cebinden bir anahtarlık çıkarıp masaya koyuyor. Yirmi anahtar.'],
      [N, 'Tek tek çeviriyor: ev, yazıhane, araba, kasa. Bir anahtarın yerinde boşluk var; halkanın o kısmı parlak.'],
      ['kadir', 'Bir şey daha. Ambarın anahtarı burada değil. Yirmi yıldır bu halkada taşıdım. Akşam evden çıkarken vardı. Şimdi yok. Bu gece benim cebime kim girebilir {evlat}? Sen. Bir de...'],
      [N, 'Cümleyi bitirmiyor. Gerek yok. Bu gece ceketine en çok yaklaşan iki kişi var: biri sensin. Öbürü kolunu omzuna atan, ona “dayı” diyen.'],
      [N, 'Tek cevizi senin önüne koyuyor. Şimdi iki ceviz de senin önünde.'],
      [N, 'Masanın altında dizin titriyor. Kadir Baba görmüyor. Ya da görmezden geliyor.'],
      ['kadir', 'Bana ne söyleyeceksin?']],
      ipucu: 'Kadir Baba sana bir soru soruyor ama asıl sınadığı şey cevabın değil. Doğruyu söylemek ile sadık kalmak bu gece aynı şey olmayabilir.',
      choices: [
        { t: '“Baba. Ceketimi Rüstem aldı. Ambarın anahtarı da onda.”', to: 'b8r', set: 'kadire_rustem', guven: { kadir: -1 }, toast: 'Kadir Baba’nın yüzü taşa döndü.' },
        { t: 'Cevizleri ona geri it: “Ben senin sağ kolunum. Gerisini ezanda görürsün.”', to: 'b8r', set: 'yemin', guven: { kadir: +1 } },
        { t: '“Leyla bu işte yok Baba. Onun adını kimse ağzına almasın.”', to: 'b8r', set: 'leyla_savundu', guven: { leyla: +1, kadir: -1 } }] },

    // ---------- Eski Ambar ----------
    // ---------- Yokuş: Kadir Baba'nın cevabı, Leyla ----------
    b8r: { set: 'gazino_ust', on: ['kadir'], lines: [
      [N, 'Kadir Baba bir süre susup gözlerini kapatıyor. “Kendi kanım. Kız kardeşimin oğlu.” Gözünü açınca karşında başka bir adam var.', 'kadire_rustem'],
      ['kadir', 'Kanıtın varsa getir. Kanıtın yoksa bir daha onun adını ağzına alma. Rüstem benim kanım. Sen benim seçimim. Kanla seçim arasında kalırsam, hangisini seçerim, ben de bilmiyorum.', 'kadire_rustem'],
      [N, 'Kadir Baba cevizlerden birini geri alıyor, öbürünü önünde bırakıyor. Tek kelime etmeden.', 'yemin'],
      ['kadir', 'İyi. Ezanda görürüm. Ama bil ki ezanda göreceğim şey ya bir hırsız olacak ya bir evlat. Arası yok.', 'yemin'],
      [N, 'Kadir Baba uzun uzun bakıyor: “Demek öyle. Bir kızın adı için babana yüz çevirdin.” Cevizini alıp kalkıyor. Biri hâlâ sende ama onu istemiyor.', 'leyla_savundu']],
      next: 'b8b' },

    b8b: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Saat üçe çeyrek var, ezana üç saat. Arka kapıda denizden soğuk, mazot kokulu bir rüzgâr.'],
      [N, 'Yokuştan aşağı, iskeleye, Eski Ambar’a iniyorsun. Bu yokuşu bin kere indin, hiç bu kadar uzun gelmemişti.'],
      [N, 'Leyla arka kapıda bekliyor. Kefilin o, seni bırakmıyor.', 'kefil_leyla'],
      [N, 'Yokuşun ortasında arkandan topuk sesleri. Leyla, tek başına. Nefes nefese: “Rüstem seni izliyor. Ben de seni izliyorum. Benimki daha iyi niyetli.”', '!kefil_leyla'],
      [N, 'Yokuş dik ve ıslak. Aşağıda deniz siyah, ambarın çatısı denizden de siyah.'],
      [N, 'Bir süre konuşmadan yürüyorsunuz. Adımlarınız aynı anda düşüyor. Fark edince ikiniz de değiştiriyorsunuz; yine aynı anda.']],
      next: 't2kanit' },

    b8c: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      ['leyla', 'Yirmi yıl önce o masa neden devrildi, biliyor musun? Babam hiç anlatmaz. Annem anlatırdı. Ambar yüzünden. İki dede ambarı birlikte almış. Sonra kâğıtta yalnızca birinin adı çıkmış.'],
      ['leyla', 'Hangisinin adı çıktığını kimse söylemez. Belki ikisinin de çıkmadı. Belki kâğıt hiç olmadı. Ama iki aile yirmi yıl bunun için konuşmadı.'],
      [N, 'Leyla duvarın dibinde titreyen bir kedi yavrusunun üstüne mendilini örtüyor, sonra arkasına bakmadan yürüyor.'],
      [N, 'Tek küpesi lamba ışığında parlıyor. Öbürü tespihle aynı salonda kayboldu. Aynı salonda kaybolan şeyler aynı yere mi gider?'],
      ['leyla', 'Bu gece bittiğinde, hangimiz hangi tarafta olursak olalım, bir şey söyleyeyim mi? Bu yokuşu seninle inmek, yirmi yılın en uzun yokuşu.'],
      [N, 'Cevap veremeden iskelenin ışıkları çıkıyor önünüze. Ambarın kapısında bir şey parlıyor.']],
      next: 'b9' },

    b9: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Mahzendeki sandıklar aklına geliyor: Mavi Körfez, ambara teslim. Bu yokuşu onlar senden önce indi mi?', 'mavi_korfez_gordu'],
      [N, 'Arka sokakta bileğinde saat parlayan gölge bu yokuştan inmişti. Şimdi sen de aynı yoldasın.', 'golge_takip'],
      [N, 'Eski Ambar: taş duvarlar, demir pencereler, yer yer çökmüş çatı. Kapıda paslı zincir, zincirde iki asma kilit.'],
      [N, 'İki kilit de açık. Zincirde taze yağ parlıyor. Yirmi yıldır açılmayan kapı bu gece özenle yağlanmış.'],
      [N, 'Yerde ince bir yağ şişesi, etiketinde gazinonun adı: Yakamoz. Mahzenden mi geldi?'],
      [N, 'İçeri giriyorsun. Yosun, tuz, bir de taze talaş ve boya kokusu. Fener ışığında üst üste sandıklar: MAVİ KÖRFEZ.'],
      [N, 'Mahzendekilerin aynısı. Buraya şimdiden taşınmışlar. Kimin izniyle?', 'mavi_korfez_gordu'],
      [N, 'Köşede bir masa, üstünde gaz lambası. Camı hâlâ sıcak. Biri bir saat önce buradaydı.'],
      [N, 'Yerde bir izmarit, filtresinde nane yeşili bir iz. Yanında ıslak bir puro ucu; ısırılmış, yakılmamış.'],
      [N, 'Leyla lambanın fitilini biraz açıyor. Işık büyüyor. Bir köşede eski bir ağ, çürük bir kayık.'],
      [N, 'Masada bir dosya. Leyla açıyor, sayfa çevirdikçe yüzü değişiyor.'],
      ['leyla', 'Satış sözleşmesi. Eski Ambar ve iskele. Alıcı Mavi Körfez. Satıcılar iki aile. Babamın imzası var. Bu babamın imzası değil. Babam S harfini böyle yazmaz.'],
      [N, 'Altta ikinci imza: kocaman bir K. Lambaya tutuyorsun. K’nin içi boş, nokta yok.'],
      [N, 'Kadir Baba K’nin içine hep nokta koyar. Bu gece de koymak için kalemi kaldırmıştı, ışıklar tam o an söndü.'],
      [N, 'Şahitler hanesinde iki imza daha. Birini Leyla okuyor: Tahsin. Öbürünü sen: Rüstem.'],
      [N, 'Tarih üç hafta önce. Barış lafı çıktığı hafta. Biri barışı duyar duymaz ambarı satmış; barış gelirse satış ortaya çıkacaktı.'],
      [N, 'Son sayfada bir rakam. Leyla sıfırları sayıyor, bir daha sayıyor, sonra bırakıyor.'],
      [N, 'Leyla dosyayı bırakırken elleri titriyor. “Amcam. Amcam ve senin Rüstem’in. İki aile birbirini yerken onlar ambarı satmış.”'],
      [N, 'Olay şu: barış imzalansaydı ambarın kâğıtları sabah açılacaktı. Tespih kayboldu, masa dağıldı, kâğıtlar açılmadı. Ne tesadüf, değil mi?'],
      [N, 'Dışarıda bir motor sesi, yokuşun başında farlar. Zaman az, dosya masada. Ne yapıyorsun?']],
      sure: 9,
      ipucu: 'Bu kâğıt bir silah. Kimin elinde durduğu, ezanda kimin tetiği çekeceğini belirler.',
      choices: [
        { t: 'Sözleşmeyi katlayıp ceketinin iç cebine koy', to: 'b10', set: 'sozlesme_sende', delil: ['ambar_sozlesmesi', 'imza_noktasi'], guven: { kadir: +1 } },
        { t: 'Dosyayı Leyla’nın ellerine bırak: “Senin babanın imzası. Sen tut.”', to: 'b10', set: 'sozlesme_leylada', delil: 'ambar_sozlesmesi', guven: { leyla: +1 } },
        { t: 'Her satırı ezberle, dosyayı yerinde bırak; tuzak bozulmasın', to: 'b10', set: 'sozlesme_yerinde', varsayilan: true, delil: ['ambar_sozlesmesi', 'imza_noktasi'], guven: { sahin: +1 } }] },

    // ---------- İskele: iki aile ----------
    b10: { set: 'iskele', mood: 'gece', on: ['leyla', 'kadir', 'sahin', 'rustem', 'tahsin'], son: true, lines: [
      [N, 'Kâğıdı cebine koyuyorsun. Kalbinin üstünde, cevizin yanında.', 'sozlesme_sende'],
      [N, 'Leyla dosyayı göğsüne bastırıyor. Kulağında annesinin küpesi, kucağında babasının sahte imzası.', 'sozlesme_leylada'],
      [N, 'Dosyayı kapatıp bulduğun gibi bırakıyorsun. Lambaya bile dokunmuyorsun. Tuzak yerinde.', 'sozlesme_yerinde'],
      [N, 'Leyla kapıda elini elinin içine koyuyor. Soğuk, ince parmaklar. “Ne olursa olsun, bunu ikimiz gördük. Biri inkâr ederse öbürü hatırlar.”'],
      [N, 'Elini bırakmıyorsun, o da bırakmıyor. Eşikte iki aileden iki kişi el ele. Belki yirmi yılda ilk kez.'],
      [N, 'Ambardan çıkıyorsunuz. Işık yüzüne çarpıyor.'],
      [N, 'İskelenin iki ucunda iki araba, farları tam üstünüzde birleşiyor. Gölgen ambarın duvarında dev gibi uzanıyor.'],
      [N, 'Soldaki arabadan Kadir Baba iniyor. Rehinlikten çıkmış ya da çıkmak için izin istememiş. Arkasında Rüstem.'],
      [N, 'Sağdaki arabadan Şahin Reis, arkasında Tahsin. Gözlüğü farlarda bembeyaz.'],
      ['rustem', 'Dayı, ben sana söyledim! Kaçıyor! Karşı tarafın kızıyla, ambardan bir şeyler alıp kaçıyor!'],
      ['tahsin', 'Ağabey, kızını kaçırıyor! Ambara girmişler. Sekizinci madde, ağabey. Ambarın kapısını tek başına açan barışı bozmuş sayılır.'],
      [N, 'Kapıyı sen açmadın, açıktı. Ama kapının önünde duran sensin. Bu semtte nerede durduğun, ne yaptığından çok konuşulur.'],
      [N, 'Rüstem kolunu dayısının önüne uzatmış. Tahsin ağabeyinin gölgesinde. İkisi birbirine hiç bakmıyor; bu gece hiç bakmadılar.'],
      [N, 'İki taraftan adamlar iniyor. Kimse silah çekmiyor. Kimse elini silahından da çekmiyor.'],
      [N, 'Sokakta elini sıktığın Rüstem şimdi seni parmağıyla gösteriyor. Hangi sözünü tutacak?', 'rustem_teklif'],
      [N, 'Sokakta elini havada bırakmıştın. Şimdi onun eli ceketinin içinde.', 'rustem_ret'],
      [N, '“Düşüneyim” demiştin. Gözleri soruyor: düşündün mü kuzum?', 'rustem_oyun'],
      [N, 'Cebinde iki ceviz var, Kadir Baba’nın elleri ise bomboş.', 'yemin'],
      [N, 'Cebinde bir ceviz var, Kadir Baba’nın avucunda öbürü. İkisi de dönmüyor.', '!yemin'],
      [N, 'Sözleşme iç cebinde. Şimdilik kimse görmüyor. Ama herkes görecek.', 'sozlesme_sende'],
      [N, 'Leyla dosyayı paltosunun içine saklamış. Tahsin’in gözü bir an paltoya gidiyor.', 'sozlesme_leylada'],
      [N, 'Sözleşme arkadaki ambarda. Tahsin’in gözü aralık kapıya kayıyor. Gidip bakmak istiyor, gidemiyor.', 'sozlesme_yerinde'],
      ['kadir', '{evlat}. Gel. Yanıma gel.'],
      ['sahin', 'Leyla, kızım, buraya gel. Sen de, Kadir’in sağ kolu. Olduğun yerde kal. Bir adım atma.'],
      [N, 'Şahin Reis’in gözü kızında. Kefil kefil olduğunun yanından ayrılmaz. Ama baba da kızını yanında ister.', 'kefil_leyla'],
      [N, 'Leyla’yı buraya kimse yollamadı, yokuşu kendi indi. Şahin Reis bunu en çok sana affetmeyecek.', '!kefil_leyla'],
      [N, 'Leyla yanında, kolu koluna değiyor. Babasına gitmiyor.'],
      [N, 'Solunda Kadir Baba, sağında Şahin Reis, önünde deniz, arkanda ambar. Minarede ışık yanıyor.'],
      [N, 'Kimse konuşmuyor. Burada ilk konuşan ilk ateş eden olur.'],
      [N, 'Cebinde kesik ipiyle imame ağırlaşıyor.', 'imame_sende'],
      [N, 'İki aile de sana bakıyor. Bir adım atman lazım. Hangi tarafa?']],
      gelecek: 'Gelecek bölümde, sezon finalinde: ezana kırk dakika var. Tespih hâlâ kayıp, sözleşme senin elinde ya da değil, ve iki aileden biri bu sabah iskeleden eksik dönecek. Barış masası son kez kuruluyor.' }
  }
};
