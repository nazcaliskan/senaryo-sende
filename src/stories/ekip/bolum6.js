import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 6: "Altı Yıllık Küslük"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Zeynep'in masasında imzasız bir istifa dilekçesi: babası Komiser Necati Kaya, annesinin hastane borcunu Behram'ın ödemesi,
// altı yıl önce Tuna Yapı'nın avukatı olan ağabeyi Kerem. Leyla sabah arar ve nereye gidildiğini sorar; ona noteri söylersen
// noterin çekmecesi yarım saatte boşalır. Noter Cengiz kaçar. Akşam Kıyı Lokantası'nda Ilgaz'la sevgili rolü: Behram, müdür,
// kahverengi bir zarf, koridorda Kerem. Gece Leyla ağlayarak arar: bürosu yanıyor.
// Mekânlar: resmi_daire (karakol), sokak (Karaköy, pasaj), avukat_burosu (noterlik), kafe (Kıyı Lokantası).
// Okunan önceki bayraklar: k4_mudur_*, k4_leyla_*, k5_selin_*, k5_zeynep_*.
// Büyük kararlar: k6_leyla_soyle / k6_leyla_yalan (g1c) · k6_noter_yakala / k6_noter_takip (g5, süreli).
// Mini oyunlar: g6kanit notere ne götürüyorsun (kanıt) · g6zeynep Zeynep yazıyor (sohbet) · g5 süreli karar.
// Genişletme (2026-12): g2d değnekçi (g6_degnek_* -> g5e) · g5s noterin sekreteri (g6_ajanda -> g6, g6_saadet_numara -> g8) ·
//   g6t müdür masaya gelir (g6_mudur_sevgili / g6_mudur_dogum -> g6m).

