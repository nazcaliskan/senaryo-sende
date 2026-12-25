import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Üçüncü Basamağa Basma · Bölüm 10 (final): "On Dört Kasım"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// 14 Kasım: telin üst ucu, Nermin güneşte ya da gölgede, levha (beklemek ya da zorlamak), akşam altı, saat dokuzda noter,
// Tayfun ve Orhan; suçlama, Tayfun'un zarfı, gece yarısı son yirmi bir vuruş, kapı sahneleri, 15 Kasım şafağı.
// Mekânlar: yali, bahce, mahzen, iskele, kuzguncuk_oda.
// Büyük kararlar: k10_levha_bekle / k10_levha_zorla (j2), k10_suc_orhan / k10_suc_kerem / k10_suc_salih / k10_suc_yok (j4),
//   k10_teklif_ret / k10_teklif_kabul / k10_teklif_feride (j5), k10_son_* (j8, yalnızca açılmış sonlar).
// Senet: k10_levha_bekle ve (iz>=3 ya da feride>=4 ya da salih>=4 ya da nermin>=4 ya da k9_nermin_el) ise levha kayar (j2ok);
//   olmazsa feride>=3 ise ikinci deneme. Doğru suçlama: k10_suc_orhan ve sir>=4.
// Kapılar bu bölümün sahnelerinde gizli sayaçlarla açılır (yol testi son bölümde durumları yalnızca ölçerlerle ayırır):
//   kapi_kayik (k8_kayik_hazir ya da salih>=4 ise j7ak'da halatı tutarsan), kapi_kuzen (feride>=3 ve kuzen>=1: k3_sir_feride,
//   k5_feride_soyle, k5_feride_nermin, k8_vekil_feride; j7bk), kapi_deniz (kerem>=4; j7ck; Kerem'e soğuk durduysan -2),
//   kapi_misafir (saklama>=1: k3_sir_tut, k7_polis_gitme, k8_vekil_gizli; j7dk), kapi_basamak (basamak>=1: k1_basamak_bas,
//   k1_soz_alay; j7ek), kapi_vapur (j5'te zarfı aldın). senet (j2ok), dogru (j4ok: k10_suc_orhan ve sir>=4).
// Son seçim (j8): senet+doğru suçlama: e_gunisigi · senet, suçlama yok: e_misafir · senet yok, doğru suçlama: e_vapur ·
//   ikisi de yok: e_beton · ayrıca her durumda açılmış kapılar: e_kayikhane, e_kuzenler, e_deniz, e_misafir, e_basamak, e_vapur.

const SON_SATIR = [
  [N, 'Şafak. On beş kasım. Boğaz’ın üstünde gri bir ışık, martılar bile uyanmamış.'],
  [N, 'İki hafta önce bu kapıdan bir haftalık bir iş için girmiştin. Şimdi bu evin bütün kapılarının nereye açıldığını biliyorsun.'],
  [N, 'Buraya kadar verdiğin her karar bu sabah bir kapıyı açtı ya da kapattı.']];

const sonSec = (ana) => [
  ana,
  { t: 'Salih’le kayıkhaneye in. Halatı çöz.', to: 'ep_kayikhane', if: 'kapi_kayik>=1', set: 'k10_son_kayikhane',
    buyuk: 'Şafakta Salih’in kayığının halatını çözdün.' },
  { t: 'Feride’nin kapısını çal. Kahve onda.', to: 'ep_kuzenler', if: 'kapi_kuzen>=1', set: 'k10_son_kuzenler',
    buyuk: 'Şafakta iki kuzenin yanında kaldın.' },
  { t: 'Yokuşta bekleyen Kerem’in arabasına bin.', to: 'ep_deniz', if: 'kapi_deniz>=1', set: 'k10_son_deniz',
    buyuk: 'Şafakta Kerem’le denizi görmeye gittin.' },
  { t: 'Tepsiyi al, mahzene in. Üçüncüyü atla.', to: 'ep_misafir', if: 'kapi_misafir>=1', set: 'k10_son_misafir',
    buyuk: 'Şafakta tepsiyi Nermin’e sen indirdin.' },
  { t: 'Üçüncü basamağa bütün ağırlığınla bas.', to: 'ep_basamak', if: 'kapi_basamak>=1', set: 'k10_son_basamak',
    buyuk: 'Şafakta üçüncü basamağa bastın.' },
  { t: 'Anahtarları Salih’e bırak, ilk vapura yürü.', to: 'ep_vapur', if: 'kapi_vapur>=1', set: 'k10_son_vapur',
    buyuk: 'Şafakta anahtarları bırakıp ilk vapura bindin.' }];

