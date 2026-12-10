import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 8: "Hanın Bodrumu"
// Yapı: yokuş (şafak; Nuri Amca Kirkor'u bulmaya karar verir) -> Zincirli Han'ın altındaki atölye (ölmüş sanılan Taşçı Kirkor; yedi cam
//   taşın siparişi) -> Rumelikavağı, İskele Arkası 3 (gece; yanık ev, Sermet, teneke kutuda mektuplar, Vedat ve benzin) ->
//   hastane (gece 04.00; Sermet uyanır, müdür ile Avukat Kerem gelir; çaylak görevden uzaklaştırılır).
// Bitiş (`son: true`): Asansörde Leyla. Sargılı eli, gülümsemesi: "İnsan bir gün her şeyini kaybeder çaylak."
//
// MEKÂNLAR: kuzguncuk (yokuş), mahzen (Zincirli Han'ın bodrumundaki taşçı atölyesi olarak), sariyer_sahil (Rumelikavağı kıyısı ve
//   yanık ev; yangında 'yangin'), hastane.
// YENİ KARAKTER (kadro.js): kirkor (Taşçı Kirkor Usta, 85; on yıldır "ölü" bilinir). vedat 4. bölümden.
// Gizli ipuçları: Kirkor'un çekmecesinde yedi cam taşın siparişi ve cetvelli ekspertiz fotoğrafları, arkalarında "Aksoy Ekspertiz ·
//   Arşiv" damgası (isteğe bağlı delil kopya_siparis). Siparişi veren kadın eldivenli, koyu gözlüklü, lavanta kokuyor; Kirkor'un
//   ikram ettiği çayı içmeden fincanın kulbunu saat üçe çevirmiş (4. bölümde Leyla'nın kafedeki alışkanlığı).
//   Sermet'in mektupları (delil mektuplar) altı yıl önce başlar: kırmızı ringa olarak Kerem'in Tuna Yapı'ya girdiği yıl.
//
// Önceki bölümlerden okunan bayraklar: nuri_usta, nuri_kapi, ilgaz_tas, leyla_anlatti, ilgaz_sustu, ilgaz_nobet, nota_zeynep,
//   tekneci_rozet, vedat_kovala, cemil_yardim, sermet_cemil, sermet_zeynep, sermet_yalniz, sermet_teklif, leyla_supheli,
//   leyla_bekle, dosya_kurtardi, zeynep_guven, zeynep_test, kerem_konus, noter_yakaladi.
// Bu bölümün bayrakları:
//   nuri_yanina / nuri_yuzuk          Kirkor'a Nuri Amca'yla mı, yüzüğüyle mi gidildi
//   kirkor_cay / kirkor_rozet         Kirkor'la nasıl konuşuldu
//   siparis_aldi / kirkor_tarif       sipariş dosyası mı alındı, kadın mı tarif ettirildi
//   kirkor_koru / kirkor_nuri         Kirkor nereye bırakıldı
//   iceri_sessiz / bekle_ekip         yanık eve nasıl girildi
//   sermet_once / mektup_once         önce Sermet mi, kutu mu
//   vedat_yuzles / vedat_kayit        Vedat'a karşı
//   sermet_kurtar / vedat_yakala      yangında
//   mektup_zeynep / mektup_ilgaz / mektup_mudur   mektuplar kime emanet edildi
// Deliller: kopya_siparis (isteğe bağlı), mektuplar (otomatik).

export const cast = { kirkor: kadro.kirkor, vedat: kadro.vedat, mudur: kadro.mudur, kerem: kadro.kerem, leyla: kadro.leyla };

