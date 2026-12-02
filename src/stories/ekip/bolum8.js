import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Çınaraltı Nöbeti · Bölüm 8: "Hanın Bodrumu"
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
    [N, 'Ölü bir adamı bulmak için önce yaşlı bir adamı uyandırman gerekiyor; ama Nuri Amca çoktan uyanmış.'],
    [N, 'Saat altı buçuk ve yokuş sisli. İncir ağacının yaprakları ıslak, ceviz kapının buzlu camındaki laleye çiy düşmüş; kuyunun kapağında kedi bir yumak gibi kıvrılmış.'],
    [N, 'Nuri Amca kapının önündeki taburede; eski, dizleri parlamış ama ütülü siyah takım elbisesini giymiş, boynuna düğümü kırk yıl önceki modadan kalma bir kravat takmış. Kucağında kenarları aşınmış, kapağında sedef kakma bir lale olan küçük, ceviz bir kutu var.'],
    ['nuri', 'Gece Sermet aramış, duydum. Hüsnü’nün karısı her şeyi duyar. Yaşıyormuş. İyi. Saniye ona şeker verirdi.'],
    ['nuri', 'Sen gece Rumelikavağı’na gideceksin. Önce benimle bir yere geleceksin. Kirkor’u bulacağız. Ben buldum. Ya da beni o buldu, dün gece. Bir mektupla.'],
    [N, 'Nuri Amca kutunun kapağını açıyor: kadifeye sarılı küçük aletler, bir lup, bir cımbız, ince bir eğe. Bir de eğri büğrü harflerle “Nuri’ye” yazılmış bir zarf.'],
    ['nuri', 'Dün akşam kapımın altından girmiş. Kim getirdi, bilmiyorum. İçinde tek satır. “Zincirli’nin altında, eski çay ocağının arkasında. Gel, ama yalnız değil. Ölüyüm, unutma.”'],
    [N, 'Nuri Amca hırıltılı, kısa bir kahkaha atıyor; ilk gece karakolda Ilgaz eline pansuman yaparken güldüğü gibi.'],
    ['nuri', 'On yıl önce öldü dediler. Cenazesine kimse gitmedi. Ben de gitmedim. Şimdi anlıyorum, gitsem tabutun boş olduğunu görecektim.'],
    [N, 'Kapının dibinde elinde bir termos ve bir poşet simitle Hüsnü duruyor. Seni görünce poşeti uzatıyor ve Nuri Amca’ya bir tane fazla koyduğunu söylüyor; Hüsnü’nün hesabında yaşlılara her zaman bir simit fazla düşer.'],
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
    [N, 'Nuri Amca kolunu senin koluna geçiriyor; bir dal kadar ince, ama sıkı. Hüsnü arkanızdan bakıp başını iki yana sallıyor, sonra termosu senin çantana sokuşturuyor.', 'nuri_yanina'],
    ['nuri', 'Saniye’yle Kapalıçarşı’ya her pazar giderdik. O kumaşçılara bakardı, ben taşlara. Sonra Zincirli’nin çay ocağında buluşurduk. Ben hep geç kalırdım.', 'nuri_yanina'],
    [N, 'Nuri Amca yüzüğü avucuna bırakıp avucunu kapatıyor ve üstüne kendi elini koyuyor; bir şey emanet eder gibi değil, bir parçasını verir gibi.', 'nuri_yuzuk'],
    ['nuri', 'Peki. Ben Kirkor’un yüzünü görmesem de olur. Ama ona söyle: Nuri seni affetti. Ne için affettiğimi o bilir.', 'nuri_yuzuk'],
    [N, 'Yüzüğü yüzük parmağına takmaya çalışıyorsun ama olmuyor; işaret parmağına takıyorsun. Nuri Amca bakıp gülüyor. “Usta yüzüğü öyle takılır” diyor. “Doğru parmağı buldun.”', 'nuri_yuzuk'],
    [N, 'Telefonun titriyor: Zeynep.'],
    ['zeynep', 'Gece Sermet’in aradığı numara bir ön ödemeli hat. Son sinyal Rumelikavağı’ndan. Müdüre söylemedim. Söylesem ya hiçbir şey yapmaz ya da bir şeyleri çok hızlı yapar.'],
    ['zeynep', 'Bu gece dokuzda deniz polisinden bir arkadaş bir bot getirecek. Resmî değil. Babamın eski ekibinden. Kara tarafını sen ve Cemil Amir tutarsınız.'],
    ['zeynep', 'Sabah nereye gidiyorsun? Söyleme. Söyle. Hayır, söyleme.'],
    [N, 'Arka planda bir kapı çarpıyor, bir telefon çalıyor; Zeynep karakolda, müdürün katının hemen altında, ve sesini bir ton daha alçaltıyor. Sesinde dün sabahki sakinlik yok; bir şey olmuş. Sormuyorsun. Telefonu kapatırken hızlı, sanki ağzından kaçarmış gibi bir şey daha söylüyor.'],
    ['zeynep', 'Ağabeyim gece aradı. Açtım. Altı yıl sonra. Dört dakika konuştuk. Sonra anlatırım.', 'zeynep_guven'],
    ['zeynep', 'Ağabeyimle görüşmeyi ayarladım. Yarın akşam. Sen de orada olacaksın, söz vermiştim. Ama önce bu gece.', 'zeynep_test'],
    [N, 'Hüsnü kapının önünde ellerini önlüğüne siliyor, ceviz kapının anahtarı avucunda. Kirkor’un adını hiç duymamış, ama ölü bir adamı bulmaya giden iki kişiyi uğurlamanın usulünü biliyor: arkanızdan bir tas su döküyor. Su ilk gecenin itfaiye suyu gibi yokuşun taşlarından aşağı akıyor; bu sefer içinde kül yok, yalnızca su.'],
    [N, 'Yokuştan aşağı iniyorsunuz. Sis inceliyor ve deniz gri, sakin bir şekilde görünmeye başlıyor; vapur iskelesinde ilk vapur düdüğünü çalıyor.']], next: 'i2' },

  i2: { set: 'mahzen', bolum: 'Zincirli Han · Bodrum · 10.00', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Kapalıçarşı, sabahın onu ve çarşı çoktan uyanmış. Nuruosmaniye kapısından girerken bir simitçi, bir hamal, bir rehber ve bir grup turist aynı anda birbirine yol vermeye çalışıyor; sonuç olarak kimse kimseye yol vermiyor. Kubbelerin altında kalabalık bir nehir gibi akıyor; kuyumcuların vitrinleri bir altın duvarı, halıcılar bir renk duvarı.'],
    [N, 'Bir kuyumcunun önünde Nuri Amca bir an duruyor. Vitrinde yüzlerce bilezik var, ama hiçbirine bakmıyor; camdaki kendi yansımasına, kırk yıl önce burada çırak olan çocuğa bakıyor.', 'nuri_yanina'],
    [N, 'Bir kuyumcunun önünde duruyorsun; vitrinde yüzlerce bilezik, yüzlerce yüzük. İşaret parmağındaki gümüş yüzük bu ışığın içinde mat ve sessiz, ama en gerçek görünen o.', 'nuri_yuzuk'],
    [N, 'Bir halıcının çırağı elinde bir tepsi çayla koşuyor. Bir turist kadın bir lambanın fiyatını soruyor; satıcı üç kere söylüyor, üç ayrı fiyat. Kapalıçarşı’da matematik de pazarlığa açık.'],
    [N, 'Zincirli Han çarşının bir köşesinde, kimsenin bakmadığı bir avlunun içinde. Avluda bir dut ağacı, altında kepengi paslı, kapalı bir çay ocağı var. Kepengin yanında, duvarın dibinde, aşağıya inen dar bir taş merdiven duruyor; basamakların ortası oyulmuş, kuyumcunun bodrumuna inen merdivenin ikizi. Merdivenin altında alçak, demir, kilidi yeni bir kapı ve üstünde tebeşirle çizilmiş silik, küçük bir lale.'],
    [N, 'Nuri Amca kapıya üç kez vuruyor: bir uzun, iki kısa. Kırk yıl önceki bir işaret.', 'nuri_yanina'],
    [N, 'Kapıya vuruyorsun, sonra işaret parmağındaki yüzüğü kapının küçük, demir parmaklıklı penceresine tutuyorsun.', 'nuri_yuzuk'],
    [N, 'Kapının arkasında ağır, sürünen ayak sesleri. Bir sürgü çekiliyor, bir zincir, ve kapı aralanıyor.'],
    [N, 'İçeride tonozlu tavanlı, taş duvarlı bir oda var: bir köşede bir taş çarkı ve yanında su kovası, bir masa, masanın üstünde bir lamba, bir lup ve bir sürü minik kâğıt zarf. Raflarda kavanozlar, kavanozlarda kırmızı, mavi, yeşil, sarı taşlar; gerçek mi cam mı, söyleyemiyorsun. Lambanın ışığında hepsi aynı güzel yalanı söylüyor.'],
    [N, 'Kapıyı açan adam çok yaşlı: kısa, ince, beli bükük, bembeyaz saçları bir şapkanın altından taşıyor. Önünde deri bir önlük var ve önlüğün üstündeki cam tozu ışıkta parlıyor. Gözleri küçük ve kırpış kırpış, ama sana bakınca kırpmayı bırakıyor.'],
    ['kirkor', 'Polis. Nuri polis getirmiş. Nuri, kırk yıl sonra bana polis getirdin. Ne güzel bir hediye.', 'nuri_yanina'],
    ['nuri', 'Polis değil Kirkor. Çaylak. Çaylak polis olmaz. Bir de ölü bir adama kimse polis getirmez, merak etme.', 'nuri_yanina'],
    [N, 'İki yaşlı adam uzun bir süre birbirine bakıyor. Sonra Kirkor Usta kollarını açıyor ve Nuri Amca bastonunu sana uzatıp o kollara giriyor. Kimse konuşmuyor.', 'nuri_yanina'],
    ['kirkor', 'Nuri’nin yüzüğü. Senin elinde. Nuri öldü mü? Ölmedi. Ölse bana haber gelirdi; ölüler birbirine haber verir.', 'nuri_yuzuk'],
    ['kirkor', 'Gel içeri. Çabuk. Merdivende kimse kalmaz.', 'nuri_yuzuk'],
    [N, 'Odanın ortasında küçük bir soba yanıyor, üstünde bir demlik. Kirkor Usta iki bardak dolduruyor; bardaklar ince belli, ama camları yeşil ve kendi elleriyle kesilmiş.'],
    ['kirkor', 'On yıl önce öldüm. Kendi elimle öldüm. Çok yanlış insanlara çok iyi cam kestim. Bir gün dedim yeter. Bir gazete ilanı, boş bir tabut, bir dost doktor. Bitti.'],
    ['kirkor', 'İki ay önce bir kadın kapımı buldu. Ölü bir adamın kapısını. Kimse bilmezken o biliyordu.'],
    [N, 'Kirkor Usta çayından bir yudum alıyor ve elleri titremiyor. Doksanına yakın bir adamın elleri titremiyor; bir taş kesicinin elleri.']],
    ipucu: 'Ölü bir adam iki şeyden korkar: yeniden ölmekten ve yeniden yaşamaktan. Onun çayını içersen yaşar, rozetini gösterirsen ölür.',
    choices: [
      { t: 'Yeşil bardağı al, taburede otur: “Anlatın usta. Acelemiz yok.”', to: 'i2b', set: 'kirkor_cay', guven: { cemil: +1 } },
      { t: 'Kimliğini masaya koy: “Yedi cam taş. İki ay önce. Kimin için kestiniz?”', to: 'i2b', set: 'kirkor_rozet', guven: { zeynep: +1 } }] },

  i2b: { set: 'mahzen', mood: 'gece', on: ['kirkor', 'nuri?nuri_yanina'], lines: [
    [N, 'Bardağı avucunda tutuyorsun; yeşil cam, içinde koyu çay. Işığa tutunca bardağın kenarında küçük, eğik bir kesik görüyorsun; bilerek. Ustalar öyle yapar. Kirkor Usta seni süzüp sobaya bir odun atıyor ve kendi taburesine oturuyor; ilk gece Hüsnü’nün sana tabure çektiği gibi. Bir anlatıcının en sevdiği şey, dinleyen biridir.', 'kirkor_cay'],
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
    [N, 'Kirkor elini dosyanın üstünden çekiyor ve dosyayı açıyorsun. İçinde Kirkor’un eğri büğrü el yazısıyla bir sipariş kâğıdı var: yedi taş, zümrüt yeşili, kurşunlu cam, ölçüler milim milim. Tarih iki ay önce, ödeme nakit; müşteri adının yerinde bir çizgi.', 'siparis_aldi'],
    [N, 'Altında yedi fotoğraf var: stüdyo ışığı, koyu yeşil kadife üstünde bir gerdanlık ve her fotoğrafın kenarında santim santim bir cetvel.', 'siparis_aldi'],
    [N, 'Eksperin bürosunda, ikinci gün, Leyla’nın masasında gördüğün fotoğrafların aynısı; ve dün gece yangından kurtardığın tek fotoğrafın kardeşleri.', 'dosya_kurtardi'],
    [N, 'Eksperin bürosunda, ikinci gün, Leyla’nın gösterdiği poliçe fotoğraflarıyla aynı ışık, aynı kadife, aynı açı.', '!dosya_kurtardi'],
    [N, 'Fotoğraflardan birini çeviriyorsun. Arkasında yuvarlak, net, yanmamış mor bir damga var: Aksoy Ekspertiz. Arşiv. Ellerin bir an duruyor. Kirkor’un sobası çıtırdıyor, bir yerlerde su damlıyor; damgaya bakıyorsun ve damga da sana bakıyor.', 'siparis_aldi'],
    [N, 'Her fotoğrafı tek tek çekiyorsun, sonra dosyayı delil poşetine koyup ağzını mühürlüyorsun. Kirkor Usta seni izliyor ve bir şey söylemiyor; yalnızca çayını tazeliyor.', 'siparis_aldi'],
    ['kirkor', 'Görmedim dedim, yüzünü. Ama bir şey gördüm. Bu odada çok kişi oturdu. Herkes çayımı içer. O içmedi.', 'kirkor_tarif'],
    ['kirkor', 'İçmedi ama bardağı tabağına koyarken bir şey yaptı. Kulbunu çevirdi. Saat üçe. Tam üçe. İki kere düzeltti, emin olmak için.', 'kirkor_tarif'],
    ['kirkor', 'Benim annem de öyle yapardı. Eski evlerin hanımları. Kulp saat üçte durursa misafire saygıdır derlerdi. Bunu artık kimse bilmez.', 'kirkor_tarif'],
    [N, 'Liman Kafe: Leyla oturuyor, kahvesi geliyor ve fincanı tabağına koyarken parmağıyla kenarı hizalıyor; kulp tam saat üçü gösteriyor. Bir alışkanlık; ve bir alışkanlık delil değildir, bir avukat buna güler. Ama Kirkor’un sesi bir avukatın gülüşünden daha ağır.', 'kirkor_tarif'],
    ['kirkor', 'Bir de şu. Gitmeden önce bir şey daha istedi. Sekizinci bir taş. Gerçek. Kendi getirdiği bir zümrüt. Bahçeli, güzel. Bir broşa takmamı istedi. Lale biçiminde.', 'kirkor_tarif'],
    ['kirkor', 'Taktım. Götürdü. O broşu bir daha görürsen sahibini bulursun.', 'kirkor_tarif'],
    [N, 'Nuri Amca bütün bu süre boyunca Kirkor’un çarkının yanında oturmuş, eliyle çarkın kenarını okşuyor; belki kırk yıl önce kendi çarkıydı.', 'nuri_yanina'],
    ['nuri', 'Kirkor. Bu kadının yaptığını gördün mü? Altı ev. Saniye’nin evi yedinciydi. Senin camların bir yalanın içinde.', 'nuri_yanina'],
    ['kirkor', 'Gördüm Nuri. Gazetede. Yangınları. Bu yüzden sana mektup yazdım. Ölü bir adamın tek yapabileceği şey bir mektup yazmak.', 'nuri_yanina'],
    [N, 'Kirkor Usta ayağa kalkıp önce raflardaki kavanozlara, sonra sana bakıyor.'],
    ['kirkor', 'Şimdi ben ne olacağım? O kadın bu kapıyı bir kere buldu. Bir daha bulur. Bu sefer ölü bir adamı gerçekten öldürmek kolay olur.'],
    [N, 'Sobanın üstündeki demlik fokurduyor, ama Kirkor Usta kalkıp ateşi kısmıyor; çay kaynayıp acılaşıyor. Bir taşçının asla yapmayacağı bir dikkatsizlik. Kirkor Usta’nın elleri ilk kez titriyor ve önlüğündeki cam tozu lambanın ışığında bir an parlıyor.']],
    ipucu: 'Bir karakol duvarları güvenlidir ama bir ölüyü herkese gösterir. Bir dostun evi ise ölüyü saklar ama yalnız bırakır.',
    choices: [
      { t: '“Sizi karakola götürüyorum usta. Tanık koruma. Bugün.”', to: 'i4', set: 'kirkor_koru', guven: { zeynep: +1 } },
      { t: '“Nuri Amca’nın evinde kalın. Yokuşta kimse kimsenin kapısını kırmaz artık.”', to: 'i4', set: 'kirkor_nuri', guven: { cemil: +1 } }] },

  i4: { set: 'mahzen', mood: 'gece', on: ['kirkor'], lines: [
    [N, 'Kirkor Usta başını sallayıp önlüğünü çıkarıyor ve sandalyenin arkasına asıyor; şapkasını düzeltiyor. On yıl sonra ilk kez bu kapıdan güpegündüz çıkacak.', 'kirkor_koru'],
    ['kirkor', 'Karakolda çay var mı? İyi çay? Yoksa ben demlerim. Ölüler iyi çay demler.', 'kirkor_koru'],
    [N, 'Zeynep’e mesaj atıyorsun; on dakika sonra cevap geliyor: “Arka avludan getir. Nöbetçiye ‘kayıp kişi’ de. Ölüyse kayıp sayılır.” Zeynep’in bürokrasi mizahı da gelişiyor.', 'kirkor_koru'],
    ['kirkor', 'Nuri’nin evi. Yokuşta. Saniye’nin aşuresini yediğim ev. Kırk yıl önce son kez.', 'kirkor_nuri'],
    ['kirkor', 'Ölü bir adam bir dostun evinde kalır. Bu güzel bir son olur, eğer son olacaksa.', 'kirkor_nuri'],
    [N, 'Hüsnü’ye mesaj atıyorsun ve cevap bir dakikada geliyor: “Bir misafir daha mı? Karım üç kişilik pilav yapıyor zaten. Getir.” Hüsnü’nün evinde pilav, hep bir kişi fazlasına göre yapılır.', 'kirkor_nuri'],
    [N, 'Kirkor Usta masanın üstündeki minik kâğıt zarfları bir kutuya dolduruyor; her birinin üstünde bir isim, bir tarih, on yıllık bir ölünün defteri. Kutuyu koltuğunun altına sıkıştırıyor.'],
    [N, 'Kapıyı kilitlemeden önce son bir kez odaya, raflara, çarka, sobaya bakıp lambayı söndürüyor. Karanlıkta kavanozların içindeki taşlar bir an daha parlıyor, sonra sönüyor; gerçek mi cam mı, artık hiç anlaşılmıyor.'],
    [N, 'Merdivenden yukarı çıkarken Kirkor Usta durup dut ağacına, kapalı çay ocağına, kepengin pasına bakıyor.'],
    ['kirkor', 'Burası açıkken Nuri hep geç kalırdı. Saniye beklerdi. Ben de ikisine çay koyardım.'],
    [N, 'Avludan çarşının kalabalığına çıkıyorsunuz ve kimse ölü bir adamın güpegündüz yürüdüğünü fark etmiyor; bir kuyumcu çırağı tepsiyle geçiyor, bir turist fotoğraf çekiyor.'],
    [N, 'Telefonun titriyor: Cemil Amir.'],
    ['cemil', 'Akşam dokuzda Rumelikavağı. Zeynep’in botu denizden gelecek. Biz karadan. Ben, sen, bir de bacağım. Ben arabada beklerim, telsiz açık.'],
    ['cemil', 'Bir şey daha. Müdür bugün iki kere seni sordu. İkincisinde gülümsedi. Hikmet gülümserse bir şey olacak demektir.']], next: 'i4b' },

  i4b: { set: 'kuzguncuk', bolum: 'Yokuş · 17.30', mood: 'safak', on: ['nuri', 'ilgaz', 'kirkor?kirkor_nuri'], lines: [
    [N, 'Akşamüstü ve yokuşun başı turuncu. Hüsnü’nün katlanır masası yine ceviz kapının önüne kurulmuş; masada bir tepsi pilav, bir kâse cacık, bir sepet simit.'],
    [N, 'Kirkor Usta masanın başında oturuyor; önünde Saniye’nin kenarları yanmış ama yüzleri sağlam düğün fotoğrafı var. Kirkor fotoğrafa lupla, bir taşa bakar gibi bakıyor.', 'kirkor_nuri'],
    ['kirkor', 'Saniye’nin bileziği. Bunu ben parlatmıştım düğünden bir gün önce. Nuri parasını vermedi. Hâlâ vermedi.', 'kirkor_nuri'],
    ['nuri', 'Verdim Kirkor. Aşure verdim. Kırk yıl önce. Aşure paradan kıymetlidir.', 'kirkor_nuri'],
    [N, 'İki yaşlı adam gülüyor. Hüsnü pilav koyuyor, Gani bir köşede ekmek bölüyor, Tarık sessizce bardaklara çay dolduruyor; yokuş bir sofra, sofra bir aile.', 'kirkor_nuri'],
    [N, 'Kirkor Usta karakolda; Zeynep ona arka odada bir yatak açtırmış ve nöbetçi memur ölü bir adamın demlediği çaydan içip “Böyle çay içmedim” demiş. Nuri Amca masada yalnız, Kirkor’u anlatıyor.', 'kirkor_koru'],
    ['nuri', 'Bir kere bir sultanın yüzüğüne cam taş kesti, saray bile anlamadı. Sonra pişman oldu, gidip söyledi. Hapse girdi, çıktı, yine kesti. Kirkor böyledir. Hep pişman, hep usta.', 'kirkor_koru'],
    [N, 'Ilgaz önlüksüz, elinde bir poşetle yokuşu çıkıyor: Cemil Amir’in kremi, senin için bir kutu yara bandı ve küçük, metal, yepyeni bir el feneri.'],
    ['ilgaz', 'Bu gece karanlık bir yere gideceksin. Telefonun ışığı yetmez. Pili yeni. Yedek pil de var, kutunun içinde.'],
    [N, 'Feneri avucuna bırakıyor; parmakları parmaklarına değiyor ve bu sefer hemen çekmiyor.'],
    [N, 'Dün gece eczanede yan yana iki taburede oturmuştunuz. Ilgaz bunu sofrada kimseye söylemiyor; Hüsnü ise herkese söylemiş.', 'ilgaz_nobet'],
    ['husnu', 'Bunlar dün gece sabaha kadar eczanede oturdu. Ben gördüm. Saniye Abla görse aşure yapardı, Nuri dedi.', 'ilgaz_nobet'],
    [N, 'Dün gece eczanenin önünde bir devriye arabası beklemişti ve Ilgaz sabaha kadar seni camın arkasından görmüştü. Bunu kimseye söylemiyor, ama bir simidi ikiye bölüp yarısını sana veriyor.', 'nota_zeynep'],
    [N, 'Ilgaz masanın ucuna, senin yanına oturuyor. Herkes konuşuyor, ikiniz susuyorsunuz; masanın altında dizi dizine değiyor ve bu sefer kimse kaza sanmıyor.'],
    ['ilgaz', 'Dün gece bana her şeyi anlattın. Ben de bütün gün o kadının kolonyasını düşündüm. Bir şişe aldım bugün. Kokladım. Midem bulandı.', 'leyla_anlatti'],
    ['ilgaz', 'Dün gece “bildiğim gün ilk sana” dedin. Bugün o gün mü? Söyleme. Yüzünden okuyacağım.', 'ilgaz_sustu'],
    [N, 'Güneş denize iniyor. Kedi kuyunun kapağından inip Ilgaz’ın ayağına sürünüyor; Ilgaz eğilip başını kaşıyor, kedi mırlıyor, sonra dönüp sana bakıyor.'],
    [N, 'Saat sekiz ve kalkıyorsun. Ilgaz da kalkıyor, sonra yeniden oturuyor, sonra yeniden kalkıyor; bir taburenin bu kadar kararsız kullanıldığı görülmemiştir.'],
    ['ilgaz', 'Bir reçete yazacağım sana. Kâğıtsız. Gece yarısından önce bir mesaj. Sabaha karşı bir mesaj. Arada istediğin kadar. Yan etkisi bilinmiyor.'],
    [N, 'Nuri Amca bastonunu kaldırıyor. “Koş {evlat}” diyor, ilk sabahki gibi; bu sefer gülümseyerek. “Ama dön.”']], next: 'i5' },

  i5: { set: 'sariyer_sahil', bolum: 'Rumelikavağı · İskele Arkası · 22.00', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Rumelikavağı: Boğaz’ın Karadeniz’e açıldığı son köy. Bir iskele ve hepsi kapalı birkaç balık lokantası; rüzgâr kuzeyden, tuzlu ve keskin esiyor.'],
    [N, 'İskelenin arkasında sahil yolundan yukarı kıvrılan dar bir sokağın üçüncü evi yanmış: iki katlı, ahşap, çatısının yarısı çökmüş, pencereleri kara delikler. Kapısının önünde Tuna Yapı’nın kuleli tabelası var; tabela yeni, ev ölü. Bahçe kapısının yanındaki yarı yanmış posta kutusunun üstündeki isim kazınmış, yerine bir çıkartma yapıştırılmış: Satıldı. Kutunun içinde bir kuş yuva yapmış; yuva boş.'],
    [N, 'Vedat’ın mavi defterindeki ikinci satır: Rumelikavağı, İskele Arkası, üç; yeşil noktalı. Bir zamanlar burada kim yaşıyordu, defter söylemiyor.'],
    [N, 'Evin arkası doğrudan kayalara, kayalar da denize iniyor; dipte küçük, çürük bir iskele var ve iskeleye bağlı hiçbir şey yok. Sermet, Vedat gece teknesine gidiyor, demişti.'],
    [N, 'Rıza Reis’in sesi kulağında: Vedat’ın teknesi gece buraya yanaşır. Ben bilmem.', 'tekneci_rozet'],
    [N, 'Cemil Amir’in minibüsü sokağın başında, ışıkları kapalı. Cemil Amir camı aralamış, telsizi kucağında; bacağına sabah Ilgaz’ın verdiği kremi sürmüş ve minibüsün içi nane kokuyor.'],
    [N, 'Karşı kıyıda Anadolu Kavağı’nın ışıkları var; arada siyah su ve üstünde yanıp sönen tek bir şamandıranın kırmızı ışığı. Karadeniz’den gelen bir şilep, ışıklarıyla bir apartman gibi ağır ağır geçiyor.'],
    [N, 'Cebindeki fenere dokunuyorsun; Ilgaz’ın feneri. Yedek pil kutunun içinde ve kapağına el yazısıyla iki kelime yazılmış: Gece yarısından önce.'],
    ['cemil', 'Zeynep’in botu on dakika uzakta. Akıntı varmış. Bu evde kimse yok gibi. Ama kimse yok gibi olan evlerde hep biri vardır.'],
    [N, 'Dört gün önce mendireğin üstünde Cemil Amir’i yerden kaldırmıştın. Bugün bastonuna dayanmış, minibüsün kapısını açık tutuyor; bir adım bile atamayacağını ikiniz de biliyorsunuz.', 'cemil_yardim'],
    [N, 'Evin içinden kuru, uzun, bir boğazı yırtan bir öksürük geliyor; sonra bir tahtanın gıcırtısı, sonra sessizlik. Sermet’in son telefonu kulağında: ölmedim. Söyle Cemil Abi’ye.'],
    ['cemil', 'Duydun mu? Duydum. Ama on dakika bekle. Zeynep gelsin. Bir kere bir bodruma yalnız indin. Bir kere bir mendireğe. Üçüncüsü uğursuzdur derler.']],
    ipucu: 'İçerideki adamın vakti on dakika mı? Bilmiyorsun. Ekibin vakti on dakika. Hangisini beklersen, öbürünün saatini kaybedersin.',
    choices: [
      { t: 'Feneri söndür, arka kapıdan sessizce içeri gir', to: 'i5b', set: 'iceri_sessiz', guven: { cemil: -1 } },
      { t: 'Minibüsün yanında bekle: “On dakika amirim. Sayıyorum.”', to: 'i5b', set: 'bekle_ekip', guven: { cemil: +1, zeynep: +1 } }] },

  i5b: { set: 'sariyer_sahil', mood: 'gece', on: ['sermet'], lines: [
    [N, 'Arka kapı yok, bir delik var. Yanmış tahtaların arasından içeri sızıyorsun; kül ayaklarının altında yumuşak ve nemli. Telefonunun ekranını avucunla kapatıp ışığını bir parmak açıyorsun.', 'iceri_sessiz'],
    [N, 'On dakika geçiyor; dokuz, sekiz. Telsizden Zeynep’in sesi geliyor: “İskeledeyim.” Evin karanlığından bir öksürük daha geliyor, bu sefer daha zayıf. Zeynep saçları ıslak, montu tuzlu, kayaların arasından çıkıp yanınıza geliyor ve başıyla evi gösteriyor. Cemil Amir arabada kalıyor; Zeynep önde, sen arkada içeri giriyorsunuz.', 'bekle_ekip'],
    [N, 'Fenerini yakıyorsun; Ilgaz’ın feneri, beyaz, keskin, temiz bir ışık. Kül, cam, yanmış perde ve kömürleşmiş tek bir çocuk ayakkabısı; bir zamanlar bu evde bir torun koşmuş. İçerisi bir zamanlar bir salonmuş: yanmış bir divan, bir sobanın iskeleti, duvarda kararmış bir ayna. Aynada senin yüzün değil, yalnızca bir gölge var.'],
    [N, 'Köşede, yarısı yanmamış bir yatağın üstünde bir adam yatıyor: elleri önden bir halatla bağlı, ayağında tek ayakkabı, takım elbisesi lime lime, gömleği kapkara. Sermet Karan. Jölesi yok, saçları yüzüne dökülmüş, sakalı uzamış, dudakları kuruyup çatlamış; yüzünün bir yanı morarmış.'],
    [N, 'Seni görünce gözlerini açıyor. Bir an tanımıyor, sonra tanıyor ve gülümsemeye çalışıyor; dudakları çatlıyor.'],
    ['sermet', 'Çaylak. Geldin. Çay getirdin mi?'],
    [N, 'Çantandaki termos: Hüsnü’nün, sabah çantana sokuşturduğu termos. Kapağını açıp Sermet’in dudaklarına tutuyorsun; Sermet içiyor, öksürüyor, yine içiyor.'],
    ['sermet', 'Hüsnü’nün çayı. Bilirim. Çocukken bana parasız verirdi. Kimseye söyleme.'],
    [N, 'Sermet bağlı elleriyle yatağın altını gösteriyor; yanmış döşemenin bir tahtası gevşek.'],
    ['sermet', 'Orada. Teneke bir kutu. Benim. Vedat bulamadı. Yıllardır yanımda taşırım. Kaçırdıkları gece cebimde kutunun anahtarı vardı, kutu arabanın bagajındaydı. Vedat bagajı boşalttı, kutuyu buraya getirdi, açamadı.'],
    ['sermet', 'Ben de yatağın altına sakladım. Üç gece. Bir tek onu yapabildim.'],
    [N, 'Uzakta, denizin üstünde fenersiz bir motor sesi yaklaşıyor. Sermet bunu söylerken gözleri doluyor: bir emlakçının, bir Kömür’ün, bir zalimin gözleri; şimdi yalnızca susamış, korkmuş bir adamın gözleri. Elleri bağlı, bacakları uyuşmuş, tek başına yürüyemez. Tahta gevşek ama altındaki kutu ağır; çekip çıkarmak bir dakika ister. İki işin vakti yok.']],
    ipucu: 'Bir adam yaşamak, bir kutu konuşmak için bekliyor. Motor sesi ikisinin birden beklemesine izin vermeyecek.',
    choices: [
      { t: 'Halatı kes, Sermet’i omzuna al', to: 'i6', set: 'sermet_once', guven: { cemil: +1 } },
      { t: 'Tahtayı kaldır, kutuyu çek', to: 'i6', set: 'mektup_once', guven: { zeynep: +1 } }] },

  i6: { set: 'sariyer_sahil', mood: 'gergin', on: ['sermet', 'vedat'], delil: 'mektuplar', lines: [
    [N, 'Çakınla halatı kesiyorsun; Sermet’in bilekleri morarmış, halatın izleri derin. Koluna giriyorsun; ağır, ama kalkıyor. Ayağa kalkınca ilk iş tahtayı ayağıyla itiyor ve tahta kalkıyor; teneke kutuyu sen değil, Sermet çekiyor, bütün gücüyle, sanki hayatı o kutudaymış gibi.', 'sermet_once'],
    [N, 'Tahtayı kaldırıyorsun ve kutu orada: yeşile boyanmış, köşeleri paslı, ağır, eski bir lokum kutusu. Çekip kucağına alıyorsun. Kapağında bir kilit var; Sermet bağlı elleriyle göğsündeki zinciri gösteriyor. Zincirin ucunda küçük bir anahtar sallanıyor; kaçıranlar onu bırakmış, bir kolye sanmışlar.', 'mektup_once'],
    [N, 'Kutuyu açıyorsun. İçinde kahverengi, adressiz, düzgünce, tarih sırasıyla dizilmiş zarflar var; elli, belki altmış zarf, en eskisinin kenarı sararmış. Birini açıyorsun: daktiloyla yazılmış imzasız bir kâğıt, altta mürekkeple çizilmiş küçük, yeşil bir nokta. “Kandilli, Kule Sokak, beş. Rehin formu Altın Köşe’den gelecektir. Sahibine çiçek götürülecektir. Ödeme her zamanki gibi.”'],
    [N, 'Ş harfleri satırdan bir saç teli yukarıda. Kâğıdı yüzüne yaklaştırmana gerek yok; kutu açıldığı anda bütün oda lavanta kokuyor. Yanık bir evin içinde bir çamaşır dolabı.'],
    [N, 'Bir zarf daha: “Sarıyer, Yalıboyu, on dört. Fikret Kuyumculuk. Eksper raporu ‘oturulamaz’ olarak düzenlenecektir. Sonra çiçek.” Eksper raporu düzenlenecektir; gelecek zamanla. Bir rapor yazılmadan önce ne yazacağı biliniyor. Bu cümleyi aklının bir köşesine, Melahat Teyze’nin dolabının kapağına iğneler gibi iğneliyorsun.'],
    [N, 'En eski zarfın tarihine bakıyorsun: altı yıl önce, bir ekim. Kerem’in Tuna Yapı’ya girdiği, Zeynep’in kapıyı çarptığı, Fenerkapı’da on iki ailenin evden çıkarıldığı yıl.'],
    [N, 'Bu tarihi düşünmek istemiyorsun; düşünüyorsun.', 'kerem_konus'],
    [N, 'Motor sesi kesiliyor. Kayaların dibindeki çürük iskeleye bir şey yanaşıyor, bir halat atılıyor ve ağır ayak sesleri kayalardan yukarı tırmanıyor.'],
    [N, 'Kapının yerindeki delikte iri, bereli bir silüet beliriyor; elinde bir bidon, bidonun ağzından keskin bir koku taşıyor: benzin. Bereli Vedat. Seni, kutuyu, Sermet’i görüyor.'],
    ['vedat', 'Polis. Yine sen. Benim beremi sen almıştın, değil mi?'],
    ['vedat', 'Hanımefendi bu evin yanmasını istedi. Mektuplarla birlikte. Sermet’le birlikte. Ben de yakacağım. Sen de buradasın. Kader.'],
    [N, 'Vedat bidonun kapağını açıyor; benzin kokusu lavanta kokusunu boğuyor. Bir adım içeri atıyor. Telefon cebinde, kayıt düğmesi bir dokunuş uzakta; Vedat’la aranda dört adım var, Sermet arkanda duvara yaslanmış.']],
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
    [N, 'Arkadan bir ses geliyor; Zeynep’in keskin, tek kelimelik sesi: “Vedat!” Zeynep kapının yerindeki delikte, silahı elinde. Vedat dönüyor ve çakmak elinden kayıyor; bir kıvılcım. Bir an hiçbir şey olmuyor.', 'bekle_ekip'],
    [N, 'Vedat çakmağı çakıyor. Bir an alevle göz göze geliyorsun; sonra alevi benzinin üstüne bırakıyor.', '!bekle_ekip'],
    [N, 'Sonra her şey oluyor. Alev yerden bir duvar gibi kalkıyor ve sıcak yüzüne bir tokat gibi çarpıyor; yanmış evin kalan tahtaları bir saniyede yeniden tutuşuyor. Duman tavana vurup aşağı iniyor; Sermet öksürerek duvara yaslanıp çöküyor, kutu kucağında.'],
    [N, 'Vedat kapının deliğinden dışarı, kayalara atılıyor; ayak sesleri iskeleye doğru iniyor. Motoru çalıştırmak için ipi bir, iki kez çekiyor ve motor öksürüyor.'],
    [N, 'Arkandaki pencere boşluğu kayalara açılıyor; oradan Sermet’i çıkarabilirsin. Önündeki kapı ise Vedat’a çıkıyor. İkisinin arasında alev var.'],
    [N, 'Sermet yere çökmüş, kutuyu iki koluyla sarmış, öksürüyor. Alev duvardaki kararmış aynaya varıyor ve ayna patlıyor; kırıklar odanın içine yağıyor. Telsizden Cemil Amir’in sesi geliyor: “Çaylak! Duman görüyorum! Çaylak!”']],
    ipucu: 'Alev seçmene izin vermiyor ama seçiyorsun. Arkanda bir adam, önünde bir tekne. Hangisini tutarsan, öbürünü denize bırakırsın.',
    choices: [
      { t: 'Sermet’i kucakla, pencere boşluğundan kayalara at', to: 'i7b', set: 'sermet_kurtar', guven: { cemil: +1, zeynep: +1 } },
      { t: 'Alevin içinden atla, Vedat’ın iskeledeki teknesine koş', to: 'i7b', set: 'vedat_yakala', guven: { cemil: -1 } }] },

  i7b: { set: 'sariyer_sahil', mood: 'yangin', on: ['sermet', 'cemil', 'vedat?vedat_yakala'], lines: [
    [N, 'Sermet’i koltuk altlarından tutuyorsun; kutu kucağında, bırakmıyor. İkinizi birden pencere boşluğuna sürüklüyorsun. Dışarıda kayalar ıslak, kaygan ve karanlık; bir dizin taşa, bir avucun yosuna çarpıyor, Sermet’in ağırlığı omzunda. Arkanızda ev bir fener gibi yanıyor.', 'sermet_kurtar'],
    [N, 'Kayalarda bir yere oturuyorsunuz. Sermet öksürüyor, öksürüyor, sonra nefes alıyor ve kutuyu sana uzatıyor. “Al” diyor. “Al şunu. Üç gündür sarılıyorum.” Denizde Vedat’ın teknesi fenersiz uzaklaşıyor; ama bu sefer yalnız değil. Arkasında Zeynep’in arkadaşının botunun mavi ışığı yanıp sönüyor; kovalıyor.', 'sermet_kurtar'],
    [N, 'Alevin üstünden atlıyorsun; paçan tutuşuyor, elinle söndürüyorsun. Kayalardan aşağı, iskeleye iniyorsun; Vedat motorun ipini üçüncü kez çekiyor. İskelenin tahtası çürük, ayağın bir boşluğa giriyor, çıkarıyorsun. Teknenin küpeştesine atılıp Vedat’ın montuna yapışıyorsun ve ikiniz birden teknenin dibine düşüyorsunuz.', 'vedat_yakala'],
    [N, 'Vedat iri ama yorgun; mendirekteki gibi dalamıyor, burada su sığ ve kayalık. Bileğine kelepçeyi takarken bir şey söylemiyor; yalnızca evin alevlerine bakıyor.', 'vedat_yakala'],
    ['vedat', 'Sermet içerideydi. Kutuyla. Seçtin, değil mi? Ben de seçerdim. Hanımefendi’nin adamı olmak böyle bir şey.', 'vedat_yakala'],
    [N, 'Arkanda bir ses, çığlık değil: Zeynep’in sesi, alevin içinden. Sonra Cemil Amir’in sesi; bastonsuz, koşan bir adamın sesi. Dönüp bakıyorsun; pencere boşluğundan iki gölge kayalara iniyor. Zeynep Sermet’i sürüklüyor, Cemil Amir kutuyu kucaklamış; bir bacağı topal, öbürü inatçı.', 'vedat_yakala'],
    [N, 'İtfaiye yirmi dakika sonra geliyor ve ev bir saatte kül oluyor. Tuna Yapı’nın tabelası kapının önünde dimdik, boyası eriyerek duruyor; gülen aile kararmış. Sirenler sahil yolundan yukarı kıvrılıyor, komşu evlerin ışıkları yanıyor, pencerelerde pijamalı yüzler beliriyor. Bir kadın balkondan bağırıyor: “Yine mi? Bu sokakta kaçıncı?” Kimse cevap vermiyor.'],
    [N, 'Ambulans Sermet’i alıyor. Sermet kutuyu bırakmak istemiyor; bir sağlık görevlisi kutuyu kucağına koyup sedyeyi öyle itiyor.'],
    [N, 'Vedat bir deniz polisi botunun güvertesinde, kelepçeli ve ıslak. Zeynep’in arkadaşı kayaların dibine yanaşıp başparmağını kaldırıyor; kaçamamış.', 'sermet_kurtar'],
    [N, 'Vedat iskelede, kelepçeli, başı önünde. Zeynep yanına çömelmiş bir şey soruyor; Vedat cevap vermiyor, yalnızca denize, kendi teknesine bakıyor.', 'vedat_yakala'],
    [N, 'Ilgaz’ın verdiği fener cebinde; yangının ışığında hiç ihtiyacın olmadı. Şimdi karanlık kayaların üstünde onu yakıp Cemil Amir’in yüzüne tutuyorsun. Cemil Amir kayaların üstünde oturmuş, bacağını tutuyor ve gülüyor; bıyığı is içinde.'],
    ['cemil', 'Topal bir amir alevin içinden bir kutu çıkardı. Bunu da karakolda anlatsınlar bakalım. Tekir hikâyesinden iyidir.']], next: 'i8' },

  i8: { set: 'hastane', bolum: 'Hastane · 04.00', on: ['sermet', 'zeynep'], lines: [
    [N, 'Ambulansın arkasında Sermet’in yanında oturdun. Sermet yol boyunca kutuyu bırakmadı; bir kez gözlerini açıp “Hüsnü’nün çayı” dedi, sonra yeniden kapattı.'],
    [N, 'Hastane. Gece dörtte her hastane aynıdır: uzun koridorlar, yarı kapalı kapılar, bir yerden makinelerin bip sesleri, bir yerden birinin uykusunda konuşması. Sermet’in odası acil servisin arkasında perdeli bir bölme: bir serum, bir oksijen maskesi, bir monitör. Kutu yatağın ayak ucunda, bir sandalyenin üstünde duruyor.'],
    [N, 'Ilgaz gece nöbetini bırakıp gelmiş, önlüğüyle koridorun başında duruyor ve elindeki yanık kremini Cemil Amir’in bacağına sürüyor; Cemil Amir homurdanıyor, ama bırakıyor. Seni görünce yanına geliyor, elini alıp avucundaki yosun çiziklerine, parmaklarındaki kızarıklığa bakıyor. Bir şey söylemiyor; krem sürüyor.'],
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
    [N, 'Koridorun ucunda asansörün kapısı açılıyor ve iki adam çıkıyor: biri ütülü takım elbiseli ve mendilli, öbürü lacivert, kaşlarının arasında o çizgi. Müdür Hikmet ve Avukat Kerem.'],
    ['mudur', 'Komiserim. Çaylak. Gece yarısı izinsiz bir operasyon. Resmî kaydı olmayan bir deniz botu. Bir kundaklama. Bir rehine. Müthiş bir gece.'],
    ['kerem', 'Müvekkilim Sermet Karan’ı temsil ediyorum. Sağlık durumu nedeniyle ifade veremez. Ayrıca odada bulunan kutu müvekkilimin özel eşyasıdır.'],
    [N, 'Zeynep Kerem’e bakıyor, Kerem Zeynep’e bakmıyor; yüzünü çevirdiği için kaşlarının arasındaki çizgiyi bu sefer göremiyorsun. Müdür mendilini cebinden çıkarıyor ama alnına götürmüyor; elinde tutuyor, gözü kutuda. Kerem’in gözü yerde. Ilgaz bir adım geri çekilip koridorun duvarına yaslanıyor ve ellerini önlüğünün cebine sokuyor. Zeynep kutunun bir yanında, sen öbür yanındasın.'],
    ['mudur', 'Kutuyu ver çaylak. Usulüne uygun, emanete. Ben imzalarım.']],
    ipucu: 'Kutu üç el arasında. Birinin eli usulü tutuyor, birinin eli seni, birinin eli hiçbir şeyi tutmuyor gibi. Kime verirsen, kutu onun sesiyle konuşur.',
    choices: [
      { t: 'Kutuyu Zeynep’in kucağına bırak: “Delil komiserin. Tutanakla.”', to: 'i8b', set: 'mektup_zeynep', guven: { zeynep: +1 } },
      { t: 'Kutuyu Ilgaz’a uzat: “Eczanenin kasasına. Sabaha kadar.”', to: 'i8b', set: 'mektup_ilgaz', guven: { ilgaz: +1 } },
      { t: 'Kutuyu müdüre ver: “Usulüne uygun müdürüm.” Önce telefonla son bir fotoğraf çek.', to: 'i8b', set: 'mektup_mudur', guven: { cemil: -1 } }] },

  i8b: { set: 'hastane', on: ['mudur', 'zeynep', 'kerem', 'leyla'], son: true, lines: [
    [N, 'Kutuyu Zeynep’in kucağına bırakıyorsun. Zeynep tutanağı orada, ayakta, Sermet’in yatağının ayak ucunda yazıyor. Müdür bir şey söyleyecek gibi oluyor; Zeynep kalemi kâğıttan kaldırmadan konuşuyor.', 'mektup_zeynep'],
    ['zeynep', 'Kutu benim zimmetimde müdürüm. Yarın savcıda. İmzalamak isterseniz burası.', 'mektup_zeynep'],
    [N, 'Kutuyu Ilgaz’a uzatıyorsun. Ilgaz bir an duruyor, sonra kutuyu önlüğünün içine, göğsüne bastırıp koridordan yürüyüp gidiyor. Kimse durdurmuyor; gece dörtte bir eczacıyı kimse durdurmaz.', 'mektup_ilgaz'],
    ['mudur', 'O kim? O kutuyu nereye götürüyor?', 'mektup_ilgaz'],
    ['cemil', 'Eczacı Hikmet. İlaç götürüyor. Gece dört. Hastane. Ne olacak?', 'mektup_ilgaz'],
    [N, 'Kutunun açık kapağından son bir fotoğraf çekiyorsun: elli dört zarfın sırtı, tarih tarih. Sonra kutuyu müdürün eline veriyorsun. Müdür kutuyu Kerem’e uzatıyor; Kerem bir an duruyor, sonra alıyor. Zeynep’in yüzü kapanıyor. Önce ağabeyinin elindeki kutuya, sonra sana bakıyor ve bir şey söylemiyor; söylemiyor olması her şeyi söylüyor.', 'mektup_mudur'],
    [N, 'Müdür gece dörtte, hastanenin serinliğinde mendilini çıkarıp alnını siliyor, sonra sana dönüyor.'],
    ['mudur', 'Çaylak. Bu andan itibaren görevden uzaklaştırıldın. Soruşturma bitene kadar. Kimlik, silah. Masaya.'],
    [N, 'Kimliğini çıkarıyorsun, ikinci kez; bodrum gecesinden sonra Zeynep’in bakmadan cebine koyduğu kimlik. Fotoğrafında hâlâ gülüyorsun. Kimliği uzatırken elin titremiyor ve bunu fark ediyorsun; ilk sefer, bodrumda, elin titremişti. Bu sefer elinde Hüsnü’nün termosunun sıcaklığı, Ilgaz’ın kreminin kokusu ve kayaların tuzu var. Müdür kimliği alıp cebine koyuyor; sana değil, kimliğe bakıp gülümsüyor. Cemil Amir’in dediği gibi: Hikmet gülümserse bir şey olacak demektir.'],
    [N, 'Zeynep bir adım öne çıkıyor ve müdür elini kaldırıyor.'],
    ['mudur', 'Siz de komiserim. Yarın sabah dokuzda odamda. Dilekçenizi getirin. Çekmecede duran dilekçenizi.'],
    [N, 'Zeynep olduğu yerde kalıyor. Kerem kardeşine bakıyor ve ilk kez, çok kısa, kaşlarının arasındaki çizgi yüzünü ikiye bölecek kadar derinleşiyor. Zeynep’in önünden geçerken Zeynep bir an elini omzuna koyuyor; bir saniye, hiçbir şey söylemeden. İlk gece Cemil Amir’in yaptığı gibi: ne teselli ne azar, yalnızca orada.'],
    [N, 'Koridordan çıkıyorsun. Ilgaz bir yerde, belki; Cemil Amir bir sandalyede, bacağı uzatılmış, gözleri kapalı, uyumuyor. Koridorun penceresinden dışarı bakıyorsun: gökyüzü hâlâ siyah, ama denizin üstünde ince, gri bir çizgi var. Sabah geliyor; rozetsiz bir sabah.'],
    [N, 'Telefonunda Ilgaz’dan bir mesaj var: “Kutu kasada. Kasanın şifresi babaannemin doğum günü. Kimse bilmez. Sen de bilmiyorsun. Gece yarısından önce mesaj atmadın. Not ettim.”', 'mektup_ilgaz'],
    [N, 'Telefonunda Ilgaz’dan bir mesaj var: “Aşağıdayım. Kantinin önünde. Gece yarısından önce mesaj atmadın. Not ettim. Gel.”', '!mektup_ilgaz'],
    [N, 'Asansörün düğmesine basıyorsun ve kapı açılıyor; içeride biri var. Lacivert bir hırka, topuz, gözlük; sağ eli sargılı, sargının içinden temiz, pembe parmak uçları görünüyor, sol elinde bir demet beyaz lilyum. Leyla Aksoy; hastanenin dördüncü katından taburcu olmuş, gece dörtte bir hastayı ziyarete üçüncü kata inmiş.'],
    [N, 'Asansörün içi lavanta kokuyor. Kapı kapanıyor ve ikiniz yalnızsınız; aynalı duvarda iki yüz yan yana, biri is içinde, biri pudralı. Asansör aşağı inmeye başlıyor ve ekranda katlar birer birer değişiyor: üç, iki. Leyla sırtı panele dönük, düğmelerin önünde duruyor.'],
    ['leyla', 'Çaylak. Geçmiş olsun. Duydum. Kimliğini almışlar. Benim de büroyu yaktılar. Biliyorsun.'],
    ['leyla', 'İnsan bir gün her şeyini kaybeder. Sonra bakar ki elinde yine bir şey kalmış. Bir alışkanlık. Bir koku. Bir dost.'],
    [N, 'Leyla lilyum demetini burnuna götürüp sana uzatıyor. Almıyorsun. Leyla gülümsüyor; o geniş, rahat, hiç bozulmayan gülümseme.'],
    [N, 'Hırkasının yakasında küçük, altın, lale biçiminde bir broş var; ortasında yeşil bir taş. Asansörün floresanında taşın içinde bir şey kıpırdıyor: çizgiler, sisler, küçük otlar. Bir bahçe.'],
    [N, 'Kirkor’un sesi bodrumdan, sobanın çıtırtısının arasından geliyor: o broşu bir daha görürsen sahibini bulursun.', 'kirkor_tarif'],
    [N, 'Broşun lalesi Nuri Amca’nın ceviz kutusunun kapağındaki sedef laleye, Zincirli Han’ın kapısındaki tebeşir laleye benziyor; eski çarşının bir işareti.', 'siparis_aldi'],
    [N, 'Asansör zemin kata varıyor ve kapı açılıyor. Leyla dışarı çıkmıyor, sen çıkıyorsun. Kapı arkandan kapanırken Leyla’nın yumuşak, kibar, eski İstanbul ağzıyla sesi bir kez daha geliyor.'],
    ['leyla', 'İyi geceler çaylak. Kalemini düz tut.']],
    gelecek: 'Gelecek bölümde: Rozetsiz, silahsız bir çaylak. İstifa eden bir komiser. Topal bir amir. Bir eczanenin arka odasında, vardiya dışı bir ekip kuruluyor. Arşivde ise yirmi yıllık bir depo yangını seni bekliyor.' }
} };