export const bolum10 = { start: 'g10soguk',
  onceki: [
    ['Fırtınada Orhan’ı denizden çektin. Tayfun’un adını verdi.', 'k9_orhan_kurtar'],
    ['Fırtınada Orhan’ın çantasını aldın: Leman’ın fotoğrafları içindeydi.', 'k9_orhan_canta'],
    ['Fırtınada sahil güvenliği aradın. TERAS kayda geçti.', 'k9_orhan_sahil'],
    ['Nermin otuz yıl sonra elini tutarak üçüncü basamağa bastı.', 'k9_nermin_el'],
    ['Nermin’i kucağında üçüncü basamağın üstünden taşıdın.', 'k9_nermin_tasi'],
    ['Nermin’i fırtınada dehlizden çıkardın.', 'k9_nermin_dehliz'],
    ['Piyanonun üstünde bir kart: noter bu gece dokuzda yalıda.']],
  gorevler: [
    { id: 'g10_kasim', ad: 'On dört kasım', alt: 'Akşam altıya kadar senet, dokuzda noter, gece yarısı son vuruş. Bu evin kızları için son gün.',
      adimlar: [{ id: 'tel', ad: 'Telin üst ucunu bağla' }, { id: 'levha', ad: 'Levhayı aç' }, { id: 'delil', ad: 'Delilleri hazırla' },
        { id: 'suc', ad: 'Doğru kişiyi göster' }, { id: 'zarf', ad: 'Tayfun’un zarfına cevap ver' }], gerek: 3,
      odul: { not: 'Son gün tamam · bu evin kapıları artık senin kararlarınla açılıyor.' } }],
  nodes: {
  g10soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
    [N, 'On dört kasım gecesi, saat dokuz. Salonda bir noter, bir mimar ve bir mirasçı var.'],
    [N, 'Piyanonun kapağı açık. Mahzen kapısı açık. Herkes birini bekliyor.'],
    [N, 'Ama önce sabahı yaşaman lazım.']],
    next: 'j0' },

  j0: { set: 'yali', mood: 'safak', bolum: 'Bölüm 10 · On Dört Kasım', on: ['nermin', 'feride', 'kerem'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Hazırız.', y: 1, cevap: 'Hazır mıyız? İyi.' }, { t: '(teli tut)', y: 0 }, { t: 'Ya olmazsa?', y: -1, cevap: 'Olmazsa da bir sabah olur.' }] }],
    lines: [
    [N, 'Sabah yedi. Nermin bu sabah merdiveni çıkarken üçüncüye bastı. Zil çaldı; kimse korkmadı.', 'k9_nermin_el'],
    [N, 'Sabah yedi. Nermin merdivenin başında, üçüncü basamağın önünde duruyor; yine atlıyor ama bu kez gülümseyerek.', '!k9_nermin_el'],
    ['nermin', 'Teli aşağıdan ben çekeceğim. Yukarıda biri öbür ucu tutacak. Sevim ablanın düğümüyle bağlayacak.'],
    [N, 'Telin üst ucu piyanonun içinde, çekicin dibinde bekliyor. Feride ve Kerem piyanonun iki yanında.'],
    ['feride', 'Ben bağlarım. Annemin düğümü.'],
    ['kerem', 'Ben de bağlarım. Halıcı düğümü bilmiyorum ama ışık tutarım. Yani, öğrenirim.']],
    ipucu: 'Telin üst ucunu kim tutarsa, levha açıldığında ilk o görecek.',
    choices: [
      { t: 'Feride bağlasın.', to: 'j0b', set: 'ust_feride', adim: 'g10_kasim.tel', guven: { feride: +1 } },
      { t: 'Kerem bağlasın, sen ışık tut.', to: 'j0b', set: 'ust_kerem', adim: 'g10_kasim.tel', guven: { kerem: +1 } },
      { t: 'Sen bağla. Nermin’in düğümünü öğrenmiştin.', to: 'j0b', set: 'ust_sen', adim: 'g10_kasim.tel', guven: { nermin: +1 } }] },

  j0b: { set: 'yali', mood: 'safak', on: ['feride', 'kerem', 'salih'], lines: [
    [N, 'Feride düğümü iki saniyede atıyor. Annesinin parmakları gibi.', 'ust_feride'],
    [N, 'Kerem’in elleri titriyor. Feneri tutuyorsun; düğüm üçüncü denemede oluyor. Kerem kendine şaşırıyor.', 'ust_kerem'],
    [N, 'Telin iki ucunu yan yana getiriyorsun. Dola, geçir, ters yönden dola, çek. Düğüm oturuyor.', 'ust_sen'],
    [N, 'Salih kapı eşiğinde, elinde tepsi. Bu sabah tepsi dolu değil; üstünde yalnızca bir bardak çay var.'],
    ['salih', 'Kayık hazır. Gerekirse.', 'k8_kayik_hazir'],
    ['salih', 'Kayık bağlı. Kalıyoruz.', 'k8_kayik_yok'],
    [N, 'Taşıyıcılar öğlen gelecek. Piyano gidecek.', '!k7_kerem_ajan'],
    [N, 'Taşıyıcılar akşam gelecek. Kerem’in Tayfun’a yazdığı yanlış saat işe yaradı.', 'k7_kerem_ajan']],
    next: 'j1' },

  j1: { set: 'bahce', mood: 'safak', on: ['nermin', 'feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Çok güzel.', y: 1, cevap: 'Güzel. Bunu da unutmuşum.' }, { t: '(goncaya bak)', y: 0 }, { t: 'Üşüyeceksin.', y: -1, cevap: 'Otuz yıl üşüdüm. Bir sabah daha.' }] }],
    lines: [
    [N, 'Saat dokuz. Güneş bahçe duvarını aşıyor, gül ağacının dibine kadar iniyor.'],
    ['nermin', 'Gonca açmış. Kasımda.'],
    [N, 'Nermin kayıkhanenin gölgesinde duruyor. Güneşle arasında iki adım var.'],
    ['feride', 'Bir dakika. Bir dakika çık. Annem de çıkmıştı, bir kere.']],
    ipucu: 'Nermin’i güneşe çağırmak ona cesaret de olur, yük de.',
    choices: [
      { t: '“Bir dakika. Ben de seninle.”', to: 'j1b', set: 'sabah_gunes', guven: { nermin: +1 } },
      { t: '“Gölgede kal. Bugün uzun.”', to: 'j1b', set: 'golgede_kal', guven: { salih: +1 } },
      { t: 'Feride’nin elini tut, onu Nermin’e götür.', to: 'j1b', set: 'kuzenler_gul', guven: { feride: +1, nermin: +1 } }] },

  j1b: { set: 'bahce', mood: 'safak', on: ['nermin', 'feride'], lines: [
    [N, 'Nermin iki adım atıyor. Güneş yüzüne vuruyor; gözlerini kapatıyor, açmıyor. Bir dakika böyle duruyor.', 'sabah_gunes'],
    ['nermin', 'Sıcak. Unutmuşum.', 'sabah_gunes'],
    [N, 'Nermin gölgede kalıyor. Ama elini uzatıp parmak uçlarını güneşe koyuyor; avucu ışıkla doluyor.', 'golgede_kal'],
    [N, 'Feride’yi Nermin’in yanına götürüyorsun. Kuzenler gül ağacının iki yanında duruyor; biri güneşte, biri gölgede.', 'kuzenler_gul'],
    ['feride', 'Annem burada dururdu. Ben pencereden görürdüm. Şimdi anlıyorum.', 'kuzenler_gul'],
    [N, 'Öğlene dört saat var.']],
    next: 'j2' },

  j2: { set: 'yali', mood: 'gergin', bolum: 'Öğle', on: ['feride', 'kerem'], soru: 'Levhayı nasıl açacaksın?', lines: [
    [N, 'Kapıda bir kamyon duruyor. İki taşıyıcı battaniyelerle iniyor.', '!k7_kerem_ajan'],
    [N, 'Saat dört. Kerem’in yalanı öğlenden beri taşıyıcıları oyalıyor ama yokuşta kamyonun motoru çalışıyor.', 'k7_kerem_ajan'],
    [N, 'Nermin aşağıda, tezgâhın başında. Sözleştiniz: yirmi bir vuruş, sonra tel. Yukarıda Feride şarkıyı çalacak; son nota sessiz tuş.'],
    ['kerem', 'Taşıyıcılar kapıda. On dakika istiyorlar, sonra piyanoyu sarıp götürecekler.'],
    [N, 'Levhanın kenarı parmaklarının altında. Bir tornavidayla zorlarsan belki açılır. Belki de kırılır.']],
    ipucu: 'Bu kâğıdı aşağıdaki kız açmalı. Ama kapıda bir kamyon var.',
    choices: [
      { t: 'Bekle. Nermin’in vuruşlarını, Feride’nin şarkısını bekle.', to: 'j2r', set: 'k10_levha_bekle', adim: 'g10_kasim.levha',
        buyuk: 'Levhayı zorlamadın. Aşağıdaki kızın açmasını bekledin.' },
      { t: 'Tornavidayı al, levhayı yukarıdan zorla.', to: 'j2z', set: 'k10_levha_zorla', guven: { nermin: -1, zorla: +1 },
        buyuk: 'Kamyon kapıdayken levhayı yukarıdan zorladın.' }] },

  j2r: { set: 'yali', mood: 'gergin', on: ['feride', 'kerem'], lines: [
    [N, 'Feride çalmaya başlıyor. Aşağıdan vuruşlar geliyor: bir, iki, üç... aynı aralıkla, sabırla.'],
    [N, 'Taşıyıcılar kapıda duruyor. Kerem önlerine geçip kollarını açıyor. “Bir şarkı” diyor. “Bir şarkı bekleyin.”']],
    route: [['iz>=3', 'j2ok'], ['feride>=4', 'j2ok'], ['salih>=4', 'j2ok'], ['nermin>=4', 'j2ok'], ['k9_nermin_el', 'j2ok'], ['', 'j2yok']] },

  j2yok: { set: 'yali', mood: 'gergin', on: ['feride', 'kerem'], lines: [
    [N, 'Yirmi birinci vuruş. Feride’nin parmağı sessiz tuşa iniyor. Tel geriliyor, çekiç kalkıyor ama levha kıpırdamıyor.'],
    [N, 'Aşağıdan Nermin’in sesi geliyor: “Çektim. Çekiyorum.” Yay bir yerde takılmış.'],
    ['feride', 'Bir daha. Baştan çalarım. Annem hiçbir şarkıyı bir kerede çalmazdı.']],
    ipucu: 'Bir kere daha denemek için hem zaman hem güven lazım.',
    choices: [
      { t: '“Bir daha, Feride. Baştan.”', to: 'j2ok', if: 'feride>=3', set: 'ikinci_deneme' },
      { t: 'Taşıyıcılara yol ver. Piyano gitmeden levhayı kurtaramazsın.', to: 'j3', set: 'senet_yok' }] },

  j2ok: { set: 'yali', mood: 'gergin', on: ['feride', 'kerem'], delil: 'senet', lines: [
    [N, 'Feride şarkıyı baştan çalıyor. Bu kez yavaş. Aşağıda vuruşlar da yavaşlıyor; iki kız aynı aralıkta.', 'ikinci_deneme'],
    [N, 'Yirmi birinci vuruş. Feride’nin parmağı sessiz tuşa iniyor. Ses yok. Ama piyanonun içinde bir yay çıt diye geriliyor.'],
    [N, 'Pirinç levha kendiliğinden yana kayıyor. Altındaki yuvada katlanmış, sararmış bir kâğıt duruyor.'],
    [N, 'Saadet Hanım’ın el yazısı: “Bu ev kızlarındır. 1951.” Arkasında başka bir el, Leman’ın eli: “Bu kâğıdı bulan kız: basamağa bas. Geldiğini söyle. L.”'],
    ['kerem', 'Taşıyıcılar gitsin. Gitsinler. Piyano kalıyor.']],
    ipucu: 'Bu kâğıdı kimin eline koyarsan, bu ev onun sesini duyacak.',
    choices: [
      { t: 'Kâğıdı Zeynep’e götür. Mahkemeye.', to: 'j3', set: 'senet_bulundu', guven: { iz: +1, senet: +1 } },
      { t: 'Kâğıdı aşağı, Nermin’in eline götür.', to: 'j3', set: 'senet_bulundu', guven: { nermin: +1, senet: +1 } },
      { t: 'Kâğıdı Feride’ye ver. Annesinin yazısı arkasında.', to: 'j3', set: 'senet_bulundu', guven: { feride: +1, senet: +1 } }] },

  j2z: { set: 'yali', mood: 'gergin', on: ['feride', 'kerem'], lines: [
    [N, 'Tornavidayı levhanın kenarına sokup bastırıyorsun. Bir şey çıt diye kırılıyor; içeride, yayın olduğu yerde.'],
    [N, 'Levha bir milim kayıyor ve duruyor. Bir daha kıpırdamıyor. Aşağıdan Nermin’in sesi: “Çekemiyorum. Bir şey koptu.”'],
    ['feride', 'Annemin düzeneği. Elli beş yıl bekledi.'],
    [N, 'Taşıyıcılar piyanoyu battaniyeye sarıyor. Levhanın arkasında bir kâğıdın köşesi görünüyor; ulaşamıyorsun.']],
    ipucu: 'Kırılan bir şeyin arkasından bakmak da bir karardır.',
    choices: [
      { t: 'Piyanonun gidişine bak.', to: 'j3', set: 'senet_yok' },
      { t: 'Taşıyıcılara bağır, sonra vazgeç.', to: 'j3', set: 'senet_yok', guven: { kerem: +1 } }] },

  j3: { set: 'yali', mood: 'gergin', bolum: 'Akşam altı', on: ['zeynep'], lines: [
    ['zeynep', 'Mahkemeyi aradım. Kâğıdın yerini bildirdim. Hâkim bu gece onu görmeye gelecek. Saat onda.', 'senet_bulundu'],
    ['zeynep', 'Saat altı. Süre doldu. Şerh kalkıyor. Dokuzda noter gelirse imza atılır.', 'senet_yok'],
    [N, 'Zeynep elindeki dosyayı masaya bırakıyor: şirket kaydı, Sevim’in nüfusu, doktor raporu.'],
    [N, 'Orhan’ın planının fotoğrafı da dosyada.', 'k5_plan_foto'],
    [N, 'Orhan’ın çantasındaki maket bıçağı, mavi tebeşir, “Bugün sekizinci gün” kâğıdı da dosyada.', 'k9_orhan_canta'],
    [N, 'Sahil güvenliğin TERAS kaydı da dosyada.', 'k9_orhan_sahil'],
    ['zeynep', 'Dokuzda Tayfun gelecek. Orhan’ı da getirecek. Birini göstermek istiyorsan elinde ne var, bilmen lazım.']],
    ipucu: 'Delillerini toplarsan söyleyeceğin isim ağırlaşır. Birinin yanında olursan, o da senin yanında olur.',
    choices: [
      { t: 'Zeynep’le delilleri tek tek masaya diz.', to: 'j4', set: 'deliller_dizildi', adim: 'g10_kasim.delil', guven: { sir: +1 } },
      { t: 'Nazan Hanım’ı ve Kerem’i kapıda karşıla.', to: 'j4', set: 'nazan_geldi', guven: { kerem: +1 } },
      { t: 'Aşağı in, Nermin’in yanına otur.', to: 'j4', set: 'nermin_yaninda10', guven: { nermin: +1 } }] },

  j4: { set: 'yali', mood: 'gece', bolum: 'Saat dokuz', on: ['tayfun', 'orhan', 'kerem', 'salih'], soru: 'Kimi göstereceksin?', lines: [
    [N, 'Saat dokuz. Tayfun salona bir noterle giriyor. Arkasında Orhan; yüzü solgun, sana bakmıyor.', 'k9_orhan_kurtar'],
    [N, 'Saat dokuz. Tayfun salona bir noterle giriyor. Arkasında Orhan; alnında bir yara bandı.', '!k9_orhan_kurtar'],
    [N, 'Kerem’in koluna girmiş, oksijen tüpünü tekerlekli bir çantada çeken Nazan Hanım da kapıda.', 'nazan_geldi'],
    ['tayfun', 'Noter Bey, buyurun. Evrak hazır. Şerh bu akşam itibarıyla kalktı.', 'senet_yok'],
    ['tayfun', 'Bir kâğıt bulmuşsunuz. Duydum. Kâğıt kâğıttır. Noter Bey, buyurun.', 'senet_bulundu'],
    [N, 'Tayfun çakmağını açıp kapatıyor. Salondaki herkes sana bakıyor.'],
    ['tayfun', 'Sizin bir diyeceğiniz var mı, bekçi? Bu evde kim ne yaptı?']],
    ipucu: 'Gösterdiğin kişi bu gece bu salondan nasıl çıkacağını belirleyecek. Delilin yetmezse, isim havada kalır.',
    choices: [
      { t: 'Orhan’ı göster: “Dehlizden giren, zarfı kesen, Feride’nin evine giren o. Kimin için çalıştığını da söylesin.”', to: 'j4r', set: 'k10_suc_orhan', adim: 'g10_kasim.suc', guven: { suc: +1 },
        buyuk: 'Noterin önünde Orhan’ı ve arkasındaki Tayfun’u gösterdin.' },
      { t: 'Kerem’i göster: “Tepsiyi, kutuyu Tayfun’a ilk o anlattı.”', to: 'j4r', set: 'k10_suc_kerem', guven: { kerem: -2 },
        buyuk: 'Noterin önünde Kerem’i suçladın.' },
      { t: 'Salih’i göster: “Otuz yıl önce o kızı mahzene o indirdi.”', to: 'j4r', set: 'k10_suc_salih', guven: { salih: -2 },
        buyuk: 'Noterin önünde Salih’i suçladın.' },
      { t: 'Kimseyi gösterme. “Benim diyeceğim yok.”', to: 'j4r', set: 'k10_suc_yok',
        buyuk: 'Noterin önünde kimseyi göstermedin.' }] },

  j4r: { set: 'yali', mood: 'gece', on: ['tayfun', 'orhan'], lines: [
    [N, 'Salon susuyor. Noter kalemini masaya bırakıyor.']],
    route: [['suc<=0', 'j4zayif'], ['sir>=4', 'j4ok'], ['', 'j4zayif']] },

  j4ok: { set: 'yali', mood: 'gece', on: ['tayfun', 'orhan', 'zeynep'], lines: [
    [N, 'Zeynep dosyayı açıyor: şirket kaydı, yüzde altmış Tayfun Sabuncuzade. Basamaktaki izin fotoğrafı, Orhan’ın ayakkabısı.'],
    ['orhan', 'Siz dediniz, Tayfun Bey. Kâğıdı bul dediniz. Delik aç dediniz. O kadının evine gir dediniz.'],
    [N, 'Tayfun çakmağını kapatıyor. Bu kez açmıyor.'],
    ['tayfun', 'Babam bu kâğıdı bütün ömrü boyunca aradı. Ben üç yılda buldum sandım.'],
    [N, 'Noter evrakını çantasına koyuyor. “Bu imza bu gece atılmaz” diyor.']],
    ipucu: 'Tayfun yenildiğini biliyor. Ama elinde son bir zarf var.',
    choices: [
      { t: 'Tayfun’un gözüne bak, bekle.', to: 'j5', set: 'dogru_suclama', guven: { sir: +1, dogru: +1 } }] },

  j4zayif: { set: 'yali', mood: 'gece', on: ['tayfun', 'orhan'], lines: [
    ['orhan', 'Ben mimarım. Ölçü aldım. Bu kadar.', 'k10_suc_orhan'],
    ['tayfun', 'İddia güzel. Delil? Noter Bey, devam edelim.', 'k10_suc_orhan'],
    [N, 'Kerem’in yüzü bembeyaz. Bir şey diyemiyor. Nazan Hanım oğlunun koluna yapışıyor.', 'k10_suc_kerem'],
    ['kerem', 'Doğru. Anlattım. Ama ben... Peki. Doğru.', 'k10_suc_kerem'],
    [N, 'Salih başını kaldırmıyor. Otuz yıl önce de böyle durmuştu, karakolda.', 'k10_suc_salih'],
    ['salih', 'İndirdim. Kapıda bekledim. Gerisini kimseye söylemem.', 'k10_suc_salih'],
    [N, 'Tayfun gülümsüyor. “Kimsenin bir şey dememesi en iyisi” diyor.', 'k10_suc_yok'],
    [N, 'Orhan salonun köşesinde, ayakkabılarına bakıyor. Kimse ona bakmıyor.']],
    ipucu: 'Tayfun kazandığını sanıyor. Elinde bir zarf var.',
    choices: [
      { t: 'Tayfun’un gözüne bak, bekle.', to: 'j5', set: 'suclama_zayif' }] },

  j5: { set: 'yali', mood: 'gece', on: ['tayfun'], soru: 'Tayfun’un zarfını ne yapacaksın?', lines: [
    [N, 'Tayfun paltosunun iç cebinden kalın bir zarf çıkarıyor. Herkesin göreceği şekilde, ama sesini alçaltarak.'],
    ['tayfun', 'Bir haftalık bekçiye iki yıllık para. Yarın sabah gidersiniz, kimse bir şey sormaz.'],
    ['tayfun', 'Ben size bir kere zarf verdim. Aldınız. Bu ikincisi.', 'k4_tayfun_al'],
    ['tayfun', 'Bir kere geri çevirdiniz. Bu sefer daha kalın.', 'k4_tayfun_ret'],
    [N, 'Zarfın kapağından paranın kenarı görünüyor. Feride odanın öbür ucundan sana bakıyor.']],
    ipucu: 'Bu zarfı alırsan bu evden bir kapı açılır: dışarıya giden.',
    choices: [
      { t: 'Zarfı geri it: “Bekçilik paranla olmaz.”', to: 'j5b', set: 'k10_teklif_ret', adim: 'g10_kasim.zarf', guven: { salih: +1, feride: +1 },
        buyuk: 'Tayfun’un son zarfını geri çevirdin.' },
      { t: 'Zarfı al, cebine koy.', to: 'j5b', set: 'k10_teklif_kabul', guven: { feride: -2, nermin: -1, kapi_vapur: +1 },
        buyuk: 'Tayfun’un son zarfını aldın.' },
      { t: 'Zarfı al, Feride’ye uzat: “Senin evinin parası.”', to: 'j5b', set: 'k10_teklif_feride', adim: 'g10_kasim.zarf', guven: { feride: +1 },
        buyuk: 'Tayfun’un zarfını Feride’ye verdin.' }] },

  j5b: { set: 'yali', mood: 'gece', on: ['tayfun', 'feride'], lines: [
    [N, 'Tayfun zarfı geri alıyor. Bir şey diyecek, demiyor.', 'k10_teklif_ret'],
    [N, 'Zarf cebinde ağır. Feride gözlerini senden çeviriyor.', 'k10_teklif_kabul'],
    [N, 'Feride zarfı alıp ortadan ikiye yırtıyor. Paralar halıya dağılıyor; Tayfun eğilip toplamıyor.', 'k10_teklif_feride'],
    ['feride', 'Annemin evi satılık değildi. Hiç olmadı.', 'k10_teklif_feride'],
    [N, 'Saat on. Kapıda bir hâkim ve bir zabıt kâtibi. Hâkim yuvadaki kâğıda bakıyor, sonra mahzen kapısına.', 'senet_bulundu'],
    [N, '“Yarın sabah” diyor. “Gün ışığında. Hanımefendinin kendisini de görmek isterim.”', 'senet_bulundu'],
    [N, 'Saat on. Noter evrakını toparlıyor. Tayfun imzasını yarın sabaha bırakıyor; sabah dokuzda.', 'senet_yok'],
    [N, 'Tayfun paltosunu iliklerken pencereden bahçeye bakıyor. Gül ağacına. Bir şey söylemeden çıkıyor.']],
    next: 'j6' },

  j6: { set: 'mahzen', mood: 'gece', bolum: 'Gece yarısı', on: ['nermin'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Son kez.', y: 1, cevap: 'Son kez. Belki. Bakarız.' }, { t: '(kirkiti al)', y: 0 }, { t: 'Neden son?', y: -1, cevap: 'Çünkü yarın sabah başka bir şey başlıyor.' }] }],
    lines: [
    [N, 'Gece yarısı. Nermin’in tezgâhı sudan çıkarılıp kurutulmuş. Son halının son sırası bekliyor.'],
    ['nermin', 'Yirmi bir vuruş. Son sıra. Biri benimle vursun.'],
    [N, 'Kirkit bir tane. Ama tezgâhın başında üç kişilik yer var.']],
    ipucu: 'Son vuruşları kiminle vurduğun, bu evin son gecesini kiminle geçirdiğini söyler.',
    choices: [
      { t: 'Feride vursun. Annesinin vuruşu.', to: 'j6b', set: 'son_feride', guven: { feride: +1 } },
      { t: 'Salih vursun. Otuz yıl dinledi.', to: 'j6b', set: 'son_salih', guven: { salih: +1 } },
      { t: 'Sen vur. Nermin saysın.', to: 'j6b', set: 'son_sen', guven: { nermin: +1 } }] },

  j6b: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Feride kirkiti alıyor. Nermin elini Feride’nin elinin üstüne koyuyor. Yirmi bir vuruş; iki el, bir kirkit.', 'son_feride'],
    [N, 'Salih tezgâhın başına çömeliyor. Kirkiti tutuşu beceriksiz; Nermin gülüyor. Salih her vuruşta dudaklarıyla sayıyor.', 'son_salih'],
    [N, 'Kirkiti alıyorsun. Nermin yanında, gözleri kapalı sayıyor. Yirmi birde ellerini çırpıyor, bir kere.', 'son_sen'],
    [N, 'Nermin teli çekiyor. Yukarıda, salonda, nota çalıyor. Uzun, temiz.'],
    [N, 'Halının son sırasının altına küçük bir kâğıt iliştiriyor. Üstüne kırmızı yünle bir S işlemiş.']],
    next: 'j7a' },

  // Kapı sahneleri: önceki kararlar tutarsa son seçimde bir kapı açılır.
  j7a: {
    route: [['k8_kayik_hazir', 'j7ak'], ['salih>=4', 'j7ak'], ['', 'j7b']] },

  j7ak: { set: 'iskele', mood: 'gece', on: ['salih'], lines: [
    [N, 'Gece birde Salih kayıkhanede. Kayığın ipini çözmüş, yeniden bağlamış, yine çözmüş.'],
    ['salih', 'Kayık hazır. Köydeki ev de hazır. Merdiveni yok, denize bakan bir penceresi var.'],
    ['salih', 'Nermin Hanım isterse sabah gideriz. İstemezse kayık bağlı kalır. Sen ne dersin?']],
    ipucu: 'Bir kaçış yolu açık tutmak da bir karardır.',
    choices: [
      { t: '“Halatı ben tutarım. Sabah karar verirsiniz.”', to: 'j7b', set: 'halat_tut', guven: { salih: +1, kapi_kayik: +1 } },
      { t: '“Kayık bağlı kalsın, Salih Usta.”', to: 'j7b', set: 'kayik_bagli' }] },

  j7b: {
    route: [['feride<=2', 'j7c'], ['kuzen>=1', 'j7bk'], ['', 'j7c']] },

  j7bk: { set: 'bahce', mood: 'gece', on: ['feride', 'nazan'], lines: [
    [N, 'Gül ağacının dibinde Feride oturuyor. Yanında Nazan Hanım; ikisi bir battaniyeyi paylaşmış.'],
    ['nazan', 'Annen bu gülün dibinde bir kere ağlamıştı. Ben gördüm. Sonra hiç ağlamadı.'],
    ['feride', 'Nermin’le bir ev. Yan evde ya da burada, fark etmez. İki kuzen, bir şarkı.'],
    ['feride', 'Kalır mısın? Bir haftalığına değil.']],
    ipucu: 'Feride bir şey istemeyi otuz yıl sonra öğrendi.',
    choices: [
      { t: '“Kalırım.”', to: 'j7c', set: 'kuzen_kal', guven: { feride: +1, kapi_kuzen: +1 } },
      { t: '“Bilmiyorum, Feride.”', to: 'j7c', set: 'feride_belirsiz' }] },

  j7c: {
    route: [['kerem<=3', 'j7d'], ['', 'j7ck']] },

  j7ck: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Yalının kapısında Kerem bekliyor. Elinde bir fener; yakmış, bu kez korkmadan.'],
    ['kerem', 'Komisyon gitti. Annem deniz görmeyecek galiba. Ama bugün güldü; ben de güldüm.'],
    ['kerem', 'Sabah arabayla bir yere gideceğim. Denize. Yanımda biri olsa iyi olur.']],
    ipucu: 'Kerem ilk kez kendi için bir şey istiyor.',
    choices: [
      { t: '“Sabah yokuşta bekle.”', to: 'j7d', set: 'deniz_bekle', guven: { kerem: +1, kapi_deniz: +1 } },
      { t: '“İyi yolculuklar, Kerem.”', to: 'j7d', set: 'kerem_veda' }] },

  j7d: {
    route: [['saklama>=1', 'j7dk'], ['', 'j7e']] },

  j7dk: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Mahzene son kez iniyorsun. Nermin tezgâhın başında, mumun yanında.'],
    ['nermin', 'Sırrımı tuttun. Herkes çıkmamı istiyor. Sen istemedin.'],
    ['nermin', 'Biraz daha burada kalsam? Bir hafta. Ya da bir yıl. Sen tepsiyi getirsen.']],
    ipucu: 'Birini saklamak onu korumak da olabilir, hapsetmek de.',
    choices: [
      { t: '“Getiririm. Her sabah.”', to: 'j7e', set: 'tepsi_getir', guven: { nermin: +1, kapi_misafir: +1 } },
      { t: '“Artık saklanma, Nermin.”', to: 'j7e', set: 'saklanma' }] },

  j7e: {
    route: [['basamak>=1', 'j7ek'], ['', 'j8r']] },

  j7ek: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Merdivene dönüyorsun. Üçüncü basamak önünde. Herkes uyuyor.'],
    [N, 'İki hafta önce bu basamağa basmıştın, ya da basmaya gülmüştün. Tahtanın altında bir zil var; zilin ucunda kim olduğunu artık biliyorsun.'],
    [N, 'Ama bu evde hâlâ çözülmemiş bir şey var gibi. Basamak sana bakıyor.']],
    ipucu: 'Basılmaması gereken yere basmak bazen her şeyi değiştirir. Ya da hiçbir şeyi.',
    choices: [
      { t: 'Sabahı bekle. Belki şafakta basarsın.', to: 'j8r', set: 'basamak_bekle', guven: { kapi_basamak: +1 } },
      { t: 'Atla. Bu basamak onların.', to: 'j8r', set: 'basamak_atla10' }] },

  j8r: {
    route: [['senet<=0', 'j8n'], ['dogru>=1', 'j8ss'], ['', 'j8sn']] },

  j8n: {
    route: [['dogru>=1', 'j8ns'], ['', 'j8nn']] },

  j8ss: { set: 'iskele', mood: 'safak', bolum: 'On beş kasım', on: ['salih', 'nermin', 'feride'], soru: 'Bu ev bu sabah nasıl uyanacak?', lines: SON_SATIR,
    ipucu: 'Kimin yanında durduysan, o kapı bu sabah açık.',
    choices: sonSec({ t: 'Mahzen kapısını ardına kadar aç. Gün ışığını bekle.', to: 'ep_gunisigi', set: 'k10_son_gunisigi',
      buyuk: 'Şafakta mahzen kapısını gün ışığına açtın.' }) },

  j8sn: { set: 'iskele', mood: 'safak', bolum: 'On beş kasım', on: ['salih', 'nermin', 'feride'], soru: 'Bu ev bu sabah nasıl uyanacak?', lines: SON_SATIR,
    ipucu: 'Kimin yanında durduysan, o kapı bu sabah açık.',
    choices: sonSec({ t: 'Senedi Zeynep’e bırak, tepsiyi sen indir.', to: 'ep_misafir', set: 'k10_son_misafir',
      buyuk: 'Şafakta tepsiyi Nermin’e sen indirdin.' }).filter(c => c.to !== 'ep_misafir' || !c.if) },

  j8ns: { set: 'iskele', mood: 'safak', bolum: 'On beş kasım', on: ['salih', 'nermin', 'feride'], soru: 'Bu ev bu sabah nasıl uyanacak?', lines: SON_SATIR,
    ipucu: 'Kimin yanında durduysan, o kapı bu sabah açık.',
    choices: sonSec({ t: 'Anahtarları Salih’e bırak, ilk vapura yürü.', to: 'ep_vapur', set: 'k10_son_vapur',
      buyuk: 'Şafakta anahtarları bırakıp ilk vapura bindin.' }).filter(c => c.to !== 'ep_vapur' || !c.if) },

  j8nn: { set: 'iskele', mood: 'safak', bolum: 'On beş kasım', on: ['salih', 'nermin', 'feride'], soru: 'Bu ev bu sabah nasıl uyanacak?', lines: SON_SATIR,
    ipucu: 'Kimin yanında durduysan, o kapı bu sabah açık.',
    choices: sonSec({ t: 'Yokuştan inen beton mikserine bak.', to: 'ep_beton', set: 'k10_son_beton',
      buyuk: 'Şafakta beton mikserinin yokuştan inişini izledin.' }) },

  // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
  ep_gunisigi: { set: 'bahce', mood: 'safak', on: ['nermin', 'feride', 'salih'], lines: [
    [N, 'Mahzen kapısını ardına kadar açıyorsun. Aşağıdan ince bir zil sesi geliyor.'],
    [N, 'Kerem’i dinlemeseydin, Kerem bu sabah orada olmazdı; o gün ona doğruyu söylemiştin.', 'k3_tapu_dur'],
    [N, 'Orhan’ın planını o gün gizlice çekmeseydin, Zeynep’in dosyasında sarnıç olmazdı.', 'k5_plan_foto'],
    [N, 'Fırtınada Orhan’ı denizden çekmiştin. Tayfun’un adını o gece o söyledi.', 'k9_orhan_kurtar'],
    [N, 'Levhayı zorlamamıştın. Aşağıdaki kızın açmasını bekledin.', 'k10_levha_bekle'],
    [N, 'Nermin fırtınada senin elinden tutup üçüncüye basmıştı. Bu sabah basarken elini aramıyor.', 'k9_nermin_el'],
    [N, 'Tayfun’un parasını hiç almadın. O yüzden sözün bu sabah herkesten ağır.', 'k4_tayfun_ret'],
    [N, 'Noterin önünde Orhan’ı ve arkasındaki Tayfun’u gösterdin.', 'k10_suc_orhan']],
    next: 'e_gunisigi' },

  ep_misafir: { set: 'mahzen', mood: 'gece', on: ['nermin', 'salih'], lines: [
    [N, 'Tepsiyi alıyorsun. Bir tas çorba, bir dilim ekmek, iki bardak.'],
    [N, 'Nermin’e sırrını saklayacağına söz vermiştin. Sözünü tuttun.', 'k3_sir_tut'],
    [N, 'Mahkemeye kimsenin çıkmamasına karar vermiştin. Senet konuştu, Nermin sustu.', 'k8_vekil_gizli'],
    [N, 'Feride’yi polisi aramaktan vazgeçirmiştin. Mahzene kimse inmedi.', 'k7_polis_gitme'],
    [N, 'Kayığı hazırlamamıştın. Kaçılacak bir yer yoktu; kalmak vardı.', 'k8_kayik_yok'],
    [N, 'Kutuya ilk gün adını yazmıştın. Nermin seni o adla çağırıyor.', 'k2_cevap_ad'],
    [N, 'Noterin önünde kimseyi göstermemiştin. Tayfun gitti ama kimse ondan hesap sormadı.', 'k10_suc_yok']],
    next: 'e_misafir' },

  ep_kayikhane: { set: 'iskele', mood: 'safak', on: ['nermin', 'salih'], lines: [
    [N, 'Halatı çözüyorsun. Salih Nermin’i kolundan tutmadan, yalnızca yanında yürüyerek kayığa bindiriyor.'],
    [N, 'O akşam Salih’in kayığını hazırlamıştın. Battaniyeler hâlâ kayığın dibinde.', 'k8_kayik_hazir'],
    [N, 'Leman’ın notunu Salih’e vermiştin. Babasının sözünü o gün öğrenmişti.', 'k4_not_salih'],
    [N, 'Mektubu ilk gün Salih’in önüne koymuştun. O günden beri sana yalan söylemedi.', 'k2_mektup_salih'],
    [N, 'Hastanede Tayfun’u Salih’in odasından kovmuştun.', 'k6_tayfun_kov'],
    [N, 'Noterin önünde Salih’i suçlamıştın. Yine de seni affetti; ama halatı sana değil, kendi eline aldı.', 'k10_suc_salih'],
    [N, 'İlk gün Salih’e söz vermiştin. Bu sabah sözünü de alıp gidiyor.', 'k1_soz_ver']],
    next: 'e_kayikhane' },

  ep_kuzenler: { set: 'kuzguncuk_oda', on: ['feride', 'nermin'], lines: [
    [N, 'Feride kapıyı açıyor. İçeride Nermin, sırtında Feride’nin hırkası, pencerenin önünde oturuyor.'],
    [N, 'Feride’ye annesinin Leman olduğunu sen söylemiştin. O gece Feride ilk kez gülerek ağladı.', 'k5_feride_soyle'],
    [N, 'Feride’yi gece yarısı Nermin’in kapısına götürmüştün. İki kuzen ilk kez o gece karşılaştı.', 'k5_feride_nermin'],
    [N, 'Mahkemeye Feride’nin çıkmasına karar vermiştin. Leman’ın adı ilk kez bir tutanağa geçti.', 'k8_vekil_feride'],
    [N, 'Feride’yle polise gitmiştin. Annesinin fotoğraflarını da sonunda polis buldu.', 'k7_polis_git'],
    [N, 'Fırtınada Orhan’ın çantasını almıştın. Leman’ın on altı yaşındaki fotoğrafı şimdi pencerenin pervazında.', 'k9_orhan_canta'],
    [N, 'Tayfun’un zarfını Feride’ye vermiştin. Feride yırttı; parçaları hâlâ salonun halısında.', 'k10_teklif_feride']],
    next: 'e_kuzenler' },

  ep_deniz: { set: 'iskele', mood: 'safak', on: ['kerem'], lines: [
    [N, 'Kerem arabanın kapısını açıyor. Ceketi yine bir beden büyük.'],
    [N, 'Kerem’i affetmiştin. O gün “bizim” dedin; Kerem o kelimeyi hiç unutmadı.', 'k7_kerem_affet'],
    [N, 'Kerem’i Tayfun’a karşı kullanmıştın. Yalanı taşıyıcıları bir öğleden akşama kadar oyaladı.', 'k7_kerem_ajan'],
    [N, 'Mektubun fotoğrafını ilk gün Kerem’e göndermiştin. Kerem onu kimseye göstermedi.', 'k2_mektup_kerem'],
    [N, 'Kerem’e ev sahibinin yaşadığını söylemiştin. Komisyonu o gün kaybetti, kendini o gün buldu.', 'k3_tapu_dur'],
    [N, 'Orhan’ı bahçeden Kerem’e çıkarttırmıştın. Kerem ilk kez o gün yalan söyledi, doğru biri için.', 'k5_plan_kerem'],
    [N, 'Noterin önünde Kerem’i suçlamıştın. Yine de geldi. Bu yüzden ikiniz de susuyorsunuz.', 'k10_suc_kerem']],
    next: 'e_deniz' },

  ep_basamak: { set: 'mahzen', mood: 'gece', on: ['salih'], lines: [
    [N, 'Üçüncü basamağın önündesin. Bütün ağırlığını vermeye hazırlanıyorsun.'],
    [N, 'İlk gece de bu basamağa basmıştın. Aşağıda biri bütün gece tezgâhın altında saklanmıştı.', 'k1_basamak_bas'],
    [N, 'İlk gün Salih’in kuralına gülmüştün. “Hayalet olsa iyiydi” demişti.', 'k1_soz_alay'],
    [N, 'Kutuya boş bir kâğıt göndermiştin. Aşağıdan bir soru işareti dönmüştü.', 'k2_cevap_bos'],
    [N, 'Levhayı yukarıdan zorlamıştın. Bu evde bir şey kırılmışsa, bari gülerek kırılsın.', 'k10_levha_zorla'],
    [N, 'Tayfun’un parasını almıştın. Bunu da kimse unutmayacak.', 'k4_tayfun_al']],
    next: 'e_basamak' },

  ep_vapur: { set: 'iskele', mood: 'gece', on: ['salih'], lines: [
    [N, 'Anahtarları Salih’in avucuna bırakıyorsun. En paslısını o ilk gün geri çekmişti; şimdi hepsi onda.'],
    [N, 'Tayfun’un son zarfını almıştın. Zarf hâlâ cebinde, ağır.', 'k10_teklif_kabul'],
    [N, 'İlk zarfını da almıştın. İki zarf, iki hafta.', 'k4_tayfun_al'],
    [N, 'Kamyon kapıdayken levhayı zorlamıştın. Kâğıdın köşesi şimdi bir koleksiyoncunun piyanosunda.', 'k10_levha_zorla'],
    [N, 'Feride’nin evine girildiğinde onu polisi aramaktan vazgeçirmiştin.', 'k7_polis_gitme'],
    [N, 'Noterin önünde Orhan’ı göstermiştin. Haklıydın. Ama haklı olmak bir kâğıdın yerini tutmadı.', 'k10_suc_orhan'],
    [N, 'Nermin’e saklanmayı bırakmasını söylemiştin. Bu sabah pencerede duruyor; ama dışarı çıkmıyor.', 'k3_sir_cik']],
    next: 'e_vapur' },

  ep_beton: { set: 'bahce', mood: 'gergin', on: ['salih', 'feride'], lines: [
    [N, 'Yokuştan bir beton mikseri iniyor. Salih bahçe kapısını açmıyor; kapıyı başkaları açıyor.'],
    [N, 'Levhayı yukarıdan zorlamıştın. İçeride bir yay kırıldı ve kâğıt piyanoyla birlikte gitti.', 'k10_levha_zorla'],
    [N, 'Noterin önünde kimseyi göstermemiştin. Tayfun bu sabah imzasını gülümseyerek attı.', 'k10_suc_yok'],
    [N, 'Noterin önünde Kerem’i suçlamıştın. Asıl suçlu salonun köşesinde, ayakkabılarına bakıyordu.', 'k10_suc_kerem'],
    [N, 'Noterin önünde Salih’i suçlamıştın. Otuz yıl bir kapıyı bekleyen adam bu sabah o kapıyı kendi eliyle kapatmıyor.', 'k10_suc_salih'],
    [N, 'Hastanede Tayfun’a İsmail’in defterinden söz etmiştin. “Defterler yanar” demişti; yanan defter değil, bir ev oldu.', 'k6_tayfun_tehdit'],
    [N, 'Feride’ye annesini söylememiştin. Feride artık hiç öğrenmeyecek.', 'k5_feride_bekle']],
    next: 'e_beton' },

  // ---- Sonlar (koleksiyon anahtarları sonlar.js ile aynı)
  ...sonlar
} };
