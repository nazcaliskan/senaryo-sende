import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 4: "Sahte Parıltı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Müdür basına "takım bulundu" der; camdan söz edilmeyecek. Sermet "yedi taş yedi ev" der, avukatı Kerem onu çıkarır.
// Nuri Amca camların bir kenarının bilerek eğik kesildiğini gösterir: bu bir ustanın imzası, adı Kirkor. Liman Kafe'de Ilgaz'la
// ilk buluşma; Eksper Leyla gelir ve gizli bir ortaklık önerir. Gece Deniz Yıldızı teknesinde yedi adresli defter ve daktilolu bir
// not; Bereli Vedat denize atlar, Cemil Amir düşer. Sermet'in arabası boş bulunur.
// Mekânlar: resmi_daire (müdürlük, karakol), kuzguncuk (yokuş), kafe (Liman Kafe), sariyer_barinak (barınak).
// Okunan önceki bayraklar: k1_nuri_kelepce, k2_gani_*, k3_kutu_ac, k3_tarik_*, k3_baskin_*.
// Büyük kararlar: k4_mudur_karsi / k4_mudur_sus (d1) · k4_leyla_ortak / k4_leyla_zeynep (d5b).
// Mini oyunlar: g4kanit Sermet'e ne gösteriyorsun (kanıt) · g4sira Nuri Amca'nın taş dersi (sıra) · d8 süreli karar.
// Genişletme (2026-12): d6t Tarık telefonda barınağı tarif eder (g4_tarik_tekne / g4_tarik_uzak -> d7).

