import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 5: "Yanık Evler"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Müdür Sermet'i kaçak ilan eder. Defterdeki altı adresin altısında da yangın çıkmış. Vapurda Ilgaz; Sarıyer'de Melahat Teyze
// (Kuyumcu Fikret, iki kâğıt, yangın, topuzlu kibar bir sigortacı hanım, lilyum getiren emlakçı) ve kızı Gazeteci Selin. Rıza Reis
// Vedat'ın "Hanımefendi"ye çalıştığını söyler. Tapuda yedi satış vaadi aynı noterin mührünü taşır. Gece Zeynep'in telefonunda
// Kerem'den bir mesaj, Selin'den bir fotoğraf: Avukat Kerem Kaya ve kız kardeşi Zeynep Kaya.
// Mekânlar: sariyer_barinak, vapur, sariyer_sahil (Melahat'in yanık evi, Selin, iskele), resmi_daire (tapu), sokak (gece).
// Okunan önceki bayraklar: k3_baskin_ekip, k4_mudur_*, k4_leyla_*.
// Büyük kararlar: k5_selin_ortak / k5_selin_sus (f3c) · k5_zeynep_sor / k5_zeynep_sakla (f6, süreli).
// Mini oyunlar: g5ara vapurda ilaçlar (ara) · g5sira yedi evin zinciri (sıra) · f6 süreli karar.
// Genişletme (2026-12): f5k Şükran'ın ziyaretçi defteri (g5_defter / g5_sukran_haber -> f6b) · f5t Tarık'ın mektubu
//   (g5_tarik_ac -> f6, g5_tarik_kapali -> f6b).