export const cast = { cengiz: kadro.cengiz, behram: kadro.behram, kerem: kadro.kerem, mudur: kadro.mudur, leyla: kadro.leyla, selin: kadro.selin };

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Tapuda yedi satış vaadi bulundu; yedisinde de aynı noterin mührü var.'],
    ['Gazeteci Selin’e yedi adresi gösterdin.', 'k5_selin_ortak'],
    ['Gazeteci Selin’i dosyanın dışında tuttun.', 'k5_selin_sus'],
    ['Zeynep’e ağabeyi Kerem’i doğrudan sordun.', 'k5_zeynep_sor'],
    ['Zeynep’in ağabeyini bildiğini ondan sakladın.', 'k5_zeynep_sakla']],
  gorevler: [
    { id: 'e6_kuslik', ad: 'Altı yıllık küslük', alt: 'Bir dilekçe, bir noter, bir lokanta. Bu dosyada herkesin bir ağabeyi var.',
      adimlar: [{ id: 'dilekce', ad: 'Zeynep’in dilekçesine karar ver' }, { id: 'hazir', ad: 'Notere doğru delille gir' }, { id: 'zarf', ad: 'Noterin zarfını incele' },
        { id: 'lokanta', ad: 'Kıyı Lokantası’nda masayı izle' }], gerek: 3,
      odul: { guven: { zeynep: +1 }, not: 'Zeynep sana daha çok güveniyor · ipucu: talimatlar hep aynı kokuyla geliyor.' } }],
  nodes: {

  g6soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
    [N, 'Gece on bir. Bir lokantanın kapısında telefon çalıyor. Bir kadın ağlıyor, nefes nefese.'],
    [N, '“Büro yanıyor. Arşivim yanıyor. Elim... Elim yandı.”'],
    [N, 'Bu sabah aynı ses sana kibarca nereye gittiğini sormuştu.']],
    next: 'g1' },

  g1: { set: 'resmi_daire', bolum: 'Bölüm 6 · Altı Yıllık Küslük', on: ['zeynep'], lines: [
    [N, 'Sabah sekiz. Zeynep’in masasında tek bir kâğıt var, bilgisayarın klavyesinin üstüne konmuş: İstifa dilekçesi. Altında imza yeri boş.'],
    [N, 'Zeynep pencerenin önünde, kahvesi elinde. Seni görünce dilekçeyi sana doğru itiyor. “Dün gece söylemiştim” diyor.', 'k5_zeynep_sor'],
    [N, 'Zeynep pencerenin önünde. Sana dönmeden konuşuyor: “Dün gece telefonu gördün. Gördüğünü biliyorum. Sustun.”', 'k5_zeynep_sakla']],
    next: 'g1a' },

  g1a: { set: 'resmi_daire', on: ['zeynep'], lines: [
    ['zeynep', 'Babam Komiser Necati Kaya’ydı. Cemil Amir’le on yıl aynı ekipte. Ben dokuz yaşındayken bir yangında öldü. Bir depo yangınında.'],
    [N, 'Zeynep pencereden avluya bakıyor. Avluda kurumuş sardunyalar, eski bir bisiklet.'],
    ['zeynep', 'Fenerkapı’da bir tekstil deposu. Yirmi yıl önce. Dosya kapandı. Kaza dediler. Babam o depoya bir ihbar üzerine girmişti.'],
    ['zeynep', 'Annem hastalandı. Hastane borcu bir ev parasıydı. Bir gün borç kapandı. Kim kapattı biliyor musun? Behram Tuna.'],
    ['zeynep', 'Kerem altı yıl önce Tuna Yapı’nın avukatı oldu. İlk işi Fenerkapı’da on iki ailenin evden çıkarılmasıydı. O gün bana bir şey dedi.'],
    [N, 'Zeynep kahvesini masaya bırakıyor. Fincanın kenarında dudağının izi yok; hiç içmemiş.'],
    ['zeynep', '“Sen babamın kızısın, ben annemin oğluyum.” O günden beri konuşmuyoruz.']],
    tepki: [{ satir: 4, secenekler: [{ t: 'Behram mı?', y: 0, cevap: 'Behram. Annem öldü, borç kapandı, Kerem Behram’ın oldu.' }, { t: '(sus)', y: 1 }] }],
    next: 'g1x' },

  g1x: { set: 'resmi_daire', on: ['zeynep'], soru: 'Dilekçeyi ne yapacaksın?', lines: [
    ['zeynep', 'Bu dosyada ağabeyimin adı geçiyorsa ben bu dosyada olamam. Kural bu. Dilekçeyi müdüre ben götürmeyeceğim. Sen götüreceksin. Ya da götürmeyeceksin.'],
    [N, 'Dilekçe masada. Zeynep yeşil kalemini, kapağını dişlemeden tutuyor.']],
    ipucu: 'Bu kâğıt Zeynep’in kendi elinden çıktı ama kararı sana bıraktı. Kâğıdı ne yaparsan, onu da öyle tutarsın.',
    choices: [
      { t: 'Dilekçeyi al, ikiye yırt: “Size inanıyorum komiserim. Kalın.”', to: 'g1b', set: 'zeynep_guven', guven: { zeynep: +1 }, adim: 'e6_kuslik.dilekce' },
      { t: '“Kalın. Ama Kerem’le bir görüşme ayarlayın; ben de orada olayım.”', to: 'g1b', set: 'zeynep_test', guven: { cemil: +1 }, adim: 'e6_kuslik.dilekce' }] },

  g1b: { set: 'resmi_daire', on: ['zeynep', 'leyla'], lines: [
    [N, 'Kâğıt iki parça oluyor. Zeynep parçalara bakıyor, sonra sana. Hiçbir şey söylemiyor; parçaları toplayıp çekmecesine koyuyor.', 'zeynep_guven'],
    ['zeynep', 'Kerem’le mi? Altı yıl. Peki. Bu dosya bitince. Ama sen de orada olacaksın, söz verdin.', 'zeynep_test'],
    [N, 'Telefonun çalıyor. Ekranda bir isim: Leyla Aksoy.'],
    ['leyla', 'Günaydın ortak. Sarıyer’e gittiğini duydum. Melahat Hanım’ın dolabında ne vardı? Bir dosya mı?', 'k4_leyla_ortak'],
    ['leyla', 'Günaydın. Zeynep Hanım’a ulaşamadım, size soruyorum. Sarıyer’de Melahat Hanım’ın dolabında bir dosya mı buldunuz?', 'k4_leyla_zeynep']],
    next: 'g1c' },

  g1c: { set: 'resmi_daire', on: ['zeynep', 'leyla'], soru: 'Leyla’ya bugün nereye gittiğini söyleyecek misin?', lines: [
    [N, 'Dolap. Melahat Teyze’nin evinde sen vardın, Ilgaz vardı, bir de Selin. Leyla dolaptan nereden haberdar?'],
    ['leyla', 'Sigortanın da bir dosyası var, anlarsın. Birbirimize yardım edersek iş çabuk biter. Bugün nereye gidiyorsunuz? Belki ben de gelirim.'],
    [N, 'Zeynep kaşlarını kaldırıp seni izliyor. Telefon kulağında, bir saniye.']],
    ipucu: 'Bu kadın her şeyi senden önce duyuyor. Ona söylediğin yer, gittiğinde nasıl bulacağını belirler.',
    choices: [
      { t: '“Bugün Karaköy’e, bir notere gidiyorum. Cengiz Aydemir. Tanır mısınız?”', to: 'g2', set: 'k6_leyla_soyle', guven: { zeynep: -1 },
        buyuk: 'Leyla’ya noteri söyledin. Nereye gittiğini artık o da biliyor.' },
      { t: '“Sarıyer’de bir şey yoktu. Yaşlı bir kadın, bir fincan çay. Bugün masa başıyım.”', to: 'g2', set: 'k6_leyla_yalan', guven: { zeynep: +1 },
        buyuk: 'Leyla’ya yalan söyledin. Noter bu sabah seni beklemiyor.' }] },

  g2: { set: 'resmi_daire', on: ['zeynep', 'leyla'], lines: [
    ['leyla', 'Cengiz Bey mi? Tanırım tabii. Yaşlı, kibar bir adam. Kolay gelsin.', 'k6_leyla_soyle'],
    ['leyla', 'Masa başı. Anlıyorum. Ben de bugün masa başıyım. Kolay gelsin.', 'k6_leyla_yalan']],
    next: 'g2b' },

  g2b: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    [N, 'Telefonu kapatıyorsun. Kapı açılıyor ve koltuk değnekleriyle Cemil Amir giriyor, alçılı bacağı önde.'],
    ['cemil', 'Evde domatesle konuşmaktan iyidir. Bir ay raporluyum ama karakolun çayı raporlu değil.'],
    ['zeynep', 'Amirim, eve gidin. Lütfen.'],
    ['cemil', 'Giderim. Önce çaylağı notere götüreyim. Minibüsü ben sürmeyeceğim, o sürecek. Ben yalnızca bakacağım.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Hoş geldiniz amirim.', y: 1, cevap: 'Hoş bulduk. Çay var mı?' }, { t: '(değneğe bak)', y: 0 }] }],
    next: 'g2c' },

  g2c: { set: 'sokak', on: ['cemil'], lines: [
    [N, 'Minibüs Galata Köprüsü’nde. Sen sürüyorsun; Cemil Amir yanında, alçılı bacağı torpidoya dayalı.'],
    ['cemil', 'Necati’yi sordu mu sana? Zeynep. Sormaz. O kendi anlatır, başkasına anlattırmaz.'],
    ['cemil', 'O gece depoya Necati girdi, ben dışarıda telsizdeydim. On dakika dedi. Sonra yangın. Ben kapıya koştum, kapı içeriden kilitliydi.'],
    [N, 'Cemil Amir camı açıyor. Köprüden balık tutanların oltaları rüzgârda titriyor.'],
    ['cemil', 'Yirmi yıl o kapıyı düşündüm çaylak. İçeriden kim kilitledi? Dosyayı kapattılar. Eksper raporu “kaza” dedi.'],
    ['cemil', 'O kızın babasını ben kurtaramadım. Kızı kurtarırım ama. Bunu bil.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Sizin suçunuz değil.', y: 1, cevap: 'Herkes öyle der. Kapı bunu bilmez.' }, { t: '(sus, yola bak)', y: 0 }] }, { satir: 5, secenekler: [{ t: 'Birlikte kurtarırız.', y: 1, cevap: 'Bak sen. Birlikte.' }, { t: '(başını salla)', y: 0 }] }],
    next: 'g2d' },

  // Ek sahne (gündelik, komik): Karaköy'ün değnekçisi. Karşılığı g5e'de, kovalamacadan sonra.
  g2d: { set: 'sokak', on: ['cemil'], soru: 'Değnekçiye ne yapacaksın?', lines: [
    [N, 'Karaköy’de park yeri yok. Bir boşluğa burnunu sokar sokmaz önüne turuncu yelekli bir değnekçi atlıyor. “Elli lira, akşama kadar. Camını da silerim.”'],
    ['cemil', 'Ben bu adamı tanırım. Doksan sekizde bisiklet çalardı. Şimdi kaldırım satıyor. Terfi etmiş demek.'],
    [N, 'Değnekçi önce Cemil Amir’in alçısına, sonra sana bakıyor. “Polis misiniz?” diyor. “Polise kırk. Alçılıya otuz beş.” Arkada bir taksi korna çalıp duruyor; şoför camdan başını çıkarmış, ikinize birden söyleniyor.']],
    ipucu: 'Elli lira mı, bir kimlik mi? Bu sokakta ikisi de bir şey satın alır.',
    choices: [
      { t: 'Elli lirayı ver: “Camı da sil. Gözün de minibüste olsun.”', to: 'g6kanit0', set: 'g6_degnek_ode' },
      { t: 'Kimliğini göster: “Polise sıfır. Kaldırım da belediyenin.”', to: 'g6kanit0', set: 'g6_degnek_rozet' }] },

  g6kanit0: { set: 'sokak', on: ['cemil'], lines: [
    [N, 'Karaköy. Minibüs eski bir hanın önünde. Cemil Amir camı açıp hanın ikinci katına bakıyor: Beşinci Noterlik, tabelası solgun.'],
    ['cemil', 'Dur. Notere neyle giriyorsun? Bir noter kâğıttan korkmaz. Kendi mührünü görünce korkar.']],
    next: 'g6kanit' },

  // Mini oyun (kanıt): notere ne götüreceksin.
  g6kanit: { set: 'sokak', on: ['cemil'], lines: [
    [N, 'Cemil Amir minibüsün motorunu kapatıyor. Cebindeki boş bardağı torpidoya koyuyor ve bekliyor.']],
    ipucu: 'Cemil Amir bir noterin neyden korktuğunu söyledi. Elindekilerden hangisi doğrudan o adamı gösteriyor?',
    oyun: { tur: 'kanit', kim: 'cemil', soru: 'Cemil Amir’e ne gösteriyorsun?', esyalar: [
      { id: 'muhur', delil: 'noter_muhur', sonuc: 'dogru', tepki: '“Yedi onay, yedi mühür, hiçbir imza sahibi noteri hatırlamıyor.” Cemil Amir başını sallıyor. “Bununla gir. Masaya bunu koy, başka bir şey koyma.”' },
      { id: 'egri', delil: 'egri_s', sonuc: 'yanlis', tepki: 'Cemil Amir kayık ş’ye bakıyor. “Bu daktiloyu gösterir” diyor. “Daktilo kâğıt yazar, mühür basmaz. Cebinde dursun, sırası gelir.”' },
      { id: 'adres', delil: 'yedi_adres', sonuc: 'yanlis', tepki: '“Seyir defteri tekneciyi gösterir. Noter tekneye binmez çaylak. Midesi bulanır.”' },
      { id: 'tas', delil: 'cam_tas', sonuc: 'yanlis', tepki: '“Cam taş taşçıyı gösterir. Noter taştan anlamaz. Anlasaydı noter olmazdı.”' },
      { id: 'simit', ad: 'Torpidodaki simit', t: 'Cemil Amir’in yolda aldığı iki simitten biri.', sonuc: 'komik', tepki: 'Simidi uzatıyorsun. Cemil Amir alıp ısırıyor. “Bu da delil” diyor. “Açlığa karşı.”' }],
      sonucMetni: { dogru: 'Cemil Amir torpidodan bardağı alıp cebine koyuyor. “Hadi” diyor. “Ben aşağıdayım.”', yanlis: 'Cemil Amir bir şey demiyor. Bardağı torpidoda bırakıyor. Bu iyiye işaret değil.', komik: 'Cemil Amir simidin yarısını sana geri veriyor. “Yolda ye. Notere aç girilmez.”' } },
    choices: [
      { t: 'Notere mührün izini götürüyorsun.', to: 'g3', sonuc: 'dogru', set: 'g6_noter_hazir', guven: { cemil: +1 }, adim: 'e6_kuslik.hazir' },
      { t: 'Notere ne götüreceğinden emin değilsin.', to: 'g3', set: 'g6_noter_bos' }] },

  g3: { set: 'avukat_burosu', on: ['cengiz'], lines: [
    [N, 'Hanın ikinci katı. Bekleme salonu boş; sekreterin masasında yarım bir çay ve açık bir ajanda.'],
    [N, 'Sekreter telaşlı. “Cengiz Bey yarım saat önce bir telefon aldı” diyor. “Bir hanım aradı. Sonra çekmeceleri boşalttı. Çantası hazır.”', 'k6_leyla_soyle'],
    [N, 'Sekreter seni içeri alıyor. “Cengiz Bey sizi beklemiyordu” diyor, “ama buyurun.”', 'k6_leyla_yalan']],
    next: 'g3a' },

  g3a: { set: 'avukat_burosu', on: ['cengiz'], lines: [
    [N, 'Noter Cengiz Aydemir masasının arkasında: kır bıyık, şişman yanaklar, alnında boncuk boncuk ter. Masanın kenarında kapağı kapalı bir deri çanta.'],
    ['cengiz', 'Buyurun. Bir onay mı? Bugün kapalıyız aslında. Öğleden sonra kapalıyız.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kısa sürer.', y: 0, cevap: 'Her şey kısa sürer. Sonra uzar.' }, { t: '(oturmadan bekle)', y: 0 }] }],
    next: 'g3x' },

  g3x: { set: 'avukat_burosu', on: ['cengiz'], soru: 'Notere nasıl yaklaşacaksın?', lines: [
    [N, 'Masada mühür duruyor; sapı pirinç, ağzı mor mürekkepli. Cengiz’in gözü bir an ona, bir an çantasına gidiyor.'],
    [N, 'Arkadaki çekmece aralık. İçinde kahverengi bir zarf; yalnızca bir tane.', 'k6_leyla_soyle'],
    [N, 'Arkadaki çekmece aralık. İçinde üst üste kahverengi zarflar; biri yere düşmüş.', 'k6_leyla_yalan']],
    ipucu: 'Bu adam korkuyor. Korkunun üstüne gidersen kaçar; dikkatini dağıtırsan bir şey düşürür.',
    choices: [
      { t: 'Kimliğini mührün yanına koy: “Yedi satış vaadi. Yedi mühür. İmza sahiplerinin hiçbiri sizi görmemiş.”', to: 'g3b', set: 'noter_baski', guven: { zeynep: +1 } },
      { t: 'Gülümse, otur: “Babaannemin evini satacağım. İmzası atılmış bir kâğıt var, onaylatabilir miyiz?”', to: 'g3b', set: 'noter_musteri', guven: { cemil: +1 } }] },

  g3b: { set: 'avukat_burosu', on: ['cengiz'], soru: 'Zarfa nasıl bakacaksın?', lines: [
    ['cengiz', 'Ben... Ben her gün yüz mühür basarım. Yüz kişi. Yüzünü hatırlamam kimsenin. Kâğıt gelir, ben basarım.', 'noter_baski'],
    ['cengiz', 'İmzası atılmış mı? Kendisi gelmesin mi? Olur, olur. Bizde olur. Yani olmaz. Ama bakalım.', 'noter_musteri'],
    [N, 'Cengiz bir dosya almak için arkasını dönüyor. Çekmecedeki zarflardan biri masanın kenarına, önüne kayıyor.'],
    [N, 'Zarfın üstünde ne isim var ne pul. Ağzı açık. İçinde daktiloyla yazılmış bir sayfanın köşesi görünüyor.']],
    ipucu: 'Bu zarf birkaç saniye senin. Gözünü kapatırsan bir şey bilirsin, açarsan başka bir şey.',
    choices: [
      { t: 'Zarfı yüzüne yaklaştır, gözlerini kapat, kokla', to: 'g4', set: 'zarf_kokla', delil: 'lavanta', guven: { ilgaz: +1 }, adim: 'e6_kuslik.zarf' },
      { t: 'Taslağı ışığa tut, harflere bak, fotoğrafını çek', to: 'g4', set: 'zarf_harf', delil: 'egri_s', guven: { zeynep: +1 }, adim: 'e6_kuslik.zarf' }] },

  g4: { set: 'avukat_burosu', on: ['cengiz'], lines: [
    [N, 'Lavanta. Dönüş vapurunda Ilgaz’ın anlattığı, Melahat Teyze’nin evi gezen hanımdan hatırladığı koku.', 'zarf_kokla'],
    [N, 'Taslakta bir satış vaadinin ilk satırları. Her ş satırdan bir saç teli yukarıda. Altında üstü çizilmiş tek bir kelime: Fenerkapı.', 'zarf_harf'],
    [N, 'Cengiz döndüğünde zarfın elinde olduğunu görüyor. Yüzü bembeyaz oluyor.'],
    ['cengiz', 'O... O benim değil. Bir müvekkilin. Bırakın onu. Lütfen.'],
    [N, 'Bir anda çantayı kapıp arka kapıya koşuyor. Kapı pasaja açılıyor; merdivenden aşağı ayak sesleri.']],
    next: 'g5' },

  g5: { set: 'sokak', mood: 'gergin', on: ['cengiz'], soru: 'Ne yapacaksın?', lines: [
    [N, 'Pasaj kalabalık: hırdavatçılar, bir kahveci, sırtında küfe bir hamal. Cengiz çantasını göğsüne bastırmış, insanların arasından kayıyor.'],
    [N, 'Şişman ama hızlı. Pasajın ucunda bir sokak, sokağın ağzında siyah bir araba; motoru çalışıyor.'],
    [N, 'Aşağıda minibüsün camından Cemil Amir bağırıyor: “Çaylak! Çanta!”']],
    sure: 8, ipucu: 'Yakalarsan çantadakini alırsın. Arkasından gidersen kime koştuğunu görürsün.',
    choices: [
      { t: 'Hızlan, pasajın ortasında çantasından yakala', to: 'g5b', set: 'k6_noter_yakala', guven: { cemil: +1 },
        buyuk: 'Noter Cengiz’i pasajda yakaladın. Çantası sende.' },
      { t: 'Yavaşla, mesafeyi koru; kime koştuğunu gör', to: 'g5b', set: 'k6_noter_takip', varsayilan: true, guven: { zeynep: +1 },
        buyuk: 'Noter Cengiz’i yakalamadın, izledin. Kime koştuğunu gördün.' }] },

  g5b: { set: 'sokak', mood: 'gergin', on: ['cengiz', 'kerem?k6_noter_takip'], lines: [
    [N, 'Pasajın ortasında çantanın sapını yakalıyorsun. Cengiz bir hamala çarpıp diz üstü düşüyor. Çanta açılıyor.', 'k6_noter_yakala'],
    [N, 'Çantanın içinde kadife bir kese. Keseden yeşil, büyük, sisli bir taş yuvarlanıyor. Işığa tutunca içinde bir bahçe var. Gerçek.', 'k6_noter_yakala'],
    ['cengiz', 'Bana verdiler. Bir hanımefendi. Hiç görmedim. Telefonla konuşur; kibar, eski İstanbul ağzı. Bir gecede oğlumun borcu kapandı.', 'k6_noter_yakala'],
    [N, 'Cengiz siyah arabanın arka kapısını açıyor. Şoför koltuğunda lacivert takımlı biri: Kerem Kaya.', 'k6_noter_takip'],
    [N, 'Cengiz çantayı arabaya atmaya çalışıyor. Kerem çantayı geri itiyor; kapıyı kapatıyor.', 'k6_noter_takip'],
    ['kerem', 'Ben bunu taşımam Cengiz Bey. Ben yalnızca kâğıt hazırlarım.', 'k6_noter_takip'],
    [N, 'Araba gidiyor. Cengiz çantasıyla kaldırımda kalıyor; bir taksiye atlayıp kayboluyor.', 'k6_noter_takip']],
    next: 'g5e' },

  g5e: { set: 'sokak', on: ['cemil', 'zeynep', 'cengiz?k6_noter_yakala'], lines: [
    ['cemil', 'Söyle bana bir şey kaçırmadın. Bacağım kırık, kalbim değil.'],
    [N, 'Zeynep on dakikada geliyor. Cengiz’i ekip arabasının arka koltuğuna oturtuyor; noter ağlıyor, mendiliyle bıyığını siliyor.', 'k6_noter_yakala'],
    ['cengiz', 'Bana hep “Cengiz Bey, efendim” der. Hiç sesini yükseltmez. Bir kere bile. En çok ondan korkuyorum.', 'k6_noter_yakala'],
    [N, 'Zeynep’i arıyorsun. Kerem’i, arabayı, geri itilen çantayı anlatıyorsun. Telefonda uzun bir sessizlik.', 'k6_noter_takip'],
    ['zeynep', 'Çantayı almadı mı? Emin misin?', 'k6_noter_takip'],
    ['zeynep', 'Altı yıldır bir şey bekliyordum. Ne beklediğimi bilmiyordum. Galiba buydu.', 'k6_noter_takip'],
    ['zeynep', 'Taşı delil odasına kendim götüreceğim. Müdürün haberi olmadan.', 'k6_noter_yakala'],
    [N, 'Minibüsün yanında değnekçi bekliyor; camı pırıl pırıl silmiş. “Gözüm minibüsteydi” diyor. “Kimse yaklaşmadı.”', 'g6_degnek_ode'],
    [N, 'Değnekçi bir kâğıt uzatıyor: “O şişman adam taksiye bindi, plakasını da aldım.” Elli liranın en iyi elli lirası.', 'g6_degnek_ode&k6_noter_takip'],
    [N, 'Minibüsün ön camında bir park cezası. Değnekçi uzaktan el sallıyor; Cemil Amir cezayı katlayıp boş bardağın içine koyuyor.', 'g6_degnek_rozet']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Kaçırmadım amirim.', y: 1, cevap: 'İyi. Kalbim de rahat.' }, { t: '(nefes al)', y: 0 }] }],
    next: 'g5s' },

  // Ek sahne (yan karakter + küçük gizem): noterin sekreteri. Ajanda g6'da, numara g8'de karşılık bulur.
  g5s: { set: 'avukat_burosu', on: [], soru: 'Saadet Hanım’a ne diyeceksin?', lines: [
    [N, 'Noterliğe geri çıkıyorsun. Bekleme salonunun kapısı ardına kadar açık. Sekreter Saadet Hanım masasında oturuyor; önünde açık ajandası, yanında soğumuş yarım bir çay.'],
    [N, '“Ben ne olacağım şimdi?” diyor. “Yirmi yıldır bu masadayım. Cengiz Bey kaçtı, bu ayın kirası ödenmedi, maaşımı kim verecek?”'],
    [N, 'Ajandada her ayın aynı günlerinde kurşun kalemle küçük bir H var. Perşembelerin yanında ayrıca bir not: “K.L. 20.00”.'],
    [N, 'Saadet Hanım ajandanın kapağını eliyle örtüyor. “Bunu Cengiz Bey bile bilmez” diyor. “H’ler telefon. Hep aynı saatte, hep aynı ses. Ben bağlardım.”']],
    ipucu: 'Bir ajanda iki türlü işe yarar: ya bir dosyada delil olur ya bir kadının elinde telefon defteri.',
    choices: [
      { t: '“Ajandanızı delil olarak almam lazım Saadet Hanım. Tutanağını veririm.”', to: 'g5c', set: 'g6_ajanda' },
      { t: 'Numaranı bir kâğıda yaz: “Ajanda sizde kalsın. Biri ararsa beni arayın.”', to: 'g5c', set: 'g6_saadet_numara' }] },

  g5c: { set: 'sokak', on: ['cemil', 'ilgaz'], soru: 'Ilgaz’ı akşama nasıl çağıracaksın?', lines: [
    ['cemil', 'Gerçek bir zümrüt. Bir noterin çantasında. Bu dosyada camdan başka her şey gerçek.', 'k6_noter_yakala'],
    ['cemil', 'Kerem. Zeynep’in ağabeyi. Çantayı almadı, ama oradaydı. Bunu Zeynep’e sen söyleyeceksin.', 'k6_noter_takip'],
    [N, 'Öğleden sonra. Mahalleye dönüyorsun. Telefonunda bir mesaj: bu akşam Kıyı Lokantası’nda Behram Tuna ile Müdür Hikmet aynı masada. Her perşembe.'],
    [N, 'Mesajı Selin atmış. “Söz verdiğim gibi, önce siz.”', 'k5_selin_ortak'],
    [N, 'Mesajı Cemil Amir’in bir eski arkadaşı atmış; lokantanın garsonu.', 'k5_selin_sus'],
    [N, 'Lokantaya yalnız gidemezsin. Bir masada tek başına oturan polis bir kilometreden belli olur. Eczanenin yeşil ışığı yanıyor.']],
    ipucu: 'Ilgaz bu akşam seninle gelecek. Ona ne diye soracağın, o masada kimin olacağını belirler.',
    choices: [
      { t: '“Bu akşam benimle yemeğe gelir misin? Bir görev var ama yalnız görev değil.”', to: 'g5d', set: 'ilgaz_davet', guven: { ilgaz: +1 } },
      { t: '“Bir görev için yardımın lazım. Bir lokantada, bir masada. Sevgili rolü.”', to: 'g5d', set: 'ilgaz_gorev' }] },

  g5d: { set: 'sokak', on: ['ilgaz'], soru: 'Ilgaz ne giysin?', lines: [
    ['ilgaz', 'Yalnız görev değil mi? Peki. O zaman ben de yalnız eczacı olarak gelmem. Saat sekiz.', 'ilgaz_davet'],
    ['ilgaz', 'Sevgili rolü mü? Hiç oynamadım. Ama ilaç prospektüsü okuyorum yıllardır, ezber yaparım.', 'ilgaz_gorev'],
    [N, 'Ilgaz önlüğünü çıkarıp askıya asıyor. Askıda lacivert bir ceket var, etiketi hâlâ yakasında; hiç giymediği belli.'],
    ['ilgaz', 'Ceket mi, kazak mı? Babaannem bu ceketi on yıl önce aldı. “Bir gün lazım olur” dedi. On yıldır lazım olmadı.'],
    [N, 'Ilgaz etiketi parmağıyla çeviriyor. Bir yanda ceket, öbür yanda her gece giydiği, dirsekleri incelmiş gri kazak. Tezgâhtaki radyo alçak sesle eski bir şarkı çalıyor; Ilgaz kapatmayı unutmuş.']],
    ipucu: 'Küçük bir soru. Ama lokantada herkes ona bakacak; o da sana.',
    choices: [
      { t: '“Ceketi giy. On yıl bekledi, bu akşam lazım.”', to: 'g6zeynep', set: 'g6_ilgaz_ceket' },
      { t: '“Kazağınla gel. Kendin gibi.”', to: 'g6zeynep', set: 'g6_ilgaz_kazak' }] },

  // Mini oyun (sohbet): lokantaya yürürken Zeynep yazıyor.
  g6zeynep: { set: 'sokak', on: [], lines: [
    [N, 'Lokantaya yürürken telefonun titriyor. Zeynep. Mesajlarında bile nokta var.']],
    ipucu: 'Zeynep bir masadan söz ediyor ama aklı o masadaki bir kişide.',
    oyun: { tur: 'sohbet', kim: 'zeynep', soru: 'Zeynep yazıyor.', akis: [
      ['zeynep', 'Yedide çıktım. Müdür hâlâ odasında. Koridor lavanta kokuyor.'],
      ['zeynep', 'Kerem de o masada olacak.'],
      ['zeynep', 'Yalan söylerken kaşlarının arasındaki çizgi kaybolur. Doğruyu söylerken derinleşir. Sadece bunu izle.'],
      { secenek: [
        { t: 'Çizgiyi izlerim komiserim.', y: 1, sonuc: 'cizgi', cevap: [['zeynep', 'Söz verme. İzle.']] },
        { t: 'Ağabeyinizle konuşmamı ister misiniz?', y: 0, sonuc: 'konus', cevap: [['zeynep', 'Altı yıldır ben konuşmuyorum. Sen bilirsin.']] },
        { t: 'Bu iş size fazla yakın komiserim.', y: -1, sonuc: 'uzak', cevap: [['zeynep', 'Biliyorum. O yüzden sen gidiyorsun.']] }] }],
      sonucMetni: { cizgi: 'Zeynep bir şey daha yazıyor, siliyor. Ekranda yalnızca “İyi akşamlar.” kalıyor.', konus: 'Zeynep “Okundu.” Sonra hiçbir şey.', uzak: 'Zeynep çevrimdışı. Son görülme: şimdi.' } },
    choices: [
      { t: 'Kerem’in kaş çizgisini izleyeceksin.', to: 'g6', sonuc: 'cizgi', set: 'g6_zeynep_cizgi', guven: { zeynep: +1 } },
      { t: 'Kerem’le konuşmayı düşünüyorsun.', to: 'g6', sonuc: 'konus', set: 'g6_zeynep_konus' },
      { t: 'Zeynep’i işin dışında tuttun.', to: 'g6', set: 'g6_zeynep_uzak', guven: { zeynep: -1 } }] },

  g6: { set: 'kafe', on: ['ilgaz', 'behram', 'mudur'], lines: [
    [N, 'Kıyı Lokantası: beyaz örtüler, kristal kadehler, camın ardında Boğaz. Garson sizi pencere kenarındaki iki kişilik masaya alıyor.'],
    [N, 'Ilgaz karşında. Gözlüğü yerinde, elleri masanın altında, dizinin üstünde birbirine kenetli.'],
    ['ilgaz', 'Burada bir bardak su bizim eczanede bir kutu ilaç parası. Biliyor musun?'],
    [N, 'Ceketin etiketini koparmayı unutmuş; yakasından sarkıyor. Uzanıp koparıyorsun. Ilgaz kızarıyor ama gözünü kaçırmıyor.', 'g6_ilgaz_ceket'],
    [N, 'Gri kazağıyla lokantada takım giymeyen tek kişi o ve hiç umursamıyor. Garson ona iki kez “Efendim?” diye bakıyor.', 'g6_ilgaz_kazak'],
    [N, 'İki masa ötede iri, kır saçlı, pahalı takımlı bir adam: inşaat patronu Behram Tuna. Karşısında Müdür Hikmet, kravatını gevşetmiş.'],
    [N, 'Müdür bir an sana bakıyor. Gözünü kırpmadan, soğuk. Sonra yine Behram’a dönüyor.', 'k4_mudur_karsi'],
    [N, 'Müdür bir an sana bakıyor ve hafifçe göz kırpıyor. Benim çaylak, der gibi. Sonra yine Behram’a dönüyor.', 'k4_mudur_sus'],
    [N, 'Barda kırmızı montlu bir kadın tek başına oturuyor, önünde bir soda. Selin. Sana bakmıyor; telefonunu masaya, Behram’ın masasına çevrilmiş koymuş.', 'k5_selin_ortak'],
    [N, 'Saadet Hanım’ın ajandası aklına geliyor: “K.L. 20.00.” Kıyı Lokantası, saat sekiz, perşembe. Saat sekizi beş geçiyor.', 'g6_ajanda']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Ben öderim.', y: 0, cevap: 'Polis maaşıyla mı? Ben öderim. Sevgilin olarak.' }, { t: '(gülümse)', y: 1 }] }],
    next: 'g6t' },

  // Ek sahne (komplikasyon, komik): müdür masaya geliyor. Bahane g6m'de, lokantanın ortasında geri döner.
  g6t: { set: 'kafe', on: ['ilgaz', 'mudur'], soru: 'Müdüre ne diyeceksin?', lines: [
    [N, 'Müdür Hikmet peçetesini bırakıp kalkıyor, kravatını düzelterek sizin masaya yürüyor. Ilgaz’ın eli masanın altında dizini buluyor, sıkıyor. Garson elindeki tepsiyle yolun ortasında donup kalıyor.'],
    ['mudur', 'Çaylak. Kıyı Lokantası. Perşembe akşamı. Polis maaşlarına zam geldi de benim mi haberim yok?'],
    [N, 'Arkada Behram Tuna kadehini kaldırıyor, sana değil müdüre. Müdür arkasını dönmeden eliyle “geliyorum” işareti yapıyor.'],
    ['mudur', 'Kameranın karşısına dikilen çaylak, şimdi benim lokantamda. Tesadüf sevmem.', 'k4_mudur_karsi'],
    ['mudur', 'Benim çaylak. Zevkin iyiymiş. Yalnız burada bir şey duyarsan bende kalsın, anlaştık mı?', 'k4_mudur_sus']],
    ipucu: 'Bir bahane bul, ama söylediğin bahaneyi bütün lokanta duyacak.',
    choices: [
      { t: '“Sevgilimle yemekteyiz müdürüm. İlk yemeğimiz.”', to: 'g6m', set: 'g6_mudur_sevgili' },
      { t: '“Ilgaz’ın doğum günü müdürüm. Pasta birazdan gelir.”', to: 'g6m', set: 'g6_mudur_dogum' }] },

  g6m: { set: 'kafe', on: ['ilgaz', 'behram', 'mudur'], soru: 'Ilgaz’ın elini tutacak mısın?', lines: [
    ['ilgaz', 'Bizi izliyor. Müdürün yanındaki. Sevgili gibi görünmemiz lazım galiba.'],
    [N, 'Müdür masasına dönüyor. Ilgaz gözlüğünü düzeltiyor: “İlk yemeğimiz mi? Bunu bir kenara yazdım.”', 'g6_mudur_sevgili'],
    [N, 'Garson bir dilim pastayla geliyor, üstünde tek mum. Bütün lokanta alkışlıyor. Ilgaz mumu üflerken dişlerinin arasından “Martta doğdum” diyor.', 'g6_mudur_dogum'],
    [N, 'Behram’ın sesi kalın, lokantanın sessizliğinde iki masa öteye kadar geliyor: “Sermet’in işi bitti. Hanımefendi yeni birini bulur.”'],
    ['mudur', 'Siz bilirsiniz Behram Bey. Benim payımı unutmayın yalnız. Torunumun okulu.'],
    [N, 'Behram ceketinin iç cebinden kahverengi bir zarf çıkarıp masanın üstünden itiyor. “Hanımefendi’nin selamı var” diyor.'],
    [N, 'Zarf masada bir an duruyor. Zarfın kenarından, iki masa öteye kadar, hafif bir lavanta kokusu geliyor. Ya da sana öyle geliyor.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Galiba.', y: 1, ifade: 'gulumse', cevap: 'Galiba. Evet.' }, { t: '(menüyü kaldır)', y: 0 }] }],
    ipucu: 'Bu masada bir rol oynuyorsunuz. Ama rolün içinde de bir şey seçiyorsun.',
    choices: [
      { t: 'Ilgaz’ın elini masanın üstünde tut: “Ne yiyelim sevgilim?”', to: 'g6b', set: 'ilgaz_cift', guven: { ilgaz: +1 } },
      { t: 'Menüyü kaldır, gözünü masadan ayırma: “Sen sipariş ver. Ben bakıyorum.”', to: 'g6b', set: 'ilgaz_bar', guven: { zeynep: +1 }, adim: 'e6_kuslik.lokanta' }] },

  g6b: { set: 'kafe', on: ['ilgaz', 'kerem', 'behram'], soru: 'Kerem’i mi dinleyeceksin, zarfı mı çekeceksin?', lines: [
    [N, 'Ilgaz’ın eli serin ve titremiyor. “Levrek” diyor yüksek sesle, sonra alçak sesle: “Elin terlemiş polis.”', 'ilgaz_cift'],
    [N, 'Zarf müdürün ceketinin iç cebine giriyor. Kenarı bir an görünüyor: pulsuz, isimsiz.', 'ilgaz_bar'],
    [N, 'Kapı açılıyor. Kerem Kaya içeri giriyor, Behram’ın masasına eğilip bir şey fısıldıyor. Sonra tuvaletlerin olduğu koridora yürüyor.'],
    [N, 'Kerem koridora girmeden önce bir saniye senin masana bakıyor. Seni tanıyor.']],
    ipucu: 'Kerem koridorda yalnız. Zarf hâlâ masada. Bir şeyi kaçıracaksın.',
    choices: [
      { t: 'Kalk, koridora git: Kerem’i dinle', to: 'g7', set: 'kerem_konus', guven: { zeynep: +1 } },
      { t: 'Telefonu peçetenin altına koy, masayı kaydet; zarfın el değiştirmesini çek', to: 'g7b', set: 'behram_kayit', guven: { cemil: +1 }, adim: 'e6_kuslik.lokanta' }] },

  g7: { set: 'kafe', on: ['kerem'], lines: [
    [N, 'Koridor dar, ayna kenarlı. Kerem lavabonun önünde, ellerini yıkıyor. Aynada seni görüyor ama dönmüyor.'],
    ['kerem', 'Zeynep’in çaylağı. Ona yazdığım mesajı okumuşsunuzdur. Bu dosyadan çekilin.'],
    ['kerem', 'Behram yalnızca alıcı. Talimatlar ona daktilolu mektuplarla gelir, kokulu zarflarla. Ben kâğıtları hazırlarım. Kim yazıyor, bilmiyorum.'],
    [N, 'Aynada kaşlarının arasındaki çizgi derinleşiyor. Doğru söylüyor.', 'g6_zeynep_cizgi'],
    ['kerem', 'Kız kardeşimi bu dosyadan çekin. Bunu bir kere söylüyorum. Babamız da bir dosyada yandı.'],
    [N, 'Kerem kâğıt havluyla ellerini kuruluyor, havluyu çöpe atıp yanından geçiyor. Kapıda duruyor ama dönmüyor.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Kim yazıyor?', y: 0, cevap: 'Bilmiyorum dedim. İkinci kez sormayın.' }, { t: '(aynaya bak)', y: 1 }] }],
    next: 'g7b' },

  g7b: { set: 'kafe', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Telefonun peçetenin altında. Ekranda Behram’ın eli, zarf, müdürün iç cebi. On iki saniye.', 'behram_kayit'],
    [N, 'Masaya dönüyorsun. Levrek gelmiş, soğumuş. Ilgaz telefonuna bakıyor; ekranda bir mesaj, senin telefonuna gelen bir mesajın bildirimi.'],
    ['ilgaz', 'Selin kim? Telefonun üç kez titredi. Masada bıraktın.'],
    [N, 'Ilgaz’ın sesinde kıskançlık yok. Sadece soruyor. Ama gözlüğünün arkasında bir şey bekliyor.']],
    ipucu: 'Ilgaz bir soru sordu, basit bir soru. Basit cevap vermek bazen en zoru.',
    choices: [
      { t: '“Bir gazeteci. Annesinin evi yandı. Ve sen sormadan önce: Hayır, kimse değil.”', to: 'g8', set: 'ilgaz_selin_acik', guven: { ilgaz: +1 } },
      { t: '“İş Ilgaz. Hepsi iş.” Balığına dön.', to: 'g8', set: 'ilgaz_selin_kac', guven: { ilgaz: -1 } }] },

  g8: { set: 'kafe', mood: 'gece', son: true, on: ['ilgaz', 'leyla'], lines: [
    ['ilgaz', 'Kimse değil. Peki. Levrek soğudu ama ben yine de yiyeceğim.', 'ilgaz_selin_acik'],
    [N, 'Ilgaz başını sallıyor, balığını yiyor. Bir şey demiyor. Hesabı o ödüyor.', 'ilgaz_selin_kac'],
    [N, 'Gece on bir. Lokantanın kapısında Ilgaz’la duruyorsunuz. Hava soğuk, deniz kokuyor.'],
    [N, 'Telefonun titriyor: Saadet Hanım. “Bir hanım aradı, Cengiz Bey’i sordu. Kibar, eski İstanbul ağzı. ‘Ajandayı yakın’ dedi. Yakmadım.”', 'g6_saadet_numara'],
    [N, 'Telefonun çalıyor. Leyla Aksoy. Açıyorsun ve bir kadın ağlıyor, nefes nefese.'],
    ['leyla', 'Büro yanıyor. Arşivim yanıyor. İtfaiye geldi ama... Elim. Elim yandı.'],
    [N, 'Ilgaz yüzüne bakıyor. Ne olduğunu sormuyor; yalnızca ceketini çıkarıp sana uzatıyor. “Git” diyor.', 'g6_ilgaz_ceket'],
    [N, 'Taksiye binerken arkana bakıyorsun. Ilgaz kaldırımda, ceketsiz, kollarını göğsünde kavuşturmuş. Ceketin koparılmış etiketi hâlâ senin cebinde.', 'g6_ilgaz_ceket'],
    [N, 'Ilgaz yüzüne bakıyor. Ne olduğunu sormuyor; boynundaki atkıyı çözüp senin boynuna doluyor. “Git” diyor.', 'g6_ilgaz_kazak'],
    [N, 'Taksiye binerken arkana bakıyorsun. Ilgaz kaldırımda, atkısız, kazağının yakasını çenesine kadar çekmiş.', 'g6_ilgaz_kazak']],
    gelecek: 'Leyla Aksoy’un bürosu yanıyor. Yirmi iki yıllık arşiv kül oluyor. Ve merdivende kurtulan tek şey, Leyla’nın ayakkabıları.' }
  }
};