export const bolum8 = { set: 'kuzguncuk', start: 'i1', nodes: {

  i1: { set: 'kuzguncuk', bolum: 'Bölüm 8 · Hanın Bodrumu', mood: 'safak', on: ['nuri', 'husnu'], lines: [
    [N, 'Sermet hâlâ kayıp ve gece 03.33’te arayıp yaşadığını söyledi. Ama önce başka bir iş var: taş camları yapan, on yıl önce öldü denen Taşçı Kirkor’u bulmak. Nuri Amca çoktan uyanmış.'],
    [N, 'Saat altı buçuk, yokuş sisli. Ceviz kapının buzlu camındaki laleye çiy düşmüş. Kuyunun kapağında kedi yumak olmuş.'],
    [N, 'Nuri Amca kapının önündeki taburede. Dizleri parlamış ama ütülü siyah takımını giymiş, kırk yıllık modadan bir kravat takmış. Kucağında kapağı sedef laleli küçük bir ceviz kutu.'],
    ['nuri', 'Gece Sermet aramış, duydum. Hüsnü’nün karısı her şeyi duyar. Yaşıyormuş. İyi. Saniye ona şeker verirdi.'],
    ['nuri', 'Sen gece Rumelikavağı’na gideceksin. Önce benimle bir yere geleceksin. Kirkor’u bulacağız. Ben buldum. Ya da beni o buldu, dün gece. Bir mektupla.'],
    [N, 'Nuri Amca kutuyu açıyor: kadifeye sarılı minik aletler, lup, cımbız, ince bir eğe. Bir de eğri büğrü harflerle “Nuri’ye” yazılmış bir zarf.'],
    ['nuri', 'Dün akşam kapımın altından girmiş. Kim getirdi, bilmiyorum. İçinde tek satır. “Zincirli’nin altında, eski çay ocağının arkasında. Gel, ama yalnız değil. Ölüyüm, unutma.”'],
    [N, 'Nuri Amca hırıltılı, kısa bir kahkaha atıyor; ilk gece karakolda Ilgaz eline pansuman yaparken güldüğü gibi.'],
    ['nuri', 'On yıl önce öldü dediler. Cenazesine kimse gitmedi. Ben de gitmedim. Şimdi anlıyorum, gitsem tabutun boş olduğunu görecektim.'],
    [N, 'Kapıda termos ve simit poşetiyle Hüsnü. Poşeti uzatıp Nuri Amca’ya bir tane fazla koyduğunu söylüyor. Hüsnü’nün hesabında yaşlılara hep bir simit fazla düşer.'],
    ['husnu', 'Bu adam seksen yaşında Kapalıçarşı’ya gidecekmiş evlat. Kalabalık, merdiven, yokuş. Bir şey olursa ben ne yaparım?'],
    [N, 'Nuri Amca’nın eli bastonunun sapında. Ayağa kalkarken bir an sendeliyor, sonra kırk yıl önceki çırağın dikliğiyle doğruluyor.'],
    [N, 'Nuri Amca dört gün önce bu ismi sana vermişti: Kirkor. Seni orada yerler demişti; şimdi kendisi götürmek istiyor.', 'nuri_usta'],
    [N, 'Dört gün önce bu kapıyı birlikte takmıştınız ve Nuri Amca o gün bir isim vermişti. Bugün kapıyı kendi eliyle kilitleyip anahtarı Hüsnü’ye uzatıyor.', 'nuri_kapi'],
    [N, 'Nuri Amca cebinden bir şey daha çıkarıyor: kalın, eski, gümüş bir yüzük; üstünde işlenmemiş gibi duran küçük, mat, yeşil bir taş.'],
    ['nuri', 'Bu benim ustalık yüzüğüm. Kirkor’la aynı gün aldık. Onunki kırmızıydı. Ben gelemezsem bunu göster. Beni bilir.']],
    ipucu: 'Nuri Amca seni götürmek istiyor. Bir yüzük de aynı kapıyı açar. Biri bir dostu getirir, öbürü bir dostun hatırasını.',
    choices: [
      { t: 'Koluna gir: “Birlikte gidiyoruz Nuri Amca. Merdivenleri yavaş çıkarız.”', to: 'i1b', set: 'nuri_yanina', guven: { cemil: +1 } },
      { t: 'Yüzüğü al: “Siz bugün dinlenin. Yüzüğünüz yeter.”', to: 'i1b', set: 'nuri_yuzuk', guven: { zeynep: +1 } }] },

  i1b: { set: 'kuzguncuk', mood: 'safak', on: ['nuri', 'husnu'], lines: [
    [N, 'Nuri Amca koluna giriyor, kolu dal gibi ince ama sıkı. Hüsnü başını sallayıp termosu senin çantana sokuşturuyor.', 'nuri_yanina'],
    ['nuri', 'Saniye’yle Kapalıçarşı’ya her pazar giderdik. O kumaşçılara bakardı, ben taşlara. Sonra Zincirli’nin çay ocağında buluşurduk. Ben hep geç kalırdım.', 'nuri_yanina'],
    [N, 'Nuri Amca yüzüğü avucuna bırakıp avucunu kapatıyor ve üstüne kendi elini koyuyor; bir şey emanet eder gibi değil, bir parçasını verir gibi.', 'nuri_yuzuk'],
    ['nuri', 'Peki. Ben Kirkor’un yüzünü görmesem de olur. Ama ona söyle: Nuri seni affetti. Ne için affettiğimi o bilir.', 'nuri_yuzuk'],
    [N, 'Yüzüğü yüzük parmağına takamıyorsun, işaret parmağına takıyorsun. Nuri Amca gülüyor. “Usta yüzüğü öyle takılır. Doğru parmağı buldun.”', 'nuri_yuzuk'],
    [N, 'Telefonun titriyor: Zeynep.'],
    ['zeynep', 'Gece Sermet’in aradığı numara bir ön ödemeli hat. Son sinyal Rumelikavağı’ndan. Müdüre söylemedim. Söylesem ya hiçbir şey yapmaz ya da bir şeyleri çok hızlı yapar.'],
    ['zeynep', 'Bu gece dokuzda deniz polisinden bir arkadaş bir bot getirecek. Resmî değil. Babamın eski ekibinden. Kara tarafını sen ve Cemil Amir tutarsınız.'],
    ['zeynep', 'Sabah nereye gidiyorsun? Söyleme. Söyle. Hayır, söyleme.'],
    [N, 'Arkada kapı çarpıyor, telefon çalıyor. Zeynep sesini bir ton daha alçaltıyor. Dün sabahki sakinlik yok, bir şey olmuş. Sormuyorsun. Kapatırken hızlı bir şey daha söylüyor.'],
    ['zeynep', 'Ağabeyim gece aradı. Açtım. Altı yıl sonra. Dört dakika konuştuk. Sonra anlatırım.', 'zeynep_guven'],
    ['zeynep', 'Ağabeyimle görüşmeyi ayarladım. Yarın akşam. Sen de orada olacaksın, söz vermiştim. Ama önce bu gece.', 'zeynep_test'],
    [N, 'Hüsnü kapının önünde ellerini önlüğüne siliyor. Kirkor’u hiç duymamış ama yola çıkanı uğurlamayı bilir: arkanızdan bir tas su döküyor. Su yokuştan aşağı akıyor. Bu sefer içinde kül yok.'],
    [N, 'Yokuştan aşağı iniyorsunuz. Sis inceliyor ve deniz gri, sakin bir şekilde görünmeye başlıyor; vapur iskelesinde ilk vapur düdüğünü çalıyor.']], next: 'i2' },

  i2: { set: 'mahzen', bolum: 'Zincirli Han · Bodrum · 10.00', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Kapalıçarşı, sabah on. Nuruosmaniye kapısında bir simitçi, bir hamal, bir rehber ve turistler aynı anda birbirine yol vermeye çalışıyor. Sonuç: kimse kimseye yol vermiyor.'],
    [N, 'Bir kuyumcunun önünde Nuri Amca duruyor. Bileziklere değil, camdaki kendi yansımasına bakıyor. Kırk yıl önce burada çırak olan çocuğa.', 'nuri_yanina'],
    [N, 'Bir kuyumcunun vitrininde yüzlerce bilezik. İşaret parmağındaki gümüş yüzük bu ışıkta mat ve sessiz. Ama en gerçek görünen o.', 'nuri_yuzuk'],
    [N, 'Bir çırak tepsiyle koşuyor. Bir turist lambanın fiyatını soruyor, satıcı üç kere söylüyor, üç ayrı fiyat. Kapalıçarşı’da matematik de pazarlığa açık.'],
    [N, 'Zincirli Han kimsenin bakmadığı bir avluda. Dut ağacı, altında kepengi paslı bir çay ocağı. Yanında aşağı inen dar bir taş merdiven, dibinde kilidi yeni bir demir kapı, üstünde tebeşirle silik bir lale.'],
    [N, 'Nuri Amca kapıya üç kez vuruyor: bir uzun, iki kısa. Kırk yıl önceki bir işaret.', 'nuri_yanina'],
    [N, 'Kapıya vuruyorsun, sonra işaret parmağındaki yüzüğü kapının küçük, demir parmaklıklı penceresine tutuyorsun.', 'nuri_yuzuk'],
    [N, 'Kapının arkasında ağır, sürünen ayak sesleri. Bir sürgü çekiliyor, bir zincir, ve kapı aralanıyor.'],
    [N, 'İçerisi tonozlu bir taş oda: taş çarkı, su kovası, masa, lup, minik kâğıt zarflar. Raflarda kavanoz kavanoz renkli taşlar. Gerçek mi cam mı, söyleyemiyorsun. Hepsi aynı güzel yalanı söylüyor.'],
    [N, 'Kapıyı açan adam çok yaşlı: kısa, beli bükük, şapkasının altından bembeyaz saçlar. Deri önlüğünde cam tozu parlıyor. Gözleri kırpış kırpış, ama sana bakınca kırpmayı bırakıyor.'],
    ['kirkor', 'Polis. Nuri polis getirmiş. Nuri, kırk yıl sonra bana polis getirdin. Ne güzel bir hediye.', 'nuri_yanina'],
    ['nuri', 'Polis değil Kirkor. Çaylak. Çaylak polis olmaz. Bir de ölü bir adama kimse polis getirmez, merak etme.', 'nuri_yanina'],
    [N, 'İki yaşlı adam uzun uzun bakışıyor. Kirkor kollarını açıyor, Nuri Amca bastonunu sana verip o kollara giriyor. Kimse konuşmuyor.', 'nuri_yanina'],
    ['kirkor', 'Nuri’nin yüzüğü. Senin elinde. Nuri öldü mü? Ölmedi. Ölse bana haber gelirdi; ölüler birbirine haber verir.', 'nuri_yuzuk'],
    ['kirkor', 'Gel içeri. Çabuk. Merdivende kimse kalmaz.', 'nuri_yuzuk'],
    [N, 'Odanın ortasında küçük bir soba, üstünde demlik. Kirkor iki bardak dolduruyor. İnce belli ama camları yeşil, kendi elleriyle kesilmiş.'],
    ['kirkor', 'On yıl önce öldüm. Kendi elimle öldüm. Çok yanlış insanlara çok iyi cam kestim. Bir gün dedim yeter. Bir gazete ilanı, boş bir tabut, bir dost doktor. Bitti.'],
    ['kirkor', 'İki ay önce bir kadın kapımı buldu. Ölü bir adamın kapısını. Kimse bilmezken o biliyordu.'],
    [N, 'Kirkor Usta çayından bir yudum alıyor ve elleri titremiyor. Doksanına yakın bir adamın elleri titremiyor; bir taş kesicinin elleri.']],
    ipucu: 'Ölü bir adam iki şeyden korkar: yeniden ölmekten ve yeniden yaşamaktan. Onun çayını içersen yaşar, rozetini gösterirsen ölür.',
    choices: [
      { t: 'Yeşil bardağı al, taburede otur: “Anlatın usta. Acelemiz yok.”', to: 'i2b', set: 'kirkor_cay', guven: { cemil: +1 } },
      { t: 'Kimliğini masaya koy: “Yedi cam taş. İki ay önce. Kimin için kestiniz?”', to: 'i2b', set: 'kirkor_rozet', guven: { zeynep: +1 } }] },

  i2b: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Yeşil cam bardak avucunda, içinde koyu çay. Kenarında küçük, eğik bir kesik var, bilerek yapılmış. Ustalar öyle yapar. Kirkor sobaya bir odun atıp taburesine oturuyor. Anlatmaya hazır.', 'kirkor_cay'],
    ['kirkor', 'Çay iyi mi? Camı ben kestim. Çayı da ben demledim. İkisinde de hile yok. Bu odadaki tek hilesiz şeyler.', 'kirkor_cay'],
    [N, 'Kirkor Usta kimliğe bakmıyor. Lupu gözüne takıp kimliğin üstündeki hologramı inceliyor, sonra lupu çıkarıp kimliği sana geri itiyor.', 'kirkor_rozet'],
    ['kirkor', 'Gerçek. Yazık. Gerçek bir rozet ölü bir adamın masasında. Ben bunu da kopyalardım, bilsen. Bir zamanlar.', 'kirkor_rozet'],
    ['kirkor', 'Peki çaylak. Anlatacağım. Ama rozeti koy cebine. Rozet konuşurken ben susarım. Yetmiş yıllık alışkanlık.', 'kirkor_rozet'],
    ['kirkor', 'Kadın geldi. Kapıyı vurdu. Bir uzun, iki kısa. Nuri’nin işareti. Bunu ancak eski çarşı bilir. Ya da eski çarşıdan birinin kızı.'],
    ['kirkor', 'Eldivenli. Koyu gözlüklü, bodrumda bile. Başında bir eşarp. Kibar. Çok kibar. Eski İstanbul ağzı, bizim zamanın hanımları gibi.'],
    ['kirkor', 'Bir dosya getirdi. Fotoğraflar. Bir zümrüt gerdanlık. Yedi taş. Her fotoğrafın kenarında bir cetvel. Ölçü için. Akıllı kadın, ölçüyü fotoğraftan almamı istedi.'],
    ['kirkor', 'Yedi cam taş istedi. Aynı ölçü, aynı renk, aynı kesim. Bir haftada. Nakit ödedi. Çok. Ölü bir adamı diriltecek kadar çok.'],
    [N, 'Kirkor Usta sobanın yanındaki küçük, çekmeceli dolaba uzanıp en alt çekmeceyi açıyor; içinde kenarları kıvrılmış, karton bir dosya var.'],
    ['kirkor', 'Ben her işin kopyasını saklarım. Sipariş, ölçü, fotoğraf. Polisten korktuğum için değil. Müşteriden korktuğum için.'],
    ['kirkor', 'Bir eğik kenar bıraktım her taşa. Bir de dibine minicik bir K. İmzam. Kadın bunu fark etmedi. Ya da etti ve umursamadı.'],
    [N, 'Vapurda Ilgaz’ın lupla gördüğü çentik: bir dik, bir eğri. Ka mı, yoksa ben mi görüyorum?', 'ilgaz_tas'],
    [N, 'Kirkor dosyayı masanın üstüne koyuyor, ama elini üstünden çekmiyor.'],
    ['kirkor', 'Dosya senin olabilir. Ya da sana kadını anlatırım; yüzünü göremedim ama başka bir şey gördüm. İkisi birden olmaz. Dosyayı alırsan ben de bu odadan gitmeliyim, bilirsin.']],
    ipucu: 'Bir dosya mahkemeye konuşur. Bir anı ise sana. Kirkor ikisini birden vermiyor; hangisi seni o kadına daha çok yaklaştırır?',
    choices: [
      { t: '“Dosyayı istiyorum usta. Her fotoğrafı, her kâğıdı.”', to: 'i3', set: 'siparis_aldi', delil: 'kopya_siparis', guven: { zeynep: +1 } },
      { t: '“Kadını anlatın. Gördüğünüz o başka şeyi.”', to: 'i3', set: 'kirkor_tarif', guven: { cemil: +1 } }] },

  i3: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Kirkor elini çekiyor, dosyayı açıyorsun. Eğri büğrü bir sipariş kâğıdı: yedi taş, zümrüt yeşili, kurşunlu cam, ölçüler milim milim. İki ay önce, nakit. Müşteri adının yerinde bir çizgi.', 'siparis_aldi'],
    [N, 'Altında yedi fotoğraf var: stüdyo ışığı, koyu yeşil kadife üstünde bir gerdanlık ve her fotoğrafın kenarında santim santim bir cetvel.', 'siparis_aldi'],
    [N, 'Eksperin bürosunda, ikinci gün, Leyla’nın masasında gördüğün fotoğrafların aynısı; ve dün gece yangından kurtardığın tek fotoğrafın kardeşleri.', 'dosya_kurtardi'],
    [N, 'Eksperin bürosunda, ikinci gün, Leyla’nın gösterdiği poliçe fotoğraflarıyla aynı ışık, aynı kadife, aynı açı.', '!dosya_kurtardi'],
    [N, 'Bir fotoğrafı çeviriyorsun. Arkasında net, yanmamış mor bir damga: Aksoy Ekspertiz. Arşiv. Elin duruyor. Soba çıtırdıyor. Damgaya bakıyorsun, damga sana bakıyor.', 'siparis_aldi'],
    [N, 'Her fotoğrafı tek tek çekip dosyayı delil poşetine mühürlüyorsun. Kirkor bir şey demiyor, çayını tazeliyor.', 'siparis_aldi'],
    ['kirkor', 'Görmedim dedim, yüzünü. Ama bir şey gördüm. Bu odada çok kişi oturdu. Herkes çayımı içer. O içmedi.', 'kirkor_tarif'],
    ['kirkor', 'İçmedi ama bardağı tabağına koyarken bir şey yaptı. Kulbunu çevirdi. Saat üçe. Tam üçe. İki kere düzeltti, emin olmak için.', 'kirkor_tarif'],
    ['kirkor', 'Benim annem de öyle yapardı. Eski evlerin hanımları. Kulp saat üçte durursa misafire saygıdır derlerdi. Bunu artık kimse bilmez.', 'kirkor_tarif'],
    [N, 'Liman Kafe’yi hatırlıyorsun: Leyla kahvesi gelince fincanı tabağa koyup kulpu tam saat üçe hizalamıştı. Bir alışkanlık delil değil, avukat güler. Ama Kirkor’un sesi bir avukatın gülüşünden ağır.', 'kirkor_tarif'],
    ['kirkor', 'Bir de şu. Gitmeden önce bir şey daha istedi. Sekizinci bir taş. Gerçek. Kendi getirdiği bir zümrüt. Bahçeli, güzel. Bir broşa takmamı istedi. Lale biçiminde.', 'kirkor_tarif'],
    ['kirkor', 'Taktım. Götürdü. O broşu bir daha görürsen sahibini bulursun.', 'kirkor_tarif'],
    [N, 'Nuri Amca bütün bu süre boyunca Kirkor’un çarkının yanında oturmuş, eliyle çarkın kenarını okşuyor; belki kırk yıl önce kendi çarkıydı.', 'nuri_yanina'],
    ['nuri', 'Kirkor. Bu kadının yaptığını gördün mü? Altı ev. Saniye’nin evi yedinciydi. Senin camların bir yalanın içinde.', 'nuri_yanina'],
    ['kirkor', 'Gördüm Nuri. Gazetede. Yangınları. Bu yüzden sana mektup yazdım. Ölü bir adamın tek yapabileceği şey bir mektup yazmak.', 'nuri_yanina'],
    [N, 'Kirkor Usta ayağa kalkıp önce raflardaki kavanozlara, sonra sana bakıyor.'],
    ['kirkor', 'Şimdi ben ne olacağım? O kadın bu kapıyı bir kere buldu. Bir daha bulur. Bu sefer ölü bir adamı gerçekten öldürmek kolay olur.'],
    [N, 'Sobadaki demlik kaynayıp acılaşıyor, Kirkor ateşi kısmıyor. Bir taşçının asla yapmayacağı dikkatsizlik. Elleri ilk defa titriyor.']],
    ipucu: 'Bir karakol duvarları güvenlidir ama bir ölüyü herkese gösterir. Bir dostun evi ise ölüyü saklar ama yalnız bırakır.',
    choices: [
      { t: '“Sizi karakola götürüyorum usta. Tanık koruma. Bugün.”', to: 'i4', set: 'kirkor_koru', guven: { zeynep: +1 } },
      { t: '“Nuri Amca’nın evinde kalın. Yokuşta kimse kimsenin kapısını kırmaz artık.”', to: 'i4', set: 'kirkor_nuri', guven: { cemil: +1 } }] },

  i4: { set: 'mahzen', mood: 'gece', on: ['kirkor'], lines: [
    [N, 'Kirkor önlüğünü çıkarıp sandalyeye asıyor, şapkasını düzeltiyor. On yıl sonra ilk defa bu kapıdan güpegündüz çıkacak.', 'kirkor_koru'],
    ['kirkor', 'Karakolda çay var mı? İyi çay? Yoksa ben demlerim. Ölüler iyi çay demler.', 'kirkor_koru'],
    [N, 'Zeynep’e yazıyorsun. Cevap: “Arka avludan getir. Nöbetçiye ‘kayıp kişi’ de. Ölüyse kayıp sayılır.” Zeynep’in bürokrasi mizahı gelişiyor.', 'kirkor_koru'],
    ['kirkor', 'Nuri’nin evi. Yokuşta. Saniye’nin aşuresini yediğim ev. Kırk yıl önce son kez.', 'kirkor_nuri'],
    ['kirkor', 'Ölü bir adam bir dostun evinde kalır. Bu güzel bir son olur, eğer son olacaksa.', 'kirkor_nuri'],
    [N, 'Hüsnü’ye yazıyorsun, bir dakikada cevap: “Bir misafir daha mı? Karım zaten üç kişilik pilav yapıyor. Getir.” Hüsnü’nün evinde pilav hep bir kişi fazla pişer.', 'kirkor_nuri'],
    [N, 'Kirkor masadaki minik zarfları bir kutuya dolduruyor. Her birinde isim ve tarih. On yıllık bir ölünün defteri. Kutuyu koltuk altına sıkıştırıyor.'],
    [N, 'Son bir kez odaya bakıp lambayı söndürüyor. Kavanozlardaki taşlar bir an daha parlıyor, sonra sönüyor. Gerçek mi cam mı, artık hiç anlaşılmıyor.'],
    [N, 'Merdivenden yukarı çıkarken Kirkor Usta durup dut ağacına, kapalı çay ocağına, kepengin pasına bakıyor.'],
    ['kirkor', 'Burası açıkken Nuri hep geç kalırdı. Saniye beklerdi. Ben de ikisine çay koyardım.'],
    [N, 'Çarşının kalabalığına çıkıyorsunuz. Kimse ölü bir adamın güpegündüz yürüdüğünü fark etmiyor.'],
    [N, 'Telefonun titriyor: Cemil Amir.'],
    ['cemil', 'Akşam dokuzda Rumelikavağı. Zeynep’in botu denizden gelecek. Biz karadan. Ben, sen, bir de bacağım. Ben arabada beklerim, telsiz açık.'],
    ['cemil', 'Bir şey daha. Müdür bugün iki kere seni sordu. İkincisinde gülümsedi. Hikmet gülümserse bir şey olacak demektir.']], next: 'i4b' },

  i4b: { set: 'kuzguncuk', bolum: 'Yokuş · 17.30', mood: 'safak', on: ['nuri', 'ilgaz', 'kirkor?kirkor_nuri'], lines: [
    [N, 'Akşamüstü, yokuş turuncu. Hüsnü’nün katlanır masası ceviz kapının önünde: pilav, cacık, simit.'],
    [N, 'Kirkor masanın başında, önünde Saniye’nin kenarları yanmış düğün fotoğrafı. Lupla, taşa bakar gibi bakıyor.', 'kirkor_nuri'],
    ['kirkor', 'Saniye’nin bileziği. Bunu ben parlatmıştım düğünden bir gün önce. Nuri parasını vermedi. Hâlâ vermedi.', 'kirkor_nuri'],
    ['nuri', 'Verdim Kirkor. Aşure verdim. Kırk yıl önce. Aşure paradan kıymetlidir.', 'kirkor_nuri'],
    [N, 'İki yaşlı adam gülüyor. Hüsnü pilav koyuyor, Gani ekmek bölüyor, Tarık sessizce çay dolduruyor. Yokuş bir sofra, sofra bir aile.', 'kirkor_nuri'],
    [N, 'Kirkor karakolda. Zeynep ona arka odada yatak açtırmış. Nöbetçi memur ölü bir adamın demlediği çayı içip “Böyle çay içmedim” demiş. Nuri Amca masada Kirkor’u anlatıyor.', 'kirkor_koru'],
    ['nuri', 'Bir kere bir sultanın yüzüğüne cam taş kesti, saray bile anlamadı. Sonra pişman oldu, gidip söyledi. Hapse girdi, çıktı, yine kesti. Kirkor böyledir. Hep pişman, hep usta.', 'kirkor_koru'],
    [N, 'Ilgaz önlüksüz, elinde bir poşetle yokuşu çıkıyor: Cemil Amir’in kremi, senin için bir kutu yara bandı ve küçük, metal, yepyeni bir el feneri.'],
    ['ilgaz', 'Bu gece karanlık bir yere gideceksin. Telefonun ışığı yetmez. Pili yeni. Yedek pil de var, kutunun içinde.'],
    [N, 'Feneri avucuna bırakıyor; parmakları parmaklarına değiyor ve bu sefer hemen çekmiyor.'],
    [N, 'Dün gece eczanede yan yana iki taburede oturmuştunuz. Ilgaz bunu sofrada kimseye söylemiyor; Hüsnü ise herkese söylemiş.', 'ilgaz_nobet'],
    ['husnu', 'Bunlar dün gece sabaha kadar eczanede oturdu. Ben gördüm. Saniye Abla görse aşure yapardı, Nuri dedi.', 'ilgaz_nobet'],
    [N, 'Dün gece eczanenin önünde bir devriye beklemişti, Ilgaz sabaha kadar seni camdan görmüştü. Bunu söylemiyor. Ama bir simidi bölüp yarısını sana veriyor.', 'nota_zeynep'],
    [N, 'Ilgaz masanın ucuna, yanına oturuyor. Herkes konuşuyor, ikiniz susuyorsunuz. Masanın altında diz dize. Bu sefer kimse kaza sanmıyor.'],
    ['ilgaz', 'Dün gece bana her şeyi anlattın. Ben de bütün gün o kadının kolonyasını düşündüm. Bir şişe aldım bugün. Kokladım. Midem bulandı.', 'leyla_anlatti'],
    ['ilgaz', 'Dün gece “bildiğim gün ilk sana” dedin. Bugün o gün mü? Söyleme. Yüzünden okuyacağım.', 'ilgaz_sustu'],
    [N, 'Güneş denize iniyor. Kedi kuyunun kapağından inip Ilgaz’ın ayağına sürünüyor; Ilgaz eğilip başını kaşıyor, kedi mırlıyor, sonra dönüp sana bakıyor.'],
    [N, 'Saat sekiz, kalkıyorsun. Ilgaz da kalkıyor, sonra oturuyor, sonra yine kalkıyor. Bir tabure hiç bu kadar kararsız kullanılmamıştı.'],
    ['ilgaz', 'Bir reçete yazacağım sana. Kâğıtsız. Gece yarısından önce bir mesaj. Sabaha karşı bir mesaj. Arada istediğin kadar. Yan etkisi bilinmiyor.'],
    [N, 'Nuri Amca bastonunu kaldırıyor. “Koş {evlat}” diyor, ilk sabahki gibi; bu sefer gülümseyerek. “Ama dön.”']], next: 'i5' },

  i5: { set: 'sariyer_sahil', bolum: 'Rumelikavağı · İskele Arkası · 22.00', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Rumelikavağı: Boğaz’ın Karadeniz’e açıldığı son köy. Bir iskele ve hepsi kapalı birkaç balık lokantası; rüzgâr kuzeyden, tuzlu ve keskin esiyor.'],
    [N, 'Rumelikavağı. İskelenin arkasındaki dar sokağın üçüncü evi yanmış: iki kat, ahşap, çatı yarı çökük, pencereler kara delik. Kapının önünde Tuna Yapı’nın yepyeni tabelası. Tabela yeni, ev ölü. Posta kutusunda: Satıldı.'],
    [N, 'Vedat’ın mavi defterindeki ikinci satır: Rumelikavağı, İskele Arkası, üç; yeşil noktalı. Bir zamanlar burada kim yaşıyordu, defter söylemiyor.'],
    [N, 'Evin arkası kayalara, kayalar denize iniyor. Dipte çürük bir iskele, bağlı hiçbir şey yok. Sermet demişti: Vedat gece teknesine gidiyor.'],
    [N, 'Rıza Reis’in sesi kulağında: Vedat’ın teknesi gece buraya yanaşır. Ben bilmem.', 'tekneci_rozet'],
    [N, 'Cemil Amir’in minibüsü sokağın başında, ışıklar kapalı, telsiz kucağında. Bacağına Ilgaz’ın kremini sürmüş, minibüs nane kokuyor.'],
    [N, 'Karşıda Anadolu Kavağı’nın ışıkları, arada siyah su, tek bir şamandıranın kırmızı ışığı. Bir şilep apartman gibi ağır ağır geçiyor.'],
    [N, 'Cebindeki fenere dokunuyorsun; Ilgaz’ın feneri. Yedek pil kutunun içinde ve kapağına el yazısıyla iki kelime yazılmış: Gece yarısından önce.'],
    ['cemil', 'Zeynep’in botu on dakika uzakta. Akıntı varmış. Bu evde kimse yok gibi. Ama kimse yok gibi olan evlerde hep biri vardır.'],
    [N, 'Dört gün önce mendirekte Cemil Amir’i yerden kaldırmıştın. Bugün bastonuna dayanmış, minibüsün kapısını tutuyor. Bir adım atamayacağını ikiniz de biliyorsunuz.', 'cemil_yardim'],
    [N, 'Evin içinden kuru, boğaz yırtan bir öksürük, sonra bir tahta gıcırtısı, sonra sessizlik. Sermet’in sesi kulağında: ölmedim. Söyle Cemil Abi’ye.'],
    ['cemil', 'Duydun mu? Duydum. Ama on dakika bekle. Zeynep gelsin. Bir kere bir bodruma yalnız indin. Bir kere bir mendireğe. Üçüncüsü uğursuzdur derler.']],
    ipucu: 'İçerideki adamın vakti on dakika mı? Bilmiyorsun. Ekibin vakti on dakika. Hangisini beklersen, öbürünün saatini kaybedersin.',
    choices: [
      { t: 'Feneri söndür, arka kapıdan sessizce içeri gir', to: 'i5b', set: 'iceri_sessiz', guven: { cemil: -1 } },
      { t: 'Minibüsün yanında bekle: “On dakika amirim. Sayıyorum.”', to: 'i5b', set: 'bekle_ekip', guven: { cemil: +1, zeynep: +1 } }] },

  i5b: { set: 'sariyer_sahil', mood: 'gece', on: ['sermet'], lines: [
    [N, 'Arka kapı yok, bir delik var. Yanık tahtaların arasından sızıyorsun, kül ayağının altında nemli. Telefonun ekranını avucunla kapatıp ışığı bir parmak açıyorsun.', 'iceri_sessiz'],
    [N, 'On dakika geçiyor. Telsizden Zeynep: “İskeledeyim.” Evden bir öksürük daha, daha zayıf. Zeynep saçları ıslak, kayaların arasından çıkıp evi gösteriyor. Cemil Amir arabada kalıyor. Zeynep önde, sen arkada giriyorsunuz.', 'bekle_ekip'],
    [N, 'Fenerini yakıyorsun, Ilgaz’ın feneri. Kül, cam, yanmış perde, kömürleşmiş tek bir çocuk ayakkabısı. Yanmış bir divan, sobanın iskeleti, kararmış bir ayna.'],
    [N, 'Köşede, yarısı yanmamış bir yatakta bir adam: elleri önden bağlı, tek ayakkabı, takımı lime lime. Sermet Karan. Jöle yok, sakal uzamış, dudaklar çatlak, yüzünün bir yanı mor.'],
    [N, 'Seni görünce gözlerini açıyor. Bir an tanımıyor, sonra tanıyor ve gülümsemeye çalışıyor; dudakları çatlıyor.'],
    ['sermet', 'Çaylak. Geldin. Çay getirdin mi?'],
    [N, 'Çantandaki termos, Hüsnü’nün sokuşturduğu. Kapağı açıp Sermet’in dudaklarına tutuyorsun. İçiyor, öksürüyor, yine içiyor.'],
    ['sermet', 'Hüsnü’nün çayı. Bilirim. Çocukken bana parasız verirdi. Kimseye söyleme.'],
    [N, 'Sermet bağlı elleriyle yatağın altını gösteriyor; yanmış döşemenin bir tahtası gevşek.'],
    ['sermet', 'Orada. Teneke bir kutu. Benim. Vedat bulamadı. Yıllardır yanımda taşırım. Kaçırdıkları gece cebimde kutunun anahtarı vardı, kutu arabanın bagajındaydı. Vedat bagajı boşalttı, kutuyu buraya getirdi, açamadı.'],
    ['sermet', 'Ben de yatağın altına sakladım. Üç gece. Bir tek onu yapabildim.'],
    [N, 'Uzakta, denizde fenersiz bir motor sesi yaklaşıyor. Sermet’in gözleri doluyor. Elleri bağlı, yürüyemez. Tahta gevşek ama altındaki kutu ağır, çıkarmak bir dakika ister. İki işe vakit yok.']],
    ipucu: 'Bir adam yaşamak, bir kutu konuşmak için bekliyor. Motor sesi ikisinin birden beklemesine izin vermeyecek.',
    choices: [
      { t: 'Halatı kes, Sermet’i omzuna al', to: 'i6', set: 'sermet_once', guven: { cemil: +1 } },
      { t: 'Tahtayı kaldır, kutuyu çek', to: 'i6', set: 'mektup_once', guven: { zeynep: +1 } }] },

  i6: { set: 'sariyer_sahil', mood: 'gergin', on: ['sermet', 'vedat'], delil: 'mektuplar', lines: [
    [N, 'Çakınla halatı kesiyorsun, bilekleri morarmış. Koluna giriyorsun, ağır ama kalkıyor. İlk iş tahtayı ayağıyla itiyor, teneke kutuyu bütün gücüyle kendisi çekiyor. Hayatı o kutudaymış gibi.', 'sermet_once'],
    [N, 'Tahtayı kaldırıyorsun: yeşile boyanmış, köşeleri paslı, ağır bir lokum kutusu. Kilidi var. Sermet bağlı elleriyle boynundaki zinciri gösteriyor, ucunda küçük bir anahtar. Kaçıranlar kolye sanıp bırakmış.', 'mektup_once'],
    [N, 'Kutuyu açıyorsun. Tarih sırasıyla dizilmiş, adressiz kahverengi zarflar, elliden fazla. Birini açıyorsun: daktilolu, imzasız, altta yeşil nokta. “Kandilli, Kule Sokak, beş. Rehin formu Altın Köşe’den gelecektir. Sahibine çiçek götürülecektir.”'],
    [N, 'Ş harfleri bir saç teli yukarıda. Kâğıdı koklamana gerek yok. Kutu açılınca bütün oda lavanta kokuyor. Yanık bir evin içinde çamaşır dolabı.'],
    [N, 'Bir zarf daha: “Sarıyer, Yalıboyu, on dört. Eksper raporu ‘oturulamaz’ olarak düzenlenecektir. Sonra çiçek.” Düzenlenecektir. Gelecek zaman. Rapor yazılmadan ne yazacağı belli. Bunu aklına iğneliyorsun.'],
    [N, 'En eski zarf: altı yıl önce, bir ekim. Kerem’in Tuna Yapı’ya girdiği, Zeynep’in kapıyı çarptığı yıl. Tesadüf mü?'],
    [N, 'Bu tarihi düşünmek istemiyorsun; düşünüyorsun.', 'kerem_konus'],
    [N, 'Motor sesi kesiliyor. Kayaların dibindeki çürük iskeleye bir şey yanaşıyor, bir halat atılıyor ve ağır ayak sesleri kayalardan yukarı tırmanıyor.'],
    [N, 'Kapı deliğinde iri, bereli bir siluet, elinde bidon. Benzin kokusu. Bereli Vedat. Seni, kutuyu, Sermet’i görüyor.'],
    ['vedat', 'Polis. Yine sen. Benim beremi sen almıştın, değil mi?'],
    ['vedat', 'Hanımefendi bu evin yanmasını istedi. Mektuplarla birlikte. Sermet’le birlikte. Ben de yakacağım. Sen de buradasın. Kader.'],
    [N, 'Vedat bidonun kapağını açıyor, benzin lavantayı boğuyor. Bir adım atıyor. Aranızda dört adım, Sermet arkanda duvarda.']],
    ipucu: 'Vedat konuşkan değil ama bu gece konuşuyor. Ya karşısına çıkıp susturursun ya da konuşmasına izin verip her kelimesini saklarsın. Benzin ikisini de beklemeyecek.',
    choices: [
      { t: 'Kutuyu Sermet’e ver, Vedat’ın karşısına dik dur: “Bırak o bidonu Vedat.”', to: 'i7', set: 'vedat_yuzles', guven: { cemil: +1 } },
      { t: 'Elini cebine sok, kaydı başlat: “Hanımefendi kim Vedat? Madem yakacaksın, söyle.”', to: 'i7', set: 'vedat_kayit', guven: { zeynep: +1 } }] },

  i7: { set: 'sariyer_sahil', mood: 'yangin', on: ['vedat', 'sermet', 'zeynep?bekle_ekip'], lines: [
    [N, 'Vedat bir an duruyor ve sana mendirekte baktığı gibi bakıyor; bitmemiş bir işin sıkıntısıyla.', 'vedat_yuzles'],
    ['vedat', 'Bırakırsam ne olur polis? Hanımefendi beni bırakmaz. Bırakmayan insanlardan biri o.', 'vedat_yuzles'],
    [N, 'Vedat güldüğü yerde durup omuz silkiyor.', 'vedat_kayit'],
    ['vedat', 'Kim mi? Bilmem. Yüzünü görmedim. Sesini bir kere duydum. Telefonda. Kibar. “Vedat Bey, teknenizin adı çok güzel” dedi. Kimse bana Bey demez.', 'vedat_kayit'],
    ['vedat', 'Zarfları bir yerden alırım. Karaköy’de, eski bir apartmanın posta kutusundan. Üçüncü kat, isimsiz kutu. Paketleri de oraya bırakırım. Hepsi bu.', 'vedat_kayit'],
    [N, 'Karaköy, eski bir apartman, üçüncü kat; dün gece mermer merdiveninden kara suyun aktığı apartman. Telefonun cebinde ve kırmızı ışık yanıyor.', 'vedat_kayit'],
    [N, 'Vedat bidonu devirip benzini yere boşaltıyor; benzin külün üstünden akıp senin ayaklarına doğru geliyor. Sonra cebinden bir çakmak çıkarıyor.'],
    [N, 'Arkadan Zeynep’in tek kelimelik sesi: “Vedat!” Kapı deliğinde, silahı elinde. Vedat dönüyor, çakmak elinden kayıyor. Bir kıvılcım. Bir an hiçbir şey olmuyor.', 'bekle_ekip'],
    [N, 'Vedat çakmağı çakıyor. Bir an alevle göz göze geliyorsun; sonra alevi benzinin üstüne bırakıyor.', '!bekle_ekip'],
    [N, 'Sonra her şey oluyor. Alev yerden duvar gibi kalkıyor, sıcak yüzüne tokat gibi çarpıyor. Duman tavana vurup iniyor. Sermet öksürerek duvara çöküyor, kutu kucağında.'],
    [N, 'Vedat delikten kayalara atlıyor, iskeleye iniyor. Motorun ipini bir, iki kere çekiyor, motor öksürüyor.'],
    [N, 'Arkandaki pencere boşluğu kayalara açılıyor; oradan Sermet’i çıkarabilirsin. Önündeki kapı ise Vedat’a çıkıyor. İkisinin arasında alev var.'],
    [N, 'Sermet yere çökmüş, kutuya sarılmış, öksürüyor. Alev kararmış aynaya varıyor, ayna patlıyor. Telsizden Cemil Amir: “Çaylak! Duman görüyorum! Çaylak!”']],
    ipucu: 'Alev seçmene izin vermiyor ama seçiyorsun. Arkanda bir adam, önünde bir tekne. Hangisini tutarsan, öbürünü denize bırakırsın.',
    choices: [
      { t: 'Sermet’i kucakla, pencere boşluğundan kayalara at', to: 'i7b', set: 'sermet_kurtar', guven: { cemil: +1, zeynep: +1 } },
      { t: 'Alevin içinden atla, Vedat’ın iskeledeki teknesine koş', to: 'i7b', set: 'vedat_yakala', guven: { cemil: -1 } }] },

  i7b: { set: 'sariyer_sahil', mood: 'yangin', on: ['sermet', 'cemil', 'vedat?vedat_yakala'], lines: [
    [N, 'Sermet’i koltuk altlarından tutup pencere boşluğuna sürüklüyorsun. Kutuyu bırakmıyor. Kayalar ıslak ve kaygan, dizin taşa çarpıyor. Arkanızda ev fener gibi yanıyor.', 'sermet_kurtar'],
    [N, 'Kayalarda oturuyorsunuz. Sermet öksürüyor, sonra kutuyu uzatıyor. “Al şunu. Üç gündür sarılıyorum.” Vedat’ın teknesi fenersiz kaçıyor ama arkasında deniz polisinin mavi ışığı. Kovalıyor.', 'sermet_kurtar'],
    [N, 'Alevin üstünden atlıyorsun, paçan tutuşuyor, elinle söndürüyorsun. İskelede Vedat motorun ipini üçüncü kere çekiyor. Teknenin küpeştesine atılıp montuna yapışıyorsun, ikiniz birden teknenin dibine düşüyorsunuz.', 'vedat_yakala'],
    [N, 'Vedat iri ama yorgun. Burada su sığ, kayalık, dalamıyor. Kelepçeyi takarken bir şey demiyor. Evin alevlerine bakıyor.', 'vedat_yakala'],
    ['vedat', 'Sermet içerideydi. Kutuyla. Seçtin, değil mi? Ben de seçerdim. Hanımefendi’nin adamı olmak böyle bir şey.', 'vedat_yakala'],
    [N, 'Arkanda Zeynep’in sesi, alevin içinden. Sonra Cemil Amir’in, bastonsuz koşan bir adamın sesi. Pencereden iki gölge iniyor: Zeynep Sermet’i sürüklüyor, Cemil Amir kutuyu kucaklamış.', 'vedat_yakala'],
    [N, 'İtfaiye yirmi dakika sonra geliyor, ev bir saatte kül oluyor. Tuna Yapı’nın tabelasındaki gülen aile kararmış. Bir kadın balkondan bağırıyor: “Yine mi? Bu sokakta kaçıncı?” Kimse cevap vermiyor.'],
    [N, 'Ambulans Sermet’i alıyor. Sermet kutuyu bırakmak istemiyor; bir sağlık görevlisi kutuyu kucağına koyup sedyeyi öyle itiyor.'],
    [N, 'Vedat bir deniz polisi botunun güvertesinde, kelepçeli ve ıslak. Zeynep’in arkadaşı kayaların dibine yanaşıp başparmağını kaldırıyor; kaçamamış.', 'sermet_kurtar'],
    [N, 'Vedat iskelede, kelepçeli, başı önünde. Zeynep yanına çömelmiş bir şey soruyor; Vedat cevap vermiyor, yalnızca denize, kendi teknesine bakıyor.', 'vedat_yakala'],
    [N, 'Ilgaz’ın feneri cebinde, yangın ışığında gerek olmadı. Şimdi yakıp Cemil Amir’in yüzüne tutuyorsun. Kayaların üstünde oturmuş, bacağını tutmuş, gülüyor. Bıyığı is içinde.'],
    ['cemil', 'Topal bir amir alevin içinden bir kutu çıkardı. Bunu da karakolda anlatsınlar bakalım. Tekir hikâyesinden iyidir.']], next: 'i8' },

  i8: { set: 'hastane', bolum: 'Hastane · 04.00', on: ['sermet', 'zeynep'], lines: [
    [N, 'Ambulansta Sermet’in yanında oturdun. Yol boyu kutuyu bırakmadı. Bir kere gözlerini açıp “Hüsnü’nün çayı” dedi, sonra yine kapattı.'],
    [N, 'Hastane, gece dört. Sermet acilin arkasında perdeli bir bölmede: serum, oksijen maskesi, monitör. Kutu yatağın ayak ucunda bir sandalyede.'],
    [N, 'Ilgaz gece nöbetini bırakıp gelmiş, Cemil Amir’in bacağına yanık kremi sürüyor. Cemil Amir homurdanıyor ama bırakıyor. Sonra Ilgaz senin elini alıp çiziklerine bakıyor. Bir şey demeden krem sürüyor.'],
    [N, 'Gece eczanede ona her şeyi anlatmıştın. Şimdi Ilgaz’ın elleri senin ellerinde ve ikiniz de aynı şeyi düşünüyorsunuz: Karaköy, üçüncü kat.', 'leyla_anlatti'],
    [N, 'Gece eczanede ona “bildiğim gün ilk sana” demiştin. Ilgaz krem sürerken sana bakıyor; bakışı soruyor: bugün o gün mü?', 'ilgaz_sustu'],
    [N, 'Sermet gözlerini açıp maskeyi kendisi indiriyor; sesi bir fısıltı.'],
    ['sermet', 'Kutu. Kutu duruyor mu?'],
    ['zeynep', 'Duruyor Sermet Bey. Elli dört zarf. Altı yıl.'],
    ['sermet', 'Altı yıl. İlk mektup geldiğinde iflas etmiştim. Bir mektup geldi. “Borçlarınız kapanacaktır.” Kapandı. Sonra bir mektup daha. “Şu evin sahibine çiçek götürünüz.”'],
    ['sermet', 'Hiç görmedim. Hiç. Bir kere telefonda bir ses. Kibar. Bir de bir şey daha...'],
    ['sermet', 'Mektuplar hep aynı kokardı. Ben de yıllarca o kokuyu sevdim. Borcum kapanmıştı, kokusu güzeldi. İnsan iyilik kokusuna alışır.'],
    [N, 'Sermet gözlerini kapatıyor ve nefesi düzensizleşiyor; monitör hızlanıyor, sonra yavaşlıyor.'],
    ['sermet', 'Takım. Zümrüt. Bana geldiğinde gerçekti. Ben lupla baktım. Sonra Saffet teminatı artırsın diye takımı fotoğraflattık. İki gece fotoğrafçıda kaldı. Sigortanın stüdyosunda.'],
    ['sermet', 'Geri geldiğinde ben bakmadım. Neden bakayım? Kim bir fotoğrafçıdan şüphelenir?'],
    [N, 'Zeynep defterini açıp yeşil kalemle bir şey yazıyor, altını iki kez çiziyor ve bu sefer sana gösteriyor: Stüdyo.'],
    [N, 'Kirkor’un çekmecesindeki fotoğraflar ve arkalarındaki mor damga: Aksoy Ekspertiz. Arşiv.', 'siparis_aldi'],
    [N, 'Kirkor’un anlattığı kadın ve kulpu saat üçe çevrilmiş bir fincan.', 'kirkor_tarif'],
    [N, 'Koridorun ucunda asansör açılıyor, iki adam çıkıyor: ütülü takım ve mendil, bir de kaşlarının arasında o çizgi. Müdür Hikmet ve Avukat Kerem.'],
    ['mudur', 'Komiserim. Çaylak. Gece yarısı izinsiz bir operasyon. Resmî kaydı olmayan bir deniz botu. Bir kundaklama. Bir rehine. Müthiş bir gece.'],
    ['kerem', 'Müvekkilim Sermet Karan’ı temsil ediyorum. Sağlık durumu nedeniyle ifade veremez. Ayrıca odada bulunan kutu müvekkilimin özel eşyasıdır.'],
    [N, 'Zeynep Kerem’e bakıyor, Kerem bakmıyor. Müdür mendilini elinde tutuyor, gözü kutuda. Ilgaz bir adım geri çekilip duvara yaslanıyor. Kutunun bir yanında Zeynep, öbür yanında sen.'],
    ['mudur', 'Kutuyu ver çaylak. Usulüne uygun, emanete. Ben imzalarım.']],
    ipucu: 'Kutu üç el arasında. Birinin eli usulü tutuyor, birinin eli seni, birinin eli hiçbir şeyi tutmuyor gibi. Kime verirsen, kutu onun sesiyle konuşur.',
    choices: [
      { t: 'Kutuyu Zeynep’in kucağına bırak: “Delil komiserin. Tutanakla.”', to: 'i8b', set: 'mektup_zeynep', guven: { zeynep: +1 } },
      { t: 'Kutuyu Ilgaz’a uzat: “Eczanenin kasasına. Sabaha kadar.”', to: 'i8b', set: 'mektup_ilgaz', guven: { ilgaz: +1 } },
      { t: 'Kutuyu müdüre ver: “Usulüne uygun müdürüm.” Önce telefonla son bir fotoğraf çek.', to: 'i8b', set: 'mektup_mudur', guven: { cemil: -1 } }] },

  i8b: { set: 'hastane', on: ['mudur', 'zeynep', 'kerem', 'leyla'], son: true, lines: [
    [N, 'Kutuyu Zeynep’in kucağına bırakıyorsun. Zeynep tutanağı orada, ayakta yazıyor. Müdür bir şey diyecek oluyor. Zeynep kalemi kaldırmadan konuşuyor.', 'mektup_zeynep'],
    ['zeynep', 'Kutu benim zimmetimde müdürüm. Yarın savcıda. İmzalamak isterseniz burası.', 'mektup_zeynep'],
    [N, 'Kutuyu Ilgaz’a uzatıyorsun. Ilgaz önlüğünün içine, göğsüne bastırıp koridordan yürüyüp gidiyor. Gece dörtte bir eczacıyı kimse durdurmaz.', 'mektup_ilgaz'],
    ['mudur', 'O kim? O kutuyu nereye götürüyor?', 'mektup_ilgaz'],
    ['cemil', 'Eczacı Hikmet. İlaç götürüyor. Gece dört. Hastane. Ne olacak?', 'mektup_ilgaz'],
    [N, 'Kutunun son fotoğrafını çekiyorsun: elli dört zarf, tarih tarih. Kutuyu müdüre veriyorsun. Müdür Kerem’e uzatıyor, Kerem alıyor. Zeynep’in yüzü kapanıyor. Bir şey demiyor. Dememesi her şeyi söylüyor.', 'mektup_mudur'],
    [N, 'Müdür gece dörtte, hastanenin serinliğinde mendilini çıkarıp alnını siliyor, sonra sana dönüyor.'],
    ['mudur', 'Çaylak. Bu andan itibaren görevden uzaklaştırıldın. Soruşturma bitene kadar. Kimlik, silah. Masaya.'],
    [N, 'Kimliğini çıkarıp ikinci kez uzatıyorsun. Fotoğrafında hâlâ gülüyorsun. Bu sefer elin titremiyor. Müdür kimliği cebine koyup kimliğe gülümsüyor. Cemil Amir derdi ki: Hikmet gülümserse bir şey olacak demektir.'],
    [N, 'Zeynep bir adım öne çıkıyor ve müdür elini kaldırıyor.'],
    ['mudur', 'Siz de komiserim. Yarın sabah dokuzda odamda. Dilekçenizi getirin. Çekmecede duran dilekçenizi.'],
    [N, 'Zeynep yerinde kalıyor. Kerem kardeşine bakıyor, kaşlarının arasındaki çizgi ilk defa derinleşiyor. Zeynep bir an elini onun omzuna koyuyor. Ne teselli ne azar. Sadece orada.'],
    [N, 'Koridordan çıkıyorsun. Cemil Amir bir sandalyede, gözleri kapalı, uyumuyor. Denizin üstünde ince, gri bir çizgi. Sabah geliyor. Rozetsiz bir sabah.'],
    [N, 'Ilgaz’dan mesaj: “Kutu kasada. Şifresi babaannemin doğum günü. Kimse bilmez. Sen de bilmiyorsun. Gece yarısından önce mesaj atmadın. Not ettim.”', 'mektup_ilgaz'],
    [N, 'Telefonunda Ilgaz’dan bir mesaj var: “Aşağıdayım. Kantinin önünde. Gece yarısından önce mesaj atmadın. Not ettim. Gel.”', '!mektup_ilgaz'],
    [N, 'Asansörün kapısı açılıyor, içeride biri var: lacivert hırka, topuz, gözlük, sağ eli sargılı, sol elinde bir demet beyaz lilyum. Leyla Aksoy. Dördüncü kattan taburcu olmuş, gece dörtte bir hastayı ziyarete inmiş.'],
    [N, 'Asansör lavanta kokuyor. Kapı kapanıyor, yalnızsınız. Aynada iki yüz yan yana, biri is içinde, biri pudralı. Ekranda katlar değişiyor: üç, iki.'],
    ['leyla', 'Çaylak. Geçmiş olsun. Duydum. Kimliğini almışlar. Benim de büroyu yaktılar. Biliyorsun.'],
    ['leyla', 'İnsan bir gün her şeyini kaybeder. Sonra bakar ki elinde yine bir şey kalmış. Bir alışkanlık. Bir koku. Bir dost.'],
    [N, 'Leyla lilyum demetini burnuna götürüp sana uzatıyor. Almıyorsun. Leyla gülümsüyor; o geniş, rahat, hiç bozulmayan gülümseme.'],
    [N, 'Hırkasının yakasında altın, lale biçimli bir broş, ortasında yeşil bir taş. Floresanda taşın içinde çizgiler, sisler, otlar kıpırdıyor. Bir bahçe.'],
    [N, 'Kirkor’un sesi bodrumdan, sobanın çıtırtısının arasından geliyor: o broşu bir daha görürsen sahibini bulursun.', 'kirkor_tarif'],
    [N, 'Broşun lalesi Nuri Amca’nın ceviz kutusunun kapağındaki sedef laleye, Zincirli Han’ın kapısındaki tebeşir laleye benziyor; eski çarşının bir işareti.', 'siparis_aldi'],
    [N, 'Zemin kat. Kapı açılıyor, sen çıkıyorsun, Leyla çıkmıyor. Kapı kapanırken o kibar, eski İstanbul ağzıyla sesi bir kere daha geliyor.'],
    ['leyla', 'İyi geceler çaylak. Kalemini düz tut.']],
    gelecek: 'Gelecek bölümde: Rozetsiz, silahsız bir çaylak. İstifa eden bir komiser. Topal bir amir. Bir eczanenin arka odasında, vardiya dışı bir ekip kuruluyor. Arşivde ise yirmi yıllık bir depo yangını seni bekliyor.' }
} };