export const cast = { mudur: kadro.mudur, selin: kadro.selin, melahat: kadro.melahat, sukran: kadro.sukran };

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Sermet’in arabası sahil yolunda boş bulundu. Koltukta lilyum ve eğik kenarlı bir cam taş vardı.'],
    ['Müdürün karşısında taşların cam olduğunu söyledin.', 'k4_mudur_karsi'],
    ['Müdürün “takım bulundu” yalanına sustun.', 'k4_mudur_sus'],
    ['Eksper Leyla’yla gizli bir ortaklık kurdun.', 'k4_leyla_ortak'],
    ['Eksper Leyla’nın gizli ortaklığını geri çevirdin.', 'k4_leyla_zeynep'],
    ['Vedat’ın teknesinde yedi adres vardı. Altısının yanında yeşil bir nokta.']],
  gorevler: [
    { id: 'e5_yanik', ad: 'Yanık evler', alt: 'Altı adres, altı yangın. Yedincisi Nuri Amca’nın evi.',
      adimlar: [{ id: 'ilac', ad: 'Ilgaz’ın ilaçlarını topla' }, { id: 'melahat', ad: 'Melahat Teyze’yi dinle' }, { id: 'tekneci', ad: 'Rıza Reis’le konuş' },
        { id: 'kagit', ad: 'Yedi kâğıdı karşılaştır' }, { id: 'zincir', ad: 'Zinciri kur' }], gerek: 3,
      odul: { guven: { zeynep: +1 }, not: 'Zeynep sana daha çok güveniyor · ipucu: yedi kâğıdı aynı el yazmış, aynı mühür onaylamış.' } }],
  nodes: {

  g5soguk: { set: 'sariyer_sahil', soguk: true, lines: [
    [N, 'Sarıyer, Yalıboyu on dört. Yanık bir duvarın dibinde bir sıra sardunya açmış.'],
    [N, 'Saksıların toprağı ıslak. Biri bu sabah da sulamış.'],
    [N, 'Sekiz ay önce bu evde bir kadın uyurken kapısı yandı. O kadın hâlâ her sabah çiçeklerini suluyor.']],
    next: 'f1' },

  f1: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 5 · Yanık Evler', on: ['mudur', 'zeynep'], lines: [
    [N, 'Sabah yedi. Sermet’in siyah arabası çekiciye yükleniyor. Müdür Hikmet kaldırımda, paltosunun yakası kalkık, telefonu kulağında.'],
    ['mudur', 'Sermet Karan kaçtı. Arama kararı çıktı, sınır kapılarına bildirdik. Bu dosyanın kaçağı belli.'],
    ['mudur', 'Raporsuz konuşmayı seven çaylak da buradaymış. Bu sefer bir şey söylemeden önce bana yazılı getir.', 'k4_mudur_karsi'],
    ['mudur', 'Benim çaylak burada. Aferin, erken kalkmışsın. Bu dosyada sana güveniyorum.', 'k4_mudur_sus']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kaçmadı müdürüm.', y: 1, cevap: 'Kaçtı. Ben öyle diyorsam kaçtı.' }, { t: '(sus)', y: 0 }] }],
    next: 'f1x' },

  f1x: { set: 'kuzguncuk', mood: 'safak', on: ['mudur', 'zeynep'], soru: 'Kadife keseyi ne yapacaksın?', lines: [
    ['zeynep', 'Defterdeki altı adresi sabaha kadar taradım. Altısında da yangın çıkmış. Son iki yılda. Altısı da “kaza”.'],
    ['zeynep', 'Altısının da sahibi yalnız yaşayan bir yaşlı. Altı ev de yandıktan sonra Sermet’e satılmış.'],
    [N, 'Cebindeki kadife kese ağır. Sermet’in koltuğundan çıkan cam taş içinde. Müdür telefonu kapatıp sana dönüyor.'],
    ['mudur', 'Arabada bir şey bulundu mu çaylak?']],
    ipucu: 'Bu taş Sermet’in kaçmadığını gösteriyor. Kime gösterdiğin, kimin bileceğini belirler.',
    choices: [
      { t: 'Taşı müdüre uzat: “Sermet kaçmadı müdürüm. Ona bunu bırakan biri var.”', to: 'f1b', set: 'sermet_kacmadi', guven: { cemil: +1 } },
      { t: '“Bir şey yok müdürüm.” Taşı cebinde tut, sonra Zeynep’e ver.', to: 'f1b', set: 'sessiz_arama', guven: { zeynep: +1 } }] },

  f1b: { set: 'kuzguncuk', mood: 'safak', on: ['mudur', 'zeynep'], lines: [
    ['mudur', 'Cam taş. Kaçan adam koltuğunda cam taş bırakır mı? Bırakır. Kaçanın aklı başında olmaz. Kaçak, nokta.', 'sermet_kacmadi'],
    [N, 'Müdür arabasına binerken Zeynep yanına geliyor, avucunu açıyor. Taşı bırakıyorsun. Zeynep bir saniye bakıp cebine koyuyor.', 'sessiz_arama'],
    ['zeynep', 'Ben tapuya gidiyorum. Altı evin kâğıtları orada. Sen Sarıyer’e. Yalıboyu on dört. Ev sahibi yaşıyor; Melahat Doğan, yetmiş sekiz yaşında.'],
    ['zeynep', 'Cemil Amir evde, bacağı alçıda. Sana üç kez mesaj attı. Hepsi aynı: “Dikkat et.”'],
    [N, 'İskelede vapur kalkmak üzere. Merdivenin başında, elinde eczane poşetiyle Ilgaz duruyor.']],
    next: 'f1v' },

  // Ek sahne (gündelik, komik): turnike. Karşılığı f4e'de, dönüş vapurunda.
  f1v: { set: 'vapur', on: ['ilgaz'], soru: 'Turnikeden nasıl geçeceksin?', lines: [
    [N, 'Turnikeye kartını basıyorsun. Kırmızı ışık, kısa bir bip: “Yetersiz bakiye.” Arkandaki kuyruktan biri derin bir nefes veriyor.'],
    [N, 'Vapur düdüğünü çalıyor. Görevli kulübesinden başını kaldırmadan “Kart dolum makinesi arızalı” diyor.'],
    ['ilgaz', 'Ben basarım. Polis turnikede kalmaz, ayıp olur. Bütün iskele seyrediyor zaten.'],
    [N, 'Gerçekten de seyrediyorlar: bir simitçi, iki öğrenci, sepetli bir teyze. Teyze “Polis de kart dolduramıyorsa biz ne yapalım” diye söyleniyor.']],
    ipucu: 'Bir vapur, bir turnike, bir eczacı. Kimin kartıyla geçtiğin dönüşte hatırlanacak.',
    choices: [
      { t: 'Ilgaz’ın uzattığı kartı al: “Dönüşü ben ödüyorum.”', to: 'f2', set: 'g5_kart_ilgaz' },
      { t: 'Kimliğini görevliye göster: “Görev. Dönüşte öderim.”', to: 'f2', set: 'g5_kart_kimlik' }] },

  f2: { set: 'vapur', on: ['ilgaz'], lines: [
    [N, 'Vapurun alt salonu. Çay ocağından demlik sesi, camlarda tuz. Ilgaz yanına oturuyor, poşeti dizlerinde.'],
    ['ilgaz', 'Sarıyer’e mi? Ben de. Melahat Teyze’ye ilaç götürüyorum. Babaannemin okul arkadaşıydı. Her ayın on dördünde giderim.'],
    ['ilgaz', 'Bugün on dördü değil ama. Bir polis Sarıyer’e gidiyor dediler, ben de ilaçları erken hazırladım.'],
    ['ilgaz', 'Yalıboyu on dört mü? Evi yandı onun. Sekiz ay önce. Şimdi kızının yanında kalıyor, iki sokak ötede.'],
    [N, 'Bir simitçi salonda dolaşıyor. Ilgaz bir simit alıp ikiye bölüyor, yarısını sana uzatıyor.'],
    ['ilgaz', 'Bir şey soracağım. Neden polis oldun? Herkes bir şey olur, sen neden bunu seçtin?']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Benim için mi?', y: 1, ifade: 'gulumse', cevap: 'Teyzem için. Biraz da senin için.' }, { t: '(poşete bak)', y: 0 }] }, { satir: 5, secenekler: [{ t: 'Tesadüf.', y: 0, cevap: 'Bu dosyada tesadüf kalmadı.' }, { t: '(simidi al)', y: 1 }] }],
    next: 'f2b' },

  f2b: { set: 'vapur', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Vapur Rumelihisarı’nın önünden geçiyor. Martılar simit için camın önünde asılı duruyor.'],
    [N, 'Ilgaz cevabı bekliyor. Camdan değil, sana bakıyor.']],
    ipucu: 'Bu soruyu sana kimse sormadı. Doğrusunu söylersen biri onu hatırlayacak.',
    choices: [
      { t: '“Bir gece bir kapının çalınmasını bekledim. Kimse gelmedi. Ben gelen olmak istedim.”', to: 'f2c', set: 'ilgaz_sir', guven: { ilgaz: +1 } },
      { t: '“Üniforma yakışıyor diye. Yalan mı?”', to: 'f2c', set: 'ilgaz_saka', guven: { ilgaz: -1 } }] },

  f2c: { set: 'vapur', on: ['ilgaz'], lines: [
    [N, 'Ilgaz bir süre bir şey söylemiyor. Sonra simidinin kalanını ikiye bölüp yarısını martılara, yarısını sana veriyor.', 'ilgaz_sir'],
    ['ilgaz', 'Gelen olmak. Güzel. Ben de gece nöbetine o yüzden kalıyorum galiba. Kapı çalınınca açacak biri olsun diye.', 'ilgaz_sir'],
    ['ilgaz', 'Yakışıyor. Ama cevap bu değil, biliyorum. Bir gün söylersin.', 'ilgaz_saka'],
    [N, 'Ilgaz gülümsüyor ama gözü camdan dışarı kayıyor.', 'ilgaz_saka']],
    next: 'g5ara' },

  // Mini oyun (ara): vapur yanaşırken Ilgaz'ın ilaçları saçılır.
  g5ara: { set: 'vapur', on: [], lines: [
    [N, 'Vapur Sarıyer’e yanaşırken bir dalga iskeleyi oynatıyor. Ilgaz’ın eczane poşeti elinden kayıyor; kutular salona saçılıyor.'],
    [N, '“Tansiyon, kalp, uyku” diyor Ilgaz, yere eğilirken. “Üçü de lazım.” Kalas atılmadan topla.']],
    ipucu: 'Kutular sallanan bir salonda hep aşağı kayar: koltukların altına, saksıların dibine ve merdivenin ortasına.',
    oyun: { tur: 'ara', soru: 'Kalas atılmadan Melahat Teyze’nin ilaçlarını topla.', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sol_sira', ad: 'Saksıların dibi', t: 'Saksıların dibinde tansiyon ilacı. Kutunun üstünde Ilgaz’ın yazısı: “Melahat Doğan, her ayın on dördü.”' },
        { yer: 'sag_sira', ad: 'Koltuklar', t: 'Koltuğun ayağının dibinde kalp ilacı, simit susamına bulanmış. Susamı üfleyip cebine koyuyorsun.' },
        { yer: 'koridor', ad: 'Merdiven', t: 'Merdivenin ortasında uyku ilacı. Bir yolcu üstüne basmamak için ayağını havada tutmuş, bekliyor.' },
        { yer: 'saat', ad: 'Hoparlör', bos: true, t: 'Hoparlörden bir anons geliyor, yarısı cızırtı. Vapurda zaman da biraz sallanıyor.' },
        { yer: 'can', ad: 'Mor lamba', bos: true, t: 'Mor lambanın üstüne bir martı tüyü yapışmış. Martılar her yerde, buraya da uğramış.' }],
      sonucMetni: { tamam: 'Kutuları Ilgaz’ın poşetine geri koyuyorsun. Kalas tam o an atılıyor. Ilgaz poşeti göğsüne bastırıyor.', eksik: 'Kalas atılıyor, yolcular iniyor. Bir kutu hâlâ bir yerlerde. Ilgaz arkasına bakarak iniyor.' } },
    choices: [
      { t: 'İlaçların hepsini topladın.', to: 'f3', sonuc: 'tamam', set: 'g5_ilac_tam', guven: { ilgaz: +1 }, adim: 'e5_yanik.ilac' },
      { t: 'Bir kutu vapurda kaldı.', to: 'f3', set: 'g5_ilac_eksik' }] },

  f3: { set: 'kuzguncuk_oda', on: ['melahat', 'ilgaz'], lines: [
    [N, 'Yalıboyu’nun arkasında küçük bir apartman dairesi. Melahat Teyze pencerenin önünde, beyaz saçı topuz, bastonu dizinde. Pencereden yanık evinin duvarı görünüyor.'],
    ['melahat', 'Ilgaz’cığım, geldin mi? İlaçlarımı da getirdin. Bir kutu eksik ama olsun, sen geldin ya.', 'g5_ilac_eksik'],
    ['melahat', 'Ilgaz’cığım, geldin mi? Hepsini getirmişsin. Babaannen gibisin, hiçbir şeyi unutmazsın.', 'g5_ilac_tam']],
    next: 'f3m' },

  f3m: { set: 'kuzguncuk_oda', on: ['melahat', 'ilgaz'], lines: [
    [N, 'Ilgaz seni tanıştırıyor: polis. Melahat Teyze gözlüğünü takıp sana uzun uzun bakıyor.'],
    ['melahat', 'Polis. Sekiz aydır bir polis bekliyorum. Kimse gelmedi. Kaza dediler. Kaza olsa ben bilmez miyim evladım?'],
    [N, 'Pencerenin önünde bir saksı sardunya. Melahat Teyze parmağını toprağa sokup bakıyor, sonra eteğine siliyor.'],
    ['melahat', 'Bunlar evden kaldı. Yanmadılar. Kocam ekmişti, otuz yıl önce. Her sabah gidip suluyorum. Ev yok ama çiçek var.'],
    ['ilgaz', 'Teyze her sabah yürüyor oraya. Doktor yürü dedi, o da evine yürüyor.'],
    ['melahat', 'Başka nereye yürüyeyim evladım? Yetmiş sekiz yaşındayım. Yeni bir yol öğrenecek halim yok.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Geldim teyze.', y: 1, cevap: 'Geldin. Geç, ama geldin.' }, { t: '(yanına otur)', y: 0 }] }, { satir: 5, secenekler: [{ t: 'Çiçekler güzel.', y: 0, cevap: 'Güzel. Kocam gibi. İnatçı.' }, { t: '(saksıya bak)', y: 0 }] }],
    next: 'f3x' },

  f3x: { set: 'kuzguncuk_oda', on: ['melahat', 'ilgaz'], soru: 'Melahat Teyze’ye ne soracaksın?', lines: [
    ['melahat', 'Annemden kalan küpeleri Kuyumcu Fikret’e rehin bıraktım. Ameliyat parası. Fikret iki kâğıt imzalattı. Biri rehin, biri “formalite”.'],
    ['melahat', 'Bir hafta sonra kibar bir hanım geldi. Topuzlu, gözlüklü. Sigortadan dedi. Evi gezdi, fotoğraf çekti, “değeri” sordu. Çok kibardı.'],
    ['melahat', 'İki hafta sonra kapım yandı. Gece. Ertesi gün bir emlakçı geldi, kucağında beyaz lilyumlarla. Zambak sevmem ben.'],
    [N, 'Ilgaz’la göz göze geliyorsunuz. Lilyum. Sermet.']],
    ipucu: 'Kâğıdı imzalatan bir kuyumcu, evi gezen bir hanım. İkisinden birinin izini bugün sürebilirsin.',
    choices: [
      { t: '“Sigortadan gelen hanımın bir kâğıdı kaldı mı teyze?”', to: 'f3b', set: 'melahat_sigorta', delil: 'eksper_imza', guven: { zeynep: +1 }, adim: 'e5_yanik.melahat' },
      { t: '“Kuyumcu Fikret şimdi nerede teyze?”', to: 'f3b', set: 'melahat_kuyumcu', guven: { cemil: +1 }, adim: 'e5_yanik.melahat' }] },

  f3b: { set: 'kuzguncuk_oda', on: ['melahat', 'ilgaz', 'selin'], lines: [
    [N, 'Melahat Teyze çekmeceden kenarı yanık bir dosya çıkarıyor: ekspertiz raporu. “Konut oturulamaz durumdadır.” Altta imza: L. Aksoy.', 'melahat_sigorta'],
    [N, 'Raporun tarihi yangından bir gün sonra. Ama dosyanın içindeki fotoğraf, yanık kapıyı değil, sağlam kapıyı gösteriyor.', 'melahat_sigorta'],
    ['melahat', 'Fikret mi? Fikret öldü evladım. Sekiz ay önce, benden bir hafta sonra, dükkânı yandı. İçindeydi.', 'melahat_kuyumcu'],
    ['melahat', 'Ölmeden bir gün önce bana bir zarf bıraktı. Üstünde tek kelime: Noter. İçi boştu.', 'melahat_kuyumcu'],
    [N, 'Kapı açılıyor. İçeri kırmızı montlu, saçı dağınık, elinde kayıt cihazı bir kadın giriyor. Gazeteci Selin Doğan; Melahat Teyze’nin kızı.']],
    next: 'f3c' },

  f3c: { set: 'kuzguncuk_oda', on: ['selin', 'melahat'], soru: 'Selin’e ne kadarını anlatacaksın?', lines: [
    ['selin', 'Polis mi? Sekiz ay sonra? Annemin evi için mi geldiniz, yoksa kendi yangınınız için mi?'],
    ['selin', 'Sizi televizyonda gördüm. Barınak, helikopter. Takım bulundu dediler. Takım cam çıktı, değil mi? Ben de duydum.', 'k3_baskin_ekip'],
    [N, 'Selin yan odanın kapısını açıyor. Duvar baştan aşağı kâğıt: gazete kupürleri, haritalar, kırmızı iplerle birbirine bağlanmış yedi fotoğraf. En üstte kalın harflerle: Yedi Taş.'],
    [N, 'Bir köşede bir golf fotoğrafı: Müdür Hikmet ile Behram Tuna gülüyor. Arkada, golf arabasında, bulanık, topuzlu bir kadın.'],
    ['selin', 'İki yıldır bunu topluyorum. Kimse yayınlamıyor. Siz yayınlatın ya da benim yazmama izin verin. Ama bir şey verin.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'İkisi için de.', y: 1, cevap: 'İyi cevap. Ama yetmez.' }, { t: '(cevap verme)', y: 0 }] }],
    ipucu: 'Bu kadın iki yıldır aynı ipi çekiyor. Ona ipin ucunu verirsen yanında olur; vermezsen kendi bildiğini yapar.',
    choices: [
      { t: 'Kayıt cihazını kapatma. Seyir defterinin fotoğrafını göster: “Bunlar senin yangınların mı?”', to: 'f4', set: 'k5_selin_ortak', guven: { zeynep: -1 },
        buyuk: 'Gazeteci Selin’e yedi adresi gösterdin. Artık o da bu dosyanın içinde.' },
      { t: 'Cihazı kapat: “Bu bir soruşturma Selin Hanım. Haber değil. Henüz.”', to: 'f4', set: 'k5_selin_sus', guven: { zeynep: +1 },
        buyuk: 'Gazeteci Selin’i dosyanın dışında tuttun. Kendi yolunu bulacak.' }] },

  f4: { set: 'kuzguncuk_oda', on: ['selin', 'melahat'], lines: [
    [N, 'Selin defterin fotoğrafını görünce bir süre konuşmuyor. Sonra kendi duvarındaki yedi fotoğrafı tek tek gösteriyor. Altısı defterdeki adreslerle aynı; yedincisi boş.', 'k5_selin_ortak'],
    ['selin', 'Yedinci sizin Nuri Amca. Söz, siz söylemeden tek satır yazmayacağım. Ama siz de söz verin: ilk ben bileceğim.', 'k5_selin_ortak'],
    ['selin', 'Henüz mü? Peki. Ben beklemeyi bilmem ama öğrenirim. Kartım burada. Bir gün ararsınız.', 'k5_selin_sus'],
    [N, 'Selin kayıt cihazını cebine koyuyor ama kapıyı senin için açık tutmuyor.', 'k5_selin_sus'],
    ['selin', 'Bir şey daha. Vedat’ı arıyorsanız iskeledeki Rıza Reis’e sorun. Vedat yıllarca onun teknesinde çalıştı.']],
    next: 'f4a' },

  f4a: { set: 'kuzguncuk_oda', on: ['selin', 'melahat', 'ilgaz'], lines: [
    [N, 'Duvarın en altında sararmış bir gazete kupürü: “Eksper, kundaklanan depodaki sahte faturayı ortaya çıkardı.” Yirmi yıllık. Fotoğraftaki genç kadın gülüyor.'],
    ['selin', 'O kupür benim ilk sevdiğim haber. On beş yaşındaydım. Bir kadın tek başına bir yangının yalanını bulmuş. Ben de gazeteci oldum.'],
    [N, 'Fotoğraftaki kadının saçı topuz, gözlüğü burnunun ucunda. Bu yüzü bir yerden tanıyorsun; yirmi yıl sonraki hâlini bu dosyada, yakından gördün.'],
    ['melahat', 'Rıza’ya simit götürün. Simitsiz konuşmaz o.'],
    ['ilgaz', 'Ben teyzenin ilaçlarını düzene koyayım. Dönüş vapurunda buluşuruz.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kim o kadın?', y: 0, cevap: 'Bir eksper. Adını yazmamışlar. O zamanlar kadınların adını az yazarlardı.' }, { t: '(kupüre bak)', y: 1 }] }],
    next: 'f4c' },

  f4c: { set: 'sariyer_sahil', on: [], soru: 'Rıza Reis’le nasıl konuşacaksın?', lines: [
    [N, 'İskele. Yaşlı bir balıkçı ağ örüyor; tahta bir kasanın üstünde, önünde bir bardak çay ve yarım ekmek. Rıza Reis.'],
    [N, 'Seni görünce ağdan başını kaldırmıyor. “Polis kokusu” diyor. “Martılar bile kaçtı.”'],
    [N, 'Vedat’ın adını duyunca elleri bir saniye duruyor. Sonra yine örmeye devam ediyor.']],
    ipucu: 'Bu adam sahilin hafızası. Rozet gösterirsen bir şey söyler, ekmeğini bölüşürsen başka bir şey.',
    choices: [
      { t: 'Yanına çömel, ekmeğinden bir parça iste: “Bu iskelede balık var mı Reis?”', to: 'f4d', set: 'tekneci_dinle', guven: { cemil: +1 }, adim: 'e5_yanik.tekneci' },
      { t: 'Kimliğini göster: “Vedat’ı tanıyorsun. Nerede kalıyor?”', to: 'f4d', set: 'tekneci_rozet', guven: { zeynep: +1 }, adim: 'e5_yanik.tekneci' }] },

  f4d: { set: 'sariyer_sahil', on: [], lines: [
    [N, 'Reis ekmeğinin yarısını sana veriyor. “Balık var” diyor. “Ama artık kimse tutmuyor. Herkes ev tutuyor.”', 'tekneci_dinle'],
    [N, '“Vedat bir hanımefendiye çalışıyor. Hiç görmedim. Zarfla gelir talimatlar. Zarflar çamaşır dolabı kokar; anam öyle kokardı.”', 'tekneci_dinle'],
    [N, 'Reis kimliğine bakmıyor bile. “Rumelikavağı’nda iskelenin arkasında yanık bir ev var” diyor. “Vedat geceleri oraya gider. Gerisini bilmem.”', 'tekneci_rozet'],
    [N, 'Reis ağın düğümünü dişiyle sıkıyor. “Vedat yirmi yıl önce benim çırağımdı” diyor. “Sonra gitti, zengin döndü. Teknesine Deniz Yıldızı dedi. Benim teknemin adı Yıldız’dı.”'],
    [N, 'Telefonun titriyor. Zeynep: “Tapudayım. Gel. Hemen.”'],
    [N, 'Leyla’dan da bir mesaj var: “Sarıyer nasıldı? Haber ver ortak.”', 'k4_leyla_ortak']],
    next: 'f4e' },

  f4e: { set: 'vapur_guverte', on: ['ilgaz'], lines: [
    [N, 'Dönüş vapuru. Ilgaz güvertede, korkuluğa yaslanmış. Rüzgâr gözlüğünü burnunun ucuna itiyor.'],
    ['ilgaz', 'Melahat Teyze bir şey daha anlattı sen çıkınca. O sigortacı hanım evi gezerken çok güzel kokuyormuş. Lavanta.'],
    ['ilgaz', 'Teyze dedi ki “Annemin çamaşır dolabı gibi kokuyordu, sevdim onu.” Sevmiş. Evi yanmadan bir hafta önce.'],
    [N, 'Ilgaz bir şey daha söyleyecek gibi oluyor, söylemiyor. Denize bakıyor.'],
    ['ilgaz', 'Ben eczacıyım. İsim vermem. Ama kokuları bilirim.'],
    ['ilgaz', 'Bu arada dönüş senden. Kartıma yirmi lira yüklersin. Faizsiz.', 'g5_kart_ilgaz'],
    [N, 'İnerken aynı görevli seni tanıyor; turnikeyi eliyle açıp “Buyur polisim, görevdeyiz” diyor. Ilgaz kahkahayı zor tutuyor.', 'g5_kart_kimlik']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Lavanta mı dedin?', y: 1, cevap: 'Lavanta. Haftada bir şişe. Söylemiştim.' }, { t: '(sus)', y: 0 }, { t: 'Herkes lavanta sürer.', y: -1, cevap: 'Herkes sürmez. Ama sen bilirsin.' }] }],
    next: 'f5' },

  f5: { set: 'resmi_daire', delil: 'noter_muhur', on: ['sukran', 'zeynep'], lines: [
    [N, 'Tapu müdürlüğü. Şükran Hanım’ın masasında yedi dosya üst üste. Zeynep ayakta, elinde kalemi.'],
    ['sukran', 'Hoş geldin evladım. Kesme şeker getirmedin, ama komiser hanım getirdi. Sen de bir dahakine.'],
    ['sukran', 'Yedi satış vaadi evladım. Yedisi de Beşinci Noterlik. Noter Cengiz Aydemir. Yedisinin mührü de aynı.'],
    ['zeynep', 'Ev sahiplerinden yaşayan dördünü sabah aradım. Hiçbiri noter görmemiş. Hiçbiri bir notere gitmemiş.'],
    ['sukran', 'Bir de şu var. Geçen hafta bir hanım geldi, aynı yedi dosyayı sordu. Sigortadan. Kartını bıraktı.'],
    [N, 'Şükran Hanım menekşenin altından bir kartvizit çekiyor: Aksoy Ekspertiz. Leyla Aksoy.']],
    tepki: [{ satir: 4, secenekler: [{ t: 'Leyla Hanım mı?', y: 0, cevap: 'Leyla Hanım. Çok kibar biri. Bana kesme şeker getirdi.' }, { t: '(kartı al)', y: 0 }] }],
    next: 'f5x' },

  f5x: { set: 'resmi_daire', on: ['sukran', 'zeynep'], soru: 'Yedi kâğıda nasıl bakacaksın?', lines: [
    ['zeynep', 'Leyla bana söyledi. Sigorta da kendi dosyasını tarıyormuş. Normal.', 'k4_leyla_zeynep'],
    [N, 'Leyla sana söylemedi. Ortaktınız.', 'k4_leyla_ortak'],
    [N, 'Yedi kâğıt yan yana. Hepsi aynı daktiloyla yazılmış gibi duruyor; ama gözün bir şeyi yakalıyor, adını koyamıyorsun.']],
    ipucu: 'Bir mühür bir kişiyi gösterir. Bir harf, bir eli.',
    choices: [
      { t: 'Yedi kâğıdı üst üste koyup ışığa tut; harf harf karşılaştır', to: 'f5b', set: 'kagit_yanyana', delil: 'egri_s', guven: { zeynep: +1 }, adim: 'e5_yanik.kagit' },
      { t: '“Noter Cengiz Aydemir’i tanıyor musunuz Şükran Hanım?”', to: 'f5b', set: 'noter_sor', guven: { cemil: +1 }, adim: 'e5_yanik.kagit' }] },

  f5b: { set: 'resmi_daire', on: ['sukran', 'zeynep'], lines: [
    [N, 'Kâğıtları ışığa tutuyorsun. Yedisinde de aynı şey: her ş harfi satırdan bir saç teli yukarı kaymış. Aynı daktilo.', 'kagit_yanyana'],
    [N, 'Teknedeki kâğıt da onunla yazılmış. “İş bitince haber ver.” İş’in ş’si de kayıktı.', 'kagit_yanyana'],
    ['sukran', 'Cengiz Bey mi? Karaköy’de, eski bir hanın ikinci katında. Oğlu kumarbaz. Geçen yıl bir gecede bütün borçları kapanmış.', 'noter_sor'],
    ['sukran', 'Ben bir şey demedim. Ama demiş olayım.', 'noter_sor'],
    ['zeynep', 'Yarın sabah notere gidiyoruz. Bu gece bu dosyaları kimseye söylemiyoruz.']],
    next: 'f5k' },

  // Ek sahne (küçük gizem): Şükran Hanım'ın ziyaretçi defteri. Karşılığı f6b'de, gece.
  f5k: { set: 'resmi_daire', on: ['sukran'], soru: 'Defteri ne yapacaksın?', lines: [
    [N, 'Zeynep dosyaları toplarken Şükran Hanım çekmecesinden kalın, kareli bir defter çıkarıyor. “Ziyaretçi defteri” diyor. “Müdürlük istemiyor, ben tutuyorum.”'],
    ['sukran', 'Otuz yıldır kim gelir, hangi dosyaya bakar, yazarım. Kimse sormaz. Sen sor diye çıkardım.'],
    [N, 'Geçen salı: “L. Aksoy, 10.40, yedi dosya, kesme şeker.” Sayfaları geri çeviriyorsun. İki ay önce, satış vaadilerinin hiçbiri tapuya girmeden: yine L. Aksoy, yine aynı yedi dosya.']],
    ipucu: 'Bir defter ya bir fotoğrafa girer ya bir kadının çekmecesinde senin gözün olur.',
    choices: [
      { t: 'Defterin o iki sayfasının fotoğrafını çek', to: 'g5sira', set: 'g5_defter' },
      { t: '“Şükran Hanım, o hanım bir daha ararsa bana haber verin.”', to: 'g5sira', set: 'g5_sukran_haber' }] },

  // Mini oyun (sıra): tapu merdiveninde yedi evin zinciri.
  g5sira: { set: 'resmi_daire', on: [], lines: [
    [N, 'Merdivende dosyaların fotoğraflarına bakıyorsun. Yedi ev, her birinde aynı kâğıtlar. Tarihler karışık, ama kâğıtlar konuşuyor.'],
    [N, 'Rehin makbuzuyla boş formdaki imza aynı gün. Formun arkasındaki daktilo yazısı daha koyu. Noter onayı üç hafta sonra, tapudaki şerh noterden iki gün sonra.']],
    ipucu: 'Solmuş mürekkep önce yazılmıştır, koyu daktilo sonra. Makbuzla imza aynı gün; noter ve şerh en son.',
    oyun: { tur: 'sira', soru: 'Bir evin el değiştirme zincirini sırala.', hata: 3,
      kartlar: ['Yaşlı ev sahibi kuyumcuya bir şey rehin bırakıyor', 'Kuyumcu boş bir forma imza attırıyor', 'Formun arkasına satış vaadi yazılıyor', 'Noter, kimseyi görmeden onaylıyor', 'Tapuya şerh düşülüyor, ev Sermet’e geçiyor'],
      sonucMetni: { dogru: 'Dosyanın arkasına beş kutu çiziyorsun, aralarına oklar. Yedi ev, aynı beş kutu.', yanlis: 'Oklar birbirine giriyor. Bir ev noterden önce satılmış gibi duruyor. Öyle olamaz.' } },
    choices: [
      { t: 'Zinciri doğru kurdun.', to: 'f5c', sonuc: 'dogru', set: 'g5_zincir_dogru', guven: { zeynep: +1 }, adim: 'e5_yanik.zincir' },
      { t: 'Zincir karıştı.', to: 'f5c', set: 'g5_zincir_karisik' }] },

  f5c: { set: 'kuzguncuk', mood: 'safak', on: ['cemil'], lines: [
    [N, 'Akşamüstü. Yokuşa çıkarken telefonun çalıyor. Cemil Amir; arkada bir televizyon, bir çaydanlık.'],
    ['cemil', 'Evde oturmak polisi öldürür çaylak. Hanım bana domates fidesi aldı. Saksıya bakıyorum, o bana bakıyor.'],
    [N, 'Ona noteri, yedi mührü anlatıyorsun. Bir süre ses yok. Sonra çaydanlığın düdüğü.'],
    ['cemil', 'Cengiz Aydemir. Bilirim. Korkak adamdır. Korkak adam kendi mührünü görünce titrer. Bunu yarına sakla.'],
    ['cemil', 'Yedinci ev Nuri’nin evi, değil mi? Ona söyleyecek misin?']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Domates sorgulanmaz.', y: 1, ifade: 'kahkaha', cevap: 'Sorgulanmaz. O yüzden sevmiyorum.' }, { t: 'Geçmiş olsun.', y: 0, cevap: 'Geçmedi. Alçı kaşınıyor.' }] }],
    next: 'f5d' },

  f5d: { set: 'kuzguncuk', mood: 'safak', on: ['nuri', 'husnu'], soru: 'Nuri Amca’ya ne söyleyeceksin?', lines: [
    [N, 'Mavi evin önünde Nuri Amca yeni kapının önünde oturuyor. Hüsnü yanında, iki bardak çay arasında.'],
    ['nuri', 'Gel evlat. Sarıyer’e gittin, duydum. Melahat Hanım nasıl? Onu tanırdım. Kocası bizim çarşıya gelirdi.'],
    ['husnu', 'Mahalle konuşuyor evlat. Yedi ev diyorlar. Sahilde altı ev yanmış. Yedincisi hangisi, kimse söylemiyor.'],
    [N, 'Nuri Amca bastonunu iki dizinin arasına dikiyor. Sana bakmıyor; yokuşun aşağısına, denize bakıyor.']],
    ipucu: 'Bu adam bir kere yandı. Gerçeği söylersen bu gece uyumaz; söylemezsen yarın senden duymadığına kızar.',
    choices: [
      { t: '“Yedincisi sizin eviniz Nuri Amca. Ama bu sefer biz buradayız.”', to: 'f5e', set: 'nuri_bildi', guven: { cemil: +1 } },
      { t: '“Bilmiyoruz daha. Siz rahat uyuyun.”', to: 'f5e', set: 'nuri_bilmedi', guven: { zeynep: +1 } }] },

  f5e: { set: 'kuzguncuk', mood: 'safak', on: ['nuri', 'husnu'], lines: [
    ['nuri', 'Biliyordum. Yaşlı adam bunu bilir. Kapısına bir çiçek geldi mi, sırası gelmiştir.', 'nuri_bildi'],
    ['nuri', 'Bu gece kapının önünde oturacağım. Gelen gelsin. Saniye’nin evine benden önce kimse girmez.', 'nuri_bildi'],
    ['husnu', 'Ben de otururum yanında. İki ihtiyar, bir demlik. Gelen pişman olur.', 'nuri_bildi'],
    ['nuri', 'Rahat mı? Evlat, ben seksen yaşındayım. Rahat uyumayı unuttum. Ama sağ ol.', 'nuri_bilmedi'],
    [N, 'Nuri Amca yalanı yüzünden okuyor gibi bakıyor ama bir şey demiyor. Çayını bitirip içeri giriyor.', 'nuri_bilmedi'],
    [N, 'Zeynep’in arabası yokuşun dibinde korna çalıyor.']],
    next: 'f5t' },

  // Ek sahne (yan karakter): Tarık'ın dayısına mektubu. Açarsan f6'da, açmazsan f6b'de karşılık bulur.
  f5t: { set: 'kuzguncuk', mood: 'safak', on: ['tarik'], soru: 'Tarık’ın mektubunu ne yapacaksın?', lines: [
    [N, 'Arabaya yürürken arkandan biri koşuyor: Tarık, Hüsnü’nün önlüğüyle, elinde katlanmış bir zarf.'],
    ['tarik', 'Dayıma bir mektup yazdım. Cezaevine sen götürür müsün? Ben gidersem ağlarım, rezil olurum.'],
    [N, 'Zarfın ağzı yapıştırılmış. Üstünde Tarık’ın yamuk harfleriyle tek kelime: DAYI. Bir köşesi yağlı; simit tezgâhında yazmış.']],
    ipucu: 'Bir çocuk sana mektubunu verdi. Ya postacı olursun ya polis.',
    choices: [
      { t: 'Zarfı açmadan cebine koy: “Yarın sabah dayının elinde.”', to: 'f6', set: 'g5_tarik_kapali' },
      { t: '“Tarık, içinde ne var? Bir polise mektup veriyorsun. Aç, okuyalım.”', to: 'f6', set: 'g5_tarik_ac' }] },

  f6: { set: 'sokak', mood: 'gece', on: ['zeynep'], lines: [
    [N, 'Gece on. Zeynep seni evine bırakıyor. Arabada radyo kapalı, yalnızca silecekler.'],
    ['zeynep', 'Yarın noter. Sonra belki Behram Tuna. Bu iş bir emlakçıyla bitmeyecek.'],
    [N, 'Tarık’ın mektubu dizinin üstünde, açık. Üç satır: “Dayı, özür dilerim. Bir hanım telefonla dükkânın bodrum anahtarını sordu. Vermedim.”', 'g5_tarik_ac'],
    ['zeynep', 'Babam derdi ki bir dosya ne kadar büyürse içindeki insan o kadar küçülür. Ayran içerdi, her dosyadan sonra. Bir şişe, tek dikişte.'],
    [N, 'Kırmızı ışıkta duruyorsunuz. Zeynep’in telefonu torpidonun üstünde yanıyor. Ekranda bir mesaj; okumak istemiyorsun ama okuyorsun.'],
    [N, '“Kerem: O çaylağı dosyadan çek. Kimin için çalıştığımı bilmiyorsun.”'],
    [N, 'Aynı anda senin telefonun titriyor. Selin’den bir fotoğraf: bir mezuniyet töreni, cüppeli genç bir adam ve kolunda on altı yaşında bir kız.', 'k5_selin_ortak'],
    [N, 'Aynı anda senin telefonun titriyor. Bilinmeyen bir numaradan bir fotoğraf: bir mezuniyet töreni, cüppeli genç bir adam ve kolunda on altı yaşında bir kız.', 'k5_selin_sus']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Behram mı?', y: 0, cevap: 'Tuna Yapı. Yedi evin hepsi onların planında.' }, { t: '(cama bak)', y: 0 }] }],
    next: 'f6x' },

  f6x: { set: 'sokak', mood: 'gece', on: ['zeynep'], soru: 'Zeynep’e soracak mısın?', lines: [
    [N, 'Fotoğrafın altında bir not: “Avukat Kerem Kaya ve kız kardeşi Zeynep Kaya. On üç yıl önce.”'],
    [N, 'Zeynep telefonunu ters çeviriyor. Işık yeşile dönüyor ama araba kıpırdamıyor.']],
    sure: 10, ipucu: 'Zeynep sana bir şey söylemedi. Şimdi sorarsan söyler mi, yoksa bir daha hiçbir şey söylemez mi?',
    choices: [
      { t: 'Telefonu ona uzat: “Bu sizsiniz, değil mi?”', to: 'f6b', set: 'k5_zeynep_sor', guven: { zeynep: +1 },
        buyuk: 'Zeynep’e ağabeyini doğrudan sordun. Artık aranızda bir sır yok.' },
      { t: 'Telefonunu cebine koy. Bu gece bir şey söyleme; Zeynep’i izle.', to: 'f6b', set: 'k5_zeynep_sakla', varsayilan: true, guven: { zeynep: -1 },
        buyuk: 'Zeynep’in ağabeyini bildiğini ondan sakladın.' }] },

  f6b: { set: 'sokak', mood: 'gece', son: true, on: ['zeynep'], lines: [
    [N, 'Zeynep fotoğrafa uzun uzun bakıyor. Sonra arabayı çalıştırıyor.', 'k5_zeynep_sor'],
    ['zeynep', 'Benim. Ağabeyim. Altı yıldır konuşmuyoruz. Tuna Yapı’nın avukatı. Bunu sana ben söylemeliydim.', 'k5_zeynep_sor'],
    ['zeynep', 'Yarın sabah müdüre bir dilekçe vereceğim. Bir dosyada ağabeyim varsa ben o dosyada olmamalıyım. Kural bu.', 'k5_zeynep_sor'],
    [N, 'Telefonu cebine koyuyorsun. Zeynep arabayı çalıştırıyor. Kapının önünde iniyorsun; Zeynep “İyi geceler” demiyor.', 'k5_zeynep_sakla'],
    [N, 'Pencereden bakıyorsun. Zeynep’in arabası sokağın başında, farları kapalı, bir süre daha duruyor.', 'k5_zeynep_sakla'],
    [N, 'Eve girince Leyla’nın kartvizitini masaya bırakıyorsun. Aksoy Ekspertiz. Kartın üstünde hafif bir lavanta kokusu.'],
    [N, 'Yanına Şükran Hanım’ın defterinin fotoğrafını koyuyorsun. Leyla yedi dosyaya iki kez bakmış: biri satışlardan önce, biri bu hafta.', 'g5_defter'],
    [N, 'Telefonun titriyor. Şükran Hanım: “Evladım, o kibar hanım az önce aradı. Dosyaları kimin incelediğini sordu. Söylemedim.”', 'g5_sukran_haber'],
    [N, 'Cebindeki zarfın yağlı köşesi parmağına değiyor. Tarık’ın DAYI’sı yarın sabah açılmadan cezaevinde olacak.', 'g5_tarik_kapali'],
    [N, 'Selin’in duvarındaki kupürü düşünüyorsun. Yirmi yıl önce bir yangının yalanını bulan topuzlu kadını. Uyku gelmiyor.']],
    gelecek: 'Sabah Zeynep’in masasında imzasız bir istifa dilekçesi var. Ve Karaköy’deki noterin çekmecesinde, kimsenin açmadığı bir zarf.' }
  }
};