export const cast = { mudur: kadro.mudur, kerem: kadro.kerem, vedat: kadro.vedat, leyla: kadro.leyla, gani: kadro.gani };

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Sabah dokuzda Nuri Amca gerdanlığa baktı: yedi taşın yedisi cam.'],
    ['Kedinin kutusunu açtın; Cemil Amir’in düdüğü boynunda.', 'k3_kutu_ac'],
    ['Tarık’ı delillerle konuşturdun.', 'k3_tarik_delil'],
    ['Tarık’a bir el uzattın; her şeyi anlattı.', 'k3_tarik_dayi'],
    ['Barınağa bütün ekipleri çağırdın; görüntüler her kanalda.', 'k3_baskin_ekip'],
    ['Barınakta Sermet’i kayda aldın: “Hanımefendi’ye söyle.”', 'k3_baskin_kayit'],
    ['Barınakta Sermet’in karşısına tek başına çıktın.', 'k3_baskin_yuz']],
  gorevler: [
    { id: 'e4_parilti', ad: 'Sahte parıltı', alt: 'Yedi taş cam. Gerçeklerini kim aldı, camları kim kesti?',
      adimlar: [{ id: 'sermet', ad: 'Sermet’i konuştur' }, { id: 'tas', ad: 'Nuri Amca’dan taşa bakmayı öğren' }, { id: 'tekne', ad: 'Bereli adamın teknesini bul' }], gerek: 2,
      odul: { guven: { cemil: +1 }, not: 'Cemil Amir sana daha çok güveniyor · ipucu: bir taşı kim kestiyse, kenarına adını yazmıştır.' } }],
  nodes: {

  g4soguk: { set: 'sariyer_barinak', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısına doğru, Sarıyer mendireği. Bir fener ıslak taşları yalıyor, sonra denize düşüp sönüyor.'],
    [N, 'Bir çığlık değil, bir inilti. Yaşlı bir adam mendireğin dibine yığılıyor; şapkası suda.'],
    [N, 'Bu sabah aynı adam bir müdürün kapısında senin için çay söylüyordu.']],
    next: 'd00' },

  d00: { set: 'kuzguncuk', bolum: 'Bölüm 4 · Sahte Parıltı', on: ['husnu', 'nuri', 'tarik'], lines: [
    [N, 'Saat on. Hüsnü’nün evinin bahçesinde tahta bir masa: peynir, zeytin, demlik. Nuri Amca başta, şapkası dizinde.'],
    [N, 'Tarık masanın ucunda, Hüsnü’nün önlüğüyle. Savcı sabah onu adli kontrolle bırakmış; Hüsnü de doğruca buraya getirmiş.', 'k3_tarik_dayi'],
    [N, 'Tarık’ın yeri boş. Savcı onu sabah bırakmış, adliyenin kapısında bekleyen bir avukat alıp götürmüş. Kimse onun adını anmıyor.', 'k3_tarik_delil']],
    next: 'd00a' },

  d00a: { set: 'kuzguncuk', on: ['husnu', 'nuri', 'tarik'], lines: [
    ['husnu', 'Gel evlat, otur. Müdüre aç gidilmez. Aç giden ya bağırır ya susar, ikisi de kötü.'],
    ['nuri', 'Taşlar cam. Ben söyledim, müdürünüz duymazdan geldi. Saniye’nin evine değer biçilen takım camdan mı olur?']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Sağ ol Hüsnü Abi.', y: 1, cevap: 'Sağ olma, ye.' }, { t: '(otur)', y: 0 }] }],
    next: 'd00b' },

  d00b: { set: 'kuzguncuk', on: ['husnu', 'nuri', 'tarik'], soru: 'Masada ne diyeceksin?', lines: [
    ['tarik', 'Nuri Amca... Kapınızı ben yaktım. Söyleyecektim. Söyleyemedim.', 'k3_tarik_dayi'],
    [N, 'Nuri Amca çayını karıştırıyor, kaşığı bardağa değdirmeden. Tarık’a bakmıyor ama gitmesine de izin vermiyor.', 'k3_tarik_dayi'],
    ['husnu', 'Tarık’ın avukatı Sermet Bey’in avukatıymış. Hayırdır inşallah. Çocuk bir gecede büyük adam olmuş.', 'k3_tarik_delil'],
    [N, 'Saat on buçuk. Müdür seni öğleden sonra ikide bekliyor. Nuri Amca sana bakıyor; bir şey duymak istiyor.']],
    ipucu: 'Bu masada bir yaşlı adam, bir yanık kapı ve dökülmemiş bir söz var. Kime dönersen o konuşur.',
    choices: [
      { t: '“Nuri Amca, kapınızın hesabını kimse ödemeden bu iş kapanmayacak.”', to: 'd00c', set: 'nuri_soz', guven: { cemil: +1 } },
      { t: '“Tarık, sana bir şey olmayacak. Ama bir daha bana yalan söyleme.”', to: 'd00c', set: 'tarik_soz', guven: { zeynep: +1 } }] },

  d00c: { set: 'kuzguncuk', on: ['husnu', 'nuri', 'tarik'], lines: [
    ['nuri', 'Hesap mı? Kapının hesabı kolay evlat. Saniye’nin hesabını kim ödeyecek, onu söyle bana.', 'nuri_soz'],
    [N, 'Tarık başını kaldırıyor. “Yalan söylemem” diyor. “Size söylemem.” Sakızı bile yok ağzında.', 'tarik_soz'],
    [N, 'Hüsnü bir simidi kâğıda sarıp cebine koyuyor. “Müdürün odasında yersin” diyor. “Orada kimse simit yemez, sen ye.”']],
    next: 'd0' },

  d0: { set: 'resmi_daire', on: ['mudur', 'zeynep'], lines: [
    [N, 'Öğleden sonra iki. Müdür Hikmet’in odası: geniş bir masa, deri koltuk, duvarda inşaat patronu Behram Tuna’yla golf sahasında çekilmiş bir fotoğraf.'],
    [N, 'Masada lavanta kokulu bir oda spreyi. Pencerenin önünde, televizyonda, sabahki basın toplantısı tekrar tekrar dönüyor.'],
    ['mudur', 'Takım bulundu, şüpheliler içeride, mahalle mutlu. Cam meselesi bu odadan çıkmayacak. Bilirkişi raporu bir ay sürer.'],
    [N, 'Ekranın köşesinde barınağın sisli görüntüleri: sirenler, kelepçeler, havada bir helikopter. Müdür sesi açıyor, gururla.', 'k3_baskin_ekip'],
    ['mudur', 'Bir ay sonra kimse hatırlamaz. Siz de hatırlamazsınız.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Bir ay mı?', y: 0, cevap: 'Bir ay. Belki iki. Devlet acele etmez.' }, { t: '(Zeynep’e bak)', y: 0 }] }],
    next: 'd1' },

  d1: { set: 'resmi_daire', on: ['mudur', 'zeynep'], soru: 'Müdüre ne diyeceksin?', lines: [
    ['zeynep', 'Müdürüm, gerçek taşlar dışarıda. Biri onları değiştirdi. Sustukça o biri kazanıyor.'],
    ['mudur', 'Komiserim, ben sizden bir rapor istedim, bir masal değil. Çaylak, sen söyle. Kameraya bakıp ne diyeceksin?'],
    [N, 'Müdür sana bakıyor. Zeynep bakmıyor; bakmamaya özen gösteriyor. Ne dersen o kendi kararıymış gibi.'],
    ['mudur', 'Düşün. Sen daha iki haftalık bile değilsin. Bu odada ilk kez oturuyorsun. Benim kapım bir kere açılır.']],
    ipucu: 'Gerçeği söylersen bu adam seni unutmaz. Susarsan o da susar, ama bir borç yazar.',
    choices: [
      { t: '“Taşlar cam müdürüm. Kameraya bakıp yalan söyleyemem.”', to: 'd1b', set: 'k4_mudur_karsi', guven: { zeynep: +1 },
        buyuk: 'Müdürün karşısında taşların cam olduğunu söyledin. Müdür bunu unutmayacak.' },
      { t: 'Başını eğ: “Bilirkişi raporu gelene kadar susarım müdürüm.”', to: 'd1b', set: 'k4_mudur_sus', guven: { zeynep: -1, cemil: +1 },
        buyuk: 'Müdürün yalanına sustun. Kapısı sana açık; Zeynep’in yüzü kapalı.' }] },

  d1b: { set: 'resmi_daire', on: ['mudur', 'zeynep'], lines: [
    ['mudur', 'Yalan mı? Ben buna kamuoyu yönetimi derim çaylak. Ama peki. Yalan söyleme. Sus yeter. Bir daha bu odaya rapor getirmeden girme.', 'k4_mudur_karsi'],
    [N, 'Zeynep koridorda yanına geliyor, hiçbir şey söylemeden kahvesinin yarısını sana uzatıyor. Şekersiz.', 'k4_mudur_karsi'],
    ['mudur', 'Aferin. Akıllı çaylak. Bilirkişi gelene kadar. Kapım açık, unutma.', 'k4_mudur_sus'],
    [N, 'Zeynep koridorda senden önce yürüyor. Kapıda durup dönmeden söylüyor: “Kapısı açık olsun. Benimki şimdilik kapalı.”', 'k4_mudur_sus'],
    [N, 'İfade odasında Sermet bekliyor. Avukatı yolda.']],
    next: 'g4kanit0' },

  g4kanit0: { set: 'resmi_daire', on: ['sermet', 'zeynep', 'cemil'], lines: [
    [N, 'Sermet takımını değiştirmiş, saçı yine jöleli. Parmağındaki mühür yüzük yok; parmağında yüzüğün bıraktığı soluk, beyaz bir iz.'],
    ['sermet', 'Avukatım gelene kadar sohbet edebiliriz. Hava güzel. Zümrütler bulundu. Mutluyum.'],
    ['sermet', 'Barınakta yüzüme baktınız. Kolay iş değil. Bunu söylemeden geçmeyeyim.', 'k3_baskin_yuz'],
    [N, 'Cemil Amir bardağını cebinden çıkarıp masaya koyuyor. Boş. Sermet bardağa bakıyor, sonra sana.']],
    next: 'g4kanit' },

  // Mini oyun (kanıt): Sermet'e payının ne olduğunu göster.
  g4kanit: { set: 'resmi_daire', on: ['sermet', 'cemil'], lines: [
    ['sermet', 'Ne bakıyorsunuz? Bir şey göstereceksiniz galiba.']],
    ipucu: 'Sermet kendi payının ne olduğunu sanıyor. Ona payının ne çıktığını göster.',
    oyun: { tur: 'kanit', kim: 'sermet', soru: 'Sermet’e ne gösteriyorsun?', esyalar: [
      { id: 'rapor', ad: 'Sabah raporu', t: 'Kuyumcunun önü, 09.00: “Gerdanlığın yedi taşı cam.” Nuri Amca’nın gözüyle.', sonuc: 'dogru', tepki: 'Sermet raporu okuyor. Bir kere. Bir daha. “Cam” diyor. “Benim payım cam mıydı?” Parmağı yüzüğün olmadığı yere gidiyor.' },
      { id: 'tas', delil: 'cam_tas', sonuc: 'dogru', tepki: 'Taşlardan birini masaya koyuyorsun. Sermet ışığa tutuyor ve gülmeye başlıyor; kötü bir gülüş. “Yedi ev için yedi cam” diyor. “Kimse bana söylemedi.”' },
      { id: 'icra', ad: 'İcra kâğıdı', t: 'Dört milyon. Sermet’in adı en üstte.', sonuc: 'yanlis', tepki: 'Sermet kâğıdı geri itiyor. “Bunu bütün mahalle biliyor çaylak. Simitçi bile.”' },
      { id: 'kask', delil: 'kask', sonuc: 'komik', tepki: 'Kırık vizörü masaya koyuyorsun. Sermet bakıyor: “Benim motorum yok. Ben jöle sürerim, kask sürmem.”' }],
      sonucMetni: { dogru: 'Sermet bardağı kendine çekiyor. Boş bardağa bakarak konuşmaya hazırlanıyor.', yanlis: 'Sermet arkasına yaslanıyor. Avukatını bekleyen bir adamın rahatlığıyla.', komik: 'Sermet saçını düzeltiyor. Avukatını bekliyor.' } },
    choices: [
      { t: 'Sermet payının cam olduğunu öğrendi.', to: 'd2', sonuc: 'dogru', set: 'g4_sermet_cam', guven: { zeynep: +1 }, adim: 'e4_parilti.sermet' },
      { t: 'Sermet kapandı.', to: 'd2', set: 'g4_sermet_kapali' }] },

  d2: { set: 'resmi_daire', on: ['sermet', 'zeynep', 'cemil'], soru: 'Sermet’i nasıl sıkıştıracaksın?', lines: [
    ['sermet', 'Takım üç kasaya girdi biliyor musunuz? Benimkine, Saffet’inkine, bir de sigortanınkine. Üçünden birinde biri taşları değiştirdi.', 'g4_sermet_cam'],
    ['sermet', 'Yedi taş, yedi ev. Benim payım bir taştı. Bir cam. Yedi evin hesabını bana mı keseceksiniz?', 'g4_sermet_cam'],
    ['sermet', 'Ben konuşmayacağım. Avukatım her şeyi halleder. Sizin taşlarınız, sizin dertleriniz.', 'g4_sermet_kapali'],
    ['zeynep', 'Barınakta “Hanımefendi’ye söyle” dediniz. Kayıt elimizde. Hanımefendi kim?', 'k3_baskin_kayit'],
    [N, 'Sermet bir an duruyor. Elleri masanın üstünde, parmakları birbirine kenetli.'],
    ['sermet', 'Bana kâğıtlar geldi. Ben kâğıtları taşıdım. Kimin yazdığını bilmem. Bilen de söylemez.']],
    ipucu: 'Korkan adam ya korunmak ister ya da köşeye sıkışınca saldırır.',
    choices: [
      { t: '“İsim ver Sermet. Bir isim. Seni korumaya alırım.”', to: 'd2b', set: 'sermet_teklif', guven: { cemil: +1 } },
      { t: '“Kâğıt taşıyan kimseyi yakmaz. Senin kâğıdın bir adamın kapısını yaktı.”', to: 'd2b', set: 'sermet_sikistir', guven: { zeynep: +1 } }] },

  d2b: { set: 'resmi_daire', on: ['sermet', 'zeynep'], lines: [
    ['sermet', 'Korumak mı? Siz kendinizi koruyun polis {kh}. Benim isim verdiğim gün...', 'sermet_teklif'],
    ['sermet', 'Kapıyı ben yakmadım. Tarık yaktı. Tarık’a ben söylemedim; benim adım geçti, o kadar. Benim adım çok geçer.', 'sermet_sikistir']],
    next: 'd2b2' },

  d2b2: { set: 'resmi_daire', on: ['sermet', 'kerem', 'zeynep'], lines: [
    [N, 'Kapı çalınıyor. İçeri lacivert takımlı, dimdik bir adam giriyor; elinde ince bir evrak çantası. Gözleri Zeynep’inkine çok benziyor.'],
    ['kerem', 'Avukat Kerem Kaya. Tuna Yapı adına. Müvekkilim bundan sonra yalnızca benim yanımda konuşacak. Yani konuşmayacak.'],
    ['zeynep', 'Kerem Bey.'],
    ['kerem', 'Zeynep Hanım.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Tanışıyor musunuz?', y: 0, cevap: 'Zeynep cevap vermiyor. Kerem de vermiyor.' }, { t: '(ikisine de bak)', y: 1 }] }],
    next: 'd2c' },

  d2c: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    [N, 'Kerem Sermet’i yarım saatte çıkarıyor. Koridorda Zeynep ile Kerem birbirine bakmadan yan yana yürüyor; ayak sesleri bile aynı.'],
    [N, 'Zeynep defterini açıp bir satırı çiziyor. İki kez.'],
    ['cemil', 'Tuna Yapı’nın avukatı Sermet’i çıkarıyor. Emlakçı inşaatçının adamıymış demek.']],
    ipucu: 'Zeynep’in yüzünde bir şey kapandı. Açmaya çalışmak da bir karar, dokunmamak da.',
    choices: [
      { t: '“Komiserim, o avukatı tanıyor musunuz?”', to: 'd2d', set: 'kerem_sordu', guven: { zeynep: -1 } },
      { t: 'Hiçbir şey sorma. Kahveni al, Zeynep’in yanında dur.', to: 'd2d', set: 'kerem_sorma', guven: { zeynep: +1 } }] },

  d2d: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    ['zeynep', 'Tanıyorum. Herkes tanır. Tuna Yapı’nın en pahalı avukatı. Başka soru?', 'kerem_sordu'],
    [N, 'Zeynep defterini kapatıp çantasına koyuyor. Bu soruyu bir daha sormayacağını anlıyorsun.', 'kerem_sordu'],
    [N, 'Yan yana duruyorsunuz. Zeynep bir şey söylemiyor, sen de söylemiyorsun. Kahvesi bitince bardağını seninkinin yanına bırakıyor.', 'kerem_sorma'],
    ['cemil', 'Ben yokuşa gidiyorum çaylak. Nuri Amca’nın kapısına bakacağım. Gel. Taşları da al.']],
    next: 'd4' },

  d4: { set: 'kuzguncuk', on: ['nuri', 'cemil', 'gani?k2_gani_dinle', 'husnu'], lines: [
    [N, 'Akşamüstü. Mavi evin önünde Hurdacı Gani motorunun sepetinden bir kapı indiriyor: eski, ceviz, işlemeli. Bir yalıdan sökülmüş.', 'k2_gani_dinle'],
    ['gani', 'Hurdada buldum. Gıcırdamıyor. Nuri Amca’nın kapısı gıcırdamasın artık.', 'k2_gani_dinle'],
    [N, 'Yanık kapının yerine Hüsnü ile iki komşu bir kontrplak çakıyor. Gani motoruyla önünden geçiyor; durmuyor, bakmıyor.', 'k2_gani_gozalti'],
    [N, 'Tarık kontrplağı tutuyor, gözü yerde. Nuri Amca ona bir şey söylemiyor ama ona su uzatıyor.', 'k3_tarik_dayi'],
    [N, 'Nuri Amca bastonuyla eşikte. Taş kutusunu görünce gözlüğünü takıyor.']],
    next: 'd4x' },

  d4x: { set: 'kuzguncuk', on: ['nuri', 'cemil'], soru: 'Nuri Amca’ya nasıl soracaksın?', lines: [
    ['nuri', 'Getirdin mi? Getir. Bir daha bakayım.'],
    [N, 'Nuri Amca camlardan birini ışığa tutup çeviriyor. Kenarlarından biri ötekilerden bir saç teli eğik.'],
    ['nuri', 'Bu eğiklik kaza değil. Bilerek. Usta, kestiği her taşa bir kusur bırakır. Kendi imzası. Bu eli tanıyorum.'],
    ['nuri', 'Sana kelepçe takan eli de tanıyorum {evlat}. Ama taş taştır. Söyleyeceğim.', 'k1_nuri_kelepce'],
    [N, 'Bir şey söyleyecek, söylemiyor. Bastonunun ucuyla eşiği yokluyor.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Getirdim Nuri Amca.', y: 1, cevap: 'Ver bakalım. Ellerin titremesin.' }, { t: '(kutuyu uzat)', y: 0 }] }],
    ipucu: 'Bu adam kırk yıl taş kesti. Ona acele edersen susar, eşlik edersen konuşur.',
    choices: [
      { t: 'Yanına diz çök: “Kimin eli Nuri Amca? Sadece adını söyleyin.”', to: 'd4b', set: 'nuri_usta', guven: { zeynep: +1 } },
      { t: 'Ceketini çıkar, kapının öbür kanadını tut: “Önce kapı. İsim beklesin.”', to: 'd4b', set: 'nuri_kapi', guven: { cemil: +1 } }] },

  d4b: { set: 'kuzguncuk', on: ['nuri', 'cemil'], lines: [
    ['nuri', 'Kirkor. Taşçı Kirkor. Zincirli Han’da, bodrum katta. Kırk yıl yan yana çalıştık. Ama on yıl önce öldü dediler. Cenazesine gidemedim.', 'nuri_usta'],
    [N, 'Kapıyı birlikte menteşesine oturtuyorsunuz. Nuri Amca bir süre yeni kapıya bakıyor, sonra kendi kendine söylüyor.', 'nuri_kapi'],
    ['nuri', 'Kirkor. Taşçı Kirkor. Bu eğiklik onun. Ama on yıl önce öldü dediler.', 'nuri_kapi'],
    ['nuri', 'Gel, sana taşa nasıl bakılır göstereyim. Bir gün lazım olur.']],
    next: 'd4c' },

  d4c: { set: 'kuzguncuk', on: ['nuri', 'cemil', 'gani?k2_gani_dinle', 'husnu'], lines: [
    ['cemil', 'Ölü bir usta cam kesiyor. Bu mahallede bir bu eksikti.'],
    ['gani', 'Bereli bir adam mı arıyorsunuz? Sarıyer’de hurdacılara motor satan bir bereli var. Geçen ay bir tekne motoru aldım ondan. Teknenin adı Deniz Yıldızı.', 'k2_gani_dinle'],
    ['cemil', 'Deniz Yıldızı. Sağ ol Gani. Bunu bir yere yazıyorum, bir de sana bir çay borcumu.', 'k2_gani_dinle'],
    ['husnu', 'Gani dün geceyi nezarette geçirdi, sabah bıraktılar. Sana selam vermez artık evlat. Bilesin.', 'k2_gani_gozalti'],
    [N, 'Nuri Amca bastonunu kapının eşiğine dayayıp ceviz kutusundan bir cam parçası çıkarıyor.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Ölü değilse?', y: 1, cevap: 'O zaman birinin cenazesini boşuna kaldırdık.' }, { t: '(Nuri Amca’ya bak)', y: 0 }] }],
    next: 'g4sira' },

  // Mini oyun (sıra): Nuri Amca'nın taşa bakma dersi.
  g4sira: { set: 'kuzguncuk', on: ['nuri', 'cemil'], lines: [
    ['nuri', 'Taşa bakmak acele iş değil. Önce ışık. Sonra döndürüp kenarına bakarsın. Nefesi ışıktan sonra üflersin; cam buğuyu tutar, taş hemen bırakır.'],
    ['nuri', 'Lup en son gelir, dişten hemen önce. Dişe vurmak her şeyden sonra; usta dişini en son kullanır.']],
    ipucu: 'Nuri Amca sırayı anlattı: ışık, kenar, nefes, lup, diş.',
    oyun: { tur: 'sira', soru: 'Nuri Amca’nın taşa bakma dersini sırayla yap.', hata: 3,
      kartlar: ['Taşı ışığa tut', 'Döndür, kenarına bak', 'Nefesini üfle, buğuyu say', 'Lupla dibine bak', 'Dişine hafifçe vur'],
      sonucMetni: { dogru: 'Nuri Amca camı avucundan alıyor. “Taş kesiciden çırak olmaz” diyor. “Ama polis olur.”', yanlis: 'Nuri Amca camı dişine vuruyor, gülüyor. “Önce lup, sonra diş. Diş bir kere kırılır, evlat.”' } },
    choices: [
      { t: 'Nuri Amca’nın dersini doğru yaptın.', to: 'd5', sonuc: 'dogru', set: 'g4_tas_dersi', guven: { cemil: +1 }, adim: 'e4_parilti.tas' },
      { t: 'Dersin sırası karıştı.', to: 'd5', set: 'g4_tas_karisik' }] },

  d5: { set: 'kafe', on: ['ilgaz'], lines: [
    [N, 'Akşam yedi. Liman Kafe: sahilde, ahşap iskelenin üstünde, camları buğulu. Ilgaz seni buraya çağırdı; “nöbetim yok, bir çay” diye yazdı.'],
    [N, 'Ilgaz pencere kenarındaki masada, önünde iki bardak. Önlüksüz; gri kazağı, gözlüğü, masanın üstünde peçeteden katlanmış iki küçük kâğıt kayık.'],
    ['ilgaz', 'Geç kaldın. Ben de beklerken kayık yaptım. Babaannem öğretmişti. Eczanenin üstünde büyüdüm; tezgâhın altında kayık katlardım.'],
    ['ilgaz', 'Birini sana yaptım. Biri yamuk oldu. Hangisini istersin?']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Yamuk olanı.', y: 1, ifade: 'gulumse', cevap: 'Biliyordum. Yamuk olan daha iyi yüzer.' }, { t: 'Düz olanı.', y: 0, cevap: 'Tabii. Polis düz olanı seçer.' }] }],
    next: 'd5m' },

  d5m: { set: 'kafe', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Kayığı parmaklarının arasında çeviriyorsun. Dışarıda bir vapur yanaşıyor, bütün kafe bir an sallanıyor gibi.'],
    ['ilgaz', 'Bütün gün eczanede herkes seni konuştu. Zümrütü bulan çaylak. Ben de dedim ki o çaylak bana bir çay borçlu.'],
    ['ilgaz', 'Kalemi ters tutarak geldiğin geceden beri.']],
    ipucu: 'Bu masada iki kayık var. Biri iş, biri başka bir şey. Hangisini düzelteceğini sen seç.',
    choices: [
      { t: 'Kayığı düzelt, gözüne bak: “Bu bir randevu mu, onu söyle.”', to: 'd5c', set: 'ilgaz_acik', guven: { ilgaz: +1 } },
      { t: 'Defterini çıkar: “Eczanenin kamerası kayıtları kaç gün tutuyor?”', to: 'd5c', set: 'ilgaz_is', guven: { zeynep: +1 } }] },

  d5c: { set: 'kafe', on: ['ilgaz'], lines: [
    ['ilgaz', 'Randevu mu? Ben eczacıyım. Bizde randevu olmaz, nöbet olur. Ama bu nöbet sayılmaz.', 'ilgaz_acik'],
    ['ilgaz', 'Otuz gün. Sonra kendini siler. Her şey kendini siler zaten, bir tek kayıklar kalır.', 'ilgaz_is'],
    [N, 'Ilgaz çayını üflüyor. Gözlüğü buğulanıyor, silmiyor.']],
    next: 'd5d' },

  d5d: { set: 'kafe', on: ['ilgaz'], lines: [
    ['ilgaz', 'Annemle babam ben dört yaşındayken gittiler. Bir sabah. Babaannem eczaneyi açtı, beni tezgâhın arkasına oturttu, bir kâğıt verdi. Kayık katla dedi.'],
    ['ilgaz', 'O günden beri gece nöbetlerini severim. Gece gelen insanlar dürüsttür. Ağrısı olan yalan söylemez.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Üzüldüm.', y: 0, cevap: 'Üzülme. Babaannem iyi bir eczacıydı. Ben de iyi kayık katlarım.' }, { t: '(elini masaya koy)', y: 1, cevap: 'Ilgaz eline bakıyor, çekmiyor.' }] }],
    next: 'd5b' },

  d5b: { set: 'kafe', on: ['ilgaz', 'leyla'], soru: 'Leyla’nın teklifine ne diyeceksin?', lines: [
    [N, 'Kapı açılıyor ve içeri bir koku giriyor: lavanta. Eksper Leyla, sıkı topuzu ve gözlüğüyle masanın yanında duruyor.'],
    ['leyla', 'Çaylak. Sizi burada bulacağımı tahmin etmiştim. Bir dakika oturabilir miyim? İş.'],
    ['leyla', 'Takım cam çıktı, biliyorum. Sigorta dört milyonu kimseye ödemeyecek. Ama gerçek taşları bulursak şirket bir kısmını kurtarır.'],
    ['leyla', 'Bana ne bulduğunu söyle, ben de sana sigorta dosyalarını açayım. Komiserin bilmesine gerek yok. Polisler yavaş, biz hızlıyız.']],
    ipucu: 'Bu kadın senden önce dosyaya bakıyor. Onunla ortak olmak işi hızlandırır; kimin bileceğini de değiştirir.',
    choices: [
      { t: 'Elini uzat: “Anlaştık Leyla Hanım. Aramızda kalsın.”', to: 'd6', set: 'k4_leyla_ortak', guven: { zeynep: -1 },
        buyuk: 'Eksperle gizli bir ortaklık kurdun. Ne bulursan önce o bilecek.' },
      { t: '“Ne bulursam Komiser Zeynep’e götürürüm. İsterseniz siz de gelin.”', to: 'd6', set: 'k4_leyla_zeynep', guven: { zeynep: +1 },
        buyuk: 'Eksperin gizli ortaklığını geri çevirdin. Ne bulursan Zeynep bilecek.' }] },

  d6: { set: 'kafe', on: ['ilgaz', 'leyla'], lines: [
    [N, 'Leyla elini sıkıyor. Eli serin, kuru. “Çok iyi” diyor, numarasını bir peçeteye yazıp kayığın yanına bırakıyor.', 'k4_leyla_ortak'],
    ['leyla', 'Usulcü bir polis. Nadir. Peki. Zeynep Hanım’a selamımı söyleyin.', 'k4_leyla_zeynep']],
    next: 'd6b' },

  d6b: { set: 'kafe', on: ['ilgaz'], lines: [
    [N, 'Leyla çıkıyor. Kapı kapanınca lavanta kokusu bir süre masada kalıyor. Ilgaz kokuyu çekiyor, kaşları kalkıyor.'],
    ['ilgaz', 'Bu kolonyayı mahallede iki kişi alır. Biri Müdür Bey’in hanımı. Öteki o. Haftada bir şişe, nakit.'],
    ['ilgaz', 'Ona güvenme demeyeceğim. Ama elini sıktığın birinin kolonyasını bilmek iyidir.', 'k4_leyla_ortak'],
    [N, 'Ilgaz yamuk kayığı alıp senin ceketinin cebine koyuyor. Cebine batmıyor; kâğıt yumuşak.'],
    [N, 'Telefonun titriyor. Cemil Amir: “Bereli adamı hatırladım. Vedat. Rıza Reis’in eski tayfası. Teknesi Sarıyer’de. Gece gidiyoruz.”']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Sen de mi sayıyorsun?', y: 1, cevap: 'Eczacıyım. Herkesin ne aldığını bilirim. Senin aldığın tek şey ıhlamur.' }, { t: '(kokuyu düşün)', y: 0 }] }],
    next: 'd6c' },

  d6c: { set: 'sariyer_sahil', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Minibüs sahil yolunda. Cemil Amir direksiyonda, ince belli bardak torpidoda, boş.'],
    ['cemil', 'Otuz bir yıl oldu çaylak. Seneye emekliyim. Hanım diyor ki bahçeli bir ev al, domates yetiştir.'],
    ['cemil', 'Ben domatesten ne anlarım? Ben bir tek bu sahili bilirim. Hangi teknenin gece çıktığını, kimin kime borçlu olduğunu.'],
    [N, 'Bir süre konuşmuyor. Sonra bardağı torpidodan alıp avucunda çeviriyor.'],
    ['cemil', 'Bu bardak dolmadan emekli olmam. Bunu da bil.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Domates güzeldir amirim.', y: 0, cevap: 'Güzeldir. Ama sorgulanmaz.' }, { t: 'Dolduracağız.', y: 1, cevap: 'Bak sen. Dolduracakmış.' }] }],
    next: 'd6t' },

  // Ek sahne (yan karakter): Tarık yolda arıyor. Seçim d7'de teknenin nasıl bulunduğunu değiştirir.
  d6t: { set: 'sariyer_sahil', mood: 'gece', on: ['cemil'], soru: 'Tarık’ı dinleyecek misin?', lines: [
    [N, 'Telefonun çalıyor. Tarık; arkada Hüsnü’nün radyosu, bir de tavla zarı. Nuri Amca’nın sesi uzaktan geliyor: “Pul koyma oraya, kapılırsın.”'],
    ['tarik', 'Hüsnü Abi söyledi, Sarıyer’e gidiyormuşsunuz. Ben o barınağı bilirim. Dayımın paketlerini gece oraya götürürdüm, kimse sormazdı. Deniz Yıldızı kırmızı şamandıranın yanındaki üçüncü tekne.'],
    ['tarik', 'Geleyim mi? Motorla yirmi dakika. Kaskım da yeni. Vizörü kırık değil, söz.'],
    ['cemil', 'O çocuğu bu gece yanımızda istemem. Ama dediği yer doğruysa yarım saat kazanırız. Gece yarım saat çok şeydir çaylak.']],
    ipucu: 'Tarık sana bir yer söyledi. Dinlersen vakit kazanırsın; ama o da bu işin içinde kalır.',
    choices: [
      { t: '“Şamandırayı not ettim Tarık. Sen evde kal, Hüsnü Abi’ye çay koy.”', to: 'd7', set: 'g4_tarik_tekne' },
      { t: '“Hiçbir yeri söyleme Tarık. Bu işten uzak dur. Telefonu kapat.”', to: 'd7', set: 'g4_tarik_uzak' }] },

  d7: { set: 'sariyer_barinak', mood: 'gece', on: ['cemil'], soru: 'Kamaraya girecek misin?', lines: [
    [N, 'Gece on bir. Barınak bomboş. Kırmızı şamandıranın yanındaki üçüncü tekne, tam Tarık’ın dediği yerde, tam dediği gibi: küçük, mavi bir balıkçı teknesi, Deniz Yıldızı. Kamaranın kapısı aralık.', 'g4_tarik_tekne'],
    [N, 'Gece on bir. Barınakta on iki tekne. Fenerle tek tek adlarını okuyorsun; Cemil Amir her birinin sahibini sayıyor. Yarım saat sonra mendireğin dibinde küçük, mavi bir tekne: Deniz Yıldızı. Kamaranın kapısı aralık.', 'g4_tarik_uzak'],
    [N, 'Cemil Amir ellerini cebine sokmuş, nefesi buhar. Kedinin bulduğu düdük boynunda gümüş gümüş parlıyor.', 'k3_kutu_ac'],
    ['cemil', 'Vedat. Yirmi yıl önce Rıza Reis’in yanında çırak. Sonra gitti, zengin döndü. Kimse bir şey sormadı. Bu sahilde kimse kimseye bir şey sormaz.'],
    ['cemil', 'Arama iznimiz yok çaylak. Bunu bil. Kapı açıksa açık, kapalıysa kapalı.']],
    ipucu: 'Aralık bir kapı ne izin ne yasaktır. Girersen bulursun; beklersen sahibini görürsün.',
    choices: [
      { t: 'Kamaranın aralık kapısına yürü: “Kapı açıksa usul de açıktır amirim.”', to: 'd7b', set: 'tekne_ara', guven: { zeynep: -1 }, adim: 'e4_parilti.tekne' },
      { t: 'Kasaların arkasına çömel: “Bekleyelim. Sahibi gelirse kapıyı o açsın.”', to: 'd7c', set: 'tekne_bekle', guven: { cemil: +1 }, adim: 'e4_parilti.tekne' }] },

  d7b: { set: 'sariyer_barinak', mood: 'gece', delil: 'yedi_adres', on: ['cemil'], lines: [
    [N, 'Kamara dar, mazot ve tuz kokuyor. Masanın üstünde mavi kaplı bir seyir defteri. Açıyorsun.'],
    [N, 'Yedi adres, el yazısıyla, alt alta: Sarıyer Yalıboyu 14, Rumelikavağı İskele Arkası 3, Beykoz Paşabahçe 21, Kandilli Kule 5, Anadoluhisarı Göksu 11, Fenerkapı Liman Yolu 2.'],
    [N, 'Yedincisi noktasız: Çınaraltı, ada 112, parsel 9. Altı adresin yanında küçük birer yeşil nokta var; yedincisinin yanı boş.'],
    ['cemil', 'Yalıboyu on dört. Orası Melahat Hanım’ın eviydi. Sekiz ay önce yandı.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Yandı mı?', y: 0, cevap: 'Yandı. Kaza dediler. Kimse sormadı.' }, { t: '(sayfayı çevir)', y: 0 }] }],
    next: 'd7b2' },

  d7b2: { set: 'sariyer_barinak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Defterin arasında daktiloyla yazılmış bir kâğıt: “Sıradaki: Çınaraltı. İş bitince haber ver.” İş kelimesinin ş’si satırdan bir saç teli yukarı kaymış.']],
    next: 'd8' },

  d7c: { set: 'sariyer_barinak', mood: 'gece', delil: 'yedi_adres', on: ['cemil', 'vedat'], lines: [
    [N, 'Yirmi dakika. Sonra iskelede ayak sesleri. Bereli, kırlaşmış saçlı, kulağında küpe bir adam tekneye atlıyor; elinde mavi kaplı bir defter.'],
    [N, 'Adam defteri masaya bırakıp kamaradan bir şey alıyor. Kapı aralık kalıyor; fenerin ışığında defterin açık sayfası görünüyor: alt alta yedi adres.'],
    [N, 'Altı adresin yanında küçük birer yeşil nokta var. Yedincisi noktasız: Çınaraltı, ada 112, parsel 9.'],
    [N, 'Sayfanın arasından daktilolu bir kâğıdın köşesi sarkıyor: “Sıradaki: Çınaraltı. İş bitince haber ver.”'],
    ['cemil', 'Yalıboyu on dört. Orası Melahat Hanım’ın eviydi. Sekiz ay önce yandı.']],
    next: 'd8' },

  d8: { set: 'sariyer_barinak', mood: 'gergin', on: ['cemil', 'vedat'], soru: 'Ne yapacaksın?', lines: [
    [N, 'Arkandan bir ses: “Kim var orada?” Bereli adam iskelede, elinde bir fener. Feneri yüzüne tutuyor ve bir saniye ikiniz de donuyorsunuz.', 'tekne_ara'],
    [N, 'Bereli adam dönüyor; seni değil, kasaların arkasındaki Cemil Amir’in şapkasının gölgesini görüyor.', 'tekne_bekle'],
    [N, 'Vedat feneri fırlatıp mendireğe koşuyor. Cemil Amir önünü kesmek için bir adım atıyor, ıslak taşta kayıyor ve yere yığılıyor.'],
    ['cemil', 'Bacağım... Çaylak!']],
    sure: 8, ipucu: 'Kaçan bir adam ya da yerde yatan bir amir. İkisine birden koşamazsın.',
    choices: [
      { t: 'Vedat’ın peşinden mendireğin ucuna koş', to: 'd8b', set: 'vedat_kovala', guven: { zeynep: +1 } },
      { t: 'Feneri bırak, Cemil Amir’in yanına diz çök', to: 'd8b', set: 'cemil_yardim', varsayilan: true, guven: { cemil: +1 } }] },

  d8b: { set: 'sariyer_barinak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Mendireğin ucuna yetişiyorsun. Vedat bir an dönüp bakıyor, sonra kara suya atlıyor. Yüzeye yalnızca beresi çıkıyor.', 'vedat_kovala'],
    [N, 'Cemil Amir’in yanına diz çöküyorsun. Mendireğin ucunda bir şıpırtı; Vedat suya atlamış. Yüzeye yalnızca beresi çıkıyor.', 'cemil_yardim'],
    [N, 'Bereyi sudan çekiyorsun. İçinde ıslak, buruşuk bir fiş: Liman Kafe, bugün, 17.50. İki çay.'],
    [N, 'Sen kafeye yedide girdin, Leyla senden sonra geldi. Bereli adam ondan bir saat önce aynı kafede iki çay içmiş.'],
    ['cemil', 'Ambulans çağır. Bir de Zeynep’i. Bacağım kırık değil, gururum kırık.']],
    next: 'd9' },

  d9: { set: 'sariyer_barinak', mood: 'gece', on: ['cemil', 'zeynep'], soru: 'Sermet’in çağrısına nasıl gideceksin?', lines: [
    [N, 'Ambulansın arka kapısı açık. Cemil Amir sedyede, bacağı atelde, bıyığı her zamankinden asık.'],
    ['zeynep', 'Kırık. Bir ay raporlu. Amirim, bundan sonra ıslak mendireğe çıkmak yok.'],
    ['cemil', 'Bir ay mı? Bir ayda bu mahalle yanar komiserim.'],
    [N, 'Telefonun çalıyor. Gizli numara. Sermet’in sesi, fısıltı gibi: “Sizinle konuşmam lazım. Yalnız. Yokuşun dibinde, sahil yolunda. Yarım saat.”'],
    ['cemil', 'Yalnız diyorsa yalnız gitme. Yalnız diyen adamın yanında hep başkası olur.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Geçmiş olsun amirim.', y: 1, cevap: 'Geçmedi daha. Geçince söylersin.' }, { t: '(elini tut)', y: 1 }] }],
    ipucu: 'Sermet bir şey söylemek istiyor. Ama yalnız istiyor. Arkanda kim olacağına karar ver.',
    choices: [
      { t: 'Zeynep’e söyle: “Siz yolun başında bekleyin.”', to: 'd10', set: 'sermet_zeynep', guven: { zeynep: +1 } },
      { t: 'Kimseye söyleme. Bu sefer Sermet’in yüzüne yalnız bak.', to: 'd10', set: 'sermet_yalniz', guven: { zeynep: -1 } }] },

  d10: { set: 'kuzguncuk', mood: 'gece', son: true, on: [], lines: [
    [N, 'Sahil yolunun karanlık köşesi. Zeynep’in arabası yolun başında, farları kapalı.', 'sermet_zeynep'],
    [N, 'Sahil yolunun karanlık köşesi. Kimse nerede olduğunu bilmiyor.', 'sermet_yalniz'],
    [N, 'Sermet’in siyah arabası yolun kenarında duruyor. Motor çalışıyor, farlar açık, sürücü kapısı aralık.'],
    [N, 'İçeride kimse yok. Ön koltukta bir demet beyaz lilyum.'],
    [N, 'Lilyumların arasında küçük, kadife bir kese. Açıyorsun. İçinde yeşil bir taş; kenarlarından biri bir saç teli eğik.'],
    [N, 'Arka camda nefesten bir iz, yavaş yavaş kayboluyor.'],
    [N, 'Zeynep arabadan iniyor, feneriyle koltukları tarıyor. Telefonu çalıyor: müdür. Zeynep dinliyor, kapatıyor. “Sermet kaçmış” diyor. “Müdüre göre.”', 'sermet_zeynep'],
    [N, 'Zeynep’i arıyorsun. On dakika sonra geliyor, feneriyle koltukları tarıyor. Telefonu çalıyor: müdür. “Sermet kaçmış” diyor. “Müdüre göre.”', 'sermet_yalniz']],
    gelecek: 'Sermet’i kimse bulamıyor. Müdür onu kaçak ilan edecek. Seyir defterindeki altı adresin altısında da yangın çıkmış.' }
  }
};
