import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 8: "Yüze Söylenmeyen"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Pazar: Haydar Bey gözlemde (hipertansif kriz); köyden kuzeni gönderiyi yollamış. Ekin gelir. Bekleme salonunda Su; arşivde
// "Moda 05:02 #sabahrutini", vitrinin camında önlüklü Ekin. Kütüphanede Sarp. Fısıltı oyuncuya asıl ihbarı yollar (anonim_1903,
// 22:04, "gerçekten çok kritik, herkes bilmeli"). Barış nohutlu pilavla döner. Ilgaz ile Sarp tanışır. Ekin bir gece 214'te:
// dilekçe hazır, "Cuma 10:00. Dekanlık. Babamla. Sen de gel." Salı sabahı Fısıltı: "Perşembe gecesi 03:17'de son gönderim."
// Mekânlar: hastane, okul (kütüphane), kafe (kantin), oda.
// Okunan önceki bayraklar: k5_vakif_geciktir / _birak, k6_su_sir_tut / _gruba, k7_kalp_sarp / _ilgaz, k7_iskele_it / _birlikte / _kacir,
//   k4_iz_ilgaz, k5_kutu_ac.
// Büyük kararlar: k8_su_yuzles / k8_su_bekle / k8_su_ekin (h3), k8_sarp_gir / k8_sarp_birak (h4).
// Genişletme (2026-12, yalnızca bayrak, güven yok): g8komsu yan perdedeki teyzenin telefonu (g8_teyze_* -> h2) · g8remzi Remzi Usta
//   hastanede, Ekin'in haftalığı (g8_haftalik_canta / _baba / _geri -> h3c, h8) · g8kapi Barış 108'in kapısında (g8_baris_* -> g8sohbet, h9).

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 'o8_perde', ad: 'Yedinci kat', alt: 'Bir baba gözlemde, bir çocuk yolda. Kimse kimsenin yüzüne bir şey söylemiyor.',
      adimlar: [{ id: 'esya', ad: 'Koridorda düşenleri topla' }, { id: 'su', ad: 'Su’nun arşivine bak' }, { id: 'dm', ad: 'Asıl ihbarı oku' }],
      gerek: 2,
      odul: { guven: { nurten: +1 }, not: 'Nurten Abla sana daha çok güveniyor · ipucu: “herkes”i doğru yazan biri ihbar etti, yanlış yazan biri yayımladı.' } }],
  onceki: [
    ['İskelede Ekin’i babasına doğru ittin. Koştu.', 'k7_iskele_it'],
    ['İskelede Ekin’le birlikte babasına kadar yürüdün.', 'k7_iskele_birlikte'],
    ['İskelede Ekin’i babasından kaçırdın.', 'k7_iskele_kacir'],
    ['Vapurda Ekin’e Sarp’ı seçtiğini söyledin.', 'k7_kalp_sarp'],
    ['Vapurda Ekin’e Ilgaz’ı seçtiğini söyledin.', 'k7_kalp_ilgaz'],
    ['Gece 03:17’de Fısıltı Kutusu pansiyonu yazdı. 04:31’de Haydar Bey merdivende düştü.']],
  nodes: {
    g8soguk: { set: 'hastane', mood: 'gece', soguk: true, lines: [
      [N, 'Hastanenin yedinci katında uzun bir koridor; yataklar perdelerle ayrılmış. Yedinci perdenin önünde bir çift ayakkabı duruyor, birinin bağcığı kahverengi.'],
      [N, 'Perdenin arkasından bir makinenin düzenli sesi geliyor. Bip. Bip.'],
      [N, 'Ama oraya varmadan önce bir ambulans, bir telefon ve şafaktan önceki en uzun saat var.']],
      next: 'h0' },

    h0: { set: 'hastane', mood: 'safak', on: [], bolum: 'Bölüm 8 · Yüze Söylenmeyen', soru: 'Kimi arayacaksın?', lines: [
      [N, 'Sabah beşi on geçe acilin önündesin. Pansiyon sahibi seni bekliyor, terlikleriyle gelmiş.'],
      [N, '“Gece üçü buçukta bir telefon geldi” diyor. “Köyden, kuzeni. Bir şey göstermiş. Haydar Bey merdivenden inerken telefona bakıyordu, ayağı kaydı.”'],
      [N, 'Hemşire tansiyonunun çok yükseldiğini söylüyor. “Gözlemde kalacak. Yedinci kat. Bilinci yerinde, uyuyor. Yakını siz misiniz?”'],
      [N, '“Değilim” demek üzereyken bir şey seni durduruyor. “Evet” diyorsun. Bir çeşit yakını sayılırsın.'],
      [N, 'Telefonunda Ekin’in yeni numarası var, 03:40’tan kalma. Nurten Abla’nın numarası. Saat beşi on beş geçiyor.']],
      ipucu: 'Ekin babasının düştüğünü bilmiyor. Ona kimin söyleyeceğine sen karar veriyorsun.',
      choices: [
        { t: 'Ekin’in numarasını ara.', to: 'h0c', set: 'h0_ekin', guven: { ekin: +1 } },
        { t: 'Nurten Abla’yı ara. O nasıl söyleneceğini bilir.', to: 'h0c', set: 'h0_nurten', guven: { nurten: +1 } },
        { t: 'Kimseyi arama. Önce Haydar Bey uyansın.', to: 'h0c', set: 'h0_bekle', guven: { ekin: -1 } }] },

    h0c: { set: 'hastane', mood: 'safak', on: [], soru: 'Ceketin cebinde ne var?', lines: [
      [N, 'Hemşire sana Haydar Bey’in ceketini veriyor. “Eşyaları” diyor. “Siz tutun.” Bayram ceketi, başka renk iplikle dikilmiş düğmesiyle.'],
      [N, 'Bekleme salonunun plastik sandalyesine oturup ceketi dizlerine koyuyorsun. Ağır. İç cebinde bir şeyler hışırdıyor.'],
      [N, 'Koridorun ucundaki televizyonda sabah haberleri sessiz akıyor. Bir temizlikçi paspasını sürüyor, seni görünce etrafından dolanıyor.'],
      [N, 'Ceketin iç cebinden bir zarfın köşesi görünüyor. Bir de katlanmış kupürün kenarı.']],
      ipucu: 'Bir adamın cebi, onun bütün hikâyesi. Bakmak senin hakkın mı?',
      choices: [
        { t: 'Cebe dokunma. Ceketi katla, kucağında tut.', to: 'h0b', set: 'h0c_dokunma', guven: { ekin: +1 } },
        { t: 'Kupürü çıkar, açıp bak.', to: 'h0b', set: 'h0c_kupur' }] },

    h0b: { set: 'hastane', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ceketi katlıyorsun. Hemşire geçerken başını sallıyor: “Yakınısınız belli.”', 'h0c_dokunma'],
      [N, 'Kupürü açıyorsun. Kenarına kurşun kalemle bir şey yazılmış, titrek bir elle: “Okusun, yeter. Doktor olmasa da olur.” Kupürü katlayıp geri koyuyorsun.', 'h0c_kupur'],
      [N, 'Ekin ikinci çalışta açıyor. Sesi uykulu değil. “Ne oldu?” diyor, sen daha bir şey söylemeden. Söylüyorsun. Hat bir süre sessiz kalıyor. “Geliyorum.”', 'h0_ekin'],
      [N, 'Nurten Abla ilk çalışta açıyor. “Tamam” diyor, başka bir şey demeden. Yarım saat sonra koridorda Ekin beliriyor; yanında küçük, siyah başörtülü yaşlı bir kadın. Saniye Hanım.', 'h0_nurten'],
      [N, 'Bekliyorsun. Yedide Haydar Bey’in telefonu çalıyor; hemşire açıyor. “Evladı mı?” diyor. Yarım saat sonra koridorun ucunda gri kapüşon beliriyor. Haberi ona sen değil, bir hemşire vermiş.', 'h0_bekle'],
      [N, 'Ekin seni görünce koşmuyor. Yürüyor, çok hızlı yürüyor. Kahverengi bağcıklı ayakkabısı koridorun linoleumunda gıcırdıyor.'],
      [N, 'Yedinci perdenin önünde duruyor. Perdeyi aralıyor. Haydar Bey uyuyor; ağzı hafif açık, bir eli battaniyenin üstünde.'],
      [N, 'Ekin ayakkabılarını çıkarıyor, kimse söylemeden. Perdenin içine giriyor ve babasının elini tutuyor.']],
      next: 'g8ara' },

    g8ara: { set: 'hastane', on: [], lines: [
      [N, 'Sen perdenin dışında kalıyorsun. Koridorda, ambulansta düşenler hâlâ ortalıkta: kimse toplamamış.']],
      ipucu: 'Bir adamın düşerken elinden ne düşer? Telefonu, gözlüğü ve bir de her yere taşıdığı bir şey.',
      oyun: { tur: 'ara', soru: 'Haydar Bey’in düşürdüklerini topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'islak', ad: 'Yerdeki turuncu desen', t: 'Zemindeki turuncu desenin üstünde Haydar Bey’in telefonu duruyor. Ekranı çatlak, açık kalmış: Fısıltı’nın gönderisi.' },
          { yer: 'serit', ad: 'Duvardaki mavi şerit', t: 'Mavi şeridin hizasında, duvar dibinde bir gözlük; bir camı çatlak. Sapına bant sarılmış, eski bir tamir.' },
          { yer: 'ilan', ad: 'Duvardaki yazılar', t: 'Biri duvardaki duyuruların arasına bir resim iğnelemiş. Altı yaşında bir çocuğun çizdiği, gözlüklü bir karga. Kupürün arasından düşmüş olmalı.' },
          { yer: 'saat', ad: 'Duvar paneli', bos: true, t: 'Paneldeki hemşire çağrı ışığı yanıp sönüyor. Burada düşmüş bir şey yok.' },
          { yer: 'zemin', ad: 'Zemin', bos: true, t: 'Zeminde kimsenin bir şeyi yok. Bir tekerlekli sandalyenin izi, o kadar.' }],
        sonucMetni: { tamam: 'Telefon, gözlük, karga. Hepsini Ekin’in ayakkabılarının yanına bırakıyorsun.', eksik: 'Bir hemşire geçip kalanları topluyor. “Yakınına verin” diyor.' } },
      choices: [
        { t: 'Haydar Bey’in düşürdüklerini topladın.', to: 'g8komsu', sonuc: 'tamam', set: 'g8_tam', guven: { ekin: +1 }, adim: 'o8_perde.esya' },
        { t: 'Birkaçını topladın.', to: 'g8komsu', set: 'g8_yarim' }] },

    // Ek sahne (yan karakter): yan perdedeki teyzenin küs telefonu. Karşılığı h2'de.
    g8komsu: { set: 'hastane', soru: 'Teyzeye yardım edecek misin?', lines: [
      [N, 'Öğlene doğru yan perdeden bir teyze başını uzatıyor. Elinde tuşlu, eski bir telefon; ekranında tek çizgi.'],
      [N, '“Yavrum, sen gençsin” diyor. “Oğluma bir mesaj yazacağım, Almanya’da. Babası ameliyattan çıktı diyeceğim. Bu telefon bana küs.”'],
      [N, 'Tuşların üstündeki harfler silinmiş. Teyze gözlüğünü arıyor; gözlüğü başının üstünde duruyor.']],
      ipucu: 'Bu koridorda herkes birini bekliyor. Teyzenin beklediği çok uzakta.',
      choices: [
        { t: 'Kendi telefonundan yaz, oğlunun numarasını sor.', to: 'h1', set: 'g8_teyze_yaz' },
        { t: 'Gözlüğü başından alıp gözüne tak: “Buradaymış.”', to: 'h1', set: 'g8_teyze_gozluk' },
        { t: '“Hemşireye sorun teyze.” Perdene dön.', to: 'h1', set: 'g8_teyze_hemsire' }] },

    h1: { set: 'hastane', on: ['ekin', 'haydar'], soru: 'Perdenin önünde ne yapacaksın?', lines: [
      [N, 'Akşamüstü Haydar Bey gözlerini açıyor. Önce tavana, sonra eline, sonra elini tutan kişiye bakıyor.'],
      ['haydar', 'Saçın kısa olmuş.', 'k7_iskele_kacir'],
      [N, 'İki haftadır ilk kez birbirlerini görüyorlar. Ekin bir şey diyemiyor; başını babasının yatağının kenarına koyuyor.', 'k7_iskele_kacir'],
      ['haydar', 'Yine geldin. Dün iskelede geldin, bugün burada. Benim düşmem lazımmış demek.', '!k7_iskele_kacir'],
      [N, 'Ekin gülüyor ve ağlıyor, ikisi bir arada. Haydar Bey bir eliyle onun ensesindeki kısa saçları okşuyor.', '!k7_iskele_kacir'],
      ['haydar', 'Bizim köyde bir laf vardır. Yüze söylenmeyen laf sırta yük olur. Ben de çok taşıdım. Sen de taşımışsın.'],
      [N, 'Perde aralık. Sen dışarıdasın. Ekin başını kaldırıp sana bakıyor.']],
      ipucu: 'Bu perdenin içi bir aile. Ne kadar içeri gireceğin sana kalmış.',
      choices: [
        { t: 'Perdeyi kapat. Onları yalnız bırak.', to: 'h2', set: 'h1_kapat', guven: { ekin: +1 } },
        { t: 'İçeri gir, Ekin’in yanında dur.', to: 'h2', set: 'h1_gir', guven: { ekin: +1 } },
        { t: 'Kantine in, iki çay getir.', to: 'h2', set: 'h1_cay' }] },

    h2: { set: 'hastane', on: ['ekin', 'haydar'], soru: 'Köyden arıyorlar. Ne olacak?', lines: [
      [N, 'Perdeyi kapatıyorsun. Arkasından alçak sesler geliyor; bir babanın ve bir çocuğun, iki haftadır söylenmemiş her şeyi.', 'h1_kapat'],
      [N, 'İçeri giriyorsun. Haydar Bey seni görünce elini uzatıyor; Ekin’in elini bırakmadan, öbür eliyle. Üçünüz bir süre öyle kalıyorsunuz.', 'h1_gir'],
      [N, 'İki çayla dönüyorsun. Haydar Bey’e çay yasak; Ekin ikisini de içiyor, biri senin, biri babasının. Haydar Bey gülüyor.', 'h1_cay'],
      [N, 'Yan perdeden teyze sesleniyor: “Oğlum cevap yazdı! Yarın uçakla geliyormuş.” Haydar Bey tanımadığı bir kadına “Hayırlısı” diyor.', 'g8_teyze_yaz'],
      [N, 'Yan perdeden teyze tuşlara gözlükle basıyor; her harfte bir “Hah!” Haydar Bey perdenin arkasından gülümsüyor.', 'g8_teyze_gozluk'],
      [N, 'Yan perdeden teyzenin sesi geliyor; telefonu yine çekmiyor. Hemşire bir kez geldi, bir daha gelmedi.', 'g8_teyze_hemsire'],
      [N, 'Haydar Bey’in çatlak ekranlı telefonu çalıyor. Ekranda “Mehmet Kuzen.” Haydar Bey yüzünü buruşturuyor.'],
      ['haydar', 'Köy. Hepsi gördü. Kuzenim yolladı o yazıyı. İyi niyetle, “bak kızın neler yapıyor” diye. Şimdi soracaklar.'],
      [N, 'Ekin telefona bakıyor. Elleri titremiyor; bunu fark ediyorsun.'],
      ['ekin', 'Ben açayım. Benim hikâyem. Benim ağzımdan duysunlar.']],
      ipucu: 'Bir köy, bir telefon ve “benim ağzımdan” diyen biri.',
      choices: [
        { t: 'Telefonu Ekin’e uzat: “Aç.”', to: 'h2b', set: 'h2_ekin', guven: { ekin: +1 } },
        { t: '“Bugün değil. Babanın tansiyonu.” Telefonu sessize al.', to: 'h2b', set: 'h2_sessiz' }] },

    h2b: { set: 'hastane', on: ['ekin', 'haydar'], lines: [
      [N, 'Ekin telefonu açıyor. “Mehmet Amca, ben Ekin.” Sonra anlatıyor; annesini, fırını, kaydı, burs parasını, kırk bir haftayı. Hiç sesini yükseltmeden. Karşı taraf uzun süre susuyor.', 'h2_ekin'],
      [N, 'Telefonu kapatınca Ekin bir şey söylemiyor. Haydar Bey “Ne dedi?” diyor. “Helal olsun dedi” diyor Ekin. “Bir de çay mı içiyorsun dedi, o saatte?”', 'h2_ekin'],
      [N, 'Telefonu sessize alıyorsun. Ekran yanıp sönüyor, yanıp sönüyor. Haydar Bey gözlerini kapatıyor; tansiyon aletinin rakamları biraz iniyor.', 'h2_sessiz'],
      [N, 'Ekin “Yarın açarım” diyor. “Bugün babam var.”', 'h2_sessiz'],
      [N, 'Haydar Bey gözlerini açıp evladının yüzüne bakıyor. “Fırın” diyor. “Anlat bana. Ustası nasıl adam?”']],
      next: 'h2c' },

    h2c: { set: 'hastane', on: ['ekin', 'haydar'], soru: 'Ekin babasının sırrını öğreniyor. Ne yapacaksın?', lines: [
      ['ekin', 'Remzi Usta. Az konuşur. Hamuru dinle der. Gece ikide çay koyar, kimse istemeden. Kedisinin adı Hamur.'],
      ['haydar', 'Hamuru dinle. Bizim köyün fırıncısı da öyle derdi. Rahmetli Cemal Usta.'],
      [N, 'Ekin kaşlarını çatıyor. “Sen nereden biliyorsun Cemal Usta’nın ne dediğini?”'],
      ['haydar', 'On altı yaşımda iki yıl yanında çalıştım. Taş fırın. Gece. Annene bile söylemedim. Babam utanırdı diye.'],
      [N, 'Ekin donup kalıyor. Babasının nasırlı ellerine bakıyor, sonra kendi avuçlarına; aynı yerlerde aynı nasırlar.'],
      [N, 'Perdenin kenarında duruyorsun. Bu cümle aileye ait; ama ikisi de sana bakıyor, sanki tanık lazımmış gibi.']],
      ipucu: 'Bir sır yirmi beş yıl sonra söylendi. Tanığı sensin.',
      choices: [
        { t: '“Ellerinizden belli. Remzi Usta da öyle dedi.”', to: 'h3pre', set: 'h2c_eller', guven: { ekin: +1 } },
        { t: 'Sessizce perdeyi kapat, bekleme salonuna çık.', to: 'h3pre', set: 'h2c_cik' }] },

    h3pre: { set: 'hastane', on: ['su'], lines: [
      [N, 'Haydar Bey gülüyor, burnundan. “Remzi denen adam akıllıymış” diyor. Ekin ilk kez babasının elini kendi eline çevirip bakıyor.', 'h2c_eller'],
      [N, 'Perdenin arkasında Ekin’in sesi: “Baba, neden söylemedin?” Haydar Bey’in sesi: “Sen neden söylemedin?” Sonra ikisi birden gülüyor.', 'h2c_cik'],
      [N, 'Bekleme salonuna çıkıyorsun. Bir tanıdık yüz, köşedeki sandalyede, telefonunu iki eliyle tutmuş oturuyor. Su.']],
      next: 'h3' },

    h3: { set: 'hastane', on: ['su'], soru: 'Su’ya ne yapacaksın?', lines: [
      ['su', 'Gönderiyi gördüm. Pansiyonu. Merdiveni duydum. Gelmem gerekiyormuş gibi geldi. Bilmiyorum neden.'],
      [N, 'Su’nun gözleri kırmızı; gece hiç uyumamış. Topuzu dağılmış, Nişantaşı yok, Moda Kahve’nin önlüğü çantasından taşıyor.'],
      [N, 'Yanına oturuyorsun. Sırf elin bir şeyle meşgul olsun diye Su’nun profilini açıyorsun. Öne çıkanlarda eski hikâyeler duruyor. Birinde parmağın takılıyor.'],
      [N, '“Moda 05:02 #sabahrutini.” Bir kahve bardağı, buğulu bir cam. Camın arkasında Sabah Fırını’nın vitrini. Vitrinde önlüklü, kapüşonlu biri. Ekin. Tarih: Ekin’in gittiği haftadan önce.'],
      [N, 'Su neye baktığını görüyor. Telefonunu tutan elleri beyazlıyor. Sabah beşte fırına dünden kalan ekmek almaya gelen biri.'],
      [N, 'Ekin’in sesi aklında: “Korkan birini yazmam.”']],
      ipucu: 'Su’nun ne yaptığını biliyorsun artık. Ne zaman ve kimin ağzından duyulacağına sen karar veriyorsun.',
      choices: [
        { t: 'Telefonu ona çevir: “Sen yazdın. Ekin’i. Pansiyonu. Söyle.”', to: 'h3b', set: 'k8_su_yuzles', guven: { su: -1 }, delil: 'su_firin', adim: 'o8_perde.su',
          buyuk: 'Hastanede Su’yla yüzleştin.' },
        { t: 'Telefonunu kapat. “Kendin söyle, Su. Zamanın var. Ama söyle.”', to: 'h3b', set: 'k8_su_bekle', guven: { su: +1 }, delil: 'su_firin', adim: 'o8_perde.su',
          buyuk: 'Su’nun ne yaptığını bildiğini söyledin ama ona zaman verdin.' },
        { t: 'Kalk, perdeye git, Ekin’e fotoğrafı göster.', to: 'h3b', set: 'k8_su_ekin', guven: { su: -2, ekin: -1 }, delil: 'su_firin', adim: 'o8_perde.su',
          buyuk: 'Su’nun fotoğrafını Ekin’e gösterdin.' }] },

    h3b: { set: 'hastane', on: ['su', 'ekin?k8_su_ekin'], lines: [
      ['su', 'Ben... İhbarı ben yazdım. Ekin gitmeden önceki akşam. Fırını, pansiyonu da ben. O beni gördü. Söylerse her şey bitecekti. Ben de önce davrandım.', 'k8_su_yuzles'],
      [N, 'Su bunu bir nefeste söylüyor, sonra ellerini yüzüne kapatıyor. Hemşire koridordan bakıyor; bir şey sanıp geçiyor.', 'k8_su_yuzles'],
      [N, 'Su’nun dudakları kıpırdıyor; bir şey söyleyecek, söylemiyor. Sonra başını sallıyor, çok yavaş. “Söyleyeceğim” diyor. “Bana birkaç gün ver.”', 'k8_su_bekle'],
      [N, 'Telefonu Ekin’e gösteriyorsun. Ekin fotoğrafa bakıyor, sonra perdenin aralığından bekleme salonuna, Su’ya.', 'k8_su_ekin'],
      ['ekin', 'Biliyordum. Hep biliyordum. Bunu bana neden gösterdin?', 'k8_su_ekin'],
      [N, 'Su kalkıp gidiyor. Asansörü beklemiyor, merdivenden iniyor. Ekin perdenin içine dönüyor, sana bir şey demeden.', 'k8_su_ekin'],
      [N, 'Koridorun ucundaki pencereden batan güneş görünüyor.']],
      next: 'g8remzi' },

    // Ek sahne (yan karakter): Remzi Usta hastaneye ekmekle ve Ekin'in haftalığıyla geliyor. Karşılığı h8'de, 214'te.
    g8remzi: { set: 'hastane', on: ['remzi'], soru: 'Haftalığı ne yapacaksın?', lines: [
      [N, 'Hava kararırken asansörden unlu bir önlük çıkıyor. Remzi Usta; koltuğunun altında kâğıda sarılı iki somun.'],
      ['remzi', 'Hastaneye ekmek getirilmez diyorlar. Ben getirdim. Yemek için değil, koku için.'],
      [N, 'Cebinden bir zarf çıkarıp sana uzatıyor. Üstünde kurşun kalemle “E. Bu hafta” yazıyor.'],
      ['remzi', 'Ekin’in haftalığı. Bu hafta gelmedi ama yazdım. Ben verirsem “almam usta” der. Sen bir yolunu bul.']],
      ipucu: 'Ekin kimseden bir şey almaz. Zarfın nereden çıktığı, nasıl karşılayacağını değiştirir.',
      choices: [
        { t: 'Zarfı kimse görmeden Ekin’in çantasına koy.', to: 'h3c', set: 'g8_haftalik_canta' },
        { t: 'Zarfı Haydar Bey’in komodinine, ekmeklerin yanına bırak.', to: 'h3c', set: 'g8_haftalik_baba' },
        { t: '“Usta, bunu siz verin. Kapıda bekleyin, alır.”', to: 'h3c', set: 'g8_haftalik_geri' }] },

    h3c: { set: 'hastane', mood: 'gece', on: [], soru: 'Su’ya cevap verecek misin?', lines: [
      [N, 'Remzi Usta zarfı geri cebine koyup asansörün yanındaki sandalyeye oturuyor. “Bekleyeceğim” diyor. “Fırını bu sabah torun açtı, akşamı da o kapatır.”', 'g8_haftalik_geri'],
      [N, 'Remzi Usta giderken perdenin aralığından Haydar Bey’e bakıyor. İki adam birbirine başıyla selam veriyor, tek kelime etmeden. Somunların kokusu koridora yayılıyor.'],
      [N, 'Akşam yedide Su’dan bir mesaj geliyor. Metrobüsten yazdığı belli; harfler sallantılı.'],
      [N, '“Teyzeme söyledim. Her şeyi. Ağladı, sonra bana çorba koydu. Senin de bilmen lazımdı. Ben kötü biri değilim. Korkmuş biriyim. Bu aynı şey değil, değil mi?”'],
      [N, 'Ekranın altında “yazıyor...” bir yanıp bir sönüyor; Su bir şey daha yazmak istiyor ama yazamıyor.'],
      [N, 'Sarp’tan da bir mesaj düşüyor: “Kütüphanedeyim. Gelir misin? Bir şey konuşmam lazım.”']],
      ipucu: 'Su bir soru sordu. Cevabın onu cumaya kadar taşıyacak, ya da taşımayacak.',
      choices: [
        { t: 'Su’ya yaz: “Aynı şey değil. Ama Ekin’e söylemen lazım.”', to: 'h4', set: 'h3c_cevap', guven: { su: +1 } },
        { t: 'Su’ya yaz: “Bilmiyorum Su.”', to: 'h4', set: 'h3c_bilmem' },
        { t: 'Cevap verme. Sarp’a “Geliyorum” yaz.', to: 'h4', set: 'h3c_sarp', guven: { sarp: +1 } }] },

    h4: { set: 'okul', mood: 'gece', on: ['sarp'], soru: 'Sarp’a ne diyeceksin?', lines: [
      [N, 'Kütüphanenin en arka masası. Sarp’ın önünde açık bir İstatistik kitabı, kenarında Ekin’in çizdiği çan eğrisi.'],
      ['sarp', 'Amirim vakıf yazısını sordu. Neden bekletmişim. “Cumaya kadar” dedim. Bir uyarı aldım. İşim duruyor, şimdilik.', 'k5_vakif_geciktir'],
      ['sarp', 'Babam da iktisatta iki kere kalmış. Bunu dün öğrendim, toplantıdan sonra. Bana hiç söylememiş. Otuz yıl.'],
      ['sarp', 'Şirkette yer var dedi. Sınavı geçsem de geçmesem de. Diploma sonra gelir dedi. Finale girmeyebilirim yani. Kimse bir şey kaybetmez.'],
      [N, 'Sarp çan eğrisine bakıyor. Ortadaki ok, “Sarp burada. Yetmiş.”'],
      ['sarp', 'Ama ben Ekin’e yetmiş alacağımı söyledim. Sana da söyledim. Ne yapayım?']],
      ipucu: 'Sarp’ın önünde kolay bir yol açıldı. Sen ona hangi yolu göstereceksin?',
      choices: [
        { t: '“Gir o sınava. Yetmiş al. Kendin için.”', to: 'h4b', set: 'k8_sarp_gir', guven: { sarp: +1 },
          buyuk: 'Sarp’a finale girmesini söyledin.' },
        { t: '“Git şirkete. Sınav seni tanımlamıyor. Bu yük senin değil.”', to: 'h4b', set: 'k8_sarp_birak',
          buyuk: 'Sarp’a finali bırakmasını söyledin.' }] },

    h4b: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Sarp kitabı kapatıp önüne çekiyor. “Kendim için” diyor. “Bunu ilk kez biri söylüyor.” Çan eğrisini kitabın arasına koyuyor, ayraç gibi.', 'k8_sarp_gir'],
      [N, 'Sarp kitabı kapatıyor. Bir süre kapağına bakıyor. “Haklısın galiba” diyor. Ama çan eğrisini çantasına koymuyor, masada bırakıyor.', 'k8_sarp_birak'],
      ['sarp', 'Ekin’in babası nasıl? Ben de geleyim mi yarın?'],
      [N, 'Sarp masanın üstünden elini uzatıp senin elinin üstüne koyuyor. Kütüphane görevlisi öksürüyor; ikiniz de çekmiyorsunuz.', 'k7_kalp_sarp'],
      [N, 'Telefonun titriyor. Fısıltı Kutusu. Özelden.']],
      next: 'h5' },

    h5: { set: 'okul', mood: 'gece', soru: 'Bu mesaja ne yapacaksın?', lines: [
      [N, 'Fısıltı’dan ilk kez bir mesaj: üç ekran görüntüsü ve iki satır.'],
      [N, 'Birinci görüntü: hesaba gelen bir mesaj. Gönderen “anonim_1903”. Tarih, Ekin’in gittiği geceden önceki akşam, saat 22:04.'],
      [N, '“C Blok 214’teki Ekin bahardan beri öğrenci değil, kaydı dondurulmuş. Bursu almaya devam ediyor. Bu gerçekten çok kritik, herkes bilmeli.”'],
      [N, 'İkinci ve üçüncü görüntü aynı hesaptan: fırının fotoğrafı ve pansiyonun adresi. Üçünde de “gerçekten çok kritik.” Üçünde de “herkes” doğru yazılmış.'],
      [N, 'Altında Fısıltı’nın kendi satırları: “Bunu ben yazmadım. Ben yalnızca attım. Herkezden özür dilerim.”'],
      [N, 'Grubu açıyorsun. O akşam Su 21:58’de “ben uyuyorum, iyi geceler” yazmış. 22:10’da “uyuyamadım” diye bir mesaj daha.']],
      ipucu: 'İhbarı yazan ile yayımlayan aynı kişi değil. Şimdi ikisini de biliyorsun.',
      choices: [
        { t: 'Fısıltı’ya yaz: “Kim olduğunu da biliyorum.”', to: 'h6', set: 'h5_yaz', delil: 'dm_dil', adim: 'o8_perde.dm' },
        { t: 'Ekran görüntülerini Ilgaz’a ve Sarp’a at: “Yarın konuşalım.”', to: 'h6', set: 'h5_ekip', guven: { ilgaz: +1, sarp: +1 }, delil: 'dm_dil', adim: 'o8_perde.dm' },
        { t: 'Hiçbir şey yazma. Telefonu kapat.', to: 'h6', set: 'h5_sus', delil: 'dm_dil', adim: 'o8_perde.dm' }] },

    h6: { set: 'kafe', on: ['baris', 'ilgaz'], soru: 'Barış döndü. Ne yapacaksın?', lines: [
      [N, 'Mesaj gidiyor. “Görüldü.” Cevap yok. Yarım saat sonra tek bir kelime geliyor: “Biliyorum.”', 'h5_yaz'],
      [N, 'Ilgaz “Geliyorum” yazıyor. Sarp bir tren emojisi atıyor. İkisi de uyumuyor.', 'h5_ekip'],
      [N, 'Pazartesi öğlen kantine kocaman bir tencereyle biri giriyor. Sarı bere, sarı kılıf, gözlerinin altı mor. Barış.'],
      ['baris', 'Nohutlu pilav. Gece üçte değil, sabah onda yaptım. Bu da bir şey.'],
      [N, 'Tencereyi masanın ortasına koyuyor. Ilgaz kitabından başını kaldırmıyor.'],
      ['baris', 'Ilgaz. Laptopun için özür dilerim. Her gece kullandım. Sana sormadan. Neden kullandığımı perşembe söyleyeceğim. Söz.'],
      ['ilgaz', 'Perşembe neden?'],
      ['baris', 'Çünkü perşembe bitiyor.']],
      ipucu: 'Barış bir kapıyı aralık bıraktı. Ilgaz o kapıya bakıyor, sen de.',
      choices: [
        { t: 'Ilgaz’a: “Pilavı ye. Perşembeyi bekleyelim.”', to: 'h6b', set: 'h6_bekle', guven: { baris: +1 } },
        { t: 'Barış’a: “Perşembeye kadar beklemeyiz. Şimdi söyle.”', to: 'h6b', set: 'h6_zorla', guven: { baris: -1 } },
        { t: 'Bir kaşık al, tencereden ilk lokmayı sen ye.', to: 'h6b', set: 'h6_kasik', guven: { baris: +1, ilgaz: +1 } }] },

    h6b: { set: 'kafe', on: ['baris', 'ilgaz'], lines: [
      [N, 'Ilgaz bir süre tencereye bakıyor. Sonra kaşığı alıyor. “Nohutlu” diyor. “Annem de nohutlu yapar.” Barış gözlerini kırpıştırıyor.', 'h6_bekle'],
      ['baris', 'Söyleyemem kanka. Daha değil. Perşembe olmazsa daha kötü olur. Bir kere güven bana. Son kere.', 'h6_zorla'],
      [N, 'İlk lokmayı alıyorsun. Pilav sıcak, tereyağlı, biraz fazla tuzlu. Ilgaz da bir kaşık alıyor. Barış ilk kez gülmeden, sadece bakarak duruyor.', 'h6_kasik'],
      [N, 'Barış kalkarken Ilgaz’ın omzuna dokunuyor. Ilgaz omzunu çekmiyor.'],
      ['baris', 'Akşam odadayım. Kapıyı açarsan.']],
      next: 'h6c' },

    h6c: { set: 'okul', on: ['gulay'], soru: 'Gülay Hoca’ya ne diyeceksin?', lines: [
      [N, 'Öğleden sonra Gülay Hoca’nın odasındasın. Kapısı salı ve perşembe açık; bugün pazartesi ama kapı aralık.'],
      ['gulay', 'Ekin dilekçesini getirdi. İmzaladım. İmzanın yanına bir kaktüs çizdim, komisyon başkanı sinir olacak.'],
      ['gulay', 'Cuma günü komisyonda bir tanık iyi olur. Ekin’in yalan söylemediğini, parayı harcamadığını söyleyecek biri. Sen misin?'],
      [N, 'Masasında, kâğıtların arasında, bir boşanma dilekçesinin kopyası açık duruyor. Gülay Hoca onu kapatmıyor.'],
      ['gulay', 'O hesap beni yazdığında önce öldüm sandım. Sonra baktım, kimse bir şey sormadı. Herkes sadece biraz daha nazik oldu. Garip.']],
      ipucu: 'Gülay Hoca seni cuma için bir yere koyuyor. Hazır mısın?',
      choices: [
        { t: '“Tanık olurum hocam.”', to: 'h7', set: 'h6c_tanik', guven: { ekin: +1 } },
        { t: '“Siz iyi misiniz hocam?”', to: 'h7', set: 'h6c_iyi' },
        { t: '“Bilmiyorum. Konuşmaktan korkarım.”', to: 'h7', set: 'h6c_kork' }] },

    h7: { set: 'kafe', mood: 'gece', on: ['ilgaz', 'sarp'], soru: 'İkisi masada. Ne yapacaksın?', lines: [
      [N, 'Gülay Hoca başını sallıyor. “Biliyordum” diyor. “Kaktüsü kurutmayan biri.”', 'h6c_tanik'],
      [N, 'Gülay Hoca bir an şaşırıyor. “İyiyim” diyor. “Yeni bir ev buldum. Balkonu var. Kaktüs alacağım.”', 'h6c_iyi'],
      [N, 'Gülay Hoca gözlüğünü çıkarıyor. “Herkes korkar” diyor. “Korkmayanı tanık yapmam zaten.”', 'h6c_kork'],
      [N, 'Akşam kampüsün dışındaki kafede, ilk geldiğin günkü masadasın. Ilgaz karşında. Kapı açılıyor; Sarp.'],
      [N, 'Sarp masaya gelip duruyor. Ilgaz da kalkıyor. İkisi bir aydır aynı masaların etrafında dönüyor, birbirine adını hiç sormadan.'],
      ['sarp', 'Sarp. Radyo. Elli beş gece, bu dönem.'],
      ['ilgaz', 'Ilgaz. Bilgisayar. Sekiz yıl.'],
      [N, 'Sarp bir an anlamıyor, sonra anlıyor. Sana bakıyor, sonra yine Ilgaz’a. Elini uzatıyor; Ilgaz sıkıyor.'],
      [N, 'Ilgaz bir peçete alıp üstüne 03:17 yazıyor, ortaya koyuyor. “Perşembe gecesi” diyor. “Son gönderi. Durdurmamız lazım.”']],
      ipucu: 'İki kişi aynı peçeteye bakıyor. Biri seni sekiz yıldır bekliyor, biri bir aydır dinliyor. Şimdi aynı taraftalar.',
      choices: [
        { t: 'Kalemi al, peçeteye üç isim yaz: seninki, Sarp’ınki, Ilgaz’ınki.', to: 'h7b', set: 'h7_uc', guven: { ilgaz: +1, sarp: +1 } },
        { t: '“Bu sefer kimseyi yanlış suçlamayacağız. Kanıt olmadan hiçbir şey.”', to: 'h7b', set: 'h7_kanit' },
        { t: 'İkisini bırak, kalk: “Siz planlayın. Ben Ekin’e gidiyorum.”', to: 'h7b', set: 'h7_ekin', guven: { ekin: +1 } }] },

    h7b: { set: 'kafe', mood: 'gece', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Üç isim peçetenin üstünde, 03:17’nin altında. Sarp peçeteyi katlayıp ceketinin iç cebine koyuyor. “Arşivlik” diyor.', 'h7_uc'],
      [N, 'Ilgaz başını sallıyor. Sarp da. “Kanıt” diyor Sarp. “Radyoda da kural bu. Kaynağı olmayan haberi okumayız.”', 'h7_kanit'],
      [N, 'Kapıdan çıkarken arkana bakıyorsun. İkisi peçetenin üstüne eğilmiş, aynı anda konuşuyorlar. Sonra ikisi aynı anda susup aynı anda gülüyor.', 'h7_ekin'],
      [N, 'Gece yurda yalnız dönüyorsun. Ilgaz kafede kalıp hesabı Sarp’la paylaşmaya çalışıyor.']],
      next: 'g8kapi' },

    // Ek sahne (yan karakter): Barış, Ilgaz'ın kapısının önünde tencereyle. Karşılığı g8sohbet'te, Ilgaz'ın mesajında.
    g8kapi: { set: 'apartman', mood: 'gece', on: ['baris'], soru: 'Barış kapının önünde. Ne yapacaksın?', lines: [
      [N, 'D Blok’un önünden geçerken cam kapının arkasında sarı bir bere görüyorsun. Barış, 108’in önünde, merdivenin basamağında oturuyor.'],
      [N, 'Kucağında öğlenki tencere, üstü havluyla sarılı; kulpuna bir kaşık bantlanmış. Kapı kapalı, içeride ışık yok.'],
      ['baris', 'Ilgaz’ı bekliyorum. Açarsa yeriz. Açmazsa da bu pilav bir yere gitmez, ben gitmem.']],
      ipucu: 'Barış bir kapının açılmasını bekliyor. Kapının sahibi yolda.',
      choices: [
        { t: 'Basamağa, yanına otur.', to: 'g8sohbet', set: 'g8_baris_otur' },
        { t: 'Ilgaz’a yaz: “Barış kapında. Pilavla.”', to: 'g8sohbet', set: 'g8_baris_yaz' },
        { t: '“İyi geceler Barış.” Yürü.', to: 'g8sohbet', set: 'g8_baris_gec' }] },

    g8sohbet: { set: 'oda', mood: 'gece', lines: [
      [N, '214’te telefonun ışığı yüzüne vuruyor.']],
      ipucu: 'Ilgaz gece yazıyor. Cümlelerini yarıda kesiyor.',
      oyun: { tur: 'sohbet', kim: 'ilgaz', soru: 'Ilgaz yazıyor.', akis: [
        ['ilgaz', 'haydar bey nasıl'],
        ['ilgaz', 'sarp iyi biri. bunu söylemek zorunda kaldığım için kızgınım'],
        { secenek: [
          { t: 'Sen de iyi birisin. Hep öyleydin.', y: 1, cevap: [['ilgaz', 'biliyorum'], ['ilgaz', 'yani bilmiyordum. şimdi biliyorum']] },
          { t: 'Kızgın olma. Aynı takımdasınız.', y: 0, cevap: [['ilgaz', 'takım. tamam. ama kaptan benim']] }] },
        ['ilgaz', 'barış odada. kapıyı açtım'],
        ['ilgaz', 'seni de kapının önünde onunla oturmuş buldum. ikinizi görünce güldüm', 'g8_baris_otur'],
        ['ilgaz', 'mesajını gördüm. koştum. tencere hâlâ sıcaktı', 'g8_baris_yaz'],
        ['ilgaz', 'basamakta tek başına oturuyordu. ne zamandır, bilmiyorum', 'g8_baris_gec'],
        ['ilgaz', 'bir şey demedi. ben de demedim. pilav yedik'],
        { secenek: [
          { t: 'İyi yaptın.', y: 1, cevap: [['ilgaz', 'bilmiyorum. perşembe göreceğiz']] },
          { t: 'Dikkat et.', y: 0, cevap: [['ilgaz', 'neye. pilava mı']] }] }],
        sonucMetni: { iyi: 'Ilgaz bir simit emojisi yolluyor. Sonra bir tane daha. İki.', orta: 'Ilgaz “iyi geceler” yazıyor.', kotu: 'Ilgaz çevrimdışı oluyor.' } },
      choices: [
        { t: 'Ilgaz’la yazıştın.', to: 'h8', sonuc: 'iyi', guven: { ilgaz: +1 } },
        { t: 'Ilgaz’a iyi geceler dedin.', to: 'h8', set: 'g8_kisa' }] },

    h8: { set: 'oda', mood: 'gece', on: ['ekin'], soru: 'Ekin bir şey istiyor. Ne diyeceksin?', lines: [
      [N, 'Gece on bire doğru kapı çalıyor. Kapıyı açıyorsun. Ekin. Elinde Saniye Hanım’ın yorganı, katlanmış.'],
      ['ekin', 'Babam bir gece daha hastanede. Saniye Hanım “git odanda uyu” dedi. Anahtarımı sana verdirmiştim, değil mi? Kapıyı sen aç diye.'],
      [N, 'Ekin içeri giriyor. Önce Profesör’e gidiyor, toprağına parmağını bastırıyor. Sonra kendi yatağına oturuyor; iki haftadır kimsenin oturmadığı yatağa.'],
      ['ekin', 'Çantamda bir zarf buldum. Usta’nın yazısı. Sen koydun, biliyorum. Kızamadım bile.', 'g8_haftalik_canta'],
      ['ekin', 'Babam komodindeki zarfı bana uzattı. “Hakkın” dedi. Remzi Usta’yla anlaşmışlar gibi.', 'g8_haftalik_baba'],
      [N, 'Ekin’in elinde “E. Bu hafta” yazan zarf var. “Usta kapıda bekledi” diyor. “Almadan gitmedi.”', 'g8_haftalik_geri'],
      [N, 'Ekin hastanede Su’yu gördüğünü söylemiyor. Sen de söylemiyorsun. Ama ikiniz de biliyorsunuz.', 'k8_su_ekin'],
      ['ekin', 'Dilekçemi yazdım. Gülay Hoca imzaladı. Vakfa ödeme planı, dekontlar, hepsi dosyada. Cuma saat onda dekanlıkta komisyon var. Babamla gideceğim.'],
      ['ekin', 'Sen de gel. Biri “bu çocuk yalan söylemedi” derse iyi olur. Gelir misin?']],
      ipucu: 'Ekin ilk kez birinden bir şey istiyor. Cuma sabahı orada kim olacak?',
      choices: [
        { t: '“Gelirim. Defterini de getiririm.”', to: 'h8b', set: 'h8_gel', guven: { ekin: +1 } },
        { t: '“Gelirim. Sarp’la Ilgaz da gelsin.”', to: 'h8b', set: 'h8_hep', guven: { ekin: +1, sarp: +1, ilgaz: +1 } },
        { t: '“Bilmiyorum Ekin. Ya bir şey bozarsam?”', to: 'h8b', set: 'h8_kork' }] },

    h8b: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Ekin “Getir” diyor. “Defter sende kalsın, cuma getir. Benim elimde olursa titrerim.”', 'h8_gel'],
      [N, 'Ekin gülüyor. “Radyocu ve Sivaslı” diyor. “Komisyon şaşırır. Olsun.”', 'h8_hep'],
      [N, 'Ekin yorganı açıyor. “Bozarsan bozarsın” diyor. “Ben her şeyi zaten bozdum. Sen bir şey bozamazsın artık.”', 'h8_kork'],
      [N, 'Işığı söndürüyorsunuz. Karanlıkta Ekin’in nefesini duyuyorsun; bu sefer uyuyan birinin nefesi.'],
      [N, 'Gece yarısı kalkmıyor. Birinci maddeye gerek kalmıyor.']],
      next: 'h9' },

    h9: { set: 'oda', mood: 'safak', son: true, lines: [
      [N, 'Salı sabahı Ekin erkenden çıkıyor; yatağını yine askeri bir düzgünlükte topluyor. Masanda bir simit ve bir not: “Fırından. Taze. Bu sefer söyleyerek.”'],
      [N, 'Kapının altında da bir peçete var. Üstünde tükenmezle: “Basamakta oturduğun için. B.”', 'g8_baris_otur'],
      [N, 'Simidi yerken telefonun titriyor. Fısıltı Kutusu. Özelden.'],
      [N, '“Perşembe gecesi 03:17’de son gönderim. Herkezin sırrı. Hepsi. Sonra hesap kapanacak. Durdurmak istersen beni bul.”']],
      gelecek: 'Perşembe gecesi, üçü on yedi geçe. Hesabın arkasındakini bulmak için iki günün var.' }
  }
};
